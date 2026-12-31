# R44 · Lavanderia + rifiniture collaudate

Base diretta: `claude-rc35-r43-laundry`, commit `faeeafaef7cdd0f9ae534787384ba2cef5815948`. La mappa, scena, regole, cordoli e anteprima di Lavanderia sono conservati byte per byte; anche la correzione massa online di Claude è mantenuta. Nessun workflow nuovo, nessun cambio delle variabili Altare, dei progressi o degli account.

## Correzioni integrate
- Garage: atlanti HD originali, caricamento verificato anche quando `Image.decode()` rifiuta; riprova selettiva e inquadratura comune per Campanella/Cava senza deformazioni. Tutti i 28 file turntable originali hanno SHA identico alla base Claude.
- Metro Cab/Volt/Enduro e Apex: superfici/ruote specchiate corrette senza sostituire i modellini; Kai Blaze e riquadri quadrati del podio sistemati.
- Bagno: zona asciutta accanto al phon percorribile; lavello e vere cadute ancora penalizzati. Garage: capriola all'indietro sul vero salto di molla. Colazione: uova non usate come semaforo. Giardino: bacche e ghiande non bloccanti, rocce solide e leggibili. Olio: al massimo due depositi vicini sulla stessa superficie, senza cambiare durata o probabilità.
- Diagnostica: log privati di ricezione e causa di rifiuto, nessuna chiave o dati identificativi; l'export live resterà da verificare dopo distribuzione, non si presume che il 403 sia già risolto.

## Versioni e compatibilità
- Schermata impostazioni: `R45-RC35-POST-COLLAUDO-R44-CONSOLIDATA-QA` (prima separazione resa come punto). Il menu mantiene la formula di bilanciamento R45 RC35 Balance R10.
- Scena Carriera `palco-r44-polish-v1`; scene storiche, incluso `palco-r43-laundry-v1`, rimangono verificabili con i rispettivi archivi immutabili. Prove a tempo Bagno/Giardino/Lavanderia: `r45-trial-r44-polish-v1`, record separati. Stanze private: `r44-polish-v1` con capacità condivise, `r43_track_fixes_v1` negoziata da tutti. Nessuna modifica alle modalità pubbliche certificate o alla capacità server.
- 2.113 verifiche hash sorgenti replay, manifest storici invariati; 1.023 hash cache offline verificati (build `c92d129b6639552871f9`).

## Esito QA locale, 31/12/2026
- Suite mirata 94/95: unica asserzione obsoleta richiedeva R43 come scena di oggi; aggiornata per R44 e rieseguita con la prova completa e i replay R43 conservati. La suite di ripetizione passa 18/18. Suite camera, griglie, server, prove/medaglie: 102/102. Sette test loader, sei scenari di disegno reale verificati in Chromium (Scatto 80×60 prima del fix in presenza di errore di decodifica, 192×144 dopo; Campanella 256×192).
- Lavanderia CPU media di gara 118,6/111,2/102,7 s; 12 contatti su 126 passaggi al rullo, sosta più lunga 0,3 s; Eliminazione, salto manico, scorciatoia, replay, due peer WebSocket e riconnessione verificati. Non costituisce verifica su iPhone/Android fisici.
- Motore multistanza sperimentale opt5 separato, non incluso: 15 minuti locali, due stanze da 8, 8 gare complete e ripartenze, nessuna disconnessione; 58,967 Hz minimo fisica, 29,343 Hz minimo snapshot, massimo 152,673 ms, CPU picco 1,883 core. Federico ha confermato una quota Altare di 2 core; la capacità effettiva del server condiviso resta da collaudare separatamente.

Nessuna pubblicazione o deploy prima di autorizzazione esplicita di Federico.
