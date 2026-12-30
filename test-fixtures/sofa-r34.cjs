'use strict';
// The living room in Node, without a page: the rules, the scene's own measurements, local races, and the scene as it is drawn. Shared by the verify-sofa-r34-* tests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,SITE,read,localRace,built}=require('./bagno-r29.cjs'),ID='sofa-loop';
// The rules alone, in an empty window: track, kerbs, circuits, CPU. No engine, no page.
const RULES=['js/steady-math.js','js/01-core.js','js/29-sofa-loop-track.js','js/29b-sofa-loop-rules.js','js/70a-cordoli-sofa.js','js/70f-sofa-3d.js','js/70-regole-3d.js','js/70d-traiettorie.js','js/70e-pilota-3d.js'];
function world(){const w=vm.createContext({console,TTREnvironmentEvents:{zone:()=>null,sugarZone:()=>null}});w.window=w.globalThis=w;
  for(const f of RULES)if(fs.existsSync(path.join(SITE,f)))vm.runInContext(read(f),w,{filename:f});return w;}
// The scene as numbers: where everything is and how high. three.js is a stand-in that accepts anything.
const nothing=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:nothing,apply:()=>nothing,construct:()=>nothing,set:()=>true});
function scene(w=world()){for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/sofa.js'])vm.runInContext(read(f),w,{filename:f});return w.TTRScene3D[ID](nothing,w.TTRAttrezzi3D(nothing));}
// The kerb file of the race (site/js/70a-cordoli-sofa.js) is written by the scene: `node test-fixtures/sofa-r34.cjs --write` after moving anything.
function kerbFile(w=world()){
  const {pista:B,cordoli}=scene(w).B,px=v=>Math.round(v*45),n2=v=>Math.round(v*100),round=l=>l.map(o=>[px(o.x),px(o.z),px(o.r)]),box=o=>[o.x0,o.z0,o.x1,o.z1].map(px);
  const turned=o=>[px(o.x),px(o.z),+(o.a||0).toFixed(4),px(o.l/2),px(o.w/2)];
  const lines=l=>{const o=[];let r='';for(const q of l){const s=`[${q.join(',')}],`;if((r+s).length>150){o.push(r);r='';}r+=s;}o.push(r.replace(/,$/,''));return o.join('\n  ');};
  const T=B.TELEFONO,phone=q=>turned({...q,l:T.l,w:T.w});
  return `/* Le misure di Sofa Loop in 3D per la regola di gara, in pixel. Le scrive la scena (assets/palco3d/sofa.js): non modificare a mano, ma con
 * \`node test-fixtures/sofa-r34.cjs --write\`. Pezzi di cordolo [x, y, normale*100], il telefono che chiude la scorciatoia, gli oggetti solidi e il cuscino
 * [x, y, raggio], le pareti dritte, il telecomando e il telefono (di traverso e poi per terra) [x, y, angolo, mezza lunghezza, mezza larghezza], e quello che
 * regge un'auto [x0, y0, x1, y1]; il cavo del controller, punto per punto. \`verify-sofa-r34-scene.cjs\` controlla che le due copie siano uguali. */
(window.TTRCordoli3D ??= {})['sofa-loop'] = {
  pezzi: [
  ${lines(cordoli.posaCordoli().pezzi.map(o=>[px(o.x),px(o.z),n2(o.nx),n2(o.nz)]))}],
  porta: [],
  cancello: [${lines(round(B.FERMO))}],
  oggetti: [
  ${lines(round(B.TONDI))}],
  cuscino: [${lines(round(B.MORBIDO))}],
  muri: [
  ${lines(B.MURI.map(turned))}],
  telecomando: [${turned(B.TELECOMANDO).join(',')}],
  telefono: [${lines([phone(T.chiuso),phone(T.aperto)])}],
  piani: [${lines(B.PIANI.map(box))}],
  cavo: [
  ${lines(B.CAVO.filter((_,i)=>i%2===0||i===B.CAVO.length-1).map(q=>q.map(px)))}],
};
`;
}
module.exports={ROOT,SITE,ID,read,world,scene,kerbFile,race:o=>localRace({track:ID,...o}),built:()=>built('sofa.js',ID)};
if(require.main===module&&process.argv.includes('--write')){fs.writeFileSync(path.join(SITE,'js/70a-cordoli-sofa.js'),kerbFile());console.log('written');}
