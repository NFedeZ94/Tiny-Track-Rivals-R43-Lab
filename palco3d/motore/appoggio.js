// Come un'auto sta sulla strada: quattro ruote, lette dal modello. Qualunque cosa faccia il corpo, nessuna ruota finisce sotto ciò che si vede.
import { clamp } from './base.js';
const GRADINO = .42;

// I quattro appoggi { a = avanti, b = a destra }: in ogni angolo del modello, il mezzo del battistrada fra i punti che toccano terra.
export function ruote(p) {
 const n = p.length / 3, r = [];
 for (const sa of [1, -1]) for (const sb of [1, -1]) {
  let a0 = 9, a1 = -9, b = 0;
  for (let i = 0; i < n; i++) { const x = p[i * 3] * sa, z = p[i * 3 + 2] * sb; if (p[i * 3 + 1] > .03 || x < .12 || z < .1) continue;
    a0 = Math.min(a0, x); a1 = Math.max(a1, x); b = Math.max(b, z); }
  r.push(a1 > 0 ? { a: sa * (a0 + a1) / 2, b: sb * (b - .03) } : { a: sa * .33, b: sb * .24 });
 }
 return r;
}
// Quote del suolo sotto le ruote di un'auto diritta: `suolo(x, z)` è ciò che si vede. Un muro accanto non è un appoggio.
export function terra(R, x, z, ra, suolo) {
 const c = Math.cos(ra), s = Math.sin(ra), h0 = suolo(x, z); return R.map(({ a, b }) => { const h = suolo(x + c * a - s * b, z + s * a + c * b);
   return Math.abs(h - h0) > GRADINO ? h0 : h; });
}
// Inclinazione che segue il suolo: beccheggio e rollio come li vuole `rotation.set(rol, -ra, bec, 'YXZ')`.
export function pendenza(R, h) {
 const passo = (R[0].a + R[1].a - R[2].a - R[3].a) / 2, carreggiata = (R[0].b - R[1].b + R[2].b - R[3].b) / 2;
 return { bec: clamp(Math.atan2((h[0] + h[1] - h[2] - h[3]) / 2, passo), -.7, .7), rol: clamp(-Math.atan2((h[0] - h[1] + h[2] - h[3]) / 2,
   carreggiata), -.5, .5) };
}
// Quanto va alzato il corpo, che sta a quota `y` con questa inclinazione, perché tutte le ruote stiano sopra il suolo.
export function alza(R, x, y, z, ra, rol, bec, suolo) {
 const c = Math.cos(ra), s = Math.sin(ra), cb = Math.cos(bec), sb = Math.sin(bec), cr = Math.cos(rol), sr = Math.sin(rol); let su = 0;
 for (const { a, b } of R) { const u = a * cb, w = a * sb * sr + b * cr, h = suolo(x + c * u - s * w, z + s * u + c * w), d = h - (y + a * sb * cr - b * sr);
   if (d > su && h - y < GRADINO) su = d; }
 return su;
}
