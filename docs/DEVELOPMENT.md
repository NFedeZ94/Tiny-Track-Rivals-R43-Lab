# Development workflow

1. Start from the consolidated `ttr-clean-development` branch (only after the CLEAN12 run has succeeded). Create one feature branch per task; use a pull request back to that base. Do not merge `main`, historical packages or deployment branches into the clean tree.
2. Read `AGENTS.md`, `ARCHITECTURE.md` and the relevant phase notes. Resolve affected runtime files with `npm run locate -- <exact-path>`. Check reverse consumers for shared sources and preserve the `parts` order. Do not change generated output.
3. Use Node 22.16.0 and Python 3.12. Install test browser dependencies: `python -m pip install playwright==1.57.0` and `python -m playwright install --with-deps chromium` on Linux CI (use `python -m playwright install chromium` on supported local systems).
4. Run `npm run audit:sources`, `npm run build`, `npm test` and `npm run validate`. The full suite uses temporary data, a local gateway and Chromium; no production data is needed. The existing `.github/workflows/clean-ci.yml` targets PRs and pushes to `ttr-clean-development` and runs the same validation script. Local `npm run benchmark:clean` is only for the unchanged FIX19 baseline; it measures three builds with uncontrolled filesystem cache, not FPS, load capacity or latency.
5. For cleanup-only PRs, run `node scripts/build.cjs --baseline` and require exact output hashes. For intentional runtime changes, do not overwrite FIX19 baseline hashes just to obtain a pass; document the changed outputs and compatibility impact, use normal build plus regression tests, and review offline/certification dependencies. Characterization tests that require original bytes must be revised only with explicit scoped approval and matching evidence.
6. Review diff, test artifacts, regressions and the manual matrix. Merge into development only after review. Deployment is a separate approved operation; never publish Pages or modify Altare from a cleanup or feature PR automatically.

## Commands

| Command | Purpose |
|---|---|
| `npm run locate -- site/js/06-game-legacy.js` | Ordered source parts for a runtime path |
| `npm run locate -- src/shared/rewards/r45-reward-catalog.js` | Every mapped consumer of a source file |
| `npm run audit:sources` | Missing/unmapped source checks and storage statistics |
| `npm run audit:localization` | Effective dictionary coverage; not a full visual audit |
| `npm run build` | Reconstruct `build/runtime/` |
| `npm test` | Source unit tests |
| `npm run validate` | Audit, build, unit and full inherited browser/career tests |
| `node scripts/build.cjs --baseline` | Exact FIX19 byte hashes |
| `npm run benchmark:clean` | Baseline build timing only |

## Handoff rules for a developer or AI

Use the canonical branch and exact current commit. Provide the task, acceptance criteria, affected areas and allowed changes. Report changed source paths and runtime consumers, tests executed, unresolved issues and any intentional behavior changes. Do not hand over private tokens, player data, `.env`, or production database copies. A clone of the clean branch is sufficient for source work; old cumulative ZIPs and workflows are not required. Do not assume unused legacy modules can be deleted without evidence. If access is read-only, supply a reviewable patch or a narrowly scoped workflow, not a claim that code was committed.
