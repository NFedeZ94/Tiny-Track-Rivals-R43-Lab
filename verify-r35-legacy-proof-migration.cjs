'use strict';
// Local-only migration integration test. Set TTR_PRE_R35_CHECKOUT to an untouched
// pre-R35 tree (R34/8b07302) to exercise actual legacy HTTP submission, then restart
// with this tree before the real worker settles the existing SQLite queue.
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {randomUUID}=require('node:crypto'),{DatabaseSync}=require('node:sqlite');
const R=require('./race/r45-career-replay.cjs'),{create}=require('./cloud/server-foundation/http.cjs');
const legacy=process.env.TTR_PRE_R35_CHECKOUT?path.resolve(process.env.TTR_PRE_R35_CHECKOUT):null;
const Roster=require('./cloud/server-foundation/r45-roster-proof.cjs');
const Old=legacy?require(path.join(legacy,'cloud/server-foundation/http.cjs')):{create};
const OldR=legacy?require(path.join(legacy,'race/r45-career-replay.cjs')):R;
const seed=require('./cloud/server-foundation/r45-career-proof-seed.js').online;
const ORIGIN='http://127.0.0.1:8765',scene='palco-r33-market-v1',view={w:926,h:428};
async function serve(factory,dbPath){const s=factory({dbPath,origins:[ORIGIN],licenseBudget:()=>true});await new Promise(r=>s.server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+s.server.address().port;return {...s,url};}
async function post(s,route,body,session){const res=await fetch(s.url+'/v1/'+route,{method:'POST',headers:{Origin:ORIGIN,Connection:'close','Content-Type':'application/json',...(session?{Authorization:'Bearer '+session}:{})},body:JSON.stringify(body)});A.equal(res.status,200,route);return (await res.json()).data;}
function play(g){const r=g.race(),D=g.page.TTRMarketTrack,L=g.page.TTRPilota3D,T=[];let last=null;
 for(let i=0;i<60*200&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p,go=r.regole3d.aperto&&(!!c.marketState||p>D.entry-.045&&p<D.entry+.014);c.marketTry=go;let u=r.countdown>0||r.intro3d>0?null:L.guida(c,r,{steer:0,gas:true});
  if(!u){const v=Math.max(60,Math.abs(c.speed)),b=D.shortcutNearest(c),m=go&&p>D.entry-.02&&b.t<.97?D.shortcutPoint(Math.min(1,Math.max(.12,b.t+.09))):D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
  const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
 A.ok(r.finished,'Legacy race unfinished');return T;
}
test('legacy Apex eligibility at 9–20: HTTP submit, durable pending queue, restart and genuine worker settlement',async()=>{
 const base=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r35-proof-migration-')), file=path.join(base,'career.sqlite');let s;
 try{
  s=await serve(Old.create,file);
  const jobs=[];
  for(const [car,medalCount] of [['apex',9],['aero',9],['roccia',10]]){
   const account=await post(s,'register',{name:'R35 '+car,cosmetic:{}});
   const medals=Object.fromEntries(Array.from({length:9},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]));if(medalCount===10)medals['4:race']=true;
   // An exact pre-R35 certified state, without the migration markers.
   const oldState={version:3,medals,finishes:9,podiums:9,wins:4,finalWon:false,lastEarned:[],pendingUnlocks:[]};
   const sqlite=new DatabaseSync(file);sqlite.prepare('INSERT INTO certified_career VALUES(?,?,?)').run(account.profile.id,JSON.stringify(oldState),11);sqlite.close();
   A.equal((await post(s,'career/certified',{},account.session)).unlockedCars.includes(car),!!legacy||!Roster.retired.has(car));
   const device='aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',id={apex:'e1abfa28-4e87-461f-98c0-bec64b41d33e',aero:'86895cd6-e69e-4e07-8d3a-4dc81fe5d82a',roccia:'80fd56b1-7aeb-4072-bb72-a10ba99bd4b4'}[car],config={...OldR.event(6),car,view,grid:0,scene};
   // Each profile owns its own device before submitting; give deterministic unique device IDs.
   const ownedDevice=car==='apex'?device:car==='aero'?'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb':'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
   const raceSeed=seed('device:'+ownedDevice,config,id),g=OldR.open({config,seed:raceSeed}),trace=play(g);
   A.ok(OldR.validRuns(trace));const record=g.record();A.equal(record.scene,scene);A.equal(record.carId,car);console.log('Legacy proof',car,record.place,record.respawns,g.race().time);
   const body={version:2,id,index:6,boss:false,car,view,grid:0,device:ownedDevice,scene,trace};
   const result=await post(s,'career/proof/submit',body,account.session);A.equal(result.status,'pending');
   A.equal((await post(s,'career/proof/status',{id},account.session)).status,'pending');
   jobs.push({account,car,body,record,oldState});
  }
  await s.close();s=await serve(create,file);
  for(const {account,car,body,record,oldState} of jobs){
   let pending=await post(s,'career/proof/status',{id:body.id},account.session);A.equal(pending.status,'pending');A.equal(pending.state.legacyApex,true);A.ok(pending.state.unlockOrder===2);
   A.equal(await s.core.proofs.pump(),true);
   const result=await post(s,'career/proof/status',{id:body.id},account.session);
   A.equal(result.status,'verified',JSON.stringify(result));A.equal(result.result.accepted,true);A.equal(result.result.unlockedCars.includes(car),!Roster.retired.has(car),'only the two retired cars leave');for(const won of ['enduro','brezza','lampo'])A.ok(result.result.unlockedCars.includes(won),'won in the old order: '+won);for(const now of ['metrocab','titan','retrosprint'])A.ok(result.result.unlockedCars.includes(now),'the same medal in the new order: '+now);A.ok(result.result.unlockedCars.includes('apex'));A.ok(result.result.unlockedCars.includes('tempesta'));for(const key of Object.keys(oldState.medals))A.equal(result.state.medals[key],true);
   A.equal((await post(s,'career/proof/submit',body,account.session)).status,'verified');
   console.log('Settled',car,result.revision,result.result.newMedals);
  }
  A.equal(await s.core.proofs.pump(),false);
 }finally{if(s)await s.close();fs.rmSync(base,{recursive:true,force:true});}
});
test('new-order Apex remains locked at 9–20 even if a historical scene is submitted',async()=>{
 const base=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-r35-proof-lock-')),file=path.join(base,'career.sqlite');let s;
 try{
  s=await serve(create,file);const a=await post(s,'register',{name:'R35 New Wait',cosmetic:{}});
  const medals=Object.fromEntries(Array.from({length:9},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]));
  const state={version:3,unlockOrder:2,legacyApex:false,medals,finishes:9,podiums:9,wins:4,finalWon:false,lastEarned:[],pendingUnlocks:[]};
  const sqlite=new DatabaseSync(file);sqlite.prepare('INSERT INTO certified_career VALUES(?,?,?)').run(a.profile.id,JSON.stringify(state),11);sqlite.close();
  const viewState=await post(s,'career/certified',{},a.session);A.equal(viewState.unlockedCars.includes('apex'),false);A.ok(viewState.unlockedCars.includes('tempesta'));
  const r=await post(s,'career/proof/submit',{version:2,id:randomUUID(),index:6,boss:false,car:'apex',view,grid:0,scene,trace:[[1,0,0,0]]},a.session);A.equal(r.status,'prerequisite');
 }finally{if(s)await s.close();fs.rmSync(base,{recursive:true,force:true});}
});
