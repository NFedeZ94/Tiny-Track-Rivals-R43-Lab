# D-pad progressivo R2 e configurazione competitiva online

> **R3, da RC13 (25/12/2026): il D-pad segue il dito.** Suggerito da chi ha provato RC12: «quando tu lo clicchi ti segue il movimento del dito, non
> rimane fisso».
>
> - Il pollice si appoggia dove vuole nella parte sinistra dello schermo e il D-pad gli va sotto: in quel punto lo sterzo è dritto. Prima chi non lo prendeva
>   al centro partiva già sterzando.
> - Se il pollice va oltre lo sterzo pieno, il D-pad lo segue. Per tornare indietro basta invertire: non c'è più il tratto a vuoto fuori dal pad.
> - Quanto conta ogni millimetro resta uguale: chi è preciso va più forte. Sollevando il dito il D-pad torna al suo posto.
> - In PREFERENZE → Sterzo touch si può scegliere anche "D-pad fermo", come prima. Le frecce restano solo per le gare offline.
> - La nota della prima gara compare di nuovo, una volta, a chi aggiorna: la guida è cambiata.
> - `touch-steering.js`: `area`, `land`, `follow`. Prove: 11 test, e tocchi veri nel browser (appoggio ovunque = dritto, 120 px = tutto girato e pad trascinato,
>   ritorno di 38 px = un ottavo). La misura "un centro che insegue il pollice non aiuta", più sotto, riguardava un pilota simulato che prende sempre il
>   centro: le persone no. **Da sentire su telefoni veri.**

Stato: **pronto per RC6**. Base: `ttr-musiche-rc5` (`0e270a8`). Sostituisce la parte "Frecce di base" di `COMANDI-TOUCH-R1.md`.

Decisione del proprietario (23/12/2026): «Io lo renderei di default e darei come opzione le frecce direzionali per chi non riesce, ma se vuoi competere online devi imparare ad usare il d-pad. Come in EA FC la configurazione competitiva».

## Cosa cambia per il giocatore

- **Il D-pad è il comando di serie ed è progressivo:** più il pollice si sposta, più l'auto sterza. Fermo al centro va dritta; a un quarto della larghezza del pad (33 px al 100%, circa 5 mm) lo sterzo è tutto girato.
- **Le frecce restano una scelta per le gare offline**, in PREFERENZE → Sterzo touch → "Frecce · solo offline".
- **Online si corre solo con il D-pad**, in ogni sala: veloce, classificata, privata, evento, eliminazione. Chi usa le frecce offline le ritrova uscendo.
  - Il menu Online ha la voce "SOLO D-PAD", che spiega la regola. Chi usa le frecce la vede una volta prima del menu e può provare il D-pad nella scuola guida senza perdere la sua scelta.
  - La sala mostra "SOLO D-PAD" accanto al titolo.
- **Da computer resta la tastiera.** Il server non può distinguere i comandi: la regola vale nel client ufficiale.
- **Scuola guida:** con il D-pad, le lezioni Comandi e Traiettoria parlano del pollice.
- **"Dimensioni comandi" regola anche la corsa del pollice:** pad piccolo più rapido, pad grande più fine.
- **Alla prima gara** una nota accanto al pad dice come funziona e dove sono le frecce (7 secondi, una volta sola).

## Scelta salvata

- Chiave `ttr_touch_controls_v1`, per dispositivo, come prima. Le frecce contano solo se scelte da questa versione (`v:2`).
- Chi aveva scelto le frecce in RC1–RC5 lo aveva fatto contro il vecchio D-pad a scatti: al primo avvio di RC6 **tutti partono dal D-pad**, e chi vuole le frecce le sceglie di nuovo.
- Tornando a RC5 la chiave resta leggibile.

## Come funziona

- **Regole in un solo file:** `src/shared/core/main+r22d/touch-steering.js`, usato da entrambi i client e provato direttamente dai test.
  - Otto gradini per lato, 4 px di riposo al centro, isteresi di circa 2 px: un pollice che trema non fa tremare lo sterzo. Un ottavo passa esatto sulla rete.
- **Un solo valore di sterzo:** `controls.steer`. Tasti, frecce e gamepad valgono sempre ±1.
- **Online:** il server accetta già ogni valore fra −1 e +1, quindi non cambia. Le piccole correzioni partono al massimo 25 volte al secondo (il server chiude oltre 120 messaggi); inversioni, sterzo pieno, rilascio e freno partono subito.
- **Gare certificate** (licenze, prova a tempo certificabile): le prove accettano solo −1, 0, +1 e questo **non è cambiato**. Il motore locale trasforma lo sterzo parziale in impulsi pieni con la stessa media, 60 al secondo, e la prova registra gli impulsi davvero applicati: il server rigioca la stessa gara con le sue regole.
  - In `r45-license-engine-worker.js` cambia solo la coda locale. Il motore davanti alla coda è identico byte per byte (SHA-256 nel test).
  - Ruleset, formato delle prove, verificatori e server: invariati. Le prove in sospeso restano valide.
  - Una prova può contenere 18.000 righe: dopo 15.000 lo sterzo torna a tutto o niente. Una gara di 55 secondi ne usa circa 1.200.
- **Report diagnostici:** `touchControls` dice il comando davvero usato; `steering` dice quanti secondi a sterzo pieno, parziale e dritto, e quante inversioni.

## Misure con piloti simulati

Motore di gara vero, prova a tempo, Scatto GT, sei circuiti, 720 gare. Indicative: non sostituiscono il pollice.

- **Pilota bravo:** con il progressivo 2,1% più veloce che con le frecce, e quasi nessun respawn (0,03 per gara contro 0,50).
- **Pilota inesperto:** circa 3% più lento che con le frecce.
- **Corsa del pollice:** fra 32 e 42 px i tempi sono uguali; con 20–26 px peggiorano.
- **Pollice che scivola di 8 px:** costa circa lo 0,5%. Un centro che insegue il pollice non aiuta: il centro resta fisso.

## Test

- `tests/touch-steering.test.cjs` (7): proporzione, tremolio, dimensioni, scelta salvata, regola online, comandi nei due client, messaggi al server.
- `tests/server/race/verify-dpad-proof.cjs` (4), dentro il runtime assemblato: record guidato con il D-pad e certificato dal server al millesimo; prova di una gara con avversari; frecce identiche a prima; impulsi.
- `tests/verify-browser19.py`: 6 controlli nuovi. In una gara online vera con otto partecipanti un dito a metà corsa arriva al server come mezzo sterzo, anche con le frecce scelte offline.

## Limiti

- Nessuna prova su iPhone o Android reali.
- La Carriera non arrivava online, con qualunque comando: corretto in RC7, vedi `CARRIERA-ONLINE-R1.md`. Le prove di Carriera ora registrano lo sterzo in ottavi, senza trasformarlo in impulsi.
- Da decidere quando si apriranno i record online: oggi una prova a tempo certificabile si può fare anche con le frecce.

## Tornare indietro

Rimettere il ramo di RC5. Nessuna modifica ai dati salvati, al server o al protocollo.
