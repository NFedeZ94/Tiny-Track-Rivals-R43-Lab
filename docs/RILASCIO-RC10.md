# Rilascio CLEAN RC10 su Altare (versione di prova)

Stato: **pronto, non pubblicato**. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare.
Contiene tutto da RC3 a RC9: chi ha ancora una versione precedente può passare direttamente a RC10.

- **Ramo sorgente:** `ttr-garage-studio-rc10`, sopra `ttr-palco-3d-rc9` (`4a5cd1d`). CI GitHub: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc10`, genitore `deploy-r45-clean-rc9` (`398098b`). Uguale a `build/runtime`.
- **Rispetto a RC9:** cambiano la pagina, il client, la guida della CPU nelle gare 3D, il palco 3D con le sue 20 auto, la copia offline e il file del
  server che consegna pagine e immagini. Protocollo online, motore delle gare online, account e formato dei dati: uguali.

## Cosa cambia rispetto a RC9

Viene dalla prova del proprietario sull'iPhone (sei gare, otto auto, Difficile: 59,3–59,6 fotogrammi al secondo) e dal file sul Garage.

1. **Le auto in 3D si vedono intere.** Nei modelli dal 3 al 57 per cento di ciò che si vede era girato al rovescio e la scheda grafica lo saltava: mancavano
   tetti e vetri, si vedeva dentro e il contorno macchiava le fiancate. Ora ogni faccia guarda fuori e il contorno blu notte sta solo attorno all'auto.
2. **Le ruote non affondano più.** Ogni auto sta su quattro ruote vere, anche in salita, sui cordoli e atterrando. Prima, dopo un salto, in un fotogramma su
   quattro il muso era sotto la strada.
3. **Il ponte della colazione vale per quanto si vede.** Prima il gioco faceva salire solo chi stava entro 22 pixel dall'asse, mentre il pane è largo 56 per
   parte: gli altri passavano dentro il pane e dentro il cartone. Chi cade scivola giù di fianco e dopo un secondo riparte dal bivio.
4. **Spicchio e mezza arancia** in due posti diversi. **Mandorle** dimezzate. **Telecamera** un po' più lontana.
5. **Biliardo:** all'ultimo giro una pila di fiches trema, si piega e crolla sulla strada. Si spostano passandoci sopra e non rallentano.
6. **Chi resta appoggiato a un oggetto** viene girato verso il lato libero, invece di restare fermo fino a cinque secondi.
7. **CPU:** nelle curve non finisce più quasi sempre nell'olio che ha davanti. Nei risultati, chi era nel canale del biliardo aveva 12–14 secondi di troppo.
8. **Garage:** sfondo chiaro "Fiamma" con pedana e ombra per tutte le 20 auto e le livree. Le immagini delle auto sono le stesse.
9. **Caricamento.** Il menu scarica il 3D e le sue auto prima delle immagini del Garage, così la prima gara non le aspetta. Una gara 3D non scarica più le
   auto in 2D. I file non cambiati non si riscaricano: chi torna dopo più di un'ora passa da 16 MB a meno di mezzo. Il codice viaggia compresso, da 3 MB a 1.
10. **Memoria.** Ogni cambio di circuito in 3D lasciava in memoria quello di prima. Ora no: dopo tredici gare di fila è uguale a dopo la prima.

Dettagli in `docs/PALCO-3D-R1.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc10` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC10`.
5. Chi usava la copia offline deve riscaricarla (113 MB): quella vecchia viene eliminata da sola.

## Da provare sul telefono

- **Garage:** passare in fretta da un'auto all'altra, girare fra le pagine, aprire una livrea.
- **Colazione Turbo, gara veloce:** saltare dal pane, anche prendendolo di lato; cadere apposta una volta. Le auto si distinguono? Le ruote restano sopra?
- **Box di Biliardo, gara veloce:** la pila di fiches all'inizio del terzo giro si vede e si sente?
- Poi Impostazioni → Diagnostica → **Esporta tutte le gare**. Ora dentro c'è anche quanto ci mette ogni parte del caricamento 3D.

## Test eseguiti

- `npm run build`: PASS, 2333 file. Manifest offline `eb0a010f5ef408391568`, uguale dopo due build.
- `npm test`: 140 unitari, più server gara, gateway, online R45, golden, D-pad, repliche di Carriera e cloud. Barriera righe: PASS.
- Browser: 198 controlli, 8 di Carriera, 8 dal vivo e 17 del palco 3D. CI GitHub: vedi la scheda del progetto.
- **2D invariato:** stessa gara, stessi dadi e stessi comandi in RC9 e RC10: posizioni identiche in sette prove.
- **Carriera:** 31 gare registrate con le versioni precedenti e rigiocate con i file di RC10: posizioni uguali e valide. Chi ha gare in attesa non le perde.
- **Guasti messi apposta** nelle regole nuove: scoperti dai test, tranne uno che dà lo stesso risultato.
- **Garage:** cambio rapido, rete lenta, livree, giro completo, dal 568 × 320 al tablet. Le immagini delle auto sono le stesse, byte per byte.
- Palco 3D, CPU, ruote, memoria e caricamenti: numeri in `docs/PALCO-3D-R1.md`.
- **Non fatto:** iPhone e Android reali con RC10, un quarto d'ora di gioco su un telefono (calore, batteria), gare online con persone vere, ascolto umano dei
  suoni nuovi.

## Se qualcosa non va

Rimettere `deploy-r45-clean-rc9` e riavviare. I dati sono compatibili.
