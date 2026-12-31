'use strict';

// Ranked and rewarded-event admission, preparation and settlement.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: CAP, EventReward, Events, MAX_ROOMS, ROSTER, Ranked, TRACKS, accountInUse,
//   allReady, allowedCar, beginVote, canJoin, cancelRound, createRoom, enqueue, error,
//   eventClock, eventRewardsEnabled, eventsEnabled, join, openPublic, peers, processStarts,
//   publish, rankedHost, requireRegistered, rooms, send.
module.exports = function createRankedEvents(serviceContext) {
  function findRanked(p, d) {
    if (
      !serviceContext.rankedHost ||
      p.room ||
      p.queued ||
      p.rankBusy ||
      !serviceContext.CAP.includes(d.capacity)
    )
      return (0, serviceContext.error)(p, 'Gara classificata non disponibile.');
    if (typeof d.ticket !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(d.ticket))
      return (0, serviceContext.error)(p, 'Accesso account richiesto.');
    const socket = p.ws,
      nonce = (p.rankNonce = (p.rankNonce || 0) + 1);
    p.rankBusy = true;
    Promise.resolve()
      .then(() => serviceContext.rankedHost.admit(d.ticket))
      .then((v) => {
        if (p.ws !== socket || !p.ws || p.ws.closed || p.rankNonce !== nonce || p.room || p.queued)
          return;
        const id = serviceContext.Ranked.identity(v);
        if (serviceContext.requireRegistered && (0, serviceContext.accountInUse)(p, id.pilot))
          return (0, serviceContext.error)(p, 'Account già in una sala o in coda.');
        if (
          [...serviceContext.peers].some(
            (x) =>
              x !== p &&
              x.identity?.pilot === id.pilot &&
              (x.room?.ranked || x.room?.event?.rewarded || x.queued)
          ) ||
          [...serviceContext.rooms.values()].some(
            (r) =>
              (r.ranked || r.event?.rewarded) &&
              [...r.players.values()].some((x) => x !== p && x.identity?.pilot === id.pilot)
          )
        )
          return (0, serviceContext.error)(p, 'Account già in una sala classificata.');
        const today = p.privateSceneR18 === 1;
        if (!(0, serviceContext.allowedCar)(id, d.car, { privateSceneR18: today, public: true, ranked: true }))
          return (0, serviceContext.error)(p, 'Vettura non sbloccata nel profilo cloud.');
        p.identity = id;
        p.rankAdmission = id.admission;
        const elimination = d.type === 'find_ranked_elimination';
        const r = (0, serviceContext.openPublic)(d.capacity, true, elimination, today);
        if (r) return (0, serviceContext.join)(p, r, { ...d, ranked: true, name: id.name });
        if (serviceContext.rooms.size < serviceContext.MAX_ROOMS)
          return (0, serviceContext.join)(
            p,
            (0, serviceContext.createRoom)({ ...d, ranked: true, privateSceneR18: today }, true, null, elimination),
            { ...d, ranked: true, name: id.name }
          );
        if (elimination) return (0, serviceContext.error)(p, 'Sale Eliminazione occupate.');
        const target = [...serviceContext.rooms.values()].find(
          (r) => r.ranked && !r.elimination && r.capacity === d.capacity && !!r.privateSceneR18 === today
        );
        return (0, serviceContext.enqueue)(
          p,
          { name: id.name, car: d.car, capacity: d.capacity, ranked: true },
          target
        );
      })
      .catch(() => {
        if (p.ws === socket && p.rankNonce === nonce)
          (0, serviceContext.error)(p, 'Account o cloud non disponibile.');
      })
      .finally(() => {
        if (p.rankNonce === nonce) p.rankBusy = false;
      });
  }

  function rankedReady(p, r, d) {
    if (!d.ready) {
      p.rankNonce = (p.rankNonce || 0) + 1;
      p.rankBusy = false;
      p.ready = false;
      (0, serviceContext.cancelRound)(r);
      (0, serviceContext.publish)(r);
      return;
    }
    if (p.ready || p.rankBusy) return;
    if (typeof d.ticket !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(d.ticket))
      return (0, serviceContext.error)(p, 'Accesso account richiesto.');
    const socket = p.ws,
      nonce = (p.rankNonce = (p.rankNonce || 0) + 1);
    p.rankBusy = true;
    Promise.resolve()
      .then(() => serviceContext.rankedHost.admit(d.ticket))
      .then((v) => {
        if (
          p.ws !== socket ||
          !p.ws ||
          p.ws.closed ||
          p.rankNonce !== nonce ||
          p.room !== r ||
          r.sim
        )
          return;
        const id = serviceContext.Ranked.identity(v);
        if (id.pilot !== p.identity?.pilot)
          return (0, serviceContext.error)(p, 'Account differente dalla sala.');
        if (!(0, serviceContext.allowedCar)(id, p.car, r))
          return (0, serviceContext.error)(p, 'Vettura non sbloccata nel profilo cloud.');
        p.identity = id;
        p.rankAdmission = id.admission;
        p.ready = true;
        if ((0, serviceContext.allReady)(r)) (0, serviceContext.beginVote)(r);
        (0, serviceContext.publish)(r);
      })
      .catch(() => {
        if (p.ws === socket && p.rankNonce === nonce)
          (0, serviceContext.error)(p, 'Account o cloud non disponibile.');
      })
      .finally(() => {
        if (p.rankNonce === nonce) p.rankBusy = false;
      });
  }

  function prepareRanked(r) {
    if (!serviceContext.rankedHost || r.rankPending || r.sim) return;
    const ps = [...r.players.values()],
      roster = ps.map((p) => ({
        pilot: p.identity?.pilot,
        slot: p.slot,
        admission: p.rankAdmission,
        abandoned: false
      }));
    if (roster.some((x) => !x.pilot || !x.admission)) {
      for (const p of ps) p.ready = false;
      (0, serviceContext.cancelRound)(r);
      (0, serviceContext.publish)(r);
      return;
    }
    const generation = (r.rankGeneration = (r.rankGeneration || 0) + 1);
    r.rankPending = true;
    Promise.resolve()
      .then(() =>
        serviceContext.rankedHost.start(
          r.elimination ? 'elimination' : 'race',
          roster.map((x) => x.admission)
        )
      )
      .then((m) => {
        if (
          !serviceContext.rooms.has(r.code) ||
          r.rankGeneration !== generation ||
          !(0, serviceContext.allReady)(r) ||
          r.sim
        )
          return;
        if (
          !m?.match ||
          !Array.isArray(m.players) ||
          m.players.length !== roster.length ||
          roster.some((x) => !m.players.includes(x.pilot))
        )
          throw Error('Invalid match');
        r.rankMatch = m.match;
        r.rankRoster = roster;
        r.rankPending = false;
        for (const p of ps) p.rankAdmission = null;
        (0, serviceContext.processStarts)();
      })
      .catch(() => {
        if (!serviceContext.rooms.has(r.code) || r.rankGeneration !== generation) return;
        r.rankPending = false;
        for (const p of ps) {
          p.ready = false;
          p.rankAdmission = null;
          (0, serviceContext.error)(p, 'Classifica non disponibile: riconferma pronto.');
        }
        (0, serviceContext.cancelRound)(r);
        (0, serviceContext.publish)(r);
      });
  }

  function settleRanked(r, st) {
    if (!r.ranked || !r.rankMatch || !r.rankRoster || !serviceContext.rankedHost) return;
    let players;
    try {
      if (r.elimination && r.rankRoster.some((x) => x.assisted && !x.abandoned)) {
        for (const p of r.players.values())
          (0, serviceContext.send)(p, { type: 'ranked_result', match: r.rankMatch, void: true });
        return;
      }
      players = r.elimination
        ? serviceContext.Ranked.classifyElimination(r.rankRoster, st)
        : serviceContext.Ranked.classify(r.rankRoster, r.sim.results(), st);
    } catch (e) {
      console.error('[ranked classification]', e.message);
      return;
    } // Cosmetic weekly credit is stricter than rating settlement: only full, non-assisted real-player completions.
    const actual = r.elimination ? null : r.sim.results();
    players = players.map((p) => {
      const member = r.rankRoster.find((x) => x.pilot === p.id);
      return {
        ...p,
        completed:
          !!member &&
          !member.assisted &&
          !p.abandoned &&
          (r.elimination
            ? st.finished === true
            : actual.some(
                (x) => x.id === member.slot && x.done === true && Number.isFinite(x.finishTime)
              ))
      };
    });
    const match = r.rankMatch,
      participants = [...r.players.values()];
    setImmediate(() =>
      serviceContext.Ranked.finish(serviceContext.rankedHost, match, players)
        .then((v) => {
          for (const p of participants)
            if (p.ws && p.identity) {
              const own = v.players?.find((x) => x.id === p.identity.pilot);
              if (own)
                (0, serviceContext.send)(p, {
                  type: 'ranked_result',
                  match,
                  rating: own.rating,
                  delta: own.delta,
                  psEarned: Number.isSafeInteger(own.psEarned) ? own.psEarned : 0
                });
              else
                (0, serviceContext.send)(p, {
                  type: 'ranked_result',
                  match,
                  duplicate: !!v.duplicate
                });
            }
        })
        .catch(() => {
          for (const p of participants)
            (0, serviceContext.send)(p, {
              type: 'ranked_result',
              match,
              error: 'Risultato non sincronizzato'
            });
          console.error('[ranked] result delivery failed', match);
        })
    );
  }

  function findRewardedEvent(p, d) {
    if (
      !serviceContext.eventsEnabled ||
      !serviceContext.eventRewardsEnabled ||
      !serviceContext.rankedHost ||
      p.room ||
      p.queued ||
      p.rankBusy ||
      !serviceContext.CAP.includes(d.capacity) ||
      typeof d.ticket !== 'string' ||
      !/^[A-Za-z0-9_-]{43}$/.test(d.ticket)
    )
      return (0, serviceContext.error)(p, 'Evento con premi non disponibile.');
    const socket = p.ws,
      nonce = (p.rankNonce = (p.rankNonce || 0) + 1);
    p.rankBusy = true;
    Promise.resolve()
      .then(() => serviceContext.rankedHost.admit(d.ticket))
      .then((v) => {
        if (p.ws !== socket || !p.ws || p.ws.closed || p.rankNonce !== nonce || p.room || p.queued)
          return;
        const id = serviceContext.Ranked.identity(v);
        if (serviceContext.requireRegistered && (0, serviceContext.accountInUse)(p, id.pilot))
          return (0, serviceContext.error)(p, 'Account già in una sala o in coda.');
        if (
          [...serviceContext.peers].some(
            (x) =>
              x !== p &&
              x.identity?.pilot === id.pilot &&
              (x.room?.ranked || x.room?.event?.rewarded || x.queued)
          ) ||
          [...serviceContext.rooms.values()].some(
            (r) =>
              (r.ranked || r.event?.rewarded) &&
              [...r.players.values()].some((x) => x !== p && x.identity?.pilot === id.pilot)
          )
        )
          return (0, serviceContext.error)(p, 'Account già in una competizione.');
        const today = p.privateSceneR18 === 1;
        const plan = serviceContext.Events.plan(
          (0, serviceContext.eventClock)(),
          serviceContext.TRACKS,
          serviceContext.ROSTER
        );
        let r = [...serviceContext.rooms.values()].find(
          (r) =>
            r.event?.rewarded &&
            !!r.privateSceneR18 === today &&
            r.event.plan.week === plan.week &&
            r.capacity === d.capacity &&
            (0, serviceContext.canJoin)(r)
        );
        if (!r) {
          if (serviceContext.rooms.size >= serviceContext.MAX_ROOMS)
            return (0, serviceContext.error)(p, 'Sale evento occupate.');
          r = (0, serviceContext.createRoom)({ capacity: d.capacity, ranked: false, privateSceneR18: today }, true, plan);
          r.event.rewarded = true;
        }
        p.identity = id;
        p.rankAdmission = id.admission;
        (0, serviceContext.join)(p, r, { car: d.car });
      })
      .catch(() => {
        if (p.ws === socket && p.rankNonce === nonce)
          (0, serviceContext.error)(p, 'Account o cloud non disponibile.');
      })
      .finally(() => {
        if (p.rankNonce === nonce) p.rankBusy = false;
      });
  }

  function prepareRewardedEvent(r) {
    const e = r.event,
      ps = [...r.players.values()],
      roster = ps.map((p) => ({
        pilot: p.identity?.pilot,
        slot: p.slot,
        admission: p.rankAdmission
      }));
    if (roster.some((x) => !x.pilot || !x.admission)) {
      for (const p of ps) p.ready = false;
      (0, serviceContext.cancelRound)(r);
      (0, serviceContext.publish)(r);
      return;
    }
    const generation = (r.rankGeneration = (r.rankGeneration || 0) + 1);
    e.pending = true;
    Promise.resolve()
      .then(() =>
        serviceContext.rankedHost.start(
          'event',
          roster.map((x) => x.admission),
          e.plan.week
        )
      )
      .then((m) => {
        if (
          !serviceContext.rooms.has(r.code) ||
          generation !== r.rankGeneration ||
          !(0, serviceContext.allReady)(r) ||
          r.sim
        )
          return;
        if (
          !m?.match ||
          !Array.isArray(m.players) ||
          m.players.length !== roster.length ||
          roster.some((x) => !m.players.includes(x.pilot))
        )
          throw Error('Invalid match');
        e.match = m.match;
        e.roster = roster;
        e.pending = false;
        for (const p of ps) p.rankAdmission = null;
        (0, serviceContext.processStarts)();
      })
      .catch(() => {
        if (!serviceContext.rooms.has(r.code) || generation !== r.rankGeneration) return;
        e.pending = false;
        for (const p of ps) {
          p.ready = false;
          p.rankAdmission = null;
          (0, serviceContext.error)(p, 'Premi evento non disponibili: riconferma pronto.');
        }
        (0, serviceContext.cancelRound)(r);
        (0, serviceContext.publish)(r);
      });
  }

  function settleRewardedEvent(r, st) {
    const e = r.event;
    serviceContext.EventReward.observe(e, st);
    if (!e.result.final) return;
    const players = serviceContext.EventReward.players(e),
      match = e.match,
      participants = [...r.players.values()];
    setImmediate(() =>
      serviceContext.Ranked.finish(serviceContext.rankedHost, match, players)
        .then((v) => {
          for (const p of participants) {
            if (p.room !== r || !p.ws) continue;
            const own = v.players?.find((x) => x.id === p.identity?.pilot);
            (0, serviceContext.send)(p, {
              type: 'event_reward',
              match,
              credited: own?.credited === true,
              duplicate: v.duplicate === true,
              reward: own?.reward ?? null
            });
          }
        })
        .catch(() => {
          for (const p of participants)
            if (p.room === r)
              (0, serviceContext.send)(p, {
                type: 'event_reward',
                match,
                error: 'Risultato in attesa di sincronizzazione'
              });
        })
    );
  }

  return {
    findRanked,
    rankedReady,
    prepareRanked,
    settleRanked,
    findRewardedEvent,
    prepareRewardedEvent,
    settleRewardedEvent
  };
};
