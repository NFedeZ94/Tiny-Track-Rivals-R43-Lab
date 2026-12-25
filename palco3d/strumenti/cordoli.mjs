// Scrive src/client/main/tracks/70a-cordoli-*.js: gli stessi pezzi, cancelli e oggetti che la scena disegna, in pixel, per la regola di gara.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const radice = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'); globalThis.window = globalThis;
const gioco = f => vm.runInThisContext(fs.readFileSync(path.join(radice, f), 'utf8'), { filename: f });
gioco('src/shared/core/engine+main+r22d/01-core.js'); gioco('src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js');
gioco('src/client/main/tracks/16c-desk-drift-s31.js');
for (const f of ['tracks/engine+main+r22d/17-bagno-sprint-track.js', 'core/engine+main+r22d/17b-bagno-sprint-rules.js']) gioco('src/shared/' + f);
gioco('src/client/main/tracks/17c-bagno-sprint-g41.js');
const px = v => Math.round(v * 45), n2 = v => Math.round(v * 100), tondi = l => l.map(o => [px(o.x), px(o.z), px(o.r)]);
const righe = l => { const o = []; let r = ''; for (const q of l) { const s = `[${q.join(',')}],`; if ((r + s).length > 150) { o.push(r); r = ''; } r += s; }
  o.push(r.replace(/,$/, '')); return o.join('\n  '); };
const { posaCordoli } = await import('../colazione-turbo/cordoli.js'), { OSTACOLI, MURO, PONTE, SPICCHIO } = await import('../colazione-turbo/pista.js');
const biliardo = await import('../box-di-biliardo/cordoli.js'), { COLPO, PILA } = await import('../box-di-biliardo/pista.js'), r = 40 / 45;
const scrivania = await import('../desk-drift/cordoli.js'), S = await import('../desk-drift/pista.js'), { CORICATO } = await import('../desk-drift/matite.js');
const bagno = await import('../bagno-sprint/cordoli.js'), B = await import('../bagno-sprint/pista.js');
const giro = (n, f) => Array.from({ length: n }, (_, i) => f(i / n * Math.PI * 2 - Math.PI)), punti = l => `[${righe(l.map(([x, z]) => [px(x), px(z)]))}]`;
const cento = (q, k) => Math.round(q.filter(o => o[k]).length / q.length * 100);
const CIRCUITI = [{ id: 'colazione-turbo', file: '70a-cordoli-colazione.js', nome: 'Colazione Turbo', pezzi: posaCordoli().pezzi, cancello: MURO,
  oggetti: OSTACOLI, altro: { ponte: px(PONTE.mezza), spicchio: `[${px(SPICCHIO.x)},${px(SPICCHIO.z)}]` },
  nota: q => `${cento(q, 'cereale')} cereali su cento` },
 { id: 'box-di-biliardo', file: '70a-cordoli-biliardo.js', nome: 'Box di Biliardo', pezzi: biliardo.posaCordoli().pezzi, cancello: [{ ...COLPO.biglia, r },
  { ...COLPO.bianca, r }], oggetti: [], altro: { pila: `[${px(PILA.x)},${px(PILA.z)},${px(PILA.r)}]` }, nota: q => `${cento(q, 'fiche')} fiches su cento` },
 // La scrivania: dove finisce il legno, dove comincia l'inchiostro, il righello con le sue rampe [piede ovest, piede est, y, mezza larghezza, altezza, quanto
 // è lunga la salita] e le rampe [mezza larghezza, quanto sono lunghe in tutto].
 { id: 'desk-drift', file: '70a-cordoli-scrivania.js', nome: 'Desk Drift', pezzi: scrivania.posaCordoli().pezzi, cancello: S.ELASTICO, oggetti: S.OGGETTI,
  altro: { pila: `[${px(S.PORTAPENNE.x)},${px(S.PORTAPENNE.z)},${px(S.PORTAPENNE.r)}]`, resta: `[${px(CORICATO.x)},${px(CORICATO.z)},${px(CORICATO.r)}]`,
    bordo: punti(S.PIANO), lago: punti(giro(48, a => { const q = S.rivaLago(a); return [S.LAGO.x + Math.cos(a) * q, S.LAGO.z + Math.sin(a) * q]; })),
    righello: `[${['x0', 'x1', 'z', 'mezza', 'alto', 'salita'].map(k => +(S.PONTE[k] * 45).toFixed(1)).join(',')}]`,
    rampa: `[${[S.PONTE.largo, S.PONTE.salita + S.PONTE.sede].map(v => +(v * 45).toFixed(1)).join(',')}]` },
  nota: q => `${cento(q, 'graffetta')} graffette su cento` },
 // Il bagno: il ripiano, l'acqua, da dove a dove si vede la schiuma e fin dove poggia sulla ceramica (frazioni della scorciatoia), lo spazzolino a fette
 // [punto per mille, mezza larghezza, altezza], fin dove arrivano le guide della rampa.
 { id: 'bagno-sprint', file: '70a-cordoli-bagno.js', nome: 'Bagno Sprint', pezzi: bagno.posaCordoli().pezzi, cancello: B.SBARRA, oggetti: B.OGGETTI,
  altro: { pila: `[${px(B.VASO.x)},${px(B.VASO.z)},${px(B.VASO.r)}]`, resta: `[${px(B.CORICATO.x)},${px(B.CORICATO.z)},${px(B.CORICATO.r)}]`,
    piano: `[${[B.PIANO.x0, B.PIANO.z0, B.PIANO.x1, B.PIANO.z1].map(px).join(',')}]`, acqua: `[${[B.ACQUA.x, B.ACQUA.z, B.ACQUA.r].map(px).join(',')}]`,
    schiuma: `[${[B.CAPI[0], ...B.RIVE, B.CAPI[1]].map(v => +v.toFixed(3)).join(',')}]`, guide: B.SPAZZOLA.stretta,
    spazzolino: `[\n  ${righe(Array.from({ length: 53 }, (_, i) => {
      const u = i < 23 ? B.lerp(B.SPAZZOLA.entra, .14, i / 22) : i < 35 ? B.lerp(.14, .86, (i - 22) / 12) : B.lerp(.86, 1, (i - 34) / 18);
      return [+(u * 1000).toFixed(1), +(B.mezzaSpazzola(u) * 45).toFixed(1), +(B.altaSpazzola(u) * 45).toFixed(1)]; }))}]` },
  nota: q => `${cento(q, 'sapone')} bolle su cento` }];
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
