# AUDIO GARA R1: motori e derapata registrati

Richiesta del proprietario del 22/12/2026, con il pacchetto `TTR-Audio-Gara-R1.zip`. Cambia solo il suono di motori e derapata nei due client attivi. Musica, fisica, rete, server, dati salvati, cursori del volume e suono dell'olio (`oilSkid`) restano come prima.

## Come funziona

- **Modulo nuovo:** `src/shared/audio/main+r22d/05b-race-audio.js` (`window.TTRRaceAudio`), caricato prima di `05-audio.js` in `main` e `r22d`. Legge solo lo stato già osservato delle auto e non manda nulla al server.
- **Motore del giocatore:** un ciclo registrato, scelto per tipo di auto. Il tono segue i giri con lo stesso filtro di prima; turbo e tunnel si sentono come prima. Cambiando auto c'è una dissolvenza di 120 ms.
- **Avversari:** al massimo tre voci, le più vicine entro 340 px, circa 8–12 dB sotto il motore del giocatore. Come prima, si sentono solo nelle gare online.
- **Derapata:** un attacco di 180 ms e poi un solo ciclo continuo. Il volume segue l'intensità del fumo delle gomme (soglia 28 px/s, massimo 115). Attacco 35 ms, rilascio 125 ms. Non suona su olio e sapone, in salto, in tunnel, in caduta, dopo un respawn, in pausa, a fine gara e in background.
- **Riserva automatica:** il sintetizzatore resta sempre pronto. Suona finché la registrazione non è scaricata, e resta se il file manca, è rovinato o la rete cade. Il download si ritenta dopo 20 secondi, mai a ogni fotogramma.
- **Caricamento:** solo i file dell'auto scelta (al massimo 345 KB) e i due della derapata (161 KB), dalla scelta del circuito in poi. Nei menu e nel garage non si scarica niente.

## File audio

I nove WAV (mono, PCM 16 bit, 48 kHz, 1,72 MB in tutto) sono quelli del pacchetto, byte per byte, in `assets/shared/main+r22d/audio-gara-r1/`. Le versioni M4A e OGG non servono: il modulo legge il WAV direttamente, senza il decodificatore del telefono, che potrebbe lasciare uno stacco nel punto di ripetizione.

`drift_loop.wav` si spegne negli ultimi 0,3 secondi: ripetuto così com'è avrebbe un buco a ogni giro. Il modulo usa i primi 0,88 s e fonde la coda con l'inizio. Il file non è stato modificato.

## Tipi di motore

| Tipo | Vetture (semitoni) |
|---|---|
| compatta | Scatto 0, Metrocab −2, Retrosprint +1, *bottone +2, bolla −1* |
| muscle | Tuono 0, Hotflash +1, Interceptor +2 |
| rally | Polvere −1, Tempesta +2, *scheggia +3* |
| sportiva | Lampo +1, Aero 0, Apex +4, Brezza +2, *rovente +3* |
| pesante | Roccia +2, Martello 0, Turbo Van +3, Titan −1, Behemoth −3 |
| buggy | Enduro +3, *trike3 +1, rossa −1* |
| elettrica | Volt 0, Neon +2 |

In corsivo le sei vetture in riserva, che restano nascoste.

## Volumi: misurati, non a orecchio

Con i guadagni di prova del pacchetto (0,20–0,30) il motore stava da 2 a 7 dB sopra la musica di gara. I livelli sono stati quindi tarati per tipo di motore (`MIX` nel modulo).

| Mediana delle 20 auto, LUFS | Sintetizzatore | Registrazioni | Musica di gara |
|---|---:|---:|---:|
| Cuffie, mezza velocità | −39,0 | −39,3 | −37 |
| Cuffie, velocità massima | −37,6 | −37,5 | −37 |
| Altoparlante simulato (oltre 350 Hz), mezza velocità | −52,0 | −40,5 | −40,5 |
| Altoparlante simulato, velocità massima | −46,6 | −38,2 | −40,5 |

In cuffia il motore ha lo stesso volume di prima. Dall'altoparlante del telefono, dove il vecchio motore quasi non si sentiva, ora sta vicino alla musica. Il cursore Motori continua a regolarlo.

## Prove fatte

- `tests/race-audio.test.cjs`: 7 prove sul modulo vero con i file veri. Mappa delle 26 auto, lettura dei WAV, ciclo senza buchi, file mancanti, nessun nodo nuovo durante la guida, massimo tre avversari su sette, silenzio nei casi elencati sopra.
- Nel gioco, in Chromium: gara, pausa breve e lunga, ripresa, background, muto, cursore Motori (11 controlli). Riserva con file mancanti, corrotti, rete caduta e rete lenta (9 secondi).
- Gara online sul server del pacchetto, con dati isolati e otto partecipanti: una voce del giocatore e tre avversarie. Senza i file audio la gara funziona come prima.
- Resa delle 20 auto su un giro di prova: nessuno scatto, picco massimo 0,11.
- Costo: 28 µs per aggiornamento invece di 16, venti volte al secondo.

## Da provare a mano

- iPhone con Safari e Android con Chrome: non provati qui. Nessun ascolto umano: volumi e timbri sono stati solo misurati.
- Compatta e sportiva sono i due timbri più vicini. Se non si distinguono abbastanza, si allontanano cambiando `MIX` e `RATES`.
- Avversari CPU udibili anche nelle gare offline: non attivato, perché aggiungerebbe un suono nuovo invece di sostituirne uno. Da decidere dopo l'ascolto.

## Fonti e licenza

Registrazioni di BigSoundBank / LaSonothèque, pubblicate con licenza CC0 (uso commerciale consentito, nessun obbligo di citazione). Sono archetipi sonori, non registrazioni delle auto del gioco.

- Dorian Clair: Screeching Tires #1 (2368) e #4 (2371)
- Joseph Sardin: Small gasoline engine (0966), AC Cobra Engine (0534), Acceleration Aston Martin (0600), Truck engine (1145), Electric circuit, 1 car (1608)
- Denis Chardonnet: Motorcycle (0281)

Pagine: `https://bigsoundbank.com/` seguito dal titolo e dal numero, per esempio `screeching-tires-1-s2368.html`. Licenza: https://creativecommons.org/publicdomain/zero/1.0/
