'use strict';
// The terrace in Node, without a page: the rules, the scene's own measurements, local races, and the scene as it is drawn. Shared by the verify-terrazza-r45-* tests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,SITE,read,localRace,built}=require('./bagno-r29.cjs'),ID='terrazza-veloce';
// The rules alone, in an empty window: track, kerbs, circuits, CPU. No engine, no page.
const RULES=['js/steady-math.js','js/01-core.js','js/30-season-tracks.js','js/30b-season-rules.js','js/70a-cordoli-terrazza.js','js/70c-attrezzi-gara-3d.js','js/70f-terrazza-3d.js','js/70-regole-3d.js','js/70d-traiettorie.js','js/70e-pilota-3d.js'];
function world(){const w=vm.createContext({console,TTREnvironmentEvents:{zone:()=>null,sugarZone:()=>null}});w.window=w.globalThis=w;
  for(const f of RULES)if(fs.existsSync(path.join(SITE,f)))vm.runInContext(read(f),w,{filename:f});return w;}
// The scene as numbers: where everything is and how high. three.js is a stand-in that accepts anything.
const nothing=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:nothing,apply:()=>nothing,construct:()=>nothing,set:()=>true});
function scene(w=world()){for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/terrazza.js'])vm.runInContext(read(f),w,{filename:f});return w.TTRScene3D[ID](nothing,w.TTRAttrezzi3D(nothing));}
// The measurements the race uses (site/js/70a-cordoli-terrazza.js) are written by the scene: `node test-fixtures/terrazza-r45.cjs --write` after moving anything.
function kerbFile(w=world()){
  const {pista:B,cordoli}=scene(w).B,px=v=>Math.round(v*45),n2=v=>Math.round(v*100),tidy=v=>+v.toFixed(4),round=o=>[px(o.x),px(o.z),px(o.r)];
  const turned=o=>[px(o.x),px(o.z),tidy(o.a||0),px(o.l/2),px(o.w/2)],spot=o=>[px(o.x),px(o.z),tidy(o.a),px(o.rx),px(o.rz)];
  const lines=l=>{const o=[];let r='';for(const q of l){const s=`[${q.join(',')}],`;if((r+s).length>150){o.push(r);r='';}r+=s;}o.push(r.replace(/,$/,''));return o.join('\n  ');};
  const R=B.DOGA,T=B.TARTARUGA,V=B.VENTO,p2=q=>`[${q.map(px).join(',')}]`;
  return `/* Le misure di Terrazza Veloce in 3D per la regola di gara, in pixel. Le scrive la scena (assets/palco3d/terrazza.js): non modificare a mano, ma con
 * \`node test-fixtures/terrazza-r45.cjs --write\`. Pezzi di cordolo [x, y, normale*100], il cappello che chiude il vicolo e gli oggetti tondi [x, y, raggio], quelli
 * in mezzo alla strada [x, y, raggio, da che lato si passa: -1 a sinistra, che rumore fanno], le pareti dritte e la doga [x, y, angolo, mezza lunghezza, mezza
 * larghezza], la pozza e la terra [x, y, angolo, raggi], i tratti di tubo [da x, y, a x, y], i limoni dove stanno alla partenza [x, y, angolo, raggio, che cosa
 * sono], il verso del vento, il cammino della tartaruga (tempi in secondi). \`verify-terrazza-r45-scene.cjs\` controlla che le due copie siano uguali. */
(window.TTRCordoli3D ??= {})['terrazza-veloce'] = {
  pezzi: [
  ${lines(cordoli.posaCordoli().pezzi.map(o=>[px(o.x),px(o.z),n2(o.nx),n2(o.nz)]))}],
  porta: [],
  cancello: [[${round(B.CAPPELLO)}]],
  oggetti: [
  ${lines(B.TONDI.map(round))}],
  strada: [${B.IN_PISTA.map(o=>`[${[...round(o),o.lato,`'${o.suono}'`].join(',')}]`).join(',')}],
  muri: [
  ${lines(B.MURI.map(turned))}],
  doga: [${px((R.x0+R.x1)/2)},${px(R.z)},0,${px((R.x1-R.x0)/2)},${px(R.w/2)}],
  pozza: [${spot(B.POZZA).join(',')}],
  terra: [${spot(B.TERRA).join(',')}],
  tubo: [${B.TUBI.map(p2).join(',')}],
  sparsi: [${B.SPARSI.map(o=>`[${px(o.x)},${px(o.z)},${tidy(o.a)},${px(B.LIMONE.r)},'limone']`).join(',')}],
  vento: [${tidy(V.x)},${tidy(V.z)}],
  tartaruga: { da: ${p2(T.da)}, a: ${p2(T.a)}, passo: ${T.passo}, sosta: ${T.sosta}, r: ${px((T.l+T.w)/4)} },
};
`;
}
module.exports={ROOT,SITE,ID,read,world,scene,kerbFile,race:o=>localRace({track:ID,...o}),built:skip=>built('terrazza.js',ID,skip)};
if(require.main===module&&process.argv.includes('--write')){fs.writeFileSync(path.join(SITE,'js/70a-cordoli-terrazza.js'),kerbFile());console.log('written');}
