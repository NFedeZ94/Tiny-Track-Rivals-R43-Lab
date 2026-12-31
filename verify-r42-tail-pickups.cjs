'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const plain=x=>JSON.parse(JSON.stringify(x)),read=f=>fs.readFileSync(f,'utf8');
function context(file){const p=vm.createContext({});p.window=p;p.calls=0;vm.runInContext('Math.random=()=>{calls++;return draw}',p);vm.runInContext(read(file),p);return p;}
const root=context('site/js/09c-race-pickup-logic.js'),lab=context('site/lab-r22d/js/09c-race-pickup-logic.js'),old=context('race/replay-r41/js/09c-race-pickup-logic.js');
const K={racePosition:c=>c.lapsCompleted+c.p,segmentPointDistance:()=>1e9,contactHeight:()=>0,pickupRespawnSeconds:n=>1};
const contenders=n=>Array.from({length:n},(_,i)=>({id:i,gridSlot:i,lapsCompleted:i===0?2:1,p:.9-i*.01,x:0,y:0,a:0,r:10,width:20,length:40,elimDistance:n-i,done:false,eliminated:false,jump:0,item:null,speed:80}));
function pick(p,r,c,rand){p.draw=rand;p.calls=0;p.TTRRacePowerups={shieldPickup:(race,f,r)=>['turbo','oil','claw','shield'][Math.min(3,Math.floor(r*4))]};p.TTRR24Core={forcedItem:()=> 'oil'};const rcv=p.TTRRacePickups.create({getRace:()=>r,getOnlineSession:()=>null,circleRotatedRect:()=>true,pickupType:(mode,rand)=>mode==='trial'?'turbo':['turbo','oil','claw'][Math.floor(rand*3)],K,SND:{sfx(){}},getRanking:()=>r.ranking});r.pickups=[{r:16,x:0,y:0,cool:0}];rcv.collect(c);return {item:c.item,draws:p.calls,cool:r.pickups[0].cool};}
const W=(p,i,n,v=true)=>plain(p.TTRRacePickups.rankWeights(i,n,v));
for(const n of [4,6,8])test('R42 deterministic distribution for every rank of '+n+' cars',()=>{
 let prev;for(let i=0;i<n;i++){const w=W(root,i,n);A.deepEqual(w,W(lab,i,n));A.deepEqual(W(root,i,n,false),W(old,i,n,false));A.ok(Math.abs(w.reduce((a,b)=>a+b)-100)<1e-10);A.ok(w.every(v=>v>=0&&v<=100));if(prev){A.ok(w[0]>prev[0]);A.ok(w[2]<=prev[2]);A.ok(w[3]<=prev[3]);}prev=w;
 const cars=contenders(n),r={mode:'race',cars,rankPickupV2:true},counts={turbo:0,claw:0,oil:0,shield:0};for(let k=0;k<10000;k++)counts[root.TTRRacePickups.rankPickup(r,cars[i],K,(k+.5)/10000)]++;
 Object.values(counts).forEach((v,j)=>A.ok(Math.abs(v-w[j]*100)<=1,JSON.stringify({n,i,w,counts})));console.log(n,i+1,w.map(x=>+x.toFixed(2)),counts);
 }
 A.deepEqual(W(root,0,n),[15,5,40,40]);A.deepEqual(W(root,n-1,n),n===8?[85,5,5,5]:n===6?[70,15,7.5,7.5]:[55,25,10,10]);
 if(n===8)A.deepEqual(W(root,6,n),[75,15,5,5]);if(n===4)for(let i=0;i<n;i++)A.deepEqual(W(root,i,n),W(old,i,n,false));
});
test('current collect path: same probabilities and exactly one RNG draw for human and CPU, legacy, tutorial, trial and duel unchanged',()=>{
 for(const p of [root,lab])for(const mode of ['race','elimination','career','online'])for(const rank of [0,6,7])for(const draw of [.049,.149,.20,.55,.7499,.75,.80,.8499,.85,.90,.9499,.99]){
  const cars=contenders(8),c=cars[rank],r={trackId:'colazione-turbo',mode,time:0,cars,player:c,shieldV1:true,rankPickupV1:true,rankPickupV2:true,powerBalanceV1:true,...(mode==='elimination'?{elim:{round:2}}:{})};const a=pick(p,r,c,draw);A.equal(a.draws,1);A.equal(a.item,p.TTRRacePickups.rankPickup(r,c,K,draw));c.item=null;r.player=cars[(rank+1)%8];A.deepEqual(pick(p,r,c,draw),a);
  c.item=null;r.rankPickupV2=false;const oldR=pick(p,r,c,draw);A.equal(oldR.draws,1);A.equal(oldR.item,old.TTRRacePickups.rankPickup(r,c,K,draw));
 }
 const cars=contenders(8),p=root,c=cars[7],r={trackId:'colazione-turbo',mode:'race',time:0,cars,player:c,shieldV1:true,rankPickupV1:true,rankPickupV2:true,powerBalanceV1:true};
 r.mode='trial';A.equal(pick(p,r,c,.999).item,'turbo');c.item=null;r.mode='race';r.tutorial={};A.equal(pick(p,r,c,.999).item,'oil');A.equal(p.calls,0);delete r.tutorial;c.item=null;
 r.mode='elimination';r.elim={round:2};for(let i=0;i<6;i++)cars[i].eliminated=true;r.ranking=[cars[6],c];A.deepEqual(W(p,1,2),W(old,1,2,false));A.equal(pick(p,r,c,.65).item,old.TTRRacePickups.rankPickup(r,c,K,.65));
});
// Actual current 3D host: expose QA race only in the test VM, place one pickup at
// the ranked car, inject the known draw, and use the real step and binary packet.
const Engine=require('./race/r45-bagno-r11-online-lab.cjs'),{browser}=require('./race/r45-pageless.cjs'),Binary=require('./race/snapshot-binary');
function instance(enabled,elimination=false){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.__clock=p.__tick=0;p.performance={now:()=>p.__clock,mark(){},measure(){}};for(const s of Engine.loadScripts())s.runInContext(p);const orig=p.TTREnvironmentEvents;p.TTREnvironmentEvents={...orig,create(...args){p.qaRace=args[0];return orig.create(...args)}};p.__TTRServer.start({track:'colazione-turbo',capacity:8,members:Array.from({length:8},(_,slot)=>({slot,car:slot===4?0:slot})),gridSlots:[0,1,2,3,4,5,6,7],r18Private:true,balanceV1:true,r18ElimLab:elimination,elimination,elimCamera50V1:true,powerBalanceV1:true,rankPickupV1:true,rankPickupV2:enabled,shieldV1:true});p.__TTRServer.loaded();return p;}
for(const elim of [false,true])test('actual private 3D '+(elim?'elimination':'race')+' tail collection and snapshot encode/decode',()=>{
 for(const rank of [6,7])for(const enabled of [false,true]){
  const p=instance(enabled,elim),r=p.qaRace,core=p.TTRCore;A.equal(r.rankPickupV2,enabled);const order=r.cars.slice().sort((a,b)=>core.racePosition(b)-core.racePosition(a)||a.gridSlot-b.gridSlot||a.id-b.id),c=order[rank];
  if(elim)order.forEach((v,i)=>{v.elimDistance=8-i});r.countdown=0;r.intro3d=0;r.cameraIntro=0;r.pickups=[{x:c.x,y:c.y,r:16.5,cool:0,segment:c.p,phase:0}];for(const v of r.cars)v.item=null;
  const draw=rank===6?.70:.82;vm.runInContext('Math.random=()=>'+draw,p);p.__TTRServer.step(1);A.equal(c.item,enabled?'turbo':rank===6?'claw':'oil',JSON.stringify({enabled,rank,elim,item:c.item,events:r.pickupEvents}));
  const s=plain(p.__TTRServer.state()),wire=Binary.decode(Binary.encode({type:'snapshot',state:s},2));A.equal(wire.state.cars.find(v=>v.i===c.id).it,c.item);
 }
});
// Registered private-room handshake on a local socket. All peers must advertise
// V2; old cached peers keep V1, and an incompatible resume must leave its seat intact.
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire');
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{if(waiters.includes(w))waiters.splice(waiters.indexOf(w),1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};}
const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2,sharedOverview:1,privateSceneRevision:'r43-laundry-v1'};
async function hall(all){const keep=['TTR_R18_PRIVATE_RELEASE','TTR_R22_PRIVATE_ALL_CARS'].map(k=>[k,process.env[k]]);process.env.TTR_R18_PRIVATE_RELEASE='1';process.env.TTR_R22_PRIVATE_ALL_CARS='0';const peers=[];
 const host={admit:async t=>({pilot:t,admission:'a'+t,name:'Synthetic '+t[0],unlockedCars:['scatto','tuono']}),moderationCheck:async()=>({blocked:[]})},svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:2,eliminationEnabled:true,resumeMs:45000});
 try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16',track='colazione-turbo',connect=async modern=>{const p=peer(url);peers.push(p);const h=await p.wait('hello');A.ok(h.features.includes('rank_pickup_v2'));p.send({type:'snapshot_mode',mode:'binary-v2',...flags,...(modern?{rankPickupV2:1}:{})});return p;};
 const a=await connect(true),b=await connect(all);a.send({type:'create',ticket:'a'.repeat(43),car:0,capacity:8,track});const j=await a.wait('joined');b.send({type:'join',ticket:'b'.repeat(43),car:1,code:j.code});const k=await b.wait('joined');await a.wait('room_state',x=>x.members.length===2);for(const p of [a,b])p.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});const [x,y]=await Promise.all([a.wait('start'),b.wait('start')]);A.equal(x.rankPickupV1,1);A.equal(y.rankPickupV1,1);A.equal(x.rankPickupV2,all?1:undefined);A.equal(y.rankPickupV2,x.rankPickupV2);
 const epoch=(await a.wait('room_state',m=>m.overview?.phase==='waiting')).overview.epoch;for(const p of [a,b])p.send({type:'overview_ready',track,epoch});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);const s=await a.wait('snapshot',m=>m.state.tick>240,30000),t=await b.wait('snapshot',m=>m.state.tick===s.state.tick);A.deepEqual(s.state.cars,t.state.cars);
 if(all){b.ws.close();await a.wait('player_disconnected');const older=await connect(false);older.send({type:'resume',code:k.code,token:k.resumeToken});await older.wait('resume_rejected');older.ws.close();const newer=await connect(true);newer.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newer.wait('resumed');A.equal(resumed.rankPickupV2,1);await newer.wait('snapshot');}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();for(const [k,v] of keep)if(v===undefined)delete process.env[k];else process.env[k]=v;}}
test('registered private online: new clients negotiate V2, snapshots match, old resume refused',()=>hall(true));
test('registered private online: mixed cached client and R42 keep V1',()=>hall(false));
const Career=require('./race/r45-career-replay.cjs');
test('R42 career scene and old R41 replay select their exact version; same deterministic state before drops',()=>{
 A.equal(Career.R42,'palco-r42-tail-pickups-v1');A.equal(Career.NOW,'palco-r43-laundry-v1');A.ok(Career.r39Ready());const e=Career.event(8),cfg={...e,car:e.forcedCar||'scatto',view:{w:926,h:428},grid:4},old=Career.open({config:{...cfg,scene:Career.R41},seed:7}),now=Career.open({config:{...cfg,scene:Career.R42},seed:7});A.ok(old&&now);A.equal(old.race().rankPickupV1,true);A.notEqual(old.race().rankPickupV2,true);A.equal(now.race().rankPickupV2,true);A.deepEqual(plain(old.state()),plain(now.state()));old.run([[60,0,0,0]]);now.run([[60,0,0,0]]);A.deepEqual(plain(old.state()),plain(now.state()));
});
// Every ordinary campaign begins on the new exact scene with its actual field.
test('all 12 Career track starts, in R42 and in the version of today, enable the revised rank lottery',()=>{
 for(const scene of [Career.R42,Career.NOW])for(let i=0;i<12;i++){
  const e=Career.event(i),config={...e,car:e.forcedCar||'scatto',view:{w:926,h:428},grid:0,scene};
  A.equal(Career.validCareerScene(scene,e.trackId),true,e.trackId);
  const g=Career.open({config,seed:7});A.ok(g,e.trackId);const r=g.race();
  A.equal(r.careerScene,scene,e.trackId);A.equal(r.cars.length,e.racers,e.trackId);A.equal(r.rankPickupV1,true,e.trackId);A.equal(r.rankPickupV2,true,e.trackId);A.equal(r.shieldV1,true,e.trackId);
  A.equal(g.run([[60,0,0,0]]).ticks,60,e.trackId);
  console.log(scene,'Career start',e.trackId,e.eventMode,e.racers);
 }
});
// Test-only observer: leave the seeded RNG and its call order untouched, observe
// the exact draw inside collect, and independently compare V1 with V2.
const observeCollect=`
 window.qaLoot=[];
 let realPickups;
 Object.defineProperty(window,'TTRRacePickups',{configurable:true,get(){return realPickups},set(api){
  realPickups={...api,create(deps){
   const real=api.create(deps);
   return {...real,collect(c,old){
    const r=deps.getRace(),n0=c.pickupsCollected||0,random=Math.random,draws=[];
    const active=r.cars.filter(v=>!v.done&&!v.eliminated),tie=(a,b)=>(a.gridSlot??a.id)-(b.gridSlot??b.id)||a.id-b.id;
    const order=active.sort((a,b)=>deps.K.racePosition(b)-deps.K.racePosition(a)||tie(a,b)),rank=order.indexOf(c);
    Math.random=()=>{const v=random();draws.push(v);return v};
    try{real.collect(c,old)}finally{Math.random=random}
    if((c.pickupsCollected||0)>n0&&order.length===8&&rank>=6)
     window.qaLoot.push({rank:rank+1,draws,item:c.item,expected:api.rankPickup(r,c,deps.K,draws[0]),old:api.rankPickup({...r,rankPickupV2:false},c,deps.K,draws[0])});
   }};
  }};
 }});
`;
// A complete proof is replayed with the new immutable scene, not judged with R41.
test('current Career R42 proof: full Playroom trace replays with the same record; historical R41 remains available',()=>{
 const track='playroom-panic',e=Career.event(8),config={...e,car:e.forcedCar||'scatto',view:{w:926,h:428},grid:4,scene:Career.R42},seed=7,g=Career.open({config,seed,before:observeCollect});A.ok(g);const r=g.race();A.equal(r.cars.length,8);const D=g.page.TTRSeason.get(track).track,L=g.page.TTRPilota3D,T=[];let last=null;
 for(let i=0;i<60*400&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p;if(r.regole3d.aperto&&!c.seasonBranch&&p>D.entry-.03&&p<D.entry+.016)c.seasonAim=D.shortcuts[0].id;let u=r.countdown>0||r.intro3d>0?null:L.guida(c,r,{steer:0,gas:true});if(!u){const v=Math.max(60,Math.abs(c.speed)),m=D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,c.item&&i%30===0?1:0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&!last[3]&&!q[3]&&last[0]<600)last[0]++;else T.push(last=q.slice());}
 A.ok(r.finished);const loot=plain(g.page.qaLoot);A.ok(loot.length,'tail pickups observed');for(const a of loot){A.equal(a.draws.length,1);A.equal(a.item,a.expected);}const changed=loot.filter(a=>a.item==='turbo'&&a.old!=='turbo');A.ok(changed.length,'at least one seeded tail draw actually differs from V1: '+JSON.stringify(loot));console.log('R42 tail pickups',JSON.stringify(loot),'V2-only turbo',changed.length);const v=Career.verify({config,seed,trace:T});A.equal(v.valid,true,v.reason);A.equal(v.record.scene,Career.R42);A.deepEqual(plain(v.record),plain(r.careerRecord));console.log('R42 proof record',v.ticks,'steps, place',v.record.place,'scene',v.record.scene);
});
