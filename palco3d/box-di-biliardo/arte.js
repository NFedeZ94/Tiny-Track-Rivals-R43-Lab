// Tele di Box di Biliardo: panno, mogano, biglie, moquette, liquidi. Tutto disegnato qui, senza parole e senza marchi (i numeri sulle biglie sì).
import { tela, caso, semina } from '../motore/fab.js';
import { P, N, RIGA, RIGHE, NASO, BUCHE, BIGLIE, STECCHE, GESSI, ASTE, GROSSE, aP } from './pista.js';
// Il panno continua un poco sotto le sponde.
export const PANNO = { x0: NASO.x0 - 1.5, x1: NASO.x1 + 1.5, z0: NASO.z0 - 1.5, z1: NASO.z1 + 1.5 };
export const COLORI = ['#fbf4e2', '#f0b81f', '#2268d8', '#e0342c', '#7a45c4', '#f07a1c', '#1f9a4c', '#97262f', '#15151d', '#f0b81f', '#2268d8', '#e0342c',
  '#9a49c2', '#f07a1c', '#1f9a4c', '#a3203a'];

export const panno = () => tela(2048, 1240, (x, W, H) => {
 const K = PANNO, s = W / (K.x1 - K.x0), sz = H / (K.z1 - K.z0), X = v => (v - K.x0) * s, Z = v => (v - K.z0) * sz, TAU = 6.2832; semina(5);
 x.fillStyle = '#19745e'; x.fillRect(0, 0, W, H);
 // la luce delle tre lampade appese sopra il tavolo
 for (const [a, b, r] of [[13, 17.8, 15], [28.9, 17.8, 16], [44.8, 17.8, 15]]) { const g = x.createRadialGradient(X(a), Z(b), 0, X(a), Z(b), r * s);
   g.addColorStop(0, 'rgba(120,235,190,.34)'); g.addColorStop(.5, 'rgba(90,205,165,.2)'); g.addColorStop(1, 'rgba(60,160,130,0)'); x.fillStyle = g;
   x.fillRect(0, 0, W, H); }
 // la strada è la parte più chiara del panno: bordi morbidi a strati, niente filtri del canvas (su iPhone non esistono)
 x.lineJoin = x.lineCap = 'round'; for (let k = 0; k < 6; k++) { x.strokeStyle = 'rgba(190,255,222,.042)'; x.lineWidth = (RIGA * 2 + .3 - k * .16) * s;
   x.beginPath(); P.forEach((p, i) => i ? x.lineTo(X(p.x), Z(p.z)) : x.moveTo(X(p.x), Z(p.z))); x.closePath(); x.stroke(); }
 // panno vissuto: striature di spazzola, polvere di gesso, segni di gomme lungo le traiettorie
 for (let i = 0; i < 900; i++) { const a = caso() * W, b = caso() * H, l = 20 + caso() * 90; x.strokeStyle = caso() > .5 ? 'rgba(255,255,255,.018)' :
   'rgba(0,30,24,.03)'; x.lineWidth = 1 + caso() * 3; x.beginPath(); x.moveTo(a, b); x.lineTo(a + l, b + (caso() - .5) * 5); x.stroke(); }
 for (let i = 0; i < 26; i++) { const da = caso() * N | 0, l = 30 + caso() * 70, o = (caso() - .5) * 2.2, k = caso() * 6;
   x.strokeStyle = `rgba(6,40,34,${.05 + caso() * .06})`;
   x.lineWidth = .1 * s; for (const d of [-.2, .2]) { x.beginPath(); let su = false; for (let j = 0; j < l; j++) {
     const p = P[(da + j) % N], w = o + d + Math.sin(j / l * 3 +
   k) * .5; if (Math.abs(p.k) > .3) { su = false; continue; } x[su ? 'lineTo' : 'moveTo'](X(p.x + p.nx * w), Z(p.z + p.nz * w)); su = true; } x.stroke(); } }
 const nuvola = (a, b, r, c) => { const g = x.createRadialGradient(X(a), Z(b), 0, X(a), Z(b), r * s); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]);
   x.fillStyle = g; x.fillRect(X(a) - r * s, Z(b) - r * s, r * s * 2, r * s * 2); };
 for (const g of GESSI) for (let i = 0; i < 5; i++) nuvola(g.x + (caso() - .5) * 2.6, g.z + (caso() - .5) * 2.6, .6 + caso() * .9, ['rgba(150,205,255,.16)',
   'rgba(150,205,255,0)']);
 // ombre di contatto: sponde e cose ferme
 for (const [a, b, c, d] of [[NASO.x0, 0, 1, 0], [NASO.x1, 0, -1, 0], [0, NASO.z0, 0, 1], [0, NASO.z1, 0, -1]]) { const l = 1.5, g = x.createLinearGradient(
   X(a), Z(b), X(a + c * l), Z(b + d * l)); g.addColorStop(0, 'rgba(0,26,24,.62)'); g.addColorStop(.35, 'rgba(0,26,24,.26)');
   g.addColorStop(1, 'rgba(0,26,24,0)'); x.fillStyle = g; if (c) x.fillRect(X(Math.min(a, a + c * l)), 0, l * s, H);
   else x.fillRect(0, Z(Math.min(b, b + d * l)), W, l * sz); }
 for (const b of BIGLIE) nuvola(b.x, b.z + .08, b.r * 1.25, ['rgba(0,24,22,.75)', 'rgba(0,24,22,0)']);
 const barra = (a, b, w) => { for (let k = 0; k < 6; k++) { x.strokeStyle = 'rgba(0,24,22,.13)'; x.lineWidth = (w + .5 - k * .09) * s; x.beginPath();
   x.moveTo(X(a.x), Z(a.z)); x.lineTo(X(b.x), Z(b.z)); x.stroke(); } };
 ASTE.forEach((a, i) => barra(a, ASTE[(i + 1) % 3], GROSSE)); for (const o of STECCHE) { const c = Math.cos(o.a) * o.lungo / 2, d = Math.sin(o.a) * o.lungo / 2;
   barra({ x: o.x - c, z: o.z - d }, { x: o.x + c, z: o.z + d }, o.grosso); }
 for (const g of GESSI) { x.save(); x.translate(X(g.x), Z(g.z)); x.rotate(g.a); for (let k = 0; k < 6; k++) { const e = (g.lato + .6 - k * .1) * s;
   x.fillStyle = 'rgba(0,24,22,.13)'; x.fillRect(-e / 2, -e / 2, e, e); } x.restore(); }
 // le due righe di gesso tratteggiate, tirate a mano: si interrompono dove i tratti si sfiorano
 for (const r of RIGHE) { let da = r.findIndex(q => !q.libero); da = Math.max(0, da); const Q = r.map((_, i) => r[(i + da) % N]); for (const [w, c] of [[.15,
   'rgba(214,255,226,.2)'], [.085, 'rgba(244,255,236,.86)']]) { x.strokeStyle = c; x.lineWidth = w * s; x.lineCap = 'butt';
   x.setLineDash([.52 * s, .42 * s]); let su = false; x.beginPath(); for (const q of Q) { if (!q.libero) { su = false; continue; }
   x[su ? 'lineTo' : 'moveTo'](X(q.x), Z(q.z)); su = true; } x.stroke(); } } x.setLineDash([]);
 for (let i = 0; i < 2600; i++) { const r = RIGHE[i % 2], q = r[caso() * N | 0]; if (!q.libero) continue; x.fillStyle = caso() > .45 ? 'rgba(33,120,98,.5)' :
   'rgba(235,255,235,.3)'; x.beginPath(); x.arc(X(q.x) + (caso() - .5) * 7, Z(q.z) + (caso() - .5) * 7, .5 + caso() * 1.5, 0, TAU); x.fill(); }
 // partenza: scacchi dipinti sul panno, larghi quanto la strada
 const p = aP(0), n = 10, c = RIGA * 2 / n; x.save(); x.translate(X(p.x), Z(p.z)); x.rotate(p.a); for (let i = 0; i < 3; i++) for (let j = 0; j < n; j++) {
   x.fillStyle = (i + j) % 2 ? 'rgba(12,44,40,.9)' : 'rgba(250,247,226,.94)'; x.fillRect((i - 1.5) * c * s, (j - n / 2) * c * s, c * s + .5, c * s + .5); }
   x.restore();
 // il panno attorno alle buche è consumato
 for (const b of BUCHE) nuvola(b.x, b.z, 2.1, ['rgba(0,18,18,.55)', 'rgba(0,18,18,0)']);
});
export const trama = () => tela(256, 256, x => { semina(19); const d = x.createImageData(256, 256); for (let i = 0; i < 65536; i++) {
  const a = i % 256, b = i >> 8, v = 128 + ((a + b) % 4 ? 0 : 30) - ((a - b + 512) % 6 ? 0 : 26) + (caso() + caso() - 1) * 70; d.data.set([v, v, v, 255],
  i * 4); } x.putImageData(d, 0, 0); }, { rep: true, srgb: false });

// Mogano lucido: venature lunghe nel verso della sponda.
export const mogano = () => tela(1024, 256, x => {
 semina(33); const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#8a3a1e'); g.addColorStop(.5, '#6c2712'); g.addColorStop(1, '#84361b');
 x.fillStyle = g; x.fillRect(0, 0, 1024, 256);
 for (let i = 0; i < 150; i++) { const y = caso() * 256, h = .8 + caso() * 7, f = caso() * 6, k = 4 + caso() * 12; x.fillStyle = caso() > .42 ?
   `rgba(44,10,6,${.05 + caso() * .11})` : `rgba(255,160,92,${.03 + caso() * .055})`; x.beginPath(); for (let u = 0; u <= 1024; u += 32) x.lineTo(u,
   y + Math.sin(u / 1024 * 6.2832 + f) * k); for (let u = 1024; u >= 0; u -= 32) x.lineTo(u, y + h + Math.sin(u / 1024 * 6.2832 + f) * k); x.fill(); }
}, { rep: true });

// Sedici biglie in una tela sola, quattro per quattro. Ogni riquadro è il giro della biglia: il numero sta sui due lati opposti.
export const biglie = () => tela(1024, 1024, x => {
 for (let n = 0; n < 16; n++) {
  const X = n % 4 * 256, Y = (n >> 2) * 256, c = COLORI[n]; x.save(); x.beginPath(); x.rect(X, Y, 256, 256); x.clip(); x.fillStyle = n > 8 ? '#fbf4e2' : c;
  x.fillRect(X, Y, 256, 256); if (n > 8) { x.fillStyle = c; x.fillRect(X, Y + 72, 256, 112); }
  if (n) for (const u of [64, 192]) { x.save(); x.translate(X + u, Y + 128); x.scale(1, 2); x.fillStyle = '#fbf4e2'; x.beginPath(); x.arc(0, 0, 21, 0,
    6.3); x.fill(); x.fillStyle = '#14141c'; x.font = '900 ' + (n > 9 ? 23 : 28) + 'px "Arial Black",system-ui,sans-serif'; x.textAlign = 'center';
    x.textBaseline = 'middle'; x.fillText(n, 0, 1); if (n === 6 || n === 9) x.fillRect(-7, 11, 14, 2.4); x.restore(); }
  else for (const u of [64, 192]) { x.fillStyle = '#d8392f'; x.beginPath(); x.ellipse(X + u, Y + 128, 5, 10, 0, 0, 6.3); x.fill(); }
  x.restore(); }
});

// Moquette del locale: rombi tono su tono, si vede lontana e in ombra.
export const moquette = () => tela(256, 256, x => { x.fillStyle = '#3a1c3e'; x.fillRect(0, 0, 256, 256); for (const [a, b] of [[0, 0], [128, 128], [256, 0],
  [0, 256], [256, 256]]) { for (const [r, c] of [[118, '#472549'], [86, '#56294d'], [54, '#7a3a4a'], [24, '#c07a3c']]) { x.fillStyle = c; x.beginPath();
  x.moveTo(a, b - r); x.lineTo(a + r, b); x.lineTo(a, b + r); x.lineTo(a - r, b); x.fill(); } } semina(8); for (let i = 0; i < 5000; i++) {
  x.fillStyle = caso() > .5 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.09)'; x.fillRect(caso() * 256, caso() * 256, 2, 2); } }, { rep: true });
// Luce che scorre nel canale: una scia chiara in testa e scura in coda.
export const scia = () => tela(256, 8, x => { const g = x.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(.06, 'rgba(255,255,255,.9)'); g.addColorStop(.3, 'rgba(255,255,255,.4)'); g.addColorStop(.7, 'rgba(255,255,255,.07)');
  g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g;
  x.fillRect(0, 0, 256, 8); }, { rep: true, srgb: false });
