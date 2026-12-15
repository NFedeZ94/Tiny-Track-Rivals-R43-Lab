# FASE 2A — Inventario e piano di pulizia del cloud

**Stato: analisi statica completata; nessun refactoring autorizzato.**

Base immutabile: `09eb26d0ba7ec8cdc5e793adf2e3d542673027aa`, ramo `ttr-clean-fase1`, commit del report FASE1C. Data: 15 dicembre 2026. Nessun accesso a DB reali, nessun deploy, nessun merge, nessuna modifica a src/, assets/, config o workflow. I risultati dei test citati sono quelli già registrati nella repository, non una nuova esecuzione.

## 1. Inventario e raggiungibilità

Il manifest `config/runtime-map.json` contiene 109 destinazioni `cloud/` (4.503.416 byte), delle quali 108 provengono dal sottoalbero cloud e una dal catalogo condiviso. Tutte sono rimaste byte/mode-identiche durante FASE 1. Inventario: foundation 25, ci 30, extension R28 3, R29 19, R30 3, R33 6, R36 2, R37 14, R38 1, R39 3, R41 1, R42 1, Dockerfile 1. Non ci sono directory cloud/r40 o cloud/r34–r35: esistono script storici e moduli corrispondenti altrove.

### 1.1 Percorso effettivo Real Play

```text
start.cjs (gateway + race host)
 ├─ fork cloud-worker.cjs (loopback, porta dinamica)
 │   └─ http.cjs#create
 │       └─ progression.cjs#open → install dei domini → SQLite
 └─ ranked-runtime.cjs → race/host-client.cjs → HTTP interno
     └─ durable-finish.cjs → outbox ranked / career / moderation
```

Il gateway inoltra `/v1/*` e `/cloud/health`, rifiuta `/internal/*` sul lato pubblico, e serve solo `site/`. Il client host effettivo è `race/host-client.cjs`, non l'omonimo file cloud. Secret host effimero, worker separato dalla simulazione. Real Play impone 60 Hz fisica, 20 Hz snapshot, una gara attiva, due stanze, otto posti coda, account registrati, ranked/eventi/ricompense/eliminazione abilitati lato race. Il budget per il worker prove Carriera arriva ogni secondo (validità 5 s); pump ogni 500 ms senza lavoro concorrente.

Legenda: **A** = attivo/caricato nel percorso standard; **C** = caricato ma funzionalità condizionata o ramo non esposto; **O** = operatore/stage, non avviato dal gateway; **S** = copia storica/statico cloud, non servito come client Real Play. Il gateway forza `TTR_GHOST_ALL_PAIRS=0` e `TTR_ENABLE_R39_VALIDATOR=0`; cloud-worker non passa `verifyReplay`. `TTR_R45_TRIAL_SUBMIT` e `TTR_R45_AUTO_EVENTS` sono opt-in ambientali, non impostati a 1 dal profilo base: non dedurre lo stato dell'hosting reale.

### 1.2 Server foundation (25 destinazioni)

Percorsi relativi a `cloud/server-foundation`. Importatori diretti individuati nel grafo di avvio e negli strumenti pertinenti; non un censimento esaustivo di ogni riferimento dinamico/test storico.

| File | Responsabilità | Importatore / utilizzatore | Stato |
|---|---|---|---|
| http.cjs | HTTP, CORS, auth, quote, JSON, route pubbliche/interne, lifecycle | cloud-worker; standalone CLI e test HTTP storici | A |
| progression.cjs | open DB, prepared statement LRU 128, transazioni, account, profilo, backup, settlement, ghost, assemblaggio domini | http, admin, admin-web, harness sintetici | A |
| social.cjs | amici, blocchi, rivali, season, classifiche, flags/eventi | progression.install; bridge/settlement/calendario | A |
| race-bridge.cjs | ticket, admission, match, presenza, inviti, settlement host | progression.install; http route; host race via HTTP | A |
| career-backup.cjs | backup Carriera con validazione e CAS | progression.install; http career/read, career/write, sync/state | A |
| r45-certified-career.cjs | Carriera autorevole del race host, run e revisioni | progression.install; http internal career-start/finish | A |
| r45-career-proofs.cjs | coda prova, deduplica, replay worker, settlement Carriera/trial | progression.install; http; cloud-worker.pump | A/C (trial flag; budget) |
| r45-career-core.js | regole Carriera eseguite via VM | r45-ownership, indirettamente certified/proofs | A |
| r45-ownership.cjs | proprietà auto da stato certificato, fallback starter | progression, certified, proofs, trial-events | A |
| r45-career-proof-policy.cjs | configurazione, prerequisiti, premio da record verificato | proofs | A |
| r45-career-proof-seed.js | seed deterministico per pilota/config | proofs; copia client distinta nel manifest | A |
| r45-license-rules.cjs | validazione tracce e regole licenze storiche | proofs (validTrace), licenses | A: helper; non riattivare licenze |
| r45-licenses.cjs | vecchio sistema licenze, challenge, worker e tabelle | install non richiamato da progression attuale | O/legacy |
| r45-rewards.cjs | missioni, casse, duplicati, wallet, shop, classifica settimanale | progression; calendario; event-admin; catalog test | A |
| r45-reward-catalog.js | catalogo canonico condiviso, ID, tier, season, effetti | rewards, progression, livery | A; fonte src/shared/rewards |
| r45-trial-events.cjs | eventi a tempo, ticket, record verificati, finali, podio/ghost | progression, proofs, calendario, event-admin | A/C; submit condizionato |
| r45-weekly-scheduler.cjs | finalizzazione settimanale, calendario UTC, grace e review | progression; http avvia start | A/C; timer solo AUTO_EVENTS=1 |
| r45-qualification-beta.json | preset soglie qualificazione | scheduler, event-admin | A/C; configurazione, non dati utenti |
| r45-moderation.cjs | segnali review-only, sanzioni manuali, audit | progression, bridge, proofs, CLI | A |
| r45-moderation-cli.cjs | list/show/confirm/revoke | comando operatore, non route | O |
| r45-event-admin.cjs | preset, creazione, finalizzazione manuale eventi/settimane | comando operatore; importa rewards/trial/engine | O |
| admin.cjs | counts/backup VACUUM INTO, status/flags | CLI, admin-web; importa progression | O |
| admin-web.cjs | pannello locale con token, backup/flags/status | avvio manuale; importa admin e progression | O |
| admin-web.html | interfaccia del pannello locale | admin-web legge da disco | O |
| host-client.cjs | adattatore host storico (admit/start/finish) | utilizzabile da host storico; non dal gateway corrente | O/legacy |

### 1.3 Rami storici e client

I file sotto cloud/ e quelli sotto site/ sono destinazioni distinte. `r45-real-play-static.cjs` serve esclusivamente site/. Gli HTML main e lab-r22d caricano copie prodotte da src/client e src/shared, non direttamente cloud/. Per gli asset (16 avatar R29, 12 immagini R37) e CSS vale la stessa distinzione.

| Gruppo / file cloud | Funzione e importatori | Real Play |
|---|---|---|
| extension/js/35-r28-core.js | validazione backup progressione offline, http; copia client 35-r28-core | A |
| extension/js/36-r28-ui.js + css/35-r28.css | UI pilota/extra, HTML main usa copie site | S |
| r29/js/37-r29-core.js | normalize avatar/background/trail, catalogo legacy, weekStart; progression | A |
| r29/js/38-r29-ui.js, css/37-r29.css, 16 SVG | personalizzazione/asset; site main/lab importano copie proprie | S |
| r30/js/39-r30-core.js | regole stagioni, calendario, eventi, reset rating; social, bridge | A |
| r30/js/40-r30-ui.js, css/39-r30.css | UI competizioni; copia main | S |
| r33/js/46-r33-career.js | schema backup v2/v3, snapshot/restore; career-backup, ownership | A |
| r33/js/47-r33-ui.js | UI backup/sync; copia main | S |
| r33/js/48-r33-offline.js, sw-r33.js | service worker opzionale, cache statica con manifest e hash; copie main | S |
| r33/js/49-r33-spectator.js, css/46-r33.css | visuale spettatore, UI; copie main/lab | S |
| r36/js/54-r36-ghost.js | codec ghost; progression, replay-verifier; copia main | A/C: importato, upload legacy disattivo |
| r36/server/replay-verifier.cjs | verifica deterministica transcript tramite factory | verifier storico/test; non instanziato dal worker | O |
| r37/server/livery.cjs | equip/unequip autorizzato e vista inventario | progression.install; catalogo canonico | A |
| r37/js/55-r37-livery.js + 12 asset | rendering livree; copie site main/lab | S |
| r38/server/event-reward.cjs | aggregazione risultati e clean delle leg evento | copia race/event-reward usata dal race server; copia cloud non caricata | S lato cloud; funzione attiva lato race |
| r39/js/56-r39-input.js | schema input registrato | validate.cjs; copia main | O lato cloud |
| r39/js/57-r39-ghost.js | codec replay visivo | progression, validate; copia main | A/C |
| r39/server/validate.cjs | browser verifier opt-in, integrità manifest, timeout | http standalone con flag; CI storica | O |
| r41/js/58-r41-certified.js | allowlist 14 coppie pista-auto ghost legacy | validate, client/stage separati | O lato cloud |
| r42/js/61-r42-ghost-policy.js | policy ghost legacy, stage 240 coppie vs 14 | validate, client/stage separati | O lato cloud |
| ci/ (30 file), Dockerfile.cloud | stage, rebuild, test storici e container standalone | invocazione manuale/CI storica; non importati dal worker | O |

Evidenza manifest: cloud/site R29 core, R33 career, R37 livery e service worker hanno hash differenti; cloud/race host-client differisce (il race client espone anche moderazione e Carriera). R38 event-reward, R28 core, R30 core, R36/R39 codec, R41/R42 policy e seed hanno copie con hash uguali nei target pertinenti. **Non unificare file per somiglianza del nome o perfino per identità odierna:** mantenere compatibilità delle superfici. Il core licenze dichiara starter Lampo, ownership attuale Turbo Van; non correggere questa divergenza in una pulizia. Le API legacy ghosts/* vengono tutte rimosse dalla route map, anche se il verificatore viene fornito; distinto il trial totale R45 e i ghost del podio evento, secondo policy corrente.

## 2. Persistenza e operazioni a rischio

### 2.1 Posizione e confini

Il gateway richiede TTR_R45_ISOLATED=1 e TTR_DATA_DIR esplicita, rifiuta /data e la directory home .ttr-r44-data. Real Play usa percorso assoluto con basename ttr-rc25-test-data (single-slot: ttr-rc25-single-slot-test-data), marker specifico, rifiuto directory preesistente non marcata e link simbolici indicati dal codice. Database: TTR_DATA_DIR/pilots.db; possibili file pilots.db-wal e pilots.db-shm. Il worker riceve TTR_DB_PATH e non deve mai aprire un DB reale nel test. Lo standalone http e gli strumenti admin hanno controlli propri, non ereditano automaticamente tutti quelli del gateway. Nessun percorso reale Altare verificato.

SQLite DatabaseSync (Node 22.16.0), WAL, foreign_keys=ON, busy_timeout=1000; prepared cache; tx BEGIN IMMEDIATE/COMMIT/ROLLBACK. Installazioni nello stesso DB, ordine corrente social → rewards → livery → moderation → bridge → career → certified → trialEvents → proofs → calendar dopo schema base. Non introdurre connessioni parallele o transazioni annidate. close: chiusura calendario, await proofs.close(), DB close. Timer e rate limiter in memoria non sono dati persistenti.

Outbox autorevole fuori da cloud/: TTR_DATA_DIR/outbox (risultati ranked/eventi), sottocartelle career e moderation; JSON persistiti prima dell'invio, rinomina e fsync nel durable-finish, rimozione dopo successo. Non eliminare file pendenti al riavvio, non cambiare chiavi/idempotenza. Il secret host è generato in memoria a ogni avvio del gateway. Backup SQL via admin VACUUM INTO su nuovo file, chmod 0600, integrity_check; non include outbox. Backup del solo .db mediante copia mentre WAL attivo non è procedura affidabile; per giro completo usare shutdown verificato e copia coerente directory (oppure backup SQLite più piano separato di consistenza outbox).

Client: localStorage con namespace main/lab e sessione condivisa in modalità embedded, ttr_r29_cosmetic_v1, ttr_career_medals_v2 e ttr_r33_before_career_restore; backup e restore locali non sono diritto competitivo. Cache API service worker per risorse statiche; non deve contenere sessioni o risposte cloud private. Non modificare chiavi, schema, versioni, namespace o cache policy.

### 2.2 Schema (38 tabelle installate dal percorso standard, conteggio statico)

| Proprietario | Tabelle |
|---|---|
| progression (6) | pilots, sessions, settled, weekly, rewards, ghosts |
| social (6) | friend_links, friend_blocks, recent_rivals, season_scores, season_awards, service_flags |
| rewards (6) | r45_chests, r45_week_scores, r45_week_closed, r45_week_final, r45_mission_days, r45_exchange_wallet |
| livery (1) | equipped_liveries |
| moderation (3) | r45_anomalies, r45_moderation, r45_moderation_audit |
| bridge (5) | race_tickets, host_admissions, host_matches, lobby_presence, friend_invites |
| career backup (1) | career_backups |
| certified (2) | certified_career, certified_career_runs |
| trial events (5) | r45_trial_events, r45_trial_event_results, r45_trial_podium, r45_trial_final, r45_trial_tickets |
| proofs (1) | r45_career_proofs |
| calendar (2) | r45_auto_calendar, r45_auto_review |

Legacy licenses installerebbe r45_licenses e r45_license_runs (2 ulteriori; non create da questo grafo). DB già esistenti possono contenere altre tabelle storiche: non eliminare nulla. Indici unici e ordinamento ranking, PK/FK, CHECK, default e tipi JSON/BLOB fanno parte del contratto. Nessuna migrazione centralizzata osservata nel grafo: CREATE IF NOT EXISTS distribuiti e ALTER condizionali PRAGMA table_info. Rewards aggiunge tier (default standard), draw_tier, season, repeat_reward (default 0), points_awarded (default 0); trial-events aggiunge required_car e qualifying_ms. Proofs all'apertura riporta running→pending. Installazioni possono dunque scrivere anche se chiamate da admin status. Il calendario crea indice su json_extract(config,'$.event') e tabelle review/anchor anche se disabilitato. Non riordinare inizializzazione o normalizzare SQL senza confronto.

### 2.3 Scritture e rischi

| Operazione | Effetto e rischio |
|---|---|
| Register/recover/logout | UUID, hash SHA-256 sessione/recovery, TTL 30 giorni; recovery ruota codice e invalida sessioni, ticket, ammissioni inutilizzate, presenza. Rischio account irrecuperabili o token riutilizzati. |
| Backup/read/write | pilots.save/revision CAS; HTTP accetta solo progression validato R28. career_backups separato, CAS, v2/v3; conflitto non sovrascrive. Rischio perdita progresso o trasferimento illegittimo a certified. |
| Cosmetics/livery/effect | normalizza dati, preserva effects, equip solo se owned reward; nessuna concessione dal client. |
| Ticket/admit/start | ticket 60 s monouso, admission 30 min, start consuma admission, sweep elimina ticket/admission/inviti/presenza scaduti e match >7 giorni; finish accetta match entro 24 h. Rischio consumo doppio, perdita settlement. |
| Settlement ranked/eventi | rating, settled, weekly, social, rewards; idempotenza match. Ranked settleRace ha sua tx e bridge aggiorna completed dopo; verificare crash tra le due operazioni senza cambiare confini. Event settlement completa nella sua tx. |
| Social | block elimina amicizia, remove elimina link, recent_rivals potati a 20, season e flag mutabili. |
| Certified career | start consuma admission e pulisce run incompleti oltre TTL; finish verifica record/config e usa tx per state/revision/result. |
| Proofs | deduplica pilot/id/digest, pending/running/verified/rejected/failed; budget perso → pending; trace cancellata dopo settlement o errore worker; riavvio ripristina running. Verificare retry e assenza di doppio unlock. |
| Trial | record migliora soltanto, ticket consumato, risultati visivi gzip, final/podium; finalize archivia classifica, conserva ghost dei primi qualificati e cancella risultati intermedi. Non ripubblicare ghost legacy né anticipare podio. |
| Reward | open/buy transazionali, duplicati punti, source/requestId idempotenti, saldo non negativo, finishWeek e premi finali; preservare RNG, tier, catalogo, soglie, UTC. |
| Moderazione | retention segnali, review-only, confirm/revoke manuale, audit e revoca ticket/admission; non automatizzare sanzioni. |
| Scheduler/admin | review hold, finestre UTC e grace 15 minuti, finalizzazione irreversibile logicamente, VACUUM backup, flags. Avvio CLI può applicare DDL esistente. |
| Storage/restore | perdita WAL, sostituzione file, copia senza outbox, migrazione non completa, reset volume, rollback con DB incompatibile. Mai fare prove su dati reali. |

## 3. Copertura attuale (numeri verificati, non nuova esecuzione)

Fonte FASE1-results.json/FASE1.md e script alla base.

| Suite obbligatoria | Risultato già registrato | Copertura pertinente |
|---|---:|---|
| CLEAN unitari | 47/47 | 6 reward-catalog; altri test diagnostica/strutture/localizzazione |
| Race storica predefinita | 74/74 | fisica, protocollo, race host |
| Race storica extra | 31/31 | ulteriori controlli race |
| Gateway | 1/1 | HTTP/WS, account e restart |
| R45 online | 3/3 | ruleset, start/snapshot, resume |
| Golden | 2/2 | hash codec/stati |
| Totale npm test | 158/158 | 0 skip/TODO/cancel |
| Browser generale | 188 | UI, Real Play locale/health, controlli integrazione |
| Browser Carriera | 8 | UI e avvio corse; eliminazione sintetica locale |
| FASE1C Real Play | 6/6 | 45 s, 8 racer + 8 coda, sync/state e career/write |
| FASE1C network separato | 24/24 | scenari di rete, non persistenza |

Nessuna misura line/branch coverage. Non sommare questi risultati come se fossero tutti test SQLite.

- Reward-catalog 6: 20 gold, 130 effetti/5 stagioni, ID/quota, visibilità, normalizzazione, 300 roll tabellari (3×100), prezzi/duplicati, settimana UTC e rotazione, API/artwork. Non apre né acquista casse su DB.
- Gateway 1 (fixture isolata non REAL): health race/cloud, protocollo, CORS e WS, /internal non pubblico, register, ticket, profile e persistenza sessione/ID dopo riavvio. Non prova recovery, CAS concorrente o settlement reale.
- R45 online 3: ruleset obbligatorio, partenza/snapshot 2 peer, resume; non prova il cloud per tutti i domini. 105 race e 2 golden: protezione fisica/protocollo, non persistenza cloud.
- Browser 188+8: controlli visivi e funzionali, non equivale a prova certificata replay e restart DB.
- FASE1C: nessun errore/overload rilevato; dettagli numerici network N/D nel report, non certifica ranked settlement o recovery. Non serve rieseguire in 2A.

### Test presenti ma non inclusi in npm test/validate

| Evidenza storica nel runtime | Casi/ambito staticamente individuati | Stato attuale |
|---|---|---|
| verify-rc25-single-slot.cjs | 4 test: isolamento, Real Play same-origin/restart, single-slot, guard | non in test-server.cjs |
| cloud/ci/r42-tests.cjs | 5 test dichiarati: schema/restore, sync plan, 14/240 policy, codec lungo, HTTP/SQLite due dispositivi e conflitto | non eseguito dalla CI clean; aspettative di vecchie versioni da riesaminare |
| r41-cloud-matrix.cjs / r41-ghost-matrix.py | 14 coppie certificate storiche, rifiuto false credenziali/tempi, persistenza | stage storico, vecchie route ghosts/* oggi rimosse |
| r34-ranked-live, r35-events-live, r38-event-live, r39-cloud-live, r40-elimination-live/finish, r41-event-finish/host-matrix, r42-ghost-live | harness end-to-end storico per ranked/eventi/replay/eliminazione | non contati come PASS corrente |
| r36-ghost-playback, r37-livery-render, r38-client, r40-client-browser, r41-locales-browser, r42-career-browser, r43-manual-restore-browser, r43-polish | controlli client/stage | non inclusi salvo controlli analoghi in suite browser attuale |
| verify-r43-stage.sh, run-r42-local.sh, run-r43-local.sh, prepare/rebuild | orchestrazione stage storico, dipendenze/fixture precedenti | non rilanciare indiscriminatamente; alcune referenze sono a file esterni al manifest |

Lacune: nessuna suite cloud autonoma obbligatoria di ciclo vita DB, confronto schema/vecchie migrazioni, crash WAL/outbox, replay worker e retry budget, recovery/revoca, CAS due utenti/dispositivi, ranked/eventi end-to-end con settlement e replay, economia DB e concorrenza, calendar/UTC e moderation audit, restore coerente completo, negative test per ogni route. Assenza di copertura dedicata verificata non significa che nessuna singola asserzione storica la tocchi. Nessuna percentuale coverage inferita.

## 4. Piano proposto — solo previa approvazione

Principio: mantenere entrypoint/export e contratti. Separazione meccanica CommonJS con dipendenze esplicite; non riscrivere SQL, policy, normalizzazione, ordine di chiamata, errori o scheduling. I moduli di dominio già separati (rewards, trial, proofs, certified, social, bridge) restano congelati inizialmente.

| Passo | Azione futura | Rischio | Gate |
|---|---|---|---|
| 2B | Aggiungere esclusivamente test/harness fuori da src, baseline immutabile; censimento require/route e snapshot SQL | Medio: fixture vecchie, falsi positivi | 158/158 + 188/8, nuovi test tutti PASS, nessuna modifica runtime |
| 2C | Estrarre da http.cjs route map pubblica/interna, guard auth/origin, parsing/risposte, rate/pace; conservare create/close e ordine middleware | Alto: route bypass, header/status, quote | diff contratto HTTP/negative test; fake clock e concorrenza |
| 2D | Estrarre da progression.cjs db-context (connection/cache/tx), bootstrap schema base invariato e account/session/profile | Critico: ordine install, DDL, token/CAS | schema esatto e righe pre/post, rollback e restore |
| 2E | Estrarre backup offline, cosmetic/effect, letture classifiche/ghost in moduli; mantenere shape e policy | Alto: dati, auth, legacy reactivation | confronto risposte e DB su fixture, test v2/v3 |
| 2F | Estrarre settlement solo per ultimo se necessario, senza cambiare transazioni; moduli certificazione/ricompense/ranking restano byte-identici salvo autorizzazione distinta | Critico: rating/award doppio, unlock, match parziale | retry e kill/restart outbox, golden state e idempotenza |
| 2G | Audit legacy e duplicati, documentare status; nessuna rimozione automatica | Alto: dipendenze storiche/client | inventario target invariato; approvazione separata per eventuali rimozioni |

Naming indicativo: server-foundation/http/{routes-public,routes-internal,request-guards,rate-limits}.cjs; server-foundation/progression/{db-context,accounts,offline-backup,profile,leaderboards,settlement}.cjs. Non creare in 2A. Non accorpare a forza i domini già autonomi. Ogni fase ramo candidato isolato, nessun merge/deploy. Aggiornamento runtime-map solo nelle future fasi che modificano runtime, con digest e baseline parent; non oggi.

### 4.1 Rete di sicurezza da costruire in 2B

Proposta: 12 gruppi di test (non conteggio di test già implementati). Node 22.16.0, runtime build --baseline, env pulito, loopback/no egress, porta effimera, segreto generato, clock iniettato per core, account sintetici non collegati a profili reali. mkdtemp con basename/marker Real Play, controlli realpath e nessun mount prod; copie A/B indipendenti. Vietato correggere test cambiando policy. Dati grezzi privi di segreti.

1. **Schema:** DB vuoto, elenco sqlite_master (SQL, indici), table_info/FK/index_list, integrity_check e foreign_key_check. Fixture legacy con colonne mancanti costruite dal DDL storico verificato; riapertura due volte; verificare default e assenza perdita righe. Preservare eventuali tabelle legacy.
2. **Account:** register, nickname duplicato/Unicode, sessione valida/scaduta, logout, recover ruota codice e revoca solo credenziali previste; riavvio e isolamento account.
3. **HTTP:** snapshot tutte le route, metodi, status, header/CORS, content-type, limiti 270000, auth, token host costante, /internal pubblico sempre 404, rate/pace, shutdown con richieste in coda. Verificare route ghosts/* assenti.
4. **Backup:** due sessioni stesso account e un secondo pilota, CAS, stale revision, dati malformati e limiti; offline restore v2/v3, nessuna variazione certified/rating/rewards.
5. **Profilo:** cosmetiche, effects preservati, equip/unequip, reward non posseduto negato, ownership da certificato non da salvataggio.
6. **Social:** friend request/accept/remove/block, presence/invite TTL, isolamento, season boundary, ordinamento e paginazione.
7. **Bridge:** ticket monouso, rinnovo/expiry, admission/start/finish, roster errato negato, race/elimination/eventi, stesso risultato due volte e risultato conflittuale; verifica settled/match/rating/weekly/rewards/social.
8. **Certified:** start/finish validi e falsi record, seed/config/track/car/boss/prerequisiti, duplicate finish, stesso stato/revision dopo restart, assenza escalation da backup.
9. **Proof worker:** traccia valida verificata con fixture reale deterministica e traccia alterata rifiutata, dup id/digest, budget negato/revoca, crash running→pending, timeout, shutdown; verificare trace/result e nessuna doppia concessione. Test worker stub solo per error injection, non sostituisce replay vero.
10. **Ricompense:** missioni giornaliere/settimanali, grant unico, open ripetuto e concorrente, wallet debit atomico, buy stesso requestId/replay tier diverso, saldo insufficiente, rollback; fixture RNG controllato senza modificare catalogo.
11. **Trial/calendar/moderazione:** flag off/on, ticket car/tempo, record minore, UTC+grace, pending/failed/review hold, chiusura idempotente, ghost podio soltanto quando previsto, review-only e CLI sanzione/revoca/audit.
12. **Durabilità:** giro completo su cartella dati isolata; stop controllato e kill in laboratorio in punti definiti (prima commit, dopo commit prima risposta, outbox pendente), backup SQLite verificato e snapshot directory coerente a server fermo; ripristino in nuova cartella, riavvio, drain, confronto tabelle, row count e hash logici JSON/BLOB. Rifiutare DB corrotto senza sovrascriverlo. Mai copiare DB aperto ignorando WAL.

### 4.2 Criteri di accettazione per tutte le fasi successive

Confronto A/B: identico clock/semi/fixture e sequenza; normalizzare soltanto UUID/token casuali tramite mapping stabile e timestamp davvero non deterministici, non eliminare campi semantici. Per RNG premi usare fixture controllata nel test, non cambiare algoritmo. Hash schema SQL, PK/FK/indici/default, righe ordinate, byte BLOB, JSON e revisioni; confrontare output HTTP e stato dopo ogni operazione, riapertura e restore. Conservare report per caso. Prestazioni: FASE1C dopo eventuale 2C/2D/2F come gate supplementare (stessa quota, stesso Node, A/B alternato), non sostituto della correttezza dati. Nessuna promozione se fallisce un gate, nessun allentamento di asserzioni e nessun aggiornamento automatico del golden.

## 5. Congelamenti espliciti

- Schema SQLite e migrazioni già esistenti; formato DB/JSON/BLOB/outbox, ID, revisione, TTL, transazioni, recovery/sessioni, backup, chiavi storage e cache.
- Ranking (Elo, stagioni, weekly, tie-break, premi e idempotenza), autenticazione, moderazione e confine trusted host.
- Carriera certificata, starter/ownership, proof policy/seed/worker, catalogo auto, ruleset R45-DRIVING-C6. Backup offline non concede progressi competitivi.
- Ricompense: catalogo, season, ID, probabilità, punti duplicati, costi, missioni, Gold, premi eventi, calendario UTC e review.
- Ghost legacy disattivati; flag trial/auto, finalizzazione e visibilità podio invariati.
- Nessun cambiamento a race, client, assets, deployment, Altare, account reali. Nessun reset DB. Nessuna rimozione file legacy. Nessuna ottimizzazione opportunistica.

## 6. Fonti e limiti

Tutte le fonti puntano al commit fissato, non alla HEAD mobile:

- [Albero base 09eb26d](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa)
- [Manifest runtime](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/blob/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/config/runtime-map.json)
- [Cloud](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/src/server/cloud) e [server-foundation](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/src/server/cloud/server-foundation)
- [Gateway/worker](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/src/runtime-root) e [race host/outbox](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/src/server/race)
- [Script di test](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/scripts), [test](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/tests), [CI storica](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/tree/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/src/server/cloud/ci)
- [FASE1.md](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/blob/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/docs/FASE1.md), [FASE1-results.json](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/blob/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/docs/FASE1-results.json), [FASE1C.md](https://github.com/NFedeZ94/Tiny-Track-Rivals-R43-Lab/blob/09eb26d0ba7ec8cdc5e793adf2e3d542673027aa/docs/FASE1C.md)

Le classificazioni sono statiche del profilo base; nessuna verifica ambiente Altare, nessuna nuova esecuzione, nessuna prova di copertura percentuale. Gli importatori storici dinamici non sono dimostrati esaustivamente. Prima di rimuovere qualsiasi file serve grafo completo del runtime materializzato e verifica sui profili opt-in. Il commit del documento è stato rifiutato dal connettore GitHub (HTTP 403); il presente file è consegnato per aggiunta manuale esclusivamente in docs/FASE2A.md sul ramo indicato.

**STOP FASE 2A.** Approvare il piano prima di iniziare 2B; nessuna implementazione in questo documento.
