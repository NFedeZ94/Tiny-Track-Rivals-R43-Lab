// Tele di Colazione Turbo: tovaglia, legno, cannella, confezioni. Tutto disegnato qui, senza parole e senza marchi.
import { tela, caso, semina } from '../motore/fab.js';
import { P, RAMO, OSTACOLI, TOSTAPANE, PONTE, TAGLIO, fuoriDa } from './pista.js';
export const TOVAGLIA = { x0: -1.8, x1: 51.6, z0: -5.8, z1: 34 };

export const quadretti = () => tela(512, 512, x => {
 x.fillStyle = '#fff4e2'; x.fillRect(0, 0, 512, 512); x.fillStyle = 'rgba(234,112,98,.37)'; x.fillRect(0, 0, 256, 512); x.fillRect(0, 0, 512, 256);
   // chiara come quella del gioco: sono le auto a dover spiccare
 for (let i = 0; i < 512; i += 4) { x.fillStyle = i % 8 ? 'rgba(255,255,255,.10)' : 'rgba(110,20,20,.055)'; x.fillRect(i, 0, 2, 512);
   x.fillRect(0, i, 512, 2); }
 x.strokeStyle = 'rgba(190,60,56,.26)'; x.lineWidth = 3; for (const k of [10, 246]) { x.strokeRect(k, -9, 0, 530); x.strokeRect(-9, k, 530, 0); }
}, { rep: true });

export const legno = () => tela(512, 512, x => {
 semina(4); for (let k = 0; k < 4; k++) { const y = k * 128, c = ['#b9743c', '#c17c42', '#ad6a35', '#bd7840'][k]; x.fillStyle = c;
   x.fillRect(0, y, 512, 128); for (let i = 0; i < 46; i++) { const a = y + caso() * 128, h = .6 + caso() * 2;
   x.fillStyle = caso() > .5 ? 'rgba(80,36,10,.16)' : 'rgba(255,214,150,.12)'; x.beginPath(); x.moveTo(0, a); for (let u = 0; u <= 512;
   u += 32) x.lineTo(u, a + Math.sin(u / 80 + i) * 3); for (let u = 512; u >= 0; u -= 32) x.lineTo(u, a + h + Math.sin(u / 80 + i) * 3); x.fill(); }
   x.fillStyle = 'rgba(50,20,5,.55)'; x.fillRect(0, y, 512, 3); x.fillStyle = 'rgba(255,220,170,.25)'; x.fillRect(0, y + 3, 512, 2);
   x.fillStyle = 'rgba(50,20,5,.5)'; x.fillRect((k * 197) % 512, y, 3, 128); }
}, { rep: true });

export const grana = () => tela(256, 256, x => { semina(8); const d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) {
  const a = caso() * 255, b = caso() > .86 ? 255 : 90 + caso() * 90; d.data.set([a, b, 0, 255], i * 4); } x.putImageData(d, 0, 0); }, {
  rep: true, srgb: false });

// Maschera del piano: rosso = corsia, verde = ombra di contatto, blu = segni di ruote e di caffè.
export const maschera = () => tela(1024, 764, (x, W, H) => {
 const K = TOVAGLIA, sx = W / (K.x1 - K.x0), sz = H / (K.z1 - K.z0), X = v => (v - K.x0) * sx, Z = v => (v - K.z0) * sz,
   smorza = t => t * t * (3 - 2 * t); x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
 // Bordi morbidi a strati: niente filtri del canvas, che su iPhone non esistono.
 const corsia = (Q, chiuso, forza) => { x.globalCompositeOperation = 'lighten'; const n = Q.length;
  for (let k = 0; k < 8; k++) { x.fillStyle = `rgb(${Math.round(forza * smorza((k + 1) / 8))},0,0)`; x.beginPath(); const lato = (i, s) => {
    const p = Q[i], w = Math.max(.1, p.w + .25 - k * .12) * s; return [X(p.x + p.nx * w), Z(p.z + p.nz * w)]; };
   for (let i = 0; i < n - (chiuso ? 0 : 1); i++) { const j = (i + 1) % n; x.moveTo(...lato(i, 1)); x.lineTo(...lato(j, 1)); x.lineTo(...lato(j, -1));
     x.lineTo(...lato(i, -1)); x.closePath(); } x.fill('nonzero'); } };
 const liberi = RAMO.P.filter(p => p.bordo === 'libero'); corsia(P, true, 235); corsia(liberi.filter(p => p.i < 110), false, 220);
   corsia(liberi.filter(p => p.i > 110), false, 220);
 corsia(TAGLIO.slice(1, 6).map(([a, b], i, Q) => { const c = Q[Math.max(0, i - 1)], d = Q[Math.min(Q.length - 1, i + 1)], u = d[0] - c[0],
   v = d[1] - c[1], l = Math.hypot(u, v); return { x: a, z: b, nx: -v / l, nz: u / l, w: 1.75 }; }), false, 235);
 x.globalCompositeOperation = 'lighter';
 for (const [l, k] of [[7, 9], [4, 11], [2, 12]]) { x.strokeStyle = `rgb(0,0,${k})`; x.lineWidth = l; for (const o of [-.9, .15, 1.1]) {
   x.beginPath(); P.forEach((p, i) => { const w = o + Math.sin(p.f * 1.7) * .5, a = X(p.x + p.nx * w), b = Z(p.z + p.nz * w);
   i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.stroke(); } }
 const ombra = (a, b, r, k = 190, s = 1.34) => { const g = x.createRadialGradient(X(a), Z(b), r * sx * .55, X(a), Z(b), r * sx * s);
   g.addColorStop(0, `rgb(0,${k},0)`); g.addColorStop(1, 'rgb(0,0,0)'); x.fillStyle = g;
   x.fillRect(X(a) - r * sx * 2, Z(b) - r * sz * 2, r * sx * 4, r * sz * 4); };
 for (const o of OSTACOLI) if (!['tostapane', 'scatola', 'manico'].includes(o.tipo)) ombra(o.x, o.z + o.r * .08, o.r, o.tipo === 'biscotto' ? 130 : 180);
 const lastra = (cx, cz, a, w, h) => { x.save(); x.translate(X(cx), Z(cz)); x.rotate(a); for (let k = 0; k < 7; k++) { const e = (6 - k) * 2;
   x.fillStyle = 'rgb(0,26,0)'; x.fillRect(-w / 2 * sx - e, -h / 2 * sz - e, w * sx + e * 2, h * sz + e * 2); } x.restore(); };
 const m = fuoriDa(PONTE, (PONTE.da + PONTE.fino) / 2, 0), a = Math.atan2(PONTE.dir[1], PONTE.dir[0]);
   lastra(m.x, m.z, a, PONTE.fino - PONTE.da, PONTE.mezza * 2); lastra(TOSTAPANE.x, TOSTAPANE.z + .2, 0, TOSTAPANE.w, TOSTAPANE.d);
 for (const o of OSTACOLI.filter(o => o.tipo === 'scatola')) lastra(o.x, o.z, 0, 2.4, 2.4);
 for (const [a, b, r] of [[31.2, 30.9, .95], [8.6, 16.6, .95]]) { x.strokeStyle = 'rgb(0,0,120)'; x.lineWidth = 3; x.beginPath();
   x.arc(X(a), Z(b), r * sx, .4, 6); x.stroke(); }
}, { srgb: false });

export const pane = () => tela(256, 256, x => { semina(12); const g = x.createRadialGradient(128, 120, 20, 128, 128, 170);
  g.addColorStop(0, '#f6cf86'); g.addColorStop(.6, '#e2a14c'); g.addColorStop(1, '#a45a1e'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 420; i++) { x.fillStyle = caso() > .5 ? 'rgba(120,58,14,.20)' : 'rgba(255,238,190,.30)'; x.beginPath();
  x.ellipse(caso() * 256, caso() * 256, 1 + caso() * 4, 1 + caso() * 3, caso() * 3, 0, 7); x.fill(); } });

const arancia = (x, X, Y, r, taglio) => { x.fillStyle = '#ff9d1f'; x.beginPath(); x.arc(X, Y, r, 0, 7); x.fill(); if (!taglio) {
  x.fillStyle = '#ffc561'; x.beginPath(); x.ellipse(X - r * .35, Y - r * .4, r * .3, r * .2, -.6, 0, 7); x.fill(); return; } x.fillStyle = '#fff0c9';
  x.beginPath(); x.arc(X, Y, r * .87, 0, 7); x.fill(); x.fillStyle = '#ffb02e'; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(X, Y);
  x.arc(X, Y, r * .78, i * .698 + .06, i * .698 + .63); x.fill(); } };
const foglia = (x, X, Y, a, l) => { x.save(); x.translate(X, Y); x.rotate(a); x.fillStyle = '#2f9e4a'; x.beginPath(); x.moveTo(0, 0);
  x.quadraticCurveTo(l * .5, -l * .42, l, 0); x.quadraticCurveTo(l * .5, l * .42, 0, 0); x.fill(); x.strokeStyle = '#bfe88f'; x.lineWidth = l * .04;
  x.beginPath(); x.moveTo(l * .08, 0); x.lineTo(l * .9, 0); x.stroke(); x.restore(); };
// Le confezioni parlano solo con i disegni: il gioco è multilingua, quindi niente parole sugli oggetti.
const goccia = (x, X, Y, r, a, c) => { x.save(); x.translate(X, Y); x.rotate(a); x.fillStyle = c; x.beginPath(); x.moveTo(0, -r * 1.7);
  x.bezierCurveTo(r * .5, -r * .7, r, -r * .3, r, r * .25); x.arc(0, r * .25, r, 0, Math.PI);
  x.bezierCurveTo(-r, -r * .3, -r * .5, -r * .7, 0, -r * 1.7); x.fill(); x.fillStyle = 'rgba(255,255,255,.6)'; x.beginPath();
  x.ellipse(-r * .35, r * .1, r * .16, r * .34, .3, 0, 7); x.fill(); x.restore(); };
// Il cartone visto da sopra: è la strada del ponte. `lungo` = quante volte è più lungo che largo.
export const succo = (lungo = 2.67) => tela(1024, 384, x => {
 const L = 384 * lungo; x.scale(1024 / L, 1); const g = x.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, '#ffc23c');
   g.addColorStop(1, '#ff8f1f'); x.fillStyle = g; x.fillRect(0, 0, L, 384);
 x.fillStyle = 'rgba(255,240,190,.35)'; for (let i = 0; i < 26; i++) { x.beginPath(); const a = i / 26 * 6.283; x.moveTo(L * .5, 170);
   x.arc(L * .5, 170, L, a, a + .12); x.fill(); }
 const onda = (y, giu) => { x.moveTo(0, y); x.bezierCurveTo(L * .25, y - 110, L * .41, y + 104, L * .68, y - 10);
   x.bezierCurveTo(L * .83, y - 63, L * .92, y + 4, L, y - 48); if (giu) { x.lineTo(L, 384); x.lineTo(0, 384); } };
 x.fillStyle = '#fff6e0'; x.beginPath(); onda(276, true); x.fill(); x.fillStyle = '#0f7f66'; x.beginPath(); onda(310, true); x.fill();
 const m = L * .5; arancia(x, m - 74, 158, 128); foglia(x, m - 110, 44, -.5, 118); foglia(x, m - 92, 48, -2.4, 96); arancia(x, m + 92, 196, 116, true);
 arancia(x, L * .17, 128, 74, true); arancia(x, L * .84, 120, 80, true); foglia(x, L * .235, 210, .5, 74); foglia(x, L * .765, 214, 2.6, 78);
   for (const [X, Y, r, a] of [[.29, 70, 19, .3], [.33, 226, 14, .1], [.08, 236, 15, -.2], [.70, 62, 18, -.3], [.67, 236, 13, .2], [.93, 226, 16,
   .1]]) goccia(x, L * X, Y, r, a, '#ff7a12');
});
export const fiancoSucco = () => tela(1024, 152, x => { x.fillStyle = '#ff9a24'; x.fillRect(0, 0, 1024, 152); x.fillStyle = '#0f7f66';
  x.fillRect(0, 108, 1024, 44); x.fillStyle = '#fff6e0'; x.fillRect(0, 99, 1024, 10); for (let i = 0; i < 7; i++) {
  arancia(x, 78 + i * 145, 52, 36, i % 2 === 0); if (i % 2) foglia(x, 72 + i * 145, 20, -.5, 34);
  else goccia(x, 150 + i * 145, 56, 11, .2, '#ffe2a0'); } });
// Scatola dei cereali: raggiera, scodella e anelli in volo.
export const scatola = () => tela(512, 704, x => {
 const g = x.createLinearGradient(0, 0, 0, 704); g.addColorStop(0, '#2b7fd4'); g.addColorStop(1, '#1b4fa3'); x.fillStyle = g;
   x.fillRect(0, 0, 512, 704); x.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 14; i++) { x.beginPath(); x.moveTo(256, 400);
   x.arc(256, 400, 560, i / 14 * 6.283, i / 14 * 6.283 + .22); x.fill(); }
 x.fillStyle = '#ffd23f'; x.beginPath(); for (let i = 0; i < 32; i++) { const a = i / 32 * 6.283, r = i % 2 ? 188 : 232;
   x.lineTo(256 + Math.cos(a) * r, 330 + Math.sin(a) * r); } x.fill();
 const anello = (X, Y, r, c, a = 0, k = 1) => { x.save(); x.translate(X, Y); x.rotate(a); x.scale(1, k); x.lineWidth = r * .56;
   x.strokeStyle = 'rgba(60,20,10,.22)'; x.beginPath(); x.arc(r * .08, r * .12, r * .72, 0, 7); x.stroke(); x.strokeStyle = c; x.beginPath();
   x.arc(0, 0, r * .72, 0, 7); x.stroke(); x.lineWidth = r * .12; x.strokeStyle = 'rgba(255,255,255,.6)'; x.beginPath();
   x.arc(0, 0, r * .86, 3.5, 4.8); x.stroke(); x.restore(); };
 anello(256, 150, 92, '#ff7a3d'); anello(128, 226, 58, '#ff5a78', .3, .8); anello(392, 236, 62, '#8a4a22', -.4, .8);
   anello(182, 316, 46, '#e0a030', .5, .7); anello(330, 330, 48, '#ff5a78', -.2, .7); anello(70, 92, 34, '#ffcf3f', .4, .8);
   anello(450, 96, 36, '#ff8a3d', -.4, .8);
 x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(256, 446, 196, 46, 0, 0, 7); x.fill();
   for (const [X, Y, r] of [[120, 420, 20], [396, 418, 22], [256, 396, 26], [196, 404, 16], [320, 402, 17]]) goccia(x, X, Y, r, 0, '#ffffff');
   for (const [X, Y, c] of [[150, 444, '#ff5a78'], [214, 458, '#ffb02e'], [286, 448, '#ff8a3d'], [350, 456, '#8a4a22']]) anello(X, Y, 34, c, 0, .42);
 x.fillStyle = '#fffaf0'; x.beginPath(); x.moveTo(56, 452); x.bezierCurveTo(66, 600, 150, 650, 256, 650);
   x.bezierCurveTo(362, 650, 446, 600, 456, 452); x.bezierCurveTo(420, 506, 92, 506, 56, 452); x.fill(); x.strokeStyle = '#e23b4f'; x.lineWidth = 16;
   x.beginPath(); x.moveTo(72, 524); x.bezierCurveTo(150, 578, 362, 578, 440, 524); x.stroke(); x.fillStyle = '#e23b4f'; x.fillRect(0, 672, 512, 32);
});
// Etichetta del vaso: una fragola grande fra due piccole.
export const etichetta = () => tela(512, 192, x => {
 x.fillStyle = '#fff6e6'; x.fillRect(0, 0, 512, 192); x.strokeStyle = '#c8203c'; x.lineWidth = 10; x.strokeRect(8, 8, 496, 176);
   x.fillStyle = 'rgba(200,32,60,.10)'; for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) { x.beginPath();
   x.arc(30 + i * 57 + k % 2 * 28, 28 + k * 46, 7, 0, 7); x.fill(); }
 const fragola = (X, Y, k) => { x.save(); x.translate(X, Y); x.scale(k, k); x.fillStyle = '#e0213f'; x.beginPath(); x.moveTo(-40, -28);
   x.quadraticCurveTo(0, -52, 40, -28); x.quadraticCurveTo(34, 30, 0, 54); x.quadraticCurveTo(-34, 30, -40, -28); x.fill(); x.fillStyle = '#ffe08a';
   for (const [a, b] of [[-20, -20], [2, -26], [22, -18], [-11, -4], [12, -4], [-18, 12], [1, 14], [17, 12], [0, 32]]) { x.beginPath();
   x.ellipse(a, b, 2.6, 4.4, 0, 0, 7); x.fill(); } x.restore(); for (const a of [-2.7, -1.57, -.45]) foglia(x, X, Y - 36 * k, a, 34 * k); };
   fragola(256, 100, 1.42); fragola(104, 106, .92); fragola(408, 106, .92);
});
export const crema = () => tela(256, 256, x => { const g = x.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, '#c98a52');
  g.addColorStop(1, '#6e3a18'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); x.fillStyle = '#fff0d8'; for (let k = 0; k < 4; k++) { x.beginPath();
  const s = 74 - k * 16, y = 92 + k * 24; x.moveTo(128, y + s * .7); x.bezierCurveTo(128 - s * 1.2, y - s * .1, 128 - s * .5, y - s * .8, 128,
  y - s * .2); x.bezierCurveTo(128 + s * .5, y - s * .8, 128 + s * 1.2, y - s * .1, 128, y + s * .7); x.fill();
  x.fillStyle = k % 2 ? '#fff0d8' : '#a9683a'; } });
export const cielo = () => tela(512, 512, x => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#8fd0ff');
  g.addColorStop(.62, '#fff0cf'); g.addColorStop(1, '#ffd9a0'); x.fillStyle = g; x.fillRect(0, 0, 512, 512); x.fillStyle = 'rgba(255,255,255,.85)';
  for (const [a, b, r] of [[110, 120, 34], [150, 108, 44], [196, 124, 32], [350, 70, 26], [384, 62, 34], [420, 76, 24]]) { x.beginPath();
  x.arc(a, b, r, 0, 7); x.fill(); } for (const [y, c] of [[400, '#a9d08a'], [440, '#7fb866'], [478, '#5d9a50']]) { x.fillStyle = c; x.beginPath();
  x.moveTo(0, 512); for (let i = 0; i <= 512; i += 16) x.lineTo(i, y - 26 * Math.sin(i / 90 + y) - 10 * Math.sin(i / 31)); x.lineTo(512, 512);
  x.fill(); } });
export const piastrelle = () => tela(256, 256, x => { semina(5); x.fillStyle = '#e9dcc6'; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 4;
  i++) for (let j = 0; j < 4; j++) { const k = .93 + caso() * .07; x.fillStyle = (i * 2 + j) % 8 === 3 ? `rgb(${176 * k},${214 * k},${206 * k})` :
  `rgb(${252 * k},${244 * k},${228 * k})`; x.beginPath(); x.roundRect(i * 64 + 3, j * 64 + 3, 58, 58, 6); x.fill();
  x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(i * 64 + 8, j * 64 + 8, 40, 4); } }, { rep: true });
export const pavimento = () => tela(256, 256, x => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
  x.fillStyle = (i + j) % 2 ? '#7b3f2b' : '#c98d63'; x.fillRect(i * 128, j * 128, 128, 128); } x.strokeStyle = 'rgba(40,16,8,.5)'; x.lineWidth = 4;
  x.strokeRect(0, 0, 128, 128); x.strokeRect(128, 128, 128, 128); }, { rep: true });
export const arrivo = () => tela(128, 512, x => { for (let i = 0; i < 4; i++) for (let j = 0; j < 16; j++) {
  x.fillStyle = (i + j) % 2 ? '#fffaf0' : '#3a2320'; x.fillRect(i * 32, j * 32, 32, 32); } });
