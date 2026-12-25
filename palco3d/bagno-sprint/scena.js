// Come si vede Bagno Sprint: luce di mattina da una finestra in alto a sinistra, ceramica lucida, acqua chiara. Durante la gara la luce si fa più calda.
import { costruisci } from './mondo.js'; import { muovi, nuova, onda } from './mosse.js'; import { LIVELLO } from './pista.js';
const NERO = '#000000';
export const scena = {
 sfondo: '#17323c', strada: '#7fcdc6', nebbia: { colore: '#1d4650', gara: [46, 120], pano: [110, 300] }, cielo: ['#f4fbff', '#7fb9bd'],
 riflessi: { fondo: '#6f9aa6', luci: [[-7, 7, -4, 5, .3, 4, '#ffffff', 7], [3, 8, -5, 6, .3, 1.2, '#fff6e0', 6], [9, 4, -2, .4, 5, 8, '#cdeeff', 2.4], [0, 3, -10, 18, 4, .4, '#dff6ff', 2.2], [0, 4, 11, 16, 3, .4, '#8fd4d2', .9], [0, -4, 0, 20, .4, 20, '#4f9a9c', .8]] },
 immagine: { soglia: [1.25, 2.6], bagliore: [.16, .22], esposizione: .86, vignetta: .5, colore: 1.16 },
 ombre: { lato: 24, su: 22, giu: 22, lontano: 150, pano: 1.75 }, freccia: '#ff4f8b',
 luci: [
  { cielo: .95, sole: 2.9, colore: '#fff6e6', da: [-20, 40, -20], ambiente: .42 }, { cielo: .93, sole: 3, colore: '#fff0d6', da: [-14, 41, -21], ambiente: .42 },
  { cielo: .9, sole: 3.05, colore: '#ffe9c8', da: [-6, 42, -21], ambiente: .42 }, { cielo: .88, sole: 3.1, colore: '#ffe0b8', da: [3, 42, -20], ambiente: .42 }],
 pano: { largo: { centro: [40, 26], raggio: 58, quota: 47, angolo: -.04, oscilla: .1, guarda: [40, 0, 24.5], campo: 41 } },
 costruisci,
 // Chi passa sulla schiuma o sul sapone lascia due strisce bianche; chi derapa lascia la gomma.
 tracce: { opaco: .34, colore: c => { if (c.sup) c.sporca = 1.5; if (c.sup === 'schiuma') return null; const s = c.sporca || 0; c.sporca = Math.max(0, s - .04); return s > 0 ? '#ffffff' : c.deriva > .12 && c.speed > 90 ? '#27525c' : null; } },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .6; lucido.roughness = .3; app.W.contorno.uniforms.s.value = .0021; app.W.contornoForte.uniforms.s.value = .0034; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t, app) {
  W.onde.value = t; muovi(W, g, dt, t, app);
  // le tre lampade fanno da semaforo: rosse una alla volta, poi verdi, poi di nuovo lampade
  W.semafori.forEach((u, i) => { const c = g.via == null ? null : g.via === 0 ? '#2bd957' : g.via <= 3 - i ? '#ff3a22' : null; u.material.color.set(c || '#fff7e2'); u.material.emissive.set(c || (g.via == null ? '#ffe2a8' : NERO)); u.material.emissiveIntensity = c ? 1.3 : .55; });
  for (const c of g.cars) {
   if (c.tuffa) { c.tuffa = false; onda(W, c.rx, c.rz, .8); onda(W, c.rx, c.rz, 1.3); app.schizzi(c.rx, LIVELLO + .2, c.rz, 28, '#bdf4ff', 3.6, 6.4, 1.1); app.schizzi(c.rx, LIVELLO + .2, c.rz, 12, '#ffffff', 2.6, 5); }
   if (c.tonfo) { c.tonfo = false; for (let i = 0; i < 7; i++) app.nuvola(c.rx + Math.cos(i * .9) * .4, c.rh + .1, c.rz + Math.sin(i * .9) * .4, Math.cos(i * .9) * 2, Math.sin(i * .9) * 2, .2, .5); }
   if (c.atterra && !c.cade && !c.via) for (const d of [-1, 1]) app.nuvola(c.rx - Math.sin(c.ra) * d * .3, c.rh + .08, c.rz + Math.cos(c.ra) * d * .3, -Math.sin(c.ra) * d * 1.4, Math.cos(c.ra) * d * 1.4, .13, .34);
   if (c.sup !== c.supPrima) { c.supPrima = c.sup; if (c.sup) app.schizzi(c.rx, c.rh + .15, c.rz, 10, c.sup === 'sapone' ? '#a8f7d6' : '#ffffff', 3, 3); }
   if (c.sup === 'schiuma' && c.speed > 80 && dt > 0 && Math.random() < dt * 22) app.schizzi(c.rx - Math.cos(c.ra) * .5, c.rh + .1, c.rz - Math.sin(c.ra) * .5, 1, '#ffffff', 1.6, 2.6);
  }
 },
};
