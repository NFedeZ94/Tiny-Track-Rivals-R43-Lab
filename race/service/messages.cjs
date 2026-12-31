'use strict';

// Inbound message validation, rate limit, R45 ruleset and command dispatch.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: CAP, Events, MAX_ROOMS, ROSTER, RULESET, TRACKS, allReady, allowedCar,
//   beginVote, canJoin, cancelRound, casualAdmission, casualAdmissions, clamp, counters,
//   createRoom, depart, drainQueues, eliminationEnabled, enqueue, eventClock, eventsEnabled,
//   findRanked, findRewardedEvent, finishRound, hostMetrics, join, listRooms, openPublic,
//   performance, processStarts, publish, queue, rankedReady, readyToRun, removeStart,
//   requestStart, requireRegistered, resultMs, resume, rooms, send, startQueue, unqueue.
module.exports = function createMessages(serviceContext) {
  function receive(p, raw, admitted = false) {
    const receiveStarted = serviceContext.performance.now(),
      now = Date.now();
    if (now - p.windowAt >= 1000) {
      p.windowAt = now;
      p.count = 0;
    }
    if (++p.count > 120) {
      p.ws.close(1008, 'rate limit');
      return;
    }
    let d;
    try {
      d = JSON.parse(raw);
    } catch {
      return error(p, 'JSON non valido.');
    }
    if (!d || Array.isArray(d) || typeof d !== 'object') return error(p, 'Messaggio non valido.');
    if (d.ruleset !== serviceContext.RULESET)
      return error(p, 'Versione client incompatibile: R45 richiesta.');
    if (d.type === 'snapshot_mode') {
      if (!p.room) {
        p.binaryVersion = d.mode === 'binary-v2' ? 2 : d.mode === 'binary-v1' ? 1 : 0;
        p.binarySnapshots = !!p.binaryVersion;
        p.deltaSnapshots = p.binarySnapshots || d.mode === 'delta-v1';
        p.turboSpinta = serviceContext.palco.askedTurboSpinta?.(d) ?? 0;
        p.powerBalance = serviceContext.palco.askedPowerBalance?.(d) ?? 0;
        p.clawRange = serviceContext.palco.askedClawRange?.(d) ?? 0;
        p.clawPass = serviceContext.palco.askedClawPass?.(d) ?? 0;
        p.multiPickup = serviceContext.palco.askedMultiPickup?.(d) ?? 0;
        p.shield = serviceContext.palco.askedShield?.(d) ?? 0;
        p.rankPickup = serviceContext.palco.askedRankPickup?.(d) ?? 0;
        p.r43TrackFixesV1=serviceContext.palco.askedR43TrackFixesV1?.(d)??0;
        p.rankPickupV2 = serviceContext.palco.askedRankPickupV2?.(d) ?? 0;
        p.breakfastPickups = serviceContext.palco.askedBreakfastPickups?.(d) ?? 0;
        p.sharedOverview=d.sharedOverview===1?1:0;
        p.clawCharges = serviceContext.palco.askedClawCharges?.(d) ?? 0;
        p.palco3d = serviceContext.palco.asked(d);
        p.elimCamera50V1=serviceContext.palco.askedElimCamera50?.(d)??0;
        p.palco3dGarage=serviceContext.palco.askedGarage?.(d)??0;
        p.palco3dExtraElimR18=serviceContext.palco.askedExtraElimR18?.(d)??0;
        p.palco3dExtraR11=serviceContext.palco.askedExtraR11?.(d)??0;
        p.privateSceneR18=serviceContext.palco.askedPrivateSceneR18?.(d)??0;
        p.palco3dElimination = serviceContext.palco.askedElimination?.(d) ?? 0;
        p.palco3dRanked = serviceContext.palco.askedRanked?.(d) ?? 0;
        p.palco3dEvent = serviceContext.palco.askedEvent?.(d) ?? 0;
        p.palco3dDeskPower = serviceContext.palco.askedDeskPower?.(d) ?? 0;
        p.palco3dClawSurface = serviceContext.palco.askedClawSurface?.(d) ?? 0;
        p.palco3dOverdrive = serviceContext.palco.askedOverdrive?.(d) ?? 0;
        p.palco3dFixedCurbs = serviceContext.palco.askedFixedCurbs?.(d) ?? 0;
        p.palco3dRoadReturn = serviceContext.palco.askedRoadReturn?.(d) ?? 0;
        p.lastWireTick = null;
      }
      return;
    }
    if (d.type === 'snapshot_resync') {
      if (p.room?.sim && now - (p.lastResyncAt || 0) >= 350) {
        p.lastResyncAt = now;
        p.lastWireTick = null;
        p.room.sim.wantFull?.();
      }
      return;
    }
    if (d.type === 'resume') return (0, serviceContext.resume)(p, d);
    if (d.type === 'ping') {
      if (Number.isSafeInteger(d.seq)) {
        const pong = { type: 'pong', seq: d.seq };
        if (d.diagnostic === true) {
          const w = p.ws, age = now - (w?.rttAt ?? 0);
          // Optional, bounded measurements of the same connection. No more
          // packets and no new snapshot fields; never report stale samples as fresh.
          pong.serverHandlerMs = +(serviceContext.performance.now() - receiveStarted).toFixed(3);
          pong.nativeRttMs = age >= 0 && age < 12000 && Number.isFinite(w?.rttRawMs) ? w.rttRawMs : null;
          pong.nativeRttAgeMs = pong.nativeRttMs === null ? null : age;
          pong.serverWritableBytes = Number.isSafeInteger(w?.socket?.writableLength) ? w.socket.writableLength : null;
        }
        (0, serviceContext.send)(p, pong);
      }
      if (d.quality === true && now - (p.qualityAt || 0) >= 2500) {
        p.qualityAt = now;
        p.ws?.ping();
        if (p.room) {
          const members = [...p.room.players.values()].map((m) => {
            const w = m.ws,
              valid = w && Number.isFinite(w.rttMs) && now - w.rttAt < 12000;
            return {
              slot: m.slot,
              ms: valid ? Math.round(w.rttMs) : null,
              jitter: valid ? Math.round(w.rttJitter) : null
            };
          });
          (0, serviceContext.send)(p, { type: 'peer_quality', members });
        }
      }
      return;
    }
    if (d.type === 'list_public') {
      if (now - (p.lastListAt || 0) >= 750) {
        p.lastListAt = now;
        (0, serviceContext.listRooms)(p);
      }
      return;
    }
    if (d.type === 'cancel_queue') {
      p.rankNonce = (p.rankNonce || 0) + 1;
      p.rankBusy = false;
      (0, serviceContext.unqueue)(p, true);
      return;
    }
    // A current authored client must never enter a legacy/public/competitive scene: its public rooms are of its own kind, and only if the server has them.
    if(p.privateSceneR18===1&&!serviceContext.palco.publicRevision?.()&&(['find_public','queue_public','find_elimination','find_ranked','find_ranked_elimination','find_event','find_event_rewarded'].includes(d.type)||d.type==='create'&&d.public===true))return error(p,'La versione R18 è disponibile soltanto nelle sale private compatibili.');
    if (d.type === 'career_start') return error(p, 'La Carriera si svolge sul dispositivo.');
    if (
      serviceContext.requireRegistered &&
      serviceContext.casualAdmissions.has(d.type) &&
      !admitted
    )
      return (0, serviceContext.casualAdmission)(p, d);
    // The kind of room this pilot can enter comes from what its page negotiated, never from the request.
    const today = p.privateSceneR18 === 1;
    if (d.type === 'find_ranked' || d.type === 'find_ranked_elimination') {
      if (d.type === 'find_ranked_elimination' && !serviceContext.eliminationEnabled)
        return error(p, 'Eliminazione non disponibile.');
      (0, serviceContext.findRanked)(p, d);
      return;
    }
    if (d.type === 'find_elimination') {
      if (
        !serviceContext.eliminationEnabled ||
        p.room ||
        p.queued ||
        p.rankBusy ||
        !serviceContext.CAP.includes(d.capacity)
      )
        return error(p, 'Eliminazione non disponibile.');
      const r =
        (0, serviceContext.openPublic)(d.capacity, false, true, today) ||
        (serviceContext.rooms.size < serviceContext.MAX_ROOMS
          ? (0, serviceContext.createRoom)({ ...d, ranked: false, privateSceneR18: today }, true, null, true)
          : null);
      if (!r) return error(p, 'Sale Eliminazione occupate.');
      return (0, serviceContext.join)(p, r, d);
    }
    if (d.type === 'find_event_rewarded') {
      (0, serviceContext.findRewardedEvent)(p, d);
      return;
    }
    if (d.type === 'find_event') {
      if (
        !serviceContext.eventsEnabled ||
        p.room ||
        p.queued ||
        p.rankBusy ||
        !serviceContext.CAP.includes(d.capacity)
      )
        return error(p, 'Evento non disponibile.');
      const now = (0, serviceContext.eventClock)();
      const plan = serviceContext.Events.plan(now, serviceContext.TRACKS, serviceContext.ROSTER);
      let r = [...serviceContext.rooms.values()].find(
        (r) =>
          r.event &&
          !r.event.rewarded &&
          !!r.privateSceneR18 === today &&
          r.event.plan.week === plan.week &&
          r.capacity === d.capacity &&
          (0, serviceContext.canJoin)(r)
      );
      if (!r) {
        if (serviceContext.rooms.size >= serviceContext.MAX_ROOMS)
          return error(p, 'Sale evento occupate. Riprova.');
        r = (0, serviceContext.createRoom)({ capacity: d.capacity, ranked: false, privateSceneR18: today }, true, plan);
      }
      return (0, serviceContext.join)(p, r, { name: d.name, car: d.car });
    }
    if (d.type === 'queue_public') {
      if (p.room || p.queued) return error(p, 'Esci prima dalla sala o dalla coda.');
      (0, serviceContext.drainQueues)();
      const target = serviceContext.rooms.get(
        String(d.code ?? '')
          .trim()
          .toUpperCase()
      );
      if (!target?.public || target.ranked || target.event || target.elimination || !!target.privateSceneR18 !== today)
        return error(p, 'Sala pubblica non disponibile.');
      if ((0, serviceContext.canJoin)(target)) return (0, serviceContext.join)(p, target, d);
      return (0, serviceContext.enqueue)(p, d, target);
    }
    if (d.type === 'find_public') {
      if (p.room || p.queued) return error(p, 'Sei già in sala o in coda.');
      if (!serviceContext.CAP.includes(d.capacity)) return error(p, 'Configurazione non valida.');
      (0, serviceContext.drainQueues)();
      const r = (0, serviceContext.openPublic)(d.capacity, false, false, today);
      if (r) return (0, serviceContext.join)(p, r, { ...d, ranked: false });
      if (serviceContext.rooms.size < serviceContext.MAX_ROOMS)
        return (0, serviceContext.join)(
          p,
          (0, serviceContext.createRoom)({ ...d, ranked: false, privateSceneR18: today }, true),
          d
        );
      const target = [...serviceContext.rooms.values()]
        .filter(
          (r) => r.public && !r.ranked && !r.event && !r.elimination && r.capacity === d.capacity && !!r.privateSceneR18 === today
        )
        .sort(
          (a, b) =>
            serviceContext.queue.filter((q) => q.code === a.code).length -
            serviceContext.queue.filter((q) => q.code === b.code).length
        )[0];
      return (0, serviceContext.enqueue)(p, { ...d, ranked: false }, target);
    }
    if (d.type === 'create') {
      if (p.room || p.queued) return error(p, 'Sei già in sala o in coda.');
      (0, serviceContext.drainQueues)();
      if (serviceContext.rooms.size >= serviceContext.MAX_ROOMS)
        return error(p, 'Limite sale raggiunto.');
      if (!serviceContext.CAP.includes(d.capacity) || !serviceContext.TRACKS.includes(d.track))
        return error(p, 'Configurazione non valida.');
      if (d.mode !== undefined && !['race', 'elimination'].includes(d.mode))
        return error(p, 'Modalità non valida.');
      if (d.mode === 'elimination' && (d.public === true || !serviceContext.eliminationEnabled))
        return error(p, 'Eliminazione privata non disponibile.');
      return (0, serviceContext.join)(
        p,
        (0, serviceContext.createRoom)(
          { ...d, ranked: false, privateSceneR18: today },
          d.public === true,
          null,
          d.mode === 'elimination'
        ),
        d
      );
    }
    if (d.type === 'join') {
      if (p.room || p.queued) return error(p, 'Esci prima dalla sala o dalla coda.');
      (0, serviceContext.drainQueues)();
      const target = serviceContext.rooms.get(
        String(d.code ?? '')
          .trim()
          .toUpperCase()
      );
      if (
        !target ||
        target.career ||
        target.ranked ||
        target.event ||
        (target.public && target.elimination)
      )
        return error(p, 'Sala non trovata.');
      if (target.public && !(0, serviceContext.canJoin)(target))
        return (0, serviceContext.enqueue)(p, d, target);
      return (0, serviceContext.join)(p, target, d);
    }
    if (d.type === 'leave') {
      p.rankNonce = (p.rankNonce || 0) + 1;
      p.rankBusy = false;
      (0, serviceContext.unqueue)(p);
      (0, serviceContext.depart)(p);
      (0, serviceContext.send)(p, { type: 'left' });
      return;
    }
    const r = p.room;
    if (!r) return error(p, 'Non sei in una sala.');
    if (
      r.career &&
      ['car', 'track', 'capacity', 'cpu_difficulty', 'ready', 'start'].includes(d.type)
    )
      return error(p, 'Regolamento Carriera fissato dal server.');
    if (d.type === 'return_lobby' && !r.career && r.finished) {
      p.returned = true;
      (0, serviceContext.send)(p, {
        type: 'return_wait',
        remainingMs: Math.max(0, serviceContext.resultMs - (now - r.finishedAt))
      });
      if ([...r.players.values()].every((x) => x.returned && x.ws))
        (0, serviceContext.finishRound)(r);
      return;
    }
    if (
      d.type === 'vote' &&
      r.public &&
      !r.event &&
      !r.sim &&
      ['open', 'voting'].includes(r.vote.phase)
    ) {
      if (!r.vote.candidates.includes(d.track)) return error(p, 'Circuito non votabile.');
      r.vote.ballots.set(p, d.track);
      (0, serviceContext.send)(p, { type: 'vote_self', track: d.track });
      return (0, serviceContext.publish)(r);
    }
    if (d.type === 'car' && !r.sim) {
      if (r.event && (r.event.plan.forcedCar !== null || r.event.locked))
        return error(p, 'Vettura fissata dal regolamento evento.');
      if (r.public && r.vote.phase !== 'open') return error(p, 'Votazione in corso.');
      if ((0, serviceContext.carId)(d.car, r) === null)
        return error(p, 'Vettura non valida.');
      if (!(0, serviceContext.allowedCar)(p.identity, d.car, r))
        return error(p, 'Vettura non sbloccata nel profilo cloud.');
      p.car = d.car;
      p.ready = false;
      return (0, serviceContext.publish)(r);
    }
    if (d.type === 'track' && !r.sim) {
      if (r.public) return error(p, 'Circuito deciso dal voto.');
      if (r.host !== p || !serviceContext.TRACKS.includes(d.track))
        return error(p, 'Circuito non valido o non autorizzato.');
      r.track = d.track;
      for (const x of r.players.values()) x.ready = false;
      return (0, serviceContext.publish)(r);
    }
    if (d.type === 'cpu_difficulty' && !r.sim) {
      if (r.public || r.host !== p || !['easy', 'medium', 'hard'].includes(d.value))
        return error(p, 'Difficoltà CPU non autorizzata.');
      r.cpuDifficulty = d.value;
      for (const x of r.players.values()) x.ready = false;
      return (0, serviceContext.publish)(r);
    }
    if (d.type === 'capacity' && !r.sim) {
      if (r.public) return error(p, 'Capienza pubblica fissa per la sala.');
      if (
        r.host !== p ||
        !serviceContext.CAP.includes(d.capacity) ||
        [...r.players.keys()].some((slot) => slot >= d.capacity)
      )
        return error(p, 'Numero vetture non valido o posti già occupati.');
      if (r.capacity !== d.capacity) {
        r.capacity = d.capacity;
        for (const x of r.players.values()) x.ready = false;
      }
      return (0, serviceContext.publish)(r);
    }
    if (d.type === 'ready' && !r.sim) {
      if (typeof d.ready !== 'boolean') return error(p, 'Pronto non valido.');
      if (r.ranked || (r.event?.rewarded && !r.event.locked))
        return (0, serviceContext.rankedReady)(p, r, d);
      p.ready = d.ready;
      if (r.public) {
        if (!(0, serviceContext.allReady)(r)) (0, serviceContext.cancelRound)(r);
        else (0, serviceContext.beginVote)(r);
      } else if (!(0, serviceContext.allReady)(r)) (0, serviceContext.removeStart)(r);
      return (0, serviceContext.publish)(r);
    }
    if (d.type === 'start') {
      if (r.sim || serviceContext.startQueue.includes(r) || (r.public && r.vote.phase !== 'open'))
        return;
      if (r.host !== p || !(0, serviceContext.allReady)(r))
        return error(p, 'Servono almeno due piloti pronti e il proprietario della sala.');
      if (r.public) {
        (0, serviceContext.beginVote)(r);
        return;
      }
      (0, serviceContext.requestStart)(r);
      (0, serviceContext.processStarts)();
      return;
    }
    if (d.type==='overview_ready'&&r.sharedOverviewV1&&r.sim&&!r.running&&!r.finished) {
      if(d.track!==r.track||d.epoch!==r.overview?.epoch||r.overview.phase==='zoom')return;
      if(!p.overviewReady){p.overviewReady=true;(0,serviceContext.publish)(r);}
      return (0,serviceContext.readyToRun)(r);
    }
    if (d.type === 'loaded' && r.sim && !r.running && !r.finished) {
      if(r.sharedOverviewV1&&(!r.overview||r.overview.phase!=='zoom'||d.epoch!==r.overview.epoch||!p.overviewReady||r.palco3d))return;
      if (d.track !== r.track) return error(p, 'Circuito non corrispondente.');
      p.loaded = true;
      (0, serviceContext.publish)(r);
      return (0, serviceContext.readyToRun)(r);
    }
    if (d.type === 'input' && r.running) {
      if (r.finished) {
        if (
          Number.isSafeInteger(d.seq) &&
          d.seq >= 0 &&
          typeof d.steer === 'number' &&
          Number.isFinite(d.steer) &&
          typeof d.gas === 'boolean' &&
          typeof d.brake === 'boolean'
        ) {
          serviceContext.counters.lateFinishInputs =
            (serviceContext.counters.lateFinishInputs || 0) + 1;
          return;
        }
        return error(p, 'Input non valido.');
      }
      if (
        !Number.isSafeInteger(d.seq) ||
        d.seq <= p.seq ||
        typeof d.steer !== 'number' ||
        !Number.isFinite(d.steer) ||
        typeof d.gas !== 'boolean' ||
        typeof d.brake !== 'boolean'
      )
        return error(p, 'Input non valido.');
      p.seq = d.seq;
      if (r.career) p.careerInput = true;
      serviceContext.hostMetrics.inputs++;
      if (r.sim.remote) {
        r.sim.input(p.slot, { steer: (0, serviceContext.clamp)(d.steer, -1, 1), gas: d.gas, brake: d.brake }, d.seq);
        return;
      }
      if (p.pendingInput) r.metrics.coalescedInputs++;
      p.pendingInput = {
        seq: d.seq,
        at: serviceContext.performance.now(),
        ctl: { steer: (0, serviceContext.clamp)(d.steer, -1, 1), gas: d.gas, brake: d.brake }
      };
      return;
    }
    if (d.type === 'action' && d.action === 'item') {
      if (!Number.isSafeInteger(d.id) || d.id < 1) return error(p, 'ID azione non valido.');
      const results = (p.itemResults ??= new Map());
      if (results.has(d.id)) {
        const known = results.get(d.id); // null: its race has not answered yet, and will
        return known ? (0, serviceContext.send)(p, known) : undefined;
      }
      if (d.id <= (p.lastItemId || 0))
        return (0, serviceContext.send)(p, {
          type: 'action_ack',
          id: d.id,
          ok: false,
          reason: 'expired'
        });
      p.lastItemId = d.id;
      let outcome;
      if (!r.running || r.finished) outcome = { ok: false, reason: 'not_running' };
      else if (d.expected === 'shield' && !r.shieldV1) outcome = {ok:false,reason:'item_changed'};
      else if (now - (p.itemAt || 0) < 100) outcome = { ok: false, reason: 'rate_limit' };
      else {
        p.itemAt = now;
        const expected = (['turbo', 'oil', 'claw'].includes(d.expected) || (r.shieldV1 && d.expected==='shield')) ? d.expected : null;
        if (r.sim.remote) {
          results.set(d.id, null);
          r.sim.item(p.slot, expected, (answer) => {
            const ack = { type: 'action_ack', id: d.id, ...(answer || { ok: false, reason: 'unknown' }) };
            results.set(d.id, ack);
            (0, serviceContext.send)(p, ack);
          });
          if (results.size > 64) results.delete(results.keys().next().value);
          return;
        }
        outcome = r.sim.item(p.slot, expected) || { ok: false, reason: 'unknown' };
      }
      const ack = { type: 'action_ack', id: d.id, ...outcome };
      results.set(d.id, ack);
      if (results.size > 64) results.delete(results.keys().next().value);
      return (0, serviceContext.send)(p, ack);
    }
    return error(p, 'Comando non disponibile.');
  }

  const error = (p, message) => {
    serviceContext.counters.rejected++;
    (0, serviceContext.send)(p, { type: 'error', message });
  };

  return { receive, error };
};
