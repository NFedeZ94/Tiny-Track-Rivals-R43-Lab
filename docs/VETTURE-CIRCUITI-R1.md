# Vetture R6.2, riserva 26 R2 e circuiti C3/B1

Stato: **DA_DECIDERE**. È una proposta su un ramo dedicato: nessun merge, nessun deploy, Altare non toccato.

Base: `ttr-rilascio-r1` (`00e470b3740e9805350fd1c67e97dfe253c458a7`), cioè il candidato RC1 (FASE 4B + comandi touch + RETE-R1). È un avanzamento diretto di `ttr-clean-development`.

Richiesta del proprietario (20/12/2026): «Aggiorna i due circuiti nuovi e aggiorna le 20 vetture presenti nel gioco, e inserisci le altre solo nel codice di gioco, senza renderle visibili al momento». È l'approvazione esplicita prevista da `AGENTS.md` per cambiare la grafica di vetture e circuiti. Restano 12 circuiti e 20 vetture giocabili.

## Da dove vengono i file

I pacchetti del proprietario sono stati verificati con le impronte SHA-256 dei loro `MANIFEST.json`.

- `TTR-Colazione-Turbo-C3-e-Box-di-Biliardo-B1.zip`:
  - `colazione-c3.js`, Colazione Turbo C3 del 15/12;
  - `box-b1.js`, Box di Biliardo B1 del 16/12.
- `TTR-Vetture-Revisionate.zip` → `01_Base_26_R2/TTR-26-Modellini-R2.zip`, collezione 26 R2 con lo standard grafico R6.2:
  - 160 file delle 20 vetture;
  - 48 file e 24 PNG di riserva delle sei aggiunte;
  - quattro moduli di riferimento del renderer. Le loro impronte di partenza (`integrazione/renderer.json`, campo `origine`) coincidono con i file di questo ramo.

## Cosa cambia per il giocatore

- **Colazione Turbo C3.**
  - Nuova tovaglia a quadri con bordo cucito, tavolo in legno e vasetto di marmellata ridisegnato.
  - Ridisegnati anche tazza, ciotola dei cereali, piatto col cornetto, biscotti, latte, zucchero e brick.
  - Anteprime e minimappa usano la nuova tovaglia.
- **Box di Biliardo B1.**
  - Nuovo tavolo: cornice in noce, buche in cuoio, rombi avorio, viti in ottone.
  - Stecche, gessetti e triangolo ridisegnati; biglie numerate che restano riconoscibili anche mentre cadono in buca.
  - **Senza il logo sul panno.** Il proprietario ne aveva chiesto la rimozione dopo la B1; il `LEGGIMI` del pacchetto segnala che quella versione non era stata consegnata.
  - **Le frecce restano**, per decisione del proprietario del 20/12/2026: oro all'entrata e azzurro all'uscita delle buche che portano alla scorciatoia, come nel disegno B1.
- **Le 20 vetture** hanno la grafica R6.2 ovunque: sprite di gara con le quattro tinte, miniature, poster, garage leggero e HD.
  - Due livree di base cambiano: Tuono V8 diventa nera con strisce oro (prima blu), Apex 1 bianca e rossa (prima rossa). Le altre tinte restano nello stesso ordine.
- **Restano invariati:**
  - tracciati, collisioni, scorciatoie ed eventi dei 12 circuiti;
  - fisica, statistiche, ingombri e CPU delle 20 vetture;
  - protocollo online, server, motore, certificazioni e prove in sospeso.

## Riserva: sei vetture nel codice, non visibili

| N. catalogo R2 | ID | Nome nel gioco | Origine (catalogo congelato) |
|---|---|---|---|
| 21 | `bottone` | Tascorri | `icone_13` |
| 22 | `rovente` | Vampa VX | `icone_36` |
| 23 | `bolla` | Guscio 63 | `icone_06` |
| 24 | `trike3` | Scalcia 3 | `veh_legends_08_trike_3` |
| 25 | `scheggia` | Pugno R | `veh_legends_01_mini_s` |
| 26 | `rossa` | Rasante 10 | `copertina_rossa_r10` |

- **ID e file**: neutri, scelti il 20/12/2026 per togliere i nomi di marchi e modelli reali dai file grafici, dalle tabelle del renderer e dal modulo della riserva. Restano fissi: salvataggi, sblocchi e rete useranno questi ID.
- **Nomi nel gioco**: elenco definitivo del proprietario del 20/12/2026, dopo uno screening dei nomi. Sono solo testo da mostrare e stanno in `TTRVehicleReserve26.names`. La corrispondenza con le chiavi del pacchetto è stata verificata col campo origine, non con l'ordine o i nomi commerciali.
- Lo screening non è una verifica nei registri dei marchi; le osservazioni sulla somiglianza delle forme sono per un passaggio grafico separato, prima di renderle visibili.

- **Cosa c'è:**
  - file grafici in `assets/shared/main+r22d/`, solo per il client principale e il client online;
  - voci nelle tabelle per ID del renderer: `atlasLayouts` e `spriteVisualScale` in `04-assets.js`, `meta` in `23-vehicle-art-70.js`, scala del garage in `06f`;
  - il modulo `24b-vehicle-reserve-26.js` (`window.TTRVehicleReserve26`), con l'elenco unico degli ID, i nomi nel gioco, il campo origine, le misure del garage ed `enabled:false`.
- **Cosa non c'è:**
  - nessun profilo in `PROFILES`, nessuna statistica, fisica, sblocco, carriera, CPU, online o server;
  - non stanno in `TTRShowroomI.data`, che decide la scala comune del garage e il precaricamento dei poster;
  - non stanno in `names`/`modelNames` di `04-assets.js`, quindi nessun caricamento all'avvio, nel garage o nel riscaldamento;
  - non stanno nel manifest offline, quindi nessun download sui telefoni.
- **Controllato nel browser:**
  - 0 richieste di file della riserva tra avvio, garage completo delle 20 vetture e partenza di una gara;
  - la collezione mostra sempre «20 VEICOLI»;
  - caricate a mano, le sei vetture vengono disegnate dal vero renderer di gara in tutte e 18 le combinazioni di tinta.

Per renderle giocabili in futuro servono, in un ramo approvato a parte:
1. profilo di guida e statistiche in `PROFILES` di `01-core.js`. Il file è condiviso col motore del server: servono il manifest del motore, un rilascio del server e una revisione delle certificazioni;
2. ID in `names` e `modelNames` di `04-assets.js` e misure del garage spostate in `TTRShowroomI.data`, ricontrollando la scala comune;
3. roster, garage, sblocchi, carriera, testi in tutte le lingue, manifest offline ed elenco delle vetture ammesse online;
4. la verifica legale sull'aspetto: i nomi sono originali, ma le forme restano riconoscibili.

## Come è stato integrato

- **Circuiti.**
  - I due moduli sono in `src/shared/tracks/main+r22d/` e si caricano nei due client prima di `06-game-legacy.js`.
  - Gli stessi tre ganci di `crea-prova.cjs` di C3 sono in `04-track-rendering-props.jsfrag` dei due client. `isBreakfast()` vale solo per Colazione Turbo.
  - Le righe oltre 160 caratteri (6 in C3, 4 in B1) sono spezzate solo dopo `,` o `;`, oppure dividendo un tracciato SVG in una concatenazione di stringhe.
  - Controlli sull'a capo: riunendo le righe si riottiene l'originale; nel browser i canvas del mondo hanno la stessa impronta dei moduli originali del pacchetto.
- **Vetture.**
  - 155 file erano condivisi col client storico: i byte vecchi sono passati in `assets/legacy-online/`, i nuovi stanno in `assets/shared/main+r22d/`. Il client storico resta identico byte per byte.
  - I 5 file di Turbo Van erano già separati e sono stati sostituiti sul posto.
  - `06f-game-vehicle-visuals.js` riceve `drawBaseTurntable` dal pacchetto: garage R6.2 con centro fisso e celle 80×60 o 192×144. I fogli diversi, come le livree R37 o le immagini vecchie ancora in cache, seguono il percorso precedente.
- **Mappa e manifest.**
  - `config/runtime-map.json`: 150 voci nuove con impronta e byte reali; 465 voci con il nuovo percorso sorgente. Le voci esistenti conservano impronta e byte della baseline FIX19, come da convenzione.
  - Manifest offline: 3 script nuovi e 165 voci aggiornate. Nuovo id di build `cc14ecc71a766c889456`, anche in `sw-r33.js`. Il totale scende da 111,0 a 105,0 MB, perché i nuovi fogli HD del garage pesano meno.

## Prove

- Audit e build PASS: 2260 file, 345.171.742 byte (prima 2110 file e 317,8 MB). Due build consecutive: manifest offline invariato.
- `npm test` 203/203: unitari 47, race 105, gateway 1, online R45 3, golden 2, cloud 45. Barriera righe PASS.
- Clock 7/7.
- `npm run validate`: `PASS_FOR_MANUAL_REVIEW`, browser 192, carriera 8.
- Confronto con la build RC1: identici `race/` (server e motore), `start.cjs`, `cloud/` e `site/lab-online/`.
- I 12 circuiti in gara: i canvas statici del mondo hanno la stessa impronta per 10 circuiti; cambiano solo Colazione Turbo e Box di Biliardo.
- Garage delle 20 vetture: formato leggero e HD, viste garage, menu e podio, tre angoli. Confronto visivo prima e dopo.
- Gare a 8 vetture su Box e Colazione nel client principale. La gara online della suite browser, nel client online, mostra C3 e le nuove vetture.
- **Non fatto:** prove su iPhone e Samsung reali, gara online con persone vere, fluidità sui telefoni meno potenti. C3 e B1 disegnano di più quando il circuito si prepara.

## Note e limiti

- Le livree R37, per esempio Scatto Gold Champion, conservano lo stile grafico precedente.
- I colori dell'interfaccia in `PROFILES` non cambiano: Tuono resta blu `#2b73db` e Apex rossa `#d21d25`, mentre le nuove livree di base sono diverse. Cambiarli tocca `01-core.js`, condiviso col motore: serve una decisione separata.
- Il server manda le immagini con `max-age=3600` e i nomi dei file non cambiano: chi rientra può vedere la grafica vecchia fino a un'ora. Il garage riconosce i fogli vecchi dalle dimensioni e li disegna col percorso precedente, quindi niente si rompe.
- Peso: runtime +27 MB per le copie del client principale e del client online; download offline −6 MB.
- Non integrati in questo ramo, perché il pacchetto li presenta come materiale da valutare: Rally Legends R2, Topolino 36 R6, Cinema/TV C1, revisioni Work R3 e Dot R4, primo pacchetto Legends (solo 3D).
