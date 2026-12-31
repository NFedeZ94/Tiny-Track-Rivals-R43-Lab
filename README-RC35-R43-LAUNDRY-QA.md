# R43 — Laundry Slide rifatto, sopra la R42 dei modellini

Base: `dot-rc35-r42-modellini`, commit `74c7376`. Ramo `claude-rc35-r43-laundry`, versione `R45-RC35-POST-COLLAUDO-R43-LAUNDRY-QA`. Contiene tutto quello che c'è nella R42 (modellini revisionati, garage rigido, guide delle modalità, premi agli ultimi, rocce del Giardino) e nella R41 (Playroom). Nessun merge, nessun deploy, nessuna modifica a `main`, ai volumi o alle variabili di Altare: non serve nessuna variabile nuova.

Due commit: il primo è il circuito, il secondo la pulizia dei controlli e la correzione dei pesi online.

## Il circuito (decimo)
La lavanderia sulla mappa del progetto S3.1: piastrelle, tappeto verde, lavatrice, asciugatrice, stendino, asse da stiro. Una scala sola: un'auto è lunga quanto una molletta grande. I cordoli sono mollette, con qualche bottone. Nessuna scritta, nessuna freccia, telecamera fissa a 50 gradi come negli altri.

## Che cosa succede in gara
- **Primo giro.** L'asse da stiro sta in piedi: si va per la strada.
- **Quando il primo comincia il giro 2** parte la centrifuga: la lavatrice balla, l'asse cade sugli asciugamani e diventa la scorciatoia, sopra l'acqua saponata. L'asse resta dritta: si sale e si scende sugli asciugamani piegati. Poco meno di un secondo a giro.
- **Schiuma.** Con la centrifuga l'oblò perde: la curva all'esterno della lavatrice si copre di schiuma e si scivola. L'interno resta asciutto.
- **La lavatrice cammina.** Ogni 8 secondi fa quattro saltelli verso la strada e torna indietro.
- **Fissi:** la ciabatta, il mucchio di panni, il ferro da stiro sul sottopentola, il rullo per i pelucchi. Dal rullo si passa in due modi: stretto, saltando sul manico, o largo.
- **Si spostano:** la saponetta, che lascia una scia scivolosa, e i due rocchetti, uguali a quelli della scatola del cucito.
- **Il ferro sbuffa vapore** ogni 6 secondi e mezzo e spinge di lato. L'asse per lavare scuote le ruote. Una pallina dell'asciugatrice attraversa la strada a rimbalzi ogni 7 secondi. All'ultimo giro cadono calzini dallo stendino.

## Le CPU
Traiettorie nuove (strada 32,8 secondi a giro, asse 31,9). Scelgono da che parte passare al rullo e girano larghe attorno alle cose che si muovono.

| Tempo medio di gara, 8 auto | R42 | R43 |
| --- | --- | --- |
| Facile | 128,1 | 119,6 |
| Media | 108,9 | 109,9 |
| Difficile | 105,9 | 102,9 |

Quattro gare per riga, con chi gioca che va piano. A Difficile prendono l'asse 56 volte invece di 32. Una ripartenza sola in dodici gare da otto auto.

## Come è fatto
- `70f-laundry-3d.js` è la regola, `70a-cordoli-laundry.js` le misure, `assets/palco3d/laundry.js` la scena. Gioco, server delle stanze e replay leggono la stessa regola; la scena disegna soltanto.
- Le cose che si spostano le muove il server e viaggiano nel riquadro della scena (`s.o`), solo quando si muovono. Chi le urta le vede partire subito.
- Il vecchio rilascio dai pezzi fissi (R22) serviva solo a Playroom e Laundry: ora hanno pareti loro ed è uscito dalle regole di oggi. Le gare vecchie si rigiocano con i loro file, dove c'è ancora.
- Fisica, frequenze, parametri delle vetture, protocollo, ricompense e account non sono toccati.
- Stanze private: revisione `r43-laundry-v1`; una pagina vecchia rimasta aperta viene rifiutata. Le partite pubbliche usano il motore certificato di sempre.
- Carriera: scena nuova `palco-r43-laundry-v1` con l'archivio `race/replay-r43/`; tiene i premi agli ultimi e le cinque rocce del Giardino della R42. Prova a tempo di Laundry: versione `r45-trial-r43-laundry-v1`, record a parte da quelli della lavanderia vecchia, che restano dove sono. Nessun manifest storico riscritto.
- La scena vecchia (`laundry-slide-night-r17b.glb` e il suo codice) non serve più e non viene più scaricata: copia offline 190,6 MB invece di 211,0.
- Foto del menu nuova, presa accanto alla lavatrice. Consigli di guida riscritti nelle sei lingue.

## Corretto sulla R42 mentre si univa
- **CPU e treno del Playroom.** Con i premi agli ultimi le auto dietro arrivano più veloci e si tamponano davanti ai binari: una, rallentata da un'altra, teneva il gas e finiva sotto il treno (4 contatti in 336 passaggi). Ora ci ripensa se fa in tempo a fermarsi: 1 contatto in quelle otto gare, nessuno in altre dieci. È cambiata solo quella decisione.
- **Indirizzi.** Tre script cambiati nella R42 (`10b-mode-trial`, `27c-garden-engine-adapter`, `70g-giardino-pilot`) e i nove modelli 3D rivisti avevano ancora l'indirizzo vecchio: adesso è nuovo.
- **Divano.** Il divario fra Media e Difficile si misurava su due gare per livello; con i premi nuovi oscilla di più, quindi le gare sono quattro. La soglia è la stessa e il divario è 3,8 secondi.

## La pulizia (secondo commit)
- **Pesi delle auto nelle stanze private.** Il server usava già la tabella dei pesi di oggi, la pagina online ancora quella vecchia, e la misura vecchia della Polvere: negli urti il telefono prevedeva una spinta diversa da quella vera. Ora usano la stessa tabella. Era l'unico dei 19 controlli rossi che segnalava un difetto vero.
- **Quattro controlli aggiornati:** pesi, podio (due punti, uno nato con il garage rigido della R42) e voci dei motori.
- **Quattordici controlli tolti, in dieci file:** nove chiedevano di confrontare versioni che non ci sono più, cinque valevano per il D-pad fermo, sostituito dalla RC30 (`verify-moving-dpad-rc30`).
- Portato alla R42 anche `verify-chat-r22-entry-parity`, che contava ancora quattro rocce nel Giardino.

## Collaudi (sintetici, Node 22 e Chromium senza scheda video)
- Nuovi: `verify-laundry-r43-rules` (20 controlli), `-cpu` (4), `-scene` (12), `-online` (9), `-career-trial` (4).
- Suite intera: 202 file, 1203 controlli, nessuno rosso. Tre sono saltati se manca un browser: i due della R42 (`verify-r41-mode-guide`, `verify-r42-lobby-beta`) sono stati rieseguiti a parte con Chromium e passano.
- Contro la R42, passo per passo: gli altri undici circuiti identici in gara, Eliminazione e prova a tempo per 40 secondi, e nelle stanze private.
- I dodici circuiti sulla pagina vera, mezzo minuto di gara ciascuno: nessun errore di disegno.
- Un server vero della R42 con una gara di Laundry consegnata e non ancora giudicata, riavviato con questa versione: giudicata con i file di allora.
- Due pagine vere in una stanza privata: gara intera con una caduta di rete di quattro secondi, nessun errore di pagina.
- Aggiornate le prove che nominavano la lavanderia vecchia o la versione di prima; quelle dei cordoli che la usavano come esempio ora girano su Terrazza Veloce, il prossimo circuito da rifare. Nessuna soglia abbassata.

## Limiti noti
- Le CPU finiscono ancora nell'olio degli altri: è il pilota comune, cambiarlo tocca tutti i circuiti, quindi va fatto a parte.
- Il peso della scena in gara è 170–250 chiamate e 740–940 mila triangoli con otto auto, poco sopra Playroom: misurato qui, non su un telefono.

## Da provare a mano
Su un telefono vero: se si capisce da lontano che l'asse sta per cadere, se il rullo si prende bene stretto e largo con il D-pad, se la schiuma e la saponetta fanno scivolare il giusto, se il vapore non copre l'auto. Niente di tutto questo è stato provato su un telefono.
