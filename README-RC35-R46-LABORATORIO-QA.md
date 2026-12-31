# R46 — Laboratorio Finale rifatto: i dodici circuiti sono tutti in 3D

Base: `claude-rc35-r45-terrazza`, commit `f031911`, che a sua volta sta sopra `dot-rc35-r44-consolidata`. Ramo `claude-rc35-r46-laboratorio`, versione `R45-RC35-POST-COLLAUDO-R46-LABORATORIO-QA`. Contiene quindi anche la Terrazza nuova. Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare: non serve nessuna variabile nuova.

## Il circuito (dodicesimo e ultimo)
Il banco di un laboratorio di scienze di giorno, sulla mappa finale del progetto: piano verde acqua, piastrelle bianche, finestra. Provette, matracci, becchi Bunsen, microscopio, bilance, centrifuga, modelli di molecole. Una scala sola per tutto. I cordoli sono tappini colorati, con qualche puntale di pipetta. Nessuna scritta, nessuna freccia, telecamera fissa a 50 gradi.

## Che cosa succede in gara
- **La prima scorciatoia passa fra le provette.** Al primo giro la chiude un muretto di biglie d'acciaio. Nel secondo, quando ci arriva il primo, una provetta che frizza fa saltare il tappo: colpisce una calamita, che si stacca dall'asta, passa sopra le biglie e se le porta via. Da lì resta aperta: circa 1,1 secondi a giro.
- **La seconda è una lunga vaschetta di vetro piena d'acqua.** Poco più avanti, nello stesso giro, un termos ci versa l'azoto liquido e l'acqua gela: ci si corre sopra. È stretta e scivola, ma le sponde tengono dentro. Circa 1,6 secondi a giro.
- **L'agitatore magnetico.** L'ancoretta gira in mezzo alla strada e spinge via chi la tocca: si passa di qua o di là.
- **Il piatto girevole.** Da una parte porta avanti, dall'altra porta indietro: conta il lato che si sceglie.
- **La pozza di fluido strano.** È dura per chi corre e molle per chi va piano: chi ci arriva veloce passa sopra, chi rallenta ci affonda. Occupa solo una parte della strada.
- **Fisso:** un peso di ottone. Troppo pesante per una macchinina.
- **Si spostano:** due provettine e due tappi di gomma.
- All'ultimo giro il cilindro dietro il traguardo trabocca di schiuma: è solo scena.

## Le CPU
Traiettorie nuove (strada 36,9 secondi a giro, provette 35,7, vaschetta 35,3). Scelgono il lato giusto dell'ancoretta e del piatto girevole, entrano nel fluido solo se sono abbastanza veloci, si allineano prima di imboccare la vaschetta e si mettono in fila davanti alle due scorciatoie.

| Tempo medio di gara, 8 auto | R45 | R46 |
| --- | --- | --- |
| Facile | 164,9 (arrivate 14 su 28) | 135,1 (28 su 28) |
| Media | 143,7 | 122,5 |
| Difficile | 126,6 | 111,6 |

Quattro gare per riga, con chi gioca che va piano e un limite di 190 secondi. Nessuna ripartenza in tutte e dodici.

## Come è fatto
- `70f-laboratorio-3d.js` è la regola, `70a-cordoli-laboratorio.js` le misure, `assets/palco3d/laboratorio.js` la scena (87 KB). Gioco, server delle stanze e replay leggono la stessa regola; la scena disegna soltanto.
- `70c-attrezzi-gara-3d.js`, nato con la Terrazza, ora regge anche un circuito con due scorciatoie che si aprono in momenti diversi. La Terrazza si comporta come prima, passo per passo.
- L'ancoretta e il piatto dipendono dall'ora della gara. Online il server manda solo le cose spostate e l'ora in cui comincia a versarsi l'azoto, nello stesso riquadro di sempre (`s.o`). Il protocollo non cambia.
- Fisica, frequenze, parametri delle vetture, ricompense e account non sono toccati.
- Stanze private: revisione `r46-laboratorio-v1`; una pagina vecchia rimasta aperta viene rifiutata. Le partite pubbliche usano il motore certificato di sempre.
- Carriera: scena `palco-r46-laboratorio-v1` con l'archivio `race/replay-r46/`; tiene tutte le regole della R45. Prova a tempo del Laboratorio: versione `r45-trial-r46-laboratorio-v1`, record a parte da quelli del laboratorio vecchio. Nessun manifest storico riscritto.
- La scena vecchia (`lab-finale` in GLB, 13 MB, e il suo codice nel palco) non viene più scaricata: copia offline 159,6 MB invece di 172,5.
- Foto del menu nuova. Consigli di guida riscritti nelle sei lingue.

## Controlli tolti e aggiornati
- **Tolti tre:** `verify-r22-low-curbs`, `verify-r24-curb-art`, `verify-r24-curb-spacing`. Misuravano solo i cordoli del vecchio pilota condiviso, e il laboratorio era l'ultimo circuito che li usava.
- Aggiornati quelli che nominavano il laboratorio vecchio o la versione di prima.
- Il vecchio pilota condiviso (`70h-extra-pilot.js`) resta nel codice ma non guida più nessun circuito. Toglierlo del tutto è una pulizia a parte: lo leggono ancora diversi controlli.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi: `verify-laboratorio-r46-rules` (15 controlli), `-scene` (14), `-online` (11), `-cpu` (5), `-career-trial` (5).
- Suite intera: 216 file, 1295 controlli passati, nessuno fallito, 3 saltati perché manca un browser nella suite, come prima.
- Contro la R45, passo per passo: gli altri undici circuiti identici in gara, Eliminazione e prova a tempo per 25 secondi, e nelle stanze private. La Terrazza identica per una gara intera.
- I dodici circuiti sulla pagina vera, dieci secondi ciascuno, e il laboratorio per una gara intera: nessun errore di disegno.
- Due pagine vere in una stanza privata, gara intera, con 70 ms di ritardo e una caduta di rete di 4 secondi: quattro scorciatoie a testa, nessuna sbagliata, nessun errore di pagina.
- Un pilota di prova semplice, che mira solo un po' avanti, passa sempre in tutte e due le scorciatoie con tre auto diverse.
- Una gara di Carriera del laboratorio vecchio consegnata a un server R45 e giudicata da questo: accettata, con i file di allora. Rigiocati uguali anche il duello finale e due gare di altri circuiti.
- Garage e Giardino: immagini identiche al punto a quelle della R45.

## Limiti noti
- Le CPU finiscono ancora nell'olio degli altri: è il pilota comune, cambiarlo tocca tutti i circuiti.
- In gara la scena fa 140–258 chiamate e arriva a 900 mila triangoli con otto auto: misurato qui, non su un telefono.
- Nelle stanze private, quando un'altra auto è molto vicina il telefono aspetta il server per lo sterzo: è la regola comune del gioco online, vale per tutti i circuiti e qui non è cambiata.

## Da provare a mano
Su un telefono vero: se si capisce che la calamita apre il passaggio, se la vaschetta gelata si imbocca bene con il D-pad, se il lato buono del piatto girevole si riconosce, se l'ancoretta si evita in tempo. Niente di tutto questo è stato provato su un telefono.
