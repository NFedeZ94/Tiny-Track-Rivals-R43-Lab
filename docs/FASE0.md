# FASE 0 — rete di sicurezza

Stato: **DA_DECIDERE**. Nessun deploy, merge o modifica Altare.

Base CLEAN12: `7438428bfd721f6758fb4eb54a3f3cad65df1c15`. Test R45 copiato senza modifiche da `Ordinato` (`bae9856ac4844fda36a87b2b0330d0f53ef7e994`). Golden generato con Node 22.16.0 sul runtime FIX19 intatto, verificato con i tre hash forniti.

Gli originali mappati in `src/`, `assets/` e `config/runtime-map.json` restano intatti. Le copie di test adattate in `tests/server/` sono sovrapposte esclusivamente a una copia temporanea del runtime, mantenendo i percorsi relativi originali. `npm test` esegue sempre sia i test unitari CLEAN sia tutta la suite server. I test originali non adattati sono eseguiti senza copie aggiuntive. Il golden non viene mai aggiornato da `npm test`.

## Risultati misurati

| Suite | Prima | Dopo |
|---|---:|---:|
| CLEAN unitari | 47/47 | 47/47 |
| race-default | 61/74 | 73/74 |
| race-extra | 30/31 | 31/31 |
| race-all | 91/105 | 104/105 |
| gateway | 0/1 | 0/1 |
| online-r45 | 3/3 | 3/3 |
| golden | 2/2 | 2/2 |

Riferimento comunicato: race 61/74, gateway 0/1, online R45 3/3. Il perimetro misurato comprende tutti i dieci file storici; non si assume che coincida con i 74 test comunicati. I risultati per file e per la vecchia suite predefinita sono riportati nel JSON.

## Adattamenti autorizzati (uno per uno)

- `tests/server/race/verify.test.cjs`: `send:d=>ws.send(JSON.stringify(d))` → `send:d=>ws.send(JSON.stringify({ruleset:"R45-DRIVING-C6",...d}))`. R45 requires ruleset on every ordinary WebSocket send.
- `tests/server/race/verify-host.cjs`: `assert.equal(h.protocol,'ttr-r16a-2')` → `assert.equal(h.protocol,'ttr-r45-1')`. Current protocol explicitly authorized.
- `tests/server/race/verify-public.cjs`: `send(d){ws.send(JSON.stringify(d));}` → `send(d){ws.send(JSON.stringify({ruleset:"R45-DRIVING-C6",...d}));}`. R45 requires ruleset on every ordinary WebSocket send.
- `tests/server/race/verify-balance.cjs`: `assert.equal(neon.max,267)` → `assert.equal(neon.max,336)`. Neon: 280 × 1.20 under current R45 calibration.
- `tests/server/race/verify-balance.cjs`: `assert.equal(scatto.max,257)` → `assert.equal(scatto.max,308.4)`. Scatto: 257 × 1.20.
- `tests/server/race/verify-balance.cjs`: `assert.equal(neon.acc,219)` → `assert.equal(neon.acc,219*1.08)`. Current acceleration multiplier ×1.08.
- `tests/server/race/verify-balance.cjs`: `assert.equal(scatto.acc,195)` → `assert.equal(scatto.acc,195*1.08)`. Current acceleration multiplier ×1.08.
- `tests/server/race/verify-balance.cjs`: `assert.equal(Math.min(...p.map(x=>x.max)),255)` → `assert.equal(Math.min(...p.map(x=>x.max)),253*1.20)`. Minimum current calibrated base speed 253 (design speed 5) ×1.20; retain range assertion.
- `tests/server/race/verify-fix22.cjs`: `sandbox=vm.createContext({race:r,onlineSession:null,K,DR:D,` → `sandbox=vm.createContext({race:r,get circuitId(){return r.trackId;},onlineSession:null,K,DR:D,`. Mirror current circuitId in sandbox, including existing track changes. No other sandbox stubs added.
- `tests/server/verify-gateway.cjs`: `a.equal(healthResponse.headers.get('x-ttr-gameplay'),'R44-GAMEPLAY-UNIFICATION')` → `a.equal(healthResponse.headers.get('x-ttr-gameplay'),'R45-DRIVING-C6')`. Current gameplay identifier explicitly authorized.
- `tests/server/verify-gateway.cjs`: `a.equal(health.gameplaySync,'R44-GAMEPLAY-UNIFICATION')` → `a.equal(health.gameplaySync,'R45-DRIVING-C6')`. Current gameplaySync explicitly authorized.
- `tests/server/verify-gateway.cjs`: `a.equal(health.protocol,'ttr-r16a-2')` → `a.equal(health.protocol,'ttr-r45-1')`. Current protocol explicitly authorized.

## Da decidere

- {"file": "race/verify-fix22.cjs", "failures": ["R21A wrapper reale: retromarcia solo a bassa velocità, umani e CPU, offline e online"], "runnerError": null, "exitCode": 1, "before": {"total": 9, "passed": 8}, "after": {"total": 9, "passed": 8}, "evidence": "after/race__verify-fix22.cjs.tap"}
- {"file": "verify-gateway.cjs", "failures": ["single-port runtime: race health, isolated cloud, real WebSocket handshake, CORS, private internal routes, persistent profile"], "runnerError": null, "exitCode": 1, "before": {"total": 1, "passed": 0}, "after": {"total": 1, "passed": 0}, "evidence": "after/verify-gateway.cjs.tap"}

I dettagli TAP completi sono negli artifact del workflow. Nessuna correzione automatica al di fuori delle categorie autorizzate. Nessun test rimosso, saltato o marcato TODO per ottenere una spunta verde. Un risultato DA_DECIDERE mantiene il workflow non verde, pur salvando il ramo candidato se il golden è valido.
