'use strict';
// The playroom in Node, without a page: the rules, the scene's own measurements, local races, and the scene as it is drawn. Shared by the verify-playroom-r41-* tests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,SITE,read,localRace,built}=require('./bagno-r29.cjs'),ID='playroom-panic';
// The rules alone, in an empty window: track, kerbs, circuits, CPU. No engine, no page.
const RULES=['js/steady-math.js','js/01-core.js','js/30-season-tracks.js','js/30b-season-rules.js','js/70a-cordoli-playroom.js','js/70f-playroom-3d.js','js/70-regole-3d.js','js/70d-traiettorie.js','js/70e-pilota-3d.js'];
function world(){const w=vm.createContext({console,TTREnvironmentEvents:{zone:()=>null,sugarZone:()=>null}});w.window=w.globalThis=w;
  for(const f of RULES)if(fs.existsSync(path.join(SITE,f)))vm.runInContext(read(f),w,{filename:f});return w;}
// The scene as numbers: where everything is and how high. three.js is a stand-in that accepts anything.
const nothing=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:nothing,apply:()=>nothing,construct:()=>nothing,set:()=>true});
function scene(w=world()){for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/playroom.js'])vm.runInContext(read(f),w,{filename:f});return w.TTRScene3D[ID](nothing,w.TTRAttrezzi3D(nothing));}
// The measurements the race uses (site/js/70a-cordoli-playroom.js) are written by the scene: `node test-fixtures/playroom-r41.cjs --write` after moving anything.
function kerbFile(w=world()){
  const {pista:B,cordoli}=scene(w).B,px=v=>Math.round(v*45),n2=v=>Math.round(v*100),tidy=v=>+v.toFixed(3),round=l=>l.map(o=>[px(o.x),px(o.z),px(o.r)]);
  const turned=o=>[px(o.x),px(o.z),+(o.a||0).toFixed(4),px(o.l/2),px(o.w/2)];
  const lines=l=>{const o=[];let r='';for(const q of l){const s=`[${q.join(',')}],`;if((r+s).length>150){o.push(r);r='';}r+=s;}o.push(r.replace(/,$/,''));return o.join('\n  ');};
  const K=B.TRENO,R=B.FERROVIA,n=Math.round(R.lunga),ring=Array.from({length:n},(_,i)=>{const q=B.suFerrovia(i*R.lunga/n);return [px(q.x),px(q.z)];}),P=B.RAMPE,X=B.XILO,C=B.CASTELLO;
  return `/* Le misure di Playroom Panic in 3D per la regola di gara, in pixel. Le scrive la scena (assets/palco3d/playroom.js): non modificare a mano, ma con
 * \`node test-fixtures/playroom-r41.cjs --write\`. Pezzi di cordolo [x, y, normale*100], gli oggetti solidi [x, y, raggio], le pareti dritte e il portone del
 * castello [x, y, angolo, mezza lunghezza, mezza larghezza], le due rampe [x, y, verso di marcia, mezza lunghezza, mezza larghezza], lo xilofono [x, dove comincia, dove
 * finisce, lamine], il castello [x, y, angolo], il trenino e i suoi binari, un punto ogni unità. \`verify-playroom-r41-scene.cjs\` controlla che le due copie
 * siano uguali. */
(window.TTRCordoli3D ??= {})['playroom-panic'] = {
  pezzi: [
  ${lines(cordoli.posaCordoli().pezzi.map(o=>[px(o.x),px(o.z),n2(o.nx),n2(o.nz)]))}],
  porta: [],
  cancello: [],
  oggetti: [
  ${lines(round(B.TONDI))}],
  muri: [
  ${lines(B.MURI.map(turned))}],
  portone: [${turned(B.PORTONE).join(',')}],
  rampe: [${P.map(r=>`[${px(r.x)},${px(r.z)},${r.a.toFixed(4)},${px(r.l/2)},${px(r.w/2)}]`).join(',')}],
  xilofono: [${[X.x,X.z0,X.z0-X.n*X.passo].map(px).join(',')},${X.n}],
  castello: [${px(C.x)},${px(C.z)},${(-C.g).toFixed(4)}],
  mucchio: [${(L=>[Math.min(...L.map(q=>q.x)),Math.min(...L.map(q=>q.z)),Math.max(...L.map(q=>q.x)),Math.max(...L.map(q=>q.z))].map(px).join(','))(cordoli.posaCordoli().pezzi.filter(o=>o.mucchio&&B.fuori(o.x,o.z)<.2))}],
  treno: { v: ${tidy(K.v*45)}, avvio: ${K.avvio}, muso: ${tidy(K.s0*45)}, verso: ${K.verso}, giro: ${tidy(R.lunga*45)}, largo: ${px(K.w/2)}, vetture: [${K.vetture.map(c=>`[${tidy(c.s*45)},${tidy(c.l*22.5)}]`).join(',')}], ponte: ${tidy(B.CADE.da+B.CADE.dura)} },
  binari: [
  ${lines(ring)}],
};
`;
}
module.exports={ROOT,SITE,ID,read,world,scene,kerbFile,race:o=>localRace({track:ID,...o}),built:skip=>built('playroom.js',ID,skip)};
if(require.main===module&&process.argv.includes('--write')){fs.writeFileSync(path.join(SITE,'js/70a-cordoli-playroom.js'),kerbFile());console.log('written');}
