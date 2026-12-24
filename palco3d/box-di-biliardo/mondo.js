// Il tavolo da biliardo sulla pianta originale: panno, sponde, sei buche, stecche, triangolo, gessi, canale delle biglie e il locale attorno.
import * as T from 'three';
import { Fab, col, mat, caso, semina } from '../motore/fab.js'; import { lerp, smooth } from '../motore/base.js'; import * as Arte from './arte.js';
  import * as Mosse from './mosse.js'; import { stecca, OTTONE } from './mosse.js'; import { posaCordoli } from './cordoli.js'; import { cordoli }
    from '../motore/cordoli.js';
import { NASO, GOMMA, ALTO, LEGNO, NORD, TAVOLO, BUCHE, CANALE, STECCHE, ASTE, GROSSE, GESSI } from './pista.js';
const TAU = Math.PI * 2, PELLE = col('#4a2016'), AVORIO = col('#fbf1da'), NERO = col('#141018'), CROMO = col('#b9c0cc'),
  PANNO = col('#2aa07c'), SUOLO = -22;
const palla = (sx, sy, sz, a = 12, b = 8) => new T.SphereGeometry(1, a, b).scale(sx, sy, sz), bianco = k => [k, k, k];

// Pezzi del bordo: fiches a spicchi colorati, tappi a corona, noccioline e dadi. Bassi: il più alto non arriva a un terzo di un'auto.
const fiche = (a, b) => () => { const f = new Fab, A = col(a), B = col(b), n = 24, h = .1, P = (r, i, y) => [Math.cos(i / n * TAU) * r, y,
  Math.sin(i / n * TAU) * r];
  for (let i = 0; i < n; i++) { const s = i % 4 < 2 ? A : B; f.quad(P(.31, i + 1, 0), P(.31, i, 0), P(.3, i, h), P(.3, i + 1, h), s.map(v => v * .7), s);
  for (const [r0, r1, c] of [[.3, .205, s], [.205, .165, B], [.165, 0, A]]) f.quad(P(r0, i + 1, h), P(r0, i, h), P(r1, i, h), P(r1, i + 1, h), c); }
    return f.geo(); };
const FORME = {
 rossa: fiche('#d92b2b', '#fff7ea'), bianca: fiche('#fff7ea', '#d92b2b'), blu: fiche('#2a63d6', '#fff7ea'),
 tappo: () => { const f = new Fab, n = 42, g = new T.CylinderGeometry(.25, .32, .14, n, 1, true).translate(0, .07, 0), p = g.attributes.position;
   for (let i = 0; i < p.count; i++) if (p.getY(i) < .05) { const k = i % 2 ? .9 : 1.05; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); }
   g.computeVertexNormals(); f.da(null, g, [1, 1, 1], { ao: .7 }); f.da(null, new T.SphereGeometry(.7, n, 4, 0, TAU, 0, .366).translate(0, -.513, 0),
   (x, y, z) => Math.hypot(x, z) > .15 && Math.hypot(x, z) < .185 ? bianco(1.5) : bianco(1)); return f.geo(); },
 nocciolina: () => { const f = new Fab, c = (x, y, z) => { const k = .8 + .3 * Math.abs(Math.sin(x * 22) * Math.sin(z * 24 + 1)); return [.86 * k, .62 * k,
   .34 * k]; }; for (const [x, r] of [[-.13, .15], [.14, .135]]) f.da(mat(x, r - .13, 0), palla(r * 1.15, r, r, 12, 9), c); f.da(null, palla(.13, .1, .1), c);
   return f.geo(); },
 dado: () => { const f = new Fab, l = .14, P = [.13, .05, .04]; f.da(null, new T.BoxGeometry(.28, .28, .28), [1, 1, 1], { ao: .82 });
   const punti = (m, Q) => { for (const [a, b] of Q) f.da(m.clone().multiply(mat(a * .08, l + .002, b * .08)), new T.CircleGeometry(.032, 8).rotateX(
   -Math.PI / 2), P); }; punti(mat(), [[-1, -1], [1, 1], [0, 0], [-1, 1], [1, -1]]); punti(mat(0, 0, 0, 0, Math.PI / 2), [[-1, -1], [1, 1], [0, 0]]);
   punti(mat(0, 0, 0, 0, -Math.PI / 2), [[-1, 1], [1, -1], [1, 1], [-1, -1]]); punti(mat(0, 0, 0, 0, 0, Math.PI / 2), [[-1, 1], [1, -1]]);
   punti(mat(0, 0, 0, 0, 0, -Math.PI / 2), [[0, 0]]); return f.geo(); },
};

export function costruisci(W) {
 W.mat.cromo.envMapIntensity = 1; W.mat.cromo.roughness = .24;
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti }; panno(c); sponde(c); buche(c); canale(c); cose(c); sopra(c); locale(c);
   Mosse.prepara(W); cordoli(W, posaCordoli().pezzi, FORME, new T.MeshStandardMaterial({ vertexColors: true, roughness: .42 }), '#f4e3b8');
}

// --- il panno: un foglio solo con sei fori. Tutto quello che c'è disegnato sopra sta nella tela di `arte.js`
function panno({ W, metti }) {
 const K = Arte.PANNO, s = new T.Shape([[K.x0, K.z0], [K.x1, K.z0], [K.x1, K.z1], [K.x0, K.z1]].map(([x, z]) => new T.Vector2(x, -z)));
 for (const b of BUCHE) { const h = new T.Path(); h.absarc(b.x, -b.z, b.r + .02, 0, TAU, true); s.holes.push(h); }
 const g = new T.ShapeGeometry(s, 40).rotateX(-Math.PI / 2), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setXY(i,
   (p.getX(i) - K.x0) / (K.x1 - K.x0), 1 - (p.getZ(i) - K.z0) / (K.z1 - K.z0));
 const m = new T.MeshStandardMaterial({ map: Arte.panno(), roughness: .94 }), un = { trama: { value: Arte.trama() } }; m.onBeforeCompile = s => {
  Object.assign(s.uniforms, un); s.vertexShader = 'varying vec2 vXZ;\n' + s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvXZ=position.xz;');
  s.fragmentShader = 'varying vec2 vXZ;uniform sampler2D trama;\n' + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  {float a=texture2D(trama,vXZ*.62).r,b=texture2D(trama,vXZ*.11).g;diffuseColor.rgb*=.80+.26*a+.14*b;}`); };
 metti(g, m, { ombra: false });
}

// --- sponde. `t` corre lungo la sponda, `b` va dal naso verso l'esterno, `y` è l'altezza.
const LATI = [ // [da, a, punto(t, b)]
 [BUCHE[2].x, BUCHE[1].x, (t, b) => [t, NASO.z0 - b], NORD], [BUCHE[1].x, BUCHE[0].x, (t, b) => [t, NASO.z0 - b], NORD],
 [BUCHE[3].x, BUCHE[4].x, (t, b) => [t, NASO.z1 + b], LEGNO], [BUCHE[4].x, BUCHE[5].x, (t, b) => [t, NASO.z1 + b], LEGNO],
 [BUCHE[2].z, BUCHE[3].z, (t, b) => [NASO.x0 - b, t], LEGNO], [BUCHE[0].z, BUCHE[5].z, (t, b) => [NASO.x1 + b, t], LEGNO]];
const MEZZO = 1.75, ANGOLO = 2.3; // quanto sporgono i pezzi di pelle attorno alle buche, lungo la sponda
function sponde({ W, FO, FL, FC, metti }) {
 const p = [], n = [], uv = [], c = [];
 // Un profilo [b, y, quanto è chiaro] tirato lungo la sponda, con la venatura nel verso giusto.
 const trave = (Q, t0, t1, punto) => { let l = 0; for (let i = 1; i < Q.length; i++) { const [b0, y0, k0] = Q[i - 1], [b1, y1, k1] = Q[i], d = Math.hypot(
   b1 - b0, y1 - y0), P = (t, b, y) => { const [x, z] = punto(t, b); return [x, y, z]; }, A = P(t0, b0, y0), B = P(t1, b0, y0), C = P(t1, b1, y1),
   D = P(t0, b1, y1), e = [B[0] - A[0], 0, B[2] - A[2]], f = [D[0] - A[0], D[1] - A[1], D[2] - A[2]];
   let N = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]]; const L = Math.hypot(...N); N = N.map(q => q / L);
   // il verso giusto: a sinistra di chi segue il profilo dal naso verso l'esterno
   const o = punto(0, 1), z = punto(0, 0), fx = (o[0] - z[0]), fz = (o[1] - z[1]), nb = -(y1 - y0) / d, ny = (b1 - b0) / d, giusto = N[0] * fx * nb +
   N[1] * ny + N[2] * fz * nb > 0, V = [[A, t0, l, k0], [B, t1, l, k0], [C, t1, l + d, k1], [D, t0, l + d, k1]];
   for (const j of giusto ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) { const [q, t, w, k] = V[j]; p.push(...q); n.push(...(giusto ? N : N.map(q => -q)));
   uv.push(t / 9, w / 2.6); c.push(k, k, k); } l += d; } };
 const G = GOMMA, H = ALTO, bordo = w => [[G, .3, .5], [G, H - .1, .9], [G + .08, H, 1], [G + w - .1, H, 1], [G + w, H - .1, .95], [G + w, -.5, .6],
   [G + w - .5,
   -2.8, .22]], cb = NASO.z0 - CANALE.z, cm = CANALE.mezza, nord = [[G, .3, .5], [G, H - .1, .9], [G + .08, H, 1], [cb - cm - .05, H, 1], [cb - cm,
     H - .05, .8],
   [cb - cm, CANALE.fondo, .3], [cb + cm, CANALE.fondo, .42], [cb + cm, H - .05, .8], [cb + cm + .05, H, 1], [G + NORD - .1, H, 1], [G + NORD, H - .1, .95],
   [G + NORD, -2.8, .3]];
 LATI.forEach(([a, b, punto, w], i) => { const m = i < 4, t0 = a + (m && i % 2 ? MEZZO : ANGOLO) - .1, t1 = b - (m && i % 2 === 0 ? MEZZO : ANGOLO) + .1;
   trave(w === NORD ? nord : bordo(w), t0, t1, punto); gomma(FO, punto, a + (m && i % 2 ? 1.22 : 1.28), b - (m && i % 2 === 0 ? 1.22 : 1.28));
   // filo d'ottone e intarsi di madreperla a tre quarti, come sui tavoli veri
   const f = (t, u, y, l, w) => { const [x, z] = punto(t, u); FL.box(mat(x, y, z, i > 3 ? Math.PI / 2 : 0), l, .02, w, OTTONE, { y0: 0 }); };
   f((t0 + t1) / 2, G + .13, H, t1 - t0, .05); if (w !== NORD) f((t0 + t1) / 2, G + w - .2, H, t1 - t0, .05);
   const passi = m ? [1, 2, 3].map(k => 200 / 45 + (k + (i % 2 ? 4 : 0)) * 275 / 45) : [1, 2, 3].map(k => (145 + k * 325) / 45);
   for (const t of passi) { const [x, z] = punto(t, w === NORD ? G + .52 : G + w * .52), R = i > 3 ? Math.PI / 2 : 0;
   FL.poli(mat(x, H + .012, z, R), [[-.34, 0, 0], [0, 0, .24], [.34, 0, 0], [0, 0, -.24]], OTTONE); FL.poli(mat(x, H + .02, z, R), [[-.26, 0, 0], [0, 0,
   .175], [.26, 0, 0], [0, 0, -.175]], AVORIO); } });
 const g = new T.BufferGeometry(); for (const [k, a, q] of [['position', p, 3], ['normal', n, 3], ['uv', uv, 2], ['color', c, 3]]) g.setAttribute(k,
   new T.Float32BufferAttribute(a, q));
 W.legno = new T.MeshStandardMaterial({ map: Arte.mogano(), vertexColors: true, roughness: .56, metalness: .02, envMapIntensity: .75 }); metti(g, W.legno);
}
// Sponda di gomma rivestita di panno: naso in fuori, piede rientrato, estremità tagliate di sbieco verso la buca.
function gomma(F, punto, t0, t1) {
 const Q = [[.32, 0, .5], [0, .25, .8], [0, .38, 1.25], [.14, .45, 1.3], [GOMMA, .6, 1]], P = (t, [b, y]) => { const s = t === t0 ? 1 : -1,
   [x, z] = punto(t - s * .3 * b / GOMMA, b); return [x, y, z]; }, k = q => PANNO.map(v => v * q[2]), nord = punto(0, 1)[1] < punto(0, 0)[1] || punto(0,
   1)[0] > punto(0, 0)[0] === (punto(1, 0)[1] > punto(0, 0)[1]);
 for (let i = 1; i < Q.length; i++) { const a = Q[i - 1], b = Q[i], V = [P(t0, a), P(t1, a), P(t1, b), P(t0, b)], c = [k(a), k(a), k(b), k(b)];
   for (const T3 of nord ? [[0, 1, 2], [0, 2, 3]] : [[1, 0, 3], [1, 3, 2]]) F.tri(...T3.map(j => V[j]), ...T3.map(j => c[j])); }
 for (const t of [t0, t1]) { const V = [...Q.map(q => P(t, q)), P(t, [GOMMA, 0])], gira = (t === t0) === nord; for (let i = 1; i < V.length - 1; i++) {
   const T3 = gira ? [V[0], V[i], V[i + 1]] : [V[0], V[i + 1], V[i]]; F.tri(...T3, PANNO.map(v => v * .62)); } }
}

// --- buche: pozzo di pelle scura, anello, e attorno il pezzo di pelle bordato d'ottone che unisce le sponde
function buche({ W, S, FO, FL, FC, metti }) {
 const R = 1.02, ARC = 14, arco = (m, chiuso) => { const r = R + m, b = GOMMA + m, a = Math.sqrt(r * r - b * b), t0 = Math.atan2(b, -a),
   t1 = chiuso ? Math.atan2(b,
   a) : Math.atan2(-a, b); return Array.from({ length: ARC + 1 }, (_, i) => { const t = lerp(t0, t1, i / ARC); return [Math.cos(t) * r, Math.sin(t) * r]; }); };
 const angolo = (m, wa, wb) => { const L = ANGOLO - m, b = GOMMA + m, r = 1.2, A = wa - m, B = wb - m; return [[-L, b], ...arco(m), [b, -L], [A, -L],
   ...Array.from({ length: 7 }, (_, i) => [A - r + Math.cos(i * Math.PI / 12) * r, B - r + Math.sin(i * Math.PI / 12) * r]), [-L, B]]; };
 const mezzo = (m, w) => { const L = MEZZO - m, b = GOMMA + m, B = w - m; return [[-L, b], ...arco(m, true), [L, b], [L, B], [-L, B]]; };
 for (const b of BUCHE) {
  const wb = GOMMA + (b.sz < 0 ? NORD : LEGNO) + .12, wa = GOMMA + LEGNO + .12, sx = b.sx || 1, lastra = (m, y0, y1, F, c) => { const s = new T.Shape((b.sx ?
    angolo(m, wa, wb) : mezzo(m, wb)).map(([u, v]) => new T.Vector2(b.x + sx * u, -(b.z + b.sz * v)))); F.da(mat(0, y0, 0), new T.ExtrudeGeometry(s, {
    depth: y1 - y0, bevelEnabled: false }).rotateX(-Math.PI / 2), c, { ao: .62, su: 1.05 }); };
  lastra(0, -2.8, ALTO - .12, FO, PELLE.map(v => v * .5)); lastra(0, ALTO - .12, ALTO + .06, FL, OTTONE); lastra(.13, ALTO + .06, ALTO + .13, FO, PELLE);
  // cuciture chiare lungo l'orlo della pelle
  const Q = b.sx ? angolo(.3, wa, wb) : mezzo(.3, wb); for (let i = 0; i < Q.length; i++) {
    const a = Q[i], c = Q[(i + 1) % Q.length], l = Math.hypot(c[0] - a[0],
    c[1] - a[1]), k = Math.max(1, Math.round(l / .34)); for (let j = 0; j < k; j++) { const t = (j + .5) / k, u = lerp(a[0], c[0], t), v = lerp(a[1], c[1], t),
    dx = (c[0] - a[0]) * sx, dz = (c[1] - a[1]) * b.sz; FO.box(mat(b.x + sx * u, ALTO + .13, b.z + b.sz * v, -Math.atan2(dz, dx)), Math.min(.2,
      l / k * .6), .014,
    .045, col('#e9c48a')); } }
  for (const [u, v] of b.sx ? [[wa - .75, wb - .75], [-ANGOLO + .62, wb - .62], [wa - .62, -ANGOLO + .62]] : [[-1.15, 1.75], [1.15, 1.75], [-1.15, wb - .55],
    [1.15, wb - .55]]) { const m = mat(b.x + sx * u, ALTO + .13, b.z + b.sz * v); FC.cil(m, .15, .13, .06, 14, OTTONE);
    FO.box(m.clone().multiply(mat(0, .06, 0, u + v)), .2, .008, .035, col('#6e4412')); }
  // il pozzo: visto da dentro, sempre più scuro
  const n = 32, y = [0, -.5, -1.4, -2.6], k = [[.42, .2, .13], [.2, .09, .06], [.06, .03, .025], [.012, .008, .01]]; for (let j = 0; j < 3; j++) for (let i = 0;
    i < n; i++) { const a = i / n * TAU, c = (i + 1) / n * TAU, r0 = b.r * (1 + .02 - j * .03), r1 = b.r * (.99 - j * .03), P = (t, r,
      h) => [b.x + Math.cos(t) * r,
    h, b.z + Math.sin(t) * r]; FO.quad(P(a, r1, y[j + 1]), P(c, r1, y[j + 1]), P(c, r0, y[j]), P(a, r0, y[j]), k[j + 1], k[j]); }
  FO.da(mat(b.x, -2.55, b.z), new T.CircleGeometry(b.r, 24).rotateX(-Math.PI / 2), [.01, .008, .012]);
  const colore = { entry: '#ffc93c', exit: '#46d6ff', hazard: '#5b3a24' }[b.ruolo], anello = new T.TorusGeometry(b.r + .05, b.ruolo === 'hazard' ? .07 : .1, 10,
    44).rotateX(Math.PI / 2).translate(b.x, .035, b.z);
  if (b.ruolo === 'hazard') FL.da(null, anello, col(colore)); else { const m = metti(anello, new T.MeshStandardMaterial({ color: colore, emissive: colore,
    emissiveIntensity: .5, roughness: .25, metalness: .3 }), { ombra: false }); (W.anelli ??= {})[b.id] = m.material; }
 }
}

// --- il canale delle biglie dentro la sponda nord: due guide d'ottone, lucine, una scia che corre verso l'uscita quando la scorciatoia è aperta
function canale({ W, S, FO, FC, FN }) {
 const { z, mezza: m, fondo: y, da, a } = CANALE, x0 = a + ANGOLO - .1, x1 = da - ANGOLO + .1, b = BUCHE[1].x, tratti = [[x0, b - MEZZO + .1],
   [b + MEZZO - .1, x1]];
 for (const [u, v] of tratti) for (const s of [-.3, .3]) FC.da(mat((u + v) / 2, y + .05, z + s), new T.CylinderGeometry(.045, .045, v - u, 8).rotateZ(
   Math.PI / 2), OTTONE);
 // bocche nere dove il canale passa sotto la pelle
 for (const [u, v] of tratti) for (const [x, s] of [[u + .11, 1], [v - .11, -1]]) { const q = (h, w) => [x, h, z + w]; FO.poli(null, s > 0 ? [q(y, m), q(y, -m),
   q(ALTO, -m), q(ALTO, m)] : [q(y, -m), q(y, m), q(ALTO, m), q(ALTO, -m)], [.012, .008, .012]); }
 for (let x = x0 + .8; x < x1; x += 1.55) if (Math.abs(x - b) > MEZZO + .2) FN.da(mat(x, ALTO - .3, z - m + .04), new T.SphereGeometry(.075, 8, 6),
   col('#ffd58a',
   1.5));
 const scia = Arte.scia(); scia.repeat.set(5, 1); W.scia = new T.MeshBasicMaterial({ map: scia, color: '#ffcf5a', transparent: true, opacity: 0,
   blending: T.AdditiveBlending, depthWrite: false }); for (const [u, v] of tratti) { const g = new T.PlaneGeometry(v - u, .34).translate((u + v) / 2, .36, z -
   m + .025), f = new T.Mesh(g, W.scia), h = new T.Mesh(new T.PlaneGeometry(v - u, m * 1.5).rotateX(-Math.PI / 2).translate((u + v) / 2, y + .02, z), W.scia);
   S.add(f, h); }
}

// --- stecche, triangolo e gessi: stanno dove li mette il gioco, con le stesse misure
function cose({ FO, FL }) {
 for (const s of STECCHE) stecca(FL, mat(s.x, s.grosso * .98, s.z, -s.a, 0, -Math.atan2(s.grosso - s.fine, s.lungo) * .98), s.lungo, s.grosso, s.fine);
 const LE = col('#8f3f1d'), LS = col('#bd8450'), w = GROSSE; ASTE.forEach((a, i) => { const b = ASTE[(i + 1) % 3], l = Math.hypot(b.x - a.x, b.z - a.z),
   m = mat((a.x + b.x) / 2, 0, (a.z + b.z) / 2, -Math.atan2(b.z - a.z, b.x - a.x)); FL.box(m, l, .54, w, LE, { ao: .5, su: 1 });
     FL.box(m, l, .05, w * .62, LS, {
   y0: .54, ao: 1, su: 1 }); FL.poli(m.clone().multiply(mat(0, .597, 0)), [[-.4, 0, 0], [0, 0, .14], [.4, 0, 0], [0, 0, -.14]], AVORIO);
   FL.cil(mat(a.x, 0, a.z), w * .62, w * .58, .62, 20, LE, { ao: .5 }); FL.cil(mat(a.x, 0, a.z), w * .3, w * .3, .66, 14, OTTONE); });
 // gesso azzurro: carta blu con un filo chiaro, sopra il gesso consumato a conca dalle stecche
 for (const g of GESSI) { const l = g.lato, h = l * .76, m = mat(g.x, 0, g.z, -g.a), n = 22, q = new T.PlaneGeometry(l * .97, l * .97, n,
   n).rotateX(-Math.PI / 2),
   p = q.attributes.position; FO.box(m, l, h * .66, l, col('#1d4694'), { ao: .5, su: 1.05 }); FO.box(m, l * 1.012, h * .05, l * 1.012, col('#f0dcae'), {
   y0: h * .52, ao: 1, su: 1 }); const e = l * .485, y0 = h * .66, A = col('#4d9ad8', .75), B = col('#6cb8f0'),
     V = [[e, e], [e, -e], [-e, -e], [-e, e]]; for (let i = 0; i < 4; i++) { const [a, b] = V[i], [c, d] = V[(i + 1) % 4];
       FO.quad(FO.v3(m, [a, y0, b]), FO.v3(m, [c, y0, d]),
     FO.v3(m, [c, h + .012, d]), FO.v3(m, [a, h + .012, b]), A, B); }
   for (let i = 0; i < p.count; i++) { const r = Math.hypot(p.getX(i), p.getZ(i)) / l; p.setY(i, h + .012 - .26 * smooth(1 - r / .4)); }
     q.computeVertexNormals();
   FO.da(m, q, (x, y, z) => { const r = Math.hypot(x, z) / l, k = .5 + .5 * smooth(r / .42) + .1 * smooth((z / l + .1) * 3);
     return [.4 * k, .78 * k, 1.05 * k]; }); }
}

// --- cose lasciate sulla sponda nord, dietro il canale: alte solo lì, dove non coprono le auto
function sopra({ W, S, FO, FL, FC, metti }) {
 const y = ALTO, z = CANALE.z - 1.85, pila = (x, z, n, cc) => { for (let i = 0; i < n; i++) {
   const c = col(cc[i % cc.length]), m = mat(x + (caso() - .5) * .1, y + i * .17, z +
   (caso() - .5) * .1, caso() * 6); FL.da(m, new T.CylinderGeometry(.56, .56, .165, 24).translate(0, .083, 0), (a, b, d) => Math.sin(Math.atan2(d,
     a) * 6) > .3 &&
   Math.hypot(a, d) > .4 ? AVORIO : c, { ao: .9 }); } }; semina(12);
 pila(17.2, z, 7, ['#d92b2b']); pila(18.5, z - .1, 4, ['#2a63d6']); pila(17.9, z + .75, 2, ['#1c1c26']); pila(43.6, z, 5, ['#f0b81f', '#1c1c26']);
 // bicchiere con ghiaccio e cannuccia, su un sottobicchiere
 const bibita = (x, c) => { const m = mat(x, y, z); FO.cil(m, 1.25, 1.25, .08, 30, col('#e9d6b0')); FL.cil(m, .8, .94, 2.1, 26, c, { y0: .16 });
   for (let i = 0; i < 4;
   i++) FL.box(m.clone().multiply(mat((caso() - .5) * .8, 2.05 + caso() * .1, (caso() - .5) * .8, caso() * 3, caso(), caso())), .42, .42, .42, [.86, .95, 1]);
   FO.cil(m.clone().multiply(mat(.3, .5, 0, 0, 0, -.22)), .07, .07, 3.4, 8, col('#ff5a78'));
     const v = metti(new T.CylinderGeometry(1.06, .9, 2.7, 28, 1, true).translate(
   x, y + 1.45, z), new T.MeshPhysicalMaterial({ color: '#eaf6ff', transparent: true, opacity: .2, roughness: .04, clearcoat: 1, side: T.DoubleSide,
   depthWrite: false }), { ombra: false }); v.renderOrder = 5; }; bibita(11.5, col('#c2561a')); bibita(48, col('#b3203a'));
 // ciotola di noccioline
 const m = mat(37, y, z); FL.tornio(m, [[0, 0], [.7, 0], [.8, .1], [1.35, .8], [1.42, 1], [1.32, 1], [.9, .5], [0, .42]], 32, (x,
   y) => y > .9 ? OTTONE : col('#2b2f6b'));
 for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26) * 1.05;
   FO.da(m.clone().multiply(mat(Math.cos(a) * r, .72 + (1 - r) * .4, Math.sin(a) * r,
   caso() * 6, caso(), caso())), palla(.26, .15, .15, 8, 6), col('#d79a4e', .85 + caso() * .3)); }
 // due dadi grandi e un gesso di riserva
 for (const [x, d, a] of [[24, 0, .4], [25.3, .5, 1.1]]) { const q = mat(x, y + .5, z + d, a), P = [.05, .04, .06];
   FL.da(q, new T.BoxGeometry(1, 1, 1, 2, 2, 2),
   col(d ? '#fbf1da' : '#e0342c')); const pt = d ? P : AVORIO; for (const [u, v] of [[-1, -1], [1, 1], [0, 0]]) { FO.da(q.clone().multiply(mat(u * .27, .503,
   v * .27)), new T.CircleGeometry(.1, 12).rotateX(-Math.PI / 2), pt);
     FO.da(q.clone().multiply(mat(u * .27, v * .27, .503)), new T.CircleGeometry(.1, 12), pt); } }
}

// --- il locale: moquette in ombra, sgabelli, gambe del tavolo e le tre lampade, che si vedono solo dall'alto
function locale({ W, S, FO, FL, FC, metti }) {
 const X = (TAVOLO.x0 + TAVOLO.x1) / 2, Z = (TAVOLO.z0 + TAVOLO.z1) / 2, t = Arte.moquette(); t.repeat.set(26, 20); const p = metti(new T.PlaneGeometry(320,
   240).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: t, roughness: 1 }), { ombra: false }); p.position.set(X, SUOLO, Z - 20);
     p.material.color.set('#6a5a78');
 const GA = col('#7a2f17'); for (const x of [TAVOLO.x0 + 4, TAVOLO.x1 - 4]) for (const z of [TAVOLO.z0 + 4, TAVOLO.z1 - 4]) FL.tornio(mat(x, SUOLO,
   z), [[0, 0], [2, 0],
   [2.1, .8], [1.3, 2], [1.9, 7], [2.6, 13], [1.8, 15], [2.7, 17], [2.7, 20], [0, 20]], 20, GA);
 FL.box(mat(X, -6.2, Z), TAVOLO.x1 - TAVOLO.x0 - 2.5, 3, TAVOLO.z1 - TAVOLO.z0 - 2.5, GA, { ao: .5, su: .8 });
 const FERRO = col('#4b4a58'), sgabello = (x, z, c) => { const m = mat(x, SUOLO, z); FL.cil(m, 4.4, 4.1, .5, 30, FERRO);
   FL.cil(m, .55, .5, 14, 14, FERRO, { y0: .5 }); FL.da(m.clone().multiply(
   mat(0, 5, 0)), new T.TorusGeometry(2.7, .22, 8, 30).rotateX(Math.PI / 2), FERRO);
     FL.tornio(m, [[0, 14], [4.1, 14], [4.5, 14.5], [4.6, 15.5], [4.1, 16.3], [0,
   16.8]], 34, (a, y) => y > 14.4 && y < 14.9 ? OTTONE : c); };
 [[-12, -14, 0], [6, -19, 1], [22, -17, 0], [38, -20, 1], [54, -16, 0], [71, -10, 1], [-15, 12, 1], [73, 16, 0], [-13, 40, 0], [72, 42,
   1]].forEach(([x, z, k]) =>
   sgabello(x, z, col(k ? '#5e1626' : '#18305c')));
 // paralumi verdi con l'interno acceso, appesi a una barra d'ottone
 const f = new Fab, l = new Fab; for (const x of [13, 28.9, 44.8]) { const m = mat(x, 17, 17.8);
   f.da(m, new T.CylinderGeometry(.9, 4.2, 2.8, 36, 1, true).translate(0, 1.4,
   0), col('#1c6b4a'), { ao: .8, su: 1.1 }); f.cil(m, .95, .7, .7, 20, OTTONE, { y0: 2.8 });
     f.da(m.clone().multiply(mat(0, .02, 0)), new T.TorusGeometry(4.2, .12, 8,
   40).rotateX(Math.PI / 2), OTTONE); l.da(m, new T.CylinderGeometry(.86, 4.12, 2.7, 36, 1, true).scale(-1, 1, 1).translate(0, 1.38, 0), [1.5, 1.3, .95]);
   l.da(m.clone().multiply(mat(0, .9, 0)), new T.SphereGeometry(.9, 16, 10), [2.2, 2, 1.6]); f.cil(m, .12, .12, 2.6, 8, OTTONE, { y0: 3.4 }); }
 f.da(mat(28.9, 23, 17.8), new T.CylinderGeometry(.28, .28, 40, 14).rotateZ(Math.PI / 2), OTTONE);
   for (const x of [12, 45.8]) f.cil(mat(x, 23, 17.8), .09, .09, 30, 6,
   OTTONE); W.lampade = new T.Group(); W.lampade.add(new T.Mesh(f.geo(), W.mat.lucido), new T.Mesh(l.geo(), W.mat.luce)); S.add(W.lampade);
}
