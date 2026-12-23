# Clean roadmap and status gates

The bootstrap carries out structural consolidation, separates the validation scripts from the historical workflow, deduplicates same logical path + identical bytes + identical mode across clients, and groups source paths by function. All original runtime paths and bytes are reconstructed; divergent variants remain separate. Existing historical ZIPs on main and Git history are not rewritten or deleted. Actual source-size savings are recorded by the bootstrap. This does not claim smaller deployed payload or better FPS.

| Phase | Scope | Gate |
|---|---|---|
| CLEAN01 | Canonical FIX19 sources on separate branch | Exact revision + byte parity |
| CLEAN02 | Versioned test and build files, small CI | Full inherited browser gates |
| CLEAN03 | Deduplicate exact same-path assets in source tree | Runtime byte parity; no asset edits |
| CLEAN04 | Share exact same-path JS/CSS modules, keep distinct variants | Runtime byte parity; no gameplay edit |
| CLEAN05 | Physically group modules; future split of large legacy files | Small semantic PRs, behavior comparison; not completed by relocation |
| CLEAN06 | Developer instructions, source map, baseline report | Manual Safari/Android and deployment checks still required |

## Pending work (not part of clean)
- Manual FIX19 visual review and real-device races, including shortcuts and respawns; Terrazza time-trial recovery and certified records need careful versioning.
- Career v2 online proofs: done in RC7, see `docs/CARRIERA-ONLINE-R1.md`. Still to do: verify account persistence on Altare and behavior on real devices.
- Select vehicle models from the two volumes and document actual approved dimensions; leave track props and existing cars unchanged until explicit selection.
- Balance 20 vehicle profiles only after approval, keeping identical physics for CPU/player with the same car.
- Measure actual downloaded bytes, cache and frame-time before optimizing image assets. Sprite stacking remains a separate experiment, not a migration prerequisite.

## Refactoring order after bootstrap
1. Extract pure functions from `06-game-legacy.js` using characterization tests; preserve script order, timing, global contracts and replay engines.
2. Separate rewards/mission/shop UI and localization, with browser and multilingual tests.
3. Split track definitions and normalize CSS incrementally. Never change layout or mechanics as an incidental cleanup.
4. Only then consider eliminating historical runtime variants or changing the build outputs, after proving no consumers remain.

## CLEAN07A candidate

Active client legacy engines are partitioned into ordered, byte-identical source sections. Semantic extraction, CLEAN08–12, and manual device testing remain pending. See `docs/CLEAN07A.md`.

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

## CLEAN12 — completion gate

Structural cleanup CLEAN01–12 is ready for final automatic validation and fast-forward consolidation. See `docs/CLEAN12.md` for measured source savings, limits, and open work. Future changes require separate PRs from the consolidated `ttr-clean-development` branch. Real-device tests, certification, semantic refactoring, art selection, and release approval remain separate.
