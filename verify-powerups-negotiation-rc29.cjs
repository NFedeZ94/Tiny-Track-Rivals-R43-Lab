'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
 const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}

const full={multiPickup:1,shield:1,clawCharges:1};
const flags={multiPickup:'multiPickupV1',shield:'shieldV1',clawCharges:'clawChargesV1'};
async function room(three,missing){
 const svc=createService({allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(omit){
   const p=peer(url);peers.push(p);const h=await p.wait('hello');
   for(const f of ['multi_pickup_v1','shield_v1','claw_charges_v1'])assert(h.features.includes(f));
   const caps={...full};for(const k of omit)delete caps[k];
   p.send({type:'snapshot_mode',mode:'binary-v2',...(three?{palco3d:1,palco3dDeskPower:1}:{}),powerBalance:1,clawRange:2,clawPass:1,...caps});return p;
  }
  const a=await connect([]),b=await connect(missing);
  const track=three?'desk-drift':'market-rush';
  a.send({type:'create',name:'QAAlpha',car:0,capacity:8,track});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);
  for(const x of start){assert.equal(x.track,track);assert.equal(x.palco3d===1,three);for(const [cap,f] of Object.entries(flags))assert.equal(x[f]===1,!missing.includes(cap));}
  a.send({type:'loaded',track});b.send({type:'loaded',track});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
  const first=(await a.wait('snapshot',d=>d.state.tick>0)).state;
  assert.equal(first.cars.length,8);assert.ok(Array.isArray(first.pickups));assert.equal(first.pickups.length>4,!missing.includes('multiPickup')); 
  if(missing.includes('shield')){
   a.send({type:'action',action:'item',id:1,expected:'shield'});const ack=await a.wait('action_ack',x=>x.id===1);assert.equal(ack.ok,false);
  }
  if(missing.length===0){
   b.ws.close();await a.wait('player_disconnected');
   for(const cap of Object.keys(flags)){
    const old=await connect([cap]);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');old.ws.close();
   }
   const newp=await connect([]);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');for(const f of Object.values(flags))assert.equal(resumed[f],1);
  }
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
for(const three of [false,true])for(const missing of [[],['multiPickup','shield','clawCharges'],['shield'],['clawCharges'],['multiPickup']])test('WS RC29 '+(three?'3D':'2D')+' missing '+(missing.join(',')||'none'),()=>room(three,missing));
test('protected rooms and mixed peers cannot enable new flags',()=>{
 const create=require('./race/service/palco.cjs');const p=create({enabled:false,engine:{VERSION:1,TRACKS:[]}});
 const member={powerBalance:1,clawRange:2,clawPass:1,...full};
 for(const protectedConfig of [{ranked:true},{event:{}},{career:true}]){
  const r={...protectedConfig,players:new Map([[1,member],[2,member]])};const c=p.start(r,{},x=>x);
  for(const flag of Object.values(flags)){assert.equal(r[flag],false);assert.equal(c[flag],false);assert.equal(p.told(r)[flag],undefined);}
 }
});
