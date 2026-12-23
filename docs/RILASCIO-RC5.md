# Rilascio CLEAN RC5 su Altare (versione di prova)

Stato: **superato da RC6** (`RILASCIO-RC6.md`), che lo contiene per intero. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare. **Sostituisce RC4**, che usava il pacchetto musicale sbagliato. Contiene tutto RC3 e RC4: chi ha ancora RC2 può passare direttamente a RC5.

- **Ramo sorgente:** `ttr-musiche-rc5`, sopra `ttr-musiche-rc4` (`a7118c5`).
- **Ramo per Altare:** `deploy-r45-clean-rc5`, genitore `deploy-r45-clean-rc4` (`3bd3ec8`). 2302 file, uguali a `build/runtime`.
- **Rispetto a RC4:** 14 file nuovi e 13 modificati, tutti in `site/`. Server, motore di gara, cloud e `start.cjs` identici.

## Cosa cambia rispetto a RC4

1. **Menu:** la musica è Pocket Pole Position Heritage, al posto di R20E.
2. **Garage:** Officina Luce, stessa composizione, ora in OGG senza dissolvenza. Resta un MP3 di riserva per i telefoni che non lo leggono.
3. **Rete lenta:** i due brani hanno più tempo per arrivare e non scaricano mai durante una gara.
4. **Crediti:** in Impostazioni → Audio, obbligatori per la licenza della batteria. Nella stessa pagina la vecchia sigla "R44" ora mostra la versione vera.

I motori delle auto della CPU restano udibili anche offline, come in RC4. Dettagli in `docs/MUSICHE-R2.md`; per il resto vale `docs/RILASCIO-RC3.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc5` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC5`.
5. Chi usava la copia offline deve riscaricarla (110 MB): quella vecchia viene eliminata da sola.

## Da ascoltare sul telefono

- **Menu** per almeno due ripetizioni (circa 2 minuti) e **garage** per almeno due (circa 2 minuti e mezzo): segnalare vuoti, scatti o cali alla ripetizione.
- **Volume:** in cuffia Heritage è circa 3 dB più forte del vecchio menu.
- Entrare e uscire dal garage più volte; cambiare auto; passare a un'altra app e tornare.
- Una gara a otto auto: i motori vicini devono sentirsi senza coprire la musica né il proprio motore.

## Se qualcosa non va

Rimettere `deploy-r45-clean-rc3` oppure `deploy-r45-clean-rc2` e riavviare. I dati sono compatibili.

## Test eseguiti

- `npm run build`: PASS, 2302 file. Manifest offline `806aa3976ead1ce286c8`, uguale dopo due build.
- `npm test`: 68 unitari, 105 server gara, 1 gateway, 3 online R45, 2 golden, 45 cloud. Barriera righe: PASS. Test clock: 7/7.
- Browser: 192 controlli più 8 di carriera, `PASS_FOR_MANUAL_REVIEW`.
- Collaudo delle musiche, della rete lenta, dell'aggiornamento da RC4 e della gara online: vedi `docs/MUSICHE-R2.md`.
- **Non fatto:** prove su iPhone e Android reali, ascolto umano.
