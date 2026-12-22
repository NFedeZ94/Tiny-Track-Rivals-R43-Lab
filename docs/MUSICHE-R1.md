# MUSICHE R1: menu e garage

Richiesta del proprietario del 22/12/2026, con il pacchetto `TTR-Musiche-Menu-e-Garage-per-Claude.zip`. Sono i due brani scelti da lui, **candidati per una prova in gioco**, non ancora approvati per una versione definitiva.

- **Commit di origine:** `e39966a` (`ttr-rifiniture-rc3`). **Ramo dedicato:** `ttr-musiche-rc4`.
- **Identificativo:** `R45-RC4`, manifest offline `344da2dfa982d526bef2`.

## Brani

| Contesto | Prima | Adesso | SHA-256 |
|---|---|---|---|
| Avvio e menu | `M01-Menu-Principale.mp3` | **invariato** | `053714f2…be226` |
| Garage, scelta del veicolo | `M02-TTR-Soft.mp3` | `G01-Garage-Officina-Luce.mp3` | `a9dbacfe…d6d34` |
| Risultati di gara | `M02-TTR-Soft.mp3` | invariato | `7a208c6d…` |

Il brano del menu consegnato è identico, byte per byte, a quello già presente nel gioco: non c'era niente da sostituire. Nel garage si usa solo l'MP3, il formato del gioco; il file OGG del pacchetto non è incluso. Le registrazioni non sono state modificate.

## Come funziona

Tutto passa dal gestore audio esistente (`src/shared/audio/main+r22d/05-audio.js`), senza un secondo lettore.

- **Dal menu al garage** la musica del menu sfuma durante il caricamento, poi parte Officina Luce. Tornando al menu riparte il tema del menu. Cambiare auto, gruppo o rotazione non riavvia il brano.
- **Download:** 1,74 MB, dal menu, dopo la musica del menu e le immagini del garage. Non parte mai durante una gara.
- **Rete lenta:** se si apre il garage prima che il brano sia arrivato c'è silenzio, poi parte Officina Luce. Nessuna melodia provvisoria.
- **File non disponibile:** suona il brano di prima (M02).
- **Ripetizione:** alcuni browser lasciano un breve vuoto all'inizio e alla fine degli MP3. In quel caso il gioco ripete solo la parte utile (27,826 s il menu, 72,453 s il garage), senza tagliare note.
- **Volume:** nessuna correzione. In cuffia Officina Luce è 1,3 dB sopra il menu. Sull'altoparlante simulato del telefono è circa 5 dB sotto, perché ha più bassi.

## Motori degli avversari anche offline

Scelta del proprietario, stesso giorno. Prima si sentivano solo nelle gare online. Ora anche le auto della CPU si sentono quando sono vicine: al massimo tre, entro 340 px. Tacciono in pausa, a fine gara, se cadono o sono eliminate. I suoni di tutta la griglia si scaricano durante il conto alla rovescia.

**Volume ricalibrato, anche online.** Ai livelli di RC3 un'auto affiancata restava coperta dalla musica e dal motore del giocatore. Ora la più vicina si sente chiaramente; seconda e terza fanno da sfondo (`RIVAL_LEVELS`: 0,60 · 0,38 · 0,26). Le tre insieme stanno circa 5 dB sotto il motore del giocatore. Misura per bande critiche, con un'auto a 60 px e la musica di Colazione: prima da −12 a −6 dB rispetto alla soglia di mascheramento, ora da −5 a 0. Fa eccezione il motore muscle (Tuono, Hotflash, Interceptor), che dall'altoparlante del telefono resta debole perché la registrazione ha quasi solo bassi.

## Collaudo eseguito (Chromium)

1. Avvio dopo il tocco: menu R20E, un solo brano.
2. Garage: Officina Luce in circa 1,2 s, otto cambi di auto senza riavvii.
3. Sei andate e ritorni fra menu e garage: un solo tema alla volta, dissolvenza di 93 ms.
4. Gara di Colazione e risultati: brani di sempre. Poi menu e garage regolari.
5. Cursore Musica, background, file lento (7 s), file mancante, copia offline a server spento (menu, garage e gara).
6. Due ripetizioni complete di ogni brano, rese e misurate: nessun vuoto e nessuno scatto, anche simulando un browser che conserva il vuoto dell'MP3.
7. `tests/soundtrack.test.cjs`: 6 prove, tre falliscono con il codice di RC3. Ordine e livelli degli avversari in `tests/race-audio.test.cjs`.

**Non eseguito:** ascolto su Safari iPhone e Chrome Android, che il pacchetto richiede per almeno due ripetizioni di ogni brano. Va fatto dal proprietario.

## Tornare indietro

- **Tutto:** ramo `deploy-r45-clean-rc3` su Altare. I dati dei giocatori non sono toccati.
- **Solo il garage:** in `identityTheme` rimettere `next==='garage'||` prima di `resultFallback[next]`. Il vecchio brano è ancora nel gioco.
