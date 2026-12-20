# Rilascio CLEAN RC1 su Altare

Stato: **pronto, non pubblicato**. Su Altare lo pubblica il proprietario, cambiando il ramo dell'app; Claude non ha accesso ad Altare.

- **Ramo sorgente:** `ttr-rilascio-r1`, nato dall'unione di FASE 4B (`afe74df`), comandi touch (`b11ff69`) e RETE-R1 (`a2f6c45`).
- **Ramo per Altare:** `deploy-r45-clean-rc1`. Ha lo stesso formato del ramo di produzione: il gioco compilato alla radice, avviato con `npm start`.
- **Il suo genitore è `deploy-r45-rc39-ui-upgrade1-fix18`,** quindi il commit mostra esattamente cosa cambia rispetto a ciò che gira oggi: 33 file, di cui 24 modificati e 9 nuovi.

## Cosa entra in produzione

1. **FIX19:** interfaccia di navigazione unificata.
2. **Pulizia del codice fino alla 4B:**
   - server delle gare diviso in nove moduli (fase 1);
   - correzione F02 sulla chiusura delle gare classificate (fase 4A).
3. **Comandi touch:** in PREFERENZE, "Sterzo touch" con Frecce (di base) o D-pad. Dimensioni e opacità dei comandi ora valgono anche online.
4. **RETE-R1:**
   - 30 aggiornamenti al secondo dal server;
   - ciclo delle stanze allineato al tick;
   - riserve del client adattive.

**Non entrano:** Bagno Sprint R5, perché prima vanno gestiti record, fantasmi e prove in sospeso su Bagno; Garage Grid R9, che è scartato.

## Prima di pubblicare, su Altare

1. **Variabili d'ambiente dell'app.** Se esiste `TTR_LAB_SNAPSHOT_HZ`, toglila oppure mettila a `30`. Con un valore diverso il server si ferma all'avvio con l'errore `RC25 real play requires TTR_LAB_SNAPSHOT_HZ=30`. Le altre variabili restano come sono.
2. **Dati.** Se Altare permette di copiare o scaricare la cartella dei dati del gioco (`TTR_DATA_DIR`), fallo prima.
3. **Momento tranquillo.** Durante la prova evita le gare classificate. Se poi si torna a FIX18, un risultato classificato rimasto in coda nel formato nuovo potrebbe non essere accreditato (nota della fase 4A).

## Pubblicazione

Nell'app su Altare cambia il ramo GitHub da `deploy-r45-rc39-ui-upgrade1-fix18` a `deploy-r45-clean-rc1`, poi ripubblica.

## Controlli dopo la pubblicazione

- **Server.** `https://tiny-track-rivals-online.go.altare.global/health` deve rispondere, con `snapshotHz` a 30.
- **Offline.** Fai una gara offline con le Frecce. Poi in PREFERENZE scegli D-pad e rifai la gara; prova anche le tre dimensioni.
- **Online.** Fai una gara online con un'altra persona: guarda la fluidità delle avversarie e la risposta dello sterzo, in Wi-Fi e in 4G.

## Se qualcosa non va

Rimetti `deploy-r45-rc39-ui-upgrade1-fix18` e ripubblica: torna esattamente la versione di oggi. Se nel frattempo ci sono state gare classificate, prima di tornare indietro avvisa Claude, per controllare la coda dei risultati.

## Test eseguiti sul ramo sorgente

- `npm run audit:sources`: OK.
- `npm run build`: PASS.
- `npm test`: 47 unitari, 105 server gara, 1 gateway, 3 online R45, 2 golden e 45 cloud, tutti superati.
- Barriera righe: PASS.
- Test clock: 7/7.
- `verify-browser19.py`: 192 controlli. Comprende una gara online reale a 30 Hz con otto partecipanti e la nuova voce "Sterzo touch".
- `verify-v2-browser.py`: 8 controlli. Verdetto `PASS_FOR_MANUAL_REVIEW`.
- Il contenuto di `deploy-r45-clean-rc1` coincide con `build/runtime` del ramo sorgente: 2110 file.
