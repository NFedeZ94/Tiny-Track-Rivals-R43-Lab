# RC27 — apertura dinamica Carriera
La richiesta successiva sostituisce la precedente conservazione dell'apertura immediata nella Carriera 3D corrente. Il nuovo contratto certificabile è palco-r4-gate-v2; renderer e geometria restano palco-r4. Il vecchio scene selector palco-r4, nonché il motore 2D/fallback, mantengono le regole originali. Nel nuovo evento rimosso soltanto il bypass apriCarriera: ora i circuiti chiamano le stesse animazioni, timer e condizioni di apertura delle altre modalità 3D.

- Colazione: primo al secondo giro, fase .45–.9, attesa 1.5s, pane e cartone. Challenge: un attraversamento completo e >=2 power-up. Mastery: attraversamento nell'ultimo giro, >=3 power-up, zero turbo; invariati podio/vittoria/no respawn/nessun fallimento.
- Desk: primo al secondo giro, fase .195–.9, attesa .95s, animazione righello. Challenge: un attraversamento completo, zero urti materiali. Mastery: attraversamento nell'ultimo giro, zero urti materiali/contatti dinamici; invariati podio/vittoria/no respawn/nessun fallimento.
- Box: primo al secondo giro, attesa 1.5s, biglia e canale. L'Eliminazione può concludere round prima del secondo giro, quindi non impone un passaggio A–C. Challenge: almeno un punto, zero respawn/urti biglie eventi. Mastery: vittoria 3 punti, >=2 power-up nel match, zero respawn/fallimenti/urti biglie eventi. Le situazioni vecchie conservano i requisiti A–C.
- Nuove descrizioni in tutte le sei lingue, UI seleziona la scena 3D secondo impostazione. Stampato il nuovo scene ID nei record; progressione e medaglie esistenti non vengono cancellate o migrate.

## Verifiche Node22
- 6/6 test criteri, descrizioni, medaglie e fixture accettate/rifiutate. Gli scenari storici mantengono vecchie soglie; la nuova scena riconosce attraversamento nel terzo giro, respinge mastery se manca, e distingue il record di Biliardo legacy da quello dinamico.
- 2/2 test reali: gate storico aperto subito, nuovo chiuso al primo giro, animazione alle soglie ordinarie con ritardo esatto per tutti e tre; vere gare input-only seed123 completate nella nuova scena.
- Colazione 1° posto, shortcut [0,1,1], 5 pickup, zero turbo/respawn/fallimenti: soddisfa tutte e tre le medaglie. Apertura a 26.9667 s.
- Desk 4° posto, shortcut [0,1,1], 6 pickup, zero urti materiali/respawn/fallimenti, 2 contatti dinamici: passaggi realmente raggiungibili, non prova una vittoria/mastery. Apertura a 43.8 s.
- Box 7 round, 4° posto, 3 pickup, zero respawn, 1 contatto biglia evento: soglia pickup realmente raggiunta, non prova la vittoria/mastery. Apertura a 25.5167 s mentre il leader aveva già completato il primo giro.
- Il test esegue anche la verifica integrale della traccia e applicazione cloud in presenza dell'allowlist del nuovo contratto (dall'altra modifica integrata); in questo checkout isolato non ancora disponibile. Nessun test telefono reale.
