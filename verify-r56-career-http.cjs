'use strict';
const A=require('node:assert/strict'),{test}=require('node:test'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {randomUUID}=require('node:crypto'),{DatabaseSync}=require('node:sqlite'),R=require('./race/r45-career-replay.cjs'),{create}=require('./cloud/server-foundation/http.cjs');
const seed=require('./cloud/server-foundation/r45-career-proof-seed.js').online;
const ORIGIN='http://127.0.0.1:8765',scene=R.R51,view={w:926,h:428};
async function serve(dbPath){const s=create({dbPath,origins:[ORIGIN],licenseBudget:()=>true});await new Promise(r=>s.server.listen(0,'127.0.0.1',r));return {...s,url:'http://127.0.0.1:'+s.server.address().port};}
async function post(s,route,body,session){const r=await fetch(s.url+'/v1/'+route,{method:'POST',headers:{Origin:ORIGIN,Connection:'close','Content-Type':'application/json',...(session?{Authorization:'Bearer '+session}:{})},body:JSON.stringify(body)});return {status:r.status,data:(await r.json()).data};}
function drive(g,shortcut){const r=g.race(),D=g.page.TTRBathG41.track,L=g.page.TTRPilota3D,T=[];let last=null;
 for(let i=0;i<60*200&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p,go=shortcut&&r.regole3d.aperto&&!c.onBridge&&p>D.entry-.04&&p<D.entry+.03;let u=r.countdown>0||r.intro3d>0||go?null:L.guida(c,r,{steer:0,gas:true});
  if(!u){const v=Math.max(60,Math.abs(c.speed)),b=D.shortcutNearest(c),m=(c.onBridge||go&&p>D.entry-.02)&&b.t<.97?D.shortcutPoint(Math.min(1,Math.max(.12,b.t+.09))):D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
  const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
 A.ok(r.finished);return T;
}
test('real R51 Bagno race, R56 explicit mission proof survives restart; server replay earns only selected medal',async()=>{
 const base=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r56-http-')),file=path.join(base,'career.sqlite');let s;
 try{
  s=await serve(file);const a=(await post(s,'register',{name:'R56 QA',cosmetic:{}})).data,device='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  const attempt=mission=>({version:2,id:({race:'e1abfa28-4e87-461f-98c0-bec64b41d33e',challenge:'86895cd6-e69e-4e07-8d3a-4dc81fe5d82a',mastery:'80fd56b1-7aeb-4072-bb72-a10ba99bd4b4'})[mission],index:3,boss:false,car:'scatto',view,grid:0,device,scene,missionOrder:56,mission,trace:[[1,0,0,0]]});
  A.equal((await post(s,'career/proof/submit',attempt('challenge'),a.session)).data.status,'prerequisite');
  A.equal((await post(s,'career/proof/submit',attempt('mastery'),a.session)).data.status,'prerequisite');
  const body=attempt('race'),config={...R.event(3),car:body.car,view,grid:0,scene};
  let g=R.open({config,seed:seed('device:'+device,config,body.id)});body.trace=drive(g,true);const record=g.record();
  console.log('actual Bagno race rank',record.place,'laps',record.laps,'time',g.race().time,'shortcuts',record.shortcuts);
  A.equal(record.place,1,'test driver must win');
  let reply=await post(s,'career/proof/submit',body,a.session);A.equal(reply.status,200);A.equal(reply.data.status,'pending');
  await s.close();s=await serve(file);
  A.equal((await post(s,'career/proof/status',{id:body.id},a.session)).data.status,'pending');
  A.equal(await s.core.proofs.pump(),true);
  reply=await post(s,'career/proof/status',{id:body.id},a.session);A.equal(reply.data.status,'verified',JSON.stringify(reply));
  A.deepEqual(reply.data.result.newMedals,['3:race']);A.deepEqual(reply.data.state.r56Medals,['3:race']);A.equal(reply.data.state.missionOrder,56);A.equal(reply.data.state.medals['3:mastery'],undefined);
  A.equal((await post(s,'career/proof/submit',body,a.session)).data.status,'verified');
  A.notEqual((await post(s,'career/proof/submit',{...body,mission:'mastery'},a.session)).status,200,'same UUID cannot change mission');
  A.equal((await post(s,'career/proof/submit',attempt('mastery'),a.session)).data.status,'prerequisite');
  // Another real race, no shortcut or turbo: it may award the challenge only.
  const next=attempt('challenge');g=R.open({config,seed:seed('device:'+device,config,next.id)});next.trace=drive(g,false);const challenge=g.record();
  console.log('actual Bagno challenge rank',challenge.place,'respawns',challenge.respawns,'shortcuts',challenge.shortcuts,'time',g.race().time);
  A.ok(challenge.place<=3&&challenge.respawns===0&&challenge.shortcuts===0&&challenge.turbos===0);
  A.equal((await post(s,'career/proof/submit',next,a.session)).data.status,'pending');
  A.equal(await s.core.proofs.pump(),true);
  reply=await post(s,'career/proof/status',{id:next.id},a.session);A.equal(reply.data.status,'verified',JSON.stringify(reply));A.deepEqual(reply.data.result.newMedals,['3:challenge']);A.equal(reply.data.state.medals['3:mastery'],undefined);
  const db=new DatabaseSync(file);const saved=JSON.parse(db.prepare('SELECT state FROM certified_career WHERE pilot=?').get(a.profile.id).state);db.close();A.deepEqual(saved.r56Medals,['3:race','3:challenge']);
 }finally{if(s)await s.close();fs.rmSync(base,{recursive:true,force:true});}
});
