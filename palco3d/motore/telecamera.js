// Telecamera di gara: angolazione, distanza e campo non cambiano mai. Segue un punto poco davanti al muso, come nel gioco di oggi.
// Avanza a passi di 1/60 insieme alla fisica e si interpola come le auto: così non trema rispetto a loro, a nessuna frequenza di schermo.
import { DT, PX, lerp } from './base.js';

export function creaTelecamera({ gradi = 48, distanza = 20, campo = 31, avanti = 2.2, molla = 10, svolta = 4, giu = 1, massima = 16 } = {}) {
 const t = { gradi, distanza, campo, giu, x: 0, z: 0, px: 0, pz: 0, vx: 0, vz: 0, dx: 1, dz: 0 };
 // Subito al suo posto: alla partenza e quando si guarda un altro punto.
 t.posa = c => { t.dx = Math.cos(c.a); t.dz = Math.sin(c.a); t.x = t.px = c.x / PX + t.dx * avanti; t.z = t.pz = c.y / PX + t.dz * avanti; t.vx = t.vz = 0; };
 // Un passo di gara: molla smorzata al punto giusto, senza rimbalzi. Il verso si gira con calma, così una botta non la fa scattare.
 // La velocità ha un tetto: quando si riparte dopo una caduta scorre fino all'auto, non salta. `svelta` = passaggio veloce (canali, lanci).
 t.passo = (c, dt = DT) => {
  const k = 1 - Math.exp(-dt * svolta); t.px = t.x; t.pz = t.z; t.dx += (Math.cos(c.a) - t.dx) * k; t.dz += (Math.sin(c.a) - t.dz) * k;
  t.vx += (molla * molla * (c.x / PX + t.dx * avanti - t.x) - 2 * molla * t.vx) * dt;
    t.vz += (molla * molla * (c.y / PX + t.dz * avanti - t.z) - 2 * molla * t.vz) * dt;
  const m = Math.hypot(t.vx, t.vz), tetto = c.svelta ? 40 : massima; if (m > tetto) { t.vx *= tetto / m; t.vz *= tetto / m; } t.x += t.vx * dt;
    t.z += t.vz * dt;
 };
 t.dove = u => [lerp(t.px, t.x, u), lerp(t.pz, t.z, u)];
 return t;
}
