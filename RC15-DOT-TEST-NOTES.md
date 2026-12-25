# R45 · RC15-DOT — visual scale candidate

Base: tested `e0bb774357dc2baf8cc7104562942b184e2938d2` (RC14-DOT), unchanged in its own branch. The current effective 2D in-race scale is the owner-approved reference, Scatto = 100 × 90. All 20 active 3D meshes align their length and width at decode. Height, materials, topology and source `.bin` bytes remain unchanged; normals/bounds/wheel anchors are computed for the visual transformation. No per-frame scale operation and no changes to vehicle hitboxes, roster, stats, physics, atlas assets, game rules or data. The old source 2D/physics size discrepancy remains intentionally visible until separately reviewed, per owner's decision to use 2D rather than collider dimensions.

Fiamma X: same dormant catalog ID `future-fiamma-x` now points to the exact approved Work model Fiamma 03 R1, not the older Dot R9. Cava Max 789D Studio R1 was byte-for-byte verified against the approved Work source and is unchanged. No catalog source is visible, selectable, precached or added to active roster. `catalogue/active-visual-scale-2d-reference.json` records exact 20 before/target/after scales; `catalogue/vehicle-proposals-draft.json` remains non-runtime review data.

## Verification

- Actual local Chromium/WebGL renderer decoded and rendered 20/20 active models in groups across Colazione Turbo, using common Scatto reference. Embedded online client renderer verified additionally with Scatto, Roccia, Aero, Polvere. Measured ratios matched target within 0.02 percentage points. No context losses or JS errors; asset query remains `dot-b192` for unchanged `.bin` files.
- Node codec audit: all 20 source meshes, max index error 0.000006 points, height unchanged, colors/index/groups preserved. Approximate median extra decode time 23.6 ms once for all 20 models in local mocked codec, not a physical-phone performance benchmark.
- Dormant source and startup asset tests 2/2; 20 active + 6 reserves, no preload of future records. Offline manifest and paired paths verified. RC14-DOT remains the previous tested branch, RC13 remains rollback. No new workflow, no changes to main, Altare or database. Actual phone/online race perception still to test.
