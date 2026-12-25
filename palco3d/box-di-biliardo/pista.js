// Box di Biliardo in 3D: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui ci sono solo forme e quote.
// Percorso, buche, stecche, triangolo, gessi e biglie sono letti dai file del gioco: una sola fonte, niente da tenere allineato.
import { mod, lerp, smooth } from '../motore/base.js';
import { campiona } from '../motore/tracciato.js';

const B = globalThis.TTRBoxTrack, px = v => v / 45, q = o => ({ x: px(o.x), z: px(o.y) });
export const RIGA = px(94); // le righe di gesso del gioco, a 94 pixel dal centro
export const T = campiona(B.anchors.map(([x, y]) => [px(x), px(y), RIGA])), { P, N } = T;
// `aP(.43)` = punto al 43% del giro, come nei file del gioco. `lato` > 0 è a destra della marcia.
export const aP = p => P[Math.round(p * N) % N];
export const daStrada = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2); return Math.sqrt(d); };

// --- il tavolo. Il gioco ferma il centro dell'auto a 196-2404 e 161-1439 pixel: il naso della sponda sta una mezza auto più in là.
export const NASO = { x0: px(181), x1: px(2419), z0: px(146), z1: px(1454) }, GOMMA = .95, ALTO = .7, LEGNO = 2.4, NORD = 4.6;
export const TAVOLO = { x0: NASO.x0 - GOMMA - LEGNO, x1: NASO.x1 + GOMMA + LEGNO, z0: NASO.z0 - GOMMA - NORD, z1: NASO.z1 + GOMMA + LEGNO };
export const BUCHE = B.pockets.map(p => ({ id: p.id, ruolo: p.role, ...q(p), r: px(p.r), sx: Math.sign(px(p.x) - (NASO.x0 + NASO.x1) / 2 | 0),
  sz: p.y > 800 ? 1 : -1 }));
export const [ENTRA, , ESCE] = BUCHE;
// La scorciatoia: chi cade nella buca d'oro corre nel canale delle biglie, dentro la sponda di legno a nord, e salta fuori dalla buca azzurra.
export const CANALE = { z: NASO.z0 - GOMMA - 1.55, mezza: .55, fondo: .27, da: ENTRA.x, a: ESCE.x };

// --- cose ferme
export const BIGLIE = B.balls.filter(o => ![9, 10, 11].includes(o.n)).map(o => ({ ...q(o), r: px(o.r), n: o.n }));
export const STECCHE = B.cues.map(o => ({ ...q(o), a: o.a, lungo: px(o.len), grosso: px(o.w) / 2, fine: px(o.w) * .21, salto: o.jump }));
export const ASTE = B.rack.vertices.map(v => q(B.propWorld(B.rack, ...v))), GROSSE = px(B.rack.w);
export const GESSI = B.chalks.map(o => ({ ...q(o), a: o.a, lato: px(o.w) }));
// Distanza dall'asse di una stecca: { u = quanto avanti dal centro, v = di lato }.
export const lungoStecca = (s, x, z) => { const X = x - s.x, Z = z - s.z, c = Math.cos(s.a), k = Math.sin(s.a); return {
  u: X * c + Z * k, v: -X * k + Z * c }; };

// --- il colpo che apre la scorciatoia: una biglia sta in bilico sull'orlo della buca d'oro, la bianca aspetta fuori pista. All'inizio del secondo
// giro la stecca la colpisce, lei salta la corsia, manda in buca la biglia e torna indietro. Stessi tempi in `70-regole-3d.js`.
const D = Math.SQRT1_2, orlo = px(48);
export const COLPO = { stecca: .7, tocco: 1.25, cade: 1.42, fine: 1.5, torna: 2.35, n: 15,
  biglia: { x: ENTRA.x - D * orlo, z: ENTRA.z + D * orlo }, bianca: { x: px(2050), z: px(400) } };
COLPO.arrivo = { x: COLPO.biglia.x - D * px(80), z: COLPO.biglia.z + D * px(80) };

// --- all'ultimo giro crolla una pila di fiches: sta in piedi appena fuori dalla corsia, dietro, così non copre mai le auto, e cade verso la strada.
export const PILA = { x: 20, z: px(1160), r: .53, quante: 12, spessa: .17, crolla: .6 };

// --- qualche secondo dopo il colpo due dadi arrivano sul tavolo dal lato di chi guarda e rotolano sulla curva di destra, dove passano tutti: chi andrà
// nella buca d'oro e chi no. `da` e `v` sono punto e velocità del lancio; `fermi` è dove li trova chi entra a gara avanzata.
export const DADI = { dopo: 3.4, lato: 1, lanci: [{ da: [55.6, 8.5, 31.6], v: [-3.7, 2, -4.6] }, { da: [56.4, 9.2, 30.4], v: [-3.9, 2.2, -5.6] }],
  fermi: [[49.6, 23.6], [50.8, 20.4]] };

// Quota del panno sotto un punto: piatto, con un dosso dove la punta della stecca attraversa la strada (chi va piano ci passa sopra).
export function terreno(x, z) {
 const s = STECCHE[1], { u, v } = lungoStecca(s, x, z), da = s.lungo / 2 - px(175); if (u < da || u > s.lungo / 2 || Math.abs(v) > .55) return 0;
 return 2 * lerp(s.fine, s.grosso, (s.lungo / 2 - u) / s.lungo) * smooth((.55 - Math.abs(v)) / .4);
}
for (const p of P) p.h = 0;

// Le due righe di gesso: i punti a 94 pixel dal centro, tolti quelli che cadrebbero dentro un altro tratto di strada o fuori dal panno.
export const RIGHE = [1, -1].map(s => P.map(p => { const x = p.x + p.nx * RIGA * s, z = p.z + p.nz * RIGA * s;
  const libero = x > NASO.x0 + .5 && x < NASO.x1 - .5 && z > NASO.z0 + .5 && z < NASO.z1 - .5 && daStrada(x, z) > RIGA - .03; return {
  x, z, p, t: p.i / N, s, libero }; }));
export const dentroTavolo = (x, z, m = 0) => x > NASO.x0 + m && x < NASO.x1 - m && z > NASO.z0 + m && z < NASO.z1 - m;
export const vicinoBuca = (x, z, m) => BUCHE.some(b => Math.hypot(b.x - x, b.z - z) < b.r + m);
export { mod };
