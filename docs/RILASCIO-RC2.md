# Rilascio CLEAN RC2 su Altare (versione di prova)

Stato: **pronto, non pubblicato**. Su Altare lo pubblica il proprietario, cambiando il ramo dell'app; Claude non ha accesso ad Altare. È una versione per prove e diagnostica: la richiesta del proprietario del 20/12/2026 è di pubblicarla per provarla e riportare le anomalie.

- **Ramo sorgente:** `ttr-rilascio-r2` = `ttr-vetture-circuiti-r1` (`7bc643f`) + questa scheda. Sotto c'è tutto RC1 (`ttr-rilascio-r1`, `00e470b`).
- **Ramo per Altare:** `deploy-r45-clean-rc2`. Ha lo stesso formato del ramo di produzione: il gioco compilato alla radice, avviato con `npm start`. Il contenuto coincide con `build/runtime` del ramo sorgente: 2260 file, contenuto e permessi.
- **Genitore:** `deploy-r45-clean-rc1` (`534253b`), che a sua volta ha come genitore `deploy-r45-rc39-ui-upgrade1-fix18` (`7c53d5a`). Quindi la storia mostra FIX18 → RC1 → RC2.
  - Rispetto a RC1 cambiano 482 file, tutti in `site/`: 150 nuovi e 332 modificati. Server, motore, cloud e `start.cjs` sono identici a RC1.
  - Rispetto a FIX18 cambiano 509 file: 159 nuovi e 350 modificati.

## Cosa entra in produzione

1. **Tutto RC1**, se non è già stato pubblicato: FIX19, pulizia fino alla 4B con la correzione F02, comandi touch, RETE-R1 (30 aggiornamenti al secondo). Dettagli in `docs/RILASCIO-RC1.md`.
2. **Colazione Turbo C3**: nuova grafica del tavolo e degli oggetti, anche in anteprime e minimappa.
3. **Box di Biliardo B1**: nuovo tavolo, biglie, stecche e gessetti; frecce oro e azzurre sulle buche della scorciatoia; nessun logo sul panno.
4. **Le 20 vetture con la grafica R6.2**, in gara, nel garage, nelle miniature e nei poster.
5. **Sei vetture in riserva, nascoste**: Tascorri, Vampa VX, Guscio 63, Scalcia 3, Pugno R, Rasante 10. Non si vedono e non vengono scaricate dai giocatori.

Tracciati, collisioni, fisica e statistiche non cambiano. Dettagli in `docs/VETTURE-CIRCUITI-R1.md`.

**Non entrano:** Bagno Sprint R5, perché prima vanno gestiti record, fantasmi e prove in sospeso su Bagno; Garage Grid R9, scartato; Rally Legends, Topolino, Cinema/TV e revisioni R3/R4; nomi nuovi per le 20 vetture visibili, che restano da valutare a parte.

## Prima di pubblicare, su Altare

1. **Variabili d'ambiente dell'app.** Se esiste `TTR_LAB_SNAPSHOT_HZ`, toglila oppure mettila a `30`. Con un valore diverso il server si ferma all'avvio con l'errore `RC25 real play requires TTR_LAB_SNAPSHOT_HZ=30`. Le altre variabili restano come sono.
2. **Dati.** Se Altare permette di copiare o scaricare la cartella dei dati del gioco (`TTR_DATA_DIR`), fallo prima.
3. **Momento tranquillo.** Durante la prova evita le gare classificate. Se poi si torna a FIX18, un risultato classificato rimasto in coda nel formato nuovo potrebbe non essere accreditato (nota della fase 4A).

## Pubblicazione

Nell'app su Altare cambia il ramo GitHub con `deploy-r45-clean-rc2`, poi ripubblica.

## Controlli dopo la pubblicazione

- **Server.** `https://tiny-track-rivals-online.go.altare.global/health` deve rispondere, con `snapshotHz` a 30.
- **Diagnostica accesa prima delle prove.** Impostazioni → DIAGNOSTICA → attiva "Diagnostica". Il gioco conserva i report delle ultime 20 gare, offline e online, solo sul telefono.
- **Garage.** La collezione mostra 20 veicoli con la grafica nuova; la rotazione è fluida e le vetture sono centrate.
- **Colazione Turbo.** Gara offline: tovaglia a quadri, vasetto, tazza, cereali, eventi del latte e dello zucchero.
- **Box di Biliardo.** Gara offline: frecce sulle buche della scorciatoia, biglie che cadono in buca, passaggio nella scorciatoia.
- **Un altro circuito a scelta**, per controllare che non sia cambiato nulla.
- **Comandi.** Frecce e D-pad in PREFERENZE, nelle tre dimensioni.
- **Online.** Una gara con un'altra persona, in Wi-Fi e in 4G.
- **Telefoni.** Tempo di caricamento all'ingresso di Colazione e Box: C3 e B1 preparano più grafica all'avvio.

Se una vettura sembra ancora quella vecchia, ricarica la pagina: il server fa tenere le immagini in memoria fino a un'ora.

## Come riportare le anomalie

1. Impostazioni → DIAGNOSTICA → "Esporta tutte le gare": salva un file JSON con i report. Mandalo a Claude.
2. In alternativa "Copia solo anomalie" e incolla il testo in chat; "Copia report" copia la gara in corso o l'ultima.
3. Aggiungi modello del telefono, browser, circuito, cosa stavi facendo e, se puoi, una schermata.

## Se qualcosa non va

- Rimetti `deploy-r45-clean-rc1`, se RC1 girava bene, oppure `deploy-r45-rc39-ui-upgrade1-fix18`, e ripubblica.
- Se nel frattempo ci sono state gare classificate, prima di tornare a FIX18 avvisa Claude, per controllare la coda dei risultati.

## Test eseguiti sul ramo sorgente

- `npm run audit:sources`: OK. `npm run build`: PASS, 2260 file, 345.171.742 byte.
- Manifest offline: build `cc14ecc71a766c889456`, uguale dopo due build consecutive.
- `npm test`: 47 unitari, 105 server gara, 1 gateway, 3 online R45, 2 golden e 45 cloud, tutti superati. Barriera righe: PASS.
- Test clock: 7/7.
- `verify-browser19.py`: 192 controlli, con una gara online reale a 30 Hz con otto partecipanti. `verify-v2-browser.py`: 8 controlli. Verdetto `PASS_FOR_MANUAL_REVIEW`.
- Nel browser: 10 circuiti su 12 identici al pixel; garage delle 20 vetture in tutti i formati; gare a 8 vetture su Box e Colazione; nessun file della riserva scaricato all'avvio, nel garage o in gara.
- **Non fatto:** prove su iPhone e Samsung reali e gare online con persone vere. Servono proprio queste prove.
