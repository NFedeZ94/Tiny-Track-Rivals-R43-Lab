# RC21 — freno e derapata: verifica sperimentale, NON promossa

Base RC20 `2f8169c7ea8d63f6e5e32bdd92fb3b945b4957df`. Nessun cambio al runtime, ai circuiti, alle vetture, ai record/certificati, al protocollo o al ruleset. Il laboratorio prova varianti solo in memoria nel motore autorevole 3D. Non si aggiungono asset o workflow, non si modifica Altare. I risultati non sono un collaudo con telefoni/giocatori reali.

## Evidenza dal report reale RC18

Sette gare online, 2.308 righe di traccia della vettura locale, 602 con sterzo assoluto ≥.75 e velocità >200 unità/s. Deriva assoluta media in quel sottoinsieme 8,75°, P90 20°, massima 29°. In RC18 **manca il campo frenoRichiesto**, presente nella RC20: non è possibile dedurre quando il proprietario abbia premuto il freno, né ricostruire comandi tick per tick. Un rapporto causa-effetto su telefono NON è dimostrato.

## Riscontro certo dal codice e dalla simulazione

Il freno di servizio esiste: `r45Control` dà priorità alla richiesta di frenata sul gas automatico, `stepDriveSpeed` sottrae `445 * gripFactor * brakeFactor` unità/s² (fattori rispettivamente limitati .75–1.25 e .85–1.15); retromarcia solo se consentita e velocità sotto soglia 10% del profilo. La limitazione dello sterzo ordinario raggiunge il massimo sopra 160 u/s, anche con derapata laterale ordinaria; il `r45Skid` recupera lateralmente secondo 590×grip×stabilità, con limite di slip atan(.58) ≈30°. La frenata quindi riduce velocità/deriva, ma non aumenta direttamente l'angolo di rotazione della carrozzeria sopra 160. Questo è coerente con la sensazione descritta dal proprietario, non ne prova la causa sul dispositivo.

Tre **fixture controllate** su settori reali (posizione, velocità iniziale, modello, sterzo e seme identici; una vettura isolata dalle altre; non sono giri certificati). 36 passi, freno solo nei primi 12, 0,20 s; sterzo pieno uguale. I primi 12 passi hanno dato:

| Settore | Auto | Velocità senza/con freno | Yaw assoluto senza/con freno | Deriva massima su 36 passi senza/con freno |
|---|---|---|---|---|
| Colazione p=.51 | Scatto | 308,4 → 219,4 | 0,53 → 0,53 rad | 18,90° → 9,23° |
| Box p=.40 | Tuono | 313,2 → 230,665 | 0,471 → 0,471 rad | 17,82° → 10,09° |
| Desk p=.80 | Scatto | 308,4 → 219,4 | 0,53 → 0,53 rad | 18,90° → 9,23° |

Punti e velocità al passo 12 confrontati anche nel vero percorso di simulazione offline `r45-trial-replay.cjs` contro `r45-palco-engine.cjs`: scostamento <.001 in x/y, velocità e angolo per tutti e tre. È una prova di parità locale del moto in queste fixture, NON una prova di parità di ogni stato gara, né un record da pubblicare. Verifica sui 20 profili attivi: decelerazione esatta, freno ha priorità sul gas, retromarcia e divieto durante transiti protetti mantenuti. **7/7 test Node 22 superati** (script `node --test race/verify-brake-rc21.cjs`).

## A/B di tre varianti (esperimento, non distribuito)

- Yaw budget: 590×grip×stabilità×1,05, solo 35% della domanda eccedente è conservata. Il medesimo limite è usato dalla previsione CPU nel laboratorio. Diminuisce però anche la deriva, quasi annullando nel moto il cambiamento percepibile.
- Grip dinamico: recupero laterale ridotto fino al 32% oltre 210 u/s, progressivamente fino a 320 u/s, mantenendo yaw e limite slip. La presa cresce quando si frena e si scende di velocità, ma alcune curve diventano persino più facili da anticipare senza frenare.
- Combinata: entrambi, più differenza tra pieno gas e frenata in alcuni casi, ma anche regressioni.

44 esecuzioni complessive di tre giri, **inclusi baseline ripetuti**; 3 circuiti con 4 (Colazione/Box) o 8 (Desk) vetture reali del simulatore, 1 pilota sintetico con comandi consentiti + CPU Media. Seed 42 per Colazione e Box (Scatto e Tuono), 123 per Desk (Scatto). Test con la stessa politica di sterzo e controllo nello stesso scenario; il pilota reagisce agli stati diversi, quindi non sono replay con comandi identici. Le fixture della tabella precedente hanno invece gli stessi comandi. Gli item non sono attivati dal pilota sintetico, CPU normali. Contatti contati per step come nei report, non come incidenti unici; i risultati CPU sono troncati alla chiusura del pilota se ancora in gara. Non si deduce una capacità del server dai tempi wall-clock del runner, né una prestazione garantita in gara reale.

| Variante | Colazione senza/con freno (s) | Box senza/con freno (s) | Desk senza/con freno (s) |
|---|---:|---:|---:|
| RC20 | 67,800 / 67,950 | 76,433 / 77,550 | 107,267 / 118,967 |
| Yaw | 68,083 / 68,200 | 76,650 / 77,567 | 112,050 / 118,050 |
| Grip | 68,233 / 70,633 | 82,567 / 81,000 | 109,850 / 113,033 |
| Combinata | 69,267 / 69,233 | 92,600 / 78,767 | 110,400 / 112,017 |

La variante combinata ha introdotto 1 recupero nel Box (baseline 0) e +21,1% sul tempo senza freno. 44/44 esecuzioni hanno terminato i tre giri del pilota sintetico, ma CPU, contatti e tempi non mostrano un miglioramento uniforme. Politica alternativa di frenata anticipata con `r45CurveCap`, verificata su Colazione e Box in yaw e baseline, anch'essa non ha mostrato una soluzione robusta. Gli 8 run di tale politica sono compresi nei 44. Risultati completi con seme, tick freno, deriva e contatti in `race/lab-results/rc21-brake.json`. 24 fixture registrate nella stessa raccolta (yaw/grip, baseline ripetuti). `race/lab-rc21-brake.cjs` permette riproduzione senza modificare alcun sorgente servito: es.

```
node race/lab-rc21-brake.cjs turn colazione-turbo .51 0
RC21_BRAKE_VARIANT=combined node race/lab-rc21-brake.cjs '{"track":"box-di-biliardo","n":4,"car":1,"seed":42,"laps":3}'
RC21_BRAKE_POLICY=curvature node race/lab-rc21-brake.cjs '{"track":"colazione-turbo","n":4,"car":0,"seed":42,"laps":3}'
```

## Decisione raccomandata

Non integrare queste varianti. Il freno già è operativo e dimezza la deriva in questa prova, ma il problema competitivo richiede ancora misura della traiettoria e ingresso/uscita curva con input reale. Prima raccogliere un nuovo report RC20/RC21 con `frenoRichiesto` e ripetere sullo stesso circuito/veicolo due o più settori in condizioni comparabili, con e senza frenata deliberata. Verificare che un cambio aiuti il tempo o riduca l'errore/contatti a parità di difficoltà, senza introdurre cadute/respawn, alterare rampe o avvantaggiare un modello irragionevolmente. Solo allora eventuale variante condivisa CPU/server/guest, prima negoziata per compatibilità con cache, distinta da prove certificate, e con validazione telefono. Nessun aggiornamento fisica RC21 promosso da questo laboratorio.
