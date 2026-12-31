# R48 — online: tutte le gare in 3D e molte gare insieme

Base unica: `dot-rc35-r47-modellini-qa` (`a2f194e574219f7d67686c3d2d0097d1f68eed6d`), che contiene R46. Versione: `R45-RC35-POST-COLLAUDO-R48-ONLINE-QA`.
Restano identici: circuiti, modelli, fisica, statistiche, CPU, 60 passi al secondo, 30 fotogrammi di rete, protocollo, account, premi, Carriera, prove in attesa, database.
Non serve nessuna variabile nuova su Altare e non va tolta nessuna di quelle che ci sono. In particolare deve restare `TTR_R18_PRIVATE_RELEASE=1`: senza, stanze private e gare pubbliche tornano tutte alla pagina di prima.

## 1. Tutte le modalità pubbliche sono la gara di oggi

In R47 solo le stanze private usavano le piste, le auto e le regole di oggi. In pubblico gran parte dei circuiti partiva ancora con il motore 2D.

| Modalità | R47 | R48 |
|---|---|---|
| Gara veloce ed eliminazione pubbliche | 3D su 4 circuiti, 2D su 8 | 3D su 12 |
| Classificata, eliminazione classificata | 3D su 3 | 3D su 12 |
| Evento ospiti | 3D su 3 | 3D su 12 |
| Evento premi | sempre 2D | 3D su 12 |
| Stanze private | 3D su 12 | invariate |

- Stessa pagina delle stanze private (`extra-lab.html`), stesso motore del server, stesse regole: una prova confronta il messaggio di partenza pubblico e privato su tutti i circuiti, in gara e in eliminazione.
- In pubblico si corre solo con le auto possedute: il prestito delle venti auto resta nelle stanze private. Negli eventi «tutti con la stessa auto» quell'auto è prestata a tutti, altrimenti correrebbe solo chi la possiede.
- Un telefono senza WebGL2 apre ancora la pagina di prima e trova altri giocatori con la stessa pagina. Pagina di prima e pagina di oggi non finiscono mai nella stessa sala.

## 2. Una gara, un filo del processore

Prima tutte le gare giravano nello stesso filo che parla con i telefoni, e il limite era una gara alla volta. Costruire una gara nuova (0,7–3,6 s) fermava tutte le altre.

- Ogni gara gira in un filo suo (`race/race-thread.cjs`, gestiti da `race/service/race-threads.cjs`). Il filo principale passa solo comandi e fotogrammi già pronti (`race/r48-snapshot-encoder.cjs`): i byte sono gli stessi di prima, confrontati uno per uno.
- Una gara nuova parte solo se c'è posto davvero (`race/r48-capacity.cjs`): processore sotto l'80% (55% se il core è uno solo), memoria sotto l'80%, hosting che non sta frenando, una costruzione alla volta su due core. Una gara appena ammessa conta già per quello che costerà. Altrimenti la sala aspetta nella coda che c'era già.
- Tetto: 12 gare, 24 sale, 40 posti in coda (prima 1 gara, 2 sale, 8 posti).
- Un filo che si rompe chiude solo la sua gara, un guasto in una sala chiude solo quella sala. Se l'hosting non lasciasse vivere i fili, il server torna da solo a una gara alla volta e riprova dopo dieci minuti.
- Il motore sul server fa meno lavoro in 17 passaggi (`race/r48-engine-patch.cjs`). Le gare restano identiche passo per passo, con gli stessi dadi, sui 12 circuiti.

## 3. Giocare con sconosciuti

Valgono solo in pubblico; tra amici non cambia nulla.

- Un telefono che non finisce di caricare non blocca più gli altri per due minuti fino alla chiusura della sala: dopo 45 secondi la gara parte senza di lui e la sua auto la guida il computer.
- Un pilota che non tocca i comandi per 60 secondi durante la gara esce e la sua auto passa al computer. Prima, se al traguardo non arrivava nessun altro pilota vero, un telefono appoggiato poteva tenere aperta la gara fino a 15 minuti. Non vale per gli eventi, dove uscire annulla l'evento per tutti. In classificata conta come abbandono.
- Gara veloce ed eliminazione: se nessuno aspetta in una sala con il numero di vetture scelto, si entra in una sala da 4, 6 o 8 dove qualcuno sta già aspettando. Il duello a 2 resta un duello.

## 4. Misure

Prove sintetiche in locale, due core in tutto divisi fra il server e i telefoni finti. Non sono misure di Altare.

| Scenario | R47 | R48 |
|---|---|---|
| 4 gare da 2 persone e 6 auto del computer, server su un core | 86% di un core, una sala chiusa per sovraccarico | 81%, nessuna chiusura |
| 8 gare da 8 persone | il server non regge | 92% di un core, fotogrammi ogni 33 ms, P99 54 ms |
| 12 gare da 8 persone (96 telefoni finti) | non provato | 114–130% di un core su due, 60 passi al secondo, P99 57 ms, massimo 81 ms |
| 12 gare da 2 persone e 6 auto del computer | non provato | 136%, 60 passi al secondo, P99 57 ms |
| 3 gare in corso mentre ne partono altre 3: fermo più lungo | **1.411 ms** | **66 ms** |
| 8 sale su un solo core | sovraccarico | ne partono 5, le altre 3 aspettano in coda |

Memoria: circa 130 MB per gara, 1,5 GB con dodici. Tra una gara e l'altra ogni filo fa pulizia e dopo 16 gare si rinnova. Traffico: 27–30 KB al secondo per telefono in una gara da 8, come prima.
Sulle gare vere del 25/12 il processore di Altare spendeva 45–93 ms al secondo per gara, meno della macchina di queste prove.

## 5. Freni, se servissero (tutti facoltativi)

| Variabile | Effetto |
|---|---|
| `TTR_RACE_THREADS=0` | una gara alla volta, con i limiti di R47 |
| `TTR_ONLINE_RACES=6` (da 1 a 24) | cambia il tetto delle gare insieme |
| `TTR_PUBLIC_3D=0` | il pubblico torna alla pagina di prima |

`TTR_MAX_ACTIVE_RACES`, `TTR_MAX_ROOMS`, `TTR_MAX_QUEUE` e `TTR_RC35_MULTI_ROOM` possono restare: con i fili non contano più, e il server lo scrive nel registro. Ritorno indietro completo: ramo `dot-rc35-r47-modellini-qa`.

`/health` ora dice anche `publicSceneRevision`, `limits.raceThreads`, `raceThreads` (fili vivi, gare aperte, guasti) e `hostMetrics.heldBackMsPerSec`.

## 6. Collaudo

- Suite intera: 225 file, 1.339 prove passate, 3 saltate come prima, 3 da rifare perché l'elenco della copia offline non era ancora aggiornato; aggiornato l'elenco, passano. Dopo gli ultimi ritocchi al server, di nuovo i 50 file che lo riguardano: 306 prove su 306. Una di queste misura i millisecondi e, con due prove in parallelo sulla stessa macchina, era uscita dal limite; da sola passa tre volte su tre.
- Prove nuove: `verify-online-r48-engine.cjs` (13), `-threads.cjs` (3), `-public.cjs` (8), `-life.cjs` (6), `-start.cjs` (4). Coprono i 12 circuiti in gara ed eliminazione, classificate, tutti gli eventi del calendario, una classificata intera con la rete tagliata due volte, seconda gara nella stessa sala, telefono lento, pilota fermo, server pieno, filo che muore, sala che si guasta, variabili di avvio.
- Quattro prove vecchie aggiornate perché la regola è cambiata: tre si aspettavano che la pagina di oggi fosse rifiutata in pubblico, una i limiti di una gara alla volta (che ora prova con `TTR_RACE_THREADS=0`).
- Stanze private, stesso seme in R47 e in R48: stessa gara passo per passo su 12 circuiti, in gara e in eliminazione.
- Due pagine vere nel browser, con account e server interi: le sei modalità pubbliche partono in 3D senza errori di pagina; una gara pubblica guidata sulla Terrazza; una privata in Lavanderia con la rete tagliata per 4 secondi.
- Copia offline: 1.032 file, 161,1 MB; cambiano solo `index.html` e `js/62-r44-online-shell.js`. Le prove di Carriera in attesa restano valide: la versione precedente del file cambiato è in `race/replay-r46`, nessun elenco storico è stato riscritto.

## 7. Limiti dichiarati

- Nessuna prova su un iPhone o un Samsung veri, nessuna su Altare, nessun carico sul server pubblico. Quante gare regga Altare si saprà solo usandolo: il tetto di 12 è un massimo, non una promessa.
- Ogni telefono riceve circa 30 KB al secondo in una gara da 8. Se il piano gratuito di Altare ha un limite di traffico, conta quello.
- Una gara finisce quando arrivano tutti i piloti veri, o 26 secondi dopo il primo di loro (40 dalla R50, con il conto alla rovescia). Se non ne arriva nessuno, il tetto è 15 minuti.
- Per partire in pubblico servono due piloti veri pronti, come prima.
- I messaggi del server («Caricamento troppo lungo…», «Sei rimasto fermo troppo a lungo…») sono solo in italiano, come tutti gli altri suoi messaggi.

## 8. Da provare su Altare con i telefoni

1. Gara veloce pubblica con due telefoni: 3D, tre giri, risultati, ritorno in sala e seconda gara.
2. Due gare insieme (quattro telefoni, o due telefoni e due computer): nessuno scatto quando parte la seconda.
3. Eliminazione pubblica e classificata: 3D, punti e classifica aggiornati alla fine.
4. Rete spenta 5 secondi durante una gara pubblica: l'auto la guida il computer, poi si riprende.
