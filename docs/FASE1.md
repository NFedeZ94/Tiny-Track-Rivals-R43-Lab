# FASE 1 — CommonJS race server modules

Base: `0d88db0f8d8622e5c21587e42896d7b9304e498d`. Candidate only; no merge, deployment, production data or Altare.

## Architecture

`race/server.js` remains the entrypoint. Public exports are `createService`, `RELEASE`, `PROTOCOL`, `compactRaceDiagnostics`. The gateway and historical/R45 tests continue to import this entrypoint unchanged. `createService()` owns the state, service options, timers, lifecycle wiring and shutdown. Nine ordinary CommonJS factories create functions for each service instance. Their explicitly listed dependencies use a live context with accessors; no copied room state, global singleton, evaluation of generated source at runtime or new runtime dependency. The scope-aware migration was performed once with TypeScript and formatted with Prettier; neither is needed by the server. Direct external calls preserve receiver semantics. Original physical engine, encoders, security rules and account logic are unchanged. Independent semantic redesign of state ownership is intentionally deferred.

| Module | Responsibility | Functions |
|---|---|---|
| `race/service/admission.cjs` | WebSocket origin/path/capacity guard, account admission and moderation | rejectWs, allowedCar, moderationReady, accountInUse, casualAdmission, handleUpgrade |
| `race/service/rooms-and-queue.cjs` | Room lifecycle, public lobby voting, queue, reconnection and player membership | active, members, roomState, publicVote, freshVote, removeStart, canJoin, allReady, createRoom, listRooms, queueStatus, unqueue, enqueue, openPublic, drainQueues, cancelRound, beginVote, requestStart, finishRound, publish, closeRoom, depart, roomCode, join, detach, resume |
| `race/service/race-lifecycle.cjs` | Admission to the simulation, grid allocation, loading barrier and engine failure handling | processStarts, canStart, engineFail, readyToRun, gridPlayers, startRace |
| `race/service/ranked-events.cjs` | Ranked and rewarded-event admission, preparation and settlement | findRanked, rankedReady, prepareRanked, settleRanked, findRewardedEvent, prepareRewardedEvent, settleRewardedEvent |
| `race/service/certified-career.cjs` | Certified career admission and settlement; existing policy unchanged | startCertified, settleCertified |
| `race/service/messages.cjs` | Inbound message validation, rate limit, R45 ruleset and command dispatch | receive, error |
| `race/service/snapshots-and-network.cjs` | JSON/binary snapshot selection, fanout, backpressure and diagnostic messages | send, broadcast, sendDiagnostics, broadcastSnapshot |
| `race/service/scheduler.cjs` | Per-room scheduler, physics-step accounting, snapshot deadlines and finish handling | visitRoom |
| `race/service/http-endpoints.cjs` | HTTP health, availability, test page and HTTP response headers | availability, handleHttp |

## Validation

| Suite | Before | After |
|---|---:|---:|
| Unit | 47/47 | 47/47 |
| Historical race (default) | 74/74 | 74/74 |
| Historical race (extra) | 31/31 | 31/31 |
| Gateway | 1/1 | 1/1 |
| R45 online | 3/3 | 3/3 |
| Golden | 2/2 | 2/2 |
| Total | 158/158 | 158/158 |

Additional inherited browser checks: 188; career: 8. No changes to tests, no skipped tests or renamed test cases. HTTP and WebSocket contract compared before/after, including public exports, `/health`, `/availability`, `/test`, root, 404/405, headers, hello, missing/wrong ruleset rejection and valid ping. Timing/resource counters are not deterministic and are compared by type; Date and JSON Content-Length are normalized. Device tests and live load measurements are outside scope.

## New runtime baseline

Historical FIX19 `baselineCommit` is retained for provenance. `baselineRevision` identifies this FASE1 baseline; `baselineParentCommit` records the pinned input commit. Updated per-file digests and sizes in `config/runtime-map.json` are authoritative for `node scripts/build.cjs --baseline`. The map digest is `f692a6cee02ed2034b64de7d191e78a605dc0d8c92ea5bbb591a199fe1b7479b`.

| Runtime group | Old paths | New paths | Byte/mode-identical paths |
|---|---:|---:|---:|
| site | 1896 | 1896 | 1896 |
| cloud | 109 | 109 | 109 |
| root | 13 | 13 | 13 |
| race | 83 | 92 | 82 |

All 2,018 non-race paths and 82 existing race paths are identical. Only `race/server.js` changes, plus nine new modules. The original source SHA and new hashes are below.

| Target | Previous SHA-256 | New SHA-256 | New bytes |
|---|---|---|---:|
| `race/server.js` | `768b599feab53e54ed2aa638d56d190f1de727c922667a7a153deb71cea225d3` | `97d8fea4909158ed3ea1608e9a84f710663c94eb6d3230bd66d3892ba17f6b28` | 22813 |
| `race/service/admission.cjs` | new | `1480090f73441fe7a02b34b85b77e6ac1a26ccffeb2653914727218eb622a0a4` | 8039 |
| `race/service/certified-career.cjs` | new | `51216e7b9c6f3d37683a5992ec86014fa8ce95a5159e47851fa28d6bcacb0b94` | 4416 |
| `race/service/http-endpoints.cjs` | new | `bfe39f4121670dcda8e2524dd6e1dd99c8d44295b30937779b9794a331699763` | 6071 |
| `race/service/messages.cjs` | new | `f324c4209345b50b49dd665b6a6d0afc2065952bc4a49ae91f6f36a9f230c45c` | 15853 |
| `race/service/race-lifecycle.cjs` | new | `4f17892a6b49f96d0b2b7b62ba113c88284a33d3553e9f1ba0fa2999b557f0fa` | 6061 |
| `race/service/ranked-events.cjs` | new | `fe5382271754958fb136719fbb6187b552da817387e71025621cad253f413817` | 15115 |
| `race/service/rooms-and-queue.cjs` | new | `598947ad79a7b964d2bc826ed8f48fcb78258c0aa32227b868abd65475c5260a` | 20832 |
| `race/service/scheduler.cjs` | new | `d12d7dcc6b43f09b2f2a1c862ee0d443d90994c019331758f91176219c8709ff` | 12821 |
| `race/service/snapshots-and-network.cjs` | new | `29dc8751ea0a8ff0f1eb2813dd72718cc3d51e9ed27bd9529e573759d28fa5b0` | 6210 |

Golden reference file unchanged (Node 22.16.0):

- formato1: `70f768a2e6de89790b8c7e77942c356ce0cfc3819e06f12e62dc928f70e9ae08`
- formato2: `8699da6d66a386cf4d9b5f20151ce31ea8e9cdc33bb31f27fa6340755b3c1a69`
- stati: `e2f5bb822d8e997ef1facd1cfb27a198ae1f3fcfa9cff163b948fb57b8839849`

## Files touched

- `src/server/race/server.js`
- Nine modules listed above in `src/server/race/service/`
- `config/runtime-map.json`
- `docs/FASE1.md` and `docs/FASE1-results.json`

## Da decidere

No unresolved automated test failures. Approval required before any next phase. No claims of improved FPS, latency or capacity. No deploy, merge, or Altare changes.
