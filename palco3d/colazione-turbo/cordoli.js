// Di cosa è fatto il bordo della pista: cereali per quattro quinti, il resto macaron, frutti di bosco, chicchi di caffè e fette d'arancia.
// Qui si decide solo dove sta ogni pezzo. La scena li disegna e le regole del 3D ci fanno sobbalzare le auto: stessa lista per tutti e due
// (la seconda copia è `src/client/main/tracks/70a-cordoli-colazione.js`, scritta da `strumenti/cordoli.mjs`).
import { generatore, mod } from '../motore/base.js';
import { P, N, stoffa, META, COLTELLO, PONTE, RAMO, OSTACOLI, dentro, inMarmellata, inBocca, nelTaglio } from './pista.js';
export const TINTE = ['#ff8a3d', '#ffcf3f', '#ff5a78', '#a5622c'], PASTELLO = ['#ff9fb8', '#a9e2b3', '#ffdc8f', '#cdaef3', '#ffb692'];
const CEREALI = ['anelli', 'anelli', 'stella', 'anelli', 'palline', 'anelli', 'cuscino'], PASSO = { macarone: .8, chicco: .72, lampone: .68, fettina: .74 };
// Quale sapore in quale punto. `s` = lato: 1 a destra della marcia, -1 a sinistra. Dove non è scritto niente ci sono i cereali.
function sapore(t, s) {
 if (t > .962 || t < .018) return 'macarone'; // partenza e arrivo
 if (s > 0 && t > .182 && t < .245) return 'chicco'; // il curvone attorno alla tazza
 if (t > .717 && t < .781) return 'lampone'; // la marmellata
 if (s < 0 && t > .474 && t < .585) return 'fettina'; // accanto al salto dell'arancia
 return null;
}
const occupato = (x, z) => {
 const c = dentro(COLTELLO, x, z), b = dentro(PONTE, x, z);
 if (c.u > -.4 && c.u < COLTELLO.lungo + .4 && c.v > -.3 && c.v < COLTELLO.largo + 2.2 || b.u > -.3 && b.u < PONTE.lungo + .3 && Math.abs(
   b.v) < PONTE.mezza + .35 || inMarmellata(x, z, .22) || nelTaglio(x, z)) return true;
 for (const o of OSTACOLI) if (Math.hypot(o.x - x, o.z - z) < o.r + .28) return true;
 for (let i = 0; i < RAMO.N; i += 3) { const p = RAMO.P[i]; if (Math.hypot(p.x - x, p.z - z) < p.w + .2) return true; }
 return false;
};
export function posaCordoli() {
 const caso = generatore(51), gira = () => caso() * 6.3, K = globalThis.TTRCore;
 // Ogni briciola del gioco sa a che punto del giro sta e da che lato: i pezzi si posano su quelle.
 const orlo = K.crumbMarkers().map(q => { const x = q.x / 45, z = q.y / 45; let d = 1e9, b = P[0]; for (const p of P) {
   const e = (p.x - x) ** 2 + (p.z - z) ** 2; if (e < d) { d = e; b = p; } } return {
   x, z, p: b, t: b.i / N, s: (x - b.x) * b.nx + (z - b.z) * b.nz > 0 ? 1 : -1 }; }).sort((a, b) => a.s - b.s || a.t - b.t);
 const pezzi = [], vicini = (x, z, d) => pezzi.some(r => Math.hypot(r.x - x, r.z - z) < d); let k = 0;
 for (const q of orlo) {
  const sap = sapore(q.t, q.s), tipo = sap || CEREALI[k % CEREALI.length], passo = PASSO[tipo] || .66;
    if (occupato(q.x, q.z) || vicini(q.x, q.z, passo)) continue;
  const o = { x: q.x, z: q.z, nx: q.p.nx * q.s, nz: q.p.nz * q.s, tipo, cereale: !sap, ry: gira() }, u = caso(), v = caso();
  if (tipo === 'anelli') Object.assign(o, { alza: .11, c: TINTE[k % 4], s: 1.08 + u * .16 });
  else if (tipo === 'stella') Object.assign(o, { alza: .13, c: k % 2 ? '#ffd76a' : '#ffb84a', s: 1.12 + u * .16, rx: v * .3 - .15 });
  else if (tipo === 'palline') Object.assign(o, { alza: .17, s: 1.02 + u * .14, k: .9 + v * .3 });
  else if (tipo === 'cuscino') Object.assign(o, { alza: .2, s: 1.12 + u * .16, rx: v * .4 - .2, k: .95 + v * .2 });
  else if (tipo === 'macarone') Object.assign(o, { c: PASTELLO[k % 5], s: 1.12 + u * .1 });
  else if (tipo === 'chicco') Object.assign(o, { alza: .21, rx: u * .5 - .25, s: 1.2 + v * .3, k: .9 + u * .5 });
  else if (tipo === 'lampone') Object.assign(o, { alza: .26, c: k % 3 === 2 ? '#3d49b8' : '#e8274b', s: 1 + u * .22 });
  else if (tipo === 'fettina') { // la faccia guarda sempre verso la telecamera; a sud più sdraiata, per non coprire le auto
   const sud = q.s * q.p.nz > .15, g = -q.s * q.p.nz < 0 ? 1 : -1; Object.assign(o, {
     alza: sud ? .21 : .34, ry: Math.atan2(g * q.s * q.p.nx, g * q.s * q.p.nz), rx: (sud ? .4 : .86) + u * .14, s: 1 + v * .08 }); }
  k++; pezzi.push(o);
 }
 // L'isola dell'arancia: nove fette attorno alla mezza arancia. A sinistra si taglia, a destra si fa la curva larga.
 for (let i = 0; i < 9; i++) { const a = i / 9 * 6.2832 + .3, nx = Math.cos(a), nz = Math.sin(a), sud = nz > .15; pezzi.push({
   x: META.x + nx * 1.12, z: META.z + nz * .82, nx: -nx, nz: -nz, tipo: 'fettina', cereale: false, alza: sud ? .21 : .3,
   ry: Math.atan2(sud ? nx : -nx, sud ? nz : -nz) * .5, rx: (sud ? .4 : .8) + caso() * .14, s: .98 + caso() * .08 }); }
 // Il cancello della scorciatoia: crostini in fila agli imbocchi. Al secondo giro la fetta di pane che atterra li fa saltare via.
 const cancello = [];
 for (let i = 0; i < N; i += 2) for (const s of [1, -1]) { const p = P[i], x = p.x + p.nx * s * (p.w + .04), z = p.z + p.nz * s * (p.w + .04);
   if (!inBocca(x, z, .3) || inMarmellata(x, z, .22) || OSTACOLI.some(o => Math.hypot(o.x - x, o.z - z) < o.r + .28) || vicini(x, z,
   .6) || cancello.some(r => Math.hypot(r.x - x, r.z - z) < .6)) continue; cancello.push({
   x, z, nx: p.nx * s, nz: p.nz * s, tipo: 'crostino', alza: .19, ry: gira(), s: 1.05 + caso() * .15, k: .9 + caso() * .25 }); }
 for (const o of [...pezzi, ...cancello]) o.y = stoffa(o.x, o.z) + (o.alza || 0);
 return { pezzi, cancello, orlo: orlo.filter(q => !occupato(q.x, q.z)) };
}
