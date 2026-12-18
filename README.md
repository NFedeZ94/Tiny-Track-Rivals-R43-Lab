# Tiny Track Rivals — clean development

Isolated development source tree, based on the verified FIX19 commit `0457f6859faee8706bb4eb9c43401ad42a24c90b`. Not a release or a production deployment. Node 22.16 and Python 3.12 for browser tests. No production data or secrets are needed.

## Edit, build, test

- Edit canonical files in `src/` and `assets/`. Locate the original runtime path via `config/runtime-map.json` (target → source). A shared source is used by every mapped target: check the consumers before changing it.
- `npm run build` recreates `build/runtime/` from the manifest. `node scripts/build.cjs --baseline` checks the current runtime-map content hashes; use for byte-preserving cleanup, not after deliberate runtime edits.
- `npm test` runs the 203 existing npm tests and the FASE 4B line-length gate; `python -m pip install playwright==1.57.0`, `python -m playwright install chromium`, then `npm run validate` runs the full inherited browser and career tests with a temporary local gateway and fresh data.
- The original runtime is in `build/runtime`, including its original startup and package files. Never edit generated output. No automatic deployment from this branch; The deployed Altare revision is not independently verified.
- For FASE 4B, use the isolated FASE 4A commit specified below. Use `ttr-clean-development` only as the CLEAN12 integration base, after explicit approval. Do not merge before CI, review, and manual checks where required. `ci/clean-ci.yml` is a historical template; `.github/workflows/clean-ci.yml` is the active workflow.

See `AGENTS.md`, `docs/ROADMAP.md`, and `docs/baseline-stats.json`.

## CLEAN07A source fragments

For split runtime files, edit the ordered `parts` listed in `config/runtime-map.json`; the `source` field is a logical identifier, not a physical file in these entries. See `docs/CLEAN07A.md`. Do not format or execute fragments individually.

## CLEAN07B — shared diagnostics

The active clients now share four diagnostic functions stored in `src/shared/diagnostics/perf-metrics/`. They are independent of game state, DOM, network and assets; `recordPerf` mutates only the explicitly supplied bucket. Build inserts their original declarations at their original locations, so all emitted runtime bytes, offline hashes, replay workers and server contracts remain unchanged. These are independently testable source functions, not new browser modules. The remaining legacy closure is unchanged. See `docs/CLEAN07B.md`.

## CLEAN08 — rewards source organization

The rewards UI is reconstructed from 14 ordered byte fragments, including separate chest artwork, mission views, exchange shop and weekly ranking. The catalogue has one canonical source at `src/shared/rewards/r45-reward-catalog.js` for four runtime targets (main, R22D, cloud and race). The authoritative server rewards implementation remains untouched. Fragments are not browser modules: some boundaries are inside statements or strings; preserve the `parts` order, do not format individually. Runtime output and all FIX19 hashes remain identical. See `docs/CLEAN08.md`.

## CLEAN09 — localization

See `docs/CLEAN09.md` for the shared dictionaries, client overrides, ordered fragments and localization audit. Preserve runtime bytes and review translation changes separately.

## CLEAN10 — circuit source organization

The four season track definitions are separated by track and by metadata, geometry, shortcuts, props and events/settings. Sofa Loop and garden paving are split into ordered data fragments; the seasonal rules and environment director are split by responsibility. Existing individual track modules remain unchanged. `config/runtime-map.json` is authoritative. Fragments are not independent browser modules or standalone JSON; preserve exact order and bytes. Generated runtime paths, hashes, executable modes, offline manifests, replay workers, server engine manifest and online protocol remain identical. No new tracks, art, gameplay, balancing or deployment. `npm test` includes characterization tests for geometry, registry, props, events and public APIs. See `docs/CLEAN10.md`.

## CLEAN11 — ordered CSS sources

The active clients share ordered core and RC25 style fragments and an identical R44 suffix; client-specific R44 prefixes remain separate. The build concatenates original bytes into the original CSS paths. CSS cascade, specificity, media queries, relative asset URLs, selector order, HTML links, offline manifests and the historical online client are unchanged. Fragments are not separate browser stylesheets. Never load them directly or sort rules by subject. Some sections contain historical overrides; do not remove them without visual regression testing. See `docs/CLEAN11.md`.

## CLEAN12 — development handoff

Read [Architecture and handoff](docs/ARCHITECTURE.md), [Developer workflow](docs/DEVELOPMENT.md), [Manual test matrix](docs/MANUAL-TESTS.md), [CLEAN12 status](docs/CLEAN12.md) and [measured source metrics](docs/clean-final-stats.json). Use `npm run locate -- site/js/06-game-legacy.js` to identify ordered sources; `npm run audit:sources` to verify the source map; `npm run audit:localization` for translation coverage; `npm run benchmark:clean` to time three baseline builds. No deploy is implied by these commands.

## Stato attuale — percorso dopo CLEAN12

Base di provenienza FIX19; candidato 4A `d6c3b59637a94b863bd09364a31a8bc3b67f7933`.
FASE 4B comprende strumenti, collaudo browser FIX2 e documentazione. Nessun rilascio.
La sequenza non implica che tutte le modifiche siano già confluite in
`ttr-clean-development`: i candidati restano isolati.

| Fase | Stato / evidenza |
|---|---|
| 0 | Rete di sicurezza, [FASE0.md](docs/FASE0.md) |
| 0B | Fixture e golden, [FASE0B.md](docs/FASE0B.md) |
| 1 | Nove moduli race CommonJS, 158/158, [FASE1.md](docs/FASE1.md) |
| 1-BIS | 6/6 A/B Real Play, nessuna regressione dimostrata, [FASE1C.md](docs/FASE1C.md) |
| 2A | Inventario cloud; report `docs/FASE2A.md` sul ramo `ttr-clean-fase1` (non nel ramo 4A) |
| 2B-1 | 34 caratterizzazioni cloud, 192/192, [FASE2B1.md](docs/FASE2B1.md) |
| 3A | Completata secondo la sequenza del proprietario; rapporto specifico non recuperato, dettagli NON VERIFICATI |
| 3B | 40/40 A/A, quattro test clock separati, [FASE3B.md](docs/FASE3B.md) |
| 4A | F02 corretto, 207/207 totali (203 npm + 4 clock), [FASE4A.md](docs/FASE4A.md) |

Leggere [VERSION.md](docs/VERSION.md) come inventario delle versioni e
[KNOWN-ISSUES.md](docs/KNOWN-ISSUES.md) per i limiti e i vincoli. F01 rimane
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
