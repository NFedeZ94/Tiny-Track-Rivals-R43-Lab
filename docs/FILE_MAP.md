# Mappa dei file

Ramo di partenza: `deploy-r45-rc39-ui-upgrade1-fix18` (2.205 file, circa 304 MB).
Le descrizioni marcate (?) sono dedotte dal nome e non ancora verificate.

## Radice

| File | Funzione |
|---|---|
| `start.cjs` | Gateway: avvia server di gara, proxy cloud e sito statico |
| `r45-real-play-static.cjs` | Serve `site/` ed esclude i percorsi API |
| `cloud-worker.cjs` | Processo figlio per prove di carriera/licenza |
| `verify-gateway.cjs` | Test del gateway (`npm test`) |
| `verify-rc25-single-slot.cjs` | Test della modalità single slot RC25 |
| `package.json`, `package-lock.json` | Dipendenze e comandi (`npm start`, `npm test`) |
| `Procfile` | `web: npm start` |
| `README.md`, `README-*.txt`, `RC25-TEST-ONLY.txt` | Note di versione: vedi stato in ARCHITECTURE.md |

## `site/` (1.896 file, 302 MB): il gioco nel browser

| Percorso | Contenuto |
|---|---|
| `index.html` | Pagina principale del gioco |
| `js/` | 117 file JavaScript numerati in ordine di caricamento |
| `css/` | Fogli di stile (`00-core.css`, `03-career.css`, ...) |
| `assets/` | Immagini e audio condivisi (105 MB) |
| `lab-r22d/` | Client online incorporato (117 MB, 95 file JS); usato da `62-r44-online-shell.js` |
| `lab-online/` | Client di laboratorio (78 MB, 71 file JS); citato solo da README e CI (?) |
| `sw-r32.js`, `sw-r33.js`, `r33-offline-manifest.json` | Service worker e cache offline |
| `r29...r44-integration.json` | Descrittori di integrazione per versione |
| `manifest.webmanifest`, `icon-*.png` | App installabile (PWA) |

## `race/` (83 file, 1,6 MB): server delle partite

| File | Funzione |
|---|---|
| `server.js` | Server principale: stanze, coda, WebSocket (65 KB) |
| `engine.cjs`, `engine/js/` | Motore di simulazione della gara (38 file JS) |
| `snapshot-binary.js`, `snapshot-wire.js`, `ws-lite.js` | Protocollo di rete e WebSocket |
| `r45-*.cjs` | Griglia, carriera, licenze, moderazione, ciclo di gara (?) |
| `ranked-runtime.cjs`, `event-*.cjs`, `durable-finish.cjs` | Classificate, eventi, salvataggio fine gara (?) |
| `load-*.cjs`, `verify.test.cjs` | Test di carico e test automatici |
| `README.md`, `README-R16C.md`, `README-R22C.md` | Note vecchie (R16C/R22C) |

## `cloud/` (109 file, 4,7 MB): account e profili

| Cartella | Contenuto |
|---|---|
| `server-foundation/` | Nucleo del server account (25 file) |
| `r29`, `r30`, `r33`, `r36`...`r42` | Moduli aggiunti nelle varie versioni (?) |
| `r37/` | 14 file, 3,9 MB: probabilmente dati o immagini (?) |
| `ci/` | 30 script di test e costruzione |
| `extension/`, `Dockerfile.cloud` | Estensione e immagine container (?) |

## Cosa è ripetuto

Circa 182 MB di file identici: `site/assets` (102 MB), `site/lab-online` (72 MB),
più piccole quote in `lab-r22d`, `js` e `css`. Piano di riduzione: vedi ARCHITECTURE.md.
