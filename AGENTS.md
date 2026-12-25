# Developer and AI instructions

- Preserve the approved game behavior and art. The initial clean baseline is FIX19; no new gameplay, model or balance changes are included. Keep 12 circuits, 20 cars, 60 Hz simulation and the existing network contract until a separately approved change.
- Locate the canonical source with `config/runtime-map.json`. `src/client/main` is the principal interface, `src/client/r22d` is the embedded online client, `src/client/legacy-online` is historical but preserved, `src/server` contains race and cloud code, and `src/shared` contains byte-identical same-path modules. Do not edit `build/runtime`.
- `assets/` keeps source art unchanged. Shared assets have multiple consumers. Do not rescale, recompress, or replace a car or track object without explicit approval.
- CPU difficulty changes driver decisions, not a given vehicle's physics. Keep gameplay, rendering and networking separable. Avoid simultaneous feature work and structural refactors.
- Freeze certified replay/worker artifacts, ruleset and server manifests unless there is an explicit versioned migration preserving pending proofs. Career v2 races are certified by replaying the site's own files on the server: read `docs/CARRIERA-ONLINE-R1.md` before changing physics, CPU, circuits, vehicles, `08-career-core.js` or `steady-math.js`, because races still waiting on phones were driven with the previous files. Never bypass integrity or anti-cheat checks.
- Changes to a shared module must be tested in every mapped consumer. A new file needs an explicit runtime-map entry. If intentionally diverging a previously shared file, split its source mapping in a reviewed PR. Do not replace divergent variants merely because their names match.
- Never access production user data, copy credentials, modify Altare or publish Pages from cleanup PRs. Use isolated temporary data, local tests and explicit approval for releases.
- Run build and inherited browser suite; do not lower test thresholds to obtain green CI. Report manual iPhone/Samsung and online limitations truthfully.

## CLEAN07A source fragments

For split runtime files, edit the ordered `parts` listed in `config/runtime-map.json`; the `source` field is a logical identifier, not a physical file in these entries. See `docs/CLEAN07A.md`. Do not format or execute fragments individually.

## CLEAN07B — shared diagnostics

The active clients now share four diagnostic functions stored in `src/shared/diagnostics/perf-metrics/`. They are independent of game state, DOM, network and assets; `recordPerf` mutates only the explicitly supplied bucket. Build inserts their original declarations at their original locations, so all emitted runtime bytes, offline hashes, replay workers and server contracts remain unchanged. These are independently testable source functions, not new browser modules. The remaining legacy closure is unchanged. See `docs/CLEAN07B.md`.

## CLEAN08 — rewards source organization

The rewards UI is reconstructed from 14 ordered byte fragments, including separate chest artwork, mission views, exchange shop and weekly ranking. The catalogue has one canonical source at `src/shared/rewards/r45-reward-catalog.js` for four runtime targets (main, R22D, cloud and race). The authoritative server rewards implementation remains untouched. Fragments are not browser modules: some boundaries are inside statements or strings; preserve the `parts` order, do not format individually. Runtime output and all FIX19 hashes remain identical. See `docs/CLEAN08.md`.

## CLEAN09 — localization

See `docs/CLEAN09.md` for the shared dictionaries, client overrides, ordered fragments and localization audit. Preserve runtime bytes and review translation changes separately.

## CLEAN10 — circuit source organization

The four season track definitions are separated by track and by metadata, geometry, shortcuts, props and events/settings. Sofa Loop and garden paving are split into ordered data fragments; the seasonal rules and environment director are split by responsibility. Existing individual track modules remain unchanged. `config/runtime-map.json` is authoritative. Fragments are not independent browser modules or standalone JSON; preserve exact order and bytes. Generated runtime paths, hashes, executable modes, offline manifests, replay workers, server engine manifest and online protocol remain identical. No new tracks, art, gameplay, balancing or deployment. `npm test` includes characterization tests for geometry, registry, props, events and public APIs. See `docs/CLEAN10.md`.

## CLEAN11 — ordered CSS sources

The active clients share ordered core and RC25 style fragments and an identical R44 suffix; client-specific R44 prefixes remain separate. The build concatenates original bytes into the original CSS paths. CSS cascade, specificity, media queries, relative asset URLs, selector order, HTML links, offline manifests and the historical online client are unchanged. Fragments are not separate browser stylesheets. Never load them directly or sort rules by subject. Some sections contain historical overrides; do not remove them without visual regression testing. See `docs/CLEAN11.md`.

## RC9 — 3D stage

The owner decided on 24 December 2026 that the whole game goes to 3D: no 2D/3D option, no new 2D art, one track at a time. `palco3d/` holds the sources of
the 3D view (Colazione Turbo, Box di Biliardo and Desk Drift, quick races only). The stage only draws: the race is the game's own, so never put physics,
timing or CPU decisions there. The few extra rules live in `src/client/main/tracks/70-regole-3d.js` (what only the desk needs in `70c-scrivania-3d.js`) and
act only when `race.regole3d` exists; 2D races must stay identical step by step. Kerbs are low single pieces with room between them; the shortcut starts closed and opens with something seen and heard; no words on objects.
After any edit run `palco3d/strumenti/costruisci.sh` and `palco3d/strumenti/cordoli.mjs`, then refresh the hashes in `config/runtime-map.json` and the offline
manifest: `tests/regole-3d.test.cjs` and `tests/scrivania-3d.test.cjs` check all of it. See `docs/PALCO-3D-R1.md`.

Desk Drift has two maps. 3D races, online ones too, use the owner's S3.1 (`16c-desk-drift-s31.js`, his package: do not reshape it or add objects); 2D,
Career, elimination, cups and time trial keep the first one, which stays untouched. `TTRScrivania3D.mappa(on)` picks the map before each race: read `window.TTRDeskTrack`
when needed, never keep a reference. The start camera must be still on the cars before the first light (`race.intro3d`).

What the player sees is what holds or stops the car: the rule reads widths and places from the scene through `cordoli.mjs`, never a second copy. Every face
of a car model looks outwards (`palco3d/strumenti/auto`), otherwise the card skips it. Raise `?v=r6` in `ttrPalcoLoad` and in
`palcoLoad` (online page) whenever the stage or a model changes.

The CPU of the 3D races has its own driver (RC13, `70e-pilota-3d.js`) and one racing line per track (`70d-traiettorie.js`, made by
`palco3d/strumenti/traiettorie.cjs`: run it again when road, kerbs, fixed objects or the driver change). It only decides steering, throttle and brake, never the
car. Levels change how it drives. It never answers in a 2D race, in Career or in a cup: those must stay identical step by step. Track changes go through
`traiettoria` in `CIRCUITI`: where the ground ends, how far to stay from it, which side of a knife to take. `tests/online/pilota-3d.test.cjs` guards it.

Online (RC12) the server runs the site's own files for plain races on these tracks (`src/server/race/r45-palco-engine.cjs`), when every pilot has asked for it
(`service/palco.cjs`); otherwise the usual engine, in 2D. The phone follows and decides nothing (`13b-palco-online.jsfrag`). The adapters are exact text
matches: after touching the core, `08a` or `07d`, run `tests/online/palco-online.test.cjs`, or online races silently go back to 2D.
Switches on the server: `TTR_PALCO_ONLINE=0` (all online races in 2D), `TTR_SOLO_PRIVATE=1` (one pilot may start a private race; off by default).

## CLEAN12 handoff

Use the canonical development branch `ttr-clean-development` after its verified fast-forward. Read `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT.md`, `docs/MANUAL-TESTS.md`, and `docs/CLEAN12.md` before feature work. Resolve runtime files using `npm run locate -- <exact-path>` and test all consumers. `npm run audit:sources` verifies mapping coverage; it is not a JS import/call graph. Use a single-purpose feature PR, no direct deploy or secrets, and record intentional runtime differences. The 42 inherited unit tests plus source-map tests and browser gates do not replace device testing or proof migration review.
