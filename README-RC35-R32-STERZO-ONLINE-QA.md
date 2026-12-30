# R32 QA — Sterzo online (istruzioni Claude del 30 dicembre)

**Ramo richiesto:** `dot-rc35-r30-sterzo-online` (il nome è quello del file di Claude). **Base effettiva:** R31 `c0d6b448b10e2a3f9de5bebf0e624ea945ce8fd8`, discendente di R30 e di Claude R29 Bagno `80549f150bf485e601c5064ef3faf17df72e1e77`: non si perdono ricompense, anteprima Bagno approvata o correzione della caduta da piattaforma. Nessun merge, deploy, modifica server, protocollo, asset delle piste, fisica, power-up, CPU, statistiche o database. Market Rush rimane invariato nella scena/regole, salvo l'interruttore online richiesto.

Applicate le quattro indicazioni A–D: abilitazione della previsione dei comandi locali per gli extra che dichiarano `online.prevedi`, acquisizione degli interruttori anche con `extraR11`, interruttori di previsione/recupero per Colazione Turbo, Giardino, Garage, sei extra e Desk Drift. Bagno già abilitato e Biliardo invariato. Restano tutte le condizioni di esclusione per contatti, cadute, olio, pinza, salto, ponte e countdown. Il server resta autorevole. Le versioni storiche dei due moduli condivisi sono copiate byte per byte nell'archivio R29; tutti i 1.005 riferimenti dei manifest storici verificati senza riscriverli. Cache aggiornata nelle tre pagine e manifest offline rigenerato; versione visibile `R45-RC35-POST-COLLAUDO-R32-STERZO-ONLINE-QA`.

## Collaudo automatico Node 22

- Tutti i 60 controlli mirati superati (nuovo test, Bagno online, recupero presentazione, eliminazione extra WS, rampa Garage, contatti visivi, stanze private e caduta R31). Il nuovo test comprende tutte e 12 le definizioni originali e verifica che le esclusioni rimangano attive anche su una quota elevata.
- Tutti i 172 file `verify-*.cjs`: 1.007 test, 987 pass, 19 fail, 1 skip. I 19 nomi delle verifiche fallite sono stati riprodotti **anche sulla R31 prima delle modifiche**: nessun nuovo fallimento, nessuna soglia ridotta. Non equivale a una suite completamente verde. In particolare i vecchi controlli di parità richiedono checkout/commit storici non disponibili nel clone; i 2 fallimenti aggiuntivi rispetto ai 17 segnalati da Claude sulla sua R29 sono già presenti sulla R31.

| File con fallimenti preesistenti | Numero |
|---|---:|
| `verify-art-r9-mass-parity.cjs` |1|
| `verify-camera-engine-parity.cjs` |1|
| `verify-catalogue-engine-r1.cjs` |3|
| `verify-fixed-dpad-rc25.cjs` |5|
| `verify-moving-dpad-parity-rc30.cjs` |1|
| `verify-podium-r13.cjs` |1|
| `verify-r11-start-contacts.cjs` |1|
| `verify-r12-start-contacts.cjs` |1|
| `verify-rc25-frozen-parity.cjs` |1|
| `verify-rc25-single-slot.cjs` |1|
| `verify-rc29-legacy-parity.cjs` |1|
| `verify-rc30-turbo-legacy-parity.cjs` |1|
| `verify-rc31-existing-parity.cjs` |1|

Skip: `served kernel equals the selected in-memory candidate within floating-point tolerance`, preesistente condizionale.

## Simulazione riproducibile con RTT 50 ms

`node qa/steer-online-50ms.cjs <checkout-esatto-R31>`: vero motore autorevole, due copie dei client prima/dopo in VM pageless, stessi pacchetti e sterzo di prova, clock 60 Hz, snapshot 30 Hz, delay 25+25 ms, seconda auto QA parte 6 s dopo per non restare affiancata nella griglia. Campione in movimento dagli 8 ai 36 s (1.680 fotogrammi/caso), risposta alla variazione del muso di 0,018 radianti; la misura include un frame di presentazione. Mediane dei campioni e percentuale di frame senza previsione riportati sotto. I dati sono del nostro esperimento, non numeri ripresi da quello di Claude. `qa/steer-online-50ms-results.json` contiene i campioni. Misura della posa logica presentata al renderer, non degli screenshot, né FPS fisici.

|Circuito|Risposta ms prima→dopo|Senza previsione % prima→dopo|Fermi % prima→dopo|Correzione mediana px prima→dopo|
|---|---:|---:|---:|---:|
|sofa-loop|100.0 → 16.7|100.0 → 8.9|0.0 → 0.0|0.2 → 1.5|
|giardino-mini-gp|100.0 → 16.7|100.0 → 20.0|0.0 → 0.0|0.5 → 0.5|
|market-rush|100.0 → 16.7|100.0 → 10.6|0.0 → 0.0|0.1 → 0.1|
|playroom-panic|83.3 → 16.7|100.0 → 13.8|0.0 → 0.0|0.1 → 0.1|
|laundry-slide|100.0 → 16.7|100.0 → 17.4|0.0 → 0.0|0.1 → 0.1|
|terrazza-veloce|100.0 → 16.7|100.0 → 20.5|0.0 → 0.0|0.2 → 0.1|
|lab-finale|33.3 → 16.7|100.0 → 28.0|0.0 → 0.0|1.0 → 0.3|
|colazione-turbo|16.7 → 16.7|9.3 → 9.3|0.0 → 0.0|0.1 → 0.1|
|desk-drift|16.7 → 16.7|3.3 → 3.3|0.0 → 0.0|0.1 → 0.1|
|garage-grid / seed 1|16.7 → 16.7|9.6 → 9.6|0.0 → 0.0|0.1 → 0.1|
|bagno-sprint|16.7 → 16.7|16.8 → 16.8|0.0 → 0.0|0.1 → 0.1|
|box-di-biliardo|16.7 → 16.7|30.0 → 30.0|0.0 → 0.0|0.2 → 0.2|
|garage-grid / seed 2|16.7 → 16.7|9.8 → 9.8|0.0 → 0.0|0.1 → 0.1|
|garage-grid / seed 3|16.7 → 16.7|9.6 → 9.6|0.0 → 0.0|0.1 → 0.1|

Tutti i 14 casi hanno mediana <35 ms, quota senza previsione <35% e posa ferma <3% dopo la modifica. I sette extra passano da 100% a 8,9–28,0% senza previsione; 16,7 ms di risposta mediana. Sul Sofà la correzione residua mediana sale da 0,24 a 1,52 px, da verificare visivamente insieme a eventuali scatti. Nei 3 casi Garage predizione disattivata per circa 9,6–9,8% su percorso standard: non riprodotto il 92% del report Claude, ma non si può ancora escluderlo nelle diverse condizioni di gara. Su Colazione/Desk/Garage il percorso campionato non garantisce il transito su tutte le scorciatoie elevate; il test mirato della quota elevata e la regressione delle rampe passano, senza spacciare per misurata una riduzione dei fotogrammi fermi su una scorciatoia non percorsa.

## Browser e telefoni

Sala privata Sofa Loop a due pagine Chromium vere, client candidato, 25 ms in ciascuna direzione mediante wrapper WS di test, scena 3D caricata, entrambi pronti, gara e snapshot attivi, zero eccezioni JS della pagina. Il rendering software della macchina di collaudo ha prodotto solo 7 frame nel campione di circa 16 s mentre girava la regressione: **il dato di latenza visiva browser non è utilizzabile**, non viene spacciato per il test a 60 FPS. Nessun telefono reale e nessun Altare testato. Collaudo vero ancora richiesto: due telefoni, Sofa e Giardino, Wi-Fi e 5G, in particolare ghiaia/acqua/rampe; usare report inviati con consenso. Il ramo è candidato QA, non certificazione definitiva di prestazioni mobili.
