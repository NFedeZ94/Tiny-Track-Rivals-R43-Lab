// Liquidi versati: latte, zucchero fuso, inchiostro.
import * as T from 'three'; import { TAU } from './forme.js';
// Macchia liquida stesa su quello che c'è sotto (`quota`): ne segue la forma, si allarga e si ritira. Con `foro` diventa un anello.
export class Macchia {
 constructor(S, materiale, { onde = .08, spesso = .07, foro = 0, giri = 6, alza = .02, ordine = 1, quota = () => 0 } = {}) {
  const n = 72, ix = []; Object.assign(this, { n, giri, onde, spesso, foro, alza, quota, p: new Float32Array((giri + 1) * n * 3) });
  for (let k = 0; k < giri; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + (i + 1) % n; ix.push(a, b, a + n, b, b + n, a + n); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.BufferAttribute(new Float32Array(this.p.length), 3)); g.setIndex(ix);
  this.m = new T.Mesh(g, materiale); Object.assign(this.m, { frustumCulled: false, receiveShadow: true, visible: false, renderOrder: ordine }); S.add(this.m);
 }
 stendi(e, rx, rz, gonfia = 1) {
  const { n, giri, p } = this, c = Math.cos(e.a), s = Math.sin(e.a), seme = e.i; let o = 0; this.m.visible = rx > .02; if (!this.m.visible) return;
  for (let k = 0; k <= giri; k++) { const t = this.foro + (1 - this.foro) * k / giri; for (let i = 0; i < n; i++) {
    const b = i / n * TAU, r = t * (1 + this.onde * (Math.sin(b * 3 + seme) + .6 * Math.sin(b * 5 + seme * 2))), u = Math.cos(b) * r * rx,
    v = Math.sin(b) * r * rz, x = e.x + u * c - v * s, z = e.z + u * s + v * c; p[o++] = x;
    p[o++] = this.quota(x, z) + this.alza + this.spesso * gonfia * Math.sqrt(Math.max(0, 1 - t ** 6)); p[o++] = z; } }
  const g = this.m.geometry; g.attributes.position.needsUpdate = true; g.computeVertexNormals();
 }
 via() { this.m.visible = false; }
}
