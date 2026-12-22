# Rifiniture RC3: schermate, CPU, giro perso, report

Richiesta del proprietario del 20–21/12/2026, dopo le prove di RC2 sul telefono: otto schermate con correzioni e lo storico di quattro gare in JSON. Base: `ttr-rilascio-r2` (`0879b1c`). L'audio è descritto a parte in `docs/AUDIO-GARA-R1.md`.

Tracciati, collisioni, fisica, statistiche delle auto, rete, server e motore certificato non cambiano.

## Schermate

| Segnalazione | Correzione |
|---|---|
| Auto sfocata nel menu | Il menu disegna il poster 480×260 dell'auto, alla risoluzione dello schermo, invece della cella piccola 80×60 |
| Vecchi Scatto e Tuono all'avvio | Animazioni del titolo rifatte dai modelli R6.2 |
| Minuscole nelle missioni | Nome del circuito e "Progressi salvati sul dispositivo" in maiuscolo |
| Lucchetti emoji | Lucchetto a linee del gioco nella collezione, negli avatar, nelle livree e nella lobby online |
| Pulsante del freno | Pedale bianco con contorno blu notte, come le frecce |
| Anteprime di Colazione e Box | Fotografie del tracciato vero, con la grafica C3 e B1 |
| DETTAGLI a fine gara | Stesso stile di MENU e RIGIOCA; mostra il nome del circuito |
| Riquadro TROFEI | Sta nella riga dei pulsanti, dentro la cornice; la X riporta alle statistiche di fine gara |

Trovati guardando le schermate, e corretti:

- Collezione: un'auto bloccata era un rettangolo tutto nero. Ora è una sagoma nel suo riquadro.
- Collezione: il voto della velocità finiva sopra la parola "Accelerazione".
- Menu: l'etichetta in basso a destra era ferma a "R44". Ora dice `R45 · RC3`, e la stessa sigla finisce nei report diagnostici. Così si capisce da quale versione arriva un report.

Le regole nuove stanno in `src/shared/styles/main+r22d/rc3-polish.css`, caricato per ultimo: i fogli bloccati da CLEAN11 restano identici.

## Cosa dicono i quattro report

| Gara | Circuito | Risultato | Giri (s) | Respawn |
|---|---|---|---|---|
| 1 | Colazione | 8°, 72,95 s | 31,6 · 25,1 · 16,3 | 3 |
| 2 | Box | 1°, 64,20 s | 20,2 · 21,1 · 22,9 | 0 |
| 3 | Colazione | 1°, 53,65 s | 21,5 · 16,2 · 16,0 | 0 |
| 4 | Box | 1°, 60,72 s | 22,3 · 19,3 · 19,1 | 0 |

- **Telefono:** 60 fotogrammi al secondo in tutte le gare, fotogramma peggiore 34–56 ms, ritardo dei comandi 3–5 ms di mediana e 11–12 ms al 95° percentile, nessun errore. Lo stacco tra le gare non viene dal telefono.
- **Frecce e D-pad** mandano al gioco gli stessi comandi. Il D-pad sterza oltre 16 px dal centro e torna dritto sotto i 10 px: per passare da un lato all'altro il dito fa più strada. Il report non diceva quale comando era in uso; ora c'è la voce `touchControls`.
- **Anomalia 1, CPU ferma:** a Colazione metà gruppo perdeva 6–12 secondi al primo giro.
- **Anomalia 2, giri non contati:** nella gara 4 un'auto CPU veloce risultava con un solo giro.

## CPU

**Causa dell'ingorgo.** Alla tazza di Colazione le auto affiancate frenavano l'una per l'altra fino a fermarsi. Ora ognuna guarda solo chi ha davanti nella propria corsia, lascia spazio a chi è di fianco e non scende sotto la velocità di chi la precede.

**Altre modifiche:** traiettoria corretta sulla rampa del ponte; nel latte la CPU non frena più, perché frenare costava più che attraversarlo.

Prima e dopo, con otto auto CPU:

| Circuito e difficoltà | Gare | Tempo medio (s) | Distacco primo–ultimo (s) | Auto ferme per gara | Sorpassi per auto e giro | Contatti per gara |
|---|---:|---|---|---|---|---|
| Colazione, Difficile | 16 | 62,3 → 60,6 | 11,0 → 9,3 | 0,9 → 0 | 0,76 → 1,13 | 20,5 → 33,3 |
| Colazione, Medio | 16 | 68,0 → 65,7 | 13,2 → 12,3 | 3,4 → 0,1 | 0,71 → 0,75 | 19,5 → 27,3 |
| Colazione, Facile | 10 | 69,5 → 67,5 | 11,2 → 12,1 | 3,7 → 0,2 | 0,70 → 0,67 | 19,7 → 21,0 |
| Bagno, Difficile | 10 | 83,7 → 83,3 | 14,7 → 11,4 | 1,5 → 0,1 | 0,40 → 0,39 | 14,1 → 18,0 |
| Playroom, Difficile | 10 | 83,8 → 83,6 | 12,8 → 12,4 | 0,8 → 0 | 0,63 → 0,67 | 11,4 → 13,2 |

- Il ponte di Colazione, a Difficile, riesce quasi sempre: da 7,9 passaggi su 18,8 tentativi a 16,0 su 17,6.
- I contatti aumentano perché il gruppo resta più compatto. La loro forza mediana non cambia (35 → 33 px/s).
- Sugli altri circuiti le differenze sono nel rumore delle prove.
- Le modifiche valgono solo offline (`race.mode!=='online'`). La velocità delle auto non è stata toccata: cambiano solo le decisioni.

**Dove la CPU resta quella di prima:** gare online e Carriera con account. La Carriera certificata usa un motore sigillato (`r45-license-engine-worker.js`) che convalida le medaglie. Aggiornarlo richiede una migrazione a parte, che protegga le prove in sospeso.

## Giri persi: due cause diverse

**1. Spinta sul traguardo.** Un contatto poteva spingere un'auto oltre la linea tra due controlli della posizione: il giro spariva. Poteva capitare anche al giocatore, su qualunque circuito. Ora il controllo parte sempre dall'ultima posizione davvero esaminata. Respawn, nuovi round dell'eliminazione e salti lunghi restano esclusi.

**2. Traguardo tagliato fuori pista.** Da Desk Drift in poi un giro vale solo se l'auto è in pista quando taglia la linea. Su Giardino a Difficile la Neon accelerava troppo presto uscendo dall'ultima curva e passava 15–25 px fuori: lo faceva a ogni giro, quindi non finiva mai la gara. Succedeva già in RC2. Ora la CPU stima dove taglierà la linea, scivolamento compreso, e se sta per uscire larga alza il piede o frena (`cpuFinishGuard`, solo offline). La Neon passa fra −64 e +32 px dal centro; il limite è 107.

Verifica con la versione definitiva: 42 gare a otto auto, di cui 24 su Giardino e 18 sugli altri nove circuiti con la stessa regola. 1.008 passaggi sul traguardo, nessun giro perso. `tests/finish-line.test.cjs` controlla entrambe le correzioni; la prova sulla spinta fallisce con il codice vecchio.

La regola del traguardo in pista vale anche per il giocatore e non è stata cambiata: sta nel motore condiviso con il server.

## Prova finale su tutti i circuiti

Otto auto CPU a Difficile. Nessun errore, tutte le auto finiscono. "Ferma" vuol dire sotto i 45 px/s per almeno un secondo.

| Circuito | Gare | Tempo medio (s) | Distacco primo–ultimo (s) | Auto ferme per gara |
|---|---:|---:|---:|---:|
| Colazione Turbo | 8 | 60,4 | 10,8 | 0,1 |
| Box di Biliardo | 3 | 71,4 | 14,7 | 1,0 |
| Desk Drift | 3 | 99,4 | 17,4 | 0 |
| Bagno Sprint | 3 | 83,3 | 13,0 | 0 |
| Garage Grid | 3 | 112,1 | 13,6 | 0 |
| Giardino Mini GP | 3 | 109,5 | 10,7 | 0,7 |
| Market Rush | 3 | 106,7 | 14,9 | 0 |
| Sofa Loop | 3 | 108,2 | 16,7 | 0 |
| Playroom Panic | 3 | 84,3 | 14,4 | 0 |
| Laundry Slide | 3 | 106,1 | 16,0 | 0,3 |
| Terrazza Veloce | 3 | 97,6 | 14,1 | 0 |
| Lab Finale | 3 | 123,2 | 11,4 | 0 |

## Limiti

- Nessuna prova su iPhone o Android reali.
- Desk Drift: da 1 a 4 cadute della CPU per gara dal righello stretto. È il carattere del circuito, non è stato toccato.
