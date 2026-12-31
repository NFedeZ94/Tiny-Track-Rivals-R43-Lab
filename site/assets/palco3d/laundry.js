/* Tiny Track Rivals — Laundry Slide in 3D, tutto in un file. Lo carica il palco (palco3d.js) quando si sceglie questo circuito, con le sue classi di
 * three.js (`T`) e gli attrezzi comuni (`A`, attrezzi.js). Qui c'è solo quello che si vede: la gara la decidono il gioco e `js/70f-laundry-3d.js`.
 * Sezioni: pista (dove sta ogni cosa e che cosa ferma un'auto, senza grafica: la usano anche le prove in Node), pezzi (le cose del bucato), arte (tele
 * disegnate), cordoli, mosse (ciò che si muove), mondo (ciò che sta fermo), scena (luci e colori), stato (che cosa legge dalla gara), circuito (quello
 * che riceve il palco). */
(window.TTRScene3D ??= {})['laundry-slide'] = (T, A) => {
'use strict';
const B = {};
B.pista = (() => {
const { PX, lerp, smooth, clamp, mod } = A.base;
const { campiona } = A.tracciato;
// Laundry Slide in 3D sulla mappa finale S3.1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo forme e
// quote. Strada, tappeto, lavatrice, asciugatrice, asse da stiro, ferro, rullo, ceste e flaconi vengono dalla mappa (`30-season-tracks.js`).

const D = globalThis.TTRSeason.get('laundry-slide').track, px = v => v / PX;
const LARGA = px(D.laneHalf);
const T = campiona(Array.from({ length: 170 }, (_, i) => { const q = D.point(i / 170); return [px(q.x), px(q.y), LARGA]; })), { P, N } = T;
const aP = p => P[Math.round(mod(p, 1) * N) % N];
// Quanto si è fuori dal bordo della strada; negativo se si è dentro.
const fuori = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - p.w); return d; };
const lato = (p, v) => ({ x: p.x + p.nx * v, z: p.z + p.nz * v, a: p.a });
// Una scala sola per tutto quello che si vede, quella della mappa: la lavatrice è larga sessanta centimetri. 1 unità = 8,2 centimetri.
const metri = v => v / .082;

// --- il tappeto di cotone a righe, sotto il rettilineo in basso
const TAPPETO = { x0: 6.1, x1: 66.2, z0: 36.75, z1: 50.4, h: metri(.007), r: .5, frangia: .75 };
const suTappeto = (x, z, m = 0) => x > TAPPETO.x0 - m && x < TAPPETO.x1 + m && z > TAPPETO.z0 - m && z < TAPPETO.z1 + m;
// --- le due macchine
const LAVATRICE = { x: 16.6, z: 29.85, l: metri(.6), h: metri(.85) }, OBLO = { y: metri(.44), r: metri(.165) };
const ASCIUGATRICE = { x: 71.2, z: 27, a: .5, l: metri(.6), h: metri(.85) };

// --- la scorciatoia: l'asse da stiro da tavolo, 56 x 28 centimetri, sulle sue gambette. Quando la centrifuga fa tremare tutto le gambe cedono e l'asse si posa sui
// due asciugamani che erano lì per terra: diventa il ponte sopra l'acqua saponata. `u` va dalla punta (accanto alla strada di sinistra) al fondo.
const TAGLIO = Array.from({ length: 81 }, (_, i) => { const q = D.shortcutPoint(i / 80); return { x: px(q.x), z: px(q.y), t: i / 80 }; });
TAGLIO.forEach((q, i) => { const a = TAGLIO[Math.max(0, i - 1)], b = TAGLIO[Math.min(80, i + 1)]; q.a = Math.atan2(b.z - a.z, b.x - a.x); });
const daTaglio = (x, z) => { let d = 1e9, t = 0; for (const q of TAGLIO) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; t = q.t; } } return {
  d, t }; };
const ASSE = { x: px(592), z: px(1639), a: Math.PI / 4, l: px(308), w: px(152), giu: .5, su: 3.3, spesso: .3 };
const sullAsse = (u, v) => ({ x: ASSE.x + Math.cos(ASSE.a) * u - Math.sin(ASSE.a) * v, z: ASSE.z + Math.sin(ASSE.a) * u + Math.cos(ASSE.a) * v });
const dallAsse = (x, z) => { const a = x - ASSE.x, b = z - ASSE.z, c = Math.cos(ASSE.a), s = Math.sin(ASSE.a); return { u: a * c + b * s, v: b * c - a * s }; };
// Mezza larghezza dell'asse a `u` dalla punta: la punta tonda, poi si allarga fino al fondo con gli angoli smussati.
const largoAsse = u => { const { l, w } = ASSE, r = .95, q = .85, m = w / 2; if (u < 0 || u > l) return 0; let k = lerp(r, m, smooth((u - .5) / 3)); if (u <
  r) k = Math.min(k, Math.sqrt(r * r - (r - u) ** 2)); if (u > l - q) k = Math.min(k, m - q + Math.sqrt(q * q - (u - l + q) ** 2)); return k; };
// I due asciugamani: uno lungo la strada di sinistra, uno lungo quella in basso. `verso` = il lato che guarda la strada, dove da distesi diventano sottili.
const TELI = [{ x0: 12.1, x1: 14.5, z0: 34.3, z1: 38.15, asse: 'x', verso: -1 }, { x0: 17.0, x1: 21.3, z0: 39.7, z1: 43.02, asse: 'z', verso: 1 }], PILA = 1.3;
// Distesi, i tre strati cominciano uno dopo l'altro: salgono con dolcezza dalla strada fino all'asse. `d` = quanto si è dentro dal bordo della strada, `n` = strati.
const STRATO = { h: .165, passo: .32, da: .02 }, altoTelo = (d, n = 3) => { let h = 0; for (let i = 0; i < n; i++) h += STRATO.h * smooth((d - STRATO.da - i *
  STRATO.passo) / STRATO.passo); return h; };
const suTelo = (x, z) => { let h = 0; for (const t of TELI) { if (x < t.x0 || x > t.x1 || z < t.z0 || z > t.z1) continue; const d = t.asse === 'x' ? x -
  t.x0 : t.z1 - z, e = t.asse === 'x' ? Math.min(z - t.z0, t.z1 - z) : Math.min(x - t.x0, t.x1 - x); h = Math.max(h, altoTelo(d) * smooth(e / .35));
    } return h; };
const suAsse = (x, z) => { const { u, v } = dallAsse(x, z); return Math.abs(v) < largoAsse(u) ? ASSE.giu : 0; };
// L'acqua saponata che esce dalla lavatrice in centrifuga: sotto l'asse, e sulla metà esterna della curva accanto alla macchina.
const POZZA = { x: 17.5, z: 37.8, a: .12, rx: 4.5, rz: 3.6 }, SCHIUMA = { x: 21.85, z: 28.2, a: 1.45, rx: 4.3, rz: 1.95 };

// --- quello che c'è sulla strada
// Il rullo levapelucchi, di traverso: a destra resta libera una corsia, a sinistra si passa più stretti saltando il manico sottile. In mezzo il rotolo ferma.
const RULLO = { x: 46.76, z0: 44.72, z1: 46.2, r: metri(.034), manico: 42.85, m: .16 };
// L'asse per lavare di una volta, con la lamiera a onde: le auto ci tremano sopra.
const LAVATOIO = { x: 41.4, z: 33.56, l: metri(.6), w: metri(.3), h: metri(.02), da: -2.55, a: 2.75 };
const suLavatoio = (x, z) => { const o = LAVATOIO, u = Math.abs(x - o.x) - o.l / 2, v = Math.abs(z - o.z) - o.w / 2; return u > .35 || v > .02 ? 0 : o.h *
  smooth(clamp((.35 - u) / .7, 0, 1)); };
// Gli ostacoli fissi, chiesti dal proprietario: una ciabatta in mezzo al rettilineo di partenza (l'altra è rimasta fuori), un mucchio di panni da lavare
// scendendo verso la lavatrice, il ferro da stiro sul suo sottopentola, con la punta verso la strada: ogni tanto sbuffa. Accanto si passa sempre.
const CIABATTA = { x: 45.6, z: 9.75, a: .3 }, COMPAGNA = { x: 53.4, z: 4.7, a: -.75 }, MUCCHIO = { x: 8.2, z: 21.4, rx: 1.6, rz: 1.3 }, FERRO = { x: 35.4,
  z: 18.72, a: 1.31 }, BROCCA = { x: 31.9, z: 17.1, r: .7 };
// Le cose leggere: chi le urta le manda via. Il sapone, accanto all'asse per lavare, scivola e lascia una scia; le due rocchette di filo, cadute dalla scatola
// di latta, rotolano e si srotolano. Qui c'è dove stanno alla partenza; dove sono adesso lo dice la gara.
const ROCCA = { r: .3, h: .83 }, SAPONE = { l: metri(.105), w: metri(.075), h: metri(.065) };
const SPARSI = [{ tipo: 'sapone', x: 34.2, z: 34.2, a: -.42, r: .5 }, { tipo: 'rocca', x: 43.4, z: 22.4, a: .5, r: .32 }, { tipo: 'rocca', x: 45.6, z: 20.5,
  a: 2.3, r: .32 }];
// Dove si trovano, quanto sbuffa il ferro e di quanto si è spostata la lavatrice: lo dice la regola di gara, che lo usa per i contatti.
const REGOLA = () => globalThis.TTRLaundry3D;
// Le palline dell'asciugatrice saltano giù una alla volta, attraversano la strada con due rimbalzi e finiscono nella cesta dall'altra parte.
const CESTA = { x: 54.9, z: 16.2, a: -.06 }, PALLINE = { hop: 5.5, tocchi: [[62.3, 20.6], [59.9, 18.88]], alti: [1.7, 4.4], r: metri(.035), ogni: 7,
  prima: 4 }, QUANTE = 14;

// Dove sta la pallina `i` a `t` secondi: nel cestello, in volo (tre tocchi), o nella cesta. Funzione del solo tempo: uguale per tutti.
const GR = 24, VOLI = (() => { const y = ASCIUGATRICE.h * .955 + .6, [a, b] = PALLINE.tocchi, r = PALLINE.r, v0 = PALLINE.hop, giu = (v0 + Math.sqrt(v0 * v0 +
  2 * GR * (y - r))) / GR, [h1, h2] = PALLINE.alti, t1 = 2 * Math.sqrt(2 * h1 / GR), su2 = Math.sqrt(2 * h2 / GR), giu2 = Math.sqrt(2 * (h2 - 1) / GR);
    return [{ da: null, a, t: giu, y0: y, v: v0 }, { da: a, a: b, t: t1, y0: r, v: Math.sqrt(2 * GR * h1) }, { da: b, a: [CESTA.x, CESTA.z], t: su2 + giu2,
      y0: r, v: Math.sqrt(2 * GR * h2) }]; })();
function pallina(i, t) {
 let s = t - PALLINE.prima - i * PALLINE.ogni; const o = ASCIUGATRICE, c = Math.cos(o.a), n = Math.sin(o.a), g = i * 2.4, q = .3 + (i % 4) * .22, u = -1.6 +
   Math.cos(g) * q, v = .8 + Math.sin(g) * q; const casa = [o.x + u * c - v * n, o.z + u * n + v * c]; if (s < 0) return [casa[0], o.h * .955 + .5 + (i > 7 ?
     .5 : 0), casa[1], 0];
 for (const f of VOLI) { if (s < f.t) { const k = s / f.t, d = f.da ?? casa; return [lerp(d[0], f.a[0], k), f.y0 + f.v * s - GR * s * s / 2, lerp(d[1], f.a[
   1], k), t * 7]; } s -= f.t; }
 return [CESTA.x + Math.cos(g) * q * 1.3, .95 + (i > 6 ? .55 : 0), CESTA.z + Math.sin(g) * q, 0];
}

// Il manico del rullo: quanto è alto dove le ruote lo scavalcano.
const suManico = (x, z) => { const o = RULLO, u = z - o.manico; if (u < .1 || z > o.z0 + .05) return 0; const h = u < 1.85 ? .25 : u < 2.35 ? lerp(.25, .42, (
  u - 1.85) / .5) : lerp(.42, .53, (u - 2.35) / .15); return h * smooth((.5 - Math.abs(x - o.x)) / .27); };

// --- quanto è alto il pavimento in ogni punto
const terreno = (x, z) => Math.max(suTappeto(x, z) ? TAPPETO.h : 0, suLavatoio(x, z));

// --- le altre cose, dove le mette la mappa o poco lontano
const VIMINI = { x: 3.35, z: 39.6, a: 1.45 }, BACINELLA = { x: 16.3, z: 20.6, r: metri(.19) }, SACCO = { x: 70.6, z: 43.4, a: -.3 };
const FLACONE = { x: 13.9, z: 15.5, a: .5 }, AMMORBIDENTE = { x: 30.8, z: 14.6, a: -.25 }, SPRUZZINO = { x: 3.7, z: 20.4, a: .5 }, CAPSULE = { x: 61.4,
  z: 50.9 }, ROSA = { x: 58.6, z: 27.1, a: .3 };
const SCATOLA = { x: 41.4, z: 15.2, r: metri(.1) }, MOLLETTE = { x: 23.2, z: 15.3, r: metri(.1) }, GRUCCIA = { x: 29.2, z: 39.5, a: .1 }, PILE = { x: 37.4,
  z: 39.6, a: -.12 };
const MAGLIETTA = { x: 53.6, z: 39.75, a: .14 }, CALZINI = { x: 33.2, z: 27.3 }, SPAZZOLA = { x: 50.6, z: 27.7, a: .35 }, STENDINO = { x: 40, z: 2, l: metri(
  1.7), w: metri(.5), h: metri(.95) };
// --- che cosa ferma un'auto, per la gara: cose tonde, e pareti dritte anche girate (`a` va da x verso z). Le misure sono quelle dei modelli. I modelli
// girano al contrario (`-a`) quando sono messi con l'angolo di serie.
const presso = (o, u, v, a = 0) => ({ x: o.x + Math.cos(a) * u - Math.sin(a) * v, z: o.z + Math.sin(a) * u + Math.cos(a) * v });
const PIANTA = [[-.97, -.02, .56], [-.05, -.02, .54], [.97, -.03, .62]], ciabatta = (o, k = 1) => PIANTA.map(([u, v, r]) => ({ ...presso(o, u, v * k, o.a),
  r }));
const IN_PISTA = { ciabatta: ciabatta(CIABATTA), panni: [[-.72, .16, 1.05], [.76, -.16, 1.02], [.2, .72, .95], [.06, -.74, 1]].map(([u, v, r]) => ({
  x: MUCCHIO.x + u, z: MUCCHIO.z + v, r })) }, ROTOLO = { x: RULLO.x, z: (RULLO.z0 + RULLO.z1) / 2, a: 0, l: 2 * RULLO.r, w: RULLO.z1 - RULLO.z0 };
// Il ferro: la corsia libera comincia oltre l'orlo del sottopentola. Lo sbuffo esce dalla punta e si allarga fino all'altro bordo.
const SOTTOPENTOLA = { l: 4.1, w: 2.5 }, SBUFFO = { ...presso(FERRO, 1.75, 0, FERRO.a), a: FERRO.a, lungo: 3.7, bocca: .45, apre: .36 };
const TONDI = [...ciabatta(COMPAGNA, -1), ...[-.6, .6].map(u => ({ ...presso(VIMINI, u, 0, -VIMINI.a), r: 2 })), { ...BACINELLA, r: BACINELLA.r * 1.09 }, {
  ...AMMORBIDENTE, r: .62 }, { ...ROSA, r: .62 }, { ...SPRUZZINO, r: .66 },
 { ...CAPSULE, r: 1.28 }, { ...MOLLETTE, r: MOLLETTE.r * 1.04 }, SCATOLA, { ...presso(SCATOLA, SCATOLA.r * 1.72, .5), r: 1.15 }, BROCCA, ...[-1, 1].map(s => (
   { x: STENDINO.x + s * STENDINO.l * .47, z: STENDINO.z + STENDINO.w * .55, r: .2 }))];
const MURI = [{ x: LAVATRICE.x, z: LAVATRICE.z, a: 0, l: LAVATRICE.l, w: LAVATRICE.l }, { x: ASCIUGATRICE.x, z: ASCIUGATRICE.z, a: ASCIUGATRICE.a,
  l: ASCIUGATRICE.l, w: ASCIUGATRICE.l }, { ...CESTA, a: -CESTA.a, l: 5, w: 3.9 }, { ...SACCO, a: -SACCO.a, l: 4.4, w: 4.4 },
 { ...FLACONE, a: -FLACONE.a, l: metri(.14), w: metri(.09) }, { ...PILE, a: -PILE.a, l: 3.8, w: 2.5 }, { ...SPAZZOLA, a: -SPAZZOLA.a, l: 2.35, w: .95 }, {
   x: 13, z: -1.8, a: 0, l: 15, w: 6.6 }, { ...FERRO, ...SOTTOPENTOLA }];
// Finché l'asse è in piedi: le due pile di asciugamani e i quattro piedini. Dopo: i fianchi dell'asse, dove non ci sono gli asciugamani a fare da scivolo.
const PILE_CHIUSE = TELI.map(t => t.asse === 'x' ? { x: t.x0 + .22 + (t.x1 - t.x0 - .3) / 2, z: (t.z0 + t.z1) / 2, a: 0, l: t.x1 - t.x0 - .3, w: t.z1 -
  t.z0 } : { x: (t.x0 + t.x1) / 2, z: t.z1 - .22 - (t.z1 - t.z0 - .3) / 2, a: 0, l: t.x1 - t.x0, w: t.z1 - t.z0 - .3 });
const GAMBE = [2.1, ASSE.l - 1.9], PIEDINI = GAMBE.flatMap(u => [-1.28, 1.28].map(v => ({ ...sullAsse(u, v), r: .18 })));
const FIANCHI = (([da, a]) => ({ ...sullAsse((da + a) / 2, 0), a: ASSE.a, l: a - da, w: ASSE.w }))([2, 4.4]);
return { LARGA, T, P, N, aP, fuori, lato, metri, TAPPETO, suTappeto, LAVATRICE, OBLO, ASCIUGATRICE, TAGLIO, daTaglio, ASSE, sullAsse, dallAsse, largoAsse,
  TELI, PILA, STRATO, altoTelo, suTelo, suAsse, POZZA, SCHIUMA, RULLO, LAVATOIO, suLavatoio, CIABATTA, COMPAGNA, MUCCHIO, FERRO, BROCCA, ROCCA, SAPONE,
    SPARSI, REGOLA, CESTA, PALLINE, QUANTE, GR, VOLI, pallina, suManico, terreno, VIMINI, BACINELLA, SACCO, FLACONE, AMMORBIDENTE, SPRUZZINO, CAPSULE, ROSA,
      SCATOLA, MOLLETTE, GRUCCIA, PILE, MAGLIETTA, CALZINI, SPAZZOLA, STENDINO, IN_PISTA, ROTOLO, SOTTOPENTOLA, SBUFFO, TONDI, MURI, PILE_CHIUSE, GAMBE,
        PIEDINI, FIANCHI, lerp, smooth, clamp, mod };
})();

B.pezzi = (() => {
const { Fab, col, mat, caso } = A.fab;
const { TAU, palla, tubo, mattone, tondo, solido } = A.forme;
const { fonde, salame, pelle, telo, imbottito } = A.morbido;
const { smooth, lerp, clamp } = A.base;
const { metri: u, ASSE, largoAsse, LAVATOIO, RULLO, LAVATRICE, OBLO, ROCCA, SAPONE } = B.pista;
// Le cose della lavanderia, una funzione per oggetto. Le misure sono quelle vere (`u(...)` = metri).
const scala = (c, k) => c.map(v => v * k), su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q), misto = (a, b, t) => a.map((v, i) => lerp(v, b[i],
  t));
const tonda = (F, m, r, c, seg = 12, { ao = .7 } = {}) => F.da(m, palla(r, r, r, seg, Math.ceil(seg * .7)), c, { ao, su: 1.08 });
const SMALTO = col('#f6f5f0'), BIANCO = col('#fffaf0'), CREMA = col('#fbecd0'), CORALLO = col('#f4664a'), GIALLO = col('#ffc62e'), AZZURRO = col('#58b9ea'),
  BLU = col('#2b63cc'), ROSA = col('#f79bb8'), LILLA = col('#a88be2'),
 MENTA = col('#8ed3bd'), PETROLIO = col('#1f7f7c'), VERDE = col('#4fae62'), LEGNO = col('#e0b27a'), NOCE = col('#a8703c'), ACCIAIO = col('#c5cdd4'), NOTTE =
   col('#1e2d4c'), PAGLIA = col('#d9a662'), GOMMA = col('#3a4250');
const ry = Math.PI / 2, forma = L => new T.Shape(L.map(([a, b]) => new T.Vector2(a, -b))); // un contorno [x, z] visto dall'alto
const scatola = (x, y, z, a, b, c, r) => { const X = Math.abs(x) - a + r, Y = Math.abs(y) - b + r, Z = Math.abs(z) - c + r; return Math.hypot(Math.max(X, 0),
  Math.max(Y, 0), Math.max(Z, 0)) + Math.min(Math.max(X, Y, Z), 0) - r; };

// --- le mollette: due bracci e la molla. Sono i cordoli, e riempiono il cestino. Lunghe otto centimetri, stese sul fianco.
const BRACCIO = [[-.48, .014], [-.48, .1], [-.3, .15], [0, .135], [.48, .235], [.48, .125], [.08, .04], [-.08, .055], [-.24, .014]];
function molletta(F, m, c, ferro = [.62, .66, .7]) {
 for (const s of [-1, 1]) F.da(m, solido(forma((s > 0 ? BRACCIO : BRACCIO.slice().reverse()).map(([a, b]) => [a, b * s])), .17, .025, 1), c, { ao: .72,
   su: 1.1 });
 F.cil(su(m, -.02, 0, 0), .075, .075, .215, 10, ferro, { ao: .7, su: 1.25 }); for (const s of [-1, 1]) F.box(su(m, .16, .165, s * .115, -s * .17), .36, .03,
   .035, ferro, { ao: 1, su: 1.2 }); return F;
}
function bottone(F, m, r, c, buco = [.16, .15, .18]) {
 F.tornio(m, [[0, 0], [r * .96, 0], [r, .035], [r * .92, .085], [r * .76, .085], [r * .7, .055], [0, .055]].map(([a, b]) => [a, b * (r / .26)]), 20, c, {
   ao: .8, su: 1.1 });
 for (const a of [-1, 1]) for (const b of [-1, 1]) F.cil(su(m, a * r * .22, r * .2, b * r * .22), r * .13, r * .13, .012, 7, buco, { ao: 1, su: 1 }); return F;
}
const FORME = { molletta: () => molletta(new Fab, null, [1, 1, 1]).geo(), bottone: () => bottone(new Fab, null, .27, [1, 1, 1]).geo() };
const TINTE = { molletta: ['#e6b87e', '#f4664a', '#ffc62e', '#58b9ea', '#fff4e2'], bottone: ['#f79bb8', '#fffaf0', '#ffc62e', '#2b63cc'] };

// --- stoffa. Un panno ripiegato: gli strati si vedono sul fianco davanti e sul lato della piega.
function piegato(F, m, l, h, w, c, { r = .16, riga = null, pancia = .05 } = {}) {
 const n = 3; F.da(m, imbottito(l, h, w, Math.min(r, h * .48), pancia, .45), (x, y, z) => { const k = Math.abs(x) > l / 2 - .06 || Math.abs(z) > w / 2 - .06 ?
   .8 + .2 * Math.abs(Math.sin(y / h * n * Math.PI)) : 1; const b = riga && Math.abs(Math.abs(x) - l * .3) < l * .045; return scala(b ? riga : c, k); }, {
     ao: .72, su: 1.05 });
}
// Panni alla rinfusa: cuscinetti ammaccati uno sull'altro. `r` = quanto è larga la cesta, `R` è la stessa cosa lungo z.
// Il bucato da fare, in mezzo alla strada: panni appallottolati uno sull'altro, ognuno con le sue pieghe e le sue righe, e due calzini che ne escono. Dove
// due panni si toccano c'è una piega in ombra.
const BUCATO = [[-.72, .16, 1.0, .52, .5, AZZURRO, BIANCO], [.76, -.16, .98, .5, 2.3, BIANCO, null], [.2, .72, .88, .46, 1.3, GIALLO, null], [.06, -.74, .92,
  .5, -.5, MENTA, BIANCO], [-.12, -.06, .94, .92, .95, CORALLO, null], [.55, .26, .6, .82, 2.75, BLU, null]];
const largo = (i, n) => BUCATO[i][2] * (1 + .15 * Math.sin(2 * n + i * 1.9) + .09 * Math.sin(3 * n + i * 2.7) + .04 * Math.sin(7 * n + i));
function piega(i, x, z) { // quanto è alto lì il panno `i`, e che colore ha
 const [X, Z, , H, g, c1, c2] = BUCATO[i], dx = x - X, dz = z - Z, r = Math.hypot(dx, dz) / largo(i, Math.atan2(dz, dx)); if (r >= 1) return [-.04, c1];
   const co = Math.cos(g), si = Math.sin(g), u = dx * co + dz * si, v = dz * co - dx * si, f = v * 8.2 + 1.5 * Math.sin(u * 2.4 + i) + i;
 const s = c2 && Math.abs((((v + .12 * Math.sin(u * 2.4 + i)) * 2.2) % 1 + 1) % 1 - .5) < .17; return [H * (1 - r ** 3) ** .62 + (.075 * Math.sin(f) + .03 *
   Math.sin(f * 2.1 + u * 3)) * (1 - r ** 4), scala(s ? c2 : c1, .8 + .2 * smooth(.5 + .5 * Math.sin(f)))]; }
function cumulo(F, m) {
 BUCATO.forEach(([X, Z], i) => { const na = 60, nr = 12; F.da(m, telo((s, q) => { const a = -s * TAU, r = 1 - (1 - q) ** 1.7, R = largo(i, a) * r, x = X +
   Math.cos(a) * R, z = Z + Math.sin(a) * R; return [x, piega(i, x, z)[0], z]; }, na, nr), (x, y, z) => { let b = 0; for (let j = 0; j < BUCATO.length;
     j++) if (j !== i) b = Math.max(b, piega(j, x, z)[0]); return scala(piega(i, x, z)[1], .6 + .42 * smooth((y - b) / .17)); }, { ao: .8, su: 1.04 }); });
 calzino(F, su(m, 1.3, .05, .62, -1), 1.25, CORALLO, BIANCO, 1, .1); calzino(F, su(m, -1.45, .05, -.62, 2.4), 1.25, BLU, CREMA, -1, .1);
}
function mucchio(F, m, r, R, y, colori, n = colori.length) {
 for (let i = 0; i < n; i++) { const a = i * 2.4 + .4, q = Math.sqrt((i + .3) / n) * .62, k = .62 + caso() * .25, s = caso() * 9; const g = palla(r * k * .72,
   r * .34, R * k * .62, 18, 12), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const X = p.getX(j), Y = p.getY(j), Z = p.getZ(j), f = 1 +
     .16 * Math.sin(X * 3.1 + s) * Math.sin(Z * 2.7 + s * 2) + .08 * Math.sin(X * 7 + Z * 5 + s); p.setXYZ(j, X * f, Y * f * 1.1, Z * f);
       } g.computeVertexNormals();
  F.da(su(m, Math.cos(a) * r * q, y + (1 - q) * r * .22, Math.sin(a) * R * q, a, .15 * Math.sin(i * 3), .18 * Math.cos(i * 2)), g, colori[i % colori.length],
    { ao: .6, su: 1.06 }); }
}
// La sagoma di un calzino, lunga `l`; `k` 1 o -1 = verso della punta.
const CALZA = { tutta: [[-1.35, 0], [1.35, 0], [1.4, 4.3], [1.9, 6], [4.3, 7.4], [4.9, 8.9], [3.9, 10.2], [1.4, 10.1], [-1, 8.8], [-1.7, 6.9], [-1.35, 4.2]],
  polso: [[-1.46, -.05], [1.46, -.05], [1.46, 1.15], [-1.46, 1.15]], r1: [[-1.4, 1.95], [1.4, 1.95], [1.4, 2.6], [-1.4, 2.6]], r2: [[-1.4, 3.35], [1.42,
    3.35], [1.44, 4], [-1.4, 4]], punta: [[3.5, 6.9], [4.34, 7.38], [4.95, 8.9], [3.93, 10.26], [3.1, 10.22]], tacco: [[-1.76, 6.9], [-.7, 7.2], [-.1, 8.5], [
      -.6, 9.1], [-1.04, 8.86]] };
function calzino(F, m, l, c, riga, k = 1, h = .1) { const q = l / 10; for (const [nome, L] of Object.entries(CALZA)) { const P = L.map(([a, b]) => [a * q * k,
  b * q]), su1 = nome === 'tutta' ? 0 : .014; F.da(su(m, 0, -su1 * .4, 0), solido(forma(k > 0 ? P : P.reverse()), h + su1, .03, 1), su1 ? riga : c, { ao: .8,
    su: 1.05 }); } }

// --- i flaconi. Nessuna parola: l'etichetta è una figura (`arte.js`). Restituiscono dove va l'etichetta { m, l, h }.
function flacone(F, m, c, tappo) { // due litri, con il manico: 14 x 9 x 28 centimetri
 const f = (x, y, z) => { const corpo = fonde(.35, scatola(x, y - 1.24, z, .86, 1.24, .54, .36), salame(x, y, z, [-.3, 2.2, 0], [-.3, 2.95, 0], .42, .36)),
   manico = fonde(.3, corpo, salame(x, y, z, [-.1, 2.62, 0], [.55, 2.2, 0], .26, .24)); return Math.max(manico, -(Math.hypot((x - .28) / .3, (y - 2.02) / .3,
     0) - 1) * .3); };
 F.da(m, pelle(f, [-1.05, -.1, -.75], [1.05, 3.25, .75], .085), (x, y) => scala(c, y < .1 ? .8 : 1), { ao: .74, su: 1.06 }); F.cil(su(m, -.3, 2.95, 0), .46,
   .44, .16, 20, scala(tappo, .92)); for (let i = 0; i < 16; i++) F.box(su(m, -.3 + Math.cos(i / 16 * TAU) * .41, 3.1, Math.sin(i / 16 * TAU) * .41, -i / 16 *
     TAU), .07, .5, .09, tappo, { ao: .8 }); F.cil(su(m, -.3, 3.1, 0), .42, .4, .53, 20, tappo, { ao: .8, su: 1.12 });
 return { m: su(m, -.04, 1.06, .555), l: 1.36, h: 1.34 };
}
function bottiglia(F, m, c, tappo) { // ammorbidente, un litro: 9 x 7 x 26
 const s = m.clone().multiply(new T.Matrix4().makeScale(1, 1, .74)); F.tornio(s, [[.02, 0], [.6, 0], [.68, .1], [.7, .9], [.6, 1.35], [.62, 1.7], [.5, 2.15],
   [.27, 2.42], [.25, 2.6]], 26, c, { ao: .76, su: 1.06 }); F.tornio(s, [[.34, 2.55], [.37, 2.6], [.36, 3], [.27, 3.12], [.02, 3.14]], 18, tappo, { ao: .85 });
 return { m: su(m, 0, .8, .5), l: .9, h: .9, curva: .7 };
}
function spruzzino(F, m, c, testa) {
 const s = m.clone().multiply(new T.Matrix4().makeScale(1, 1, .7)); F.tornio(s, [[.02, 0], [.62, 0], [.7, .1], [.72, 1], [.6, 1.5], [.34, 1.95], [.24, 2.15],
   [.24, 2.4]], 24, c, { ao: .76 }); F.cil(su(m, 0, 2.3, 0), .3, .3, .26, 16, scala(testa, .92));
 F.da(su(m, .1, 2.55, 0), mattone(1.15, .42, .46, .16, .06), testa, { ao: .8 }); F.cil(su(m, .66, 2.8, 0, 0, 0, -ry), .13, .1, .18, 10, BIANCO); F.box(su(m,
   .36, 1.95, 0, 0, 0, .3), .13, .68, .2, CORALLO, { ao: .8 }); F.da(su(m, -.42, 2.3, 0, 0, 0, -.5), mattone(.3, .36, .55, .1, .05), testa, { ao: .8 });
     return { m: su(m, 0, .72, .49), l: .9, h: .9, curva: .72 };
}
// Le capsule: un cuscinetto di tre colori dentro un vasetto basso.
const capsula = (F, m) => { F.da(m, imbottito(.6, .3, .52, .14, .03, .2), BIANCO, { ao: .8 }); for (const [x, z, c] of [[-.13, -.09, BLU], [.13, -.02,
  CORALLO], [-.05, .13, MENTA]]) F.da(su(m, x, .25, z), palla(.14, .09, .12, 8, 6), c, { ao: .9 }); };
function capsule(F, FV, m) { F.tornio(m, [[.02, .06], [1.02, .06], [1.12, .12], [1.2, .95], [1.28, 1], [1.28, 1.08], [1.18, 1.08], [1.08, .3], [.02, .28]],
  34, AZZURRO, { ao: .7, su: 1.1 }); for (let i = 0; i < 15; i++) { const a = i * 2.4, r = Math.sqrt((i % 9 + .3) / 9) * .8; capsula(F, su(m, Math.cos(a) * r,
    .55 + (i > 8 ? .26 : .02 * i), Math.sin(a) * r * .95, a, .22 * Math.sin(i), .2)); } capsula(F, su(m, 1.9, 0, .5, .8)); capsula(F, su(m, -1.7, 0, .9,
      2.1)); void FV; }

// --- le ceste
function vimini(F, m, a, b, h, panni) { // ovale, intrecciata, con il telo bianco risvoltato e i manici
 const n = 64, righe = 11, G = (g, t, d = 0) => { const k = 1 + .16 * t + d; return [Math.cos(g) * a * k, h * t, Math.sin(g) * b * k]; };
 for (let j = 0; j < righe; j++) for (let i = 0; i < n; i++) { const g0 = i / n * TAU, g1 = (i + 1) / n * TAU, o = (i + j) % 2, c = scala(PAGLIA, .8 + .28 *
   o + .05 * ((i * 7 + j * 3) % 3)), t0 = j / righe, t1 = (j + 1) / righe, d = o ? .035 : -.012, A = G(g0, t0, d), B = G(g1, t0, d), C = G(g1, t1, d), D = G(
     g0, t1, d), W = p => F.v3(m, p); F.quad(W(B), W(A), W(D), W(C), scala(c, .86), c); }
 F.da(m, telo((s, t) => { const p = G(-s * TAU, t * .98 + .01, -.05); return p; }, 48, 1), scala(PAGLIA, .55)); F.da(m, telo((s, t) => { const g = -s * TAU,
   q = t * Math.PI, k = 1.2 + .045 * Math.cos(q * 2) + .012 * Math.sin(g * 26) + .05 * smooth(t * 2 - 1), e = .1 * Math.sin(g * 9); return [Math.cos(g) * a *
     (k + .03 * Math.sin(q)), h * (1.01 + .11 * Math.sin(q) - (t > .5 ? (t - .5) * .62 : 0)) + e * (t > .7 ? 1 : 0) * .5, Math.sin(g) * b * (k + .05 *
       Math.sin(q))]; }, 72, 8), BIANCO, { ao: .84, su: 1.03 }); F.da(su(m, 0, h * .72, 0), new T.CircleGeometry(1, 40).rotateX(-ry).scale(a * 1.1, 1, b *
         1.1), scala(BIANCO, .5));
 for (const s of [-1, 1]) { const H = [[a * 1.12 * s, h * .82, -.6], [a * 1.42 * s, h * 1.12, -.42], [a * 1.5 * s, h * 1.2, 0], [a * 1.42 * s, h * 1.12, .42],
   [a * 1.12 * s, h * .82, .6]]; F.da(m, tubo(H, .13, 14, 7), scala(PAGLIA, .8), { ao: .85 }); } mucchio(F, su(m, 0, h * .74, 0), a, b, 0, panni);
}
function traforata(F, m, l, w, h, c) { // di plastica, a stecche: ci si vede dentro
 const B = (x, y, z, a, q, d, g = 0) => F.box(su(m, x, y, z, g), a, q, d, c, { ao: .82, su: 1.1 }); F.da(m, mattone(l * .86, w * .84, .16, .3, .04), scala(c,
   .78)); const n = 9, k = 7;
 for (const s of [-1, 1]) { for (let i = 0; i < n; i++) { const x = lerp(-l / 2 + .28, l / 2 - .28, i / (n - 1)); F.poli(m, s > 0 ? [[x - .13, .05, w * .42],
   [x + .13, .05, w * .42], [x * 1.0 + .13, h, w / 2], [x - .13, h, w / 2]] : [[x + .13, .05, -w * .42], [x - .13, .05, -w * .42], [x - .13, h, -w / 2], [x +
     .13, h, -w / 2]], c); F.poli(m, s > 0 ? [[x + .13, .05, w * .42 - .08], [x - .13, .05, w * .42 - .08], [x - .13, h, w / 2 - .08], [x + .13, h, w / 2 -
       .08]] : [[x - .13, .05, -w * .42 + .08], [x + .13, .05, -w * .42 + .08], [x + .13, h, -w / 2 + .08], [x - .13, h, -w / 2 + .08]], scala(c, .66)); }
  for (let i = 0; i < k; i++) { const z = lerp(-w / 2 + .28, w / 2 - .28, i / (k - 1)); F.poli(m, s > 0 ? [[l * .43, .05, z + .13], [l * .43, .05, z - .13], [
    l / 2, h, z - .13], [l / 2, h, z + .13]] : [[-l * .43, .05, z - .13], [-l * .43, .05, z + .13], [-l / 2, h, z + .13], [-l / 2, h, z - .13]], scala(c,
      .92)); F.poli(m, s > 0 ? [[l * .43 - .08, .05, z - .13], [l * .43 - .08, .05, z + .13], [l / 2 - .08, h, z + .13], [l / 2 - .08, h, z - .13]] : [[-l *
        .43 + .08, .05, z + .13], [-l * .43 + .08, .05, z - .13], [-l / 2 + .08, h, z - .13], [-l / 2 + .08, h, z + .13]], scala(c, .62)); }
  for (const [y, q] of [[h * .48, .2], [h - .05, .34]]) { const e = lerp(.42, .5, y / h); B(0, y, s * w * e, l * e * 2 + .1, q, .2); B(s * l * e, y, 0, .2, q,
    w * e * 2 + .1); } }
}
function bacinella(F, m, r, c) { // con l'acqua saponata dentro; la schiuma la mette `mondo.js`
 F.tornio(m, [[.02, .04], [r * .78, .04], [r * .84, .14], [r * .98, 1.5], [r * 1.09, 1.55], [r * 1.09, 1.66], [r * .96, 1.66], [r * .8, .26], [.02, .22]], 48,
   c, { ao: .7, su: 1.1 }); for (const s of [-1, 1]) F.da(su(m, s * r * 1.12, 1.5, 0), mattone(.62, 1.3, .13, .2, .04), c, { ao: .9 }); F.da(su(m, 0, 1.16,
     0), new T.CircleGeometry(r * .915, 44).rotateX(-ry), (x, y, z) => misto(col('#8fd8ee'), col('#d8f4fb'), smooth(Math.hypot(x, z) / r)));
}
function sacco(F, m, l, h, panni) { // il portabiancheria di tela a righe, sulle gambe incrociate
 const n = 64, G = (g, t) => { const s = Math.sign(Math.cos(g)) * Math.abs(Math.cos(g)) ** .42, c = Math.sign(Math.sin(g)) * Math.abs(Math.sin(g)) ** .42, k =
   l / 2 * (.92 + .06 * Math.sin(t * 3) + .012 * Math.sin(g * 9 + t * 4)); return [s * k, .5 + (h - .5) * t, c * k]; };
 for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) { const a = i / n * TAU, b = (i + 1) / n * TAU, c = (i >> 1) % 2 ? CREMA : col('#4c86c9'), k = lerp(
   .72, 1.02, (j + .5) / 8); F.quad(F.v3(m, G(b, j / 8)), F.v3(m, G(a, j / 8)), F.v3(m, G(a, (j + 1) / 8)), F.v3(m, G(b, (j + 1) / 8)), scala(c, k)); } F.da(
     su(m, 0, h - .5, 0), new T.CircleGeometry(l * .5, 30).rotateX(-ry), scala(CREMA, .45));
 const L = l * .52, H = h + .1, a = Math.atan2(2 * L, H), k = Math.hypot(2 * L, H); for (const s of [-1, 1]) for (const e of [-1, 1]) F.cil(su(m, e * L, 0,
   s * (l * .5 + .16 + (e > 0 ? .16 : 0)), 0, 0, e * a), .13, .13, k, 8, LEGNO); for (const e of [-1, 1]) F.cil(su(m, e * L, H - .05, -l * .5 - .42, 0, ry),
     .15, .15, l + .84, 10, LEGNO, { ao: .9 }); mucchio(F, su(m, 0, h - .5, 0), l * .52, l * .5, .3, panni);
}
function cestino(F, m, r, W) { // rotondo, di filo bianco, colmo di mollette
 for (const [y, k] of [[.08, .82], [.5, .9], [.95, .97], [1.35, 1.04]]) F.da(su(m, 0, y, 0), new T.TorusGeometry(r * k, y > 1.2 ? .09 : .05, 6, 36).rotateX(
   ry), SMALTO, { ao: .9 }); for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; F.da(m, tubo([[Math.cos(a) * r * .82, .06, Math.sin(a) * r * .82], [
     Math.cos(a) * r * .93, .7, Math.sin(a) * r * .93], [Math.cos(a) * r * 1.04, 1.36, Math.sin(a) * r * 1.04]], .04, 3, 5), SMALTO, { ao: .85 }); }
 F.da(su(m, 0, .3, 0), palla(r * .84, .82, r * .84, 22, 10), scala(LEGNO, .55)); const C = TINTE.molletta.map(c => col(c)); for (let i = 0; i < 30; i++) {
   const a = i * 2.4, q = Math.sqrt((i + .4) / 30) * r * .8, h = 1.02 - (q / r) ** 2 * .45; molletta(W, su(m, Math.cos(a) * q, h, Math.sin(a) * q, i * 1.9,
     .3 * Math.sin(i * 2.3), .35 * Math.cos(i * 1.7), .92), C[(i * 3 + (i >> 2)) % 5]); }
}
// La scatola di latta dei biscotti, con dentro bottoni, rocchetti e il pomodoro degli spilli.
function latta(F, m, r) {
 const h = .8, fregio = (x, y, z) => { const a = Math.atan2(z, x), f = Math.abs(Math.sin(a * 11)); return y > h * .3 && y < h * .78 && f > .55 ? BIANCO : BLU;
   }; F.tornio(m, [[.02, .02], [r, .02], [r, .02], [r, h], [r - .05, h], [r - .05, .12], [.02, .1]], 66, fregio, { ao: .75, su: 1.05 }); F.da(su(m, 0, h, 0),
     new T.TorusGeometry(r - .02, .045, 6, 44).rotateX(ry), scala(ACCIAIO, 1.1));
 { const c = su(m, r * 1.72, .52, .5, .3, .25, -.42); F.cil(c, r * 1.04, r * 1.04, .2, 44, BLU, { ao: .8, su: 1 }); F.da(su(c, 0, .2, 0), new T.TorusGeometry(
   r * .82, .04, 6, 40).rotateX(ry), BIANCO); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; F.da(su(c, Math.cos(a) * r * .42, .205, Math.sin(a) * r *
     .42, -a), palla(r * .3, .02, r * .15, 12, 5), BIANCO); } tonda(F, su(c, 0, .2, 0, 0, 0, 0), .16, GIALLO, 12); }
 const roc = (x, z, c, a = 0, b = 0) => rocca(F, su(m, x, .14, z, a, b), c);
 roc(-.55, -.5, CORALLO); roc(.12, -.76, AZZURRO); roc(.68, -.35, VERDE); { const q = su(m, -.42, .5, .3); F.da(q, palla(.42, .32, .42, 22, 12), (x, y, z) =>
   scala(col('#e23f34'), .86 + .16 * Math.abs(Math.cos(Math.atan2(z, x) * 3))), { ao: .7 }); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; F.da(su(q,
     Math.cos(a) * .15, .31, Math.sin(a) * .15, -a, 0, -.2), palla(.17, .03, .07, 8, 5), VERDE); } [[.2, .1, GIALLO], [-.2, .18, BIANCO], [.05, -.24,
       AZZURRO]].forEach(([x, z, c]) => { F.cil(su(q, x, .2, z, 0, z * 1.2, -x * 1.2), .02, .02, .42, 5, ACCIAIO); tonda(F, su(q, x * 1.5, .6, z * 1.5), .065,
         c, 8); }); }
 for (let i = 0; i < 13; i++) { const a = -.9 + i * .52, q = .2 + (i * 7 % 10) / 10 * .55; bottone(F, su(m, .42 + Math.cos(a) * q * .6, .2 + .05 * (i % 4),
   .34 + Math.sin(a) * q * .7, i, .25 * Math.sin(i), .2), .19, [ROSA, BIANCO, GIALLO, BLU, MENTA, CORALLO][i % 6]); }
}
function ferro(F, FL, m) { // sul suo sottopentola di sughero, la punta verso +x
 const S = [[-1.32, -.68], [-.2, -.76], [.75, -.52], [1.4, -.2], [1.72, 0], [1.4, .2], [.75, .52], [-.2, .76], [-1.32, .68], [-1.42, 0]]; F.da(m, mattone(4.1,
   2.5, .14, .4, .04), col('#c08a55'), { ao: .8 }); const q = su(m, 0, .14, 0); FL.da(q, solido(forma(S), .13, .03, 1), ACCIAIO, { ao: .8, su: 1.25 }); FL.da(
     su(q, -.04, .12, 0), solido(forma(S.map(([a, b]) => [a * .93, b * .9])), .34, .08, 2), CORALLO, { ao: .75, su: 1.08 });
 const f = (x, y, z) => { const base = scatola(x + .15, y - .5, z, 1.05 - Math.max(0, x) * .16, .38, .5 - Math.max(0, x) * .24, .26); return fonde(.3, base,
   salame(x, y, z, [-.85, .8, 0], [-.72, 1.32, 0], .3, .25), salame(x, y, z, [-.72, 1.32, 0], [.62, 1.36, 0], .24, .2), salame(x, y, z, [.62, 1.36, 0], [.95,
     .72, 0], .2, .26)); };
 FL.da(su(q, 0, .1, 0), pelle(f, [-1.45, .05, -.7], [1.45, 1.75, .7], .085), (x, y, z) => x > .2 && x < 1.02 && y < .85 ? misto(AZZURRO, BIANCO, .25) : y >
   1.12 ? GOMMA : BIANCO, { ao: .74, su: 1.05 }); FL.cil(su(q, .02, .95, 0), .3, .28, .17, 18, CORALLO); FL.box(su(q, .02, 1.12, 0, .6), .07, .04, .4,
     BIANCO); FL.cil(su(q, .66, 1.6, 0), .1, .1, .1, 10, CORALLO);
}
const PIEDE = [[-1.5, -.42], [-1.2, -.6], [-.2, -.52], [.7, -.66], [1.3, -.58], [1.6, -.2], [1.62, .15], [1.35, .52], [.6, .62], [-.3, .48], [-1.2, .55], [
  -1.52, .3]];
const liscio = (L, n = 6) => L.flatMap((_, i) => { const q = o => L[(i + o + L.length) % L.length]; return Array.from({ length: n }, (_, k) => { const t =
  k / n; return [0, 1].map(e => .5 * (2 * q(0)[e] + (q(1)[e] - q(-1)[e]) * t + (2 * q(-1)[e] - 5 * q(0)[e] + 4 * q(1)[e] - q(2)[e]) * t * t + (3 * q(0)[e] -
    q(-1)[e] - 3 * q(1)[e] + q(2)[e]) * t * t * t)); }); });
function ciabatta(F, m, c, k = 1) { const L = liscio(PIEDE.map(([a, b]) => [a, b * k])), P = k > 0 ? L : L.reverse(); F.da(m, solido(forma(P), .26, .06, 2),
  scala(c, .82), { ao: .75 }); F.da(su(m, 0, .24, 0), solido(forma(P.map(([a, b]) => [a * .93, b * .9])), .09, .03, 1), misto(c, BIANCO, .55)); F.da(m, telo((
    s, t) => { const a = Math.PI * (1 - t), x = lerp(.1, 1.12, s) + .12 * Math.sin(a), w = lerp(.58, .64, s) * 1.04; return [x, .16 + .62 * Math.sin(
      a) ** .8 * lerp(1.05, .8, s), Math.cos(a) * w]; }, 6, 16), c, { ao: .8, su: 1.08 }); }
// La rocchetta di filo, una sola per tutte: quelle nella scatola di latta e le due cadute sulla strada. E il cubo di sapone, con un fiore stampato sopra.
function rocca(F, m, c) { const { r } = ROCCA; for (const y of [0, .74]) F.cil(su(m, 0, y, 0), r, r, .09, 18, LEGNO); F.tornio(su(m, 0, .09, 0), [[.24, 0], [
  .26, .12], [.255, .3], [.26, .5], [.24, .65]], 18, (X, y) => scala(c, .9 + .12 * Math.sin(y * 60)), { ao: .85 }); }
function sapone(F, m) { const { l, w, h } = SAPONE, C = col('#efe3a0'); F.da(m, mattone(l, w, h, .16, .12, 4), C, { ao: .76, su: 1.05 }); for (let i = 0; i <
  6; i++) { const a = i / 6 * TAU; F.da(su(m, Math.cos(a) * .17, h - .015, Math.sin(a) * .17, -a), palla(.13, .03, .075, 10, 5), scala(C, .8), { ao: 1,
    su: 1 }); } F.da(su(m, 0, h - .01, 0), palla(.075, .035, .075, 10, 5), scala(C, .92), { ao: 1, su: 1 }); }
function gruccia(F, m) { const A = []; for (let i = 0; i <= 20; i++) { const t = i / 20 * 2 - 1; A.push([t * 2.55, -.15 + 1.05 * Math.abs(t) ** 1.25 - (1 -
  Math.abs(t)) * .2]); } const L = [...A.map(([a, b]) => [a, b - .2]), ...A.slice().reverse().map(([a, b]) => [a, b + .16])]; F.da(m, solido(forma(L), .2,
    .06, 2), LEGNO, { ao: .78, su: 1.1 }); F.cil(su(m, -2.35, .1, .86, 0, 0, -ry), .07, .07, 4.7, 8, scala(LEGNO, .92)); const H = [[0, .1, -.35], [0, .1,
      -.75], [.06, .1, -1], [.36, .1, -1.2], [.42, .1, -1.55], [.12, .1, -1.82], [-.28, .1, -1.7], [-.4, .1, -1.45]]; F.da(m, tubo(H, .055, 26, 7), ACCIAIO, {
        ao: .9, su: 1.2 }); }

// --- le due macchine: il davanti guarda +z. Quello che gira dietro il vetro è in `mosse.js`.
function macchina(F, FL, m, { l, h, c, anello, piano = null }) {
 const w = l * .97, z = w / 2, y = h * .955, q = su(m, 0, 0, z); F.box(su(m, 0, 0, -.12), l - .5, .4, w - .5, GOMMA, { ao: .6 }); FL.da(su(m, 0, .32, 0),
   mattone(l, w, y - .32, .34, .12, 3), c, { ao: .8, su: 1.03 });
 FL.da(su(q, 0, OBLO.y, .02), new T.CylinderGeometry(OBLO.r * 1.42, OBLO.r * 1.46, .16, 48).rotateX(ry), scala(c, 1.03)); FL.da(su(q, 0, OBLO.y, .16),
   new T.TorusGeometry(OBLO.r * 1.2, .27, 14, 52), anello, { ao: .9, su: 1.15 }); F.da(su(q, 0, OBLO.y, .13), new T.TorusGeometry(OBLO.r * 1.0, .16, 10, 48),
     GOMMA); FL.da(su(q, OBLO.r * 1.3, OBLO.y, .36), mattone(.34, .3, 1.1, .12, .06).translate(0, -.55, 0), scala(anello, .96)); F.da(su(q, 0, OBLO.y, .1),
       new T.CircleGeometry(OBLO.r, 44), scala(NOTTE, .8));
 const Y = y - 1.42; F.box(su(q, 0, Y - .06, .0), l - .5, .05, .05, scala(c, .55)); FL.da(su(q, -l * .32, Y + .1, .02), mattone(1.9, .22, 1.02, .1, .05),
   scala(c, .97), { ao: .9 }); F.box(su(q, -l * .32, Y + .2, .13), 1.2, .16, .06, scala(c, .5)); FL.da(su(q, l * .3, Y + .62, .1), new T.CylinderGeometry(.46,
     .5, .36, 28).rotateX(ry), anello); F.box(su(q, l * .3, Y + .68, .29, 0, 0, -.5), .07, .3, .03, GOMMA); FL.da(su(q, .3, Y + .28, .02), mattone(1.35, .1,
       .66, .12, .04), NOTTE); for (let i = 0; i < 3; i++) FL.da(su(q, l * .3 + 1.0, Y + .3 + i * .33, .05), palla(.1, .1, .06, 10, 6), scala(anello, .9));
         F.box(su(q, l * .3, .72, .0), 1.4, .9, .04, scala(c, .93)); F.box(su(q, l * .3, .98, .03), .5, .12, .04, scala(c, .6));
 if (piano) F.da(su(m, 0, y, 0), mattone(l + .3, w + .34, .42, .2, .06, 2), (x, Y2, Z) => { const k = Math.floor((x + 20) / 1.27); return scala(piano, .92 +
   .05 * ((k * 5) % 4) + .03 * Math.sin(Z * 2.1 + k * 3) - (Math.abs(((x + 20) / 1.27) % 1 - .5) > .47 ? .16 : 0)); }, { ao: .8, su: 1.04 }); return y + (
     piano ? .42 : 0);
}
function pianta(F, m) { F.tornio(m, [[.02, 0], [.52, 0], [.66, .95], [.72, .98], [.72, 1.16], [.6, 1.16], [.56, .98], [.02, .95]], 26, BIANCO, { ao: .78 });
  F.da(su(m, 0, .98, 0), new T.CircleGeometry(.6, 20).rotateX(-ry), col('#5b4030')); for (let i = 0; i < 17; i++) { const a = i * 2.4, k = i / 17, l = 1.7 -
    k * .7, b = .5 + k * .7; F.da(su(m, 0, 1.0, 0, a), telo((s, t) => { const X = s, w = .3 * Math.sin(Math.PI * Math.min(1, s * 1.02) ** .8), v = t * 2 - 1;
      return [.1 + X * l * Math.cos(b * (1 - X * .75)), X * l * Math.sin(b) * (1.15 - X * .55) - Math.abs(v) * .07, v * w]; }, 7, 2), misto(VERDE, col(
        '#9fd06a'), (i * 5 % 7) / 9), { ao: .75, su: 1.1 }); F.da(su(m, 0, 1.0, 0, a), telo((s, t) => { const X = s, w = .3 * Math.sin(Math.PI * Math.min(1,
          s * 1.02) ** .8), v = 1 - t * 2; return [.1 + X * l * Math.cos(b * (1 - X * .75)), X * l * Math.sin(b) * (1.15 - X * .55) - Math.abs(v) * .07 - .01,
            v * w]; }, 7, 2), scala(VERDE, .7)); } }

// --- l'asse da stiro. Il piano è una stoffa con il disegno, quindi una mesh sua; il resto (bordo, sotto, gambe) è colorato e basta.
function pianoAsse() { // [x = u, y, z = v], la quota 0 è la faccia di sopra
 const nu = 72, nv = 16, p = [], uv = [], ix = []; for (let i = 0; i <= nu; i++) { const f = i / nu, u = ASSE.l * (f < .5 ? 2 * f * f * .55 + f * .45 : 1 - (
   2 * (1 - f) * (1 - f) * .55 + (1 - f) * .45)), w = Math.max(.02, largoAsse(clamp(u, .002, ASSE.l - .002))); for (let j = 0; j <= nv; j++) { const t =
     j / nv * 2 - 1; p.push(u, -.09 * Math.abs(t) ** 7 - .07 * smooth(1 - Math.min(u, ASSE.l - u) / .3), t * w); uv.push(u / ASSE.l, 1 - (t * w / ASSE.w +
       .5)); } }
 for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1; ix.push(a, b, c, b, d, c);
   } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv,
     2)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function fusto(F) { const L = []; for (let i = 0; i <= 46; i++) { const u = clamp(ASSE.l * i / 46, .01, ASSE.l - .01); L.push([u, largoAsse(u)]);
  } const giro = [...L, ...L.slice().reverse().map(([a, b]) => [a, -b])]; F.da(null, tubo(giro.map(([a, b]) => [a, -.13, b]), .13, 190, 8, true), CORALLO, {
    ao: .85, su: 1.06 }); F.da(mat(0, -.34, 0), solido(forma(giro.map(([a, b]) => [a * .985 + .06, b * .95]).reverse()), .2, 0), scala(ACCIAIO, .72)); }
function gamba(F, l) { for (const s of [-1, 1]) F.da(null, tubo([[0, 0, s * .95], [0, -l * .5, s * 1.1], [0, -l + .13, s * 1.28]], .1, 6, 8), SMALTO, {
  ao: .85, su: 1.1 }); F.cil(mat(0, -l + .13, -1.42, 0, ry), .13, .13, 2.84, 10, SMALTO); for (const s of [-1, 1]) F.cil(mat(0, -l + .13, s * 1.3 - .2, 0,
    ry), .17, .17, .4, 12, GOMMA); F.cil(mat(0, 0, -1.02, 0, ry), .09, .09, 2.04, 8, ACCIAIO); }

// --- sulla strada
function lavatoio(F, FL, m) { // la lamiera a onde nella cornice di legno: le onde sono di traverso alla marcia
 const { l, w, h, da, a } = LAVATOIO, z = w / 2 - .22; for (const s of [-1, 1]) F.da(su(m, 0, 0, s * z), mattone(l, .42, h, .1, .04), (x, y) => scala(LEGNO,
   .93 + .06 * Math.sin(x * 2.3 + s)), { ao: .78, su: 1.08 }); for (const [x, q] of [[a + .3, .55], [da - .28, .5]]) F.da(su(m, x, 0, 0), mattone(q, w - .8,
     h, .06, .04), scala(LEGNO, .96), { ao: .78, su: 1.08 }); F.da(su(m, (a + .62 + l / 2) / 2, 0, 0), mattone(l / 2 - a - .7, w - .84, h * .7, .05, .03),
       scala(LEGNO, .84), { ao: .8 });
 const n = 16, k = (a - da) / n; FL.da(m, telo((s, t) => [lerp(da, a, t), h * .62 + h * .4 * Math.sin(t * n * TAU), lerp(z - .2, -z + .2, s)], 1, n * 10), (
   x) => misto(col('#6d94ad'), col('#f4fbff'), smooth(.5 + .5 * Math.sin((x - da) / k * TAU))), { ao: 1, su: 1 });
}
// Il portasapone di ceramica accanto all'asse per lavare: ovale, con il bordo tondo e le righe per far scolare l'acqua.
function portasapone(F, m) { const s = m.clone().multiply(new T.Matrix4().makeScale(1, 1, .68)); F.tornio(s, [[.02, .06], [.7, .06], [.86, .14], [.98, .34], [
  1.05, .36], [1.08, .31], [.98, .08], [.86, 0], [.02, 0]], 40, MENTA, { ao: .74, su: 1.1 }); for (let i = -3; i <= 3; i++) F.da(su(m, i * .2, .07, 0), palla(
    .045, .05, .42 - Math.abs(i) * .035, 8, 6), scala(MENTA, 1.08), { ao: .9 }); }
function rullo(F, FL, m) { // lungo z: il manico verso -z, il rotolo verso +z. `m` sta a terra, a metà del rotolo
 const { r, z0, z1, manico } = RULLO, L = z1 - z0, q = su(m, 0, r, 0, 0, ry); F.da(su(q, 0, -L / 2, 0), new T.CylinderGeometry(r, r, L, 34, 14,
   true).translate(0, L / 2, 0), (x, y, z) => { const e = (y / L * 1.4 + Math.atan2(z, x) / TAU + 1) % 1; return scala(BIANCO, e < .035 ? .74 : .97); }, {
     ao: 1, su: 1 }); for (const s of [0, 1]) { FL.cil(su(q, 0, s ? L / 2 - .02 : -L / 2 - .12, 0), r * 1.04, r * 1.04, .14, 30, CORALLO, { ao: .85 }); }
 { const lung = (z0 + z1) / 2 - manico, a = su(m, 0, 0, -lung); const g = lung - L / 2, k = (g - .6) / 2; FL.da(a, pelle((x, y, z) => fonde(.12, scatola(x,
   y - .13, z - k, .25 + .05 * Math.sin(z * 2.4), .12, k, .11), salame(x, y, z, [0, .14, g - .7], [0, .3, g - .15], .13, .12), salame(x, y, z, [0, .3, g -
     .15], [0, r, g], .12, .12)), [-.5, -.05, -.15], [.5, .6, g + .15], .06), (x, y, z) => z < g - .85 && z > .3 ? BIANCO : CORALLO, { ao: .8, su: 1.08 }); }
 for (let i = 0; i < 90; i++) { const a = caso() * TAU, y = (caso() - .5) * L * .92, c = [CORALLO, BLU, GOMMA, GIALLO, ROSA, scala(BIANCO, .72)][i % 6];
   F.box(su(q, Math.cos(a) * (r + .012), y, Math.sin(a) * (r + .012), -a, 0, caso() * 3), (r > 0 ? .016 : 0), .07 + caso() * .2, .03, c, { ao: 1, su: 1 }); }
 F.da(q, telo((s, t) => { const e = -1.0 - s * 1.25, R = r + .015 + .34 * s * s; return [Math.cos(e) * R, lerp(L / 2 - 1.05, L / 2 - .06, t), Math.sin(e) *
   R]; }, 9, 2), BIANCO); F.da(q, telo((s, t) => { const e = -1.0 - s * 1.25, R = r + .01 + .34 * s * s; return [Math.cos(e) * R, lerp(L / 2 - .06, L / 2 -
     1.05, t), Math.sin(e) * R]; }, 9, 2), scala(BIANCO, .8));
}
// Lo stendino, lungo la parete di fondo: gambe e fili bianchi. I panni appesi sono in `mondo.js`.
function stendino(F, m, l, w, h) { const C = SMALTO; for (const s of [-1, 1]) { for (const e of [-1, 1]) F.cil(su(m, s * l * .47, 0, e * w * .55, 0, -e *
  .28), .13, .13, h * 1.04, 8, C); F.cil(su(m, s * l / 2, h, -w / 2, 0, ry), .14, .14, w, 8, C); } for (const e of [-1, 1]) F.cil(su(m, -l / 2, h, e * w / 2,
    0, 0, -ry), .14, .14, l, 8, C); for (let i = 1; i < 6; i++) F.cil(su(m, -l / 2, h, lerp(-w / 2, w / 2, i / 6), 0, 0, -ry), .055, .055, l, 6, C, {
      ao: .95 }); }
return { scala, su, misto, tonda, SMALTO, BIANCO, CREMA, CORALLO, GIALLO, AZZURRO, BLU, ROSA, LILLA, MENTA, PETROLIO, VERDE, LEGNO, NOCE, ACCIAIO, NOTTE,
  PAGLIA, GOMMA, molletta, bottone, FORME, TINTE, piegato, cumulo, mucchio, calzino, flacone, bottiglia, spruzzino, capsule, vimini, traforata, bacinella,
    sacco, cestino, latta, ferro, ciabatta, rocca, sapone, gruccia, macchina, pianta, pianoAsse, fusto, gamba, lavatoio, portasapone, rullo, stendino };
})();

B.arte = (() => {
const { tela, caso } = A.fab;
const { TAU } = A.forme;
const { lerp } = A.base;
const { P, N, LARGA, aP, lato, suTappeto, TAPPETO, LAVATRICE, ASCIUGATRICE, CESTA, VIMINI, BACINELLA, SACCO, FLACONE, AMMORBIDENTE, SPRUZZINO, CAPSULE, ROSA,
  SCATOLA, MOLLETTE, FERRO, CIABATTA, COMPAGNA, MUCCHIO, BROCCA, GRUCCIA, PILE, LAVATOIO, RULLO } = B.pista;
// Le tele della lavanderia, disegnate nel browser: il pavimento a ottagoni, il cotone del tappeto, la stoffa a fiori dell'asse, le figure sui flaconi, le piastrelle
// della parete, e i due veli con la strada e il sole della finestra. Nessuna parola.
const tondo = (x, X, Y, r, c) => { x.fillStyle = c; x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fill(); };
// Il pavimento: ottagoni chiari di trenta centimetri con il tozzetto verde acqua. La tela copre 4 x 4 piastrelle.
const PIASTRELLA = 3.66;
const pavimento = () => tela(1024, 1024, (x, w) => { const n = 4, q = w / n, t = 50, g = 2.6, C = ['#cabda6', '#d0c3ac', '#c5b8a1', '#cdc0a9', '#c8bba4'];
  x.fillStyle = '#958975'; x.fillRect(0, 0, w, w);
 for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const X = i * q, Y = j * q, a = t + g * .4; x.save(); x.beginPath(); for (const [u, v] of [[a, g],
   [q - a, g], [q - g, a], [q - g, q - a], [q - a, q - g], [a, q - g], [g, q - a], [g, a]]) x.lineTo(X + u, Y + v); x.closePath(); x.fillStyle = C[(i * 3 +
     j * 7) % 5]; x.fill(); x.clip();
   for (let k = 0; k < 46; k++) { const s = caso(); tondo(x, X + caso() * q, Y + caso() * q, 1 + s * 2.6, ['rgba(150,128,96,.20)', 'rgba(255,250,236,.42)',
     'rgba(120,150,146,.18)'][k % 3]); } const G = x.createLinearGradient(X, Y, X + q, Y + q); G.addColorStop(0, 'rgba(255,255,248,.20)'); G.addColorStop(.5,
       'rgba(255,255,248,0)'); G.addColorStop(1, 'rgba(96,78,50,.10)'); x.fillStyle = G; x.fillRect(X, Y, q, q); x.restore(); }
 for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const X = i * q, Y = j * q, d = t - g * 1.2; x.fillStyle = '#4f9a93'; x.beginPath(); for (const [
   u, v] of [[0, -d], [d, 0], [0, d], [-d, 0]]) x.lineTo(X + u, Y + v); x.closePath(); x.fill(); x.fillStyle = 'rgba(255,255,255,.16)'; x.beginPath(); for (
     const [u, v] of [[0, -d], [d, 0], [-d, 0]]) x.lineTo(X + u, Y + v); x.closePath(); x.fill(); } }, { rep: true });
// Il cotone tessuto a coste: quasi bianco, il colore lo mette il tappeto.
const cotone = () => tela(256, 256, (x, w) => { x.fillStyle = '#e9e9e9'; x.fillRect(0, 0, w, w); for (let j = 0; j < 32; j++) { x.fillStyle =
  'rgba(40,40,60,.13)'; x.fillRect(0, j * 8 + 5.4, w, 2.6); x.fillStyle = 'rgba(255,255,255,.6)'; x.fillRect(0, j * 8 + 1, w, 1.6); for (let i = 0; i < 32;
    i++) { x.fillStyle = (i + j) % 2 ? 'rgba(40,40,60,.06)' : 'rgba(255,255,255,.10)'; x.fillRect(i * 8, j * 8, 8, 8); } } }, { rep: true });
const fiore = (x, X, Y, r, c, cuore, n = 8, gira = 0) => { for (let i = 0; i < n; i++) { const a = i / n * TAU + gira; x.save(); x.translate(X + Math.cos(a) *
  r * .62, Y + Math.sin(a) * r * .62); x.rotate(a); x.fillStyle = c; x.beginPath(); x.ellipse(0, 0, r * .42, r * .235, 0, 0, TAU); x.fill(); x.restore();
    } tondo(x, X, Y, r * .27, cuore); };
const foglia = (x, X, Y, a, l, c) => { x.save(); x.translate(X, Y); x.rotate(a); x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(l * .5,
  -l * .32, l, 0); x.quadraticCurveTo(l * .5, l * .32, 0, 0); x.fill(); x.restore(); };
// La fodera dell'asse: margherite e foglie su fondo crema; in fondo la piastra di metallo dove si appoggia il ferro.
const fodera = () => tela(1024, 420, (x, w, h) => { x.fillStyle = '#fff1d6'; x.fillRect(0, 0, w, h); const C = ['#f4664a', '#ffb92e', '#4aa6e0', '#f286aa'],
  V = '#5aa77a';
 for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const X = 62 + i * 104 + (j % 2) * 52, Y = 54 + j * 104, k = (i * 2 + j * 3) % 4, r = 34 + (i * 7 +
   j * 5) % 3 * 5, a = i * 1.3 + j; foglia(x, X, Y, a, r * 1.5, V); foglia(x, X, Y, a + 2.6, r * 1.45, '#79bf8f'); fiore(x, X, Y, r, C[k], k === 1 ?
     '#fff8e6' : '#ffd35c', 8, a); tondo(x, X + 52, Y + 14, 5, '#f4664a'); tondo(x, X + 40, Y - 30, 4, '#4aa6e0'); }
 const X0 = w - 176; x.fillStyle = '#b9c3cb'; x.beginPath(); x.roundRect(X0, 66, 146, h - 132, 26); x.fill(); x.strokeStyle = '#8d99a3'; x.lineWidth = 5;
   x.stroke(); for (let j = 0; j < 7; j++) { x.fillStyle = '#5d6872'; x.beginPath(); x.roundRect(X0 + 22, 88 + j * 36, 102, 15, 8); x.fill(); x.fillStyle =
     'rgba(255,255,255,.5)'; x.fillRect(X0 + 28, 103 + j * 36, 90, 2.4); } });
// Le figure dei flaconi, una accanto all'altra: bolle, fiore, limone.
const etichette = () => tela(768, 256, x => { const C = ['#ffffff', '#fff6fa', '#fffbe4']; C.forEach((c, i) => { x.save(); x.beginPath(); x.roundRect(i *
  256 + 5, 5, 246, 246, 58); x.clip(); x.fillStyle = c; x.fillRect(i * 256, 0, 256, 256); if (i === 0) { x.fillStyle = '#bfe7fb'; x.fillRect(0, 168, 256, 90);
    for (const [X, Y, r, k] of [[92, 122, 58, 0], [172, 88, 36, 1], [178, 168, 44, 2], [70, 200, 26, 1], [128, 48, 18, 2]]) { tondo(x, X, Y, r, ['#58b9ea',
      '#8ed3bd', '#7aa7f0'][k]); tondo(x, X, Y, r * .84, 'rgba(255,255,255,.55)'); tondo(x, X - r * .34, Y - r * .36, r * .2, '#ffffff'); } }
  if (i === 1) { foglia(x, 384, 150, 2.2, 96, '#5aa77a'); foglia(x, 384, 150, .8, 96, '#79bf8f'); fiore(x, 384, 116, 82, '#f286aa', '#ffd35c', 9, .2); } if (
    i === 2) { foglia(x, 640, 92, -.5, 88, '#5aa77a'); x.save(); x.translate(640, 138); x.rotate(-.35); x.fillStyle = '#ffc62e'; x.beginPath(); x.ellipse(0,
      0, 82, 58, 0, 0, TAU); x.fill(); tondo(x, 80, 0, 13, '#ffc62e'); x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(-22, -24, 32, 12, -.2,
        0, TAU); x.fill(); x.restore(); } x.restore(); }); });
const righe = (a, b, n = 4) => tela(16, 128, (x, w, h) => { x.fillStyle = a; x.fillRect(0, 0, w, h); x.fillStyle = b; for (let i = 0; i < n; i++) x.fillRect(
  0, i * h / n, w, h / n * .42); }, { rep: true });
// La parete: piastrelle lucide sfalsate, bianche e verde acqua.
const maiolica = () => tela(512, 512, (x, w) => { x.fillStyle = '#b9c9c0'; x.fillRect(0, 0, w, w); const a = 128, b = 64; for (let j = 0; j < w / b;
  j++) for (let i = -1; i <= w / a; i++) { const X = i * a + (j % 2) * a / 2, Y = j * b, k = (i + 9) % 4 * 5 + j * 3; x.fillStyle = ['#e3efe6', '#d8e9df',
    '#e9f2ea', '#d2e5db', '#a9d4c6'][k % 5]; for (const d of [0]) { x.beginPath(); x.roundRect(X + 2 + d, Y + 2, a - 4, b - 4, 5); x.fill(); } x.fillStyle =
      'rgba(255,255,255,.5)'; x.fillRect(X + 9, Y + 8, a - 30, 5); } }, { rep: true });
// Il velo dipinto: traguardo, bordi a filo di cucito, righe del tappeto, strisciate, ombre morbide sotto le cose.
const VELO = { x0: 3, z0: 3, x1: 73, z1: 53 };
const velo = () => { const k = 26, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = x.lineCap = 'round'; const K = TAPPETO;
 for (const [d, l, c] of [[.55, .3, 'rgba(255,240,214,.92)'], [1.02, .13, 'rgba(244,110,80,.9)']]) { x.strokeStyle = c; x.lineWidth = l; x.beginPath();
   x.roundRect(K.x0 + d, K.z0 + d, K.x1 - K.x0 - 2 * d, K.z1 - K.z0 - 2 * d, .3); x.stroke(); }
 // i bordi: un'imbastitura, verde sul pavimento chiaro e crema sul tappeto
 for (const s of [1, -1]) { let cammino = 0, da = null; x.lineWidth = .11; for (let i = 0; i <= N; i++) { const p = P[i % N], q = lato(p, s * p.w), d = da ?
   Math.hypot(q.x - da.x, q.z - da.z) : 0; cammino += d; if (da && cammino % .92 < .52) { x.strokeStyle = suTappeto(q.x, q.z) ?
     'rgba(255,244,222,.95)' : 'rgba(38,112,110,.62)'; x.beginPath(); x.moveTo(da.x, da.z); x.lineTo(q.x, q.z); x.stroke(); } da = q; } }
 { const p = aP(0), c = Math.cos(p.a), s = Math.sin(p.a), n = 12, q = LARGA * 2 / n; for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) { x.fillStyle = (
   i + j) % 2 ? '#1d2433' : '#fffaf0'; x.beginPath(); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const U = (i + u - 1) * q, V = (j + v) * q -
     LARGA; x.lineTo(p.x + U * c - V * s, p.z + U * s + V * c); } x.closePath(); x.fill(); } }
 for (let j = 0; j < 32; j++) { const i0 = Math.floor(caso() * N), v = (caso() - .5) * 2.4, n = 24 + caso() * 60 | 0, curva = Math.abs(P[i0].k); if (curva <
   .035 && caso() < .75) continue; for (const d of [-.3, .3]) { x.strokeStyle = `rgba(52,48,52,${.05 + caso() * .06})`; x.lineWidth = .14; x.beginPath();
     for (let i = 0; i < n; i++) { const p = P[(i0 + i) % N], q = lato(p, v + d + Math.sin(i / n * 3) * .3); i ? x.lineTo(q.x, q.z) : x.moveTo(q.x, q.z);
       } x.stroke(); } }
 const ombra = (o, a, b, g = 0, f = .34) => { const G = x.createRadialGradient(0, 0, .45, 0, 0, 1); G.addColorStop(0, `rgba(58,46,40,${f})`); G.addColorStop(
   1, 'rgba(58,46,40,0)'); x.save(); x.translate(o.x, o.z); x.rotate(g); x.scale(a, b); x.fillStyle = G; x.fillRect(-1, -1, 2, 2); x.restore(); };
 ombra(LAVATRICE, 6.3, 6.3, 0, .5); ombra(ASCIUGATRICE, 6.3, 6.3, ASCIUGATRICE.a, .5); ombra(CESTA, 3.8, 3.1, CESTA.a); ombra(VIMINI, 3.6, 2.9, VIMINI.a,
   .42); ombra(BACINELLA, 3.1, 3.1); ombra(SACCO, 3.9, 3.9, 0, .42); ombra(FLACONE, 1.6, 1.2, FLACONE.a, .42); ombra(AMMORBIDENTE, 1.2, 1); ombra(ROSA, 1.2,
     1); ombra(SPRUZZINO, 1.2, 1); ombra(CAPSULE, 2, 2);
 ombra(SCATOLA, 2, 2); ombra(MOLLETTE, 1.8, 1.8); ombra(FERRO, 2.7, 1.8, FERRO.a, .46); ombra(MUCCHIO, 2.3, 1.9, 0, .5); ombra(BROCCA, 1, 1); ombra(CIABATTA,
   2.2, 1.3, CIABATTA.a, .36); ombra(COMPAGNA, 2.2, 1.3, COMPAGNA.a); ombra({ x: 39.2, z: 29.6 }, 1.5, 1.1); ombra(GRUCCIA, 3.2, 1.3, 0, .2); ombra(PILE, 2.9,
     2.2); ombra(LAVATOIO, 4.6, 2.6, 0, .26); ombra({ x: RULLO.x, z: (RULLO.z0 + RULLO.z1) / 2 }, .85, 1.7, 0, .42); }, { srgb: false }); t.premultiplyAlpha =
       true; return t; };
// Il velo della luce: rosso = la strada, verde = il sole dalla finestra. Non dipinge: schiarisce quello che c'è sotto.
const LUCE = { x0: -14, z0: -10, x1: 90, z1: 64 };
const luce = () => { const k = 9, W = Math.round((LUCE.x1 - LUCE.x0) * k), H = Math.round((LUCE.z1 - LUCE.z0) * k), t = tela(W, H, x => { x.fillStyle =
  '#000'; x.fillRect(0, 0, W, H); x.setTransform(k, 0, 0, k, -LUCE.x0 * k, -LUCE.z0 * k); x.globalCompositeOperation = 'lighter';
 for (const [w, a] of [[1.09, .14], [1.05, .22], [1.01, .3], [.97, .22], [.93, .12]]) { x.fillStyle = `rgba(255,0,0,${a})`; x.beginPath(); for (const s of [w,
   -w]) { P.forEach((p, i) => { const q = lato(p, p.w * s); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); } x.fill('evenodd'); }
 const G = [.78, -.62], vetro = (X, Z, l, h) => { for (let i = 0; i < 9; i++) { const m = (i - 4) * .11; x.fillStyle = 'rgba(0,255,0,.112)'; x.beginPath();
   for (const [u, v] of [[m, m], [l - m, m], [l - m, h - m], [m, h - m]]) x.lineTo(X + u + v * G[0], Z + v * G[1]); x.closePath(); x.fill(); } };
 for (const [X, Z] of [[-6, 47], [33, 55]]) for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) vetro(X + i * 8.6 + j * 12.4 * G[0], Z + j * 12.4 * G[1],
   7.7, 11.4);
 // l'ombra della pianta sul davanzale, dentro il sole
 x.globalCompositeOperation = 'source-over'; for (let i = 0; i < 34; i++) { const g = i * 2.4, r = 2.2 + (i * 7 % 10) * .62, X = 13 + Math.cos(g) * r * 1.3 +
   r * .5, Z = 30 + Math.sin(g) * r * .8 - r * .3; x.save(); x.translate(X, Z); x.rotate(g + .7); x.fillStyle = 'rgba(0,0,0,0)'; x.globalCompositeOperation =
     'multiply'; x.fillStyle = 'rgba(255,90,255,.8)'; x.beginPath(); x.ellipse(0, 0, 1.7, .5, 0, 0, TAU); x.fill(); x.restore(); } }, { srgb: false });
       return t; };
void lerp;
return { PIASTRELLA, pavimento, cotone, fodera, etichette, righe, maiolica, VELO, velo, LUCE, luce };
})();

B.cordoli = (() => {
const { generatore } = A.base;
const { stendi } = A.bordo;
const { P, N, fuori, terreno, TELI, RULLO, LAVATOIO, LAVATRICE, FLACONE, FERRO, MUCCHIO } = B.pista;
const { TINTE } = B.pezzi;
// Il bordo della strada: mollette da bucato per quattro quinti, il resto bottoni. Dove si entra e si esce dall'asse, attorno al rullo, accanto all'asse per lavare
// e dove arriva la schiuma non c'è niente.
const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * p.w * s, z = p.z + p.nz * p.w * s; return { x, z, p, t: p.i / N, s, libero: fuori(x, z) > -
  .03 }; }));
const occupato = q => TELI.some(t => q.x > t.x0 - 1.1 && q.x < t.x1 + .9 && q.z > t.z0 - .9 && q.z < t.z1 + 1.1) || Math.abs(q.x - RULLO.x) < .95 && q.z >
  41 && q.z < 44 || Math.abs(q.x - FERRO.x) < 2.3 && Math.abs(q.z - 18.9) < .6 || Math.hypot(q.x - MUCCHIO.x, q.z - MUCCHIO.z) < 2 || Math.hypot(q.x -
    FLACONE.x, q.z - FLACONE.z) < 1.5;
function posaCordoli() {
 const caso = generatore(37), pezzi = []; let c0 = -1; stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => { if (occupato(q)) return null; const u =
   caso(), v = caso(), altro = k % 5 === 3, L = altro ? TINTE.bottone : TINTE.molletta; let c = Math.floor(v * L.length); if (!altro && c === c0) c = (c +
     1) % L.length; if (!altro) c0 = c;
  return { tipo: altro ? 'bottone' : 'molletta', porta: false, ry: altro ? u * 6.3 : -q.p.a + (u - .5) * .55 + (v > .5 ? Math.PI : 0), s: 1, c: L[c], k: 1 };
    }, pezzi);
 for (const o of pezzi) { o.y = terreno(o.x, o.z); o.alza = 0; } return { pezzi };
}
void LAVATOIO; void LAVATRICE;
return { RIGHE, posaCordoli };
})();

B.mosse = (() => {
const { Fab, col, mat, tela, sfuma } = A.fab;
const { PX, smooth, lerp, clamp, generatore } = A.base;
const { TAU, palla } = A.forme;
const { Macchia } = A.liquidi;
const { materialeBolle } = A.vetro;
const { ASSE, LAVATRICE, ASCIUGATRICE, OBLO, TELI, POZZA, SCHIUMA, PALLINE, QUANTE, SPARSI, SBUFFO, ROCCA, SAPONE, REGOLA, GAMBE, pallina, terreno, fuori,
  suAsse, altoTelo, STRATO } = B.pista;
const { macchina, rocca, sapone, pianoAsse, fusto, gamba, piegato, calzino, tonda, scala, su, misto, pianta, SMALTO, BIANCO, CORALLO, GIALLO, AZZURRO, BLU,
  ROSA, LILLA, MENTA, ACCIAIO, LEGNO, CREMA } = B.pezzi;
const Arte = B.arte;
// Le cose che si muovono in lavanderia: il cestello, la macchina che trema, l'asse che cade sugli asciugamani, l'acqua saponata e le bolle, le palline che saltano
// giù dall'asciugatrice, il vapore del ferro, i calzini dell'ultimo giro. Qui solo aspetto: quando e dove lo decide la gara (`stato.js` legge, questo disegna).
const nuovo = (W, F, m, padre = W.S) => { const q = new T.Mesh(F.geo ? F.geo() : F, m); q.castShadow = q.receiveShadow = true; padre.add(q); return q; };
// Le cose piccole ripetute tante volte si disegnano solo se si vede il posto dove stanno: `x, y, z, r` = la palla che le contiene tutte.
const recinto = (m, x, y, z, r) => { m.geometry.computeBoundingSphere(); const s = m.geometry.boundingSphere; s.center.set(x, y, z); s.radius = r;
  m.boundingSphere = s; m.frustumCulled = true; return m; };
// Secondi dalla partenza della centrifuga: prima cede la gamba in fondo, poi quella davanti; da `fine` ci si passa sopra.
const CADUTA = { fondo: 1.4, punta: 1.72, dura: .3, fine: 2.25 };
const cala = (t, da) => { if (t == null || t < da) return ASSE.su; const u = (t - da) / CADUTA.dura; if (u < 1) return lerp(ASSE.su, ASSE.giu, u * u);
  const v = (u - 1) / .7; return ASSE.giu + (v < 1 ? .16 * 4 * v * (1 - v) : 0); };
const tremito = t => t == null ? 0 : smooth(t / 1.1) * (t < CADUTA.fine ? 1 : .42);
const PANNI = 9, SCIA = 48, FILO = 96;
// Uno strato di asciugamano: una griglia con il bordo che scende. `A` = piegato nella pila, `B` = disteso: verso la strada è sottile, contro l'asse gli arriva
// all'altezza, sotto l'asse è schiacciato.
function strato(W, o, i, c, riga) {
 const nu = 26, nv = 30, A = [], B = [], C = [], ix = [], asseX = o.asse === 'x', corto = asseX ? o.x1 - o.x0 : o.z1 - o.z0, lungo = (asseX ? o.z1 -
   o.z0 : o.x1 - o.x0) - i * .1, medio = asseX ? (o.z0 + o.z1) / 2 : (o.x0 + o.x1) / 2, punto = (d, e) => asseX ? [o.x0 + d, medio + e] : [medio + e, o.z1 - d];
 for (let a = 0; a <= nu; a++) for (let b = 0; b <= nv; b++) {
  const p = a / nu * 2 - 1, q = b / nv * 2 - 1, giu = Math.max(Math.abs(p), Math.abs(q)), orlo = 1 - smooth((giu - .9) / .1), tondo2 = Math.sqrt(Math.max(0,
    1 - Math.max(0, (giu - .8) / .2) ** 2)), P = Math.sign(p) * Math.min(1, Math.abs(p) / .95), R = Math.sign(q) * Math.min(1, Math.abs(q) / .95);
  { const d = .22 + (P + 1) / 2 * (corto - .3), [x, z] = punto(d, R * lungo / 2); A.push(x, terreno(x, z) + i * .42 + (giu > .985 ? .04 : .42 * tondo2 + .02 *
    Math.sin(q * 9 + i)), z); }
  { const da = STRATO.da + i * STRATO.passo, d = da + (P + 1) / 2 * (corto + .55 - da), [x, z] = punto(d, R * lungo / 2), su1 = suAsse(x, z) > 0 ? .045 * (i +
    1) : altoTelo(d, i + 1), g = Math.max(p, Math.abs(q)), t = Math.sqrt(Math.max(0, 1 - Math.max(0, (g - .8) / .2) ** 2)); B.push(x, terreno(x, z) + (g >
      .985 ? Math.max(0, su1 - .16) : lerp(Math.max(0, su1 - .16), su1, t)), z); }
  const f = Math.abs(Math.abs(q) - .72) < .055 ? riga : c, k = giu > .97 ? .72 : .9 + .1 * orlo; C.push(f[0] * k, f[1] * k, f[2] * k); if (a < nu && b < nv) {
    const n = a * (nv + 1) + b; if (asseX) ix.push(n, n + 1, n + nv + 1, n + 1, n + nv + 2, n + nv + 1); else ix.push(n, n + 1, n + nv + 1, n + 1, n + nv + 2,
      n + nv + 1); } }
 const g = new T.BufferGeometry(), pos = new Float32Array(A); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color',
   new T.Float32BufferAttribute(C, 3)); g.setIndex(ix); g.computeVertexNormals(); const m = nuovo(W, g, W.panno ??= new T.MeshStandardMaterial({
     vertexColors: true, roughness: .95, envMapIntensity: .35, side: T.DoubleSide })); m.frustumCulled = false; return { m, pos, A: new Float32Array(A),
       B: new Float32Array(B), k: 0 };
}
const distendi = (s, k) => { if (s.k === k) return; s.k = k; for (let i = 0; i < s.pos.length; i++) s.pos[i] = s.A[i] + (s.B[i] - s.A[i]) * k;
  s.m.geometry.attributes.position.needsUpdate = true; s.m.geometry.computeVertexNormals(); };
function prepara(W) {
 const luc = W.mat.lucido, opa = W.mat.opaco, vetro = new T.MeshPhysicalMaterial({ color: '#dff3ff', transparent: true, opacity: .24, roughness: .03,
   clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.7, depthWrite: false });
 // --- la lavatrice: tutta insieme, perché trema. Dietro il vetro il cestello con i panni; quando corre si vede una girandola di colori
 const cesto = (m, panni, y = OBLO.y) => { const g = new T.Group(); m.add(g); g.position.set(0, y, 0); const F = new Fab; panni.forEach((c, i) => { const a =
   i / panni.length * TAU, r = i % 3 ? 1.02 : .45; F.da(mat(Math.cos(a) * r, Math.sin(a) * r, .12 + .1 * (i % 3), 0, 0, a), palla(.72, .52, .3, 12, 8), c, {
     ao: .74, su: 1.05 }); }); g.panni = nuovo(W, F, opa, g); g.panni.castShadow = false; return g; };
 { const g = W.lavatrice = new T.Group(); W.S.add(g); const F = new Fab, L = new Fab, o = LAVATRICE, top = macchina(F, L, null, { l: o.l, h: o.h, c: SMALTO,
   anello: ACCIAIO, piano: LEGNO }), z = o.l * .97 / 2;
  piegato(F, mat(-1.75, top, -1.5, .06), 3.5, .5, 2.6, CORALLO, { riga: BIANCO }); piegato(F, mat(-1.7, top + .5, -1.45, -.05), 3.3, .5, 2.5, CREMA, {
    riga: AZZURRO }); piegato(F, mat(-1.78, top + 1, -1.5, .03), 3.1, .46, 2.3, AZZURRO, { riga: BIANCO }); pianta(F, mat(2.1, top, -1.7)); piegato(F, mat(
      1.6, top, 1.5, -.35), 2.1, .3, 1.7, GIALLO, { riga: null });
  nuovo(W, F, opa, g); nuovo(W, L, luc, g); g.position.set(o.x, 0, o.z); const fr = new T.Group(); fr.position.z = z; g.add(fr); W.cesto = cesto(fr, [CORALLO,
    BIANCO, AZZURRO, GIALLO, ROSA, BIANCO, BLU, MENTA, LILLA]);
  const giro = tela(256, 256, x => { const C = ['#f4664a', '#fffaf0', '#58b9ea', '#ffc62e', '#f79bb8', '#2b63cc', '#8ed3bd']; for (let i = 0; i < 26; i++) {
    x.strokeStyle = C[(i * 3) % 7]; x.globalAlpha = .82; x.lineWidth = 4 + (i * 5 % 4) * 2; x.beginPath(); x.arc(128, 128, 14 + i * 4.3, i * 1.7, i * 1.7 +
      4.4 + (i % 3)); x.stroke(); } });
  W.giro = new T.Mesh(new T.CircleGeometry(OBLO.r * .97, 40), new T.MeshStandardMaterial({ map: giro, transparent: true, opacity: 0, roughness: .6 }));
    W.giro.position.set(0, OBLO.y, .56); fr.add(W.giro); const sc = new Fab; for (let i = 0; i < 46; i++) { const a = Math.PI * (1.1 + .8 * i / 45), r =
      OBLO.r * (.9 - (i % 4) * .09); tonda(sc, mat(Math.cos(a) * r, Math.sin(a) * r, .42 + (i % 3) * .07), .1 + (i * 7 % 5) * .028, BIANCO, 7, { ao: .88 });
        } W.spuma = nuovo(W, sc, opa, fr); W.spuma.castShadow = false; W.spuma.position.y = OBLO.y;
  const v = new T.Mesh(new T.SphereGeometry(1, 36, 18, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2).scale(OBLO.r * 1.0, OBLO.r * 1.0, .95), vetro);
    v.position.set(0, OBLO.y, .14); v.renderOrder = 40; fr.add(v); }
 { const g = new T.Group(), o = ASCIUGATRICE; W.S.add(g); const F = new Fab, L = new Fab; macchina(F, L, null, { l: o.l, h: o.h, c: col('#a9d6ea'),
   anello: BIANCO }); // sopra, il cestello di filo con le palline
  const y = o.h * .955, F2 = F; for (const [h, r] of [[.1, 1.35], [.62, 1.5]]) F2.da(mat(-1.6, y + h, .8), new T.TorusGeometry(r, h > .5 ? .09 : .06, 6,
    34).rotateX(Math.PI / 2), SMALTO); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; F2.cil(mat(-1.6 + Math.cos(a) * 1.35, y + .08, .8 + Math.sin(
      a) * 1.35, -a, 0, -.27), .04, .04, .56, 5, SMALTO); }
  nuovo(W, F, opa, g); nuovo(W, L, luc, g); g.position.set(o.x, 0, o.z); g.rotation.y = -o.a; W.asciuga = g; const fr = new T.Group(); fr.position.z = o.l *
    .97 / 2; g.add(fr); W.cesto2 = cesto(fr, [GIALLO, CORALLO, CREMA, MENTA, ROSA, CREMA]); const v = new T.Mesh(new T.SphereGeometry(1, 30, 14, 0, TAU, 0,
      Math.PI / 2).rotateX(Math.PI / 2).scale(OBLO.r, OBLO.r, .8), vetro); v.position.set(0, OBLO.y, .14); v.renderOrder = 40; fr.add(v); }
 // --- l'asse
 { const g = W.asse = new T.Group(); g.rotation.order = 'YXZ'; W.S.add(g); g.rotation.y = -ASSE.a; const t = nuovo(W, pianoAsse(), new T.MeshStandardMaterial(
   { map: Arte.fodera(), roughness: .85, envMapIntensity: .5 }), g), F = new Fab; fusto(F); nuovo(W, F, opa, g); void t; W.gambe = GAMBE.map(u => { const f =
     new Fab; gamba(f, ASSE.su - .36); const q = nuovo(W, f, luc, g); q.position.set(u, -.36, 0); return q; }); }
 // --- gli asciugamani: tre strati ciascuno, prima impilati e poi schiacciati dall'asse a scivolo
 W.teli = TELI.map((o, k) => (k ? [[GIALLO, BIANCO], [CREMA, CORALLO], [MENTA, BIANCO]] : [[CORALLO, BIANCO], [CREMA, AZZURRO], [AZZURRO, BIANCO]]).map(([c,
   r], i) => strato(W, o, i, c, r)));
 // --- acqua e schiuma
 const acqua = new T.MeshPhysicalMaterial({ color: '#9fdcf0', transparent: true, opacity: .6, roughness: .06, clearcoat: 1, clearcoatRoughness: .04,
   envMapIntensity: 1.25, depthWrite: false }), velo = new T.MeshPhysicalMaterial({ color: '#e4f7ff', transparent: true, opacity: .46, roughness: .06,
     clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: 1.1, depthWrite: false });
 W.pozza = new Macchia(W.S, acqua, { onde: .1, spesso: .05, alza: .03, quota: terreno, giri: 9 }); W.film = new Macchia(W.S, velo, { onde: .15, spesso: .03,
   alza: .02, quota: terreno, giri: 7 });
 const spuma = new T.MeshPhysicalMaterial({ color: '#fbfeff', roughness: .5, clearcoat: .35, clearcoatRoughness: .4, envMapIntensity: .9 }); W.orli = [[.1,
   .17, .8], [.15, .06, .85]].map(([onde, spesso, foro]) => { const q = new Macchia(W.S, spuma, { onde, spesso, alza: .012, foro, quota: terreno, giri: 6 });
     q.m.renderOrder = 2; return q; });
 { const caso = generatore(91), L = [], giro = (o, b, r) => { const k = r * (1 + (o.i === 2 ? .1 : .15) * (Math.sin(b * 3 + o.i) + .6 * Math.sin(b * 5 + o.i *
   2))), c = Math.cos(o.a), s = Math.sin(o.a), U = Math.cos(b) * k * o.rx, V = Math.sin(b) * k * o.rz; return [o.x + U * c - V * s, o.z + U * s + V * c]; };
  for (const [o, gruppi, isole, a, b] of [[{ ...POZZA, i: 2 }, 44, 9, .1, .33], [{ ...SCHIUMA, i: 1 }, 46, 12, .06, .17]]) { const metti = (x, z, d, n,
    largo) => { for (let i = 0; i < n; i++) { const g = caso() * TAU, r = Math.sqrt(caso()) * largo, X = x + Math.cos(g) * r, Z = z + Math.sin(g) * r; if (
      suAsse(X, Z) && o.i === 2) continue; L.push({ x: X, z: Z, r: lerp(a, b, caso() ** 2), d, o, su: Math.max(0, 1 - r / largo) }); } };
   for (let i = 0; i < gruppi; i++) { const [x, z] = giro(o, i / gruppi * TAU + caso() * .1, .9 + caso() * .04); metti(x, z, .92, 3 + (caso() * 5 | 0),
     o.i === 2 ? .5 : .32); } for (let i = 0; i < isole; i++) { const [x, z] = giro(o, caso() * TAU, .2 + caso() * .5); metti(x, z, .5, 7 + (caso() * 6 | 0),
       o.i === 2 ? .55 : .36); } }
  const m = recinto(new T.InstancedMesh(palla(1, .86, 1, 7, 5), spuma, L.length), 19, .5, 33, 13); m.receiveShadow = true; m.castShadow = false;
    m.renderOrder = 4; W.S.add(m); W.schiuma = { m, L }; }
 { const m = recinto(new T.InstancedMesh(new T.SphereGeometry(1, 16, 10), materialeBolle({ velo: .1, pieno: .62 }), 30), 18.5, 4, 29, 19); m.renderOrder = 50;
   W.S.add(m); W.bolle = m; }
 // --- le palline di gomma con le punte
 { const F = new Fab; tonda(F, null, PALLINE.r * .88, [1, 1, 1], 12, { ao: .74 }); for (let i = 0; i < 20; i++) { const y = 1 - 2 * (i + .5) / 20, r =
   Math.sqrt(1 - y * y), a = i * 2.4; tonda(F, mat(Math.cos(a) * r * PALLINE.r * .88, y * PALLINE.r * .88, Math.sin(a) * r * PALLINE.r * .88), PALLINE.r *
     .22, [1, 1, 1], 4, { ao: .9 }); } const m = new T.InstancedMesh(F.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .42,
       envMapIntensity: .8 }), QUANTE), c = new T.Color(); for (let i = 0; i < QUANTE; i++) m.setColorAt(i, c.set(['#f4664a', '#58b9ea', '#ffc62e',
         '#8ed3bd'][i % 4])); m.castShadow = true; W.S.add(recinto(m, 63, 5, 21, 14)); W.palline = m; }
 { const g = new T.PlaneGeometry(1, 1), t = sfuma('tondo'); W.vapore = Array.from({ length: 27 }, (_, i) => { const q = new T.Mesh(g, new T.MeshBasicMaterial(
   { map: t, color: i > 18 ? '#8fa9bd' : '#ffffff', transparent: true, opacity: 0, depthWrite: false })); q.rotation.x = -.87; q.renderOrder = 45; W.S.add(q);
     return q; }); }
 // --- le cose leggere: il sapone e le due rocche (l'origine a metà altezza, così rotolano), la scia di schiuma del sapone, il filo che si srotola
 W.sparsi = SPARSI.map((o, i) => { const g = new T.Group(), F = new Fab, L = new Fab, c = i === 1 ? CORALLO : AZZURRO; W.S.add(g); if (o.tipo ===
   'sapone') sapone(L, mat(0, 0, 0)); else rocca(F, mat(0, -ROCCA.h / 2, 0), c); if (o.tipo === 'sapone') nuovo(W, L, luc, g); else nuovo(W, F, luc, g);
     g.rotation.order = 'YXZ'; const q = { g, o, k: 0 };
  if (o.tipo === 'rocca') { const n = FILO, p = new Float32Array(n * 6), ix = []; for (let j = 0; j < n - 1; j++) ix.push(j * 2, j * 2 + 2, j * 2 + 1, j * 2 +
    1, j * 2 + 2, j * 2 + 3); const B = new T.BufferGeometry(); B.setAttribute('position', new T.BufferAttribute(p, 3)); B.setAttribute('normal',
      new T.BufferAttribute(new Float32Array(n * 6).map((_, j) => j % 3 === 1 ? 1 : 0), 3)); B.setIndex(ix); B.setDrawRange(0, 0); const m = new T.Mesh(B,
        new T.MeshStandardMaterial({ color: new T.Color(...c), roughness: .8, side: T.DoubleSide })); m.frustumCulled = false; m.receiveShadow = true;
          W.S.add(m); q.filo = { m, L: [] }; } return q; });
 { const m = new T.InstancedMesh(palla(1, .8, 1, 8, 5), spuma, SCIA * 4); m.frustumCulled = false; m.receiveShadow = true; m.renderOrder = 4; W.S.add(m);
   W.scia = m; }
 { const caso = generatore(17), C = [[CORALLO, BIANCO], [AZZURRO, BIANCO], [GIALLO, BLU], [ROSA, BIANCO], [MENTA, CORALLO]]; W.calzini = Array.from({
   length: PANNI }, (_, i) => { const F = new Fab, [c, r] = C[i % 5]; calzino(F, null, 1.35, c, r, i % 2 ? 1 : -1, .07); const q = nuovo(W, F, opa);
     q.visible = false; q.rotation.order = 'YXZ'; const x = lerp(25, 42, (i + caso() * .7) / PANNI), z = 9.56 + (caso() - .5) * 3.6; return { q, x, z,
       a: caso() * TAU, da: caso() * 1.6, f: caso() * 6 }; }); }
 void SMALTO; void ACCIAIO; void scala; void su; void misto; void LILLA; nuova(W);
}
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3(), S = new T.Vector3();
function nuova(W) { for (const q of W.sparsi ?? []) { q.k = 0; if (q.filo) q.filo.L.length = 0; } W.giroFatto = 0; W.stesa = -1; for (
  const c of W.calzini) c.q.visible = false; }
function muovi(W, g, dt, t) {
 const via = g.apre, trema = tremito(via), v = 1.3 + 21 * (via == null ? 0 : smooth((via - .1) / 1.6)); W.giroFatto += v * dt;
 // la macchina: gira, trema, balla da un piede all'altro
 { const p = W.lavatrice, o = LAVATRICE, f = t * 46; const C = REGOLA()?.cammina, s = C ? C(g.balla) / PX : 0, v = C ? (C(g.balla == null ? null : g.balla +
   .03) - C(g.balla == null ? null : Math.max(0, g.balla - .03))) / 2.7 : 0; p.position.set(o.x + s + trema * .05 * Math.sin(f), trema * .03 * Math.abs(
     Math.sin(f * .7)) + Math.min(.16, Math.abs(v) * .07), o.z + trema * .035 * Math.cos(f * 1.3)); p.rotation.z = trema * .006 * Math.sin(f * .5) - clamp(v *
       .011, -.03, .03); W.cesto.rotation.z = -W.giroFatto; W.cesto.panni.visible = v < 14; W.giro.material.opacity = smooth((v - 6) / 8); W.giro.rotation.z =
         -W.giroFatto * 1.13; W.spuma.position.y = OBLO.y + (via == null ? 0 : .25 * smooth(via / 2)); W.cesto2.rotation.z = -t * 2.6; }
 // l'asse: trema, cede in fondo, poi davanti, rimbalza e si ferma sugli asciugamani
 { const a = cala(via, CADUTA.punta), b = cala(via, CADUTA.fondo), e = via != null && via < CADUTA.fondo ? trema : 0, f = t * 41; W.asse.position.set(ASSE.x +
   e * .035 * Math.sin(f), a, ASSE.z + e * .035 * Math.cos(f * 1.2)); W.asse.rotation.z = Math.atan2(b - a, ASSE.l) + e * .012 * Math.sin(f * .8);
  W.gambe.forEach((q, i) => { const u = i ? ASSE.l - 1.9 : 2.1, h = lerp(a, b, u / ASSE.l) - .36, l = ASSE.su - .36, k = Math.acos(clamp((h - .05) / (l -
    .05), 0, 1)); q.rotation.z = (i ? -1 : 1) * k - W.asse.rotation.z; });
  // gli asciugamani: `k` = quanto sono distesi
  W.teli.forEach((L, i) => { const k = via == null ? 0 : smooth((via - (i ? CADUTA.fondo : CADUTA.punta) - CADUTA.dura * .55) / .24); for (
    const s of L) distendi(s, k); }); }
 // l'acqua si allarga mentre l'asse cade
 { const k = via == null ? 0 : smooth((via - .6) / 3.2), k2 = via == null ? 0 : smooth((via - 1.4) / 4); if (W.stesa !== k + k2) { W.stesa = k + k2; const a =
   { ...POZZA, i: 2 }, b = { ...SCHIUMA, i: 1 }; W.pozza.stendi(a, POZZA.rx * k, POZZA.rz * k); W.film.stendi(b, SCHIUMA.rx * k2, SCHIUMA.rz * k2); W.orli[
     0].stendi(a, POZZA.rx * k * 1.03, POZZA.rz * k * 1.03); W.orli[1].stendi(b, SCHIUMA.rx * k2 * 1.02, SCHIUMA.rz * k2 * 1.02);
   const { m, L } = W.schiuma; L.forEach((e, i) => { const q = e.o.i === 2 ? k : k2, r = e.r * smooth((q - e.d * .55) / .4), X = lerp(e.o.x, e.x, q), Z =
     lerp(e.o.z, e.z, q); M.compose(V.set(X, terreno(X, Z) + .05 + r * .35 + e.su * (e.o.i === 2 ? .16 : .05) * q, Z), Q.identity(), S.setScalar(Math.max(r,
       1e-4))); m.setMatrixAt(i, M); }); m.instanceMatrix.needsUpdate = true; } }
 // le bolle: poche sempre, dalla bacinella; molte quando c'è la schiuma
 for (let i = 0; i < 30; i++) { const da = i < 8, on = da || via != null, d = 6 + (i * 7 % 5), f = ((t + i * 1.73) / d) % 1, o = da ? { x: 16.3, z: 20.6,
   r: 1.6 } : i % 3 ? { x: POZZA.x, z: POZZA.z, r: 3.4 } : { x: SCHIUMA.x + .4, z: SCHIUMA.z, r: 2.6 }, a = i * 2.4, r = (.13 + (i * 5 % 7) * .045) * smooth(
     f * 9) * (f > .97 ? 0 : 1) * (on ? da ? 1 : smooth((via - 1.5) / 2) : 0); M.compose(V.set(o.x + Math.cos(a) * o.r * .7 + Math.sin(t * .8 + i) * .5 + f *
       1.4, .6 + f * (5.5 + i % 4), o.z + Math.sin(a) * o.r * .7 + Math.cos(t * .7 + i * 2) * .4 - f * .8), Q.identity(), S.setScalar(Math.max(r, 1e-4)));
         W.bolle.setMatrixAt(i, M); } W.bolle.instanceMatrix.needsUpdate = true;
 for (let i = 0; i < QUANTE; i++) { const [x, y, z, a] = pallina(i, g.t ?? 0); M.compose(V.set(x, y, z), Q.setFromEuler(E.set(a, a * .7, i)), S.setScalar(1));
   W.palline.setMatrixAt(i, M); } W.palline.instanceMatrix.needsUpdate = true;
 // il ferro: due fili di vapore sempre; quando sbuffa, una nuvola che esce dalla punta e attraversa la strada
 { const o = SBUFFO, c = Math.cos(o.a), s = Math.sin(o.a), ora = g.t ?? 0, soffio = REGOLA()?.soffio ?? (() => 0); W.vapore.forEach((q, i) => { if (i < 3) {
   const f = (t * .42 + i / 3) % 1; q.position.set(o.x - c * 1.6 + (i - 1) * .5, .5 + f * 2.4, o.z - s * 1.6); q.scale.setScalar(.5 + f * 1.5);
     q.material.opacity = .3 * smooth(f * 6) * (1 - f) ** 1.3; return; }
   const sotto = i > 18, n = sotto ? 8 : 16, vita = .62, f = ((ora / vita + (i - (sotto ? 19 : 3)) / n) % 1 + 1) % 1, k = soffio(ora - f * vita), d = .1 + f *
     o.lungo, v = (((i * 7) % n) / n * 2 - 1) * (o.bocca + d * o.apre) * .8; q.position.set(o.x + c * d - s * v + (sotto ? .25 : 0), (sotto ? .06 : .4) + f *
       .5, o.z + s * d + c * v + (sotto ? .3 : 0)); q.scale.setScalar((sotto ? 1.1 : .85) + f * 2.3); q.renderOrder = sotto ? 44 : 45; q.material.opacity = (
         sotto ? .34 : 1) * k * smooth(f * 9) * (1 - f) ** .6; }); }
 // le cose leggere: dov'è ognuna lo dice la gara
 W.sparsi.forEach((q, i) => { const s = g.sparsi?.[i] ?? { ...q.o, giro: 0, via: false }, y = terreno(s.x, s.z), G = q.g; if (q.o.tipo === 'sapone') {
   G.position.set(s.x, y, s.z); G.rotation.set(0, -s.a, 0); return; }
  q.k = s.via ? Math.min(1, q.k + dt / .16) : 0; const k = smooth(q.k); G.position.set(s.x, y + lerp(ROCCA.h / 2, ROCCA.r, k), s.z); if (
    !s.via) G.quaternion.setFromEuler(E.set(0, -s.a, 0)); else G.quaternion.setFromAxisAngle(V.set(Math.sin(s.a), 0, -Math.cos(s.a)), k *
      Math.PI / 2).multiply(Q.setFromAxisAngle(S.set(0, 1, 0), s.giro));
  const L = q.filo.L, z = L[L.length - 1]; if (!z) L.push([q.o.x, q.o.z]); else if (s.via && Math.hypot(z[0] - s.x, z[1] - s.z) > .3) { L.push([s.x, s.z]);
    if (L.length > FILO) L.shift(); const p = q.filo.m.geometry.attributes.position, A = p.array; L.forEach(([x, z], j) => { const a = L[Math.max(0, j - 1)],
      b = L[Math.min(L.length - 1, j + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = -(b[1] - a[1]) / d * .045, v = (b[0] - a[0]) / d * .045, h =
        terreno(x, z) + .035; A.set([x + u, h, z + v, x - u, h, z - v], j * 6); }); p.needsUpdate = true; } q.filo.m.geometry.setDrawRange(0, Math.max(0,
          L.length - 1) * 6); });
 { const m = W.scia, L = g.scia ?? []; m.count = Math.min(SCIA, L.length) * 4; m.visible = m.count > 0; for (let i = 0; i < Math.min(SCIA, L.length); i++) {
   const p = L[i]; for (let j = 0; j < 4; j++) { const a = i * 2.4 + j * 1.9, r = p ? (.1 + (i * 7 + j * 5) % 6 * .035) * smooth((5.5 - p.eta) / 2.5) *
     smooth(p.eta / .15) : 0, d = .1 + (i * 3 + j * 7) % 5 * .08; M.compose(p ? V.set(p.x + Math.cos(a) * d, terreno(p.x, p.z) + r * .3, p.z + Math.sin(a) *
       d) : V.set(0, -9, 0), Q.identity(), S.setScalar(Math.max(r, 1e-4))); m.setMatrixAt(i * 4 + j, M); } } if (m.visible) m.instanceMatrix.needsUpdate =
         true; }
 // all'ultimo giro i calzini scendono dondolando dallo stendino e restano per terra
 for (const c of W.calzini) { const s = g.ribalta == null ? -1 : g.ribalta - c.da, q = c.q; q.visible = s >= 0; if (s < 0) continue; const T0 = 2.4, k =
   clamp(s / T0, 0, 1), o = Math.sin(k * 9 + c.f) * (1 - k); q.position.set(c.x + o * 1.1, lerp(13, .05, k) + terreno(c.x, c.z), c.z + o * .5);
     q.rotation.set(o * .7, c.a + k * 1.6, o * .9); }
}
void fuori; void BLU;
return { CADUTA, PANNI, SCIA, FILO, prepara, nuova, muovi };
})();

B.mondo = (() => {
const { Fab, col, mat, semina, caso } = A.fab;
const { TAU, tubo, mattone, palla, solido } = A.forme;
const { cordoli } = A.cordoli;
const { lerp, smooth, clamp } = A.base;
const { spezza, zonaDi, saltabili } = A.celle;
const { telo } = A.morbido;
const { metri: u, TAPPETO, ASCIUGATRICE, LAVATOIO, RULLO, VIMINI, BACINELLA, SACCO, FLACONE, AMMORBIDENTE, SPRUZZINO, CAPSULE, ROSA, SCATOLA, MOLLETTE, FERRO,
  BROCCA, MUCCHIO, CIABATTA, COMPAGNA, GRUCCIA, PILE, MAGLIETTA, CALZINI, STENDINO, SPAZZOLA, CESTA, terreno } = B.pista;
const Arte = B.arte;
const { posaCordoli } = B.cordoli;
const { prepara } = B.mosse;
const { scala, su, tonda, misto, SMALTO, BIANCO, CREMA, CORALLO, GIALLO, AZZURRO, BLU, ROSA: TINTAROSA, LILLA, MENTA, PETROLIO, VERDE, LEGNO, NOCE, ACCIAIO,
  NOTTE, GOMMA, FORME, vimini, traforata, bacinella, sacco, cestino, latta, ferro, ciabatta, cumulo, portasapone, gruccia, flacone, bottiglia, spruzzino,
    capsule, piegato, calzino, lavatoio, rullo, stendino, pianta } = B.pezzi;
// Tutto ciò che sta fermo in lavanderia: il pavimento a ottagoni, il tappeto di cotone, le cose grandi una per curva, la parete con le finestre, il lavello e lo
// stendino pieno. Tutto è in scala: `u(...)` riceve metri veri.
// I due fondi: la tela si ripete ogni `passo` unità, poi la strada e il sole schiariscono lo stesso colore, e sopra vanno il traguardo, i bordi e le ombre.
function piano(W, m, { trama, passo }) {
 const K = Arte.VELO, L = Arte.LUCE, r = k => new T.Vector4(k.x0, k.z0, 1 / (k.x1 - k.x0), 1 / (k.z1 - k.z0)), V = W.velo ??= { velo: { value: Arte.velo() },
   luce: { value: Arte.luce() }, vk: { value: r(K) }, lk: { value: r(L) } }, un = { ...V, trama: { value: trama }, tk: { value: 1 / passo } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP,vN;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;vN=normal;');
  s.fragmentShader = 'varying vec3 vP,vN;uniform sampler2D velo,luce,trama;uniform vec4 vk,lk;uniform float tk;\n' + s.fragmentShader.replace(
    '#include <color_fragment>', `#include <color_fragment>
  {vec3 a=abs(normalize(vN));vec2 q=a.y>.45?vP.xz:(a.x>a.z?vP.zy:vP.xy);diffuseColor.rgb*=texture2D(trama,q*vec2(tk,-tk)).rgb;
  if(a.y>.3){q=(vP.xz-lk.xy)*lk.zw;vec4 l=texture2D(luce,vec2(q.x,1.-q.y));diffuseColor.rgb*=(1.+l.r*.36)*(.87+l.g*.38)*mix(vec3(1.),vec3(1.05,1.,.9),l.g);
  q=(vP.xz-vk.xy)*vk.zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}}}`); }; return m; }
function costruisci(W) {
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, metti: W.metti }; W.mat.lucido.roughness = .24; semina(83);
 pavimento(c); tappeto(c); strada(c); grandi(c); piccoli(c); lontano(c); panni(c); prepara(W);
 const sponde = posaCordoli().pezzi, forme = {}; for (const o of sponde) { const f = FORME[o.tipo]; o.tipo += zonaDi(o); forme[o.tipo] ??= f; }
 cordoli(W, sponde, forme, new T.MeshStandardMaterial({ vertexColors: true, roughness: .42, envMapIntensity: .8 }), '#fff2c8'); saltabili(sponde); spezza(W);
}
function pavimento({ W, metti }) { metti(new T.PlaneGeometry(200, 150).rotateX(-Math.PI / 2).translate(37, 0, 44), piano(W, new T.MeshStandardMaterial({
  roughness: .34, envMapIntensity: .62 }), { trama: Arte.pavimento(), passo: Arte.PIASTRELLA * 4 }), { ombra: false }).receiveShadow = true; }
function tappeto({ W, FO, metti }) {
 const K = TAPPETO, l = K.x1 - K.x0, w = K.z1 - K.z0; metti(mattone(l, w, K.h, K.r, .03, 2).translate((K.x0 + K.x1) / 2, 0, (K.z0 + K.z1) / 2), piano(W,
   new T.MeshStandardMaterial({ color: '#3f9a93', roughness: .92, envMapIntensity: .35 }), { trama: Arte.cotone(), passo: 3.2 }), {
     ombra: false }).receiveShadow = true;
 for (const [x, s] of [[K.x0, -1], [K.x1, 1]]) for (let z = K.z0 + .3; z < K.z1 - .2; z += .27) { const a = (caso() - .5) * .5; FO.box(mat(x + s * K.frangia *
   .48, .015, z, a * s), K.frangia, .05, .12, CREMA, { ao: .85 }); }
}
function strada({ FO, FL }) { const y = terreno(RULLO.x, 46); lavatoio(FO, FL, mat(LAVATOIO.x, 0, LAVATOIO.z)); rullo(FO, FL, mat(RULLO.x, y, (RULLO.z0 +
  RULLO.z1) / 2)); }
const sul = (o, a = o.a || 0) => mat(o.x, terreno(o.x, o.z), o.z, a);
// L'etichetta: un rettangolo appoggiato al flacone, curvo se il flacone è tondo. `k` = quale figura.
function etichetta(L, { m, l, h, curva = 0 }, k) { const g = telo((s, t) => { const a = (s - .5) * l / (curva || 1); return curva ? [Math.sin(a) * curva, t *
  h, (Math.cos(a) - 1) * curva * .74 + .03] : [(s - .5) * l, t * h, .02]; }, curva ? 10 : 1, 1).toNonIndexed(), uv = [], p = g.attributes.position; for (
    let i = 0; i < p.count; i++) { const X = curva ? Math.asin(clamp(p.getX(i) / curva, -1, 1)) * curva : p.getX(i); uv.push((k + .5 + X / l) / 3, p.getY(
      i) / h); } g.applyMatrix4(m); L.push([g, uv]); }
function grandi({ W, FO, FL, metti }) {
 const L = []; vimini(FO, sul(VIMINI), 2.35, 1.75, 2.7, [CORALLO, BIANCO, AZZURRO, GIALLO, CREMA, LILLA, MENTA]); { const m = sul(VIMINI); FO.da(su(m, .55,
   2.35, 1.95, .1, .16), telo((s, t) => { const X = (s - .5) * 1.5 + .12 * Math.sin(t * 4), e = t * 2.1; return [X, .52 - e + .1 * Math.sin(s * 7), .12 + .1 *
     Math.sin(s * 5 + t * 3)]; }, 10, 8), scala(CORALLO, 1), { ao: .8 }); }
 bacinella(FL, sul(BACINELLA), BACINELLA.r, BLU); { const m = sul(BACINELLA); calzino(FO, su(m, 1.9, 1.5, .5, 1.25, 0, .3), 2.5, CORALLO, BIANCO, 1, .14);
   for (let i = 0; i < 64; i++) { const a = i * 2.4, r = BACINELLA.r * (i % 3 ? .82 - (i % 5) * .05 : .3 + (i % 7) * .06); tonda(FL, su(m, Math.cos(a) * r,
     1.2, Math.sin(a) * r), .1 + (i * 7 % 6) * .045, BIANCO, 8, { ao: .88 }); } }
 sacco(FO, sul(SACCO), 4.7, 6.6, [CREMA, CORALLO, BLU, BIANCO, GIALLO, TINTAROSA]); traforata(FO, sul(CESTA), 5, 3.9, 2.9, col('#f27f92'));
 etichetta(L, flacone(FL, sul(FLACONE), BLU, GIALLO), 0); etichetta(L, bottiglia(FL, sul(AMMORBIDENTE), TINTAROSA, BIANCO), 1); etichetta(L, bottiglia(FL,
   sul(ROSA), LILLA, BIANCO), 1); etichetta(L, spruzzino(FL, sul(SPRUZZINO), GIALLO, BIANCO), 2); capsule(FL, null, sul(CAPSULE));
 { let n = 0; for (const [g] of L) n += g.attributes.position.count; const p = new Float32Array(n * 3), q = new Float32Array(n * 3), uv = []; let o = 0; for (
   const [g, v] of L) { p.set(g.attributes.position.array, o); q.set(g.attributes.normal.array, o); o += g.attributes.position.array.length; uv.push(...v);
     } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(q, 3));
       g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); metti(g, new T.MeshStandardMaterial({ map: Arte.etichette(), roughness: .35,
         envMapIntensity: .8, side: T.DoubleSide }), { ombra: false }); }
 latta(FL, sul(SCATOLA), SCATOLA.r); cestino(FO, sul(MOLLETTE), MOLLETTE.r, FO); ferro(FO, FL, sul(FERRO, -FERRO.a)); cumulo(FO, sul(MUCCHIO)); portasapone(
   FL, mat(39.2, 0, 29.6, .3)); void W;
}
function piccoli({ W, FO, FL, metti }) {
 ciabatta(FL, sul(CIABATTA, -CIABATTA.a), CORALLO, 1); ciabatta(FL, sul(COMPAGNA, -COMPAGNA.a), CORALLO, -1); 
 gruccia(FO, sul(GRUCCIA)); { const m = sul(PILE), C = [[MENTA, BIANCO], [CREMA, CORALLO], [CORALLO, BIANCO], [AZZURRO, BIANCO]]; C.forEach(([c, r], i) =>
   piegato(FO, su(m, .05 * (i % 2), i * .5, .04 * (i % 3 - 1), .05 * (i % 3 - 1)), 3.8 - i * .06, .52, 2.5, c, { riga: r })); }
 // la maglietta a righe, stesa sul tappeto
 { const m = sul(MAGLIETTA), S = [[-.85, -2.1], [-1.7, -1.95], [-3.05, -.65], [-2.2, .3], [-1.62, -.2], [-1.68, 2.35], [1.68, 2.35], [1.62, -.2], [2.2, .3], [
   3.05, -.65], [1.7, -1.95], [.85, -2.1], [.45, -1.72], [-.45, -1.72]], sh = new T.Shape(S.map(([a, b]) => new T.Vector2(a, -b))), g = solido(sh, .1, .035,
     2), t = Arte.righe('#fffaf0', '#2b63cc', 1), k = g.attributes.uv ?? null, p = g.attributes.position, uv = []; void k; for (let i = 0; i < p.count;
       i++) uv.push(p.getX(i) / 4, p.getZ(i) / .62); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.applyMatrix4(m); metti(g,
         new T.MeshStandardMaterial({ map: t, roughness: .88, envMapIntensity: .4 })).receiveShadow = true;
  FO.da(su(m, 0, .1, -1.78), telo((s, t2) => { const a = Math.PI * (s * 1.0), r = lerp(.5, .82, t2); return [Math.cos(a) * r * 1.02, .02 + .02 * Math.sin(t2 *
    3.1), Math.sin(a) * r * .55 - .3 * (1 - Math.sin(a)) * t2]; }, 14, 1), scala(CORALLO, .95)); FO.da(su(m, .82, .1, -.35), solido(cuore(.42), .03, .01, 1),
      CORALLO); }
 { const o = CALZINI; [[0, 0, .3, LILLA, BIANCO, 1], [1.5, .25, .16, LILLA, BIANCO, 1], [-6.9 + 0, 0, 0, null]].forEach(([x, z, a, c, r, k]) => { if (
   c) calzino(FO, mat(o.x + x, terreno(o.x, o.z) + .01, o.z - 1.1 + z, a), 2.7, c, r, k); }); }
 { const m = mat(CALZINI.x + 15.6, 0, 13.6, .5); calzino(FO, m, 2.6, CORALLO, BIANCO, 1); calzino(FO, su(m, 1.7, 0, .5, .35), 2.6, CORALLO, BIANCO, -1); }
 { // la spazzola da bucato e il cubo di sapone, accanto all'asse per lavare
  const m = sul(SPAZZOLA); for (let i = 0; i < 11; i++) for (let j = 0; j < 5; j++) FO.cil(su(m, -.95 + i * .19, 0, -.3 + j * .15, 0, .05 * Math.sin(i * 3 +
    j), .05 * Math.cos(i + j * 2)), .055, .07, .34, 5, i % 2 ? BLU : AZZURRO, { ao: .7 }); FO.da(su(m, 0, .32, 0), mattone(2.35, .95, .3, .42, .09, 3), LEGNO,
      { ao: .8, su: 1.1 });  }
 // il ferro senza filo ha la sua brocchetta d'acqua, e un metro da sarta esce dalla scatola di latta
 { const m = mat(BROCCA.x, 0, BROCCA.z, .4); FL.tornio(m, [[.02, 0], [.6, 0], [.66, .1], [.6, 1.1], [.7, 1.75], [.62, 1.75], [.5, 1.05], [.02, .15]], 26,
   AZZURRO, { ao: .72, su: 1.12 }); FL.da(m, tubo([[-.6, 1.5, 0], [-1.1, 1.35, 0], [-1.12, .75, 0], [-.62, .45, 0]], .09, 12, 7), AZZURRO); }
 { const Q = [[SCATOLA.x - 1.0, .85, SCATOLA.z + .4], [SCATOLA.x - 1.6, .55, SCATOLA.z + .9], [SCATOLA.x - 2.1, .06, SCATOLA.z + 1.0], [SCATOLA.x - 3.2, .05,
   SCATOLA.z + .5], [SCATOLA.x - 4.4, .05, SCATOLA.z + 1.2], [SCATOLA.x - 5.6, .05, SCATOLA.z + .75]], n = 60, c = k => { const f = k * (Q.length - 1), i =
     Math.min(Q.length - 2, Math.floor(f)), h = smooth(f - i) * .5 + (f - i) * .5; return Q[i].map((v, e) => lerp(v, Q[i + 1][e], h)); }; for (let i = 0; i <
       n; i++) { const A = c(i / n), B = c((i + 1) / n), dx = B[0] - A[0], dz = B[2] - A[2], l = Math.hypot(dx, dz) || 1, X = -dz / l * .16, Z = dx / l * .16;
         FO.quad([A[0] - X, A[1], A[2] - Z], [A[0] + X, A[1], A[2] + Z], [B[0] + X, B[1], B[2] + Z], [B[0] - X, B[1], B[2] - Z], i % 5 === 0 ?
           GOMMA : GIALLO); } }
 void W; void ASCIUGATRICE; void u;
}
const cuore = r => new T.Shape(Array.from({ length: 28 }, (_, i) => { const a = i / 28 * TAU; return new T.Vector2(r * .062 * 16 * Math.sin(a) ** 3, r *
  .062 * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))); }));
// Lo stendino lungo la parete, con il bucato ad asciugare.
function panni({ FO }) {
 const o = STENDINO, m = mat(o.x, 0, o.z); stendino(FO, m, o.l, o.w, o.h); const L = [[-8.7, 3.0, 9.9, CORALLO, 0, BIANCO], [-5.2, 2.2, 6.2, BIANCO, 2,
   AZZURRO], [-3.0, 3.1, 10.2, AZZURRO, 0, BIANCO], [3.7, 2.2, 9.6, CREMA, 0, CORALLO], [6.2, 2.5, 6.4, MENTA, 2, BIANCO], [8.6, 2.3, 10, LILLA, 0, BIANCO]];
 for (const [x, w, l, c, fila, r] of L) { const z = lerp(o.w / 2, -o.w / 2, fila / 3 + .12), F = (s, t, d) => { const y = o.h + .06 - t * l, X = x + (s -
   .5) * w * (1 - .05 * t) + .05 * Math.sin(t * 6 + x), g = .13 * Math.sin(s * 9 + x) * smooth(t * 2) + .06 * Math.sin(s * 17 + t * 5); return [X, y, z + .1 +
     d + g]; }; FO.da(m, telo((s, t) => F(s, t, 0), 14, 30), (X, y) => { const t = (o.h - y) / l; return r && (t > .72 && t < .77 || t > .8 && t < .83) ?
       r : scala(c, .94 + .06 * Math.sin(X * 6)); }, { ao: .92, su: 1.03 }); FO.da(m, telo((s, t) => F(1 - s, t * .5, -.22), 10, 5), scala(c, .8)); for (
         const e of [-.34, .34]) FO.box(su(m, x + e * w, o.h - .32, z + .14), .15, .62, .16, LEGNO, { ao: .85 }); }
 for (const [x, L2, c, fila, d] of [[.9, MAGLIA, GIALLO, .3, BLU], [-6.9, MAGLIA, AZZURRO, 1.6, BIANCO], [6.2, CALZONI, BLU, .4, BIANCO]]) { const z = lerp(
   o.w / 2, -o.w / 2, fila / 3 + .12), g = new T.ExtrudeGeometry(new T.Shape(L2.map(([a, b]) => new T.Vector2(a, b))), { depth: .06, bevelEnabled: false });
     FO.da(su(m, x, o.h, z + .35, .06 * Math.sin(x)), g, (X, Y) => L2 === MAGLIA && Y < -3.1 && Math.abs(X) < 1 && Y > -4 ? c : scala(c, .97), { ao: .92 });
       for (const e of [-.9, .9]) FO.box(su(m, x + e, o.h - .34, z + .42), .15, .66, .16, LEGNO, { ao: .85 }); FO.box(su(m, x, o.h - .22, z + .43), 2.7, .2,
         .03, d, { ao: 1 }); }
}
// Una sagoma appesa per il fondo: magliette (le maniche in giù) e pantaloncini.
const MAGLIA = [[-1.5, 0], [1.5, 0], [1.45, -2.5], [2.05, -2.15], [2.75, -3.05], [1.55, -4.05], [.75, -4.2], [.35, -3.85], [-.35, -3.85], [-.75, -4.2], [
  -1.55, -4.05], [-2.75, -3.05], [-2.05, -2.15], [-1.45, -2.5]], CALZONI = [[-1.35, 0], [1.35, 0], [1.75, -3.6], [.25, -3.75], [0, -1.7], [-.25, -3.75], [
    -1.75, -3.6]];
// Lontano dalla strada: la parete con le piastrelle e le due finestre, il lavello, lo scaffale con le ceste, la parete di destra.
function lontano({ W, metti }) {
 const FO = new Fab, FL = new Fab, Z = -5.2, t = Arte.maiolica(); t.repeat.set(24, 2.2); metti(new T.PlaneGeometry(200, 18).translate(37, 9, Z),
   new T.MeshStandardMaterial({ map: t, roughness: .3, envMapIntensity: .7 }), { ombra: false }).receiveShadow = true; metti(new T.PlaneGeometry(200,
     44).translate(37, 40, Z), new T.MeshStandardMaterial({ color: '#f1e6cf', roughness: .95 }), { ombra: false }).receiveShadow = true;
 FO.box(mat(37, 0, Z + .25), 200, 1.3, .5, BIANCO, { ao: .8 }); FO.box(mat(37, 17.8, Z + .35), 200, .5, .7, LEGNO, { ao: .8 });
 for (const X of [8, 61]) { const l = 17.5, y0 = 19.5, h = 27; metti(new T.PlaneGeometry(l, h).translate(X, y0 + h / 2, Z + .06), new T.MeshBasicMaterial({
   color: '#eefaff' }), { ombra: false, riceve: false }); for (let i = 0; i <= 2; i++) FO.box(mat(X + (i - 1) * l / 2, y0, Z + .45), i === 1 ? .8 : 1, h, .8,
     BIANCO, { ao: .95 }); for (const y of [0, h * .52, h]) FO.box(mat(X, y0 + y - .4, Z + .45), l + 1, .8, .8, BIANCO, { ao: .95 }); FO.box(mat(X, y0 - .9,
       Z + 1.2), l + 2.4, .6, 2.6, BIANCO); }
 { const X = 13, l = 15, w = 6.6, h = 10.4, z = Z + w / 2 + .1; FO.box(mat(X, 0, z - .3), l - .6, .8, w - .6, GOMMA); FO.da(mat(X, .8, z), mattone(l, w, h -
   1.4, .15, .06), col('#7fc4b4'), { ao: .72 }); for (let i = 0; i < 4; i++) { FO.da(mat(X + (i - 1.5) * l / 4, 1.25, z + w / 2), mattone(l / 4 - .28, .3, h -
     2.4, .1, .05), col('#93d2c3'), { ao: .8 }); FL.da(mat(X + (i - 1.5) * l / 4 + (i % 2 ? -1 : 1) * 1.25, 6.4, z + w / 2 + .3), palla(.22, .22, .22, 12, 8),
       ACCIAIO); } FO.da(mat(X, h - .6, z), mattone(l + .5, w + .5, .6, .15, .08), LEGNO, { ao: .8 }); FL.da(mat(X - 1.2, h - .1, z + .2), mattone(7.6, 5,
         .75, .7, .12), SMALTO); FO.da(mat(X - 1.2, h + .56, z + .3), mattone(6.6, 3.9, .1, .5, .02), scala(ACCIAIO, .7)); FL.da(mat(X - 1.2, h, z - 2), tubo(
           [[0, 0, 0], [0, 2.8, 0], [0, 3.6, .7], [0, 3.4, 1.7], [0, 2.8, 1.9]], .2, 18, 9), ACCIAIO); pianta(FO, mat(X + 5.6, h, z - .6)); piegato(FO, mat(
            X + 5.2, h, z + 1.6, .2), 2.6, .5, 1.9, CORALLO, { riga: BIANCO }); }
 { const X = 64, l = 17, w = 4.6, z = Z + w / 2 + .2; for (const x of [-l / 2, 0, l / 2]) FO.box(mat(X + x, 0, z), .45, 17, w, LEGNO, { ao: .75 }); for (
   const y of [1, 6.4, 11.8, 16.7]) FO.box(mat(X, y, z), l, .4, w, LEGNO, { ao: .8 }); const C = [CORALLO, CREMA, AZZURRO, GIALLO, MENTA, LILLA]; for (const [
     i, y] of [[0, 1.4], [1, 6.8], [2, 12.2]]) for (const s of [-1, 1]) { const x = X + s * l / 4; if ((i + (s > 0)) % 2) for (let k = 0; k < 4; k++) piegato(
       FO, mat(x + (k % 2) * .1, y + k * .75, z), 6, .75, 3.6, C[(k + i * 2 + (s > 0)) % 6], { riga: k % 2 ? BIANCO : null }); else { FO.da(mat(x, y, z),
         mattone(6.6, 3.9, 3.2, .5, .1), misto(col('#e3bd82'), BIANCO, .2), { ao: .74 }); for (let k = 0; k < 6; k++) for (let e = 0; e < 13; e++) FO.box(mat(
           x - 3 + e * .5, y + .3 + k * .5, z + 1.95), .42, .36, .08, scala(col('#d9a662'), (k + e) % 2 ? 1.05 : .86)); } } }
 { const X = 84, t2 = Arte.maiolica(); t2.repeat.set(10, 2.2); metti(new T.PlaneGeometry(90, 18).rotateY(-Math.PI / 2).translate(X, 9, 39),
   new T.MeshStandardMaterial({ map: t2, roughness: .3, envMapIntensity: .6 }), { ombra: false }).receiveShadow = true; metti(new T.PlaneGeometry(90,
     44).rotateY(-Math.PI / 2).translate(X, 40, 39), new T.MeshStandardMaterial({ color: '#efe2c8', roughness: .95 }), { ombra: false }); FO.box(mat(X - .3,
       0, 39), .5, 1.3, 90, BIANCO); }
 { const FO = new Fab, FL = new Fab, m = mat(-6.5, 0, 24, .1); FO.da(m, mattone(5.6, 11, 7.6, .4, .12), misto(LEGNO, BIANCO, .55), { ao: .74 }); for (let i =
   0; i < 3; i++) { FO.da(su(m, 2.8, 1 + i * 2.15, 0), mattone(.3, 9.6, 1.9, .1, .05), col('#93d2c3')); FL.da(su(m, 3.1, 1.9 + i * 2.15, 0), palla(.24, .24,
     .24, 12, 8), ACCIAIO); } piegato(FO, su(m, 0, 7.6, -2.6), 4, .7, 3.4, AZZURRO, { riga: BIANCO }); piegato(FO, su(m, 0, 8.3, -2.6), 3.8, .7, 3.2, CREMA, {
       riga: CORALLO }); for (const [f, q] of [[FO, W.mat.opaco], [FL, W.mat.lucido]]) { const o = new T.Mesh(f.geo(), q); o.receiveShadow = true;
         o.castShadow = false; W.S.add(o); } }
 const g = new T.Mesh(FO.geo(), W.mat.opaco), g2 = new T.Mesh(FL.geo(), W.mat.lucido); for (const q of [g, g2]) { q.receiveShadow = true; q.castShadow = true;
   W.S.add(q); }
}
void tonda; void PETROLIO; void VERDE; void NOTTE;
return { costruisci };
})();

B.scena = (() => {
const { costruisci } = B.mondo;
const { muovi, nuova } = B.mosse;
// Come si vede Laundry Slide: mattina di bucato, sole chiaro dalle finestre, bianco caldo, verde acqua e colori pieni.
const scena = {
 sfondo: '#d7e4dc', strada: '#efe4cf', nebbia: { colore: '#dfe6da', gara: [80, 220], pano: [180, 520] }, cielo: ['#f3f9ff', '#b99c78'],
 riflessi: { fondo: '#d9d6c6', luci: [[-7, 8, -6, 3, .4, 3, '#fff6e2', 15], [6, 9, 3, 2.4, .3, 2.4, '#ffffff', 7], [0, 3, -12, 14, 5, .4, '#dcefff', 2.8], [
   12, 2, 0, .4, 5, 12, '#ffe6c8', 1.4], [0, -4, 0, 20, .4, 20, '#cdbb9c', .9]] },
 immagine: { soglia: [1.25, 2.7], bagliore: [.1, .16], esposizione: .78, vignetta: .3, colore: 1.14 }, ombre: { lato: 19, su: 16, giu: 16, lontano: 150,
   pano: 2.25 }, freccia: '#ff3d7f',
 luci: [{ cielo: .82, sole: 2.9, colore: '#fff4de', da: [-19, 34, 15], ambiente: .42 }, { cielo: .82, sole: 2.92, colore: '#fff2da', da: [-19, 33, 15],
   ambiente: .42 }, { cielo: .8, sole: 2.96, colore: '#ffeccf', da: [-20, 32, 15], ambiente: .4 }, { cielo: .78, sole: 3, colore: '#ffe6c0', da: [-21, 31,
     15], ambiente: .4 }],
 pano: { largo: { centro: [37.5, 26], raggio: 60, quota: 50, angolo: -.04, oscilla: .1, guarda: [37.5, 0, 25], campo: 42 } },
 costruisci, tracce: { opaco: .24, colore: c => c.deriva > .12 && c.speed > 90 ? '#4a4044' : null },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .62; lucido.roughness = .3;
   app.W.contorno.uniforms.s.value = app.W.contornoForte.uniforms.s.value = .00175; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t) { muovi(W, g, dt, t); },
};
return { scena };
})();

B.stato = (() => {
const { PX, lerp } = A.base;
const { terreno, suAsse, suTelo, suManico } = B.pista;
const { CADUTA } = B.mosse;
// Quello che succede solo in lavanderia: la centrifuga che parte, l'asse che cade, l'acqua che si allarga, i calzini all'ultimo giro. Il resto è in
// `motore/stato.js`. Solo lettura: non tocca mai la gara.
const stato = {
 nuova(g) { Object.assign(g, { apre: null, balla: null, ribalta: null, t: 0, sparsi: null, scia: null }); },
 // `apre` = secondi da quando è partita la centrifuga; `t` = l'ora dell'auto di chi gioca, per quello che si muove e si può toccare.
 quadro(g, race) { const R = race.regole3d; g.t = race.mia ?? race.time; g.apre = !R ? 99 : R.mossa == null ? null : race.time - R.mossa; g.ribalta =
   R?.pioggia == null ? null : race.time - R.pioggia;
  g.balla = R?.mossa == null ? null : Math.max(0, g.t - R.mossa); g.sparsi = R?.sparsi ? R.sparsi.map(o => ({ x: o.x / PX, z: o.y / PX, a: o.a, giro: o.giro,
    via: o.via })) : null; g.scia = R?.scia ? R.scia.slice(-48).map(q => ({ x: q.x / PX, z: q.y / PX, eta: race.time - q.t })) : null; },
 olio: o => ({ y: terreno(o.x / PX, o.y / PX) + .02 }),
 quota(q, c, v, { vola, tot, u, terra }) { const a = q.prima; if (!vola) { a.salto = null; return terra; } a.salto ??= Math.max(q.rh - q.sh, terra);
   return Math.max(terra, lerp(a.salto, terra, u)) + (tot > .4 ? .7 : .46) * 4 * u * (1 - u); },
 // Con l'asse giù le ruote salgono sull'asciugamano e poi sulla stoffa.
 suolo: (x, z, q, g) => { const h = terreno(x, z) + suManico(x, z); return g?.apre >= CADUTA.fine ? Math.max(h, suAsse(x, z), suTelo(x, z)) : h; },
};
return { stato };
})();

B.circuito = (() => {
const { T, terreno, aP } = B.pista;
const { scena } = B.scena;
const { stato } = B.stato;
// Laundry Slide: tutto quello che il palco deve sapere di questo circuito.
const laundry = {
 T, terreno, scena, stato,
 telecamera: { gradi: 50, distanza: 23, campo: 28.300286203955547 }, // la stessa inquadratura di tutti i circuiti
 prova: { da: { x: aP(.1).x * 45, y: aP(.1).z * 45, a: Math.PI / 2 }, stato: { apre: 9, t: 2 } },
};
return { laundry };
})();

return { ...B.circuito.laundry, B };
};
