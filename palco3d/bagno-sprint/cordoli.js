// Il bordo della strada nel bagno: bolle di sapone per quattro quinti, il resto perle da bagno colorate. Davanti ai due capi della schiuma una fila fitta
// di bolle chiude il passaggio finché il ponte non c'è: scoppiano quando si apre.
// Qui si decide solo dove sta ogni pezzo; la seconda copia, per la regola di gara, è `src/client/main/tracks/70a-cordoli-bagno.js`.
import { generatore } from '../motore/base.js'; import { stendi } from '../motore/bordo.js';
import { P, N, LARGA, SPAZZOLA, daStrada, terreno, locale, lungoSpazzola, mezzaSpazzola, vicinoTaglio, TAGLIO, TELO, SPUGNA, COTONE, FIOC, SAPONI } from './pista.js';
export const TINTE = ['#ff8fb4', '#ffd45e', '#b48cf0', '#ff9f6b'];
// I due bordi: i punti a 126 pixel dal centro, tolti quelli che cadrebbero dentro un altro tratto di strada.
export const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * LARGA * s, z = p.z + p.nz * LARGA * s; return { x, z, p, t: p.i / N, s,
  libero: daStrada(x, z) > LARGA - .03 }; }));
const suRettangolo = (o, x, z, m) => { const { u, v } = locale(o, x, z); return Math.abs(u) < o.l / 2 + m && Math.abs(v) < (o.w ?? .5) / 2 + m; };
// Sullo spazzolino il bordo è lo spazzolino; le rampe hanno i loro fianchi.
const spazzolino = q => { const { u, v } = lungoSpazzola(q.x, q.z); return u > SPAZZOLA.entra - .012 && u < 1.012 && Math.abs(v) < 6 || u > 0 && u < 1 &&
  Math.abs(v) < mezzaSpazzola(u) + .3; };
const bocca = (x, z, m) => { const { t, d } = vicinoTaglio(x, z); return (t < .3 || t > .7) && d < TAGLIO.mezza(t) + m; };
const occupato = q => spazzolino(q) || bocca(q.x, q.z, .55) || suRettangolo(TELO, q.x, q.z, .45) || suRettangolo(SPUGNA, q.x, q.z, .4) ||
  suRettangolo(FIOC, q.x, q.z, .55) || COTONE.some(o => suRettangolo(o, q.x, q.z, .4)) || SAPONI.some(o => Math.hypot(o.x - q.x, o.z - q.z) < o.r + .4);
const BOLLE = ['bolla', 'bolle', 'bolla', 'grappolo'];
export function posaCordoli() {
 const caso = generatore(29), pezzi = []; let passo = 0;
 // la fila che chiude i due imbocchi, lungo il bordo della strada
 RIGHE[0].forEach((q, i, R) => { const prima = R[(i + N - 1) % N]; if (!bocca(q.x, q.z, .28)) { passo = .4; return; }
  passo += Math.hypot(q.x - prima.x, q.z - prima.z); if (passo < .78) return; passo = 0; const u = caso();
  pezzi.push({ x: q.x, z: q.z, nx: q.p.nx, nz: q.p.nz, tipo: 'bolla', sapone: true, porta: true, ry: u * 6.3, s: 1.18 + u * .22, c: '#ffffff' }); });
 stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => {
  if (occupato(q)) return null; const u = caso(), v = caso(), altro = k % 5 === 3;
  return { tipo: altro ? 'perla' : BOLLE[(k + (k / 5 | 0)) % 4], sapone: !altro, porta: false, ry: u * 6.3, s: altro ? .92 + v * .2 : .95 + v * .3,
    c: altro ? TINTE[(k / 5 | 0) % 4] : '#ffffff' }; }, pezzi);
 for (const o of pezzi) { o.y = terreno(o.x, o.z); o.alza = 0; }
 return { pezzi };
}
