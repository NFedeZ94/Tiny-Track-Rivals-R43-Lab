/* Tiny Track Rivals — Desk Drift in 3D: che cosa regge un'auto e che cosa no. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`. Le misure, in pixel, stanno in `70a-cordoli-scrivania.js` e sono quelle che la scena disegna.
 *  - Dove finisce il legno si precipita sul pavimento e si riparte. Sgabello e righelli reggono per quanto si vedono.
 *  - La scorciatoia è un righello che scavalca un lago d'inchiostro. All'inizio un elastico teso lo tiene di lato, e chi arriva ci rimbalza.
 *  - Nell'inchiostro si affonda: un secondo e si riparte da prima del bivio.
 * Tutto il resto della strada lo giudica il gioco, come sempre (`TTRDeskRules.environment`). */
(() => {
'use strict';
const ORLO = 4, INVITO = 11, BASSO = 16, AFFONDA = 1.05, INDIETRO = .022;
const misure = () => window.TTRCordoli3D['desk-drift'];
const limita = (v, a, b) => Math.max(a, Math.min(b, v));
function dentro(L, x, y) {
  let si = false;
  for (let i = 0, j = L.length - 1; i < L.length; j = i++) {
    const [a, b] = L[i], [c, d] = L[j];
    if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) si = !si;
  }
  return si;
}
const nelLago = (x, y) => dentro(misure().lago, x, y);
const regge = (x, y) => dentro(misure().bordo, x, y) || window.TTRR45Desk.inRegion(x, y) && window.TTRR45Desk.support(x, y);
// Come nel gioco: ci si sta se il centro e almeno tre angoli su quattro hanno qualcosa sotto.
function precipita(c) {
  if (c.onBridge || c.jump > 0) return false;
  if (!regge(c.x, c.y)) return true;
  const cs = Math.cos(c.a), sn = Math.sin(c.a), l = (c.length || 45) * .38, w = (c.width || 35) * .38;
  let n = 0;
  for (const a of [l, -l]) for (const b of [w, -w]) if (regge(c.x + cs * a - sn * b, c.y + sn * a + cs * b)) n++;
  return n < 3;
}

/* Il righello. `t` va da 0 all'imbocco, a est, a 1 all'uscita; `v` è la distanza dall'asse. L'altezza è quella di `altoPonte` in pista.js. */
const dove = c => {
  const [x0, x1, y, mezza] = misure().righello;
  return { t: (x1 - c.x) / (x1 - x0), v: c.y - y, mezza, lungo: x1 - x0 };
};
function altezza(t) {
  const [x0, x1, , , alto, spesso] = misure().righello, L = x1 - x0, s = limita(t, 0, 1) * L;
  return spesso * limita(Math.min(s, L - s) / 13.5, 0, 1) + alto * Math.sin(Math.PI * s / L) ** 2;
}
const quota = c => c.onBridge ? altezza(dove(c).t) : 0;
let capi = null; // a che punto del giro stanno i due capi del righello
function fasi() {
  if (!capi) {
    const K = window.TTRCore, D = window.TTRDeskTrack, [x0, x1, y] = misure().righello;
    capi = [x1, x0].map(x => K.nearestTrack({ x, y }, D.points).p);
  }
  return capi;
}
function annota(race, c, kind) {
  const log = race.bridgeEvents ??= [];
  if (log.length < 256) log.push({ kind, car: c.id, t: +race.time.toFixed(3), x: +c.x.toFixed(1), y: +c.y.toFixed(1), p: c.p, track: 'desk-drift' });
  else race.bridgeEventsDropped = (race.bridgeEventsDropped || 0) + 1;
}
function affonda(c, race, SND) {
  const D = window.TTRDeskTrack, R = race.regole3d, safe = c.lastValidPosition, p = D.entry - INDIETRO, q = D.point(p);
  R.conti.inchiostro = (R.conti.inchiostro || 0) + 1;
  annota(race, c, 'tuffo');
  if (safe && safe.p > p && safe.p < D.exit) c.lastValidPosition = { ...safe, x: q.x, y: q.y, a: D.tangent(p), p };
  Object.assign(c, { tableFalling: AFFONDA, tableFallImpact: true, tableFallX: c.x, tableFallY: c.y, tableSpin: c.id % 2 ? 1.4 : -1.4, tuffo3d: race.time,
    onBridge: false, deskTry: false, jump: 0, jumpCd: .92, boost: 0, claw: 0, clawTarget: null, hitVX: 0, hitVY: 0, lapGateBlocked: true, routePinch: null,
    offtrackEntry: null, shortcutFailed: (c.shortcutFailed || 0) + 1 });
  if (c === race.player) SND?.sfx('tuffo');
  else c.deskRetryUntil = race.time + 5;
}

/* Una volta per passo e per auto, al posto di `TTRDeskRules.environment`. Falso quando l'auto non corre più: affonda, precipita o riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const q = dove(c), sopra = q.t >= 0 && q.t <= 1, [pe, pu] = fasi();
  if (!c.onBridge && race.regole3d.aperto && !(c.jump > 0) && sopra && Math.abs(q.v) <= q.mezza + INVITO && altezza(q.t) < BASSO) {
    Object.assign(c, { onBridge: true, shortcutEntered: (c.shortcutEntered || 0) + 1, offtrack: false, offtrackSeconds: 0, routePinch: null });
    annota(race, c, 'entry');
    if (c === race.player) SND?.sfx('righelloSu');
  }
  if (c.onBridge) {
    // chi sale con mezza auto viene accompagnato verso il centro finché il righello è basso; chi invece se ne va di lato non viene trattenuto
    const troppo = Math.abs(q.v) - (q.mezza - ORLO - 4), bassa = altezza(q.t) < BASSO, esce = Math.sign(q.v) * Math.sin(c.a) * c.speed > 75;
    if (troppo > 0 && bassa && !esce) c.y -= Math.sign(q.v) * Math.min(troppo, 150 * dt);
    const fuori = Math.abs(q.v) > (bassa ? q.mezza + INVITO : q.mezza - ORLO);
    if (!sopra || fuori && !nelLago(c.x, c.y)) {
      if (!sopra && q.t > 1) c.shortcutCompleted = (c.shortcutCompleted || 0) + 1;
      Object.assign(c, { onBridge: false, deskTry: false, routeStableP: q.t > .5 ? pu : pe });
      annota(race, c, 'exit');
      if (c === race.player) SND?.sfx('landing');
    } else if (fuori) { affonda(c, race, SND); return false; }
    else {
      const p = pe + (pu - pe) * limita(q.t, 0, 1);
      Object.assign(c, { routeStableP: p, routeDecision: 'righello-3d', offtrack: false, offtrackSeconds: 0, routePinch: null, bridgeOffSeconds: 0,
        deskPaper: false, routeResolvedNear: { x: c.x, y: c.y - q.v, distance: Math.abs(q.v), t: q.t, p, shortcut: true } });
      return true;
    }
  }
  if (!(c.jump > 0) && nelLago(c.x, c.y)) { affonda(c, race, SND); return false; }
  return strada(c, prima, dt, race, recover, SND);
}
/* La strada normale. Due cose del 2D qui non ci sono: la linea da cui il gioco crede che si salga sul ponte, a metà strada, e le graffette dipinte. */
function strada(c, prima, dt, race, recover, SND) {
  const D = window.TTRDeskTrack, linea = D.shortcutPoint(0).x - D.gate * D.shortcutLength;
  const old = prima.x >= linea - 1 && c.x <= linea + 1 ? { ...prima, x: Math.min(prima.x, linea - 1.5) } : prima;
  c.deskBridge = true;
  try { return window.TTRDeskRules.environment(c, old, dt, race, recover, SND); } finally { c.deskBridge = null; }
}
/* La CPU. Finché la scorciatoia è chiusa nessuno ci prova: chi arriva al bivio ha già deciso di no, ma solo per quel giro. Quando è aperta, dal bivio al
 * righello corre dritta: per il pilota è già sul ponte. */
function guida(c, race, s) {
  const DR = window.TTRDeskRules, D = window.TTRDeskTrack, p = c.routeStableP ?? c.p;
  if (!race.regole3d.aperto) {
    c.deskTry = false;
    if (p > D.entry - .05 && p < D.entry + .01) c.deskChoiceVisit = (race.elim?.round || 0) + ':' + c.lapsCompleted;
  }
  const q = dove(c), corre = !c.onBridge && c.deskTry && c.x < D.shortcutPoint(0).x + 30 && q.t < .1 && Math.abs(q.v) < q.mezza + 60;
  if (corre) c.onBridge = true;
  try { return DR.drive(c, race, s); } finally { if (corre) c.onBridge = false; }
}

/* Il pilota della CPU sul vuoto: una linea sola che passa in mezzo a righello, sgabello, righello. Quello del 2D segue il centro della strada, che taglia
 * l'angolo dello sgabello, e non guarda chi ha davanti: nella calca del primo giro qualcuno finiva di sotto. Qui si passa in fila: chi è dietro lascia
 * spazio a chi è davanti, CPU o persona che sia. Nessun aiuto alla macchina, solo dove mirare e quanto andare. */
const DAL = .07, AL = .2, PASSO_LINEA = 8;
let traccia = null;
function linea() {
  if (traccia) return traccia;
  const D = window.TTRDeskTrack, [, A, , B] = window.TTRR45Desk.solids, su = (o, d) => ({ x: o.x + Math.cos(o.a) * d, y: o.y + Math.sin(o.a) * d });
  const q = (x, y) => ({ x, y }), N = [D.point(DAL - .012), D.point(DAL), q(2623, 1912), q(2721, 1892), q(2797, 1845), su(A, -A.l / 2 - 38), su(A, -A.l / 2),
    su(A, 0), su(A, A.l / 2 - 14), q(2831, 1477), q(2873, 1436), su(B, -B.l / 2 + 4), su(B, 0), su(B, B.l / 2), q(3180, 1343), q(3255, 1335), q(3330, 1325),
    q(3398, 1292), D.point(.207), D.point(.216), D.point(.225), D.point(.234)];
  const cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t), fini = [];
  for (let i = 1; i < N.length - 2; i++) for (let k = 0; k < 24; k++) {
    const [a, b, c, d] = N.slice(i - 1, i + 3);
    fini.push([cr(a.x, b.x, c.x, d.x, k / 24), cr(a.y, b.y, c.y, d.y, k / 24)]);
  }
  const P = [fini[0]];
  for (const q of fini) while (Math.hypot(q[0] - P.at(-1)[0], q[1] - P.at(-1)[1]) >= PASSO_LINEA) {
    const u = P.at(-1), d = Math.hypot(q[0] - u[0], q[1] - u[1]);
    P.push([u[0] + (q[0] - u[0]) / d * PASSO_LINEA, u[1] + (q[1] - u[1]) / d * PASSO_LINEA]);
  }
  for (let k = 0; k < 14; k++) { // via gli spigoli dei nodi: chi misura le curve vedrebbe tornanti che non ci sono
    const V = P.map(q => q.slice());
    for (let i = 1; i < P.length - 1; i++) for (const j of [0, 1]) P[i][j] = (V[i - 1][j] + 2 * V[i][j] + V[i + 1][j]) / 4;
  }
  const limite = i => limita(i, 0, P.length - 1), punto = s => {
    const f = limita(s / PASSO_LINEA, 0, P.length - 1.001), i = Math.floor(f), [a, b] = [P[i], P[i + 1]], t = f - i;
    return { x: a[0] + (b[0] - a[0]) * t, y: a[1] + (b[1] - a[1]) * t };
  };
  const verso = s => { const i = Math.round(s / PASSO_LINEA), a = P[limite(i - 1)], b = P[limite(i + 1)]; return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  const vicino = c => {
    let k = 0, m = 1e9;
    P.forEach(([x, y], i) => { const d = (c.x - x) ** 2 + (c.y - y) ** 2; if (d < m) { m = d; k = i; } });
    const a = verso(k * PASSO_LINEA), dx = c.x - P[k][0], dy = c.y - P[k][1];
    return { s: k * PASSO_LINEA + dx * Math.cos(a) + dy * Math.sin(a), lato: dy * Math.cos(a) - dx * Math.sin(a), d: Math.sqrt(m) };
  };
  return traccia = { P, lungo: (P.length - 1) * PASSO_LINEA, punto, verso, vicino, stretto: vicino(su(A, -A.l / 2)).s, largo: vicino(su(B, B.l / 2)).s };
}
function pilota(c, race, factor) {
  const K = window.TTRCore, D = window.TTRDeskTrack, p = c.routeStableP ?? c.p;
  if (p < DAL || p > AL || c.onBridge || c.jump > 0 || c.reverseRecovery > 0) return null;
  // i meno bravi, dove si può cadere, alzano il piede
  const [livello, prudenza] = factor >= 1.1 ? [1, 999] : factor >= .95 ? [.95, 226] : [.87, 198];
  const L = linea(), q = L.vicino(c), v = Math.max(0, c.speed), sospeso = q.s > L.stretto - 110 && q.s < L.largo;
  if (q.d > 95) return null;
  const m = L.punto(q.s + limita(v * .2 + 16, 26, 62)), dove = Math.atan2(m.y - c.y, m.x - c.x);
  const va = Math.atan2(Math.sin(c.a) * v + (c.skidVY || 0), Math.cos(c.a) * v + (c.skidVX || 0));
  let tetto = K.r45CurveCap(f => L.punto(f * L.lungo), f => L.verso(f * L.lungo), q.s / L.lungo, v, c.profile, livello, L.lungo);
  if (sospeso) tetto = Math.min(tetto, prudenza, Math.abs(q.lato) > 14 ? Math.max(80, 220 - (Math.abs(q.lato) - 14) * 3.4) : 999);
  // in fila: chi è davanti detta il passo; affiancati prima del righello, passa chi è avanti
  for (const o of race.cars) {
    if (o === c || o.done || o.eliminated || o.tableFalling > 0 || Math.hypot(o.x - c.x, o.y - c.y) > 170) continue;
    const z = L.vicino(o), stacco = z.s - q.s, libero = stacco - (c.length + o.length) / 2;
    if (z.d > 60 || stacco <= 0 || stacco === 0 && o.id > c.id || q.s < L.stretto - 150) continue;
    if (libero < 60) tetto = Math.min(tetto, Math.max(45, Math.abs(o.speed) + (libero - 16) * 3.2));
  }
  const sterzo = K.angleDiff(dove, c.a) * 3.2 + (v > 35 ? K.angleDiff(dove, va) * .5 : 0), frena = v > tetto + 4;
  return { steer: limita(sterzo, -1, 1), pedal: frena, brake: false, gas: !frena };
}

/* Macchie d'inchiostro e palle di carta le decide il gioco. Due cadrebbero sul vuoto, dove qui non c'è niente su cui stare: si spostano sul legno.
 * La palla che partirebbe dal lago fa la strada al contrario, e ci finisce dentro. */
function eventi(race) {
  const s = race.environmentEvents, D = window.TTRDeskTrack, G = window.TTRR45Desk;
  if (!s?.defs) return false;
  const sta = (p, lato) => { const q = D.point(p), a = D.tangent(p); return { p, a, x: q.x - Math.sin(a) * lato, y: q.y + Math.cos(a) * lato }; };
  for (const d of s.defs) {
    if (G.inRegion(d.x, d.y) || !regge(d.x, d.y)) Object.assign(d, d.kind === 'ink' ? sta(.335, 57) : sta(.475, 0));
    if (d.kind === 'paper' && nelLago(d.x + Math.sin(d.a) * d.travel * .9, d.y - Math.cos(d.a) * d.travel * .9)) d.side = -1;
  }
  return true;
}

const solido = { solid: true, scenery: false, interactive: true };
const circuito = {
  // Quando il primo è a un quinto del secondo giro salta la puntina che tratteneva il righello: l'elastico lo tira e il righello scatta sopra il lago.
  // Gli stessi tempi stanno in `palco3d/desk-drift/pista.js` (SCATTO).
  durata: .95, suoni: [[0, 'puntina'], [.12, 'elastico'], [.5, 'righello']], cordolo: ['graffetta', 'graffette'],
  ogni: (race, R) => { R.eventi ||= eventi(race); },
  quando: race => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 && c.p > .19 && c.p < .9)),
  // Gomme, matite, evidenziatori e temperini del gioco restano dove sono; le graffette dipinte lasciano il posto ai cordoli.
  oggetti: (props, D) => [...props.filter(o => o.type !== 'desk-clip'),
    ...D.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    { type: 'palco-pila', x: D.pila[0], y: D.pila[1], r: D.pila[2], tall: true, ...solido }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  // All'ultimo giro si rovescia il portapenne, che resta coricato fuori dalla strada, e le matite ci rotolano attraverso.
  pioggia: { da: 1.93, x: 1740, y: 1850, crolla: .55, resta: () => { const [x, y, r] = misure().resta; return { x, y, r }; },
    suoni: [[0, 'graffetta'], [.22, 'graffetta'], [.62, 'barattolo'], [.8, 'matite'], [1.02, 'matite'], [1.3, 'matite'], [1.75, 'matita'],
      [2.2, 'matita']] },
  oltre: precipita, vuoto: true, ambiente, guida, pilota, quota,
  // Una macchia d'olio vale per chi sta sullo stesso piano: sul righello o sotto. Dove si passa uno alla volta la porta via il primo che ci scivola:
  // altrimenti chi cade riparte da lì davanti e ci ricasca finché non si asciuga.
  olio: { segna: (c, o) => { o.deskDeck = !!c.onBridge; }, stesso: (c, o) => !!o.deskDeck === !!c.onBridge,
    preso: (c, o) => { if (o.deskDeck || window.TTRR45Desk.inRegion(o.x, o.y)) o.t = Math.min(o.t, .35); } },
  giro: (D = window.TTRDeskTrack) => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRScrivania3D = Object.freeze({ circuito, ambiente, precipita, altezza, nelLago, regge, fasi, pilota, linea, eventi });
})();
