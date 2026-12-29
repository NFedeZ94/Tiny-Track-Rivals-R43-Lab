# R29 — Bagno Sprint nuovo

Base: R28 `3bc4edc4df6658b93b76595cd0f1aeff36912d60` (albero `2a7a45a5dcbb2fb6298457bafd1bb86f46d2000a`). Ramo `claude-rc35-r29-bagno`. Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare. Cambia un circuito solo, Bagno Sprint; gli altri undici corrono identici a R28 passo per passo (vedi Collaudi).

## Che cosa cambia per chi gioca
- Scena rifatta da capo sulla mappa finale R5-G4.1 del proprietario: piastrelle, lavabo vero con la conca, rubinetto, spazzolino da attraversare con rampa a imbuto e guide di gomma, asciugamano piegato da cui si salta, spugna a due lobi, dischetti di cotone, saponette, flaconi, pettine, dentifricio, pianta, specchio. Nessuna scritta sugli oggetti. Cordoli: quattro su cinque bolle di sapone, il resto perle da bagno; 153 in tutto, fissi e bassi.
- **Acqua**: al primo giro ce n'è poca. Quando il primo comincia il secondo giro si apre il rubinetto e in sei secondi il lavabo si riempie. Si affonda sempre e solo dove l'acqua si vede; un secondo e si riparte.
- **Scorciatoia**: al primo giro una papera di gomma sta di traverso all'imbocco e respinge chi ci prova. Al secondo giro, quando il primo è in vista del bivio, la corrente la porta via e la schiuma sale fino a fare da ponte: 1,2 secondi, poi vale per tutti fino alla fine. È più stretta e più scivolosa della strada; chi ne esce affonda e riparte da prima del bivio.
- **Phon** sul rettilineo di sinistra: si sente il motore, poi soffia di lato per 2,6 secondi, sempre con lo stesso ritmo. Chi non controsterza viene spostato verso il cordolo.
- **Saponetta bagnata**: scivola avanti e indietro nella conca, sempre con lo stesso ritmo. Chi la prende rimbalza e per un attimo ha le gomme insaponate.
- **Ultimo giro**: si rovescia il barattolo delle perle da bagno, che rotolano nell'acqua (solo da vedere, il barattolo coricato è solido).
- Suggerimenti di caricamento aggiornati in sei lingue nelle due pagine; immagine del circuito nei menu rifatta dalla scena vera.

## Come è fatto
- `site/assets/palco3d/bagno.js` è tutta la scena, leggibile e commentata; `attrezzi.js` sono gli attrezzi comuni (modelli, forme, cordoli, liquidi) pensati per i prossimi circuiti. Il palco li carica solo quando si corre lì (`ttrSceneFiles` in `palco3d.js`) e passa loro le classi di three.js che ha già. Tolto `scenes/bagno-r18.glb` (22 MB): la copia offline scende da 235,7 a 214,0 MB.
- La gara la decide `site/js/70f-bagno-3d.js`; `70a-cordoli-bagno.js` lo scrive la scena (`node test-fixtures/bagno-r29.cjs --write`). La mappa nuova è `17c-bagno-sprint-g41.js` e vale solo per le gare viste in 3D; `17d-…-2d.js` è il suo disegno 2D per il telefono che perde la grafica 3D a metà gara (si vedono anche saponetta e vento).
- `70-regole-3d.js`: quale mappa è in campo lo decide un posto solo per tutti i circuiti che ne hanno due (Scrivania e Bagno). `70e-pilota-3d.js`: la CPU sa controsterzare nel vento ed evitare un ostacolo che si muove; dove non c'è vento e niente si muove fa esattamente quello di prima.
- `17c-bagno-foam-pilot.js` resta nel sito perché serve agli archivi delle gare già corse, ma nessuna pagina lo carica più.

## Versioni
- Stanze private: revisione scene `r29-bagno-v1`, capacità `r29_bagno_scene_v1`. Una pagina vecchia rimasta aperta viene rifiutata con un messaggio, non corre su un'altra strada. Il Bagno viaggia come Colazione, Biliardo e Scrivania: tolta la corsia a parte (`palco3dBagnoR11`, `bathR11`).
- Carriera: scena `palco-r29-bagno-v1` (solo Bagno, stesse missioni). Prova a tempo: `r45-trial-r29-bagno-v1`, con record e fantasmi suoi. Le prove già corse si rigiocano con i file con cui sono state corse: `race/replay-*/` ha preso copia dei file di R28 cambiati qui, nessun manifest storico è stato riscritto; nuovo `race/replay-r29/manifest.json`.

## Trovato e corretto durante il collaudo
- Online, in cima allo spazzolino il telefono smetteva di anticipare la propria auto (regola «altezza > 8») e si guidava su un'immagine vecchia di mezzo secondo: ora continua, anche nel vento. Se il telefono si incanta e resta indietro di oltre 0,6 s l'immagine torna subito al presente, come già sui circuiti extra. Vale solo per il Bagno (`online` in `70f-bagno-3d.js`).
- La prima auto che prendeva la scorciatoia fermava la gara per un terzo di secondo, per tutti nelle stanze online: la strada della schiuma ora si studia prima del via (passo più lungo del server da 364 a meno di 20 ms).
- In Eliminazione un'auto lasciata andare da sola cadeva sempre dallo stesso punto dello spazzolino, ripartiva protetta e nessuno la eliminava: la manche non finiva mai. Dalla terza ripartenza senza fare strada la protezione non vale più. È la regola `recoveryLoop` del motore online di prima, che nelle sale nuove manca; qui vale solo per il Bagno, gli altri undici circuiti eliminano già chi resta fermo ai comandi in 6-12 secondi.
- Al primo giro si affondava nell'anello del lavabo ancora asciutto. Le ruote entravano nelle guide di gomma della rampa e nella punta della spugna. Un cordolo stava sulla corsia della saponetta.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi: `verify-bagno-r29-rules` (28), `-scene` (7: ruote contro i triangoli disegnati, nessuno mai nascosto alla telecamera, copie uguali, peso), `-online` (5: gara intera a otto, due connessioni vere, rientro), `-career-trial` (4), `-cpu` (4).
- Aggiornate 20 prove che nominavano la scena o la revisione di prima. Tolte `verify-bagno-r11-online-lab`, `verify-bagno-r11-ws-lab` e `verify-r22-bath-towel`, che provavano la scena sostituita.
- Suite intera: 168 file. Falliscono 17 controlli in 12 file, gli stessi che falliscono su R28 non toccata (166 file): nove sono confronti che vogliono come argomento la cartella di una versione vecchia, tre sono aspettative superate o parziali (`verify-catalogue-engine-r1` conta 15 riserve invece di 16, `verify-fixed-dpad-rc25` vuole il D-pad fisso, il primo controllo di `verify-art-r9-mass-parity` crea una sala online senza `nativePhysicsV1`). Nessuno riguarda il Bagno.
- Altri undici circuiti: gara veloce, eliminazione e prova a tempo identiche a R28 passo per passo (33 gare), stanze private gara ed eliminazione identiche (22 gare), a parità di dadi.
- CPU, tre giri, media: facile 85,9 s, media 81,3 s, difficile 73,3 s (la difficile di R28 sulla scena di prima: circa 80 s). Nessuna auto bloccata.
- Due pagine vere nel browser, dalla lobby al traguardo, gara ed eliminazione, con la rete tolta per 4 secondi: stessa acqua, stessa papera, stesso ponte, nessun errore.

## Da provare a mano
iPhone e Android veri: fluidità con otto auto, volume di phon e saponetta, difficoltà del vento, presa sul ponte, giro completo online su Wi-Fi e 5G. Niente di tutto questo è stato provato su un telefono.
