# RC32-DOT — angolo unificato 50°
Base: f3bb9f14681fb94500d08d182a66905faf20fad9 (RC31). Approvazione del proprietario: 50 gradi definitivi.

Un solo parametro, TTR_NATIVE_RACE_ELEVATION=50, per Colazione Turbo, Box Biliardo, Desk Drift e Garage Grid. Il prototipo separato di Giardino Mini GP adotta lo stesso standard, senza integrare la nuova pista in questa release. Distanza 23, campo visivo 28,300286203955547° e animazione iniziale 2,8 s invariati. In Eliminazione l'ortografica conserva lo stesso rettangolo di giudizio al suolo: l'altezza di proiezione usa sin(50°) in modo coerente. Il vecchio rendering 2.5D e gli archivi certificati non cambiano. Non cambiano fisica, potenziamenti, protocollo, ammissione, progressione, mappe o modelli.

Verifiche Node 22: 704 snapshot identici contro RC31 (12 circuiti 2D e 4 circuiti 3D, gara/eliminazione); 24 combinazioni del test della geometria di Eliminazione a 50°, inclusi i rapporti 932×430, 568×320, 430×932 e 1280×720. Nessuna prova performance su iPhone o carico Altare. Cache aggiornata, 812 file, incremento 141 byte. Il proprietario esegue il deploy manualmente. Rollback: dot-rc31-garage-grid.
