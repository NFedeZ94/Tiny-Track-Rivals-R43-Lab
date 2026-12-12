# Architettura

Documento scritto leggendo il ramo `deploy-r45-rc39-ui-upgrade1-fix18`.
Ogni affermazione è marcata: **[LETTO]** dai file, **[DA README]** dichiarato nei README
del progetto, **[NON VERIFICATO]** ipotesi da controllare.

## Componenti

1. **Client** (`site/`) **[LETTO]**: gioco nel browser. 117 file JavaScript in `site/js`
   numerati in ordine di caricamento (`01-core.js`, `06-game-*`, `07-*` regole di gara,
   `08-career-*`, ...). Ha service worker (`sw-r32.js`, `sw-r33.js`) per l'uso offline.
2. **Server di gara** (`race/`) **[LETTO]**: `server.js` (65 KB) gestisce stanze, coda e
   WebSocket; `engine.cjs` e `engine/js/` contengono il motore di simulazione;
   `snapshot-binary.js`, `snapshot-wire.js` e `ws-lite.js` gestiscono il protocollo.
3. **Cloud** (`cloud/`) **[LETTO in parte]**: account, profili e carriera certificata.
   Il nucleo è in `cloud/server-foundation/`. Le cartelle `r29`...`r42` sono moduli
   aggiunti per versione **[NON VERIFICATO]** nel dettaglio.
4. **Gateway** (`start.cjs`) **[LETTO in parte]**: un solo processo che serve `site/`,
   inoltra le richieste cloud e ospita il server di gara. `cloud-worker.cjs` è un
   processo figlio per le prove di licenza/carriera.

Percorsi riservati al server (non serviti come file statici): `/health`,
`/availability`, `/cloud/health`, `/test`, `/ws-r16`, `/v1/*`, `/internal/`.

## Parametri di rete **[DA README]**

Modalità "real play" (RC25): simulazione a 60 Hz, snapshot a 20 Hz, 2 stanze,
1 gara attiva alla volta, 8 posti in coda, fino a 8 giocatori nella gara attiva.
Nel codice, `race/server.js` accetta solo 15 o 20 Hz per gli snapshot **[LETTO]** e invia
un'immagine completa ogni secondo, con differenze negli snapshot intermedi **[LETTO]**.

## Variabili d'ambiente **[LETTO in start.cjs]**

`PORT`, `SERVER_PORT`, `NODE_ENV`, `TTR_DATA_DIR` (cartella dati scrivibile e persistente),
`TTR_ALLOWED_ORIGINS`, `TTR_RC25_ORIGIN`, `TTR_MAX_ACTIVE_RACES`, `TTR_R45_REAL_PLAY`,
`TTR_R45_ISOLATED`, `TTR_R45_PUBLIC`, `TTR_RC25_SINGLE_SLOT`, `TTR_RC25_BACKUP_CONFIRMED`,
`TTR_ENABLE_EVENTS`, `TTR_ENABLE_EVENT_REWARDS`, `TTR_ENABLE_ELIMINATION`, `TTR_STAGE_ONLY`,
`TTR_STAGE_LOCAL`, `ALTARE_URL`, `RENDER_EXTERNAL_URL`.
Il significato esatto di ogni variabile va verificato nel codice prima di cambiarla.

## Esecuzione e deploy

- Node.js >=22.13 e <23. `npm start` esegue `node start.cjs`. `Procfile`: `web: npm start`.
- Il database SQLite sta in `TTR_DATA_DIR`. Il `.gitignore` esclude `*.db`, `.ttr-data/`.
- **[DA README]** Prima di sostituire un'app esistente su Altare: snapshot dell'app,
  backup coerente del database (non copiare un `.db` mentre è in uso), disco e rollback verificati.
- Nessuna credenziale o segreto deve entrare nel repository.

## Versioni (etichette miste) **[LETTO]**

| Dove | Cosa dice |
|---|---|
| `package.json` | nome `tiny-track-rivals-r44-online`, versione 0.44.2 |
| `README.md` originale | descrive R44 Online Reconnect |
| `README-R45-RC25-*.txt`, `start.cjs` | modalità RC25 (real play / single slot, solo test) |
| `race/README.md` | descrive R22C.1 (server molto più vecchio) |
| marcatori nel client | RC39 / FIX18 (UI) |

Conseguenza: nessun file dice da solo "questa è la versione corrente". Va deciso e scritto.

## Doppioni e peso **[LETTO]**

Totale circa 303 MB, di cui circa 182 MB sono file con contenuto identico.
- `site/lab-r22d` (117 MB) è richiamato dal client principale (`62-r44-online-shell.js`,
  `sw-r33.js`): fa parte del gioco online, non va rimosso senza modifiche.
- `site/lab-online` (78 MB) risulta citato solo da un README e da uno script di CI:
  probabile client storico **[NON VERIFICATO]**.
- Gli `assets/` di `lab-online` e `lab-r22d` sono quasi tutti identici a `site/assets`
  (309 su 317 e 558 su 567 file).

## Non verificato

- Il gioco non è stato avviato e i test (`npm test`) non sono stati eseguiti.
- Funzionamento reale su dispositivi, latenza e capacità del server.
- Quale configurazione (variabili d'ambiente) sia in uso oggi su Altare.
- Contenuto delle patch incorporate (base64) nei workflow di `main`.
