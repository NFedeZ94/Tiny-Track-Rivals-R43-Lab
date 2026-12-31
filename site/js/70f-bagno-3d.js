/* Tiny Track Rivals — Bagno Sprint in 3D, il bagno a due piani: che cosa regge un'auto, che cosa la ferma e che cosa la sposta. Script classico, senza schermo:
 * gira anche in Node. Vale nelle gare con `race.regole3d`, sulla mappa di `17c-bagno-sprint-g41.js`. Le misure della scena, in pixel, stanno in
 * `70a-cordoli-bagno.js` e sono quelle che si vedono; gli attrezzi comuni in `70c-attrezzi-gara-3d.js`.
 *  - I due piani: il ripiano del lavabo finisce contro il bordo della vasca. Si scende solo dall'asciugamano piegato e si risale solo dalla pedana di bambù;
 *    di lato, dove sono alti, non si cade: ci si struscia. Le pareti della vasca sono lisce: ci si sale appena e si torna giù.
 *  - La scorciatoia è un ponte di schiuma sull'acqua. All'inizio non c'è, e una papera di gomma sbarra l'imbocco: chi ci va contro rimbalza.
 *  - Al primo giro nella vasca c'è poca acqua; quando il primo comincia il secondo si apre il rubinetto e l'acqua sale. Nell'acqua si affonda: un secondo e si
 *    riparte; chi ci è caduto dalla schiuma riparte da prima del bivio.
 *  - Sul ripiano: il tubetto di dentifricio e la scatoletta di crema, che non si spostano; uno spazzolino elettrico, che ogni tanto si accende e fa un giro su
 *    sé stesso spazzando poco più di mezza strada; un phon, che a intervalli regolari soffia di lato.
 *  - Nella vasca: due getti che si alternano e tolgono presa a mezza strada per volta; un flacone coricato, che non si sposta; una saponetta bagnata che scivola
 *    avanti e indietro all'uscita del tornante.
 * Phon, getti, spazzolino e saponetta dipendono solo dall'ora della gara: online sono uguali per tutti senza spedire niente. Il resto della strada (progressi,
 * taglio curva, spugna, pozza, cotton fioc, ingresso e uscita dalla schiuma) lo giudica la mappa: `environment` in 17c. */
(() => {
'use strict';
const { track: D, rules: DR } = window.TTRBathG41, K = window.TTRCore, A = window.TTRAttrezziGara3D, { clamp, mod } = K, { dolce, sente, conta, colpo, solido, muro, ora } = A;
const misure = () => window.TTRCordoli3D['bagno-sprint'];
// Pixel e secondi. FIANCO: mezza larghezza di un'auto. RIVA: si affonda quando il centro dell'auto è dentro l'acqua di tanto. INDIETRO: quanto prima del bivio
// riparte chi è caduto dalla schiuma, in giri. SU: di quanto si può salire sulla parete della vasca.
const FIANCO = 18, RIVA = 14, AFFONDA = 1.05, INDIETRO = .022, SU = 28;

// Le due mappe di questo circuito (`mappa` in 70-regole-3d.js). Mentre si corre in 3D il mondo in 2D non si disegna.
const VISTE = window.TTRBathVisuals;
const mappe = { pista: 'TTRBathTrack', veste: 'TTRBathG41Veste',
  prima: { TTRBathTrack: window.TTRBathTrack, TTRBathRules: window.TTRBathRules, TTRBathVisuals: VISTE },
  poi: { TTRBathTrack: D, TTRBathRules: DR, TTRBathVisuals: Object.freeze(Object.create(VISTE || null, { render: { value() {} } })) } };

/* --- L'acqua. Al primo giro ce n'è poca: l'ellisse è più piccola e sta più vicino allo scarico, come in una conca vera. `quanta` va da POCA a 1 in SALE secondi
 * da quando si apre il rubinetto (`regole3d.sale`), e si affonda sempre dove l'acqua si vede. */
const POCA = .8, SALE = 6;
function quanta(race) {
  const s = race?.regole3d?.sale;
  return s == null ? POCA : POCA + (1 - POCA) * dolce((race.time - s - .4) / SALE);
}
function lago(k = 1) {
  const [X, Y, rx, ry] = misure().acqua, { x, y } = D.drain;
  return [x + (X - x) * k, y + (Y - y) * k, rx * k, ry * k];
}
function nellAcqua(x, y, race = null) {
  const [X, Y, rx, ry] = lago(race ? quanta(race) : 1);
  return Math.hypot((x - X) / (rx - RIVA), (y - Y) / (ry - RIVA)) < 1;
}
/* Il rubinetto si apre quando il primo comincia il secondo giro. Online ognuno se ne accorge dai giri che vede; chi arriva a gara iniziata trova la vasca già
 * piena. */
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
  onBridge: false, deskTry: false, bathChoicePending: false, sopra3d: null };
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

/* --- Quello che tiene dentro: il bordo fra i due piani, le pareti della vasca, la pancia del catino, i fianchi dei due passaggi. Contro queste cose lisce non ci si
 * ferma: si perde un po' di velocità, più di petto che di striscio, e l'auto si raddrizza lungo la parete. `n` guarda verso la parete. */
function striscia(c, nx, ny, dt, race, SND) {
  const verso = c.speed < 0 ? -1 : 1, dx = Math.cos(c.a) * verso, dy = Math.sin(c.a) * verso, contro = dx * nx + dy * ny, h = (c.hitVX || 0) * nx + (c.hitVY || 0) * ny;
  if (h > 0) { c.hitVX -= nx * h * 1.3; c.hitVY -= ny * h * 1.3; }
  if (contro <= 0) return;
  const primo = race.time - (c.striscia3d ?? -9) > .3, v = Math.abs(c.speed);
  if (primo) { c.speed *= 1 - .5 * contro * contro; race.regole3d.conti.bordo++; }
  c.speed *= Math.exp(-dt * (.5 + 3 * contro));
  if (contro < .96) { // di petto non gira da nessuna parte: lo decide chi guida
    const lungo = Math.atan2(dy - ny * contro, dx - nx * contro) + (verso < 0 ? Math.PI : 0);
    c.a += K.angleDiff(lungo, c.a) * Math.min(1, dt * 5);
  }
  if (primo) sente(c, race, SND, 'landing', v * contro * 1.4);
  c.striscia3d = race.time;
}
// Quanto sporge un'auto lungo una direzione, dal centro.
const sporge = (c, nx, ny) => Math.abs(Math.cos(c.a) * nx + Math.sin(c.a) * ny) * (c.length || 44) * .5 + Math.abs(Math.sin(c.a) * nx - Math.cos(c.a) * ny) * (c.width || 32) * .5;
// La vasca vista da sopra: un rettangolo con gli angoli tondi. Quanto si è oltre il filo del fondo, e da che parte si va verso la parete.
function parete(x, y) {
  const [X, Y, mx, my, r] = misure().vasca, sx = Math.sign(x - X) || 1, sy = Math.sign(y - Y) || 1, u = Math.abs(x - X) - mx + r, v = Math.abs(y - Y) - my + r;
  if (u > 0 && v > 0) { const l = Math.hypot(u, v); return { d: l - r, nx: sx * u / l, ny: sy * v / l }; }
  return u > v ? { d: u - r, nx: sx, ny: 0 } : { d: v - r, nx: 0, ny: sy };
}
const VASCA = 1140; // più giù di così si è nella vasca, più su sul ripiano: in mezzo ci sono solo i due passaggi
function bordi(c, dt, race, SND) {
  const M = misure();
  if (c.y >= VASCA) { // la parete della vasca: ci si sale un po', poi basta
    const q = parete(c.x, c.y);
    if (q.d <= 0) return;
    const troppo = Math.max(0, q.d - SU), giu = troppo + Math.min(q.d, SU) * 1.6 * dt;
    c.x -= q.nx * giu; c.y -= q.ny * giu;
    if (troppo > 0) striscia(c, q.nx, q.ny, dt, race, SND);
    return;
  }
  const fine = M.filo - sporge(c, 0, 1); // il bordo in fondo al ripiano
  if (c.y > fine) { c.y = fine; striscia(c, 0, 1, dt, race, SND); }
  const [X, Y, rx, ry] = M.catino, u = (c.x - X) / (rx + FIANCO), v = (c.y - Y) / (ry + FIANCO), k = Math.hypot(u, v);
  if (k < 1 && k > .2) {
    const gx = u / (rx + FIANCO), gy = v / (ry + FIANCO), g = Math.hypot(gx, gy), fuori = (1 - k) * k / g; // quanto manca al bordo, lungo la salita più ripida
    c.x += gx / g * fuori; c.y += gy / g * fuori;
    striscia(c, -gx / g, -gy / g, dt, race, SND);
  }
}
/* I due passaggi sono strisce che vanno in giù: `da` e `a` sono i due capi, `alto` il tratto in cui sono troppo alti per salirci o scenderne di fianco, `x` dove
 * sta il loro mezzo, a passi uguali. Vero se l'auto ci sta sopra. */
const centro = (q, y) => { const n = q.x.length - 1, f = clamp((y - q.da) / (q.a - q.da), 0, 1) * n, i = Math.min(n - 1, Math.floor(f)); return q.x[i] + (q.x[i + 1] - q.x[i]) * (f - i); };
function passaggio(c, dt, race, SND) {
  const { passaggi } = misure();
  for (const nome in passaggi) {
    const q = passaggi[nome];
    if (c.y < q.da || c.y > q.a) { if (c.sopra3d === nome) c.sopra3d = null; continue; }
    const v = c.x - centro(q, c.y), largo = Math.abs(v), lato = Math.sign(v) || 1, alto = c.y > q.alto[0] && c.y < q.alto[1];
    if (c.sopra3d !== nome) {
      if (largo > q.mezza + FIANCO) continue;
      if (alto && largo > q.mezza - 8) { // di fianco è una parete; chi ci si trova già in mezzo ce l'ha rimesso una ripartenza, e ci sta sopra
        c.x += lato * (q.mezza + FIANCO - largo);
        striscia(c, -lato, 0, dt, race, SND);
        return false;
      }
      c.sopra3d = nome;
    }
    if (!alto) { if (largo > q.mezza + FIANCO) c.sopra3d = null; return c.sopra3d === nome; }
    const troppo = largo - q.mezza + FIANCO;
    if (troppo > 0) { c.x -= lato * troppo; striscia(c, lato, 0, dt, race, SND); }
    if (nome === 'pedana' && c === race.player && Math.abs(c.speed) > 40) { // i listelli di bambù si sentono uno per uno
      const n = Math.floor((c.y - q.da) / q.passo);
      if (n !== c.listello3d && race.time - (c.bathRibAt ?? -9) > .075) { SND?.sfx('bambu'); c.bathRibAt = race.time; }
      c.listello3d = n;
    }
    return true;
  }
  return false;
}

/* --- Il phon è posato sulle piastrelle dietro la pedana, con la bocca verso la strada. Si accende da solo, sempre con lo stesso ritmo: prima si sente il motore,
 * poi soffia. Chi tiene dritto il volante viene spostato verso l'esterno; chi sterza contro il vento, o passa quando tace, no. (x, y) è la bocca, `a` dove
 * guarda, `spinta` in pixel al secondo. */
const PHON = { x: 132, y: 850, a: .3, bocca: 58, apre: .42, lungo: 640, parte: 6.1, giro: 7.6, avviso: .9, soffia: 2.6, spinta: 150 };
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

/* --- I due getti dell'idromassaggio, sul fondo dove la strada è più larga: ognuno copre mezza strada, dalla parte opposta all'altro, e si accendono a turno. Prima
 * si vedono salire le bolle, poi il getto: lì le gomme tengono poco più di metà (`wetGrip` in 17c) e l'auto viene spinta un po' in fuori. */
const GETTI = [{ x: 2700, y: 2152 }, { x: 2330, y: 2040 }], GETTO = { r: 104, giro: 6.4, avviso: .9, soffia: 2.3, spinta: 55 };
const daGetto = (i, t) => mod(t - i * GETTO.giro / 2, GETTO.giro) - GETTO.avviso; // secondi da quando soffia; negativo = sta per partire
function getto(i, t) {
  const s = daGetto(i, t);
  return s < 0 || s > GETTO.soffia ? 0 : dolce(s / .25) * dolce((GETTO.soffia - s) / .4);
}
// Dove si è dentro un getto acceso: quanto forte e verso dove spinge; null fuori.
function nelGetto(x, y, t) {
  for (let i = 0; i < GETTI.length; i++) {
    const dx = x - GETTI[i].x, dy = y - GETTI[i].y, d = Math.hypot(dx, dy);
    if (d >= GETTO.r) continue;
    const f = getto(i, t) * dolce((GETTO.r - d) / 34);
    return f ? { f, vx: d > 1 ? dx / d * GETTO.spinta * f : 0, vy: d > 1 ? dy / d * GETTO.spinta * f : 0 } : null;
  }
  return null;
}
// Quello che sposta un'auto da fuori, per chi la segue da lontano (online).
function deriva(x, y, t) {
  const g = nelGetto(x, y, t);
  return g ? [g.vx, g.vy] : vento(x, y, t);
}

/* --- Lo spazzolino elettrico sta accanto alla discesa verso l'asciugamano, fuori dalla strada. Ogni tanto si accende: trema, poi fa un giro intero su sé stesso, e
 * chi gli capita davanti viene spinto via. Gira nel verso della corsa, così spinge avanti e non ferma nessuno. (x, y) è il punto attorno a cui gira, `a` dove
 * guarda la testina quando è fermo; `testa` e `fondo` quanto è lungo da una parte e dall'altra, `collo` dove il manico diventa sottile. */
const ELETTRICO = (() => { const p = D.phaseAt(3272, 770), q = D.point(p), a = D.tangent(p);
  return { p, x: q.x + Math.sin(a) * 188, y: q.y - Math.cos(a) * 188, a: a + Math.PI, testa: 200, collo: 75, fondo: 140, grosso: 24, sottile: 13, ogni: 9.5, avvisa: 1, gira: 5.2, dolce: .06 }; })();
function elettrico(t) {
  const E = ELETTRICO, f = mod(t, E.ogni), u = clamp((f - E.avvisa) / E.gira, 0, 1), e = E.dolce;
  const giro = (u < e ? u * u / (2 * e) : u > 1 - e ? 1 - e - (1 - u) ** 2 / (2 * e) : u - e / 2) / (1 - e), passo = u <= 0 || u >= 1 ? 0 : Math.min(1, u / e, (1 - u) / e) / (1 - e);
  return { a: E.a - Math.PI * 2 * giro, w: -Math.PI * 2 * passo / E.gira, acceso: f < E.avvisa + E.gira, gira: u > 0 && u < 1 };
}
const PEZZI = [[(ELETTRICO.collo - ELETTRICO.fondo) / 2, (ELETTRICO.collo + ELETTRICO.fondo) / 2, ELETTRICO.grosso], [(ELETTRICO.testa + ELETTRICO.collo) / 2, (ELETTRICO.testa - ELETTRICO.collo) / 2, ELETTRICO.sottile]];
function gira(L, q) { L.forEach((o, i) => { const u = PEZZI[i][0]; Object.assign(o, { x: ELETTRICO.x + Math.cos(q.a) * u, y: ELETTRICO.y + Math.sin(q.a) * u, a: q.a, w: q.w }); }); }

/* --- La saponetta bagnata scivola avanti e indietro all'uscita del tornante, dalla parete della vasca a metà strada: sempre con lo stesso ritmo, e all'interno si
 * passa sempre. Punisce chi esce largo. `u` va da 0 (contro la parete) a 1. */
const SAPONETTA = { x: 415, y: 1900, verso: -.05, corsa: 150, r: 45, giro: 4.4 };
function saponetta(race, t = ora(race)) {
  const { corsa, giro } = SAPONETTA, c = Math.cos(SAPONETTA.verso), s = Math.sin(SAPONETTA.verso), f = t / giro * Math.PI * 2, u = .5 - .5 * Math.cos(f), v = corsa * .5 * Math.sin(f) * Math.PI * 2 / giro;
  return { x: SAPONETTA.x + c * corsa * u, y: SAPONETTA.y + s * corsa * u, vx: c * v, vy: s * v, u, f };
}

/* --- Gli urti. La saponetta si porta via un po' della spinta di chi ci finisce contro e gli insapona le gomme per un attimo; lo spazzolino spinge dalla parte in
 * cui sta girando. */
function urto(c, o, race, SND) {
  const v = Math.abs(c.speed);
  if (o.type === 'palco-mobile') {
    if (c.jump > 0 || c.tableFalling > 0 || !K.resolveCarObstacle(c, o)) return false;
    if (race.time - (c.insaponata ?? -9) > .5) {
      c.insaponata = race.time;
      c.hitVX = (c.hitVX || 0) + o.vx * .55;
      c.hitVY = (c.hitVY || 0) + o.vy * .55;
      c.slip = Math.max(c.slip || 0, .45);
      conta(race, 'saponetta');
      if (c === race.player) SND?.sfx('saponetta');
    }
    return true;
  }
  if (o.type === 'palco-3d') {
    if (c.jump > 0 && o.r < 48 || !K.resolveCarObstacle(c, o)) return false;
    if (o.suono) sente(c, race, SND, o.suono, v);
    return true;
  }
  if (o.type !== 'palco-muro') return undefined;
  if (c.jump > 0 || c.tableFalling > 0) return false;
  const p = A.parete(c, o);
  if (!p || !K.resolveCarObstacle(c, p)) return false;
  if (o.w) {
    const x = p.x - ELETTRICO.x, y = p.y - ELETTRICO.y;
    colpo(c, -y * o.w * .55, x * o.w * .55);
    if (race.time - (c.elettrico3d ?? -9) > .5) { c.speed *= .94; conta(race, 'elettrico'); }
    c.elettrico3d = race.time;
  } else window.TTRRegole3D.tocca(c, p, race);
  sente(c, race, SND, o.suono, v + 60);
  return true;
}

/* --- I rumori che si sentono solo da vicino: phon, getti e spazzolino, una volta per accensione. */
function ronza(race, R, SND) {
  const io = race.player, t = ora(race);
  if (!SND || !io) return;
  const volta = (nome, n, x, y, d, suono) => { if (R[nome] === n || Math.hypot(io.x - x, io.y - y) > d) return; R[nome] = n; SND.sfx(suono); };
  const s = acceso(t);
  if (s >= -PHON.avviso && s <= .8) volta('phon', Math.floor((t - PHON.parte) / PHON.giro), 316, PHON.y, 950, 'phon');
  const f = mod(t, ELETTRICO.ogni);
  if (f < 1.2) volta('spazzolinoAcceso', Math.floor(t / ELETTRICO.ogni), ELETTRICO.x, ELETTRICO.y, 950, 'elettrico');
  GETTI.forEach((g, i) => { const q = daGetto(i, t); if (q > -GETTO.avviso && q < .5) volta('getto' + i, Math.floor((t - i * GETTO.giro / 2) / GETTO.giro), g.x, g.y, 720, 'getto'); });
}

/* In Eliminazione chi riparte è protetto due secondi, ma chi continua a sbagliare nello stesso punto non sarebbe mai scoperto abbastanza a lungo da essere
 * eliminato: dalla terza ripartenza senza fare strada (`testardo` in 70-regole-3d.js) non valgono più né la protezione, né l'attimo di grazia, né il conto di chi
 * sta tagliando, che la rimanderebbe indietro da capo. Così una manche con un telefono lasciato sul tavolo finisce. */

/* Chi è fuori strada e spinge contro il bordo del ripiano o la parete della vasca senza più andare avanti: dopo due secondi riparte, come chi taglia. Di fianco
 * alla strada la mappa lascia guidare, e senza questo un'auto lasciata lì ci resterebbe. */
function incastrato(c, dt) {
  if (!c.offtrack || c.onBridge || c.jump > 0 || c.respawnGrace > 0 || c.tableFalling > 0) { c.fermo51 = null; return false; }
  const f = c.fermo51 ??= { x: c.x, y: c.y, t: 0 };
  if (Math.hypot(c.x - f.x, c.y - f.y) > 22) { Object.assign(f, { x: c.x, y: c.y, t: 0 }); return false; }
  return (f.t += dt) > 2;
}

/* --- La strada. Falso quando l'auto non corre più: affonda, cade o riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const specchio = misure().piano[1] + FIANCO;
  const ostinato = window.TTRRegole3D.testardo(c, race);
  if (ostinato) c.elimProtection = c.respawnGrace = 0;
  if (c.y < specchio) { // la parete in fondo
    c.y = specchio;
    if (Math.sin(c.a) * c.speed + (c.hitVY || 0) < 0) { c.speed *= .7; c.hitVY = 60; }
  }
  const aria = c.jump > 0 || c.respawnGrace > 0, spinge = aria ? null : vento(c.x, c.y, race.time), g = aria ? null : nelGetto(c.x, c.y, race.time);
  if (spinge) { c.x += spinge[0] * dt; c.y += spinge[1] * dt; }
  if (g) { c.x += g.vx * dt; c.y += g.vy * dt; }
  c.getto3d = !!g && g.f > .3;
  if (!c.onBridge && !passaggio(c, dt, race, SND)) bordi(c, dt, race, SND);
  if (bagnato(c, race)) { affonda(c, race, SND); return false; }
  /* Finché il ponte non c'è, chi è all'imbocco vale come appena ripartito: la mappa così non lo fa entrare nella scorciatoia. Ha tre secondi per tornare in
   * strada, come su ogni circuito visto in 3D. */
  const q = D.shortcutNearest(c), fermo = !race.regole3d.aperto && !c.onBridge && q.t < .42 && q.distance < 100, grazia = c.respawnGrace || 0;
  if (fermo) {
    if (window.TTRRegole3D.fuori(c, K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), dt, race)) { recover(c, 'fuori-3d'); return false; }
    c.respawnGrace = Math.max(grazia, .5);
  }
  // Finché la vasca non è piena, fra la riva di adesso e quella della mappa è asciutto: per la mappa, che non lo sa, l'auto lì è come in volo.
  const asciutta = !(c.jump > 0) && D.wet(c) && !nellAcqua(c.x, c.y, race);
  if (asciutta) c.jump = 1e-6;
  const finta = c.respawnGrace, corre = DR.environment(c, prima, dt, race, (x, perche) => esce(x, perche, race, recover, SND), SND);
  if (asciutta && c.jump === 1e-6) c.jump = 0;
  if (corre && incastrato(c, dt)) { c.fermo51 = null; recover(c, 'fuori-3d'); return false; }
  if (ostinato) c.routePinch = null;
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

/* La bolla di sapone e il getto del rubinetto li decide il gioco; dove cadono lo dice la mappa: una volta sul ripiano, dove si risale attorno al catino, e una nella
 * vasca, dopo il tratto largo: lontano da quello che sta già sulla strada, e in mezzo, così da una parte e dall'altra si passa. Il getto cade sul ponte di schiuma. */
const SAPONE = [[.186, 6], [.566, -14]];
function eventi(race) {
  const s = race.environmentEvents;
  if (!s?.defs) return false;
  let n = 0;
  for (const d of s.defs) {
    if (d.kind === 'water') { const { x, y } = D.shortcutPoint(D.shortcutNearest({ x: 2450, y: 1600 }).t); Object.assign(d, { x: 2450, y: y - 70, rx: 88, ry: 182, a: 0, sourceX: x, sourceY: 1112 }); }
    if (d.kind !== 'soap') continue;
    const [p, lato] = SAPONE[n] || SAPONE[0], q = D.point(p), a = D.tangent(p);
    Object.assign(d, { p, a, x: q.x - Math.sin(a) * lato, y: q.y + Math.cos(a) * lato, inPiu: n++ >= SAPONE.length });
  }
  s.defs = s.defs.filter(d => !d.inPiu); // l'elenco del gioco ne ha una di più: era per la mappa di prima
  return true;
}
/* Il getto del rubinetto bagna il ponte di schiuma: finché il ponte non c'è non ha niente da bagnare, e il turno passa alla prossima bolla di sapone. */
function asciutto(race) {
  const s = race.environmentEvents, a = s?.active;
  if (race.regole3d.aperto || a?.def?.kind !== 'water' || a.started) return;
  Object.assign(s, { active: null, index: s.index + 1, next: s.elapsed + .5 });
}

const LARGA = 150; // mezza strada nei tratti larghi: la CPU usa anche quelli
// Dove la CPU non passa volentieri: la spugna e la pozza rallentano.
const molli = [D.sponge, ...D.puddles].map(({ x, y, a, rx, ry }) => ({ x, y, a, rx, ry }));
// Attorno a quello che sta fermo in mezzo alla strada la traiettoria lascia un dito d'aria in più: così nessuno frena per averlo quasi sfiorato.
const attorno = () => molli.concat(misure().strada.map(([x, y, r]) => ({ x, y, a: D.tangent(D.phaseAt(x, y)), rx: r + 30, ry: r + 30 })));
// Quanto ci sta un'auto: tutto, tranne l'acqua, la pancia del catino, le pareti e, di fianco ai due passaggi, il vuoto.
function regge(x, y) {
  if (nellAcqua(x, y)) return false;
  const M = misure();
  for (const nome in M.passaggi) { const q = M.passaggi[nome]; if (y > Math.min(q.alto[0], M.filo - 9) && y < q.alto[1] && Math.abs(x - centro(q, y)) < 260) return Math.abs(x - centro(q, y)) < q.mezza - 4; }
  if (y >= VASCA) return parete(x, y).d < SU;
  const [X, Y, rx, ry] = M.catino;
  return y < M.filo - 8 && Math.hypot((x - X) / rx, (y - Y) / ry) > 1;
}

/* La strada di chi prende la schiuma, per il pilota della CPU: quella di sempre fino in vista del bivio, il ponte, poi di nuovo la strada. */
let corto = null;
function giroCorto() {
  if (corto) return corto;
  const nodi = [];
  for (let p = D.exit + .02; p < 1 + D.entry - .013; p += .0112) nodi.push({ ...D.point(p), p: mod(p, 1) });
  for (const t of [.035, .1, .17, .25, .33, .41, .49, .57, .65, .73, .81, .89, .96]) nodi.push({ ...D.shortcutPoint(t), p: D.entry + (D.exit - D.entry) * t });
  // sulla schiuma le gomme tengono due terzi, come dice la mappa (`wetGrip`)
  const presa = q => { const s = D.shortcutNearest(q); return s.t > .08 && s.t < .92 && s.distance < D.shortcutHalfAt(s.t) ? .68 : 1; };
  const larga = q => { const s = D.shortcutNearest(q); return s.t > .06 && s.t < .86 && s.distance < 60 ? D.shortcutHalfAt(s.t) : D.halfAt(q.p); };
  return corto = window.TTRPilota3D.anello(nodi, { mezza: LARGA, larga, presa });
}
function reggeCorto(x, y) {
  if (regge(x, y)) return true; // il ponte, che costa di più, si cerca solo dove senza non ci si sta
  if (!nellAcqua(x, y)) return false;
  const q = D.shortcutNearest({ x, y });
  return q.t > .03 && q.t < .97 && q.distance < D.shortcutHalfAt(q.t);
}

/* Da che parte si gira un'auto ferma contro qualcosa sulla strada: verso la corsia libera, 1 a destra, -1 a sinistra. Zero se non lo so, o se guida una persona:
 * allora vale il suo volante. */
function svincola(c, o, race) {
  if (!c.pilota3d && !(c.aiRecoveryUntil > race.time)) return 0;
  const q = K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), verso = Math.cos(c.a - D.tangent(q.p)) > 0 ? 1 : -1;
  const vicina = misure().strada.find(([x, y, r]) => Math.hypot(o.x - x, o.y - y) < r + 12);
  return vicina ? vicina[3] * verso : 0;
}
/* Le cose che si muovono sulla strada, per il pilota della CPU: dove saranno quando l'auto arriva lì. La saponetta; lo spazzolino, se in quel momento è sopra la
 * strada; il getto acceso, che non ferma ma fa scivolare; e quello che sta fermo in mezzo, perché chi è fuori linea non ci finisca contro. */
function ingombri(race, c) {
  const L = [], passo = Math.max(130, c.speed), manca = q => Math.hypot(q.x - c.x, q.y - c.y);
  // La saponetta: dove sarà quando ci si arriva, contando la strada lungo la curva e non in linea d'aria. Mentre le si passa davanti si sposta ancora un po'.
  if (manca(SAPONETTA) < 640) {
    const p = c.routeStableP ?? c.p;
    let z = saponetta(race), s = 0;
    for (let k = 0; k < 3; k++) { s = (mod(D.phaseAt(z.x, z.y) - p + .5, 1) - .5) * D.length; z = saponetta(race, race.time + Math.max(0, s) / passo); }
    if (s > -60 && s < 480) L.push({ x: z.x, y: z.y, largo: SAPONETTA.r + FIANCO + 6 + Math.abs(z.vx) * .1, lungo: SAPONETTA.r + 32, costo: 130 });
  }
  const e = manca(ELETTRICO);
  if (e < 620) {
    const q = elettrico(race.time + Math.max(0, e - 120) / passo), x = Math.cos(q.a), y = Math.sin(q.a);
    for (const u of [178, 128, 78, -70, -118]) L.push({ x: ELETTRICO.x + x * u, y: ELETTRICO.y + y * u, largo: 24 + FIANCO + 6, lungo: 52, costo: 150 });
  }
  GETTI.forEach((g, i) => { const d = manca(g); if (d < 460 && getto(i, race.time + d / passo) > .3) L.push({ ...g, largo: GETTO.r * .8, lungo: GETTO.r, costo: 26 }); });
  for (const [x, y, r] of misure().strada) if (Math.hypot(x - c.x, y - c.y) < 380) L.push({ x, y, largo: r + 13, lungo: r + 40, costo: 240 });
  return L;
}

// Senza grafica 3D (il telefono la può perdere a metà gara) quello che si muove e quello che ferma si vedono lo stesso.
function disegna2D(g, race) {
  const M = misure(), t = ora(race), f = soffio(t), e = elettrico(t), s = saponetta(race);
  const girata = (x, y, a, fatto) => { g.save(); g.translate(x, y); g.rotate(a); fatto(); g.restore(); };
  const tondo = (x, y, r, colore) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = colore; g.fill(); };
  GETTI.forEach((q, i) => { const k = getto(i, t); tondo(q.x, q.y, 34, '#dbe7ec'); if (k) tondo(q.x, q.y, GETTO.r * k, 'rgba(120,214,240,.5)'); });
  for (const [x, y, r, , suono] of M.strada) tondo(x, y, r, suono === 'latta' ? '#e9c56a' : suono === 'flacone' ? '#8b5be0' : '#f4fbff');
  girata(ELETTRICO.x, ELETTRICO.y, e.a, () => { g.fillStyle = '#f7fbfc'; g.fillRect(-ELETTRICO.fondo, -ELETTRICO.grosso, ELETTRICO.fondo + ELETTRICO.collo, ELETTRICO.grosso * 2); g.fillRect(ELETTRICO.collo, -9, ELETTRICO.testa - ELETTRICO.collo, 18); });
  tondo(ELETTRICO.x + Math.cos(e.a) * 182, ELETTRICO.y + Math.sin(e.a) * 182, 18, '#28a9d6');
  tondo(s.x, s.y, SAPONETTA.r, '#46c95c');
  if (!race.regole3d.aperto) for (const [x, y, r] of M.cancello) tondo(x, y, r, '#ffd21f');
  if (!f) return;
  girata(PHON.x, PHON.y, PHON.a, () => { // strisce bianche dalla bocca del phon
    Object.assign(g, { strokeStyle: 'rgba(255,255,255,.55)', lineWidth: 4, lineCap: 'round' });
    for (let i = 0; i < 9; i++) {
      const v = (i - 4) / 4.6, d = mod(race.time * 620 + i * 137, PHON.lungo), u = d + 46 * f;
      g.beginPath();
      g.moveTo(d, v * (PHON.bocca + d * PHON.apre));
      g.lineTo(u, v * (PHON.bocca + u * PHON.apre));
      g.stroke();
    }
  });
}

// Il primo è fra `da` e `a` del secondo giro. In Eliminazione, dove i giri quasi non si contano perché ogni manche riparte da dove si era, vale la prima volta
// che ci si arriva dopo venticinque secondi.
const arriva = (race, da, a) => race.cars.some(c => c.lapsCompleted >= 2 || (c.lapsCompleted === 1 || race.mode === 'elimination' && race.time > 25 && !c.eliminated) && c.p > da && c.p < a);
const circuito = {
  mappe,
  /* Quando il primo del secondo giro comincia a scendere nella vasca la corrente porta via la papera e la schiuma sale fino a fare da ponte. Gli stessi tempi
   * stanno nella scena, `site/assets/palco3d/bagno.js` (APRE). */
  durata: 1.2, suoni: [[.2, 'papera'], [.45, 'schiuma']], cordolo: ['bolla', 'bolle'],
  pronta: (race, R) => {
    R.saponetta = R.oggetti.find(o => o.type === 'palco-mobile');
    R.elettrico = R.oggetti.filter(o => o.elettrico);
    window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, true); // anche la strada della schiuma si studia prima del via
  },
  ogni: (race, R, SND, segue) => {
    R.eventi ||= eventi(race);
    asciutto(race);
    rubinetto(race, R, SND);
    ronza(race, R, SND);
    Object.assign(R.saponetta, saponetta(race));
    gira(R.elettrico, elettrico(segue ? ora(race) : race.time));
  },
  quando: race => arriva(race, .325, .9),
  oggetti: (props, M) => [...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    ...M.strada.map(([x, y, r, lato, suono]) => ({ type: 'palco-3d', x, y, r, lato, suono, ...solido })),
    ...PEZZI.map(([, l, w]) => muro([ELETTRICO.x, ELETTRICO.y, ELETTRICO.a, l, w], { elettrico: true, w: 0, suono: 'plastica' })),
    { type: 'palco-pila', x: M.pila[0], y: M.pila[1], r: M.pila[2], tall: true, ...solido },
    { type: 'palco-mobile', x: SAPONETTA.x, y: SAPONETTA.y, r: SAPONETTA.r, vx: 0, vy: 0, tall: false, ...solido }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 120, suono: 'papera' }, // gomma piena d'aria: ributta indietro e squittisce
  // All'inizio dell'ultimo giro si rovescia il barattolo delle perle da bagno, che resta coricato fuori dalla strada; le perle rotolano sulla prima curva.
  pioggia: { da: 1.972, x: 1545, y: 110, crolla: .95, resta: () => { const [x, y, r] = misure().resta; return { x, y, r }; },
    suoni: [[0, 'vetro'], [.95, 'vaso'], [1.15, 'perle'], [1.7, 'perle'], [2.3, 'perle'], [2.9, 'perle']] },
  oltre: c => { const [x0, , x1] = misure().piano; return c.y < VASCA && (c.x < x0 || c.x > x1); },
  ambiente, guida, urto, ingombri, svincola, deriva, disegna2D,
  // online il telefono anticipa la propria auto lungo la strada; accanto a quello che ferma o spinge decide il server
  online: { prevedi: true, recupera: true, pericolo: (x, y) => misure().strada.some(([X, Y, r]) => Math.hypot(x - X, y - Y) < r + 45) || Math.hypot(x - ELETTRICO.x, y - ELETTRICO.y) < ELETTRICO.testa + 45 },
  traiettoria: { regge, sponda: 24, agio: 5, orlo: 4, get molli() { return attorno(); }, larga: true,
    corta: { giro: giroCorto, regge: reggeCorto, sponda: 24, agio: 4, orlo: 4, get molli() { return attorno(); } } }, // e questa per chi prende la schiuma
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: LARGA, larga: D.halfAt }),
};
window.TTRBagno3D = Object.freeze({ circuito, ambiente, nellAcqua, bagnato, regge, guida, eventi, arriva, parete, centro, passaggio, bordi, POCA, SALE, quanta, lago, PHON, ora, acceso, soffio, vento,
  GETTI, GETTO, daGetto, getto, nelGetto, deriva, ELETTRICO, elettrico, SAPONETTA, saponetta });
})();
