# Mini Behemoth · S13.1

Tiny Track Rivals · N° 20 · Speciali · BIGFOOT n. 1 su base Ford F-250

**Terrei verde e viola come livrea principale.** Dall’alto le cinque punte viola rendono visibile il muso anche davanti al parabrezza scuro. La versione Oro usa fiamme nere e antracite con un bordo blu notte, così il disegno rimane ben distinto dalla vernice. A 64 px si riconosce soprattutto il contrasto fra cofano e fiamme. Le punte sottili sui fianchi si apprezzano meglio in garage.

## Come guardare le modifiche

Apri la [tavola con la vista di gara](confronti/TTR-S13.1-Fiamme.jpg), la [raccolta delle nove livree](confronti/TTR-S13.1-Livree.jpg) oppure il [video a 360° di otto secondi](confronti/TTR-S13.1-Garage-360.mp4). La [scheda delle proporzioni](confronti/Proporzioni.jpg) affianca Scatto GT R2, la S13 originale e le due finiture della S13.1 alla stessa scala per ogni vista.

Per ruotare il modellino, estrai lo ZIP per intero e apri il [garage interattivo](Mini-Behemoth-S13.1.html) in un browser con supporto JavaScript e WebP. La pagina usa solo risorse locali. In **Confronto** puoi alternare tre versioni mantenendo l’inquadratura. In **Garage 360°** e **Gara** puoi cambiare colore e trascinare per scegliere la direzione. La scheda **Livree** mostra ogni combinazione a 40°.

## Cosa ho conservato

Il GLB della S13 rimane in [sorgenti/base](sorgenti/base/mini_behemoth_s13.glb). Le fiamme usano la [maschera R4](sorgenti/base/mask.png) e i suoi [colori](sorgenti/base/palette.json). Ho adattato la posizione delle punte ai passaruota della S13 e interrotto il filetto inferiore in corrispondenza della modanatura. I disegni sono stampati sul cofano e sulle due fiancate, compresi i lati del cassone. Tetto, vetri, fari e pneumatici restano liberi.

La lunghezza è 4,1762 unità, la larghezza 3,1803 e l’altezza 2,8020. Il diametro delle quattro ruote corrisponde al 38,4% della lunghezza e l’altezza al 67,1%. Il passo misura 2,5221 unità. Geometria, indici dei triangoli, nodi, perni e ingombro della S13 sono invariati. La variante separata ha codice mini_behemoth_s131. Nell’[indice di studio](indice-39.json) cambia solo la voce 20, che conserva anche il rimando alla S13.

## Modelli e immagini di gioco

- Il [modello GLB](modellini/mini_behemoth_s131/mini_behemoth_s131.glb) comprende otto livree da gara e la skin Oro tramite KHR_materials_variants. Si apre in verde e viola. Se il programma non ha un selettore di livrea, apri uno dei nove GLB nella [cartella livree](modellini/mini_behemoth_s131/livree/).
- La [scena Blender](modellini/mini_behemoth_s131/mini_behemoth_s131.blend) contiene nove texture incorporate. Nel GLB il muso punta verso +X e l’alto verso +Y. In Blender il muso punta verso +X e l’alto verso +Z. Le ruote hanno quattro perni separati.
- Il [manifesto](modellini/mini_behemoth_s131/manifest.json) associa le livree alle miniature trasparenti da 128 px, ai 32 fotogrammi di gara a 70° e ai 192 del garage a 22°. Le celle di gara misurano 128 × 128 px, quelle del garage 80 × 60 px. I due atlanti HD di verde e oro sono separati in garage-hd, con celle da 192 × 144 px. Per contenere lo spazio occupato, le altre sette rotazioni HD si possono rigenerare con lo script incluso.

## Verifiche

- Blender 4.3.2 ha riaperto il GLB principale, i nove GLB singoli e la scena modificabile. Il veicolo ha 45 parti collegate e 67.415 triangoli. Ciascuna delle quattro ruote poggia a terra ed è collegata al proprio ponte.
- Le 2.400 pose fornite hanno lo stesso canale di trasparenza delle rispettive pose della S13. Il margine minimo è di 9 px in gara, 5 px in garage e 13 px in HD. La posa 0 di gara punta in alto e la 24 verso destra.
- La cartella verifiche contiene i controlli dei modelli, delle immagini, della rotazione e del garage interattivo. La prova locale con i moduli grafici R2 ha letto tutte le 416 pose della versione verde, senza variazioni di scala. Rimane da verificare la resa in pista sul dispositivo. Il catalogo attivo, la fisica, la progressione e le collisioni del gioco restano invariati.

## Riproduzione delle esportazioni

Dalla radice estratta, il comando `sha256sum -c SHA256SUMS.txt` controlla l’integrità. I sorgenti della carrozzeria sono in sorgenti/geometria-s13. In quella cartella `python3 genera.py` ricostruisce il GLB originale. Il file sorgenti/fiamme.py applica la livrea al GLB conservato in sorgenti/base.

- `bash ricrea.sh` ricostruisce i modelli, la scena e gli atlanti in sorgenti/uscita.
- `bash ricrea-hd.sh` genera tutte le nove rotazioni HD nella cartella HD a partire dal GLB fornito.
- `bash ricrea.sh --tutto` aggiunge i test locali, i dettagli, le due tavole e il video. Gli elaborati visivi rigenerati finiscono in impaginazione.
- `node sorgenti/prova-garage.cjs` controlla il visualizzatore fornito usando Node e Canvas.

Per la ricostruzione ho usato Linux, Bash, C++17, Python 3.12 con NumPy, Pillow e SciPy, Blender 4.3.2, Node.js 24 con @napi-rs/canvas e sharp, FFmpeg e FFprobe. Per rifare le tavole, TTR_FONTS indica la directory dei font Barlow Condensed, Manrope e Space Grotesk. Le sottocartelle sono specificate in impaginazione/art.cjs.
