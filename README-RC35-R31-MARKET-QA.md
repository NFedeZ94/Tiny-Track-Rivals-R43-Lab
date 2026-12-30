# R31 — Market Rush nuovo

Base: R29 `80549f150bf485e601c5064ef3faf17df72e1e77` (Bagno Sprint). Ramo `claude-rc35-r31-market`. Il numero R30 resta libero per la correzione dello sterzo online. Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare. Cambia un circuito solo, Market Rush; gli altri undici corrono identici a R29 passo per passo (vedi Collaudi).

## Che cosa cambia per chi gioca
- Scena rifatta da capo sulla mappa finale del proprietario (strada, nastro, salto e pacchi non si sono mossi). Tutto è in **una scala sola**: 40 cm veri per ogni unità della scena, quindi scaffali, carrelli, casse, confezioni e frutta hanno tra loro le proporzioni di un negozio. Nessuna scritta sugli oggetti, nessuna freccia per terra. La strada è lo stesso pavimento, appena più chiaro. Cordoli: quattro su cinque caramelle, il resto tappi.
- **Scorciatoia**: al primo giro il nastro della cassa è fermo e la sbarra è giù. Quando il primo comincia il secondo giro la cassa suona, il nastro parte e la sbarra si alza in un secondo e mezzo; poi vale per tutti fino alla fine. L'imbocco è stretto: chi entra storto rimbalza.
- **Salto**: la passata di pomodoro prende quasi tutta la strada. Chi sale veloce e dritto sul cartone ci vola sopra; accanto resta una corsia asciutta più lunga; chi ci finisce dentro rallenta.
- **Robot lavapavimenti**: gira sempre con lo stesso ritmo nella corsia dei surgelati, lascia sempre spazio per un'auto e chi lo prende rimbalza. Dove è appena passato il pavimento è bagnato per meno di tre secondi e le gomme tengono meno.
- **Brina** davanti ai congelatori: le gomme tengono meno fino all'ingresso del tornante.
- **Ultimo giro**: viene giù la piramide di pelati (solo da vedere: nessun barattolo arriva sulla strada).
- Suggerimenti di caricamento nuovi in sei lingue nelle due pagine; immagine del circuito nei menu rifatta dalla scena vera. Scegliere il Market scarica 4,4 MB invece di 16,9.

## Come è fatto
- `site/assets/palco3d/market.js` è tutta la scena; `attrezzi.js` ha due attrezzi nuovi per tutti: `celle` (divide la scena in riquadri: quelli fuori dall'inquadratura non si disegnano, e le facce che la telecamera fissa non può mai vedere non ci sono proprio) e `vetro`. Tolti `scenes/market-rush-night-r6.glb` e `scenes/market-jump-object-r24.glb`: la copia offline scende da 214,0 a 201,5 MB. `bagno.js` è rimasto uguale byte per byte.
- La gara la decide `site/js/70f-market-3d.js`; `70a-cordoli-market.js` lo scrive la scena (`node test-fixtures/market-r31.cjs --write`), così quello che si vede è quello che ferma. La mappa `28-market-rush.js` non è cambiata. Merce sparsa, bucce e uova della versione 2D non ci sono nella gara 3D.
- `70e-pilota-3d.js`: la CPU conosce due strade (con e senza nastro), la tenuta delle gomme punto per punto, si mette in fila dove passa un'auto alla volta e tiene un margine dai cordoli senza frenare per questo. Dove un circuito non chiede queste cose fa esattamente quello di prima.
- `70h-extra-pilot.js`: il Market esce dal gruppo dei circuiti extra e viaggia come Colazione, Biliardo, Scrivania e Bagno, anche nelle stanze online.

## Versioni
- Stanze private: revisione scene `r31-market-v1`, capacità `r31_market_scene_v1`. Una pagina vecchia rimasta aperta viene rifiutata con un messaggio.
- Carriera: scena `palco-r31-market-v1` (solo Market, stessa missione). Prova a tempo: `r45-trial-r31-market-v1`, con record e fantasmi suoi. Le prove già corse si rigiocano con i file con cui sono state corse: gli archivi `race/replay-*/` hanno preso copia dei file di R29 cambiati qui, nessun manifest storico è stato riscritto; nuovo `race/replay-r31/manifest.json`.

## Trovato e corretto durante il collaudo
- La passata disegnata e quella della regola non avevano la stessa forma: adesso è una sola, e chi parte dal cartone non viene più rallentato nell'istante del salto.
- Due auto affiancate all'imbocco del nastro si bloccavano a vicenda: ora si passa uno alla volta, e chi è dietro aspetta solo se davanti c'è davvero qualcuno.
- La CPU strisciava sui cordoli 67 volte per gara (10 al Bagno): le curve qui sono più strette. Con cinque pixel di margine in più sono circa 15. Lo stesso margine all'inizio le faceva alzare il piede sul cartone e saltare corto: ora sceglie di passare più in là ma non frena per farlo, e salta sempre.
- Cassette e cestini toccavano la strada o le casse: spostati.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi: `verify-market-r31-rules` (16), `-scene` (9: ruote contro quello che è disegnato, nessuno mai nascosto alla telecamera, scala unica, niente frecce, peso), `-online` (5: gara intera a otto, due connessioni vere, rientro, tenuta uguale fra telefono e server), `-career-trial` (4), `-cpu` (4).
- Aggiornate 20 prove che nominavano la scena vecchia del Market o la revisione delle stanze di prima; nessuna soglia abbassata. Tolte `verify-market-cart-r22`, `verify-market-dot-r5-roadside-r23` e `verify-market-jump-object-r24`, che provavano i modelli sostituiti, e da `verify-r24-market-cart-contact` il controllo del disegno del salto vecchio (quello nuovo è in `verify-market-r31-scene`).
- Suite intera: 170 file, 939 controlli passano, 17 no in 12 file: gli stessi 17 che falliscono su R29 e R28 non toccate (confronti che vogliono la cartella di una versione vecchia e aspettative superate). Nessuno riguarda il Market.
- Altri undici circuiti: gara veloce, eliminazione e prova a tempo identiche a R29 passo per passo (33 gare da 30 s), stanze private gara ed eliminazione identiche (22 gare), a parità di dadi.
- CPU, tre giri, otto auto, media: facile 116,2 s, media 106,0 s, difficile 98,0 s (la difficile di R29 sulla scena di prima: fra 101 e 114 s). 63 gare-auto: nessuna ripartenza, nessun nastro sbagliato, il cartone preso quasi sempre (un solo tuffo nella passata, a facile).
- Due pagine vere nel browser, dalla lobby al traguardo, con la rete tolta a una per 4 secondi: stessa sbarra, stesso nastro, nessun errore. Con una linea simulata da 50 ms lo sterzo risponde in 16-17 ms (mediana; prima 85-100). Più lento, 80-120 ms, solo attaccati a un'altra auto e sul nastro, dove decide il server.

## Da provare a mano
iPhone e Android veri: fluidità con otto auto nella corsia degli scaffali (è il punto più pesante: circa 870 mila triangoli e 250 chiamate, contro 700 mila e 150 del Bagno), volume di cassa, sbarra e robot, quanto è difficile prendere il nastro dritti, tenuta sulla brina, giro completo online su Wi-Fi e 5G. Niente di tutto questo è stato provato su un telefono.
