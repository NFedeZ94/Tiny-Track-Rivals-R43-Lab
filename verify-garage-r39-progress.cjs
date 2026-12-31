'use strict';
// Progress across the change of garage (R39): nothing that was won is taken away except the two cars that left, new wins follow the new order, a race that was
// waiting to be judged keeps its promise, and neither the weekly gold car nor the weekly event draws a car that is no longer there.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),plain=x=>JSON.parse(JSON.stringify(x)),{read:archived}=require('./race/replay-source.cjs');
const load=(text,on)=>{const w=vm.createContext(on===undefined?{}:{TTR_R39_ROSTER:on});vm.runInContext(text,w);return w.TTRCareerCore;};
const COPIES=['site/js/08-career-core.js','site/lab-r22d/js/08-career-core.js','cloud/server-foundation/r45-career-core.js'],Old=load(archived('js/08-career-core.js','r34'));
const GONE=['aero','roccia'],ORDER=['metrocab','titan','brezza','campanella','lampo','martello','retrosprint','interceptor','enduro','volt','hotflash','cava'];
const TIERS=[[9,'tempesta'],[21,'apex'],[30,'behemoth']],TRACKS=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
let s=11;const rnd=()=>(s=(s*48271)%2147483647)/2147483647;
const state=p=>{const medals={};for(let i=0;i<12;i++)if(rnd()<p){medals[i+':race']=true;for(const t of ['challenge','mastery'])if(rnd()<p)medals[i+':'+t]=true;}return {version:3,medals,finishes:20,podiums:14,wins:9,finalWon:rnd()<.2,lastEarned:[],pendingUnlocks:rnd()<.5?['aero','enduro']:[]};};

test('the new order of prizes, one circuit one car, is the approved one in all three copies',()=>{
  for(const f of COPIES){const C=load(read(f),true);assert.deepEqual(plain(C.wins),ORDER,f);assert.deepEqual(plain(C.thresholds).map(t=>[t.medals,t.car]),TIERS,f);
    TRACKS.forEach((track,i)=>{const e=C.earned({version:3,unlockOrder:2,rosterOrder:39,legacyRosterWins:[],medals:{[i+':race']:true}});assert.deepEqual(plain(e),[ORDER[i]],`${f} ${track}`);});}
});
test('whoever arrives from the Sofa release keeps every car, medal and counter; only Aero R and Roccia SUV leave',()=>{
  let seen=0;for(let k=0;k<1500;k++){const before=state(rnd()),had=plain(Old.earned(before)),list=COPIES.map(f=>load.cache?.[f]||((load.cache??={})[f]=load(read(f),true)));
    for(const C of list){const now=plain(C.normalize(before)),has=plain(C.earned(before)),again=plain(C.earned(JSON.parse(JSON.stringify(now))));
      for(const car of had)if(!GONE.includes(car)){assert.ok(has.includes(car),car);seen++;}for(const car of GONE)assert.ok(!has.includes(car)&&!now.pendingUnlocks.includes(car));
      for(let i=0;i<12;i++)if(before.medals[i+':race'])assert.ok(has.includes(ORDER[i]),'also what that circuit gives today: '+ORDER[i]);
      assert.deepEqual(again,has,'the same after saving and opening again');assert.deepEqual(now.medals,plain(Old.normalize(before).medals));for(const n of ['finishes','podiums','wins','finalWon'])assert.equal(now[n],before[n]);}}
  assert.ok(seen>5000);
});
test('from then on a new win gives today’s car only, and more medals never cost a car',()=>{
  const C=load(read(COPIES[0]),true);for(let k=0;k<200;k++){let now=plain(C.normalize(state(.3))),has=plain(C.earned(now));
    for(const key of TRACKS.flatMap((_,i)=>['race','challenge','mastery'].map(t=>i+':'+t)).sort(()=>rnd()-.5)){if(now.medals[key])continue;now={...now,medals:{...now.medals,[key]:true}};const next=plain(C.earned(now));for(const car of has)assert.ok(next.includes(car),car);
      if(key.endsWith(':race'))assert.ok(next.includes(ORDER[parseInt(key)]));has=next;}
    assert.equal(new Set([...has,'scatto','tuono','polvere','turbovan','neon']).size,20);}
});
test('a race driven before the change and judged after it gives the car promised then, and today’s; a race of today only today’s',()=>{
  const Online=require('./cloud/server-foundation/r45-career-online.cjs'),C=load(read(COPIES[2]),true),medals=Object.fromEntries([0,1,2].flatMap(i=>['race','challenge','mastery'].map(t=>[i+':'+t,true]))),start={version:3,unlockOrder:2,rosterOrder:39,legacyApex:false,legacyRosterWins:[],medals};
  for(const [scene,cars] of [['palco-r33-market-v1',['lampo','retrosprint']],['palco-r35-career-parity-v1',['lampo','retrosprint']],['palco-r39-roster-v1',['retrosprint']],['palco-r40-duel-v1',['retrosprint']],['palco-r41-playroom-v1',['retrosprint']],['palco-r42-tail-pickups-v1',['retrosprint']],['palco-r43-laundry-v1',['retrosprint']],['palco-r44-polish-v1',['retrosprint']],['palco-r45-terrazza-v1',['retrosprint']],['palco-r46-laboratorio-v1',['retrosprint']],['palco-r51-bagno-v1',['retrosprint']]]){
    const c=Online.configFor(start,{index:6,boss:false,car:'scatto',view:{w:926,h:428},grid:0,scene},true);assert.ok(c,scene);
    const race={mode:'career',finished:true,careerVersion:2,eventMode:c.eventMode,scene,trackIndex:6,trackId:c.trackId,boss:false,carId:'scatto',place:1,racerCount:c.racers,laps:3,respawns:0,failed:0,lapRows:[]};
    const r=plain(Online.award(start,{...c,scene},race,true));assert.equal(r.accepted,true,scene);assert.deepEqual(r.newUnlocks.sort(),cars,scene);assert.deepEqual(plain(C.earned(r.state)).filter(x=>['lampo','retrosprint'].includes(x)).sort(),cars);
    const twice=plain(Online.award(r.state,{...c,scene:'palco-r33-market-v1'},{...race,scene:'palco-r33-market-v1'},true));assert.deepEqual(plain(C.earned(twice.state)).sort(),plain(C.earned(r.state)).sort(),'a medal already there promises nothing more');}
});
test('the weekly gold car keeps its turn; the two new cars take the turns of the two that left',()=>{
  const {featured}=require('./cloud/server-foundation/r45-rewards.cjs'),C=require('./site/js/r45-reward-catalog.js'),swap={aero:'campanella',roccia:'cava'};
  const was=['scatto','tuono','polvere','lampo','aero','enduro','brezza','volt','roccia','martello','turbovan','titan','hotflash','metrocab','interceptor','retrosprint','apex','tempesta','behemoth','neon'];
  const seen=new Set();for(let w=0;w<60;w++)for(const [mode,ahead] of [['race',0],['elimination',10]]){const week=new Date(Date.UTC(2026,11,28)+w*7*86400000).toISOString().slice(0,10),n=Math.floor((Date.parse(week)-Date.parse('1970-01-05'))/(7*86400000)),car=featured(week,mode),then=was[(n+ahead)%20];assert.equal(car,swap[then]||then,week+' '+mode);seen.add(car);}
  assert.equal(seen.size,20);for(const f of ['site/js/r45-reward-catalog.js','site/lab-r22d/js/r45-reward-catalog.js','cloud/server-foundation/r45-reward-catalog.js'].filter(f=>fs.existsSync(path.join(__dirname,f))))assert.equal(read(f),read('site/js/r45-reward-catalog.js'),f);assert.ok(C.rotation.every(id=>C.items.some(x=>x.id.includes(id))));
});
test('the weekly event never draws a car that left',()=>{
  const E=require('./race/event-runtime.cjs'),{active}=require('./race/garage.cjs'),roster=['scatto','tuono','polvere','lampo','aero','enduro','brezza','volt','neon','roccia','martello','turbovan','titan','hotflash','metrocab','interceptor','retrosprint','apex','tempesta','behemoth'].map(id=>({id})),drawn=new Set();
  for(let w=0;w<18;w++)for(let k=0;k<18;k++){const p=E.plan(Date.UTC(2026,11,30)+w*7*86400000,TRACKS,roster,n=>k%n);if(p.forcedCar!==null)drawn.add(roster[p.forcedCar].id);}
  assert.ok(drawn.size>=18,'drawn '+drawn.size);for(const id of drawn)assert.ok(active.some(c=>c.id===id),id);
});
