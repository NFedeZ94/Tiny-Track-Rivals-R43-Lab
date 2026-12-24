// La scrivania sulla mappa S3.1: il piano di legno, i due ripiani separati con righelli e passerella, le rampe di gomma, il lago d'inchiostro, tastiera,
// mouse con il suo cavo, cancelleria, e la stanza sotto.
import * as T from 'three';
import { Fab, col, mat, semina } from '../motore/fab.js'; import { lerp, smooth, clamp } from '../motore/base.js';
import { cordoli } from '../motore/cordoli.js'; import { TAU, palla, tubo, tondo, solido, mattone, rientra } from '../motore/forme.js';
import * as Arte from './arte.js'; import * as Mosse from './mosse.js'; import { posaCordoli } from './cordoli.js';
import { CROMO, OTTONE, GRAFITE, ROSA, bianco, su, righello, matita, gomma, temperino, puntina, carta } from './pezzi.js';
import { PIANO, RIPIANI, SUOLO, BORDO, PASSERELLA, RIGHELLI, altoAsse, PONTE, RIGA, LAGO, rivaLago, CALAMAIO, COPERCHIO, PUNTINA_A, CARTOLERIA, FOGLI,
  QUADERNO, BLOCCHETTI, SQUADRE, DISEGNO, TAPPETO, TASTIERA, MOUSE, COMPASSO, SPINA, MOLLE, CAVO, ANELLO, LIBRI, PIANTA, SVEGLIA, LAMPADA, TAZZA, CASSA,
  MONITOR, PARTENZA, fuoriDa } from './pista.js';
const LEGNO = col('#a8703d'), SCURO = col('#5b3520'), NERO = col('#1c1c26'), CARTA = col('#fffaf0'), qui = (o, y = 0) => mat(o.x, y, o.z, -(o.a || 0));

// --- pezzi del bordo. Bassi: il più alto non arriva a un terzo di un'auto
const graffetta = () => { const f = new Fab, h = .055, P = [[.2, .03], [-.3, .03], [-.42, -.05], [-.3, -.13], [.32, -.13], [.47, .01], [.32, .16], [-.36, .16],
  [-.52, .02], [-.4, -.2], [-.05, -.21]].map(([x, z], i) => [x, h + (i > 7 ? .05 : i < 2 ? .02 : 0), z]); f.da(null, tubo(P, h, 34, 5), [1, 1, 1], {
    ao: .72, su: 1.12 });
  return f.geo(); };
const truciolo = tinta => { const f = new Fab, n = 40, L = [col('#c98f52'), col('#f2cf98'), col('#ffe3b4'), tinta], R = [.05, .2, .29, .37], H = [.2,
  .11, .05, .02], P = (i, k) => { const a = i / n * TAU * 1.22, r = R[k] * (k > 1 ? 1 + .05 *
  Math.abs(Math.sin(a * 9)) : 1); return [Math.cos(a) * r, .012 + H[k] + a * .014, Math.sin(a) * r]; }; for (let i = 0; i < n; i++) for (let k = 0;
    k < 3; k++) { const s = Math.sin(i / n * TAU * 1.22 * 9) > 0 ? .9 : 1.05, a = L[k].map(v => v * s),
  b = L[k + 1].map(v => v * s), A = P(i, k), B = P(i + 1, k), C = P(i + 1, k + 1), D = P(i, k + 1), e = k === 2 ? tinta : b; f.tri(A, B, C, a, a, e);
    f.tri(A, C, D, a, e, e); } return f.geo(); };
const FORME = {
 graffetta,
 puntina: () => { const f = new Fab; f.tornio(null, [[0, 0], [.05, .02], [.05, .07], [.17, .09], [.18, .12], [.1, .16], [.09, .25], [.15, .28], [.155,
   .31], [.12, .33],
   [0, .335]], 14, (x, y) => y < .08 ? [.8, .84, .9] : [1, 1, 1], { ao: .8, su: 1.1 }); return f.geo(); },
 molletta: () => { const f = new Fab; f.prisma(mat(0, 0, 0, Math.PI / 2), [[-.17, 0], [.17, 0], [.05, .24], [-.05, .24]], .5, [1, 1, 1], { ao: .7 });
   for (const s of [1, -1]) f.da(mat(0, .03, s * .16), tubo([[-.12, .01, 0], [-.13, .02, s * .2], [-.07, .03, s * .36], [.07, .03, s * .36], [.13, .02, s * .2],
   [.12, .01, 0]], .022, 16, 5), [1.9, 2, 2.1]); return f.geo(); },
 gommina: () => { const f = new Fab; f.da(mat(-.09, 0, 0), mattone(.3, .3, .19, .07, .04, 2), [1, 1, 1], { ao: .75 });
   f.da(mat(.13, 0, 0), mattone(.2, .29, .185, .06,
   .04, 2), [1.25, 1.25, 1.25], { ao: .8 }); return f.geo(); },
 // trucioli di matita: ventagli arricciati di legno chiaro, con l'orlo dentellato del colore della matita
 trucioloRosso: () => truciolo(col('#e0353a')), trucioloBlu: () => truciolo(col('#2f6fe0')),
};

export function costruisci(W) {
 W.mat.cromo.envMapIntensity = 1.1; W.mat.cromo.roughness = .22; W.sera = []; W.legno = Arte.legno();
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti }; semina(61); piani(c); sotto(c); stanza(c); passaggi(c); rampe(c);
   lago(c); stesi(c); compasso(c); mouse(c); mollette(c); tastiera(c); cancelleria(c); nord(c); Mosse.prepara(W);
 cordoli(W, posaCordoli().pezzi, FORME, new T.MeshStandardMaterial({ vertexColors: true, roughness: .3, side: T.DoubleSide }), '#ffe9c4');
}

// --- i piani di legno: la scrivania e il legno dei due ripiani. Sopra, un velo con la strada più chiara, le ombre delle cose e le macchie. Il bordo è
// tondo, più chiaro, e sotto c'è il vuoto. `alto` = spessore, `R` = quanto è tondo lo spigolo.
function piano({ p, n, uv, c, ix }, L0, alto, R) {
 const o0 = p.length / 3, cima = new T.ShapeGeometry(new T.Shape(rientra(L0, R).map(([x, z]) => new T.Vector2(x, -z)))).rotateX(-Math.PI / 2),
   q = cima.attributes.position, k = cima.index.array; let lungo = 0;
 for (let i = 0; i < q.count; i++) { p.push(q.getX(i), 0, q.getZ(i)); n.push(0, 1, 0); uv.push(q.getX(i) / 14, -q.getZ(i) / 14); c.push(1, 1, 1); }
 for (const i of k) ix.push(o0 + i);
 // la faccia di sotto non si vede mai: serve all'ombra, altrimenti il sole passerebbe attraverso il piano e illuminerebbe il pavimento
 const o1 = p.length / 3; for (let i = 0; i < q.count; i++) { p.push(q.getX(i), -alto, q.getZ(i)); n.push(0, -1, 0); uv.push(0, 0); c.push(.05, .05, .05); }
 for (let i = 0; i < k.length; i += 3) ix.push(o1 + k[i], o1 + k[i + 2], o1 + k[i + 1]);
 // profilo del bordo: [rientro, quota, chiaro, inclinazione]
 const Q = [0, 1, 2, 3, 4].map(k => { const a = k / 4 * Math.PI / 2; return [R - R * Math.sin(a), R * Math.cos(a) - R, 1.3 - .16 * k, a]; }).concat([
   [0, -alto * .4, .62, 1.57], [0, -alto + .1, .42, 1.57], [.12, -alto, .2, 2.4], [alto, -alto, .06, 3.1]]), L = Q.map(([d]) => rientra(L0, d));
 L0.forEach((a, i) => { const j = (i + 1) % L0.length, b = L0[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), fx = (b[1] - a[1]) / l, fz = -(b[0] - a[0]) / l,
   o = p.length / 3; Q.forEach(([, y, k, t], s) => { for (const [e, u] of [[L[s][i], lungo], [L[s][j], lungo + l]]) { p.push(e[0], y, e[1]);
     n.push(fx * Math.sin(t), Math.cos(t), fz * Math.sin(t)); uv.push(u / 14, s * .012 + .3); c.push(k, k, k); } });
   for (let s = 0; s < Q.length - 1; s++) { const v = o + s * 2; ix.push(v, v + 1, v + 3, v, v + 3, v + 2); } lungo += l; });
}
const TELAIO = .36; // il telaio smaltato attorno al legno dei ripiani
function piani({ W, metti }) {
 const M = { p: [], n: [], uv: [], c: [], ix: [] }; piano(M, PIANO, 1.25, .14); for (const o of RIPIANI) piano(M, rientra(o.bordo, TELAIO), .3, .05);
 const g = new T.BufferGeometry(); for (const [k, a, d] of [['position', M.p, 3], ['normal', M.n, 3], ['uv', M.uv, 2], ['color', M.c, 3]]) g.setAttribute(k,
   new T.Float32BufferAttribute(a, d)); g.setIndex(M.ix);
 const m = new T.MeshStandardMaterial({ map: W.legno, vertexColors: true, roughness: .58, envMapIntensity: .8 }), K = Arte.VELO, un = {
   velo: { value: Arte.velo() }, vk: { value: new T.Vector4(K.x0, K.z0, 1 / (K.x1 - K.x0), 1 / (K.z1 - K.z0)) } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=position;'); s.fragmentShader = 'varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;\n' + s.fragmentShader.replace(
   '#include <color_fragment>', `#include <color_fragment>
  if(vP.y>-.2){vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));
  diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}`); };
 metti(g, m);
}
// Fasce fra un contorno e il successivo, dall'alto verso il basso: [contorno, quota, colore].
const fasce = (F, L) => { for (let k = 1; k < L.length; k++) { const [A, ya, ca] = L[k - 1], [B, yb, cb] = L[k]; A.forEach((a, i) => {
  const j = (i + 1) % A.length;
  F.quad([B[j][0], yb, B[j][1]], [B[i][0], yb, B[i][1]], [a[0], ya, a[1]], [A[j][0], ya, A[j][1]], cb, ca); }); } };

// --- sotto i piani: fascia rientrata, gambe e cassettiera della scrivania; telaio smaltato, cassetto e gambe di metallo dei ripiani
function sotto({ FO, FL, FC }) {
 const F = rientra(PIANO, 1.3), sc = SCURO.map(v => v * .7); fasce(FO, [[F, -1.25, sc], [F, -3, SCURO.map(v => v * .35)]]);
 for (const [x, z] of [[21, -7.4], [21, 55.4], [60, 55.4], [94.3, -7.4], [94.3, 55.4]]) FO.box(mat(x, SUOLO, z), 1.5, -SUOLO - 1.25, 1.5, SCURO, {
   ao: .35, su: .8 });
 const cassetto = (m, l, a, k) => { FO.da(su(m, 0, -.02, 0, 0, Math.PI / 2), mattone(l, a, .42, .2, .08), LEGNO.map(v => v * k), { ao: .8 });
   FC.da(su(m, 0, .2, .62), new T.CylinderGeometry(.1, .1, 2.6, 10).rotateZ(Math.PI / 2), OTTONE); for (const s of [-1, 1]) FC.da(su(m, s * 1.1, .2, .45),
   new T.CylinderGeometry(.08, .08, .4, 8).rotateX(Math.PI / 2), OTTONE); };
 FO.box(mat(86, SUOLO + .4, 42), 11.6, -SUOLO - 1.65, 28, SCURO, { ao: .35, su: .9 });
   for (let k = 0; k < 3; k++) cassetto(mat(86, -4.7 - k * 3.75, 56.02), 10.9, 3.4, .92 - k * .16);
 const V = col('#2ba8a2'), C = V.map(v => v * 1.35), B = V.map(v => v * .42);
 for (const o of RIPIANI) {
  fasce(FL, [[rientra(o.bordo, TELAIO), -.03, B], [rientra(o.bordo, TELAIO - .04), 0, C], [rientra(o.bordo, .12), 0, C], [rientra(o.bordo, .03), -.04, C],
    [o.bordo, -.13, V], [o.bordo, -.62, V.map(v => v * .62)], [rientra(o.bordo, .3), -.74, B]]);
  FO.da(mat(o.x, -3.3, o.z), mattone(o.l - 1.5, o.w - 1.5, 2.75, .3, .06), LEGNO, { ao: .3, su: .62 });
    cassetto(mat(o.x, -2, o.z + o.w / 2 - .74), o.l - 2.3, 2,
    1.02);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { const m = mat(o.x + a * (o.l / 2 - .85), SUOLO, o.z + b * (o.w / 2 - .85), 0, b * .045, -a * .045);
    FL.cil(m, .3, .42, -SUOLO - .7, 14, V, { ao: .3, su: .8 }); FO.cil(m, .5, .46, .5, 14, NERO); FC.cil(m, .47, .47, .2, 14, OTTONE, { y0: -SUOLO - 1.6 }); }
 }
}

// --- la stanza, tredici unità più sotto: doghe, un tappeto tondo, un gatto che dorme, il cestino della carta
function stanza({ W, S, FO, FL, FC, metti }) {
 const d = Arte.doghe(); d.repeat.set(16, 13); const p = metti(new T.PlaneGeometry(330, 260).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({
   map: d, roughness: .8 }),
   { ombra: false }); p.position.set(48, SUOLO, 20); W.pavimento = p.material;
 const t = metti(new T.CylinderGeometry(12.5, 12.7, .3, 60).translate(0, .15, 0), [new T.MeshStandardMaterial({
   color: '#8d3f2a', roughness: 1 }), new T.MeshStandardMaterial({
   map: Arte.tappeto(), roughness: 1 }), new T.MeshStandardMaterial({ color: '#8d3f2a' })], { ombra: false }); t.position.set(18.5, SUOLO, 15.5);
     t.rotation.y = .5;
 // gatto acciambellato: schiena tigrata, testa appoggiata sulle zampe, la coda che gira davanti. Respira.
 const f = new Fab, A = col('#ee9a48'), B = col('#b55c24'), P = col('#fff0da'), schiena = palla(3.1, 1.75, 2.6, 34, 18),
   sp = schiena.attributes.position; for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), z = sp.getZ(i),
   k = .34 * Math.exp(-((x - .5) ** 2 + (z - .7) ** 2) * 1.3); sp.setY(i, Math.max(-.9, sp.getY(i)) * (1 - k)); } schiena.computeVertexNormals();
 f.da(mat(0, .95, 0), schiena, (x, y, z) => { const a = Math.atan2(z - .5, x - .3), r = Math.hypot(x, z * 1.15);
   return y > -.2 && r > .9 && Math.sin(a * 11 + r * .8) > .42 ? B : A; }, { ao: .6, su: 1.05 });
 const T0 = mat(1.5, 1.42, 1.75, -.55); for (const x of [-.55, .5]) f.da(su(T0, x, -1.1, .85, -.1), palla(.42, .3, .75, 12, 8), P);
   f.da(T0, palla(1.12, .95, 1, 18, 12), (x, y, z) => z > .45 && y < .1 ? P : y > .5 && Math.abs(Math.sin(x * 6)) > .75 ? B : A, { ao: .75 });
 for (const s of [-1, 1]) { f.da(su(T0, s * .66, .82, -.1, s * .3, -.15, -s * .3), new T.ConeGeometry(.42, .72, 4), A);
   f.da(su(T0, s * .66, .8, .06, s * .3, -.15, -s * .3),
   new T.ConeGeometry(.25, .5, 4), ROSA); f.da(su(T0, s * .42, .06, .92, s * .35), new T.TorusGeometry(.17, .035, 5, 10, Math.PI).rotateZ(Math.PI), NERO); }
 f.da(su(T0, 0, -.12, 1.02), palla(.12, .09, .08, 8, 6), ROSA); f.da(null, tubo([[-2.9, .6, -.3], [-3.2, .55, 1], [-2.6, .5, 2.3], [-1.2, .5, 3], [.3,
   .5, 3.25]], .44, 24,
   9), (x) => Math.sin(x * 5.2) > .4 ? B : x > -.1 ? P : A, { ao: .75 }); f.da(mat(.3, .5, 3.25), palla(.5, .44, .44, 10, 8), P);
 const g = W.gatto = new T.Mesh(f.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 })); g.position.set(18.6, SUOLO + .3, 13.4);
   g.rotation.y = .5;
 g.scale.setScalar(1.15); g.castShadow = g.receiveShadow = true; S.add(g);
 // cestino di rete e palle di carta che lo hanno mancato
 const C = mat(17.5, SUOLO, 37.5); FC.da(C, new T.CylinderGeometry(2.6, 2, 4.8, 26, 5, true).translate(0, 2.4, 0), GRAFITE);
   FC.da(su(C, 0, 4.8, 0), new T.TorusGeometry(2.6, .13,
   8, 30).rotateX(Math.PI / 2), CROMO); for (const [x, y, z, s] of [[17.4, SUOLO + 4.4, 37.5, 1.3], [12.6, SUOLO + .7, 41, .8],
   [6.2, SUOLO + .7, 25.5, .75], [2.4, SUOLO + .7, 31, .8]]) carta(FO, mat(x, y, z, x, z), s);
}

// --- i passaggi sul vuoto: due righelli di legno chiaro con le piastre avvitate ai capi, e un'asse
function passaggi({ W, metti, FC, FO }) {
 ['#37dbca', '#ff7160'].forEach((filo, i) => { const r = RIGHELLI[i], m = metti(righello(r.l, r.w, .17, u => altoAsse(r, u)), new T.MeshStandardMaterial({
   map: Arte.scala(10, ['#ffd84f', '#45290f', '#ffbe32'], 1024, 330, { capi: filo }), roughness: .5 })); m.position.set(r.x, 0, r.z); });
 const a = PASSERELLA, t = W.legno.clone(); t.repeat.set(a.w / 14, a.l / 14); t.offset.set(.1, .005); t.needsUpdate = true;
 const m = metti(righello(a.w, a.l, .46, u => altoAsse(a, u), 32), new T.MeshStandardMaterial({ map: t, color: new T.Color(1.42, 1.3, 1.12), roughness: .5 }));
   m.position.set(a.x, 0, a.z); m.rotation.y = -Math.PI / 2;
 // staffe d'acciaio dove poggia sui ripiani, un filo più chiaro lungo i bordi
 for (const s of [-1, 1]) { const q = mat(a.x, a.h, a.z + s * (a.w / 2 - 1.5)); FC.box(q, a.l - .1, .016, 1.1, col('#6fb9c6')); FC.box(q, a.l + .05, .3, .9,
   col('#4a7f92'), { y0: -.31 }); for (const u of [-1.2, 1.2]) for (const v of [-.3, .3]) FC.cil(su(q, u, .012, v), .13, .12, .02, 12, OTTONE);
   FO.box(mat(a.x + s * (a.l / 2 - .16), a.h, a.z), .07, .006, a.w - 4.4, CARTA); }
}

// --- le due rampe della scorciatoia: gomme da cancellare a cuneo, rosse dove si sale e blu dove poggia il righello
function rampe({ FO, FL, FC }) {
 const { salita: s, sede: e, alto: h, largo: w } = PONTE, y = RIGA.y, R = col('#ef5f68'), B = col('#3d6bd0'), p = Math.atan(h / s);
 for (const [x, g] of [[PONTE.x0, 0], [PONTE.x1, Math.PI]]) { const m = mat(x, 0, PONTE.z, g);
  FO.prisma(m, [[0, 0], [s, 0], [s, h - .03], [s - .05, h - .012], [.02, .012]], w * 2, R, { fianco: R.map(v => v * .8), ao: .82 });
  FO.prisma(m, [[s, 0], [s + e - .06, 0], [s + e, .06], [s + e, y - .05], [s + e - .05, y], [s, y]], w * 2, B, { fianco: B.map(v => v * .8), ao: .6 });
  // tre solchi per far presa, e il bordo più chiaro
  for (let i = 0; i < 4; i++) { const d = .45 + i * .46; FO.box(su(m, d, h * d / s + .001, 0, 0, 0, p), .09, .004, w * 2 - .7, R.map(v => v * .55)); }
  for (const v of [-1, 1]) FO.box(su(m, s / 2, h / 2 + .002, v * (w - .11), 0, 0, p), s / Math.cos(p) - .16, .005, .09, col('#ffc9c4')); }
 // la puntina che ferma il righello, con l'elastico già infilato
 puntina(FL, FC, mat(PUNTINA_A.x, PUNTINA_A.y, PUNTINA_A.z), col('#ffd23f'));
}

// --- l'inchiostro: una lente blu notte con l'orlo gonfio, il rivolo che esce dal calamaio rovesciato, il tappo d'ottone
function lago({ W, FL, FC, metti }) {
 const n = 84, giri = 9, p = [], ix = [], K = LAGO; for (let k = 0; k <= giri; k++) for (let i = 0; i < n; i++) { const a = i / n * TAU,
   t = 1 - (1 - k / giri) ** 2, r = rivaLago(a) * t; p.push(K.x + Math.cos(a) * r, .012 + .07 * Math.sqrt(Math.max(0, 1 - t ** 14)), K.z + Math.sin(a) * r); }
 for (let k = 0; k < giri; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + (i + 1) % n; ix.push(a, b, a + n, b, b + n, a + n); }
 // il rivolo: esce dalla bocca del calamaio, piega e arriva nel lago. A, B, C = i tre punti della curva
 const A = fuoriDa(CALAMAIO, CALAMAIO.l / 2 - .1, 0), B = fuoriDa(CALAMAIO, CALAMAIO.l / 2 + 1.7, .1), ac = 2.05, rc = rivaLago(ac) - .55, N = 30,
   C = { x: K.x + Math.cos(ac) * rc, z: K.z + Math.sin(ac) * rc }, o = p.length / 3;
 for (let i = 0; i <= N; i++) { const t = i / N, u = 1 - t, x = A.x * u * u + 2 * B.x * u * t + C.x * t * t, z = A.z * u * u + 2 * B.z * u * t + C.z * t * t,
   dx = 2 * u * (B.x - A.x) + 2 * t * (C.x - B.x), dz = 2 * u * (B.z - A.z) + 2 * t * (C.z - B.z), D = Math.hypot(dx, dz),
   w = .4 + .22 * t * t + .06 * Math.sin(t * 13) + 1.5 * smooth((t - .62) / .38) ** 2; // si allarga dove entra nel lago
  for (const [k, h] of [[-1, .012], [-.6, .06], [0, .075], [.6, .06], [1, .012]]) p.push(x - dz / D * w * k, h, z + dx / D * w * k);
  if (i) for (let j = 0; j < 4; j++) { const v = o + (i - 1) * 5 + j; ix.push(v, v + 1, v + 5, v + 1, v + 6, v + 5); } }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
 const I = W.mInchiostro = new T.MeshPhysicalMaterial({ color: '#1a2fae', roughness: .12, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.1,
   side: T.DoubleSide, emissive: '#101c7a', emissiveIntensity: .35 }); W.onde = { value: 0 };
 I.onBeforeCompile = s => { s.uniforms.ora = W.onde; s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;');
   s.fragmentShader = 'varying vec3 vP;uniform float ora;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  {vec2 q=vP.xz;float s=sin(q.x*.8+sin(q.y*.7+ora*.25)*1.6)*cos(q.y*1.05-sin(q.x*.6-ora*.2)*1.4);
  diffuseColor.rgb*=mix(.5,1.35,smoothstep(-.8,.9,s));}`).replace(
   '#include <normal_fragment_begin>', `#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*1.7+ora*1.1+sin(q.y*1.3-ora*.6)*1.4),cos(q.y*2.1-ora*.9+sin(q.x*1.1+ora*.5)*1.6))*.05;
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`); };
 metti(g, I, { ombra: false }).renderOrder = 1;
 // il calamaio: ceramica avorio con due fasce blu e una goccia dipinta, coricato con la bocca verso il lago. L'orlo è sporco d'inchiostro.
 // `pancia(y)` = quanto è largo a ogni altezza: la stessa misura serve al vaso e alla goccia, che ci sta appoggiata sopra
 const R = CALAMAIO.r, AV = col('#f7ecd6'), BL = col('#2a4cc4'), NO = [.02, .04, .3], m = su(qui(CALAMAIO), 0, R * .99, 0, 0, .5, -Math.PI / 2);
 const pancia = y => R * (1 - .28 * Math.abs(y + .1) ** 2.4), giro = (...Y) => Y.map(y => [pancia(y), y]);
 for (const [Q, c] of [[[[0, -1.22], [.8, -1.22], [.88, -1.18], [pancia(-1.06), -1.06]], AV], [giro(-1.06, -.96, -.86), BL],
   [giro(-.86, -.7, -.5, -.3, -.1, .1, .3, .46), AV], [giro(.46, .54, .62), BL], [[...giro(.62, .7, .78), [.82, .86], [.66, .93], [.59, 1.02]], AV],
   [[[.59, 1.02], [.58, 1.08], [.7, 1.16], [.74, 1.25], [.68, 1.3], [.52, 1.28]], BL.map((v, i) => lerp(v, NO[i], .5))],
   [[[.52, 1.28], [.47, 1.1], [.48, .9], [0, .55]], NO]]) FL.tornio(m, Q, 44, c);
 const go = new T.Shape(); go.moveTo(0, .52); go.bezierCurveTo(.1, .24, .34, .08, .34, -.18); go.bezierCurveTo(.34, -.6, -.34, -.6, -.34, -.18);
   go.bezierCurveTo(-.34, .08, -.1, .24, 0, .52);
 const G = go.getPoints(14), gm = su(m, 0, -.14, 0, -Math.PI / 2 + .5), P = (k, i) => {
   const [x, y] = [G[i % G.length].x * k, (G[i % G.length].y + .12) * k - .12];
   return FL.v3(gm, [x, y, Math.sqrt(pancia(y - .14) ** 2 - x * x) + .012]); };
 for (let k = 0; k < 4; k++) for (let i = 0; i < G.length; i++) FL.quad(P((k + 1) / 4, i + 1), P((k + 1) / 4, i), P(k / 4, i), P(k / 4, i + 1), BL);
 // il tappo zigrinato: finché il righello sta di lato, gli fa da sostegno
 const t = COPERCHIO, k = mat(t.x, 0, t.z); FC.da(k, new T.CylinderGeometry(t.r, t.r, t.h - .08, 44, 1, true).translate(0, t.h / 2 - .04, 0), (x, y, z) =>
   OTTONE.map(v => v * (.72 + .42 * (Math.sin(Math.atan2(z, x) * 22) > 0)))); FC.tornio(k, [[t.r, t.h - .08], [t.r - .09, t.h], [t.r - .3, t.h], [t.r - .36,
   t.h - .05], [0, t.h - .05]], 44, OTTONE, { ao: .9 });
}

// --- cose stese: tappetino del mouse, quaderno ad anelli, schede a righe, blocchetti, squadre, il foglio a quadretti
const steso = (l, w, r) => { const g = new T.ShapeGeometry(tondo(l, w, r), 5).rotateX(-Math.PI / 2), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count;
  i++) uv.setXY(i, p.getX(i) / l + .5, .5 - p.getZ(i) / w); return g; };
function stesi({ W, FO, FC, metti }) {
 for (const [o, t, r, k, y] of [[TAPPETO, Arte.tappetino(TAPPETO.l, TAPPETO.w), .6, .92, .012], [DISEGNO, Arte.disegno(DISEGNO.l, DISEGNO.w), .05, .95, .01]]) {
   const m = metti(steso(o.l, o.w, r), new T.MeshStandardMaterial({ map: t, roughness: k }), { ombra: false }); m.position.set(o.x, y, o.z);
   m.rotation.y = -o.a; }
 // il traguardo: scacchi stampati di traverso sul legno
 const a = PARTENZA, l = .52, B = col('#fff8ea'), N = col('#262a44'); for (let i = 0; i < 3; i++) for (let j = 0; j < 10; j++) { const u = (i - 1) * l,
   v = (j - 4.5) * l, c = Math.cos(a.a), s = Math.sin(a.a), P = (x, z) => [a.x + x * c - z * s, .014, a.z + x * s + z * c], q = l / 2;
   FO.quad(P(u - q, v + q), P(u + q, v + q), P(u + q, v - q), P(u - q, v - q), (i + j) % 2 ? B : N); }
 // quaderno: copertina, risma con tre linguette, pagina disegnata, spirale
 const q = QUADERNO, m = qui(q); FO.da(su(m, .05, 0, 0), mattone(q.l + .24, q.w + .24, .09, .3, .02), col('#1f8b93'), { ao: .7 });
   FO.da(su(m, .12, .06, 0), mattone(q.l - .1, q.w - .1, q.h - .07, .12, .015), CARTA, { ao: .72, su: 1 });
   ['#e4574c', '#ffc531', '#37c9b6'].forEach((c, i) => FO.box(su(m, q.l / 2 + .2, .1, -2.6 + i * 1.25), .5, .05, 1, col(c)));
   const g = metti(steso(q.l - .14, q.w - .14, .12), new T.MeshStandardMaterial({ map: Arte.pagina(), roughness: .95 }), { ombra: false });
 g.position.set(q.x + .12 * Math.cos(q.a), q.h + .002, q.z + .12 * Math.sin(q.a)); g.rotation.y = -q.a; for (let i = 0; i < 14; i++) FC.da(su(m,
   -q.l / 2 + .16, .17, (i - 6.5) * .73), new T.TorusGeometry(.3, .045, 6, 14), CROMO);
 // le schede a righe sulla strada: rallentano un poco chi ci passa sopra, come nel gioco
 for (const o of FOGLI) { const m = qui(o); FO.da(su(m, 0, .024, 0), new T.PlaneGeometry(o.l, o.w).rotateX(-Math.PI / 2), CARTA);
   const riga = (z, c, h) => FO.da(
   su(m, 0, .028, z), new T.PlaneGeometry(o.l - .12, h).rotateX(-Math.PI / 2), c); riga(-o.w / 2 + .36, col('#f0555a'), .045); for (let z = -o.w / 2 + .62;
   z < o.w / 2 - .1; z += .25) riga(z, col('#9cc3e8'), .028); }
 // blocchetti di foglietti con un disegnino: l'ultimo è già mezzo staccato e si arriccia
 BLOCCHETTI.forEach((o, i) => { const m = qui(o), c = col(o.c), f = o.h - .03, n = 9; FO.da(m, mattone(o.l, o.w, f, .06, .01), c.map(v => v * .92), {
   ao: .55, su: 1 }); const g = new T.PlaneGeometry(o.l, o.w * .97, 1, n).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) {
   const t = p.getZ(i) / (o.w * .97) + .5; p.setY(i, f + .012 + (t > .45 ? .5 * ((t - .45) / .55) ** 2 : 0) * .55); } g.computeVertexNormals();
   metti(g.applyMatrix4(m), new T.MeshStandardMaterial({ map: Arte.appunto(i, o.c), roughness: .9, side: T.DoubleSide })); });
 // squadre trasparenti con le tacche
 for (const o of SQUADRE) { const a = o.l / 2, b = o.w / 2, e = .56, s = new T.Shape([[-a, -b], [a, -b], [-a, b]].map(q => new T.Vector2(...q)));
   s.holes.push(new T.Path([[-a + e + .1, -b + e], [-a + e + .1, b - e * 2.5], [a - e * 3.2, -b + e]].map(q => new T.Vector2(...q))));
   const z = metti(solido(s, .07, 0), new T.MeshPhysicalMaterial({ color: o.c, transparent: true, opacity: .78, roughness: .12, clearcoat: 1,
     depthWrite: false }), { ombra: false }); z.position.set(o.x, .004, o.z); z.rotation.y = -o.a; z.renderOrder = 1; const k = qui(o), I = col('#123a4a');
   for (let i = 1; i < o.l / .2 - 1; i++) FO.da(su(k, -a + i * .2, .08, b - (i % 5 ? .1 : .16)), new T.PlaneGeometry(.025, i % 5 ? .16 : .28).rotateX(
     -Math.PI / 2), I); for (let i = 1; i < o.w / .2 - 1; i++) FO.da(su(k, -a + (i % 5 ? .1 : .16), .08, b - i * .2), new T.PlaneGeometry(i % 5 ? .16 : .28,
     .025).rotateX(-Math.PI / 2), I); }
}
// Il compasso coricato sul foglio: due gambe d'acciaio con l'impugnatura rossa, una con l'ago e una con la mina.
function compasso({ FL, FC, FO }) {
 const h = mat(COMPASSO.x, 0, COMPASSO.z, -DISEGNO.a), R = col('#e2474a'); [[-1.01, 3.98, 0], [1.82, 3.29, 1]].forEach(([x, z, mina]) => {
   const l = Math.hypot(x, z),
   m = su(h, 0, .03, 0, Math.atan2(x, z)); FC.da(su(m, 0, .04, l * .5), mattone(.3, l * .92, .2, .1, .04), CROMO, { ao: .7 });
   FL.da(su(m, 0, .01, l * .36), mattone(.56, l * .56, .3, .2, .08), R, { ao: .65, su: 1.05 }); FC.cil(su(m, 0, .02, l * .7), .16, .14, .34, 16, OTTONE);
   if (mina) FO.da(su(m, 0, .14, l * .94, 0, Math.PI / 2), new T.ConeGeometry(.13, .5, 6), col('#f0c890')); else FC.da(su(m, 0, .12, l * .97, 0, Math.PI / 2),
     new T.ConeGeometry(.05, .5, 8), CROMO); });
 FL.cil(h, .56, .56, .42, 26, R, { ao: .6 }); FC.cil(h, .3, .27, .52, 20, CROMO); FC.da(su(h, 0, .2, -.92, 0, Math.PI / 2), new T.CylinderGeometry(.16, .16,
   .9, 12), GRAFITE);
}

// --- il mouse con il suo cavo, che attraversa la curva e finisce con la spina; un pezzo di nastro giallo lo tiene basso. E l'anello elastico
function mouse({ FO, FL, FC }) {
 let m = qui(MOUSE); const mz = MOUSE.w / 2, mh = MOUSE.h, mx = MOUSE.l / 2, stretto = z => 1 - .12 * smooth((-z - .2) / 2.2), alt = (x, z) => { let y = mh;
   for (let k = 0; k < 9; k++) y = mh * Math.sqrt(Math.max(0, 1 - (x / mx / stretto(z)) ** 2 - ((z - .32 * smooth(y / mh)) / mz) ** 2)); return y; };
 const g = palla(mx, mh, mz, 34, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i);
   if (y < .06) p.setY(i, y < 0 ? 0 : .06); else p.setZ(i, z + .32 * smooth(y / mh)); p.setX(i, p.getX(i) * stretto(p.getZ(i))); }
 g.computeVertexNormals(); FL.da(m, g, (x, y) => y < .3 ? col('#28c0b4') : col('#eee9f7'), { ao: .6, su: 1.02 });
 const linea = Q => FL.da(m, tubo(Q, .04, 24, 5), col('#4a4a6a')), sullaSchiena = (n, f) => linea(Array.from({ length: n + 1 }, (_, i) => {
   const [x, z] = f(i / n);
   return [x, alt(x, z) + .012, z]; }));
 sullaSchiena(8, t => [0, lerp(-mz * .8, -1.7, t)]); sullaSchiena(4, t => [0, lerp(-.5, -.05, t)]);
   sullaSchiena(12, t => { const x = lerp(-mx * .9, mx * .9, t); return [x, -.05 + x * x * .12]; });
 const zr = -1.1, pende = Math.atan2(alt(0, zr + .2) - alt(0, zr - .2), .4), ro = su(m, 0, alt(0, zr), zr, 0, -pende);
 FL.da(su(ro, 0, -.12, 0), mattone(.5, 1.25, .16, .24, .04), NERO); FL.da(su(ro, 0, -.14, 0), new T.CylinderGeometry(.36, .36, .26, 28).rotateZ(Math.PI / 2),
   (x, y, z) => Math.sin(Math.atan2(y, z) * 14) > 0 ? col('#5c6480') : col('#2a3048')); FL.da(su(ro, 0, -.14, 0), new T.CylinderGeometry(.37, .37, .07,
   28).rotateZ(Math.PI / 2), col('#37dbca'));
 // il cavo intrecciato, con i rinforzi ai due capi
 const { punti: Q, r, nastro } = CAVO, A = col('#1fb7ab'), B = col('#0f6f78'), C = col('#8ff0e2'), v = q => [q[0], r, q[1]];
 FO.da(null, tubo(Q.map(v), r, 190, 8), (x, y, z) => { const t = Math.sin((x - z) * 10) * Math.sin((x + z) * 10); return t > .5 ? C : t > -.2 ? A : B; },
   { ao: .7 });
 const capo = (i, j, l) => { const [a, b] = [Q[i], Q[j]]; FL.da(null, tubo([v(a), v([a[0] + (b[0] - a[0]) * l, a[1] + (b[1] - a[1]) * l])], r + .09,
   2, 10), NERO); };
   capo(0, 3, 1); capo(Q.length - 1, Q.length - 4, 1);
 // il nastro giallo steso sopra: fa da rampa, e lì il salto è più basso
 const k = Q.reduce((k, q, i) => Math.hypot(q[0] - nastro[0], q[1] - nastro[1]) < Math.hypot(Q[k][0] - nastro[0], Q[k][1] - nastro[1]) ? i : k, 0),
   dir = Math.atan2(Q[k + 1][1] - Q[k - 1][1], Q[k + 1][0] - Q[k - 1][0]); m = mat(nastro[0], 0, nastro[1], -dir); const G = col('#ffd23f'), alto = u => .018 +
   (r * 2 + .01) * smooth(1 - Math.abs(u) / .62), n = 12, P = (i, s) => { const u = (i / n - .5) * 1.9; return FO.v3(m, [s * .78, alto(u), u]); };
 for (let i = 0; i < n; i++) FO.quad(P(i + 1, -1), P(i + 1, 1), P(i, 1), P(i, -1), i % 4 === 1 ? G.map(v => v * .8) : G);
 // la spina: guscio d'acciaio, corpo stampato con una riga menta
 m = qui(SPINA); const { l, w, h } = SPINA; FC.da(su(m, -l * .28, .05, 0), mattone(l * .5, w * .84, h - .12, .06, .03), CROMO, { ao: .6 });
   FO.box(su(m, -l * .53, .14, 0), .02, h * .42, w * .56, [.03, .03, .05]);
     for (const s of [-1, 1]) FO.box(su(m, -l * .3, h - .075, s * w * .2), .22, .012, .18,
   [.05, .06, .1]);
 FL.da(su(m, l * .2, 0, 0), mattone(l * .5, w, h, .16, .06), col('#2a3b63'), { ao: .6, su: 1.1 }); FL.box(su(m, l * -.02, h - .008, 0), .12, .014, w - .12,
   col('#37dbca')); FL.da(su(m, l * .5, r, 0), new T.CylinderGeometry(.24, .32, .5, 14).rotateZ(-Math.PI / 2), NERO);
 // l'anello elastico steso sulla strada: due saltelli per chi ci passa sopra
 const E = col('#ee3f38'); FL.da(null, tubo(ANELLO.punti.slice(1).map(q => [q[0], ANELLO.r, q[1]]), ANELLO.r, 120, 8, true), (x, y) => y > ANELLO.r * 1.4 ?
   E.map(v => Math.min(1, v * 1.25 + .08)) : E, { ao: .7 });
}

// --- le due mollette grandi che stringono il bordo della scrivania: dorso e ganascia blu, le leve di filo d'acciaio sul vuoto
function mollette({ FL, FC }) {
 const B = col('#2f63dd'); for (const o of MOLLE) { const m = mat(BORDO, 0, o.z), w = 2.7, a = [[-.55, .62], [-.4, .7], [1.95, .2], [1.95, .06],
   [-.42, .52], [-.42,
   -1.75], [1.9, -1.42], [1.9, -1.55], [-.4, -1.95], [-.55, -1.87]]; FL.prisma(m, a, w, B, { fianco: B.map(v => v * .7), ao: .7 });
  for (const s of [-1, 1]) FL.da(su(m, 1.95, .14, s * .95), new T.CylinderGeometry(.13, .13, .8, 12).rotateX(Math.PI / 2), B.map(v => v * 1.3));
  FL.box(su(m, .75, .47, 0, 0, 0, -.21), .16, .02, w - .5, B.map(v => v * 1.6));
    FC.da(m, tubo([[1.95, .14, 1.2], [1.4, .42, 1.18], [-1.2, 1.12, .92], [-2.6, 1.4,
   .72], [-2.95, 1.46, .3], [-2.95, 1.46, -.3], [-2.6, 1.4, -.72], [-1.2, 1.12, -.92], [1.4, .42, -1.18], [1.95, .14, -1.2]], .085, 60, 7), CROMO); }
}

// --- la tastiera, senza lettere: sessantotto tasti, tre dei quali fanno da semaforo. La sera si accende da sotto
const RIGHE_TASTI = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1], [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 1], [1.75, 1, 1, 1, 1, 1, 1, 1, 1,
  1, 1, 1, 2.25, 1],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1, 1], [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1, 1]];
function tastiera({ W, S, FO, FL, metti }) {
 const o = TASTIERA, m = qui(o), u = (o.l - .5) / 16, v = (o.w - .5) / 5, C = [col('#f6eddc'), col('#e8623f'), col('#2f3f6e'), col('#f3b43f')];
   FL.da(m, mattone(o.l, o.w, .34, .4, .08),
   col('#39415f'), { ao: .5, su: 1.1 });
 // tasto: tronco di piramide con la cima scavata
 const tasto = (F, m, l, w, h, c) => { const a = l / 2 - .055, b = w / 2 - .055, A = a - .13, B = b - .15, z = -.03, y = h, q = c.map(v => v * .52),
   t = c.map(v => v * 1.06), d = c.map(v => v *
   .93), P = (x, y, z) => F.v3(m, [x, y, z]), S0 = [[-a, 0, b], [a, 0, b], [a, 0, -b], [-a, 0, -b]].map(q => P(...q)), S1 = [[-A, y, B + z], [A, y,
     B + z], [A, y, -B + z], [-A, y, -B +
   z]].map(q => P(...q)), k = .09, S2 = [[-A + k, y - .035, B + z - k], [A - k, y - .035, B + z - k], [A - k, y - .035, -B + z + k], [-A + k,
     y - .035, -B + z + k]].map(q => P(...q));
   for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; F.quad(S0[i], S0[j], S1[j], S1[i], q, c); F.quad(S1[i], S1[j], S2[j], S2[i], t, d); }
     F.quad(...S2, d); };
 W.semafori = []; RIGHE_TASTI.forEach((R, r) => { let x = -8 * u; R.forEach((k, i) => {
   const l = k * u, z = (r - 2) * v, h = .44 - r * .025, q = su(m, x + l / 2, .33, z, 0, (r - 2) * .02);
   x += l; const modo = k > 1 && k < 6 || i === R.length - 1 ? r === 1 || r === 2 ? 1 : 2 : k > 6 ? 3 : r === 0 && i === 0 ? 1 : 0;
   if (r === 0 && i >= 9 && i <= 11) { const f = new Fab; tasto(f, q, l, v, h, [1, 1, 1]); const n = new T.Mesh(f.geo(), new T.MeshStandardMaterial({
     vertexColors: true, roughness: .4,
     color: C[0].length ? new T.Color(...C[0]) : '#fff', emissive: '#000000' })); n.castShadow = n.receiveShadow = true; S.add(n); W.semafori.push(n); return; }
   tasto(FO, q, l, v, h, C[modo]);
   if (r === 3 && i === 12 || r === 4 && i >= 7) { const g = r === 3 ? 0 : (i - 8) * -Math.PI / 2 + Math.PI;
     FO.da(su(q, 0, h - .03, -.03, r === 3 ? 0 : [Math.PI / 2, Math.PI, -Math.PI /
     2][i - 7]), new T.ShapeGeometry(new T.Shape([[-.2, -.1], [.2, -.1], [0, .2]].map(p => new T.Vector2(...p)))).rotateX(-Math.PI / 2),
       col('#fff4dc')); } }); });
 // la luce sotto i tasti: una fascia di colore che la sera passa fra uno e l'altro
 const l = W.sottoTasti = new T.MeshBasicMaterial({ map: Arte.arcobaleno(), transparent: true, opacity: 0, blending: T.AdditiveBlending,
   depthWrite: false }), p = new T.Mesh(new T.PlaneGeometry(o.l -
   .3, o.w - .3).rotateX(-Math.PI / 2), l); p.position.set(o.x, .37, o.z); S.add(p);
     const g = new T.Mesh(new T.PlaneGeometry(o.l + 5, o.w + 4.4).rotateX(-Math.PI / 2), W.sottoAlone = W.alone(
   '#7a6bff', 0, W.sfTondo)); g.position.set(o.x, .03, o.z); g.renderOrder = 2; S.add(g);
}

// --- la cancelleria del gioco: gomme, matite, evidenziatori e temperini, al loro posto e grandi come sono
function cancelleria({ FO, FL, FC }) {
 const F3 = [[col('#2f66d0'), CARTA, col('#ffd23f')], [col('#1d8f6a'), CARTA, col('#ffd23f')], [col('#c9365a'), CARTA, col('#2b2f55')]]; let n = 0;
 for (const o of CARTOLERIA) { const m = qui(o), { l, w } = o;
  if (o.tipo === 'pencil') matita(FL, su(m, 0, w * .433, 0), l, w / 2, col(l > 6 ? '#f7b62b' : '#e2413b'));
  else if (o.tipo === 'eraser') { gomma(FO, m, l, w, w * .6, n === 1 ? col('#fff8f0') : n ? col('#ffb4bd') : col('#fff8f0'), F3[n % 3]); n++; }
  else if (o.tipo === 'highlighter') { const c = col('#d8f23c'), h = w * .72;
    FL.da(su(m, -l * .13, 0, 0), mattone(l * .74, w * .94, h, .5, .22, 5), c, { ao: .62, su: 1.05 }); FL.da(su(m, l * .355, 0, 0),
    mattone(l * .29, w, h + .06, .4, .2, 5), col('#2c3350'), { ao: .6, su: 1.1 });
      FL.da(su(m, l * .3, h + .05, 0), mattone(l * .26, w * .2, .12, .06, .04, 2), col('#4a5378')); FL.da(su(m, -l * .17,
    h - .015, 0), mattone(l * .4, w * .52, .03, .2, 0, 4), CARTA); for (let i = 0; i < 3;
      i++) FL.da(su(m, -l * .17, h + .016, (i - 1) * w * .15), mattone(l * (.32 - i * .06), w * .07, .012, .03, 0, 2), c); }
  else temperino(FC, FO, m, l, w); }
}

// --- le cose alte, fuori dalla mappa: libri, pianta, sveglia, lampada, monitor, cassa, tazza. Si vedono nella panoramica al via e all'arrivo
function nord({ W, S, FO, FL, FC, metti }) {
 // tre libri e sopra una barchetta di carta
 let m = qui(LIBRI), y = 0; const V = new T.Vector3(); [[8.4, 6.2, 1.1, '#24406e', 0], [7.7, 5.6, .9, '#c93f38', .09], [6.9, 5, 1, '#e6a92f',
   -.12]].forEach(([l, w, h, c, a]) => { const q = su(m, 0, y, 0, a), C = col(c);
   FO.da(q, mattone(l, w, .14, .12, .03), C); FO.da(su(q, 0, h - .14, 0), mattone(l, w, .14, .12, .03), C, { ao: .9 });
     FO.box(su(q, .1, .12, -.06), l - .34, h - .24, w - .3, col('#f8ecd2'), { ao: .8, su: 1 }); FO.da(su(q, -l / 2 + .1,
   h / 2, 0), new T.CylinderGeometry(h / 2, h / 2, w, 12, 1, false, Math.PI, Math.PI).rotateX(Math.PI / 2).scale(.5, 1, 1), C, { ao: .6 });
     for (const z of [-1, 1]) FC.box(su(q, .1, h - .002, z * (w / 2 - .5)), l - .9, .012, .07,
   OTTONE); y += h; });
 const B = su(m, .4, y, .3, .5), K = (x, y, z) => FO.v3(B, [x, y, z]), cb = col('#f4fbff'), cs = col('#a9d4f2'); for (const s of [1, -1]) {
   const q = (a, b, c, k) => s > 0 ? FO.tri(a, b, c, k) : FO.tri(a, c, b, k); q(K(-1.1, .05, 0),
   K(1.1, .05, 0), K(1.9, .95, s * .1), cb); q(K(-1.1, .05, 0), K(1.9, .95, s * .1), K(0, .78, s * .62), cs);
     q(K(-1.1, .05, 0), K(0, .78, s * .62), K(-1.9, .95, s * .1), cb); q(K(-.72, .72, s * .28), K(.72, .72, s * .28), K(0, 1.9, 0), cs); }
 // agave in un vaso di coccio
 m = mat(PIANTA.x, 0, PIANTA.z); FO.tornio(m, [[0, 0], [1.42, 0], [1.5, .12], [1.42, .2], [.98, .2], [1.18, 1.45], [1.36, 1.47], [1.4, 2], [1.24,
   2.02], [1.18, 1.72], [0, 1.72]], 30, (x, y, z) => y > 1.68 && Math.hypot(x, z) < 1.2 ? col(
   '#4b2f22') : col('#d9744a'), { ao: .7 }); [[9, .3, 1.5, .55], [7, .72, 1.3, .5], [5, 1.12, 1.05, .42]].forEach(([n, e, l, w], k) => {
     for (let i = 0; i < n; i++) { const g = palla(l * .5, .1, w * .5, 10, 8), p = g.attributes.position;
   for (let j = 0; j < p.count; j++) { const t = p.getX(j) / l + .5; p.setY(j, p.getY(j) * (1 - t * .6) + t * t * .3);
     p.setZ(j, p.getZ(j) * (1.25 - t)); } g.computeVertexNormals(); g.translate(l * .5, 0, 0); FO.da(su(m, 0, 1.75 + k * .16, 0,
   i / n * TAU + k * .4, 0, e), g, (x, y, z) => { const t = x / l, c = t > .9 ? col('#e06a5a') : Math.abs(z) > w * .5 * (1.1 - t) * .8 ? col(
     '#a8d98c') : col('#4fae6d'); return c.map(v => v * (.7 + .4 * t)); }); } });
 // sveglia a due campane; le lancette girano con la luce del giorno
 m = mat(SVEGLIA.x, 0, SVEGLIA.z, 0); const C = su(m, 0, 1.62, 0, 0, -.24), T0 = col('#2fa7a0');
   FL.da(C, new T.CylinderGeometry(1.36, 1.36, .95, 36).rotateX(Math.PI / 2), T0, { ao: .7 }); FC.da(su(C, 0, 0, .48), new T.TorusGeometry(1.3, .11,
   10, 40), OTTONE); for (const s of [-1, 1]) { FC.da(su(C, s * .78, 1.35, 0, 0, 0, -s * .5), new T.SphereGeometry(.58, 18, 8, 0, TAU, 0,
     Math.PI / 2), OTTONE, { ao: .8 }); FC.da(su(C, s * .62, 1.2, 0, 0, 0, -s * .5), new T.CylinderGeometry(.07,
   .07, .4, 8), OTTONE); FC.da(su(m, s * .95, .3, .1, 0, 0, s * .4), new T.CylinderGeometry(.12, .16, .75, 10), OTTONE); }
     FC.da(su(C, 0, 1.75, 0), new T.TorusGeometry(.42, .07, 8, 18, Math.PI), OTTONE);
 const q = W.quadrante = new T.Group(); q.applyMatrix4(su(C, 0, 0, .49));
   const fa = new T.Mesh(new T.CircleGeometry(1.24, 40), new T.MeshStandardMaterial({ map: Arte.quadrante(), roughness: .5 }));
   fa.receiveShadow = true; q.add(fa);
   const lan = (l, w, c, z) => { const n = new T.Mesh(new T.BoxGeometry(w, l, .03).translate(0, l * .38, 0), new T.MeshStandardMaterial({
     color: c, roughness: .4 })); n.position.z = z; q.add(n); return n; }; W.lancette = [lan(.72, .11, '#24305a', .03),
   lan(1.02, .07, '#24305a', .05), lan(1.1, .03, '#e8453c', .07)]; S.add(q);
 // lampada a due bracci: la testa guarda la pista dall'alto
 m = mat(LAMPADA.x, 0, LAMPADA.z); const G = col('#f05a3c'); FL.tornio(m, [[0, 0], [2.05, 0], [2.1, .12], [2.02, .34], [.5, .5], [0, .5]], 40, G, {
   ao: .6, su: 1.05 }); const A0 = [LAMPADA.x, .5, LAMPADA.z], A1 = [LAMPADA.x - 2.6, 8.2, LAMPADA.z -
   3.4], A2 = [LAMPADA.x + 1.4, 14.4, LAMPADA.z + 2.6]; for (const d of [-.2, .2]) {
     FC.da(null, tubo([A0, A1].map(([x, y, z]) => [x + d, y, z]), .1, 1, 8), CROMO);
     FC.da(null, tubo([A1, A2].map(([x, y, z]) => [x + d, y, z]), .1, 1, 8), CROMO); }
   for (const P of [A0, A1, A2]) FL.da(mat(...P), palla(.42, .42, .42, 16, 12), G);
     const dir = new T.Vector3(.12, -.86, .5).normalize(), Te = new T.Matrix4().compose(V.set(...A2),
     new T.Quaternion().setFromUnitVectors(new T.Vector3(0, -1, 0),
   dir), new T.Vector3(1, 1, 1)); FL.da(Te, new T.LatheGeometry([[.42, .3], [.8, 0], [1.1, -.9], [2.3, -2.9], [2.42,
     -3.1]].reverse().map(q => new T.Vector2(...q)), 34), G, { ao: .85 }); const int = new T.LatheGeometry([[.4, .2], [.74, -.05],
   [1.02, -.92], [2.22, -2.92], [2.42, -3.1]].map(q => new T.Vector2(...q)), 34); W.paralume = new T.MeshBasicMaterial({
     color: '#7a6a55', side: T.DoubleSide }); const pi = new T.Mesh(int, W.paralume); pi.applyMatrix4(Te); S.add(pi);
   W.lampadina = new T.MeshBasicMaterial({ color: '#d8cbb4' }); const la = new T.Mesh(palla(.72, .8, .72, 18, 12), W.lampadina);
     la.applyMatrix4(Te.clone().multiply(mat(0, -1.7, 0))); S.add(la);
   const cg = new T.CylinderGeometry(2.3, 9.5, 14.5, 44, 1, true).translate(0, -7.25 - 2.6, 0);
     W.cono = W.alone('#ffd9a0', 0, Arte.fascio()); const co = new T.Mesh(cg, W.cono); co.applyMatrix4(Te); co.renderOrder = 6; S.add(co);
   W.pozza = W.alone('#ffc987', 0, W.sfTondo); const po = new T.Mesh(new T.PlaneGeometry(46, 38).rotateX(-Math.PI / 2), W.pozza);
     po.position.set(57, .035, 15); po.renderOrder = 1; S.add(po);
 // monitor: di giorno mostra un tramonto, di sera illumina il muro
 // Non fa ombra: è alto e coprirebbe di buio la strada che gli passa davanti.
 const mo = new Fab; m = mat(MONITOR.x, 0, MONITOR.z); FL.da(m, mattone(MONITOR.l, MONITOR.w, .3, 1.2, .1, 6), col('#d9dce6'), { ao: .7 });
   FC.box(su(m, 0, .2, -.6, 0, -.05), 1.6, 5.4, .5, CROMO); const Mo = su(m, 0, 4.2, .1, 0, -.06); mo.da(su(Mo, 0, 0, 0, 0, Math.PI /
   2), mattone(26, 14.6, .7, .7, .12, 5).translate(0, 0, -7.3), col('#e6e8f0'), { ao: .8 }); metti(mo.geo(), W.mat.lucido, { ombra: false });
     W.schermo = new T.MeshBasicMaterial({ map: Arte.sfondo(640, 350) }); const sc = new T.Mesh(new T.PlaneGeometry(25, 13.6), W.schermo);
   sc.applyMatrix4(su(Mo, 0, 7.3, .72)); S.add(sc);
 // cassa e tazza
 m = qui(CASSA); FL.da(m, mattone(CASSA.l, CASSA.w, CASSA.h, .5, .12, 5), col('#3a3f63'), { ao: .55 });
   for (const [y, r] of [[1.75, 1.2], [3.85, .62]]) { const q = su(m, 0, y, CASSA.w / 2 + .01); FO.da(q, new T.CircleGeometry(r, 28), col('#171a2c'));
   FC.da(
   q, new T.TorusGeometry(r, .09, 8, 30), OTTONE); FO.da(su(q, 0, 0, .02), new T.SphereGeometry(r * .8, 20, 8, 0, TAU, 0,
     .7).rotateX(Math.PI / 2).translate(0, 0, -r * .5), col('#4d5480')); }
 m = mat(TAZZA.x, 0, TAZZA.z); FL.tornio(m, [[0, 0], [1.02, 0], [1.14, .1], [1.33, .7], [1.35, 2.5], [1.3, 2.62], [1.22, 2.5], [1.2, .9], [0, .7]],
   36, (x, y) => y > 1.1 && y < 1.5 ? CARTA : y > 1.65 && y < 1.8 ? CARTA : col('#ee6b3a'), { ao: .7, su: 1.04 });
   FL.da(su(m, 1.5, 1.4, .1, -.1), new T.TorusGeometry(.68, .17, 10, 22), col('#ee6b3a'));
     FL.da(su(m, 0, 2.2, 0), new T.CircleGeometry(1.2, 30).rotateX(-Math.PI / 2), col('#6e2f14')); const vap = new T.SpriteMaterial({
     map: W.sfTondo, color: '#ffffff',
   transparent: true, opacity: .2, depthWrite: false }); W.vapore = [0, 1, 2, 3].map(i => { const s = new T.Sprite(vap.clone()); s.renderOrder = 6;
     S.add(s); return { s, f: i / 4 }; });
}
