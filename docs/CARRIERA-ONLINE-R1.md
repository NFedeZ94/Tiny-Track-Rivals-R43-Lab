# Carriera online R1: i progressi del telefono valgono anche online

Stato: **pronto per RC7**. Base: `ttr-dpad-rc6` (`1532d7d`). Chiude F03 di `KNOWN-ISSUES.md`.

Richiesta del proprietario (23/12/2026): «Certo che lo devi sistemare, altrimenti come possiamo fare a convalidare i progressi offline
per l'online?».

## La causa vera

La scheda F03 scritta con RC6 era sbagliata. Descriveva il motore locale della Carriera di una volta (`r45-license-engine-worker.js`), che il
gioco non usa più: la prova era stata fatta chiamando quel codice a mano, non giocando.

- La Carriera di oggi (versione 2: eliminazioni, sfide, vetture assegnate, gara finale) gira nel motore della pagina.
- L'interfaccia mandava al server solo le gare della versione 1, che non esiste più. Quindi **nessuna gara di Carriera è mai partita verso il
  server**, con o senza account.
- Secondo difetto: tra le vetture iniziali della vecchia politica c'era Lampo al posto di Turbo Van.

## Cosa cambia per il giocatore

- **Vinci una gara di Carriera e vale anche online**: medaglie e vetture sbloccate arrivano nel garage online.
- **Senza rete:** la gara resta sul telefono e parte da sola quando torna la rete.
- **Senza Profilo Pilota:** le gare vinte aspettano. Appena crei il profilo, o entri con il tuo, partono.
- **Guida, avversari e telecamera sono quelli di prima.** Non sono quelli delle gare online.
- **Mappamondo** accanto alla medaglia: è valida online. Nei risultati una riga dice a che punto è il controllo. In fondo alla Carriera:
  quante medaglie e quante auto valgono online, e quante gare aspettano.
- **Le medaglie vinte prima di RC7 restano sul telefono**, ma di quelle gare non esiste la registrazione: per averle online vanno rivinte.
  Il gioco lo dice su ogni evento.

## Come funziona

Il telefono non dice al server "ho vinto": manda i comandi, e il server rigioca la gara.

1. **Biglietto.** Alla partenza il client prepara id, seme, vettura, misura dello schermo e punto della rotazione degli avversari. Il seme
   nasce da pilota, evento, vettura e id: il server lo ricalcola, il telefono non lo sceglie.
2. **Registrazione.** Sessanta passi al secondo: `[passi, sterzo in ottavi, freno, oggetto]`. Una gara pesa pochi KB. Limiti: 54.000 passi
   (15 minuti) e 20.000 righe; oltre, la gara vale solo sul telefono.
3. **Replica.** `src/server/race/r45-career-replay.cjs` carica **gli stessi file del sito**, senza pagina, e rigioca i comandi. Non esiste una
   seconda copia del motore da tenere allineata.
4. **Verdetto.** Medaglie e sblocchi si calcolano dal risultato della replica, con le regole di `site/js/08-career-core.js`.

### Perché due computer diversi danno la stessa gara

- **Matematica fissa.** `Math.sin`, `exp`, `hypot` e simili danno ultime cifre diverse in Node, Chrome e Safari, e in una gara affollata la
  differenza cresce fino a cambiare chi vince. `src/client/main/core/steady-math.js` le sostituisce con versioni scritte in JavaScript,
  uguali ovunque. È il primo script della pagina.
- **Dadi separati.** Il caso della gara nasce dal seme e vale solo dentro il passo di gara. I suoni hanno i loro dadi.
- **Telecamera a passi.** Nell'eliminazione chi esce dallo schermo è fuori: la telecamera che giudica segue i passi della gara, non i
  fotogrammi del telefono. Il disegno mostra quella telecamera.
- **Circuito preparato di nuovo a ogni gara.** La seconda gara di fila sullo stesso circuito non eredita niente dalla prima.

### Sicurezza

- Il server accetta solo comandi: niente tempi, posizioni o medaglie dal client. Controlla prerequisiti, vettura posseduta, evento e schermo.
- `window.TTRCareerReplay` esiste solo nella copia senza pagina del server, mai nella pagina di chi gioca.
- Una gara vinta prima di avere un profilo appartiene al primo profilo che la manda da quel telefono.
- Una prova per volta per pilota, al massimo 30 l'ora: più di quante se ne possano vincere in un'ora. Coda comune di 360, come prima.
- Un controllo interrotto si ripete fino a tre volte.
- Il controllo parte solo quando non c'è una gara online in corso, in un processo separato con memoria limitata.

## Regola per chi cambia il gioco

**Una gara in attesa può essere rigiocata solo con i file con cui è stata corsa.** Se una versione cambia fisica, CPU, circuiti, vetture o
`08-career-core.js`, le gare ancora sul telefono verranno respinte dal server nuovo: il giocatore dovrà rivincerle. Prima di pubblicare una
modifica del genere si sceglie:

- avvisare di aprire il gioco con la rete prima dell'aggiornamento, che basta finché i giocatori sono pochi;
- oppure tenere sul server anche i file vecchi e scegliere la copia dalla versione scritta nella prova.

Dopo ogni modifica al gioco: `tests/verify-career-live.py` corre nella pagina e confronta ogni passo con la replica. Se fallisce, qualcosa
fuori dal passo di gara (disegno, suono, orologio, `Math.random`) sta decidendo la gara.

## File

| File | Compito |
|---|---|
| `src/client/main/core/steady-math.js` | Matematica uguale ovunque |
| `src/client/main/core/06-game-legacy/07b-career-proof.jsfrag` | Registra i comandi, telecamera a passi, replica |
| `src/client/main/modes/r45-career-proof-client.js` | Gare in attesa sul telefono, invio, stato |
| `src/shared/modes/main+cloud/r45-career-proof-seed.js` | Seme, uno solo per client e server |
| `src/server/race/r45-career-replay.cjs` | Rigioca la gara con i file del sito |
| `src/server/cloud/server-foundation/r45-career-online.cjs` | Evento ammesso, medaglie, vetture |
| `src/server/cloud/server-foundation/r45-career-proofs.cjs` | Ricezione, coda, verdetto |

La vecchia strada (Carriera versione 1 e licenze) resta sul server e non è usata dal gioco. La prova a tempo certificabile non cambia.
