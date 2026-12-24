// Desk Drift: tutto quello che il palco deve sapere di questo circuito.
import { T, terreno, MOBILI, PONTE } from './pista.js'; import { scena } from './scena.js'; import { stato } from './stato.js';
import { creaMatite } from './matite.js';
export const scrivania = {
 T, terreno, scena, stato, telecamera: { gradi: 48, distanza: 22, campo: 31 },
 // Una gara finta con tutto acceso, per compilare i programmi grafici durante il caricamento: dove guardare e cosa mostrare.
 prova: { da: { x: 70 * 45, y: 20 * 45, a: 0 }, stato: { mobili: MOBILI.map((o, i) => ({ x: 66 + i * 2, z: 25, a: 0 })), matite: creaMatite(() => .5),
   scatto: .3, crollo: null, pizzico: null, ora: 0, viste: 0, inchiostro: { x: PONTE.x0 + 9, z: 24, a: 0, rx: 2, rz: 1, i: 4, eta: 1.6, livello: .8 },
   palla: { x: 67, z: 19, dx: 1, dz: 0, eta: 3, avviso: 2, salto: 0, fuori: 0 } } },
};
