// Pezzi della scrivania usati sia da fermi (`mondo.js`) sia in movimento (`mosse.js`): righelli, matite, gomme, temperini, puntine, carta appallottolata.
import * as T from 'three';
import { col, mat } from '../motore/fab.js'; import { TAU, mattone } from '../motore/forme.js';
export const CROMO = col('#c9d0da'), OTTONE = col('#d9a441'), GRAFITE = col('#3a3a46'), ROSA = col('#ff9aa8'), bianco = k => [k, k, k];
export const su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q);
// Un righello lungo x, con le tacche nella trama. `alto(u)` = quota della faccia di sopra a distanza u dal centro; `userData.piega` la cambia al volo.
export function righello(l, w, spesso, alto, n = 26) {
 const b = w / 2, p = new Float32Array((n + 1) * 18), no = new Float32Array(p.length), uv = [], ix = [], g = new T.BufferGeometry();
 for (let i = 0; i <= n; i++) { for (const v of [1, 0, .5, .5, .5, .5]) uv.push(i / n, v); if (i) { const o = i * 6 - 6, a = o + 6;
   ix.push(o, o + 1, a, a, o + 1, a + 1, o + 2, a + 2,
   o + 3, a + 2, a + 3, o + 3, o + 4, o + 5, a + 4, a + 4, o + 5, a + 5); } }
 g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(no, 3));
   g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
 g.userData.piega = f => { const m = l / 2, e = l / n * .5; let o = 0; for (let i = 0; i <= n; i++) {
   const u = (i / n - .5) * l, y = f(u), u0 = Math.max(-m, u - e), u1 = Math.min(m, u + e),
   d = (f(u1) - f(u0)) / (u1 - u0), k = Math.hypot(1, d); for (let j = 0; j < 6; j++, o += 3) { p[o] = u;
     p[o + 1] = j === 3 || j === 5 ? y - spesso : y; p[o + 2] = j === 1 || j > 3 ? b : -b;
   no[o] = j < 2 ? -d / k : 0; no[o + 1] = j < 2 ? 1 / k : 0; no[o + 2] = j < 2 ? 0 : j < 4 ? -1 : 1; } }
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; };
 g.userData.piega(alto); return g;
}
// Una matita lungo x, punta verso +x, appoggiata su un lato: `tinta` = colore, `gomma` = ha la gomma in coda. Il legno della punta può andare in un
// altro stampo (`FP`).
export function matita(F, m, l, r, c, gomma = true, FP = F) {
 const E = (x, k) => Array.from({ length: 6 }, (_, i) => { const a = i / 6 * TAU + TAU / 12; return [x, Math.cos(a) * r * k, Math.sin(a) * r * k];
   }), a = -l / 2, b = l / 2, t = r * 3.2,
   LE = col('#f0c890'), tratto = (F, x0, k0, x1, k1, f) => { const A = E(x0, k0), B = E(x1, k1); for (let i = 0; i < 6; i++) {
     const j = (i + 1) % 6, q = f(i); F.quad(F.v3(m, A[j]), F.v3(m, A[i]),
   F.v3(m, B[i]), F.v3(m, B[j]), q); } }, lato = i => c.map(v => v * [1.06, .92, .8, .8, .92, 1.06][i]), g = gomma ? r * 1.9 : 0;
 tratto(F, a + g, 1, b - t, 1, lato); tratto(FP, b - t, 1, b - t * .3, .34, () => LE);
   tratto(F, b - t * .3, .34, b, .02, () => gomma ? GRAFITE : c.map(v => v * .8));
 if (gomma) { F.da(m, new T.CylinderGeometry(r * .96, r * .96, g * .62, 12).rotateZ(Math.PI / 2).translate(a + g * .72, 0, 0), CROMO);
   F.da(m, new T.CylinderGeometry(r * .9, r * .8, g * .5,
   12).rotateZ(Math.PI / 2).translate(a + g * .2, 0, 0), ROSA); } else F.poli(m, E(a, 1), lato(1));
}
// Una gomma: `fascia` = colori della fascetta di carta, senza scritte.
export function gomma(F, m, l, w, h, c, fascia) {
 F.da(m, mattone(l, w, h, .16, .07, 3), c, { ao: .7, su: 1.05 }); const a = l * .52, x = -l / 2 + a / 2 + .05;
   F.da(su(m, x, -.004, 0), mattone(a, w + .035, h + .03, .1, .02, 2), fascia[0], { ao: .7 });
 fascia.slice(1).forEach((q, i) => F.da(su(m, x - a * .22 + i * a * .24, -.002, 0), mattone(a * .12, w + .05, h + .04, .03, .01, 1), q, { ao: .75 }));
}
// Un temperino: acciaio, o plastica se gli si dà un colore.
export function temperino(FC, FO, m, l, w, c = bianco(.86)) {
 const h = w * .62, a = l / 2; FC.prisma(m, [[-a, 0], [a, 0], [a, h * .78], [a * .7, h * .82], [-a * .7, h], [-a, h]], w, c, { ao: .55 });
   FO.da(su(m, a + .003, h * .4, 0, 0, 0, -Math.PI / 2),
   new T.CircleGeometry(h * .28, 14).rotateX(-Math.PI / 2), [.03, .03, .04]);
     FC.da(su(m, 0, h * .9, 0, .16, 0, -.13), new T.BoxGeometry(l * .74, .03, w * .42), bianco(1.25)); FC.da(su(m, .02, h * .96,
   0, 0, 0, -.13), new T.CylinderGeometry(.11, .11, .04, 12), OTTONE); for (const s of [-1, 1]) for (let i = 0; i < 4;
     i++) FO.box(su(m, -a * .5 + i * a * .34, h * .25, s * w / 2), .05, h * .4, .02, GRAFITE);
}
// Una puntina da disegno grande, in piedi, piantata nel legno.
export function puntina(FL, FC, m, c) {
 FC.cil(m, .05, .05, .34, 8, bianco(1)); FL.tornio(su(m, 0, .22, 0), [[0, 0], [.21, .01], [.23, .06], [.13, .13], [.11, .34], [.19, .4], [.2, .45],
   [.15, .5], [0, .51]], 20, c, { ao: .75, su: 1.1 });
}
// Foglio appallottolato: una palla irregolare, con le pieghe più scure.
export function carta(F, m, r, det = 2) {
 const g = new T.IcosahedronGeometry(r, det), p = g.attributes.position, V = new T.Vector3(); for (let i = 0; i < p.count; i++) {
   V.fromBufferAttribute(p, i); const n = V.clone(
   ).normalize(), k = .86 + .2 * Math.sin(n.x * 7 + 1.3) * Math.sin(n.y * 8 + .4) * Math.sin(n.z * 6.4 + 2) + .1 * Math.sin(n.x * 17 + n.z * 13);
     V.multiplyScalar(k);
   p.setXYZ(i, V.x, V.y, V.z); } g.computeVertexNormals(); F.da(m, g, (x, y, z) => { const k = .72 + .5 * (Math.hypot(x, y, z) / r - .72);
     return [k, k * .985, k * .95]; });
}
