/* Tiny Track Rivals — regole della vista 3D (R3). Script classico, senza schermo: gira anche in Node.
 * Vale solo quando `race.regole3d` esiste, cioè nelle gare veloci con la vista 3D. Senza, il gioco è quello di sempre, passo per passo.
 * Tutto il resto della gara (guida, taglio curva, ripartenze, power-up, CPU, eventi del circuito) resta del gioco. In più:
 *  1. i cordoli si sentono: pezzi bassi e radi, di striscio accompagnano, di petto si scavalcano perdendo appena velocità;
 *  2. la scorciatoia all'inizio è chiusa e si apre durante la gara, con un evento che si vede e si sente;
 *  3. chi resta fuori dalla pista troppo a lungo o troppo lontano riparte da dove era uscito;
 *  4. chi riparte a ridosso del traguardo riparte un po' prima, così il giro conta;
 *  5. gli oggetti solidi sono quelli che si vedono in 3D, ponte della colazione compreso: ci si sta sopra finché c'è, di fianco ci si sbatte;
 *  6. chi resta appoggiato a un oggetto fermo viene girato verso il lato libero, invece di restare lì;
 *  7. all'ultimo giro cade qualcosa: mandorle a colazione, fiches sul biliardo, matite sulla scrivania, perle nel bagno, pelati al supermercato, popcorn sul
 *     divano, biglie nella stanza dei giochi. È solo scena: non rallenta nessuno.
 * Le differenze fra un circuito e l'altro stanno in CIRCUITI (scrivania, bagno, supermercato, divano e stanza dei giochi hanno un file loro:
 * `70c-scrivania-3d.js`, `70f-bagno-3d.js`, `70f-market-3d.js`, `70f-sofa-3d.js`, `70f-playroom-3d.js`); pezzi, cancelli e oggetti in `70a-cordoli-*.js`, scritti dagli strumenti del palco. */
(() => {
'use strict';
const VIA = 6, CELLA = 64, RAGGIO = 11, SOGLIA = 50, RINCORSA = 340, SEMPRE = 1e9;
const griglie = {}, solido = { solid: true, scenery: false, interactive: true };
const CIRCUITI = {
  // La fetta di pane salta dal tostapane quando il primo è a metà del secondo giro e, atterrando, apre la scorciatoia.
  'colazione-turbo': {
    online: { prevedi: true, recupera: true },
    durata: 1.5, suoni: [[0, 'tostapane'], [1.5, 'fetta']], cordolo: ['cric', 'croc'],
    quando: race => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 && c.p > .45 && c.p < .9)),
    // Restano rampa, coltello e spicchio d'arancia; gli altri oggetti sono quelli della scena.
    oggetti: (props, D) => [...props.filter(o => ['knife', 'ramp', 'orange_bump'].includes(o.type))
        .map(o => o.type === 'orange_bump' ? { ...o, x: D.spicchio[0], y: D.spicchio[1] } : o),
      ...D.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })), fianchi()],
    pioggia: { da: 2.2, x: 1589, y: 819, suoni: [1.3, 1.54, 1.78, 2.02, 2.26, 2.5].map((t, i) => [t, i % 3 ? 'cric' : 'croc']) },
    // Il cartone di succo: senza la fetta non ci si sale, quindi è un muro.
    chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
    // Il tavolo del 3D è più grande di quello disegnato in 2D: il bordo è quello della tovaglia.
    oltre: c => c.x < -60 || c.y < -230 || c.x > 2300 || c.y > 1500,
    giro: (K = window.TTRCore) => ({ lungo: K.TRACK_LENGTH, punto: K.trackPoint, verso: K.tangent, mezza: 118 }),
    // Il coltello lancia chi gli passa sulla lama, da 24 pixel a destra del centro in poi: più a sinistra si finisce nella marmellata.
    traiettoria: { porta: { da: .73, a: .745, oltre: 30 } },
  },
  // Una biglia sta in bilico sull'orlo della buca d'oro. Appena il primo comincia il secondo giro, la stecca colpisce la bianca, che salta la corsia
  // e la manda in buca; poi la bianca torna dov'era. Gli stessi tempi stanno in `palco3d/box-di-biliardo/pista.js` (COLPO).
  'box-di-biliardo': {
    online: { recupera: true },
    durata: 1.5, suoni: [[.7, 'stecca'], [1.25, 'biglie'], [1.42, 'buca']], volo: [.7, 2.35], cordolo: ['tic', 'fiches'],
    quando: race => race.cars.some(c => c.lapsCompleted >= 1),
    // Gli oggetti del biliardo sono già grandi come si vedono; in più c'è la pila di fiches, che sta in piedi finché non crolla.
    oggetti: (props, D) => [...props, { type: 'palco-pila', x: D.pila[0], y: D.pila[1], r: D.pila[2], tall: true, ...solido }],
    pioggia: { da: 1.93, x: 900, y: 1250, suoni: [[0, 'tic'], [.22, 'tic'], [.45, 'tic'], [.85, 'fiches'], [1.05, 'fiches'], [1.22, 'fiches'],
      [1.45, 'fiches'], [1.75, 'tic'], [2.05, 'tic']], crolla: .6 },
    chiuso: ([x, y, r], i) => ({ type: 'palco-cancello', x, y, r, tall: true, resta: i === 1, ...solido }),
    // La CPU gira attorno alle biglie mobili: con una copia finta gira attorno anche a quella in bilico.
    pronta: (race, R) => race.boxBalls?.push(R.finta = { ...R.cancello[0], movable: true, finta: true }),
    // Chi gioca corre nel canale dentro la sponda: si sente il rotolio finché non salta fuori.
    ogni(race, R, SND) {
      const t = race.player?.boxTransit || 0, corre = t > .8 && t < 3.5;
      if (corre && !R.corre) SND?.sfx('canale');
      R.corre = corre;
    },
    oltre: () => false, // le sponde fermano le auto: dal tavolo non si cade
    // La CPU gira dove c'è panno: sopra le sponde, che qui sono pareti, non passa nessuna traiettoria.
    traiettoria: { regge: (x, y) => x > 188 && x < 2412 && y > 153 && y < 1447 },
    giro: (B = window.TTRBoxTrack) => ({ lungo: B.length, punto: B.point, verso: B.tangent, mezza: B.laneHalf }),
  },
  'desk-drift': window.TTRScrivania3D?.circuito,
  'giardino-mini-gp': {online: { prevedi: true, recupera: true },durata:1.55, suoni:[],cordolo:['tic','impact'],pioggia:{da:1e9,suoni:[],x:0,y:0},giro:()=>({lungo:window.TTRGardenTrack.length,punto:window.TTRGardenTrack.point,verso:window.TTRGardenTrack.tangent,mezza:window.TTRGardenTrack.laneHalf}),oltre:c=>window.TTRCore.edgeOfTable(c,window.Garden.W,window.Garden.H)},
  'garage-grid': {
    online: { prevedi: true, recupera: true },
    durata:1.5, suoni:[], cordolo:['tic','impact'], pioggia:{da:1e9,suoni:[],x:0,y:0},
    giro:()=>{const G=window.TTRGarageTrack;return {lungo:G.length,punto:G.point,verso:G.tangent,mezza:G.laneHalf};},
    oltre:c=>window.TTRCore.edgeOfTable(c,window.TTRGarageTrack.world.w,window.TTRGarageTrack.world.h),
  },
  'bagno-sprint': window.TTRBagno3D?.circuito,
  'market-rush': window.TTRMarket3D?.circuito,
  'sofa-loop': window.TTRSofa3D?.circuito,
  'playroom-panic': window.TTRPlayroom3D?.circuito,
};
for(const id of window.TTRExtraPilot?.ids||[]){CIRCUITI[id]={online: { prevedi: true, recupera: true },durata:1.5,suoni:[],cordolo:['tic','impact'],pioggia:{da:1e9,suoni:[],x:0,y:0},giro:()=>{const t=window.TTRExtraPilot.track(id);return {lungo:t.length,punto:t.point,verso:t.tangent,mezza:t.laneHalf};},oltre:c=>{const t=window.TTRExtraPilot.track(id);return window.TTRCore.edgeOfTable(c,t.world.w,t.world.h)}};}
// Per trovare in fretta i pezzi vicini a un'auto: una griglia di caselle da 64 pixel, costruita una volta sola.
function griglia(id, pezzi) {
  return griglie[id] ??= pezzi.reduce((g, [x, y], i) => {
    const k = Math.floor(x / CELLA) + ':' + Math.floor(y / CELLA);
    (g[k] ??= []).push(i);
    return g;
  }, {});
}
const supportato = id => !!(CIRCUITI[id] && (id==='garage-grid'?window.TTRGaragePilot:id==='giardino-mini-gp'?window.TTRGardenPilot:window.TTRExtraPilot?.ids.includes(id)?window.TTRExtraPilot:window.TTRCordoli3D?.[id]));

/* Due mappe per lo stesso circuito. Quella finale del proprietario la usano le gare 3D; 2D, Carriera e prova a tempo restano su quella di prima finché non
 * passano al 3D. Il gioco chiede pista e regole per nome (`window.TTRDeskTrack`), quindi la scelta è una sola, qui, e si rifà ogni volta che si prepara una
 * gara: in campo c'è la mappa nuova solo del circuito che si corre in 3D. Restituisce la pista scelta, null se il circuito ne ha una sola. */
const pista = (id, nuova) => {
  const M = CIRCUITI[id]?.mappe;
  return M ? M[nuova ? 'poi' : 'prima'][M.pista] : null;
};
function mappa(id, nuova) {
  for (const k in CIRCUITI) {
    const M = CIRCUITI[k]?.mappe;
    if (!M) continue;
    veste(k, false);
    Object.assign(window, nuova && k === id ? M.poi : M.prima);
  }
  return pista(id, nuova);
}
/* Se il telefono perde WebGL a metà gara la stessa gara prosegue in 2D: per quella gara serve il disegno della mappa nuova, che la pagina scarica insieme
 * al palco (`16d-desk-drift-s31-2d.js`, `17d-bagno-sprint-g41-2d.js`). */
const spogliate = {};
function veste(id, si) {
  const V = window[CIRCUITI[id]?.mappe?.veste];
  if (si && V && !spogliate[id]) {
    spogliate[id] = Object.fromEntries(Object.keys(V).map(k => [k, window[k]]));
    Object.assign(window, V);
  } else if (!si && spogliate[id]) {
    Object.assign(window, spogliate[id]);
    delete spogliate[id];
  }
}

/* Prepara una gara nuova: mette in pista gli oggetti della scena 3D e chiude la scorciatoia. */
function crea(race, props) {
  const C = CIRCUITI[race.trackId], D = window.TTRCordoli3D?.[race.trackId];
  if(window.TTRExtraPilot?.ids.includes(race.trackId)){
    const E=window.TTRExtraPilot;E.create(race);const pezzi=E.curbs(race.trackId).map(o=>[o.x,o.y,Math.round(-Math.sin(o.a)*o.side*100),Math.round(Math.cos(o.a)*o.side*100)]);
    return {versione:'extra-pilot-r1',aperto:false,mossa:null,pioggia:null,conti:{strusciate:0,scavalcate:0,fuori:0,bordo:0},pezzi,via:new Array(pezzi.length).fill(-1),celle:griglia(race.trackId,pezzi),oggetti:props,colpi:[],cancello:[],porta:[],suoni:[],tonfi:[]};
  }
  if(race.trackId==='giardino-mini-gp'&&window.TTRGardenPilot){
    const G=window.TTRGardenPilot;G.create(race,props);const pezzi=G.curbs.map(o=>[o.x,o.y,Math.round(-Math.sin(o.a)*100),Math.round(Math.cos(o.a)*100)]);
    return {versione:'giardino-r1',aperto:false,mossa:null,pioggia:null,conti:{strusciate:0,scavalcate:0,fuori:0,bordo:0},pezzi,via:new Array(pezzi.length).fill(-1),celle:griglia(race.trackId,pezzi),oggetti:props,colpi:[],cancello:[],porta:[],suoni:[],tonfi:[]};
  }
  if(race.trackId==='garage-grid'&&window.TTRGaragePilot){
    const G=window.TTRGaragePilot;G.create(race);
    const pezzi=G.curbsFor(race).map(o=>[o.x,o.y,Math.round(-Math.sin(o.a)*o.side*100),Math.round(Math.cos(o.a)*o.side*100)]);
    return {versione:race.chatTracksV1?'garage-chat-v22':'garage-r2',aperto:false,mossa:null,pioggia:null,conti:{strusciate:0,scavalcate:0,fuori:0,bordo:0},pezzi,via:new Array(pezzi.length).fill(-1),celle:griglia(race.trackId+(race.chatTracksV1?':chat-v22':''),pezzi),oggetti:props,colpi:[],cancello:[],porta:[],suoni:[],tonfi:[]};
  }
  if (!C || !D) return null;
  const cancello = D.cancello.map(C.chiuso), restano = C.oggetti(props, D);
  props.length = 0;
  props.push(...restano, ...cancello);
  const R = {
    versione: 'R4', aperto: false, pioggia: null, tonfi: [], pila: props.find(o => o.type === 'palco-pila'),
    mossa: null, durata: C.durata, suoni: [], cancello, colpi: [], via: new Array(D.pezzi.length).fill(-1),
    oggetti: props, pezzi: D.pezzi, porta: D.porta, celle: griglia(race.trackId, D.pezzi), conti: { strusciate: 0, scavalcate: 0, fuori: 0, bordo: 0 },
  };
  C.pronta?.(race, R);
  window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }); // la CPU si studia la strada adesso, non al verde
  return R;
}

/* In Eliminazione chi riparte è protetto due secondi, ma un'auto lasciata andare dritta può uscire ogni volta dalla stessa curva prima che passino: nessuno la
 * elimina e la manche non finisce mai. Dalla terza ripartenza in 16 secondi senza 220 px di strada la protezione non vale più: è la regola delle vecchie sale
 * online (`recoveryLoop`), con gli stessi numeri. La usa il Sofa; il Bagno ha la sua, uguale. */
const testardo = (c, race) => race.mode === 'elimination' && c.elimRecoveryCount >= 3 && race.time - c.elimRecoveryWindowStart < 16
  && (c.elimDistance || 0) - (c.elimRecoveryStartDistance || 0) < 220;

/* Una volta per passo di gara: quando è il momento comincia l'evento che apre la scorciatoia; alla fine il passaggio è libero. */
function passo(race, SND) {
  if(race.extraPilot){window.TTRExtraPilot.step(race,SND);return;}
  if(race.gardenPilot){window.TTRGardenPilot.step(race,SND);return;}
  if(race.garagePilot){window.TTRGaragePilot.step(race,SND);return;}
  const R = race.regole3d, C = CIRCUITI[race.trackId];
  C.ogni?.(race, R, SND);
  if (R.pizzico?.mio) { R.pizzico.mio = false; SND?.sfx(C.rimbalzo.suono); }
  if (R.pioggia === null && Math.max(...race.cars.map(c => (c.lapsCompleted || 0) + (c.p || 0))) >= C.pioggia.da) piove(R, C, race.time);
  if (R.pioggia !== null) cade(race, R, C.pioggia, SND);
  if (R.mossa === null && C.quando(race)) muove(R, C, race.time);
  if (R.mossa !== null) apre(race, R, C, SND);
}
/* Online decide il server: chi gioca riceve l'ora in cui la scorciatoia ha cominciato ad aprirsi (`mossa`) e quella dell'ultimo giro (`pioggia`), e da lì
 * tutto si svolge come sopra. Chi arriva a gara iniziata non sente i suoni già passati. */
function segui(race, mossa, pioggia, SND) {
  if(race.extraPilot||race.gardenPilot)return; // offline pilot only; not a network contract
  if(race.garagePilot){window.TTRGaragePilot.follow(race,mossa,SND);return;}
  const R = race.regole3d, C = CIRCUITI[race.trackId];
  C.ogni?.(race, R, SND);
  if (R.pioggia === null && pioggia !== null) piove(R, C, pioggia, race.time);
  if (R.pioggia !== null) cade(race, R, C.pioggia, SND);
  if (R.mossa === null && mossa !== null) muove(R, C, mossa, race.time);
  if (R.mossa !== null) apre(race, R, C, SND);
}
const ancora = (suoni, da, ora) => suoni.filter(([t]) => da + t > ora - .5);
// Career medals include taking a shortcut on all three laps. On Career the route is
// available from the first lap, as in the original 2D Career; only the scenery changes.
function apriCarriera(race) {
  const R=race.regole3d,C=CIRCUITI[race.trackId];
  if(!R||!C)return;
  if(race.gardenPilot){for(const s of race.gardenPilot.gates){s.state='open';s.openingAt=-10;s.openedAt=-8;}R.aperto=true;return;}
  if(race.garagePilot){window.TTRGaragePilot.follow(race,-10,null);return;}
  R.mossa=-10;R.suoni=[];
  apre(race,R,C,null);
}

function piove(R, C, da, ora = da) { R.pioggia = da; R.tonfi = ancora(C.pioggia.suoni, da, ora); }
function muove(R, C, da, ora = da) { R.mossa = da; R.suoni = ancora(C.suoni, da, ora); }
function apre(race, R, C, SND) {
  const t = race.time - R.mossa + 1e-6;
  while (R.suoni.length && t >= R.suoni[0][0]) { const [, nome] = R.suoni.shift(); SND?.sfx(nome); }
  // Quello che resta in campo dopo l'evento (la bianca) non si tocca solo mentre è in volo.
  if (C.volo) for (const o of R.cancello) if (o.resta) o.solid = t < C.volo[0] || t >= C.volo[1];
  if (R.aperto || t < C.durata) return;
  R.aperto = true;
  for (const o of [...R.cancello, R.finta]) if (o && !o.resta) { o.solid = false; o.pocketed = true; }
  for (const n of R.porta) R.via[n] = SEMPRE;
}

/* Quando il primo arriva al punto stabilito comincia a cadere qualcosa. La scena legge `pioggia`; qui restano l'ora e il rumore, che sente solo
 * chi è vicino. */
function cade(race, R, P, SND) {
  const t = race.time - R.pioggia + 1e-6, io = race.player;
  // quello che si rovescia sparisce dalla strada (le fiches) oppure resta coricato lì accanto (il portapenne)
  if (R.pila && !R.crollata && t >= P.crolla) { R.crollata = true; Object.assign(R.pila, P.resta?.() ?? { solid: false, pocketed: true }); }
  while (R.tonfi.length && t >= R.tonfi[0][0]) {
    const [, nome] = R.tonfi.shift();
    if (Math.hypot(io.x - P.x, io.y - P.y) < 900) SND?.sfx(nome);
  }
}

/* --- Il ponte della colazione: fetta di pane, vuoto, cartone, fetta di pane. In 2D bisognava salirci con tutta l'auto entro 35 pixel dall'asse; in 3D
 * il pane si vede largo 56 per parte e chi saliva di lato finiva dentro il pane e dentro il cartone. Qui vale quello che si vede: si sta su finché
 * il centro dell'auto ha qualcosa sotto. `t` va da 0 a 1 lungo il ponte, `v` è la distanza dall'asse, sempre in pixel. */
// Sotto BASSA la fetta si sale anche di lato; il centro deve stare un filo dentro il bordo; chi la prende con mezza auto viene accompagnato su.
const BASSA = 18, ORLO = 4, INVITO = 11;
const mezza = () => window.TTRCordoli3D['colazione-turbo'].ponte;
const invitato = (c, t) => c.breakfastRampStage === 'ascent' || c.breakfastRampStage === 'deck' && t < window.TTRCore.breakfastBridge.deckStart + .13;
function fianchi(K = window.TTRCore) { // un oggetto solo per tutto il ponte: chi ci arriva vicino chiama `fianco`
  const m = K.shortcutPoint(.5);
  return { type: 'palco-ponte', x: m.x, y: m.y, r: K.breakfastBridge.length / 2 + mezza(), solid: false, scenery: false, interactive: true };
}
const ponte = {
  breakfastEntry(c, prima) {
    const K = window.TTRCore, B = K.breakfastBridge;
    if (!prima || c.onBridge || c.jump > 0 || c.jumpCd > 0 || c.speed < 30 || Math.abs(K.angleDiff(c.a, B.angle)) > 1.05) return false;
    const a = K.breakfastProjection(prima), b = K.breakfastProjection(c);
    return b.t >= 0 && b.t <= .05 && b.t > a.t && Math.abs(b.lateral) <= mezza() + INVITO;
  },
  breakfastBridgeEvent(c, prima) {
    const K = window.TTRCore, B = K.breakfastBridge, q = K.breakfastProjection(c), old = K.breakfastProjection(prima || c), { t } = q;
    const v = Math.abs(q.lateral), oltre = v > mezza() + INVITO, bassa = K.breakfastSurfaceHeight(t) < BASSA;
    const fuori = invitato(c, t) ? oltre : v > mezza() - ORLO;
    if (c.bridgeTakeoff) return c.jump > 0 ? 'air' : t >= B.deckStart - .008 && t <= B.deckEnd && !oltre ? 'land' : 'miss';
    if (c.breakfastRampStage === 'ascent') {
      if (old.t < B.lip && t >= B.lip) return v <= mezza() && Math.abs(K.angleDiff(c.a, B.angle)) < .9 ? 'launch' : 'miss';
      return t < 0 || oltre && bassa ? 'scende' : oltre ? 'edge' : 'roll'; // chi torna giù dalla fetta, o la lascia dove è bassa, non cade
    }
    if (t < B.deckStart - .008) return 'edge';
    if (t >= .985 && c.speed >= 0 || fuori && bassa) return 'exit';
    return fuori ? 'edge' : 'roll';
  },
  /* Mentre si sale e appena atterrati, chi ha il centro sul bordo o poco fuori viene portato verso l'interno, a 150 pixel al secondo. */
  accompagna(c, dt) {
    const K = window.TTRCore, B = K.breakfastBridge, { t, lateral: v } = K.breakfastProjection(c), troppo = Math.abs(v) - (mezza() - ORLO - 4);
    if (troppo <= 0 || !invitato(c, t)) return;
    const d = -Math.sign(v) * Math.min(troppo, 150 * dt);
    c.x -= Math.sin(B.angle) * d;
    c.y += Math.cos(B.angle) * d;
  },
  /* Chi cade scivola giù accanto a ciò da cui è caduto, si ferma un attimo e riparte dal bivio. Vero quando è ora di ripartire. */
  caduto(c, a, dt) {
    const K = window.TTRCore, B = K.breakfastBridge, q = K.breakfastProjection(c), L = B.length, gira = K.angleDiff(c.a, B.angle);
    const largo = (Math.abs(Math.cos(gira)) * c.width + Math.abs(Math.sin(gira)) * c.length) / 2;
    const lungo = (Math.abs(Math.sin(gira)) * c.width + Math.abs(Math.cos(gira)) * c.length) / 2 + 2;
    a.elapsed += dt;
    let du = 0, dv = 0;
    if (q.t > B.lip && q.t < B.deckStart) du = Math.max(B.lip * L + lungo - q.t * L, Math.min(0, B.deckStart * L - lungo - q.t * L));
    else dv = (Math.sign(q.lateral) || 1) * Math.max(0, mezza() + largo + 3 - Math.abs(q.lateral));
    const passo = 260 * dt, cs = Math.cos(B.angle), sn = Math.sin(B.angle);
    du = Math.max(-passo, Math.min(passo, du));
    dv = Math.max(-passo, Math.min(passo, dv));
    c.x += cs * du - sn * dv;
    c.y += sn * du + cs * dv;
    return a.elapsed >= 1.05;
  },
  /* Di fianco, pane e cartone sono pareti. L'angolo dell'auto che entra di più viene spinto fuori come da qualunque altro oggetto fermo. */
  fianco(c, prima, race, risolvi) {
    if (c.onBridge || c.jump > 0 || c.bridgeFalling > 0 || c.tableFalling > 0) return false;
    const K = window.TTRCore, B = K.breakfastBridge, L = B.length, M = mezza(), piede = BASSA / B.height, cs = Math.cos(B.angle), sn = Math.sin(B.angle);
    const A = K.shortcutPoint(0), corpi = [[B.deckStart * L, L * (1 - piede * (1 - B.deckEnd))]];
    if (race.regole3d.aperto) corpi.push([piede * B.lip * L, B.lip * L]);
    let tocca = false;
    for (const [da, a] of corpi) {
      const q = K.breakfastProjection(c), u = q.t * L, v = q.lateral, g = c.a - B.angle, hl = c.length / 2, hw = c.width / 2;
      if (u < da - 60 || u > a + 60 || Math.abs(v) > M + 60) continue;
      let peggio = null;
      for (const [f, s] of [[hl, hw], [hl, -hw], [-hl, hw], [-hl, -hw], [0, 0]]) {
        const x = u + Math.cos(g) * f - Math.sin(g) * s, y = v + Math.sin(g) * f + Math.cos(g) * s;
        if (x <= da || x >= a || Math.abs(y) >= M) continue;
        // la faccia più vicina; a pari profondità quella da cui si è arrivati
        const e = [[M - Math.abs(y), 0, Math.sign(y) || 1], [x - da, -1, 0], [a - x, 1, 0]].sort((i, j) => i[0] - j[0])[0];
        if (!peggio || e[0] > peggio.e[0]) peggio = { e, x, y };
      }
      if (!peggio) continue;
      const { e: [d, nu, nv], x, y } = peggio, U = x + nu * (d - 20), W = y + nv * (d - 20);
      const o = { type: 'palco-ponte', x: A.x + cs * U - sn * W, y: A.y + sn * U + cs * W, r: 20, solid: true };
      if (risolvi(c, o)) { tocca = true; segna(c, o, race); }
    }
    return tocca;
  },
};

/* La CPU e l'olio. Il gioco cerca una via libera lungo una linea dritta: in curva quella linea esce di strada, quindi non ne trova nessuna, l'auto
 * rallenta e ci finisce dentro lo stesso. Qui la via libera si cerca lungo la strada: per ogni macchia (o biglia) davanti si vede quanta corsia occupa e
 * si sceglie il varco più vicino, da un lato solo finché non è passata. Vale per i piloti medi e bravi. Nessun aiuto alla macchina: solo dove mirare. */
function schiva(c, race, s, target, ostacoli = []) {
  if(race.garagePilot||race.gardenPilot||race.extraPilot)return null;
  if (!(s.pace >= .9) || c.onBridge || c.jump > 0 || c.boxTransit > 0 || c.oilSpin > 0 || c.reverseRecovery > 0 || c.aiRecoveryUntil > race.time) return null;
  const { punto, verso, lungo, mezza: M } = CIRCUITI[race.trackId].giro(), p = c.routeStableP ?? c.p, vista = 120 + Math.max(0, c.speed) * 1.05;
  const lato = (q, f) => { const m = punto(f), a = verso(f); return (q.y - m.y) * Math.cos(a) - (q.x - m.x) * Math.sin(a); };
  const zone = [], largo = (c.width || 36) * .5;
  for (const o of [...(race.oils || []), ...ostacoli]) {
    const olio = o.t !== undefined && !o.movable && !o.solid;
    if (olio && o.owner === c.id || o.pocketed || Math.hypot(o.x - c.x, o.y - c.y) > vista + 60) continue;
    let d = null, l = 0; // a che punto della strada sta: si cerca poco avanti all'auto
    for (let k = -30, meglio = 1e9; k <= vista + 30; k += 15) {
      const f = p + k / lungo, m = punto(f), e = Math.hypot(o.x - m.x, o.y - m.y);
      if (e < meglio) { meglio = e; d = k; l = lato(o, f); }
    }
    const r = (o.r || 31) + largo * (olio ? .75 : 1) + 7;
    if (Math.abs(l) > M + r || d < -24 || d > vista + 20) continue;
    zone.push({ o, d, da: l - r, a: l + r });
  }
  if (!zone.some(z => z.o.t !== undefined && !z.o.movable)) { c.varco3d = null; return null; }
  zone.sort((i, j) => i.d - j.d);
  const prima = zone[0], gruppo = zone.filter(z => z.d < prima.d + 130), qui = lato(c, p), vuole = lato(target, p + Math.min(90, vista) / lungo);
  const B = M - largo - 6, libero = v => Math.abs(v) <= B && gruppo.every(z => v <= z.da || v >= z.a);
  const varchi = [vuole, ...gruppo.flatMap(z => [z.da - 1, z.a + 1])].map(v => Math.max(-B, Math.min(B, v))).filter(libero);
  if (!varchi.length) return null;
  // Costa lo spostamento, cambiare lato a metà e infilarsi dove c'è già un'altra auto.
  const vicine = race.cars.filter(o => o !== c && !o.done && !(o.jump > 0) && !(o.boxTransit > 0) && Math.hypot(o.x - c.x, o.y - c.y) < 75)
    .map(o => lato(o, p));
  const ripensa = v => c.varco3d?.o === prima.o && Math.sign(v - qui) !== Math.sign(c.varco3d.v - qui);
  const costo = v => Math.abs(v - qui) + .35 * Math.abs(v - vuole) + (ripensa(v) ? 25 : 0) +
    30 * vicine.filter(l => Math.abs(l - v) < largo * 2 + 4).length;
  const v = varchi.sort((i, j) => costo(i) - costo(j))[0], serve = Math.abs(v - qui), manca = Math.max(30, prima.d);
  c.varco3d = { o: prima.o, v };
  if (prima.o.t !== undefined) c.aiOilSeen = { oil: prima.o, time: race.time, side: Math.sign(v - vuole) || 1, offset: Math.abs(v - vuole) };
  // più lo spostamento è grande rispetto alla strada che resta, più si mira vicino e si alza il piede
  const avanti = Math.max(46, Math.min(manca, 60 + Math.max(0, c.speed) * .3)), f = p + avanti / lungo, m = punto(f), a = verso(f);
  return { target: { x: m.x - Math.sin(a) * v, y: m.y + Math.cos(a) * v }, slow: serve > manca * .62 };
}

/* Un'auto che spinge contro un oggetto fermo ci resterebbe appoggiata: da ferma sterza pochissimo. Dopo un attimo gira da sola verso il lato libero,
 * o verso quello scelto da chi guida. Vale per tutti, CPU compresa. */
const segna = (c, o, race) => {
  c.tocco3d = { x: o.x, y: o.y, t: race.time };
  // R22 report-confirmed fixed obstacles, not arbitrary movable props.
  if(r22Ordinary(race)&&o.solid&&!o.movable&&((race.trackId==='laundry-slide'&&o.rollerBody)||(race.trackId==='playroom-panic'&&o.colliderOnly&&o.id?.startsWith('tunnel-post-'))))c.r22FixedTouch={o,t:race.time};
  // Quello che chiude la scorciatoia può ributtare indietro chi ci finisce contro: l'elastico della scrivania, la papera del bagno.
  const R = race.regole3d, B = CIRCUITI[race.trackId].rimbalzo;
  if (o.type !== 'palco-cancello' || !B || race.time - (R.pizzico?.t ?? -1) < .15) return;
  const dx = c.x - o.x, dy = c.y - o.y, d = Math.hypot(dx, dy) || 1;
  c.hitVX = (c.hitVX || 0) + dx / d * B.forza;
  c.hitVY = (c.hitVY || 0) + dy / d * B.forza;
  R.pizzico = { t: race.time, x: o.x, y: o.y, auto: c.id, mio: c === race.player };
};
/* R19 ordinary fixed-curb release. A repeated collision can hold the chassis
 * at walking speed, so the usual speed-scaled steering never gets enough room.
 * Apply only a bounded inward rotation after actual curb contact and stagnation.
 * No position/speed boost, no deleted collider, no recovery/checkpoint changes.
 * Preserve certified career/trial, cups and legacy online physics byte-for-byte. */
const curbEscapeEnabled = r => !!(r.curbEscapeV1===true && r.fixedCurbsV1 && r.drivingV2 && r.roadReturnV1 && (r.careerParityV1||!r.careerV2 && !r.careerScene && !r.proof) && !r.tutorial && !r.r28?.cup && ['race','elimination','online','career'].includes(r.mode));
function pilotCordoli(c,race,collide,SND){
  const R=race.regole3d,before=R.conti.strusciate,events=R.colpi.length;
  collide(c,race);
  if(curbEscapeEnabled(race)&&R.conti.strusciate>before)c.curbEscapeAt=race.time;
  if(race.r23CurbPoseV1===true&&R.colpi.length>events&&c===race.player&&race.time-(R.suono??-1)>.11){R.suono=race.time;SND?.sfx(rumore(race.trackId,R.colpi.at(-1).struscia));}
}
function curbEscapeStep(c,dt,race) {
  if(!curbEscapeEnabled(race))return;
  const R=race.regole3d, K=window.TTRCore, clear=()=>{c.curbEscapeState=null;};
  if(c.done||c.eliminated||c.onBridge||c.seasonBranch||c.sofaBranch||c.marketState||c.jump>0||c.boxTransit>0||c.tableFalling>0||c.bridgeFalling>0||c.respawnGrace>0||c.reverseRecovery>0||c.oilSpin>0||c.claw>0||!Number.isFinite(c.curbEscapeAt)||race.time-c.curbEscapeAt>.12||c.speed<-5||c.speed>65){clear();return;}
  let s=c.curbEscapeState;
  if(!s||Math.hypot(c.x-s.x,c.y-s.y)>10||race.time-s.last>.13){s=c.curbEscapeState={x:c.x,y:c.y,seconds:0,last:race.time,used:false};}
  s.seconds+=Math.max(0,Math.min(dt,.05));s.last=race.time;
  if(s.seconds<.28)return;
  // Fixed pilot curb geometry: same grid actually used to build the scene.
  const gx=Math.floor(c.x/CELLA),gy=Math.floor(c.y/CELLA),reach=Math.hypot(c.length||45,c.width||28)*.5+17;
  let q=null,best=reach;
  for(let i=gx-1;i<=gx+1;i++)for(let j=gy-1;j<=gy+1;j++)for(const n of R.celle[i+':'+j]||[]){
    const o=R.pezzi[n],d=Math.hypot(c.x-o[0],c.y-o[1]);if(d<best){q=o;best=d;}
  }
  if(!q){clear();return;}
  let nx=-q[2]/100,ny=-q[3]/100,d=Math.hypot(nx,ny);if(d<.8)return;nx/=d;ny/=d;
  // Garden segments don't encode the signed side; orient its normal toward the
  // legal current arm (never a distant crossing). Other pilots carry the side.
  if(race.gardenPilot){
    const road=CIRCUITI[race.trackId].giro().punto(c.routeStableP??c.p);
    if((road.x-q[0])*nx+(road.y-q[1])*ny<0){nx=-nx;ny=-ny;}
  }
  // Already travelling into the road, or outside trying to re-enter: leave
  // steering alone. Only an inside vehicle actively pushing out is released.
  if((c.x-q[0])*nx+(c.y-q[1])*ny<2||Math.cos(c.a)*nx+Math.sin(c.a)*ny>=.05){clear();return;}
  const heading=Math.atan2(ny,nx),left=K.angleDiff(heading-.62,c.a),right=K.angleDiff(heading+.62,c.a);
  const steer=c.steer||0, angle=Math.abs(steer)>.3&&Math.sign(left)!==Math.sign(right)?(Math.sign(left)===Math.sign(steer)?left:right):Math.abs(left)<Math.abs(right)?left:right;
  // Assist shares the existing static-obstacle maximum angular rate.
  c.a+=Math.max(-2.6*dt,Math.min(2.6*dt,angle));
  if(!s.used){s.used=true;R.conti.svincoli=(R.conti.svincoli||0)+1;}
}
const r22Ordinary=r=>window.TTRExtraPilot?.r22Enabled(r)===true;
function r22ReleaseFixed(c,dt,race){
  if(!r22Ordinary(race))return;
  const hit=c.r22FixedTouch,clear=()=>{c.r22FixedState=null;};
  if(!hit||race.time-hit.t>.12||c.done||c.eliminated||c.jump>0||c.tableFalling>0||c.bridgeFalling>0||c.respawnGrace>0||c.reverseRecovery>0||c.oilSpin>0||c.claw>0||c.speed<-5||c.speed>65){clear();return;}
  const o=hit.o,dx=o.x-c.x,dy=o.y-c.y,d=Math.hypot(dx,dy),forward=dx*Math.cos(c.a)+dy*Math.sin(c.a);
  if(d<1||forward<d*.20){clear();return;}
  let st=c.r22FixedState;
  if(!st||race.time-st.last>.13||Math.hypot(c.x-st.x,c.y-st.y)>10)st=c.r22FixedState={x:c.x,y:c.y,seconds:0,last:race.time,used:false};
  st.seconds+=Math.max(0,Math.min(dt,.05));st.last=race.time;if(st.seconds<.28)return;
  let target;
  if(race.trackId==='laundry-slide'&&!c.onBridge&&!c.seasonBranch){
   // The existing thin handle lies north of the three solid roller bodies.
   const roller=window.TTRExtraPilot.track(race.trackId).props.find(p=>p.roller);
   if(roller)target={x:c.x,y:roller.y-44};
  }else if(race.trackId==='playroom-panic'&&c.seasonBranch?.s?.tunnel){
   // The post is beside the tunnel: turn back into its actual centerline.
   const b=c.seasonBranch.s,n=b.near(c);target=b.at(n.t);
  }
  if(!target||Math.hypot(target.x-c.x,target.y-c.y)<4)return;
  const heading=Math.atan2(target.y-c.y,target.x-c.x);
  if(Math.cos(heading)*dx+Math.sin(heading)*dy>d*.25)return;
  const turn=window.TTRCore.angleDiff(heading,c.a);
  c.a+=Math.max(-2.6*dt,Math.min(2.6*dt,turn));
  if(!st.used){st.used=true;race.regole3d.conti.fixedRelease=(race.regole3d.conti.fixedRelease||0)+1;}
}
function libera(c, dt, race) {
  if(race.extraPilot&&r22Ordinary(race)){r22ReleaseFixed(c,dt,race);return;}
  if(race.garagePilot||race.gardenPilot||race.extraPilot)return curbEscapeStep(c,dt,race);
  if (c.onBridge) return race.trackId === 'colazione-turbo' && ponte.accompagna(c, dt);
  const o = c.tocco3d;
  if (!o || race.time - o.t > .1 || c.jump > 0 || c.onBridge || c.reverseRecovery > 0 || c.done || c.speed < -5 || c.speed > 55) { c.fermo3d = 0; return; }
  c.fermo3d = (c.fermo3d || 0) + dt;
  const dx = o.x - c.x, dy = o.y - c.y, davanti = Math.cos(c.a) * dx + Math.sin(c.a) * dy, destra = -Math.sin(c.a) * dx + Math.cos(c.a) * dy;
  if (c.fermo3d < .2 || davanti <= 0) return;
  c.a += (Math.abs(c.steer || 0) > .3 ? Math.sign(c.steer) : destra > 0 ? -1 : 1) * 2.6 * dt;
}

/* I cordoli. `n` guarda verso l'esterno della corsia, quindi il segno di `vn` dice se si esce o si rientra. */
function cordolo(c, race, SND) {
  if(race.extraPilot){pilotCordoli(c,race,window.TTRExtraPilot.collide,SND);return;}
  if(race.gardenPilot){pilotCordoli(c,race,window.TTRGardenPilot.collide);return;}
  if(race.garagePilot){pilotCordoli(c,race,window.TTRGaragePilot.collide);window.TTRGaragePilot.gateCollide(c,race);return;}
  const R = race.regole3d;
  if (c.jump > 0 || c.onBridge || c.bridgeFalling > 0 || c.tableFalling > 0 || c.respawnGrace > 0 || c.done) { c.tocca3d = null; return; }
  tocchi(c, race, (n, nx, ny, vx, vy, vn, forza, lato, struscia) => {
    if (struscia) { // di striscio: accompagna verso l'interno e frena un poco
      c.hitVX = (c.hitVX || 0) - nx * vn * 1.1;
      c.hitVY = (c.hitVY || 0) - ny * vn * 1.1;
      rallenta(c, .94, .12);
      R.conti.strusciate++;
    } else { // di petto: cordolo basso, l'auto sobbalza; il pezzo RC24 rimane ancorato
      c.speed *= .975;
      c.hitYaw = Math.max(-.9, Math.min(.9, (c.hitYaw || 0) - lato * .26 * Math.min(1, forza / 260)));
      rallenta(c, .88, .2);
      // RC24: a struck curb is still physical for the next vehicle.
      // Only scheduled gate opening can remove a piece permanently.
      if (!race.fixedCurbsV1) R.via[n] = race.time + VIA;
      R.conti.scavalcate++;
    }
    if (c === race.player) race.cordoliMiei = (race.cordoliMiei || 0) + 1;
    if (R.colpi.length < 64) R.colpi.push({ auto: race.cars.indexOf(c), pezzo: n, forza, lato, struscia, vx: vx / 45, vz: vy / 45 });
    if (c === race.player && race.time - (R.suono ?? -1) > .11) { R.suono = race.time; SND?.sfx(rumore(race.trackId, struscia)); }
  });
}
const rumore = (id, struscia) => CIRCUITI[id].cordolo[struscia ? 0 : 1];
/* Gli stessi contatti senza conseguenze: online la propria auto li fa vedere e sentire subito, mentre velocità e direzione le dice il server. */
function sfiora(c, race) {
  const l = [];
  tocchi(c, race, (pezzo, nx, ny, vx, vy, vn, forza, lato, struscia) => l.push({ pezzo, forza, lato, struscia, vx: vx / 45, vz: vy / 45 }));
  return l;
}
// I pezzi che l'auto tocca adesso e prima no.
function tocchi(c, race, fatto) {
  const R = race.regole3d, prima = c.tocca3d, ora = [], K = window.TTRCore, gx = Math.floor(c.x / CELLA), gy = Math.floor(c.y / CELLA);
  for (let i = gx - 1; i <= gx + 1; i++) for (let j = gy - 1; j <= gy + 1; j++) for (const n of R.celle[i + ':' + j] || []) {
    const q = R.pezzi[n];
    if (R.via[n] > race.time || !K.circleRotatedRect({ x: q[0], y: q[1] }, c, RAGGIO)) continue;
    ora.push(n);
    if (prima?.includes(n)) continue;
    const nx = q[2] / 100, ny = q[3] / 100, vx = Math.cos(c.a) * c.speed + (c.hitVX || 0) + (c.skidVX || 0);
    const vy = Math.sin(c.a) * c.speed + (c.hitVY || 0) + (c.skidVY || 0), vn = vx * nx + vy * ny, forza = Math.abs(vn);
    const lato = Math.sign(-Math.sin(c.a) * nx + Math.cos(c.a) * ny) || 1, struscia = forza < SOGLIA;
    fatto(n, nx, ny, vx, vy, vn, forza, lato, struscia);
  }
  c.tocca3d = ora.length ? ora : null;
}
function rallenta(c, k, t) {
  c.dynamicSlowFactor = c.dynamicSlowTime > 0 ? Math.min(c.dynamicSlowFactor ?? 1, k) : k;
  c.dynamicSlowTime = Math.max(c.dynamicSlowTime || 0, t);
}

/* RC25: ordinary ground on a verified local arm, never a bridge or a cut.
 * Three seconds to correct a mistake; up to six only with sustained progress
 * toward the same road. No phase/flags/position are modified by this timer.
 * The caller still rejects genuine cuts and table/shortcut falls separately. */
function roadReturn(c, dt, distance, limit) {
  if(distance<=limit||c.respawnGrace>0||c.onBridge||c.jump>0||c.boxTransit>0||c.tableFalling>0||c.bridgeFallAudit){c.rc25RoadReturn=null;return false;}
  const a=c.rc25RoadReturn??={elapsed:0,last:distance,mark:distance,lastGain:0,turn:false};
  a.elapsed+=dt;
  // A real improvement (>= 8 world units), not numerical jitter or oscillation.
  if(distance>a.mark)a.mark=distance;
  if(distance<=a.mark-8){a.mark=distance;a.lastGain=a.elapsed;a.turn=true;}
  if(distance-a.last>2)a.turn=false;
  a.last=distance;
  const returning=a.turn&&a.elapsed-a.lastGain<=.6;
  return a.elapsed>=3&&(!returning||a.elapsed>=6);
}
const ordinaryReturn = race => !!race?.regole3d && (!race.garagePilot || race.chatTracksV1) && !race.gardenPilot && !race.extraPilot && race.roadReturnV1===true && !race.tutorial && (race.careerParityV1||!race.proof && !race.certifiedCareer && !race.careerV2) && !race.r28?.cup;
/* Fuori pista: tre secondi per rientrare, uno solo se si è lontani. Il taglio vero e proprio lo giudica il gioco, come sempre. */
function fuori(c, near, dt, race) {
  if(race.garagePilot||race.gardenPilot||race.extraPilot)return false; // original circuit bridge and road audit decide recovery
  if(ordinaryReturn(race)){
    const expire=roadReturn(c,dt,near.orangeLine?0:near.distance,150);
    if(expire){c.rc25RoadReturn=null;race.regole3d.conti.fuori++;}
    return expire;
  }
  if (c.onBridge || c.jump > 0 || c.bridgeMissActive || c.bridgeLandingActive || c.respawnGrace > 0 || near.orangeLine || near.distance < 150) {
    c.fuori3d = 0;
    return false;
  }
  c.fuori3d = (c.fuori3d || 0) + dt * (near.distance > 262 ? 3 : 1);
  if (c.fuori3d < 3) return false;
  c.fuori3d = 0;
  race.regole3d.conti.fuori++;
  return true;
}
/* Appena ripartita l'auto è protetta per 1,1 secondi e in quel tempo il traguardo non conta. A gas pieno sono 260-290 pixel: chi ripartiva
 * più vicino alla linea perdeva il giro intero. Qui riparte 340 pixel prima. */
function ripartita(c, race) {
  if(race.garagePilot||race.gardenPilot||race.extraPilot)return false;
  const G = CIRCUITI[race.trackId].giro(), p = 1 - RINCORSA / G.lungo;
  if (!(c.p > p) || !c.flags.every(Boolean)) return false;
  const q = G.punto(p);
  Object.assign(c, { x: q.x, y: q.y, a: G.verso(p), p, lastP: p, routeStableP: p, auditP: p, lastCheckpoint: p });
  c.lastValidPosition = { ...c.lastValidPosition, x: q.x, y: q.y, a: c.a, p, flags: c.flags.slice() };
  return true;
}
/* Auto uguali nella stessa gara: il gioco dà una vernice diversa alle prime quattro. Dalla quinta, in 2D, la ricava dai fogli disegnati, che in 3D non si
 * caricano: qui sceglie la più lontana da quelle già in pista. Chi disegna l'auto, in gara e in classifica, legge sempre `variantAccent`. */
const VERNICI = ['#2263ed', '#f44a30', '#31c649', '#a930e5', '#ff981f', '#02c8d8', '#dfbd21', '#eb3d93', '#9ccd35'];
function tinte(race) {
  // New shared semantic palette: preserve the key chosen by duplicateArtPlan, even without sprite atlases.
  const plan=window.TTRResultVisuals?.paintColor;if(plan){for(const c of race.cars){const hex=plan(c.variantSprite);if(hex)c.variantAccent=hex;}return;}
  const usate = {}, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), fra = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
  for (const c of [...race.cars].sort((a, b) => a.id - b.id)) {
    const l = usate[c.profile.id] ??= [], stacca = v => Math.min(...l.map(u => fra(u, v)));
    if (l.length && stacca(c.variantAccent || c.profile.color) < 40) c.variantAccent = VERNICI.reduce((a, b) => stacca(b) > stacca(a) ? b : a);
    l.push(c.variantAccent || c.profile.color);
  }
}
const oltre = (c, race) => CIRCUITI[race.trackId].oltre(c);
/* Quello che sulla scrivania il gioco deve chiedere al 3D: chi giudica la strada, chi guida la CPU, se oltre il bordo c'è il vuoto, a che altezza sta chi
 * è sul righello, su quale piano sta una macchia d'olio. Per gli altri circuiti risponde il gioco. */
const di = (race, nome) => CIRCUITI[race.trackId]?.[nome];

window.TTRRegole3D = Object.freeze({ VIA, RINCORSA, supportato, testardo, ordinaryReturn, roadReturn, crea, apriCarriera, passo, segui, cordolo, sfiora, rumore, fuori, ripartita, tinte, oltre, di, ponte,
  mappa, pista, veste, tocca: segna, libera, schiva,
  pioggia: id => CIRCUITI[id].pioggia });
})();
