// I cordoli in scena, uguali per tutti i circuiti: uno stampo per tipo, ripetuto. Chi striscia fa saltellare un pezzo, chi scavalca lo fa volare via.
import * as T from 'three';
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(), VIA = 6;
const posa = (o, x = 0, y = 0, z = 0, a = 0, k = 1) => { M.compose(V.set(o.x + x, o.y + y, o.z + z), Q.setFromEuler(E.set(o.rx + a, o.ry + a * .6,
  o.rz + a * .8, 'YXZ')), S.setScalar(Math.max(1e-4, o.s * k))); o.m.setMatrixAt(o.i, M); o.m.instanceMatrix.needsUpdate = true; };
// Appoggia in scena una lista di pezzi dello stesso tipo: { x, y, z, rx, ry, rz, s, c, k } con c = colore e k = quanto è chiaro.
export function appoggia(W, stampo, materiale, lista, ombra = true) {
 const m = new T.InstancedMesh(stampo, materiale, lista.length), c = new T.Color(); m.castShadow = ombra; m.receiveShadow = true; m.frustumCulled = false;
 lista.forEach((o, i) => { Object.assign(o, { m, i, s: o.s || 1, rx: o.rx || 0, ry: o.ry || 0, rz: o.rz || 0, t: -1, volo: null }); posa(o);
   m.setColorAt(i, c.set(o.c || '#ffffff').multiplyScalar(o.k || 1)); }); W.S.add(m); return lista;
}
// `forme[tipo]()` = stampo; `materiale` = uno per tutti, o uno per tipo; `polvere` = colore delle schegge quando un pezzo viene scavalcato.
// `scoppia(o)` = il pezzo è una bolla: chi lo scavalca lo fa scoppiare invece di farlo volare via, e non fa ombra.
export function cordoli(W, pezzi, forme, materiale, polvere, scoppia = () => false) {
 W.mossi = new Set(); W.sponde = pezzi; W.polvere = polvere; W.portaAperta = false; for (const o of pezzi) o.scoppia = scoppia(o);
 for (const tipo of new Set(pezzi.map(o => o.tipo))) { const l = pezzi.filter(o => o.tipo === tipo); appoggia(W, forme[tipo](), materiale[tipo] ?? materiale, l, !l[0].scoppia); }
}
const lancia = (W, o, vx, vy, vz) => { Object.assign(o, { volo: 0, dx: 0, dy: .05, dz: 0, vx, vz, vy, g: 0 }); W.mossi.add(o); };
// I colpi arrivano dalla regola di gara. Dopo sei secondi, gli stessi della regola, il pezzo torna al suo posto.
export function cordoliVivi(W, g, dt, app) {
 for (const e of g.cordoli) {
  const o = W.sponde[e.pezzo]; if (!o || o.via) continue;
  if (e.struscia) { if (o.volo == null) { o.t = 0; o.f = .5; W.mossi.add(o); } continue; }
  // schizza avanti e di lato, più svelto dell'auto: così non le resta mai sopra
  const q = g.cars[e.auto], v = Math.hypot(e.vx, e.vz) || 1, ux = e.vx / v, uz = e.vz / v, d = (o.x - q.rx) * -uz + (o.z - q.rz) * ux,
    l = (Math.abs(d) < .06 ? o.i % 2 - .5 : d) < 0 ? -1 : 1, s = 2.6 + o.i % 3 * .6, w = v * 1.15 + .8;
  lancia(W, o, ux * w - uz * l * s, 2 + o.i * 7 % 5 * .3, uz * w + ux * l * s); app.schizzi(o.x, o.y + .15, o.z, 3, W.polvere, 2.4, 2.6);
 }
 for (const o of W.mossi) {
  if (o.volo != null) { // vola, rimbalza, sparisce, poi riappare al suo posto; se la scorciatoia è aperta quelli davanti non tornano più
   o.volo += dt; if (o.volo > VIA) { if (o.via) { W.mossi.delete(o); continue; } const k = Math.min(1, (o.volo - VIA) * 4); posa(o, 0, .3 * (1 - k), 0,
     0, k); if (k >= 1) { o.volo = null; W.mossi.delete(o); } continue; }
   if (o.dy > 0 || o.vy > 0) { o.vy -= 17 * dt; o.dy += o.vy * dt; if (o.dy <= 0) { o.dy = 0; o.vy = o.vy < -1.6 ? -o.vy * .36 : 0; o.vx *= .55;
     o.vz *= .55; } } else { const a = Math.exp(-dt * 5); o.vx *= a; o.vz *= a; }
   o.dx += o.vx * dt; o.dz += o.vz * dt; o.g += Math.hypot(o.vx, o.vz) * dt * 3;
     posa(o, o.dx, o.dy, o.dz, o.g, o.scoppia ? 0 : Math.max(0, Math.min(1, (2.1 - o.volo) * 3))); continue; }
  o.t += dt * 2.8; if (o.t >= 1) { o.t = -1; posa(o); W.mossi.delete(o); continue; } const k = Math.sin(Math.PI * o.t) * o.f;
    posa(o, o.nx * .17 * k, .34 * k, o.nz * .17 * k, Math.sin(o.t * 13) * (1 - o.t) * o.f * .4);
 }
}
// La scorciatoia si apre: i pezzi che la coprivano schizzano via da (x, z) e non tornano fino alla gara dopo.
export function apriPorta(W, x, z) {
 for (const o of W.sponde) if (o.porta && !o.via) { o.via = true; if (o.volo != null) continue; const dx = o.x - x, dz = o.z - z,
   d = Math.hypot(dx, dz) || 1, v = 3.4 + (o.i * 7 % 5) * .5; lancia(W, o, dx / d * v, 4.4 + (o.i * 3 % 4) * .7, dz / d * v + 1); }
}
export function cordoliNuovi(W) { for (const o of W.sponde) if (o.via || W.mossi.has(o)) { o.via = false; o.t = -1; o.volo = null; posa(o); }
  W.mossi.clear(); }
