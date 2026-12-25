/* Tiny Track Rivals — Bagno Sprint in 3D: che cosa regge un'auto e che cosa no. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`, che corrono sulla mappa finale R5-G4.1 del proprietario (`17c-bagno-sprint-g41.js`). Le misure della scena, in
 * pixel, stanno in `70a-cordoli-bagno.js` e sono quelle che si vedono.
 *  - La scorciatoia è un ponte di schiuma sull'acqua. All'inizio non c'è, e una papera di gomma sbarra l'imbocco: chi ci va contro rimbalza.
 *  - Nell'acqua si affonda: un secondo e si riparte; chi ci è caduto dalla schiuma riparte da prima del bivio.
 *  - Sullo spazzolino si sta finché ce n'è: di lato si cade sulle piastrelle e si riparte da prima della rampa, che ha due guide a imbuto.
 *  - In fondo c'è la parete con lo specchio; davanti il ripiano finisce e si riparte.
 * Tutto il resto della strada (progressi, taglio curva, spugna, cotone, pozza, salti, ingresso e uscita dalla schiuma) lo giudica la mappa, come sempre:
 * `environment` in 17c. */
(() => {
'use strict';
const { track: D, rules: DR } = window.TTRBathG41, K = window.TTRCore;
// Pixel e secondi. BASSO: sotto questa altezza dallo spazzolino si scende e si sale anche di lato. ORLO: quanto può sporgere il centro dell'auto, un filo
// più di quanto la mappa lascia dopo una botta (`softenContact`). FIANCO: mezza larghezza di un'auto. RIVA: si affonda quando il centro dell'auto è
// dentro l'acqua di tanto.
const BASSO = 16, ORLO = 9, INVITO = 11, FIANCO = 18, RIVA = 14, AFFONDA = 1.05, CADUTA = .95, INDIETRO = .031;
const misure = () => window.TTRCordoli3D['bagno-sprint'];

// Le due mappe di questo circuito (`mappa` in 70-regole-3d.js). Mentre si corre in 3D il mondo in 2D non si disegna.
const VISTE = window.TTRBathVisuals;
const mappe = { pista: 'TTRBathTrack', veste: 'TTRBathG41Veste',
  prima: { TTRBathTrack: window.TTRBathTrack, TTRBathRules: window.TTRBathRules, TTRBathVisuals: VISTE },
  poi: { TTRBathTrack: D, TTRBathRules: DR, TTRBathVisuals: Object.freeze(Object.create(VISTE || null, { render: { value() {} } })) } };

/* --- L'acqua. La schiuma regge solo quando il ponte è finito; i suoi due capi poggiano sulla ceramica, fuori dall'acqua, e ci sono sempre. */
function nellAcqua(x, y) {
  const [X, Y, r] = misure().acqua;
  return Math.hypot(x - X, y - Y) < r - RIVA;
}
function bagnato(c, race) {
  if (c.jump > 0 || !nellAcqua(c.x, c.y)) return false;
  const q = D.shortcutNearest(c);
  return !race.regole3d.aperto || q.distance > D.shortcutHalfAt(q.t) + 10;
}
function annota(race, c, kind) {
  const log = race.bridgeEvents ??= [];
  if (log.length < 256) log.push({ kind, car: c.id, t: +race.time.toFixed(3), x: +c.x.toFixed(1), y: +c.y.toFixed(1), p: c.p, track: 'bagno-sprint' });
  else race.bridgeEventsDropped = (race.bridgeEventsDropped || 0) + 1;
}
const GIU = { boost: 0, claw: 0, clawTarget: null, jump: 0, jumpCd: .92, hitVX: 0, hitVY: 0, lapGateBlocked: true, routePinch: null, offtrackEntry: null,
  onBridge: false, deskTry: false, bathChoicePending: false, bathBrushOff: 0, bathBrush: false, spazzola3d: false };
function affonda(c, race, SND) {
  const safe = c.lastValidPosition, p = D.entry - INDIETRO, q = D.point(p), ponte = c.onBridge, conti = race.regole3d.conti;
  conti.acqua = (conti.acqua || 0) + 1;
  annota(race, c, 'tuffo');
  if (safe && ponte) c.lastValidPosition = { ...safe, x: q.x, y: q.y, a: D.tangent(p), p };
  if (ponte) c.shortcutFailed = (c.shortcutFailed || 0) + 1;
  Object.assign(c, GIU, { tableFalling: AFFONDA, tableFallImpact: true, tableFallX: c.x, tableFallY: c.y, tableSpin: c.id % 2 ? 1.4 : -1.4,
    tuffo3d: race.time, deskChoiceVisit: (race.elim?.round || 0) + ':' + c.lapsCompleted });
  if (c === race.player) SND?.sfx('tuffo');
}

/* --- Lo spazzolino. `u` va da 0 a 1 lungo il passaggio della mappa e la rampa comincia poco prima; `v` è la distanza dall'asse, positiva a destra; `mezza`
 * quanto è largo lì, `alta` la quota. Le fette le scrive la scena. */
function dove(c) {
  const F = misure().spazzolino, q = D.brushContact(c), m = q.u * 1000, N = F.length - 1;
  if (m <= F[0][0] || m >= F[N][0]) return { u: q.u, v: q.side, mezza: F[m >= F[N][0] ? N : 0][1], alta: 0, lungo: false };
  let i = 1;
  while (F[i][0] < m) i++;
  const [a, l, h] = F[i - 1], [b, L, H] = F[i], k = (m - a) / (b - a);
  return { u: q.u, v: q.side, mezza: l + (L - l) * k, alta: h + (H - h) * k, lungo: true };
}
// Quota di chi ci sta sopra, per decidere se due auto si toccano. Sulla schiuma si è alla quota della strada.
const quota = c => c.spazzola3d ? dove(c).alta : 0;
const ASSE = Math.atan2(D.brush.Q.y - D.brush.P.y, D.brush.Q.x - D.brush.P.x);
function scosta(c, v) {
  c.x -= Math.sin(ASSE) * v;
  c.y += Math.cos(ASSE) * v;
}
function precipita(c, race) {
  const conti = race.regole3d.conti;
  conti.spazzolino = (conti.spazzolino || 0) + 1;
  annota(race, c, 'spazzolino');
  Object.assign(c, GIU, { tableFalling: CADUTA, tableFallImpact: false, tableFallX: c.x, tableFallY: c.y, tableSpin: c.id % 2 ? 1.8 : -1.8,
    tuffo3d: null });
  if (c !== race.player) Object.assign(c, { bathRejoinUntil: race.time + CADUTA + 5, aiPassUntil: 0, aiPassCooldown: race.time + CADUTA + 5 });
}
/* Una volta per passo e per auto; falso quando si cade. `spazzola3d` dice chi c'è sopra: per chi è rimasto giù, di fianco, è una parete. */
function spazzolino(c, dt, race) {
  const q = dove(c), largo = Math.abs(q.v), lato = Math.sign(q.v) || 1;
  if (!q.lungo || largo > 260) { c.spazzola3d = false; return true; }
  if (c.jump > 0) return true;
  if (!c.spazzola3d) {
    if (q.alta >= BASSO && largo < q.mezza + FIANCO) scosta(c, lato * (q.mezza + FIANCO - largo));
    if (q.alta >= BASSO || largo > q.mezza + INVITO) return true;
    c.spazzola3d = true;
  }
  if (q.u < misure().guide) { // la rampa a imbuto: contro la guida si striscia, e l'auto si raddrizza
    const troppo = largo - q.mezza + FIANCO - 4;
    if (troppo > 0) {
      scosta(c, -lato * troppo);
      if (lato * Math.sin(c.a - ASSE) * c.speed > 0) c.a += K.angleDiff(ASSE, c.a) * Math.min(1, dt * 4);
    }
    return true;
  }
  if (largo <= q.mezza + ORLO) return true;
  c.spazzola3d = false;
  if (q.alta < BASSO) return true;
  precipita(c, race);
  return false;
}

/* --- La strada. Falso quando l'auto non corre più: affonda, cade o riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const muro = misure().piano[1] + FIANCO;
  if (c.y < muro) { // la parete in fondo
    c.y = muro;
    if (Math.sin(c.a) * c.speed + (c.hitVY || 0) < 0) { c.speed *= .7; c.hitVY = 60; }
  }
  if (!spazzolino(c, dt, race)) return false;
  if (bagnato(c, race)) { affonda(c, race, SND); return false; }
  /* Finché il ponte non c'è, chi è all'imbocco vale come appena ripartito: la mappa così non lo fa entrare nella scorciatoia. Ha tre secondi per tornare in
   * strada, come su ogni circuito visto in 3D. */
  const q = D.shortcutNearest(c), fermo = !race.regole3d.aperto && !c.onBridge && q.t < .3 && q.distance < 100, grazia = c.respawnGrace || 0;
  if (fermo) {
    if (window.TTRRegole3D.fuori(c, K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), dt, race)) { recover(c, 'fuori-3d'); return false; }
    c.respawnGrace = Math.max(grazia, .5);
  }
  const finta = c.respawnGrace, corre = DR.environment(c, prima, dt, race, (x, perche) => esce(x, perche, race, recover, SND), SND);
  if (fermo && c.respawnGrace === finta) c.respawnGrace = grazia;
  return corre;
}
/* Quello che per la mappa è un'uscita di strada. Dai due capi della schiuma, che poggiano sulla ceramica, si scende e basta: in fondo al ponte è anzi il
 * modo più svelto di tornare in strada, e la scorciatoia vale come finita. */
function esce(c, perche, race, recover, SND) {
  if (perche === 'bath-water' || perche === 'bath-shortcut-fall' && nellAcqua(c.x, c.y)) { affonda(c, race, SND); return; }
  if (perche !== 'bath-shortcut-fall') { recover(c, perche); return; }
  const fine = D.shortcutNearest(c).t > .5;
  Object.assign(c, { onBridge: false, bridgeOffSeconds: 0, deskTry: false, routePinch: null, offtrackSeconds: 0,
    shortcutFailed: c.shortcutFailed - 1, shortcutCompleted: (c.shortcutCompleted || 0) + (fine ? 1 : 0),
    routeStableP: K.nearestTrackWindow(c, D.points, fine ? D.exit : D.entry, .05).p });
  if (fine && c === race.player) SND?.sfx('landing');
}

/* La CPU. Finché la scorciatoia è chiusa nessuno ci prova; chi arriva al bivio quando si è appena aperta fa ancora in tempo a scegliere. */
function guida(c, race, s) {
  const p = c.routeStableP ?? c.p, visita = c.deskChoiceVisit, chiuso = !race.regole3d.aperto;
  if (chiuso) Object.assign(c, { deskTry: false, bathChoicePending: false, deskChoiceVisit: (race.elim?.round || 0) + ':' + c.lapsCompleted });
  try { return DR.drive(c, race, s); } finally {
    if (chiuso && (p < D.entry - .012 || p > D.entry + .01)) c.deskChoiceVisit = visita;
  }
}

/* Il sapone lo decide il gioco; dove cade lo dice la mappa. Uno dei due punti è l'asciugamano da cui si salta: qui cade più avanti, sulle piastrelle. */
const SAPONE = { .82: .878 };
function eventi(race) {
  const s = race.environmentEvents;
  if (!s?.defs) return false;
  for (const d of s.defs) {
    const p = d.kind === 'soap' && SAPONE[d.p];
    if (!p) continue;
    const q = D.point(p), a = D.tangent(p);
    Object.assign(d, { p, a, x: q.x + Math.sin(a) * 42, y: q.y - Math.cos(a) * 42 });
  }
  return true;
}

// Dove la CPU non passa volentieri: spugna, cotone e pozza rallentano.
const molli = [D.sponge, ...D.cotton, ...D.puddles].map(({ x, y, a, rx, ry }) => ({ x, y, a, rx, ry }));
// Quanto ci sta un'auto: tutto, tranne l'acqua e, di fianco allo spazzolino, il vuoto.
function regge(x, y) {
  if (nellAcqua(x, y)) return false;
  const q = dove({ x, y });
  return !q.lungo || Math.abs(q.v) > 260 || Math.abs(q.v) < q.mezza;
}

/* La strada di chi prende la schiuma, per il pilota della CPU: quella di sempre fino in vista del bivio, il ponte, poi la ceramica asciutta fino a ritrovare
 * la strada dopo il tornante. Un punto ogni cento pixel circa, uniti da una curva morbida e riletti a distanze uguali; `p` è il punto del giro. */
let corto = null;
function giroCorto() {
  if (corto) return corto;
  const nodi = [], sulPonte = t => D.entry + (D.exit - D.entry) * t;
  for (let p = .757; p < 1.476; p += .0125) nodi.push({ ...D.point(p), p });
  nodi.push({ x: 2540, y: 1418, p: 1.4905 });
  for (const t of [.07, .15, .22, .3, .38, .46, .54, .62, .7, .77]) nodi.push({ ...D.shortcutPoint(t), p: 1 + sulPonte(t) });
  nodi.push({ x: 1458, y: 1462, p: 1.7 }, { x: 1385, y: 1503, p: 1.742 }, { x: 1290, y: 1514, p: 1.749 });
  const punti = [], N = nodi.length;
  nodi.forEach((_, i) => {
    const [a, b, c, d] = [-1, 0, 1, 2].map(j => nodi[K.mod(i + j, N)]), dopo = c.p < b.p ? c.p + 1 : c.p;
    for (let j = 0; j < 16; j++) {
      const t = j / 16, u = t * t, w = u * t;
      const f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * w);
      punti.push({ x: f('x'), y: f('y'), p: b.p + (dopo - b.p) * t });
    }
  });
  const M = punti.length, fatti = [0];
  for (let i = 0; i < M; i++) fatti.push(fatti[i] + Math.hypot(punti[(i + 1) % M].x - punti[i].x, punti[(i + 1) % M].y - punti[i].y));
  const lungo = fatti[M], leggi = u => {
    const s = K.mod(u, 1) * lungo;
    let a = 0, b = M;
    while (b - a > 1) { const m = (a + b) >> 1; if (fatti[m] <= s) a = m; else b = m; }
    const k = (s - fatti[a]) / (fatti[a + 1] - fatti[a]), A = punti[a], B = punti[(a + 1) % M], p = B.p < A.p ? B.p + 1 : B.p;
    return { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k, p: K.mod(A.p + (p - A.p) * k, 1) };
  };
  const verso = u => { const a = leggi(u - .0008), b = leggi(u + .0008); return Math.atan2(b.y - a.y, b.x - a.x); };
  // sulla schiuma le gomme tengono due terzi, come dice la mappa (`wetGrip`)
  const presa = u => { const q = leggi(u), s = D.shortcutNearest(q); return s.t > .08 && s.t < .88 && s.distance < D.shortcutHalfAt(s.t) ? .68 : 1; };
  return corto = { lungo, punto: leggi, verso, mezza: D.laneHalf, fase: u => leggi(u).p, presa };
}
function reggeCorto(x, y) {
  const q = D.shortcutNearest({ x, y });
  return q.t > .05 && q.t < .95 && q.distance < D.shortcutHalfAt(q.t) || regge(x, y);
}

const solido = { solid: true, scenery: false, interactive: true };
const circuito = {
  mappe,
  /* Quando il primo del secondo giro è in vista del bivio si apre il rubinetto: la corrente porta via la papera e la schiuma sale fino a fare da ponte.
   * Gli stessi tempi stanno in `palco3d/bagno-sprint/pista.js` (APRE). */
  durata: 1.2, suoni: [[0, 'rubinetto'], [.35, 'papera'], [.6, 'schiuma']], cordolo: ['bolla', 'bolle'],
  ogni: (race, R) => { R.eventi ||= eventi(race); },
  quando: race => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 && c.p > .425 && c.p < .9)),
  // Le saponette del gioco restano dove sono; flaconi, rubinetto e tutto il resto sono quelli della scena.
  oggetti: (props, M) => [...props.filter(o => o.type === 'bath-soap'),
    ...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    { type: 'palco-pila', x: M.pila[0], y: M.pila[1], r: M.pila[2], tall: true, ...solido }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 120, suono: 'papera' }, // gomma piena d'aria: ributta indietro e squittisce
  // All'ultimo giro si rovescia il barattolo delle perle da bagno, che resta coricato fuori dalla strada; le perle scendono verso l'acqua.
  pioggia: { da: 2.37, x: 2680, y: 1230, crolla: .95, resta: () => { const [x, y, r] = misure().resta; return { x, y, r }; },
    suoni: [[0, 'vetro'], [.95, 'vaso'], [1.15, 'perle'], [1.7, 'perle'], [2.3, 'perle'], [2.6, 'plop'], [2.95, 'plop'], [3.4, 'plop']] },
  oltre: c => { const [x0, , x1, y1] = misure().piano; return c.x < x0 || c.x > x1 || c.y > y1; },
  ambiente, guida, quota,
  ingombri: race => [race.environmentEvents?.bathPad || D.cotton[1]], // il dischetto di mezzo scivola via quando lo si urta
  // Sullo spazzolino si passa uno alla volta: la macchia d'olio la porta via il primo che ci scivola, o chi cade ci ricascherebbe finché non si asciuga.
  olio: { preso: (c, o) => { if (o.bathBrushOil) o.t = Math.min(o.t, .35); } },
  traiettoria: { regge, sponda: 24, orlo: 4, molli, salti: true,
    corta: { giro: giroCorto, regge: reggeCorto, sponda: 24, orlo: 4, molli } }, // e questa per chi prende la schiuma
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRBagno3D = Object.freeze({ circuito, ambiente, dove, nellAcqua, bagnato, regge, guida, eventi });
})();
