'use strict';
const A=require('node:assert/strict'),{test}=require('node:test'),fs=require('fs');
const R=require('./race/r45-career-replay.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs');require('./site/js/08-career-core.js');const C=globalThis.TTRCareerCore,scene=C.R35_CAREER_SCENE,view={w:926,h:428};
const open=(i,boss=false,seed=12345)=>{const e=R.event(i,boss),config={...e,car:e.forcedCar||'scatto',view,grid:0,scene};return {config,g:R.open({config,seed})}};
test('stable medal gates, twelve maps, modern flags and three actual difficulty bands',()=>{
 A.deepEqual(C.tiers.map(t=>t.medals),[0,9,21]);A.deepEqual(C.thresholds.map(t=>t.medals),[9,21,30]);
 for(let i=0;i<12;i++){
  const {config,g}=open(i),r=g.race();
  A.equal(r.careerScene,scene);A.ok(r.regole3d);A.equal(r.cars.length,config.racers);
  A.equal(r.aiFactor,[.90,1.04,1.13][Math.floor(i/4)]);
  for(const k of ['shieldV1','rankPickupV1','clawRangeV2','clawPassV1','clawPassV2','clawChargesV1','multiPickupV1','turboSpintaV1','roadReturnV1','drivingV2','fixedCurbsV1','balanceV1'])A.equal(r[k],true,config.trackId+': '+k);
  A.ok(r.pickups.length>3);A.equal(new Set(r.pickups.map(p=>p.x+':'+p.y)).size,r.pickups.length);
  A.equal(R.validCareerScene(scene,config.trackId),true);
 }
 A.equal(R.validCareerScene(scene,'rooftop_rush'),false);
 const {g}=open(11,true);A.equal(g.race().cars.length,2);A.equal(g.race().careerV2.goal,5);
});
const vm=require('vm'),load=p=>{const box=vm.createContext({});vm.runInContext(fs.readFileSync(p,'utf8'),box);return box.TTRCareerCore;},plain=x=>JSON.parse(JSON.stringify(x));
test('Tempesta 9/Apex 21, existing Apex grandfathered, backups and ownership',()=>{
 const cores=['site/js/08-career-core.js','site/lab-r22d/js/08-career-core.js','cloud/server-foundation/r45-career-core.js'].map(load);
 const state=(C,n)=>({...C.fresh(),medals:Object.fromEntries(Array.from({length:n},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]))});
 for(const C of cores){
 A.deepEqual(plain(C.thresholds),[{medals:9,car:'tempesta'},{medals:21,car:'apex'},{medals:30,car:'behemoth'}]);
 for(const n of [0,8,9,20,21,30,36]){
 const s=state(C,n);A.equal(C.earned(s).includes('tempesta'),n>=9);A.equal(C.earned(s).includes('apex'),n>=21);
 const old=plain(s);delete old.unlockOrder;delete old.legacyApex;old.finishes=99;old.pendingUnlocks=['apex'];const migrated=C.normalize(old); A.deepEqual(plain(migrated.medals),old.medals); A.equal(migrated.finishes,99); A.equal(C.earned(migrated).includes('apex'),n>=9); A.deepEqual(plain(C.normalize(migrated)),plain(migrated));
 }
 }
 const C=cores[0],B=require('./site/js/46-r33-career.js'),server=require('./cloud/r33/js/46-r33-career.js'),Sync=require('./site/js/51-r34-career-sync.js'),owned=require('./cloud/server-foundation/r45-ownership.cjs').owned;for(const old of [true,false]){let s=plain(state(C,9));if(old){delete s.unlockOrder;delete s.legacyApex;}const b=B.snapshot(C,s); A.equal(b.unlockOrder,2);A.equal(b.legacyApex,old);A.ok(server.validate(b));A.equal(owned(JSON.stringify(s)).includes('apex'),old);A.ok(owned(JSON.stringify(s)).includes('tempesta')); const saved=new Map();const storage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)};B.restore(storage,C,b);const restored=JSON.parse(saved.get(C.STORAGE_KEY));A.equal(C.earned(restored).includes('apex'),old);A.equal(Sync.canonical(b),Sync.canonical(restored.version===3?{...restored,version:2}:restored));}
 const b=B.snapshot(C,state(C,1));A.equal(server.validate({...b,legacyApex:true}),false);
});
test('historical replay sources intact',()=>{
 let n=0;for(let dir of fs.readdirSync('race').filter(s=>s.startsWith('replay-')&&fs.existsSync('race/'+s+'/manifest.json'))){let rev=dir.slice(7);if(rev==='rc34')rev='r11';for(const p of Object.keys(require('./race/'+dir+'/manifest.json').sha256)){require('./race/replay-source.cjs').read(p,rev);n++}}A.ok(n>=1369);
});
function play(g,maxSeconds){const r=g.race(),market=r.trackId==='market-rush',D=market?g.page.TTRMarketTrack:g.page.TTRSofaTrack,L=g.page.TTRPilota3D,T=[];let last=null;
 for(let i=0;i<60*maxSeconds&&!r.finished;i++){const c=r.player,p=c.routeStableP??c.p,go=r.regole3d.aperto&&(market?!!c.marketState||p>D.entry-.045&&p<D.entry+.014:!!c.sofaBranch||p>D.entry-.028&&p<D.entry+.024);
  let u=r.countdown>0||r.intro3d>0?null:L.guida(c,r,{steer:0,gas:true});
  if(!u){const v=Math.max(60,Math.abs(c.speed)),b=D.shortcutNearest(c),m=go&&p>D.entry-.02&&b.t<.97?D.shortcutPoint(Math.min(1,Math.max(.12,b.t+.09))):D.point((p+(v*.28+26)/D.length)%1),a=Math.atan2(m.y-c.y,m.x-c.x)-c.a;u={steer:Math.atan2(Math.sin(a),Math.cos(a))*2.6};}
  const q=[1,Math.max(-8,Math.min(8,Math.round(u.steer*8))),u.pedal?1:0,c.item&&i%30===0?1:0];g.run([q]);if(last&&last[1]===q[1]&&last[2]===q[2]&&!last[3]&&!q[3]&&last[0]<600)last[0]++;else T.push(last=q.slice());
 }return T;}
for(const [i,seed,seconds] of [[6,12345,200],[7,7,850]]) test('full race and independent replay '+i,()=>{
 const {config,g}=open(i,false,seed),trace=play(g,seconds);A.ok(g.race().finished,'race unfinished');const record=g.record();A.equal(record.scene,scene);console.log('Full',i,g.race().time,record.place,record.respawns);const replay=R.verify({config,seed,trace});A.equal(replay.valid,true,replay.reason);A.deepEqual(replay.record,record);
});
test('careers consume new gadgets using real engine steps, including elimination',()=>{
 for(const index of [0,1]){
 const {g}=open(index),r=g.race(),c=r.player;g.run([[240,0,0,0]]);
 c.item='shield';g.run([[1,0,0,1]]);A.ok(c.shield>3.9);A.equal(r.careerStats.shields,1);
 c.item='turbo';g.run([[1,0,0,1]]);A.ok(c.boost>=1.45);A.equal(r.careerStats.turbos,1);
 c.item='claw';c.clawCharges=3;g.run([[1,0,0,1]]);A.equal(c.clawCharges,2);
 }
});
test('modern mission predicates require actual Desk contact, both Garden routes, and include shield use',()=>{
 const state={...C.fresh(),medals:Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+':'+['race','challenge','mastery'][i%3],true]))};
 for(const i of [2,5,6]){delete state.medals[i+':challenge'];delete state.medals[i+':mastery'];}
 const record=i=>({mode:'career',finished:true,careerVersion:2,eventMode:'race',scene,trackIndex:i,trackId:C.trackIds[i],carId:'scatto',boss:false,place:1,racerCount:C.event(state,i).racers,laps:3,respawns:0,failed:0,environmentContacts:0,oilHits:0,pickups:3,turbos:0,oils:0,claws:0,shields:0,shortcuts:2,deskObstacleHits:0,lapRows:[{lap:1,shortcuts:0,pickups:1},{lap:2,shortcuts:1,pickups:1},{lap:3,shortcuts:1,pickups:1}]});
 let d=record(2);A.ok(C.applyResult(state,d).newMedals.includes('2:mastery'));A.equal(C.applyResult(state,{...d,deskObstacleHits:1}).newMedals.includes('2:mastery'),false);
 d=record(5);d.lapRows[2]={lap:3,shortcuts:2,gardenBridge:2,gardenSaucer:0,pickups:1};A.equal(C.applyResult(state,d).newMedals.includes('5:mastery'),false);d.lapRows[2].gardenSaucer=1;A.ok(C.applyResult(state,d).newMedals.includes('5:mastery'));
 d=record(6);d.shortcuts=0;d.lapRows.forEach(row=>row.shortcuts=0);d.shields=2;A.ok(C.applyResult(state,d).newMedals.includes('6:challenge'));
});
