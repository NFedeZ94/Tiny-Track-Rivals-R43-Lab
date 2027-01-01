# R52 – modelli approvati S10 / S10.1 / S10.3

Base unica: `claude-rc35-r51-bagno` (`230fd76a3866a16a67447c6674437486bb4690fc`). Nuovi asset attivi: Titan 4X S10.3 (104×95), Metro Cab S10 (110×94), Campanella S10.1 (150×106). Furgosole S10 (103×92) archiviato come revisione preferita nel catalogo futuro, non selezionabile e non precaricato. I pacchetti originali sono conservati come sorgenti esatti; le geometrie native sono ridotte conservativamente con sagome confrontate in 24 viste, senza decimare le ruote; il contorno blu notte B, la maschera delle 8 livree ordinarie + oro, le dimensioni X/Z e gli ID esistenti sono preservati. La capote di Titan e l'insegna di Metro Cab restano del loro colore originale. Atlanti HD: Titan e Metro Cab 2304², Campanella 3072². Fallback, risultato, miniatura, poster e cache rigenerati dagli stessi sorgenti. Gli originali rimangono nel catalogo, i dati di prova storici sono immutati.

Non vengono modificati le piste di Claude, il motore, i collisori, le statistiche, le missioni, il roster, gli sblocchi, i record o il protocollo. Nessuna nuova variabile Altare. Versione impostazioni: `R45-RC35-POST-COLLAUDO-R52-MODELLINI-QA`. Versioni della scena pubblica/privata restano `r51-bagno-v1`.

## Verifiche locali della ricostruzione dopo reset dell'ambiente

- 66/66 test del pacchetto recuperato (asset e palette, scene, regole, carriera e prova a tempo Bagno), 3/3 test R52 aggiuntivi su Node 22.22.0; 2.504 hash di prove storiche verificati; 7 sorgenti R51 archiviati esattamente dal genitore, nessun manifesto delle prove modificato.
- 80.640 controlli di inquadratura del garage: 22 modelli, margine minimo 3,30 px. 54 render WebGL a 50°, tutte le nove livree, maschera alpha invariata, ruote e outline presenti.
- Native: Titan 52.322 triangoli, IoU minima 99,715%; Metro Cab 31.261, 99,733%; Campanella 44.547, 99,946%. Manifesto offline 1.032 asset (165.464.390 byte). Provenienza e hash nel catalogo.
- Bagno online: 4 test dinamici riusciti, incluse due connessioni WebSocket reali, apertura della scorciatoia al secondo giro, rientro e rifiuto client obsoleto; quinto test statico riuscito dopo allineamento della chiave cache del renderer sui due client.
- Il collaudo grafico è stato svolto in Chromium software locale; non sostituisce un collaudo su iPhone/Android o su Altare. La ricostruzione non ha lo stesso hash del candidato temporaneo precedente al reset; solo il commit effettivamente pubblicato è autorevole.
