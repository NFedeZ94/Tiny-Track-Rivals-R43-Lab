# Tiny Track Rivals — architecture and handoff

The development tree derives from FIX19 `0457f6859faee8706bb4eb9c43401ad42a24c90b`; FASE 1 modularized the race service and FASE 4A corrected F02. FASE 4B preserves the current 4A runtime, not the original FIX19 bytes of those deliberately changed files. This is not a release. Current scope: 12 circuits, 20 vehicles, 60 Hz simulation, existing network contract. The historical client is preserved.

## Source layout and ownership

| Area | Canonical location / runtime target | Responsibility |
|---|---|---|
| Main client | `src/client/main/` → `site/` | Main menu, career, local races, preferences, browser UI |
| Embedded client | `src/client/r22d/` → `site/lab-r22d/` | Embedded online game, network rendering, distinct client state |
| Historical client | `src/client/legacy-online/` → `site/lab-online/` | Historical runtime; do not remove or assume equivalence |
| Shared logic | `src/shared/` | Explicitly mapped common core, tracks, UI, styles, localization, diagnostics and rewards |
| Race service | `src/server/race/` → `race/` | Authoritative simulation, rooms, network, ranked settlement and proof workers |
| Cloud service | `src/server/cloud/` → `cloud/` | Account, progression, rewards, social, proof handling and persistence |
| Gateway | `src/runtime-root/start.cjs` and `cloud-worker.cjs` | One public HTTP/WS port; isolates cloud work in a child process |
| Art | `assets/` | Exact shared or client-specific source art; no rescaling or recompression in cleanup |
| Build | `config/runtime-map.json`, `scripts/build.cjs` | Ordered source-to-runtime reconstruction; no automatic deployment |

## Navigation

Use `npm run locate -- site/js/06-game-legacy.js` for the engine fragments. Resolve a physical source path with the same command for reverse consumers. `source` is a logical identifier when `parts` is present; only the ordered `parts` are physical files. Some JS fragments contain incomplete statements or strings; CSS fragments preserve the entire original cascade. Do not execute or reformat fragments independently, load them separately, or edit `build/runtime/`. The source map is a build-consumer index, not a complete static JS call graph.

- Engine: see `CLEAN07A.md` and `CLEAN07B.md`. The common physics core is `src/shared/core/engine+main+r22d/01-core.js`; the large private client closure remains, despite source partitioning. Driver difficulty changes decisions, not vehicle physics.
- Rewards: see `CLEAN08.md`. Canonical catalog `src/shared/rewards/r45-reward-catalog.js`; cloud rewards `src/server/cloud/server-foundation/r45-rewards.cjs` is authoritative. Client display never grants rewards.
- Localization: `CLEAN09.md`, `npm run audit:localization`. Shared dictionaries, client overrides and modern RC45 messages.
- Tracks: `CLEAN10.md`. Shared track data, shortcuts, rules and environment director; server and client consumers must remain consistent.
- UI: `CLEAN11.md`. Original HTML link order, CSS priority, safe-area rules, assets and layout retained.

## Protected contracts

Do not change certified replay workers, engine manifest, offline manifest/cache hashes, rulesets or network protocol as incidental refactoring. Deliberate changes need explicit compatibility/versioning review, including existing pending proofs. Do not access production data or secrets. Keep local validation isolated. The current deployed Altare revision and Pages are separate from this development tree; no deployment or release approval follows from green cleanup CI.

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
