// Quello che succede solo nel bagno: rubinetto, papera, tuffi, cadute dallo spazzolino, salto dall'asciugamano, bolla di sapone, perle.
// Il resto è in `motore/stato.js`. Solo lettura: non tocca mai la gara.
import { PX, clamp, lerp, smooth } from '../motore/base.js';
import { LIVELLO, APRE, COTONE, SPAZZOLA, terreno, suSchiuma, inAcqua, conca, lungoSpazzola, suSpazzola, altaSpazzola, mezzaSpazzola } from './pista.js'; import { creaPerle, muoviPerle } from './perle.js';
// Tempi delle cadute, gli stessi della regola di gara: in acqua si affonda in 1,05 secondi; dallo spazzolino si riparte dopo 0,95 e il tonfo si sente
// quando ne mancano 0,63.
const AFFONDA = 1.05, CADUTA = .95, TONFO = .63, VOLO = CADUTA - TONFO;
// Sullo spazzolino il centro dell'auto può sporgere un filo: finché la regola non la fa cadere resta alla quota di prima.
const sporge = (x, z, h) => { if (z > 21 || x < 42) return null; const { u, v } = lungoSpazzola(x, z), a = altaSpazzola(u); return a > .3 && suSpazzola(u, v, .24) && h > a - .35 ? a : null; };
const finita = g => g.apre != null && g.apre >= APRE.durata;
export const stato = {
 nuova(g, race, caso) { Object.assign(g, { perle: creaPerle(caso), apre: null, crollo: null, flusso: null, sapone: null, spinta: null, batuffolo: null, tuffo: null }); },
 quadro(g, race) {
  const EV = window.TTREnvironmentEvents, s = race.environmentEvents, a = s?.active, d = a?.def, R = race.regole3d, z = d && EV.zone(s), eta = d ? s.elapsed - a.at : 0; g.ora = race.time;
  g.apre = !R ? 99 : R.mossa == null ? null : race.time - R.mossa; g.crollo = R?.pioggia == null ? null : race.time - R.pioggia;
  g.flusso = d?.kind === 'water' ? { livello: z?.level || 0, eta, avviso: d.warning, dura: d.duration } : null;
  g.sapone = d?.kind === 'soap' ? { x: d.x / PX, z: d.y / PX, a: d.a || 0, rx: d.rx / PX, rz: d.ry / PX, i: 2 + (d.p * 1000 | 0) % 13, eta, avviso: d.warning, livello: z?.level || 0 } : null;
  g.spinta = R?.pizzico && race.time - R.pizzico.t < 1.6 ? { x: R.pizzico.x, z: R.pizzico.y, eta: race.time - R.pizzico.t } : null;
  const b = s?.bathPad; g.batuffolo = b ? { x: b.x / PX, z: b.y / PX, a: b.a } : COTONE[1];
 },
 mobili(g, dt) { g.tuffo = muoviPerle(g.perle, g.crollo, dt, g.cars) || g.tuffo; },
 // L'olio lasciato sulla schiuma o sullo spazzolino sta alla loro quota.
 olio(o, g) { const x = o.x / PX, z = o.y / PX, h = suSchiuma(x, z, finita(g)), y = h ?? terreno(x, z), e = .4; return { y: y + .02, pende: h != null || Math.abs(y) < .01 ? 0 : clamp(Math.atan2(terreno(x + e, z) - terreno(x - e, z), 2 * e), -.6, .6) }; },
 quota(q, c, v, { vola, tot, u, terra }, g) {
  const a = q.prima, giu = c.tableFalling || 0, x = q.rx, z = q.rz;
  if (giu > 0) {
   const nuovo = !(a.giu > 0); if (nuovo) Object.assign(a, { vx: q.vxu, vz: q.vzu, h0: q.rh }); a.giu = giu; q.cade = q.sotto = true; q.grazia = 0;
   if (c.tuffo3d != null && g.ora - c.tuffo3d < AFFONDA + .2) { const t = AFFONDA - giu; if (nuovo) q.tuffa = true; q.pend = -.42 * smooth(t / .35) + .14 * Math.sin(t * 9); q.piega = .3 * Math.sin(t * 7) * smooth(t / .3); q.via ||= t > .9;
    return lerp(a.h0, LIVELLO + .02, clamp(t / .16, 0, 1) ** 2) - .72 * smooth((t - .16) / .72); }
   // giù dallo spazzolino: un mezzo giro in aria e il tonfo sulle piastrelle
   const t = CADUTA - giu, k = clamp(t / VOLO, 0, 1), terraGiu = conca(x, z), l = lungoSpazzola(x, z); if (nuovo) a.lato = Math.sign(l.v) || 1;
   const via = a.lato * Math.max(0, mezzaSpazzola(clamp(l.u, 0, 1)) + .85 - Math.abs(l.v)) * smooth(k * 1.25); q.rx -= Math.sin(SPAZZOLA.a) * via; q.rz += Math.cos(SPAZZOLA.a) * via; q.piega = a.lato * 1.5 * Math.sin(Math.PI * Math.min(1, k * .5)) * (k < 1 ? 1 : Math.max(0, 1 - (t - VOLO) * 3.2)); q.pend = -.3 * Math.sin(Math.PI * k);
   if (k >= 1 && !a.tonfo) { a.tonfo = true; q.tonfo = true; } return lerp(a.h0, terraGiu + .02, k * k) + (k >= 1 ? .12 * Math.abs(Math.sin((t - VOLO) * 14)) * Math.exp(-(t - VOLO) * 7) : 0);
  }
  a.giu = 0; a.tonfo = false; const su = suSchiuma(x, z, finita(g)), base = su ?? (inAcqua(x, z) ? LIVELLO : sporge(x, z, q.rh - q.sh) ?? terra); q.sup = su != null ? 'schiuma' : null; if (c.environmentContact === 'soap') q.sup = 'sapone';
  if (!vola) { a.salto = null; return base; } // in volo: si parte dalla quota di prima e si arriva a quella che c'è sotto
  a.salto ??= Math.max(q.rh - q.sh, base); return Math.max(base, lerp(a.salto, base, u)) + (tot > .4 ? .62 : .46) * 4 * u * (1 - u);
 },
 // Il suolo che si vede sotto una ruota: la schiuma se c'è, altrimenti ceramica, piastrelle, spazzolino, cose stese.
 suolo: (x, z, q, g) => suSchiuma(x, z, finita(g)) ?? terreno(x, z),
};
