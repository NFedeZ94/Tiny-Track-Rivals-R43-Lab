# Rilascio CLEAN RC12 su Altare (versione di prova): i tre circuiti 3D online

Stato: **pronto, non pubblicato**. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare.
Contiene tutto da RC3 a RC11: chi ha ancora una versione precedente può passare direttamente a RC12.

- **Ramo sorgente:** `ttr-online-3d-rc12`, sopra `ttr-desk-drift-3d-rc11`. CI GitHub: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc12`, genitore `deploy-r45-clean-rc11`. Uguale a `build/runtime`.
- **È il primo rilascio 3D che cambia il server.** Account, dati, database, classifiche, ricompense e numero di versione del protocollo restano uguali.

## Cosa cambia rispetto a RC11

**Colazione Turbo, Box di Biliardo e Desk Drift si corrono online in 3D**, nelle sale private e nella partita veloce. Stessa grafica, stesse regole, stessa
scorciatoia che si apre al secondo giro, stesso evento dell'ultimo giro, stessa partenza con la telecamera che arriva prima del conto alla rovescia.

- **Serve che tutti i telefoni in sala possano farlo.** Se uno ha una pagina vecchia o non ha WebGL2, tutta la sala corre in 2D come prima. Lo decide il
  server al via.
- **Se un telefono perde il 3D a metà gara** continua in 2D la stessa gara. Gli oggetti che il 2D non ha si vedono come semplici dischi.
- **Chi arriva** può guardare gli altri: la telecamera 3D segue l'auto scelta.
- **Restano in 2D** classificate, eventi, eliminazione e gli altri nove circuiti.

## Che cosa fa il server

1. Per queste gare non usa il motore di sempre, ma **i file che manda al telefono**: le stesse regole, le stesse mappe e la stessa CPU delle gare veloci. Lo fa
   già per convalidare la Carriera. File nuovi: `race/r45-palco-engine.cjs`, `race/r45-pageless.cjs`, `race/service/palco.cjs`.
2. Resta lui l'autorità: il telefono manda solo i comandi e disegna quello che riceve.
3. In più manda poche cose: quando si apre la scorciatoia, quando comincia l'ultimo giro, i cordoli presi, i saltelli.
4. Se qualcosa non torna (per esempio la pagina è cambiata e il motore non la riconosce) lo scrive nel registro e la gara parte in 2D.
5. **Interruttore:** la variabile `TTR_PALCO_ONLINE=0` riporta tutte le gare online al 2D, senza cambiare ramo. Di serie è acceso e non serve impostarla.

| Una gara a otto, impostazioni di Altare | 2D | 3D |
|---|---|---|
| CPU del server, millesimi al secondo | 137–165 | 173–177 |
| Dati per giocatore | 26–37 KB/s | 26–32 KB/s |
| Attesa fra un aggiornamento e l'altro, 95 su 100 | 35 ms | 35 ms |
| Per preparare una gara | 150–230 ms | 170–240 ms |
| Memoria dopo trenta gare | ferma | ferma |

Misure sul computer di prova, condiviso con otto giocatori finti: contano i confronti, non i valori.

## Pubblicazione

1. Fermare l'app su Altare.
2. **Questa volta conviene davvero:** copiare la cartella dei dati prima di cambiare ramo. Non va su GitHub né a Claude.
3. Cambiare il ramo in `deploy-r45-clean-rc12` e avviare. Le variabili d'ambiente restano quelle di oggi.
4. Chiudere e riaprire il gioco **su tutti i telefoni**: nel menu, in basso a destra, deve comparire `R45 · RC12`.
5. Per tornare indietro: `deploy-r45-clean-rc11`. I dati vanno bene per entrambi.

## Provare la latenza

- **Per partire servono due piloti pronti**, come sempre nelle sale private e nella partita veloce. Dopo il via uno dei due può anche uscire: la sua auto
  passa alla CPU e l'altro continua.
- **Con un telefono solo:** su Altare aggiungere la variabile `TTR_SOLO_PRIVATE` con valore `1` e riavviare. Nelle sale private si parte anche da soli, contro la
  CPU. Di serie è spenta e la regola resta quella di sempre. Nelle sale private non si vince niente, quindi non si può approfittarne.
- Sala privata, circuito Colazione Turbo, Box di Biliardo o Desk Drift, posti liberi alla CPU. In alto si legge `RTT`: sono i millesimi di andata e ritorno.
- Una gara in Wi-Fi e una in 4G. Guardare: lo sterzo risponde subito? Le auto degli altri scorrono o saltellano?
- Poi, dal menu principale, Impostazioni → Diagnostica → **Esporta tutte le gare**: ci sono anche quelle online, con ritardi, blocchi della rete e
  fotogrammi al secondo.
