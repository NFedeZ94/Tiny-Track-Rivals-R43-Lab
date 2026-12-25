// La porta fra il gioco e il palco 3D: `window.TTRPalco3D`. Il gioco lo chiama tre volte: prepara (nel caricamento), passo (60 volte al secondo),
// disegna (a ogni immagine).
// Se qualcosa va storto il gioco torna da solo al disegno di sempre: la gara è la stessa, cambia solo chi la disegna.
import { creaPalco } from './motore/palco.js'; import { scarica } from './motore/auto.js'; import { creaStato } from './motore/stato.js'; import {
  colazione } from './colazione-turbo/circuito.js';
  import { biliardo } from './box-di-biliardo/circuito.js'; import { scrivania } from './desk-drift/circuito.js';
  import { bagno } from './bagno-sprint/circuito.js';
const CIRCUITI = { 'colazione-turbo': colazione, 'box-di-biliardo': biliardo, 'desk-drift': scrivania, 'bagno-sprint': bagno };
let palco = null, stato = null, tela = null, gara = null, qui = null, perso = false, ultimo = 0;
const M = { avvii: 0, caricamentoMs: 0, tappe: null, scorta: 0, errore: null, perdite: 0 }, vuote = () => ({
  quadri: 0, secondi: 0, lenti: 0, lentissimi: 0, scala: new Array(12).fill(0), cambi: [], chiamate: 0, triangoli: 0, disegnoMs: 0 });
  let S = vuote(), medie = [], partenza = null, ferma = false;
// I modelli stanno accanto a questo file, da qualunque pagina lo si chiami: quella del gioco o quella delle gare online.
const RADICE = new URL('auto/', document.currentScript?.src || new URL('assets/palco3d/palco3d.js', document.baseURI)).href;
const versione = () => { const s = document.querySelector('script[src*="palco3d.js"]')?.src || '';
  return s.split('?v=')[1] || ''; };
const attesa = (p, ms, dove) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(Error('tempo scaduto: ' + dove)), ms))]);

function supportato() { try { const c = document.createElement('canvas'), g = c.getContext('webgl2'); if (!g) return false;
  const ok = g.getParameter(g.MAX_TEXTURE_SIZE) >= 4096; g.getExtension('WEBGL_lose_context')?.loseContext(); return ok; } catch (_) { return false; }
  }
function monta(id) {
 smonta(); const c = document.createElement('canvas'); c.id = 'palco3d'; c.setAttribute('aria-hidden', 'true'); Object.assign(c.style, {
   position: 'fixed', inset: '0', width: '100%', height: '100%', display: 'none', touchAction: 'none', pointerEvents: 'none' });
   const sotto = document.getElementById('game'); sotto.parentNode.insertBefore(c, sotto); tela = c;
 c.addEventListener('webglcontextlost', e => { e.preventDefault(); if (c !== tela) return; // un palco già smontato: la memoria è stata liberata apposta
   perso = true; M.perdite++; M.errore = 'contesto WebGL perso'; });
 palco = creaPalco(CIRCUITI[id], c, { versione: versione(), calmo: matchMedia('(prefers-reduced-motion:reduce)').matches, qualita: 2 });
   stato = creaStato(CIRCUITI[id]); qui = id; perso = false;
}
// Chiudere il palco libera subito la memoria grafica: su iPhone conta, quando si passa da un circuito all'altro.
function smonta() { const p = palco; tela?.remove(); palco = stato = tela = qui = gara = null; try { p?.chiudi(); } catch (_) { } }
// Tutto pronto prima del via: modelli scaricati, forme costruite, programmi grafici già compilati. Restituisce false se il telefono non ce la fa.
async function prepara(id, auto, avanti = () => { }) {
 const t0 = performance.now(), ms = () => Math.round(performance.now() - t0); M.errore = null; if (!CIRCUITI[id]) return false;
 try {
  // I modelli si chiedono subito: mentre arrivano si costruisce la scena.
  const modelli = Promise.all(auto.map(a => scarica(a, RADICE, versione()))); modelli.catch(() => { });
  if (!palco || qui !== id || perso) { if (!supportato()) throw Error('WebGL2 assente'); monta(id); } const scena = ms(); avanti(.4);
  await attesa(modelli, 20000, 'auto'); const arrivate = ms(); await palco.schiera(auto); avanti(.6); palco.misura(); await riscalda(auto.length); avanti(1);
    M.avvii++; M.caricamentoMs = ms(); M.tappe = { scena, auto: arrivate - scena, immagini: M.caricamentoMs - arrivate }; return true;
 } catch (e) { M.errore = String(e?.message || e).slice(0, 160); console.warn('Palco 3D non disponibile:', M.errore); smonta(); return false; }
}
// Scorta: i modelli delle auto, chiesti dal menu due alla volta. La prima gara non deve aspettarli.
async function scorta(auto) {
 const l = auto.slice(), uno = async () => { while (l.length) { await scarica(l.shift(), RADICE, versione()); M.scorta++; } };
   await Promise.all([uno(), uno()]);
}
// Tre immagini vere, due dall'alto e una in gara, con tutti gli effetti accesi: la compilazione si paga qui e non al via. La prima si ripete perché
// i programmi delle ombre dipendono dalle luci, che three.js conta solo alla fine della prima immagine.
async function riscalda(n) {
 const { app, tele } = palco, { da, stato: suo } = CIRCUITI[qui].prova, x = da.x / 45, z = da.y / 45;
 const finto = { cars: Array.from({ length: n }, (_, id) => ({ id, c: {}, rx: x + id, rz: z, ra: 0, rh: 0, sh: 0, speed: 0, sterzo: 0, deriva: 0,
   vxu: 0, vzu: 0, aTerra: true, turbo: id ? 0 : 1, preda: null, lungo: 1 })), io: 0, aperta: false, mossa: .4, avanzata: 0, pano: 1, cordoli: [], t: 0,
   olio: [{ x: x + 3, z, r: .7, fase: 0, eta: 1, resta: 5 }], scatole: [{ x: x + 5, z, fase: 0, pronta: true }], ...suo };
 finto.cars[0].preda = finto.cars[n - 1]; tele.posa(da); app.schizzi(x + 1, .5, z, 4, '#ffffff'); app.nuvola(x + 1, .2, z, 0, 0);
 tela.style.display = 'block'; tela.style.visibility = 'hidden';
 for (const pano of [1, 1, 0]) { finto.pano = pano; palco.disegna(finto, .016, 1); await new Promise(f => setTimeout(f, 0)); }
 const gl = palco.R.getContext(); gl.finish?.(); tela.style.visibility = ''; tela.style.display = 'none'; app.E.azzera();
}
function entra(race) { gara = race; S = vuote(); medie = []; ultimo = 0; ferma = false; partenza = null; stato.nuova(race);
  palco.vernicia(race.cars); palco.nuovaGara(race.player); tela.style.display = 'block'; }
const pronto = race => !!palco && !perso && !!race && race.trackId === qui;
// `dt` serve solo online, dove si avanza una volta per immagine invece che a passi di gara.
function passo(race, dt) { if (gara === race && palco) palco.tele.passo(CIRCUITI[qui].mira?.(race.player) ?? race.player, dt); }
// Se il telefono fatica si alleggerisce l'immagine; se non serve a niente (risparmio energetico: 30 fissi) si torna alla qualità piena.
function adatta(race) { const m = medie.sort((a, b) => a - b)[60]; medie = []; if (ferma || m <= .0215) return;
  const q = palco.qualita, segna = n => { palco.qualita = n; S.cambi.push({ t: +race.time.toFixed(1), da: q, a: n, ms: +(m * 1000).toFixed(1) }); };
  if (q > 0) { partenza ??= { q, m }; segna(q - 1); } else if (partenza && m > partenza.m * .88) { segna(partenza.q); ferma = true; } }
function disegna(race, visto, frazione) {
 if (!pronto(race)) return false; if (gara !== race) entra(race); const t = performance.now(), vero = ultimo ? (t - ultimo) / 1000 : 0,
   dt = Math.min(.1, vero); ultimo = t;
 try {
  const g = stato.quadro(race, visto, race.paused ? 0 : dt), mia = g.cars[g.io];
    for (const [nome, x, z] of g.rumori.splice(0)) if (mia && Math.hypot(mia.rx - x, mia.rz - z) < 17) window.TTRSound?.sfx?.(nome);
    palco.disegna(g, race.paused ? 0 : dt, frazione); const fatto = performance.now() - t;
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
   versione: 'R6', circuito: qui, errore: M.errore, perdite: M.perdite, caricamentoMs: M.caricamentoMs, tappe: M.tappe, scorta: M.scorta, fotogrammi: S.quadri,
   secondi: +S.secondi.toFixed(1), fps: S.secondi ? +(S.quadri / S.secondi).toFixed(1) : null, oltre34ms: S.lenti, oltre50ms: S.lentissimi,
   distribuzione8ms: S.scala.slice(), disegnoMs: S.quadri ? +(S.disegnoMs / S.quadri).toFixed(2) : null, qualita: palco?.qualita ?? null,
   cambiQualita: S.cambi.slice(0, 12), chiamate: S.chiamate, triangoli: S.triangoli, geometrie: palco?.conto().geometrie ?? null,
   dpr: palco?.dpr ?? null, schermo: [innerWidth, innerHeight, devicePixelRatio],
   gpu: x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl ? gl.getParameter(gl.RENDERER) : null };
}
window.TTRPalco3D = Object.freeze({ versione: 'R6', circuiti: Object.keys(CIRCUITI), supportato, prepara, scorta, pronto, passo, disegna, esci, smonta,
  diagnosi, get attivo() { return !!gara; }, get _palco() { return palco; }, get _stato() { return stato; } });
