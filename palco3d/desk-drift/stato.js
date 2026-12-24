// Quello che succede solo sulla scrivania: righello che scatta, elastico pizzicato, inchiostro, palla di carta, matite, cadute. Il resto è in
// `motore/stato.js`. Solo lettura: non tocca mai la gara.
import { PX, clamp, lerp, smooth } from '../motore/base.js';
import { PONTE, SUOLO, terreno, altoPonte, perno } from './pista.js'; import { creaMatite, muoviMatite } from './matite.js'; import { scatto }
  from './mosse.js';
// Tempi della caduta, gli stessi della regola di gara: 1,4 secondi in tutto, il tonfo quando ne mancano 0,63; nell'inchiostro si affonda in 1,05.
const CADUTA = 1.4, TONFO = .63, AFFONDA = 1.05, VOLO = CADUTA - TONFO;

// Macchia d'inchiostro e palla di carta: il gioco dice quando sono partite e dove sono adesso.
function inchiostro(a, z, ora) { const d = a.def; return { x: d.x / PX, z: d.y / PX, a: d.a, rx: d.rx / PX, rz: d.ry / PX,
  i: 3 + (d.p * 1000 | 0) % 17, eta: ora - a.at, livello: z?.level || 0 }; }
function palla(a, z, ora) {
 const d = a.def, l = d.side || 1, dx = -Math.sin(d.a) * l, dz = Math.cos(d.a) * l, k = d.travel / PX, eta = ora - a.at,
   x = z ? z.x / PX : d.x / PX - dx * k, y = z ? z.y / PX : d.y / PX - dz * k;
 return { x, z: y, dx, dz, eta, avviso: d.warning, salto: (z?.hop || 0) / PX * 2.4, fuori: clamp((eta - d.warning - d.duration + .4) / .4, 0, 1) };
}
export const stato = {
 nuova(g, race, caso) { Object.assign(g, { gomme: [], mobiliGioco: (race.deskProps || []).filter(o => o.movable), matite: creaMatite(caso),
   scatto: null, crollo: null, pizzico: null, inchiostro: null,
   palla: null, macchiaDa: null, viste: 0, arco: 0 }); },
 quadro(g, race, dt) {
  const EV = window.TTREnvironmentEvents, s = race.environmentEvents, a = s?.active, tipo = a?.def?.kind, R = race.regole3d; g.ora = race.time;
  g.inchiostro = tipo === 'ink' ? inchiostro(a, EV.zone(s), s.elapsed) : null; if (tipo === 'ink' && g.macchiaDa !== a.at) { g.macchiaDa = a.at; g.viste = 0; }
  g.palla = tipo === 'paper' ? palla(a, EV.zone(s), s.elapsed) : null; g.gomme = g.mobiliGioco.map(o => ({ x: o.x / PX, z: o.y / PX, a: o.a, tipo: o.type }));
  g.scatto = !R ? 99 : R.mossa == null ? null : race.time - R.mossa; g.arco = scatto(g.scatto).arco;
    g.crollo = R?.pioggia == null ? null : race.time - R.pioggia;
  g.pizzico = R?.pizzico && race.time - R.pizzico.t < 1.2 ? { ...R.pizzico, eta: race.time - R.pizzico.t } : null;
 },
 // L'olio lasciato sul righello sta sull'arco, inclinato come lui.
 olio(o, g) { if (!o.deskDeck) return null; const s = o.x / PX - PONTE.x0, y = altoPonte(s, g.arco), e = .5; return {
   y: y + .02, pende: Math.atan2(altoPonte(s + e, g.arco) - altoPonte(s - e, g.arco), 2 * e) }; },
 mobili(g, dt) { muoviMatite(g.matite, g.crollo, dt, g.cars); },
 // Quota: sul righello l'arco che si vede, vibrazione compresa; oltre il bordo si precipita fino al pavimento; nell'inchiostro si affonda.
 quota(q, c, v, { vola, u, terra }, g) {
  const a = q.prima, giu = c.tableFalling || 0; q.sup = null;
  if (giu > 0) {
   q.cade = q.sotto = true; q.grazia = 0; if (!(a.giu > 0)) Object.assign(a, { vx: q.vxu, vz: q.vzu, h0: q.rh }); const nuovo = !(a.giu > 0); a.giu = giu;
   if (g.ora - (c.tuffo3d ?? -9) < AFFONDA + .2) { const t = AFFONDA - giu; if (nuovo) { q.tuffa = true;
     const v = q.rz - PONTE.z, m = PONTE.mezza + .6 - Math.abs(v); a.scosta = m > 0 && q.rx > PONTE.x0 && q.rx < PONTE.x1 ? Math.sign(v) * m : 0; }
    q.rz += a.scosta * smooth(t / .2); q.pend = -.5 * smooth(t / .35) + .12 * Math.sin(t * 9); q.piega = .3 * Math.sin(t * 7) * smooth(t / .3);
      q.via ||= t > .86;
    return lerp(a.h0, .02, clamp(t / .16, 0, 1) ** 2) - .62 * smooth((t - .14) / .7); }
   const t = CADUTA - giu, k = clamp(t / VOLO, 0, 1), avanti = .62 * t * (1 - .35 * k); q.rx += a.vx * avanti; q.rz += a.vz * avanti;
     q.pend = -1.2 * smooth(k * 1.4) * (1 - smooth((k - .86) / .14)); q.piega = (c.id % 2 ? 1 : -1) * 2.6 * k * (1 - smooth((k - .86) /
     .14)); if (k >= 1 && !a.tonfo) { a.tonfo = true; q.tonfo = true; } return lerp(a.h0, SUOLO + .02, k * k);
  }
  a.giu = 0; a.tonfo = false; q.appoggiata = q.inAlto = false; if (c.onBridge) { q.appoggiata = !vola; q.inAlto = true;
    return altoPonte(q.rx - PONTE.x0, g.arco) + (vola ? .5 * 4 * u * (1 - u) : 0); }
  if (c.environmentContact === 'ink') q.sup = 'inchiostro'; return Math.max(terra, -.4) + (vola ? .7 * 4 * u * (1 - u) : 0);
 },
 // Il suolo che si vede sotto una ruota. Il righello conta solo per chi ci sta sopra; finché è di lato, è una striscia d'acciaio posata sul legno.
 suolo(x, z, q, g) {
  const h = terreno(x, z); if (q.c.onBridge) return Math.abs(z - PONTE.z) < PONTE.mezza + .1 && x > PONTE.x0 && x < PONTE.x1 ? altoPonte(x - PONTE.x0,
    g.arco) : h;
  if (g.scatto != null) return h; const X = x - perno.x, Z = z - perno.z, c = Math.cos(PONTE.girato), s = Math.sin(PONTE.girato), d = X * c + Z * s,
    w = -X * s + Z * c;
  return d > -PONTE.perno && d < PONTE.lungo - PONTE.perno && Math.abs(w) < PONTE.mezza ? PONTE.spesso : h;
 },
};
