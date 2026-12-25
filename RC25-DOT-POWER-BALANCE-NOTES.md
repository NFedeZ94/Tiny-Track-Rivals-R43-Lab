# RC25 – Pinza e Turbo
- Ordinary Quick/Elimination local: all circuits (2D/3D), excluding tutorial, Career, certified modes, cups and proof/trials.
- Ordinary unranked online: all 12 circuits, both frozen 2D adapter and 3D authority, enabled only when all peers explicitly advertise power_balance_v1. Mixed cached rooms use unchanged RC24 rules. Ranked, weekly events, and certified rooms retain RC24. Existing BRIDGE protection and layer rules remain; newly extended range also enforces unavailable/airborne/height eligibility.
- Claw acquisition radius 162 → 184 (+13.6%), release radius 164 → 186 (+13.4%); acquisition cone 0.30 rad, release cone 0.65 rad, force, duration 1.28s, item consumption and occlusion unchanged. CPU decision uses identical radius.
- Turbo duration 1.20 → 1.35s (+12.5%) and unchanged acceleration/maximum boost. Protected modes retain exact previous 1.05/1.20 as applicable.
- No changes to frozen source/hash files; runtime adapter uses exact source replacements guarded against drift. No new binary snapshot fields, no protocol/ruleset changes.
- ACK/start/resume negotiation additive; cached incompatible reconnect does not consume reserved seat.
- Local tests cover real authoritative engines, valid 175-unit target now acquires vs legacy no_target, turbo duration, legacy/event parity; actual 2D/3D WebSocket mixed/upgraded/reconnection. Real handset play remains unverified.
