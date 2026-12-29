# Rooftop Rush V2 · Tiny Track Rivals · Legends 14

La V2 porta le macchinine da un tetto all’altro su due passerelle rialzate, una rampa sopra Viale Lucciola e una scorciatoia dorata sospesa sui ventilatori.

## Come provarla

La pagina HTML autonoma contiene Three.js r170. Si apre offline con un browser dotato di WebGL 2. La gara dura tre giri, con sei auto. Sul telefono conviene giocare in orizzontale. Si sterza con il pollice e si frena con il secondo dito. Sulla tastiera si usano le frecce laterali e la freccia in giù. L’accelerazione è automatica.

Per usare i sorgenti, copiare la cartella `circuiti/rooftop-rush/` in una copia del kit 3D e aprire `prova.html?c=rooftop-rush` nel suo ambiente locale. Per ricostruire la pagina autonoma usare `bash costruisci.sh rooftop-rush` dalla radice del kit con esbuild e Three.js r170. Il pacchetto contiene solo il circuito e questa nota.

## Dove si salta

Arrivando in velocità le ruote si staccano automaticamente. I tempi indicati sono quelli del primo passaggio di Scatto GT su ciascuna rampa con il pilota di prova, con la simulazione a 60 passi al secondo.

| Posizione in gara | Profilo | Volo osservato |
| --- | --- | --- |
| Ponte dei pannelli solari | Giunto sollevato di 0,83 sopra il piano continuo | 0,40 s |
| Viale Lucciola | Rampa a quota 6,16, varco di 1,90 e arrivo a 3,64 | 0,63 s |
| Scorciatoia dorata, dal secondo giro | Rampa a quota 5,48, varco di 1,76 e arrivo a 3,48 | 0,60 s |
| Ponte di ritorno | Giunto sollevato di 0,94 sopra il piano in discesa | 0,45 s |

La gravità e la velocità verticale dipendono dal motore comune. Le scie usano le posizioni realmente attraversate. Il muso sale allo stacco e scende in volo. Al contatto la carrozzeria si assesta e dalle ruote partono piccoli sbuffi. L’ombra compare sul piano d’appoggio quando questo torna sotto l’auto. Questi effetti riguardano il giocatore e gli avversari. La camera prende come riferimento l’arrivo per mostrare il dislivello. Con la preferenza di sistema per il movimento ridotto si disattivano la variazione di camera sui salti, le scie e gli sbuffi aggiuntivi.

## Elementi dinamici e giri

- **Lucernari.** Un drone giallo pattuglia un lato della corsia. Se viene urtato a bassa quota, si alza e attende che lo spazio sia libero prima di tornare basso.
- **Sfiati.** Tre pistoni si alternano sui lati del percorso largo. L’anello passa dall’azzurro al giallo di preavviso e al rosso quando il pistone ostacola il passaggio. Se un’auto occupa la botola durante l’avvio della salita, il pistone salta il ciclo. Il vapore indica l’attivazione. È il pistone a fare da ostacolo.
- **Segnali.** Le lampade ai bordi delle rampe si accendono in sequenza. Due maniche a vento oscillano vicino agli stacchi. Gli oggetti leggeri restano spostabili. Il traffico scorre sotto il salto.
- **Primo giro.** Le finestre e i fari di arrivo si illuminano. La scorciatoia è chiusa.
- **Secondo giro.** La lamiera si abbassa al passaggio del primo sul salto principale. Al bivio si può seguire la curva larga verso gli sfiati oppure proseguire in diagonale in basso a sinistra sulla lamiera dorata. Una spia verde conferma l’apertura.
- **Terzo giro.** Il calzino a righe anticipa la raffica dei condizionatori. La metà più lontana dalle ventole resta libera.

## Integrazione e verifiche

I 180 nodi del giro principale e i 18 punti del ramo alternativo conservano gli assi R12. Fra i nodi 104 e 127 la via normale misura 37,40 unità e la scorciatoia 34,19. Il tracciato si separa dopo CP4 e ritorna prima di CP5. Un’unità corrisponde alla lunghezza di Scatto GT. I 56 file del kit di partenza, comprese le altre piste, il motore, i modelli delle vetture e le prove, sono identici agli originali. La V2 non interviene sui contorni.

Prove locali eseguite con Node 24, Three.js r170, Chromium 131, Playwright e SwiftShader. Il browser è stato avviato tramite un adattatore esterno. Per la pagina di prova i moduli sono stati risolti localmente, compresa la copia di Three.js.

- **Gara.** Tutte le prove del kit superate. In altre 24 gare con griglie da otto, 20 profili diversi e semi da 120 a 143, gli arrivi sono stati 192 su 192. Prima del traguardo ci sono stati 576 stacchi su ciascuna delle tre rampe del giro base e 156 sul ramo dorato, con 1.884 atterraggi. Sono stati registrati 114 urti con il drone e 14 con gli sfiati. Nessun accesso al ramo chiuso, nessuna caduta e nessun riposizionamento in queste 24 gare CPU.
- **Scatto GT.** Con sterzo e freno simulati il pilota ha preso la scorciatoia al secondo e al terzo giro, completando 11 salti. Forzando separatamente un ingresso troppo lento sui due salti nel vuoto, la vettura è ripartita dopo 1,75 s al nodo 87 e 1,72 s al nodo 104, misurati dal distacco.
- **Interazioni.** Verificati il rinvio della salita a botola occupata su tutti e tre gli sfiati, la riapertura al ciclo successivo e il sollevamento del drone dopo l’urto. Due simulazioni con lo stesso seme hanno restituito stati degli ostacoli e traiettorie di volo identici.
- **Immagine.** Controllate 11 posizioni per giro nei tre giri e riprese aggiuntive dei due rami. Il massimo nelle acquisizioni di `prove/foto.cjs` a 800 × 390 con fattore 1 è stato di 259.778 triangoli e 162 chiamate di disegno, entro i limiti di 370.000 e 220. Il menu è stato verificato anche a 640 × 300, 852 × 393, 1080 × 548 e 393 × 852.
- **Comandi.** Superati i controlli di `prove/tocchi.cjs` su avvio, sterzo parziale e pieno, freno con il secondo dito, rilascio, tastiera, pannello finale e nuova gara. Nessun errore di pagina.
- **Avvio.** Verificati menu e partenza nella pagina di prova e nella versione autonoma offline di 1.344.290 byte.
- **Prova su iPhone e Android fisici non eseguita** perché l’ambiente dispone di un browser con emulazione touch. Le prestazioni su questi telefoni restano da misurare.
- **Integrazione nel gioco completo e prova online non eseguite** perché il collaudo riguarda il kit locale. Nessuna pubblicazione o modifica al repository.

## Da valutare al volante

La traiettoria più corta espone a una caduta se si frena sulla rampa. Prima di ritoccare il varco di 1,76 conviene confrontare la via larga e quella dorata con la stessa auto. Su telefono resta da valutare quanto sia comodo il passaggio dalla vista sopraelevata all’inquadratura più bassa durante un sorpasso.

## Risultato completo di `node prove/controlla.mjs rooftop-rush`

```text

ROOFTOP RUSH — rooftop-rush

 OK  lunghezza del giro fra 6.000 e 13.600 px             10613 px
 OK  mezza corsia mai sotto 1,4 unità                     1.40
 OK  nessuna piega: raggio ≥ mezza corsia                 minimo 1.02 al nodo 126.3
 OK  la corsia non si sovrappone a se stessa              nessuna
 OK  pendenza massima 0,7                                 0.66 al nodo 94.3
 OK  passaggio libero ≥ 1,3 unità ovunque                 minimo 2.80 al nodo 52.2
 OK  CPU: tutte le auto arrivano (6 e 8 auto, 4 semi)     56/56
 OK  CPU: meno di una ripresa ogni 4 auto                 0 riprese
 OK  giro di Scatto GT fra 22 e 55 secondi                40.3 s
 OK  stesso seme, stessa gara                             8784 passi
 OK  pilota bravo: finisce                                1° 125s, 1° 125s, 1° 125s, 2° 125s
 OK  pilota medio: finisce                                3° 137s, 5° 145s (1 riprese), 4° 134s, 4° 135s (1 riprese)
 OK  pilota alle prime armi: finisce                      6° 195s (4 riprese), 6° 195s (5 riprese), 6° 181s (1 riprese), 6° 178s
 OK  pilota pessimo: finisce                              6° 317s (10 riprese), 6° 284s (4 riprese), 6° 312s (7 riprese), 6° 317s (9 riprese)

 dove si riparte e dove si prendono i rami: ramo@105×50

 Tutte le prove obbligatorie passate

```
