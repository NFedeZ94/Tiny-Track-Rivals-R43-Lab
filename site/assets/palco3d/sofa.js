/* Tiny Track Rivals — Sofa Loop in 3D, tutto in un file. Lo carica il palco (palco3d.js) quando si sceglie questo circuito, con le sue classi di three.js
 * (`T`) e gli attrezzi comuni (`A`, attrezzi.js). Qui c'è solo quello che si vede: la gara la decidono il gioco e `js/70f-sofa-3d.js`.
 * Sezioni: pista (dove sta ogni cosa e che cosa ferma un'auto, senza grafica: la usano anche le prove in Node), pezzi (gli oggetti), arte (tele disegnate),
 * cordoli, mosse (ciò che si muove), mondo (ciò che sta fermo), scena (luci e colori), stato (che cosa legge dalla gara), circuito (quello che riceve il
 * palco). */
(window.TTRScene3D ??= {})['sofa-loop'] = (T, A) => {
'use strict';
const B = {};
B.pista = (() => {
const { PX, lerp, smooth, clamp } = A.base;
const { campiona } = A.tracciato;
// Sofa Loop in 3D sulla mappa finale SL1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo forme e
// quote. Strada, riviste, telecomando, cavo, ciotola, controller, cuscino, bottiglia, briciole e macchia stanno dove li mette la mappa
// (`29-sofa-loop-track.js`). Il piano zero è la seduta del divano; il tavolino sta un po' più su, il pavimento un salto più giù.

const D = globalThis.TTRSofaTrack, px = v => v / PX; const REGOLE = globalThis.TTRSofa3D; const LARGA = px(D.laneHalf);
const T = campiona(Array.from({ length: 160 }, (_, i) => { const q = D.point(i / 160); return [px(q.x), px(q.y), LARGA]; })), { P, N } = T;
const aP = p => P[Math.round(((p % 1) + 1) % 1 * N) % N];
// Quanto si è fuori dal bordo della strada; negativo se si è dentro.
const fuori = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - p.w); return d; };
const lato = (p, v) => ({ x: p.x + p.nx * v, z: p.z + p.nz * v, a: p.a });
const locale = (o, x, z) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0), X = x - o.x, Z = z - o.z; return { u: X * c + Z * s, v: -X * s + Z * c }; };

// Una scala sola per tutto quello che si vede: 1 unità = 3,6 centimetri. La dà il controller della mappa, sedici centimetri veri. `metri(.2)` = la ciotola.
const metri = v => v / .036;

// --- il divano: quattro cuscini, il bracciolo in alto, lo schienale a sinistra. Verso chi guarda e verso il tavolino la seduta finisce e si vede il pavimento.
const SOFA = { x0: px(228), x1: px(1918), z0: px(287), z1: 45.5, cx: 23.2, cz: 24.2, gola: .3, giro: 1.5, petto: .3, alto: metri(.2) }, FONDO = -metri(.45);
const cella = (v, a, m, b) => v < m ? [a, m] : [m, b];
// I cuscini sono gonfi al centro e scendono verso le cuciture: le auto ci dondolano sopra.
const seduta = (x, z) => { const S = SOFA, [a, b] = cella(x, S.x0, S.cx, S.x1), [c, d] = cella(z, S.z0, S.cz, S.z1), u = (2 * x - a - b) / (b - a), v = (2 *
  z - c - d) / (d - c);
 return S.petto * Math.max(0, 1 - u * u) * Math.max(0, 1 - v * v) - S.gola * (1 - smooth(Math.min(x - a, b - x) / S.giro) * smooth(Math.min(z - c, d -
   z) / S.giro)); };

// --- il tavolino di legno, e il telecomando della scorciatoia che ci sta sopra
const TAVOLO = { x0: px(2516), x1: px(3778), z0: px(306), z1: px(1887), h: px(112), r: 1.5, spesso: metri(.035) };
const R = D.shortcut.remote; const TELECOMANDO = { x: px(R.x), z: px(R.y), l: px(R.length), w: px(R.width), a: R.angle, h: metri(.018) };
// Sottile in punta e in coda, più alto in mezzo: le auto ci salgono senza gradino. `u` corre lungo il telecomando (la punta è a nord), `v` di traverso.
const dorso = u => lerp(.13, TELECOMANDO.h, smooth((TELECOMANDO.l / 2 - Math.abs(u)) / 1.35));
// I tasti in rilievo: `l` lungo, `w` di traverso, `h` quanto sporge, `r` = tondo, `s` = il segno sopra. Li legge la scena per disegnarli e le ruote per saltarci.
const TASTI = (() => { const L = [], t = (u, v, l, w, h, c, s = '', r = 0) => L.push({ u, v, l, w, h, c, s, r });
 t(-2.3, .58, .42, .42, .11, 'rosso', 'acceso', 1); t(-2.3, -.58, .34, .5, .09, 'grigio', 'quadro'); for (let i = 0; i < 12; i++) t(-1.76 + (i / 3 | 0) * .47,
   (1 - i % 3) * .64, .32, .56, .12, 'panna', '123456789-0*'[i]);
 t(.5, 0, 1.24, 1.24, .09, 'anello', '', 1); t(.5, 0, .52, .52, .16, 'turchese', '', 1); t(1.56, .68, .68, .38, .12, 'grigio', '+'); t(1.56, -.68, .68, .38,
   .12, 'grigio', '+'); t(1.56, 0, .34, .46, .1, 'rosso', 'pausa');
 ['rosso', 'verde', 'giallo', 'blu'].forEach((c, i) => t(2.14, (1.5 - i) * .5, .26, .36, .1, c)); return L; })();
const tasto = (u, v) => { let h = 0; for (const t of TASTI) { const d = t.r ? Math.hypot(u - t.u, v - t.v) - t.l / 2 : Math.max(Math.abs(u - t.u) - t.l / 2,
  Math.abs(v - t.v) - t.w / 2); if (d < .09) h = Math.max(h, t.h * smooth((.09 - d) / .09)); } return h; };
const suTelecomando = (x, z) => { const o = TELECOMANDO, { u, v } = locale(o, x, z), d = Math.min(o.l / 2 - Math.abs(u), o.w / 2 - Math.abs(v)); return d <
  0 ? 0 : (dorso(u) + tasto(u, v)) * smooth(d / .14); };
// Quanto i tasti scuotono un'auto lì: 0 fuori, 1 in mezzo.
const scuote = (x, z) => { const o = TELECOMANDO, { u, v } = locale(o, x, z); return Math.abs(v) > o.w / 2 ? 0 : smooth((o.l / 2 - .3 - Math.abs(u)) / .5); };
const TAGLIO = Array.from({ length: 81 }, (_, i) => { const q = D.shortcutPoint(i / 80); return { x: px(q.x), z: px(q.y), t: i / 80 }; });
const daTaglio = (x, z) => { let d = 1e9, t = 0; for (const q of TAGLIO) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; t = q.t; } } return {
  d, t }; };

// --- le riviste: due coppie, dal cuscino al tavolino. La carta parte stesa sul cuscino, sale morbida sopra il vuoto e si appoggia sul legno.
const RIVISTE = D.magazines.map(m => ({ x0: px(m.bounds[0]), z0: px(m.bounds[1]), x1: px(m.bounds[2]), z1: px(m.bounds[3]) }));
const SALE = [40.9, 57]; const quotaRivista = (x, z) => { const r = RIVISTE[z < 24 ? 0 : 1], q = lerp(.32, TAVOLO.h + .12, smooth((x - SALE[0]) / (SALE[1] -
  SALE[0]))); // i due capi sono sottili e toccano quello che c'è sotto
 return lerp(TAVOLO.h + .03, lerp(seduta(x, z) + .04, q, smooth((x - r.x0) / 1.4)), smooth((r.x1 - x) / 1.1)); };
const suRivista = (x, z) => RIVISTE.some(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1);
const suTavolo = (x, z) => x >= TAVOLO.x0 && x <= TAVOLO.x1 && z >= TAVOLO.z0 && z <= TAVOLO.z1, suSofa = (x, z) => x >= SOFA.x0 && x <= SOFA.x1 && z >=
  SOFA.z0 && z <= SOFA.z1;
const terreno = (x, z) => suRivista(x, z) ? quotaRivista(x, z) : suTavolo(x, z) ? TAVOLO.h + suTelecomando(x, z) : suSofa(x, z) ? seduta(x, z) : FONDO;

// --- le cose della mappa
const cosa = id => D.props.find(o => o.id === id || o.id === id + '-contact-0'), D0 = { cuscino: [1065.895, 415.602, .2788], bottiglia: [3170, 1745,
  -2.51485], sotto: [2796.235, 1698.371] };
void cosa; const dove = ([x, y, a = 0]) => ({ x: px(x), z: px(y), a });
const CUSCINO = { ...dove(D0.cuscino), l: px(350), w: px(242), h: 2.5 }, PAD = { x: 31.3, z: 9.5, a: 1.85, l: px(199), w: px(132) }, BOTTIGLIA = { ...dove(
  D0.bottiglia), l: px(340), w: px(100) };
const CIOTOLA = { x: px(1425), z: px(1202), r: px(126), h: metri(.054) }, CIAMBELLA = { ...dove(D0.sotto), r: px(76) };
const macchia = id => D.hazards.find(h => h.id === id).polygon.map(([x, y]) => [px(x), px(y)]); const COLA = macchia('cola'), BRICIOLE = macchia('crumbs');
// Il cavo del controller sul divano, dal bordo verso il tavolino (il resto è appeso, in `mondo.js`) fino al controller accanto al cuscino (richiesta del 30/12: due
// soli punti sulla pista). Attraversa la strada una volta, si arrotola su se stesso, stende un'ansa su mezza corsia all'esterno della curva e risale.
const NODI_CAVO = [[42.33, 23.9], [40.6, 23.6], [38.4, 23.7], [36.4, 23.3], [35.1, 22.7], [34.35, 21.7], [34.7, 20.75], [35.55, 20.95], [35.65, 21.95], [34.9,
  22.45], [33.9, 21.6], [32.8, 20.1], [31.55, 19.2], [30.8, 18.15], [31.3, 17.1], [32.5, 16.5], [34, 15.7], [34.9, 14.2], [35.2, 12.3], [34.8, 10.6], [33.9,
    10.1], [32.9, 9.95]];
const CAVO = NODI_CAVO.flatMap((_, i) => { if (i === NODI_CAVO.length - 1) return [NODI_CAVO[i]]; const q = [-1, 0, 1, 2].map(j => NODI_CAVO[clamp(i + j, 0,
  NODI_CAVO.length - 1)]); return Array.from({ length: 6 }, (_, k) => { const s = k / 6; return [0, 1].map(e => .5 * (2 * q[1][e] + (q[2][e] - q[0][e]) * s +
    (2 * q[0][e] - 5 * q[1][e] + 4 * q[2][e] - q[3][e]) * s * s + (3 * q[1][e] - q[0][e] - 3 * q[2][e] + q[3][e]) * s * s * s)); }); });
// --- le cose nuove, tutte fuori strada
const GATTO = { x: 18.7, z: 29.6, s: 1.08 }, PIZZA = { x: 78.95, z: 33.85, l: metri(.33), a: .06 }, BICCHIERE = { x: 72.25, z: 36.2, r: metri(.038) }, TAPPO =
  { x: 65.7, z: 38.7, r: .56 }, PATATINE = { x: 63.6, z: 8.45, l: metri(.21), w: metri(.105), a: .05 }, OCCHIALI = { x: 16.4, z: 20.7, a: -.22 };
// La televisione e la console stanno una accanto all'altra sul tavolino, girate verso il divano (richiesta del 30/12). La televisione è abbastanza indietro da
// non coprire mai la strada, che le passa dietro; la console ha le due prese davanti, in una è infilato il controller.
const TV = { x: 59.7, z: 24.5, l: metri(.374), alto: metri(.23), a: .99 }, CONSOLE = { x: 59.1, z: 29.1, l: metri(.152), w: metri(.1), h: metri(.031),
  a: 1.02 };
const CARTUCCE = [{ x: 65.6, z: 19.1, a: .5 }, { x: 68.7, z: 17.7, a: -.32 }], PIANTA = { x: 90, z: 5, alta: metri(.3) };
const TELEFONO = { l: metri(.152), w: metri(.074), h: metri(.0085), chiuso: { x: 72.1, z: 15.75, a: -.12 }, aperto: { x: 75.75, z: 19.1, a: 1.32 } };
// Quanto il cavo alza una ruota che ci passa sopra: è un rilievo vero, tondo, sul velluto e sulla strada.
const alzaCavo = (x, z) => { if (x < 29.8 || z < 9.4 || z > 24.8) return 0; let d = 9; for (let i = 1; i < CAVO.length; i++) { const [a, b] = CAVO[i - 1], [c,
  e] = CAVO[i], u = c - a, v = e - b, k = clamp(((x - a) * u + (z - b) * v) / (u * u + v * v || 1), 0, 1); d = Math.min(d, Math.hypot(a + u * k - x, b + v *
    k - z)); } return .29 * smooth((.42 - d) / .42); };

// --- che cosa è solido, per la regola di gara (`js/70a-cordoli-sofa.js`, scritto da qui). Rettangoli girati { x, z, a, l, w } e tondi { x, z, r }.
const lungo = (o, s) => ({ x: o.x + Math.cos(o.a) * s, z: o.z + Math.sin(o.a) * s });
// che cosa regge un'auto: la seduta (anche un po' sotto gli schienali, che la fermano prima), il tavolino, le riviste
const PIANI = [{ x0: SOFA.x0 - 3, z0: SOFA.z0 - 3, x1: SOFA.x1, z1: SOFA.z1 }, TAVOLO, ...RIVISTE];
const MURI = [{ x: -7.5, z: 24, a: 0, l: 25.1, w: 84 }, { x: 19, z: -7.3, a: 0, l: 48.8, w: 27.4 }, { ...PIZZA, w: PIZZA.l }, CONSOLE, { ...TV, w: .9 },
  ...CARTUCCE.map(o => ({ ...o, l: 2.55, w: 2.7 })), { ...PATATINE, w: PATATINE.w * .86 }];
const TONDI = [CIOTOLA, CIAMBELLA, BICCHIERE, TAPPO, ...[[-3.2, 1], [-2.1, 1.04], [-1, 1.04], [.1, 1], [1.1, .74], [2, .5], [2.8, .44], [3.5, .46]].map(([s,
  r]) => ({ ...lungo(BOTTIGLIA, s), r })),
 ...[[-65, -15, 43], [0, 0, 39], [65, -15, 43], [-67, 43, 29], [67, 43, 29], [0, -30, 39]].map(([u, v, r]) => ({ x: PAD.x + px(Math.cos(PAD.a) * u - Math.sin(
   PAD.a) * v) * .9, z: PAD.z + px(Math.sin(PAD.a) * u + Math.cos(PAD.a) * v) * .9, r: px(r) * .88 })), ...[[.1, -.25, 4], [.8, 2, 2.4]].map(([x, z, r]) => ({
     x: GATTO.x + x * GATTO.s, z: GATTO.z + z * GATTO.s, r: r * GATTO.s }))];
const MORBIDO = [...[-1, 0, 1].map(s => ({ ...lungo(CUSCINO, s * (CUSCINO.l / 2 - 2.69)), r: 2.69 })), ...[[-3.6, -2.4], [-3.6, 2.4], [3.6, -2.4], [3.6,
  2.4]].map(([u, v]) => ({ x: CUSCINO.x + Math.cos(CUSCINO.a) * u - Math.sin(CUSCINO.a) * v, z: CUSCINO.z + Math.sin(CUSCINO.a) * u + Math.cos(CUSCINO.a) * v,
    r: .8 }))]; // il cuscino, con i suoi angoli
const FERMO = [-1, 0, 1].map(s => ({ ...lungo(TELEFONO.chiuso, s * 1.2), r: 1 })); // il telefono di traverso, finché c'è
const APRE = { suona: .35, scivola: 1.1 };
// Dove finiscono i popcorn che saltano fuori all'ultimo giro: attorno alla ciotola, mai sulla strada né sul cavo.
const SALTANO = (() => { const L = []; for (let i = 0; i < 400 && L.length < 15; i++) { const g = i * 2.4, r = CIOTOLA.r + .55 + (i * 7 % 23) / 23 * 3.4, x =
  CIOTOLA.x + Math.cos(g) * r, z = CIOTOLA.z + Math.sin(g) * r; if (fuori(x, z) > .5 && suSofa(x, z) && alzaCavo(x, z) < .01 && L.every(q => Math.hypot(q.x -
    x, q.z - z) > .75)) L.push({ x, z, da: L.length * .13 + (L.length * 5 % 4) * .09, dura: .62 + r * .05, su: 2.6 + (L.length * 3 % 5) * .35 }); } return L;
      })();
return { REGOLE, LARGA, T, P, N, aP, fuori, lato, locale, metri, SOFA, FONDO, seduta, TAVOLO, TELECOMANDO, dorso, TASTI, suTelecomando, scuote, TAGLIO,
  daTaglio, RIVISTE, quotaRivista, suRivista, suTavolo, suSofa, terreno, CUSCINO, PAD, BOTTIGLIA, CIOTOLA, CIAMBELLA, COLA, BRICIOLE, CAVO, GATTO, PIZZA,
    BICCHIERE, TAPPO, PATATINE, OCCHIALI, TV, CONSOLE, CARTUCCE, PIANTA, TELEFONO, alzaCavo, PIANI, MURI, TONDI, MORBIDO, FERMO, APRE, SALTANO, lerp, smooth,
      clamp };
})();

B.pezzi = (() => {
const { Fab, col, mat, caso } = A.fab;
const { TAU, palla, tubo, mattone } = A.forme;
const { fonde, uovo, salame, pelle, telo } = A.morbido;
const { smooth, lerp, clamp } = A.base;
const { metri: u, TASTI, dorso } = B.pista;
// Le cose del salotto, una funzione per oggetto. Le misure sono quelle vere (`u(...)` = metri); solo popcorn e orsetti dei cordoli sono un po' cresciuti.
const scala = (c, k) => c.map(v => v * k), su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q), misto = (a, b, t) => a.map((v, i) => lerp(v, b[i],
  t));
const tonda = (F, m, r, c, seg = 12, { ao = .7 } = {}) => F.da(m, palla(r, r, r, seg, Math.ceil(seg * .7)), c, { ao, su: 1.08 });
const BIANCO = col('#fbf7ec'), NOTTE = col('#1b2745'), ACCIAIO = col('#c3ccd4'), TURCHESE = col('#12a5b5'), CORALLO = col('#ff5f46'), GIALLO = col('#ffc62b'),
  LEGNO = col('#a8672f'), VERDE = col('#46b04a'), VIOLA = col('#8a5bd6'), PANNA = col('#ffeccb');
const GOCCIA = v => Math.exp(-v * v);

// --- i cordoli: popcorn per quattro quinti, il resto orsetti gommosi (il colore lo mette ogni pezzo)
const BOLLE = [[0, .24, 0, .23], [.24, .27, .07, .19], [-.2, .3, .12, .19], [.04, .34, -.22, .19], [-.03, .45, .05, .18], [.14, .17, .22, .15], [-.2, .2,
  -.16, .15]];
function popcorn(q = .115) {
 const f = (x, y, z) => fonde(.06, ...BOLLE.map(([a, b, c, r]) => Math.hypot(x - a, y - b, z - c) - r)), A = col('#fffaf0'), B = col('#f6cf78'), C = col(
   '#b86f22');
 return new Fab().da(null, pelle(f, [-.52, -.06, -.5], [.54, .74, .5], q), (x, y, z) => { const d = BOLLE.map(([a, b, c, r]) => Math.hypot(x - a, y - b, z -
   c) - r).sort((p, q) => p - q), piega = 1 - smooth((d[1] - d[0]) / .09); return misto(misto(A, B, piega * .8 + .16 * smooth((.2 - y) / .2)), C, smooth((
     .09 - Math.hypot(x - .05, y - .1, z - .02)) / .05)); }, { ao: .86, su: 1.03 }).geo();
}
function orsetto(q = .1) {
 const f = (x, y, z) => { const X = Math.abs(x); return fonde(.045, uovo(x, y - .25, z - .14, .3, .25, .33), uovo(x, y - .3, z + .34, .27, .24, .24),
   Math.hypot(X - .2, y - .32, z + .56) - .105, salame(X, y, z, [.24, .36, -.02], [.3, .48, .1], .085, .08), salame(X, y, z, [.17, .3, .38], [.21, .44, .5],
     .12, .11), Math.hypot(x, y - .5, z + .33) - .085); }, W = [1, 1, 1];
 return new Fab().da(null, pelle(f, [-.5, -.04, -.76], [.5, .68, .7], q), (x, y) => scala(W, .66 + y * .8)).geo();
}
const FORME = { popcorn: () => popcorn(), orsetto: () => orsetto() };
const GOMMOSI = ['#ff3b30', '#ffb300', '#2fb344', '#ff7a1a', '#c04be0'];

// --- il gatto che dorme acciambellato, la testa verso chi guarda. La coda, che si muove, è in `mosse.js`.
const CASSA = (x, y, z) => fonde(.9, uovo(x + 2.5, y - 1.45, z - .7, 1.8, 1.5, 1.95), salame(x, y, z, [-2.6, 1.7, -.7], [-1, 1.85, -2.3], 1.8, 1.85), salame(
  x, y, z, [-1, 1.85, -2.3], [1.5, 1.75, -2], 1.85, 1.7), salame(x, y, z, [1.5, 1.75, -2], [2.75, 1.55, -.2], 1.7, 1.5),
 salame(x, y, z, [2.75, 1.55, -.2], [2.1, 1.5, 1.5], 1.45, 1.2), uovo(x - .1, y - 1.05, z + .3, 2.2, 1.25, 2)), ZAMPE = (x, y, z) => Math.min(salame(x, y, z,
   [-2.3, .75, 2], [-.6, .5, 3.1], .74, .52), salame(x, y, z, [2.4, .65, 2.4], [1.15, .45, 3.95], .56, .47), salame(x, y, z, [1.5, .6, 2.6], [.05, .43, 3.75],
     .5, .45));
const OR = [[.22, 2.7, 2.35], [-.2, 3.62, 2.15]], TESTA = (x, y, z) => { const X = Math.abs(x - 1) + 1; return fonde(.2, fonde(.34, uovo(x - 1, y - 1.95, z -
  2.55, 1.45, 1.2, 1.2), uovo(X - 1.27, y - 1.5, z - 3.55, .43, .34, .36), uovo(x - 1, y - 1.28, z - 3.42, .36, .26, .34)), salame(2 - X, y, z, ...OR, .52,
    .06)); };
function gatto(q = .2) {
 const f = (x, y, z) => Math.max(fonde(.4, fonde(.3, CASSA(x, y, z), ZAMPE(x, y, z)), TESTA(x, y, z)), -y), A = col('#f4953f'), S = col('#c85c1b'), C = col(
   '#ffeccf'), R = col('#ff9d8e');
 const F = new Fab().da(null, pelle(f, [-4.7, -.2, -4.6], [4.7, 3.9, 4.6], q), (x, y, z) => { const t = TESTA(x, y, z), k = CASSA(x, y, z), testa = smooth((
   k - t + .25) / .5), g = Math.atan2(z + .2, x), X = Math.abs(x - 1);
  const q = Math.hypot(x - .1, z + .35), dorso = (1 - testa) * GOCCIA((q - 2.45) / .3) * smooth((y - 2.4) / .5) * smooth((1.6 - z) / .8); let c = misto(A, S,
    Math.max(dorso, (1 - testa) * smooth((Math.sin(g * 9 + q * .5) - .2) / .45) * smooth((y - 1.15) / .6) * smooth((q - 1.5) / .7))); c = scala(c, 1 - .42 * (
      1 - testa) * smooth((1.5 - q) / 1.2) * smooth((y - 1) / .8)); c = misto(c, S, testa * smooth((y - 2.3) / .2) * Math.max(GOCCIA((x - 1) / .1), GOCCIA((
        X - .4) / .1)) * smooth((3.5 - y) / .5)); c = misto(c, S, testa * GOCCIA((y - 1.75 - (X - 1) * .2) / .09) * smooth((X - .85) / .2));
  c = misto(c, C, Math.max(smooth((.78 - Math.hypot((x - 1) * .8, y - 1.36, z - 3.62)) / .3), smooth((.75 - y) / .35) * .9, smooth((z - 3.1) / .5) * smooth((
    1.05 - y) / .25))); const orecchio = smooth((y - 2.86) / .2) * smooth((z - 2.36) / .14) * smooth((.3 - Math.abs(X - 1.02 + (3 - y) * .42)) / .12);
      return misto(c, R, orecchio); }, { ao: .8, su: 1.05 });
 const B = col('#4b2a1c'), arco = (X, Y, Z, l, h, r) => F.da(null, tubo([[X - l, Y + h, Z - .05], [X - l * .5, Y + h * .2, Z], [X, Y, Z + .02], [X + l * .5,
   Y + h * .2, Z], [X + l, Y + h, Z - .05]], r, 10, 5), B); for (const s of [-1, 1]) { arco(1 + s * .55, 1.95, 3.69, .26, .13, .055); arco(1 + s * .1, 1.42,
     3.94, .1, .055, .03); for (let i = 0; i < 3; i++) F.da(null, tubo([[1 + s * .5, 1.5 - i * .07, 3.82], [1 + s * 1.1, 1.62 - i * .16, 3.95], [1 + s * 1.75,
       1.6 - i * .3, 3.8]], .017, 6, 4), BIANCO); }
 F.da(mat(1, 1.64, 3.9), palla(.13, .085, .08, 10, 7), col('#e0655c')); return F;
}
// La coda: una fila di punti dall'attaccatura alla punta (`q` = [x, y, z] e grossezza), righe scure e punta chiara. La rifà `mosse.js` a ogni fotogramma.
const tinteCoda = i => { const A = col('#f4953f'), S = col('#c85c1b'), C = col('#ffeccf'); return i > .86 ? C : misto(A, S, smooth((Math.sin(i * 34) -
  .15) / .4)); };

// --- il controller: due impugnature, croce, quattro tasti, due levette. Disegno nostro, nessuna marca.
function controller(FL, m) {
 const f = (x, y, z) => { const X = Math.abs(x); return Math.max(fonde(.4, uovo(x, y - .55, z + .25, 1.75, .56, .95), uovo(X - 1.28, y - .6, z + .12, .95,
   .62, .95), salame(X, y, z, [1.48, .56, .2], [1.7, .5, 1.05], .62, .42)), .04 - y); }, A = col('#fff8e8'), B = col('#3c4a8c');
 FL.da(m, pelle(f, [-2.5, -.1, -1.5], [2.5, 1.5, 1.8], .16), (x, y) => misto(B, A, smooth((y - .3) / .12)), { ao: .9, su: 1.04 }); const alza = 1.2; for (
   const [l, w] of [[.78, .27], [.27, .78]]) FL.box(su(m, -1.28, alza - .02, -.14), l, .13, w, NOTTE, { ao: .8 });
 [[0, -.33, '#ffb300'], [.33, 0, '#ff3b30'], [0, .33, '#2fb344'], [-.33, 0, '#2f8dff']].forEach(([x, z, c]) => FL.da(su(m, 1.28 + x, alza, z - .14), palla(
   .165, .1, .165, 12, 7), col(c))); for (const s of [-1, 1]) { FL.cil(su(m, s * .52, .98, .3), .3, .26, .18, 16, NOTTE); FL.da(su(m, s * .52, 1.2, .3),
     palla(.31, .1, .31, 14, 7), col('#44506e')); FL.box(su(m, s * 1.28, .62, -1.02), 1.1, .3, .26, CORALLO, { ao: .8 }); }
 FL.da(su(m, 0, 1.1, -.42), palla(.2, .06, .2, 14, 6), TURCHESE); for (const s of [-1, 1]) FL.da(su(m, s * .42, 1.09, -.42), palla(.12, .05, .07, 10, 5),
   NOTTE); return m;
}
// --- il cuscino a righe, con il bordo, i fiocchi e il bottone
function cuscino(FO, FL, m, { l, w, h }) {
 const alt = (X, Z) => Math.sqrt(Math.max(0, (1 - X ** 4) * (1 - Z ** 4))), G = (X, Z, s) => { const e = 1 - .07 * (1 - Z * Z) * Math.abs(X), d = 1 - .07 * (
   1 - X * X) * Math.abs(Z); return [X * l / 2 * e, h * .42 + s * h * (s > 0 ? .58 : .4) * alt(X, Z) * (1 - .22 * GOCCIA(Math.hypot(X * l, Z * w) / 1.1) * (
     s > 0)), Z * w / 2 * d]; }, n = 11;
 for (let i = 0; i < n; i++) FO.da(m, telo((a, b) => G((i + a) / n * 2 - 1, b * 2 - 1, 1), 3, 18), i % 2 ? col('#fff4d8') : col('#ffbe2e'), { ao: .82,
   su: 1.05 }); FO.da(m, telo((a, b) => G(1 - a * 2, b * 2 - 1, -1), 12, 10), col('#d99a1e'), { ao: .6 });
 const giro = Array.from({ length: 40 }, (_, i) => { const t = i / 10, k = t | 0, q = (t - k) * 2 - 1; return k === 0 ? G(q, -1, 1) : k === 1 ? G(1, q,
   1) : k === 2 ? G(-q, 1, 1) : G(-1, -q, 1); }); FO.da(m, tubo(giro, .13, 90, 7, true, .3), CORALLO);
 for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const [x, y, z] = G(a, b, 1), g = Math.atan2(-b, a); FO.da(su(m, x, y, z, g, 0, -.5),
   new T.ConeGeometry(.25, .46, 10).rotateZ(Math.PI / 2).translate(.2, 0, 0), CORALLO, { ao: .8 }); tonda(FO, su(m, x, y, z), .2, GIALLO, 10); } FL.da(su(m,
     0, h * .82, 0), palla(.42, .2, .42, 16, 8), CORALLO);
}
// --- la ciotola a spicchi bianchi e rossi; il popcorn sopra lo mette `mondo.js`
function ciotola(FL, m, { r, h }) {
 const Q = [[.5, 0], [.54, .06], [.72, .3], [.9, .66], [.985, .95], [1, 1], [.96, 1], [.88, .84]], n = 28, P = (i, j) => { const a = i / n * TAU, [q, y] = Q[
   j]; return [Math.cos(a) * q * r, y * h, Math.sin(a) * q * r]; }, N = (i, j) => { const a = i / n * TAU, A = Q[Math.max(0, j - 1)], B = Q[Math.min(
     Q.length - 1, j + 1)], x = (B[1] - A[1]) * h, y = -(B[0] - A[0]) * r, l = Math.hypot(x, y) || 1; return [Math.cos(a) * x / l, y / l, Math.sin(a) *
       x / l]; }, nm = new T.Matrix3().setFromMatrix4(m), g = v => { const q = new T.Vector3(...v).applyMatrix3(nm).normalize(); return [q.x, q.y, q.z]; };
 for (let i = 0; i < n; i++) for (let j = 0; j < Q.length - 1; j++) { const c = i % 2 ? BIANCO : col('#e8312b'), A = FL.v3(m, P(i, j)), B = FL.v3(m, P(i + 1,
   j)), C = FL.v3(m, P(i + 1, j + 1)), D = FL.v3(m, P(i, j + 1)), k = scala(c, .7 + .3 * Q[j][1]), q = scala(c, .7 + .3 * Q[j + 1][1]); FL.tri(A, C, B, k, q,
     k, g(N(i, j)), g(N(i + 1, j + 1)), g(N(i + 1, j))); FL.tri(A, D, C, k, q, q, g(N(i, j)), g(N(i, j + 1)), g(N(i + 1, j + 1))); }
 FL.da(su(m, 0, h * .99, 0), new T.TorusGeometry(r * .985, .07, 7, 44).rotateX(Math.PI / 2), BIANCO); FL.cil(su(m, 0, h * .74, 0), r * .86, r * .86, .05, 24,
   col('#f3d48a'));
}
// --- la ciambella glassata sul sottobicchiere di sughero
function ciambella(FO, FL, m, R) {
 FO.cil(m, R, R, .13, 32, col('#c79a63'), { ao: .7 }); FO.da(su(m, 0, .13, 0), new T.TorusGeometry(R * .93, .05, 6, 36).rotateX(Math.PI / 2), CORALLO);
   const a = R * .575, b = R * .375, y = .13 + b * .86; FO.da(su(m, 0, y, 0), new T.TorusGeometry(a, b, 14, 34).rotateX(Math.PI / 2).scale(1, .9, 1), (x,
     h) => misto(col('#b9702c'), col('#e9ab58'), smooth((h + b) / b)));
 FL.da(su(m, 0, y, 0), telo((s, t) => { const g = -s * TAU, o = .1 * Math.sin(g * 5 + 1) + .07 * Math.sin(g * 9), f = lerp(-.02 - o, Math.PI + .02 + o, t),
   q = b * (1.05 + .05 * Math.sin(Math.PI * t)); return [Math.cos(g) * (a - Math.cos(f) * q), Math.sin(f) * q * .92, Math.sin(g) * (a - Math.cos(f) * q)]; },
     48, 12), col('#ff6da6'), { ao: .8, su: 1.08 });
 const C = ['#ffffff', '#ffe14d', '#3fc4ff', '#7be06a', '#8a5bd6', '#ff8c2e'].map(c => col(c)); for (let i = 0; i < 54; i++) { const g = caso() * TAU, f =
   .55 + caso() * 2, q = b * 1.13; FL.da(su(m, Math.cos(g) * (a - Math.cos(f) * q), y + Math.sin(f) * q * .92, Math.sin(g) * (a - Math.cos(f) * q), caso() *
     3, 0, (f - Math.PI / 2) * .4), palla(.15, .045, .045, 6, 4), C[i % 6]); }
}
// --- la margherita nel suo cartone: otto spicchi, uno già mangiato e uno tirato un po' fuori con i fili di mozzarella. Pomodoro e mozzarella sono dipinti
// (`Arte.pizza`); in rilievo il cornicione, con le bolle bruciacchiate, e tre foglie di basilico. Restituisce la faccia di sopra, che ha un materiale suo.
const TAGLI = 2.5, SPICCHIO = TAU / 8;
function pizza(FO, FL, m, L) {
 const K = col('#cba384'), r = L * .438, P = SPICCHIO, a0 = TAGLI, y = .3, chiaro = col('#f7dfae'), oro = col('#e9a04a'), bruno = col('#7a3a14'); FO.box(m, L,
   .1, L, K, { ao: .8, su: .98 }); FO.cil(su(m, -.5, .1, .2), r * .8, r * .8, .012, 26, col('#a97f5c'), { ao: 1, su: 1 });
 for (let i = 0; i < 4; i++) { const b = su(m, 0, 0, 0, i * Math.PI / 2); FO.box(su(b, 0, 0, L / 2 - .07), L, .74, .14, i % 2 ? scala(K, .95) : K, {
   ao: .7 }); FO.box(su(b, 0, .74, L / 2 - .07), L - .3, .012, .05, scala(K, .62), { ao: 1, su: 1 }); }
 const sta = i => i ? m : su(m, Math.cos(a0 - P / 2) * .44, .02, Math.sin(a0 - P / 2) * .44, -.05), g0 = i => a0 - i * P - .012, g1 = i => a0 - (i + 1) * P +
   .012, onda = (g, q) => .03 * Math.sin(g * 7 + q * 2) + .025 * Math.sin(q * 5 - g * 3), p = [], uv = [], ix = [], v = new T.Vector3();
 for (let i = 0; i < 7; i++) { const M = sta(i), base = p.length / 3, A = 12, R = 9; for (let a = 0; a <= A; a++) for (let b = 0; b <= R; b++) { const g =
   lerp(g0(i), g1(i), a / A), q = .02 + (b / R) * (r - .42), x = Math.cos(g) * q, z = Math.sin(g) * q; v.set(x, y + onda(g, q) + .05 * smooth(q / .6),
     z).applyMatrix4(M); p.push(v.x, v.y, v.z); uv.push(x / r / 2 + .5, .5 - z / r / 2); }
  for (let a = 0; a < A; a++) for (let b = 0; b < R; b++) { const o = base + a * (R + 1) + b; ix.push(o, o + 1, o + R + 1, o + 1, o + R + 2, o + R + 1); }
  const bolla = g => .5 + .5 * Math.sin(g * 11 + 1) * Math.sin(g * 17), spesso = g => .4 + .1 * bolla(g) + .035 * Math.sin(g * 31), giro = (g, f, k = 1) => {
    const e = spesso(g), q = r - e * .92 + Math.cos(Math.PI - f) * e * k; return [Math.cos(g) * q, .1 + Math.sin(f) * e * 1.22 * k, Math.sin(g) * q]; };
  FO.da(M, telo((s, t) => giro(lerp(g0(i), g1(i), s), t * Math.PI), 18, 9), (x, Y, z) => { const g = Math.atan2(z, x), q = Math.hypot(x, z), b = bolla(g), n =
    Math.sin(g * 47 + q * 9) * Math.sin(g * 29 - q * 13); return misto(misto(oro, chiaro, clamp(.25 + .5 * smooth((r - .3 - q) / .3) + .2 * n, 0, 1)), bruno,
      smooth((b * .7 + n * .5 + Y * .5 - .85) / .3) * .85); });
  for (const [g, s] of [[g0(i), 1], [g1(i), -1]]) { FO.da(M, telo((a, b) => { const q = lerp(.02, r - .42, s > 0 ? 1 - a : a); return [Math.cos(g) * q, lerp(
    y + onda(g, q), .1, b), Math.sin(g) * q]; }, 5, 1), col('#f4d8a4'), { ao: .9 }); FO.da(M, telo((a, b) => giro(g, (s > 0 ? a : 1 - a) * Math.PI, Math.max(
      .02, b)), 8, 2), col('#f8e4b8'), { ao: 1 }); } }
 const su2 = (i, f, q, h = 0) => { const g = lerp(g0(i), g1(i), f); return su(sta(i), Math.cos(g) * q * r, y + .05 + onda(g, q * r) + h, Math.sin(g) * q * r);
   };
 for (const [i, f, q, a] of [[2, .5, .5, 2.2], [4, .3, .58, .4], [6, .4, .34, 4.4]]) FL.da(su(su2(i, f, q, .07), 0, 0, 0, a), telo((s, t) => { const X = s *
   2 - 1, w = .46 * Math.sqrt(Math.max(0, 1 - X * X)) * (1 - X * .3); return [X * .84, .24 * (1 - X * X) - .1 * Math.abs(t * 2 - 1) + .05 * X, (t * 2 - 1) *
     w]; }, 10, 6), (x, Y, z) => misto(col('#1f8a35'), col('#8edb6a'), Math.exp(-(z * z) / .0016) * .7 + .15 * Math.max(0, Math.cos((x - Math.abs(z)) * 26))),
       { ao: .92 });
 const A = (i, g, q, h) => { v.set(Math.cos(g) * q, h, Math.sin(g) * q).applyMatrix4(sta(i)); return v.toArray(); }; for (const q of [1.5, 2.1, 2.7]) {
   const a = A(0, g1(0), q, y - .02), b = A(1, g0(1), q + .1, y - .02); FL.da(null, tubo([a, [(a[0] + b[0]) / 2, a[1] - .1, (a[2] + b[2]) / 2], b], .045, 8,
     5), col('#ffe7a3'), { ao: 1 }); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
   g.setIndex(ix); g.computeVertexNormals(); return g;
}
// --- la bottiglia di bibita rovesciata, il collo verso la macchia
function bottiglia(FL, m, l) {
 const k = l / 7.55, Q = [[0, 0], [.84, 0], [1, .16], [1.05, .5], [.98, 1], [1.04, 1.45], [1.04, 3.7], [.97, 4.25], [.66, 5.35], [.45, 6.1], [.4, 6.75], [.5,
   6.8], [.5, 7.0], [.4, 7.05], [.4, 7.5], [.31, 7.55], [.3, 7.1]].map(([r, y]) => [r * k, y * k]), V = col('#4a1a10');
 FL.tornio(m, Q, 26, (x, y, z) => misto(V, col('#8c3a1c'), smooth((Math.atan2(z, x) + 2.4) / 1.6) * .4 + (y > 5.2 * k ? .35 : 0)), {}); FL.da(m,
   new T.CylinderGeometry(1.065 * k, 1.065 * k, 1.75 * k, 28, 1, true).translate(0, 2.6 * k, 0), TURCHESE); for (const y of [1.78, 3.42]) FL.da(m,
     new T.CylinderGeometry(1.075 * k, 1.075 * k, .12 * k, 28, 1, true).translate(0, y * k, 0), BIANCO);
 for (let i = 0; i < 11; i++) { const g = i * 2.4, r = .12 + (i * 5 % 4) * .07; FL.da(su(m, Math.cos(g) * 1.06 * k, (2 + (i * 7 % 11) / 11 * 1.25) * k,
   Math.sin(g) * 1.06 * k, -g, 0, 0), palla(.025, r, r, 12, 8), i % 3 ? BIANCO : GIALLO); }
}
// Il suo tappo, a vite: lo stesso turchese dell'etichetta, il bordo zigrinato e il tondo bianco e giallo sopra.
function tappo(FL, m, r) {
 const h = r * 1.02, C = TURCHESE; FL.da(m, new T.CylinderGeometry(r * .93, r * .97, h, 26).translate(0, h / 2, 0), C, { ao: .7, su: 1.08 }); for (let i = 0;
   i < 22; i++) { const a = i / 22 * TAU; FL.box(su(m, Math.cos(a) * r * .95, .02, Math.sin(a) * r * .95, -a), .09, h * .8, .075, scala(C, 1.12), {
     ao: .72 }); } FL.da(m, new T.TorusGeometry(r * .97, .045, 6, 28).rotateX(Math.PI / 2).translate(0, .05, 0), scala(C, .8)); FL.cil(su(m, 0, h, 0), r *
       .74, r * .74, .025, 26, BIANCO, { ao: 1 }); FL.cil(su(m, 0, h + .02, 0), r * .42, r * .42, .025, 22, GIALLO, { ao: 1 });
}
// --- il sacchetto di patatine, di stagnola, aperto a sinistra; una patatina è una sella dorata
function sacchetto(FL, m, l, w) {
 const H = 1.75, a = (X, Z) => H * (1 - Math.max(0, X) ** 5) * Math.sqrt(Math.max(0, 1 - Z * Z)) * (1 + .05 * Math.sin(X * 9 + Z * 4)) * lerp(.78, 1, smooth((
   X + 1) / .7)), G = (X, Z, s) => [X * l / 2, s > 0 ? .1 + a(X, Z) : .03, Z * w / 2 * (1 - .12 * smooth((X - .5) / .5) + .03 * Math.sin(X * 14))], R = col(
     '#e3262b'), Y = col('#ffc52e'), S = col('#dfe6ee'), K = col('#e08a24');
 FL.da(m, telo((s, t) => G(s * 2 - 1, t * 2 - 1, 1), 60, 26), (x, y, z) => { const X = x / (l / 2), d = Math.hypot(x - .1, z * 1.15), g = Math.atan2(z, x -
   .1); return Math.abs(X) > .87 ? S : Math.hypot((x - .1) * .8, z * 1.5) < .72 ? K : d < 1.25 + .28 * Math.sign(Math.sin(g * 11)) ? Y : Math.abs(X) > .8 ?
     scala(R, .7) : R; }, { ao: .78, su: 1.14 }); FL.da(su(m, -l / 2 + .06, .1, 0), telo((s, t) => { const Z = s * 2 - 1; return [.5 * (1 - t), a(-1, Z) * t,
       Z * w / 2]; }, 12, 3), col('#6a4a2a'));
}
function patatina(F, m, k = 1) { F.da(m, telo((s, t) => { const g = -s * TAU, q = t, x = Math.cos(g) * q * .72, z = Math.sin(g) * q * .52; return [x, .3 * (
  x * x - z * z * 1.5) + .1, z].map(v => v * k); }, 18, 4), (x, y, z) => misto(col('#f6bd54'), col('#b9691c'), smooth((Math.hypot(x / .72, z / .52) / k -
    .5) / .5) * .85), { ao: 1 }); }
// --- il telecomando su cui passa la scorciatoia: scocca bombata che finisce in due punte basse, tasti di gomma in rilievo (`TASTI`), che le ruote sentono uno a uno.
const TINTE_TASTI = { rosso: CORALLO, grigio: col('#7f8fc0'), panna: col('#f3f1ea'), anello: col('#dfe5f0'), turchese: TURCHESE, verde: VERDE, giallo: GIALLO,
  blu: col('#2f8dff') }, pende = u => Math.atan((dorso(u + .03) - dorso(u - .03)) / .06);
function telecomando(FL, m, { l, w }) {
 const r = .55, B = .12, A = col('#2c3d70'), C = col('#141c3a'), larga = u => { const k = Math.max(0, Math.abs(u) - (l / 2 - r)); return w / 2 - r +
   Math.sqrt(Math.max(0, r * r - k * k)); }; FL.da(m, mattone(l, w, .12, r, .03, 7), C);
 FL.da(m, telo((s, t) => { const u = lerp(-l / 2, l / 2, s), W = larga(u), H = dorso(u), k = Math.abs(t * 2 - 1), z = t < .5 ? -1 : 1, g = clamp((k -
   .62) / .22, 0, 1) * Math.PI / 2; return [u, k > .84 ? lerp(H - B, .02, (k - .84) / .16) : H - B + Math.cos(g) * B, z * (k < .62 ? k / .62 * (W - B) : W -
     B + Math.sin(g) * B)]; }, 34, 30), (x, y, z) => { const d = larga(x) - Math.abs(z); return misto(d < .2 && d > .1 ? col('#5b72b8') : A, C, smooth((.12 -
       d) / .06)); }, { ao: .95, su: 1.04 });
 FL.da(su(m, -l / 2 + .04, .02, 0), mattone(.14, .8, .11, .05, .02, 3), col('#7a1626')); for (const t of TASTI) { const q = su(m, t.u, dorso(t.u) - .04, t.v,
   0, 0, pende(t.u)), h = t.h + .04, R = t.l / 2, c = TINTE_TASTI[t.c]; if (t.r) FL.tornio(q, [[R + .03, 0], [R + .02, h * .5], [R - .02, h - .03], [R - .07,
     h], [.001, h + .01]], 28, c); else FL.da(q, mattone(t.l, t.w, h, .1, .035, 4), c, { ao: .8, su: 1.05 }); }
 for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; FL.cil(su(m, .5 + Math.cos(a) * .44, dorso(.5) + .088, Math.sin(a) * .44), .05, .05, .012, 10, col(
   '#5d6c9c'), { ao: 1 }); } FL.cil(su(m, -2.3, dorso(-2.3) - .005, 0, 0, 0, pende(-2.3)), .06, .06, .03, 10, col('#ff3b30'), { ao: 1, su: 1.4 });
}
// I segni sopra i tasti: un quadratino per tasto, letti da un foglio solo (`Arte.segni`). Si leggono tenendo il telecomando dalla coda.
const SEGNI = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '0', '*', 'acceso', 'quadro', '+', 'pausa'];
function segni(m) {
 const p = [], uv = [], ix = [], v = new T.Vector3(), k = .155; for (const t of TASTI) { const n = SEGNI.indexOf(t.s); if (n < 0) continue; const o =
   p.length / 3, X = n % 4, Y = n >> 2; for (const [a, b] of [[1, -1], [1, 1], [-1, 1], [-1, -1]]) { const u = t.u - a * k; v.set(u, dorso(u) + t.h + .014,
     t.v - b * k).applyMatrix4(m); p.push(v.x, v.y, v.z); uv.push((X + (b + 1) / 2) / 4, 1 - (Y + (1 - a) / 2) / 4); } ix.push(o, o + 2, o + 1, o, o + 3, o +
       2); }
 const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
   g.setIndex(ix); g.computeVertexNormals(); return g;
}
// --- una cartuccia di gioco: guscio colorato, etichetta chiara con una stella o un fulmine
function cartuccia(FL, m, c, stella) {
 FL.da(m, mattone(2.55, 2.7, .52, .22, .06, 5), c, { ao: .7 }); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) FL.box(su(m, s * 1.05, .5, .55 + i *
   .28), .26, .05, .12, scala(c, .7)); FL.da(su(m, 0, .5, -.32), mattone(1.8, 1.5, .04, .16, .01), BIANCO, { ao: 1 });
 const f = new T.Shape((stella ? Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? .24 : .56; return [Math.cos(a) *
   r, Math.sin(a) * r]; }) : [[.1, -.6], [-.36, .1], [-.04, .1], [-.14, .6], [.36, -.12], [.04, -.12]]).map(([x, y]) => new T.Vector2(x, -y))); FL.da(su(m, 0,
     .535, -.32), new T.ExtrudeGeometry(f, { depth: .02, bevelEnabled: false }).rotateX(-Math.PI / 2), stella ? GIALLO : VIOLA, { ao: 1 });
}
// --- la pianta: treppiede di legno, vaso chiaro con una fascia, foglie larghe ognuna sul suo gambo
function pianta(FO, FL, m, alta) {
 for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + .5; FO.da(null, tubo([[Math.cos(a) * 3.1, 0, Math.sin(a) * 3.1], [Math.cos(a) * 2.45, alta + .9,
   Math.sin(a) * 2.45]].map(q => new T.Vector3(...q).applyMatrix4(m).toArray()), .3, 2, 8), LEGNO); } FO.da(su(m, 0, alta - .9, 0), new T.TorusGeometry(2.45,
     .24, 8, 30).rotateX(Math.PI / 2), LEGNO); const V = su(m, 0, alta - .7, 0), H = 5.3;
 FL.tornio(V, [[0, 0], [1.75, 0], [1.95, .2], [2.4, 3.4], [2.62, 4.9], [2.72, 5.05], [2.72, H], [2.45, H], [2.36, 4.7]], 34, (x, y) => y > 2 && y < 3.3 ?
   TURCHESE : BIANCO, { ao: .8 }); FO.cil(su(V, 0, 4.7, 0), 2.38, 2.38, .1, 26, col('#4a2f1f'));
 for (let i = 0; i < 17; i++) { const g = i * 2.4 + .3, k = i / 16, e = lerp(1.32, .42, k), S = lerp(5.4, 3.7, k) * (1 + .12 * Math.sin(i * 5)), l = lerp(4.2,
   5.2, (i * 7 % 10) / 10), q = su(V, 0, 4.7, 0, -g), X = Math.cos(e) * S, Y = Math.sin(e) * S; FO.da(q, tubo([[.2, 0, 0], [X * .45, Y * .62, 0], [X, Y, 0]],
     .1, 7, 5), col('#5aa84f'));
  FL.da(su(q, X, Y, 0, 0, .25 * Math.sin(i * 3)), telo((s, t) => { const c = t * 2 - 1, w = 1.62 * Math.sin(Math.PI * Math.min(1, .04 + s *
    .96) ** .72) ** .8, a = e * .55; return [l * (Math.cos(a) * s + .02 * s), l * (Math.sin(a) * s - .55 * s * s) + Math.abs(c) * w * .3, c * w]; }, 12, 6), (
      x, y, z) => misto(scala(col('#1c7d47'), 1 - .12 * (i % 3)), col('#a6e57f'), clamp(Math.exp(-(z * z) / .012) * .85 + .3 * Math.max(0, Math.cos((x -
        Math.abs(z) * .9) * 7)) ** 5, 0, 1)), { ao: .8 }); }
}
// --- gli occhiali di cartone per il cinema in rilievo: una lente rossa, una azzurra
function occhiali(FO, FL, m) { FO.da(m, mattone(3.9, 1.35, .1, .25, .02), BIANCO); for (const s of [-1, 1]) { FL.da(su(m, s * .98, .1, .02), mattone(1.35,
  .85, .03, .2, .01), s < 0 ? col('#ff2b2b') : col('#19b8ff')); FO.da(su(m, s * 1.95, .05, -.55, s * .3), mattone(.42, 3.1, .07, .12, .02).translate(s * .1,
    0, -1.4), scala(BIANCO, .95)); } }
// --- il bicchiere di bibita con ghiaccio, cannuccia e limone. Il vetro è a parte (`vetro`), perché si vede attraverso.
function bicchiere(FO, FL, m, r, h) {
 FL.da(su(m, 0, .12, 0), new T.CylinderGeometry(r * .93, r * .79, h * .74, 26).translate(0, h * .37, 0), (x, y) => misto(col('#3a1006'), col('#8f3a12'),
   smooth((y / (h * .74) - .25) / .75))); FL.da(su(m, 0, .12 + h * .74, 0), new T.TorusGeometry(r * .84, .07, 6, 26).rotateX(Math.PI / 2), col('#f3d9b0'));
     for (let i = 0; i < 12; i++) { const a = i * 2.4, q = r * (.2 + (i * 5 % 7) * .085); tonda(FL, su(m, Math.cos(a) * q, .13 + h * .74, Math.sin(a) * q),
       .05 + (i % 3) * .02, col('#f3d9b0'), 7); } for (let i = 0; i < 4; i++) FL.da(su(m, Math.cos(i * 1.7) * r * .42, h * .78 + i % 2 * .1, Math.sin(i *
         1.7) * r * .42, i, .4, .3), mattone(.62, .62, .55, .12, .05), col('#dff4ff'), { ao: .95 });
 for (let i = 0; i < 9; i++) FL.cil(su(m, -.18 + i * .055, .5 + i * .42, -.2, 0, 0, -.13), .1, .1, .43, 10, i % 2 ? BIANCO : CORALLO, { ao: 1, su: 1 });
   FL.da(su(m, r * .92, h * .98, .1, .2, 0, .12), new T.CylinderGeometry(.6, .6, .1, 22).rotateX(Math.PI / 2), GIALLO); FL.da(su(m, r * .92, h * .98, .1, .2,
     0, .12), new T.CylinderGeometry(.5, .5, .115, 22).rotateX(Math.PI / 2), col('#fff3a8'));
 return new T.LatheGeometry([[r * .8, 0], [r * .82, .02], [r, h], [r * .95, h], [r * .78, .14]].map(p => new T.Vector2(...p)), 28).applyMatrix4(m);
}
void caso;
return { scala, su, misto, tonda, BIANCO, NOTTE, ACCIAIO, TURCHESE, CORALLO, GIALLO, LEGNO, VERDE, VIOLA, PANNA, popcorn, orsetto, FORME, GOMMOSI, gatto,
  tinteCoda, controller, cuscino, ciotola, ciambella, pizza, bottiglia, tappo, sacchetto, patatina, telecomando, SEGNI, segni, cartuccia, pianta, occhiali,
    bicchiere };
})();

B.arte = (() => {
const { tela, caso } = A.fab;
const { TAU } = A.forme;
const { P, N, LARGA, SOFA, TAVOLO, RIVISTE, BRICIOLE, aP, lato, TAGLIO, CIOTOLA, GATTO, PAD, CUSCINO, CIAMBELLA, PIZZA, BICCHIERE, TV, CONSOLE, OCCHIALI,
  CARTUCCE } = B.pista;
// Le tele del salotto, disegnate nel browser: velluto, legno, tappeto, copertine senza parole, e il velo con la strada.
// Il velluto: quasi bianco, prende il colore dal cuscino. Pelo corto in due versi e chiazze larghe dove ci si è seduti.
const velluto = () => tela(512, 512, (x, w) => { x.fillStyle = '#dcdcdc'; x.fillRect(0, 0, w, w);
 for (let i = 0; i < 46; i++) { const X = caso() * w, Y = caso() * w, r = 50 + caso() * 110; for (const [a, b] of [[0, 0], [w, 0], [0, w], [w, w], [-w, 0], [
   0, -w]]) { const g = x.createRadialGradient(X + a, Y + b, 0, X + a, Y + b, r), c = i % 2 ? '255,255,255' : '120,130,140'; g.addColorStop(0,
     `rgba(${c},.13)`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.fillRect(0, 0, w, w); } }
 for (let i = 0; i < 15000; i++) { const X = caso() * w, Y = caso() * w, l = 3 + caso() * 5, d = i % 3 ? 1 : -1; x.strokeStyle = caso() < .5 ?
   'rgba(255,255,255,.13)' : 'rgba(60,70,80,.1)'; x.lineWidth = 1; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + l, Y + l * .55 * d); x.stroke(); } }, {
     rep: true });
// Il piano del tavolino: tavole lunghe, venature, qualche nodo. Copre 28 x 35 unità in un colpo solo.
const legno = () => tela(1024, 1280, (x, w, h) => { const n = 7, q = h / n, C = ['#a5653a', '#97592f', '#ad6f42', '#9f6035', '#92552c', '#a96a3e', '#9b5d32'];
  for (let i = 0; i < n; i++) { x.fillStyle = C[i]; x.fillRect(0, i * q, w, q); x.save(); x.beginPath(); x.rect(0, i * q, w, q); x.clip();
  const nodo = [caso() * w, (i + .3 + caso() * .4) * q, 12 + caso() * 16]; for (let j = 0; j < 40; j++) { const y0 = (i + j / 40) * q, a = caso() * 6, k = 1 +
    caso() * 2; x.strokeStyle = caso() < .6 ? `rgba(74,34,14,${.1 + caso() * .2})` : 'rgba(255,206,150,.13)'; x.lineWidth = .8 + caso() * 2.2; x.beginPath();
      for (let X = 0; X <= w; X += 16) { const d = X - nodo[0], e = y0 - nodo[1], s = Math.exp(-d * d / 9000) * Math.sign(e || 1) * nodo[2] * Math.exp(
        -Math.abs(e) / 26); const y = y0 + Math.sin(X * .004 * k + a) * 4 + s; if (X) x.lineTo(X, y); else x.moveTo(X, y); } x.stroke(); }
  if (i % 3 === 1) { x.fillStyle = 'rgba(92,44,16,.5)'; x.beginPath(); x.ellipse(nodo[0], nodo[1], nodo[2] * .8, nodo[2] * .5, 0, 0, TAU); x.fill();
    } x.restore(); x.fillStyle = 'rgba(70,34,12,.55)'; x.fillRect(0, i * q - 2, w, 3.5); x.fillStyle = 'rgba(255,222,170,.3)'; x.fillRect(0, i * q + 2, w,
      2.5); } });
// Il tappeto: rombi grandi e righe, lana chiara con i colori caldi. Sta mezzo metro più in basso.
const tappeto = () => tela(1024, 1024, (x, w) => { x.fillStyle = '#efdfc3'; x.fillRect(0, 0, w, w); const q = w / 8, C = ['#c8503a', '#24505f', '#e2a33c',
  '#7f2f3b']; const rombo = (X, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(X, Y - r); x.lineTo(X + r * .8, Y); x.lineTo(X, Y + r); x.lineTo(X -
    r * .8, Y); x.closePath(); x.fill(); };
 for (let i = -1; i < 9; i++) for (let j = -1; j < 9; j++) { const X = (i + (j & 1 ? .5 : 0)) * q + q / 2, Y = j * q + q / 2, c = C[(i + j * 2 + 16) % 4];
   rombo(X, Y, q * .5, c); rombo(X, Y, q * .34, '#efdfc3'); rombo(X, Y, q * .2, C[(i + j + 17) % 4]); }
 for (const y of [0, 1]) { x.fillStyle = '#7f2f3b'; x.fillRect(0, y * (w - 46), w, 46); x.fillStyle = '#efdfc3'; for (let i = 0; i < 32; i++) { x.beginPath();
   x.moveTo(i * 32, y * (w - 46) + 38); x.lineTo(i * 32 + 16, y * (w - 46) + 8); x.lineTo(i * 32 + 32, y * (w - 46) + 38); x.fill(); } }
 for (let i = 0; i < 26000; i++) { x.fillStyle = caso() < .5 ? 'rgba(255,248,230,.14)' : 'rgba(60,30,20,.1)'; x.fillRect(caso() * w, caso() * w, 1.5, 5); } });
const parquet = () => tela(512, 512, (x, w) => { const C = ['#8a5230', '#7d4929', '#955b37', '#84502f']; for (let j = 0; j < 8; j++) for (let i = -1; i < 3;
  i++) { x.fillStyle = C[(i * 3 + j * 5 + 9) % 4]; const X = i * 256 + (j % 2) * 128, Y = j * 64; x.fillRect(X, Y, 254, 62); for (let k = 0; k < 7; k++) {
    x.fillStyle = 'rgba(50,24,10,.14)'; x.fillRect(X + caso() * 90, Y + caso() * 60, 60 + caso() * 100, 1.5); } x.strokeStyle = 'rgba(40,20,10,.6)';
      x.lineWidth = 2; x.strokeRect(X, Y, 255, 63); } }, { rep: true });
// Le copertine: due riviste per coppia, 35 x 22 centimetri l'una, disegni piatti e nessuna parola. x, y da 0 a 1; la prima coppia va dal divano al tavolino.
const sole = (x, X, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fill(); }, forma = (x, c, ...q) => { x.fillStyle = c; x.beginPath(
  ); q.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill(); };
const cielo = (x, w, h, ...c) => { const g = x.createLinearGradient(0, 0, 0, h); c.forEach((q, i) => g.addColorStop(i / (c.length - 1), q)); x.fillStyle = g;
  x.fillRect(0, 0, w, h); };
const DISEGNI = {
 monti(x, w, h) { cielo(x, w, h, '#ff8f6b', '#ffc27a', '#ffe7b0'); sole(x, w * .7, h * .36, h * .15, '#fff6d8'); forma(x, '#8d6fb0', [0, h * .62], [w * .16,
   h * .4], [w * .3, h * .58], [w * .46, h * .34], [w * .66, h * .6], [w * .84, h * .42], [w, h * .6], [w, h], [0, h]);
  forma(x, '#4d4f93', [0, h * .8], [w * .24, h * .3], [w * .5, h * .78], [w * .72, h * .38], [w, h * .74], [w, h], [0, h]); forma(x, '#fff', [w * .24, h *
    .3], [w * .175, h * .435], [w * .215, h * .41], [w * .245, h * .47], [w * .275, h * .42], [w * .315, h * .445]); forma(x, '#fff', [w * .72, h * .38], [w *
      .665, h * .49], [w * .7, h * .47], [w * .73, h * .52], [w * .755, h * .47], [w * .795, h * .485]);
  forma(x, '#1f8a86', [0, h * .84], [w, h * .78], [w, h], [0, h]); for (let i = 0; i < 17; i++) { const X = (i + .4) / 17 * w, k = h * (.2 + (i * 7 % 5) *
    .025), Y = h * .95; forma(x, i % 2 ? '#0f4f55' : '#176369', [X, Y - k], [X + k * .26, Y], [X - k * .26, Y]); } },
 palco(x, w, h) { cielo(x, w, h, '#2b1150', '#6a1f86', '#d1377f'); for (const [a, c] of [[.12, '#ffd34d'], [.38, '#5fe3ff'], [.66, '#ff8ad0'], [.9,
   '#ffd34d']]) { x.globalAlpha = .34; forma(x, c, [w * a, 0], [w * (.2 + a * .5), h], [w * (.42 + a * .5), h]); } x.globalAlpha = 1; for (let i = 0; i < 30;
     i++) sole(x, (i * 71 % 97) / 97 * w, (i * 37 % 41) / 41 * h * .5, 2 + i % 3, 'rgba(255,255,255,.75)');
  x.fillStyle = '#1b0a35'; x.beginPath(); x.ellipse(w * .5, h * 1.04, w * .7, h * .2, 0, 0, TAU); x.fill(); x.save(); x.translate(w * .5, h * .52); x.rotate(
    -.7); x.fillStyle = '#3a1a10'; x.fillRect(h * .05, -h * .035, h * .56, h * .07); x.fillStyle = '#ffd34d'; for (let i = 0; i < 6; i++) x.fillRect(h * (
      .12 + i * .075), -h * .035, 3, h * .07); x.fillStyle = '#1b0a35'; x.beginPath(); x.roundRect(h * .58, -h * .06, h * .13, h * .12, 8); x.fill();
  x.fillStyle = '#ff5a3c'; x.beginPath(); x.moveTo(h * .1, -h * .1); x.bezierCurveTo(h * .02, -h * .06, 0, -h * .2, -h * .12, -h * .2); x.bezierCurveTo(-h *
    .34, -h * .2, -h * .36, h * .2, -h * .12, h * .2); x.bezierCurveTo(0, h * .2, h * .02, h * .06, h * .1, h * .1); x.closePath(); x.fill(); sole(x, -h *
      .09, 0, h * .062, '#1b0a35'); x.fillStyle = '#fff3d6'; x.fillRect(-h * .22, -h * .055, h * .03, h * .11); x.strokeStyle = 'rgba(255,255,255,.8)';
        x.lineWidth = 1.6; for (const d of [-.02, 0, .02]) { x.beginPath(); x.moveTo(-h * .2, h * d); x.lineTo(h * .6, h * d); x.stroke(); } x.restore(); },
 mare(x, w, h) { cielo(x, w, h, '#4fc3e8', '#a9ecf0', '#fff2c4'); sole(x, w * .2, h * .27, h * .12, '#ffd34d'); for (const [y, c] of [[.56, '#2aa7c9'], [.68,
   '#1a86b5'], [.82, '#136a9c']]) { x.fillStyle = c; x.beginPath(); x.moveTo(0, h); x.lineTo(0, h * y); for (let i = 0; i <= 40; i++) x.lineTo(i / 40 * w, h *
     y + Math.sin(i * .9 + y * 20) * h * .022); x.lineTo(w, h); x.fill(); }
  forma(x, '#ff6a45', [w * .56, h * .13], [w * .56, h * .54], [w * .39, h * .54]); forma(x, '#fff', [w * .575, h * .1], [w * .575, h * .54], [w * .75, h *
    .54]); forma(x, '#7a3f22', [w * .37, h * .585], [w * .79, h * .585], [w * .72, h * .7], [w * .43, h * .7]); x.fillStyle = 'rgba(255,255,255,.8)'; for (
      let i = 0; i < 9; i++) x.fillRect(w * (.08 + i * .105), h * (.76 + i % 3 * .06), w * .06, h * .012); x.strokeStyle = '#fff'; x.lineWidth = 4; for (
        const [a, b] of [[.33, .2], [.42, .14]]) { x.beginPath(); x.arc(w * a - 12, h * b, 12, Math.PI * 1.1, Math.PI * 1.9); x.arc(w * a + 12, h * b, 12,
          Math.PI * 1.1, Math.PI * 1.9); x.stroke(); } },
 calcio(x, w, h) { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? '#3fae49' : '#4dc158'; x.fillRect(i * w / 8, 0, w / 8 + 1, h); } x.strokeStyle =
   '#ffffffd0'; x.lineWidth = 6; x.strokeRect(w * .03, h * .06, w * .94, h * .88); x.beginPath(); x.arc(w * .5, h * .5, h * .27, 0, TAU); x.moveTo(w * .5, h *
     .06); x.lineTo(w * .5, h * .94); x.stroke(); x.strokeRect(w * .03, h * .26, w * .12, h * .48); x.strokeRect(w * .85, h * .26, w * .12, h * .48);
  const X = w * .5, Y = h * .5, R = h * .2; x.fillStyle = 'rgba(20,60,20,.4)'; x.beginPath(); x.ellipse(X + 10, Y + 14, R * 1.04, R, 0, 0, TAU); x.fill();
    sole(x, X, Y, R, '#fff'); x.save(); x.beginPath(); x.arc(X, Y, R, 0, TAU); x.clip(); const penta = (a, b, r, g) => forma(x, '#1c2436', ...Array.from({
      length: 5 }, (_, i) => [a + Math.cos(g + i * TAU / 5) * r, b + Math.sin(g + i * TAU / 5) * r])); penta(X, Y, R * .36, -Math.PI / 2); for (let i = 0; i <
        5; i++) { const g = -Math.PI / 2 + i * TAU / 5; penta(X + Math.cos(g) * R * .98, Y + Math.sin(g) * R * .98, R * .34, g + Math.PI); x.strokeStyle =
          '#1c2436'; x.lineWidth = 4; x.beginPath(); x.moveTo(X + Math.cos(g) * R * .36, Y + Math.sin(g) * R * .36); x.lineTo(X + Math.cos(g) * R * .7, Y +
            Math.sin(g) * R * .7); x.stroke(); } x.restore(); },
};
const copertine = (a, b) => tela(1536, 480, (x, w, h) => { [a, b].forEach((n, i) => { x.save(); x.translate(i * w / 2, 0); x.fillStyle = '#fffaf0';
  x.fillRect(0, 0, w / 2, h); x.beginPath(); x.rect(13, 13, w / 2 - 26, h - 26); x.clip(); x.translate(13, 13); DISEGNI[n](x, w / 2 - 26, h - 26); x.restore(
    ); x.fillStyle = i ? 'rgba(20,20,40,.2)' : 'rgba(20,20,40,.12)'; x.fillRect(i * w / 2 + (i ? 0 : w / 2 - 7), 0, 7, h); }); x.fillStyle =
      'rgba(255,255,255,.1)'; x.beginPath(); x.moveTo(w * .1, 0); x.lineTo(w * .3, 0); x.lineTo(w * .16, h); x.lineTo(-w * .04, h); x.fill(); });
// Il velo steso su divano, riviste e tavolino, visto da sopra: la strada appena più chiara, le cuciture, il traguardo, le gommate, le ombre morbide.
const VELO = { x0: 2, z0: 2, x1: 88, z1: 49 };
const velo = () => { const k = 25, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = x.lineCap = 'round'; const S = SOFA;
 // le cuciture dei quattro cuscini: un'ombra nella gola e, di qua e di là, il punto chiaro del filo
 for (const [a, b] of [[S.x0, S.cx], [S.cx, S.x1]]) for (const [c, d] of [[S.z0, S.cz], [S.cz, S.z1]]) { for (const [m, q] of [[.1, .3], [.28, .16], [.55,
   .08]]) { x.strokeStyle = `rgba(6,40,54,${q})`; x.lineWidth = m * 2; x.beginPath(); x.roundRect(a, c, b - a, d - c, .9); x.stroke(); } x.strokeStyle =
     'rgba(214,250,246,.5)'; x.lineWidth = .075; x.setLineDash([.34, .24]); x.beginPath(); x.roundRect(a + 1.05, c + 1.05, b - a - 2.1, d - c - 2.1, 1.3);
       x.stroke(); x.setLineDash([]); }
 // le pieghe del velluto, che partono dagli angoli dei cuscini
 for (let i = 0; i < 74; i++) { const ax = [S.x0, S.cx, S.cx, S.x1][i % 4], az = [S.z0, S.cz, S.cz, S.z1][(i / 4 | 0) % 4], g = caso() * TAU, r0 = 1.2 + caso(
   ) * 1.4, l = 1.2 + caso() * 2.6, X = ax + Math.cos(g) * r0, Z = az + Math.sin(g) * r0; for (const [c, o, m] of [['6,44,58', 0, .5], ['6,44,58', 0, .22]]) {
     x.strokeStyle = `rgba(${c},${.035 + caso() * .035})`; x.lineWidth = m; x.beginPath(); x.moveTo(X + o, Z + o); x.quadraticCurveTo(X + Math.cos(g + .2) *
       l * .5 + o, Z + Math.sin(g + .2) * l * .5 + o, X + Math.cos(g) * l + o, Z + Math.sin(g) * l + o); x.stroke(); } }
 // il filo d'intarsio del tavolino
 for (const [m, c] of [[.55, 'rgba(255,224,170,.55)'], [.78, 'rgba(92,44,16,.45)']]) { x.strokeStyle = c; x.lineWidth = .1; x.beginPath(); x.roundRect(
   TAVOLO.x0 + m, TAVOLO.z0 + m, TAVOLO.x1 - TAVOLO.x0 - 2 * m, TAVOLO.z1 - TAVOLO.z0 - 2 * m, 1); x.stroke(); }
 for (const r of RIVISTE) x.clearRect(r.x0, r.z0, r.x1 - r.x0, r.z1 - r.z0); // sulla carta niente cuciture né intarsi
 // la strada: lo stesso piano, appena più chiaro e pulito
 const carta = () => RIVISTE.forEach(r => x.rect(r.x0, r.z0, r.x1 - r.x0, r.z1 - r.z0)); for (const [x0, x1, c, f] of [[0, 45, '126,220,226', .82], [45, 99,
   '255,216,176', .5], [0, 0, '255,255,255', .3]]) { x.save(); if (x1) { x.beginPath(); x.rect(x0, 0, x1 - x0, 60); x.clip(); } x.beginPath(); carta(); if (
     x1) x.rect(0, 0, 99, 60); x.clip('evenodd');
  for (const [w, a] of [[1.14, .05], [1.07, .06], [1.01, .1], [.94, .06]]) { x.fillStyle = `rgba(${c},${a * f})`; x.beginPath(); for (const s of [w, -w]) {
    P.forEach((p, i) => { const q = lato(p, p.w * s); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); } x.fill('evenodd'); } x.restore(
      ); }
 for (const s of [1, -1]) { x.strokeStyle = 'rgba(255,255,255,.55)'; x.lineWidth = .09; x.setLineDash([.5, .42]); x.beginPath(); P.forEach((p, i) => {
   const q = lato(p, s * p.w); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); x.stroke(); } x.setLineDash([]);
 { const p = aP(0), c = Math.cos(p.a), s = Math.sin(p.a), n = 12, q = LARGA * 2 / n; for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) { x.fillStyle = (
   i + j) % 2 ? '#1d2433' : '#fffaf0'; x.beginPath(); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const U = (i + u - 1) * q, V = (j + v) * q -
     LARGA; x.lineTo(p.x + U * c - V * s, p.z + U * s + V * c); } x.closePath(); x.fill(); } }
 for (let j = 0; j < 30; j++) { const i0 = Math.floor(caso() * N), v = (caso() - .5) * 2.4, n = 24 + caso() * 60 | 0, curva = Math.abs(P[i0].k), verso =
   Math.sign(P[i0].k || 1); if (curva < .035 && caso() < .75) continue; for (const d of [-.3, .3]) { x.strokeStyle = `rgba(20,34,50,${.05 + caso() * .07})`;
     x.lineWidth = .14; x.beginPath(); for (let i = 0; i < n; i++) { const p = P[(i0 + i) % N], q = lato(p, v + d + Math.sin(i / n * 3) * .5 * verso); if (
       i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); } x.stroke(); } }
 // la polvere d'oro delle patatine, e due fili che accompagnano verso il telecomando e poi di nuovo in strada
 x.save(); x.beginPath(); BRICIOLE.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fillStyle = 'rgba(255,196,76,.3)'; x.fill();
   x.clip(); for (let i = 0; i < 420; i++) { const [a, b] = BRICIOLE[i % BRICIOLE.length], [c, d] = [63, 13.1], u = Math.sqrt(caso()); x.fillStyle = i % 3 ?
     'rgba(255,214,110,.8)' : 'rgba(178,104,28,.5)'; x.beginPath(); x.ellipse(c + (a - c) * u + (caso() - .5), d + (b - d) * u + (caso() - .5), .03 + caso() *
       .09, .03 + caso() * .06, caso() * 3, 0, TAU); x.fill(); } x.restore();
 x.lineWidth = .1; x.strokeStyle = 'rgba(255,226,120,.75)'; for (const s of [-1, 1]) for (const [a, b] of [[.03, .17], [.76, .96]]) { x.beginPath();
   TAGLIO.filter(q => q.t >= a && q.t <= b).forEach((q, i, L) => { const n = L[Math.min(i + 1, L.length - 1)], m = L[Math.max(i - 1, 0)], l = Math.hypot(n.x -
     m.x, n.z - m.z) || 1, X = q.x - (n.z - m.z) / l * 1.05 * s, Z = q.z + (n.x - m.x) / l * 1.05 * s; if (i) x.lineTo(X, Z); else x.moveTo(X, Z); });
       x.stroke(); }
 // ombre morbide sotto le cose
 for (const [o, a, b] of [[CIOTOLA, 2.2, 2.2], [GATTO, 5, 4.6], [PAD, 1.7, 2.4], [CUSCINO, 4, 3.1], [CIAMBELLA, 1.9, 1.9], [PIZZA, 5.2, 5.2], [BICCHIERE, 1.4,
   1.4], [TV, 4.2, 1.7], [CONSOLE, 2.9, 2.1], ...CARTUCCE.map(o => [o, 1.8, 1.9]), [OCCHIALI, 2.4, 2.2]]) { const g = x.createRadialGradient(0, 0, .45, 0, 0,
     1); g.addColorStop(0, 'rgba(8,20,34,.42)'); g.addColorStop(1, 'rgba(8,20,34,0)'); x.save(); x.translate(o.x + .25, o.z + .2); x.rotate([CUSCINO, TV,
       CONSOLE, ...CARTUCCE].includes(o) ? o.a : 0); x.scale(a * 1.22, b * 1.22); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); }
 }, { srgb: false }); t.premultiplyAlpha = true; void RIVISTE; return t; };
// La margherita vista da sopra: pomodoro, mozzarella sciolta a chiazze con l'orlo appena dorato, qualche bolla scura, un filo d'olio.
const pizza = () => tela(512, 512, (x, w) => { const R = w / 2, chiazza = (X, Y, r, c, s) => { x.fillStyle = c; x.beginPath(); const q = Array.from({
  length: 9 }, (_, i) => { const a = i / 9 * TAU, k = r * (1 + .3 * Math.sin(i * 2.3 + s) + .16 * Math.sin(i * 4.1 + s * 3)); return [X + Math.cos(a) * k, Y +
    Math.sin(a) * k]; }); q.forEach((a, i) => { const b = q[(i + 1) % 9], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; i ? x.quadraticCurveTo(...a,
      ...m) : x.moveTo(...m); }); const b = q[1]; x.quadraticCurveTo(...q[0], (q[0][0] + b[0]) / 2, (q[0][1] + b[1]) / 2); x.fill(); };
 const sugo = x.createRadialGradient(R, R, 0, R, R, R); sugo.addColorStop(0, '#dc3f1c'); sugo.addColorStop(.8, '#c92f12'); sugo.addColorStop(1, '#8c1c0a');
   x.fillStyle = sugo; x.fillRect(0, 0, w, w); for (let i = 0; i < 1300; i++) { x.fillStyle = i % 2 ? 'rgba(255,130,66,.22)' : 'rgba(96,10,4,.2)';
     x.beginPath(); x.arc(caso() * w, caso() * w, 1 + caso() * 4, 0, TAU); x.fill(); }
 const M = Array.from({ length: 19 }, (_, i) => { const g = i * 2.4 + caso() * .4, q = Math.sqrt((i + .5) / 19) * R * .74; return [R + Math.cos(g) * q, R +
   Math.sin(g) * q, 21 + caso() * 19, caso() * 6]; }); for (const [k, c] of [[1.16, '#ec8a3a'], [1.07, '#ffd08a'], [.95, '#fff0cf'], [.66, '#fffdf5']]) for (
     const [X, Y, r, s] of M) chiazza(X, Y, r * k, c, s);
 for (let i = 0; i < 15; i++) { const [X, Y, r] = M[i], a = caso() * TAU, q = r * (.35 + caso() * .6), p = 3 + caso() * 6, x0 = X + Math.cos(a) * q, y0 = Y +
   Math.sin(a) * q, g = x.createRadialGradient(x0, y0, 0, x0, y0, p); g.addColorStop(0, 'rgba(150,72,22,.75)'); g.addColorStop(.6, 'rgba(214,136,60,.42)');
     g.addColorStop(1, 'rgba(230,150,60,0)'); x.fillStyle = g; x.fillRect(x0 - p, y0 - p, 2 * p, 2 * p); }
 for (let i = 0; i < 26; i++) { x.fillStyle = 'rgba(255,206,90,.3)'; x.beginPath(); x.ellipse(caso() * w, caso() * w, 3 + caso() * 8, 2 + caso() * 4, caso() *
   3, 0, TAU); x.fill(); } });
// I segni dei tasti del telecomando, in una griglia di quattro per quattro.
const segni = lista => tela(256, 256, x => { lista.forEach((s, n) => { const X = n % 4 * 64 + 32, Y = (n >> 2) * 64 + 32; x.fillStyle = x.strokeStyle = n <
  12 ? '#26315c' : '#ffffff'; x.lineWidth = 7; x.lineCap = 'round'; x.font = '800 50px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline =
    'middle'; x.beginPath();
 if (s === 'acceso') { x.arc(X, Y + 3, 17, -.9, Math.PI + .9); x.moveTo(X, Y - 20); x.lineTo(X, Y + 1); x.stroke(); } else if (s === 'quadro') x.strokeRect(
   X - 17, Y - 12, 34, 24); else if (s === 'pausa') { x.fillRect(X - 14, Y - 16, 10, 32); x.fillRect(X + 4, Y - 16, 10, 32); } else if (s === '-') x.fillRect(
     X - 14, Y - 4, 28, 8); else x.fillText(s, X, Y + 3); }); });
return { velluto, legno, tappeto, parquet, copertine, VELO, velo, pizza, segni };
})();

B.cordoli = (() => {
const { generatore } = A.base;
const { stendi } = A.bordo;
const { P, N, fuori, daTaglio, terreno, COLA, BRICIOLE, CAVO, CUSCINO, PAD, CIAMBELLA, CIOTOLA, RIVISTE, SOFA, REGOLE, locale } = B.pista;
const { GOMMOSI } = B.pezzi;
// Il bordo della strada: popcorn per quattro quinti, il resto orsetti gommosi. Dove il telecomando lascia e riprende la strada, sulle macchie e contro le cose
// che stanno già sul bordo non c'è niente.
const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * p.w * s, z = p.z + p.nz * p.w * s; return { x, z, p, t: p.i / N, s, libero: fuori(x, z) > -
  .03 }; }));
const CODA = Array.from({ length: 13 }, (_, i) => REGOLE.coda(i / 13 * REGOLE.CODA.giro)).flat().map(o => [o.x / 45, o.y / 45]); // ovunque passi la coda
const vicino = (L, q, r) => L.some(([x, z]) => Math.hypot(x - q.x, z - q.z) < r), dentro = (o, q, l, w) => { const { u, v } = locale(o, q.x, q.z);
  return Math.abs(u) < l && Math.abs(v) < w; }, tondo = (o, q, r) => Math.hypot(o.x - q.x, o.z - q.z) < r;
const occupato = q => { const { d, t } = daTaglio(q.x, q.z); return (t < .2 || t > .74) && d < 1.45 || vicino(COLA, q, .6) || vicino(BRICIOLE, q, .5) ||
  vicino(CAVO, q, .5) || dentro(CUSCINO, q, CUSCINO.l / 2 + .45, CUSCINO.w / 2 + .45) || dentro(PAD, q, PAD.l / 2 + .5, PAD.w / 2 + .6) ||
 tondo(CIAMBELLA, q, CIAMBELLA.r + .5) || vicino(CODA, q, .95) || tondo(CIOTOLA, q, CIOTOLA.r + .45) || RIVISTE.some(r => q.z > r.z0 - .3 && q.z < r.z1 +
   .3 && Math.min(Math.abs(q.x - r.x0), Math.abs(q.x - r.x1)) < .5) || Math.min(Math.abs(q.x - SOFA.cx), Math.abs(q.z - SOFA.cz)) < .45 && q.x < SOFA.x1; };
function posaCordoli() {
 const caso = generatore(47), pezzi = []; stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => { if (occupato(q)) return null; const u = caso(), v =
   caso(), altro = k % 5 === 3;
  return { tipo: altro ? 'orsetto' : 'popcorn', porta: false, ry: altro ? (u - .5) * 1.5 : u * 6.3, s: altro ? .92 + v * .08 : .8 + v * .16, c: altro ?
    GOMMOSI[(k / 5 | 0) % 5] : '#ffffff', k: altro ? 1 : .97 + v * .05 }; }, pezzi);
 for (const o of pezzi) { o.y = terreno(o.x, o.z) - .03; o.alza = 0; } return { pezzi };
}
return { RIGHE, posaCordoli };
})();

B.mosse = (() => {
const { Fab, col, tela } = A.fab;
const { PX, smooth, lerp, clamp } = A.base;
const { TAU, mattone } = A.forme;
const { REGOLE, APRE, P, N, GATTO, TELEFONO, TAVOLO, CIOTOLA, SALTANO, terreno } = B.pista;
const { gatto, tinteCoda, popcorn, CORALLO, NOTTE } = B.pezzi;
// Le cose che si muovono in salotto: il gatto che respira e muove la coda, il telefono che suona, la gara in diretta sulla televisione.
// Qui solo aspetto: quando e dove succedono lo decide la gara (`stato.js` legge, questo disegna).
// --- la coda: anelli di otto punti lungo una fila di centri, rifatti a ogni fotogramma
const ANELLI = 17, LATI = 8; class Coda {
 constructor(W) { const n = ANELLI * LATI, ix = [], c = []; this.p = new Float32Array(n * 3); this.n = new Float32Array(n * 3); for (let i = 0; i < ANELLI;
   i++) for (let j = 0; j < LATI; j++) { const k = tinteCoda(i / (ANELLI - 1)), o = .74 + .3 * (Math.sin(j / LATI * TAU) * .5 + .5); c.push(...k.map(v => v *
     o)); if (i) { const a = (i - 1) * LATI + j, b = (i - 1) * LATI + (j + 1) % LATI; ix.push(a, a + LATI, b, b, a + LATI, b + LATI); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(this.n, 3));
    g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.setIndex(ix); this.m = new T.Mesh(g, W.mat.opaco); this.m.castShadow =
      this.m.receiveShadow = true; this.m.frustumCulled = false; W.S.add(this.m); }
 stendi(Q) { const { p, n } = this; let o = 0; Q.forEach(([x, y, z, r], i) => { const a = Q[Math.max(0, i - 1)], b = Q[Math.min(Q.length - 1, i + 1)], dx = b[
   0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, sx = -dz / l, sz = dx / l; for (let j = 0; j < LATI; j++) { const g = j / LATI * TAU, c =
     Math.cos(g), s = Math.sin(g); n[o] = sx * c; p[o++] = x + sx * c * r; n[o] = s; p[o++] = y + s * r; n[o] = sz * c; p[o++] = z + sz * c * r; } }); for (
       const k of ['position', 'normal']) this.m.geometry.attributes[k].needsUpdate = true; }
}
// Dove passa la coda al tempo `t` lo dice la regola di gara: qui solo quanto è alta sul cuscino e la punta che si stringe. Punti [x, y, z, grossezza].
const coda = t => REGOLE.coda(t).map((q, i) => { const x = q.x / PX, z = q.y / PX, { k } = q, r = q.r / PX * (i === ANELLI - 1 ? .06 : i === ANELLI - 2 ?
  .78 : 1); return [x, terreno(x, z) + r * .9 + .5 * (1 - smooth(k * 3)) + .22 * smooth((k - .8) / .2), z, r]; });
// --- il telefono: custodia corallo, schermo con lo sfondo a onde; quando suona compare la cornetta
function telefono(W) {
 const { l, w, h } = TELEFONO, g = new T.Group, f = new Fab; f.da(null, mattone(l, w, h, .42, .06, 6), CORALLO, { ao: .8 }); f.da(null, mattone(l - .16, w -
   .16, h + .02, .36, .03, 6), NOTTE); const m = new T.Mesh(f.geo(), W.mat.lucido); m.castShadow = m.receiveShadow = true; g.add(m);
 const t = tela(420, 200, x => { x.save(); x.beginPath(); x.roundRect(0, 0, 420, 200, 34); x.clip(); const G = x.createLinearGradient(0, 0, 420, 200);
   G.addColorStop(0, '#3a1d8c'); G.addColorStop(.5, '#c93a8f'); G.addColorStop(1, '#ffb25e'); x.fillStyle = G; x.fillRect(0, 0, 420, 200); for (let i = 0; i <
     4; i++) { x.fillStyle = `rgba(255,255,255,${.07 + i * .03})`; x.beginPath(); x.moveTo(0, 200); for (let X = 0; X <= 420; X += 12) x.lineTo(X, 112 + i *
       22 + Math.sin(X * .018 + i * 1.6) * 20); x.lineTo(420, 200); x.fill(); }
  x.restore(); });
 const e = tela(420, 200, x => {for (const [X, c, a] of [[118, '#2fc45a', -.7], [302, '#ff3b30', 1.65]]) { x.fillStyle = c; x.beginPath(); x.arc(X, 100, 44,
   0, TAU); x.fill(); x.save(); x.translate(X, 100); x.rotate(a); x.strokeStyle = '#fff'; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); x.arc(0, 15,
     25, Math.PI * 1.2, Math.PI * 1.8); x.stroke(); x.lineWidth = 16; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 20, 1); x.lineTo(s * 22, 8);
       x.stroke(); } x.restore(); } });
 const s = new T.Mesh(new T.PlaneGeometry(l - .3, w - .3).rotateX(-Math.PI / 2).translate(0, h + .032, 0), new T.MeshBasicMaterial({ map: t,
   transparent: true })), q = new T.Mesh(s.geometry, new T.MeshBasicMaterial({ map: e, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }));
     q.position.y = .01; g.add(s, q); g.rotation.order = 'YXZ'; W.S.add(g); return { g, s, q };
}
// --- la televisione mostra la gara vera, in pixel: la strada, il traguardo, un quadretto per auto
const SCHERMO = [192, 108]; const LINEA = Array.from({ length: 120 }, (_, i) => P[Math.round(i / 120 * N) % N]), K = [2.02, 6, 2.02, 2]; const inTv = (x,
  z) => [x * K[0] + K[1], z * K[2] + K[3]];
function schermo(W) { const t = tela(...SCHERMO, x => { x.fillStyle = '#1a1446'; x.fillRect(0, 0, ...SCHERMO); }, { pix: true }), fondo =
  document.createElement('canvas'); [fondo.width, fondo.height] = SCHERMO; const x = fondo.getContext('2d'); x.fillStyle = '#1c1a5e'; x.fillRect(0, 0,
    ...SCHERMO); for (let i = 0; i < 12; i++) for (let j = 0; j < 7; j++) if ((i + j) % 2) { x.fillStyle = '#23227a'; x.fillRect(i * 16, j * 16, 16, 16); }
 for (const [w, c] of [[11, '#ff5fa8'], [8.6, '#4fe0ff'], [7, '#33308f']]) { x.strokeStyle = c; x.lineWidth = w; x.lineJoin = 'round'; x.beginPath();
   LINEA.forEach((p, i) => { const q = inTv(p.x, p.z); if (i) x.lineTo(...q); else x.moveTo(...q); }); x.closePath(); x.stroke(); } const p = P[0], [a, b] =
     inTv(p.x, p.z); for (let i = 0; i < 7; i++) { x.fillStyle = i % 2 ? '#ffffff' : '#12103a'; x.fillRect(a - 1, b - 4 + i, 2, 1); } return { t, fondo }; }
// --- gli ultimi chicchi che scoppiano: ognuno salta fuori dalla ciotola al suo momento, fa un arco girando e resta sul velluto
function chicchi(W) { const m = new T.InstancedMesh(popcorn(.17), new T.MeshStandardMaterial({ vertexColors: true, roughness: .55 }), SALTANO.length);
  m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.visible = false; W.S.add(m); return m; }
const POSA = new T.Matrix4(), DOVE = new T.Vector3(), GIRA = new T.Quaternion(), ANGOLO = new T.Euler(), GRANDE = new T.Vector3();
function saltano(m, s) { m.visible = s != null; if (s == null || m.fermi) return; let ancora = false; SALTANO.forEach((q, i) => { const k = clamp((s -
  q.da) / q.dura, 0, 1), y0 = terreno(CIOTOLA.x, CIOTOLA.z) + CIOTOLA.h, y1 = terreno(q.x, q.z), x0 = CIOTOLA.x + (q.x - CIOTOLA.x) * .22, z0 = CIOTOLA.z + (
    q.z - CIOTOLA.z) * .22; ancora ||= k < 1;
 DOVE.set(lerp(x0, q.x, k), lerp(y0, y1, k) + q.su * 4 * k * (1 - k), lerp(z0, q.z, k)); GIRA.setFromEuler(ANGOLO.set((1 - k) * 9 + i, i * 2, (1 - k) * 7));
   m.setMatrixAt(i, POSA.compose(DOVE, GIRA, GRANDE.setScalar(s < q.da ? .001 : 1.05 + i % 4 * .07))); }); m.instanceMatrix.needsUpdate = true; m.fermi =
     !ancora; }
function prepara(W, posaTv) {
 const f = gatto(), m = new T.Mesh(f.geo(), W.mat.opaco); m.castShadow = m.receiveShadow = true; m.position.set(GATTO.x, terreno(GATTO.x, GATTO.z) - .12,
   GATTO.z); m.scale.setScalar(GATTO.s); W.S.add(m); const tv = schermo(W), s = new T.Mesh(new T.PlaneGeometry(posaTv.l, posaTv.h), new T.MeshBasicMaterial({
     map: tv.t })); s.applyMatrix4(posaTv.m); W.S.add(s);
 W.mosse = { gatto: m, coda: new Coda(W), telefono: telefono(W), chicchi: chicchi(W), tv, ultima: -1 }; W.mosse.coda.stendi(coda(0));
}
const SPENTO = new T.Color('#6a6a8c'), ACCESO = new T.Color('#ffffff');
function muovi(W, g, dt, t) {
 const m = W.mosse, r = .5 + .5 * Math.sin(t * 1.9); m.gatto.scale.set(GATTO.s * (1 + .008 * r), GATTO.s * (1 + .028 * r), GATTO.s * (1 + .01 * r));
   m.coda.stendi(coda(g.t));
 // il telefono: appoggiato di traverso; suona, vibra e a scatti scivola giù dal telecomando
 const { chiuso: a, aperto: b } = TELEFONO, s = g.apre, k = s == null ? 0 : smooth((s - APRE.suona) / APRE.scivola), trema = s != null && s < 1.7 ? smooth(
   s / .1) * smooth((1.7 - s) / .3) : 0, q = m.telefono.g, o = Math.sin(t * 74) * trema + (g.spinta == null ? 0 : Math.sin(g.spinta * 52) * Math.exp(
     -g.spinta * 6) * 1.6); q.position.set(lerp(a.x, b.x, k) + o * .05, TAVOLO.h + lerp(.37, .02, smooth(k * 1.6)), lerp(a.z, b.z, k) - Math.sin(k *
       Math.PI) * .5); q.rotation.set(lerp(.26, 0, smooth(k * 1.6)), -lerp(a.a, b.a, k) + o * .05, 0);
 m.telefono.s.material.color.copy(SPENTO).lerp(ACCESO, s == null ? 0 : s > 90 ? .35 : clamp(.4 + .6 * trema * (.6 + .4 * Math.sin(s * 12)), 0, 1));
   m.telefono.q.visible = s != null && s < 2.4; m.telefono.q.scale.setScalar(1 + .05 * Math.sin(t * 24) * trema);
 saltano(m.chicchi, g.crollo);
 // dieci volte al secondo la televisione ridisegna le auto
 const n = Math.floor(t * 10); if (n !== m.ultima && g.cars) { m.ultima = n; const x = m.tv.t.ctx; x.drawImage(m.tv.fondo, 0, 0); g.cars.forEach((c, i) => {
   if (c.via) return; const [X, Y] = inTv(c.rx, c.rz); x.fillStyle = '#12103a'; x.fillRect(Math.round(X) - 3, Math.round(Y) - 3, 6, 6); x.fillStyle =
     c.c?.profile?.color || TINTE[i % 8]; x.fillRect(Math.round(X) - 2, Math.round(Y) - 2, 4, 4); if (i === g.io && n % 6 < 4) { x.strokeStyle = '#ffffff';
       x.strokeRect(Math.round(X) - 4.5, Math.round(Y) - 4.5, 9, 9); } }); m.tv.t.needsUpdate = true; }
}
const TINTE = ['#ff3b30', '#2f8dff', '#ffd23c', '#5fe06a', '#ff8c2e', '#d06bff', '#ffffff', '#42e0d0'];
function nuova(W) { W.mosse.ultima = -1; W.mosse.chicchi.fermi = false; }
void col;
return { coda, SCHERMO, prepara, muovi, nuova };
})();

B.mondo = (() => {
const { Fab, col, mat, semina, caso, sfuma } = A.fab;
const { TAU, tubo, mattone, palla } = A.forme;
const { cordoli, appoggia } = A.cordoli;
const { lerp, smooth, clamp } = A.base;
const { spezza, zonaDi, saltabili } = A.celle;
const { telo, imbottito } = A.morbido;
const { metri: u, SOFA, FONDO, seduta, TAVOLO, TELECOMANDO, RIVISTE, quotaRivista, terreno, CUSCINO, PAD, BOTTIGLIA, CIOTOLA, CIAMBELLA, COLA, BRICIOLE, CAVO,
  PIZZA, BICCHIERE, PATATINE, OCCHIALI, TAPPO, TV, CONSOLE, CARTUCCE, PIANTA } = B.pista;
const Arte = B.arte;
const { posaCordoli } = B.cordoli;
const { prepara } = B.mosse;
const { scala, su, tonda, misto, BIANCO, NOTTE, ACCIAIO, TURCHESE, CORALLO, GIALLO, LEGNO, VERDE, VIOLA, FORME, popcorn, controller, cuscino, ciotola,
  ciambella, pizza, bottiglia, tappo, sacchetto, patatina, telecomando, segni, SEGNI, cartuccia, pianta, occhiali, bicchiere } = B.pezzi;
// Tutto ciò che sta fermo in salotto: il divano di velluto, il tavolino, le due coppie di riviste che fanno da ponte, il cavo, le cose da mangiare, e giù sul
// tappeto la televisione con la console. Tutto è in scala: `u(...)` riceve metri veri.
const TESSUTO = col('#2a93a3');
// I materiali del piano: `trama` è una tela, ripetuta ogni `passo` unità o stesa una volta sola su `area` [x0, z0, x1, z1]; `pelo` = il chiaro del velluto visto
// di taglio. Sopra passa il velo con la strada, che vale solo per le cose alla quota della gara, non per il pavimento.
function piano(W, m, { trama, passo = 5, area, pelo = 0 }) {
 const K = Arte.VELO, V = W.velo ??= { velo: { value: Arte.velo() }, vk: { value: new T.Vector4(K.x0, K.z0, 1 / (K.x1 - K.x0), 1 / (K.z1 - K.z0)) } }, un = {
   ...V, trama: { value: trama }, pelo: { value: pelo }, tk: { value: area ? new T.Vector4(area[0], area[3], 1 / (area[2] - area[0]), -1 / (area[3] - area[
     1])) : new T.Vector4(0, 0, 1 / passo, -1 / passo) } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP,vN;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;vN=normal;');
  s.fragmentShader = 'varying vec3 vP,vN;uniform sampler2D velo,trama;uniform vec4 vk,tk;uniform float pelo;\n' + s.fragmentShader.replace(
    '#include <color_fragment>', `#include <color_fragment>
  {vec3 a=abs(normalize(vN));vec2 q=a.y>.45?vP.xz:(a.x>a.z?vP.zy:vP.xy);diffuseColor.rgb*=texture2D(trama,(q-tk.xy)*tk.zw).rgb;
  q=(vP.xz-vk.xy)*vk.zw;if(vP.y>-.7&&a.y>.3&&q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}}`)
   .replace('#include <emissivemap_fragment>',
     '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*pelo*pow(1.-saturate(dot(normal,normalize(vViewPosition))),1.8);'); };
       return m; }
function costruisci(W) {
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti }; W.mat.cromo.roughness = .22; W.mat.lucido.roughness = .24; semina(83);
 c.velluto = piano(W, new T.MeshStandardMaterial({ vertexColors: true, roughness: .94 }), { trama: Arte.velluto(), passo: 6.5, pelo: .5 });
 pavimento(c); divano(c); tavolino(c); riviste(c); cavo(c); const tv = televisione(c); spuntino(c); giochi(c); lontano(c); prepara(W, tv);
 const sponde = posaCordoli().pezzi, forme = {}; for (const o of sponde) { const f = FORME[o.tipo]; o.tipo += zonaDi(o); forme[o.tipo] ??= f; }
 cordoli(W, sponde, forme, new T.MeshStandardMaterial({ vertexColors: true, roughness: .5 }), '#fff0c8'); saltabili(sponde); spezza(W);
}
function pavimento({ metti }) {
 const t = Arte.parquet(), P = new T.PlaneGeometry(190, 150).rotateX(-Math.PI / 2).translate(44, FONDO, 18); t.repeat.set(190 / 22, 150 / 22); metti(P,
   new T.MeshStandardMaterial({ map: t, roughness: .5, envMapIntensity: .5 }), { ombra: false }).receiveShadow = true;
 metti(new T.PlaneGeometry(46, 52).rotateX(-Math.PI / 2).translate(52, FONDO + .12, 20), new T.MeshStandardMaterial({ map: Arte.tappeto(), roughness: .95 }),
   { ombra: false }).receiveShadow = true;
}
// Il divano: la seduta è una rete più fitta vicino alle cuciture, poi i fianchi dei cuscini, la base, lo schienale e il bracciolo imbottiti.
function divano({ metti, velluto, FL }) {
 const S = SOFA, q = [0, .1, .24, .42, .64, .9, 1.2, 1.55], riga = (a, m, b) => [...new Set([[a, m], [m, b]].flatMap(([c, d]) => [...q.map(v => c + v), ...[1,
   2, 3, 4, 5, 6].map(i => lerp(c + 1.55, d - 1.55, i / 7)), ...q.map(v => d - v).reverse()]).map(v => +v.toFixed(4)))];
 const X = riga(S.x0, S.cx, S.x1), Q = riga(S.z0, S.cz, S.z1), p = [], n = [], k = [], ix = [], e = .05, L = X.length; for (const z of Q) for (const x of X) {
   const a = [seduta(x - e, z) - seduta(x + e, z), 2 * e, seduta(x, z - e) - seduta(x, z + e)], l = Math.hypot(...a), d = Math.min(...[S.x0, S.cx, S.x1].map(
     v => Math.abs(v - x)), ...[S.z0, S.cz, S.z1].map(v => Math.abs(v - z))); p.push(x, seduta(x, z), z); n.push(...a.map(v => v / l)); k.push(...scala(
       TESSUTO, lerp(.5, 1, smooth(d / .9)))); }
 for (let j = 1; j < Q.length; j++) for (let i = 1; i < L; i++) { const a = (j - 1) * L + i - 1; ix.push(a, a + L, a + 1, a + 1, a + L, a + L + 1);
   } const g = new T.BufferGeometry(); for (const [nome, v] of [['position', p], ['normal', n], ['color', k]]) g.setAttribute(nome,
     new T.Float32BufferAttribute(v, 3)); g.setIndex(ix); metti(g, velluto, { ombra: false }).receiveShadow = true;
 const F = new Fab, H = u(.17), sotto = (x, y) => scala(TESSUTO, lerp(.45, .95, smooth((y + H + .3) / H))), bordo = (a, b, davanti) => { F.da(null, telo((s,
   t) => { const w = davanti ? lerp(b - .04, a + .04, s) : lerp(a + .04, b - .04, s), y = -S.gola - t * H, f = .5 * Math.sin(Math.min(1, t * 1.15) *
     Math.PI) ** .6 - .1; return davanti ? [S.x1 + f, y, w] : [w, y, S.z1 + f]; }, 10, 9), (x, y) => sotto(x, y));
  const r = Array.from({ length: 9 }, (_, i) => lerp(a + .15, b - .15, i / 8)); F.da(null, tubo(r.map(w => davanti ? [S.x1 + .02, -S.gola + .02, w] : [w,
    -S.gola + .02, S.z1 + .02]), .13, 16, 6), scala(TESSUTO, 1.35)); }; bordo(S.z0, S.cz, true); bordo(S.cz, S.z1, true); bordo(S.x0, S.cx, false); bordo(
      S.cx, S.x1, false);
 const dal = (v0, v1, sc) => (x, y) => scala(TESSUTO, sc * lerp(.6, 1.04, smooth((y - v0) / (v1 - v0)))); F.da(mat(18.6, FONDO + 1.6, 21.6), imbottito(47.2,
   -FONDO - H - 2, 47.4, .8), scala(TESSUTO, .62), { ao: .6 });
 for (const [a, b] of [[-.6, S.cz - .1], [S.cz + .1, S.z1]]) { const m = mat(S.x0 - 4.35, -.75, (a + b) / 2, 0, 0, .05); F.da(m, imbottito(7.9, 7.6, b - a,
   1.8, .4), dal(0, 5, 1)); } F.da(mat(-5.4, -H, 21.6), imbottito(6, 14, 47.4, 1.6), dal(0, 12, .8)); F.da(mat((S.x0 + S.x1) / 2 + .4, -.75, S.z0 - 4.2),
     imbottito(S.x1 - S.x0 + 1.6, 6.5, 8.4, 2.3, .2), dal(0, 4.4, 1));
 metti(F.geo(), velluto).receiveShadow = true; for (const [x, z] of [[40.5, 0], [40.5, 43], [-3, 0], [-3, 43]]) FL.cil(mat(x, FONDO, z), .55, .85, 1.7, 14,
   LEGNO);
}
function tavolino({ W, metti, FL, FO }) {
 const t = TAVOLO, l = t.x1 - t.x0, w = t.z1 - t.z0, x = (t.x0 + t.x1) / 2, z = (t.z0 + t.z1) / 2; metti(mattone(l, w, t.spesso, t.r, .14, 8).translate(x,
   t.h - t.spesso, z), piano(W, new T.MeshPhysicalMaterial({ roughness: .6, clearcoat: .3, clearcoatRoughness: .34, envMapIntensity: .3 }), {
     trama: Arte.legno(), area: [t.x0, t.z0, t.x1, t.z1] })).receiveShadow = true;
 for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) FL.cil(mat(x + a * (l / 2 - 2.4), FONDO, z + b * (w / 2 - 2.4)), .5, .95, t.h - t.spesso - FONDO,
   14, scala(LEGNO, .8)); FO.da(mat(x, FONDO + 4.4, z), mattone(l - 4, w - 4, .6, 1, .1), scala(LEGNO, .7));
 const C = [CORALLO, GIALLO, TURCHESE, VIOLA, BIANCO]; for (let k = 0; k < 3; k++) for (let i = 0; i < 3 + k % 2; i++) FO.box(mat(t.x0 + 5.6, FONDO + 5 + i *
   .72, 14 + k * 9, .1 * (i % 3 - 1)), 5.6, .68, 7.6, C[(i + k * 2) % 5], { ao: .8 });
}
// Le riviste: carta lucida che segue la quota della regola, con il taglio delle pagine sui bordi.
function riviste({ W, metti, FO }) {
 RIVISTE.forEach((r, i) => { const g = telo((s, t) => { const x = lerp(r.x0, r.x1, s); const z = lerp(r.z0, r.z1, t); return [x, quotaRivista(x, z), z]; },
   60, 6); metti(g, piano(W, new T.MeshPhysicalMaterial({ roughness: .6, clearcoat: .22, clearcoatRoughness: .4, envMapIntensity: .3 }), {
     trama: Arte.copertine(...[['monti', 'palco'], ['mare', 'calcio']][i]), area: [r.x0, r.z0, r.x1, r.z1] })).receiveShadow = true;
  const C = col('#efe6d2'), D = col('#b9ac92'), h = .34; for (const [z, s] of [[r.z1, 1], [r.z0, -1]]) for (let j = 0; j < 3; j++) FO.da(null, telo((a, b) =>
    { const x = lerp(r.x0, r.x1, s > 0 ? a : 1 - a); return [x, quotaRivista(x, z) - (j + b) * h / 3, z]; }, 60, 1), j % 2 ? D : C, { ao: .9 }); });
}
// Il cavo del controller: esce dalla presa davanti della console, scavalca il bordo del tavolino, penzola nel vuoto e attraversa la strada sul velluto.
const presa = (x, y, z) => { const c = CONSOLE; return new T.Vector3(x, y, z).applyMatrix4(mat(c.x, TAVOLO.h, c.z, -c.a)).toArray(); };
function cavo({ FL }) {
 const h = TAVOLO.h, w = CONSOLE.w / 2, Q = [presa(-.66, .4, w + .5), presa(-.66, .36, w + .9), [55.95, h + .13, 30.05], [55.3, h - .8, 30], [53.3, -1, 29.2],
   [50, -2.5, 27.6], [46.6, -2, 25.6], [44.1, -.6, 24.3], [42.9, .06, 23.98], ...CAVO.filter((_, i) => i % 3 === 0).map(([a, z]) => [a, terreno(a, z) + .16,
     z])]; FL.da(null, tubo(Q, .145, Q.length * 3, 7), col('#22283f'), { ao: 1 });
}
// La televisione, girata verso il divano, e la console con le due prese davanti. Restituisce dove va lo schermo acceso.
function televisione({ FL, metti }) {
 const y = TAVOLO.h, o = TV, a = -o.a, B = mat(o.x, y, o.z, a), m = mat(o.x, y + .72, o.z, a, -.07), l = o.l, h = o.alto; FL.da(su(B, 0, 0, 0), mattone(3.6,
   1.3, .15, .6, .05, 8), NOTTE); FL.da(su(B, 0, .1, -.3), mattone(1.4, .34, 1.9, .14, .05), scala(NOTTE, .9));
 FL.da(m, imbottito(l, h, .4, .15), col('#131a30')); FL.da(su(m, 0, .7, -.42), imbottito(l * .62, h * .6, .55, .24), scala(NOTTE, .85)); FL.da(su(m, 0, .13,
   .19), mattone(l * .42, .07, .13, .03, .02), col('#3b4a7c')); FL.da(su(m, l / 2 - .5, .2, .2), palla(.07, .07, .03, 8, 6), VERDE);
 const c = CONSOLE, k = mat(c.x, y, c.z, -c.a), VI = col('#6e63b8'); FL.da(k, mattone(c.l, c.w, c.h, .42, .11, 6), col('#ece8f4'), { ao: .74 }); FL.da(su(k,
   0, .06, 0), mattone(c.l + .02, c.w + .02, .16, .42, .02, 6), VI); FL.da(su(k, 0, c.h - .01, -.5), mattone(2.5, .54, .06, .15, .02), VI); FL.da(su(k, 0,
     c.h - .1, -.5), mattone(2.05, .3, .86, .1, .05), TURCHESE, { ao: .85 }); FL.box(su(k, 0, c.h + .26, -.345), 1.55, .38, .02, BIANCO, { ao: 1, su: 1 });
 for (const [x, q] of [[-1.55, CORALLO], [1.55, ACCIAIO]]) FL.cil(su(k, x, c.h - .01, .62), .33, .3, .13, 20, q); for (const [s, q] of [[-1, TURCHESE], [1,
   CORALLO]]) { FL.box(su(k, s * .66, .17, c.w / 2 - .01), .74, .5, .06, q, { ao: 1 }); FL.box(su(k, s * .66, .23, c.w / 2 + .02), .58, .37, .05, col(
     '#0d1226'), { ao: 1 }); } FL.da(su(k, 1.75, .5, c.w / 2), palla(.075, .075, .04, 8, 6), VERDE);
 FL.box(su(k, -.66, .24, c.w / 2 + .3), .5, .33, .52, col('#3d4a78'), { ao: .8 }); for (const s of [-1, 0, 1]) FL.box(su(k, -.66, .55, c.w / 2 + .3 + s *
   .12), .4, .04, .05, col('#5d6c9c')); // la spina del controller, infilata
 cartuccia(FL, mat(CARTUCCE[0].x, y, CARTUCCE[0].z, -CARTUCCE[0].a), CORALLO, true); cartuccia(FL, mat(CARTUCCE[1].x, y, CARTUCCE[1].z, -CARTUCCE[1].a),
   TURCHESE, false);
 const luce = metti(new T.PlaneGeometry(12, 6.5).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: sfuma('tondo'), color: '#4a7dff', transparent: true,
   opacity: .13, blending: T.AdditiveBlending, depthWrite: false }), { ombra: false, riceve: false }); luce.rotation.y = a; luce.position.set(o.x + Math.sin(
     a) * 1.9, y + .03, o.z + Math.cos(a) * 1.9); luce.renderOrder = 1;
 return { m: m.clone().multiply(mat(0, h / 2 + .11, .212)), l: l - .42, h: (l - .42) / 1.714 };
}
// Le cose da mangiare e da bere, tutte sul tavolino tranne la ciotola del popcorn.
function spuntino({ W, FO, FL, metti }) {
 const h = TAVOLO.h, qui = (o, a = 0) => mat(o.x, terreno(o.x, o.z), o.z, a); { const c = CIOTOLA, y = seduta(c.x, c.z) - .1; ciotola(FL, mat(c.x, y, c.z),
   c); const L = []; for (let i = 0; i < 92; i++) { const g = i * 2.4, r = Math.sqrt((i + .5) / 92) * c.r * .84; L.push({ x: c.x + Math.cos(g) * r, y: y +
     c.h * .62 + (1 - (r / c.r) ** 2) * .4 + caso() * .1, z: c.z + Math.sin(g) * r, rx: caso() * 6, ry: caso() * 6, rz: caso() * 6, s: 1.02 + caso() * .34,
       k: .95 + caso() * .06 }); } appoggia(W, popcorn(.17), new T.MeshStandardMaterial({ vertexColors: true, roughness: .55 }), L)[0].m.frustumCulled =
         false; }
 ciambella(FO, FL, mat(CIAMBELLA.x, h, CIAMBELLA.z), CIAMBELLA.r); metti(pizza(FO, FL, mat(PIZZA.x, h, PIZZA.z, -PIZZA.a), PIZZA.l),
   new T.MeshPhysicalMaterial({ map: Arte.pizza(), roughness: .5, clearcoat: .45, clearcoatRoughness: .35, envMapIntensity: .7 })); const vetro = bicchiere(
     FO, FL, mat(BICCHIERE.x, h, BICCHIERE.z), BICCHIERE.r, u(.105)); metti(vetro, new T.MeshPhysicalMaterial({ color: '#dff3ff', transparent: true,
       opacity: .1, roughness: .04, envMapIntensity: .9, depthWrite: false }), { ombra: false });
 const b = BOTTIGLIA; bottiglia(FL, mat(b.x - Math.cos(b.a) * b.l / 2, h + b.w * .48, b.z - Math.sin(b.a) * b.l / 2, -b.a, 0, -Math.PI / 2), b.l); tappo(FL,
   mat(TAPPO.x, h, TAPPO.z, .4), TAPPO.r);
 { const s = new T.Shape(COLA.map(([x, z]) => new T.Vector2(x, -z))); metti(new T.ExtrudeGeometry(s, { depth: .01, bevelEnabled: true, bevelThickness: .055,
   bevelSize: .1, bevelOffset: -.06, bevelSegments: 5, curveSegments: 4 }).rotateX(-Math.PI / 2).translate(0, h + .004, 0), new T.MeshPhysicalMaterial({
     color: '#4a1708', roughness: .14, clearcoat: 1, clearcoatRoughness: .04, envMapIntensity: 1.2 }), { ombra: false }).receiveShadow = true; for (let i = 0;
       i < 26; i++) { const [x, z] = COLA[i * 9 % COLA.length], k = .78 + caso() * .16; tonda(FL, mat(lerp(66.5, x, k), h + .025, lerp(35, z, k)), .045 +
         caso() * .05, col('#e9c9a2'), 7); } }
 const p = PATATINE; sacchetto(FL, mat(p.x, h, p.z, -p.a), p.l, p.w); for (const [x, z, k] of [[59.4, 8.9, 1], [58.8, 7.9, .9], [57.3, 8, .8], [58.3, 9.2,
   .85], [60.6, 7.6, .75]]) patatina(FO, mat(x, h + .02 + caso() * .1, z, caso() * 6, .12, .1), 1.4 * k);
 const L = []; for (let i = 0; i < 74; i++) { const [a, b2] = BRICIOLE[i * 5 % BRICIOLE.length], k = Math.sqrt(caso()) * .97; L.push({ x: lerp(62.95, a, k) +
   (caso() - .5) * .3, y: h - .012, z: lerp(13.13, b2, k) + (caso() - .5) * .3, ry: caso() * 6, s: .2 + caso() * .34, k: .9 + caso() * .14 }); } const f =
     new Fab; patatina(f, null); appoggia(W, f.geo(), W.mat.opaco, L, false)[0].m.frustumCulled = true; L[0].m.computeBoundingSphere(); void qui;
}
function giochi({ FO, FL, metti }) {
 controller(FL, mat(PAD.x, seduta(PAD.x, PAD.z) - .1, PAD.z, -PAD.a)); const c = CUSCINO; cuscino(FO, FL, mat(c.x, seduta(c.x, c.z) - .12, c.z, -c.a), c);
   const t = TELECOMANDO, M = mat(t.x, TAVOLO.h, t.z, -t.a); telecomando(FL, M, t); metti(segni(M), new T.MeshStandardMaterial({ map: Arte.segni(SEGNI),
     transparent: true, roughness: .6, depthWrite: false }), { ombra: false }).renderOrder = 2; occhiali(FO, FL, mat(OCCHIALI.x, terreno(OCCHIALI.x,
       OCCHIALI.z) + .02, OCCHIALI.z, -OCCHIALI.a));
}
// Le cose lontane dalla strada: sul pavimento le pantofole e il gomitolo, sul bracciolo il vassoio, la coperta sullo schienale, la pianta oltre il tavolino.
function lontano({ FO, FL }) {
 for (const [x, z, a] of [[48.2, 1.8, .3], [51.6, 3.4, .75]]) { const m = mat(x, FONDO + .14, z, a); FO.da(m, mattone(2.9, 7.2, .5, 1.4, .12, 8), CORALLO);
   FO.da(su(m, 0, .5, 1.5), palla(1.36, 1.25, 2, 18, 9), CORALLO, { ao: .7 }); FO.da(su(m, 0, .72, -.25), palla(1.18, .75, .7, 14, 8), BIANCO); }
 { const m = mat(46.6, FONDO + 1.5, 35); tonda(FO, m, 1.45, VIOLA, 22); for (let i = 0; i < 9; i++) FO.da(su(m, 0, 0, 0, i * .7, i * 1.1),
   new T.TorusGeometry(1.44, .07, 5, 30), misto(VIOLA, BIANCO, .25)); FO.da(null, tubo([[47.6, FONDO + .25, 35.9], [49, FONDO + .2, 37], [51, FONDO + .2,
     36.2], [52.5, FONDO + .2, 37.6], [54.5, FONDO + .2, 36.8]], .07, 30, 5), VIOLA); }
 { const m = mat(9.5, 5.62, 1.6, .06); FL.da(m, mattone(9, 6, .35, .5, .08), LEGNO); FL.tornio(su(m, -2, .35, 0), [[.9, 0], [1.05, .1], [1.12, 2.2], [1.02,
   2.2], [1, .3]], 24, BIANCO); FL.cil(su(m, -2, 1.6, 0), 1, 1, .5, 22, col('#7a4224')); for (let i = 0; i < 4; i++) FO.da(su(m, -2 + Math.cos(i * 1.7) * .45,
     2.15, Math.sin(i * 1.7) * .45, i), mattone(.5, .5, .36, .14, .06), BIANCO); FL.da(su(m, -3.2, 1.45, 0), new T.TorusGeometry(.6, .15, 7, 16), BIANCO); }
 // la coperta scozzese sullo schienale: passa sopra, scende davanti e finisce con le frange
 { const C = [CORALLO, col('#fff0d2'), col('#26406e'), GIALLO], L = 13.5, z0 = 26.4, giro = [[-4.2, 7.25], [-1.5, 7.62], [1.2, 7.68], [3, 7.3], [4.25, 6.4], [
   4.95, 5], [5.16, 3.4], [5.12, 2.1]], n = 27, k = giro.length - 1; const G = (s, t) => { const f = Math.min(k - 1e-6, t * k), i = f | 0, h = f - i, q = o =>
     giro[clamp(i + o, 0, k)], v = e => .5 * (2 * q(0)[e] + (q(1)[e] - q(-1)[e]) * h + (2 * q(-1)[e] - 5 * q(0)[e] + 4 * q(1)[e] - q(2)[e]) * h * h + (3 * q(
       0)[e] - q(-1)[e] - 3 * q(1)[e] + q(2)[e]) * h * h * h), o = .1 * Math.sin(s * 21 + t * 3) * t; return [v(0) + o, v(1) + .08, z0 + s * L + .35 *
         Math.sin(t * 5) * (s - .5)]; };
  for (let i = 0; i < n; i++) for (let j = 0; j < 22; j++) { const a = i % 9, b = j % 9, r = (a < 2) + (b < 2), c = r === 2 ? C[2] : r ? misto(C[2], C[0],
    .5) : a === 5 || b === 5 ? C[3] : C[0]; FO.da(null, telo((s, t) => G((i + 1 - s) / n, (j + t) / 22), 1, 1), a === 7 || b === 7 ? C[1] : c, { ao: 1 }); }
  for (let i = 0; i < 40; i++) { const [x, y, z] = G((i + .5) / 40, 1); FO.box(mat(x, y - .85, z, 0, 0, .04 * (i % 3 - 1)), .07, .95, .17, i % 2 ? C[1] : C[
    0], { ao: .8 }); } }
 pianta(FO, FL, mat(PIANTA.x, FONDO, PIANTA.z), PIANTA.alta);
}
void clamp; void VERDE;
return { costruisci };
})();

B.scena = (() => {
const { costruisci } = B.mondo;
const { muovi, nuova } = B.mosse;
const { TELECOMANDO, locale, scuote } = B.pista;
// Come si vede Sofa Loop: sera in salotto, luce calda di una lampada, il chiarore della televisione che sale dal tappeto.
// Sui tasti del telecomando le auto traballano come sulla ghiaia del giardino: ognuna per conto suo, più forte se va veloce. I tasti le alzano già uno a uno.
function traballa(g, app) { for (const c of g.cars) { const q = app?.corpi?.[c.id]; if (!q?.visible || c.aria) continue; const k = scuote(c.rx, c.rz) *
  Math.min(1, Math.abs(c.speed) / 210); if (k < .01) continue; const s = locale(TELECOMANDO, c.rx, c.rz).u;
 q.rotation.x += .055 * (Math.sin(s * 12.3 + c.id) - Math.sin(s * 16.9 + 2 * c.id)) * k; q.rotation.z += .045 * Math.sin(s * 10.7 + c.id) * k; } }
const scena = {
 sfondo: '#1d1420', strada: '#3f97a0', nebbia: { colore: '#3a2733', gara: [46, 130], pano: [120, 320] }, cielo: ['#ffe9cf', '#5a4a78'],
 riflessi: { fondo: '#6d5a5c', luci: [[-7, 8, -6, 3, .4, 3, '#ffe0a8', 14], [6, 9, 3, 2.2, .3, 2.2, '#ffd9a0', 8], [0, 3, -12, 14, 5, .4, '#ff9d6b', 1.4], [
   12, 2, 0, .4, 5, 12, '#7fc8ff', 1.8], [0, -4, 0, 20, .4, 20, '#6a4a3c', .8]] },
 immagine: { soglia: [1.15, 2.5], bagliore: [.16, .22], esposizione: .84, vignetta: .46, colore: 1.2 }, ombre: { lato: 19, su: 16, giu: 16, lontano: 150,
   pano: 2.25 }, freccia: '#ff4f8b',
 luci: [{ cielo: .82, sole: 3.15, colore: '#ffe6c2', da: [-17, 40, -19], ambiente: .4 }, { cielo: .82, sole: 3.15, colore: '#ffe3bc', da: [-15, 40, -19],
   ambiente: .4 }, { cielo: .8, sole: 3.2, colore: '#ffe0b6', da: [-12, 40, -19], ambiente: .4 }, { cielo: .8, sole: 3.25, colore: '#ffdcae', da: [-9, 40,
     -19], ambiente: .4 }],
 pano: { largo: { centro: [44, 25], raggio: 60, quota: 50, angolo: -.04, oscilla: .1, guarda: [44, 0, 24], campo: 42 } },
 costruisci, tracce: { opaco: .3, colore: c => c.deriva > .12 && c.speed > 90 ? '#1f2c3a' : null },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .62; lucido.roughness = .3;
   app.W.contorno.uniforms.s.value = app.W.contornoForte.uniforms.s.value = .00175; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t, app) { muovi(W, g, dt, t); if (!W.riduciMoto) traballa(g, app); },
};
return { scena };
})();

B.stato = (() => {
const { PX, lerp } = A.base;
const { REGOLE, terreno, alzaCavo } = B.pista;
// Quello che succede solo in salotto: il telefono che libera il telecomando, la coda, i popcorn dell'ultimo giro, chi vola e chi passa sul cavo.
// Il resto è in `motore/stato.js`. Solo lettura: non tocca mai la gara.
const stato = {
 nuova(g) { Object.assign(g, { apre: null, crollo: null, spinta: null, t: 0 }); },
 quadro(g, race) {
  const R = race.regole3d; g.t = REGOLE.ora(race); g.apre = !R ? 99 : R.mossa == null ? null : race.time - R.mossa; g.crollo = R?.pioggia == null ?
    null : race.time - R.pioggia;
  g.spinta = R?.pizzico && race.time - R.pizzico.t < .8 ? race.time - R.pizzico.t : null;
 },
 olio: o => ({ y: terreno(o.x / PX, o.y / PX) + .02 }),
 quota(q, c, v, { vola, tot, u, terra }) {
  const a = q.prima; if (!vola) { a.salto = null; return terra; } // in volo: si parte dalla quota di prima e si arriva a quella che c'è sotto
  a.salto ??= Math.max(q.rh - q.sh, terra); return Math.max(terra, lerp(a.salto, terra, u)) + (tot > .4 ? .7 : .46) * 4 * u * (1 - u);
 },
 suolo: (x, z) => terreno(x, z) + alzaCavo(x, z),
};
return { stato };
})();

B.circuito = (() => {
const { T, terreno, aP } = B.pista;
const { scena } = B.scena;
const { stato } = B.stato;
// Sofa Loop: tutto quello che il palco deve sapere di questo circuito.
const sofa = {
 T, terreno, scena, stato,
 telecamera: { gradi: 50, distanza: 23, campo: 28.300286203955547 }, // la stessa inquadratura di tutti i circuiti
 prova: { da: { x: aP(.86).x * 45, y: aP(.86).z * 45, a: Math.PI }, stato: { apre: 1, t: 2 } },
};
return { sofa };
})();

return { ...B.circuito.sofa, B };
};
