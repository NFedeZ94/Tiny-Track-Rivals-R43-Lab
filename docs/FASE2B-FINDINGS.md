# FASE 2B-1 - Caratterizzazioni del cloud

Base: `09eb26d0ba7ec8cdc5e793adf2e3d542673027aa`.
Candidato: `ttr-clean-fase2b1`.

**Stato: caratterizzazioni F01 e F02 riprodotte dai test G7.06, G7.07 e G10.01, tutti PASS su GitHub Actions.**

Nessun comportamento applicativo corretto.
Nessun dato reale, deploy, merge o Altare.

## F01 - Due commit logici per il settlement ranked

Evidenza: progression.cjs, settleRace e tx;
race-bridge.cjs, finish.

Gravita da valutare: alta per coerenza operativa.
Non implica automaticamente duplicazione del rating
o perdita del risultato gia registrato.

settleRace committa settled, rating, weekly, season,
rivals e, se applicabili, missioni e ricompense.
Solo successivamente bridge.finish aggiorna
host_matches.completed=1.

G7.06 riproduce l'interruzione tramite un trigger
SQLite installato soltanto nel DB temporaneo:

BEFORE UPDATE OF completed ON host_matches
WHEN NEW.completed=1
RAISE(ABORT,'QA interrupted completed').

Il trigger simula il confine fra le due scritture,
non un kill fisico del processo.

Stato atteso dopo l'interruzione:

- settled contiene il match.
- host_matches.completed=0.
- Rating race 1016/984.
- Rating elimination 1000/1000.
- Somma gare weekly 2.
- Somma played season 2.
- Somma played R45 weekly 2 nella fixture trusted.

Dopo rimozione del trigger e riapertura del DB,
il retry entro 24 ore restituisce duplicate:true
e porta completed a 1.

Le righe di rating, progressi, reward, missioni e social
devono restare identiche prima e dopo il retry.

G7.07 verifica che oltre 24 ore il retry sia rifiutato
prima del controllo duplicato, lasciando settled
presente e completed=0.

Il match e inoltre soggetto a pulizia dopo 7 giorni.

G7.08 verifica invece che l'evento non ranked abbia
rollback congiunto di settled, weekly e completed.

Non cambiare TTL, transazioni o settlement in 2B-1.

## F02 - Il payload ranked non trasporta completed

Evidenza: race/durable-finish.cjs, payload;
progression.cjs, settleRace;
r45-rewards.cjs, raceInside.

Il serializer conserva id, rank, abandoned e clean.
Il sistema missioni richiede invece completed===true.

Non si tratta del campo host_matches.completed.

G10.01 completa tre match sintetici usando il
vero serializer Outbox.payload.

Anche se la fixture contiene completed:true,
il serializer elimina il campo.

Atteso:

- weekly legacy avanza, somma gare 6.
- season avanza, somma played 6.
- r45_week_scores resta vuota.
- r45_mission_days resta vuota.
- r45_chests resta vuota.

G10.02 invia direttamente al bridge righe trusted
sintetiche con completed:true, senza outbox.

Dopo 18 gare nello stesso giorno:

- daily 18 e weekly 18.
- Due casse standard, una rara, una elite.
- Cap punti 1000 per il primo classificato.
- Nessuna doppia concessione su retry.

Il secondo test verifica il dominio ricompense,
non dimostra che il race host emetta quel campo.

Non aggiungere completed e non modificare ranking,
serializer, condizioni di ammissione o ricompense.

## Regole

I test di caratterizzazione devono riprodurre
il comportamento corrente, non correggerlo.

Eventuali nuovi difetti vanno documentati con TAP
ed esempio riproducibile, senza modificare src/.

Nessun intervento correttivo autorizzato.
