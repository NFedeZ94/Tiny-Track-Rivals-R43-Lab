// Quello che succede solo sul biliardo: biglie, colpi di stecca, buche, canale. Il resto è in `motore/stato.js`. Solo lettura.
import { PX, clamp, lerp, smooth } from '../motore/base.js';
import { BUCHE, ENTRA, ESCE, CANALE, DADI } from './pista.js'; import { creaPila, muoviPila } from './pila.js'; import { creaDadi, muoviDadi } from './dadi.js';
const B = globalThis.TTRBoxTrack, CADE = .38, SALTA = .8, DENTRO = B.transit - CADE - SALTA; // gli stessi tempi di `15b-box-biliardo-rules.js`
const MEZZO = BUCHE[1].x, TUFFO = .42;

export const stato = {
 nuova(g, race, caso) { g.fiches = creaPila(caso); g.dadi = creaDadi(caso); g.lancio = null;
  g.mobili = (race.boxBalls || []).filter(o => !o.finta); g.biglie = g.mobili.map(o => ({
   n: o.n, x: 0, z: 0, y: 0, via: false }));
   g.tiro = null; g.colpo = null; },
 quadro(g, race, dt) {
  const s = race.environmentEvents, ora = s?.elapsed ?? 0, R = race.regole3d; g.dt = dt;
  g.mobili.forEach((o, i) => { const b = g.biglie[i], u = o.pocketed ? (ora - (o.fallAt ?? -9)) / .45 : 0; b.via = u >= 1; b.y = o.pocketed ? -3.6 * u * u : 0;
    const k = o.pocketed ? smooth(u * 2.4) : 0; b.x = lerp(o.pocketed ? o.fallFromX ?? o.x : o.x, o.fallX ?? o.x, k) / PX;
    b.z = lerp(o.pocketed ? o.fallFromY ?? o.y : o.y, o.fallY ?? o.y, k) / PX; });
  const a = s?.active, d = s?.cueAfter; g.tiro = a?.ball ? { x: a.ball.x / PX, z: a.ball.y / PX, a: a.angle, eta: ora - a.at, colpita: false }
    : d && ora - d.at < .7 ? {
    x: (d.x + Math.cos(d.angle) * 80) / PX, z: (d.y + Math.sin(d.angle) * 80) / PX, a: d.angle, eta: ora - d.at, colpita: true, botto: g.tiro?.botto } : null;
  g.colpo = R?.mossa == null ? null : race.time - R.mossa; g.lancio = g.colpo == null ? null : g.colpo - DADI.dopo;
  if (!R) g.colpo = 99; g.crollo = R?.pioggia == null ? null : race.time - R.pioggia;
 },
 mobili(g, dt) { muoviPila(g.fiches, g.crollo, dt, g.cars); muoviDadi(g.dadi, g.lancio, dt, g.cars, g.rumore); },
 // Quota: salto sulla punta della stecca, tuffo nella buca d'oro, corsa nel canale, salto fuori dalla buca azzurra, caduta nelle buche sbagliate.
 quota(q, c, v, { vola, u, terra }, g) {
  const t = c.boxTransit || 0, a = q.prima; q.sup = null;
  if (t > 0) {
   q.dentro = q.sotto = true; q.tuffo = null;
   if (t > B.transit - CADE) { const k = clamp((B.transit - t) / CADE, 0, 1); q.pend = -1.15 * k; return -2.3 * k * k; }
   if (t >= SALTA) { const k = smooth((B.transit - CADE - t) / DENTRO), x = lerp(ENTRA.x, ESCE.x, k); q.rx = x; q.rz = CANALE.z; q.ra = Math.PI; q.pend = 0;
     q.via ||= x > ENTRA.x - 1.9 || x < ESCE.x + 1.9 || Math.abs(x - MEZZO) < 1.5; q.speed = 700; return CANALE.fondo + .04; }
   const k = 1 - t / SALTA; if (k > 0 && !(a.k > 0)) q.esce = true; a.k = k; const f = k / .86; q.sotto = k < .2;
     q.pend = lerp(.75, -.2, smooth(f / .7)) * (1 - smooth((f - .74) / .2)); q.via ||= k <= 0;
     return k < .18 ? lerp(-1.7, .15, k / .18) : k < .86 ? .15 * (1 - (k - .18) / .68) + 1.25 * Math.sin(Math.PI * (k - .18) / .68) : 0;
  }
  a.k = 0; if (c.boxExitAssist > 0) q.grazia = 0; // appena uscita dalla buca non lampeggia: non è una ripartenza
  // Il gioco rimette subito in pista chi cade in una buca sbagliata: qui per un attimo si vede cadere.
  if (a.x != null && Math.hypot(q.rx - a.x, q.rz - a.z) > 1.2) { const b = BUCHE.find(b => b.ruolo === 'hazard' && Math.hypot(b.x - a.x,
    b.z - a.z) < b.r + .45);
    if (b) q.tuffo = { b, x: a.x, z: a.z, a: a.a ?? q.ra, t: 0 }; }
  a.a = q.ra;
  if (q.tuffo) { const f = q.tuffo; f.t += g.dt; const k = f.t / TUFFO; if (k >= 1) q.tuffo = null; else { q.rx = lerp(f.x, f.b.x, smooth(k * 1.6));
    q.rz = lerp(f.z, f.b.z,
    smooth(k * 1.6)); q.ra = f.a; q.dentro = q.sotto = true; q.grazia = 0; q.pend = -1.1 * k; return -2.6 * k * k; } }
  return terra + (vola ? .7 * 4 * u * (1 - u) : 0);
 },
};
// Dove guarda la telecamera: di solito l'auto; mentre è nel canale, il punto in cui sta correndo.
export const mira = c => { const p = c.boxTransit > 0 ? window.TTRBoxRules.cameraPose(c) : null; return p ? { x: p.x, y: p.y, a: Math.PI, svelta: true } : c; };
