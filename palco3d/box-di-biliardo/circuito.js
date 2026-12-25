// Box di Biliardo: tutto quello che il palco deve sapere di questo circuito.
import { T, terreno } from './pista.js'; import { scena } from './scena.js'; import { stato, mira } from './stato.js';
export const biliardo = {
 T, terreno, scena, stato, mira, telecamera: { gradi: 48, distanza: 26, campo: 31 },
 prova: { da: { x: 550, y: 1300, a: 0 }, stato: { mobili: [], fiches: [], biglie: [{ n: 9, x: 20, z: 26, y: 0, via: false }], colpo: .4, dt: .016,
   tiro: { x: 30, z: 24.4, a: 1.57, eta: .8, colpita: false } } },
};
