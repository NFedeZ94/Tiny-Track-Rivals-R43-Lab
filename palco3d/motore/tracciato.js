// Da pochi nodi [x, z, mezzaCorsia] a molti punti equidistanti con direzione, normale e curvatura.
import { mod, adiff, lerp, clamp } from './base.js';

export function campiona(nodi, { punti = 1400, chiuso = true } = {}) {
 const M = nodi.length, tratti = chiuso ? M : M - 1;
 const nodo = (i, k) => nodi[chiuso ? mod(i, M) : clamp(i, 0, M - 1)][k];
 const curva = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
 const valore = (f, k) => { const i = Math.floor(f), t = f - i; return curva(nodo(i - 1, k), nodo(i, k), nodo(i + 1, k), nodo(i + 2, k), t); };
 const fini = [];
 for (let i = 0; i < tratti; i++) for (let k = 0; k < 12; k++) { const f = i + k / 12; fini.push({ f, x: valore(f, 0), z: valore(f, 1), w: valore(f, 2) }); }
 if (!chiuso) fini.push({ f: tratti, x: nodi[M - 1][0], z: nodi[M - 1][1], w: nodi[M - 1][2] });
 const F = fini.length, cum = [0], ultimo = chiuso ? F : F - 1;
 for (let i = 1; i <= ultimo; i++) { const a = fini[i - 1], b = fini[i % F]; cum.push(cum[i - 1] + Math.hypot(b.x - a.x, b.z - a.z)); }
 const LUNG = cum.at(-1), N = punti, P = [];
 let j = 0;
 for (let i = 0; i < N; i++) {
  const s = chiuso ? LUNG * i / N : LUNG * i / (N - 1);
  while (j < ultimo - 1 && cum[j + 1] < s) j++;
  const a = fini[j], b = fini[(j + 1) % F], t = (s - cum[j]) / (cum[j + 1] - cum[j]);
  P.push({ s, i, f: lerp(a.f, j + 1 === F ? M : b.f, t), x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t), w: lerp(a.w, b.w, t) });
 }
 const vicino = i => P[chiuso ? mod(i, N) : clamp(i, 0, N - 1)], passo = LUNG / (chiuso ? N : N - 1);
 for (const p of P) { const a = vicino(p.i - 2), b = vicino(p.i + 2); p.a = Math.atan2(b.z - a.z, b.x - a.x); p.nx = -Math.sin(p.a); p.nz = Math.cos(p.a); }
 for (const p of P) p.k = adiff(vicino(p.i + 6).a, vicino(p.i - 6).a) / (12 * passo);
 const sDi = f => { let lo = 0, hi = N - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (P[m].f < f) lo = m + 1; else hi = m; } return P[lo].s; };
 const iDi = f => chiuso ? Math.round(sDi(f) / LUNG * N) % N : Math.round(sDi(f) / passo);
 return { P, N, M, LUNG, passo, chiuso, sDi, iDi };
}

// Punto del percorso più vicino, cercato attorno a dov'era l'auto. off > 0 = a destra della marcia.
export function vicino(T, x, z, i, finestra = 26) {
 const { P, N, chiuso } = T;
 let d0 = 1e9, bi = i;
 for (let k = -finestra; k <= finestra; k++) {
  const j = chiuso ? mod(i + k, N) : clamp(i + k, 0, N - 1), p = P[j], d = (p.x - x) ** 2 + (p.z - z) ** 2;
  if (d < d0) { d0 = d; bi = j; }
 }
 const p = P[bi], X = x - p.x, Z = z - p.z;
 return { i: bi, p, lon: X * Math.cos(p.a) + Z * Math.sin(p.a), off: X * p.nx + Z * p.nz };
}
