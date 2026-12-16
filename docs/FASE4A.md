# FASE 4A — F02: preservare completed nell'outbox ranked

STATO: PASS MISURATO SU GITHUB ACTIONS. Baseline 196/196; candidato 207/207 (203 npm + 4 clock).

Base: `27afaf0c1391a375e2fdf5f3c967846aace27493` (`ttr-clean-fase3b`). Destinazione: `ttr-clean-fase4a-f02`. Nessun merge, deploy o intervento Altare. Unico obiettivo F02.

## Diff e motivazione

Unico file applicativo modificato: `src/server/race/durable-finish.cjs` (runtime `race/durable-finish.cjs`), funzione `payload`. La validazione richiede un booleano se il campo `completed` è presente come proprietà propria; non lo rende obbligatorio per i payload legacy. La proiezione canonica conserva true/false, lascia assente ciò che era assente, mantiene ordine dei campi precedenti e ordinamento per id; continua a scartare gli altri campi. Non deduce completed da clean, rank o abandoned. `settleRanked` resta identico: autorità server, traguardo con tempo finito, assenza di abbandono e assistenza CPU; eliminazione regolare secondo la regola attuale (incluso il void già previsto per assistenza non abbandonata). Il campo è scritto dal server autorevole, non dal client.

Il cloud non richiede una modifica: `host-client.cjs` manda JSON via POST autenticato, `http.cjs` accetta il corpo oggetto, `race-bridge.cjs` verifica il roster e `progression.cjs/settleRace` mantiene le proprietà con spread. `rewards.raceInside` esclude abandoned o completed diverso da true. Tutti questi file sono invariati; nessuna modifica a F01.

Solo l'entry di `race/durable-finish.cjs` in `config/runtime-map.json` aggiorna SHA-256 e bytes. Il workflow aggiunge a questo documento il diff applicativo esatto, gli hash e la verifica integrale dei 2110 file. Nessun aggiornamento golden. I report storici FASE2B restano documenti della baseline, non descrizioni della versione corretta.

## Compatibilità e idempotenza

| Combinazione | Comportamento atteso e verificato dal gate |
|---|---|
| Host nuovo, cloud precedente | Il cloud precedente è byte-identico a quello candidato; accetta completed true/false via HTTP e accredita esclusivamente gli eleggibili. |
| Host precedente, cloud candidato | Il vecchio host scarta completed; il cloud, invariato, accredita solo rating/legacy come prima. Nessun R45 per quel match. |
| File pendente vecchio | La proiezione resta byte-identica in JSON canonico; drain normale, senza inventare completed o riscrivere il file in migrazione. |
| File pendente vecchio, nuova richiesta stesso match con completed esplicito | Conflitto JSON canonico, rifiuto; il pendente originale resta intatto e può essere drenato. Non promuovere a true un vecchio risultato. Anche assente vs false è un conflitto di rappresentazione, pur avendo lo stesso effetto R45. |
| File nuovo, rollback a vecchio host | Il vecchio serializzatore scarta il campo anche durante drain; può consumare il file senza accredito R45. Non è un rollback senza perdita semantica. |
| Duplicato con payload identico | La mappa inflight indicizzata per match riusa la promise se la chiave JSON coincide; l'outbox confronta JSON canonico su disco. Dopo commit, cloud risponde duplicate:true; nessun doppio rating/premio. |
| Duplicato già liquidato con formato diverso | Idempotenza cloud per match id (host_matches.completed e settled.id), non per digest del body; il primo risultato liquidato vince. Nessun accredito retroattivo se la prima consegna era legacy. |

Non c'è firma o HMAC del payload nel percorso ispezionato: HTTP usa Bearer secret del trusted host, che resta invariato; il controllo dei ticket e roster resta invariato. La chiave JSON locale cambia solo quando completed è presente, come previsto; il nome del file, il match id, i TTL e il meccanismo persist/retry/fsync/unlink non cambiano. F01 (settlement e flag in due scritture, retry con scadenza) resta intenzionalmente invariato; i suoi test G7.06/G7.07 devono restare PASS.

## Test

`npm test` baseline 192 = 47 unitari + 105 race + 1 gateway + 3 online + 2 golden + 34 cloud. A parte 4 clock = 196. G10.01 cambia da caratterizzazione del difetto a regressione positiva. Si aggiungono 11 casi cloud, senza modificare gli altri casi; unico accessore test-only della fixture per ottenere l'URL loopback HTTP. Candidato atteso 203 + 4 clock = 207. Test F02.01–F02.11:

1. Campo booleano facoltativo, true/false, formato legacy canonico, input malformato respinto.
2. Percorso reale settleRanked, classifier, outbox, host-client HTTP, bridge, settleRace, rewards: due finisher, anche clean false.
3. Abbandono: no R45, rating invariato come regola.
4. Assistito CPU in race: no R45, rating/legacy secondo regola esistente.
5. Non arrivato e tempo non finito: no R45.
6. Eliminazione regolare: vincitore e perdente accreditati, rating separato.
7. Eliminazione assistita non abbandonata: void, nessuna liquidazione.
8. File legacy persistito: confronto col vecchio serializer in CI, conflitto senza alterazione, drain e duplicato senza backfill.
9. Risposta persa dopo commit: retry reale Ranked.finish, due consegne uguali, nessun doppio accredito.
10. Dieci e diciotto gare: punteggio primo cap 1000, missioni 10/18, 2/4 casse, coalescenza inflight e conflitto.
11. Rollback: nel workflow carica il vero Outbox.create della baseline, fa drain di un nuovo file e verifica la perdita di completed e l'impossibilità di backfill automatico. In npm test senza secondo checkout usa una fixture wire legacy equivalente per il cloud (non emula la persistenza del vecchio host).

I test nuovi usano DB temporanei isolati, account fittizi, orologio fissato, HTTP loopback e funzioni reali di produzione; lo stato finale del motore e i destinatari dei messaggi sono fixture sintetiche. Non sono un collaudo di una gara giocata nel browser. In CI viene sempre impostato F02_BASELINE_RUNTIME al runtime originale per verificare realmente il serializzatore vecchio e il rollback. Nessun dato reale, nessuna migrazione e nessun benchmark richiesto in questa fase. I numeri di missioni/casse valgono nello stesso giorno e settimana UTC con account nuovi; a 10: 2 standard, a 18: 2 standard, 1 rare, 1 elite. Il codice delle soglie è immutato.

## Da decidere prima di qualsiasi rilascio

- Approvazione del diff e dei risultati, separata da un'eventuale autorizzazione al deploy.
- Inventario dei pendenti e dei match non accreditati, finestra di rollout e riconciliazione operativa. Non toccare o svuotare dati reali in questa fase.
- Politica per eventuali compensazioni delle missioni/casse passate: nessuna deduzione da clean o rating, nessun backfill incluso. Valutazione separata e approvazione esplicita.
- Strategia di rollback: arrestare l'ingresso di nuovi match in modo controllato, verificare e drenare con host nuovo le voci con completed prima di tornare al precedente; conservare evidenze/backup e considerare i TTL. Non eseguire qui.
- F01, coerenza dopo scadenza del retry, telemetria di produzione e test Real Play restano attività distinte. Nessuna modifica aggiuntiva autorizzata.

## Risultati

Verificati 2110 percorsi; 2109 file identici per byte/mode/hash; unica differenza autorizzata `race/durable-finish.cjs`. Tutti i test PASS, nessun fallimento, skip, TODO o cancel. Entrambi i golden e il digest degli stati sono invariati. Compatibilità con il vero vecchio outbox verificata in F02.08 e F02.11.

| Gruppo | Prima | Dopo |
|---|---:|---:|
| Unitari | 47/47 | 47/47 |
| Cloud | 34/34 | 45/45 |
| Race | 105/105 | 105/105 |
| Gateway | 1/1 | 1/1 |
| Online R45 | 3/3 | 3/3 |
| Golden | 2/2 | 2/2 |
| Clock (separati) | 4/4 | 4/4 |
| npm test | 192/192 | 203/203 |
| Totale | 196/196 | 207/207 |

### Hash runtime modificato

- Prima: `9dbd8b5635a3476c25017ea617f9ff3ff954ca86c05ec7a9e4af351acc6d13da` (4617 byte)
- Dopo: `9483132a01085cd977012d6c6c18bc6d3e0f85321102503303a82a0e24d1ed35` (4748 byte)

### Golden invariati

- formato1: `70f768a2e6de89790b8c7e77942c356ce0cfc3819e06f12e62dc928f70e9ae08`
- formato2: `8699da6d66a386cf4d9b5f20151ce31ea8e9cdc33bb31f27fa6340755b3c1a69`
- stati: `e2f5bb822d8e997ef1facd1cfb27a198ae1f3fcfa9cff163b948fb57b8839849`

### Diff applicativo effettivo

```diff
diff --git a/src/server/race/durable-finish.cjs b/src/server/race/durable-finish.cjs
index 64d7021..f097a67 100644
--- a/src/server/race/durable-finish.cjs
+++ b/src/server/race/durable-finish.cjs
@@ -2,7 +2,7 @@
 // Persistent result outbox. Async I/O only; server simulation must never await this from a tick.
 const fs=require('node:fs/promises'),path=require('node:path'),{randomUUID}=require('node:crypto');
 const validId=s=>typeof s==='string'&&/^[A-Za-z0-9_-]{1,80}$/.test(s);
-function payload(match,players){if(!validId(match)||!Array.isArray(players)||players.length<2||players.length>8||new Set(players.map(p=>p?.id)).size!==players.length||new Set(players.map(p=>p?.rank)).size!==players.length||players.some(p=>!validId(p?.id)||!Number.isInteger(p.rank)||p.rank<1||p.rank>8||typeof p.abandoned!=='boolean'||typeof p.clean!=='boolean'))throw Error('Invalid result payload');return {match,players:players.map(({id,rank,abandoned,clean})=>({id,rank,abandoned,clean})).sort((a,b)=>a.id.localeCompare(b.id))};}
+function payload(match,players){if(!validId(match)||!Array.isArray(players)||players.length<2||players.length>8||new Set(players.map(p=>p?.id)).size!==players.length||new Set(players.map(p=>p?.rank)).size!==players.length||players.some(p=>!validId(p?.id)||!Number.isInteger(p.rank)||p.rank<1||p.rank>8||typeof p.abandoned!=='boolean'||typeof p.clean!=='boolean'||(Object.hasOwn(p,'completed')&&typeof p.completed!=='boolean')))throw Error('Invalid result payload');return {match,players:players.map(p=>({id:p.id,rank:p.rank,abandoned:p.abandoned,clean:p.clean,...(Object.hasOwn(p,'completed')?{completed:p.completed}:{})})).sort((a,b)=>a.id.localeCompare(b.id))};}
 function create(host,{directory,intervalMs=15000,maxPending=1000}={}){if(!host||typeof host.finish!=='function'||typeof directory!=='string'||!path.isAbsolute(directory))throw Error('Persistent absolute outbox directory required');const inflight=new Map();let closed=false,draining=false;const ready=fs.mkdir(directory,{recursive:true,mode:0o700});
  const filename=m=>path.join(directory,m+'.json');const read=async f=>JSON.parse(await fs.readFile(f,'utf8'));
  async function syncDir(){const d=await fs.open(directory,'r');try{await d.sync();}finally{await d.close();}}
```

STOP FASE 4A. Nessun merge/deploy. In attesa dell’approvazione del proprietario.
