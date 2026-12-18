# FASE 4B — Barriere di qualità, versione unica e documenti

**PASS misurato su GitHub Actions — candidato da approvare, non un rilascio.**

Base immutabile: `d6c3b59637a94b863bd09364a31a8bc3b67f7933` (`ttr-clean-fase4a-f02`).
Destinazione: `ttr-clean-fase4b`. Node 22.16.0. Nessun deploy, merge o Altare.
Il report descrive l'esito delle verifiche; la creazione del ramo avviene soltanto dopo i gate.

## File toccati

- `.github/workflows/clean-ci.yml`
- `README.md`
- `config/line-length-baseline.json`
- `docs/ARCHITECTURE.md`
- `docs/DEVELOPMENT.md`
- `docs/FASE4B.md`
- `docs/KNOWN-ISSUES.md`
- `docs/VERSION.md`
- `package.json`
- `scripts/check-line-length.cjs`
- `tests/verify-browser19.py`

Quattro punti di integrazione del controllo righe: script, baseline, package.json e workflow CI.
Il solo test modificato è `tests/verify-browser19.py`. I controlli ereditati restano
obbligatori. `ci/clean-ci.yml` resta il template storico.
I quattro clock test già esistenti sono ora richiamati anche dalla CI effettiva.

## Prima / dopo — esecuzioni effettive

| Gruppo | Prima | Dopo |
|---|---:|---:|
| unitari | 47/47 | 47/47 |
| cloud | 45/45 | 45/45 |
| race | 105/105 | 105/105 |
| gateway | 1/1 | 1/1 |
| online R45 | 3/3 | 3/3 |
| golden | 2/2 | 2/2 |
| clock | 4/4 | 4/4 |
| Totale npm | 203/203 | 203/203 |
| Totale con clock | 207/207 | 207/207 |
| Browser automatizzato | 190 | 190 |
| Carriera automatizzata | 8 | 8 |

Nessun fail, skip, TODO o cancel nelle suite Node. Build --baseline prima/dopo.
I test F02 usano il vero runtime 3B precedente alla correzione (F02_BASELINE_RUNTIME),
non soltanto il fallback wire. G7.06/G7.07 continuano a caratterizzare F01, invariato.
La barriera line-length è un gate separato non contato come test TAP.

## FIX2 — prova online in due momenti della stessa gara

Entrambe le esecuzioni usano lo stesso test FIX2. La copia temporanea 4A
riceve soltanto il test e il ramo 4A resta intatto. Per ogni build si esegue
una gara con un client Chromium e sette avversari registrati sul gateway locale.
I rivali sterzano a sinistra alla partenza, il giocatore prosegue dritto.
Il primo controllo richiede otto partecipanti attivi. Il secondo richiede ancora
otto partecipanti, avanzamento di snapshot, fotogrammi e ACK, distanza visiva
minima di 180 unità e tutte le otto condizioni originali contemporaneamente,
compresa la predizione locale realmente attiva. Limite complessivo di 60 secondi.

| Build | Posizione griglia da 0 | Connessi | Snapshot | Fotogrammi | ACK | Distanza visiva finale |
|---|---:|---:|---:|---:|---:|---:|
| 4A | 3 | 8 → 8 | 65 → 92 | 14 → 93 | 54 → 77 | 306.1 |
| 4B | 6 | 8 → 8 | 65 → 98 | 14 → 111 | 54 → 83 | 281.7 |

Controlli browser ereditati per build 188. Due controlli aggiuntivi.
Il file `monomodel-gate-trace.json` registra le due osservazioni e i campioni.
La distanza proviene dalle posizioni visualizzate. Il segnale di predizione
proviene dal client originale. Riconnessione, colori e prove carriera restano attivi.

## Parità runtime

- 2110 file, 317.748.673 byte in entrambe le build.
- 2110/2110 percorsi, modalità, dimensioni, SHA-256 e byte effettivi identici.
- src/, assets/ e config/runtime-map.json invariati.
- In tests/ cambia soltanto verify-browser19.py. La sonda race-gate-probe.js è invariata.
- Nessuna modifica applicativa, nessun aggiornamento golden; F01 e F02 intatti.

## Baseline righe > 160

| Voce | Conteggio |
|---|---:|
| File src/ registrati | 624 |
| File di testo | 596 |
| File binari (lunghezza N/A) | 28 |
| File con almeno una riga lunga | 513 |
| Righe oltre 160 totali | 8237 |

Acquisita dal checkout esatto della 4A, con src/ invariato, confrontata con tutti i path Git.
Caratteri Unicode (code point), CRLF/LF/CR, tab = un carattere; riga di 160 ammessa.
Tutti i file di testo, inclusi frammenti, JSON, CSS, SVG e file senza estensione, sono inclusi.
I binari già presenti hanno SHA-256 e longLines=null; nuovi binari in src/ o cambi di tipo
sono bloccati per evitare l'elusione della barriera. File nuovo di testo: zero righe lunghe.
La baseline non viene riscritta in check; --capture rifiuta sovrascrittura.
Il self-test in cartella temporanea ha verificato 160/161, aumento, nuovo file, CRLF,
Unicode, riduzione e rifiuto di binari nuovi. Non modifica src/ del progetto.

## F01: evidenze e limiti

G7.06/G7.07 passano prima e dopo. Il probe separato sull'outbox reale con host
sintetico rifiutante conferma che un file resta pendente dopo finish e due drain,
e viene rimosso dopo risposta riuscita. Non simula il DB o il TTL di F01; non è
una prova end-to-end del caso oltre 24 ore. Vedi KNOWN-ISSUES.md.

## Da decidere

- Approvazione del diff e di FASE 4B, prima di qualsiasi altra fase.
- F01: NON CORRETTO, rinviato su raccomandazione del revisore (Claude). Decisione
  del proprietario prima di apertura pubblica delle classificate e comunque
  prima di qualsiasi release che le abiliti.
- F02: rollout/rollback, pendenti legacy e compensazioni solo su approvazione.
- Versioni: eventuale futura unificazione dei soli identificativi cosmetici
  separata da protocollo, ruleset, replay e cache; oggi nessuna modifica runtime.
- FASE 3A: recuperare documento di evidenza specifico; sequenza riportata dal proprietario.
- Altare FIX18 non confermato dal revisore; nessuna prova con questa versione su
  dispositivi reali o gara classificata reale. Nessuna autorizzazione al deploy.
- Eventuali riduzioni della baseline righe sono cambi separati e revisionati;
  non aumentare la baseline per aggirare un fallimento.

Log TAP, inventari runtime, risultati linea, probe, browser e patch conservati
nell'artifact del workflow. STOP FASE 4B: attendere approvazione del proprietario.
