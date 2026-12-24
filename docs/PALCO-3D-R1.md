# Palco 3D R1 — Colazione Turbo in 3D dentro il gioco

Stato: **in prova**, da RC8. Si sceglie in Gara veloce → Colazione Turbo → Vista. Di partenza resta la 2D.

## La decisione

Il 3D **disegna la gara del gioco**, non ne corre una sua. Fisica, CPU, power-up, giri, tagli di curva, ripartenze, latte, zucchero e
marmellata sono quelli di sempre, a 60 passi al secondo. Il palco legge la gara e la mostra. Per questo:

- il server non fa niente in più, e la gara online non cambia;
- se il telefono non regge o perde WebGL, la stessa gara prosegue in 2D senza interrompersi;
- per portare in 3D un altro circuito basta il suo aspetto: regole, CPU e diagnostica ci sono già.

La prima prova (la pagina fuori dal gioco) aveva un motore proprio. Da lì venivano quattro dei cinque difetti segnalati il 24/12: valori di
guida non calibrati, muri invisibili, strada chiusa dopo l'arancia, nessun limite di tempo fuori pista.

## Che cosa cambia nella gara con la vista 3D

`src/client/main/tracks/70-regole-3d.js`. Vale solo se esiste `race.regole3d`: gara veloce, circuito supportato, vista 3D. Coppe, allenamento,
Carriera, prova a tempo, eliminazione e online restano in 2D.

1. **I cordoli si sentono.** Di striscio respingono e frenano un poco. Di petto si scavalcano: si perde velocità e il pezzo vola via per sei
   secondi. Il taglio lo giudica il gioco, come sempre (`junction-cut`, `wide-corner`, …).
2. **La scorciatoia si apre al secondo giro**, quando il pane atterra. Prima ci sono i crostini, e la CPU lo sa.
3. **Fuori pista:** tre secondi per rientrare, uno se si è lontani, poi si riparte dalla strada (`fuori-3d`). Oltre l'orlo della tovaglia si
   riparte subito (`bordo-3d`).
4. **Ripartenza vicino al traguardo:** almeno 340 pixel prima della linea. Vedi "Trovato provando".
5. **Oggetti solidi:** quelli che si vedono in 3D.

## File

| File | Compito |
|---|---|
| `palco3d/gioco.js` | La porta: `window.TTRPalco3D` (prepara, passo, disegna, esci, smonta, diagnosi) |
| `palco3d/motore/` | Disegno, luci, telecamera ad angolo fisso, auto, effetti. Vale per ogni circuito |
| `palco3d/colazione-turbo/` | Aspetto del circuito. `stato.js` traduce la gara, sola lettura |
| `palco3d/strumenti/costruisci.sh` | Fa `assets/main/palco3d/palco3d.js` (serve esbuild e three.js r170) |
| `palco3d/strumenti/cordoli.mjs` | Fa `70a-cordoli-colazione.js`: gli stessi cordoli per il disegno e per la regola |
| `assets/main/palco3d/auto/*.bin` | Le 20 vetture dello studio, circa 3.000 triangoli l'una (Tuono 6.600) |
| `src/client/main/tracks/70-regole-3d.js` | Le regole qui sopra |

Agganci nel gioco: caricamento (`07-results-loading`), avvio (`08`), bordo (`09`), passo di gara (`10`), opzione (`11`), disegno (`13`),
fotogrammi (`14`), diagnostica (`01-…-04`). Dopo ogni modifica in `palco3d`: `costruisci.sh`, `cordoli.mjs`, impronte in
`config/runtime-map.json`, manifesto offline. Un test se ne accorge se manca un passaggio.

## Cordoli di Colazione

288 pezzi sulle briciole del gioco: 80% cereali (anelli, stelle, palline di cacao, cuscinetti). Il resto: macaron alla partenza, chicchi di
caffè nel curvone della tazza, lamponi e mirtilli alla marmellata, fette d'arancia all'arancia. Al terzo giro cadono mandorle. Mandorle e mirtilli
sparsi sulla strada si spostano ma non rallentano: **i cereali sono cordoli, tutto il resto è scena**.

## Diagnostica

"Esporta tutte le gare" contiene `vista3D`: fotogrammi al secondo e distribuzione dei tempi, cambi di qualità, scheda grafica, chiamate e
triangoli, colpi ai cordoli, ripartenze, e la guida cinque volte al secondo (posizione, velocità, sterzo, deriva). Niente dati personali.

## Peso

Codice 621 KB, vetture da 88 a 230 KB. Una gara a quattro scarica circa 1,2 MB in più, a otto 1,6 MB; una gara in 2D ne scarica 27,5. Si
scaricano solo se si sceglie il 3D. La copia offline passa da 110 a 113 MB.

## Prove

- **Stessa gara in 2D fra RC7 e RC8**, stessi dadi e stessi comandi: posizioni identiche in Colazione (gara, eliminazione, prova a tempo), Box,
  Bagno, Desk. Carriera dal vivo uguale alla replica.
- **Linea interna dell'arancia:** 2,7–3,2 s in 2D e in 3D, nessun urto.
- **CPU in 3D:** 47 gare a 4, 6 e 8 auto, tutte le difficoltà: arrivano tutte. Tempi come in 2D a Facile e Media; a Difficile 60,1 s di media contro
  58,2, perché al primo giro la scorciatoia è chiusa.
- **Pilota sbadato:** 28 gare con 484 errori voluti: sempre all'arrivo, mai più di 3,1 s fuori, mai tre ripartenze di fila.
- **Derapata:** pilota inesperto oltre 8° per il 45% del tempo, esperto per il 5–8%: come in 2D.
- **Telecamera:** angolo fisso (48°, campo 31); in 90 s di guida sporca lo scatto massimo fra due passi è 0,16 unità, dopo una ripartenza.
- **Le auto si vedono:** stacco medio dalla strada 50–73 per 17 vetture su 20. Volt, Titan e Metrocab, chiare come la tovaglia, 45–46 con un
  contorno più spesso.
- **WebGL tolto a metà gara:** la stessa gara continua in 2D. Senza WebGL2 il gioco lo scrive e corre in 2D.
- **Non fatto:** telefoni veri con questa versione. Il prototipo teneva 59 fotogrammi al secondo sull'iPhone del proprietario.

## Trovato provando

- **Il server rifiutava i modelli.** `r45-real-play-static.cjs` risponde 404 ai tipi di file che non conosce, e `.bin` mancava: in locale andava, su
  Altare no. Aggiunto, con un test che usa il vero gestore del server.
- **Giro perso, difetto del gioco di sempre.** Dopo una ripartenza l'auto è protetta per 1,1 s e in quel tempo il traguardo non conta. A gas pieno sono
  260 pixel: chi riparte più vicino alla linea perde il giro. In 3D è corretto. In 2D no: vedi `KNOWN-ISSUES.md`.

## Limiti

- Solo Colazione Turbo. Le livree speciali non si vedono: l'auto ha i colori di serie.
- Oltre i 160 caratteri restano due righe di programma grafico in `mondo.js`: spezzarle cambierebbe il testo.
- three.js r170 è MIT: la licenza è in `assets/palco3d/LICENZA-three.txt` e in testa al file costruito. Vanno lasciate.
