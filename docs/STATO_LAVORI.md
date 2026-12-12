# Stato lavori (12 dicembre 2026)

Base: ramo `deploy-r45-rc39-ui-upgrade1-fix18`, commit `7c53d5a` (coincide con lo ZIP analizzato).
Lavoro in corso nel ramo `Ordinato`.
Archivio, da non toccare: ramo `deploy-r45-rc39-polish-v1` (più vecchio),
repo `Tiny-Track-Rivals-R16C-Lab-Server` (server vecchio), ZIP storici in `main`.

## Verificato nel codice (confrontato con il PDF di passaggio di consegne)
- 60 Hz, snapshot a 20 Hz, fino a 8 giocatori: coincide.
- `start.cjs` in modalità real play fissa 2 stanze, 1 gara attiva, 8 in coda e si
  rifiuta di partire con valori diversi. Per capacità maggiori serve modificare il codice.
- `start.cjs` richiede `TTR_R45_ISOLATED=1` e `TTR_DATA_DIR`, altrimenti non parte.
- Nel ramo non ci sono file .db, .env o chiavi (controllo rapido, non un audit).
- Le etichette di versione nei file sono incoerenti (`site/version.txt` = R39-RECORDER-QA,
  motore = R22C.1, `package.json` = 0.44.2). La build servita si riconosce dal commit
  nel pannello Altare, non dai file.

## Non eseguito
Avvio del gioco, `npm test`, collaudo su iPhone e Android.

## Prossimi passi
1. Confrontare il commit attivo su Altare con `7c53d5a`.
2. Far girare `npm test` con un workflow sul ramo `Ordinato`.
3. Ridurre i 182 MB di asset ripetuti, un passo alla volta.
4. Misure di rete prima di ottimizzare l'online.
