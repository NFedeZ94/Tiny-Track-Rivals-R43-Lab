# R55 — Interfaccia e tipografia Tiny Track Rivals
Base: R54 dot-rc35-r54-diagnostica-qa, commit d98e57e425f2e830d85898ddb8bd3da0eb6f0bef. Candidato, non pubblicato.

## Standard tipografico da mantenere su ogni schermata
- Titolo di pagina/finestra: carattere arcade TTR già presente, MAIUSCOLO, corsivo, grassetto.
- Sezioni, categorie, stagione, etichette dei campi, pulsanti: medesimo carattere arcade, MAIUSCOLO, diritto. Spaziatura coerente. Nell'UI di navigazione, il giallo identifica la scelta attiva.
- Nomi propri di auto e oggetti: maiuscole/minuscole originali, corsivo ammesso quando identifica l'oggetto; username/avatar conservati esattamente. Non trasformare contenuti utente.
- Descrizioni, istruzioni, dati, metadati e testo di servizio: carattere di lettura già presente, frase normale, mai tutto maiuscolo; mantenere contrasto e leggibilità.
- Nessun nuovo font, dipendenza, modifica al logo o al contorno. Non variare geometrie, immagini, colori, HUD di gara o dati per uniformare il testo.
- I menu devono usare la finestra di scelta TTR, non il selettore nativo iOS/Android. Conservare tastiera e accessibilità.
- Prima della pubblicazione verificare tutte le lingue, formati orizzontali, troncamenti, titoli, nomi, orientamento e flussi di ritorno. R55 introduce regole condivise per le classi statiche e le applica direttamente a personalizzazioni/ricompense; l’audit delle schermate principali è documentato sotto, con i limiti delle fixture locali.

## Standard grafico condiviso
- Palette TTR già approvata: fondo sfumato viola #352261/#1c1635, pannello #302659/#20182f, riquadri #49396e/#30264f, bordi oro #e4bc62, cornice #ffe04c, testo #fff0b4. Colori delle rarità esistenti invariati. Evidenza gialla #fff27a/#ffb820/#f58a1d con testo scuro.
- Finestre squadrate, cornice 2 px e angoli 2 px; X in alto a destra, ritorno coerente con navigazione esistente. Scelta attiva e azione primaria evidenziate; disabilitate meno luminose ma leggibili.
- Titolo in alto a sinistra, sotto titolo i filtri in una riga, contenuto nel riquadro sottostante. Una categoria per pagina quando possibile; niente spazio inutile e niente duplicazione di etichette.
- Anteprime con proporzioni intatte, non allungate per riempire il riquadro; nomi e informazioni senza sovrapposizioni, controlli raggiungibili. Rispettare aree sicure e orientamento.
- Applicazione progressiva alle schermate esistenti tramite classi e variabili condivise, non font e colori ridefiniti a piacere. Audit per gruppo: menu/garage/collezione; selezione circuito e modalità; carriera/missioni; lobby/online/classifica; risultati/podio/sblocco/casse; impostazioni/tutorial. Correggere anomalie puntuali senza rifare le schermate approvate.

## Modifiche
Stagione / categoria affiancate e allineate a sinistra sotto PERSONALIZZAZIONI; selettori TTR persistenti (stagioni e cinque categorie). Tutte le dieci scie in una pagina (5×2); nessuna paginazione superflua. Le altre categorie mostrano tutti i quattro oggetti, mantenendo identica la posizione e la dimensione della finestra. Cosmetici non posseduti con anteprima totalmente nera, identica alla sagoma veicolo bloccato, senza dettagli o colori, nome e rarità visibili; quelli posseduti conservano l’art originale. eventuali future categorie con più di dieci elementi mantengono la paginazione. Oggetti con nome in corsivo. Cassa originale stessa identica immagine: inquadratura della parte visibile, da circa 43x28 a 103x67 px in viewport 852x393. Nessuna modifica ad asset, economia, rarità, inventario, dati, gameplay, diagnostica o server. Entrambi i client; cache e manifest aggiornati; copie storiche esatte per nuove dipendenze di replay congelate.

## Verifiche
31/31 test Node 22 relativi a ricompense, economia, diagnostica, Bagno Carriera/prova a tempo, revisioni veicoli. 2.504 hash storici invariati.
verify-r55-rewards-browser.py: Chromium locale con richieste intercettate, fixture privata, 24 combinazioni (quattro viewport orizzontali x sei lingue) sulle due schermate e selettore; nessun overflow orizzontale, nessun errore JS, orientamento verticale bloccato come in R54. Test su iPhone/Android fisici non ancora eseguito. Nessun caricamento GitHub o Altare prima della decisione grafica.

## Audit grafico R55 (interfacce effettive)
- Menù principale, selezione circuito delle tre modalità, configurazioni gara veloce/eliminazione, carriera (home, Rookie, evento, missioni), garage, collezione, impostazioni, preferenze, pilota, extra, personalizzazione pilota, tutorial, schermate account online, eventi, account cloud, competizioni e amici: 30 schermate distinte (22 anche a 540×320), includendo collezione/statistiche Carriera, profilo, storico, trofei, record, Grand Prix e opzioni prova a tempo; renderer Chromium locale, nessuna eccezione JS. Verifica dei titoli, pulsanti, etichette e campi; non modifica contenuto utente.
- Corrette incoerenze degli stili: titolo menù/collezione non corsivo; pulsanti e categorie Carriera in corsivo; testi descrittivi Carriera; etichette statistiche Garage, nomi modelli in Garage/Collezione, pulsanti di preferenze, account ed eventi non allineati; nomi modelli nei risultati e categorie della prova a tempo/podio. Palette e struttura approvata preservate, nessun cambio dei dati.
- verify-r55-results-style.py: renderer effettivo con classifiche sintetiche locali (quattro podi e cinque risultati, gara, eliminazione, carriera, online, prova a tempo, a 852×393 e 540×320). Il nome del pilota resta invariato. La fixture usa dati simulati, non una partita dal vivo.
- verify-r42-lobby-beta.cjs / verify-podium-r13.cjs / verify-r23-hd-reward.cjs / verify-r23-cpu-lobby-avatar.cjs: 14/14 test di regressione del renderer lobby, badge, podio/avatar, premio HD; 48 configurazioni lobby senza badge tagliati. Nessun dato esterno inviato.
- Limiti: prove su Chromium in ambiente isolato, nessuna prova hardware reale su iOS/Android; lobby con dati sintetici, non connessione reale; non ogni stato di ogni menu, non gameplay. L’audit grafico è distinto dalle verifiche funzionali.
