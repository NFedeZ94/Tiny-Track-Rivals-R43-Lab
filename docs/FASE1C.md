# FASE 1-BIS - confronto runtime A/B

A: `0d88db0f8d8622e5c21587e42896d7b9304e498d`;
B: `2c298c2f45097585e6ca4b27b97431e51615e9d1`.

Node 22.16.0; Docker 1.50 core / 4 GiB; stessa immagine;
runtime build --baseline in sola lettura.
8 piloti + 8 in coda, una gara attiva;
pista Colazione Turbo; 3.2 s warm-up e 45 s misurati;
account sintetici e traffico cloud RC31.
Nessun deploy, Altare, merge o modifica ai sorgenti.

RC31 storico `cb8790ba1`;
network baseline storico `f4112b50`.
Orchestrazione RC31 adattata a una gara e 8 in coda.
Esclusi backup e test lifecycle esterni alla finestra.
Pilot, admission, decoder e statistiche originali.
Selezione pista tramite voto nativo.
Tentativi differenti scartati solo prima delle misure.
Network originale separato: 8 peer senza autenticazione o coda.

Ordine: A1 OK, B1 OK, A2 OK, B2 OK, A3 OK, B3 OK.

| Metrica | A: mediana [min-max] | B: mediana [min-max] | Delta B-A | Esito |
|---|---:|---:|---:|---|
| Fisica min (Hz) | 60 [59.99-60] | 60.01 [60.01-60.01] | 0.01 | Nessun peggioramento mediano |
| Snapshot min (Hz) | 20 [20-20] | 20 [20-20] | 0 | Nessun peggioramento mediano |
| Intervallo snapshot P95 peggiore (ms) | 54.33 [52.86-54.42] | 54.4 [52.62-54.42] | 0.07 | Entro variabilita / non dimostrata |
| Intervallo snapshot max (ms) | 57.78 [56.63-61.66] | 61.27 [58.27-62.01] | 3.49 | Entro variabilita / non dimostrata |
| RTT P95 peggiore - piloti e coda (ms) | 2.54 [1.9-3.77] | 3.59 [3.17-4.52] | 1.05 | Entro variabilita / non dimostrata |
| CPU processo race mediana (ms CPU/s) | 112.31 [109.25-113.035] | 116.81 [111.65-136.91] | 4.5 | Entro variabilita / non dimostrata |
| CPU container (% quota 1.50) | 10.033 [9.642-10.425] | 10.378 [9.641-11.514] | 0.345 | Entro variabilita / non dimostrata |
| Errori motore (delta) | 0 [0-0] | 0 [0-0] | 0 | Nessun peggioramento mediano |
| Errori client/chiusure (conteggio) | 0 [0-0] | 0 [0-0] | 0 | Nessun peggioramento mediano |
| Overload (delta) | 0 [0-0] | 0 [0-0] | 0 | Nessun peggioramento mediano |

## Risultati per ripetizione

| Run | Fisica min (Hz) | Snapshot min (Hz) | Intervallo snapshot P95 peggiore (ms) | Intervallo snapshot max (ms) | RTT P95 peggiore - piloti e coda (ms) | CPU processo race mediana (ms CPU/s) | CPU container (% quota 1.50) | Errori motore (delta) | Errori client/chiusure (conteggio) | Overload (delta) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A1 | 59.99 | 20 | 52.86 | 57.78 | 1.9 | 112.31 | 10.425 | 0 | 0 | 0 |
| B1 | 60.01 | 20 | 52.62 | 62.01 | 3.17 | 111.65 | 10.378 | 0 | 0 | 0 |
| A2 | 60 | 20 | 54.42 | 61.66 | 3.77 | 109.25 | 9.642 | 0 | 0 | 0 |
| B2 | 60.01 | 20 | 54.42 | 58.27 | 3.59 | 116.81 | 9.641 | 0 | 0 | 0 |
| A3 | 60 | 20 | 54.33 | 56.63 | 2.54 | 113.035 | 10.033 | 0 | 0 | 0 |
| B3 | 60.01 | 20 | 54.4 | 61.27 | 4.52 | 136.91 | 11.514 | 0 | 0 | 0 |

## Controllo network storico (separato)

| Run | Exit | Scenari |
|---|---:|---|
| A1 | 0 | locale: PASS, 30ms-stabile: PASS, 70ms-stabile: PASS, 70ms-variabile: PASS |
| B1 | 0 | locale: PASS, 30ms-stabile: PASS, 70ms-stabile: PASS, 70ms-variabile: PASS |
| A2 | 0 | locale: PASS, 30ms-stabile: PASS, 70ms-stabile: PASS, 70ms-variabile: PASS |
| B2 | 0 | locale: PASS, 30ms-stabile: PASS, 70ms-stabile: PASS, 70ms-variabile: PASS |
| A3 | 0 | locale: PASS, 30ms-stabile: PASS, 70ms-stabile: PASS, 70ms-variabile: PASS |
| B3 | 0 | locale: PASS, 30ms-stabile: PASS, 70ms-stabile: PASS, 70ms-variabile: PASS |

Metriche network separate:
mediana [min-max] per scenario e peggiore fra gli 8 peer.

| Scenario / metrica | A | B |
|---|---:|---:|
| local / pingP95Ms | N/D | N/D |
| local / gapP95Ms | N/D | N/D |
| local / gapMaxMs | N/D | N/D |
| local / ackP95Ms | N/D | N/D |
| 30ms-stable / pingP95Ms | N/D | N/D |
| 30ms-stable / gapP95Ms | N/D | N/D |
| 30ms-stable / gapMaxMs | N/D | N/D |
| 30ms-stable / ackP95Ms | N/D | N/D |
| 70ms-stable / pingP95Ms | N/D | N/D |
| 70ms-stable / gapP95Ms | N/D | N/D |
| 70ms-stable / gapMaxMs | N/D | N/D |
| 70ms-stable / ackP95Ms | N/D | N/D |
| 70ms-variable / pingP95Ms | N/D | N/D |
| 70ms-variable / gapP95Ms | N/D | N/D |
| 70ms-variable / gapMaxMs | N/D | N/D |
| 70ms-variable / ackP95Ms | N/D | N/D |

## Verdetto

**NESSUNA REGRESSIONE DIMOSTRATA NEL CAMPIONE**.

Regola conservativa: peggioramento della mediana oltre la maggiore
ampiezza min-max delle due serie e intervalli osservati disgiunti
nella direzione del peggioramento.

N=3 per ramo: non dimostra equivalenza statistica.

Errori e overload sono anche anomalie assolute da analizzare
indipendentemente dal confronto.

P95: peggiore tra i P95 per peer, non percentile aggregato.

CPU: mediana dei campioni del processo race e uso medio
del container rispetto alla quota di 1.50 core.

Le letture cgroup ai confini della finestra possono introdurre
un piccolo overhead identico tra i rami.

Dati grezzi, log, quota, hash e immagine conservati nell artifact.
