# Bagno Sprint R5 — proposta di circuito

Stato: **DA_DECIDERE**. Ramo di prova soltanto. Nessun merge, deploy, GitHub Pages o modifica ad Altare.

Base: FASE 4B approvata, `ttr-clean-fase4b` (`afe74df9088fa6ae7071f111e4b83203e625da90`), che parte dalla 4A `d6c3b59`.
Garage Grid R9 è stato scartato dal proprietario e non fa parte di questo ramo.

## Perché

Misure su R4.1 nel motore autorevole del server: 60 Hz, 8 auto CPU, 48 gare a difficoltà Difficile, con le stesse misure per tutti i circuiti.

- **È il circuito con meno sorpassi del gioco.** Fa 0,18 sorpassi netti per auto a giro. Gli altri 11 circuiti stanno fra 0,43 e 2,00 (6 gare ciascuno). Circa l'85% dei cambi di posizione avviene in un solo punto, cioè il bivio della scorciatoia.
- **Due "pieghe" del tracciato.** In due punti il centro pista curva con un raggio più piccolo della mezza larghezza della pista (126 px), quindi il bordo interno si ripiega su se stesso:
  - all'uscita dello spazzolino il raggio è di 73 px e la CPU frena fino al 41% della velocità;
  - al bivio del lavabo il raggio è di 90 px e la CPU frena fino al 53%.
- **Respawn ingiusti all'ingresso della schiuma.** Ci sono stati 11 respawn `bath-route-cut` in 48 gare. Le auto erano già dentro la corsia di schiuma, ma il cancello non le aveva agganciate per uno di due motivi:
  - avevano attraversato il cancello a più di 54 px dall'asse;
  - una spinta in un contatto le aveva portate oltre il cancello.
- **Per la CPU la scorciatoia non conviene.** Dal bivio alla confluenza la CPU Difficile impiega 6,10 s sulla strada principale e 6,35 s sulla scorciatoia (mediane). Questo perché nella schiuma la sua guida è limitata a 258 px/s.
- **I settori sono in ordine sbagliato.** `Soap Slalom` cominciava dopo `Toothbrush Bridge`.

## Modifiche

| Zona | R4.1 | R5 |
|---|---|---|
| Dopo lo spazzolino | Ancore (3130,870), (3220,1120), (3110,1340) | (3215,785), (3290,870), (3315,1010), (3300,1160), (3230,1300), (3090,1370). L'atterraggio è in asse con lo spazzolino, poi un curvone e una curva a 90° con frenata. |
| Bivio del lavabo | (2600,1420), (2420,1450), (2300,1800) | (2620,1418), (2445,1442), (2350,1580), (2300,1800); `entry=phaseAt(2445,1442)`. Il raggio minimo passa da 90 a 136 px. |
| Anello dello scarico | (2110,1990), (1840,2070), (1530,1970) | (2120,2030), (1840,2120), (1520,2010). Il ramo principale è 90 px più lungo e resta dentro il bordo bianco del lavabo. |
| Scorciatoia | Ancore a y 1300 / 1220 / 1230 / 1410 | A y 1305 / 1240 / 1250 / 1420. La lunghezza passa da 1344 a 1321 px, con il centro a 70-75 px dall'acqua. |
| Flacone viola | (3410,1010) | (3520,1300), fuori dalla nuova curva |
| Cotone | Sulle vecchie ancore | Lato esterno a (3315,1010), lato interno a (3230,1300); quello a (2850,1430) non cambia. |
| Settori | `Soap Slalom` in (2130,470) | In (1890,305). `Cotton Chaos` e `Drain Ring` seguono le nuove ancore. |
| Regole: ingresso nella schiuma | Vale solo un attraversamento netto del cancello | Vale anche un'auto già dentro il primo tratto della corsia, alle seguenti condizioni: `t` fra 0,10 e 0,24, direzione in avanti (cos > 0,55), velocità oltre 40 px/s, fuori dall'acqua, fase stabile entro 0,043 dal bivio. Chi entra a metà corsia resta un taglio, come prima. |
| Guida CPU, solo Facile e Media | — | Sulla rampa dello spazzolino (u da -0,03 a 0,12), se l'auto è lontana dall'asse (oltre 34 px) o storta (oltre 0,55 rad), va a 62 px/s finché non si allinea. |

Cose che non cambiano:
- lo spazzolino: punti P e Q, profilo, altezza e coste;
- la larghezza della pista (`laneHalf` 126) e il mondo 3600×2500;
- la grafica `17a`, che disegna tutto dalla geometria;
- gli asset;
- le fasi delle casse oggetto, la pozzanghera, la spugna, l'asciugamano, le saponette e lo specchio;
- `legacy-online` e il worker delle patenti, che non usa Bagno;
- i 60 Hz e il protocollo.

## Risultati

Motore del server, 8 auto CPU per gara.

| Misura | R4.1 | R5 |
|---|---:|---:|
| Sorpassi netti per auto a giro, Difficile | 0,18 [0,14–0,22] su 48 gare | 0,28 [0,24–0,31] su 96 gare |
| Sorpassi netti per auto a giro, Media | 0,23 | 0,28 |
| Contatti tra auto a giro, Difficile | 0,30 | 0,52 |
| Respawn per gara, Difficile | 0,29 (14 su 48) | 0,02 (1 su 48) |
| Respawn per gara, Media | 0,08 (4 su 48) | 0,10 (5 su 48); 0 su 48 in una seconda serie con la stessa logica |
| Velocità minima sul giro, Difficile | 41% | 52% |
| Tempo sotto il 60% della velocità, Difficile | 15,3% | 11,6% |
| Giro lanciato medio, Difficile / Media / Facile | 26,47 / 28,77 / 28,54 s | 26,63 / 28,80 / 29,02 s |
| Dal bivio alla confluenza, CPU Difficile (principale / scorciatoia) | 6,10 / 6,35 s | 6,35 / 6,40 s |
| Dal bivio alla confluenza, CPU Media (principale / scorciatoia) | 6,85 / 7,00 s | 7,10 / 7,00 s |
| Lunghezza del centro pista | 7570 px | 7817 px |
| Raggio minimo del centro pista | 73 px | 136 px |

Gli intervalli fra parentesi quadre sono intervalli di confidenza al 95%, calcolati con un bootstrap sulle gare.

## File

| File | Consumatori |
|---|---|
| `src/shared/tracks/engine+main+r22d/17-bagno-sprint-track.js` | Motore del server, client principale, client R22D |
| `src/shared/core/engine+main+r22d/17b-bagno-sprint-rules.js` | Motore del server, client principale, client R22D |
| `src/server/race/engine/manifest.json` | Hash dei due moduli caricati dal motore |
| `src/client/main/public/r33-offline-manifest.json` | Due voci, byte totali e nuovo id di build |
| `src/client/main/public/sw-r33.js` | Nuovo id di build: le copie offline vengono riscaricate |
| `src/server/race/verify-circuits.cjs` | Il test "outlet" ricava la fase dalla geometria; due nuovi test sull'ingresso nella schiuma |
| `docs/BAGNO-SPRINT-R5.md` | Questo documento |

Restano volutamente invariati:
- gli hash del manifest runtime corrente in `config/runtime-map.json`, come richiede `DEVELOPMENT.md` (punto 5), per cui `node scripts/build.cjs --baseline` fallisce sui file cambiati: è atteso;
- `r39-engine-integrity.json`, che è già disallineato su 56 dei 139 file in FIX19.

## Compatibilità: da decidere prima di qualsiasi rilascio

1. **Rilascio coordinato.** Client e server devono avere la stessa geometria. Le copie offline R33 vengono riscaricate grazie al nuovo id di build.
2. **Record e fantasmi.** Record, fantasmi e replay di Bagno Sprint registrati con R4.1 non sono riproducibili su R5. Bisogna versionare o azzerare la classifica del circuito e rigenerare il fantasma certificato `bagno-sprint|scatto` (R41).
3. **Prove in sospeso.** Le prove carriera certificate ancora in sospeso su Bagno vanno chiuse prima del rilascio, oppure va tenuto il motore R4.1 per verificarle.
4. **Qualificazione beta.** La soglia è 115 s con titan. Il tempo di gara della CPU cambia meno dello 0,5%, quindi la soglia resta coerente; va comunque rimisurata con la procedura C4.
5. **Prove a mano.** Seguire `MANUAL-TESTS.md` su iPhone e Samsung e controllare:
   - la guida sullo spazzolino e l'atterraggio;
   - l'entrata nella schiuma anche passando sopra il cordolo;
   - la caduta in acqua;
   - il salto dell'asciugamano;
   - una gara online.

## Adattamento alla FASE 4B

La 4B ha aggiunto la barriera sulle righe oltre 160 caratteri (`npm run check:lines`). La versione su base 4A ne aggiungeva tre:
i due test nuovi in `verify-circuits.cjs` e la condizione `laneEntry` nelle regole. Ora sono spezzate su più righe,
con gli stessi identici token, quindi il comportamento non cambia. Di conseguenza sono stati riallineati l'hash del modulo regole
nel manifest del motore e il manifest offline, con il nuovo id di build `b4e4973b21d7efcb97a0` (anche in `sw-r33.js`).
La 4B non cambia il runtime della 4A, quindi le misure qui sotto, fatte sulla versione su base 4A, restano valide.

## Test eseguiti

Sulla base 4B, con `npm run validate`, che comprende audit, build e `npm test`:

- `npm run audit:sources`: OK.
- `npm run build`: PASS (2110 file).
- `npm test`: 47/47 unitari, 109/109 server gara (76 predefiniti e 33 extra), 1/1 gateway, 3/3 online R45, 2/2 golden, 45/45 cloud.
- Barriera righe: PASS, nessun file con più righe lunghe della baseline.
- `verify-browser19.py` (versione FIX2 della 4B): 190 controlli. `verify-v2-browser.py`: 8. Verdetto `PASS_FOR_MANUAL_REVIEW`.
- `tests/online/clock-invariants.test.cjs`: 4/4.

Sulla versione su base 4A, identica nel comportamento:

- Client R22D: carica Bagno Sprint R5 senza errori (lunghezza 7817 px) e disegna lo stesso mondo del client principale.
- Circa 400 gare simulate nel motore del server, tra R4.1 e R5.
- Un giro registrato nel client principale in Chromium per ciascuna versione.
- I due nuovi test sull'ingresso nella schiuma:
  - il primo fallisce sulle regole R4.1, cioè riproduce il difetto, e passa su R5;
  - il secondo, "a metà corsia non vale", passa su entrambe.

## Limiti

- **Sono misure sulla CPU, non su giocatori umani.** Un giocatore nella schiuma non ha il limite di 258 px/s della CPU, quindi per lui la scorciatoia resta più conveniente.
- **Resta il circuito con meno sorpassi.** Per avvicinarlo agli altri servirebbe allargare lo spazzolino o la schiuma, cambiando il carattere del circuito, oppure una larghezza di pista variabile, che richiede una modifica al motore.
- **Restano rare cadute della CPU Media.** Capitano all'imbocco della rampa quando c'è coda nel 3° giro: 4 su 48 gare nella prova finale.
