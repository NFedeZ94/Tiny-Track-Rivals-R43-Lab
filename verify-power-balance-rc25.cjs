'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
for(const [file,track] of [['engine.cjs','market-rush'],['r45-palco-engine.cjs','colazione-turbo']])test('RC25 real authoritative balance '+file,()=>{
 const E=require('./race/'+file),scripts=E.loadScripts();
 // Hook only in test VM: capture the real race and props through the factory seam before actual core initialization.
 // vm.Script filename isn't public, so inject after powerup module via matching known load order.
 // Adapter exposes actual API at the end of the last script. Wrap TTRRacePowerups once after it is loaded.
 const wrap=new vm.Script(`if(window.TTRRacePowerups&&!globalThis.__clawWrapped){globalThis.__clawWrapped=true;let orig=window.TTRRacePowerups;window.TTRRacePowerups={...orig,create(d){globalThis.__clawFixture=d;return orig.create(d)}}}`);
 const all=scripts.flatMap(s=>[s,wrap]);
 all.push(new vm.Script(`{
 const orig=window.__TTRServer;window.__TTRServer={...orig,item(slot,kind){
 const d=globalThis.__clawFixture,r=d.getRace(),a=r.cars[slot],b=r.cars[1-slot];
 if(kind==='claw'){
 d.props.length=0;Object.assign(a,{x:500,y:500,a:0,p:.5,routeStableP:.5,item:'claw',claw:0,clawTarget:null,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false});
 Object.assign(b,{x:675,y:500,a:0,p:.5,routeStableP:.5,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false});
 }else if(kind==='turbo')a.item='turbo';return orig.item(slot,kind);
 } };
 }`));
 const make=E.makeFactory(all);
 for(const enabled of [false,true])for(const event of [false,true]){
 const sim=make({track,capacity:2,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[0,1],powerBalanceV1:enabled,clawSurfaceV1:true,...(event?{event:{forcedCar:0,pure:false},members:[{slot:0,car:0},{slot:1,car:0}]}:{})});
 sim.loaded();sim.step(420);assert.equal(sim.item(0,'turbo').ok,true);assert.equal(sim.state().cars[0].bo,event?1.05:enabled?1.35:1.20);
 const ack=sim.item(0,'claw');assert.equal(ack.reason,enabled&&!event?'used':'no_target');assert.equal(sim.state().cars[0].cl,enabled&&!event?1.28:0);
 }
});
test('generic capability applies to both engines and excludes ranked/events/career; mixed cached players stay legacy',()=>{
 const create=require('./race/service/palco.cjs');for(const enabled of [false,true]){
 const engine={VERSION:1,TRACKS:['colazione-turbo'],makeFactory:()=>c=>c};
 const p=create({enabled,engine});assert(p.feature().includes('power_balance_v1'));
 for(const mixed of [false,true])for(const extras of [{},{ranked:true},{event:{}},{career:true}]){
 const r={...extras,track:'colazione-turbo',players:new Map([[0,{palco3d:1,powerBalance:1,palco3dRanked:1,palco3dEvent:1}],[1,{palco3d:1,powerBalance:mixed?0:1,palco3dRanked:1,palco3dEvent:1}]])};
 const c=p.start(r,{},x=>x),want=!mixed&&Object.keys(extras).length===0;
 assert.equal(c.powerBalanceV1,want);assert.equal(p.told(r).powerBalanceV1,want?1:undefined);
 }
 }
});

const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
 const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}
async function room(mixed,three){
 const svc=createService({allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('power_balance_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...(three?{palco3d:1}:{}),...(capable?{powerBalance:1}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track:three?'colazione-turbo':'market-rush'});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track===(three?'colazione-turbo':'market-rush')&&(x.palco3d===1)===three&&(x.powerBalanceV1===1)===!mixed));
  a.send({type:'loaded',track:three?'colazione-turbo':'market-rush'});b.send({type:'loaded',track:three?'colazione-turbo':'market-rush'});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);assert.equal((await a.wait('snapshot',d=>d.state.tick>0)).state.cars.length,4);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});assert.equal((await newp.wait('resumed')).powerBalanceV1,1);}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}

for(const three of [false,true])for(const mixed of [false,true])test('actual binary WS negotiation '+(three?'3D':'2D')+' '+(mixed?'mixed':'upgraded'),()=>room(mixed,three));
