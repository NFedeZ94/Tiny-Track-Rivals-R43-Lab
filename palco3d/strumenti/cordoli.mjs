// Scrive src/client/main/tracks/70a-cordoli-colazione.js: gli stessi pezzi, cancello e oggetti che la scena disegna, in pixel, per la regola di gara.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'); globalThis.window = globalThis;
vm.runInThisContext(fs.readFileSync(path.join(radice, 'src/shared/core/engine+main+r22d/01-core.js'), 'utf8'));
const { posaCordoli } = await import('../colazione-turbo/cordoli.js'), { OSTACOLI } = await import('../colazione-turbo/pista.js');
const { pezzi, cancello } = posaCordoli(), px = v => Math.round(v * 45), n2 = v => Math.round(v * 100);
const righe = l => { const o = []; let r = ''; for (const q of l) { const s = `[${q.join(',')}],`; if ((r + s).length > 150) { o.push(r); r = ''; } r += s; } o.push(r.replace(/,$/, '')); return o.join('\n  '); };
const testo = `/* Generato da palco3d/strumenti/cordoli.mjs: non modificare a mano.
 * Colazione Turbo in 3D: pezzi di cordolo [x, y, normale*100], crostini del cancello [x, y] e oggetti solidi [x, y, raggio], in pixel. */
window.TTRCordoli3D = Object.freeze({
 'colazione-turbo': {
  pezzi: [
  ${righe(pezzi.map(o => [px(o.x), px(o.z), n2(o.nx), n2(o.nz)]))}],
  cancello: [${righe(cancello.map(o => [px(o.x), px(o.z)]))}],
  oggetti: [${righe(OSTACOLI.map(o => [px(o.x), px(o.z), px(o.r)]))}],
 },
});
`;
const dove = path.join(radice, 'src/client/main/tracks/70a-cordoli-colazione.js'), cereali = Math.round(pezzi.filter(o => o.cereale).length / pezzi.length * 100);
if (!process.argv.includes('--controlla')) fs.writeFileSync(dove, testo);
else if (fs.readFileSync(dove, 'utf8') !== testo) {
 console.error('I cordoli della regola non sono più quelli della scena: rilanciare palco3d/strumenti/cordoli.mjs'); process.exit(1);
}
console.log('cordoli allineati:', pezzi.length, 'pezzi,', cereali, 'cereali su cento,', cancello.length, 'crostini,', OSTACOLI.length, 'oggetti');
