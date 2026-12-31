/* Tiny Track Rivals — Terrazza Veloce in 3D: il vento, il cappello, la rampa sulla pozza, il tubo, la tartaruga. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`. La mappa è quella finale del proprietario (`30b-season-rules.js`) e resta com'è: strada e vicolo fra i vasi.
 * Le misure della scena, in pixel, stanno in `70a-cordoli-terrazza.js` e sono quelle che si vedono; gli attrezzi comuni in `70c-attrezzi-gara-3d.js`.
 *  - La scorciatoia è il vicolo fra i vasi. Al primo giro lo chiude un cappello di paglia. Quando il primo, nel secondo giro, gira attorno alla lanterna e lo ha
 *    davanti, arriva una raffica: il cappello si alza, gli vola sopra e si infila sulla lanterna. Il vicolo resta aperto.
 *  - Da lì il vento torna ogni nove secondi e spinge tutti dalla stessa parte: chi guida deve sterzare un po' contro. Un attimo prima corrono le girandole.
 *  - Sul primo rettilineo l'annaffiatoio gocciola e fa una pozza: lì si tiene poco. A sinistra si passa all'asciutto; a destra una doga scollata fa da rampa.
 *  - Il tubo dell'acqua attraversa il rettilineo di destra in due punti: un sobbalzo, e per un attimo le gomme tengono meno.
 *  - Un vaso rovesciato sta fermo sulla strada; la sua terra frena chi ci passa sopra. Verso l'esterno la strada è libera.
 *  - Una tartaruga attraversa piano piano il rettilineo di sinistra. Se la toccano si chiude nel guscio, si ferma un momento e poi riparte.
 *  - Leggeri: tre limoni. Chi li urta li fa rotolare via.
 *  - All'ultimo giro la buganvillea perde i petali: è solo scena.
 * Tutto il resto (progressi, taglio curva, ingresso e uscita dalla scorciatoia) lo giudica la mappa, come sempre. */
(() => {
'use strict';
const S = window.TTRSeason.get('terrazza-veloce'), D = S.track, DR = S.rules, K = window.TTRCore, { clamp, mod } = K, B = D.shortcuts[0];
const A = window.TTRAttrezziGara3D, { dolce, dentro, conta, colpo, sente, solido, muro, viaggio, ora } = A;
const misure = () => window.TTRCordoli3D['terrazza-veloce'];

/* --- Il vento. `t` = secondi da quando è arrivata la prima raffica, quella del cappello; null finché non è arrivata. Restituisce quanto soffia, da 0 a 1. */
const RAFFICA = { giro: 9, dura: 2.6, avviso: 1.2, forza: 70 };
function soffia(t) {
  if (t === null || !(t >= 0)) return 0;
  const s = mod(t, RAFFICA.giro);
  return s >= RAFFICA.dura ? 0 : dolce(s / .45) * dolce((RAFFICA.dura - s) / .65);
}
// L'avviso: sale poco prima di ogni raffica e la accompagna. Lo seguono le girandole.
function avvisa(t) {
  if (t === null) return 0;
  const s = mod(t, RAFFICA.giro);
  return Math.max(soffia(t), dolce((s - RAFFICA.giro + RAFFICA.avviso) / .5));
}
// Quanto spinge, in pixel al secondo; null quando non soffia. È uguale in tutta la terrazza.
function vento(x, y, t, race) {
  const f = race ? RAFFICA.forza * soffia(viaggio(race, t)) : 0;
  return f > 0 ? [misure().vento[0] * f, misure().vento[1] * f] : null;
}

/* --- Il fondo: la pozza dell'annaffiatoio, la terra del vaso, il tubo. Da 0 a 1. */
const bagnato = (x, y) => dentro(misure().pozza, x, y, .3), terroso = (x, y) => dentro(misure().terra, x, y, .28);
function tubo(x, y) { // quanto si è sopra il tubo
  let d = 99;
  for (const [a, b, c, e] of misure().tubo) {
    const u = c - a, v = e - b, k = clamp(((x - a) * u + (y - b) * v) / (u * u + v * v), 0, 1);
    d = Math.min(d, Math.hypot(x - a - u * k, y - b - v * k));
  }
  return dolce((24 - d) / 14);
}
const POZZA = .62, TUBO = .3;
// Quanto tengono le gomme, da 0 a 1.
const presa = c => c.jump > 0 ? 1 : Math.min(1 - POZZA * bagnato(c.x, c.y), 1 - TUBO * tubo(c.x, c.y));

/* --- La doga scollata: in cima si vola sopra la pozza. */
const VOLO = { dura: 1.08, minima: 95, spinta: 330 }; // un filo più veloce di chi resta a terra: la doga è stretta, e chi la centra ci guadagna qualcosa
const rampa = A.rampa({ misura: () => misure().doga, volo: VOLO }); // il rumore del salto lo fa `rumori`

/* --- La tartaruga. Dove sta dipende solo dal suo tempo, che è quello della gara meno le volte che si è fermata: online basta raccontare quelle.
 * `R.tarta` = { ferma: secondi passati chiusa, chiusa: da quando lo è adesso, o null }. */
const TARTA = { chiude: 2.4, avanti: .35 };
const suoTempo = (q, t) => t - q.ferma - (q.chiusa === null ? 0 : clamp(t - q.chiusa, 0, TARTA.chiude));
function tartaruga(s) { // `s` = secondi suoi
  const { da, a, passo, sosta } = misure().tartaruga, giro = 2 * (passo + sosta), n = mod(s, giro), va = n < passo + sosta, u = va ? n : n - passo - sosta, k = clamp((u - sosta) / passo, 0, 1);
  const [P, Q] = va ? [da, a] : [a, da], cammina = k > 0 && k < 1;
  return { x: P[0] + (Q[0] - P[0]) * k, y: P[1] + (Q[1] - P[1]) * k, a: Math.atan2(Q[1] - P[1], Q[0] - P[0]), vx: cammina ? (Q[0] - P[0]) / passo : 0, vy: cammina ? (Q[1] - P[1]) / passo : 0, cammina };
}
function muoveTartaruga(race, R, adesso) {
  const q = R.tarta;
  if (q.chiusa !== null && adesso - q.chiusa >= TARTA.chiude && !R.segue) { q.ferma += TARTA.chiude; q.chiusa = null; }
  const chiusa = q.chiusa !== null && adesso - q.chiusa < TARTA.chiude, P = tartaruga(suoTempo(q, adesso));
  Object.assign(R.guscio, { x: P.x, y: P.y, a: P.a, vx: chiusa ? 0 : P.vx, vy: chiusa ? 0 : P.vy });
}

/* --- Le cose leggere: tre limoni. Rimbalzano sul vaso rovesciato e sulla doga; il tubo per loro è un dosso, e scavalcandolo perdono la corsa. */
const leggere = A.leggere({ D, sparsi: () => misure().sparsi,
  tipi: { limone: { frena: o => 1.05 + 7 * tubo(o.x, o.y), sfugge: 1.15, costa: .99, rotola: true, voce: 'limone' } },
  ferme: () => ({ tondi: misure().strada, pareti: [misure().doga] }) });

/* --- Gli urti. */
function urto(c, o, race, SND) {
  const v = Math.abs(c.speed);
  if (o.type === 'palco-3d') {
    if (c.jump > 0 && o.r < 48 || !K.resolveCarObstacle(c, o)) return false;
    if (o.suono) sente(c, race, SND, o.suono, v);
    return true;
  }
  if (o.type === 'palco-leggera') return false; // quelle le muove `leggere`
  if (o.type === 'palco-tartaruga') { // un guscio: tondo, duro, e quando lo toccano la tartaruga si chiude
    if (c.jump > 0 || !K.circleRotatedRect(o, c, o.r) || !K.resolveCarObstacle(c, { x: o.x, y: o.y, r: o.r, solid: true })) return false;
    window.TTRRegole3D.tocca(c, o, race);
    const q = race.regole3d.tarta;
    if (q.chiusa === null) { q.chiusa = race.time; conta(race, 'tartaruga'); }
    sente(c, race, SND, 'guscio', v);
    return true;
  }
  if (o.type !== 'palco-muro') return undefined;
  if (c.jump > 0 || o.rampa && (c.rampaSu || rampa.sale(c, { x: c.x - Math.cos(c.a) * 30, y: c.y - Math.sin(c.a) * 30 }))) return false;
  const p = A.parete(c, o);
  if (!p || !K.resolveCarObstacle(c, p)) return false;
  window.TTRRegole3D.tocca(c, p, race);
  if (o.suono) sente(c, race, SND, o.suono, v);
  return true;
}

/* --- La strada. */
const tiene = q => 1 - TUBO * tubo(q.x, q.y); // quello che del fondo sa già chi guida per la CPU: alla pozza e alla terra la traiettoria passa accanto
const via = A.scorciatoia({ D, DR, B, presa: tiene });
/* Quello che si sente solo guidando: la doga che scatta, lo splash, la terra sotto le ruote, il tubo. `q` = dove si vede l'auto: online è un po' più avanti di dove
 * la sa il server. */
function rumori(c, race, SND, q = c) {
  const vola = c.jump > 0, salta = vola && c.jumpTotal > .9;
  if (salta && !c.volava3d) SND.sfx('doga');
  c.volava3d = salta;
  if (vola) return;
  const corre = Math.abs(q.speed ?? c.speed) > 60, su = bagnato(q.x, q.y) > .25 && corre, terra = terroso(q.x, q.y) > .25 && corre, passa = tubo(q.x, q.y) > .8;
  if (su && !c.pozza3d && race.time - (c.splash3d ?? -9) > .8) { c.splash3d = race.time; SND.sfx('splash'); }
  if (terra && race.time - (c.terra3d ?? -9) > .24) { c.terra3d = race.time; SND.sfx('terriccio'); }
  if (passa && !c.tubo3d) SND.sfx('tubo');
  c.pozza3d = su;
  c.tubo3d = passa;
}
/* Falso quando l'auto non corre più: riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const mio = c === race.player && SND, v = c.speed;
  if (window.TTRRegole3D.testardo(c, race)) c.elimProtection = c.respawnGrace = 0; // chi riparte sempre dallo stesso punto si può eliminare
  rampa.passo(c, prima, race, SND);
  const aria = c.jump > 0 || c.respawnGrace > 0 ? null : vento(c.x, c.y, race.time, race);
  if (aria) { c.x += aria[0] * dt; c.y += aria[1] * dt; }
  const sana = DR.environment(c, prima, dt, via.vista(race), recover, { sfx: () => {} });
  if (c.seasonTextureIndex >= 0) { // il tubo della mappa in 2D era un tratto di strada intero: qui sono due passaggi, e li sente chi ci passa sopra
    if (Math.abs(c.speed - v * Math.exp(-dt * .12)) < 1e-6) c.speed = v;
    c.seasonTextureIndex = -1;
    c.seasonTextureHop = 0;
  }
  if (!sana) return false;
  if (!(c.jump > 0) && c.speed > 70) {
    const f = terroso(c.x, c.y), g = bagnato(c.x, c.y);
    if (f > 0 || g > 0) c.speed = Math.max(70, c.speed * Math.exp(-dt * (3.4 * f + .42 * g)));
  }
  if (mio) rumori(c, race, SND);
  return true;
}

/* --- La CPU. */
const guida = (c, race, s) => via.guida(c, race, s);
/* Da che parte si gira un'auto della CPU ferma contro qualcosa sulla strada: verso la corsia libera, 1 a destra, -1 a sinistra. Zero se non lo so, o se guida
 * una persona: allora vale il suo volante. */
function svincola(c, o, race) {
  if (!c.pilota3d && !(c.aiRecoveryUntil > race.time)) return 0;
  const q = K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), verso = Math.cos(c.a - D.tangent(q.p)) > 0 ? 1 : -1;
  const vicina = misure().strada.find(([x, y, r]) => Math.hypot(o.x - x, o.y - y) < r + 12);
  return vicina ? vicina[3] * verso : 0;
}
/* Sulla doga ci va chi, nella ressa del primo rettilineo, è a destra e a sinistra non ha posto; e ogni tanto qualcuno anche solo per il gusto di saltare. Chi ha
 * deciso di andarci non ci ripensa, a meno che non ci arrivi. */
function vuoleDoga(c, race) {
  const [x, y, , l, w] = misure().doga, piede = x - l - c.x;
  if (piede > 430 || piede < -2 * l || Math.abs(c.y - y) > 260) { c.salta3d = null; return false; }
  if (c.salta3d == null) c.salta3d = piede > 120 && c.speed > 150 && (c.id * 5 + (c.lapsCompleted || 0) * 4) % 9 === 1;
  if (!c.salta3d && piede > 120 && c.speed > 150 && c.y > y - 48) c.salta3d = race.cars.some(o => o !== c && !o.done && !(o.jump > 0) && o.x - c.x > -60 && o.x - c.x < 130 && c.y - o.y > 6 && c.y - o.y < 80);
  if (c.salta3d && !c.rampaSu && piede < 14 && Math.abs(c.y - y) > w + 8) c.salta3d = false; // non ci è arrivato: passa accanto
  return c.salta3d;
}
/* Quello che la CPU deve scansare: i limoni, se costa poco; il vaso; la tartaruga, da davanti o da dietro come conviene; la doga e la pozza se non salta, tutto il
 * resto della strada se salta. */
function ingombri(race, c) {
  const R = race.regole3d, L = R.sparsi.filter(o => Math.hypot(o.x - c.x, o.y - c.y) < 330).map(({ x, y, vx, vy, r }) => ({ x, y, vx, vy, largo: r + 22, lungo: r + 26, costo: 45 }));
  const { strada, doga: [dx, dy, , l, w], pozza } = misure(), G = R.guscio;
  if (Math.hypot(G.x - c.x, G.y - c.y) < 420) L.push({ x: G.x, y: G.y, vx: G.vx, vy: G.vy, largo: G.r + 25, lungo: G.r + 34, costo: 240 });
  for (const [x, y, r] of strada) if (Math.hypot(x - c.x, y - c.y) < 380) L.push({ x, y, largo: r + 23, lungo: r + 40, costo: 240 });
  if (c.x > 1300 && c.x < 2500 && Math.abs(c.y - dy) < 300) {
    if (vuoleDoga(c, race)) L.push({ x: dx, y: dy - w - 62, largo: 60, lungo: l + 16, costo: 190 });
    else if (!c.rampaSu) L.push({ x: dx, y: dy, largo: w + 20, lungo: l + 12, costo: 170 }, { x: pozza[0], y: pozza[1], largo: pozza[4] + 6, lungo: pozza[3], costo: 60 });
  }
  return L;
}

// Senza grafica 3D (il telefono la può perdere a metà gara) il cappello, la pozza, la doga e quello che c'è sulla strada si vedono lo stesso.
function disegna2D(g, race) {
  const M = misure(), R = race.regole3d;
  const girata = ([x, y, a], fatto) => { g.save(); g.translate(x, y); g.rotate(a); fatto(); g.restore(); };
  const scatola = (q, colore) => girata(q, () => { g.fillStyle = colore; g.fillRect(-q[3], -q[4], 2 * q[3], 2 * q[4]); });
  const macchia = (q, colore) => girata(q, () => { g.beginPath(); g.ellipse(0, 0, q[3], q[4], 0, 0, Math.PI * 2); g.fillStyle = colore; g.fill(); });
  const tondo = (x, y, r, colore) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = colore; g.fill(); };
  macchia(M.pozza, 'rgba(120,200,236,.6)');
  macchia(M.terra, '#5a3a24');
  scatola(M.doga, '#f0d28c');
  g.save();
  g.beginPath();
  for (const [a, b, c, e] of M.tubo) { g.moveTo(a, b); g.lineTo(c, e); }
  Object.assign(g, { strokeStyle: '#3f9e3a', lineWidth: 12, lineCap: 'round' });
  g.stroke();
  g.restore();
  M.strada.forEach(([x, y, r], i) => tondo(x, y, r, i ? '#d8345f' : '#d9682e'));
  if (!R.aperto) for (const [x, y, r] of M.cancello) { tondo(x, y, r, '#f0cf6a'); tondo(x, y, r * .5, '#f28c3a'); }
  for (const o of R.sparsi || []) tondo(o.x, o.y, o.r, '#ffd935');
  if (R.guscio) { muoveTartaruga(race, R, ora(race)); tondo(R.guscio.x, R.guscio.y, R.guscio.r, '#8a8f3a'); }
}

const circuito = {
  /* Gli stessi tempi stanno nella scena, `site/assets/palco3d/terrazza.js` (VOLO): il cappello trema, si alza dopo 0,3 secondi, dopo 1,15 il vicolo è libero, dopo
   * 2,7 si infila sulla lanterna. */
  durata: 1.15, suoni: [[0, 'raffica'], [.6, 'cappello'], [2.68, 'lanterna']], cordolo: ['conchiglia', 'conchiglie'],
  eventi: false, // niente foglie, terra e acqua della mappa vecchia: qui ci sono il vento, il vaso e la pozza
  pronta: (race, R) => {
    R.sparsi = R.oggetti.filter(o => o.type === 'palco-leggera');
    R.guscio = R.oggetti.find(o => o.type === 'palco-tartaruga');
    R.tarta = { ferma: 0, chiusa: null };
    muoveTartaruga(race, R, 0);
    window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, true); // anche la strada del vicolo si studia prima del via
  },
  ogni: (race, R, SND, segue) => {
    R.segue = !!segue;
    muoveTartaruga(race, R, race.time);
    const t = viaggio(race), presto = t !== null && mod(t, RAFFICA.giro) > RAFFICA.giro - RAFFICA.avviso;
    if (presto && !R.presto && race.countdown <= 0) SND?.sfx('raffica'); // la sentono tutti: il vento è uguale in tutta la terrazza
    R.presto = presto;
    if (!segue) { leggere.muove(race, R, SND); return; }
    // online: quello che il server ha detto, e quello che fa la propria auto
    leggere.parla(R, SND);
    const io = race.player;
    if (R.tarta.detta) { R.tarta.detta = false; if (A.vicino(race, R.guscio, 170)) SND?.sfx('guscio'); }
    if (SND && io && !io.done && !(race.countdown > 0)) rumori(io, race, SND, io.netRender || io);
  },
  // Il primo è nel secondo giro e gira attorno alla lanterna: il cappello lo ha davanti, e gli vola sopra la testa. In Eliminazione, dove i giri quasi non si contano
  // perché ogni manche riparte da dove si era, vale la prima volta che ci si arriva dopo venticinque secondi.
  quando: race => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 || race.mode === 'elimination' && race.time > 25 && !c.eliminated) && c.p > .6 && c.p < .9),
  oggetti: (props, M) => [...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    ...M.strada.map(([x, y, r, lato, suono]) => ({ type: 'palco-3d', x, y, r, lato, suono, ...solido })), ...M.muri.map(m => muro(m)),
    // di fianco e da davanti la doga è una parete, dalla metà in su, dove è più alta di un cordolo
    muro([M.doga[0] + M.doga[3] * .35, M.doga[1], M.doga[2], M.doga[3] * .65, M.doga[4]], { rampa: true, suono: 'legno' }),
    ...leggere.nate(), { type: 'palco-tartaruga', x: M.tartaruga.da[0], y: M.tartaruga.da[1], a: 0, r: M.tartaruga.r, vx: 0, vy: 0, solid: false, scenery: false, interactive: true }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 30, suono: 'paglia' },
  // Quando il primo sta per cominciare l'ultimo giro la buganvillea perde i petali, sul rettilineo di partenza.
  pioggia: { da: 1.92, x: 1700, y: 400, suoni: [[.3, 'petali'], [2.2, 'petali'], [4.1, 'petali']] },
  oltre: () => false, // dalla terrazza non si cade: c'è la balaustra
  ambiente, guida, urto, ingombri, svincola, presa, deriva: vento, disegna2D,
  // online: quello che il server racconta (i limoni spostati, le soste della tartaruga) e come il telefono lo rilegge
  sparsi: {
    legge: (race, stati, ms) => {
      const R = race.regole3d, q = A.ultima(stati, A.SEGRETE);
      if (q) { const chiusa = q[2] < 0 ? null : q[2] / 100; if (chiusa !== null && chiusa !== R.tarta.chiusa && race.time - chiusa < 1) R.tarta.detta = true; Object.assign(R.tarta, { ferma: q[1] / 100, chiusa }); }
      leggere.rilegge(race, stati, ms);
    },
    scrive: ({ regole3d: R }) => {
      const L = leggere.scrive(R), { ferma, chiusa } = R.tarta;
      if (ferma || chiusa !== null) L.push([A.SEGRETE, Math.round(ferma * 100), chiusa === null ? -1 : Math.round(chiusa * 100), 0, 0]);
      return L.length ? L : null;
    } },
  // online il telefono anticipa la propria auto lungo la strada; sulla doga, nella terra e accanto a quello che ferma decide il server
  online: { prevedi: true, recupera: true, pericolo: (x, y) => { const { doga: [dx, dy, , l, w], strada, terra, tartaruga: { da, a, r } } = misure();
    return Math.abs(x - dx) < l + 40 && Math.abs(y - dy) < w + 34 || Math.hypot(x - terra[0], y - terra[1]) < terra[3] + 20 || strada.some(([X, Y, R]) => Math.hypot(x - X, y - Y) < R + 45) ||
      x > Math.min(da[0], a[0]) - r - 40 && x < Math.max(da[0], a[0]) + r + 40 && Math.abs(y - (da[1] + a[1]) / 2) < Math.abs(da[1] - a[1]) / 2 + r + 30; } },
  traiettoria: { regge: () => true, sponda: 26, agio: 5, orlo: 0, larga: true, presa: tiene,
    // Alla terra del vaso la traiettoria passa accanto. Passa accanto anche alla doga e alla pozza, ma il pilota ci deve poter andare: vedi `ingombri`.
    get molli() { const [x, y, a, rx, ry] = misure().terra; return [{ x, y, a, rx: rx + 6, ry: ry + 12 }]; },
    // ci si mette in fila già davanti all'ingresso: affiancati nel vicolo non ci si passa, e chi resta fuori riparte
    corta: { giro: via.giro, regge: via.regge, su: via.su, sponda: 24, agio: 4, orlo: 4,
      get molli() { return circuito.traiettoria.molli; }, fila: { da: B.entry + .01, a: B.entry + (B.exit - B.entry) * .9 } } }, // e questa per chi passa dal vicolo
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRTerrazza3D = Object.freeze({ circuito, ambiente, guida, urto, presa, soffia, avvisa, vento, bagnato, terroso, tubo, tartaruga, suoTempo, muoveTartaruga, rampa, vuoleDoga, leggere, via, viaggio, ora, rumori, RAFFICA, VOLO, TARTA });
})();
