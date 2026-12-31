'use strict';
// R48: every online race is today's race. Quick race, elimination, ranked and weekly events, with the pages, the cars and the rules of the private rooms, on the twelve circuits.
const test=require('node:test'),assert=require('node:assert/strict');
const Vote=require('./race/public-vote'),Ranked=require('./race/ranked-runtime.cjs'),Catalog=require('./race/event-catalog.cjs');
// The circuit of a public race is drawn: here the draw is the one the test asks for.
let circuit='sofa-loop';const four=tracks=>[circuit,...tracks.filter(t=>t!==circuit).slice(0,3)],first=candidates=>({selected:candidates[0],weights:candidates.map((_,i)=>i?0:1)});
Vote.chooseCandidates=four;Vote.weightedDraw=first;Ranked.candidates=four;Ranked.drawVote=first;
process.env.TTR_R18_PRIVATE_RELEASE='1';
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
const TRACKS=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
const TODAY={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,elimCamera50V1:1,palco3dRanked:1,palco3dEvent:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2,clawCharges:1,multiPickup:1,turboSpinta:1,breakfastPickups:1,sharedOverview:1,rankPickupV2:1,r43TrackFixesV1:1,privateSceneRevision:'r46-laboratorio-v1'};
const OWNED=['scatto','tuono','polvere'],settled=[];let number=0;
// The first five letters of a ticket say who the pilot is: a ranked race asks for a second ticket when the pilot is ready.
const host={admit:async t=>({pilot:t.slice(0,5),admission:'a'+t,name:'Synthetic '+t.slice(0,3),unlockedCars:OWNED}),moderationCheck:async()=>({blocked:[]}),start:async(mode,admissions)=>({match:'m'+(++number)+mode,players:admissions.map(a=>a.slice(1,6))}),finish:async(match,players)=>{settled.push([match,players]);return {results:players.map(p=>({pilot:p.pilot,delta:0,rating:1000}))};}};
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),L=[],W=[],p={ws,L,state:null,send:d=>ws.readyState===1&&ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}))};
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(m)p.state=m.state;return;}if(!m)return;const i=W.findIndex(w=>w.t===m.type&&w.f(m));if(i>=0){const w=W.splice(i,1)[0];clearTimeout(w.k);w.ok(m);}else L.push(m);};
 p.wait=(t,f=()=>true,ms=20000)=>{const i=L.findIndex(m=>m.type===t&&f(m));if(i>=0)return Promise.resolve(L.splice(i,1)[0]);return new Promise((ok,no)=>{const w={t,f,ok,k:setTimeout(()=>{W.splice(W.indexOf(w),1);no(Error('never '+t+' | '+L.filter(m=>['error','room_closed'].includes(m.type)).map(m=>m.message||m.reason).join(' / ')));},ms)};W.push(w);});};return p;}
let tickets=0;const ticket=(who=null)=>((who??'t'+String(++tickets).padStart(4,'0'))+String(++tickets).padStart(6,'0')+'x'.repeat(43)).slice(0,43);
async function hall(options,run){const svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:4,eliminationEnabled:true,eventsEnabled:true,eventRewardsEnabled:true,voteMs:60,spinMs:40,resultMs:6000,threads:true,...options}),peers=[];
 try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const base='127.0.0.1:'+svc.server.address().port;await run(async(mode=TODAY)=>{const p=peer('ws://'+base+'/ws-r16');peers.push(p);p.hello=await p.wait('hello');p.send({type:'snapshot_mode',mode:'binary-v2',...mode});return p;},'http://'+base);}
 finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}}
/** Two pilots enter, are ready and get the start of their race. */
async function enter(connect,type,more={},mode=TODAY){const L=[await connect(mode),await connect(mode)],out=[];for(const p of L){p.who='p'+String(++tickets).padStart(4,'0');p.send({type,ticket:ticket(p.who),car:0,capacity:4,name:'P',...more});p.joined=await p.wait('joined');}
 const room=await L[0].wait('room_state',m=>m.members.length===2);for(const p of L)p.send({type:'ready',ready:true,ticket:ticket(p.who)});for(const p of L)out.push(await p.wait('start'));return {L,start:out[0],starts:out,room};}
async function go({L,start}){if(start.sharedOverviewV1){const m=await L[0].wait('room_state',x=>x.overview?.phase==='waiting');for(const p of L)p.send({type:'overview_ready',track:start.track,epoch:m.overview.epoch});}else for(const p of L)p.send({type:'loaded',track:start.track});for(const p of L)await p.wait('all_loaded');}
const leave=async L=>{for(const p of L){p.send({type:'leave'});await p.wait('left').catch(()=>{});p.ws.close();}};
// What makes a race today's race, in the message that starts it: everything except who is in the room and which one it is.
const rules=s=>Object.fromEntries(Object.entries(s).filter(([k,v])=>/V\d+$|^palco3d|^privateScene|^balance|^r\d\d/i.test(k)&&typeof v!=='object').sort());

for(const elimination of [false,true])test('public '+(elimination?'elimination':'quick race')+' on the twelve circuits: 3D, with the very rules of a private room',{timeout:180000},()=>hall({},async connect=>{
 for(const track of TRACKS){circuit=track;
  const a=await enter(connect,elimination?'find_elimination':'find_public');assert.equal(a.start.track,track);assert.ok(a.start.palco3d,track+' in 3D');for(const v of a.starts){assert.equal(v.initialGrid.track,track);assert.equal(v.initialGrid.cars.length,v.capacity);assert.equal(v.r43TrackFixesV1,1);assert.equal(v.rankPickupV2,1);}assert.deepEqual(a.starts[0].initialGrid,a.starts[1].initialGrid);
  // The same race among friends.
  const [h,g]=[await connect(),await connect()];h.send({type:'create',ticket:ticket(),car:0,capacity:4,track,mode:elimination?'elimination':'race'});const j=await h.wait('joined');g.send({type:'join',ticket:ticket(),car:0,code:j.code});await g.wait('joined');for(const p of [h,g])p.send({type:'ready',ready:true});await h.wait('room_state',m=>m.members.length===2&&m.members.every(x=>x.ready));h.send({type:'start'});const s=await h.wait('start');
  assert.deepEqual(rules(a.start),rules(s),track+': same rules in public and among friends');assert.ok(Object.keys(rules(s)).length>=8,'enough rules to compare');assert.deepEqual(a.start.cpuCars?.length??null,s.cpuCars?.length??null);
  await leave(a.L);await leave([h,g]);
 }}));

test('ranked races and ranked elimination are today’s races too, and the match is taken before the start',{timeout:90000},()=>hall({},async connect=>{
 for(const [type,track] of [['find_ranked','terrazza-veloce'],['find_ranked_elimination','lab-finale']]){circuit=track;const a=await enter(connect,type,{capacity:8});assert.equal(a.start.track,track);assert.ok(a.start.palco3d,type+' in 3D');assert.equal(typeof a.start.rankMatch,'string');await go(a);await a.L[0].wait('all_loaded',()=>true,10).catch(()=>{});const t0=Date.now();while(!a.L[0].state&&Date.now()-t0<5000)await new Promise(r=>setTimeout(r,30));assert.ok(a.L[0].state,'snapshots arrive');await leave(a.L);}
}));

test('weekly events: today’s race, and when everybody drives the same car it is lent to who does not own it',{timeout:120000},()=>{
 const plans=[],wanted=Catalog.EVENTS.map(e=>e.id);for(let w=0;w<120&&plans.length<wanted.length;w++){const now=Date.UTC(2027,0,6,12)+w*7*864e5,id=Catalog.weeklyEvent(now).id;if(!plans.some(p=>p.id===id))plans.push({now,id});}
 assert.deepEqual(plans.map(p=>p.id).sort(),[...wanted].sort(),'every event of the calendar');
 return plans.reduce((chain,plan)=>chain.then(()=>hall({eventClock:()=>plan.now},async connect=>{
  for(const type of ['find_event','find_event_rewarded']){const a=await enter(connect,type);assert.ok(a.start.palco3d,type+' '+plan.id+' in 3D');const e=a.start.event;assert.ok(e,'the event travels with the start');
   if(e.forcedCar!==null){for(const m of a.room.members)assert.equal(m.car,e.forcedCar,'everybody in the car of the event');for(const c of a.start.cpuCars??[])assert.ok(c===null||c===e.forcedCar,'the computer too');}
   if(e.pure)assert.equal(e.id,'pure-race');await leave(a.L);}
 })),Promise.resolve());
});

test('in public only the cars a pilot owns; a page of before and one of today never share a room; a room with another number of cars is better than waiting alone',{timeout:60000},()=>hall({},async connect=>{
 circuit='sofa-loop';const [a,b,old]=[await connect(),await connect(),await connect({...TODAY,privateSceneRevision:undefined,sharedOverview:0})];
 a.send({type:'find_public',ticket:ticket(),car:12,capacity:4});assert.match((await a.wait('error')).message,/Vettura non sbloccata/);
 a.send({type:'find_public',ticket:ticket(),car:0,capacity:4});const ja=await a.wait('joined');old.send({type:'find_public',ticket:ticket(),car:0,capacity:4});const jo=await old.wait('joined');assert.notEqual(jo.code,ja.code);
 b.send({type:'find_public',ticket:ticket(),car:1,capacity:8});const jb=await b.wait('joined');assert.equal(jb.code,ja.code,'eight cars asked for, but a pilot waits in a room of four');const room=await b.wait('room_state',m=>m.members.length===2);assert.equal(room.capacity,4,'and the page is told how many they are');
 const d=await connect();d.send({type:'find_public',ticket:ticket(),car:0,capacity:2});const jd=await d.wait('joined');assert.notEqual(jd.code,ja.code,'a duel stays a duel');const e=await connect();e.send({type:'find_public',ticket:ticket(),car:0,capacity:6});assert.equal((await e.wait('joined')).code,ja.code,'and nobody who wants a race ends up in one');
 // Elimination and quick race stay two things; a ranked race always has its own number of cars.
 const c=await connect();c.send({type:'find_elimination',ticket:ticket(),car:0,capacity:4});assert.notEqual((await c.wait('joined')).code,ja.code);
}));

test('two pages of before still race together in public, in a thread as well',{timeout:60000},()=>hall({},async(connect,base)=>{
 for(const track of ['box-di-biliardo','sofa-loop']){circuit=track;const a=await enter(connect,'find_public',{},{...TODAY,privateSceneRevision:undefined,sharedOverview:0});assert.equal(a.start.track,track);await go(a);const n=Date.now();while(!(a.L[0].state?.tick>30)&&Date.now()-n<8000)await new Promise(r=>setTimeout(r,30));assert.ok(a.L[0].state?.tick>30,track+': the race moves');await leave(a.L);}
 const h=await fetch(base+'/health').then(r=>r.json());assert.equal(h.raceThreads.opened,2);assert.equal(h.counters.engineErrors,0);
}));

test('a fault in one room closes that room, not the server',{timeout:60000},()=>hall({},async(connect,base)=>{
 circuit='sofa-loop';const quiet=console.error,draw=Ranked.drawVote,a=await enter(connect,'find_public');console.error=()=>{};
 try{Ranked.drawVote=()=>{throw Error('broken on purpose');};const L=[await connect(),await connect()];for(const p of L){p.send({type:'find_elimination',ticket:ticket(),car:0,capacity:4});await p.wait('joined');}for(const p of L)p.send({type:'ready',ready:true});
  for(const p of L)assert.match((await p.wait('room_closed')).reason,/sala chiusa/);}finally{Ranked.drawVote=draw;console.error=quiet;}
 assert.equal((await fetch(base+'/health').then(r=>r.json())).ok,true);await go(a);const n=Date.now();while(!a.L[0].state&&Date.now()-n<5000)await new Promise(r=>setTimeout(r,30));assert.ok(a.L[0].state,'the other race goes on');
}));

test('TTR_PUBLIC_3D=0 gives public rooms back to the pages of before, private ones stay as they are',{timeout:60000},async()=>{
 process.env.TTR_PUBLIC_3D='0';try{await hall({threads:false},async(connect,base)=>{const h=await fetch(base+'/health').then(r=>r.json());assert.equal(h.publicSceneRevision,null);assert.equal(h.privateSceneRevision,TODAY.privateSceneRevision);const a=await connect();a.send({type:'find_public',ticket:ticket(),car:0,capacity:4});assert.match((await a.wait('error')).message,/sale private/);a.send({type:'create',ticket:ticket(),car:0,capacity:4,track:'sofa-loop'});await a.wait('joined');});}finally{delete process.env.TTR_PUBLIC_3D;}
});

test('public Laboratorio authoritative starting grid and live magnet open reach BOTH binary-v2 peers, not merely a route name',{timeout:140000},()=>hall({},async(connect,base)=>{
 circuit='lab-finale';const a=await enter(connect,'find_public');const health=await fetch(base+'/health').then(r=>r.json());assert.equal(health.publicSceneRevision,'r48-online-v1');assert.equal(health.privateSceneRevision,'r46-laboratorio-v1');for(const p of a.L)assert.ok(p.hello.features.includes('public_today_v1'));for(const s of a.starts){assert.equal(s.initialGrid.track,'lab-finale');assert.equal(s.initialGrid.cars.length,4);assert.equal(s.palco3d,1);assert.equal(s.r43TrackFixesV1,1);assert.equal(s.sharedOverviewV1,1);}
 assert.deepEqual(a.starts[0].initialGrid,a.starts[1].initialGrid);await go(a);let seq=0,stamp=null;const driver=setInterval(()=>{seq++;for(const p of a.L)p.send({type:'input',seq,steer:(seq%40<3?.2:seq%40>35?-.2:0),gas:true,brake:false});},100);try{const deadline=Date.now()+105000;while(Date.now()<deadline){const ss=a.L.map(p=>p.state);if(ss.every(x=>x?.r3?.a===1&&Number.isFinite(x.r3.m))){assert.ok(Math.abs(ss[0].r3.m-ss[1].r3.m)<1e-3);stamp=ss[0].r3.m;assert.ok(stamp>25);console.log('Public Lab authoritative magnet',stamp,'both ticks',ss.map(x=>x.tick));break;}await new Promise(r=>setTimeout(r,100));}assert.notEqual(stamp,null,'magnet not observed on both peers');}finally{clearInterval(driver);await leave(a.L);}
}));
