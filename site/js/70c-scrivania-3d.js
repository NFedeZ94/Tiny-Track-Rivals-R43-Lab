/* Tiny Track Rivals — Desk Drift in 3D: che cosa regge un'auto e che cosa no. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`, che corrono sulla mappa S3.1 del proprietario (`16c-desk-drift-s31.js`). Le misure della scena, in pixel, stanno
 * in `70a-cordoli-scrivania.js` e sono quelle che si vedono.
 *  - Dove finisce il legno si precipita sul pavimento e si riparte. Ripiani, passerella e righelli reggono per quanto si vedono.
 *  - La scorciatoia è un righello rigido su due rampe, sopra un lago d'inchiostro. All'inizio un elastico teso lo tiene di lato, e chi sale la rampa ci
 *    rimbalza.
 *  - Nell'inchiostro si affonda: un secondo e si riparte da prima del bivio.
 *  - Il cavo del mouse e l'anello elastico fanno fare un saltello; gomme, temperini e rotolo di nastro rispondono ognuno a modo suo.
 * Tutto il resto della strada lo giudica il gioco, come sempre (`TTRDeskRules.environment`). */
(() => {
'use strict';
const { track: D, desk: G, play: C, rules: DR } = window.TTRDeskS31;
const ORLO = 4, INVITO = 11, BASSO = 16, AFFONDA = 1.05, INDIETRO = .022;
const misure = () => window.TTRCordoli3D['desk-drift'];
const limita = (v, a, b) => Math.max(a, Math.min(b, v));

/* Due mappe per lo stesso circuito. La S3.1 la usano le gare 3D; 2D, Carriera, prova a tempo e online restano su quella di prima finché non passano al 3D.
 * Il gioco chiede la pista per nome (`window.TTRDeskTrack`), quindi la scelta è una sola, qui, e si rifà ogni volta che si prepara una gara. */
const VISTE = window.TTRDeskVisuals;
const VECCHIA = { TTRDeskTrack: window.TTRDeskTrack, TTRR45Desk: window.TTRR45Desk, TTRDeskRules: window.TTRDeskRules, TTRDeskPlay: undefined,
  TTRDeskVisuals: VISTE };
// Mentre si corre in 3D il mondo in 2D non si disegna: il disegno di prima stenderebbe la strada vecchia sotto gli oggetti nuovi.
const NUOVA = { TTRDeskTrack: D, TTRR45Desk: G, TTRDeskRules: DR, TTRDeskPlay: C,
  TTRDeskVisuals: Object.freeze(Object.create(VISTE || null, { render: { value() {} } })) };
let spogliata = null;
const pista = nuova => (nuova ? NUOVA : VECCHIA).TTRDeskTrack;
function mappa(nuova) {
  veste(false);
  Object.assign(window, nuova ? NUOVA : VECCHIA);
  return pista(nuova);
}
/* Se il telefono perde WebGL a metà gara, la stessa gara prosegue in 2D: per quella gara serve il disegno di questa mappa (`16d-desk-drift-s31-2d.js`). */
function veste(si) {
  const V = window.TTRDeskS31Veste;
  if (si && V && !spogliata) {
    spogliata = Object.fromEntries(Object.keys(V).map(k => [k, window[k]]));
    Object.assign(window, V);
  } else if (!si && spogliata) {
    Object.assign(window, spogliata);
    spogliata = null;
  }
}

function dentro(L, x, y) {
  let si = false;
  for (let i = 0, j = L.length - 1; i < L.length; j = i++) {
    const [a, b] = L[i], [c, d] = L[j];
    if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) si = !si;
  }
  return si;
}
const nelLago = (x, y) => dentro(misure().lago, x, y);
const regge = (x, y) => x < D.layout.desk ? G.support(x, y) : dentro(misure().bordo, x, y);
// Come nel gioco: ci si sta se il centro e almeno tre angoli su quattro hanno qualcosa sotto.
function precipita(c) {
  if (c.onBridge || c.jump > 0) return false;
  if (!regge(c.x, c.y)) return true;
  const cs = Math.cos(c.a), sn = Math.sin(c.a), l = (c.length || 45) * .38, w = (c.width || 35) * .38;
  let n = 0;
  for (const a of [l, -l]) for (const b of [w, -w]) if (regge(c.x + cs * a - sn * b, c.y + sn * a + cs * b)) n++;
  return n < 3;
}

/* Il righello e le sue rampe. `s` va da 0, al piede della rampa di destra da cui si sale, a `lungo`, al piede dell'altra; `v` è la distanza dall'asse,
 * `k` quella dal piede più vicino. L'altezza è quella di `altoPonte` in pista.js. */
function dove(c) {
  const [x0, x1, y, riga, alto, salita] = misure().righello, [largo, rampa] = misure().rampa, lungo = x1 - x0, s = x1 - c.x, k = Math.min(s, lungo - s);
  return { s, k, v: c.y - y, lungo, riga, salita, rampa, mezza: k < rampa ? largo : riga, alta: alto * limita(k / salita, 0, 1) };
}
const quota = c => c.onBridge ? dove(c).alta : 0;
let capi = null; // a che punto del giro stanno i due piedi
function fasi() {
  const [x0, x1, y] = misure().righello;
  return capi ??= [x1, x0].map(x => window.TTRCore.nearestTrack({ x, y }, D.points).p);
}
function annota(race, c, kind) {
  const log = race.bridgeEvents ??= [];
  if (log.length < 256) log.push({ kind, car: c.id, t: +race.time.toFixed(3), x: +c.x.toFixed(1), y: +c.y.toFixed(1), p: c.p, track: 'desk-drift' });
  else race.bridgeEventsDropped = (race.bridgeEventsDropped || 0) + 1;
}
function affonda(c, race, SND) {
  const R = race.regole3d, safe = c.lastValidPosition, p = D.entry - INDIETRO, q = D.point(p);
  R.conti.inchiostro = (R.conti.inchiostro || 0) + 1;
  annota(race, c, 'tuffo');
  if (safe && safe.p > p && safe.p < D.exit) c.lastValidPosition = { ...safe, x: q.x, y: q.y, a: D.tangent(p), p };
  Object.assign(c, { tableFalling: AFFONDA, tableFallImpact: true, tableFallX: c.x, tableFallY: c.y, tableSpin: c.id % 2 ? 1.4 : -1.4, tuffo3d: race.time,
    onBridge: false, riga3d: null, deskTry: false, jump: 0, jumpCd: .92, boost: 0, claw: 0, clawTarget: null, hitVX: 0, hitVY: 0, lapGateBlocked: true,
    routePinch: null, offtrackEntry: null, shortcutFailed: (c.shortcutFailed || 0) + 1 });
  if (c === race.player) SND?.sfx('tuffo');
  else c.deskRetryUntil = race.time + 5;
}

/* Una volta per passo e per auto, al posto di `TTRDeskRules.environment`. Falso quando l'auto non corre più: affonda, precipita o riparte.
 * `onBridge` vale sulle rampe e sul righello. `riga3d` dice da che parte si è saliti e se si è arrivati sul righello. */
function ambiente(c, prima, dt, race, recover, SND) {
  saltello(c, prima, dt, race, SND);
  const q = dove(c), [pe, pu] = fasi(), aperto = race.regole3d.aperto, est = q.s < q.lungo / 2;
  if (!c.onBridge && !(c.jump > 0) && q.k >= 0 && Math.abs(q.v) <= q.mezza + INVITO && q.alta < BASSO) {
    Object.assign(c, { onBridge: true, riga3d: { est, su: false }, offtrack: false, offtrackSeconds: 0, routePinch: null });
  }
  if (c.onBridge) {
    // sulla rampa chi sale con mezza auto viene accompagnato verso il centro; chi invece se ne va di lato non viene trattenuto
    const troppo = Math.abs(q.v) - (q.riga - ORLO - 4), esce = Math.sign(q.v) * Math.sin(c.a) * c.speed > 75;
    if (troppo > 0 && q.k < q.salita && !esce) c.y -= Math.sign(q.v) * Math.min(troppo, 150 * dt);
    if (q.k > q.salita && c.riga3d && !c.riga3d.su && aperto) {
      c.riga3d.su = true;
      c.shortcutEntered = (c.shortcutEntered || 0) + 1;
      annota(race, c, 'entry');
      if (c === race.player) SND?.sfx('righelloSu');
    }
    const lato = Math.abs(q.v) > (q.alta < BASSO ? q.mezza + INVITO : q.mezza - ORLO), vuoto = !aperto && q.k > q.rampa;
    if ((lato || vuoto) && nelLago(c.x, c.y)) { affonda(c, race, SND); return false; }
    if (q.k < 0 || lato) {
      if (q.s > q.lungo && c.riga3d?.est && c.riga3d.su) {
        c.shortcutCompleted = (c.shortcutCompleted || 0) + 1;
        annota(race, c, 'exit');
        if (c === race.player) SND?.sfx('landing');
      }
      Object.assign(c, { onBridge: false, riga3d: null, deskTry: false, routeStableP: est ? pe : pu });
    } else {
      const p = aperto ? pe + (pu - pe) * limita(q.s / q.lungo, 0, 1) : est ? pe : pu;
      Object.assign(c, { routeStableP: p, routeDecision: 'righello-3d', offtrack: false, offtrackSeconds: 0, routePinch: null, bridgeOffSeconds: 0,
        deskPaper: false, routeResolvedNear: { x: c.x, y: c.y - q.v, distance: Math.abs(q.v), t: q.s / q.lungo, p, shortcut: true } });
      return true;
    }
  }
  if (!(c.jump > 0) && nelLago(c.x, c.y)) { affonda(c, race, SND); return false; }
  return strada(c, prima, dt, race, recover, SND);
}
/* La strada normale. Due cose del 2D qui non ci sono: la linea da cui il gioco crede che si salga sul ponte, a metà strada, e le graffette dipinte. */
function strada(c, prima, dt, race, recover, SND) {
  const linea = D.shortcutPoint(0).x - D.gate * D.shortcutLength;
  const old = prima.x >= linea - 1 && c.x <= linea + 1 ? { ...prima, x: Math.min(prima.x, linea - 1.5) } : prima;
  c.deskBridge = true;
  try { return DR.environment(c, old, dt, race, recover, SND); } finally { c.deskBridge = null; }
}
/* Le rampe di fianco e da dietro sono pareti, dove sono più alte di BASSO: l'angolo dell'auto che entra di più viene spinto fuori. Restituisce il punto. */
function fianco(c, risolvi) {
  if (c.onBridge || c.jump > 0 || c.tableFalling > 0) return null;
  const [x0, x1, y, , alto, salita] = misure().righello, [largo, rampa] = misure().rampa, piede = BASSO / alto * salita;
  const cs = Math.cos(c.a), sn = Math.sin(c.a), hl = c.length / 2, hw = c.width / 2;
  for (const [da, a] of [[x1 - rampa, x1 - piede], [x0 + piede, x0 + rampa]]) {
    if (c.x < da - 60 || c.x > a + 60 || Math.abs(c.y - y) > largo + 60) continue;
    let peggio = null;
    for (const [f, s] of [[hl, hw], [hl, -hw], [-hl, hw], [-hl, -hw], [0, 0]]) {
      const X = c.x + cs * f - sn * s, Y = c.y - y + sn * f + cs * s;
      if (X <= da || X >= a || Math.abs(Y) >= largo) continue;
      const e = [[largo - Math.abs(Y), 0, Math.sign(Y) || 1], [X - da, -1, 0], [a - X, 1, 0]].sort((i, j) => i[0] - j[0])[0];
      if (!peggio || e[0] > peggio.e[0]) peggio = { e, X, Y };
    }
    if (!peggio) continue;
    const { e: [d, nx, ny], X, Y } = peggio, o = { type: 'palco-rampa', x: X + nx * (d - 20), y: y + Y + ny * (d - 20), r: 20, solid: true };
    if (risolvi(c, o)) return o;
  }
  return null;
}

/* Il cavo del mouse e l'anello elastico: le ruote davanti li toccano e l'auto fa un saltello. Contatti e altezze sono quelli della mappa. */
function saltello(c, prima, dt, race, SND) {
  if (c.respawnGrace > 0) { c.d4 = null; return; }
  const cavo = c.d4?.cable || 0, anello = c.d4?.band || 0;
  C.step(c, prima.x, prima.y, dt);
  if (!c.d4 || c !== race.player) return;
  if (c.d4.cable > cavo) SND?.sfx('cavo');
  else if (c.d4.band > anello) SND?.sfx('anello');
}
/* La risposta dei materiali: il rotolo di nastro scappa via, le gomme ferme ributtano indietro, i temperini fermano. Niente per gli altri oggetti. */
const MATERIALI = { 'desk-tape': 'nastro', 'desk-eraser': 'gomma', 'desk-sharpener': 'temperino' };
function urto(c, o, race, SND) {
  const suono = MATERIALI[o.type];
  if (!suono || o.movable && o.type !== 'desk-tape' || !o.solid || c.onBridge || c.jump > 0) return undefined;
  const v = Math.abs(c.speed), hit = C.hit(c, o);
  // S3.1 Career replaces the removed painted paper clips with actual material contacts.
  if (hit && race.mode === 'career' && c === race.player) c.deskObstacleHits = (c.deskObstacleHits || 0) + 1;
  if (hit && c === race.player && v > 40 && !(race.time - c.suono3d < .25)) SND?.sfx(suono);
  if (hit) c.suono3d = race.time;
  return hit;
}

/* La CPU. Finché la scorciatoia è chiusa nessuno ci prova; chi arriva al bivio quando si è appena aperta fa ancora in tempo a scegliere. Il pilota crede
 * di essere sul ponte solo se ci sta andando davvero: chi sfiora la rampa facendo la curva resta sulla sua strada. */
function guida(c, race, s) {
  const p = c.routeStableP ?? c.p, q = dove(c), era = c.onBridge, visita = c.deskChoiceVisit, chiuso = !race.regole3d.aperto;
  if (chiuso) {
    c.deskTry = false;
    c.deskChoiceVisit = (race.elim?.round || 0) + ':' + c.lapsCompleted;
  }
  c.onBridge = era ? !!c.deskTry || q.k > q.salita : c.deskTry && q.s > -115 && q.s < q.lungo * .1 && Math.abs(q.v) < q.riga + 60;
  try { return DR.drive(c, race, s); } finally {
    c.onBridge = era;
    if (chiuso && (p < D.entry - .012 || p > D.entry + .01)) c.deskChoiceVisit = visita;
  }
}

/* Il pilota della CPU su righelli, ripiani e passerella: segue il centro della strada, frena prima delle due svolte e passa in fila. Chi è dietro lascia
 * spazio a chi è davanti, CPU o persona che sia: nella calca del primo giro qualcuno finiva di sotto. Quello della mappa (`desk.plan`) a Difficile prova
 * dieci manovre per volta, cinque millesimi di secondo per auto: troppo per un telefono con sette CPU insieme. Nessun aiuto alla macchina. */
const DAL = D.offsets.first - 300, AL = D.offsets.second + 60;
function pilota(c, race, factor) {
  const K = window.TTRCore, p = c.routeStableP ?? c.p, qui = p * D.length;
  if (qui < DAL || qui > AL || c.onBridge || c.jump > 0 || c.reverseRecovery > 0) return null;
  // i meno bravi, dove si può cadere, alzano il piede
  const [livello, prudenza] = factor >= 1.1 ? [1, 999] : factor >= .95 ? [.94, 236] : [.86, 204], v = Math.max(0, c.speed), sospeso = qui > DAL + 190;
  const m = D.point((qui + limita(v * .2 + 16, 26, 64)) / D.length), mira = Math.atan2(m.y - c.y, m.x - c.x), n = K.nearestTrackWindow(c, D.points, p, .025);
  const va = Math.atan2(Math.sin(c.a) * v + (c.skidVY || 0), Math.cos(c.a) * v + (c.skidVX || 0)), a = D.tangent(n.p);
  const lato = Math.abs((c.y - n.y) * Math.cos(a) - (c.x - n.x) * Math.sin(a));
  let tetto = K.r45CurveCap(D.point, D.tangent, p, v, c.profile, livello, D.length);
  if (sospeso) tetto = Math.min(tetto, prudenza, lato > 20 ? Math.max(80, 230 - (lato - 20) * 3.4) : 999);
  // in fila: chi è davanti detta il passo; affiancati prima del righello, passa chi è avanti
  for (const o of race.cars) {
    if (o === c || o.done || o.eliminated || o.tableFalling > 0 || Math.hypot(o.x - c.x, o.y - c.y) > 170) continue;
    const stacco = (o.routeStableP ?? o.p) * D.length - qui, libero = stacco - (c.length + o.length) / 2;
    if (stacco < 0 || stacco === 0 && o.id > c.id || libero > 60) continue;
    tetto = Math.min(tetto, Math.max(45, Math.abs(o.speed) + (libero - 16) * 3.2));
  }
  const sterzo = K.angleDiff(mira, c.a) * 3.2 + (v > 35 ? K.angleDiff(mira, va) * .5 : 0), frena = v > tetto + 4;
  return { steer: limita(sterzo, -1, 1), pedal: frena, brake: false, gas: !frena };
}

/* Macchie d'inchiostro e palle di carta le decide il gioco; dove cadono lo dice la mappa (tabelle di `desk-d4.js`): sempre sul legno, mai sui passaggi. */
const INCHIOSTRO = { .16: .137, .21: .072, .46: .46, .585: .51, .685: .566, .785: .942, .885: .055 };
const CARTA = { .12: .088, .27: .445, .39: .483, .55: .548, .67: .411, .82: .916, .91: .972 }, A_DESTRA = [.21, .585, .785, .885];
function eventi(race) {
  const s = race.environmentEvents;
  if (!s?.defs) return false;
  for (const d of s.defs) {
    const p = (d.kind === 'ink' ? INCHIOSTRO : CARTA)[d.p];
    if (p === undefined) continue;
    const lato = d.kind === 'ink' ? A_DESTRA.includes(d.p) ? 57 : -57 : 0, q = D.point(p), a = D.tangent(p);
    Object.assign(d, { p, a, x: q.x - Math.sin(a) * lato, y: q.y + Math.cos(a) * lato });
  }
  return true;
}

const solido = { solid: true, scenery: false, interactive: true };
const circuito = {
  // Quando il primo del secondo giro è in vista del bivio salta la puntina che tratteneva il righello: l'elastico lo tira e il righello cade sulle rampe.
  // Gli stessi tempi stanno in `palco3d/desk-drift/pista.js` (SCATTO).
  durata: .95, suoni: [[0, 'puntina'], [.12, 'elastico'], [.5, 'righello']], cordolo: ['graffetta', 'graffette'],
  ogni: (race, R) => { R.eventi ||= eventi(race); },
  quando: race => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 && c.p > .195 && c.p < .9)),
  // Gomme, matite, evidenziatori, temperini e nastro del gioco restano dove sono; le graffette dipinte lasciano il posto ai cordoli.
  oggetti: (props, M) => [...props.filter(o => o.type !== 'desk-clip'),
    ...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    ...[M.righello[0] + M.rampa[1] / 2, M.righello[1] - M.rampa[1] / 2].map(x => ({ type: 'palco-rampa', x, y: M.righello[2],
      r: Math.hypot(M.rampa[0], M.rampa[1] / 2), ...solido, solid: false })),
    { type: 'palco-pila', x: M.pila[0], y: M.pila[1], r: M.pila[2], tall: true, ...solido }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  // All'ultimo giro si rovescia il portapenne, che resta coricato fuori dalla strada, e le matite ci rotolano attraverso.
  pioggia: { da: 1.938, x: 2190, y: 1850, crolla: .55, resta: () => { const [x, y, r] = misure().resta; return { x, y, r }; },
    suoni: [[0, 'graffetta'], [.22, 'graffetta'], [.62, 'barattolo'], [.8, 'matite'], [1.02, 'matite'], [1.3, 'matite'], [1.75, 'matita'],
      [2.2, 'matita']] },
  oltre: precipita, vuoto: true, ambiente, guida, pilota, quota, urto, fianco,
  // Una macchia d'olio vale per chi sta sullo stesso piano: sul righello o sotto. Dove si passa uno alla volta la porta via il primo che ci scivola:
  // altrimenti chi cade riparte da lì davanti e ci ricasca finché non si asciuga.
  olio: { segna: (c, o) => { o.deskDeck = !!c.onBridge; }, stesso: (c, o) => !!o.deskDeck === !!c.onBridge,
    preso: (c, o) => { if (o.deskDeck || G.inRegion(o.x, o.y)) o.t = Math.min(o.t, .35); } },
  // La CPU sta alla larga dall'orlo dei tavoli e dall'inchiostro, anche quando deve schivare qualcuno.
  traiettoria: { regge: (x, y) => regge(x, y) && !nelLago(x, y), sponda: 30, orlo: 0, ritmo: .98 },
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRScrivania3D = Object.freeze({ circuito, mappa, pista, veste, ambiente, precipita, dove, nelLago, regge, fasi, fianco, urto, guida, pilota, eventi });
})();
