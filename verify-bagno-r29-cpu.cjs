'use strict';
// The CPU on Bagno Sprint, in real races of the main page without a page: it finishes, it does not fall, it is quicker the harder it is set, it holds its
// line in the wind of the hair dryer and waits for the soap.
const {test}=require('node:test'),assert=require('node:assert/strict'),{localRace}=require('./test-fixtures/bagno-r29.cjs');
// Whoever plays drives slowly and arrives last, so every CPU driver finishes its own race.
function whole(o){const g=localRace(o),r=g.race,me=r.player;for(let i=0;i<60*140&&!r.finished&&!r.cars.every(c=>c===me||c.done);i++){const u=g.drive();g.step(1,{steer:u.steer,gas:me.speed<175,brake:me.speed>205});}
  const cpu=r.cars.filter(c=>c!==me);return {r,cpu,times:cpu.map(c=>c.done?c.finishTime:Infinity),again:(r.recoveryHistory||[]).filter(h=>h.car!==me.id)};}
const mean=l=>l.reduce((a,b)=>a+b,0)/l.length;
test('three levels: everybody finishes, almost nobody starts again, and harder is quicker',()=>{
  const by={};for(const [diff,n,seed] of [[.86,4,12],[.86,8,31],[1,4,12],[1,8,31],[1.13,4,12],[1.13,8,31]]){const x=whole({diff,n,seed,car:seed%20});assert.ok(x.times.every(Number.isFinite),`${diff}, ${n} cars: ${x.times}`);
    assert.ok(x.again.length<=1,JSON.stringify(x.again.map(h=>[h.reason,h.time])));(by[diff]??=[]).push(...x.times);}
  const [easy,mid,hard]=[.86,1,1.13].map(d=>mean(by[d]));console.log('mean of three laps',easy.toFixed(1),mid.toFixed(1),hard.toFixed(1));assert.ok(hard<mid-3&&mid<easy-3,[easy,mid,hard].join());assert.ok(hard<76,'a hard driver is worth beating: '+hard);
});
test('good drivers take the foam once it is there, never before',()=>{
  const x=whole({diff:1.13,n:8,seed:5});assert.ok(x.cpu.reduce((s,c)=>s+(c.shortcutCompleted||0),0)>=6);const g=localRace({diff:1.13,n:8,seed:5}),r=g.race;while(r.regole3d.mossa===null&&r.time<60){g.step(1);assert.ok(r.cars.every(c=>!c.onBridge));}assert.ok(r.time>20&&r.time<45,String(r.time));
});
test('in the wind a hard driver stays on the road, and is moved much less than who lets go of the wheel',()=>{
  const side=(blow,who)=>{const g=localRace({n:2,seed:3}),r=g.race,D=g.page.TTRBathTrack,K=g.page.TTRCore,c=r.cars[0],o=r.cars[1];Object.assign(o,{done:true,x:-9e3});r.countdown=0;r.pickups.forEach(p=>p.cool=1e9);r.environmentEvents.next=1e9;r.environmentEvents.active=null;
    const p0=.862,q=D.point(p0),a=D.tangent(p0);Object.assign(c,{x:q.x,y:q.y,a,p:p0,lastP:p0,routeStableP:p0,auditP:p0,speed:c.profile.max*.97});c.lastValidPosition={x:q.x,y:q.y,a,p:p0,laps:0,flags:c.flags.slice()};r.time=blow?21.55:18.5;r.aiFactor=1.13;let end=0;
    for(let i=0;i<150;i++){const p=c.routeStableP??c.p,u=who==='cpu'?g.drive(c):{steer:K.angleDiff(D.tangent(p+c.speed*.13/D.length),c.a)*3.2};g.step(1,{steer:Math.max(-1,Math.min(1,u.steer)),gas:true,brake:false});const m=D.point(c.routeStableP),t=D.tangent(c.routeStableP);if(c.routeStableP>.95)break;end=(c.y-m.y)*Math.cos(t)-(c.x-m.x)*Math.sin(t);assert.ok(!(c.tableFalling>0));}
    return end;};
  const loose=Math.abs(side(true,'hand')-side(false,'hand')),cpu=Math.abs(side(true,'cpu')-side(false,'cpu'));assert.ok(loose>70,'who does nothing: '+loose);assert.ok(cpu<loose*.5,'the CPU: '+cpu);
});
test('elimination goes on round after round on the new map',()=>{
  const g=localRace({mode:'elimination',n:4,diff:1,seed:8}),r=g.race;const rounds=new Set();for(let i=0;i<60*110&&!r.finished;i++){g.step(1);rounds.add(r.elim.round);}assert.ok(rounds.size>=3,'rounds '+[...rounds]);assert.ok(r.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
