# RC21 — Pinza: diagnostic investigation and narrow correction

## Actual RC18 phone report

The seven most recent RC18 online completed races in the owner's report of 25/12 contain 12 explicit claw attempts and 12 acknowledgements:
- Desk Drift last race: 4 no_target / 5 attempts.
- Box Biliardo: 1 / 3.
- Colazione Turbo across four races: 3 / 4.
- Overall: 8/12 no_target (66.7%), 4/12 used. Request-to-ACK 41–55 ms, every ACK ok=true because the request was accepted and the item consumed.

The report does not include opponents' actual authoritative positions, heading or layers at the instant of the input. It cannot prove a targeting angle/range defect or that the 8 failures should have hit. The established acquisition range is 162 game units, +/-0.30 radians (17.2°); cable release is beyond 164 units or 0.65 rad, with duration 1.28 s. A clear path and eligible target are necessary. These values, pulling impulses and failure consumption are unchanged.

## Source-confirmed defects and correction

1. An online local no_target ACK emitted clawFail, but the next snapshot incremented uc (used item/attempt counter, not successful target count) and played the success sound as well. RC21 plays local claw success only for the matching authoritative used ACK; failure only for matching failure ACK; duplicate ACKs cannot replay. Rival success cues require actual active target + changed/new/renewed cable.
2. On ordinary 3D online Colazione and Box, the old layer compatibility check returned true regardless of jump/height. A pilot could acquire an airborne or wrong-height target, even though the next update immediately broke that cable for jumping. Falling/transiting/removed vehicles should not be eligible. RC21 checks unavailable state and same real surface in ordinary revised 3D, retains the more protective existing Desk ruler rules. On the old source, the old offline layer check already protected jumps and mismatched support. This change is separate from range/cone tuning.
3. Using a new pinza while an older cable is still active used c.claw to infer success; a failed second attempt was acknowledged used if the old cable remained. The returned result now describes the current attempt, without terminating or re-applying the previous cable.
4. Human 3D requests carry bounded optional clawCheck diagnostic in existing JSON action_ack: counts by finished/transit/layer/distance/angle/blocked/eligible and nearest opponent relative distance/angle, reason. No additional frame stream, no new binary schema, no per-tick audit. Report event trace retains the details. This will isolate real missed-target causes in the next smartphone reports. Old cached clients ignore the optional evidence field.

## Scope and compatibility

New eligibility is advertised as palco3d_claw_surface_v1 / palco3dClawSurface and enabled only when every participating peer opts in and the room is neither ranked nor an event nor a certified race. Start/resume carries clawSurfaceV1. Mixed cached rooms retain old behavior; incompatible resumptions preserve reservation and request an update. Local ordinary 3D quick/elimination enable equivalent protection, excluding Career, proofs, tutorial, cups. No frozen 2D engine, collision changes, rewards, profile, protocol/ruleset or production deployment changes. Existing ranked/event gameplay eligibility unchanged. JSON ACK diagnostics and audio corrections do not alter gameplay.

## Reproduction/test

Node 22 local verify-claw-rc21.cjs, actual authoritative page adapter and deterministic geometry fixtures, six test cases:
- Three tracks, old/new ordinary: known valid target exact 1.28 s, distance/angle/obstacle/duplicate cable misses classified correctly, item consumption unchanged.
- 42 unsafe-surface checks (3 tracks × 2 modes × 7 situations) all reject in the opt-in rule. Old ordinary non-Desk accepted all 14 corresponding unsafe locks in exact fixtures (7 × 2).
- Exact source ACK handler tested in both client entrypoints via VM harness: one failure only, one success only, no duplicate; source snapshot false success removed.
- Two actual local WebSocket/real binary peer tests for negotiated and mixed cached rooms, including old reconnection rejected and new reconnection accepted.
- Ranked + both nonrewarded/rewarded event and career matchmaking retain original gameplay eligibility.

No device or real multiplayer report from RC21 available. These controlled fixtures establish the narrow bug; they don't guarantee a lower real-world miss rate.
