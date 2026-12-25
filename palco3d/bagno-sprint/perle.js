// Le perle da bagno: stanno in un barattolo di vetro accanto al lavabo. All'ultimo giro il barattolo si rovescia, le perle scavalcano il labbro, scendono
// nella conca, attraversano la strada e finiscono in acqua. Solo scena: le auto le spingono via e non se ne accorgono.
import { clamp, lerp, smooth, GRAVITA } from '../motore/base.js'; import { urta } from '../motore/sparsi.js';
import { VASO, ACQUA, LIVELLO, SUOLO, PIANO, conca } from './pista.js';
// Nel barattolo ce ne sono 58, ma sulla strada ne arrivano 38: le altre restano dentro, o la pista si riempie troppo.
export const QUANTE = 58, DENTRO = 20, COLORI = ['#ff7fa8', '#ffcf4a', '#a77bf0', '#4fd3c4', '#ff8f5a'];
// Tempi della caduta, in secondi da quando comincia: traballa, si inclina, batte a terra. Gli stessi dei suoni in `70f-bagno-3d.js`.
export const CADE = { trema: .45, batte: .95, svuota: 2.3 };
const L = { x: Math.cos(VASO.a), z: Math.sin(VASO.a) }; // verso dove cade

export function creaPerle(caso) {
 return Array.from({ length: QUANTE }, (_, i) => { const r = .24 + caso() * .1, giro = i % 7 / 7 * 6.283 + (i / 7 | 0) * .5, d = i % 7 === 6 ? .1 : .72, y = .32 + (i / 7 | 0) * .31;
  return { i, r, x: VASO.x + Math.cos(giro) * d, z: VASO.z + Math.sin(giro) * d, y, vx: 0, vz: 0, vy: 0, gx: Math.cos(giro) * d, gz: Math.sin(giro) * d, h: y, dentro: true,
    esce: i < DENTRO ? Infinity : CADE.trema + .32 + (1 - (i - DENTRO) / (QUANTE - DENTRO)) * (CADE.svuota - CADE.trema - .32), u: caso(), v: caso(), galla: 0, rx: 0, rz: 0 }; });
}
// Come sta il barattolo `t` secondi dopo l'inizio: `piega` in radianti attorno al bordo della base, `scende` = quanto si è spostato.
export function barattoloOra(t) {
 if (t == null || t < 0) return { piega: 0, trema: 0 }; const { trema: a, batte: b } = CADE;
 if (t < a) return { piega: .06 * Math.sin(t * 22) * smooth(t / .2), trema: 1 }; const k = clamp((t - a) / (b - a), 0, 1), giu = Math.PI / 2 * k * k;
 return { piega: t < b ? giu : Math.PI / 2 - .09 * Math.abs(Math.sin((t - b) * 13)) * Math.exp(-(t - b) * 6), trema: 0 };
}
// La pendenza della conca spinge le perle in giù, più di una vera discesa: devono attraversare la strada, non restarci.
const E = .12, SPINTA = 1.9, china = (x, z) => [(conca(x + E, z) - conca(x - E, z)) / (2 * E), (conca(x, z + E) - conca(x, z - E)) / (2 * E)];
export function muoviPerle(perle, crollo, dt, cars) {
 if (crollo == null) return; const { piega } = barattoloOra(crollo), s = Math.sin(piega), c = Math.cos(piega); let onda = null;
 for (const o of perle) {
  if (o.dentro) { // segue il barattolo che si inclina; quando tocca a lei esce dalla bocca
   const avanti = o.gx * L.x + o.gz * L.z, lato = -o.gx * L.z + o.gz * L.x, a = VASO.r + (avanti - VASO.r) * c + o.h * s, su = o.h * c - (avanti - VASO.r) * s;
   // quelle che restano si adagiano sul fianco del barattolo coricato
   o.x = VASO.x + L.x * a - L.z * lato; o.z = VASO.z + L.z * a + L.x * lato; o.y = Math.max(o.r, su * (1 - .62 * smooth((crollo - CADE.batte) / .5)));
   if (crollo < o.esce) continue; const v = 5.2 + o.u * 4.6, g = (o.v - .5) * 1.5; o.dentro = false; o.x = VASO.x + L.x * (VASO.r + VASO.h + .15) - L.z * lato * .5;
   o.z = VASO.z + L.z * (VASO.r + VASO.h + .15) + L.x * lato * .5; o.y = .5 + o.v * .5; o.vx = L.x * v - L.z * g * v * .5; o.vz = L.z * v + L.x * g * v * .5; o.vy = 1.2 + o.u * 2.4; continue; }
  if (o.via) continue; const n = Math.max(1, Math.ceil(dt / .0167)), h = dt / n;
  for (let k = 0; k < n; k++) {
   const d = Math.hypot(o.x - ACQUA.x, o.z - ACQUA.z), bagnata = d < ACQUA.r - .15, terra = bagnata ? LIVELLO - o.r * .35 : conca(o.x, o.z); o.vy -= GRAVITA * h; o.x += o.vx * h; o.z += o.vz * h;
   o.y += o.vy * h; if (o.y - o.r <= terra) { if (bagnata && !o.galla) { o.galla = 1; if (o.vy < -1.2) onda = o; } const forte = o.vy < -1.6; o.y = terra + o.r;
    if (bagnata) { o.vy = 0; const a = Math.exp(-h * 1.6); o.vx = o.vx * a + (ACQUA.z - o.z) * .03 * h; o.vz = o.vz * a - (ACQUA.x - o.x) * .03 * h; // la corrente gira piano
     if (d > ACQUA.r - o.r - .35) { const nx = (o.x - ACQUA.x) / d, nz = (o.z - ACQUA.z) / d, q = o.vx * nx + o.vz * nz; if (q > 0) { o.vx -= nx * q * 1.4; o.vz -= nz * q * 1.4; } } }
    else { o.vy = forte ? -o.vy * .46 : 0; const [px, pz] = china(o.x, o.z), a = Math.exp(-h * .5); o.vx = o.vx * a - px * GRAVITA * SPINTA * h; o.vz = o.vz * a - pz * GRAVITA * SPINTA * h; } } }
  if (o.y < 1.2) urta(o, cars); const v = Math.hypot(o.vx, o.vz); if (v > .01) { o.rx += o.vz / o.r * dt; o.rz -= o.vx / o.r * dt; }
  if (o.z > PIANO.z1 + .4 || o.x < PIANO.x0 || o.x > PIANO.x1 || o.y < SUOLO + 2) o.via = true;
 }
 return onda;
}
export { lerp };
