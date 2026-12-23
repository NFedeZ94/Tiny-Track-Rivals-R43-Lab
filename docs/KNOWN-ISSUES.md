# KNOWN ISSUES — stato alla FASE 4B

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

## F03 — Carriera con account: il server respinge le prove

**NON CORRETTO, trovato il 23/12/2026 preparando RC6. DA DECIDERE dal proprietario.**

- **Cosa succede.** Con un account, la Carriera gira nel motore locale `r45-license-engine-worker.js`. A fine gara il server rigioca i comandi con il proprio motore (`src/server/race/engine`). Nelle gare con avversari i due motori non danno la stessa gara: la prova risulta `unfinished` e viene respinta.
- **Effetto per il giocatore.** Medaglie e vetture restano solo sul telefono. Online il server ammette solo le vetture certificate, quindi restano le quattro iniziali. Vale anche per le licenze online.
- **Causa.** Il motore locale contiene versioni più vecchie di 9 moduli su 38 (`01-core`, `06-game-legacy`, `07c`, `07d`, `07e`, `09d`, `16b`, `27b`, `30b`): la CPU guida in modo diverso già al primo decimo di secondo.
- **Da quando.** Prima di RC1: i file coinvolti sono identici dalla FASE 4A. Non dipende dal comando usato né dal D-pad.
- **Prove.** Stessi comandi ai due motori: prova a tempo in solitaria identica su 12 circuiti su 12; Carriera diversa su 12 su 12. Percorso completo in Chromium con gateway locale e account sintetico, su RC5 con le frecce: gara vinta, prova inviata, verdetto `rejected`.
- **Correzione proposta.** Rigenerare il motore locale dai moduli del server con uno script, e aggiungere un test che li confronti a ogni build. Le prove in sospeso oggi vengono comunque respinte: non c'è nulla da perdere. Gli avversari della Carriera diventano gli stessi delle gare online.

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
| CLEAN12 / 2A | Carriera certificata, replay, migrazione e flag cloud opt-in | DA VERIFICARE prima di abilitazione/rilascio, nessuna migrazione automatica |
| 2A / 4A | Presenza, stato e dati della produzione Altare; FIX18 riferito dal proprietario | NON VERIFICATO dal revisore |
| 4A / 4B | Gara classificata reale, test iOS/Android con questa build | NON VERIFICATO |
| 4B | Dettagli documentali di FASE 3A non recuperati; fase indicata completata dal proprietario | NON VERIFICATO indipendentemente |

Per dettagli: [CLEAN12](CLEAN12.md), [FASE1C](FASE1C.md),
[FASE2B1](FASE2B1.md), [FASE3B](FASE3B.md), [FASE4A](FASE4A.md),
[MANUAL-TESTS](MANUAL-TESTS.md). Nessun limite qui elencato è un'autorizzazione
ad aprire una nuova fase.
