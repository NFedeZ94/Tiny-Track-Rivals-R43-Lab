# Development workflow

1. For FASE 4B, start from the isolated FASE 4A commit specified below. For other tasks, use the exact approved candidate base; `ttr-clean-development` is the CLEAN12 integration base, not the latest isolated candidate. Do not merge `main`, historical packages or deployment branches into the clean tree.
2. Read `AGENTS.md`, `ARCHITECTURE.md` and the relevant phase notes. Resolve affected runtime files with `npm run locate -- <exact-path>`. Check reverse consumers for shared sources and preserve the `parts` order. Do not change generated output.
3. Use Node 22.16.0 and Python 3.12. Install test browser dependencies: `python -m pip install playwright==1.57.0` and `python -m playwright install --with-deps chromium` on Linux CI (use `python -m playwright install chromium` on supported local systems).
4. Run `npm run audit:sources`, `npm run build`, `npm test` and `npm run validate`. The full suite uses temporary data, a local gateway and Chromium; no production data is needed. The existing `.github/workflows/clean-ci.yml` targets PRs and pushes to `ttr-clean-development` and runs the same validation script. Local `npm run benchmark:clean` is only for the current unchanged manifest baseline; it measures three builds with uncontrolled filesystem cache, not FPS, load capacity or latency.
5. For cleanup-only PRs, run `node scripts/build.cjs --baseline` and require exact output hashes. For intentional runtime changes, do not overwrite current manifest hashes just to obtain a pass; document the changed outputs and compatibility impact, use normal build plus regression tests, and review offline/certification dependencies. Characterization tests that require original bytes must be revised only with explicit scoped approval and matching evidence.
6. Review diff, test artifacts, regressions and the manual matrix. Merge into development only after review. Deployment is a separate approved operation; never publish Pages or modify Altare from a cleanup or feature PR automatically.

## Commands

| Command | Purpose |
|---|---|
| `npm run locate -- site/js/06-game-legacy.js` | Ordered source parts for a runtime path |
| `npm run locate -- src/shared/rewards/r45-reward-catalog.js` | Every mapped consumer of a source file |
| `npm run audit:sources` | Missing/unmapped source checks and storage statistics |
| `npm run audit:localization` | Effective dictionary coverage; not a full visual audit |
| `npm run build` | Reconstruct `build/runtime/` |
| `npm test` | 203 existing unit/cloud/server/gateway/online/golden tests + line-length gate |
| `node --test tests/online/clock-invariants.test.cjs` | Four existing clock tests after building the runtime |
| `npm run check:lines` | Compare counts of lines longer than 160 per source file |
| `npm run validate` | Audit, build, unit and full inherited browser/career tests |
| `node scripts/build.cjs --baseline` | Exact hashes in the current runtime manifest |
| `npm run benchmark:clean` | Baseline build timing only |

## Handoff rules for a developer or AI

Use the canonical branch and exact current commit. Provide the task, acceptance criteria, affected areas and allowed changes. Report changed source paths and runtime consumers, tests executed, unresolved issues and any intentional behavior changes. Do not hand over private tokens, player data, `.env`, or production database copies. A clone of the clean branch is sufficient for source work; old cumulative ZIPs and workflows are not required. Do not assume unused legacy modules can be deleted without evidence. If access is read-only, supply a reviewable patch or a narrowly scoped workflow, not a claim that code was committed.

## Stato attuale — percorso dopo CLEAN12

Base di provenienza FIX19; candidato 4A `d6c3b59637a94b863bd09364a31a8bc3b67f7933`.
FASE 4B comprende strumenti, collaudo browser FIX2 e documentazione. Nessun rilascio.
La sequenza non implica che tutte le modifiche siano già confluite in
`ttr-clean-development`: i candidati restano isolati.

| Fase | Stato / evidenza |
|---|---|
| 0 | Rete di sicurezza, [FASE0.md](FASE0.md) |
| 0B | Fixture e golden, [FASE0B.md](FASE0B.md) |
| 1 | Nove moduli race CommonJS, 158/158, [FASE1.md](FASE1.md) |
| 1-BIS | 6/6 A/B Real Play, nessuna regressione dimostrata, [FASE1C.md](FASE1C.md) |
| 2A | Inventario cloud; report `docs/FASE2A.md` sul ramo `ttr-clean-fase1` (non nel ramo 4A) |
| 2B-1 | 34 caratterizzazioni cloud, 192/192, [FASE2B1.md](FASE2B1.md) |
| 3A | Completata secondo la sequenza del proprietario; rapporto specifico non recuperato, dettagli NON VERIFICATI |
| 3B | 40/40 A/A, quattro test clock separati, [FASE3B.md](FASE3B.md) |
| 4A | F02 corretto, 207/207 totali (203 npm + 4 clock), [FASE4A.md](FASE4A.md) |

Leggere [VERSION.md](VERSION.md) come inventario delle versioni e
[KNOWN-ISSUES.md](KNOWN-ISSUES.md) per i limiti e i vincoli. F01 rimane
rinviato; prima di ogni rilascio che abilita classificate decide il proprietario.
La suite 4A include 47 unitari, 45 cloud, 105 race, 1 gateway, 3 R45 online,
2 golden e 4 clock. `npm test` include i primi 203; i 4 clock si eseguono
separatamente dopo il build. La barriera righe è un controllo non-TAP in 4B.

In FIX2 soltanto il test browser `tests/verify-browser19.py` cambia tra i test.
I sette piloti di prova sterzano a sinistra alla partenza. La vettura nel
browser prosegue dritta. In una sola gara si verificano gli otto partecipanti
e poi la predizione effettiva. Rimangono obbligatorie tutte le condizioni
di `tests/race-gate-probe.js`, la verifica dei colori e la riconnessione.

### Struttura reale

- `src/`: sorgenti canonici client (main, r22d, legacy), condivisi, server
  (race, cloud) e runtime-root (gateway). Alcuni file sono frammenti ordinati.
- `assets/`: arte condivisa o specifica dei client; non è output generato.
- `config/`: manifest mapping e baseline di qualità.
- `build/runtime/`: output rigenerato; non editare né versionare.
- `tests/`: unitari, overlay race/gateway/golden, cloud, online/clock e browser.
- `scripts/`: build, audit, suite, harness A/A, controllo righe.
- `.github/workflows/clean-ci.yml`: validazione senza deploy; `ci/clean-ci.yml`
  è un template storico, non il workflow effettivo.

Il server `src/server/race/server.js` è l'entrypoint; i nove moduli factory
CommonJS in `src/server/race/service/` condividono contesto della singola
istanza. Il gateway `src/runtime-root/start.cjs` avvia `cloud-worker.cjs`
come processo separato. `durable-finish.cjs` conserva `completed` da 4A.
Non toccare F01, F02, sorgenti o asset nella fase 4B.

### Non verificato

- Produzione su Altare = FIX18 secondo il proprietario; SHA live non
  confermato dal revisore. Nessun accesso o modifica ad Altare.
- Nessuna prova su dispositivi reali con questa versione candidata.
- Nessuna gara classificata reale con questa versione; test sintetici e
  browser automatizzato non equivalgono a una gara reale.
- Nessuna approvazione al merge o al deploy. I risultati storici non sono
  una nuova esecuzione; il report FASE4B registra le nuove verifiche effettive.
