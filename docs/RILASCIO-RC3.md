# Rilascio CLEAN RC3 su Altare (versione di prova)

Stato: **pronto, non pubblicato**. Su Altare lo pubblica il proprietario cambiando il ramo dell'app; Claude non ha accesso ad Altare. È una versione di prova, chiesta il 20–22/12/2026 dopo i test di RC2.

- **Ramo sorgente:** `ttr-rifiniture-rc3`, costruito sopra `ttr-rilascio-r2` (`0879b1c`).
- **Ramo per Altare:** `deploy-r45-clean-rc3`. Contenuto e permessi coincidono con `build/runtime` del sorgente: 2286 file.
- **Genitore:** `deploy-r45-clean-rc2` (`8261314`), il ramo oggi su Altare.
  - Rispetto a RC2: 26 file nuovi e 31 modificati, tutti in `site/`.
  - Server, motore di gara, cloud, `start.cjs` e client online storico sono identici a RC2. I dati dei giocatori non cambiano formato.

## Cosa cambia

1. **Schermate:** auto del menu nitida, Scatto e Tuono nuovi all'avvio, missioni in maiuscolo, lucchetti a linee, pulsante del freno, anteprime di Colazione e Box, DETTAGLI e TROFEI a fine gara.
2. **CPU offline:** le auto non si bloccano più a vicenda alla tazza di Colazione, ponte quasi sempre riuscito, gruppo più compatto, nessun giro perso.
3. **Audio di gara:** motori e derapata registrati, con il vecchio suono di riserva.
4. **Diagnostica:** i report dicono la versione (`R45-RC3`) e il comando in uso (Frecce o D-pad).

Dettagli in `docs/RIFINITURE-RC3.md` e `docs/AUDIO-GARA-R1.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Facoltativo ma consigliato: copiare la cartella dei dati (`TTR_DATA_DIR`, finisce con `ttr-rc25-single-slot-test-data`) prima di cambiare ramo. Contiene gli account: non va caricata su GitHub né mandata a Claude.
3. Cambiare il ramo GitHub in `deploy-r45-clean-rc3` e riavviare. Le variabili d'ambiente restano come sono.
4. Se Altare chiede di reinstallare o cancellare i file, fermarsi e chiedere.

## Controlli dopo la pubblicazione

- `https://tiny-track-rivals-online.go.altare.global/health` risponde con `ok`.
- Chiudere la scheda del gioco e riaprirla. Nel menu, in basso a destra, deve comparire `R45 · RC3`.
- **Audio:** togliere il telefono dal silenzioso. Provare Scatto, Tuono, Polvere e Turbo Van (le quattro auto iniziali hanno quattro motori diversi), una derapata lunga, pausa e ripresa, un'altra app aperta e ritorno al gioco. Riferire se motore o derapata sono troppo forti o troppo deboli rispetto alla musica.
- **CPU:** Colazione e Giardino a Difficile, una gara a Medio.
- **Fine gara:** DETTAGLI, TROFEI e la X, che deve riportare alle statistiche.
- **Online:** una gara con un'altra persona, per sentire i motori degli avversari vicini.
- **Report:** Impostazioni → DIAGNOSTICA → "Esporta tutte le gare". Usare Frecce in alcune gare e D-pad in altre: ora il report li distingue.

## Se qualcosa non va

Rimettere il ramo `deploy-r45-clean-rc2` e riavviare. I dati sono compatibili nei due sensi.

## Test eseguiti sul ramo sorgente

- `npm run audit:sources`: OK. `npm run build`: PASS, 2286 file, 345.976.443 byte.
- Manifest offline: build `51f3a4efeabeff425b01`, uguale dopo due build consecutive.
- `npm test`: 60 unitari (13 nuovi), 105 server gara, 1 gateway, 3 online R45, 2 golden e 45 cloud, tutti superati. Barriera righe: PASS.
- Test clock: 7/7.
- `verify-browser19.py`: 192 controlli, con una gara online reale a otto partecipanti. `verify-v2-browser.py`: 8 controlli. Verdetto `PASS_FOR_MANUAL_REVIEW`.
- Audio: 11 controlli in gara, quattro guasti simulati (file mancante, rovinato, rete caduta, rete lenta), gara online a otto auto.
- CPU: dodici circuiti a Difficile, più 1.008 passaggi sul traguardo senza giri persi.
- **Non fatto:** prove su iPhone e Android reali, ascolto umano dell'audio, gare online con persone vere.
