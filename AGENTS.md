# Developer and AI instructions

- Preserve the approved game behavior and art. The initial clean baseline is FIX19; no new gameplay, model or balance changes are included. Keep 12 circuits, 20 cars, 60 Hz simulation and the existing network contract until a separately approved change.
- Locate the canonical source with `config/runtime-map.json`. `src/client/main` is the principal interface, `src/client/r22d` is the embedded online client, `src/client/legacy-online` is historical but preserved, `src/server` contains race and cloud code, and `src/shared` contains byte-identical same-path modules. Do not edit `build/runtime`.
- `assets/` keeps source art unchanged. Shared assets have multiple consumers. Do not rescale, recompress, or replace a car or track object without explicit approval.
- CPU difficulty changes driver decisions, not a given vehicle's physics. Keep gameplay, rendering and networking separable. Avoid simultaneous feature work and structural refactors.
- Freeze certified replay/worker artifacts, ruleset and server manifests unless there is an explicit versioned migration preserving pending proofs. Career v2 local certification remains incomplete. Never bypass integrity or anti-cheat checks.
- Changes to a shared module must be tested in every mapped consumer. A new file needs an explicit runtime-map entry. If intentionally diverging a previously shared file, split its source mapping in a reviewed PR. Do not replace divergent variants merely because their names match.
- Never access production user data, copy credentials, modify Altare or publish Pages from cleanup PRs. Use isolated temporary data, local tests and explicit approval for releases.
- Run build and inherited browser suite; do not lower test thresholds to obtain green CI. Report manual iPhone/Samsung and online limitations truthfully.

## CLEAN07A source fragments

For split runtime files, edit the ordered `parts` listed in `config/runtime-map.json`; the `source` field is a logical identifier, not a physical file in these entries. See `docs/CLEAN07A.md`. Do not format or execute fragments individually.
