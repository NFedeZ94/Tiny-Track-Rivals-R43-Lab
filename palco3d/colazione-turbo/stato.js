// Quello che succede solo a colazione: latte, zollette, pane, coltello, mandorle e mirtilli. Il resto è in `motore/stato.js`.
import { PX, lerp, smooth, GRAVITA } from '../motore/base.js'; import { urta } from '../motore/sparsi.js';
import { aP, terreno, stoffa, PONTE, dentro, altoPonte } from './pista.js';
const K = globalThis.TTRCore, B = K.breakfastBridge;
// Mandorle: poche già sulla strada, qualcuna in più quando all'ultimo giro ne cade una manciata. Il proprietario le ha volute rade: la strada non si riempie.
const SULLA_STRADA = 4, CADONO = 6; export const MANDORLE = SULLA_STRADA + CADONO;

// Mandorle e mirtilli sulla strada: le auto li spostano, ma non rallentano nessuno. Sono solo scena. I cereali no: quelli sono i cordoli, e si sentono.
function sparsi(caso) {
 const o = [], posto = (da, lungo, off) => { let q; for (let k = 0; k < 9; k++) { const p = aP(da + caso() * lungo), v = off(p); q = {
   x: p.x + p.nx * v, z: p.z + p.nz * v }; if (o.every(e => Math.hypot(e.x - q.x, e.z - q.z) > .85)) break; } return q; }, base = {
   vx: 0, vz: 0, vy: 0, gx: 0, gz: 0, y: null, colpo: 0 };
 for (let i = 0; i < SULLA_STRADA; i++) o.push({ ...base, ...posto(.325, .085, p => (caso() - .5) * 2 * (p.w - .5)), r: .27, tipo: 'mandorla', attrito: 2,
   giro: caso() * 6 });
 for (let i = 0; i < 7; i++) o.push({ ...base, ...posto(.83, .05, () => 1.4 + caso() * 1.1), r: .32, tipo: 'mirtillo', attrito: 1.1, giro: 0 });
 return o;
}
// Latte e zollette: il gioco dice quando sono partiti e quanto sono larghi adesso.
function evento(a, zona, avviso, ora) { if (!a?.def) return null; const d = a.def; return { x: d.x / PX, z: d.y / PX, a: d.a, rx: d.rx / PX,
  rz: d.ry / PX, i: 3 + (d.p * 1000 | 0) % 17, eta: ora - a.at, avviso: d.warning ?? avviso, livello: zona?.level || 0, lato: d.side || 1 }; }
// La fetta all'uscita c'è dall'inizio, quella all'imbocco solo dopo che è atterrata. Chi ci passa sopra senza essere sul ponte sale comunque,
// anche dal fianco, invece di attraversarla.
const suFetta = (x, z, g) => { const b = dentro(PONTE, x, z); return Math.abs(b.v) > PONTE.mezza || b.u < 0 || b.u > PONTE.lungo || (b.u < PONTE.fetta ?
  !g.aperta : b.u < PONTE.fino) ? 0 : altoPonte(b.u) * smooth((PONTE.mezza - Math.abs(b.v)) / .4); };

export const stato = {
 nuova(g, race, caso) { Object.assign(g, { latte: null, zucchero: null, pioggia: false, molla: 0, mobili: sparsi(caso), caso }); },
 quadro(g, race, dt) {
  const EV = window.TTREnvironmentEvents, s = race.environmentEvents, caso = g.caso;
  g.latte = s?.active?.def?.kind === 'milk' ? evento(s.active, EV.zone(s), 2, s.elapsed) : null;
    g.zucchero = s?.sugar ? evento(s.sugar, EV.sugarZone(s), 1.2, s.elapsed) : null;
  if (!g.pioggia && race.regole3d?.pioggia != null) { g.pioggia = true; for (let i = 0; i < CADONO; i++) {
    const p = aP(.315 + caso() * .1), off = (caso() - .5) * 5.6;
    g.mobili.push({ vx: (caso() - .5) * 2, vz: (caso() - .5) * 2, vy: -2, gx: 0, gz: 0, r: .27, x: p.x + p.nx * off, z: p.z + p.nz * off, y: 13,
    attesa: .2 + i * .24, tipo: 'mandorla', giro: caso() * 6, colpo: 0, attrito: 2 }); } }
  g.molla = Math.max(0, g.molla - dt * .9);
 },
 // Quota: sul ponte la dà il gioco; dopo il coltello una parabola; a terra la tovaglia.
 quota(q, c, v, { vola, u, terra }, g) {
  const a = q.prima; let h = terra; q.lama = vola && !c.onBridge; q.cade = c.bridgeFalling > 0; q.inAlto = vola || c.onBridge;
  if (q.lama && !a.lama) { q.pieno = c.speed > .9 * c.profile.max; q.alto0 = q.rh; g.molla = 1; q.parte = true; } q.capriola = q.lama && q.pieno;
  if (c.onBridge) h = K.breakfastSurfaceHeight(K.breakfastProjection(v).t) / PX + (vola ? Math.sin(Math.PI * u) * .55 : 0);
  else if (q.cade) { h = Math.max(terra, K.breakfastRenderHeight(c) / PX); q.pend = .06; // scivola giù inclinata verso il lato da cui cade
    q.piega = Math.sign(K.breakfastProjection(v).lateral) * Math.cos(v.a - B.angle) * .55; }
  else if (q.lama) h = lerp(Math.max(q.alto0 ?? terra, terra), terra, u) + 4 * (q.pieno ? 2.1 : 1.75) * u * (1 - u);
  else h += suFetta(q.rx, q.rz, g);
  q.appoggiata = !!c.onBridge && !vola; q.sup = vola || q.inAlto || q.cade ? null : c.wasInJam ? 'marmellata' : c.environmentContact === 'milk' ?
    'latte' : c.sugarResidueContact ? 'zucchero' : null; return h;
 },
 // Il suolo che si vede sotto una ruota: tovaglia, coltello, spicchio e, per chi ci sta sopra, le due fette e il cartone.
 suolo(x, z, q, g) {
  const t = terreno(x, z), b = dentro(PONTE, x, z); if (Math.abs(b.v) > PONTE.mezza || b.u < 0 || b.u > PONTE.lungo) return t;
  // chi sta sulla tavola tocca solo i due piedi bassi delle fette; quella all'imbocco, da quando c'è
  if (!q.c.onBridge && (b.u < PONTE.fetta ? !g.aperta : b.u < PONTE.fino)) return t; return altoPonte(b.u) ?? t;
 },
 mobili(g, dt) {
  for (const o of g.mobili) {
   if (o.attesa > 0) { o.attesa -= dt; continue; } const s = stoffa(o.x, o.z); o.y ??= s; o.colpo = Math.max(0, o.colpo - dt);
   if (o.y < s + .6) { const v = urta(o, g.cars); if (v > 0) { o.vy = Math.min(4.2, 1 + v * .5); o.colpo = .25; } }
   o.x += o.vx * dt; o.z += o.vz * dt; const a = Math.exp(-(o.attrito ?? 2.4) * dt); o.vx *= a; o.vz *= a; o.gx += o.vz * dt / o.r; o.gz -= o.vx * dt / o.r;
   if (o.y > s || o.vy > 0) { o.vy -= GRAVITA * dt; o.y += o.vy * dt; if (o.y <= s) { o.y = s; o.vy = o.vy < -2.2 ? -o.vy * .42 : 0; } } else o.y = s;
  }
 },
};
