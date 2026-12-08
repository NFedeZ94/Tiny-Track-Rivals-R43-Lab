# Tiny Track Rivals — R22C.1, revisione regressioni

Stato: candidato locale, non pubblicare. Nessuna modifica a GitHub, Altare, endpoint di produzione, modelli approvati o roster attivo. Node.js v22.16.0.

## Esiti effettivi
- R22C precedente: 63/74 test storici superati, 11 falliti; 29/29 test mirati.
- R22C.1: 74/74 test storici riallineati e rieseguiti integralmente in sequenza (exit 0, nessun fail/cancel/skip); 29/29 mirati; 3/3 nuovi test specifici. Le suite si sovrappongono parzialmente: non sommare come numero di test unici.
- Il primo tentativo concorrente delle suite si è bloccato dopo il test di sovraccarico ed è stato interrotto per timeout. Il test a quattro peer è passato isolatamente; la nuova esecuzione integrale seriale è passata. Non dimostrata la causa del blocco precedente; il comando npm test ora impiega --test-concurrency=1, non esclude test e mantiene gli stessi file.
- Dry-run applicatore client su index del pacchetto base + legacy R21A; sintassi JS OK, uguaglianza byte per byte per director ambiente, grid, wire e codec. Non equivale alla ricostruzione dell'intero client R21A né a collaudo grafico browser.

## Tutti gli 11 fallimenti e trattamento
| Test precedente | Diagnosi | Trattamento |
|---|---|---|
| FIX22 wrapper | Vecchia frenata CPU; il wrapper R21A sopprime la frenata avanti. | Test di controllo reale aggiornato: CPU non usa retromarcia salvo recupero, umani solo a bassa velocità; verifica offline e online, nessun cambio fisica. |
| Colazione Turbo | Director enhanced escluso online. | Abilitazione opt-in candidata e invio stato zolletta indipendente (su). Verifica attivazione, geometria e stato remoto. |
| Desk Drift | Director enhanced escluso online; vecchie aspettative di penna/matita, mentre R21A usa carta e inchiostro. | Abilitazione opt-in; catalogo atteso R21A e verifica eventi/replica. |
| Garage Grid | Director enhanced escluso online; oil-spill sostituito da grease-spill. | Abilitazione opt-in; verifica pneumatico, molla e grasso. |
| Zolletta e carta | Vecchio test pretendeva collisione solida dalla zolletta già sciolta (ora rallentamento); paper solid resta valido. | Test separa residuo rallentante (stessa fisica per umani e CPU, nessun teletrasporto) e separazione per carta. |
| Molla Garage | Definizione mancante nel vecchio director online. | Abilitazione tramite director enhanced; test originale di rimbalzo visuale e angolo conservato. |
| Parapetto Giardino | Fixture a t=.28 fuori dal parapetto effettivo, che comincia a .30. | Test usa posizione reale all'inizio e centro del parapetto, conserva verifica quantitativa dell'impatto. |
| Irrigatori Giardino | Elapsed arrotondato a 3 decimali sulla rete, fonte di differenza numerica fra zone host e remote. | Trasmissione clock a precisione completa, confronto esatto invariato. |
| Health e limiti | Identità vecchia R16C.4 e 6 piste. | Attesi R22C.1 e 12 piste; default una gara e controlli limiti invariati. |
| WebSocket due peer | Asserzione iniziale bloccava il test alla vecchia release. | Identità aggiornata; join, permessi, barrier, input, snapshot e disconnect verificati integralmente. |
| Prova a tempo | Test cercava matita mentre R21A usa carta. | Verifica sequenza carta/inchiostro, durata inchiostro, pneumatici e posizione; modalità trial invariata. |

## Modifiche codice
- TTRR22Config.environmentV2 abilita gli eventi moderni solo nel candidato compatibile, non sul client pubblicato. Stesso file 19-environment-events.js su client/server. Fisica contatto pneumatici moderna anche online; nessuna modifica a fisica base delle vetture, geometria o roster.
- Stato zolletta separato, tempi esatti, riproduzione su snapshot binario/delta e rimozione verificati. Il costo in byte del clock a precisione piena non è stato misurato su rete reale.
- Identità candidata R22C.1/engine, endpoint vuoto e cache revisionata. Il server R16C4 c6ebe15 già operativo resta separato.
- Tre ulteriori test: flag e trial invariati, zolletta su delta binario, collisione pneumatico offline/online. Le versioni originali dei file di test modificati sono conservate in audit/; diff completo incluso.

## Gate prima della pubblicazione
1. Ricostruzione integrale R21A e verifica del candidato su branch separato con workflow incluso. Il workflow non pubblica su Pages né su Altare.
2. Rimangono non certificati gli eventi dinamici specifici Sofa/Season e la replica degli eventi Market, la resa grafica di rampe/collisioni/respawn, e la compatibilità end-to-end con Safari e Android. 12 circuiti simulati localmente, non equivalgono a 12 gare online grafiche certificate.
3. L'RTT di 30 ms su Amsterdam è un obiettivo, non ancora misurato. 10 stanze e 80 connessioni in lobby sono verificate localmente, non 10 simulazioni contemporanee reali su Altare. Limite attuale una gara attiva.
4. Solo dopo verifica di staging decidere R22D; non sostituire il workflow pubblico, non puntare il client di produzione, non cambiare branch Altare.
