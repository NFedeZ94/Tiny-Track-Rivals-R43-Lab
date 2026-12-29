# Palco 3D R7 — Colazione Turbo, Box di Biliardo, Desk Drift e Bagno Sprint in 3D dentro il gioco, anche online

Stato: **in prova**, da RC8 (Colazione), RC9 (Biliardo), RC11 (Desk Drift) e RC14 (Bagno Sprint). Le gare veloci su questi quattro circuiti sono in 3D, senza
niente da scegliere.
R4 è la versione di RC11: aggiunge Desk Drift sulla mappa S3.1 e la partenza con la telecamera già ferma sulle auto. R5 è quella di RC12: gli stessi tre
circuiti si corrono in 3D anche **online**. R6 è quella di RC13: CPU nuova, telecamera più lontana, vetture uguali di colore diverso, i dadi sul biliardo.
R7 è quella di RC14: Bagno Sprint sulla mappa finale R5-G4.1.

## La direzione, decisa dal proprietario il 24/12/2026

Il gioco va **tutto in 3D**, senza un'opzione 2D/3D. Non si fa più grafica 2D nuova. Si portano in 3D gli altri otto circuiti, uno alla volta, sulle mappe
finali del proprietario (pacchetto dei 16 circuiti, 25/12/2026); poi Carriera, coppe, online e livree speciali passano al 3D insieme e il 2D si toglie. Fino ad allora il 2D resta per quello che non
è ancora pronto e come ripiego automatico sui telefoni senza WebGL2. I circuiti Legends vengono dopo, direttamente in 3D. L'unica cosa che poteva
cambiare la direzione era una gara a otto auto non fluida sull'iPhone del proprietario: provata con RC9, 59,3–59,6 fotogrammi al secondo in sei gare.

## Come è fatto

Il 3D **disegna la gara del gioco**, non ne corre una sua. Fisica, CPU, power-up, giri, tagli di curva, ripartenze ed eventi del circuito sono quelli di
sempre, a 60 passi al secondo. Il palco legge la gara e la mostra. Per questo:

- le gare veloci non toccano il server; quelle online hanno una loro parte, descritta in "Online";
- se il telefono non regge o perde WebGL, la stessa gara prosegue in 2D senza interrompersi;
- per portare in 3D un altro circuito serve il suo aspetto: regole, CPU e diagnostica ci sono già.

## La partenza

La telecamera guarda il circuito da lontano e scende sulle auto **prima** del conto alla rovescia: `race.intro3d` parte da 2,8 secondi e finché non è a
zero la gara sta ferma, senza luci e senza segnale acustico. A 2,63 secondi la telecamera è al suo posto e non si muove più; la prima luce si accende a
2,80. Con "riduci movimento" non c'è discesa. Le gare in 2D partono come sempre.

## Regole di gara in più

`src/client/main/tracks/70-regole-3d.js`. Valgono solo se esiste `race.regole3d`: gara veloce, o gara online semplice, su un circuito che ha il 3D. Coppe,
allenamento, Carriera, prova a tempo, eliminazione, classificate ed eventi restano in 2D e sono identici passo per passo. Le differenze fra circuiti stanno nella tabella `CIRCUITI`.

1. **Cordoli bassi e radi.** Pezzi singoli, uno ogni 1,25–1,75 lunghezze d'auto, alti meno di mezza auto. Di striscio (sotto i 50 px/s verso il pezzo)
   accompagnano e frenano appena; oltre, si scavalcano perdendo il 2,5% di velocità e il pezzo vola via per sei secondi. Il taglio di curva lo giudica
   il gioco, come sempre.
2. **La scorciatoia all'inizio è chiusa** e si apre con un evento che si vede e si sente. La CPU lo sa.
3. **Fuori pista (Colazione):** tre secondi per rientrare, uno se si è lontani, poi si riparte dalla strada (`fuori-3d`). Oltre l'orlo della tovaglia si
   riparte subito (`bordo-3d`). Sugli altri circuiti ci pensano le regole del gioco: sponde, buche, `box-route-cut`, `desk-route-cut`, `bath-route-cut`.
4. **Ripartenza vicino al traguardo:** almeno 340 pixel prima della linea. Vedi "Trovato provando".
5. **Oggetti solidi:** quelli che si vedono in 3D, ponte della colazione compreso. Vedi "Quello che si vede è quello che vale".
6. **Appoggiati a un oggetto fermo:** da ferma un'auto sterza pochissimo. Dopo 0,2 s gira da sola verso il lato libero, o verso quello scelto da chi guida
   (`libera`). Vale anche per la CPU.
7. **All'ultimo giro cade qualcosa** (`pioggia`): quattro mandorle sono già in strada e ne cadono sei (prima sette e undici: la strada si riempiva troppo,
   dice il proprietario); sul biliardo crolla una pila di dodici fiches; sulla scrivania si rovescia il portapenne e nove matite rotolano attraverso il rettilineo; nel bagno si
   rovescia un barattolo e trentotto perle scendono verso l'acqua. La regola decide quando e fa il rumore, che sente solo chi è vicino. È scena: le auto le
   spostano e non rallentano.
8. **La CPU ha un suo pilota.** Vedi "Come guida la CPU". `schiva` resta per i momenti in cui guida quello di sempre.
9. **Tempi stimati nei risultati:** chi è nel canale del biliardo quando la gara finisce riceve il tempo che farebbe davvero. Prima 12–14 s di troppo.

## Online

**Il server corre, il telefono disegna.** Per queste gare il server usa i file che manda al telefono (`race/r45-palco-engine.cjs`): stesse regole, mappe e CPU
delle gare veloci, da una sola fonte. Le modifiche che gli servono sono esatte, testo per testo: se il file del sito cambia e una non si ritrova più, il
server lo scrive e corre in 2D. Lo ricorda anche un test, prima del rilascio. Il motore di sempre (`engine.cjs`) non è toccato.

- **Quando.** `race/service/palco.cjs`: gara semplice, circuito 3D, e **tutti** i piloti in sala l'hanno chiesto. Il telefono lo chiede entrando
  (`palco3d: 2` nel messaggio `snapshot_mode`) se il server offre `palco3d_v2` e lui ha WebGL2. La risposta sta nel messaggio di partenza. Pagine vecchie e
  server vecchi si capiscono lo stesso, e corrono in 2D. Il numero sale con ogni circuito aggiunto (`VERSION`, `PALCO_V`): una pagina di prima non conosce la
  strada nuova e la disegnerebbe sbagliata.
- **Che cosa arriva in più**, in ogni stato: `r3` con quanto manca alla fine della discesa della telecamera (`i`), l'ora in cui si apre la scorciatoia
  (`m`), quella dell'ultimo giro (`p`), i cordoli presi, numerati (`k`). Per auto, solo quando non sono zero: protezione dopo una ripartenza, liquido
  sotto le ruote, saltello, tuffo.
- **Il telefono non decide niente** (`13b-palco-online.jsfrag`). `TTRRegole3D.segui` fa svolgere scorciatoia e ultimo giro dalle ore del server, con gli stessi
  suoni. Gli avversari si disegnano qualche decina di millesimi nel passato: quello che li riguarda, cordoli compresi, si vede in quel momento. La propria auto sente
  i cordoli e il cavo con le stesse regole, senza conseguenze: velocità e direzione le dice il server.
- **Un palco solo:** quello della pagina principale si smonta quando quella online ne prepara uno, e il suo se ne va quando si chiude.
- **Se il 3D sparisce** la gara prosegue in 2D sulla stessa mappa; ciò che il server considera solido e il 2D non disegna è un disco.
- **Interruttori:** `TTR_PALCO_ONLINE=0` spegne il 3D online; `TTR_SOLO_PRIVATE=1`, spenta di serie, fa partire una sala privata con un pilota solo.
- **Nel rapporto** (`vista3D` delle gare online): chi ha sentito prima i cordoli della propria auto, telefono o server, e di quanto.

## Quello che si vede è quello che vale

- **Ponte della colazione.** In 2D si sale solo con tutta l'auto entro 35 pixel dall'asse, e si cade a 44 dal cartone. In 3D pane e cartone si vedono larghi
  56 per parte: chi stava fra 22 e 56 passava dentro. Ora si sale, si salta, si atterra e si cade secondo `PONTE.mezza` di `pista.js`. Chi prende il pane o il
  cartone con mezza auto viene accompagnato su. Di fianco sono pareti. Chi cade scivola accanto e dopo un secondo riparte dal bivio (`ponte-3d`).
- **Quattro ruote.** `appoggio.js` legge dal modello dove tocca terra. A terra il corpo segue il suolo sotto le ruote; in volo segue la traiettoria e si
  raddrizza prima di toccare. Poi si alza quanto basta: nessuna ruota sta mai sotto ciò che si vede.
- **Facce.** I modelli dello studio non hanno un verso e la scheda grafica salta le facce girate al rovescio. `strumenti/auto` le gira tutte verso l'esterno;
  un test guarda ogni auto da otto lati.
- **Contorno.** Ogni auto lascia il suo numero nella maschera (stencil) e il contorno si disegna solo fuori dalla propria sagoma.

| | Colazione Turbo | Box di Biliardo | Desk Drift | Bagno Sprint |
|---|---|---|---|---|
| Cordoli | 145 pezzi: 77% cereali, poi macaron, chicchi di caffè, frutti di bosco, fettine d'arancia | 159 pezzi: 80% fiches, poi tappi, noccioline, dadi | 228 pezzi: 80% graffette, poi puntine, mollette, gommine, trucioli di matita | 155 pezzi: 81% bolle di sapone, che scoppiano, poi perle da bagno colorate |
| Scorciatoia chiusa da | Manca la fetta di pane: il cartone di succo è un muro e i cereali continuano davanti | La biglia 15 in bilico sulla buca d'oro | Un elastico teso: il righello è girato di lato e fra le due rampe c'è un lago d'inchiostro | Una papera di gomma di traverso all'imbocco; dietro c'è solo acqua |
| Si apre | Primo a metà del secondo giro | Primo che comincia il secondo giro | Primo a un quinto del secondo giro, prima del bivio | Primo in vista del bivio, al secondo giro |
| Come | Il pane salta dal tostapane, atterra e soffia via i cereali | La stecca colpisce la bianca, che salta la corsia, manda in buca la 15 e torna al suo posto | Salta la puntina, l'elastico tira e il righello batte sulle due rampe | Si apre il rubinetto, la corrente porta via la papera e la schiuma sale fino a fare da ponte |
| Si sente | Molla e campanellino, tonfo e briciole | Colpo di stecca, biglia contro biglia, caduta in buca e rotolio | Schiocco della puntina, elastico, colpo secco del legno sulla gomma | Manopola e scroscio, la papera che squittisce, la schiuma che frizza |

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
- **I dadi** (RC13, `dadi.js`). Al secondo giro, 3,4 secondi dopo il colpo di stecca, due dadi arrivano da fuori tavolo, rimbalzano sul panno e rotolano
  sulla curva di destra, dove passano tutti. Si fermano su una faccia; chi li prende li fa schizzare via e non rallenta. Se finiscono in una buca
  spariscono. Sono scena: ogni telefono li calcola per conto suo, e in due telefoni possono fermarsi in punti un po' diversi. Lo schiocco si sente solo da
  vicino: chi sposta le cose lo scrive in `g.rumori`, `gioco.js` lo suona.

## Desk Drift

**La mappa è la S3.1 del proprietario** (`TTR-Desk-Drift-S3.1-per-Claude.zip`), portata com'era in `16c-desk-drift-s31.js`: percorso, larghezze, ripiani,
passerella, oggetti e contatti. La usano solo le gare in 3D. Le altre modalità restano sulla mappa di prima, che non è stata toccata:
`TTRRegole3D.mappa(id, si)` sceglie, una volta per gara, come per il bagno. Le regole che servono solo qui stanno in `70c-scrivania-3d.js`; per gli altri circuiti il gioco non
le interroga (`TTRRegole3D.di`).

- **Il vuoto.** Due righelli larghi portano a due ripiani uniti da una passerella; in mezzo si vede il pavimento, con tappeto e gatto. Si cade dove finisce il
  legno che si vede: 1,4 secondi, tonfo compreso, poi si riparte da prima del vuoto.
- **La scorciatoia** è un righello di legno dritto e rigido, come ha chiesto il proprietario: non si piega e non oscilla. Poggia su due rampe fatte di
  gomme da cancellare, rossa e blu, che servono per salire e scendere. Sotto c'è un lago d'inchiostro, uscito da un calamaio di ceramica rovesciato. Chi
  esce di lato affonda (1,05 s) e riparte prima del bivio. Di fianco e da dietro le rampe sono pareti.
- **L'elastico** che la chiude ributta indietro chi ci finisce contro. Finché tira, il righello sta di lato fuori dalle rampe.
- **Il cavo del mouse e l'anello elastico** fanno fare un saltello, con i contatti e le altezze della mappa. In volo l'auto non tocca niente, poi atterra con un
  po' di polvere. Il rotolo di nastro scappa via, le gomme ferme ributtano indietro, il temperino ferma.
- **La CPU** su righelli, ripiani e passerella passa in fila e frena prima delle due svolte. La guida della mappa (`desk.plan`) a Difficile prova dieci
  manovre per volta, cinque millesimi di secondo per auto: troppo per un telefono con sette CPU. Una macchia d'olio dove si passa uno alla volta la porta
  via il primo che ci scivola.
- **Macchie d'inchiostro e palle di carta** le decide il gioco, dove cadono lo dice la mappa. L'inchiostro lo versa una stilografica, con due secondi di
  avviso.
- **Il portapenne** rovesciato resta coricato fuori dalla strada e continua a fermare chi ci va contro.
- **La luce** va dal pomeriggio alla sera: alla fine sono accesi la lampada e la tastiera. La sveglia segna le quattro al via e le otto e mezza all'arrivo,
  i tasti della tastiera non fanno più da semaforo (il proprietario non lo vuole, 25/12/2026). Niente parole sugli oggetti: i tasti sono senza lettere, i
  numeri su righelli, squadre e sveglia ci sono.
- **Se il telefono perde WebGL** la gara prosegue in 2D sulla stessa mappa, con il disegno del pacchetto (`16d-desk-drift-s31-2d.js`).

## Bagno Sprint

**La mappa è la finale R5-G4.1 del proprietario** (dal pacchetto dei 16 circuiti), portata com'era in `17c-bagno-sprint-g41.js`: percorso, larghezze, spazzolino,
schiuma, spugna, cotone, asciugamano, saponette. La usano solo le gare in 3D; le altre modalità restano sulla mappa di prima, che non è stata toccata. Le
regole che servono solo qui stanno in `70f-bagno-3d.js`; il resto della strada lo giudica la mappa (`environment`).

- **Il lavabo** ha una conca vera: la strada scende dal labbro, gira attorno all'acqua e risale sull'asciugamano. Nell'acqua si affonda quando arriva sotto il centro
  dell'auto (1,05 s); chi ci è caduto dalla schiuma riparte da prima del bivio, gli altri da dove erano usciti di strada.
- **La scorciatoia** è un ponte di schiuma. La schiuma tiene due terzi dell'asfalto, come sulla mappa. Dai due capi, che poggiano sulla ceramica, si può scendere di
  lato: in fondo è la via più svelta per tornare in strada, e chi la usa bene guadagna un secondo e un quarto al giro. Finché è chiusa, chi si ferma all'imbocco
  riparte dopo tre secondi; il giro largo attorno all'acqua resta un taglio.
- **La papera** è di gomma: ributta indietro chi le va contro, dondola e squittisce. Poi galleggia dietro il ponte.
- **Lo spazzolino** è un passaggio obbligato, largo quanto si vede. La rampa ha due guide a imbuto che accompagnano al centro; di fianco è una parete. Chi esce di
  lato cade sulle piastrelle (0,95 s) e riparte da prima della rampa. Una macchia d'olio lì sopra la porta via il primo che ci scivola.
- **Spugna, cotone e pozza** rallentano, come sulla mappa; il dischetto di mezzo scivola via quando lo si urta (offline: online sta fermo, come decide la mappa). Il
  bastoncino fa fare un saltello, il bordo arrotolato dell'asciugamano un salto.
- **Il sapone:** una bolla scende, scoppia e lascia una chiazza su cui si gira. Uno dei due punti del gioco era l'asciugamano: lì ora cade più avanti.
- **Sotto lo spazzolino** la strada non è disegnata, perché lì non si passa. Le lampade davanti allo specchio restano accese: non fanno da semaforo.
- **Ultimo giro:** nel barattolo ci sono 58 perle ma ne escono 38, per non riempire la strada.
- **Se il telefono perde WebGL** la gara prosegue in 2D sulla stessa mappa, con la grafica G3 del proprietario (`17d-bagno-sprint-g41-2d.js`).

## Come guida la CPU

`70e-pilota-3d.js`, da RC13, in tutte le gare viste in 3D, offline e online. Il proprietario: «controlla i comportamenti della CPU per capire dove frenano e
migliorarla».

**Perché frenava.** Il limite di velocità in curva era calcolato come se l'auto dovesse restare al centro della strada. La strada è larga il triplo di un'auto:
chi gioca taglia la curva a gas pieno, e nei suoi storici la velocità è massima quasi ovunque. A Media sulla scrivania la CPU ci metteva 138 secondi, lui 102.

1. **Una traiettoria per circuito** (`70d-traiettorie.js`): una distanza dal centro ogni 14 pixel. Le ha cercate `strumenti/traiettorie.cjs` spostando un
   pezzetto alla volta e tenendo ciò che fa scendere il tempo, con il pilota vero, la fisica del gioco, il coltello e la marmellata. Ogni prova la guidano
   cinque piloti diversi. Se la strada cambia si rifà; se manca, il pilota ne tende una da solo.
2. **Il corridoio.** La traiettoria sta fra i cordoli, gira attorno agli oggetti fermi, resta a 30 pixel dal vuoto e dall'inchiostro. A colazione passa sulla
   lama del coltello, mai a sinistra.
3. **Si frena solo se serve:** ventidue volte al secondo prova a mente i prossimi 0,73 secondi con la fisica della propria auto. Se uscirebbe alza il piede, e
   se non basta frena.
4. **Il traffico:** sette volte al secondo sceglie da che parte passare fra auto, macchie d'olio, palle, latte e oggetti mobili. Va a prendere i bonus quando
   non ha niente in mano. Se per schivare serve sfiora i cordoli, ma non l'orlo dei tavoli.
5. **I livelli** cambiano la guida, mai la macchina: quanta della velocità massima si usa e quanto si stringono le curve. I piloti non sono tutti uguali: il più
   lento di ogni gara va dal 3 al 4,5% più piano del più veloce.
6. **Le cose che rallentano** (spugna, cotone, pozza: `molli`) la traiettoria le evita, ma per sfiorarne una non si frena: costa meno passarci sopra. Il corridoio
   per cui vale la pena frenare (`argini`) è solo quello di ciò che ferma o fa cadere.
7. **La strada della scorciatoia** (`corta`): dove il circuito la dà, chi ha scelto di prenderla la fa con lo stesso pilota e una traiettoria sua. Per ora il
   bagno. Altrove il pilota di sempre.
8. **Scorciatoie degli altri circuiti, salti, cadute, retromarcia e ripartenze** restano al pilota di sempre. Andando verso la buca o verso il pane questo gli fa solo girare
   attorno all'olio.

Costa al server circa il 20% in più per gara. Coppe, Carriera, eliminazione e gare in 2D non lo usano: lì la CPU è identica a prima.

## Vetture uguali, colori diversi

Se nella stessa gara c'è due volte la stessa vettura, il gioco dà già un secondo colore, ma lo si vedeva solo in classifica. Ora `palco.vernicia` ridipinge anche
il modello 3D, con la stessa funzione della classifica (`tintPixels`). `TTRRegole3D.tinte` dà colori diversi anche dalla quinta copia in poi. Tuono, Roccia,
Interceptor e Volt hanno la carrozzeria nera, grigia o bianca: la funzione cercava una tinta che non c'è e colorava i vetri. Adesso riconosce la carrozzeria
da quanto è grigia e chiara, in gara e in classifica.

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
| `palco3d/colazione-turbo/`, `box-di-biliardo/`, `desk-drift/`, `bagno-sprint/` | Un circuito: `pista` misure, `cordoli` bordo, `arte` tele, `mondo` forme, `mosse` animazioni, `scena` luci, `stato` eventi, `circuito` indice |
| `palco3d/strumenti/costruisci.sh` | Fa `assets/main/palco3d/palco3d.js` (serve esbuild e three.js r170) |
| `palco3d/strumenti/cordoli.mjs` | Fa `70a-cordoli-*.js`: gli stessi cordoli, larghezze e posti per il disegno e per la regola |
| `palco3d/strumenti/auto/` | Dai modelli dello studio ai file `.bin`. I modelli non stanno nel repository |
| `assets/main/palco3d/auto/*.bin` | Le 20 vetture dello studio, circa 3.000 triangoli l'una (Tuono 6.600) |
| `src/client/main/tracks/70-regole-3d.js`, `70b-suoni-3d.js` | Regole di tutti, scelta della mappa, suoni |
| `src/client/main/tracks/70c-scrivania-3d.js`, `70f-bagno-3d.js` | Regole della sola scrivania, del solo bagno |
| `src/client/main/tracks/70e-pilota-3d.js`, `70d-traiettorie.js` | Come guida la CPU nelle gare viste in 3D, e la traiettoria di ogni circuito |
| `palco3d/strumenti/traiettorie.cjs` | Cerca una traiettoria più veloce e la scrive in `70d-traiettorie.js` (serve `npm run build`) |
| `src/client/main/tracks/16c-desk-drift-s31.js`, `16d-desk-drift-s31-2d.js` | La mappa S3.1 e il suo disegno in 2D, di riserva |
| `src/client/main/tracks/17c-bagno-sprint-g41.js`, `17d-bagno-sprint-g41-2d.js` | La mappa R5-G4.1 e il suo disegno in 2D, di riserva |
| `src/client/r22d/core/06-game-legacy/13b-palco-online.jsfrag` | Il palco nella pagina online. Regole, mappe e suoni li prende da `../js/`: non ce n'è una copia |
| `src/server/race/r45-palco-engine.cjs`, `r45-pageless.cjs`, `service/palco.cjs` | Il motore del server, la pagina finta in cui gira, la scelta fra 2D e 3D |

Agganci nel gioco: caricamento (`07-results-loading`), avvio (`08`), bordo (`01`, `09`), passo di gara (`10`), disegno (`13`), fotogrammi (`14`),
diagnostica (`01-…-04`), CPU (`07c`: non tenta una scorciatoia chiusa). Dopo ogni modifica in `palco3d`: `costruisci.sh`, `cordoli.mjs`, impronte in
`config/runtime-map.json`, manifesto offline. Un test se ne accorge se manca un passaggio.

**Per aggiungere un circuito:** una cartella in `palco3d/`, una riga in `gioco.js`, una in `cordoli.mjs`, un blocco in `CIRCUITI`, la sua traiettoria
(`strumenti/traiettorie.cjs`).

## Diagnostica

"Esporta tutte le gare" contiene `vista3D`: fotogrammi al secondo e distribuzione dei tempi, cambi di qualità, scheda grafica, chiamate e triangoli, colpi
ai cordoli, ripartenze, e la guida cinque volte al secondo (posizione, velocità, sterzo, deriva). Niente dati personali.

## Peso

Codice 744 KB (229 compresso), vetture da 84 a 233 KB (circa 58 compresse). Il menu scarica codice e 20 auto, 1,4 MB, prima delle immagini del Garage;
dopo, una gara 3D scarica solo i suoi suoni. Le auto in 2D si chiedono solo se il 3D non parte o si ferma.

| Con otto auto | Colazione Turbo | Box di Biliardo | Desk Drift |
|---|---|---|---|
| Chiamate | 237 | 182 | 60–131 in gara, 212 nella veduta di partenza |
| Triangoli | 318 mila | 282 mila | 262–348 mila |
| Forme | 7,5–9,2 MB | | 8,3 MB |
| Tele | 20–24 MB | | 28,5 MB, 3,5 oltre la misura qui sotto |
| Codice compresso che aggiunge | | 14 KB | 30 KB, 10 oltre la misura, più 17 di mappa e regole |

**Memoria grafica.** Il grosso sono le immagini a schermo intero: circa 115 MB a qualità piena sull'iPhone del
proprietario (1852 × 806 punti, quattro campioni; calcolato, non misurato), molti meno alle qualità inferiori. Restano le stesse per ogni circuito.
C'è un palco solo alla volta: cambiando circuito il precedente si libera subito, e dopo ogni gara escono dalla memoria grafica le auto che non corrono
più. Fino a RC9 non era vero: ogni cambio di circuito lasciava in memoria il palco di prima, tela compresa, perché three.js tiene una forma in comune
fra tutti i palchi. Ora `chiudi` libera ogni forma e il test dal vivo conta i contesti grafici: deve restarne uno.

**Misura per i prossimi circuiti**, dai due già provati a 59 fotogrammi sull'iPhone: fino a 240 chiamate, 350 mila triangoli, 10 MB di forme, 25 MB di tele,
2 ms di lavoro per fotogramma (oggi 0,9–1,5), 20 KB compressi di codice.

## Prove di RC13

- **Dove non c'è il 3D non cambia niente:** stessa gara in 2D in RC12 e RC13, stessi dadi e comandi, identica in otto prove su otto (Colazione, Biliardo,
  Scrivania, Bagno, Garage; gara, eliminazione, prova a tempo). Le 31 gare di Carriera registrate valgono ancora.
- **CPU:** 40 gare a otto, tempi in `RILASCIO-RC13.md`. Da sola, a Difficile: Colazione 17,0 s al giro (RC12 18,2), Biliardo 22,3 (23,1), Scrivania 32,4 (35,3),
  sempre a più del 93% della velocità massima, 84% nel punto peggiore del biliardo.
- **Ripartenze a Colazione**, 16 gare a Difficile: una caduta dal pane. Prima delle due correzioni, una ripartenza ingiusta ogni due gare. Nella marmellata finisce
  un'auto ogni tre gare. **Scrivania**, otto gare: nessuna caduta nel vuoto.
- **Coltello online:** sul motore vero del server i due piloti di prova saltano almeno quattro volte in tre giri; con il codice di RC12 mai.
- **Dadi:** 40 lanci diversi, sempre dentro le sponde, mai sotto il panno, fermi su una faccia in meno di quattro secondi, quattro su cinque in strada.
- **Gara online vera**, server del pacchetto e account finti, due persone con la stessa vettura: una rossa e una viola, in gara e in classifica; dopo il
  traguardo la striscia dello spettatore dice il nome dell'altro.
- **Fluidità online dal ramo per Altare**, service worker acceso, 60 fotogrammi e 73 millesimi di ritardo, otto auto: nessun salto oltre 6 pixel, Scrivania e
  Biliardo.
- **D-pad con tocchi veri** nel browser, in quattro punti dello schermo: dritto dove ci si appoggia, tutto girato a 120 pixel, freno e oggetto liberi.
- **Nove gare di fila** senza ricaricare la pagina, i tre circuiti alternati: forme, tele e programmi grafici uguali a ogni ritorno.
- **Server**, otto giocatori finti: come RC12. Con otto CPU il motore costa il 17–24% in più, sul computer di prova da 84 a 98 millesimi al secondo.
- **Nel browser:** 23 controlli sul 3D, 198 sulle schermate, 8 e 8 sulla Carriera, 12 su una gara online in tempo reale.
- **Non fatto:** telefoni veri con RC13, ascolto umano dello schiocco dei dadi.

## Prove di RC12

- **Fuori rete non cambia niente:** stessa gara in RC11 e RC12, stessi dadi e comandi, identica in sette prove, tre in 3D e quattro in 2D. Le 31 gare di
  Carriera registrate valgono ancora.
- **Gara online vera**, server del pacchetto, account finti, un telefono con la pagina intera, un secondo pilota e CPU: i tre circuiti fino ai risultati, con
  70 e 120 millesimi di ritardo e blocchi della rete da 220. Scorciatoia e ultimo giro al loro momento, nessun errore.
- **Fluidità**, a 60 fotogrammi e 70 millesimi di ritardo: nessun salto oltre 6 pixel in un minuto per otto auto; variazione della velocità visibile fra due
  fotogrammi come in 2D.
- **Casi difficili:** rete che cade a metà gara e torna, arrivo e spettatore, seconda gara su un altro circuito nella stessa sala, WebGL che sparisce sui tre
  circuiti, uscita e subito dopo una gara veloce in 3D.
- **Sala mista:** se un pilota non lo chiede tutti corrono in 2D, Desk Drift sulla mappa di prima.
- **Carico:** vedi la tabella in `RILASCIO-RC12.md`.
- **Dal vivo in CI:** `tests/verify-palco3d-online.py`, dieci controlli in tempo reale. Le altre serie nel browser: 23 sul 3D, 198 sulle schermate, 8 sulla
  Carriera.
- **Dal ramo per Altare**, server vero e service worker acceso: una gara a otto su ognuno dei tre circuiti, senza errori.
- **Non fatto:** persone vere online, iPhone e Android con RC12, la CPU di Altare con una gara 3D.

## Prove di RC11

- **Stessa gara fra RC10 e RC11**, stessi dadi e stessi comandi, contata dal via: identiche dieci prove su dieci, otto in 2D (Desk Drift gara, prova a
  tempo ed eliminazione comprese) e le due in 3D di Colazione e Biliardo.
- **Partenza**, sui tre circuiti: telecamera ferma a 2,63 secondi, prima luce a 2,80, conto alla rovescia da 2,82.
- **Scorciatoia chiusa:** 842 tentativi di passare da ogni punto intorno, dai due lati. Nessuno arriva di là; il più vicino resta a 410 pixel. Aperta: 192
  salgono dal lato giusto e 192 arrivano di là.
- **CPU in 3D**, sei auto: Difficile, primo arrivato fra 105 e 128 s; Media 138; Facile 143. Arrivano tutte. Cadute nel vuoto in tutto il campo, per gara:
  Difficile 0, 2, 0; Media 0, 2, 1; Facile nessuna.
- **Pilota sbadato**, sei gare con errori voluti: da 10 a 22 ripartenze, mai più di 11,1 s senza avanzare (chi cade due volte dalla passerella riparte dal
  suo inizio). Tre gare finite in 132–153 s, tre ancora in corso a 170.
- **Ruote sotto il suolo:** zero fotogrammi su 108 mila, in strada, in volo, agli atterraggi e sul righello.
- **Telecamera:** 48°, distanza 22, campo 31, sempre. Scatto massimo fra due passi 0,29 unità, alle ripartenze.
- **Disegno:** 5 millesimi di secondo per fotogramma sul computer di prova, come gli altri due circuiti.
- **Nove gare di fila** senza ricaricare la pagina, i tre circuiti alternati (12,6 minuti di gara): forme, tele e programmi grafici uguali a ogni ritorno sullo
  stesso circuito, memoria del codice fra 30 e 37 MB, nodi della pagina fermi.
- **Dal vivo**, con tocchi veri sul client costruito: 23 controlli sul 3D, 198 sulle schermate, 8 sulla Carriera fino al verdetto del server, 31 gare di Carriera
  registrate e rigiocate uguali.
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

- Solo tre circuiti, solo gare veloci e gare online semplici. Le livree speciali non si vedono: l'auto ha i colori di serie.
- Oltre i 160 caratteri restano due righe di programma grafico in `colazione-turbo/mondo.js`: spezzarle cambierebbe il testo.
- three.js r170 è MIT: la licenza è in `assets/palco3d/LICENZA-three.txt` e in testa al file costruito. Vanno lasciate.
