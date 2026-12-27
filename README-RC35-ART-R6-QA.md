# Tiny Track Rivals · RC35 / ART R6 — candidato locale

Base GitHub: `79bbda8fd839e0ec5345eb5e341eb274ef1db330` (`dot-rc35-r19-fixes-qa`).

## Ambito
- Conferma proporzioni R3 approvate: Mini Behemoth 140×144, Pugno R 95×83,
  Fiamma X 102×105, Campanella 150×95, Cava Max 136×134.
  Solo Behemoth è giocabile; i 16 candidati restano non disponibili, non precaricati.
- Dettaglio grafico dei pneumatici: nuove mesh native selettive per le ruote, da
  GLB approvati R2; mantenuti corpo, contorni B condivisi, footprint, anchor e
  palette, scopo puramente visivo. La resa in gara usa la stessa camera a 50°.
- Precaricamento progressivo: locandina del modello selezionato prioritaria in
  schermata d'avvio; dopo la transizione, breve attesa limitata a 2,5 s solo se
  critica; audio attivato dal gesto come prima. Una sola rotazione a bassa
  risoluzione in RAM all'avvio, immagini del pack corrente in garage. I dati
  opzionali vengono scaricati in cache, con sospensione durante la gara e
  rispetto della preferenza di precaricamento e del risparmio dati. Anticipazione
  di una sola scena 3D selezionata dove il service worker è attivo.
- Manifest offline ricostruito e verificato; le cache della versione precedente
  vengono invalidate tramite identificatore di build (non si ricarica ogni pista
  automaticamente). I replay certificati RC33 e RC34 mantengono gli hash storici.
- Nessuna modifica server, protocollo, fisica, statistiche o dati account;
  nessun cambiamento a circuiti/mode/missioni da questo candidato. Nessun deploy.

## Collaudo
Test Node, manifest, replay e WebSocket locali riportati nel resoconto QA.
La prova visiva delle ruote è una renderizzazione delle mesh, non un test FPS
sullo smartphone. Il browser headless non è disponibile nell'ambiente attuale:
la prova end-to-end con rendering, RAM e FPS su iPhone/Android rimane necessaria.
Il miglioramento non è una riduzione dimostrata della latenza RTT del server.

Riscontro del candidato 27/12: 29/29 test combinati e verifica uniforme contorni passati, incluse 140 varianti
colore, cache, regressione storica RC33/RC34 e ready barrier WebSocket 2D/3D.
Atlanti bassi attivi: 73.728.000 byte RGBA decodificati per 20 modelli (70,31 MiB),
3.686.400 per uno (3,52 MiB), stima teorica della sola risorsa immagine e non della
RAM totale del browser. Modelli nativi: 2.098.568 -> 4.028.698 byte (+1.930.130),
63.420 -> 175.087 triangoli per l'intero parco; il costo della gara dipende dalla
composizione della griglia, e include ulteriori passaggi grafici. Le ruote a dettaglio pieno sono più vicine al GLB originale; la variante R5 più leggera resta conservata per confronto. In gara usare la stessa estrusione normalizzata 0,00175 su tutte le vetture e tutti i 12 circuiti; non equivale a pixel fissi in ogni viewport. Il test iPhone deve ancora validare il costo reale.
