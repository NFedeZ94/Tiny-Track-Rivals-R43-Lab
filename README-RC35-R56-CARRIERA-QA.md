# R56 – carriera a tre missioni
Base: dot-rc35-r55-interfaccia-qa, f593c4e874af5c92a02e78b97ce160a172c6ccaa. Nessun aggiornamento alla fisica, alla rete, al roster, ai circuiti o alle risorse grafiche. Nessun reset.
## Missioni
12 piste × 3 medaglie stabili: Vittoria, Sfida, Maestria. Si seleziona un evento; si può ripetere una missione completata ma si ottiene al massimo la medaglia selezionata. Sfida aperta dopo Vittoria, Maestria dopo Sfida. Le soglie 9/21/30 e il duello a 5 punti restano. Normali gare: Sfida = podio senza respawn; Maestria = vittoria senza respawn né scorciatoie fallite. Eliminazione: Sfida = almeno due punti e una manche pulita vinta; Maestria = tre manche vinte senza respawn né scorciatoie fallite nelle manche vinte.
| Pista | Sfida | Maestria |
|---|---|---|
| Colazione | normale, pickup ogni giro | ponte terzo giro, 3 pickup |
| Biliardo | manche pulita vinta senza urti biglie | 3 manche pulite vinte senza urti biglie |
| Desk | normale senza urti ostacoli scrivania | righello terzo giro senza urti |
| Bagno | normale senza turbo | ponte schiuma vasca terzo giro |
| Garage | manche pulita vinta con pickup | 3 manche pulite vinte, 2 pickup |
| Giardino | ponte ninfee dopo apertura | entrambe scorciatoie terzo giro |
| Market | normale, pickup ogni giro, almeno 2 usi (scudo incluso) | nastro terzo giro senza turbo |
| Sofà | manche pulita vinta con pickup | 3 manche pulite vinte, 2 pickup |
| Playroom | normale, pickup in due giri | castello terzo giro, 3 pickup |
| Lavanderia | normale senza turbo | asse da stiro terzo giro |
| Terrazza | manche pulita vinta con pickup | 3 manche pulite vinte, 3 pickup |
| Laboratorio | entrambe scorciatoie nello stesso giro dopo apertura | entrambe terzo giro |
## Premi
Rookie: Colazione Vittoria Metro Cab, Desk Vittoria Brezza RS, Biliardo Sfida Titan 4X, Bagno Maestria Campanella.
Pro: Garage Vittoria Lampo ZX, Giardino Sfida Martello PX, Sofà Sfida Interceptor, Market Maestria Retro Sprint.
Master: Playroom Sfida Enduro SP, Lavanderia Maestria Volt GX, Terrazza Maestria Hot Flash, Laboratorio Maestria Cava Max.
Tempesta 9, Apex 21, Mini Behemoth 30, Neon duello. Quattro iniziali invariati.
## Compatibilità dati
Il modulo condiviso r56-career-progression.js aggiunge il contratto esplicito missionOrder=56 e r56Medals (medaglie guadagnate con il nuovo contratto). Salvataggi anteriori conservano tutti i progressi e i premi precedentemente ottenuti; le medaglie già ottenute rendono validi anche i rispettivi premi nell'ordine nuovo. Nuove vittorie non assegnano il premio R55. Backup schema v2/3 accetta e conserva i nuovi campi. I vecchi replay rimangono sulla regola storica: protezione delle gare già giocate anche offline durante la beta, da chiudere al reset finale. Non si può distinguere con certezza una vecchia gara locale non ancora inviata da una gara fatta con un client obsoleto; il contratto storico non è un vincolo R56. Il cliente R56 allega missione e revisione al ticket e conserva entrambe in IndexedDB; il server verifica prerequisiti e replay, idempotenza e missione associata al digest. Il motore R51 resta esattamente lo stesso.
## Interfaccia e controllo
Tre schede selezionabili nella pagina del circuito, titolo attivo giallo, stato lucchetto/medaglia, premio pertinente e feedback di completamento. Layout R55, 6 lingue. La modalità Laboratorio online incorporata mantiene il netcode precedente, solo etichetta release aggiornata.
Verifiche locali, nessun accesso a database di produzione. Non è stato eseguito il collaudo hardware fisico iPhone/Android né una prova di durata della carriera con persone reali. La lunghezza effettiva si misurerà con la beta, non si traduce automaticamente in un numero garantito di ore.

## Esiti del collaudo
39/39 test Node 22 nei nove file di verifica, più 1/1 gateway con WebSocket reale e SQLite isolato. 36 missioni positive, 24 negative e prerequisiti; 1000 salvataggi storici; 2640 confronti di risultati storici; 2504 hash di replay esatti. Due gare Bagno complete (90,50 s e 91,40 s, entrambe vinte) e verificate dal worker HTTP/SQLite, una medaglia per gara, riavvio tra invio e certificazione, missione successiva non anticipabile. Tre proof legacy rigiocate dopo riavvio. Tutti i 12 circuiti con motore R51 e livelli 4/6/8 CPU avviati e controllati, contatori di risultato effettivi nei test con fixture, non 36 gare realmente guidate. Chromium: 24 combinazioni viewport/lingua, 12 schermate circuito, avvio selezione reale, outbox IndexedDB con una sola medaglia, nessuna eccezione; 10 schermate risultati/podio di regressione. Su schermi orizzontali molto piccoli è disponibile scorrimento verticale dell'elenco obiettivi; pulsante avvio resta fisso. Offline manifest 1043 file verificati.
