'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const {createService}=require('./race/server.js');
test('Optional probe exposes bounded measurements, standard pong stays unchanged, native RTT becomes available',async()=>{
 const svc=createService({allowNoOrigin:true,maxActive:1});
 let ws;
 try {
  await new Promise(resolve=>svc.server.listen(0,'127.0.0.1',resolve));
  ws=new WebSocket('ws://127.0.0.1:'+svc.server.address().port+'/ws-r16');
  const q=[],waiting=[];
  ws.onmessage=e=>{const d=JSON.parse(e.data); const found=waiting.findIndex(w=>w.filter(d));if(found>=0){const w=waiting.splice(found,1)[0];clearTimeout(w.timer);w.resolve(d);}else q.push(d);};
  function wait(filter){const i=q.findIndex(filter);if(i>=0)return Promise.resolve(q.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={filter,resolve,timer:setTimeout(()=>reject(new Error('probe timeout')),5000)};waiting.push(w);});}
  const send=d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}));
  await wait(d=>d.type==='hello');
  send({type:'ping',seq:1});
  assert.deepEqual(await wait(d=>d.type==='pong'&&d.seq===1),{type:'pong',seq:1});
  send({type:'ping',seq:2,quality:true,diagnostic:true});
  const first=await wait(d=>d.type==='pong'&&d.seq===2);
  assert(first.serverHandlerMs>=0);assert(first.serverWritableBytes>=0);
  // Node's genuine WebSocket responds to control PING without application help.
  let last;
  for(let i=3;i<15;i++){
   await new Promise(r=>setTimeout(r,50));
   send({type:'ping',seq:i,diagnostic:true});
   last=await wait(d=>d.type==='pong'&&d.seq===i);
   if(last.nativeRttMs!==null)break;
  }
  assert(Number.isFinite(last.nativeRttMs)&&last.nativeRttMs>=0);
  assert(Number.isFinite(last.nativeRttAgeMs)&&last.nativeRttAgeMs<12000);
 }finally{ws?.close();await svc.close();}
});
test('Both browser clients request probe at existing cadence and bound diagnostic data',()=>{
 const fs=require('node:fs');for(const prefix of ['site/','site/lab-r22d/']){
  const s=fs.readFileSync(prefix+'js/06-game-legacy.js','utf8');
  assert.match(s,/onlineNextPing=now\+3000/);assert.match(s,/type:'ping',seq,(?:quality:true,)?diagnostic:true/);
  assert.match(s,/if\(samples.length>=120\)samples.shift\(\)/);
  assert.match(s,/nativeRttAgeMs:num\(d.nativeRttAgeMs\)/);
  assert.match(s,/pingSamples:\(n.pingSamples\|\|\[\]\).slice\(\)/);
 }
});
