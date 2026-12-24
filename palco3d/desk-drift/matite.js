// Il portapenne e le matite: stanno in piedi fino all'ultimo giro, poi il barattolo dondola, cade di lato e le matite rotolano attraverso la strada.
// Quando cade lo decide la regola di gara (`pioggia` in 70c-scrivania-3d.js); le auto spostano le matite senza rallentare. Solo scena.
import { GRAVITA, clamp, smooth } from '../motore/base.js';
import { PORTAPENNE, OGGETTI, terreno, sulPiano } from './pista.js'; import { posaCordoli } from './cordoli.js';
export const QUANTE = 9, MEZZA = 2.15, GROSSA = .17; // quante, mezza lunghezza, raggio
export const CADE = { verso: .42, crolla: .55 }; // direzione in cui si rovescia, e dopo quanti secondi batte sul piano: `crolla` è quello della regola
const C = PORTAPENNE, ux = Math.cos(CADE.verso), uz = Math.sin(CADE.verso), LIMITI = { z0: 39.1, z1: 47.6 };
// Dove resta il barattolo una volta coricato: un cerchio che ferma le auto, come faceva quando era in piedi.
export const CORICATO = { x: C.x + ux * (C.r + C.h / 2), z: C.z + uz * (C.r + C.h / 2), r: 1.4 };

const vicino = (o, m = 0) => o.x > 28 - m && o.x < 62 + m && o.z > 34 && o.z < 52; // fin dove può finire una matita
// Contro queste si fermano: cucitrice, nastro, tastiera, mouse. Su questi si appoggiano: i pezzi di cordolo del rettilineo, tre punti l'uno.
export const FERMI = OGGETTI.filter(o => vicino(o));
export const SOSTEGNI = posaCordoli().pezzi.filter(o => vicino(o, 2)).flatMap(o => [0, -.36, .36].map(d => ({ x: o.x + Math.cos(o.ry) * d,
  z: o.z - Math.sin(o.ry) * d, h: .25 })));

// Come sta il barattolo `t` secondi dopo l'inizio della caduta: di quanto è inclinato attorno allo spigolo della base, e di quanto è rotolato di lato.
export function barattolo(t) {
 if (t == null) return { piega: 0, rotola: 0 }; const k = CADE.crolla, d = t < k ? Math.sin(t * 21) * .07 * smooth(t / .1) * (1 - smooth((t - .24) / .16)) : 0;
 if (t < k) return { piega: d + Math.PI / 2 * smooth(clamp((t - .2) / (k - .2), 0, 1)) ** 2, rotola: 0 };
 const e = t - k; return { piega: Math.PI / 2 - .2 * Math.abs(Math.sin(e * 11)) * Math.exp(-e * 5),
   rotola: .34 * smooth(e / .9) - .12 * smooth((e - .8) / .7) };
}
// Dal barattolo in piedi (x, y, z attorno al suo centro) a dov'è adesso, dopo la caduta.
export function daBarattolo({ piega, rotola }, x, y, z) {
 const a = x * ux + z * uz - C.r, b = -x * uz + z * ux, c = Math.cos(piega), s = Math.sin(piega), q = a * c + y * s + C.r; // a = lungo il verso della caduta
 return { x: C.x + ux * q - uz * (b + rotola), y: y * c - a * s, z: C.z + uz * q + ux * (b + rotola) };
}
// Ogni matita: centro (x, y, z), verso `a` nel piano, quanto punta in su `p`, quanto è girata su se stessa `giro`.
export const creaMatite = caso => Array.from({ length: QUANTE }, (_, i) => { const g = i / QUANTE * 6.283 + caso() * .4, r = (i % 3 ? .66 : .3) * C.r;
  return { i, sorte: caso(), sbanda: caso() - .5, giro: caso() * 6, fase:
  'dentro', ox: Math.cos(g) * r, oz: Math.sin(g) * r, lx: Math.cos(g + .5) * .16, lz: Math.sin(g + .5) * .16, x: C.x, y: 0, z: C.z, a: 0, p: 1.5,
    vx: 0, vy: 0, vz: 0, w: 0, su: null }; });

function appoggia(o, B) { // finché sta nel barattolo lo segue
 const n = Math.hypot(o.lx, 1, o.lz), y0 = .12 + MEZZA, c = daBarattolo(B, o.ox, y0, o.oz), q = daBarattolo(B, o.ox + o.lx / n, y0 + 1 / n,
   o.oz + o.lz / n), dx = q.x - c.x, dy = q.y - c.y, dz = q.z - c.z;
 Object.assign(o, { x: c.x, y: c.y, z: c.z, a: Math.atan2(dz, dx), p: Math.asin(clamp(dy, -1, 1)) });
}
// Dove due matite si incrociano nel piano: [punto lungo `a`, punto lungo `b`], misurati dal centro. Niente se non si toccano.
function incrocia(a, b) {
 const ax = Math.cos(a.a), az = Math.sin(a.a), bx = Math.cos(b.a), bz = Math.sin(b.a), dx = b.x - a.x, dz = b.z - a.z, D = ax * bz - az * bx;
   if (Math.abs(D) < .05) return null;
 const s = (dx * bz - dz * bx) / D, t = (dx * az - dz * ax) / D; return Math.abs(s) < MEZZA && Math.abs(t) < MEZZA ? [s, t] : null;
}
const alta = (o, s) => o.y + Math.tan(o.p) * s; // quota dell'asse in un punto della matita
// Un'auto contro una matita: due cerchi (muso e coda) contro un'asta rigida che può scivolare, rotolare e girare.
function urtaAsta(o, cars) {
 let botta = 0; const cx = Math.cos(o.a), cz = Math.sin(o.a);
 for (const c of cars) if (!c.via && !c.inAlto && !c.sotto && !c.cade && Math.abs(c.rx - o.x) < 3 && Math.abs(c.rz - o.z) < 3) for (const d of [.28, -.28]) {
  const X = c.rx + Math.cos(c.ra) * d, Z = c.rz + Math.sin(c.ra) * d, u = clamp((X - o.x) * cx + (Z - o.z) * cz, -MEZZA, MEZZA),
    ex = o.x + cx * u - X, ez = o.z + cz * u - Z, D = Math.hypot(ex, ez), m = GROSSA + .32;
  if (D >= m || D < 1e-6) continue; const nx = ex / D, nz = ez / D, giu = m - D; o.x += nx * giu; o.z += nz * giu;
    const leva = u * (cx * nz - cz * nx), I = MEZZA * MEZZA / 3,
    v = c.vxu * nx + c.vzu * nz - (o.vx * nx + o.vz * nz + o.w * leva); if (v <= 0) continue; const j = 1.25 * v / (1 + leva * leva / I);
      o.vx += nx * j; o.vz += nz * j; o.w += leva * j / I; botta = Math.max(botta, v);
 }
 return botta;
}
// Una matita contro una cosa ferma: torna fuori, rimbalza appena e gira attorno al punto che ha toccato.
function fermaAsta(o) {
 const cx = Math.cos(o.a), cz = Math.sin(o.a);
 for (const q of FERMI) {
  const X = q.x - o.x, Z = q.z - o.z, m = q.r + GROSSA; if (Math.abs(X) > m + MEZZA || Math.abs(Z) > m + MEZZA) continue;
  const u = clamp(X * cx + Z * cz, -MEZZA, MEZZA), ex = cx * u - X, ez = cz * u - Z, D = Math.hypot(ex, ez); if (D >= m || D < 1e-6) continue;
  const nx = ex / D, nz = ez / D, leva = u * (cx * nz - cz * nx), I = MEZZA * MEZZA / 3, k = 1 / (1 + leva * leva / I), giu = (m - D) * k;
  o.x += nx * giu; o.z += nz * giu; o.a += leva * giu / I; const v = o.vx * nx + o.vz * nz + o.w * leva; if (v >= 0) continue;
  const j = -1.2 * v * k; o.vx += nx * j; o.vz += nz * j; o.w += leva * j / I;
 }
}
// Su che cosa poggia un'asta: a terra, sui pezzi di cordolo e sulle matite che ha sotto (`altre`). Sta sui due appoggi più alti ai lati del suo centro.
function sostegno(o, altre) {
 const cx = Math.cos(o.a), cz = Math.sin(o.a), A = [[-MEZZA, 0]], B = [[MEZZA, 0]]; for (const q of altre) (q[0] < 0 ? A : B).push(q);
 for (const q of SOSTEGNI) { const X = q.x - o.x, Z = q.z - o.z; if (Math.abs(X) > MEZZA + .3 || Math.abs(Z) > MEZZA + .3) continue;
   const u = X * cx + Z * cz; if (Math.abs(u) < MEZZA + .15 && Math.abs(Z * cx - X * cz) < GROSSA + .16) (u < 0 ? A : B).push([u, q.h]); }
 let alza = 0, piega = 0; for (const [a, h] of A) for (const [b, k] of B) { const m = (k - h) / (b - a), y = h - m * a; if (y > alza) { alza = y; piega = m; } }
 return { alza, piega: Math.atan(piega) };
}
export function muoviMatite(l, t, dt, cars) {
 const B = barattolo(t);
 for (const o of l) {
  if (o.fase === 'dentro') { appoggia(o, B); if (t == null || t < CADE.crolla - .03 + o.i * .055) continue;
   // escono dalla bocca nel verso della caduta e rotolano verso la strada: la prima è la più svelta, così la attraversano in fila senza accavallarsi
   const v = 1.8 + 3.2 * o.sorte; Object.assign(o, { fase: 'libera', a: CADE.verso * .35 + o.sbanda * .34, vx: v, vz: 6.3 - 3.2 * o.i / (QUANTE - 1),
     vy: .5 + .6 * o.sorte, w: o.sbanda * .5 }); }
  if (!(dt > 0) || o.fase === 'ferma' && !(o.su && o.su.fase !== 'ferma') && !cars.some(c => Math.abs(c.rx - o.x) < 3 && Math.abs(c.rz - o.z) < 3)) continue;
  // a chi sta sopra lo dice la quota; a pari quota passa sopra quella uscita dopo
  const base = sulPiano(o.x, o.z) ? terreno(o.x, o.z) : -13, sotto = []; o.su = null;
  for (const q of l) if (q !== o && q.fase !== 'dentro') { const k = incrocia(o, q); if (!k) continue; const d = alta(o, k[0]) - alta(q, k[1]);
    if (d > .05 || d > -.05 && q.i < o.i) { sotto.push([k[0], alta(q, k[1]) + GROSSA * .9 - base]); o.su = q; } }
  const { alza, piega } = sostegno(o, sotto), suolo = base + GROSSA + alza, su = o.su;
  if (o.y < suolo + .5) { const b = urtaAsta(o, cars); if (b > 0) { o.fase = 'libera'; if (b > 2) o.vy = Math.max(o.vy, Math.min(3, .8 + b * .22)); } }
  const c = Math.cos(o.a), s = Math.sin(o.a); let lungo = o.vx * c + o.vz * s, largo = -o.vx * s + o.vz * c; const terra = o.y <= suolo + .01;
  if (terra) { lungo *= Math.exp(-4.5 * dt); largo *= Math.exp(-.55 * dt); largo -= Math.sign(largo) * Math.min(Math.abs(largo), .9 * dt);
    o.w *= Math.exp(-3 * dt); }
  // quella finita di traverso su un'altra non ci resta in bilico: si gira e ne rotola giù
  if (terra && su) { const d = Math.sin(su.a - o.a) * Math.sign(Math.cos(su.a - o.a)); o.w += clamp(d * 9, -3, 3) * dt * 3;
    largo += (o.z > 46.4 ? -5 : 5) * dt; }
  o.vx = c * lungo - s * largo; o.vz = s * lungo + c * largo; o.x += o.vx * dt; o.z += o.vz * dt; o.a += o.w * dt; o.giro += largo / GROSSA * dt;
  if (o.z < LIMITI.z0 && o.vz < 0 || o.z > LIMITI.z1 && o.vz > 0) { o.z = clamp(o.z, LIMITI.z0, LIMITI.z1); o.vz *= -.4; } fermaAsta(o);
  o.vy -= GRAVITA * dt; o.y += o.vy * dt; o.p = piega + (o.p - piega) * Math.exp(-(o.y < suolo + 1 ? 13 : 4) * dt);
    if (o.y <= suolo) { o.y = Math.min(suolo, o.y + 6 * dt);
    o.vy = o.vy < -2.4 ? -o.vy * .32 : 0; }
  if (terra && Math.hypot(o.vx, o.vz) < .04 && Math.abs(o.w) < .05 && Math.abs(o.p - piega) < .01 && suolo - o.y < .01) Object.assign(o, {
    fase: 'ferma', vx: 0, vz: 0, w: 0, y: suolo, p: piega });
 }
}
