# FASE 3B — Misurazione A/A del client online

STATO: PASS MISURATO — 40/40 run A/A; 192/192 test esistenti in entrambe le worktree; 4/4 test harness separati; 2110 file runtime identici byte per byte.

Base fissata: `669d773d158cd8824d6e7dd7b261985b6702675d` (`ttr-clean-fase2b1`). Ramo destinazione `ttr-clean-fase3b`. Entrambe le copie A1/A2 provengono dallo stesso commit; non esiste un candidato prestazionale. Nessuna modifica a src/, assets/, config/, runtime o workflow preesistenti. Nessun deploy o Altare. Nessuna nuova dipendenza, package.json invariato.

## Metodo

- Harness `scripts/online-aa.cjs` e riepilogo `scripts/online-aa-report.py`; verifiche separate in `tests/online/clock-invariants.test.cjs` (4 casi). La suite npm test preesistente resta identica (192 casi). Il workflow esegue entrambe le suite originali e i nuovi quattro test separatamente.
- Due worktree staccate dallo stesso SHA, build --baseline e confronto integrale di tutti i 2110 file: percorsi, modalità, SHA-256 e byte. Il container monta entrambe le build in sola lettura. Node 22.16.0, Docker stessa immagine risolta per tutta la sessione, quota 1.50 core / 4 GiB; `--network none` con loopback. Server e otto peer sintetici condividono la quota, come RC33. Nessun account o dati reali, nessuna coda. Non è il profilo completo Real Play gateway/cloud.
- Fonte del relay e scenario: `.github/workflows/r45-capacity-lab.yml` al commit `f4112b50cc9c1650d7899504fc34b0d8b56ebec9`, heredoc `TTR_NETWORK`. Nuova implementazione test-only ispirata a quel relay; mantiene delay per direzione RTT/2 ± jitter, stall per lettura TCP, PRNG LCG, ordine dei byte, limite coda 2 MiB. Aggiunge gestione esplicita backpressure. Nessuna simulazione di perdita IP; TCP può raggruppare letture in modo diverso anche a parità di seed. Il seed base è esattamente quello indicato per ciascuno scenario (RC33 aggiungeva l'indice scenario al seed): non dichiarare equivalenza numerica con i run storici.
- Gara privata Colazione Turbo, otto peer reali WebSocket, server `createService({allowNoOrigin:true})`, codec client `snapshot-binary.js` e `snapshot-wire.js` del lab, modalità binary-v2 con fallback reali; slot assegnati dal server. Vero `site/lab-r22d/js/21-online-netcode.js` caricato in VM senza modifiche. Fisica 60 Hz, snapshot 20 Hz, fast snapshot, room slice 3 ms, paced loop off. Input RC33 ogni 50 ms, ping ogni cinque input, action item; 3.2 s warm-up attivo (snapshot, storie pose, rebase, decay e clock già in funzione), 20 s misurati, drain fuori finestra per verificare ultimo ack. Timer nominale 60 Hz (dt fisso 1/60 come RC33; intervalli reali del callback esportati). Nessun browser/GPU. La registrazione dei dati e i rebase per vettura aggiungono lavoro rispetto a RC33: le misure sono confrontabili all’interno del nuovo harness A/A, non direttamente con i numeri RC33.

| Scenario | RTT nominale ms | Jitter per direzione ms | Probabilità stall per read | Stall ms |
|---|---:|---:|---:|---:|
| locale | 0 | 0 | 0 | 0 |
| 30ms-stabile | 30 | ±2 | 0 | 0 |
| 70ms-stabile | 70 | ±5 | 0 | 0 |
| 70ms-variabile | 70 | ±12 | 0.005 | 180 |

Ogni scenario: seed 26001, 36001, 46001, 56001, 66001. Ordine A1/A2, A2/A1, A1/A2, A2/A1, A1/A2. Totale 20 coppie, 40 run, 320 peer-run. Nessun parallelismo fra run, nuova istanza server e relay per run, nessun retry silenzioso o rimozione outlier. Un run fallito resta documentato e impedisce la certificazione.

## Misure e interpretazione

Ogni JSON run contiene 8 peer, dati grezzi snapshot/frame/ack/ping/correzioni ed episodi, statistiche relay e health. `summary.json` contiene aggregati per run e coppia. Gap snapshot P95/P99/max dalla ricezione accettata (non da tick server). Hold remoto `heldFrames` e locale `localHeldFrames` confrontano l'avanzamento del clock, non l'immobilità effettiva di ogni auto; conteggi separati, non sommare. Episodio = callback consecutive senza avanzamento; durata wall-clock fino al primo callback non held o fine finestra (censored), durata nominale frames×1000/60 separata. Riserva P05 `latest-play`, buffer P95 campionato ai callback e picco esclusivamente nella finestra di misura, ack P95 da input a snapshot di conferma; ping RTT applicativo. Al confine warm-up/misura si conservano timeline, offset, jitter, riserva, storie e correzioni; si azzerano logicamente i contatori tramite differenza dalla baseline e si inizia la raccolta dei campioni. Il primo gap tra snapshot e il primo gap tra callback sono esclusi dalle statistiche degli intervalli perché attraversano il confine; un hold già in corso è contato solo nella finestra. JSON warmup per peer documenta lo stato iniziale. Nessuna imputazione di dati mancanti. Il relay registra anche stall, byte, coda e numero letture; maxQueue è il massimo dell'intero run incluso setup.

Correzioni: `Net.rebase` originale prima di aggiungere uno snapshot alla storia per vettura (20 campioni), alla stessa timeline; reset su respawn. Misura magnitudine dell'offset (unità del mondo) e yaw (radianti, dati grezzi) e residuo dopo `Net.decay` nominale. `remoteRebase` su rivali e `localPoseRebase` sul clock locale sono proxy di riconciliazione di pose, **non** il replay della fisica locale di `onlineApplySnapshot`/`onlineAdvanceDrive`, né il comportamento near/far/camera/contatti completo del browser. `browserPredictionCorrectionP95` resta null: non disponibile in questo harness. Nessun valore fittizio. Non si presume che questi proxy coincidano con `network.correctionP95` dei report di gara. La timeline sintetica usa RTT nominale e debt=0 per confrontabilità RC33; debito osservato nei raw snapshot. Il test separato verifica il cap locale 75 ms a debito alto fisso; non prova tutte le transizioni di cap durante una gara reale.

Clock: assert ad ogni callback che entrambi non retrocedano e non superino latest+100 ms nel profilo sintetico. Test deterministici reali con gap lungo e tick duplicati, replay 100/70/55, locale cap 75, pose normali 100, remote speciali/discontinue 35 e volo locale eleggibile max 150; helper episodi. Quattro test separati, non alterano la suite 192. Nessuna modifica alla netcode policy.

Aggregazione: peggiore tra peer per run (minimo per riserva P05, massimo per le altre metriche); mediana e [min; max] su cinque run per copia. Delta appaiato A2−A1 stesso seed, mediana, dispersione, mediana e massimo delle differenze assolute. Nessun test di superiorità; cinque coppie non stimano una coda statistica robusta. I valori storici ~250 ms e 12–13 frame held sono riferimenti da verificare, non soglie PASS e non risultati di questa fase.

## Ipotesi da verificare

1. Hold globale dovuto alla saturazione dell'orizzonte +100 ms in assenza di snapshot: confrontare raw.frames, riserva, età e cap per callback. Un gap non implica sempre un hold, il buffer può assorbirlo.
2. Il profilo variabile genera più gap e hold del 70ms-stabile: confronto descrittivo, non prova causale separata di jitter e stall.
3. L'hold locale e quello remoto non sono equivalenti: timeline separate, né conteggio né durata vanno sommati.
4. Buffer adattivo riduce il rischio di esaurimento ma introduce ritardo di presentazione: osservare buffer e lag; non cambiare parametri in 3B.
5. Un frame trattenuto può precedere stale 350 ms; il render timer del processo Node può risentire della quota CPU. Non confondere con FPS del browser.
6. Collisioni visive, camera, transizione predizione/interpolazione, geometria e GPU non sono diagnosticabili da questi clock soli. Serve futura strumentazione browser separata, non implementata in 3B.

## Evidenze e pubblicazione

Report e dati grezzi in artifact GitHub Actions, non ZIP o JSON grezzi versionati. Il workflow nuovo è unicamente un launcher temporaneo sul main; non cambia workflow esistenti. Il ramo candidato contiene solo i due script nuovi, il test nuovo e questo documento. Nessun merge. Nessun esito numerico viene scritto prima dei risultati effettivi. Se il workflow fallisce, conservare l'artifact e non creare il ramo. La spunta verde certifica la misura eseguita, non un miglioramento.

## Risultati misurati A/A

40/40 run validi; 320 peer-run. Node v22.16.0; CPU 150000 100000; 20 s misura, 3.2 s warm-up.

Per ogni run: valore peggiore degli 8 peer (minimo per riserva P05; massimo per gli altri). I percentili non sono calcolati mescolando peer o run. A1 e A2 sono copie identiche. Delta appaiato = A2−A1 sullo stesso seed; mediana |delta| e max |delta| descrivono rumore, non regressione. Unita mondo per correzioni, non pixel.

### locale

| Metrica | A1 mediana [min; max] | A2 mediana [min; max] | Delta appaiato mediana [min; max] | Mediana / max differenza assoluta |
|---|---:|---:|---:|---:|
| Gap snapshot P95 ms | 53.18 [52.49; 54.08] | 53.12 [52.74; 53.68] | 0.18 [-0.43; 0.30] | 0.30 / 0.43 |
| Gap snapshot P99 ms | 54.63 [54.19; 55.68] | 54.42 [53.97; 54.62] | -0.57 [-1.35; 0.43] | 0.57 / 1.35 |
| Gap snapshot max ms | 60.35 [55.17; 60.50] | 59.95 [59.58; 61.10] | 0.74 [-0.77; 4.56] | 0.77 / 4.56 |
| Hold remoti frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold locali frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold remoti % | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold locali % | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodi remoti | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata hold remoti ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodio remoto max ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata nominale remota ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodi locali | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata hold locali ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodio locale max ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata nominale locale ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Riserva P05 ms | 10.46 [7.54; 15.41] | 11.02 [8.18; 15.52] | 0.11 [-3.23; 3.31] | 3.00 / 3.31 |
| Buffer P95 ms | 95.91 [95.78; 97.54] | 96.06 [95.76; 96.35] | 0.15 [-1.19; 0.45] | 0.45 / 1.19 |
| Buffer peak ms | 97.76 [96.42; 101.85] | 98.89 [97.72; 100.23] | 0.49 [-2.58; 3.81] | 1.35 / 3.81 |
| Ack P95 ms | 51.84 [51.36; 53.35] | 52.18 [51.00; 54.58] | 0.65 [-2.35; 2.44] | 2.35 / 2.44 |
| Ping P95 ms | 4.82 [3.49; 5.52] | 5.23 [4.04; 5.48] | 0.34 [-1.28; 1.75] | 0.64 / 1.75 |
| Lag remoto P95 ms | 67.46 [64.44; 74.22] | 71.16 [66.77; 73.17] | 2.33 [-4.32; 6.87] | 3.70 / 6.87 |
| Rebase remoto P95 unita mondo | 0.42 [0.39; 0.46] | 0.42 [0.41; 0.45] | 0.01 [-0.03; 0.03] | 0.02 / 0.03 |
| Rebase remoto P99 unita mondo | 0.49 [0.45; 0.52] | 0.49 [0.49; 0.50] | 0.01 [-0.03; 0.04] | 0.02 / 0.04 |
| Rebase remoto max unita mondo | 0.57 [0.56; 1.37] | 0.57 [0.56; 0.63] | 0.00 [-0.73; 0.02] | 0.02 / 0.73 |
| Rebase posa locale P95 unita mondo | 4.44 [4.04; 6.83] | 4.36 [3.62; 5.04] | 0.16 [-3.21; 0.41] | 0.32 / 3.21 |
| Rebase posa locale max unita mondo | 15.31 [13.95; 18.65] | 15.04 [12.14; 16.06] | -1.14 [-5.68; 1.68] | 1.68 / 5.68 |
| Residuo correzione P95 unita mondo | 3.64 [3.28; 5.85] | 3.55 [3.00; 3.96] | -0.06 [-2.86; 0.27] | 0.15 / 2.86 |
| Render timer gap P95 ms | 17.08 [16.83; 17.54] | 17.13 [16.98; 17.51] | 0.15 [-0.22; 0.25] | 0.17 / 0.25 |
| Render timer gap max ms | 19.69 [19.31; 21.07] | 18.74 [18.41; 22.66] | -0.94 [-2.44; 3.35] | 2.13 / 3.35 |
| Underrun frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Stale age frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Stall relay | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Overload server | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Errori motore | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |

| Seed | Ordine | Gap max A1/A2 (ms) | Hold remoti A1/A2 | Hold locali A1/A2 | Stall A1/A2 |
|---|---|---:|---:|---:|---:|
| 26001 | A1/A2 | 55.17 / 59.73 | 0 / 0 | 0 / 0 | 0 / 0 |
| 36001 | A2/A1 | 60.35 / 59.58 | 0 / 0 | 0 / 0 | 0 / 0 |
| 46001 | A1/A2 | 60.50 / 59.95 | 0 / 0 | 0 / 0 | 0 / 0 |
| 56001 | A2/A1 | 57.06 / 60.81 | 0 / 0 | 0 / 0 | 0 / 0 |
| 66001 | A1/A2 | 60.36 / 61.10 | 0 / 0 | 0 / 0 | 0 / 0 |

### 30ms-stabile

| Metrica | A1 mediana [min; max] | A2 mediana [min; max] | Delta appaiato mediana [min; max] | Mediana / max differenza assoluta |
|---|---:|---:|---:|---:|
| Gap snapshot P95 ms | 54.50 [53.89; 55.56] | 55.20 [54.17; 55.90] | 0.30 [-0.36; 2.00] | 0.33 / 2.00 |
| Gap snapshot P99 ms | 57.00 [56.25; 59.87] | 57.37 [56.01; 57.95] | 0.35 [-2.49; 0.95] | 0.88 / 2.49 |
| Gap snapshot max ms | 61.71 [57.81; 63.10] | 62.16 [57.09; 63.58] | 0.48 [-4.63; 4.36] | 3.81 / 4.63 |
| Hold remoti frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold locali frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold remoti % | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold locali % | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodi remoti | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata hold remoti ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodio remoto max ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata nominale remota ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodi locali | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata hold locali ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodio locale max ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata nominale locale ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Riserva P05 ms | 9.39 [6.45; 13.99] | 11.58 [8.25; 14.00] | -0.21 [-1.29; 7.55] | 1.01 / 7.55 |
| Buffer P95 ms | 98.50 [98.35; 100.04] | 98.68 [98.52; 100.47] | 0.28 [-1.52; 2.06] | 0.64 / 2.06 |
| Buffer peak ms | 101.65 [99.03; 104.04] | 102.82 [98.99; 104.34] | 0.30 [-2.66; 3.79] | 1.87 / 3.79 |
| Ack P95 ms | 79.77 [78.81; 80.86] | 80.14 [78.93; 80.54] | 0.47 [-1.93; 0.79] | 0.77 / 1.93 |
| Ping P95 ms | 33.29 [32.98; 33.43] | 33.45 [33.27; 33.68] | 0.26 [-0.02; 0.43] | 0.26 / 0.43 |
| Lag remoto P95 ms | 68.99 [65.36; 74.32] | 70.94 [66.74; 73.11] | 0.13 [-2.33; 7.75] | 0.72 / 7.75 |
| Rebase remoto P95 unita mondo | 0.41 [0.36; 0.45] | 0.43 [0.39; 0.44] | 0.00 [-0.01; 0.07] | 0.00 / 0.07 |
| Rebase remoto P99 unita mondo | 0.48 [0.44; 0.51] | 0.50 [0.47; 0.51] | 0.01 [-0.01; 0.07] | 0.01 / 0.07 |
| Rebase remoto max unita mondo | 0.56 [0.52; 0.77] | 0.58 [0.56; 0.85] | 0.01 [-0.18; 0.33] | 0.18 / 0.33 |
| Rebase posa locale P95 unita mondo | 8.10 [5.11; 8.71] | 8.14 [5.32; 8.28] | 0.04 [-2.85; 2.54] | 0.21 / 2.85 |
| Rebase posa locale max unita mondo | 17.83 [16.83; 20.31] | 19.17 [16.62; 19.53] | 0.24 [-1.57; 1.82] | 1.40 / 1.82 |
| Residuo correzione P95 unita mondo | 6.46 [4.27; 7.25] | 6.58 [4.43; 7.00] | 0.11 [-2.46; 2.17] | 0.16 / 2.46 |
| Render timer gap P95 ms | 16.98 [16.82; 17.39] | 17.19 [16.89; 17.46] | 0.03 [-0.13; 0.63] | 0.05 / 0.63 |
| Render timer gap max ms | 18.15 [17.47; 19.37] | 18.15 [18.06; 18.91] | 0.36 [-1.29; 0.93] | 0.60 / 1.29 |
| Underrun frame | 0.00 [0.00; 6.00] | 0.00 [0.00; 3.00] | 0.00 [-6.00; 1.00] | 0.00 / 6.00 |
| Stale age frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Stall relay | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Overload server | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Errori motore | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |

| Seed | Ordine | Gap max A1/A2 (ms) | Hold remoti A1/A2 | Hold locali A1/A2 | Stall A1/A2 |
|---|---|---:|---:|---:|---:|
| 26001 | A1/A2 | 58.88 / 62.69 | 0 / 0 | 0 / 0 | 0 / 0 |
| 36001 | A2/A1 | 62.28 / 58.54 | 0 / 0 | 0 / 0 | 0 / 0 |
| 46001 | A1/A2 | 63.10 / 63.58 | 0 / 0 | 0 / 0 | 0 / 0 |
| 56001 | A2/A1 | 57.81 / 62.16 | 0 / 0 | 0 / 0 | 0 / 0 |
| 66001 | A1/A2 | 61.71 / 57.09 | 0 / 0 | 0 / 0 | 0 / 0 |

### 70ms-stabile

| Metrica | A1 mediana [min; max] | A2 mediana [min; max] | Delta appaiato mediana [min; max] | Mediana / max differenza assoluta |
|---|---:|---:|---:|---:|
| Gap snapshot P95 ms | 58.28 [58.12; 58.51] | 58.36 [58.11; 58.55] | 0.08 [-0.20; 0.26] | 0.20 / 0.26 |
| Gap snapshot P99 ms | 60.99 [60.34; 61.80] | 60.75 [60.54; 60.89] | -0.24 [-1.23; 0.40] | 0.40 / 1.23 |
| Gap snapshot max ms | 67.59 [64.80; 68.20] | 66.46 [62.18; 67.96] | -0.50 [-5.42; 1.66] | 1.66 / 5.42 |
| Hold remoti frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold locali frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold remoti % | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Hold locali % | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodi remoti | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata hold remoti ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodio remoto max ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata nominale remota ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodi locali | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata hold locali ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Episodio locale max ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Durata nominale locale ms | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Riserva P05 ms | 10.64 [8.26; 12.87] | 11.72 [6.33; 14.05] | 0.87 [-1.97; 1.34] | 1.34 / 1.97 |
| Buffer P95 ms | 103.35 [103.03; 103.79] | 103.93 [102.75; 104.24] | 0.14 [-0.86; 1.04] | 0.86 / 1.04 |
| Buffer peak ms | 109.40 [108.87; 111.00] | 108.71 [107.67; 112.74] | -0.69 [-2.57; 2.57] | 1.20 / 2.57 |
| Ack P95 ms | 120.40 [120.15; 120.73] | 119.87 [118.81; 120.34] | -0.43 [-1.67; 0.03] | 0.43 / 1.67 |
| Ping P95 ms | 77.79 [77.01; 78.42] | 77.82 [77.38; 78.18] | 0.02 [-1.04; 1.17] | 0.58 / 1.17 |
| Lag remoto P95 ms | 73.81 [70.47; 78.76] | 74.62 [71.73; 77.04] | 0.79 [-4.12; 4.15] | 1.60 / 4.15 |
| Rebase remoto P95 unita mondo | 0.43 [0.40; 0.45] | 0.43 [0.38; 0.44] | -0.01 [-0.03; 0.02] | 0.02 / 0.03 |
| Rebase remoto P99 unita mondo | 0.49 [0.46; 0.51] | 0.49 [0.46; 0.51] | -0.00 [-0.01; 0.00] | 0.00 / 0.01 |
| Rebase remoto max unita mondo | 0.65 [0.56; 1.01] | 0.56 [0.53; 0.76] | -0.11 [-0.43; 0.21] | 0.14 / 0.43 |
| Rebase posa locale P95 unita mondo | 6.40 [5.92; 9.70] | 6.73 [6.17; 9.18] | -0.02 [-3.52; 3.23] | 1.74 / 3.52 |
| Rebase posa locale max unita mondo | 21.71 [18.15; 25.04] | 22.10 [19.44; 32.17] | 0.39 [-3.32; 13.20] | 1.34 / 13.20 |
| Residuo correzione P95 unita mondo | 5.06 [4.76; 8.35] | 5.35 [5.17; 8.03] | 0.15 [-3.19; 3.15] | 1.40 / 3.19 |
| Render timer gap P95 ms | 17.04 [16.89; 17.31] | 17.16 [16.91; 17.38] | 0.08 [-0.13; 0.13] | 0.13 / 0.13 |
| Render timer gap max ms | 18.28 [17.55; 19.08] | 17.86 [17.43; 18.72] | -0.36 [-0.94; 0.39] | 0.39 / 0.94 |
| Underrun frame | 2.00 [0.00; 6.00] | 0.00 [0.00; 7.00] | 0.00 [-5.00; 2.00] | 2.00 / 5.00 |
| Stale age frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Stall relay | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Overload server | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Errori motore | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |

| Seed | Ordine | Gap max A1/A2 (ms) | Hold remoti A1/A2 | Hold locali A1/A2 | Stall A1/A2 |
|---|---|---:|---:|---:|---:|
| 26001 | A1/A2 | 68.14 / 63.34 | 0 / 0 | 0 / 0 | 0 / 0 |
| 36001 | A2/A1 | 67.22 / 67.96 | 0 / 0 | 0 / 0 | 0 / 0 |
| 46001 | A1/A2 | 67.59 / 62.18 | 0 / 0 | 0 / 0 | 0 / 0 |
| 56001 | A2/A1 | 68.20 / 67.70 | 0 / 0 | 0 / 0 | 0 / 0 |
| 66001 | A1/A2 | 64.80 / 66.46 | 0 / 0 | 0 / 0 | 0 / 0 |

### 70ms-variabile

| Metrica | A1 mediana [min; max] | A2 mediana [min; max] | Delta appaiato mediana [min; max] | Mediana / max differenza assoluta |
|---|---:|---:|---:|---:|
| Gap snapshot P95 ms | 68.41 [67.72; 69.20] | 68.21 [67.51; 69.35] | 0.01 [-1.69; 0.94] | 0.83 / 1.69 |
| Gap snapshot P99 ms | 188.42 [74.92; 227.60] | 196.12 [74.37; 220.77] | -0.59 [-16.54; 7.70] | 0.79 / 16.54 |
| Gap snapshot max ms | 246.76 [237.52; 252.03] | 245.42 [244.02; 253.79] | -1.30 [-6.61; 6.51] | 2.07 / 6.61 |
| Hold remoti frame | 6.00 [6.00; 8.00] | 6.00 [5.00; 9.00] | 0.00 [-2.00; 1.00] | 1.00 / 2.00 |
| Hold locali frame | 25.00 [22.00; 39.00] | 24.00 [19.00; 35.00] | -3.00 [-4.00; 0.00] | 3.00 / 4.00 |
| Hold remoti % | 0.49 [0.49; 0.65] | 0.49 [0.41; 0.73] | 0.00 [-0.16; 0.08] | 0.08 / 0.16 |
| Hold locali % | 2.02 [1.79; 3.14] | 1.93 [1.53; 2.84] | -0.24 [-0.29; -0.00] | 0.24 / 0.29 |
| Episodi remoti | 2.00 [2.00; 3.00] | 2.00 [2.00; 3.00] | 0.00 [-1.00; 0.00] | 0.00 / 1.00 |
| Durata hold remoti ms | 98.47 [96.35; 129.08] | 97.61 [83.09; 147.26] | 1.26 [-31.42; 18.18] | 14.32 / 31.42 |
| Episodio remoto max ms | 64.79 [49.94; 65.97] | 65.40 [49.76; 65.99] | 0.54 [-14.41; 15.46] | 2.26 / 15.46 |
| Durata nominale remota ms | 100.00 [100.00; 133.33] | 100.00 [83.33; 150.00] | 0.00 [-33.33; 16.67] | 16.67 / 33.33 |
| Episodi locali | 4.00 [3.00; 7.00] | 4.00 [3.00; 6.00] | 0.00 [-1.00; 0.00] | 0.00 / 1.00 |
| Durata hold locali ms | 401.24 [353.87; 627.31] | 386.30 [308.21; 574.73] | -45.66 [-52.58; 0.62] | 45.66 / 52.58 |
| Episodio locale max ms | 132.08 [131.03; 146.34] | 143.17 [131.59; 146.45] | 0.11 [-0.60; 12.14] | 0.31 / 12.14 |
| Durata nominale locale ms | 416.67 [366.67; 650.00] | 400.00 [316.67; 583.33] | -50.00 [-66.67; 0.00] | 50.00 / 66.67 |
| Riserva P05 ms | 13.29 [9.20; 16.32] | 12.81 [10.01; 14.31] | -0.35 [-6.30; 3.61] | 2.06 / 6.30 |
| Buffer P95 ms | 227.58 [203.47; 253.97] | 232.34 [200.66; 246.49] | -0.30 [-20.48; 11.92] | 7.38 / 20.48 |
| Buffer peak ms | 244.96 [233.47; 271.97] | 235.28 [232.00; 246.49] | -1.47 [-27.25; 1.70] | 1.70 / 27.25 |
| Ack P95 ms | 130.22 [125.03; 181.50] | 128.46 [126.44; 146.05] | 2.28 [-35.45; 3.30] | 3.30 / 35.45 |
| Ping P95 ms | 152.84 [90.87; 169.66] | 161.57 [92.10; 221.78] | 3.41 [-0.37; 52.13] | 3.41 / 52.13 |
| Lag remoto P95 ms | 186.29 [174.69; 213.90] | 185.14 [175.96; 208.26] | -1.15 [-15.48; 12.23] | 1.75 / 15.48 |
| Rebase remoto P95 unita mondo | 0.48 [0.46; 0.62] | 0.48 [0.48; 0.68] | 0.03 [-0.04; 0.12] | 0.04 / 0.12 |
| Rebase remoto P99 unita mondo | 2.20 [1.78; 3.37] | 2.50 [2.32; 2.80] | 0.28 [-1.05; 1.03] | 0.41 / 1.05 |
| Rebase remoto max unita mondo | 17.42 [3.82; 21.87] | 17.70 [4.35; 20.84] | -4.17 [-11.53; 16.70] | 7.22 / 16.70 |
| Rebase posa locale P95 unita mondo | 6.33 [5.32; 9.82] | 6.53 [5.32; 9.62] | 0.71 [-4.50; 3.08] | 1.41 / 4.50 |
| Rebase posa locale max unita mondo | 19.95 [18.57; 25.17] | 19.19 [17.93; 26.70] | -0.63 [-2.87; 2.46] | 1.53 / 2.87 |
| Residuo correzione P95 unita mondo | 5.44 [4.41; 8.37] | 5.18 [4.98; 8.06] | 0.57 [-3.21; 2.62] | 0.97 / 3.21 |
| Render timer gap P95 ms | 17.08 [16.83; 17.32] | 16.99 [16.84; 17.36] | -0.13 [-0.36; 0.53] | 0.21 / 0.53 |
| Render timer gap max ms | 17.76 [17.57; 18.10] | 17.75 [17.36; 18.10] | -0.01 [-0.28; 0.12] | 0.12 / 0.28 |
| Underrun frame | 31.00 [25.00; 39.00] | 31.00 [25.00; 38.00] | 0.00 [-1.00; 1.00] | 1.00 / 1.00 |
| Stale age frame | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Stall relay | 29.00 [25.00; 36.00] | 29.00 [25.00; 36.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Overload server | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |
| Errori motore | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 [0.00; 0.00] | 0.00 / 0.00 |

| Seed | Ordine | Gap max A1/A2 (ms) | Hold remoti A1/A2 | Hold locali A1/A2 | Stall A1/A2 |
|---|---|---:|---:|---:|---:|
| 26001 | A1/A2 | 251.73 / 253.79 | 7 / 5 | 39 / 35 | 36 / 36 |
| 36001 | A2/A1 | 246.28 / 244.24 | 6 / 6 | 31 / 28 | 31 / 31 |
| 46001 | A1/A2 | 252.03 / 245.42 | 6 / 6 | 25 / 24 | 29 / 29 |
| 56001 | A2/A1 | 237.52 / 244.02 | 6 / 7 | 22 / 19 | 25 / 25 |
| 66001 | A1/A2 | 246.76 / 245.45 | 8 / 9 | 23 / 23 | 28 / 28 |

## Ipotesi: evidenza osservata e limiti

- **locale:** 0 callback remote ferme, di cui 0 al limite +100 ms; 0 callback locali ferme, di cui 0 al limite. Non tutti gli hold remoti coincidono con il cap, oppure non sono stati osservati hold.
- **30ms-stabile:** 0 callback remote ferme, di cui 0 al limite +100 ms; 0 callback locali ferme, di cui 0 al limite. Non tutti gli hold remoti coincidono con il cap, oppure non sono stati osservati hold.
- **70ms-stabile:** 0 callback remote ferme, di cui 0 al limite +100 ms; 0 callback locali ferme, di cui 0 al limite. Non tutti gli hold remoti coincidono con il cap, oppure non sono stati osservati hold.
- **70ms-variabile:** 277 callback remote ferme, di cui 277 al limite +100 ms; 1149 callback locali ferme, di cui 1149 al limite. Tutti gli hold remoti osservati coincidono con il cap globale.
  Tutti gli hold locali osservati coincidono con il cap del clock locale nel test a debito non iniettato.
- **gap max, variabile vs stabile:** 245.87 [237.52; 253.79] vs 67.41 [62.18; 68.20]; intervalli disgiunti verso valori maggiori. Confronto descrittivo di scenari, non effetto causale isolato del jitter: cambiano anche gli stall.
- **hold remoti, variabile vs stabile:** 6.00 [5.00; 9.00] vs 0.00 [0.00; 0.00]; intervalli disgiunti verso valori maggiori. Confronto descrittivo di scenari, non effetto causale isolato del jitter: cambiano anche gli stall.
- **hold locali, variabile vs stabile:** 24.50 [19.00; 39.00] vs 0.00 [0.00; 0.00]; intervalli disgiunti verso valori maggiori. Confronto descrittivo di scenari, non effetto causale isolato del jitter: cambiano anche gli stall.
- **Clock che retrocede o supera +100 ms:** non osservato nelle 40 finestre valide; i test deterministici separati controllano anche replay 100/70/55, posa speciale 35 e volo locale fino a 150 ms. Non dimostra ogni transizione browser.
- **FPS/GPU/camera e collisioni percepite:** non verificabili con il relay Node. I gap del timer, rebase e residui non sono frame realmente mostrati, errore della predizione browser o eventi di contatto correlati.
- **Snapshot stale >350 ms:** conteggio di eta dei pacchetti nel relay, non equivalenza con staleFrames del client. Un hold puo apparire prima della soglia stale. Verificare raw.frames in corrispondenza di ciascun episodio.
- **Debito server e accodamento:** health e debito snapshot disponibili nei JSON; senza timestamp dispatch/relay/ricezione appaiati per singolo pacchetto non si attribuisce causalmente uno scatto a CPU o rete.

Nessun candidato confrontato. Non ottimizzare sulla base di differenze A/A.

**STOP FASE 3B. Nessuna modifica applicativa, nessun deploy.**
