// La tavola della colazione sulla pianta originale. Regola di scena: cose alte a nord della corsia, cose basse a sud, così le auto si vedono sempre.
import * as T from 'three';
import { Fab, col, mat, caso, semina } from '../motore/fab.js'; import { lerp } from '../motore/base.js'; import * as Arte from './arte.js';
  import * as Mosse from './mosse.js'; import { posaCordoli, TINTE } from './cordoli.js';
import { P, N, stoffa, TAZZA, GRANDE, SCODELLA, PIATTO, VASO, TOSTAPANE, ZUCCHERIERA, ARANCIA, META, MIELE, BICCHIERE, FRITTELLE, SCATOLA,
  CAFFETTIERA, BOTTIGLIA, CARTONE, DOLCETTO, BISCOTTI, UOVA, FRUTTIERA, COLONNE, SPICCHIO, PONTE, COLTELLO, MARMELLATA, bordoMarmellata, inMarmellata,
  dentro, fuoriDa } from './pista.js';
const BIANCO = col('#fffaf0'), BLU = col('#2f6fc4'), CROMO = col('#a9b2bd'), LEGNO = col('#c88a4e'), NERO = col('#2a1712'), TE = col('#1f9aa0'),
  ARANCIO = col('#ff8f1c'), TAU = Math.PI * 2;
const V = (x, y, z) => new T.Vector3(x, y, z), palla = (sx, sy, sz, a = 12, b = 8) => new T.SphereGeometry(1, a, b).scale(sx, sy, sz), su = (o, a = 0,
  k = 1) => mat(o.x, stoffa(o.x, o.z), o.z, a, 0, 0, k);

// Piccole forme ripetute centinaia di volte: cordoli e cose da spostare
export const FORME = {
 anello: () => new Fab().da(null, new T.TorusGeometry(.215, .105, 7, 14).rotateX(Math.PI / 2), (x, y) => [1, 1, 1].map(k => k * (.86 + y * 1.6))).geo(),
 anelli: () => { const f = new Fab, g = () => new T.TorusGeometry(.215, .105, 6, 13).rotateX(Math.PI / 2), c = (x, y) => [1, 1,
   1].map(k => k * (.86 + y * 1.6)); f.da(null, g(), c); f.da(mat(.05, .2, -.03, .6, .12), g(), c); return f.geo(); },
 mirtillo: () => new Fab().da(null, palla(.32, .3, .32, 14, 10), (x, y, z) => y > .24 && Math.hypot(x, z) > .06 && Math.hypot(x, z) < .15 ? [.12, .1,
   .3] : [.26, .3, .72]).geo(),
 chicco: () => new Fab().da(null, palla(.34, .19, .24, 12, 8), (x, y, z) => Math.abs(z + Math.sin(x * 9) * .02) < .035 && y > 0 ? [.09, .035,
   .02] : [.36, .17, .08]).geo(),
 fettina: () => { const f = new Fab, spicchi = (x, y, z) => { const r = Math.hypot(x, z);
   return r > .3 || Math.abs(Math.sin(Math.atan2(z, x) * 4)) < .1 && r > .05 ? [1, .86, .6] : [1, .42, .03]; }, B = [1, .36, .02];
   for (const g of [1, -1]) { f.da(null, new T.RingGeometry(.001, .37, 16, 2).rotateX(-g * Math.PI / 2).translate(0, g * .07, 0), spicchi);
   f.da(null, new T.RingGeometry(.37, .44, 16, 1).rotateX(-g * Math.PI / 2).translate(0, g * .07, 0), B); }
   return f.da(null, new T.CylinderGeometry(.44, .44, .14, 16, 1, true), B).geo(); },
 // lampone: quattordici chicchi tondi attorno a un centro
 lampone: () => { const f = new Fab, n = 14; for (let i = 0; i < n; i++) {
   const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, g = new T.IcosahedronGeometry(.135, 0);
   g.setAttribute('normal', g.attributes.position.clone()); f.da(mat(Math.cos(a) * r * .18, y * .19, Math.sin(a) * r * .18, a), g, (x, y) => {
   const k = .8 + 2.2 * y; return [k, k, k]; }); } return f.geo(); },
 mandorla: () => new Fab().da(null, palla(.38, .16, .22, 12, 8), x => x > .2 ? [.52, .27, .12] : [.74, .44, .2]).geo(),
 // cereali: stellina al miele, tre palline al cacao, cuscinetto intrecciato
 stella: () => { const q = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, r = i % 2 ? .165 : .33;
   q[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); const g = new T.ExtrudeGeometry(q, {
   depth: .12, bevelEnabled: true, bevelThickness: .05, bevelSize: .045, bevelSegments: 1, curveSegments: 1 }).rotateX(-Math.PI / 2), f = new Fab,
   c = (x, y) => [1, 1, 1].map(k => k * (.78 + y * 1.5)); f.da(mat(0, -.06, 0), g, c); f.da(mat(.04, .15, .03, .7, .14), g, c); return f.geo(); },
 palline: () => { const f = new Fab, c = (x, y) => { const k = .72 + y * 1.3; return [.46 * k, .23 * k, .11 * k]; };
   for (const [x, y, z] of [[-.19, 0, .1], [.2, 0, .08], [0, .02, -.2], [.01, .27, .01]]) { const g = new T.IcosahedronGeometry(.205, 1);
   g.setAttribute('normal', g.attributes.position.clone()); f.da(mat(x, y, z, x * 9), g, c); } return f.geo(); },
 cuscino: () => new Fab().da(null, palla(.36, .2, .28, 12, 8), (x, y, z) => {
   const a = Math.sin((x + z) * 26), b = Math.sin((x - z) * 26), k = a > .55 || b > .55 ? 1.12 : .8; return [.86 * k, .56 * k, .22 * k]; }).geo(),
 crostino: () => new Fab().box(null, .48, .4, .48, [.78, .47, .18], { ao: .6, su: 1.18, y0: -.2 }).geo(),
 macarone: () => new Fab().tornio(null, [[0, 0], [.26, 0], [.34, .05], [.34, .12], [.28, .14], [.29, .2], [.34, .22], [.34, .29], [.26, .34], [0,
   .36]], 12, (x, y) => y > .13 && y < .21 ? [1.25, 1.2, 1.1] : [1, 1, 1], { ao: .86, su: 1.06 }).geo(),
 briciola: () => new Fab().da(null, new T.IcosahedronGeometry(.1, 0), [1, 1, 1]).geo(),
};

export function costruisci(W) {
 W.mat.cromo.envMapIntensity = .85; W.mat.cromo.roughness = .2;
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, metti: W.metti }; tovaglia(c); cucina(c); tazze(c); infield(c); ponte(c); marmellata(c);
   posate(c); partenza(c); sfondo(c); Mosse.prepara(W); cordoli(c);
}

// --- tovaglia a quadri. La corsia è la parte più chiara della scena, come nel gioco: fuori il tessuto è un po' più scuro e carico
function tovaglia({ W, FO, metti }) {
 const K = Arte.TOVAGLIA, nx = 124, nz = 92, pv = [], uv = [], ix = [];
 for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = K.x0 + (K.x1 - K.x0) * i / nx, z = K.z0 + (K.z1 - K.z0) * j / nz;
   pv.push(x, stoffa(x, z), z); uv.push(x / 3.3, -z / 3.3); if (i && j) { const a = j * (nx + 1) + i;
   ix.push(a - nx - 2, a - 1, a, a - nx - 2, a, a - nx - 1); } }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pv, 3));
   g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
 const m = new T.MeshStandardMaterial({ map: Arte.quadretti(), roughness: .95 }), un = { maschera: { value: Arte.maschera() }, grana: {
   value: Arte.grana() }, K: { value: new T.Vector4(K.x0, K.z0, 1 / (K.x1 - K.x0), 1 / (K.z1 - K.z0)) } };
 m.onBeforeCompile = s => {
  Object.assign(s.uniforms, un); s.vertexShader = 'varying vec2 vXZ;\n' + s.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nvXZ=position.xz;');
  s.fragmentShader = 'varying vec2 vXZ;uniform sampler2D maschera,grana;uniform vec4 K;\n' + s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
  {vec2 m=(vXZ-K.xy)*K.zw;vec3 ma=texture2D(maschera,vec2(m.x,1.-m.y)).rgb;float g1=texture2D(grana,vXZ*.19).r,g2=texture2D(grana,vXZ*.83).g;
  float co=smoothstep(.22,.66,ma.r+(g1-.5)*.16);diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.93,.80,.74),diffuseColor.rgb*(.985+.03*g2),co);diffuseColor.rgb*=1.-ma.b*.9*step(ma.b,.3);
  diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.40,.26),smoothstep(.3,.45,ma.b)*.8);diffuseColor.rgb*=1.-ma.g*.55;}`);
 };
 metti(g, m, { ombra: false }); W.luci.tovaglia = m;
 const orlo = col('#cf3f3a'), cu = col('#fff4e2'), lx = K.x1 - K.x0, lz = K.z1 - K.z0, cx = (K.x0 + K.x1) / 2, cz = (K.z0 + K.z1) / 2;
 for (const z of [K.z0, K.z1]) FO.box(mat(cx, -.03, z), lx + .5, .1, .5, orlo, { ao: 1, su: 1 });
   for (const x of [K.x0, K.x1]) FO.box(mat(x, -.03, cz), .5, .1, lz + .5, orlo, { ao: 1, su: 1 });
 for (let x = K.x0 + .6; x < K.x1; x += 1.1) for (const z of [K.z0, K.z1]) FO.box(mat(x, .06, z), .6, .03, .1, cu); for (let z = K.z0 + .6; z < K.z1;
   z += 1.1) for (const x of [K.x0, K.x1]) FO.box(mat(x, .06, z), .1, .03, .6, cu);
}

// --- tavolo, cucina, finestra. Tutto riferito al centro della tavola.
function cucina({ W, S, FO, metti }) {
 const X = 24.9, ZN = -13, tl = Arte.legno(); tl.repeat.set(4.4, 3.4);
   const piano = metti(new T.PlaneGeometry(70, 54).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: tl, roughness: .42 }), { ombra: false });
   piano.position.set(X, -.06, ZN + 27);
 FO.box(mat(X, -1.6, ZN + 27), 70, 1.5, 54, LEGNO, { ao: .5, su: .9 });
   for (const x of [X - 31, X + 31]) for (const z of [ZN + 4, ZN + 50]) FO.box(mat(x, -34, z), 4, 32.4, 4, LEGNO, { ao: .3 });
 const tp = Arte.pavimento(); tp.repeat.set(16, 12); const pav = metti(new T.PlaneGeometry(320, 240).rotateX(-Math.PI / 2),
   new T.MeshStandardMaterial({ map: tp, roughness: .7, color: '#b9a090' }), { ombra: false }); pav.position.set(X, -34, 30);
 const zp = ZN - 9.5, tw = Arte.piastrelle(); tw.repeat.set(20, 9); const parete = metti(new T.PlaneGeometry(200, 90), new T.MeshStandardMaterial({
   map: tw, roughness: .6 }), { ombra: false, riceve: false }); parete.position.set(X, 11, zp);
 const cielo = new T.Mesh(new T.PlaneGeometry(50, 31), new T.MeshBasicMaterial({ map: Arte.cielo(), fog: false }));
   cielo.position.set(X, 18.8, zp + .2); S.add(cielo); W.luci.cielo = cielo.material;
 for (const [x, y, w, h] of [[0, 3.2, 52.5, 1.4], [0, 34.3, 52.5, 1.4], [-25.6, 3.2, 1.4, 32.4], [25.6, 3.2, 1.4, 32.4], [-8.6, 3.2, .9, 31], [8.6,
   3.2, .9, 31], [0, 18.6, 51, .8]]) FO.box(mat(X + x, y, zp + .6), w, h, 1, BIANCO, { ao: .8 });
 FO.box(mat(X, 1.4, zp + 4), 60, .9, 8, BIANCO, { ao: .7, su: 1 });
 const tenda = (x, s) => { const g = new T.PlaneGeometry(9, 35, 26, 1), p = g.attributes.position; for (let i = 0; i < p.count;
   i++) p.setZ(i, Math.sin(p.getX(i) * 3.4) * .55); g.computeVertexNormals(); const q = Arte.quadretti(); q.repeat.set(3, 11);
   const m = metti(g, new T.MeshStandardMaterial({ map: q, roughness: .9, side: T.DoubleSide }), { ombra: false });
   m.position.set(X + x, 19.6, zp + 2.6); m.rotation.y = s; }; tenda(-24.4, .1); tenda(24.4, -.1);
 semina(31); for (const [x, k, c] of [[-20.5, 1.15, '#4fae54'], [-13.4, .9, '#7cc25a'], [14.6, 1.2, '#3f9c52'], [21.4, .95, '#8ccf5f']]) {
   const m = mat(X + x, 2.3, zp + 5.6, 0, 0, 0, k); W.FO.tornio(m, [[0, 0], [1.3, 0], [1.75, 2.3], [2, 2.3], [2, 2.9], [1.6, 2.9], [1.5, 2.5], [0,
   2.5]], 18, col('#c4673f'), { ao: .7 }); for (let i = 0; i < 16; i++) { const a = caso() * TAU, r = caso() * 1.5;
   FO.da(m.clone().multiply(mat(Math.cos(a) * r, 3 + caso() * 2.4, Math.sin(a) * r, caso() * 3, caso(), caso())), palla(.85, .55, .75, 8, 6), col(c,
   .8 + caso() * .5)); } }
 // La luce passa da una vetrata: queste stecche non si vedono, fanno solo ombra.
 const g = new Fab; for (let i = -7; i < 12; i++) g.box(mat(i * 15, -10, 0), .75, 120, .4, BIANCO); for (let j = 0; j < 8;
   j++) g.box(mat(35, j * 15 + 4, 0), 330, .75, .4, BIANCO); const m = metti(g.geo(), new T.MeshBasicMaterial({
   colorWrite: false, depthWrite: false }), { riceve: false }); m.position.z = zp - 3;
}

// --- la tazzina dentro la curva e il suo servizio: il cappuccino gigante nell'angolo, con il vapore
function tazze({ W, S, FL, FC, metti }) {
 const crema = Arte.crema(), caffe = (x, y, z, r) => { const m = metti(new T.CircleGeometry(r, 40).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({
   map: crema, roughness: .55 }), { ombra: false }); m.position.set(x, y, z); };
 const tazza = (m, k) => { FL.tornio(m, [[0, 0], [.6 * k, 0], [.72 * k, .1], [.9 * k, .8], [k, 1.75], [1.03 * k, 1.92], [.99 * k, 1.97], [.92 * k,
   1.86], [.82 * k, .9], [.6 * k, .3], [0, .26]], 40, (x, y, z) => { const r = Math.hypot(x, z);
   return r < k * (.6 + y * .16) && y > .28 || y > 1.36 && y < 1.54 || y > 1.88 ? BIANCO : TE; }, { ao: .85, su: 1.06 });
   FL.da(m.clone().multiply(mat(k * .98, 1.05, 0)), new T.TorusGeometry(.48, .125, 10, 22, Math.PI * 1.1).rotateZ(-Math.PI * .55), TE); };
 tazza(su(TAZZA, .75), TAZZA.r / 1.03); caffe(TAZZA.x, stoffa(TAZZA.x, TAZZA.z) + 1.68, TAZZA.z, 1.06);
 const k = GRANDE.r / 4.3, G = su(GRANDE, .55, k);
 FL.tornio(G, [[0, 0], [1.7, 0], [1.9, .14], [3.9, .5], [4.3, .66], [4.24, .76], [3.8, .62], [2, .3], [0, .28]], 48, (x, y, z) => {
   const r = Math.hypot(x, z); return r > 4.02 || r > 3.2 && r < 3.45 ? TE : BIANCO; }, { ao: .8 });
 FL.tornio(G, [[0, .28], [1.65, .28], [1.95, .6], [2.4, 2.3], [2.62, 4.7], [2.72, 5], [2.62, 5.1], [2.46, 4.9], [2.24, 2.5], [1.7, .8], [0, .7]], 44,
   (x, y, z) => { const r = Math.hypot(x, z), d = r < 1.62 + y * .19 && y > .75; return d || y > 3.3 && y < 3.75 || y > 4.86 ? BIANCO : TE; }, {
   ao: .85, su: 1.06 });
 FL.da(G.clone().multiply(mat(2.55, 2.75, 0)), new T.TorusGeometry(1.25, .3, 12, 26, Math.PI * 1.1).rotateZ(-Math.PI * .55), TE);
   caffe(GRANDE.x, 4.5 * k, GRANDE.z, 2.42 * k);
 FC.da(G.clone().multiply(mat(-1.2, .78, 2.9, .3)), palla(.72, .14, .46), CROMO); FC.box(G.clone().multiply(mat(1, .74, 2.35, .3)), 3.4, .1, .2, CROMO);
 const sbuffo = (o, n, y, k) => Array.from({ length: n }, (_, i) => { const s = new T.Sprite(new T.SpriteMaterial({
   map: W.sfTondo, transparent: true, opacity: 0, depthWrite: false, color: '#ffffff' })); s.renderOrder = 6; S.add(s); return {
   s, f: i / n, x: o.x, z: o.z, y, k }; }); W.vapore = [...sbuffo(GRANDE, 7, 5 * k, 1), ...sbuffo(TAZZA, 4, 1.9, .42)];
}

// --- dentro l'anello: scodella, cornetti, zuccheriera, arancia, biscotti
function infield({ S, FO, FL, FC, metti }) {
 const k = SCODELLA.r / 3.5, m1 = su(SCODELLA, 0, k); FL.tornio(m1, [[0, 0], [1.5, 0], [1.6, .28], [2.6, 1.15], [3.3, 2.2], [3.5, 2.9], [3.42, 3.02],
   [3.26, 2.86], [2.5, 1.4], [1.4, .55], [0, .5]], 46, (x, y) => y > 2.15 && y < 2.55 || y > 2.95 ? BLU : BIANCO, { ao: .85 });
 const latte = metti(new T.CircleGeometry(3.06 * k, 44).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ color: '#fffdf6', roughness: .12 }), {
   ombra: false }); latte.position.set(SCODELLA.x, 2.42 * k, SCODELLA.z);
 FC.da(m1.clone().multiply(mat(-1.5, 2.6, -.9, 2.44, 0, .28)), palla(1, .2, .7), CROMO);
   FC.box(m1.clone().multiply(mat(-3.3, 3.3, -2.4, 2.44, 0, .28)), 4.2, .14, .3, CROMO);
 const m2 = su(PIATTO, 0, PIATTO.r / 5.2); FL.tornio(m2, [[0, 0], [2.6, 0], [2.9, .16], [4.7, .58], [5.2, .76], [5.14, .87], [4.6, .72], [3, .36], [0,
   .34]], 56, (x, y, z) => { const r = Math.hypot(x, z); return r > 4.95 || r > 4.1 && r < 4.3 ? BLU : BIANCO; }, { ao: .85 });
 const cornetto = m => { const R = 1.62, n = 60, k = 14, p = [], id = []; for (let i = 0; i <= n; i++) {
   const t = i / n, a = (t - .5) * 4.5, r = .1 + 1.02 * Math.pow(Math.sin(Math.PI * Math.min(.999, Math.max(.001, t))),
   .7) * (1 + .13 * Math.abs(Math.sin(t * Math.PI * 5.5))); for (let j = 0; j <= k; j++) { const b = j / k * TAU, q = R + Math.cos(b) * r;
   p.push(Math.cos(a) * q, r * .78 + Math.sin(b) * r * .82, Math.sin(a) * q); if (i && j) { const c = i * (k + 1) + j;
   id.push(c - k - 2, c, c - 1, c - k - 2, c - k - 1, c); } } } const g = new T.BufferGeometry();
   g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(id); g.computeVertexNormals(); FL.da(m, g, (x, y, z) => {
   const t = Math.atan2(z, x) / 4.5 + .5, s = Math.abs(Math.sin(t * Math.PI * 5.5)); return [.52 + .34 * s, .21 + .24 * s, .04 + .08 * s]; }, {
   ao: .8, su: 1.1 }); };
 cornetto(m2.clone().multiply(mat(-1.5, .36, -.5, .5))); cornetto(m2.clone().multiply(mat(1.9, .36, .9, 3.5))); semina(14); for (let i = 0; i < 9;
   i++) FL.da(m2.clone().multiply(mat(-.4 + caso() * 3.4, .66, 2.4 + caso() * 1.3 - i % 3 * .3)), palla(.33, .31, .33),
   col(i % 4 ? '#3d49a8' : '#d8284a'));
 // zuccheriera aperta: da qui arrivano le zollette
 const z = su(ZUCCHERIERA, .4, .96), RO = col('#ff9fb8'); FL.tornio(z, [[0, 0], [.8, 0], [.86, .1], [1.2, .7], [1.24, 1.2], [1.08, 1.62], [1.16,
   1.76], [1.06, 1.76], [.98, 1.6], [1.08, 1.1], [0, .9]], 32, (x, y) => y > 1.66 ? BIANCO : RO, { ao: .82 });
   for (const s of [1, -1]) FL.da(z.clone().multiply(mat(s * 1.2, 1.05, 0, s > 0 ? 0 : Math.PI)), new T.TorusGeometry(.32, .09, 8, 16,
   Math.PI * 1.1).rotateZ(-Math.PI * .55), RO);
 semina(77); for (let i = 0; i < 11; i++) FO.box(z.clone().multiply(mat((caso() - .5) * 1.1, 1.15 + (i > 6 ? .42 : i * .05), (caso() - .5) * 1.1,
   caso() * 3, caso() * .5, caso() * .5)), .5, .46, .5, i % 5 === 3 ? col('#d9a566') : BIANCO, { ao: .86, su: 1.02 });
 // un'arancia intera e mezza accanto al salto; lo spicchio in corsia è la gobbetta del gioco
 const a = su(ARANCIA, .8), r = ARANCIA.r; FL.da(a, palla(r, r * .97, r, 26, 18).translate(0, r * .95, 0), (x,
   y) => ARANCIO.map(k => k * (.8 + .28 * (y / r * .5)))); FO.cil(a, .08, .06, .14, 6, col('#6a4a20'), { y0: r * 1.88 });
   FO.da(a.clone().multiply(mat(r * .34, r * 1.95, 0, .4, 0, -.35)), palla(r * .4, .05, r * .19, 10, 6), col('#3fa04c'));
 { const m = mat(SPICCHIO.x, stoffa(SPICCHIO.x, SPICCHIO.z) - .02, SPICCHIO.z, .5), R = SPICCHIO.r + .06, H = SPICCHIO.alto + .02,
   g = new T.CircleGeometry(R, 40, 0, TAU); FL.da(m, new T.LatheGeometry([[0, H], [.3 * R, H * .93], [.6 * R, H * .68], [.86 * R, H * .3], [R,
   0]].reverse().map(q => new T.Vector2(Math.max(1e-4, q[0]), q[1])), 40), (x, y, z) => { const q = Math.hypot(x, z) / R;
   return q > .9 ? [1, .4, .03] : q > .8 ? [1, .88, .66] : q > .08 && Math.abs(Math.sin(Math.atan2(z, x) * 5)) < .1 ? [1, .84, .52] : [1, .5, .05];
   }); g.dispose(); }
 { const m = su(META, .3), R = META.r; FL.da(m, palla(R, R * .92, R, 22, 14).translate(0, R * .1, 0), (x,
   y) => ARANCIO.map(k => k * (.82 + .3 * y / R))); const g = new T.CircleGeometry(R * .98, 32).rotateX(-Math.PI / 2 + .62).translate(0, R * .52,
   R * .16); FL.da(m, g, (x, y, z) => { const v = (z - R * .16) / .81, q = Math.hypot(x, v) / R;
   return q > .9 ? [1, .4, .03] : q > .8 ? [1, .9, .7] : q > .08 && Math.abs(Math.sin(Math.atan2(v, x) * 5)) < .12 ? [1, .86, .56] : [1, .5, .05]; });
   }
 const biscotto = (m, r, n = 9) => { FO.da(m, new T.CylinderGeometry(r * .93, r, .42, 30).translate(0, .21, 0), (x, y, z) => {
   const k = .9 + .1 * Math.sin(x * 9) * Math.sin(z * 11); return [.80 * k, .50 * k, .23 * k]; }, { ao: .7, su: 1.12 }); for (let i = 0; i < n; i++) {
   const a = i / n * TAU * 2.4, q = r * (.2 + .62 * (i / n)); FO.da(m.clone().multiply(mat(Math.cos(a) * q, .42, Math.sin(a) * q)), palla(.12, .08,
   .12, 7, 5), col('#4a2413')); } };
 semina(41); BISCOTTI.forEach((b, i) => { for (let k = 0; k < (i === 3 ? 4 : i === 4 ? 3 : 1);
   k++) biscotto(mat(b.x + (k ? (caso() - .5) * .3 : 0), stoffa(b.x, b.z) + k * .42, b.z + (k ? (caso() - .5) * .3 : 0), caso() * 6),
   b.r * (k ? .96 : 1), 9); });
}

// --- scorciatoia: cartone di succo sdraiato, una fetta di pane già a posto e una che arriva in volo dal tostapane
function ponte({ W, S, FO, FL, FC, metti }) {
 const asse = (R, u0, u1, h0, h1) => { const c = fuoriDa(R, (u0 + u1) / 2, 0), l = Math.hypot(u1 - u0, h1 - h0), Y = V(R.dir[0] * (u1 - u0) / l,
   (h1 - h0) / l, R.dir[1] * (u1 - u0) / l), X = V(-R.dir[1], 0, R.dir[0]), Z = X.clone().cross(Y); if (Z.y < 0) { X.negate(); Z.negate(); } return {
   m: new T.Matrix4().makeBasis(X, Y, Z), c: V(c.x, (h0 + h1) / 2 + stoffa(c.x, c.z), c.z), Z, l }; };
 const w = PONTE.mezza, h = 1.5, tp = Arte.pane(); tp.repeat.set(1 / (w * 2 + .2), 1 / (h * 2 + .2)); tp.offset.set(.5, .5);
   tp.wrapS = tp.wrapT = T.RepeatWrapping; const sh = new T.Shape();
 sh.moveTo(-w + .22, -h); sh.lineTo(w - .22, -h); sh.quadraticCurveTo(w, -h, w - .04, -h + .3); sh.lineTo(w - .08, h - .85);
   sh.quadraticCurveTo(w + .16, h - .05, w - .6, h); sh.quadraticCurveTo(0, h + .08, -w + .6, h);
   sh.quadraticCurveTo(-w - .16, h - .05, -w + .08, h - .85); sh.lineTo(-w + .04, -h + .3); sh.quadraticCurveTo(-w, -h, -w + .22, -h);
 const gp = new T.ExtrudeGeometry(sh, { depth: .24, bevelEnabled: true, bevelThickness: .06, bevelSize: .06, bevelSegments: 2,
   curveSegments: 8 }).translate(0, 0, -.3), mp = [new T.MeshStandardMaterial({ map: tp, roughness: .85 }), new T.MeshStandardMaterial({
   color: '#9a551f', roughness: .8 })], fetta = () => { const m = new T.Mesh(gp, mp); m.castShadow = m.receiveShadow = true; S.add(m); return m; };
 const posa = (m, a) => { m.quaternion.setFromRotationMatrix(a.m); m.position.copy(a.c);
   }, L = PONTE.lungo, a1 = asse(PONTE, 0, PONTE.fetta + .04, 0, PONTE.alto + .02), a2 = asse(PONTE, L, PONTE.fino - .06, 0, PONTE.alto + .02);
   posa(fetta(), a2);
 const { x, z, w: a, h: b, d } = TOSTAPANE, volo = fetta(), altra = fetta(); W.pane = { volo, altra, fine: {
   p: a1.c.clone(), q: new T.Quaternion().setFromRotationMatrix(a1.m) }, inizio: { p: V(x - 1.5, b - .45, z + .75), q: new T.Quaternion() } };
   altra.position.set(x + 1.5, b - .45, z - .75);
 { const c = fuoriDa(PONTE, (PONTE.da + PONTE.fino) / 2, 0), l = PONTE.fino - PONTE.da, lato = new T.MeshStandardMaterial({
   map: Arte.fiancoSucco(), roughness: .4 }), capo = new T.MeshStandardMaterial({
   color: '#ff9a24', roughness: .5 }), cart = metti(new T.BoxGeometry(l, PONTE.alto, w * 2), [capo, capo, new T.MeshStandardMaterial({
   map: Arte.succo(l / w / 2), roughness: .38 }), capo, lato, lato]); cart.position.set(c.x, PONTE.alto / 2, c.z);
   cart.rotation.y = Math.atan2(PONTE.dir[1], -PONTE.dir[0]); W.cartone = cart; }
 // tostapane
 const s = new T.Shape(), X = a / 2 - .2, r = 1.3; s.moveTo(-X, .5); s.lineTo(-X, b - r); s.quadraticCurveTo(-X, b, -X + r, b); s.lineTo(X - r, b);
   s.quadraticCurveTo(X, b, X, b - r); s.lineTo(X, .5);
 const g = new T.ExtrudeGeometry(s, { depth: d - .7, bevelEnabled: true, bevelThickness: .35, bevelSize: .3, bevelSegments: 4,
   curveSegments: 10 }).translate(0, 0, -(d - .7) / 2), m = mat(x, 0, z); FL.da(m, g, col('#7fd0bd'), { ao: .8 });
   FC.box(m, a + .3, .5, d + .2, CROMO, { y0: 0 });
 for (const o of [-.75, .75]) { FC.box(m.clone().multiply(mat(0, 0, o)), 6.1, .12, .86, CROMO, { y0: b - .04 });
   FO.box(m.clone().multiply(mat(0, 0, o)), 5.8, .1, .58, NERO, { y0: b + .02 }); }
 const g2 = m.clone().multiply(mat(-2.2, 2.5, d / 2 + .05, 0, Math.PI / 2)); FC.cil(g2, .52, .5, .2, 24, CROMO);
   FO.cil(g2, .38, .34, .34, 20, col('#e8efe9')); FO.box(g2.clone().multiply(mat(0, .34, -.16)), .07, .04, .3, NERO);
   for (const i of [0, 1, 2]) FC.cil(m.clone().multiply(mat(-1 + i * .62, 2.5, d / 2 + .05, 0, Math.PI / 2)), .16, .15, .16, 14, CROMO);
   FC.box(m, 5.2, .16, .1, CROMO, { y0: 1.35 });
 const leva = metti(new T.BoxGeometry(.5, .5, 1.1), new T.MeshStandardMaterial({ color: '#2a1712', roughness: .4 }));
   leva.position.set(x + a / 2 + .35, 1.6, z); W.leva = leva;
}

// --- marmellata: macchia lucida con pezzi di fragola e semi, vaso rovesciato
function marmellata({ W, S, FO, FL }) {
 const J = MARMELLATA, mm = new T.MeshPhysicalMaterial({ color: '#b30f2c', roughness: .08, clearcoat: 1, clearcoatRoughness: .04, emissive: '#5a0010',
   emissiveIntensity: .35 }), n = 120, an = 9, p = [J.x, stoffa(J.x, J.z) + .15, J.z], id = [];
 for (let k = 1; k <= an; k++) for (let i = 0; i < n; i++) { const b = i / n * TAU, t = k / an, r = t * bordoMarmellata(b), x = J.x + Math.cos(b) * r,
   z = J.z + Math.sin(b) * r; p.push(x, stoffa(x, z) + .15 * Math.sqrt(Math.max(0, 1 - t ** 6)) + .012, z);
   const q = 1 + (k - 1) * n + i, q2 = 1 + (k - 1) * n + (i + 1) % n; if (k === 1) id.push(0, q2, q); else id.push(q - n, q2 - n, q, q2 - n, q2, q); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(id); g.computeVertexNormals();
   W.metti(g, mm, { ombra: false });
 semina(22); for (let i = 0; i < 90; i++) { const x = J.x + (caso() - .5) * 7, z = J.z + (caso() - .5) * 8;
   if (inMarmellata(x, z, -.3)) FO.da(mat(x, stoffa(x, z) + .16, z, caso() * 3), palla(.075, .03, .045, 6, 4), col('#ffd98a')); }
 for (let i = 0; i < 40; i++) { const x = J.x + (caso() - .5) * 5, z = J.z + (caso() - .5) * 5;
   if (i % 3 === 0 && inMarmellata(x, z, -.5)) FL.da(mat(x, stoffa(x, z) + .1, z, caso() * 6, caso() * .5), palla(.24 + caso() * .1, .14, .19, 9, 6),
   [.62, .02, .06]); }
 const v = new T.Group(), d = Math.atan2(VASO.dir[1], VASO.dir[0]), k = VASO.r / 1.22, prof = [[0, 0], [1.12, 0], [1.22, .15], [1.22, 2.3], [.98,
   2.7], [.98, 3]].map(q => new T.Vector2(...q));
 const vetro = new T.Mesh(new T.LatheGeometry(prof, 32), new T.MeshPhysicalMaterial({
   color: '#ffffff', transparent: true, opacity: .28, roughness: .04, clearcoat: 1, side: T.DoubleSide, depthWrite: false })),
   pieno = new T.Mesh(new T.CylinderGeometry(1.08, 1.08, 2.45, 28), mm), bocca = new T.Mesh(new T.CylinderGeometry(.9, 1.06, .5, 24), mm),
   et = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 1.35, 30, 1, true, -Math.PI / 2 - 1.3, 2.6), new T.MeshStandardMaterial({
   map: Arte.etichetta(), roughness: .6, side: T.DoubleSide }));
 pieno.position.y = 1.3; bocca.position.y = 2.75; et.position.y = 1.2; vetro.renderOrder = 5; pieno.castShadow = vetro.castShadow = true;
   v.add(pieno, bocca, et, vetro); v.scale.setScalar(k); v.rotation.set(0, -d, -Math.PI / 2, 'YXZ');
   v.position.set(VASO.x - VASO.dir[0] * 1.35, VASO.r, VASO.z - VASO.dir[1] * 1.35); S.add(v);
 const t = mat(7.6, .02, 1.6); FO.cil(t, 1, 1, .36, 28, col('#d8443e')); FO.cil(t, .78, .78, .02, 28, col('#fff4e2'), { y0: .37 });
}

// Manico liscio lungo z: ogni sezione è [z, mezza larghezza, altezza del dorso].
function stelo(F, m, S) {
 const n = 10, fini = []; for (let i = 0; i < S.length - 1; i++) for (let k = 0; k < 4; k++) { const t = k / 4;
   fini.push(S[i].map((v, j) => lerp(v, S[i + 1][j], t))); } fini.push(S.at(-1)); const p = [], id = [];
 fini.forEach(([z, w, y], i) => { for (let j = 0; j <= n; j++) { const a = Math.PI * j / n; p.push(Math.cos(a) * w, y - .1 + Math.sin(a) * .13, z);
   if (i && j) { const c = i * (n + 1) + j; id.push(c - n - 2, c - 1, c, c - n - 2, c, c - n - 1); } } }); const g = new T.BufferGeometry();
   g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(id); g.computeVertexNormals();
   if (g.attributes.normal.getY(Math.floor(n / 2)) < 0) { id.reverse(); g.setIndex(id); g.computeVertexNormals(); } F.da(m, g, CROMO, {
   ao: .9, su: 1.05 });
}

// --- posate, tutte basse: cucchiaio lungo la curva a sinistra, forchetta e tovagliolo in basso
function posate({ FO, FC, FL }) {
 const g = mat(-.35, .1, 20.4, Math.PI, 0, 0, .82), a = .03; FC.da(g.clone().multiply(mat(0, .1, 0)), palla(1.6, .34, 2.4, 26, 12), CROMO);
   FC.da(g.clone().multiply(mat(0, .3, 0)), palla(1.28, .14, 2.02, 24, 8), col('#aeb8c4'));
   stelo(FC, g.clone().multiply(mat(0, 0, 0, a)), [[2.2, .62, .16], [3, .3, .3], [4.6, .2, .36], [8, .2, .3], [11, .3, .22], [13.4, .46, .16], [14.6,
   .44, .12], [15, .2, .1]]);
 const t = mat(27, 0, 32, .04); FO.box(t, 13.5, .1, 3, col('#2b8f95'), { ao: .8, su: 1.05 });
   FO.box(t.clone().multiply(mat(0, 0, -1.35)), 13.5, .11, .14, BIANCO); FO.box(t.clone().multiply(mat(0, 0, 1.35)), 13.5, .11, .14, BIANCO);
 const f = t.clone().multiply(mat(.4, .12, 0)); for (let i = 0; i < 4;
   i++) FC.box(f.clone().multiply(mat(4.4, 0, (i - 1.5) * .33)), 3, .13, .16, CROMO);
   FC.box(f.clone().multiply(mat(2.4, 0, 0)), 1.4, .15, 1.2, CROMO); stelo(FC, f.clone().multiply(mat(0, 0, 0, -Math.PI / 2)), [[-1.8, .5, .1], [-1,
   .24, .12], [1, .17, .16], [4, .24, .12], [5.6, .4, .1], [6.3, .36, .08], [6.6, .14, .06]]);
 const m = mat(40.5, .52, 31.9, -.1); FL.da(m, new T.CylinderGeometry(.5, .5, 5.4, 22).rotateZ(Math.PI / 2), LEGNO);
   for (const s of [1, -1]) FL.da(m.clone().multiply(mat(s * 3.4, 0, 0)), new T.CapsuleGeometry(.23, .9, 5, 12).rotateZ(Math.PI / 2), col('#c8413c'));
}

// --- partenza: una torre di macaron con la bandierina a nord, due soli macaron a sud (più alti coprirebbero la griglia), uova alla coque come semaforo
function partenza({ W, S, FO, FL, metti }) {
 const p = P[0], MC = ['#ff9fb8', '#a9e2b3', '#ffdc8f', '#cdaef3', '#ffb692'], nord = COLONNE.find(o => o.lato < 0);
 for (const o of COLONNE) for (let i = 0; i < (o === nord ? 6 : 2); i++) { const c = col(MC[(i * 2 + (o === nord ? 0 : 1)) % 5]);
   FO.tornio(mat(o.x, stoffa(o.x, o.z) + i * .56, o.z, i), [[0, 0], [.66, 0], [.74, .1], [.72, .2], [.6, .22], [.62, .33], [.72, .35], [.74, .44],
   [.6, .55], [0, .57]], 22, (x, y) => y > .21 && y < .34 ? BIANCO : c, { ao: .85, su: 1.08 }); }
 FO.cil(mat(nord.x, 3.3, nord.z), .06, .05, 2.3, 8, col('#e8c48a')); const bg = new T.PlaneGeometry(1.7, 1.05, 14, 1), bp = bg.attributes.position;
   for (let i = 0; i < bp.count; i++) { const x = bp.getX(i) + .85; bp.setXYZ(i, x, bp.getY(i), Math.sin(x * 3.4) * .13 * x); }
   bg.computeVertexNormals(); const tb = Arte.arrivo(); tb.wrapS = tb.wrapT = T.RepeatWrapping; tb.repeat.set(1.5, .25);
   const bandiera = metti(bg, new T.MeshStandardMaterial({ map: tb, roughness: .85, side: T.DoubleSide }));
   bandiera.position.set(nord.x + .05, 5.05, nord.z);
 const tr = metti(new T.PlaneGeometry(1.5, p.w * 2 - .1).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({
   map: Arte.arrivo(), roughness: .8, polygonOffset: true, polygonOffsetFactor: -2 }), { ombra: false }); tr.position.set(p.x, .04, p.z);
   tr.rotation.y = -p.a;
 W.semafori = UOVA.map(u => { const m = su(u), y = stoffa(u.x, u.z); FL.tornio(m, [[0, 0], [.34, 0], [.12, .16], [.12, .36], [.42, .6], [.46, .78],
   [.36, .78], [0, .5]], 18, BLU); FL.da(m, new T.SphereGeometry(.41, 18, 10, 0, TAU, Math.PI * .28, Math.PI * .72).scale(1, 1.15, 1).translate(0,
   .86, 0), BIANCO); const o = new T.Mesh(new T.SphereGeometry(.31, 18, 12).scale(1, .7, 1), new T.MeshBasicMaterial({ color: '#ffae2a' }));
   o.position.set(u.x, y + 1.2, u.z); S.add(o); return o; });
}

// --- lo sfondo alto, tutto a nord della corsia
function sfondo({ W, S, FO, FL, metti }) {
 const miele = su(MIELE, 0, MIELE.r / 1.77), scat = su(SCATOLA), bott = su(BOTTIGLIA, 0, .95), cart = su(CARTONE), panc = su(FRITTELLE, 0,
   FRITTELLE.r / 3.3), caff = su(CAFFETTIERA, 0, CAFFETTIERA.r / 1.95), bicc = su(BICCHIERE, 0, BICCHIERE.r / 1.38), dolce = su(DOLCETTO, 0,
   DOLCETTO.r / 1.55);
 const vetro = new T.MeshPhysicalMaterial({ color: '#eaf6ff', transparent: true, opacity: .2, roughness: .04, clearcoat: 1, envMap: S.environment,
   envMapIntensity: 1.5, depthWrite: false }), lat = (m, prof, mt, o) => {
   const q = metti(new T.LatheGeometry(prof.map(k => new T.Vector2(...k)), 34), mt, o); q.applyMatrix4(m); return q; };
 FL.cil(miele, 1.62, 1.62, 2.5, 30, col('#f0920c'), { ao: .55, su: 1.35 }); FO.cil(miele, 1.77, 1.77, .95, 34, col('#fff4dc'), {
   y0: .75, tappo: false }); FO.cil(miele, 1.785, 1.785, .13, 34, col('#d98a10'), { y0: .86, tappo: false });
   FO.cil(miele, 1.785, 1.785, .13, 34, col('#d98a10'), { y0: 1.46, tappo: false });
   lat(miele, [[1.7, 0], [1.75, .2], [1.75, 2.9], [1.5, 3.3], [1.5, 3.6]], vetro, { ombra: false }).renderOrder = 5; for (let i = 0; i < 6;
   i++) FO.cil(miele.clone().multiply(mat(.5, 2.6 + i * .24, 0, 0, 0, -.3)), .52 - Math.abs(i - 2.5) * .06, .5 - Math.abs(i - 2.5) * .06, .15, 16,
   col('#b97a3a')); FO.cil(miele.clone().multiply(mat(.5, 3.8, 0, 0, 0, -.3)), .13, .13, 4, 10, col('#b97a3a'));
 const mt = new T.MeshStandardMaterial({ map: Arte.scatola(), roughness: .55 }), fi = new T.MeshStandardMaterial({
   color: '#1f5fb8', roughness: .55 }), sc = metti(new T.BoxGeometry(7.2, 9.9, 2.4), [fi, fi, fi, fi, mt, mt]);
   sc.applyMatrix4(scat.clone().multiply(mat(0, 4.95, 0, -.16)));
 FL.cil(bott, 1.55, 1.55, 5.2, 30, BIANCO); FL.cil(bott, 1.55, .72, 1.5, 30, BIANCO, { y0: 5.2 });
   lat(bott, [[1.68, 0], [1.7, 5.3], [.82, 7], [.8, 8.2], [.95, 8.3]], vetro, { ombra: false }).renderOrder = 5;
   FL.cil(bott, .92, .92, .4, 22, col('#d8443e'), { y0: 8.2 });
 const gira = () => { const t = Arte.succo(2.41); t.center.set(.5, .5); t.rotation = Math.PI / 2; return new T.MeshStandardMaterial({
   map: t, roughness: .4 }); }, f1 = gira(), f2 = new T.MeshStandardMaterial({
   color: '#ff9a24', roughness: .4 }), c2 = metti(new T.BoxGeometry(2.9, 7, 2.9), [f1, f1, f2, f2, f1, f1]);
   c2.applyMatrix4(cart.clone().multiply(mat(0, 3.5, 0, .5))); FO.prisma(cart.clone().multiply(mat(0, 7, 0, .5)), [[-1.45, 0], [1.45, 0], [.12, 1.5],
   [.12, 2.1], [-.12, 2.1], [-.12, 1.5]], 2.9, col('#ffb347')); FL.cil(cart.clone().multiply(mat(.35, 7.6, .75, .5, .72)), .48, .48, .4, 18,
   col('#0f7f66'));
 FL.tornio(panc, [[0, 0], [2, 0], [2.3, .16], [3.1, .5], [3.3, .62], [3.24, .7], [2.4, .36], [0, .34]], 44, BIANCO); semina(9); for (let i = 0; i < 6;
   i++) FO.da(panc.clone().multiply(mat((caso() - .5) * .3, .34 + i * .42, (caso() - .5) * .3)), new T.CylinderGeometry(2.05, 2.05, .4,
   34).translate(0, .2, 0), (x, y, z) => Math.hypot(x, z) > 2 || y < .02 ? [.96, .78, .45] : [.80, .47, .17]);
   FO.box(panc.clone().multiply(mat(.2, 2.86, .1, .5)), .9, .34, .9, col('#ffe680'));
   FL.da(panc.clone().multiply(mat(0, 2.84, 0)), new T.CylinderGeometry(1.5, 1.62, .1, 26), col('#8a3d0c'));
 FL.tornio(caff, [[0, 0], [1.85, 0], [1.95, .3], [1.5, 3.2], [1.15, 4.3], [1.2, 4.5], [0, 4.5]], 34, (x,
   y) => y > 3.55 && y < 3.95 ? BIANCO : col('#2b5db0'), { ao: .8 }); FL.tornio(caff, [[1.2, 4.5], [1, 5], [.3, 5.3], [.16, 5.5], [.3, 5.8], [0,
   5.95]], 26, col('#2b5db0')); FL.da(caff.clone().multiply(mat(1.7, 2.8, 0)), new T.TorusGeometry(1.2, .2, 10, 22,
   Math.PI * 1.1).rotateZ(-Math.PI * .55), NERO); FL.da(caff.clone().multiply(mat(-1.75, 3.1, 0, 0, 0, .85)), new T.CylinderGeometry(.22, .5, 2.2,
   14), col('#2b5db0'));
 FL.cil(bicc, 1.05, 1.2, 2.5, 26, col('#ff9d1f')); lat(bicc, [[1.12, 0], [1.38, 3.5]], vetro, { ombra: false }).renderOrder = 5;
   FO.cil(bicc.clone().multiply(mat(.5, 1, 0, 0, 0, -.28)), .1, .1, 4.2, 8, col('#ff5a78'));
 FO.cil(dolce, .95, 1.35, 1.3, 20, col('#e86a7e')); FO.da(dolce.clone().multiply(mat(0, 1.35, 0)), palla(1.55, 1.05, 1.55, 22, 14), (x, y,
   z) => Math.sin(x * 6 + z * 3) * Math.sin(z * 7) > .8 ? [.12, .1, .3] : [.82, .52, .24]);
 // fruttiera con le arance da spremere, dove si guarda quando si prende il ponte
 const fr = su(FRUTTIERA, 0, FRUTTIERA.r / 2.6), buccia = (m, r, c) => FL.da(m, palla(r, r * .96, r, 22, 14), (x,
   y) => c.map(k => k * (.78 + .3 * (y / r * .5 + .5)))); FL.tornio(fr, [[0, 0], [1.1, 0], [1.2, .2], [1, .45], [1.9, .9], [2.6, 1.9], [2.5, 1.98],
   [1.8, 1.05], [0, .7]], 40, (x, y) => y > 1.55 && y < 1.75 ? BIANCO : BLU, { ao: .8 });
 for (const [x, y, z, r, c] of [[-1.05, 1.95, .5, 1.02, ARANCIO], [1.1, 1.95, .4, 1.04, ARANCIO], [0, 1.95, -1, 1, ARANCIO], [.05, 2.95, .1, 1.04,
   ARANCIO], [-.2, 1.7, 1.55, .8, col('#8fce4a')], [1.65, 2, -.95, .72, col('#ffd23f')]]) buccia(fr.clone().multiply(mat(x, y, z)), r, c);
   for (const [x, y, z, a] of [[.35, 4, .1, .5], [-1, 3, .55, 2.4]]) FO.da(fr.clone().multiply(mat(x, y, z, a, 0, -.35)), palla(.42, .05, .2, 10, 6),
   col('#3fa04c'));
 // ape attorno al miele
 const a = new T.Group(), b = new Fab; b.da(null, palla(.34, .26, .26, 14, 10), x => Math.sin(x * 19) > .1 ? [.09, .06, .05] : [1, .76, .12]);
   const c = new T.Mesh(b.geo(), W.mat.opaco); c.castShadow = true; a.add(c); W.ali = [1, -1].map(s => {
   const w = new T.Mesh(new T.CircleGeometry(.3, 12).scale(1, .55, 1), new T.MeshBasicMaterial({
   color: '#ffffff', transparent: true, opacity: .6, side: T.DoubleSide, depthWrite: false })); w.position.set(-.02, .24, s * .18); a.add(w);
   return w; }); S.add(a); W.ape = a;
}

const PM = new T.Matrix4(), PQ = new T.Quaternion(), PE = new T.Euler(), PV = new T.Vector3(), PS = new T.Vector3(), VIA = 6;
const posaPezzo = (o, x = 0, y = 0, z = 0, a = 0, k = 1) => { PM.compose(PV.set(o.x + x, o.y + y, o.z + z), PQ.setFromEuler(PE.set(o.rx + a,
  o.ry + a * .6, o.rz + a * .8, 'YXZ')), PS.setScalar(Math.max(1e-4, o.s * k))); o.m.setMatrixAt(o.i, PM); o.m.instanceMatrix.needsUpdate = true; };
// Chi striscia fa saltellare un pezzo; chi scavalca lo fa volare via. Dopo sei secondi, gli stessi della regola di gara, il pezzo torna al suo posto.
export function cordoliVivi(W, g, dt, app) {
 for (const e of g.cordoli) {
  const o = W.sponde[e.pezzo]; if (!o) continue; W.mossi.add(o);
  if (e.struscia) { if (o.volo == null) { o.t = 0; o.f = .5; } } else {
   // schizza avanti e di lato, più svelto dell'auto: così non le resta mai sopra
   const q = g.cars[e.auto], v = Math.hypot(e.vx, e.vz) || 1, ux = e.vx / v, uz = e.vz / v, d = (o.x - q.rx) * -uz + (o.z - q.rz) * ux,
     l = (Math.abs(d) < .06 ? o.i % 2 - .5 : d) < 0 ? -1 : 1, s = 2.6 + o.i % 3 * .6, w = v * 1.15 + .8;
   Object.assign(o, { volo: 0, dx: 0, dy: .05, dz: 0, vx: ux * w - uz * l * s, vz: uz * w + ux * l * s, vy: 2 + o.i * 7 % 5 * .3, g: 0 });
     app.schizzi(o.x, o.y + .15, o.z, 3, '#e3b06a', 2.4, 2.6);
  }
 }
 for (const o of W.mossi) {
  if (o.volo != null) { // vola, rimbalza, sparisce, poi riappare al suo posto
   o.volo += dt; if (o.volo > VIA) { const k = Math.min(1, (o.volo - VIA) * 4); posaPezzo(o, 0, .3 * (1 - k), 0, 0, k); if (k >= 1) { o.volo = null;
     W.mossi.delete(o); } continue; }
   if (o.dy > 0 || o.vy > 0) { o.vy -= 17 * dt; o.dy += o.vy * dt; if (o.dy <= 0) { o.dy = 0; o.vy = o.vy < -1.6 ? -o.vy * .36 : 0; o.vx *= .55;
     o.vz *= .55; } } else { const a = Math.exp(-dt * 5); o.vx *= a; o.vz *= a; }
   o.dx += o.vx * dt; o.dz += o.vz * dt; o.g += Math.hypot(o.vx, o.vz) * dt * 3;
     posaPezzo(o, o.dx, o.dy, o.dz, o.g, Math.max(0, Math.min(1, (2.1 - o.volo) * 3))); continue; }
  o.t += dt * 2.8; if (o.t >= 1) { o.t = -1; posaPezzo(o); W.mossi.delete(o); continue; } const k = Math.sin(Math.PI * o.t) * o.f;
    posaPezzo(o, o.nx * .17 * k, .34 * k, o.nz * .17 * k, Math.sin(o.t * 13) * (1 - o.t) * o.f * .4);
 }
 const C = W.cancello; if (g.ponte && C.stato === 'chiuso') { C.stato = 'vola'; C.t = 0; for (const o of C.pezzi) {
   const q = W.pane.fine.p, dx = o.x - q.x, dz = o.z - q.z, d = Math.hypot(dx, dz) || 1, v = 2.2 + (o.i * 7 % 5) * .5; o.vx = dx / d * v;
   o.vz = dz / d * v + 1.2; o.vy = 5 + (o.i * 3 % 4) * .7; } }
 else if (!g.ponte && C.stato !== 'chiuso') { C.stato = 'chiuso'; for (const o of C.pezzi) posaPezzo(o); }
 if (C.stato === 'vola') { C.t += dt; const t = C.t; for (const o of C.pezzi) posaPezzo(o, o.vx * t, Math.max(-o.y, o.vy * t - 9 * t * t), o.vz * t,
   t * 9, Math.min(1, (1.25 - t) * 3)); if (t > 1.25) C.stato = 'aperto'; }
}
export function cordoliNuovi(W) { for (const o of W.mossi) { o.t = -1; o.volo = null; posaPezzo(o); } W.mossi.clear(); }

// --- cordoli di cibo posati sulle briciole del gioco: li sceglie `cordoli.js`, qui si costruiscono
function cordoli({ W, S }) {
 W.mossi = new Set(); const M = new T.Matrix4(), materiale = new T.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), {
   pezzi, cancello, orlo } = posaCordoli();
 const poggia = (tipo, lista, ombra = true) => { const m = new T.InstancedMesh(FORME[tipo](), materiale, lista.length); m.castShadow = ombra;
   m.receiveShadow = true; m.frustumCulled = false; const c = new T.Color(); lista.forEach((o, i) => { Object.assign(o, {
   m, i, s: o.s || 1, rx: o.rx || 0, ry: o.ry || 0, rz: o.rz || 0, t: -1, volo: null }); posaPezzo(o);
   m.setColorAt(i, c.set(o.c || '#ffffff').multiplyScalar(o.k || 1)); }); S.add(m); return lista; };
 W.sponde = pezzi; for (const tipo of new Set(pezzi.map(o => o.tipo))) poggia(tipo, pezzi.filter(o => o.tipo === tipo)); W.cancello = {
   pezzi: poggia('crostino', cancello), stato: 'chiuso', t: 0 };
 // le briciole vere del gioco, sparse attorno ai cordoli, più qualcuna a caso
 const BR = ['#d79a4e', '#f0c98a', '#b9702c'], b = [], g = [], Y = Arte.TOVAGLIA, gira = () => caso() * 6.3; semina(61); orlo.forEach((q, i) => {
   if (i % 3) return; const x = q.x + (caso() - .5) * .7, z = q.z + (caso() - .5) * .7; b.push({
   x, z, y: stoffa(x, z) + .05, rx: caso() * 3, ry: gira(), s: .5 + caso() * .8, c: BR[caso() * 3 | 0] }); });
 for (let i = 0; i < 240; i++) { const x = Y.x0 + 1 + caso() * (Y.x1 - Y.x0 - 2), z = Y.z0 + 1 + caso() * (Y.z1 - Y.z0 - 2); b.push({
   x, z, y: stoffa(x, z) + .05, rx: caso() * 3, ry: gira(), s: .5 + caso(), c: BR[caso() * 3 | 0] }); } poggia('briciola', b, false);
 const k = SCODELLA.r / 3.5; for (let i = 0; i < 40; i++) { const a = caso() * TAU, r = Math.sqrt(caso()) * 2.7 * k; g.push({
   x: SCODELLA.x + Math.cos(a) * r, z: SCODELLA.z + Math.sin(a) * r, y: 2.47 * k, rx: caso() * .5, ry: gira(), c: TINTE[i % 4], s: .95 }); }
   poggia('anello', g);
 // cose che si spostano, riposizionate a ogni quadro
 W.mobili = { mirtillo: 7, mandorla: 38 }; for (const t in W.mobili) { const m = new T.InstancedMesh(FORME[t](), materiale, W.mobili[t]);
   m.castShadow = m.receiveShadow = true; m.frustumCulled = false; for (let i = 0; i < m.count; i++) { m.setMatrixAt(i, M.makeScale(0, 0, 0));
   m.setColorAt(i, new T.Color('#fff')); } S.add(m); W.mobili[t] = m; }
}
