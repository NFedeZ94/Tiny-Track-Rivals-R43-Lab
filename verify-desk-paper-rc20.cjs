'use strict';
// Local test only: actual 3D server page, simulated embedded client and real binary delta.
// No real accounts, no production requests. Never expose the QA hooks in the game.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const Engine=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs'),W=require('./race/snapshot-wire'),B=require('./race/snapshot-binary');
const scripts=Engine.loadScripts(),plain=x=>JSON.parse(JSON.stringify(x));
function open(client,elimination=false){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 if(client)vm.runInContext(fs.readFileSync(path.join(__dirname,'site/lab-r22d/js/r22-config.js'),'utf8'),page);
 for(const script of scripts)script.runInContext(page);
 if(client)vm.runInContext(fs.readFileSync(path.join(__dirname,'site/lab-r22d/js/19-environment-events.js'),'utf8'),page);
 const E=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...E,create(...args){const s=E.create(...args);page.qaRace=args[0];page.qaEvents=s;return s}};
 page.__TTRServer.start({track:'desk-drift',capacity:2,members:[{slot:0,car:0},{slot:1,car:1}],elimination});
 page.__TTRServer.loaded();page.__TTRServer.step(360);return page;
}
const fmt=s=>plain(s.defs);
test('Desk 3D: identical authoritative and embedded event definitions in ordinary race and elimination',()=>{
 for(const elimination of [false,true]){
  const server=open(false,elimination),client=open(true,elimination),s=server.qaEvents,c=client.qaEvents;
  assert.equal(s.enhanced,true);assert.equal(c.enhanced,true);assert.equal(s.defs.length,14);
  assert.deepEqual(fmt(s),fmt(c));
  assert.equal(s.defs.filter(d=>d.kind==='paper').length,7);assert.equal(s.defs.filter(d=>d.kind==='ink').length,7);
  const a=server.__TTRServer.state();
  // Every event index, over all stages of its lifetime, is round-tripped using the shipped binary delta.
  let previous=plain(a),checks=0;
  for(let i=0;i<s.defs.length;i++){
   const d=s.defs[i];s.elapsed=100+i*100;const at=s.elapsed;
   for(const age of [d.warning-.15,d.warning+.01,d.warning+d.duration*.5,d.warning+d.duration-.01,d.warning+d.duration+.01]){
    s.elapsed=at+age;s.active={def:d,at,started:age>=d.warning};
    const next=plain(server.__TTRServer.state());next.tick=previous.tick+1;
    const packet= W.apply(previous,B.decode(B.encode(W.build(previous,next))));
    assert.deepEqual(packet.environment.a,next.environment.a);
    assert(client.TTREnvironmentEvents.applyNet(c,packet.environment,[],client.qaRace));
    const za=server.TTREnvironmentEvents.zone(s),zb=client.TTREnvironmentEvents.zone(c);
    assert.deepEqual(plain(za),plain(zb));
    if(za)assert.equal(za.kind,d.kind);
    previous=packet;checks++;
   }
  }
  assert.equal(checks,70);
 }
});
test('Desk paper is physically solid at all seven sites, with front and side impacts and no ghost contact during warning or expiry',()=>{
 const page=open(false),E=page.TTREnvironmentEvents,r=page.qaRace,s=page.qaEvents;
 const fixed=(c,d,age)=>{s.elapsed=100+age;s.active={def:d,at:100,started:age>=d.warning};c.environmentContact=null;const before=s.contacts;E.effect(s,r,c,1/60,{sfx(){}});return s.contacts-before;};
 for(const d of s.defs.filter(d=>d.kind==='paper')){
  s.elapsed=100+d.warning+d.duration*.5;s.active={def:d,at:100,started:true};const z=E.zone(s);
  for(const physicsModern of [false,true])for(const side of [false,true]){
   const a=d.a,heading=side?a+Math.PI/2:a,dist=side?d.r+14:d.r+18;
   const c={id:0,x:z.x-Math.cos(heading)*dist,y:z.y-Math.sin(heading)*dist,a:heading,width:28,length:48,speed:180,physicsModern,jump:0,profile:{id:'scatto',mass:1}};
   const x=c.x,y=c.y,age=d.warning+d.duration*.5;
   assert.equal(fixed(c,d,age),1);
   assert(c.speed<180||Math.hypot(c.hitVX||0,c.hitVY||0)>1);
   assert(Math.hypot(c.x-x,c.y-y)>0.1);
   // Exact same fixture cannot produce contact while the object is still a warning.
   const before={...c,x,y,speed:180,hitVX:0,hitVY:0};
   assert.equal(fixed(before,d,d.warning-.01),0);assert.equal(fixed(before,d,d.warning+d.duration+.01),0);
   assert.equal(before.speed,180);
  }
  // An elevated vehicle is not on the same contact surface.
  const elevated={id:0,x:z.x,y:z.y,a:d.a,width:28,length:48,speed:180,onBridge:true,profile:{mass:1}};
  assert.equal(fixed(elevated,d,d.warning+d.duration*.5),0);
 }
});
test('actual authoritative update tick resolves the paper ball on Desk, in race and elimination',()=>{
 for(const elim of [false,true]){
  const page=open(false,elim),api=page.__TTRServer,r=page.qaRace,s=page.qaEvents,c=r.cars[0],E=page.TTREnvironmentEvents;
  assert(r.countdown<=0);assert(r.regole3d);
  const d=s.defs.find(z=>z.kind==='paper'&&z.p===.088);assert(d);
  s.elapsed=100+d.warning+d.duration*.5;s.active={def:d,at:100,started:true};s.next=300;
  const z=E.zone(s);Object.assign(c,{x:z.x-Math.cos(d.a)*34,y:z.y-Math.sin(d.a)*34,a:d.a,p:d.p,lastP:d.p,routeStableP:d.p,auditP:d.p,speed:170,jump:0,onBridge:false,done:false,eliminated:false,tableFalling:0,environmentContact:null,hitVX:0,hitVY:0,skidVX:0,skidVY:0,respawnGrace:0});
  c.lastValidPosition={x:c.x,y:c.y,a:c.a,p:d.p,laps:c.lapsCompleted,flags:c.flags.slice(),elimDistance:c.elimDistance};
  const before=s.contactsByKind.paper||0;
  api.input(0,{steer:0,gas:true,brake:false});api.step(1);
  assert((s.contactsByKind.paper||0)>before,'paper collision not reached during actual tick');
  assert(c.environmentContacts>0);assert(c.speed<170||Math.hypot(c.hitVX||0,c.hitVY||0)>1);
 }
});
test('2D, trial and other tracks retain previous selection; garage label removed in both entrypoints',()=>{
 for(const client of [false,true]){
  const p=open(client),E=p.TTREnvironmentEvents;
  assert.equal(E.create({trackId:'desk-drift',mode:'online'},[],()=>.1).enhanced,client);
  assert.equal(E.create({trackId:'desk-drift',mode:'trial',regole3d:{}},[],()=>.1).enhanced,false);
  assert.equal(E.create({trackId:'colazione-turbo',mode:'online',regole3d:{}},[],()=>.1).enhanced,client);
  for(const dir of ['site','site/lab-r22d']){
   const html=fs.readFileSync(path.join(__dirname,dir,'index.html'),'utf8');assert(!html.includes('data-i18n="availableCars"'));assert(html.includes('id="ttrGaragePacks"'));assert(html.includes('id="garageChoices"'));
  }
 }
});
