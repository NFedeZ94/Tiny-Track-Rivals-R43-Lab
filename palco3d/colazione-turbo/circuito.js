// Colazione Turbo: tutto quello che il palco deve sapere di questo circuito.
import { T, terreno } from './pista.js'; import { scena } from './scena.js'; import { stato } from './stato.js';
export const colazione = {
 T, terreno, scena, stato, telecamera: { gradi: 48, distanza: 19.5, campo: 31 },
 // Una gara finta con tutto acceso, per compilare i programmi grafici durante il caricamento: dove guardare e cosa mostrare.
 prova: { da: { x: 9 * 45, y: 26 * 45, a: 0 }, stato: { latte: { x: 16, z: 25.4, a: 0, rx: 2.2, rz: 1.2, i: 4, eta: 2.6, livello: .8, avviso: 2 },
   zucchero: { x: 38, z: 23, a: 0, rx: 1.6, rz: .8, i: 5, eta: 1.6, livello: .5, avviso: 1.2 }, mobili: [], molla: 0 } },
};
