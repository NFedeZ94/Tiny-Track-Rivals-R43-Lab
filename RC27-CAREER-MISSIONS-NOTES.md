# RC27 — aggiornamento descrizioni Carriera (primi tre circuiti)
Base RC26 ab927dad20e8deb915174aa1c9431a9943d31534.

Audit della scena e dei contatori nello stesso motore usato dal client e dal verificatore:
- **Colazione Turbo**: "Brick" era poco riconoscibile. Il ponte attuale è pane e cartone di succo, con ingresso/rampa/volo/atterraggio/uscita. `shortcutCompleted` aumenta solo all'uscita riuscita. In Carriera la scorciatoia è già aperta dal primo giro. Challenge: due giri distinti e almeno due power-up; Mastery: tutti e tre, almeno tre power-up, zero utilizzi turbo. Nessun criterio modificato.
- **Box di Biliardo**: il canale dalla buca A alla C esiste ancora, e `boxPasses` aumenta solo all'uscita del transito riuscito. In Carriera attuale l'evento è Eliminazione a tre punti, non una normale gara a tre giri. Challenge: almeno un punto e passaggio concluso senza respawn; Mastery: vittoria a tre punti, almeno un passaggio concluso, zero respawn/scorciatoie fallite/urti con le biglie degli eventi (contatore `environmentBallHits`, non qualunque oggetto statico). Le descrizioni storiche a giri restano nella modalità del vecchio contratto con testo più preciso. Nessuna modifica agli algoritmi.
- **Desk Drift**: già corretta RC14. Challenge: righello in due giri distinti e zero urti con gomme, nastro, temperini (graffette in 2D); Mastery: righello in tutti e tre, zero urti e contatti dinamici, vittoria senza respawn/fallimenti. S3.1 usa `deskObstacleHits`; vecchia 2D `clipHits`; contatore dinamico `environmentContacts`. Manteniamo il riferimento graffette per gli eventuali fallback 2D e la compatibilità storica.

Aggiornate esclusivamente le stringhe dei primi tre eventi, nelle cinque lingue oltre all'italiano, e le copie descrittive legacy client/cloud. I predicati, gli ID delle medaglie, le soglie, le ricompense, la versione dei salvataggi, i formati del record e della prova sono identici.

Collaudi Node 22:
- `verify-career-missions-rc27.cjs`: 5/5 PASS; confronto esatto funzioni/predicati storici in tutte le tre copie, stessi ID e progressione del salvataggio, record coerenti accettati, record inventati e criteri non soddisfatti respinti, 6 lingue.
- `race/verify-trial-3d.cjs`: PASS, 3 prove reali certificate con SQLite/verifica worker e namespace leaderboard/ghost separati: 53.183s Colazione, 75.583s Biliardo, 97.417s Desk.
- `race/verify-desk-career.cjs`: PASS, reale gara Carriera 3D con input-only; 6.589 tick, primo posto a 106.8s, zero respawn, righello in ciascun giro, zero ostacoli fissi; certifica race+challenge, non mastery per 12 contatti dinamici. Il record e la verifica ripetuta restano identici alla linea RC14.
- Nessuna nuova prova Carriera completa di Colazione/Box effettuata, né collaudo telefono reale. Le missioni esistenti non vengono riscritte solo per cambiare nomi o estetica. 
