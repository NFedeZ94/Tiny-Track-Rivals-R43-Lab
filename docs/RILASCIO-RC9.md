# Rilascio CLEAN RC9 su Altare (versione di prova)

Stato: **superato da RC10** (`docs/RILASCIO-RC10.md`), che lo contiene per intero. Pubblicato dal proprietario il 24/12/2026 e provato sul suo iPhone:
sei gare a otto auto, Difficile, 59,3–59,6 fotogrammi al secondo.
Contiene tutto da RC3 a RC8: chi ha ancora una versione precedente può passare direttamente a RC9.

- **Ramo sorgente:** `ttr-palco-3d-rc9`, sopra `ttr-palco-3d-rc8` (`cd46575`). CI GitHub: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc9`, genitore `deploy-r45-clean-rc8` (`474e8ab`). 2333 file, uguali a `build/runtime`.
- **Rispetto a RC8:** 2 file nuovi, tutti in `site/`; modificati la pagina, il client, la guida della CPU, l'audio, il palco 3D e la copia offline. Server,
  protocollo online, motore delle gare online, `start.cjs`, account e formato dei dati: uguali.

## Cosa cambia rispetto a RC8

1. **Box di Biliardo in 3D.** Una biglia copre la buca d'oro per tutto il primo giro. Quando il primo comincia il secondo giro, un colpo di stecca la manda
   in buca: si sente ovunque sia chi gioca, e da lì si passa. Chi entra corre in un canale dentro la sponda di legno e salta fuori dalla buca azzurra.
2. **Colazione Turbo:** cordoli dimezzati (da 288 a 145 pezzi), più bassi e con spazio in mezzo; scavalcarli costa quasi niente. Tolti i crostini. Il pane che
   apre la scorciatoia ora si sente.
3. **La scelta "Vista" non c'è più.** Le gare veloci su questi due circuiti sono in 3D. Il resto del gioco è ancora in 2D e non cambia.
4. Chi gioca si vede anche dietro gli oggetti alti: compare la sua sagoma.

Dettagli in `docs/PALCO-3D-R1.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc9` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC9`.
5. Chi usava la copia offline deve riscaricarla (113 MB): quella vecchia viene eliminata da sola.

## Da provare sul telefono

- **Box di Biliardo, gara veloce:** una a quattro auto Media e una a otto Difficile, con l'audio acceso. Il rumore della biglia in buca si capisce, anche lontano
  dall'angolo? La buca d'oro si prende bene?
- **Colazione Turbo, gara veloce:** i cordoli si scavalcano come vuoi? Il pane si sente?
- Poi Impostazioni → Diagnostica → **Esporta tutte le gare** e mandare il file a Claude. Dentro ci sono i tempi dei fotogrammi e la guida.
- Se il caricamento dice "Vista 3D non disponibile: si corre in 2D", mandare lo stesso il file.

## Se qualcosa non va

Rimettere `deploy-r45-clean-rc7` (tutto in 2D) o `deploy-r45-clean-rc8` e riavviare. I dati sono compatibili.

## Test eseguiti

- `npm run build`: PASS, 2333 file. Manifest offline `72d94c046066112718d6`, uguale dopo due build.
- `npm test`: 110 unitari, più server gara, gateway, online R45, golden, D-pad, repliche di Carriera e cloud. Barriera righe: PASS.
- Browser: 198 controlli, 8 di Carriera, 8 dal vivo e 12 del palco 3D, `PASS_FOR_MANUAL_REVIEW`.
- **2D invariato:** stessa gara, stessi dadi e stessi comandi in RC7 e RC9: posizioni identiche in sette prove.
- **Carriera:** sei gare registrate con RC7 e RC8 e rigiocate con i file di RC9: posizioni uguali e valide. Chi ha gare in attesa non le perde.
- **Regole provate al contrario:** tredici guasti messi apposta nelle regole del 3D, tutti scoperti dai test.
- Palco 3D: tutte le prove in `docs/PALCO-3D-R1.md`.
- **Non fatto:** prove su iPhone e Android reali, gare online con persone vere, ascolto umano dei suoni nuovi.
