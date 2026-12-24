// Come si vede Colazione Turbo: il sole che sale mentre si corre, il latte, le zollette, il coltello che lancia, il pane che salta, le mandorle che piovono.
import * as T from 'three';
import { costruisci } from './mondo.js'; import { apriPorta } from '../motore/cordoli.js'; import { muovi, ombraVolo } from './mosse.js'; import {
  TOSTAPANE, MIELE, stoffa, inMarmellata } from './pista.js'; import { clamp, lerp, smooth } from '../motore/base.js';
const M = new T.Matrix4(), Q = new T.Quaternion(), Q2 = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1),
  C = new T.Color();
const SPORCA = { marmellata: ['#b3122e', 1.8], latte: ['#fffdf6', 1.2] }, SPRUZZI = {
  marmellata: ['#c4142f', 16, 3.6], latte: ['#ffffff', 14, 3.4], zucchero: ['#ffe9bd', 10, 2.6] };
export const scena = {
 sfondo: '#f3dfc4', strada: '#ecc9b5', nebbia: { colore: '#f6dcb8', gara: [70, 190], pano: [90, 230] }, cielo: ['#e6ecff', '#d08a66'],
 riflessi: { fondo: '#7d6656', luci: [[0, 6, -9, 14, 7, .4, '#fff4dc', 7], [-9, 5, -3, .4, 6, 8, '#ffd9a8', 3], [9, 4, 0, .4, 5, 10, '#9fd8e8', 1.6],
   [0, 9, 0, 6, .4, 3, '#ffffff', 3], [0, -4, 0, 20, .4, 20, '#c98a68', 1]] },
 immagine: { soglia: [1.15, 2.6], bagliore: [.16, .2], esposizione: .86, vignetta: .5, colore: 1.16 },
 ombre: { lato: 24, su: 22, giu: 22, lontano: 140, pano: 1.4 }, freccia: '#18b7a6',
 // Quattro momenti del mattino: alba, primo sole, pieno sole, tarda mattina. Scorrono insieme alla gara.
 luci: [
  { cielo: .95, sole: 3.6, colore: '#ffc79a', da: [-36, 24, -30], ambiente: .24, alba: 1 },
  { cielo: .95, sole: 3.5, colore: '#ffdfb8', da: [-27, 31, -30], ambiente: .25, alba: .35 },
  { cielo: .98, sole: 3.2, colore: '#ffefd6', da: [-14, 38, -26], ambiente: .26, alba: 0 },
  { cielo: 1, sole: 3, colore: '#fff6e6', da: [-3, 42, -20], ambiente: .27, alba: 0 }],
 pano: { largo: { centro: [24.9, 16], raggio: 46, quota: 36, angolo: .1, oscilla: .12, guarda: [24.4, 0, 14.6], campo: 40 } },
 costruisci,
 // Chi esce da latte o marmellata lascia la sua striscia; chi derapa lascia la gomma.
 tracce: { opaco: .34, colore: c => { const q = SPORCA[c.sup]; if (q) [c.tintaS, c.sporca] = q; const s = c.sporca || 0;
   c.sporca = Math.max(0, s - .05); return s > 0 ? c.tintaS : c.deriva > .12 && c.speed > 90 ? '#4a3430' : null; } },
 accendi(W, L) { W.luci.cielo.color.set('#ffffff').lerp(C.set('#ffb98a'), L.alba * .75).multiplyScalar(1.15 - L.alba * .3); },
 // Le auto devono spiccare: carrozzeria piena, pochi riflessi bianchi, contorno deciso, un'ombra morbida sotto.
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.88); lucido.envMapIntensity = .55; lucido.roughness = .34;
   app.W.contorno.uniforms.s.value = .0021; app.W.contornoForte.uniforms.s.value = .0034; },
 nuova(app) { app.W.panePrima = app.W.apertaPrima = undefined; },
 anima(W, g, dt, t, app) {
  for (const v of W.vapore) { const f = (v.f + t * .11) % 1, a = v.f * 9;
    v.s.position.set(v.x + Math.sin(a + f * 4) * (.5 + f * .9) * v.k, v.y + f * 6.5 * v.k, v.z + Math.cos(a * 1.7 + f * 3) * .7 * v.k);
    v.s.scale.setScalar((1.6 + f * 3.4) * v.k); v.s.material.opacity = .26 * Math.sin(Math.PI * f); }
  muovi(W, g, t, app);
  // pane: fermo nel tostapane, poi un volo ad arco con una capriola, poi rampa
  const { volo, altra, inizio, fine } = W.pane, k = g.mossa ?? 0, e = smooth(k), b0 = TOSTAPANE.h - .45;
  volo.position.lerpVectors(inizio.p, fine.p, e); volo.position.y += Math.sin(Math.PI * k) * 3.4;
    volo.quaternion.slerpQuaternions(inizio.q, fine.q, e); if (k > 0 && k < 1) volo.quaternion.multiply(Q2.setFromAxisAngle(V.set(1, 0, 0),
    -Math.PI * 2 * smooth(k)));
  altra.position.y = b0 + (g.mossa == null ? 0 : Math.max(0, Math.sin(Math.min(1, k * 1.7) * Math.PI)) * 3);
    W.leva.position.y = g.mossa == null ? 1.6 : lerp(1.6, 3.4, smooth(k * 6));
  if (g.mossa != null && W.panePrima === null) app.schizzi(TOSTAPANE.x - 1, TOSTAPANE.h + .4, TOSTAPANE.z, 18, '#e8b063', 3, 6); W.panePrima = g.mossa;
  // Atterra: briciole dappertutto e via i cereali che chiudevano il bordo.
  if (g.aperta && W.apertaPrima === false) { app.schizzi(fine.p.x, .3, fine.p.z, 26, '#fff3df', 6, 3); for (let i = 0; i < 9; i++) { const a = i * .7;
    app.nuvola(fine.p.x + Math.cos(a), .15, fine.p.z + Math.sin(a), Math.cos(a) * 3, Math.sin(a) * 3, .3, .7); } apriPorta(W, fine.p.x - 1, fine.p.z); }
  W.apertaPrima = g.aperta;
  // Le tre uova fanno da semaforo: tuorli rossi uno alla volta, poi verdi, poi di nuovo uova.
  W.semafori.forEach((u, i) => u.material.color.set(g.via == null ? '#ffae2a' : g.via === 0 ? '#38e05c' : g.via <= 3 - i ? '#ff3a22' : '#6d2a1c'));
  // mirtilli e mandorle che si spostano
  const n = { mirtillo: 0, mandorla: 0 };
  for (const o of g.mobili) { const m = W.mobili[o.tipo], i = n[o.tipo]++; if (i >= m.count) continue; if (o.attesa > 0) {
    m.setMatrixAt(i, M.makeScale(0, 0, 0)); continue; } const palla = o.tipo === 'mirtillo', gira = palla ? 1 : .6;
    m.setMatrixAt(i, M.compose(V.set(o.x, (o.y ?? 0) + (palla ? .3 : .16), o.z), Q.setFromEuler(E.set(o.gx * gira, (o.giro || 0) + (o.gx + o.gz) * .2,
    o.gz * gira)), S1.setScalar(palla ? 1 : 1.12))); }
  for (const c in n) { const m = W.mobili[c]; for (let i = n[c]; i < m.count; i++) m.setMatrixAt(i, M.makeScale(0, 0, 0));
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  for (const c of g.cars) {
   const corpo = app.corpi[c.id]; if (!corpo) continue;
   // in volo: ombra tonda sulla tavola, capriola se il salto è perfetto, gocce di marmellata che non arrivano a prendere l'auto
   W.ombreVolo ??= []; const o = W.ombreVolo[c.id] ??= (() => { const m = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
     new T.MeshBasicMaterial({ map: W.sfVolo ??= ombraVolo(), color: '#1a0804', transparent: true, depthWrite: false, polygonOffset: true,
     polygonOffsetFactor: -3 })); m.renderOrder = 3; W.S.add(m); return m; })();
   const giu = c.c.onBridge ? 0 : stoffa(c.rx, c.rz), alto = c.rh - giu; o.visible = !c.via && !c.cade && alto > .25 && (c.aria || c.sh > .25);
     if (o.visible) { o.position.set(c.rx, giu + (inMarmellata(c.rx, c.rz) ? .2 : .06), c.rz); o.rotation.y = -c.ra;
     o.scale.set(1.35 + alto * .16, 1, .95 + alto * .14); o.material.opacity = clamp(.86 - alto * .14, .42, .8); }
   if (c.capriola) { const f = 2 * Math.PI * smooth(clamp((c.volo * c.durataVolo - .06) / (c.durataVolo - .15), 0, 1)), h = .26;
     corpo.rotation.z += f; corpo.position.y += h * (1 - Math.cos(f)); corpo.position.x += Math.cos(c.ra) * Math.sin(f) * h;
     corpo.position.z += Math.sin(c.ra) * Math.sin(f) * h; }
   if (c.parte) { c.parte = false; app.schizzi(c.rx, .4, c.rz, c.id === g.io ? 16 : 8, '#ffd98a', 3.4, 3.4); }
   if (c.atterra) { app.schizzi(c.rx, c.rh + .1, c.rz, 8, '#e9c79a', 4, 2); for (let i = 0; i < 5;
     i++) app.nuvola(c.rx + Math.cos(i * 1.26) * .3, c.rh + .04, c.rz + Math.sin(i * 1.26) * .3, Math.cos(i * 1.26) * 1.6, Math.sin(i * 1.26) * 1.6,
     .16, .5); }
   if (dt > 0 && c.id === g.io && c.lama && inMarmellata(c.rx, c.rz) && Math.random() < .5) app.schizzi(c.rx, .2, c.rz, 1, '#d01a34', 1.2, 4.4);
   // chi entra in una macchia si vede, soprattutto se è chi gioca
   if (c.sup !== c.supPrima) { c.supPrima = c.sup; const q = SPRUZZI[c.sup]; if (q) app.schizzi(c.rx, c.rh + .15, c.rz, q[1], q[0], q[2], q[2]); }
   if (c.sup === 'marmellata' && dt > 0 && Math.random() < .3) app.schizzi(c.rx, c.rh + .1, c.rz, 1, '#c4142f', 2, 2.4);
  }
  const b = t * .9, A = W.ape; A.position.set(MIELE.x + Math.cos(b) * 2.6, 4 + Math.sin(t * 2.3) * .5, MIELE.z + Math.sin(b) * 2);
    A.rotation.set(0, -Math.atan2(Math.cos(b) * 2, -Math.sin(b) * 2.6), 0);
    W.ali.forEach((w, i) => w.rotation.x = (i ? 1 : -1) * (.5 + .8 * Math.sin(t * 70)));
 },
};
