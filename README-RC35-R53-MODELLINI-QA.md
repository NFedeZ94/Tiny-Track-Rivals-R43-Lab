# R53 — aggiornamento modellini dopo Bagno R51/R52

Base esatta: `dot-rc35-r52-modellini-qa` / `1f00bb74d3c812a76f105b0a543b18bbbfe05192`.
- Cava Max S12: modello attivo, ingombro 136 × 134, nove livree, silhouette minima 99,916%.
- Doppio Rosso S11: sorgente e atlanti nel catalogo di riserva, non selezionabile, nessun preload.
- Mini Behemoth S13.1: attiva, 140 × 144, mesh completa (67.415 triangoli, 48.147 vertici), silhouette minima 99,9657%. UV originali esportati su 3.997 vertici e nove texture originali dal GLB; rimosso il vecchio proiettore fisso R4 per evitare doppie fiamme. Oro con fiamme nere, contorno B, rotazione HD base e oro, otto palette gara e immagini risultato esatte.
- Conservati ID, masse, statistiche, proporzioni di gameplay, missioni, modalità, mappe, progressione e protocollo. Nessun reset.
- Suite Node 22: 89/89 test verdi (inclusi tutti i 12 circuiti pubblici gara veloce ed eliminazione, ranked, weekly, Bagno carriera/prova a tempo e due peer WebSocket). Verificati 2.504 hash delle fonti storiche; manifesto offline 1.042 asset. 81.984 controlli di inquadratura garage, margine minimo 3,30 px; 27 render WebGL Mini Behemoth (18 a 50°, 9 vista dettaglio 22°), tutti con silhouette invariata per le nove livree, contorno e ancoraggi ruote. Test software Chromium, non dispositivi fisici.
- Asset del nuovo Bagno uguali a R52: pubblico e privato `r51-bagno-v1`; nessuna variazione al server o alle variabili.
- R53 solo ramo di aggiornamento, non deploy né merge.
