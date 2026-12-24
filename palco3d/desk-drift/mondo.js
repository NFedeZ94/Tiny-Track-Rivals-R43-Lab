// La scrivania sulla pianta originale: il piano di legno con il suo vuoto, sgabello e righelli, il lago d'inchiostro, tastiera, cancelleria e la stanza sotto.
import * as T from 'three';
import { Fab, col, mat, caso, semina } from '../motore/fab.js'; import { lerp, smooth } from '../motore/base.js'; import { cordoli }
  from '../motore/cordoli.js';
import { TAU, palla, tubo, tondo, solido, mattone, rientra } from '../motore/forme.js'; import * as Arte from './arte.js'; import * as Mosse from './mosse.js';
import { CROMO, OTTONE, GRAFITE, ROSA, bianco, su, righello, matita, gomma, temperino, puntina, carta } from './pezzi.js'; import { posaCordoli }
  from './cordoli.js'; import { PIANO, SUOLO, SGABELLO, RIGHELLI, SPESSO, altoRighello, LAGO, rivaLago, CARTOLERIA, FOGLI, TAPPETO, TAGLIO,
  QUADERNO, BLOCCHETTI, TASTIERA, MOUSE, CUCITRICE, NASTRO, CALCOLATRICE, BOCCETTA, LIBRI, PIANTA, SVEGLIA, LAMPADA, TAZZA, CASSA, MONITOR, FORBICI, SQUADRA,
  ROTOLI, TELEFONO, PUNTINA_A, PARTENZA, locale } from './pista.js';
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
 W.mat.cromo.envMapIntensity = 1.1; W.mat.cromo.roughness = .22; W.sera = [];
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti }; semina(61); scrivania(c); stanza(c); sgabello(c); righelli(c);
   lago(c); stesi(c);
 tastiera(c); cancelleria(c); attrezzi(c); nord(c); Mosse.prepara(W);
 cordoli(W, posaCordoli().pezzi, FORME, new T.MeshStandardMaterial({ vertexColors: true, roughness: .3, side: T.DoubleSide }), '#ffe9c4');
}

// --- il piano: legno, e sopra un velo con la strada più chiara, le ombre delle cose e le macchie. Il bordo è tondo, più chiaro, e sotto c'è il vuoto
function scrivania({ W, FO, FL, FC, metti }) {
 const R = .14, ALTO = 1.25, p = [], n = [], uv = [], c = [], ix = [], dentro = rientra(PIANO, R);
 const cima = new T.ShapeGeometry(new T.Shape(dentro.map(([x, z]) => new T.Vector2(x, -z)))).rotateX(-Math.PI / 2), q = cima.attributes.position;
 for (let i = 0; i < q.count; i++) { p.push(q.getX(i), 0, q.getZ(i)); n.push(0, 1, 0); uv.push(q.getX(i) / 14, -q.getZ(i) / 14); c.push(1, 1, 1); }
 ix.push(...cima.index.array); let lungo = 0;
 // la faccia di sotto non si vede mai: serve all'ombra, altrimenti il sole passerebbe attraverso il piano e illuminerebbe il pavimento
 { const o = p.length / 3, k = cima.index.array; for (let i = 0; i < q.count; i++) { p.push(q.getX(i), -ALTO, q.getZ(i)); n.push(0, -1, 0);
   uv.push(0, 0); c.push(.05, .05, .05); }
  for (let i = 0; i < k.length; i += 3) ix.push(o + k[i], o + k[i + 2], o + k[i + 1]); }
 // profilo del bordo: [rientro, quota, chiaro]
 const Q = [0, 1, 2, 3, 4].map(k => { const a = k / 4 * Math.PI / 2; return [R - R * Math.sin(a), R * Math.cos(a) - R, 1.3 - .16 * k, a];
   }).concat([[0, -.5, .62, 1.57],
   [0, -ALTO + .1, .42, 1.57], [.12, -ALTO, .2, 2.4], [1.3, -ALTO, .06, 3.1]]), L = Q.map(([d]) => rientra(PIANO, d));
 PIANO.forEach((a, i) => { const j = (i + 1) % PIANO.length, b = PIANO[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]), fx = (b[1] - a[1]) / l,
   fz = -(b[0] - a[0]) / l,
   o = p.length / 3; Q.forEach(([, y, k, t], s) => { for (const [e, u] of [[L[s][i], lungo], [L[s][j], lungo + l]]) { p.push(e[0], y, e[1]);
     n.push(fx * Math.sin(t),
   Math.cos(t), fz * Math.sin(t)); uv.push(u / 14, s * .012 + .3); c.push(k, k, k); } });
   for (let s = 0; s < Q.length - 1; s++) { const v = o + s * 2; ix.push(v, v + 1, v + 3, v, v + 3, v + 2); } lungo += l; });
 const g = new T.BufferGeometry(); for (const [k, a, d] of [['position', p, 3], ['normal', n, 3], ['uv', uv, 2], ['color', c, 3]]) g.setAttribute(k,
   new T.Float32BufferAttribute(a, d)); g.setIndex(ix);
 const m = new T.MeshStandardMaterial({ map: Arte.legno(), vertexColors: true, roughness: .58, envMapIntensity: .8 }), K = Arte.VELO, un = { velo: {
   value: Arte.velo() },
   vk: { value: new T.Vector4(K.x0, K.z0, 1 / (K.x1 - K.x0), 1 / (K.z1 - K.z0)) } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=position;'); s.fragmentShader = 'varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;\n' + s.fragmentShader.replace(
   '#include <color_fragment>', `#include <color_fragment>
  if(vP.y>-.2){vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));
  diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}`); };
 metti(g, m);
 // sotto il piano: fascia rientrata, gambe, cassettiera
 const F = rientra(PIANO, 1.3); F.forEach((a, i) => { const b = F[(i + 1) % F.length], P = (e, y) => [e[0], y, e[1]];
   FO.quad(P(b, -3), P(a, -3), P(a, -ALTO), P(b, -ALTO),
   SCURO.map(v => v * .35), SCURO.map(v => v * .7)); });
 for (const [x, z] of [[-1, -2], [-1, 54.4], [58, 54.6], [67.8, 54.4], [57.8, 25.4], [70.1, 2]]) FO.box(mat(x, SUOLO, z), 1.5, -SUOLO - ALTO, 1.5,
   SCURO, { ao: .35, su: .8 });
 const x0 = 71.4, x1 = 83, z1 = 34.2, cx = (x0 + x1) / 2, lx = x1 - x0; FO.box(mat(cx, SUOLO + .4, 20), lx, -SUOLO - ALTO - .4, 28.4, SCURO, {
   ao: .35, su: .9 });
 [0, 1, 2].forEach(k => { const y = -4.7 - k * 3.75, m = mat(cx, y, z1 + .02), d = LEGNO.map(v => v * (.92 - k * .16)); FO.da(su(m, 0, -.02, 0, 0, Math.PI / 2),
   mattone(lx - .7, 3.4, .42, .2, .08), d, { ao: .8 }); FC.da(su(m, 0, .2, .62), new T.CylinderGeometry(.1, .1, 2.6, 10).rotateZ(Math.PI / 2), OTTONE);
   for (const s of [-1, 1]) FC.da(su(m, s * 1.1, .2, .45), new T.CylinderGeometry(.08, .08, .4, 8).rotateX(Math.PI / 2), OTTONE); });
}

// --- la stanza, tredici unità più sotto: doghe, un tappeto tondo, un gatto che dorme, il cestino della carta
function stanza({ W, S, FO, FL, FC, metti }) {
 const d = Arte.doghe(); d.repeat.set(16, 13); const p = metti(new T.PlaneGeometry(330, 260).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({
   map: d, roughness: .8 }),
   { ombra: false }); p.position.set(41, SUOLO, 20); W.pavimento = p.material;
 const t = metti(new T.CylinderGeometry(12.5, 12.7, .3, 60).translate(0, .15, 0), [new T.MeshStandardMaterial({
   color: '#8d3f2a', roughness: 1 }), new T.MeshStandardMaterial({
   map: Arte.tappeto(), roughness: 1 }), new T.MeshStandardMaterial({ color: '#8d3f2a' })], { ombra: false }); t.position.set(79, SUOLO, 43); t.rotation.y = .5;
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
 const g = W.gatto = new T.Mesh(f.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 })); g.position.set(77.4, SUOLO + .3, 39.2);
   g.rotation.y = .5;
 g.scale.setScalar(1.15); g.castShadow = g.receiveShadow = true; S.add(g);
 // cestino di rete e palle di carta che lo hanno mancato
 const C = mat(88.5, SUOLO, 37); FC.da(C, new T.CylinderGeometry(2.6, 2, 4.8, 26, 5, true).translate(0, 2.4, 0), GRAFITE);
   FC.da(su(C, 0, 4.8, 0), new T.TorusGeometry(2.6, .13,
   8, 30).rotateX(Math.PI / 2), CROMO); for (const [x, y, z, s] of [[88.4, SUOLO + 4.4, 37, 1.3], [84.2, SUOLO + .7, 46.5, .8], [71.5, SUOLO + .7,
     39.2, .75], [62.4, SUOLO +
   .7, 20.5, .8]]) carta(FO, mat(x, y, z, x, z), s);
}

// --- sgabello: cuscino trapuntato con il bottone, colonna e stella a cinque razze
function sgabello({ FO, FL, FC }) {
 const o = SGABELLO, y = o.h, m = mat(o.x, y, o.z), C = col('#d5483f'), H = 1.15, g = mattone(o.l, o.w, H, .22, .16, 3).translate(0, -H, 0);
   FO.da(m, g, C, { ao: .5, su: 1.02 });
 // cuciture: quattro spicchi e un filo chiaro lungo l'orlo
 const filo = (x, z, l, a) => { for (let i = 0; i < l / .34; i++) { const u = (i + .5) * .34 - l / 2;
   FO.box(su(m, x + Math.cos(a) * u, .001, z + Math.sin(a) * u, -a), .2, .012, .045,
   col('#ffd9b0')); } }; for (const s of [-1, 1]) { filo(0, s * (o.w / 2 - .34), o.l - .8, 0); filo(s * (o.l / 2 - .34), 0, o.w - .8, Math.PI / 2); }
 FO.box(su(m, 0, .002, 0), o.l - .7, .006, .07, C.map(v => v * .42)); FO.box(su(m, 0, .002, 0, Math.PI / 2), o.w - .7, .006, .07, C.map(v => v * .42));
 FL.cil(su(m, 0, 0, 0), .17, .13, .03, 14, col('#ffd257')); FC.cil(mat(o.x, y - H - .4, o.z), 1.9, 1.9, .4, 24, GRAFITE); const P = mat(o.x, SUOLO, o.z);
 FC.cil(P, .42, .42, -SUOLO - H - .6, 14, CROMO, { y0: .8 }); FC.cil(P, .72, .62, 4.4, 16, GRAFITE, { y0: 1 }); for (let i = 0; i < 5; i++) {
   const a = i / 5 * TAU + .3,
   q = su(P, 0, 1.1, 0, -a); FC.da(q, new T.BoxGeometry(4.2, .5, .8).translate(2.1, 0, 0), GRAFITE);
     FO.da(su(q, 4, -.7, 0), new T.CylinderGeometry(.5, .5, .5, 14).rotateX(
   Math.PI / 2), NERO); }
}

// --- i due righelli che fanno da ponte: tacche, numeri e un filo più scuro sui fianchi
function righelli({ metti }) {
 [['#ffd23f', '#5a3a12', '#ffbe2e', 11], ['#57c8d8', '#0d3d4c', '#3fb2c6', 10]].forEach(([a, b, c, n], i) => {
   const r = RIGHELLI[i], m = metti(righello(r.l, r.w, SPESSO, u =>
   altoRighello(r, u)), new T.MeshStandardMaterial({ map: Arte.scala(n, [a, b, c]), roughness: .34 })); m.position.set(r.x, 0, r.z); m.rotation.y = -r.a; });
}

// --- l'inchiostro: una lente blu notte con l'orlo gonfio, il rivolo che arriva dalla boccetta, le gocce attorno
function lago({ W, S, FO, FL, FC, metti }) {
 const n = 84, giri = 9, p = [], ix = [], K = LAGO; for (let k = 0; k <= giri; k++) for (let i = 0; i < n; i++) {
   const a = i / n * TAU, t = 1 - (1 - k / giri) ** 2, r = rivaLago(a) *
   t; p.push(K.x + Math.cos(a) * r, .012 + .07 * Math.sqrt(Math.max(0, 1 - t ** 14)), K.z + Math.sin(a) * r); }
 for (let k = 0; k < giri; k++) for (let i = 0; i < n; i++) { const a = k * n + i, b = k * n + (i + 1) % n; ix.push(a, b, a + n, b, b + n, a + n); }
 // il rivolo: dalla bocca della boccetta fino al lago, un poco storto
 const m = qui(BOCCETTA), B = new T.Vector3(BOCCETTA.l / 2 + .5, 0, 0).applyMatrix4(m), da = [B.x, B.z], a0 = Math.atan2(B.z - K.z, B.x - K.x),
   fine = [K.x + Math.cos(a0) *
   (rivaLago(a0) - .7), K.z + Math.sin(a0) * (rivaLago(a0) - .7)], o = p.length / 3, N = 22, dx = fine[0] - da[0], dz = fine[1] - da[1], D = Math.hypot(dx, dz);
 for (let i = 0; i <= N; i++) { const t = i / N, s = Math.sin(t * 7) * .18 * (1 - t), w = lerp(.34, .52, t) + .1 * Math.sin(t * 11),
   x = da[0] + dx * t - dz / D * s, z = da[1] + dz * t +
   dx / D * s; for (const [k, h] of [[-1, .012], [-.6, .06], [0, .075], [.6, .06], [1, .012]]) p.push(x - dz / D * w * k, h, z + dx / D * w * k);
   if (i) for (let j = 0; j < 4; j++) { const v = o + (i - 1) * 5 + j; ix.push(v, v + 1, v + 5, v + 1, v + 6, v + 5); } }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
 const I = W.mInchiostro = new T.MeshPhysicalMaterial({ color: '#1a2fae', roughness: .12, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.1,
   side: T.DoubleSide,
   emissive: '#101c7a', emissiveIntensity: .35 }); W.onde = { value: 0 };
 I.onBeforeCompile = s => { s.uniforms.ora = W.onde; s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = 'varying vec3 vP;uniform float ora;\n' + s.fragmentShader.replace(
   '#include <normal_fragment_begin>', `#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*1.7+ora*1.1+sin(q.y*1.3-ora*.6)*1.4),cos(q.y*2.1-ora*.9+sin(q.x*1.1+ora*.5)*1.6))*.05;
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`); };
 metti(g, I, { ombra: false }).renderOrder = 1;
 // la boccetta coricata: vetro spesso, inchiostro dentro, il collo verso il lago; il tappo è rotolato via
 const L = BOCCETTA.l, Wd = BOCCETTA.w, H = BOCCETTA.h, c = su(m, 0, H / 2, 0, 0, 0, -Math.PI / 2), v = new T.MeshPhysicalMaterial({
   color: '#cfe4ff', transparent: true, opacity: .3,
   roughness: .05, clearcoat: 1, side: T.DoubleSide, depthWrite: false }), prof = [[0, -L / 2], [H / 2 - .16, -L / 2], [H / 2, -L / 2 + .16], [H / 2,
     L / 2 - .62], [H / 2 - .3, L / 2 -
   .3], [.56, L / 2 - .12], [.56, L / 2 + .42], [.66, L / 2 + .46], [.66, L / 2 + .62], [.5, L / 2 + .62]];
 const vetro = metti(new T.LatheGeometry(prof.map(q => new T.Vector2(...q)), 8).applyMatrix4(c), v, { ombra: false }); vetro.renderOrder = 5;
 const f = new Fab; f.da(su(m, -.1, .16, 0), mattone(L - .5, Wd - .5, H * .42, .3, .12), [.03, .06, .42], { ao: .6 });
   f.da(su(m, L / 2 - .1, H / 2 - .1, 0), new T.CylinderGeometry(.48, .48,
   1.1, 16).rotateZ(Math.PI / 2), [.03, .06, .42]); W.metti(f.geo(), W.mat.lucido);
 // etichetta senza parole: un fiore di gocce
 const e = su(m, -.2, H + .015, 0); FO.da(e, new T.CircleGeometry(.72, 26).rotateX(-Math.PI / 2), CARTA); for (let i = 0; i < 5; i++) {
   const a = i / 5 * TAU; FO.da(su(e, Math.cos(a) * .32,
   .006, Math.sin(a) * .32, -a), new T.CircleGeometry(.2, 12).scale(1.25, .75, 1).rotateX(-Math.PI / 2), col('#2743c8')); }
     FO.da(su(e, 0, .012, 0), new T.CircleGeometry(.13,
   12).rotateX(-Math.PI / 2), OTTONE);
 const t = mat(70.5, .5, 23.6, .6, Math.PI / 2 - .1); FL.cil(t, .68, .62, .62, 22, NERO, { ao: .8 }); FL.cil(t, .7, .7, .1, 22, OTTONE);
}

// --- cose stese: tappetino, base da taglio, quaderno ad anelli, scheda a righe, blocchetti, squadra
const steso = (l, w, r) => { const g = new T.ShapeGeometry(tondo(l, w, r), 5).rotateX(-Math.PI / 2), p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count;
  i++) uv.setXY(i, p.getX(i) / l + .5, .5 - p.getZ(i) / w); return g; };
function stesi({ W, S, FO, FL, FC, metti }) {
 for (const [o, t, r, k, y] of [[TAPPETO, Arte.tappetino(TAPPETO.l, TAPPETO.w), .7, .95, .01], [TAGLIO, Arte.taglio(TAGLIO.l, TAGLIO.w), .5, .7,
   .01]]) { const m = metti(steso(o.l, o.w, r),
   new T.MeshStandardMaterial({ map: t, roughness: k }), { ombra: false }); m.position.set(o.x, y, o.z); m.rotation.y = -(o.a || 0); }
 // il traguardo: scacchi stampati di traverso sul tappetino
 const a = PARTENZA, l = .52, B = col('#fff8ea'), N = col('#262a44'); for (let i = 0; i < 3; i++) for (let j = 0; j < 11; j++) {
   const u = (i - 1) * l, v = (j - 5) * l, c = Math.cos(a.a),
   s = Math.sin(a.a), P = (x, z) => [a.x + x * c - z * s, .022, a.z + x * s + z * c], q = l / 2;
     FO.quad(P(u - q, v + q), P(u + q, v + q), P(u + q, v - q), P(u - q, v - q), (i + j) % 2 ? B : N); }
 // quaderno: copertina, risma, pagina disegnata, spirale
 const q = QUADERNO, m = qui(q); FO.da(su(m, .05, 0, 0), mattone(q.l + .24, q.w + .24, .09, .3, .02), col('#2c5a9e'), { ao: .7 });
   FO.da(su(m, .12, .06, 0), mattone(q.l - .1, q.w - .1, q.h - .07,
   .12, .015), CARTA, { ao: .72, su: 1 }); const g = metti(steso(q.l - .14, q.w - .14, .12), new T.MeshStandardMaterial({
     map: Arte.pagina(), roughness: .95 }), { ombra: false });
 g.position.set(q.x + .12 * Math.cos(q.a), q.h + .002, q.z + .12 * Math.sin(q.a)); g.rotation.y = -q.a; for (let i = 0; i < 17;
   i++) FC.da(su(m, -q.l / 2 + .16, .17, (i - 8) * .74),
   new T.TorusGeometry(.3, .045, 6, 14), CROMO);
 // la scheda a righe sulla strada: rallenta un poco chi ci passa sopra, come nel gioco
 for (const o of FOGLI) { const m = qui(o); FO.da(su(m, 0, .024, 0), new T.PlaneGeometry(o.l, o.w).rotateX(-Math.PI / 2), CARTA);
   const riga = (z, c, h) => FO.da(su(m, 0, .028, z),
   new T.PlaneGeometry(o.l - .12, h).rotateX(-Math.PI / 2), c); riga(-o.w / 2 + .36, col('#f0555a'), .045); for (let z = -o.w / 2 + .62;
     z < o.w / 2 - .1; z += .25) riga(z,
   col('#9cc3e8'), .028); }
 // blocchetti di foglietti: l'ultimo è già mezzo staccato e si arriccia
 for (const o of BLOCCHETTI) { const m = qui(o), c = col(o.c), f = o.h - .03, n = 9; FO.da(m, mattone(o.l, o.w, f, .06, .01), c.map(v => v * .92), {
   ao: .55, su: 1 }); for (let i = 0; i < n;
   i++) { const y = t => f + .012 + (t > .45 ? .5 * ((t - .45) / .55) ** 2 : 0) * .55, P = (t, s) => FO.v3(m, [s * o.l / 2, y(t),
     -o.w / 2 + t * o.w * .97]), a = i / n, b = (i + 1) / n,
   k = c.map(v => v * (1.02 + .1 * a)); FO.quad(P(b, -1), P(b, 1), P(a, 1), P(a, -1), k);
     FO.quad(P(a, -1), P(a, 1), P(b, 1), P(b, -1), c.map(v => v * .55)); } }
 // squadra trasparente con le tacche
 const s = new T.Shape([[-2.4, -1.7], [2.4, -1.7], [-2.4, 1.7]].map(([x, z]) => new T.Vector2(x, z)));
   s.holes.push(new T.Path([[-1.75, -1.15], [-1.75, .5], [.6, -1.15]].map(([x,
   z]) => new T.Vector2(x, z)))); const z = metti(solido(s, .07, 0), new T.MeshPhysicalMaterial({
     color: '#46d39a', transparent: true, opacity: .55, roughness: .12, clearcoat: 1,
   depthWrite: false }), { ombra: false }); z.position.set(SQUADRA.x, .004, SQUADRA.z); z.rotation.y = -SQUADRA.a; z.renderOrder = 1;
     const k = qui(SQUADRA); for (let i = 1; i < 23; i++) FO.da(su(k,
   -2.4 + i * .2, .08, 1.7 - (i % 5 ? .1 : .16)), new T.PlaneGeometry(.025, i % 5 ? .16 : .28).rotateX(-Math.PI / 2), col('#0e5a40'));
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

// --- attrezzi fra una strada e l'altra: cucitrice, nastro, calcolatrice, forbici, mouse, rotoli di nastro colorato, telefono
function attrezzi({ W, S, FO, FL, FC, metti }) {
 let m = qui(CUCITRICE), R = col('#e23b36'); FL.da(m, mattone(CUCITRICE.l, CUCITRICE.w, .26, .6, .08, 5), col('#2b2f45'));
   FC.da(su(m, 2.6, .25, 0), mattone(.9, .8, .07, .1, .02), CROMO);
 FL.prisma(su(m, 0, 0, 0), [[-3.15, .26], [-1.7, .26], [-1.5, .6], [2.9, .5], [3.2, .72], [3.1, 1.02], [2.4, 1.2], [.6, 1.62], [-1.6, 1.8], [-2.8,
   1.62], [-3.25, 1.1]], 1.12, R, { fianco: R.map(v => v * .82),
   ao: .6 }); FC.box(su(m, .7, .42, 0), 4.6, .2, .8, bianco(.8)); FC.da(su(m, -2.55, .85, 0), new T.CylinderGeometry(.24, .24, 1.24,
     16).rotateX(Math.PI / 2), CROMO); FL.da(su(m, .9, 1.5, 0, 0, 0, -.2),
   mattone(2.6, .62, .1, .3, .04, 5), R.map(v => v * 1.25));
 // chiocciola del nastro adesivo
 m = qui(NASTRO); const D = [[-2.25, 0], [2.3, 0], [2.3, 1.05], [2.05, 1.3], [1.75, 1.1], [1.2, .62], [.5, .5], [-2.25, .5]];
   FL.prisma(m, D, 1.7, col('#2a8f9c'), { ao: .55 }); for (const s of [-1, 1]) FL.da(su(m,
   -.95, 1.38, s * .74), new T.CylinderGeometry(1.02, 1.02, .16, 30).rotateX(Math.PI / 2), col('#2a8f9c'), { ao: .7 });
     FO.da(su(m, -.95, 1.38, 0), new T.CylinderGeometry(1.12, 1.12, 1.18, 34).rotateX(Math.PI / 2),
   col('#f7e2b0'), { ao: .8 }); FC.da(su(m, -.95, 1.38, 0), new T.CylinderGeometry(.2, .2, 1.76, 14).rotateX(Math.PI / 2), CROMO);
     FC.box(su(m, 2.1, 1.22, 0), .1, .16, 1.3, CROMO);
   const P = (x, y, z) => FO.v3(m, [x, y, z]); FO.quad(P(2.14, 1.4, .59), P(2.14, 1.4, -.59), P(-.7, 2.47, -.59), P(-.7, 2.47, .59), col('#fbeecb'));
 // calcolatrice: lo schermo conta i secondi della gara
 m = qui(CALCOLATRICE); const { l, w, h } = CALCOLATRICE; FL.da(m, mattone(l, w, h - .12, .5, .12, 5), col('#e9e2f2'), { ao: .55 });
   FL.da(su(m, 0, h - .13, -w / 2 + 1.2), mattone(l - .7, 1.55, .1, .18, .03), col('#343a55'));
   W.cifre = Arte.cifre(); const s = metti(new T.PlaneGeometry(l - 1.15, 1.08).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({
     map: W.cifre.t, roughness: .3, emissive: '#ffffff', emissiveMap: W.cifre.t,
   emissiveIntensity: .18 }), { ombra: false }); s.position.copy(new T.Vector3(0, h - .025, -w / 2 + 1.2).applyMatrix4(m));
     s.rotation.y = -CALCOLATRICE.a; for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) FL.da(
   su(m, (i - 1.5) * 1.1, h - .14, -w / 2 + 2.72 + j * .92), mattone(.92, .72, .2, .16, .05, 2),
     col(i === 3 ? '#ff9d3c' : j === 0 ? i === 0 ? '#ee5a5a' : '#8fa0c4' : '#fdfbff'), { ao: .7 });
 // forbici aperte: lame d'acciaio, anelli di plastica
 m = qui(FORBICI); const L2 = FORBICI.l / 2; for (const s of [-1, 1]) {
   const q = su(m, -.35, s > 0 ? .02 : .09, 0, s * .17), t = new T.Shape([[-.5, -.24], [.2, -.3], [3.3, -.02], [3.35, .06], [.2, .2], [-.5,
   .2]].map(([x,
   z]) => new T.Vector2(x, z * s))); FC.da(q, solido(t, .06, 0), bianco(.95));
     FL.da(null, tubo([[-.55, .12, -s * .12], [-1.2, .16, -s * .34], [-1.75, .16, -s * .5]].map(p => FL.v3(q, p)), .15, 8, 7), col('#ff7a2f'));
   FL.da(su(m, -L2 + .82, .15, s * .72, 0, Math.PI / 2, 0), new T.TorusGeometry(.6, .15, 9, 26).scale(1.12, .95, 1), col('#ff7a2f'), { ao: .8 }); }
     FC.cil(su(m, -.35, .14, 0), .16, .13, .05, 14, OTTONE);
 // mouse: guscio, solco fra i due tasti, rotella
 m = qui(MOUSE); const mz = MOUSE.w / 2, mh = MOUSE.h, mx = MOUSE.l / 2, g = palla(mx, mh, mz, 30, 20), p = g.attributes.position; for (let i = 0;
   i < p.count; i++) { const y = p.getY(i); if (y < .06) p.setY(i, y < 0 ? 0 : .06); else p.setZ(i,
   p.getZ(i) + .32 * smooth(y / mh)); } g.computeVertexNormals(); FL.da(m, g, col('#eee9f7'), { ao: .55, su: 1.02 }); const alt = (x, z) => {
     let y = mh; for (let k = 0; k < 9; k++) y = mh * Math.sqrt(Math.max(0, 1 - (x / mx) ** 2 - ((z - .32 * smooth(y / mh)) / mz) ** 2));
     return y + .012; }, SOLCO =
   col('#5a5672'); FL.da(m, tubo(Array.from({ length: 9 }, (_, i) => { const z = lerp(-mz * .7, -.05, i / 8); return [0, alt(0, z), z];
     }), .035, 24, 5), SOLCO); FL.da(m, tubo(Array.from({ length: 11 }, (_, i) => { const x = lerp(-mx * .9, mx * .9, i / 10);
   return [x, alt(x, -.05 + x * x * .12), -.05 + x * x * .12]; }), .035, 24, 5), SOLCO);
     FL.da(su(m, 0, alt(0, -.95) - .14, -.95), new T.CylinderGeometry(.3, .3, .26, 18).rotateZ(Math.PI / 2), NERO);
     FL.da(su(m, 0, alt(0, -.95) - .14, -.95),
   new T.CylinderGeometry(.312, .312, .09, 18).rotateZ(Math.PI / 2), col('#ff6a4d'));
 // rotoli di nastro colorato
 for (const o of ROTOLI) { const c = col(o.c), q = o.r * .62; m = mat(o.x, 0, o.z);
   FO.tornio(m, [[q, 0], [o.r, 0], [o.r, o.h], [q, o.h], [q, 0]], 34, (x, y, z) => { const r = Math.hypot(x, z); return r < q + .1 ? col(
   '#e9d3a4') : y > o.h - .02 || Math.sin(Math.atan2(z, x) * 14 + y * 9) > .1 ? c : c.map(v => Math.min(1, v * 1.5 + .12)); }, { ao: .7 }); }
 // telefono a faccia in su: l'ora della gara no, solo uno sfondo
 m = qui(TELEFONO); FL.da(m, mattone(TELEFONO.l, TELEFONO.w, TELEFONO.h, .5, .1, 5), col('#23263a'));
   const q = metti(steso(TELEFONO.l - .3, TELEFONO.w - .3, .36), W.schermo2 = new T.MeshStandardMaterial({ map: Arte.sfondo(256,
   512), roughness: .08, emissive: '#ffffff', emissiveIntensity: .25 }), { ombra: false }); W.schermo2.emissiveMap = W.schermo2.map;
     q.position.set(TELEFONO.x, TELEFONO.h + .005, TELEFONO.z); q.rotation.y = -TELEFONO.a;
}

// --- le cose alte, tutte a nord: libri, pianta, sveglia, lampada, monitor, cassa, tazza. Dalla gara se ne vede la base, dall'alto l'insieme
function nord({ W, S, FO, FL, FC, FN, metti }) {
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
   const cg = new T.CylinderGeometry(2.3, 9.5, 14.5, 44, 1, true).translate(0, -7.25 - 2.6, 0), cu = cg.attributes.uv;
     W.cono = W.alone('#ffd9a0', 0, Arte.fascio()); const co = new T.Mesh(cg, W.cono); co.applyMatrix4(Te); co.renderOrder = 6; S.add(co);
   W.pozza = W.alone('#ffc987', 0, W.sfTondo); const po = new T.Mesh(new T.PlaneGeometry(46, 38).rotateX(-Math.PI / 2), W.pozza);
     po.position.set(47, .035, 16); po.renderOrder = 1; S.add(po);
 // monitor: di giorno mostra un tramonto, di sera illumina il muro
 // Non fa ombra: è alto e coprirebbe di buio la strada che gli passa davanti.
 const mo = new Fab; m = mat(MONITOR.x, 0, MONITOR.z); FL.da(m, mattone(MONITOR.l, MONITOR.w, .3, 1.2, .1, 6), col('#d9dce6'), { ao: .7 });
   FC.box(su(m, 0, .2, -.6, 0, -.05), 1.6, 5.4, .5, CROMO); const Mo = su(m, 0, 4.2, .1, 0, -.06); mo.da(su(Mo, 0, 0, 0, 0, Math.PI /
   2), mattone(26, 14.6, .7, .7, .12, 5).translate(0, 0, -7.3), col('#e6e8f0'), { ao: .8 }); metti(mo.geo(), W.mat.lucido, { ombra: false });
     W.schermo = new T.MeshBasicMaterial({ map: Arte.sfondo(1024, 560) }); const sc = new T.Mesh(new T.PlaneGeometry(25, 13.6), W.schermo);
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
 // la puntina che ferma il righello, con l'elastico già infilato
 puntina(FL, FC, mat(PUNTINA_A.x, 0, PUNTINA_A.z), col('#ffd23f'));
}
