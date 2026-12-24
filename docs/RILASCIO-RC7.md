# Rilascio CLEAN RC7 su Altare (versione di prova)

Stato: **superato da RC8** (`docs/RILASCIO-RC8.md`), che lo contiene per intero. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non
ha accesso ad Altare.
Contiene tutto RC3, RC4, RC5 e RC6: chi ha ancora RC2 può passare direttamente a RC7.

- **Ramo sorgente:** `ttr-carriera-online-rc7`, sopra `ttr-dpad-rc6` (`1532d7d`). CI GitHub verde: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc7`, genitore `deploy-r45-clean-rc6` (`5b737e9`). 2307 file, uguali a `build/runtime`.
- **Rispetto a RC6:** 3 file nuovi e 23 modificati: 20 in `site/`, 4 in `cloud/`, 2 in `race/`. Protocollo online, motore delle gare online,
  `start.cjs`, account e formato dei dati: uguali.

## Cosa cambia rispetto a RC6

1. **I progressi della Carriera valgono anche online.** Il telefono registra i comandi, il server rigioca la gara e assegna medaglie e
   vetture. Funziona anche per le gare vinte senza rete o prima di creare il Profilo Pilota.
2. **Si vede cosa vale online:** mappamondo accanto a medaglie e auto, riquadro ONLINE in ogni evento, riga nei risultati, conteggio in
   fondo alla Carriera.
3. **Rigiocando lo stesso circuito in Carriera**, il gioco lo prepara di nuovo ogni volta: niente resta spostato dalla gara prima.

Avversari, guida e telecamera della Carriera restano quelli di RC6. Dettagli in `docs/CARRIERA-ONLINE-R1.md`.

## Da sapere

- **Le medaglie vinte prima di RC7 vanno rivinte per averle online:** di quelle gare non esiste una registrazione. Sul telefono restano.
- Il controllo dura pochi secondi e parte solo se non c'è una gara online in corso. Mentre controlla, il server usa circa 110 MB in più.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc7` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC7`.
5. Chi usava la copia offline deve riscaricarla (110 MB): quella vecchia viene eliminata da sola.

## Da provare sul telefono

- **Con il Profilo Pilota:** vincere Colazione Turbo in Carriera. Nei risultati, in pochi secondi, "Online: controllo in corso…" deve
  diventare "Valida anche online". Poi, nel garage online, deve esserci Aero R.
- **Senza rete:** modalità aereo, vincere Box di Biliardo, togliere la modalità aereo e aprire la Carriera: l'attesa deve sparire da sola.
- **Un'eliminazione:** la telecamera deve seguire il gruppo senza scatti.
- Se compare "Online: gara non convalidata": "Esporta tutte le gare" e mandare il file a Claude. Contiene i comandi della gara respinta.
- Restano da provare D-pad (RC6), musiche e motori (RC5).

## Se qualcosa non va

Rimettere `deploy-r45-clean-rc6` e riavviare. I dati sono compatibili: le medaglie già convalidate restano, le gare in attesa aspettano sul
telefono.

## Test eseguiti

- `npm run build`: PASS, 2307 file. Manifest offline `9617b2ffd3a751147b46`, uguale dopo due build.
- `npm test`: 88 unitari, 105 server gara, 1 gateway, 3 online R45, 2 golden, 4 prove con D-pad, 7 repliche di Carriera, 56 cloud.
  Barriera righe: PASS. Test clock: 7/7.
- Browser: 198 controlli, 8 di Carriera e 8 dal vivo, `PASS_FOR_MANUAL_REVIEW`.
- **Tutti i 13 eventi della Carriera corsi nella pagina** con tocchi simulati e fotogrammi irregolari, più una rivincita: 14 gare,
  posizioni uguali a ogni controllo. Le stesse gare rigiocate con il motore JavaScript del server (V8) e con quello di Safari
  (JavaScriptCore, qui dentro Bun): uguali bit per bit.
- **Telecamera delle eliminazioni:** il codice di RC6 e quello nuovo, sulla stessa gara e nello stesso fotogramma, in quattro circuiti:
  differenza mediana 0 px, 99% dei fotogrammi entro 4 px. Il resto è un fotogramma di anticipo quando cambia il capofila.
- **Percorso del giocatore** con gateway locale e account sintetici: gara vinta con un dito simulato sul D-pad, valida online in 5,1 s, Aero R nel garage;
  eliminazione vinta senza rete, inviata al ritorno; gara vinta senza profilo, valida dopo la registrazione.
- **Auto vinta usata online:** Enduro SP vinta in Carriera compare in sala, si sceglie e corre in una gara online con un secondo pilota
  sintetico.
- **Stessi dati fra RC6, RC7 e di nuovo RC6:** profilo e auto valide online conservati. Server spento a metà controllo: al riavvio il controllo
  riparte e si conclude.
- **Server con le variabili di Altare:** due gare convalidate in circa 6 s; memoria da 112 a 220 MB durante il controllo.
- **Aggiornamento da RC6** con copia offline: medaglie conservate. Gara vinta con il server spento: ancora in attesa dopo aver chiuso e
  riaperto il gioco.
- Testi nuovi guardati a schermo nelle sei lingue. Costo della simulazione e caricamento dei circuiti: come RC6.
- **Non fatto:** prove su iPhone e Android reali, gare online con persone vere, ascolto umano.

## Da osservare su Altare

Le medaglie valide online stanno nella cartella dei dati del server. Se dopo il cambio di ramo il profilo non c'è più, Altare cancella i
dati a ogni rilascio: va risolto prima di avere giocatori veri.
