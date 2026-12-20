# RETE-R1 — latenza e fluidità online

Stato: **DA_DECIDERE**. Ramo di prova soltanto. Nessun merge, deploy, GitHub Pages o modifica ad Altare.

Base: FASE 4B approvata, `ttr-clean-fase4b` (`afe74df9088fa6ae7071f111e4b83203e625da90`), che parte dalla 4A `d6c3b59`.
Indipendente da Bagno Sprint R5: tocca altri file. Garage Grid R9 è stato scartato dal proprietario.

È il seguito di FASE 3B, che aveva misurato il client senza cambiarlo e lasciato aperta l'ipotesi del blocco a +100 ms. Questa proposta cambia il ritmo di invio del server e due parametri del client. Il protocollo (messaggi, codifica binaria, delta, input, ack) resta lo stesso.

## Come è stato misurato

Laboratorio nel browser, assente in FASE 3B.

- **Gateway** reale (`start.cjs`) in modalità RC25, dati isolati in una cartella temporanea.
- **Proxy TCP** davanti al gateway che agisce solo sul WebSocket `/ws-r16`. Introduce:
  - ritardo per direzione;
  - jitter;
  - blocchi TCP a calendario fisso: un pacchetto perso trattiene tutti quelli dietro, come una ritrasmissione. Seme fisso, quindi a parità di seme le varianti subiscono gli stessi blocchi negli stessi istanti.
- **Client vero** `lab-r22d` in Chromium headless, 926×428, con:
  - account sintetico e sala privata a 8 posti;
  - l'auto del giocatore guidata da un autopilota che usa i tasti freccia;
  - un rivale umano sintetico su WebSocket che guida dagli snapshot, quindi con la stessa latenza;
  - 6 CPU del server.
- **Gara**: Garage Grid, 50 s di misura per corsa.
- **Misure del client**, dal rapporto `onlineReport()`: buffer, ritardo di presentazione, ack, hold, underrun, correzioni.
- **Misure per fotogramma**:
  - velocità visibile sullo schermo rispetto a quella reale dell'auto;
  - risposta dello sterzo, cioè il tempo tra il cambio di tasto e la variazione visibile dell'imbardata.

| Profilo | RTT | Jitter per direzione | Blocchi TCP |
|---|---:|---:|---|
| rete locale | 0 | 0 | nessuno |
| Wi-Fi | 30 ms | ±3 ms | nessuno |
| 4G instabile | 60 ms | ±12 ms | uno ogni 2 s per direzione, 220 ms |
| 4G pessimo | 110 ms | ±30 ms | 1,5 al secondo per direzione, 320 ms |

Limite del laboratorio: Chromium gira su 2 CPU condivise con il server. Ogni tanto un fotogramma arriva in ritardo e fa scattare tutte le auto insieme. Su Wi-Fi questo pesa sugli "scatti" più della rete. Per questo i confronti su Wi-Fi usano i tempi, mentre gli scatti contano solo sui profili con blocchi.

## Cosa non va oggi

- **Il server avanza a colpi di 10 ms** (`setInterval(roomPump, 10)`), non a ogni passo di fisica. Ne segue che:
  - gli snapshot partono ogni 40-60 ms invece che ogni 50 (massimo osservato 59-66 ms);
  - il client misura più jitter e tiene un buffer più grande.
- **Snapshot a 20 Hz con buffer minimo di 95 ms.** Su Wi-Fi le auto avversarie si vedono circa 92 ms nel passato (P95) e l'ack di un comando arriva in 81 ms (P95).
- **Sul 4G instabile i blocchi TCP svuotano il buffer.**
  - Le auto avversarie si estrapolano al massimo 100 ms oltre l'ultimo snapshot e poi si fermano: 9 arresti collettivi al minuto.
  - L'auto del giocatore non può essere prevista oltre 100 ms dall'ultimo dato del server, quindi si ferma anche lei: 87 fotogrammi di previsione trattenuta in 50 s.

## Modifiche

| File | Modifica |
|---|---|
| `src/server/race/server.js` | 1) Il ciclo stanze si sveglia sul confine del tick a 60 Hz (setTimeout ri-ancorato, niente raffiche dopo un ritardo). `createRoomPump` scarta già i passaggi sovrapposti; il ciclo regolato RC24 resta un'opzione di laboratorio. 2) Snapshot a 30 Hz di default, uno ogni 2 tick; 15 e 20 restano possibili. |
| `src/runtime-root/start.cjs` | La modalità RC25 impone `TTR_LAB_SNAPSHOT_HZ=30` invece di 20. Gli altri valori imposti restano uguali. |
| `src/client/r22d/online/21-online-netcode.js` | 1) Il buffer segue la distanza tra snapshot misurata (mediana dei salti di tick): a 20 Hz resta identico a oggi (85/95 ms), a 30 Hz diventa 68/78 ms. Un client nuovo con un server vecchio si comporta quindi come oggi. 2) Finestre (lateness, gap, offset), deriva dell'offset, salita e discesa del buffer sono scalate sulla distanza tra snapshot, così durano lo stesso tempo in secondi a qualsiasi frequenza. A 20 Hz ogni valore resta quello storico. 3) Le auto avversarie in guida normale si estrapolano fino a 180 ms (prima 100). Salti, ponti, cadute e trasferimenti restano a 35 ms; l'auto del giocatore non cambia. 4) `followPlayback` riceve anche `latest`, quindi la regola di recupero (riserva di almeno 90 ms) resta identica con un limite più alto. |
| `src/client/r22d/core/06-game-legacy/02-online-network.jsfrag` | Per le auto avversarie, sia `Net.pose` sia l'orologio di ogni singola auto (`followPlayback`) usano il limite `Net.REMOTE_EXTRA_MS` (180 ms) invece di 100. |
| `tests/verify-browser19.py`, `src/runtime-root/verify-rc25-single-slot.cjs`, `scripts/online-aa.cjs` | Il controllo di `/health` attende `snapshotHz` 30 invece di 20. |
| `tests/online/clock-invariants.test.cjs` | L'orizzonte remoto passa a 180 ms, quello locale resta 100. Tre casi nuovi: buffer 95 ms a 20 Hz e 78 ms a 30 Hz; estrapolazione 180 ms per le auto avversarie e 100 per quella locale; orologio per singola auto fino a +180 ms con la regola di recupero storica. |
| `src/runtime-root/README-R45-RC25-REAL-PLAY-LAB.txt` | Preflight con `snapshotHz=30`. |
| `docs/RETE-R1.md` | Questo documento. |

Restano invariati:
- fisica a 60 Hz, regole, formato di messaggi, input e snapshot binari, delta, keyframe (uno al secondo);
- manifest del motore, manifest offline (i file `lab-r22d` non sono nella cache offline), worker delle patenti, `legacy-online` e la copia del netcode del client principale, che le gare online non usano.

Gli hash del manifest runtime corrente in `config/runtime-map.json` restano volutamente invariati, come richiede `DEVELOPMENT.md` (punto 5), quindi `build --baseline` fallisce sui file cambiati: è atteso.

## Risultati

Quando c'è più di una corsa, il valore è la media; fra quadre c'è l'intervallo.

Tutte le cifre di RETE-R1 vengono dalla build reale di questo ramo, senza modifiche di laboratorio.

### Wi-Fi (2 corse per versione)

| Misura | Oggi | RETE-R1 |
|---|---:|---:|
| Auto avversarie nel passato, P95 | 91,8 ms | 76,7 ms |
| Buffer del client | 96,5 ms | 83,6 ms |
| Ack di un comando, P95 | 81,1 ms | 65,9 ms |
| Risposta visibile dello sterzo, P90 | 67,1 ms | 58,2 ms |
| Correzione massima dell'auto del giocatore | 5,8 px | 3,1 px |
| Distanza massima tra snapshot inviati dal server (ideale: 50 ms oggi, 33 con R1) | 59–69 ms | 45–59 ms |
| Buffer vuoto e auto trattenute | 0 | 0 |

Gli scatti visivi su Wi-Fi restano nel rumore del computer di prova: 15-18 fotogrammi oltre 25 ms per corsa in entrambe le versioni. Non vanno letti come differenza.

### 4G instabile (6 semi appaiati, stessi blocchi negli stessi istanti)

| Misura | Oggi | RETE-R1 |
|---|---:|---:|
| Blocchi TCP subiti per corsa | 53 | 53 |
| Auto avversarie nel passato, P95 | 283 ms | 259 ms |
| Ack di un comando, P95 | 146 ms | 113 ms |
| Risposta visibile dello sterzo, P90 | 134 ms | 129 ms |
| Fotogrammi con l'orologio delle avversarie fermo | 31 | 6 |
| Avversarie quasi immobili (meno di 0,2 volte la loro velocità), fotogrammi-auto al minuto | 674 | 340 |
| Avversarie rallentate (meno di 0,55 volte), fotogrammi-auto al minuto | 819 | 533 |
| Avversarie che recuperano di scatto (più di 1,45 volte), fotogrammi-auto al minuto | 748 | 922 |
| Di cui recuperi forti (più di 2,5 volte) | 73 | 147 |
| Auto del giocatore: previsione trattenuta, fotogrammi | 73 | 80 |
| Auto del giocatore: correzione P95 / massima | 54 / 97 px | 55 / 96 px |

Lettura onesta del 4G instabile:
- le avversarie si fermano di colpo la metà delle volte;
- recuperano più spesso con una breve accelerazione, che resta di circa 1,7 volte la loro velocità (mediana);
- comandi e immagini arrivano 25-35 ms prima;
- l'auto del giocatore resta com'è oggi: si trattiene ancora nei blocchi lunghi, ed è il lavoro della Fase 2.

### Varianti scartate o da non usare da sole

- **Solo ciclo allineato al tick (20 Hz):** su Wi-Fi le auto avversarie arrivano 6 ms prima e l'ack 6 ms prima. È utile ma piccolo.
- **30 Hz senza estrapolazione più lunga:** sul 4G instabile le auto avversarie si fermano tutte insieme molto più spesso (da 9 a 24 volte al minuto), perché il buffer più piccolo si svuota a ogni blocco. Va quindi usato solo insieme all'estrapolazione a 180 ms.
- **Prime versioni del client a 30 Hz:**
  - la prima estendeva a 180 ms solo l'orologio condiviso: quello di ogni singola auto restava a +100 ms, quindi le avversarie si fermavano lo stesso;
  - la seconda lasciava le finestre in numero di snapshot: a 30 Hz il buffer dimenticava i blocchi in 1,3 s invece di 2 e si svuotava di più.
  Le due correzioni sono nella versione finale.
- **Previsione locale più lunga** (limite adattivo fino a 200 ms secondo RTT e jitter): meno auto trattenuta, ma correzioni più grandi e più "salti". Non è inclusa: richiede comandi marcati con il tick (vedi Fase 2).
- **4G pessimo:** nessuna regolazione del client lo rende giocabile con TCP. In laboratorio l'auto del giocatore scatta nel 38-47% dei fotogrammi con qualunque variante. Serve un trasporto diverso (Fase 2, punto 2).

## Capacità del server

In laboratorio non c'è una misura affidabile della CPU: Chromium gira sulla stessa macchina. Il processo di gara ha usato:
- con 20 Hz, 94-115 ms di CPU al secondo;
- con il ciclo a tick e 30 Hz, da 86 a 204 ms/s, secondo il carico del momento.

Stima per componenti, con 2 umani e 6 CPU:
- costruzione di uno snapshot: 0,8-1,2 ms, cioè circa +10 ms/s a 30 Hz;
- distribuzione: 0,15-0,3 ms per peer e per snapshot, quindi con 8 umani circa +15-25 ms/s;
- il ciclo a tick fa 60 risvegli al secondo invece di 100.

Prima di qualsiasi rilascio va rifatto il test di carico a 8 peer (`load-r45-c9.cjs`), perché la quota CPU di Altare è condivisa.

Banda per giocatore: uno snapshot binario pesa 1,2-1,5 KB. Si passa quindi da circa 25 a circa 40 KB/s, cioè circa 0,3 Mbit/s.

## Compatibilità e rilascio

1. **Ordine indifferente tra client e server.**
   - Client nuovo con server a 20 Hz: identico a oggi.
   - Client vecchio, anche in cache, con server a 30 Hz: funziona. Riceve snapshot più fitti e mantiene il buffer di oggi.
2. **Un solo rilascio Altare** (server e `lab-r22d` insieme), dopo il test di carico. Poi prove a mano su iPhone e Samsung, in Wi-Fi e in 4G, con 2/4/8 giocatori reali.
3. **Il contratto di rete cambia nel ritmo, non nel formato:** da 20 a 30 snapshot al secondo. Va approvato esplicitamente, come chiede `AGENTS.md`.

## Fase 2 (non inclusa)

1. **Comandi marcati con il tick e buffer degli input sul server**, con finestra limitata per l'anti-cheat. L'auto del giocatore potrebbe così essere prevista fino al presente senza correzioni anche su 4G. È la soluzione strutturale al blocco a +100 ms.
2. **Trasporto senza blocchi TCP.** WebTransport con datagrammi è disponibile su Safari dalla 26.4 (marzo 2026) e oggi su tutti i browser principali. Servono però un server HTTP/3 (Node non lo ha di serie) e un hosting che accetti UDP: va verificato su Altare, e probabilmente non è gratuito. WebRTC DataChannel è l'alternativa compatibile con iPhone più vecchi, ma più complessa.

## Adattamento alla FASE 4B

- **Barriera righe.** La versione su base 4A aggiungeva una riga oltre 160 caratteri nel netcode (la finestra degli offset).
  Ora è spezzata in due righe con gli stessi token: il comportamento non cambia.
- **Test browser FIX2.** La modifica di RETE-R1 a `tests/verify-browser19.py` resta una sola: il controllo di `/health`
  attende `snapshotHz` 30. Si è unita da sola alla versione FIX2 della 4B, in cui i 7 rivali di prova sterzano a sinistra al via
  e la predizione viene verificata in due momenti della stessa gara.
- **CI.** Nella 4B `clean-ci.yml` esegue anche i test del clock: su questo ramo sono 7.
- La 4B non cambia il runtime della 4A, quindi le misure del laboratorio di rete, fatte sulla versione su base 4A, restano valide.

## Test eseguiti

Sulla base 4B, con `npm run validate`, che comprende audit, build e `npm test`:

- `npm run audit:sources`: OK.
- `npm run build`: PASS (2110 file).
- Barriera righe: PASS.
- `verify-browser19.py` (versione FIX2): 190 controlli, compresa la gara online privata reale a 30 Hz con otto partecipanti.
  Nella prova FIX2 il client riceve 48 snapshot in 1,61 s tra i due momenti, cioè circa 30 al secondo.
  Nella stessa prova a 20 Hz, sul ramo Bagno R5, ne riceve 23 in 1,14 s, cioè circa 20 al secondo.
  `verify-v2-browser.py`: 8 controlli. Verdetto `PASS_FOR_MANUAL_REVIEW`.
- `tests/online/clock-invariants.test.cjs`: 7/7. Lo stesso file sul runtime della 4B dà 4/7: falliscono i 3 casi nuovi, come previsto.
- `npm test`:
  - 47/47 unitari;
  - 105/105 server gara (74 predefiniti e 31 extra);
  - 1/1 gateway;
  - 3/3 online R45;
  - 2/2 golden;
  - 45/45 cloud.

Sulla versione su base 4A, prima della 4B:

- `npm test` con gli stessi risultati.
- `npm run validate` con il test browser originale: `verify-browser19.py` 188 controlli, tra cui una gara online privata reale a 30 Hz, e `verify-v2-browser.py` 8 controlli. Verdetto `PASS_FOR_MANUAL_REVIEW`.
- Laboratorio di rete:
  - 4 profili;
  - 50 s di gara misurata per corsa;
  - confronto finale su 2+2 corse Wi-Fi e 6+6 corse 4G appaiate per seme;
  - in tutto circa 60 corse tra varianti e ripetizioni, tutte riportate nel pacchetto.
