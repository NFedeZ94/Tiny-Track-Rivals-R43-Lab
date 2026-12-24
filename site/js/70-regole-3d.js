/* Tiny Track Rivals — regole della vista 3D (R2). Script classico, senza schermo: gira anche in Node.
 * Vale solo quando `race.regole3d` esiste, cioè nelle gare veloci con la vista 3D. Senza, il gioco è quello di sempre, passo per passo.
 * Tutto il resto della gara (guida, taglio curva, ripartenze, power-up, CPU, eventi del circuito) resta del gioco. In più:
 *  1. i cordoli si sentono: pezzi bassi e radi, di striscio accompagnano, di petto si scavalcano perdendo appena velocità;
 *  2. la scorciatoia all'inizio è chiusa e si apre durante la gara, con un evento che si vede e si sente;
 *  3. chi resta fuori dalla pista troppo a lungo o troppo lontano riparte da dove era uscito;
 *  4. chi riparte a ridosso del traguardo riparte un po' prima, così il giro conta;
 *  5. gli oggetti solidi sono quelli che si vedono in 3D.
 * Le differenze fra un circuito e l'altro stanno in CIRCUITI; pezzi, cancelli e oggetti in `70a-cordoli-*.js`, scritti dagli strumenti del palco. */
(() => {
'use strict';
const VIA = 6, CELLA = 64, RAGGIO = 11, SOGLIA = 50, RINCORSA = 340, SEMPRE = 1e9;
const griglie = {}, solido = { solid: true, scenery: false, interactive: true };
const CIRCUITI = {
  // La fetta di pane salta dal tostapane quando il primo è a metà del secondo giro e, atterrando, apre la scorciatoia.
  'colazione-turbo': {
    durata: 1.5, suoni: [[0, 'tostapane'], [1.5, 'fetta']], cordolo: ['cric', 'croc'],
    quando: race => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 && c.p > .45 && c.p < .9)),
    // Restano rampa, coltello e spicchio d'arancia; gli altri oggetti sono quelli della scena.
    oggetti: (props, D) => [...props.filter(o => ['knife', 'ramp', 'orange_bump'].includes(o.type)),
      ...D.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido }))],
    // Il cartone di succo: senza la fetta non ci si sale, quindi è un muro.
    chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
    // Il tavolo del 3D è più grande di quello disegnato in 2D: il bordo è quello della tovaglia.
    oltre: c => c.x < -60 || c.y < -230 || c.x > 2300 || c.y > 1500,
    giro: (K = window.TTRCore) => ({ lungo: K.TRACK_LENGTH, punto: K.trackPoint, verso: K.tangent }),
  },
  // Una biglia sta in bilico sull'orlo della buca d'oro. Appena il primo comincia il secondo giro, la stecca colpisce la bianca, che salta la corsia
  // e la manda in buca; poi la bianca torna dov'era. Gli stessi tempi stanno in `palco3d/box-di-biliardo/pista.js` (COLPO).
  'box-di-biliardo': {
    durata: 1.5, suoni: [[.7, 'stecca'], [1.25, 'biglie'], [1.42, 'buca']], volo: [.7, 2.35], cordolo: ['tic', 'fiches'],
    quando: race => race.cars.some(c => c.lapsCompleted >= 1),
    oggetti: props => props.slice(), // gli oggetti del biliardo sono già grandi come si vedono
    chiuso: ([x, y, r], i) => ({ type: 'palco-cancello', x, y, r, tall: true, resta: i === 1, ...solido }),
    // La CPU gira attorno alle biglie mobili: con una copia finta gira attorno anche a quella in bilico.
    pronta: (race, R) => race.boxBalls?.push(R.finta = { ...R.cancello[0], movable: true, finta: true }),
    // Chi gioca corre nel canale dentro la sponda: si sente il rotolio finché non salta fuori.
    ogni(race, R, SND) {
      const t = race.player?.boxTransit || 0, corre = t > .8 && t < 3.5;
      if (corre && !R.corre) SND?.sfx('canale');
      R.corre = corre;
    },
    oltre: () => false, // le sponde fermano le auto: dal tavolo non si cade
    giro: (B = window.TTRBoxTrack) => ({ lungo: B.length, punto: B.point, verso: B.tangent }),
  },
};
// Per trovare in fretta i pezzi vicini a un'auto: una griglia di caselle da 64 pixel, costruita una volta sola.
function griglia(id, pezzi) {
  return griglie[id] ??= pezzi.reduce((g, [x, y], i) => {
    const k = Math.floor(x / CELLA) + ':' + Math.floor(y / CELLA);
    (g[k] ??= []).push(i);
    return g;
  }, {});
}
const supportato = id => !!(CIRCUITI[id] && window.TTRCordoli3D?.[id]);

/* Prepara una gara nuova: mette in pista gli oggetti della scena 3D e chiude la scorciatoia. */
function crea(race, props) {
  const C = CIRCUITI[race.trackId], D = window.TTRCordoli3D?.[race.trackId];
  if (!C || !D) return null;
  const cancello = D.cancello.map(C.chiuso), restano = C.oggetti(props, D);
  props.length = 0;
  props.push(...restano, ...cancello);
  const R = {
    versione: 'R2', aperto: false, mossa: null, durata: C.durata, suoni: [], cancello, colpi: [], via: new Array(D.pezzi.length).fill(-1),
    pezzi: D.pezzi, porta: D.porta, celle: griglia(race.trackId, D.pezzi), conti: { strusciate: 0, scavalcate: 0, fuori: 0, bordo: 0 },
  };
  C.pronta?.(race, R);
  return R;
}

/* Una volta per passo di gara: quando è il momento comincia l'evento che apre la scorciatoia; alla fine il passaggio è libero. */
function passo(race, SND) {
  const R = race.regole3d, C = CIRCUITI[race.trackId];
  C.ogni?.(race, R, SND);
  if (R.mossa === null) {
    if (!C.quando(race)) return;
    R.mossa = race.time;
    R.suoni = C.suoni.slice();
  }
  const t = race.time - R.mossa + 1e-6;
  while (R.suoni.length && t >= R.suoni[0][0]) SND?.sfx(R.suoni.shift()[1]);
  // Quello che resta in campo dopo l'evento (la bianca) non si tocca solo mentre è in volo.
  if (C.volo) for (const o of R.cancello) if (o.resta) o.solid = t < C.volo[0] || t >= C.volo[1];
  if (R.aperto || t < C.durata) return;
  R.aperto = true;
  for (const o of [...R.cancello, R.finta]) if (o && !o.resta) { o.solid = false; o.pocketed = true; }
  for (const n of R.porta) R.via[n] = SEMPRE;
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
    if (struscia) { // di striscio: accompagna verso l'interno e frena un poco
      c.hitVX = (c.hitVX || 0) - nx * vn * 1.1;
      c.hitVY = (c.hitVY || 0) - ny * vn * 1.1;
      rallenta(c, .94, .12);
      R.conti.strusciate++;
    } else { // di petto: si passa, il pezzo vola via e l'auto sobbalza
      c.speed *= .975;
      c.hitYaw = Math.max(-.9, Math.min(.9, (c.hitYaw || 0) - lato * .26 * Math.min(1, forza / 260)));
      rallenta(c, .88, .2);
      R.via[n] = race.time + VIA;
      R.conti.scavalcate++;
    }
    if (c === race.player) race.cordoliMiei = (race.cordoliMiei || 0) + 1;
    if (R.colpi.length < 64) R.colpi.push({ auto: race.cars.indexOf(c), pezzo: n, forza, lato, struscia, vx: vx / 45, vz: vy / 45 });
    if (c === race.player && race.time - (R.suono ?? -1) > .11) { R.suono = race.time; SND?.sfx(CIRCUITI[race.trackId].cordolo[struscia ? 0 : 1]); }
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
function ripartita(c, race) {
  const G = CIRCUITI[race.trackId].giro(), p = 1 - RINCORSA / G.lungo;
  if (!(c.p > p) || !c.flags.every(Boolean)) return false;
  const q = G.punto(p);
  Object.assign(c, { x: q.x, y: q.y, a: G.verso(p), p, lastP: p, routeStableP: p, auditP: p, lastCheckpoint: p });
  c.lastValidPosition = { ...c.lastValidPosition, x: q.x, y: q.y, a: c.a, p, flags: c.flags.slice() };
  return true;
}
const oltre = (c, race) => CIRCUITI[race.trackId].oltre(c);

window.TTRRegole3D = Object.freeze({ VIA, RINCORSA, supportato, crea, passo, cordolo, fuori, ripartita, oltre });
})();
