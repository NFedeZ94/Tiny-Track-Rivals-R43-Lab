# R45 · RC16-DOT — consolidated 2.5D/3D visual and adaptive duplicate liveries

RC16 combines the previous RC14 mode/visual work, RC15 2D-reference scale and exact Fiamma 03, and the new role-aware paint variants. The active roster, physics, hitboxes, statistics, network protocol, accounts and progression are unchanged in RC15/16. No reserved model enabled. Owner deploys the isolated candidate manually.

## Paint changes
- Existing ordinary atlas variants are replaced at the same paths (13 root and matching 13 embedded WebPs). Source decal coverage identifies their exact surfaces; alpha, base livery, Gold, outlines, geometry and unaffected pixels remain intact. Turbo Van black/antracite graphics stay black in every variant.
- 13 tiny, shared role masks (290,441 bytes) are loaded on demand, only for extra duplicate colors of relevant decal-equipped cars. No new full atlas sets. Runtime 3D recolors exact existing vertex material roles and stores a color variant once, not every frame. Body, stripe and protected materials are separate. A common color policy chooses the same variant in both renderers, including 3D without 2D atlas loads; low-quality or failed mask load retains existing ordinary paint fallback.
- Results load the exact race-variant image where available, with graceful temporary fallback. 3D failure loads planned variant atlases. Base and Gold variants remain untouched. Existing binary models stay byte-identical.

## Verification
- Node 22: 140 palette checks (20 runtime meshes × 7 colors); 11,200 protected Turbo Van vertices unchanged across colors. Eight duplicate keys/colors retained in 3D and ordinary 2D fallback verified. Dormant source and startup asset tests 2/2.
- Actual 2D canvas asset tests: 104/104 extra variants (26 IDs × 4) and alpha preservation. Static edits verify alpha and zero visible pixel changes outside original decal masks. Low-quality fallback works. Chromium browser harness used exact client scripts and actual WebP/PNG mask requests: all eight Tuono variants in root and embedded clients, no JS errors; mask URLs share the root and modified atlases use cache version paint-roles1.
- Actual game-index Chromium/WebGL smoke: 20/20 active sizes plus embedded Scatto/Roccia/Aero/Polvere match 2D target, no context loss, zero JS errors. Unchanged model binaries on version dot-b192.
- Current ruleset/protocol gateway fixture passed local HTTP health, WebSocket upgrade/admission, CORS, private routes and persistent account restart (temporary isolated DB). The old unmodified verify-gateway.cjs fixture still expects R44 / ttr-r16a-2 and omitted required isolation; its raw run fails before startup and is NOT reported as green. RC14's previous race regression comparison and full mode checks remain documented separately.
- Optional offline manifest: 811 exact paths/digests, 112,889,056 bytes (299,258 bytes larger than RC15), 60 shared garage assets byte-identical. No additional workflow. No device or production test, no automatic deployment.

### Rasante R13: approved source-only addendum (2026-12-25)
R13 Ametista replaces the R12 source in the dormant catalogue after the owner's approval.
Only front shock/support geometry was revised; dimensions and proposal scale remain unchanged
(Scatto normalized 100 × 90; Rasante 98.2711 × 98.8739). R12 remains in the previous commit.
No runtime assets, roster, stats, preload, game logic or server configuration changed.
The reserve remains hidden and disabled; its old disabled R10 raster exports are not promoted.
