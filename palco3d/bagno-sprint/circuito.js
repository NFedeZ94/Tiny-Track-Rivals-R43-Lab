// Bagno Sprint: tutto quello che il palco deve sapere di questo circuito.
import { T, terreno, COTONE } from './pista.js'; import { scena } from './scena.js'; import { stato } from './stato.js'; import { creaPerle } from './perle.js';
export const bagno = {
 T, terreno, scena, stato, telecamera: { gradi: 48, distanza: 22, campo: 31 },
 // Una gara finta con tutto acceso, per compilare i programmi grafici durante il caricamento: dove guardare e cosa mostrare.
 prova: { da: { x: 41 * 45, y: 27 * 45, a: 0 }, stato: { perle: creaPerle(() => .5), apre: 2, crollo: null, spinta: null, ora: 0, batuffolo: COTONE[1], tuffo: null, flusso: { livello: .8, eta: 4, avviso: 2.2, dura: 8 },
   sapone: { x: 44, z: 31, a: 0, rx: 1.4, rz: .8, i: 4, eta: 1, avviso: 1.6, livello: .7 } } },
};
