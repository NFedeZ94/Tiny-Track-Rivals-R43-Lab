# R41 — Playroom Panic rifatto: il treno, le due rampe e il castello con il ponte levatoio

Base: `claude-rc35-r40-eliminazione`, commit `d42cfbe33bfc80485a392b5a8ec11ca83c87f542`. Ramo `claude-rc35-r41-playroom`, versione `R45-RC35-POST-COLLAUDO-R41-PLAYROOM-QA`. Contiene tutto quello che c'era nella R40 (Sofa, R38 di Dot, garage nuovo, Eliminazione che si stringe). Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare: non serve nessuna variabile nuova.

## Il circuito (nono)
La cameretta sulla mappa del progetto S3.1: tappeto a incastro, parquet, castello di mattoncini, trenino di legno, pista delle biglie, xilofono, orsetto, robot. Una scala sola: la locomotiva è lunga nove centimetri. I cordoli sono mattoncini bassi e radi, con qualche dado. Nessuna scritta, nessuna freccia, telecamera fissa a 50 gradi come negli altri.

## Che cosa succede in gara
- **Primo giro.** Il treno sta fermo in stazione e la porta del castello è chiusa: si va per la strada.
- **Quando il primo è all'ultima curva del giro 1** il treno fischia e parte. Uno spago legato al muso tira il ponte levatoio: la porta del castello scende, il ponte si posa e si passa **dentro** il castello, sotto le torri, che diventano trasparenti quando c'è un'auto. È la scorciatoia: poco più di un secondo in meno a giro.
- **Da lì in poi il treno gira** e attraversa la strada in due punti, ogni 17 secondi. A tutti e due i passaggi c'è una piccola rampa larga un terzo della strada, dai due lati opposti: a destra al primo, a sinistra al secondo. Chi la prende salta il treno con la capriola all'indietro. Sul resto della strada si passa prima, o si aspetta.
- **Chi prende il treno** viene spinto di lato e riparte: nessun respawn, nessun blocco.
- **Lo xilofono** suona sotto le ruote, una nota per barra. **All'ultimo giro** la pista delle biglie si apre e ne escono nove.

## Le CPU
Traiettorie nuove (strada 26,2 s a giro, castello 25,0). Decidono prima dei binari: passare, saltare dalla rampa o aspettare. In otto gare da otto auto non hanno mai preso il treno: 85 salti, 3 attese, la più lunga 1,6 secondi. Il castello lo prendono sempre, dal secondo giro.

| Tempi medi per giro (5 gare) | R40 | R41 |
| --- | --- | --- |
| Facile | 33,1 · 29,4 | 32,7 · 29,3 |
| Media | 31,5 · 28,2 · 27,1 | 30,0 · 27,3 · 27,3 |
| Difficile | 31,1 · 27,1 · 25,6 | 28,9 · 25,8 · 26,4 |

Il terzo giro a Difficile è più lento di prima: è il treno, che la stanza vecchia non aveva.

## Come è fatto
- `70f-playroom-3d.js` è la regola (treno, passaggi, rampe, castello, decisioni della CPU), `70a-cordoli-playroom.js` le misure, `assets/palco3d/playroom.js` la scena. Gioco, server delle stanze e replay leggono la stessa regola; la scena disegna soltanto.
- Il pilota comune ha un solo punto nuovo, `aspetta`, che gli altri circuiti non usano. Fisica, frequenze, parametri delle vetture, protocollo, ricompense e account non sono toccati.
- Stanze private: revisione `r41-playroom-v1`; una pagina vecchia rimasta aperta viene rifiutata. Le partite pubbliche usano il motore certificato di sempre.
- Carriera: scena nuova `palco-r41-playroom-v1` con l'archivio `race/replay-r41/`. Le gare corse prima si rigiocano con i loro file. Prova a tempo del Playroom: versione `r45-trial-r41-playroom-v1`, record a parte da quelli della stanza vecchia, che restano dove sono. Nessun manifest storico riscritto.
- La scena vecchia (`playroom-panic-night-r8.glb` e il suo codice) non serve più e non viene più scaricata: copia offline 977 file, 199,0 MB invece di 214,4.
- Foto del menu nuova. Consigli di guida riscritti nelle sei lingue.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi: `verify-playroom-r41-rules` (14 controlli), `-cpu` (4), `-scene` (14), `-online` (6), `-career-trial` (4).
- Suite intera: 199 file, 1137 controlli passano, 19 no in 13 file, gli stessi 19 della R40 (confronti che vogliono la cartella di una versione vecchia, aspettative e chiavi superate).
- Aggiornate le prove che nominavano la stanza vecchia o la versione di prima; quelle dei cordoli che la usavano come esempio ora girano su Laundry Slide, il prossimo circuito ancora da rifare. Nessuna soglia abbassata.
- Contro la R40, passo per passo: gli altri undici circuiti identici in gara, Eliminazione e prova a tempo per 60 secondi, e nelle stanze private.
- Un server vero della R40 con una gara del Playroom consegnata e non ancora giudicata, riavviato con questa versione: giudicata con i file di allora, medaglia al suo posto.
- Due pagine vere in una stanza privata: gara intera con una caduta di rete di quattro secondi ed Eliminazione in due, nessun errore di pagina.

## Limiti noti
- Le CPU finiscono ancora nell'olio degli altri: 0,4 volte a giro qui, al Market e al Bagno, 0,8 al Sofa. È il pilota comune: cambiarlo tocca tutti i circuiti, quindi va fatto a parte.
- Il peso della scena in gara è 120–215 chiamate e 370–750 mila triangoli con otto auto: misurato qui, non su un telefono.

## Da provare a mano
Su un telefono vero: se si capisce da lontano che arriva il treno, se le due rampe si prendono bene con il D-pad, se dentro il castello si vede sempre la propria auto, se il fischio e le catene si sentono. Niente di tutto questo è stato provato su un telefono.
