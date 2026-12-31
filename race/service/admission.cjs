'use strict';

// WebSocket origin/path/capacity guard, account admission and moderation.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: BUILD, CAP, MAX_PEERS, PROTOCOL, RELEASE, ROSTER, RULESET, Ranked, TRACKS,
//   acceptWebSocket, allowNoOrigin, allowed, cancelRound, closing, depart, detach,
//   eliminationEnabled, error, eventRewardsEnabled, eventsEnabled, lastWsLog, peers, publish,
//   rankedHost, receive, removeStart, requireRegistered, resumeMs, rooms, send, unqueue,
//   wsAdmission.
module.exports = function createAdmission(serviceContext) {
  function rejectWs(reason, origin) {
    serviceContext.wsAdmission[reason]++;
    const now = Date.now();
    if (now - (serviceContext.lastWsLog[reason] || 0) >= 10000) {
      serviceContext.lastWsLog[reason] = now;
      console.warn(
        '[TTR WS DENY] ' +
          JSON.stringify({
            reason,
            origin: typeof origin === 'string' ? origin.slice(0, 200) : null,
            count: serviceContext.wsAdmission[reason]
          })
      );
    }
  }

  // This is a loan for registered casual private QA rooms, never ownership.
  function qaCarLoan(identity, room) {
    return !!(identity?.pilot && serviceContext.requireRegistered &&
      serviceContext.palco.privateAllCars?.() &&
      room?.privateSceneR18 === true && !room.public && !room.ranked && !room.event && !room.career);
  }

  // Private 3D rooms race with today's garage; every other race keeps the twenty numbers of the usual engine.
  function carId(index, room = null) {
    if (!Number.isInteger(index) || index < 0) return null;
    if (room?.privateSceneR18 === true && serviceContext.palco.privateCar)
      return serviceContext.palco.privateCar(index);
    return serviceContext.ROSTER[index]?.id ?? null;
  }

  // "Everybody in the same car": in such an event the car is lent to whoever enters, or only its owners could race.
  const eventCar = (index, room) => room?.event?.plan.forcedCar === index;

  function allowedCar(identity, index, room = null) {
    const id = carId(index, room);
    return (
      id !== null &&
      (!serviceContext.requireRegistered || qaCarLoan(identity, room) || eventCar(index, room) ||
        !!identity?.unlockedCars?.includes(id))
    );
  }

  function moderationReady(r) {
    if (
      !serviceContext.requireRegistered ||
      typeof serviceContext.rankedHost?.moderationCheck !== 'function'
    )
      return true;
    const ps = [...r.players.values()],
      ids = ps.map((p) => p.identity?.pilot);
    if (ids.some((x) => !x)) return false;
    const key = r.round + ':' + ids.join(',');
    if (r.moderationKey === key && Date.now() - r.moderationAt < 5000) return true;
    if (r.moderationPending || Date.now() < (r.moderationRetry || 0)) return false;
    r.moderationPending = true;
    Promise.resolve()
      .then(() => serviceContext.rankedHost.moderationCheck(ids))
      .then((v) => {
        if (
          !serviceContext.rooms.has(r.code) ||
          r.sim ||
          r.round + ':' + [...r.players.values()].map((p) => p.identity?.pilot).join(',') !== key
        )
          return;
        if (!Array.isArray(v?.blocked) || v.blocked.some((x) => !ids.includes(x)))
          throw Error('Invalid moderation response');
        if (v.blocked.length) {
          (0, serviceContext.removeStart)(r);
          for (const p of ps)
            if (v.blocked.includes(p.identity?.pilot) && p.room === r) {
              (0, serviceContext.send)(p, {
                type: 'room_closed',
                reason: 'Accesso online temporaneamente sospeso.'
              });
              (0, serviceContext.depart)(p);
            }
          if (serviceContext.rooms.has(r.code)) {
            for (const p of r.players.values()) p.ready = false;
            (0, serviceContext.cancelRound)(r);
            (0, serviceContext.publish)(r);
          }
          return;
        }
        r.moderationKey = key;
        r.moderationAt = Date.now();
      })
      .catch(() => {
        r.moderationRetry = Date.now() + 3000;
      })
      .finally(() => {
        r.moderationPending = false;
      });
    return false;
  }

  function accountInUse(p, id) {
    return (
      [...serviceContext.peers].some(
        (x) => x !== p && x.identity?.pilot === id && (x.room || x.queued)
      ) ||
      [...serviceContext.rooms.values()].some((r) =>
        [...r.players.values()].some((x) => x !== p && x.identity?.pilot === id)
      )
    );
  }

  function casualAdmission(p, d) {
    if (p.room || p.queued || p.rankBusy)
      return (0, serviceContext.error)(p, 'Accesso alla sala già in corso.');
    if (typeof d.ticket !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(d.ticket))
      return (0, serviceContext.error)(p, 'Account online richiesto.');
    const ws = p.ws,
      nonce = (p.rankNonce = (p.rankNonce || 0) + 1);
    p.rankBusy = true;
    Promise.resolve()
      .then(() => serviceContext.rankedHost.admit(d.ticket))
      .then((v) => {
        if (p.ws !== ws || !p.ws || p.ws.closed || p.rankNonce !== nonce || p.room || p.queued)
          return;
        const id = serviceContext.Ranked.identity(v);
        if (accountInUse(p, id.pilot))
          return (0, serviceContext.error)(p, 'Account già in una sala o in coda.');
        // The negotiated peer flag is set by the server; ignore client claims of room type.
        const candidate = p.privateSceneR18 === 1 && (d.type === 'create' && d.public !== true
          ? { privateSceneR18: true }
          : d.type === 'join'
            ? serviceContext.rooms.get(String(d.code ?? '').trim().toUpperCase())
            : { privateSceneR18: true, public: true }); // today's garage, but no loans
        if (!allowedCar(id, d.car, candidate))
          return (0, serviceContext.error)(p, 'Vettura non sbloccata nel profilo cloud.');
        p.identity = id;
        p.rankAdmission = null;
        p.rankBusy = false;
        (0, serviceContext.receive)(p, JSON.stringify({ ...d, name: id.name }), true);
      })
      .catch(() => {
        if (p.ws === ws && p.rankNonce === nonce)
          (0, serviceContext.error)(p, 'Account o cloud non disponibile.');
      })
      .finally(() => {
        if (p.rankNonce === nonce) p.rankBusy = false;
      });
  }

  const handleUpgrade = (req, socket, head) => {
    const origin = req.headers.origin;
    if (serviceContext.closing) {
      rejectWs('closing', origin);
      socket.end('HTTP/1.1 503 Service Unavailable\r\nConnection: close\r\n\r\n');
      return;
    }
    const reason =
      req.url !== '/ws-r16'
        ? 'wrongPath'
        : !(serviceContext.allowNoOrigin && !origin) && !serviceContext.allowed.has(origin)
          ? 'originDenied'
          : serviceContext.peers.size >= serviceContext.MAX_PEERS
            ? 'capacityDenied'
            : null;
    if (reason) {
      rejectWs(reason, origin);
      socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      return;
    }
    let p = { ws: null, room: null, slot: null, windowAt: Date.now(), count: 0, seq: -1 };
    const ws = (0, serviceContext.acceptWebSocket)(req, socket, head, {
      onMessage: (raw) => {
        if (p.ws !== ws) return;
        const replacement = (0, serviceContext.receive)(p, raw);
        if (replacement?.ws === ws) p = replacement;
      },
      onClose: () => {
        if (p.ws !== ws) return;
        serviceContext.peers.delete(p);
        p.ws = null;
        (0, serviceContext.unqueue)(p);
        (0, serviceContext.detach)(p);
      }
    });
    if (!ws) {
      rejectWs('badHandshake', origin);
      return;
    }
    serviceContext.wsAdmission.accepted++;
    p.ws = ws;
    serviceContext.peers.add(p);
    (0, serviceContext.send)(p, {
      type: 'hello',
      release: serviceContext.RELEASE,
      gameplayRevision: serviceContext.RULESET,
      gameplaySync: serviceContext.RULESET,
      protocol: serviceContext.PROTOCOL,
      engine: serviceContext.BUILD,
      authority: 'server',
      tracks: serviceContext.TRACKS,
      capacity: serviceContext.CAP,
      roster: serviceContext.ROSTER,
      ...(serviceContext.palco.privateCars?.() ? { privateCars: serviceContext.palco.privateCars() } : {}),
      resumeMs: serviceContext.resumeMs,
      features: [
        ...(serviceContext.requireRegistered
          ? ['registered_accounts_v1', 'certified_career_v1']
          : []),
        'public_rooms',
        'lobby_config',
        'capacity_change',
        'rtt_ping',
        'resume',
        'race_metrics',
        'action_ack',
        'authoritative_laps',
        'full_recovery_diagnostics',
        'snapshot_delta_v1',
        'snapshot_binary_v1',
        'snapshot_binary_v2',
        'public_queue_v2',
        'track_vote_v1',
        'public_rounds_v1',
        ...(serviceContext.rankedHost ? ['ranked_race_v1', 'ranked_vote_3_v1'] : []),
        ...(serviceContext.eventsEnabled ? ['weekly_event_v1'] : []),
        ...(serviceContext.eventsEnabled &&
        serviceContext.eventRewardsEnabled &&
        serviceContext.rankedHost
          ? ['weekly_event_rewards_v1']
          : []),
        ...(serviceContext.eliminationEnabled ? ['elimination_v1'] : []),
        ...(serviceContext.eliminationEnabled && serviceContext.rankedHost
          ? ['ranked_elimination_v1']
          : []),
        ...serviceContext.palco.feature(),
        ...(serviceContext.soloPrivate ? ['solo_private_v1'] : [])
      ]
    });
  };

  return { rejectWs, allowedCar, carId, qaCarLoan, moderationReady, accountInUse, casualAdmission, handleUpgrade };
};
