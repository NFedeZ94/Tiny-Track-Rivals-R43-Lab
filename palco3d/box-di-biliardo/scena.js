// Come si vede Box di Biliardo: un locale in penombra, tre lampade calde sul panno, il legno lucido e le luci colorate del bancone nei riflessi.
import * as T from 'three';
import { costruisci } from './mondo.js'; import { muovi, nuova } from './mosse.js'; import { ESCE, CANALE } from './pista.js';
export const scena = {
 sfondo: '#160f1f', strada: '#46a487', nebbia: { colore: '#1c1228', gara: [48, 130], pano: [95, 260] }, cielo: ['#e8ecff', '#3f8f78'],
 riflessi: { fondo: '#3a2f45', luci: [[-6, 8, -1, 4.4, .3, 2.6, '#ffe0a8', 9], [0, 8, -1, 4.4, .3, 2.6, '#ffe0a8', 9], [6, 8, -1, 4.4, .3, 2.6, '#ffe0a8', 9],
   [-10, 3, -2, .4, 3, 11, '#ff5aa0', 2.4], [10, 3, -2, .4, 3, 11, '#4aa8ff', 2.4], [0, 3, -11, 16, 2, .4, '#ffb45a', 1.6], [0, -4, 0, 20, .4, 20,
     '#6b5a4a', .8]] },
 immagine: { soglia: [1.2, 2.6], bagliore: [.2, .26], esposizione: .92, vignetta: .62, colore: 1.14 },
 ombre: { lato: 24, su: 22, giu: 22, lontano: 140, pano: 1.45 }, freccia: '#ffe14a',
 // La serata avanza: luce calda, poi le insegne del locale tingono le ombre.
 luci: [
  { cielo: .82, sole: 3.1, colore: '#ffe3b8', da: [-13, 40, -17], ambiente: .34 }, {
    cielo: .8, sole: 3.1, colore: '#ffdcae', da: [-6, 42, -19], ambiente: .36 },
  { cielo: .78, sole: 3, colore: '#ffd6b4', da: [4, 42, -19], ambiente: .38 }, { cielo: .78, sole: 3, colore: '#ffcfb8', da: [12, 40, -17], ambiente: .4 }],
 pano: { largo: { centro: [28.9, 18.5], raggio: 47, quota: 37, angolo: .1, oscilla: .12, guarda: [28.6, 0, 16.4], campo: 42 } },
 costruisci,
 tracce: { opaco: .4, colore: c => c.deriva > .12 && c.speed > 90 && !c.dentro ? '#0f4538' : null },
 prepara(app) { const [lucido] = app.W.matAuto; lucido.color.setScalar(.94); lucido.envMapIntensity = .6; lucido.roughness = .32;
   app.W.contorno.uniforms.s.value = .0021; app.W.contornoForte.uniforms.s.value = .0034; },
 nuova(app) { nuova(app.W); },
 anima(W, g, dt, t, app) {
  muovi(W, g, dt, t, app); W.lampade.visible = g.pano > .02;
  for (const c of g.cars) if (c.esce) { c.esce = false; app.schizzi(ESCE.x, .3, ESCE.z, 18, '#7fe6ff', 3, 6, 1.4); }
    else if (c.dentro && !c.via && c.speed > 600 && dt > 0) { if (Math.random() < .5) app.schizzi(c.rx + .5, .4, CANALE.z, 1, '#ffd98a', 1, 1.6, 1.3); }
 },
};
