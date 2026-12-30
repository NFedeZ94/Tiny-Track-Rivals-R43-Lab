'use strict';
// Elimination, R40 (the owner's rule of 30/12): with two cars left the view closes in after 15, 30 and 45 seconds; after a minute who is ahead has the point.
// The view gives up road behind the leader, not ahead, moves smoothly, and it is the same on the phone, on the server and in a replay.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {race:local}=require('./test-fixtures/sofa-r34.cjs'),{localRace}=require('./test-fixtures/bagno-r29.cjs'),read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const mode=f=>{const w=vm.createContext({console});w.window=w;vm.runInContext(read(f),w);return w.TTRModeElimination;},{closing}=mode('site/js/10c-mode-elimination.js');
const HALF={w:564.6,h:340.6}; // half of what a phone shows of the ground, in pixels of the race
const lead=r=>r.cars.filter(c=>!c.eliminated).sort((a,b)=>(b.elimDistance||0)-(a.elimDistance||0));

test('three steps, fifteen seconds apart, each a second long; the road ahead stays, the road behind goes',()=>{
  let z=1,a=0;for(let i=0;i<=60*90;i++){const t=i/60,c=closing(t);assert.equal(c.step,Math.min(3,Math.floor(t/15+1e-9)),'at '+t);assert.ok(c.zoom<=z&&z-c.zoom<.0035,'smooth at '+t);assert.ok(c.ahead>=a&&c.ahead-a<.8,'smooth at '+t);z=c.zoom;a=c.ahead;
    assert.ok(HALF.h*c.zoom+c.ahead>HALF.h*.9,`ahead, up and down the screen, at ${t}`);assert.ok(HALF.w*c.zoom+c.ahead>HALF.w*.8,`ahead, across, at ${t}`);}
  const behind=[0,20,35,50,70].map(t=>HALF.h*closing(t).zoom-closing(t).ahead);assert.equal(closing(14.9).zoom,1);assert.equal(closing(0).ahead,0);assert.equal(closing(undefined).zoom,1);
  for(let i=1;i<4;i++)assert.ok(behind[i]<behind[i-1]*.85,'step '+i+' really counts: '+behind.map(Math.round));assert.equal(behind[4],behind[3]);assert.ok(behind[3]>120,'and still leaves two car lengths');
});
// Two cars that never lose each other: the rule that sends cars out is held off, everything else is the real race.
function glued(make,seconds,left=2){const g=make(),r=g.race,log=[],seen=[];let start=null;
  for(let i=0;i<60*seconds&&!r.finished;i++){for(const c of r.cars)c.elimProtection=9;if(r.elim.state==='race'&&r.countdown<=0&&r.cars.filter(c=>!c.eliminated).length>left)for(const c of r.cars.slice(left))c.eliminated=c.done=true;
    const was=lead(r)[0]?.id;g.step(1);const e=r.elim;if(start===null&&e.duel>0)start=r.time-e.duel;const v=g.view();seen.push({t:start===null?0:r.time-start,...v,duel:e.duel||0,state:e.state,round:e.round,lead:was,x0:lead(r)[0]?.x,y0:lead(r)[0]?.y,moving:lead(r)[0]?.speed});
    if(e.state==='celebration'&&!log.some(o=>o.round===e.round))log.push({round:e.round,winner:e.winner,was,t:r.time-start,events:e.events.filter(x=>x.kind==='closing'&&x.round===e.round).map(x=>+(x.t-start).toFixed(1))});if(e.round>1&&r.countdown<2)break;}
  return {r,log,seen};}
test('two cars side by side to the end: 15, 30, 45, and after a minute the one ahead has the point; then everything is wide again',()=>{
  for(const [name,make] of [['sofa',()=>local({mode:'elimination',n:2,diff:1,seed:4})],['bathroom',()=>localRace({mode:'elimination',n:4,diff:1.13,seed:6})]]){
    const {r,log,seen}=glued(make,95);assert.equal(log.length,1,name);assert.equal(log[0].events.join(),'15,30,45',name);assert.ok(log[0].t>=60&&log[0].t<64,`${name}: over at ${log[0].t}`);assert.equal(log[0].winner,log[0].was,name+': who was ahead');assert.equal(r.elim.points.reduce((a,b)=>a+b,0),1);
    for(const s of seen.filter(s=>s.state==='race'&&s.round===1&&s.t>0)){const c=closing(s.duel);assert.ok(Math.abs(s.halfW/HALF.w-c.zoom)<.01&&Math.abs(s.halfH/HALF.h-c.zoom)<.01,`${name}: what is seen at ${s.t}: ${s.halfW}`);}
    const next=seen.filter(s=>s.round===2);assert.ok(next.length>30&&next.every(s=>s.duel===0&&Math.abs(s.halfH/HALF.h-1)<.01),name+': the next round starts wide');}
});
test('the view looks ahead of who leads, without jumping, and who leads is always well inside it',()=>{
  const {seen}=glued(()=>local({mode:'elimination',n:2,diff:1.13,seed:9}),75);let forward=0,n=0,worst=0;
  for(let i=1;i<seen.length;i++){const a=seen[i-1],b=seen[i];if(b.round!==1||b.state!=='race'||b.t<=0)continue;worst=Math.max(worst,Math.hypot(b.x-a.x,b.y-a.y));assert.ok(Math.abs(b.x0-b.x)<b.halfW*.75&&Math.abs(b.y0-b.y)<b.halfH*.75,`inside at ${b.t.toFixed(1)}`);
    if(b.t>50){n++;forward+=Math.hypot(b.x-b.x0,b.y-b.y0);}}
  assert.ok(worst<16,'fastest pan in a step '+worst);assert.ok(forward/n>30&&forward/n<95,'looks ahead by '+forward/n);
});
test('with three cars left nothing closes; when no player is left one stretch of fifteen seconds is enough, and nothing closes',()=>{
  const three=glued(()=>local({mode:'elimination',n:4,diff:1,seed:5}),70,3);assert.equal(three.log.length,0);assert.ok(three.seen.every(s=>s.duel===0&&Math.abs(s.halfH/HALF.h-1)<.01));
  const g=local({mode:'elimination',n:3,diff:1,seed:5}),r=g.race;let out=null,end=null;for(let i=0;i<60*40&&end===null;i++){for(const c of r.cars)c.elimProtection=9;if(r.countdown<=0&&!r.player.eliminated){r.player.eliminated=r.player.done=true;out=r.time;}g.step(1);if(out!==null){assert.equal(r.elim.duel||0,0);if(r.elim.state==='celebration')end=r.time;}}assert.ok(end-out>=15&&end-out<19,'over after '+(end-out));
});
test('online the server closes in for everybody: the rectangle it sends, the time of the duel, and rounds that end',()=>{
  const make=require('./race/r45-bagno-r11-online-lab.cjs').makeFactory();
  const m=make({track:'colazione-turbo',r18Private:true,balanceV1:true,elimination:true,r18ElimLab:true,elimCamera50V1:true,capacity:2,seed:512,cpuDifficulty:'hard',members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],cpuCars:[null,null]});
  m.step(60);m.loaded();m.suspend(0);m.suspend(1);let since=null,round=1,longest=0,steps=new Set();const rows=[];
  for(let i=0;i<60*260&&!m.state().finished;i+=6){m.step(6);const s=m.state(),e=s.elimination;if(e.round!==round){round=e.round;since=null;}if(e.phase!=='race'||s.countdown>0)continue;since??=s.time;longest=Math.max(longest,s.time-since);const c=closing(e.duel||0);steps.add(c.step);rows.push(e.duel||0);
    assert.ok(Math.abs(e.camera.halfW/HALF.w-c.zoom)<.02&&Math.abs(e.camera.halfH/HALF.h-c.zoom)<.02,`sent at ${e.duel}: ${e.camera.halfW}`);}
  assert.ok(longest<=64,'longest round '+longest);assert.ok(steps.has(1),'steps seen '+[...steps]);assert.ok(rows.some(d=>d>1));
});
test('both pages can show it: the same four-part clock, a sound for each step, nothing written',()=>{
  for(const f of ['site/js/10c-mode-elimination.js','site/lab-r22d/js/10c-mode-elimination.js']){const M=mode(f);for(const t of [0,14,15.5,31,46,59,75])assert.deepEqual(JSON.stringify(M.closing(t)),JSON.stringify(closing(t)),f);assert.equal(typeof M.clock,'function');}
  const made=[],el=()=>({style:{},children:[],setAttribute(){},appendChild(c){this.children.push(c);},append(...c){this.children.push(...c);}}),w=vm.createContext({console,document:{createElement:()=>{const e=el();made.push(e);return e;},body:el(),getElementById:()=>null}});w.window=w;vm.runInContext(read('site/js/10c-mode-elimination.js'),w);
  w.TTRModeElimination.clock(0);assert.equal(made.length,0,'nothing until it is needed');w.TTRModeElimination.clock(37);assert.equal(made.length,5);assert.notEqual(made[0].style.display,'none');const fill=made.slice(1).map(e=>e.style.backgroundSize);assert.match(fill[0],/^100%/);assert.match(fill[1],/^100%/);assert.match(fill[2],/^4[67]/);assert.match(fill[3],/^0%/);assert.ok(made.every(e=>!e.textContent&&!e.innerText));w.TTRModeElimination.clock(0);assert.equal(made[0].style.display,'none');
  const {minute}=w.TTRModeElimination;assert.equal(minute({duel:37}),37);assert.equal(minute({duel:0,unattended:6}),51,'only CPU cars left: the last mark is filling');assert.equal(minute({duel:0,unattended:0}),0);assert.equal(minute(null),0);
  for(const f of ['site/js/05-audio.js','site/lab-r22d/js/05-audio.js'])assert.match(read(f),/kind==='elimClose'/,f);assert.match(read('site/js/10c-mode-elimination.js'),/sfx\('elimClose'\)/);assert.match(read('site/lab-r22d/js/06-game-legacy.js'),/sfx\('elimClose'\)/);
});
