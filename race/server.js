'use strict';
const http = require('node:http'),
  crypto = require('node:crypto'),
  fs = require('node:fs'),
  path = require('node:path'),
  { performance, monitorEventLoopDelay } = require('node:perf_hooks');
const { BUILD, TRACKS, makeFactory, roster } = require('./engine.cjs');
const { acceptWebSocket } = require('./ws-lite');
const Wire = require('./snapshot-wire');
const SNAPSHOT_FAST = boundedEnv('TTR_LAB_SNAPSHOT_FAST', 0, 0, 1) === 1;
const Binary = require(SNAPSHOT_FAST ? './snapshot-binary-fast.cjs' : './snapshot-binary');
const asBinaryBuffer = (encoded) =>
  SNAPSHOT_FAST
    ? Buffer.from(encoded.buffer, encoded.byteOffset, encoded.byteLength)
    : Buffer.from(encoded);
const Ranked = require('./ranked-runtime.cjs'),
  Grid = require('./r45-grid.cjs');
const Durable = require('./durable-finish.cjs');
const Automation = require('./r45-automation-review.cjs');
const Events = require('./event-runtime.cjs');
const EventReward = require('./event-reward.cjs');
const RELEASE = 'R22C.1-candidate',
  PROTOCOL = 'ttr-r45-1',
  RULESET = 'R45-DRIVING-C6',
  DT = 1000 / 60;
// RETE-R1: 30 Hz by default (one snapshot every 2 physics ticks); 15 and 20 remain lab options.
const SNAPSHOT_HZ = boundedEnv('TTR_LAB_SNAPSHOT_HZ', 30, 15, 30);
if (![15, 20, 30].includes(SNAPSHOT_HZ)) throw Error('Unsupported experimental snapshot rate');
const SNAPSHOT = 1000 / SNAPSHOT_HZ;
const ROOM_SLICE_MS = boundedEnv('TTR_LAB_ROOM_SLICE_MS', 0, 0, 10);
const { createRoomPump } = require('./r45-room-pump.cjs');
const { createPacedLoop, snapshotDeadline } = require('./r45-paced-loop.cjs');
const PACED = boundedEnv('TTR_LAB_PACED_LOOP', 0, 0, 1) === 1;
const ROSTER = roster();
const CAP = [2, 4, 6, 8],
  ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
// R16C host lab: conservative defaults; change only after a measured load test.
const HOSTING_REVISION = 'R22C.1-candidate';
const WS_ADMISSION_REVISION = 'R22D.3-origin-guard';
const TTR_PUBLIC_ORIGINS = Object.freeze([
  'https://tiny-track-rivals-online.go.altare.global',
  'https://nfedez94.github.io'
]);
function boundedEnv(name, fallback, min, max) {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  if (!/^\d+$/.test(raw)) throw Error('Invalid ' + name);
  const n = Number(raw);
  if (!Number.isSafeInteger(n) || n < min || n > max) throw Error('Out of range ' + name);
  return n;
}
const MAX_ROOMS = boundedEnv('TTR_MAX_ROOMS', 10, 1, 40),
  MAX_QUEUE = boundedEnv('TTR_MAX_QUEUE', 40, 0, 40),
  MAX_PEERS = MAX_ROOMS * 8 + MAX_QUEUE;
const { chooseCandidates, weightedDraw } = require('./public-vote');
const compactNumber = (key, value) =>
  typeof value === 'number' &&
  Number.isFinite(value) &&
  !Number.isInteger(value) &&
  Math.abs(value) < 1e9
    ? Math.round(value * 1e5) / 1e5
    : value;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
// Gameplay state stays at 20 Hz. Bulky historical diagnostic arrays and the
// full metrics report are refreshed every second and at finish, not every tick.
function compactRaceDiagnostics(state, index) {
  if (index % SNAPSHOT_HZ === 1 || state.finished) return state;
  const out = { ...state };
  if (state.environment) {
    const { log, contactsByKind, contactSeconds, ...live } = state.environment;
    out.environment = live;
  }
  if (state.server) out.server = { debtMs: state.server.debtMs };
  return out;
}
const createAdmission = require('./service/admission.cjs');
const createRoomsAndQueue = require('./service/rooms-and-queue.cjs');
const createRaceLifecycle = require('./service/race-lifecycle.cjs');
const createRankedEvents = require('./service/ranked-events.cjs');
const createCertifiedCareer = require('./service/certified-career.cjs');
const createMessages = require('./service/messages.cjs');
const createSnapshotsAndNetwork = require('./service/snapshots-and-network.cjs');
const createScheduler = require('./service/scheduler.cjs');
const createHttpEndpoints = require('./service/http-endpoints.cjs');
const createPalco = require('./service/palco.cjs');
const createRaceThreads = require('./service/race-threads.cjs'),
  Capacity = require('./r48-capacity.cjs');

function createService({
  factory = makeFactory(),
  origins = [],
  allowNoOrigin = false,
  resumeMs = 45000,
  maxActive = boundedEnv('TTR_MAX_ACTIVE_RACES', 1, 1, MAX_ROOMS),
  voteMs = 12000,
  spinMs = 4000,
  resultMs = 30000,
  compactSnapshots = boundedEnv('TTR_COMPACT_SNAPSHOTS', 1, 0, 1) === 1,
  rankedHost = null,
  eventsEnabled = false,
  eventClock = Date.now,
  eventRewardsEnabled = false,
  eliminationEnabled = false,
  requireRegistered = false,
  soloPrivate = boundedEnv('TTR_SOLO_PRIVATE', 0, 0, 1) === 1,
  threads = false, // R48: every race in a thread of its own; without, they run here one after the other
  loadMs = 45000, // in public, how long the others wait for a phone that does not finish loading
  stillMs = 60000, // in public, how long a pilot can leave the controls untouched during a race
  palco = createPalco({
    enabled: boundedEnv('TTR_PALCO_ONLINE', 1, 0, 1) === 1,
    engine: require('./r45-palco-engine.cjs'),
    privateRelease: requireRegistered && boundedEnv('TTR_R18_PRIVATE_RELEASE',0,0,1)===1,
    privateAllCarsQA: boundedEnv('TTR_R22_PRIVATE_ALL_CARS',1,0,1)===1,
    publicToday: boundedEnv('TTR_PUBLIC_3D',1,0,1)===1,
    extraLab: (requireRegistered && boundedEnv('TTR_R18_PRIVATE_RELEASE',0,0,1)===1 || (process.env.TTR_STAGE_LOCAL === '1' && boundedEnv('TTR_EXTRA_R11_LAB',0,0,1)===1 && !requireRegistered && process.env.NODE_ENV!=='production' && process.env.TTR_R45_REAL_PLAY!=='1')) ? require('./r45-bagno-r11-online-lab.cjs') : null,
    extraElim: (requireRegistered && boundedEnv('TTR_R18_PRIVATE_RELEASE',0,0,1)===1 || (process.env.TTR_STAGE_LOCAL === '1' && boundedEnv('TTR_EXTRA_R18_ELIM_LAB',0,0,1)===1 && !requireRegistered && process.env.NODE_ENV!=='production' && process.env.TTR_R45_REAL_PLAY!=='1')),
  })
} = {}) {
  if (requireRegistered && !rankedHost) throw Error('Registered online requires cloud bridge');
  if (!Number.isInteger(maxActive) || maxActive < 1 || maxActive > MAX_ROOMS)
    throw Error('Invalid maxActive');
  const MAX_ACTIVE = maxActive;
  if (
    !Number.isInteger(voteMs) ||
    voteMs < 0 ||
    voteMs > 60000 ||
    !Number.isInteger(spinMs) ||
    spinMs < 0 ||
    spinMs > 15000 ||
    !Number.isInteger(resultMs) ||
    resultMs < 0 ||
    resultMs > 120000
  )
    throw Error('Invalid lobby timing');

  // Modules share live lexical bindings; no global singleton or copied room state.
  // Accessors preserve original initialization order and writes to mutable counters/caches.
  const serviceContext = {
    get acceptWebSocket() {
      return acceptWebSocket;
    },
    get accountInUse() {
      return accountInUse;
    },
    get active() {
      return active;
    },
    get allowed() {
      return allowed;
    },
    get qaCarLoan() {
      return qaCarLoan;
    },
    get allowedCar() {
      return allowedCar;
    },
    get carId() {
      return carId;
    },
    get allowNoOrigin() {
      return allowNoOrigin;
    },
    set allowNoOrigin(value) {
      allowNoOrigin = value;
    },
    get allReady() {
      return allReady;
    },
    get ALPHABET() {
      return ALPHABET;
    },
    get asBinaryBuffer() {
      return asBinaryBuffer;
    },
    get Automation() {
      return Automation;
    },
    get availabilityAt() {
      return availabilityAt;
    },
    set availabilityAt(value) {
      availabilityAt = value;
    },
    get availabilityCache() {
      return availabilityCache;
    },
    set availabilityCache(value) {
      availabilityCache = value;
    },
    get beginVote() {
      return beginVote;
    },
    get Binary() {
      return Binary;
    },
    get broadcast() {
      return broadcast;
    },
    get broadcastSnapshot() {
      return broadcastSnapshot;
    },
    get forwardSnapshot() {
      return forwardSnapshot;
    },
    get completeRace() {
      return completeRace;
    },
    get raceThreads() {
      return raceThreads;
    },
    get roomForRace() {
      return roomForRace;
    },
    get BUILD() {
      return BUILD;
    },
    get cancelRound() {
      return cancelRound;
    },
    get canJoin() {
      return canJoin;
    },
    get canStart() {
      return canStart;
    },
    get CAP() {
      return CAP;
    },
    get casualAdmission() {
      return casualAdmission;
    },
    get casualAdmissions() {
      return casualAdmissions;
    },
    get chooseCandidates() {
      return chooseCandidates;
    },
    get clamp() {
      return clamp;
    },
    get closeRoom() {
      return closeRoom;
    },
    get closing() {
      return closing;
    },
    set closing(value) {
      closing = value;
    },
    get compactNumber() {
      return compactNumber;
    },
    get compactRaceDiagnostics() {
      return compactRaceDiagnostics;
    },
    get compactSnapshots() {
      return compactSnapshots;
    },
    set compactSnapshots(value) {
      compactSnapshots = value;
    },
    get counters() {
      return counters;
    },
    get cpuQuota() {
      return cpuQuota;
    },
    get cpuStats() {
      return cpuStats;
    },
    get createRoom() {
      return createRoom;
    },
    get crypto() {
      return crypto;
    },
    get putOut() {
      return putOut;
    },
    get loadMs() {
      return loadMs;
    },
    get depart() {
      return depart;
    },
    get detach() {
      return detach;
    },
    get drainQueues() {
      return drainQueues;
    },
    get DT() {
      return DT;
    },
    get eliminationEnabled() {
      return eliminationEnabled;
    },
    set eliminationEnabled(value) {
      eliminationEnabled = value;
    },
    get engineFail() {
      return engineFail;
    },
    get enqueue() {
      return enqueue;
    },
    get error() {
      return error;
    },
    get eventClock() {
      return eventClock;
    },
    set eventClock(value) {
      eventClock = value;
    },
    get EventReward() {
      return EventReward;
    },
    get eventRewardsEnabled() {
      return eventRewardsEnabled;
    },
    set eventRewardsEnabled(value) {
      eventRewardsEnabled = value;
    },
    get Events() {
      return Events;
    },
    get eventsEnabled() {
      return eventsEnabled;
    },
    set eventsEnabled(value) {
      eventsEnabled = value;
    },
    get factory() {
      return factory;
    },
    set factory(value) {
      factory = value;
    },
    get findRanked() {
      return findRanked;
    },
    get findRewardedEvent() {
      return findRewardedEvent;
    },
    get finishRound() {
      return finishRound;
    },
    get fs() {
      return fs;
    },
    get Grid() {
      return Grid;
    },
    get gridPlayers() {
      return gridPlayers;
    },
    get HOSTING_REVISION() {
      return HOSTING_REVISION;
    },
    get hostMetrics() {
      return hostMetrics;
    },
    get join() {
      return join;
    },
    get lastRaceAdmission() {
      return lastRaceAdmission;
    },
    set lastRaceAdmission(value) {
      lastRaceAdmission = value;
    },
    get lastWsLog() {
      return lastWsLog;
    },
    get listRooms() {
      return listRooms;
    },
    get MAX_ACTIVE() {
      return MAX_ACTIVE;
    },
    get MAX_PEERS() {
      return MAX_PEERS;
    },
    get MAX_QUEUE() {
      return MAX_QUEUE;
    },
    get MAX_ROOMS() {
      return MAX_ROOMS;
    },
    get members() {
      return members;
    },
    get moderationReady() {
      return moderationReady;
    },
    get openPublic() {
      return openPublic;
    },
    get PACED() {
      return PACED;
    },
    get path() {
      return path;
    },
    get palco() {
      return palco;
    },
    get soloPrivate() {
      return soloPrivate;
    },
    get peers() {
      return peers;
    },
    get performance() {
      return performance;
    },
    get prepareRanked() {
      return prepareRanked;
    },
    get prepareRewardedEvent() {
      return prepareRewardedEvent;
    },
    get processStarts() {
      return processStarts;
    },
    get PROTOCOL() {
      return PROTOCOL;
    },
    get publish() {
      return publish;
    },
    get queue() {
      return queue;
    },
    get raceDirectory() {
      return __dirname;
    },
    get Ranked() {
      return Ranked;
    },
    get rankedHost() {
      return rankedHost;
    },
    set rankedHost(value) {
      rankedHost = value;
    },
    get rankedReady() {
      return rankedReady;
    },
    get readyToRun() {
      return readyToRun;
    },
    get receive() {
      return receive;
    },
    get RELEASE() {
      return RELEASE;
    },
    get removeStart() {
      return removeStart;
    },
    get requestStart() {
      return requestStart;
    },
    get requireRegistered() {
      return requireRegistered;
    },
    set requireRegistered(value) {
      requireRegistered = value;
    },
    get resultMs() {
      return resultMs;
    },
    set resultMs(value) {
      resultMs = value;
    },
    get resume() {
      return resume;
    },
    get resumeMs() {
      return resumeMs;
    },
    set resumeMs(value) {
      resumeMs = value;
    },
    get ROOM_SLICE_MS() {
      return ROOM_SLICE_MS;
    },
    get rooms() {
      return rooms;
    },
    get ROSTER() {
      return ROSTER;
    },
    get RULESET() {
      return RULESET;
    },
    get send() {
      return send;
    },
    get sendDiagnostics() {
      return sendDiagnostics;
    },
    get sessions() {
      return sessions;
    },
    get settleCertified() {
      return settleCertified;
    },
    get settleRanked() {
      return settleRanked;
    },
    get settleRewardedEvent() {
      return settleRewardedEvent;
    },
    get SNAPSHOT() {
      return SNAPSHOT;
    },
    get SNAPSHOT_FAST() {
      return SNAPSHOT_FAST;
    },
    get SNAPSHOT_HZ() {
      return SNAPSHOT_HZ;
    },
    get snapshotDeadline() {
      return snapshotDeadline;
    },
    get snapshotPhase() {
      return snapshotPhase;
    },
    set snapshotPhase(value) {
      snapshotPhase = value;
    },
    get spinMs() {
      return spinMs;
    },
    set spinMs(value) {
      spinMs = value;
    },
    get startQueue() {
      return startQueue;
    },
    get TRACKS() {
      return TRACKS;
    },
    get unqueue() {
      return unqueue;
    },
    get voteMs() {
      return voteMs;
    },
    set voteMs(value) {
      voteMs = value;
    },
    get weightedDraw() {
      return weightedDraw;
    },
    get Wire() {
      return Wire;
    },
    get wsAdmission() {
      return wsAdmission;
    }
  };
  const { rejectWs, allowedCar, carId, qaCarLoan, moderationReady, accountInUse, casualAdmission, handleUpgrade } =
    createAdmission(serviceContext);
  const {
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
  } = createRoomsAndQueue(serviceContext);
  const { processStarts, canStart, engineFail, readyToRun, gridPlayers, startRace } =
    createRaceLifecycle(serviceContext);
  const {
    findRanked,
    rankedReady,
    prepareRanked,
    settleRanked,
    findRewardedEvent,
    prepareRewardedEvent,
    settleRewardedEvent
  } = createRankedEvents(serviceContext);
  const { startCertified, settleCertified } = createCertifiedCareer(serviceContext);
  const { receive, error } = createMessages(serviceContext);
  const { send, broadcast, sendDiagnostics, broadcastSnapshot, forwardSnapshot } =
    createSnapshotsAndNetwork(serviceContext);
  const { visitRoom, completeRace } = createScheduler(serviceContext);
  const { availability, handleHttp } = createHttpEndpoints(serviceContext);
  let closing = false,
    closePromise = null;
  const eventLoopDelay = monitorEventLoopDelay({ resolution: 10 });
  eventLoopDelay.enable();
  let lastUtil = performance.eventLoopUtilization(),
    lastCpu = process.cpuUsage(),
    lastHealthAt = performance.now();
  const hostMetrics = {
    eventLoopUtilization: 0,
    cpuMsPerSec: 0,
    rssBytes: 0,
    heapUsedBytes: 0,
    admissionRejected: 0,
    automationReviews: 0,
    automationSignals: 0,
    automationReviewMs: 0,
    automationReviewFailures: 0,
    snapshotPayloadBytes: 0,
    fullSnapshotsSent: 0,
    deltaSnapshotsSent: 0,
    binarySnapshotsSent: 0,
    binaryPayloadBytes: 0,
    inputs: 0,
    simulationBatchMs: 0,
    snapshotBuildMs: 0,
    raceInitMs: 0,
    snapshotCanonicalMs: 0,
    snapshotEncodeMs: 0,
    snapshotFanoutMs: 0,
    roomPasses: 0,
    roomYields: 0,
    roomPassSkipped: 0,
    roomSliceMaxMs: 0,
    snapshotMissedDeadlines: 0,
    snapshotDuplicateTicks: 0,
    snapshotMaxLatenessMs: 0,
    roomPaceLatePasses: 0,
    roomPaceMaxOverrunMs: 0,
    snapshotDispatchGaps: 0,
    snapshotDispatchGapsOver100: 0,
    snapshotDispatchGapMaxMs: 0
  };
  let lastHeld = NaN;
  const healthTimer = setInterval(() => {
    const now = performance.now(),
      u = performance.eventLoopUtilization(lastUtil),
      c = process.cpuUsage(lastCpu),
      mem = process.memoryUsage();
    hostMetrics.eventLoopUtilization = +u.utilization.toFixed(3);
    hostMetrics.cpuMsPerSec = +((c.user + c.system) / Math.max(1, now - lastHealthAt)).toFixed(2);
    hostMetrics.eventLoopP95Ms = +(eventLoopDelay.percentile(95) / 1e6).toFixed(2);
    hostMetrics.eventLoopMaxMs = +(eventLoopDelay.max / 1e6).toFixed(2);
    eventLoopDelay.reset();
    hostMetrics.rssBytes = mem.rss;
    hostMetrics.heapUsedBytes = mem.heapUsed;
    // Processor time the hosting has held back in the last second, if it says so.
    const held = cpuStats()?.throttled_usec;
    hostMetrics.heldBackMsPerSec =
      Number.isFinite(held) && Number.isFinite(lastHeld) ? +(Math.max(0, held - lastHeld) / Math.max(1, now - lastHealthAt)).toFixed(2) : 0;
    lastHeld = held;
    lastUtil = performance.eventLoopUtilization();
    lastCpu = process.cpuUsage();
    lastHealthAt = now;
  }, 1000);
  healthTimer.unref();
  const peers = new Set(),
    rooms = new Map(),
    allowed = new Set(origins),
    counters = {
      steps: 0,
      snapshots: 0,
      engineErrors: 0,
      overloads: 0,
      rejected: 0,
      maxBatchMs: 0,
      maxDebtMs: 0,
      disconnects: 0,
      reconnects: 0,
      resumeExpired: 0
    };
  const wsAdmission = {
    revision: WS_ADMISSION_REVISION,
    accepted: 0,
    wrongPath: 0,
    originDenied: 0,
    capacityDenied: 0,
    closing: 0,
    badHandshake: 0
  };
  const lastWsLog = Object.create(null);

  const sessions = new Map(),
    queue = [],
    startQueue = [];
  let queueAt = 0,
    snapshotPhase = 0,
    loopOffset = 0;
  const ownCgroup = (() => {
    try {
      const rel = fs
        .readFileSync('/proc/self/cgroup', 'utf8')
        .split('\n')
        .find((x) => x.startsWith('0::'))
        ?.slice(3);
      const dir = path.join('/sys/fs/cgroup', rel || '');
      if (fs.existsSync(path.join(dir, 'cpu.max'))) return dir;
    } catch {}
    return '/sys/fs/cgroup';
  })();
  const cpuQuota = () => {
    try {
      return fs.readFileSync(path.join(ownCgroup, 'cpu.max'), 'utf8').trim();
    } catch {
      return null;
    }
  };
  const cpuStatFile = fs.existsSync(path.join(ownCgroup, 'cpu.stat')) ? path.join(ownCgroup, 'cpu.stat') : null;
  const raceThreads = threads
    ? createRaceThreads({ hz: SNAPSHOT_HZ, fast: SNAPSHOT_FAST, compact: compactSnapshots, cpuStat: cpuStatFile, still: stillMs })
    : null;
  raceThreads?.warm();
  const cores = Capacity.cores(cpuQuota()),
    memoryLimit = Capacity.memory();
  /** One more race, with the processor there is now? Only for races in threads: the others keep the rule of always (race-lifecycle.cjs). */
  const roomForRace = () => {
    const racing = [...rooms.values()].filter((r) => r.sim?.remote && !r.finished);
    return Capacity.fits({
      cores,
      busy: hostMetrics.cpuMsPerSec, // whole process, threads included
      races: racing.map((r) => ({ cost: r.metrics?.cpuMsPerSec ?? NaN, running: r.running ? performance.now() - r.runningAt : 0 })),
      building: racing.filter((r) => r.starting).length,
      heldBack: hostMetrics.heldBackMsPerSec ?? 0,
      used: process.memoryUsage.rss(),
      limit: memoryLimit
    });
  };
  let cachedCpuStats = null,
    cpuStatsAt = -Infinity;
  const cpuStats = () => {
    const t = performance.now();
    if (t - cpuStatsAt < 250) return cachedCpuStats;
    cpuStatsAt = t;
    try {
      const s = fs.readFileSync(path.join(ownCgroup, 'cpu.stat'), 'utf8');
      cachedCpuStats = Object.fromEntries(
        s
          .trim()
          .split(/\n/)
          .map((x) => {
            const [k, v] = x.split(/\s+/);
            return [k, Number(v)];
          })
      );
    } catch {
      cachedCpuStats = null;
    }
    return cachedCpuStats;
  };

  let lastRaceAdmission = -Infinity;

  const casualAdmissions = new Set([
    'create',
    'join',
    'find_public',
    'queue_public',
    'find_elimination',
    'find_event'
  ]);

  // Cheap, public aggregate only. No account data, private room codes or internal metrics.
  let availabilityAt = -Infinity,
    availabilityCache = null;

  const server = http.createServer(handleHttp);
  server.on('upgrade', handleUpgrade);

  const roomPump = createRoomPump({
    rooms: () => {
      const ordered = [...rooms.values()],
        count = ordered.length,
        offset = count ? loopOffset++ % count : 0;
      return ordered.slice(offset).concat(ordered.slice(0, offset));
    },
    visit: visitRoom,
    finish: (wall) => {
      if (wall - queueAt >= 250) {
        queueAt = wall;
        drainQueues();
        processStarts();
      }
      if (PACED) paced.complete();
    },
    isClosing: () => closing,
    sliceMs: ROOM_SLICE_MS,
    now: () => performance.now(),
    wall: () => Date.now(),
    defer: setImmediate,
    metrics: hostMetrics
  });
  const paced = PACED
    ? createPacedLoop({
        run: roomPump,
        now: () => performance.now(),
        setTimer: setTimeout,
        clearTimer: clearTimeout,
        periodMs: 10,
        metrics: hostMetrics
      })
    : null;
  // RETE-R1: wake on the 60 Hz tick boundary instead of a free-running 10 ms interval, so physics
  // steps and snapshots leave at regular times (less dispatch jitter, smaller client buffer).
  // A late wake re-anchors instead of bursting; createRoomPump already skips overlapping passes.
  let tickTimer = null;
  const wakeOnTick = (due) => {
    tickTimer = setTimeout(() => {
      tickTimer = null;
      if (closing) return;
      roomPump();
      const now = performance.now();
      let next = due + DT;
      if (now - next > 100) next = now + DT;
      wakeOnTick(next);
    }, Math.max(0, due - performance.now() + 0.3));
    tickTimer.unref();
  };
  const loop = null;
  if (paced) paced.start();
  else wakeOnTick(performance.now() + DT);
  const heartbeat = setInterval(() => {
    for (const p of peers) {
      if (Date.now() - p.ws.lastPong > 60000) p.ws.socket.destroy();
      else p.ws.ping();
    }
  }, 20000);
  heartbeat.unref();
  const close = () => {
    if (closePromise) return closePromise;
    closing = true;
    paced?.stop();
    if (loop) clearInterval(loop);
    if (tickTimer) clearTimeout(tickTimer);
    tickTimer = null;
    clearInterval(heartbeat);
    clearInterval(healthTimer);
    raceThreads?.close();
    eventLoopDelay.disable();
    closePromise = new Promise((resolve) => {
      for (const p of [...peers]) {
        const ws = p.ws;
        if (!ws) continue;
        try {
          ws.close(1012, 'server restart');
        } catch {}
        ws.socket.destroy();
      }
      server.close(() => resolve());
      server.closeAllConnections?.();
    });
    return closePromise;
  };
  return {
    server,
    close,
    licenseBudget: () =>
      !closing &&
      active() < MAX_ACTIVE &&
      startQueue.length === 0 &&
      hostMetrics.eventLoopUtilization < 0.6 &&
      // Checking a Career proof takes most of a core for a while: with races in threads, only when the server is almost at rest.
      (!raceThreads || (hostMetrics.cpuMsPerSec < cores * 350 && !hostMetrics.heldBackMsPerSec)) &&
      ![...rooms.values()].some((r) => r.running && !r.finished && (r.accum ?? 0) > 50)
  };
}
if (require.main === module) {
  const port = Number(process.env.PORT || process.env.SERVER_PORT || 10000);
  const origins = [
    ...(process.env.TTR_STAGE_ONLY === '1' ? [] : TTR_PUBLIC_ORIGINS),
    ...(process.env.TTR_ALLOWED_ORIGINS || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  ];
  if (process.env.RENDER_EXTERNAL_URL)
    origins.push(new URL(process.env.RENDER_EXTERNAL_URL).origin);
  if (process.env.ALTARE_URL) {
    const u = new URL(process.env.ALTARE_URL);
    if (u.protocol !== 'https:' || u.username || u.password) throw Error('Invalid ALTARE_URL');
    origins.push(u.origin);
  }
  if (process.env.NODE_ENV !== 'production')
    origins.push(`http://localhost:${port}`, `http://127.0.0.1:${port}`);
  if (process.env.TTR_STAGE_ONLY === '1' && origins.some((x) => TTR_PUBLIC_ORIGINS.includes(x)))
    throw Error('Production origin forbidden in staging');
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Invalid PORT');
  console.log(
    '[TTR WS CONFIG] ' +
      JSON.stringify({
        revision: WS_ADMISSION_REVISION,
        altareAllowed: origins.includes(TTR_PUBLIC_ORIGINS[0]),
        githubAllowed: origins.includes(TTR_PUBLIC_ORIGINS[1])
      })
  );
  const ranked = Durable.wrap(Ranked.fromEnv());
  const s = createService({
    origins,
    rankedHost: ranked,
    eventsEnabled: process.env.TTR_ENABLE_EVENTS === '1',
    eventRewardsEnabled: process.env.TTR_ENABLE_EVENT_REWARDS === '1',
    eliminationEnabled: process.env.TTR_ENABLE_ELIMINATION === '1'
  });
  ranked?.drain().catch((e) => console.error('[ranked outbox]', e.message));
  let stopping = false,
    retryTimer = null,
    attempts = 0;
  const start = () => {
    if (!stopping)
      s.server.listen(port, process.env.TTR_STAGE_LOCAL === '1' ? '127.0.0.1' : '0.0.0.0');
  };
  const stop = (code = 0) => {
    if (stopping) return;
    stopping = true;
    ranked?.close();
    clearTimeout(retryTimer);
    const hard = setTimeout(() => process.exit(code || 1), 2500);
    hard.unref();
    s.close().then(
      () => {
        clearTimeout(hard);
        process.exit(code);
      },
      () => process.exit(1)
    );
  };
  s.server.on('listening', () => console.log(`${RELEASE} ${BUILD} listening on ${port}`));
  s.server.on('error', (e) => {
    if (stopping) return;
    if (e.code === 'EADDRINUSE' && attempts < 4) {
      attempts++;
      console.warn(`Port ${port} occupied; retry ${attempts}/4 in 1000ms`);
      retryTimer = setTimeout(start, 1000);
      return;
    }
    console.error('Startup failed:', e.code || e.message);
    stop(1);
  });
  process.once('SIGTERM', () => stop());
  process.once('SIGINT', () => stop());
  start();
}
module.exports = { createService, RELEASE, PROTOCOL, compactRaceDiagnostics };
