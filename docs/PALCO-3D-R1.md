# Palco 3D R4 — Colazione Turbo, Box di Biliardo e Desk Drift in 3D dentro il gioco

Stato: **in prova**, da RC8 (Colazione), RC9 (Biliardo) e RC11 (Desk Drift). Le gare veloci su questi tre circuiti sono in 3D, senza niente da scegliere.
R4 è la versione di RC11.

## La direzione, decisa dal proprietario il 24/12/2026

Il gioco va **tutto in 3D**, senza un'opzione 2D/3D. Non si fa più grafica 2D nuova. Si portano in 3D gli altri nove circuiti, uno alla volta, sui
tracciati di oggi; poi Carriera, coppe, online e livree speciali passano al 3D insieme e il 2D si toglie. Fino ad allora il 2D resta per quello che non
è ancora pronto e come ripiego automatico sui telefoni senza WebGL2. I circuiti Legends vengono dopo, direttamente in 3D. L'unica cosa che poteva
cambiare la direzione era una gara a otto auto non fluida sull'iPhone del proprietario: provata con RC9, 59,3–59,6 fotogrammi al secondo in sei gare.

## Come è fatto

Il 3D **disegna la gara del gioco**, non ne corre una sua. Fisica, CPU, power-up, giri, tagli di curva, ripartenze ed eventi del circuito sono quelli di
sempre, a 60 passi al secondo. Il palco legge la gara e la mostra. Per questo:

- il server non fa niente in più, e la gara online non cambia;
- se il telefono non regge o perde WebGL, la stessa gara prosegue in 2D senza interrompersi;
- per portare in 3D un altro circuito serve il suo aspetto: regole, CPU e diagnostica ci sono già.

## Regole di gara in più

`src/client/main/tracks/70-regole-3d.js`. Valgono solo se esiste `race.regole3d`: gara veloce su un circuito che ha il 3D. Coppe, allenamento, Carriera,
prova a tempo, eliminazione e online restano in 2D e sono identici passo per passo. Le differenze fra circuiti stanno nella tabella `CIRCUITI`.

1. **Cordoli bassi e radi.** Pezzi singoli, uno ogni 1,25–1,75 lunghezze d'auto, alti meno di mezza auto. Di striscio (sotto i 50 px/s verso il pezzo)
   accompagnano e frenano appena; oltre, si scavalcano perdendo il 2,5% di velocità e il pezzo vola via per sei secondi. Il taglio di curva lo giudica
   il gioco, come sempre.
2. **La scorciatoia all'inizio è chiusa** e si apre con un evento che si vede e si sente. La CPU lo sa.
3. **Fuori pista (Colazione):** tre secondi per rientrare, uno se si è lontani, poi si riparte dalla strada (`fuori-3d`). Oltre l'orlo della tovaglia si
   riparte subito (`bordo-3d`). Sul biliardo e sulla scrivania ci pensano le regole del gioco: sponde, buche, `box-route-cut`, `desk-route-cut`.
4. **Ripartenza vicino al traguardo:** almeno 340 pixel prima della linea. Vedi "Trovato provando".
5. **Oggetti solidi:** quelli che si vedono in 3D, ponte della colazione compreso. Vedi "Quello che si vede è quello che vale".
6. **Appoggiati a un oggetto fermo:** da ferma un'auto sterza pochissimo. Dopo 0,2 s gira da sola verso il lato libero, o verso quello scelto da chi guida
   (`libera`). Vale anche per la CPU.
7. **All'ultimo giro cade qualcosa** (`pioggia`): sette mandorle sono già in strada e ne cadono undici; sul biliardo crolla una pila di dodici fiches; sulla
   scrivania si rovescia il portapenne e nove matite rotolano attraverso il rettilineo. La regola decide quando e fa il rumore, che sente solo chi è
   vicino. È scena: le auto le spostano e non rallentano.
8. **L'olio e la CPU** (`schiva`). Il gioco cerca una via libera lungo una linea dritta: in curva esce di strada, non ne trova, rallenta e ci finisce dentro.
   In 3D la CPU media e difficile cerca il varco lungo la strada. Cambia dove mira, non la macchina.
9. **Tempi stimati nei risultati:** chi è nel canale del biliardo quando la gara finisce riceve il tempo che farebbe davvero. Prima 12–14 s di troppo.

## Quello che si vede è quello che vale

- **Ponte della colazione.** In 2D si sale solo con tutta l'auto entro 35 pixel dall'asse, e si cade a 44 dal cartone. In 3D pane e cartone si vedono larghi
  56 per parte: chi stava fra 22 e 56 passava dentro. Ora si sale, si salta, si atterra e si cade secondo `PONTE.mezza` di `pista.js`. Chi prende il pane o il
  cartone con mezza auto viene accompagnato su. Di fianco sono pareti. Chi cade scivola accanto e dopo un secondo riparte dal bivio (`ponte-3d`).
- **Quattro ruote.** `appoggio.js` legge dal modello dove tocca terra. A terra il corpo segue il suolo sotto le ruote; in volo segue la traiettoria e si
  raddrizza prima di toccare. Poi si alza quanto basta: nessuna ruota sta mai sotto ciò che si vede.
- **Facce.** I modelli dello studio non hanno un verso e la scheda grafica salta le facce girate al rovescio. `strumenti/auto` le gira tutte verso l'esterno;
  un test guarda ogni auto da otto lati.
- **Contorno.** Ogni auto lascia il suo numero nella maschera (stencil) e il contorno si disegna solo fuori dalla propria sagoma.

| | Colazione Turbo | Box di Biliardo | Desk Drift |
|---|---|---|---|
| Cordoli | 145 pezzi: 77% cereali, poi macaron, chicchi di caffè, frutti di bosco, fettine d'arancia | 159 pezzi: 80% fiches, poi tappi, noccioline, dadi | 222 pezzi: 80% graffette, poi puntine, mollette, gommine, trucioli di matita |
| Scorciatoia chiusa da | Manca la fetta di pane: il cartone di succo è un muro e i cereali continuano davanti | La biglia 15 in bilico sulla buca d'oro | Un elastico teso: il righello è girato di lato e sotto c'è un lago d'inchiostro |
| Si apre | Primo a metà del secondo giro | Primo che comincia il secondo giro | Primo a un quinto del secondo giro, prima del bivio |
| Come | Il pane salta dal tostapane, atterra e soffia via i cereali | La stecca colpisce la bianca, che salta la corsia, manda in buca la 15 e torna al suo posto | Salta la puntina, l'elastico tira, il righello sbatte al suo posto, si inarca sopra il lago e vibra |
| Si sente | Molla e campanellino, tonfo e briciole | Colpo di stecca, biglia contro biglia, caduta in buca e rotolio | Schiocco della puntina, elastico, colpo secco e vibrazione che si stringe |

Prove sulla chiusura del biliardo: 228 tentativi di entrare nella buca d'oro da ogni lato dell'angolo, tirando dritto per tre secondi. Chiusa: nessuno
entra, il più vicino resta a 89 pixel dal centro. Aperta: 221 entrano.

## Box di Biliardo

Tracciato, buche, stecche, triangolo, gessi, biglie e colpi di stecca sono letti dai file del gioco. In più, solo da vedere:

- **Il canale.** Chi cade nella buca d'oro corre dentro la sponda nord, in un canale aperto come quello del ritorno delle biglie, e salta fuori dalla buca
  azzurra. Dura quanto il passaggio di sempre (3,9 s). Con più auto dentro si vedono correre in fila. La telecamera le segue senza scatti.
- **I colpi del gioco:** la stecca arriva dall'alto, prende la mira per 1,25 s e colpisce la bianca. Se passa un'auto il gioco annulla il tiro e la stecca
  risale.
- **Le buche sbagliate:** per 0,4 s si vede l'auto cadere, poi riparte dalla strada come prima.
- **Frecce** d'oro e azzurre alle buche della scorciatoia: spente finché è chiusa, poi accese. Niente parole e niente marchi; i numeri sulle biglie sì.

## Desk Drift

Percorso, gomme, matite, evidenziatori, temperini, vuoto, sgabello e i due righelli sono letti dai file del gioco. Le regole che servono solo qui stanno in
`src/client/main/tracks/70c-scrivania-3d.js`; per gli altri circuiti il gioco non le interroga (`TTRRegole3D.di`).

- **Il vuoto.** Dov'era il quadrato scuro la scrivania finisce davvero: righello, sgabello, righello, e sotto il pavimento. Si cade dove il gioco dice che
  si cade, più dove finisce il legno: 1,4 secondi, tonfo compreso, poi si riparte da prima del vuoto. Sul panno e sulla tovaglia si riparte subito.
- **La scorciatoia** è un righello d'acciaio flessibile che scavalca un lago d'inchiostro. Chi esce di lato dove è alto affonda (1,05 s) e riparte prima
  del bivio; chi esce dove poggia sul legno non perde niente. L'arco che si vede è quello che regge le ruote, anche mentre vibra.
- **L'elastico** che la chiude ributta indietro chi ci finisce contro.
- **La CPU sul vuoto.** Il pilota del 2D segue il centro della strada, che taglia l'angolo dello sgabello, e non guarda chi ha davanti: nella calca del primo
  giro qualcuno finiva di sotto, e chi scivolava sull'olio ci ricadeva fino a cinque volte. In 3D si passa in fila lungo una linea sola; dove si passa uno
  alla volta una macchia d'olio la porta via il primo che ci scivola.
- **Macchie d'inchiostro e palle di carta** le decide il gioco. Due avrebbero galleggiato sul vuoto: in 3D cadono sul legno. L'inchiostro lo versa una
  stilografica, con due secondi di avviso; una delle palle finisce nel lago e affonda.
- **Il portapenne** rovesciato resta coricato fuori dalla strada e continua a fermare chi ci va contro.
- **La luce** va dal pomeriggio alla sera: alla fine sono accesi la lampada e la tastiera. La sveglia segna le quattro al via e le otto e mezza all'arrivo,
  la calcolatrice conta i secondi, tre tasti fanno da semaforo. Niente parole sugli oggetti: i tasti sono senza lettere, i numeri su righelli, base da
  taglio, sveglia e calcolatrice ci sono.

## Se qualcosa copre l'auto

Chi gioca si vede anche dietro una biglia o una tazza: compare la sua sagoma nel colore della freccia. Conta solo ciò che sta almeno una lunghezza d'auto
più vicino alla telecamera, così una sponda bassa non la accende.

## Suoni

`70b-suoni-3d.js`: suoni calcolati con le formule la prima volta che servono, nessun file e nessun campione di altri. `05-audio.js` li cerca lì per nome.
La biglia in buca è il più forte: 0,24 di livello contro 0,04 di un bonus raccolto.

## File

| File | Compito |
|---|---|
| `palco3d/gioco.js` | La porta: `window.TTRPalco3D` (prepara, passo, disegna, esci, smonta, diagnosi) ed elenco dei circuiti |
| `palco3d/motore/` | Vale per ogni circuito: disegno, luci, telecamera, auto, effetti, cordoli, traduzione della gara (`stato.js`) |
| `palco3d/colazione-turbo/`, `palco3d/box-di-biliardo/`, `palco3d/desk-drift/` | Un circuito: `pista` misure, `cordoli` bordo, `arte` tele, `mondo` forme, `mosse` animazioni, `scena` luci, `stato` eventi, `circuito` indice |
| `palco3d/strumenti/costruisci.sh` | Fa `assets/main/palco3d/palco3d.js` (serve esbuild e three.js r170) |
| `palco3d/strumenti/cordoli.mjs` | Fa `70a-cordoli-*.js`: gli stessi cordoli, larghezze e posti per il disegno e per la regola |
| `palco3d/strumenti/auto/` | Dai modelli dello studio ai file `.bin`. I modelli non stanno nel repository |
| `assets/main/palco3d/auto/*.bin` | Le 20 vetture dello studio, circa 3.000 triangoli l'una (Tuono 6.600) |
| `src/client/main/tracks/70-regole-3d.js`, `70b-suoni-3d.js`, `70c-scrivania-3d.js` | Regole di tutti, suoni, regole della sola scrivania |

Agganci nel gioco: caricamento (`07-results-loading`), avvio (`08`), bordo (`01`, `09`), passo di gara (`10`), disegno (`13`), fotogrammi (`14`),
diagnostica (`01-…-04`), CPU (`07c`: non tenta una scorciatoia chiusa). Dopo ogni modifica in `palco3d`: `costruisci.sh`, `cordoli.mjs`, impronte in
`config/runtime-map.json`, manifesto offline. Un test se ne accorge se manca un passaggio.

**Per aggiungere un circuito:** una cartella in `palco3d/`, una riga in `gioco.js`, una in `cordoli.mjs`, un blocco in `CIRCUITI`.

## Diagnostica

"Esporta tutte le gare" contiene `vista3D`: fotogrammi al secondo e distribuzione dei tempi, cambi di qualità, scheda grafica, chiamate e triangoli, colpi
ai cordoli, ripartenze, e la guida cinque volte al secondo (posizione, velocità, sterzo, deriva). Niente dati personali.

## Peso

Codice 739 KB (227 compresso), vetture da 84 a 233 KB (circa 58 compresse). Il menu scarica codice e 20 auto, 1,4 MB, prima delle immagini del Garage;
dopo, una gara 3D scarica solo i suoi suoni. Le auto in 2D si chiedono solo se il 3D non parte o si ferma. La copia offline è di 113 MB.

| Con otto auto | Colazione Turbo | Box di Biliardo | Desk Drift |
|---|---|---|---|
| Chiamate | 237 | 176 | 105–163 |
| Triangoli | 333 mila | 283 mila | 285–313 mila |
| Forme e tele | 7,5–9,2 MB e 20–24 MB per i primi due | | 6,8 MB e 23,5 MB, più 3,6 MB di velo |
| Codice compresso che aggiunge | | 14 KB | 27 KB, 7 oltre la misura qui sotto |

**Memoria grafica.** Il grosso sono le immagini a schermo intero: circa 115 MB a qualità piena sull'iPhone del
proprietario (1852 × 806 punti, quattro campioni; calcolato, non misurato), molti meno alle qualità inferiori. Restano le stesse per ogni circuito.
C'è un palco solo alla volta: cambiando circuito il precedente si libera subito, e dopo ogni gara escono dalla memoria grafica le auto che non corrono
più. Fino a RC9 non era vero: ogni cambio di circuito lasciava in memoria il palco di prima, tela compresa, perché three.js tiene una forma in comune
fra tutti i palchi. Ora `chiudi` libera ogni forma e il test dal vivo conta i contesti grafici: deve restarne uno.

**Misura per i prossimi circuiti**, dai due già provati a 59 fotogrammi sull'iPhone: fino a 240 chiamate, 350 mila triangoli, 10 MB di forme, 25 MB di tele,
2 ms di lavoro per fotogramma (oggi 0,9–1,5), 20 KB compressi di codice.

## Prove di RC11

- **Stessa gara fra RC10 e RC11**, stessi dadi e stessi comandi: identiche otto prove in 2D (Desk Drift gara, prova a tempo ed eliminazione, Colazione,
  Biliardo gara ed eliminazione, Bagno, Garage Grid) e le due in 3D di Colazione e Biliardo. Le regole nuove toccano solo la scrivania.
- **Scorciatoia chiusa:** 296 tentativi di passare da ogni punto intorno al bivio, tirando dritto verso l'uscita. Nessuno sale sul righello e nessuno passa;
  il più vicino resta a 443 pixel. Aperta: in 182 salgono e 178 arrivano di là.
- **CPU in 3D**, primo arrivato: Facile 116–117 s, Media 112–113, Difficile 91–96 (in 2D 90–91). Arrivano tutte. A Difficile ogni auto prende il righello una
  o due volte: 25 passaggi in due gare, nessuno fallito e nessuno mentre è chiuso. Una caduta nel vuoto per gara, in 2D due o tre.
- **Pilota sbadato**, sei gare con 22–26 errori voluti ciascuna (22–34 in 2D): ripartenze da 109 in 2D a 71 in 3D, mai più di due di fila (in 2D cinque), mai più di 5,1 s
  senza avanzare (in 2D 45). Tutte finite; in 2D due gare perdono un giro.
- **Ruote sotto il suolo:** zero fotogrammi su 92 mila in strada e su 2 mila sul righello, anche mentre vibra.
- **Telecamera:** 48°, distanza 22, campo 31, sempre. Scatto massimo fra due passi 0,21 unità, alle ripartenze.
- **Le 20 auto** guardate una per una su legno, tappetino azzurro, base da taglio e con la luce della sera: si vedono tutte.
- **Un quarto d'ora di gare di fila** MEMORIA
- **Non fatto:** telefoni veri con RC11, ascolto umano dei suoni nuovi.

## Prove di RC10

- **Stessa gara in 2D fra RC9 e RC10**, stessi dadi e stessi comandi: identiche in sette prove. **Carriera:** diciannove gare registrate, tutte uguali e valide.
- **Ruote sotto il suolo di oltre 3 centesimi d'auto**, gare a otto: dopo un salto dal 25–30% dei fotogrammi a zero; sul ponte dal 15% a zero; in strada zero.
- **Facce al rovescio** su ciò che si vede: da 3–57% a meno dell'1% per tutte le auto.
- **Ponte:** a 35, 50 e −50 pixel dall'asse prima si veniva respinti, ora si passa; a 60 si viene accompagnati; a 72 si resta fuori.
- **Pilota sbadato**, sette gare per circuito: ripartenze da 52 a 35 su Colazione e da 23 a 18 sul biliardo; `stuck` da 12 a 4; la sosta più lunga da 32 a 4 s.
- **CPU a otto, Difficile:** biliardo, primo 65,7–68 s e media 70,3 (RC9 73,6); secondi persi nell'olio da 2,7 a 1,1 per auto. Colazione, primo 54–58 s, media
  59–60, come prima. Scorciatoia chiusa: nessuno passa.
- **Un quarto d'ora di gare di fila** senza ricaricare la pagina: tredici, a otto auto, i due circuiti alternati. Forme, tele, programmi grafici e nodi
  della pagina uguali dalla prima all'ultima; memoria del codice ferma a 35 MB, prima cresceva a ogni gara. È il computer di prova: calore e batteria di un
  telefono vero restano da provare.
- **Caricamento** con il server vero: prima gara 3D da 3,2 a 1,4 MB. Chi torna dopo più di un'ora scarica 0,45 MB fra menu e gara invece di 16.
- **Non fatto:** telefoni veri con RC10, ascolto umano dei suoni nuovi.

## Prove di RC8 e RC9

- **Stessa gara in 2D fra RC7 e RC9**, stessi dadi e stessi comandi: posizioni identiche in sette prove (Colazione gara ed eliminazione, Box gara, prova a
  tempo ed eliminazione, Desk, Bagno).
- **CPU sul biliardo in 3D:** tutte arrivano, nessuna ripartenza, nessuna entra al primo giro. Otto auto a Difficile: il primo arriva fra 65 e 67 s, in 2D fra
  61 e 66. **Su Colazione:** 53–60 s a Media e Difficile, nessuna ripartenza.
- **Pilota sbadato sul biliardo:** 7 gare e 139 errori voluti, 23 ripartenze (in 2D 29 con 134 errori); mai più di 1,7 s fuori, mai tre di fila.
- **Telecamera:** angolo fisso (48°, campo 31). Scatto massimo fra due passi 0,18 unità dopo una ripartenza, 0,02 nel canale.
- **Le auto si vedono:** sul panno stacco medio 55–91 per 19 vetture su 20, Retrosprint 48. Sulla tovaglia 50–73 per 17, Volt, Titan e Metrocab 45–46 con un
  contorno più spesso.
- **WebGL tolto a metà gara:** la stessa gara continua in 2D, con le biglie dove stavano. Senza WebGL2 il gioco lo scrive e corre in 2D.
- **iPhone del proprietario con RC9**, otto auto: 59,3–59,6 fotogrammi al secondo, mai più di due oltre 40 ms per gara, qualità mai abbassata. La prima gara
  3D ha aspettato 8 secondi, quasi tutti di rete: da qui l'ordine nuovo del caricamento.

## Trovato provando

- **Il server rifiutava i modelli.** `r45-real-play-static.cjs` risponde 404 ai tipi di file che non conosce, e `.bin` mancava: in locale andava, su
  Altare no. Aggiunto, con un test che usa il vero gestore del server.
- **Giro perso, difetto del gioco di sempre.** Dopo una ripartenza l'auto è protetta per 1,1 s e in quel tempo il traguardo non conta. A gas pieno sono
  260 pixel: chi riparte più vicino alla linea perde il giro. In 3D è corretto. In 2D no: vedi `KNOWN-ISSUES.md`.
- **Le stesse frecce, ma sotto una biglia:** la 7 sta in mezzo alla strada e chi ci passa dietro spariva. Da qui la sagoma.

## Limiti

- Solo tre circuiti, solo gare veloci. Le livree speciali non si vedono: l'auto ha i colori di serie.
- Oltre i 160 caratteri restano due righe di programma grafico in `colazione-turbo/mondo.js`: spezzarle cambierebbe il testo.
- three.js r170 è MIT: la licenza è in `assets/palco3d/LICENZA-three.txt` e in testa al file costruito. Vanno lasciate.
