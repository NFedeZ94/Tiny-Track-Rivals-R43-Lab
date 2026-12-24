# Rilascio CLEAN RC11 su Altare (versione di prova)

Stato: **pronto, non pubblicato**. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare.
Contiene tutto da RC3 a RC10: chi ha ancora una versione precedente può passare direttamente a RC11.

- **Ramo sorgente:** `ttr-desk-drift-3d-rc11`, sopra `ttr-garage-studio-rc10` (`a4cd6f6`). CI GitHub: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc11`, genitore `deploy-r45-clean-rc10` (`3a1b2ca`). Uguale a `build/runtime`.
- **Rispetto a RC10:** cambiano la pagina, il client, il palco 3D e la copia offline. Server, protocollo online, motore delle gare online, account e formato
  dei dati: uguali, byte per byte.

## Cosa cambia rispetto a RC10

**Desk Drift è in 3D** nelle gare veloci, sulla **mappa S3.1** del proprietario, con lo stile di Colazione Turbo e Box di Biliardo.

1. **Il percorso** è quello del pacchetto S3.1, punto per punto: due righelli larghi sul vuoto, due ripiani, la passerella in mezzo, poi la scrivania con
   tastiera, mouse, blocchi, squadre e compasso. Dove finisce il legno si cade davvero, fino al pavimento.
2. **Scorciatoia.** Un calamaio di ceramica rovesciato ha fatto un lago d'inchiostro. Lo scavalca un righello di legno **dritto e rigido**, con due rampe
   fatte di gomme da cancellare: una per salire, una per scendere. Al primo giro il righello è girato di lato, trattenuto da un elastico teso: chi ci prova
   rimbalza. Al secondo giro, poco prima che il primo arrivi al bivio, salta la puntina, l'elastico tira e il righello batte sulle rampe. Chi esce di lato
   affonda e riparte prima del bivio.
3. **Oggetti che rispondono**, come nella mappa: il cavo del mouse e l'anello elastico fanno fare un saltello, il rotolo di nastro scappa via, le gomme
   ributtano indietro, il temperino ferma.
4. **Ultimo giro.** Si rovescia il portapenne e nove matite rotolano attraverso il rettilineo. Si spostano passandoci sopra e non rallentano.
5. **Cordoli:** quattro su cinque sono graffette colorate, poi puntine, mollette, gommine e trucioli di matita.
6. **Macchie d'inchiostro e palle di carta** ci sono ancora: la macchia la fa una stilografica che scende, trema e gocciola, con due secondi di avviso.
7. **Dal pomeriggio alla sera:** il sole cala mentre si corre e alla fine è accesa la lampada. La sveglia va avanti, tre tasti fanno da semaforo.
8. **CPU:** su righelli, ripiani e passerella passa in fila e frena prima delle svolte, invece di spingersi giù.

**Partenza, su tutti e tre i circuiti 3D.** La telecamera parte da lontano e arriva sulle auto **prima** del conto alla rovescia: 2,8 secondi, poi si accende la
prima luce con la telecamera già ferma. Con "riduci movimento" attivo nel telefono si parte subito da vicino.

**Dove vale la mappa nuova.** Solo nelle gare veloci, quelle in 3D. Carriera, eliminazione, coppe, prova a tempo e online corrono ancora sulla mappa di
prima, in 2D: cambiarla lì toccherebbe i record, le gare di Carriera ancora da convalidare e il server. Passeranno insieme, quando passeranno al 3D.

Dettagli in `docs/PALCO-3D-R1.md`.

## Pubblicazione

1. Fermare l'app su Altare.
2. Consigliato: copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc11` e avviare. Variabili d'ambiente invariate.
4. Chiudere e riaprire il gioco: nel menu, in basso a destra, deve comparire `R45 · RC11`.
5. Chi usava la copia offline deve riscaricarla: quella vecchia viene eliminata da sola.

## Da provare sul telefono

- **Partenza:** la telecamera è ferma sulle auto quando si accende la prima luce?
- **Desk Drift, gara veloce, otto auto.** Righelli, ripiani e passerella sono larghi abbastanza? Cadere apposta una volta.
- Al primo giro andare contro l'elastico; al secondo salire sul righello, una volta dritti e una uscendo di lato.
- Il saltello sul cavo del mouse e sull'anello si sente senza dare fastidio?
- Le auto si distinguono anche di sera, alla fine della gara?
- Poi Impostazioni → Diagnostica → **Esporta tutte le gare**.
