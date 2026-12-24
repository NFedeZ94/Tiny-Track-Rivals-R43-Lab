// Come si vede Desk Drift: un pomeriggio che diventa sera mentre si corre. Il sole entra basso dalla finestra a sinistra, tramonta, e si accende la lampada.
import { costruisci } from './mondo.js'; import { muovi, nuova, onda } from './mosse.js'; import { apriPorta } from '../motore/cordoli.js'; import {
  clamp, lerp, smooth } from '../motore/base.js';
import { SUOLO, SCATTO, PONTE } from './pista.js';
const NERO = '#000000', TASTO = '#f6eddc';
export const scena = {
 sfondo: '#1d1418', strada: '#dcb489', nebbia: { colore: '#2a1c24', gara: [33, 88], pano: [95, 270] }, cielo: ['#eceeff', '#b07a4e'], cieloSera: '#8d9cff',
 riflessi: { fondo: '#5b4d4c', luci: [[-9, 5, -2, .4, 6, 9, '#ffe4bd', 6], [0, 8, -2, 5, .3, 4, '#fff1d8', 5], [8, 4, -4, .4, 4, 7, '#a9c4ff', 2], [0,
   3, -10, 13, 5, .4, '#ffd9b8', 1.8], [0, -4, 0, 20, .4, 20, '#a87448', 1]] },
 immagine: { soglia: [1.15, 2.5], bagliore: [.18, .24], esposizione: .88, vignetta: .56, colore: 1.14 },
 ombre: { lato: 24, su: 22, giu: 22, lontano: 150, pano: 2.1 }, freccia: '#17c3b2',
 // Quattro momenti: pomeriggio, sole basso, tramonto, sera con la lampada accesa. `sera` accende lampada, tastiera e schermo.
 luci: [
  { cielo: .92, sole: 3.3, colore: '#ffecd0', da: [-26, 38, -20], ambiente: .26, sera: 0 }, {
    cielo: .88, sole: 3.4, colore: '#ffd9a6', da: [-32, 30, -18], ambiente: .27, sera: .05 },
  { cielo: .9, sole: 3.2, colore: '#ffae7c', da: [-33, 25, -14], ambiente: .3, sera: .45 }, {
    cielo: .95, sole: 2.9, colore: '#ffcf92', da: [3, 42, -20], ambiente: .34, sera: 1 }],
 pano: { largo: { centro: [41, 26], raggio: 62, quota: 50, angolo: .04, oscilla: .1, guarda: [41, 0, 23], campo: 42 } },
 costruisci,
 // Chi passa nell'inchiostro lascia due strisce blu; chi derapa lascia la gomma.
 tracce: { opaco: .36, colore: c => { if (c.sup === 'inchiostro') c.sporca = 1.8; if (c.c?.onBridge) return null; const s = c.sporca || 0;
   c.sporca = Math.max(0, s - .045); return s > 0 ? '#2238b8' : c.deriva > .12 && c.speed > 90 ? '#4a2c1a' : null; } },
 accendi(W, L) {
  const s = L.sera; W.sottoTasti.opacity = .85 * s; W.sottoAlone.opacity = .3 * s;
    W.lampadina.color.setRGB(lerp(.7, 3.2, s), lerp(.6, 2.6, s), lerp(.46, 1.6, s));
    W.paralume.color.setRGB(lerp(.2, 1.5, s), lerp(.15, 1.05, s), lerp(.1, .56, s));
  W.cono.opacity = .2 * s; W.pozza.opacity = .26 * s; W.schermo.color.setScalar(lerp(.62, 1.15, s)); W.pavimento.color.setScalar(lerp(.62, .34, s));
 },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.9); lucido.envMapIntensity = .55; lucido.roughness = .33;
   app.W.contorno.uniforms.s.value = .0021; app.W.contornoForte.uniforms.s.value = .0034; },
 nuova(app) { nuova(app.W); app.W.scattato = undefined; },
 anima(W, g, dt, t, app) {
  W.onde.value = t; muovi(W, g, dt, t, app);
  // il righello che arriva spazza via le graffette davanti all'imbocco
  const giunto = g.scatto >= SCATTO.colpo; if (giunto && W.scattato === false) apriPorta(W, PONTE.x1 - .6, PONTE.z); W.scattato = giunto;
  // tre tasti fanno da semaforo: rossi uno alla volta, poi verdi, poi di nuovo tasti
  W.semafori.forEach((u, i) => { const c = g.via == null ? null : g.via === 0 ? '#2bd957' : g.via <= 3 - i ? '#ff3a22' : null;
    u.material.color.set(c || TASTO); u.material.emissive.set(c || NERO); u.material.emissiveIntensity = c ? 1.1 : 0; });
  // la sveglia segna le quattro del pomeriggio al via e le otto e mezza all'arrivo
  const ore = 16 + 4.5 * g.avanzata, [o, m, s] = W.lancette; o.rotation.z = -ore / 12 * Math.PI * 2; m.rotation.z = -(ore % 1) * Math.PI * 2;
    s.rotation.z = -Math.floor(t) / 60 * Math.PI * 2;
  W.cifre.scrivi(clamp(g.ora || 0, 0, 999)); const r = Math.sin(t * 1.5); W.gatto.scale.set(1.15 + .012 * r, 1.15 + .035 * r, 1.15 + .012 * r);
  for (const v of W.vapore) { const f = (v.f + t * .13) % 1, a = v.f * 9;
    v.s.position.set(82.4 + Math.sin(a + f * 4) * (.3 + f * .6), 2.4 + f * 4.6, 12.4 + Math.cos(a * 1.7 + f * 3) * .4);
    v.s.scale.setScalar(1 + f * 2.2); v.s.material.opacity = .22 * Math.sin(Math.PI * f); }
  for (const c of g.cars) {
   if (c.tonfo) { c.tonfo = false; for (let i = 0; i < 9; i++) app.nuvola(c.rx + Math.cos(i * .7) * .5, SUOLO + .2, c.rz + Math.sin(i * .7) * .5,
     Math.cos(i * .7) * 3.4, Math.sin(i * .7) * 3.4, .55, .8); app.schizzi(c.rx, SUOLO + .3, c.rz, 14, '#e8c79a', 5, 5); }
   if (c.tuffa) { c.tuffa = false; c.sporca = 2.4; onda(W, c.rx, c.rz, .7); onda(W, c.rx, c.rz, 1);
     app.schizzi(c.rx, .2, c.rz, 26, '#2f4fe0', 3.4, 6, 1.1); app.schizzi(c.rx, .2, c.rz, 10, '#a9beff', 2.6, 5); }
   if (c.sup !== c.supPrima) { c.supPrima = c.sup; if (c.sup === 'inchiostro') app.schizzi(c.rx, c.rh + .15, c.rz, 14, '#2f4fe0', 3.4, 3.4); }
  }
 },
};
