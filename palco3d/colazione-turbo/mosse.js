// Le cose che si muovono a comando: brocca e getto di latte, zollette che si sciolgono, lama che fa da molla.
// Qui solo aspetto: quando e dove succedono lo decide il gioco.
import * as T from 'three';
import { Fab, col, mat, tela } from '../motore/fab.js'; import { clamp, lerp, smooth } from '../motore/base.js';
import { stoffa, LATTIERA, COLTELLO } from './pista.js';
const TAU = Math.PI * 2, V = new T.Vector3(), V2 = new T.Vector3(), M4 = new T.Matrix4(), Q4 = new T.Quaternion(), E4 = new T.Euler();

// Macchia liquida stesa sulla tovaglia: segue le pieghe, si allarga e si ritira. Con `foro` diventa un anello.
export class Chiazza {
 constructor(S, materiale, { onde = .08, spesso = .07, foro = 0, giri = 6, alza = .02, ordine = 1 } = {}) {
  const n = 72, ix = []; Object.assign(this, { n, giri, onde, spesso, foro, alza, p: new Float32Array((giri + 1) * n * 3) });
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
    p[o++] = stoffa(x, z) + this.alza + this.spesso * gonfia * Math.sqrt(Math.max(0, 1 - t ** 6)); p[o++] = z; } }
  const g = this.m.geometry; g.attributes.position.needsUpdate = true; g.computeVertexNormals();
 }
 via() { this.m.visible = false; }
}

// Filo di latte: una parabola dal becco al punto d'arrivo. `da` e `a` (0-1) dicono quale tratto esiste già o ancora.
export class Getto {
 constructor(S, materiale) {
  const n = this.n = 16, l = this.l = 9, ix = []; this.p = new Float32Array((n + 1) * l * 3); this.q = new Float32Array(this.p.length);
  for (let k = 0; k < n; k++) for (let i = 0; i < l; i++) { const a = k * l + i, b = k * l + (i + 1) % l; ix.push(a, a + l, b, b, a + l, b + l); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.BufferAttribute(this.q, 3)); g.setIndex(ix); this.m = new T.Mesh(g, materiale); Object.assign(this.m, {
    frustumCulled: false, castShadow: true, visible: false }); S.add(this.m);
 }
 versa(P, Q, da, a, t) {
  this.m.visible = a > da + .01; if (!this.m.visible) return; const { n, l, p, q }
    = this, dx = Q.x - P.x, dz = Q.z - P.z, D = Math.hypot(dx, dz) || 1, lx = -dz / D, lz = dx / D; let o = 0;
  for (let k = 0; k <= n; k++) { const u = lerp(da, a, k / n), x = P.x + dx * u, z = P.z + dz * u, y = lerp(P.y, Q.y, u * u) + .25 * u * (1 - u),
    r = (.2 - .07 * u + .03 * Math.sin(u * 14 - t * 22)) * (k === 0 && da > 0 || k === n && a < 1 ? .15 : 1);
   for (let i = 0; i < l; i++) { const b = i / l * TAU, nx = lx * Math.cos(b) + dx / D * Math.sin(b), nz = lz * Math.cos(b) + dz / D * Math.sin(b);
     p[o] = x + nx * r; q[o++] = nx; p[o] = y; q[o++] = .2; p[o] = z + nz * r; q[o++] = nz; } }
  this.m.geometry.attributes.position.needsUpdate = this.m.geometry.attributes.normal.needsUpdate = true;
 }
}

// Brocca del latte: si volta verso il punto scelto, trema, si inclina sul bordo della base e versa.
export function brocca(W) {
 const BIANCO = col('#fffaf0'), BLU = col('#2f6fc4'), f = new Fab, k = .92 / .95, r = new T.Group(), giu = new T.Group(), corpo = new T.Group(),
   becco = new T.Object3D();
 // corpo al tornio, poi l'orlo si tira in fuori da un lato: è il becco
 const prof = [[0, 0], [.62, 0], [.72, .06], [.9, .56], [.95, .78], [.955, .82], [.965, 1.04], [.96, 1.08], [.9, 1.4], [.76, 1.86], [.7, 2.16], [.73,
   2.36], [.8, 2.52], [.83, 2.6], [.78, 2.63], [.68, 2.4], [.62, 2.16], [.68, 1.86], [.8, 1.3], [0, 1.25]], n = 44,
   g = new T.LatheGeometry(prof.map(q => new T.Vector2(Math.max(1e-4, q[0]), q[1])), n), q = g.attributes.position, no = g.attributes.normal;
 for (let i = 0; i < q.count; i++) { const x = q.getX(i), y = q.getY(i), z = q.getZ(i), b = Math.exp(-((Math.atan2(z,
   x) / .4) ** 2)) * smooth((y - 1.75) / .8); q.setXYZ(i, x + .36 * b, y + .07 * b, z * (1 - .18 * b)); } g.computeVertexNormals(); for (let j = 0;
   j < prof.length; j++) { const o = n * prof.length + j, a = [no.getX(j) + no.getX(o), no.getY(j) + no.getY(o), no.getZ(j) + no.getZ(o)],
   l = Math.hypot(...a) || 1; for (const i of [j, o]) no.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); }
 f.da(mat(0, 0, 0, 0, 0, 0, k), g, (x, y) => y > .8 && y < 1.06 || y > 2.55 ? BLU : BIANCO, { ao: .82, su: 1.04 });
   f.da(mat(-.9 * k, 1.5 * k, 0), new T.TorusGeometry(.52, .11, 10, 20, Math.PI * 1.15).rotateZ(Math.PI * .42), BLU);
 const m = new T.Mesh(f.geo(), W.mat.lucido), l = new T.Mesh(new T.CircleGeometry(.64, 28).rotateX(-Math.PI / 2), W.mLatte);
   m.castShadow = m.receiveShadow = true; l.position.y = 2.1; m.material = W.mBrocca;
 corpo.add(m, l, becco); becco.position.set(1.1, 2.6, 0); corpo.position.x = -.66; giu.position.x = .66; giu.add(corpo); r.add(giu);
   r.position.set(LATTIERA.x, stoffa(LATTIERA.x, LATTIERA.z), LATTIERA.z); r.rotation.y = -.7; W.S.add(r);
 return { r, giu, becco, latte: l };
}

// Due zollette vere: spigoli smussati e grana, così da fuse sembrano ancora zucchero.
export function zollette(W) {
 const s = new T.Shape(), a = .3; s.moveTo(-a, -a - .07); s.lineTo(a, -a - .07); s.quadraticCurveTo(a + .07, -a - .07, a + .07, -a);
   s.lineTo(a + .07, a); s.quadraticCurveTo(a + .07, a + .07, a, a + .07); s.lineTo(-a, a + .07); s.quadraticCurveTo(-a - .07, a + .07, -a - .07, a);
   s.lineTo(-a - .07, -a); s.quadraticCurveTo(-a - .07, -a - .07, -a, -a - .07);
 const g = new T.ExtrudeGeometry(s, { depth: .6, bevelEnabled: true, bevelThickness: .06, bevelSize: .05, bevelSegments: 2,
   curveSegments: 3 }).translate(0, 0, -.3), mt = new T.MeshStandardMaterial({
   color: '#fffdf8', roughness: .85, emissive: '#fff4e0', emissiveIntensity: .1 });
 return [0, 1].map(() => { const m = new T.Mesh(g, mt); m.castShadow = m.receiveShadow = true; m.visible = false; W.S.add(m); return m; });
}

// Coltello da burro appoggiato su un ricciolo di burro: il filo davanti tocca la tovaglia, il dorso sta su.
export function coltello(W) {
 const { a, dir, lungo, largo, alto } = COLTELLO, g = new T.Group(), lama = new T.Group(), s = new T.Shape(), L = largo + .06, H = lungo;
 s.moveTo(L, H * .36); s.lineTo(L, H * .7); s.quadraticCurveTo(L - .16, H, L - .62, H); s.lineTo(.62, H); s.quadraticCurveTo(0, H, 0, H * .62);
   s.quadraticCurveTo(0, H * .1, .52, 0); s.lineTo(L - .55, 0); s.quadraticCurveTo(L - .14, H * .04, L, H * .36);
 const base = new T.Matrix4().makeBasis(new T.Vector3(0, 0, 1), new T.Vector3(1, 0, 0), new T.Vector3(0, 1, 0)), lg = new T.ExtrudeGeometry(s, {
   depth: .05, bevelEnabled: true, bevelThickness: .025, bevelSize: .03, bevelSegments: 2, curveSegments: 12 }).applyMatrix4(base);
 const ml = new T.MeshStandardMaterial({ color: '#dfe6ee', roughness: .16, metalness: .88, envMap: W.S.environment, envMapIntensity: 1.25 }),
   l = new T.Mesh(lg, ml), f = new Fab;
 f.da(mat(H * .53, .05, L + .08, 0), new T.CylinderGeometry(.17, .2, .24, 16).rotateX(Math.PI / 2), col('#cfd6de'));
   f.da(mat(H * .53, .06, L + .62, 0), new T.CapsuleGeometry(.27, .42, 6, 16).rotateX(Math.PI / 2).scale(1.12, .74, 1), col('#c8413c'));
   for (const z of [.46, .82]) f.da(mat(H * .53, .24, L + z, 0), new T.SphereGeometry(.07, 8, 6), col('#f4e3c0'));
 const h = new T.Mesh(f.geo(), W.mat.lucido); for (const m of [l, h]) { m.castShadow = m.receiveShadow = true; lama.add(m); }
   lama.rotation.z = Math.atan2(alto, lungo) - .02; g.add(lama);
 const b = new Fab; b.da(mat(1.24, .12, 1.25, .08), new T.BoxGeometry(.52, .27, 1.2, 3, 2, 3), (x, y) => y > .1 ? [1, .86, .42] : [.96, .74, .26]);
   b.da(mat(1.42, .05, .42, .4), new T.SphereGeometry(.2, 10, 6).scale(1.2, .4, 1), [1, .82, .36]); const bm = new T.Mesh(b.geo(), W.mat.lucido);
   bm.castShadow = bm.receiveShadow = true; g.add(bm);
 const luccica = new T.Sprite(new T.SpriteMaterial({ map: W.sfTondo, transparent: true, opacity: 0, blending: T.AdditiveBlending,
   depthWrite: false })); luccica.renderOrder = 6; lama.add(luccica);
 g.position.set(a.x, stoffa(a.x, a.z) + .01, a.z); g.rotation.y = -Math.atan2(dir[1], dir[0]); W.S.add(g); return {
   lama, luccica, riposo: lama.rotation.z, largo: L, lungo: H };
}

// Muove tutto secondo lo stato della gara. Chiamata a ogni quadro.
export function muovi(W, g, t, app) {
 const { brocca: B, getto, latte, zucchero, avviso, ombra, cubi, lama, grani, orloL, orloZ } = W.mosse, L = g.latte, Z = g.zucchero;
 // latte: 2 s di avviso (si volta, trema, si inclina), poi versa per 2,4 s; la macchia resta finché non si asciuga
 if (L) {
  const verso = -Math.atan2(L.z - LATTIERA.z, L.x - LATTIERA.x), e = L.eta;
    B.r.rotation.y += Math.atan2(Math.sin(verso - B.r.rotation.y), Math.cos(verso - B.r.rotation.y)) * .16;
  const piega = smooth((e - 1.05) / .75) * (1 - smooth((e - 4.4) / .8)),
    trema = e < 1.2 ? Math.sin(t * 46) * .055 * smooth(e / .3) * (1 - smooth((e - .8) / .4)) : 0; B.giu.rotation.z = -.8 * piega + trema;
    B.latte.visible = piega < .5; B.r.updateMatrixWorld(true); B.becco.getWorldPosition(V);
  getto.versa(V, V2.set(L.x, stoffa(L.x, L.z) + .05, L.z), clamp((e - 4.35) / .28, 0, 1), clamp((e - 1.72) / .28, 0, 1), t);
  const rx = L.rx * (.35 + .65 * L.livello) * (L.livello > .01 ? 1 : 0), rz = (L.rz + .1) * L.livello; latte.stendi(L, rx, rz, .4 + .6 * L.livello);
    orloL.stendi(L, rx ? rx + .1 : 0, rz + .1); orloL.m.material.opacity = .6 * smooth(L.livello * 3);
  if (e > 2 && e < 4.5 && app && app.vicinoA(L.x, L.z) > .05 && Math.random() < .5) app.schizzi(L.x, stoffa(L.x, L.z) + .1, L.z, 1, '#ffffff', 2.6, 2.6, 1.05);
 } else { B.giu.rotation.z *= .8; B.latte.visible = true; getto.m.visible = false; latte.via(); orloL.via(); }
 // zollette: l'ombra cresce, cadono in due, poi si sciolgono in 1,6 s mentre lo zucchero si allarga
 if (Z) {
  const e = Z.eta, u = e - 1.2, y = stoffa(Z.x, Z.z);
  cubi.forEach((m, i) => { const cade = u + .1 * i, s = i ? -1 : 1, x = Z.x + Math.cos(Z.a + i) * .46 * s, z = Z.z + Math.sin(Z.a + i) * .3 * s,
    q = clamp((cade + .42) / .42, 0, 1), sciolto = smooth((u - .15) / 1.5), botta = cade > 0 ? Math.exp(-cade * 9) * Math.sin(cade * 32) * .22 : 0;
    m.visible = cade > -.42 && sciolto < .97; m.position.set(x, y + .36 * (1 - sciolto) * (1 + botta) + (1 - q * q) * 6, z);
    m.rotation.set((1 - q) * (4 + i), i * .9 + (1 - q) * 3, (1 - q) * 2);
    m.scale.set((1 + .3 * sciolto) * (1 - botta * .5), Math.max(.04, (1 - sciolto) * (1 + botta)), (1 + .3 * sciolto) * (1 - botta * .5)); });
  const rx = Z.rx * (.35 + .65 * Z.livello) * (Z.livello > .01 ? 1 : 0), rz = (Z.rz + .1) * Z.livello;
    zucchero.stendi(Z, rx, rz, .5 + .5 * Z.livello); orloZ.stendi(Z, rx ? rx + .09 : 0, rz + .09);
    orloZ.m.material.opacity = .7 * smooth(Z.livello * 3); const k = smooth(clamp(e / 1.2, 0, 1)); grani.visible = Z.livello > .02;
  if (grani.visible) { const c = Math.cos(Z.a), s = Math.sin(Z.a), q = .35 + .65 * Z.livello; for (let i = 0; i < grani.count; i++) {
    const b = i * 2.39996, r = .15 + .92 * Math.sqrt((i + .5) / grani.count), v1 = Math.cos(b) * r * Z.rx * q,
    v2 = Math.sin(b) * r * (Z.rz + .1) * Z.livello, x = Z.x + v1 * c - v2 * s, z = Z.z + v1 * s + v2 * c;
    grani.setMatrixAt(i, M4.compose(V.set(x, stoffa(x, z) + (r < .9 ? .11 : .05), z), Q4.setFromEuler(E4.set(i, i * 2, i * 3)),
    V2.setScalar(Math.min(1, Z.livello * 1.4) * (.7 + i % 4 * .2)))); } grani.instanceMatrix.needsUpdate = true; }
  ombra.stendi(Z, u < .1 ? .3 + .75 * k : 0, .3 + .5 * k); ombra.m.material.opacity = .5 * k;
 } else { for (const m of cubi) m.visible = false; grani.visible = false; zucchero.via(); orloZ.via(); ombra.via(); }
 // anello di avviso: dove sta per cadere qualcosa. Niente frecce, solo un cerchio che respira.
 const A = L && L.eta < 2 ? L : Z && Z.eta < 1.2 ? Z : null; if (A) { const k = .9 + .1 * Math.sin(t * 11);
   avviso.stendi(A, A.rx * k, (A.rz + .1) * k); avviso.m.material.opacity = .85 * smooth(A.eta / .25);
   avviso.m.material.color.set(A === L ? '#3f7fd0' : '#c98a2c'); } else avviso.via();
 // lama: vibra quando lancia qualcuno; un riflesso la percorre ogni tanto per farsi notare
 const k = g.molla || 0; lama.lama.rotation.z = lama.riposo + (k > 0 ? Math.sin((1 - k) * 34) * .2 * k * k : 0); const v = t * .55 % 1;
   lama.luccica.position.set(lama.lungo * .5, .16, lama.largo * (1.05 - v * 1.1)); lama.luccica.scale.setScalar(.9 + .7 * Math.sin(Math.PI * v));
   lama.luccica.material.opacity = .85 * Math.sin(Math.PI * v) ** 2;
}

// Ombra tonda di chi vola: scura al centro, sfumata al bordo. Lo spazio fra auto e ombra dice quanto è alto il salto.
export const ombraVolo = () => tela(64, 64, x => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(.5, 'rgba(255,255,255,.86)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); }, {
  srgb: false });

export function prepara(W) {
 const { S } = W; W.mLatte = new T.MeshPhysicalMaterial({ color: '#fffefa', roughness: .16, clearcoat: 1, clearcoatRoughness: .08,
   emissive: '#e8eefc', emissiveIntensity: .16 }); W.mBrocca = new T.MeshStandardMaterial({
   vertexColors: true, roughness: .24, metalness: .05, side: T.DoubleSide });
 const mz = new T.MeshPhysicalMaterial({ color: '#e3bd78', roughness: .34, clearcoat: .8, clearcoatRoughness: .25, emissive: '#7a4d14',
   emissiveIntensity: .1 }), grani = new T.InstancedMesh(new T.BoxGeometry(.085, .085, .085), new T.MeshStandardMaterial({
   color: '#ffffff', roughness: .5, emissive: '#ffffff', emissiveIntensity: .12 }), 44); Object.assign(grani, {
   frustumCulled: false, castShadow: true, visible: false }); S.add(grani);
 // Un filo più scuro attorno alle macchie, come nel gioco: sulla tovaglia chiara il latte si deve vedere.
 const orlo = c => new Chiazza(S, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false }), {
   spesso: 0, alza: .012, giri: 3, onde: c === '#8d7a78' ? .08 : .1 });
 W.mosse = {
  orloL: orlo('#8d7a78'), orloZ: orlo('#8a5a22'),
  brocca: brocca(W), getto: new Getto(S, W.mLatte), cubi: zollette(W), lama: coltello(W), grani, latte: new Chiazza(S, W.mLatte, {
    spesso: .09 }), zucchero: new Chiazza(S, mz, { spesso: .1, onde: .1 }),
  ombra: new Chiazza(S, new T.MeshBasicMaterial({ color: '#1c0d06', transparent: true, opacity: 0, depthWrite: false }), { onde: 0, spesso: 0, giri: 3 }),
  avviso: new Chiazza(S, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }), {
    onde: 0, spesso: .01, foro: .88, giri: 1, alza: .035, ordine: 2 }),
 };
}
