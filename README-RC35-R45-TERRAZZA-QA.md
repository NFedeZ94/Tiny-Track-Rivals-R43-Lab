# R45 — Terrazza Veloce rifatta, sopra la R44 consolidata

Base: `dot-rc35-r44-consolidata`, commit `efbe75e`. Ramo `claude-rc35-r45-terrazza`, versione `R45-RC35-POST-COLLAUDO-R45-TERRAZZA-QA`. Contiene tutto quello che c'è nella R44 di Dot (Laundry, limite delle macchie d'olio vicine, garage, podio e bagno sistemati). Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare: non serve nessuna variabile nuova.

## Il circuito (undicesimo)
Una terrazza sul mare a fine pomeriggio, sulla mappa del progetto S3.1: doghe, vasi di fiori, limoni, balaustra bianca, muro di casa con le persiane. Una scala sola per tutto. I cordoli sono conchiglie, con qualche sassolino. Nessuna scritta, nessuna freccia, telecamera fissa a 50 gradi.

## Che cosa succede in gara
- **La scorciatoia è il vicolo fra i vasi.** Al primo giro lo chiude un cappello di paglia. Nel secondo, quando il primo gira attorno alla lanterna, una raffica lo solleva, glielo fa volare sopra e lo infila sulla lanterna. Il vicolo resta aperto: circa 1,7 secondi a giro.
- **Il vento.** Da quel momento torna ogni nove secondi e spinge tutti dalla stessa parte. Poco prima corrono le girandole.
- **La pozza.** L'annaffiatoio gocciola sul primo rettilineo: a sinistra si passa all'asciutto, a destra una doga scollata fa da rampa e si salta sopra l'acqua.
- **Il tubo dell'acqua** attraversa la strada in due punti: un sobbalzo.
- **Fissi:** un vaso rovesciato con la sua terra, che frena. All'esterno la strada è libera.
- **La tartaruga** attraversa piano il rettilineo di sinistra. Se la toccano si chiude nel guscio, si ferma un momento e riparte.
- **Si spostano:** tre limoni. All'ultimo giro la buganvillea perde i petali.

## Le CPU
Traiettorie nuove (strada 29,1 secondi a giro, vicolo 27,4). Tengono conto del vento, scelgono la doga quando a sinistra non c'è posto e aspettano o girano attorno alla tartaruga. Nel vicolo si mettono in fila già davanti all'ingresso, ci arrivano larghe e non ci entrano se c'è l'olio di un altro.

| Tempo medio di gara, 8 auto | R44 | R45 |
| --- | --- | --- |
| Facile | 121,5 | 106,1 |
| Media | 103,5 | 97,9 |
| Difficile | 99,8 | 90,8 |

Quattro gare per riga, con chi gioca che va piano. A Difficile prendono il vicolo 50 volte invece di 37.

## Come è fatto
- `70f-terrazza-3d.js` è la regola, `70a-cordoli-terrazza.js` le misure, `assets/palco3d/terrazza.js` la scena (91 KB). Gioco, server delle stanze e replay leggono la stessa regola; la scena disegna soltanto.
- `70c-attrezzi-gara-3d.js` raccoglie quello che serve a più di un circuito: pareti girate, cose leggere, rampa, scorciatoia con la fila. Lo userà anche il laboratorio. I circuiti già fatti non lo usano e non cambiano.
- Il vento dipende dall'ora della gara, la tartaruga dalle sue soste: online il server manda solo le cose spostate e quelle soste, nello stesso riquadro di sempre (`s.o`). Il protocollo non cambia.
- Fisica, frequenze, parametri delle vetture, ricompense e account non sono toccati.
- Stanze private: revisione `r45-terrazza-v1`; una pagina vecchia rimasta aperta viene rifiutata. Le partite pubbliche usano il motore certificato di sempre.
- Carriera: scena `palco-r45-terrazza-v1` con l'archivio `race/replay-r45/`; tiene tutte le regole della R44. Prova a tempo della Terrazza: versione `r45-trial-r45-terrazza-v1`, record a parte da quelli della terrazza vecchia. Nessun manifest storico riscritto.
- La scena vecchia (`terrazza-veloce-night-r10.glb` e il suo codice) non viene più scaricata: copia offline 172,5 MB invece di 190,6.
- Foto del menu nuova. Consigli di guida riscritti nelle sei lingue.

## Corretto mentre si lavorava
- **Due suoni del bagno.** Nella R43 la saponetta e la schiuma della lavanderia avevano preso il nome di due suoni del bagno e li coprivano: il bagno ha di nuovo i suoi.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi: `verify-terrazza-r45-rules` (17 controlli), `-scene` (12), `-online` (11), `-cpu` (6), `-career-trial` (5).
- Suite intera, 214 file. Tre file sono passati solo rilanciati da soli: due leggono la storia del repository, che nella copia di prova mancava; `verify-shared-overview-ws-r18` aspetta messaggi in tempo reale e sotto carico è scaduto due volte, poi quattro passaggi su quattro. Tre controlli sono saltati perché manca un browser nella suite, come prima.
- Contro la R44, passo per passo: gli altri undici circuiti identici in gara, Eliminazione e prova a tempo per 30 secondi, e nelle stanze private.
- I dodici circuiti sulla pagina vera, dieci secondi di gara ciascuno: nessun errore di disegno.
- Una gara di Carriera della terrazza vecchia consegnata a un server R44 e giudicata da questo: accettata, con i file di allora.
- Due pagine vere in una stanza privata, gara intera: nessun errore di pagina.
- Aggiornate le prove che nominavano la terrazza vecchia o la versione di prima. Tolta la parte che misurava il vecchio tubo disegnato.

## Limiti noti
- Fuori dal vicolo le CPU finiscono ancora nell'olio degli altri: è il pilota comune, cambiarlo tocca tutti i circuiti.
- In gara la scena fa 141–215 chiamate e 470–905 mila triangoli con otto auto: misurato qui, non su un telefono.

## Da provare a mano
Su un telefono vero: se si capisce che il cappello sta per volare via, se il vento si corregge bene con il D-pad, se la doga si centra, se la tartaruga si vede in tempo. Niente di tutto questo è stato provato su un telefono.
