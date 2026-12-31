/* Tiny Track Rivals — Terrazza Veloce in 3D, tutto in un file. Lo carica il palco (palco3d.js) quando si sceglie questo circuito, con le sue classi di
 * three.js (`T`) e gli attrezzi comuni (`A`, attrezzi.js). Qui c'è solo quello che si vede: la gara la decidono il gioco e `js/70f-terrazza-3d.js`.
 * Sezioni: pista (dove sta ogni cosa e che cosa ferma un'auto, senza grafica: la usano anche le prove in Node), pezzi (le cose della terrazza), piante,
 * arte (tele disegnate), cordoli, mosse (ciò che si muove), mondo (ciò che sta fermo), scena (luci e colori), stato (che cosa legge dalla gara),
 * circuito (quello che riceve il palco). */
(window.TTRScene3D ??= {})['terrazza-veloce'] = (T, A) => {
'use strict';
const B = {};
B.pista = (() => {
const { PX, lerp, smooth, clamp, mod } = A.base;
const { campiona } = A.tracciato;
// Terrazza Veloce in 3D sulla mappa finale S3.1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo forme e
// quote. Strada, doghe di legno, vasi, fioriere, lanterne, annaffiatoio, tubo dell'acqua e vicolo fra i vasi vengono dalla mappa (`30-season-tracks.js`).

const D = globalThis.TTRSeason.get('terrazza-veloce').track, px = v => v / PX;
const LARGA = px(D.laneHalf);
const T = campiona(Array.from({ length: 190 }, (_, i) => { const q = D.point(i / 190); return [px(q.x), px(q.y), LARGA]; })), { P, N } = T;
const aP = p => P[Math.round(mod(p, 1) * N) % N];
// Quanto si è fuori dal bordo della strada; negativo se si è dentro.
const fuori = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - p.w); return d; };
const lato = (p, v) => ({ x: p.x + p.nx * v, z: p.z + p.nz * v, a: p.a });
// Una scala sola per tutto quello che si vede, quella della mappa: un vaso è largo quindici centimetri. 1 unità = 9,1 centimetri.
const metri = v => v / .091;
const presso = (o, u, v, a = 0) => ({ x: o.x + Math.cos(a) * u - Math.sin(a) * v, z: o.z + Math.sin(a) * u + Math.cos(a) * v });

// --- il vento, che viene dal mare e tira sempre dalla stessa parte: verso destra e un po' verso il fondo
const VENTO = (([x, z]) => { const l = Math.hypot(x, z); return { x: x / l, z: z / l, a: Math.atan2(z, x) }; })([.89, -.46]);

// --- la scorciatoia: il vicolo fra i vasi, a terra. Lo chiude un cappello di paglia: la raffica se lo porta via e lo infila sulla lanterna in mezzo alla curva.
const TAGLIO = Array.from({ length: 81 }, (_, i) => { const q = D.shortcutPoint(i / 80); return { x: px(q.x), z: px(q.y), t: i / 80 }; });
TAGLIO.forEach((q, i) => { const a = TAGLIO[Math.max(0, i - 1)], b = TAGLIO[Math.min(80, i + 1)]; q.a = Math.atan2(b.z - a.z, b.x - a.x); });
const MEZZO = px(D.shortcuts[0].halfWidth);
const daTaglio = (x, z) => { let d = 1e9, t = 0; for (const q of TAGLIO) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; t = q.t; } } return {
  d, t }; };
const CAPPELLO = { x: 28.05, z: 34.95, a: .5, r: metri(.16), h: metri(.1) };

// --- le lanterne di latta azzurra (la terza è quella che si prende il cappello)
const LANTERNE = [{ x: 22.3, z: 21.2, a: .3 }, { x: 30.3, z: 30.3, a: .9 }, { x: 45.9, z: 27.3, a: .2 }, { x: 66.2, z: 14.5, a: .5 }, { x: 75.7, z: 19.8,
  a: 1.1 }], LANTERNA = { r: metri(.085), h: metri(.3) };

// --- sulla strada. Una doga scollata, tenuta su da un tappo di sughero: chi ci sale salta la pozza che fa l'annaffiatoio. Accanto si passa all'asciutto.
const DOGA = { x0: 40.6, x1: 44.3, z: 9.95, w: metri(.14), h: .86 };
const suDoga = (x, z) => { const o = DOGA, u = (x - o.x0) / (o.x1 - o.x0); return u < 0 || u > 1 || Math.abs(z - o.z) > o.w / 2 ? 0 : o.h * u; };
const ANNAFFIATOIO = { x: 50.4, z: 13.95, a: -1.86, r: metri(.082), h: metri(.17) }, POZZA = { x: 48.6, z: 9.95, a: -.02, rx: 2.45, rz: 1.3 };
// Il tubo dell'acqua, dal rubinetto alla pistola: attraversa il rettilineo di destra in due punti soli. Le auto ci passano sopra e traballano.
const RUBINETTO = { x: 95.2, z: 19.2 }, PISTOLA = { x: 86.9, z: 32.6, a: .62 };
const TUBO = { r: metri(.0125), punti: [[94.4, 19.4], [92.6, 20.6], [89.2, 20.4], [86.4, 22.2], [83.6, 23.2], [79.2, 23.5], [75.6, 24.1], [73.5, 25.7], [73.7,
  27.6], [75.6, 28.6], [79, 28.7], [82.6, 29.6], [84.6, 31.2], [86.2, 32.1]] };
// Il vaso rovesciato con il suo terriccio: la terra smossa rallenta, sull'altra metà della strada si passa puliti.
const ROVESCIATO = { x: 62.9, z: 42.75, a: 2.2, r: metri(.082), h: metri(.15) }, TERRA = { x: 61.1, z: 43.95, a: 2.35, rx: 2.15, rz: 1.35 };
// I limoni caduti dall'albero: leggeri, chi li urta li fa rotolare.
const LIMONE = { r: metri(.03), l: metri(.042) }, SPARSI = [{ x: 72.6, z: 12.6, a: .6 }, { x: 76.9, z: 13.2, a: 2.1 }, { x: 80.0, z: 18.2, a: -.5 }];
// La tartaruga va a bere al sottovaso e torna alla foglia di insalata, piano piano. `t` = i suoi secondi: quelli della gara, meno le volte che si è chiusa nel guscio.
const SOTTOVASO = { x: 23.0, z: 24.6, r: metri(.1) }, INSALATA = { x: 10.9, z: 23.4, a: .4 }, TARTARUGA = { l: metri(.17), w: metri(.125), h: metri(.09),
  da: [20.9, 23.6], a: [12.7, 22.6], passo: 13.5, sosta: 4.5 };
function tartaruga(t) {
 const o = TARTARUGA, giro = 2 * (o.passo + o.sosta), s = mod(t, giro), va = s < o.passo + o.sosta, u = va ? s : s - o.passo - o.sosta, k = clamp((u -
   o.sosta) / o.passo, 0, 1), [A, B] = va ? [o.da, o.a] : [o.a, o.da], a = Math.atan2(B[1] - A[1], B[0] - A[0]);
 const gira = u < o.sosta ? smooth((u - o.sosta + 1.6) / 1.6) : 1, a0 = a + Math.PI; return { x: lerp(A[0], B[0], k), z: lerp(A[1], B[1], k), a: a0 + gira *
   Math.PI, cammina: k > 0 && k < 1, k };
}

// --- le altre cose, dove le mette la mappa o poco lontano. Quelle verso chi guarda sono basse: dietro c'è la strada.
const FIORIERA = { l: metri(.4), w: metri(.2), h: metri(.165) };
const FIORIERE = [{ x: 39.6, z: 15.2, a: -.05, f: 0 }, { x: 71.4, z: 17.5, a: .48, f: 1 }, { x: 85.4, z: 26.6, a: 1.5, f: 0 }, { x: 81.8, z: 40.4, a: 1.35,
  f: 1 }, { x: 70.4, z: 50.7, a: -.16, f: 0 }, { x: 32.4, z: 47.3, a: -.5, f: 1 }, { x: 9.6, z: 29.2, a: 1.75, f: 0 }];
const VASO = { r: metri(.08), h: metri(.145) };
// `t`: g geranio, m margherite, l lavanda, s pianta grassa, b basilico, v vuoto
const VASI = [{ t: 'm', x: 20.6, z: 3.9 }, { t: 'm', x: 24.6, z: 3.3 }, { t: 'v', x: 35.0, z: 3.9 }, { t: 'g', x: 41.4, z: 3.3 }, { t: 's', x: 54.2, z: 3.2 },
  { t: 'g', x: 60.8, z: 2.7 }, { t: 'g', x: 78.6, z: 7.3 }, { t: 'g', x: 71.0, z: 35.1 }, { t: 'm', x: 67.9, z: 38.0 }, { t: 'v', x: 71.6, z: 38.9 },
 { t: 'l', x: 62.6, z: 37.9 }, { t: 'm', x: 63.2, z: 50.4 }, { t: 'g', x: 58.9, z: 51.1 }, { t: 's', x: 45.6, z: 45.9 }, { t: 'l', x: 41.0, z: 42.4 }, {
   t: 'l', x: 23.4, z: 49.4 }, { t: 'l', x: 9.4, z: 40.4 }, { t: 'b', x: 25.9, z: 32.35 }, { t: 'v', x: 26.8, z: 38.2 }, { t: 'v', x: 21.6, z: 35.55 }, {
     t: 'l', x: 20.6, z: 30.0 }, { t: 's', x: 18.95, z: 37.7 }];
const LIMONAIA = { x: 87.6, z: 8.9, r: metri(.24), h: metri(.4) };
const SALVAGENTE = { x: 11.6, z: 11.2, r: metri(.235), g: metri(.072) }, SECCHIELLO = { x: 40.2, z: 35.6, a: .4, r: metri(.085), h: metri(.15) }, PALETTINA =
  { x: 37.9, z: 38.1, a: -.75 }, PALLONE = { x: 11.6, z: 46.4, r: metri(.125) };
const ASCIUGAMANO = { x: 28.9, z: 18.0, a: -.16, l: metri(1.0), w: metri(.52) }, ANGURIA = { x: 32.1, z: 25.6, r: metri(.13) };
const STUOIA = { x: 65.7, z: 26.0, r: metri(.66) }, TAVOLINO = { x: 65.7, z: 25.6, r: metri(.27), h: metri(.33) }, CUSCINI = [{ x: 60.2, z: 28.7, a: .35 }, {
  x: 70.9, z: 29.1, a: -.42 }], CUSCINO = { l: metri(.42), h: metri(.15) };
const SACCO = { x: 56.2, z: 34.2, a: .3, l: metri(.46), w: metri(.32), h: metri(.1) }, TROWEL = { x: 65.0, z: 40.4, a: .5 }, SDRAIO = { x: 91.2, z: 39.6,
  a: -.35 };
const GIRANDOLE = [{ x: 24.9, z: 2.7, h: 4.6, c: 0, k: 1 }, { x: 41.0, z: 15.1, h: 3.5, c: 1, k: .8 }, { x: 70.6, z: 17.2, h: 3.4, c: 2, k: 1.1 }, { x: 85.5,
  z: 25.3, h: 5.2, c: 0, k: .9 }, { x: 25.6, z: 32.2, h: 3.7, c: 1, k: 1 }, { x: 45.5, z: 45.6, h: 3.6, c: 2, k: .85 }];

// --- quanto è alto il pavimento in ogni punto
const terreno = (x, z) => { const d = Math.hypot(x - STUOIA.x, z - STUOIA.z); return d < STUOIA.r ? .09 : 0; };
// La terra uscita dal vaso è un mucchietto: le ruote ci salgono. `orloTerra` = quanto sporge in quella direzione, `altaTerra` = quanto è alta, viste dal suo centro.
const orloTerra = g => 1 + .1 * Math.sin(g * 3 + 1) + .07 * Math.sin(g * 5) + .04 * Math.sin(g * 9 + 2), altaTerra = (x, z) => { const { rx, rz } = TERRA, k =
  Math.hypot(x / rx, z / rz); return k >= 1 ? 0 : .34 * (1 - k * k) ** 1.4 * (1 - .35 * x / rx); };
const suTerra = (x, z) => { const o = TERRA, c = Math.cos(o.a), s = Math.sin(o.a), dx = x - o.x, dz = z - o.z, u = dx * c + dz * s, v = dz * c - dx * s; if (
  Math.hypot(u / o.rx, v / o.rz) > 1.25) return 0; const q = orloTerra(Math.atan2(v / o.rz, u / o.rx)); return altaTerra(u / q, v / q); };
// Quanto si alza la ruota che scavalca il tubo.
const suTubo = (x, z) => { let d = 9; for (const [a, b, c, e] of TUBI) { const u = c - a, v = e - b, k = clamp(((x - a) * u + (z - b) * v) / (u * u + v * v),
  0, 1); d = Math.min(d, Math.hypot(x - a - u * k, z - b - v * k)); } return d > .42 ? 0 : TUBO.r * 2 * smooth((.42 - d) / .3); };
// --- che cosa ferma un'auto. Sulla strada il vaso rovesciato e la sua pianta; attorno le cose tonde e quelle dritte, girate come si vedono. Il telo, la stuoia e i
// piatti sono bassi: ci si passa sopra.
const IN_PISTA = [{ x: ROVESCIATO.x, z: ROVESCIATO.z, r: .95, lato: -1, suono: 'coccio' }, { ...(m => ({ x: ROVESCIATO.x + Math.cos(ROVESCIATO.a) * m,
  z: ROVESCIATO.z + Math.sin(ROVESCIATO.a) * m }))(1.2), r: .8, lato: -1, suono: 'terriccio' }];
const TONDI = [...VASI.map(o => ({ x: o.x, z: o.z, r: VASO.r })), ...LANTERNE.map(o => ({ x: o.x, z: o.z, r: LANTERNA.r * 1.12 })), LIMONAIA, { ...SALVAGENTE,
  r: SALVAGENTE.r + SALVAGENTE.g / 2 }, SECCHIELLO, PALLONE, SOTTOVASO, { x: ANNAFFIATOIO.x, z: ANNAFFIATOIO.z, r: ANNAFFIATOIO.r * 1.05 }, { ...TAVOLINO,
    r: .7 }];
const MURI = [...FIORIERE.map(o => ({ ...o, l: FIORIERA.l, w: FIORIERA.w })), ...CUSCINI.map(o => ({ ...o, l: CUSCINO.l, w: CUSCINO.l })), SACCO, { ...SDRAIO,
  l: metri(.95), w: metri(.55) }];
// I tratti di tubo che stanno sulla strada o lì accanto, quelli che un'auto può toccare.
const TUBI = TUBO.punti.slice(3, 13).map((q, i, L) => i ? [...L[i - 1], ...q] : null).filter(Boolean);
// Quanto soffia il vento e dove sono le cose leggere lo dice la regola di gara, che lo usa per spingere le auto.
const REGOLA = () => globalThis.TTRTerrazza3D;
return { LARGA, T, P, N, aP, fuori, lato, metri, VENTO, TAGLIO, MEZZO, daTaglio, CAPPELLO, LANTERNE, LANTERNA, DOGA, suDoga, ANNAFFIATOIO, POZZA, RUBINETTO,
  PISTOLA, TUBO, ROVESCIATO, TERRA, LIMONE, SPARSI, SOTTOVASO, INSALATA, TARTARUGA, tartaruga, FIORIERA, FIORIERE, VASO, VASI, LIMONAIA, SALVAGENTE,
    SECCHIELLO, PALETTINA, PALLONE, ASCIUGAMANO, ANGURIA, STUOIA, TAVOLINO, CUSCINI, CUSCINO, SACCO, TROWEL, SDRAIO, GIRANDOLE, terreno, orloTerra, altaTerra,
      suTerra, suTubo, IN_PISTA, TONDI, MURI, TUBI, REGOLA, lerp, smooth, clamp, mod, presso };
})();

B.pezzi = (() => {
const { Fab, col, mat, caso } = A.fab;
const { TAU, palla, tubo, mattone, tondo, solido } = A.forme;
const { telo, imbottito } = A.morbido;
const { smooth, lerp, clamp } = A.base;
const { metri: u, VASO, LANTERNA, ANNAFFIATOIO, DOGA, ROVESCIATO, TERRA, LIMONE, TARTARUGA, CAPPELLO, SALVAGENTE, SECCHIELLO, PALLONE, ASCIUGAMANO, ANGURIA,
  TAVOLINO, CUSCINO, SACCO, TUBO, orloTerra, altaTerra } = B.pista;
// Le cose della terrazza, una funzione per oggetto. Le misure sono quelle vere (`u(...)` = metri).
const scala = (c, k) => c.map(v => v * k), su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q), misto = (a, b, t) => a.map((v, i) => lerp(v, b[i],
  t));
const tonda = (F, m, r, c, seg = 12, { ao = .7 } = {}) => F.da(m, palla(r, r, r, seg, Math.ceil(seg * .7)), c, { ao, su: 1.08 });
const TERRACOTTA = col('#d8703c'), COTTO = col('#b9552c'), TERRICCIO = col('#4b3022'), LATTA = col('#2f86bd'), BIANCO = col('#fffaf0'), CREMA = col(
  '#fbecd0'), CALCE = col('#f7f1e4'), ROSSO = col('#e8433a'), GIALLO = col('#ffc62e'), LIMO = col('#ffd62f'), CELESTE = col('#69c0ea'), BLU = col('#2b63cc'),
 FOGLIA = col('#4a9a48'), TENERA = col('#86c456'), SCURA = col('#2f7646'), FUCSIA = col('#dd3b8c'), ROSA = col('#f58fb2'), LILLA = col('#8d72d6'), ARANCIO =
   col('#f79a35'), CORALLO = col('#f4664a'), LEGNO = col('#c48a52'), CHIARO = col('#e3b57e'), PAGLIA = col('#efc979'), OTTONE = col('#d8a23f'), ACCIAIO = col(
     '#c5cdd4'), NERO = col('#262b36'), SUGHERO = col('#d6a66c');
// I colori faccia per faccia, con i bordi netti: `c(x, y, z)` si chiede al centro di ogni triangolo.
const aTinte = (F, m, g, c, o) => { const q = g.index ? g.toNonIndexed() : g, p = q.attributes.position; let i = -1, k; return F.da(m, q, () => { if (
  ++i % 3 === 0) k = c((p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, (p.getZ(i) + p.getZ(i + 1) + p.getZ(
    i + 2)) / 3); return k; }, o); };
const giro = Math.PI / 2;

// --- i cordoli: conchiglie raccolte in spiaggia, e ogni tanto una stella marina.
function conchiglia(F, m, r, c) {
 const a = 1.2, n = 14; // sette coste chiare e sette solchi: un ventaglio con l'orlo a onde, gonfio in mezzo
 aTinte(F, m, telo((s, t) => { const g = lerp(a, -a, s) + giro, w = Math.abs(2 * s - 1), costa = Math.round(s * n) % 2, R = r * (.08 + .92 * t) * (1 - .1 *
   w * w) * (1 + (t > .9 ? (costa ? .07 : -.03) : 0)); return [Math.cos(g) * R * 1.14, t > .98 ? 0 : r * (.12 + .5 * Math.sin(Math.min(1, t * 1.05) *
     Math.PI * .84) * (1 - .55 * w * w)) + r * (costa ? .07 : 0) * t, Math.sin(g) * R - r * .45]; }, n, 4), (x, y, z) => { const s = .5 - (Math.atan2(z + r *
       .45, x / 1.14) - giro) / (2 * a), f = Math.floor(clamp(s, 0, .999) * n) % 2, d = Math.hypot(x, z + r * .45) / r; return scala(c, (f ? 1.04 : .8) * (d >
         .34 && d < .5 ? .9 : 1)); }, { ao: .9, su: 1.05 });
 F.da(su(m, 0, 0, -r * .47), mattone(r * .66, r * .22, r * .16, r * .06, .01, 1), scala(c, .84)); return F;
}
function stella(F, m, r, c) { F.da(m, telo((s, t) => { const g = -s * TAU, k = Math.abs(Math.cos(g * 2.5)), R = r * (.36 + .64 * k ** 1.7) * t; return [
  Math.cos(g) * R, r * .42 * (1 - t ** 1.5) * (1 - .15 * k) + (t < .99 ? .04 * r : 0), Math.sin(g) * R]; }, 30, 3), (x, y, z) => scala(c, .9 + .2 * (1 -
    Math.hypot(x, z) / r)), { ao: .82, su: 1.08 }); return F; }
const FORME = { conchiglia: () => conchiglia(new Fab, null, .4, [1, 1, 1]).geo(), stella: () => stella(new Fab, null, .4, [1, 1, 1]).geo() };
const TINTE = { conchiglia: ['#fff4e2', '#f8b9ab', '#ffd9a8', '#f49a7e', '#fff9f0'], stella: ['#f2703a', '#ffb03a'] };

// --- vasi e fioriere di terracotta
function vaso(F, m, { r = VASO.r, h = VASO.h, vuoto = false, c = TERRACOTTA } = {}) {
 const p = [[0, 0], [r * .66, 0], [r * .7, .03], [r * .9, h * .72], [r * 1.01, h * .74], [r * 1.05, h * .97], [r * .98, h], [r * .88, h]]; F.tornio(m, vuoto ?
   [...p, [r * .84, h * .8], [r * .62, .12], [0, .1]] : p, 22, c, { ao: .7, su: 1.1 });
 if (vuoto) F.cil(su(m, 0, .11, 0), r * .13, r * .13, .015, 9, NERO); else F.cil(su(m, 0, h * .84, 0), r * .9, r * .86, .05, 18, TERRICCIO, { ao: .9 });
   return F;
}
function fioriera(F, m, { l, w, h }) { F.da(m, mattone(l * .92, w * .86, h * .84, .14, .05, 3), TERRACOTTA, { ao: .7, su: 1.02 }); F.da(su(m, 0, h * .74, 0),
  mattone(l, w, h * .26, .16, .06, 3), TERRACOTTA, { ao: .92, su: 1.12 }); F.da(su(m, 0, h * .97, 0), mattone(l * .9, w * .78, .06, .1, .01, 2), TERRICCIO);
    for (const s of [-1, 0, 1]) F.da(su(m, s * l * .28, h * .4, w * .43), palla(.2, .2, .05, 10, 6), COTTO, { ao: .9 }); return F; }
const sottovaso = (F, L, m, r) => { F.tornio(m, [[0, 0], [r * .82, 0], [r, .3], [r * .93, .32], [r * .8, .1], [0, .1]], 26, TERRACOTTA, { ao: .74, su: 1.1 });
  L.cil(su(m, 0, .16, 0), r * .86, r * .88, .03, 26, col('#8fd6ee'), { ao: 1, su: 1.05 }); };
// Un vaso coricato sul fianco, con la bocca verso +x.
function coricato(F, m, { r, h }) { const d = Math.atan2(r * .35, h); vaso(F, su(m, -h * .5, r * .7 * Math.cos(d), 0, 0, 0, -(giro - d)), { r, h,
  vuoto: true }); }
// La terra rovesciata: un mucchietto vicino alla bocca che si allarga e finisce in briciole. L'asse lungo è +x.
function terra(F, m) { const { rx, rz } = TERRA; F.da(m, telo((s, t) => { const g = -s * TAU, q = orloTerra(g), X = Math.cos(g) * rx * t * q * .97, Z =
  Math.sin(g) * rz * t * q * .97; return [X, t > .99 ? .005 : .03 + altaTerra(X / q, Z / q) + .035 * Math.sin(X * 5 + Z * 3) * Math.cos(Z * 6), Z]; }, 40, 8),
    (x, y) => scala(TERRICCIO, .92 + .5 * y), { ao: 1, su: 1 }); for (let i = 0; i < 46; i++) { const g = caso() * TAU, k = .86 + caso() * .42, r = .035 +
      caso() * .075; F.da(su(m, Math.cos(g) * rx * k, r * .4, Math.sin(g) * rz * k, g), palla(r, r * .7, r * .9, 6, 4), scala(TERRICCIO, .85 + caso() * .4));
        } }

// --- le lanterne di latta, con la candela
function lanterna(F, L, m) {
 const { r, h } = LANTERNA, a = r * 1.62, y = h * .16, H = h * .54, c = LATTA; for (const x of [-1, 1]) for (const z of [-1, 1]) { L.da(su(m, x * a * .42, 0,
   z * a * .42), palla(.12, .12, .12, 7, 5), c); L.box(su(m, x * a * .46, y, z * a * .46), .13, H, .13, c, { ao: .8 }); } L.da(su(m, 0, .1, 0), mattone(a *
     1.12, a * 1.12, .16, .1, .04, 2), c, { ao: .85 }); L.da(su(m, 0, y, 0), mattone(a, a, .1, .06, .02, 2), scala(c, .9)); L.da(su(m, 0, y + H, 0), mattone(
       a * 1.16, a * 1.16, .14, .1, .04, 2), c);
 for (const [k, X] of [[0, 0], [1, giro]]) for (const s of [-1, 1]) { const n = su(m, 0, y + H / 2, 0, X); for (const d of [-1, 1]) L.box(su(n, 0, 0, s * a *
   .47, 0, 0, d * .66), .05, H * 1.06, .05, c, { ao: .9, y0: -H * .53 }); void k; }
 L.cil(su(m, 0, y + H + .13, 0, Math.PI / 4), a * .72, a * .2, h * .16, 4, c, { ao: .8, su: 1.15 }); L.da(su(m, 0, h * .9, 0), palla(.17, .15, .17, 10, 7),
   c); L.da(su(m, 0, h * .99, 0, .5), new T.TorusGeometry(.24, .045, 6, 16), c);
 F.cil(su(m, 0, y + .08, 0), .34, .34, H * .5, 14, CREMA, { ao: .8, su: 1.1 }); F.da(su(m, 0, y + H * .5 + .3, 0), palla(.1, .2, .1, 8, 7), col('#ffd46a'), {
   ao: 1.2, su: 1.5 });
}
// --- l'annaffiatoio di latta, con il becco verso +x: la rosa sta sopra il bordo della strada
const ROSA_ACQUA = { d: 3.2, y: 2.42 };
function annaffiatoio(L, m, c = LATTA) {
 const { r, h } = ANNAFFIATOIO; L.tornio(m, [[0, 0], [r * .97, 0], [r, .06], [r, .16], [r * .95, .2], [r * .9, h * .86], [r * .95, h * .9], [r * .95, h *
   .97], [r * .86, h], [r * .82, h * .9], [r * .8, h * .3], [0, h * .28]], 28, c, { ao: .68, su: 1.12 });
 { const S = new T.Shape(); for (let i = 0; i <= 16; i++) { const g = lerp(-1.32, 1.32, i / 16); S.lineTo(Math.cos(g) * r * .9, Math.sin(g) * r * .9);
   } S.closePath(); L.da(su(m, 0, h * .93, 0), solido(S, .07, .02, 2), c, { ao: .95, su: 1.08 }); L.cil(su(m, 0, h * .8, 0), r * .83, r * .83, .02, 26, col(
     '#8fd6ee'), { ao: 1, su: 1.05 }); } // mezzo coperchio davanti, e l'acqua dentro
 const A = [r * .8, h * .3, 0], B = [2.35, 1.72, 0], C = [ROSA_ACQUA.d, ROSA_ACQUA.y, 0]; L.da(m, tubo([A, [1.55, .98, 0], B, C], .11, 18, 9, false, .4), c, {
   ao: .85 }); L.da(m, tubo([[r * .88, h * .9, 0], [1.7, 1.55, 0], [2.3, 1.72, 0]], .05, 8, 6), scala(c, .9));
 { const g = Math.atan2(C[1] - B[1], C[0] - B[0]) - .5, n = su(m, C[0], C[1], 0, 0, 0, g - giro); L.cil(n, .12, .22, .34, 14, c, { ao: .85 }); L.da(su(n, 0,
   .34, 0), palla(.22, .07, .22, 14, 6), col('#e9f2f6')); for (let i = 0; i < 9; i++) L.cil(su(n, Math.cos(i * 2.4) * .065 * Math.sqrt(i), .385, Math.sin(i *
     2.4) * .065 * Math.sqrt(i)), .02, .02, .03, 5, NERO); }
 L.da(m, tubo([[r * .5, h * .98, 0], [r * .35, h + 1.0, 0], [-r * .7, h + 1.12, 0], [-r * 1.55, h * .82, 0], [-r * 1.2, h * .34, 0], [-r * .92, h * .3, 0]],
   .1, 26, 8), c, { ao: .85, su: 1.1 }); L.da(su(m, -r * .15, h + 1.08, 0), palla(.62, .16, .17, 10, 6), CHIARO, { ao: .85 });
}
// --- la doga scollata: un'asse del pavimento con la punta tenuta su da un tappo di sughero
function doga(F, m) {
 const l = DOGA.x1 - DOGA.x0, { h, w } = DOGA, c = col('#e9bd85'); F.prisma(m, [[0, -.12], [l, h - .17], [l, h], [0, .012]], w, c, { fianco: scala(LEGNO,
   .92), ao: .9 }); const n = Math.atan2(h, l); for (const z of [-.42, -.12, .2, .48]) F.box(su(m, l / 2, h / 2 + .004, z * w, 0, 0, n), l * .92, .012, .035,
     scala(LEGNO, .8), { ao: 1, su: 1 });
 for (const z of [-.3, .3]) { F.cil(su(m, l - .42, h * (1 - .42 / l), z * w, 0, 0, n), .075, .085, .1, 9, ACCIAIO, { su: 1.2 }); F.box(su(m, l - .42, h * (1 -
   .42 / l) + .1, z * w, .6, 0, n), .13, .008, .03, NERO); }
 F.cil(su(m, l - .55, 0, .1, .4), .2, .17, h * (1 - .55 / l) - .15, 14, SUGHERO, { ao: .72 });
}
// --- limoni: con i due pizzi. L'asse lungo è x
const limone = (F, m, k = 1, c = LIMO, seg = 14) => F.da(su(m, 0, 0, 0, 0, 0, -giro), new T.LatheGeometry([[0, -.5], [.05, -.5], [.09, -.45], [.2, -.4], [.33,
  -.26], [.38, 0], [.34, .24], [.22, .39], [.1, .46], [.06, .53], [0, .54]].map(([a, b]) => new T.Vector2(a * LIMONE.r / .38 * k + 1e-4, b * LIMONE.l / .5 *
    k)), seg), c, { ao: .82, su: 1.06 });

// --- la tartaruga: guscio a scudi, testa, quattro zampe e codina. Pezzi separati, perché cammina e si ritira.
const SCUDI = [[-.72, 0], [-.36, 0], [0, 0], [.36, 0], [.72, 0], ...[-1, 1].flatMap(s => [[-.52, .5 * s], [-.17, .56 * s], [.18, .56 * s], [.53, .5 * s]])];
function guscio(F) {
 const { l, w, h } = TARTARUGA, vicini = (a, b) => { let d1 = 9, d2 = 9; for (const [X, Z] of SCUDI) { const d = Math.hypot(a - X, (b - Z) * .8); if (d <
   d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d; } return [d1, d2 - d1]; };
 F.da(mat(0, h * .2, 0), telo((s, t) => { const g = -s * TAU, k = Math.sin(t * giro), a = Math.cos(g) * k, b = Math.sin(g) * k, [d, e] = vicini(a, b),
   gonfia = 1 + .05 * smooth(e / .12) * (1 - d); return [a * l * .5 * gonfia, h * .8 * Math.cos(t * giro) ** .82 * gonfia, b * w * .5 * gonfia]; }, 46, 15), (
     x, y, z) => { const a = x / l * 2, b = z / w * 2, [d, e] = vicini(a, b); return Math.hypot(a, b) > .93 ? (Math.sin(Math.atan2(b, a) * 22) > 0 ? col(
       '#cfae5c') : col('#5a4526')) : e < .07 ? col('#3f3a1e') : misto(col('#a9a04a'), col('#6d7a34'), smooth(d / .3)); }, { ao: .86, su: 1.04 });
 F.da(mat(0, h * .2, 0), palla(l * .47, h * .16, w * .46, 18, 6), col('#c9a85a'), { ao: .7 });
}
const PELLE = col('#8d9b4e');
function testa(F) { const { h } = TARTARUGA; F.da(null, tubo([[-.25, h * .24, 0], [.05, h * .3, 0], [.28, h * .46, 0]], .15, 6, 8), PELLE, { ao: .8 }); F.da(
  mat(.42, h * .54, 0), palla(.27, .2, .21, 14, 10), PELLE, { ao: .82, su: 1.08 }); for (const s of [-1, 1]) { F.da(mat(.52, h * .61, s * .155), palla(.055,
    .06, .045, 8, 6), NERO); F.da(mat(.55, h * .635, s * .185), palla(.02, .02, .015, 5, 4), BIANCO, { ao: 1.2 }); } F.box(mat(.66, h * .5, 0), .02, .015, .2,
      scala(PELLE, .45)); }
const zampa = (F, s, avanti) => { F.da(mat(0, -.02, 0, 0, 0, 0), palla(.2, .17, .14, 9, 6), PELLE, { ao: .74 }); F.da(mat(avanti ? .12 : -.1, -.13, s * .08),
  palla(.15, .1, .12, 8, 5), scala(PELLE, .92), { ao: .8 }); };
const codina = F => F.da(mat(-TARTARUGA.l * .5, TARTARUGA.h * .2, 0, 0, 0, giro + .35), new T.ConeGeometry(.08, .34, 7), PELLE);

// --- il cappello di paglia da bambino, con il nastro. `tesa` = quanto è alzata la falda a `g` radianti
const falda = g => .07 * Math.sin(g * 2 + .6) + .045 * Math.sin(g * 3 + 2);
function cappello() {
 const { r, h } = CAPPELLO, R = r * .54, P = [[r, .05], [r * .82, .06], [R * 1.08, .1], [R, .2], [R * .97, h * .62], [R * .82, h * .92], [R * .5, h], [R * .2,
   h * .95], [0, h * .93]], n = 40, uv = [], g = telo((s, t) => { const i = Math.min(P.length - 2, Math.floor(t * (P.length - 1))), k = t * (P.length - 1) -
     i, a = -s * TAU, q = lerp(P[i][0], P[i + 1][0], k), y = lerp(P[i][1], P[i + 1][1], k), o = smooth((q - R) / (r - R)); return [Math.cos(a) * q, y + o *
       falda(a), Math.sin(a) * q]; }, n, 16);
 for (let j = 0; j <= 16; j++) for (let i = 0; i <= n; i++) uv.push(i / n * 10, j / 16 * 5); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
   return g;
}
const nastro = F => { const R = CAPPELLO.r * .54; F.tornio(mat(0, .17, 0), [[R * 1.04, 0], [R * 1.05, .05], [R * 1.03, .3], [R * .99, .31]], 34, CORALLO, {
  ao: .85 }); for (const s of [-1, 1]) F.da(mat(-R * 1.06, .3, s * .1, s * .5 + Math.PI, 0, -.2), telo((a, b) => [b * .62, .06 * Math.sin(b * 5), (a - .5) *
    .24 * (1 + b * .4)], 1, 5), scala(CORALLO, s > 0 ? 1 : .86)); };

// --- le cose della spiaggia
function salvagente(L, m) { const { r, g } = SALVAGENTE; aTinte(L, su(m, 0, g * .94, 0), new T.TorusGeometry(r - g, g, 14, 48).rotateX(giro), (x, y, z) => ((
  Math.atan2(z, x) / TAU * 8 + 8.2) % 2) < 1 ? ROSSO : BIANCO, { ao: .72, su: 1.08 }); L.da(su(m, (r - g) * .74, g * 1.86, (r - g) * .67, .8), palla(.12, .1,
    .12, 8, 5), CREMA); }
function secchiello(L, F, m) {
 const { r, h } = SECCHIELLO; L.tornio(m, [[0, 0], [r * .74, 0], [r * .78, .06], [r * .95, h * .9], [r * 1.06, h * .91], [r * 1.06, h], [r * .92, h], [r *
   .74, h * .3], [0, h * .3]], 24, ROSSO, { ao: .7, su: 1.1 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L.da(su(m, Math.cos(a) * r * .87, h *
     .56, Math.sin(a) * r * .87, -a), palla(.03, .13, .13, 6, 5), BIANCO, { ao: 1 }); }
 L.da(m, tubo([[0, h * .92, r * 1.04], [.25, h * 1.1, r * 1.25], [.5, h * .72, r * 1.45], [.55, h * .3, r * 1.2]].map(([a, b, c]) => [a, b, c]), .05, 10, 6),
   GIALLO); const C = ['#fff4e2', '#f8b9ab', '#ffd9a8', '#f49a7e']; for (let i = 0; i < 9; i++) { const a = i * 2.4, q = r * .26 * Math.sqrt(i); conchiglia(F,
     su(m, Math.cos(a) * q, h * .84 + (9 - i) * .035, Math.sin(a) * q, a * 1.7, .35 * Math.sin(i * 3), .3 * Math.cos(i * 2)), .36, col(C[i % 4])); }
}
function palettina(L, m) { L.da(su(m, .72, .1, 0), telo((s, t) => { const w = .52 * Math.min(1, .55 + t * 2) * Math.sqrt(1 - Math.max(0, (t -
  .72) / .28) ** 2 * .9), X = t * 1.35; return [X, .1 * Math.abs(2 * s - 1) ** 2 - .05 * t + .06, (.5 - s) * 2 * w]; }, 8, 8), GIALLO, { ao: .85 }); L.da(su(
    m, .72, .04, 0), telo((s, t) => { const w = .52 * Math.min(1, .55 + t * 2) * Math.sqrt(1 - Math.max(0, (t - .72) / .28) ** 2 * .9); return [t * 1.35, .1 *
      Math.abs(2 * s - 1) ** 2 - .05 * t + .06, (s - .5) * 2 * w]; }, 8, 8), scala(GIALLO, .7)); L.da(m, tubo([[.8, .16, 0], [.2, .2, 0], [-.7, .16, 0]], .1,
        8, 8), GIALLO); L.da(su(m, -.86, .15, 0), new T.TorusGeometry(.24, .085, 7, 16).rotateX(giro), GIALLO); }
function pallone(L, m, r = PALLONE.r) { const C = [ROSSO, BIANCO, GIALLO, BIANCO, BLU, BIANCO]; aTinte(L, su(m, 0, r, 0, .5, .5, .35), new T.SphereGeometry(r,
  36, 18), (x, y, z) => Math.abs(y) > r * .95 ? BIANCO : C[Math.floor((Math.atan2(z, x) / TAU + 1) * 6 + 1e-3) % 6], { ao: .74, su: 1.05 }); }
function asciugamano(F, m) {
 const { l, w } = ASCIUGAMANO, y = (x, z) => .05 + .05 * Math.sin(x * .9 + z * .5) ** 2 + .11 * Math.max(0, Math.sin(x * .55 + 1.2)) * smooth((Math.abs(z) -
   w * .3) / 1.2) + .2 * smooth((x - l * .37) / 1.2) * smooth((z - w * .18) / 1); const R = x => { const k = Math.abs(x) / l * 2; return k > .93 ?
     BIANCO : k > .86 ? CORALLO : Math.floor((x / l + .5) * 13) % 2 ? BLU : BIANCO; };
 aTinte(F, m, telo((s, t) => { const x = (s - .5) * l, z = (t - .5) * w, b = Math.max(Math.abs(2 * s - 1), Math.abs(2 * t - 1)); return [x, b > .995 ?
   .005 : y(x, z), z]; }, 78, 14), (x, h, z) => scala(R(x), .93 + .07 * Math.sin(z * 9)), { ao: .96, su: 1.03 });
 for (const s of [-1, 1]) for (let i = 0; i < 24; i++) F.box(su(m, s * (l / 2 + .16), .02, (i / 23 - .5) * w * .97, (caso() - .5) * .5), .34, .035, .07,
   BIANCO, { ao: .9 });
}
function occhiali(L, m) { for (const s of [-1, 1]) { L.da(su(m, s * .43, .2, 0, 0, .25), new T.TorusGeometry(.32, .06, 7, 22).scale(1.08, .9, 1), ROSSO, {
  ao: .9 }); L.da(su(m, s * .43, .2, 0, 0, .25), new T.CircleGeometry(.31, 18).scale(1.08, .9, 1), col('#27455f')); L.da(m, tubo([[s * .8, .3, .02], [s * .84,
    .28, -.6], [s * .8, .1, -1.15]], .045, 8, 6), ROSSO); } L.box(su(m, 0, .27, 0), .2, .06, .08, ROSSO); }
function libro(F, m) { for (const s of [-1, 1]) { F.da(su(m, 0, 0, 0), telo((a, t) => { const x = s > 0 ? a : a - 1; return [x * 1.15, .05 + .2 * Math.sin(
  Math.min(1, Math.abs(x) * 1.2) * Math.PI * .85), (t - .5) * 1.7]; }, 8, 1), BIANCO, { ao: .9 }); for (let i = 0; i < 8; i++) F.da(su(m, s * .6, .272, -.62 +
    i * .17), mattone(.78 - (i % 3) * .1, .035, .012, .01, .003, 1), col('#9aa4ae')); } F.da(m, mattone(2.42, 1.8, .05, .05, .01, 1), CELESTE); }
// Le fette di anguria nel piatto
function anguria(F, L, m) {
 const { r } = ANGURIA; L.tornio(m, [[0, 0], [r * .6, 0], [r * .7, .05], [r, .2], [r * .97, .25], [r * .68, .12], [0, .1]], 30, BIANCO, { ao: .84,
   su: 1.04 }); L.da(su(m, 0, .232, 0), new T.TorusGeometry(r * .97, .035, 5, 40).rotateX(giro), BLU);
 for (const [x, z, a, b] of [[-.3, .16, .4, 0], [.38, -.12, 2.5, .02], [.02, -.5, -1.0, .04]]) { const n = su(m, x, .16 + b, z, a), R = 1.02, f = .74; for (
   const [q, c, h] of [[R, col('#3f8f45'), .2], [R * .93, col('#e9f3cf'), .215], [R * .86, col('#ee3f45'), .235]]) { const S = new T.Shape(); S.moveTo(0, 0);
     for (let i = 0; i <= 12; i++) { const g = lerp(-f, f, i / 12); S.lineTo(Math.cos(g) * q, Math.sin(g) * q); } S.closePath(); F.da(su(n, -.55, 0, 0),
       solido(S, h, .02, 2), c, { ao: .85 }); } for (let i = 0; i < 7; i++) { const g = -.5 + i * .165, q = .5 + (i % 2) * .2; F.da(su(n, -.55 + Math.cos(g) *
         q, .24, Math.sin(g) * q, -g), palla(.05, .02, .028, 6, 4), NERO); } }
}

// --- l'angolo del relax: tavolino con il piano di maiolica, brocca di limonata, bicchieri, cuscini da terra
function tavolino(F, m) { const { r, h } = TAVOLINO; for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + .3; F.cil(su(m, Math.cos(a) * r * .66, 0, Math.sin(
  a) * r * .66, -a, 0, -.1), .15, .2, h - .2, 9, CHIARO, { ao: .7 }); } F.cil(su(m, 0, h - .42, 0), r * .95, r, .4, 40, CHIARO, { ao: .8, su: 1.08 }); }
function brocca(L, m, vetro) {
 vetro.tornio(m, [[.0, 0], [.66, 0], [.74, .1], [.8, .8], [.66, 1.7], [.56, 2.1], [.66, 2.55]], 24, [1, 1, 1]); vetro.da(m, tubo([[-.6, 2.0, 0], [-1.15, 1.9,
   0], [-1.2, 1.1, 0], [-.76, .7, 0]], .08, 12, 7), [1, 1, 1]); L.tornio(su(m, 0, .06, 0), [[0, 0], [.6, 0], [.68, .1], [.73, .8], [.63, 1.45], [0, 1.45]],
     22, col('#ffe27a'), { ao: .9, su: 1.1 });
 for (let i = 0; i < 4; i++) fetta(L, su(m, Math.cos(i * 1.7) * .25, 1.5 + i * .02, Math.sin(i * 1.7) * .25, i, .2 * (i % 2 ? 1 : -1), .1), .32);
}
function fetta(L, m, r) { L.cil(m, r, r, .06, 18, LIMO, { ao: 1, su: 1 }); L.cil(su(m, 0, .06, 0), r * .88, r * .88, .008, 18, BIANCO, { ao: 1, su: 1 });
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; L.da(su(m, Math.cos(a) * r * .48, .07, Math.sin(a) * r * .48, -a), palla(r * .32, .012, r * .15, 7, 3),
    col('#ffe75a'), { ao: 1, su: 1.1 }); } }
function bicchiere(L, m, vetro, c) { vetro.tornio(m, [[0, 0], [.36, 0], [.4, .08], [.46, 1.35]], 20, [1, 1, 1]); L.tornio(su(m, 0, .06, 0), [[0, 0], [.33, 0],
  [.4, .95], [0, .95]], 18, col('#ffe27a'), { ao: .9, su: 1.1 }); L.cil(su(m, .1, .3, 0, 0, .12, -.22), .05, .05, 1.75, 7, c, { ao: 1 }); fetta(L, su(m, -.42,
    1.2, .1, .4, 0, 1.35), .26); }
function cuscino(F, m, c1, c2) { const { l, h } = CUSCINO, n = 7, bordo = v => { const k = Math.abs(2 * v - 1); return Math.sqrt(1 - k ** 5); }, forma = (s,
  t) => [(s - .5) * l * (1 - .06 * Math.abs(2 * t - 1) ** 4 + .03), (t - .5) * l * (1 - .06 * Math.abs(2 * s - 1) ** 4 + .03), bordo(s) * bordo(t)];
 aTinte(F, m, telo((s, t) => { const [x, z, k] = forma(s, t); return [x, h * (.36 + .64 * k ** .6) - .16 * h * Math.exp(-((x / l) ** 2 + (z / l) ** 2) * 90),
   z]; }, n * 4, 18), x => Math.floor(clamp(x / l + .5, 0, .999) * n) % 2 ? c2 : c1, { ao: .78, su: 1.05 }); aTinte(F, m, telo((s, t) => { const [x, z, k] =
     forma(1 - s, t); return [x * (.86 + .14 * (1 - k)), h * .36 * (1 - k ** .4), z * (.86 + .14 * (1 - k))]; }, n * 4, 10), x => scala(Math.floor(clamp(
       x / l + .5, 0, .999) * n) % 2 ? c2 : c1, .8), { ao: .8, su: 1 }); F.da(su(m, 0, h * .85, 0), palla(.24, .08, .24, 10, 5), c1); }

// --- il giardinaggio: sacco di terriccio con la foglia stampata, paletta di ferro
function sacco(F, m) {
 const { l, w, h } = SACCO; F.da(m, imbottito(l, h, w, h * .46, .16, .5), (x, y, z) => { const k = Math.hypot(x / (l * .3), z / (w * .36)); return x < -l *
   .37 || x > l * .37 ? col('#e9d9a8') : k < 1 ? BIANCO : col('#5fae5a'); }, { ao: .7, su: 1.05 }); for (const s of [-1, 1]) F.da(su(m, s * (l / 2 + .02), h *
     .3, 0), mattone(.5, w * .8, .12, .05, .02, 1), col('#d9c78f'));
 for (const [a, k] of [[.6, 1], [2.54, .86], [1.57, 1.08]]) F.da(su(m, 0, h + .17, .45, giro - a), telo((s, t) => { const q = Math.sin(Math.PI * t ** .8) *
   .34 * k; return [(s - .5) * 2 * q, .03, -t * 1.35 * k]; }, 2, 6), a === 1.57 ? FOGLIA : TENERA);
}
function paletta(L, F, m) { L.da(su(m, .62, .06, 0), telo((s, t) => { const w = .4 * Math.sqrt(Math.max(0, 1 - Math.max(0, (t - .45) / .55) ** 2)) * (.82 +
  .18 * Math.min(1, t * 3)); return [t * 1.5, .16 * Math.abs(2 * s - 1) ** 2 + .04, (.5 - s) * 2 * w]; }, 8, 9), ACCIAIO, { ao: .86, su: 1.08 }); L.da(m,
    tubo([[.72, .1, 0], [.36, .3, 0], [0, .24, 0]], .06, 8, 7), ACCIAIO); F.da(m, tubo([[.04, .24, 0], [-.55, .2, 0], [-1.15, .17, 0]], .14, 8, 10), CHIARO, {
      ao: .85 }); F.da(su(m, -1.2, .17, 0), palla(.15, .15, .15, 10, 7), ROSSO); }
// La sdraio: telaio di legno e tela a righe
function sdraio(F, m) {
 const w = u(.56), l = u(1.05), y = u(.36), H = u(.72); for (const s of [-1, 1]) { F.da(m, tubo([[-l * .48, .15, s * w / 2], [0, y * .5, s * w / 2], [l * .5,
   H, s * w / 2]], .17, 6, 6, false, 1), LEGNO, { ao: .8 }); F.da(m, tubo([[l * .42, .15, s * w * .44], [0, y * .74, s * w * .44], [-l * .4, y, s * w * .44]],
     .17, 6, 6, false, 1), LEGNO, { ao: .8 }); }
 for (const [x, h] of [[l * .5, H], [-l * .4, y], [l * .42, .2], [-l * .48, .2]]) F.cil(su(m, x, h, -w / 2, 0, giro), .15, .15, w, 9, LEGNO, { ao: .9 });
   const tela = (s, t) => { const k = t, x = lerp(l * .5, -l * .4, k), b = lerp(H, y, k) - Math.sin(Math.PI * k) ** .9 * y * .72; return [x, b + .12, (s -
     .5) * w * .9]; };
 for (const [g, e] of [[0, 0], [1, -.05]]) aTinte(F, m, telo((s, t) => { const [x, q, z] = tela(g ? 1 - s : s, 1 - t); return [x, q + e, z]; }, 14, 18), (x,
   q, z) => scala(Math.floor((z / w + .5) * 9) % 2 ? BIANCO : CELESTE, g ? .7 : 1), { ao: .95, su: 1.03 });
}
// Il tubo di gomma, verde con le righe gialle, e la pistola in punta
function gommaTubo(L) { const Q = TUBO.punti.map(([x, z], i) => [x, i ? TUBO.r + (i > 3 && i < 13 ? 0 : .02) : 1.6, z]), c = new T.CatmullRomCurve3(Q.map(q =>
  new T.Vector3(...q)), false, 'catmullrom', .5); let i = 0; const g = new T.TubeGeometry(c, 190, TUBO.r, 8, false).toNonIndexed(); L.da(null, g, () => {
    const k = Math.floor(i++ / 6) % 8; return k === 1 || k === 5 ? GIALLO : col('#2f9d57'); }, { ao: .92, su: 1.04 }); }
function pistola(L, m) { L.da(m, tubo([[-1.0, .14, 0], [-.4, .15, 0], [.1, .17, 0]], .15, 6, 9), NERO); L.da(su(m, .12, .18, 0, 0, 0, -giro),
  new T.CylinderGeometry(.17, .2, .7, 12).translate(0, .3, 0), GIALLO, { ao: .85 }); L.da(su(m, .84, .18, 0, 0, 0, -giro), new T.CylinderGeometry(.25, .17,
    .28, 14), ROSSO); L.da(su(m, .2, .1, .3, .5), mattone(.24, .8, .16, .08, .03, 2), GIALLO); }
function rubinetto(L, m) { L.da(m, tubo([[1.2, 1.9, 0], [.4, 1.9, 0], [0, 1.85, 0], [-.35, 1.55, 0]], .15, 10, 9), OTTONE); L.cil(su(m, .35, 2.0, 0), .1, .1,
  .32, 9, OTTONE); L.da(su(m, .35, 2.38, 0), mattone(.2, 1.0, .14, .07, .03, 2), OTTONE); L.cil(su(m, -.46, 1.36, 0, 0, 0, -.6), .17, .17, .26, 10, scala(
    OTTONE, .8)); }
// Una foglia d'insalata per la tartaruga
const insalata = (F, m) => F.da(m, telo((s, t) => { const w = .95 * Math.sin(Math.PI * (.08 + .88 * t)) ** .7, a = (s - .5) * 2, o = Math.abs(a); return [a *
  w, .07 + .2 * o ** 2 + .1 * o * Math.sin(t * 24 + a * 3), (t - .5) * 2.3]; }, 14, 16), (x, y, z) => Math.abs(x) < .07 ? col('#e6f3b0') : misto(col(
    '#a4d65e'), col('#5fae45'), smooth(Math.abs(x) / .8)), { ao: .92, su: 1.08 });
return { scala, su, misto, tonda, TERRACOTTA, COTTO, TERRICCIO, LATTA, BIANCO, CREMA, CALCE, ROSSO, GIALLO, LIMO, CELESTE, BLU, FOGLIA, TENERA, SCURA, FUCSIA,
  ROSA, LILLA, ARANCIO, CORALLO, LEGNO, CHIARO, PAGLIA, OTTONE, ACCIAIO, NERO, SUGHERO, aTinte, conchiglia, stella, FORME, TINTE, vaso, fioriera, sottovaso,
    coricato, terra, lanterna, ROSA_ACQUA, annaffiatoio, doga, limone, guscio, testa, zampa, codina, falda, cappello, nastro, salvagente, secchiello,
      palettina, pallone, asciugamano, occhiali, libro, anguria, tavolino, brocca, fetta, bicchiere, cuscino, sacco, paletta, sdraio, gommaTubo, pistola,
        rubinetto, insalata, caso, clamp, tondo };
})();

B.piante = (() => {
const { col, caso } = A.fab;
const { TAU, palla, tubo } = A.forme;
const { telo } = A.morbido;
const { smooth, lerp } = A.base;
const { VASO, FIORIERA, LIMONAIA } = B.pista;
const { su, scala, misto, vaso, fioriera, limone, TERRACOTTA, TERRICCIO, BIANCO, GIALLO, ARANCIO, FOGLIA, TENERA, SCURA, FUCSIA, ROSA, LILLA, ROSSO, CORALLO,
  CREMA } = B.pezzi;
// Le piante della terrazza: fiori grandi e lucidi come sulla mappa del proprietario, lavanda, basilico, una pianta grassa, l'albero di limoni, la buganvillea.
// Un fiore visto da sopra: petali tondi e il bottone in mezzo. `m` ha l'asse y dove guarda il fiore.
function fiore(F, m, r, c, cuore = GIALLO, n = 8) { for (let i = 0; i < n; i++) { const a = i / n * TAU; F.da(su(m, Math.cos(a) * r * .6, 0, Math.sin(a) * r *
  .6, -a, 0, .16), palla(r * .43, r * .14, r * .26, 7, 4), scala(c, i % 2 ? 1.02 : .92), { ao: .8, su: 1.08 }); } F.da(su(m, 0, r * .1, 0), palla(r * .29, r *
    .21, r * .29, 9, 5), cuore, { ao: .82, su: 1.08 }); }
// Una foglia larga `w` e lunga `l`, che parte dall'origine verso +z e si piega in mezzo.
const foglia = (F, m, l, w, c, giu = .25) => F.da(m, telo((s, t) => { const q = Math.sin(Math.PI * Math.min(1, t * .96 + .04)) ** .75, a = 2 * s - 1; return [
  a * w * .5 * q, .1 * l * (Math.abs(a) - .4) * q - giu * l * t * t + .12 * l * t, t * l]; }, 2, 4), (x, y, z) => scala(c, .84 + .24 * z / l), { ao: .95,
    su: 1.05 });
const corona = (F, m, n, y, l, w, C, giu, d = 0, r0 = .1) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + d + (caso() - .5) * .3; foglia(F, su(m,
  Math.sin(a) * r0, y + caso() * .12, Math.cos(a) * r0, a, -.12 - caso() * .25), l * (.88 + caso() * .24), w, C[i % C.length], giu); } };
const VERDI = [FOGLIA, TENERA, SCURA], sguardo = (x, z) => [.34 + .3 * z, -.42 * x]; // i fiori guardano un po' in su e un po' verso chi gioca
const mazzo = (F, m, y, L, r, colori, cuore) => L.forEach(([x, z, h], i) => { const [rx, rz] = sguardo(x, z); fiore(F, su(m, x, y + h, z, i * 1.3, 0,
  0).multiply(su(null, 0, 0, 0, -i * 1.3)).multiply(su(null, 0, 0, 0, 0, rx, rz)), r * (.92 + (i * 7 % 3) * .07), colori[i % colori.length], cuore); });
const SETTE = [[0, -.1, 1.02], [-.62, -.34, .78], [.6, -.4, .8], [-.78, .34, .5], [.74, .32, .54], [-.02, .62, .56], [.02, -.86, .62]];
function geranio(F, m, y) { corona(F, m, 9, y - .1, 1.25, .92, VERDI, .3); mazzo(F, m, y, SETTE, .46, [ROSSO, FUCSIA, col('#f2584a'), ROSA], GIALLO); }
function margherite(F, m, y) { corona(F, m, 9, y - .1, 1.2, .72, VERDI, .26, .3); mazzo(F, m, y, SETTE, .45, [BIANCO, CREMA], ARANCIO); }
function lavanda(F, m, y) { corona(F, m, 11, y - .05, 1.05, .24, [col('#8fae86'), col('#7a9c74')], .35); for (let i = 0; i < 19; i++) { const a = i * 2.4, k =
  Math.sqrt(i / 19), h = 1.35 + caso() * .5 - k * .25, n = su(m, Math.cos(a) * k * .5, y, Math.sin(a) * k * .5, 0, Math.sin(a) * k * .5, -Math.cos(a) * k *
    .5); F.cil(n, .028, .024, h, 4, col('#7fa06c'), { tappo: false }); F.tornio(su(n, 0, h - .1, 0), [[.02, 0], [.12, .08], [.09, .16], [.135, .26], [.095,
      .36], [.12, .46], [.075, .56], [.08, .64], [0, .78]], 6, i % 3 ? LILLA : misto(LILLA, ROSA, .3), { ao: .8, su: 1.15 }); } }
function grassa(F, m, y) { for (const [n, r, l, h, k] of [[9, .3, .62, .1, 1.15], [8, .2, .56, .24, .75], [6, .1, .44, .36, .4], [3, .03, .28, .44,
  .15]]) for (let i = 0; i < n; i++) { const a = i / n * TAU + n; F.da(su(m, Math.cos(a) * (r + l * .5 * Math.cos(.5 / k)), y + h, Math.sin(a) * (r + l * .5 *
    Math.cos(.5 / k)), -a, 0, .62 / k * .6), palla(l * .62, .13, .24, 7, 5), (x, Y, z) => misto(col('#5fb98f'), col('#e88aa0'), smooth((x / l - .28) * 3)), {
      ao: .82, su: 1.08 }); } }
function basilico(F, m, y) { for (let i = 0; i < 34; i++) { const a = i * 2.4, k = Math.sqrt(i / 34), h = 1.15 * (1 - k * k * .8) + .1, n = su(m, Math.cos(
  a) * k * .82, y + h * .8, Math.sin(a) * k * .82, giroDi(a), -.3 - (1 - k) * .3); foglia(F, n, .62, .46, i % 3 ? TENERA : FOGLIA, .5); } }
const giroDi = a => Math.PI / 2 - a;
const PIANTE = { g: geranio, m: margherite, l: lavanda, s: grassa, b: basilico };
function vasoCon(F, m, t) { vaso(F, m, { vuoto: t === 'v' }); PIANTE[t]?.(F, m, VASO.h * .88); }
const FILE = [[-1.7, -.34, .74], [-1.02, .3, .6], [-.5, -.42, .88], [.06, .34, .62], [.52, -.4, .9], [1.08, .28, .6], [1.66, -.32, .76], [-1.78, .42, .34], [
  1.76, .44, .34]];
function fiorieraCon(F, m, tipo) { const y = FIORIERA.h; fioriera(F, m, FIORIERA); for (const x of [-1.55, -.5, .55, 1.55]) corona(F, su(m, x, 0, 0), 6, y -
  .06, 1.02, .66, VERDI, .34, x); mazzo(F, m, y, FILE, .44, tipo ? [ROSA, BIANCO, FUCSIA, GIALLO] : [CORALLO, BIANCO, GIALLO, ROSA], tipo ? ARANCIO : GIALLO); }

// L'albero di limoni nel vaso grande: chioma tonda, foglie una per una, i limoni che spuntano. La chioma sta alta e dietro la curva: non copre le auto.
function limonaia(F, L, m) {
 const { r, h } = LIMONAIA; F.tornio(m, [[0, 0], [r * .68, 0], [r * .74, .14], [r * .78, .3], [r * .92, h * .62], [r * .96, h * .82], [r * 1.08, h * .84], [
   r * 1.12, h * .95], [r * 1.04, h], [r * .92, h], [r * .88, h * .9]], 34, TERRACOTTA, { ao: .68, su: 1.1 }); F.cil(su(m, 0, h * .9, 0), r * .92, r * .9,
     .06, 26, TERRICCIO, { ao: .9 });
 for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, b = (i + 1) / 8 * TAU, q = r * .97, y = h * .7; F.da(m, tubo([[Math.cos(a) * q * .97, y, Math.sin(a) *
   q * .97], [Math.cos((a + b) / 2) * q * .9, y - .62, Math.sin((a + b) / 2) * q * .9], [Math.cos(b) * q * .97, y, Math.sin(b) * q * .97]], .1, 8, 5), scala(
     TERRACOTTA, 1.12), { ao: .9 }); }
 const Y = h + 4.6, R = 3.9; F.da(m, tubo([[0, h * .9, 0], [.18, h + 1.4, .1], [-.12, h + 3, -.05], [.1, Y + .4, 0]], .27, 14, 9), col('#8a6442'), {
   ao: .8 }); for (const [x, y, z] of [[1.5, 3.8, .3], [-1.6, 3.9, .2], [.3, 4.2, 1.5], [-.2, 4, -1.4]]) F.da(m, tubo([[0, h + 2.4, 0], [x * .5, h + 3.1, z *
     .5], [x, h + y, z]], .13, 7, 6), col('#8a6442'));
 const G = [[0, .4, 0, 1], [2.1, -.2, .5, .74], [-2.1, 0, .4, .76], [.4, -.4, 2.1, .72], [-.3, .1, -2.1, .72], [1.2, 1.7, -.2, .66], [-1.3, 1.6, .3, .68], [
   .1, 2.2, .9, .6]]; for (const [x, y, z, k] of G) F.da(su(m, x, Y + y, z), palla(R * k * .56, R * k * .5, R * k * .56, 10, 7), scala(SCURA, .8), { ao: .6,
     su: 1.1 });
 for (let i = 0; i < 520; i++) { const [x, y, z, k] = G[i % G.length], a = caso() * TAU, b = Math.acos(1 - 1.7 * caso()), q = R * k * (.55 + caso() * .06),
   X = Math.sin(b) * Math.cos(a), Z = Math.sin(b) * Math.sin(a), H = Math.cos(b); foglia(F, su(m, x + X * q, Y + y + H * q * .9, z + Z * q, giroDi(a), .35 -
     H * .9), .92 + caso() * .3, .42, [FOGLIA, SCURA, TENERA, FOGLIA][i % 4], .3); }
 for (let i = 0; i < 19; i++) { const [x, y, z, k] = G[(i * 3) % G.length], a = i * 2.4 + .4, b = 1.0 + (i % 5) * .24, q = R * k * .6; limone(L, su(m, x +
   Math.sin(b) * Math.cos(a) * q, Y + y + Math.cos(b) * q - .2, z + Math.sin(b) * Math.abs(Math.sin(a)) * q, a, 0, Math.PI / 2 + .2), 1.05, undefined, 10); }
}
// La buganvillea: una cascata di fiorellini fucsia sopra la balaustra. `L` = le palle [x, y, z, raggio] che riempie.
function buganvillea(F, m, L, n) {
 for (const [x, y, z, r] of L) F.da(su(m, x, y, z), palla(r * .86, r * .74, r * .6, 9, 6), scala(SCURA, .74), { ao: .6 }); const tot = L.reduce((s, q) => s +
   q[3] ** 2, 0);
 for (const [x, y, z, r] of L) for (let i = 0, k = Math.ceil(n * r * r / tot); i < k; i++) { const a = caso() * TAU, b = Math.acos(1 - 1.5 * caso()), X =
   Math.sin(b) * Math.cos(a), Z = Math.abs(Math.sin(b) * Math.sin(a)), H = Math.cos(b), n = su(m, x + X * r * .95, y + H * r * .84, z + Z * r * .74, caso() *
     TAU, .5 - H * .5 + caso() * .4, (caso() - .5) * .8); if (i % 5 === 0) { foglia(F, n, .7, .44, i % 2 ? FOGLIA : TENERA, .3); continue; }
  const c = scala(i % 3 ? FUCSIA : misto(FUCSIA, ROSA, .45), .86 + caso() * .3), s = .26 + caso() * .12; for (let j = 0; j < 3; j++) { const g = j / 3 * TAU,
    e = (q, w, h) => [Math.cos(g + q) * w * s, h * s, Math.sin(g + q) * w * s], P = [e(0, 0, .1), e(.72, .8, .42), e(0, 1.5, .5), e(-.72, .8, .42)].map(p =>
      F.v3(n, p)); F.tri(P[0], P[1], P[2], scala(c, .8), c, scala(c, 1.08)); F.tri(P[0], P[2], P[3], scala(c, .8), scala(c, 1.08), c); } }
}
void lerp; void T; void col;
return { fiore, foglia, geranio, margherite, lavanda, grassa, basilico, PIANTE, vasoCon, fiorieraCon, limonaia, buganvillea };
})();

B.arte = (() => {
const { tela, caso } = A.fab;
const { TAU } = A.forme;
const { lerp } = A.base;
const { P, N, LARGA, aP, lato, fuori, TAGLIO, MEZZO, DOGA, POZZA, TERRA, ROVESCIATO, ANNAFFIATOIO, LANTERNE, FIORIERE, VASI, LIMONAIA, SALVAGENTE, SECCHIELLO,
  PALLONE, SOTTOVASO, STUOIA, CUSCINI, SACCO, SDRAIO, PISTOLA } = B.pista;
// Le tele della terrazza, disegnate nel browser: le doghe di legno, la paglia, il piano di maiolica, la stuoia, il mare, e i due veli con la strada e il sole.
// Nessuna parola.
const tondo = (x, X, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fill(); };
// Le doghe: larghe quattordici centimetri e lunghe più di un metro, legno schiarito dal sole, con la fuga scura, le venature e due viti a ogni testa. La tela
// copre 8 doghe in larghezza e il doppio in lunghezza.
const DOGHE = [24.6, 12.3];
const doghe = () => tela(2048, 1024, (x, w, h) => { const n = 8, q = h / n, C = ['#b3906f', '#bb9875', '#ab8968', '#c09d79', '#b28d69', '#b69472', '#a98564',
  '#bc9a78', '#ae8b6d']; x.fillStyle = '#4b3627'; x.fillRect(0, 0, w, h);
 for (let j = 0; j < n; j++) { const y = j * q, a = (j * 787 + 210) % w, b = a + w * (.42 + (j * 5 % 7) * .025); [[a, b], [b, a + w]].forEach(([da, fine],
   k) => { const l = fine - da - 4, c = C[(j * 4 + k * 5) % 9], v = i => Math.abs((Math.sin((i + 1) * 12.9 + j * 7.7 + k * 3.1) * 43758.5) % 1); for (
     const g of [-w, 0, w]) { const X = da + 2 + g; if (X > w || X + l < 0) continue; x.save(); x.beginPath(); x.roundRect(X, y + 3, l, q - 6, 4); x.clip();
       x.fillStyle = c; x.fillRect(X, y, l, q);
   for (let i = 0; i < 26; i++) { const Y = y + 4 + v(i) * (q - 8), s = i % 6 === 0; x.strokeStyle = s ? 'rgba(92,62,40,.30)' : i % 2 ?
     'rgba(104,74,50,.15)' : 'rgba(255,236,206,.20)'; x.lineWidth = s ? 2.2 : 1.6; x.beginPath(); for (let e = 0; e <= 24; e++) { const d = e / 24 * l;
       x.lineTo(X + d, Y + 3.2 * Math.sin(d / 170 + i + j * 2) + 1.5 * Math.sin(d / 53 + i * 3)); } x.stroke(); }
   if ((j + k) % 3 !== 1) { const A = X + l * (.2 + v(40) * .6), B = y + q * (.3 + v(41) * .4); for (let i = 4; i > 0; i--) { x.strokeStyle =
     `rgba(92,60,36,${.16 + .07 * (4 - i)})`; x.lineWidth = 1.8; x.beginPath(); x.ellipse(A, B, i * 7.5, i * 3.7, .06, 0, TAU); x.stroke(); } }
   const G = x.createLinearGradient(0, y, 0, y + q); G.addColorStop(0, 'rgba(255,244,222,.28)'); G.addColorStop(.14, 'rgba(255,244,222,0)'); G.addColorStop(
     .86, 'rgba(60,38,20,0)'); G.addColorStop(1, 'rgba(60,38,20,.24)'); x.fillStyle = G; x.fillRect(X, y, l, q); for (const A of [16, l - 16]) for (
       const B of [.26, .74]) { tondo(x, X + A, y + q * B, 5, 'rgba(70,48,32,.5)'); tondo(x, X + A, y + q * B, 3.6, '#aaa69c'); } x.restore(); } }); } }, {
         rep: true });
// Paglia intrecciata, quasi bianca: il colore lo mette il cappello.
const paglia = () => tela(256, 256, (x, w) => { x.fillStyle = '#e8ca86'; x.fillRect(0, 0, w, w); const n = 16, q = w / n; for (let i = 0; i < n; i++) for (
  let j = 0; j < n; j++) { const v = (i + j) % 2, X = i * q, Y = j * q; x.fillStyle = v ? '#f4dda2' : '#dfbb70'; x.fillRect(X + 1, Y + 1, q - 2, q - 2);
    x.fillStyle = 'rgba(140,94,30,.42)'; for (let k = 1; k < 4; k++) if (v) x.fillRect(X, Y + k * q / 4, q, 1.1); else x.fillRect(X + k * q / 4, Y, 1.1, q);
      x.fillStyle = 'rgba(110,70,20,.35)'; if (v) x.fillRect(X, Y + q - 2, q, 2); else x.fillRect(X + q - 2, Y, 2, q); } }, { rep: true });
// Il piano di maiolica del tavolino: una rosa di foglie blu e gialle.
const maiolica = () => tela(512, 512, (x, w) => { const o = w / 2; x.fillStyle = '#fffaf0'; x.fillRect(0, 0, w, w); x.translate(o, o); const petalo = (r0, r1,
  l, c, n, d = 0) => { x.fillStyle = c; for (let i = 0; i < n; i++) { x.save(); x.rotate(i / n * TAU + d); x.beginPath(); x.moveTo(r0, 0); x.quadraticCurveTo(
    (r0 + r1) / 2, l, r1, 0); x.quadraticCurveTo((r0 + r1) / 2, -l, r0, 0); x.fill(); x.restore(); } }, cerchio = (r, l, c) => { x.strokeStyle = c;
      x.lineWidth = l; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); };
 cerchio(246, 16, '#1f5fae'); cerchio(228, 6, '#f6b52c'); petalo(150, 218, 26, '#2f7fd0', 16); petalo(158, 212, 13, '#ffd353', 16, TAU / 32); cerchio(146, 5,
   '#1f5fae'); petalo(30, 138, 46, '#1f5fae', 8); petalo(46, 126, 24, '#69b9ee', 8); petalo(60, 136, 26, '#f6b52c', 8, TAU / 16); petalo(66, 126, 11,
     '#4a9a55', 8, TAU / 16); tondo(x, 0, 0, 30, '#f6b52c'); tondo(x, 0, 0, 17, '#e8553a'); for (let i = 0; i < 32; i++) tondo(x, Math.cos(i / 32 * TAU) *
       237, Math.sin(i / 32 * TAU) * 237, 3.4, '#fffaf0'); });
// La stuoia tonda di corda: treccia su treccia, con due giri blu.
const stuoia = () => tela(1024, 1024, (x, w) => { const o = w / 2; x.fillStyle = '#c39a5c'; x.fillRect(0, 0, w, w); x.translate(o, o); const giri = 23, q =
  511 / giri; for (let j = giri; j > 0; j--) { const r = (j - .5) * q, b = j === 21 || j === 20 || j === 16, n = Math.max(6, Math.round(r * TAU / 21));
    x.strokeStyle = b ? '#1d4f86' : '#a97f45'; x.lineWidth = q; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.stroke(); for (let i = 0; i < n; i++) { x.save();
      x.rotate((i + (j % 2) * .5) / n * TAU); x.translate(r, 0); x.rotate(.5); x.fillStyle = b ? (i % 2 ? '#3f86cc' : '#2f70b8') : i % 2 ?
        '#e8c68a' : '#d9b374'; x.beginPath(); x.ellipse(0, 0, q * .43, r * TAU / n * .56, 0, 0, TAU); x.fill(); x.fillStyle = 'rgba(255,255,255,.18)';
          x.beginPath(); x.ellipse(-q * .1, -2, q * .16, r * TAU / n * .3, 0, 0, TAU); x.fill(); x.restore(); } } });
const righe = (a, b, n = 4) => tela(16, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let i = 0; i < n; i++) x.fillRect(
  0, i * h / n, w, h / n * .42); }, { rep: true });
// Il mare oltre la balaustra: onde piccole e luccichii.
const mare = () => tela(512, 512, (x, w) => { x.fillStyle = '#2189c4'; x.fillRect(0, 0, w, w); for (let i = 0; i < 520; i++) { const X = caso() * w, Y = caso(
  ) * w, l = 10 + caso() * 46; x.strokeStyle = i % 4 ? 'rgba(20,92,150,.26)' : i % 8 ? 'rgba(168,226,244,.5)' : 'rgba(255,255,255,.8)'; x.lineWidth = i % 8 ?
    2.4 : 2; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + l / 2, Y - 4, X + l, Y); x.stroke(); } }, { rep: true });
// L'intonaco del muro di casa: calce bianca, un po' mossa.
const intonaco = () => tela(256, 256, (x, w) => { x.fillStyle = '#f6f0e4'; x.fillRect(0, 0, w, w); for (let i = 0; i < 300; i++) { x.fillStyle = i % 2 ?
  'rgba(255,255,255,.22)' : 'rgba(206,190,160,.05)'; x.beginPath(); x.ellipse(caso() * w, caso() * w, 4 + caso() * 14, 2 + caso() * 5, caso() * 3, 0, TAU);
    x.fill(); } }, { rep: true });
// Il velo dipinto: traguardo, bordi di spago, strisciate, legno bagnato, terra, ombre morbide sotto le cose.
const VELO = { x0: 1, z0: 0, x1: 95, z1: 55 };
const velo = () => { const k = 21, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = x.lineCap = 'round';
 // i bordi: uno spago chiaro cucito nel legno; nel vicolo più sottile
 for (const s of [1, -1]) { let cammino = 0, da = null; x.lineWidth = .12; for (let i = 0; i <= N; i++) { const p = P[i % N], q = lato(p, s * p.w), d = da ?
   Math.hypot(q.x - da.x, q.z - da.z) : 0; cammino += d; if (da && cammino % .92 < .54) { x.strokeStyle = 'rgba(255,246,222,.92)'; x.beginPath(); x.moveTo(
     da.x, da.z); x.lineTo(q.x, q.z); x.stroke(); } da = q; } }
 for (const s of [1, -1]) { let cammino = 0, da = null; x.lineWidth = .085; TAGLIO.forEach(p => { const q = { x: p.x - Math.sin(p.a) * MEZZO * s, z: p.z +
   Math.cos(p.a) * MEZZO * s }, d = da ? Math.hypot(q.x - da.x, q.z - da.z) : 0; cammino += d; if (da && cammino % .92 < .5 && fuori(q.x, q.z) > .2) {
     x.strokeStyle = 'rgba(255,246,222,.72)'; x.beginPath(); x.moveTo(da.x, da.z); x.lineTo(q.x, q.z); x.stroke(); } da = q; }); }
 { const p = aP(0), c = Math.cos(p.a), s = Math.sin(p.a), n = 12, q = LARGA * 2 / n; for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) { x.fillStyle = (
   i + j) % 2 ? '#1d2433' : '#fffaf0'; x.beginPath(); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const U = (i + u - 1) * q, V = (j + v) * q -
     LARGA; x.lineTo(p.x + U * c - V * s, p.z + U * s + V * c); } x.closePath(); x.fill(); } }
 for (let j = 0; j < 40; j++) { const i0 = Math.floor(caso() * N), v = (caso() - .5) * 2.6, n = 24 + caso() * 60 | 0, curva = Math.abs(P[i0].k); if (curva <
   .035 && caso() < .75) continue; for (const d of [-.28, .28]) { x.strokeStyle = `rgba(48,34,26,${.07 + caso() * .08})`; x.lineWidth = .13; x.beginPath();
     for (let i = 0; i < n; i++) { const p = P[(i0 + i) % N], q = lato(p, v + d + Math.sin(i / n * 3) * .3); i ? x.lineTo(q.x, q.z) : x.moveTo(q.x, q.z);
       } x.stroke(); } }
 const ombra = (o, a, b, g = 0, f = .4, c = '40,24,14') => { const G = x.createRadialGradient(0, 0, .45, 0, 0, 1); G.addColorStop(0, `rgba(${c},${f})`);
   G.addColorStop(1, `rgba(${c},0)`); x.save(); x.translate(o.x, o.z); x.rotate(g); x.scale(a, b); x.fillStyle = G; x.fillRect(-1, -1, 2, 2); x.restore(); };
 // il legno bagnato sotto l'annaffiatoio, la terra intorno al vaso, il vuoto sotto la doga
 for (const e of [1.22, 1.08]) ombra({ x: POZZA.x + .15, z: POZZA.z }, POZZA.rx * e, POZZA.rz * e, POZZA.a, .3, '58,36,20'); ombra(TERRA, TERRA.rx * 1.35,
   TERRA.rz * 1.35, TERRA.a, .5, '66,40,26'); for (let i = 0; i < 150; i++) { const g = caso() * TAU, r = .75 + caso() * .75, c = Math.cos(TERRA.a), s =
     Math.sin(TERRA.a), U = Math.cos(g) * TERRA.rx * r, V = Math.sin(g) * TERRA.rz * r; tondo(x, TERRA.x + U * c - V * s, TERRA.z + U * s + V * c, .03 + caso(
       ) * .07, `rgba(66,40,26,${.3 + caso() * .5})`); }
 { const o = DOGA, G = x.createLinearGradient(o.x0, 0, o.x1, 0); G.addColorStop(0, 'rgba(34,20,12,0)'); G.addColorStop(.3, 'rgba(34,20,12,.7)');
   G.addColorStop(1, 'rgba(26,15,9,.92)'); x.fillStyle = G; x.fillRect(o.x0, o.z - o.w / 2 - .05, o.x1 - o.x0 + .05, o.w + .1); }
 for (const o of VASI) ombra(o, 1.7, 1.7, 0, .46); for (const o of FIORIERE) ombra(o, 3.5, 2.1, o.a, .46); for (const o of LANTERNE) ombra(o, 1.55, 1.55, o.a,
   .44); ombra(LIMONAIA, 4.4, 4.4, 0, .5); ombra(ANNAFFIATOIO, 1.6, 1.6, 0, .46); ombra(ROVESCIATO, 1.9, 1.5, ROVESCIATO.a, .5); ombra(SALVAGENTE, 3.6, 3.6,
     0, .36); ombra(SECCHIELLO, 1.7, 1.7); ombra(PALLONE, 1.7, 1.5, 0, .5); ombra(SOTTOVASO, 1.7, 1.7); ombra(STUOIA, 8.4, 8.4, 0, .34); for (
       const o of CUSCINI) ombra(o, 4, 4, 0, .3); ombra(SACCO, 3.6, 2.7, SACCO.a, .44); ombra(SDRAIO, 7, 4.4, SDRAIO.a, .34); ombra(PISTOLA, 1.3, .7,
         PISTOLA.a, .4); }, { srgb: false }); t.premultiplyAlpha = true; return t; };
// Il velo della luce: rosso = la strada, verde = il sole. Non dipinge: schiarisce quello che c'è sotto.
const LUCE = { x0: -14, z0: -10, x1: 108, z1: 70 };
const luce = () => { const k = 8, W = Math.round((LUCE.x1 - LUCE.x0) * k), H = Math.round((LUCE.z1 - LUCE.z0) * k), t = tela(W, H, x => { x.fillStyle =
  'rgb(0,176,0)'; x.fillRect(0, 0, W, H); x.setTransform(k, 0, 0, k, -LUCE.x0 * k, -LUCE.z0 * k); x.globalCompositeOperation = 'lighter'; x.lineJoin =
    x.lineCap = 'round';
 for (const [w, a] of [[1.09, .14], [1.05, .22], [1.01, .3], [.97, .22], [.93, .12]]) { x.fillStyle = `rgba(255,0,0,${a})`; x.beginPath(); for (const s of [w,
   -w]) { P.forEach((p, i) => { const q = lato(p, p.w * s); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); } x.fill('evenodd'); }
 for (const [w, a] of [[1.12, .14], [1, .22], [.86, .2]]) { x.strokeStyle = `rgba(255,0,0,${a})`; x.lineWidth = MEZZO * 2 * w; x.beginPath(); TAGLIO.forEach((
   q, i) => i ? x.lineTo(q.x, q.z) : x.moveTo(q.x, q.z)); x.stroke(); }
 // l'ombra leggera di un pergolato che entra da sinistra e in basso, a strisce, e la luce più calda verso il mare
 x.globalCompositeOperation = 'multiply'; const G = [.86, -.5]; for (let i = 0; i < 11; i++) for (const m of [0, .22, .44]) { const X = -12 + i * 2.6, Z =
   66 + (i % 2) * .5; x.fillStyle = 'rgba(255,196,255,.5)'; x.beginPath(); for (const [u, v] of [[m, 0], [1.4 - m, 0], [1.4 - m, 1], [m, 1]]) x.lineTo(X + u +
     v * G[0] * (27 - i), Z + v * G[1] * (27 - i)); x.closePath(); x.fill(); }
 for (let i = 0; i < 70; i++) { const g = i * 2.4, r = Math.sqrt(i) * 1.55, X = 93 + Math.cos(g) * r * .9, Z = 14 + Math.sin(g) * r * .62; x.save();
   x.translate(X, Z); x.rotate(g + .7); x.fillStyle = 'rgba(255,150,255,.55)'; x.beginPath(); x.ellipse(0, 0, 1.3, .62, 0, 0, TAU); x.fill(); x.restore();
     } }, { srgb: false }); return t; };
void lerp;
return { DOGHE, doghe, paglia, maiolica, stuoia, righe, mare, intonaco, VELO, velo, LUCE, luce };
})();

B.cordoli = (() => {
const { generatore } = A.base;
const { stendi } = A.bordo;
const { P, N, fuori, terreno, daTaglio, MEZZO, suTubo, ANNAFFIATOIO, ROVESCIATO, POZZA } = B.pista;
const { TINTE } = B.pezzi;
// Il bordo della strada: conchiglie per quattro quinti, il resto stelle marine. Dove si entra e si esce dal vicolo, dove passa il tubo e sotto il becco
// dell'annaffiatoio non c'è niente.
const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * p.w * s, z = p.z + p.nz * p.w * s; return { x, z, p, t: p.i / N, s, libero: fuori(x, z) > -
  .03 }; }));
const occupato = q => daTaglio(q.x, q.z).d < MEZZO + .75 || [[0, 0], [.5, 0], [-.5, 0], [0, .5], [0, -.5]].some(([a, b]) => suTubo(q.x + a, q.z + b) > 0) ||
  Math.hypot(q.x - ANNAFFIATOIO.x + .9, q.z - ANNAFFIATOIO.z + 3) < 1.1 || Math.hypot(q.x - ROVESCIATO.x, q.z - ROVESCIATO.z) < 1.7 || Math.abs(q.x -
    POZZA.x) < 1.6 && Math.abs(q.z - POZZA.z) < 1.5;
function posaCordoli() {
 const caso = generatore(53), pezzi = []; let c0 = -1; stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => { if (occupato(q)) return null; const u =
   caso(), v = caso(), altro = k % 5 === 2, L = altro ? TINTE.stella : TINTE.conchiglia; let c = Math.floor(v * L.length); if (!altro && c === c0) c = (c +
     1) % L.length; if (!altro) c0 = c;
  // la conchiglia apre il ventaglio verso fuori
  const verso = Math.atan2(q.p.nx * q.s, q.p.nz * q.s); return { tipo: altro ? 'stella' : 'conchiglia', porta: false, ry: altro ? u * 6.3 : verso + (u - .5) *
    .9, s: .94 + v * .14, c: L[c], k: 1 }; }, pezzi);
 for (const o of pezzi) { o.y = terreno(o.x, o.z); o.alza = 0; } return { pezzi };
}
return { RIGHE, posaCordoli };
})();

B.mosse = (() => {
const { Fab, col, mat, sfuma } = A.fab;
const { PX, smooth, lerp, clamp, mod, generatore } = A.base;
const { TAU, palla } = A.forme;
const { Macchia } = A.liquidi;
const { VENTO, CAPPELLO, LANTERNE, LANTERNA, GIRANDOLE, POZZA, ANNAFFIATOIO, SPARSI, LIMONE, TARTARUGA, tartaruga, terreno, suTubo, presso } = B.pista;
const K = B.pezzi;
const Arte = B.arte;
// Le cose che si muovono in terrazza: il cappello che vola via, le girandole, le foglie e i petali nel vento, la tartaruga, l'acqua che gocciola, i limoni, le
// farfalle, la pioggia di petali dell'ultimo giro. Qui solo aspetto: quando e dove lo decide la gara (`stato.js` legge, questo disegna).
const { ROSSO, GIALLO, BLU, BIANCO, CELESTE, FUCSIA, ROSA } = K;
const nuovo = (W, F, m, padre = W.S) => { const q = new T.Mesh(F.geo ? F.geo() : F, m); q.castShadow = q.receiveShadow = true; padre.add(q); return q; };
// Secondi da quando arriva la raffica: la falda trema, il cappello si alza, vola via girando e si infila sulla lanterna. Da `fine` il vicolo è libero.
const VOLO = { alza: .3, parte: .7, arriva: 2.7, fine: 1.15 };
function volo(t) {
 const A = CAPPELLO, B = LANTERNE[2], su = LANTERNA.h * .79; if (t == null) return { x: A.x, y: 0, z: A.z, giro: 0, piega: 0, trema: 0 }; if (t <
   VOLO.parte) { const k = smooth((t - VOLO.alza) / (VOLO.parte - VOLO.alza)); return { x: A.x, y: k * 1.15, z: A.z, giro: 0, piega: -.62 * k, trema: smooth(
     t / .3) }; }
 const s = clamp((t - VOLO.parte) / (VOLO.arriva - VOLO.parte), 0, 1), k = s * s * (3 - 2 * s) * .7 + s * .3, dopo = Math.max(0, t - VOLO.arriva); return {
   x: lerp(A.x, B.x, k), y: lerp(1.15, su, k) + 4.9 * 4 * s * (1 - s) * (1 - .25 * s), z: lerp(A.z, B.z, k), giro: s * TAU * 1.5, piega: lerp(-.62, .13,
     smooth(s * 1.05)) + .5 * Math.sin(s * 9) * (1 - s) + .2 * Math.exp(-dopo * 2.4) * Math.sin(dopo * 11), trema: 0 };
}
const FOGLIE = 190, PETALI = 130, GOCCE = 26;
function prepara(W) {
 const luc = W.mat.lucido, opa = W.mat.opaco, due = W.dueFacce = new T.MeshStandardMaterial({ vertexColors: true, roughness: .7, envMapIntensity: .5,
   side: T.DoubleSide }), caso = generatore(71);
 // --- il cappello di paglia, con il nastro rosso
 { const g = W.cappello = new T.Group(); W.S.add(g); g.rotation.order = 'YXZ'; const c = nuovo(W, K.cappello(), new T.MeshStandardMaterial({ map: Arte.paglia(
   ), color: '#fff3d2', roughness: .85, envMapIntensity: .45, side: T.DoubleSide }), g); void c; const F = new Fab; K.nastro(F); nuovo(W, F, due, g); }
 // --- le girandole: quattro pale di carta piegate, su uno spillo
 W.girandole = GIRANDOLE.map(o => { const g = new T.Group(), F = new Fab, C = [[ROSSO, BIANCO], [CELESTE, GIALLO], [FUCSIA, BIANCO]][o.c], r = 1.02;
   g.position.set(o.x, o.h, o.z + .16); g.rotation.set(-.5, .3 * Math.sin(o.x), 0); W.S.add(g); const w = new T.Group(); g.add(w); for (let i = 0; i < 4;
     i++) { const m = mat(0, 0, 0, 0, 0, i * Math.PI / 2), P = [[0, 0, .02], [r, 0, .03], [r * .96, r * .5, .16], [r * .42, r * .6, .34], [.05, .05,
       .36]].map(p => F.v3(m, p)), c = C[0], d = C[1]; F.tri(P[0], P[1], P[2], K.scala(c, .82), c, c); F.tri(P[0], P[2], P[3], K.scala(d, .86), d, d); F.tri(
         P[0], P[3], P[4], K.scala(d, .8), d, d); } F.da(mat(0, 0, .4), palla(.13, .13, .08, 9, 6), GIALLO); const q = nuovo(W, F, due, w); q.receiveShadow =
           false; return { w, o, a: caso() * 6, v: 0 }; });
 // --- la tartaruga
 { const g = W.tarta = new T.Group(), h = TARTARUGA.h; W.S.add(g); g.rotation.order = 'YXZ'; const F = new Fab; K.guscio(F); K.codina(F); W.guscio = nuovo(W,
   F, luc, g); const te = new Fab; K.testa(te); W.testa = nuovo(W, te, opa, g); W.testa.position.set(TARTARUGA.l * .4, 0, 0); W.zampe = [[1, 1], [1, -1], [0,
     1], [0, -1]].map(([a, s], i) => { const f = new Fab; K.zampa(f, s, a); const q = nuovo(W, f, opa, g); q.position.set(a ? TARTARUGA.l *
       .33 : -TARTARUGA.l * .32, h * .25, s * TARTARUGA.w * .42); q.fase = i === 0 || i === 3 ? 0 : Math.PI; return q; }); }
 // --- i limoni caduti
 W.limoni = SPARSI.map(o => { const F = new Fab; K.limone(F, null); const q = nuovo(W, F, luc); q.o = o; return q; });
 // --- l'acqua dell'annaffiatoio: la pozza, i cerchi, le gocce dalla rosa
 const acqua = new T.MeshPhysicalMaterial({ color: '#74c6ec', transparent: true, opacity: .4, roughness: .16, clearcoat: .7, clearcoatRoughness: .05,
   envMapIntensity: .45, depthWrite: false }); W.pozza = new Macchia(W.S, acqua, { onde: .13, spesso: .035, alza: .02, quota: terreno, giri: 9 });
     W.pozza.stendi({ ...POZZA, i: 1 }, POZZA.rx, POZZA.rz);
 { const m = new T.InstancedMesh(palla(.045, .11, .045, 6, 5), new T.MeshStandardMaterial({ color: '#e4f8ff', roughness: .05, envMapIntensity: 1.6,
   transparent: true, opacity: .85 }), GOCCE); m.frustumCulled = false; W.S.add(m); W.gocce = m; } W.cerchi = Array.from({ length: 5 }, () => { const q =
     new T.Mesh(new T.RingGeometry(.86, 1, 30).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0,
       depthWrite: false })); q.renderOrder = 6; W.S.add(q); return q; });
 // --- foglie e petali portati dal vento, i petali dell'ultimo giro, le strisce della raffica
 const petalo = new T.BufferGeometry(); { const p = [[0, 0, -1], [.62, .16, -.1], [0, 0, 1], [-.62, .16, -.1]], v = [0, 1, 2, 0, 2, 3].flatMap(i => p[i]);
   petalo.setAttribute('position', new T.Float32BufferAttribute(v, 3)); petalo.setAttribute('color', new T.Float32BufferAttribute(new Array(18).fill(1), 3));
     petalo.computeVertexNormals(); }
 const tanti = (n, C) => { const m = new T.InstancedMesh(petalo, due, n), c = new T.Color(); for (let i = 0; i < n; i++) m.setColorAt(i, c.set(C[
   i % C.length])); m.frustumCulled = false; m.castShadow = true; W.S.add(m); return m; };
 W.foglie = { m: tanti(FOGLIE, ['#e0408f', '#6cae4a', '#f7a8c4', '#c7d76a', '#e0408f', '#e8a63c']), L: Array.from({ length: FOGLIE }, (_, i) => ({ x: caso() *
   104 - 6, z: caso() * 58 - 2, s: .13 + caso() * .1, f: caso() * 9, v: .6 + caso() * .9, i })) };
 W.petali = { m: tanti(PETALI, ['#e0408f', '#f06aa8', '#f7a8c4', '#d62f7f']), L: Array.from({ length: PETALI }, () => ({ x: lerp(18, 74, caso()), z: 1.5 +
   caso() * 14, da: caso() * 4.5, f: caso() * 9, s: .14 + caso() * .08 })) };
 { const t = sfuma('tondo'), g = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); W.strisce = Array.from({ length: 54 }, (_, i) => { const q = new T.Mesh(g,
   new T.MeshBasicMaterial({ map: t, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); q.renderOrder = 46; q.rotation.y = -VENTO.a;
     W.S.add(q); return { q, f: caso(), x: caso() * 96, z: caso() * 58, l: 4 + caso() * 6 }; }); }
 // --- le farfalle
 W.farfalle = [['#ffb52e', 25, 5.5], ['#6fb7ee', 40, 14], ['#fff6e0', 70, 36], ['#f58fb2', 45, 44]].map(([c, x, z], i) => { const g = new T.Group(), k = col(
   c), ali = [-1, 1].map(s => { const F = new Fab, P = [[0, 0, -.05], [.42 * s, 0, -.42], [.5 * s, 0, -.1], [.3 * s, 0, .06], [.38 * s, 0, .36], [.05 * s, 0,
     .24]]; for (let j = 1; j < 5; j++) F.tri(P[0], P[j], P[j + 1], K.scala(k, .7), k, K.scala(k, .9)); return nuovo(W, F, due, g); }); const F = new Fab;
       F.da(null, palla(.035, .035, .22, 6, 5), K.NERO); nuovo(W, F, due, g); g.scale.setScalar(1.15); W.S.add(g); return { g, ali, x, z, i }; });
 void ROSA; void BLU; nuova(W);
}
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3();
function nuova(W) { W.gira = 0; W.ritira = 0; W.ombre ??= {}; for (const q of W.farfalle ?? []) q.t = 0; }
function muovi(W, g, dt, t) {
 // quanto soffia lo dice la gara; le girandole partono un attimo prima
 const fv = clamp(g.soffia ?? 0, 0, 1), gira = Math.max(fv, g.avvisa ?? 0);
 { const v = volo(g.apre), c = W.cappello, w = v.trema * .06; c.position.set(v.x, v.y + .02, v.z); c.rotation.set(0, 0, 0); c.quaternion.setFromAxisAngle(
   V.set(-VENTO.z, 0, VENTO.x), v.piega + w * Math.sin(t * 38)).multiply(Q.setFromAxisAngle(S.set(0, 1, 0), v.giro + CAPPELLO.a)); }
 for (const q of W.girandole) { q.v += ((1.6 + 17 * gira) * q.o.k - q.v) * Math.min(1, dt * 3.4); q.a += q.v * dt; q.w.rotation.z = -q.a; }
 // la tartaruga: cammina piano; se la toccano si chiude nel guscio
 { const o = tartaruga(g.passi ?? g.t ?? 0), G = W.tarta, chiusa = g.chiusa ? 1 : 0; W.ritira += (chiusa - W.ritira) * Math.min(1, dt * 9); const r =
   W.ritira, p = t * 5.2, m = o.cammina && r < .3 && !g.chiusa ? 1 : 0; G.position.set(o.x, terreno(o.x, o.z) + (m ? .03 * Math.abs(Math.sin(p)) : 0) - .14 *
     r, o.z); G.rotation.set(m * .035 * Math.sin(p), -o.a, 0); W.testa.position.x = TARTARUGA.l * (.4 - .34 * r); W.testa.position.y = m * .03 * Math.sin(p *
       2) - .1 * r; W.testa.rotation.y = m ? 0 : .3 * Math.sin(t * .9); for (const z of W.zampe) { z.rotation.y = m * .42 * Math.sin(p + z.fase);
         z.position.y = TARTARUGA.h * .25 + m * .06 * Math.max(0, Math.cos(p + z.fase)); z.scale.setScalar(1 - .75 * r); } }
 W.limoni.forEach((q, i) => { const s = g.sparsi?.[i] ?? { ...q.o, giro: 0 }; q.position.set(s.x, terreno(s.x, s.z) + suTubo(s.x, s.z) + LIMONE.r, s.z);
   q.quaternion.setFromAxisAngle(V.set(Math.cos(s.a), 0, Math.sin(s.a)), s.giro ?? 0).multiply(Q.setFromAxisAngle(S.set(0, 1, 0), -s.a)); });
 // le gocce cadono dalla rosa dell'annaffiatoio, un po' portate dal vento; dove toccano, i cerchi
 { const d = K.ROSA_ACQUA.d + .5, o = presso(ANNAFFIATOIO, d, 0, ANNAFFIATOIO.a), y0 = K.ROSA_ACQUA.y + .1; for (let i = 0; i < GOCCE; i++) { const f = mod(
   t * 1.9 + i / GOCCE * 3 + (i % 5) * .13, 1), a = i * 2.4, r = .12 + (i % 4) * .08, k = f * .42; M.compose(V.set(o.x + Math.cos(a) * r * (1 + f) + VENTO.x *
     k * fv * 1.4 + Math.cos(ANNAFFIATOIO.a) * k * .8, y0 - f * f * y0, o.z + Math.sin(a) * r * (1 + f) + VENTO.z * k * fv * 1.4 + Math.sin(ANNAFFIATOIO.a) *
       k * .8), Q.identity(), S.setScalar(i % 3 === 0 || fv > .3 ? 1 : .6)); W.gocce.setMatrixAt(i, M); } W.gocce.instanceMatrix.needsUpdate = true;
         W.cerchi.forEach((q, i) => { const f = mod(t * .7 + i / 5, 1), a = i * 2.4; q.position.set(o.x + Math.cos(a) * .3 - .15, terreno(o.x, o.z) + .065,
           o.z + Math.sin(a) * .25 - .4); q.scale.setScalar(.12 + f * .95); q.material.opacity = .5 * (1 - f) ** 1.4; }); }
 // il vento: qualche foglia passeggia sempre; con la raffica corrono tutte e si vedono le strisce
 { const { m, L } = W.foglie; W.gira = (W.gira ?? 0) + dt * (.5 + 2 * gira + 11 * fv); for (const q of L) { const s = W.gira * q.v, x = mod(q.x + VENTO.x *
   s + 6, 106) - 6, z = mod(q.z + VENTO.z * s + 3, 60) - 3, alto = (.06 + fv * (.7 + .6 * Math.sin(t * 5 + q.f))) * (q.i % 3 ? 1 : 1.7), ferma = q.i % 4 !==
     0 && gira < .06; M.compose(V.set(x, terreno(x, z) + (ferma ? .05 : alto), z), Q.setFromEuler(E.set(ferma ? .1 : t * 5 * q.v + q.f, q.f + s * .3, ferma ?
       0 : t * 3.4 + q.f)), S.setScalar(q.s)); m.setMatrixAt(q.i, M); } m.instanceMatrix.needsUpdate = true; }
 for (const q of W.strisce) { const f = mod(t * .85 + q.f, 1), d = (f - .5) * 16, x = q.x + VENTO.x * d, z = q.z + VENTO.z * d; q.q.position.set(x, 1.7, z);
   q.q.scale.set(q.l * (.8 + f), 1, .42); q.q.material.opacity = .62 * fv * Math.sin(Math.PI * f) ** 1.5; q.q.visible = fv > .02; }
 // le farfalle svolazzano attorno ai loro fiori, e con la raffica si abbassano
 for (const q of W.farfalle) { const a = t * .5 + q.i * 2, x = q.x + Math.cos(a) * 2.4 + Math.sin(a * 2.3) * 1.1, z = q.z + Math.sin(a * 1.3) * 1.8, b = .25 +
   .95 * Math.abs(Math.sin(t * 11 + q.i)); q.g.position.set(x, 3.4 + .7 * Math.sin(a * 1.9) - 1.6 * fv, z); q.g.rotation.y = -a * 1.1; q.ali[0].rotation.z =
     -b; q.ali[1].rotation.z = b; }
 // all'ultimo giro la buganvillea perde i petali: scendono dondolando sul rettilineo e restano per terra
 { const { m, L } = W.petali; m.visible = g.ribalta != null; if (m.visible) { L.forEach((q, i) => { const s = g.ribalta - q.da, T0 = 3.6, k = clamp(s / T0, 0,
   1), o = Math.sin(k * 11 + q.f) * (1 - k), x = q.x + VENTO.x * k * 7 + o * .8, z = q.z + 3 + VENTO.z * k * 4 + o * .5; M.compose(V.set(x, s < 0 ? -9 : lerp(
     12, .05, k), z), Q.setFromEuler(E.set(o * 1.4 + (k < 1 ? k * 9 : .1), q.f + k * 3, o)), S.setScalar(q.s)); m.setMatrixAt(i, M); });
       m.instanceMatrix.needsUpdate = true; } }
}
void PX; void ROSSO;
return { VOLO, volo, prepara, nuova, muovi };
})();

B.mondo = (() => {
const { Fab, col, mat, semina, caso } = A.fab;
const { TAU, tubo, mattone, palla } = A.forme;
const { cordoli } = A.cordoli;
const { lerp } = A.base;
const { spezza, zonaDi, saltabili } = A.celle;
const { telo } = A.morbido;
const { metri: u, VASI, VASO, FIORIERE, LANTERNE, LIMONAIA, ANNAFFIATOIO, DOGA, ROVESCIATO, TERRA, TROWEL, SALVAGENTE, SECCHIELLO, PALETTINA, PALLONE,
  ASCIUGAMANO, ANGURIA, STUOIA, TAVOLINO, CUSCINI, SACCO, SDRAIO, SOTTOVASO, INSALATA, PISTOLA, RUBINETTO, GIRANDOLE, terreno } = B.pista;
const Arte = B.arte;
const { posaCordoli } = B.cordoli;
const { prepara } = B.mosse;
const K = B.pezzi;
const { vasoCon, fiorieraCon, limonaia, buganvillea, fiore, foglia } = B.piante;
// Tutto ciò che sta fermo in terrazza: le doghe, le piante, l'annaffiatoio sulla curva, il tubo, il vaso rovesciato, l'angolo con la limonata, il telo da mare, e
// attorno la balaustra bianca con la buganvillea, il muro di casa con le persiane blu e il mare. Tutto è in scala: `u(...)` riceve metri veri.
const { su, scala, CALCE, BIANCO, CREMA, BLU, CELESTE, TERRACOTTA, COTTO, GIALLO, ROSSO, LEGNO, CHIARO, NERO, FUCSIA, FOGLIA, TENERA } = K;
// Il fondo: la tela si ripete ogni `passo` unità, poi la strada e il sole schiariscono lo stesso colore, e sopra vanno il traguardo, i bordi e le ombre.
function piano(W, m, { trama, passo }) {
 const V = Arte.VELO, L = Arte.LUCE, r = k => new T.Vector4(k.x0, k.z0, 1 / (k.x1 - k.x0), 1 / (k.z1 - k.z0)), un = { velo: { value: Arte.velo() }, luce: {
   value: Arte.luce() }, vk: { value: r(V) }, lk: { value: r(L) }, trama: { value: trama }, tk: { value: new T.Vector2(1 / passo[0], -1 / passo[1]) } }; void W;
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader = 'varying vec3 vP;uniform sampler2D velo,luce,trama;uniform vec4 vk,lk;uniform vec2 tk;\n' + s.fragmentShader.replace(
    '#include <color_fragment>', `#include <color_fragment>
  {diffuseColor.rgb*=texture2D(trama,vP.xz*tk).rgb;vec2 q=(vP.xz-lk.xy)*lk.zw;vec4 l=texture2D(luce,vec2(q.x,1.-q.y));
  diffuseColor.rgb*=(1.+l.r*.52)*(.72+l.g*.46)*mix(vec3(.94,.97,1.06),vec3(1.04,1.,.93),l.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(1.1,1.,.86),l.r*.16);
  q=(vP.xz-vk.xy)*vk.zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}}`); }; return m; }
function costruisci(W) {
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, metti: W.metti }; W.mat.lucido.roughness = .24; semina(61);
 pavimento(c); strada(c); verde(c); spiaggia(c); salotto(c); lontano(c); prepara(W);
 const sponde = posaCordoli().pezzi, forme = {}; for (const o of sponde) { const f = K.FORME[o.tipo]; o.tipo += zonaDi(o); forme[o.tipo] ??= f; }
 cordoli(W, sponde, forme, new T.MeshStandardMaterial({ vertexColors: true, roughness: .38, envMapIntensity: .85 }), '#ffe9c4'); saltabili(sponde); spezza(W);
}
const sul = (o, a = o.a || 0) => mat(o.x, terreno(o.x, o.z), o.z, a);
function pavimento({ W, metti }) { metti(new T.PlaneGeometry(104, 98).rotateX(-Math.PI / 2).translate(46, 0, 47.4), piano(W, new T.MeshStandardMaterial({
  roughness: .62, envMapIntensity: .42 }), { trama: Arte.doghe(), passo: Arte.DOGHE }), { ombra: false }).receiveShadow = true; }
function strada({ FO, FL }) {
 K.doga(FO, mat(DOGA.x0, 0, DOGA.z)); K.annaffiatoio(FL, sul(ANNAFFIATOIO, -ANNAFFIATOIO.a)); K.gommaTubo(FL); K.pistola(FL, sul(PISTOLA, -PISTOLA.a));
   K.rubinetto(FL, mat(RUBINETTO.x + .7, 0, RUBINETTO.z, Math.PI));
 { const m = sul(ROVESCIATO, -ROVESCIATO.a); K.coricato(FO, m, ROVESCIATO); K.terra(FO, sul(TERRA, -TERRA.a)); const n = su(m, 1.2, .24, .06, .4, 0, 0, .72);
   K.tonda(FO, n, .5, K.TERRICCIO, 12); for (let i = 0; i < 8; i++) foglia(FO, su(n, .2, .16, 0, i * .8 + .4, -.1), 1.05, .72, i % 2 ? FOGLIA : TENERA, .2); [
     [.75, .3, .1], [.5, .42, .75], [.2, .5, -.55], [1.15, .22, .62]].forEach(([x, y, z], i) => fiore(FO, su(n, x, y, z, i, .3, -.3), .42, [ROSSO, FUCSIA][
       i % 2], GIALLO)); K.paletta(FL, FO, sul(TROWEL, -TROWEL.a)); }
}
function verde({ FO, FL }) {
 VASI.forEach((o, i) => vasoCon(FO, sul(o, i * 1.9), o.t)); for (const o of FIORIERE) fiorieraCon(FO, sul(o, -o.a), o.f); limonaia(FO, FL, sul(LIMONAIA));
   for (const o of LANTERNE) K.lanterna(FO, FL, sul(o, -o.a));
 K.sottovaso(FO, FL, sul(SOTTOVASO), SOTTOVASO.r); K.insalata(FO, sul(INSALATA)); for (const o of GIRANDOLE) FO.cil(mat(o.x, VASO.h * .8, o.z), .07, .06,
   o.h - VASO.h * .8, 7, BIANCO, { ao: .8 });
}
function spiaggia({ FO, FL }) {
 K.salvagente(FL, sul(SALVAGENTE)); K.secchiello(FL, FO, sul(SECCHIELLO, -SECCHIELLO.a)); K.palettina(FL, sul(PALETTINA, -PALETTINA.a)); K.pallone(FL, sul(
   PALLONE)); { const o = ASCIUGAMANO, m = sul(o, -o.a); K.asciugamano(FO, m); K.occhiali(FL, su(m, -2.9, .1, .9, .5)); K.libro(FO, su(m, 1.6, .1, -.5,
     -.35)); } K.anguria(FO, FL, sul(ANGURIA, .3));
 { let i = 0; for (const [x, z, a] of [[42.6, 37.6, .5], [38.6, 33.6, 2.4], [43.0, 34.4, 1.2]]) K.conchiglia(FO, mat(x, 0, z, a), .4, col(['#f8b9ab',
   '#fff4e2', '#ffd9a8'][i++])); K.stella(FO, mat(35.0, 0, 41.2, .4), .62, col('#f2703a')); }
}
function salotto({ W, FO, FL, metti }) {
 const g = new T.CircleGeometry(STUOIA.r, 72).rotateX(-Math.PI / 2).translate(STUOIA.x, .09, STUOIA.z); metti(g, new T.MeshStandardMaterial({
   map: Arte.stuoia(), roughness: .95, envMapIntensity: .3 }), { ombra: false }).receiveShadow = true; FO.cil(mat(STUOIA.x, 0, STUOIA.z), STUOIA.r, STUOIA.r,
     .085, 72, col('#b88a4c'), { ao: .9, tappo: false });
 const m = sul(TAVOLINO), y = TAVOLINO.h, V = new Fab; K.tavolino(FO, m); metti(new T.CircleGeometry(TAVOLINO.r * .92, 48).rotateX(-Math.PI / 2).translate(
   TAVOLINO.x, terreno(TAVOLINO.x, TAVOLINO.z) + y + .015, TAVOLINO.z), new T.MeshStandardMaterial({ map: Arte.maiolica(), roughness: .22,
     envMapIntensity: .9 }), { ombra: false }).receiveShadow = true;
 K.brocca(FL, su(m, -.55, y, -.7, .5), V); K.bicchiere(FL, su(m, 1.35, y, .3, .4), V, ROSSO); K.bicchiere(FL, su(m, .1, y, 1.45, 2.2), V, BLU); K.limone(FL,
   su(m, -1.75, y + .33, .75, .6), 1); K.fetta(FL, su(m, -1.2, y, 1.35, .3), .34);
 metti(V.geo(), new T.MeshPhysicalMaterial({ color: '#eefaff', transparent: true, opacity: .3, roughness: .04, clearcoat: 1, clearcoatRoughness: .02,
   envMapIntensity: 1.6, depthWrite: false }), { ombra: false });
 CUSCINI.forEach((o, i) => K.cuscino(FO, sul(o, -o.a), i ? CELESTE : BLU, BIANCO)); K.sacco(FO, sul(SACCO, -SACCO.a)); K.sdraio(FO, sul(SDRAIO, -SDRAIO.a));
   void W;
}
// La balaustra: zoccolo, colonnine e corrimano, con un pilastrino ogni tanto. Da (x0, z0) a (x1, z1).
const COLONNINA = [[.34, 0], [.34, .22], [.2, .34], [.17, .7], [.4, 1.7], [.44, 2.2], [.3, 3.1], [.17, 4.1], [.3, 4.42], [.34, 4.75]];
function balaustra(F, x0, z0, x1, z1, pilastri) {
 const l = Math.hypot(x1 - x0, z1 - z0), m = mat(x0, 0, z0, -Math.atan2(z1 - z0, x1 - x0)); F.da(su(m, l / 2, 0, 0), mattone(l, 1.5, .85, .1, .06, 1), CALCE,
   { ao: .82 }); F.da(su(m, l / 2, 5.55, 0), mattone(l, 1.6, .75, .12, .08, 1), CALCE, { ao: .86, su: 1.05 }); const n = Math.round(l / 1.5);
 for (let i = 0; i < n; i++) { const d = (i + .5) / n * l; if (pilastri.some(p => Math.abs(p - d) < 1.7)) continue; F.tornio(su(m, d, .82, 0), COLONNINA, 9,
   CALCE, { ao: .78, su: 1.04 }); } for (const p of pilastri) { F.da(su(m, p, 0, 0), mattone(2.4, 2.1, 6.9, .1, .07, 1), CALCE, { ao: .8, su: 1.05 }); F.da(
     su(m, p, 6.9, 0), mattone(2.9, 2.6, .5, .12, .08, 1), TERRACOTTA, { ao: .9, su: 1.1 }); }
}
function lontano({ W, metti }) {
 const F = new Fab, L = new Fab, M = new Fab, Z = -1.35, X = 98; balaustra(F, -5, Z, X, Z, [1.4, 21, 41.5, 62, 82.5, 102]); balaustra(F, X, Z + 1, X, 70, [
   19.6, 40, 60]);
 // i vasi e le palle sui pilastrini, la buganvillea che scavalca il corrimano
 for (const x of [36.5, 77.5]) L.da(mat(x, 8.4, Z), palla(1.15, 1.1, 1.15, 18, 12), scala(CALCE, .98), { ao: .8 }); vasoCon(F, mat(57, 7.4, Z), 'g'); vasoCon(
   F, mat(16, 7.4, Z), 'l'); vasoCon(F, mat(97, 7.4, Z), 'm');
 const B = []; for (let i = 0; i < 13; i++) B.push([-3.6 + i * 1.42, 6.6 + Math.sin(i * 1.7) * .9 + (i < 4 ? 3.4 - i * .7 : 0), .35 + Math.cos(i * 2.1) * .3,
   1.5 + (i * 7 % 4) * .16]); for (const [x, y] of [[-3.4, 4], [-2.2, 2.2], [2.1, 4.4], [6.4, 4.2], [9.9, 4.6], [13, 4.9]]) B.push([x, y, .75, 1.15]);
     buganvillea(F, mat(0, 0, Z + .3), B, 760); const B2 = []; for (let i = 0; i < 9; i++) B2.push([64 + i * 1.35, 6.9 + Math.sin(i * 1.4) * .6, .3, 1.25 + (
       i * 5 % 3) * .16]); for (const [x, y] of [[65.4, 4.9], [68.6, 4.6], [72.4, 5]]) B2.push([x, y, .7, 1]); buganvillea(F, mat(0, 0, Z + .3), B2, 420);
 // il muro di casa: calce bianca, la porta e le persiane blu, tre piatti dipinti, il gradino di marmo
 { const x = -6, t = Arte.intonaco(); t.repeat.set(9, 3.6); metti(new T.PlaneGeometry(100, 40).rotateY(Math.PI / 2).translate(x, 20, 47),
   new T.MeshStandardMaterial({ map: t, roughness: .95, envMapIntensity: .8, emissive: '#fff1d8', emissiveIntensity: .2, emissiveMap: t }), { ombra: false });
     M.box(mat(x + .15, 0, 47), .3, 2.6, 100, col('#5d93c4'), { ao: .85 });
  const persiana = (z, l, y, h) => { M.da(mat(x + .35, y, z), mattone(.4, l, h, .06, .04, 1), col('#2c72b8'), { ao: .85 }); const n = Math.round(h / .95);
    for (let i = 1; i < n; i++) M.box(mat(x + .66, y + i * h / n - .2, z, 0, 0, -.5), .3, .1, l * .78, col('#4f97d6'), { ao: .8 }); }; const porta = (z, l, y,
      h) => { M.box(mat(x + .1, y, z), .2, h, l, NERO); M.box(mat(x + .22, y, z), .2, h - .5, l - 1, col('#9fd0ea'), { ao: .7 }); for (const s of [-1, 0,
        1]) M.box(mat(x + .34, y, z + s * (l / 2 - .25)), .3, h, s ? .5 : .4, BIANCO); M.box(mat(x + .34, y + h - .3, z), .36, .6, l + .3, BIANCO); for (
          const s of [-1, 1]) persiana(z + s * (l / 2 + l * .26), l * .5, y, h); };
  porta(24, 10.5, 1, 23); porta(47, 9, 10, 14); M.da(mat(x + 1.9, 0, 24), mattone(3.6, 14, .95, .15, .08, 2), col('#efe6d6'), { ao: .8, su: 1.05 }); const g =
    Arte.maiolica(), q = new T.MeshStandardMaterial({ map: g, roughness: .25, envMapIntensity: .8 }); for (const [z, y, r] of [[37.4, 14, 1.9], [36.6, 18.4,
      1.4], [39.6, 18.8, 1.2]]) metti(new T.CircleGeometry(r, 30).rotateY(Math.PI / 2).translate(x + .12, y, z), q, { ombra: false });
  metti(new T.PlaneGeometry(60, 100).rotateX(-Math.PI / 2).translate(x - 30, 40, 47), new T.MeshStandardMaterial({ color: '#c9693c', roughness: .9 }), {
    ombra: false }); }
 // il mare, molto più in basso, con tre vele; e la costa in fondo
 { const t = Arte.mare(); t.repeat.set(26, 22); metti(new T.PlaneGeometry(1100, 760).rotateX(-Math.PI / 2).translate(60, -46, -240), new T.MeshBasicMaterial({
   map: t }), { ombra: false, riceve: false }); const V = new Fab; for (const [x, z, k, a] of [[18, -92, 1, .2], [71, -118, 1.25, -.3], [128, -64, .9, .5]]) {
     const m = mat(x, -45.8, z, a, 0, 0, k); V.da(m, palla(3.2, .8, 1.1, 14, 6), BIANCO, { ao: .8 }); V.cil(su(m, .3, .4, 0), .09, .07, 8.4, 6, LEGNO); for (
       const [s, l, h, c] of [[1, 2.9, 7.4, BIANCO], [-1, 2.5, 5.8, CREMA]]) { const A = [s > 0 ? .1 : .6, 1, 0], Q = [s > 0 ? -l : l + .6, 1.2, .5], R = [s >
         0 ? .2 : .5, 1 + h, 0], P = [A, Q, R].map(p => V.v3(m, p)); V.tri(P[0], P[1], P[2], c); V.tri(P[0], P[2], P[1], c); } } metti(V.geo(), W.mat.opaco, {
           ombra: false }); }
 // il pilastrino con il rubinetto
 F.da(mat(RUBINETTO.x + 1.6, 0, RUBINETTO.z), mattone(1.9, 2.3, 6.4, .12, .08, 2), CALCE, { ao: .78, su: 1.05 }); F.da(mat(RUBINETTO.x + 1.6, 6.4,
   RUBINETTO.z), mattone(2.3, 2.7, .4, .12, .08, 2), COTTO, { ao: .9 });
 for (const [f, q] of [[F, W.mat.opaco], [L, W.mat.lucido], [M, W.mat.opaco]]) { const o = new T.Mesh(f.geo(), q); o.receiveShadow = true; o.castShadow =
   f !== M; W.S.add(o); }
}
void u; void TAU; void tubo; void lerp; void telo; void caso; void CHIARO;
return { costruisci };
})();

B.scena = (() => {
const { sfuma } = A.fab;
const { smooth, clamp } = A.base;
const { costruisci } = B.mondo;
const { muovi, nuova } = B.mosse;
const { terreno } = B.pista;
// Come si vede Terrazza Veloce: tardo pomeriggio d'estate, sole caldo e basso, legno, calce bianca, cotto, blu del mare e fucsia.
// Il salto dalla doga: un giro all'indietro intorno alla pancia dell'auto, e la sua ombra che resta per terra.
function capriole(W, g, app) {
 for (const c of g.cars || []) {
  const q = app?.corpi?.[c.id], o = W.ombre[c.id], vola = !!q?.visible && c.capriola && !c.cade; if (o) o.visible = vola; if (!vola) continue;
  const s = c.volo * c.durataVolo, a = 2 * Math.PI * smooth(clamp((s - .08) / (c.durataVolo - .2), 0, 1)), r = .26, y = terreno(c.rx, c.rz), k = Math.max(0,
    c.rh - y);
  q.rotation.z += a; q.position.y += r * (1 - Math.cos(a)); q.position.x += Math.cos(c.ra) * Math.sin(a) * r; q.position.z += Math.sin(c.ra) * Math.sin(a) * r;
  const m = o ?? (W.ombre[c.id] = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: sfuma('tondo'), color: '#2a1608',
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }))); if (!o) { m.renderOrder = 3; W.S.add(m); }
  m.position.set(c.rx, y + .06, c.rz); m.rotation.y = -c.ra; m.scale.set(1.5 + k * .16, 1, 1.05 + k * .14); m.material.opacity = clamp(.86 - k * .12, .42, .8);
 }
}
// Gli schizzi della pozza, le briciole di terra, lo sbuffo di chi atterra.
function ruote(g, dt, app) {
 for (const c of g.cars || []) {
  if (c.via || c.cade) continue; const co = Math.cos(c.ra), si = Math.sin(c.ra);
  if (c.atterra) for (const d of [-1, 1]) app.nuvola(c.rx - si * d * .3, c.rh + .08, c.rz + co * d * .3, -si * d * 1.4, co * d * 1.4, .13, .34);
  if (c.sup !== c.supPrima) { c.supPrima = c.sup; if (c.sup && c.speed > 60) app.schizzi(c.rx + co * .5, c.rh + .12, c.rz + si * .5, c.sup === 'acqua' ?
    12 : 7, c.sup === 'acqua' ? '#d9f4ff' : '#6b4427', 2.8, 3, c.sup === 'acqua' ? 1 : .8); }
  if (c.sup && c.speed > 80 && dt > 0 && Math.random() < dt * 24) app.schizzi(c.rx - co * .5, c.rh + .1, c.rz - si * .5, 1, c.sup === 'acqua' ?
    '#e6f8ff' : '#7a5030', 1.7, 2.6);
 }
}
const scena = {
 sfondo: '#c6e8f5', strada: '#e6c08e', nebbia: { colore: '#c6e8f5', gara: [170, 640], pano: [300, 900] }, cielo: ['#eaf6ff', '#c98f5c'],
 riflessi: { fondo: '#d8d2c2', luci: [[-8, 7, 2, 3, .4, 3, '#ffe9c0', 16], [6, 9, 3, 2.4, .3, 2.4, '#ffffff', 6], [0, 3, -12, 14, 5, .4, '#cfeaff', 3.2], [12,
   2, 0, .4, 5, 12, '#e6f4ff', 1.5], [0, -4, 0, 20, .4, 20, '#cc9a66', .9]] },
 immagine: { soglia: [1.25, 2.7], bagliore: [.1, .16], esposizione: .78, vignetta: .3, colore: 1.14 }, ombre: { lato: 19, su: 16, giu: 16, lontano: 170,
   pano: 2.7 }, freccia: '#ff3d7f',
 luci: [{ cielo: .78, sole: 3.1, colore: '#ffeccb', da: [-25, 29, 15], ambiente: .42 }, { cielo: .77, sole: 3.12, colore: '#ffe8c2', da: [-26, 28, 15],
   ambiente: .42 }, { cielo: .75, sole: 3.16, colore: '#ffe1b2', da: [-27, 26, 15], ambiente: .4 }, { cielo: .73, sole: 3.2, colore: '#ffd9a2', da: [-28, 25,
     15], ambiente: .4 }],
 pano: { largo: { centro: [45.5, 28], raggio: 59, quota: 51, angolo: -.04, oscilla: .1, guarda: [45.5, 0, 25], campo: 42 } },
 // chi esce dalla pozza o dalla terra lascia le impronte per un po'
 costruisci, tracce: { opaco: .28, colore: c => { if (c.sup) { c.sporca = 1.4; c.tinta = c.sup === 'acqua' ? '#8a6a46' : '#4c2f1b'; } const s = c.sporca || 0;
   c.sporca = Math.max(0, s - .04); return s > 0 ? c.tinta : c.deriva > .12 && c.speed > 90 ? '#3a2a20' : null; } },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .62; lucido.roughness = .3;
   app.W.contorno.uniforms.s.value = app.W.contornoForte.uniforms.s.value = .00175; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t, app) { muovi(W, g, dt, t); capriole(W, g, app); ruote(g, dt, app); },
};
return { scena };
})();

B.stato = (() => {
const { PX, lerp } = A.base;
const { terreno, suTubo, suTerra, suDoga, POZZA, TERRA, REGOLA, presso } = B.pista;
// Quello che succede solo in terrazza: la raffica che porta via il cappello, il vento, la tartaruga, i limoni, il salto dalla doga, i petali all'ultimo giro. Il resto è
// in `motore/stato.js`. Solo lettura: non tocca mai la gara.
const SALTO = .8, ALTO = 2.2, macchia = (o, x, z) => { const q = presso({ x: 0, z: 0 }, x - o.x, z - o.z, -(o.a || 0)); return Math.hypot(q.x / o.rx,
  q.z / o.rz) < .92; }; // i voli più lunghi di così partono dalla doga, e con la capriola all'indietro
const stato = {
 nuova(g) { Object.assign(g, { apre: null, ribalta: null, t: 0, sparsi: null, soffia: 0, avvisa: 0, chiusa: false, passi: 0 }); },
 // `apre` = secondi da quando è arrivata la prima raffica; `t` = l'ora dell'auto di chi gioca, per quello che si muove e si può toccare; `passi` = i secondi della tartaruga.
 quadro(g, race) { const R = race.regole3d, Q = REGOLA(), q = R?.tarta, t = g.t = race.mia ?? race.time; g.apre = !R ? 99 : R.mossa == null ?
   null : race.time - R.mossa; g.ribalta = R?.pioggia == null ? null : race.time - R.pioggia;
  const s = R?.mossa == null ? null : Math.max(0, t - R.mossa); g.soffia = Q?.soffia ? Q.soffia(s) : 0; g.avvisa = Q?.avvisa ? Q.avvisa(s) : 0; g.passi = q ?
    Q.suoTempo(q, t) : t; g.chiusa = q?.chiusa != null && t - q.chiusa < Q.TARTA.chiude;
  g.sparsi = R?.sparsi ? R.sparsi.map(o => ({ x: o.x / PX, z: o.y / PX, a: o.a, giro: o.giro })) : null; },
 olio: o => ({ y: terreno(o.x / PX, o.y / PX) + .02 }),
 quota(q, c, v, { vola, tot, u, terra }) { const a = q.prima, x = v.x / PX, z = v.y / PX; q.sup = vola ? null : macchia(POZZA, x, z) ? 'acqua' : macchia(
   TERRA, x, z) ? 'terra' : null;
  if (!vola) { a.salto = null; q.capriola = false; return Math.max(terra, suDoga(x, z)); } a.salto ??= Math.max(q.rh - q.sh, terra); q.capriola = tot > SALTO;
    return Math.max(terra, lerp(a.salto, terra, u)) + (tot > SALTO ? ALTO : tot > .4 ? .7 : .46) * 4 * u * (1 - u); },
 // Le ruote salgono sulla doga scollata e sulla terra, e scavalcano il tubo.
 suolo: (x, z) => Math.max(terreno(x, z) + suTubo(x, z) + suTerra(x, z), suDoga(x, z)),
};
return { stato };
})();

B.circuito = (() => {
const { T, terreno, aP } = B.pista;
const { scena } = B.scena;
const { stato } = B.stato;
// Terrazza Veloce: tutto quello che il palco deve sapere di questo circuito.
const terrazza = {
 T, terreno, scena, stato,
 telecamera: { gradi: 50, distanza: 23, campo: 28.300286203955547 }, // la stessa inquadratura di tutti i circuiti
 prova: { da: { x: aP(.1).x * 45, y: aP(.1).z * 45, a: 0 }, stato: { apre: 9, t: 2 } },
};
return { terrazza };
})();

return { ...B.circuito.terrazza, B };
};
