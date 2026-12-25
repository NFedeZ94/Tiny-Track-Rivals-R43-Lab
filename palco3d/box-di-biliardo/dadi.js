// I dadi: poco dopo il colpo di stecca del secondo giro qualcuno ne lancia due sul tavolo. Rimbalzano sul panno, rotolano sulla strada e ci restano:
// chi li prende li fa schizzare via, e nessuno rallenta. È solo scena, quindi ogni telefono la calcola per conto suo.
import { GRAVITA, clamp } from '../motore/base.js'; import { urta } from '../motore/sparsi.js'; import { DADI, NASO, terreno, vicinoBuca } from './pista.js';
const L = DADI.lato, M = L / 2, TONDO = L * .64; // TONDO: quanto avanza un dado che gira di un radiante

// Gira ancora il dado (`q` = x, y, z, w) di `a` attorno a un asse del tavolo.
function gira(q, x, y, z, a) {
 const s = Math.sin(a / 2), w = Math.cos(a / 2), [i, j, k, r] = q; x *= s; y *= s; z *= s;
 q[0] = w * i + x * r + y * k - z * j; q[1] = w * j - x * k + y * r + z * i; q[2] = w * k + x * j - y * i + z * r; q[3] = w * r - x * i - y * j - z * k;
 const n = Math.hypot(...q); for (let t = 0; t < 4; t++) q[t] /= n;
}
// I tre assi del dado visti dal tavolo, e quanto sta alto il centro quando tocca con lo spigolo più basso.
const assi = ([x, y, z, w]) => [[1 - 2 * (y * y + z * z), 2 * (x * y + w * z), 2 * (x * z - w * y)], [2 * (x * y - w * z), 1 - 2 * (x * x + z * z),
  2 * (y * z + w * x)], [2 * (x * z + w * y), 2 * (y * z - w * x), 1 - 2 * (x * x + y * y)]];
const alto = q => M * assi(q).reduce((s, a) => s + Math.abs(a[1]), 0);

export const creaDadi = caso => DADI.lanci.map((d, i) => ({ i, x: d.da[0], y: d.da[1], z: d.da[2], vx: d.v[0], vy: d.v[1], vz: d.v[2], r: L * .6,
  q: [caso(), caso(), caso(), caso()].map(v => v - .5), asse: [d.v[2], 0, -d.v[0]], gira: 9 + 4 * caso(), fase: 'mano', caso, colpi: 0 }));

// Le sponde lo rimandano indietro, l'altro dado lo scosta.
function pareti(o, l) {
 for (const [k, v, da, a] of [['x', 'vx', NASO.x0 + M, NASO.x1 - M], ['z', 'vz', NASO.z0 + M, NASO.z1 - M]])
  if (o.y < 2 && (o[k] < da && o[v] < 0 || o[k] > a && o[v] > 0)) { o[k] = clamp(o[k], da, a); o[v] *= -.5; }
 for (const p of l) {
  const dx = o.x - p.x, dz = o.z - p.z, d = Math.hypot(dx, dz) || 1, m = L * 1.15 - d;
  if (p === o || p.fase === 'via' || p.fase === 'mano' || m <= 0 || Math.abs(o.y - p.y) >= L) continue;
  o.x += dx / d * m; o.z += dz / d * m; if (p.fase === 'fermo') { p.fase = 'rotola'; p.vx -= dx / d * 1.6; p.vz -= dz / d * 1.6; }
 }
}
function vola(o, suolo, dt, rumore) {
 o.vy -= GRAVITA * dt; o.y += o.vy * dt; const n = Math.hypot(...o.asse) || 1; gira(o.q, o.asse[0] / n, o.asse[1] / n, o.asse[2] / n, o.gira * dt);
 const h = suolo + alto(o.q); if (o.y > h || o.vy > 0) return;
 o.y = h; if (o.vy >= -2) { o.fase = 'rotola'; return; }
 if (o.colpi++ < 9) rumore('dado', o.x, o.z);
 // un dado non rimbalza dritto: perde slancio e scarta un po' di lato
 const k = .72 + .12 * o.caso(), a = (o.caso() - .5) * .7, c = Math.cos(a) * k, s = Math.sin(a) * k;
 [o.vx, o.vz] = [o.vx * c - o.vz * s, o.vx * s + o.vz * c]; o.vy *= -.36; o.asse = [o.vz, 0, -o.vx]; o.gira = Math.hypot(o.vx, o.vz) / TONDO;
}
// Rotola a scatti, da una faccia all'altra, e il panno lo ferma presto.
function rotola(o, suolo, dt) {
 const v = Math.hypot(o.vx, o.vz), u = Math.max(0, v - (2.6 + .42 * v) * dt);
 if (v > .01) { gira(o.q, o.vz / v, 0, -o.vx / v, v * dt / TONDO); o.vx *= u / v; o.vz *= u / v; }
 o.y = suolo + alto(o.q); if (u < 1.5) o.fase = 'posa';
}
// Si posa sulla faccia più vicina.
function posa(o, suolo, dt) {
 const A = assi(o.q).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))[0], k = Math.sign(A[1]) || 1, x = -A[2] * k, z = A[0] * k, s = Math.hypot(x, z);
 const manca = Math.atan2(s, Math.abs(A[1])), f = Math.exp(-7 * dt); if (s > 1e-4) gira(o.q, x / s, 0, z / s, Math.min(manca, 6.5 * dt));
 o.vx *= f; o.vz *= f; o.y = suolo + alto(o.q); if (manca < .005) { o.vx = o.vz = 0; o.fase = 'fermo'; }
}

// `ora` = secondi dal lancio, null finché nessuno li lancia. `rumore(nome, x, z)` dice che cosa si è sentito e dove.
export function muoviDadi(l, ora, dt, cars, rumore) {
 for (const o of l) {
  if (o.fase === 'mano') {
   if (ora === null || ora < o.i * .14) continue; gira(o.q, 1, 0, 0, o.i); o.fase = 'volo';
   // chi arriva a gara già avanti li trova fermi dove di solito si fermano
   if (ora > 5) Object.assign(o, { x: DADI.fermi[o.i][0], z: DADI.fermi[o.i][1], y: M, q: [0, 0, 0, 1], vx: 0, vy: 0, vz: 0, fase: 'fermo' });
  }
  if (!(dt > 0) || o.fase === 'via') continue;
  if (o.fase === 'buca') { o.vy -= GRAVITA * dt; o.y += o.vy * dt; if (o.y < -2.6) o.fase = 'via'; continue; }
  if (o.y < terreno(o.x, o.z) + L * 1.3) { // una botta: salta e gira attorno al verso in cui parte
   const b = urta(o, cars); if (b > .8) { Object.assign(o, { fase: 'volo', vy: Math.min(4.6, 1.2 + b * .3), asse: [o.vz, (o.caso() - .5) * b, -o.vx],
     gira: 3 + b * 1.1 }); rumore('dado', o.x, o.z); }
  }
  if (o.fase === 'fermo') continue;
  o.x += o.vx * dt; o.z += o.vz * dt; pareti(o, l); const suolo = terreno(o.x, o.z);
  if (o.y < suolo + L && vicinoBuca(o.x, o.z, -.1)) { o.fase = 'buca'; o.vy = 0; rumore('buca', o.x, o.z); continue; }
  if (o.fase === 'volo') vola(o, suolo, dt, rumore); else if (o.fase === 'rotola') rotola(o, suolo, dt); else posa(o, suolo, dt);
 }
}
