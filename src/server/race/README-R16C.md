# TTR R16C.4 — Garden Online Lab

Node.js 22, nessuna dipendenza npm esterna. `npm test` e `npm start`. Server autorevole, 6 circuiti, 10 sale, 8 piloti, 40 in coda, 120 connessioni; una gara attiva per default, fino a 10 configurabili dopo collaudo. Fisica 60 Hz, snapshot 20 Hz. Giardino Mini GP + eventi avanzati FIX22 gestiti dal server. Client R16C.4 obbligatorio. `/health` e `/test`; WebSocket `/ws-r16`. Variabili NODE_ENV=production, TTR_ALLOWED_ORIGINS (origini HTTPS effettive separate da virgola), TTR_MAX_ACTIVE_RACES=1, TTR_COMPACT_SNAPSHOTS=1, PORT assegnato dall’host. Non usare wildcard. Test sintetici locali non dimostrano prestazioni reali del piano gratuito.

Distribuzione: carica lo ZIP intatto e il workflow server in un repository di laboratorio. Il workflow verifica l’hash, estrae, testa e genera il ramo deploy-r16c4 con i sorgenti estratti. Collega l’hosting gratuito al ramo deploy-r16c4. Il ramo main resta archivio.

FIX22: condivide con il client i checkpoint Giardino e la guida CPU sul ponte. CPU online del Giardino con strategia Difficile, altri circuiti invariati; nessuna modifica alle statistiche dei veicoli. Eliminazione/telecamera sono funzioni offline del client, non modalità di questo server.

## R16D.1 — experimental lossless binary network codec
Engine, protocol identity and release compatibility are unchanged; `/health.networkRevision` identifies this revision. Legacy clients receive JSON or `delta-v1`. Clients advertising `snapshot_binary_v1` can request `snapshot_mode: binary-v1` before joining or resuming; server uses WebSocket binary frames only if smaller than the corresponding JSON frame. Binary values reproduce the existing rounded JSON state exactly. Commands and matchmaking remain JSON. Keyframes, resynchronisation and reconnection remain supported.

Deploy only on a test service, with `TTR_MAX_ACTIVE_RACES=1` initially. Ten simultaneous races remain a target, not a certified capacity. Market Rush is not in this server engine; it remains offline in the client. No change to physics, track modules or car statistics. The client patch is intended only for lab-online, over Market FIX4A.

Local Node 22 tests: `npm test`. Compare transport at identical track and load:
```
node load-r16c.cjs --rooms 3 --players 8 --seconds 10 --track giardino-mini-gp --binary 0 --report json.json
node load-r16c.cjs --rooms 3 --players 8 --seconds 10 --track giardino-mini-gp --binary 1 --report binary.json
node load-r16c.cjs --rooms 10 --players 8 --queue 40 --seconds 30 --track mixed --binary 1 --report full.json
```
These tests use local synthetic clients and do not demonstrate Internet latency, mobile frame rate or real full-race behaviour. Do not run remote load tests on a third-party host without permission. `--queue 40` requires ten rooms. Do not raise the public server cap until actual host load is measured.
