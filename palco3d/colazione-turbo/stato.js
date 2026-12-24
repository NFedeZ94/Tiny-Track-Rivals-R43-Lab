// Traduce la gara del gioco (pixel, giri, interruttori) in ciò che la scena sa disegnare (unità, quote, eventi). Solo lettura: non tocca mai la gara.
import { PX, DT, clamp, lerp, smooth, mod, generatore, GRAVITA } from '../motore/base.js';
import { P, N, aP, terreno, stoffa, PONTE, COLTELLO, dentro, inMarmellata } from './pista.js';
const K = globalThis.TTRCore, VOLO_PANE = 1.5;

export function creaStato() {
 const g = { cars: [], io: 0, latte: null, zucchero: null, fetta: null, ponte: false, pioggia: false, mobili: [], molla: 0, avanzata: 0, pano: 1,
   olio: [], scatole: [], cordoli: [], partita: false, t: 0 };
 let caso = generatore(7), gara = null;

 function nuova(race) {
  gara = race; caso = generatore(1 + Math.floor((race.time || 0) * 997) + race.cars.length * 13); Object.assign(g, {
    latte: null, zucchero: null, fetta: null, ponte: false, pioggia: false, molla: 0, avanzata: 0, pano: 1, partita: false, t: 0 });
  g.io = Math.max(0, race.cars.indexOf(race.player)); g.cordoli.length = 0; g.mobili = sparsi();
  g.cars = race.cars.map((c, id) => ({ id, modello: c.profile.id, c, rx: c.x / PX, rz: c.y / PX, ra: c.a, rh: 0, vz: 0, sh: 0, sv: 0, prima: {},
    lungo: (c.length || 45) / PX, deriva: 0, speed: 0, sterzo: 0 }));
 }
 // Mandorle e mirtilli sulla strada: le auto li spostano, ma non rallentano nessuno. Sono solo scena. I cereali no: quelli sono i cordoli, e si sentono.
 function sparsi() {
  const o = [], posto = (da, lungo, off) => { let q; for (let k = 0; k < 9; k++) { const p = aP(da + caso() * lungo), v = off(p); q = {
    x: p.x + p.nx * v, z: p.z + p.nz * v }; if (o.every(e => Math.hypot(e.x - q.x, e.z - q.z) > .85)) break; } return q; }, base = {
    vx: 0, vz: 0, vy: 0, gx: 0, gz: 0, y: null, colpo: 0 };
  for (let i = 0; i < 14; i++) o.push({ ...base, ...posto(.325, .085, p => (caso() - .5) * 2 * (p.w - .5)), r: .27, tipo: 'mandorla', attrito: 2,
    giro: caso() * 6 });
  for (let i = 0; i < 7; i++) o.push({ ...base, ...posto(.83, .05, () => 1.4 + caso() * 1.1), r: .32, tipo: 'mirtillo', attrito: 1.1, giro: 0 });
  return o;
 }
 function mobili(dt) {
  for (const o of g.mobili) {
   if (o.attesa > 0) { o.attesa -= dt; continue; } const s = stoffa(o.x, o.z); o.y ??= s; o.colpo = Math.max(0, o.colpo - dt);
   if (o.y < s + .6) for (const c of g.cars) if (!c.via && !c.inAlto) for (const d of [.3, -.3]) {
    const ex = o.x - c.rx - Math.cos(c.ra) * d, ez = o.z - c.rz - Math.sin(c.ra) * d, D = Math.hypot(ex, ez), m = o.r + .3;
      if (D >= m || D < 1e-6) continue; const nx = ex / D, nz = ez / D, vc = c.vxu * nx + c.vzu * nz, vo = o.vx * nx + o.vz * nz; o.x += nx * (m - D);
      o.z += nz * (m - D); if (vc > vo) { const v = (vc - vo) * 1.2; o.vx += nx * v; o.vz += nz * v; o.vy = Math.min(4.2, 1 + v * .5); o.colpo = .25;
      } }
   o.x += o.vx * dt; o.z += o.vz * dt; const a = Math.exp(-(o.attrito ?? 2.4) * dt); o.vx *= a; o.vz *= a; o.gx += o.vz * dt / o.r; o.gz -= o.vx * dt / o.r;
   if (o.y > s || o.vy > 0) { o.vy -= GRAVITA * dt; o.y += o.vy * dt; if (o.y <= s) { o.y = s; o.vy = o.vy < -2.2 ? -o.vy * .42 : 0; } } else o.y = s;
  }
 }
 // Latte e zollette: il gioco dice quando sono partiti e quanto sono larghi adesso.
 function evento(a, zona, avviso) { if (!a?.def) return null; const d = a.def, eta = gara.environmentEvents.elapsed - a.at; return {
   x: d.x / PX, z: d.y / PX, a: d.a, rx: d.rx / PX, rz: d.ry / PX, i: 3 + (d.p * 1000 | 0) % 17, eta, avviso: d.warning ?? avviso,
   livello: zona?.level || 0, lato: d.side || 1 }; }

 // Una volta per immagine. `visto` = auto già interpolata dal gioco fra due passi di gara.
 function quadro(race, visto, dt) {
  if (race !== gara) nuova(race); g.t += dt; g.partita = race.countdown <= 0;
    const R = race.regole3d, EV = window.TTREnvironmentEvents, s = race.environmentEvents;
  const primo = Math.max(...race.cars.map(c => K.racePosition(c))), io = race.player;
    g.avanzata = clamp((io.done ? 3 : K.racePosition(io)) / 3, 0, 1); g.via = race.countdown > 0 ? race.countdown : performance.now() < (
    race.startGreenUntil || 0) ? 0 : null;
  const pano = race.finished || io.done ? null : race.countdown > 0 ? smooth((race.countdown - .55) / 2.45) : 0; if (pano != null) { g.pano = pano;
    g.fineDa = 0; } else { g.fineDa = (g.fineDa || 0) + dt; g.pano = smooth((g.fineDa - .5) / 3.2); }
  g.latte = s?.active?.def?.kind === 'milk' ? evento(s.active, EV.zone(s), 2) : null; g.zucchero = s?.sugar ? evento(s.sugar, EV.sugarZone(s), 1.2) : null;
  g.ponte = R ? R.aperto : true; g.fetta = !R ? 1 : R.pane == null ? null : clamp((race.time - R.pane) / VOLO_PANE, 0, 1);
  if (!g.pioggia && primo >= 2.2) { g.pioggia = true; for (let i = 0; i < 24; i++) { const p = aP(.315 + caso() * .1), off = (caso() - .5) * 5.6;
    g.mobili.push({ vx: (caso() - .5) * 2, vz: (caso() - .5) * 2, vy: -2, gx: 0, gz: 0, r: .27, x: p.x + p.nx * off, z: p.z + p.nz * off, y: 13,
    attesa: .2 + i * .1, tipo: 'mandorla', giro: caso() * 6, colpo: 0, attrito: 2 }); } }
  g.molla = Math.max(0, g.molla - dt * .9);
  race.cars.forEach((c, n) => auto(g.cars[n], c, visto(c), dt)); for (const q of g.cars) { const b = q.c.claw > 0 && q.c.clawTarget;
    q.preda = b ? g.cars[race.cars.indexOf(b)] : null; }
  if (dt > 0) mobili(Math.min(dt, .05));
  g.olio = race.oils.filter(o => o.owner !== -1).slice(-14).map(o => { o.nata3d ??= race.time; return {
    x: o.x / PX, z: o.y / PX, r: o.r / PX, fase: o.phase || 0, resta: Math.max(0, o.t), eta: race.time - o.nata3d + .02 }; });
  g.scatole = race.pickups.map(p => ({ x: p.x / PX, z: p.y / PX, fase: p.phase || 0, pronta: !(p.cool > 0) }));
  // I colpi ai cordoli li registra la regola di gara: qui si leggono una volta sola.
  g.cordoli = R ? R.colpi.splice(0) : [];
  for (const e of g.cordoli) { const q = g.cars[e.auto]; if (q && !e.struscia) { q.sv = Math.max(q.sv, 1.5 + 1.4 * clamp(e.forza / 260, 0, 1));
    q.scossa = .28; q.latoScossa = e.lato; } }
  return g;
 }
 function auto(q, c, v, dt) {
  const x = v.x / PX, z = v.y / PX, a = q.prima, B = K.breakfastBridge; Object.assign(q, {
    rx: x, rz: z, ra: v.a, speed: c.speed, sterzo: c.steer || 0, grazia: c.respawnGrace || 0, turbo: c.boost || 0, via: !!c.eliminated });
  const lat = -Math.sin(c.a) * (c.skidVX || 0) + Math.cos(c.a) * (c.skidVY || 0);
    q.vxu = (Math.cos(c.a) * c.speed + (c.hitVX || 0) + (c.skidVX || 0)) / PX;
    q.vzu = (Math.sin(c.a) * c.speed + (c.hitVY || 0) + (c.skidVY || 0)) / PX; q.deriva = Math.abs(Math.atan2(lat, Math.max(60, Math.abs(c.speed))));
  // quota: sul ponte la dà il gioco; in volo una parabola; a terra la tovaglia
  const salto = v.jump > 0, lama = salto && !c.onBridge, tot = c.jumpTotal || 1.13, u = salto ? clamp(1 - v.jump / tot, 0, 1) : 0, terra = terreno(x,
    z); let h = terra;
  if (lama && !a.lama) { q.pieno = c.speed > .9 * c.profile.max; q.alto0 = q.rh; q.salto = 0; g.molla = 1; q.parte = true; }
    q.capriola = lama && q.pieno; q.volo = u; q.lama = lama; q.durataVolo = tot;
  if (c.onBridge) { const t = K.breakfastProjection(v).t; h = K.breakfastSurfaceHeight(t) / PX + (salto ? Math.sin(Math.PI * u) * .55 : 0); }
  else if (c.bridgeFalling > 0) h = Math.max(terra, K.breakfastRenderHeight(c) / PX);
    else if (lama) h = lerp(Math.max(q.alto0 ?? terra, terra), terra, u) + 4 * (q.pieno ? 2.1 : 1.75) * u * (1 - u);
  q.sv -= 20 * dt; q.sh = Math.max(0, q.sh + q.sv * dt); if (q.sh <= 0) q.sv = Math.max(0, q.sv); if (!salto && !c.onBridge) h += q.sh;
    q.scossa = Math.max(0, (q.scossa || 0) - dt); q.scuote = q.scossa > 0 ? Math.sin(g.t * 46) * .16 * q.scossa / .28 : 0;
  const vz = dt > 0 ? clamp((h - q.rh) / dt, -9, 9) : 0; q.vz = lerp(q.vz, vz, .4); q.aria = salto; q.inAlto = salto || c.onBridge;
    q.cade = c.bridgeFalling > 0; q.aTerra = !salto && !c.onBridge && !q.cade;
  q.pend = salto ? clamp(q.vz * .06, -.38, .38) : c.onBridge ? Math.atan2((K.breakfastSurfaceHeight(K.breakfastProjection(v).t +
    .02) - K.breakfastSurfaceHeight(K.breakfastProjection(v).t - .02)) / PX, .04 * B.length / PX) * Math.cos(v.a - B.angle) : q.cade ? .3 : 0;
  q.atterra = a.aria && !q.aria; q.rh = h; q.sup = q.aTerra ? c.wasInJam ? 'marmellata' : c.environmentContact === 'milk' ? 'latte' :
    c.sugarResidueContact ? 'zucchero' : null : null; a.lama = lama; a.aria = q.aria;
 }
 return { g, nuova, quadro };
}
