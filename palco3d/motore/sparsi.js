// Cose piccole sulla strada (mandorle, mirtilli, fiches): le auto le spingono via e non se ne accorgono. Solo scena.
// Spinge `o` ({ x, z, vx, vz, r }) fuori dalle auto che ci passano sopra. Restituisce la velocità della botta più forte, 0 se nessuna.
export function urta(o, cars) {
 let botta = 0;
 for (const c of cars) if (!c.via && !c.inAlto && !c.sotto) for (const d of [.3, -.3]) {
  const ex = o.x - c.rx - Math.cos(c.ra) * d, ez = o.z - c.rz - Math.sin(c.ra) * d, D = Math.hypot(ex, ez), m = o.r + .3; if (D >= m || D < 1e-6) continue;
  const nx = ex / D, nz = ez / D, vc = c.vxu * nx + c.vzu * nz, vo = o.vx * nx + o.vz * nz; o.x += nx * (m - D); o.z += nz * (m - D);
  if (vc > vo) { const v = (vc - vo) * 1.2; o.vx += nx * v; o.vz += nz * v; botta = Math.max(botta, v); }
 }
 return botta;
}
