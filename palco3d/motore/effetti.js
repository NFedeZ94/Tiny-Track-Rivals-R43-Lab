// Tutto ciò che nasce e sparisce durante la gara: schizzi, fumo di derapata, segni a terra, fiammate, olio, pinza, scatole dei power-up.
import * as T from 'three';
import { Fab, col, mat, tela } from './fab.js'; import { lerp, smooth, clamp } from './base.js';
const QI = new T.Quaternion(), ASSE = new T.Vector3(0, 0, 1);
const M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), V2 = new T.Vector3(), E = new T.Euler(0, 0, 0, 'YXZ'), UNO = new T.Vector3(1,
  1, 1), C = new T.Color(), X = new T.Vector3(1, 0, 0), ZERO = new T.Matrix4().makeScale(0, 0, 0);
const vuota = (m, n = m.count) => { for (let i = 0; i < n; i++) m.setMatrixAt(i, ZERO); m.instanceMatrix.needsUpdate = true; return m; };

export function creaEffetti(W, { quota, tracce = null } = {}) {
 const { S } = W, metti = (g, mt, n, o = {}) => { const m = new T.InstancedMesh(g, mt, n); m.frustumCulled = false; Object.assign(m, o); vuota(m);
   S.add(m); return m; };
 // --- cubetti che schizzano
 const NP = 200, pa = Array.from({ length: NP }, () => ({ v: 0 })), pg = metti(new T.BoxGeometry(.1, .1, .1), new T.MeshBasicMaterial(), NP);
   let pi = 0, viviP = false; for (let i = 0; i < NP; i++) pg.setColorAt(i, C.set('#fff'));
 const schizzi = (x, y, z, n, c, f = 4, su = 4, k = 1) => { for (let j = 0; j < n; j++) {
   const p = pa[pi = (pi + 1) % NP], a = Math.random() * 6.283, r = Math.random() * f; Object.assign(p, {
   x, y, z, a: Math.cos(a) * r, b: su * (.4 + Math.random()), c: Math.sin(a) * r, v: .55 + Math.random() * .4, s: .6 + Math.random() });
   pg.setColorAt(pi, C.set(c).multiplyScalar(k)); } pg.instanceColor.needsUpdate = true; };
 // --- nuvolette: palline che crescono e si ritirano, come nei cartoni
 const NF = 56, fu = Array.from({ length: NF }, () => ({ t: 1 })), fg = metti(new T.IcosahedronGeometry(1, 1), new T.MeshStandardMaterial({
   color: '#fffaf2', roughness: 1, emissive: '#fff1de', emissiveIntensity: .28, transparent: true, opacity: .8, depthWrite: false }), NF, {
   renderOrder: 5 }); let fi = 0, viviF = false;
 const nuvola = (x, y, z, vx, vz, r = .2, dura = .55) => { Object.assign(fu[fi = (fi + 1) % NF], {
   x, y, z, vx, vz, r: r * (.8 + Math.random() * .5), t: 0, d: dura * (.8 + Math.random() * .4) }); };
 // --- segni a terra: due strisce per auto, le più vecchie lasciano il posto alle nuove
 const NT = 1300, tr = metti(new T.PlaneGeometry(.5, .11).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({
   transparent: true, opacity: tracce?.opaco ?? .32, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), NT, { renderOrder: 1 });
   let ti = 0; for (let i = 0; i < NT; i++) tr.setColorAt(i, C.set('#fff'));
 function lascia(c) {
  const cl = c.aria || c.cade || Math.abs(c.speed) < 20 ? null : tracce?.colore(c); if (!cl) { c.tx = null; return; }
  if (c.tx != null && Math.hypot(c.rx - c.tx, c.rz - c.tz) < .4) return;
    const verso = c.tx == null ? c.ra : Math.atan2(c.rz - c.tz, c.rx - c.tx), salta = c.tx == null; c.tx = c.rx; c.tz = c.rz; if (salta) return;
  for (const s of [.2, -.2]) for (const l of c.deriva > .12 ? [-.34] : [-.1]) {
    const x = c.rx + Math.cos(c.ra) * l - Math.sin(c.ra) * s, z = c.rz + Math.sin(c.ra) * l + Math.cos(c.ra) * s; ti = (ti + 1) % NT;
    tr.setMatrixAt(ti, M.compose(V.set(x, quota(x, z) + .025, z), Q.setFromEuler(E.set(0, -verso, 0)), UNO)); tr.setColorAt(ti, C.set(cl)); }
  tr.instanceMatrix.needsUpdate = tr.instanceColor.needsUpdate = true;
 }
 // --- turbo: due fiamme dallo scarico
 const gf = new T.ConeGeometry(.1, 1, 9).rotateZ(Math.PI / 2).translate(-.5, 0, 0), f1 = metti(gf, new T.MeshBasicMaterial({
   color: new T.Color('#ff7a1e').multiplyScalar(1.7), transparent: true, opacity: .92, depthWrite: false }), 16, {
   renderOrder: 5 }), f2 = metti(gf, new T.MeshBasicMaterial({ color: new T.Color('#fff0a8').multiplyScalar(1.6) }), 16, { renderOrder: 6 });
 // --- olio: macchia nera e lucida, con un filo iridescente
 const NO = 14, go = (() => { const n = 40, a = 5, p = [0, .035, 0], ix = []; for (let k = 1; k <= a; k++) for (let i = 0; i < n; i++) {
   const b = i / n * 6.2832, t = k / a, r = t * (1 + .10 * Math.sin(b * 3 + 1) + .07 * Math.sin(b * 5 + .4));
   p.push(Math.cos(b) * r, .035 * Math.sqrt(Math.max(0, 1 - t ** 5)), Math.sin(b) * r * .86);
   const q = 1 + (k - 1) * n + i, q2 = 1 + (k - 1) * n + (i + 1) % n; if (k === 1) ix.push(0, q2, q); else ix.push(q - n, q2 - n, q, q2 - n, q2, q); }
   const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals();
   return g; })();
 const ol = metti(go, new T.MeshPhysicalMaterial({ color: '#14101c', roughness: .08, metalness: .25, clearcoat: 1, clearcoatRoughness: .05,
   iridescence: 1, iridescenceIOR: 1.6 }), NO, { renderOrder: 1, receiveShadow: true });
 // --- pinza: cavo teso e tre artigli
 const cavo = metti(new T.CylinderGeometry(.035, .035, 1, 7).rotateZ(Math.PI / 2).translate(.5, 0, 0), new T.MeshStandardMaterial({
   color: '#59636e', roughness: .35, metalness: .7 }), 8, { castShadow: true });
 const ga = new Fab(); ga.da(mat(0, 0, 0), new T.CylinderGeometry(.11, .13, .16, 10).rotateZ(Math.PI / 2), col('#f2b233'));
   for (const a of [0, 2.094, 4.189]) { const m = new T.Matrix4().makeRotationX(a);
   ga.da(m.clone().multiply(mat(.12, .1, 0, 0, 0, .5)), new T.BoxGeometry(.2, .05, .07), col('#cfd6de'));
   ga.da(m.clone().multiply(mat(.26, .12, 0, 0, 0, -.5)), new T.BoxGeometry(.14, .045, .06), col('#cfd6de')); }
 const pinza = metti(ga.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .3, metalness: .4 }), 8, { castShadow: true });
 // --- scatole dei power-up: il cubo azzurro del gioco, ora vero
 const faccia = c => new T.MeshStandardMaterial({ roughness: .28, metalness: .1, map: tela(128, 128, x => { x.fillStyle = '#ffe27a';
   x.fillRect(0, 0, 128, 128); x.fillStyle = c; x.fillRect(7, 7, 114, 114); x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(7, 7, 114, 40);
   x.font = '900 84px "Arial Black",Impact,system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 16;
   x.strokeStyle = '#12264f'; x.strokeText('?', 64, 70); x.fillStyle = '#fff1b0'; x.fillText('?', 64, 70); }) });
 const F = ['#1478c8', '#1a5fc0', '#4fd4f2'].map(faccia), ms = [F[0], F[1], F[2], F[1], F[0], F[1]], gs = new T.BoxGeometry(.54, .54, .54),
   alone = new T.MeshBasicMaterial({ map: W.sfTondo, color: '#1d3f8a', transparent: true, opacity: .5, depthWrite: false }); for (const m of ms) {
   m.emissive = new T.Color('#1b4f9a'); m.emissiveIntensity = .22; }
 const scatole = Array.from({ length: 6 }, () => { const g = new T.Group(), m = new T.Mesh(gs, ms), o = new T.Mesh(new T.PlaneGeometry(1.1,
   .9).rotateX(-Math.PI / 2), alone); m.castShadow = true; o.renderOrder = 3; g.add(m, o); g.visible = false; g.userData = { m, o, k: 1, su: true };
   S.add(g); return g; });

 // `s` = { cars, olio, scatole } già tradotti in unità; `dt` in secondi
 function anima(s, dt, t) {
  if (viviP || pa.some(p => p.v > 0)) { viviP = false; for (let i = 0; i < NP; i++) { const p = pa[i]; if (p.v > 0) { viviP = true; p.v -= dt * 1.4;
    p.b -= 15 * dt; p.x += p.a * dt; p.y += p.b * dt; p.z += p.c * dt;
    pg.setMatrixAt(i, M.compose(V.set(p.x, p.y, p.z), Q.setFromEuler(E.set(p.v * 9, p.v * 7, 0)), V2.setScalar(Math.max(.01, p.v) * p.s))); }
    else pg.setMatrixAt(i, ZERO); } pg.instanceMatrix.needsUpdate = true; }
  if (viviF || fu.some(p => p.t < 1)) { viviF = false; for (let i = 0; i < NF; i++) { const p = fu[i]; if (p.t < 1) { viviF = true; p.t += dt / p.d;
    p.x += p.vx * dt; p.z += p.vz * dt; p.y += dt * .55; const a = Math.exp(-dt * 3); p.vx *= a; p.vz *= a;
    const r = p.r * (p.t < .35 ? smooth(p.t / .35) : 1 - smooth((p.t - .35) / .65));
    fg.setMatrixAt(i, r > .004 ? M.compose(V.set(p.x, p.y + r * .5, p.z), Q.identity(), V2.set(r, r * .86, r)) : ZERO); }
    else fg.setMatrixAt(i, ZERO); } fg.instanceMatrix.needsUpdate = true; }
  let nf = 0, nc = 0;
  for (const c of s.cars) {
   lascia(c);
   if (c.deriva > .16 && c.speed > 95 && !c.aria && !c.cade && dt > 0) { c.fuma = (c.fuma || 0) + dt * (14 + 26 * clamp(c.deriva, 0, .7));
     while (c.fuma > 1) { c.fuma--; const l = Math.random() > .5 ? .2 : -.2, x = c.rx - Math.cos(c.ra) * .4 - Math.sin(c.ra) * l,
     z = c.rz - Math.sin(c.ra) * .4 + Math.cos(c.ra) * l; nuvola(x, c.rh + .05, z, c.vxu * .22 + (Math.random() - .5),
     c.vzu * .22 + (Math.random() - .5), .13 + .16 * clamp(c.deriva, 0, .8), .5); } }
   if (c.turbo > 0 && nf < 8) { const g = 1 + .25 * Math.sin(t * 61 + c.id), k = smooth(Math.min(1, c.turbo * 5)); for (const l of [.13, -.13]) {
     const x = c.rx - Math.cos(c.ra) * c.lungo * .48 - Math.sin(c.ra) * l, z = c.rz - Math.sin(c.ra) * c.lungo * .48 + Math.cos(c.ra) * l;
     Q.setFromEuler(E.set(0, -c.ra, c.bec || 0)); f1.setMatrixAt(nf * 2 + (l > 0 ? 0 : 1), M.compose(V.set(x, c.rh + .2, z), Q, V2.set(.95 * g * k,
     1.15, 1.15))); f2.setMatrixAt(nf * 2 + (l > 0 ? 0 : 1), M.compose(V, Q, V2.set(.5 * g * k, .62, .62))); } nf++;
     if (dt > 0 && Math.random() < .5) nuvola(c.rx - Math.cos(c.ra) * 1.1, c.rh + .16, c.rz - Math.sin(c.ra) * 1.1, 0, 0, .12, .4); }
   if (c.preda && nc < 8) { const a = V.set(c.rx + Math.cos(c.ra) * c.lungo * .46, c.rh + .24, c.rz + Math.sin(c.ra) * c.lungo * .46).clone(),
     b = V2.set(c.preda.rx - Math.cos(c.preda.ra) * c.preda.lungo * .46, c.preda.rh + .24,
     c.preda.rz - Math.sin(c.preda.ra) * c.preda.lungo * .46).clone(), l = a.distanceTo(b); if (l > .05) {
     Q.setFromUnitVectors(X, b.clone().sub(a).normalize()); cavo.setMatrixAt(nc, M.compose(a, Q, new T.Vector3(l, 1, 1)));
     pinza.setMatrixAt(nc, M.compose(b, Q, UNO)); nc++; } }
  }
  for (const [m, n, k] of [[f1, nf * 2, 16], [f2, nf * 2, 16], [cavo, nc, 8], [pinza, nc, 8]]) { if (n || m.usati) { for (let i = n; i < k;
    i++) m.setMatrixAt(i, ZERO); m.instanceMatrix.needsUpdate = true; } m.usati = n; m.visible = n > 0; }
  const no = Math.min(NO, s.olio.length); if (no || ol.usati) { for (let i = 0; i < NO; i++) { const o = s.olio[i]; if (i < no) {
    const k = Math.min(smooth(o.eta / .22), smooth(o.resta / .8)) * o.r;
    Q.setFromEuler(E.set(0, o.fase, 0)); if (o.pende) Q.premultiply(QI.setFromAxisAngle(ASSE, o.pende)); // su un ponte inarcato la macchia segue la pendenza
    ol.setMatrixAt(i, k > .01 ? M.compose(V.set(o.x, (o.y ?? quota(o.x, o.z)) + .018, o.z), Q, V2.set(k, 1, k)) : ZERO); }
    else ol.setMatrixAt(i, ZERO); } ol.instanceMatrix.needsUpdate = true; } ol.usati = no; ol.visible = no > 0;
  scatole.forEach((g, i) => { const p = s.scatole[i], u = g.userData; g.visible = !!p; if (!p) return; const su = p.pronta; if (su && !u.su) u.k = 0;
    if (!su && u.su && dt > 0) { schizzi(p.x, .55, p.z, 14, '#58d6f4', 3.4, 4, 1.2); schizzi(p.x, .55, p.z, 8, '#ffe27a', 3, 4, 1.2); } u.su = su;
    u.k = clamp(u.k + dt * 4.5, 0, 1); const k = su ? smooth(u.k) : 0, y = quota(p.x, p.z); g.visible = k > .01; g.position.set(p.x, y, p.z);
    u.m.position.y = .52 + Math.sin(t * 3.3 + p.fase) * .07; u.m.rotation.y = t * 1.9 + p.fase;
    u.m.scale.setScalar(k * (1 + .12 * Math.sin(Math.PI * k))); u.o.position.y = .03; u.o.scale.setScalar(k); });
 }
 function azzera() { for (const p of pa) p.v = 0; for (const p of fu) p.t = 1; viviP = viviF = true; vuota(tr); ti = 0; for (const g of scatole) {
   g.userData.k = 1; g.userData.su = true; } }
 return { schizzi, nuvola, anima, azzera, mostra(v) { for (const m of [f1, f2, cavo, pinza, ol]) m.visible = v; for (const g of scatole) g.visible = v; } };
}
