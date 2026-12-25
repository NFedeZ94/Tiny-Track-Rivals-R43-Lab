// Le cose che si muovono sul tavolo: biglie che rotolano, la stecca che arriva dall'alto, la bianca che salta, la biglia che cade in buca.
// Qui solo aspetto: quando e dove succedono lo decide la gara (`stato.js` legge, questo disegna).
import * as T from 'three';
import { Fab, col, mat } from '../motore/fab.js'; import { clamp, lerp, smooth } from '../motore/base.js';
import * as Arte from './arte.js'; import { BIGLIE, ENTRA, ESCE, COLPO, PILA, DADI } from './pista.js';
export const OTTONE = col('#d9a441');
const R = 40 / 45, V = new T.Vector3(), Q = new T.Quaternion(), GIU = -.84, TAU = Math.PI * 2;

// Stecca: `m` la mette in posto con il calcio verso -x e la punta verso +x.
export function stecca(F, m, lungo, grosso, fine) {
 const R = u => lerp(grosso, fine, u), L = lungo, S = [[0, .7], [.004, 1], [.03, 1.02], [.27, 1.02], [.275, 1.05], [.3, 1.05], [.305, 1], [.955, 1],
   [.956, 1.04],
   [.985, 1.02], [.986, .98], [.997, .9], [1, .4]]; const Q = []; for (let i = 0; i < S.length - 1; i++) { Q.push(S[i]);
     if (S[i + 1][0] - S[i][0] > .1) for (let k = 1;
   k < 6; k++) Q.push([lerp(S[i][0], S[i + 1][0], k / 6), S[i][1]]); } Q.push(S.at(-1));
 const g = new T.LatheGeometry(Q.map(([u, k]) => new T.Vector2(Math.max(1e-3, R(u) * k), u * L)), 20).rotateZ(-Math.PI / 2).translate(-L / 2, 0, 0);
 F.da(m, g, (x, y, z) => { const u = x / L + .5, a = Math.atan2(z, y), k = .94 + .1 * Math.sin(u * 60 + a * 2) * Math.sin(u * 19);
   return u < .03 ? [.05, .045, .06] :
   u < .272 ? (Math.sin(u * L * 34) > 0 ? [.16, .07, .1] : [.09, .04, .07]) : u < .303 ? OTTONE : u < .42 && Math.abs(Math.sin(a * 2 + .6)) > (
     u - .3) * 7.4 ? [.24,
   .06, .035] : u < .955 ? [.93 * k, .66 * k, .34 * k] : u < .986 ? [1, .97, .88] : [.13, .38, .74]; });
}

// Un dado da gioco: spigoli arrotondati, sei facce che a due a due fanno sette. Di ogni faccia: come girarla e dove stanno i punti.
const QUARTO = Math.PI / 2, ANGOLI = [[-1, -1], [1, 1], [-1, 1], [1, -1]];
const FACCE = [[0, 0, [[0, 0]]], [0, -QUARTO, ANGOLI.slice(0, 2)], [-QUARTO, 0, [...ANGOLI.slice(0, 2), [0, 0]]], [QUARTO, 0, ANGOLI],
  [0, QUARTO, [...ANGOLI, [0, 0]]], [Math.PI, 0, [...ANGOLI, [-1, 0], [1, 0]]]];
function dado(l, corpo, punti) {
 const f = new Fab, g = new T.BoxGeometry(l, l, l, 8, 8, 8), p = g.attributes.position, m = l / 2, r = l * .16, c = new T.Vector3();
 for (let i = 0; i < p.count; i++) { V.fromBufferAttribute(p, i); c.copy(V).clampScalar(r - m, m - r); V.sub(c).normalize().multiplyScalar(r).add(c);
   p.setXYZ(i, V.x, V.y, V.z); }
 g.computeVertexNormals(); f.da(null, g, col(corpo), { ao: .9, su: 1.05 });
 for (const [x, z, Q] of FACCE) for (const [a, b] of Q) f.da(new T.Matrix4().makeRotationFromEuler(new T.Euler(x, 0, z)).multiply(mat(a * l * .23, m + .004,
   b * l * .23)), new T.CircleGeometry(l * .085, 14).rotateX(-Math.PI / 2), col(punti));
 return f.geo();
}

// Una biglia: la tela è una sola per tutte, ogni numero ha il suo riquadro.
function stampo(n, seg = 30) {
 const g = new T.SphereGeometry(R, seg, Math.round(seg * .66)), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, (n % 4 + .004 +
   uv.getX(i) * .992) / 4, 1 - ((n >> 2) + 1 - (.008 + uv.getY(i) * .984)) / 4); return g;
}
// Numero rivolto alla telecamera, un poco storto: `k` cambia da biglia a biglia.
const verso = k => Q.setFromEuler(new T.Euler(GIU + Math.sin(k * 7) * .16, Math.sin(k * 5) * .4, Math.sin(k * 3) * .3, 'YXZ'));
function unisci(l) {
 const p = [], n = [], uv = [], ix = []; for (const [g, m] of l) { const o = p.length / 3, a = g.clone().applyMatrix4(m);
   p.push(...a.attributes.position.array);
   n.push(...a.attributes.normal.array); uv.push(...a.attributes.uv.array); for (const i of a.index.array) ix.push(i + o); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3));
   g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
}
// Punta di freccia dipinta sul panno, rivolta verso +x.
const gallone = () => { const f = new T.Shape([[-.3, .62], [.02, .62], [.44, 0], [.02, -.62], [-.3, -.62], [.12, 0]].map(q => new T.Vector2(...q)));
  return new T.ShapeGeometry(f).rotateX(-Math.PI / 2); };

// Una fiche intera, bella da tutti e due i lati: bordo a spicchi, anello e centro.
const fiche = (a, b) => {
 const f = new Fab, A = col(a), B = col(b), n = 28, h = PILA.spessa / 2, q = PILA.r, P = (r, i, y) => [Math.cos(i / n * TAU) * r, y, Math.sin(i / n * TAU) * r];
 for (let i = 0; i < n; i++) { const s = i % 4 < 2 ? A : B; f.quad(P(q, i + 1, -h), P(q, i, -h), P(q, i, h), P(q, i + 1, h), s.map(v => v * .82), s);
  for (const [r0, r1, c] of [[1, .68, s], [.68, .55, B], [.55, 0, A]]) { f.quad(P(r0 * q, i + 1, h), P(r0 * q, i, h), P(r1 * q, i, h), P(r1 * q, i + 1, h), c);
   f.quad(P(r0 * q, i, -h), P(r0 * q, i + 1, -h), P(r1 * q, i + 1, -h), P(r1 * q, i, -h), c); } }
 return f.geo();
};
export function prepara(W) {
 const { S } = W, mt = new T.MeshStandardMaterial({ map: Arte.biglie(), roughness: .1, metalness: .02, envMapIntensity: .75 }), M = new T.Matrix4(),
   uno = new T.Vector3(1, 1, 1);
 W.metti(unisci(BIGLIE.map(b => [stampo(b.n, 34), M.compose(V.set(b.x, R, b.z), verso(b.n), uno).clone()])), mt);
 const ombra = new T.MeshBasicMaterial({ map: W.sfTondo, color: '#00201c', transparent: true, opacity: .75, depthWrite: false, polygonOffset: true,
   polygonOffsetFactor: -2 }), po = new T.PlaneGeometry(R * 2.9, R * 2.9).rotateX(-Math.PI / 2);
 const biglia = n => { const m = new T.Mesh(stampo(n), mt), o = new T.Mesh(po, ombra); m.castShadow = m.receiveShadow = true; o.renderOrder = 1; S.add(m, o);
   m.quaternion.copy(verso(n)); m.visible = o.visible = false; return { m, o, n, x: null, z: null }; };
 const f = new Fab; stecca(f, mat(-8.5, 0, 0), 17, .37, .15); const st = new T.Mesh(f.geo(), W.mat.lucido); st.castShadow = true; st.visible = false;
   st.rotation.order = 'YXZ'; S.add(st);
 const fr = (b, dx, dz, verso, c, d) => d.map(k => { const m = new T.Mesh(gallone(), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .3,
   depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(b.x + dx * k, .03, b.z + dz * k); m.rotation.y = -verso;
     m.renderOrder = 2;
   S.add(m); return m; }), D = Math.SQRT1_2, u = [.497, .868];
 const mf = new T.MeshStandardMaterial({ vertexColors: true, roughness: .66 }), fiches = [['#d92b2b', '#fff7ea'], ['#2a63d6', '#fff7ea'], ['#fff7ea',
   '#d92b2b']].map(c => { const m = new T.InstancedMesh(fiche(...c), mf, Math.ceil(PILA.quante / 3)); m.castShadow = m.receiveShadow = true;
     m.frustumCulled = false; S.add(m); return m; });
 const dadi = [['#d3241c', '#fff7ea'], ['#fbf1da', '#171320']].map(c => { const m = new T.Mesh(dado(DADI.lato, ...c), W.mat.lucido);
   m.castShadow = m.receiveShadow = true; m.visible = false; S.add(m); return m; });
 W.mosse = { fiches, dadi, biglie: new Map, nuova: biglia, stecca: st, porta: biglia(COLPO.n), bianca: biglia(0), chiama: biglia(0), tiro: null,
   oro: fr(ENTRA, -D, D, -Math.PI / 4, '#ffd257', [2.45, 1.72]), azzurro: fr(ESCE, ...u, Math.atan2(u[1], u[0]), '#5fe0ff', [1.72, 2.45]) };
}

// Mette una biglia in un punto e la fa rotolare di quanto si è spostata. `y` = altezza del centro sopra il panno, `k` = grandezza.
function rotola(b, x, y, z, k = 1, gira = 1) {
 const { m, o } = b; if (b.x != null && gira) { const dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz); if (d > 1e-5 && d < 2) m.quaternion.premultiply(
   Q.setFromAxisAngle(V.set(dz / d, 0, -dx / d), d / R * gira)); }
 b.x = x; b.z = z; m.visible = k > .01; m.position.set(x, y, z); m.scale.setScalar(Math.max(.001, k)); o.visible = m.visible && y > .3 && y < R + 2.5;
   o.position.set(x, .016, z); o.scale.setScalar(k * (1 + (y - R) * .12));
}
const nascondi = b => { b.m.visible = b.o.visible = false; b.x = null; };

// La stecca. `t` = secondi dal colpo (negativi prima), `a` = verso del tiro, `e` = quanto è alzato il calcio, `prima` = quanto prima compare.
function mira(st, x, y, z, a, e, t, prima) {
 st.visible = t > -prima && t < .7; if (!st.visible) return; const su = t < 0 ? 8 * (1 - smooth((t + prima) / Math.min(.38,
   prima * .55))) : 9 * smooth((t - .14) / .5),
   dietro = t < -.2 ? .55 - .3 * Math.cos((t + .2) * TAU / .46) + .3 : t < 0 ? 1.15 * (1 - ((t + .2) / .2) ** 3) : -.55 * smooth(t / .1), g = R + dietro;
 st.rotation.set(0, -a, -e); st.position.set(x - Math.cos(a) * Math.cos(e) * g, y + Math.sin(e) * g + su, z - Math.sin(a) * Math.cos(e) * g);
}

export function muovi(W, g, dt, t, app) {
 const M = W.mosse, { stecca: st } = M; st.visible = false; pila(W, g, app);
 M.dadi.forEach((m, i) => { const d = g.dadi?.[i]; m.visible = !!d && d.fase !== 'mano' && d.fase !== 'via'; if (m.visible) { m.position.set(d.x, d.y, d.z);
   m.quaternion.set(...d.q); } });
 // biglie mobili: posizione dalla gara, rotolamento dallo spostamento; se cadono in buca scendono nel pozzo
 for (const b of g.biglie) { let m = M.biglie.get(b.n); if (!m) M.biglie.set(b.n, m = M.nuova(b.n)); if (b.via) nascondi(m);
   else rotola(m, b.x, R + b.y, b.z); }
 // il colpo del gioco: la bianca arriva, la stecca prende la mira e la manda contro la biglia numerata
 const q = g.tiro; if (q) M.tiro = { ...q, via: 0 }; else if (M.tiro) { M.tiro.via += dt; if (M.tiro.via > .45) M.tiro = null; }
 const A = M.tiro; if (A) { const c = Math.cos(A.a), s = Math.sin(A.a), D = A.colpita ? 1.78 + .27 * smooth(A.eta / .3) : lerp(4.78, 1.78,
   clamp((A.eta - 1.25) / .55, 0,
   1)), nasce = A.colpita ? 1 : clamp(A.eta / .28, 0, 1), fine = A.colpita ? clamp((A.eta - .16) / .4, 0, 1) : clamp(A.via / .3, 0, 1), y = R + 3 * (1 - nasce *
   (2 - nasce)) + 1.5 * Math.sin(fine * 1.6);
   if (fine >= 1) nascondi(M.chiama); else rotola(M.chiama, A.x - c * D, y, A.z - s * D, (.3 + .7 * nasce) * (1 - fine * fine));
   if (!A.colpita && fine === 0) mira(st, A.x - c * 4.78, R, A.z - s * 4.78, A.a, .15, A.eta - 1.25, 1.25);
     else if (A.colpita) mira(st, A.x - c * 4.78, R, A.z - s *
   4.78, A.a, .15, A.eta + .55, 1.25);
   if (A.colpita && !A.botto) { A.botto = true; app.schizzi(A.x - c * .9, R, A.z - s * .9, 8, '#dff3ff', 2.4, 2); } if (q) q.botto = A.botto; }
     else nascondi(M.chiama);
 // il colpo che apre la scorciatoia
 const C = COLPO, k = g.colpo, B = C.biglia, W0 = C.bianca, W1 = C.arrivo, a = Math.atan2(W1.z - W0.z, W1.x - W0.x);
 if (k == null) { rotola(M.bianca, W0.x, R, W0.z); rotola(M.porta, B.x, R, B.z); }
 else {
  mira(st, W0.x, R, W0.z, a, .5, k - C.stecca, C.stecca);
  if (k < C.stecca || k > C.torna) rotola(M.bianca, W0.x, R, W0.z);
  else if (k < C.tocco) { const u = (k - C.stecca) / (C.tocco - C.stecca);
    rotola(M.bianca, lerp(W0.x, W1.x, u), R + 7.6 * u * (1 - u), lerp(W0.z, W1.z, u), 1, 1.4); }
  else { const u = (k - C.tocco) / (C.torna - C.tocco), v = 1 - (1 - u) ** 1.7,
    h = u < .62 ? 5.4 * (u / .62) * (1 - u / .62) : 1.6 * ((u - .62) / .38) * (1 - (u - .62) / .38);
    rotola(M.bianca, lerp(W1.x, W0.x, v), R + h, lerp(W1.z, W0.z, v), 1, 1.3); }
  if (k < C.tocco) rotola(M.porta, B.x, R, B.z); else if (k < C.cade + .5) {
    const u = clamp((k - C.tocco) / (C.cade - C.tocco), 0, 1), v = Math.max(0, k - C.cade +
    .06); rotola(M.porta, lerp(B.x, ENTRA.x, u), R - .5 * u * u - 13 * v * v, lerp(B.z, ENTRA.z, u)); } else nascondi(M.porta);
  if (k >= C.tocco && !(M.fatto >= 1)) { M.fatto = 1; app.schizzi((B.x + W1.x) / 2, R, (B.z + W1.z) / 2, 14, '#e8f6ff', 3, 3); }
  if (k >= C.cade && !(M.fatto >= 2)) { M.fatto = 2; app.schizzi(ENTRA.x, .3, ENTRA.z, 26, '#ffd257', 3.4, 5, 1.4); for (let i = 0; i < 8;
    i++) app.nuvola(ENTRA.x + Math.cos(i * .8),
    .1, ENTRA.z + Math.sin(i * .8), Math.cos(i * .8) * 2, Math.sin(i * .8) * 2, .2, .6); }
 }
 // frecce e anelli: spenti finché la buca è chiusa, poi respirano nel verso della corsa
 const luce = g.aperta ? 1 : 0; M.acceso = lerp(M.acceso ?? luce, luce, 1 - Math.exp(-dt * 5));
   const l = M.acceso, onda = i => .62 + .38 * Math.sin(t * 5 - i * 1.3);
 M.oro.forEach((m, i) => { m.material.opacity = lerp(.26, .95, l) * lerp(1, onda(i), l); }); M.azzurro.forEach((m, i) => {
   m.material.opacity = lerp(.26, .9, l) *
   lerp(1, onda(i), l); }); W.anelli.A.emissiveIntensity = lerp(.12, 1.15 + .35 * Math.sin(t * 5), l);
     W.anelli.C.emissiveIntensity = lerp(.12, 1.05 + .3 * Math.sin(t * 5 -
   2), l); W.scia.opacity = .75 * l; W.scia.map.offset.x = t * 1.1 % 1;
}
// Le fiches della pila: ferme, in volo, che rotolano o che girano come una moneta. Dove stanno lo dice `pila.js`.
const M4 = new T.Matrix4(), Q1 = new T.Quaternion(), UNO = new T.Vector3(1, 1, 1), SU = new T.Vector3(0, 1, 0), AX = new T.Vector3();
function pila(W, g, app) {
 const l = W.mosse.fiches; for (const o of g.fiches) { const m = l[o.i % 3]; m.setMatrixAt(o.i / 3 | 0, M4.compose(V.set(o.x, o.y, o.z),
   Q.setFromAxisAngle(AX.set(Math.cos(o.asse), 0, Math.sin(o.asse)), o.tilt).multiply(Q1.setFromAxisAngle(SU, o.giro)), UNO)); }
 for (const m of l) { m.visible = g.fiches.length > 0; m.instanceMatrix.needsUpdate = true; }
 if (g.crollo >= PILA.crolla && !W.mosse.crollata) { W.mosse.crollata = true; app.schizzi(PILA.x, 1, PILA.z, 14, '#fff7ea', 3, 3); }
}
export function nuova(W) { const M = W.mosse; M.tiro = null; M.fatto = 0; M.acceso = null; M.crollata = false;
  for (const b of [...M.biglie.values(), M.porta, M.bianca, M.chiama]) { nascondi(b);
  b.m.quaternion.copy(verso(b.n)); } }
