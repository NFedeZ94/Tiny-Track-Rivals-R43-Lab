/* Tiny Track Rivals — attrezzi di gara per i circuiti in 3D: quello che serve a più di uno, scritto una volta sola. Script classico, senza schermo: gira anche in Node.
 * Li usano Terrazza Veloce e Laboratorio Finale; i circuiti di prima hanno i loro, uguali, nei file con cui le gare già corse si rigiocano.
 *  - le pareti dritte, anche girate, e i piccoli gesti di ogni circuito: contare un urto, dare un colpo, farlo sentire a chi guida;
 *  - le cose leggere, che chi le urta manda via: rotolano o scivolano, rimbalzano, e online le muove il server;
 *  - la rampa: si sale solo dal piede, in cima si vola;
 *  - la scorciatoia chiusa e poi aperta, e come ci si comporta la CPU: la strada corta, la fila. Un circuito ne può avere due. */
(() => {
'use strict';
const K = window.TTRCore, { clamp, mod } = K;
const dolce = t => { const u = clamp(t, 0, 1); return u * u * (3 - 2 * u); };
// Un punto visto da una cosa girata [x, y, angolo]: `u` lungo il suo verso, `v` di traverso.
const visto = ([X, Y, a], x, y) => { const c = Math.cos(a), s = Math.sin(a), dx = x - X, dy = y - Y; return { u: dx * c + dy * s, v: dy * c - dx * s }; };
// Quanto si è dentro un'ellisse [x, y, angolo, raggi], da 0 sul bordo a 1; `sfuma` = quanta parte del raggio serve per esserci del tutto.
const dentro = (q, x, y, sfuma = .3) => {
  if (Math.abs(x - q[0]) > q[3] + 40 || Math.abs(y - q[1]) > q[3] + 40) return 0;
  const { u, v } = visto(q, x, y);
  return dolce((1 - Math.hypot(u / q[3], v / q[4])) / sfuma);
};
const conta = (race, quale) => { const { conti } = race.regole3d; conti[quale] = (conti[quale] || 0) + 1; };
const colpo = (c, vx, vy) => { c.hitVX = clamp((c.hitVX || 0) + vx, -190, 190); c.hitVY = clamp((c.hitVY || 0) + vy, -190, 190); };
// Il rumore di un urto lo sente chi guida, una volta sola finché resta appoggiato.
function sente(c, race, SND, nome, v) {
  const nuovo = race.time - (c.urto3d ?? -9) > .3;
  c.urto3d = race.time;
  if (nuovo && c === race.player && v > 40) SND?.sfx(nome);
}
const vicino = (race, o, d = 700) => !!race.player && Math.hypot(race.player.x - o.x, race.player.y - o.y) < d;

/* --- Pareti dritte, anche girate: [x, y, angolo, mezza lunghezza, mezza larghezza]. Si guarda tutto dal verso della parete; l'angolo dell'auto che entra di
 * più viene spinto fuori dalla faccia più vicina, contro uno spigolo vale lo spigolo. Restituisce il punto d'appoggio, null se non si toccano. */
const solido = { solid: true, scenery: false, interactive: true };
const muro = ([x, y, a, l, w], altro = {}) => ({ type: 'palco-muro', x, y, a, r: Math.hypot(l, w), mezzo: [l, w], solid: false, scenery: false, interactive: true, ...altro });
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

/* --- Le cose leggere. Chi le urta le manda via e quasi non rallenta: non fermano mai nessuno. Rimbalzano sui bordi della strada, contro quello che è fermo
 * e fra loro. `via` = qualcuno le ha già spostate; `a` è come sono girate (per una cosa che rotola, il suo asse), `giro` quanto ha rotolato.
 * `tipi`: per ognuno quanto rallenta da sola (un numero, o una funzione di dove sta), quanto parte veloce, quanto costa a chi la urta, se rotola, che rumore fa. `ferme(o)` = i tondi [x, y, raggio] e
 * le pareti [x, y, angolo, mezza lunghezza, mezza larghezza] contro cui rimbalza. */
function rimbalzaSu(o, nx, ny, entra, molle = 1.5) { // `n` guarda via dall'ostacolo
  o.x += nx * entra; o.y += ny * entra;
  const v = o.vx * nx + o.vy * ny;
  if (v < 0) { o.vx -= molle * v * nx; o.vy -= molle * v * ny; }
}
// Una cosa tonda contro una parete dritta, anche girata.
function contro(o, [X, Y, a, l, w]) {
  const { u, v } = visto([X, Y, a], o.x, o.y), pu = clamp(u, -l, l), pv = clamp(v, -w, w), c = Math.cos(a), s = Math.sin(a);
  let du = u - pu, dv = v - pv, d = Math.hypot(du, dv);
  if (d >= o.r) return;
  if (d < 1e-6) { const fu = l - Math.abs(u), fv = w - Math.abs(v); if (fu < fv) { du = Math.sign(u) || 1; dv = 0; d = -fu; } else { du = 0; dv = Math.sign(v) || 1; d = -fv; } } else { du /= d; dv /= d; }
  rimbalzaSu(o, du * c - dv * s, du * s + dv * c, o.r - d);
}
/* Online le muove il server, e il telefono le disegna dove le mette lui. Ma quello che tocca la propria auto deve partire subito, senza aspettare la rete: per
 * mezzo secondo si vede il colpo calcolato qui, con le stesse regole, e poi si scivola su quello che ha detto il server. */
const RETE = { da: .32, in: .3, riposa: .5 };
function leggere({ D, tipi, sparsi, ferme }) {
  const nate = () => sparsi().map(([x, y, a, r, tipo], i) => ({ type: 'palco-leggera', tipo, i, x, y, a, r, casa: [x, y, a], giro: 0, via: false, vx: 0, vy: 0, vira: 0,
    p: K.nearestTrack({ x, y }, D.points).p, solid: false, scenery: false, interactive: true }));
  // L'urto con un'auto: vero se l'ha appena colpita.
  function spinta(o, c, race) {
    if (c.done || c.eliminated || c.jump > 0 || c.onBridge || c.tableFalling > 0 || c.respawnGrace > 0 || Math.abs(c.x - o.x) > 70 || Math.abs(c.y - o.y) > 70) return false;
    const { u, v } = visto([c.x, c.y, c.a], o.x, o.y), L = c.length / 2, W = c.width / 2, co = Math.cos(c.a), si = Math.sin(c.a);
    let du = u - clamp(u, -L, L), dv = v - clamp(v, -W, W), d = Math.hypot(du, dv);
    if (d >= o.r) return false;
    if (d < 1e-6) { const fu = L - Math.abs(u), fv = W - Math.abs(v); if (fu < fv) { du = Math.sign(u) || 1; dv = 0; d = -fu; } else { du = 0; dv = Math.sign(v) || 1; d = -fv; } } else { du /= d; dv /= d; }
    const nx = du * co - dv * si, ny = du * si + dv * co, vx = co * c.speed + (c.hitVX || 0) + (c.skidVX || 0), vy = si * c.speed + (c.hitVY || 0) + (c.skidVY || 0), M = tipi[o.tipo];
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
    const v = Math.hypot(o.vx, o.vy), { frena, rotola, molle } = tipi[o.tipo], F = ferme(o, R);
    if (!(v > 4)) { o.vx = o.vy = 0; return; }
    if (rotola) { // l'asse sta di traverso alla corsa
      o.giro += v * dt / o.r;
      o.a = Math.atan2(o.vy, o.vx) - Math.PI / 2;
    } else o.a += o.vira * dt * Math.min(1, v / 120);
    o.x += o.vx * dt; o.y += o.vy * dt;
    const k = Math.exp(-dt * (typeof frena === 'function' ? frena(o) : frena));
    o.vx *= k; o.vy *= k;
    for (const [x, y, r] of F.tondi) { const dx = o.x - x, dy = o.y - y, d = Math.hypot(dx, dy); if (d < r + o.r && d > 0) rimbalzaSu(o, dx / d, dy / d, r + o.r - d, molle); }
    for (const q of F.pareti) contro(o, q);
    const n = K.nearestTrackWindow(o, D.points, o.p, .03), m = D.point(n.p), oltre = n.distance - (D.laneHalf - o.r - 3);
    o.p = n.p;
    if (oltre > 0) rimbalzaSu(o, (m.x - o.x) / n.distance, (m.y - o.y) / n.distance, oltre, molle);
  }
  const passoDi = (race, R) => { const dt = clamp(race.time - (R.oraLeggere ?? race.time), 0, .05); R.oraLeggere = race.time; return dt; };
  function muove(race, R, SND) {
    const dt = passoDi(race, R);
    for (const o of R.sparsi) {
      for (const c of race.cars) if (spinta(o, c, race)) {
        conta(race, o.tipo);
        if (vicino(race, o)) SND?.sfx(tipi[o.tipo].voce);
      }
      if (!o.vx && !o.vy) continue;
      avanza(o, dt, R);
      for (const q of R.sparsi) { // e fra loro
        const dx = o.x - q.x, dy = o.y - q.y, d = Math.hypot(dx, dy);
        if (q === o || d >= q.r + o.r || !(d > 0)) continue;
        const v = Math.hypot(o.vx, o.vy) * .5;
        q.vx -= dx / d * v; q.vy -= dy / d * v; q.via = true;
        rimbalzaSu(o, dx / d, dy / d, q.r + o.r - d, tipi[o.tipo].molle);
      }
    }
  }
  function stato(stati, ms) {
    let i = 0;
    while (i < stati.length - 1 && stati[i + 1].ms <= ms) i++;
    const A = stati[i], Z = stati[i + 1] || A, k = Z === A ? 0 : clamp((ms - A.ms) / (Z.ms - A.ms || 1), 0, 1), secondi = (Z.ms - A.ms) / 1000;
    return A.rows.filter(q => q[0] < SEGRETE).map(q => {
      const z = Z.rows.find(o => o[0] === q[0]) || q, gira = (z[3] - q[3]) / 100;
      return { n: q[0], x: q[1] + (z[1] - q[1]) * k, y: q[2] + (z[2] - q[2]) * k, a: q[3] / 100 + Math.atan2(Math.sin(gira), Math.cos(gira)) * k, giro: (q[4] + (z[4] - q[4]) * k) / 100,
        v: secondi > 0 ? Math.hypot(z[1] - q[1], z[2] - q[2]) / secondi : 0 };
    });
  }
  function rilegge(race, stati, ms) {
    const R = race.regole3d, io = race.player, dt = passoDi(race, R), detto = stati?.length ? stato(stati, ms) : [], P = io && (io.netRender || io);
    const auto = io && Object.assign(Object.create(io), { x: P.x, y: P.y, a: P.a, speed: P.speed ?? io.speed, hitVX: 0, hitVY: 0 });
    for (const o of R.sparsi) {
      const s = detto.find(q => q.n === o.i) || { x: o.casa[0], y: o.casa[1], a: o.casa[2], giro: 0, v: 0, ferma: true }, { voce } = tipi[o.tipo];
      if (!o.colpo) {
        Object.assign(o, { x: s.x, y: s.y, a: s.a, giro: s.giro, via: !s.ferma });
        if (s.v > 90 && !(o.correva > 45)) { if (race.time - (o.smesso ?? -9) > .8 && vicino(race, o)) (o.voce ??= []).push(voce); }
        const q = { ...o, vx: 0, vy: 0, urto: -9, colpo: null };
        if (auto && race.countdown <= 0 && race.time - (o.smesso ?? -9) > RETE.riposa && spinta(q, auto, race)) { o.colpo = q; q.da = race.time; (o.voce ??= []).push(voce); }
      }
      o.correva = s.v;
      if (!o.colpo) continue;
      const q = o.colpo, f = dolce((race.time - q.da - RETE.da) / RETE.in);
      avanza(q, dt, R);
      Object.assign(o, { via: true, x: q.x + (s.x - q.x) * f, y: q.y + (s.y - q.y) * f, a: f < .5 ? q.a : s.a, giro: f < .5 ? q.giro : s.giro });
      if (f >= 1) { o.colpo = null; o.smesso = race.time; }
    }
  }
  // I rumori messi da parte da `rilegge`, uno per volta.
  const parla = (R, SND) => { for (const o of R.sparsi) if (o.voce) { for (const nome of o.voce) SND?.sfx(nome); o.voce = null; } };
  // Quello che il server racconta: solo le cose spostate.
  const scrive = R => R.sparsi.filter(o => o.via).map(o => [o.i, Math.round(o.x), Math.round(o.y), Math.round(o.a * 100), Math.round(o.giro * 100)]);
  return { nate, spinta, avanza, muove, rilegge, parla, scrive };
}
/* Da questo numero in su le righe che il server manda insieme alle cose leggere non sono cose leggere: le legge il circuito (la tartaruga). Così il messaggio resta
 * quello di sempre. `ultima` = l'ultima riga arrivata con quel numero. */
const SEGRETE = 90;
const ultima = (stati, n) => { for (let i = (stati?.length || 0) - 1; i >= 0; i--) { const q = stati[i].rows.find(o => o[0] === n); if (q) return q; } return null; };

/* --- La rampa [x, y, angolo, mezza lunghezza, mezza larghezza]: ci si sale solo dal piede, andando verso il labbro; in cima si vola. `volo`: quanto dura il
 * salto, sotto che velocità si scende dal labbro e basta, a che velocità minima si vola (in aria non si frena). `suono`: quello di chi salta, se non lo fa il circuito. */
function rampa({ misura, volo, suono }) {
  const da = q => { const M = misura(), { u, v } = visto(M, q.x, q.y); return { u, v, a: M[2], l: M[3], w: M[4] }; };
  const sale = (c, prima) => { const q = da(c); return Math.abs(q.v) <= q.w + 10 && Math.abs(q.u) <= q.l + 4 && Math.cos(c.a - q.a) >= .6 && c.speed > 20 && da(prima).u <= 14 - q.l && q.u < 40 - q.l; };
  function passo(c, prima, race, SND) {
    if (c.jump > 0 || c.seasonBranch) {
      if (c.jump > 0 && c.rampa3d) c.speed = Math.max(c.speed, volo.spinta);
      c.rampaSu = false;
      return;
    }
    c.rampa3d = false;
    if (!c.rampaSu) { c.rampaSu = sale(c, prima); return; }
    const q = da(c);
    if (Math.abs(q.v) > q.w + 26 || q.u < -q.l - 10 || q.u > q.l + 30) { c.rampaSu = false; return; }
    if (q.u < q.l - 5 || q.u <= da(prima).u) return;
    c.rampaSu = false;
    if (c.speed < volo.minima) { c.jump = c.jumpTotal = .24; c.jumpCd = .5; return; }
    Object.assign(c, { jump: volo.dura, jumpTotal: volo.dura, jumpCd: volo.dura + .3, rampa3d: true, speed: Math.max(c.speed, volo.spinta), rampe: (c.rampe || 0) + 1 });
    if (suono && c === race.player) SND?.sfx(suono);
  }
  return { da, sale, passo };
}

/* --- La scorciatoia. Finché è chiusa la mappa la vede chiusa, con la stessa domanda che fa alle altre piste: nessuno la può imboccare. `aperta(race)` lo dice il
 * circuito, se non è quella che si apre con l'evento di sempre. Chi ne ha due (il laboratorio) chiama la mappa una volta sola, con `scelta` prima e `fila` dopo. */
function scorciatoia({ D, DR, B, presa, larga = 62, capi = 74, regge = () => true, prepara = 270, aperta = race => race.regole3d.aperto }) {
  const viste = new WeakMap(), CHIUSA = { extraPilot: { value: { gates: [{ id: B.id, state: 'closed' }] } } };
  function vista(race) {
    if (aperta(race)) return race;
    if (!viste.has(race)) viste.set(race, Object.create(race, CHIUSA));
    return viste.get(race);
  }
  const manca = c => mod(B.entry - (c.routeStableP ?? c.p) + .5, 1) - .5; // quanto manca al bivio, in giri
  // C'è dell'olio di un altro nella scorciatoia, dove è stretta e non lo si può schivare?
  const sporca = (c, race) => (race.oils || []).some(o => {
    if (o.owner === c.id || !((o.t ?? 1) > .6)) return false;
    const q = vicinoAlTaglio(o.x, o.y);
    return q.d < B.halfWidth + 12 && q.t > .1 && q.t < .93;
  });
  /* La mappa fa rinunciare la CPU che trova un'altra auto nella scorciatoia; qui ci si mette in fila, e si rinuncia solo se dentro qualcuno è quasi fermo o se
   * c'è una macchia d'olio che aspetta. */
  const scelta = c => c.seasonPlan?.decisions[B.id];
  function fila(c, race, s, prima) { // `prima` = che cosa aveva scelto prima che la mappa ci ripensasse
    const scelte = c.seasonPlan?.decisions, si = aperta(race);
    if (si && scelte && !c.seasonBranch && !c.seasonCandidate && Math.abs(manca(c)) < .05 && sporca(c, race)) {
      scelte[B.id] = false;
      if (c.seasonAim === B.id) c.seasonAim = null;
      return;
    }
    if (!si || !scelte || scelte[B.id] !== false || c.seasonBranch || c.seasonCandidate || c.respawnGrace > 0 || !(c.speed > 70)) return;
    const resta = manca(c);
    if (resta < -.012 || resta > .044 || !(prima || (s?.pace ?? 0) > .97) || resta < .013 && B.near(c).distance > 150) return;
    if (race.cars.some(o => o !== c && !o.done && o.seasonBranch && o.speed < 90)) return;
    scelte[B.id] = true;
    if (resta < .013) c.seasonAim = B.id;
  }
  function guida(c, race, s) {
    const prima = scelta(c), ctl = DR.drive(c, vista(race), s, race.regole3d.oggetti);
    fila(c, race, s, prima);
    return ctl;
  }
  let taglio = null, corto = null;
  function vicinoAlTaglio(x, y) {
    taglio ??= Array.from({ length: 65 }, (_, i) => ({ x: B.at(i / 64).x, y: B.at(i / 64).y, t: i / 64 }));
    let q = { d: Infinity, t: 0 };
    for (const o of taglio) { const d = Math.hypot(o.x - x, o.y - y); if (d < q.d) q = { d, t: o.t }; }
    return q;
  }
  // La strada di chi la prende, per il pilota della CPU: quella di sempre fino in vista del bivio, la scorciatoia, e poi il rientro.
  function giro() {
    if (corto) return corto;
    const nodi = [], ramo = t => ({ ...B.at(t), p: B.entry + (B.exit - B.entry) * t });
    for (let p = B.exit + .016; p < B.entry + 1 - .008; p += .0092) nodi.push({ ...D.point(p), p: mod(p, 1) });
    for (let t = .06; t < .97; t += .06) nodi.push(ramo(t));
    return corto = window.TTRPilota3D.anello(nodi, { mezza: D.laneHalf, presa });
  }
  // Lontano dalla strada si passa solo di lì; ai capi si entra e si esce larghi.
  function reggeCorto(x, y) {
    const q = vicinoAlTaglio(x, y);
    if (q.d < (q.t < .27 || q.t > .73 ? capi : larga) && regge(x, y)) return true;
    return [B.entry, B.exit].some(p => K.nearestTrackWindow({ x, y }, D.points, p, .05).distance < D.laneHalf - 16) || K.nearestTrack({ x, y }, D.points).distance < D.laneHalf - 16;
  }
  // La sta percorrendo, o ha deciso di prenderla ed è vicino all'ingresso (`prepara`, in pixel): da lì in poi l'auto segue la strada corta, e all'imbocco ci
  // arriva già larga. Se cambiasse strada solo al bivio dovrebbe frenare forte, e chi segue le finirebbe addosso.
  const su = c => c.seasonBranch?.s.id === B.id || c.seasonAim === B.id || c.seasonPlan?.decisions?.[B.id] === true && manca(c) > 0 && manca(c) * D.length < prepara;
  return { B, aperta, vista, manca, scelta, fila, guida, vicinoAlTaglio, giro, regge: reggeCorto, su };
}
// Online l'auto propria si vede più avanti nel tempo degli avversari: `mia` è la sua ora.
const ora = race => race.mia ?? race.time;
// Secondi da quando è cominciato l'evento che apre la scorciatoia; null finché non è cominciato.
const viaggio = (race, adesso = race.time) => race.regole3d.mossa === null ? null : Math.max(0, adesso - race.regole3d.mossa);

window.TTRAttrezziGara3D = Object.freeze({ dolce, visto, dentro, conta, colpo, sente, vicino, solido, muro, parete, contro, rimbalzaSu, leggere, SEGRETE, ultima, rampa, scorciatoia, ora, viaggio });
})();
