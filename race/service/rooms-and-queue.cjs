'use strict';

// Room lifecycle, public lobby voting, queue, reconnection and player membership.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: ALPHABET, Automation, BUILD, Events, MAX_ACTIVE, MAX_QUEUE, MAX_ROOMS, Ranked,
//   TRACKS, allowedCar, broadcast, chooseCandidates, counters, crypto, engineFail, error,
//   eventClock, peers, queue, readyToRun, requireRegistered, resumeMs, rooms, send,
//   sendDiagnostics, sessions, soloPrivate, startQueue, voteMs, palco.
module.exports = function createRoomsAndQueue(serviceContext) {
  const active = () =>
    [...serviceContext.rooms.values()].filter((r) => r.sim && !r.finished).length;

  const members = (r) =>
    [...r.players.values()]
      .map((p) => ({
        slot: p.slot,
        name: p.name,
        car: p.car,
        ready: p.ready,
        loaded: p.loaded,
        ...(r.sharedOverviewV1?{overviewReady:!!p.overviewReady}:{}),
        host: p === r.host,
        connected: !!p.ws,
        ...(p.identity ? { cosmetic: p.identity.cosmetic } : {})
      }))
      .sort((a, b) => a.slot - b.slot);

  const roomState = (r) => ({
    type: 'room_state',
    code: r.code,
    capacity: r.capacity,
    cpuDifficulty: r.cpuDifficulty,
    public: !!r.public,
    ranked: !!r.ranked,
    elimination: !!r.elimination,
    event: serviceContext.Events.view(r.event),
    track: r.track,
    started: !!r.sim && !r.starting,
    running: !!r.running,
    finished: !!r.finished,
    authority: 'server',
    career: !!r.career,
    members: members(r),
    ...(r.sharedOverviewV1&&r.overview?{overview:{epoch:r.overview.epoch,phase:r.overview.phase,ready:[...r.players.values()].filter(p=>p.ws&&p.overviewReady).length,total:r.players.size}}:{}),
    vote: r.public && !r.event ? publicVote(r) : null,
    waitingStart: serviceContext.startQueue.includes(r),
    queueLength: serviceContext.queue.filter((q) => q.code === r.code).length
  });

  function publicVote(r) {
    const v = r.vote;
    if (!v) return null;
    const counts = v.candidates.map((t) => [...v.ballots.values()].filter((x) => x === t).length);
    return {
      phase: v.phase,
      candidates: v.candidates,
      counts,
      weights:
        v.result?.weights ??
        (r.ranked || r.elimination
          ? counts.some(Boolean)
            ? counts
            : counts.map(() => 1)
          : counts.map((n) => n + 1)),
      selected: v.result?.selected ?? null,
      remainingMs: Math.max(0, (v.deadline ?? Date.now()) - Date.now()),
      round: r.round
    };
  }

  function freshVote(r) {
    r.vote = {
      phase: 'open',
      candidates:
        r.ranked || r.elimination
          ? serviceContext.Ranked.candidates(serviceContext.TRACKS, r.lastTrack)
          : (0, serviceContext.chooseCandidates)(serviceContext.TRACKS, r.lastTrack),
      ballots: new Map(),
      deadline: null,
      result: null
    };
  }

  function removeStart(r) {
    const i = serviceContext.startQueue.indexOf(r);
    if (i >= 0) serviceContext.startQueue.splice(i, 1);
  }

  function canJoin(r) {
    return (
      !r.career &&
      !r.event?.locked &&
      !r.sim &&
      !serviceContext.startQueue.includes(r) &&
      r.players.size < r.capacity &&
      (!r.public || ['open', 'voting'].includes(r.vote?.phase))
    );
  }

  // One pilot alone against the CPU, to try the connection: only in a plain private room, where nothing is won, and only if the server allows it.
  const alone = (r) =>
    serviceContext.soloPrivate && !r.public && !r.ranked && !r.event && !r.elimination;

  function allReady(r) {
    return (
      r.players.size >= (r.career || alone(r) ? 1 : 2) &&
      [...r.players.values()].every(
        (p) => p.ready && p.ws && (0, serviceContext.allowedCar)(p.identity, p.car, r)
      )
    );
  }

  function createRoom(d, publicRoom, eventPlan = null, elimination = false) {
    const r = {
      code: roomCode(),
      track: publicRoom ? serviceContext.TRACKS[0] : d.track,
      capacity: d.capacity,
      cpuDifficulty: publicRoom
        ? 'hard'
        : ['easy', 'medium', 'hard'].includes(d.cpuDifficulty)
          ? d.cpuDifficulty
          : 'hard',
      public: publicRoom,
      privateSceneR18: d.privateSceneR18 === true, // today's scene, private or public
      ranked: publicRoom && !eventPlan && d.ranked === true,
      event: eventPlan ? serviceContext.Events.start(eventPlan) : null,
      elimination: elimination === true,
      players: new Map(),
      host: null,
      touched: Date.now(),
      round: 1
    };
    if (eventPlan) r.track = eventPlan.tracks[0];
    if (publicRoom) freshVote(r);
    serviceContext.rooms.set(r.code, r);
    return r;
  }

  function listRooms(p) {
    (0, serviceContext.send)(p, {
      type: 'public_rooms',
      rooms: [...serviceContext.rooms.values()]
        .filter((r) => r.public && !r.ranked && !r.event && !r.elimination && !!r.privateSceneR18 === (p.privateSceneR18 === 1))
        .map((r) => ({
          code: r.code,
          capacity: r.capacity,
          players: r.players.size,
          connected: [...r.players.values()].filter((x) => x.ws).length,
          phase: r.finished ? 'results' : r.sim ? 'race' : (r.vote?.phase ?? 'open'),
          queue: serviceContext.queue.filter((q) => q.code === r.code).length,
          track: r.sim ? r.track : null
        })),
      roomLimit: serviceContext.MAX_ROOMS,
      active: active(),
      activeLimit: serviceContext.MAX_ACTIVE
    });
  }

  function queueStatus() {
    const positions = new Map();
    for (let i = 0; i < serviceContext.queue.length; i++) {
      const q = serviceContext.queue[i],
        group = q.code ? 'room:' + q.code : 'public:' + q.capacity + ':' + q.ranked + ':' + q.today,
        position = (positions.get(group) || 0) + 1;
      positions.set(group, position);
      const key = q.code + '|' + position;
      if (q.last !== key) {
        q.last = key;
        (0, serviceContext.send)(q.p, {
          type: 'queue_state',
          code: q.code,
          position,
          capacity: q.capacity
        });
      }
    }
  }

  function unqueue(p, notify = false) {
    const i = serviceContext.queue.findIndex((q) => q.p === p);
    if (i < 0) return false;
    const q = serviceContext.queue.splice(i, 1)[0];
    p.queued = false;
    if (notify) (0, serviceContext.send)(p, { type: 'queue_cancelled' });
    const r = serviceContext.rooms.get(q.code);
    if (r) publish(r);
    queueStatus();
    return true;
  }

  function enqueue(p, d, r = null) {
    const today = p.privateSceneR18 === 1;
    if (!(0, serviceContext.allowedCar)(p.identity, d.car, r ?? { privateSceneR18: today, public: true }))
      return (0, serviceContext.error)(p, 'Vettura non sbloccata nel profilo cloud.');
    if (p.room || p.queued) return (0, serviceContext.error)(p, 'Sei già in sala o in coda.');
    if (serviceContext.queue.length >= serviceContext.MAX_QUEUE)
      return (0, serviceContext.error)(p, 'Coda piena. Riprova più tardi.');
    p.queued = true;
    serviceContext.queue.push({
      p,
      code: r?.code ?? null,
      capacity: r?.capacity ?? d.capacity,
      ranked: r?.ranked ?? d.ranked === true,
      today,
      data: { name: d.name, car: d.car, ranked: d.ranked === true },
      last: null
    });
    if (r) publish(r);
    queueStatus();
  }

  /** A public room with a free place. The number of cars somebody asks for comes first; if nobody waits in such a room, in today's casual races a room with
   * another number where pilots are already waiting is better than waiting alone: the CPU fills the grid anyway, and it takes two to start.
   * A duel, two cars and nobody else, stays a duel. */
  function openPublic(capacity, ranked = false, elimination = false, today = false) {
    const open = [...serviceContext.rooms.values()]
      .filter(
        (r) =>
          r.public &&
          !r.event &&
          !!r.ranked === ranked &&
          !!r.elimination === elimination &&
          !!r.privateSceneR18 === today &&
          canJoin(r)
      )
      .sort((a, b) => b.players.size - a.players.size);
    return (
      open.find((r) => r.capacity === capacity) ??
      (today && !ranked && capacity > 2
        ? open.find((r) => r.capacity > 2 && [...r.players.values()].some((p) => p.ws))
        : undefined)
    );
  }

  function drainQueues() {
    for (const q of [...serviceContext.queue]) {
      if (!q.p.ws || q.p.ws.closed) {
        unqueue(q.p);
        continue;
      }
      let r = q.code ? serviceContext.rooms.get(q.code) : openPublic(q.capacity, q.ranked, false, q.today);
      if (q.code && !r) {
        q.code = null;
        q.last = null;
      }
      if (!r && !q.code && serviceContext.rooms.size < serviceContext.MAX_ROOMS)
        r = createRoom({ capacity: q.capacity, ranked: q.ranked, privateSceneR18: q.today }, true);
      if (!r || !canJoin(r)) continue;
      unqueue(q.p);
      join(q.p, r, q.data);
    }
    queueStatus();
  }

  function cancelRound(r) {
    if (!r.public || r.sim || r.vote?.phase === 'open') return;
    removeStart(r);
    r.rankGeneration = (r.rankGeneration || 0) + 1;
    r.rankPending = false;
    r.rankMatch = null;
    r.rankRoster = null;
    if (r.event?.rewarded && !r.event.locked) {
      r.event.pending = false;
      r.event.match = null;
      r.event.roster = null;
    }
    r.vote.phase = 'open';
    r.vote.deadline = null;
    r.vote.result = null;
    publish(r);
  }

  function beginVote(r) {
    if (!r.public || r.sim || r.vote.phase !== 'open' || !allReady(r)) return;
    if (r.event) {
      if (!r.event.locked && (0, serviceContext.eventClock)() >= r.event.plan.end) {
        closeRoom(r, 'Evento terminato.');
        return;
      }
      requestStart(r);
      return;
    }
    r.vote.phase = 'voting';
    r.vote.deadline = Date.now() + serviceContext.voteMs;
    publish(r);
  }

  function requestStart(r) {
    if (!serviceContext.startQueue.includes(r)) serviceContext.startQueue.push(r);
    if (r.public) r.vote.phase = 'waiting';
    publish(r);
  }

  function finishRound(r) {
    if (r.career || !r.finished) return;
    if (r.event) {
      removeStart(r);
      const returned = [...r.players.values()].filter((p) => p.ws && p.returned).map((p) => p.slot);
      if (!serviceContext.Events.advance(r.event, returned)) {
        closeRoom(
          r,
          r.event.result?.final
            ? 'Evento concluso.'
            : 'Campionato interrotto: partecipanti mancanti.'
        );
        return;
      }
      dropRace(r);
      r.running = false;
      r.finished = false;
      r.grid = null;
      r.lastWireState = null;
      r.last_recoveries = null;
      r.last_bridgeEvents = null;
      r.round++;
      r.track = r.event.plan.tracks[r.event.leg];
      freshVote(r);
      for (const p of r.players.values()) {
        p.ready = false;
        p.loaded = false;
        p.returned = false;
        p.lastWireTick = null;
        (0, serviceContext.send)(p, {
          type: 'round_reset',
          round: r.round,
          event: serviceContext.Events.view(r.event)
        });
      }
      publish(r);
      return;
    }
    removeStart(r);
    for (const p of [...r.players.values()])
      if (!p.ws || !p.returned) {
        (0, serviceContext.send)(p, {
          type: 'room_closed',
          reason: 'Tempo per rientrare in sala terminato.'
        });
        r.players.delete(p.slot);
        serviceContext.sessions.delete(p.token);
        p.token = null;
        p.room = null;
        p.slot = null;
      }
    r.lastTrack = r.track;
    r.rankMatch = null;
    r.rankRoster = null;
    r.rankPending = false;
    dropRace(r);
    r.running = false;
    r.finished = false;
    r.grid = null;
    r.lastWireState = null;
    r.round++;
    r.host =
      [...r.players.values()].find((p) => p === r.host) || r.players.values().next().value || null;
    if (r.public) freshVote(r);
    for (const p of r.players.values()) {
      p.ready = false;
      p.loaded = false;
      p.returned = false;
      p.lastWireTick = null;
      (0, serviceContext.send)(p, { type: 'round_reset', round: r.round });
    }
    if (!r.players.size && !serviceContext.queue.some((q) => q.code === r.code)) {
      closeRoom(r, 'Sala vuota.');
      return;
    }
    publish(r);
    drainQueues();
    if (!r.players.size) closeRoom(r, 'Sala vuota.');
  }

  function publish(r) {
    r.touched = Date.now();
    (0, serviceContext.broadcast)(r, roomState(r));
  }

  // The race of a room is over for good: if it has a thread, the thread goes back to waiting.
  function dropRace(r) {
    r.sim?.release?.();
    r.sim = null;
    r.starting = false;
  }

  function closeRoom(r, reason) {
    removeStart(r);
    for (const q of serviceContext.queue)
      if (q.code === r.code) {
        q.code = null;
        q.last = null;
      }
    if (r.sim && !r.finished)
      try {
        (0, serviceContext.sendDiagnostics)(r);
      } catch {}
    (0, serviceContext.broadcast)(r, {
      type: 'room_closed',
      reason,
      server: r.metrics ? { ...r.metrics, debtMs: r.accum ?? 0 } : null
    });
    for (const p of r.players.values()) {
      serviceContext.sessions.delete(p.token);
      p.token = null;
      p.room = null;
      p.slot = null;
    }
    r.players.clear();
    dropRace(r);
    serviceContext.rooms.delete(r.code);
  }

  function depart(p) {
    const r = p.room;
    if (!r) return;
    if (r.event?.locked && !r.event.result?.final) {
      closeRoom(r, 'Evento interrotto: un partecipante ha abbandonato.');
      return;
    }
    p.rankNonce = (p.rankNonce || 0) + 1;
    if (r.ranked && r.sim && !r.finished) {
      const entry = r.rankRoster?.find((x) => x.slot === p.slot);
      if (entry) entry.abandoned = true;
    }
    r.players.delete(p.slot);
    resetOverview(r);
    r.vote?.ballots.delete(p);
    const slot = p.slot;
    serviceContext.sessions.delete(p.token);
    p.token = null;
    p.detachedUntil = 0;
    p.room = null;
    p.slot = null;
    p.ready = false;
    p.loaded = false;
    if (!r.players.size) {
      closeRoom(r, 'Sala vuota.');
      return;
    }
    if (r.host === p)
      r.host = [...r.players.values()].find((x) => x.ws) || r.players.values().next().value;
    if (r.sim && !r.finished) {
      try {
        r.sim.leave(slot);
      } catch (e) {
        (0, serviceContext.engineFail)(r, e);
        return;
      }
      (0, serviceContext.broadcast)(r, { type: 'player_left', slot, replacedByCpu: true });
    }
    if (!r.sim && !allReady(r)) cancelRound(r);
    publish(r);
    (0, serviceContext.readyToRun)(r);
    if (r.public && r.finished && [...r.players.values()].every((x) => x.returned && x.ws))
      finishRound(r);
  }

  /** Out of the room, told why; the computer drives the car. */
  function putOut(p, reason) {
    (0, serviceContext.send)(p, { type: 'room_closed', reason });
    depart(p);
  }

  function roomCode() {
    let code;
    do {
      code = Array.from(
        { length: 6 },
        () =>
          serviceContext.ALPHABET[serviceContext.crypto.randomInt(serviceContext.ALPHABET.length)]
      ).join('');
    } while (serviceContext.rooms.has(code));
    return code;
  }

  function join(p, r, d) {
    if(!!r.privateSceneR18!==(p.privateSceneR18===1))return (0,serviceContext.error)(p,'Versione della sala non compatibile. Apri una nuova sala con la stessa versione del gioco.');
    if (!(0, serviceContext.allowedCar)(p.identity, r.event?.plan.forcedCar ?? d.car, r)) {
      if (!r.players.size) closeRoom(r, 'Vettura non disponibile');
      return (0, serviceContext.error)(p, 'Vettura non sbloccata nel profilo cloud.');
    }
    if (serviceContext.requireRegistered && !p.identity)
      return (0, serviceContext.error)(p, 'Account online richiesto.');
    if ((r.ranked || r.event?.rewarded) && (!p.identity || !p.rankAdmission))
      return (0, serviceContext.error)(p, 'Account classificato non valido.');
    if (p.room) return (0, serviceContext.error)(p, 'Esci prima dalla sala.');
    if (!canJoin(r)) return (0, serviceContext.error)(p, 'Sala non disponibile.');
    let slot = 0;
    while (r.players.has(slot)) slot++;
    p.room = r;
    p.slot = slot;
    p.lastWireTick = null;
    p.name =
      serviceContext.requireRegistered || r.ranked || r.event?.rewarded
        ? p.identity.name
        : String(d.name ?? 'Pilota')
            .replace(/[^\p{L}\p{N}_. -]/gu, '')
            .trim()
            .slice(0, 18) || 'Pilota';
    p.car =
      r.event?.plan.forcedCar ?? ((0, serviceContext.carId)(d.car, r) !== null ? d.car : 0);
    p.ready = false;
    p.loaded = false;
    p.returned = false;
    p.seq = -1;
    p.appliedSeq = -1;
    p.pendingInput = null;
    p.detachedUntil = 0;
    p.token = serviceContext.crypto.randomBytes(32).toString('hex');
    serviceContext.sessions.set(p.token, p);
    r.players.set(slot, p);
    if (!r.host) r.host = p;
    (0, serviceContext.send)(p, {
      type: 'joined',
      unlockedCars: p.identity?.unlockedCars || [],
      ...(serviceContext.qaCarLoan(p.identity,r)?{qaLoanCars:serviceContext.palco.privateCars?.()??serviceContext.ROSTER.map(car=>car.id)}:{}),
      code: r.code,
      slot,
      host: r.host === p,
      ranked: !!r.ranked,
      elimination: !!r.elimination,
      resumeToken: p.token,
      resumeMs: serviceContext.resumeMs
    });
    if (r.public && r.vote.phase === 'voting') cancelRound(r);
    publish(r);
  }

  function detach(p) {
    const r = p.room;
    if (!r) return;
    if (r.career && !r.finished) {
      closeRoom(r, 'Carriera interrotta: nessun risultato certificato.');
      return;
    }
    if (r.ranked && r.elimination && r.running && !r.finished) {
      const entry = r.rankRoster?.find((x) => x.slot === p.slot);
      if (entry) entry.assisted = true;
    }
    if (r.event?.rewarded && r.running && !r.finished) (r.event.assisted ??= new Set()).add(p.slot);
    p.detachedUntil = Date.now() + serviceContext.resumeMs;
    resetOverview(r);
    p.pendingInput = null;
    if (p.automation) serviceContext.Automation.reset(p.automation);
    p.automationCtl = null;
    serviceContext.counters.disconnects++;
    if (!r.sim) {
      p.ready = false;
      cancelRound(r);
    }
    if (r.sim && !r.finished) {
      try {
        r.sim.suspend(p.slot);
      } catch (e) {
        (0, serviceContext.engineFail)(r, e);
        return;
      }
    }
    (0, serviceContext.broadcast)(r, {
      type: 'player_disconnected',
      slot: p.slot,
      resumeMs: serviceContext.resumeMs,
      replacedByCpu: !!r.sim && !r.finished
    });
    publish(r);
    (0, serviceContext.readyToRun)(r);
  }

  function resetOverview(r){if(!r.sharedOverviewV1||!r.overview||r.running||r.finished)return;r.overview={epoch:r.overview.epoch+1,phase:'waiting',until:0};for(const p of r.players.values()){p.overviewReady=false;p.loaded=false;}}

  function resume(p, d) {
    if (p.room || p.queued)
      return (0, serviceContext.error)(p, 'Esci prima dalla sala o dalla coda.');
    const old =
      typeof d.token === 'string' && d.token.length === 64
        ? serviceContext.sessions.get(d.token)
        : null;
    const r = old?.room;
    if (r?.career && !r.finished) {
      (0, serviceContext.send)(p, {
        type: 'resume_rejected',
        message: 'Carriera certificata non riconnettibile.'
      });
      return;
    }
    if (
      !r ||
      (serviceContext.requireRegistered && !old.identity) ||
      r.code !==
        String(d.code ?? '')
          .trim()
          .toUpperCase() ||
      (!old.ws && old.detachedUntil <= Date.now())
    ) {
      (0, serviceContext.send)(p, {
        type: 'resume_rejected',
        message: 'Sessione scaduta o non valida.'
      });
      return;
    }
    if(!!r.privateSceneR18!==(p.privateSceneR18===1)){(0,serviceContext.send)(p,{type:'resume_rejected',message:'Versione della sala non compatibile.'});return;}
    // A cached client must not resume into a 3D mode it has not negotiated.
    // The existing seat/token are not disturbed; the pilot can retry after loading the new client.
    if (!r.finished && ((r.elimCamera50V1&&p.elimCamera50V1!==1)||(r.sharedOverviewV1 && p.sharedOverview!==1) || (r.turboSpintaV1 && p.turboSpinta !== 1) || (r.powerBalanceV1 && p.powerBalance !== 1) || (r.clawRangeV2 && p.clawRange !== 2) || (r.clawPassV1 && ![1,2].includes(p.clawPass)) || (r.clawPassV2 && p.clawPass !== 2) || (r.multiPickupV1 && p.multiPickup !== 1) || (r.shieldV1 && p.shield !== 1) || (r.rankPickupV1 && p.rankPickup !== 1) || (r.rankPickupV2 && p.rankPickupV2 !== 1) || (r.r43TrackFixesV1 && p.r43TrackFixesV1!==1) || (r.breakfastPickupsV1 && p.breakfastPickups!==1) || (r.clawChargesV1 && p.clawCharges !== 1) || (r.palco3d && ((r.extraElimR18 && p.palco3dExtraElimR18!==1) || (r.extraR11 && p.palco3dExtraR11!==1) || (r.palco3dGarage && p.palco3dGarage!==1) || (r.elimination && p.palco3dElimination !== 1) || (r.ranked && p.palco3dRanked !== 1) || (r.event && p.palco3dEvent !== 1) || (r.deskPowerV1 && p.palco3dDeskPower !== 1) || (r.clawSurfaceV1 && p.palco3dClawSurface !== 1) || (r.drivingV2 && p.palco3dOverdrive !== 1) || (r.fixedCurbsV1 && p.palco3dFixedCurbs !== 1) || (r.roadReturnV1 && p.palco3dRoadReturn !== 1))))) {
      (0, serviceContext.send)(p, { type: 'resume_rejected', message: 'Aggiorna il gioco per riconnetterti a questa gara.' });
      return;
    }
    if (r.sim?.remote && !r.finished && !(p.binarySnapshots && p.binaryVersion === 2 && p.deltaSnapshots)) {
      (0, serviceContext.send)(p, { type: 'resume_rejected', message: 'Aggiorna il gioco per riconnetterti a questa gara.' });
      return;
    }
    // A fresh connection can replace a half-open socket; stale callbacks cannot detach the new one.
    const prior = old.ws;
    serviceContext.peers.delete(p);
    serviceContext.peers.delete(old);
    old.ws = p.ws;
    old.deltaSnapshots = !!p.deltaSnapshots;
    old.binarySnapshots = !!p.binarySnapshots;
    old.binaryVersion = p.binaryVersion;
    old.turboSpinta = p.turboSpinta;
    old.powerBalance = p.powerBalance;
    old.clawRange = p.clawRange;
    old.clawPass = p.clawPass;
    old.multiPickup = p.multiPickup;
    old.shield = p.shield;
    old.rankPickup = p.rankPickup;
    old.rankPickupV2 = p.rankPickupV2;
    old.r43TrackFixesV1 = p.r43TrackFixesV1;
    old.breakfastPickups=p.breakfastPickups;
    old.sharedOverview=p.sharedOverview;
    old.clawCharges = p.clawCharges;
    old.palco3d = p.palco3d;
    old.elimCamera50V1=p.elimCamera50V1;
    old.palco3dGarage=p.palco3dGarage;
    old.palco3dExtraElimR18=p.palco3dExtraElimR18;
    old.palco3dExtraR11=p.palco3dExtraR11;
    old.privateSceneR18=p.privateSceneR18;
    old.palco3dElimination = p.palco3dElimination;
    old.palco3dRanked = p.palco3dRanked;
    old.palco3dEvent = p.palco3dEvent;
    old.palco3dDeskPower = p.palco3dDeskPower;
    old.palco3dClawSurface = p.palco3dClawSurface;
    old.palco3dOverdrive = p.palco3dOverdrive;
    old.palco3dFixedCurbs = p.palco3dFixedCurbs;
    old.palco3dRoadReturn = p.palco3dRoadReturn;
    old.lastWireTick = null;
    old.lastResyncAt = 0;
    old.windowAt = p.windowAt;
    old.count = p.count;
    old.detachedUntil = 0;
    resetOverview(r);
    old.pendingInput = null;
    if (old.automation) serviceContext.Automation.reset(old.automation);
    old.automationCtl = null;
    serviceContext.peers.add(old);
    if (prior && prior !== old.ws) prior.close(1008, 'session replaced');
    try {
      if (r.sim && !r.finished) r.sim.resume(old.slot);
      serviceContext.counters.reconnects++;
      (0, serviceContext.send)(old, {
        type: 'resumed',
        unlockedCars: old.identity?.unlockedCars || [],
        ...(serviceContext.qaCarLoan(old.identity,r)?{qaLoanCars:serviceContext.palco.privateCars?.()??serviceContext.ROSTER.map(car=>car.id)}:{}),
        code: r.code,
        slot: old.slot,
        host: r.host === old,
        event: serviceContext.Events.view(r.event),
        elimination: !!r.elimination,
        ...serviceContext.palco.told(r),
        ...(r.rankMatch ? { rankMatch: r.rankMatch } : {}),
        lastSeq: old.seq,
        running: !!r.running,
        finished: !!r.finished,
        track: r.track,
        capacity: r.capacity,
        members: r.grid ?? members(r),
        gridSlots: r.gridSlots,
        ...(r.initialGrid?{initialGrid:r.initialGrid}:{}),
        loaded: old.loaded
      });
      (0, serviceContext.send)(old, roomState(r));
      if (r.sim && !r.starting) {
        if (!r.running && !r.finished && !old.loaded)
          (0, serviceContext.send)(old, {
            type: 'start',
            track: r.track,
            capacity: r.capacity,
            members: r.grid,
            gridSlots: r.gridSlots,
            ...(r.initialGrid?{initialGrid:r.initialGrid}:{}),
            engine: serviceContext.BUILD,
            elimination: !!r.elimination,
            ...serviceContext.palco.told(r),
            ...(r.rankMatch ? { rankMatch: r.rankMatch } : {}),
            ...(r.event ? { event: serviceContext.Events.view(r.event) } : {})
          });
        // A race in its thread sends the whole state itself, with its next snapshot.
        const live = r.sim.remote && r.running && !r.finished;
        const state = live ? {} : { ...r.sim.state() };
        state.inputAcks = Array.from(
          { length: r.capacity },
          (_, i) => r.players.get(i)?.appliedSeq ?? -1
        );
        state.server = { ...r.metrics, debtMs: r.accum ?? 0 };
        if (!live) (0, serviceContext.send)(old, { type: 'snapshot', state });
        if (r.finished) {
          (0, serviceContext.sendDiagnostics)(r, old);
          if (r.event?.result)
            (0, serviceContext.send)(old, {
              type: 'event_result',
              event: serviceContext.Events.view(r.event)
            });
          (0, serviceContext.send)(old, {
            type: 'finish',
            results: r.sim.results(),
            ...(r.elimination ? { elimination: r.sim.state().elimination } : {})
          });
        }
      }
      (0, serviceContext.broadcast)(r, { type: 'player_reconnected', slot: old.slot });
      publish(r);
      (0, serviceContext.readyToRun)(r);
    } catch (e) {
      (0, serviceContext.engineFail)(r, e);
    }
    return old;
  }

  return {
    active,
    members,
    roomState,
    publicVote,
    freshVote,
    removeStart,
    canJoin,
    allReady,
    createRoom,
    listRooms,
    queueStatus,
    unqueue,
    enqueue,
    openPublic,
    drainQueues,
    cancelRound,
    beginVote,
    requestStart,
    finishRound,
    publish,
    closeRoom,
    depart,
    putOut,
    roomCode,
    join,
    detach,
    resume
  };
};
