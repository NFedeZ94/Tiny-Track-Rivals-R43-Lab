# CLEAN07B — shared diagnostics

## CLEAN07B — shared diagnostics

The active clients now share four diagnostic functions stored in `src/shared/diagnostics/perf-metrics/`. They are independent of game state, DOM, network and assets; `recordPerf` mutates only the explicitly supplied bucket. Build inserts their original declarations at their original locations, so all emitted runtime bytes, offline hashes, replay workers and server contracts remain unchanged. These are independently testable source functions, not new browser modules. The remaining legacy closure is unchanged. See `docs/CLEAN07B.md`.

Run `npm test` for both the race-gate probe and diagnostic characterization tests. Do not edit generated runtime. A deliberate future runtime change requires review of offline manifest, cache and certification compatibility.
