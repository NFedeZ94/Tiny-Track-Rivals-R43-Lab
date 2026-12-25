# RC21 Colazione Turbo — verifica recuperi, sola diagnostica

Base immutabile RC20 2f8169c7ea8d63f6e5e32bdd92fb3b945b4957df.
Report RC18, quattro gare online da 8 vetture (25 dicembre, 15:48–15:59 UTC), copertura parziale. Nessun dato account nel riepilogo.

| Causa | N. | Riscontro |
|---|---:|---|
| junction-cut | 7 | Proiezione sulla corsia legalmente precedente a 180–222 px, proiezione sulla corsia successiva a 10–102 px, traiettoria effettiva oltre 96 px. Il controllo impedisce il salto della grande curva/ramo. |
| knife-curve-cut | 4 | Il passaggio obbligatorio diretto del coltello non è stato attraversato; l'auto rientra da una traiettoria fuori dalla strada, in anticipo rispetto alla sezione verificata. |
| ponte-3d | 3 | Una mancata (offset laterale −101.6 rispetto alla mezzeria); due cadute dal bordo del cartone (52.0 e 52.6, soglia 52 = semilarghezza 56 − margine 4). Coerenti con le regole attuali; non è accertato un errore geometrico. |
| bordo-3d | 1 | La traccia si allontana oltre 317 px dall'asse del percorso prima del bordo del tavolo. |

Tutti i 15 trasferimenti riguardano slot 0/1; zero in 2–7. La configurazione standard server assegna ai bot il profilo i%7 e mette le scelte dei partecipanti nei loro slot riservati. Con un solo partecipante slot 1 è Tuono; nei quattro report invece è Scatto o Polvere (e gli slot 2–7 sono sempre Polvere, Lampo, Aero, Enduro, Brezza, Scatto). Isolando la griglia server con due partecipanti si riproducono esattamente i profili dei report. Dunque sono slot di partecipanti, non del parco CPU standard; questi report non certificano la presenza/connessione di ciascun partecipante durante ogni singolo evento e non provano difficoltà di guida della CPU.

## Correzione
Per ponte e bordo il report indicava `orange-entry-not-verified` come decisione: era l'ultima decisione del controllo della traiettoria arancione e **non** la causa reale del recupero. In tre cadute dal ponte l'evento reale era già nel log ponte, ma separato dalla voce recupero. Ora, limitatamente a normali gare Colazione 3D:
- `decision.kind` indica la vera causa; per il ponte include `fall` con tipo miss/edge, momento e posizione della caduta, offset, fase e angolo di direzione, semilarghezza del piano e fase di ingresso. La prova è mantenuta anche se il log ponte raggiunge il suo limite (256).
- `driver` indica human/cpu al momento del recupero secondo lo slot attivo del server; offline secondo il giocatore effettivo. Se lo stato della sessione non è disponibile risulta unknown.
- `respawn` indica posizione, fase, giro e checkpoint reali della ripartenza; non solo il punto dove è stata rilevata la caduta.
- `previousRouteDecision` conserva separatamente il contesto storico. I controlli anti-taglio restano identici.
- Nessun traffico continuativo aggiuntivo; il report finale usa lo stesso messaggio e gli stessi blocchi limitati. Nessun nuovo protocollo/versione regole; niente toccato nel motore 2D congelato né nelle prove certificate, Carriera/Coppe, tutorial o time trial.

La divergenza Colazione tra cataloghi eventi server (3 latte) e client (latte + 6 zucchero) non è lo stesso difetto di Desk: i tre indici latte coincidono e il server manda esplicitamente `su:null`; `applyNet` azzera lo zucchero in quel caso. Aggiungere zucchero online sarebbe una modifica al gameplay, non una correzione di questi recuperi. Manteniamo il comportamento attuale.

## Riproduzione e verifica
`node --test verify-colazione-recovery-rc21.cjs` (Node 22): root e embedded, 6 motivi e ruoli, prova con tick del server reale di caduta 3D e successiva ripartenza, confini ponte (51 valido, 53 caduta, 102 mancato atterraggio), contesti storici, confronto con il sorgente RC20 per gare normali/eliminazione: 48 snapshot post-recupero identici (tolti solo i campi diagnostici arricchiti), risultati identici. Nessuna prova telefono fisico, nessuna nuova gara reale. I report non giustificano per ora l'indebolimento delle protezioni anti-taglio né cambi alla collisione o all'IA.
