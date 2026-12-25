'use strict';
const A=require('node:assert/strict'),test=require('node:test'),vm=require('node:vm');
const E=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs'),R=require('./race/r45-career-replay.cjs'),T=require('./race/r45-trial-replay.cjs'),V=require('./race/r45-trial-verifier.cjs');
const track='garage-grid',scene=R.CAREER_FIXED_SCENE,scripts=E.loadScripts();
function instance(seed=42,elimination=false){
 const p=browser({w:932,h:430});p.TTR_PAGELESS=true;p.__clock=p.__tick=0;p.performance={now:()=>p.__clock,mark(){},measure(){}};
 new vm.Script(`Math.random=(()=>{let s=${seed};return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)})()`).runInContext(p);for(const s of scripts)s.runInContext(p);
 const orig=p.TTREnvironmentEvents;p.TTREnvironmentEvents={...orig,create(...args){p.qaRace=args[0];return orig.create(...args)}};
 const api=p.__TTRServer;api.start({track,capacity:8,members:[{slot:0,car:0}],elimination,cpuDifficulty:'hard',powerBalanceV1:true,turboSpintaV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,multiPickupV1:true,shieldV1:true,clawChargesV1:true});api.loaded();return {p,api,r:p.qaRace};
}
function input(p,r){
 const c=r.player,D=p.TTRGarageTrack,K=p.TTRCore,f=c.routeStableP??c.p,look=(45+Math.abs(c.speed)*.21)/D.length;
 let target=D.point(f+look);
 // Use real bridge/route, no injected coordinates or winner synchronisation.
 if(r.regole3d.aperto&&((f>D.entry-.023&&f<D.entry+.012)||c.onBridge)){
  const q=D.shortcutNearest(c),u=c.onBridge?q.t+.09:.035;
  target=D.shortcutPoint(u);if(u>1){let e=D.shortcutPoint(1),a=D.shortcutTangent();target={x:e.x+65*Math.cos(a),y:e.y+65*Math.sin(a)}}
 }
 const delta=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);return Math.round(Math.max(-8,Math.min(8,delta*25)));
}
test('Garage route and immovable 397 curbs, closed gate blocks bridge entry, deterministic opening and follower',()=>{
 const {p,api,r}=instance();const GP=p.TTRGaragePilot,D=p.TTRGarageTrack,c=r.player;A.equal(GP.curbs.length,397);A.equal(r.regole3d.aperto,false);A.equal(r.garagePilot.state,'closed');
 A.equal(D.points.length,640);A.equal(D.world.w,3900);A.equal(D.world.h,2660);A.equal(r.deskProps.filter(o=>o.movable).length,D.props.filter(o=>o.movable).length+D.movable.length);
 const old=JSON.stringify(GP.curbs);
 for(const o of GP.curbs){Object.assign(c,{x:o.x,y:o.y,a:o.a,speed:210,done:false,eliminated:false,onBridge:false,jump:0,tableFalling:0,deskExitRamp:false});GP.collide(c,r)}
 A.equal(JSON.stringify(GP.curbs),old);A(r.garagePilot.curbContacts>=397);
 const before=D.shortcutPoint(.015),after=D.shortcutPoint(.025),cross=()=>{Object.assign(c,{...after,a:D.shortcutTangent(),speed:100,p:D.entry,routeStableP:D.entry,onBridge:false,jump:0,deskExitRamp:false,respawnGrace:0,garageRejoinBlocked:false});p.TTRGarageRules.environment(c,before,1/60,r,()=>{},null);return !!c.onBridge;};
 A.equal(cross(),false,'closed bridge accepted');
 // Test state machine independently of input, including a separate replica.
 r.cars.forEach(c=>{c.lapsCompleted=0;c.p=.8;c.routeStableP=.8});r.time=10;GP.step(r);A.equal(r.garagePilot.state,'closed');
 r.cars[1].lapsCompleted=1;r.cars[1].p=r.cars[1].routeStableP=.6;GP.step(r);A.equal(r.garagePilot.state,'opening');A.equal(api.state().r3.m,10);
 r.time=11.49;GP.step(r);A.equal(r.regole3d.aperto,false);r.time=11.5;GP.step(r);A.equal(r.regole3d.aperto,true);A.equal(cross(),true,'open bridge refused');
 const replica=instance();replica.r.time=11.5;replica.p.TTRRegole3D.segui(replica.r,10,null);A.equal(replica.r.regole3d.aperto,true);A.equal(replica.r.garagePilot.openedAt,11.5);
});
test('8-car authoritative Garage actual race, seeded driver, real dynamic events and gate',()=>{
 const {p,api,r}=instance();let firstOpen=null,events=new Set();
 for(let i=0;i<15000&&!r.finished;i+=3){api.input(0,{steer:input(p,r)/8,gas:true,brake:false});api.step(3);if(r.garagePilot.openingAt!=null&&firstOpen===null)firstOpen={time:r.garagePilot.openingAt,laps:Math.max(...r.cars.map(c=>c.lapsCompleted))};if(r.environmentEvents.active?.def?.kind)events.add(r.environmentEvents.active.def.kind)}
 const s=api.state(),result=api.results(),d=api.diagnostics();console.log(JSON.stringify({finished:r.finished,time:r.time,firstOpen,gate:r.garagePilot,results:result,events:[...events],recoveries:d.recoveries.length}));
 A(r.finished);A(firstOpen&&firstOpen.laps>=1);A(r.regole3d.aperto);A.equal(r.garagePilot.openedAt-r.garagePilot.openingAt,1.5);A(result.some(x=>x.done&&x.laps===3));A.deepEqual([...events].sort(),['grease-spill','spring','tyre']);A(s.cars.every(c=>Number.isFinite(c.x)&&Number.isFinite(c.y)));
});
test('Garage official trial replay with new track-specific version; historical version rejected',()=>{
 A.equal(T.open(track,'scatto',undefined,V.PALCO),null);A.equal(V.allowedVersion(track,V.PALCO),false);A.equal(V.allowedVersion(track,V.PALCO_FIXED),true);
 const g=T.open(track,'scatto',undefined,V.PALCO_FIXED),r=g.race(),trace=[];
 A(r.fixedCurbsV1);A.equal(r.regole3d.aperto,false);
 for(let i=0;i<24000&&!r.finished;i++){const steer=input(g.page,r),last=trace.at(-1);g.run([[1,steer,0,0]]);if(last&&last[1]===steer&&last[0]<600)last[0]++;else trace.push([1,steer,0,0]);}
 A(r.finished);const result=g.result();A.equal(result.laps.length,3);const proof=T.verify({track,car:'scatto',version:V.PALCO_FIXED,trace});A(proof.valid,JSON.stringify(proof));A.equal(proof.ms,Math.round(result.total*1000));console.log('trial ms',proof.ms,'trace',trace.length);
});
test('Garage Career elimination accepts new fixed scene, completes and replays unchanged; old scene remains distinct',()=>{
 A.equal(R.validCareerScene('palco-r4',track),false);A.equal(R.validCareerScene(scene,track),true);
 const config={...R.event(4),car:'turbovan',view:{w:932,h:430},grid:0,scene},seed=123,g=R.open({config,seed});A(g);const r=g.race();A(r.garagePilot);A(r.fixedCurbsV1);
 for(let i=0;i<30000&&!r.finished;i++){const s=input(g.page,r);g.run([[1,s,0,0]])}
 A(r.finished);let rec=g.record();A.equal(rec.scene,scene);const proof=R.verify({config,seed,trace:g.runs()});A(proof.valid,JSON.stringify(proof));A.deepEqual(proof.record,rec);console.log('career',JSON.stringify({place:rec.place,rounds:rec.roundRows.length,points:rec.scores,respawns:rec.respawns,pickups:rec.pickups}));
});
test('Only RC31-capable peers negotiate Garage R2; older or ranked/rewarded clients retain legacy',()=>{
 const create=require('./race/service/palco.cjs'),p=create({enabled:true,engine:{VERSION:1,TRACKS:E.TRACKS,makeFactory:()=>()=> '3D'}}),newPeer={palco3d:1,palco3dGarage:1},oldPeer={palco3d:1},room={track,players:new Map([[0,newPeer],[1,newPeer]])};
 A(p.feature().includes('palco3d_garage_r2'));A.equal(p.start(room,{},()=> '2D'),'3D');A.equal(p.told(room).palco3dGarage,1);
 room.players.set(1,oldPeer);A.equal(p.start(room,{},()=> '2D'),'2D');A.equal(p.told(room).palco3dGarage,undefined);
 room.players.set(1,newPeer);room.ranked=true;A.equal(p.start(room,{},()=> '2D'),'2D');
 room.ranked=false;room.event={rewarded:true};A.equal(p.start(room,{},()=> '2D'),'2D');
});

const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
 const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>500)messages.shift();}};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}

test('Real binary-v2 WebSocket Garage match: both peers negotiate and receive same gate; mixed clients receive legacy 2D',async()=>{
 for(const mixed of [false,true]){
  const svc=createService({allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
  try{
   await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
   async function connect(garage){const p=peer(url);peers.push(p);const h=await p.wait('hello');A(h.features.includes('palco3d_garage_r2'));p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,palco3dGarage:garage?1:0,palco3dFixedCurbs:1,powerBalance:1,turboSpinta:1,clawRange:2,clawPass:2,clawCharges:1,shield:1,multiPickup:1});return p}
   const a=await connect(true),b=await connect(!mixed);
   a.send({type:'create',name:'GarageQA-A',car:0,capacity:4,track});const j=await a.wait('joined');b.send({type:'join',name:'GarageQA-B',car:1,code:j.code});await b.wait('joined');
   await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
   const starts=await Promise.all([a.wait('start'),b.wait('start')]);A(starts.every(x=>x.track===track&&(mixed?!x.palco3dGarage:x.palco3dGarage===1&&x.palco3d===1)));
   for(const p of peers)p.send({type:'loaded',track});
   const snaps=await Promise.all(peers.map(p=>p.wait('snapshot',x=>x.state.cars.length===4)));
   A(snaps.every(x=>mixed?!x.state.r3:x.state.r3?.a===0&&x.state.r3?.v===1));
   console.log('actual binary Garage',mixed?'legacy mixed':'R2 compatible');
  }finally{for(const p of peers)try{p.ws.close()}catch{}await svc.close();}
 }
});
