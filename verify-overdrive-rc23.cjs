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
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('palco3d_overdrive_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,palco3dElimination:1,...(capable?{palco3dOverdrive:1}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track,...(elim?{mode:'elimination'}:{})});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track===track&&x.palco3d===1&&(x.drivingV2===1)===!mixed));
  a.send({type:'loaded',track});b.send({type:'loaded',track});
  await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
  const first=(await a.wait('snapshot',d=>d.state.tick>0)).state;
  const other=(await b.wait('snapshot',d=>d.state.tick===first.tick)).state;assert.deepEqual(first,other);
  a.send({type:'input',seq:7,steer:.25,gas:true,brake:false});
  await a.wait('snapshot',d=>d.state.inputAcks[j.slot]===7);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');assert.equal(resumed.drivingV2,1);await newp.wait('snapshot');}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
for(const [track,elim] of [['colazione-turbo',false],['box-di-biliardo',true],['desk-drift',false]])test(track+' upgraded WebSocket room'+(elim?' elimination':''),()=>room(track,false,elim));
test('mixed cached 3D clients stay on legacy for the entire room',()=>room('desk-drift',true,false));
test('authoritative simulation enables B for every driver including AI, legacy remains default for old callers',()=>{
 const {browser}=require('./race/r45-pageless.cjs');const scripts=Engine.loadScripts();
 for(const track of Engine.TRACKS)for(const enabled of [false,true])for(const elimination of [false,true]){
  const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
  for(const s of scripts)s.runInContext(page);
  const orig=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...orig,create(...args){page.qaRace=args[0];return orig.create(...args)}};
  page.__TTRServer.start({track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],elimination,drivingV2:enabled});
  assert.equal(page.qaRace.drivingV2,enabled);assert(page.qaRace.cars.every(c=>(c.drivingV2===true)===enabled));
  page.__TTRServer.loaded();page.__TTRServer.step(420);assert.equal(page.__TTRServer.diagnostics().drivingLab,enabled?'rc22-overdrive':'legacy');
  const st=page.__TTRServer.state();assert.equal(st.cars.length,4);assert(st.cars.every(c=>[c.x,c.y,c.a,c.s].every(Number.isFinite)));
 }
});
test('competitive and event rules remain legacy; mixed 3D peers stay legacy',()=>{
 const create=require('./race/service/palco.cjs');const engine={VERSION:1,TRACKS:Engine.TRACKS,makeFactory:()=>cfg=>cfg};
 const palco=create({enabled:true,engine});
 const p={palco3d:1,palco3dOverdrive:1,palco3dRanked:1,palco3dEvent:1,palco3dElimination:1};
 const room={track:Engine.TRACKS[0],players:new Map([[0,p],[1,p]])};
 assert.equal(palco.start({...room},{},()=>({})).drivingV2,true);
 for(const extra of [{ranked:true},{event:{rewarded:false}},{players:new Map([[0,p],[1,{palco3d:1}]])}])assert.equal(palco.start({...room,...extra},{},()=>({})).drivingV2,false);
 for(const extra of [{career:{}},{event:{rewarded:true}},{track:'garden'}])assert.equal(palco.start({...room,...extra},{},()=>({})).drivingV2,undefined);
});
