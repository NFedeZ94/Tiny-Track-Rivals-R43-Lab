// Le cose che si muovono sulla scrivania: il righello che scatta, l'elastico, la stilografica che perde inchiostro, la palla di carta, il portapenne.
// Qui solo aspetto: quando e dove succedono lo decide la gara (`stato.js` legge, questo disegna).
import * as T from 'three';
import { Fab, col, mat } from '../motore/fab.js'; import { clamp, lerp, smooth } from '../motore/base.js'; import { TAU, tubo } from '../motore/forme.js';
import { Macchia } from '../motore/liquidi.js'; import * as Arte from './arte.js';
import { PONTE, RIGA, PUNTINA_A, PUNTINA_B, GANCIO, LAGO, SCATTO, scatto, PORTAPENNE, MOBILI, terreno, perno, inLago } from './pista.js';
import { QUANTE, MEZZA, GROSSA, CADE, barattolo, daBarattolo } from './matite.js';
import { CROMO, OTTONE, bianco, su, righello, matita, gomma, temperino, puntina, carta } from './pezzi.js';
const CADUTO = { x: 76.8, z: 20.1 }; // dove si posa l'elastico, fuori dalla strada
const V = new T.Vector3(), W3 = new T.Vector3(), M = new T.Matrix4(), M2 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(0, 0, 0, 'YXZ'),
  UNO = new T.Vector3(1, 1, 1), VIA = 9;

// Un filo teso fra due punti, come un tubo sottile: l'elastico. `scossa` = quanto oscilla di traverso.
class Filo {
 constructor(S, materiale, n = 20, l = 7) {
  const ix = []; Object.assign(this, { n, l, p: new Float32Array((n + 1) * l * 3), q: new Float32Array((n + 1) * l * 3) }); for (let k = 0; k < n;
    k++) for (let i = 0; i < l; i++) { const a = k * l + i,
    b = k * l + (i + 1) % l; ix.push(a, a + l, b, b, a + l, b + l); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3));
    g.setAttribute('normal', new T.BufferAttribute(this.q, 3)); g.setIndex(ix); this.m = new T.Mesh(g, materiale);
  Object.assign(this.m, { frustumCulled: false, castShadow: true, receiveShadow: true }); S.add(this.m);
 }
 tendi(P, R, lato, r, scossa, t) {
  const { n, l, p, q } = this, dx = R.x - P.x, dz = R.z - P.z, D = Math.hypot(dx, dz) || 1, nx = -dz / D, nz = dx / D; let o = 0;
  for (let k = 0; k <= n; k++) { const u = k / n, a = Math.sin(Math.PI * u), s = lato * (1 - .35 * a) + scossa * a * Math.sin(t * 95),
    x = P.x + dx * u + nx * s, z = P.z + dz * u + nz * s, y = lerp(P.y, R.y, u) + scossa * .5 * a *
    Math.cos(t * 83); for (let i = 0; i < l; i++) { const b = i / l * TAU, c = Math.cos(b), h = Math.sin(b); p[o] = x + nx * c * r; q[o++] = nx * c;
      p[o] = y + h * r; q[o++] = h; p[o] = z + nz * c * r; q[o++] = nz * c; } }
  this.m.geometry.attributes.position.needsUpdate = this.m.geometry.attributes.normal.needsUpdate = true;
 }
}

// Stilografica in piedi sulla punta: pennino d'oro, impugnatura, fusto marmorizzato.
function stilografica() {
 const f = new Fab, oro = col('#ffcf5e'), blu = col('#20407f'); f.da(mat(0, 0, 0), new T.LatheGeometry([[.01, 0], [.08, .3], [.27, .95], [.22,
   1.35]].map(q => new T.Vector2(...q)), 18).scale(1, 1, .5), oro, { ao: .75, su: 1.1 });
 f.da(mat(0, .72, .135), new T.CircleGeometry(.05, 10), [.05, .04, .06]);
   f.tornio(null, [[.2, 1.25], [.26, 1.3], [.36, 2.5], [.4, 2.55]], 24, col('#1c1c2a'));
   f.tornio(null, [[.42, 2.55], [.45, 2.6], [.45, 2.74], [.42, 2.8]], 24, oro);
 f.tornio(null, [[.42, 2.8], [.5, 3.4], [.52, 5], [.47, 6.6], [.3, 7.05], [0, 7.1]], 26, (x, y, z) => {
   const k = .8 + .5 * Math.abs(Math.sin(y * 3.1 + Math.atan2(z, x) * 2 + Math.sin(y * 7) * .7)); return blu.map(v => v * k); });
 f.tornio(null, [[.525, 4.7], [.545, 4.74], [.545, 4.9], [.525, 4.94]], 26, oro); return f.geo();
}
// Rotolo di nastro colorato, coricato: l'anima di cartone, i fianchi a spirale e un capo già sollevato. Le righe gialle fanno vedere quando gira.
function rotolo(F, r) {
 const A = col('#7a4dd8'), G = col('#ffd23f'), C = col('#d9b483'), h = r * .72;
 F.da(null, new T.LatheGeometry([[r * .42, 0], [r * .97, 0], [r, .03], [r, h - .03], [r * .97, h], [r * .52, h], [r * .5, h - .02], [r * .42, h - .02],
   [r * .42, 0]].map(q => new T.Vector2(...q)), 36), (x, y, z) => { const d = Math.hypot(x, z) / r, a = Math.atan2(z, x);
   return d < .51 ? C : d > .96 && Math.sin(a * 8) > .55 ? G : y > h * .9 && Math.sin(d * 60 + a) > .5 ? A.map(v => v * .8) : A; }, { ao: .7, su: 1.05 });
 F.da(mat(r * .86, .02, r * .62, -.5), new T.BoxGeometry(r * .7, h - .05, .03).translate(0, h / 2 - .025, 0), G, { ao: .8 });
}
// Barattolo smaltato, visto anche da dentro.
function vaso() {
 const f = new Fab, { r, h } = PORTAPENNE, A = col('#2bb3a6'), B = col('#fff4dc');
   f.tornio(null, [[0, .01], [r - .08, .01], [r, .1], [r, .3], [r, .31], [r, h * .56], [r, h * .56 + .01], [r, h * .7], [r, h * .7 + .01], [r,
   h - .22], [r, h - .21], [r, h - .06], [r - .03, h],
   [r - .1, h - .04], [r - .1, .2], [0, .2]], 34, (x, y, z) => Math.hypot(x,
     z) < r - .06 ? A.map(v => v * .5) : y < .305 || y > h - .215 || y > h * .56 + .005 && y < h * .7 + .005 ? B : A, { ao: .75 }); return f.geo();
}

export function prepara(W) {
 const { S } = W, L = W.mat.lucido, metti = (g, m = L, ombra = true) => { const q = new T.Mesh(g, m); q.castShadow = ombra; q.receiveShadow = true;
   S.add(q); return q; };
 // il righello di legno, dritto e rigido: un gruppo che gira attorno al perno, con la faccia di sotto a filo della sede nelle rampe. Ai capi due
 // piastrine d'ottone; le punte di freccia stampate dicono da che parte si va
 const gira = new T.Group(), { spesso: s, mezza: b } = PONTE, L0 = RIGA.x1 - RIGA.x0, da = -PONTE.perno, pezzo = (g, m) => { const q = new T.Mesh(g, m);
   q.castShadow = q.receiveShadow = true; q.frustumCulled = false; gira.add(q); return q; };
 pezzo(righello(L0, b * 2, s, () => s, 2), new T.MeshStandardMaterial({ map: Arte.scala(10, ['#ffdf8a', '#45290f', '#f3b94a'], 1024, 392, { frecce: 0 }),
   roughness: .6, envMapIntensity: .7 })).position.x = da + L0 / 2;
 const pe = new Fab; for (const x of [da + .16, da + L0 - .16]) pe.box(mat(x, -.006, 0), .34, s + .013, b * 2 + .02, OTTONE, { ao: .7 });
 pe.cil(mat(0, s, 0), .34, .3, .05, 24, OTTONE); pe.cil(mat(0, s + .05, 0), .15, .13, .035, 14, CROMO); pezzo(pe.geo(), W.mat.cromo);
 const f = new Fab; f.cil(mat(GANCIO.d, s, GANCIO.v), .16, .16, .3, 14, OTTONE); f.cil(mat(GANCIO.d, s, GANCIO.v), .24, .2, .08, 14, OTTONE, { y0: .3 });
 const gancio = pezzo(f.geo(), L); gira.position.set(perno.x, RIGA.y, perno.z); S.add(gira);
 const gommaR = new T.MeshStandardMaterial({ color: '#e5342f', roughness: .5 }), fili = [new Filo(S, gommaR), new Filo(S, gommaR)],
   anello = metti(tubo(Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU, r = .5 + .1 * Math.sin(a * 2 + 1) + .05 * Math.sin(a * 3);
   return [Math.cos(a) * r * 1.25,
   .03 * Math.sin(a * 2), Math.sin(a) * r]; }), .07, 40, 7, true), gommaR), pf = new Fab, pc = new Fab; puntina(pf, pc, null, col('#ff5a4d'));
     const pB = new T.Group();
   for (const [g, m] of [[pf.geo(), L], [pc.geo(), W.mat.cromo]]) { const q = new T.Mesh(g, m); q.castShadow = true; pB.add(q); } S.add(pB);
 // inchiostro versato dalla stilografica e onda sul lago
 const orlo = new Macchia(S, new T.MeshBasicMaterial({ color: '#0c1458', transparent: true, opacity: 0, depthWrite: false }), {
   spesso: 0, alza: .03, giri: 3, quota: posa }), macchia = new Macchia(S, W.mInchiostro, { spesso: .05, alza: .035, quota: posa }),
   avviso = new Macchia(S, new T.MeshBasicMaterial({ color: '#2743c8', transparent: true, opacity: 0, depthWrite: false }), {
     onde: 0, spesso: .01, foro: .88, giri: 1, alza: .04, ordine: 2, quota: posa });
 const penna = metti(stilografica()); penna.visible = false; const gocce = [0, 1, 2].map(() => {
   const m = metti(new T.SphereGeometry(.17, 12, 9).scale(1, 1.25, 1), W.mInchiostro); m.visible = false; return m; });
 const onde = [0, 1, 2].map(() => { const m = new T.Mesh(new T.RingGeometry(.86, 1, 48).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({
   color: '#8fb0ff', transparent: true, opacity: 0, depthWrite: false })); m.renderOrder = 3; S.add(m); return { m, t: 9 }; });
 // palla di carta, e le cose che si spostano quando un'auto le urta: due gomme, un temperino, un rotolo di nastro
 const fc = new Fab; carta(fc, null, .62, 3); const palla = metti(fc.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .95 }));
   palla.visible = false; Object.assign(palla.userData, { x: null, bagna: 0 });
 const mobili = MOBILI.map((o, i) => { const g = new Fab, r = o.r;
  if (o.tipo === 'eraser') gomma(g, null, r * 1.95, r * 1.6, r * .95, col(i ? '#fff8f0' : '#ffb4bd'), [col('#7a4dd8'), col('#fffaf0'), col('#ffd23f')]);
  else if (o.tipo === 'sharpener') temperino(g, g, null, r * 1.95, r * 1.5, col('#21a99c'));
  else rotolo(g, r); return metti(g.geo()); });
 // portapenne e matite: un corpo per il colore, una punta di legno uguale per tutte
 const vs = new T.Mesh(vaso(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .28, side: T.DoubleSide }));
   vs.castShadow = vs.receiveShadow = true; vs.matrixAutoUpdate = false; S.add(vs); const f1 = new Fab, f2 = new Fab;
   matita(f1, null, MEZZA * 2, GROSSA,
   [1, 1, 1], false, f2); const corpi = new T.InstancedMesh(f1.geo(), L, QUANTE), punte = new T.InstancedMesh(f2.geo(), W.mat.opaco, QUANTE);
     ['#e5342f', '#2f6fe0', '#ffc531', '#2fae66', '#ff7a2f', '#8a4fd8', '#22b8cf', '#ff6fa3', '#f3efe6'].forEach((c, i) =>
   corpi.setColorAt(i, new T.Color(c))); for (const m of [corpi, punte]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; S.add(m); }
 W.mosse = { gira, gancio, fili, anello, pB, orlo, macchia, avviso, penna, gocce, onde, palla, mobili, vaso: vs, corpi, punte };
}
// Le macchie stanno sul legno; dove il legno finisce restano al suo livello invece di precipitare.
function posa(x, z) { return Math.max(-.36, terreno(x, z)); }

export function onda(W, x, z, forza = 1) { const o = W.mosse.onde.reduce((a, b) => b.t > a.t ? b : a); Object.assign(o, { t: 0, x, z, forza }); }

function ponte(W, g, t, app) {
 const m = W.mosse, k = g.scatto, r = scatto(k); m.gira.rotation.set(0, -r.gira, r.alza); m.gira.updateMatrixWorld();
 // l'elastico: due fili fra la puntina e il gancio, più sottili quanto più sono tesi. Quando il righello arriva si sfila e resta sul legno, un anello molle
 const A = V.set(PUNTINA_A.x, PUNTINA_A.y + .28, PUNTINA_A.z), B = W3.set(GANCIO.d, PONTE.spesso + .18, GANCIO.v).applyMatrix4(m.gira.matrixWorld);
 const teso = clamp(Math.hypot(B.x - A.x, B.z - A.z) / 6, 0, 1), via = k >= SCATTO.colpo;
 const vibra = g.pizzico ? .3 * Math.exp(-g.pizzico.eta * 5) : k != null ? .05 : 0;
 m.fili.forEach((q, i) => { q.m.visible = !via; if (!via) q.tendi(A, B, i ? -.17 : .17, lerp(.1, .066, teso), vibra, t + i * .4); });
 m.anello.visible = via; m.gancio.visible = !via; // il gancio salta via con lui: sul righello non resta niente in mezzo
 if (via) { const u = clamp((k - SCATTO.colpo) / .75, 0, 1), y = PUNTINA_A.y * (1 - u) + .06 + 9 * u * (1 - u);
  m.anello.position.set(lerp(PUNTINA_A.x, CADUTO.x, u), y, lerp(PUNTINA_A.z, CADUTO.z, u)); m.anello.rotation.set((1 - u) * 11, .6 + u * 4, (1 - u) * 5); }
 // la puntina che lo tratteneva salta via girando
 const f = clamp((k ?? 0) / .58, 0, 1); m.pB.position.set(PUNTINA_B.x - 2.1 * f, 4.2 * f * (1 - f) + .2 * f, PUNTINA_B.z + 2.5 * f);
   m.pB.rotation.set(f * (TAU + 1.35), 0, f * (TAU + .4));
 if (k != null && k < 1 && !(m.fatto >= 1)) { m.fatto = 1; app.schizzi(PUNTINA_B.x, .5, PUNTINA_B.z, 10, '#ffe9c4', 3, 4); }
 if (!(k >= SCATTO.colpo) || m.fatto >= 2) return; m.fatto = 2; if (k > 1.5) return;
 // batte sulla rampa: polvere di gomma ai lati, e l'inchiostro sotto si increspa
 app.schizzi(RIGA.x1 - .2, PONTE.alto + .1, PONTE.z + 1, 16, '#ffe9c4', 4, 3.4, 1.2);
   app.schizzi(RIGA.x1 - .2, PONTE.alto + .1, PONTE.z - 1, 8, '#ff9aa0', 4, 3);
 for (let i = 0; i < 8; i++) { const s = i % 2 ? 1 : -1; app.nuvola(RIGA.x1 - 1 + (i >> 1) * .4, .5, PONTE.z + s * (PONTE.largo + .1), (i - 4) * .2,
   s * 2.2, .2, .6); }
 for (let i = 0; i < 3; i++) onda(W, LAGO.x - 1.5 + i * 1.4, LAGO.z + (i % 2 ? -.6 : .5), 1 + i * .15);
}

// Inchiostro: due secondi di avviso, con la stilografica che scende, trema e gonfia una goccia; poi la macchia si allarga e lei se ne va.
function inchiostro(W, g, t, app) {
 const m = W.mosse, L = g.inchiostro; if (!L) { m.penna.visible = m.gocce[0].visible = m.gocce[1].visible = m.gocce[2].visible = false; m.orlo.via();
   m.macchia.via(); m.avviso.via(); return; }
 const e = L.eta, y0 = terreno(L.x, L.z), entra = smooth(e / .6), esce = smooth((e - 2.7) / .7), cade = [1.35, 1.7, 2.1]; m.penna.visible = e < 3.5;
   if (m.penna.visible) { const trema = e > .6 && e < 2.5 ? Math.sin(t * 31) * .025 : 0, h = 1.15 + 8 * (1 - entra) +
   10 * esce + trema; m.penna.position.set(L.x + (1 - entra) * 3 + esce * 4, y0 + h, L.z - (1 - entra) * 5 - esce * 6);
     m.penna.rotation.set(-.72, 0, -.42 + trema); }
 m.gocce.forEach((q, i) => { const k = (e - cade[i] + .4) / .4, giu = clamp((e - cade[i]) / .22, 0, 1); q.visible = k > 0 && giu < 1;
   if (!q.visible) return; q.position.set(L.x + (i - 1) * .22 * giu, y0 + lerp(1.02, .1, giu * giu), L.z + (i % 2) * .16 * giu);
   q.scale.setScalar(smooth(clamp(k, 0, 1)) * (.8 + i * .16)); }); for (let i = 0; i < 3; i++) if (e > cade[i] + .22 && !(L.viste > i)) {
     L.viste = i + 1; if (e < cade[i] + .6) app.schizzi(L.x, y0 + .1, L.z, 8, '#2f4fe0', 3, 2.6); } g.viste = L.viste;
 const rx = L.rx * (.35 + .65 * L.livello) * (L.livello > .01 ? 1 : 0), rz = (L.rz + .1) * L.livello;
   m.macchia.stendi(L, rx, rz, .5 + .5 * L.livello); m.orlo.stendi(L, rx ? rx + .1 : 0, rz + .1);
   m.orlo.m.material.opacity = .55 * smooth(L.livello * 3);
 if (e < 2) { const k = .9 + .1 * Math.sin(t * 11); m.avviso.stendi(L, L.rx * k, (L.rz + .1) * k); m.avviso.m.material.opacity = .8 * smooth(e / .25);
   } else m.avviso.via();
}

// La palla di carta: qualcuno la lancia da un lato, rotola attraverso la strada e finisce fuori. Una, ogni tanto, finisce nel lago e affonda.
function palla(W, g, app) {
 const m = W.mosse.palla, u = m.userData, P = g.palla; m.visible = !!P && P.eta > P.avviso - .75;
 if (!m.visible) { Object.assign(u, { x: null, bagna: 0, tuffa: false }); return; }
 const prima = clamp((P.avviso - P.eta) / .75, 0, 1), r = .6, x = P.x - P.dx * prima * 2.6, z = P.z - P.dz * prima * 2.6, dx = x - u.x, dz = z - u.z,
   d = u.x == null ? 0 : Math.hypot(dx, dz);
 if (d > 1e-4 && d < 1.5) m.quaternion.premultiply(Q.setFromAxisAngle(V.set(dz / d, 0, -dx / d), d / r)); u.x = x; u.z = z;
 const lago = inLago(x, z, -.3); u.bagna = clamp(u.bagna + (lago ? .06 : -.2), 0, 1); if (lago && !u.tuffa) { u.tuffa = true; onda(W, x, z, .8);
   app.schizzi(x, .2, z, 16, '#2f4fe0', 3, 5); }
 m.position.set(x, terreno(x, z) + r + P.salto + 3.5 * prima * (2 - prima) - 1.1 * u.bagna, z); m.scale.setScalar(1 - smooth(P.fuori));
}

export function muovi(W, g, dt, t, app) {
 const m = W.mosse; ponte(W, g, t, app); inchiostro(W, g, t, app); palla(W, g, app);
 for (const o of m.onde) { o.t += dt; const k = o.t / 1.1; o.m.visible = k < 1; if (!o.m.visible) continue;
   const r = (.3 + 1.9 * Math.sqrt(k)) * o.forza; o.m.position.set(o.x, .11, o.z); o.m.scale.set(r, 1, r); o.m.material.opacity = .6 * (1 - k) ** 1.5;
   }
 m.mobili.forEach((q, i) => { const o = g.mobili[i]; q.visible = !!o; if (o) { q.position.set(o.x, terreno(o.x, o.z), o.z); q.rotation.y = -o.a; } });
 // il barattolo: base e asse calcolati come le matite, così restano insieme
 const B = barattolo(g.crollo), o = daBarattolo(B, 0, 0, 0), c = CADE.verso;
   m.vaso.matrix.makeRotationY(-c).multiply(M.makeRotationZ(-B.piega)).multiply(M2.makeRotationY(c + B.rotola * .87));
   m.vaso.matrix.setPosition(o.x, o.y, o.z);
 for (const q of g.matite) { Q.setFromEuler(E.set(0, -q.a, q.p)); M.compose(V.set(q.x, q.y, q.z), Q, UNO).multiply(M2.makeRotationX(q.giro));
   m.corpi.setMatrixAt(q.i, M); m.punte.setMatrixAt(q.i, M); } m.corpi.instanceMatrix.needsUpdate = m.punte.instanceMatrix.needsUpdate =
   true; if (g.crollo >= CADE.crolla && !m.crollato) { m.crollato = true; if (g.crollo < 1.4) app.schizzi(o.x + 2, .3, o.z + .8, 14, '#fff4dc', 3, 3); }
}
export function nuova(W) { const m = W.mosse; Object.assign(m, { fatto: 0, crollato: false }); for (const o of m.onde) o.t = VIA;
  m.palla.userData.x = null; }
