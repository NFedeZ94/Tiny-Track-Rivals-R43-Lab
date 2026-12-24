# VERSION — inventario unico delle etichette

Baseline FASE 4A: `d6c3b59637a94b863bd09364a31a8bc3b67f7933`.
La fonte documentale unica è questa tabella. Non è un nuovo numero di release,
non sostituisce le costanti runtime e non autorizza a sincronizzare etichette
con scopi diversi. Percorsi sorgente canonici → percorsi in `build/runtime/`.

| Etichetta / valore | Dove vive | Scopo | Allineamento |
|---|---|---|---|
| `0.1.0` | `package.json` in root | Tooling clean development | Indipendente dal pacchetto runtime |
| `0.44.2` | `src/runtime-root/package.json` → `package.json` | Pacchetto gateway R44 online | Non è il protocollo; non deve coincidere con il tooling |
| `0.22.1` | `src/server/race/package.json` → `race/package.json` | Pacchetto race candidato | Storico/identificativo; non uniformare per cosmetica |
| `R39-RECORDER-QA` | `src/client/main/public/version.txt` → `site/version.txt` | Identificativo del client principale | Storico/diagnostico, non negoziazione WS |
| `R45-RC10` | `src/client/{main,r22d}/public/index.html`, `<meta name="ttr-build">` e scritta in basso nel menu | Versione mostrata al giocatore e scritta nei report diagnostici | Si aggiorna a ogni rilascio; nessun controllo dipende da questo valore |
| `R22E-E3-ALTARE-COLLAUDO` | `src/client/r22d/public/version.txt` → `site/lab-r22d/version.txt` | Identificativo client embedded | Storico/diagnostico |
| `R16D.1-market-FIX4A` | `src/client/legacy-online/public/version.txt` → `site/lab-online/version.txt` | Client storico conservato | Storico; non prova compatibilità col server attuale |
| `R22C.1-engine-candidate` | `src/server/race/engine.cjs` (`BUILD`), `engine/manifest.json` (`build`), `engine/version.txt` → `race/engine*` | Motore autorevole e verifica hash moduli | Devono coincidere esattamente tra loader, manifest e version.txt; compatibilità con replay da verificare a ogni cambio |
| `R22C.1-candidate` | `src/server/race/server.js` (`RELEASE`, hosting revision); `service/http-endpoints.cjs` | Release/hosting race in health/hello | Identificativo esposto, distinto dal ruleset |
| `R22C-binary-v1` | `src/server/race/service/http-endpoints.cjs` (`networkRevision`) | Identificativo storico della revisione rete | Non sostituisce la modalità codec negoziata |
| `R22D.3-origin-guard` | `src/server/race/server.js` (`WS_ADMISSION_REVISION`) | Diagnostica della barriera di ammissione | Server; storico/diagnostico |
| `R42` | `src/server/cloud/server-foundation/http.cjs`, `/health` | Release esposta dal cloud | Non allineare artificialmente col race/client |
| `R45-DRIVING-C6` | `src/server/race/server.js` (`RULESET`), `service/messages.cjs`, gateway `X-TTR-Gameplay`, messaggi client R45 | Contratto gameplay e ammissione messaggi | Client/server devono concordare; il server rifiuta ruleset diverso o assente |
| `ttr-r45-1` | `src/server/race/server.js` (`PROTOCOL`), health/hello e consumer client | Protocollo online | Compatibilità client/server obbligatoria; non rinominare senza revisione |
| `binary-v2`, `binary-v1`, `delta-v1` | `src/server/race/service/messages.cjs` (`snapshot_mode`) e codec client/server | Modalità snapshot negoziate, non release prodotto | Encoder/decoder devono essere compatibili, fallback preservati |
| `RC39-POLISH-1` | `src/runtime-root/start.cjs`, `X-TTR-Candidate` | Candidato gateway | Storico/diagnostico |
| `R44-FINAL-1` | stesso file, `X-TTR-Polish` | Identificativo polish | Storico/diagnostico |
| `registered-only-v1` | stesso file, `X-TTR-Account-Policy` | Politica account | Contratto operativo, non numero di release |
| `R45-RC25-REAL-PLAY-TEST`, `R45-RC25-SINGLE-SLOT-TEST`, `R44-ONLINE-RECONNECT` | stesso file, `X-TTR-Deployment` | Profilo di avvio selezionato | Dipende dalla configurazione, non dal commit live |
| `R3` (`TTRPalco3D.versione`, `TTRRegole3D`), `?v=r3` | `palco3d/gioco.js`, `ttrPalcoLoad` in `07-results-loading` | Palco 3D e sua cache: il numero dopo `?v=` va cambiato quando cambia il file costruito | Solo client; nessun legame con protocollo e ruleset |
| `e049ed03b65129650c7e` | `src/client/main/public/r33-offline-manifest.json`, campo `build` | Identificativo contenuto offline | Conservare coerenza con cache/manifest e hash; non è il protocollo |
| FIX19 `0457f6859faee8706bb4eb9c43401ad42a24c90b` | `config/runtime-map.json`, `baselineCommit` | Provenienza storica della pulizia | Non è più l'identità byte per byte dell'intero candidato dopo FASE 1 e F02 |
| FASE 4A `d6c3b59637a94b863bd09364a31a8bc3b67f7933` | Git, `docs/FASE4A.md` e manifest runtime corrente | Identità esatta del candidato base per 4B | Riferimento immutabile per confronto byte; nessuna promozione live |
| FIX18 | Riferimento del proprietario alla produzione Altare | Versione presumibilmente distribuita | NON VERIFICATO dal revisore: serve SHA live; non dedurre dagli header |
| Node `22.16.0`, range `>=22.13 <23` (gateway/tooling), `>=22 <23` (race) | package e CI | Ambiente di build/test/esecuzione | Stesso Node nei confronti; non etichetta gameplay |

## Regole

- Un commit Git e il manifest con SHA-256 identificano la build riproducibile.
- Ruleset, protocollo, codec, manifest motore, replay, cache e schema dati sono
  contratti distinti. Non sostituire le stringhe con una versione cosmetica unica.
- Nomi storici R15–R45, RC e FIX in commenti, file, directory e fixture non
  costituiscono altre release correnti. Il nome di un asset non va rinominato.
- L'inventario copre le etichette esplicite del runtime e della filiera note e
  verificate sopra, non è un censimento di ogni costante interna o commento.
- Nessun valore in `src/`, `assets/` o `config/runtime-map.json` cambia in 4B.
