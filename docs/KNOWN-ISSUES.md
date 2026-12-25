# KNOWN ISSUES — stato alla FASE 4B, aggiornato con RC13

Baseline: FASE 4A, commit `d6c3b59637a94b863bd09364a31a8bc3b67f7933`.
Nessun intervento correttivo autorizzato in 4B.

## F01 — settlement ranked in due scritture

**NON CORRETTO, rinviato su raccomandazione del revisore (Claude).**

Origine: [FASE 2B-1](FASE2B-FINDINGS.md), G7.06/G7.07; rimasto invariato in
[FASE 4A](FASE4A.md). `src/server/cloud/server-foundation/progression.cjs`:
`settleRace` usa `tx` (BEGIN IMMEDIATE / COMMIT) e la tabella `settled` per
l'idempotenza; rating, classifiche e ricompense applicabili sono liquidati
prima di ritornare. `race-bridge.cjs`, `finish`, esegue successivamente
`UPDATE host_matches SET completed=1`, fuori dalla transazione precedente.

- Se il processo si interrompe al confine, la liquidazione può essere già
  committata, mentre `host_matches.completed` resta 0. G7.06 riproduce il
  confine con un trigger SQL che abortisce l'UPDATE, non con un kill reale.
  Verifica settled presente, rating 1016/984, somma gare weekly/season/R45
  pari a 2 nella fixture con completed:true.
- Retry entro 24 ore dalla **creazione del match**: G7.06 riapre il DB dopo
  aver rimosso il trigger, ottiene `duplicate:true`, flag a 1 e righe di
  rating, progressi, missioni e ricompense identiche. Nessun doppio accredito
  nella fixture. Il flag è riparato senza ripetere la liquidazione.
- Retry oltre 24 ore: `finish` rifiuta prima del controllo duplicato
  (`clock()-r.created>86400000`). G7.07 avanza l'orologio di 24 ore + 1 ms:
  eccezione, settled presente, flag ancora 0, rating del vincitore 1016.
  `sweep()` può cancellare `host_matches` più vecchi di 7 giorni quando
  invocato; non è dimostrato che questo rimuova un file outbox.

### Coda persistente: cosa è verificato e cosa no

**Verificato sul codice:** `src/server/race/durable-finish.cjs` persiste il
payload JSON prima di invocare `host.finish`; elimina il file soltanto dopo
una risposta riuscita. `src/server/race/host-client.cjs` genera un errore
quando la risposta HTTP non è OK. In caso di rigetto, il file rimane;
`drain()` lo può riprendere (fino a 20 file per chiamata), registra warning
`[TTR outbox] pending`, e il timer predefinito riprova ogni 15 secondi;
`start.cjs` invoca anche `ranked.drain()` all'avvio. Il limite predefinito
è 1000 JSON; la persistenza di un nuovo match oltre il limite fallisce.
`ranked-runtime.cjs` prevede inoltre tentativi di finish con backoff.
Quindi, **se** esiste un file persistito per il match e il cloud continua a
rifiutare dopo la scadenza, non c'è in questo percorso una cancellazione
automatica per età o un dead-letter: può ripresentarsi in drain. Non è la
coda dei giocatori in attesa di gara. Non è una prova che in produzione
esistano realmente voci pendenti o che tutte le voci siano trattate a ogni giro.

**Verificato dai test precedenti:** G7.06/G7.07 chiamano direttamente
`core.bridge.finish`, quindi caratterizzano DB e scadenza, non attraversano
HTTP/outbox e non misurano il conteggio dei file pendenti. F02.09 in 4A
verifica retry dopo risposta persa, non il caso F01 oltre 24 ore.

**NON VERIFICATO:** arresto reale del processo tra i due commit, catena F01
end-to-end fino a file outbox persistente dopo 24 ore, frequenza di warning
live, numero di voci reali, impatto quantitativo su CPU o sul backlog, dati
Altare e riconciliazioni effettive. Non dichiarare una perdita di rating o
duplicazione non dimostrata. Nessuna lettura di database reali.

**Condizione di rivalutazione:** il proprietario deve decidere se correggere
F01 **prima di aprire le gare classificate al pubblico, e comunque prima di
qualunque rilascio che le abiliti**. La presente documentazione non autorizza
la correzione, una modifica ai TTL, la rimozione dell'outbox o un deploy.

## F03 — Carriera: i progressi del telefono non arrivavano online

**CORRETTO in RC7 (23/12/2026), su richiesta del proprietario.** Vedi [CARRIERA-ONLINE-R1](CARRIERA-ONLINE-R1.md).

- **Rettifica.** La scheda scritta con RC6 indicava una causa sbagliata: descriveva il motore locale della Carriera versione 1, provato
  chiamandolo a mano. Il gioco non lo usa più.
- **Causa vera.** L'interfaccia inviava al server solo le gare della versione 1. La Carriera di oggi è la versione 2: nessuna gara è mai
  partita, con o senza account. Online restavano quindi le quattro vetture iniziali.
- **Correzione.** Il telefono registra i comandi e il server rigioca la gara con gli stessi file del sito. Avversari, guida e telecamera
  della Carriera non cambiano.
- **Resta fuori.** Le medaglie vinte prima di RC7 non hanno una registrazione: valgono sul telefono e vanno rivinte per averle online.
- **Attenzione.** Se una versione futura cambia la simulazione, le gare ancora in attesa sui telefoni vengono respinte: vedi la regola nella
  scheda.

## Altri limiti e decisioni

| Origine | Problema/limite | Stato |
|---|---|---|
| 2B-1 / 4A | F02, serializer ranked ometteva completed | CORRETTO in 4A; 207/207 PASS storico, nessun backfill incluso |
| 4A | Rollback a vecchio outbox può consumare payload nuovo senza accredito R45; conflitto formato legacy/nuovo | DA DECIDERE prima del rilascio: drain, inventario, backup e riconciliazione; nessun dato reale toccato |
| CLEAN08 / CLEAN12 | Probabilità fallback UI non necessariamente uguali a quelle server autorevole | RINVIATO; nessuna modifica alle probabilità |
| CLEAN07A / CLEAN12 | Frammenti ordinati non equivalgono a moduli semantici indipendenti; client storico conservato | RINVIATO, nessuna eliminazione senza prova di non utilizzo |
| CLEAN09 / CLEAN12 | Traduzioni e CSS non certificati visivamente su device reali | DA VERIFICARE |
| 1-BIS | A/B, 6 run: nessuna regressione dimostrata nel campione; 1 gara e 8 in coda | VERIFICATO in lab, non equivalenza statistica, non ping WAN o capacità multiroom |
| 1-BIS | Report network: scenari PASS ma tabella metriche separate N/D | DA VERIFICARE nei raw artifact se disponibili |
| 3B | 70 ms variabile: stall e hold al cap; nessun candidato ottimizzato | CARATTERIZZATO, RINVIATO; nessuna modifica alla netcode policy |
| 3B | Rebase/clock sintetici non misurano FPS/GPU, predizione browser, camera o contatti visivi | NON VERIFICATO su browser/device reali |
| CLEAN12 / 2A | Carriera certificata, replay, migrazione e flag cloud opt-in | CHIUSO per la Carriera in RC7 (F03). La prova a tempo certificabile resta dietro il suo flag |
| RC7 | Codice della Carriera versione 1 e delle licenze, client e server | NON USATO dal gioco; conservato, da togliere in una pulizia dedicata |
| RC7 | In inglese, spagnolo, francese, tedesco e portoghese alcune scritte della Carriera restano in italiano ("3 giri", "Monomarca", "Richiede N medaglie") | GIÀ PRESENTE prima di RC7, non corretto |
| RC8 | **Giro perso:** chi riparte (caduta, taglio) a meno di circa 260 pixel dal traguardo lo attraversa durante la protezione di 1,1 s e il giro non viene contato. `08a-race-progress-logic.js`, `clearLane` | GIÀ PRESENTE da sempre, in ogni modalità. Corretto solo nella vista 3D (`TTRRegole3D.ripartita`). Nel resto cambierebbe le regole con cui si convalidano le gare di Carriera: DA DECIDERE, con avviso ai giocatori |
| RC8 | Al via due auto affiancate che puntano allo stesso centro strada possono restare appoggiate per oltre dieci secondi a 70–110 px/s invece di 300. Visto con un pilota automatico che punta il centro esatto; con linee più naturali 2 partenze su 48, da 2 a 5 secondi. Uguale in RC7 | GIÀ PRESENTE, non corretto: è la fisica dei contatti, condivisa con Carriera e online |
| RC8 | Il server dà pagina, codice e JSON con `no-cache` ma senza `ETag`: a ogni visita il telefono riscarica 2,4 MB di codice anche se non è cambiato | CORRETTO in RC10: `ETag` calcolato sul contenuto, risposta 304, testo compresso. `tests/static-files.test.cjs` |
| RC9 | Box di Biliardo: la biglia 7 sta in mezzo alla strada, dopo la buca d'oro all'andata. Chi ci spinge contro resta fermo circa cinque secondi, poi il gioco lo rimette in pista (`stuck`) | In 3D CORRETTO in RC10: dopo 0,2 s l'auto gira da sola verso il lato libero. In 2D resta com'era |
| RC8 | Ogni cambio di circuito in 3D lasciava in memoria il palco di prima, con la sua tela a schermo intero; ogni gara lasciava otto forme | CORRETTO in RC10 (`chiudi` e `sgombera` in `palco3d/motore/palco.js`). Il test dal vivo conta contesti e forme |
| RC10 | Dove c'è il pulsante a schermo intero (computer, Android) ogni ritorno al menu lasciava in memoria il menu di prima: 420 nodi a volta | GIÀ PRESENTE da sempre, CORRETTO in RC10: un solo ascoltatore di `fullscreenchange`. Lo controlla il test dal vivo |
| RC10 | Il menu tiene pronte in memoria le immagini leggere di tutte e 20 le auto del Garage: 11 MB da scaricare e circa 74 MB di memoria | GIÀ PRESENTE. Sparisce se il Garage passa al 3D dal vivo: DA DECIDERE |
| RC10 | Con uno schermo di 568 × 320 le barre delle statistiche nel Garage si schiacciano | GIÀ PRESENTE prima di RC10, non corretto |
| RC11 | Desk Drift ha due mappe: la S3.1 nelle gare veloci in 3D, quella di prima in 2D, Carriera, eliminazione, coppe, prova a tempo e online. Tempi e record delle due non si confrontano | VOLUTO: cambiare le altre tocca record e gare di Carriera da convalidare. Da RC12 la S3.1 c'è anche online in 3D. Finisce quando passano al 3D |
| RC11 | Desk Drift: la CPU cade nel vuoto. Il suo pilota segue il centro della strada e nella calca del primo giro qualcuno viene spinto giù | In 3D ridotto in RC11: passa in fila, da zero a due cadute per gara in tutto il campo. In 2D, Carriera e online resta com'era: cambiarlo tocca le gare di Carriera ancora da convalidare |
| RC11 | Il codice del 3D si scarica tutto insieme: ogni circuito nuovo aggiunge 14–30 KB compressi al primo caricamento | ACCETTATO per ora. Dal quarto o quinto circuito conviene un file per circuito: DA DECIDERE |
| RC12 | Online in 3D si corre solo se tutti i telefoni in sala possono: basta una pagina vecchia rimasta aperta e la gara è in 2D | VOLUTO: due mappe e due regole nella stessa gara non sono possibili. Dopo un aggiornamento chiudere e riaprire il gioco |
| RC12 | Desk Drift online ha due mappe: S3.1 in 3D, quella di prima in 2D, nelle classificate, negli eventi e nell'eliminazione | VOLUTO, come fuori rete. Finisce quando tutte le modalità passano al 3D |
| RC12 | Sale private e partita veloce partono solo con due piloti veri pronti: chi ha un telefono solo non può provare l'online | GIÀ PRESENTE da sempre. Per le prove c'è `TTR_SOLO_PRIVATE=1`, spenta di serie: solo sale private, contro la CPU. Se lasciarla accesa: DA DECIDERE |
| RC12 | Colazione Turbo online: niente coltello, niente rampa del pane e oggetti fermi solo disegnati. La pagina nasce su quel circuito e il server lo credeva già pronto | CORRETTO in RC13 (`preparedCircuitId` azzerato alla partenza), con un test che corre la gara intera |
| RC13 | **Curva della tazza a colazione:** dopo una botta forte il gioco sospende per 0,9 s il controllo della curva. Chi in quel tempo la percorre tutta a gas pieno risulta averla tagliata e riparte indietro (`cup-cut`) | In 3D CORRETTO in RC13. In 2D e in Carriera resta: cambierebbe le gare da convalidare |
| RC13 | Biliardo online: quando si esce dalla buca azzurra la propria auto resta indietro per un attimo e recupera 45–52 pixel tutti insieme. Visto negli storici del proprietario | NON CORRETTO: è il passaggio fra posizione del server e previsione del telefono. Da affrontare con la rete, non da sola |
| RC13 | iPhone, online: 23–61 fotogrammi singoli da 36–44 ms per gara (16–33 fuori rete), su Android nessuno. Non si vedono come scatti | CAUSA NON TROVATA |
| RC13 | Un telefono il cui Wi-Fi smette di ascoltare per un terzo di secondo ogni secondo e mezzo gioca male anche a server perfetto: 350 ms non si nascondono | NON È DEL GIOCO. Un rimedio parziale sono i comandi con l'ora esatta (fase 2 della rete): solo su richiesta |
| 2A / 4A | Presenza, stato e dati della produzione Altare; FIX18 riferito dal proprietario | NON VERIFICATO dal revisore |
| 4A / 4B | Gara classificata reale, test iOS/Android con questa build | NON VERIFICATO |
| 4B | Dettagli documentali di FASE 3A non recuperati; fase indicata completata dal proprietario | NON VERIFICATO indipendentemente |

Per dettagli: [CLEAN12](CLEAN12.md), [FASE1C](FASE1C.md),
[FASE2B1](FASE2B1.md), [FASE3B](FASE3B.md), [FASE4A](FASE4A.md),
[MANUAL-TESTS](MANUAL-TESTS.md). Nessun limite qui elencato è un'autorizzazione
ad aprire una nuova fase.
