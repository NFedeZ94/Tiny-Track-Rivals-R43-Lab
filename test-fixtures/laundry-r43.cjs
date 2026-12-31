'use strict';
// The laundry in Node, without a page: the rules, the scene's own measurements, local races, and the scene as it is drawn. Shared by the verify-laundry-r43-* tests.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {ROOT,SITE,read,localRace,built}=require('./bagno-r29.cjs'),ID='laundry-slide';
// The rules alone, in an empty window: track, kerbs, circuits, CPU. No engine, no page.
const RULES=['js/steady-math.js','js/01-core.js','js/30-season-tracks.js','js/30b-season-rules.js','js/70a-cordoli-laundry.js','js/70f-laundry-3d.js','js/70-regole-3d.js','js/70d-traiettorie.js','js/70e-pilota-3d.js'];
function world(){const w=vm.createContext({console,TTREnvironmentEvents:{zone:()=>null,sugarZone:()=>null}});w.window=w.globalThis=w;
  for(const f of RULES)if(fs.existsSync(path.join(SITE,f)))vm.runInContext(read(f),w,{filename:f});return w;}
// The scene as numbers: where everything is and how high. three.js is a stand-in that accepts anything.
const nothing=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:nothing,apply:()=>nothing,construct:()=>nothing,set:()=>true});
function scene(w=world()){for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/laundry.js'])vm.runInContext(read(f),w,{filename:f});return w.TTRScene3D[ID](nothing,w.TTRAttrezzi3D(nothing));}
// The measurements the race uses (site/js/70a-cordoli-laundry.js) are written by the scene: `node test-fixtures/laundry-r43.cjs --write` after moving anything.
function kerbFile(w=world()){
  const {pista:B,cordoli}=scene(w).B,px=v=>Math.round(v*45),n2=v=>Math.round(v*100),tidy=v=>+v.toFixed(4),round=o=>[px(o.x),px(o.z),px(o.r)];
  const turned=o=>[px(o.x),px(o.z),tidy(o.a||0),px(o.l/2),px(o.w/2)],spot=o=>[px(o.x),px(o.z),tidy(o.a),px(o.rx),px(o.rz)];
  const lines=l=>{const o=[];let r='';for(const q of l){const s=`[${q.join(',')}],`;if((r+s).length>150){o.push(r);r='';}r+=s;}o.push(r.replace(/,$/,''));return o.join('\n  ');};
  const I=B.IN_PISTA,U=B.RULLO,L=B.LAVATOIO,G=B.PALLINE,V=B.VOLI,Z=B.SBUFFO,home=i=>B.pallina(i,0),road=(l,side,name)=>l.map(o=>[...round(o),side,`'${name}'`]);
  return `/* Le misure di Laundry Slide in 3D per la regola di gara, in pixel. Le scrive la scena (assets/palco3d/laundry.js): non modificare a mano, ma con
 * \`node test-fixtures/laundry-r43.cjs --write\`. Pezzi di cordolo [x, y, normale*100], i piedini dell'asse in piedi e gli oggetti tondi [x, y, raggio], quelli
 * in mezzo alla strada [x, y, raggio, da che lato si passa: 1 a destra, che cosa sono], le pareti dritte, le pile di asciugamani che chiudono la scorciatoia e i
 * fianchi dell'asse caduta [x, y, angolo, mezza lunghezza, mezza larghezza], il rotolo del rullo [come le pareti] e il suo manico [x, da y, a y], l'asse per lavare, la schiuma e la pozza [x, y, angolo,
 * raggi], lo sbuffo del ferro [x, y, verso, quanto arriva lontano, mezza larghezza all'uscita, quanto si allarga], le cose leggere dove stanno alla partenza [x, y,
 * angolo, raggio, che cosa sono], le palline dell'asciugatrice (tempi in secondi, quote e velocità in pixel). Nelle pareti la prima è la lavatrice, l'ultima il
 * sottopentola del ferro. \`verify-laundry-r43-scene.cjs\` controlla che le due copie siano uguali. */
(window.TTRCordoli3D ??= {})['laundry-slide'] = {
  pezzi: [
  ${lines(cordoli.posaCordoli().pezzi.map(o=>[px(o.x),px(o.z),n2(o.nx),n2(o.nz)]))}],
  porta: [],
  cancello: [${lines(B.PIEDINI.map(round))}],
  oggetti: [
  ${lines(B.TONDI.map(round))}],
  strada: [
  ${lines([...road(I.ciabatta,1,'ciabatta'),...road(I.panni,-1,'panni')])}],
  muri: [
  ${lines(B.MURI.map(turned))}],
  pile: [${lines(B.PILE_CHIUSE.map(turned))}],
  fianchi: [${turned(B.FIANCHI).join(',')}],
  rullo: [${turned(B.ROTOLO).join(',')}],
  manico: [${px(U.x)},${px(U.manico)},${px(U.z0)}],
  lavatoio: [${px(L.x)},${px(L.z)},${px(L.l/2)},${px(L.w/2)}],
  schiuma: [${spot(B.SCHIUMA).join(',')}],
  pozza: [${spot(B.POZZA).join(',')}],
  sbuffo: [${px(Z.x)},${px(Z.z)},${tidy(Z.a)},${px(Z.lungo)},${px(Z.bocca)},${tidy(Z.apre)}],
  sparsi: [${B.SPARSI.map(o=>`[${px(o.x)},${px(o.z)},${tidy(o.a)},${px(o.r)},'${o.tipo}']`).join(',')}],
  palline: { prima: ${G.prima}, ogni: ${G.ogni}, r: ${tidy(G.r*45)}, g: ${tidy(B.GR*45)}, tocchi: [${G.tocchi.map(q=>`[${q.map(v=>tidy(v*45)).join(',')}]`).join(',')}],
    voli: [${V.slice(0,2).map(f=>`[${tidy(f.t)},${tidy(f.y0*45)},${tidy(f.v*45)}]`).join(',')}],
    case: [${Array.from({length:B.QUANTE},(_,i)=>`[${tidy(home(i)[0]*45)},${tidy(home(i)[2]*45)}]`).join(',')}] },
};
`;
}
module.exports={ROOT,SITE,ID,read,world,scene,kerbFile,race:o=>localRace({track:ID,...o}),built:skip=>built('laundry.js',ID,skip)};
if(require.main===module&&process.argv.includes('--write')){fs.writeFileSync(path.join(SITE,'js/70a-cordoli-laundry.js'),kerbFile());console.log('written');}
