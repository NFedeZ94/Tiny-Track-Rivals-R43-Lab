# CLEAN12 — final structural consolidation

The baseline is FIX19 `0457f6859faee8706bb4eb9c43401ad42a24c90b`; the measured source revision is CLEAN11 `9008eee462ec0628982259d7eaeb8d8b4835d038`. CLEAN12 adds documentation, a source-map audit and lookup, source-map tests and a baseline build benchmark; it makes no changes to `src/`, `assets/` or the runtime manifest. The workflow validates first, then atomically creates `clean12-handoff` and fast-forwards `ttr-clean-development` without force. The old development base must still be `c9b03510bb9ae261597b473aa0a646574c100e60` and the CLEAN11 branch must match the pinned commit. Any divergence or failure stops promotion. Main, deployment branches, Altare and Pages are untouched by consolidation.

## Measured structural results

See `clean-final-stats.json` for reproducible metrics. Runtime remains 2,101 files and 317,695,199 bytes. Physical source/asset storage is 1,193 files and 131,715,305 bytes (185,979,894 fewer bytes, about 58.54%). CLEAN01–06 had 1,050 source files and 131,868,659 bytes; later partitions increase file count intentionally and eliminate another 153,354 bytes. These counts exclude docs, tests, Git history, compressed downloads and runtime build output. Benchmark reports measure three baseline builds on the same runner, not cold-cache load, game performance, or capacity. No FPS or RTT improvement follows from byte-identical runtime.

## Status and open work

- Structural stages CLEAN01–12 conclude only after final audit, baseline byte and mode parity, all 47 unit tests, at least 188 browser checks, 8 career checks, and successful branch promotion. See workflow run logs for evidence.
- Independent semantic modules remain a future task: source fragments preserve original closure, order and data. Do not claim a fully modular runtime or remove the historical client yet.
- Known UI fallback odds differ from authoritative server odds (CLEAN08). Review and fix separately if approved; do not change probabilities silently.
- Localization audit is not visual translation certification; manual screen review is pending.
- Actual Safari and Android testing, device/network diagnostics, long-run multiplayer capacity and live performance are not established by this workflow. Use `MANUAL-TESTS.md`.
- Career v2 certification migration, replay/worker and offline cache compatibility, model selection/proportions, track props and four future special circuits remain separate tasks. Keep the approved behavior and art unchanged until explicitly authorized.
- No production release is authorized. Keep the existing deployment and data unchanged.
