# R45 RC35 — R23 post-collaudo (candidato privato)
Base R22 `7391956fd3a74104bd19f24845ae9a1ab9d0fa0d`. Test su branch separato; nessun merge o deploy. Restano 20 auto in prestito nelle stanze QA e tutti i progressi salvati.

- Podio: sprite CSS registrati, niente Canvas nascosto; il caricamento tardivo non viene scartato definitivamente. Riduci movimento conserva le espressioni senza saltelli; "Animazioni: No" resta rispettata. Esito della presentazione aggiunto al report già esistente senza duplicati. Lobby CPU con identiche cornici e sfondi, senza ereditare cosmetici utente.
- Giardino V2.1: attivazioni giri 2/3 anticipate (0,657/0,792 s di margine alla massima velocità turbo verificata); quattro pietre fisse, collisioni/posizioni coerenti e spazio residuo. Mantiene percorso, bacche/ghiande e griglia.
- Market: Carrello originale R5 del confronto del 26 dicembre, riconosciuto dal proprietario: riutilizzo della vera mesh a scala 1 (4.692 triangoli) sulla banchina sicura a fianco del salto. Le due istanze originali vicino alla frutta e la rampa bassa restano intatte; nessun asset aggiunto o deformazione del carrello. Repeated recovery loop: mantiene le penalità reali, arretra progressivamente in carreggiata soltanto dopo ripetizione vicina allo stesso checkpoint.
- Garage: supporto e salto interpolati coerenti con la posizione visualizzata, non usano direttamente lo stato più avanzato del server. Comportamento e protocollo invariati.
- Apex: corrette 8 superfici ruota con orientamento invertito (1.407 vertici, 2.303 triangoli), nessuna modifica alle posizioni, al contorno B o ai colori.
- Telecamera: distanza relativa alla quota della pista; in Sofà la dimensione apparente aumentava del 9,01%, Garage 5,53%. Ora scala uniforme nei test, 50° invariati; overview ed Eliminazione dinamica invariati.
- Sblocco (R23.1 HD, come richiesto dal proprietario): rotazione 360° con atlante garage HD, reveal luminoso originale, nessun WebGL nativo supplementare. Se HD non disponibile, mostra attesa/errore, mai l’atlante 80×60.
- Sei circuiti DOT: effetto dei cordoli con le sospensioni native dei primi tre, eliminato il salto fisico artificiale; fisicità/immutabilità dei cordoli preservate.
- Versione scene online private `r23-polish-v1`; sette circuiti con modifiche fisiche usano `palco-r23-polish-v1` in Carriera/Prova a tempo, separando i tempi locali senza riscrivere i manifest/proof R22 precedenti.

## Ultime tre gare R22 (storico del 28 dicembre)
| Circuito | RTT medio/P95 (ms) | FPS | max gap snapshot (ms) | Migliore giro CPU (s) | Respawn |
|---|---:|---:|---:|---:|---|
| Market | 42.2/55 | ~59.5 | 116 | 32.100 | 6, stesso giocatore, giro 3 |
| Garage | 40.7/47 | ~59.9 | 104 | 33.067 | 1, altro giocatore |
| Giardino | 47.9/62 | ~59.9 | 249 (startup) | 31.483 | 0 |

60Hz server, circa 30 snapshot/s, nessuna disconnessione o respawn CPU. 15/24/25 raccolte CPU; l'uscita Market aveva reale divergenza dalla traiettoria: non è giustificato cancellare la penalità. Il dato online del salto Garage non prova congestione di rete. Test fisici su iPhone/Android dopo deploy in mano al proprietario.
