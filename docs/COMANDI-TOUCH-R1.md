# Comandi touch R1: Frecce o D-pad

Stato: **superato in parte da `DPAD-PROGRESSIVO-R2.md`** (RC6): ora il D-pad è di serie e progressivo, le frecce valgono solo offline. Questo documento resta per la storia della R1.

Base: FASE 4B approvata, `ttr-clean-fase4b` (`afe74df9088fa6ae7071f111e4b83203e625da90`).

Richiesta del proprietario (19/12/2026): in PREFERENZE si sceglie tra le due frecce e un D-pad, con le tre grandezze. Il D-pad serve solo a sterzare, al posto dei due pulsanti separati, per non sbagliare tasto; non deve frenare. La forma e il comportamento sono stati provati prima su una pagina di prova da telefono.

## Cosa cambia per il giocatore

- **Nuova voce in PREFERENZE: "Sterzo touch"**, con due scelte:
  - Frecce, la scelta predefinita: nessuno si trova i comandi cambiati;
  - D-pad.
- **Il D-pad** è una levetta rotonda al posto di ◀ ▶, con la stessa grafica dei pulsanti di gara.
  - Sterza dal punto di vista del pilota, come le frecce: a destra l'auto gira a destra, a sinistra gira a sinistra.
  - Il pollice può restare appoggiato: al centro l'auto va dritta.
  - Su e giù non fanno niente. Si frena con il pulsante a destra.
  - Sterza oltre 16 px dal centro e torna dritto sotto i 10 px. Con questa isteresi il pollice appoggiato sulla soglia non fa tremare lo sterzo.
- **"Dimensioni comandi" e "Opacità comandi" valgono anche per il D-pad.** Le dimensioni sono 85, 100 o 115%; l'opacità è 55, 75 o 100%.
- **Novità:** dimensioni e opacità ora valgono anche nelle gare online. Prima il client online le ignorava e i comandi restavano sempre al 100%.
- **Scuola guida:** la lezione di sterzo evidenzia il D-pad, se è attivo. Il testo "Usa ◀ e ▶" resta valido, perché il D-pad mostra gli stessi simboli.

## Come funziona

- **Stessi comandi delle frecce.** Il D-pad imposta gli stessi stati `left`/`right` delle frecce, attraverso le stesse mappe dei tocchi (`ttrTouchOwners`, `ttrPointerOwners`).
  - `refreshControls()` parte solo quando lo stato cambia, quindi non manda più messaggi online delle frecce.
  - Restano invariati: comandi di gara, input online, replay, certificazioni e controlli anti-cheat.
- **La scelta si salva per dispositivo, fuori dal profilo R28.**
  - La chiave è `ttr_touch_controls_v1`; con il prefisso del client principale diventa `TTR_NEXT_R15H::ttr_touch_controls_v1`.
  - Il profilo R28 accetta solo un elenco chiuso di campi, e lo stesso controllo c'è nella copia del server cloud e nelle versioni rimaste in cache.
  - Se si aggiungesse un campo, quelle versioni scarterebbero il profilo: `load()` restituisce un profilo vuoto.
- **Dimensioni e opacità per il client online.** Il client principale le prende dal profilo R28 e le copia nella stessa chiave, per il client online incorporato.
- **Chiave condivisa col client online.**
  - Il client online incorporato separa il proprio localStorage con il prefisso `TTR_R22D_LAB::`.
  - In modalità incorporata la chiave dei comandi touch si aggiunge alle chiavi condivise, come la cronologia diagnostica.
  - Le modifiche arrivano in diretta con l'evento `storage`, che riporta la chiave fisica con il prefisso.
- **Stesso codice nei due client.** Il blocco di codice è identico nei due `12-showroom-ui-and-camera.jsfrag` e ogni riga sta entro 160 caratteri.
- **Gli stili del D-pad stanno nello stesso blocco**, che li inserisce con un elemento `<style id="ttrDpadStyle">`.
  - Il CSS condiviso dei due client (`00-core`, `rc25-ui-polish`, `62-r44`) è bloccato byte per byte da `tests/style-structure.test.cjs` (CLEAN11). Si può cambiare solo con un'approvazione esplicita e mirata (`DEVELOPMENT.md`, punto 5).
  - Così il CSS caratterizzato resta intatto, e il test passa senza toccarlo.
  - Quando una fase approvata aprirà il CSS condiviso, questi stili potranno spostarsi lì senza cambiare nulla per il giocatore.

## File modificati

| File | Modifica |
|---|---|
| `src/client/main/public/index.html`, `src/client/r22d/public/index.html` | Elemento `#dpad` nel gruppo di sinistra. Nel client online, chiave condivisa in modalità incorporata |
| `src/client/main/core/06-game-legacy/12-showroom-ui-and-camera.jsfrag`, `src/client/r22d/core/06-game-legacy/12-showroom-ui-and-camera.jsfrag` | D-pad, i suoi stili, preferenza per dispositivo; dimensioni e opacità nel client online |
| `src/client/main/ui/36-r28-ui.js` | Voce "Sterzo touch"; copia di dimensioni e opacità per il client online |
| `src/client/main/ui/33-r24-ui.js` | Scuola guida: evidenzia il D-pad |
| `src/shared/localization/i18n-common/14-sync-ui.jsfrag` | "Sterzo touch" e "Frecce" in inglese, spagnolo, francese, tedesco e portoghese |
| `src/client/main/public/r33-offline-manifest.json`, `src/client/main/public/sw-r33.js` | Manifest offline e nuovo id di build `8d2fba0430cb9ca61c0f` |
| `tests/verify-browser19.py` | PREFERENZE ora ha 7 voci invece di 6. I due conteggi restano esatti, alla prima apertura e alla riapertura. Il giro sui menu controlla il titolo di tutte e 7 le voci, compresa la nuova, e fotografa sempre il tema. Nuovo controllo: la voce offre Frecce e D-pad, con le Frecce di base |

Restano volutamente invariati:
- tutti i fogli di stile;
- il motore e il suo manifest;
- il protocollo online;
- il profilo R28 e la sua validazione;
- le copie cloud dei moduli R28;
- gli hash del manifest runtime in `config/runtime-map.json`, come richiede `DEVELOPMENT.md` (punto 5): `build --baseline` fallisce sui file cambiati, ed è atteso;
- `r39-engine-integrity.json`.

**Nota su `r39-engine-integrity.json`.** È un elenco storico, già disallineato sulla 4B: 56 dei 139 file elencati sono diversi, e il sito oggi ne carica 157. Il validatore R39 è spento in produzione (`TTR_ENABLE_R39_VALIDATOR:'0'` in `start.cjs`). Va rigenerato solo se si riaccende il validatore, e questo vale anche per Bagno Sprint R5.

**Unione con altri rami.** Anche Bagno Sprint R5 cambia `r33-offline-manifest.json` e `sw-r33.js`. Se si uniscono i due rami, manifest e id di build vanno ricalcolati sul risultato.

## Test eseguiti

Sulla base 4B, con `npm run validate`, che comprende audit, build e `npm test`:

- `npm run audit:sources`: OK.
- `npm run build`: PASS (2110 file).
- `npm test`: 47/47 unitari, 105/105 server gara (74 predefiniti e 31 extra), 1/1 gateway, 3/3 online R45, 2/2 golden, 45/45 cloud.
- Barriera righe: PASS.
- `verify-browser19.py`: 192 controlli. Sono i 190 della 4B, più il controllo della nuova voce e il titolo del settimo menu.
- `verify-v2-browser.py`: 8 controlli. Verdetto `PASS_FOR_MANUAL_REVIEW`.
- `tests/online/clock-invariants.test.cjs`: 4/4.

Prova nel gioco vero, in Chromium con il tocco simulato (iPhone 15 in orizzontale):

- **PREFERENZE.** "Sterzo touch" compare sopra "Dimensioni comandi". Il menu del gioco cambia il valore in D-pad e lo salva nella chiave.
- **In gara il D-pad sostituisce le frecce, con i tocchi veri:**
  - a 12 px dal centro resta neutro, a 40 px sterza a destra;
  - a 13 px resta a destra (isteresi) e a 8 px torna dritto;
  - D-pad a sinistra e freno funzionano insieme con due pollici;
  - se rilasci il D-pad il freno resta premuto, e alla fine tutto torna a zero.
- **Dimensioni e opacità sul D-pad:**
  - 85% e 55%: 112 px;
  - 100%: 132 px;
  - 115% e 75%: 152 px.
- **Client online incorporato come nel gioco** (iframe con `r44embed=1`):
  - legge la scelta D-pad;
  - applica 115% e 75% anche a frecce, freno e power-up;
  - torna alle Frecce in diretta, quando si cambia la preferenza nel client principale.
- Nessun errore JavaScript.

## Prima di un rilascio

- Prove a mano su iPhone e Samsung: D-pad in gara offline e online, nelle tre dimensioni.
- Rilascio coordinato dei due client. Il client online è servito dallo stesso sito, quindi basta un solo deploy.
