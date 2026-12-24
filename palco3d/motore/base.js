// Misure e funzioni comuni. Una unità = lunghezza di Scatto GT = 45 pixel del gioco.
// Assi: x verso destra, z verso chi guarda, h (o y) verso l'alto.
export const PX = 45, DT = 1 / 60, GRAVITA = 24;
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
export const mod = (a, n) => ((a % n) + n) % n;
export const adiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
// Caso ripetibile: stesso seme, stessa gara. Nella fisica non si usa mai Math.random.
export const generatore = seme => { let s = seme >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
