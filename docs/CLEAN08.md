# CLEAN08 — rewards

## CLEAN08 — rewards source organization

The rewards UI is reconstructed from 14 ordered byte fragments, including separate chest artwork, mission views, exchange shop and weekly ranking. The catalogue has one canonical source at `src/shared/rewards/r45-reward-catalog.js` for four runtime targets (main, R22D, cloud and race). The authoritative server rewards implementation remains untouched. Fragments are not browser modules: some boundaries are inside statements or strings; preserve the `parts` order, do not format individually. Runtime output and all FIX19 hashes remain identical. See `docs/CLEAN08.md`.

Use `npm test` for catalogue quotas, legacy normalization, draw boundaries, point prices, UTC week rotation and chest art rendering. The source server implementation is tested in an isolated VM with the canonical catalogue injected; production data and authentication are never contacted. Runtime relative imports are unchanged.

Known existing discrepancy: UI fallback odds (standard 50/30/15/5, rare 80/15/5) differ from server odds (standard 55/30/12/3, rare 85/12/3). Server odds from `rewards/status` take precedence. No probability or gameplay changes in CLEAN08. Review separately if authorized.

Remaining: semantic extraction of UI functions and state from the legacy closure; no claim of independent browser modules.
