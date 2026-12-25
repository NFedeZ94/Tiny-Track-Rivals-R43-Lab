'use strict';
// Run with Node22, fully local. Expose actual authoritative race/props through an existing
// factory seam for controlled fixtures; no diagnostic hooks shipped into the game.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const Engine=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
const scripts=Engine.loadScripts();
function open(track,enabled,elim=false){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 for(const script of scripts)script.runInContext(page);
 const orig=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...orig,create(...args){page.qaRace=args[0];page.qaProps=args[1];return orig.create(...args)}};
 page.__TTRServer.start({track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],elimination:elim,clawSurfaceV1:enabled});
 page.__TTRServer.loaded();page.__TTRServer.step(420);return page;
}
const fields={done:false,eliminated:false,onBridge:false,deskExitRamp:false,bridgeFalling:0,tableFalling:0,boxTransit:0,jump:0,bridgeTakeoff:false,claw:0,clawTarget:null,speed:80,respawnGrace:0};
function fixture(p){
 const r=p.qaRace;assert.equal(r.countdown<=0,true);
 p.qaProps.length=0;
 const a=r.cars[0],b=r.cars[1],c=r.cars[2],d=r.cars[3];
 Object.assign(a,fields,{x:500,y:500,a:0,p:.5,routeStableP:.5,item:'claw'});
 Object.assign(b,fields,{x:600,y:500,a:0,p:.5,routeStableP:.5,item:null});
 Object.assign(c,fields,{x:1500,y:500,a:0,p:.5,routeStableP:.5,item:null,done:true});
 Object.assign(d,fields,{x:1500,y:600,a:0,p:.5,routeStableP:.5,item:null,done:true});
 return {a,b,c,d};
}
test('real 3D authority: exact normal target and all geometric rejects, no consumption or force rebalance',()=>{
 for(const t of ['colazione-turbo','box-di-biliardo','desk-drift'])for(const enabled of [false,true]){
  const p=open(t,enabled),api=p.__TTRServer,r=p.qaRace;
  assert.equal(r.clawSurfaceV1,enabled);
  let {a,b}=fixture(p);
  let ack=api.item(0,'claw');assert.equal(ack.reason,'used');assert.equal(ack.clawCheck.eligible,1);assert.equal(a.claw,1.28);assert.equal(a.clawTarget.id,1);assert.equal(a.item,null);assert.equal(ack.clawCheck.finished,2);
  ({a,b}=fixture(p));b.x=663;ack=api.item(0,'claw');assert.equal(ack.reason,'no_target');assert.equal(ack.clawCheck.distance,1);assert.equal(a.item,null);
  ({a,b}=fixture(p));b.y=550;ack=api.item(0,'claw');assert.equal(ack.reason,'no_target');assert.equal(ack.clawCheck.angle,1);
  ({a,b}=fixture(p));p.qaProps.push({x:550,y:500,r:18,solid:true});ack=api.item(0,'claw');assert.equal(ack.reason,'no_target');assert.equal(ack.clawCheck.blocked,1);
  // A second miss during an existing lock must not be reported as a successful new attachment.
  ({a,b}=fixture(p));a.claw=.6;a.clawTarget=b;b.x=800;ack=api.item(0,'claw');assert.equal(ack.reason,'no_target');assert.equal(a.claw,.6);assert.equal(a.item,null);
 }
});
test('ordinary upgraded 3D room rejects previously acknowledged ghost locks on unsafe surfaces',()=>{
 for(const t of ['colazione-turbo','box-di-biliardo','desk-drift'])for(const elim of [false,true]){
  const old=open(t,false,elim),next=open(t,true,elim);
  for(const [which,patch] of [['target',{jump:.3}],['user',{jump:.3}],['target',{tableFalling:1}],['user',{tableFalling:1}],['target',{onBridge:true}],['target',{bridgeFalling:.3}],['target',{bridgeTakeoff:true}]]){
   for(const [p,enabled] of [[old,false],[next,true]]){
    const {a,b}=fixture(p);Object.assign(which==='user'?a:b,patch);const q=p.__TTRServer.item(0,'claw');
    // Desk already protects jump, elevated ruler and bridge fall. The old 2D elimination path also
    // uses layer rules. Only assert the newly negotiated protection and known old false success.
    if(enabled){assert.equal(q.reason,'no_target',t+' '+which+' '+JSON.stringify(patch));assert.equal(q.clawCheck.layer,1);assert.equal(a.claw,0);}
    else if(!elim&&t!=='desk-drift'){assert.equal(q.reason,'used');assert.equal(a.claw,1.28);}
   }
  }
  // With the flag active there must be no accidental rejection on an otherwise legal flat target.
  fixture(next);assert.equal(next.__TTRServer.item(0,'claw').reason,'used');
 }
});
test('exact client ACK handler produces one correct sound, even through duplicate and legacy miss acknowledgements',()=>{
 for(const dir of ['site','site/lab-r22d']){
  const text=fs.readFileSync(path.join(__dirname,dir,'js/06-game-legacy.js'),'utf8');
  const line=text.split('\n').find(x=>x.startsWith(" if(d.type==='action_ack')"));assert(line);
  const receipts=[],sounds=[],scope={SND:{sfx:k=>sounds.push(k)},onlineTrace:(k,p)=>receipts.push(p),onlineItemPending:{id:5}};
  vm.runInNewContext('function receive(d){'+line+'}\nthis.receive=receive;',scope);
  scope.receive({id:5,type:'action_ack',ok:true,item:'claw',reason:'no_target',clawCheck:{angle:1}});
  scope.receive({id:5,type:'action_ack',ok:true,item:'claw',reason:'no_target'});
  assert.deepEqual(sounds,['clawFail']);assert.equal(receipts[0].clawCheck.angle,1);
  scope.onlineItemPending={id:6};scope.receive({id:6,type:'action_ack',ok:true,item:'claw',reason:'used'});scope.receive({id:6,type:'action_ack',ok:true,item:'claw',reason:'used'});
  assert.deepEqual(sounds,['clawFail','claw']);
  assert(!text.includes("else if(r.uc>prior.uc)SND.sfx('claw');"));
  assert(text.includes("if(r.uc>prior.uc&&r.cl>0&&Number.isInteger(r.ct)&&(r.ct!==prior.ct||!(prior.cl>0)||r.cl>prior.cl))cue='claw';"));
 }
});
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
 const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}
async function room(mixed){
 const svc=createService({allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('palco3d_claw_surface_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,...(capable?{palco3dClawSurface:1}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track:'colazione-turbo'});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track==='colazione-turbo'&&x.palco3d===1&&(x.clawSurfaceV1===1)===!mixed));
  a.send({type:'loaded',track:'colazione-turbo'});b.send({type:'loaded',track:'colazione-turbo'});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);assert.equal((await a.wait('snapshot',d=>d.state.tick>0)).state.cars.length,4);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});assert.equal((await newp.wait('resumed')).clawSurfaceV1,1);}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
test('actual binary WebSocket peers opt into ordinary 3D surface rule, incompatible resume preserves seat',()=>room(false));
test('actual mixed cached peers keep established rule for whole 3D race',()=>room(true));
test('ranked and non-rewarded event rooms preserve old claw rule even if all participants advertise flag',()=>{
 const make=require('./race/service/palco.cjs');const engine={VERSION:1,TRACKS:['colazione-turbo'],makeFactory:()=>c=>c};
 const palco=make({enabled:true,engine});const p={palco3d:1,palco3dClawSurface:1,palco3dRanked:1,palco3dEvent:1};
 for(const extras of [{ranked:true},{event:{rewarded:false}},{event:{rewarded:true}},{career:true}]){
  const r={...extras,track:'colazione-turbo',players:new Map([[0,p]])};
  palco.start(r,{},()=>({}));assert.equal(r.clawSurfaceV1,false);assert.equal(palco.told(r).clawSurfaceV1,undefined);
 }
});
