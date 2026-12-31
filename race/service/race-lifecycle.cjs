'use strict';

// Admission to the simulation, grid allocation, loading barrier and engine failure handling.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: Automation, BUILD, Events, Grid, MAX_ACTIVE, SNAPSHOT, active, allReady,
//   broadcast, cancelRound, closeRoom, counters, cpuStats, crypto, eventClock, factory,
//   hostMetrics, lastRaceAdmission, members, moderationReady, performance, prepareRanked,
//   prepareRewardedEvent, publish, removeStart, rooms, snapshotPhase, startQueue.
module.exports = function createRaceLifecycle(serviceContext) {
  function processStarts() {
    while (serviceContext.startQueue.length) {
      const r = serviceContext.startQueue[0];
      if (!serviceContext.rooms.has(r.code) || r.sim || !(0, serviceContext.allReady)(r)) {
        (0, serviceContext.removeStart)(r);
        if (serviceContext.rooms.has(r.code)) (0, serviceContext.cancelRound)(r);
        continue;
      }
      if (!canStart(r)) break;
      if (!(0, serviceContext.moderationReady)(r)) break;
      if (r.event?.rewarded && !r.event.match) {
        if (!r.event.pending) (0, serviceContext.prepareRewardedEvent)(r);
        break;
      }
      if (r.ranked && !r.rankMatch) {
        if (!r.rankPending) (0, serviceContext.prepareRanked)(r);
        break;
      }
      (0, serviceContext.removeStart)(r);
      serviceContext.lastRaceAdmission = serviceContext.performance.now();
      startRace(r, Date.now());
      break;
    }
  }

  // Races in threads start as long as the processor has room for them (race/r48-capacity.cjs). A race that has to run here, for a page that cannot read
  // the bytes of a thread, starts only on an empty server: building it would freeze the others.
  function canStart(r = null) {
    const threads = serviceContext.raceThreads,
      elsewhere = !!threads?.usable() && (!r || serviceContext.palco.everyBinary(r));
    return (
      (0, serviceContext.active)() < serviceContext.MAX_ACTIVE &&
      ((0, serviceContext.active)() === 0 ||
        ((!threads || elsewhere) &&
          serviceContext.performance.now() - serviceContext.lastRaceAdmission >= 1500 &&
          serviceContext.hostMetrics.eventLoopUtilization <= 0.7 &&
          (!threads || (0, serviceContext.roomForRace)()) &&
          ![...serviceContext.rooms.values()].some(
            (room) => room.running && !room.finished && (room.accum ?? 0) > 75
          )))
    );
  }

  function engineFail(r, e) {
    serviceContext.counters.engineErrors++;
    console.error('[engine]', r.track, e);
    (0, serviceContext.closeRoom)(r, 'Errore del motore; sala chiusa.');
  }

  // No simulation steps while preparing the shared view. Monotonic delays, only connected humans.
  function readyToRun(r) {
    if (r.starting) return; // its thread is still building it
    if(r.sharedOverviewV1&&r.sim&&!r.running&&!r.finished){
      const o=r.overview, peers=[...r.players.values()], now=serviceContext.performance.now();
      // A detached human still holds a reserved seat until resume expiry or explicit departure.
      if(!o||!peers.length||!peers.every(p=>p.ws&&p.overviewReady))return;
      if(o.phase==='waiting'){o.phase='settling';o.until=now+1800;(0,serviceContext.publish)(r);return;}
      if(o.phase==='settling'){if(now<o.until)return;o.phase='zoom';o.until=now+2800;(0,serviceContext.publish)(r);if(r.palco3d)for(const p of peers)p.loaded=true;else return;}
      if(!r.palco3d&&(now<o.until||!peers.every(p=>p.loaded)))return;
    }
    if (
      !r.sim ||
      r.running ||
      r.finished ||
      !r.players.size ||
      ![...r.players.values()].every((p) => p.loaded || (!p.ws && p.detachedUntil))
    )
      return;
    try {
      r.sim.loaded();
      r.running = true;
      r.heardAt = r.runningAt = serviceContext.performance.now();
      r.accum = 0;
      r.lastLoop = serviceContext.performance.now();
      r.nextSnapshot = r.lastLoop + serviceContext.snapshotPhase;
      serviceContext.snapshotPhase = (serviceContext.snapshotPhase + 13) % serviceContext.SNAPSHOT;
      r.lastSnapshotTick = -1;
      r.lastDispatchAt = null;
      r.overloadSince = null;
      r.cpuAt = r.lastLoop;
      r.cpuStart = process.cpuUsage();
      r.cpuStat = (0, serviceContext.cpuStats)();
      (0, serviceContext.broadcast)(r, { type: 'all_loaded', track: r.track });
      (0, serviceContext.publish)(r);
    } catch (e) {
      engineFail(r, e);
    }
  }

  const gridPlayers = (r) =>
    [...r.players.values()].map((p) => ({ slot: p.slot, id: p.identity?.pilot || p.token }));

  function startRace(r, now) {
    const initBegan = serviceContext.performance.now();
    try {
      r.moderationKey = null;
      r.reviewId = serviceContext.crypto.randomUUID();
      r.gridSlots = r.career
        ? Array.from({ length: r.capacity }, (_, i) => i)
        : serviceContext.Grid.allocate(r.capacity, gridPlayers(r), r.previousGrid);
      if (r.event)
        serviceContext.Events.lock(
          r.event,
          (0, serviceContext.members)(r),
          r.capacity,
          (0, serviceContext.eventClock)()
        );
      const config = {
        track: r.track,
        capacity: r.capacity,
        members: (0, serviceContext.members)(r),
        gridSlots: r.gridSlots,
        career: r.career?.config,
        cpuDifficulty: r.cpuDifficulty,
        elimination: !!r.elimination,
        ...(r.event ? { event: serviceContext.Events.config(r.event) } : {})
      };
      r.overview = null;
      r.createdSim = now;
      r.sim = serviceContext.palco.start(r, config, serviceContext.factory, serviceContext.raceThreads);
      if (r.sim.remote) return awaitRace(r, r.sim, config, initBegan);
      raceBuilt(r, config, initBegan);
    } catch (e) {
      engineFail(r, e);
    }
  }

  // The race is being built in its thread: the room is taken, nobody waits. If the room closes or the pilots leave in the meantime, `r.sim` is no longer this one.
  function awaitRace(r, sim, config, began) {
    const mine = (work) => (m) => {
      if (r.sim !== sim) return;
      try {
        work(m);
      } catch (e) {
        engineFail(r, e);
      }
    };
    r.starting = true;
    sim
      .on('ready', mine(() => {
        r.starting = false;
        raceBuilt(r, config, began);
      }))
      .on('snap', mine((m) => (0, serviceContext.forwardSnapshot)(r, m)))
      .on('end', mine((m) => {
        r.metrics = { ...r.metrics, ...m.metrics };
        for (const [slot, seen] of m.automation) {
          const p = r.players.get(slot);
          if (p) p.automation = seen;
        }
        (0, serviceContext.completeRace)(r, m.state, Date.now());
      }))
      // One phone put down must not hold a public race open for a quarter of an hour: its car goes to the computer. Friends and events are left alone.
      .on('still', mine((m) => {
        const p = r.players.get(m.slot);
        if (p && r.public && !r.event) (0, serviceContext.putOut)(p, 'Sei rimasto fermo troppo a lungo: la tua auto ora la guida il computer.');
      }))
      .on('overload', mine((m) => {
        serviceContext.counters.overloads++;
        r.metrics = { ...r.metrics, ...m.metrics };
        (0, serviceContext.closeRoom)(r, 'Server sovraccarico persistente, gara interrotta.');
      }))
      .on('error', mine((m) => {
        throw Error(m.message);
      }));
  }

  function raceBuilt(r, config, initBegan) {
    const now = Date.now();
    try {
      r.initialGrid=r.privateSceneR18?r.sim.initialGrid?.()??null:null;
      if(r.privateSceneR18&&!r.initialGrid)throw Error('Missing authoritative R20 grid');
      serviceContext.hostMetrics.raceInitMs += serviceContext.performance.now() - initBegan;
      // Who was there when the race was built: the cars of the race are theirs, also if somebody has left since.
      r.grid = r.sim.remote ? config.members : (0, serviceContext.members)(r);
      r.lastWireState = null;
      for (const x of r.players.values()) x.lastWireTick = null;
      r.metrics = {
        steps: 0,
        snapshots: 0,
        maxBatchMs: 0,
        maxDebtMs: 0,
        batchMs: 0,
        batches: 0,
        avgStepMs: null,
        batchPerStepP95Ms: null,
        loopP95Ms: null,
        loopMaxMs: 0,
        snapshotBuildMs: 0,
        maxSnapshotBuildMs: 0,
        snapshotBytes: 0,
        wirePayloadBytes: 0,
        wireDeltaFrames: 0,
        wireFullFrames: 0,
        skippedSlowPeers: 0,
        skippedSnapshots: 0,
        coalescedInputs: 0,
        appliedInputs: 0,
        inputQueueP95Ms: null,
        cpuMsPerSec: null,
        overloadWarnings: 0
      };
      r.samples = { step: [], loop: [], input: [] };
      r.avgStep = 1;
      r.createdSim = now;
      r.overview=r.sharedOverviewV1?{epoch:1,phase:'waiting',until:0}:null;
      for (const x of r.players.values()) {
        x.loaded = false;
        x.overviewReady=false;
        x.seq = -1;
        x.appliedSeq = -1;
        x.pendingInput = null;
        x.automation = x.identity?.pilot ? serviceContext.Automation.create() : null;
        x.automationCtl = null;
        x.careerInput = false;
        x.itemResults = new Map();
        x.lastItemId = 0;
        x.itemAt = 0;
      }
      (0, serviceContext.broadcast)(r, {
        type: 'start',
        track: r.track,
        capacity: r.capacity,
        members: r.grid,
        gridSlots: r.gridSlots,
        ...(r.initialGrid?{initialGrid:r.initialGrid}:{}),
        career: r.career?.config,
        engine: serviceContext.BUILD,
        elimination: !!r.elimination,
        ...serviceContext.palco.told(r),
        ...(r.rankMatch ? { rankMatch: r.rankMatch } : {}),
        ...(r.event ? { event: serviceContext.Events.view(r.event) } : {})
      });
      (0, serviceContext.publish)(r);
    } catch (e) {
      engineFail(r, e);
    }
  }

  return { processStarts, canStart, engineFail, readyToRun, gridPlayers, startRace };
};
