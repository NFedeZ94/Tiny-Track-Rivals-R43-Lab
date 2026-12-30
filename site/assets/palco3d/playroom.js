/* Tiny Track Rivals — Playroom Panic in 3D, tutto in un file. Lo carica il palco (palco3d.js) quando si sceglie questo circuito, con le sue classi di
 * three.js (`T`) e gli attrezzi comuni (`A`, attrezzi.js). Qui c'è solo quello che si vede: la gara la decidono il gioco e `js/70f-playroom-3d.js`.
 * Sezioni: pista (dove sta ogni cosa e che cosa ferma un'auto, senza grafica: la usano anche le prove in Node), pezzi (i giocattoli), arte (tele
 * disegnate), cordoli, mosse (ciò che si muove), mondo (ciò che sta fermo), scena (luci e colori), stato (che cosa legge dalla gara), circuito (quello
 * che riceve il palco). */
(window.TTRScene3D ??= {})['playroom-panic'] = (T, A) => {
'use strict';
const B = {};
B.pista = (() => {
const { PX, lerp, smooth, clamp, mod } = A.base;
const { campiona } = A.tracciato;
// Playroom Panic in 3D sulla mappa finale P1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo forme e
// quote. Strada, tappeto, castello, binari di legno, orsetto, casetta, baule, anelli e trenino vengono dalla mappa (`30-season-tracks.js`).

const D = globalThis.TTRSeason.get('playroom-panic').track, px = v => v / PX;
const LARGA = px(D.laneHalf);
const T = campiona(Array.from({ length: 160 }, (_, i) => { const q = D.point(i / 160); return [px(q.x), px(q.y), LARGA]; })), { P, N } = T;
const aP = p => P[Math.round(mod(p, 1) * N) % N];
// Quanto si è fuori dal bordo della strada; negativo se si è dentro.
const fuori = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - p.w); return d; };
const lato = (p, v) => ({ x: p.x + p.nx * v, z: p.z + p.nz * v, a: p.a });
// Una scala sola per tutto quello che si vede, quella della mappa: la locomotiva è lunga nove centimetri. 1 unità = 3,04 centimetri.
const metri = v => v / .0304;

// --- il tappeto puzzle: 8 x 3 tessere di gomma, spesse un centimetro
const TAPPETO = { x0: 6.9, z0: 23.9, l: 7.5, nx: 8, nz: 3, h: metri(.01) };
TAPPETO.x1 = TAPPETO.x0 + TAPPETO.l * TAPPETO.nx; TAPPETO.z1 = TAPPETO.z0 + TAPPETO.l * TAPPETO.nz;
const suTappeto = (x, z, m = 0) => x > TAPPETO.x0 - m && x < TAPPETO.x1 + m && z > TAPPETO.z0 - m && z < TAPPETO.z1 + m;

// --- la ferrovia di legno: un anello chiuso. Corre accanto ai due rettilinei, nello stesso verso delle auto, e attraversa la strada in due punti.
// Nodi [x, z, raggio della curva].
const BINARIO = { w: metri(.04), h: metri(.012), gola: .33, taglio: .1 };
const NODI = [[70.5, 15.6, 3.7], [70.5, 23.15, 3.7], [56, 23.15, 4.2], [52.3, 18.4, 4.2], [26.6, 18.4, 4], [23.3, 22, 3.2], [14.9, 22, 3.4], [14.9, 15.6, 3.2]];
const FERROVIA = (() => {
 const L = []; const n = NODI.length;
 for (let i = 0; i < n; i++) { const [x, z, r] = NODI[i], a = NODI[(i + n - 1) % n], b = NODI[(i + 1) % n];
  const u = [a[0] - x, a[1] - z], v = [b[0] - x, b[1] - z], lu = Math.hypot(...u), lv = Math.hypot(...v); u[0] /= lu; u[1] /= lu; v[0] /= lv; v[1] /= lv;
  const g = Math.acos(clamp(u[0] * v[0] + u[1] * v[1], -1, 1)) / 2, t = r / Math.tan(g), h = r / Math.sin(g), m = [u[0] + v[0], u[1] + v[1]], lm = Math.hypot(
    ...m), C = [x + m[0] / lm * h, z + m[1] / lm * h];
  const A = [x + u[0] * t, z + u[1] * t], B = [x + v[0] * t, z + v[1] * t], a0 = Math.atan2(A[1] - C[1], A[0] - C[0]); let da = Math.atan2(B[1] - C[1], B[0] -
    C[0]) - a0; da = Math.atan2(Math.sin(da), Math.cos(da));
  const k = Math.max(4, Math.ceil(Math.abs(da) * r / .3)); for (let j = 0; j <= k; j++) L.push([C[0] + Math.cos(a0 + da * j / k) * r, C[1] + Math.sin(a0 +
    da * j / k) * r]); }
 const Q = [], passo = .25; let resto = 0; // punti equidistanti
 for (let i = 0; i < L.length; i++) { const [x, z] = L[i], [X, Z] = L[(i + 1) % L.length], d = Math.hypot(X - x, Z - z); let s = resto; while (s < d) {
   Q.push({ x: lerp(x, X, s / d), z: lerp(z, Z, s / d) }); s += passo; } resto = s - d; }
 Q.forEach((q, i) => { const a = Q[(i + Q.length - 1) % Q.length], b = Q[(i + 1) % Q.length]; q.a = Math.atan2(b.z - a.z, b.x - a.x); });
 return { Q, passo, lunga: Q.length * passo };
})();
// Il punto del binario a `s` unità dall'inizio, con la direzione di marcia.
const suFerrovia = s => { const { Q, passo } = FERROVIA, f = mod(s / passo, Q.length), i = Math.floor(f), u = f - i, a = Q[i], b = Q[(i + 1) % Q.length], d =
  Math.atan2(Math.sin(b.a - a.a), Math.cos(b.a - a.a)); return { x: lerp(a.x, b.x, u), z: lerp(a.z, b.z, u), a: a.a + d * u }; };
const sDi = (x, z) => { let d = 1e9, s = 0; FERROVIA.Q.forEach((q, i) => { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; s = i * FERROVIA.passo;
  } }); return s; };
const daFerrovia = (x, z) => { let d = 1e9; for (const q of FERROVIA.Q) d = Math.min(d, Math.hypot(q.x - x, q.z - z)); return d; };
// I due passaggi a livello: una pedana di legno larga come la strada, con lo scivolo prima e dopo i binari.
const PASSAGGI = [{ x: 64, z: 15.6 }, { x: 64, z: 23.15 }].map(o => ({ ...o, l: LARGA * 2 + .8, piano: BINARIO.w / 2 + .1, scivolo: 1.25 }));
// Le due rampe, una prima di ogni passaggio e larghe un terzo della strada: chi si trova il treno davanti lo salta, senza doversi fermare. Prima del primo sta a
// destra, in uscita di curva; prima del secondo a sinistra. { x, z } è il centro, `a` il verso di marcia, `l` la lunghezza, `h` il labbro.
const rampa = (x, z, a, l) => ({ x: x - Math.cos(a) * l / 2, z: z - Math.sin(a) * l / 2, a, l, w: LARGA * 2 / 3, h: .8 }); // dal centro del labbro
const RAMPE = [rampa(62.42, 13.4, 74 * Math.PI / 180, 2), rampa(64 + LARGA * 2 / 3 - .06, 20.95, Math.PI / 2, 2.2)];
const inRampa = (r, x, z) => { const c = Math.cos(r.a), s = Math.sin(r.a), X = x - r.x, Z = z - r.z; return { u: X * c + Z * s, v: Z * c - X * s }; };
const suRampa = (x, z) => { for (const r of RAMPE) { const { u, v } = inRampa(r, x, z); if (Math.abs(v) <= r.w / 2 && Math.abs(u) <= r.l / 2) return r.h * (
  u / r.l + .5); } return 0; };
// Il trenino: una locomotiva e tre vagoni. Aspetta alla stazione con il muso accanto alla strada (`s0`); `verso` -1 = gira al contrario dei binari, così
// attraversa prima il passaggio con la rampa e poi l'altro; `v` in unità al secondo.
const TRENO = { vetture: [{ l: metri(.091) }, { l: metri(.083) }, { l: metri(.083) }, { l: metri(.083) }], gancio: .28, v: 7.2, verso: -1, avvio: 1.8,
  w: metri(.045) };
{ let s = 0; for (const c of TRENO.vetture) { c.s = s + c.l / 2; s += c.l + TRENO.gancio; } TRENO.lungo = s - TRENO.gancio; TRENO.s0 = sDi(61.1, 23.15); }
const corsa = t => t <= 0 ? 0 : t < TRENO.avvio ? TRENO.v * t * t / (2 * TRENO.avvio) : TRENO.v * (t - TRENO.avvio / 2);
  // quanta strada ha fatto dopo t secondi
const suTreno = (t, d) => { const q = suFerrovia(TRENO.s0 + TRENO.verso * (corsa(t) - d)); return { x: q.x, z: q.z }; };
  // il punto dei binari `d` unità dietro al muso
const CADE = { da: 1.05, dura: .62 }; // quando lo spago è teso, e quanto ci mette il ponte ad abbassarsi

// --- la scorciatoia: il castello di mattoncini guarda l'entrata. La sua porta è il ponte levatoio: ci si passa sopra, si attraversa il castello e si esce
// dall'altra parte
const TAGLIO = Array.from({ length: 81 }, (_, i) => { const q = D.shortcutPoint(i / 80); return { x: px(q.x), z: px(q.y), t: i / 80 }; });
TAGLIO.forEach((q, i) => { const a = TAGLIO[Math.max(0, i - 1)], b = TAGLIO[Math.min(80, i + 1)]; q.a = Math.atan2(b.z - a.z, b.x - a.x); });
const daTaglio = (x, z) => { let d = 1e9, t = 0; for (const q of TAGLIO) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; t = q.t; } } return {
  d, t }; };
// Il castello ha un suo asse: `u` esce dalla porta verso la strada, `v` va verso chi guarda. L'origine è il centro della porta, sul filo della facciata.
const CASTELLO = { x: 56.9, z: 34.8, g: 5 * Math.PI / 180 };
const nelCastello = (u, v) => ({ x: CASTELLO.x + Math.cos(CASTELLO.g) * u + Math.sin(CASTELLO.g) * v, z: CASTELLO.z - Math.sin(CASTELLO.g) * u + Math.cos(
  CASTELLO.g) * v });
const dalCastello = (x, z) => { const a = x - CASTELLO.x, b = z - CASTELLO.z, c = Math.cos(CASTELLO.g), s = Math.sin(CASTELLO.g); return { u: a * c - b * s,
  v: a * s + b * c }; };
// Le torri quadrate { u, v, lato, righe di mattoni }: A con il tetto azzurro e B ai lati della porta, C è il mastio con il tetto rosso. La parete verso chi
// guarda va da B all'uscita; PORTA e USCITA sono le due aperture ad arco [v da, v a].
const TORRI = { A: { u: -.95, v: -2.4, l: 2.1, righe: 8 }, B: { u: -.6, v: 2.05, l: 1.45, righe: 6 }, C: { u: -3.05, v: -2.3, l: 2.5, righe: 7 } };
const PORTA = { da: -1.32, a: 1.32, h: 2.46 }, USCITA = { u: -3.78, da: -1.05, a: 1.8, h: 2.46 }, PARETE = { v: 2.06, da: -4.05, a: -1.28, righe: 4, w: .52 };
const PONTE = { ...nelCastello(.1, 0), g: CASTELLO.g, l: 2.42, w: 2.54, h: .16 }; // la cerniera; si abbassa verso la strada
// La base di mattoncini, appena più alta del tappeto.
const BASE = { h: .08, bordo: [[.36, -3.72], [.36, 2.9], [-1.5, 2.9], [-4.1, 2.5], [-4.55, 1.9], [-4.55, -3.72]] };
const suBase = (x, z) => { const { u, v } = dalCastello(x, z), L = BASE.bordo; let dentro = false, d = 9; for (let i = 0, j = L.length - 1; i < L.length; j =
  i++) { const [a, b] = L[i], [c, e] = L[j]; if (b > v !== e > v && u < (c - a) * (v - b) / (e - b) + a) dentro = !dentro; const m = c - a, n = e - b, k =
    clamp(((u - a) * m + (v - b) * n) / (m * m + n * n), 0, 1); d = Math.min(d, Math.hypot(a + m * k - u, b + n * k - v)); } return dentro ? BASE.h * smooth(
      d / .2) : 0; };
// Quanto il ponte abbassato alza una ruota sopra il tappeto.
const suPonte = (x, z) => { const { u: U, v } = dalCastello(x, z), u = U - .1; return Math.abs(v) > PONTE.w / 2 || u < -.35 || u > PONTE.l ? 0 : (BASE.h +
  PONTE.h - .06 * Math.max(0, u)) * smooth(Math.min(u + .35, PONTE.l - u) / .25); };
const FOSSATO = [[58.75, 28.5], [58.5, 29.7], [58.8, 31.1], [58.55, 32.5], [58.45, 33.8], [58.4, 35], [58.35, 36.2], [58.1, 37.15]], FOSSO = 1.2;
  // la sciarpa azzurra che fa da acqua

// --- lo xilofono sulla strada di sinistra: otto lamine, dalla nota bassa a quella alta nel verso di marcia
const XILO = { x: 10, z0: 33.3, passo: 1.12, lama: .9, n: 8, h: metri(.0105), w: i => lerp(LARGA * 2 + .5, LARGA * 2 - .55, i / 7) };
XILO.z1 = XILO.z0 - XILO.passo * XILO.n;
const suXilofono = (x, z) => { const t = (XILO.z0 - z) / XILO.passo; if (t < -.7 || t > XILO.n) return 0; const i = clamp(Math.floor(t), 0, XILO.n - 1), w =
  XILO.w(i) / 2; if (Math.abs(x - XILO.x) > w) return 0; return XILO.h * smooth(Math.min(1, (t + .7) / .7)); };
// Lo scivolo d'uscita arriva fino al pavimento, perché il tappeto finisce lì sotto.
const SCIVOLO = 1.15, suScivolo = (x, z) => { const u = (XILO.z1 - z) / SCIVOLO; return u <= 0 || u >= 1 || Math.abs(x - XILO.x) > XILO.w(7) / 2 ? 0 : (
  TAPPETO.h + XILO.h) * (1 - u); };

// --- quanto è alto il pavimento in ogni punto
const pedana = (x, z) => { let h = 0; for (const o of PASSAGGI) { const d = Math.abs(z - o.z); if (Math.abs(x - o.x) < o.l / 2 && d < o.piano + o.scivolo) h =
  Math.max(h, BINARIO.h * smooth((o.piano + o.scivolo - d) / o.scivolo * .999)); } return h; };
const tappeto = (x, z) => suTappeto(x, z) ? TAPPETO.h : 0;
const terreno = (x, z) => Math.max(tappeto(x, z) + suXilofono(x, z) + suBase(x, z), pedana(x, z), suRampa(x, z), suScivolo(x, z));

// --- le altre cose, dove le mette la mappa o poco lontano
const ORSO = { x: 17.6, z: 30.2, a: .12 }, CASETTA = [{ x: 5.2, z: 44.6, a: .35 }, { x: 50.4, z: 2.4, a: -.12 }], BAULE = { x: 71.8, z: 8, a: -.35 };
const ANELLI = [{ x: 37.6, z: 3.7 }, { x: 44.6, z: 35.2 }], PALLA = { x: 5.6, z: 5.2, r: metri(.075) }, TAMBURO = { x: 70.8, z: 42, r: metri(.09), h: metri(
  .1) };
const BIGLIE = { x: 36.4, z: 33.6 }, SECCHIO = { x: 42.6, z: 29.1, a: -2.5 }, ROBOT = { x: 70.6, z: 31.2, a: -.5 }, DISEGNO = { x: 37.4, z: 42.2, a: .1 };
const CROCI = [[60, 13.4], [67.4, 12.75], [60.75, 20.7], [67.4, 20.7]];
const TROTTOLA = { x: 52.6, z: 45.9 }, CUBI = { x: 14.6, z: 3.9 }, STAZIONE = { x: 56.3, z: 25.7 };
const ALBERI = [[18.6, 17.6, 1], [20.4, 19.2, .85], [17.2, 19.6, .92], [30.2, 16.8, .8], [44.2, 16.8, .8], [51.2, 16.9, .8], [57.8, 19, 1], [60, 17.6, .85], [
  68.2, 18.4, .9]].filter(([x, z]) => fuori(x, z) > .7);
// --- quello che ferma un'auto: cerchi { x, z, r } e pareti dritte { x, z, a, l, w }. Il portone è il ponte levatoio finché è tirato su.
const torre = o => ({ ...nelCastello(o.u, o.v), a: -CASTELLO.g, l: o.l, w: o.l });
const MURI = [torre(TORRI.A), torre(TORRI.B), torre(TORRI.C), { ...nelCastello((PARETE.da + PARETE.a) / 2, PARETE.v), a: -CASTELLO.g, l: PARETE.a - PARETE.da,
  w: PARETE.w },
 { ...STAZIONE, a: 0, l: 5.4, w: 2.3 }, { x: BIGLIE.x - 5.45, z: BIGLIE.z + 1.12, a: 0, l: 2.9, w: 2 }, { x: SECCHIO.x + Math.cos(SECCHIO.a) * 1.45,
   z: SECCHIO.z + Math.sin(SECCHIO.a) * 1.45, a: SECCHIO.a, l: 2.95, w: 3.2 }];
const PORTONE = { ...nelCastello(.02, 0), a: -CASTELLO.g, l: .5, w: PORTA.a - PORTA.da };
const TONDI = [...CROCI.map(([x, z]) => ({ x, z, r: .3 })), { ...ORSO, r: 2.5 }, ...ANELLI.map(o => ({ ...o, r: 1.78 })), { x: CASETTA[0].x, z: CASETTA[0].z,
  r: 2.2 }, { x: CASETTA[1].x, z: CASETTA[1].z, r: 2.2 }, { x: BAULE.x, z: BAULE.z, r: 2.4 },
 { x: PALLA.x, z: PALLA.z, r: 1.5 }, { x: TAMBURO.x, z: TAMBURO.z, r: TAMBURO.r }, { ...ROBOT, r: 1.05 }, { ...TROTTOLA, r: 1.1 }, { x: CUBI.x - .85,
   z: CUBI.z, r: .82 }, { x: CUBI.x + .8, z: CUBI.z + .2, r: .82 }, { x: 56.4, z: 45.6, r: .82 },
 { x: 20.6, z: 45, r: .82 }, ...ALBERI.map(([x, z, k]) => ({ x, z, r: .42 * k }))];
return { LARGA, T, P, N, aP, fuori, lato, metri, TAPPETO, suTappeto, BINARIO, FERROVIA, suFerrovia, sDi, daFerrovia, PASSAGGI, RAMPE, inRampa, suRampa, TRENO,
  corsa, suTreno, CADE, TAGLIO, daTaglio, CASTELLO, nelCastello, dalCastello, TORRI, PORTA, USCITA, PARETE, PONTE, BASE, suBase, suPonte, FOSSATO, FOSSO,
    XILO, suXilofono, SCIVOLO, suScivolo, tappeto, terreno, ORSO, CASETTA, BAULE, ANELLI, PALLA, TAMBURO, BIGLIE, SECCHIO, ROBOT, DISEGNO, CROCI, TROTTOLA,
      CUBI, STAZIONE, ALBERI, MURI, PORTONE, TONDI, lerp, smooth, clamp, mod };
})();

B.pezzi = (() => {
const { Fab, col, mat, caso } = A.fab;
const { TAU, palla, tubo, mattone, tondo, solido } = A.forme;
const { fonde, uovo, salame, pelle, telo } = A.morbido;
const { smooth, lerp, clamp } = A.base;
const { metri: u, BINARIO, XILO } = B.pista;
// I giocattoli, una funzione per oggetto. Le misure sono quelle vere (`u(...)` = metri).
const scala = (c, k) => c.map(v => v * k), su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q), misto = (a, b, t) => a.map((v, i) => lerp(v, b[i],
  t));
const tonda = (F, m, r, c, seg = 12, { ao = .7 } = {}) => F.da(m, palla(r, r, r, seg, Math.ceil(seg * .7)), c, { ao, su: 1.08 });
const ROSSO = col('#e23b34'), GIALLO = col('#ffc526'), BLU = col('#2466d6'), VERDE = col('#35a850'), ARANCIO = col('#f7872a'), AZZURRO = col('#3fb6e8'),
  VIOLA = col('#8b5fd0'), ROSA = col('#f28bb1'), BIANCO = col('#fdf7ea'),
 NOTTE = col('#1d2a4d'), FAGGIO = col('#eec28c'), NOCE = col('#9c6236'), GRIGIO = col('#d5d3e4'), PIETRA = col('#a7a3c4'), ACCIAIO = col('#c6cfd8'), ORO =
   col('#f3b52a');
const ry = Math.PI / 2;

// --- i mattoncini da costruzione. Quelli piccoli (16 mm) fanno i cordoli e il mucchio, quelli grandi (32 mm) il castello.
const PICCOLO = { q: u(.008), h: u(.0096), r: u(.0024), b: u(.0018) }, GRANDE = { q: u(.016), h: u(.0192), r: u(.0047), b: u(.0042) };
function mattoncino(F, m, nx, nz, c, { t = PICCOLO, seg = 8, bottoni = true, smusso = .025 } = {}) {
 const l = nx * t.q - .02, w = nz * t.q - .02; if (smusso) F.da(m, mattone(l, w, t.h, .05, smusso, 1), c, { ao: .7, su: 1.04 }); else F.box(m, l, t.h, w, c, {
   ao: .72, su: 1.06 });
 if (bottoni) for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) F.cil(su(m, (i - (nx - 1) / 2) * t.q, t.h, (j - (nz - 1) / 2) * t.q), t.r, t.r, t.b,
   seg, c, { ao: .82, su: 1.14 }); return F;
}
const PIPS = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, 1], [-1, 1], [1, -1]], [[-1, -1], [1, 1], [-1, 1], [1, -1], [0,
  0]], [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]]];
function dado(F, m, l, c = BIANCO, p = NOTTE) {
 F.da(m, mattone(l, l, l, l * .16, l * .09, 2), c, { ao: .8 }); const k = l * .26, r = l * .09, e = .006, P = (M, n) => PIPS[n].forEach(([a, b]) => F.cil(su(
   M, a * k, 0, b * k), r, r, e, 8, p, { ao: 1, su: 1 }));
 P(su(m, 0, l, 0), 5); P(su(m, 0, l / 2, l / 2, 0, ry), 3); P(su(m, l / 2, l / 2, 0, 0, 0, -ry), 1); P(su(m, -l / 2, l / 2, 0, 0, 0, ry), 6); return F;
}
const FORME = { mattone: () => mattoncino(new Fab, null, 4, 2, [1, 1, 1]).geo(), corto: () => mattoncino(new Fab, null, 2, 2, [1, 1, 1]).geo(), dado: () =>
  dado(new Fab, null, .42, [1, 1, 1]).geo() };
const TINTE = ['#e23b34', '#ffc526', '#2466d6', '#35a850', '#fdf7ea'];

// --- il castello. `m` = il centro della facciata, x verso l'ingresso, z verso chi guarda.
const G = GRANDE, Q2 = G.q * 2;
function muro(F, m, l, righe, w, c, { y = 0, scarto = 0 } = {}) { // mattoni sfalsati, con l'anima scura che si intravede nelle fughe
 F.box(su(m, 0, y, 0), l - .1, righe * G.h - .04, w - .1, scala(c, .5)); for (let r = 0; r < righe; r++) { let x = -l / 2 - ((r + scarto) % 2 ? Q2 / 2 : 0);
   while (x < l / 2 - .01) { const a = Math.max(x, -l / 2), b = Math.min(x + Q2, l / 2); x += Q2; if (b - a < .1) continue; const k = .955 + caso() * .09;
     F.box(su(m, (a + b) / 2, y + r * G.h, 0), b - a - .035, G.h - .03, w, scala(c, k), { ao: .84, su: 1.05 }); } } return y + righe * G.h; }
function torre(F, m, lato, righe, c, y = 0) { F.box(su(m, 0, y, 0), lato - .12, righe * G.h - .04, lato - .12, scala(c, .5)); for (let r = 0; r < righe;
  r++) for (const s of [-1, 1]) { const k = .955 + caso() * .09, d = lato / 4 * s; F.box(su(m, r % 2 ? 0 : d, y + r * G.h, r % 2 ? d : 0), r % 2 ?
    lato : lato / 2 - .035, G.h - .03, r % 2 ? lato / 2 - .035 : lato, scala(c, k), { ao: .84, su: 1.05 }); } return y + righe * G.h; }
const merlo = (F, m, c, q = 1) => { F.box(m, G.q * 2 * q - .03, G.h, G.q * 2 * q - .03, c, { ao: .8, su: 1.06 }); for (const a of [-1, 1]) for (const b of [
  -1, 1]) F.cil(su(m, a * G.q / 2 * q, G.h, b * G.q / 2 * q), G.r * q, G.r * q, G.b, 10, c, { ao: .84, su: 1.14 }); };
const arco = (l, h) => { const s = new T.Shape(), r = l / 2; s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, h - r); s.absarc(0, h - r, r, 0, Math.PI); s.lineTo(
  -r, 0); return s; };
const lastra = (s, d) => new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 8 });
function finestra(F, m, l, h, cornice = GIALLO) { F.da(m, lastra(arco(l + .2, h + .16), .07), cornice, { ao: .9 }); F.da(su(m, 0, .06, .05), lastra(arco(l,
  h), .05), NOTTE, { ao: .8, su: 1.5 }); F.box(su(m, 0, .06, .11), .05, h - .06, .03, cornice, { ao: 1 }); F.box(su(m, 0, h * .42, .11), l, .05, .03, cornice,
    { ao: 1 }); }
function tetto(F, m, r, h, c) { F.cil(m, r, r * .97, .12, 22, scala(c, .82)); F.da(su(m, 0, .1, 0), new T.LatheGeometry([[r, 0], [r * .66, h * .3], [r * .33,
  h * .64], [.05, h]].map(p => new T.Vector2(...p)), 22), c, { ao: .82, su: 1.12 }); for (const k of [.3, .64]) F.da(su(m, 0, .1 + h * k, 0, 0, ry),
    new T.TorusGeometry(lerp(r, 0, k * 1.03) + .02, .035, 5, 22), scala(c, .74)); tonda(F, su(m, 0, h + .12, 0), .15, ORO, 10); }
// Una porta ad arco ribassato, e quello che le sta intorno: gli angoli murati, una fila di mattoni con i merli sopra, la cornice gialla verso fuori.
// `m` = il centro della soglia, x lungo la parete, z verso fuori. La parete va da `da` ad `a`, l'apertura è larga `l` e alta `h`.
const RAGGIO = .95, porta = (l, h, r = RAGGIO) => { const s = new T.Shape(); s.moveTo(-l / 2, 0); s.lineTo(l / 2, 0); s.lineTo(l / 2, h - r); s.absarc(l / 2 -
  r, h - r, r, 0, ry); s.lineTo(r - l / 2, h); s.absarc(r - l / 2, h - r, r, ry, Math.PI); s.lineTo(-l / 2, 0); return s; };
function varco(F, V, m, l, h, { da = -l / 2, a = l / 2, w = .54, c = GRIGIO, merli = 3 } = {}) {
 const alto = 4 * G.h, r = RAGGIO; for (const s of [-1, 1]) { const q = new T.Shape(), x = l / 2, k = []; for (let i = 0; i <= 8; i++) { const g = i / 8 * ry;
   k.push([s * (x - r + Math.cos(g) * r), h - r + Math.sin(g) * r]); } q.moveTo(s * x, alto); for (const [X, Y] of k) q.lineTo(X, Y); q.lineTo(s * (x - r),
     alto); q.lineTo(s * x, alto); V.da(su(m, 0, 0, -w), lastra(q, w - .02), scala(c, .97), { ao: .9 }); }
 const y = muro(V, su(m, (da + a) / 2, 0, -w / 2), a - da, 1, w, c, { y: alto }); for (let i = 0; i < merli; i++) merlo(V, su(m, da + (i + .5) * (a -
   da) / merli, y, -w / 2), i % 2 ? GRIGIO : BIANCO, .54);
 const f = porta(l + .42, h + .21, r + .2); f.holes.push(porta(l, h)); F.da(su(m, 0, 0, -.02), lastra(f, .2), GIALLO, { ao: .86, su: 1.08 }); }
// Il castello: quello dei castelli giocattolo, con la porta aperta da parte a parte. `m` ha x verso la strada (u) e z verso chi guarda (v). FV raccoglie la parete e la
// torre che stanno fra chi guarda e il passaggio: diventano trasparenti quando dentro c'è un'auto. Restituisce dove vanno le bandiere.
function castello(FO, FV, m, { TORRI: K, PORTA: P, USCITA: X, PARETE: W, BASE: S }) {
 const F = FO, h = S.h, qui = (u, v, y = 0, g = 0) => su(m, u, h + y, v, g), verde = col('#7cc06b');
 { const s = new T.Shape(); S.bordo.forEach(([u, v], i) => i ? s.lineTo(u, -v) : s.moveTo(u, -v)); F.da(su(m, 0, h, 0, 0, ry), new T.ExtrudeGeometry(s, {
   depth: h, bevelEnabled: false }), verde, { ao: .9 }); }
 { const n = 5, u0 = X.u - .3, u1 = .02, v0 = P.da + .28, v1 = W.v - W.w / 2, a = (u1 - u0) / n, b = (v1 - v0) / 3; F.box(su(m, (u0 + u1) / 2, h - .012, (v0 +
   v1) / 2), u1 - u0, .016, v1 - v0, scala(PIETRA, .62), { ao: 1, su: 1 }); for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) F.da(su(m, u0 + (i + .5) *
     a, h - .01, v0 + (j + .5) * b), mattone(a - .05, b - .05, .024, .06, 0, 2), scala(misto(PIETRA, GRIGIO, .2 + caso() * .4), .9 + caso() * .08), { ao: 1,
       su: 1 }); }
 const cima = (f, q, l, y) => { f.box(su(q, 0, y, 0), l + .4, .3, l + .4, ORO, { ao: .7 }); f.box(su(q, 0, y + .29, 0), l + .1, .03, l + .1, PIETRA, { ao: 1,
   su: 1 }); };
 // la torre alta, a destra della porta per chi arriva: tetto azzurro
 const A = qui(K.A.u, K.A.v), a = torre(F, A, K.A.l, K.A.righe, GRIGIO); cima(F, A, K.A.l, a); for (const x of [-1, 1]) for (const z of [-1, 1]) merlo(F, su(
   A, x * .86, a + .3, z * .86), BIANCO, .7); F.cil(su(A, 0, a + .3, 0), .82, .82, .75, 18, GRIGIO); tetto(F, su(A, 0, a + 1.02, 0), 1.15, 2.1, BLU);
 // la torre bassa, dall'altra parte: merli tutto intorno
 const B = qui(K.B.u, K.B.v), b = torre(FV, B, K.B.l, K.B.righe, GRIGIO), o = K.B.l / 2 - .06; cima(FV, B, K.B.l, b); for (const x of [-1, 1]) for (
   const z of [-1, 1]) merlo(FV, su(B, x * o, b + .3, z * o), BIANCO, .56);
 // il mastio, in fondo: tetto rosso
 const C = qui(K.C.u, K.C.v), c = torre(F, C, K.C.l, K.C.righe, PIETRA), e = K.C.l / 2 - .13; cima(F, C, K.C.l, c); for (let i = 0; i < 4; i++) for (
   const s of [-1, 1]) { merlo(F, su(C, (i / 1.5 - 1) * e, c + .3, s * e), i % 2 ? GRIGIO : BIANCO, .58); if (i && i < 3) merlo(F, su(C, s * e, c + .3, (
     i / 1.5 - 1) * e), i % 2 ? GRIGIO : BIANCO, .58); } tetto(F, su(C, 0, c + .3, 0), 1.05, 2.3, ROSSO);
 // la parete verso chi guarda, le due aperture
 const l = W.a - W.da, w = qui((W.a + W.da) / 2, W.v), y = muro(FV, w, l, W.righe, W.w, GRIGIO); for (let i = 0; i < 3; i++) merlo(FV, su(w, (i - 1) * .9 +
   .1, y, 0), i % 2 ? GRIGIO : BIANCO, .54);
 varco(F, FV, qui(.02, (P.da + P.a) / 2, 0, ry), P.a - P.da, P.h); varco(F, FV, qui(X.u - .27, (X.da + X.a) / 2, 0, -ry), X.a - X.da, X.h, { da: -(X.a -
   X.da) / 2, a: (X.a - X.da) / 2 + W.w, merli: 2 });
 // le finestre: verso la strada, verso chi guarda e dentro il passaggio
 const strada = (f, q, d, x, H, k = .5, i = .85) => finestra(f, su(q, d / 2 + .01, H, x, ry), k, i), sud = (f, q, d, x, H, k = .5, i = .85) => finestra(f, su(
   q, x, H, d / 2 + .01), k, i);
 strada(F, A, K.A.l, 0, 1.25); strada(F, A, K.A.l, 0, 3.3); sud(F, A, K.A.l, -.35, 1.1); sud(F, A, K.A.l, -.35, 3.35); strada(FV, B, K.B.l, 0, 1.7); sud(FV,
   B, K.B.l, 0, 1.7); for (const x of [-.68, .68]) sud(F, C, K.C.l, x, 3.05, .44, .75); sud(F, C, K.C.l, 0, .95); finestra(F, su(C, -K.C.l / 2 - .01, 3.05, 0,
     -ry), .5, .85); for (const x of [-.72, .62]) sud(FV, w, W.w, x, .95);
 const aste = [[F, A, a + 3.2, .9], [FV, B, b + .3, 2], [F, C, c + 2.75, .9]]; for (const [f, q, Y, k] of aste) { f.cil(su(q, 0, Y, 0), .06, .05, k, 8, NOCE);
   tonda(f, su(q, 0, Y + k, 0), .1, ORO, 8); }
 for (const s of [-1, 1]) F.da(qui(.2, s * .98, 2.86, ry), new T.TorusGeometry(.12, .045, 6, 12), ORO); // gli anelli da cui parte la catena
 return { bandiere: aste.map(([, q, Y, k]) => su(q, 0, Y + k - .38, 0)) };
}
// La rampa: un cuneo di legno con i bordi a strisce, come i passaggi a livello.
function rampa(F, m, { w, l, h }) { // il piede verso -z, il labbro verso +z
 const c = scala(FAGGIO, .96), n = 6, b = .2, y = t => h * t, z = t => -l / 2 + l * t; for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, f = (
   x0, x1, q, e) => F.quad(F.v3(m, [x0, y(t1) + e, z(t1)]), F.v3(m, [x1, y(t1) + e, z(t1)]), F.v3(m, [x1, y(t0) + e, z(t0)]), F.v3(m, [x0, y(t0) + e, z(t0)]),
     q); f(-w / 2 + b, w / 2 - b, i % 2 ? AZZURRO : scala(AZZURRO, .9), 0); f(-w / 2, -w / 2 + b, i % 2 ? ROSSO : BIANCO, .02); f(w / 2 - b, w / 2, i % 2 ?
       ROSSO : BIANCO, .02); }
 F.quad(F.v3(m, [-w / 2, 0, l / 2]), F.v3(m, [w / 2, 0, l / 2]), F.v3(m, [w / 2, h, l / 2]), F.v3(m, [-w / 2, h, l / 2]), scala(c, .7), c); for (const s of [
   -1, 1]) F.tri(F.v3(m, [s * w / 2, 0, -s * l / 2]), F.v3(m, [s * w / 2, s > 0 ? h : 0, l / 2 * (s > 0 ? 1 : 1)]), F.v3(m, [s * w / 2, s > 0 ? 0 : h,
     l / 2]), scala(c, .8)); F.da(su(m, 0, h - .05, l / 2 + .02), mattone(w, .1, .1, .03, .02, 1), ROSSO);
}
function palo(F, m, c1 = ROSSO, c2 = GIALLO, n = 3) { for (let i = 0; i < n; i++) F.box(su(m, 0, i * G.h, 0), 1.02 - .03, G.h - .02, 1.02 - .03, i % 2 ?
  c2 : c1, { ao: .84, su: 1.05 }); for (const a of [-1, 1]) for (const b of [-1, 1]) F.cil(su(m, a * G.q / 2, n * G.h, b * G.q / 2), G.r, G.r, G.b, 10,
    n % 2 ? c1 : c2, { ao: .84, su: 1.14 }); }
const merlone = (F, m, c) => merlo(F, m, c, 1);
// Il ponte levatoio è la porta: assi di legno con la punta ad arco. Cerniera in x = 0, lungo +x; la faccia di sotto è quella che da chiuso guarda la strada.
function ponte(F, l, w, h) {
 const n = 6, r = RAGGIO - .04, L = v => { const d = Math.abs(v) - (w / 2 - r); return d <= 0 ? l : l - r + Math.sqrt(Math.max(0, r * r - d * d)); }; for (
   let i = 0; i < n; i++) { const a = (i / n - .5) * w + .018, b = ((i + 1) / n - .5) * w - .018, s = new T.Shape(); s.moveTo(0, -a); for (let k = 0; k <= 5;
     k++) { const v = lerp(a, b, k / 5); s.lineTo(L(v), -v); } s.lineTo(0, -b); s.lineTo(0, -a); F.da(mat(0, h, 0, 0, ry), new T.ExtrudeGeometry(s, {
       depth: h, bevelEnabled: false }), scala(NOCE, .96 + (i % 3) * .08), { ao: .78 }); }
 for (const x of [.3, l - .72]) for (const y of [h - .005, -.045]) { F.box(mat(x, y, 0), .22, .05, w - .1, scala(NOCE, .66), { ao: .9 }); if (y > 0) for (
   let i = 0; i < n; i++) F.cil(mat(x, h + .04, (i + .5 - n / 2) * w / n), .045, .035, .025, 7, ORO); } for (const s of [-1, 1]) F.da(mat(l - .72, h + .1, s *
     (w / 2 - .12)), new T.TorusGeometry(.12, .035, 6, 12), ORO); }
// Il cassettino delle biglie, senza lo sportello che guarda la strada: quello è a parte, con la cerniera in basso, e all'ultimo giro si apre.
const CASSETTO = { l: 2.9, w: 2, alto: .5 };
function cassettino(F, m) { const K = CASSETTO; F.da(m, mattone(K.l, K.w, .16, .12, .04), scala(NOCE, .9)); for (const e of [-1, 1]) F.da(su(m, 0, 0, e *
  .95), mattone(K.l, .14, .62, .05, .03), ROSSO); F.da(su(m, 1.4, 0, 0), mattone(.14, 1.8, K.alto, .05, .03), scala(ROSSO, .92)); }
function sportello(F) { F.da(null, mattone(.14, 1.74, CASSETTO.alto - .1, .05, .03).translate(.07, 0, 0), scala(ROSSO, .92)); F.cil(mat(.0, .2, 0, 0, 0,
  Math.PI / 2), .09, .09, .1, 10, ORO); }
function bandiera(c) { const g = telo((s, t) => { const x = s * 1.05, k = 1 - s * .62; return [x, (t - .5) * .62 * k, .09 * Math.sin(s * 5) * s]; }, 8, 2);
  const f = new Fab; f.da(null, g, c); f.da(null, g.clone().scale(1, 1, -1).rotateX(Math.PI), scala(c, .8)); return f; }

// --- il trenino di legno
const ruota = (F, m, r) => { for (const s of [-1, 1]) { const q = su(m, 0, 0, s * .5, 0, s * ry); F.cil(q, r, r, .16, 18, NOTTE, { ao: .9 }); F.cil(su(q, 0,
  .16, 0), r * .68, r * .66, .035, 16, ROSSO); F.cil(su(q, 0, .19, 0), r * .27, r * .22, .035, 10, GIALLO); } };
function locomotiva(FO, l) { // centrata, il muso verso +x, appoggiata sul piano del binario
 const m = null, r = .33; for (const x of [-.98, .02, .88]) ruota(FO, su(m, x, r - .06, 0), x < -.5 ? .38 : r); FO.da(su(m, 0, .34, 0), mattone(l - .2, 1.02,
   .24, .12, .04), col('#8f1f35')); FO.da(su(m, l / 2 - .14, .47, 0), new T.CylinderGeometry(.15, .15, .1, 14).rotateZ(ry), ACCIAIO); FO.da(su(m, -l / 2 +
     .14, .47, 0), new T.CylinderGeometry(.15, .15, .1, 14).rotateZ(ry), ACCIAIO);
 const c = su(m, .42, 1.0, 0, 0, 0, -ry); FO.cil(su(c, 0, -.92, 0), .44, .44, 1.72, 24, BLU, { ao: .72, su: 1.1 }); for (const y of [-.45, .15, .72]) FO.da(
   su(c, 0, y, 0, 0, ry), new T.TorusGeometry(.445, .04, 6, 24), ORO); FO.cil(su(c, 0, .8, 0), .3, .26, .09, 18, GIALLO); // caldaia
 FO.cil(su(m, .92, 1.36, 0), .17, .19, .26, 16, ROSSO); FO.da(su(m, .92, 1.68, 0, 0, ry), new T.TorusGeometry(.21, .085, 8, 20), ROSSO); FO.cil(su(m, .92,
   1.6, 0), .16, .16, .07, 14, NOTTE); tonda(FO, su(m, .2, 1.45, 0), .16, ORO, 12);
 const k = su(m, -.92, .56, 0); FO.da(k, mattone(1.02, 1.0, .56, .08, .03), VERDE); for (const x of [-.42, .42]) for (const z of [-.42, .42]) FO.box(su(k, x,
   .5, z), .12, .55, .12, GIALLO); FO.box(su(k, 0, .52, 0), .74, .3, .74, NOTTE); FO.da(su(k, 0, 1.02, 0), mattone(1.36, 1.3, .17, .16, .06), ROSSO); FO.da(
     su(k, 0, 1.17, 0), mattone(.72, .72, .07, .1, .03), scala(ROSSO, 1.12)); return FO;
}
function vagone(FO, l, [c, a, b], carico = 'mattoni') {
 for (const x of [-.8, .8]) ruota(FO, su(null, x, .27, 0), .33); FO.da(su(null, 0, .34, 0), mattone(l - .16, 1.02, .2, .1, .04), scala(c, .72)); for (
   const s of [-1, 1]) { FO.da(su(null, 0, .5, s * .47), mattone(l - .2, .12, .5, .05, .03), c); FO.da(su(null, s * (l / 2 - .17), .5, 0), mattone(.13, .98,
     .5, .05, .03), c); FO.da(su(null, s * (l / 2 - .06), .47, 0), new T.CylinderGeometry(.15, .15, .1, 14).rotateZ(ry), ACCIAIO); }
 if (carico === 'mattoni') [[-.55, a], [.55, b]].forEach(([x, q]) => mattoncino(FO, su(null, x, .42, 0), 2, 2, q, { t: { q: .42, h: .5, r: .13, b: .1 },
   seg: 12 })); else { FO.box(su(null, 0, .45, 0), l - .3, .3, .8, scala(c, .55)); for (let i = 0; i < 14; i++) tonda(FO, su(null, -.92 + (i % 7) * .3 + (i >
     6 ? .1 : 0), .86 + (i % 3) * .03, i > 6 ? .2 : -.18), .2, [a, b, BIANCO, AZZURRO][i % 4], 12); } return FO;
}
// La croce di legno dei passaggi a livello.
function croce(F, m) { F.cil(m, .28, .24, .12, 14, NOCE); F.cil(su(m, 0, .1, 0), .085, .085, 1.75, 10, BIANCO); for (const s of [-1, 1]) { const q = su(m, 0,
  1.75, .1, 0, 0, s * .8); for (let i = 0; i < 5; i++) F.box(su(q, (i - 2) * .29, -.09, 0), .29, .2, .06, i % 2 ? ROSSO : BIANCO, { ao: .9 }); } tonda(F, su(
    m, 0, 2.2, 0), .12, ORO, 10); }

// --- l'orsetto di peluche, seduto
function orso(q = .17) {
 const X = Math.abs, testa = (x, y, z) => fonde(.25, uovo(x, y - 4.15, z - .2, 1.5, 1.28, 1.22), Math.hypot(X(x) - 1.12, y - 5.12, (z - .05) * 1.5) - .52),
   muso = (x, y, z) => uovo(x, y - 3.82, z - 1.28, .68, .5, .55), corpo = (x, y, z) => uovo(x, y - 1.75, z, 1.52, 1.8, 1.32),
  gambe = (x, y, z) => Math.min(salame(X(x), y, z, [.8, .68, .5], [1.42, .64, 2.25], .72, .62), uovo(X(x) - 1.5, y - .82, z - 2.62, .62, .8, .42)), braccia =
    (x, y, z) => salame(X(x), y, z, [1.25, 2.75, .2], [1.95, 1.5, 1.2], .55, .5);
 const f = (x, y, z) => Math.max(fonde(.3, corpo(x, y, z), fonde(.18, testa(x, y, z), muso(x, y, z)), gambe(x, y, z), braccia(x, y, z)), -y), A = col(
   '#d98a3e'), B = col('#ffdca6'), S = col('#b86a28');
 const F = new Fab().da(null, pelle(f, [-2.7, -.2, -1.6], [2.7, 5.9, 3.3], q), (x, y, z) => { const m = smooth((.28 - muso(x, y, z)) / .24) * smooth((z -
   1.05) / .25), pancia = smooth((1.02 - Math.hypot(x / 1.0, (y - 1.75) / 1.2)) / .1) * smooth((z - .75) / .3) * smooth((2.95 - y) / .2), piede = smooth((.5 -
     Math.hypot(X(x) - 1.5, (y - .85) * .8)) / .08) * smooth((z - 2.78) / .1), orecchio = smooth((.33 - Math.hypot(X(x) - 1.14, y - 5.12)) / .07) * smooth((
       z - .25) / .08);
   const pelo = .95 + .09 * Math.abs(Math.sin(x * 41 + y * 23) * Math.sin(y * 37 - z * 29)), piega = smooth((.2 - X(testa(x, y, z) - corpo(x, y, z))) / .2) *
     .5; return scala(misto(misto(A, B, Math.max(m, pancia, piede, orecchio)), S, piega * (1 - m)), pelo); }, { ao: .78, su: 1.06 });
 const N = new Fab, buio = col('#2a1712'); for (const s of [-1, 1]) { N.da(mat(s * .56, 4.42, 1.27), palla(.17, .19, .12, 12, 9), buio); N.da(mat(s * .56 +
   .05, 4.49, 1.37), palla(.05, .05, .03, 7, 5), BIANCO); } N.da(mat(0, 4.08, 1.76), palla(.25, .17, .14, 14, 9), buio); N.da(null, tubo([[0, 3.95, 1.84], [0,
     3.72, 1.84], [-.24, 3.56, 1.72]], .035, 10, 5), buio); N.da(null, tubo([[0, 3.72, 1.84], [.24, 3.56, 1.72]], .035, 8, 5), buio);
 for (const s of [-1, 1]) N.da(mat(s * .52, 2.96, 1.2, 0, 0, s * -.12), palla(.5, .36, .2, 14, 9), ROSSO); N.da(mat(0, 2.96, 1.28), palla(.19, .2, .19, 12,
   9), scala(ROSSO, .8)); return { peluche: F, lucidi: N };
}
// --- la casetta di legno
function casetta(FO, m) {
 const l = 4.3, w = 3.3, h = 2.2, k = 1.75; FO.da(m, mattone(l + 1, w + 1, .16, .3, .05), col('#7cc06b')); const M = su(m, 0, .14, 0); FO.box(M, l, h, w,
   BIANCO, { ao: .8 }); FO.box(M, l + .06, .34, w + .06, PIETRA, { ao: .8 });
 FO.prisma(su(M, 0, h, 0, ry), [[-w / 2, 0], [w / 2, 0], [0, k]], l, BIANCO, { ao: .95 }); const L = Math.hypot(w / 2 + .45, k + .3), g = Math.atan2(k, w / 2);
 for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const t = (i + .5) / 5, d = lerp(-.05, L, t), q = su(M, 0, h + k + .16 - Math.sin(g) * d, s *
   Math.cos(g) * d, 0, s * g); FO.da(q, mattone(l + .7, L / 5 + .1, .15, .07, .035, 1), scala(ROSSO, .92 + (i % 2) * .12), { ao: .86 }); } FO.da(su(M, 0, h +
     k + .14, 0), mattone(l + .8, .36, .2, .15, .06), scala(ROSSO, .8));
 FO.box(su(M, 1.2, h + .75, -.72), .62, 1.55, .62, scala(ARANCIO, .72)); FO.box(su(M, 1.2, h + 2.28, -.72), .8, .18, .8, BIANCO); const D = su(M, 0, 0, w / 2);
 FO.da(D, lastra(arco(1.12, 1.62), .07), GIALLO); FO.da(su(D, 0, 0, .05), lastra(arco(.9, 1.5), .06), BLU); tonda(FO, su(D, .28, .72, .15), .07, ORO, 8);
   for (const x of [-1.42, 1.42]) { FO.da(su(D, x, .72, 0), solido(tondo(1, 1, .1), .07, 0).rotateX(ry).translate(0, .45, 0), GIALLO); FO.box(su(D, x, .8,
     .05), .76, .76, .05, AZZURRO, { ao: .9, su: 1.25 }); FO.box(su(D, x, .8, .09), .06, .76, .03, BIANCO); FO.box(su(D, x, 1.15, .09), .76, .06, .03,
       BIANCO); FO.box(su(D, x, .5, .16), 1.05, .2, .26, NOCE); for (let i = 0; i < 4; i++) tonda(FO, su(D, x - .36 + i * .24, .78, .17), .13, i % 2 ?
         ROSA : ROSSO, 8); }
}
// --- il baule aperto, con dentro i giochi
function baule(FO, FL, m) {
 const l = 5.5, w = 3.7, h = 2.5, s = .22, C = ARANCIO; FO.box(su(m, 0, .02, 0), l - .1, .25, w - .1, scala(C, .5)); for (const q of [-1, 1]) { FO.da(su(m, 0,
   0, q * (w / 2 - s / 2)), mattone(l, s, h, .1, .05), C); FO.da(su(m, q * (l / 2 - s / 2), 0, 0), mattone(s, w, h, .1, .05), scala(C, .94)); } FO.box(su(m,
     0, .3, 0), l - 2 * s, .9, w - 2 * s, scala(NOCE, .5));
 const V = su(m, 0, h, -w / 2 + .1, 0, -1.92); { const r = w / 2, P = [[0, 0], [w, 0]]; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI; P.push([
   r + Math.cos(a) * r, .35 + Math.sin(a) * .75]); } FO.prisma(su(V, 0, 0, 0, -ry), P, l, C, { fianco: scala(C, .92), ao: .85 }); FO.box(su(V, 0, -.03,
     w / 2), l - .5, .04, w - .5, scala(NOCE, .62), { ao: 1, su: 1 }); for (const x of [-1.6, 1.6]) FO.prisma(su(V, x, 0, 0, -ry), P.map(([a, b]) => [r + (a -
       r) * 1.03, b * 1.05]), .42, GIALLO, { ao: .9 }); }
 for (const x of [-1.6, 1.6]) FO.da(su(m, x, 0, w / 2 - .02), mattone(.42, .12, h + .04, .05, .03), GIALLO); FO.da(su(m, 0, h - .85, w / 2), mattone(.8, .16,
   .7, .12, .05), ORO); FO.box(su(m, 0, h - .62, w / 2 + .09), .14, .26, .03, NOTTE); for (const a of [-1, 1]) for (const b of [-1, 1]) FO.da(su(m, a * (
     l / 2 - .22), 0, b * (w / 2 - .22)), mattone(.52, .52, .5, .12, .05), BLU);
 spicchi(FL, su(m, -1.35, 2.35, .25, .4, .5), 1.05, [AZZURRO, BIANCO, AZZURRO, BIANCO, AZZURRO, BIANCO]); FO.da(su(m, 1.75, 1.7, .75, .5, .25, .2), mattone(
   1.35, 1.35, 1.35, .12, .06), VERDE); FO.da(su(m, .6, 1.5, .9, -.3, -.2, .3), mattone(1.2, 1.2, 1.2, .12, .06), GIALLO);
 // un coniglio di pezza che si affaccia
 const K = su(m, .55, 1.6, -.55, .1); FO.da(su(K, 0, 1.15, 0), palla(.78, .7, .7, 18, 13), BIANCO); for (const q of [-1, 1]) { FO.da(su(K, q * .36, 2.35,
   -.05, 0, -.1, q * -.16), palla(.21, .8, .15, 12, 10), BIANCO); FO.da(su(K, q * .36, 2.35, .06, 0, -.1, q * -.16), palla(.12, .6, .08, 10, 8), ROSA); FO.da(
     su(K, q * .3, 1.28, .62), palla(.085, .1, .06, 9, 7), NOTTE); } FO.da(su(K, 0, 1.08, .7), palla(.11, .08, .07, 9, 7), ROSA);
}
// Una palla a spicchi colorati, con il tappo bianco in cima.
function spicchi(F, m, r, C, giri = 1) { const n = C.length * giri, a = TAU / n; for (let i = 0; i < n; i++) F.da(m, new T.SphereGeometry(r, 7, 26, i * a, a,
  .38, Math.PI - .76), C[i % C.length], { ao: .75, su: 1.05 }); for (const s of [0, 1]) F.da(m, new T.SphereGeometry(r * 1.001, 24, 5, 0, TAU, s * (Math.PI -
    .39), .39), BIANCO, { ao: s ? .75 : 1 }); }
// --- la piramide di anelli
function anelli(FO, m) { FO.da(m, mattone(3.3, 3.3, .42, .5, .12), BLU); FO.cil(su(m, 0, .3, 0), .3, .24, 4.1, 14, GIALLO); [[1.36, .42, VIOLA], [1.2, .4,
  AZZURRO], [1.05, .38, VERDE], [.9, .36, GIALLO], [.74, .34, ARANCIO]].reduce((y, [r, t, c]) => { FO.da(su(m, 0, y + t, 0, 0, ry), new T.TorusGeometry(r -
    t * .55, t, 12, 30), c, { ao: .8 }); return y + t * 1.86; }, .4); tonda(FO, su(m, 0, 4.42, 0), .56, ROSSO, 20); }
// --- il tamburo, con le corde a zig zag e due bacchette
function tamburo(FO, m, r, h) { FO.cil(m, r, r, h, 40, ROSSO, { ao: .7, su: 1 }); FO.cil(su(m, 0, h, 0), r * .97, r * .97, .06, 40, col('#fff3d9'), {
  ao: 1 }); for (const y of [.18, h - .12]) FO.cil(su(m, 0, y - .18, 0), r + .12, r + .12, .42, 40, GIALLO, { ao: .8, tappo: false }); FO.da(su(m, 0, h + .24,
    0, 0, ry), new T.TorusGeometry(r + .02, .12, 8, 44), scala(GIALLO, .92)); const n = 9; for (let i = 0; i < n * 2; i++) { const a = i / n / 2 * TAU, b = (
      i + 1) / n / 2 * TAU, y0 = i % 2 ? .45 : h - .3, y1 = i % 2 ? h - .3 : .45, R = r + .06; FO.da(m, tubo([[Math.cos(a) * R, y0, Math.sin(a) * R], [
        Math.cos((a + b) / 2) * (R + .03), (y0 + y1) / 2, Math.sin((a + b) / 2) * (R + .03)], [Math.cos(b) * R, y1, Math.sin(b) * R]], .055, 6, 5), BIANCO); }
 for (const [x, a] of [[-.5, .5], [.7, .85]]) { const q = su(m, x, h + .2, .1, a, 0, ry); FO.cil(su(q, 0, -1.9, 0), .1, .13, 3.6, 10, FAGGIO); tonda(FO, su(q,
   0, -1.95, 0), .25, FAGGIO, 12); } }
// --- le lamine dello xilofono, una alla volta: lunghezza 1 lungo x, si allarga dal palco
function lamina(w) { const F = new Fab; F.da(null, mattone(w, XILO.lama, .13, .2, .045, 4), [1, 1, 1], { ao: .8, su: 1.03 }); for (const s of [-1, 1]) {
  F.cil(mat(s * (w / 2 - .42), .12, 0), .12, .1, .06, 12, [.9, .9, .95]); } return F; }
const ARCOBALENO = ['#e8352f', '#f7802a', '#ffc526', '#7cc83a', '#23a96b', '#2f9fe0', '#4a63d8', '#a056d0'];
// --- la cascata di biglie: `C` = i canali, dal più alto; ognuno è inclinato e lascia cadere le biglie in quello sotto
const CASCATA = { l: 7, canali: [[5.7, -.35, 1, ROSSO], [4.35, .05, -1, GIALLO], [3, .45, 1, VERDE], [1.65, .85, -1, BLU]], pende: .085, largo: .86 };
function cascata(FO, m) {
 const K = CASCATA; for (const s of [-1, 1]) { FO.da(su(m, s * 3.95, 0, .3), mattone(.5, 3.4, .28, .16, .06), NOCE); FO.da(su(m, s * 3.95, .2, -.1, 0, -.2),
   mattone(.42, .5, 6.5, .1, .05), FAGGIO); } FO.da(su(m, 0, 6.3, -1.42), mattone(8.4, .4, .42, .12, .05), FAGGIO);
 for (const [y, z, s, c] of K.canali) { const q = su(m, 0, y, z, 0, 0, -s * K.pende); FO.da(q, mattone(K.l, K.largo, .16, .1, .04), c, { ao: .85 }); for (
   const b of [-1, 1]) FO.da(su(q, 0, .06, b * (K.largo / 2 - .06)), mattone(K.l, .13, .42, .05, .035), scala(c, .93)); FO.da(su(q, -s * (K.l / 2 - .06), .06,
     0), mattone(.13, K.largo, .5, .05, .035), scala(c, .93)); FO.da(su(q, s * (K.l / 2 + .52), -.02, 0), mattone(.12, K.largo + .3, .8, .05, .035), scala(c,
       .85)); }
 // la vasca in alto, piena
 const v = su(m, -3.3, 6.55, -.75); FO.tornio(v, [[.35, 0], [.9, .28], [1.18, .85], [1.24, .9], [1.1, .9], [.8, .36], [.2, .16]], 28, ARANCIO); FO.cil(su(v,
   0, -.55, 0), .28, .36, .6, 14, scala(ARANCIO, .85)); return { vasca: v };
}
const VETRI = ['#e8352f', '#2f8fe8', '#3fbf5a', '#ffb81f', '#a056d0', '#ff7ab0', '#35c8c8'];
// --- il secchiello dei mattoncini, rovesciato su un fianco (la bocca verso +x)
function secchio(FO, m) { const q = su(m, 0, 1.62, 0, 0, 0, -ry - .09); FO.da(q, new T.LatheGeometry([[1.05, 0], [1.28, .06], [1.6, 2.75], [1.74, 2.78], [
  1.74, 2.95], [1.54, 2.95], [1.2, .2], [0, .16]].map(p => new T.Vector2(...p)), 32), GIALLO, { ao: .85 }); FO.da(q, new T.CircleGeometry(1.06, 28).rotateX(
    ry), scala(GIALLO, .94)); FO.da(su(q, 0, -.01, 0, 0, ry), new T.TorusGeometry(.92, .07, 6, 28), GIALLO); FO.da(su(q, 0, 2.85, 0), tubo(Array.from({
      length: 13 }, (_, i) => { const a = i / 12 * Math.PI; return [Math.cos(a) * 1.78, .15 + Math.sin(a) * .55, Math.sin(a) * 1.72]; }), .085, 26, 7),
        BIANCO); }
// --- il robot di latta
function robot(FL, m) {
 const C = AZZURRO, S = ACCIAIO; for (const s of [-1, 1]) { FL.da(su(m, s * .52, 0, .12), mattone(.82, 1.25, .5, .14, .06), ROSSO); FL.da(su(m, s * .52, .45,
   0), mattone(.52, .56, .75, .08, .04), S); } const b = su(m, 0, 1.12, 0); FL.da(b, mattone(2.05, 1.3, 1.95, .2, .1), C); FL.da(su(b, 0, .72, .64), solido(
     tondo(1.35, .92, .1), .06, 0).rotateX(ry), GIALLO); for (let i = 0; i < 3; i++) FL.cil(su(b, -.38 + i * .38, .95, .69, 0, ry), .12, .1, .07, 12, [ROSSO,
       VERDE, BLU][i]); FL.da(su(b, 0, .5, .69), mattone(1, .06, .12, .03, .01), NOTTE);
 for (const s of [-1, 1]) { FL.cil(su(b, s * 1.02, 1.45, 0, 0, 0, -s * ry), .26, .26, .2, 14, ROSSO); FL.da(su(b, s * 1.32, .42, .12, 0, -.25), mattone(.42,
   .46, 1.15, .1, .05), S); FL.da(su(b, s * 1.32, .3, .42, 0, ry), new T.TorusGeometry(.24, .09, 7, 14, 4.6).rotateZ(-.75), ROSSO); } FL.cil(su(b, 0, 1.92,
     0), .34, .34, .16, 16, S); const t = su(b, 0, 2.05, 0); FL.da(t, mattone(1.5, 1.15, 1.05, .18, .08), C); for (const s of [-1, 1]) { FL.cil(su(t, s * .36,
       .62, .56, 0, ry), .24, .22, .08, 18, BIANCO); FL.cil(su(t, s * .36, .62, .63, 0, ry), .11, .1, .04, 12, NOTTE); FL.cil(su(t, s * .75, .5, 0, 0, 0, -s *
         ry), .2, .2, .12, 14, ROSSO); } FL.da(su(t, 0, .2, .56), mattone(.72, .06, .13, .03, .01), NOTTE); FL.cil(su(t, 0, 1.02, 0), .05, .04, .55, 8, S);
           tonda(FL, su(t, 0, 1.62, 0), .14, ROSSO, 12);
}
// --- cose piccole: pastelli, trottola, cubi con una figura, alberelli, omini
function pastello(FO, m, c, l = 2.5) { const q = su(m, 0, .17, 0, 0, 0, -ry); FO.cil(su(q, 0, -l / 2, 0), .15, .15, l, 12, c); FO.cil(su(q, 0, -l / 2 + .25,
  0), .165, .165, l - .5, 12, scala(c, .86), { ao: .9, su: .9 }); FO.cil(su(q, 0, l / 2, 0), .11, .03, .3, 12, c); FO.box(su(q, 0, -l / 2 + .5, 0), .34, .05,
    .34, BIANCO, { ao: 1 }); }
function trottola(FL, m) { const g = (Q, a, n) => new T.LatheGeometry(Q.map(p => new T.Vector2(...p)), n, ...a), n = 12; for (let i = 0; i < n; i++) {
  const a = [i / n * TAU, TAU / n]; FL.da(m, g([[.02, 0], [.12, .28], [.7, .72], [1.45, 1.15], [1.62, 1.3]], a, 4), i % 2 ? ROSSO : BIANCO, { ao: .75 });
    FL.da(m, g([[1.62, 1.54], [1.45, 1.72], [.75, 2.02], [.22, 2.12]], a, 4), i % 2 ? BLU : AZZURRO, { ao: .95 }); }
 FL.da(m, g([[1.62, 1.3], [1.7, 1.42], [1.62, 1.54]], [], 40), GIALLO); FL.cil(su(m, 0, 2.1, 0), .15, .13, .75, 12, ACCIAIO); tonda(FL, su(m, 0, 2.95, 0),
   .27, ROSSO, 14); }
const stella = (r, n = 5, k = .46) => { const s = new T.Shape(); for (let i = 0; i <= n * 2; i++) { const a = i / n * Math.PI - ry, q = i % 2 ? r * k : r; i ?
  s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } return s; };
const cuore = r => { const s = new T.Shape(); s.moveTo(0, r * .95); s.bezierCurveTo(-r * 1.6, 0, -r * .9, -r * 1.15, 0, -r * .4); s.bezierCurveTo(r * .9, -r *
  1.15, r * 1.6, 0, 0, r * .95); return s; };
const luna = r => { const s = new T.Shape(); s.absarc(0, 0, r, .895, TAU - .895, false); s.absarc(r * .45, 0, r * .8, TAU - 1.351, 1.351, true); return s; };
const FIGURE = { stella, cuore, luna, cerchio: r => { const s = new T.Shape(); s.absarc(0, 0, r, 0, TAU); return s; } };
const figura = (s, h) => new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 10 }).rotateX(-ry);
  // distesa, il davanti in alto; il basso del disegno verso chi guarda
function cubo(FO, m, l, c, f, d) { FO.da(m, mattone(l, l, l, .1, .05, 2), FAGGIO); const e = l * .36; FO.da(su(m, 0, l - .01, 0), solido(tondo(l * .84, l *
  .84, .08), .03, 0), c); FO.da(su(m, 0, l + .015, 0, Math.PI), figura(FIGURE[f](e), .03), BIANCO); const n = su(m, 0, l / 2, l / 2, 0, ry); FO.da(su(n, 0,
    -.01, 0), solido(tondo(l * .84, l * .84, .08), .03, 0), d); FO.da(su(n, 0, .015, 0, Math.PI), figura(FIGURE[f](e), .03), BIANCO); }
function albero(FO, m, k = 1) { FO.cil(m, .4 * k, .36 * k, .12, 16, FAGGIO); FO.cil(su(m, 0, .1, 0), .11 * k, .1 * k, .5 * k, 10, NOCE); for (const [y, r,
  h] of [[.45, .72, .85], [.95, .58, .75], [1.4, .42, .7]]) FO.cil(su(m, 0, y * k, 0), r * k, .02, h * k, 18, y > .9 ? VERDE : scala(VERDE, .88), {
    ao: .75 }); }
function omino(FO, m, c) { FO.tornio(m, [[.26, 0], [.3, .08], [.3, .3], [.2, .62], [.12, .7]], 16, c); tonda(FO, su(m, 0, .88, 0), .23, col('#f4c79a'), 14);
  FO.da(su(m, 0, .96, -.02), palla(.25, .2, .25, 14, 9), NOCE); for (const s of [-1, 1]) tonda(FO, su(m, s * .08, .88, .22), .025, NOTTE, 6); }
void clamp; void BINARIO;
return { scala, su, misto, tonda, ROSSO, GIALLO, BLU, VERDE, ARANCIO, AZZURRO, VIOLA, ROSA, BIANCO, NOTTE, FAGGIO, NOCE, GRIGIO, PIETRA, ACCIAIO, ORO,
  PICCOLO, GRANDE, mattoncino, dado, FORME, TINTE, finestra, tetto, castello, rampa, palo, merlone, ponte, CASSETTO, cassettino, sportello, bandiera,
    locomotiva, vagone, croce, orso, casetta, baule, spicchi, anelli, tamburo, lamina, ARCOBALENO, CASCATA, cascata, VETRI, secchio, robot, pastello,
      trottola, FIGURE, figura, cubo, albero, omino };
})();

B.arte = (() => {
const { tela, caso } = A.fab;
const { TAU } = A.forme;
const { lerp } = A.base;
const { P, N, LARGA, aP, lato, TAGLIO, ORSO, CASETTA, BAULE, ANELLI, PALLA, TAMBURO, SECCHIO, ROBOT, TROTTOLA, CUBI, BIGLIE } = B.pista;
// Le tele della stanza dei giochi, disegnate nel browser: assi di legno chiaro, gomma del tappeto, il disegno di un bambino, la coperta, e i due veli con la
// strada e il sole che entra dalla finestra.
// Il pavimento: assi larghe dieci centimetri, rovere chiaro. La tela copre 32 x 32 unità.
const assi = () => tela(1024, 1024, (x, w) => { const n = 10, q = w / n, C = ['#bb9163', '#b28758', '#c39b6d', '#ad8152', '#bf9668', '#b68c5d'];
 for (let j = 0; j < n; j++) { const da = [0, 380, 700, 210, 560, 860, 130, 480, 780, 300][j], L = [560, 464, 620, 404, 520, 504, 600, 424, 580, 444][j];
   for (const [a, l, k] of [[da, L, 0], [da + L, w - L, 1]]) for (const giro of [-w, 0]) { const X = a % w + giro; x.save(); x.beginPath(); x.rect(X, j * q,
     l, q); x.clip(); x.fillStyle = C[(j * 5 + k * 3) % 6]; x.fillRect(X, j * q, l, q);
   for (let i = 0; i < 15; i++) { const s = ((j * 37 + k * 91 + i * 53) % 100) / 100, y = (j + (i + .5) / 15) * q; x.strokeStyle = s < .6 ?
     `rgba(140,88,40,${.07 + s * .14})` : 'rgba(255,236,200,.16)'; x.lineWidth = .8 + s * 2; x.beginPath(); for (let h = 0; h <= l; h += 20) { const Y = y +
       Math.sin(h * .009 + i * 1.7 + j) * 3 * (1 + s); h ? x.lineTo(X + h, Y) : x.moveTo(X, Y); } x.stroke(); }
   if ((j + k) % 7 === 1) { x.strokeStyle = 'rgba(126,76,34,.2)'; for (let i = 1; i < 4; i++) { x.lineWidth = 1.6; x.beginPath(); x.ellipse(X + l * .62, (j +
     .5) * q, i * 9, i * 4.4, 0, 0, TAU); x.stroke(); } }
   x.fillStyle = 'rgba(96,58,26,.5)'; x.fillRect(X, j * q, 2.4, q); x.fillRect(X, j * q, l, 2.2); x.fillStyle = 'rgba(255,238,206,.35)'; x.fillRect(X, j * q +
     2.4, l, 2); x.restore(); } } }, { rep: true });
// La gomma: quasi bianca, prende il colore dalla tessera; puntini in rilievo.
const gomma = () => tela(256, 256, (x, w) => { x.fillStyle = '#ededed'; x.fillRect(0, 0, w, w); const q = 16; for (let i = 0; i < w / q; i++) for (let j = 0;
  j < w / q; j++) { const X = (i + .5 * (j % 2)) * q + q / 2, Y = j * q + q / 2; for (const dx of [0, -w]) { x.fillStyle = 'rgba(70,70,90,.12)'; x.beginPath(
    ); x.arc(X + dx + 1, Y + 1.4, 4.4, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.75)'; x.beginPath(); x.arc(X + dx, Y, 4, 0, TAU); x.fill(); } } },
      { rep: true });
// Il disegno a pastelli: casa, sole, arcobaleno, macchinina. Nessuna parola.
const disegno = () => tela(700, 495, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); x.lineCap = x.lineJoin = 'round'; const riga = (c, l,
  ...Q) => { for (let k = 0; k < 3; k++) { x.strokeStyle = c; x.globalAlpha = .55; x.lineWidth = l; x.beginPath(); Q.forEach(([a, b], i) => { const X = a + (
    caso() - .5) * 5, Y = b + (caso() - .5) * 5; i ? x.lineTo(X, Y) : x.moveTo(X, Y); }); x.stroke(); } x.globalAlpha = 1; };
 const campo = (c, x0, y0, x1, y1, d = 13) => { for (let y = y0; y < y1; y += d) riga(c, 9, [x0 + caso() * 8, y], [x1 - caso() * 8, y + d * .5]); }; campo(
   '#6fc25a', 14, 392, w - 14, 482); for (const [r, c] of [[210, '#e8413a'], [188, '#f78a2e'], [166, '#ffcb35'], [144, '#4fb85c'], [122, '#3f8fe0']]) riga(c,
     17, ...Array.from({ length: 15 }, (_, i) => { const a = Math.PI + i / 14 * Math.PI; return [430 + Math.cos(a) * r, 390 + Math.sin(a) * r * 1.05]; }));
 for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26) * 36; riga('#ffc21f', 11, [96, 92], [96 + Math.cos(a) * r, 92 + Math.sin(a) * r]);
   } for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; riga('#ffb01a', 7, [96 + Math.cos(a) * 50, 92 + Math.sin(a) * 50], [96 + Math.cos(a) * 78, 92 +
     Math.sin(a) * 78]); }
 campo('#ffe3a8', 76, 268, 214, 394, 12); riga('#2b3a66', 7, [72, 260], [72, 396], [216, 396], [216, 260]); for (let i = 0; i < 8; i++) riga('#e8413a', 11, [
   64 + i * 9.6, 258 - i * 10.5], [226 - i * 9.6, 258 - i * 10.5]); riga('#7a4a25', 8, [128, 396], [128, 322], [164, 322], [164, 396]); riga('#3f8fe0', 8, [
     88, 286], [112, 286], [112, 310], [88, 310], [88, 286]);
 campo('#e8413a', 470, 368, 620, 412, 10); campo('#8fd0ff', 508, 334, 580, 364, 10); riga('#2b3a66', 6, [464, 414], [464, 368], [502, 364], [516, 332], [578,
   332], [592, 364], [628, 370], [628, 414], [464, 414]); for (const X of [502, 592]) for (let i = 0; i < 6; i++) riga('#2b3a66', 9, [X - 13, 418], [X + 13,
     420]); riga('#9ab4d8', 9, [560, 78], [590, 60], [626, 74], [650, 92], [560, 96], [560, 78]); });
const parato = () => tela(512, 512, (x, w) => { x.fillStyle = '#9fd0e8'; x.fillRect(0, 0, w, w); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
  const X = (i + (j % 2) * .5 + .25) * 128, Y = (j + .5) * 128; for (const d of [0, -w]) { x.fillStyle = 'rgba(255,255,255,.62)'; for (const [a, b, r] of [[
    -20, 4, 13], [0, -6, 19], [21, 3, 14]]) { x.beginPath(); x.arc(X + a + d, Y + b, r, 0, TAU); x.fill(); } x.fillRect(X - 26 + d, Y + 2, 54, 15); } } }, {
      rep: true });
const coperta = () => tela(512, 512, (x, w) => { x.fillStyle = '#3b57a8'; x.fillRect(0, 0, w, w); const s = (X, Y, r, c) => { x.fillStyle = c; x.beginPath();
  for (let i = 0; i < 10; i++) { const a = i / 10 * TAU - TAU / 4, q = i % 2 ? r * .46 : r; x.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } x.closePath(
    ); x.fill(); }; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) s((i + .5 * (j % 2)) * 102 + 40, j * 102 + 50, 20 + (i * 7 + j * 3) % 3 * 5, (i +
      j) % 3 ? '#ffe28a' : '#ffffff'); }, { rep: true });
// Il velo dipinto: traguardo, bordi, strisciate, ombre morbide sotto le cose.
const VELO = { x0: 4, z0: 0, x1: 77, z1: 49 };
const velo = () => { const k = 26, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = x.lineCap = 'round';
 for (const s of [1, -1]) { x.strokeStyle = 'rgba(255,255,255,.62)'; x.lineWidth = .1; x.setLineDash([.5, .42]); x.beginPath(); P.forEach((p, i) => {
   const q = lato(p, s * p.w); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); x.stroke(); } x.setLineDash([]);
 { const p = aP(0), c = Math.cos(p.a), s = Math.sin(p.a), n = 12, q = LARGA * 2 / n; for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) { x.fillStyle = (
   i + j) % 2 ? '#1d2433' : '#fffaf0'; x.beginPath(); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const U = (i + u - 1) * q, V = (j + v) * q -
     LARGA; x.lineTo(p.x + U * c - V * s, p.z + U * s + V * c); } x.closePath(); x.fill(); } }
 for (let j = 0; j < 30; j++) { const i0 = Math.floor(caso() * N), v = (caso() - .5) * 2.4, n = 24 + caso() * 60 | 0, curva = Math.abs(P[i0].k), verso =
   Math.sign(P[i0].k || 1); if (curva < .035 && caso() < .75) continue; for (const d of [-.3, .3]) { x.strokeStyle = `rgba(60,40,30,${.05 + caso() * .06})`;
     x.lineWidth = .14; x.beginPath(); for (let i = 0; i < n; i++) { const p = P[(i0 + i) % N], q = lato(p, v + d + Math.sin(i / n * 3) * .5 * verso); if (
       i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); } x.stroke(); } }
 for (const [o, a, b, g = 0] of [[ORSO, 3.6, 3.6], [CASETTA[0], 3.6, 3, -.35], [CASETTA[1], 3.4, 3, .12], [BAULE, 3.9, 3, .35], ...ANELLI.map(q => [q, 2.5,
   2.5]), [PALLA, 2.3, 2.3], [TAMBURO, 3.9, 3.9], [SECCHIO, 2.9, 2.4], [ROBOT, 2.1, 1.7], [TROTTOLA, 1.6, 1.4], [CUBI, 2.2, 1.6], [{ x: BIGLIE.x,
     z: BIGLIE.z + .3 }, 5, 2], [{ x: 54.9, z: 33.6 }, 4.6, 5.2]]) { const G = x.createRadialGradient(0, 0, .5, 0, 0, 1); G.addColorStop(0,
       'rgba(58,34,30,.4)'); G.addColorStop(1, 'rgba(58,34,30,0)'); x.save(); x.translate(o.x + .2, o.z + .15); x.rotate(-g); x.scale(a * 1.2, b * 1.2);
         x.fillStyle = G; x.fillRect(-1, -1, 2, 2); x.restore(); }
 // l'ombra lungo il bordo del tappeto, sul legno
 void TAGLIO; }, { srgb: false }); t.premultiplyAlpha = true; return t; };
// Il velo della luce: rosso = la strada, verde = il sole dalla finestra. Non dipinge: schiarisce quello che c'è sotto.
const LUCE = { x0: -14, z0: -10, x1: 90, z1: 60 };
const luce = () => { const k = 9, W = Math.round((LUCE.x1 - LUCE.x0) * k), H = Math.round((LUCE.z1 - LUCE.z0) * k), t = tela(W, H, x => { x.fillStyle =
  '#000'; x.fillRect(0, 0, W, H); x.setTransform(k, 0, 0, k, -LUCE.x0 * k, -LUCE.z0 * k); x.globalCompositeOperation = 'lighter';
 for (const [w, a] of [[1.09, .14], [1.05, .22], [1.01, .3], [.97, .22], [.93, .12]]) { x.fillStyle = `rgba(255,0,0,${a})`; x.beginPath(); for (const s of [w,
   -w]) { P.forEach((p, i) => { const q = lato(p, p.w * s); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); } x.fill('evenodd');
  x.strokeStyle = `rgba(255,0,0,${a})`; x.lineCap = 'butt'; x.lineWidth = 2.5 * w; x.beginPath(); TAGLIO.filter(q => q.t > .13 && q.t < .84).forEach((q, i) =>
    i ? x.lineTo(q.x, q.z) : x.moveTo(q.x, q.z)); x.save(); x.globalCompositeOperation = 'lighten'; x.stroke(); x.restore(); }
 const G = [.72, .69], vetro = (X, Z, l, h) => { for (let i = 0; i < 9; i++) { const m = (i - 4) * .13; x.fillStyle = 'rgba(0,255,0,.112)'; x.beginPath();
   for (const [u, v] of [[m, m], [l - m, m], [l - m, h - m], [m, h - m]]) x.lineTo(X + u + v * G[0], Z + v * G[1]); x.closePath(); x.fill(); } };
 for (const [X, Z] of [[1, -4], [37, -4]]) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) vetro(X + i * 9.4 + j * 13.4 * G[0], Z + j * 13.4 * G[1],
   8.4, 12.2); }, { srgb: false }); return t; };
void lerp;
return { assi, gomma, disegno, parato, coperta, VELO, velo, LUCE, luce };
})();

B.cordoli = (() => {
const { generatore } = A.base;
const { stendi } = A.bordo;
const { P, N, fuori, terreno, daTaglio, daFerrovia, PASSAGGI, XILO, FOSSATO, PONTE, SECCHIO, TAPPETO, CROCI, RAMPE, inRampa, BIGLIE, dalCastello } = B.pista;
const { TINTE } = B.pezzi;
// Il bordo della strada: mattoncini da costruzione per quattro quinti, il resto dadi. Dove passano i binari, dove si entra e si esce dal castello, accanto allo
// xilofono, davanti al cassettino delle biglie e contro le cose che stanno già sul bordo non c'è niente.
const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * p.w * s, z = p.z + p.nz * p.w * s; return { x, z, p, t: p.i / N, s, libero: fuori(x, z) > -
  .03 }; }));
const occupato = q => { const { d, t } = daTaglio(q.x, q.z); return (t < .5 || t > .72) && d < 1.75 || PASSAGGI.some(o => Math.abs(q.z - o.z) < o.piano +
  o.scivolo + .8) || daFerrovia(q.x, q.z) < 1.1 || q.x < 14 && q.z > XILO.z1 - .7 && q.z < XILO.z0 + .7 ||
 FOSSATO.some(([x, z]) => Math.hypot(x - q.x, z - q.z) < .95) || Math.hypot(PONTE.x - q.x, PONTE.z - q.z) < 3.2 || (({ u, v }) => u > -5 && u < 1 && v > -
   4.3 && v < 3.2)(dalCastello(q.x, q.z)) || RAMPE.some(r => { const { u, v } = inRampa(r, q.x, q.z); return Math.abs(v) < r.w / 2 + .75 && Math.abs(u) <
     r.l / 2 + .6; }) || Math.abs(q.x - BIGLIE.x + 7.5) < 1.2 && Math.abs(q.z - BIGLIE.z - 1.12) < 1.15 || CROCI.some(([x, z]) => Math.hypot(x - q.x, z -
       q.z) < 1.1) || q.x > 34.6 && q.x < 42 && q.z > 23.5 && q.z < 25 || Math.abs(q.z - TAPPETO.z0) < .55 || q.x > 53.4 && q.x < 59.6 && q.z > 37 && q.z <
         38.6 && t > .4; };
// I mattoncini usciti dal secchiello, fin dentro il bordo della strada: quelli per terra si toccano come i cordoli. `d` = quanto sono lontani dal fondo.
function mucchio() {
 const caso = generatore(61), s = SECCHIO, C = Math.cos(s.a), S = Math.sin(s.a), L = [];
 for (let i = 0; i < 600 && L.length < 34; i++) { const d = 1.2 + caso() ** 1.2 * 6.4, v = (caso() - .5) * (1.4 + d * .9), x = s.x + C * d - S * v, z = s.z +
   S * d + C * v, ry = caso() * 6.3; if (fuori(x, z) < -1.35 || L.some(q => Math.hypot(q.x - x, q.z - z) < (d > 3.2 ? 1.16 : .92))) continue; L.push({ x, z,
     d, ry, tipo: L.length % 3 ? 'mattone' : 'corto', c: TINTE[(L.length * 3 + (L.length >> 2)) % 5] }); }
 return L;
}
function posaCordoli() {
 const caso = generatore(29), pezzi = []; let c0 = -1; stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => { if (occupato(q)) return null; const u =
   caso(), v = caso(), altro = k % 5 === 3; let c = Math.floor(v * 5); if (c === c0) c = (c + 1) % 5; c0 = c;
  return { tipo: altro ? 'dado' : 'mattone', porta: false, ry: altro ? u * 6.3 : -q.p.a + (u - .5) * .5, s: 1, c: altro ? '#ffffff' : TINTE[c], k: 1 }; },
    pezzi);
 for (const { x, z, d, ry, tipo, c } of mucchio()) if (d > 3.2) { let nx = Math.sin(ry), nz = Math.cos(ry); if (nz > 0) { nx = -nx; nz = -nz; } pezzi.push({
   x, z, nx, nz, tipo, porta: false, ry, s: 1, c, k: 1, mucchio: true }); }
 for (const o of pezzi) { o.y = terreno(o.x, o.z); o.alza = 0; } return { pezzi };
}
return { RIGHE, mucchio, posaCordoli };
})();

B.mosse = (() => {
const { Fab, col, mat } = A.fab;
const { smooth, lerp, clamp, mod } = A.base;
const { soloVisibili } = A.celle;
const { TAU } = A.forme;
const { TRENO, suTreno, CADE, BINARIO, PONTE, dalCastello, TAPPETO, XILO, BIGLIE, terreno } = B.pista;
const { locomotiva, vagone, ponte, bandiera, lamina, ARCOBALENO, CASCATA, VETRI, sportello, tonda, ROSSO, BLU, GIALLO, ARANCIO, VERDE, VIOLA, ROSA, BIANCO,
  ORO, scala, su } = B.pezzi;
// Le cose che si muovono nella stanza dei giochi: il trenino e il suo spago, il ponte levatoio, le biglie, le lamine dello xilofono, le bandiere.
// Qui solo aspetto: quando e dove succedono lo decide la gara (`stato.js` legge, questo disegna).
const CERNIERA = TAPPETO.h + .08, SLEGA = CADE.da + CADE.dura * .85; // quota della cerniera del ponte; quando lo spago si slega dal treno
const nuovo = (W, F, m) => { const q = new T.Mesh(F.geo(), m); q.castShadow = q.receiveShadow = true; W.S.add(q); return q; };
// --- una corda: anelli di sei punti lungo una fila di centri, rifatti quando si muove
const LATI = 6; class Corda {
 constructor(W, n, r, c) { this.k = n; this.r = r; const ix = [], C = []; this.p = new Float32Array(n * LATI * 3); this.n = new Float32Array(n * LATI * 3);
   for (let i = 0; i < n; i++) for (let j = 0; j < LATI; j++) { C.push(...c[(i >> 1) % c.length]); if (i) { const a = (i - 1) * LATI + j, b = (i - 1) * LATI +
     (j + 1) % LATI; ix.push(a, a + LATI, b, b, a + LATI, b + LATI); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(C, 3)); g.setIndex(ix); this.m = new T.Mesh(g, W.mat.opaco); this.m.castShadow = true;
      this.m.frustumCulled = false; W.S.add(this.m); }
 stendi(Q) { const { p, n, r } = this; let o = 0; Q.forEach(([x, y, z], i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], dx = b[
   0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, sx = -dz / l, sz = dx / l; for (let j = 0; j < LATI; j++) { const g = j / LATI * TAU, c =
     Math.cos(g), s = Math.sin(g); n[o] = sx * c; p[o++] = x + sx * c * r; n[o] = s; p[o++] = y + s * r; n[o] = sz * c; p[o++] = z + sz * c * r; } }); for (
       const k of ['position', 'normal']) this.m.geometry.attributes[k].needsUpdate = true; }
}
// Quanta strada ha fatto il treno `t` secondi dopo essere partito.
// Il ponte: su finché lo spago non tira, poi cade, rimbalza una volta e si ferma. 1 = in piedi, 0 = giù.
const alzato = t => { if (t == null || t < CADE.da) return 1; const u = (t - CADE.da) / CADE.dura; if (u < 1) return 1 - u * u; const v = (u - 1) / .55;
  return v < 1 ? .09 * 4 * v * (1 - v) : 0; };
function prepara(W, { bandiere, velo }) {
 const l = TRENO.vetture.map(q => q.l); W.treno = [locomotiva(new Fab, l[0]), vagone(new Fab, l[1], [BLU, ARANCIO, VERDE]), vagone(new Fab, l[2], [GIALLO,
   ROSSO, BLU], 'biglie'), vagone(new Fab, l[3], [ROSSO, GIALLO, VERDE])].map(f => nuovo(W, f, W.mat.lucido)); W.treno.forEach(q => { q.rotation.order =
     'YXZ'; });
 const f = new Fab; ponte(f, PONTE.l, PONTE.w, PONTE.h); W.ponte = nuovo(W, f, W.mat.opaco); W.ponte.rotation.order = 'YXZ'; W.ponte.position.set(PONTE.x,
   CERNIERA, PONTE.z); W.ponte.rotation.y = PONTE.g;
 W.spago = new Corda(W, 40, .07, [ROSSO, BIANCO]); W.catene = [-1, 1].map(() => new Corda(W, 10, .06, [ORO, scala(ORO, .7)])); W.bandiere = bandiere.map((m,
   i) => { const q = nuovo(W, bandiera([ROSSO, GIALLO, BLU][i]), W.mat.opaco); q.material.side = T.FrontSide; m.decompose(q.position, q.quaternion, q.scale);
     q.quaternion.identity(); return q; });
 // le lamine: una per nota, tutte dallo stesso stampo stirato
 { const w = XILO.w(4), m = new T.InstancedMesh(lamina(w).geo(), W.mat.lucido, XILO.n), c = new T.Color(); m.castShadow = m.receiveShadow = true;
   m.frustumCulled = false; for (let i = 0; i < XILO.n; i++) m.setColorAt(i, c.set(ARCOBALENO[i])); W.S.add(m); W.lamine = { m, w, colpi: new Float32Array(
     XILO.n).fill(-9) }; posaLamine(W, 0); }
 { const F = new Fab; tonda(F, null, .27, [1, 1, 1], 16, { ao: .72 }); const n = NUMERO, m = new T.InstancedMesh(F.geo(), new T.MeshPhysicalMaterial({
   vertexColors: true, roughness: .1, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.3 }), n), c = new T.Color(); m.castShadow = true;
     m.frustumCulled = false; for (let i = 0; i < n; i++) m.setColorAt(i, c.set(VETRI[i % VETRI.length])); W.S.add(m); W.biglie = m; }
 { const f = new Fab; sportello(f); W.sportello = nuovo(W, f, W.mat.opaco); W.sportello.position.set(BIGLIE.x - 6.9, TAPPETO.h + .1, BIGLIE.z + 1.12); }
 { // la parete e la torre verso chi guarda: trasparenti quando un'auto passa dentro. Prima si scrive solo la profondità, così si vede una faccia sola
  const q = soloVisibili(velo.geo(), [0]), m = W.mat.opaco.clone(), a = new T.Mesh(q, new T.MeshBasicMaterial({ colorWrite: false, transparent: true })), b =
    new T.Mesh(q, m); m.transparent = true; a.renderOrder = 60; b.renderOrder = 61; b.castShadow = b.receiveShadow = true; W.S.add(a, b); W.velata = { m,
      k: 1 }; W.bandiere[1].material = m; W.bandiere[1].renderOrder = 61; }
 void VIOLA; void ROSA; void col; void mat; void su; nuova(W);
}
const M = new T.Matrix4(), Q = new T.Quaternion(), V = new T.Vector3(), S = new T.Vector3(1, 1, 1);
function posaLamine(W, t) { const { m, w, colpi } = W.lamine; for (let i = 0; i < XILO.n; i++) { const e = t - colpi[i], y = e >= 0 && e < .5 ? -.05 *
  Math.sin(e * 60) * Math.exp(-e * 9) : 0; M.compose(V.set(XILO.x, TAPPETO.h + XILO.h - .13 + y, XILO.z0 - (i + .5) * XILO.passo), Q.identity(), S.set(XILO.w(
    i) / w, 1, 1)); m.setMatrixAt(i, M); } S.set(1, 1, 1); m.instanceMatrix.needsUpdate = true; }
// --- le biglie: ne parte una ogni tanto dalla vasca, scende i quattro canali e finisce nel cassettino. `s` = secondi da quando è partita.
const NUMERO = 34, OGNI = 2.7, SCENDE = 5.6, GRADINI = 4;
function biglia(i, t) {
 const K = CASCATA, h = K.l / 2, s = t - i * OGNI - 1, r = .27, B = BIGLIE, y0 = TAPPETO.h; if (s < 0) { const g = i * 2.4, q = Math.sqrt((i % 17 +
   .5) / 17) * .8, su2 = i < 17 ? 0 : .42; return [B.x - 3.3 + Math.cos(g) * q, y0 + 7.0 + su2 + q * .14, B.z - .75 + Math.sin(g) * q]; }
 if (s < SCENDE) { const f = s / SCENDE * GRADINI, k = Math.min(GRADINI - 1, Math.floor(f)), u = f - k, [y, z, v] = K.canali[k], c = clamp(u / .86, 0, 1), x =
   v * lerp(-h + .3, h + .24, c * (.55 + .45 * c)), alto = y + .16 + r - v * x * Math.tan(K.pende), giu = u > .86 ? (u - .86) / .14 : 0, n = K.canali[k +
     1] || [.5, 1.1, 1]; return [B.x + x, y0 + lerp(alto, n[0] + .16 + r + h * Math.tan(K.pende), giu * giu), B.z + lerp(z, n[1], giu)]; }
 const c = i % 15, g = Math.floor(i / 15); return [B.x - 4.45 - (c % 5) * .5, y0 + .5 + g * .42, B.z + .6 + Math.floor(c / 5) * .52 + (g % 2) * .2];
}
// All'ultimo giro lo sportello si apre e nove biglie scappano sulla strada. Le auto le spostano: è solo scena, ognuno vede le sue.
const SCAPPANO = 9, RAGGIO = .27;
function scappa(W, g, dt) {
 if (g.ribalta == null) { W.fuga = null; return; }
 const F = W.fuga ??= { t: .22, L: Array.from({ length: SCAPPANO }, (_, i) => { const [x, y, z] = biglia(i, 1e4), d = 2.6 + (i * 7 % SCAPPANO) * .72; return {
   x, y, z, vx: -Math.sqrt(2 * 1.5 * (d + x - BIGLIE.x + 6.9)), vz: ((i * 5 % SCAPPANO) / (SCAPPANO - 1) - .5) * 2.6, vy: 0 }; }), auto: new Map };
 let n = Math.min(400, Math.floor((g.ribalta - F.t) * 60)); const A = n > 40 ? [] : (g.cars || []).filter(q => Math.hypot(q.rx - BIGLIE.x + 9, q.rz -
   BIGLIE.z) < 16).map(q => { const p = F.auto.get(q.id), k = Math.max(dt, 1e-3); F.auto.set(q.id, [q.rx, q.rz]); return { x: q.rx, z: q.rz, vx: p ? clamp((
     q.rx - p[0]) / k, -8, 8) : 0, vz: p ? clamp((q.rz - p[1]) / k, -8, 8) : 0 }; });
 for (; n > 0; n--) { F.t += 1 / 60; for (const b of F.L) {
  const v = Math.hypot(b.vx, b.vz), k = v > 0 ? Math.max(0, v - 1.5 / 60) / v : 0; b.vx *= k; b.vz *= k; b.x += b.vx / 60; b.z += b.vz / 60; b.vy -= 22 / 60;
    b.y += b.vy / 60;
  if (b.x > BIGLIE.x - 7) { const m = BIGLIE.z + 1.12, l = .6; if (Math.abs(b.z - m) > l) { b.z = m + Math.sign(b.z - m) * l; b.vz *= -.4;
    } } // finché è nel cassettino
  const terra = (b.x > BIGLIE.x - 6.9 ? TAPPETO.h + .16 : terreno(b.x, b.z)) + RAGGIO; if (b.y < terra) { b.y = terra; b.vy = b.vy < -1.6 ? -b.vy * .34 : 0; }
  for (const o of W.sponde) { const dx = b.x - o.x, dz = b.z - o.z, d = Math.hypot(dx, dz), m = RAGGIO + .26; if (d < m && d > 0) { const nx = dx / d, nz =
    dz / d, e = b.vx * nx + b.vz * nz; b.x = o.x + nx * m; b.z = o.z + nz * m; if (e < 0) { b.vx -= 1.5 * e * nx; b.vz -= 1.5 * e * nz; } } }
  for (const o of A) { const dx = b.x - o.x, dz = b.z - o.z, d = Math.hypot(dx, dz), m = RAGGIO + .52; if (d < m && d > 0) { const nx = dx / d, nz = dz / d,
    e = (b.vx - o.vx) * nx + (b.vz - o.vz) * nz; b.x = o.x + nx * m; b.z = o.z + nz * m; if (e < 0) { b.vx -= 1.4 * e * nx; b.vz -= 1.4 * e * nz; } } } } }
}
// Le lamine vibrano sotto ogni auto che ci passa: si guarda dove sono disegnate le auto, quindi vale anche online e per la CPU.
function tocca(W, g) { for (const q of g.cars || []) { const i = Math.abs(q.rx - XILO.x) < XILO.w(0) / 2 + .1 && q.rz < XILO.z0 && q.rz > XILO.z0 - XILO.n *
  XILO.passo ? Math.floor((XILO.z0 - q.rz) / XILO.passo) : -1; if (i >= 0 && W.suLamina[q.id] !== i) W.lamine.colpi[i] = W.colpito = g.t; W.suLamina[q.id] =
    i; } }
function nuova(W) { W.lamine.colpi.fill(-9); posaLamine(W, 0); W.catenaA = null; W.fuga = null; W.suLamina = {}; W.colpito = -9; W.ombre ??= {}; W.spagoGiu =
  false; }
function muovi(W, g, dt, t) {
 { const c = (g.cars || []).some(c => { const { u, v } = dalCastello(c.rx, c.rz); return u > -5.6 && u < .9 && v > -1.6 && v < 2.6; }), V = W.velata, k = c ?
   .2 : 1; V.k = Math.abs(V.k - k) < .01 ? k : V.k + (k - V.k) * Math.min(1, dt * 8); V.m.opacity = V.k; }
 const via = g.apre, corre = g.corsa ?? 0; scappa(W, g, dt); tocca(W, g); W.sportello.rotation.z = 1.62 * (g.ribalta == null ? 0 : g.ribalta < .3 ? (
   g.ribalta / .3) ** 2 : 1 - .1 * Math.max(0, Math.sin((g.ribalta - .3) * 14)) * Math.exp(-(g.ribalta - .3) * 6));
 W.treno.forEach((q, i) => { const c = TRENO.vetture[i], a = suTreno(corre, c.s - .85), b = suTreno(corre, c.s + .85), k = corre > .2 ? Math.sin(t * 13 + i *
   2) * .012 : 0; q.position.set((a.x + b.x) / 2, BINARIO.h - BINARIO.taglio + .06 + Math.abs(k), (a.z + b.z) / 2); q.rotation.set(0, -Math.atan2(a.z - b.z,
     a.x - b.x), k); });
 const su1 = alzato(via); W.ponte.rotation.z = lerp(-.06, 1.5, su1);
 const a = W.ponte.rotation.z, co = Math.cos(PONTE.g), si = Math.sin(PONTE.g), punto = (u, y, v) => [PONTE.x + co * u + si * v, y, PONTE.z - si * u + co * v],
   punta = [PONTE.l * Math.cos(a) - .12 * Math.cos(a), CERNIERA + .12 + PONTE.l * Math.sin(a)];
 if (W.catenaA !== a) { W.catenaA = a; W.catene.forEach((q, i) => { const v = (i ? 1 : -1) * (PONTE.w / 2 - .12), A = punto(.1, TAPPETO.h + 2.94, (i ?
   1 : -1) * .98), B = punto((PONTE.l - .72) * Math.cos(a) - .22 * Math.sin(a), CERNIERA + .22 * Math.cos(a) + (PONTE.l - .72) * Math.sin(a), v); q.stendi(
     Array.from({ length: q.k }, (_, k) => { const u = k / (q.k - 1), p = 4 * u * (1 - u) * .16; return [lerp(A[0], B[0], u), lerp(A[1], B[1], u) - p, lerp(A[
       2], B[2], u)]; })); }); }
 { // lo spago: dalla punta del ponte al muso della locomotiva. Quando il ponte è giù si slega e resta per terra, accanto alla sciarpa
  const sfila = via == null ? 0 : smooth((via - SLEGA) / .55); if (sfila < 1 || !W.spagoGiu) {
   const P0 = punto(punta[0], punta[1] + .06, 0), w = suTreno(Math.min(via ?? 0, SLEGA), -.12), P1 = [w.x, BINARIO.h + .45, w.z], n = W.spago.k, lento =
     via == null ? 1 : clamp(1 - via / CADE.da, 0, 1);
   W.spago.stendi(Array.from({ length: n }, (_, i) => { const u = i / (n - 1), pancia = 4 * u * (1 - u), X = lerp(lerp(P0[0], P1[0], u) + Math.sin(u * 9) *
     .22 * pancia * lento, P0[0] + .9 * u + .34 * Math.sin(u * 10) * Math.min(1, u * 4), sfila), Z = lerp(lerp(P0[2], P1[2], u), P0[2] - 5.6 * u, sfila), y =
       lerp(lerp(P0[1], P1[1], u) - 1.1 * pancia * lento, u < .05 ? P0[1] : 0, sfila); return [X, Math.max(terreno(X, Z) + .08, y), Z]; })); W.spagoGiu =
         sfila >= 1; } }
 W.bandiere.forEach((q, i) => { q.rotation.y = .18 * Math.sin(t * 2.1 + i * 1.7); q.scale.y = 1 + .05 * Math.sin(t * 5.3 + i); }); if (g.t - (W.colpito ?? -
   9) < .6) posaLamine(W, g.t);
 for (let i = 0; i < NUMERO; i++) { const f = W.fuga?.L[i], [x, y, z] = f ? [f.x, f.y, f.z] : biglia(i, g.t ?? 0); M.compose(V.set(x, y, z), Q.identity(), S);
   W.biglie.setMatrixAt(i, M); } W.biglie.instanceMatrix.needsUpdate = true;
}
void mod;
return { alzato, prepara, NUMERO, OGNI, SCENDE, GRADINI, biglia, nuova, muovi };
})();

B.mondo = (() => {
const { Fab, col, mat, semina, caso } = A.fab;
const { TAU, tubo, mattone, palla, rientra, tondo, solido } = A.forme;
const { cordoli, appoggia } = A.cordoli;
const { lerp, smooth, clamp } = A.base;
const { spezza, zonaDi, saltabili, soloVisibili } = A.celle;
const { telo, imbottito } = A.morbido;
const { metri: u, TAPPETO, BINARIO, FERROVIA, PASSAGGI, CASTELLO, TORRI, PORTA, USCITA, PARETE, BASE, FOSSATO, FOSSO, RAMPE, XILO, SCIVOLO, ORSO, CASETTA,
  BAULE, ANELLI, PALLA, TAMBURO, BIGLIE, SECCHIO, ROBOT, DISEGNO, TROTTOLA, CUBI, STAZIONE, ALBERI, CROCI, suFerrovia, sDi, fuori, terreno,
    tappeto: altoTappeto } = B.pista;
const Arte = B.arte;
const { posaCordoli, mucchio } = B.cordoli;
const { prepara } = B.mosse;
const { scala, su, tonda, misto, ROSSO, GIALLO, BLU, VERDE, ARANCIO, AZZURRO, VIOLA, ROSA, BIANCO, NOTTE, FAGGIO, NOCE, GRIGIO, FORME, TINTE, castello, rampa,
  croce, orso, casetta, baule, anelli, tamburo, spicchi, cascata, cassettino, secchio, robot, pastello, trottola, cubo, albero, omino, FIGURE, figura } =
    B.pezzi;
// Tutto ciò che sta fermo nella stanza dei giochi: il pavimento di assi, il tappeto puzzle, la ferrovia di legno con i due passaggi a livello, il castello di
// mattoncini, e i giocattoli grandi uno per curva. Tutto è in scala: `u(...)` riceve metri veri.
const GOMMA = ['#63aaa8', '#d8b765', '#cc8377', '#98b076'].map(c => col(c)), CHIARI = ['#8cc8c4', '#ecd494', '#e3a59a', '#b8cc98'].map(c => col(c));
// I due fondi: la tela si ripete ogni `passo` unità, poi la strada e il sole schiariscono lo stesso colore, e sopra vanno il traguardo, i bordi e le ombre.
function piano(W, m, { trama, passo }) {
 const K = Arte.VELO, L = Arte.LUCE, r = k => new T.Vector4(k.x0, k.z0, 1 / (k.x1 - k.x0), 1 / (k.z1 - k.z0)), V = W.velo ??= { velo: { value: Arte.velo() },
   luce: { value: Arte.luce() }, vk: { value: r(K) }, lk: { value: r(L) } }, un = { ...V, trama: { value: trama }, tk: { value: 1 / passo } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP,vN;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;vN=normal;');
  s.fragmentShader = 'varying vec3 vP,vN;uniform sampler2D velo,luce,trama;uniform vec4 vk,lk;uniform float tk;\n' + s.fragmentShader.replace(
    '#include <color_fragment>', `#include <color_fragment>
  {vec3 a=abs(normalize(vN));vec2 q=a.y>.45?vP.xz:(a.x>a.z?vP.zy:vP.xy);diffuseColor.rgb*=texture2D(trama,q*vec2(tk,-tk)).rgb;
  if(a.y>.3){q=(vP.xz-lk.xy)*lk.zw;vec4 l=texture2D(luce,vec2(q.x,1.-q.y));diffuseColor.rgb*=(1.+l.r*.34)*(.95+l.g*.2)*mix(vec3(1.),vec3(1.02,1.,.95),l.g);
  q=(vP.xz-vk.xy)*vk.zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}}}`); }; return m; }
function costruisci(W) {
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti }; W.mat.lucido.roughness = .3; semina(61);
 pavimento(c); gomma(c); ferrovia(c); passaggi(c); const b = fortezza(c); xilofono(c); grandi(c); piccoli(c); lontano(c); prepara(W, b);
 const sponde = posaCordoli().pezzi, forme = {}; for (const o of sponde) { const f = FORME[o.tipo]; o.tipo += zonaDi(o); forme[o.tipo] ??= f; }
 cordoli(W, sponde, forme, new T.MeshStandardMaterial({ vertexColors: true, roughness: .34, envMapIntensity: .8 }), '#fff2c8'); saltabili(sponde); W.sponde =
   sponde.filter(o => o.x > 18 && o.x < 31 && o.z > 26 && o.z < 45).map(({ x, z }) => ({ x, z })); spezza(W); // quelli che le biglie possono toccare
}
function pavimento({ W, metti }) { metti(new T.PlaneGeometry(200, 150).rotateX(-Math.PI / 2).translate(37, 0, 34), piano(W, new T.MeshStandardMaterial({
  roughness: .56, envMapIntensity: .45 }), { trama: Arte.assi(), passo: 32 }), { ombra: false }).receiveShadow = true; }
// Il tappeto: tessere di gomma con i denti a incastro. In alto il bordo è dritto (ci corre accanto la ferrovia), sugli altri lati i denti sporgono.
// Un lato di tessera lungo `L`, da 0 a L: `segni[k]` dice da che parte sporge il dente k. Due tessere vicine usano la stessa linea, quindi combaciano.
const COLLO = .4, DENTE = .58, FUORI = Math.sqrt(DENTE ** 2 - COLLO ** 2);
const lembo = (L, segni) => segni.flatMap((s, k) => { const x = L * [.2, .5, .8][k], f = Math.asin(FUORI / DENTE), n = 12; return Array.from({ length: n +
  1 }, (_, i) => { const a = lerp(Math.PI + f, -f, i / n); return [x + Math.cos(a) * DENTE, s * (FUORI + Math.sin(a) * DENTE)]; }); });
function gomma({ W, metti }) {
 const { x0, z0, l, nx, nz, h } = TAPPETO, P = [], X = [], G = [], alterni = q => q % 2 ? [1, -1, 1] : [-1, 1, -1];
 const oriz = (i, j) => (j === 0 ? [] : lembo(l, j === nz ? [1, 1, 1] : alterni(i + j))).map(([a, b]) => [x0 + i * l + a, z0 + j * l + b]);
 const vert = (i, j) => lembo(l, i === 0 ? [-1, -1, -1] : i === nx ? [1, 1, 1] : alterni(i + j)).map(([a, b]) => [x0 + i * l + b, z0 + j * l + a]);
 const angolo = (i, j) => [x0 + i * l, z0 + j * l], lati = (i, j) => [angolo(i, j), ...oriz(i, j), angolo(i + 1, j), ...vert(i + 1, j), angolo(i + 1, j + 1),
   ...oriz(i, j + 1).reverse(), angolo(i, j + 1), ...vert(i, j).reverse()];
 const unisci = (g, c) => { const q = g.index ? g.toNonIndexed() : g, n = q.attributes.position.count, k = new Float32Array(n * 3); for (let i = 0; i < n;
   i++) { const f = q.attributes.normal.getY(i) > .5 ? 1 : .74; k[i * 3] = c[0] * f; k[i * 3 + 1] = c[1] * f; k[i * 3 + 2] = c[2] * f; } q.setAttribute(
     'color', new T.BufferAttribute(k, 3)); const v = soloVisibili(q, [0]); P.push(v.attributes.position.array); X.push(v.attributes.normal.array); G.push(
       v.attributes.color.array); };
 for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const s = new T.Shape(rientra(lati(i, j), .025).map(([a, b]) => new T.Vector2(a, -b))); unisci(
   solido(s, h, .05, 1), GOMMA[(i + j * 2) % 4]); }
 for (const [i, j, f, r] of [[1, 1, 'stella', 2.3], [3, 2, 'cuore', 1.9], [4, 1, 'luna', 2.1], [6, 0, 'stella', 2.2], [0, 1, 'cerchio', 0]]) { if (
   !r) continue; const k = (i + j * 2) % 4, x = x0 + (i + .5) * l, z = z0 + (j + .5) * l, g = figura(FIGURE[f](r), .02).rotateY(f === 'cuore' ?
     Math.PI : 0).translate(x, h - .004, z); unisci(g, CHIARI[k]); }
 const u1 = L => { const a = new Float32Array(L.reduce((s, q) => s + q.length, 0)); let o = 0; for (const q of L) { a.set(q, o); o += q.length;
   } return new T.BufferAttribute(a, 3); }, g = new T.BufferGeometry(); g.setAttribute('position', u1(P)); g.setAttribute('normal', u1(X)); g.setAttribute(
     'color', u1(G));
 metti(g, piano(W, new T.MeshStandardMaterial({ vertexColors: true, roughness: .82, envMapIntensity: .4 }), { trama: Arte.gomma(),
   passo: 5 })).receiveShadow = true;
}
// La ferrovia: un profilo con le due gole fatto scorrere lungo l'anello, a pezzi di tinta appena diversa, con le giunte.
function ferrovia({ FO }) {
 const { w, h, gola, taglio } = BINARIO, a = w / 2, g = .1, L = [[-a, 0], [-a, h - .04], [-a + .04, h], [-gola - g, h], [-gola - g + .02, h - taglio], [
   -gola + g - .02, h - taglio], [-gola + g, h], [gola - g, h], [gola - g + .02, h - taglio], [gola + g - .02, h - taglio], [gola + g, h], [a - .04, h], [a,
     h - .04], [a, 0]], Q = FERROVIA.Q, n = Q.length, C = FAGGIO, buio = scala(FAGGIO, .5);
 const PEZZO = 19, punto = (q, [v, y]) => [q.x - Math.sin(q.a) * v, y, q.z + Math.cos(q.a) * v], piega = i => Math.abs(Math.atan2(Math.sin(Q[(i + 1) % n].a -
   Q[i % n].a), Math.cos(Q[(i + 1) % n].a - Q[i % n].a)));
 let i = 0; while (i < n) { let j = i + 1; while (j < n && j % PEZZO && piega(j) < .01 && piega(i) < .01 && j - i < 10) j++; const A = Q[i], B = Q[j % n], k =
   .94 + ((Math.floor(i / PEZZO) * 7) % 5) * .035; for (let e = 0; e < L.length - 1; e++) { const f = e === 4 || e === 8 ? scala(C, .66) : e === 3 || e ===
     5 || e === 7 || e === 9 ? buio : e === 0 || e === L.length - 2 ? scala(C, .8 * k) : scala(C, k); FO.quad(punto(B, L[e]), punto(A, L[e]), punto(A, L[e +
       1]), punto(B, L[e + 1]), f); }
  if (i % PEZZO === 0) FO.box(mat(A.x, 0, A.z, -A.a), .05, h + .006, w + .012, scala(C, .42), { ao: 1, su: 1 }); i = j; }
}
// I passaggi a livello: due scivoli larghi come la strada, con i bordi a strisce, e le croci di legno.
function passaggi({ FO }) {
 for (const o of PASSAGGI) for (const s of [-1, 1]) { if (o.z > 20 && s > 0) continue; const z = t => o.z + s * (o.piano + o.scivolo * (1 - t)), y = t =>
   Math.max(BINARIO.h * smooth(t * .999), 0) + .004, n = 8, x0 = o.x - o.l / 2, x1 = o.x + o.l / 2, B = .3;
  for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, fila = (X0, X1, c, su1) => { const P = [[X0, y(a) + su1, z(a)], [X1, y(a) + su1, z(a)], [X1,
    y(b) + su1, z(b)], [X0, y(b) + su1, z(b)]]; if (s > 0) FO.quad(P[0], P[1], P[2], P[3], c); else FO.quad(P[1], P[0], P[3], P[2], c); }; for (let k = 0; k <
      5; k++) { const q = (x1 - x0 - 2 * B) / 5; fila(x0 + B + k * q + .02, x0 + B + (k + 1) * q - .02, scala(FAGGIO, .9 + (k * 3 % 4) * .05), 0); } fila(x0 +
        B, x1 - B, scala(NOCE, .6), -.012); for (const X of [x0, x1 - B]) fila(X, X + B, i % 2 ? ROSSO : BIANCO, .012); }
  for (const X of [x0, x1]) FO.quad([X, 0, z(0)], [X, 0, z(1)], [X, y(1), z(1)], [X, y(0), z(0)], scala(NOCE, .7)); }
 for (const r of RAMPE) rampa(FO, mat(r.x, 0, r.z, Math.PI / 2 - r.a), r); for (const [x, z] of CROCI) croce(FO, mat(x, 0, z));
}
// Il castello guarda l'entrata: la porta è il ponte levatoio, si passa dentro e si esce dall'altra parte. La sciarpa azzurra fa da fossato. Restituisce dove
// vanno le bandiere e quello che diventa trasparente quando dentro c'è un'auto.
function fortezza({ FO }) {
 const y = TAPPETO.h, FV = new Fab, r = castello(FO, FV, mat(CASTELLO.x, y, CASTELLO.z, CASTELLO.g), { TORRI, PORTA, USCITA, PARETE, BASE }); r.velo = FV;
 const Q = FOSSATO, m = Q.length - 1, via = s => { const f = clamp(s, 0, 1) * m, i = Math.min(m - 1, Math.floor(f)), h = f - i, q = o => Q[clamp(i + o, 0,
   m)]; return [0, 1].map(e => .5 * (2 * q(0)[e] + (q(1)[e] - q(-1)[e]) * h + (2 * q(-1)[e] - 5 * q(0)[e] + 4 * q(1)[e] - q(2)[e]) * h * h + (3 * q(0)[e] - q(
     -1)[e] - 3 * q(1)[e] + q(2)[e]) * h * h * h)); };
 const G = (s, t) => { const [x, z] = via(s), [a, b] = via(s + .01), [c, d] = via(s - .01), l = Math.hypot(a - c, b - d) || 1, v = (t - .5) * FOSSO; return [
   x + (b - d) / l * v, y + .06 + .045 * Math.sin(s * 34 + t * 3), z - (a - c) / l * v]; }, C = [col('#4fb4ee'), col('#8fd6fb'), col('#3a93d8')]; for (let j =
     0; j < 7; j++) FO.da(null, telo((s, t) => G(s, (j + 1 - t) / 7), 44, 1), C[[0, 1, 0, 2, 0, 1, 0][j]], { ao: 1 }); for (const e of [0, 1]) for (let i = 0;
       i < 9; i++) { const [x, , z] = G(e, (i + .5) / 9), d = e ? 1 : -1; FO.da(null, tubo([[x, y + .06, z], [x + .04 * (i % 3 - 1), y + .05, z + d * .22], [
         x + .1 * (i % 3 - 1), y + .04, z + d * .42]], .035, 4, 4), BIANCO); }
 return r;
}
// Lo xilofono: il telaio di legno sotto le lamine e i due scivoli; le lamine, che vibrano, sono in `mosse.js`.
function xilofono({ FO, FL }) {
 const K = XILO, y = TAPPETO.h, z = (K.z0 + K.z1) / 2, L = K.z0 - K.z1; for (const s of [-1, 1]) { const a = (K.w(0) / 2 - .75) * s, b = (K.w(7) / 2 - .6) *
   s; FO.da(mat(K.x + (a + b) / 2, y, z, Math.PI / 2 - Math.atan2(b - a, L)), mattone(L + .5, .34, K.h - .1, .1, .03), scala(FAGGIO, .85)); }
 for (const [e, w, s, q, l] of [[K.z0, K.w(0), 1, y, .72], [K.z1, K.w(7), -1, 0, SCIVOLO]]) FO.prisma(mat(K.x, q, e, -Math.PI / 2 * s), [[0, 0], [l, 0], [0,
   y - q + K.h - .02]], w - .1, scala(ROSSO, .95), { ao: .9 });
 for (const [x, zz, a, c] of [[16.1, 25.1, .3, ROSSO], [16.4, 25.7, .5, BLU]]) { const m = mat(x, y + .16, zz, a, 0, Math.PI / 2); FO.cil(su(m, 0, -3, 0),
   .11, .13, 5.6, 10, FAGGIO); tonda(FL, su(m, 0, 2.75, 0), .42, c, 16); }
}
function grandi({ FO, FL }) {
 const sul = (o, a = o.a || 0) => mat(o.x, altoTappeto(o.x, o.z), o.z, a), O = orso(), m = sul(ORSO); unisciFab(FO, O.peluche, m); unisciFab(FL, O.lucidi, m);
 for (const c of CASETTA) casetta(FO, sul(c)); baule(FO, FL, sul(BAULE)); for (const a of ANELLI) anelli(FL, sul(a)); spicchi(FL, mat(PALLA.x, PALLA.r,
   PALLA.z, .4, .5, .35), PALLA.r, [ROSSO, GIALLO, BLU, BIANCO, VERDE, ARANCIO]); tamburo(FL, sul(TAMBURO), TAMBURO.r, TAMBURO.h);
 cascata(FL, sul(BIGLIE)); robot(FL, sul(ROBOT));
}
function unisciFab(F, G, m) { const v = new T.Vector3, n = new T.Matrix3().setFromMatrix4(m); for (let i = 0; i < G.p.length; i += 3) { v.set(G.p[i], G.p[i +
  1], G.p[i + 2]).applyMatrix4(m); F.p.push(v.x, v.y, v.z); v.set(G.n[i], G.n[i + 1], G.n[i + 2]).applyMatrix3(n).normalize(); F.n.push(v.x, v.y, v.z);
    F.c.push(G.c[i], G.c[i + 1], G.c[i + 2]); F.uv.push(0, 0); } }
function piccoli({ W, FO, FL, metti }) {
 const y = TAPPETO.h, s = SECCHIO, D = [Math.cos(s.a), Math.sin(s.a)]; secchio(FL, mat(s.x, y, s.z, -s.a)); // il secchiello e i mattoncini che ne sono usciti
 { const L = { mattone: [], corto: [] }, metti1 = (q, x, z, y, rx) => L[q.tipo].push({ x, y: terreno(x, z) + y, z, ry: q.ry + y * 3, rx, rz: 0, s: 1,
   c: q.c }); // quelli ancora dentro il secchiello, uno sopra l'altro; gli altri sono in `cordoli.js`
  mucchio().forEach((q, i) => { if (q.d > 3.2) return; metti1(q, q.x, q.z, 0, 0); if (i % 2) metti1(q, q.x + .3, q.z + .2, .36, .22); });
  for (const k in L) appoggia(W, FORME[k](), new T.MeshStandardMaterial({ vertexColors: true, roughness: .34, envMapIntensity: .8 }), L[k]); }
 cassettino(FO, mat(BIGLIE.x - 5.45, y, BIGLIE.z + 1.12));
 metti(new T.PlaneGeometry(9.8, 6.93).rotateX(-Math.PI / 2).rotateY(DISEGNO.a).translate(DISEGNO.x, y + .035, DISEGNO.z), new T.MeshStandardMaterial({
   map: Arte.disegno(), roughness: .9 }), { ombra: false }).receiveShadow = true;
 [[31.2, 40.6, .5, ROSSO], [31.6, 43.4, -.25, AZZURRO], [43.4, 41, 1.2, GIALLO], [44.3, 43.2, -.6, VERDE], [36.2, 38.4, .12, VIOLA], [40.2, 38.1, -.3,
   ARANCIO]].forEach(([x, z, a, c]) => pastello(FO, mat(x, terreno(x, z), z, a), c));
 trottola(FL, mat(TROTTOLA.x, y + .62, TROTTOLA.z, .5, 0, -1.02)); { const l = u(.04), c = CUBI; cubo(FO, mat(c.x - .85, 0, c.z, .2), l, ROSSO, 'stella',
   BLU); cubo(FO, mat(c.x + .8, 0, c.z + .2, -.25), l, BLU, 'cuore', VERDE); cubo(FO, mat(c.x, l, c.z + .05, .5), l, GIALLO, 'luna', ROSSO); cubo(FO, mat(
     56.4, y + 0, 45.6, .4), l, VERDE, 'stella', ARANCIO); cubo(FO, mat(20.6, y, 45, -.3), l, AZZURRO, 'cuore', ROSSO); }
 // il paesino dentro la ferrovia
 for (const [x, z, k] of ALBERI) albero(FO, mat(x, 0, z), k);
 { const o = STAZIONE, q = mat(o.x, y, o.z); FO.da(q, mattone(5.4, 2.3, .34, .14, .05), scala(FAGGIO, .96)); for (let i = 0; i < 9; i++) FO.box(su(q, -2.4 +
   i * .6, .335, -1.02), .54, .02, .16, i % 2 ? BIANCO : ROSSO, { ao: 1 }); for (const a of [-1.7, 1.7]) FO.box(su(q, a, .3, -.45), .17, 1.75, .17, BIANCO);
     for (const e of [-1, 1]) for (let i = 0; i < 2; i++) FO.da(su(q, 0, 2.4 - (i + .5) * .2, -.45 + e * (i + .5) * .36, 0, e * .5), mattone(4.4, .44, .1,
       .06, .03, 1), scala(ROSSO, .95 + i * .12)); omino(FO, su(q, -1.1, .34, .6, .3), BLU); omino(FO, su(q, .1, .34, .72, -.2), VERDE); omino(FO, su(q, 1.3,
         .34, .55, .1), GIALLO); }
}
// Lontano dalla strada: la parete con le due porte finestre, lo scaffale con le scatole, il letto a destra, il pouf a sinistra.
function lontano({ W, metti }) {
 const FO = new Fab, Z = -13, t = Arte.parato(); t.repeat.set(9, 2.6); metti(new T.PlaneGeometry(200, 58).translate(37, 29, Z), new T.MeshStandardMaterial({
   map: t, roughness: .95 }), { ombra: false }).receiveShadow = true; FO.box(mat(37, 0, Z + .3), 200, 3, .6, BIANCO, { ao: .8 }); FO.box(mat(37, 3, Z + .2),
     200, .3, .4, BIANCO);
 for (const X of [0, 37]) { const l = 19, h = 52; metti(new T.PlaneGeometry(l, h).translate(X, h / 2, Z + .1), new T.MeshBasicMaterial({ color: '#f4fbff' }),
   { ombra: false, riceve: false }); for (let i = 0; i <= 2; i++) FO.box(mat(X + (i - 1) * l / 2, 0, Z + .5), i === 1 ? 1.2 : .9, h, .8, BIANCO, { ao: .95 });
     for (const y of [0, 15, 30]) FO.box(mat(X, y, Z + .5), l, y ? .8 : 3.4, .7, BIANCO, { ao: .95 }); for (const s of [-1, 1]) FO.da(null, telo((a, b) => {
       const x = X + s * (l / 2 + 2.6) + (a - .5) * 6.4 * s; return [x, 48 * (1 - b) + .3, Z + 1.9 + .55 * Math.sin(a * 26) * (.6 + .4 * b)]; }, 44, 2), (x,
         y) => scala(col('#ffd98a'), .9 + y * .003), { ao: .9 }); }
 { const x0 = 58, n = 5, q = 10.5, C = [ROSSO, GIALLO, AZZURRO, VERDE, ARANCIO], B = scala(BIANCO, .97); for (let i = 0; i <= n; i++) FO.box(mat(x0 + i * q,
   0, Z + 5.4), .6, 12, 10, B, { ao: .85 }); for (const y of [0, 11.6]) FO.box(mat(x0 + n * q / 2, y, Z + 5.4), n * q + .6, .6, 10, B); FO.box(mat(x0 + n *
     q / 2, 0, Z + .7), n * q, 12, .4, scala(BIANCO, .75)); for (let i = 0; i < n; i++) { FO.da(mat(x0 + (i + .5) * q, .6, Z + 5.7), imbottito(9.2, 9.6, 8.8,
       .5), scala(C[i], .92), { ao: .75 }); FO.box(mat(x0 + (i + .5) * q, 5.4, Z + 10.12), 2.6, 1.1, .12, BIANCO); }
  for (let i = 0; i < 12; i++) FO.box(mat(x0 + 4 + i * 1.35, 12.2, Z + 5, 0, 0, i === 11 ? -.2 : 0), 1.15, 6.5 + (i * 5 % 4) * .7, 5.4, C[(i * 3) % 5], {
    ao: .8 }); FO.da(mat(x0 + 40, 12.2, Z + 5.2), palla(3.4, 3.4, 3.4, 26, 18).translate(0, 4.6, 0), (x, y, z) => Math.sin(x * 1.1 + z * .6) + Math.sin(y *
      1.4 + x * .4) > .55 ? VERDE : AZZURRO, { ao: .8 }); FO.cil(mat(x0 + 40, 12.2, Z + 5.2), 1.9, 1.3, .8, 20, NOCE); }
 { const X = 91, g = telo((a, b) => { const z = lerp(-9, 62, a), g = .5 * Math.sin(z * .55) * smooth(b * 2 - .3); return b < .35 ? [X + 14 - b / .35 * 14,
   13.5, z] : [X - .8 * (b - .35) + g, 13.5 - (b - .35) / .65 * 11.6, z]; }, 70, 14), v = new Float32Array(71 * 15 * 2); for (let j = 0; j <= 14; j++) for (
     let i = 0; i <= 70; i++) { v[(j * 71 + i) * 2] = i / 70 * 4.6; v[(j * 71 + i) * 2 + 1] = j / 14 * 1.7; } g.setAttribute('uv', new T.BufferAttribute(v,
       2)); metti(g, new T.MeshStandardMaterial({ map: Arte.coperta(), roughness: .95, side: T.DoubleSide })).receiveShadow = true; FO.box(mat(X + 8, 0, 26),
         15, 12.6, 70, scala(NOCE, .8)); }
 FO.da(mat(-15, 4.6, 14), palla(9.5, 5.4, 9.5, 40, 22), col('#2f9c97'), { ao: .55 }); FO.da(mat(-14, 0, 40, .3), mattone(12, 9, 5.5, .5, .15), FAGGIO); for (
   let i = 0; i < 7; i++) FO.box(su(mat(-14, 5.5, 40, .3), 0, i * .9, 0, .12 * (i % 3 - 1)), 8.4, .85, 6.2, [ROSSO, AZZURRO, GIALLO, VERDE, VIOLA, ARANCIO,
     ROSA][i], { ao: .8 }); metti(FO.geo(), W.mat.opaco, { ombra: false }).receiveShadow = true;
}
void tondo; void NOTTE; void misto; void suFerrovia; void sDi;
return { costruisci };
})();

B.scena = (() => {
const { sfuma } = A.fab;
const { smooth, clamp } = A.base;
const { costruisci } = B.mondo;
const { muovi, nuova } = B.mosse;
const { terreno } = B.pista;
// Come si vede Playroom Panic: un pomeriggio di sole nella stanza dei giochi, luce chiara dalla finestra e colori pieni.
// Il salto dalla rampa: un giro all'indietro intorno alla pancia dell'auto, e la sua ombra che resta per terra.
function capriole(W, g, app) {
 for (const c of g.cars || []) {
  const q = app?.corpi?.[c.id], o = W.ombre[c.id], vola = !!q?.visible && c.capriola && !c.cade; if (o) o.visible = vola; if (!vola) continue;
  const s = c.volo * c.durataVolo, a = 2 * Math.PI * smooth(clamp((s - .06) / (c.durataVolo - .15), 0, 1)), r = .26, y = terreno(c.rx, c.rz), k = Math.max(0,
    c.rh - y);
  q.rotation.z += a; q.position.y += r * (1 - Math.cos(a)); q.position.x += Math.cos(c.ra) * Math.sin(a) * r; q.position.z += Math.sin(c.ra) * Math.sin(a) * r;
  const m = o ?? (W.ombre[c.id] = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: sfuma('tondo'), color: '#2a1608',
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }))); if (!o) { m.renderOrder = 3; W.S.add(m); }
  m.position.set(c.rx, y + .05, c.rz); m.rotation.y = -c.ra; m.scale.set(1.5 + k * .16, 1, 1.05 + k * .14); m.material.opacity = clamp(.86 - k * .12, .42, .8);
 }
}
const scena = {
 sfondo: '#cdb594', strada: '#e6c793', nebbia: { colore: '#d3bd9c', gara: [70, 200], pano: [180, 520] }, cielo: ['#f4f6ff', '#a87a50'],
 riflessi: { fondo: '#c9b698', luci: [[-7, 8, -6, 3, .4, 3, '#fff3d8', 15], [6, 9, 3, 2.4, .3, 2.4, '#fff0dc', 7], [0, 3, -12, 14, 5, .4, '#cfe6ff', 2.4], [
   12, 2, 0, .4, 5, 12, '#ffd9b0', 1.4], [0, -4, 0, 20, .4, 20, '#c79a68', .9]] },
 immagine: { soglia: [1.2, 2.6], bagliore: [.12, .18], esposizione: .8, vignetta: .34, colore: 1.12 }, ombre: { lato: 19, su: 16, giu: 16, lontano: 150,
   pano: 2.25 }, freccia: '#ff3d7f',
 luci: [{ cielo: .8, sole: 3.1, colore: '#fff3dc', da: [-17, 40, -19], ambiente: .42 }, { cielo: .8, sole: 3.12, colore: '#fff0d4', da: [-17, 38, -19],
   ambiente: .42 }, { cielo: .78, sole: 3.16, colore: '#ffe9c8', da: [-17, 36, -19], ambiente: .4 }, { cielo: .76, sole: 3.2, colore: '#ffe2b8', da: [-17, 34,
     -19], ambiente: .4 }],
 pano: { largo: { centro: [37.5, 25], raggio: 60, quota: 50, angolo: -.04, oscilla: .1, guarda: [37.5, 0, 24], campo: 42 } },
 costruisci, tracce: { opaco: .26, colore: c => c.deriva > .12 && c.speed > 90 ? '#4a3a34' : null },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .62; lucido.roughness = .3;
   app.W.contorno.uniforms.s.value = app.W.contornoForte.uniforms.s.value = .00175; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t, app) { muovi(W, g, dt, t); capriole(W, g, app); },
};
return { scena };
})();

B.stato = (() => {
const { PX, lerp } = A.base;
const { terreno, suPonte, TAPPETO, CADE } = B.pista;
// Quello che succede solo nella stanza dei giochi: il trenino che parte e abbassa il ponte, il salto dalla rampa, le biglie. Il resto è in `motore/stato.js`.
// Solo lettura: non tocca mai la gara.
const SALTO = .8, ALTO = 2.5; // i voli più lunghi di così partono dalla rampa: tanto salgono, in unità, e con la capriola all'indietro
const stato = {
 nuova(g) { Object.assign(g, { apre: null, corsa: null, ribalta: null, t: 0 }); },
 // `apre` = secondi da quando il treno è partito; `corsa` = da quanto cammina, all'ora dell'auto di chi gioca: online il treno si vede dove la sua auto lo
 // trova. Lo dice la regola di gara, che lo usa per i contatti.
 quadro(g, race) {
  const R = race.regole3d; g.t = race.mia ?? race.time; g.apre = !R ? 99 : R.mossa == null ? null : race.time - R.mossa; g.corsa = !R ?
    99 : globalThis.TTRPlayroom3D ? globalThis.TTRPlayroom3D.viaggio(race, g.t) : null; g.ribalta = R?.pioggia == null ? null : race.time - R.pioggia;
 },
 olio: o => ({ y: terreno(o.x / PX, o.y / PX) + .02 }),
 quota(q, c, v, { vola, tot, u, terra }) {
  const a = q.prima; if (!vola) { a.salto = null; q.capriola = false; return terra; } a.salto ??= Math.max(q.rh - q.sh, terra); q.capriola = tot > SALTO;
  return Math.max(terra, lerp(a.salto, terra, u)) + (tot > SALTO ? ALTO : tot > .4 ? .7 : .46) * 4 * u * (1 - u);
 },
 // Con il ponte giù le ruote ci passano sopra: le assi stanno sul tappeto, non sulla rampa o sulla base del castello.
 suolo: (x, z, q, g) => { const p = g?.apre >= CADE.da + CADE.dura ? suPonte(x, z) : 0; return p ? Math.max(terreno(x, z), TAPPETO.h + p) : terreno(x, z); },
};
return { stato };
})();

B.circuito = (() => {
const { T, terreno, aP } = B.pista;
const { scena } = B.scena;
const { stato } = B.stato;
// Playroom Panic: tutto quello che il palco deve sapere di questo circuito.
const playroom = {
 T, terreno, scena, stato,
 telecamera: { gradi: 50, distanza: 23, campo: 28.300286203955547 }, // la stessa inquadratura di tutti i circuiti
 prova: { da: { x: aP(.86).x * 45, y: aP(.86).z * 45, a: -Math.PI / 2 }, stato: { apre: 1, t: 2 } },
};
return { playroom };
})();

return { ...B.circuito.playroom, B };
};
