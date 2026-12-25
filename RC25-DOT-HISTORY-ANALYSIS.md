# RC25 — collaudo RC24 del 25 dicembre 2026

Fonte: storico esportato dall'iPhone, 17 gare concluse (copertura diagnostica parziale), 8 vetture ciascuna. I totali non sono un test controllato di capacità e non includono dati degli account, nomi o identificativi. Sette record precedenti risultano rimossi dal limite dello storico. Nessuna prova di carico in produzione.

## Rete e rendering

| Misura, una statistica per gara | Minimo | Mediana | Massimo |
|---|---:|---:|---:|
| Fisica misurata Hz | 59.99 | 60.00 | 60.06 |
| Snapshot Hz | 30.00 | 30.00 | 30.04 |
| RTT P95 ms | 78.00 | 208.00 | 663.00 |
| RTT massimo ms | 141.00 | 313.00 | 1309.00 |
| Intervallo snapshot P95 ms | 37.00 | 40.00 | 49.00 |
| Intervallo snapshot massimo ms | 147.00 | 373.00 | 987.00 |
| FPS | 59.89 | 59.95 | 60.00 |
| ACK input P95 ms | 92.00 | 109.00 | 355.00 |
| Ritardo presentazione P95 ms | 82.67 | 152.40 | 252.16 |

17/17 concluse, 0 disconnessioni/riconnessioni, 0 warning overload, 0 throttling cgroup, 0 snapshot saltati e 0 peer lenti registrati. I 39 gap tardivi e 832 frame con buffer insufficiente sono però reali. RTT minimo per gara 43–66 ms, mentre P95 78–663 ms; Su 149 eventi di gap loggati, 146 hanno delta di tick 2; 39/40 gap ≥150 ms sono tra consecutivi, con debito server massimo 16,30 ms nei 40 eventi; a Market gap 479 ms tra due snapshot con delta di tick 2. Il server ha P95 del loop 17,57–17,83 ms, step medio 0,445–1,285 ms. Questo è compatibile con consegna a raffiche lungo la connessione; non prova dove si origini (rete cellulare/Wi-Fi, ISP/proxy, TCP, coda browser). Portare preventivamente a 20 Hz o aumentare buffer cambierebbe l'esperienza senza dimostrare la causa. Manteniamo 60/30 e il buffer attuale; RC25 aggiunge misure diagnostiche nei ping esistenti: RTT applicativo, tempo handler server, RTT nativo WebSocket più età campione, byte in coda lato server/client, età ultimo snapshot e timeout. Campioni max 120/gara, nessuna nuova frequenza di messaggi. RTT nativo è un campione precedente, non una sottrazione esatta dal RTT applicativo. Prossimo test: due gare identiche Wi-Fi e due 5G (specificare connessione e dispositivi), esportare entrambi i telefoni. Nessun miglioramento RTT promesso prima del test.

## Tempi, recuperi e power-up

| Circuito | Gare | Miglior giro locale (s) | Miglior giro altre vetture riportato (s) | Miglior vincitore (s) | Recuperi | Pickup totali |
|---|---:|---:|---:|---:|---:|---:|
| colazione-turbo | 5 | 16.817 | 15.633 | 50.800 | 94 | 54 |
| desk-drift | 3 | 32.450 | 32.133 | 98.933 | 88 | 119 |
| box-di-biliardo | 6 | 19.000 | 18.783 | 61.050 | 66 | 95 |
| market-rush | 1 | 35.467 | 33.950 | 106.833 | 28 | 16 |
| playroom-panic | 1 | 26.733 | 26.650 | 85.633 | 48 | 19 |
| bagno-sprint | 1 | 22.700 | 22.683 | 75.000 | 30 | 17 |

Totale 354 recuperi, di cui 24 locali. Polvere 13 vittorie, Turbo Van 2, Brezza 1 e Scatto 1. Composizione del campo non controllata: Polvere spesso selezionata più volte; non implica dominanza del modello. 320 raccolte confermate (65 locali, 255 altre vetture), 573 tentativi bloccati da cooldown, 86 inventario pieno. 6–8 destinatari WebSocket per gara circa: gli avversari non vanno automaticamente classificati come CPU; nessuna prova che la CPU non raccolga. I dati riportano 17 campioni di freno locale attivo nella traccia a circa 5 Hz disponibile per i tre circuiti 3D: insufficiente per dedurre che B sia troppo facile. Il primato dei giri non dimostra l'efficacia della scorciatoia in un confronto controllato.
