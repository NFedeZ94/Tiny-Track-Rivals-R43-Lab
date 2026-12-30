/* Tiny Track Rivals — Market Rush in 3D: che cosa regge un'auto e che cosa no. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`. La mappa è quella finale del proprietario (M1, `28-market-rush.js`) e resta com'è: strada, nastro, salto.
 * Le misure della scena, in pixel, stanno in `70a-cordoli-market.js` e sono quelle che si vedono.
 *  - La scorciatoia è il nastro lungo della cassa. All'inizio è fermo e la sbarra è giù; quando il primo comincia il secondo giro la cassa suona, il nastro
 *    parte e la sbarra si alza. Da lì resta aperta per tutti.
 *  - La passata versata prende mezza strada e frena. Chi sale dritto e veloce sul cartone piegato la salta, gli altri passano di lato.
 *  - Sul rettilineo in basso un robot lavapavimenti fa sempre lo stesso giro. È solido, e dove è appena passato il pavimento è bagnato.
 *  - Davanti ai congelatori c'è la brina: le gomme tengono meno, fino all'imbocco del tornante.
 *  - Scaffali, banchi, casse, muri e fianchi del nastro sono pareti dritte.
 * Tutto il resto della strada (progressi, taglio curva, salto, ingresso e uscita dal nastro) lo giudica la mappa, come sempre: `environment` in 28. */
(() => {
'use strict';
const D = window.TTRMarketTrack, DR = window.TTRMarketRules, K = window.TTRCore, { clamp, mod } = K;
const misure = () => window.TTRCordoli3D['market-rush'];
const dolce = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
// Online l'auto propria si vede più avanti nel tempo degli avversari: `mia` è la sua ora. Il robot si vede a quell'ora, se no colpirebbe da dove non è.
const ora = race => race.mia ?? race.time;
const FIANCO = 18; // mezza larghezza di un'auto, in pixel

/* --- Il robot. Va da un capo all'altro del rettilineo serpeggiando e torna indietro. Dipende solo dall'ora della gara: online non c'è niente da spedire.
 * `da` e `a` sono punti del giro, `largo` quanto si sposta di lato, `giro` i secondi di un'andata e ritorno. Lì la strada è dritta e orizzontale. */
const ROBOT = { da: .524, a: .596, r: 34, giro: 21, largo: 58 };
const MEZZO = D.point((ROBOT.da + ROBOT.a) / 2), LUNGO = (ROBOT.a - ROBOT.da) / 2 * D.length;
function robot(t) {
  const w = Math.PI * 2 / ROBOT.giro, f = t * w, vx = -LUNGO * w * Math.sin(f), vy = 3 * w * ROBOT.largo * Math.cos(3 * f);
  return { x: MEZZO.x + LUNGO * Math.cos(f), y: MEZZO.y + ROBOT.largo * Math.sin(3 * f), vx, vy };
}
/* La scia: quanto è bagnato in (x, y), da 0 a 1. Si asciuga in ASCIUGA secondi. */
const ASCIUGA = 2.8, SCIA = 27;
function bagnato(x, y, t) {
  if (Math.abs(x - MEZZO.x) > LUNGO + SCIA || Math.abs(y - MEZZO.y) > ROBOT.largo + SCIA) return 0;
  for (let s = .2; s < ASCIUGA; s += .2) {
    const q = robot(t - s);
    if (Math.hypot(q.x - x, q.y - y) < SCIA) return dolce((ASCIUGA - s) / 1.6);
  }
  return 0;
}

/* --- La brina, da un punto all'altro del giro, larga quanto la strada; ai due capi sfuma. */
const BRINA = { da: .618, a: .692, sfuma: .008 };
function brina(c) {
  if (c.x < 2040 || c.x > 2990 || c.y < 1760) return 0;
  const q = K.nearestTrackWindow(c, D.points, (BRINA.da + BRINA.a) / 2, .06), { sfuma } = BRINA;
  return dolce((q.p - BRINA.da) / sfuma) * dolce((BRINA.a - q.p) / sfuma) * dolce((D.width(q.p) + 8 - q.distance) / 16);
}
/* Quanto tengono le gomme, da 0 a 1. `t` = l'ora a cui sta l'auto, per chi la prevede. */
const GELO = .4, ACQUA = .32;
function presa(c, race, t = race.time) {
  if (c.jump > 0 || c.onBridge) return 1;
  return Math.min(1 - GELO * brina(c), 1 - ACQUA * bagnato(c.x, c.y, t));
}

/* --- La passata: una macchia con il bordo mosso, la stessa che disegna la scena. `CONTORNO(a)` dice quanto è larga in quella direzione. */
const CONTORNO = a => 1 + .13 * Math.sin(a * 3 + 1) + .08 * Math.sin(a * 5) + .05 * Math.sin(a * 9 + 2);
function nellaPassata(x, y) {
  const [X, Y, a, l, w] = misure().salsa, c = Math.cos(a), s = Math.sin(a), dx = x - X, dy = y - Y;
  const u = (dx * c + dy * s) / l, v = (dy * c - dx * s) / w;
  return Math.hypot(u, v) < CONTORNO(Math.atan2(v, u));
}
function passata(c, race, dt, SND) {
  const dentro = !(c.jump > 0) && !c.onBridge && nellaPassata(c.x, c.y);
  if (dentro) {
    c.jamTimer = Math.max(c.jamTimer || 0, .2);
    c.speed *= Math.exp(-dt * 1.5);
    if (!c.marketSauce) {
      const { conti } = race.regole3d;
      conti.passata = (conti.passata || 0) + 1;
      if (c === race.player) SND?.sfx('jamSurface');
    }
  }
  c.marketSauce = dentro;
}

/* --- Pareti dritte: `mezzo` è mezza larghezza e mezza altezza. L'angolo dell'auto che entra di più viene spinto fuori dalla faccia più vicina, come da
 * qualunque oggetto fermo; contro uno spigolo vale lo spigolo. Restituisce il punto d'appoggio, null se non si toccano. */
const ANGOLI = [[1, 1], [1, -1], [-1, 1], [-1, -1], [0, 0]];
function parete(c, o) {
  const [W, H] = o.mezzo, cs = Math.cos(c.a), sn = Math.sin(c.a), L = c.length / 2, l = c.width / 2;
  let peggio = null;
  for (const [f, s] of ANGOLI) {
    const x = c.x + cs * f * L - sn * s * l, y = c.y + sn * f * L + cs * s * l, dx = W - Math.abs(x - o.x), dy = H - Math.abs(y - o.y);
    if (dx <= 0 || dy <= 0) continue;
    const d = Math.min(dx, dy);
    if (!peggio || d > peggio.d) peggio = { d, x, y, nx: dx < dy ? Math.sign(x - o.x) || 1 : 0, ny: dx < dy ? 0 : Math.sign(y - o.y) || 1 };
  }
  if (peggio) {
    const { d, x, y, nx, ny } = peggio;
    return { x: x + nx * (d - 20), y: y + ny * (d - 20), r: 20, solid: true };
  }
  const x = o.x + Math.sign(c.x - o.x) * (W - 3), y = o.y + Math.sign(c.y - o.y) * (H - 3);
  return Math.hypot(x - c.x, y - c.y) < L + l ? { x, y, r: 3, solid: true } : null;
}
/* Il nastro di fianco è una parete; chi sta entrando dall'imbocco o uscendo in fondo no. */
const passa = c => c.onBridge || c.marketState === 'exit' || c.marketState === 'approach' && Math.abs(c.x - D.belt.x) < D.belt.half + 12;
function urto(c, o, race, SND) {
  if (o.type === 'palco-muro') {
    if (c.jump > 0 || o.nastro && passa(c)) return false;
    const p = parete(c, o);
    if (!p || !K.resolveCarObstacle(c, p)) return false;
    window.TTRRegole3D.tocca(c, p, race);
    return true;
  }
  if (o.type !== 'palco-mobile') return undefined;
  // il robot: si rimbalza, e per un attimo le gomme sono bagnate
  if (c.jump > 0 || !K.resolveCarObstacle(c, o)) return false;
  if (race.time - (c.robot3d ?? -9) > .5) {
    const { conti } = race.regole3d;
    c.robot3d = race.time;
    c.slip = Math.max(c.slip || 0, .3);
    conti.robot = (conti.robot || 0) + 1;
    if (c === race.player) SND?.sfx('lavapavimenti');
  }
  return true;
}

/* --- La strada. Falso quando l'auto non corre più: riparte. */
const steso = D.props.find(o => o.kind === 'cardboard'); // la mappa ci mette un cartone per terra che frena: qui si vede, steso
function ambiente(c, prima, dt, race, recover, SND) {
  /* Finché la sbarra è giù, chi è all'imbocco del nastro vale come appena ripartito: la mappa così non lo fa entrare. Ha tre secondi per tornare in
   * strada, come su ogni circuito visto in 3D. */
  const chiuso = !race.regole3d.aperto && !c.marketState, q = chiuso && c.x > 2900 ? D.shortcutNearest(c) : null;
  const fermo = !!q && q.t < D.gate + .06 && q.distance < 100, grazia = c.respawnGrace || 0;
  if (fermo) {
    if (window.TTRRegole3D.fuori(c, K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), dt, race)) { recover(c, 'fuori-3d'); return false; }
    c.respawnGrace = Math.max(grazia, .5);
  }
  const finta = c.respawnGrace, corre = DR.environment(c, prima, dt, race, recover, SND);
  if (fermo && c.respawnGrace === finta) c.respawnGrace = grazia;
  if (corre) passata(c, race, dt, SND); // dopo la mappa: chi in questo passo ha preso il volo dal cartone è già sopra
  return corre;
}

/* La CPU. Finché la scorciatoia è chiusa nessuno ci prova; chi arriva al bivio quando si è appena aperta fa ancora in tempo a scegliere. La mappa fa
 * rinunciare chi trova un'altra auto all'imbocco; qui ci si mette in fila, e si rinuncia solo se davanti qualcuno è fermo. */
function guida(c, race, s) {
  const visita = c.marketChoice, chiuso = !race.regole3d.aperto, tenta = c.marketTry, manca = D.entry - (c.routeStableP ?? c.p);
  if (chiuso) Object.assign(c, { marketTry: false, marketChoice: (race.elim?.round || 0) + ':' + c.lapsCompleted });
  const ctl = DR.drive(c, race, s, race.regole3d.oggetti);
  if (chiuso) c.marketChoice = visita;
  else if (!c.marketState) {
    if (manca < -.016 || manca > .05) c.marketTry = false; // il bivio è passato
    else if (tenta && !c.marketTry) c.marketTry = !race.cars.some(o => o !== c && !o.done && o.marketState && o.marketState !== 'exit' && o.speed < 70);
  }
  return ctl;
}

// Quanto ci sta un'auto: tutto, tranne le pareti e il nastro visto di fianco.
const dentro = ([x0, y0, x1, y1], x, y) => x > x0 && x < x1 && y > y0 && y < y1;
function regge(x, y) {
  const M = misure();
  return !dentro(M.nastro, x, y) && !M.muri.some(m => dentro(m, x, y));
}
/* La strada di chi prende il nastro, per il pilota della CPU: quella di sempre fino in vista del bivio, il nastro, e poi il rientro. */
let corto = null;
function giroCorto() {
  if (corto) return corto;
  const nodi = [], ramo = t => ({ ...D.shortcutPoint(t), p: D.entry + (D.exit - D.entry) * t });
  for (let p = D.exit + .018; p < D.entry + 1 - .012; p += .0092) nodi.push({ ...D.point(p), p: mod(p, 1) });
  for (let t = .05; t < .97; t += .05) nodi.push(ramo(t));
  return corto = window.TTRPilota3D.anello(nodi, { mezza: D.laneHalf, larga: q => D.width(q.p), presa: tiene });
}
// Lontano dalla strada valgono solo la corsia gialla e il nastro: all'imbocco si entra al centro, sopra c'è un filo di gioco.
function reggeCorto(x, y) {
  if (x < 2900) return regge(x, y);
  const q = D.shortcutNearest({ x, y }), sopra = q.t > D.gate - .045 && q.t < D.merge - .015, bocca = sopra && q.t < D.gate + .03;
  if (q.distance < (bocca ? D.belt.half + 3 : sopra ? D.belt.half + 11 : 64)) return true;
  if (sopra && q.distance < 120) return false;
  return regge(x, y) && [D.entry, D.exit].some(p => K.nearestTrackWindow({ x, y }, D.points, p, .06).distance < D.width(p));
}
// La brina la conosce anche chi guida per la CPU: `q` = { x, y } sulla linea di mezzo.
const tiene = q => 1 - GELO * brina(q);

// Dove la CPU non passa volentieri: il cartone steso frena.
const molli = [{ x: steso.x, y: steso.y, a: 0, rx: steso.r + 14, ry: steso.r + 14 }];
/* Il robot, dove sarà quando l'auto arriva lì. */
function ingombri(race, c) {
  const { x, y } = robot(race.time), manca = Math.hypot(x - c.x, y - c.y);
  if (manca > 620) return [];
  const q = robot(race.time + manca / Math.max(130, c.speed));
  return [{ x: q.x, y: q.y, largo: ROBOT.r + FIANCO + 10, lungo: ROBOT.r + 40, costo: 140 }];
}

// Senza grafica 3D (il telefono la può perdere a metà gara) la brina, la passata e la scia si vedono lo stesso.
function disegna2D(g, race) {
  const t = ora(race), [X, Y, a, l, w] = misure().salsa;
  g.save();
  g.lineCap = 'round';
  g.beginPath();
  for (let p = BRINA.da; p <= BRINA.a; p += .004) { const q = D.point(p); if (p > BRINA.da) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); }
  Object.assign(g, { strokeStyle: 'rgba(206,244,255,.55)', lineWidth: D.laneHalf * 2 });
  g.stroke();
  g.beginPath();
  for (let s = 0; s < ASCIUGA; s += .1) { const q = robot(t - s); if (s) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); }
  Object.assign(g, { strokeStyle: 'rgba(70,150,215,.4)', lineWidth: SCIA * 2 });
  g.stroke();
  g.translate(X, Y);
  g.rotate(a);
  g.beginPath();
  for (let i = 0; i < 48; i++) { const q = i / 48 * Math.PI * 2, r = CONTORNO(q); g.lineTo(Math.cos(q) * r * l, Math.sin(q) * r * w); }
  g.fillStyle = '#d3200f';
  g.fill();
  g.restore();
}

const solido = { solid: true, scenery: false, interactive: true };
const muro = ([x0, y0, x1, y1], nastro) => ({ type: 'palco-muro', x: (x0 + x1) / 2, y: (y0 + y1) / 2, r: Math.hypot(x1 - x0, y1 - y0) / 2, nastro,
  mezzo: [(x1 - x0) / 2, (y1 - y0) / 2], solid: false, scenery: false, interactive: true });
const circuito = {
  /* Gli stessi tempi stanno nella scena, `site/assets/palco3d/market.js` (APRE). */
  durata: 1.5, suoni: [[0, 'cassa'], [.35, 'rullo']], cordolo: ['caramella', 'caramelle'],
  pronta: (race, R) => {
    R.robot = R.oggetti.find(o => o.type === 'palco-mobile');
    // gli eventi della mappa in 2D (bucce, uova) qui non ci sono; la passata la decide questo file. Il salto è quello largo della R24.
    Object.assign(race, { marketEvents: [], marketCartContactV1: true, r23MarketV1: true });
    window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, true); // anche la strada del nastro si studia prima del via
  },
  ogni: (race, R) => { Object.assign(R.robot, robot(race.time)); },
  quando: race => race.cars.some(c => c.lapsCompleted >= 1),
  oggetti: (props, M) => [...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })), ...M.muri.map(m => muro(m, false)),
    muro(M.nastro, true), { type: 'palco-mobile', ...robot(0), r: ROBOT.r, tall: false, ...solido }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 70, suono: 'stanga' },
  // All'ultimo giro crolla la piramide di pelati, dentro il tornante: i barattoli restano lì, fuori dalla strada.
  pioggia: { da: 2.105, x: 1279, y: 1134, suoni: [[0, 'pelati'], [.35, 'pelati'], [.6, 'pelati'], [.95, 'pelato'], [1.3, 'pelato'], [1.75, 'pelato']] },
  oltre: () => false, // muri e vetrata fermano le auto: dal pavimento non si cade
  ambiente, guida, urto, presa, ingombri, disegna2D,
  quota: c => c.onBridge ? DR.renderRampPose(c).hop / .364 : 0,
  // online: anche sul nastro si guida come a terra, quindi il telefono anticipa la propria auto; vicino alle pareti no
  online: { prevedi: true, recupera: true, pericolo: (x, y) => misure().muri.some(([x0, y0, x1, y1]) => dentro([x0 - 48, y0 - 48, x1 + 48, y1 + 48], x, y)) },
  // Prima della passata si passa sul cartone piegato, a sinistra: chi arriva svelto la salta.
  traiettoria: { regge, sponda: 24, agio: 5, molli, salti: true, presa: tiene, porta: { da: .3285, a: .3412, oltre: -96, fino: -48, invito: true },
    corta: { giro: giroCorto, regge: reggeCorto, su: c => !!c.marketState || !!c.marketTry, sponda: 24, agio: 5, orlo: 4, molli: [],
      fila: { da: D.entry - .006, a: D.entry + (D.exit - D.entry) * .74 },
      porta: { da: .3285, a: .3412, oltre: -96, fino: -48, invito: true } } }, // e questa per chi prende il nastro
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: 127, larga: D.width }), // la strada è larga 206 pixel, 254 in basso
};
window.TTRMarket3D = Object.freeze({ circuito, ambiente, guida, urto, parete, presa, brina, bagnato, nellaPassata, regge, reggeCorto, giroCorto, robot, ora,
  ROBOT, BRINA, ASCIUGA, SCIA, CONTORNO, GELO, ACQUA });
})();
