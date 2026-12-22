# Rilascio CLEAN RC4 su Altare (versione di prova)

> **Superato da RC5 (`docs/RILASCIO-RC5.md`).** Le musiche venivano dal pacchetto allegato per errore: il tema del menu giusto è Pocket Pole Position Heritage.

Stato: **pronto, non pubblicato**. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare. Contiene **tutto RC3** più le due aggiunte chieste il 22/12/2026. Chi ha ancora RC2 può passare direttamente a RC4.

- **Ramo sorgente:** `ttr-musiche-rc4`, sopra `ttr-rifiniture-rc3` (`e39966a`).
- **Ramo per Altare:** `deploy-r45-clean-rc4`, genitore `deploy-r45-clean-rc3` (`0bff13b`). 2288 file, uguali a `build/runtime`.
- **Rispetto a RC3:** 2 file nuovi (lo stesso brano per i due client) e 10 modificati, tutti in `site/`. Server, motore di gara, cloud, `start.cjs` e client storico identici.

## Cosa aggiunge a RC3

1. **Garage:** nuova musica, Officina Luce. Il brano scelto per il menu era già quello del gioco.
2. **Gare contro la CPU:** si sentono i motori delle auto vicine, al massimo tre. La più vicina è la più chiara; il volume è stato ricalibrato anche online.

Dettagli in `docs/MUSICHE-R2.md` (che descrive RC5). Per il resto vale `docs/RILASCIO-RC3.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc4` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC4`.

## Da ascoltare sul telefono

- Menu e garage per almeno due ripetizioni complete (menu 28 secondi, garage 72): segnalare vuoti, scatti o differenze di volume.
- Entrare e uscire dal garage più volte; cambiare auto.
- Passare a un'altra app e tornare al gioco.
- Una gara a otto auto: i motori vicini devono sentirsi senza coprire la musica né il proprio motore.

## Se qualcosa non va

Rimettere `deploy-r45-clean-rc3` oppure `deploy-r45-clean-rc2` e riavviare. I dati sono compatibili.

## Test eseguiti

- `npm run build`: PASS, 2288 file. Manifest offline `344da2dfa982d526bef2`, uguale dopo due build.
- `npm test`: 66 unitari, 105 server gara, 1 gateway, 3 online R45, 2 golden, 45 cloud. Barriera righe: PASS. Test clock: 7/7.
- Browser: 192 controlli più 8 di carriera, `PASS_FOR_MANUAL_REVIEW`.
- Collaudo delle musiche di RC4: superato, vedi `docs/MUSICHE-R2.md`.
- **Non fatto:** prove su iPhone e Android reali, ascolto umano.
