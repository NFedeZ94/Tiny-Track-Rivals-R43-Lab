'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const Engine=require('./race/r45-palco-engine.cjs'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);
  if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
  const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);
 };
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}

async function room(track,mixed,elim){
 const svc=createService({allowNoOrigin:true,eliminationEnabled:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('palco3d_fixed_curbs_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,palco3dElimination:1,...(capable?{palco3dFixedCurbs:1}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track,...(elim?{mode:'elimination'}:{})});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track===track&&x.palco3d===1&&(x.fixedCurbsV1===1)===!mixed));
  a.send({type:'loaded',track});b.send({type:'loaded',track});
  await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
  const first=(await a.wait('snapshot',d=>d.state.tick>0)).state;
  const other=(await b.wait('snapshot',d=>d.state.tick===first.tick)).state;assert.deepEqual(first,other);
  a.send({type:'input',seq:7,steer:.25,gas:true,brake:false});
  await a.wait('snapshot',d=>d.state.inputAcks[j.slot]===7);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');assert.equal(resumed.fixedCurbsV1,1);await newp.wait('snapshot');}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
for(const [track,elim] of [['colazione-turbo',false],['box-di-biliardo',true],['desk-drift',false]])test(track+' upgraded WebSocket room'+(elim?' elimination':''),()=>room(track,false,elim));
test('RC24 mixed cached 3D clients keep legacy curbs throughout room',()=>room('desk-drift',true,false));

const {browser}=require('./race/r45-pageless.cjs'), vm=require('node:vm');
const scripts=Engine.loadScripts();
function opened(track,enabled=true,elimination=false){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 for(const script of scripts)script.runInContext(page);
 const E=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...E,create(...args){page.qaRace=args[0];return E.create(...args)}};
 page.__TTRServer.start({track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],elimination,fixedCurbsV1:enabled});
 assert.equal(page.qaRace.fixedCurbsV1,enabled);
 return page;
}
const silent={sfx(){}};
const place=(c,q,brush=false)=>{
 const [x,y,nx,ny]=q;
 Object.assign(c,{x,y,a:Math.atan2(ny,nx)+(brush?Math.PI/2:0),speed:220,
  jump:0,onBridge:false,bridgeFalling:0,tableFalling:0,respawnGrace:0,done:false,
  hitVX:0,hitVY:0,skidVX:0,skidVY:0,hitYaw:0,dynamicSlowFactor:1,dynamicSlowTime:0,tocca3d:null});
};
test('All authored 3D curb positions stay physical for following vehicles and re-entry; one contact until geometric separation',()=>{
 let checks=0;
 for(const track of Engine.TRACKS.slice(0,3))for(const elim of [false,true]){
  const p=opened(track,true,elim),r=p.qaRace,R=r.regole3d,reg=p.TTRRegole3D,[a,b]=r.cars;
  const before=JSON.stringify(R.pezzi);
  for(const [n,q] of R.pezzi.entries()){
    r.time=10;place(a,q);R.colpi.length=0;
    reg.cordolo(a,r,silent);
    assert(R.colpi.some(c=>c.auto===0&&c.pezzo===n&&!c.struscia),track+' piece '+n+' hard hit missing');
    assert(a.speed<220&&a.dynamicSlowFactor<1);
    const count=R.colpi.length;
    r.time+=1/60;reg.cordolo(a,r,silent);assert.equal(R.colpi.length,count,'continuous contact must not retrigger');
    place(b,q);r.time+=1/60;reg.cordolo(b,r,silent);
    assert(R.colpi.some(c=>c.auto===1&&c.pezzo===n&&!c.struscia),'piece ghosted for next car');
    assert(b.speed<220&&b.dynamicSlowFactor<1);
    assert.equal(R.via[n],-1);
    a.x=99999;a.y=99999;reg.cordolo(a,r,silent);assert.equal(a.tocca3d,null);
    place(a,q);r.time+=1/60;R.colpi.length=0;reg.cordolo(a,r,silent);
    assert(R.colpi.some(c=>c.auto===0&&c.pezzo===n),'re-entry missing');
    assert.equal(R.via[n],-1);
    // Tangential scrape from an independent car, no obstacle translation.
    place(b,q,true);R.colpi.length=0;reg.cordolo(b,r,silent);
    assert(R.colpi.some(c=>c.auto===1&&c.pezzo===n&&c.struscia),'scrape missing');
    assert(b.dynamicSlowFactor<1);assert.equal(R.via[n],-1);checks++;
  }
  assert.equal(JSON.stringify(R.pezzi),before,'fixed curb coordinates mutated');
  assert(R.via.every(v=>v===-1));
  assert.deepEqual(Array.from(r.cars,c=>c.profile.id).length,4);
 }
 console.log('Fixed positions hard hit + following hit + reentry + scrape:',checks);
 assert(checks>1000);
});
test('Gate opening remains intentional and air/bridge/existing protections skip contacts; legacy mixed room keeps old response',()=>{
 for(const track of Engine.TRACKS.slice(0,3)){
  const legacy=opened(track,false),l=legacy.qaRace,reg=legacy.TTRRegole3D,[a,b]=l.cars,q=l.regole3d.pezzi[0];l.time=20;
  place(a,q);reg.cordolo(a,l,silent);assert.equal(l.regole3d.via[0],26);
  place(b,q);l.regole3d.colpi.length=0;reg.cordolo(b,l,silent);assert(!l.regole3d.colpi.some(c=>c.pezzo===0));
  const p=opened(track,true),r=p.qaRace,R=r.regole3d,api=p.TTRRegole3D;
  r.time=20;
  for(const protectedState of [{jump:.1},{onBridge:true},{bridgeFalling:.1},{tableFalling:.1},{respawnGrace:.2},{done:true}]){
   place(r.cars[0],R.pezzi[0]);Object.assign(r.cars[0],protectedState);R.colpi.length=0;api.cordolo(r.cars[0],r,silent);assert.equal(R.colpi.length,0);
  }
  api.apriCarriera(r);assert.equal(R.aperto,true);
  for(let n=0;n<R.pezzi.length;n++)assert.equal(R.via[n],R.porta.includes(n)?1e9:-1);
  for(const n of R.porta){place(r.cars[0],R.pezzi[n]);R.colpi.length=0;api.cordolo(r.cars[0],r,silent);assert(!R.colpi.some(c=>c.pezzo===n),'permanent gate collider remains');}
 }
});
test('Ordinary and cached 3D room negotiation, ranked/event/certified unchanged',()=>{
 const create=require('./race/service/palco.cjs');const engine={VERSION:1,TRACKS:Engine.TRACKS,makeFactory:()=>cfg=>cfg};
 const palco=create({enabled:true,engine}),p={palco3d:1,palco3dFixedCurbs:1,palco3dRanked:1,palco3dEvent:1,palco3dElimination:1};
 const room={track:Engine.TRACKS[0],players:new Map([[0,p],[1,p]])};
 assert.equal(palco.start({...room},{},()=>({})).fixedCurbsV1,true);
 for(const extra of [{ranked:true},{event:{rewarded:false}},{players:new Map([[0,p],[1,{palco3d:1}]])}])assert.equal(palco.start({...room,...extra},{},()=>({})).fixedCurbsV1,false);
 for(const extra of [{career:{}},{event:{rewarded:true}},{track:'garden'}])assert.equal(palco.start({...room,...extra},{},()=>({})).fixedCurbsV1,undefined);
});
test('Embedded prediction/authoritative feedback cannot displace fixed physics curb; legacy unchanged; fixed hit still supplies visual/audio',()=>{
 const src=fs.readFileSync(path.join(__dirname,'site/lab-r22d/js/06-game-legacy.js'),'utf8');
 const start=src.indexOf('function palcoKerb('),end=src.indexOf('// The player\'s own car',start);
 assert(start>=0&&end>start);
 let count=0,time=100;
 const context=vm.createContext({performance:{now:()=>time},SND:{sfx(){count++}},window:{TTRRegole3D:{VIA:6,rumore:()=>1}}});
 vm.runInContext(src.slice(start,end)+';globalThis.hit=palcoKerb;',context);
 const race=fixed=>({fixedCurbsV1:fixed,trackId:'desk-drift',time:4,regole3d:{via:[-1],colpi:[]},palco:{last:{},ahead:[],told:0}});
 for(const fixed of [true,false]){
  context.race=race(fixed);const row=[0,0,0,200,1,0,3,2];time=100;context.hit(row,true);
  assert.equal(context.race.regole3d.via[0],fixed?-1:10);assert.equal(context.race.regole3d.colpi.length,1);assert.equal(count,fixed?1:2);
  // Server confirmation must not double play local contact.
  time=180;context.hit([1,...row.slice(1)],true);assert.equal(context.race.regole3d.colpi.length,1);
  time=200;context.hit([2,1,...row.slice(2)],false);assert.equal(context.race.regole3d.colpi.length,2);
  assert.equal(context.race.regole3d.via[0],fixed?-1:10);
 }
});
test('WebGL renderer fixed curb keeps scene matrices unchanged for hard + tangential hit; scheduled opening still animates its own pieces',()=>{
 const src=fs.readFileSync(path.join(__dirname,'site/assets/palco3d/palco3d.js'),'utf8');
 const a=src.indexOf('var Vm='),b=src.indexOf('function Wm(',a);assert(a>=0&&b>a);
 const updates=[],dust=[];
 const context=vm.createContext({Math,km:6,rs:(...args)=>updates.push(args)});
 vm.runInContext(src.slice(a,b)+';globalThis.HmTest=Hm;globalThis.XmTest=Xm;',context);
 const curb={x:1,y:0,z:2,i:3,nx:1,nz:0,via:false,t:-1,volo:null};
 const ordinary={...curb},gate={...curb,porta:true};
 const scene={sponde:[ordinary,gate],mossi:new Set(),polvere:'#abc'};
 const state={fixedCurbs:true,cars:[{rx:1,rz:2}],cordoli:[{pezzo:0,struscia:false,auto:0,vx:3,vz:2},{pezzo:0,struscia:true,auto:0,vx:1,vz:0},{pezzo:1,struscia:false,auto:0,vx:2,vz:1}]};
 context.HmTest(scene,state,.016,{schizzi:(...a)=>dust.push(a)});
 assert.equal(updates.length,0);assert.equal(scene.mossi.size,0);assert.equal(dust.length,2);
 assert.equal(JSON.stringify(ordinary),JSON.stringify(curb));
 assert.equal(gate.via,false);
 context.XmTest(scene,0,0);assert.equal(gate.via,true);assert(scene.mossi.has(gate));assert(!scene.mossi.has(ordinary));
 state.cordoli=[];context.HmTest(scene,state,.016,{schizzi(){}});
 assert(updates.length>0&&updates.every(u=>u[0]===gate),'only scheduled gate movement allowed');
 // Explicitly historical renderer still animates as old clients expect.
 state.fixedCurbs=false;state.cordoli=[{pezzo:0,struscia:false,auto:0,vx:3,vz:2}];context.HmTest(scene,state,.016,{schizzi(){}});
 assert(scene.mossi.has(ordinary));
});
