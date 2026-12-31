# R51 — Bagno Sprint a due piani

Base unica: `claude-rc35-r50-arrivo` (`1882160116`). Versione: `R45-RC35-POST-COLLAUDO-R51-BAGNO-QA`.
Nessuna variabile nuova. Restano identici gli altri undici circuiti, i modelli delle auto, la fisica, le statistiche, account, premi, progressi e classifiche.

## Che cosa cambia

Il Bagno ha una mappa nuova, disegnata dal proprietario (prospetto V2) e approvata sulle immagini: il ripiano del lavabo in alto, la vasca in basso.

- **Giro**: 9.865 pixel (prima 7.817), otto cambi di direzione (prima cinque). Strada larga 252, che diventa 300 nella vasca, accanto al flacone e prima del traguardo.
- **Sul ripiano**: il catino grande con la prima curva larga che gli gira attorno, il cotton fioc da saltare, il tubetto di dentifricio e la scatoletta di crema che non si spostano, lo spazzolino elettrico che ronza un secondo e poi fa un giro spazzando poco più di mezza strada, il phon.
- **Discesa**: un asciugamano continuo, largo più della strada, 24 gradi al massimo. **Salita**: una pedana di bambù, uguale. Niente salti, capriole o cadute.
- **Nella vasca**: due getti che si alternano e tolgono presa a mezza strada per volta, il flacone coricato, la saponetta che scivola fra la parete e metà strada dopo il tornante, la spugna.
- **Scorciatoia**: il ponte di schiuma sull'acqua, chiuso dalla papera al primo giro. Si apre quando il primo del secondo giro scende verso la vasca, con due suoni, e resta aperto. L'imbocco parte quasi di traverso, quasi un secondo dopo l'asciugamano: bisogna volerlo.
- **Griglia**: due file distanti 84 pixel invece di 58, così due camion affiancati si vedono bene tutti e due. Vale solo qui.

## Misure

| | difficile | medio | facile |
|---|---|---|---|
| primo, tre giri | 88,8 s | 93,9 s | 104,6 s |
| ultimo di otto | 96,6 s | 104,8 s | 112,1 s |
| ripartenze a gara | 0 | 0 | 0 |

La scorciatoia fa guadagnare 0,65 secondi al giro allo stesso pilota (strada 8,98 s, schiuma 8,33 s). La prendono tre piloti difficili su quattro, uno medio su quattro, uno facile su sette. Le scatole dei power-up del tratto largo restano a chi fa la strada.

Nessuna ripartenza dove la strada è buona: 15.500 prove su tutto il giro, a ogni distanza dal mezzo, piano e forte, con phon e getti accesi, con un'auto normale, la Cava e la Campanella. Un'auto lasciata a sé stessa, da qualunque punto, non resta mai ferma più di due secondi.

## Una definizione sola per tutte le modalità

Gara veloce, Eliminazione, prova a tempo, Carriera, stanze private e pubbliche, classificate ed eventi usano la stessa mappa (`site/js/17c-bagno-sprint-g41.js`) e la stessa regola (`site/js/70f-bagno-3d.js`).

- Carriera: scena nuova `palco-r51-bagno-v1` per tutti i circuiti. Una gara già corsa e ancora in attesa si rigioca con la mappa con cui è stata corsa (`race/replay-r46`).
- Prova a tempo: revisione `r51-bagno-v1` solo per il Bagno. I tempi della mappa di prima restano salvati, ma sulla strada nuova si riparte da zero.
- Online: revisione unica `r51-bagno-v1`. Una pagina rimasta aperta da prima viene avvisata e va ricaricata: ha un'altra strada.
- Missione della Carriera: stessi criteri, cambiano solo le parole («schiuma della vasca»). Consigli nuovi nelle sei lingue, mappa del caricamento e mini mappa dalla geometria vera, foto nuova nel menu.
- Telefono che perde la grafica 3D a metà gara: disegno 2D rifatto sulla mappa nuova.

## File condivisi toccati, e perché

- `07a-race-grid-logic.js` e i due `06-game-legacy.js`: `minLane` e `restartAway`. Una mappa può chiedere più spazio fra le due file della griglia, e può dire dove l'Eliminazione non deve ripartire. Chi non lo chiede ha la griglia di sempre.
- `08-career-core.js`, `10b-mode-trial.js`, `62-r44-online-shell.js`, `race/service/palco.cjs` e i file dei replay: solo i nomi della versione nuova.

## Prove

Le quattro prove della mappa di prima (`verify-bagno-r29-rules`, `-scene`, `-cpu`, `-online`) controllavano oggetti che non esistono più: lo spazzolino a ponte, le due saponette ferme, il salto dell'asciugamano. Le sostituiscono i cinque file `verify-bagno-r51-*`, 63 prove. `verify-bagno-r29-career-trial` resta: prova che le gare di allora si rigiocano ancora.

Suite intera: 228 file, 1.375 prove passate, nessuna fallita, 3 saltate come sempre.

Quattro difetti trovati provando e corretti prima di consegnare:

- in Eliminazione chi non guidava ripartiva in continuazione e non veniva mai eliminato: la manche non finiva;
- un'auto rimessa a metà dell'asciugamano o della pedana veniva spinta di lato, fuori;
- contro il bordo del ripiano si restava fermi fino a quindici secondi: ora dopo due si riparte;
- l'acqua della pozza copriva l'interno di una curva.

## Limiti dichiarati

Nessuna prova su un iPhone o un Samsung veri, nessuna su Altare. Le CPU sono state misurate con il motore del gioco; quanto sia difficile la scorciatoia per una persona lo dice solo chi la prova.

Ritorno indietro: `claude-rc35-r50-arrivo`.
