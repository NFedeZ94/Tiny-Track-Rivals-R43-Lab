# R39 — Garage nuovo: Campanella e Cava Max, sopra la R38 e il Sofa

Base: `claude-rc35-r34-sofa`, commit `8b07302fa4fb684f23b71c65afb8300ba672d2da`. Sopra ci sono, nell'ordine: la R38 di Dot così come l'ha consegnata (albero `b6e671de3d817abb1a9677f36e1323c42018300e`, lo stesso dichiarato nel suo pacchetto), le sue prove di Carriera in preparazione, e questa R39. Ramo `claude-rc35-r39-garage`, versione `R45-RC35-POST-COLLAUDO-R39-GARAGE-QA`. Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare: non serve nessuna variabile nuova.

## Il garage (approvato dal proprietario il 30/12)

| Gruppo | Auto e come si vincono |
|---|---|
| Iniziali | Scatto GT, Tuono V8, Polvere X, Turbo Van |
| Rookie | Metro Cab (Colazione Turbo), Titan 4X (Box di Biliardo), Brezza RS (Desk Drift), **Campanella** (Bagno Sprint) |
| Pro | Lampo ZX (Garage Grid), Martello PX (Giardino Mini GP), Retro Sprint (Market Rush), Interceptor (Sofa Loop) |
| Master | Enduro SP (Playroom Panic), Volt GX (Laundry Slide), Hot Flash (Terrazza Veloce), **Cava Max** (Lab Finale) |
| Speciali | Tempesta RX (9 medaglie), Apex 1 (21), Mini Behemoth (30), Neon EV (duello finale) |

- Aero R e Roccia SUV non sono più in garage né in griglia. I loro numeri (4 e 9) restano occupati per sempre: servono a rigiocare le gare di prima. Campanella è la 20, Cava Max la 21; i numeri 0–19 non si sono mossi.
- **Niente di vinto si perde.** Le auto guadagnate con l'ordine vecchio restano (tranne quelle due), e le medaglie già prese danno anche l'auto che quel circuito dà oggi. Una gara corsa prima dell'aggiornamento e giudicata dopo dà l'auto promessa allora e quella di oggi. L'oro della settimana tiene il suo giro: Campanella e Cava prendono i turni di Aero e Roccia. L'evento della settimana non estrae più le due uscite.

## Che cosa cambia per chi gioca
- Campanella (scuolabus) e Cava Max (dumper da cava) in garage, menu, collezione, scena di sblocco, gara 3D, podio e classifica, con suono da mezzo pesante, otto tinte e l'oro. Modelli, colori e fisica sono quelli approvati nel catalogo di Dot, punto per punto; statistiche mostrate = fisica vera (accelerazione 5, non 6 come nel laboratorio).
- **Online**: per ora corrono solo nelle stanze private. Nelle partite pubbliche e classificate il motore è quello certificato di sempre, con le sue venti auto: chi arriva con una delle due parte con la Scatto e lo legge nella sala. Nelle stanze private le auto della CPU non sono più sempre le stesse sette: le sceglie il server fra quelle del garage, tutte diverse e mai uguali a quelle dei giocatori.
- **Entrare online con un'auto prestata non la perde più**: se il server rispondeva dopo, la sala tornava alla Scatto GT.
- **Eliminazione**: quando nessun giocatore è più in gara, dopo otto secondi chi è davanti prende il punto e si riparte. Prima due CPU alla pari potevano girare per minuti mentre gli altri guardavano. Finché un giocatore è dentro non cambia niente. Le partite pubbliche usano il motore di sempre e restano come sono.
- **Sofa Loop**: la CPU passa più larga dalla coda del gatto (toccata 13 volte invece di 28 in otto gare da otto, con 0,2 s in più su tre giri).
- Dalla R38 di Dot: punti di stagione 25, 18, 15, 12, 10, 8, 6, 4 nelle classificate; Carriera sui dodici circuiti 3D con le regole della gara normale; Tempesta a 9 medaglie e Apex a 21; in Eliminazione offline l'inquadratura di gioco è quella vera a 50 gradi, più alta: si è fuori quando non ci si vede davvero.

## Come è fatto
- `site/js/01-core.js`: due profili in fondo e `retiredCars`. `race/garage.cjs` legge da lì quali auto esistono e quali si possono usare: pagina e server non possono dire cose diverse.
- Stanze private: revisione `r39-garage-v1`, capacità `r39_garage_v1`, campo `privateCars` nel saluto, `cpuCars` alla partenza e al rientro. Una pagina vecchia rimasta aperta viene rifiutata con un messaggio.
- Carriera: scena `palco-r39-roster-v1` su tutti e dodici i circuiti, con l'archivio `race/replay-r39/`. Le versioni di prima si rigiocano con i file con cui sono state corse: gli archivi hanno preso copia dei file cambiati qui, nessun manifest storico è stato riscritto. `TTR_R39_ROSTER=0` spegne il garage nuovo sul server (serve alle prove).
- Tinte: mappe esatte colore per colore dalle tavolozze approvate, non calcolate.
- 40 immagini e modelli nuovi (20,7 MB). Quelle grandi sono senza perdita e più pesanti di quelle delle altre auto (1,2–1,5 MB in garage contro 0,35): non sono state ricompresse, la regola vieta di farlo senza un sì. La copia offline passa da 193,7 a 214,3 MB.

## Trovato e corretto durante il collaudo
- La R38 lasciava 13 controlli rossi in più del Sofa, non dichiarati: letti uno per uno. Undici erano prove da aggiornare (nomi di versione, telecamera spostata di 0,3 insieme al punto che guarda, scia dei premi inclinata con l'auto); due dicevano il vero, manche di Eliminazione più lunghe (vedi sopra).
- Le prove di Carriera in preparazione rispondevano «manca un requisito» a una gara con la scena di un altro circuito: il telefono l'avrebbe tenuta in coda. Torna a essere un errore, come prima.
- Il laboratorio di Dot avrebbe disegnato le due auto girate di 90 gradi in 2D e con il giro del garage al contrario.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi, 38 controlli: `verify-garage-r39-core` (6: numeri fermi, fisica approvata, gruppi, nessuna auto uscita in griglia, otto dumper su ogni griglia, chiavi delle pagine), `-progress` (6: 1500 progressi a caso prima e dopo, premi, oro ed evento della settimana), `-online` (5: stanza vera, rientro, rifiuti), `-paints` (3: ogni punto dei due modelli contro la tavolozza approvata), `-career` (15: le dodici gare di Carriera, il duello finale e la prova a tempo corse davvero e rigiocate uguali dal server), `verify-elimination-unattended-r39` (3). Rotte apposta sette cose, una alla volta: tutte e sette viste.
- Aggiornate le prove che contavano venti auto, che nominavano la versione di prima o una scelta voluta della R38; nessuna soglia abbassata. In quelle di Eliminazione di Market e Sofa «chi non fa niente è fuori presto» guidava come la CPU: ora sta fermo davvero.
- Suite intera: 193 file, 1101 controlli passano, 19 no in 13 file, gli stessi 19 della R34 (confronti che vogliono la cartella di una versione vecchia, aspettative e chiavi superate).
- **Passaggio dal server pubblicato**: un servizio vero della R34 con gare di Apex, Aero e Roccia in attesa, riavviato con questa versione (`TTR_PRE_R35_CHECKOUT`): tutte giudicate, medaglie e auto vinte al loro posto.
- A parità di auto, tutto corre identico alla R38 passo per passo: dodici circuiti, gara, Eliminazione e prova a tempo (36 corse da 40 s) e stanze private (24), tranne la CPU al Sofa, cambiata apposta. La R38 a sua volta è identica alla R34 tranne l'inquadratura dell'Eliminazione offline.
- Stessa guida per tutte e venti le auto su quattro circuiti: Campanella e Cava Max stanno sempre nell'ultimo terzo, mai staccate (Sofa 92,7 e 92,8 s, le altre da 89,5 a 94,9).
- Due pagine vere con una linea simulata da 50 ms, una con Campanella e una con Cava Max: gara intera fino al podio, Eliminazione, sterzo in 16-17 ms, nessun errore di pagina.
- Guardati nel gioco vero: menu, garage, collezione, sblocco, Carriera, gara 3D con le otto tinte, podio e classifica, sala online.

## Limiti noti
- Campanella e Cava Max non si possono usare nelle partite pubbliche e classificate: ci vuole una versione nuova del motore certificato.
- Nelle partite pubbliche la CPU del quarto posto guida ancora Aero R.
- Le due auto nuove sono i modelli più pesanti (56 e 65 mila triangoli, le altre da 8 a 38 mila): in una gara da otto in cui ci sono tutte e due la scena passa il milione di triangoli per fotogramma. Va guardato su un Android di fascia media.
- In Eliminazione due giocatori alla pari possono ancora girare a lungo prima che uno esca dall'inquadratura.

## Da provare a mano
iPhone e Android veri: fluidità con le due auto insieme, garage e scena di sblocco (immagini grandi), suono dei due mezzi pesanti, stanza privata con Campanella e Cava Max su due telefoni, Eliminazione fino in fondo. Niente di tutto questo è stato provato su un telefono.
