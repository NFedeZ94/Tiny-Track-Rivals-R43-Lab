# R58 Career Cups — QA candidate
Base: `dot-rc35-r57-report-missioni-qa` (c0eebd1832c500712b04fe8723c84250ef8de318).
Local candidate only; no main merge, GitHub push or Altare deployment.

Three four-stage cups. Top two qualifies, then one of three independent specializations
unlocks the next cup. Medals are independently awarded during each cup leg. A non-winning
leg may be replayed to recover qualification or gold, only replacing a result that improves
the player's place without degrading the overall rank. Technical events are optional.
Neon final requires three qualified cups and one specialty per cup; Volt loan never
grants normal ownership. 100% requires all 36 medals, 9 specializations, 3 golds and the final.
Legacy progression remains normalized and historical cars/medals remain owned.

Version 3 proofs use canonical server configuration and actual replay classification.
The server does not trust local result/medal claims. Historical versions retain their
exact source hashes; 11b overlays preserve the original bytes. R58 trial proof is
separated from public leaderboard proof. Diagnostic data adds only enum stage/outcome.
No additional personal fields, no opt-in bypass.

Fixtures: R57 variety-lab synthetic controller outputs recorded by the actual archived
R51 physics engine and checked on a second deterministic replay. Fixtures are not human
times or device performance. In particular rival-10 ended second twice in archived trials.
Both other Master options can qualify; physical playtest needed before changing AI.
Tests: Node 22 `node --test verify-r58-career.cjs`; browser viewport / language and
3D launch `python verify-r58-career-browser.py` (Chromium/WebGL2).
A real user career run and verified report, phone test, and production authorization
remain separate release gates.

## Mastery prize candidate
The R7 steering wheel badges and Traguardo 12-frame trail are native assets, not generated at runtime.
Specialista at 4, Maestro at 8, Campione and Traguardo at 12 distinct mastery medals.
Leggenda art is included but intentionally not awardable before the six advanced challenges are calibrated.
The Career > Premi panel and offline choices work with local progress; online requires certified server
progress and authenticated selection. No career prize enters seasonal crates or changes car performance.
The server derives monotonic grants only from certified_career, never from a cloud backup.
The replay overlays preserve exact original catalogue/art bytes. All 2,504 archive entries verified.
Node 22 test: verify-r58-mastery.cjs. Actual browser: verify-r58-mastery-browser.py.

## Cumulative S18 geometry, paint and menu scene
Imported the validated S17 + S18 delta from the exact R57 base; S15 and S16.1 are cumulative.
S18 package adds corrected geometry, paints, result previews and a single navy outline.
Preserved the 20 active vehicles, physical parameters, current career, protocol and prior replay archives;
merged only the image-loader changes into the mastery-capable loader and only colors into the embedded grid.
Two requested color touch-ups (Behemoth orange and Apex turquoise/yellow) are still awaiting the next Chat package.
The scene renderer is detached after 12 idle seconds after main menu; starting loading cancels the timer.
Browser cache and decoded vehicle stock remain available. No production changes.
