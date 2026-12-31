'use strict';

// HTTP health, availability, test page and HTTP response headers.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: BUILD, HOSTING_REVISION, MAX_ACTIVE, MAX_PEERS, MAX_QUEUE, MAX_ROOMS, PACED,
//   PROTOCOL, RELEASE, ROOM_SLICE_MS, RULESET, SNAPSHOT_FAST, SNAPSHOT_HZ, TRACKS, active,
//   allowed, availabilityAt, availabilityCache, canJoin, canStart, closing, compactSnapshots,
//   counters, cpuQuota, eliminationEnabled, eventRewardsEnabled, eventsEnabled, fs,
//   hostMetrics, path, peers, performance, queue, raceDirectory, rankedHost, resumeMs, rooms,
//   startQueue, wsAdmission.
module.exports = function createHttpEndpoints(serviceContext) {
  function availability() {
    const t = serviceContext.performance.now();
    if (t - serviceContext.availabilityAt < 1000 && serviceContext.availabilityCache)
      return serviceContext.availabilityCache;
    const rs = [...serviceContext.rooms.values()],
      count = (0, serviceContext.active)(),
      publicSlots = { race: 0, elimination: 0 },
      publicLobbies = { race: 0, elimination: 0 };
    for (const r of rs) {
      if (r.public && !r.event && (0, serviceContext.canJoin)(r)) {
        const k = r.elimination ? 'elimination' : 'race';
        publicSlots[k] += r.capacity - r.players.size;
        publicLobbies[k]++;
      }
    }
    const freeRooms = Math.max(0, serviceContext.MAX_ROOMS - serviceContext.rooms.size),
      freeRaceSlots = Math.max(0, serviceContext.MAX_ACTIVE - count),
      admitting = !serviceContext.closing && (0, serviceContext.canStart)(),
      peerFull = serviceContext.peers.size >= serviceContext.MAX_PEERS;
    serviceContext.availabilityCache = {
      ok: !serviceContext.closing,
      rooms: serviceContext.rooms.size,
      roomLimit: serviceContext.MAX_ROOMS,
      active: count,
      activeLimit: serviceContext.MAX_ACTIVE,
      freeRooms,
      freeRaceSlots,
      admitting,
      peerFull,
      queued: serviceContext.queue.length,
      queueLimit: serviceContext.MAX_QUEUE,
      waitingStarts: serviceContext.startQueue.length,
      publicSlots,
      publicLobbies
    };
    serviceContext.availabilityAt = t;
    return serviceContext.availabilityCache;
  }

  const handleHttp = (req, res) => {
    const p = req.url?.split('?')[0];
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.method !== 'GET') {
      res.writeHead(405);
      return res.end();
    }
    if (p === '/availability') {
      const origin = req.headers.origin;
      if (origin && serviceContext.allowed.has(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
        res.setHeader('Vary', 'Origin');
      }
      if (origin && !serviceContext.allowed.has(origin)) {
        res.writeHead(403);
        return res.end();
      }
      res.setHeader('Content-Type', 'application/json');
      if (serviceContext.closing) res.statusCode = 503;
      return res.end(JSON.stringify(availability()));
    }
    if (p === '/health') {
      if (serviceContext.closing) res.statusCode = 503;
      res.setHeader('Content-Type', 'application/json');
      return res.end(
        JSON.stringify({
          ok: !serviceContext.closing,
          release: serviceContext.RELEASE,
          hostingRevision: serviceContext.HOSTING_REVISION,
          networkRevision: 'R22C-binary-v1',
          gameplayRevision: serviceContext.RULESET,
          gameplaySync: serviceContext.RULESET,
          rankedBridge: !!serviceContext.rankedHost,
          weeklyEvents: serviceContext.eventsEnabled,
          eventRewards: !!(
            serviceContext.eventsEnabled &&
            serviceContext.eventRewardsEnabled &&
            serviceContext.rankedHost
          ),
          eliminationOnline: serviceContext.eliminationEnabled,
          privateSceneRevision: serviceContext.palco.privateRevision?.()??null,
          publicSceneRevision: serviceContext.palco.publicRevision?.()??null,
          protocol: serviceContext.PROTOCOL,
          engine: serviceContext.BUILD,
          tracks: serviceContext.TRACKS,
          vehicles: 20,
          tickHz: 60,
          snapshotHz: serviceContext.SNAPSHOT_HZ,
          roomSliceMs: serviceContext.ROOM_SLICE_MS,
          snapshotFast: serviceContext.SNAPSHOT_FAST,
          pacedLoop: serviceContext.PACED,
          cpuQuota: (0, serviceContext.cpuQuota)(),
          rooms: serviceContext.rooms.size,
          active: (0, serviceContext.active)(),
          runningRooms: [...serviceContext.rooms.values()].filter((r) => r.running && !r.finished)
            .length,
          runningPlayers: [...serviceContext.rooms.values()].reduce(
            (n, r) =>
              n +
              (r.running && !r.finished
                ? [...r.players.values()].filter((p) => p.ws && !p.ws.closed).length
                : 0),
            0
          ),
          connectedPeers: serviceContext.peers.size,
          queued: serviceContext.queue.length,
          waitingStarts: serviceContext.startQueue.length,
          limits: {
            rooms: serviceContext.MAX_ROOMS,
            activeRaces: serviceContext.MAX_ACTIVE,
            maxPeers: serviceContext.MAX_PEERS,
            maxQueue: serviceContext.MAX_QUEUE,
            raceThreads: !!serviceContext.raceThreads,
            resumeMs: serviceContext.resumeMs
          },
          hostMetrics: {
            ...serviceContext.hostMetrics,
            compactSnapshots: serviceContext.compactSnapshots
          },
          raceThreads: serviceContext.raceThreads ? { alive: serviceContext.raceThreads.size(), ...serviceContext.raceThreads.counters } : null,
          counters: serviceContext.counters,
          wsAdmission: serviceContext.wsAdmission
        })
      );
    }
    if (p === '/' || p === '/test') {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader(
        'Content-Security-Policy',
        "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self' wss: ws:; base-uri 'none'; frame-ancestors 'none'"
      );
      return res.end(
        serviceContext.fs.readFileSync(
          serviceContext.path.join(serviceContext.raceDirectory, 'test.html')
        )
      );
    }
    res.writeHead(404);
    res.end('Not found');
  };

  return { availability, handleHttp };
};
