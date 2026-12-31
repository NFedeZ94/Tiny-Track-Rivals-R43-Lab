'use strict';
// The CPU on the bathroom with two levels, in real races of the main page without a page: it finishes, it does not fall, it is quicker the harder it is set, it
// goes around what stands on the road and what crosses it, holds its line in the wind and uses both roads.
const {test}=require('node:test'),assert=require('node:assert/strict'),{localRace}=require('./test-fixtures/bagno-r29.cjs');
// Whoever plays drives slowly and arrives last, so every CPU driver finishes its own race.
function whole(o,each){const g=localRace(o),r=g.race,me=r.player;for(let i=0;i<60*170&&!r.finished&&!r.cars.every(c=>c===me||c.done);i++){const u=g.drive();g.step(1,{steer:u.steer,gas:me.speed<215,brake:me.speed>245});each?.(r,g);}
  const cpu=r.cars.filter(c=>c!==me);return {g,r,cpu,times:cpu.map(c=>c.done?c.finishTime:Infinity),again:(r.recoveryHistory||[]).filter(h=>h.car!==me.id)};}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
test('three levels: everybody finishes, almost nobody starts again, and harder is quicker',()=>{
  const by={};for(const [diff,n,seed] of [[.86,4,12],[.86,8,31],[1,4,12],[1,8,31],[1.13,4,12],[1.13,8,31]]){const x=whole({diff,n,seed,car:seed%20});assert.ok(x.times.every(Number.isFinite),`${diff}, ${n} cars: ${x.times}`);
    assert.ok(x.again.length<=1,JSON.stringify(x.again.map(h=>[h.reason,h.time])));(by[diff]??=[]).push(...x.times);}
  const [easy,mid,hard]=[.86,1,1.13].map(d=>mean(by[d]));console.log('mean of three laps',easy.toFixed(1),mid.toFixed(1),hard.toFixed(1));assert.ok(hard<mid-3&&mid<easy-3,[easy,mid,hard].join());assert.ok(hard<97,'a hard driver is worth beating: '+hard);
});
// Two hard races of eight, looked at from more than one side.
let two=null;const hardRaces=()=>two??=[2,6].map(seed=>{const o={foam:0,road:0,early:0,first:null,pace:Array.from({length:40},()=>[0,0])},side={};const x=whole({diff:1.13,n:8,seed},(r,g)=>{const D=g.page.TTRBathG41.track;if(r.regole3d.mossa===null){if(r.cars.some(c=>c.onBridge))o.early++;}else o.first??=r.regole3d.mossa;
  for(const c of r.cars){if(c===r.player||c.done)continue;const p=c.routeStableP??c.p,s=side[c.id]??={},q=o.pace[Math.floor(p*40)%40];if(r.time>8){q[0]+=c.speed;q[1]++;}if(p>D.entry-.01&&p<D.entry&&r.regole3d.aperto&&!s.at){s.at=true;s.on=false;}if(s.at&&c.onBridge)s.on=true;if(s.at&&p>D.exit+.02&&p<D.exit+.06){s.on?o.foam++:o.road++;s.at=false;}}});return {...x,...o};});
test('good drivers take the foam once it is there, never before, and some stay on the road',()=>{
  const L=hardRaces(),sum=k=>L.reduce((s,x)=>s+x[k],0);assert.equal(sum('early'),0,'before the duck has gone');assert.ok(sum('foam')>=12&&sum('road')>=2,`foam ${sum('foam')}, road ${sum('road')}`);for(const x of L)assert.ok(x.first>28&&x.first<48,'it opens at '+x.first);
});
test('the foam is worth something, but not the race: less than a second a lap for the same driver',()=>{
  const one=corta=>{const g=localRace({n:2,seed:3,diff:1.13}),r=g.race,D=g.page.TTRBathG41.track,c=r.player,o=r.cars[1];Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.pickups.forEach(p=>p.cool=1e9);r.environmentEvents.next=1e9;r.environmentEvents.active=null;r.aiFactor=1.13;
    r.regole3d.sale=-99;r.regole3d.mossa=-20;g.step(2);const p0=.37,q=D.point(p0),a=D.tangent(p0);Object.assign(c,{x:q.x,y:q.y,a,p:p0,lastP:p0,routeStableP:p0,auditP:p0,lapsCompleted:1,speed:c.profile.max*.97});c.lastValidPosition={x:q.x,y:q.y,a,p:p0,laps:1,flags:c.flags.slice()};
    const t0=r.time;for(let i=0;i<60*20;i++){const p=c.routeStableP;if(!c.onBridge)c.deskTry=corta&&p>D.entry-.03&&p<D.entry+.03;g.step(1,g.drive(c));if(c.routeStableP>D.exit+.05&&c.routeStableP<.9)return {t:r.time-t0,on:c.shortcutCompleted};}return {t:Infinity};};
  const road=one(false),foam=one(true);assert.equal(foam.on,1);assert.equal(road.on||0,0);const gain=road.t-foam.t;console.log('road',road.t.toFixed(2),'foam',foam.t.toFixed(2));assert.ok(gain>.25&&gain<1.1,'it saves '+gain.toFixed(2));
});
test('tube, bottle and tin never stop a hard driver, and the soap hardly ever',()=>{
  let soap=0,passed=0;for(const x of hardRaces()){soap+=x.r.regole3d.conti.saponetta||0;passed+=x.cpu.length*3;const hits=['tubetto','flacone','latta'].reduce((s,n)=>s+(x.r.regole3d.conti[n]||0),0);assert.ok(hits<=8,'against what stands still: '+hits);assert.equal(x.r.regole3d.conti.acqua||0,0,'in the water');}
  assert.ok(soap<=passed*.12,`the soap: ${soap} times in ${passed}`);
});
test('there is no spot of the lap where the hard drivers all brake: not on the ramps, not beside what stands on the road, not after the hairpin',()=>{
  const L=hardRaces(),mean=Array.from({length:40},(_,i)=>{const [v,n]=L.reduce((s,x)=>[s[0]+x.pace[i][0],s[1]+x.pace[i][1]],[0,0]);return v/n;}),low=Math.min(...mean);assert.ok(low>215,`${low.toFixed(0)} px/s at ${(mean.indexOf(low)/40).toFixed(3)}`);
});
test('in the wind a hard driver stays on the road, and is moved much less than who lets go of the wheel',()=>{
  const side=(blow,who)=>{const g=localRace({n:2,seed:3}),r=g.race,D=g.page.TTRBathG41.track,K=g.page.TTRCore,Q=g.page.TTRBagno3D,F=Q.PHON,c=r.cars[0],o=r.cars[1];Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.pickups.forEach(p=>p.cool=1e9);r.environmentEvents.next=1e9;r.environmentEvents.active=null;
    const p0=D.phaseAt(735,1060),q=D.point(p0),a=D.tangent(p0);Object.assign(c,{x:q.x,y:q.y,a,p:p0,lastP:p0,routeStableP:p0,auditP:p0,speed:c.profile.max*.97});c.lastValidPosition={x:q.x,y:q.y,a,p:p0,laps:0,flags:c.flags.slice()};r.time=F.parte+F.giro*2+(blow?F.avviso+.1:F.avviso+F.soffia+.3);r.aiFactor=1.13;let end=0;
    for(let i=0;i<150;i++){const p=c.routeStableP??c.p,u=who==='cpu'?g.drive(c):{steer:K.angleDiff(D.tangent(p+c.speed*.13/D.length),c.a)*3.2};g.step(1,{steer:Math.max(-1,Math.min(1,u.steer)),gas:true,brake:false});const m=D.point(c.routeStableP),t=D.tangent(c.routeStableP);if(c.routeStableP>p0+.06)break;end=(c.y-m.y)*Math.cos(t)-(c.x-m.x)*Math.sin(t);assert.ok(!(c.tableFalling>0));}
    return end;};
  const loose=Math.abs(side(true,'hand')-side(false,'hand')),cpu=Math.abs(side(true,'cpu')-side(false,'cpu'));assert.ok(loose>40,'who does nothing: '+loose);assert.ok(cpu<loose*.6,'the CPU: '+cpu+' against '+loose);
});
test('elimination with a phone left on the table: whoever does not drive is out in a few seconds, round after round',()=>{
  for(const seed of [3,4]){const g=localRace({mode:'elimination',n:6,diff:1.13,seed}),r=g.race,still={steer:0,gas:false,brake:false};let from=0,round=r.elim.round,longest=0,n=0;for(let i=0;i<60*125&&!r.finished;i++){g.step(1,still);if(r.elim.round!==round){round=r.elim.round;longest=Math.max(longest,r.time-from);from=r.time;n++;}}
    assert.ok(n>=3&&longest<45,`seed ${seed}: ${n} rounds, the longest ${longest.toFixed(0)} s`);}
});
test('a car left alone anywhere on the lap is never stuck for more than three seconds',()=>{
  const g=localRace({n:2,seed:3,diff:1.13}),r=g.race,D=g.page.TTRBathG41.track,c=r.player,o=r.cars[1],still={steer:0,gas:false,brake:false};Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.pickups.forEach(p=>p.cool=1e9);r.environmentEvents.next=1e9;r.environmentEvents.active=null;const base=JSON.stringify(c,(k,v)=>k==='profile'?undefined:v);
  for(let k=0;k<60;k++){const p=k/60,q=D.point(p),a=D.tangent(p),clean=JSON.parse(base);for(const n of Object.keys(c))if(!(n in clean)&&n!=='profile')delete c[n];Object.assign(c,clean,{x:q.x,y:q.y,a,p,lastP:p,routeStableP:p,auditP:p,speed:200,lapsCompleted:0});c.lastValidPosition={x:q.x,y:q.y,a,p,laps:0,flags:c.flags.slice()};r.finished=false;
    let still0=0,x=c.x,y=c.y;for(let i=0;i<60*12;i++){g.step(1,still);if(i%30===29){still0=Math.hypot(c.x-x,c.y-y)<18?still0+.5:0;x=c.x;y=c.y;assert.ok(still0<=3,`from ${p.toFixed(3)}: stuck at ${x.toFixed(0)},${y.toFixed(0)}`);}}}
});
test('elimination goes on round after round, and every new start is on the road, away from toothbrush and soap',()=>{
  const g=localRace({mode:'elimination',n:4,diff:1,seed:8}),r=g.race,D=g.page.TTRBathG41.track,Q=g.page.TTRBagno3D,K=g.page.TTRCore;const rounds=new Set();let last=null;
  for(let i=0;i<60*240&&!r.finished&&rounds.size<5;i++){g.step(1);if(r.elim.round!==last){last=r.elim.round;rounds.add(last);for(const c of r.cars)if(!c.eliminated){assert.ok(K.nearestTrack(c,D.points).distance<D.laneHalf-20);assert.ok(Math.hypot(c.x-Q.ELETTRICO.x,c.y-Q.ELETTRICO.y)>Q.ELETTRICO.testa+20||r.time<1);}}}
  assert.ok(rounds.size>=3,'rounds '+[...rounds]);assert.ok(r.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
