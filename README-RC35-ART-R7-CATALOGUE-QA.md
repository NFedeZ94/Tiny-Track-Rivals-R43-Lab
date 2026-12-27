# RC35 ART R7 — catalogo interno e collaudo

Base: RC35 ART R6 (ruote a dettaglio pieno, contorno B uniforme, preload progressivo e proporzioni approvate). Tutte le modifiche R6 restano incluse.

## Catalogo disattivato
37 identità nel catalogo principale: 20 giocabili e 17 sorgenti non disponibili, tra cui Furgosole R3 (aggiornamento della stessa identità) e Doppio Rosso R7 (un nuovo ID interno). I GLB approvati sono conservati con digest SHA-256; le fonti vecchie restano archiviate. Niente caricamento automatico, garage, collezione, CPU, incontri, carriera, sblocco o registrazione in rete per questi candidati. Non si aggiungono immagini o atlanti al percorso iniziale.

Sei statistiche di progetto 1–10 (velocità, accelerazione, sterzo, grip, impatto, stabilità) per tutti e 17. I 14 profili terrestri già proposti sono recuperati dal catalogo draft; Doppio Rosso è una nuova proposta, pesante ma meno di Cava Max. Furgosole 5/6/7/7/7/8 massa 1,20; Doppio Rosso 4/5/4/6/10/6 massa 1,55. Massa relativa a Scatto=1 e non kg. Le due unità nautiche hanno esclusivamente valutazioni progettuali, non parametri terrestri né modello fisico acquatico implementato. I valori sono iniziali, da collaudare, non statistiche competitive definitive.

Nessuna modifica in `01-core.js`, engine/ruleset/protocollo, database utenti, 20 profili attivi, missioni, replay o salvataggi certificati. Verifiche locali, nessuna prova con utenti reali o su smartphone.

## Prossimo passo consigliato
1. Misurare sul telefono avvio a cache fredda/calda, memoria e frame time in gara a otto; condurre il test a parità di dispositivo e circuito, anche online. Se il dettaglio pieno delle ruote compromette gli FPS, conservare il candidato R5 alleggerito.
2. Fissare una baseline di guida: tempi/velocità min/max, frenata utile prima delle curve, drift controllato, collisioni, recuperi, scorciatoie. Usare diverse classi e 2/4/8 auto senza bonus di fisica per CPU.
3. Solo dopo, bilanciare singolarmente massa, sterzo, grip, accelerazione e velocità; mantenere separato il prossimo candidato e misurare parità client/server, replay, compatibilità, tempi di gara e missioni. Non sbloccare i nuovi veicoli senza scelta del proprietario.

La schermata menu riporta `R45 · RC35 · ART R7` (online con suffisso ONLINE). L'identità server privata R19 e `TTR_R18_PRIVATE_RELEASE=1` restano quelle di RC35. Test mirati combinati: 32/32, comprendendo cache, 20 roster e 17 schede nascoste, colori, ruote/contorni, WebSocket locale 2D/3D, replay storico. Il browser headless non era disponibile nell'ambiente; niente FPS/RTT reali su telefono.
