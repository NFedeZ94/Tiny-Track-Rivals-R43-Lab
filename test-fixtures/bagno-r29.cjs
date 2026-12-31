'use strict';
// Tools for the tests of the 3D bathroom (verify-bagno-r51-*.cjs); `localRace` and `built` also serve the supermarket (market-r33.cjs). Nothing here is shipped.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ROOT=path.join(__dirname,'..'),SITE=path.join(ROOT,'site'),read=f=>fs.readFileSync(path.join(SITE,f),'utf8');
// The rules alone, in an empty window: tracks, kerbs, sounds, circuits. No engine, no page.
const RULES=['js/steady-math.js','js/01-core.js','js/15-box-biliardo-track.js','js/16-desk-drift-track.js','js/16b-desk-drift-rules.js','js/17-bagno-sprint-track.js','js/17b-bagno-sprint-rules.js',
  'js/16c-desk-drift-s31.js','js/17c-bagno-sprint-g41.js','js/70a-cordoli-colazione.js','js/70a-cordoli-biliardo.js','js/70a-cordoli-scrivania.js','js/70a-cordoli-bagno.js','js/70b-suoni-3d.js',
  'js/70c-scrivania-3d.js','js/70c-attrezzi-gara-3d.js','js/70f-bagno-3d.js','js/70-regole-3d.js','js/70d-traiettorie.js','js/70e-pilota-3d.js'];
function world(){
  const w=vm.createContext({console,TTRBathVisuals:{drawn:0,render(){this.drawn++;},drawBottle:()=>'first map'},
    TTREnvironmentEvents:{branchHazard:()=>false,bridgeWaterLevel:()=>0},TTRRaceDrivers:{avoidOil:(c,r,s,target)=>({target,slow:false})}});
  w.window=w.globalThis=w;for(const f of RULES)vm.runInContext(read(f),w,{filename:f});return w;
}
// The scene as numbers: where everything is and how high. three.js is a stand-in that accepts anything.
const nothing=new Proxy(function(){},{get:(_,k)=>k===Symbol.toPrimitive?()=>0:k===Symbol.iterator?function*(){}:nothing,apply:()=>nothing,construct:()=>nothing,set:()=>true});
function scene(w){for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/bagno.js'])if(f.includes('attrezzi')?!w.TTRAttrezzi3D:!w.TTRScene3D?.['bagno-sprint'])vm.runInContext(read(f),w,{filename:f});
  return w.TTRScene3D['bagno-sprint'](nothing,w.TTRAttrezzi3D(nothing));}
// A real race of the main page, without a page: engine, CPU, collisions, laps. Only the 3D view is missing.
const once=(t,a,b)=>{const n=t.split(a).length-1;if(n!==1)throw Error(n+' times: '+a.slice(0,90));return t.replace(a,()=>b);};
let scripts=null;
function engine(){
  if(scripts)return scripts;
  const quicker=require(path.join(ROOT,'race/r45-rc12-engine-patch.cjs')),{CAMERA}=require(path.join(ROOT,'race/r45-career-replay.cjs'));
  const all=[...read('index.html').matchAll(/<script src="(js\/[^"?]+)/g)].map(m=>m[1]),end=all.indexOf('js/06-game-legacy.js');
  const text=n=>{let t=quicker(path.basename(n),read(n));if(n!=='js/06-game-legacy.js')return t;
    t=once(t,'function ttrPalcoAttach(r,mode){if(!ttrAuthoredUsable(mode))return;','function ttrPalcoAttach(r,mode){r.regole3d=window.TTRRegole3D.crea(r,props);if(r.regole3d)milkCerealSpills.length=0;return;');
    t=t.replace(/const ttrAuthoredUsable=mode=>.*;/,m=>m.replace('&&ttrPalcoPreparedTrack===selectedTrackId',''));const i=t.lastIndexOf('})();');
    return t.slice(0,i)+"window.__race={get race(){return race;},props,update,followElimination(){sw=926;sh=428;renderDelta=1/60;const {halfW,halfH}=raceCamera();return {x:camX,y:camY,halfW,halfH};},make(track,mode,cfg,car){selectedCar=car;selectedTrackId=track;const k=mode==='elimination'?'elimination':'race';TTRModeConfigs[k]={...TTRModeDefaults[k],racers:String(cfg.n),difficulty:String(cfg.diff)};initRaceR39Base(mode,null,true);return race;}};\n"+t.slice(i);};
  const names='const '+['Math','Number','Object','Array','Map','Set','WeakMap','JSON','performance'].map(n=>n+'=globalThis.'+n).join()+';';
  return scripts=[new vm.Script(text(all[0]),{filename:all[0]}),new vm.Script(names),new vm.Script(CAMERA),...all.slice(1,end+1).map(n=>new vm.Script(text(n),{filename:n}))];
}
function localRace({track='bagno-sprint',mode='race',n=8,diff=1.13,car=0,seed=1}={}){
  const {browser}=require(path.join(ROOT,'race/r45-pageless.cjs')),page=browser({w:926,h:428});page.TTR_PAGELESS=true;for(const s of engine())s.runInContext(page,{timeout:30000});
  vm.runInContext(`{let s=${(seed*7919+1000)>>>0};Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}`,page);
  page.TTR_PAGELESS=false;page.TTR_R10_BALANCE=page.TTR_R11_CAREER=page.TTR_R11_TRIAL=true;
  const g=page.__race,race=g.make(track,mode,{n,diff},car);if(!race)throw Error('no race');race.cameraIntro=0;race.intro3d=0;
  // whoever plays is driven here: like the CPU, or as `steer` says
  const drive=(c=race.player,ahead=80)=>{const u=page.TTRPilota3D.guida(c,race,{steer:0,gas:true});if(u)return {steer:u.steer,gas:u.gas,brake:!!u.pedal};
    const D={'market-rush':page.TTRMarketTrack,'sofa-loop':page.TTRSofaTrack,'playroom-panic':page.TTRSeason.get('playroom-panic')?.track,'laundry-slide':page.TTRSeason.get('laundry-slide')?.track,'terrazza-veloce':page.TTRSeason.get('terrazza-veloce')?.track,'lab-finale':page.TTRSeason.get('lab-finale')?.track}[track]||page.TTRBathTrack,p=c.routeStableP??c.p,m=c.onBridge?D.shortcutPoint(Math.min(1,D.shortcutNearest(c).t+.09)):D.point((p+ahead/D.length)%1),e=Math.atan2(m.y-c.y,m.x-c.x)-c.a;
    return {steer:Math.max(-1,Math.min(1,Math.atan2(Math.sin(e),Math.cos(e))*2.6)),gas:true,brake:false};};
  let seen=null; // what the phone shows in Elimination
  return {page,race,props:g.props,drive,step(k=1,input=null){for(let i=0;i<k&&!race.finished;i++){race.r39={input:input||drive()};g.update(1/60,false);if(race.mode==='elimination')seen=g.followElimination();}return race;},view:()=>seen};
}
// The kerb file of the race (site/js/70a-cordoli-bagno.js) is written by the scene: `node test-fixtures/bagno-r29.cjs --write` after moving anything.
function kerbFile(w=world()){
  const {pista:B,cordoli}=scene(w).B,px=v=>Math.round(v*45),n2=v=>Math.round(v*100),round=l=>l.map(o=>[px(o.x),px(o.z),px(o.r)]);
  const lines=l=>{const o=[];let r='';for(const q of l){const s=`[${q.join(',')}],`;if((r+s).length>150){o.push(r);r='';}r+=s;}o.push(r.replace(/,$/,''));return o.join('\n  ');};
  const pezzi=cordoli.posaCordoli().pezzi,porta=pezzi.flatMap((o,i)=>o.porta?[i]:[]);
  const c=l=>'['+l.map(px).join(',')+']',strip=q=>`{ da: ${px(q.da)}, a: ${px(q.a)}, alto: ${c(q.alto)}, mezza: ${px(q.mezza)}, x: ${c(q.x)}${q.passo?`, passo: ${+(q.passo*45).toFixed(1)}`:''} }`;
  const more={strada:`[\n  ${lines(B.STRADA.map(o=>[px(o.x),px(o.z),px(o.r),o.lato,`'${o.suono}'`]))}]`,pila:c([B.VASO.x,B.VASO.z,B.VASO.r]),resta:c([B.CORICATO.x,B.CORICATO.z,B.CORICATO.r]),
    piano:c([B.PIANO.x0,B.PIANO.z0,B.PIANO.x1,B.PIANO.z1]),filo:px(B.FILO),vasca:c([B.VA.x,B.VA.z,B.VA.mx,B.VA.mz,B.VA.r]),catino:c([B.CATINO.x,B.CATINO.z,B.PANCIA.rx,B.PANCIA.rz]),
    passaggi:`{\n    telo: ${strip(B.PASSAGGI.telo)},\n    pedana: ${strip(B.PASSAGGI.pedana)} }`,acqua:c([B.ACQUA.x,B.ACQUA.z,B.ACQUA.rx,B.ACQUA.rz]),
    schiuma:`[${[B.CAPI[0],...B.RIVE,B.CAPI[1]].map(v=>+v.toFixed(3)).join(',')}]`};
  return `/* Le misure del Bagno in 3D per la regola di gara, in pixel. Le scrive la scena (assets/palco3d/bagno.js): non modificare a mano, ma con
 * \`node test-fixtures/bagno-r29.cjs --write\`. Pezzi di cordolo [x, y, normale*100], quali di loro spariscono quando si apre la scorciatoia, che cosa la
 * tiene chiusa e gli oggetti fuori strada [x, y, raggio], quelli in mezzo alla strada [x, y, raggio, da che lato si passa: 1 a destra, che rumore fanno]; il
 * ripiano [x0, y0, x1, y1] e il filo dove comincia il bordo della vasca; la vasca, un rettangolo tondo [centro, mezze misure, raggio degli angoli]; la pancia
 * del catino e l'acqua [centro, raggi]; i due passaggi fra i piani, dove sono alti e dove sta il loro mezzo a passi uguali; i capi e le rive della schiuma.
 * \`verify-bagno-r51-scene.cjs\` controlla che le due copie siano uguali. */
(window.TTRCordoli3D ??= {})['bagno-sprint'] = {
  pezzi: [
  ${lines(pezzi.map(o=>[px(o.x),px(o.z),n2(o.nx),n2(o.nz)]))}],
  porta: [${porta.join(',')}],
  cancello: [${lines(round(B.SBARRA))}],
  oggetti: [${lines(round(B.OGGETTI))}],
${Object.entries(more).map(([k,v])=>`  ${k}: ${v},\n`).join('')}};
`;
}
// The scene as it is drawn: real three.js, real geometry, no graphics card. `seen(x,z,below)` is the height of the topmost triangle at a point.
function built(file='bagno.js',id='bagno-sprint',skip=()=>false){
  const {browser}=require(path.join(ROOT,'race/r45-pageless.cjs')),E=require(path.join(ROOT,'race/r45-bagno-r11-online-lab.cjs')),page=browser({w:926,h:428});
  page.TTR_PAGELESS=true;page.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(page,{timeout:20000});
  for(const f of ['attrezzi.js',file])vm.runInContext(read('assets/palco3d/'+f),page,{filename:f});
  const anchor='hgInstall(Ps);const ggLegacyScenes=';
  vm.runInContext(once(read('assets/palco3d/palco3d.js'),anchor,`window.__stage={three:ttrTre,prepare:Sm,wheels:wm,ground:Em,tilt:Am,lift:Cm,scenes:Ps};${anchor}`),page,{filename:'palco3d.js',timeout:30000});
  const Z=page.__stage;page.document.createElement=()=>nothing;page.matchMedia=()=>({matches:false});
  const S=page.TTRScene3D[id](Z.three,page.TTRAttrezzi3D(Z.three)),h=Z.prepare(nothing,S);h.strada=S.scena.strada;S.scena.costruisci(h);h.chiudi();h.S.updateMatrixWorld(true);
  const CELL=.5,grid=new Map(),key=(i,j)=>i*4096+j,v=new Z.three.Vector3();let triangles=0,meshes=0;
  const look=()=>{grid.clear();triangles=meshes=0;h.S.updateMatrixWorld(true);h.S.traverse(o=>{if(!o.isMesh)return;meshes++;const p=o.geometry.attributes.position,ix=o.geometry.index,n=ix?ix.count:p.count;triangles+=n/3*(o.isInstancedMesh?o.count:1);
    let q=o;while(q){if(q.visible===false)return;q=q.parent;}if(o.isInstancedMesh||skip(o)||!/Standard|Physical/.test(o.material.type)||o.material.transparent&&o.material.opacity<.5)return;
    const A=Array.from({length:p.count},(_,i)=>{v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);return [v.x,v.y,v.z];}),at=i=>A[ix?ix.getX(i):i];
    for(let i=0;i<n;i+=3){const a=at(i),b=at(i+1),c=at(i+2),x0=Math.min(a[0],b[0],c[0]),x1=Math.max(a[0],b[0],c[0]),z0=Math.min(a[2],b[2],c[2]),z1=Math.max(a[2],b[2],c[2]);if(x1-x0<1e-5||z1-z0<1e-5||x1-x0>30)continue;
      for(let g=Math.floor(x0/CELL);g<=Math.floor(x1/CELL);g++)for(let j=Math.floor(z0/CELL);j<=Math.floor(z1/CELL);j++){const k=key(g+50,j+50);(grid.get(k)||grid.set(k,[]).get(k)).push([a,b,c]);}}});};look();
  const seen=(x,z,below=1e9)=>{let best=-1e9;for(const [a,b,c] of grid.get(key(Math.floor(x/CELL)+50,Math.floor(z/CELL)+50))||[]){const d=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(d)<1e-12)continue;
    const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/d,w=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/d,t=1-u-w;if(u<-1e-6||w<-1e-6||t<-1e-6)continue;const y=u*a[1]+w*b[1]+t*c[1];if(y>best&&y<below)best=y;}return best;};
  const model=n=>{const b=fs.readFileSync(path.join(SITE,`assets/palco3d/auto/${n}.bin`)),k=b.readUInt32LE(4),p=new Float32Array(k*3);for(let i=0;i<k;i++)for(let j=0;j<3;j++)p[i*3+j]=b.readInt16LE(20+i*16+j*2)/8192;return Z.wheels(p);};
  // the four wheels of a car that stands at (x,z) turned by `a`: where each touches and at what height
  const stand=(four,x,z,a,ground)=>{const {bec,rol}=Z.tilt(four,Z.ground(four,x,z,a,ground)),h0=ground(x,z),up=Z.lift(four,x,h0,z,a,rol,bec,ground),cs=Math.cos(a),sn=Math.sin(a);
    return four.map(({a:f,b:g})=>{const u=f*Math.cos(bec),w=f*Math.sin(bec)*Math.sin(rol)+g*Math.cos(rol);return {x:x+cs*u-sn*w,z:z+sn*u+cs*w,y:h0+up+f*Math.sin(bec)*Math.cos(rol)-g*Math.sin(rol),h0};});};
  return {page,S,W:h,stage:Z,seen,look,model,stand,triangles:Math.round(triangles),meshes};
}
module.exports={ROOT,SITE,read,world,scene,localRace,kerbFile,built};
if(require.main===module&&process.argv.includes('--write')){fs.writeFileSync(path.join(SITE,'js/70a-cordoli-bagno.js'),kerbFile());console.log('written');}
