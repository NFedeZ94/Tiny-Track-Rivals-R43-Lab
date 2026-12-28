# R45 RC35 — R22 post-collaudo (candidato privato)
Base: R21, Garage Grid V2.2 + Giardino Mini GP V2.1. Nessuna modifica alle geometrie del tracciato, agli asset binari, ai workflow o ai progressi salvati.

- 20 vetture del roster in prestito esclusivamente nelle stanze private QA registrate con la release: `TTR_R22_PRIVATE_ALL_CARS=0` disabilita il prestito. Proprietà, medaglie e riserve di catalogo invariate.
- Regole nuove versionate: `r22-polish-v1` per online privato; soltanto 7 circuiti interessati da regole fisiche nuove adottano `palco-r22-low-curbs-v1` in Carriera/Prova a tempo. Storici/manifest precedenti immutati, nuovi tempi locali separati.
- Ripristino telaio carriola/tubo Giardino, terminali tubo Terrazza, cestello Market, fasce biglie, olio sincronizzato visibile, luce carrozzerie coerente con scena, puntatore menta.
- Cordoli fissi bassi attraversabili con salto delimitato, senza spostare oggetti; sgancio da ostacoli rigidi mirato ai casi riprodotti in Lavanderia/Playroom. Correzione bacca del Giardino che restava bloccata dalla zona di esclusione della scorciatoia. Vasi e ostacoli grandi rimangono solidi.
- Correzione visuale salti/discesa Garage, Giardino, Lavanderia e asciugamano Bagno; nessuna variazione al percorso o all'altezza fisica del salto.
- Classifica/podio robusti a movimento ridotto, tap residuo, sospensione temporanea e canvas; statistiche Collezione per auto bloccate/sbloccate; audio apertura di tutte le scorciatoie; icona social R15.
- Rete: report R21 conferma simulazione 60 Hz circa e 30 snapshot/s, nessun timeout/disconnessione, 59.45–60 FPS. Picchi di arrivo snapshot Market/Terrazza fino a 288/274 ms. Aggiunta diagnostica avvio/rete e identità CPU, senza modifiche speculative a interpolazione o frequenze. Il collaudo su iPhone/Android rimane necessario.
- La pubblicazione di produzione e l'aggiornamento di main/Altare non sono parte di questa branch di verifica.
