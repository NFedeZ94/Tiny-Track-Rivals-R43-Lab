// Desk Drift in 3D: dove sta ogni cosa. La gara la corre il gioco di sempre (pixel, 45 = 1 unità); qui ci sono solo forme e quote.
// Percorso, vuoto, sgabello, righelli, gomme, matite e temperini sono letti dai file del gioco: una sola fonte, niente da tenere allineato.
import { clamp, lerp, smooth } from '../motore/base.js';
import { campiona } from '../motore/tracciato.js';

const D = globalThis.TTRDeskTrack, G = globalThis.TTRR45Desk, px = v => v / 45, q = o => ({ x: px(o.x), z: px(o.y) });
export const LARGA = px(D.laneHalf), ORLO = px(D.laneHalf + 5); // mezza strada, e dove stanno i cordoli
export const T = campiona(D.anchors.map(([x, y]) => [px(x), px(y), LARGA])), { P, N } = T;
// `aP(.43)` = punto al 43% del giro, come nei file del gioco. `lato` > 0 è a destra della marcia.
export const aP = p => P[Math.round(p * N) % N];
export const daStrada = (x, z) => { let d = 1e9; for (const p of P) d = Math.min(d, (p.x - x) ** 2 + (p.z - z) ** 2); return Math.sqrt(d); };
export const dentro = (L, x, z) => { let si = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) { const [a, b] = L[i], [c, d] = L[j];
  if (b > z !== d > z && x < (c - a) * (z - b) / (d - b) + a) si = !si; } return si; };
// Coordinate di un rettangolo girato: `u` lungo l'asse dal centro, `v` di traverso.
export const locale = (o, x, z) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0), X = x - o.x, Z = z - o.z; return {
  u: X * c + Z * s, v: -X * s + Z * c }; };
export const fuoriDa = (o, u, v) => { const c = Math.cos(o.a || 0), s = Math.sin(o.a || 0); return { x: o.x + u * c - v * s, z: o.z + u * s + v * c }; };
const sopra = (o, x, z, m = 0) => { const { u, v } = locale(o, x, z); return Math.abs(u) <= o.l / 2 + m && Math.abs(v) <= o.w / 2 + m; };

// --- la scrivania è a U: tre ali attorno al posto di chi ci lavora. Dove finisce il legno si cade fino al pavimento.
export const PIANO = [[-130, -170], [3790, -170], [3790, 1600], [3080, 1600], [3080, 1220], [2680, 1220], [2680, 1694], [2925, 1694], [2990, 1712],
  [3050, 1760], [3098, 1830], [3125, 1910], [3132, 2000], [3132, 2530], [-130, 2530]].map(p => p.map(px)), SUOLO = -13;
export const sulPiano = (x, z) => dentro(PIANO, x, z);
// Nel posto di chi lavora c'è uno sgabello, un poco più basso; due righelli fanno da ponte. Misure di `TTRR45Desk.solids`.
const [, ra, st, rb] = G.solids, asta = o => ({ ...q(o), l: px(o.l), w: px(o.w), a: o.a });
export const SGABELLO = { ...asta(st), h: -.35 }, SPESSO = .09;
// Ogni righello poggia sul bordo della scrivania e, all'altro capo, sul cuscino: `su` = distanza dal capo basso a cui tocca il bordo.
export const RIGHELLI = [{ ...asta(ra), alto: -1, su: px(1722 - 1694) }, { ...asta(rb), alto: 1, su: px(3111 - 3080) / Math.cos(rb.a) }].map(r => ({ ...r,
  pend: -SGABELLO.h / (r.l - r.su) }));
export const altoRighello = (r, u) => { const s = r.l / 2 - r.alto * u, h = SPESSO + r.pend * (r.su - s), capo = Math.min(1, (r.l / 2 - Math.abs(u)) / .28);
  return h - (1 - capo) * SPESSO; }; // i capi sono smussati: si sale senza gradino

// --- scorciatoia: un lago d'inchiostro e un righello flessibile che, quando scatta al suo posto, lo scavalca ad arco.
const asse = px(D.shortcutPoint(0).y), PE = px(D.shortcutPoint(0).x), PO = px(D.shortcutPoint(1).x);
export const PONTE = { z: asse, x0: 55.1, x1: 66.9, mezza: px(62), alto: 1.15, spesso: .08, perno: .45, girato: 1.12 };
PONTE.lungo = PONTE.x1 - PONTE.x0; PONTE.x = (PONTE.x0 + PONTE.x1) / 2;
export const altoPonte = (s, arco = PONTE.alto) => PONTE.spesso * clamp(Math.min(s, PONTE.lungo - s) / .3, 0, 1) + arco * Math.sin(Math.PI * clamp(s /
  PONTE.lungo, 0, 1)) ** 2;
export const sulPonte = (x, z, m = 0) => Math.abs(z - PONTE.z) <= PONTE.mezza + m && x >= PONTE.x0 && x <= PONTE.x1;
export const LAGO = { x: 60.4, z: 15.3, r: 4.4 };
const gobba = (a, da, largo) => { const d = Math.atan2(Math.sin(a - da), Math.cos(a - da));
  return Math.abs(d) < largo ? Math.cos(d / largo * Math.PI / 2) ** 2 : 0; };
export const rivaLago = a => LAGO.r * (1 + .04 * Math.sin(a * 3 + 1.2) + .03 * Math.sin(a * 5 + .4)) - 1.05 * gobba(a, 2.35, .8) + .6 * gobba(a, .75, .5);
export const inLago = (x, z, m = 0) => { const X = x - LAGO.x, Z = z - LAGO.z; return Math.hypot(X, Z) < rivaLago(Math.atan2(Z, X)) + m; };
// Il righello all'inizio è girato attorno al perno. L'elastico va dalla puntina A, sulla riva, al gancio del righello; la puntina B lo trattiene.
export const perno = { x: PONTE.x0 + PONTE.perno, z: PONTE.z };
export const sulRighello = (d, v, gira) => ({ x: perno.x + Math.cos(gira) * d - Math.sin(gira) * v, z: perno.z + Math.sin(gira) * d + Math.cos(gira) * v });
export const PUNTINA_A = { x: 65.6, z: PONTE.z - PONTE.mezza - .22, r: .2 }, GANCIO = { d: 10.1, v: -PONTE.mezza + .18 };
export const PUNTINA_B = { ...sulRighello(9.3, -PONTE.mezza - .22, PONTE.girato), r: .2 };
// L'elastico teso visto da terra: finché c'è, chi arriva alla scorciatoia ci rimbalza. Cerchi in fila.
export const ELASTICO = (() => { const g = sulRighello(GANCIO.d, GANCIO.v, PONTE.girato), n = 16; return Array.from({ length: n + 1 }, (_, i) => ({
  x: lerp(PUNTINA_A.x, g.x, i / n), z: lerp(PUNTINA_A.z, g.z, i / n), r: .32 })); })();

// Quando scatta: salta la puntina, l'elastico tira, il righello sbatte contro la puntina A e si inarca vibrando. Secondi, gli stessi della regola di gara.
export const SCATTO = { tira: .12, colpo: .5, pronto: .95 };

// --- cose del gioco: gomme, matite, evidenziatori e temperini fermi, al loro posto e grandi come sono
export const CARTOLERIA = D.objects.map(o => ({ ...q(o), a: o.a, l: px(o.len), w: px(o.w), tipo: o.type.slice(5) }));
export const FOGLI = D.papers.map(o => ({ ...q(o), a: o.a, l: px(o.rx) * 2, w: px(o.ry) * 2 }));

// --- superfici stese: tappetino, base da taglio, quaderno
export const TAPPETO = { x: 38.4, z: 47.65, a: 0, l: 46, w: 16.3 }, TAGLIO = { x: 6.3, z: 26.6, a: -.035, l: 14.4, w: 23.4 };
export const QUADERNO = { x: 18.9, z: 29.4, a: -.13, l: 10.2, w: 13, h: .3 };
export const BLOCCHETTI = [{ x: 41.4, z: 8.6, a: .1, l: 4.6, w: 4.4, h: .26, c: '#f48fc0' }, { x: 3.4, z: 12, a: -.15, l: 4.2, w: 4, h: .26, c: '#f6d255' },
  { x: 82, z: 6.8, a: .13, l: 3.8, w: 3.6, h: .26, c: '#a9d46a' }];
// Quello che è basso ci si passa sopra: l'auto comincia a salire un poco prima dello spigolo, così le ruote non entrano nella carta.
const BASSI = [QUADERNO, ...BLOCCHETTI], SALE = .3;
// Altezza di ciò che si vede sotto un punto. Il righello della scorciatoia non conta: chi ci sta sopra lo sa la regola di gara.
export function terreno(x, z) {
 for (const r of RIGHELLI) { const { u, v } = locale(r, x, z); if (Math.abs(u) <= r.l / 2 && Math.abs(v) <= r.w / 2) return altoRighello(r, u); }
 if (sopra(SGABELLO, x, z)) return SGABELLO.h; if (!sulPiano(x, z)) return SUOLO;
 for (const o of BASSI) { const { u, v } = locale(o, x, z), m = Math.min(o.l / 2 - Math.abs(u), o.w / 2 - Math.abs(v)) + SALE; if (m > 0) return o.h *
   smooth(m / SALE); }
 return 0;
}
for (const p of P) p.h = Math.max(-.4, terreno(p.x, p.z));

// --- cose grandi. Quelle alte stanno a nord della strada, così le auto si vedono sempre. h = quanto sono alte.
export const TASTIERA = { x: 38, z: 51.95, a: 0, l: 22.6, w: 7.3, h: .75 }, MOUSE = { x: 56.6, z: 51.3, a: .16, l: 3.1, w: 4.7, h: 1.45 };
export const PORTAPENNE = { x: 38.6, z: 37, r: 1.15, h: 3.1 }, CUCITRICE = { x: 48.6, z: 37.1, a: .08, l: 6.6, w: 1.5, h: 1.8 };
export const NASTRO = { x: 55, z: 35.4, a: -.25, l: 4.6, w: 1.7, h: 2.5 }, CALCOLATRICE = { x: 51.9, z: 26.4, a: .16, l: 5, w: 7.2, h: .6 };
export const BOCCETTA = { x: 68.1, z: 21.9, a: 3.85, l: 3.4, w: 2.5, h: 2.4 }, LIBRI = { x: 5.4, z: 4.6, a: .1, l: 8.4, w: 6.2, h: 3 };
export const PIANTA = { x: 14.6, z: 3.8, r: 1.5, h: 4 }, SVEGLIA = { x: 24.4, z: 3.2, r: 1.55, h: 3.3 }, LAMPADA = { x: 43.4, z: 3.8, r: 2.1, h: 15 };
export const TAZZA = { x: 82.4, z: 12.4, r: 1.35, h: 2.7 }, CASSA = { x: 80.4, z: 2.2, a: -.25, l: 3.4, w: 3, h: 5 }, MONITOR = {
  x: 61, z: -1.3, a: 0, l: 8, w: 3.4,
  h: 15 };
export const FORBICI = { x: 23.6, z: 19.2, a: .5, l: 6.4, w: 2.8 }, SQUADRA = { x: 56.4, z: 30.6, a: -.2, l: 4.8, w: 3.4 };
// Delle forbici si sentono solo i due anelli: le lame sono sottili e ci si passa sopra.
export const ANELLI = [-.72, .72].map(v => ({ ...fuoriDa(FORBICI, -FORBICI.l / 2 + .82, v), r: .74 }));
export const ROTOLI = [{ x: 81.6, z: 29.9, r: 1.05, h: .62, c: '#f2788f' }, { x: 82.4, z: 27.2, r: .9, h: .8, c: '#58b7c9' }, { x: 80.6, z: 32.6, r: .9, h: .5,
  c: '#f5c14e' }], TELEFONO = { x: 3.4, z: 50.4, a: .1, l: 3.4, w: 6.8, h: .3 };

// Gli oggetti che fermano un'auto, in cerchi [x, z, raggio]. Quelli del gioco (gomme, matite, temperini) li ha già il gioco.
const fila = o => { const r = Math.min(o.l, o.w) / 2, L = Math.max(o.l, o.w) - 2 * r, n = Math.max(1, Math.ceil(L / r)), lungo = o.l >= o.w; return Array.from({
  length: L > .05 ? n + 1 : 1 }, (_, i) => { const d = L > .05 ? (i / n - .5) * L : 0; return { ...fuoriDa(o, lungo ? d : 0, lungo ? 0 : d), r }; }); };
export const OGGETTI = [PIANTA, SVEGLIA, LAMPADA, TAZZA, { ...PUNTINA_A, r: .24 }, ...ANELLI, ...ROTOLI].map(({ x, z, r }) => ({ x, z, r })).concat([
  CUCITRICE, NASTRO, BOCCETTA, LIBRI, CASSA, MOUSE, CALCOLATRICE, MONITOR, TELEFONO].flatMap(fila), Array.from({ length: 20 }, (_, i) => ({
    // la tastiera, dal lato della strada
  x: TASTIERA.x + (i / 19 - .5) * (TASTIERA.l - 2.2), z: TASTIERA.z - TASTIERA.w / 2 + 1.1, r: 1.1 })));
const p0 = aP(0); export const PARTENZA = { x: p0.x, z: p0.z, a: p0.a };
export { D, lerp };
