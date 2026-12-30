/* Tiny Track Rivals — Sofa Loop in 3D: che cosa regge un'auto e che cosa no. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`. La mappa è quella finale del proprietario (SL1, `29b-sofa-loop-rules.js`) e resta com'è: strada, riviste,
 * telecomando, cavo, briciole e bibita versata. Le misure della scena, in pixel, stanno in `70a-cordoli-sofa.js` e sono quelle che si vedono.
 *  - La scorciatoia è il telecomando sul tavolino. All'inizio ci sta sopra un telefono, di traverso; quando il primo comincia il secondo giro il telefono
 *    suona, vibra e scivola giù. Da lì il telecomando resta libero per tutti; i tasti in rilievo fanno traballare le auto e tolgono un po' di presa.
 *  - In fondo al divano la coda del gatto passa sulla strada, sempre con lo stesso ritmo, e lascia sempre il posto per un'auto. È morbida, ma ferma.
 *  - Fra divano e tavolino c'è il vuoto: si passa sulle riviste. Di lì, dai bordi del tavolino e dal davanti del divano si cade.
 *  - Il cuscino rimbalza; scatola della pizza, console, televisione e schienali sono pareti dritte.
 * Tutto il resto (progressi, taglio curva, ingresso e uscita dalla scorciatoia, briciole, bibita, cavo) lo giudica la mappa, come sempre. */
(() => {
'use strict';
const D = window.TTRSofaTrack, DR = window.TTRSofaRules, K = window.TTRCore, { clamp, mod } = K;
const misure = () => window.TTRCordoli3D['sofa-loop'];
const dolce = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
// Online l'auto propria si vede più avanti nel tempo degli avversari: `mia` è la sua ora. La coda si vede a quell'ora, se no colpirebbe da dove non è.
const ora = race => race.mia ?? race.time;
const FIANCO = 18; // mezza larghezza di un'auto, in pixel

/* --- La coda del gatto: una fila di punti dall'attaccatura alla punta. Dipende solo dall'ora della gara: online non c'è niente da spedire. In `giro`
 * secondi si stende fino a metà strada e si riavvolge verso il gatto; la punta arriva un attimo dopo. All'esterno restano sempre liberi più di 85 pixel. */
const CODA = { x: 659, y: 1405, lunga: 240, giro: 5.2, punti: 17 };
function coda(t) {
  const L = [], passo = CODA.lunga / (CODA.punti - 1), w = Math.PI * 2 * t / CODA.giro;
  let { x, y } = CODA;
  for (let i = 0; i < CODA.punti; i++) {
    const k = i / (CODA.punti - 1), a = 2.6 + (1.2 + 1.1 * Math.sin(w - 1.2 * k)) * dolce(k * 1.15) * k;
    L.push({ x, y, k, r: 23.4 - 8.5 * k });
    x += Math.cos(a) * passo;
    y += Math.sin(a) * passo;
  }
  return L;
}
const NODI = [5, 7, 9, 11, 13, 15]; // i punti della coda che si toccano: gli altri stanno fra questi, più vicini di quanto è grossa

/* --- Il telecomando. `u` corre lungo il telecomando, `v` di traverso. I tasti scuotono dove le ruote ci stanno sopra: 0 fuori, 1 in mezzo. */
const TASTI = .15; // quanta presa tolgono
function sopra(q) {
  const [x, y, a, l, w] = misure().telecomando, c = Math.cos(a), s = Math.sin(a), dx = q.x - x, dy = q.y - y;
  return { u: dx * c + dy * s, v: dy * c - dx * s, l, w };
}
function scuote(q) {
  const { u, v, l, w } = sopra(q);
  return Math.abs(v) > w ? 0 : dolce((l - 14 - Math.abs(u)) / 22);
}
// Quanto è alto sul tavolino, per chi ci passa sopra.
function quota(c) {
  if (!c.onBridge) return 0;
  const { u, l } = sopra(c);
  return 22 * dolce((l - Math.abs(u)) / 60);
}
/* Quanto tengono le gomme, da 0 a 1. La bibita la conta già la mappa. */
const presa = c => c.jump > 0 ? 1 : 1 - TASTI * scuote(c);

/* --- Che cosa regge un'auto: la seduta del divano, il tavolino e le due coppie di riviste. */
const dentro = ([x0, y0, x1, y1], x, y) => x > x0 && x < x1 && y > y0 && y < y1;
const regge = (x, y) => misure().piani.some(p => dentro(p, x, y));
/* Come sulla scrivania: ci si sta se il centro e almeno tre angoli su quattro hanno qualcosa sotto. */
function precipita(c) {
  if (c.jump > 0) return false;
  if (!regge(c.x, c.y)) return true;
  const cs = Math.cos(c.a), sn = Math.sin(c.a), l = (c.length || 45) * .38, w = (c.width || 35) * .38;
  let n = 0;
  for (const a of [l, -l]) for (const b of [w, -w]) if (regge(c.x + cs * a - sn * b, c.y + sn * a + cs * b)) n++;
  return n < 3;
}

/* --- Pareti dritte, anche girate: [x, y, angolo, mezza lunghezza, mezza larghezza]. Si guarda tutto dal verso della parete; l'angolo dell'auto che entra di
 * più viene spinto fuori dalla faccia più vicina, contro uno spigolo vale lo spigolo. Restituisce il punto d'appoggio, null se non si toccano. */
const ANGOLI = [[1, 1], [1, -1], [-1, 1], [-1, -1], [0, 0]];
function parete(c, o) {
  if (!(o.mezzo[0] > 0)) return null;
  const [W, H] = o.mezzo, ca = Math.cos(o.a), sa = Math.sin(o.a), X = (c.x - o.x) * ca + (c.y - o.y) * sa, Y = (c.y - o.y) * ca - (c.x - o.x) * sa;
  const cs = Math.cos(c.a - o.a), sn = Math.sin(c.a - o.a), L = c.length / 2, l = c.width / 2, fuori = (x, y, r) => ({ x: o.x + x * ca - y * sa,
    y: o.y + x * sa + y * ca, r, solid: true });
  let peggio = null;
  for (const [f, s] of ANGOLI) {
    const x = X + cs * f * L - sn * s * l, y = Y + sn * f * L + cs * s * l, dx = W - Math.abs(x), dy = H - Math.abs(y);
    if (dx <= 0 || dy <= 0) continue;
    const d = Math.min(dx, dy);
    if (!peggio || d > peggio.d) peggio = { d, x, y, nx: dx < dy ? Math.sign(x) || 1 : 0, ny: dx < dy ? 0 : Math.sign(y) || 1 };
  }
  if (peggio) return fuori(peggio.x + peggio.nx * (peggio.d - 20), peggio.y + peggio.ny * (peggio.d - 20), 20);
  const x = Math.sign(X) * (W - 3), y = Math.sign(Y) * (H - 3);
  return Math.hypot(x - X, y - Y) < L + l ? fuori(x, y, 3) : null;
}
const urti = (race, quale) => { const { conti } = race.regole3d; conti[quale] = (conti[quale] || 0) + 1; };
function urto(c, o, race, SND) {
  if (o.type === 'palco-muro') {
    const p = c.jump > 0 ? null : parete(c, o);
    if (!p || !K.resolveCarObstacle(c, p)) return false;
    window.TTRRegole3D.tocca(c, p, race);
    return true;
  }
  if (o.type === 'palco-morbido') { // il cuscino: si rimbalza indietro, più forte quanto più si arriva veloci
    const x = c.x, y = c.y, v = c.speed;
    if (!K.resolveCarObstacle(c, o)) return false;
    window.TTRRegole3D.tocca(c, o, race);
    const dx = c.x - x, dy = c.y - y, d = Math.hypot(dx, dy) || 1, entra = -(Math.cos(c.a) * dx + Math.sin(c.a) * dy) / d * v;
    if (entra > 12 && race.time - (c.cuscino3d ?? -9) > .22) {
      const spinta = Math.min(78, entra * .52);
      c.cuscino3d = race.time;
      c.hitVX = clamp((c.hitVX || 0) + dx / d * spinta, -138, 138);
      c.hitVY = clamp((c.hitVY || 0) + dy / d * spinta, -138, 138);
      urti(race, 'cuscino');
      if (c === race.player) SND?.sfx('cuscino');
    }
    return true;
  }
  if (o.type !== 'palco-mobile') return undefined;
  // la coda: è morbida, l'auto si ferma quasi e viene accompagnata via; il gatto protesta nel sonno
  if (c.jump > 0 || !K.resolveCarObstacle(c, o)) return false;
  window.TTRRegole3D.tocca(c, o, race);
  if (race.time - (c.coda3d ?? -9) > .6) {
    c.coda3d = race.time;
    urti(race, 'coda');
    if (c === race.player) SND?.sfx('gatto');
  }
  return true;
}

/* --- Il cavo del controller. Quello della mappa era più lungo: qui vale quello che si vede. Stesso sobbalzo della mappa: uno a ogni passaggio. */
function cavo(c, prima, race, SND) {
  if (c.onBridge || c.jump > 0 || c.respawnGrace > 0 || c.x < 1330 || c.x > 1950 || c.y > 1130) { c.sofaCableLatched = false; return false; }
  const L = misure().cavo, r = 5 + c.width / 2;
  let d = Infinity;
  for (let i = 1; i < L.length && d > r; i++) {
    const [x, y] = L[i - 1], u = L[i][0] - x, v = L[i][1] - y, k = clamp(((c.x - x) * u + (c.y - y) * v) / (u * u + v * v || 1), 0, 1);
    d = Math.min(d, Math.hypot(x + u * k - c.x, y + v * k - c.y));
  }
  if (d > r) { if (d > r + 9) c.sofaCableLatched = false; return false; }
  if (c.sofaCableLatched || Math.abs(c.speed) < 12) return false;
  Object.assign(c, { sofaCableLatched: true, sofaCableBump: .24, sofaCableHits: (c.sofaCableHits || 0) + 1 });
  c.speed *= .965;
  if (c === race.player) SND?.sfx('bathBrushRib');
  return true;
}

/* --- La strada. Finché c'è il telefono la mappa vede la scorciatoia chiusa, con la stessa domanda che fa alle altre piste: nessuno la può imboccare. */
const viste = new WeakMap(), CHIUSA = { extraPilot: { value: { gates: [{ state: 'closed' }] } } };
function vista(race) {
  if (race.regole3d.aperto) return race;
  if (!viste.has(race)) viste.set(race, Object.create(race, CHIUSA));
  return viste.get(race);
}
/* Falso quando l'auto non corre più: riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const mio = c === race.player && SND, voce = { sfx: nome => mio && nome === 'ramp' && SND.sfx('tasti') };
  if (window.TTRRegole3D.testardo(c, race)) c.elimProtection = c.respawnGrace = 0; // chi riparte sempre dallo stesso punto si può eliminare
  return DR.environment(c, prima, dt, vista(race), recover, voce);
}

/* La CPU. Finché la scorciatoia è chiusa nessuno ci prova. La mappa fa rinunciare chi trova un'altra auto davanti; qui ci si mette in fila, e si rinuncia
 * solo se davanti qualcuno è quasi fermo. */
function guida(c, race, s) {
  const tenta = c.sofaTry, manca = mod(D.entry - (c.routeStableP ?? c.p) + .5, 1) - .5, ctl = DR.drive(c, vista(race), s, race.regole3d.oggetti);
  if (race.regole3d.aperto && !c.sofaBranch) {
    if (manca < -.03 || manca > .05) c.sofaTry = false; // il bivio è passato
    else if (tenta && !c.sofaTry && !(c.respawnGrace > 0)) c.sofaTry = !race.cars.some(o => o !== c && !o.done && o.sofaBranch && o.speed < 70);
  }
  return ctl;
}
/* La strada di chi prende il telecomando, per il pilota della CPU: quella di sempre fino in vista del bivio, il telecomando, e poi il rientro. */
let corto = null;
function giroCorto() {
  if (corto) return corto;
  const nodi = [], ramo = t => ({ ...D.shortcutPoint(t), p: D.entry + (D.exit - D.entry) * t });
  for (let p = D.exit + .016; p < D.entry + 1 - .008; p += .0092) nodi.push({ ...D.point(p), p: mod(p, 1) });
  for (let t = .06; t < .97; t += .06) nodi.push(ramo(t));
  return corto = window.TTRPilota3D.anello(nodi, { mezza: D.laneHalf, presa: tiene });
}
// Lontano dalla strada vale solo il telecomando: ai due capi si entra e si esce larghi, sopra c'è posto per un'auto alla volta.
function reggeCorto(x, y) {
  if (x < 2900 || y > 1200) return regge(x, y);
  const q = D.shortcutNearest({ x, y });
  if (q.distance < (q.t < .28 ? 72 : q.t > .8 ? 74 : 48)) return true;
  return regge(x, y) && [D.entry, D.exit].some(p => K.nearestTrackWindow({ x, y }, D.points, p, .05).distance < D.laneHalf);
}
// I tasti li conosce anche chi guida per la CPU: `q` = { x, y } sulla linea di mezzo. La bibita no: la traiettoria le passa accanto (`molli`).
const tiene = q => 1 - TASTI * scuote(q);

// Dove la CPU non passa volentieri: le briciole frenano, la bibita fa scivolare.
const molli = D.hazards.map(h => {
  const a = D.tangent(h.phase), c = Math.cos(a), s = Math.sin(a), P = h.polygon.map(([x, y]) => [(x - h.x) * c + (y - h.y) * s, (y - h.y) * c - (x - h.x) * s]);
  return { x: h.x, y: h.y, a, rx: Math.max(...P.map(q => Math.abs(q[0]))) + 14, ry: Math.max(...P.map(q => Math.abs(q[1]))) + 10 };
});
/* La coda, dove sarà quando l'auto arriva lì: bastano la punta e la metà che passa sulla strada. */
function ingombri(race, c) {
  const manca = Math.hypot(CODA.x - 90 - c.x, CODA.y + 150 - c.y);
  if (manca > 640) return [];
  const Q = coda(race.time + Math.max(0, manca - 60) / Math.max(130, c.speed));
  return [9, 12, 15].map(i => ({ x: Q[i].x, y: Q[i].y, largo: Q[i].r + FIANCO + 14, lungo: Q[i].r + 34, costo: 130 }));
}

// Senza grafica 3D (il telefono la può perdere a metà gara) il telefono e la coda si vedono lo stesso.
function disegna2D(g, race) {
  const [x, y, a, l, w] = misure().telefono[race.regole3d.aperto ? 1 : 0], Q = coda(ora(race));
  g.save();
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  misure().cavo.forEach(([x, y], i) => { if (i) g.lineTo(x, y); else g.moveTo(x, y); });
  Object.assign(g, { strokeStyle: '#22283f', lineWidth: 11 });
  g.stroke();
  g.beginPath();
  Q.forEach((q, i) => { if (i) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); });
  Object.assign(g, { strokeStyle: '#f4953f', lineWidth: 38 });
  g.stroke();
  g.translate(x, y);
  g.rotate(a);
  g.fillStyle = '#ff5f46';
  g.fillRect(-l, -w, 2 * l, 2 * w);
  g.fillStyle = '#2a1d5c';
  g.fillRect(8 - l, 8 - w, 2 * l - 16, 2 * w - 16);
  g.restore();
}

const solido = { solid: true, scenery: false, interactive: true };
const muro = ([x, y, a, l, w]) => ({ type: 'palco-muro', x, y, a, r: Math.hypot(l, w), mezzo: [l, w], solid: false, scenery: false, interactive: true });
const circuito = {
  /* Gli stessi tempi stanno nella scena, `site/assets/palco3d/sofa.js` (APRE). */
  durata: 1.5, suoni: [[0, 'squillo'], [.42, 'scivola']], cordolo: ['popcorn', 'popcorni'],
  eventi: false, // niente pile che rotolano: sulla strada passa la coda
  pronta: (race, R) => {
    R.coda = R.oggetti.filter(o => o.type === 'palco-mobile');
    R.telefono = R.oggetti.find(o => o.steso);
    window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, true); // anche la strada del telecomando si studia prima del via
  },
  ogni: (race, R) => {
    const Q = coda(race.time);
    R.coda.forEach((o, i) => { const { x, y } = Q[NODI[i]]; o.x = x; o.y = y; });
    R.telefono.mezzo = R.aperto ? R.telefono.steso : [0, 0]; // quando è scivolato giù è un oggetto fermo come gli altri
  },
  quando: race => race.cars.some(c => c.lapsCompleted >= 1),
  // Gli oggetti di prima restano solo da vedere, se si finisce in 2D.
  oggetti: (props, M) => [...props.filter(o => o.visualOnly && !o.movable && o.kind !== 'gamepad').map(o => ({ ...o, type: 'sofa-visual', solid: false })),
    ...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    ...M.cuscino.map(([x, y, r]) => ({ type: 'palco-morbido', x, y, r, tall: true, ...solido })), ...M.muri.map(muro),
    { ...muro(M.telefono[1]), steso: M.telefono[1].slice(3) }, ...NODI.map(i => ({ type: 'palco-mobile', ...coda(0)[i], tall: false, ...solido }))],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 70, suono: 'telefono' },
  // All'ultimo giro scoppiano gli ultimi chicchi: qualche popcorn salta fuori dalla ciotola e resta lì attorno, fuori dalla strada.
  pioggia: { da: 2.105, x: 1425, y: 1202, suoni: [0, .16, .27, .5, .62, .95, 1.1, 1.45, 1.9].map((t, i) => [t, i % 3 ? 'pop' : 'poppop']) },
  oltre: precipita, vuoto: true, ambiente, cavo, guida, urto, presa, ingombri, disegna2D, quota,
  // online il telefono anticipa la propria auto lungo la strada; sul telecomando (come su ogni ponte), vicino alle pareti e alla coda decide il server
  online: { prevedi: true, recupera: true, pericolo: (x, y) => Math.hypot(x - 560, y - 1560) < 190 ||
    misure().muri.some(([X, Y, a, l, w]) => { const c = Math.cos(a), s = Math.sin(a), dx = x - X, dy = y - Y;
      return Math.abs(dx * c + dy * s) < l + 48 && Math.abs(dy * c - dx * s) < w + 48; }) },
  traiettoria: { regge, sponda: 30, agio: 4, orlo: 0, molli, presa: tiene, larga: true,
    corta: { giro: giroCorto, regge: reggeCorto, su: c => !!c.sofaBranch || !!c.sofaTry, sponda: 24, agio: 4, orlo: 4, molli: [],
      fila: { da: D.entry - .006, a: D.entry + (D.exit - D.entry) * .8 } } }, // e questa per chi prende il telecomando
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRSofa3D = Object.freeze({ circuito, ambiente, cavo, guida, urto, parete, presa, scuote, quota, regge, reggeCorto, giroCorto, precipita, coda, ora,
  vista, CODA, NODI, TASTI });
})();
