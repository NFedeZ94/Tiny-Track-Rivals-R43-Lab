'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),path=require('node:path');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs'),{localRace}=require('./test-fixtures/bagno-r29.cjs');
const K0=()=>{const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});p.TTRGardenSelectV21(true);return p;};
const rocks=r=>r.regole3d.oggetti.filter(o=>o.r23FixedRock);
const plain=x=>JSON.parse(JSON.stringify(x));
test('new geometry restores five static rocks idempotently; two clear continuous lanes and no branch/other object overlap',()=>{
 const p=K0(),G=p.Garden,T=p.TTRGardenTrack,U=p.TTRGardenPilot,K=p.TTRCore,old=U.fixedRocks,fresh=U.fixedRocksR42;
 A.equal(old.length,4);A.equal(fresh.length,5);A.deepEqual(plain(fresh.slice(1,4)),plain(old.slice(1)));A.notEqual(old[0].x,fresh[0].x);
 const props=[...T.props,...T.movable].map(o=>({...o})),r={trackId:T.id,r23GardenV1:true,r42GardenRocksV1:true};r.regole3d=p.TTRRegole3D.crea(r,props);U.create(r,props);A.equal(rocks(r).length,5);
 for(const [idx,phase] of [[0,(G.shortcuts[1].exit+.946)/2],[4,.787]]){const o=fresh[idx],n=G.main.nearest(o);A.ok(Math.abs(n.p-phase)<.0001);A.ok(n.distance>69.9&&n.distance<70.1);A.equal(o.r,23);A.equal(o.solid,true);A.equal(o.movable,false);A.ok(G.half+n.distance-o.r>154);
  A.ok(T.movable.every(q=>G.dist(q,o)>q.r+o.r+20));A.ok(G.props.every(q=>G.dist(q,o)>q.r+o.r+20));A.ok(G.shortcuts.every(b=>b.nearest(o).distance>b.halfAt(b.nearest(o).p)+o.r+20));A.ok(G.v21.SASSI.every(q=>Math.hypot(o.x-q.x*45,o.y-q.z*45)>o.r+13));
  for(const id of ['behemoth','campanella','cava']){const f=K.vehicleFootprint(K.profiles.find(q=>q.id===id),true,true);for(let t=phase-.012;t<=phase+.012;t+=.0005)for(const side of [-64,-10]){const c={...G.offset(t,side),...f};
   A.ok(!K.circleRotatedRect(o,c,o.r+3),'clear lane near '+idx+' '+id);
   A.ok(p.TTRRaceGrid.gridCorners(c,c.length+4,c.width+4).every(q=>G.main.nearest(q).distance<G.half),'inside roadway '+idx+' '+id);
  }}
  const c={x:o.x-Math.cos(o.a)*25,y:o.y-Math.sin(o.a)*25,a:o.a,width:32,length:45,speed:210,physicsModern:true,profile:{mass:1,stabilityFactor:1}},before={x:o.x,y:o.y};
  const object={...o};A.ok(p.TTRGardenRules.hitObject(c,object,(c,q)=>K.resolvePropContact(c,q,{fixed:true})));A.deepEqual({x:object.x,y:object.y},before);
 }
 A.ok(G.shortcuts[1].entry<.787&&.787<G.shortcuts[1].exit);A.ok(G.main.nearest(fresh[0]).p>G.shortcuts[1].exit);A.ok(G.v21.BAGNATO.every(q=>G.dist(fresh[0],{x:q.x*45,y:q.z*45})>q.r*45+23));
});
test('real local Quick Race and Elimination instantiate the five-rock variant',()=>{for(const mode of ['race','elimination']){const x=localRace({track:'giardino-mini-gp',mode,n:8,car:19});A.equal(x.race.r42GardenRocksV1,true);A.equal(rocks(x.race).length,5);x.step(20,{steer:0,gas:true});A.equal(rocks(x.race).length,5);}});
test('Career R42 and local Trial R42 new layout; historic Career R41 and Trial R23 still four',()=>{
 const C=require('./race/r45-career-replay.cjs'),T=require('./race/r45-trial-replay.cjs');const e=C.event(5),config={...e,car:'scatto',view:{w:926,h:428},grid:4};
 for(const [scene,n] of [[C.R41,4],[C.R42,5],[C.NOW,5]]){const g=C.open({config:{...config,scene},seed:7});A.ok(g);A.equal(rocks(g.race()).length,n);g.run([[60,0,0,0]]);}
 for(const [version,n] of [['r45-trial-r23-polish-v1',4],['r45-trial-r42-garden-rocks-v1',5]]){const g=T.open('giardino-mini-gp','scatto',undefined,version);A.ok(g);A.equal(rocks(g.race()).length,n);g.run([[60,0,0,0]]);}
});
function host(enabled,elimination,car){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.__clock=p.__tick=0;p.performance={now:()=>p.__clock,mark(){},measure(){}};for(const s of E.loadScripts())s.runInContext(p);const orig=p.TTREnvironmentEvents;p.TTREnvironmentEvents={...orig,create(...args){p.qaRace=args[0];return orig.create(...args)}};p.__TTRServer.start({track:'giardino-mini-gp',capacity:8,members:Array.from({length:8},(_,slot)=>({slot,car})),gridSlots:[0,1,2,3,4,5,6,7],r18Private:true,r11ExtraLab:true,chatTracksV1:true,r23SceneV1:true,balanceV1:true,r18ElimLab:elimination,elimination,rankPickupV1:true,rankPickupV2:enabled,shieldV1:true});p.__TTRServer.loaded();return p;}
test('real private authoritative race and elimination, three all-heavy grids, old-client fallback',()=>{
 for(const elimination of [false,true])for(const car of [19,20,21]){const p=host(true,elimination,car),r=p.qaRace;A.equal(r.r42GardenRocksV1,true);A.equal(rocks(r).length,5);const layout=p.__TTRServer.initialGrid(),sizes=p.__TTRServer.footprints();
  A.equal(layout.cars.length,8);for(const q of layout.cars){const f=sizes[q.slot];A.ok(rocks(r).every(o=>!p.TTRCore.circleRotatedRect(o,{...q,...f},o.r+6)));}p.__TTRServer.step(60);
  A.equal(rocks(r).length,5);console.log('heavy grid',car,elimination,layout.info.gridEnvelope,Math.min(...layout.cars.map(c=>Math.hypot(c.x-rocks(r)[0].x,c.y-rocks(r)[0].y))));
 }
 for(const elimination of [false,true]){const p=host(false,elimination,0);A.equal(p.qaRace.r42GardenRocksV1,false);A.equal(rocks(p.qaRace).length,4);}
});
test('native 3D meshes use exact authority centers and old and new visibility are mutually exclusive',()=>{
 const p=K0();let script=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),anchor='window.TTRPalco3D=';
 script=script.replace(anchor,`window.gdRockGeometry=()=>{const D=gdChatScene,S=new eo,mat={opaco:new we({vertexColors:true}),lucido:new we({vertexColors:true}),cromo:new we({vertexColors:true}),luce:new je({vertexColors:true})};let W={S,C:D,mat,FO:new ze,FL:new ze,FC:new ze,FN:new ze,sfTondo:bd('tondo')};W.metti=(g,m)=>{const a=new xe(g,m);S.add(a);return a};W.serie=(a,b)=>{let out=[],i=Math.round(D.T.sDi(a)/D.T.LUNG*D.T.N),j=Math.round(D.T.sDi(b)/D.T.LUNG*D.T.N);if(b<=a)j+=D.T.N;for(;i<=j;i++)out.push(i);return out};D.scena.costruisci(W);const rocks=W.r23GardenRocks,newRocks=W.r42GardenRocks,g={t:1,apri:[0,0],acqua:0,oscilla:0,mobili:GardenV21.v21.mobili().map(o=>({...o,gx:0,gz:0})),cars:[]};D.scena.anima(W,g,1/60,1,{corpi:[]});const before=[rocks.visible,newRocks.visible];g.r23GardenV1=true;D.scena.anima(W,g,1/60,1,{corpi:[]});const legacy=[rocks.visible,newRocks.visible];g.r42GardenRocksV1=true;D.scena.anima(W,g,1/60,1,{corpi:[]});return {before,legacy,now:[rocks.visible,newRocks.visible],count:newRocks.count,matrices:Array.from(newRocks.instanceMatrix.array)};};${anchor}`);
 new vm.Script(script).runInContext(p,{timeout:30000});const a=plain(vm.runInContext('gdRockGeometry()',p,{timeout:30000}));A.deepEqual(a.before,[false,false]);A.deepEqual(a.legacy,[true,false]);A.deepEqual(a.now,[false,true]);A.equal(a.count,5);
 for(let i=0;i<a.count;i++){const o=p.TTRGardenPilot.fixedRocksR42[i],m=a.matrices.slice(i*16,i*16+16);A.ok(Math.abs(m[12]*45-o.x)<.001);A.ok(Math.abs(m[14]*45-o.y)<.001);A.ok(Math.abs(Math.hypot(m[0],m[1],m[2])*45-o.r)<.001);}
});
test('every historical replay source still matches its existing manifest',()=>{
 const R=require('./race/replay-source.cjs');let n=0;
 for(const d of fs.readdirSync('race').filter(x=>x.startsWith('replay-'))){const file=path.join('race',d,'manifest.json');if(!fs.existsSync(file))continue;const m=JSON.parse(fs.readFileSync(file));for(const [f,h] of Object.entries(m.sha256)){let source;try{source=R.read(f,d.slice(7)==='rc34'?'r11':d.slice(7));}catch(e){if(d==='replay-rc34'&&m.sha256[f]===undefined)continue;throw e;}A.equal(crypto.createHash('sha256').update(source).digest('hex'),h);n++;}}
 console.log(n+' hash verificati');
});
