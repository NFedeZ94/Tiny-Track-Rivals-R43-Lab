# MUSICHE R2: menu e garage

Richiesta del proprietario del 22/12/2026, con il pacchetto `TTR-Musiche-Menu-Heritage-e-Garage-R2-per-Claude.zip`. **Sostituisce il pacchetto precedente**, allegato per errore e usato in RC4: il tema del menu giusto è *Pocket Pole Position Heritage*, non R20E. I due brani sono **candidati per una prova in gioco**, non ancora approvati per una versione definitiva.

- **Commit di origine:** `a7118c5` (`ttr-musiche-rc4`). **Ramo dedicato:** `ttr-musiche-rc5`.
- **Identificativo:** `R45-RC5`, manifest offline `806aa3976ead1ce286c8`.

## Brani

Tutti in `assets/shared/main+r22d/soundtrack-r20/`. Le registrazioni sono identiche, byte per byte, a quelle consegnate.

| Contesto | Prima (RC4) | Adesso | SHA-256 |
|---|---|---|---|
| Avvio e menu | `M01-Menu-Principale.mp3` (R20E) | `M01-Menu-Pocket-Pole-Heritage.ogg` | `566f16e4…3a465` |
| | | riserva `.mp3` | `8086fda6…65c10` |
| Garage, scelta del veicolo | `G01-Garage-Officina-Luce.mp3` (`a9dbacfe…`) | `G01-Garage-Officina-Luce.ogg` | `8f1ee8d4…2fa` |
| | | riserva `.mp3` | `f7a3dfb0…77ea` |
| Risultati di gara | `M02-TTR-Soft.mp3` | invariato | `7a208c6d…` |

`M01-Menu-Principale.mp3` resta nel gioco per il ritorno rapido, ma non viene più suonato né messo nella copia offline.

## Come funziona

Tutto passa dal gestore audio esistente (`src/shared/audio/main+r22d/05-audio.js`), senza un secondo lettore.

- **Un formato per telefono.** Al primo brano il gioco decodifica un frammento Ogg Opus di 212 byte. Se riesce usa solo gli OGG, altrimenti solo gli MP3: mai entrambi. La risposta del browser a `canPlayType` non basta, perché non riguarda la Web Audio. Safari legge l'Ogg Opus dalla versione 18.4.
- **Dal menu al garage** la musica del menu sfuma durante il caricamento, poi parte Officina Luce. Tornando al menu riparte Heritage. Cambiare auto, gruppo o rotazione non riavvia il brano.
- **Download:** menu 0,82 MB e garage 1,06 MB (in MP3: 1,28 e 1,74). Il garage si scarica dal menu, dopo la musica e le immagini. Mai durante una gara.
- **Rete lenta:** silenzio, poi parte il brano giusto. Nessuna melodia provvisoria. I due brani pesano il triplo del vecchio menu, quindi il limite di attesa passa da 15 a 60 secondi: con 15, su una rete da 300 KB/s Heritage veniva interrotto e partiva la melodia sintetizzata.
- **Precedenza alla gara:** scelto un circuito si ferma il download del garage, se nessuno lo sta aspettando; in griglia si ferma anche quello del menu. Riprendono tornando al menu.
- **File non disponibile:** nel garage suona il brano di prima (M02), nel menu il tema sintetizzato.
- **Ripetizione:** gli OGG non hanno dissolvenza e si ripetono senza vuoti. Per gli MP3, se il browser conserva il vuoto iniziale, il gioco ripete solo la parte utile (53,333 s il menu, 72,453 s il garage).
- **Volume:** nessuna correzione. In cuffia Heritage è circa 3 dB sopra il vecchio menu, sull'altoparlante simulato meno di 1 dB. Officina Luce sta 1,3 dB sotto Heritage in cuffia e circa 5 dB sotto dall'altoparlante, perché ha più bassi.

**Limite noto:** gli MP3 consegnati sfumano negli ultimi 0,3 secondi. Sui telefoni che non leggono l'OGG si sente un breve calo a ogni ripetizione. Come indica il pacchetto, non è stato ritoccato nulla: se dà fastidio serve il master senza dissolvenza da convertire.

## Crediti e licenze

La batteria di Heritage usa MuldjordKit di Lars Muldjord (versione FreePats di Roberto), **CC BY 4.0**: l'attribuzione è obbligatoria. Il basso Finger Bass YR di Andrea Biasior è CC0. I crediti sono in **Impostazioni → Audio**, nelle sei lingue, con i collegamenti; `NOTICE.txt` e la cartella `crediti/` conservano i testi originali.

**Punto aperto, precedente a questo lavoro:** `NOTICE.txt` chiede di confermare le condizioni del SoundFont TimGM6mb usato per i due brani Neon, prima di una distribuzione pubblica.

## Motori degli avversari anche offline

Scelta del proprietario, stesso giorno. Prima si sentivano solo nelle gare online. Ora anche le auto della CPU si sentono quando sono vicine: al massimo tre, entro 340 px. Tacciono in pausa, a fine gara, se cadono o sono eliminate. I suoni di tutta la griglia si scaricano durante il conto alla rovescia.

**Volume ricalibrato, anche online.** Ai livelli di RC3 un'auto affiancata restava coperta dalla musica e dal motore del giocatore. Ora la più vicina si sente chiaramente; seconda e terza fanno da sfondo (`RIVAL_LEVELS`: 0,60 · 0,38 · 0,26). Le tre insieme stanno circa 5 dB sotto il motore del giocatore. Misura per bande critiche, con un'auto a 60 px e la musica di Colazione: prima da −12 a −6 dB rispetto alla soglia di mascheramento, ora da −5 a 0. Fa eccezione il motore muscle (Tuono, Hotflash, Interceptor), che dall'altoparlante del telefono resta debole perché la registrazione ha quasi solo bassi.

## Collaudo eseguito (Chromium)

1. Dodici prove in gioco, ripetute con un browser che legge l'OGG e con uno che lo rifiuta: 12 su 12 in entrambi, un solo formato scaricato.
2. Garage in circa 1,2 s, otto cambi di auto senza riavvii, sei andate e ritorni con un solo tema alla volta (dissolvenza di 90 ms).
3. Gara di Colazione, risultati, ritorno al menu, cursore Musica e background.
4. File in ritardo di 7 s e file mancante. Prima apertura con reti da telefono simulate: la musica arriva circa 1 s dopo il menu a 1 MB/s, 13 s dopo a 300 KB/s, 47 s dopo a 100 KB/s.
5. Gara avviata a metà download: visto dal server, il garage si ferma alla scelta del circuito e il menu in griglia. In gara nessun trasferimento dei due brani. Dopo la gara Heritage arriva regolarmente.
6. Due ripetizioni complete rese e misurate. OGG: seconda ripetizione identica alla prima, nessun vuoto e nessuno scatto. MP3: nessuno scatto, resta il calo descritto sopra.
7. Aggiornamento da RC4 con la copia offline già scaricata: dalla prima apertura suonano i brani nuovi e la vecchia copia viene eliminata. La copia RC5 funziona a server spento (menu, garage, gara). È di 110 MB, contro 107 di RC4, e va riscaricata.
8. Gara online a otto con gateway e server reali: nessun errore.
9. `tests/soundtrack.test.cjs`: 8 prove; le sei sulle musiche falliscono con il codice di RC4.

**Non eseguito:** ascolto su Safari iPhone e Chrome Android, che il pacchetto richiede per almeno due ripetizioni di ogni brano. Va fatto dal proprietario.

## Tornare indietro

- **Tutto:** ramo `deploy-r45-clean-rc2` o `deploy-r45-clean-rc3` su Altare. RC4 ha la musica del menu sbagliata. I dati dei giocatori non sono toccati.
- **Solo il menu:** in `05-audio.js` rimettere `menu:'M01-Menu-Principale'` in `sampledFiles` e `menu:[27.82609375,.0003]` in `themeLoops`, e togliere `'menu'` da `ownThemes`. Poi rimettere il file nel manifest offline e adattare `tests/soundtrack.test.cjs`.
