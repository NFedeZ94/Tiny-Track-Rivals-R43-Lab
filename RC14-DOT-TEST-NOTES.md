# R45 · RC14-DOT — candidate for collaudo

Base: `ed2c44327f99da4141908d8db19f8ef306957a17` (RC13 visual candidate). No merge into historical main, no new workflow, no production data migration.

## Existing authored 3D circuits

Colazione Turbo, Box di Biliardo, Desk Drift S3.1: local quick race, elimination, Career and ordinary time trial; new Grand Prix cups (old cups resume in their prior 2D format). Career shortcuts are available from the first lap where the mission requires three traversals. Desk challenge and mastery use actual eraser, tape and sharpener contact count in the 3D scene; legacy 2D keeps its original clip condition. Medals and unlock IDs are unchanged.

Solo certified 3D trial uses its own `r45-trial-palco-r4-v1` records; the legacy version and archive remain separate. Existing submission enablement is unchanged. Normal online rooms, negotiated casual elimination, ranked race and ranked elimination, and non-rewarded events use 3D only when all participating clients support the same scene. Older clients keep the entire room in 2D. Rewarded weekly events, historical certified network events and the original tutorial/training are intentionally not migrated in this candidate; their rules and earned results remain tied to the previous version.

## Catalog only

Squalo GT R1, Vortice HX R1, Ellisse 16 Veyron R1 and Arco 40 R8 Perla are stored as source-only candidates alongside the preceding seven sources. Not selectable, not visible in garage, not precached, no changes to 20 active vehicles or six existing reserves. `catalogue/vehicle-proposals-draft.json` is review material only, never loaded by runtime; no proposed proportions/stats are activated.

## Collaudo on Altare

Select branch `dot-rc13-visual-modes-catalogue` and its final tested commit. Keep existing application settings, CPU/RAM, data directory and variables, Node 22, health path `/health` and the existing registered-only isolation. Confirm a fresh backup and no active rooms before replacing the beta release. Preserve `deploy-r45-clean-rc13` at `2b1c9641285894ed1ee30db97a866325fb1f3bc9` for rollback. Do not merge unrelated `main` or create a new paid instance.

Verify HTTP `X-TTR-Candidate: RC14-DOT`, `X-TTR-Commit` (if Altare supplies its Git SHA), client label RC14-DOT, ruleset `R45-DRIVING-C6`, protocol `ttr-r45-1`, physics 60Hz, snapshots 30Hz, 20 vehicles and 12 tracks. Test garage/Aero turntable, each of the three 3D tracks in available offline modes, then online private race and elimination with two physical phones, including reconnect. Review mission progress and results before wider play. No actual Altare or physical-phone test performed by this candidate's automatic harness.

## Automated checks (Node 22 local, isolated)

- Existing race harness: baseline and candidate identical outcomes, 61 pass / 13 pre-existing failures (legacy version/balance/admission checks). No newly failing case. This is not a claim that the old suite is all green.
- `node race/verify-desk-career.cjs`: full Desk 3D Career input replay, three laps and one ruler shortcut per lap; no respawns/failed shortcuts/material hits; server replays same record, Race and Challenge awarded, Mastery correctly not awarded for dynamic contacts.
- `node race/verify-trial-3d.cjs`: full deterministic proof and separate SQLite leaderboard for all three revised scenes.
- `TTR_PALCO_FULL_RANKED=1 node --test --test-concurrency=1 race/verify-palco-online.cjs`: **12/12 passed**, including real local binary WebSocket peers, reconnect, mixed-version fallback, full ranked race/elimination and SQLite rating settlement, non-rewarded pure event.
- `node --test verify-future-vehicles.cjs`: 2/2; all dormant source GLBs verified, no new boot requests. Offline manifest 798 exact hashes/sizes and shared garage paths matched; release header, 60/30Hz and 20 vehicles verified on isolated HTTP gateway.
- Browser smoke: Desk Career and new Grand Prix start in actual WebGL; old Cup preservation verified by schema/marker test rather than a full resumed browser race. Authenticated certified 3D solo launch passed on Colazione. Physical-device, real geographically separated players and production performance remain to be tested.
