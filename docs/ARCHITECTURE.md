# Tiny Track Rivals — architecture and handoff

The development tree reconstructs the FIX19 candidate at `0457f6859faee8706bb4eb9c43401ad42a24c90b`. This is a byte-preserving source reorganization, not a release or rewrite. Current scope: 12 circuits, 20 vehicles, 60 Hz simulation, existing network contract. The historical client is preserved.

## Source layout and ownership

| Area | Canonical location / runtime target | Responsibility |
|---|---|---|
| Main client | `src/client/main/` → `site/` | Main menu, career, local races, preferences, browser UI |
| Embedded client | `src/client/r22d/` → `site/lab-r22d/` | Embedded online game, network rendering, distinct client state |
| Historical client | `src/client/legacy-online/` → `site/lab-online/` | Historical runtime; do not remove or assume equivalence |
| Shared logic | `src/shared/` | Explicitly mapped common core, tracks, UI, styles, localization, diagnostics and rewards |
| Race service | `src/server/race/` → `race/` | Authoritative simulation, rooms, network, ranked settlement and proof workers |
| Cloud service | `src/server/cloud/` → `cloud/` | Account, progression, rewards, social, proof handling and persistence |
| Gateway | `src/runtime-root/start.cjs` and `cloud-worker.cjs` | One public HTTP/WS port; isolates cloud work in a child process |
| Art | `assets/` | Exact shared or client-specific source art; no rescaling or recompression in cleanup |
| Build | `config/runtime-map.json`, `scripts/build.cjs` | Ordered source-to-runtime reconstruction; no automatic deployment |

## Navigation

Use `npm run locate -- site/js/06-game-legacy.js` for the engine fragments. Resolve a physical source path with the same command for reverse consumers. `source` is a logical identifier when `parts` is present; only the ordered `parts` are physical files. Some JS fragments contain incomplete statements or strings; CSS fragments preserve the entire original cascade. Do not execute or reformat fragments independently, load them separately, or edit `build/runtime/`. The source map is a build-consumer index, not a complete static JS call graph.

- Engine: see `CLEAN07A.md` and `CLEAN07B.md`. The common physics core is `src/shared/core/engine+main+r22d/01-core.js`; the large private client closure remains, despite source partitioning. Driver difficulty changes decisions, not vehicle physics.
- Rewards: see `CLEAN08.md`. Canonical catalog `src/shared/rewards/r45-reward-catalog.js`; cloud rewards `src/server/cloud/server-foundation/r45-rewards.cjs` is authoritative. Client display never grants rewards.
- Localization: `CLEAN09.md`, `npm run audit:localization`. Shared dictionaries, client overrides and modern RC45 messages.
- Tracks: `CLEAN10.md`. Shared track data, shortcuts, rules and environment director; server and client consumers must remain consistent.
- UI: `CLEAN11.md`. Original HTML link order, CSS priority, safe-area rules, assets and layout retained.

## Protected contracts

Do not change certified replay workers, engine manifest, offline manifest/cache hashes, rulesets or network protocol as incidental refactoring. Deliberate changes need explicit compatibility/versioning review, including existing pending proofs. Do not access production data or secrets. Keep local validation isolated. The current deployed Altare revision and Pages are separate from this development tree; no deployment or release approval follows from green cleanup CI.
