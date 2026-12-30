# R40 — Eliminazione: quando si resta in due l'inquadratura si stringe

Base: `claude-rc35-r39-garage`, commit `26b68d53ab34d40b01192363530455afc5e7d983`. Ramo `claude-rc35-r40-eliminazione`, versione `R45-RC35-POST-COLLAUDO-R40-DUEL-QA`. Contiene tutto quello che c'era nella R39 (Sofa, R38 di Dot, garage nuovo). Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare: non serve nessuna variabile nuova.

## La regola (decisa dal proprietario il 30/12)
- **Restano due auto.** Dopo 15 secondi senza un vincitore l'inquadratura si avvicina, e così ogni 15, per tre volte (88, 78 e 69% di quella intera). Dopo altri 15 secondi, un minuto in tutto, vince chi è davanti.
- **Restano solo auto della CPU.** Dopo 15 secondi chi è davanti prende il punto e si riparte (prima 8). Qui l'inquadratura non si stringe: nessuno sta più giocando.
- Ogni tratto dura uguale: 15 secondi, sempre.
- Due scelte di chi l'ha costruita, dette al proprietario: a stringersi è la strada **dietro**, quella davanti si vede quasi come prima; ogni passo dura un secondo, con un suono e una barretta di quattro tacche sotto i punti, senza parole. L'ultima è arancione.
- Con tre o più auto in gara non cambia niente. A ogni manche nuova si riparte dall'inquadratura intera.
- Vale offline, in Carriera (missioni a Eliminazione e duello finale) e nelle stanze private. Le partite pubbliche usano il motore certificato di sempre e restano come sono.

## Che cosa succede davvero
Quarantacinque duelli simulati sui dodici circuiti, due auto con la stessa guida: 4 finiti prima che si stringa, 13 dopo il primo passo, 16 dopo il secondo, 9 dopo il terzo, 3 allo scadere del minuto. Quasi sempre decide la guida, non l'orologio. Una manche fra quattro auto alla pari durava anche 414 secondi, ora al massimo 205; nove su dieci stanno sotto i 101 (prima 140).

## Trovato e corretto durante il collaudo
- **Online l'inquadratura comune andava a scatti**, 30 al secondo come arrivano dal server: ora scorre sull'orologio degli avversari. Sobbalzo medio da un fotogramma all'altro da 8 pixel a 1.
- **Biliardo online: dopo un blocco dello schermo** (il primo caricamento, una notifica) gli avversari restavano indietro nel tempo e recuperavano piano, anche per molti secondi. Gli altri undici circuiti riprendevano già subito il passo; ora anche questo. Lo sterzo non è toccato.
- In due copie del modulo di Carriera un nome non era definito (`R39_CAREER_SCENE`): avrebbe dato errore se una gara con la scena nuova fosse passata di lì. Oggi non ci passa nessuna. Corretto.

## Come è fatto
- `10c-mode-elimination.js` (gioco e pagina online): `closing(secondi)` dice quanto si stringe e quanto si guarda avanti, `clock()` disegna le tacche. Regola, server e replay usano la stessa funzione.
- Stato online: `elimination.duel` (secondi da quando si è in due) e il rettangolo dell'inquadratura già stretto. Una pagina vecchia rimasta aperta viene rifiutata: revisione delle stanze private `r40-duel-v1`.
- Carriera: scena nuova `palco-r40-duel-v1` con l'archivio `race/replay-r40/`. Le gare corse con la R39 si rigiocano con i file della R39: l'archivio `race/replay-r39/` ha preso copia di quelli cambiati qui. Nessun manifest storico riscritto.
- Copia offline: 975 file, 214,4 MB, versione `495445de20a123e53bcd`.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovo `verify-elimination-closing-r40` (6 controlli): i tempi dei tre passi e del minuto, chi vince, l'inquadratura che segue senza salti e tiene sempre dentro chi è davanti, tre auto che non si stringono, sola CPU a 15 secondi, il server che manda lo stesso rettangolo, le due pagine con le stesse tacche. Visti fallire prima della regola.
- Aggiornate le prove che nominavano la versione di prima, quella degli 8 secondi (ora 15) e quella che voleva il Biliardo senza recupero. Nessuna soglia abbassata.
- Suite intera: 194 file, 1107 controlli passano, 19 no in 13 file, gli stessi 19 della R39 (confronti che vogliono la cartella di una versione vecchia, aspettative e chiavi superate).
- Contro la R39, passo per passo e a parità di auto: gara e prova a tempo identiche sui dodici circuiti, stanze private identiche in gara, Eliminazione identica fino al momento in cui si resta in due.
- Carriera: un server vero della R39 con una missione a Eliminazione consegnata e non ancora giudicata, riavviato con questa versione: giudicata, medaglia al suo posto. Le missioni a Eliminazione di Garage Grid, Sofa e Terrazza e il duello finale, corse con i file della R39, la R40 le rigioca uguali; e corse con le regole nuove arrivano tutte in fondo e il server trova lo stesso risultato.
- Due pagine vere con una linea simulata: Eliminazione su Biliardo e Sofa, i passi si vedono insieme sui due schermi, nessun errore di pagina.

## Limiti noti
- Con tre o più auto non c'è un limite di tempo: fra un'uscita e l'altra passano di solito 15 secondi, nove volte su dieci meno di 34, una volta 119.
- Nelle partite pubbliche due CPU alla pari possono ancora girare a lungo: ci vuole una versione nuova del motore certificato.

## Da provare a mano
Eliminazione in due su due telefoni veri: se i passi si sentono e si capiscono, se la barretta si legge, se l'ultimo passo è troppo stretto con le auto grandi. Niente di tutto questo è stato provato su un telefono.
