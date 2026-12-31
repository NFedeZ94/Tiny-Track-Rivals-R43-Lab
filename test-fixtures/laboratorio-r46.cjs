'use strict';
// The lab in Node, without a page: the rules, the scene's own measurements, local races, and the scene as it is drawn. Shared by the verify-laboratorio-r46-* tests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,SITE,read,localRace,built}=require('./bagno-r29.cjs'),ID='lab-finale';
// The rules alone, in an empty window: track, kerbs, circuits, CPU. No engine, no page.
const RULES=['js/steady-math.js','js/01-core.js','js/30-season-tracks.js','js/30b-season-rules.js','js/70a-cordoli-laboratorio.js','js/70c-attrezzi-gara-3d.js','js/70f-laboratorio-3d.js','js/70-regole-3d.js','js/70d-traiettorie.js','js/70e-pilota-3d.js'];
function world(){const w=vm.createContext({console,TTREnvironmentEvents:{zone:()=>null,sugarZone:()=>null}});w.window=w.globalThis=w;
  for(const f of RULES)if(fs.existsSync(path.join(SITE,f)))vm.runInContext(read(f),w,{filename:f});return w;}
// The scene as numbers: where everything is and how high. three.js is a stand-in that accepts anything.
const nothing=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:nothing,apply:()=>nothing,construct:()=>nothing,set:()=>true});
function scene(w=world()){for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/laboratorio.js'])vm.runInContext(read(f),w,{filename:f});return w.TTRScene3D[ID](nothing,w.TTRAttrezzi3D(nothing));}
// The measurements the race uses (site/js/70a-cordoli-laboratorio.js) are written by the scene: `node test-fixtures/laboratorio-r46.cjs --write` after moving anything.
function kerbFile(w=world()){
  const {pista:B,cordoli}=scene(w).B,px=v=>Math.round(v*45),n2=v=>Math.round(v*100),tidy=v=>+v.toFixed(4),round=o=>[px(o.x),px(o.z),px(o.r)];
  const turned=o=>[px(o.x),px(o.z),tidy(o.a||0),px(o.l/2),px(o.w/2)],spot=o=>[px(o.x),px(o.z),tidy(o.a),px(o.rx),px(o.rz)];
  const lines=l=>{const o=[];let r='';for(const q of l){const s=`[${q.join(',')}],`;if((r+s).length>150){o.push(r);r='';}r+=s;}o.push(r.replace(/,$/,''));return o.join('\n  ');};
  const V=B.VASCA,O=B.ANCORETTA,P=B.PIATTO,G=B.AGITATORE,mezzo={x:(V.x0+V.x1)/2,z:(V.z0+V.z1)/2};
  return `/* Le misure di Lab Finale in 3D per la regola di gara, in pixel. Le scrive la scena (assets/palco3d/laboratorio.js): non modificare a mano, ma con
 * \`node test-fixtures/laboratorio-r46.cjs --write\`. Pezzi di cordolo [x, y, normale*100], le biglie che chiudono la prima scorciatoia e gli oggetti tondi
 * [x, y, raggio], il peso in mezzo alla strada [x, y, raggio, da che lato si passa: -1 a sinistra, che rumore fa], le pareti dritte, le sponde e i due capi della
 * vaschetta, la vaschetta e la piastra dell'agitatore [x, y, angolo, mezza lunghezza, mezza larghezza], l'ancoretta [lo stesso, poi quanto gira al secondo], il
 * fluido [x, y, angolo, raggi], il piatto girevole [x, y, raggio, quanto gira al secondo], le cose leggere dove stanno alla partenza [x, y, angolo, raggio, che
 * cosa sono]. \`verify-laboratorio-r46-scene.cjs\` controlla che le due copie siano uguali. */
(window.TTRCordoli3D ??= {})['lab-finale'] = {
  pezzi: [
  ${lines(cordoli.posaCordoli().pezzi.map(o=>[px(o.x),px(o.z),n2(o.nx),n2(o.nz)]))}],
  porta: [],
  cancello: [${B.BIGLIE.filter(o=>!o.y).map(o=>`[${px(o.x)},${px(o.z)},${px(B.BIGLIA)}]`).join(',')}],
  oggetti: [
  ${lines(B.TONDI.map(round))}],
  strada: [${B.IN_PISTA.map(o=>`[${[...round(o),o.lato,`'${o.suono}'`].join(',')}]`).join(',')}],
  muri: [
  ${lines(B.MURI.map(turned))}],
  sponde: [${B.SPONDE.map(o=>`[${turned(o).join(',')}]`).join(',')}],
  tappi: [${B.TAPPI_VASCA.map(o=>`[${turned(o).join(',')}]`).join(',')}],
  vasca: [${turned({...mezzo,a:V.a,l:V.l,w:V.w}).join(',')}],
  agitatore: [${turned({...G,w:G.l}).join(',')}],
  ancoretta: [${px(G.x)},${px(G.z)},0,${px(O.l/2)},${px(O.r)},${O.gira}],
  fluido: [${spot(B.FLUIDO).join(',')}],
  piatto: [${px(P.x)},${px(P.z)},${px(P.r)},${P.gira}],
  sparsi: [${B.SPARSI.map(o=>`[${px(o.x)},${px(o.z)},${tidy(o.a)},${px(B.LEGGERE[o.tipo].r)},'${o.tipo}']`).join(',')}],
};
`;
}
module.exports={ROOT,SITE,ID,read,world,scene,kerbFile,race:o=>localRace({track:ID,...o}),built:skip=>built('laboratorio.js',ID,skip)};
if(require.main===module&&process.argv.includes('--write')){fs.writeFileSync(path.join(SITE,'js/70a-cordoli-laboratorio.js'),kerbFile());console.log('written');}
