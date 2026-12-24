# Rilascio CLEAN RC11 su Altare (versione di prova)

Stato: **pronto, non pubblicato**. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare.
Contiene tutto da RC3 a RC10: chi ha ancora una versione precedente può passare direttamente a RC11.

- **Ramo sorgente:** `ttr-desk-drift-3d-rc11`, sopra `ttr-garage-studio-rc10` (`a4cd6f6`). CI GitHub: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc11`, genitore `deploy-r45-clean-rc10` (`3a1b2ca`). Uguale a `build/runtime`.
- **Rispetto a RC10:** cambiano la pagina, il client, la guida della CPU solo nelle gare 3D sulla scrivania, il palco 3D e la copia offline. Server,
  protocollo online, motore delle gare online, account e formato dei dati: uguali, byte per byte.

## Cosa cambia rispetto a RC10

**Desk Drift è in 3D** nelle gare veloci, come Colazione Turbo e Box di Biliardo. Il percorso è quello di sempre.

1. **Il vuoto è vero.** Dov'era il quadrato scuro la scrivania finisce: righello, sgabello, righello, e sotto il pavimento. Chi sbaglia cade.
2. **Scorciatoia.** Una boccetta rovesciata ha fatto un lago d'inchiostro. Al primo giro il righello che lo scavalca è girato di lato, trattenuto da un
   elastico teso: chi ci prova rimbalza. Al secondo giro, poco prima che il primo arrivi al bivio, salta la puntina, l'elastico tira e il righello scatta
   al suo posto e vibra. Chi esce di lato affonda e riparte prima del bivio.
3. **Ultimo giro.** Si rovescia il portapenne e nove matite rotolano attraverso il rettilineo. Si spostano passandoci sopra e non rallentano.
4. **Cordoli:** quattro su cinque sono graffette colorate, poi puntine, mollette, gommine e trucioli di matita.
5. **Macchie d'inchiostro e palle di carta** ci sono ancora: la macchia la fa una stilografica che scende, trema e gocciola, con due secondi di avviso.
6. **Dal pomeriggio alla sera:** il sole cala mentre si corre e alla fine è accesa la lampada. La sveglia va avanti, la calcolatrice conta i secondi, tre
   tasti della tastiera fanno da semaforo.
7. **CPU:** sul vuoto passa in fila invece di spingersi giù.
8. Dieci suoni nuovi, fatti con le formule come gli altri.

Dettagli in `docs/PALCO-3D-R1.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc11` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC11`.
5. Chi usava la copia offline deve riscaricarla (113 MB): quella vecchia viene eliminata da sola.

## Da provare sul telefono

- **Desk Drift, gara veloce, otto auto.** Il righello giallo e quello azzurro sul vuoto sono larghi abbastanza? Cadere apposta una volta.
- Al primo giro andare contro l'elastico; al secondo prendere il righello d'acciaio, una volta dritti e una uscendo di lato.
- All'inizio del terzo giro le matite si vedono e si sentono?
- Le auto si distinguono anche di sera, alla fine della gara?
- Poi Impostazioni → Diagnostica → **Esporta tutte le gare**.
