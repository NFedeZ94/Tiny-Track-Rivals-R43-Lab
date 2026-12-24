// Il bordo della pista sul panno: fiches da gioco basse e rade, rosse e bianche nelle curve, blu nei rettilinei; il resto tappi, noccioline e dadi.
// Qui si decide solo dove sta ogni pezzo; la seconda copia, per la regola di gara, è `src/client/main/tracks/70a-cordoli-biliardo.js`.
import { generatore } from '../motore/base.js'; import { stendi } from '../motore/bordo.js';
import { RIGHE, BIGLIE, STECCHE, GESSI, ASTE, COLPO, lungoStecca, dentroTavolo, vicinoBuca } from './pista.js';
const B = globalThis.TTRBoxTrack, TAPPI = ['#e8b23a', '#d8453c', '#3d8fd1', '#e9e4d8'];
// Le biglie che si muovono partono da qui: niente pezzi sotto di loro.
const MOBILI = [...B.balls.filter(o => [9, 10, 11].includes(o.n)).map(o => ({ x: o.x / 45, z: o.y / 45 })), COLPO.biglia, COLPO.bianca];
const occupato = (x, z) => !dentroTavolo(x, z, .4) || vicinoBuca(x, z, .75) || [...BIGLIE, ...MOBILI].some(b => Math.hypot(b.x - x, b.z - z) < 1.35) ||
  GESSI.some(g => Math.hypot(g.x - x, g.z - z) < g.lato * .72 + .35) || STECCHE.some(s => { const { u, v } = lungoStecca(s, x, z);
    return Math.abs(v) < .8 && Math.abs(u) < s.lungo / 2 + .5; }) || ASTE.some((a, i) => { const b = ASTE[(i + 1) % 3], dx = b.x - a.x, dz = b.z - a.z,
    t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz))); return Math.hypot(a.x + dx * t - x, a.z + dz * t - z) < .75; });
const ALTRO = ['tappo', 'nocciolina', 'tappo', 'dado'];
export function posaCordoli() {
 const caso = generatore(23); let altri = 0;
 const pezzi = stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => {
  if (occupato(q.x, q.z)) return null; const u = caso(), v = caso(), curva = Math.abs(q.p.k) > .14;
  // quattro fiches su cinque; il quinto pezzo cambia ogni volta
  const altro = k % 5 === 3, tipo = altro ? ALTRO[altri++ % ALTRO.length] : curva ? k % 2 ? 'rossa' : 'bianca' : k % 2 ? 'blu' : 'bianca';
  const o = { tipo, fiche: !altro, porta: false, ry: u * 6.3, s: 1 + v * .06, alza: 0 };
  if (tipo === 'tappo') Object.assign(o, { c: TAPPI[altri % 4], rx: v * .12 - .06 });
  else if (tipo === 'nocciolina') Object.assign(o, { alza: .12, k: .9 + v * .2 });
  else if (tipo === 'dado') Object.assign(o, { alza: .14, c: altri % 8 ? '#fff6ea' : '#ff5648' });
  return o; });
 for (const o of pezzi) o.y = o.alza;
 return { pezzi };
}
