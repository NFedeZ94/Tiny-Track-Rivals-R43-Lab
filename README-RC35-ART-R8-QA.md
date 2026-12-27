# ART R8 — candidato locale
Base esatta: ART R7 `0ea7492a4fb28c0af036d5b7c34c82b72b947519`.

- Rimosso il vecchio splash dalle tre pagine attive; logo corrente e sfondo viola già disponibili al primo rendering. Animazione corrente invariata. Manifest offline aggiornato; dati account/salvataggi non rimossi. Una PWA avviata completamente offline prima di aggiornarsi può ancora mostrare la vecchia pagina.
- Bagno: anche con fallback grafico WebGL non disponibile, la normale gara/eliminazione conserva la scorciatoia schiuma e i cotton fioc quando la scena corrente è stata preparata. Modalità 2D storica esplicita invariata.
- Sofà: Grand Prix locale usa i 359 cordoli R23, come gara normale. Nessun aggiornamento retroattivo dei risultati.
- Etichetta menu: R45 · RC35 · ART R8. Server, protocollo, ruleset, statistiche, classifiche certificate e salvataggi non modificati. Nessun nuovo asset o workflow.

## Collaudo
85/85 test locali sul candidato finale, zero saltati; prova HTTP con user agent iOS/Android/desktop, manifest 825 asset esatto, replay storici, precaricamento, 20 vetture attive, statistiche 17 inattive, 24 partenze WS private (12 piste × due modalità), missioni, tutorial e 6 prove specifiche di inizializzatore Bagno/Sofà. Nessun telefono o giocatore reale collaudato. Le 12 piste sono disponibili nelle modalità ordinarie; online privato richiede compatibilità R19; le modalità certificate/storiche mantengono le revisioni protette. Non promettere parità certificata 3D.

## Freno
Test separato della R7: 13/13 dopo recupero della base RC21 (3.840 combinazioni confrontate, 4/4 test storici superati). Simulazione deterministica, non utenti reali: Colazione, frenata selettiva 72,58→69,38 s e slittamento 14,9%→0%; Box Biliardo 81,53→84,62 s e 18,6%→0,1%; Desk Drift 109,23→109,12 s e 4,1%→0,3%. Il freno aiuta a stabilizzare, non sempre a guadagnare tempo: lasciato invariato in attesa di prova umana.

## Pubblicazione
Candidato locale; nessun push, merge o deploy. Applicare la patch solamente sulla base indicata, controllare `git apply --check` e ripetere i test. Eventuale ramo separato dot-rc35-art-r8-qa; deploy manuale del proprietario, stessa variabile TTR_R18_PRIVATE_RELEASE=1. Attendere aggiornamento client/cache; verificare etichetta e /health. Rollback a dot-rc35-art-r7-qa se necessario.
