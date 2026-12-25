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
const token=c=>c.repeat(43);
async function exercise(three){
 const admitted=[],permanent=Object.freeze(['scatto']);
 const host={admit:async t=>{admitted.push(t);return {pilot:'qa'+t[0],admission:'admission'+t[0],name:'QA'+t[0],unlockedCars:permanent}},moderationCheck:async()=>({blocked:[]}),start:async()=>{throw Error('private test must not start ranked match')},finish:async()=>{throw Error('private test must not settle ranked match')}};
 const svc=createService({allowNoOrigin:true,rankedHost:host,requireRegistered:true,testRoster:true,soloPrivate:true,eliminationEnabled:true,maxActive:1}),peers=[];
 try{
 await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
 async function connect(){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('test_roster_v1'));assert(!h.features.includes('ranked_race_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...(three?{palco3d:1,palco3dElimination:1}:{}),powerBalance:1,clawRange:2});return p}
 const a=await connect(),b=await connect();const track=three?'box-di-biliardo':'market-rush';
 for(const type of ['find_public','find_ranked','find_event','find_elimination']){a.send({type,track,capacity:4,car:19,ticket:token('X')});await a.wait('error',d=>d.message.includes('solo sale private'))}
 assert.equal(admitted.length,0);
 a.send({type:'create',public:true,track,capacity:4,car:19,ticket:token('X')});await a.wait('error',d=>d.message.includes('solo sale private'));assert.equal(admitted.length,0);
 a.send({type:'create',track,capacity:4,car:19,ticket:token('A'),...(three?{mode:'elimination'}:{})});
 const j=await a.wait('joined');assert.equal(j.testRoster,true);assert.deepEqual(j.unlockedCars,['scatto']);
 b.send({type:'join',code:j.code,car:18,ticket:token('B')});const k=await b.wait('joined');assert.equal(k.testRoster,true);assert.deepEqual(k.unlockedCars,['scatto']);
 await a.wait('room_state',x=>x.members.length===2);
 for(let i=0;i<20;i++){a.send({type:'car',car:i});await a.wait('room_state',x=>x.members.some(m=>m.slot===j.slot&&m.car===i));}
 a.send({type:'car',car:20});await a.wait('error',x=>x.message.includes('Vettura non valida'));
 a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));
 a.send({type:'start'});const start=await a.wait('start',()=>true,30000);await b.wait('start');
 assert(start.members.some(m=>m.slot===j.slot&&m.car===19));assert(start.members.some(m=>m.slot===k.slot&&m.car===18));
 assert.equal(start.palco3d===1,three);assert.equal(start.clawRangeV2,1);
 a.send({type:'loaded',track});b.send({type:'loaded',track});await a.wait('all_loaded');await b.wait('all_loaded');
 const state=(await a.wait('snapshot',d=>d.state.tick>0)).state;assert.equal(state.cars.length,4);
 b.ws.close();await a.wait('player_disconnected');const newer=await connect();newer.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newer.wait('resumed');assert(resumed.testRoster);assert.deepEqual(resumed.unlockedCars,['scatto']);
 assert.deepEqual(permanent,['scatto']);assert.equal(admitted.length,2);
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
test('registered test account can select all 20; private 2D, public rejected, ownership unchanged',()=>exercise(false));
test('registered test account can select all 20; private 3D elimination, public rejected, ownership unchanged',()=>exercise(true));
test('ordinary server without explicit test flag rejects unowned locked vehicle',async()=>{
 const svc=createService({allowNoOrigin:true,rankedHost:{admit:async()=>({pilot:'qa',admission:'qa',name:'QA Test',unlockedCars:['scatto']})},requireRegistered:true,maxActive:1});let p;
 try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));p=peer('ws://127.0.0.1:'+svc.server.address().port+'/ws-r16');const h=await p.wait('hello');assert(!h.features.includes('test_roster_v1'));p.send({type:'create',track:'colazione-turbo',capacity:4,car:19,ticket:token('C')});await p.wait('error',d=>d.message.includes('non sbloccata'));}finally{p?.ws.close();await svc.close()}
});
