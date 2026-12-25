# Rilascio CLEAN RC13 su Altare (versione di prova): CPU nuova, correzioni dagli storici, icona nuova

Stato: **pronto, non pubblicato**. Lo pubblica il proprietario cambiando il ramo su Altare; Claude non ha accesso ad Altare.
Contiene tutto da RC3 a RC12: chi ha ancora una versione precedente può passare direttamente a RC13.

- **Ramo sorgente:** `ttr-online-cpu-rc13`, sopra `ttr-online-3d-rc12`. CI GitHub: vedi il numero nella scheda del progetto.
- **Ramo per Altare:** `deploy-r45-clean-rc13`, genitore `deploy-r45-clean-rc12`. Uguale a `build/runtime`.
- Cambia il motore delle gare online in 3D. Account, dati, database, classifiche, ricompense, protocollo e variabili restano uguali.

## Da dove viene

Prove del proprietario e di altre due persone con RC12, fra il 24 e il 25 dicembre 2026: cinque storici, 17 gare online in 3D.

## Che cosa dicono gli storici

- **Server e linea a posto:** nessuna disconnessione, nessun aggiornamento saltato, processore di Altare fra 45 e 93 millesimi al secondo per gara, mai
  frenato. Per due telefoni su tre il ritardo è quasi sempre sotto i 55 millesimi.
- **Il terzo, sulla stessa rete Wi-Fi,** smette di ascoltarla per un terzo di secondo, ogni secondo e mezzo, come un orologio. Da 80 a 127 buchi per gara,
  zero sul telefono accanto nella stessa gara. Non è il gioco, né la linea, né il server: è la radio di quel telefono.
  Da provare, in ordine: una gara in 4G o 5G con il Wi-Fi spento; Bluetooth spento; ricerca di reti Wi-Fi e dispositivi spenta nella geolocalizzazione; la rete
  a 5 GHz.

## Cosa cambia rispetto a RC12

1. **CPU.** Ha un pilota nuovo in tutte le gare in 3D, online e fuori rete: taglia le curve a gas pieno come chi gioca, frena solo se uscirebbe, aggira
   macchie, palle e auto, va a prendere i bonus. Vale per i tre livelli.
2. **Colazione online: il coltello lancia di nuovo.** Il server correva su una tavola senza coltello e senza rampa del pane; ora c'è tutto, e la CPU usa la
   scorciatoia anche online.
3. **D-pad che segue il dito.** Si appoggia il pollice dove si vuole e, se va lontano, il D-pad gli va dietro. Il D-pad fermo si sceglie in PREFERENZE.
4. **Vetture uguali, colori diversi in gara**, gli stessi della classifica. Anche per le vetture nere, grigie e bianche, che prima cambiavano solo i vetri.
5. **Box di Biliardo:** al secondo giro due dadi cadono sul tavolo, rimbalzano fra le auto e restano in strada finché qualcuno non li prende.
6. **Colazione:** meno mandorle, quattro in strada e sei che cadono (erano sette e undici).
7. **Desk Drift:** i tasti della tastiera non si accendono più con il conto alla rovescia.
8. **Telecamera** un po' più lontana: distanza 26, era 22.
9. **Spettatore online:** la striscia dice il nome di chi si sta guardando, poi la vettura.
10. **Menu online:** il numero di vetture scelto resta acceso.
11. **Ripartenze ingiuste a Colazione**, trovate provando la CPU e valide per tutti: chi prendeva una botta nella curva della tazza, o veniva spinto largo appena
    sceso dal pane, ripartiva molto più indietro.
12. **Icona nuova** (R15) per la schermata Home e le schede del browser.

### Tempi della CPU, otto auto, il primo che arriva / media

| | Difficile, RC12 | Difficile, RC13 | Media, RC12 | Media, RC13 | Facile, RC12 | Facile, RC13 |
|---|---|---|---|---|---|---|
| Colazione Turbo | 55,8 / 59,2 | 52,4 / 55,8 | 59,7 / 63,7 | 55,5 / 58,9 | 60,5 / 66,4 | 60,9 / 63,6 |
| Box di Biliardo | 65,9 / 71,7 | 66,1 / 70,1 | 79,6 / 87,2 | 69,6 / 75,0 | 83,6 / 89,2 | 74,8 / 80,3 |
| Desk Drift | 106,2 / 111,1 | 98,4 / 102,7 | 138,4 / 144,5 | 107,2 / 111,7 | 144,9 / 150,6 | 113,8 / 119,7 |

I migliori tempi delle persone negli storici: 50,5 a Colazione, 63,5 sul biliardo, 102,2 sulla scrivania. A Difficile per vincere serve una gara pulita.

## Pubblicazione

1. Fermare l'app su Altare.
2. Copiare la cartella dei dati (non va su GitHub né a Claude).
3. Cambiare il ramo in `deploy-r45-clean-rc13` e avviare. Le variabili d'ambiente restano quelle di oggi.
4. Chiudere e riaprire il gioco **su tutti i telefoni**: nel menu, in basso a destra, deve comparire `R45 · RC13`.
5. Per tornare indietro: `deploy-r45-clean-rc12`. I dati vanno bene per entrambi.

**L'icona.** Chi ha già il gioco nella schermata Home tiene la vecchia finché non lo aggiunge di nuovo. Non serve rimuoverlo: togliere l'app dalla Home può
cancellare i dati salvati sul telefono.

## Non fatto

- Nessuna prova su iPhone e Android veri con RC13: D-pad, CPU e colori vanno sentiti e guardati dal vivo.
- All'uscita dalla buca, online, la propria auto recupera 45–52 pixel tutti insieme: vedi `KNOWN-ISSUES.md`.
- Il quarto circuito in 3D, Bagno Sprint, arriva con la versione dopo.
- Il limite di una gara online alla volta non è cambiato. I numeri di Altare permettono di portarlo a due: lo decide il proprietario.
