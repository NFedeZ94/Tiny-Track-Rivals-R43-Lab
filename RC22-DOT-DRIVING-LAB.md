# RC22 — guida più tecnica, candidato da provare OFFLINE

Richiesta di design distinta dalla correzione RC21: un giocatore esperto può vincere con traiettoria e controsterzo, usando il freno poco; chi gira tardi o insiste in derapata deve rischiare di allargare, e può recuperare/restringere la curva con una frenata anticipata. Non si obbliga tutti a frenare né si aumenta automaticamente la velocità. La base di questo laboratorio è RC20 (`2f8169c7ea8d63f6e5e32bdd92fb3b945b4957df`) più i soli test RC21, **nessuna modifica servita**. RC21 contiene altre correzioni: ripetere i test sul ramo finale prima di un rilascio. Nessun test su telefono, giocatori reali o produzione.

## Disegno scelto per l'anteprima: Overdrive selettivo

- Velocità, accelerazione, sterzo/yaw, masse, statistiche e freno longitudinale restano identici. Il candidato non sposta collisioni, checkpoint o geometria.
- Soltanto fuori dall'inviluppo della guida normale: moto a terra in avanti, alta velocità da 230 u/s, scivolamento laterale relativo oltre .18. La saturazione aumenta gradualmente, senza gradini. Una vettura di natura nervosa (grip×stabilità basso) non viene punita due volte.
- Se si continua a sterzare **dentro la derapata**, la gomma recupera meno velocità laterale; il controsterzo conserva piena capacità di recupero. L'inerzia laterale può rimanere più a lungo e produrre allargamenti più pronunciati; una parte della velocità di movimento in avanti si perde in una derapata severa, pur mantenendo lo stesso profilo di velocità nominale.
- Il pedale di servizio continua a ridurre la velocità come prima; se richiesto durante uno scivolamento, aiuta moderatamente il recupero del moto laterale. Non è un aiuto allo sterzo e non modifica la retromarcia.
- Protezione esplicita: niente variante in condizioni di salto, rampe/ponti, transiti, caduta, olio/slip, recuperi/grace, jam, pinza, assistenza uscita o protezione impatto. Il kernel nuovo richiede un flag esplicito, disabilitato per default. Il laboratorio modifica in memoria anche i chiamanti del passo autorevole, previsione CPU e guest (non pubblicato), solo per provare le stesse equazioni. Compatibilità rete e gate di release non ancora implementati.

Formula per la variante, con le variabili già usate da `r45Skid`:

```
// Solo ramo guidaV2 attivo. Gli ingressi non attivi devono eseguire il codice legacy.
const factor = clamp((g*st-.72)/.28, 0, 1);
const load = factor*clamp((v-230)/100,0,1)*clamp((abs(lateral)/max(1,v)-.18)/.20,0,1);
const into = sign(lateral) === -sign(sin(a-oldA));
const extra = into ? .26*load : 0;
const brakeRecovery = pedal ? .18*clamp((v-160)/110,0,1)*clamp(abs(lateral)/max(1,v)/.18,0,1) : 0;
const budget = 590*g*st*(pedal ? 1+brakeRecovery : 1-extra)*dt;
const active = load*(pedal ? .5 : 1);
const limit = .58+.08*active;
// retained = legacy retained formula, usando il budget appena calcolato.
const capped = clamp(retained, -v*limit, v*limit);
const scrub = .04*active*clamp((abs(capped)/max(1,v)-.20)/.40,0,1);
const longitudinal = legacyLongitudinal - v*scrub;
```

Prevedere `drivingV2=false,pedal=false` come argomenti opzionali alla funzione. Per produrre un'anteprima sicura, consentire esplicitamente il test solo in Gara Veloce/Eliminazione 3D locale, non negli eventi, Carriera, coppe, tutorial o prove a tempo e record certificati. Mantenere 9 circuiti legacy congelati fino a verifica distinta. Non sostituire i ruleset o la frequenza snapshot. Per online solo dopo conferma umana: nuova capability atomica per tutti i membri e la riconnessione, stesso flag per autorità, previsione guest e CPU; vecchi client e partite esistenti sempre legacy. Per proteggere record usare un nuovo namespace/versione di prova solo dopo convalida; nessun record o risultato classificato del campione dovrebbe essere trattato come legacy. Non dichiarare pronto il multiplayer RC22 sulla base di questo laboratorio.

## 168 simulazioni di ricerca (incluse ripetizioni, non 168 casi indipendenti)

Tutte in isolamento locale Node 22 con motore 3D autorevole reale, scenari con 4/8 auto CPU Media e singolo pilota sintetico. Tre piloti legali: esperto, traiettoria ottimizzata 3D e compensazione della deriva, senza freno; principiante, mira tardi, sterzo quantizzato; stesso principiante, freno anticipato selettivo. Feedback uguale per braccio/politica, ma non replay con input identico quando gli stati divergono. Il pilota sintetico non aziona item; le CPU sì. Non sono giocatori reali. Confronti includono alternative yaw-only, grip, max +5%, combinata/inerzia, g/st, soglie, recupero pedale. Un aumento descritto del 5% o il modello inertia non graduato NON sono raccomandati; in particolare Neon su Box aveva perso +16,8% sul tempo esperto con inerzia non calibrata. 168 include ripetizioni di baseline fra varianti; i 18 run Overdrive finali sono i rilevanti.

### Tempi dei 18 run scelti (s, tre giri)

| Pista / auto, seed | Esperto RC20→Overdrive | Principiante no freno RC20→Overdrive | Principiante con freno RC20→Overdrive |
|---|---:|---:|---:|
| Colazione / Scatto, 42 | 53,633→53,867 | 69,150→69,783 | 68,483→68,700 |
| Box / Tuono, 42 | 69,017→69,500 | 83,950→79,433 | 80,917→85,700 |
| Desk / Scatto, 123 | 98,733→102,650 | 112,317→111,300 | 109,650→111,550 |
| Colazione / Behemoth, 123 | 53,733→53,733 | 68,367→68,700 | 71,167→72,433 |
| Box / Neon, 81031 | 69,583→70,317 | 90,983→89,217 | 86,767→84,983 |
| Desk / Polvere, 42 (8 auto) | 96,967→97,033 | 115,333→111,850 | 114,883→116,850 |

18/18 giri finali completati; tutti gli esperti senza freno restano più veloci dei due principianti, zero recuperi per pilota esperto o principiante con freno, zero recuperi CPU registrati. Neon principiante senza freno 3 ripartenze da buca, anche in RC20; con freno 0. Le CPU non necessariamente terminano prima che si chiuda la gara del pilota; non equiparare mancato arrivo al momento del termine a un bug. Cinque esperti entro circa +1,1% rispetto RC20, Scatto Desk +3,97% e più impulsi locali (20→70, forti 4→17): **regressione da ricontrollare**, ragione per anteprima limitata e non promozione generale.

### Beneficio del pedale nei run di principiante, **solo Overdrive**

| Pista / auto | Impulsi del pilota senza→con freno | Impulsi forti (>24) | Gruppi contatto del pilota (gap .35s) | Tick deriva >~15° |
|---|---:|---:|---:|---:|
| Colazione / Scatto | 35→20 | 5→2 | 2→2 | 630→54 |
| Box / Tuono | 245→36 | 27→10 | 14→3 | 960→3 |
| Desk / Scatto | 282→48 | 8→7 | 7→5 | 345→78 |
| Colazione / Behemoth | 80→45 | 18→7 | 6→5 | 0→0 |
| Box / Neon | 23→189 | 5→12 | 3→7 | 2079→1251 |
| Desk / Polvere | 487→268 | 34→37 | 23→21 | 294→129 |

Sono misure delle coppie di urto del giocatore sintetico, non tutti i contatti del gruppo. Il contatore generale race.collisionCount misura pair-contact per step e include CPU; non si usa come unico indicatore. Il pedale rende più facile gestire una deriva sbagliata, non sempre più veloce fare quel giro: su Neon riduce i recuperi a zero ma aumenta gli urti del pilota; su Polvere alcuni urti forti crescono. Su Box/Tuono molto meno deriva/urti, ma tempo +6,267 s rispetto alla stessa politica senza frenata. Non si promette miglioramento uniforme. Ricercare una prova reale breve e doppia (stessa auto/pista, uno stile preciso con pochi freni, uno stile tardivo con/senza freno), e verificare soprattutto Desk e Neon prima di considerare online.

## Prova errore di guida con input identico

144 fixture di traiettoria asciutta, usando forme reali delle 3 piste: quattro settori, tre offset vicino all'esterno (.65/.80/.90 della semilarghezza), quattro ritardi prima della sterzata piena (12/18/24/30 tick). Ogni braccio parte con identico modello/velocità/posizione/direzione; 72 passi, stessa sterzata tardiva; la differenza di policy è il pedale nei primi 24 (~.4 s). Sono proiezioni nel corridoio nominale di pista, non il respawn engine. Contatore centro fuori da halfWidth e proxy della sagoma oltre halfWidth−width/2 esplicitamente separati. Baseline 66/144 fuori almeno una volta senza freno, 11/144 con freno; Overdrive 68/144 e 11/144. In 22 casi Overdrive aumenta i tick fuori senza freno rispetto alla baseline, in 0 li riduce. Non forza nuovi respawn.

24 fixture nel server autorevole, sulle 6 situazioni selezionate con maggiore beneficio stimato; questo sottocampione non stima frequenza generale. Esempi:

- Colazione giro p=.51, offset .65 e ritardo30: massima distanza centro strada senza freno 131,565 RC20 → 134,282 Overdrive (semilarghezza 118); con pre-freno 80,003, zero tick fuori per entrambi, senza contatti prop né recuperi.
- Box p=.31, offset .65 e ritardo30: 151,221→153,513 senza freno (semilarghezza100), 39 tick fuori; pre-freno 83,894 e 0 tick fuori. Zero prop-impulsi/recuperi.
- Desk p=.47 offset .80 e ritardo30: 126,440 senza freno, 7 tick fuori; pre-freno108,135, 0 fuori, semilarghezza126. In questo caso il nuovo limite più selettivo non cambia significativamente il massimo rispetto al legacy.

Il beneficio non nasce da un cambio dei muri, né da un aiuto di sterzo, né necessariamente dal solo nuovo candidato (la frenata era già efficace fisicamente nella RC20). La nuova variante eleva moderatamente il rischio degli errori. Un test di traiettoria libera non rappresenta una gara completa.

2/2 nuovi test Node 22: profili e calibratura invariati, ramo disabilitato/velocità bassa esattamente legacy in tutte le fixture su tutti i 20 modelli, niente yaw supplementare; a parità di velocità/inerzia l'errore severo accumula deriva, controsterzo e pedale la recuperano. `race/verify-driving-lab-rc22.cjs`. Nessuna modifica servita, nessun DB/protocollo/browser reale testato.

Riproduzione del candidato scelto:
```
RC22_YAW_EXCESS=1 RC22_GRIP_REDUCTION=.26 RC22_SLIP_CAP=.08 RC22_DRAG=.04 RC22_PROTECTED=1 RC22_PROFILE_AWARE=1 RC22_MIN_FACTOR=0 RC22_PEDAL_RECOVERY=.18 RC22_SPEED_START=230 RC22_SIDE_START=.18 RC22_SIDE_RAMP=.20 RC22_BRAKE_POLICY=selective node race/lab-rc22-driving.cjs '{"track":"box-di-biliardo","n":4,"car":1,"seed":42,"laps":3}'
# Stesse variabili, sostituire il comando finale con node race/lab-rc22-mistake.cjs
node --test race/verify-driving-lab-rc22.cjs
```

Dati grezzi sintetici senza nomi o account: `race/lab-results/rc22-driving.json`. L'ultimo refactor di laboratorio rende il ramo yaw=1 esplicitamente unitario per evitare anche roundoff (matematicamente era già unitario); rieseguire confronto sul ramo reale della build prima di promozione. Raccomandazione tecnica: **Overdrive è il candidato più equilibrato tra quelli provati, per test offline a scelta del proprietario, non approvato come nuovo comportamento di produzione**. In particolare isolare anomalie Desk/Neon prima dell'online.
