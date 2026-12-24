// Desk Drift in 3D sulla mappa S3.1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo forme e quote.
// Percorso, ripiani, passerella, righelli, cavo, anello elastico, gomme, matite e temperini sono letti da `16c-desk-drift-s31.js`: una sola fonte.
import { clamp, lerp, smooth } from '../motore/base.js';
import { campiona } from '../motore/tracciato.js';

const { track: D, desk: G, play: C } = globalThis.TTRDeskS31, M = D.layout, px = v => v / 45, q = o => ({ x: px(o.x), z: px(o.y) });
export const LARGA = px(D.laneHalf), ORLO = px(D.laneHalf + 5); // mezza strada, e dove stanno i cordoli
export const T = campiona(D.anchors.map(([x, y]) => [px(x), px(y), LARGA])), { P, N } = T;
export const MONDO = { x1: px(D.world.w), z1: px(D.world.h) };
// `aP(.43)` = punto al 43% del giro, come nei file del gioco. `lato` > 0 è a destra della marcia.
export const aP = p => P[Math.round(p * N) % N];
export const daStrada = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2); return Math.sqrt(d); };
export const dentro = (L, x, z) => { let si = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) { const [a, b] = L[i], [c, d] = L[j];
  if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) si = !si; } return si; };
// Coordinate di un rettangolo girato: `u` lungo l'asse dal centro, `v` di traverso.
export const locale = (o, x, z) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0), X = x - o.x, Z = z - o.z; return {
  u: X * c + Z * s, v: -X * s + Z * c }; };
export const fuoriDa = (o, u, v) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0); return { x: o.x + u * c - v * s, z: o.z + u * s + v * c }; };

// --- la scrivania, che a sinistra finisce, e i due ripiani separati. Oltre il legno si cade fino al pavimento.
// Dietro la mappa la scrivania continua per quattrocento pixel: lì stanno le cose alte, fuori dalla corsa.
const tonda = (x0, z0, x1, z1, r, n = 5) => [[x1 - r, z0 + r, -Math.PI / 2], [x1 - r, z1 - r, 0], [x0 + r, z1 - r, Math.PI / 2], [x0 + r, z0 + r, Math.PI]]
  .flatMap(([x, z, a]) => Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(a + i / n * Math.PI / 2) * r, z + Math.sin(a + i / n * Math.PI / 2) * r]));
const [scrivania, nord, sud, asse, ...righelli] = G.solids, di = o => ({ ...q(o), l: px(o.l), w: px(o.w), r: px(o.r) });
export const BORDO = px(M.desk), PIANO = tonda(BORDO, px(-430), MONDO.x1 + .6, MONDO.z1 + .8, .5), SUOLO = -13;
export const RIPIANI = [nord, sud].map(di).map(o => ({ ...o, bordo: tonda(o.x - o.l / 2, o.z - o.w / 2, o.x + o.l / 2, o.z + o.w / 2, o.r, 7) }));
export const sulRipiano = (x, z) => RIPIANI.some(o => dentro(o.bordo, x, z)), sulPiano = (x, z) => dentro(PIANO, x, z) || sulRipiano(x, z);
// La passerella è un'asse che poggia sui due ripiani; i righelli poggiano sul bordo della scrivania e su un ripiano. I capi sono smussati: si sale senza
// gradino. `lungo` = lungo quale asse ci si corre sopra.
export const PASSERELLA = { ...di(asse), h: .2, smusso: .7, lungo: 'z' };
export const RIGHELLI = righelli.map(o => ({ ...di(o), h: .1, smusso: .3, lungo: 'x' }));
const sopra = (o, x, z) => Math.abs(x - o.x) <= o.l / 2 && Math.abs(z - o.z) <= o.w / 2;
export const altoAsse = (o, d) => o.h * clamp(((o.lungo === 'z' ? o.w : o.l) / 2 - Math.abs(d)) / o.smusso, 0, 1); // `d` = distanza dal centro, per il lungo

// --- scorciatoia: un righello di legno, dritto e rigido, che scavalca un lago d'inchiostro. Poggia su due rampe di gomma: si sale, si corre in piano, si
// scende. `piede` = dove le rampe toccano terra, `sede` = l'incavo in cui sta il righello, a filo con la cima delle rampe.
export const PONTE = { z: px(D.shortcutPoint(0).y), x0: 64.2, x1: 77.9, mezza: px(D.bridgeHalf), alto: .74, spesso: .14, salita: 2.3, sede: 1.15, largo: 2.02,
  perno: .5, girato: .58 };
PONTE.lungo = PONTE.x1 - PONTE.x0;
export const altoPonte = s => PONTE.alto * clamp(Math.min(s, PONTE.lungo - s) / PONTE.salita, 0, 1); // `s` = distanza dal piede di sinistra
// Il righello va da una cima all'altra; il perno è a sinistra, a `perno` dal suo capo.
export const RIGA = { x0: PONTE.x0 + PONTE.salita + .03, x1: PONTE.x1 - PONTE.salita - .03, y: PONTE.alto - PONTE.spesso };
export const perno = { x: RIGA.x0 + PONTE.perno, z: PONTE.z };
export const sulRighello = (d, v, gira) => ({ x: perno.x + Math.cos(gira) * d - Math.sin(gira) * v, z: perno.z + Math.sin(gira) * d + Math.cos(gira) * v });
const sullaRampa = (x, z) => Math.abs(z - PONTE.z) <= PONTE.largo && (x >= PONTE.x0 && x <= PONTE.x0 + PONTE.salita + PONTE.sede ||
  x <= PONTE.x1 && x >= PONTE.x1 - PONTE.salita - PONTE.sede);
export const LAGO = { x: 71.05, z: 15.5, rx: 3.35, rz: 3.95 };
export const rivaLago = a => (1 + .035 * Math.sin(a * 3 + 1.2) + .025 * Math.sin(a * 5 + .4)) / Math.hypot(Math.cos(a) / LAGO.rx, Math.sin(a) / LAGO.rz);
export const inLago = (x, z, m = 0) => { const X = x - LAGO.x, Z = z - LAGO.z; return Math.hypot(X, Z) < rivaLago(Math.atan2(Z, X)) + m; };
// Il calamaio di ceramica che si è rovesciato, girato verso il lago, e il suo coperchio: finché il righello sta di lato, il capo libero poggia lì.
export const CALAMAIO = { x: 65.7, z: 21.4, a: -.42, r: 1.25, l: 2.5 }, COPERCHIO = { ...sulRighello(8.05, .25, PONTE.girato), r: .92, h: RIGA.y };
// L'elastico va dalla puntina A, in cima alla rampa di destra, al gancio del righello; la puntina B lo trattiene.
export const PUNTINA_A = { x: PONTE.x1 - PONTE.salita - .42, z: PONTE.z - PONTE.mezza - .14, y: RIGA.y, r: .2 }, GANCIO = { d: 8.15, v: -PONTE.mezza + .2 };
export const PUNTINA_B = { ...sulRighello(6.9, -PONTE.mezza - .22, PONTE.girato), r: .2 };
// L'elastico teso visto da terra: finché c'è, chi sale la rampa ci rimbalza. Cerchi in fila.
export const ELASTICO = (() => { const g = sulRighello(GANCIO.d, GANCIO.v, PONTE.girato), n = 14; return Array.from({ length: n + 1 }, (_, i) => ({
  x: lerp(PUNTINA_A.x, g.x, i / n), z: lerp(PUNTINA_A.z, g.z, i / n), r: .32 })); })();
// Quando scatta: salta la puntina, l'elastico tira, il righello gira attorno al perno e cade nella sua sede. Secondi, gli stessi della regola di gara.
export const SCATTO = { tira: .12, colpo: .5, pronto: .95 };
// Come sta il righello `t` secondi dopo che è saltata la puntina: `gira` = di quanto è ancora di lato, `alza` = di quanto il capo libero è sollevato
// (radianti).
// È rigido: salta, gira, batte sulla rampa e traballa tre volte, sempre dritto.
export function scatto(t) {
 const { tira, colpo } = SCATTO, B = PONTE.girato; if (t == null) return { gira: B, alza: 0 };
 if (t < tira) return { gira: B + Math.sin(t * 160) * .006, alza: 0 };
 if (t < colpo) { const u = (t - tira) / (colpo - tira); return { gira: B * (1 - u * u * (1.6 - .6 * u)), alza: .13 * Math.sin(Math.min(1,
   u * 1.02) * Math.PI) }; }
 const e = t - colpo; if (e > .6) return { gira: 0, alza: 0 };
 return { gira: .016 * Math.sin(e * 40) * Math.exp(-e * 9), alza: .034 * Math.abs(Math.sin(e * 17)) * Math.exp(-e * 7) * (1 - smooth(e / .6)) };
}

// --- superfici stese: quaderno, foglietti, squadre, il foglio con il compasso, il tappetino del mouse
export const QUADERNO = { x: 29.6, z: 28.3, a: -.13, l: 7.5, w: 10.7, h: .3 };
export const BLOCCHETTI = [{ x: 23.36, z: 4.04, a: -.105, c: '#f6d255' }, { x: 49.07, z: 6.66, a: .1, c: '#f48fc0' }, {
  x: 88.2, z: 7.38, a: .11, c: '#a9d46a' }]
  .map(o => ({ ...o, l: 3.89, w: 3.89, h: .26 }));
export const SQUADRE = [{ x: 30.6, z: 4.11, a: .12, l: 5.53, w: 3.33, c: '#1fb2d2' }, { x: 60.22, z: 23.56, a: -.46, l: 5.44, w: 4.22, c: '#7fd66b' }];
export const DISEGNO = { x: 71.11, z: 24.02, a: -.114, l: 6.41, w: 8.44 }, TAPPETO = { x: 85, z: 43.24, a: -.18, l: 11.76, w: 10.2 };
// Quello che è basso ci si passa sopra: l'auto comincia a salire un poco prima dello spigolo, così le ruote non entrano nella carta.
const BASSI = [QUADERNO, ...BLOCCHETTI], SALE = .3;
// Altezza di ciò che si vede sotto un punto. Il righello della scorciatoia non conta: chi ci sta sopra lo sa la regola di gara. Le rampe sì.
export function terreno(x, z) {
 for (const o of [PASSERELLA, ...RIGHELLI]) if (sopra(o, x, z)) return altoAsse(o, o.lungo === 'z' ? z - o.z : x - o.x);
 if (sullaRampa(x, z)) { const s = x - PONTE.x0, k = Math.min(s, PONTE.lungo - s); return k > PONTE.salita + .03 ? RIGA.y : altoPonte(s); }
 if (!sulPiano(x, z)) return SUOLO;
 for (const o of BASSI) { const { u, v } = locale(o, x, z), m = Math.min(o.l / 2 - Math.abs(u), o.w / 2 - Math.abs(v)) + SALE; if (m > 0) return o.h *
   smooth(m / SALE); }
 return 0;
}
for (const p of P) p.h = Math.max(-.4, terreno(p.x, p.z));

// --- cose che fermano. h = quanto sono alte
export const TASTIERA = { x: 50.78, z: 51.6, a: 0, l: 23.1, w: 7.9, h: .75 }, MOUSE = { ...fuoriDa(TAPPETO, .09, -.71), a: TAPPETO.a, l: 3.2, w: 5.3, h: 1.45 };
export const COMPASSO = { ...fuoriDa(DISEGNO, -.17, -2.51), r: .55 }, SPINA = { x: 78.07, z: 23.11, a: 0, l: 2.5, w: .95, h: .5 };
export const MOLLE = [925, 1536].map(y => ({ x: BORDO + .85, z: px(y), a: Math.PI / 2, l: 2.7, w: 2.4 })); // le due mollette grandi sul bordo
export const PORTAPENNE = { x: 48.6, z: 37, r: 1.15, h: 3.1 };
// Il cavo del mouse e l'anello elastico: le stesse linee su cui il gioco fa saltellare le auto.
export const CAVO = { punti: C.wire.map(p => p.map(px)), r: .165, nastro: C.patch.map(px) }, ANELLO = { punti: C.loop.map(p => p.map(px)), r: .125 };
export const daFilo = (x, z) => { let d = 1e9; for (const { punti } of [CAVO, ANELLO]) for (const [a, b] of punti) d = Math.min(d, Math.hypot(a - x, b - z));
  return d; };
// --- fuori dalla mappa, dietro: si vedono nella panoramica
export const LIBRI = { x: 26, z: -5, a: .1, l: 8.4, w: 6.2, h: 3 }, PIANTA = { x: 34.6, z: -4, r: 1.5, h: 4 }, SVEGLIA = { x: 41.6, z: -3.9, r: 1.55, h: 3.3 };
export const LAMPADA = { x: 55, z: -4.6, r: 2.1, h: 15 }, MONITOR = { x: 71.5, z: -6.3, a: 0, l: 8, w: 3.4, h: 15 }, CASSA = {
  x: 83.6, z: -5.2, a: -.25, l: 3.4, w: 3, h: 5 }, TAZZA = { x: 90.4, z: -3.6, r: 1.35, h: 2.7 };

// --- cose del gioco: gomme, matite, evidenziatori e temperini fermi, al loro posto e grandi come sono; quelle che si spostano; le schede a righe
export const CARTOLERIA = D.objects.map(o => ({ ...q(o), a: o.a, l: px(o.len), w: px(o.w), tipo: o.type.slice(5) }));
export const MOBILI = D.movable.map(o => ({ ...q(o), a: o.a, r: px(o.r), tipo: o.type.slice(5) }));
export const FOGLI = D.papers.map(o => ({ ...q(o), a: o.a, l: px(o.rx) * 2, w: px(o.ry) * 2 }));
// Gli oggetti della scena che fermano un'auto, in cerchi [x, z, raggio]. Quelli del gioco li ha già il gioco.
const fila = o => { const r = Math.min(o.l, o.w) / 2, L = Math.max(o.l, o.w) - 2 * r, n = Math.max(1, Math.ceil(L / r)), lungo = o.l >= o.w; return Array.from({
  length: L > .05 ? n + 1 : 1 }, (_, i) => { const d = L > .05 ? (i / n - .5) * L : 0; return { ...fuoriDa(o, lungo ? d : 0, lungo ? 0 : d), r }; }); };
export const OGGETTI = [COMPASSO, { ...CALAMAIO, ...fuoriDa(CALAMAIO, -.35, 0), r: 1.35 }, COPERCHIO, { ...PUNTINA_B, r: .24 }].map(({
  x, z, r }) => ({ x, z, r }))
  .concat([MOUSE, SPINA, ...MOLLE].flatMap(fila), Array.from({ length: 20 }, (_, i) => ({ // la tastiera, dal lato della strada
    x: TASTIERA.x + (i / 19 - .5) * (TASTIERA.l - 2.2), z: TASTIERA.z - TASTIERA.w / 2 + 1.1, r: 1.1 })));
const p0 = aP(0); export const PARTENZA = { x: p0.x, z: p0.z, a: p0.a };
export { D, lerp };
