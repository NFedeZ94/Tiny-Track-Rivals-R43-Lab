// Il palco vuoto: scena, riflessi, materiali comuni e piccoli attrezzi per costruire. Ogni circuito ci mette le sue cose.
import * as T from 'three';
import { Fab, sfuma } from './fab.js';
import { mod } from './base.js';

export function creaMondo(R, C) {
 const V = C.scena, S = new T.Scene(), { P, N, LUNG } = C.T;
 S.background = new T.Color(V.sfondo); S.fog = new T.Fog(V.nebbia.colore, V.nebbia.gara[0], V.nebbia.gara[1]);
 // Riflessi: una stanza finta fatta di pannelli luminosi, letta una volta sola.
 const stanza = new T.Scene(); stanza.background = new T.Color(V.riflessi.fondo);
 for (const [x, y, z, w, h, d, c, k] of V.riflessi.luci) { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({
   color: new T.Color(c).multiplyScalar(k) })); m.position.set(x, y, z); stanza.add(m); }
 const lettore = new T.PMREMGenerator(R); S.environment = lettore.fromScene(stanza, .03).texture; S.environmentIntensity = .55; lettore.dispose();

 const mat = {
  opaco: new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, metalness: 0 }),
  lucido: new T.MeshStandardMaterial({ vertexColors: true, roughness: .24, metalness: .12 }),
  cromo: new T.MeshStandardMaterial({ vertexColors: true, roughness: .16, metalness: .9, envMap: S.environment, envMapIntensity: 1.9 }),
  luce: new T.MeshBasicMaterial({ vertexColors: true }),
 };
 const W = { S, C, mat, luci: {}, FO: new Fab, FL: new Fab, FC: new Fab, FN: new Fab, sfTondo: sfuma('tondo') }; // FO opaco, FL lucido, FC cromo, FN neon
 const sfRiga = sfuma('riga');
 W.metti = (g, m, { ombra = true, riceve = true } = {}) => { const q = new T.Mesh(g, m); q.castShadow = ombra; q.receiveShadow = riceve; S.add(q); return q; };
 // Alone: luce finta che si somma a ciò che c'è sotto.
 W.alone = (c, o, map = sfRiga) => new T.MeshBasicMaterial({ color: new T.Color(c), map, transparent: true, opacity: o, blending: T.AdditiveBlending,
   depthWrite: false, side: T.DoubleSide, fog: true });
 // Punti del giro fra due nodi, e un nastro steso lungo quei punti.
 W.serie = (a, b) => { const o = []; let i = Math.round(C.T.sDi(a) / LUNG * N);
   const n = b > a ? Math.round(C.T.sDi(b) / LUNG * N) : N + Math.round(C.T.sDi(b) / LUNG * N); for (; i <= n; i++) o.push(i); return o; };
 W.nastro = (is, off, w, alza, m) => {
  const p = [], uv = [], ix = [];
  is.forEach((i, k) => { const q = P[mod(i, N)], h = (q.h ?? 0) + alza, o = typeof off === 'function' ? off(q) : off;
    p.push(q.x + q.nx * (o - w), h, q.z + q.nz * (o - w), q.x + q.nx * (o + w), h, q.z + q.nz * (o + w)); uv.push(k * .1, 0, k * .1, 1);
    if (k) ix.push(k * 2 - 2, k * 2 - 1, k * 2, k * 2 - 1, k * 2 + 1, k * 2); });
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const q = new T.Mesh(g, m); q.renderOrder = 2; S.add(q); return q;
 };
 // Da chiamare alla fine: trasforma i quattro Fab in quattro soli oggetti.
 W.chiudi = () => { W.metti(W.FO.geo(), mat.opaco); W.metti(W.FL.geo(), mat.lucido); W.metti(W.FC.geo(), mat.cromo); W.metti(W.FN.geo(), mat.luce, {
   ombra: false, riceve: false }); W.tri = ['FO', 'FL', 'FC', 'FN'].map(f => W[f].p.length / 9 | 0); };
 return W;
}
