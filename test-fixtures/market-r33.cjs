'use strict';
// Tools for the tests of the 3D supermarket (verify-market-r33-*.cjs). Nothing here is shipped. The rest is shared with the bathroom (bagno-r29.cjs).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,SITE,read,localRace,built}=require('./bagno-r29.cjs'),ID='market-rush';
// The rules alone, in an empty window: track, kerbs, circuits, CPU. No engine, no page.
const RULES=['js/steady-math.js','js/01-core.js','js/28-market-rush.js','js/70a-cordoli-market.js','js/70f-market-3d.js','js/70-regole-3d.js','js/70d-traiettorie.js','js/70e-pilota-3d.js'];
function world(){const w=vm.createContext({console,TTREnvironmentEvents:{zone:()=>null,sugarZone:()=>null}});w.window=w.globalThis=w;
  for(const f of RULES)if(fs.existsSync(path.join(SITE,f)))vm.runInContext(read(f),w,{filename:f});return w;}
// The scene as numbers: where everything is and how high. three.js is a stand-in that accepts anything.
const nothing=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:nothing,apply:()=>nothing,construct:()=>nothing,set:()=>true});
function scene(w=world()){for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/market.js'])vm.runInContext(read(f),w,{filename:f});return w.TTRScene3D[ID](nothing,w.TTRAttrezzi3D(nothing));}
// The kerb file of the race (site/js/70a-cordoli-market.js) is written by the scene: `node test-fixtures/market-r33.cjs --write` after moving anything.
function kerbFile(w=world()){
  const {pista:B,cordoli}=scene(w).B,px=v=>Math.round(v*45),n2=v=>Math.round(v*100),round=l=>l.map(o=>[px(o.x),px(o.z),px(o.r)]),box=o=>[o.x0,o.z0,o.x1,o.z1].map(px);
  const lines=l=>{const o=[];let r='';for(const q of l){const s=`[${q.join(',')}],`;if((r+s).length>150){o.push(r);r='';}r+=s;}o.push(r.replace(/,$/,''));return o.join('\n  ');};
  const N=B.NASTRO,S=B.SALSA,pezzi=cordoli.posaCordoli().pezzi;
  return `/* Le misure di Market Rush in 3D per la regola di gara, in pixel. Le scrive la scena (assets/palco3d/market.js): non modificare a mano, ma con
 * \`node test-fixtures/market-r33.cjs --write\`. Pezzi di cordolo [x, y, normale*100], la sbarra che chiude la scorciatoia e gli oggetti solidi [x, y, raggio],
 * le pareti dritte e il nastro [x0, y0, x1, y1], la passata [x, y, angolo, mezza lunghezza, mezza larghezza]. \`verify-market-r33-scene.cjs\` controlla che
 * le due copie siano uguali. */
(window.TTRCordoli3D ??= {})['market-rush'] = {
  pezzi: [
  ${lines(pezzi.map(o=>[px(o.x),px(o.z),n2(o.nx),n2(o.nz)]))}],
  porta: [],
  cancello: [${lines(round(B.SBARRA))}],
  oggetti: [
  ${lines(round(B.TONDI))}],
  muri: [
  ${lines(B.MURI.map(box))}],
  nastro: [${box({x0:N.x-N.w,z0:N.z0,x1:N.x+N.w,z1:N.z1}).join(',')}],
  salsa: [${px(S.x)},${px(S.z)},${+S.a.toFixed(4)},${px(S.l)},${px(S.w)}],
};
`;
}
module.exports={ROOT,SITE,ID,read,world,scene,kerbFile,race:o=>localRace({track:ID,...o}),built:()=>built('market.js',ID)};
if(require.main===module&&process.argv.includes('--write')){fs.writeFileSync(path.join(SITE,'js/70a-cordoli-market.js'),kerbFile());console.log('written');}
