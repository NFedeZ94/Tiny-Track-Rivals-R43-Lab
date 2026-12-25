// Bagno Sprint in 3D sulla mappa finale R5-G4.1 del proprietario: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui solo
// forme e quote. Percorso, spazzolino, specchio d'acqua, schiuma, spugna, asciugamano, cotone e saponette sono letti da `17c-bagno-sprint-g41.js`.
import { clamp, lerp, smooth } from '../motore/base.js';
import { campiona } from '../motore/tracciato.js';

const { track: D } = globalThis.TTRBathG41, px = v => v / 45, q = o => ({ x: px(o.x), z: px(o.y) });
export const LARGA = px(D.laneHalf); // mezza strada: lì stanno anche i cordoli
export const T = campiona(D.anchors.map(([x, y]) => [px(x), px(y), LARGA])), { P, N } = T;
export const MONDO = { x1: px(D.world.w), z1: px(D.world.h) };
// `aP(.43)` = punto al 43% del giro, come nei file del gioco. `lato` > 0 è a destra della marcia.
export const aP = p => P[Math.round(p * N) % N];
export const daStrada = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2); return Math.sqrt(d); };
// Coordinate di un rettangolo girato: `u` lungo l'asse dal centro, `v` di traverso.
export const locale = (o, x, z) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0), X = x - o.x, Z = z - o.z; return {
  u: X * c + Z * s, v: -X * s + Z * c }; };
export const fuoriDa = (o, u, v) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0); return { x: o.x + u * c - v * s, z: o.z + u * s + v * c }; };

// --- il ripiano piastrellato. Dietro c'è la parete con lo specchio, davanti finisce e sotto c'è il pavimento.
export const PIANO = { x0: -8, x1: 88, z0: .5, z1: 53 }, PARETE = PIANO.z0, SUOLO = -15, LATO = px(300); // LATO = una piastrella

// --- il lavabo: un'ellisse con il labbro rialzato, che si può scavalcare, e una conca dolce che scende verso l'acqua. Le quote sono in unità, 0 = piastrelle.
export const LAVABO = { x: px(1840), z: px(1545), rx: px(1180), rz: px(805) }, LABBRO = .42, DENTRO = .925;
// La riva che si vede sta 14 pixel più in fuori di quella della mappa: si affonda quando l'acqua arriva sotto il centro dell'auto, non appena la si sfiora.
export const ACQUA = { ...q(D.pool), r: px(D.pool.rx + 14) }, SCARICO = q(D.drain), RIVA = -1.5, FONDO = -2.8, LIVELLO = -1.54;
export const raggio = (x, z) => Math.hypot((x - LAVABO.x) / LAVABO.rx, (z - LAVABO.z) / LAVABO.rz); // 1 = il bordo di fuori
// Quanto è lontano dal centro dell'acqua il ciglio interno del labbro, nella direzione (c, s).
const ciglio = (c, s) => { const a = LAVABO.rx * DENTRO, b = LAVABO.rz * DENTRO, e = LAVABO.z - ACQUA.z, A = (c / a) ** 2 + (s / b) ** 2, B = s * e / b ** 2;
  return (B + Math.sqrt(B * B - A * ((e / b) ** 2 - 1))) / A; };
// La parete è larga dove la strada entra ed esce, dolce sotto il rubinetto, ripida davanti: lì guarda dall'altra parte e nasconderebbe la strada.
const larga = s => s < 0 ? lerp(.66, .95, smooth(-s)) : lerp(.66, .085, smooth(s * 1.5));
const CONO = .3;
export function conca(x, z) {
 const ro = raggio(x, z); if (ro >= 1) return 0;
 if (ro > DENTRO) return LABBRO * smooth((1 - ro) / .055);
 const X = x - ACQUA.x, Z = z - ACQUA.z, d = Math.hypot(X, Z);
 if (d <= ACQUA.r) { // sott'acqua: scende verso lo scarico, che non sta al centro
  const u0 = x - SCARICO.x, v0 = z - SCARICO.z, l = Math.hypot(u0, v0); if (l < 1e-6) return FONDO; const c = u0 / l, s = v0 / l,
    e = SCARICO.z - ACQUA.z, m = -s * e + Math.sqrt(ACQUA.r ** 2 - (c * e) ** 2); return lerp(FONDO, RIVA, Math.min(1, l / m) ** 1.7);
 }
 const c = X / d, s = Z / d, t = clamp((d - ACQUA.r) / (ciglio(c, s) - ACQUA.r), 0, 1), w = larga(s);
 return RIVA + (LABBRO - RIVA) * (CONO * t + (1 - CONO) * smooth((t - 1 + w) / w));
}
export const inAcqua = (x, z, m = 0) => Math.hypot(x - ACQUA.x, z - ACQUA.z) < ACQUA.r + m;

// --- lo spazzolino: due rampe a ventaglio e il manico in mezzo. `u` va da 0 a 1 lungo il passaggio della mappa, `v` è la distanza dall'asse.
// La prima rampa comincia un poco prima (u < 0) e ha due guide che si stringono: chi arriva largo ci striscia contro e viene accompagnato sul manico.
const br = D.brush;
export const SPAZZOLA = { ...q(br.P), a: Math.atan2(br.Q.y - br.P.y, br.Q.x - br.P.x), lungo: px(br.length), alto: 1.2, entra: -.045, stretta: .116, da: D.brushStart,
  fino: D.brushEnd, guida: .26 };
export const lungoSpazzola = (x, z) => { const { u, v } = locale(SPAZZOLA, x, z); return { u: u / SPAZZOLA.lungo, v }; };
const dolce = t => { t = clamp(t, 0, 1); const e = .14; return t < e ? t * t / (2 * e * (1 - e)) : t > 1 - e ? 1 - (1 - t) ** 2 / (2 * e * (1 - e)) : (t - e / 2) / (1 - e); };
export const altaSpazzola = u => u <= SPAZZOLA.entra || u >= 1 ? 0 : SPAZZOLA.alto * dolce((u - SPAZZOLA.entra) / (SPAZZOLA.da - SPAZZOLA.entra)) *
  dolce((1 - u) / (1 - SPAZZOLA.fino));
export const mezzaSpazzola = u => { if (u >= SPAZZOLA.stretta) return px(D.brushRampHalf(u)) + .04; const t = clamp((u - SPAZZOLA.entra) / (SPAZZOLA.stretta -
  SPAZZOLA.entra), 0, 1); return lerp(LARGA, px(D.brushRampHalf(SPAZZOLA.stretta)) + .04, .55 * t + .45 * smooth(t)); };
export const suSpazzola = (u, v, m = 0) => u > SPAZZOLA.entra && u < 1 && Math.abs(v) <= mezzaSpazzola(u) + m;
export const SETOLE = { da: .765, fino: .868, alte: .09 }; // il tratto della testina con le setole, che si calpesta

// --- la scorciatoia: un ponte di schiuma sull'acqua. `t` va da 0 a 1 dall'imbocco all'uscita.
export const TAGLIO = { lungo: px(D.shortcutLength), mezza: t => px(D.shortcutHalfAt(t)) };
export const suTaglio = t => { const o = D.shortcutPoint(t), a = D.shortcutTangent(t); return { ...q(o), a, nx: -Math.sin(a), nz: Math.cos(a) }; };
export const vicinoTaglio = (x, z) => { const o = D.shortcutNearest({ x: x * 45, y: z * 45 }); return { t: o.t, d: px(o.distance) }; };
// Dove la schiuma si vede: comincia e finisce sul bordo della strada. I due capi poggiano sulla ceramica, il resto galleggia.
export const CAPI = (() => { const libero = t => { const o = suTaglio(t); return daStrada(o.x, o.z) > LARGA - .15; }; let a = 0, b = 1;
  while (!libero(a)) a += .002; while (!libero(b)) b -= .002; return [a, b]; })();
export const quotaSchiuma = t => { const o = suTaglio(t), g = conca(o.x, o.z), d = ACQUA.r - Math.hypot(o.x - ACQUA.x, o.z - ACQUA.z);
  return lerp(g + .09, LIVELLO + .36, smooth((d + .4) / 1.5)); };
const SCHIUMA_Y = Array.from({ length: 129 }, (_, i) => quotaSchiuma(i / 128)); // la stessa quota, letta in fretta
export const altaSchiuma = t => { const f = clamp(t, 0, 1) * 128, i = Math.min(127, Math.floor(f)); return lerp(SCHIUMA_Y[i], SCHIUMA_Y[i + 1], f - i); };

// Quota della schiuma sotto un punto, o null se lì non ce n'è. `tutta` = il ponte è finito; altrimenti ci sono solo i due capi sulla ceramica.
const LINEA = Array.from({ length: 129 }, (_, i) => suTaglio(i / 128));
export function suSchiuma(x, z, tutta) {
 if (x < 30 || x > 54 || z < 25 || z > 36) return null; let i = 0, m = 1e9; const prova = k => { const o = LINEA[k], d = (o.x - x) ** 2 + (o.z - z) ** 2; if (d < m) { m = d; i = k; } };
 for (let k = 8; k <= 120; k += 8) prova(k); for (let k = i - 7, f = i + 7; k <= f; k++) prova(clamp(k, 0, 128)); const o = LINEA[i], t = (i + ((x - o.x) * Math.cos(o.a) + (z - o.z) * Math.sin(o.a)) / (TAGLIO.lungo / 128)) / 128;
 const v = Math.abs((x - o.x) * o.nx + (z - o.z) * o.nz); if (t < CAPI[0] || t > CAPI[1] || v > TAGLIO.mezza(t) + .05 || !tutta && t > RIVE[0] && t < RIVE[1]) return null; return altaSchiuma(t);
}

// --- cose stese sulla strada, che si calpestano
const steso = (o, k = {}) => ({ ...q(o), a: o.a, l: px(o.rx) * 2, w: px(o.ry) * 2, ...k });
export const SPUGNA = steso(D.sponge, { h: .4 }), COTONE = D.cotton.map(o => steso(o, { h: .2 })), POZZA = steso(D.puddles[0]);
export const FIOC = { ...q(D.swab), a: D.swab.a, l: px(D.swab.half) * 2, r: .13, testa: .27, lunga: 1.25 };
export const FIOC2 = { x: 19.7, z: 14.75, a: -.09, l: 5.7, r: .13, testa: .27, lunga: 1.25 }; // quello fuori strada
// L'asciugamano è steso sul labbro del lavabo: sale fino al bordo arrotolato, da cui si salta, e finisce sulle piastrelle.
export const TELO = { ...steso(D.towel), lancio: px(D.towel.rx) * .56, cima: .98, orlo: .13 };
export function altoTelo(u, v) { // quota del tessuto; `u` lungo la marcia dal centro
 const o = fuoriDa(TELO, u, v), g = conca(o.x, o.z); if (u > TELO.lancio) return g + TELO.orlo;
 const k = (u + TELO.l / 2) / (TELO.lancio + TELO.l / 2); return Math.max(g + TELO.orlo, lerp(g + .05, TELO.cima, smooth(k * .5) * 2));
}
// Una cosa morbida: la ruota comincia a salire un poco prima del bordo (`sale`), così sul bordo è già in cima e non ci entra dentro.
const cuscino = (o, x, z, sale) => { const { u, v } = locale(o, x, z), m = Math.min(o.l / 2 - Math.abs(u), o.w / 2 - Math.abs(v)); return m > -sale ?
  o.h * smooth((m + sale) / sale) : 0; };
const bastoncino = (o, x, z) => { const { u, v } = locale(o, x, z), k = o.l / 2 - Math.abs(u); if (k < 0 || Math.abs(v) > .5) return 0;
  const r = k < o.lunga ? o.testa : o.r; return 2 * r * smooth((r + .3 - Math.abs(v)) / .3); };

// Altezza di ciò che si vede sotto un punto. La schiuma non conta: che ci sia lo sa la gara.
export function terreno(x, z) {
 const g = conca(x, z);
 if (z < 21 && x > 42) { const { u, v } = lungoSpazzola(x, z); if (suSpazzola(u, v)) return altaSpazzola(u) +
   (u > SETOLE.da && u < SETOLE.fino && Math.abs(v) < .8 ? SETOLE.alte : 0); }
 if (x < 21 && z > 26) { const { u, v } = locale(TELO, x, z); if (Math.abs(v) <= TELO.w / 2 && Math.abs(u) <= TELO.l / 2) return altoTelo(u, v); }
 if (x < 30 && z > 30) return g + cuscino(SPUGNA, x, z, .45);
 if (x > 60) for (const o of COTONE) { const h = cuscino(o, x, z, .35); if (h) return g + h; }
 return z < 16 && x < 28 ? g + Math.max(bastoncino(FIOC, x, z), bastoncino(FIOC2, x, z)) : g;
}
for (const p of P) p.h = terreno(p.x, p.z);

// --- cose che fermano. h = quanto sono alte
export const SAPONI = D.soaps.map(o => ({ ...q(o), r: px(o.r), h: .78 }));
export const FLACONI = D.bottles.map(o => ({ ...q(o), r: px(o.r), tipo: o.variant }));
export const RUBINETTO = { x: LAVABO.x, z: 14.5, r: 1.35, h: 3.3, bocca: { x: LAVABO.x, y: 1.75, z: 19.35 } };
export const MANOPOLE = [-1, 1].map(s => ({ x: RUBINETTO.x + s * 3.35, z: RUBINETTO.z - .25, r: .95, caldo: s < 0 }));
// Fuori dalla strada, spostati quel tanto che basta perché non tocchino il lavabo.
export const PETTINE = { x: 11.6, z: 47.2, a: -.31, l: 14, w: 3.6 }, DENTIFRICIO = { x: 67, z: 47.6, a: .06, l: 11, w: 4 };
export const PIANTA = { x: 74.3, z: 9.6, r: 2.7 }, VASO = { x: 62.6, z: 19.4, r: 1.2, h: 3.1, a: 1.92 };
// La papera: all'inizio sbarra l'imbocco della schiuma, di traverso, appoggiata alla riva; poi la corrente la porta a galleggiare dietro il ponte.
export const PAPERA = { lunga: 5.2, larga: 3.4, chiude: { x: px(2169), z: px(1288), a: 1.71 }, riposa: { x: 38.1, z: 24.3, a: .12 } };
// Ciò che ferma le auto finché la papera è lì: tre cerchi in fila, larghi come lei.
export const SBARRA = [-1.5, 0, 1.5].map(u => ({ ...fuoriDa(PAPERA.chiude, u, 0), r: u ? 1.35 : 1.7 }));
// Dove la schiuma tocca la ceramica c'è dall'inizio; in mezzo, fra questi due punti, all'inizio c'è solo acqua.
export const RIVE = (() => { const asciutto = t => { const o = suTaglio(t); return !inAcqua(o.x, o.z, .11); }; let a = .05, b = .95;
  while (asciutto(a)) a += .001; while (asciutto(b)) b -= .001; return [a, b]; })();
// Quando il rubinetto si apre: secondi. Il getto, la papera che parte e arriva, la schiuma che comincia a salire; a `durata` il passaggio è aperto (gli
// stessi tempi in `70f-bagno-3d.js`) e a `finito` il ponte ha raggiunto l'altra riva: corre più svelto di qualunque auto.
export const APRE = { getto: .25, parte: .35, arriva: 1.5, sale: .6, durata: 1.2, finito: 1.8 };

// Gli oggetti della scena che fermano un'auto, in cerchi [x, z, raggio]. Le saponette le ha già il gioco.
const fila = (o, r, l = o.l) => { const L = l - 2 * r, n = Math.max(1, Math.ceil(L / r)); return Array.from({ length: n + 1 }, (_, i) => ({ ...fuoriDa(o, (i / n - .5) * L, 0), r })); };
export const LUMI = [10.6, 13.4, 16.2].map(x => ({ x, z: 3.05, r: .74 }));
export const OGGETTI = [...FLACONI.map((o, i) => ({ x: o.x, z: o.z, r: [2.24, 1.99, 1.3][i] })), { ...RUBINETTO }, ...MANOPOLE, ...LUMI, { ...PIANTA, r: PIANTA.r * 1.05 }, ...fila(PETTINE, 1.8), ...fila(DENTIFRICIO, 1.9)]
  .map(({ x, z, r }) => ({ x, z, r }));
// Il barattolo rovesciato: dove resta coricato.
export const CORICATO = { x: VASO.x + Math.cos(VASO.a) * (VASO.r + VASO.h / 2), z: VASO.z + Math.sin(VASO.a) * (VASO.r + VASO.h / 2), r: 1.55 };
const p0 = aP(0); export const PARTENZA = { x: p0.x, z: p0.z, a: p0.a };
export { D, lerp };
