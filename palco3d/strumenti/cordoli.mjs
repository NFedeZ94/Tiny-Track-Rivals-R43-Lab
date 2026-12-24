// Scrive src/client/main/tracks/70a-cordoli-*.js: gli stessi pezzi, cancelli e oggetti che la scena disegna, in pixel, per la regola di gara.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'); globalThis.window = globalThis;
const gioco = f => vm.runInThisContext(fs.readFileSync(path.join(radice, f), 'utf8'), { filename: f });
gioco('src/shared/core/engine+main+r22d/01-core.js'); gioco('src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js');
const px = v => Math.round(v * 45), n2 = v => Math.round(v * 100), tondi = l => l.map(o => [px(o.x), px(o.z), px(o.r)]);
const righe = l => { const o = []; let r = ''; for (const q of l) { const s = `[${q.join(',')}],`; if ((r + s).length > 150) { o.push(r); r = ''; } r += s; }
  o.push(r.replace(/,$/, '')); return o.join('\n  '); };
const { posaCordoli } = await import('../colazione-turbo/cordoli.js'), { OSTACOLI, MURO, PONTE, SPICCHIO } = await import('../colazione-turbo/pista.js');
const biliardo = await import('../box-di-biliardo/cordoli.js'), { COLPO, PILA } = await import('../box-di-biliardo/pista.js'), r = 40 / 45;
const cento = (q, k) => Math.round(q.filter(o => o[k]).length / q.length * 100);
const CIRCUITI = [{ id: 'colazione-turbo', file: '70a-cordoli-colazione.js', nome: 'Colazione Turbo', pezzi: posaCordoli().pezzi, cancello: MURO,
  oggetti: OSTACOLI, altro: { ponte: px(PONTE.mezza), spicchio: `[${px(SPICCHIO.x)},${px(SPICCHIO.z)}]` },
  nota: q => `${cento(q, 'cereale')} cereali su cento` },
 { id: 'box-di-biliardo', file: '70a-cordoli-biliardo.js', nome: 'Box di Biliardo', pezzi: biliardo.posaCordoli().pezzi, cancello: [{ ...COLPO.biglia, r },
  { ...COLPO.bianca, r }], oggetti: [], altro: { pila: `[${px(PILA.x)},${px(PILA.z)},${px(PILA.r)}]` }, nota: q => `${cento(q, 'fiche')} fiches su cento` }];
let storto = false;
for (const { id, file, nome, pezzi, cancello, oggetti, altro, nota } of CIRCUITI) {
 const porta = pezzi.flatMap((o, i) => o.porta ? [i] : []), testo = `/* Generato da palco3d/strumenti/cordoli.mjs: non modificare a mano.
 * ${nome} in 3D, in pixel: pezzi di cordolo [x, y, normale*100], quali di loro spariscono quando si apre la scorciatoia, che cosa la tiene
 * chiusa [x, y, raggio], oggetti solidi [x, y, raggio] e le misure che servono solo qui. */
(window.TTRCordoli3D ??= {})['${id}'] = {
  pezzi: [
  ${righe(pezzi.map(o => [px(o.x), px(o.z), n2(o.nx), n2(o.nz)]))}],
  porta: [${porta.join(',')}],
  cancello: [${righe(tondi(cancello))}],
  oggetti: [${righe(tondi(oggetti))}],
${Object.entries(altro).map(([k, v]) => `  ${k}: ${v},\n`).join('')}};
`, dove = path.join(radice, 'src/client/main/tracks', file);
 if (!process.argv.includes('--controlla')) fs.writeFileSync(dove, testo);
 else if (!fs.existsSync(dove) || fs.readFileSync(dove, 'utf8') !== testo) { console.error(`${nome}: la regola non ha più i cordoli della scena`);
   storto = true; }
 console.log(`cordoli allineati: ${nome}, ${pezzi.length} pezzi, ${nota(pezzi)}, ${porta.length} davanti alla scorciatoia, ${cancello.length} la chiudono,`,
   `${oggetti.length} oggetti`);
}
if (storto) { console.error('Rilanciare: node palco3d/strumenti/cordoli.mjs'); process.exit(1); }
