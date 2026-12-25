#!/usr/bin/env node
/* Cerca la traiettoria più veloce di un circuito e la scrive in src/client/main/tracks/70d-traiettorie.js.
 *   npm run build && node palco3d/strumenti/traiettorie.cjs colazione-turbo 400 [seme] [--da-capo]
 * Con `bagno-sprint:corta` cerca quella di chi prende la scorciatoia, dove il circuito la dà a questo pilota.
 * Parte dalla traiettoria che c'è (con --da-capo: dall'elastico di 70e-pilota-3d.js), ne sposta un pezzetto a caso e tiene solo ciò che fa scendere il
 * tempo sul giro. Al volante c'è il pilota vero della CPU con la fisica del gioco; la provano cinque piloti diversi, così regge anche chi non ci passa
 * preciso.
 * Va rifatta quando cambiano la strada, i cordoli, gli oggetti fermi o il pilota. */
'use strict';
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm'), Module = require('node:module');
const radice = path.resolve(__dirname, '../..'), DOVE = path.join(radice, 'src/client/main/tracks/70d-traiettorie.js'), DT = 1 / 60, VMAX = 308;
const [nome, secondi = '300', seme = '1'] = process.argv.slice(2).filter(a => !a.startsWith('--')), daCapo = process.argv.includes('--da-capo');
const [track, corta] = nome.split(':');

// Il motore delle gare online, con due finestre in più: la gara in corso e il contatto con gli oggetti.
function motore() {
  const file = path.join(radice, 'build/runtime/race/r45-palco-engine.cjs');
  let testo = fs.readFileSync(file, 'utf8');
  for (const [a, b] of [
    ['window.__TTRServer=Object.freeze({',
      'window.__TTRServer=Object.freeze({gara(){return race;},oggetti(){return props;},urto(c,o,prima){return contactWithProp(c,o,prima);},'],
    ['return {palco3d:VERSION,', 'return {pagina:page,palco3d:VERSION,'],
  ]) {
    if (testo.split(a).length !== 2) throw Error('Il motore è cambiato: ' + a);
    testo = testo.replace(a, b);
  }
  const m = new Module(file, module);
  Object.assign(m, { filename: file, paths: Module._nodeModulePaths(path.dirname(file)) });
  m._compile(testo, file);
  return m.exports;
}
const { loadScripts, makeFactory } = motore();
const gara = makeFactory(loadScripts())({ track, capacity: 2, members: [{ slot: 0, car: 0, name: 'prova' }], cpuDifficulty: 'hard' });
gara.loaded();
gara.step(1);
const w = gara.pagina, K = w.TTRCore, vera = w.__TTRServer.gara(), { strada, guida, trova } = w.TTRPilota3D;
if (daCapo) w.TTRTraiettorie3D = {};
const S = strada(vera, corta), N = S.N, R = { ...vera.regole3d, oggetti: [], aperto: !!corta };
// Sulla strada corta si parte dalla traiettoria di quella lunga e si cerca solo dove le due si dividono, con un po' di margine.
let zona = null;
if (corta) {
  const lunga = strada(vera), divise = [];
  for (let i = 0; i < N; i++) {
    const q = trova(lunga, S.x[i], S.y[i]);
    if (q.d > 9) divise.push(i); else if (daCapo) S.linea[i] = Math.max(S.da[i], Math.min(S.a[i], lunga.linea[q.i]));
  }
  zona = [Math.min(...divise) - 60, Math.max(...divise) + 60];
}
const profili = ['scatto', 'tuono', 'turbovan'].map(id => w.TTRBalanceProfiles[id]);

// Colazione: la marmellata rallenta; il coltello lancia oltre chi lo attraversa dal lato della lama. Il contatto è quello del gioco.
const LAMA = track === 'colazione-turbo' && w.__TTRServer.oggetti().find(o => o.type === 'knife');
const vasetto = () => {
  const q = K.trackPoint(.758), a = K.tangent(.758);
  return { x: q.x - Math.sin(a) * 32, y: q.y + Math.cos(a) * 32, rx: 59, ry: 96, angle: a };
};
const MACCHIA = LAMA && vasetto();
// Bagno: sul bastoncino un saltello, dal bordo dell'asciugamano un salto. In volo si sterza ma non si scivola. Le linee sono quelle della mappa.
const BAGNO = track === 'bagno-sprint' && w.TTRBathTrack;
function salta(c, prima) {
  if (c.speed > 68 && BAGNO.crossesSwab(prima, c)) return [BAGNO.swab.air, .56];
  const { x, y, a, rx, ry } = BAGNO.towel, co = Math.cos(a), si = Math.sin(a), lungo = q => (q.x - x) * co + (q.y - y) * si;
  const su = c.speed > 95 && lungo(prima) < rx * .56 && lungo(c) >= rx * .56 && Math.abs((c.y - y) * co - (c.x - x) * si) <= ry;
  return su ? [.55, 1.1] : null;
}

/* Un giro lanciato di un'auto sola. Tempo in secondi, più una multa per i pixel fuori dal corridoio; 99 se non lo finisce. */
function giro(profilo, id) {
  const da = N - 24, poi = (da + 2) % N, x = i => S.x[i] - S.s[i] * S.linea[i], y = i => S.y[i] + S.c[i] * S.linea[i];
  const c = { id, profile: profilo, x: x(da), y: y(da), a: Math.atan2(y(poi) - y(da), x(poi) - x(da)), speed: profilo.max, skidVX: 0, skidVY: 0,
    hitVX: 0, hitVY: 0, lapsCompleted: 1, flags: [], deskTry: !!corta, p: da / N, routeStableP: da / N, width: 36, length: 45, item: 'x', jump: 0 };
  const race = { trackId: track, time: 0, aiFactor: 1.13, cars: [c], oils: [], pickups: [], environmentEvents: null, regole3d: R };
  const presa = profilo.gripFactor || 1;
  let multa = 0, i = da, fatti = 0, via = null, appiccica = 0, volo = 0, pausa = 0;
  for (let passo = 0; passo < 60 * 50; passo++) {
    c.jump = 0;
    const u = guida(c, race, {});
    if (!u) return 99;
    volo = Math.max(0, volo - DT); pausa = Math.max(0, pausa - DT);
    appiccica = LAMA && volo <= 0 && K.jamHit(c, MACCHIA) ? .85 : Math.max(0, appiccica - DT);
    c.speed = K.stepDriveSpeed(c.speed, u, DT, { ...profilo, acc: profilo.acc * (appiccica > 0 ? .4 : 1) }, false);
    if (appiccica > 0) c.speed = Math.min(c.speed, Math.max(Math.max(54, profilo.max * .46), c.speed - 385 * DT));
    const prima = c.a, ox = c.x, oy = c.y, tiene = presa * (S.presa ? S.presa[i] : 1);
    c.a += u.steer * profilo.turn * (.24 + Math.min(1, Math.abs(c.speed) / 160) * .76) * tiene * DT;
    if (volo > 0) {
      const k = Math.exp(-5.6 * presa * (profilo.stabilityFactor || 1) * DT);
      c.skidVX *= k; c.skidVY *= k;
    } else {
      const k = K.r45Skid(c.skidVX, c.skidVY, prima, c.a, c.speed, tiene, profilo.stabilityFactor, DT);
      c.skidVX = k.x; c.skidVY = k.y;
    }
    c.x += (Math.cos(c.a) * c.speed + c.skidVX) * DT;
    c.y += (Math.sin(c.a) * c.speed + c.skidVY) * DT;
    race.time += DT;
    if (LAMA) {
      Object.assign(c, { jumpCd: pausa, knifeCd: 0 });
      if (volo <= 0 && Math.hypot(c.x - LAMA.x, c.y - LAMA.y) < 170) {
        w.__TTRServer.urto(c, LAMA, { x: ox, y: oy });
        if (c.jump > 0) { volo = 1.13; pausa = 1.54; }
      }
      c.jump = 0; c.knifeRoute = null;
    }
    if (BAGNO && volo <= 0 && pausa <= 0) [volo, pausa] = salta(c, { x: ox, y: oy }) || [0, 0];
    const q = trova(S, c.x, c.y, i, 8), d = q.i - i - Math.round((q.i - i) / N) * N;
    if (d < -4 || q.d > 140) return 99;
    fatti += d; i = q.i; c.p = c.routeStableP = K.mod(q.f / N, 1);
    const fuori = Math.max(q.l - S.a[i], S.da[i] - q.l), tutto = fatti + (q.f - i);
    if (via === null) { if (tutto >= 24) via = race.time - (tutto - 24) * S.ds / VMAX; continue; }
    if (fuori > 1) multa += (fuori - 1) * .0016;
    if (tutto >= 24 + N) return race.time - (tutto - 24 - N) * S.ds / VMAX - via + multa;
  }
  return 99;
}
const PROVE = [[0, 0], [1, 6], [2, 5], [0, 2], [1, 1]], buoni = [], nuovi = []; // quale auto, quale pilota (GUSTI in 70e-pilota-3d.js)
function vale() {
  let t = 0;
  S.livelli = null; // il pilota tiene da parte la traiettoria di ogni livello: con una linea nuova si rifà
  for (const [k, [auto, pilota]] of PROVE.entries()) {
    const g = giro(profili[auto], pilota);
    if (g >= 99 || (t += g) > (buoni[k] ?? Infinity) + .02) return 99;
    nuovi[k] = t;
  }
  return t / PROVE.length;
}
let s = +seme || 1;
const caso = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(caso() + 1e-9)) * Math.cos(6.283 * caso());
const limita = (v, i) => Math.max(S.da[i], Math.min(S.a[i], v)), da = Date.now();
let bene = vale(), prove = 0;
console.log(nome, 'parte da', bene.toFixed(3));
buoni.push(...nuovi);
while (Date.now() - da < +secondi * 1000) {
  const vecchia = S.linea.slice(), centro = zona ? Math.round(zona[0] + caso() * (zona[1] - zona[0])) : Math.floor(caso() * N), largo = 1.5 + caso() * caso() * 15, alto = gauss() * (2 + 24 * caso() * caso());
  for (let z = Math.ceil(largo * 2.6), j = -z; j <= z; j++) {
    const i = K.mod(centro + j, N);
    S.linea[i] = limita(S.linea[i] + alto * Math.exp(-j * j / (2 * largo * largo)), i);
  }
  const v = vale();
  prove++;
  if (v < bene - 1e-5) { bene = v; buoni.splice(0, 9, ...nuovi); } else S.linea = vecchia;
}
console.log(nome, 'arriva a', bene.toFixed(3), 'con', prove, 'prove');

const tutte = { window: {} };
vm.runInNewContext(fs.readFileSync(DOVE, 'utf8'), tutte);
const L = { ...tutte.window.TTRTraiettorie3D, [nome]: Array.from(S.linea, Math.round) }, righe = l => l.reduce((o, v, i) => {
  const pezzo = v + (i < l.length - 1 ? ',' : '');
  if (!o.length || (o.at(-1) + pezzo).length > 157) o.push('  ' + pezzo); else o[o.length - 1] += pezzo;
  return o;
}, []);
const testa = fs.readFileSync(DOVE, 'utf8').split('window.TTRTraiettorie3D')[0];
fs.writeFileSync(DOVE, testa + 'window.TTRTraiettorie3D = {\n' + Object.keys(L).map(k => ` '${k}': [\n${righe(L[k]).join('\n')}\n ],\n`).join('') + '};\n');
