# R34 QA — Punti Scambio per piazzamento

Base: R32 sterzo online, commit `491a2e3f95e62ae2b9cef328233fc69a91d2c8b6`. Separato dal candidato R33 multi-stanza e dal ramo Claude R31 Market, per evitare regressioni e conflitti. Nessuna modifica a piste, fisica, rete in gara, asset, schema DB o prezzi.

| Posizione effettiva | PS |
|---|---:|
| 1 | 25 |
| 2 | 18 |
| 3 | 15 |
| 4 | 12 |
| 5 | 10 |
| 6 | 8 |
| 7 | 6 |
| 8 | 4 |

Le gare classificate online (Gara Veloce ed Eliminazione) accreditano PS solo alla conclusione valida del pilota reale, nel medesimo regolamento SQLite autorevole e atomico già usato per le ricompense. Nessun accredito per abbandoni, guida sostitutiva CPU, risultati incompleti, richieste client, modalità offline o stanze private non classificate. Nessun bonus retroattivo. La posizione è quella effettiva di gara, inclusi eventuali avversari CPU; non si riclassificano i soli umani. I PS non sostituiscono rating RP, punti della classifica settimanale o obiettivi delle casse. Il saldo viene letto dal server. La schermata dei risultati online mostra l'accredito confermato, il negozio spiega la scala e i doppioni.

Prezzi 100/250/500 PS, doppioni 25/40/80/150 PS, probabilità, 26 cosmetici e ricompense giornaliere/settimanali invariate. Nessun acquisto diretto di singoli oggetti. Eventi per casse di stagioni precedenti non implementati.

## Collaudo

Node 22.24.0, database e HTTP locali isolati:
- `verify-r34-season-points.cjs`: 3 test (8 piazzamenti, host autentico, incompleti/abbandoni/CPU assistita, ripetizioni, saldo persistente, uso dei PS, verifica del messaggio all'utente).
- `verify-rewards-s1.cjs`, `verify-rewards-ui.cjs`, `verify-gateway.cjs`: 15 test, prezzi/probabilità, missioni, acquisti e UI invariati.
- `verify-r32-sterzo-online.cjs`: 5 test, inclusi tutti i 1005 riferimenti storici con hash invariati.

Totale 23/23 test mirati. Nessun test eseguito su Altare o dispositivi reali; non modificare produzione prima del collaudo congiunto.
