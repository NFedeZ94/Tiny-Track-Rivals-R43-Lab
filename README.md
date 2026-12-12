# Tiny Track Rivals

Gioco di corse di automobili che gira nel browser, con modalità online multiplayer.
Il client è in JavaScript. Il server è in Node.js, con WebSocket e database SQLite.

> Questo è il ramo `Ordinato`, partito da `deploy-r45-rc39-ui-upgrade1-fix18`
> (la linea più recente indicata dal proprietario). Nessun file di gioco è stato
> modificato: finora sono stati aggiunti solo documenti.

## Come si avvia (laboratorio locale)

Serve Node.js 22 (>=22.13 e <23).

    npm ci
    npm start

Il test del gateway si lancia con `npm test`.
Le variabili d'ambiente sono elencate in `docs/ARCHITECTURE.md`.

## Struttura

| Cartella | Contenuto |
|---|---|
| `site/` | Il gioco nel browser: pagine, JavaScript, CSS, immagini e audio |
| `race/` | Motore di gara e server delle partite online |
| `cloud/` | Account, profili e carriera certificata |
| radice | Gateway che avvia tutto (`start.cjs`) e relativi test |

Mappa dettagliata dei file: `docs/FILE_MAP.md`.
Architettura, limiti e punti non verificati: `docs/ARCHITECTURE.md`.

## Stato

- Il codice di questo ramo è stato letto in parte; **il gioco e i test non sono stati eseguiti**.
- Le etichette di versione sono miste (vedi `docs/ARCHITECTURE.md`, sezione "Versioni").
- Non pubblicare su produzione senza un backup verificato del database.
