// Il bagno sulla mappa finale del proprietario: piastrelle verde acqua, il lavabo con l'acqua e lo scarico, lo spazzolino che fa da ponte, l'asciugamano
// steso sul labbro, spugna, cotone e saponette lungo la strada; attorno, flaconi, pettine, dentifricio, pianta e specchio.
import * as T from 'three';
import { Fab, col, mat, semina, caso } from '../motore/fab.js'; import { clamp, lerp, smooth } from '../motore/base.js';
import { cordoli } from '../motore/cordoli.js'; import { TAU, palla, tubo, tondo, solido, mattone, rientra } from '../motore/forme.js';
import * as Arte from './arte.js'; import * as Mosse from './mosse.js'; import { posaCordoli } from './cordoli.js';
import { CROMO, BIANCO, ACCIAIO, BLU, su, bianco, scala, pelle, fioc, adagia, dischetto, materialeBolle, FORME } from './pezzi.js';
import { PIANO, PARETE, SUOLO, LATO, LAVABO, ACQUA, SCARICO, RIVA, FONDO, LIVELLO, LABBRO, DENTRO, raggio, conca, SPAZZOLA, SETOLE, altaSpazzola,
  mezzaSpazzola, SPUGNA, COTONE, POZZA, FIOC, FIOC2, TELO, altoTelo, SAPONI, FLACONI, RUBINETTO, PETTINE, DENTIFRICIO, PIANTA, PARTENZA, LUMI, fuoriDa,
  lungoSpazzola } from './pista.js';
// Un materiale con il velo della strada steso sopra, guardando dall'alto.
function conVelo(W, m) {
 const K = Arte.VELO, un = W.velo ??= { velo: { value: Arte.velo() }, vk: { value: new T.Vector4(K.x0, K.z0, 1 / (K.x1 - K.x0), 1 / (K.z1 - K.z0)) } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;');
  s.fragmentShader = 'varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  {vec2 q=(vP.xz-vk.xy)*vk.zw;vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}`); }; return m;
}
const qui = (o, y = 0) => mat(o.x, y, o.z, -(o.a || 0)), NERO = col('#16202c');

export function costruisci(W) {
 W.mat.cromo.envMapIntensity = 1.35; W.mat.cromo.roughness = .13; W.mat.lucido.roughness = .2;
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti }; semina(47); piastrelle(c); mobile(c); parete(c); lavabo(c); acqua(c);
 spazzolino(c); telo(c); spugna(c); cotone(c); piccole(c); saponi(c); flaconi(c); pettine(c); dentifricio(c); pianta(c); lumi(c); Mosse.prepara(W);
 const bolle = W.bolle = materialeBolle(), perle = new T.MeshStandardMaterial({ vertexColors: true, roughness: .12, metalness: .05 });
 cordoli(W, posaCordoli().pezzi, FORME, { bolla: bolle, bolle, grappolo: bolle, perla: perle }, '#c9f4ff', o => o.sapone);
}

// --- il ripiano: ogni piastrella è un pezzo con il bordo smussato e la fuga attorno, un filo diversa dalle altre. Dove c'è il lavabo sono tagliate.
const TAGLIATA = .975;
function piastrelle({ W, metti }) {
 const F = new Fab, V = ['#4aa6a4', '#56b3ad', '#5dbbb3', '#52aeb1', '#4ca2ab', '#63bcb2'].map(c => col(c)), FUGA = col('#277f8d'), g = .05, s = .17, fondo = -.055;
 const fuori = (x, z) => { const r = raggio(x, z); return r >= TAGLIATA ? [x, z] : [LAVABO.x + (x - LAVABO.x) * TAGLIATA / r, LAVABO.z + (z - LAVABO.z) * TAGLIATA / r]; };
 for (let i = -2; i < 14; i++) for (let j = -1; j < 9; j++) {
  const x0 = .8 + i * LATO, z0 = 1.42 + j * LATO, X0 = Math.max(PIANO.x0, x0), X1 = Math.min(PIANO.x1, x0 + LATO), Z0 = Math.max(PIANO.z0, z0), Z1 = Math.min(PIANO.z1,
    z0 + LATO); if (X1 - X0 < .6 || Z1 - Z0 < .6) continue;
  const angoli = [[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1], [(X0 + X1) / 2, Z0], [(X0 + X1) / 2, Z1], [X0, (Z0 + Z1) / 2], [X1, (Z0 + Z1) / 2]].map(q => raggio(...q));
  if (Math.max(...angoli) < TAGLIATA) continue; const n = Math.min(...angoli) < 1.02 ? 9 : 1, tinta = scala(V[Math.floor(caso() * 6)], .93 + caso() * .12),
    storta = [(caso() - .5) * .03, 1, (caso() - .5) * .03];
  const passi = (a, b) => [a, a + g, a + g + s, ...Array.from({ length: n - 1 }, (_, k) => lerp(a + g + s, b - g - s, (k + 1) / n)), b - g - s, b - g, b];
  const xs = passi(X0, X1), zs = passi(Z0, Z1), alto = (k, L) => k < 2 || k > L.length - 3 ? fondo : 0;
  const P = (a, b) => { const [x, z] = fuori(xs[a], zs[b]); return [x, Math.min(alto(a, xs), alto(b, zs)), z]; };
  const C = (a, b) => { const y = Math.min(alto(a, xs), alto(b, zs)); return y < 0 ? FUGA : scala(tinta, 1.1 - .2 * ((xs[a] - X0) / LATO * .35 + (zs[b] - Z0) / LATO * .65)); };
  for (let a = 0; a < xs.length - 1; a++) for (let b = 0; b < zs.length - 1; b++) {
   if ([[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]].every(([p, q]) => raggio(xs[p], zs[q]) < TAGLIATA)) continue;
   const A = P(a, b), B = P(a + 1, b), D = P(a + 1, b + 1), E = P(a, b + 1), cima = a > 1 && b > 1 && a < xs.length - 3 && b < zs.length - 3, N = cima ? storta : null;
   if (N) { F.tri(A, E, D, C(a, b), C(a, b + 1), C(a + 1, b + 1), N, N, N); F.tri(A, D, B, C(a, b), C(a + 1, b + 1), C(a + 1, b), N, N, N); }
   else { const bordo = a > 0 && b > 0 && a < xs.length - 2 && b < zs.length - 2, f = bordo ? scala(tinta, 1.28) : FUGA; F.tri(A, E, D, f); F.tri(A, D, B, f); } }
 }
 metti(F.geo(), conVelo(W, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .4, metalness: 0, clearcoat: .45, clearcoatRoughness: .12, envMapIntensity: .5 })), {
   ombra: false });
}

// --- il mobile sotto il ripiano: il bordo tondo di pietra chiara, i cassetti con le maniglie, e giù il pavimento a mosaico con il tappeto
function mobile({ W, S, FO, FL, FC, metti }) {
 const { x0, x1, z0, z1 } = PIANO, L = x1 - x0, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, PI = col('#c9f3ea'), LE = col('#2a7c92'), n = 10;
 FL.prisma(mat(xm, 0, z1 - .5, Math.PI / 2), [[.5, -.9], [.6, -.9], ...Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 + i / n * Math.PI;
   return [-.5 - Math.cos(a) * .55, -.42 + Math.sin(a) * .48]; }).reverse().map(([x, y]) => [x, y])].reverse(), L + .4, PI, { ao: .72 });
 for (const s of [-1, 1]) FL.box(mat(s < 0 ? x0 - .1 : x1 + .1, -.9, zm), .6, .93, z1 - z0, PI, { ao: .6 });
 // solo la faccia davanti e i due fianchi: in mezzo c'è posto per la conca del lavabo
 FO.box(mat(xm, SUOLO + 1.1, z1 - 1.6), L - 1.2, -SUOLO - 2, .5, LE, { ao: .42, su: .6 }); for (const e of [-1, 1]) FO.box(mat(xm + e * (L / 2 - .9), SUOLO + 1.1, zm - .6), .5, -SUOLO - 2, z1 - z0 - 2, LE, {
   ao: .42 }); FO.box(mat(xm, SUOLO, zm - 1.6), L - 4, 1.2, z1 - z0 - 5, NERO);
 for (let i = 0; i < 4; i++) { const x = x0 + 1.4 + (L - 2.8) * (i + .5) / 4; for (let j = 0; j < 2; j++) { const y = -4.55 - j * 4.75;
   FO.da(mat(x, y, z1 - 1.35, 0, Math.PI / 2), mattone((L - 2.8) / 4 - .4, 4.4, .42, .25, .1).translate(0, 0, 0), scala(LE, 1.12 - j * .1), { ao: .85, su: 1.15 });
   FC.da(mat(x, y + .5, z1 - .42), new T.CylinderGeometry(.17, .17, 5.4, 12).rotateZ(Math.PI / 2), CROMO); for (const s of [-1, 1]) FC.da(mat(x + s * 2.4, y + .5,
     z1 - .7), new T.CylinderGeometry(.12, .12, .6, 8).rotateX(Math.PI / 2), CROMO); } }
 const m = Arte.mosaico(); m.repeat.set(26, 22); const p = metti(new T.PlaneGeometry(330, 260).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: m,
   roughness: .5 }), { ombra: false }); p.position.set(40, SUOLO, 40);
 // tappeto tondo e peloso, e un paio di ciabatte: si vedono nella panoramica
 const f = new Fab, C = [col('#ffd9e2'), col('#ff9fb4')]; for (let k = 0; k < 9; k++) f.da(mat(0, .15, 0), new T.TorusGeometry(1.1 + k * 1.35, .78, 8, 48).rotateX(
   Math.PI / 2).scale(1, .62, 1), C[k % 3 === 2 ? 1 : 0], { ao: .7, su: 1.05 }); f.da(mat(0, .2, 0), palla(1, .5, 1, 18, 8), C[1]);
 const t = metti(f.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 }), { ombra: false }); t.position.set(30, SUOLO, 69);
 const c = new Fab, R = col('#38c0b4'); for (const s of [-1, 1]) { const q = mat(s * 2.4, 0, 0, s * .12); c.da(q, solido(tondo(3.4, 8.6, 1.7), .7, .2), scala(R, .7),
   { ao: .7 }); c.da(su(q, 0, .5, -1.7), palla(1.75, 1.5, 2.5, 20, 12), (x, y) => y < -.2 ? scala(R, .6) : R, { ao: .7, su: 1.1 }); }
 const z = metti(c.geo(), W.mat.opaco, { ombra: false }); z.position.set(56, SUOLO, 66); z.rotation.y = 2.7;
}

// --- la parete: piastrelle chiare, lo specchio con la cornice cromata e le sue sei lampadine
function parete({ W, FN, metti }) {
 const F = new Fab, A = col('#8ed6d0'), g = .06; for (let i = -9; i < 18; i++) for (let j = -3; j < 7; j++) { const x = i * LATO + .8, y = j * LATO * .5, l = LATO,
   h = LATO * .5, k = .9 + caso() * .16, z = PARETE, dx = j % 2 ? l / 2 : 0, c = scala(A, k), P = (a, b, e) => [x + dx + a, y + b, z + e];
   F.quad(P(g, g, .1), P(l - g, g, .1), P(l - g, h - g, .1), P(g, h - g, .1), scala(c, .92), scala(c, 1.06)); }
 metti(F.geo(), W.mat.lucido, { ombra: false }); const f = metti(new T.PlaneGeometry(260, 60), new T.MeshStandardMaterial({ color: '#4b98a3', roughness: .8 }), {
   ombra: false }); f.position.set(40, 10, PARETE);
 const x0 = 2.2, x1 = 77.8, y0 = 1.05, y1 = 19, m = metti(new T.PlaneGeometry(x1 - x0, y1 - y0), new T.MeshStandardMaterial({ map: Arte.specchio(), roughness: .08,
   metalness: .35, envMapIntensity: .9 }), { ombra: false }); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, PARETE + .28);
 const K = new Fab, R = (y, h) => K.da(mat((x0 + x1) / 2, y, PARETE + .3), mattone(x1 - x0 + .9, .5, h, .2, .08), CROMO, { ao: .75 }); R(y0 - .34, .42); R(y1 - .08, .42);
 for (const x of [x0 - .2, x1 + .2]) K.da(mat(x, (y0 + y1) / 2, PARETE + .3), new T.CylinderGeometry(.24, .24, y1 - y0 + .4, 12), CROMO);
 for (const x of [186, 387, 588, 3012, 3213, 3414]) { const X = x / 45; K.da(mat(X, y1 - 1.5, PARETE + .5), new T.CylinderGeometry(.75, .95, .4, 24).rotateX(
   Math.PI / 2), CROMO); FN.da(mat(X, y1 - 1.5, PARETE + 1.35), palla(.86, .86, .86, 18, 12), [2.1, 1.85, 1.35]); }
 metti(K.geo(), W.mat.cromo, { ombra: false }); // la luce arriva da dietro: la sua ombra taglierebbe la strada
}

// --- il lavabo: un solo guscio di ceramica, dal labbro allo scarico. Le normali vengono dalla forma, così la conca è liscia.
function lavabo({ W, FC, FO, metti }) {
 const n = 176, p = [], c = [], q = [], ix = [], e = .02, W0 = col('#e9f3f5'), AZ = col('#cfe6ee'), BL = col('#7dbdd6'), h = (x, z) => conca(x, z);
 const colore = (x, z) => { const ro = raggio(x, z), y = h(x, z), k = smooth((LABBRO - y) / 2.4), d = Math.hypot(x - ACQUA.x, z - ACQUA.z);
   let v = W0.map((a, i) => lerp(a, AZ[i], k * .55)); if (ro < DENTRO) { const ang = smooth((DENTRO - ro) / .1) * smooth((ro - .5) / .3) * .34;
     v = v.map((a, i) => lerp(a, BL[i], ang)); } if (d < ACQUA.r) v = v.map((a, i) => lerp(a, BL[i], .35 * smooth((ACQUA.r - d) / 3))); return v; };
 // gli anelli: ellissi sul labbro, poi si stringono fino al cerchio dell'acqua, poi cerchi attorno allo scarico. Così la riva è una linea pulita
 const elle = r => a => [LAVABO.x + Math.cos(a) * LAVABO.rx * r, LAVABO.z + Math.sin(a) * LAVABO.rz * r], cerchio = r => a => [ACQUA.x + Math.cos(a) * r, ACQUA.z + Math.sin(a) * r];
 const fra = (A, B, k) => a => { const u = A(a), w = B(a); return [lerp(u[0], w[0], k), lerp(u[1], w[1], k)]; }, giu = k => a => { const u = cerchio(ACQUA.r - .5)(a); return [lerp(SCARICO.x, u[0], k), lerp(SCARICO.z, u[1], k)]; };
 const R = [...[1, .992, .982, .97, .958, .946, .935, DENTRO].map(elle), ...[.03, .07, .12, .18, .25, .33, .42, .52, .63, .74, .85, .94].map(k => fra(elle(DENTRO), cerchio(ACQUA.r + .35), k)), ...[.35, .18, .06, 0, -.06, -.18, -.5].map(
   k => cerchio(ACQUA.r + k)), ...[.9, .78, .65, .52, .4, .28, .16, .07].map(giu)];
 R.forEach((f, k) => { for (let i = 0; i < n; i++) { const [x, z] = f(i / n * TAU), N = [-(h(x + e, z) - h(x - e, z)) / (2 * e), 1, -(h(x, z + e) - h(x, z - e)) / (2 * e)], l = Math.hypot(...N);
   p.push(x, k ? h(x, z) : -.05, z); q.push(N[0] / l, N[1] / l, N[2] / l); c.push(...colore(x, z));
   if (k) { const A = (k - 1) * n + i, B = (k - 1) * n + (i + 1) % n; ix.push(A, A + n, B, B, A + n, B + n); } } });
 const o = p.length / 3; p.push(SCARICO.x, FONDO, SCARICO.z); q.push(0, 1, 0); c.push(...colore(SCARICO.x, SCARICO.z)); for (let i = 0; i < n; i++) ix.push(
   o - n + i, o, o - n + (i + 1) % n);
 const g = new T.BufferGeometry(); for (const [k, a] of [['position', p], ['normal', q], ['color', c]]) g.setAttribute(k, new T.Float32BufferAttribute(a, 3)); g.setIndex(ix);
 W.ceramica = conVelo(W, new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .3, clearcoat: .6, clearcoatRoughness: .08, envMapIntensity: .42 })); metti(g, W.ceramica);
 // il filo scuro del sigillante attorno al labbro: copre l'incontro con le piastrelle e disegna il contorno del lavabo
 { const F = new Fab, D0 = col('#1f6f80'), s = 200, a = (i, r, y) => [LAVABO.x + Math.cos(i / s * TAU) * (LAVABO.rx * r[0] + r[1]), y, LAVABO.z + Math.sin(i / s * TAU) * (LAVABO.rz * r[0] + r[1])];
   for (let i = 0; i < s; i++) F.quad(a(i, [1, .13], .012), a(i + 1, [1, .13], .012), a(i + 1, [.992, 0], .034), a(i, [.992, 0], .034), D0); const g = F.geo(); metti(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, side: T.DoubleSide }), {
   ombra: false }); }
 // la piletta sul fondo: anello cromato, griglia a petali, vite al centro
 const y = FONDO + .02, m = mat(SCARICO.x, y, SCARICO.z); FC.tornio(m, [[0, .02], [1.62, .05], [1.7, .12], [1.95, .14], [2.05, .06], [2.1, 0]].reverse(), 44, CROMO, { ao: .8 });
 for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; FO.da(su(m, Math.cos(a) * 1.05, .09, Math.sin(a) * 1.05), new T.CylinderGeometry(.24, .24, .02, 14), col('#0b2a3a')); }
 FC.da(su(m, 0, .1, 0), palla(.42, .12, .42, 18, 8), CROMO);
}

// --- l'acqua: trasparente vicino a riva, blu verso lo scarico, con riflessi che scorrono. Le onde le muove `mosse.js`.
function acqua({ W, metti }) {
 const n = 176, G = [1.012, .994, .978, .955, .91, .85, .77, .67, .55, .42, .28, .14], p = [], c = [], ix = [], RI = col('#b9fbff'), CH = col('#35d3ee'), PR = col('#0a86cc');
 const punto = (x, z, r) => { const pr = clamp((LIVELLO - conca(x, z)) / (LIVELLO - FONDO), 0, 1), k = smooth(pr * 1.15), v = RI.map((a, i) => lerp(lerp(a, CH[i], smooth(pr *
   5)), PR[i], k)); p.push(x, LIVELLO, z); c.push(...(r > .99 ? [1, 1.15, 1.18] : v), r > .99 ? .85 : lerp(.62, .88, smooth(pr * 1.6))); };
 G.forEach((r, k) => { for (let i = 0; i < n; i++) { const a = i / n * TAU; punto(ACQUA.x + Math.cos(a) * ACQUA.r * r, ACQUA.z + Math.sin(a) * ACQUA.r * r, r);
   if (k) { const A = (k - 1) * n + i, B = (k - 1) * n + (i + 1) % n; ix.push(A, A + n, B, B, A + n, B + n); } } });
 const o = p.length / 3; punto(ACQUA.x, ACQUA.z, 0); for (let i = 0; i < n; i++) ix.push(o - n + i, o, o - n + (i + 1) % n);
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 4));
   g.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix);
 W.onde = { value: 0 }; W.agita = { value: 0 }; W.getto = { value: new T.Vector3(RUBINETTO.x, ACQUA.z - ACQUA.r + .6, 0) };
 const M = W.mAcqua = new T.MeshPhysicalMaterial({ vertexColors: true, transparent: true, roughness: .06, clearcoat: 1, clearcoatRoughness: .03, envMapIntensity: 1.25,
   depthWrite: false });
 M.onBeforeCompile = s => { Object.assign(s.uniforms, { ora: W.onde, agita: W.agita, getto: W.getto }); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace(
   '#include <begin_vertex>', '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader = 'varying vec3 vP;uniform float ora,agita;uniform vec3 getto;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
  {vec2 q=vP.xz+.35*vec2(sin(vP.z*1.1+ora*.7),cos(vP.x*.9-ora*.6));float a=abs(sin(q.x*1.05+sin(q.y*.8+ora*.5)*1.3+ora*.25)),b=abs(sin(q.y*1.25-sin(q.x*.7-ora*.4)*1.4-ora*.3));
  float r=pow(1.-min(a,b),9.)*(.35+.65*smoothstep(-.3,.8,sin(q.x*.6-q.y*.5+ora*.35)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,1.08,1.15),r*.55);diffuseColor.a=max(diffuseColor.a,r*.8);}`)
   .replace('#include <normal_fragment_begin>', `#include <normal_fragment_begin>
  {vec2 q=vP.xz;vec2 d=vec2(cos(q.x*2.1+ora*1.6+sin(q.y*1.7-ora*.9)*1.4),cos(q.y*2.4-ora*1.3+sin(q.x*1.5+ora*.7)*1.6))*(.055+.05*agita);
  vec2 e=q-getto.xy;float l=length(e);d+=e/max(l,.05)*cos(l*5.-ora*13.)*.28*agita*exp(-l*.42);
  normal=normalize(normal+(viewMatrix*vec4(d.x,0.,d.y,0.)).xyz);nonPerturbedNormal=normal;}`); };
 const m = metti(g, M, { ombra: false }); m.renderOrder = 1; W.specchioAcqua = m;
}

// --- lo spazzolino: due rampe a ventaglio scanalate, il manico con la presa di gomma, il collo, la testina con le setole
function spazzolino({ FO, FL }) {
 const m = mat(SPAZZOLA.x, 0, SPAZZOLA.z, -SPAZZOLA.a), L = SPAZZOLA.lungo, H = SPAZZOLA.alto, GU = col('#ff6b57'), AV = col('#f3e7cc'), OM = col('#a9b3ac');
 for (const [u0, u1] of [[SPAZZOLA.entra + .002, SPAZZOLA.da + .004], [SPAZZOLA.fino - .004, .998]]) { const n = 34, S = Array.from({ length: n + 1 }, (_, i) => { const u = lerp(u0, u1, i / n),
   w = mezzaSpazzola(u), y = altaSpazzola(u), x = u * L, b = Math.min(.07, y * .5); return [[x, 0, -w - .03], [x, y - b, -w], [x, y, -w + b], [x, y, w - b], [x, y - b, w], [x, 0, w + .03]]; });
   const cima = i => { const u = lerp(u0, u1, i / n), k = Math.abs(((u - (u0 < .5 ? 0 : u0)) * L / .62) % 1) < .2 && altaSpazzola(u) > .1; return k ? OM : AV; };
   pelle(FL, m, S, (i, j) => j === 0 || j === 5 ? scala(OM, .62) : j === 1 || j === 4 ? scala(AV, 1.06) : cima(i), false);
   const t = u0 < .5 ? n : 0, Q = S[t].map(p => FL.v3(m, p)); for (let k = 1; k < 5; k++) t ? FL.tri(Q[0], Q[k + 1], Q[k], scala(OM, .8)) : FL.tri(Q[0], Q[k], Q[k + 1], scala(OM, .8)); }
 // le due guide: cordoncini di gomma corallo che si stringono fino al manico
 for (const s of [-1, 1]) { const P = Array.from({ length: 16 }, (_, i) => { const u = lerp(SPAZZOLA.entra + .008, SPAZZOLA.stretta + .012, i / 15); return [u * L, altaSpazzola(u) + .13, s * (mezzaSpazzola(u) + .02)]; });
   FL.da(m, tubo(P, .16, 44, 10), GU, { ao: .85, su: 1.1 }); for (const q of [P[0], P[15]]) FL.da(su(m, ...q), palla(.16, .16, .16, 10, 8), GU); }
 const A = SPAZZOLA.da - .012, B = SPAZZOLA.fino + .012, n = 120, mezza = t => { const w = t < .27 ? 1.12 + .07 * smooth(t / .27) : t < .49 ? 1.19 : t < .76 ? 1.19 - .13 * smooth((t -
   .49) / .27) : 1.06 + .1 * smooth((t - .76) / .1), c = .95 / ((B - A) * L), k = t < c ? (c - t) / c : t > 1 - c ? (t - 1 + c) / c : 0; return w * Math.sqrt(Math.max(.0004, 1 - k * k)); };
 const VE = col('#16b0b4'), VS = col('#0c7f8e'), CH = col('#8fe3da'), BI = col('#dff5f2'), GO = col('#114a5c');
 const S = Array.from({ length: n + 1 }, (_, i) => { const t = i / n, w = mezza(t), x = lerp(A, B, t) * L, g = .62; return [[-1, -.42], [-.92, -.13], [-.76, 0], [0, 0], [.76, 0], [.92, -.13],
   [1, -.42], [.8, -g], [0, -g - .06], [-.8, -g]].map(([k, y]) => [x, H + y * Math.min(1, w * 2), k * w]); });
 const tinta = t => t > .765 ? BI : t > .56 ? CH.map((v, i) => lerp(VE[i], v, smooth((t - .56) / .05))) : VE;
 pelle(FL, m, S, (i, j) => { const t = i / n, c = tinta(t); return j > 6 ? scala(c, .34) : j === 0 || j === 6 ? scala(c, t > .6 ? .7 : .6) : j === 1 || j === 5 ? scala(c, 1.12) : c; });
 const x = t => lerp(A, B, t) * L; // la presa di gomma con le costole chiare
 FO.da(su(m, x(.29), H + .002, 0), mattone(x(.5) - x(.08), 1.5, .012, .72, .004, 10), GO); for (let i = 0; i < 11; i++) { const u = .23 + i * .032, X = u * L; FL.da(su(m, X, H - .05,
   0, .16), mattone(.2, 1.08 - .22 * Math.abs(i - 5) / 5, .1, .1, .04, 5), i % 2 ? col('#5fe0d6') : col('#9cf3e6')); }
 FL.da(su(m, x(.62), H + .002, 0), new T.CircleGeometry(.42, 5).rotateX(-Math.PI / 2).scale(3.4, 1, .62), col('#fbffff'));
 // le setole: ciuffi corti e fitti, blu fuori e bianchi dentro
 const s0 = SETOLE.da * L, s1 = SETOLE.fino * L, nx = 11, BL = col('#159fc4'), CE = col('#8fe9e6'); FO.da(su(m, (s0 + s1) / 2, H - .02, 0), mattone(s1 - s0 + .1, 1.72, .04, .8, .01, 8), col('#8fc9d2'));
 for (let i = 0; i < nx; i++) for (let j = -3; j <= 3; j++) { const X = lerp(s0 + .16, s1 - .16, i / (nx - 1)), Z = j * .24 + (i % 2 ? .06 : -.06), k = Math.hypot((i / (nx - 1) - .5) * 2.05, j / 3.3);
   if (k > 1.12) continue; FO.cil(su(m, X, H, Z), .085, .075, SETOLE.alte - (k > .75 ? 0 : .012), 7, k > .75 ? BL : (i + j) % 2 ? BIANCO : CE, { ao: .7, su: 1.15 }); }
}

// --- l'asciugamano piegato sul labbro del lavabo: si sale sul bordo arrotolato e si salta. Rosso, con due righe color crema e la frangia
function telo({ metti }) {
 const { l, w, lancio } = TELO, R = col('#e8433f'), RS = col('#b92a34'), CR = col('#ffe9cf'), nv = 26, pr = [], piega = .17;
 // profilo lungo `u`: [u, quota sopra il tessuto, tratto]; dopo il bordo arrotolato si scende sullo strato di sotto
 for (let i = 0; i <= 40; i++) pr.push([lerp(-l / 2, lancio - .32, i / 40), 0]); for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI * .5; pr.push([lancio - .32 + Math.sin(a) * .34, -.34 *
   (1 - Math.cos(a))]); } pr.push([lancio + .02, -.6]); for (let i = 0; i <= 10; i++) pr.push([lerp(lancio + .06, l / 2, i / 10), 0]);
 const p = [], uv = [], c = [], ix = [], base = altoTelo(lancio - .34, 0); pr.forEach(([u, d], i) => { for (let j = 0; j <= nv + 4; j++) {
   const k = clamp((j - 2) / nv, 0, 1), v = (k - .5) * w, sotto = j < 1 || j > nv + 3, fianco = j < 2 || j > nv + 2, o = fuoriDa(TELO, u, v * (fianco ? 1.008 : 1)), g = conca(o.x, o.z);
   const dopo = u > lancio, alto = dopo && d === 0 ? altoTelo(u, v) : d < 0 && u > lancio - .34 ? Math.max(g + .1, altoTelo(lancio - .34, v) + d) : altoTelo(u, v);
   p.push(o.x, sotto ? g + .01 : fianco ? alto - .1 : alto, o.z); uv.push(u * .55, v * .55 + (sotto ? .2 : fianco ? .1 : 0));
   const riga = [[-2.75, .11], [-2.42, .2], [2.6, .16]].some(([q, m]) => Math.abs(u - q) < m), ombra = (sotto ? .45 : fianco ? .8 : 1) * (dopo && d === 0 && u < lancio + .5 ? lerp(.5, 1,
     (u - lancio) / .5) : 1); c.push(...scala(riga ? CR : (d < -.1 ? RS : R), ombra)); } if (i) { const q = nv + 5; for (let j = 0; j < q - 1; j++) { const A = (i - 1) * q + j, B = A + q;
       ix.push(A, A + 1, B, A + 1, B + 1, B); } } });
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('color',
   new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals(); const t = Arte.riccioli(); metti(g, new T.MeshStandardMaterial({ vertexColors: true, map: t, bumpMap: t,
     bumpScale: 1.6, roughness: 1, side: T.DoubleSide }));
 const f = new Fab, N = 60; for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const v = (i / (N - 1) - .5) * (w - .16), u = s * (l / 2 + .1), o = fuoriDa(TELO, u, v), y = conca(o.x, o.z);
   f.da(mat(o.x, y + .05, o.z, -TELO.a + (caso() - .5) * .5), new T.BoxGeometry(.3, .045, .06), scala(CR, .8 + caso() * .25)); } metti(f.geo(), new T.MeshStandardMaterial({
     vertexColors: true, roughness: 1 })); void piega; void base;
}

const conTrama = F => { const g = F.geo(); g.setAttribute('uv', new T.Float32BufferAttribute(F.uv, 2)); return g; };
function spugna({ FO, metti }) {
 const G = col('#ffc92e'), V = col('#1f9c63'), f = new Fab; adagia(FO, SPUGNA, SPUGNA.h, [[0, .34, V], [.34, .98, G]], { r: .55, n: 20 });
 adagia(f, { ...SPUGNA }, SPUGNA.h + .006, [[.97, .98, G]], { r: .55, n: 20, uv: true }); metti(conTrama(f), new T.MeshStandardMaterial({ map: Arte.spugna(), roughness: .95 }), { ombra: false });
}
function cotone({ FO }) { dischetto(FO, COTONE[0]); dischetto(FO, COTONE[2]); }

// --- traguardo a scacchi, pozza d'acqua, cotton fioc
function piccole({ W, FO, FL, metti }) {
 const a = PARTENZA, l = .5, B = col('#fbffff'), N = col('#16283a'), c = Math.cos(a.a), s = Math.sin(a.a), P = (u, v, y = .012) => [a.x + u * c - v * s, y, a.z + u * s + v * c];
 for (let i = 0; i < 2; i++) for (let j = 0; j < 10; j++) { const u = (i - .5) * l, v = (j - 4.5) * l, q = l / 2; FO.quad(P(u - q, v + q), P(u + q, v + q), P(u + q, v - q), P(u - q, v - q), (i + j) % 2 ? B : N); }
 for (const v of [-1, 1]) { const [x, , z] = P(0, v * 3.05); FL.da(mat(x, 0, z, -a.a), mattone(1.3, .42, .22, .2, .08), col('#ffb52e')); }
 fioc(FL, qui(FIOC), FIOC); fioc(FL, qui(FIOC2), FIOC2, col('#4bb8ee'));
 const n = 64, p = [], ix = [], G = [[0, .045], [.7, .043], [.9, .034], [.98, .014], [1, .004]]; G.forEach(([k, h], j) => { for (let i = 0; i < n; i++) { const b = i / n * TAU, r = k * (1 + .09 * Math.sin(b * 3 +
   .7) + .055 * Math.cos(b * 5)), e = fuoriDa(POZZA, Math.cos(b) * r * POZZA.l / 2, Math.sin(b) * r * POZZA.w / 2); p.push(e.x, h, e.z); if (j) { const A = (j - 1) * n + i, C = (j - 1) * n + (i + 1) % n;
     ix.push(A, A + n, C, C, A + n, C + n); } } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix.reverse()); g.computeVertexNormals();
 metti(g, W.mPozza = new T.MeshPhysicalMaterial({ color: '#4fcdea', transparent: true, opacity: .62, roughness: .04, clearcoat: 1, envMapIntensity: 1.6, depthWrite: false }), { ombra: false }).renderOrder = 1;
}

// --- le due saponette: ovali, lucide, con un incavo e la schiuma attorno
function saponi({ FL, W, metti }) {
 const V = [[col('#ff9fbd'), col('#ffd3e0')], [col('#ffcf45'), col('#fff0a8')]], b = new Fab; SAPONI.forEach((o, i) => { const { r, h } = o, m = mat(o.x, 0, o.z, i ? .2 : -.15), g = palla(r, h * .5, r * .84,
   36, 18), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k) / (h * .5), t = Math.sign(y) * Math.abs(y) ** .55, x = p.getX(k), z = p.getZ(k), q = Math.hypot(x / r, z / (r *
     .84)), e = q > .02 ? Math.min(1.35, 1 / Math.max(.62, q) ** .55) : 1, s = Math.min(1, q * e) / (q || 1); const f = Math.exp(-((q / .52) ** 4)) * .07 * (y > 0); p.setXYZ(k, x * s, t * h * .5 - f * h, z * s); }
   g.computeVertexNormals(); FL.da(su(m, 0, h * .5, 0), g, V[i][0], { ao: .68, su: 1.1 }); FL.da(su(m, 0, h * .945, 0), new T.TorusGeometry(r * .5, .045, 7, 40).rotateX(Math.PI / 2).scale(1, 1, .84), V[i][1]);
   for (let k = 0; k < 16; k++) { const a = caso() * TAU, d = r * (.96 + caso() * .22), q = .07 + caso() * .17; b.da(mat(o.x + Math.cos(a) * d, 0, o.z + Math.sin(a) * d * .88), new T.SphereGeometry(q, 10, 5, 0,
     TAU, 0, Math.PI / 2), [1, 1, 1]); } });
 W.mSchiumina = materialeBolle({ velo: .3 }); metti(b.geo(), W.mSchiumina, { ombra: false, riceve: false }).renderOrder = 3;
}

// Una fascia di etichetta attorno a un flacone: `raggi(k)` = [rx, rz] a frazione k dell'altezza. Guarda verso la telecamera.
function fascia(metti, m, raggi, y0, y1, arco, trama, storta = 0, esp = 1) {
 const n = 26, q = 8, p = [], uv = [], ix = []; for (let j = 0; j <= q; j++) for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + storta - (i / n - .5) * arco, [rx, rz] = raggi(j / q), c = Math.cos(a), s = Math.sin(a);
   const v = new T.Vector3(Math.sign(c) * Math.abs(c) ** esp * rx * 1.012, lerp(y0, y1, j / q), Math.sign(s) * Math.abs(s) ** esp * rz * 1.012).applyMatrix4(m); p.push(v.x, v.y, v.z); uv.push(i / n, j / q);
   if (i && j) { const D = j * (n + 1) + i, C = D - n - 1; ix.push(C - 1, D, C, C - 1, D - 1, D); } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute(
     'uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix.reverse()); g.computeVertexNormals(); metti(g, new T.MeshStandardMaterial({ map: trama, roughness: .35, side: T.DoubleSide }), { ombra: false });
}
// --- i tre flaconi della mappa: rosso con l'arancia, viola a pompetta con la goccia, il tubetto verde in piedi sul tappo
function flaconi({ FL, FC, metti }) {
 const [A, B, C] = FLACONI; let m = mat(A.x, 0, A.z, .1), r = 2.2; const R = col('#ef3b2f'), RS = col('#0f3d4f');
 FL.tornio(m, [[0, 0], [r * .88, 0], [r, .22], [r * 1.02, 1.2], [r, 3.6], [r * .92, 4.3], [r * .66, 4.95], [r * .5, 5.15], [r * .46, 5.3]], 44, R, { ao: .66, su: 1.08 });
 FL.tornio(m, [[r * .52, 5.2], [r * .56, 5.28], [r * .56, 6.15], [r * .5, 6.32], [0, 6.34]], 32, (x, y, z) => scala(RS, .9 + .5 * (Math.sin(Math.atan2(z, x) * 20) > 0) * (y < 6.2)), { ao: .7, su: 1.2 });
 fascia(metti, m, k => [r * (1.02 - .02 * k), r * (1.02 - .02 * k)], 1.05, 3.45, 2.5, Arte.etichetta('arancia'));
 m = mat(B.x, 0, B.z, -.1); r = 1.95; const V = col('#7a45d6'), GR = col('#eef1f8');
 FL.tornio(m, [[0, 0], [r * .92, 0], [r * 1.02, .2], [r * 1.02, 3.3], [r * .96, 3.75], [r * .6, 4.2], [r * .4, 4.3]], 44, V, { ao: .62, su: 1.12 }); FL.tornio(m, [[r * .45, 4.24], [r * .47, 4.3], [r * .47,
   4.72], [r * .4, 4.8], [0, 4.8]], 28, GR, { ao: .7 }); FC.cil(m, .17, .17, .75, 14, CROMO, { y0: 4.75 }); FL.da(su(m, 0, 5.5, 0), mattone(.98, .98, .5, .3, .12), GR);
 FL.da(m, tubo([[0, 5.78, .1], [-.7, 5.86, .2], [-1.5, 5.8, .36], [-1.72, 5.42, .42]], .19, 18, 10), GR); fascia(metti, m, () => [r * 1.02, r * 1.02], .9, 3.05, 2.5, Arte.etichetta('goccia'));
 // il tubetto: la base è un'ellisse, in cima si chiude piatto
 m = mat(C.x, 0, C.z, .18); r = 2; const VE = col('#25b36b'), VT = col('#0d6a5c'), giro = (rx, rz, y) => Array.from({ length: 36 }, (_, i) => { const a = i / 36 * TAU, c = Math.cos(a), s = Math.sin(a); return [
   Math.sign(c) * Math.abs(c) ** .72 * rx, y, Math.sign(s) * Math.abs(s) ** .8 * rz]; });
 FL.da(m, solido(tondo(r * 1.25, r * .95, .8), .95, .1, 6), (x, y, z) => scala(VT, .85 + .35 * (Math.sin(x * 9) > 0)), { ao: .7 }); const S = [[.9, .9, .72], [1, 1.05, .86], [1.6, 1.4, .94], [2.9, 1.72, .84], [4.2, 1.9, .54],
   [5.1, 1.98, .2], [5.25, 2, .1], [5.9, 2, .1]].map(([y, a, b]) => giro(a, b, y)); pelle(FL, m, S, (i, j) => scala(i > 5 ? scala(VE, .72) : VE, .78 + .3 * (i / 7) + (j % 36 > 18 ? .02 : 0)));
 FL.quad(...[S[7][18], S[7][0], S[7][9], S[7][27]].map(q => FL.v3(m, q)), scala(VE, .8)); fascia(metti, m, k => [lerp(1.49, 1.86, k), lerp(.94, .66, k)], 1.95, 3.85, 2.2, Arte.etichetta('foglia'), 0, .76);
}

// --- il pettine corallo coricato, con i denti che si assottigliano
function pettine({ FL }) {
 const o = PETTINE, m = qui(o), C = col('#f0525c'), h = .42, n = 24, L = o.l; FL.da(su(m, 0, 0, -o.w / 2 + .75), mattone(L, 1.5, h, .5, .14), C, { ao: .66, su: 1.12 }); FL.da(su(m, 0, h - .012, -o.w / 2 + .45),
   mattone(L - 1.4, .2, .03, .1, .01), col('#ffc4bd'));
 for (let i = 0; i <= n; i++) { const x = lerp(-L / 2 + .28, L / 2 - .28, i / n), bordo = i === 0 || i === n, l = bordo ? 2.6 : 2.3; FL.prisma(su(m, x, .06, -o.w / 2 + 1.3, Math.PI / 2 * 3), [[0, 0], [l, .05], [l + .08, .14], [l,
   .2], [0, h - .12]], bordo ? .46 : .24, C, { fianco: scala(C, .8), ao: .62 }); }
}

// --- il tubetto di dentifricio con le onde e la stella, il filo di pasta e il tappo blu lì accanto
function dentifricio({ FL, metti }) {
 const o = DENTIFRICIO, m = qui(o), L = o.l, n = 30, q = 40, p = [], uv = [], ix = []; // il corpo: piatto in fondo, tondo alla spalla
 for (let i = 0; i <= n; i++) { const t = i / n, x = (t - .5) * L, b = lerp(.14, 1.32, Math.sin(Math.min(1, t * 1.12) * Math.PI / 2) ** .8), a = lerp(1.98, 1.45, t ** 1.5) * (t > .965 ? 1 - (t - .965) * 9 : 1); for (let j = 0; j <= q;
   j++) { const w = j / q * TAU, c = Math.cos(w), s = Math.sin(w), v = new T.Vector3(x, b + s * b, Math.sign(c) * Math.abs(c) ** .82 * a).applyMatrix4(m); p.push(v.x, v.y, v.z); uv.push(t, (Math.sign(c) * Math.abs(c) ** .82) * -.5 +
     .5); if (i && j) { const D = i * (q + 1) + j, C = D - q - 1; ix.push(C - 1, C, D, C - 1, D, D - 1); } } } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv',
       new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); metti(g, new T.MeshStandardMaterial({ map: Arte.tubetto(), roughness: .28, side: T.DoubleSide }));
 const G = col('#eaf3f7'), X = L / 2, y = 1.3; FL.da(su(m, X - .06, y, 0, 0, 0, -Math.PI / 2), new T.LatheGeometry([[1.12, 0], [1.02, .16], [.62, .38], [.56, .42], [.56, .95], [.46, 1]].map(v => new T.Vector2(...v)), 30), G, { ao: .8 });
 for (let i = 0; i < 3; i++) FL.da(su(m, X + .48 + i * .16, y, 0, 0, Math.PI / 2, Math.PI / 2), new T.TorusGeometry(.57, .045, 6, 26).rotateX(0), scala(G, .8));
 // la pasta: tre fili attorcigliati, uno bianco e due menta
 const asse = [[X + .8, y - .05, 0], [X + 1.5, .72, .1], [X + 2.3, .5, -.7], [X + 3.3, .48, -.9], [X + 4, .48, .1], [X + 4.7, .48, 1], [X + 5.7, .46, .8], [X + 6.3, .44, -.1]];
 FL.da(m, tubo(asse, .46, 70, 14), (x, Y, z) => { const a = Math.sin(x * 2.2 + Math.atan2(z, Y) * 3); return a > .45 ? col('#25cfc4') : a > .3 ? col('#9ff0e8') : BIANCO; }, { ao: .74, su: 1.05 });
 FL.da(su(m, X + 6.3, .44, -.1), palla(.44, .42, .44, 14, 9), BIANCO, { ao: .8 });
 const t = su(m, X - .4, 0, 4.1, .5), B = col('#1f56b8'); FL.tornio(t, [[0, 0], [.86, 0], [.92, .08], [.92, 1.02], [.84, 1.14], [0, 1.14]], 30, (x, Y, z) => scala(B, .82 + .4 * (Math.sin(Math.atan2(z, x) * 16) > 0) * (Y < 1.05)), { ao: .7, su: 1.15 });
}

// --- la pianta grassa nel vaso di coccio: tre giri di foglie carnose
function pianta({ FO, FL }) {
 const m = mat(PIANTA.x, 0, PIANTA.z), K = col('#e8743f'), r = PIANTA.r; FO.tornio(m, [[0, 0], [r * .72, 0], [r * .76, .1], [r * .92, 1.75], [r * 1.04, 1.78], [r * 1.06, 2.45], [r * .94, 2.5], [r * .9, 2.2], [0, 2.2]], 40, (x, y, z) => y > 2.15 &&
   Math.hypot(x, z) < r * .92 ? col('#5a3a2a') : K, { ao: .62, su: 1.1 });
 [[9, .34, 3.5, 1.35], [7, .78, 2.9, 1.2], [5, 1.2, 2.2, 1]].forEach(([n, e, l, w], k) => { for (let i = 0; i < n; i++) { const g = palla(l * .5, .32, w * .5, 18, 12), p = g.attributes.position; for (let j = 0; j < p.count; j++) {
   const t = p.getX(j) / l + .5; p.setY(j, p.getY(j) * (1 - t * .3) + t * t * .85); p.setZ(j, p.getZ(j) * (.62 + 1.1 * Math.sin(Math.min(1, t * 1.25) * Math.PI * .62)) * (t > .85 ? 1 - (t - .85) * 2.4 : 1)); }
   g.computeVertexNormals(); g.translate(l * .5, 0, 0); FL.da(su(m, 0, 2.35 + k * .3, 0, i / n * TAU + k * .45, 0, e), g, (x, y, z) => { const t = x / l, c = t > .92 ? col('#ff9c8a') : Math.abs(z) > w * .42 * (1.1 - t * .4) ? col('#c9f08a') :
     col('#35b56a'); return scala(c, .68 + .42 * t); }); } });
}

// --- tre lampade tonde davanti allo specchio: fanno da semaforo
function lumi({ W, S, FC }) {
 W.semafori = LUMI.map(({ x, z }) => { FC.tornio(mat(x, 0, z), [[0, 0], [.72, 0], [.74, .1], [.34, .2], [.26, .34], [.4, .46], [0, .46]], 28, CROMO, { ao: .75 });
   const g = new T.Mesh(palla(.72, .72, .72, 24, 16), new T.MeshStandardMaterial({ color: '#fff7e2', emissive: '#ffe2a8', emissiveIntensity: .55, roughness: .3 })); g.position.set(x, 1.1, z); g.castShadow = true; S.add(g); return g; });
}
export { caso, solido, ACCIAIO, BLU, RIVA, lungoSpazzola };
