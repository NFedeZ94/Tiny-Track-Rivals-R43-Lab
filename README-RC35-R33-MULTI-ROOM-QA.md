# R33 QA — due gare simultanee sullo stesso server

Base R32 `491a2e3f95e62ae2b9cef328233fc69a91d2c8b6`. Nessuna modifica ai circuiti, motore, algoritmo di guida/CPU, client, economia, replay, account o database; solo limite di avvio **opt-in**. Nessuna modifica al server Altare effettuata da Dot. Una sola applicazione, nessun servizio a pagamento. Il client resta R32 (cambio esclusivamente server-side); con l'opzione attiva `/health` risponde con `X-TTR-Deployment: R45-RC35-MULTI-ROOM-TEST`.

## Configurazione e rollback

Con opzione assente o `0`, il comportamento corrente è esattamente lo stesso (2 stanze, 1 gara attiva, coda 8). Attivare `TTR_RC35_MULTI_ROOM=1` solo con `TTR_R45_REAL_PLAY=1`, `TTR_R45_ISOLATED=1`, `TTR_RC25_SINGLE_SLOT=1`, `TTR_RC25_BACKUP_CONFIRMED=1`, origine attuale esatta e directory di beta già marcata. La modalità single-slot identifica **l'unica applicazione Altare**, non il numero di gare in questo opt-in.

| Variabile | Valore |
|---|---|
| `TTR_RC35_MULTI_ROOM` | `1` |
| `TTR_MAX_ROOMS` | `3` se già presente nelle variabili, altrimenti lasciarla assente |
| `TTR_MAX_ACTIVE_RACES` | `1` o assente per la prima fase; `2` solo su test esplicitamente autorizzato |
| `TTR_MAX_QUEUE` | `8` (invariata) |

I limiti incompatibili fanno fallire l'avvio, non vengono ignorati. Conservare TUTTE le altre variabili, soprattutto `TTR_DATA_DIR`, diagnostica, token, origine e backup; non creare un'altra app o sostituire i dati. Limiti risultanti `/health`: `rooms:3`, `activeRaces:1` di default (`2` solo con variabile esplicita), `maxPeers:32`, `maxQueue:8`; fisica 60 Hz / snapshot 30 Hz, scheduler attuale 3 ms, encoder fast. 8 piloti umani al massimo **nella gara attiva** oppure 16 con l’opzione 2 gare; fino a 8 per sala d’attesa e 8 nella coda generale, soggetti alla disponibilità delle stanze. La sala in attesa di partenza viene ammessa automaticamente quando si libera il posto e l'event loop consente l'avvio. Non abilita da sola ranked/pubbliche se la release attuale le vieta.

Rollback: in finestra senza partite, impostare `TTR_RC35_MULTI_ROOM=0` (o rimuoverla), ripristinare `TTR_MAX_ROOMS=2` e `TTR_MAX_ACTIVE_RACES=1` se esplicitamente impostate e riavviare. Non modificare la directory dei dati, non cancellare database. Verificare che `/health` torni a 2/1 e `/cloud/health` risponda. Prima di ogni cambiamento verificare backup coerente e possibilità di ripristino; il flag di conferma non è prova di backup.

## Collaudo locale

Node 22.24.0, due core tramite affinità CPU su macchina di collaudo, server e client nello stesso ambiente, nessun accesso a dati reali, nessun test di carico in produzione. Il motore native private e la rete WebSocket binary-v2 sono effettivi; registrazione simulata ai fini della prova di carico. Il gateway e SQLite reali sono verificati separatamente. La banda, la latenza e le risorse condivise di Altare richiedono un collaudo reale dopo autorizzazione.

- 7/7 test avvio, gateway e guardia: 2/1 predefinito, 3/1 opt-in, 3/2 esplicito, rollback 2/1 con lo stesso account isolato, rifiuto dati non marcati, variabili fuori limite, origine errata e assenza conferma backup. Verificati anche i 4 test RC25 precedenti con il checkout appropriato.
- 30 secondi con Sofà Gara e Giardino Eliminazione, 8 socket reali simulati per sala; Bagno terza sala in attesa. Avvio successivo verificato alla liberazione della prima sala. Minimo 59,996 Hz fisica, 29,965 Hz snapshot, P95 massimo gap snapshot 51,93 ms, RTT loopback P95 massimo 7,95 ms, zero errori motore, sovraccarichi, disconnessioni o deadline snapshot mancate; una duplicazione snapshot. Picco RSS server 290,5 MiB, CPU 580,1 ms/s (58% di un core; non misura Altare). Questi sono numeri di laboratorio, non certificazione 16 dispositivi veri.
- Secondo scenario (60 s): Bagno Gara + Lab Finale Eliminazione, 2 socket umani simulati e 6 CPU in ciascuna sala (16 auto totali), terza sala in attesa. Minimo 59,99 Hz fisica e 29,66 Hz snapshot, P95 gap 49,42 ms e RTT loopback 2,05 ms; nessun errore, overload o disconnessione; tuttavia **37 deadline snapshot mancate, 3 snapshot duplicati, picco gap 535,77 ms e CPU server 958,58 ms/s**. La media è buona, la coda lunga è inaccettabile per un rilascio definitivo a due corse. Non confondere 2 core allocati con scalabilità di un singolo event loop. Il profilo 3/1 è la prima fase, 3/2 resta esplicitamente sperimentale; misurare e correggere i picchi prima di rendere 2 gare attive il default. La terza stanza ha preso correttamente il posto liberato.
- Ripetizione 60 s del secondo scenario con campioni dettagliati: minimo 60,00 Hz fisica / 29,92 Hz snapshot, P95 gap 47,27 ms, picco gap tra i 4 client 103,97 ms (nessun gap >110 ms), 7 deadline mancate, 0 duplicati, 0 errori o disconnessioni. CPU picco 914,35 ms/s. Il picco >500 ms non si è riprodotto, perciò non attribuiamo una causa certa. Il max slice globale ha incluso una fase da circa 1,685 s, potenzialmente inizializzazione/ammissione: va isolata con telemetria di fase e gara già in corso. Bisogna misurare soprattutto avvio della seconda sala, ripartenze Eliminazione e 6 CPU per sala prima di alzare il default.

Primo passaggio consigliato: tre stanze con una gara attiva; quando si decide la finestra di test, provare 2 gare su Altare con giocatori reali e report. Non abbassare o cambiare il tick/snapshot per mascherare i picchi. Ripetere due gare per almeno 15 minuti, includendo ripartenze e partenza differita, e richiedere 60 Hz circa, P95 gap <110 ms, nessuna disconnessione, nessun picco ripetuto >200 ms. Nessuna risorsa aggiuntiva acquistata.
