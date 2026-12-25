# RC21 — Desk Drift 3D rendering (visual-only)

## Evidence, not attribution

Two reported RC18 Desk Drift races: 59.16/59.26 FPS (online reporter), 16/1 frame intervals >40 ms (max 44/63 ms), draw CPU average 1.28/1.49 ms, quality 2 unchanged, zero WebGL context losses. RTT P95 58/56 ms and snapshot gap P95 38/35 ms; one RTT outlier of 190 ms. The timestamps of the reported slow frames are not present, so the exact reason for these stalls cannot be reconstructed. This is not a GPU bottleneck diagnosis or a promise to eliminate phone stutters.

## Two reproducible wasteful operations in the current renderer

- `Hg.quadro` creates a **new** `inchiostro` view each frame, retaining a per-event `viste` cursor in the persistent state. `iM` used the *temporary* object's unset `viste`, then copied it back. For each of three ink droplets the animation repeated its intended one-shot burst on every rendered frame within the existing cue window. RC21 checks and increments the persistent cursor; event start timestamp switches reset it, temporary loss and duplicate/backwards snapshots do not. Expired bursts are not replayed on late-seen events. Race reinitialization clears the state. Exactly the same window and eight particles per intended impact.
- Ink and its rim are laid on *static* Desk geometry, but both positions and normals were rebuilt on every frame during the long constant-spread stage. RC21 opts **only these two Desk meshes** into exact-parameter memoization. Position, angle, pattern, radius, width and thickness must all match; any shape change regenerates normally. Hiding/reappearing does not mutate the geometry. The warning ring and all other circuits remain uncached. No visual dimensions, materials or physics are changed.

## Quantified A/B

`verify-desk-render-rc21.cjs` extracts and runs the actual shipped animation/state/geometry functions with non-GPU test doubles. Optional `TTR_RENDER_BASELINE` points to exact RC20 renderer (commit 2f8169c7ea8d63f6e5e32bdd92fb3b945b4957df); no history requirement for ordinary CI.

| Fixed-rate simulation of a single ink event | RC20 bursts/particles | RC21 bursts/particles |
|---|---:|---:|
| 30 FPS | 34/272 | 3/24 |
| 60 FPS | 68/544 | 3/24 |
| 120 FPS | 137/1096 | 3/24 |

60 frames at full ink spread, same state: terrain queries 47,580 → 852; normal rebuilds 120 → 2. Compared RC20 and RC21 position arrays exactly, equal. Changed shape and hidden/reappearing cases preserve exact geometry; no repeated upload during stable plateau. These are operation counts, not hardware timings. Tests also cover all original burst windows, duplicate snapshots, transient absent view, older age in same event, new event and race reset, resume after expired bursts, bounded timing samples and existing render failure fallback.

Actual headless Chromium 158, Linux, software WebGL ANGLE SwiftShader, 560×320 DPR1, loaded unmodified real core/track/Desk S3.1/environment scripts and the actual candidate renderer, all eight model assets. Called the same `TTRPalco3D.prepara` and `disegna` entry points used in-game with a controlled race and 14 explicit ages (duplicates and changing spread). Exactly three bursts, six plateau draws left both attribute versions unchanged 3→3; quality 2, no page/renderer error or context loss. This fixture uses synchronous manually selected ages, therefore FPS/timings are **not** a device benchmark or complete human race. Root performs integrated menu/game smoke testing separately.

Added bounded first 24 slow frame intervals >40 ms (previous synchronous preparation, draw CPU submission, previous ink/paper event and age), average/max preparation and max submit CPU timing. No per-frame data transmission; exported in existing end-of-race `vista3D.palco` report. Intervals are correlated with preceding frame, not falsely attributed to current draw. CPU timing cannot prove GPU completion. No physics, input, server, protocol, snapshots, render quality or image assets changed. Cache version/manifest update delegated to release integrator. Real-device RC20→RC21 comparison on Desk with eight vehicles and fresh report is still required.
