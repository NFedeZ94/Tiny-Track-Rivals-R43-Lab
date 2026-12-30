'use strict';
const {test}=require('node:test'),A=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const R=require('./race/r45-career-replay.cjs'),Online=require('./cloud/server-foundation/r45-career-online.cjs'),Roster=require('./cloud/server-foundation/r45-roster-proof.cjs');
const contract=require('./catalogue/roster-r38/roster.json'),groupWins=[...contract.groups.rookie,...contract.groups.pro,...contract.groups.master];
const plain=x=>JSON.parse(JSON.stringify(x));
function load(file,active=false){const box=vm.createContext({TTR_R39_ROSTER:active});vm.runInContext(fs.readFileSync(file,'utf8'),box);return box.TTRCareerCore;}
const core='site/js/08-career-core.js',C=load(core),oldScene='palco-r35-career-parity-v1',scene=R.R39,view={w:926,h:428};
function medals(C,keys,legacy=false){const s=plain(C.fresh());s.medals=Object.fromEntries(keys.map(k=>[k,true]));if(legacy){delete s.unlockOrder;delete s.legacyApex;}return s;}
test('staged R39 reward order is exact, old unlock order remains default, migration retains only active earned IDs',()=>{
 for(const file of [core,'site/lab-r22d/js/08-career-core.js','cloud/server-foundation/r45-career-core.js']){
  const Old=load(file),Next=load(file,true);
  A.deepEqual(plain(Next.wins),groupWins);
  A.deepEqual(plain(Old.wins),['aero','enduro','brezza','volt','roccia','martello','lampo','titan','hotflash','metrocab','interceptor','retrosprint']);
  const historic=medals(Old,['0:race','1:race','2:race','3:race','4:race','5:race','6:race','7:race','8:race'],true);
  const old=plain(Old.earned(historic)),next=plain(Next.earned(historic)),s=plain(Next.normalize(historic));
  A.equal(s.rosterOrder,39);A.equal(s.legacyApex,true);A.ok(next.includes('apex')&&next.includes('tempesta'));A.ok(!next.includes('aero')&&!next.includes('roccia'));
  for(const id of old.filter(id=>!['aero','roccia'].includes(id)))A.ok(next.includes(id),id);
  A.deepEqual(s.medals,historic.medals);A.deepEqual(plain(Next.normalize(s)),s);
  // A new R39 account unlocks just the new mapped car, no legacy surplus.
  const newer=medals(Next,['3:race','11:race']);
  A.deepEqual(plain(Next.earned(newer)),['campanella','cava']);
  A.ok(!Next.event(newer,11)); // Master event still requires 21 medals; cannot earn Cava early by admission.
  A.deepEqual(plain(Next.thresholds),[{medals:9,car:'tempesta'},{medals:21,car:'apex'},{medals:30,car:'behemoth'}]);
 }
});
test('retired proof-only IDs stay eligible in old scenes, but new scene active ownership excludes them and rejects cross-version IDs',()=>{
 const keys=Array.from({length:36},(_,i)=>Math.floor(i/3)+':'+['race','challenge','mastery'][i%3]);
 const prior=medals(C,keys,true),migrated=plain(C.normalize(prior,true));
 const config=(car,scene)=>({index:6,boss:false,car,view,grid:0,scene});
 for(const car of ['aero','roccia','apex'])A.ok(Online.configFor(migrated,config(car,oldScene),true),car);
 for(const car of ['aero','roccia'])A.equal(Online.configFor(migrated,config(car,scene),true),null);
 for(const car of ['campanella','cava']){A.equal(Online.configFor(migrated,config(car,oldScene),true),null);A.equal(Online.configFor(migrated,config(car,scene),false),null);A.ok(Online.configFor(migrated,config(car,scene),true));}
 A.ok(!Roster.currentCars(C,migrated,true).includes('aero'));A.ok(!Roster.currentCars(C,migrated,true).includes('roccia'));
 A.ok(Roster.currentCars(C,migrated,true).includes('campanella'));A.ok(Roster.currentCars(C,migrated,true).includes('cava'));
 const newer=medals(load(core,true),keys.slice(0,9));
 A.equal(Online.configFor(newer,config('apex',oldScene),true),null);
 A.equal(Online.configFor(newer,config('cava',scene),true),null);
 A.ok(Online.configFor(newer,config('tempesta',oldScene),true));
});
test('future active settlement of historic pending real-shaped record preserves old eligibility and awards current medal',()=>{
 const prior=medals(C,Array.from({length:15},(_,i)=>Math.floor(i/3)+':'+['race','challenge','mastery'][i%3]),true);
 const state=plain(C.normalize(prior,true));A.equal(state.rosterOrder,39);
 for(const car of ['aero','roccia','apex']){
  const cfg={...Online.configFor(state,{index:6,boss:false,car,view,grid:0,scene:oldScene},true),scene:oldScene};
  const record={mode:'career',finished:true,careerVersion:2,eventMode:cfg.eventMode,scene:oldScene,trackIndex:6,trackId:cfg.trackId,boss:false,carId:car,place:1,racerCount:cfg.racers,laps:3,respawns:0,failed:0,lapRows:[]};
  const out=Online.award(state,cfg,record,true);A.equal(out.accepted,true,car);A.equal(out.state.medals['6:race'],true);A.ok(out.newMedals.includes('6:race'));A.ok(out.newUnlocks.includes('retrosprint'));A.ok(!Roster.currentCars(C,out.state,true).includes(car)&&car!=='apex'||car==='apex');
 }
});
test('new scene proofs are admitted with the frozen archive of R39 and can be turned off; old manifests still match',()=>{
 A.equal(Roster.enabled,true);A.equal(R.r39Ready(),true);
 const off=require('node:child_process').spawnSync(process.execPath,['-p',"require('./cloud/server-foundation/r45-roster-proof.cjs').enabled"],{cwd:__dirname,env:{...process.env,TTR_R39_ROSTER:'0'},encoding:'utf8'});A.equal(off.stdout.trim(),'false',off.stderr);
 const e=R.event(6);A.equal(R.validCareerScene(scene,e.trackId),true);A.equal(R.validCareerScene(scene,'rooftop_rush'),false);
 const cfg={...e,car:'campanella',scene,view,grid:0};for(const car of ['campanella','cava','metrocab'])A.equal(R.verify({config:{...cfg,car},seed:1,trace:[[1,0,0,0]]}).reason,'unfinished',car);
 A.equal(R.verify({config:{...cfg,car:'aero'},seed:1,trace:[[1,0,0,0]]}).reason,'invalid_config');
 A.equal(R.verify({config:{...cfg,scene:oldScene},seed:1,trace:[[1,0,0,0]]}).reason,'invalid_config');
 let count=0;for(let dir of fs.readdirSync('race').filter(s=>s.startsWith('replay-')&&fs.existsSync('race/'+s+'/manifest.json'))){let rev=dir.slice(7);if(rev==='rc34')rev='r11';for(const p of Object.keys(require('./race/'+dir+'/manifest.json').sha256)){require('./race/replay-source.cjs').read(p,rev);count++;}}A.ok(count>=1369);
});
test('backup migration marker and grandfathered active vehicle entitlements survive strict restore and sync',()=>{
 const Next=load(core,true),Old=load(core),s=medals(Old,['1:race','4:race','7:race']);
 const B=require('./site/js/46-r33-career.js'),server=require('./cloud/r33/js/46-r33-career.js'),sync=require('./site/js/51-r34-career-sync.js');
 const backup=B.snapshot(Next,s);A.equal(backup.rosterOrder,39);A.deepEqual(plain(backup.legacyRosterWins),['enduro','titan']);A.ok(server.validate(backup));A.equal(server.validate({...backup,legacyRosterWins:['roccia']}),false);
 const store=new Map(),storage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)};B.restore(storage,Next,backup);const restored=JSON.parse(store.get(Next.STORAGE_KEY));A.deepEqual(plain(Next.earned(restored)),plain(Next.earned(s)));
 const older=B.snapshot(Old,s);A.equal(sync.plan(backup,{data:older,revision:1},{revision:1,snapshot:sync.canonical(older)}),'upload');
 A.equal(sync.plan({...backup,legacyRosterWins:[]},{data:backup,revision:2},{revision:2,snapshot:sync.canonical(backup)}),'conflict');
});
