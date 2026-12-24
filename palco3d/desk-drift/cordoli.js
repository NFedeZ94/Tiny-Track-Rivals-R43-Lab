// Il bordo della strada sulla scrivania: graffette colorate per quattro quinti, il resto puntine, mollette, gommine e trucioli di matita.
// Qui si decide solo dove sta ogni pezzo; la seconda copia, per la regola di gara, è `src/client/main/tracks/70a-cordoli-scrivania.js`.
import { generatore } from '../motore/base.js'; import { stendi } from '../motore/bordo.js';
import { P, N, ORLO, daStrada, sulPiano, PONTE, CARTOLERIA, FOGLI, OGGETTI, inLago, locale, PUNTINA_A } from './pista.js';
export const PLASTICA = ['#e0353a', '#2f6fe0', '#ffc531', '#2fae66', '#f3efe6'];
// I due bordi: i punti a 131 pixel dal centro, tolti quelli che cadrebbero dentro un altro tratto di strada.
export const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * ORLO * s, z = p.z + p.nz * ORLO * s; return { x, z, p, t: p.i / N, s,
  libero: daStrada(x, z) > ORLO - .03 }; }));
const suRettangolo = (o, x, z, m) => { const { u, v } = locale(o, x, z); return Math.abs(u) < o.l / 2 + m && Math.abs(v) < o.w / 2 + m; };
// Sul vuoto non ci sono cordoli: il bordo è il bordo della scrivania.
const poggia = (x, z) => [0, 1.57, 3.14, 4.71].every(a => sulPiano(x + Math.cos(a) * .7, z + Math.sin(a) * .7));
// Davanti alla scorciatoia. All'inizio il bordo della strada continua come se non ci fosse; il righello, scattando al suo posto, soffia via i pezzi con
// `porta`. All'uscita, dove il righello ha il perno, non ce ne sono mai.
const daPorta = (x, z) => x > PONTE.x1 - 2.6 && x < PONTE.x1 + 2.6 && Math.abs(z - PONTE.z) < PONTE.mezza + .5;
const uscita = (x, z) => x > PONTE.x0 - 1.6 && x < PONTE.x0 + 3.6 && z > PONTE.z - PONTE.mezza - .5 && z < PONTE.z + PONTE.mezza + 2.4;
const occupato = (x, z) => !poggia(x, z) || uscita(x, z) || inLago(x, z, .3) || Math.hypot(x - PUNTINA_A.x, z - PUNTINA_A.z) < .95 ||
  CARTOLERIA.some(o => suRettangolo(o, x, z, .78)) || FOGLI.some(o => suRettangolo(o, x, z, .5)) || OGGETTI.some(o => Math.hypot(o.x - x, o.z - z) < o.r + .4);
const ALTRO = t => t > .9 || t < .1 ? 'molletta' : t < .42 ? 'puntina' : t < .62 ? 'gommina' : t < .82 ? 'truciolo' : 'puntina';
export function posaCordoli() {
 const caso = generatore(37);
 const pezzi = stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => {
  if (occupato(q.x, q.z)) return null; const u = caso(), v = caso(), altro = k % 5 === 3, tipo = altro ? ALTRO(q.t) : 'graffetta';
  // le graffette seguono la strada, un poco storte; il loro asse lungo è x
  const o = { tipo, graffetta: !altro, porta: daPorta(q.x, q.z), ry: -q.p.a + (u - .5) * .7, s: 1 + v * .08, alza: 0, c: PLASTICA[(k * 3 + (k / 5 | 0)) % 5] };
  if (tipo === 'graffetta') Object.assign(o, { rx: (v - .5) * .14, alza: .07 });
  else if (tipo === 'puntina') Object.assign(o, { ry: u * 6.3, rx: v * .16 - .08 });
  else if (tipo === 'molletta') Object.assign(o, { c: ['#1d2430', '#e0353a', '#2f6fe0', '#ffc531'][k % 4] });
  else if (tipo === 'gommina') Object.assign(o, { c: ['#ff8fa6', '#7fd0c0', '#ffd36b'][k % 3], ry: u * 6.3 });
  else if (tipo === 'truciolo') Object.assign(o, { tipo: k % 2 ? 'trucioloRosso' : 'trucioloBlu', c: '#ffffff', ry: u * 6.3, rx: v * .2 - .1, alza: .02 });
  return o; });
 for (const o of pezzi) o.y = o.alza;
 return { pezzi };
}
