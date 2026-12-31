# R50 — quaranta secondi per arrivare, e tutti li vedono

Base unica: `dot-rc35-r49-modellini-qa` (`5ff604ddf7`), che contiene la R48 online e i modellini S9. Versione: `R45-RC35-POST-COLLAUDO-R50-ARRIVO-QA`.
Nessuna variabile nuova. Restano identici circuiti, modelli, fisica, CPU, account, premi, Carriera e prove in attesa.

## Che cosa cambia

- **Gare online non a eliminazione** (gara veloce pubblica, classificata, eventi, stanze private): quando arriva il primo pilota vero, gli altri hanno **40 secondi** per tagliare il traguardo. Poi la gara finisce e parte la classifica; chi non è arrivato è in fondo, ordinato per strada fatta. Se arrivano tutti prima, finisce subito.
- **Prima erano 26 secondi, e sullo schermo non c'era niente che lo dicesse.** Chi era più indietro si trovava la classifica davanti all'improvviso.
- **Conto alla rovescia** nella riga in alto, accanto al nome della sala: una bandierina a scacchi e i secondi, senza parole. Diventa arancione negli ultimi dieci. Lo vede anche chi è già arrivato e chi rientra dopo aver perso la rete.
- L'arrivo delle auto del computer non fa partire niente. Nemmeno quello dell'auto di chi è uscito.
- Eliminazione invariata: ha già il suo orologio.

## Perché 40

Otto auto del computer sui dodici circuiti, motore delle sale: un giro del primo dura da 18 a 36 secondi, quindi 40 bastano a chi è indietro di un giro intero. A livello facile l'ultima auto arriva 14–30 secondi dopo il primo a livello difficile (44 al Garage Grid): con 26 una parte restava fuori.

## Come funziona

- Il limite è uno solo, `FINISH_WAIT` in `race/r45-bagno-r11-online-lab.cjs`. Il server lo scrive nello stato della gara (`finishBy`, in tempo di gara): viaggia una volta sola, pochi byte.
- La pagina di oggi lo legge e lo mostra (`site/lab-r22d/js/71-tempo-arrivo.js`). Una pagina rimasta alla R48 ignora il campo: corre con le stesse regole, senza vedere il conto.
- La pagina di prima, per i telefoni senza WebGL2, e i motori vecchi del server non sono stati toccati.

## Correzione alle note della R48

Lì era scritto che una gara online finisce solo quando arrivano tutti i piloti veri, con un tetto di 15 minuti. Non è vero: il limite di 26 secondi c'era già. I 15 minuti valgono solo se nessun pilota vero arriva mai. Il testo è stato corretto.

## Collaudo

- Suite intera sul ramo completo, modellini S9 compresi: 227 file, 1.356 prove passate, nessuna fallita, 3 saltate come sempre.
- Prove nuove, `verify-online-r50-finish.cjs` (8): i quaranta secondi, chi arriva un giro dopo, la gara che finisce subito quando sono arrivati tutti, le auto del computer che non contano, l'Eliminazione, il campo nello stato, il conto e il suo posto sullo schermo.
- Due pagine vere collegate al server, un pilota che arriva e uno che non arriva mai: conto da 40 a zero su entrambe, poi classifica, su Sofa Loop, Terrazza Veloce e Bagno Sprint. Rete tagliata per quattro secondi durante il conto: al rientro è ancora giusto. Nessun errore di pagina.
- Su sette misure di schermo, da 568 a 1180 pixel, la bandierina non copre nessuna scritta.

## Limiti dichiarati

Nessuna prova su un iPhone o un Samsung veri, nessuna su Altare.

Ritorno indietro: `dot-rc35-r49-modellini-qa`.
