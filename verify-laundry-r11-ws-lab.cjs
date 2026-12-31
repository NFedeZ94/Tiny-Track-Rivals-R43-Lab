'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
const cap='palco3d_extra_r18_lab_v1',track='giardino-mini-gp'; // laundry, terrace and lab have their own rules since R43, R45 and R46: the garden is the one that still asks for this ability
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}
async function room(lab,all,exerciseResume=false){const prev=[process.env.TTR_STAGE_LOCAL,process.env.TTR_EXTRA_R11_LAB];process.env.TTR_STAGE_LOCAL=lab?'1':'0';process.env.TTR_EXTRA_R11_LAB='1';const svc=createService({allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
 try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
 async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert.equal(h.features.includes(cap),lab);assert.equal(h.protocol,'ttr-r45-1');p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,...(capable?{palco3dExtraR11:1}:{})});return p;}
 const a=await connect(true),b=await connect(all);a.send({type:'create',name:'LabA',car:0,capacity:8,track});const j=await a.wait('joined');b.send({type:'join',name:'LabB',car:1,code:j.code});const k=await b.wait('joined');await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});const [x,y]=await Promise.all([a.wait('start'),b.wait('start')]);const enabled=lab&&all;assert.equal(x.palco3dExtraR11===1,enabled);assert.equal(y.palco3dExtraR11===1,enabled);assert.equal(x.palco3d===1,enabled);
 a.send({type:'loaded',track});await new Promise(r=>setTimeout(r,150));assert(!a.messages.some(m=>m.type==='all_loaded'));b.send({type:'loaded',track});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);const s=await a.wait('snapshot',m=>m.state.tick>0);const t=await b.wait('snapshot',m=>m.state.tick===s.state.tick);assert.equal(s.state.cars.length,8);assert.deepEqual(s.state.r3,t.state.r3);assert.equal(!!s.state.r3?.extraR11,enabled);if(enabled){assert.equal(s.state.r3.extraR11[0].state,'closed');assert.equal(s.state.countdown,3);assert(s.state.r3.i>2);}
 if(exerciseResume){b.ws.close();await a.wait('player_disconnected');const older=await connect(false);older.send({type:'resume',code:k.code,token:k.resumeToken});await older.wait('resume_rejected');older.ws.close();const newb=await connect(true);newb.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newb.wait('resumed');assert.equal(resumed.palco3dExtraR11,1);assert.equal(resumed.running,true);const fresh=await newb.wait('snapshot');assert.equal(fresh.state.r3.extraR11[0].state,'closed');
 const after=await a.wait('snapshot',m=>m.state.countdown<=0&&m.state.time>1,14000);assert.equal(after.state.r3.extraR11[0].state,'closed');assert(after.state.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
 // Naturally driven CPU cars reach lap 1, no synthetic placement or debug service hook.
 const opening=await a.wait('snapshot',m=>m.state.r3?.extraR11?.[0]?.state==='opening',60000);
 const open=await a.wait('snapshot',m=>m.state.r3?.extraR11?.[0]?.state==='open',12000);
 const same=await newb.wait('snapshot',m=>m.state.tick===open.state.tick,10000);
 assert.deepEqual(open.state.r3.extraR11,same.state.r3.extraR11);
 assert(Math.abs(open.state.r3.extraR11[0].openedAt-opening.state.r3.extraR11[0].openingAt-1.55)<.001);
 console.log('Natural WS garden gate',JSON.stringify({gate:open.state.r3.extraR11,laps:open.state.cars.map(c=>c.l)}));
 newb.ws.close();await a.wait('player_disconnected');const late=await connect(true);late.send({type:'resume',code:k.code,token:k.resumeToken});assert.equal((await late.wait('resumed')).palco3dExtraR11,1);const restored=await late.wait('snapshot');assert.equal(restored.state.r3.extraR11[0].state,'open');
 }
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();for(const [i,n] of ['TTR_STAGE_LOCAL','TTR_EXTRA_R11_LAB'].entries())if(prev[i]===undefined)delete process.env[n];else process.env[n]=prev[i];}}
test('R11 extra circuit local opt-in, both peers capability, same snapshots, old resume rejected/new resume rehydrates',()=>room(true,true,true));
test('mixed cached peer keeps the legacy scene',()=>room(true,false));
test('feature environment disabled, both capabilities cannot activate R11',()=>room(false,true));
