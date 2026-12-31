/* Tiny Track Rivals — Bagno Sprint in 3D: che cosa regge un'auto e che cosa no. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`, che corrono sulla mappa finale R5-G4.1 del proprietario (`17c-bagno-sprint-g41.js`). Le misure della scena, in
 * pixel, stanno in `70a-cordoli-bagno.js` e sono quelle che si vedono.
 *  - La scorciatoia è un ponte di schiuma sull'acqua. All'inizio non c'è, e una papera di gomma sbarra l'imbocco: chi ci va contro rimbalza.
 *  - Al primo giro nel lavabo c'è poca acqua; quando il primo comincia il secondo si apre il rubinetto e il lavabo si riempie.
 *  - Nell'acqua si affonda: un secondo e si riparte; chi ci è caduto dalla schiuma riparte da prima del bivio.
 *  - Sul rettilineo di sinistra un phon si accende a intervalli regolari e soffia di lato: chi non controsterza viene spostato.
 *  - Nella conca una saponetta bagnata scivola avanti e indietro e attraversa la strada, sempre con lo stesso ritmo. È solida.
 *  - Sullo spazzolino si sta finché ce n'è: di lato si cade sulle piastrelle e si riparte da prima della rampa, che ha due guide a imbuto.
 *  - In fondo c'è la parete con lo specchio; davanti il ripiano finisce e si riparte.
 * Tutto il resto della strada (progressi, taglio curva, spugna, cotone, pozza, salti, ingresso e uscita dalla schiuma) lo giudica la mappa, come sempre:
 * `environment` in 17c. */
(() => {
'use strict';
const { track: D, rules: DR } = window.TTRBathG41, K = window.TTRCore;
// Pixel e secondi. BASSO: sotto questa altezza dallo spazzolino si scende e si sale anche di lato. ORLO: quanto può sporgere il centro dell'auto, un filo
// più di quanto la mappa lascia dopo una botta (`softenContact`). FIANCO: mezza larghezza di un'auto. RIVA: si affonda quando il centro dell'auto è
// dentro l'acqua di tanto.
const BASSO = 16, ORLO = 9, INVITO = 11, FIANCO = 18, RIVA = 14, AFFONDA = 1.05, CADUTA = 1.05, INDIETRO = .031;
const misure = () => window.TTRCordoli3D['bagno-sprint'], { clamp, mod } = K;
const dolce = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };

// Le due mappe di questo circuito (`mappa` in 70-regole-3d.js). Mentre si corre in 3D il mondo in 2D non si disegna.
const VISTE = window.TTRBathVisuals;
const mappe = { pista: 'TTRBathTrack', veste: 'TTRBathG41Veste',
  prima: { TTRBathTrack: window.TTRBathTrack, TTRBathRules: window.TTRBathRules, TTRBathVisuals: VISTE },
  poi: { TTRBathTrack: D, TTRBathRules: DR, TTRBathVisuals: Object.freeze(Object.create(VISTE || null, { render: { value() {} } })) } };

/* --- L'acqua. Al primo giro ce n'è poca: il cerchio è più piccolo e sta più vicino allo scarico, come in una conca vera. `quanta` va da POCA a 1 in SALE
 * secondi da quando si apre il rubinetto (`regole3d.sale`), e si affonda sempre dove l'acqua si vede. */
const POCA = .8, SALE = 6;
function quanta(race) {
  const s = race?.regole3d?.sale;
  return s == null ? POCA : POCA + (1 - POCA) * dolce((race.time - s - .4) / SALE);
}
function lago(k = 1) {
  const [X, Y, r] = misure().acqua, { x, y } = D.drain;
  return [x + (X - x) * k, y + (Y - y) * k, r * k];
}
function nellAcqua(x, y, race = null) {
  const [X, Y, r] = lago(race ? quanta(race) : 1);
  return Math.hypot(x - X, y - Y) < r - RIVA;
}
/* Il rubinetto si apre quando il primo comincia il secondo giro. Online ognuno se ne accorge dai giri che vede; chi arriva a gara iniziata trova il lavabo
 * già pieno. */
function rubinetto(race, R, SND) {
  if (R.sale != null) return;
  const iniziato = R.mossa !== null || race.cars.some(c => c.lapsCompleted >= 1);
  if (R.sale === undefined) R.sale = iniziato ? race.time - 99 : null;
  else if (iniziato) { R.sale = race.time; SND?.sfx('rubinetto'); }
}
// La schiuma regge solo quando il ponte è finito; i suoi due capi poggiano sulla ceramica, fuori dall'acqua, e ci sono sempre.
function bagnato(c, race) {
  if (c.jump > 0 || !nellAcqua(c.x, c.y, race)) return false;
  const q = D.shortcutNearest(c);
  return !race.regole3d.aperto || q.distance > D.shortcutHalfAt(q.t) + 10;
}
function annota(race, c, kind) {
  const log = race.bridgeEvents ??= [];
  if (log.length < 256) log.push({ kind, car: c.id, t: +race.time.toFixed(3), x: +c.x.toFixed(1), y: +c.y.toFixed(1), p: c.p, track: 'bagno-sprint' });
  else race.bridgeEventsDropped = (race.bridgeEventsDropped || 0) + 1;
}
const GIU = { boost: 0, claw: 0, clawTarget: null, jump: 0, jumpCd: .92, hitVX: 0, hitVY: 0, lapGateBlocked: true, routePinch: null, offtrackEntry: null,
  onBridge: false, deskTry: false, bathChoicePending: false, bathBrushOff: 0, bathBrush: false, spazzola3d: false };
function affonda(c, race, SND) {
  const safe = c.lastValidPosition, p = D.entry - INDIETRO, q = D.point(p), ponte = c.onBridge, conti = race.regole3d.conti;
  conti.acqua = (conti.acqua || 0) + 1;
  annota(race, c, 'tuffo');
  if (safe && ponte) c.lastValidPosition = { ...safe, x: q.x, y: q.y, a: D.tangent(p), p };
  if (ponte) c.shortcutFailed = (c.shortcutFailed || 0) + 1;
  Object.assign(c, GIU, { tableFalling: AFFONDA, tableFallImpact: true, tableFallX: c.x, tableFallY: c.y, tableSpin: c.id % 2 ? 1.4 : -1.4,
    tuffo3d: race.time, deskChoiceVisit: (race.elim?.round || 0) + ':' + c.lapsCompleted });
  if (c === race.player) SND?.sfx('tuffo');
}

/* --- Il phon è posato sulle piastrelle accanto al rettilineo di sinistra, con la bocca verso la strada. Si accende da solo, sempre con lo stesso ritmo:
 * prima si sente il motore, poi soffia. Chi tiene dritto il volante viene spostato verso l'esterno; chi sterza contro il vento, o passa quando tace, no.
 * Dipende solo dall'ora della gara, quindi online non c'è niente da spedire. Pixel e secondi: (x, y) è la bocca, `a` dove guarda, `spinta` in pixel al
 * secondo. */
const PHON = { x: 132, y: 850, a: .3, bocca: 58, apre: .42, lungo: 470, parte: 6.1, giro: 7.6, avviso: .9, soffia: 2.6, spinta: 150 };
// Online l'auto propria si vede più avanti nel tempo degli avversari: `mia` è la sua ora. Phon e saponetta si vedono a quell'ora, se no colpirebbero da dove
// non sembrano essere.
const ora = race => race.mia ?? race.time;
const acceso = t => t < PHON.parte ? -9 : mod(t - PHON.parte, PHON.giro) - PHON.avviso; // secondi da quando soffia; negativo = si sta avviando
function soffio(t) {
  const s = acceso(t);
  return s < 0 || s > PHON.soffia ? 0 : dolce(s / .35) * dolce((PHON.soffia - s) / .5);
}
// Di quanto l'aria sposta un'auto che sta in (x, y), in pixel al secondo; null dove non arriva.
function vento(x, y, t) {
  const c = Math.cos(PHON.a), s = Math.sin(PHON.a), dx = x - PHON.x, dy = y - PHON.y, d = dx * c + dy * s, l = Math.abs(dy * c - dx * s);
  const largo = PHON.bocca + d * PHON.apre;
  if (d < 0 || d > PHON.lungo || l > largo) return null;
  const v = PHON.spinta * soffio(t) * dolce((largo - l) / 40) * dolce((PHON.lungo - d) / 160);
  return v ? [v * c, v * s] : null;
}
// Senza grafica 3D (il telefono la può perdere a metà gara) il vento si vede lo stesso: strisce bianche dalla bocca del phon.
function disegna2D(g, race) {
  const f = soffio(ora(race));
  if (!f) return;
  g.save();
  g.translate(PHON.x, PHON.y);
  g.rotate(PHON.a);
  Object.assign(g, { strokeStyle: 'rgba(255,255,255,.55)', lineWidth: 4, lineCap: 'round' });
  for (let i = 0; i < 9; i++) {
    const v = (i - 4) / 4.6, d = mod(race.time * 620 + i * 137, PHON.lungo), e = d + 46 * f;
    g.beginPath();
    g.moveTo(d, v * (PHON.bocca + d * PHON.apre));
    g.lineTo(e, v * (PHON.bocca + e * PHON.apre));
    g.stroke();
  }
  g.restore();
}
// Il motore si sente solo da vicino, una volta per accensione.
function motore(race, R, SND) {
  const t = ora(race), s = acceso(t), n = Math.floor((t - PHON.parte) / PHON.giro), io = race.player;
  if (!SND || s < -PHON.avviso || s > .8 || R.phon === n || !io || Math.hypot(io.x - 316, io.y - PHON.y) > 950) return;
  R.phon = n;
  SND.sfx('phon');
}

/* --- La saponetta bagnata scivola nella conca, avanti e indietro, e taglia la strada nel punto più basso: da sotto il labbro del lavabo fino alla riva, che
 * la respinge. Quando l'acqua sale la riva è più vicina. Anche lei dipende solo dall'ora della gara. `u` va da 0 (in alto) a 1 (a riva). */
const SAPONETTA = { x: 1905, y: 2250, verso: Math.atan2(-461, -153), r: 45, giro: 4.4, incrocio: { x: 1859, y: 2112 } };
function saponetta(race, t = ora(race)) {
  const [X, Y, r] = lago(quanta(race)), c = Math.cos(SAPONETTA.verso), s = Math.sin(SAPONETTA.verso), dx = SAPONETTA.x - X, dy = SAPONETTA.y - Y;
  const b = dx * c + dy * s, R = r + 32, lungo = -b - Math.sqrt(Math.max(0, b * b - dx * dx - dy * dy + R * R)), f = t / SAPONETTA.giro * Math.PI * 2;
  const u = .5 - .5 * Math.cos(f), v = lungo * .5 * Math.sin(f) * Math.PI * 2 / SAPONETTA.giro;
  return { x: SAPONETTA.x + c * lungo * u, y: SAPONETTA.y + s * lungo * u, vx: c * v, vy: s * v, u, f };
}
/* Chi ci finisce contro rimbalza, si porta via un po' della sua spinta e per un attimo ha le gomme insaponate. */
function urto(c, o, race, SND) {
  if (o.type !== 'palco-mobile') return undefined;
  if (c.jump > 0 || c.tableFalling > 0 || !K.resolveCarObstacle(c, o)) return false;
  if (race.time - (c.insaponata ?? -9) > .5) {
    const conti = race.regole3d.conti;
    c.insaponata = race.time;
    c.hitVX = (c.hitVX || 0) + o.vx * .55;
    c.hitVY = (c.hitVY || 0) + o.vy * .55;
    c.slip = Math.max(c.slip || 0, .45);
    conti.saponetta = (conti.saponetta || 0) + 1;
    if (c === race.player) SND?.sfx('saponetta');
  }
  return true;
}

/* --- Lo spazzolino. `u` va da 0 a 1 lungo il passaggio della mappa e la rampa comincia poco prima; `v` è la distanza dall'asse, positiva a destra; `mezza`
 * quanto è largo lì, `alta` la quota. Le fette le scrive la scena. */
function dove(c) {
  const F = misure().spazzolino, q = D.brushContact(c), m = q.u * 1000, N = F.length - 1;
  if (m <= F[0][0] || m >= F[N][0]) return { u: q.u, v: q.side, mezza: F[m >= F[N][0] ? N : 0][1], alta: 0, lungo: false };
  let i = 1;
  while (F[i][0] < m) i++;
  const [a, l, h] = F[i - 1], [b, L, H] = F[i], k = (m - a) / (b - a);
  return { u: q.u, v: q.side, mezza: l + (L - l) * k, alta: h + (H - h) * k, lungo: true };
}
// Quota di chi ci sta sopra, per decidere se due auto si toccano. Sulla schiuma si è alla quota della strada.
const quota = c => c.spazzola3d ? dove(c).alta : 0;
const ASSE = Math.atan2(D.brush.Q.y - D.brush.P.y, D.brush.Q.x - D.brush.P.x);
function scosta(c, v) {
  c.x -= Math.sin(ASSE) * v;
  c.y += Math.cos(ASSE) * v;
}
function precipita(c, race) {
  const conti = race.regole3d.conti;
  conti.spazzolino = (conti.spazzolino || 0) + 1;
  annota(race, c, 'spazzolino');
  Object.assign(c, GIU, { tableFalling: CADUTA, tableFallImpact: false, tableFallX: c.x, tableFallY: c.y, tableSpin: c.id % 2 ? 1.8 : -1.8,
    tuffo3d: null });
  if (c !== race.player) Object.assign(c, { bathRejoinUntil: race.time + CADUTA + 5, aiPassUntil: 0, aiPassCooldown: race.time + CADUTA + 5 });
}
/* Una volta per passo e per auto; falso quando si cade. `spazzola3d` dice chi c'è sopra: per chi è rimasto giù, di fianco, è una parete. */
function spazzolino(c, dt, race) {
  const q = dove(c), largo = Math.abs(q.v), lato = Math.sign(q.v) || 1;
  if (!q.lungo || largo > 260) { c.spazzola3d = false; return true; }
  if (c.jump > 0) return true;
  if (!c.spazzola3d) {
    if (q.alta >= BASSO && largo < q.mezza + FIANCO) scosta(c, lato * (q.mezza + FIANCO - largo));
    if (q.alta >= BASSO || largo > q.mezza + INVITO) return true;
    c.spazzola3d = true;
  }
  if (q.u < misure().guide) { // la rampa a imbuto: contro la guida si striscia, e l'auto si raddrizza
    const troppo = largo - q.mezza + FIANCO + 8;
    if (troppo > 0) {
      scosta(c, -lato * troppo);
      if (lato * Math.sin(c.a - ASSE) * c.speed > 0) c.a += K.angleDiff(ASSE, c.a) * Math.min(1, dt * 4);
    }
    return true;
  }
  if (largo <= q.mezza + ORLO) return true;
  c.spazzola3d = false;
  if (q.alta < BASSO) return true;
  precipita(c, race);
  return false;
}

/* In Eliminazione chi riparte è protetto due secondi, ma dallo spazzolino si può ricadere prima: un'auto lasciata andare dritta cade sempre nello stesso
 * punto, nessuno la elimina e la manche non finisce mai. Dalla terza ripartenza senza fare strada la protezione non vale più: è la regola che il gioco usa
 * già nelle vecchie sale online (`recoveryLoop`), con gli stessi numeri. */
const TESTARDO = { volte: 3, secondi: 16, strada: 220 };
function testardo(c, race) {
  return race.mode === 'elimination' && c.elimRecoveryCount >= TESTARDO.volte && race.time - c.elimRecoveryWindowStart < TESTARDO.secondi
    && (c.elimDistance || 0) - (c.elimRecoveryStartDistance || 0) < TESTARDO.strada;
}

/* --- La strada. Falso quando l'auto non corre più: affonda, cade o riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const muro = misure().piano[1] + FIANCO;
  if (testardo(c, race)) c.elimProtection = 0;
  if (c.y < muro) { // la parete in fondo
    c.y = muro;
    if (Math.sin(c.a) * c.speed + (c.hitVY || 0) < 0) { c.speed *= .7; c.hitVY = 60; }
  }
  const aria = c.jump > 0 || c.respawnGrace > 0 ? null : vento(c.x, c.y, race.time);
  if (aria) { c.x += aria[0] * dt; c.y += aria[1] * dt; }
  if (!spazzolino(c, dt, race)) return false;
  if (bagnato(c, race)) { affonda(c, race, SND); return false; }
  /* Finché il ponte non c'è, chi è all'imbocco vale come appena ripartito: la mappa così non lo fa entrare nella scorciatoia. Ha tre secondi per tornare in
   * strada, come su ogni circuito visto in 3D. */
  const q = D.shortcutNearest(c), fermo = !race.regole3d.aperto && !c.onBridge && q.t < .42 && q.distance < 100, grazia = c.respawnGrace || 0;
  if (fermo) {
    if (window.TTRRegole3D.fuori(c, K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), dt, race)) { recover(c, 'fuori-3d'); return false; }
    c.respawnGrace = Math.max(grazia, .5);
  }
  // Finché il lavabo non è pieno, fra la riva di adesso e quella della mappa è asciutto: per la mappa, che non lo sa, l'auto lì è come in volo.
  const asciutta = !(c.jump > 0) && D.wet(c) && !nellAcqua(c.x, c.y, race);
  if (asciutta) c.jump = 1e-6;
  const finta = c.respawnGrace, corre = DR.environment(c, prima, dt, race, (x, perche) => esce(x, perche, race, recover, SND), SND);
  if (asciutta && c.jump === 1e-6) c.jump = 0;
  if (fermo && c.respawnGrace === finta) c.respawnGrace = grazia;
  return corre;
}
/* Quello che per la mappa è un'uscita di strada. Dai due capi della schiuma, che poggiano sulla ceramica, si scende e basta: in fondo al ponte è anzi il
 * modo più svelto di tornare in strada, e la scorciatoia vale come finita. */
function esce(c, perche, race, recover, SND) {
  if (perche === 'bath-water' || perche === 'bath-shortcut-fall' && nellAcqua(c.x, c.y, race)) { affonda(c, race, SND); return; }
  if (perche !== 'bath-shortcut-fall') { recover(c, perche); return; }
  const fine = D.shortcutNearest(c).t > .5;
  Object.assign(c, { onBridge: false, bridgeOffSeconds: 0, deskTry: false, routePinch: null, offtrackSeconds: 0,
    shortcutFailed: c.shortcutFailed - 1, shortcutCompleted: (c.shortcutCompleted || 0) + (fine ? 1 : 0),
    routeStableP: K.nearestTrackWindow(c, D.points, fine ? D.exit : D.entry, .05).p });
  if (fine && c === race.player) SND?.sfx('landing');
}

/* La CPU. Finché la scorciatoia è chiusa nessuno ci prova; chi arriva al bivio quando si è appena aperta fa ancora in tempo a scegliere. */
function guida(c, race, s) {
  const p = c.routeStableP ?? c.p, visita = c.deskChoiceVisit, chiuso = !race.regole3d.aperto;
  if (chiuso) Object.assign(c, { deskTry: false, bathChoicePending: false, deskChoiceVisit: (race.elim?.round || 0) + ':' + c.lapsCompleted });
  try { return DR.drive(c, race, s); } finally {
    if (chiuso && (p < D.entry - .012 || p > D.entry + .01)) c.deskChoiceVisit = visita;
  }
}

/* Il sapone lo decide il gioco; dove cade lo dice la mappa. Uno dei due punti è l'asciugamano da cui si salta: qui cade più avanti, sulle piastrelle. */
const SAPONE = { .82: .845 };
function eventi(race) {
  const s = race.environmentEvents;
  if (!s?.defs) return false;
  for (const d of s.defs) {
    const p = d.kind === 'soap' && SAPONE[d.p];
    if (!p) continue;
    const q = D.point(p), a = D.tangent(p);
    Object.assign(d, { p, a, x: q.x + Math.sin(a) * 42, y: q.y - Math.cos(a) * 42 });
  }
  return true;
}
/* Il getto del rubinetto bagna il ponte di schiuma: finché il ponte non c'è non ha niente da bagnare, e il turno passa alla prossima bolla di sapone. */
function asciutto(race) {
  const s = race.environmentEvents, a = s?.active;
  if (race.regole3d.aperto || a?.def?.kind !== 'water' || a.started) return;
  Object.assign(s, { active: null, index: s.index + 1, next: s.elapsed + .5 });
}

// Dove la CPU non passa volentieri: spugna, cotone e pozza rallentano.
const molli = [D.sponge, ...D.cotton, ...D.puddles].map(({ x, y, a, rx, ry }) => ({ x, y, a, rx, ry }));
// Quanto ci sta un'auto: tutto, tranne l'acqua e, di fianco allo spazzolino, il vuoto.
function regge(x, y) {
  if (nellAcqua(x, y)) return false;
  const q = dove({ x, y });
  return !q.lungo || Math.abs(q.v) > 260 || Math.abs(q.v) < q.mezza;
}

/* La strada di chi prende la schiuma, per il pilota della CPU: quella di sempre fino in vista del bivio, il ponte, poi la ceramica asciutta fino a ritrovare
 * la strada dopo il tornante. Un punto ogni cento pixel circa, uniti da una curva morbida e riletti a distanze uguali; `p` è il punto del giro. */
let corto = null;
function giroCorto() {
  if (corto) return corto;
  const nodi = [], sulPonte = t => D.entry + (D.exit - D.entry) * t;
  for (let p = .757; p < 1.476; p += .0125) nodi.push({ ...D.point(p), p });
  nodi.push({ x: 2540, y: 1418, p: 1.4905 });
  for (const t of [.07, .15, .22, .3, .38, .46, .54, .62, .7, .77]) nodi.push({ ...D.shortcutPoint(t), p: 1 + sulPonte(t) });
  nodi.push({ x: 1458, y: 1462, p: 1.7 }, { x: 1385, y: 1503, p: 1.742 }, { x: 1290, y: 1514, p: 1.749 });
  const punti = [], N = nodi.length;
  nodi.forEach((_, i) => {
    const [a, b, c, d] = [-1, 0, 1, 2].map(j => nodi[K.mod(i + j, N)]), dopo = c.p < b.p ? c.p + 1 : c.p;
    for (let j = 0; j < 16; j++) {
      const t = j / 16, u = t * t, w = u * t;
      const f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * w);
      punti.push({ x: f('x'), y: f('y'), p: b.p + (dopo - b.p) * t });
    }
  });
  const M = punti.length, fatti = [0];
  for (let i = 0; i < M; i++) fatti.push(fatti[i] + Math.hypot(punti[(i + 1) % M].x - punti[i].x, punti[(i + 1) % M].y - punti[i].y));
  const lungo = fatti[M], leggi = u => {
    const s = K.mod(u, 1) * lungo;
    let a = 0, b = M;
    while (b - a > 1) { const m = (a + b) >> 1; if (fatti[m] <= s) a = m; else b = m; }
    const k = (s - fatti[a]) / (fatti[a + 1] - fatti[a]), A = punti[a], B = punti[(a + 1) % M], p = B.p < A.p ? B.p + 1 : B.p;
    return { x: A.x + (B.x - A.x) * k, y: A.y + (B.y - A.y) * k, p: K.mod(A.p + (p - A.p) * k, 1) };
  };
  const verso = u => { const a = leggi(u - .0008), b = leggi(u + .0008); return Math.atan2(b.y - a.y, b.x - a.x); };
  // sulla schiuma le gomme tengono due terzi, come dice la mappa (`wetGrip`)
  const presa = u => { const q = leggi(u), s = D.shortcutNearest(q); return s.t > .08 && s.t < .88 && s.distance < D.shortcutHalfAt(s.t) ? .68 : 1; };
  return corto = { lungo, punto: leggi, verso, mezza: D.laneHalf, fase: u => leggi(u).p, presa };
}
function reggeCorto(x, y) {
  if (regge(x, y)) return true; // il ponte, che costa di più, si cerca solo dove senza non ci si sta
  if (!nellAcqua(x, y)) return false;
  const q = D.shortcutNearest({ x, y });
  return q.t > .05 && q.t < .95 && q.distance < D.shortcutHalfAt(q.t);
}

const solido = { solid: true, scenery: false, interactive: true };
/* Le cose che si spostano sulla strada, per il pilota della CPU: il dischetto di cotone di mezzo, che scivola via quando lo si urta, e la saponetta, dove sarà
 * quando l'auto arriva lì. */
function ingombri(race, c) {
  const pad = race.environmentEvents?.bathPad || D.cotton[1], { incrocio: q, r } = SAPONETTA;
  const manca = Math.hypot(q.x - c.x, q.y - c.y);
  if (manca > 520) return [pad];
  const { x, y } = saponetta(race, race.time + manca / Math.max(130, c.speed));
  return [pad, { x, y, largo: r + FIANCO + 9, lungo: r + 32, costo: 130 }];
}
const circuito = {
  mappe,
  /* Quando il primo del secondo giro è in vista del bivio la corrente porta via la papera e la schiuma sale fino a fare da ponte. Gli stessi tempi stanno
   * nella scena, `site/assets/palco3d/bagno.js` (APRE). */
  durata: 1.2, suoni: [[.2, 'papera'], [.45, 'schiuma']], cordolo: ['bolla', 'bolle'],
  pronta: (race, R) => {
    R.saponetta = R.oggetti.find(o => o.type === 'palco-mobile');
    window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, true); // anche la strada della schiuma si studia prima del via
  },
  ogni: (race, R, SND) => {
    R.eventi ||= eventi(race);
    asciutto(race);
    rubinetto(race, R, SND);
    motore(race, R, SND);
    Object.assign(R.saponetta, saponetta(race));
  },
  quando: race => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 && c.p > .425 && c.p < .9)),
  // Le saponette del gioco restano dove sono; flaconi, rubinetto e tutto il resto sono quelli della scena.
  oggetti: (props, M) => [...props.filter(o => o.type === 'bath-soap'),
    ...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    { type: 'palco-pila', x: M.pila[0], y: M.pila[1], r: M.pila[2], tall: true, ...solido },
    { type: 'palco-mobile', x: SAPONETTA.x, y: SAPONETTA.y, r: SAPONETTA.r, vx: 0, vy: 0, tall: false, ...solido }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 120, suono: 'papera' }, // gomma piena d'aria: ributta indietro e squittisce
  // All'ultimo giro si rovescia il barattolo delle perle da bagno, che resta coricato fuori dalla strada; le perle scendono verso l'acqua.
  pioggia: { da: 2.37, x: 2680, y: 1230, crolla: .95, resta: () => { const [x, y, r] = misure().resta; return { x, y, r }; },
    suoni: [[0, 'vetro'], [.95, 'vaso'], [1.15, 'perle'], [1.7, 'perle'], [2.3, 'perle'], [2.6, 'plop'], [2.95, 'plop'], [3.4, 'plop']] },
  oltre: c => { const [x0, , x1, y1] = misure().piano; return c.x < x0 || c.x > x1 || c.y > y1; },
  ambiente, guida, quota, urto, ingombri,
  deriva: vento, disegna2D,
  // online: anche in cima allo spazzolino si guida come a terra, quindi il telefono anticipa la propria auto; se resta indietro si rimette al passo
  online: { prevedi: true, recupera: true },
  // Sullo spazzolino si passa uno alla volta: la macchia d'olio la porta via il primo che ci scivola, o chi cade ci ricascherebbe finché non si asciuga.
  olio: { preso: (c, o) => { if (o.bathBrushOil) o.t = Math.min(o.t, .35); } },
  traiettoria: { regge, sponda: 24, orlo: 4, molli, salti: true,
    corta: { giro: giroCorto, regge: reggeCorto, sponda: 24, orlo: 4, molli } }, // e questa per chi prende la schiuma
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRBagno3D = Object.freeze({ circuito, ambiente, dove, nellAcqua, bagnato, regge, guida, eventi, POCA, SALE, quanta, lago, PHON, ora, acceso, soffio, vento,
  SAPONETTA, saponetta });
})();
