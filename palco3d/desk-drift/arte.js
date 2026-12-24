// Tele di Desk Drift: legno, ombre, tappetino del mouse, righelli, quaderno, foglietti, foglio da disegno, pavimento. Senza parole e senza marchi.
import { tela, caso, semina } from '../motore/fab.js';
import { P, N, LARGA, PIANO, RIPIANI, LAGO, rivaLago, CARTOLERIA, FOGLI, OGGETTI, PORTAPENNE, QUADERNO, BLOCCHETTI, TAPPETO, DISEGNO, PONTE, CAVO,
  ANELLO } from './pista.js';
const TAU = Math.PI * 2;
// Una tela disegnata con le misure `w` per `h` ma tenuta in memoria più piccola di `k`: per quello che da vicino non si vede mai.
const ridotta = (w, h, k, f, o) => tela(Math.round(w * k), Math.round(h * k), x => { x.scale(k, k); f(x, w, h); }, o);

// Rovere chiaro a tavole larghe, con la venatura nel verso lungo della scrivania. Si ripete senza stacchi ogni 14 unità.
export const legno = () => tela(1024, 1024, x => {
 semina(41); const T = ['#c4935c', '#cfa06a', '#bd8b54', '#c99963'];
 for (let k = 0; k < 4; k++) { const y0 = k * 256; x.save(); x.beginPath(); x.rect(0, y0, 1024, 256); x.clip(); x.fillStyle = T[k];
   x.fillRect(0, y0, 1024, 256);
  for (let i = 0; i < 74; i++) { const y = y0 + caso() * 256, h = .7 + caso() * 5, f = caso() * TAU, a = 2 + caso() * 9, m = 1 + (caso() * 2 | 0);
   x.fillStyle = caso() > .36 ? `rgba(92,52,22,${.04 + caso() * .1})` : `rgba(255,226,176,${.05 + caso() * .1})`; const on = u => Math.sin(u / 1024 * TAU * m +
     f) * a + Math.sin(u / 1024 * TAU * 3 + f * 2) * a * .25; x.beginPath(); for (let u = 0; u <= 1024; u += 32) x.lineTo(u, y + on(u));
   for (let u = 1024; u >= 0; u -= 32) x.lineTo(u, y + h + on(u)); x.fill(); }
  // un nodo ogni tanto
  if (k % 2) { const a = 200 + caso() * 600, b = y0 + 128; for (let r = 5; r > 0; r--) { x.strokeStyle = `rgba(96,52,20,${.1 + .05 * (5 - r)})`;
    x.lineWidth = 2.5;
   x.beginPath(); x.ellipse(a, b, r * 9, r * 4.2, 0, 0, TAU); x.stroke(); } }
  for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(80,44,18,${.05 + caso() * .09})`; x.fillRect(caso() * 1024, y0 + caso() * 256, 6 + caso() * 26, 1); }
  x.restore(); x.fillStyle = 'rgba(70,36,14,.5)'; x.fillRect(0, y0, 1024, 2); x.fillStyle = 'rgba(255,232,190,.22)'; x.fillRect(0, y0 + 2, 1024, 2); }
}, { rep: true });

// Il velo steso sopra il legno: la strada, che è la parte più chiara, le ombre dove le cose poggiano, i segni delle gomme, il cerchio di una tazza.
export const VELO = { x0: .4, x1: 96.8, z0: -9.8, z1: 58 };
// I colori restano premoltiplicati fino al programma grafico, così i bordi sfumati non diventano scuri.
export const velo = () => { const t = ridotta(1504, 1058, .74, (x, W, H) => {
 const K = VELO, s = W / (K.x1 - K.x0), X = v => (v - K.x0) * s, Z = v => (v - K.z0) * s; semina(9); x.clearRect(0, 0, W, H);
 x.lineJoin = x.lineCap = 'round'; const strada = w => { x.lineWidth = w * s; x.beginPath(); P.forEach((p, i) => i ? x.lineTo(X(p.x), Z(p.z)) : x.moveTo(X(p.x),
   Z(p.z))); x.closePath(); x.stroke(); };
 for (let k = 0; k < 6; k++) { x.strokeStyle = 'rgba(70,34,12,.045)'; strada(LARGA * 2 + 2.6 - k * .34); }
 for (let k = 0; k < 7; k++) { x.strokeStyle = 'rgba(255,238,208,.072)'; strada(LARGA * 2 + .35 - k * .2); }
 // gomma lasciata nelle curve e nelle frenate
 for (let i = 0; i < 40; i++) { const da = caso() * N | 0, l = 30 + caso() * 70, o = (caso() - .5) * 2.8, f = caso() * 6; x.strokeStyle = `rgba(52,30,18,${.05 +
   caso() * .07})`; x.lineWidth = .11 * s; for (const d of [-.2, .2]) { x.beginPath(); for (let j = 0; j < l; j++) { const p = P[(da + j) % N], w = o + d +
   Math.sin(j / l * 3 + f) * .5; x[j ? 'lineTo' : 'moveTo'](X(p.x + p.nx * w), Z(p.z + p.nz * w)); } x.stroke(); } }
 const nuvola = (a, b, r, c, k = 1) => { x.save(); x.translate(X(a), Z(b)); x.scale(1, k); const g = x.createRadialGradient(0, 0, 0, 0, 0, r * s);
   g.addColorStop(0, `rgba(${c[0]})`); g.addColorStop(.55, `rgba(${c[1]})`); g.addColorStop(1, `rgba(${c[2]})`); x.fillStyle = g; x.fillRect(-r * s, -r * s,
   r * s * 2, r * s * 2); x.restore(); }, OMBRA = ['48,20,6,.62', '48,20,6,.34', '48,20,6,0'];
 for (const o of OGGETTI) nuvola(o.x, o.z + .1, o.r * 1.32 + .2, OMBRA); nuvola(PORTAPENNE.x, PORTAPENNE.z + .1, PORTAPENNE.r * 1.5, OMBRA);
 // rettangoli sfumati sotto le cose lunghe
 const sotto = (o, m = .3, f = .1) => { x.save(); x.translate(X(o.x), Z(o.z)); x.rotate(o.a || 0); for (let k = 0; k < 6; k++) { const e = m * (1 - k / 5);
   x.fillStyle = `rgba(48,20,6,${f})`; x.fillRect((-o.l / 2 - e) * s, (-o.w / 2 - e) * s, (o.l + e * 2) * s, (o.w + e * 2) * s); } x.restore(); };
 for (const o of CARTOLERIA) sotto(o, .34, .1); for (const o of FOGLI) sotto(o, .12, .06); sotto(QUADERNO, .55, .1);
   for (const o of BLOCCHETTI) sotto(o, .35, .08); sotto(TAPPETO, .2, .05); sotto(DISEGNO, .16, .05);
 // le due rampe di gomma, il cavo del mouse e l'anello elastico
 for (const s of [1, -1]) sotto({ x: s > 0 ? PONTE.x0 + 1.9 : PONTE.x1 - 1.9, z: PONTE.z + .1, l: 3.2, w: PONTE.largo * 2 }, .3, .09);
 for (const { punti, r } of [CAVO, ANELLO]) for (let k = 0; k < 3; k++) { x.strokeStyle = 'rgba(48,20,6,.16)'; x.lineWidth = (r * 3.4 - k * .1) * s;
   x.beginPath(); punti.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](X(a + .05), Z(b + .1))); x.stroke(); }
 // il bordo del lago ha bagnato il legno
 for (let k = 0; k < 5; k++) { x.fillStyle = 'rgba(28,30,96,.13)'; x.beginPath(); for (let i = 0; i <= 72; i++) {
   const a = i / 72 * TAU, r = rivaLago(a) + .62 -
   k * .13; x[i ? 'lineTo' : 'moveTo'](X(LAGO.x + Math.cos(a) * r), Z(LAGO.z + Math.sin(a) * r)); } x.fill(); }
 for (let i = 0; i < 26; i++) { const a = caso() * TAU, r = rivaLago(a) + .5 + caso() ** 2 * 2.2, q = .05 + caso() * .16; x.fillStyle = 'rgba(30,38,140,.85)';
   x.beginPath(); x.arc(X(LAGO.x + Math.cos(a) * r), Z(LAGO.z + Math.sin(a) * r), q * s, 0, TAU); x.fill(); }
 // cerchi lasciati dalla tazza e scarabocchi a matita
 for (const [a, b, r] of [[91.6, 10.2, 1.2], [41.6, 36.4, 1.25], [23.6, 21.6, 1.2]]) for (let k = 0; k < 3; k++) { x.strokeStyle = `rgba(104,52,16,${.16 + k *
   .05})`; x.lineWidth = (.2 - k * .05) * s; x.beginPath(); x.arc(X(a), Z(b), r * s, k * .9 + .4, k * .9 + 5.2); x.stroke(); }
 x.strokeStyle = 'rgba(60,44,40,.4)'; x.lineWidth = 1.6; for (const [a, b] of [[37, 34.2], [62.4, 28.6], [43.4, 5.2], [92, 33]]) { x.beginPath();
   for (let i = 0; i < 60; i++) { const t = i / 60 * TAU * 3; x.lineTo(X(a + Math.cos(t) * (.4 + i * .012) + i * .02), Z(b + Math.sin(t) * (.3 + i * .008))); }
   x.stroke(); }
 // il legno è più scuro dove gira verso il bordo
 x.strokeStyle = 'rgba(58,26,8,.12)'; for (let k = 0; k < 5; k++) { x.lineWidth = (1.5 - k * .26) * s; x.beginPath();
   for (const L of [PIANO, ...RIPIANI.map(o => o.bordo)]) { L.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](X(a), Z(b))); x.closePath(); }
   x.stroke(); }
}, { srgb: false }); t.premultiplyAlpha = true; return t; };

// Tappetino del mouse: blu notte, tre fasce, due anelli e una fila di scacchi; bordo cucito.
export const tappetino = (l, w) => ridotta(768, Math.round(768 * w / l), .72, (x, W, H) => {
 const s = W / l, g = x.createLinearGradient(0, 0, W * .3, H); g.addColorStop(0, '#4a5f9c'); g.addColorStop(1, '#26315f'); x.fillStyle = g;
   x.fillRect(0, 0, W, H);
 semina(77); x.fillStyle = 'rgba(20,28,66,.34)'; for (let i = 0; i < 3; i++) { const a = W * (.66 + i * .11); x.beginPath(); x.moveTo(a, 0);
   x.lineTo(a + s * .8, 0); x.lineTo(a - s * 4.2, H); x.lineTo(a - s * 5, H); x.fill(); }
 x.strokeStyle = 'rgba(150,190,220,.34)'; x.lineWidth = .07 * s; for (const r of [3.7, 3.95, 4.3]) { x.beginPath();
   x.ellipse(W / 2, H / 2, r * s * 1.12, r * s, 0,
   0, TAU); x.stroke(); }
 for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) { x.fillStyle = 'rgba(128,160,205,.6)';
   x.fillRect(W - (3.2 - i * .32) * s, H - (1.7 - j * .32) * s, .32 * s, .32 * s); }
 for (let i = 0; i < 4200; i++) { x.fillStyle = caso() > .5 ? 'rgba(255,255,255,.05)' : 'rgba(10,14,40,.08)';
   x.fillRect(caso() * W, caso() * H, 2 + caso() * 3, 1.4); }
 x.strokeStyle = 'rgba(16,22,52,.9)'; x.lineWidth = .3 * s; x.strokeRect(.15 * s, .15 * s, W - .3 * s, H - .3 * s); x.strokeStyle = 'rgba(160,214,226,.85)';
   x.lineWidth = .06 * s; x.setLineDash([.22 * s, .16 * s]); x.strokeRect(.42 * s, .42 * s, W - .84 * s, H - .84 * s); x.setLineDash([]);
});

// Foglio a quadretti con la curva disegnata a compasso: tre archi, gli assi a tratteggio, le tacche. Due pezzi di nastro lo tengono fermo.
export const disegno = (l, w) => ridotta(480, Math.round(480 * w / l), .8, (x, W, H) => {
 const s = W / l; x.fillStyle = '#fbf8e8'; x.fillRect(0, 0, W, H); for (let i = 1; i < l / .3; i++) { x.strokeStyle = i % 5 ? 'rgba(70,130,170,.2)' :
   'rgba(70,130,170,.42)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(i * .3 * s, 0); x.lineTo(i * .3 * s, H); x.stroke(); }
 for (let i = 1; i < w / .3; i++) { x.strokeStyle = i % 5 ? 'rgba(70,130,170,.2)' : 'rgba(70,130,170,.42)'; x.beginPath(); x.moveTo(0, i * .3 * s);
   x.lineTo(W, i * .3 * s); x.stroke(); }
 const a = W / 2 - 1.18 * s, b = H / 2 + 1.47 * s; for (const [r, c, g] of [[1.92, '#7f98a8', 2], [2.9, '#265484', 4], [3.35, '#7f98a8', 2]]) {
   x.strokeStyle = c;
   x.lineWidth = g; x.beginPath(); x.arc(a, b, r * s, -2, .48); x.stroke(); }
 x.strokeStyle = '#4a6f96'; x.lineWidth = 2; x.setLineDash([10, 8]); for (const [u, v] of [[2.67, -2.57], [0, -3.98]]) { x.beginPath(); x.moveTo(a, b);
   x.lineTo(a + u * s, b + v * s); x.stroke(); } x.setLineDash([]); for (let t = -1.85; t < .46; t += Math.PI / 12) { x.beginPath();
   x.moveTo(a + Math.cos(t) * 2.8 * s, b + Math.sin(t) * 2.8 * s); x.lineTo(a + Math.cos(t) * 3.03 * s, b + Math.sin(t) * 3.03 * s); x.stroke(); }
 x.fillStyle = '#cb3f46'; x.beginPath(); x.arc(a, b, 5, 0, TAU); x.fill(); x.fillStyle = 'rgba(232,191,119,.85)';
   for (const [u, v] of [[.75, .6], [l - .75, w - .6]]) { x.save(); x.translate(u * s, v * s); x.rotate(-.65); x.fillRect(-.95 * s, -.26 * s, 1.9 * s, .52 * s);
   x.restore(); }
});
// I disegnini sui tre blocchetti: una coppa, un aeroplano di carta, un cronometro. `c` = colore del foglio.
export const appunto = (n, c) => ridotta(256, 256, .75, (x, W) => { x.fillStyle = c; x.fillRect(0, 0, W, W); const g = x.createLinearGradient(0, 0, 0, W);
 g.addColorStop(0, 'rgba(120,60,20,.2)'); g.addColorStop(.16, 'rgba(120,60,20,0)'); g.addColorStop(1, 'rgba(255,255,255,.22)'); x.fillStyle = g;
   x.fillRect(0, 0, W, W); x.translate(128, 136); x.rotate(-.09); x.strokeStyle = '#2b4b78'; x.lineWidth = 7; x.lineJoin = x.lineCap = 'round';
 const via = (Q, chiuso) => { x.beginPath(); for (const q of Q) x.lineTo(...q); if (chiuso) x.closePath(); x.stroke(); };
 if (n === 0) { for (const s of [-1, 1]) { x.beginPath(); x.arc(s * 46, -19, 23, s < 0 ? 1.3 : 4.4, s < 0 ? 5 : 8.2); x.stroke(); } x.beginPath();
   x.moveTo(-48, -44);
   x.lineTo(48, -44); x.bezierCurveTo(47, 45, -47, 43, -48, -44); x.fillStyle = c; x.fill(); x.stroke(); via([[0, 24], [0, 48]]); via([[-28, 56], [28, 56]]);
   x.fillStyle = '#2b4b78'; x.font = '800 44px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('1', 0, -14); }
 else if (n === 1) { x.fillStyle = '#fff3da'; x.beginPath(); for (const q of [[-81, -10], [72, -55], [25, 57], [-10, 27], [-34, 40], [-32, 11]]) x.lineTo(...q);
   x.closePath(); x.fill(); x.stroke(); x.lineWidth = 5; via([[-32, 11], [72, -55], [-20, 18], [25, 57]]); via([[-20, 18], [-34, 40]]); }
 else { x.beginPath(); x.arc(0, 7, 54, 0, TAU); x.stroke(); via([[0, 7], [0, -28]]); via([[0, 7], [27, -10]]); via([[0, -48], [0, -60]]);
   via([[-13, -62], [13, -62]]);
   via([[39, -33], [46, -41]]); x.lineWidth = 3; for (let i = 0; i < 12; i++) { const t = i / 12 * TAU, u = Math.cos(t), v = Math.sin(t);
   via([[u * 40, 7 + v * 40], [u * 45, 7 + v * 45]]); } }
});

// Scala di un righello: tacche e numeri. `n` = quanti centimetri, `c` = [fondo, inchiostro, fondo in basso]. `frecce` = da quale centimetro in poi ci sono le
// punte di freccia stampate, rivolte verso lo zero: dicono che da lì si passa. `capi` = colore del filo sulle due piastre scure ai capi, se ci sono.
export const scala = (n, c, w = 768, h = 192, { frecce = n, capi = null } = {}) => tela(w, h, x => {
 const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, c[0]); g.addColorStop(1, c[2] || c[0]); x.fillStyle = g; x.fillRect(0, 0, w, h);
 x.fillStyle = c[1]; const m = w * (capi ? .11 : .095), p = (w - 2 * m) / (n * 10); for (let i = 0; i <= n * 10; i++) {
   const l = i % 10 ? i % 5 ? .1 : .16 : .24,
   a = m + i * p; x.fillRect(a - (i % 10 ? 1 : 1.6), 0, i % 10 ? 2 : 3.2, h * l); if (i % 10 === 0) { x.font = `800 ${h * .2 | 0}px system-ui,sans-serif`;
   x.textAlign = 'center'; x.textBaseline = 'top'; x.fillText(i / 10, a, h * .28); } }
 for (let k = n - 1.1; k > frecce; k -= 1.7) { const a = m + k * 10 * p, d = p * 7, y = h * .74, r = h * .15; x.fillStyle = '#ff6a2b'; x.beginPath();
   for (const [u, v] of [[d, -1], [d * .4, -1], [-d * .5, 0], [d * .4, 1], [d, 1], [d * .1, 0]]) x.lineTo(a + u, y + v * r); x.fill(); }
 if (capi) for (const s of [0, 1]) { const l = w * .085, a = s ? w - l : 0; x.fillStyle = '#243150'; x.fillRect(a, 0, l, h); x.fillStyle = capi;
   x.fillRect(s ? a + l * .1 : a + l * .72, h * .05, l * .18, h * .9); for (const y of [.2, .8]) { x.fillStyle = '#e7b455'; x.beginPath();
   x.arc(a + l * (s ? .62 : .38), h * y, h * .055, 0, TAU); x.fill(); x.strokeStyle = '#6d4313'; x.lineWidth = 2; x.beginPath();
   x.moveTo(a + l * (s ? .62 : .38) - h * .03, h * (y + .025)); x.lineTo(a + l * (s ? .62 : .38) + h * .03, h * (y - .025)); x.stroke(); } }
});

// Pagina di quaderno: righe, margine e disegni di chi si annoiava: una pista, una macchinina, stelle.
export const pagina = () => ridotta(640, 816, .8, (x, W, H) => {
 semina(3); x.fillStyle = '#fbf6e6'; x.fillRect(0, 0, W, H); x.strokeStyle = 'rgba(92,140,190,.55)'; x.lineWidth = 1.6; for (let i = 1; i < 21; i++) {
   x.beginPath();
   x.moveTo(40, i * 38); x.lineTo(W - 14, i * 38); x.stroke(); } x.strokeStyle = 'rgba(226,90,90,.6)'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(104, 0);
   x.lineTo(104, H); x.stroke();
 const tratto = (c, w, f) => { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = x.lineCap = 'round'; for (const d of [0, 1]) { x.beginPath(); f((a, b, q) =>
   x[q ? 'moveTo' : 'lineTo'](a + (caso() - .5) * 2.4 + d, b + (caso() - .5) * 2.4 + d)); x.stroke(); } };
 // la pista vista dall'alto, come la disegnerebbe un bambino
 const S = 4.9, ox = 118, oy = 372; for (const k of [1, -1]) tratto('#2f55c8', 3, v => { for (let i = 0; i <= 90; i++) {
   const p = P[Math.round(i / 90 * N) % N];
   v(ox + (p.x + p.nx * k * 1.9) * S, oy + (p.z + p.nz * k * 1.9) * S, !i); } });
 // macchinina
 tratto('#d8382f', 4, v => { for (const [a, b, q] of [[180, 190, 1], [186, 158], [232, 152], [262, 118], [352, 116], [392, 152], [446, 160], [450,
   192], [180, 190]])
   v(a, b, q); }); for (const a of [236, 398]) tratto('#30343e', 4, v => { for (let i = 0; i <= 20;
     i++) v(a + Math.cos(i / 20 * TAU) * 24, 194 + Math.sin(i / 20 *
   TAU) * 24, !i); }); tratto('#30343e', 2.4, v => { for (let i = 0; i < 4; i++) { v(90 + i * 8, 130 + i * 18, 1); v(160 - i * 6, 130 + i * 18); } });
 for (const [a, b, r] of [[540, 90, 26], [580, 164, 16], [508, 206, 14]]) tratto('#e8a31c', 3, v => { for (let i = 0; i <= 10; i++) { const t = i / 10 * TAU -
   1.57, q = i % 2 ? r * .45 : r; v(a + Math.cos(t) * q, b + Math.sin(t) * q, !i); } });
});

// Pavimento della stanza: doghe scure, viste da lontano e in ombra. E il tappeto.
export const doghe = () => ridotta(512, 512, .75, x => { semina(12); for (let k = 0; k < 8; k++) for (let j = 0; j < 2; j++) {
  const v = .82 + caso() * .3, X = j * 256 + (k %
  2) * 128; for (const o of [0, -512]) { x.fillStyle = `rgb(${112 * v | 0},${74 * v | 0},${52 * v | 0})`; x.fillRect(X + o, k * 64, 256, 64); x.fillStyle =
  'rgba(30,14,8,.6)'; x.fillRect(X + o, k * 64, 256, 2); x.fillRect(X + o, k * 64, 2, 64); } } for (let i = 0; i < 1400; i++) { x.fillStyle =
  `rgba(30,14,6,${.05 + caso() * .1})`; x.fillRect(caso() * 512, caso() * 512, 10 + caso() * 40, 1.4); } }, { rep: true });
export const tappeto = () => ridotta(512, 512, .75, x => { x.fillStyle = '#d9633f'; x.fillRect(0, 0, 512, 512);
  const C = ['#f2c14e', '#2f7f86', '#f6ead2', '#b83b46',
  '#2f7f86', '#f2c14e']; C.forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(256, 256, 236 - i * 38, 0, TAU); x.fill(); }); semina(4);
    for (let i = 0; i <
  5000; i++) { x.fillStyle = caso() > .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.1)'; x.fillRect(caso() * 512, caso() * 512, 3, 2); } });
// La luce sotto i tasti: viola, rosa, arancio, a fasce morbide.
export const arcobaleno = () => tela(256, 64, (x, W, H) => { const g = x.createLinearGradient(0, 0, W, H * .6);
  ['#4b5bff', '#b04dff', '#ff4fa0', '#ff8a3c', '#ffd23f'].forEach((c, i) =>
  g.addColorStop(i / 4, c)); x.fillStyle = g; x.fillRect(0, 0, W, H); });
// Fascio della lampada: pieno in alto, niente in basso.
export const fascio = () => tela(8, 128, (x, W, H) => { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(255,255,255,.9)');
  g.addColorStop(.5, 'rgba(255,255,255,.3)');
  g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H); });
// Quadrante della sveglia: tacche e quattro numeri.
export const quadrante = () => tela(256, 256, x => { x.fillStyle = '#fff9ea'; x.fillRect(0, 0, 256, 256); x.strokeStyle = 'rgba(47,167,160,.5)';
  x.lineWidth = 5; x.beginPath(); x.arc(128, 128, 116, 0, TAU); x.stroke();
 x.fillStyle = '#24305a'; for (let i = 0; i < 60; i++) { const g = i % 5 === 0; x.save(); x.translate(128, 128); x.rotate(i / 60 * TAU);
   x.fillRect(g ? -3.5 : -1, -112, g ? 7 : 2, g ? 18 : 9); x.restore(); }
 x.font = '800 40px system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
   for (const [n, a, b] of [[12, 128, 54], [3, 204, 130], [6, 128, 206], [9, 52, 130]]) x.fillText(n, a, b); });
// Lo sfondo del monitor: un sole basso dietro le colline e una strada che ci va incontro.
export const sfondo = (W, H) => tela(W, H, x => { const g = x.createLinearGradient(0, 0, 0, H);
  [['#3a2f7d', 0], ['#a9478f', .34], ['#ff8a5c', .56], ['#ffd58a', .7]].forEach(([c, t]) => g.addColorStop(t, c)); x.fillStyle = g;
 x.fillRect(0, 0, W, H); const cx = W * .56, y = H * .66, r = Math.min(W, H) * .2; x.fillStyle = '#fff0c2'; x.beginPath();
   x.arc(cx, y - r * .35, r, 0, TAU); x.fill(); semina(15); [['#8a3f86', .62, .1], ['#5a2f74', .7, .08],
 ['#2f2458', .79, .06]].forEach(([c, b, a], k) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= 40;
   i++) x.lineTo(i / 40 * W, H * (b + a * Math.sin(i * (.32 + k * .13) + k * 2) * .6 + a * .4 * Math.sin(i * .9 +
 k))); x.lineTo(W, H); x.fill(); }); x.fillStyle = '#17122f'; x.beginPath(); x.moveTo(W * .2, H);
   x.quadraticCurveTo(cx - W * .02, H * .9, cx, H * .76); x.quadraticCurveTo(cx + W * .06, H * .9, W * .86, H); x.fill();
 x.strokeStyle = '#ffd58a'; x.lineWidth = Math.max(2, W * .006); x.setLineDash([H * .03, H * .03]); x.beginPath(); x.moveTo(W * .53, H);
   x.quadraticCurveTo(cx + W * .01, H * .9, cx, H * .77); x.stroke(); x.setLineDash([]); });
