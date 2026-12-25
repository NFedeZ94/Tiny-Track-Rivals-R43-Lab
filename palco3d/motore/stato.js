// Traduce la gara del gioco (pixel, giri, interruttori) in ciò che la scena sa disegnare (unità, quote, eventi). Solo lettura: non tocca mai la gara.
// Vale per tutti i circuiti; quello che è di uno solo (ponti, buche, biglie, latte) lo aggiunge il suo `stato.js` con tre funzioni:
// nuova(g, race, caso), quadro(g, race, dt) e quota(q, c, v, salto, g), che restituisce l'altezza dell'auto.
import { PX, GRAVITA, clamp, lerp, smooth, generatore } from './base.js';
const K = globalThis.TTRCore;

export function creaStato(C) {
 const S = C.stato, g = { cars: [], io: 0, aperta: true, mossa: 1, avanzata: 0, pano: 1, olio: [], scatole: [], cordoli: [], rumori: [], partita: false, t: 0,
   // quello che si sente muoversi in scena: lo raccoglie chi sposta le cose, lo suona `gioco.js` se succede vicino a chi gioca
   rumore: (nome, x, z) => { if (g.rumori.length < 6) g.rumori.push([nome, x, z]); } };
 let gara = null;

 function nuova(race) {
  gara = race; const caso = generatore(1 + Math.floor((race.time || 0) * 997) + race.cars.length * 13); Object.assign(g, {
    aperta: true, mossa: 1, avanzata: 0, pano: 1, partita: false, t: 0 });
  g.io = Math.max(0, race.cars.indexOf(race.player)); g.cordoli.length = 0;
  g.cars = race.cars.map((c, id) => ({ id, modello: c.profile.id, c, rx: c.x / PX, rz: c.y / PX, ra: c.a, rh: 0, vz: 0, sh: 0, sv: 0, prima: {},
    lungo: (c.length || 45) / PX, deriva: 0, speed: 0, sterzo: 0 })); S.nuova(g, race, caso);
 }
 // Una volta per immagine. `visto` = auto già interpolata dal gioco fra due passi di gara.
 function quadro(race, visto, dt) {
  if (race !== gara) nuova(race); g.t += dt; g.partita = race.countdown <= 0; const R = race.regole3d, io = race.player;
  g.primo = Math.max(...race.cars.map(c => K.racePosition(c))); g.avanzata = clamp((io.done ? 3 : K.racePosition(io)) / 3, 0, 1);
    g.via = race.intro3d > 0 ? null : race.countdown > 0 ? race.countdown : performance.now() < (race.startGreenUntil || 0) ? 0 : null;
  // Al via si parte dall'alto e si scende sulle auto mentre la gara aspetta (`intro3d`, in secondi): quando si accende la prima luce la telecamera è ferma.
  const pano = race.finished || io.done ? null : race.intro3d > 0 && !race.calmo3d ? smooth((race.intro3d - .15) / 2.45) : 0; if (pano != null) { g.pano = pano;
    g.fineDa = 0; } else { g.fineDa = (g.fineDa || 0) + dt; g.pano = smooth((g.fineDa - .5) / 3.2); }
  // La scorciatoia: `aperta` lo dice la regola di gara, `mossa` va da 0 a 1 mentre si apre (null finché non comincia).
  g.aperta = R ? R.aperto : true; g.mossa = !R ? 1 : R.mossa == null ? null : clamp((race.time - R.mossa) / R.durata, 0, 1);
  S.quadro(g, race, dt);
  race.cars.forEach((c, n) => auto(g.cars[n], c, visto(c), dt)); for (const q of g.cars) { const b = q.c.claw > 0 && q.c.clawTarget;
    q.preda = b ? g.cars[race.cars.indexOf(b)] : null; }
  if (dt > 0) S.mobili?.(g, Math.min(dt, .05));
  g.olio = race.oils.filter(o => o.owner !== -1).slice(-14).map(o => { o.nata3d ??= race.time; return {
    x: o.x / PX, z: o.y / PX, r: o.r / PX, fase: o.phase || 0, resta: Math.max(0, o.t), eta: race.time - o.nata3d + .02, ...S.olio?.(o, g) }; });
  g.scatole = race.pickups.map(p => ({ x: p.x / PX, z: p.y / PX, fase: p.phase || 0, pronta: !(p.cool > 0) }));
  // I colpi ai cordoli li registra la regola di gara: qui si leggono una volta sola.
  g.cordoli = R ? R.colpi.splice(0) : [];
  for (const e of g.cordoli) { const q = g.cars[e.auto]; if (q && !e.struscia) { q.sv = Math.max(q.sv, 1.2 + 1.1 * clamp(e.forza / 260, 0, 1));
    q.scossa = .22; q.latoScossa = e.lato; } }
  return g;
 }
 function auto(q, c, v, dt) {
  const x = v.x / PX, z = v.y / PX, prima = q.prima, tot = c.jumpTotal || 1.13, vola = v.jump > 0; Object.assign(q, {
    rx: x, rz: z, ra: v.a, speed: c.speed, sterzo: c.steer || 0, grazia: c.respawnGrace || 0, turbo: c.boost || 0, via: !!c.eliminated,
    aria: vola, inAlto: vola, cade: false, dentro: false, sotto: false, appoggiata: false, lama: false, pend: null, piega: 0 });
  const lat = -Math.sin(c.a) * (c.skidVX || 0) + Math.cos(c.a) * (c.skidVY || 0);
    q.vxu = (Math.cos(c.a) * c.speed + (c.hitVX || 0) + (c.skidVX || 0)) / PX;
    q.vzu = (Math.sin(c.a) * c.speed + (c.hitVY || 0) + (c.skidVY || 0)) / PX; q.deriva = Math.abs(Math.atan2(lat, Math.max(60, Math.abs(c.speed))));
  const terra = C.terreno(x, z), salto = { vola, tot, u: vola ? clamp(1 - v.jump / tot, 0, 1) : 0, terra }; q.volo = salto.u; q.durataVolo = tot;
  let h = S.quota(q, c, v, salto, g); const libera = !vola && !q.inAlto && !q.cade && !q.dentro;
  // Chi scende da un gradino cade con il suo peso; chi è stato rimesso in pista sta già al suo posto.
  const salta = Math.hypot(x - (prima.x ?? x), z - (prima.z ?? z)) > 1.5; prima.x = x; prima.z = z;
  if (libera && prima.libera && !salta && h < q.rh - q.sh - .001) { q.giu = (q.giu || 0) + GRAVITA * dt; h = Math.max(h, q.rh - q.sh - q.giu * dt); }
    else q.giu = 0; prima.libera = libera;
  // il sobbalzo dei cordoli
  q.sv -= 20 * dt; q.sh = Math.max(0, q.sh + q.sv * dt); if (q.sh <= 0) q.sv = Math.max(0, q.sv); if (libera) h += q.sh;
    q.scossa = Math.max(0, (q.scossa || 0) - dt); q.scuote = q.scossa > 0 ? Math.sin(g.t * 46) * .13 * q.scossa / .22 : 0;
  const vz = dt > 0 ? clamp((h - q.rh) / dt, -9, 9) : 0; q.vz = lerp(q.vz, vz, .4); q.aTerra = libera;
  // In volo il muso segue la traiettoria, ma si raddrizza prima di toccare: si atterra sulle ruote, non di muso.
  q.pend ??= vola ? q.vz > 0 ? Math.min(.34, q.vz * .05) : Math.max(-.24, q.vz * .045) * smooth((h - terra - .12) / .9) : 0;
  q.atterra = prima.aria && !q.aria; q.rh = h; prima.lama = q.lama; prima.aria = q.aria;
 }
 return { g, nuova, quadro };
}
