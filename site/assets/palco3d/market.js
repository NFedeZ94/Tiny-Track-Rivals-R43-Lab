/* Tiny Track Rivals — Market Rush in 3D, tutto in un file. Lo carica il palco (palco3d.js) quando si sceglie questo circuito, con le sue classi di three.js
 * (`T`) e gli attrezzi comuni (`A`, attrezzi.js). Qui c'è solo quello che si vede: la gara la decidono il gioco e `js/70f-market-3d.js`.
 * Sezioni: pista (dove sta ogni cosa e che cosa ferma un'auto, senza grafica: la usano anche le prove in Node), pezzi (la merce), arte (tele disegnate),
 * cordoli, pelati (la piramide), mosse (ciò che si muove), mondo (ciò che sta fermo), scena (luci e colori), stato (che cosa legge dalla gara), circuito
 * (quello che riceve il palco). */
(window.TTRScene3D ??= {})['market-rush'] = (T, A) => {
'use strict';
const B = {};
B.pista = (() => {
const { PX, lerp, smooth, clamp } = A.base;
const { campiona } = A.tracciato;
// Market Rush in 3D sulla mappa finale M1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo forme e
// quote. Strada, nastro della cassa, scaffali, banchi della frutta, casse e carrelli stanno dove li mette la mappa (`28-market-rush.js`). Quello che si muove
// con l'orologio della gara (il robot) e il contorno della macchia li dice la regola, `js/70f-market-3d.js`: una copia sola.

const D = globalThis.TTRMarketTrack, px = v => v / PX; const REGOLE = globalThis.TTRMarket3D;
// Mezza strada la dice la mappa (`width`): più larga sul rettilineo in basso, un po' anche a sinistra; qui si passa da una misura all'altra con calma. Al bordo
// stanno i cordoli. LARGA è quella del traguardo.
const LARGA = px(D.laneHalf); const larga = p => { let s = 0; for (let k = -6; k <= 6; k++) s += D.width(p + k * .002); return px(s / 13); };
const T = campiona(Array.from({ length: 128 }, (_, i) => { const q = D.point(i / 128); return [px(q.x), px(q.y), larga(i / 128)]; })), { P, N } = T;
const aP = p => P[Math.round(((p % 1) + 1) % 1 * N) % N];
// Quanto si è fuori dal bordo della strada; negativo se si è dentro.
const fuori = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, Math.hypot(p.x - x, p.z - z) - p.w); return d; };
const lato = (p, v) => ({ x: p.x + p.nx * v, z: p.z + p.nz * v, a: p.a });
const locale = (o, x, z) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0), X = x - o.x, Z = z - o.z; return { u: X * c + Z * s, v: -X * s + Z * c }; };

// Una scala sola per tutto quello che si vede: 1 unità = 40 centimetri. Lo dicono gli ingombri della mappa: uno scaffale a due facce è largo 1,16 metri, un
// carrello lungo un metro, una cassa larga 1,08. `metri(.3)` = una scatola di cereali alta 30 centimetri. Solo le caramelle dei cordoli sono fuori scala.
const metri = v => v / .4;

// --- la sala: parete in fondo e a sinistra con i banchi frigo e il pane, a destra la vetrata; davanti il pavimento continua oltre l'inquadratura
const SALA = { x0: 0, x1: px(D.world.w), z0: 0, z1: px(D.world.h), fondo: 62, alta: metri(2.6) };

// --- gli scaffali: { x, da, a, w } = dove sta il centro, da che z a che z, quanto è largo
const SCAFFALI = [{ x: 14.44, da: 11.4, a: 25.9, w: 2.9 }, { x: 28.43, da: 11.7, a: 23.2, w: 2.8 }, { x: 41.48, da: 12.8, a: 27.3, w: 2.9 },
  { x: 14.56, da: 29.1, a: 31.6, w: 2.4 }, { x: 42.87, da: 33.05, a: 37.1, w: 2.3 }];
const FRUTTA = [15.02, 18.84, 26.58, 30.51].map(x => ({ x, z: 36.98, l: 2.9 })), BILANCIA = { x: 21.84, z: 37.2 };
const CARRELLI = [{ x: 38.13, z: 37.44, a: -.09 }, { x: 34.2, z: 37.9, a: -.05 }, { x: 11.15, z: 14.9, a: 1.9 }];
const CASSE = [{ x: 51.2 }, { x: 56.6 }].map(o => ({ ...o, da: 12.5, a: 18 })), CESTINI = { x: 48.3, z: 12.3 }, GIOSTRA = { x: px(2631.2), z: px(1331.2) };

// --- le cose che dicono dove si è, una per curva, tutte fuori strada. Il razzo a gettoni e il cono gelato sono grandi anche da vicino.
const RAZZO = { x: 28.4, z: 6.3, r: 1.5 }, GELATO = { x: 2.6, z: 2.8, r: .8 }, PIRAMIDE = { x: 28.43, z: 25.2, r: 1.15 }, ANGURIE = { x: 2.9, z: 47.2,
  l: metri(1.2), w: metri(.8) },
  ACQUA = { x: 73, z: 45.6, l: metri(1.2), w: metri(.8) }, CESTONE = { x: 54.4, z: 29.75, r: metri(.5) }, FIORI = { x: 66.4, z: 28.6, r: 1.2 }, SECCHIO = {
    x: 39.2, z: 31.4, r: .6 };

// --- la scorciatoia: il nastro lungo della cassa, con le due rampe
const B = D.belt; const NASTRO = { x: px(B.x), z0: px(B.y0), z1: px(B.y1), w: px(B.half) + .16, alto: .93, rampa: 3.06 };
const altoNastro = z => NASTRO.alto * clamp(Math.min(z - NASTRO.z0, NASTRO.z1 - z) / NASTRO.rampa, 0, 1);
const TAGLIO = Array.from({ length: 81 }, (_, i) => { const q = D.shortcutPoint(i / 80); return { x: px(q.x), z: px(q.y), t: i / 80 }; });
const daTaglio = (x, z) => { let d = 1e9, t = 0; for (const q of TAGLIO) { const e = Math.hypot(q.x - x, q.z - z); if (e < d) { d = e; t = q.t; } } return {
  d, t }; };

// --- la passata versata, il cartone piegato che la fa saltare, il cartone steso più avanti, il tratto brinato davanti ai congelatori, il robot
// Il salto parte dove lo mette la mappa (`cart`): lì finisce la salita. Di fianco il cartone ha due falde che scendono a terra.
const CARTONE = { x: px(D.cart.x), z: px(D.cart.y), a: D.cart.a, l: 2.3, w: 2, falda: .4, h: .56 }, SALSA = { ...lato(aP(.3484), -.5), l: 1.4, w: 1.72 };
const suCartone = (x, z) => { const { u, v } = locale(CARTONE, x, z), d = Math.abs(v) - CARTONE.w / 2; if (u < -CARTONE.l || u > .06 || d >
  CARTONE.falda) return 0;
 return CARTONE.h * Math.min(1, (u + CARTONE.l) / CARTONE.l) * (d > 0 ? 1 - d / CARTONE.falda : 1); };
const contorno = i => { const a = i, r = REGOLE.CONTORNO(a), u = Math.cos(a) * r * SALSA.l, v = Math.sin(a) * r * SALSA.w, c = Math.cos(SALSA.a), s =
  Math.sin(SALSA.a); return { x: SALSA.x + c * u - s * v, z: SALSA.z + s * u + c * v }; };
const steso = D.props.find(o => o.kind === 'cardboard'); const STESO = { x: px(steso.x), z: px(steso.y), a: .16, l: 2.1, w: 1.75 };
const BRINA = REGOLE.BRINA, ROBOT = { r: px(REGOLE.ROBOT.r) };
// La quota del pavimento: piatto, tranne il cartone. Sul nastro ci sta solo chi è salito dall'imbocco (`stato.js`).
const terreno = (x, z) => suCartone(x, z);

// --- che cosa ferma un'auto, per la regola di gara: pareti dritte { x0, z0, x1, z1 } e oggetti tondi { x, z, r }
const muro = (x, z, l, w) => ({ x0: x - l / 2, z0: z - w / 2, x1: x + l / 2, z1: z + w / 2 });
const FREDDO = [{ x: 15.4, z: 1.25, l: 6 * metri(1.25), w: metri(.88) }, { x: 1.25, z: 24.2, l: metri(.88), w: 9 * metri(1.25) }];
const PANE = { x0: 34, x1: 56.6, z: 1.25, w: metri(.86) }, VASCHE = { x0: 7.17, x1: 60.75, z: 49.35, w: metri(.95) }, BANCO = { x: NASTRO.x + 2.35, z: (
  NASTRO.z0 + NASTRO.z1) / 2, l: metri(.7), w: metri(1.9) };
const PIANTE = [[74.9, 2.6], [74.9, 14.6], [74.9, 40.4]].map(([x, z]) => ({ x, z })), CESTE = [32.4, 58.3].map(x => ({ x, z: 2.1 })), CASSETTA = { ...lato(aP(
  .3455), aP(.3455).w + .85), a: .4 };
const MURI = [...SCAFFALI.map(s => muro(s.x, (s.da + s.a) / 2, s.w, s.a - s.da)), ...FREDDO.map(o => muro(o.x, o.z, o.l, o.w)), { x0: PANE.x0, z0: -.6,
  x1: PANE.x1, z1: PANE.z + PANE.w / 2 },
 { x0: VASCHE.x0, z0: VASCHE.z - VASCHE.w / 2, x1: VASCHE.x1, z1: VASCHE.z + VASCHE.w / 2 }, ...FRUTTA.map(o => muro(o.x, o.z, metri(1.16), metri(1.1))),
   ...CASSE.map(o => muro(o.x, (o.da + o.a) / 2, metri(1.06), o.a - o.da + .3)), muro(BANCO.x, BANCO.z, BANCO.l, BANCO.w),
 muro(PIRAMIDE.x, PIRAMIDE.z, metri(.86), metri(.86)), muro(ANGURIE.x, ANGURIE.z, ANGURIE.l, ANGURIE.w), muro(ACQUA.x, ACQUA.z, ACQUA.l + .15, ACQUA.w + .2),
   muro(RAZZO.x, RAZZO.z, metri(1.05), metri(.86)),
 { x0: -3, z0: -3, x1: .3, z1: 62 }, { x0: -3, z0: -3, x1: 80, z1: 0 }, { x0: 76.5, z0: -3, x1: 80, z1: 62 }];
const TONDI = [{ ...GELATO, r: .82 }, { ...CESTONE }, { ...GIOSTRA, r: .5 }, { ...BILANCIA, r: .6 }, { ...SECCHIO, r: .5 }, { x: SECCHIO.x - 1.35,
  z: SECCHIO.z + .45, r: .36 }, ...CARRELLI.map(o => ({ x: o.x, z: o.z, r: 1 })), ...PIANTE.map(o => ({ ...o, r: .53 })),
 ...CESTE.map(o => ({ ...o, r: .6 })), { ...CESTINI, r: 1 }, { ...FIORI, r: 1.25 }, { x: CASSETTA.x, z: CASSETTA.z, r: .5 }];
// La sbarra: un'asta davanti all'imbocco, da un lato all'altro del nastro. `APRE`: i tempi di quando si apre, gli stessi della regola (`durata`).
const SBARRA = Array.from({ length: 6 }, (_, i) => ({ x: NASTRO.x - 1.2 + i * .44, z: NASTRO.z1 + .55, r: .2 })), APRE = { suona: .1, parte: .35, alza: .5,
  finita: 1.4, durata: 1.5 };
return { REGOLE, LARGA, T, P, N, aP, fuori, lato, locale, metri, SALA, SCAFFALI, FRUTTA, BILANCIA, CARRELLI, CASSE, CESTINI, GIOSTRA, RAZZO, GELATO, PIRAMIDE,
  ANGURIE, ACQUA, CESTONE, FIORI, SECCHIO, NASTRO, altoNastro, TAGLIO, daTaglio, CARTONE, SALSA, suCartone, contorno, STESO, BRINA, ROBOT, terreno, FREDDO,
    PANE, VASCHE, BANCO, PIANTE, CESTE, CASSETTA, MURI, TONDI, SBARRA, APRE, lerp, smooth, clamp };
})();

B.pezzi = (() => {
const { Fab, col, mat, caso } = A.fab;
const { TAU, palla } = A.forme;
const { metri: u } = B.pista;
const { soloVisibili } = A.celle;
// La merce del supermercato: confezioni, frutta, surgelati. Ogni tipo è uno stampo solo, ripetuto con colori diversi; le misure sono quelle vere, in metri.
// Nessuna parola sulle confezioni: fasce e tondi di colore.
const scala = (c, k) => c.map(v => v * k), su = (m, ...q) => m ? m.clone().multiply(mat(...q)) : mat(...q);
// Una palla: la sfera del palco (`Fab.sfera`) fuori dall'origine prende la luce dal verso sbagliato, quindi qui si usa la geometria intera.
const tonda = (F, m, r, c, seg = 12, { ao = .7 } = {}) => F.da(m, palla(r, r, r, seg, Math.ceil(seg * .7)), c, { ao, su: 1.08 });
const BIANCO = col('#f8f6ee'), NOTTE = col('#1b2a41'), ACCIAIO = col('#b9c4cc'), TURCHESE = col('#17a2a8'), ROSSO = col('#e2322c'), GIALLO = col('#ffc62b'),
  LEGNO = col('#c58a4d');
const MARCHE = ['#e8372f', '#1c9bd8', '#ffb21a', '#3fae49', '#7b4bc4', '#f2689a', '#18a79d', '#2b5fc7', '#ff7a2a', '#27406b', '#d6336c', '#8bc34a'];

// Negli stampi il colore del vertice non è un colore: rosso = quanto prende la tinta della marca, blu = quanto giallo, verde = quanto è chiaro. Il resto è bianco.
const TIN = [1, 1, 0], CHI = [0, 1, 0], GIA = [0, 1, 1], VET = [1, .72, 0], LATTA = [0, .78, 0], O = { ao: 1, su: 1 };
const box = (f, m, w, h, d, c) => f.box(m, w, h, d, c, O), cil = (f, m, r0, r1, h, n, c, tappo = true) => f.cil(m, r0, r1, h, n, c, { ...O, tappo });
const STAMPI = {
 cereali: [u(.086), u(.205), f => { box(f, null, u(.075), u(.3), u(.19), TIN); box(f, mat(0, u(.3), 0), u(.045), .008, u(.15), CHI); box(f, mat(0, u(.05), 0),
   u(.077), u(.13), u(.15), CHI); box(f, mat(0, u(.235), 0), u(.077), u(.035), u(.192), GIA); }],
 biscotti: [u(.162), u(.232), f => { box(f, null, u(.15), u(.09), u(.22), TIN); box(f, mat(0, u(.025), 0), u(.152), u(.04), u(.17), CHI); box(f, mat(0, u(
   .09), 0), u(.09), .006, u(.14), GIA); }],
 lattina: [u(.078), u(.078), f => { cil(f, null, u(.0375), u(.0375), u(.112), 8, TIN, false); cil(f, mat(0, u(.035), 0), u(.0385), u(.0385), u(.04), 8, CHI,
   false); cil(f, mat(0, u(.108), 0), u(.0375), u(.034), u(.005), 8, LATTA); }],
 bottiglia: [u(.093), u(.093), f => { f.tornio(null, [[u(.044), 0], [u(.045), u(.19)], [u(.018), u(.27)], [u(.016), u(.3)]], 8, VET); cil(f, mat(0, u(.07),
   0), u(.046), u(.046), u(.08), 8, CHI, false); cil(f, mat(0, u(.295), 0), u(.019), u(.019), u(.025), 6, GIA); }],
 vasetto: [u(.084), u(.084), f => { cil(f, null, u(.038), u(.04), u(.1), 8, TIN, false); cil(f, mat(0, u(.03), 0), u(.041), u(.041), u(.045), 8, CHI, false);
   cil(f, mat(0, u(.1), 0), u(.042), u(.042), u(.024), 8, GIA); }],
 flacone: [u(.09), u(.13), f => { f.da(null, new T.CylinderGeometry(u(.045), u(.05), u(.23), 8).scale(.72, 1, 1.15).translate(0, u(.115), 0), TIN); f.da(mat(
   0, u(.07), 0), new T.CylinderGeometry(u(.0505), u(.0505), u(.09), 8, 1, true).scale(.72, 1, 1.15).translate(0, u(.04), 0), CHI); cil(f, mat(0, u(.23), 0),
     u(.022), u(.02), u(.05), 7, GIA); }],
 busta: [u(.1), u(.205), f => { const P = [[.026, 0], [.04, .07], [.042, .15], [.03, .22], [.005, .262], [.007, .285]]; for (let i = 0; i < 5; i++) { const [
   a, y] = P[i], [b, Y] = P[i + 1]; f.prisma(null, [[-u(a), u(y)], [u(a), u(y)], [u(b), u(Y)], [-u(b), u(Y)]], u(i === 4 ? .185 : .18), [TIN, CHI, TIN, TIN,
     GIA][i], O); }
  f.box(mat(0, u(.2), 0), u(.066), u(.02), u(.11), GIA, O); }],
 latte: [u(.074), u(.074), f => { box(f, null, u(.07), u(.19), u(.07), CHI); box(f, mat(0, u(.05), 0), u(.0715), u(.08), u(.0715), TIN); f.prisma(mat(0, u(
   .19), 0), [[-u(.035), 0], [u(.035), 0], [0, u(.035)]], u(.07), CHI, O); }],
 yogurt: [u(.135), u(.135), f => { for (const x of [-1, 1]) for (const z of [-1, 1]) { cil(f, mat(x * u(.033), 0, z * u(.033)), u(.025), u(.031), u(.06), 6,
   CHI, false); cil(f, mat(x * u(.033), u(.056), z * u(.033)), u(.0325), u(.0325), u(.008), 6, TIN); } }],
 formaggio: [u(.13), u(.16), f => { box(f, null, u(.11), u(.05), u(.15), GIA); box(f, mat(0, u(.05), 0), u(.07), .006, u(.1), TIN); }],
 gelo: [u(.19), u(.26), f => { box(f, null, u(.18), u(.045), u(.25), TIN); box(f, mat(0, u(.045), 0), u(.12), .006, u(.17), CHI); box(f, mat(u(.05), u(.0465),
   -u(.07)), u(.05), .008, u(.06), GIA); }],
};
// Frutta e verdura: una pallina sola, schiacciata o allungata con le misure vere. { passo, forma, tinte }.
STAMPI.frutto = [0, 0, f => f.da(null, new T.SphereGeometry(1, 9, 5, 0, TAU, 0, Math.PI * .62), TIN)];
const ORTO = Object.fromEntries(Object.entries({ mela: [.078, .039, .037, .039, '#d92b2b', '#e8452f', '#c9252c'], verde: [.078, .039, .037, .039, '#9ccc3c',
  '#a9d64a', '#8abf33'], arancia: [.082, .041, .04, .041, '#ff8a1c', '#ff9a2e', '#f77d12'],
 limone: [.074, .029, .029, .037, '#ffdc2e', '#ffe44d', '#f7cf1b'], pomodoro: [.072, .036, .032, .036, '#e5281d', '#f0402c', '#d61f1a'], pesca: [.074, .037,
   .036, .037, '#ffb37a', '#ff9466', '#f57f5a'], melanzana: [.09, .038, .036, .075, '#4b2468', '#5b2f7c', '#3f1d58'],
 peperone: [.092, .042, .044, .05, '#ffc21a', '#e0322b', '#4aa53c'], kiwi: [.058, .026, .026, .032, '#8a6b3a', '#94743f', '#7d6034'], prugna: [.05, .023,
   .023, .026, '#5a2f8a', '#6b3aa0', '#4b2575'], cipolla: [.076, .037, .034, .037, '#d98a3d', '#e39a50', '#c97a30'],
 zucchina: [.066, .026, .026, .09, '#3d8f3a', '#4ba046', '#337f33'] }).map(([n, [p, x, y, z, ...tinte]]) => [n, { passo: u(p), forma: [u(x), u(y), u(z)],
   tinte }]));
// Tutta la merce posata in giro, raccolta per tipo e per mobile (`zona`): ogni gruppo è una sola chiamata grafica, e i mobili fuori dall'inquadratura non
// si disegnano. Non fa ombra: quella la fanno i mobili.
class Merce {
 constructor() { this.tipi = {}; this.zona = ''; }
 metti(tipo, x, y, z, ry, c, s = 1) { (this.tipi[`${tipo}|${this.zona} ${Math.floor(z / 13)}`] ??= []).push([x, y, z, ry, c, s]); }
 posa(W) {
  const mat1 = new T.MeshStandardMaterial({ vertexColors: true, roughness: .42, metalness: 0 }); mat1.onBeforeCompile = s => { s.vertexShader =
    s.vertexShader.replace('#include <color_vertex>', `vColor=vec3(1.);
#ifdef USE_INSTANCING_COLOR
{vec3 k=mix(vec3(.93,.92,.88),instanceColor.rgb,color.r);k=mix(k,vec3(1.,.56,.05),color.b);vColor=k*color.g;}
#endif`); };
  const m = new T.Matrix4, q = new T.Quaternion, e = new T.Euler, v = new T.Vector3, k = new T.Vector3, c = new T.Color, forme = {}; this.n = 0;
  for (const [nome, L] of Object.entries(this.tipi)) { const tipo = nome.split('|')[0], forma = forme[tipo] ??= (() => { const f = new Fab; STAMPI[tipo][2](
    f); return f.geo(); })();
   const g = new T.InstancedMesh(soloVisibili(forma, [...new Set(L.map(o => Math.round(o[3] * 4) / 4))]), mat1, L.length); g.name = 'merce ' + nome;
     g.receiveShadow = true; g.castShadow = false;
   L.forEach(([x, y, z, ry, t, s], i) => { g.setMatrixAt(i, m.compose(v.set(x, y, z), q.setFromEuler(e.set(0, ry, 0)), s.length ? k.set(...s) : k.setScalar(
     s))); g.setColorAt(i, c.set(t).multiplyScalar(.93 + caso() * .1)); }); g.computeBoundingSphere(); W.S.add(g); this.n += L.length; }
 }
}
// Ogni corsia ha la sua merce, come in un negozio vero: colazione, scatolame, merende, pulizie, bibite.
const CORSIE = [['cereali', 'biscotti', 'vasetto', 'latte'], ['lattina', 'vasetto', 'bottiglia', 'lattina'], ['busta', 'biscotti', 'cereali', 'busta'], [
  'flacone', 'bottiglia', 'flacone', 'vasetto'], ['bottiglia', 'lattina', 'biscotti', 'lattina']];
// Riempie un ripiano: blocchi di circa un metro della stessa confezione, come in un negozio vero. (x, z) = inizio del bordo davanti, `a` = verso della fila,
// `dentro` = verso il fondo del ripiano, `prof` = quanto è profondo, `alto` = quanta altezza c'è.
function riempi(me, { x, y, z, a, dentro, L, prof, alto, primo = 0, tipi, file = 99 }) {
 const ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dentro), sd = Math.sin(dentro), ry = Math.abs(ca) < .5 ? 0 : Math.PI / 2; let k = primo, p = 0;
   while (p < L - .3) {
  let t; do t = tipi[k++ % tipi.length]; while (alto && { cereali: .75, bottiglia: .8, flacone: .72, busta: .72 }[t] > alto && k < primo + 60); const [d, w] =
    STAMPI[t], n = Math.max(1, Math.min(Math.floor((L - p) / w), Math.round((2.1 + caso() * 1.1) / w))), c = MARCHE[(k * 5 + primo * 3) % MARCHE.length], c2 =
      MARCHE[(k * 5 + primo * 3 + 4) % MARCHE.length], buco = caso() < .3 ? caso() * n | 0 : -1;
  for (let i = 0; i < n; i++) for (let j = 0, r = Math.min(file, Math.floor(prof / d)); j < r; j++) { if (i === buco && j < 2) continue; const s = p + (i +
    .5) * w, b = (j + .5) * d; me.metti(t, x + ca * s + cd * b, y, z + sa * s + sd * b, ry + (caso() - .5) * .05, n > 7 && i >= n / 2 ? c2 : c); }
  p += n * w + .05; }
}
// Le caramelle dei cordoli: menta bianca e rossa a spirale nella carta trasparente, e ogni tanto un tappo a corona. Volutamente giganti.
const spirale = () => { const f = new Fab, n = 18, R = .3, C = [col('#e8262b'), col('#fff8f2')]; const anello = (r0, r1, y0, y1, g0, g1) => { for (let i = 0;
  i < n; i++) { const p = (r, a, y) => [Math.cos(a) * r, y, Math.sin(a) * r], a = i / n * TAU, b = (i + 1) / n * TAU, c = C[(i / 3 | 0) % 2]; f.quad(p(r0, b +
    g0, y0), p(r0, a + g0, y0), p(r1, a + g1, y1), p(r1, b + g1, y1), c); } };
 anello(R * .99, R * .88, 0, .15, .1, .16); anello(R * .88, R * .5, .15, .175, .16, .62); anello(R * .5, .02, .175, .185, .62, 1.4);
 for (const s of [-1, 1]) f.da(mat(s * .4, .07, 0, 0, 0, s * Math.PI / 2), new T.ConeGeometry(.13, .22, 7, 1, true).scale(1, 1, .5).rotateX(Math.PI), col(
   '#ffd9d9'), { ao: .85 }); return f.geo(); };
const tappo = () => { const f = new Fab, n = 15; f.tornio(null, [[.25, 0], [.235, .05], [.2, .1], [.12, .125], [.001, .13]], n, [1, 1, 1], { ao: .72,
  su: 1.05 }); for (let i = 0; i < n; i++) { const a = i / n * TAU; f.box(mat(Math.cos(a) * .245, 0, Math.sin(a) * .245, -a), .035, .055, .06, [1, 1, 1], {
    ao: .7 }); } f.cil(mat(0, .128, 0), .1, .09, .012, 9, [.92, .92, .92]); return f.geo(); };
const FORME = { menta: spirale, tappo };
// Il carrello: un metro per sessanta, gabbia di fili, manico colorato, quattro ruote. `m` = a terra, muso verso +x.
function carrello(FL, FO, m0, tinta = ROSSO) {
 const m = su(m0, 0, 0, 0, 0, 0, 0, 1.36), FILO = col('#c9d3da'), t = .03, y0 = .62, y1 = 1.42, a0 = -.78, a1 = .82, w0 = .42, w1 = .53, riga = (A, B, s =
   t) => { const d = B.map((v, i) => v - A[i]), l = Math.hypot(...d); FL.box(su(m, A[0], A[1], A[2], Math.atan2(-d[2], d[0]), 0, Math.asin(d[
     1] / l)).multiply(mat(l / 2, -s / 2, 0)), l, s, s, FILO, { ao: .8 }); };
 for (let i = 0; i <= 8; i++) { const v = i / 8, x = a0 + (a1 - a0) * v; for (const s of [-1, 1]) riga([x, y0, s * w0], [x + .06, y1, s * w1]); riga([x, y0,
   -w0], [x, y0, w0]); }
 for (const [y, w] of [[y0, w0], [.89, .455], [1.16, .49], [y1, w1]]) { for (const s of [-1, 1]) riga([a0, y, s * w], [a1 + .06, y, s * w], y === y1 ?
   .05 : t); riga([a1 + (y - y0) * .07, y, -w], [a1 + (y - y0) * .07, y, w], t); riga([a0, y, -w], [a0, y, w], t); }
 for (let i = 1; i < 6; i++) { const v = -w0 + 2 * w0 * i / 6; riga([a0, y0, v], [a1, y0, v]); riga([a1, y0, v], [a1 + .06, y1, v * 1.26]); }
 for (const s of [-1, 1]) { riga([a0, y1, s * w1], [a0 - .26, y1 + .16, s * w1], .05); riga([a0, .2, s * .4], [a1 - .1, .3, s * .34], .05); riga([a0, .2, s *
   .4], [a0 - .05, y1, s * w1], .05); } FL.da(su(m, a0 - .26, y1 + .16, 0, 0, Math.PI / 2), new T.CapsuleGeometry(.05, 1.06, 4, 8), tinta, { ao: .8 });
 for (const [x, z] of [[a0, .4], [a0, -.4], [a1 - .15, .34], [a1 - .15, -.34]]) FO.da(su(m, x, .09, z), new T.TorusGeometry(.065, .032, 6, 10), NOTTE);
}
return { scala, su, tonda, BIANCO, NOTTE, ACCIAIO, TURCHESE, ROSSO, GIALLO, LEGNO, MARCHE, STAMPI, ORTO, Merce, CORSIE, riempi, FORME, carrello, palla };
})();

B.arte = (() => {
const { tela, caso } = A.fab;
const { TAU } = A.forme;
const { lerp } = A.base;
const { P, N, LARGA, SALA, CASSE, BRINA, SALSA, aP, lato, TAGLIO, SCAFFALI } = B.pista;
// Le tele del supermercato, disegnate nel browser: pavimento, strada, etichette senza parole.
// Le mattonelle da 60 centimetri, azzurre a due toni vicini, con la fuga: si ripetono per tutta la sala, strada compresa.
const pavimento = () => tela(1024, 1024, (x, w) => { const q = w / 4, C = ['#7f99d2', '#9fb4e2']; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
  const X = i * q, Y = j * q; x.fillStyle = C[(i + j) % 2]; x.fillRect(X, Y, q, q); x.fillStyle = `rgba(255,255,255,${caso() * .1})`; x.fillRect(X, Y, q, q);
  for (let k = 0; k < 170; k++) { x.fillStyle = ['#6d88c4', '#cdd9f3', '#8aa1d8', '#b9c9ec'][k % 4] + '4d'; x.beginPath(); x.ellipse(X + caso() * q, Y + caso(
    ) * q, 1 + caso() * 2.2, .8 + caso() * 1.4, caso() * 3, 0, TAU); x.fill(); }
  x.strokeStyle = '#6680bd'; x.lineWidth = 6; x.strokeRect(X, Y, q, q); x.strokeStyle = '#ffffff3c'; x.lineWidth = 3; x.strokeRect(X + 6, Y + 6, q - 11, q -
    11); } }, { rep: true });
// Il velo steso sul pavimento, visto da sopra: la strada pulita e chiara, le zone del negozio, le gommate, la brina.
const VELO = { x0: -2, z0: -2, x1: SALA.x1 + 6, z1: SALA.fondo };
const velo = () => { const k = 22, W = Math.round((VELO.x1 - VELO.x0) * k), H = Math.round((VELO.z1 - VELO.z0) * k), t = tela(W, H, x => {
 x.setTransform(k, 0, 0, k, -VELO.x0 * k, -VELO.z0 * k); x.lineJoin = 'round'; 
 const zona = (a, b, l, h, r, c) => { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, l, h, r); x.fill(); };
 zona(33.2, 0, 24, 3.75, .3, 'rgba(176,112,58,.85)'); for (let i = 0; i < 24; i++) zona(33.2 + i, 0, .05, 3.75, 0, 'rgba(110,62,28,.5)'); // il parquet del pane
 zona(12.4, 34.5, 21.2, 4.3, .5, 'rgba(70,150,62,.9)'); // l'erba finta sotto la frutta
 for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? 'rgba(120,196,84,.55)' : 'rgba(38,104,48,.5)'; x.fillRect(12.5 + caso() * 21, 34.6 + caso() * 4.1,
   .04, .16); }
 for (const c of CASSE) zona(c.x - 2.5, c.da - .7, 5, c.a - c.da + 1.4, .3, 'rgba(52,64,78,.86)'); // la gomma nera alle casse
 zona(8.6, 46.9, 55, 4.6, .4, 'rgba(214,240,250,.85)'); zona(-2, 6.4, 5, 35.5, .4, 'rgba(214,240,250,.85)'); // il chiaro del reparto freddo
 // la strada è lo stesso pavimento, appena più chiaro e pulito, come sul tavolo da biliardo; la riga sottile sta sotto i cordoli
 for (const [w, a] of [[1.15, .05], [1.08, .06], [1.02, .09], [.95, .05]]) { x.fillStyle = `rgba(255,255,255,${a})`; x.beginPath(); for (const s of [w, -w]) {
   P.forEach((p, i) => { const q = lato(p, p.w * s); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); } x.fill('evenodd'); }
 for (const s of [1, -1]) { x.strokeStyle = 'rgba(255,255,255,.62)'; x.lineWidth = .1; x.setLineDash([.62, .5]); x.beginPath(); P.forEach((p, i) => {
   const q = lato(p, s * p.w); if (i) x.lineTo(q.x, q.z); else x.moveTo(q.x, q.z); }); x.closePath(); x.stroke(); } x.setLineDash([]);
 // il traguardo: due file di quadri
 { const p = aP(0), c = Math.cos(p.a), s = Math.sin(p.a), n = 12, q = LARGA * 2 / n; for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) { x.fillStyle = (
   i + j) % 2 ? '#1d2433' : '#fffaf0'; x.beginPath(); for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { const U = (i + u - 1) * q, V = (j + v) * q -
     LARGA; x.lineTo(p.x + U * c - V * s, p.z + U * s + V * c); } x.closePath(); x.fill(); } }
 // gommate dove si frena e si gira
 for (let j = 0; j < 26; j++) { const i0 = Math.floor(caso() * N), v = (caso() - .5) * 2.6, n = 26 + caso() * 60 | 0, curva = Math.abs(P[i0].k), verso =
   Math.sign(P[i0].k || 1); if (curva < .035 && caso() < .75) continue; for (const d of [-.3, .3]) { x.strokeStyle = `rgba(40,48,78,${.05 + caso() * .08})`;
     x.lineWidth = .15; x.beginPath();
  for (let i = 0; i < n; i++) { const p = P[(i0 + i) % N], q = lato(p, v + d + Math.sin(i / n * 3) * .5 * verso); if (i) x.lineTo(q.x, q.z); else x.moveTo(
    q.x, q.z); } x.stroke(); } }
 // la brina davanti ai congelatori: azzurra, con i cristalli
 for (let i = Math.round(BRINA.da * N); i < BRINA.a * N; i += 2) { const p = P[i % N], e = Math.min(1, (i / N - BRINA.da) / .008, (BRINA.a - i / N) / .008);
   for (let j = 0; j < 5; j++) { const v = (caso() - .5) * p.w * 1.9, q = lato(p, v), r = .5 + caso() * .75; x.fillStyle = `rgba(206,244,255,${.2 * e})`;
     x.beginPath(); x.ellipse(q.x, q.z, r * 1.3, r * .7, caso() * 3, 0, TAU); x.fill(); }
  if (i % 2 === 0) { const q = lato(p, (caso() - .5) * p.w * 1.7); x.strokeStyle = `rgba(255,255,255,${.85 * e})`; x.lineWidth = .045; const R = .16 + caso(
    ) * .24, a0 = caso(); x.beginPath(); for (let u = 0; u < 3; u++) { const a = a0 + u * Math.PI / 3; x.moveTo(q.x - Math.cos(a) * R, q.z - Math.sin(a) * R);
      x.lineTo(q.x + Math.cos(a) * R, q.z + Math.sin(a) * R); } x.stroke(); } }
 // la scorciatoia: due righe gialle che portano al nastro e lo lasciano
 x.lineWidth = .09; x.strokeStyle = 'rgba(255,196,40,.8)'; for (const s of [-1, 1]) for (const [a, b] of [[.03, .2], [.8, .96]]) { x.beginPath();
   TAGLIO.filter(q => q.t >= a && q.t <= b).forEach((q, i, L) => { const n = L[Math.min(i + 1, L.length - 1)], m = L[Math.max(i - 1, 0)], l = Math.hypot(n.x -
     m.x, n.z - m.z) || 1;
  const X = q.x - (n.z - m.z) / l * .9 * s, Z = q.z + (n.x - m.x) / l * .9 * s; if (i) x.lineTo(X, Z); else x.moveTo(X, Z); }); x.stroke(); }
 // ombre morbide sotto i mobili
 x.fillStyle = 'rgba(40,46,52,.13)'; for (const s of SCAFFALI) for (const e of [.5, .28, .1]) { x.beginPath(); x.roundRect(s.x - s.w / 2 - e + .2, s.da - e +
   .2, s.w + 2 * e, s.a - s.da + 2 * e, e); x.fill(); }
 }, { srgb: false }); t.premultiplyAlpha = true; void lerp; void SALSA; return t; };
return { pavimento, VELO, velo };
})();

B.cordoli = (() => {
const { generatore } = A.base;
const { stendi } = A.bordo;
const { P, N, fuori, daTaglio, CARTONE, SALSA, STESO, locale } = B.pista;
// Il bordo della strada: mente a spirale per quattro quinti, il resto tappi a corona. Dove il nastro lascia e riprende la strada non c'è niente.
// Qui si decide solo dove sta ogni pezzo; la seconda copia, per la regola di gara, è `js/70a-cordoli-market.js`.
const TINTE = ['#ffc62b', '#1c9bd8', '#3fae49', '#7b4bc4'];
// I due bordi: i punti a mezza strada dal centro, tolti quelli che cadrebbero dentro un altro tratto.
const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * p.w * s, z = p.z + p.nz * p.w * s; return { x, z, p, t: p.i / N, s, libero: fuori(x, z) > -
  .03 }; }));
const dentro = (o, q, l0, l1, w) => { const { u, v } = locale(o, q.x, q.z); return u > l0 && u < l1 && Math.abs(v) < w; };
const occupato = q => { const { d, t } = daTaglio(q.x, q.z); return (t < .32 || t > .7) && d < 1.25 || dentro(CARTONE, q, -CARTONE.l - .3, .4, CARTONE.w / 2 +
  CARTONE.falda + .3) || dentro(SALSA, q, -SALSA.l * 1.2 - .1, SALSA.l * 1.2 + .1, SALSA.w * 1.2 + .1) ||
 dentro(STESO, q, -STESO.l / 2 - .3, STESO.l / 2 + .3, STESO.w / 2 + .3); };
function posaCordoli() {
 const caso = generatore(31), pezzi = []; stendi(RIGHE.flatMap(r => r.filter(q => q.libero)), (q, k) => { if (occupato(q)) return null; const u = caso(), v =
   caso(), altro = k % 5 === 3;
  return { tipo: altro ? 'tappo' : 'menta', porta: false, ry: altro ? u * 6.3 : -q.p.a + (u - .5) * .9, s: altro ? 1 + v * .15 : 1.02 + v * .16, c: altro ?
    TINTE[(k / 5 | 0) % 4] : '#ffffff' }; }, pezzi);
 for (const o of pezzi) { o.y = 0; o.alza = 0; } return { pezzi };
}
return { TINTE, RIGHE, posaCordoli };
})();

B.pelati = (() => {
const { TAU } = A.forme;
const { generatore } = A.base;
const { metri: u, PIRAMIDE, P } = B.pista;
// La piramide di pelati: come sta in piedi e come viene giù all'ultimo giro. Niente grafica e niente gara: solo posizioni, ripetibili. I barattoli restano
// dentro il tornante, attorno alla pedana: sulla strada non ne arriva nessuno.
const PASSO = u(.103), ALTO = u(.122), LARGO = u(.0495), META = u(.059), PIANI = 7;
const LATTINE = []; for (let s = 0; s < PIANI; s++) { const n = PIANI - s; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) LATTINE.push({
  x: PIRAMIDE.x + (i - (n - 1) / 2) * PASSO, y: u(.1) + s * ALTO, z: PIRAMIDE.z + (j - (n - 1) / 2) * PASSO, s, k: LATTINE.length }); }
// Ogni barattolo sa quando parte (prima quelli in alto), dove finisce e quanto rimbalza. Si ferma a terra coricato, o in piedi se era in basso e in mezzo.
const caso = generatore(77), presi = []; const libero = (x, z) => Math.hypot(x - PIRAMIDE.x, z - PIRAMIDE.z) > 1.62 && presi.every(q => Math.hypot(q.x - x,
  q.z - z) > .3) && P.every(p => Math.hypot(p.x - x, p.z - z) > 3.3) && !(Math.abs(x - 28.43) < 1.75 && z < 23.6);
let sopra = 0; const CADUTA = LATTINE.map(o => { if (o.s < 2) return null; let x, z, y = LARGO; const a0 = Math.atan2(o.z - PIRAMIDE.z, o.x - PIRAMIDE.x) + (
  caso() - .5) * 1.1;
 for (let g = 0; ; g++) { const a = a0 + (caso() - .5) * g * .14, r = 1.7 + caso() * (1 + g * .03); x = PIRAMIDE.x + Math.cos(a) * r; z = PIRAMIDE.z +
   Math.sin(a) * r; if (libero(x, z)) { presi.push({ x, z }); break; }
  if (g < 60) continue; const n = sopra++, k = n % 20; x = PIRAMIDE.x + (k % 5 - 2) * .27; z = PIRAMIDE.z + ((k / 5 | 0) - 1.5) * .3; y = u(.1) + 2 * ALTO +
    LARGO * (1 + 1.8 * (n / 20 | 0)); break; } // chi non trova posto a terra resta sul mucchio
 return { x, y, z, da: (PIANI - 1 - o.s) * .11 + caso() * .16, dura: .62 + caso() * .3, gira: caso() * TAU, giri: 1 + (caso() * 2 | 0), alto: .35 + caso() *
   .5 }; });
// Dove sta il centro del barattolo `i` dopo `s` secondi (null = ancora in piedi) e quanto è coricato. `s` fino a `FINE`, poi non si muove più.
const FINE = 2.6;
function pelato(i, s, q = {}) {
 const o = LATTINE[i], c = CADUTA[i]; if (s == null || !c || s < c.da) { const trema = s != null && s > 0 && c ? Math.sin(s * 60 + i) * .012 : 0; q.x = o.x +
   trema; q.y = o.y + META; q.z = o.z; q.giu = 0; q.a = o.k * 1.3; return q; }
 const t = Math.min(1, (s - c.da) / c.dura), dopo = Math.max(0, Math.min(1, (s - c.da - c.dura) / .5));
 q.x = o.x + (c.x - o.x) * (.86 * t + .14 * dopo); q.z = o.z + (c.z - o.z) * (.86 * t + .14 * dopo); q.y = (o.y + META - c.y) * (1 - t * t) + c.y + c.alto *
   4 * t * (1 - t) * .5 + .12 * Math.sin(Math.PI * dopo) * (1 - dopo);
 q.giu = Math.PI / 2 * Math.min(1, t * 1.3) + (t < 1 ? TAU * c.giri * t : 0); q.a = c.gira + dopo * 1.2; return q;
}
return { PASSO, ALTO, LARGO, META, PIANI, LATTINE, CADUTA, FINE, pelato };
})();

B.mosse = (() => {
const { Fab, col, mat, tela } = A.fab;
const { clamp, smooth } = A.base;
const { TAU, palla } = A.forme;
const { appoggia } = A.cordoli;
const { saltabili } = A.celle;
const { metri: u, REGOLE, NASTRO, SBARRA, APRE, BANCO, ROBOT, PIRAMIDE } = B.pista;
const { LATTINE, CADUTA, FINE, LARGO, pelato } = B.pelati;
const { BIANCO, NOTTE, ACCIAIO, TURCHESE, ROSSO, GIALLO } = B.pezzi;
// Le cose che si muovono al supermercato: la sbarra, il nastro, lo schermo della cassa, il robot con la sua scia, la piramide di pelati.
// Qui solo aspetto: quando e dove succedono lo decide la gara (`stato.js` legge, questo disegna).
const M = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(0, 0, 0, 'YXZ'), V = new T.Vector3(), S1 = new T.Vector3(1, 1, 1), ALZATA = 1.32, LAMPO =
  new T.Color('#ffe08a'), PX = 45;

// --- la sbarra a strisce sul suo perno: `position` è il perno, si alza girando attorno a z
function sbarra(W) {
 const g = new T.Group, f = new Fab, l = 2.55 / 8; for (let i = 0; i < 8; i++) f.box(mat(-.15 - (i + .5) * l, -.08, 0), l, .16, .1, i % 2 ? BIANCO : ROSSO, {
   ao: .9 }); f.da(mat(-2.72, 0, 0), palla(.12, .12, .12, 10, 8), GIALLO); f.da(null, new T.CylinderGeometry(.17, .17, .2, 14).rotateX(Math.PI / 2), GIALLO);
 const m = new T.Mesh(f.geo(), W.mat.lucido); m.castShadow = true; g.add(m); g.position.set(NASTRO.x + 1.15, u(.44), SBARRA[0].z); W.S.add(g); return g;
}
// --- il tappeto di gomma del nastro: righe di traverso che scorrono verso il fondo
function tappeto(W) {
 const a = NASTRO.z0 + NASTRO.rampa, b = NASTRO.z1 - NASTRO.rampa, t = tela(64, 128, (x, w, h) => { x.fillStyle = '#39434f'; x.fillRect(0, 0, w, h); for (
   let i = 0; i < 4; i++) { x.fillStyle = '#2b333d'; x.fillRect(0, i * h / 4, w, h / 8); x.fillStyle = '#566373'; x.fillRect(0, i * h / 4 + h / 8, w, 3); } },
     { rep: true });
 t.repeat.set(1, (b - a) / 1.1); const g = new T.PlaneGeometry(NASTRO.w * 2, b - a).rotateX(-Math.PI / 2).translate(NASTRO.x, NASTRO.alto + .035, (a +
   b) / 2), m = new T.Mesh(g, new T.MeshStandardMaterial({ map: t, roughness: .55 })); m.receiveShadow = true; W.S.add(m); return t;
}
// --- il robot: sessanta centimetri, due occhi, un pulsante giallo; le spazzole girano a parte
function robot(W) {
 const g = new T.Group, f = new Fab, R = ROBOT.r; f.da(null, new T.CylinderGeometry(R * .93, R, u(.18), 26).translate(0, u(.13), 0), TURCHESE, { ao: .7,
   su: 1.05 }); f.cil(mat(0, .05, 0), R * 1.02, R * 1.02, u(.06), 26, NOTTE); f.da(mat(0, u(.22), 0), palla(R * .88, u(.1), R * .88, 24, 10), BIANCO, {
     ao: .9 }); f.cil(mat(0, u(.31), 0), .13, .11, .07, 14, GIALLO);
 for (const s of [-1, 1]) { f.da(mat(R * .62, u(.265), s * R * .33), palla(.14, .15, .14, 14, 10), BIANCO); f.da(mat(R * .74, u(.29), s * R * .33), palla(.07,
   .09, .08, 12, 9), NOTTE); } const m = new T.Mesh(f.geo(), W.mat.lucido); m.castShadow = m.receiveShadow = true; g.add(m); W.S.add(g);
 const b = new Fab; b.cil(null, .1, .1, .1, 10, NOTTE); for (let i = 0; i < 9; i++) b.box(mat(0, .01, 0, i * TAU / 9).multiply(mat(.17, 0, 0)), .22, .05,
   .045, col('#ffb21a'), { ao: .9 }); const spazzole = [-1, 1].map(s => { const q = new T.Mesh(b.geo(), W.mat.lucido); q.position.set(R * .66, .03, s * R *
     .72); q.castShadow = true; g.add(q); return q; });
 return { g, spazzole };
}
// --- la scia bagnata: una striscia lunga quanto dice la regola (`ASCIUGA` secondi) che passa dove è passato il robot
const PASSI = 24, TRAVERSO = [-1, -.72, 0, .72, 1], VELO = [0, .9, 1, .9, 0]; class Scia {
 constructor(W) {
  const n = PASSI + 1, L = TRAVERSO.length, c = [], ix = []; this.p = new Float32Array(n * L * 3); for (let i = 0; i < n; i++) { const k = Math.min(1,
    i / 2) * smooth((PASSI - i) / (PASSI * .57)); TRAVERSO.forEach((_, j) => { c.push(1, 1, 1, k * VELO[j]); if (i && j) { const o = i * L + j; ix.push(o -
      L - 1, o - L, o - 1, o - 1, o - L, o); } }); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(
    Array.from({ length: n * L * 3 }, (_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 4)); g.setIndex(ix);
  this.m = new T.Mesh(g, new T.MeshBasicMaterial({ color: '#2f6fc4', vertexColors: true, transparent: true, opacity: .82, depthWrite: false,
    side: T.DoubleSide })); Object.assign(this.m, { renderOrder: 1, frustumCulled: false }); W.S.add(this.m);
 }
 stendi(t) { const { p } = this, w = REGOLE.SCIA / PX * 1.12; let o = 0; for (let i = 0; i <= PASSI; i++) { const q = REGOLE.robot(t - i / PASSI *
   REGOLE.ASCIUGA), l = Math.hypot(q.vx, q.vy) || 1; for (const v of TRAVERSO) { p[o++] = q.x / PX - q.vy / l * w * v; p[o++] = .014; p[o++] = q.y / PX +
     q.vx / l * w * v; } } this.m.geometry.attributes.position.needsUpdate = true; }
}
// --- la piramide di pelati da ottocento grammi, sette piani
function piramide(W) {
 const f = new Fab, r = LARGO, h = u(.118), R = col('#e2322c'), C = mat(0, -h / 2, 0), su = (...q) => C.clone().multiply(mat(...q)); f.cil(C, r, r, h, 10, R,
   { ao: .72, su: 1.02 }); f.cil(su(0, h * .26, 0), r * 1.015, r * 1.015, h * .46, 10, col('#fff4df'), { ao: .97, tappo: false });
 for (const [y, x] of [[h, 0], [0, Math.PI]]) f.da(su(0, y, 0, 0, x), new T.CircleGeometry(r * .96, 10).rotateX(-Math.PI / 2).translate(0, .012, 0), ACCIAIO);
   for (let i = 0; i < 3; i++) f.da(su(Math.cos(i * TAU / 3) * r * 1.03, h * .49, Math.sin(i * TAU / 3) * r * 1.03, Math.PI / 2 - i * TAU / 3),
     new T.CircleGeometry(h * .16, 7), R);
 const l = appoggia(W, f.geo(), W.mat.lucido, LATTINE.map((o, i) => ({ ...pelato(i, null), c: o.k % 3 ? '#ffffff' : '#e9f4e4' })), true); saltabili(l, 3);
   return l[0].m;
}
function prepara(W) {
 const lampo = new T.Mesh(new T.PlaneGeometry(u(.36), u(.2)), new T.MeshBasicMaterial({ color: '#5fd6ff' })); lampo.position.set(BANCO.x - u(.08), u(.85) + u(
   .41), BANCO.z + u(.17)); lampo.rotation.x = -.42; W.S.add(lampo);
 W.mosse = { sbarra: sbarra(W), tappeto: tappeto(W), robot: robot(W), scia: new Scia(W), pelati: piramide(W), lampo, corre: 0, crollati: null };
}
// Quanto è alzata la sbarra, da 0 a 1, `s` secondi dopo che la cassa ha suonato; un piccolo rimbalzo quando arriva in cima.
const alzata = s => { if (s == null) return 0; const k = clamp((s - APRE.alza) / (APRE.finita - APRE.alza), 0, 1); return smooth(k) + (k > .8 ? .05 *
  Math.sin((k - .8) * 5 * Math.PI) : 0); };
function muovi(W, g, dt, t, app) {
 const m = W.mosse, s = g.apre, scossa = g.spinta != null ? Math.sin(g.spinta * 26) * Math.exp(-g.spinta * 4) * .16 : 0; m.sbarra.rotation.set(0, scossa,
   -ALZATA * alzata(s));
 // il nastro parte piano e poi tiene il passo
 const v = s == null ? 0 : smooth((s - APRE.parte) / 1.1); m.corre = v; if (dt > 0) m.tappeto.offset.y = (m.tappeto.offset.y - dt * v * 2.6 / 1.1) % 1;
 m.lampo.material.color.set('#5fd6ff'); if (s != null && s < 2.4) m.lampo.material.color.lerp(LAMPO, smooth(s / .1) * smooth((2.4 - s) / .5) * (.72 + .28 *
   Math.cos(s * 9))).multiplyScalar(1.15);
 const o = g.robot; if (o) { const a = m.robot.g; a.position.set(o.x, .015 * Math.sin(t * 9), o.z); a.rotation.y = -o.a; m.robot.spazzole.forEach((q, i) => {
   q.rotation.y = t * (i ? 7 : -7); }); m.scia.stendi(g.t); }
 // la piramide: ferma finché non comincia l'ultimo giro, poi finché l'ultimo barattolo non si è fermato
 const c = g.crollo; if (c == null) { if (m.crollati !== null) posa(m, null); } else if (m.crollati !== FINE) { posa(m, Math.min(c, FINE)); if (dt > 0 && c >
   .2 && c < 1.3 && Math.random() < dt * 9) app.nuvola(PIRAMIDE.x + (Math.random() - .5) * 2, .2, PIRAMIDE.z + (Math.random() - .5) * 2, 0, 0, .25, .5); }
}
const P = {}; function posa(m, s) { LATTINE.forEach((_, i) => { if (s !== null && m.crollati !== null && !CADUTA[i]) return; pelato(i, s, P);
  m.pelati.setMatrixAt(i, M.compose(V.set(P.x, P.y, P.z), Q.setFromEuler(E.set(P.giu, P.a, 0)), S1)); }); m.pelati.instanceMatrix.needsUpdate = true;
    m.crollati = s; }
function nuova(W) { const m = W.mosse; m.crollati = -1; posa(m, null); m.tappeto.offset.y = 0; }
return { prepara, alzata, muovi, nuova };
})();

B.mondo = (() => {
const { Fab, col, mat, semina, caso } = A.fab;
const { TAU, tubo, mattone, palla } = A.forme;
const { cordoli, appoggia } = A.cordoli;
const { lerp } = A.base;
const { materialeBolle } = A.vetro;
const { spezza, zonaDi, saltabili } = A.celle;
const { metri: u, SALA, SCAFFALI, FRUTTA, BILANCIA, CARRELLI, CASSE, CESTINI, GIOSTRA, RAZZO, GELATO, PIRAMIDE, ANGURIE, ACQUA, CESTONE, FIORI, SECCHIO,
  NASTRO, altoNastro, SALSA, contorno, CARTONE, STESO, CASSETTA, BANCO, PIANTE, CESTE, PANE, VASCHE, FREDDO, SBARRA } = B.pista;
const Arte = B.arte;
const { posaCordoli } = B.cordoli;
const { prepara } = B.mosse;
const { scala, su, tonda, BIANCO, NOTTE, ACCIAIO, TURCHESE, ROSSO, GIALLO, LEGNO, MARCHE, ORTO, CORSIE, Merce, riempi, carrello, FORME } = B.pezzi;
// Tutto ciò che sta fermo: il pavimento con la strada, gli scaffali pieni, i banchi freddi, il pane, l'ortofrutta, le casse, il nastro lungo della scorciatoia
// e le cose grandi, una per curva. Tutto è in scala: `u(...)` riceve metri veri. Le cose alte stanno dietro o di lato; davanti alla strada solo cose basse.
function conVelo(W, m) { const K = Arte.VELO, un = W.velo ??= { velo: { value: Arte.velo() }, vk: { value: new T.Vector4(K.x0, K.z0, 1 / (K.x1 - K.x0), 1 / (
  K.z1 - K.z0)) } };
 m.onBeforeCompile = s => { Object.assign(s.uniforms, un); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvP=(modelMatrix*vec4(position,1.)).xyz;');
  s.fragmentShader = 'varying vec3 vP;uniform sampler2D velo;uniform vec4 vk;\n' + s.fragmentShader.replace('#include <color_fragment>',
    `#include <color_fragment>
  {vec2 q=(vP.xz-vk.xy)*vk.zw;if(q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){vec4 v=texture2D(velo,vec2(q.x,1.-q.y));vec3 c=pow(v.rgb/max(v.a,.004),vec3(2.2));diffuseColor.rgb=mix(diffuseColor.rgb,c,v.a);}}`); }; return m; }
function costruisci(W) {
 const c = { W, S: W.S, FO: W.FO, FL: W.FL, FC: W.FC, FN: W.FN, metti: W.metti, me: new Merce }; W.mat.cromo.roughness = .2; W.mat.lucido.roughness = .26;
   semina(61);
 sala(c); scaffali(c); freddo(c); magazzino(c); congelatori(c); pane(c); frutta(c); casse(c); nastro(c); vetrata(c); gomme(c); razzo(c); gelato(c); piramide(
   c); salsa(c); piccole(c); prepara(W); c.me.posa(W); W.merce = c.me.n;
 const sponde = posaCordoli().pezzi, forme = {}; for (const o of sponde) { const f = FORME[o.tipo]; o.tipo += zonaDi(o); forme[o.tipo] ??= f; }
 cordoli(W, sponde, forme, new T.MeshStandardMaterial({ vertexColors: true, roughness: .22, metalness: .02 }), '#ffd7d2'); saltabili(sponde); spezza(W);
}
function sala({ FO, W, metti }) {
 const t = Arte.pavimento(), L = 94, Q = 72, k = u(.6) * 4, g = new T.PlaneGeometry(L, Q).rotateX(-Math.PI / 2).translate(38, 0, 27); t.repeat.set(L / k,
   Q / k); t.offset.set(.13, .21);
 metti(g, conVelo(W, new T.MeshPhysicalMaterial({ map: t, roughness: .46, metalness: 0, clearcoat: .3, clearcoatRoughness: .22, envMapIntensity: .34 })), {
   ombra: false }).receiveShadow = true;
 const C = col('#eef1ea'); for (const [m, l] of [[mat((SALA.x0 + SALA.x1) / 2, 0, -.3), SALA.x1 + 1.2], [mat(-.3, 0, SALA.fondo / 2 - .6, Math.PI / 2),
   SALA.fondo]]) { FO.box(m, l, SALA.alta, .6, C, { ao: .72 }); FO.box(su(m, 0, 0, .02), l, u(.12), .64, NOTTE); FO.box(su(m, 0, SALA.alta - .9, .02), l, .5,
     .66, TURCHESE); FO.box(su(m, 0, SALA.alta, 0), l + .1, .14, .8, BIANCO); }
}
// Uno scaffale a due facce, alto un metro più la merce: zoccolo, tre ripiani con il bordo del prezzo, le testate con un disegno.
function scaffali({ FO, FL, me }) {
 SCAFFALI.forEach((s, k) => { const L = s.a - s.da, m = mat(s.x, 0, s.da), h = u(1), TESTA = [TURCHESE, col('#e8553a'), col('#3b7fd0'), col('#f0a020'), col(
   '#5aa845')][k], w = s.w, Y = [u(.14), u(.43), u(.72)];
  const tipi = CORSIE[k]; me.zona = 'corsia' + k; FO.box(su(m, 0, 0, L / 2), w, u(.12), L, NOTTE, { ao: .7 }); FO.box(su(m, 0, u(.12), L / 2), u(.05), h - u(
    .12), L - .2, col('#cfd6d2'), { ao: .6 });
  for (const y of [...Y, h]) { const W1 = y === h ? w - .08 : w - .04; FO.box(su(m, 0, y - .07, L / 2), W1, .07, L - .2, BIANCO, { ao: .85 }); for (
    const d of [-1, 1]) FL.box(su(m, d * W1 / 2, y - .1, L / 2), .03, u(.045), L - .2, GIALLO, { ao: .95 }); }
  for (const z of [.05, L - .05]) FL.box(su(m, 0, 0, z), w + .04, h + u(.05), .1, TESTA, { ao: .66 });
  { const q = su(m, 0, h * .52, L + .01), R = Math.min(.78, w * .31); FL.cil(su(q, 0, 0, 0, 0, Math.PI / 2), R, R, .03, 26, BIANCO, { ao: 1 }); disegno(FL, q,
    R, k, TESTA); }
  for (const d of [-1, 1]) { const x = s.x + d * (w / 2 - .06); Y.forEach((y, r) => riempi(me, { x, y, z: s.da + .16, a: Math.PI / 2, dentro: d > 0 ?
    Math.PI : 0, L: L - .32, prof: 9, file: r ? 1 : 2, alto: u(.27), primo: k * 11 + r * 5 + (d > 0) * 3, tipi })); riempi(me, { x, y: h, z: s.da + .16,
      a: Math.PI / 2, dentro: d > 0 ? Math.PI : 0, L: L - .32, prof: w / 2 - .14, primo: k * 3 + (d > 0) * 2, tipi }); } });
}
function disegno(FL, q, R, k, C) {
 if (k === 0) FL.da(su(q, 0, 0, .05), palla(R * .36, R * .5, .03, 14, 8).translate(0, -R * .12, 0), C);
 else if (k === 1) for (let i = 0; i < 5; i++) FL.prisma(su(q, 0, 0, .04, 0, 0, i * TAU / 5), [[-R * .2, R * .12], [R * .2, R * .12], [0, R * .7]], .03, C);
 else if (k === 2) { FL.da(su(q, -R * .08, 0, .05), palla(R * .5, R * .3, .03, 16, 8), C); FL.prisma(su(q, R * .5, 0, .04), [[-.12 * R, 0], [R * .24, -R *
   .28], [R * .24, R * .28]], .03, C); }
 else if (k === 3) { for (const e of [-1, 1]) FL.da(su(q, e * R * .24, -R * .16, .05), palla(R * .26, R * .26, .03, 12, 8), C); FL.prisma(su(q, 0, 0, .04), [[
   -.03, 0], [.03, 0], [R * .16, R * .5], [R * .08, R * .52]], .03, C); }
 else { for (let i = 0; i < 6; i++) FL.da(su(q, Math.cos(i * TAU / 6) * R * .36, Math.sin(i * TAU / 6) * R * .36, .05), palla(R * .2, R * .2, .03, 10, 6), C);
   FL.da(su(q, 0, 0, .07), palla(R * .18, R * .18, .03, 10, 6), GIALLO); }
}
// I banchi freddi lungo le due pareti: alti due metri, cinque ripiani illuminati, quelli in basso più profondi. Latte, succhi, yogurt, formaggi.
function murale({ FO, FL, FN, me }, x, z, a, n, tinta, primo) {
 const L = n * u(1.25), m = mat(x, 0, z, a), P = u(.88), R = [[.22, .8], [.56, .56], [.86, .5], [1.16, .46], [1.46, .42]].map(([y, p]) => [u(y), u(p)]), ux =
   Math.cos(a), uz = -Math.sin(a), vx = Math.sin(a), vz = Math.cos(a);
 FO.box(su(m, 0, 0, -P / 2 + .12), L, u(2.02), .24, col('#e4ebee'), { ao: .7 }); FL.box(su(m, 0, 0, 0), L, u(.2), P, BIANCO, { ao: .6 }); FL.box(su(m, 0, u(
   .06), P / 2 - .02), L, u(.1), .06, tinta); FL.box(su(m, 0, u(1.86), -P / 2 + u(.24)), L + .04, u(.2), u(.5), tinta, { ao: .9 }); FN.box(su(m, 0, u(1.84),
     -P / 2 + u(.26)), L - .1, .04, u(.36), col('#eafaff', 1.05));
 for (const s of [-1, 1]) FL.prisma(su(m, s * (L / 2 + .04), 0, 0, -Math.PI / 2), [[-P / 2, 0], [P / 2, 0], [P / 2, u(2.06)], [P / 2 - u(.52), u(2.06)], [
   -P / 2, u(.5)]], .08, tinta, { ao: .7 });
 R.forEach(([y, p], r) => { const f = -P / 2 + .12 + p; FL.box(su(m, 0, y - .06, -P / 2 + .12 + p / 2), L - .06, .06, p, BIANCO, { ao: .9 }); FL.box(su(m, 0,
   y - .09, f), L - .06, u(.04), .03, r % 2 ? BIANCO : col('#ffe28a')); FN.box(su(m, 0, y - .11, f - .05), L - .1, .03, .08, col('#e2f6ff'));
  const o = -L / 2 + .1, X = x + ux * o + vx * (f - .06), Z = z + uz * o + vz * (f - .06); riempi(me, { x: X, y, z: Z, a: -a, dentro: -a - Math.PI / 2, L: L -
    .2, prof: p - .1, file: [4, 2, 2, 1, 1][r], primo: primo + r * 7, tipi: r < 2 ? ['latte', 'yogurt', 'latte', 'bottiglia'] : ['yogurt', 'formaggio',
      'vasetto', 'latte', 'yogurt'], alto: r ? u(.27) : u(.33) }); });
}
function freddo(c) { c.me.zona = 'fondo'; murale(c, 15.4, 1.25, 0, 6, col('#2f7fd6'), 1); [31.4, 17].forEach((z, i) => { c.me.zona = 'parete' + i; murale(c,
  1.25, z + .1, Math.PI / 2, i ? 5 : 4, col('#16a6bd'), 4 + i * 9); }); }
// Dietro la parete di sinistra c'è il magazzino: pavimento scuro, bancali da 1,20 per 80 e scatoloni.
const bancale = (FO, m) => { for (let i = 0; i < 7; i++) FO.box(su(m, -u(.55) + i * u(.183), u(.1), 0), u(.1), u(.022), u(.8), LEGNO); for (const s of [-1, 0,
  1]) FO.box(su(m, 0, 0, s * u(.35)), u(1.2), u(.1), u(.1), scala(LEGNO, .7)); };
function magazzino({ FO }) {
 FO.box(mat(-7.6, -.02, 27), 13.8, .04, 76, col('#4a5568'), { su: 1 }); const K = col('#c8965a'); for (const [x, z, n] of [[-3, 3.4, 11], [-6.9, 5, 8], [-3.1,
   8.2, 6], [-3, 13.6, 12], [-7, 15.4, 9], [-3.2, 18.4, 7], [-3, 24.4, 12], [-6.8, 26.4, 6], [-3.1, 29.6, 9], [-3.1, 35.2, 11], [-7, 37, 8], [-3, 40.4, 6], [
     -3.1, 46, 12]]) { const m = mat(x, 0, z, Math.PI / 2 + (caso() - .5) * .14); bancale(FO, m);
  for (let i = 0; i < n; i++) { const p = i % 4, y = u(.125) + (i >> 2) * u(.36), q = su(m, (p % 2 - .5) * u(.59), y, ((p >> 1) - .5) * u(.39), (caso() -
    .5) * .06); FO.box(q, u(.57), u(.35), u(.37), scala(K, .86 + caso() * .24), { ao: .7 }); FO.box(su(q, 0, u(.35), 0), u(.05), .008, u(.37), col('#efd6a6'),
      { ao: 1 }); } }
}
// Le vasche dei surgelati davanti alla strada: due metri per novantacinque, alte ottanta centimetri, piene di scatole.
function congelatori({ FO, FL, FN, me }) {
 const l = u(2.1), w = u(.95), h = u(.8), n = 10; for (let i = 0; i < n; i++) { me.zona = 'vasche' + (i / 4 | 0); const X = 9.8 + i * (l + .12), m = mat(X, 0,
   49.35), B = u(.07); FO.box(m, l, u(.1), w, NOTTE); for (const d of [-1, 1]) { FL.box(su(m, 0, u(.1), d * (w / 2 - B / 2)), l, h - u(.1), B, BIANCO, {
     ao: .62 }); FL.box(su(m, d * (l / 2 - B / 2), u(.1), 0), B, h - u(.1), w - 2 * B, BIANCO, { ao: .62 }); FL.box(su(m, 0, u(.34), d * w / 2), l, u(.09),
       .03, col('#2f8fd0')); FL.box(su(m, 0, h, d * (w / 2 - B / 2)), l, u(.025), B, ACCIAIO); FL.box(su(m, d * (l / 2 - B / 2), h, 0), B, u(.025), w,
         ACCIAIO); }
  FN.box(su(m, 0, h - u(.24), 0), l - 2 * B, .02, w - 2 * B, col('#d5f1ff', .85)); const c0 = -l / 2 + B + .06, nx = Math.floor((l - 2 * B - .1) / u(.19)),
    nz = Math.floor((w - 2 * B - .1) / u(.26)); for (let a = 0; a < nx; a++) { const c = MARCHE[((a / 3 | 0) * 5 + i * 7) % MARCHE.length]; for (let b = 0;
      b < nz; b++) for (let s = 0, S = 1 + (caso() * 2.6 | 0); s < S; s++) me.metti('gelo', X + c0 + (a + .5) * u(.19), h - u(.23) + s * u(.047), 49.35 -
        w / 2 + B + .06 + (b + .5) * u(.26), (caso() - .5) * .14, b % 2 ? c : MARCHE[((a / 3 | 0) * 5 + i * 7 + 3) % MARCHE.length]); } }
}
// Il banco del pane, caldo, dietro la partenza: ceste con filoni, pagnotte, cornetti e ciambelle; dietro lo scaffale di legno e la tenda a righe.
function pane({ FO, FL }) {
 const { x0: X0, x1: X1 } = PANE, L = X1 - X0, m = mat((X0 + X1) / 2, 0, 1.25), h = u(.82), CR = col('#e79a45'), CH = col('#ffc977'), n = 15; FO.box(m, L, h,
   u(.8), scala(LEGNO, .84), { ao: .6 }); FO.box(su(m, 0, h, 0), L + .1, u(.03), u(.86), LEGNO); for (let i = 0; i < 18; i++) FO.box(su(m, -L / 2 + (i + .5) *
     L / 18, u(.08), u(.41)), L / 18 - .12, h - u(.16), .05, scala(LEGNO, .97), { ao: .75 });
 const filone = q => FO.da(q, new T.CapsuleGeometry(u(.032), u(.46), 4, 8), caso() < .5 ? CR : CH, { ao: .8, su: 1.15 }), cornetto = q => FO.da(q,
   new T.TorusGeometry(u(.045), u(.025), 7, 11, Math.PI * 1.25).rotateX(-Math.PI / 2), caso() < .5 ? CR : CH, { ao: .8, su: 1.15 });
 for (let i = 0; i < n; i++) { const c = su(m, -L / 2 + (i + .5) * L / n, h + u(.03), u(.05)), giro = i % 5; FO.da(c, new T.CylinderGeometry(u(.27), u(.23),
   u(.12), 16, 1, true).translate(0, u(.06), 0), col('#a86a35'), { ao: .7 }); FO.cil(c, u(.23), u(.23), u(.05), 16, col('#7c4a22'));
  if (giro === 0) for (let k = 0; k < 12; k++) filone(su(c, (k % 6 - 2.5) * u(.066), u(.12) + (k / 6 | 0) * u(.05), 0, 0, 1.4 + (caso() - .5) * .14, (caso() -
    .5) * .1)); else if (giro === 1) for (let k = 0; k < 7; k++) { const a = k * 1.05, r = k < 6 ? u(.15) : 0; FO.da(su(c, Math.cos(a) * r, u(.11) + (k > 5) *
      u(.07), Math.sin(a) * r, caso() * 3), palla(u(.09), u(.06), u(.075), 12, 8), (x, y) => y > u(.03) ? CH : CR, { ao: .7, su: 1.12 }); }
  else if (giro === 2) for (let k = 0; k < 16; k++) cornetto(su(c, (k % 4 - 1.5) * u(.105), u(.09) + (k % 3) * u(.022), ((k >> 2) - 1.5) * u(.1), caso() *
    6)); else if (giro === 3) for (let k = 0; k < 14; k++) { const a = k * 2.4, r = u(.06) * Math.sqrt(k), y = u(.085) + (k < 5) * u(.05); FO.da(su(c,
      Math.cos(a) * r, y, Math.sin(a) * r), new T.TorusGeometry(u(.034), u(.02), 8, 14).rotateX(Math.PI / 2), CR, { ao: .8 }); FL.da(su(c, Math.cos(a) * r,
        y + u(.009), Math.sin(a) * r), new T.TorusGeometry(u(.034), u(.0165), 7, 14).rotateX(Math.PI / 2), [col('#ff7fa6'), col('#7a4426'), BIANCO][k % 3]); }
  else for (let k = 0; k < 9; k++) FO.da(su(c, (k % 3 - 1) * u(.14), u(.1) + (k % 2) * u(.012), ((k / 3 | 0) - 1) * u(.13), caso() * .4), mattone(u(.12), u(
    .1), u(.07), u(.03), u(.018)), k % 2 ? CR : CH, { ao: .75, su: 1.12 }); }
 for (const [y, z] of [[1.22, -.26], [1.56, -.3]]) { FO.box(su(m, 0, u(y), u(z)), L, u(.03), u(.3), scala(LEGNO, .95)); for (let i = 0; i < 74; i++) if (caso(
   ) < .93) FO.da(su(m, -L / 2 + (i + .5) * L / 74, u(y + .08), u(z), (caso() - .5) * .2), palla(u(.045), u(.05), u(.12), 9, 6), i % 9 < 5 ? CR : CH, {
     ao: .7, su: 1.15 }); } for (const s of [-1, -.33, .33, 1]) FO.box(su(m, s * (L / 2 - .1), h, u(-.3)), u(.05), u(1.1), u(.3), scala(LEGNO, .72));
 for (let i = 0; i < 30; i++) FO.prisma(su(m, -L / 2 + L / 60 + i * L / 30, u(2.1), u(-.1), Math.PI / 2), [[-.95, -.62], [-.95, -.86], [-.88, -.86], [.85, 0],
   [.85, .08], [-.95, -.54]], L / 30, i % 2 ? col('#f7f2e6') : col('#d8412f'), { ao: .88 });
 // le ceste alte con i filoni in piedi, accanto al banco
 for (const o of CESTE) { const c = mat(o.x, 0, o.z); FO.da(c, new T.CylinderGeometry(u(.24), u(.19), u(.55), 16, 3, true).translate(0, u(.275), 0), col(
   '#b87a3e'), { ao: .65 }); for (const y of [.18, .36, .54]) FO.da(su(c, 0, u(y), 0), new T.TorusGeometry(u(.2 + y * .08), u(.012), 5, 18).rotateX(
     Math.PI / 2), scala(LEGNO, .7)); for (let k = 0; k < 15; k++) { const a = k * 2.4, r = u(.045) * Math.sqrt(k); filone(su(c, Math.cos(a) * r, u(.5 + caso(
       ) * .08), Math.sin(a) * r, 0, Math.sin(a) * .16, -Math.cos(a) * .16)); } }
}
// L'ortofrutta: quattro banchi di legno con quattro cassette ciascuno, inclinate verso chi guarda.
function frutta({ FO, FL, FC, me }) {
 me.zona = 'frutta'; const Q = [['mela', 'pesca', 'arancia', 'limone'], ['pomodoro', 'peperone', 'zucchina', 'melanzana'], ['verde', 'kiwi', 'mela',
   'prugna'], ['arancia', 'limone', 'cipolla', 'pomodoro']]; FRUTTA.forEach((o, i) => { const m = mat(o.x, 0, o.z), l = u(1.16), w = u(1.1); for (const x of [
     -1, 1]) for (const z of [-1, 1]) FO.box(su(m, x * (l / 2 - .1), 0, z * (w / 2 - .1)), u(.06), u(z < 0 ? .72 : .5), u(.06), scala(LEGNO, .7)); FO.box(su(
       m, 0, u(.12), 0), l - .1, u(.03), w - .1, scala(LEGNO, .6)); const T0 = su(m, 0, u(.6), 0, 0, .19); FO.box(su(T0, 0, -u(.03), 0), l, u(.03), w, scala(
         LEGNO, .85));
  for (let k = 0; k < 4; k++) { const cx = (k % 2 - .5) * u(.58), cz = ((k >> 1) - .5) * u(.55), a = u(.55), b = u(.52), h = u(.11), t = u(.014), q = su(T0,
    cx, 0, cz), { passo, forma, tinte } = ORTO[Q[i][k]]; for (const s of [-1, 1]) for (const y of [.004, .06]) { FO.box(su(q, 0, u(y), s * (b / 2 - t / 2)),
      a, u(.045), t, scala(LEGNO, 1 + caso() * .15), { ao: .8 }); FO.box(su(q, s * (a / 2 - t / 2), u(y), 0), t, u(.045), b, scala(LEGNO, 1 + caso() * .15), {
        ao: .8 }); } FO.box(q, a - 2 * t, h * .62, b - 2 * t, scala(col(tinte[0]), .5), { su: 1, ao: 1 });
   const lungo = { zucchina: 2.4, melanzana: 1.75, limone: 1.15, peperone: 1.15 }[Q[i][k]] || 1, nx = Math.floor((a - .1) / passo), nz = Math.floor((b -
     .1) / (passo * lungo)), v = new T.Vector3; for (let s = 0; s < 2; s++) for (let x = 0; x < nx - s; x++) for (let z = 0; z < nz - s; z++) { if (s ? caso(
       ) < .1 : x > 0 && x < nx - 1 && z > 0 && z < nz - 1) continue; v.set((x - (nx - s - 1) / 2) * passo, h * .66 + s * passo * .62, (z - (nz - s -
         1) / 2) * passo * lungo).applyMatrix4(q); const g = .95 + caso() * .1; me.metti('frutto', v.x, v.y, v.z, lungo > 1.1 ? (caso() - .5) * .3 : 0, tinte[
           caso() * 3 | 0], forma.map(q => q * g)); } } });
 const b = mat(BILANCIA.x, 0, BILANCIA.z); FL.box(b, u(.42), u(.78), u(.42), col('#7f95b4'), { ao: .7 }); FO.box(su(b, 0, u(.8), .03), u(.36), u(.025), u(
   .32), col('#a9b4c0')); FL.box(su(b, 0, u(.78), -u(.18)), u(.04), u(.42), u(.04), NOTTE); FL.box(su(b, 0, u(1.12), -u(.18), 0, -.35), u(.28), u(.19), u(
     .04), NOTTE); FL.box(su(b, 0, u(1.14), -u(.155), 0, -.35), u(.23), u(.14), .03, col('#8ff0c8'));
 // le angurie, nel cassone di legno all'angolo
 { const m = mat(ANGURIE.x, 0, ANGURIE.z), l = ANGURIE.l, w = ANGURIE.w; bancale(FO, m); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { FO.box(su(m,
   0, u(.13 + i * .13), s * (w / 2 - .04)), l, u(.11), .08, scala(LEGNO, .92 + caso() * .2), { ao: .8 }); FO.box(su(m, s * (l / 2 - .04), u(.13 + i * .13),
     0), .08, u(.11), w, scala(LEGNO, .92 + caso() * .2), { ao: .8 }); } FO.box(su(m, 0, u(.13), 0), l - .2, u(.26), w - .2, scala(LEGNO, .4)); const A = col(
       '#1f6b2f'), B = col('#69b850'); for (let i = 0; i < 17; i++) { const s = i > 11, k = s ? i - 12 : i, x = s ? (k - 2) * u(.24) : (k % 4 - 1.5) * u(
         .285), z = s ? (k % 2 - .5) * u(.2) : ((k >> 2) - 1) * u(.255); FL.da(su(m, x, u(s ? .62 : .46), z, i * 1.7, 0, .3), palla(u(.135), u(.125), u(.15),
           14, 9), (a, b, c) => Math.sin(Math.atan2(b, a) * 9 + c * 3) > .2 ? A : B, { ao: .65, su: 1.12 }); } }
}
// Le casse con il nastro, la merce di chi sta pagando, lo schermo, il lampioncino spento e i dolci davanti.
function casse({ FO, FL, FC, FN, me }) {
 const h = u(.85); me.zona = 'casse'; CASSE.forEach((o, k) => { const L = o.a - o.da, m = mat(o.x, 0, o.da), W1 = u(1.02); FL.box(su(m, 0, 0, L / 2), W1, h,
   L, BIANCO, { ao: .62 }); FO.box(su(m, 0, .01, L / 2), W1 + .04, u(.1), L + .04, NOTTE); FL.box(su(m, 0, u(.52), L / 2), W1 + .03, u(.07), L + .03,
     TURCHESE); FO.box(su(m, -u(.2), h, 1.8), u(.48), .03, 3.3, col('#2a3340')); for (const d of [-1, 1]) FC.box(su(m, -u(.2) + d * u(.255), h, 1.8), .05,
       .07, 3.3, ACCIAIO);
  FC.box(su(m, -u(.2), h, 4.4), u(.46), .04, 1.7, ACCIAIO); FL.box(su(m, u(.3), h, 3.9), u(.34), u(.12), u(.34), NOTTE); FL.box(su(m, u(.3), h + u(.12),
    3.72), u(.04), u(.16), u(.04), NOTTE); FL.box(su(m, u(.3), h + u(.26), 3.72, 0, -.35), u(.36), u(.24), u(.035), NOTTE); FN.box(su(m, u(.3), h + u(.275),
      3.78, 0, -.35), u(.31), u(.19), .02, col('#5fd6ff', .7)); for (let i = 0; i < 12; i++) FL.box(su(m, u(.22 + i % 3 * .05), h + u(.12), 3.95 + (
        i / 3 | 0) * .11), u(.036), .03, .075, i === 11 ? col('#41c46a') : BIANCO);
  FL.cil(su(m, u(.44), 0, .3), .05, .05, u(1.75), 8, ACCIAIO); tonda(FL, su(m, u(.44), u(1.82), .3), u(.09), [col('#ffb21a'), col('#e8372f')][k], 14); [[
    'latte', .5], ['bottiglia', .85], ['cereali', 1.15], ['yogurt', 1.5], ['busta', 1.8], ['lattina', 2.1], ['biscotti', 2.45], ['vasetto', 2.8], ['latte',
      3.05]].forEach(([t, z], i) => me.metti(t, o.x - u(.2) + (caso() - .5) * u(.2), h + .03, o.da + z, caso() * 3, MARCHE[(i * 5 + k * 3) % MARCHE.length]));
  for (let r = 0; r < 4; r++) { FL.box(su(m, 0, u(.14 + r * .16), L + .12), W1 - .1, .04, .26, BIANCO); for (let i = 0; i < 15; i++) FL.box(su(m, -W1 / 2 +
    .16 + i * (W1 - .32) / 14, u(.155 + r * .16), L + .12), .13, u(.09), .16, col(MARCHE[((i / 3 | 0) * 5 + r * 3 + k * 2) % MARCHE.length]), { ao: .85 });
      } });
 const c = mat(CESTINI.x, 0, CESTINI.z); for (const [x, n] of [[-.62, 7], [.62, 5]]) for (let i = 0; i < n; i++) FL.da(su(c, x, i * u(.075), 0), mattone(u(
   .44), u(.3), u(.17), u(.05), .02), scala(ROSSO, .84 + i * .035), { ao: .8 }); for (const [x, n] of [[-.62, 7], [.62, 5]]) { FO.box(su(c, x, n * u(.075) +
     u(.096), 0), u(.38), .015, u(.24), col('#7a1512')); FL.da(su(c, x, n * u(.075) + u(.1), 0), new T.TorusGeometry(u(.15), .03, 6, 14, Math.PI), NOTTE); }
}
// Il nastro lungo della cassa: la scorciatoia. Due rampe zebrate e le sponde di metallo; il tappeto che scorre e la sbarra stanno in `mosse.js`.
function nastro({ FO, FL, FC, metti }) {
 const { x, z0, z1, w, alto, rampa } = NASTRO, S = new Fab, n = 60, G = col('#ffc62b'), K = col('#22282f'); for (let i = 0; i < n; i++) { const a = lerp(z0,
   z1, i / n), b = lerp(z0, z1, (i + 1) / n), ya = altoNastro(a) + .02, yb = altoNastro(b) + .02, dentro = a > z0 + rampa - .1 && b < z1 - rampa + .1, c =
     dentro ? K : (Math.floor(i * .9) % 2 ? G : K); S.quad([x - w, ya, a], [x - w, yb, b], [x + w, yb, b], [x + w, ya, a], c);
   for (const s of [-1, 1]) { const X = x + s * (w + .09); FC.quad(...(s > 0 ? [[X, ya + .2, a], [X, yb + .2, b], [X, 0, b], [X, 0, a]] : [[X, 0, a], [X, 0,
     b], [X, yb + .2, b], [X, ya + .2, a]]), scala(ACCIAIO, .8)); FC.quad([X - .09, ya + .2, a], [X - .09, yb + .2, b], [X + .09, yb + .2, b], [X + .09, ya +
       .2, a], ACCIAIO); } }
 metti(S.geo(), new T.MeshStandardMaterial({ vertexColors: true, roughness: .5, side: T.DoubleSide })); for (let i = 0; i < 6; i++) FO.box(mat(x, 0, lerp(z0 +
   rampa, z1 - rampa, i / 5)), 1.1, alto - .05, .3, NOTTE);
 const h = u(.85), c = mat(BANCO.x, 0, BANCO.z); FL.box(c, u(.7), h, u(1.9), BIANCO, { ao: .62 }); FO.box(su(c, 0, .01, 0), u(.72), u(.1), u(1.92), NOTTE);
   FL.box(su(c, 0, u(.52), 0), u(.715), u(.07), u(1.915), TURCHESE); FL.box(su(c, -u(.08), h, u(.2)), u(.34), u(.12), u(.36), NOTTE); FL.box(su(c, -u(.08),
     h + u(.12), u(.1)), u(.04), u(.16), u(.04), NOTTE); FL.box(su(c, -u(.08), h + u(.26), u(.1), 0, -.4), u(.42), u(.28), u(.04), NOTTE);
 const b = mat(x + 1.15, 0, SBARRA[0].z); FL.cil(b, .14, .12, u(.42), 12, NOTTE); FO.box(b, .5, .06, .5, NOTTE);
}
// A destra la vetrata con le porte scorrevoli: fuori è giorno. Piante in vaso e il bancale dell'acqua.
function vetrata({ FO, FL, FN, FC, me }) {
 const X = SALA.x1 + .2, H = SALA.alta; FO.box(mat(X + .3, 0, 26), .5, u(.14), 62, NOTTE); for (let i = 0; i < 18; i++) { const z = -4 + i * u(1.4); FC.box(
   mat(X + .3, u(.14), z), .3, H - u(.4), .24, ACCIAIO); FN.box(mat(X + .4, u(.16), z + u(.7)), .05, H - u(.5), u(1.4) - .24, i % 2 ? col('#cfeeff',
     .95) : col('#e4f6ff', .95)); } FO.box(mat(X + .3, H - u(.28), 26), .8, u(.3), 62, TURCHESE);
 PIANTE.forEach((o, i) => { const h = [1.35, 1.1, 1.25][i], m = mat(o.x, 0, o.z); FO.tornio(m, [[u(.13), 0], [u(.145), .05], [u(.19), u(.3)], [u(.21), u(.3)],
   [u(.21), u(.35)], [u(.175), u(.35)]], 18, col('#f4f1ea'), { ao: .65 }); FO.cil(su(m, 0, u(.28), 0), u(.175), u(.175), .06, 14, col('#4a2f1d')); FO.cil(su(
     m, 0, u(.3), 0), .06, .04, u(h * .62), 6, col('#6b4a2a')); for (let i = 0; i < 26; i++) { const a = i * 2.4, y = u(.3 + h * (.36 + .3 * (i / 26))), l =
       u(.42 - .2 * (i / 26)); FL.da(su(m, 0, y, 0, -a, 0, .15 + .75 * (i / 26)), palla(l / 2, .02, u(.045), 9, 4).translate(l / 2 + .05, 0, 0), i % 3 ? col(
         '#3c9a45') : col('#6cc04f'), { ao: .85, su: 1.12 }); } });
 me.zona = 'acqua'; const m = mat(ACQUA.x, 0, ACQUA.z, .08); bancale(FO, m); const v = new T.Vector3; for (let s = 0; s < 3; s++) for (let i = 0; i < 12;
   i++) for (let j = 0; j < 8; j++) { if (s === 2 && i > 7 || s < 2 && i > 0 && i < 11 && j > 0 && j < 6 && !(s === 1 && i > 6)) continue; v.set((i - 5.5) *
     u(.098), u(.124) + s * u(.325), (j - 3.5) * u(.098)).applyMatrix4(m); me.metti('bottiglia', v.x, v.y, v.z, 0, '#6cc4ee'); }
}
// La macchina delle palline sorpresa: dove la mappa mette il giochino rosso.
function gomme({ FL, FC, W, metti }) {
 const m = mat(GIOSTRA.x, 0, GIOSTRA.z), y = u(1.06), R = u(.2); FL.tornio(m, [[u(.19), 0], [u(.2), u(.025)], [u(.06), u(.08)], [u(.05), u(.14)], [u(.05), u(
   .52)], [u(.17), u(.58)], [u(.18), u(.62)], [u(.18), u(.84)], [u(.15), u(.88)]], 26, ROSSO, { ao: .62, su: 1.1 }); FC.tornio(su(m, 0, u(.865), 0), [[u(
     .155), 0], [u(.165), u(.015)], [u(.15), u(.03)]], 26, ACCIAIO); FC.box(su(m, 0, u(.62), u(.165)), u(.14), u(.16), u(.04), ACCIAIO); FL.box(su(m, 0, u(
       .7), u(.19)), u(.07), u(.015), .03, GIALLO);
 const C = ['#ff4d5a', '#ffd23c', '#38b6ff', '#5fd068', '#b06bff', '#ff8c2e', '#ffffff'], L = [], N = 210; for (let i = 0; i < N; i++) { const h = 1 - 2 * (
   i + .5) / N, a = i * 2.39996, r = Math.sqrt(1 - h * h); if (h > .5 + .1 * Math.sin(a * 3)) continue; L.push({ x: m.elements[12] + Math.cos(a) * r * R * .9,
     y: y + h * R * .9, z: m.elements[14] + Math.sin(a) * r * R * .9, c: C[(i * 5 + (i / 7 | 0)) % 7] }); } for (let i = 0; i < 40; i++) { const a = i * 2.4,
       r = Math.sqrt(i / 40) * R * .76; L.push({ x: GIOSTRA.x + Math.cos(a) * r, y: y + R * .46 + .03 * (i % 3), z: GIOSTRA.z + Math.sin(a) * r, c: C[i *
         3 % 7] }); }
 saltabili(appoggia(W, new T.SphereGeometry(u(.03), 7, 5), new T.MeshStandardMaterial({ roughness: .25 }), L, false), 0); metti(new T.SphereGeometry(R * 1.12,
   28, 20).translate(GIOSTRA.x, y, GIOSTRA.z), materialeBolle({ orlo: '#8fc7e6', dentro: '#ffffff', velo: .05, pieno: .5 }), { ombra: false,
     riceve: false }).renderOrder = 4; FL.tornio(su(m, 0, y + R * .96, 0), [[u(.12), 0], [u(.13), u(.012)], [u(.1), u(.05)], [u(.03), u(.075)], [u(.025), u(
       .095)], [.001, u(.12)]], 22, ROSSO, { ao: .8, su: 1.1 });
}
// Il razzo a gettoni: un metro e sessanta, sulla sua pedana.
function razzo({ FL, FC, FO }) {
 const m = mat(RAZZO.x, 0, RAZZO.z, .35); FL.da(m, mattone(u(1.05), u(.72), u(.2), u(.14), .06), col('#2b5fc7'), { ao: .75 }); FL.da(su(m, 0, u(.2), 0),
   mattone(u(.96), u(.63), u(.02), u(.12), .01), GIALLO); FC.cil(su(m, 0, u(.2), 0), u(.05), u(.05), u(.16), 12, ACCIAIO); FL.box(su(m, u(.42), u(.2), u(
     .22)), u(.12), u(.42), u(.12), ROSSO, { ao: .8 }); FC.box(su(m, u(.42), u(.48), u(.285)), u(.07), u(.09), .03, ACCIAIO);
 const r = su(m, 0, u(.36), 0, 0, 0, .12), k = u(.56); FL.tornio(r, [[k * .28, 0], [k * .5, k * .22], [k * .58, k * .75], [k * .5, k * 1.35], [k * .26, k *
   1.85], [.001, k * 2.12]], 26, (x, y) => y > k * 1.5 || y < k * .16 ? ROSSO : Math.abs(y - k * .4) < k * .05 ? col('#38b6ff') : BIANCO, { ao: .82,
     su: 1.08 }); FL.da(su(r, 0, k * 1.04, k * .5), palla(k * .24, k * .24, k * .1, 16, 10), col('#38b6ff')); FL.da(su(r, 0, k * 1.04, k * .515),
       new T.TorusGeometry(k * .25, k * .05, 8, 20), GIALLO); for (let i = 0; i < 3; i++) FL.prisma(su(r, 0, 0, 0, i * TAU / 3 + .5), [[k * .42, k * .12], [
         k * 1.02, -k * .32], [k * 1.02, k * .12], [k * .56, k * .85]], k * .1, ROSSO, { ao: .85 }); void FO;
}
// Il cono gelato da vetrina, alto un metro e settanta.
function gelato({ FL }) {
 const m = mat(GELATO.x, 0, GELATO.z, 0, 0, 0, .68); FL.tornio(m, [[1.15, 0], [1.2, .12], [1.1, .3], [.5, .36]], 24, BIANCO, { ao: .7 }); const A = col(
   '#e2a04a'), B = col('#b8742c'); FL.da(su(m, 0, .3, 0), new T.CylinderGeometry(.92, .3, 2.5, 36, 24, true).translate(0, 1.25, 0), (x, y, z) => { const a =
     Math.atan2(z, x) * 5.73; return Math.abs(Math.sin(a + y * 5)) < .22 || Math.abs(Math.sin(a - y * 5)) < .22 ? B : A; }, { ao: .75, su: 1.1 }); FL.da(su(m,
       0, 2.75, 0, 0, Math.PI / 2), new T.TorusGeometry(.93, .13, 10, 30), A);
 for (const [y, r, c] of [[3.2, 1.02, '#ff8fb4'], [4.35, .86, '#a9ead0'], [5.3, .68, '#fff1cf']]) { tonda(FL, su(m, 0, y, 0), r, col(c), 22, { ao: .74 });
   for (let i = 0; i < 9; i++) { const a = i / 9 * TAU + y; FL.da(su(m, Math.cos(a) * r * .86, y - r * .45 - (i % 3) * .06, Math.sin(a) * r * .86), palla(.24,
     .2, .24, 8, 6), col(c), { ao: .8 }); } } tonda(FL, su(m, .12, 6.05, .1), .2, col('#d8232f'), 14); FL.da(su(m, .1, 6, .1), tubo([[0, .16, 0], [.1, .42,
       -.05], [.26, .56, -.1]], .025, 8, 5), col('#3d6b2c'));
}
// La pedana della piramide di pelati; i barattoli, che all'ultimo giro cadono, stanno in `mosse.js`.
function piramide({ FL }) { FL.da(mat(PIRAMIDE.x, 0, PIRAMIDE.z), mattone(u(.86), u(.86), u(.1), .08, .03), GIALLO, { ao: .8 }); }
// La cassetta di passata caduta, le bottiglie intorno, e il cartone da imballo piegato: chi ci sale salta la macchia.
function salsa({ FO, FL, metti }) {
 const s = new T.Shape, n = 64; for (let i = 0; i <= n; i++) { const q = contorno(i / n * TAU); if (i) s.lineTo(q.x, -q.z); else s.moveTo(q.x, -q.z); }
 metti(new T.ExtrudeGeometry(s, { depth: .01, bevelEnabled: true, bevelThickness: .06, bevelSize: .11, bevelOffset: -.09, bevelSegments: 5,
   curveSegments: 4 }).rotateX(-Math.PI / 2).translate(0, .005, 0), new T.MeshPhysicalMaterial({ color: '#c4200f', roughness: .2, clearcoat: 1,
     clearcoatRoughness: .05, envMapIntensity: 1.1 }), { ombra: false }).receiveShadow = true;
 const V = col('#c9301c'), collo = q => { FL.tornio(q, [[u(.038), 0], [u(.042), .02], [u(.042), u(.16)], [u(.022), u(.21)], [u(.022), u(.25)]], 12, V, {
   ao: .85, su: 1.1 }); FL.cil(su(q, 0, u(.245), 0), u(.025), u(.025), u(.02), 10, GIALLO); }, giu = (x, z, a) => { const q = mat(x, u(.043), z, a, 0,
     Math.PI / 2); collo(q); FL.cil(su(q, 0, u(.045), 0), u(.043), u(.043), u(.075), 12, col('#fff1d0'), { tappo: false }); };
 const o = CASSETTA, k = mat(o.x, 0, o.z, o.a); for (const e of [-1, 1]) { FL.box(su(k, 0, 0, e * u(.145)), u(.4), u(.2), .05, TURCHESE, { ao: .75 }); FL.box(
   su(k, e * u(.195), 0, 0), .05, u(.2), u(.29), TURCHESE, { ao: .75 }); } FL.box(k, u(.38), .05, u(.28), scala(TURCHESE, .6)); for (let i = 0; i < 5;
     i++) collo(su(k, (i % 3 - 1) * u(.11), .05, ((i / 3 | 0) - .5) * u(.12)));
 giu(o.x + .3, o.z + .95, .7); giu(o.x - .25, o.z + 1.5, 2.3); giu(o.x + .15, o.z + 2.05, -.4);
 // il cartone da imballo piegato: la salita finisce dove la mappa fa partire il salto; di fianco due falde aperte fino a terra
 const c = CARTONE, m = mat(c.x, 0, c.z, -c.a), K = col('#cf9a5b'), KS = scala(K, .74), h = c.h, L = c.l, w = c.w / 2, f = c.falda, G = (x, y, z) => {
   const q = new T.Vector3(x, y, z).applyMatrix4(m); return [q.x, q.y, q.z]; }, SU = scala(K, 1.06), GIU = scala(K, .9);
 FO.quad(G(-L, .012, w), G(.06, h, w), G(.06, h, -w), G(-L, .012, -w), GIU, SU); for (const s of [1, -1]) { const A = G(-L, .012, s * w), B = G(.06, h, s *
   w), C = G(.06, .012, s * (w + f)); if (s > 0) FO.tri(A, C, B, KS, KS, K); else FO.tri(A, B, C, KS, K, KS); } FO.quad(G(.06, .01, w + f), G(.06, .01, -w -
     f), G(.06, h, -w), G(.06, h, w), scala(K, .5), scala(K, .66));
 for (let i = 0; i < 2; i++) { const t = .34 + i * .36; FL.box(su(m, -L + (L + .06) * t, .012 + (h - .012) * t + .012, 0, 0, 0, Math.atan2(h, L)), .13, .01,
   c.w * .98, col('#e9c27e'), { ao: 1 }); }
 // il cartone steso più avanti: piatto, con le pieghe e il nastro adesivo
 const p = mat(STESO.x, 0, STESO.z, -STESO.a), l = STESO.l, W2 = STESO.w; FO.box(p, l * .56, .03, W2, K, { ao: .95, su: 1 }); for (const e of [-1, 1]) {
   FO.box(su(p, e * l * .39, .004, 0, 0, 0, -e * .05), l * .215, .03, W2 * .92, scala(K, .93), { ao: .95, su: 1 }); FL.box(su(p, e * l * .2, .03, 0), .1,
     .006, W2, col('#e9c27e'), { ao: 1 }); }
}
function piccole({ FO, FL }) {
 CARRELLI.forEach((c, i) => carrello(FL, FO, mat(c.x, 0, c.z, -c.a), [ROSSO, TURCHESE, ROSSO][i]));
 // il cestone dei palloni: un metro di diametro, palloni da ventidue centimetri
 { const m = mat(CESTONE.x, 0, CESTONE.z), R = CESTONE.r, h = u(.7), C = ['#ff4d5a', '#ffd23c', '#38b6ff', '#5fd068', '#b06bff', '#ff8c2e'].map(c => col(c));
   FL.cil(m, R - .04, R, .1, 24, NOTTE); for (let i = 0; i < 34; i++) { const a = i / 34 * TAU; FL.box(su(m, Math.cos(a) * R, .06, Math.sin(a) * R, -a), .035,
     h, .035, BIANCO, { ao: .8 }); } for (const y of [.33, .66, 1]) FL.da(su(m, 0, h * y, 0), new T.TorusGeometry(R, y === 1 ? .045 : .025, 6, 34).rotateX(
       Math.PI / 2), y === 1 ? ROSSO : BIANCO); FO.cil(su(m, 0, .1, 0), R - .1, R - .1, h * .55, 20, scala(NOTTE, 1.5)); const r = u(.11); for (let i = 0; i <
         22; i++) { const s = i > 13, k = s ? i - 14 : i, a = k * 2.4 + s, d = Math.sqrt(k / (s ? 8 : 14)) * (R - r - (s ? .35 : .05)), q = su(m, Math.cos(
           a) * d, h * .8 + s * r * 1.35 + (i % 3) * .03, Math.sin(a) * d, i, i * .7); tonda(FL, q, r, C[i % 6], 14, { ao: .75 }); for (const e of [0,
            Math.PI / 2]) FL.da(su(q, 0, 0, 0, e), new T.TorusGeometry(r * .995, .018, 5, 18), BIANCO); } }
 // i secchi di fiori
 { const S = ['#ff5d8f', '#ffc62b', '#ff7a2a', '#b06bff', '#ffffff', '#e2322c'].map(c => col(c)); for (let k = 0; k < 6; k++) { const m = mat(FIORI.x - .92 +
   k % 3 * .92, 0, FIORI.z - .5 + (k / 3 | 0) * 1); FL.tornio(m, [[u(.09), 0], [u(.13), u(.29)], [u(.14), u(.3)], [u(.14), u(.32)]], 16, scala(ACCIAIO, .95),
     { ao: .7 }); for (let i = 0; i < 19; i++) { const a = i * 2.4 + k, r = u(.036) * Math.sqrt(i), h = u(.56) - r * .34 + (i % 3) * .05; FO.da(su(m,
       Math.cos(a) * r * 1.15, h - u(.07), Math.sin(a) * r * 1.15, a), palla(u(.055), .02, u(.03), 7, 4), col(i % 2 ? '#3d9446' : '#58b04e'), { ao: .85 });
         FO.da(su(m, Math.cos(a) * r, h, Math.sin(a) * r), palla(u(.036), u(.018), u(.036), 9, 5), S[k], { ao: .75, su: 1.12 }); FO.da(su(m, Math.cos(a) * r,
           h + u(.014), Math.sin(a) * r), palla(u(.013), u(.01), u(.013), 6, 4), k === 1 ? col('#8a5a2a') : GIALLO); } } }
 // il secchio con lo straccio e il segnale giallo, che è un disegno
 { const m = mat(SECCHIO.x, 0, SECCHIO.z); FL.da(su(m, 0, u(.07), 0), new T.CylinderGeometry(u(.2), u(.16), u(.32), 18, 1, true).translate(0, u(.16), 0),
   GIALLO, { ao: .7 }); FL.cil(su(m, 0, u(.07), 0), u(.17), u(.19), u(.23), 16, col('#6fc3e6')); FL.box(su(m, 0, u(.3), -u(.13)), u(.24), u(.14), u(.1),
     GIALLO, { ao: .8 }); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) FO.da(su(m, x * u(.13), .07, z * u(.13)), palla(.07, .07, .07, 8, 6),
       NOTTE); FL.cil(su(m, .05, u(.2), 0, 0, -.12, .16), .03, .03, u(1.2), 7, col('#d9433a')); const q = su(m, -1.35, 0, .45, .35); for (const s of [-1,
         1]) FL.prisma(su(q, 0, 0, s * .2, 0, s * -.13), [[-u(.14), 0], [u(.14), 0], [u(.09), u(.6)], [-u(.09), u(.6)]], .04, GIALLO, { ao: .88 }); FL.prisma(
           su(q, 0, u(.24), .16, 0, -.13), [[-u(.08), 0], [u(.08), 0], [0, u(.14)]], .02, NOTTE); }
}
return { costruisci };
})();

B.scena = (() => {
const { costruisci } = B.mondo;
const { muovi, nuova } = B.mosse;
// Come si vede Market Rush: luce bianca di neon che si specchia nel pavimento lucido, calda dal banco del pane, fredda dai congelatori.
const scena = {
 sfondo: '#1f2a44', strada: '#efe3c8', nebbia: { colore: '#2b3a5a', gara: [50, 130], pano: [120, 320] }, cielo: ['#ffffff', '#8fa0c4'],
 riflessi: { fondo: '#8b979a', luci: [[-6, 9, -3, .5, .3, 16, '#ffffff', 9], [-2, 9, -3, .5, .3, 16, '#ffffff', 9], [2, 9, -3, .5, .3, 16, '#ffffff', 9], [6,
   9, -3, .5, .3, 16, '#ffffff', 9], [0, 2, -12, 18, 3, .4, '#ffe2b8', 1.6], [0, 2, 12, 18, 3, .4, '#bfe8ff', 1.4], [0, -4, 0, 20, .4, 20, '#b9b5a2', .8]] },
 immagine: { soglia: [1.2, 2.5], bagliore: [.14, .2], esposizione: .8, vignetta: .42, colore: 1.2 }, ombre: { lato: 19, su: 16, giu: 16, lontano: 150,
   pano: 2.25 }, freccia: '#ff4f8b',
 luci: [{ cielo: .95, sole: 2.85, colore: '#fffaf0', da: [-15, 42, -20], ambiente: .42 }, { cielo: .95, sole: 2.85, colore: '#fff8ec', da: [-13, 42, -20],
   ambiente: .42 }, { cielo: .93, sole: 2.9, colore: '#fff5e4', da: [-10, 42, -20], ambiente: .42 }, { cielo: .92, sole: 2.95, colore: '#fff1da', da: [-7, 42,
     -20], ambiente: .42 }],
 pano: { largo: { centro: [38, 24], raggio: 56, quota: 47, angolo: -.04, oscilla: .1, guarda: [38, 0, 23], campo: 41 } },
 costruisci, tracce: { opaco: .32, colore: c => c.deriva > .12 && c.speed > 90 ? '#3a342e' : null },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .6; lucido.roughness = .3;
   app.W.contorno.uniforms.s.value = app.W.contornoForte.uniforms.s.value = .00175; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t, app) { muovi(W, g, dt, t, app); },
};
return { scena };
})();

B.stato = (() => {
const { PX, lerp } = A.base;
const { REGOLE, NASTRO, altoNastro, terreno } = B.pista;
// Quello che succede solo al supermercato: la sbarra e il nastro, il robot, la piramide, chi sale sul nastro e chi salta dal cartone.
// Il resto è in `motore/stato.js`. Solo lettura: non tocca mai la gara.
// Il piano del nastro: vale per chi ci è salito e, sulle due rampe, per chi sta entrando o uscendo. `m` = quanto si può sporgere.
const sulNastro = (x, z, m = 0) => Math.abs(x - NASTRO.x) < NASTRO.w + m && z > NASTRO.z0 && z < NASTRO.z1 ? altoNastro(z) : null;
const stato = {
 nuova(g) { Object.assign(g, { apre: null, crollo: null, spinta: null, robot: null, t: 0 }); },
 quadro(g, race) {
  const R = race.regole3d, t = REGOLE.ora(race), o = REGOLE.robot(t); g.t = t; g.robot = { x: o.x / PX, z: o.y / PX, a: Math.atan2(o.vy, o.vx), v: Math.hypot(
    o.vx, o.vy) / PX };
  g.apre = !R ? 99 : R.mossa == null ? null : race.time - R.mossa; g.crollo = R?.pioggia == null ? null : race.time - R.pioggia;
  g.spinta = R?.pizzico && race.time - R.pizzico.t < 1.2 ? race.time - R.pizzico.t : null;
 },
 // L'olio lasciato sul nastro sta alla sua quota.
 olio(o) { const x = o.x / PX, z = o.y / PX; return { y: ((o.deskDeck ? sulNastro(x, z, .3) : null) ?? terreno(x, z)) + .02 }; },
 quota(q, c, v, { vola, tot, u, terra }) {
  const a = q.prima, su = c.onBridge || c.marketState ? sulNastro(q.rx, q.rz, .35) : null, base = su ?? terra; q.sup = su != null ? 'nastro' : null;
  if (!vola) { a.salto = null; return base; } // in volo: si parte dalla quota di prima e si arriva a quella che c'è sotto
  a.salto ??= Math.max(q.rh - q.sh, base); return Math.max(base, lerp(a.salto, base, u)) + (tot > .4 ? .7 : .46) * 4 * u * (1 - u);
 },
 // Il suolo che si vede sotto una ruota.
 suolo: (x, z, q) => (q?.sup === 'nastro' ? sulNastro(x, z, .5) : null) ?? terreno(x, z),
};
return { stato };
})();

B.circuito = (() => {
const { T, terreno, aP } = B.pista;
const { scena } = B.scena;
const { stato } = B.stato;
// Market Rush: tutto quello che il palco deve sapere di questo circuito.
const market = {
 T, terreno, scena, stato,
 telecamera: { gradi: 50, distanza: 23, campo: 28.300286203955547 }, // la stessa inquadratura di tutti i circuiti
 // Una gara finta con tutto acceso, per compilare i programmi grafici durante il caricamento: dove guardare e cosa mostrare.
 prova: { da: { x: aP(.56).x * 45, y: aP(.56).z * 45, a: 0 }, stato: { apre: 1, crollo: null, spinta: null, t: 6, robot: { x: aP(.56).x, z: aP(.56).z, a: 0,
   v: 1 } } },
};
return { market };
})();

return { ...B.circuito.market, B };
};
