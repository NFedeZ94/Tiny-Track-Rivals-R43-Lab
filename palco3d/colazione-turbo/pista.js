// Colazione Turbo in 3D: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui ci sono solo forme e quote.
// Percorso, coltello, marmellata, latte, zollette e ponte sono letti dai file del gioco: una sola fonte, niente da tenere allineato.
import { clamp, lerp, smooth, mod } from '../motore/base.js';
import { campiona } from '../motore/tracciato.js';

// Mezza corsia: le briciole del gioco stanno a 129 pixel dal centro; dove due tratti si sfiorano la corsia si ferma a metà strada.
const K = globalThis.TTRCore, SU = K.COURSE_Y_SHIFT, LARGA = 129 / 45;
export const NODI = K.routeAnchors.map(([x, y]) => [x / 45, (y + SU) / 45, LARGA]);
export const T = campiona(NODI), { P, N } = T;
for (const p of P) { let d = 2 * LARGA; for (const q of P) { const g = mod(p.i - q.i, N);
  if (Math.min(g, N - g) * T.passo > 9) d = Math.min(d, Math.hypot(p.x - q.x, p.z - q.z)); } p.w = Math.min(LARGA, d / 2 - .03); }
// `aP(.747)` = punto al 74,7% del giro, come nei file del gioco. `lato` > 0 è a destra della marcia.
export const aP = p => P[Math.round(p * N) % N];
export const lungo = (p, off) => { const q = aP(p); return { x: q.x + q.nx * off, z: q.z + q.nz * off, a: q.a, i: q.i }; };
const px = v => v / 45;

// --- la tovaglia fa qualche piega leggera; all'esterno della tazza si alza e accompagna chi va largo
export const TAZZA = { x: 38, z: 20.45, r: 1.22 };
export function stoffa(x, z) {
 let h = .16 * Math.sin((x - 12) * .52) ** 2 * smooth((x - 12) / 4) * smooth((33 - x) / 4) * smooth((z - 23) / 2) * smooth((30.5 - z) / 1.3);
 const r = Math.hypot(x - 37.6, z - 20), lato = smooth((x - 37.4) / 5); h += .85 * smooth((r - 6.6) / 3.2) * smooth((14 - r) / 3) * lato;
 return h;
}
export const dentro = (R, x, z) => { const X = x - R.a.x, Z = z - R.a.z; return { u: X * R.dir[0] + Z * R.dir[1], v: -X * R.dir[1] + Z * R.dir[0] }; };
export const fuoriDa = (R, u, v) => ({ x: R.a.x + R.dir[0] * u - R.dir[1] * v, z: R.a.z + R.dir[1] * u + R.dir[0] * v });

// --- scorciatoia: fetta di pane, vuoto, cartone, fetta di pane. Misure di `breakfastBridge`. La prima fetta arriva al secondo giro.
const A = { x: 29.672, z: 3.205 }, B = { x: 12.13, z: 5.26 }, L = Math.hypot(B.x - A.x, B.z - A.z);
export const PONTE = { a: A, b: B, lungo: L, dir: [(B.x - A.x) / L, (B.z - A.z) / L], alto: 1.33, mezza: 1.24, fetta: L * .15, da: L * .345, fino: L * .85 };
export const RAMO = campiona([[33.6, 4.75, 1.9], [31.7, 3.75, 1.6], [A.x, A.z, 1.3], [lerp(A.x, B.x, .33), lerp(A.z, B.z, .33), 1.24], [lerp(A.x, B.x,
  .67), lerp(A.z, B.z, .67), 1.24], [B.x, B.z, 1.35], [10.3, 5.95, 1.8], [8.5, 7.2, 2.1]], { punti: 260, chiuso: false });
// Il cartone visto da terra: finché manca la fetta di pane è un muro. Cerchi in fila, larghi quanto lui.
export const MURO = (() => { const r = PONTE.mezza, da = PONTE.da + r * .92, a = PONTE.fino - r * .92, n = Math.ceil((a - da) / .9);
  return Array.from({ length: n + 1 }, (_, i) => ({ x: A.x + PONTE.dir[0] * lerp(da, a, i / n), z: A.z + PONTE.dir[1] * lerp(da, a, i / n), r })); })();
// Superficie del ponte lungo u: null dove c'è il vuoto fra fetta e cartone.
export const altoPonte = u => u < PONTE.fetta ? PONTE.alto * u / PONTE.fetta : u < PONTE.da ? null : PONTE.alto * clamp((L - u) / (L - PONTE.fino), 0, 1);
for (const p of RAMO.P) { const { u } = dentro(PONTE, p.x, p.z); p.h = u > 0 && u < L ? altoPonte(u) ?? PONTE.alto : 0;
  p.bordo = u > .35 && u < L - .4 ? 'cordolo' : 'libero'; }

// Dove il cordolo si interrompe: gli imbocchi della scorciatoia (chiusi da un cancello finché il pane non l'ha aperta) e la linea dell'arancia.
const BOCCHE = RAMO.P.filter(p => p.bordo === 'libero');
export const inBocca = (x, z, m = 0) => BOCCHE.some(p => Math.hypot(p.x - x, p.z - z) < p.w + m);

// --- il coltello: la lama occupa i due quinti di destra della corsia e fa da trampolino. A destra si salta, al centro si affonda, a sinistra si gira larghi.
const pc = aP(.747), avanti = [Math.cos(pc.a), Math.sin(pc.a)];
export const COLTELLO = { p: .747, a: { x: pc.x + pc.nx * px(23.6) - avanti[0] * .62, z: pc.z + pc.nz * px(23.6) - avanti[1] * .62 }, dir: avanti,
  lungo: 1.2, largo: px(102.4), alto: .34, manico: 1.5 };
// --- la marmellata colata: copre da -1,42 a +2,84 del centro corsia, appena dopo la lama
const pm = aP(.7595);
export const MARMELLATA = { x: pm.x + pm.nx * px(32), z: pm.z + pm.nz * px(32), a: pm.a, rx: 1.62, rz: 2.16, collo: { x: 17.95, z: 10.95, r: .62 } };
const MC = MARMELLATA, collo = Math.atan2(MC.collo.z - MC.z, MC.collo.x - MC.x), lungoCollo = Math.hypot(MC.collo.z - MC.z, MC.collo.x - MC.x);
// Raggio della macchia in ogni direzione: un'ellisse irregolare più la lingua che esce dal vaso.
export function bordoMarmellata(ang) {
 const t = ang - MC.a, e = 1 / Math.hypot(Math.cos(t) / MC.rx, Math.sin(t) / MC.rz), d = Math.atan2(Math.sin(ang - collo), Math.cos(ang - collo));
 return Math.max(e * (1 + .07 * Math.sin(ang * 3 + 1) + .05 * Math.sin(ang * 5)), Math.abs(d) < 1.2 ? Math.min(lungoCollo, MC.collo.r / Math.max(.02,
   Math.abs(Math.sin(d)))) : 0);
}
export const inMarmellata = (x, z, bordo = 0) => Math.hypot(x - MC.x, z - MC.z) < bordoMarmellata(Math.atan2(z - MC.z, x - MC.x)) + bordo;

// --- spicchio d'arancia in corsia, come `orange_bump`: una gobbetta. In 2D sta a ridosso del bivio (.502) e in 3D finiva addosso alla mezza arancia:
// qui sta da solo sul rettilineo prima, e la regola di gara lo sente dove lo si vede (`spicchio` in 70a-cordoli-colazione.js).
export const SPICCHIO = { ...lungo(.437, .55), r: .74, alto: .27 };
// Dopo il rettilineo si può tagliare all'interno, sulla linea che il gioco riconosce (`orangePoints` in 07d-race-safety-logic.js): lì il cordolo non
// c'è. Chi non se la sente fa la curva larga attorno all'isola.
const q46 = K.trackPoint(.46), q64 = K.trackPoint(.64);
export const TAGLIO = [[q46.x, q46.y], [1440, 505], [1410, 426], [1370, 362], [1330, 335], [1290, 320], [1225, 315], [q64.x, q64.y]].map(([x,
  y]) => [px(x), px(y)]);
export const daTaglio = (x, z) => { let d = 1e9; for (let i = 1; i < TAGLIO.length; i++) {
  const [a, b] = TAGLIO[i - 1], [c, e] = TAGLIO[i], u = c - a, v = e - b, t = clamp(((x - a) * u + (z - b) * v) / (u * u + v * v), 0, 1);
  d = Math.min(d, Math.hypot(x - a - u * t, z - b - v * t)); } return d; };
export const nelTaglio = (x, z, m = 0) => daTaglio(x, z) < 2.02 + m && z < 11.4 && z > 7 && x > 29.2;

// Altezza del piano sotto un punto. Il ponte non conta: chi ci sta sopra lo sa il gioco (`onBridge`).
export function terreno(x, z) {
 let h = stoffa(x, z);
 const c = dentro(COLTELLO, x, z); if (c.u >= 0 && c.u <= COLTELLO.lungo && c.v >= 0 && c.v <= COLTELLO.largo) h += COLTELLO.alto * c.u / COLTELLO.lungo;
 const s = Math.hypot(x - SPICCHIO.x, z - SPICCHIO.z) / SPICCHIO.r; if (s < 1) h += SPICCHIO.alto * (1 - s * s);
 return h;
}
for (const p of P) p.h = terreno(p.x, p.z);

// --- gli eventi del gioco: dove cade il latte e dove cadono le zollette (`02-event-definitions`)
export const LATTE = [[.036, -57], [.050, -54], [.065, -50]].map(([p, l]) => ({ p, ...lungo(p, px(l)), rx: px(98.9), rz: px(52.9) }));
export const ZOLLETTE = [.22, .39, .91].flatMap(p => [-1, 1].map(s => ({ p, ...lungo(p, s * px(57.6)), rx: px(72), rz: px(38.4), lato: s })));

// --- cose ferme. Quelle alte stanno a nord della corsia, così le auto si vedono sempre. [x, z, raggio]
export const SCODELLA = { x: 12.6, z: 19.4, r: 2.6 }, PIATTO = { x: 21.2, z: 20.4, r: 2.35 }, LATTIERA = { x: 16.75, z: 22, r: .92 };
export const VASO = { x: 18.55, z: 9.65, r: 1.02, dir: [-.42, .907] }, TOSTAPANE = { x: 30.6, z: -2.9, w: 6.4, d: 3.4, h: 4.3 };
export const GRANDE = { x: 3.4, z: -.4, r: 3.5 }, ZUCCHERIERA = { x: 9.9, z: 13.1, r: 1.2 }, ARANCIA = { x: 28.3, z: 10.35, r: .95 }, META = {
  x: 34.35, z: 8.72, r: .55 };
export const MIELE = { x: 45.3, z: 10.4, r: 1.6 }, BICCHIERE = { x: 46.7, z: 25.6, r: 1.2 }, FRITTELLE = { x: 45.4, z: 4.2, r: 2.9 }, SCATOLA = {
  x: 43.6, z: -2.4, r: 1.3 };
export const CAFFETTIERA = { x: 37.4, z: -1.8, r: 1.8 }, BOTTIGLIA = { x: 49.2, z: .6, r: 1.6 }, CARTONE = { x: 49.4, z: -3.6, r: 1.9 }, DOLCETTO = {
  x: 36.4, z: 1.1, r: 1.3 }, FRUTTIERA = { x: 20.4, z: -1.9, r: 2.1 };
export const BISCOTTI = [[2.2, 17.9, .98], [24.7, 19.8, .7], [16.6, 19.2, .7], [13.3, 1.2, 1.05], [10.4, .1, .95], [2.6, 30, 1], [44.6, 28.9,
  .9]].map(([x, z, r]) => ({ x, z, r }));
export const UOVA = [12.3, 13.6, 14.9].map(x => ({ x, z: 23, r: .42 }));
const p0 = P[0]; export const COLONNE = [1, -1].map(s => ({ x: p0.x + p0.nx * s * (p0.w + .9), z: p0.z + p0.nz * s * (p0.w + .9), r: .72, lato: s }));
const dura = (tipo, ...l) => l.map(o => ({ x: o.x, z: o.z, r: o.r, tipo }));
export const OSTACOLI = [
 ...dura('tazza', TAZZA, GRANDE), ...dura('scodella', SCODELLA), ...dura('piatto', PIATTO, FRITTELLE), ...dura('lattiera', LATTIERA), ...dura('uovo',
   ...UOVA), ...dura('macaron', ...COLONNE), ...dura('biscotto', ...BISCOTTI),
 ...dura('vaso', { ...VASO, r: 1 }, { x: VASO.x - VASO.dir[0] * 1.1, z: VASO.z - VASO.dir[1] * 1.1, r: 1 }), ...[3.1, 3.35, 3.6].map(o => ({
   x: pc.x + pc.nx * o, z: pc.z + pc.nz * o, r: .22, tipo: 'manico' })),
 ...dura('barattolo', FRUTTIERA, ZUCCHERIERA, ARANCIA, META, MIELE, BICCHIERE, CAFFETTIERA, BOTTIGLIA, CARTONE, DOLCETTO), ...dura('scatola',
   ...[-2.4, 0, 2.4].map(k => ({ ...SCATOLA, x: SCATOLA.x + k }))), ...dura('tostapane', ...[-1.8, 0, 1.8].map(k => ({
   x: TOSTAPANE.x + k, z: TOSTAPANE.z, r: 1.7 }))),
];
