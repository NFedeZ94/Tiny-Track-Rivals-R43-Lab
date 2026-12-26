# Tiny Track Rivals · RC34 / R18 — candidato di collaudo

Base RC33: `a9638a717cdf17f5276ae0ccd1528c42cf82d97e`. Ramo di collaudo separato; **non eseguire il deploy automatico su Altare né il merge sul main**. La versione pubblica e il database esistente rimangono invariati. Nessuna modifica a `R45-DRIVING-C6` o `ttr-r45-1`.

## Circuiti
- Tutti i 12 circuiti base, telecamera a 50°, geometria dei tracciati 2D collaudati preservata. Nove scene GLB finali di questa revisione, incluse Bagno R18 (collo/testina), Lavanderia R17B (asse, ingresso e uscita). I precedenti asset di prova non vengono trasferiti.
- Carriera: missioni coerenti con il nuovo percorso e scene di replay distinte dalla storica RC33. Prova a tempo: record e fantasma locali separati dai risultati certificati storici. Tutorial e tre scene 3D già integrate restano compatibili. Le quattro piste Legends non rientrano nel rilascio.
- Online privato registrato: candidato **opt-in** con `TTR_R18_PRIVATE_RELEASE=1`. Il menu normale Online → Privata verifica la revisione sul server e apre la vista R18; tutte le 12 piste in gara normale ed Eliminazione. Una stanza R18 accetta solo client della stessa revisione, inclusa la riconnessione; le stanze legacy continuano a funzionare con i client legacy. L'opzione rimane disattivata per impostazione predefinita. Il deploy è manuale e non si deve modificare il database o gli altri parametri Altare.
- Gli eventi classificati, pubblici e certificati rimangono sulla scena esistente per non invalidare risultati/record: non dichiarare queste modalità migrate. Le quattro piste Legends restano bozze. Il laboratorio locale esplicito è ancora disponibile soltanto con configurazione di collaudo; non è il percorso normale per gli utenti registrati.

## Power-up — approvati
Probabilità in funzione della posizione relativa tra i concorrenti ancora attivi. Ordine: turbo / pinza / olio / scudo.

| Posizione | Turbo | Pinza | Olio | Scudo |
|---|---:|---:|---:|---:|
| Primo | 15% | 5% | 40% | 40% |
| Metà | 35% | 25% | 20% | 20% |
| Ultimo | 55% | 25% | 10% | 10% |

Interpolazione continua per 2, 4 e 8 partecipanti; CPU e giocatore condividono la stessa estrazione. Una sola estrazione; nessun vantaggio nascosto nei parametri di guida. Power-up delle modalità normali e dell'Eliminazione solo se client compatibili; vecchi client mantengono la lotteria precedente. Carriera certificata, eventi, ranking e tutorial mantengono le regole precedenti. Prova a tempo solo turbo. Il tempo di riapparizione e le tre cariche della pinza non cambiano.

## Caricamento e compatibilità
- I GLB sono richiesti su domanda e serviti in streaming, con `Content-Type: model/gltf-binary`, richiesta Range, ETag e cache verificabile. Nessuno scaricamento automatico delle nove nuove scene all'avvio.
- Avvio sincronizzato fra client compatibili: panoramica lontana, contatore umani pronti/totale; 1,8 s di assestamento dopo tutti pronti; zoom 2,8 s; countdown condiviso. I peer temporaneamente disconnessi mantengono il proprio posto fino a riconnessione/scadenza. La fisica non scorre durante l'attesa. L'assestamento può mitigare ritardi iniziali ma non riduce il ping fisico. Il vecchio client conserva il comportamento precedente. Il recupero dei fotogrammi è solo visivo.
- Le prove storiche RC33 sono congelate tramite overlay e verifiche hash; i dati utenti non sono inclusi né migrati. La cache offline opzionale è versionata.

## Verifiche
- Chromium locale: 12/12 avvii di gara a 8 vetture e 12/12 avvii Eliminazione, scene native. Carriera Garage completata e record ricalcolato dal server; Prova a tempo Bagno e Lavanderia con record/fantasma. Fotogrammi nativi non equivalgono a una misura di FPS su telefono.
- Bagno online locale: apertura schiuma e riconnessione validate con renderer nativo. Lavanderia online locale: apertura asse e posizione rampe corrette. Sette altre scene: contratto di snapshot autorevole, negoziazione tra peer e fallback verificati.
- Verifiche di rete/precaricamento: `verify-online-ready-settle-rc34.cjs`, `verify-r18-scene-static.cjs`, `verify-r18-extra-presentation.cjs`, `verify-r18-extra-ws-lab.cjs`, `verify-r11-lab-presentation-recovery.cjs`. Power-up `verify-rank-pickup-r18.cjs`, `verify-rank-pickup-ws-r18.cjs`. Eseguire con Node.js 22.
- Eliminazione online QA: 17/17 negoziazioni WS, 8/8 transizioni di round con un peer fermo e CPU (seed riproducibile). Alcune prove interamente CPU non hanno concluso un round entro 150 s; da verificare in collaudo reale.
- Carriera: pulsante ESPORTA REPORT a fine gara; JSON con tempi/round e contatori CPU; storico parziale se campioni presenti. Esclusi token, dati account e comandi di prova grezzi. 13/13 test diagnostica e replay storico.
- Online registrato (identità sintetiche autorizzate nel test locale): 25/25 WebSocket, 12 gare e 12 Eliminazioni. Join misti rifiutati, riconnessione compatibile, flag disattivato ripristina comportamento RC33. Avvio condiviso 16/16. Carriera/Prova a tempo 33/33 controlli di gate e record, più 13/13 controlli espliciti dei 36 obiettivi e dei predicati di missione. Il browser del gateway registrato locale ha aperto dal menu STANZE PRIVATE l’iframe R18 con tutte le 12 scelte abilitate. Nel browser, gara sintetica Carriera Garage di 4004 tick: record esattamente uguale al replay, tre medaglie, pulsante genera JSON con tre round e sei vetture.
- **Restano obbligatori**: collaudo iPhone/Android con Wi-Fi/5G, verifica FPS/frame time e latenza, online con veri utenti registrati in una stanza nuova, e missioni manuali non ancora completate fisicamente. Prima del test su Altare, scegliere questo ramo manualmente e abilitare solo `TTR_R18_PRIVATE_RELEASE=1` se si vuole la nuova scena privata. Nessun aggiornamento automatico della produzione.
