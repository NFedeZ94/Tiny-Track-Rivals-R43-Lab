# R34 — Sofa Loop nuovo, sopra il Market

Base: `claude-rc35-r33-market`, commit `b16b4b7d888d3201f1e1117614cac9920539ca04`. Dentro ci sono quindi, nell'ordine: R28, il Bagno Sprint nuovo (R29), le ricompense (R30), la discesa dai ponti (R31), lo sterzo online (R32), il Market nuovo (R33) e questo Sofa. Ramo `claude-rc35-r34-sofa`. Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare. Cambia un circuito solo, Sofa Loop; gli altri undici corrono identici alla base passo per passo (vedi Collaudi).

## Che cosa cambia per chi gioca
- Scena rifatta da capo sulla mappa finale del proprietario (strada, riviste, telecomando, briciole e bibita non si sono mossi). Tutto è in **una scala sola**: 3,6 cm veri per ogni unità della scena, presa dal controller. Televisione e console stanno fianco a fianco sul tavolino, girate verso il divano; un filo solo, dal davanti della console al controller, che riposa accanto al cuscino; pizza margherita; tappo, bicchiere e bottiglia sul tavolo; occhiali 3D sul divano. Nessuna parola sugli oggetti, nessuna freccia per terra. La strada è lo stesso velluto e lo stesso legno, appena più chiari. Cordoli: quattro su cinque popcorn, il resto orsetti gommosi.
- **Scorciatoia**: è il telecomando. Al primo giro ci sta sopra un telefono, di traverso. Quando il primo comincia il secondo giro il telefono suona, vibra e scivola giù in un secondo e mezzo; poi il passaggio vale per tutti fino alla fine. I **tasti in rilievo** fanno traballare le auto come la ghiaia del Giardino e tolgono il 15% di presa. Chi cade di lato riparte prima del bivio.
- **Coda del gatto**: in fondo al divano si stende fino a metà strada e si riavvolge, sempre con lo stesso ritmo (5,2 secondi). Lascia sempre almeno 85 pixel liberi all'esterno. È morbida, ma ferma chi la prende.
- **Cavo del controller**: tocca la strada in due punti soli, uno di traverso e uno sulla metà esterna di una curva. Un sobbalzo e il 3,5% di velocità in meno.
- **Fra divano e tavolino c'è il vuoto**: si passa sulle riviste, di lato si cade e si riparte. Il cuscino rimbalza.
- **Ultimo giro**: scoppiano gli ultimi chicchi e un po' di popcorn salta fuori dalla ciotola (solo da vedere: niente arriva sulla strada).
- Suggerimenti di caricamento nuovi in sei lingue nelle due pagine; immagine del circuito nei menu rifatta dalla scena vera, con un indirizzo nuovo. Scegliere il Sofa scarica 5,6 MB invece di circa 13.

## Come è fatto
- `site/assets/palco3d/sofa.js` è tutta la scena; `attrezzi.js` ha un attrezzo nuovo per tutti, `morbido`, per le cose senza spigoli (gatto, cuscini, popcorn). Tolti `scenes/sofa-loop-night-r12.glb` e `scenes/sofa-loop-night-r23.glb`: la copia offline scende da 202,3 a 195,0 MB. `bagno.js` e `market.js` sono rimasti uguali byte per byte.
- La gara la decide `site/js/70f-sofa-3d.js`; `70a-cordoli-sofa.js` lo scrive la scena (`node test-fixtures/sofa-r34.cjs --write`), così quello che si vede è quello che ferma. La mappa `29-sofa-loop-track.js` e le sue regole `29b-sofa-loop-rules.js` non sono cambiate.
- La coda dipende solo dall'orologio della gara: telefono, server e replay sono sempre d'accordo e online non c'è niente da spedire.
- `70d-traiettorie.js`: due traiettorie nuove, strada e telecomando. `70e-pilota-3d.js`: dove un circuito lo chiede (`larga`, solo il Sofa) chi finisce dentro una macchia resta guidato dal pilota 3D.
- `70h-extra-pilot.js`: il Sofa esce dal gruppo dei circuiti extra e viaggia come Colazione, Biliardo, Scrivania, Bagno e Market, anche nelle stanze online.

## Versioni
- Stanze private: revisione scene `r34-sofa-v1`, capacità `r34_sofa_scene_v1`. Una pagina vecchia rimasta aperta viene rifiutata con un messaggio.
- Carriera: scena `palco-r34-sofa-v1` (solo Sofa, stessa missione). Prova a tempo: `r45-trial-r34-sofa-v1`, con record e fantasmi suoi. Le prove già corse si rigiocano con i file con cui sono state corse: gli archivi `race/replay-*/` hanno preso copia dei file cambiati qui, nessun manifest storico è stato riscritto; nuovo `race/replay-r34/manifest.json`.

## Trovato e corretto durante il collaudo
- **Eliminazione che non finiva mai.** Un'auto lasciata andare dritta usciva ogni volta dalla stessa curva prima che scadesse la protezione della ripartenza: nessuno la eliminava. Succedeva da 12 punti di partenza su 39, e già sulla scena vecchia (16 su 39). Dalla terza ripartenza in 16 secondi senza fare strada la protezione non vale più (`testardo`, la regola `recoveryLoop` delle vecchie sale online): ora esce sempre. Vale solo per il Sofa, il Bagno ha già la sua.
- La prima coda del gatto sbarrava tutta la strada: più corta, si srotola fino a metà.
- La CPU rinunciava al telecomando un attimo prima di imboccarlo, e lasciava la guida 3D appena toccava la bibita.
- Con la stessa modifica al pilota comune il Bagno correva diverso in una gara su tre: ora la chiede solo il Sofa, e il confronto con la R33 torna identico.
- Cuscino, ciotola, schiuma, una patatina e la scatola della pizza non coincidevano con quello che ferma un'auto o toccavano la strada: sistemati.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi: `verify-sofa-r34-rules` (17), `-scene` (11: ruote contro quello che è disegnato, nessuno mai nascosto alla telecamera, scala unica, un filo solo, niente frecce, peso), `-online` (6: gara intera a otto, due connessioni vere, rientro, coda e cavo uguali fra telefono e server), `-career-trial` (4), `-cpu` (4).
- Aggiornate le prove che nominavano la scena vecchia del Sofa, il suo posto fra gli extra, la revisione delle stanze o le chiavi di versione di prima; nessuna soglia abbassata. Tolta `verify-sofa-r23`, che provava i cordoli sostituiti. `verify-r19-curb-escape` ricostruiva i suoi casi sui cordoli vecchi del Sofa: ora fa le stesse misure su quelli di Playroom Panic.
- Suite intera, ogni file lasciato finire da solo (senza `--test-force-exit`): 178 file, 1011 controlli passano, 19 no in 13 file: gli stessi 19 che falliscono sulla R33 e sul ramo di Dot non toccato (confronti che vogliono la cartella di una versione vecchia, aspettative e chiavi di versione superate). Nessuno riguarda il Sofa.
- Altri undici circuiti: gara veloce, eliminazione e prova a tempo identiche alla R33 passo per passo (33 gare da 100 s), stanze private gara ed eliminazione identiche (22 gare da 90 s), a parità di dadi.
- CPU, tre giri, otto auto, media: facile 104,8 s, media 97,4 s, difficile 92,5 s (la difficile sulla scena di prima: circa 109 s). 77 gare-auto: due sole cadute, tutte e due per l'olio di un avversario; nessun telecomando sbagliato.
- Sterzo online con due pagine vere e una linea simulata da 50 ms: 16 ms (mediana), 17 ms al peggio. Senza previsione il 25% dei fotogrammi: sul telecomando, vicino alla coda e attaccati a un'altra auto decide il server. Posa ferma 0%, nessun errore di pagina.

## Limiti noti
- In Eliminazione, su tutti i circuiti, due CPU rimaste sole e alla pari possono girare a lungo prima che una esca dall'inquadratura: in gare di sola CPU si sono viste manche da cinque minuti al Sofa e al Market e da più di sei al Bagno e alla Scrivania. Chi è già fuori intanto aspetta. È la regola del modo, uguale per tutti i circuiti: qui non è stata toccata.
- Al Bagno un'auto abbandonata può ancora ripartire all'infinito da due punti (4 partenze su 39).

## Da provare a mano
iPhone e Android veri: fluidità con otto auto (fra 580 e 694 mila triangoli e 180-280 chiamate, meno del Market), volume di telefono, gatto e popcorn, quanto traballa il telecomando, quanto è leggibile la coda, giro completo online su Wi-Fi e 5G. Niente di tutto questo è stato provato su un telefono.
