/* Tiny Track Rivals — Lab Finale in 3D: la calamita, l'azoto, l'ancoretta, il fluido, il peso, il piatto girevole. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`. La mappa è quella finale del proprietario (`30b-season-rules.js`) e resta com'è: strada e due scorciatoie.
 * Le misure della scena, in pixel, stanno in `70a-cordoli-laboratorio.js` e sono quelle che si vedono; gli attrezzi comuni in `70c-attrezzi-gara-3d.js`.
 *  - La prima scorciatoia passa fra le provette e la chiude un muretto di biglie d'acciaio. Quando il primo ci arriva nel secondo giro, una provetta che frizza fa
 *    saltare il tappo: colpisce una calamita, che si stacca dall'asta, passa sopra le biglie e se le porta via. Da lì resta aperta.
 *  - La seconda è una lunga vaschetta di vetro piena d'acqua. Poco più avanti, nello stesso giro, un termos ci versa l'azoto liquido e l'acqua gela: ci si corre
 *    sopra. È stretta e scivola come diceva la mappa (`wetGlass`), ma le sponde tengono dentro.
 *  - Sulla strada: l'agitatore magnetico, con l'ancoretta che gira e spinge via chi la tocca (si passa di qua o di là); una pozza di fluido, dura per chi corre e
 *    molle per chi va piano; un peso di ottone, che non si sposta; un piatto girevole, che da una parte porta avanti e dall'altra porta indietro.
 *  - Leggere: due provettine e due tappi di gomma. Chi li urta li fa rotolare via.
 *  - All'ultimo giro il cilindro dietro il traguardo trabocca di schiuma: è solo scena.
 * Tutto il resto (progressi, taglio curva, ingresso e uscita dalle scorciatoie) lo giudica la mappa, come sempre. */
(() => {
'use strict';
const S = window.TTRSeason.get('lab-finale'), D = S.track, DR = S.rules, K = window.TTRCore, { clamp } = K, [RACK, VETRO] = D.shortcuts;
const A = window.TTRAttrezziGara3D, { dolce, visto, dentro, conta, colpo, sente, solido, muro, ora } = A;
const misure = () => window.TTRCordoli3D['lab-finale'];

/* --- Quando si aprono le scorciatoie. `R.mossa` è l'ora del tappo che salta, come in ogni circuito; `R.gela` quella in cui il termos comincia a versare, null finché
 * non lo fa. Gli stessi tempi stanno nella scena, `site/assets/palco3d/laboratorio.js` (PRENDE e GELA). Una gara che le apre dal via (le lezioni, la Carriera di una volta) le trova aperte tutte e due. */
const GELA = 2.2, SUONI_GELA = [[.05, 'azoto'], [1.05, 'gelo']];
const oraGela = R => R.gela ?? (R.mossa !== null && R.mossa < 0 ? R.mossa : null); // aperta dal via: gelata già prima che si parta
const gelata = (race, t = race.time) => { const da = oraGela(race.regole3d); return da !== null && t - da >= GELA; };
// Il primo è nel secondo giro e arriva fra `da` e `a`. In Eliminazione, dove i giri quasi non si contano perché ogni manche riparte da dove si era, vale la prima
// volta che ci si arriva dopo venticinque secondi.
const arriva = (race, da, a) => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 || race.mode === 'elimination' && race.time > 25 && !c.eliminated) && c.p > da && c.p < a);
function versa(R, da, adesso = da) {
  R.gela = da;
  R.suoniGela = SUONI_GELA.filter(([t]) => da + t > adesso - .5);
}

/* --- L'ancoretta dell'agitatore gira sempre, uguale per tutti: basta l'ora. Il piatto porta con sé chi ci passa sopra, in parte: `x`, `y` in pixel. */
const angolo = t => misure().ancoretta[5] * t;
const TRASCINA = .55;
function trascina(x, y) { // quanto spinge il piatto, in pixel al secondo; null se non ci si è sopra
  const [X, Y, r, gira] = misure().piatto, dx = x - X, dy = y - Y, d = Math.hypot(dx, dy);
  if (d >= r) return null;
  const f = gira * TRASCINA * dolce((r - d) / 14);
  return [-dy * f, dx * f];
}

/* --- Il fluido: chi corre ci passa come sull'asciutto, chi va piano affonda. */
const DURO = 235, AFFONDA = 1.8, PIANO = 90;
const fluido = (x, y) => dentro(misure().fluido, x, y, .2); // da 0 a 1
const molle = c => c.speed < DURO && !(c.jump > 0) && fluido(c.x, c.y) > .15;

/* --- Le cose leggere: due provettine e due tappi. Rimbalzano sul peso; sul fluido si fermano prima. */
const frena = base => o => base + 3 * fluido(o.x, o.y);
const leggere = A.leggere({ D, sparsi: () => misure().sparsi,
  tipi: { provetta: { frena: frena(1.1), sfugge: 1.2, costa: .992, rotola: true, voce: 'provettina' }, tappo: { frena: frena(1.35), sfugge: 1.1, costa: .985, rotola: true, voce: 'gommino' } },
  ferme: () => ({ tondi: misure().strada, pareti: [] }) });

/* --- Gli urti. */
function urto(c, o, race, SND) {
  const v = Math.abs(c.speed);
  if (o.type === 'palco-3d') {
    if (c.jump > 0 && o.r < 48 || !K.resolveCarObstacle(c, o)) return false;
    if (o.suono) sente(c, race, SND, o.suono, v);
    return true;
  }
  if (o.type === 'palco-leggera') return false; // quelle le muove `leggere`
  if (o.type !== 'palco-muro') return undefined;
  if (c.jump > 0 || o.tappo && gelata(race)) return false; // gelata l'acqua, dai due capi della vaschetta si sale
  const p = A.parete(c, o);
  if (!p || !K.resolveCarObstacle(c, p)) return false;
  if (o.gira) { // l'ancoretta spinge dalla parte in cui sta girando
    const x = p.x - o.x, y = p.y - o.y;
    colpo(c, -y * o.gira * .9, x * o.gira * .9);
    if (race.time - (c.ancora3d ?? -9) > .4) { c.speed *= .93; conta(race, 'ancoretta'); }
    c.ancora3d = race.time;
  } else window.TTRRegole3D.tocca(c, p, race);
  if (o.suono) sente(c, race, SND, o.suono, v);
  return true;
}

/* --- Le due scorciatoie. Ognuna ha la sua apertura; la mappa le vede chiuse finché lo sono, e chi guida per la CPU decide una volta sola per tutte e due. */
const scivola = q => { const { d, t } = vie[1].vicinoAlTaglio(q.x, q.y); return d < 34 ? 1 - .34 * dolce((t - .1) / .12) * dolce((.96 - t) / .12) : 1; };
const vie = [A.scorciatoia({ D, DR, B: RACK, presa: () => 1 }), A.scorciatoia({ D, DR, B: VETRO, presa: q => scivola(q), aperta: race => gelata(race), larga: 41, capi: 60 })];
const viste = new WeakMap();
function vista(race) { // la mappa vuole lo stato di tutti e due i cancelli: quello che non trova lo crede chiuso
  const aperte = vie.map(v => v.aperta(race));
  if (aperte.every(Boolean)) return race;
  const quali = aperte.join(), q = viste.get(race);
  if (q?.quali === quali) return q.race;
  const nuova = Object.create(race, { extraPilot: { value: { gates: vie.map((v, i) => ({ id: v.B.id, state: aperte[i] ? 'open' : 'closed' })) } } });
  viste.set(race, { quali, race: nuova });
  return nuova;
}
function guida(c, race, s) {
  const prima = vie.map(v => v.scelta(c)), ctl = DR.drive(c, vista(race), s, race.regole3d.oggetti);
  vie.forEach((v, i) => v.fila(c, race, s, prima[i]));
  return ctl;
}

/* --- La strada. Quello che si sente solo guidando: il fluido, duro o molle; il ghiaccio; il piatto. `q` = dove si vede l'auto: online è un po' più avanti di
 * dove la sa il server. */
function rumori(c, race, SND, q = c) {
  if (c.jump > 0) return;
  const v = Math.abs(q.speed ?? c.speed), f = fluido(q.x, q.y) > .2 && v > 40, g = !!c.seasonBranch?.s.wetGlass && v > 60, d = trascina(q.x, q.y) !== null;
  if (f && (!c.fluido3d || race.time - (c.passo3d ?? -9) > (v < DURO ? .34 : .2))) { c.passo3d = race.time; SND.sfx(v < DURO ? 'fluidoMolle' : 'fluidoDuro'); }
  if (g && race.time - (c.gelo3d ?? -9) > .42) { c.gelo3d = race.time; SND.sfx('ghiaccio'); }
  if (d && !c.piatto3d) SND.sfx('girevole');
  c.fluido3d = f;
  c.piatto3d = d;
}
/* Falso quando l'auto non corre più: riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  if (window.TTRRegole3D.testardo(c, race)) c.elimProtection = c.respawnGrace = 0; // chi riparte sempre dallo stesso punto si può eliminare
  const porta = c.jump > 0 || c.respawnGrace > 0 ? null : trascina(c.x, c.y);
  if (porta) { c.x += porta[0] * dt; c.y += porta[1] * dt; }
  if (!DR.environment(c, prima, dt, vista(race), recover, { sfx: () => {} })) return false;
  if (molle(c) && c.speed > PIANO) c.speed = Math.max(PIANO, c.speed * Math.exp(-dt * AFFONDA * fluido(c.x, c.y)));
  if (c === race.player && SND) rumori(c, race, SND);
  return true;
}

/* --- La CPU. Da che parte si gira un'auto ferma contro qualcosa sulla strada: verso la corsia libera, 1 a destra, -1 a sinistra. Zero se non lo so, o se guida
 * una persona: allora vale il suo volante. */
function svincola(c, o, race) {
  if (!c.pilota3d && !(c.aiRecoveryUntil > race.time)) return 0;
  const q = K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), verso = Math.cos(c.a - D.tangent(q.p)) > 0 ? 1 : -1;
  const vicina = misure().strada.find(([x, y, r]) => Math.hypot(o.x - x, o.y - y) < r + 12);
  return vicina ? vicina[3] * verso : 0;
}
/* Quello che la CPU deve scansare: le cose leggere, se costa poco; il peso e l'ancoretta sempre; il fluido, se va troppo piano per passarci sopra. */
function ingombri(race, c) {
  const L = race.regole3d.sparsi.filter(o => Math.hypot(o.x - c.x, o.y - c.y) < 330).map(({ x, y, vx, vy, r }) => ({ x, y, vx, vy, largo: r + 22, lungo: r + 26, costo: 45 }));
  const { strada, ancoretta: [ax, ay, , l], fluido: [fx, fy, , rx, ry] } = misure();
  for (const [x, y, r] of strada) if (Math.hypot(x - c.x, y - c.y) < 380) L.push({ x, y, largo: r + 23, lungo: r + 40, costo: 240 });
  if (Math.hypot(ax - c.x, ay - c.y) < 380) L.push({ x: ax, y: ay, largo: l + 24, lungo: l + 34, costo: 220 });
  if (c.speed < DURO + 25 && Math.hypot(fx - c.x, fy - c.y) < 420) L.push({ x: fx, y: fy, largo: ry + 8, lungo: rx, costo: 70 });
  return L;
}

// Senza grafica 3D (il telefono la può perdere a metà gara) le biglie, la vaschetta e quello che c'è sulla strada si vedono lo stesso.
function disegna2D(g, race) {
  const M = misure(), R = race.regole3d, t = ora(race);
  const girata = (x, y, a, fatto) => { g.save(); g.translate(x, y); g.rotate(a); fatto(); g.restore(); };
  const scatola = ([x, y, a, l, w], colore) => girata(x, y, a, () => { g.fillStyle = colore; g.fillRect(-l, -w, 2 * l, 2 * w); });
  const tondo = (x, y, r, colore) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = colore; g.fill(); };
  girata(M.fluido[0], M.fluido[1], M.fluido[2], () => { g.beginPath(); g.ellipse(0, 0, M.fluido[3], M.fluido[4], 0, 0, Math.PI * 2); g.fillStyle = '#a673ee'; g.fill(); });
  tondo(...M.piatto.slice(0, 3), '#9fd6ec');
  girata(M.piatto[0], M.piatto[1], M.piatto[3] * t, () => { g.fillStyle = '#e9f6fb'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, M.piatto[2] - 4, i * Math.PI / 2, i * Math.PI / 2 + Math.PI / 4); g.fill(); } });
  scatola(M.agitatore, '#f6fafa');
  scatola([M.ancoretta[0], M.ancoretta[1], angolo(t), M.ancoretta[3], M.ancoretta[4]], '#d23b42');
  scatola(M.vasca, gelata(race) ? '#dff4fc' : '#4bb4e2');
  for (const [x, y, r] of M.strada) tondo(x, y, r, '#e2b04a');
  if (!R.aperto) for (const [x, y, r] of M.cancello) tondo(x, y, r, '#b9c5cd');
  for (const o of R.sparsi || []) tondo(o.x, o.y, o.r, o.tipo === 'tappo' ? '#d2433f' : '#ff5a96');
}

// Attorno all'ancoretta la traiettoria passa dalla parte interna della curva, a sinistra: per questo il centro è spostato di un filo a destra.
function attorno() { const { ancoretta: [x, y, , l], agitatore: [, , a] } = misure(); return [{ x: x - Math.sin(a) * 4, y: y + Math.cos(a) * 4, a, rx: l + 26, ry: l + 26 }]; }
// La strada di chi prende una scorciatoia, per il pilota della CPU.
// Alla vaschetta bisogna arrivare già dritti: la mappa conta come ponte anche il pezzo di strada prima del vetro, e chi lì è storto riparte.
const dritti = (x, y) => { const { d, t } = vie[1].vicinoAlTaglio(x, y); return vie[1].regge(x, y) && !(t > .09 && t < .95 && d > 41 && d < 150); };
const corsia = (i, regge) => ({ giro: vie[i].giro, regge, sponda: 24, agio: 4, orlo: 4, get molli() { return attorno(); },
  fila: { da: vie[i].B.entry + .0075, a: vie[i].B.entry + (vie[i].B.exit - vie[i].B.entry) * .9 } });
const NOMI = ['provette', 'vasca'];

const circuito = {
  // Il tappo salta dopo un decimo di secondo, la calamita passa sopra le biglie a 0,98 e torna a sbattere sull'asta a 1,72: da 1,1 il passaggio è libero.
  durata: 1.1, suoni: [[.08, 'stappo'], [.24, 'asta'], [.78, 'biglieAcciaio'], [1.72, 'asta']], cordolo: ['tappino', 'tappini'],
  eventi: false, // niente vapore, cavi e tappi che rotolano della mappa vecchia
  pronta: (race, R) => {
    R.sparsi = R.oggetti.filter(o => o.type === 'palco-leggera');
    R.ancora = R.oggetti.find(o => o.gira);
    R.gela = null;
    R.suoniGela = [];
    for (const v of NOMI) window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, v); // anche le due strade corte si studiano prima del via
  },
  ogni: (race, R, SND, segue) => {
    R.ancora.a = angolo(segue ? ora(race) : race.time);
    if (!segue && oraGela(R) === null && arriva(race, .735, .98)) versa(R, race.time);
    while (R.suoniGela.length && R.gela !== null && race.time - R.gela >= R.suoniGela[0][0]) SND?.sfx(R.suoniGela.shift()[1]);
    if (!segue) { leggere.muove(race, R, SND); return; }
    // online: quello che il server ha detto, e quello che fa la propria auto
    leggere.parla(R, SND);
    const io = race.player;
    if (SND && io && !io.done && !(race.countdown > 0)) rumori(io, race, SND, io.netRender || io);
  },
  quando: race => arriva(race, .285, .9),
  oggetti: (props, M) => [...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    ...M.strada.map(([x, y, r, lato, suono]) => ({ type: 'palco-3d', x, y, r, lato, suono, ...solido })), ...M.muri.map(m => muro(m)),
    ...M.sponde.map(m => muro(m, { suono: 'vetrino' })), ...M.tappi.map(m => muro(m, { tappo: true, suono: 'vetrino' })),
    muro([M.ancoretta[0], M.ancoretta[1], 0, M.ancoretta[3], M.ancoretta[4]], { gira: M.ancoretta[5], suono: 'ancoretta' }), ...leggere.nate()],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 30, suono: 'biglieAcciaio' },
  // Quando il primo sta per cominciare l'ultimo giro il cilindro trabocca.
  pioggia: { da: 1.92, x: 1300, y: 234, suoni: [[.2, 'elefante'], [1.5, 'elefante'], [3.1, 'elefante']] },
  oltre: () => false, // dal banco non si cade: il bordo d'acciaio è rialzato
  ambiente, guida, urto, ingombri, svincola, deriva: trascina, disegna2D,
  // online: quello che il server racconta (le cose spostate, l'ora dell'azoto) e come il telefono lo rilegge
  sparsi: {
    legge: (race, stati, ms) => {
      const R = race.regole3d, q = A.ultima(stati, A.SEGRETE);
      if (q && R.gela === null) versa(R, q[1] / 100, race.time);
      leggere.rilegge(race, stati, ms);
    },
    scrive: ({ regole3d: R }) => {
      const L = leggere.scrive(R);
      if (R.gela !== null) L.push([A.SEGRETE, Math.round(R.gela * 100), 0, 0, 0]);
      return L.length ? L : null;
    } },
  // online il telefono anticipa la propria auto lungo la strada; accanto a quello che ferma o spinge decide il server
  online: { prevedi: true, recupera: true, pericolo: (x, y) => { const { strada, ancoretta: [ax, ay, , l], tappi } = misure();
    return strada.some(([X, Y, R]) => Math.hypot(x - X, y - Y) < R + 45) || Math.hypot(x - ax, y - ay) < l + 40 || tappi.some(([X, Y]) => Math.hypot(x - X, y - Y) < 60); } },
  traiettoria: { regge: () => true, sponda: 26, agio: 5, orlo: 0, larga: true, get molli() { return attorno(); },
    corte: { provette: corsia(0, vie[0].regge), vasca: corsia(1, dritti) }, quale: c => NOMI.find((_, i) => vie[i].su(c)) || null },
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRLaboratorio3D = Object.freeze({ circuito, ambiente, guida, urto, oraGela, gelata, arriva, versa, angolo, trascina, fluido, molle, leggere, vie, vista, ora, rumori, GELA, DURO });
void visto; void clamp;
})();
