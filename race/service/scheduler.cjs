'use strict';

// Per-room scheduler, physics-step accounting, snapshot deadlines and finish handling.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: Automation, DT, Events, Grid, PACED, Ranked, SNAPSHOT, SNAPSHOT_HZ, allReady,
//   broadcast, broadcastSnapshot, cancelRound, closeRoom, counters, cpuStats, crypto, depart,
//   engineFail, finishRound, gridPlayers, hostMetrics, performance, publish, rankedHost,
//   requestStart, resultMs, rooms, sendDiagnostics, settleCertified, settleRanked,
//   settleRewardedEvent, snapshotDeadline, spinMs, weightedDraw.
module.exports = function createScheduler(serviceContext) {
  /** With many rooms, a fault in one must not take the others with it: that room closes, the server goes on. */
  function visitRoom(r, now, wall) {
    try {
      visit(r, now, wall);
    } catch (e) {
      (0, serviceContext.engineFail)(r, e);
    }
  }

  function visit(r, now, wall) {
    // The room may have been closed while another room yielded to network I/O.
    if (serviceContext.rooms.get(r.code) !== r) return;
    for (const p of [...r.players.values()])
      if (!p.ws && p.detachedUntil && wall >= p.detachedUntil) {
        serviceContext.counters.resumeExpired++;
        (0, serviceContext.depart)(p);
      }
    if (!serviceContext.rooms.has(r.code)) return;
    if (!r.sim) {
      if (wall - r.touched > 15 * 60e3) {
        (0, serviceContext.closeRoom)(r, 'Sala inattiva.');
        return;
      }
      if (r.public) {
        const v = r.vote;
        if (v.phase !== 'open' && !(0, serviceContext.allReady)(r))
          (0, serviceContext.cancelRound)(r);
        else if (v.phase === 'voting' && wall >= v.deadline) {
          v.result =
            r.ranked || r.elimination
              ? serviceContext.Ranked.drawVote(v.candidates, v.ballots)
              : (0, serviceContext.weightedDraw)(v.candidates, v.ballots);
          v.phase = 'spin';
          v.deadline = wall + serviceContext.spinMs;
          r.track = v.result.selected;
          (0, serviceContext.publish)(r);
        } else if (v.phase === 'spin' && wall >= v.deadline) {
          (0, serviceContext.requestStart)(r);
        }
      }
      return;
    }
    if (r.finished) {
      if (!r.career) {
        if (wall - r.finishedAt >= serviceContext.resultMs) (0, serviceContext.finishRound)(r);
      } else if (wall - r.finishedAt > 120000) (0, serviceContext.closeRoom)(r, 'Gara conclusa.');
      return;
    }
    if (!r.running) {
      if(r.sharedOverviewV1)(0,serviceContext.readyToRun)(r);
      if (!r.running && !r.starting && r.public && !r.ranked && !r.event) leaveBehind(r, wall);
      if (!r.running && wall - r.createdSim > 120000)
        (0, serviceContext.closeRoom)(r, 'Timeout caricamento piloti.');
      return;
    }
    // A race in its own thread keeps its own time: here only its silence is watched.
    if (r.sim.remote) {
      if (now - r.heardAt > 10000) (0, serviceContext.engineFail)(r, Error('Race thread silent'));
      else if (wall - r.createdSim > 15 * 60e3) (0, serviceContext.closeRoom)(r, 'Durata massima gara.');
      return;
    }
    try {
      const elapsed = Math.max(0, now - r.lastLoop);
      r.accum += elapsed;
      r.lastLoop = now;
      const m = r.metrics;
      const sample = (a, v) => {
        if (a.length >= 180) a.shift();
        a.push(v);
      };
      const p95 = (a) =>
        a.length
          ? +a
              .slice()
              .sort((x, y) => x - y)
              [Math.ceil(a.length * 0.95) - 1].toFixed(3)
          : null;
      sample(r.samples.loop, elapsed);
      m.loopMaxMs = Math.max(m.loopMaxMs, elapsed);
      serviceContext.counters.maxDebtMs = Math.max(serviceContext.counters.maxDebtMs, r.accum);
      m.maxDebtMs = Math.max(m.maxDebtMs, r.accum);
      // Transient scheduling stalls must not immediately kill a race. Never discard physics time.
      if (r.accum > 1500) {
        if (r.overloadSince == null) {
          r.overloadSince = now;
          m.overloadWarnings++;
        }
        if (r.accum > 3000 || now - r.overloadSince > 3000) {
          serviceContext.counters.overloads++;
          (0, serviceContext.closeRoom)(r, 'Server sovraccarico persistente, gara interrotta.');
          return;
        }
      } else if (r.accum < 500) r.overloadSince = null;
      // One bounded VM batch, coalescing controls before execution. 60 Hz physics stays unchanged.
      const n = Math.min(
        6,
        Math.max(1, Math.floor(10 / Math.max(0.25, r.avgStep))),
        Math.floor((r.accum + 1e-6) / serviceContext.DT)
      );
      if (n) {
        for (const p of r.players.values()) {
          if (!p.pendingInput || !p.ws) continue;
          const input = p.pendingInput;
          p.pendingInput = null;
          r.sim.input(p.slot, input.ctl);
          p.automationCtl = input.ctl;
          p.appliedSeq = input.seq;
          m.appliedInputs++;
          sample(r.samples.input, serviceContext.performance.now() - input.at);
        }
        const t = serviceContext.performance.now(),
          steps = r.sim.step(n);
        const cost = serviceContext.performance.now() - t;
        serviceContext.hostMetrics.simulationBatchMs += cost;
        const actual = Number.isInteger(steps) ? steps : n;
        r.accum = Math.max(0, r.accum - actual * serviceContext.DT);
        serviceContext.counters.steps += actual;
        serviceContext.counters.maxBatchMs = Math.max(serviceContext.counters.maxBatchMs, cost);
        m.steps += actual;
        if (actual)
          for (const p of r.players.values()) {
            const ctl = p.automationCtl;
            if (p.ws && p.automation && ctl)
              serviceContext.Automation.sample(p.automation, ctl.steer, ctl.brake, ctl.gas, actual);
          }
        m.batches++;
        m.batchMs += cost;
        m.maxBatchMs = Math.max(m.maxBatchMs, cost);
        if (actual) {
          const unit = cost / actual;
          r.avgStep = 0.9 * r.avgStep + 0.1 * unit;
          sample(r.samples.step, unit);
        }
      }
      if (now - r.cpuAt >= 1000) {
        const usage = process.cpuUsage(r.cpuStart);
        m.cpuMsPerSec = +((usage.user + usage.system) / (now - r.cpuAt)).toFixed(2);
        r.cpuStart = process.cpuUsage();
        const cg = (0, serviceContext.cpuStats)();
        if (cg && r.cpuStat) {
          m.cgroupThrottledPeriods = Math.max(
            0,
            (cg.nr_throttled || 0) - (r.cpuStat.nr_throttled || 0)
          );
          m.cgroupThrottledMs = Math.max(
            0,
            ((cg.throttled_usec || 0) - (r.cpuStat.throttled_usec || 0)) / 1000
          );
          m.cgroupThrottledTotalMs = (m.cgroupThrottledTotalMs || 0) + m.cgroupThrottledMs;
        }
        r.cpuStat = cg;
        r.cpuAt = now;
        m.avgStepMs = m.steps ? +(m.batchMs / m.steps).toFixed(3) : null;
        m.batchPerStepP95Ms = p95(r.samples.step);
        m.loopP95Ms = p95(r.samples.loop);
        m.inputQueueP95Ms = p95(r.samples.input);
      }
      const snapshotNow = serviceContext.PACED ? serviceContext.performance.now() : now;
      const deadline = (0, serviceContext.snapshotDeadline)(
        snapshotNow,
        r.nextSnapshot,
        serviceContext.SNAPSHOT
      );
      if (deadline) {
        serviceContext.hostMetrics.snapshotMissedDeadlines += deadline.missed;
        serviceContext.hostMetrics.snapshotMaxLatenessMs = Math.max(
          serviceContext.hostMetrics.snapshotMaxLatenessMs,
          deadline.lateness
        );
        r.nextSnapshot = deadline.next;
        m.skippedSnapshots += deadline.missed;
        const began = serviceContext.performance.now();
        const st = r.sim.snapshotState ? r.sim.snapshotState() : r.sim.state();
        if (!st.cars.every((c) => [c.x, c.y, c.a, c.s, c.p].every(Number.isFinite)))
          throw Error('Nonfinite state');
        if (st.tick !== r.lastSnapshotTick || st.finished) {
          r.lastSnapshotTick = st.tick;
          st.inputAcks = Array.from(
            { length: r.capacity },
            (_, i) => r.players.get(i)?.appliedSeq ?? -1
          );
          m.snapshots++;
          for (const k of ['recoveries', 'bridgeEvents']) {
            const a = st[k] || [],
              last = a[a.length - 1],
              signature = JSON.stringify(last || null);
            if (r['last_' + k] === signature && !st.finished) delete st[k];
            else r['last_' + k] = signature;
          }
          st.server =
            m.snapshots % serviceContext.SNAPSHOT_HZ === 1 || st.finished
              ? { ...m, debtMs: r.accum }
              : { debtMs: r.accum };
          const dispatchAt = serviceContext.performance.now();
          if (r.lastDispatchAt !== null) {
            const gap = dispatchAt - r.lastDispatchAt;
            serviceContext.hostMetrics.snapshotDispatchGaps++;
            if (gap > 100) serviceContext.hostMetrics.snapshotDispatchGapsOver100++;
            serviceContext.hostMetrics.snapshotDispatchGapMaxMs = Math.max(
              serviceContext.hostMetrics.snapshotDispatchGapMaxMs,
              gap
            );
          }
          r.lastDispatchAt = dispatchAt;
          (0, serviceContext.broadcastSnapshot)(r, st);
          const cost = serviceContext.performance.now() - began;
          serviceContext.hostMetrics.snapshotBuildMs += cost;
          m.snapshotBuildMs += cost;
          m.maxSnapshotBuildMs = Math.max(m.maxSnapshotBuildMs, cost);
          serviceContext.counters.snapshots++;
          if (st.finished) {
            completeRace(r, st, wall);
          }
        } else {
          m.skippedSnapshots++;
          serviceContext.hostMetrics.snapshotDuplicateTicks++;
        }
      }
      if (wall - r.createdSim > 15 * 60e3) (0, serviceContext.closeRoom)(r, 'Durata massima gara.');
    } catch (e) {
      (0, serviceContext.engineFail)(r, e);
    }
  }

  /** Strangers do not wait two minutes for a phone that does not finish loading, only to see the room close for everybody: after a while the race starts without it
   * and the computer drives its car. Friends in a private room, ranked races and events, where leaving costs something, wait as before. */
  function leaveBehind(r, wall) {
    const here = [...r.players.values()],
      late = here.filter((p) => !(r.sharedOverviewV1 ? p.overviewReady : p.loaded));
    if (!late.length || late.length === here.length) return void (r.waitingSince = null);
    r.waitingSince ??= wall;
    if (wall - r.createdSim < serviceContext.loadMs || wall - r.waitingSince < serviceContext.loadMs / 3) return;
    r.waitingSince = null;
    for (const p of late) (0, serviceContext.putOut)(p, 'Caricamento troppo lungo: la gara è partita senza di te.');
  }

  /** The chequered flag: results, rewards, ratings and the way back to the lobby, for a race run here or in its thread. */
  function completeRace(r, st, wall) {
    r.finished = true;
    r.finishedAt = wall;
    // Do not run motif searches in the simulation/snapshot loop. Only completed
    // authenticated races; no raw traces or account secrets in logs.
    const reviewInputs = [...r.players.values()]
      .filter((p) => p.ws && p.identity?.pilot && p.automation)
      .map((p) => ({ pilot: p.identity.pilot, data: p.automation }));
    const reviewTrack = r.track,
      reviewRound = r.round,
      reviewId = r.reviewId;
    if (reviewInputs.length)
      setImmediate(() => {
        try {
          const began = serviceContext.performance.now(),
            entries = [];
          for (const entry of reviewInputs) {
            serviceContext.hostMetrics.automationReviews++;
            const result = serviceContext.Automation.inspect(entry.data);
            if (result) {
              serviceContext.hostMetrics.automationSignals++;
              entries.push({
                pilot: entry.pilot,
                race: reviewId,
                track: reviewTrack,
                review: result
              });
              console.info(
                '[TTR AUTOMATION REVIEW] ' +
                  JSON.stringify({
                    pilot: serviceContext.crypto
                      .createHash('sha256')
                      .update(entry.pilot)
                      .digest('hex')
                      .slice(0, 24),
                    track: reviewTrack,
                    round: reviewRound,
                    ...result
                  })
              );
            }
          }
          serviceContext.hostMetrics.automationReviewMs +=
            serviceContext.performance.now() - began;
          if (
            entries.length &&
            typeof serviceContext.rankedHost?.automationReview === 'function'
          )
            Promise.resolve()
              .then(() => serviceContext.rankedHost.automationReview(entries))
              .catch(() => {
                serviceContext.hostMetrics.automationReviewFailures++;
              });
        } catch (e) {
          console.warn('[TTR AUTOMATION REVIEW] diagnostic failed');
        }
      });
    r.previousGrid = serviceContext.Grid.capture(
      (0, serviceContext.gridPlayers)(r),
      r.sim.results(),
      st,
      r.elimination
    );
    if (r.event) {
      serviceContext.Events.finish(r.event, r.sim.results(), st);
      if (r.event.rewarded) (0, serviceContext.settleRewardedEvent)(r, st);
      (0, serviceContext.broadcast)(r, {
        type: 'event_result',
        event: serviceContext.Events.view(r.event)
      });
    }
    (0, serviceContext.settleRanked)(r, st);
    (0, serviceContext.settleCertified)(r);
    for (const p of r.players.values()) p.returned = false;
    (0, serviceContext.sendDiagnostics)(r);
    (0, serviceContext.broadcast)(r, {
      type: 'finish',
      results: r.sim.results(),
      ...(r.elimination ? { elimination: r.sim.state().elimination } : {})
    });
    (0, serviceContext.publish)(r);
  }

  return { visitRoom, completeRace };
};
