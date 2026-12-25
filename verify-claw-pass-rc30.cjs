'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm');
const K=require('./race/engine/js/01-core.js');
function factory(file){
 const E=require('./race/'+file);
 const wrap=new vm.Script(`if(window.TTRRacePowerups&&!globalThis.__clawWrapped){globalThis.__clawWrapped=true;let orig=window.TTRRacePowerups;window.TTRRacePowerups={...orig,create(d){globalThis.__clawFixture=d;return orig.create(d)}}}`);
 const all=E.loadScripts().flatMap(s=>[s,wrap]);all.push(new vm.Script(`{
 const orig=window.__TTRServer;let scenario=null,gap=.027,phase=.035,speed=160;window.__TTRServer={...orig,start(config){scenario=config.scenario;gap=config.gap??.027;phase=config.phase??.035;speed=config.speed??160;return orig.start(config)},item(slot,kind){
 const d=globalThis.__clawFixture,r=d.getRace(),a=r.cars[slot],b=r.cars[1-slot];
 if(kind==='claw'){
 d.props.length=0;
 for(const [c,p] of [[a,phase],[b,phase+gap]]){
 const q=window.TTRCore.trackPoint(p),a=window.TTRCore.tangent(p);
 Object.assign(c,{...q,a,p,lastP:p,routeStableP:p,auditP:p,lastCheckpoint:p,item:null,claw:0,clawTarget:null,done:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false,respawnGrace:0,speed,steer:0,hitVX:0,hitVY:0,hitYaw:0,skidVX:0,skidVY:0,oilSpin:0,offtrack:false,offtrackEntry:null,routePinch:null,routeResolvedNear:null,routeTrace:[],auditTravel:0,slip:0});
 c.lastValidPosition={x:c.x,y:c.y,a:c.a,p,laps:c.lapsCompleted,flags:c.flags.slice()};
 }a.item='claw';
 }const result=orig.item(slot,kind);if(kind==='claw'&&result.reason==='used'){if(scenario==='obstacle')d.props.push({x:(a.x+b.x)/2,y:(a.y+b.y)/2,r:20,solid:true});if(scenario==='flight')b.jump=.4;if(scenario==='transit')b.boxTransit=1;if(scenario==='traffic'){for(const [i,side] of [[2,1],[3,-1]]){const c=r.cars[i],ux=Math.cos(b.a),uy=Math.sin(b.a),w=((a.width||32)+(b.width||32))*.5+9,len=((a.length||45)+(b.length||45))*.5+8;Object.assign(c,{...b,id:i,x:b.x-ux*len-uy*w*side,y:b.y-uy*len+ux*w*side,done:false,claw:0,clawTarget:null,item:null});}}}return result;
 }};
 }`));return E.makeFactory(all);
}
for(const file of ['engine.cjs','r45-palco-engine.cjs'])for(const [phase,gap,speed] of [[.035,.027,160],[.035,.043,230],[.24,.025,160],[.27,.025,120],[.68,.025,100]])test(file+' true longitudinal pass on clear straight, phase '+phase+' gap '+gap+' speed '+speed,()=>{
 const sim=factory(file)({track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,clawSurfaceV1:true,drivingV2:true,roadReturnV1:true,gap,phase,speed});
 sim.loaded();sim.step(410);assert.equal(sim.item(0,'claw').reason,'used');
 let s=sim.state(),a=s.cars[0],b=s.cars[1],maxAhead=-Infinity;const recoveries=[a.sr,b.sr],contactCount=s.collisionCount;
 assert.equal(a.cl,2.4);
 for(let i=0;i<145;i++){
  const heading=K.tangent(a.p),target=K.tangent(b.p);
  sim.input(0,{steer:Math.max(-1,Math.min(1,K.angleDiff(heading,a.a)*3)),gas:true,brake:false});
  sim.input(1,{steer:Math.max(-1,Math.min(1,K.angleDiff(target,b.a)*3)),gas:true,brake:false});
  sim.step(1);s=sim.state();a=s.cars[0];b=s.cars[1];maxAhead=Math.max(maxAhead,(a.x-b.x)*Math.cos(target)+(a.y-b.y)*Math.sin(target));
  if(i%15===0)console.log(file,i,a.x,a.y,b.x,b.y,a.cl,maxAhead,a.pe,b.pe);
  if(!a.cl)break;
 }
 console.log(file,'ahead',maxAhead,'phase',a.p,b.p,'cl',a.cl,'recoveries',a.sr,b.sr);
 assert(maxAhead>40,'no physical overtake');assert(a.p>b.p,'actual track position not ahead');assert.deepEqual([a.sr,b.sr],recoveries,'new recovery during pass');assert.equal(s.collisionCount,contactCount,'unexpected collision during clear pass');
});

for(const file of ['engine.cjs','r45-palco-engine.cjs'])for(const scenario of ['obstacle','flight','transit','traffic'])test(file+' safely releases when '+scenario+' starts after attachment',()=>{const sim=factory(file)({track:'colazione-turbo',capacity:scenario==='traffic'?4:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:scenario==='traffic'?[0,1,2,3]:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,clawSurfaceV1:true,scenario});sim.loaded();sim.step(410);assert.equal(sim.item(0,'claw').reason,'used');const before=sim.state().cars[0];sim.input(0,{steer:0,gas:true,brake:false});sim.input(1,{steer:0,gas:true,brake:false});sim.step(1);const after=sim.state().cars[0];assert(after.cl<=0);assert(Math.hypot(after.x-before.x,after.y-before.y)<10);});

const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
 const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);};
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}
async function room(mixed,three){
 const svc=createService({allowNoOrigin:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('power_balance_v1')&&h.features.includes('claw_pass_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...(three?{palco3d:1}:{}),powerBalance:1,clawRange:2,...(capable?{clawPass:2}:{clawPass:1})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track:three?'colazione-turbo':'market-rush'});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track===(three?'colazione-turbo':'market-rush')&&(x.palco3d===1)===three&&x.powerBalanceV1===1&&x.clawRangeV2===1&&x.clawPassV1===1&&(x.clawPassV2===1)===!mixed));
  a.send({type:'loaded',track:three?'colazione-turbo':'market-rush'});b.send({type:'loaded',track:three?'colazione-turbo':'market-rush'});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);assert.equal((await a.wait('snapshot',d=>d.state.tick>0)).state.cars.length,4);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');assert.equal(resumed.powerBalanceV1,1);assert.equal(resumed.clawPassV1,1);assert.equal(resumed.clawPassV2,1);}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}

for(const three of [false,true])for(const mixed of [false,true])test('actual binary WS negotiation '+(three?'3D':'2D')+' '+(mixed?'mixed':'upgraded'),()=>room(mixed,three));

// Real race entry: no coordinates, progress, speed, scenery or rival state
// are injected. Only award the power-up when the normal target cone accepts it.
test('3D Overdrive actual race from starting grid: physical passing before release',()=>{
 const E=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs');
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 new vm.Script('Math.random=(()=>{let s=81031;return ()=>((s=(Math.imul(s,1664525)+1013904223)|0)>>>0)/4294967296})()').runInContext(page);
 for(const script of E.loadScripts())script.runInContext(page);
 const orig=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...orig,create(...args){page.qaRace=args[0];return orig.create(...args)}};
 const api=page.__TTRServer;api.start({track:'colazione-turbo',capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true});api.loaded();api.step(360);
 const race=page.qaRace,K=page.TTRCore,G=page.TTRRegole3D.di(race,'giro')(),a=race.cars[0],b=race.cars[1];
 let launched=false,lead=-Infinity,initial,passed=false;
 for(let i=0;i<1800;i++){
  for(const [j,c] of [[0,a],[1,b]]){
   const f=c.routeStableP??c.p,look=Math.max(32,Math.min(95,30+Math.abs(c.speed)*.23))/G.lungo,target=G.punto(f+look),turn=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a);
   const ai=page.TTRPilota3D.guida(c,race,{steer:Math.max(-1,Math.min(1,turn*3.1)),gas:true});
   api.input(j,{steer:ai?.steer??Math.max(-1,Math.min(1,turn*3.1)),gas:true,brake:j===0&&i<20});
  }
  if(!launched&&race.countdown<=0){
   const d=Math.hypot(a.x-b.x,a.y-b.y),front=Math.abs(K.angleDiff(Math.atan2(b.y-a.y,b.x-a.x),a.a)),gap=(K.mod(b.p-a.p+.5,1)-.5)*G.lungo;
   if(d>85&&d<270&&gap>75&&front<.22&&(a.p<.20||a.p>.98)&&a.speed>90&&!a.jump&&!b.jump){
    a.item='claw';const result=api.item(0,'claw');
    if(a.claw>0){launched=true;initial={d,gap,a:a.p,b:b.p,tick:i,recoveries:api.diagnostics().recoveries.length};}
   }
  }
  api.step(1);
  if(launched){
   const p=(K.mod(a.p-b.p+.5,1)-.5)*G.lungo;lead=Math.max(lead,p);
   if(!a.claw){passed=p>40&&a.clawPassReasonV2==='passed';console.log('natural start',initial,'lead',lead,'final',p,'recovery diff',api.diagnostics().recoveries.length-initial.recoveries);break;}
  }
 }
 assert(launched,'real race did not offer normal target');assert(passed,'did not pass on natural race');assert.equal(api.diagnostics().recoveries.length,initial.recoveries);
});
