// Quello che succede solo a colazione: latte, zollette, pane, coltello, mandorle e mirtilli. Il resto è in `motore/stato.js`.
import { PX, lerp, smooth, GRAVITA } from '../motore/base.js';
import { aP, terreno, stoffa, PONTE, dentro, altoPonte } from './pista.js';
const K = globalThis.TTRCore, B = K.breakfastBridge;

// Mandorle e mirtilli sulla strada: le auto li spostano, ma non rallentano nessuno. Sono solo scena. I cereali no: quelli sono i cordoli, e si sentono.
function sparsi(caso) {
 const o = [], posto = (da, lungo, off) => { let q; for (let k = 0; k < 9; k++) { const p = aP(da + caso() * lungo), v = off(p); q = {
   x: p.x + p.nx * v, z: p.z + p.nz * v }; if (o.every(e => Math.hypot(e.x - q.x, e.z - q.z) > .85)) break; } return q; }, base = {
   vx: 0, vz: 0, vy: 0, gx: 0, gz: 0, y: null, colpo: 0 };
 for (let i = 0; i < 14; i++) o.push({ ...base, ...posto(.325, .085, p => (caso() - .5) * 2 * (p.w - .5)), r: .27, tipo: 'mandorla', attrito: 2,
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
  if (!g.pioggia && g.primo >= 2.2) { g.pioggia = true; for (let i = 0; i < 24; i++) { const p = aP(.315 + caso() * .1), off = (caso() - .5) * 5.6;
    g.mobili.push({ vx: (caso() - .5) * 2, vz: (caso() - .5) * 2, vy: -2, gx: 0, gz: 0, r: .27, x: p.x + p.nx * off, z: p.z + p.nz * off, y: 13,
    attesa: .2 + i * .1, tipo: 'mandorla', giro: caso() * 6, colpo: 0, attrito: 2 }); } }
  g.molla = Math.max(0, g.molla - dt * .9);
 },
 // Quota: sul ponte la dà il gioco; dopo il coltello una parabola; a terra la tovaglia.
 quota(q, c, v, { vola, u, terra }, g) {
  const a = q.prima; let h = terra; q.lama = vola && !c.onBridge; q.cade = c.bridgeFalling > 0; q.inAlto = vola || c.onBridge;
  if (q.lama && !a.lama) { q.pieno = c.speed > .9 * c.profile.max; q.alto0 = q.rh; g.molla = 1; q.parte = true; } q.capriola = q.lama && q.pieno;
  if (c.onBridge) { const t = K.breakfastProjection(v).t, s = t => K.breakfastSurfaceHeight(t) / PX; h = s(t) + (vola ? Math.sin(Math.PI * u) * .55 : 0);
    if (!vola) q.pend = Math.atan2(s(t + .02) - s(t - .02), .04 * B.length / PX) * Math.cos(v.a - B.angle); }
  else if (q.cade) { h = Math.max(terra, K.breakfastRenderHeight(c) / PX); q.pend = .3; }
  else if (q.lama) h = lerp(Math.max(q.alto0 ?? terra, terra), terra, u) + 4 * (q.pieno ? 2.1 : 1.75) * u * (1 - u);
  else h += suFetta(q.rx, q.rz, g);
  q.sup = vola || q.inAlto || q.cade ? null : c.wasInJam ? 'marmellata' : c.environmentContact === 'milk' ? 'latte' : c.sugarResidueContact ?
    'zucchero' : null; return h;
 },
 mobili(g, dt) {
  for (const o of g.mobili) {
   if (o.attesa > 0) { o.attesa -= dt; continue; } const s = stoffa(o.x, o.z); o.y ??= s; o.colpo = Math.max(0, o.colpo - dt);
   if (o.y < s + .6) for (const c of g.cars) if (!c.via && !c.inAlto) for (const d of [.3, -.3]) {
    const ex = o.x - c.rx - Math.cos(c.ra) * d, ez = o.z - c.rz - Math.sin(c.ra) * d, D = Math.hypot(ex, ez), m = o.r + .3;
      if (D >= m || D < 1e-6) continue; const nx = ex / D, nz = ez / D, vc = c.vxu * nx + c.vzu * nz, vo = o.vx * nx + o.vz * nz; o.x += nx * (m - D);
      o.z += nz * (m - D); if (vc > vo) { const v = (vc - vo) * 1.2; o.vx += nx * v; o.vz += nz * v; o.vy = Math.min(4.2, 1 + v * .5); o.colpo = .25;
      } }
   o.x += o.vx * dt; o.z += o.vz * dt; const a = Math.exp(-(o.attrito ?? 2.4) * dt); o.vx *= a; o.vz *= a; o.gx += o.vz * dt / o.r; o.gz -= o.vx * dt / o.r;
   if (o.y > s || o.vy > 0) { o.vy -= GRAVITA * dt; o.y += o.vy * dt; if (o.y <= s) { o.y = s; o.vy = o.vy < -2.2 ? -o.vy * .42 : 0; } } else o.y = s;
  }
 },
};
