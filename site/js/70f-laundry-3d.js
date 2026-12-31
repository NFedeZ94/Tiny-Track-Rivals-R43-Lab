/* Tiny Track Rivals — Laundry Slide in 3D: la centrifuga, l'asse da stiro, la curva saponata. Script classico, senza schermo: gira anche in Node.
 * Vale solo nelle gare con `race.regole3d`. La mappa è quella finale del proprietario (`30b-season-rules.js`) e resta com'è: strada, scorciatoia, tappeto.
 * Le misure della scena, in pixel, stanno in `70a-cordoli-laundry.js` e sono quelle che si vedono.
 *  - La scorciatoia passa sull'asse da stiro. Al primo giro l'asse è in piedi, con due pile di asciugamani davanti. Quando il primo, cominciato il secondo
 *    giro, arriva in vista della lavatrice parte la centrifuga: tutto trema, le gambe cedono e l'asse cade sugli asciugamani, che diventano due scivoli.
 *  - Sotto l'asse resta l'acqua saponata. La stessa acqua si allarga sulla metà esterna della curva accanto alla lavatrice: lì si scivola, all'interno no.
 *  - In centrifuga la lavatrice balla: a saltelli va verso la curva, ci resta un momento e torna. È una parete che cammina; l'interno resta libero.
 *  - Fermi sulla strada: una ciabatta, un mucchio di panni, il ferro da stiro sul suo sottopentola, il rullo levapelucchi. Il rotolo del rullo ferma: a destra
 *    si passa larghi, a sinistra più stretti, saltando il manico. Il ferro sbuffa: il vapore attraversa la strada e sposta chi non ci sterza contro.
 *  - Leggeri: un sapone e due rocchette di filo. Chi li urta li manda via. Il sapone scivola lontano e lascia una scia dove si tiene meno; le rocchette rotolano.
 *  - Sull'asse per lavare l'auto trema e tiene un po' meno.
 *  - Ogni sette secondi una pallina salta giù dall'asciugatrice e attraversa la strada con due rimbalzi: sposta appena chi se la trova addosso.
 *  - All'ultimo giro cadono dei calzini dallo stendino: è solo scena.
 * Tutto il resto (progressi, taglio curva, ingresso e uscita dalla scorciatoia) lo giudica la mappa, come sempre. */
(() => {
'use strict';
const S = window.TTRSeason.get('laundry-slide'), D = S.track, DR = S.rules, K = window.TTRCore, { clamp, mod } = K, B = D.shortcuts[0];
const misure = () => window.TTRCordoli3D['laundry-slide'], dolce = t => { const u = clamp(t, 0, 1); return u * u * (3 - 2 * u); };
// Online l'auto propria si vede più avanti nel tempo degli avversari: `mia` è la sua ora.
const ora = race => race.mia ?? race.time;
// Un punto visto da una cosa girata: `u` lungo il suo verso, `v` di traverso.
const visto = ([X, Y, a], x, y) => { const c = Math.cos(a), s = Math.sin(a), dx = x - X, dy = y - Y; return { u: dx * c + dy * s, v: dy * c - dx * s }; };

/* --- L'acqua saponata. Esce quando la centrifuga è già partita e in quattro secondi copre la metà esterna della curva: gli stessi tempi stanno nella scena,
 * `site/assets/palco3d/laundry.js`. `t` = secondi dalla partenza, null se la macchina è ferma. Quanto è bagnato, da 0 a 1. */
const viaggio = (race, adesso = race.time) => race.regole3d.mossa === null ? null : Math.max(0, adesso - race.regole3d.mossa);
const allarga = t => t === null ? 0 : dolce((t - 1.4) / 4);
function bagnato(x, y, t) {
  const { schiuma: Q } = misure(), k = allarga(t);
  if (!(k > .05) || Math.abs(x - Q[0]) > 210 || Math.abs(y - Q[1]) > 210) return 0;
  const { u, v } = visto(Q, x, y);
  return dolce((1 - Math.hypot(u / Q[3], v / Q[4]) / k) / .3);
}
/* --- L'asse per lavare: quanto scuote un'auto lì, da 0 a 1. Le onde sono di traverso alla marcia. */
function scuote(q) {
  const [x, y, l, w] = misure().lavatoio;
  return Math.abs(q.y - y) > w ? 0 : dolce((l - 6 - Math.abs(q.x - x)) / 22);
}
/* La scia del sapone: dove è appena passato scivolando, larga quanto lui, si asciuga in cinque secondi e mezzo. */
const ASCIUGA = 5.5;
function striscia(x, y, race) {
  let f = 0;
  for (const q of race.regole3d.scia || []) {
    const d = Math.hypot(q.x - x, q.y - y);
    if (d < 30) f = Math.max(f, dolce((30 - d) / 14) * dolce((ASCIUGA - (race.time - q.t)) / 2.5));
  }
  return f;
}
/* Quanto tengono le gomme, da 0 a 1. `t` = l'ora a cui sta l'auto, per chi la prevede. */
const ONDE = .15, SAPONE = .7, SCIA = .5;
const presa = (c, race, t = race.time) => c.jump > 0 || c.onBridge ? 1 :
  Math.min(1 - ONDE * scuote(c), 1 - SAPONE * bagnato(c.x, c.y, viaggio(race, t)), 1 - SCIA * striscia(c.x, c.y, race));

/* --- La lavatrice balla. `t` = secondi dalla partenza della centrifuga; restituisce di quanti pixel si è spostata verso la curva: quattro saltelli per andare, un
 * momento lì, quattro per tornare. */
const BALLO = { parte: 3.2, giro: 8, va: 2.4, resta: 1.5, torna: 2.4, salti: 4, largo: 42 };
function cammina(t) {
  if (!(t > BALLO.parte)) return 0;
  const s = mod(t - BALLO.parte, BALLO.giro), { va, resta, torna, largo, salti } = BALLO;
  const passi = k => { const n = k * salti, i = Math.floor(n); return Math.min(1, (i + dolce((n - i) * 1.7)) / salti); };
  return s < va ? largo * passi(s / va) : s < va + resta ? largo : s < va + resta + torna ? largo * (1 - passi((s - va - resta) / torna)) : 0;
}

/* --- Il ferro da stiro sbuffa ogni sei secondi e mezzo. Il vapore esce dalla punta e arriva all'altro bordo. Dipende solo dall'ora della gara. */
const VAPORE = { parte: 3.6, giro: 6.5, soffia: 1.7, spinta: 135 };
function soffio(t) {
  const s = t < VAPORE.parte ? 99 : mod(t - VAPORE.parte, VAPORE.giro);
  return s > VAPORE.soffia ? 0 : dolce(s / .25) * dolce((VAPORE.soffia - s) / .5);
}
// Quanto spinge in (x, y), in pixel al secondo; null dove non arriva.
function vento(x, y, t) {
  const Q = misure().sbuffo;
  if (Math.abs(x - Q[0]) > 200 || Math.abs(y - Q[1]) > 200) return null;
  const { u, v } = visto(Q, x, y), largo = Q[4] + 12 + Math.max(0, u) * Q[5];
  if (u < -10 || u > Q[3] || Math.abs(v) > largo) return null;
  const f = VAPORE.spinta * soffio(t) * dolce((largo - Math.abs(v)) / 24) * dolce((Q[3] - u) / 40);
  return f > 0 ? [Math.cos(Q[2]) * f, Math.sin(Q[2]) * f] : null;
}

/* --- Il rullo. Il rotolo ferma come ogni altra cosa; il manico è sottile e si scavalca con un saltello, appena le ruote davanti lo toccano. */
const SALTELLO = { minima: 75, spazio: 66, corto: .24, lungo: .4 };
function manico(c, prima, race, SND) {
  const [x, da, a] = misure().manico, passo = Math.hypot(c.x - prima.x, c.y - prima.y);
  if (c.jump > 0 || c.jumpCd > 0 || c.onBridge || !(c.speed > SALTELLO.minima) || passo > 45 || Math.abs(c.x - x) > 60) return;
  const verso = Math.sign(c.x - prima.x), muso = q => (q.x - x) * verso + c.length * .38 + 9; // le ruote davanti, e mezzo manico
  if (!verso || muso(prima) > 0 || muso(c) <= 0 || Math.cos(c.a) * verso < .5) return;
  const y = c.y + Math.tan(c.a) * (x - c.x);
  if (y < da - c.width * .5 || y > a - c.width * .3) return;
  const dura = clamp(SALTELLO.spazio / c.speed, SALTELLO.corto, SALTELLO.lungo);
  Object.assign(c, { jump: dura, jumpTotal: dura, jumpCd: dura + .35, saltelli: (c.saltelli || 0) + 1 });
  if (c === race.player) SND?.sfx('saltello');
}

/* --- La pallina dell'asciugatrice. Dipende solo dall'ora della gara: online non c'è niente da spedire. Finché è in volo sopra la strada: dov'è, a che quota
 * (`h`, in pixel) e verso dove va; null negli altri momenti. Dopo il primo rimbalzo salta nella cesta. */
function pallina(t) {
  const { prima, ogni, g, tocchi, voli, case: C } = misure().palline, i = Math.floor((t - prima) / ogni);
  if (i < 0 || i >= C.length) return null;
  let s = t - prima - i * ogni;
  for (let n = 0; n < 2; n++) {
    const [dura, da, v] = voli[n], A = n ? tocchi[0] : C[i], Z = tocchi[n];
    if (s < dura) return { i, x: A[0] + (Z[0] - A[0]) * s / dura, y: A[1] + (Z[1] - A[1]) * s / dura, h: da + v * s - g * s * s / 2, vx: (Z[0] - A[0]) / dura, vy: (Z[1] - A[1]) / dura };
    s -= dura;
  }
  return null;
}
// Fra quanti secondi tocca la strada la prossima; anche da pochissimo passato, per chi ci sta arrivando.
function rimbalza(t) {
  const { prima, ogni, voli, case: C } = misure().palline, i = Math.max(0, Math.ceil((t - .3 - prima - voli[0][0]) / ogni));
  return i < C.length ? prima + i * ogni + voli[0][0] - t : Infinity;
}

/* --- Le cose leggere. Chi le urta le manda via e quasi non rallenta: non fermano mai nessuno. Il sapone scivola; le rocchette si coricano e
 * rotolano. Rimbalzano sui bordi della strada, contro quello che è fermo e fra loro. `via` = qualcuno le ha già spostate; `a` è come sono girate (per una
 * rocca coricata, il suo asse), `giro` quanto ha rotolato. Online le muove il server. */
const LEGGERE = { sapone: { frena: .85, sfugge: 1.25, costa: .985 }, rocca: { frena: 1.1, sfugge: 1.1, costa: .992, rotola: true } };
const nate = () => misure().sparsi.map(([x, y, a, r, tipo], i) => ({ type: 'palco-leggera', tipo, i, x, y, a, r, casa: [x, y, a], giro: 0, via: false, vx: 0, vy: 0, vira: 0, p: K.nearestTrack({ x, y }, D.points).p,
  solid: false, scenery: false, interactive: true }));
function rimbalzaSu(o, nx, ny, dentro) { // `n` guarda via dall'ostacolo
  o.x += nx * dentro; o.y += ny * dentro;
  const v = o.vx * nx + o.vy * ny;
  if (v < 0) { o.vx -= 1.5 * v * nx; o.vy -= 1.5 * v * ny; }
}
// Una cosa tonda contro una parete dritta, anche girata.
function contro(o, [X, Y, a, l, w]) {
  const { u, v } = visto([X, Y, a], o.x, o.y), pu = clamp(u, -l, l), pv = clamp(v, -w, w), c = Math.cos(a), s = Math.sin(a);
  let du = u - pu, dv = v - pv, d = Math.hypot(du, dv);
  if (d >= o.r) return;
  if (d < 1e-6) { const fu = l - Math.abs(u), fv = w - Math.abs(v); if (fu < fv) { du = Math.sign(u) || 1; dv = 0; d = -fu; } else { du = 0; dv = Math.sign(v) || 1; d = -fv; } } else { du /= d; dv /= d; }
  rimbalzaSu(o, du * c - dv * s, du * s + dv * c, o.r - d);
}
// L'urto con un'auto: vero se l'ha appena colpita.
function spinta(o, c, race) {
  if (c.done || c.eliminated || c.jump > 0 || c.onBridge || c.tableFalling > 0 || c.respawnGrace > 0 || Math.abs(c.x - o.x) > 70 || Math.abs(c.y - o.y) > 70) return false;
  const { u, v } = visto([c.x, c.y, c.a], o.x, o.y), L = c.length / 2, W = c.width / 2, co = Math.cos(c.a), si = Math.sin(c.a);
  let du = u - clamp(u, -L, L), dv = v - clamp(v, -W, W), d = Math.hypot(du, dv);
  if (d >= o.r) return false;
  if (d < 1e-6) { const fu = L - Math.abs(u), fv = W - Math.abs(v); if (fu < fv) { du = Math.sign(u) || 1; dv = 0; d = -fu; } else { du = 0; dv = Math.sign(v) || 1; d = -fv; } } else { du /= d; dv /= d; }
  const nx = du * co - dv * si, ny = du * si + dv * co, vx = co * c.speed + (c.hitVX || 0) + (c.skidVX || 0), vy = si * c.speed + (c.hitVY || 0) + (c.skidVY || 0), M = LEGGERE[o.tipo];
  const forza = (vx - o.vx) * nx + (vy - o.vy) * ny;
  o.x += nx * (o.r - d); o.y += ny * (o.r - d);
  if (!(forza > 0)) return false;
  o.vx += nx * forza * M.sfugge; o.vy += ny * forza * M.sfugge;
  const v0 = Math.hypot(o.vx, o.vy); if (v0 > 420) { o.vx *= 420 / v0; o.vy *= 420 / v0; }
  o.vira = clamp((vx * -ny + vy * nx) / 60, -5, 5);
  if (forza < 25 || race.time - (o.urto ?? -9) < .25) return false;
  o.via = true; o.urto = race.time;
  c.speed *= M.costa;
  return true;
}
// Un passo di strada: rotola o scivola, rallenta, rimbalza su quello che è fermo e sui bordi.
function avanza(o, dt, R) {
  const v = Math.hypot(o.vx, o.vy), { frena, rotola } = LEGGERE[o.tipo], M = misure(), [mx, da, a] = M.manico;
  if (!(v > 4)) { o.vx = o.vy = 0; return; }
  if (rotola) { // coricata, con l'asse di traverso alla corsa
    o.giro += v * dt / o.r;
    o.a = Math.atan2(o.vy, o.vx) - Math.PI / 2;
  } else o.a += o.vira * dt * Math.min(1, v / 120);
  o.x += o.vx * dt; o.y += o.vy * dt;
  const k = Math.exp(-dt * frena * (o.y > 1654 ? 2.4 : 1)); // sul tappeto si fermano prima
  o.vx *= k; o.vy *= k;
  for (const [x, y, r] of M.strada) { const dx = o.x - x, dy = o.y - y, d = Math.hypot(dx, dy); if (d < r + o.r && d > 0) rimbalzaSu(o, dx / d, dy / d, r + o.r - d); }
  for (const q of [R.muri[0], M.muri.at(-1), M.rullo, [mx, (da + a) / 2, 0, 10, (a - da) / 2]]) contro(o, q);
  const n = K.nearestTrackWindow(o, D.points, o.p, .03), m = D.point(n.p), oltre = n.distance - (D.laneHalf - o.r - 3);
  o.p = n.p;
  if (oltre > 0) rimbalzaSu(o, (m.x - o.x) / n.distance, (m.y - o.y) / n.distance, oltre);
}
const VOCE = { sapone: 'saponePanni', rocca: 'rocca' }, passoDi = (race, R) => { const dt = clamp(race.time - (R.oraLeggere ?? race.time), 0, .05); R.oraLeggere = race.time; return dt; };
const vicino = (race, o, d = 700) => !!race.player && Math.hypot(race.player.x - o.x, race.player.y - o.y) < d;
function muoveLeggere(race, R, SND) {
  const dt = passoDi(race, R);
  for (const o of R.sparsi) {
    for (const c of race.cars) if (spinta(o, c, race)) {
      conta(race, o.tipo);
      if (vicino(race, o)) SND?.sfx(VOCE[o.tipo]);
    }
    if (!o.vx && !o.vy) continue;
    avanza(o, dt, R);
    for (const q of R.sparsi) { // e fra loro
      const dx = o.x - q.x, dy = o.y - q.y, d = Math.hypot(dx, dy);
      if (q === o || d >= q.r + o.r || !(d > 0)) continue;
      const v = Math.hypot(o.vx, o.vy) * .5;
      q.vx -= dx / d * v; q.vy -= dy / d * v; q.via = true;
      rimbalzaSu(o, dx / d, dy / d, q.r + o.r - d);
    }
  }
}
/* Online le muove il server, e il telefono le disegna dove le mette lui. Ma quello che tocca la propria auto deve partire subito, senza aspettare la rete: per
 * mezzo secondo si vede il colpo calcolato qui, con le stesse regole, e poi si scivola su quello che ha detto il server. */
const RETE = { da: .32, in: .3, riposa: .5 };
function statoLeggere(stati, ms) {
  let i = 0;
  while (i < stati.length - 1 && stati[i + 1].ms <= ms) i++;
  const A = stati[i], Z = stati[i + 1] || A, k = Z === A ? 0 : clamp((ms - A.ms) / (Z.ms - A.ms || 1), 0, 1), secondi = (Z.ms - A.ms) / 1000;
  return A.rows.map(q => {
    const z = Z.rows.find(o => o[0] === q[0]) || q, gira = (z[3] - q[3]) / 100;
    return { n: q[0], x: q[1] + (z[1] - q[1]) * k, y: q[2] + (z[2] - q[2]) * k, a: q[3] / 100 + Math.atan2(Math.sin(gira), Math.cos(gira)) * k, giro: (q[4] + (z[4] - q[4]) * k) / 100,
      v: secondi > 0 ? Math.hypot(z[1] - q[1], z[2] - q[2]) / secondi : 0 };
  });
}
function rileggeLeggere(race, stati, ms) {
  const R = race.regole3d, io = race.player, dt = passoDi(race, R), detto = stati?.length ? statoLeggere(stati, ms) : [], P = io && (io.netRender || io);
  const auto = io && Object.assign(Object.create(io), { x: P.x, y: P.y, a: P.a, speed: P.speed ?? io.speed, hitVX: 0, hitVY: 0 });
  for (const o of R.sparsi) {
    const s = detto.find(q => q.n === o.i) || { x: o.casa[0], y: o.casa[1], a: o.casa[2], giro: 0, v: 0, ferma: true };
    if (!o.colpo) {
      Object.assign(o, { x: s.x, y: s.y, a: s.a, giro: s.giro, via: !s.ferma });
      if (s.v > 90 && !(o.correva > 45)) { if (race.time - (o.smesso ?? -9) > .8 && vicino(race, o)) (o.voce ??= []).push(VOCE[o.tipo]); }
      const q = { ...o, vx: 0, vy: 0, urto: -9, colpo: null };
      if (auto && race.countdown <= 0 && race.time - (o.smesso ?? -9) > RETE.riposa && spinta(q, auto, race)) { o.colpo = q; q.da = race.time; (o.voce ??= []).push(VOCE[o.tipo]); }
    }
    o.correva = s.v;
    if (!o.colpo) continue;
    const q = o.colpo, f = dolce((race.time - q.da - RETE.da) / RETE.in);
    avanza(q, dt, R);
    Object.assign(o, { via: true, x: q.x + (s.x - q.x) * f, y: q.y + (s.y - q.y) * f, a: f < .5 ? q.a : s.a, giro: f < .5 ? q.giro : s.giro });
    if (f >= 1) { o.colpo = null; o.smesso = race.time; }
  }
}
// La scia la lascia il sapone mentre scivola, chiunque lo abbia mosso: anche online, dove lo muove il server.
function insapona(race, R) {
  const o = R.sparsi[0], z = R.scia.at(-1);
  while (R.scia.length && (race.time - R.scia[0].t > ASCIUGA || R.scia.length > 48)) R.scia.shift();
  if (!o.via) return;
  if (!R.saponeDa) { R.saponeDa = { x: o.x, y: o.y, t: race.time }; return; }
  const d = Math.hypot(o.x - R.saponeDa.x, o.y - R.saponeDa.y), dt = race.time - R.saponeDa.t;
  if (d < 20) { if (dt > .5) R.saponeDa = { x: o.x, y: o.y, t: race.time }; return; }
  if (d < 90 && (!z || race.time > z.t)) R.scia.push({ x: o.x, y: o.y, t: race.time });
  R.saponeDa = { x: o.x, y: o.y, t: race.time };
}

/* --- Pareti dritte, anche girate: [x, y, angolo, mezza lunghezza, mezza larghezza]. Si guarda tutto dal verso della parete; l'angolo dell'auto che entra di
 * più viene spinto fuori dalla faccia più vicina, contro uno spigolo vale lo spigolo. Restituisce il punto d'appoggio, null se non si toccano. */
const ANGOLI = [[1, 1], [1, -1], [-1, 1], [-1, -1], [0, 0]];
function parete(c, o) {
  if (!(o.mezzo[0] > 0)) return null;
  const [W, H] = o.mezzo, ca = Math.cos(o.a), sa = Math.sin(o.a), { u: X, v: Y } = visto([o.x, o.y, o.a], c.x, c.y);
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
const conta = (race, quale) => { const { conti } = race.regole3d; conti[quale] = (conti[quale] || 0) + 1; };
const colpo = (c, vx, vy) => { c.hitVX = clamp((c.hitVX || 0) + vx, -190, 190); c.hitVY = clamp((c.hitVY || 0) + vy, -190, 190); };
// Il rumore di un urto lo sente chi guida, una volta sola finché resta appoggiato.
function sente(c, race, SND, nome, v) {
  const nuovo = race.time - (c.urto3d ?? -9) > .3;
  c.urto3d = race.time;
  if (nuovo && c === race.player && v > 40) SND?.sfx(nome);
}
function urto(c, o, race, SND) {
  const v = Math.abs(c.speed);
  if (o.type === 'palco-3d' || o.type === 'palco-mobile') {
    if (c.jump > 0 && o.r < 40 || !K.resolveCarObstacle(c, o)) return false;
    if (o.suono) sente(c, race, SND, o.suono, v);
    return true;
  }
  if (o.type === 'palco-pallina') {
    if (c.jump > 0 || !(o.h < 46) || race.time - (c.palla3d ?? -9) < 1 || !K.circleRotatedRect(o, c, o.r)) return false;
    const dx = c.x - o.x, dy = c.y - o.y, d = Math.hypot(dx, dy) || 1, s = Math.hypot(o.vx, o.vy) || 1;
    c.palla3d = race.time; // spinge via dalla pallina e un po' nel verso in cui saltava
    colpo(c, dx / d * 45 + o.vx / s * 30, dy / d * 45 + o.vy / s * 30);
    c.hitYaw = clamp((c.hitYaw || 0) + (c.id % 2 ? .5 : -.5), -.9, .9);
    conta(race, 'palla');
    if (c === race.player) SND?.sfx('palla');
    return false; // non è un ostacolo: non ci si resta appoggiati
  }
  if (o.type === 'palco-leggera' || o.type === 'palco-segno') return false; // le leggere le muove `muoveLeggere`; i segni servono solo a chi guida per la CPU
  if (o.type !== 'palco-muro') return undefined;
  if (c.jump > 0 || o.fianchi && (c.seasonBranch || c.seasonCandidate || c.onBridge)) return false;
  const p = parete(c, o);
  if (!p || !K.resolveCarObstacle(c, p)) return false;
  window.TTRRegole3D.tocca(c, p, race);
  if (o.pila) sente(c, race, SND, 'asciugamani', v);
  if (o.balla) { // la lavatrice che viene avanti dà una spallata
    if (Math.abs(o.v) > 20 && (c.x - o.x) * o.v > 0) c.hitVX = clamp((c.hitVX || 0) + o.v * .35, -190, 190);
    if (race.time - (c.urto3d ?? -9) > .3) conta(race, 'lavatrice');
    sente(c, race, SND, 'pannello', v + Math.abs(o.v));
  }
  if (o.suono) sente(c, race, SND, o.suono, v);
  return true;
}

/* --- La strada. Finché l'asse è in piedi la mappa vede la scorciatoia chiusa, con la stessa domanda che fa alle altre piste: nessuno la può imboccare. */
const viste = new WeakMap(), CHIUSA = { extraPilot: { value: { gates: [{ id: B.id, state: 'closed' }] } } };
function vista(race) {
  if (race.regole3d.aperto) return race;
  if (!viste.has(race)) viste.set(race, Object.create(race, CHIUSA));
  return viste.get(race);
}
/* Quello che si sente solo guidando: la lamiera sotto le ruote, un colpo per onda grossa; lo sciacquio dove la curva è bagnata; la macchina che ronza. */
function rumori(c, prima, race, SND) {
  if (c.jump > 0) return;
  const { lavatoio: [x], muri: [[mx, my]] } = misure(), n = scuote(c) > .1 ? Math.floor((c.x - x) / 34) : null;
  if (n !== null && n !== c.onda3d && Math.abs(c.speed) > 14) SND.sfx('lamiera');
  c.onda3d = n;
  const su = bagnato(c.x, c.y, viaggio(race)) > .3 && Math.abs(c.speed) > 60;
  if (su && !c.sapone3d && race.time - (c.sciacquo3d ?? -9) > 1.2) { c.sciacquo3d = race.time; SND.sfx('schiumaPanni'); }
  c.sapone3d = su;
  const vicino = race.regole3d.aperto && Math.hypot(c.x - mx, c.y - my) < 560;
  if (vicino && race.time - (c.ronza3d ?? -9) > 2.4) { c.ronza3d = race.time; SND.sfx('ronza'); }
}
/* Falso quando l'auto non corre più: riparte. */
function ambiente(c, prima, dt, race, recover, SND) {
  const mio = c === race.player && SND, voce = { sfx: nome => mio && nome === 'ramp' && SND.sfx('asse') };
  if (window.TTRRegole3D.testardo(c, race)) c.elimProtection = c.respawnGrace = 0; // chi riparte sempre dallo stesso punto si può eliminare
  manico(c, prima, race, SND);
  const aria = c.jump > 0 || c.respawnGrace > 0 ? null : vento(c.x, c.y, race.time);
  if (aria) { c.x += aria[0] * dt; c.y += aria[1] * dt; }
  const torna = (q, perche, ...altro) => { if (mio && perche === 'season-shortcut-failed') SND.sfx('acqua'); return recover(q, perche, ...altro); };
  if (!DR.environment(c, prima, dt, vista(race), torna, voce)) return false;
  if (mio) rumori(c, prima, race, SND);
  return true;
}

/* --- La CPU. Finché l'asse è in piedi nessuno ci prova. La mappa fa rinunciare chi trova un'altra auto sull'asse; qui ci si mette in fila, e si rinuncia solo
 * se sopra qualcuno è quasi fermo. */
function guida(c, race, s) {
  const prima = c.seasonPlan?.decisions[B.id], ctl = accantoAlRullo(c, DR.drive(c, vista(race), s, race.regole3d.oggetti)), scelte = c.seasonPlan?.decisions;
  if (!race.regole3d.aperto || !scelte || scelte[B.id] !== false || c.seasonBranch || c.seasonCandidate || c.respawnGrace > 0 || !(c.speed > 70)) return ctl;
  const resta = mod(B.entry - (c.routeStableP ?? c.p) + .5, 1) - .5; // quanto manca al bivio
  if (resta < -.012 || resta > .044 || !(prima || (s?.pace ?? 0) > .97) || resta < .013 && B.near(c).distance > 150) return ctl;
  if (race.cars.some(o => o !== c && !o.done && o.seasonBranch && o.speed < 90)) return ctl;
  scelte[B.id] = true;
  if (resta < .013) c.seasonAim = B.id;
  return ctl;
}
/* Chi è finito contro il rotolo e riparte dopo la retromarcia guarda subito la corsia libera più vicina: il pilota di sempre punterebbe al centro della strada. */
function accantoAlRullo(c, ctl) {
  const [X, Y, , , w] = misure().rullo, manca = X - c.x;
  if (manca < -20 || manca > 260 || Math.abs(c.y - Y) > 130 || c.reverseRecovery > 0 || c.seasonBranch || Math.cos(c.a) < 0) return ctl;
  const y = c.y < Y - 8 ? Y - w - 40 : Y + w + c.width * .5 + 8, mira = Math.atan2(y - c.y, Math.max(34, manca - 30));
  return { ...ctl, steer: clamp(K.angleDiff(mira, c.a) * 3.2, -1, 1), gas: true, brake: false, pedal: false };
}
/* Da che parte si gira un'auto della CPU ferma contro qualcosa sulla strada: verso la corsia libera, 1 a destra, -1 a sinistra. Zero se non lo so, o se guida
 * una persona: allora vale il suo volante. */
function svincola(c, o, race) {
  if (!c.pilota3d && !(c.aiRecoveryUntil > race.time)) return 0;
  const { rullo: [X, Y, , , w], strada, muri } = misure(), q = K.nearestTrackWindow(c, D.points, c.routeStableP ?? c.p, .03), verso = Math.cos(c.a - D.tangent(q.p)) > 0 ? 1 : -1;
  if (Math.abs(o.x - X) < 50 && Math.abs(o.y - Y) < w + 30) return (c.y < Y ? -1 : 1) * verso;
  const vicina = strada.find(([x, y, r]) => Math.hypot(o.x - x, o.y - y) < r + 12), [fx, fy, , l] = muri.at(-1);
  return vicina ? vicina[3] * verso : Math.hypot(o.x - fx, o.y - fy) < l + 20 ? verso : 0;
}
/* Quello che la CPU deve scansare: le cose leggere, se costa poco; la ciabatta e il rotolo del rullo, dal lato che conviene (se a
 * destra c'è già qualcuno passa a sinistra della ciabatta, o salta il manico); la pallina, se rimbalza sulla strada proprio quando ci passa lei. */
function ingombri(race, c) {
  if (c.onBridge) return [];
  const L = race.regole3d.sparsi.filter(o => Math.hypot(o.x - c.x, o.y - c.y) < 330).map(({ x, y, vx, vy, r }) => ({ x, y, vx, vy, largo: r + 22, lungo: r + 26, costo: 45 }));
  const { palline: { tocchi, voli }, rullo: [X, Y, , l, w], strada: [, [cx, cy]] } = misure();
  if (Math.hypot(cx - c.x, cy - c.y) < 380) L.push({ x: cx, y: cy, largo: 66, lungo: 100, costo: 260 });
  if (Math.hypot(X - c.x, Y - c.y) < 360) L.push({ x: X, y: Y, largo: w + 23, lungo: l + 34, costo: 260 });
  tocchi.forEach(([x, y], n) => {
    const manca = Math.hypot(x - c.x, y - c.y);
    if (manca > 20 && manca < 520 && Math.abs(rimbalza(race.time) + (n ? voli[1][0] : 0) - manca / Math.max(120, c.speed)) < .3) L.push({ x, y, largo: 48, lungo: 44, costo: 120 });
  });
  return L;
}
/* La strada di chi passa sull'asse, per il pilota della CPU: quella di sempre fino in vista del bivio, l'asse, e poi il rientro. */
let corto = null;
function giroCorto() {
  if (corto) return corto;
  const nodi = [], ramo = t => ({ ...B.at(t), p: B.entry + (B.exit - B.entry) * t });
  for (let p = B.exit + .016; p < B.entry + 1 - .008; p += .0092) nodi.push({ ...D.point(p), p: mod(p, 1) });
  for (let t = .06; t < .97; t += .06) nodi.push(ramo(t));
  return corto = window.TTRPilota3D.anello(nodi, { mezza: D.laneHalf, presa: tiene });
}
let taglio = null;
function vicinoAlTaglio(x, y) {
  taglio ??= Array.from({ length: 65 }, (_, i) => ({ x: B.at(i / 64).x, y: B.at(i / 64).y, t: i / 64 }));
  let q = { d: Infinity, t: 0 };
  for (const o of taglio) { const d = Math.hypot(o.x - x, o.y - y); if (d < q.d) q = { d, t: o.t }; }
  return q;
}
// Lontano dalla strada vale solo l'asse con i suoi due scivoli: ai capi si entra e si esce larghi.
function reggeCorto(x, y) {
  const q = vicinoAlTaglio(x, y);
  if (q.d < (q.t < .27 || q.t > .73 ? 74 : 62)) return true;
  return [B.entry, B.exit].some(p => K.nearestTrackWindow({ x, y }, D.points, p, .05).distance < D.laneHalf - 16) || K.nearestTrack({ x, y }, D.points).distance < D.laneHalf - 16;
}
// Le onde le conosce anche chi guida per la CPU: `q` = { x, y } sulla linea di mezzo. L'acqua saponata no: la traiettoria le passa accanto (`molli`).
const tiene = q => 1 - ONDE * scuote(q);

// Senza grafica 3D (il telefono la può perdere a metà gara) l'asse, gli asciugamani, l'acqua e quello che c'è sulla strada si vedono lo stesso.
function disegna2D(g, race) {
  const M = misure(), t = viaggio(race, ora(race)), k = allarga(t);
  const girata = ([x, y, a], fatto) => { g.save(); g.translate(x, y); g.rotate(a); fatto(); g.restore(); };
  const scatola = (q, colore) => girata(q, () => { g.fillStyle = colore; g.fillRect(-q[3], -q[4], 2 * q[3], 2 * q[4]); });
  const tondo = (x, y, r, colore) => { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fillStyle = colore; g.fill(); };
  if (k > 0) for (const q of [M.pozza, M.schiuma]) girata(q, () => { g.beginPath(); g.ellipse(0, 0, q[3] * k, q[4] * k, 0, 0, Math.PI * 2); g.fillStyle = 'rgba(214,241,252,.8)'; g.fill(); });
  scatola([M.muri[0][0] + cammina(t), ...M.muri[0].slice(1)], '#f6f8f9');
  M.pile.forEach((q, i) => scatola(q, i ? '#ffd24a' : '#f4664a'));
  girata(M.fianchi, () => { g.fillStyle = race.regole3d.aperto ? '#fff3df' : 'rgba(255,243,223,.75)'; g.fillRect(-M.fianchi[3] - 118, -M.fianchi[4], 2 * M.fianchi[3] + 236, 2 * M.fianchi[4]); });
  const [x, da, a] = M.manico;
  Object.assign(g, { fillStyle: '#f4664a' });
  g.fillRect(x - 11, da, 22, a - da);
  scatola(M.rullo, '#ffffff');
  for (const [X, Y, r, , nome] of M.strada) tondo(X, Y, r, nome === 'ciabatta' ? '#f4664a' : '#8fc7e8');
  scatola(M.muri.at(-1), '#c08a55');
  const f = soffio(ora(race)), B = M.sbuffo;
  if (f > .05) girata(B, () => { for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(20 + i * 34, 0, B[4] + i * 34 * B[5], 0, Math.PI * 2); g.fillStyle = 'rgba(255,255,255,' + (.4 * f * (1 - i / 6)).toFixed(3) + ')'; g.fill(); } });
  for (const o of race.regole3d.sparsi || []) tondo(o.x, o.y, o.r, o.tipo === 'sapone' ? '#efe3a0' : o.i % 2 ? '#f4664a' : '#2b63cc');
  const q = pallina(ora(race));
  if (q) tondo(q.x, q.y - q.h * .36, M.palline.r, '#ffc62e');
}

const solido = { solid: true, scenery: false, interactive: true };
// La traiettoria della CPU gira attorno alle cose tonde: qui si dice quanto occupa, della strada, il sottopentola del ferro.
const segni = ([x, y, a, l, w]) => [.35, .8].map(k => ({ type: 'palco-segno', x: x + Math.cos(a) * l * k, y: y + Math.sin(a) * l * k, r: w * .92, lato: 1, ...solido }));
const muro = ([x, y, a, l, w], altro = {}) => ({ type: 'palco-muro', x, y, a, r: Math.hypot(l, w), mezzo: [l, w], solid: false, scenery: false, interactive: true, ...altro });
const circuito = {
  /* Gli stessi tempi stanno nella scena, `site/assets/palco3d/laundry.js` (CADUTA): le gambe cedono a 1,4 e a 1,72 secondi, dopo 2,25 ci si passa. */
  durata: 2.25, suoni: [[0, 'centrifuga'], [1.4, 'gambe'], [1.68, 'tonfo'], [1.72, 'gambe'], [2, 'tonfo'], [2.25, 'acqua']], cordolo: ['molletta', 'mollette'],
  eventi: false, // niente macchie né palline della mappa vecchia: qui ci sono l'acqua della centrifuga e la pallina dell'asciugatrice
  pronta: (race, R) => {
    R.pile = R.oggetti.filter(o => o.pila);
    R.fianchi = R.oggetti.find(o => o.fianchi);
    R.palla = R.oggetti.find(o => o.type === 'palco-pallina');
    R.lavatrice = R.oggetti.find(o => o.balla);
    R.sparsi = R.oggetti.filter(o => o.type === 'palco-leggera');
    Object.assign(R, { muri: misure().muri.map(m => m.slice()), scia: [], saponeDa: null });
    window.TTRPilota3D?.strada({ trackId: race.trackId, regole3d: R }, true); // anche la strada dell'asse si studia prima del via
  },
  ogni: (race, R, SND, segue) => {
    for (const o of R.pile) o.mezzo = R.aperto ? [0, 0] : o.steso;
    R.fianchi.mezzo = R.aperto ? R.fianchi.steso : [0, 0];
    const t = viaggio(race), io = race.player, sente = (x, y, d) => SND && io && Math.hypot(io.x - x, io.y - y) < d, [bx, by] = misure().sbuffo;
    R.lavatrice.x = R.muri[0][0] = misure().muri[0][0] + cammina(t);
    R.lavatrice.v = t === null ? 0 : (cammina(t) - cammina(t - .05)) / .05;
    Object.assign(R.palla, { h: 1e4 }, pallina(race.time));
    // il ferro e i rimbalzi della pallina li sente chi è lì vicino, una volta per volta
    const f = soffio(race.time) > .1, cade = rimbalza(race.time) < 0;
    if (f && !R.sbuffa && sente(bx, by, 700)) SND.sfx('vapore');
    if (cade && !R.cade && sente(R.palla.x, R.palla.y, 700)) SND.sfx('pallina');
    R.sbuffa = f;
    R.cade = cade;
    if (!segue) muoveLeggere(race, R, SND);
    else for (const o of R.sparsi) if (o.voce) { for (const nome of o.voce) SND?.sfx(nome); o.voce = null; }
    insapona(race, R);
  },
  // Il primo ha cominciato il secondo giro e scende verso la lavatrice: la vede tremare, e quando arriva all'asse l'asse è già giù.
  quando: race => race.cars.some(c => c.lapsCompleted >= 2 || c.lapsCompleted === 1 && c.p > .055 && c.p < .9),
  oggetti: (props, M) => [...M.oggetti.map(([x, y, r]) => ({ type: 'palco-3d', x, y, r, tall: r > 30, ...solido })),
    // la ciabatta è `palco-mobile` perché la CPU ci passa da tutti e due i lati: vedi `ingombri`
    ...M.strada.map(([x, y, r, lato, suono]) => ({ type: suono === 'ciabatta' ? 'palco-mobile' : 'palco-3d', x, y, r, lato, suono, ...solido })), ...M.muri.map((m, i) => muro(m, i ? i === M.muri.length - 1 ? { suono: 'ferro' } : {} : { balla: true, v: 0 })),
    muro(M.rullo, { suono: 'rotolo' }), ...segni(M.muri.at(-1)), ...nate(),
    ...M.pile.map(m => muro(m, { pila: true, steso: m.slice(3) })), muro(M.fianchi, { fianchi: true, steso: M.fianchi.slice(3), mezzo: [0, 0] }),
    { type: 'palco-pallina', x: M.palline.tocchi[0][0], y: M.palline.tocchi[0][1], r: M.palline.r, h: 1e4, vx: 0, vy: 0, solid: false, scenery: false, interactive: true }],
  chiuso: ([x, y, r]) => ({ type: 'palco-cancello', x, y, r, tall: true, ...solido }),
  rimbalzo: { forza: 30, suono: 'gambe' },
  // Quando il primo sta per cominciare l'ultimo giro i calzini scendono dallo stendino, dondolando, sul rettilineo di partenza.
  pioggia: { da: 1.92, x: 1500, y: 430, suoni: [[2.5, 'calzino'], [2.9, 'calzino'], [3.3, 'calzino'], [3.8, 'calzino']] },
  oltre: () => false, // dal pavimento non si cade
  ambiente, guida, urto, ingombri, svincola, presa, deriva: vento, disegna2D,
  // online: quello che il server racconta delle cose leggere (solo di quelle spostate), e come il telefono lo rilegge
  sparsi: { legge: rileggeLeggere,
    scrive: ({ regole3d: { sparsi } }) => { const L = sparsi.filter(o => o.via).map(o => [o.i, Math.round(o.x), Math.round(o.y), Math.round(o.a * 100), Math.round(o.giro * 100)]); return L.length ? L : null; } },
  // online il telefono anticipa la propria auto lungo la strada; sull'asse (come su ogni ponte), sul manico del rullo e accanto alle pareti decide il server
  online: { prevedi: true, recupera: true, pericolo: (x, y) => { const M = misure(), [X, da, a] = M.manico; return Math.abs(x - X) < 70 && y > da - 30 && y < M.rullo[1] + M.rullo[4] + 45 ||
    Math.abs(x - M.muri[0][0]) < M.muri[0][3] + 125 && Math.abs(y - M.muri[0][1]) < M.muri[0][4] + 40 || [...M.muri, ...M.pile].some(m => { const { u, v } = visto(m, x, y); return Math.abs(u) < m[3] + 48 && Math.abs(v) < m[4] + 48; }); } },
  traiettoria: { regge: () => true, sponda: 26, agio: 5, orlo: 0, larga: true, presa: tiene,
    get molli() { const [x, y, a, rx, ry] = misure().schiuma; return [{ x, y, a, rx: rx + 6, ry: ry + 12 }]; }, // l'interno della curva è asciutto
    corta: { giro: giroCorto, regge: reggeCorto, su: c => !!c.seasonBranch || !!c.seasonAim, sponda: 24, agio: 4, orlo: 4,
      get molli() { return circuito.traiettoria.molli; }, fila: { da: B.entry + (B.exit - B.entry) * .2, a: B.entry + (B.exit - B.entry) * .8 } } }, // e questa per chi passa sull'asse
  giro: () => ({ lungo: D.length, punto: D.point, verso: D.tangent, mezza: D.laneHalf }),
};
window.TTRLaundry3D = Object.freeze({ circuito, ambiente, guida, urto, parete, presa, scuote, bagnato, striscia, allarga, cammina, soffio, vento, spinta, avanza, rileggeLeggere, manico, BALLO, VAPORE, pallina, rimbalza, rumori, viaggio, vista, reggeCorto, giroCorto, ora });
})();
