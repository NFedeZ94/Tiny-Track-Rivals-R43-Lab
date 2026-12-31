/* Tiny Track Rivals — Lab Finale in 3D, tutto in un file. Lo carica il palco (palco3d.js) quando si sceglie questo circuito, con le sue classi di
 * three.js (`T`) e gli attrezzi comuni (`A`, attrezzi.js). Qui c'è solo quello che si vede: la gara la decidono il gioco e `js/70f-laboratorio-3d.js`.
 * Sezioni: pista (dove sta ogni cosa e che cosa ferma un'auto, senza grafica: la usano anche le prove in Node), pezzi (le cose del laboratorio),
 * arte (tele disegnate), cordoli, mosse (ciò che si muove), mondo (ciò che sta fermo), scena (luci e colori), stato (che cosa legge dalla gara),
 * circuito (quello che riceve il palco). */
(window.TTRScene3D ??= {})['lab-finale'] = (T, A) => {
'use strict';
const B = {};
B.pista = (() => {
const { PX, lerp, smooth, clamp, mod } = A.base;
const { campiona } = A.tracciato;
// Lab Finale in 3D sulla mappa finale S3.1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo forme e
// quote. Strada, banco, becher, beute, provette, microscopi, piastre, bilance e i due passaggi corti vengono dalla mappa (`30-season-tracks.js`).

const D = globalThis.TTRSeason.get('lab-finale').track, px = v => v / PX;
const LARGA = px(D.laneHalf);
const T = campiona(Array.from({ length: 264 }, (_, i) => { const q = D.point(i / 264); return [px(q.x), px(q.y), LARGA]; })), { P, N } = T;
const aP = p => P[Math.round(mod(p, 1) * N) % N];
// Quanto si è fuori dal bordo della strada; negativo se si è dentro.
const fuori = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - p.w); return d; };
const lato = (p, v) => ({ x: p.x + p.nx * v, z: p.z + p.nz * v, a: p.a });
// Una scala sola per tutto quello che si vede, quella della mappa: un becher da 250 ml è largo 68 millimetri. 1 unità = 3,4 centimetri.
const metri = v => v / .034;
const presso = (o, u, v, a = 0) => ({ x: o.x + Math.cos(a) * u - Math.sin(a) * v, z: o.z + Math.sin(a) * u + Math.cos(a) * v });

// --- i due passaggi corti. Il primo, fra le provette, è a terra: lo chiude un muretto di biglie d'acciaio, e se lo porta via la calamita. Il secondo è una lunga
// vaschetta di vetro piena d'acqua: quando l'azoto liquido la gela, ci si corre sopra.
const ramo = i => { const s = D.shortcuts[i], L = Array.from({ length: 81 }, (_, k) => { const q = s.at(k / 80); return { x: px(q.x), z: px(q.y), t: k / 80 };
  }); L.forEach((q, k) => { const a = L[Math.max(0, k - 1)], b = L[Math.min(80, k + 1)]; q.a = Math.atan2(b.z - a.z, b.x - a.x); }); return L; };
const TAGLI = [ramo(0), ramo(1)], MEZZI = D.shortcuts.map(s => px(s.halfWidth));
const daTaglio = (k, x, z) => { let d = 1e9, t = 0; for (const q of TAGLI[k]) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; t = q.t;
  } } return { d, t }; };
const suTaglio = (k, t, v = 0) => { const L = TAGLI[k], f = clamp(t, 0, 1) * 80, i = Math.min(79, Math.floor(f)), u = f - i, a = L[i], b = L[i + 1], g = lerp(
  a.a, b.a, u); return { x: lerp(a.x, b.x, u) - Math.sin(g) * v, z: lerp(a.z, b.z, u) + Math.cos(g) * v, a: g }; };

// Il muretto: due file di biglie di traverso, e tre in cima.
const BIGLIA = metri(.0125);
const FILA = .262, passo = BIGLIA * 2 + .012;
const BIGLIE = [...Array.from({ length: 5 }, (_, i) => ({ ...suTaglio(0, FILA, (i - 2) * passo), y: 0 })), ...Array.from({ length: 4 }, (_, i) => ({
  ...suTaglio(0, FILA + passo * .87 / px(D.shortcuts[0].length), (i - 1.5) * passo), y: 0 })), ...Array.from({ length: 4 }, (_, i) => ({ ...suTaglio(0, FILA +
    passo * .3 / px(D.shortcuts[0].length), (i - 1.5) * passo), y: passo * .8 }))];
// Il sostegno d'acciaio con il braccio: la calamita pende dal filo e sta attaccata all'asta. La provetta che frizza è lì accanto, con il suo tappo.
const SOSTEGNO = { x: 50.05, z: 44.05, h: 5.65, r: .17, base: [2.2, 1.0], indietro: .78 }, PERNO = { x: 48.0, y: 5.42, z: 44.6 }, CALAMITA = { l: metri(.075),
  h: metri(.075), s: metri(.022), filo: .9 };
const FRIZZA = { x: 53.3, z: 44.2, a: 2.62, h: metri(.085), r: metri(.009) };

// La vaschetta: da dove finisce la strada a destra a dove ricomincia a sinistra; dentro è larga quanto serve a un'auto che va dritta.
const V0 = .215, V1 = .79; const VASCA = (() => { const a = suTaglio(1, V0), b = suTaglio(1, V1); return { da: V0, a1: V1, x0: a.x, z0: a.z, x1: b.x, z1: b.z,
  a: a.a, l: Math.hypot(b.x - a.x, b.z - a.z), w: 1.7, h: .3, acqua: .16, ghiaccio: .27, scivolo: 1.15 }; })();
// Un punto visto dalla vaschetta: `u` da un capo all'altro, `v` di traverso.
const inVasca = (x, z) => { const o = VASCA, c = Math.cos(o.a), s = Math.sin(o.a), dx = x - o.x0, dz = z - o.z0; return { u: dx * c + dz * s, v: dz * c - dx *
  s }; };
// Quanto è alto il ghiaccio: piano sulla vasca, poi scende con una lingua fino al banco, ai due capi.
const suGhiaccio = (x, z) => { const { u, v } = inVasca(x, z), o = VASCA; if (Math.abs(v) > o.w / 2 || u < -o.scivolo || u > o.l + o.scivolo) return 0;
  return o.ghiaccio * Math.min(smooth((u + o.scivolo) / o.scivolo), smooth((o.l + o.scivolo - u) / o.scivolo)); };
// Il termos dell'azoto sta dietro la vaschetta, sulla sua culla: si inclina in avanti e versa.
const TERMOS = (() => { const q = suTaglio(1, .30, 3.35); return { x: q.x, z: q.z, a: q.a, r: metri(.052), h: metri(.2), versa: .30 }; })();

// --- sulla strada. L'agitatore magnetico: una piastra sottile con l'ancoretta che gira. Si passa di qua o di là.
const inStrada = (p, v = 0) => { const q = lato(aP(p), v); return { x: q.x, z: q.z, a: aP(p).a }; };
const AGITATORE = { ...inStrada(.3015), l: metri(.142), alto: .1 }, ANCORETTA = { l: metri(.062), r: metri(.0052), gira: 3.3 };
const angoloAncoretta = t => ANCORETTA.gira * t;
// Il fluido che è duro se ci corri e molle se ci vai piano: una pozza lunga dalla parte interna; all'esterno si passa sull'asciutto.
const FLUIDO = { ...inStrada(.3905, .88), rx: 3.5, rz: 1.42 }, BICCHIERE = { ...inStrada(.4055, 3.45), z: 42.7, a: 2.75, r: metri(.021), h: metri(.062) };
// Il peso di ottone da un chilo: quello non lo sposta nessuno.
const PESO = { ...inStrada(.4925, .78), r: metri(.0255), h: metri(.062) };
// Il piatto girevole delle capsule di Petri, a filo del banco: da una parte porta avanti, dall'altra porta indietro.
const PIATTO = { ...inStrada(.5965), r: LARGA * .9, gira: 1.25 };
// Le cose leggere: due provettine con il tappo e due tappi di gomma.
const LEGGERE = { provetta: { r: metri(.0105), l: metri(.04) }, tappo: { r: metri(.0165), h: metri(.03) } };
const SPARSI = [{ tipo: 'provetta', ...inStrada(.0665, .55), a: .9, c: 0 }, { tipo: 'tappo', ...inStrada(.1735, -.5), a: 0, c: 0 }, { tipo: 'tappo',
  ...inStrada(.5425, .5), a: 0, c: 1 }, { tipo: 'provetta', ...inStrada(.7475, -.45), a: 2.1, c: 1 }];

// --- le altre cose, dove le mette la mappa o poco lontano. Quelle verso chi guarda sono basse o più in qua: dietro c'è la strada.
const PORTA = { l: metri(.145), w: metri(.066), h: metri(.058) }, PROVETTA = { r: metri(.008), h: metri(.1) };
const PORTAPROVETTE = [{ x: 18.6, z: 16.6, a: -.12 }, { x: 16.1, z: 33.9, a: .25 }, { x: 50.5, z: 24.7, a: .15 }, { x: 58.1, z: 34.3, a: -.2 }, { x: 69.6,
  z: 34.6, a: .2 }, { x: 85.9, z: 15.2, a: 1.3 }, { x: 64.9, z: 49.0, a: -.1 }, { x: 3.7, z: 29.0, a: 1.45 }, { x: 3.6, z: 35.4, a: 1.62 }, { x: 4.6, z: 44.6,
    a: 1.3 }, { x: 85.3, z: 43.4, a: 1.75 }, { x: 57.6, z: 61.1, a: .06 }];
const BECHER = { r: metri(.034), h: metri(.095) }, BECHERINI = { r: metri(.022), h: metri(.06) };
const BECHERS = [{ x: 16.7, z: 4.0, c: 'ciano' }, { x: 61.0, z: 2.6, c: 'arancio' }, { x: 68.8, z: 14.0, c: 'ciano' }, { x: 64.0, z: 41.2, c: 'arancio' }, {
  x: 18.6, z: 45.4, c: 'arancio' }, { x: 71.4, z: 48.8, c: 'ciano' }, { x: 84.0, z: 20.0, c: 'arancio' }, { x: 36.4, z: 60.9, c: 'arancio' }, { x: 48.9,
    z: 48.6, c: 'arancio', p: 1 }];
const BEUTA = { r: metri(.041), h: metri(.135) };
const BEUTE = [{ x: 37.2, z: 29.4, c: 'viola' }, { x: 29.3, z: 28.0, c: 'viola' }, { x: 63.0, z: 19.6, c: 'viola' }, { x: 13.0, z: 60.3, c: 'viola' }, {
  x: 68.0, z: 25.3, c: 'verde' }, { x: 6.0, z: 23.4, c: 'verde' }, { x: 7.6, z: 40.8, c: 'verde' }, { x: 72.3, z: 31.6, c: 'verde' }, { x: 65.6, z: 2.6,
    c: 'verde' }, { x: 61.9, z: 26.4, c: 'verde' }, { x: 82.4, z: 38.6, c: 'verde' }, { x: 2.9, z: 13.6, c: 'verde' }, { x: 71.0, z: 61.4, c: 'verde' }];
const BOTTIGLIA = { r: metri(.026), h: metri(.092) };
const BOTTIGLIE = [{ x: 40.6, z: 17.2 }, { x: 16.3, z: 48.7 }, { x: 63.0, z: 60.6 }, { x: 69.5, z: 19.0 }, { x: 41.2, z: 33.3 }, { x: 83.6, z: 22.8 }, {
  x: 32.4, z: 14.6 }, { x: 30.6, z: 10.0 }, { x: 65.2, z: 13.8 }, { x: 78.6, z: 41.6 }, { x: 8.0, z: 55.4 }];
const PETRI = { r: metri(.045), h: metri(.014) }, PETRIS = [{ x: 22.2, z: 19.8 }, { x: 34.4, z: 48.4 }, { x: 24.4, z: 4.2 }, { x: 25.1, z: 21.7 }];
const MICROSCOPIO = { l: metri(.17), w: metri(.215), h: metri(.36) }, MICROSCOPI = [{ x: 5.0, z: 6.6, a: .5 }, { x: 34.6, z: 40.6, a: -.35 }, { x: 53.0,
  z: 7.0, a: .3 }];
const PIASTRA = { l: metri(.15), w: metri(.175), h: metri(.07) }, PIASTRE = [{ x: 26.6, z: 60.5, a: .05 }, { x: 80.6, z: 59.6, a: -.12 }];
const BILANCIA = { l: metri(.16), w: metri(.2), h: metri(.05) }, BILANCE = [{ x: 11.6, z: 3.6, a: .06 }, { x: 85.6, z: 53.6, a: -.2 }, { x: 44.4, z: 8.0,
  a: -.16 }];
const FALCON = { r: metri(.015), l: metri(.115) }, FALCONS = [{ x: 20.4, z: 3.8, a: .3, c: 0 }, { x: 77.6, z: 2.0, a: .45, c: 0 }, { x: 4.6, z: 51.2, a: 1.0,
  c: 0 }, { x: 38.4, z: 36.6, a: -.5, c: 1 }];
// Il cilindro graduato dell'ultimo giro: ci si prepara il dentifricio dell'elefante. Sta dietro il rettilineo di partenza, su un vassoio.
const CILINDRO = { x: 28.9, z: 5.2, r: metri(.021), h: metri(.2), vassoio: metri(.09) };
const TOPO = { x: 33.4, z: 27.4, a: -1.2 };

// Le cose di contorno, nei vuoti del banco: nessuna sta davanti alla strada. `r` è quanto occupano.
const DECORO = { taccuino: { x: 24.2, z: 36.6, a: -.35, r: 3.7 }, occhiali: { x: 21.2, z: 25.6, a: .4, r: 2.6 }, molecola: { x: 47.4, z: 55.4, a: .3,
  r: 3.1 }, molecolina: { x: 5.2, z: 58.9, a: -.4, r: 2 }, guanti: { x: 54.0, z: 56.8, a: -.5, r: 3.0 }, spruzzetta: { x: 64.2, z: 31.0, a: .5, r: 1.5 },
    bunsen: { x: 38.8, z: 7.3, a: 2.9, r: 2.2 }, pesi: { x: 75.0, z: 59.6, a: .06, r: 2.8 }, treppiede: { x: 84.0, z: 6.4, a: .4, r: 3.0 }, spruzzettina: {
      x: 86.2, z: 27.4, a: 2.4, r: 1.5 } };
// --- quanto è alto il banco in ogni punto
const terreno = (x, z) => { const o = AGITATORE, c = Math.cos(o.a), s = Math.sin(o.a), dx = x - o.x, dz = z - o.z, u = Math.abs(dx * c + dz * s), v =
  Math.abs(dz * c - dx * s), d = Math.max(u, v) - o.l / 2; return d > .18 ? 0 : o.alto * (d <= 0 ? 1 : 1 - d / .18); };
// --- che cosa ferma un'auto. Sulla strada il peso di ottone; attorno le cose tonde e quelle dritte, girate come si vedono.
const IN_PISTA = [{ x: PESO.x, z: PESO.z, r: PESO.r, lato: -1, suono: 'ottone' }];
const TONDI = [...BECHERS.map(o => ({ x: o.x, z: o.z, r: o.p ? BECHERINI.r : BECHER.r })), ...BEUTE.map(o => ({ x: o.x, z: o.z, r: BEUTA.r })),
  ...BOTTIGLIE.map(o => ({ x: o.x, z: o.z, r: BOTTIGLIA.r })), ...PETRIS.map(o => ({ x: o.x, z: o.z, r: PETRI.r })), { x: CILINDRO.x, z: CILINDRO.z,
    r: CILINDRO.vassoio }, { x: TERMOS.x, z: TERMOS.z, r: TERMOS.r + .35 }, { x: BICCHIERE.x, z: BICCHIERE.z, r: BICCHIERE.r * 1.25 }, { x: FRIZZA.x,
      z: FRIZZA.z, r: .62 }, { x: TOPO.x, z: TOPO.z, r: 1.25 }, ...Object.values(DECORO).map(o => ({ x: o.x, z: o.z, r: o.r }))];
const MURI = [...PORTAPROVETTE.map(o => ({ ...o, l: PORTA.l, w: PORTA.w })), ...MICROSCOPI.map(o => ({ ...o, l: MICROSCOPIO.l, w: MICROSCOPIO.w })),
  ...PIASTRE.map(o => ({ ...o, l: PIASTRA.l, w: PIASTRA.w })), ...BILANCE.map(o => ({ ...o, l: BILANCIA.l, w: BILANCIA.w })), ...FALCONS.map(o => ({ x: o.x,
    z: o.z, a: o.a, l: FALCON.l, w: FALCON.r * 2 })), { x: SOSTEGNO.x, z: SOSTEGNO.z - SOSTEGNO.indietro, a: 0, l: SOSTEGNO.base[0], w: SOSTEGNO.base[1] }];
// Quando l'acqua non è ancora ghiaccio la vaschetta è una parete bassa di vetro, da tutti i lati; dopo restano solo le sponde lunghe.
const SPONDE = [-1, 1].map(s => { const o = VASCA, c = Math.cos(o.a), n = Math.sin(o.a), m = s * (o.w / 2 + .09); return { x: (o.x0 + o.x1) / 2 - n * m, z: (
  o.z0 + o.z1) / 2 + c * m, a: o.a, l: o.l, w: .18 }; });
const TAPPI_VASCA = [0, 1].map(k => ({ x: k ? VASCA.x1 : VASCA.x0, z: k ? VASCA.z1 : VASCA.z0, a: VASCA.a, l: .5, w: VASCA.w + .36 }));
const REGOLA = () => globalThis.TTRLaboratorio3D;
return { LARGA, T, P, N, aP, fuori, lato, metri, presso, TAGLI, MEZZI, daTaglio, suTaglio, BIGLIA, BIGLIE, SOSTEGNO, PERNO, CALAMITA, FRIZZA, VASCA, inVasca,
  suGhiaccio, TERMOS, AGITATORE, ANCORETTA, angoloAncoretta, FLUIDO, BICCHIERE, PESO, PIATTO, LEGGERE, SPARSI, PORTA, PROVETTA, PORTAPROVETTE, BECHER,
    BECHERINI, BECHERS, BEUTA, BEUTE, BOTTIGLIA, BOTTIGLIE, PETRI, PETRIS, MICROSCOPIO, MICROSCOPI, PIASTRA, PIASTRE, BILANCIA, BILANCE, FALCON, FALCONS,
      CILINDRO, TOPO, DECORO, terreno, IN_PISTA, TONDI, MURI, SPONDE, TAPPI_VASCA, REGOLA, lerp, smooth, clamp, mod };
})();

B.pezzi = (() => {
const { Fab, col, mat, caso } = A.fab;
const { TAU, palla, tubo, mattone, tondo, solido } = A.forme;
const { telo, pelle, salame, uovo, fonde } = A.morbido;
const { smooth, lerp, clamp } = A.base;
const { metri: u, BECHER, BEUTA, BOTTIGLIA, PORTA, PROVETTA, PETRI, MICROSCOPIO, PIASTRA, BILANCIA, FALCON, CILINDRO, PESO, CALAMITA, SOSTEGNO, PERNO, FRIZZA,
  TERMOS, VASCA, AGITATORE, ANCORETTA, PIATTO, LEGGERE, BICCHIERE } = B.pista;
// Le cose del laboratorio, una funzione per oggetto. Le misure sono quelle vere (`u(...)` = metri). F opaco, L lucido, V vetro.
const scala = (c, k) => c.map(v => v * k), su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q), misto = (a, b, t) => a.map((v, i) => lerp(v, b[i],
  t));
const tonda = (F, m, r, c, seg = 12, { ao = .7 } = {}) => F.da(m, palla(r, r, r, seg, Math.ceil(seg * .7)), c, { ao, su: 1.08 });
const BIANCO = col('#fbfdfd'), PANNA = col('#f1efe6'), ACCIAIO = col('#c3ced6'), PIOMBO = col('#5f7180'), NOTTE = col('#22304f'), NERO = col('#232a38'),
  GOMMA = col('#7c3540'), BLU = col('#2765c8'), CELESTE = col('#63bdf0'), TURCHESE = col('#19b3b0'), ARANCIO = col('#f58a2c'), ROSSO = col('#e5383b'),
    GIALLO = col('#ffc92e'), OTTONE = col('#e2b04a'), AMBRA = col('#a4561c'), SUGHERO = col('#d9a870'), ROSA = col('#f79bbd'), LEGNO = col('#d9a566'), MENTA =
      col('#bfe0d3'), VETRO = [1, 1, 1];
const LIQUIDI = { ciano: col('#06b4d2'), arancio: col('#ff5a0a'), viola: col('#6a26dc'), verde: col('#66cc0c'), rosa: col('#ff2480'), giallo: col('#ffc400'),
  blu: col('#1764ee') };
const giro = Math.PI / 2, anello = (r, g, n = 28) => new T.TorusGeometry(r, g, 5, n).rotateX(giro);
// Le cifre a sette segmenti dei display: solo numeri.
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g' };
function cifre(F, m, testo, h, c) { const l = h * .5, s = h * .13, A = { a: [0, h, l, s], g: [0, h / 2, l, s], d: [0, 0, l, s], f: [-l / 2, h * .75, s,
  h / 2], b: [l / 2, h * .75, s, h / 2], e: [-l / 2, h * .25, s, h / 2], c: [l / 2, h * .25, s, h / 2] }; let x = 0; for (const q of testo) { if (q === '.') {
    F.box(su(m, x - h * .36, 0, 0), s * 1.3, s * 1.3, .012, c); continue; } for (const g of SEG[q] ?? '') { const [X, Y, w, a] = A[g]; F.box(su(m, x + X, Y -
      a / 2 + s / 2, 0), w, a, .012, c); } x += h * .82; } }

// --- vetreria. Dentro c'è il liquido, lucido; attorno il vetro, con l'orlo chiaro e le tacche bianche verso chi guarda.
const tacche = (L, m, r, da, a, n, l = .5) => { for (let i = 0; i < n; i++) L.box(su(m, 0, lerp(da, a, i / (n - 1)), 0, .25).multiply(mat(0, 0, r + .015)),
  i % 2 ? l * .55 : l, .045, .025, BIANCO); };
function becher(L, V, m, { r, h } = BECHER, c, liv = .62) { L.tornio(m, [[0, .05], [r * .9, .05], [r * .93, .16], [r * .93, h * liv]], 24, c, { ao: .82,
  su: 1.12 }); L.cil(su(m, 0, h * liv, 0), r * .93, r * .93, .02, 24, misto(c, BIANCO, .28)); V.tornio(m, [[0, 0], [r * .93, 0], [r, .1], [r, h * .94], [r *
    1.07, h]], 24, VETRO); L.da(su(m, 0, h, 0), anello(r * 1.05, .045), BIANCO); L.da(su(m, 0, h - .01, -r * 1.12), palla(.16, .05, .16, 8, 5), BIANCO);
      tacche(L, m, r, h * .24, h * .8, 6, r * .55); }
function beuta(L, V, m, c, { r, h } = BEUTA, liv = .4, tappo = null) { const k = y => y < h * .72 ? lerp(r, r * .34, smooth(clamp((y - h * .06) / (h * .7), 0,
  1)) * .35 + clamp((y - h * .06) / (h * .68), 0, 1) * .65) : r * .34, Y = h * liv, n = 7; L.tornio(m, [[0, .05], [r * .9, .05], ...Array.from({ length: n },
    (_, i) => { const y = lerp(.16, Y, i / (n - 1)); return [k(y) * .94, y]; })], 26, c, { ao: .8, su: 1.14 }); L.cil(su(m, 0, Y, 0), k(Y) * .94, k(Y) * .94,
      .02, 24, misto(c, BIANCO, .3));
 V.tornio(m, [[0, 0], [r * .92, 0], ...Array.from({ length: 11 }, (_, i) => { const y = lerp(.12, h * .74, i / 10); return [k(y), y]; }), [r * .34, h * .94],
   [r * .44, h]], 26, VETRO); L.da(su(m, 0, h, 0), anello(r * .42, .045, 20), BIANCO); tacche(L, m, k(h * .2) * .97, h * .16, h * .3, 3, r * .5); if (
     tappo) L.tornio(su(m, 0, h * .9, 0), [[r * .3, 0], [r * .42, h * .1], [r * .44, h * .16], [r * .38, h * .18], [0, h * .18]], 14, tappo, { ao: .85,
       su: 1.1 }); }
function bottiglia(L, F, m, i = 0) { const { r, h } = BOTTIGLIA, C = [TURCHESE, ROSSO, GIALLO, BLU][i % 4]; L.tornio(m, [[0, 0], [r * .92, 0], [r, .1], [r,
  h * .6], [r * .86, h * .7], [r * .52, h * .78], [r * .5, h * .86]], 22, AMBRA, { ao: .7, su: 1.25 }); F.cil(su(m, 0, h * .16, 0), r * 1.012, r * 1.012, h *
    .36, 22, PANNA, { ao: .9, tappo: false }); F.cil(su(m, 0, h * .4, 0), r * 1.02, r * 1.02, h * .07, 22, C, { ao: 1, tappo: false }); F.cil(su(m, 0, h *
      .24, 0), r * 1.02, r * 1.02, h * .035, 22, scala(C, .8), { ao: 1, tappo: false }); L.cil(su(m, 0, h * .84, 0), r * .62, r * .6, h * .16, 16, NERO, {
        ao: .9 }); for (let k = 0; k < 14; k++) L.box(su(m, Math.cos(k / 14 * TAU) * r * .61, h * .92, Math.sin(k / 14 * TAU) * r * .61, -k / 14 * TAU), .04,
          h * .13, .07, scala(NERO, 1.5)); }
function provetta(L, V, m, c, { r, h } = PROVETTA, liv = .6) { L.tornio(m, [[0, .02], [r * .5, .05], [r * .86, .2], [r * .88, h * liv]], 10, c, { ao: .85,
  su: 1.15 }); L.cil(su(m, 0, h * liv, 0), r * .88, r * .88, .015, 10, misto(c, BIANCO, .35)); V.tornio(m, [[0, 0], [r * .55, .03], [r * .95, .18], [r, .34],
    [r, h * .96], [r * 1.22, h]], 12, VETRO); L.da(su(m, 0, h, 0), anello(r * 1.18, .035, 14), BIANCO); }
const PASTELLI = ['rosa', 'ciano', 'giallo', 'viola', 'verde', 'arancio', 'blu', 'rosa'];
function portaprovette(F, L, V, m, { i = 0, c = ARANCIO, vuoti = [] } = {}) { const { l, w, h } = PORTA, n = 4; for (const y of [0, h * .42, h - .16]) F.da(
  su(m, 0, y, 0), mattone(l, w, y ? .16 : .2, .16, .03, 2), y > 1 ? scala(c, 1.06) : c, { ao: .82, su: 1.06 }); for (const s of [-1, 1]) F.da(su(m, s * (
    l / 2 - .12), 0, 0), mattone(.24, w * .96, h, .08, .03, 1), scala(c, .92), { ao: .75, su: 1.08 });
 for (let a = 0; a < n; a++) for (const b of [-1, 1]) { const k = a * 2 + (b > 0 ? 1 : 0), q = su(m, (a - (n - 1) / 2) * l * .215, .2, b * w * .235); F.cil(
   su(q, 0, h - .2, 0), PROVETTA.r * 1.25, PROVETTA.r * 1.25, .012, 12, scala(c, .42)); if (vuoti.includes(k)) continue; provetta(L, V, q, LIQUIDI[PASTELLI[(
     k * 3 + i) % 8]], PROVETTA, .66 + ((k * 5 + i * 3) % 5) * .055); } }
function petri(L, V, m, i = 0) { const { r, h } = PETRI, c = [col('#8fc8f5'), col('#f7b7cf'), col('#d6ee9a')][i % 3]; L.cil(su(m, 0, .03, 0), r * .93, r *
  .93, h * .4, 30, c, { ao: .92 }); for (let k = 0; k < 15; k++) { const g = k * 2.4 + i, d = Math.sqrt((k + .5) / 15) * r * .8, q = .1 + (k * 7 % 5) * .035;
    L.da(su(m, Math.cos(g) * d, h * .4 + .03, Math.sin(g) * d), palla(q, .05, q, 8, 4), [LIQUIDI.viola, LIQUIDI.rosa, BLU, LIQUIDI.verde, GIALLO][(k +
      i) % 5]); } V.tornio(m, [[0, 0], [r * .97, 0], [r, .05], [r, h]], 30, VETRO); L.da(su(m, 0, h, 0), anello(r, .035, 36), BIANCO); }
function cilindro(L, V, F, m, c, liv = .3) { const { r, h, vassoio: q } = CILINDRO; F.tornio(m, [[0, 0], [q * .94, 0], [q, .1], [q, .34], [q * .95, .36], [q *
  .9, .12], [0, .12]], 34, CELESTE, { ao: .85, su: 1.1 }); F.da(su(m, 0, .12, 0), new T.CylinderGeometry(r * 2.1, r * 2.3, .3, 6).translate(0, .15, 0), BLU, {
    ao: .85, su: 1.1 }); const n = su(m, 0, .42, 0); L.tornio(n, [[0, .03], [r * .86, .05], [r * .88, h * liv]], 16, c, { ao: .85, su: 1.1 }); L.cil(su(n, 0,
      h * liv, 0), r * .88, r * .88, .02, 16, misto(c, BIANCO, .4)); V.tornio(n, [[0, 0], [r * .94, 0], [r, .08], [r, h * .97], [r * 1.2, h]], 18, VETRO);
        L.da(su(n, 0, h, 0), anello(r * 1.16, .04, 20), BIANCO); tacche(L, n, r, h * .12, h * .9, 17, r * 1.1); }
// Un tubo da centrifuga coricato, con la punta a cono e il tappo a vite; `m` sta al centro, sul banco.
function falcon(L, V, m, i = 0) { const { r, l } = FALCON, n = su(m, -l / 2, r * 1.08, 0, 0, 0, -giro), c = [LIQUIDI.rosa, LIQUIDI.ciano][i % 2]; L.tornio(n,
  [[0, .02], [r * .3, .1], [r * .88, l * .2], [r * .9, l * .74], [0, l * .74]], 16, c, { ao: 1, su: 1.05 }); V.tornio(n, [[0, 0], [r * .4, .06], [r, l * .2],
    [r, l * .84]], 16, VETRO); L.cil(su(n, 0, l * .8, 0), r * 1.16, r * 1.16, l * .17, 18, [BLU, ARANCIO][i % 2], { ao: 1 }); for (let k = 0; k < 16;
      k++) L.box(su(n, Math.cos(k / 16 * TAU) * r * 1.16, l * .885, Math.sin(k / 16 * TAU) * r * 1.16, -k / 16 * TAU), .04, l * .15, .07, scala([BLU,
        ARANCIO][i % 2], 1.3)); }

// --- gli strumenti
function microscopio(F, L, m) { const { l, w, h } = MICROSCOPIO, q = NOTTE; F.da(m, mattone(l, w, .55, .7, .14, 4), q, { ao: .72, su: 1.2 }); F.da(su(m, 0,
  .5, w * .3), mattone(l * .62, w * .32, .8, .4, .1, 3), q, { ao: .85, su: 1.2 }); L.cil(su(m, 0, .55, -w * .02), .72, .6, .5, 20, PIOMBO, { ao: .9 }); L.cil(
    su(m, 0, 1.06, -w * .02), .42, .42, .04, 18, col('#fff3c4'));
 // il braccio ad arco, dietro; il tavolino con il vetrino; la torretta con gli obiettivi; la testa con i due oculari verso chi guarda
 { const s = new T.Shape(); s.moveTo(-.1, 0); s.bezierCurveTo(-.2, 3, -1.1, 5.2, -.2, 7.4); s.lineTo(1.7, 7.7); s.lineTo(1.75, 6.5); s.bezierCurveTo(.7, 5.6,
   .75, 3.2, 1.35, 1.2); s.lineTo(1.5, 0); s.closePath(); L.da(su(m, 0, .5, -w * .43).multiply(mat(0, 0, 0, -giro)), solido(s, 1.15, .14, 3).rotateX(
     giro).translate(0, 0, -.575), BIANCO, { ao: .82, su: 1.05 }); }
 F.da(su(m, 0, 3.0, .1), mattone(3.5, 3.1, .3, .22, .06, 2), NERO, { ao: .9, su: 1.3 }); L.box(su(m, 0, 3.34, .25), 2.1, .06, .72, [.85, .95, 1]); L.da(su(m,
   .1, 3.4, .25), palla(.24, .03, .2, 10, 4), LIQUIDI.rosa); for (const s of [-1, 1]) L.cil(su(m, s * .8, 2.0, -w * .22, 0, 0, giro).multiply(mat(0, -.42,
     0)), .52, .52, .84, 18, NERO, { ao: 1, su: 1.2 });
 const T0 = su(m, 0, 6.7, .1, 0, .28); L.tornio(su(T0, 0, -.75, 0), [[0, 0], [.95, .1], [1.1, .4], [1.0, .75]], 22, ACCIAIO, { ao: .85, su: 1.1 }); [[0, 0,
   BIANCO], [.62, .5, GIALLO], [-.62, .5, ROSSO]].forEach(([x, z, c], i) => { const o = su(T0, x * .9, -.7, z * .9 - .2, 0, i ? -.5 : 0, x * .5); L.cil(su(o,
     0, i ? -.95 : -1.35, 0), .24, .34, i ? .95 : 1.35, 14, ACCIAIO, { ao: .9 }); L.cil(su(o, 0, i ? -.5 : -.75, 0), .345, .345, .14, 14, c, { ao: 1 }); });
 L.da(su(m, 0, 7.0, .1, 0, .2), mattone(2.2, 2.7, 1.25, .55, .2, 3), BIANCO, { ao: .88, su: 1.06 }); for (const s of [-1, 1]) { const o = su(m, s * .55, 7.75,
   1.15, 0, .82); L.cil(o, .36, .4, 1.75, 16, NERO, { ao: .9, su: 1.3 }); L.cil(su(o, 0, 1.7, 0), .5, .46, .4, 16, NERO, { ao: 1, su: 1.4 }); L.cil(su(o, 0,
     2.1, 0), .34, .34, .02, 14, CELESTE); } void h; }
function piastra(F, L, m, { acceso = true, giri = 3 } = {}) { const { l, w, h } = PIASTRA; F.da(m, mattone(l, w, h, .34, .1, 3), BIANCO, { ao: .74,
  su: 1.04 }); L.da(su(m, 0, h - .02, -w * .1), mattone(l * .92, w * .7, .14, .24, .05, 2), NERO, { ao: 1, su: 1.2 }); for (let i = 0; i < giri; i++) L.da(su(
    m, 0, h + .13, -w * .1), anello(l * (.12 + i * .11), .07, 34), acceso ? col('#ff5436') : PIOMBO); F.da(su(m, 0, h * .12, w / 2 - .02), mattone(l * .9, .1,
      h * .72, .04, .02, 1), NOTTE, { ao: 1 }); for (const s of [-1, 1]) { L.cil(su(m, s * l * .32, h * .5, w / 2 + .05, 0, giro), .36, .34, .3, 18, s < 0 ?
        ROSSO : BLU, { ao: 1 }); L.box(su(m, s * l * .32, h * .56, w / 2 + .37), .07, .3, .03, BIANCO); } cifre(L, su(m, -.42, h * .42, w / 2 + .1), acceso ?
          '95' : '20', .5, col('#ff8a5c')); }
function bilancia(F, L, m, testo = '0.0') { const { l, w, h } = BILANCIA; F.da(m, mattone(l, w, h * .8, .5, .1, 4), PANNA, { ao: .74, su: 1.05 }); F.da(su(m,
  0, h * .3, w * .37, 0, -.35), mattone(l * .86, w * .24, h * .5, .2, .06, 2), NOTTE, { ao: 1, su: 1.1 }); L.box(su(m, -l * .1, h * .9, w * .39, 0, -.35), l *
    .5, .05, w * .13, col('#0f2a24')); const q = su(m, -l * .1, h * .94, w * .43, 0, -.35 - giro); cifre(L, su(q, -.5 - testo.length * .1, .02, 0), testo,
      .46, col('#7dffb0')); for (const [x, c] of [[.27, GIALLO], [.38, ROSSO]]) L.da(su(m, l * x, h * .93, w * .39), palla(.17, .07, .17, 10, 5), c); L.cil(
        su(m, 0, h * .8, -w * .12), .5, .5, h * .14, 14, PIOMBO); L.tornio(su(m, 0, h * .92, -w * .12), [[0, 0], [l * .36, 0], [l * .4, .06], [l * .41, .15],
          [l * .38, .11], [0, .1]], 36, ACCIAIO, { ao: 1, su: 1.1 }); }
// Il becco Bunsen con la sua fiamma, sotto un treppiede con la retina.
function bunsen(F, L, m) { F.tornio(m, [[0, 0], [1.25, 0], [1.28, .16], [.9, .34], [.36, .5]], 24, NOTTE, { ao: .8, su: 1.2 }); L.cil(su(m, 0, .45, 0), .3,
  .28, 2.1, 16, ACCIAIO, { ao: .8 }); L.cil(su(m, 0, .82, 0), .42, .42, .42, 16, OTTONE, { ao: 1 }); L.cil(su(m, 0, 2.42, 0), .36, .32, .22, 16, ACCIAIO); }
// Un modellino di molecola: palline e bastoncini.
function molecola(F, L, m, i = 0) { const A = i ? [[0, 1.05, 0, .72, NERO], [1.25, .62, .55, .5, BIANCO], [-1.15, .62, .7, .5, BIANCO], [-.1, .62, -1.35, .5,
  BIANCO], [.1, 2.35, -.05, .6, ROSSO], [.75, 3.05, .35, .42, BIANCO]] : [[-1.7, .72, .4, .72, NERO], [-.35, 1.35, -.35, .72, NERO], [1.0, .72, .5, .72,
    NERO], [2.2, 1.45, -.1, .62, ROSSO], [-2.5, 1.3, -.4, .46, BIANCO], [-2.1, .46, 1.35, .46, BIANCO], [-.45, 2.35, .1, .46, BIANCO], [-.35, 1.0, -1.45, .46,
      BIANCO], [1.05, .46, 1.55, .46, BIANCO], [2.95, .95, .35, .42, BIANCO]], B = i ? [[0, 1], [0, 2], [0, 3], [0, 4], [4, 5]] : [[0, 1], [1, 2], [2, 3], [0,
        4], [0, 5], [1, 6], [1, 7], [2, 8], [3, 9]]; for (const [x, y, z, r, c] of A) tonda(L, su(m, x, y, z), r, c === NERO ? col('#3a4660') : c, 18); for (
          const [a, b] of B) L.da(m, tubo([A[a].slice(0, 3), A[a].slice(0, 3).map((v, k) => (v + A[b][k]) / 2), A[b].slice(0, 3)], .14, 3, 7), ACCIAIO);
            void F; }
function occhiali(L, V, m) { for (const s of [-1, 1]) { L.da(su(m, s * 1.02, .62, 0, 0, -.16), new T.TorusGeometry(.86, .13, 7, 26).scale(1.08, .84, 1),
  CELESTE); V.da(su(m, s * 1.02, .62, 0, 0, -.16), new T.CircleGeometry(.84, 24).scale(1.08, .84, 1), VETRO); L.da(m, tubo([[s * 1.95, .72, .02], [s * 2.15,
    .66, -.9], [s * 2.0, .3, -1.9], [s * 1.2, .12, -2.5], [0, .1, -2.7]], .13, 16, 7), scala(CELESTE, .85)); } L.da(m, tubo([[-.26, .74, .02], [0, .9, .06], [
      .26, .74, .02]], .11, 6, 6), CELESTE); }
function taccuino(F, L, m) { const l = 4.4, w = 6.2; F.da(m, mattone(l, w, .5, .22, .05, 2), TURCHESE, { ao: .85, su: 1.05 }); F.da(su(m, .06, .08, 0),
  mattone(l * .97, w * .96, .36, .12, .02, 2), PANNA); F.da(su(m, 0, .47, 0), mattone(l, w, .07, .22, .02, 2), TURCHESE, { ao: 1, su: 1.1 }); for (let i = 0;
    i < 9; i++) L.da(su(m, -l / 2, .3, -w * .42 + i * w * .105), new T.TorusGeometry(.26, .05, 5, 12), ACCIAIO); // sulla copertina una beuta disegnata
 const s = new T.Shape(); s.moveTo(-.35, 1.5); s.lineTo(-.35, .35); s.lineTo(-1.15, -1.3); s.lineTo(1.15, -1.3); s.lineTo(.35, .35); s.lineTo(.35, 1.5);
   s.closePath(); F.da(su(m, .1, .545, 0), solido(s, .03, 0), BIANCO); const q = new T.Shape(); q.moveTo(-.74, -.45); q.lineTo(-1.02, -1.18); q.lineTo(1.02,
     -1.18); q.lineTo(.74, -.45); q.closePath(); F.da(su(m, .1, .58, 0), solido(q, .02, 0), LIQUIDI.rosa); }
function matita(F, L, m, c = GIALLO) { const l = 5.0, r = .11; F.da(su(m, 0, r, 0, 0, 0, giro), new T.CylinderGeometry(r, r, l, 6), c, { ao: 1 }); F.da(su(m,
  l / 2 + .2, r, 0, 0, 0, -giro), new T.ConeGeometry(r, .42, 6), LEGNO, { ao: 1 }); F.da(su(m, l / 2 + .37, r, 0, 0, 0, -giro), new T.ConeGeometry(r * .36,
    .14, 6), NERO, { ao: 1 }); L.cil(su(m, -l / 2 - .22, r, 0, 0, 0, giro), r * 1.05, r * 1.05, .26, 8, ACCIAIO, { ao: 1 }); F.da(su(m, -l / 2 - .32, r, 0),
      palla(.14, r, r, 8, 6), ROSA); }
function spruzzetta(L, m) { const c = col('#eaf4fb'); L.tornio(m, [[0, 0], [1.0, 0], [1.1, .16], [1.1, 2.9], [.96, 3.4], [.5, 3.7]], 22, c, { ao: .75,
  su: 1.06 }); L.cil(su(m, 0, 3.65, 0), .56, .54, .55, 16, ROSSO, { ao: .95 }); L.da(su(m, 0, 4.1, 0), tubo([[0, 0, 0], [0, .7, 0], [.5, 1.25, 0], [1.5, 1.05,
    0], [2.1, .72, 0]], .11, 16, 7), ROSSO, { ao: 1 }); L.cil(su(m, 0, 1.0, 0), 1.11, 1.11, .9, 22, CELESTE, { ao: 1, tappo: false }); }
function guanti(F, m, c = col('#7fd0f2')) { for (const [s, a] of [[1, .25], [-1, -.35]]) { const o = su(m, s * 1.15, 0, 0, a), D = (x, z, X, Z, r) => ({ a: [
  x, .2, z], b: [X, .2, Z], r }); const L = [D(-.55, -.9, -.95, -2.5, .24), D(-.15, -1, -.25, -2.9, .25), D(.25, -1, .38, -2.75, .24), D(.62, -.8, 1.0, -2.2,
    .21), D(-.7, .2, -1.75, -.7, .25)]; const f = (x, y, z) => fonde(.3, uovo(x, y - .2, z, 1.0, .34, 1.35), uovo(x, y - .2, z - 1.9, .78, .28, .95),
      ...L.map(q => salame(x, y, z, q.a, q.b, q.r))); F.da(o, pelle(f, [-2.3, -.1, -3.4], [1.6, .8, 3.0], .17), c, { ao: .8, su: 1.1 }); } }

// --- sulla strada e ai due passaggi
function peso(L, m, { r, h } = PESO) { L.tornio(m, [[0, 0], [r * .92, 0], [r, .07], [r, h * .56], [r * .93, h * .62], [r * .5, h * .68], [r * .34, h * .75], [
  r * .36, h * .8], [r * .6, h * .87], [r * .62, h * .94], [r * .46, h], [0, h]], 26, OTTONE, { ao: .74, su: 1.14 }); L.cil(su(m, 0, h * .2, 0), r * 1.008,
    r * 1.008, h * .025, 26, scala(OTTONE, .6), { tappo: false }); L.cil(su(m, 0, h * .44, 0), r * 1.008, r * 1.008, h * .025, 26, scala(OTTONE, .6), {
      tappo: false }); }
function scatolaPesi(F, L, m) { F.da(m, mattone(5.4, 2.5, .95, .16, .05, 2), col('#a8683a'), { ao: .8, su: 1.1 }); F.da(su(m, 0, .9, 0), mattone(5.1, 2.2,
  .08, .1, .01, 1), col('#2f6d5b')); [.62, .52, .43, .35, .28].reduce((x, r) => { peso(L, su(m, x + r, .6, 0), { r, h: r * 2.5 }); return x + r * 2 + .2; },
    -2.4); F.da(su(m, 0, .5, -1.35, 0, -1.25), mattone(5.4, 2.5, .3, .16, .05, 2), col('#b87445'), { ao: .85, su: 1.1 }); }
// La calamita a ferro di cavallo: pende dal filo con le punte in giù. L'origine è in cima, dove è legata.
function calamita(L) { const { l, h, s } = CALAMITA, R = l / 2, r = R - s, F = new Fab, arco = (R0, R1, y0, y1) => { const q = new T.Shape(); q.moveTo(-R1,
  y0); q.lineTo(-R1, y1); q.absarc(0, y1, R1, Math.PI, 0, true); q.lineTo(R1, y0); q.lineTo(R0, y0); q.lineTo(R0, y1); q.absarc(0, y1, R0, 0, Math.PI, false);
    q.lineTo(-R0, y0); q.closePath(); return q; }; void L; const g = solido(arco(r, R, 0, h - R), .75, .05, 10).rotateX(giro).translate(0, 0, -.375); F.da(
      mat(0, -h, 0, 0, Math.PI, 0).multiply(mat(0, 0, 0, 0, Math.PI, 0)), g, ROSSO, { ao: .9, su: 1.08 }); for (const x of [-1, 1]) F.da(mat(x * (R - s / 2),
        -h - .02, 0), mattone(s * 1.03, .78, .55, .05, .03, 1), BIANCO, { ao: .9, su: 1 }); F.da(mat(0, .05, 0), new T.TorusGeometry(.17, .05, 6, 14),
          ACCIAIO); return F; }
function sostegno(F, L, m) { const { h, r, base: [l, w], indietro } = SOSTEGNO, x = PERNO.x - SOSTEGNO.x; F.da(su(m, 0, 0, -indietro), mattone(l, w, .32, .16,
  .05, 2), NOTTE, { ao: .82, su: 1.2 }); L.cil(su(m, 0, .3, 0), r, r, h, 12, ACCIAIO, { ao: .85, su: 1.05 }); L.cil(su(m, .5, PERNO.y, PERNO.z - SOSTEGNO.z,
    0, 0, giro), .08, .08, -x + .9, 10, ACCIAIO, { ao: 1 }); F.da(su(m, 0, PERNO.y - .27, .2), mattone(.56, .7, .54, .1, .05, 2), BLU, { ao: 1, su: 1.1 });
      L.cil(su(m, .34, PERNO.y, .1, 0, 0, -giro), .1, .1, .5, 8, OTTONE); L.da(su(m, .9, PERNO.y, .1), palla(.09, .3, .13, 8, 6), OTTONE); L.da(su(m, x,
        PERNO.y - .1, PERNO.z - SOSTEGNO.z), new T.TorusGeometry(.14, .045, 6, 12).rotateY(giro), OTTONE); }
// La provetta che frizza, inclinata verso la calamita, nel suo sostegno di legno.
function frizza(F, L, V, m) { F.da(m, mattone(1.25, 1.1, .5, .16, .05, 2), LEGNO, { ao: .82, su: 1.05 }); F.da(su(m, .12, .4, 0), mattone(.5, .8, .8, .12,
  .05, 2), scala(LEGNO, .92), { ao: .85 }); provetta(L, V, su(m, .22, .42, 0, 0, 0, .62), LIQUIDI.rosa, FRIZZA, .62); }
function tappoSughero(F, r = .3, h = .55) { F.tornio(null, [[0, 0], [r * .82, 0], [r, h], [r * .9, h + .03], [0, h + .03]], 14, SUGHERO, { ao: .9,
  su: 1.08 }); return F; }
// Il termos dell'azoto: acciaio, spalla tonda, collo stretto e maniglia. La culla lo tiene per i fianchi: l'origine è sull'asse su cui si inclina.
function termos(L, F) { const { r, h } = TERMOS, y = -h * .42; F.tornio(mat(0, y, 0), [[0, 0], [r * .9, 0], [r, .12], [r, .5]], 28, NOTTE, { ao: .85,
  su: 1.2 }); L.tornio(mat(0, y, 0), [[r, .5], [r, h * .66], [r * .86, h * .77], [r * .5, h * .85], [r * .42, h * .9], [r * .42, h * .99], [r * .54, h]], 28,
    ACCIAIO, { ao: .84, su: 1.1 }); F.cil(mat(0, y + h * .3, 0), r * 1.012, r * 1.012, h * .2, 28, CELESTE, { ao: 1, tappo: false }); L.cil(mat(0, y + h *
      .97, 0), r * .4, r * .4, .02, 20, col('#e8fbff')); // un fiocco di neve sulla fascia
 for (let i = 0; i < 6; i++) { const o = mat(0, y + h * .4, r * 1.03, 0, 0, i / 6 * TAU); F.box(su(o, 0, .3, 0), .08, .56, .02, BIANCO); for (const s of [-1,
   1]) F.box(su(o, s * .09, .42, 0, 0, 0, -s * .8), .06, .24, .02, BIANCO); } F.da(mat(0, y, 0), tubo([[-r * .5, h * .82, 0], [-r * 1.25, h * .8, 0], [-r *
     1.45, h * .6, 0], [-r * 1.05, h * .5, 0]], .15, 16, 8), NOTTE, { ao: 1, su: 1.2 }); }
function culla(F, L, m) { const { r, h } = TERMOS, H = h * .42 + .28; F.da(su(m, 0, 0, -.1), mattone(r * 2.9, r * 2.3, .3, .3, .06, 3), BLU, { ao: .82,
  su: 1.08 }); for (const s of [-1, 1]) { F.da(su(m, s * (r + .34), .25, 0), mattone(.36, 1.25, H + .1, .14, .05, 2), BLU, { ao: .85, su: 1.1 }); L.cil(su(m,
    s * (r + .1), H, 0, 0, 0, -s * giro), .3, .3, .6, 16, ACCIAIO, { ao: 1 }); } F.da(su(m, r + .95, .3, 0), mattone(.9, 1.2, 1.2, .16, .06, 2), NOTTE, {
      ao: .85, su: 1.2 }); return H; }
function agitatore(F, L, m) { const { l, alto: a } = AGITATORE; F.da(m, mattone(l, l, a, .5, .04, 5), BIANCO, { ao: 1, su: 1 }); L.da(su(m, 0, a + .004, 0),
  new T.RingGeometry(l * .27, l * .285, 48).rotateX(-giro), CELESTE); L.da(su(m, 0, a + .004, 0), new T.RingGeometry(l * .4, l * .41, 60).rotateX(-giro),
    scala(CELESTE, .9)); for (let i = 0; i < 24; i++) L.box(su(m, 0, a, 0, i / 24 * TAU).multiply(mat(l * .435, 0, 0)), i % 6 ? .12 : .22, .012, .045, BLU); }
function ancoretta(L, { l, r } = ANCORETTA) { L.da(mat(0, r + .02, 0, 0, 0, giro), new T.CapsuleGeometry(r, l - 2 * r, 5, 14), BIANCO, { ao: .85, su: 1.05 });
  L.da(mat(0, r + .02, 0, 0, giro), new T.TorusGeometry(r * 1.02, .05, 6, 18).rotateY(giro).rotateX(giro), scala(BIANCO, .86)); for (const s of [-1,
    1]) L.cil(mat(s * l * .3, r + .02, 0, 0, 0, giro).multiply(mat(0, -.09, 0)), r * 1.03, r * 1.03, .18, 14, s > 0 ? ROSSO : BLU, { ao: 1, tappo: false }); }
function bicchiere(F, L, m) { const { r, h } = BICCHIERE, n = su(m, -h * .5, r * .98, 0, 0, 0, -giro + .16); F.tornio(n, [[0, .02], [r * .74, 0], [r * .76,
  .05], [r, h * .96], [r * 1.05, h], [r * .96, h * .97], [r * .7, .1], [0, .1]], 22, BIANCO, { ao: .8, su: 1.05 }); F.cil(su(n, 0, h * .3, 0), r * .87, r *
    .83, h * .26, 22, LIQUIDI.viola, { ao: 1, tappo: false }); void L; }
function eppendorf(L, V, c) { const { r, l } = LEGGERE.provetta, n = mat(-l / 2, 0, 0, 0, 0, -giro); L.tornio(n, [[0, .02], [r * .4, .08], [r * .84, l * .42],
  [r * .86, l * .74], [0, l * .74]], 12, c, { ao: 1, su: 1.05 }); V.tornio(n, [[0, 0], [r * .5, .06], [r, l * .42], [r, l * .84]], 12, VETRO); L.cil(su(n, 0,
    l * .82, 0), r * 1.22, r * 1.22, l * .13, 14, scala(c, .8), { ao: 1 }); }
function tappoGomma(F, c) { const { r, h } = LEGGERE.tappo; F.tornio(mat(0, -h / 2, 0), [[0, 0], [r * .74, 0], [r * .8, .05], [r * .98, h * .94], [r * .93,
  h], [0, h]], 20, c, { ao: .82, su: 1.15 }); F.cil(mat(0, h / 2, 0), r * .22, r * .22, .015, 10, NERO); }

// --- i cordoli: tappi colorati delle provette, e ogni tanto un puntale di pipetta coricato
const FORME = { tappo: () => { const F = new Fab; F.tornio(null, [[0, 0], [.27, 0], [.3, .05], [.3, .2], [.25, .25], [.12, .25], [.1, .2], [0, .2]], 14,
  VETRO, { ao: .78, su: 1.08 }); for (let i = 0; i < 12; i++) F.box(mat(Math.cos(i / 12 * TAU) * .3, .02, Math.sin(i / 12 * TAU) * .3, -i / 12 * TAU), .035,
    .17, .06, scala(VETRO, .8)); return F.geo(); },
 puntale: () => { const F = new Fab, m = mat(-.42, .13, 0, 0, 0, -giro); F.tornio(m, [[.03, 0], [.05, .02], [.1, .5], [.13, .55], [.14, .84], [.1, .85], [0,
   .7]], 10, VETRO, { ao: .9, su: 1.05 }); return F.geo(); } };
const TINTE = { tappo: ['#ef4a50', '#2f7ff0', '#ffc531', '#23b8ae', '#9a5be0'], puntale: ['#ffd957', '#7fcdf4'] };

// --- il topolino bianco del laboratorio, seduto, con gli occhiali di protezione. L'origine è fra le zampe; guarda verso +x. La testa è a parte: segue la gara.
function topoCorpo(F) { const f = (x, y, z) => fonde(.35, uovo(x + .1, y - .85, z, .82, .9, .72), uovo(x - .18, y - .62, z, .62, .62, .6), salame(x, y, z, [
  .35, .16, .42], [.82, .13, .5], .17), salame(x, y, z, [.35, .16, -.42], [.82, .13, -.5], .17), salame(x, y, z, [.35, 1.05, .42], [.78, .82, .2], .13),
    salame(x, y, z, [.35, 1.05, -.42], [.78, .82, -.2], .13)); F.da(null, pelle(f, [-1.2, -.05, -1], [1.3, 2.0, 1], .13), (x, y, z) => x > .3 && y > .35 &&
      Math.abs(z) < .42 ? col('#fff6f2') : y < .28 && x > .55 ? ROSA : y > .7 && x > .7 ? ROSA : BIANCO, { ao: .8, su: 1.03 }); F.da(null, tubo([[-.75, .3,
        0], [-1.35, .14, .25], [-1.8, .12, .9], [-1.5, .12, 1.6], [-.9, .12, 1.75]], .085, 26, 7), ROSA, { ao: .9 }); }
function topoTesta(F, L) { const f = (x, y, z) => fonde(.25, uovo(x - .05, y, z, .66, .56, .54), uovo(x - .6, y + .12, z, .36, .27, .27)); F.da(null, pelle(f,
  [-.8, -.75, -.7], [1.1, .75, .7], .11), BIANCO, { ao: .84, su: 1.03 }); for (const s of [-1, 1]) { F.da(mat(-.22, .55, s * .5, s * .35, 0, -.1), palla(.12,
    .42, .42, 14, 10), BIANCO, { ao: .9 }); F.da(mat(-.13, .55, s * .5, s * .35, 0, -.1), palla(.08, .32, .32, 12, 8), ROSA); L.da(mat(.56, .2, s * .29),
      palla(.1, .14, .12, 12, 9), NERO, { ao: 1 }); L.da(mat(.64, .26, s * .31), palla(.03, .04, .03, 6, 5), BIANCO); L.da(mat(.66, .2, s * .3, giro - s *
        .32), new T.TorusGeometry(.27, .055, 6, 20), CELESTE); L.da(mat(.4, .22, s * .55, 0, giro), tubo([[.25, 0, 0], [-.1, 0, .02], [-.45, .06, s * -
          .02]].map(([a, b, c]) => [a, c, b]), .045, 6, 5), CELESTE); for (const k of [-1, 0, 1]) F.da(null, tubo([[.86, -.12 + k * .05, s * .16], [1.0, -.1 +
            k * .14, s * .5], [.98, -.1 + k * .2, s * .8]], .014, 5, 4), PIOMBO); } tonda(L, mat(.98, -.04, 0), .1, ROSA, 12); L.da(mat(.7, .22, 0, 0, giro),
            tubo([[0, -.07, 0], [.04, 0, 0], [0, .07, 0]], .05, 4, 5), CELESTE); }
void caso; void tondo; void telo; void VASCA; void PIATTO; void MENTA;
return { scala, su, misto, tonda, BIANCO, PANNA, ACCIAIO, PIOMBO, NOTTE, NERO, GOMMA, BLU, CELESTE, TURCHESE, ARANCIO, ROSSO, GIALLO, OTTONE, AMBRA, SUGHERO,
  ROSA, LEGNO, MENTA, VETRO, LIQUIDI, cifre, becher, beuta, bottiglia, provetta, portaprovette, petri, cilindro, falcon, microscopio, piastra, bilancia,
    bunsen, molecola, occhiali, taccuino, matita, spruzzetta, guanti, peso, scatolaPesi, calamita, sostegno, frizza, tappoSughero, termos, culla, agitatore,
      ancoretta, bicchiere, eppendorf, tappoGomma, FORME, TINTE, topoCorpo, topoTesta };
})();

B.arte = (() => {
const { tela, caso } = A.fab;
const { TAU } = A.forme;
const { lerp } = A.base;
const { P, N, LARGA, aP, lato, fuori, TAGLI, MEZZI, BECHERS, BECHER, BECHERINI, BEUTE, BEUTA, BOTTIGLIE, PORTAPROVETTE, PETRIS, PETRI, MICROSCOPI, PIASTRE,
  BILANCE, FALCONS, CILINDRO, SOSTEGNO, FRIZZA, TERMOS, VASCA, AGITATORE, PESO, FLUIDO, BICCHIERE, PIATTO, TOPO, suTaglio } = B.pista;
// Le tele del laboratorio, disegnate nel browser: il banco, le piastrelle, il ghiaccio, il piatto girevole, e i due veli con la strada e la luce. Nessuna parola: solo
// numeri, quelli della riga graduata che fa da bordo alla strada.
const tondo = (x, X, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fill(); };
// Il piano del banco: resina color menta, con una griglia di puntini ogni cinque centimetri e un filo di grana.
const PASSO = 2.94;
const banco = () => tela(512, 512, (x, w) => { x.fillStyle = '#74a99d'; x.fillRect(0, 0, w, w); for (let i = 0; i < 900; i++) { x.fillStyle = i % 2 ?
  'rgba(255,255,255,.05)' : 'rgba(30,70,66,.045)'; x.beginPath(); x.ellipse(caso() * w, caso() * w, 2 + caso() * 9, 1 + caso() * 4, caso() * 3, 0, TAU);
    x.fill(); } for (const a of [0, .5]) for (const b of [0, .5]) { tondo(x, w * (a + .25), w * (b + .25), 4.4, 'rgba(38,92,86,.34)'); tondo(x, w * (a +
      .25) - .8, w * (b + .25) - .8, 1.7, 'rgba(255,255,255,.4)'); } }, { rep: true });
const piastrelle = () => tela(512, 512, (x, w) => { x.fillStyle = '#b9cdd6'; x.fillRect(0, 0, w, w); const n = 4, q = w / n; for (let i = 0; i < n; i++) for (
  let j = 0; j < n; j++) { const v = 232 + ((i * 7 + j * 5) % 4) * 5, G = x.createLinearGradient(i * q, j * q, i * q + q, j * q + q); G.addColorStop(0,
    `rgb(${v + 8},${v + 10},${v + 10})`); G.addColorStop(1, `rgb(${v - 10},${v - 2},${v + 2})`); x.fillStyle = G; x.beginPath(); x.roundRect(i * q + 3, j *
      q + 3, q - 6, q - 6, 7); x.fill(); } }, { rep: true });
const pavimento = () => tela(512, 512, (x, w) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = (i + j) % 2 ?
  '#56708a' : '#4a6179'; x.fillRect(i * w / 2, j * w / 2, w / 2, w / 2); } for (let i = 0; i < 500; i++) tondo(x, caso() * w, caso() * w, 1 + caso() * 2.6,
    i % 2 ? 'rgba(255,255,255,.09)' : 'rgba(20,30,50,.12)'); }, { rep: true });
// Il ghiaccio: bianco e azzurro, con le crepe e la brina ai bordi. La tela è lunga quanto la vaschetta.
const ghiaccio = () => tela(1024, 256, (x, w, h) => { const G = x.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#f4fcff'); G.addColorStop(.2,
  '#bfe9fa'); G.addColorStop(.5, '#a5dff6'); G.addColorStop(.8, '#bfe9fa'); G.addColorStop(1, '#f4fcff'); x.fillStyle = G; x.fillRect(0, 0, w, h); for (
    let i = 0; i < 26; i++) { let X = caso() * w, Y = caso() * h, a = caso() * TAU; x.strokeStyle = i % 3 ? 'rgba(255,255,255,.75)' : 'rgba(70,150,196,.4)';
      x.lineWidth = i % 3 ? 2.6 : 2; x.beginPath(); x.moveTo(X, Y); for (let k = 0; k < 7; k++) { a += (caso() - .5) * 1.1; X += Math.cos(a) * 26;
        Y += Math.sin(a) * 20; x.lineTo(X, Y); } x.stroke(); } for (let i = 0; i < 420; i++) { const Y = caso() < .5 ? caso() ** 2 * h * .3 : h - caso(
          ) ** 2 * h * .3; tondo(x, caso() * w, Y, 1 + caso() * 5, 'rgba(255,255,255,.6)'); } });
// Il piatto girevole: otto spicchi di due azzurri e un giro di puntini colorati, così si vede da che parte gira.
const disco = () => tela(512, 512, (x, w) => { const o = w / 2, C = ['#e9f6fb', '#8fd0ea']; x.translate(o, o); for (let i = 0; i < 8; i++) { x.fillStyle = C[
  i % 2]; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, o, i / 8 * TAU, (i + 1) / 8 * TAU); x.fill(); } x.lineWidth = 12; x.strokeStyle = '#3f8fb8'; x.beginPath(
    ); x.arc(0, 0, o - 7, 0, TAU); x.stroke(); x.lineWidth = 5; for (const r of [.36, .68]) { x.strokeStyle = 'rgba(40,110,150,.5)'; x.beginPath(); x.arc(0,
      0, o * r, 0, TAU); x.stroke(); } const D = ['#ff5a8c', '#ffc531', '#7a4be0', '#35c46a']; for (let i = 0; i < 16; i++) { const g = i / 16 * TAU; tondo(x,
        Math.cos(g) * o * .83, Math.sin(g) * o * .83, 14, D[i % 4]); } tondo(x, 0, 0, 34, '#3f8fb8'); tondo(x, 0, 0, 20, '#e9f6fb'); });
// Le cifre della riga graduata, a tratti dritti come quelle dei display.
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' }, TR = { a: [0, 0, 1, 0],
  b: [1, 0, 1, 1], c: [1, 1, 1, 2], d: [0, 2, 1, 2], e: [0, 1, 0, 2], f: [0, 0, 0, 1], g: [0, 1, 1, 1] };
function numero(x, n, X, Z, a, h) { const t = String(n), l = h * .5; x.save(); x.translate(X, Z); x.rotate(a); x.translate(-t.length * l * .7 + l * .2,
  -h / 2); for (const q of t) { x.beginPath(); for (const g of SEG[q]) { const [a0, b0, a1, b1] = TR[g]; x.moveTo(a0 * l, b0 * h / 2); x.lineTo(a1 * l, b1 *
    h / 2); } x.stroke(); x.translate(l * 1.4, 0); } x.restore(); }
// Il velo dipinto: traguardo, riga graduata ai bordi, strisciate, ombre morbide, e la luce colorata che passa dai liquidi e cade sul banco.
const VELO = { x0: 0, z0: -1, x1: 90, z1: 64 };
const velo = () => { const k = 21, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = x.lineCap = 'round'; const B = 'rgba(252,255,255,.95)';
 for (const s of [1, -1]) { let d = 0, da = null, tacca = 0; x.strokeStyle = B; x.lineWidth = .085; x.beginPath(); for (let i = 0; i <= N; i++) { const q =
   lato(P[i % N], s * LARGA); if (fuori(q.x, q.z) > -.06) { if (da) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); da = q; } else da = null; } x.stroke();
  // le tacche verso l'interno: una ogni due centimetri, più lunga ogni dieci, e il numero ogni venti
  da = null; for (let i = 0; i <= N; i++) { const p = P[i % N], q = lato(p, s * LARGA); if (da) d += Math.hypot(q.x - da.x, q.z - da.z); da = q; while (d >=
    tacca * .588) { const g = tacca % 5 === 0, l = g ? .42 : .2; if (tacca && fuori(q.x, q.z) > -.06) { x.lineWidth = g ? .075 : .05; x.beginPath(); x.moveTo(
      q.x, q.z); const e = lato(p, s * (LARGA - l)); x.lineTo(e.x, e.z); x.stroke(); if (s < 0 && tacca % 10 === 0 && Math.abs(p.k) < .2) { x.lineWidth =
        .095; x.strokeStyle = 'rgba(252,255,255,.72)'; const n = lato(p, s * (LARGA - 1)); numero(x, tacca * 2, n.x, n.z, p.a + (Math.cos(p.a) < -.2 ?
          Math.PI : 0), .72); x.strokeStyle = B; } } tacca++; } } }
 // i due passaggi corti: tratteggio più sottile
 [0].forEach(j => { for (const s of [1, -1]) { let c = 0, da = null; x.lineWidth = .07; x.strokeStyle = 'rgba(252,255,255,.8)'; TAGLI[j].forEach(p => {
   const q = { x: p.x - Math.sin(p.a) * MEZZI[j] * s, z: p.z + Math.cos(p.a) * MEZZI[j] * s }, d = da ? Math.hypot(q.x - da.x, q.z - da.z) : 0; c += d; if (
     da && c % .8 < .46 && fuori(q.x, q.z) > .15) { x.beginPath(); x.moveTo(da.x, da.z); x.lineTo(q.x, q.z); x.stroke(); } da = q; }); } });
 { const p = aP(0), c = Math.cos(p.a), s = Math.sin(p.a), n = 12, q = LARGA * 2 / n; for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) { x.fillStyle = (
   i + j) % 2 ? '#1d2433' : '#fbfdfd'; x.beginPath(); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const U = (i + u - 1) * q, V = (j + v) * q -
     LARGA; x.lineTo(p.x + U * c - V * s, p.z + U * s + V * c); } x.closePath(); x.fill(); } }
 for (let j = 0; j < 52; j++) { const i0 = Math.floor(caso() * N), v = (caso() - .5) * 2.6, n = 24 + caso() * 60 | 0; if (Math.abs(P[i0].k) < .035 && caso() <
   .75) continue; for (const d of [-.28, .28]) { x.strokeStyle = `rgba(26,48,54,${.06 + caso() * .07})`; x.lineWidth = .13; x.beginPath(); for (let i = 0; i <
     n; i++) { const q = lato(P[(i0 + i) % N], v + d + Math.sin(i / n * 3) * .3); i ? x.lineTo(q.x, q.z) : x.moveTo(q.x, q.z); } x.stroke(); } }
 const ombra = (o, a, b, g = 0, f = .4, c = '16,42,48') => { const G = x.createRadialGradient(0, 0, .45, 0, 0, 1); G.addColorStop(0, `rgba(${c},${f})`);
   G.addColorStop(1, `rgba(${c},0)`); x.save(); x.translate(o.x, o.z); x.rotate(g); x.scale(a, b); x.fillStyle = G; x.fillRect(-1, -1, 2, 2); x.restore(); };
 // la luce entra da sinistra: ogni liquido lascia sul banco, alla sua destra, una macchia del suo colore con il cuore chiaro
 const C = { ciano: '30,206,224', arancio: '255,132,52', viola: '134,72,232', verde: '142,224,48', rosa: '255,84,156', giallo: '255,210,60',
   ambra: '206,116,30' }; const riflesso = (o, c, l, w) => { const g = .42, X = o.x + Math.cos(g) * l * .82, Z = o.z + Math.sin(g) * l * .82; for (const [e,
     f, q] of [[1, .5, c], [.62, .42, c], [.3, .5, 'bianco']]) { const Q = x.createRadialGradient(0, 0, 0, 0, 0, 1), v = q === 'bianco' ? '255,255,250' : C[
       q]; Q.addColorStop(0, `rgba(${v},${f})`); Q.addColorStop(.55, `rgba(${v},${f * .6})`); Q.addColorStop(1, `rgba(${v},0)`); x.save(); x.translate(X, Z);
         x.rotate(g); x.scale(l * e, w * e); x.fillStyle = Q; x.fillRect(-1, -1, 2, 2); x.restore(); } };
 for (const o of BEUTE) riflesso(o, o.c, 2.9, 1.25); for (const o of BECHERS) riflesso(o, o.c, o.p ? 1.6 : 2.5, o.p ? .7 : 1.05); for (
   const o of BOTTIGLIE) riflesso(o, 'ambra', 1.9, .75); for (const o of PORTAPROVETTE) ['rosa', 'ciano', 'giallo', 'viola'].forEach((c, i) => riflesso({
     x: o.x + Math.cos(o.a) * (i - 1.5) * .95 + .5, z: o.z + Math.sin(o.a) * (i - 1.5) * .95 + .7 }, c, 1.5, .34));
 for (const o of BEUTE) ombra(o, BEUTA.r * 1.35, BEUTA.r * 1.35, 0, .42); for (const o of BECHERS) { const r = (o.p ? BECHERINI : BECHER).r * 1.45; ombra(o,
   r, r, 0, .42); } for (const o of BOTTIGLIE) ombra(o, 1.25, 1.25, 0, .46); for (const o of PORTAPROVETTE) ombra(o, 2.9, 1.75, o.a, .46); for (
     const o of PETRIS) ombra(o, PETRI.r * 1.25, PETRI.r * 1.25, 0, .34); for (const o of MICROSCOPI) ombra(o, 4.2, 5.2, o.a, .5); for (
       const o of PIASTRE) ombra(o, 3.3, 3.9, o.a, .5); for (const o of BILANCE) ombra(o, 3.6, 4.5, o.a, .5); for (const o of FALCONS) ombra(o, 2.3, .8, o.a,
         .42);
 ombra(CILINDRO, 3.6, 3.6, 0, .42); ombra(SOSTEGNO, 1.8, 1.2, 0, .46); ombra(FRIZZA, 1.2, 1.1, 0, .44); ombra(TERMOS, 3.3, 2.9, TERMOS.a, .5); ombra(PESO,
   1.35, 1.35, 0, .55); ombra(BICCHIERE, 1.5, 1.1, BICCHIERE.a, .4); ombra(TOPO, 1.9, 1.7, 0, .4); ombra(AGITATORE, 2.75, 2.75, AGITATORE.a, .3);
 { const o = VASCA; ombra({ x: (o.x0 + o.x1) / 2, z: (o.z0 + o.z1) / 2 }, o.l * .6, 1.9, o.a, .34); }
 // la scia di fluido dal bicchiere alla pozza
 { const A = suTaglio(0, .5); void A; const a = BICCHIERE, b = FLUIDO; x.strokeStyle = 'rgba(178,132,240,.95)'; x.lineWidth = .85; x.beginPath(); x.moveTo(
   a.x + Math.cos(a.a) * .8, a.z + Math.sin(a.a) * .8); x.quadraticCurveTo(a.x - 1.5, a.z - .5, b.x + b.rx * .62, b.z + b.rz * .3); x.stroke();
     x.strokeStyle = 'rgba(214,184,255,.8)'; x.lineWidth = .3; x.stroke(); }
 ombra(PIATTO, PIATTO.r * 1.12, PIATTO.r * 1.12, 0, .5);
 }, { srgb: false }); t.premultiplyAlpha = true; return t; };
// Il velo della luce: rosso = la strada, verde = quanta luce arriva. Tre finestre disegnano sul banco le loro strisce oblique, con l'ombra dei montanti.
const LUCE = { x0: -4, z0: -6, x1: 94, z1: 68 };
const luce = () => { const k = 8, W = Math.round((LUCE.x1 - LUCE.x0) * k), H = Math.round((LUCE.z1 - LUCE.z0) * k), t = tela(W, H, x => { x.fillStyle =
  'rgb(0,128,0)'; x.fillRect(0, 0, W, H); x.setTransform(k, 0, 0, k, -LUCE.x0 * k, -LUCE.z0 * k); x.globalCompositeOperation = 'lighter'; x.lineJoin =
    x.lineCap = 'round';
 for (const [w, a] of [[1.06, .14], [1.03, .22], [1, .3], [.97, .22], [.94, .12]]) { x.fillStyle = `rgba(255,0,0,${a})`; x.beginPath(); for (const s of [w,
   -w]) { P.forEach((p, i) => { const q = lato(p, p.w * s); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); } x.fill('evenodd'); }
 for (const [w, a] of [[1.12, .2], [1, .28], [.86, .24]]) { x.strokeStyle = `rgba(255,0,0,${a})`; x.lineWidth = MEZZI[0] * 2 * w; x.beginPath(); TAGLI[
   0].forEach((q, i) => i ? x.lineTo(q.x, q.z) : x.moveTo(q.x, q.z)); x.stroke(); }
 const G = [.62, .78]; for (const X0 of [-14, 14, 42, 70]) for (const m of [0, 1]) for (const [e, a] of [[.5, .16], [.2, .2], [0, .22]]) { x.fillStyle =
   `rgba(0,190,0,${a})`; x.beginPath(); for (const [u, v] of [[m * 8.6 - e, -6], [m * 8.6 + 7.4 + e, -6], [m * 8.6 + 7.4 + e, 72], [m * 8.6 - e,
     72]]) x.lineTo(X0 + u + v * G[0], v * G[1] + 8); x.closePath(); x.fill(); } }, { srgb: false }); return t; };
void lerp;
return { PASSO, banco, piastrelle, pavimento, ghiaccio, disco, VELO, velo, LUCE, luce };
})();

B.cordoli = (() => {
const { generatore } = A.base;
const { stendi } = A.bordo;
const { P, N, fuori, daTaglio, inVasca, MEZZI, VASCA, AGITATORE } = B.pista;
const { TINTE } = B.pezzi;
// Il bordo della strada: tappi colorati delle provette per quattro quinti, il resto puntali di pipetta. Dove si entra e si esce dai due passaggi corti, sulla
// piastra dell'agitatore e dove gira il piatto non c'è niente.
const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * p.w * s, z = p.z + p.nz * p.w * s; return { x, z, p, t: p.i / N, s, libero: fuori(x, z) > -
  .03 }; }));
const occupato = q => { const v = inVasca(q.x, q.z); return daTaglio(0, q.x, q.z).d < MEZZI[0] + .55 || daTaglio(1, q.x, q.z).d < MEZZI[1] + .75 || Math.abs(
  v.v) < VASCA.w / 2 + .4 && v.u > -VASCA.scivolo - .4 && v.u < VASCA.l + VASCA.scivolo + .4 || Math.hypot(q.x - AGITATORE.x, q.z - AGITATORE.z) < 3.1; };
function posaCordoli() {
 const caso = generatore(97), pezzi = []; let c0 = -1; stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => { if (occupato(q)) return null; const u =
   caso(), v = caso(), altro = k % 5 === 3, L = altro ? TINTE.puntale : TINTE.tappo; let c = Math.floor(v * L.length); if (!altro && c === c0) c = (c +
     1) % L.length; if (!altro) c0 = c;
  return { tipo: altro ? 'puntale' : 'tappo', porta: false, ry: altro ? -q.p.a + (u - .5) * .7 + (v > .5 ? Math.PI : 0) : u * 6.3, s: .96 + v * .12, c: L[c],
    k: 1 }; }, pezzi);
 for (const o of pezzi) { o.y = 0; o.alza = 0; } return { pezzi };
}
return { RIGHE, posaCordoli };
})();

B.mosse = (() => {
const { Fab, col, mat, sfuma } = A.fab;
const { smooth, lerp, clamp, mod, adiff, generatore } = A.base;
const { TAU, palla } = A.forme;
const { Macchia } = A.liquidi;
const { BIGLIE, BIGLIA, PERNO, CALAMITA, SOSTEGNO, FRIZZA, VASCA, TERMOS, AGITATORE, ANCORETTA, PIATTO, FLUIDO, SPARSI, LEGGERE, CILINDRO, TOPO, PIASTRE,
  BECHERS, BECHER, suGhiaccio, suTaglio, terreno, presso } = B.pista;
const K = B.pezzi;
const Arte = B.arte;
// Le cose che si muovono in laboratorio: la calamita che si porta via le biglie, l'azoto che gela la vaschetta, l'ancoretta e il piatto che girano, il fluido, le cose
// leggere, il topolino che segue la gara, il dentifricio dell'elefante all'ultimo giro. Qui solo aspetto: quando e dove lo decide la gara (`stato.js` legge).
const { su, LIQUIDI, BIANCO, ACCIAIO, ROSA } = K, giro = Math.PI / 2;
const nuovo = (W, F, m, padre = W.S) => { const q = new T.Mesh(F.geo ? F.geo() : F, m); q.castShadow = q.receiveShadow = true; padre.add(q); return q; };
// --- la calamita. Secondi da quando comincia: il tappo salta, la colpisce, lei si stacca dall'asta, oscilla sopra le biglie, che le saltano addosso, e torna a
// sbattere sull'asta. Da `fine` il passaggio è libero.
const PRENDE = { salta: .1, stacca: .26, sopra: .98, torna: 1.72, fine: 1.1 };
const LUNGA = CALAMITA.filo + CALAMITA.h, STA = 1.049, VA = -.886;
function calamita(t) { // angolo del filo, e di quanto la calamita gira su se stessa per appoggiarsi all'asta
 if (t == null || t < PRENDE.stacca) return { a: STA, piega: -STA + .02, tocca: 1 }; if (t < PRENDE.sopra) { const k = (t - PRENDE.stacca) / (PRENDE.sopra -
   PRENDE.stacca); return { a: lerp(STA, VA, .5 - .5 * Math.cos(k * Math.PI)), piega: (-STA + .02) * (1 - smooth(k * 3)) + .22 * Math.sin(k * 7) * (1 - k),
     tocca: 0 }; }
 const k = clamp((t - PRENDE.sopra) / (PRENDE.torna - PRENDE.sopra), 0, 1), dopo = Math.max(0, t - PRENDE.torna); return { a: lerp(VA, STA, .5 - .5 *
   Math.cos(k * Math.PI)) - .035 * Math.exp(-dopo * 5) * Math.abs(Math.sin(dopo * 17)), piega: (-STA + .02) * smooth((k - .72) / .28), tocca: k >= 1 ? 1 : 0 };
}
const polo = (t, u = 0, v = 0, y = 0) => { const q = calamita(t), sx = Math.sin(q.a), cx = Math.cos(q.a), X = PERNO.x + sx * CALAMITA.filo, Y = PERNO.y - .1 -
  cx * CALAMITA.filo, g = q.a + q.piega, a = Math.sin(g), b = Math.cos(g), d = CALAMITA.h + y; return { x: X + a * d + b * u, y: Y - b * d + a * u,
    z: PERNO.z + v, g }; };
const POSTI = BIGLIE.map((_, i) => { const s = i % 2 ? 1 : -1, k = i >> 1; return { u: s * (CALAMITA.l / 2 - .33) + [0, .3, -.3, .12, -.2, .28, -.05][k], v: [
  .05, -.3, .32, .4, -.42, .02, .1][k], y: [.38, .42, .4, .95, .98, 1.0][k] ?? .5 }; }).map((q, i) => i === 12 ? { u: 0, v: .1, y: .52 } : q);
function biglia(i, t) { const o = BIGLIE[i], da = PRENDE.sopra - .24 + (i % 7) * .028, k = t == null ? 0 : clamp((t - da) / .17, 0, 1); if (!k) return {
  x: o.x, y: BIGLIA + o.y, z: o.z }; const p = POSTI[i], q = polo(t, p.u, p.v, p.y - .1), e = k * k; return { x: lerp(o.x, q.x, e), y: lerp(BIGLIA + o.y, q.y,
    e), z: lerp(o.z, q.z, e) }; }
// --- l'azoto. Secondi da quando comincia: il termos si inclina, versa, il ghiaccio si allarga dal punto in cui cade fino ai due capi. Da `fine` si passa.
const GELA = { piega: .75, versa: .6, allarga: [.85, 2.15], fine: 2.2, smette: 2.5, torna: 4.4 };
const ANGOLO = 1.36, inclina = t => t == null ? 0 : ANGOLO * smooth(t / GELA.piega) * (1 - .94 * smooth((t - GELA.smette - .4) / 1.5));
const gelo = t => t == null ? 0 : smooth((t - GELA.allarga[0]) / (GELA.allarga[1] - GELA.allarga[0]));
const GETTO = 9, SPARGE = 16, FUMI = GETTO + SPARGE + 6, BOLLE = 230;
// Il ghiaccio, metà per volta: dal punto in cui cade l'azoto verso un capo, `verso` = 1 a sinistra, -1 a destra. Si allarga scalandolo.
function mezzoGhiaccio(verso) {
 const o = VASCA, cade = TERMOS.versa, u0 = o.l * (cade - o.da) / (o.a1 - o.da), l = verso > 0 ? o.l + o.scivolo - u0 : u0 + o.scivolo, nu = 40, nv = 8, p = [
   ], uv = [], ix = [], c = Math.cos(o.a), s = Math.sin(o.a);
 for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const d = l * i / nu, u = u0 + verso * d, w = (o.w / 2) * (u < 0 || u > o.l ? .82 - .1 *
   Math.sin(i * 1.7) : 1), v = lerp(-w, w, j / nv), x = o.x0 + c * u - s * v, z = o.z0 + s * u + c * v, orlo = Math.abs(j / nv * 2 - 1); p.push(verso * d,
     Math.max(.012, suGhiaccio(x, z) * (1 - .06 * orlo ** 4)) + .012 * Math.sin(u * 2.3) * (1 - orlo), v); uv.push((u + o.scivolo) / (o.l + 2 * o.scivolo),
       j / nv); }
 for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; if (verso > 0) ix.push(a, a + 1, b, b, a + 1, b + 1);
   else ix.push(a, b, a + 1, b, b + 1, a + 1); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
   g.setIndex(ix); g.computeVertexNormals(); return { g, u0 };
}
function prepara(W) {
 const luc = W.mat.lucido, opa = W.mat.opaco, cro = W.mat.cromo, caso = generatore(83), vetro = W.vetro;
 // --- la calamita con il filo, le biglie, il tappo che salta e le bollicine nella provetta
 { const g = W.cala = new T.Group(); W.S.add(g); nuovo(W, K.calamita(), luc, g); const f = new Fab; f.cil(mat(0, -1, 0), .03, .03, 1, 5, BIANCO); W.filo =
   nuovo(W, f, opa); }
 W.biglie = new T.InstancedMesh(palla(BIGLIA, BIGLIA, BIGLIA, 14, 10), new T.MeshStandardMaterial({ color: '#cfd9e0', metalness: .92, roughness: .2,
   envMapIntensity: 1.25 }), BIGLIE.length); W.biglie.castShadow = W.biglie.receiveShadow = true; W.biglie.frustumCulled = false; W.S.add(W.biglie);
 W.sughero = nuovo(W, K.tappoSughero(new Fab, .27, .46), opa);
 // --- il termos sulla sua culla
 { const F = new Fab, L = new Fab, g = W.termos = new T.Group(); K.termos(L, F); nuovo(W, L, luc, g); nuovo(W, F, opa, g); g.rotation.order = 'YXZ'; W.S.add(
   g); }
 // --- l'acqua nella vaschetta e il ghiaccio
 { const o = VASCA, c = Math.cos(o.a), s = Math.sin(o.a); W.acqua = nuovo(W, new T.PlaneGeometry(o.l, o.w, 40, 6).rotateX(-giro), new T.MeshPhysicalMaterial({
   color: '#2fa8e0', transparent: true, opacity: .74, roughness: .06, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.1, depthWrite: false }));
     W.acqua.position.set(o.x0 + c * o.l / 2, o.acqua, o.z0 + s * o.l / 2); W.acqua.rotation.y = -o.a; W.acqua.castShadow = false; W.acqua.renderOrder = 2;
  const t = Arte.ghiaccio(), m = new T.MeshPhysicalMaterial({ map: t, roughness: .22, clearcoat: .8, clearcoatRoughness: .16, envMapIntensity: .8,
    side: T.DoubleSide }); W.ghiaccio = [1, -1].map(v => { const { g, u0 } = mezzoGhiaccio(v), q = nuovo(W, g, m); q.position.set(o.x0 + c * u0, 0, o.z0 + s *
      u0); q.rotation.y = -o.a; q.castShadow = false; q.verso = v; return q; }); }
 { const t = sfuma('tondo'); W.fumi = Array.from({ length: FUMI }, (_, i) => { const q = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({
   map: t, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false })); q.rotation.x = -.7; q.renderOrder = 40; q.visible = false; W.S.add(q);
     return { q, a: caso(), b: caso(), c: caso(), i }; }); }
 // --- l'ancoretta, con l'alone di quando gira; il piatto girevole con il suo anello
 { const F = new Fab; K.ancoretta(F); W.anco = nuovo(W, F, luc); W.anco.position.set(AGITATORE.x, AGITATORE.alto, AGITATORE.z); }
 { const m = new T.MeshStandardMaterial({ map: Arte.disco(), roughness: .34, envMapIntensity: .7 }); W.piatto = nuovo(W, new T.CircleGeometry(PIATTO.r - .06,
   64).rotateX(-giro), m); W.piatto.position.set(PIATTO.x, .022, PIATTO.z); W.piatto.castShadow = false; const q = nuovo(W, new T.RingGeometry(PIATTO.r - .07,
     PIATTO.r + .1, 64).rotateX(-giro), new T.MeshStandardMaterial({ color: '#8fa3b0', metalness: .7, roughness: .3 })); q.position.set(PIATTO.x, .026,
       PIATTO.z); q.castShadow = false; }
 // --- il fluido: una pozza lucida, che si increspa dove passano le auto
 W.fluido = new Macchia(W.S, new T.MeshPhysicalMaterial({ color: '#a673ee', roughness: .2, clearcoat: .9, clearcoatRoughness: .1, envMapIntensity: .7 }), {
   onde: .1, spesso: .075, alza: .012, giri: 9, quota: () => 0 }); W.fluido.stendi({ ...FLUIDO, i: 2 }, FLUIDO.rx, FLUIDO.rz); W.fluido.m.castShadow = false;
 W.onde = Array.from({ length: 8 }, () => { const q = new T.Mesh(new T.RingGeometry(.78, 1, 6).rotateX(-giro), new T.MeshBasicMaterial({ color: '#ffffff',
   transparent: true, opacity: 0, depthWrite: false })); q.renderOrder = 6; q.visible = false; W.S.add(q); return { q, t: 9, forte: 0 }; }); W.ondaN = 0;
 // --- le cose leggere
 W.leggere = SPARSI.map(o => { const g = new T.Group(); W.S.add(g); if (o.tipo === 'provetta') { const L = new Fab, V = new Fab; K.eppendorf(L, V, [
   LIQUIDI.rosa, LIQUIDI.ciano][o.c]); nuovo(W, L, luc, g); const v = nuovo(W, V, vetro, g); v.castShadow = false; } else { const F = new Fab; K.tappoGomma(F,
     [col('#d2433f'), col('#3a4660')][o.c]); nuovo(W, F, opa, g); } return { g, o, giu: 0 }; });
 // --- il topolino
 { const g = W.topo = new T.Group(), F = new Fab, t = new Fab, L = new Fab; K.topoCorpo(F); nuovo(W, F, opa, g); W.testa = new T.Group(); K.topoTesta(t, L);
   nuovo(W, t, opa, W.testa); nuovo(W, L, luc, W.testa); W.testa.position.set(.12, 2.02, 0); W.testa.rotation.order = 'YXZ'; g.add(W.testa); g.position.set(
     TOPO.x, 0, TOPO.z); g.rotation.y = -TOPO.a; g.scale.setScalar(1.08); W.S.add(g); }
 // --- la schiuma dell'ultimo giro: palline a tre strisce di colore. Ognuna esce dal cilindro, sale, ricade di lato e si posa.
 { const g = palla(1, .86, 1, 9, 7), m = W.schiuma = new T.InstancedMesh(g, new T.MeshStandardMaterial({ roughness: .8, envMapIntensity: .5 }), BOLLE), C = [
   '#ff8fc0', '#fffafd', '#7fd3f7', '#fffafd'].map(c => new T.Color(c)); for (let i = 0; i < BOLLE; i++) m.setColorAt(i, C[i % 4]); m.castShadow = true;
     m.frustumCulled = false; m.visible = false; W.S.add(m);
  W.bolle = Array.from({ length: BOLLE }, (_, i) => { const a = i * 2.39996 + (caso() - .5) * .5, k = i / BOLLE, r = 2.3 * Math.sqrt(caso()) * (.45 + .55 *
    k) + .3; return { a, r, da: .25 + i * .021, y: .24 + Math.max(0, 1.7 - r * .72) * k * 1.5, s: .3 + caso() * .2, su: 1.1 + caso() * 1.5 }; }); }
 // --- la fiammella del becco Bunsen
 void ACCIAIO; void ROSA; void su; void SOSTEGNO; void FRIZZA; nuova(W);
}
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3(), ASSE = new T.Vector3(), Q2 = new T.Quaternion();
function nuova(W) { for (const q of W.leggere ?? []) q.giu = 0; for (const o of W.onde ?? []) { o.t = 9; o.q.visible = false; } W.guarda = 0; W.ombre ??= {};
  W.schizzo = null; }
function onda(W, x, z, forte) { const o = W.onde[W.ondaN++ % W.onde.length]; o.t = 0; o.forte = forte; o.q.position.set(x, .11, z); o.q.material.color.set(
  forte ? '#ffffff' : '#6b3fb0'); }
function muovi(W, g, dt, t, app) {
 // la calamita e le biglie
 { const c = calamita(g.apre), C = W.cala, X = PERNO.x + Math.sin(c.a) * CALAMITA.filo, Y = PERNO.y - .1 - Math.cos(c.a) * CALAMITA.filo; C.position.set(X, Y,
   PERNO.z); C.rotation.z = c.a + c.piega; W.filo.position.set(PERNO.x, PERNO.y - .1, PERNO.z); W.filo.rotation.z = c.a; W.filo.scale.set(1, CALAMITA.filo, 1);
  BIGLIE.forEach((_, i) => { const b = biglia(i, g.apre); M.makeTranslation(b.x, b.y, b.z); W.biglie.setMatrixAt(i, M); });
    W.biglie.instanceMatrix.needsUpdate = true;
  const b = FRIZZA, m = b.h, s = .62, bx = b.x + .22 * Math.cos(b.a) - 0, base = presso(b, .22, 0, -b.a); void bx; const cima = { x: base.x - Math.sin(s) *
    m * Math.cos(-b.a + Math.PI) * -1, y: .42 + Math.cos(s) * m, z: base.z }; const k = g.apre == null ? 0 : clamp((g.apre - PRENDE.salta) / .16, 0, 1), giu =
      g.apre == null ? 0 : clamp((g.apre - .26) / .5, 0, 1), p = polo(0, CALAMITA.l / 2 + .2, 0, -1), q = W.sughero;
  if (!k) q.position.set(cima.x, cima.y - .12 + .02 * Math.sin(t * 23) * (g.apre == null ? 1 : 3), cima.z); else q.position.set(lerp(lerp(cima.x, p.x, k),
    54.6, giu), Math.max(.27, lerp(lerp(cima.y, p.y, k), .27, giu * giu) + 1.4 * Math.sin(Math.PI * giu)), lerp(lerp(cima.z, p.z, k), 42.9, giu));
      q.rotation.set(giu * 9, 0, giu ? giro * giu : s); }
 // l'ancoretta e il piatto girano sempre
 W.anco.rotation.y = -ANCORETTA.gira * (g.t ?? 0); W.piatto.rotation.y = -PIATTO.gira * (g.t ?? 0);
 // il termos si inclina e versa; il ghiaccio si allarga; il fumo bianco scende e corre sul banco
 { const a = inclina(g.gela), o = TERMOS, alto = o.h * .42 + .28; W.termos.position.set(o.x, alto, o.z); W.termos.rotation.set(a, -o.a + Math.PI, 0);
   const k = gelo(g.gela); for (const q of W.ghiaccio) { q.visible = k > .002; q.scale.x = Math.max(.002, k); } W.acqua.visible = !(g.gela > GELA.fine + .1);
     W.acqua.position.y = VASCA.acqua + .008 * Math.sin(t * 2.1);
  const c = suTaglio(1, o.versa), e = g.gela, forte = e == null ? 0 : smooth((e - GELA.versa) / .3) * (1 - smooth((e - 2.3) / 1.5)), versa = e == null ?
    0 : smooth((e - GELA.versa) / .15) * (1 - smooth((e - GELA.smette) / .4)), bocca = { x: lerp(o.x, c.x, .62), y: 3.3, z: lerp(o.z, c.z, .62) };
  for (const f of W.fumi) { const m = f.q, seme = f.i / FUMI; let x, y, z, s, a0; if (f.i < GETTO) { // il getto, dalla bocca alla vaschetta
     const u = mod(t * 2.6 + seme * 7.3, 1); x = lerp(bocca.x, c.x, u) + (f.a - .5) * .5; y = lerp(bocca.y, .4, u * u); z = lerp(bocca.z, c.z, u) + (f.b -
       .5) * .4; s = .9 + u * 1.3; a0 = versa * .85; } else if (f.i < GETTO + SPARGE) { // il fumo che corre lungo la vaschetta e si allarga
     const u = mod(t * .42 + f.a, 1), d = (f.i % 2 ? 1 : -1) * u * (3 + 5.5 * f.b), n = (f.c - .5) * (1.2 + 3.6 * u), A = VASCA.a; x = c.x + Math.cos(A) * d -
       Math.sin(A) * n; z = c.z + Math.sin(A) * d + Math.cos(A) * n; y = .45 + .3 * u; s = 1.3 + 2.4 * u; a0 = forte * .38 * Math.sin(Math.PI * u); } else {
         // un filo di vapore sale sempre dal becher sulla piastra
     const u = mod(t * .33 + seme * 5, 1), w = PIASTRE[0]; x = w.x + Math.sin(u * 5 + f.a * 6) * .5; z = w.z - .9; y = 4.4 + u * 3.4; s = .6 + u * 1.6; a0 =
       .34 * Math.sin(Math.PI * u); } m.visible = a0 > .01; if (!m.visible) continue; m.position.set(x, y, z); m.scale.setScalar(s); m.material.opacity = a0;
         } W.quantiFumi = GETTO + SPARGE; }
 // il fluido: un anello dove passa un'auto, bianco e netto se corre, scuro e lento se affonda
 for (const o of W.onde) { o.t += dt; const k = o.t / (o.forte ? .5 : 1.1); o.q.visible = k < 1; if (k < 1) { o.q.scale.setScalar((o.forte ? .5 : .35) + k * (
   o.forte ? 1.3 : .8)); o.q.material.opacity = (o.forte ? .7 : .55) * (1 - k); } }
 // le provettine rotolano; i tappi stanno in piedi finché qualcuno non li urta, poi si coricano e rotolano
 W.leggere.forEach((q, i) => { const o = q.o, s = g.sparsi?.[i] ?? { ...o, giro: 0, via: false }, L = LEGGERE[o.tipo], y0 = terreno(s.x, s.z); ASSE.set(
   Math.cos(s.a), 0, Math.sin(s.a)); if (o.tipo === 'provetta') { q.g.position.set(s.x, y0 + L.r * 1.22, s.z); q.g.quaternion.setFromAxisAngle(ASSE,
     s.giro ?? 0).multiply(Q.setFromAxisAngle(S.set(0, 1, 0), -s.a)); return; }
  q.giu += ((s.via ? 1 : 0) - q.giu) * Math.min(1, dt * 14); const k = smooth(q.giu); q.g.position.set(s.x, y0 + lerp(L.h / 2, L.r * .97, k), s.z);
    Q2.setFromAxisAngle(ASSE, s.giro ?? 0).multiply(Q.setFromAxisAngle(S.set(0, 1, 0), -s.a)).multiply(Q.setFromAxisAngle(V.set(0, 0, 1), -giro * k));
      q.g.quaternion.copy(Q2); });
 // il topolino: gira la testa dietro all'auto di chi gioca, muove il naso, e ogni tanto guarda in su
 { const c = g.cars?.[g.io ?? 0]; let a = 0; if (c && !c.via) { a = clamp(adiff(Math.atan2(c.rz - TOPO.z, c.rx - TOPO.x), TOPO.a), -1.25, 1.25);
   } W.guarda += (a - W.guarda) * Math.min(1, dt * 5); W.testa.rotation.set(0, -W.guarda, .05 * Math.sin(t * 9) * (Math.sin(t * .8) > .3 ? 1 : .15) - .06);
     W.topo.scale.y = 1.08 * (1 + .012 * Math.sin(t * 3.1)); }
 // all'ultimo giro il dentifricio dell'elefante
 { const m = W.schiuma; m.visible = g.ribalta != null; if (m.visible) { const H = CILINDRO.h + .5, s = g.ribalta; if (dt > 0 && s < 5 && app?.schizzi &&
   Math.random() < dt * 9) app.schizzi(CILINDRO.x, H + .4, CILINDRO.z, 2, ['#ffb7d6', '#bfe9fb', '#ffffff'][Math.random() * 3 | 0], 2.4, 4.4);
     W.bolle.forEach((b, i) => { const e = s - b.da; if (e <= 0) { M.makeScale(1e-4, 1e-4, 1e-4); } else { const u = clamp(e / 1.15, 0, 1), p = clamp((e -
       1.15) / .5, 0, 1), h = b.su; // prima su lungo il cilindro e fuori dalla bocca, poi giù di lato
     const y = u < .35 ? lerp(H - 1.2, H + h, smooth(u / .35)) : lerp(H + h, b.y, ((u - .35) / .65) ** 2), d = b.r * smooth((u - .22) / .78), q = b.s * (.45 +
       .55 * smooth(u * 2)) * (1 + .12 * Math.sin(p * Math.PI)); M.compose(V.set(CILINDRO.x + Math.cos(b.a) * d, y, CILINDRO.z + Math.sin(b.a) * d),
         Q.identity(), S.set(q, q * (1 - .16 * p), q)); } m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; } }
 void E; void BECHERS; void BECHER;
}
return { PRENDE, calamita, polo, biglia, GELA, gelo, prepara, nuova, onda, muovi };
})();

B.mondo = (() => {
const { Fab, col, mat, semina } = A.fab;
const { TAU, tubo, mattone, palla } = A.forme;
const { cordoli } = A.cordoli;
const { spezza, zonaDi, saltabili } = A.celle;
const { BECHERS, BECHER, BECHERINI, BEUTE, BOTTIGLIE, PORTAPROVETTE, PETRIS, MICROSCOPI, PIASTRE, PIASTRA, BILANCE, FALCONS, CILINDRO, SOSTEGNO, FRIZZA,
  TERMOS, VASCA, AGITATORE, PESO, BICCHIERE, DECORO, terreno } = B.pista;
const Arte = B.arte;
const { posaCordoli } = B.cordoli;
const { prepara } = B.mosse;
const K = B.pezzi;
// Tutto ciò che sta fermo in laboratorio: il banco color menta con il bordo d'acciaio, la vetreria con i liquidi colorati, gli strumenti, la vaschetta, e attorno le
// pareti a piastrelle con le finestre da cui entra la luce. Tutto è in scala: `u(...)` riceve metri veri.
const { su, scala, LIQUIDI, BIANCO, PANNA, ACCIAIO, PIOMBO, NOTTE, NERO, BLU, CELESTE, TURCHESE, ARANCIO, ROSSO, GIALLO, OTTONE, VETRO } = K, giro =
  Math.PI / 2;
// Il piano: la tela si ripete ogni `passo` unità, poi la strada e la luce delle finestre schiariscono lo stesso colore, e sopra vanno traguardo, riga graduata e ombre.
function piano(m, { trama, passo }) {
 const V = Arte.VELO, L = Arte.LUCE, r = k => new T.Vector4(k.x0, k.z0, 1 / (k.x1 - k.x0), 1 / (k.z1 - k.z0)), un = { velo: { value: Arte.velo() }, luce: {
   value: Arte.luce() }, vk: { value: r(V) }, lk: { value: r(L) }, trama: { value: trama }, tk: { value: new T.Vector2(1 / passo, -1 / passo) } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader = 'varying vec3 vP;uniform sampler2D velo,luce,trama;uniform vec4 vk,lk;uniform vec2 tk;\n' + s.fragmentShader.replace(
    '#include <color_fragment>', `#include <color_fragment>
  {diffuseColor.rgb*=texture2D(trama,vP.xz*tk).rgb;vec2 q=(vP.xz-lk.xy)*lk.zw;vec4 l=texture2D(luce,vec2(q.x,1.-q.y));
  diffuseColor.rgb*=(1.+l.r*.86)*(.6+l.g*.56)*mix(vec3(.95,.98,1.05),vec3(1.04,1.01,.95),l.g);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.33)))*vec3(1.02,1.04,1.02),l.r*.3);
  q=(vP.xz-vk.xy)*vk.zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}}`); }; return m; }
const BANCO = { x0: -4.2, x1: 94.2, z0: -5.4, z1: 67.6, giu: -26 };
const sul = (o, a = -(o.a || 0)) => mat(o.x, terreno(o.x, o.z), o.z, a);
function costruisci(W) {
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, V: new Fab, metti: W.metti }; W.mat.lucido.roughness = .2; semina(71);
 W.vetro = new T.MeshPhysicalMaterial({ color: '#f2fbff', transparent: true, opacity: .15, roughness: .03, clearcoat: 1, clearcoatRoughness: .02,
   envMapIntensity: 1.5, depthWrite: false });
 banco(c); vetreria(c); strumenti(c); passaggi(c); decoro(c); stanza(c); prepara(W);
 { const g = c.V.geo(); c.metti(g, W.vetro, { ombra: false }).renderOrder = 5; }
 const sponde = posaCordoli().pezzi, forme = {}; for (const o of sponde) { const f = K.FORME[o.tipo]; o.tipo += zonaDi(o); forme[o.tipo] ??= f; }
 cordoli(W, sponde, forme, new T.MeshStandardMaterial({ vertexColors: true, roughness: .3, envMapIntensity: .9 }), '#ffffff'); saltabili(sponde); spezza(W);
}
function banco({ FO, FL, metti }) {
 const { x0, x1, z0, z1 } = BANCO, l = x1 - x0, w = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; metti(new T.PlaneGeometry(l, w).rotateX(-giro).translate(
   cx, 0, cz), piano(new T.MeshStandardMaterial({ roughness: .4, envMapIntensity: .55 }), { trama: Arte.banco(), passo: Arte.PASSO }), {
     ombra: false }).receiveShadow = true;
 // il bordo d'acciaio rialzato, lo spessore del piano, i mobiletti bianchi sotto
 for (const [x, z, a, b] of [[cx, z0 - .5, l + 2, 1], [cx, z1 + .5, l + 2, 1], [x0 - .5, cz, 1, w], [x1 + .5, cz, 1, w]]) for (let i = 0; i < 6; i++) {
   const k = (i - 2.5) / 6; FL.da(mat(x + (a > 1 ? k * a : 0), -1.3, z + (b > 1 ? k * b : 0)), mattone(a > 1 ? a / 6 : a, b > 1 ? b / 6 : b, 1.75, .12, .1,
     2), ACCIAIO, { ao: .86, su: 1.08 }); } const giro4 = (dentro, y, h, s, c, ao) => { for (let i = 0; i < 6; i++) for (const z of [z0 + dentro, z1 -
       dentro]) FO.box(mat(x0 + dentro + (i + .5) * (l - 2 * dentro) / 6, y, z), (l - 2 * dentro) / 6 + .02, h, s, c, { ao }); for (let i = 0; i < 5;
         i++) for (const x of [x0 + dentro, x1 - dentro]) FO.box(mat(x, y, z0 + dentro + (i + .5) * (w - 2 * dentro) / 5), s, h, (w - 2 * dentro) / 5 + .02,
           c, { ao }); }; giro4(-.2, -2.4, 1.3, 1, scala(K.MENTA, .55), .8);
 for (let i = 0; i < 9; i++) { const X = x0 + 5.6 + i * (l - 11.2) / 8, L = (l - 6) / 9; FO.da(mat(X, -23.6, z1 - 1.4), mattone(L - .5, .7, 20.6, .2, .1, 2),
   i % 3 === 1 ? scala(CELESTE, .92) : PANNA, { ao: .7, su: 1.03 }); FL.da(mat(X + (i % 2 ? -1 : 1) * (L / 2 - 1.3), -9.6, z1 - .85), mattone(.34, .4, 4.2,
     .1, .08, 2), ACCIAIO, { ao: 1 }); } giro4(2.4, -26, 23, .8, scala(PANNA, .62), .5);
}
function vetreria({ FO, FL, V }) {
 for (const o of BECHERS) K.becher(FL, V, sul(o, .4), o.p ? BECHERINI : BECHER, LIQUIDI[o.c], .5 + (Math.abs(o.x * 7 + o.z) % 5) * .05); BEUTE.forEach((o,
   i) => K.beuta(FL, V, sul(o, .2), LIQUIDI[o.c], undefined, .34 + (i % 4) * .045, i % 3 === 1 ? [ROSSO, NERO, BLU][i % 2 + (i > 5 ? 1 : 0)] : null));
     BOTTIGLIE.forEach((o, i) => K.bottiglia(FL, FO, sul(o, i * .7), i));
 PORTAPROVETTE.forEach((o, i) => K.portaprovette(FO, FL, V, sul(o), { i, c: [ARANCIO, TURCHESE, GIALLO, CELESTE][i % 4], vuoti: [[2], [5, 6], [], [0, 3]][
   i % 4] })); PETRIS.forEach((o, i) => K.petri(FL, V, sul(o, i), i)); FALCONS.forEach((o, i) => K.falcon(FL, V, sul(o), i)); K.cilindro(FL, V, FO, sul(
     CILINDRO, 0), LIQUIDI.rosa, .2);
}
function strumenti({ FO, FL, V }) {
 for (const o of MICROSCOPI) K.microscopio(FO, FL, sul(o)); PIASTRE.forEach((o, i) => { const m = sul(o); K.piastra(FO, FL, m, { acceso: !i }); if (
   !i) K.becher(FL, V, su(m, 0, PIASTRA.h + .2, -PIASTRA.w * .1), BECHERINI, LIQUIDI.arancio, .6); else K.beuta(FL, V, su(m, 0, PIASTRA.h + .2, -PIASTRA.w *
     .1), LIQUIDI.ciano, { r: .95, h: 3.1 }, .4); }); BILANCE.forEach((o, i) => { const m = sul(o); K.bilancia(FO, FL, m, ['12.4', '0.0', '68.2'][i]); if (
       i === 0) K.tonda(FL, su(m, 0, 1.85, -.7), .5, ARANCIO); if (i === 2) K.becher(FL, V, su(m, 0, 1.52, -.7), BECHERINI, LIQUIDI.giallo, .45); });
}
function passaggi({ FO, FL, V }) {
 K.agitatore(FO, FL, mat(AGITATORE.x, 0, AGITATORE.z, -AGITATORE.a)); K.peso(FL, sul(PESO, 0)); K.bicchiere(FO, FL, sul(BICCHIERE)); K.sostegno(FO, FL, mat(
   SOSTEGNO.x, 0, SOSTEGNO.z)); K.frizza(FO, FL, V, mat(FRIZZA.x, 0, FRIZZA.z, -FRIZZA.a)); K.culla(FO, FL, sul(TERMOS));
 // la vaschetta: due sponde lunghe di vetro con il filo chiaro, il fondo bianco; ai capi il vetro è basso, e l'acqua arriva all'orlo
 { const o = VASCA, m = mat((o.x0 + o.x1) / 2, 0, (o.z0 + o.z1) / 2, -o.a), s = o.w / 2 + .09; FL.box(su(m, 0, 0, 0), o.l + .3, .05, o.w + .36, [.86, .96, 1],
   { ao: 1 }); for (const k of [-1, 1]) { V.box(su(m, 0, .03, k * s), o.l + .3, o.h + .16, .14, VETRO, { ao: 1, su: 1 }); FL.da(su(m, 0, o.h + .17, k * s),
     mattone(o.l + .34, .18, .08, .04, .03, 1), [.8, .95, 1], { ao: 1 }); V.box(su(m, k * (o.l / 2 + .08), .03, 0), .14, o.acqua + .02, o.w, VETRO, { ao: 1,
       su: 1 }); FL.da(su(m, k * (o.l / 2 + .08), o.acqua + .02, 0), mattone(.18, o.w + .3, .06, .04, .03, 1), [.8, .95, 1], { ao: 1 }); } }
}
// I due rubinetti del gas a cui sono attaccati i becchi Bunsen, sul bordo del banco.
const RUBINETTI = [47, 81];
function decoro({ FO, FL, V }) {
 const D = DECORO; { const m = sul(D.taccuino); K.taccuino(FO, FL, m); K.matita(FO, FL, su(m, 2.75, 0, .3, giro + .2), GIALLO); } K.occhiali(FL, V, sul(
   D.occhiali)); K.molecola(FO, FL, sul(D.molecola)); K.molecola(FO, FL, sul(D.molecolina), 1); K.guanti(FO, sul(D.guanti)); K.spruzzetta(FL, sul(
     D.spruzzetta)); K.spruzzetta(FL, sul(D.spruzzettina)); K.scatolaPesi(FO, FL, sul(D.pesi));
 // il becco Bunsen acceso; più in là il treppiede con la retina e una beuta che scalda sopra il suo
 for (const [o, s] of [[D.bunsen, 0], [D.treppiede, 1]]) { const m = sul(o), X = RUBINETTI[s], k = Math.sign(X - o.x); K.bunsen(FO, FL, m); FL.da(null, tubo([
   [o.x + k * .3, .62, o.z - .2], [o.x + k * 1.1, .4, o.z - .9], [o.x + k * 1.7, .17, o.z - 2.6], [X - k * 2.6, .17, 2.1], [X - k * .4, .17, .7], [X, .5,
     -.9], [X, 2.2, -1.95], [X, 3.1, -2.1]], .17, 60, 8), ARANCIO, { ao: .9 }); FL.da(su(m, 0, 2.62, 0), palla(.2, .5, .2, 12, 10).translate(0, .34, 0), [.35,
       .66, 1.25], { ao: 1 }); if (s) { for (let i = 0; i < 3; i++) { const g = i / 3 * TAU + .5; FL.da(null, tubo([[0, 0, 0], [0, 2, 0], [0, 4.0, 0]], .1, 4,
         7).applyMatrix4(su(m, Math.cos(g) * 1.85, 0, Math.sin(g) * 1.85, -g, 0, .1)), PIOMBO); } FL.da(su(m, 0, 4.0, 0), new T.TorusGeometry(1.5, .11, 7,
           30).rotateX(giro), PIOMBO); FO.box(su(m, 0, 4.06, 0), 3.3, .07, 3.3, ACCIAIO); K.beuta(FL, V, su(m, 0, 4.14, 0), LIQUIDI.viola, { r: 1.05,
            h: 3.5 }, .42); } }
}
// Le pareti: piastrelle chiare, la mensola con le bottiglie, a sinistra le finestre. Il pavimento è novanta centimetri più sotto.
function stanza({ W, metti }) {
 const F = new Fab, L = new Fab, G = BANCO.giu, t = Arte.piastrelle(), X = -20, Z = -13; t.repeat.set(20, 9.5); metti(new T.PlaneGeometry(150, 71).translate(
   45, G + 35.5, Z), new T.MeshStandardMaterial({ map: t, roughness: .3, envMapIntensity: .5 }), { ombra: false }); const q = Arte.pavimento(); q.repeat.set(
     9, 9); metti(new T.PlaneGeometry(260, 230).rotateX(-giro).translate(45, G, 70), new T.MeshStandardMaterial({ map: q, roughness: .4,
       envMapIntensity: .5 }), { ombra: false }).receiveShadow = true;
 // la parete delle finestre, con il cielo dietro
 metti(new T.PlaneGeometry(200, 90).rotateY(giro).translate(X - 3, 12, 60), new T.MeshBasicMaterial({ color: '#d9f1ff' }), { ombra: false, riceve: false });
   F.box(mat(X, G, 60), 1.6, 27, 180, PANNA, { ao: .8 }); F.box(mat(X, 40, 60), 1.6, 12, 180, PANNA, { ao: 1 }); for (let i = 0; i < 7; i++) F.box(mat(X, 1,
     -12 + i * 25), 1.6, 39, 3.2, PANNA, { ao: .95 }); for (let i = 0; i < 6; i++) for (const y of [13.6, 26.8]) F.box(mat(X, y, .5 + i * 25), .8, .8, 22,
       BIANCO, { ao: 1 }); F.da(mat(X + 1.4, .3, 60), mattone(3.4, 180, .9, .2, .1, 2), BIANCO, { ao: .95 });
 // la mensola sul fondo, con bottiglie, beute e un mappamondo di atomi; i rubinetti del gas sul bordo
 F.da(mat(45, 13.4, Z + 2.6), mattone(82, 4.8, .8, .2, .1, 2), scala(CELESTE, .92), { ao: .85, su: 1.05 }); for (const x of [10, 33, 57, 80]) F.box(mat(x,
   10.8, Z + 1.6), .7, 2.6, 2.8, ACCIAIO); const C = Object.values(LIQUIDI); for (let i = 0; i < 25; i++) { const m = mat(7.5 + i * 3.12, 14.2, Z + 2.7, i);
     if (i % 5 === 2) K.bottiglia(L, F, m, i); else if (i % 5 === 4) { L.tornio(m, [[0, 0], [1.25, 0], [1.3, .3], [.45, 3.0], [.45, 3.9], [.6, 4.1]], 18, C[
       i % 7], { ao: .8, su: 1.1 }); } else { L.cil(m, 1.0, 1.0, 1.9 + (i * 7 % 4) * .4, 18, C[(i * 3) % 7], { ao: .8 }); L.cil(su(m, 0, 1.9 + (i * 7 % 4) *
         .4, 0), .8, .78, .5, 16, [ROSSO, NOTTE, BIANCO][i % 3]); } }
 for (const [x, c] of [[22, GIALLO], [RUBINETTI[0], BLU], [RUBINETTI[1], GIALLO]]) { const m = mat(x, 0, -3.6); L.cil(m, .5, .42, 2.6, 16, ACCIAIO); L.da(su(
   m, 0, 2.3, 0), tubo([[0, 0, 0], [0, .9, 0], [0, 1.25, .8], [0, .8, 1.5]], .24, 14, 9), ACCIAIO); L.da(su(m, 0, 2.0, .55), palla(.75, .24, .22, 12, 6), c); }
 // lo sgabello, con il cuscino turchese, davanti al banco
 { const m = mat(24, G, 82); for (let i = 0; i < 5; i++) { const g = i / 5 * TAU; L.da(m, tubo([[0, 1.4, 0], [Math.cos(g) * 3.4, .9, Math.sin(g) * 3.4], [
   Math.cos(g) * 6.4, .5, Math.sin(g) * 6.4]], .42, 8, 8), ACCIAIO); } L.cil(m, .8, .7, 15.5, 16, ACCIAIO); F.tornio(su(m, 0, 15.2, 0), [[0, 0], [4.9, 0], [
     5.4, .5], [5.4, 1.4], [4.8, 2], [0, 2.2]], 34, TURCHESE, { ao: .8, su: 1.1 }); }
 for (const [f, m] of [[F, W.mat.opaco], [L, W.mat.lucido]]) { const o = new T.Mesh(f.geo(), m); o.receiveShadow = true; o.castShadow = false; W.S.add(o);
   } void OTTONE; void col;
}
return { costruisci };
})();

B.scena = (() => {
const { costruisci } = B.mondo;
const { muovi, nuova, onda } = B.mosse;
// Come si vede Lab Finale: mattina chiara, luce dalle finestre a sinistra, banco color menta, acciaio, e il colore dei liquidi che passa sul piano.
// Il fluido sotto le ruote, il ghiaccio che spruzza, lo sbuffo di chi atterra.
function ruote(W, g, dt, app) {
 for (const c of g.cars || []) {
  if (c.via || c.cade) continue; const co = Math.cos(c.ra), si = Math.sin(c.ra);
  if (c.atterra) for (const d of [-1, 1]) app.nuvola(c.rx - si * d * .3, c.rh + .08, c.rz + co * d * .3, -si * d * 1.4, co * d * 1.4, .13, .34);
  if (c.sup !== c.supPrima) { const p = c.supPrima; c.supPrima = c.sup; if (c.sup === 'ghiaccio' && c.speed > 60) app.schizzi(c.rx + co * .4, c.rh + .1,
    c.rz + si * .4, 8, '#eafaff', 2.4, 2.6, .8); if ((c.sup === 'molle' || c.sup === 'duro') && p !== 'molle' && p !== 'duro' && c.speed > 60) app.schizzi(
      c.rx + co * .4, c.rh + .1, c.rz + si * .4, 6, '#c9a3f7', 2.2, 2.4, .8); }
  if ((c.sup === 'molle' || c.sup === 'duro') && dt > 0 && c.speed > 30 && Math.random() < dt * (c.sup === 'duro' ? 14 : 8)) onda(W, c.rx, c.rz, c.sup ===
    'duro');
  if (c.sup === 'ghiaccio' && dt > 0 && c.speed > 100 && Math.random() < dt * (c.deriva > .1 ? 40 : 12)) app.schizzi(c.rx - co * .5, c.rh + .08, c.rz - si *
    .5, 1, '#ffffff', 1.5, 1.8, .7);
 }
}
const scena = {
 sfondo: '#cfe6ee', strada: '#bfe0d3', nebbia: { colore: '#cfe6ee', gara: [170, 640], pano: [300, 900] }, cielo: ['#f4fbff', '#9fc0b8'],
 riflessi: { fondo: '#cfdde0', luci: [[-14, 6, 0, .4, 9, 9, '#ffffff', 9], [-14, 6, -12, .4, 9, 7, '#eef9ff', 7], [5, 11, 3, 5, .3, 2, '#ffffff', 5], [0, 4,
   -13, 16, 6, .4, '#dff3fb', 2.4], [13, 3, 2, .4, 6, 12, '#e8f6f2', 1.4], [0, -4, 0, 20, .4, 20, '#9cc9bd', .9]] },
 immagine: { soglia: [1.3, 2.8], bagliore: [.09, .15], esposizione: .8, vignetta: .26, colore: 1.12 }, ombre: { lato: 19, su: 16, giu: 16, lontano: 170,
   pano: 2.7 }, freccia: '#ff3d7f',
 luci: [{ cielo: .86, sole: 2.75, colore: '#fff6e6', da: [-27, 28, -9], ambiente: .5 }, { cielo: .86, sole: 2.75, colore: '#fff6e4', da: [-27, 28, -9],
   ambiente: .5 }, { cielo: .85, sole: 2.78, colore: '#fff4de', da: [-27, 27, -9], ambiente: .5 }, { cielo: .84, sole: 2.8, colore: '#fff1d6', da: [-28, 27,
     -9], ambiente: .49 }],
 pano: { largo: { centro: [45, 32], raggio: 62, quota: 54, angolo: -.04, oscilla: .1, guarda: [45, 0, 29], campo: 42 } },
 // chi esce dal fluido lascia le impronte viola per un po'; sul ghiaccio restano i solchi bianchi
 costruisci, tracce: { opaco: .26, colore: c => { if (c.sup === 'molle' || c.sup === 'duro') c.sporca = 1.3; const s = c.sporca || 0; c.sporca = Math.max(0,
   s - .045); return c.sup === 'ghiaccio' ? c.deriva > .06 ? '#ffffff' : null : s > 0 ? '#8d5bd0' : c.deriva > .12 && c.speed > 90 ? '#22393c' : null; } },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.92); lucido.envMapIntensity = .62; lucido.roughness = .3;
   app.W.contorno.uniforms.s.value = app.W.contornoForte.uniforms.s.value = .00175; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t, app) { muovi(W, g, dt, t, app); ruote(W, g, dt, app); },
};
return { scena };
})();

B.stato = (() => {
const { PX, lerp } = A.base;
const { terreno, suGhiaccio, inVasca, VASCA, FLUIDO, REGOLA } = B.pista;
const { GELA } = B.mosse;
// Quello che succede solo in laboratorio: la calamita, il ghiaccio, l'ancoretta e il piatto che girano, le cose leggere, la schiuma. Il resto è in
// `motore/stato.js`. Solo lettura: non tocca mai la gara.
const nelFluido = (x, z) => { const o = FLUIDO, c = Math.cos(o.a), s = Math.sin(o.a), dx = x - o.x, dz = z - o.z; return Math.hypot((dx * c + dz * s) / o.rx,
  (dz * c - dx * s) / o.rz) < .94; };
const stato = {
 nuova(g) { Object.assign(g, { apre: null, gela: null, ribalta: null, t: 0, sparsi: null }); },
 // `apre` = secondi da quando salta il tappo; `gela` = da quando il termos comincia a versare; `t` = l'ora dell'auto di chi gioca, per quello che gira e si può toccare.
 quadro(g, race) { const R = race.regole3d; g.t = race.mia ?? race.time; g.apre = !R ? 99 : R.mossa == null ? null : race.time - R.mossa; { const da = R && (
   REGOLA()?.oraGela(R) ?? R.gela ?? null); g.gela = !R ? 99 : da == null ? null : race.time - da; } g.ribalta = R?.pioggia == null ? null : race.time -
     R.pioggia;
  g.sparsi = R?.sparsi ? R.sparsi.map(o => ({ x: o.x / PX, z: o.y / PX, a: o.a, giro: o.giro, via: o.via })) : null; },
 olio: o => ({ y: terreno(o.x / PX, o.y / PX) + .02 }),
 quota(q, c, v, { vola, tot, u, terra }) { const a = q.prima, x = v.x / PX, z = v.y / PX, w = inVasca(x, z); q.sup = vola ? null : nelFluido(x, z) ? Math.abs(
   c.speed) < (REGOLA()?.DURO ?? 235) ? 'molle' : 'duro' : Math.abs(w.v) < VASCA.w / 2 && w.u > 0 && w.u < VASCA.l ? 'ghiaccio' : null;
  if (!vola) { a.salto = null; return terra - (q.sup === 'molle' ? .1 : 0); } a.salto ??= Math.max(q.rh - q.sh, terra); return Math.max(terra, lerp(a.salto,
    terra, u)) + (tot > .4 ? .7 : .46) * 4 * u * (1 - u); },
 // Quando l'acqua è gelata le ruote salgono sul ghiaccio.
 suolo: (x, z, q, g) => g?.gela >= GELA.fine ? Math.max(terreno(x, z), suGhiaccio(x, z)) : terreno(x, z),
};
return { stato };
})();

B.circuito = (() => {
const { T, terreno, aP } = B.pista;
const { scena } = B.scena;
const { stato } = B.stato;
// Lab Finale: tutto quello che il palco deve sapere di questo circuito.
const laboratorio = {
 T, terreno, scena, stato,
 telecamera: { gradi: 50, distanza: 23, campo: 28.300286203955547 }, // la stessa inquadratura di tutti i circuiti
 prova: { da: { x: aP(.1).x * 45, y: aP(.1).z * 45, a: 0 }, stato: { apre: 9, gela: 9, t: 2 } },
};
return { laboratorio };
})();

return { ...B.circuito.laboratorio, B };
};
