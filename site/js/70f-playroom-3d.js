/* Tiny Track Rivals — Playroom Panic in 3D: il trenino, la rampa, il castello. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`. La mappa è quella finale del proprietario (`30b-season-rules.js`) e resta com'è: strada, scorciatoia, tappeto.
 * Le misure della scena, in pixel, stanno in `70a-cordoli-playroom.js` e sono quelle che si vedono.
 *  - La scorciatoia passa dentro al castello. Al primo giro il ponte levatoio è tirato su; quando il primo sta per finire il giro il trenino parte, lo spago
 *    si tende e il ponte si abbassa. Da lì si entra dalla porta e si esce dall'altra parte: torri e pareti sono solide.
 *  - Da quel momento il trenino gira sempre con lo stesso passo e attraversa la strada ai due passaggi a livello, prima quello più avanti e poi l'altro. Chi
 *    gli finisce addosso viene spostato di lato, mai tenuto fermo.
 *  - Prima di ogni passaggio c'è una rampa larga un terzo della strada, una a destra e una a sinistra: chi si trova il treno davanti lo salta, con la
 *    capriola all'indietro. Nessuno è mai obbligato a fermarsi.
 *  - Lo xilofono suona una nota per lamina, dal do al do. All'ultimo giro il cassettino delle biglie si rovescia: è solo scena.
 * Tutto il resto (progressi, taglio curva, ingresso e uscita dalla scorciatoia) lo giudica la mappa, come sempre. */
(() => {
'use strict';
const S = window.TTRSeason.get('playroom-panic'), D = S.track, DR = S.rules, K = window.TTRCore, { clamp, mod } = K;
const misure = () => window.TTRCordoli3D['playroom-panic'];
// Online l'auto propria si vede più avanti nel tempo degli avversari: `mia` è la sua ora, e il treno si vede a quell'ora.
const ora = race => race.mia ?? race.time;
const STRADA = 2880, RIGHE = [702, 1042]; // il centro della strada ai due passaggi a livello, e dove passano i binari

/* --- Il trenino. Dipende solo da quanto tempo è passato dalla partenza: online non c'è niente da spedire. */
const corsa = t => { const { v, avvio } = misure().treno; return t <= 0 ? 0 : t < avvio ? v * t * t / (2 * avvio) : v * (t - avvio / 2); };
function binario(s) {
  const { binari: L, treno: { giro } } = misure(), n = L.length, f = mod(s, giro) / giro * n, i = Math.floor(f) % n, u = f - Math.floor(f), A = L[i], B = L[(i + 1) % n];
  return { x: A[0] + (B[0] - A[0]) * u, y: A[1] + (B[1] - A[1]) * u };
}
// I vagoni, il primo è la locomotiva: { x, y, a, l, w } con mezza lunghezza e mezza larghezza. Ogni vagone poggia su due carrelli.
function treno(t) {
  const { muso, verso, vetture, largo } = misure().treno, s = corsa(t);
  return vetture.map(([c, l]) => {
    const a = binario(muso + verso * (s - c + 38)), b = binario(muso + verso * (s - c - 38));
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, a: Math.atan2(a.y - b.y, a.x - b.x), l, w: largo };
  });
}
const passo = t => { const { v, avvio } = misure().treno; return v * clamp(t / avvio, 0, 1); };
// Da quanti secondi cammina il treno, null se è ancora alla stazione.
const viaggio = (race, adesso = race.time) => race.regole3d.mossa === null ? null : Math.max(0, adesso - race.regole3d.mossa);
// A che punto dei binari stanno i due passaggi.
let passaggi = null;
function passaggio(k) {
  passaggi ??= RIGHE.map(y => {
    const { binari: L, treno: { giro } } = misure();
    for (let i = 0; i < L.length; i++) {
      const A = L[i], B = L[(i + 1) % L.length];
      if (Math.abs(A[1] - y) < 8 && Math.abs(B[1] - y) < 8 && (A[0] - STRADA) * (B[0] - STRADA) <= 0) return (i + (STRADA - A[0]) / (B[0] - A[0])) * giro / L.length;
    }
    return 0;
  });
  return passaggi[k];
}
/* Fra quanti secondi il treno occupa il passaggio `k` all'altezza `x`: [da, a]; `da` è negativo se ci sta già passando. */
function occupa(t, k, x) {
  const { giro, v, muso, verso, vetture } = misure().treno, fine = vetture.at(-1), lungo = fine[0] + fine[1] + 48;
  const manca = mod(verso * (passaggio(k) + (x - STRADA) * (k ? -1 : 1) - muso) - 24 - corsa(t), giro), fatto = giro - manca;
  return fatto < lungo ? [-fatto / v, (lungo - fatto) / v] : [manca / v, (manca + lungo) / v];
}

/* --- Le rampe, una prima di ogni passaggio. Ci si sale solo dal piede, andando verso i binari; in cima si vola. Il salto è uguale per tutti e passa sopra alla
 * locomotiva. Chi atterra dal primo salto sulla seconda rampa ci corre sopra e salta ancora. */
const VOLO = { dura: .86, minima: 90, spinta: 236 };
// Un punto visto dalla rampa `k`: `u` avanza verso i binari, da -l al piede a +l al labbro; `v` di traverso.
function dallaRampa(k, q) {
  const [x, y, a, l, w] = misure().rampe[k], c = Math.cos(a), s = Math.sin(a), dx = q.x - x, dy = q.y - y;
  return { u: dx * c + dy * s, v: dy * c - dx * s, a, l, w };
}
const LE_RAMPE = [0, 1];
function sale(c, prima, atterra) {
  for (const k of LE_RAMPE) {
    const q = dallaRampa(k, c);
    if (Math.abs(q.v) > q.w + 10 || Math.abs(q.u) > q.l + 4 || Math.cos(c.a - q.a) < .6 || !(c.speed > 20)) continue;
    if (atterra || dallaRampa(k, prima).u <= 14 - q.l && q.u < 40 - q.l) return k;
  }
  return null;
}
function rampa(c, prima, race, SND) {
  if (c.jump > 0 || c.seasonBranch) {
    if (c.jump > 0 && c.rampa3d) c.speed = Math.max(c.speed, VOLO.spinta); // in aria non si frena: si atterra sempre oltre i binari
    c.rampaSu = null;
    return;
  }
  const atterra = c.rampa3d === true;
  c.rampa3d = false;
  if (typeof c.rampaSu !== 'number') { c.rampaSu = sale(c, prima, atterra); return; }
  const q = dallaRampa(c.rampaSu, c);
  if (Math.abs(q.v) > q.w + 26 || q.u < -q.l - 10 || q.u > q.l + 30) { c.rampaSu = null; return; }
  if (q.u < q.l - 5 || q.u <= dallaRampa(c.rampaSu, prima).u) return;
  c.rampaSu = null;
  if (c.speed < VOLO.minima) { c.jump = c.jumpTotal = .24; c.jumpCd = .5; return; } // troppo piano: si scende dal labbro e basta
  Object.assign(c, { jump: VOLO.dura, jumpTotal: VOLO.dura, jumpCd: VOLO.dura + .3, rampa3d: true, speed: Math.max(c.speed, VOLO.spinta), rampe: (c.rampe || 0) + 1 });
  if (c === race.player) SND?.sfx('molla');
}
// Quanto è alta la strada sotto l'auto, in pixel, per chi la disegna in 2D.
function quota(c) {
  if (typeof c.rampaSu !== 'number') return 0;
  const { u, l } = dallaRampa(c.rampaSu, c);
  return 18 * clamp(u / l + 1, 0, 2);
}

/* --- Pareti dritte, anche girate: [x, y, angolo, mezza lunghezza, mezza larghezza]. Si guarda tutto dal verso della parete; l'angolo dell'auto che entra di
 * più viene spinto fuori dalla faccia più vicina, contro uno spigolo vale lo spigolo. Restituisce il punto d'appoggio, null se non si toccano. */
const ANGOLI = [[1, 1], [1, -1], [-1, 1], [-1, -1], [0, 0]];
function parete(c, o) {
  if (!(o.mezzo[0] > 0)) return null;
  const [W, H] = o.mezzo, ca = Math.cos(o.a), sa = Math.sin(o.a), X = (c.x - o.x) * ca + (c.y - o.y) * sa, Y = (c.y - o.y) * ca - (c.x - o.x) * sa;
  const cs = Math.cos(c.a - o.a), sn = Math.sin(c.a - o.a), L = c.length / 2, l = c.width / 2;
  if (Math.abs(X) > W + L + l || Math.abs(Y) > H + L + l) return null;
  const fuori = (x, y, r) => ({ x: o.x + x * ca - y * sa, y: o.y + x * sa + y * ca, r, solid: true });
  let peggio = null;
  for (const [f, s] of ANGOLI) {
    const x = X + cs * f * L - sn * s * l, y = Y + sn * f * L + cs * s * l, dx = W - Math.abs(x), dy = H - Math.abs(y);
    if (dx <= 0 || dy <= 0) continue;
    const d = Math.min(dx, dy);
    if (!peggio || d > peggio.d) peggio = { d, x, y, nx: dx < dy ? Math.sign(x) || 1 : 0, ny: dx < dy ? 0 : Math.sign(y) || 1 };
  }
  if (peggio) return fuori(peggio.x + peggio.nx * (peggio.d - 20), peggio.y + peggio.ny * (peggio.d - 20), 20);
  const x = Math.sign(X) * (W - 3), y = Math.sign(Y) * (H - 3);
  return Math.hypot(x - X, y - Y) < L + l ? fuori(x, y, 3) : null;
}
const urti = (race, quale) => { const { conti } = race.regole3d; conti[quale] = (conti[quale] || 0) + 1; };
const colpo = (c, vx, vy) => { c.hitVX = clamp((c.hitVX || 0) + vx, -190, 190); c.hitVY = clamp((c.hitVY || 0) + vy, -190, 190); };
function urto(c, o, race, SND) {
  if (o.type === 'palco-3d') {
    if (c.jump > 0 && o.r < 40 || !K.resolveCarObstacle(c, o)) return false;
    return true;
  }
  if (o.type !== 'palco-muro' && o.type !== 'palco-treno') return undefined;
  if (c.jump > 0 && (o.type === 'palco-muro' || c.rampa3d) || o.rampa !== undefined && c.rampaSu === o.rampa) return false;
  const p = parete(c, o), x = c.x, y = c.y, v = c.speed, verso = c.a;
  if (!p || !K.resolveCarObstacle(c, p)) return false;
  window.TTRRegole3D.tocca(c, p, race);
  if (o.type === 'palco-treno') { // il treno sposta: davanti spinge avanti e di lato, di fianco respinge
    if (race.time - (c.treno3d ?? -9) < .3) return true;
    const co = Math.cos(o.a), si = Math.sin(o.a), avanti = (x - o.x) * co + (y - o.y) * si, dove = Math.sign((y - o.y) * co - (x - o.x) * si) || (c.id % 2 ? 1 : -1);
    const muso = avanti > o.mezzo[0] - 10, corre = v * Math.sin(verso - o.a), lato = muso && Math.abs(corre) > 40 ? Math.sign(corre) : dove; // davanti si esce dalla parte dove si andava
    const fianco = muso ? 160 : 95, spinta = o.v * (muso ? .34 : .14);
    c.treno3d = race.time;
    colpo(c, co * spinta - si * lato * fianco, si * spinta + co * lato * fianco);
    urti(race, 'treno');
    if (c === race.player) SND?.sfx('trenino');
  } else if (o.portone) { // il ponte ancora su: legno, un colpo sordo e si torna indietro
    const dx = c.x - x, dy = c.y - y, d = Math.hypot(dx, dy) || 1, entra = -(Math.cos(verso) * dx + Math.sin(verso) * dy) / d * v;
    if (entra > 12 && race.time - (c.portone3d ?? -9) > .3) {
      c.portone3d = race.time;
      colpo(c, dx / d * Math.min(80, entra * .5), dy / d * Math.min(80, entra * .5));
      urti(race, 'portone');
      if (c === race.player) SND?.sfx('portone');
    }
  }
  return true;
}

/* --- La strada. Finché il ponte è su la mappa vede la scorciatoia chiusa, con la stessa domanda che fa alle altre piste: nessuno la può imboccare. */
const viste = new WeakMap(), CHIUSA = { extraPilot: { value: { gates: [{ id: D.shortcuts[0].id, state: 'closed' }] } } };
function vista(race) {
  if (race.regole3d.aperto) return race;
  if (!viste.has(race)) viste.set(race, Object.create(race, CHIUSA));
  return viste.get(race);
}
// Le lamine dello xilofono: quale nota c'è sotto l'auto, -1 fuori.
function lamina(c) {
  const [x, da, a, n] = misure().xilofono;
  return Math.abs(c.x - x) > 112 || c.y > da || c.y <= a ? -1 : Math.min(n - 1, Math.floor((da - c.y) / (da - a) * n));
}
/* Falso quando l'auto non corre più: riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const mio = c === race.player && SND, v = c.speed, voce = { sfx: nome => mio && nome === 'ramp' && SND.sfx('tavole') };
  if (window.TTRRegole3D.testardo(c, race)) c.elimProtection = c.respawnGrace = 0; // chi riparte sempre dallo stesso punto si può eliminare
  rampa(c, prima, race, SND);
  const sana = DR.environment(c, prima, dt, vista(race), recover, voce);
  if (c.seasonTextureIndex >= 0) { // i binari della mappa in 2D stavano nella curva: qui sono ai due passaggi, e quella curva è liscia
    if (Math.abs(c.speed - v * Math.exp(-dt * .12)) < 1e-6) c.speed = v;
    c.seasonTextureIndex = -1;
    c.seasonTextureHop = 0;
  }
  if (!sana || !mio) return sana;
  const n = c.jump > 0 ? -1 : lamina(c);
  if (n >= 0 && n !== c.lamina3d && Math.abs(c.speed) > 14) SND.sfx('nota' + n);
  c.lamina3d = n;
  if (!(c.jump > 0) && !c.seasonBranch && Math.abs(c.x - STRADA) < 130 && RIGHE.some(y => (prima.y - y) * (c.y - y) < 0)) SND.sfx('binari');
  return sana;
}

/* --- La CPU. Finché il ponte è su nessuno ci prova. La mappa fa rinunciare chi trova un'altra auto nel castello; qui ci si mette in fila, e si rinuncia solo
 * se dentro qualcuno è quasi fermo. */
const NOME = D.shortcuts[0].id;
function guida(c, race, s) {
  const prima = c.seasonPlan?.decisions[NOME], ctl = DR.drive(c, vista(race), s, race.regole3d.oggetti), scelte = c.seasonPlan?.decisions;
  if (!race.regole3d.aperto || !scelte || scelte[NOME] !== false || c.seasonBranch || c.seasonCandidate || c.respawnGrace > 0 || !(c.speed > 70)) return ctl;
  const resta = mod(D.entry - (c.routeStableP ?? c.p) + .5, 1) - .5; // quanto manca al bivio
  if (resta < -.012 || resta > .044 || !(prima || (s?.pace ?? 0) > .97) || resta < .013 && D.shortcutNearest(c).distance > 150) return ctl;
  if (race.cars.some(o => o !== c && !o.done && o.seasonBranch && o.speed < 90)) return ctl;
  scelte[NOME] = true;
  if (resta < .013) c.seasonAim = NOME;
  return ctl;
}
const fase = y => D.nearest ? D.nearest({ x: STRADA, y }).p : K.nearestTrack({ x: STRADA, y }, D.points).p;
let fasi = null;
const manca = (c, k) => { // quanta strada c'è fino ai binari `k`; 2 e 3 = il piede delle due rampe
  fasi ??= [...RIGHE.map(fase), ...LE_RAMPE.map(k => { const [x, y, a, l] = misure().rampe[k]; return K.nearestTrack({ x: x - Math.cos(a) * l, y: y - Math.sin(a) * l }, D.points).p; })];
  const d = (mod(fasi[k] - (c.routeStableP ?? c.p) + .5, 1) - .5) * D.length;
  // chi taglia la curva all'interno ha meno strada di quanta ne dica il centro: vicino ai binari si misura diritto
  return k < 2 && d > -40 && d < 220 && Math.abs(c.x - STRADA) < 130 ? Math.min(d, RIGHE[k] - c.y) : d;
};
const FERMA = 80, TOCCA = 57, SPUNTO = 260; // dove ci si ferma e da dove si tocca il treno, in pixel dai binari; quanto accelera un'auto
const tempo = (d, v, a = SPUNTO) => d <= 0 ? 0 : (Math.sqrt(v * v + 2 * a * d) - v) / a; // per fare `d` pixel partendo a `v`
// Se da adesso continuo così, trovo il treno? Restituisce fra quanto è di nuovo libero, 0 se passo prima o dopo.
function incrocia(c, race, k, x, margine = 0, spunto = SPUNTO) {
  const t = viaggio(race);
  if (t === null) return 0;
  const d = manca(c, k), v = Math.max(0, c.speed), svelta = v > 200, [da, a] = occupa(t, k, x);
  const esce = svelta ? (d + TOCCA) / v : tempo(d + TOCCA, v, spunto), arriva = svelta ? (d - TOCCA) / v : tempo(d - TOCCA, v, spunto);
  return esce + .14 + margine < da || arriva > a + .06 ? 0 : a + .1;
}
/* Se arriva il treno si va sulla rampa di quel passaggio; ogni tanto qualcuno la prende anche solo per il gusto di saltare. Si decide una volta. */
function vuoleRampa(c, race, k) {
  const S = c.salti3d ??= [null, null], d = manca(c, 2 + k), presto = k ? 70 : 110;
  if (d > 420 || d < -110 || c.seasonBranch) { S[k] = null; return false; }
  if (!S[k] && (d > presto || S[k] === null)) {
    const gusto = (c.id * 7 + (c.lapsCompleted || 0) * 5 + k * 4) % 13 === 4;
    S[k] = d > presto - 30 && (gusto || incrocia(c, race, k, k ? misure().rampe[k][0] : STRADA - 40, .1) > 0);
  }
  if (S[k] && c.rampaSu !== k && d < 14) { // non ci è arrivato: aspetta come gli altri
    const q = dallaRampa(k, c);
    if (Math.abs(q.v) > q.w + 10) S[k] = false;
  }
  return S[k];
}
/* A che velocità conviene arrivare ai binari: quella di chi li trova appena liberi. A 150 pixel si decide, e poi non si cambia idea a metà: chi ha scelto di
 * passare prima tiene il gas (a meno che un'altra auto non lo fermi quasi), chi si è fermato riparte solo quando il treno è passato. */
function aspetta(c, race) {
  if (c.jump > 0 || c.seasonBranch || race.regole3d.mossa === null) return Infinity;
  let v = Infinity;
  for (const k of [0, 1]) {
    const d = manca(c, k);
    if (d < -30 && c.binari3d?.k === k) c.binari3d = null;
    if (d < 40 || d > 430 || c.rampaSu === k || c.salti3d?.[k]) continue;
    const libero = d < 150 ? incrocia(c, race, k, clamp(c.x, STRADA - 90, STRADA + 90)) : incrocia(c, race, k, STRADA, .2); // da lontano con più prudenza
    if (d < 150) {
      if (c.binari3d?.k !== k) c.binari3d = { k, va: libero === 0 };
      if (libero === 0) c.binari3d.va = true;
      // rallentato da un'altra auto: rifà i conti con quello che accelera davvero la sua, e se fa ancora in tempo si ferma
      if (c.binari3d.va && c.speed < 170 && d > TOCCA + 4 + c.speed * c.speed / 500 && incrocia(c, race, k, clamp(c.x, STRADA - 90, STRADA + 90), 0, .8 * Math.min(SPUNTO, c.profile?.acc ?? SPUNTO)) > 0) c.binari3d.va = false;
      if (c.binari3d.va) continue;
    }
    if (libero > 0) v = Math.min(v, Math.max(0, d - FERMA) / libero);
  }
  return v;
}
/* Quello che la CPU deve scansare: le rampe che non vuole e, se ne vuole una, tutto il resto della strada. */
function ingombri(race, c) {
  if (c.seasonBranch) return [];
  const L = [];
  for (const k of LE_RAMPE) {
    if (Math.abs(manca(c, 2 + k)) > 460) continue;
    const [x, y, a, l, w] = misure().rampe[k], lato = k ? 97 : -97; // la prima è a destra, la seconda a sinistra
    L.push(vuoleRampa(c, race, k) ? { x: x - Math.sin(a) * lato, y: y + Math.cos(a) * lato, largo: 95, lungo: l + 12, costo: 230 } : { x, y, largo: w + 18, lungo: l + 10, costo: 60 }); // la traiettoria le passa già accanto
  }
  return L;
}
/* La strada di chi passa dal castello, per il pilota della CPU: quella di sempre fino in vista del bivio, il castello, e poi il rientro. */
const B = D.shortcuts[0];
let corto = null;
function giroCorto() {
  if (corto) return corto;
  const nodi = [], ramo = t => ({ ...D.shortcutPoint(t), p: B.entry + (B.exit - B.entry) * t });
  for (let p = B.exit + .016; p < B.entry + 1 - .008; p += .0092) nodi.push({ ...D.point(p), p: mod(p, 1) });
  for (let t = .06; t < .97; t += .06) nodi.push(ramo(t));
  return corto = window.TTRPilota3D.anello(nodi, { mezza: D.laneHalf, presa: () => 1 });
}
const lontanoDaiMuri = (x, y, r) => misure().muri.every(([X, Y, a, l, w]) => {
  const c = Math.cos(a), s = Math.sin(a), dx = Math.abs((x - X) * c + (y - Y) * s) - l, dy = Math.abs((y - Y) * c - (x - X) * s) - w;
  return dx > r || dy > r || dx > 0 && dy > 0 && Math.hypot(dx, dy) > r;
});
function reggeCorto(x, y) {
  const q = vicinoAlTaglio(x, y);
  if (q.d < (q.t < .3 || q.t > .74 ? 74 : 62) && lontanoDaiMuri(x, y, 0)) return true; // da questo bordo la CPU sta ancora a 24 pixel (`sponda`)
  return [B.entry, B.exit].some(p => K.nearestTrackWindow({ x, y }, D.points, p, .05).distance < D.laneHalf - 16) || K.nearestTrack({ x, y }, D.points).distance < D.laneHalf - 16;
}
let taglio = null;
function vicinoAlTaglio(x, y) {
  taglio ??= Array.from({ length: 65 }, (_, i) => ({ ...D.shortcutPoint(i / 64), t: i / 64 }));
  let q = { d: Infinity, t: 0 };
  for (const o of taglio) { const d = Math.hypot(o.x - x, o.y - y); if (d < q.d) q = { d, t: o.t }; }
  return q;
}

// Senza grafica 3D (il telefono la può perdere a metà gara) il treno, il castello e la rampa si vedono lo stesso.
function disegna2D(g, race) {
  const M = misure(), t = viaggio(race, ora(race));
  const scatola = ([x, y, a, l, w], colore) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = colore; g.fillRect(-l, -w, 2 * l, 2 * w); g.restore(); };
  g.save();
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  M.binari.forEach(([x, y], i) => { if (i) g.lineTo(x, y); else g.moveTo(x, y); });
  g.closePath();
  Object.assign(g, { strokeStyle: '#c99a5e', lineWidth: 40 });
  g.stroke();
  g.restore();
  for (const r of M.rampe) scatola(r, '#5cc3ee');
  for (const m of M.muri.slice(0, 4)) scatola(m, '#d5d3e4');
  if (!race.regole3d.aperto) scatola(M.portone, '#9c6236');
  treno(t ?? 0).forEach((o, i) => scatola([o.x, o.y, o.a, o.l, o.w], ['#e23b34', '#2466d6', '#ffc526', '#e23b34'][i]));
}

const solido = { solid: true, scenery: false, interactive: true };
const muro = ([x, y, a, l, w], altro = {}) => ({ type: 'palco-muro', x, y, a, r: Math.hypot(l, w), mezzo: [l, w], solid: false, scenery: false, interactive: true, ...altro });
const circuito = {
  /* Gli stessi tempi stanno nella scena, `site/assets/palco3d/playroom.js` (CADE): lo spago è teso dopo 1,05 secondi, il ponte è giù dopo 1,67. */
  durata: 1.67, suoni: [[0, 'fischio'], [1.05, 'catene'], [1.6, 'ponte']], cordolo: ['mattoncino', 'mattoncini'],
  eventi: false, // niente palla né trottola che attraversano la strada: qui passa il treno
  pronta: (race, R) => {
    R.treno = R.oggetti.filter(o => o.type === 'palco-treno');
    R.portone = R.oggetti.find(o => o.portone);
    window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, true); // anche la strada del castello si studia prima del via
  },
  ogni: (race, R, SND) => {
    const t = viaggio(race) ?? 0, Q = treno(t), v = passo(t);
    R.treno.forEach((o, i) => { const { x, y, a } = Q[i]; Object.assign(o, { x, y, a, v }); });
    R.portone.mezzo = R.aperto ? [0, 0] : R.portone.chiuso;
    // un fischio corto ogni volta che sta per attraversare la strada: lo sente chi è lì vicino
    if (SND && t > 3 && race.player) {
      const [da] = occupa(t, 1, STRADA - 100), presto = da > 0 && da < 1.3;
      if (presto && !R.avvisa && Math.hypot(race.player.x - STRADA, race.player.y - RIGHE[1]) < 1300) SND.sfx('fischietto');
      R.avvisa = presto;
    }
  },
  // Quando il primo sta per finire il primo giro: così il treno ha già attraversato quando ci arriva lui.
  quando: race => race.cars.some(c => c.lapsCompleted >= 1 || race.time > 12 && c.flags?.[2] && c.p > .955 && c.p < .995),
  oggetti: (props, M) => [...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })), ...M.muri.map(m => muro(m)),
    muro(M.portone, { portone: true, chiuso: M.portone.slice(3) }),
    // di fianco e da dietro le rampe sono muri: i due terzi verso il labbro, dove sono più alte di un cordolo
    ...M.rampe.map(([x, y, a, l, w], k) => muro([x + Math.cos(a) * l * .33, y + Math.sin(a) * l * .33, a, l * .66, w - 2], { rampa: k })),
    ...treno(0).map(({ x, y, a, l, w }) => muro([x, y, a, l, w], { type: 'palco-treno', v: 0, tall: true }))],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 70, suono: 'portone' },
  // All'ultimo giro il cassettino delle biglie si rovescia: qualcuna rotola sulla strada, e le auto la spostano.
  pioggia: { da: 2.55, x: 1393, y: 1562, suoni: [[0, 'cassetto'], [.25, 'biglia'], [.4, 'biglia'], [.62, 'biglia'], [.9, 'biglia'], [1.3, 'biglia'], [1.8, 'biglia']] },
  oltre: () => false, // dal pavimento non si cade
  ambiente, guida, urto, ingombri, aspetta, disegna2D, quota,
  // online il telefono anticipa la propria auto lungo la strada; dentro al castello (come su ogni ponte), vicino al treno e alla rampa decide il server
  online: { prevedi: true, recupera: true, pericolo: (x, y) => Math.abs(x - STRADA) < 170 && RIGHE.some(r => Math.abs(y - r) < 80) ||
    LE_RAMPE.some(k => { const q = dallaRampa(k, { x, y }); return Math.abs(q.v) < q.w + 24 && Math.abs(q.u) < q.l + 24; }) ||
    misure().muri.some(([X, Y, a, l, w]) => { const c = Math.cos(a), s = Math.sin(a), dx = x - X, dy = y - Y;
      return Math.abs(dx * c + dy * s) < l + 48 && Math.abs(dy * c - dx * s) < w + 48; }) },
  traiettoria: { regge: () => true, sponda: 26, agio: 5, orlo: 0, larga: true,
    // I mattoncini usciti dal secchiello: la traiettoria ci passa accanto. Passa accanto anche alle rampe, ma il pilota ci deve poter andare: vedi `ingombri`.
    get molli() { const [x0, y0, x1, y1] = misure().mucchio; return [{ x: (x0 + x1) / 2, y: (y0 + y1) / 2, a: 0, rx: (x1 - x0) / 2 + 40, ry: (y1 - y0) / 2 + 30 }]; },
    corta: { giro: giroCorto, regge: reggeCorto, su: c => !!c.seasonBranch || !!c.seasonAim, sponda: 24, agio: 4, orlo: 4, molli: [],
      fila: { da: B.entry + (B.exit - B.entry) * .2, a: B.entry + (B.exit - B.entry) * .8 } } }, // e questa per chi passa dal castello
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRPlayroom3D = Object.freeze({ circuito, ambiente, guida, urto, parete, rampa, dallaRampa, quota, treno, corsa, passaggio, occupa, aspetta, vuoleRampa, incrocia, lamina,
  reggeCorto, giroCorto, ora, viaggio, vista, VOLO, RIGHE, STRADA });
})();
