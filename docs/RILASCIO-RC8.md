# Rilascio CLEAN RC8 su Altare (versione di prova)

Stato: **superato da RC9** (`docs/RILASCIO-RC9.md`), che lo contiene per intero. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha
accesso ad Altare.
Contiene tutto da RC3 a RC7: chi ha ancora una versione precedente può passare direttamente a RC8.

- **Ramo sorgente:** `ttr-palco-3d-rc8`, sopra `ttr-carriera-online-rc7` (`3ca7acd`). CI GitHub: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc8`, genitore `deploy-r45-clean-rc7` (`bb798a1`). 2331 file, uguali a `build/runtime`.
- **Rispetto a RC7:** 24 file nuovi, tutti in `site/`; modificati la pagina, il client, la guida della CPU, la copia offline e
  `r45-real-play-static.cjs` (il server ora dà anche i file `.bin`). Protocollo online, motore delle gare online, `start.cjs`, account e
  formato dei dati: uguali.

## Cosa cambia rispetto a RC7

**Colazione Turbo si può correre in 3D.** Gara veloce → Colazione Turbo → Continua → Vista → `3D · prova` → Avvia gara. Il gioco ricorda la scelta. Di
partenza resta `2D classica`; Carriera, coppe, prova a tempo, eliminazione e online restano in 2D e non cambiano.

La gara è quella del gioco: guida con derapata, tagli di curva con ripartenza, turbo, olio, pinza, CPU, latte, zucchero, marmellata. Dettagli in
`docs/PALCO-3D-R1.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc8` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC8`.
5. Chi usava la copia offline deve riscaricarla (113 MB): quella vecchia viene eliminata da sola.

## Da provare sul telefono

- **Tre gare in 3D** su Colazione: una a quattro auto Media, una a otto Difficile, una guidando male apposta (tagli, uscite, cordoli).
- **La linea interna dell'arancia:** a sinistra delle fette la strada è libera.
- Poi Impostazioni → Diagnostica → **Esporta tutte le gare** e mandare il file a Claude. Dentro ci sono i tempi dei fotogrammi e la guida.
- Se il caricamento dice "Vista 3D non disponibile: si corre in 2D", mandare lo stesso il file.

## Se qualcosa non va

Rimettere `deploy-r45-clean-rc7` e riavviare. I dati sono compatibili.

## Carico del server

Il 3D si disegna sul telefono: il server non simula e non trasmette niente in più. Dà solo 1,2–1,6 MB di file a chi sceglie il 3D, una volta per visita
il codice (621 KB) e al massimo una volta l'ora le vetture. Prova di carico del 19/12: una gara online con otto persone usa il 12% di un core. Il piano
gratuito di Altare dà 1,25 core condivisi e 4 GB di memoria; il gioco ne usa 64–220 MB.

## Test eseguiti

- `npm run build`: PASS, 2331 file. Manifest offline `f937bcdb7c025a393316`, uguale dopo due build.
- `npm test`: 105 unitari, più server gara, gateway, online R45, golden, D-pad, repliche di Carriera e cloud. Barriera righe: PASS.
- Browser: 198 controlli, 8 di Carriera, 8 dal vivo e 10 del palco 3D, `PASS_FOR_MANUAL_REVIEW`.
- **2D invariato:** stessa gara, stessi dadi e stessi comandi in RC7 e RC8: posizioni identiche in sei prove.
- **Carriera:** tre gare registrate con RC7 e rigiocate con i file di RC8: posizioni uguali e valide. Chi ha gare in attesa non le perde.
- **Server vero** avviato con le variabili di Altare e dati temporanei: pagina, regole, palco e vetture serviti.
- Palco 3D: tutte le prove in `docs/PALCO-3D-R1.md`.
- **Non fatto:** prove su iPhone e Android reali, gare online con persone vere, ascolto umano.
