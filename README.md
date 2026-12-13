# Tiny Track Rivals — clean development

Isolated development source tree, based on the verified FIX19 commit `0457f6859faee8706bb4eb9c43401ad42a24c90b`. Not a release or a production deployment. Node 22.16 and Python 3.12 for browser tests. No production data or secrets are needed.

## Edit, build, test

- Edit canonical files in `src/` and `assets/`. Locate the original runtime path via `config/runtime-map.json` (target → source). A shared source is used by every mapped target: check the consumers before changing it.
- `npm run build` recreates `build/runtime/` from the manifest. `node scripts/build.cjs --baseline` checks original content hashes; use for byte-preserving cleanup, not after deliberate runtime edits.
- `npm test` runs the full source unit suite; `python -m pip install playwright==1.57.0`, `python -m playwright install chromium`, then `npm run validate` runs the full inherited browser and career tests with a temporary local gateway and fresh data.
- The original runtime is in `build/runtime`, including its original startup and package files. Never edit generated output. No automatic deployment from this branch; Altare continues using its approved deployment branch.
- Use `ttr-clean-development` as the development base after CLEAN12 promotion. Create a feature branch and a pull request back to it. Do not merge before CI, review, and manual checks where required. `ci/clean-ci.yml` is the small CI template; install it under `.github/workflows/clean-ci.yml` if the bootstrap token cannot create workflow files.

See `AGENTS.md`, `docs/ROADMAP.md`, and `docs/baseline-stats.json`.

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

## CLEAN12 — development handoff

Read [Architecture and handoff](docs/ARCHITECTURE.md), [Developer workflow](docs/DEVELOPMENT.md), [Manual test matrix](docs/MANUAL-TESTS.md), [CLEAN12 status](docs/CLEAN12.md) and [measured source metrics](docs/clean-final-stats.json). Use `npm run locate -- site/js/06-game-legacy.js` to identify ordered sources; `npm run audit:sources` to verify the source map; `npm run audit:localization` for translation coverage; `npm run benchmark:clean` to time three baseline builds. No deploy is implied by these commands.
