// La porta fra il gioco e il palco 3D: `window.TTRPalco3D`. Il gioco lo chiama tre volte: prepara (nel caricamento), passo (60 volte al secondo),
// disegna (a ogni immagine).
// Se qualcosa va storto il gioco torna da solo al disegno di sempre: la gara è la stessa, cambia solo chi la disegna.
import { creaPalco } from './motore/palco.js'; import { creaStato } from './colazione-turbo/stato.js'; import { T, terreno }
  from './colazione-turbo/pista.js'; import { scena } from './colazione-turbo/scena.js';
const CIRCUITI = { 'colazione-turbo': { T, terreno, scena, telecamera: { gradi: 48, distanza: 19.5, campo: 31 } } };
let palco = null, stato = null, tela = null, gara = null, qui = null, perso = false, ultimo = 0;
const M = { avvii: 0, caricamentoMs: 0, errore: null, perdite: 0 }, vuote = () => ({
  quadri: 0, secondi: 0, lenti: 0, lentissimi: 0, scala: new Array(12).fill(0), cambi: [], chiamate: 0, triangoli: 0, disegnoMs: 0 });
  let S = vuote(), medie = [], partenza = null, ferma = false;
const versione = () => { const s = document.querySelector('script[src*="palco3d.js"]')?.src || ''; return s.split('?v=')[1] || ''; };
const attesa = (p, ms, dove) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(Error('tempo scaduto: ' + dove)), ms))]);

function supportato() { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false;
  const ok = g.getParameter(g.MAX_TEXTURE_SIZE) >= 4096; g.getExtension('WEBGL_lose_context')?.loseContext(); return ok; } catch (_) { return false; }
  }
function monta(id) {
 smonta(); const c = document.createElement('canvas'); c.id = 'palco3d'; c.setAttribute('aria-hidden', 'true'); Object.assign(c.style, {
   position: 'fixed', inset: '0', width: '100%', height: '100%', display: 'none', touchAction: 'none', pointerEvents: 'none' });
   const sotto = document.getElementById('game'); sotto.parentNode.insertBefore(c, sotto); tela = c;
 c.addEventListener('webglcontextlost', e => { e.preventDefault(); perso = true; M.perdite++; M.errore = 'contesto WebGL perso'; });
 palco = creaPalco(CIRCUITI[id], c, { versione: versione(), calmo: matchMedia('(prefers-reduced-motion:reduce)').matches, qualita: 2 });
   stato = creaStato(); qui = id; perso = false;
}
function smonta() { try { palco?.chiudi(); } catch (_) { } tela?.remove(); palco = stato = tela = qui = gara = null; }
// Tutto pronto prima del via: modelli scaricati, forme costruite, programmi grafici già compilati. Restituisce false se il telefono non ce la fa.
async function prepara(id, auto) {
 const t0 = performance.now(); M.errore = null; if (!CIRCUITI[id]) return false;
 try {
  if (!palco || qui !== id || perso) { if (!supportato()) throw Error('WebGL2 assente'); monta(id); }
  await attesa(palco.schiera(auto), 20000, 'auto'); palco.misura(); await riscalda(auto.length); M.avvii++;
    M.caricamentoMs = Math.round(performance.now() - t0); return true;
 } catch (e) { M.errore = String(e?.message || e).slice(0, 160); console.warn('Palco 3D non disponibile:', M.errore); smonta(); return false; }
}
// Due immagini vere, una dall'alto e una in gara, con tutti gli effetti accesi: il primo giro di compilazione si paga qui e non al via.
async function riscalda(n) {
 const { app, tele } = palco, finto = { cars: Array.from({ length: n }, (_, id) => ({
   id, c: {}, rx: 9 + id, rz: 26, ra: 0, rh: 0, sh: 0, speed: 0, sterzo: 0, deriva: 0, vxu: 0, vzu: 0, aTerra: true, turbo: id ? 0 : 1, preda: null,
   lungo: 1 })), io: 0, latte: { x: 16, z: 25.4, a: 0, rx: 2.2, rz: 1.2, i: 4, eta: 2.6, livello: .8, avviso: 2 }, zucchero: {
   x: 38, z: 23, a: 0, rx: 1.6, rz: .8, i: 5, eta: 1.6, livello: .5, avviso: 1.2 }, fetta: .4, ponte: false, mobili: [], molla: 0, avanzata: 0,
   pano: 1, olio: [{ x: 12, z: 26, r: .7, fase: 0, eta: 1, resta: 5 }], scatole: [{ x: 14, z: 26, fase: 0, pronta: true }], cordoli: [], t: 0 };
 finto.cars[0].preda = finto.cars[n - 1]; tele.posa({ x: 9 * 45, y: 26 * 45, a: 0 }); app.schizzi(10, .5, 26, 4, '#ffffff');
   app.nuvola(10, .2, 26, 0, 0); tela.style.display = 'block'; tela.style.visibility = 'hidden';
 for (const pano of [1, 0]) { finto.pano = pano; palco.disegna(finto, .016, 1); await new Promise(f => setTimeout(f, 0)); }
   const gl = palco.R.getContext(); gl.finish?.(); tela.style.visibility = ''; tela.style.display = 'none'; app.E.azzera();
}
function entra(race) { gara = race; S = vuote(); medie = []; ultimo = 0; ferma = false; partenza = null; stato.nuova(race);
  palco.nuovaGara(race.player); tela.style.display = 'block'; }
const pronto = race => !!palco && !perso && !!race && race.trackId === qui;
function passo(race) { if (gara === race && palco) palco.tele.passo(race.player); }
// Se il telefono fatica si alleggerisce l'immagine; se non serve a niente (risparmio energetico: 30 fissi) si torna alla qualità piena.
function adatta(race) { const m = medie.sort((a, b) => a - b)[60]; medie = []; if (ferma || m <= .0215) return;
  const q = palco.qualita, segna = n => { palco.qualita = n; S.cambi.push({ t: +race.time.toFixed(1), da: q, a: n, ms: +(m * 1000).toFixed(1) }); };
  if (q > 0) { partenza ??= { q, m }; segna(q - 1); } else if (partenza && m > partenza.m * .88) { segna(partenza.q); ferma = true; } }
function disegna(race, visto, frazione) {
 if (!pronto(race)) return false; if (gara !== race) entra(race); const t = performance.now(), vero = ultimo ? (t - ultimo) / 1000 : 0,
   dt = Math.min(.1, vero); ultimo = t;
 try {
  const g = stato.quadro(race, visto, race.paused ? 0 : dt); palco.disegna(g, race.paused ? 0 : dt, frazione); const fatto = performance.now() - t;
  if (race.countdown <= 0 && !race.finished && !race.paused && vero > 0 && vero < 2 && !document.hidden) { S.quadri++; S.secondi += vero;
    S.disegnoMs += fatto; S.scala[Math.min(11, Math.floor(vero * 1000 / 8.34))]++; if (vero > .034) S.lenti++; if (vero > .05) S.lentissimi++;
    medie.push(vero); if (medie.length > 90) adatta(race); if (S.quadri % 240 === 1) { const c = palco.conto();
    S.chiamate = Math.max(S.chiamate, c.chiamate); S.triangoli = Math.max(S.triangoli, c.triangoli); } }
  return !perso;
 } catch (e) { M.errore = String(e?.stack || e).slice(0, 400); console.error('Palco 3D fermato:', e); perso = true; esci(); return false; }
}
function esci() { if (tela) tela.style.display = 'none'; gara = null; }
// Per la diagnostica da allegare: solo numeri del telefono e della gara, niente che riguardi la persona.
function diagnosi() {
 const gl = palco?.R.getContext(), x = gl?.getExtension('WEBGL_debug_renderer_info'); return {
   versione: 'R1', circuito: qui, errore: M.errore, perdite: M.perdite, caricamentoMs: M.caricamentoMs, fotogrammi: S.quadri,
   secondi: +S.secondi.toFixed(1), fps: S.secondi ? +(S.quadri / S.secondi).toFixed(1) : null, oltre34ms: S.lenti, oltre50ms: S.lentissimi,
   distribuzione8ms: S.scala.slice(), disegnoMs: S.quadri ? +(S.disegnoMs / S.quadri).toFixed(2) : null, qualita: palco?.qualita ?? null,
   cambiQualita: S.cambi.slice(0, 12), chiamate: S.chiamate, triangoli: S.triangoli, dpr: palco?.dpr ?? null, schermo: [innerWidth, innerHeight,
   devicePixelRatio], gpu: x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl ? gl.getParameter(gl.RENDERER) : null };
}
window.TTRPalco3D = Object.freeze({ versione: 'R1', circuiti: Object.keys(CIRCUITI), supportato, prepara, pronto, passo, disegna, esci, smonta,
  diagnosi, get attivo() { return !!gara; }, get _palco() { return palco; }, get _stato() { return stato; } });
