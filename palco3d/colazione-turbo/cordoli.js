// Di cosa è fatto il bordo della pista: cereali per quattro quinti, il resto macaron, frutti di bosco, chicchi di caffè e fettine d'arancia.
// Qui si decide solo dove sta ogni pezzo. La scena li disegna e le regole del 3D ci fanno sobbalzare le auto: stessa lista per tutti e due
// (la seconda copia è `src/client/main/tracks/70a-cordoli-colazione.js`, scritta da `strumenti/cordoli.mjs`).
import { generatore } from '../motore/base.js'; import { stendi } from '../motore/bordo.js';
import { P, N, stoffa, META, COLTELLO, PONTE, OSTACOLI, dentro, inMarmellata, inBocca, nelTaglio } from './pista.js';
export const TINTE = ['#ff8a3d', '#ffcf3f', '#ff5a78', '#a5622c'], PASTELLO = ['#ff9fb8', '#a9e2b3', '#ffdc8f', '#cdaef3', '#ffb692'];
const CEREALI = ['anello', 'stella', 'anello', 'palline', 'anello', 'cuscino'];
// Quale sapore in quale punto. `s` = lato: 1 a destra della marcia, -1 a sinistra. Dove non è scritto niente ci sono i cereali.
function sapore(t, s) {
 if (t > .962 || t < .018) return 'macarone'; // partenza e arrivo
 if (s > 0 && t > .182 && t < .245) return 'chicco'; // il curvone attorno alla tazza
 if (t > .717 && t < .781) return 'lampone'; // la marmellata
 if (s < 0 && t > .474 && t < .585) return 'fettina'; // accanto al salto dell'arancia
 return null;
}
const occupato = (x, z) => {
 const c = dentro(COLTELLO, x, z); return c.u > -.4 && c.u < COLTELLO.lungo + .4 && c.v > -.3 && c.v < COLTELLO.largo + 2.2 || inMarmellata(x, z,
   .22) || nelTaglio(x, z) || OSTACOLI.some(o => Math.hypot(o.x - x, o.z - z) < o.r + .28);
};
// Davanti al ponte. Al primo giro il bordo della strada continua come se la scorciatoia non ci fosse; la fetta di pane, atterrando, soffia via i
// pezzi con `porta`: quelli dove si posa e quelli lungo la rincorsa. Sul cartone e all'uscita non ce ne sono mai.
const daPorta = b => b.u > -5.2 && b.u < PONTE.fetta + .45 && Math.abs(b.v) < PONTE.mezza + .45;
const sulPonte = b => b.u > PONTE.da - .35 && b.u < PONTE.lungo + .3 && Math.abs(b.v) < PONTE.mezza + .35;
export function posaCordoli() {
 const caso = generatore(51), K = globalThis.TTRCore;
 // Ogni briciola del gioco sa a che punto del giro sta e da che lato: i pezzi si posano su quelle.
 const orlo = K.crumbMarkers().map(q => { const x = q.x / 45, z = q.y / 45; let d = 1e9, b = P[0]; for (const p of P) {
   const e = (p.x - x) ** 2 + (p.z - z) ** 2; if (e < d) { d = e; b = p; } } return {
   x, z, p: b, t: b.i / N, s: (x - b.x) * b.nx + (z - b.z) * b.nz > 0 ? 1 : -1 }; }).filter(q => !inBocca(q.x, q.z, .2) && !(q.s > 0 && q.t > .57 &&
   q.t < .66));
 for (const p of P) { const t = p.i / N; if (t > .57 && t < .66) orlo.push({
   x: p.x + p.nx * (p.w + .04), z: p.z + p.nz * (p.w + .04), p, t, s: 1 }); }
 orlo.sort((a, b) => a.s - b.s || a.t - b.t); for (const q of orlo) q.b = dentro(PONTE, q.x, q.z);
 const libero = q => !occupato(q.x, q.z) && !sulPonte(q.b);
 // L'isola dell'arancia: sei fettine attorno alla mezza arancia. A sinistra si taglia, a destra si fa la curva larga.
 const isola = Array.from({ length: 6 }, (_, i) => { const a = i / 6 * 6.2832 + .3, nx = Math.cos(a), nz = Math.sin(a); return {
   x: META.x + nx * 1.12, z: META.z + nz * .9, nx: -nx, nz: -nz, tipo: 'fettina', cereale: false, porta: false, alza: .08, ry: caso() * 6.3,
   rx: .1 + caso() * .1, s: .84 + caso() * .08 }; });
 const pezzi = stendi(orlo, (q, k) => {
  if (!libero(q)) return null; const sap = sapore(q.t, q.s), tipo = sap || CEREALI[k % CEREALI.length];
  const o = { tipo, cereale: !sap, porta: q.s > 0 && daPorta(q.b), ry: caso() * 6.3 }, u = caso(), v = caso();
  if (tipo === 'anello') Object.assign(o, { alza: .11, c: TINTE[k % 4], s: 1.02 + u * .1 });
  else if (tipo === 'stella') Object.assign(o, { alza: .1, c: k % 4 ? '#ffd76a' : '#ffb84a', s: 1.06 + u * .1, rx: v * .16 - .08 });
  else if (tipo === 'palline') Object.assign(o, { alza: .14, s: 1.06 + u * .1, k: .9 + v * .3 });
  else if (tipo === 'cuscino') Object.assign(o, { alza: .13, s: 1.04 + u * .1, rx: v * .2 - .1, k: .95 + v * .2 });
  else if (tipo === 'macarone') Object.assign(o, { c: PASTELLO[k % 5], s: 1 + u * .08 });
  else if (tipo === 'chicco') Object.assign(o, { alza: .13, rx: u * .4 - .2, s: 1.04 + v * .14, k: .9 + u * .5 });
  else if (tipo === 'lampone') Object.assign(o, { alza: .14, c: k % 3 === 2 ? '#3d49b8' : '#e8274b', s: .6 + u * .08 });
  else if (tipo === 'fettina') Object.assign(o, { alza: .08, rx: .1 + v * .1, s: .84 + u * .08 });
  return o; }, isola);
 for (const o of pezzi) o.y = stoffa(o.x, o.z) + (o.alza || 0);
 return { pezzi, orlo: orlo.filter(libero) };
}
