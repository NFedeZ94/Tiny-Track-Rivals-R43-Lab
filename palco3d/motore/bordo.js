// Dove stanno i cordoli, in tutti i circuiti: pezzi bassi e radi lungo il bordo della strada. Si vede dove finisce, ma scavalcarli è facile.
// Qui niente grafica: la stessa lista serve alla scena che li disegna e alla regola di gara che li fa sentire.
import { lerp, smooth } from './base.js';
export const RADO = 1.75, FITTO = 1.25; // unità fra un pezzo e l'altro, in rettilineo e nelle curve strette
export const passoIn = k => lerp(RADO, FITTO, smooth((Math.abs(k) - .05) / .2));
// `orlo` = punti possibili in ordine di marcia, un lato alla volta: { x, z, p, t, s } con p = punto del giro, t = 0-1, s = 1 a destra, -1 a sinistra.
// `scegli(q, k)` dice che pezzo è il numero k; restituisce null dove il cordolo non ci va. `pezzi` = quelli già posati a mano, da cui stare lontani.
export function stendi(orlo, scegli, pezzi = []) {
 for (const q of orlo) {
  const d = passoIn(q.p.k); if (pezzi.some(r => Math.hypot(r.x - q.x, r.z - q.z) < d)) continue;
  const o = scegli(q, pezzi.length); if (o) pezzi.push({ x: q.x, z: q.z, nx: q.p.nx * q.s, nz: q.p.nz * q.s, ...o });
 }
 return pezzi;
}
