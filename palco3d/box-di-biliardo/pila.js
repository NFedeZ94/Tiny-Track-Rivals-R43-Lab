// La pila di fiches: sta in piedi fino all'ultimo giro, trema, si piega verso la strada e crolla. Qualcuna rotola, le altre girano su se stesse
// finché si posano. Quando crolla lo decide la regola di gara (`pioggia` in 70-regole-3d.js); le auto le spostano senza rallentare.
import { GRAVITA, clamp, smooth } from '../motore/base.js'; import { urta } from '../motore/sparsi.js';
import { PILA, NASO, terreno } from './pista.js';
const R = PILA.r, H = PILA.spessa, VERSO = 1.32, META = Math.PI / 2;

// `asse` e `tilt`: di quanto è inclinata e attorno a quale asse orizzontale; `giro`: rotazione su se stessa.
export const creaPila = caso => Array.from({ length: PILA.quante }, (_, i) => ({ i, x0: PILA.x + (caso() - .5) * .08, z0: PILA.z + (caso() - .5) * .08,
  alto: H * (i + .5), sorte: caso(), sbanda: caso() - .5, giro: caso() * 6.3, asse: VERSO - META, tilt: 0, vt: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
  r: R * .9, fase: 'pila', t: 0 }));

// Quello che c'è sotto una fiche: il panno, o le altre fiches su cui è finita.
function sotto(o, l) {
 let h = terreno(o.x, o.z); for (const q of l) if (q !== o && q.fase !== 'volo' && q.fase !== 'rotola' && q.y < o.y && Math.hypot(q.x - o.x, q.z - o.z) < R *
   1.5) h = Math.max(h, q.y + H / 2); return h;
}
function posa(o, amp) { o.fase = 'trottola'; o.tilt = amp; o.vy = 0; }
export function muoviPila(l, ora, dt, cars) {
 for (const o of l) {
  if (o.fase === 'pila') {
   const t = ora ?? 0, piega = Math.sin(t * 27) * .03 * smooth(t / .08) * (1 - smooth((t - .3) / .2)) + .44 * smooth((t - .28) / .34) ** 2,
     s = Math.sin(piega) * o.alto; Object.assign(o, { tilt: piega, x: o.x0 + Math.cos(VERSO) * s, z: o.z0 + Math.sin(VERSO) * s, y: Math.cos(piega) * o.alto });
   if (t < PILA.crolla) continue;
   // più stava in alto, più vola lontano: le ultime arrivano dall'altra parte della strada
   const k = o.i / (l.length - 1), v = .8 + 8.8 * k * (.7 + .5 * o.sorte), a = VERSO + o.sbanda * 1.8; Object.assign(o, {
     fase: 'volo', vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: .4 + o.sorte * 1.4, vt: 2 + 7 * o.sorte, asse: a - META });
  }
  if (!(dt > 0) || o.fase === 'ferma' && !cars.some(c => Math.abs(c.rx - o.x) < 1.6 && Math.abs(c.rz - o.z) < 1.6)) continue;
  const suolo = sotto(o, l); o.t += dt;
  if (o.fase !== 'volo' || o.y < suolo + .6) { const b = urta(o, cars); // la botta la fa saltare in piedi: gira in aria e si riposa
    if (b > 2.4) Object.assign(o, { fase: 'volo', vy: Math.min(3.8, 1 + b * .3), vt: (o.i % 2 ? 1 : -1) * (3 + b * .5), asse: Math.atan2(o.vz, o.vx) - META,
      y: Math.max(o.y, suolo + H), tilt: o.fase === 'rotola' ? META : o.tilt, rotolata: true });
    else if (b > 0 && o.fase === 'ferma') posa(o, .08); }
  o.x += o.vx * dt; o.z += o.vz * dt;
  if (o.x < NASO.x0 + R || o.x > NASO.x1 - R) { o.x = clamp(o.x, NASO.x0 + R, NASO.x1 - R); o.vx *= -.5; }
  if (o.z < NASO.z0 + R || o.z > NASO.z1 - R) { o.z = clamp(o.z, NASO.z0 + R, NASO.z1 - R); o.vz *= -.5; }
  if (o.fase === 'volo') {
   o.vy -= GRAVITA * dt; o.y += o.vy * dt; o.tilt += o.vt * dt; const basso = suolo + R * Math.abs(Math.sin(o.tilt)) + H / 2 * Math.abs(Math.cos(o.tilt));
   if (o.y > basso || o.vy > 0) continue; o.y = basso; o.vx *= .8; o.vz *= .8;
   if (o.vy < -3) { o.vy *= -.3; o.vt *= -.5; continue; }
   if (o.i % 4 === 3 && !o.rotolata) { Object.assign(o, { fase: 'rotola', rotolata: true, t: 0, corsa: 3.4 + o.sorte * 1.6, verso: Math.atan2(o.vz, o.vx) +
     o.sbanda, curva: o.sbanda > 0 ? 1.1 : -1.1 }); continue; }
   posa(o, Math.abs(((o.tilt + META) % Math.PI + Math.PI) % Math.PI - META));
  }
  if (o.fase === 'rotola') { // sul bordo, in curva, sempre più piano: poi si corica
   o.corsa -= 1.7 * dt; o.verso += o.curva * dt; o.vx = Math.cos(o.verso) * o.corsa; o.vz = Math.sin(o.verso) * o.corsa; o.asse = o.verso;
   o.giro += o.corsa / R * dt; o.tilt = META - .16 * Math.sign(o.curva); o.y = suolo + R; if (o.corsa < 1.1) posa(o, 1.3);
  } else if (o.fase === 'trottola') {
   const f = Math.exp(-3.4 * dt); o.vx *= f; o.vz *= f; o.tilt -= (o.tilt > .5 ? 3.4 : .4 + o.tilt * 1.3) * dt; o.asse += dt * (6 + 3.4 / (o.tilt + .16));
   if (o.tilt < .012) { o.tilt = 0; if (Math.hypot(o.vx, o.vz) < .05) { o.vx = o.vz = 0; o.fase = 'ferma'; } else o.tilt = .012; }
   o.y = suolo + R * Math.sin(o.tilt) + H / 2 * Math.cos(o.tilt);
  }
 }
}
