// Le cose che si muovono nel bagno: rubinetto e getto, papera, ponte di schiuma, bolle di sapone, dischetto di cotone, barattolo e perle.
// Qui solo aspetto: quando e dove succedono lo decide la gara (`stato.js` legge, questo disegna).
import * as T from 'three';
import { Fab, col, mat, caso } from '../motore/fab.js'; import { clamp, lerp, smooth } from '../motore/base.js'; import { TAU, tubo } from '../motore/forme.js';
import { Macchia } from '../motore/liquidi.js'; import * as Arte from './arte.js';
import { CROMO, materialeBolle, papera, perla, barattolo, tappo, dischetto } from './pezzi.js';
import { ACQUA, LIVELLO, RUBINETTO, MANOPOLE, PAPERA, APRE, CAPI, RIVE, TAGLIO, COTONE, VASO, LAVABO, suTaglio, altaSchiuma, conca, terreno } from './pista.js';
import { QUANTE, COLORI, CADE, barattoloOra } from './perle.js';
const V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1), M = new T.Matrix4(), M2 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(0, 0, 0, 'YXZ'), ZERO = new T.Matrix4().makeScale(0, 0, 0), VIA = 9;

// --- il rubinetto: base, colonna e becco cromati; le due manopole a croce stanno da sole perché girano
function rubinetto({ W, S }) {
 const { FC, FL } = W, { x, z, r, h, bocca: b } = RUBINETTO, m = mat(x, 0, z); FC.tornio(m, [[0, 0], [r, 0], [r, .14], [r * .86, .3], [r * .62, .42], [r * .56, 1], [r * .6, h * .78], [r * .5, h * .95], [r * .2, h], [0, h]], 40, CROMO, { ao: .75, su: 1.05 });
 FC.da(null, tubo([[x, 1.5, z - .1], [x, 2.45, z + .55], [x, 2.85, z + 1.9], [x, 2.75, z + 3.4], [x, 2.35, b.z - .25], [x, b.y + .25, b.z]], .56, 46, 18), CROMO, { ao: .8, su: 1.05 });
 FC.da(mat(x, b.y - .12, b.z), new T.CylinderGeometry(.68, .66, .55, 26), CROMO); FL.da(mat(x, b.y - .41, b.z), new T.CylinderGeometry(.5, .5, .06, 22), col('#2a4a5c'));
 return MANOPOLE.map(o => { FC.tornio(mat(o.x, 0, o.z), [[0, 0], [o.r * .95, 0], [o.r * .95, .12], [o.r * .6, .34], [o.r * .42, .5], [o.r * .42, 1.2], [0, 1.2]], 30, CROMO, { ao: .75 });
  const f = new Fab, g = new T.Group(), p = new Fab; for (let i = 0; i < 4; i++) f.da(mat(0, .28, 0, i * Math.PI / 2 + .4), new T.CapsuleGeometry(.2, .78, 4, 12).rotateZ(Math.PI / 2).translate(.62, 0, 0), CROMO);
  f.tornio(null, [[0, 0], [.5, 0], [.54, .1], [.5, .5], [.42, .58], [0, .58]], 28, CROMO, { ao: .8 }); p.da(mat(0, .57, 0), new T.CylinderGeometry(.34, .36, .09, 24), col(o.caldo ? '#ff3f38' : '#2f8df0'), { ao: .8, su: 1.3 });
  for (const [q, t] of [[f, W.mat.cromo], [p, W.mat.lucido]]) { const n = new T.Mesh(q.geo(), t); n.castShadow = n.receiveShadow = true; g.add(n); } g.position.set(o.x, 1.18, o.z); S.add(g); return g; });
}

// --- il ponte di schiuma: un nastro bombato lungo la scorciatoia. `cresce(t)` va da 0 (acqua) a 1 (ponte finito); i due capi sulla ceramica ci sono sempre
const PASSI = 116, TRAVERSI = [-1, -.94, -.8, -.58, -.3, 0, .3, .58, .8, .94, 1], PROFILO = [-.34, -.04, .05, .02, 0, 0, 0, .02, .05, -.04, -.34];
class Ponte {
 constructor({ W, S }) {
  const n = TRAVERSI.length, uv = [], ix = []; this.p = new Float32Array((PASSI + 1) * n * 3); let lungo = 0, prima = null; this.righe = Array.from({ length: PASSI + 1 }, (_, i) => { const t = lerp(CAPI[0] - .004, CAPI[1] + .004, i / PASSI),
    o = suTaglio(t); if (prima) lungo += Math.hypot(o.x - prima.x, o.z - prima.z); prima = o; for (const k of TRAVERSI) uv.push(lungo / 3.1, k * TAGLIO.mezza(t) / 3.1); return { t, ...o, mezza: TAGLIO.mezza(t) }; });
  for (let i = 0; i < PASSI; i++) for (let j = 0; j < n - 1; j++) { const a = i * n + j, b = a + n; ix.push(a, a + 1, b, a + 1, b + 1, b); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(
    new Float32Array(this.p.length), 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); this.m = new T.Mesh(g, new T.MeshStandardMaterial({ map: Arte.schiuma(), roughness: .42, envMapIntensity: .8, side: T.DoubleSide }));
  Object.assign(this.m, { castShadow: true, receiveShadow: true, frustumCulled: false }); S.add(this.m);
  // le bolle grosse lungo i due orli: ognuna sa a che punto del ponte sta
  this.b = []; for (const r of this.righe) for (const l of [-1, 1]) for (let k = 0; k < 2; k++) { const u = caso(), v = caso(); if (k && u > .55) continue; const q = .13 + u * u * .24, d = r.mezza * (k ? .8 + v * .1 : .93 + v * .16) * l; this.b.push({ t: r.t, x: r.x + r.nx * d + (v - .5) * .3, z: r.z + r.nz * d + (u - .5) * .3,
    q, giu: k ? -.02 : .1 }); }
  // si vedono solo dall'alto: mezze sfere
  this.bolle = new T.InstancedMesh(new T.SphereGeometry(1, 10, 4, 0, TAU, 0, Math.PI / 2), materialeBolle({ velo: .42, pieno: .92, dentro: '#eafdff', orlo: '#4aa9c9' }), this.b.length); this.bolle.frustumCulled = false; this.bolle.renderOrder = 4; S.add(this.bolle); this.fatto = null; this.stendi(() => 1);
 }
 stendi(cresce) {
  const { p, righe } = this; let o = 0; for (const r of righe) { const k = clamp(cresce(r.t), 0, 1.15), alto = altaSchiuma(r.t), sotto = Math.min(alto - .02, Math.max(LIVELLO - .3, conca(r.x, r.z) - .04)), g = Math.min(1, k); TRAVERSI.forEach((v, j) => { const d = v * r.mezza * (k ? .35 + .65 * g : 0);
    p[o++] = r.x + r.nx * d; p[o++] = lerp(sotto - .1, alto, k) + PROFILO[j] * k; p[o++] = r.z + r.nz * d; }); }
  this.b.forEach((b, i) => { const k = clamp(cresce(b.t), 0, 1.1); this.bolle.setMatrixAt(i, k < .02 ? ZERO : M.makeScale(b.q * k, b.q * k, b.q * k).setPosition(b.x, lerp(LIVELLO - .3, altaSchiuma(b.t) - b.giu, k), b.z)); });
  this.bolle.instanceMatrix.needsUpdate = true; const g = this.m.geometry; g.attributes.position.needsUpdate = true; g.computeVertexNormals();
 }
}
// Quanto è cresciuta la schiuma in `t` quando sono passati `s` secondi dall'inizio dell'evento (null = non ancora). Parte dall'imbocco e corre all'uscita.
export function cresciuta(t, s) {
 const riva = Math.max(smooth((RIVE[0] - t) / .02), smooth((t - RIVE[1]) / .02)); if (s == null) return riva; const u = (t - RIVE[0]) / (RIVE[1] - RIVE[0]),
   k = clamp((s - APRE.sale - u * (APRE.finito - APRE.sale - .4)) / .4, 0, 1), g = smooth(k); return Math.max(riva, g * (1 + .22 * Math.sin(Math.PI * Math.min(1, k)) * (k < 1 ? 1 : 0)));
}

// --- l'acqua che scorre: getto, velo sulla ceramica fino alla vasca, e la fascia bagnata sul ponte
const correnti = () => new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { ora: { value: 0 }, k: { value: 1 }, a: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader: `varying vec2 u;uniform float ora,k,a;float r(vec2 q){return fract(sin(dot(floor(q),vec2(12.9,78.2)))*43758.5);}void main(){float s=u.x*9.,v=u.y*k-ora*2.6;float f=r(vec2(s,v*1.3+r(vec2(s,3.))*7.));float g=r(vec2(s*2.3,v*2.2+r(vec2(s*2.3,9.))*5.));
vec3 c=mix(vec3(.30,.80,.95),vec3(.86,1.05,1.08),step(.55,f)*.65);c=mix(c,vec3(1.35),step(.86,g));float o=1.-pow(abs(u.x*2.-1.),4.);gl_FragColor=vec4(c,(.55+.35*step(.55,f))*smoothstep(0.,.35,o)*a);}` });
function nastro(S, materiale, punti, larga, alza = .03) { // punti = [{x,y,z}], largo `larga(i)` lungo x
 const p = [], uv = [], ix = [], n = punti.length; punti.forEach((q, i) => { const w = larga(i / (n - 1)); for (let j = 0; j <= 6; j++) { const k = j / 6, X = q.x + (k - .5) * 2 * w; p.push(X, q.quota ? q.quota(X, q.z) + alza : q.y, q.z + (q.tondo ? .16 * Math.cos((k - .5) * Math.PI) : 0)); uv.push(k, i / (n - 1)); if (i && j) {
   const D = i * 7 + j, C = D - 7; ix.push(C - 1, D - 1, D, C - 1, D, C); } } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); const m = new T.Mesh(g, materiale); m.visible = false; m.renderOrder = 4;
 S.add(m); return m;
}

export function prepara(W) {
 const { S } = W, L = W.mat.lucido, metti = (g, m = L, ombra = true) => { const q = new T.Mesh(g, m); q.castShadow = ombra; q.receiveShadow = true; S.add(q); return q; }, c = { W, S }, b = RUBINETTO.bocca;
 const manopole = rubinetto(c), ponte = new Ponte(c), pa = metti(papera(PAPERA.lunga), new T.MeshPhysicalMaterial({ vertexColors: true, roughness: .22, clearcoat: .8, clearcoatRoughness: .12, envMapIntensity: .8 }));
 // il getto cade sulla discesa sotto il rubinetto, poi scorre fino all'acqua
 const mg = correnti(), mv = correnti(), giu = conca(b.x, b.z + .1), z1 = ACQUA.z - ACQUA.r + .5; mg.uniforms.k.value = 3; mv.uniforms.k.value = 4;
 const getto = nastro(S, mg, Array.from({ length: 7 }, (_, i) => ({ x: b.x, y: lerp(b.y - .4, giu, i / 6), z: b.z + .12, tondo: true })), t => .4 - .08 * Math.sin(t * Math.PI));
 const velo = nastro(S, mv, Array.from({ length: 14 }, (_, i) => ({ x: b.x, z: lerp(b.z - .35, z1, i / 13), quota: (x, z) => Math.max(conca(x, z), LIVELLO) })), t => lerp(.55, 1.45, smooth(t)));
 // la fascia bagnata: il pezzo di ponte su cui passa la corrente, un filo sopra la schiuma
 const mf = correnti(); mf.uniforms.k.value = 3; const p = [], uv = [], ix = [], x0 = b.x - 1.95, x1 = b.x + 1.95; let n = 0; for (let i = 0; i <= 80; i++) { const t = .3 + i / 80 * .4, o = suTaglio(t); if (o.x < x0 || o.x > x1) continue; const w = TAGLIO.mezza(t) + .1;
   for (let j = 0; j <= 8; j++) { const v = (j / 4 - 1) * w; p.push(o.x + o.nx * v, altaSchiuma(t) + (Math.abs(v) > w * .8 ? .02 : .05), o.z + o.nz * v); uv.push((o.x - x0) / (x1 - x0), 1 - j / 8); if (n && j) { const D = n * 9 + j, C = D - 9; ix.push(C - 1, C, D, C - 1, D, D - 1); } } n++; }
 const gf = new T.BufferGeometry(); gf.setAttribute('position', new T.Float32BufferAttribute(p, 3)); gf.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); gf.setIndex(ix); const fascia = new T.Mesh(gf, mf); fascia.visible = false; fascia.renderOrder = 5; S.add(fascia);
 const onde = Array.from({ length: 7 }, () => { const m = new T.Mesh(new T.RingGeometry(.84, 1, 44).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#f2ffff', transparent: true, opacity: 0, depthWrite: false })); m.renderOrder = 3; S.add(m); return { m, t: VIA }; });
 // sapone: una bolla piena scende, scoppia e lascia una chiazza scivolosa
 const bolla = metti(new T.SphereGeometry(1, 30, 20), materialeBolle({ velo: .3, pieno: .95, dentro: '#c8ffe6', orlo: '#25a889' }), false); bolla.visible = false; bolla.renderOrder = 6;
 const posa = (x, z) => terreno(x, z), chiazza = new Macchia(S, new T.MeshPhysicalMaterial({ color: '#8ff0cd', roughness: .08, clearcoat: 1, envMapIntensity: 1.2, transparent: true, opacity: .86 }), { spesso: .07, onde: .1, alza: .015, quota: posa }),
   avviso = new Macchia(S, new T.MeshBasicMaterial({ color: '#0d8f77', transparent: true, opacity: 0, depthWrite: false }), { onde: 0, spesso: .01, foro: .86, giri: 1, alza: .05, ordine: 2, quota: posa });
 const bs = new T.InstancedMesh(new T.SphereGeometry(1, 12, 6, 0, TAU, 0, Math.PI / 2), W.mSchiumina, 12); bs.frustumCulled = false; bs.renderOrder = 4; bs.visible = false; S.add(bs);
 // il dischetto di cotone che scivola: costruito a casa sua, poi spostato
 const fd = new Fab, casa = COTONE[1]; dischetto(fd, { ...casa, x: 0, z: 0, a: 0 }); const cotone = metti(fd.geo(), W.mat.opaco); cotone.position.set(casa.x, 0, casa.z); cotone.rotation.y = -casa.a;
 // barattolo e perle
 const { vetro, metallo } = barattolo(VASO), vaso = new T.Group(), mv2 = new T.MeshPhysicalMaterial({ vertexColors: true, transparent: true, opacity: .34, roughness: .05, clearcoat: 1, envMapIntensity: 1.8, side: T.DoubleSide, depthWrite: false });
 for (const [g, m, o] of [[metallo, W.mat.cromo, 0], [vetro, mv2, 5]]) { const q = new T.Mesh(g, m); q.castShadow = !o; q.renderOrder = o; vaso.add(q); } vaso.matrixAutoUpdate = false; S.add(vaso); const sughero = metti(tappo(VASO), W.mat.opaco);
 const perle = new T.InstancedMesh(perla(1), new T.MeshPhysicalMaterial({ roughness: .1, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.1 }), QUANTE), tinta = new T.Color(); for (let i = 0; i < QUANTE; i++) perle.setColorAt(i, tinta.set(COLORI[i % 5])); perle.castShadow = perle.receiveShadow = true; perle.frustumCulled = false; S.add(perle);
 // bolle che salgono piano sopra il lavabo
 const aria = Array.from({ length: 12 }, () => ({ x: LAVABO.x + (caso() - .5) * 46, z: LAVABO.z - 2 + (caso() - .5) * 24, r: .08 + caso() ** 2 * .2, f: caso(), v: .05 + caso() * .05 })), volanti = new T.InstancedMesh(new T.SphereGeometry(1, 14, 10), W.mSchiumina, aria.length); volanti.frustumCulled = false; volanti.renderOrder = 7; S.add(volanti);
 W.mosse = { manopole, ponte, papera: pa, getto, velo, fascia, onde, bolla, chiazza, avviso, bs, cotone, vaso, sughero, perle, volanti, aria, apre: 0, urto: 9 };
}
export function onda(W, x, z, forza = 1) { const o = W.mosse.onde.reduce((a, b) => b.t > a.t ? b : a); Object.assign(o, { t: 0, x, z, forza }); }

// La papera: ferma di traverso finché la scorciatoia è chiusa, poi scivola via lungo un arco e resta a dondolare dietro il ponte.
function galleggia(W, g, t, dt) {
 const m = W.mosse, s = g.apre, { chiude: A, riposa: B } = PAPERA, k = s == null ? 0 : smooth((s - APRE.parte) / (APRE.arriva - APRE.parte)), w = 1 - k, C = { x: 44.6, z: 23.4 };
 const x = A.x * w * w + 2 * C.x * w * k + B.x * k * k, z = A.z * w * w + 2 * C.z * w * k + B.z * k * k, gira = lerp(A.a, B.a - TAU * 0, k) + .9 * Math.sin(Math.PI * k), agita = W.agita.value; m.urto += dt; const u = g.spinta ? Math.exp(-g.spinta.eta * 3.2) : 0, q = g.spinta ? Math.sin(g.spinta.eta * 17) * u : 0;
 const d = .05 + .05 * agita; m.papera.position.set(x + (g.spinta?.x || 0) * .28 * u * Math.cos(g.spinta?.eta * 7 || 0), LIVELLO - .16 + d * Math.sin(t * 1.9) + .1 * q, z + (g.spinta?.z || 0) * .28 * u * Math.cos(g.spinta?.eta * 7 || 0));
 m.papera.rotation.set(.045 * Math.sin(t * 1.4 + 1) + .07 * agita * Math.sin(t * 5.1), -gira - .05 * Math.sin(t * .7), .05 * Math.sin(t * 1.7) + .16 * q, 'YXZ'); m.papera.scale.set(1 + .05 * q, 1 - .09 * q, 1 + .05 * q);
 if (k > .02 && k < .98 && (m.scia = (m.scia || 0) + dt) > .16) { m.scia = 0; onda(W, x, z, 1.1); } if ((m.cerchio = (m.cerchio || 0) + dt) > 2.3) { m.cerchio = 0; onda(W, x, z, 1.35); }
}

export function muovi(W, g, dt, t, app) {
 const m = W.mosse, b = RUBINETTO.bocca, evento = g.apre != null && g.apre < 3.4 ? smooth((g.apre - APRE.getto) / .2) * (1 - smooth((g.apre - 2.7) / .6)) : 0, F = Math.max(evento, g.flusso?.livello || 0), apre = Math.max(g.apre != null && g.apre < 3.2 ? smooth(g.apre / .32) : 0, g.flusso ? smooth((g.flusso.eta - g.flusso.avviso + .7) / .5) * (1 -
   smooth((g.flusso.eta - g.flusso.avviso - g.flusso.dura + .5) / .5)) : 0);
 m.apre += (apre - m.apre) * Math.min(1, dt * 9); m.manopole.forEach((q, i) => { q.rotation.y = m.apre * (i ? -2.3 : 2.3); }); W.agita.value += (F - W.agita.value) * Math.min(1, dt * 3);
 m.getto.visible = m.velo.visible = F > .02; if (F > .02) { m.getto.material.uniforms.ora.value = m.velo.material.uniforms.ora.value = t; m.getto.scale.x = 1; m.getto.material.uniforms.a.value = m.velo.material.uniforms.a.value = Math.min(1, F * 1.6);
  if (dt > 0 && Math.random() < dt * 34) app.schizzi(b.x + (Math.random() - .5) * .6, conca(b.x, b.z) + .12, b.z + .1, 2, '#d8fbff', 2.2, 3.2, 1.15); if ((m.getta = (m.getta || 0) + dt) > .3) { m.getta = 0; onda(W, b.x + (Math.random() - .5), ACQUA.z - ACQUA.r + 1, .9); } }
 const Fp = g.aperta || g.apre > APRE.durata ? g.flusso?.livello || 0 : 0; m.fascia.visible = Fp > .03; if (m.fascia.visible) { m.fascia.material.uniforms.ora.value = t; m.fascia.material.uniforms.a.value = .62 * Fp; }
 galleggia(W, g, t, dt);
 // il ponte si ridisegna solo mentre cresce
 const s = g.apre, fatto = s == null ? 0 : s >= APRE.finito + .1 ? 2 : 1; if (fatto === 1 || m.ponte.fatto !== fatto) { m.ponte.stendi(u => cresciuta(u, fatto === 2 ? 99 : s)); m.ponte.fatto = fatto;
  if (fatto === 1 && dt > 0 && s > APRE.sale) { const u = clamp((s - APRE.sale) / (APRE.finito - APRE.sale), 0, 1), o = suTaglio(lerp(RIVE[0], RIVE[1], u)); for (let i = 0; i < 2; i++) app.nuvola(o.x + (Math.random() - .5) * 2, LIVELLO + .3, o.z + (Math.random() - .5) * 2, 0, 0, .3, .5); app.schizzi(o.x, LIVELLO + .3, o.z, 2, '#ffffff', 2.4, 3.4); } }
 for (const o of m.onde) { o.t += dt; const k = o.t / 1.5; o.m.visible = k < 1; if (!o.m.visible) continue; const r = (.5 + 2.3 * Math.sqrt(k)) * o.forza, d = Math.hypot(o.x - ACQUA.x, o.z - ACQUA.z); if (d + r > ACQUA.r - .05) { o.m.visible = d < ACQUA.r && (o.forza *= .97) > .2 && d + r < ACQUA.r + .4; }
   o.m.position.set(o.x, LIVELLO + .03, o.z); o.m.scale.set(r, 1, r); o.m.material.opacity = .62 * (1 - k) ** 1.4; }
 sapone(W, g, t, app); const c = g.batuffolo; if (c) { m.cotone.position.set(c.x, 0, c.z); m.cotone.rotation.y = -c.a; }
 // barattolo: gira attorno al bordo della base, verso il lavabo
 const B = barattoloOra(g.crollo), ax = Math.cos(VASO.a), az = Math.sin(VASO.a), px = VASO.x + ax * VASO.r, pz = VASO.z + az * VASO.r; M.makeTranslation(px, 0, pz).multiply(M2.makeRotationAxis(V.set(az, 0, -ax), B.piega)).multiply(M2.makeTranslation(VASO.x - px, 0, VASO.z - pz)); m.vaso.matrix.copy(M);
 const e = g.crollo ?? -1, f = clamp((e - CADE.batte + .2) / .8, 0, 1); if (e < CADE.batte - .2) { m.sughero.position.set(0, VASO.h, 0).applyMatrix4(M); m.sughero.quaternion.setFromRotationMatrix(M); } else { m.sughero.position.set(VASO.x + ax * (4.2 + 1.6 * f) - az * 2.2 * f, .92 + 5 * f * (1 - f) * (1 - f), VASO.z + az * (4.2 - 1.4 * f) + ax * 2.2 * f);
  m.sughero.rotation.set(f * 7.85, 0, f * 1.5); }
 if (e >= CADE.batte && !m.crollato) { m.crollato = true; if (e < CADE.batte + .5) app.schizzi(VASO.x + ax * 3, .4, VASO.z + az * 3, 12, '#ffffff', 3, 3.4); }
 for (const o of g.perle) { M.compose(V.set(o.x, o.y, o.z), Q.setFromEuler(E.set(o.rx, 0, o.rz)), S1.setScalar(o.via ? 1e-4 : o.r)); m.perle.setMatrixAt(o.i, M); } m.perle.instanceMatrix.needsUpdate = true; if (g.tuffo) { onda(W, g.tuffo.x, g.tuffo.z, .5); app.schizzi(g.tuffo.x, LIVELLO + .1, g.tuffo.z, 3, '#d8fbff', 1.4, 3); g.tuffo = null; }
 m.aria.forEach((o, i) => { const f = (o.f + t * o.v) % 1, y = .4 + f * 7, a = o.f * 19 + t * .5; M.makeScale(o.r, o.r, o.r).setPosition(o.x + Math.sin(a) * .9, y, o.z + Math.cos(a * .8) * .7); m.volanti.setMatrixAt(i, f > .97 ? ZERO : M); }); m.volanti.instanceMatrix.needsUpdate = true;
}
// Sapone: la bolla scende mentre un anello segna dove cadrà; scoppia, e la chiazza resta finché non si asciuga.
function sapone(W, g, t, app) {
 const m = W.mosse, o = g.sapone; if (!o) { m.bolla.visible = m.bs.visible = false; m.chiazza.via(); m.avviso.via(); m.scoppiata = false; return; } const y0 = terreno(o.x, o.z), k = clamp(o.eta / o.avviso, 0, 1);
 m.bolla.visible = k < 1; if (k < 1) { const r = .95 + .05 * Math.sin(t * 6), y = y0 + r + 8.5 * (1 - k) ** 1.5; m.bolla.position.set(o.x + Math.sin(t * 1.7) * .4 * (1 - k), y, o.z + Math.cos(t * 1.3) * .3 * (1 - k)); m.bolla.scale.set(r, r * (1 - .05 * Math.sin(t * 6)), r); const a = .92 + .08 * Math.sin(t * 9); m.avviso.stendi(o, o.rx * a, (o.rz + .1) * a);
   m.avviso.m.material.opacity = .6 * smooth(o.eta / .3); } else { m.avviso.via(); if (!m.scoppiata) { m.scoppiata = true; if (o.eta < o.avviso + .4) { app.schizzi(o.x, y0 + .7, o.z, 22, '#c8ffe6', 4, 4.6, 1.1); app.schizzi(o.x, y0 + .5, o.z, 8, '#ffffff', 3, 3.6); } } }
 const L = o.livello; m.chiazza.stendi(o, L ? o.rx * (.4 + .6 * L) : 0, o.rz * L + .02, .5 + .5 * L); m.bs.visible = L > .1; if (L > .1) { for (let i = 0; i < 12; i++) { const a = i * 2.4, d = .35 + .6 * ((i * .37) % 1), c = Math.cos(o.a), s = Math.sin(o.a), u = Math.cos(a) * d * o.rx, v = Math.sin(a) * d * o.rz, x = o.x + u * c - v * s, z = o.z + u * s + v * c, r = (.08 +
   .1 * ((i * .61) % 1)) * L; M.makeScale(r, r, r).setPosition(x, terreno(x, z) + .05, z); m.bs.setMatrixAt(i, M); } m.bs.instanceMatrix.needsUpdate = true; }
}
export function nuova(W) { const m = W.mosse; Object.assign(m, { apre: 0, crollato: false, scoppiata: false }); m.ponte.fatto = null; for (const o of m.onde) o.t = VIA; W.agita.value = 0; }
