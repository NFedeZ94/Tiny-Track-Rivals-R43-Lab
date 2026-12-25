// Tele disegnate a mano per il bagno. Nessuna scritta: solo emblemi, trame e riflessi.
import { tela, caso } from '../motore/fab.js'; import { TAU } from '../motore/forme.js';
import { PIANO, P, N, LARGA, LAVABO, ACQUA, CAPI, suTaglio, TAGLIO, D } from './pista.js';
const cerchio = (x, X, Y, r, f, a = 0, b = TAU) => { x.beginPath(); x.arc(X, Y, r, a, b); if (f) { x.fillStyle = f; x.fill(); } };

// Schiuma fitta: bolle di tutte le misure, ognuna con l'orlo azzurro e due riflessi. Si ripete senza giunte.
export const schiuma = () => tela(512, 512, (x, w) => {
 x.fillStyle = '#e4fbff'; x.fillRect(0, 0, w, w); x.lineCap = 'round'; const L = [];
 for (const [n, a, b] of [[60, 30, 46], [170, 16, 28], [520, 6, 14]]) for (let i = 0; i < n; i++) L.push([caso() * w, caso() * w, a + caso() * (b - a)]);
 for (const [X0, Y0, r] of L) for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) {
  const X = X0 + dx, Y = Y0 + dy; if (X < -r - 4 || X > w + r + 4 || Y < -r - 4 || Y > w + r + 4) continue;
  const g = x.createRadialGradient(X - r * .3, Y - r * .35, r * .1, X, Y, r); g.addColorStop(0, '#ffffff'); g.addColorStop(.62, '#f3fdff');
  g.addColorStop(.9, '#c3ecf8'); g.addColorStop(1, '#8fd0e6'); cerchio(x, X, Y, r, g); x.strokeStyle = 'rgba(70,160,196,.55)'; x.lineWidth = Math.max(1, r * .06);
  x.stroke(); x.strokeStyle = '#ffffff'; x.lineWidth = Math.max(1, r * .13); x.beginPath(); x.arc(X, Y, r * .7, 3.5, 4.8); x.stroke();
  x.lineWidth = Math.max(1, r * .08); x.beginPath(); x.arc(X, Y, r * .72, .4, 1.5); x.stroke(); cerchio(x, X - r * .28, Y - r * .4, r * .14, '#ffffff'); }
}, { rep: true });

// Etichette senza parole: uno spicchio d'arancia, una goccia, due foglie. Il disegno sta al centro di una fascia bianca.
export const etichetta = tipo => tela(512, 256, (x, w, h) => { x.scale(.5, .5); w *= 2; h *= 2;
 x.fillStyle = '#fbfdff'; x.fillRect(0, 0, w, h); const X = w / 2, Y = h / 2;
 if (tipo === 'arancia') { x.fillStyle = '#ffb13d'; x.fillRect(0, 0, w, 26); x.fillRect(0, h - 26, w, 26); cerchio(x, X, Y, 176, '#ff7f1f'); cerchio(x, X, Y, 150,
   '#ffe9bd'); for (let i = 0; i < 9; i++) { x.save(); x.translate(X, Y); x.rotate(i / 9 * TAU); x.fillStyle = '#ff9a2b'; x.beginPath(); x.moveTo(0, -18);
   x.lineTo(40, -118); x.quadraticCurveTo(0, -148, -40, -118); x.closePath(); x.fill(); x.restore(); } x.fillStyle = '#3fae5a'; x.beginPath();
   x.ellipse(X + 118, Y - 166, 74, 30, -.6, 0, TAU); x.fill(); }
 if (tipo === 'goccia') { x.fillStyle = '#d9ccf7'; x.fillRect(0, 0, w, 20); x.fillRect(0, h - 20, w, 20); x.fillStyle = '#2f8fe0'; const go = (X, Y, k) => {
   x.beginPath(); x.moveTo(X, Y - 170 * k); x.bezierCurveTo(X + 60 * k, Y - 60 * k, X + 120 * k, Y, X + 120 * k, Y + 62 * k); x.bezierCurveTo(X + 120 * k, Y + 190 * k,
     X - 120 * k, Y + 190 * k, X - 120 * k, Y + 62 * k); x.bezierCurveTo(X - 120 * k, Y, X - 60 * k, Y - 60 * k, X, Y - 170 * k); x.fill(); }; go(X, Y, 1);
   x.fillStyle = '#8fd0ff'; go(X - 34, Y + 60, .34); for (const s of [-1, 1]) { x.fillStyle = '#b7a2ee'; go(X + s * 210, Y + 60, .42); } }
 if (tipo === 'foglia') { x.fillStyle = '#bfe8c8'; x.fillRect(0, 0, w, 20); x.fillRect(0, h - 20, w, 20); for (const s of [-1, 1]) { x.save(); x.translate(X, Y + 92);
   x.scale(s, 1); x.rotate(.5); x.fillStyle = s > 0 ? '#2fae66' : '#1d8f55'; x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(90, -30, 150, -120, 120, -230);
   x.bezierCurveTo(40, -210, -20, -120, 0, 0); x.fill(); x.strokeStyle = '#d6f6dc'; x.lineWidth = 9; x.beginPath(); x.moveTo(6, -14);
   x.quadraticCurveTo(66, -100, 104, -196); x.stroke(); x.restore(); } }
});

// Il tubetto di dentifricio: onde blu e menta con una stella. `u` corre lungo il tubo, `v` gli gira attorno.
export const tubetto = () => tela(512, 256, (x, w, h) => { x.scale(.5, .5); w *= 2; h *= 2;
 x.fillStyle = '#f7fdff'; x.fillRect(0, 0, w, h); const onda = (y, a, c, f) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 64; i++)
   x.lineTo(i / 64 * w, y + Math.sin(i / 64 * 7 + f) * a); x.lineTo(w, h); x.fill(); };
 onda(h * .5, 40, '#8fe8e0', .4); onda(h * .6, 44, '#1fb5d8', .9); onda(h * .74, 46, '#1f5fd0', 1.5); const stella = (X, Y, r) => { x.fillStyle = '#ffffff'; x.beginPath();
   for (let i = 0; i < 8; i++) { const a = i / 8 * TAU - Math.PI / 2, q = i % 2 ? r * .3 : r; x.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } x.fill(); };
 stella(w * .62, h * .56, 74); stella(w * .72, h * .44, 34); stella(w * .53, h * .7, 26); x.fillStyle = '#d9e6ee'; x.fillRect(0, 0, 60, h);
 x.strokeStyle = '#a9bfcd'; x.lineWidth = 5; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(8 + i * 11, 0); x.lineTo(8 + i * 11, h); x.stroke(); }
});

// Lo specchio: cielo riflesso e lame di luce oblique.
export const specchio = () => tela(1024, 256, (x, w, h) => {
 const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#5fa9c4'); g.addColorStop(.45, '#c4ecf5'); g.addColorStop(.72, '#eafcff'); g.addColorStop(1, '#8cc6d8');
 x.fillStyle = g; x.fillRect(0, 0, w, h); for (const X of [40, 250, 470, 700, 910]) for (const [d, l] of [[0, 62], [84, 16]]) { x.fillStyle = 'rgba(255,255,255,.42)';
   x.beginPath(); x.moveTo(X + d, h); x.lineTo(X + d + 74, 0); x.lineTo(X + d + 74 + l, 0); x.lineTo(X + d + l, h); x.fill(); }
});

// Spugna vista da sopra: pori di tutte le misure. Si stende intera, una volta sola.
export const spugna = () => tela(512, 288, (x, w, h) => {
 x.fillStyle = '#ffd23a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const X = caso() * w, Y = caso() * h, r = 2 + caso() ** 2 * 11; x.fillStyle = '#d99a14';
   x.beginPath(); x.ellipse(X, Y, r, r * .72, caso() * 3, 0, TAU); x.fill(); x.fillStyle = '#a86d08'; x.beginPath(); x.ellipse(X + r * .1, Y - r * .14, r * .66,
     r * .44, 0, 0, TAU); x.fill(); x.strokeStyle = 'rgba(255,246,190,.8)'; x.lineWidth = 1.4; x.beginPath(); x.arc(X, Y, r * .9, .5, 2.4); x.stroke(); }
});

// Spugna di cotone dell'asciugamano: riccioli fitti in chiaroscuro, da moltiplicare al colore.
export const riccioli = () => tela(256, 256, (x, w) => { x.fillStyle = '#e9e9e9'; x.fillRect(0, 0, w, w); for (let i = 0; i < 2600; i++) { const X = caso() * w, Y = caso() * w,
  r = 2.5 + caso() * 3; for (const dx of [-w, 0, w]) for (const dy of [-w, 0, w]) { if (X + dx < -8 || X + dx > w + 8 || Y + dy < -8 || Y + dy > w + 8) continue;
   x.strokeStyle = i % 2 ? 'rgba(255,255,255,.75)' : 'rgba(150,150,150,.55)'; x.lineWidth = 1.5; x.beginPath(); x.arc(X + dx, Y + dy, r, i, i + 3.6); x.stroke(); } } }, {
  rep: true });

// Il pavimento quindici unità più sotto: mosaico di esagoni chiari.
export const mosaico = () => tela(512, 444, (x, w, h) => { x.fillStyle = '#7f98a6'; x.fillRect(0, 0, w, h); const r = 41, a = r * Math.sqrt(3), n = Math.round(w / a);
 const A = w / n, B = h / 6; for (let j = -1; j < 8; j++) for (let i = -1; i <= n; i++) { const X = (i + (j % 2 ? .5 : 0)) * A, Y = j * B, k = (i + n) % n * 7 + (j + 6) % 6 * 13;
   x.fillStyle = k % 9 === 0 ? '#5fb0b4' : ['#dfe9ec', '#d3e0e5', '#e8f0f1'][k % 3]; x.beginPath(); for (let q = 0; q < 6; q++) { const t = q / 6 * TAU + Math.PI / 6;
     x.lineTo(X + Math.cos(t) * r * .95, Y + Math.sin(t) * r * .95 * B / (r * 1.5)); } x.fill(); } }, { rep: true });

// Il velo che si stende su piastrelle e lavabo, visto da sopra: la strada pulita e chiara, la conca appena azzurra dove la strada non passa, le ombre morbide
// sotto le cose. Serve a leggere il percorso da lontano; di preciso lo segnano le bolle.
export const VELO = { x0: PIANO.x0, z0: PIANO.z0, x1: PIANO.x1, z1: PIANO.z1 };
export const velo = () => { const k = 16, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = x.lineCap = 'round'; const strada = new Path2D; P.forEach((p, i) => i ? strada.lineTo(p.x, p.z) : strada.moveTo(p.x, p.z)); strada.closePath();
 const conca = new Path2D; conca.ellipse(LAVABO.x, LAVABO.z, LAVABO.rx * .93, LAVABO.rz * .93, 0, 0, TAU); void D;
 // nella conca: azzurro ovunque, poi si toglie la strada
 x.save(); x.clip(conca); x.fillStyle = 'rgba(92,176,214,.66)'; x.fillRect(VELO.x0, VELO.z0, 99, 60); x.globalCompositeOperation = 'destination-out'; for (const [w, a] of [[2.3, .25], [2.1, .35], [1.98, .5], [1.9, .7]]) { x.strokeStyle = `rgba(0,0,0,${a})`; x.lineWidth = LARGA * w; x.stroke(strada); } x.restore();
 // fuori dalla conca: la strada è una fascia più chiara; sotto lo spazzolino non c'è, perché lì non si passa
 x.save(); const fuori = new Path2D, aperta = new Path2D, da = Math.ceil(D.brush.end * N) - 8, passi = N - da + Math.floor(D.brush.start * N) + 4;
 for (let i = 0; i <= passi; i++) { const p = P[(da + i) % N]; if (i) aperta.lineTo(p.x, p.z); else aperta.moveTo(p.x, p.z); } x.lineCap = 'butt'; fuori.rect(VELO.x0, VELO.z0, 99, 60); fuori.addPath(conca); x.clip(fuori, 'evenodd'); for (const [w, a] of [[2.24, .06], [2.08, .09], [1.94, .13]]) { x.strokeStyle = `rgba(232,255,250,${a})`; x.lineWidth = LARGA * w; x.stroke(aperta); } x.restore();
 // la riva: un filo più scuro dove l'acqua tocca la ceramica
 x.strokeStyle = 'rgba(40,130,175,.5)'; x.lineWidth = .16; x.beginPath(); x.arc(ACQUA.x, ACQUA.z, ACQUA.r - .05, 0, TAU); x.stroke();
 // ombra morbida sotto i due capi della schiuma
 x.strokeStyle = 'rgba(30,96,130,.16)'; for (const w of [2.9, 2.5]) { x.lineWidth = w; x.beginPath(); for (let t = CAPI[0]; t <= CAPI[1]; t += .01) { const o = suTaglio(t); x.lineTo(o.x + .1, o.z + .18); } x.stroke(); } void TAGLIO;
 }, { srgb: false }); t.premultiplyAlpha = true; return t; };
