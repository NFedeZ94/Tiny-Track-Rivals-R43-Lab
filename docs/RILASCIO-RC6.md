# Rilascio CLEAN RC6 su Altare (versione di prova)

Stato: **superato da RC7** (`docs/RILASCIO-RC7.md`), che lo contiene per intero. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare. Contiene tutto RC3, RC4 e RC5: chi ha ancora RC2 può passare direttamente a RC6.

- **Ramo sorgente:** `ttr-dpad-rc6`, sopra `ttr-musiche-rc5` (`0e270a8`).
- **Ramo per Altare:** `deploy-r45-clean-rc6`, genitore `deploy-r45-clean-rc5` (`5c5601a`). 2304 file, uguali a `build/runtime`.
- **Rispetto a RC5:** 2 file nuovi e 15 modificati, tutti in `site/`. Server, motore di gara, cloud e `start.cjs` identici.

## Cosa cambia rispetto a RC5

1. **Il D-pad è il comando di serie ed è progressivo:** più sposti il pollice, più l'auto sterza.
2. **Le frecce restano solo per le gare offline**, in PREFERENZE → Sterzo touch.
3. **Online è "SOLO D-PAD"**, in tutte le sale. Da computer resta la tastiera.
4. La scuola guida insegna il D-pad; i report dicono quanto sterzo è stato usato.

Dettagli in `docs/DPAD-PROGRESSIVO-R2.md`; per le musiche `docs/MUSICHE-R2.md`; per il resto `docs/RILASCIO-RC3.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc6` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC6`.
5. Chi usava la copia offline deve riscaricarla (110 MB): quella vecchia viene eliminata da sola.

## Da provare sul telefono

- **D-pad:** tre gare su Colazione Turbo e tre su Box di Biliardo. Il pollice deve potersi fermare a metà corsa e tenere una curva larga senza scatti.
- **Dimensioni comandi** a 85% e 115%: cambiano anche la corsa del pollice.
- **Frecce offline**, poi una gara online: deve comparire l'avviso e in gara il D-pad; tornando offline, di nuovo le frecce.
- **Online con un'altra persona**, anche in 4G.
- Poi "Esporta tutte le gare": il report ora dice quanti secondi a sterzo pieno, parziale e dritto.
- Restano da ascoltare le musiche e i motori di RC5.

## Se qualcosa non va

Rimettere `deploy-r45-clean-rc5`, `deploy-r45-clean-rc3` oppure `deploy-r45-clean-rc2` e riavviare. I dati sono compatibili.

## Problema già presente, non corretto qui

Le medaglie della Carriera non arrivano online, quindi lì restano solo le quattro auto iniziali. Succede da prima di RC1 ed è corretto in RC7: vedi F03 in `docs/KNOWN-ISSUES.md`.

## Test eseguiti

- `npm run build`: PASS, 2304 file. Manifest offline `56b8a12ef813d7d94534`, uguale dopo due build.
- `npm test`: 75 unitari, 105 server gara, 1 gateway, 3 online R45, 2 golden, 4 prove con D-pad, 45 cloud. Barriera righe: PASS. Test clock: 7/7.
- Browser: 198 controlli più 8 di carriera, `PASS_FOR_MANUAL_REVIEW`.
- **Online vero** con gateway locale e due account sintetici: avviso, sala, gara e ritorno alle frecce offline. Pollice in movimento per 20 secondi: 19 messaggi al secondo, nessuna disconnessione, correzione massima 2,8 px.
- **Prova a tempo certificabile** guidata da un dito virtuale sul D-pad: certificata e in classifica con lo stesso tempo (54,650 s).
- **Aggiornamento da RC5** con copia offline, poi gara con il server spento: OK.
- **Non fatto:** prove su iPhone e Android reali, gare online con persone vere, ascolto umano.
