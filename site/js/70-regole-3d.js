/* Tiny Track Rivals — regole della vista 3D (R1). Script classico, senza schermo: gira anche in Node.
 * Vale solo quando `race.regole3d` esiste, cioè nelle gare veloci con la vista 3D. Senza, il gioco è quello di sempre, passo per passo.
 * Tutto il resto della gara (guida, taglio curva, ripartenze, power-up, CPU, latte, zucchero, marmellata) resta del gioco. In più:
 *  1. i cordoli si sentono: di striscio respingono e frenano, di petto si scavalcano perdendo velocità;
 *  2. la scorciatoia è chiusa finché il pane non atterra, al secondo giro;
 *  3. chi resta fuori dalla pista troppo a lungo o troppo lontano riparte da dove era uscito;
 *  4. chi riparte a ridosso del traguardo riparte un po' prima, così il giro conta;
 *  5. gli oggetti solidi sono quelli che si vedono in 3D. */
(() => {
'use strict';
const VIA = 6, VOLO = 1.5, CELLA = 64, RAGGIO = 13, SOGLIA = 74, RINCORSA = 340;
const TIENI = new Set(['knife', 'ramp', 'orange_bump']), griglie = {};
// Per trovare in fretta i pezzi vicini a un'auto: una griglia di caselle da 64 pixel, costruita una volta sola.
function griglia(id, pezzi) {
  return griglie[id] ??= pezzi.reduce((g, [x, y], i) => {
    const k = Math.floor(x / CELLA) + ':' + Math.floor(y / CELLA);
    (g[k] ??= []).push(i);
    return g;
  }, {});
}
const supportato = id => !!window.TTRCordoli3D?.[id];

/* Prepara una gara nuova: mette in pista gli oggetti della scena 3D e chiude la scorciatoia. */
function crea(race, props) {
  const D = window.TTRCordoli3D?.[race.trackId];
  if (!D) return null;
  const resta = props.filter(o => TIENI.has(o.type)), solido = { solid: true, scenery: false, interactive: true };
  const crostini = D.cancello.map(([x, y]) => ({ type: 'palco-cancello', x, y, r: 15, tall: false, ...solido }));
  props.length = 0;
  props.push(...resta, ...D.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })), ...crostini);
  return {
    versione: 'R1', aperto: false, pane: null, crostini, colpi: [], via: new Array(D.pezzi.length).fill(-1),
    pezzi: D.pezzi, celle: griglia(race.trackId, D.pezzi), conti: { strusciate: 0, scavalcate: 0, fuori: 0, bordo: 0 },
  };
}

/* Una volta per passo di gara: il pane parte quando il primo è a metà del secondo giro e, atterrando, libera gli imbocchi. */
function passo(race) {
  const R = race.regole3d;
  if (R.aperto) return;
  if (R.pane === null) {
    if (race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 && c.p > .45 && c.p < .9))) R.pane = race.time;
  } else if (race.time - R.pane >= VOLO) {
    R.aperto = true;
    for (const o of R.crostini) o.solid = false;
  }
}

/* I cordoli. `n` guarda verso l'esterno della corsia, quindi il segno di `vn` dice se si esce o si rientra. */
function cordolo(c, race, SND) {
  const R = race.regole3d;
  if (c.jump > 0 || c.onBridge || c.bridgeFalling > 0 || c.tableFalling > 0 || c.respawnGrace > 0 || c.done) { c.tocca3d = null; return; }
  const prima = c.tocca3d, ora = [], K = window.TTRCore, gx = Math.floor(c.x / CELLA), gy = Math.floor(c.y / CELLA);
  for (let i = gx - 1; i <= gx + 1; i++) for (let j = gy - 1; j <= gy + 1; j++) for (const n of R.celle[i + ':' + j] || []) {
    const q = R.pezzi[n];
    if (R.via[n] > race.time || !K.circleRotatedRect({ x: q[0], y: q[1] }, c, RAGGIO)) continue;
    ora.push(n);
    if (prima?.includes(n)) continue;
    const nx = q[2] / 100, ny = q[3] / 100, vx = Math.cos(c.a) * c.speed + (c.hitVX || 0) + (c.skidVX || 0);
    const vy = Math.sin(c.a) * c.speed + (c.hitVY || 0) + (c.skidVY || 0), vn = vx * nx + vy * ny, forza = Math.abs(vn);
    const lato = Math.sign(-Math.sin(c.a) * nx + Math.cos(c.a) * ny) || 1, struscia = forza < SOGLIA;
    if (struscia) { // di striscio: respinge e frena un poco
      c.hitVX = (c.hitVX || 0) - nx * vn * 1.3;
      c.hitVY = (c.hitVY || 0) - ny * vn * 1.3;
      rallenta(c, .9, .16);
      R.conti.strusciate++;
    } else { // di petto: si passa, ma il pezzo vola via e l'auto sobbalza
      c.speed *= .95;
      c.hitYaw = Math.max(-.9, Math.min(.9, (c.hitYaw || 0) - lato * .42 * Math.min(1, forza / 260)));
      rallenta(c, .76, .3);
      R.via[n] = race.time + VIA;
      R.conti.scavalcate++;
    }
    if (c === race.player) race.cordoliMiei = (race.cordoliMiei || 0) + 1;
    if (R.colpi.length < 64) R.colpi.push({ auto: race.cars.indexOf(c), pezzo: n, forza, lato, struscia, vx: vx / 45, vz: vy / 45 });
    if (c === race.player && race.time - (R.suono ?? -1) > .11) { R.suono = race.time; SND?.sfx(struscia ? 'boxChalk' : 'boxRack'); }
  }
  c.tocca3d = ora.length ? ora : null;
}
function rallenta(c, k, t) {
  c.dynamicSlowFactor = c.dynamicSlowTime > 0 ? Math.min(c.dynamicSlowFactor ?? 1, k) : k;
  c.dynamicSlowTime = Math.max(c.dynamicSlowTime || 0, t);
}

/* Fuori pista: tre secondi per rientrare, uno solo se si è lontani. Il taglio vero e proprio lo giudica il gioco, come sempre. */
function fuori(c, near, dt, race) {
  if (c.onBridge || c.jump > 0 || c.bridgeMissActive || c.bridgeLandingActive || c.respawnGrace > 0 || near.orangeLine || near.distance < 150) {
    c.fuori3d = 0;
    return false;
  }
  c.fuori3d = (c.fuori3d || 0) + dt * (near.distance > 262 ? 3 : 1);
  if (c.fuori3d < 3) return false;
  c.fuori3d = 0;
  race.regole3d.conti.fuori++;
  return true;
}
/* Appena ripartita l'auto è protetta per 1,1 secondi e in quel tempo il traguardo non conta. A gas pieno sono 260-290 pixel: chi ripartiva
 * più vicino alla linea perdeva il giro intero. Qui riparte 340 pixel prima. */
function ripartita(c) {
  const K = window.TTRCore, p = 1 - RINCORSA / K.TRACK_LENGTH;
  if (!(c.p > p) || !c.flags.every(Boolean)) return false;
  const q = K.trackPoint(p);
  Object.assign(c, { x: q.x, y: q.y, a: K.tangent(p), p, lastP: p, routeStableP: p, auditP: p, lastCheckpoint: p });
  c.lastValidPosition = { ...c.lastValidPosition, x: q.x, y: q.y, a: c.a, p, flags: c.flags.slice() };
  return true;
}
/* Il tavolo del 3D è più grande di quello disegnato in 2D: il bordo è quello della tovaglia. */
const oltre = c => c.x < -60 || c.y < -230 || c.x > 2300 || c.y > 1500;

window.TTRRegole3D = Object.freeze({ VIA, VOLO, RINCORSA, supportato, crea, passo, cordolo, fuori, ripartita, oltre });
})();
