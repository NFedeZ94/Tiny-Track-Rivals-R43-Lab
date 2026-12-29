'use strict';
const test=require('node:test'),A=require('node:assert/strict'),vm=require('node:vm');
for(const [file,track] of [['engine.cjs','market-rush'],['r45-palco-engine.cjs','colazione-turbo'],['r45-bagno-r11-online-lab.cjs','colazione-turbo']])test('RC26 actual engine range and release '+file,()=>{
 const E=require('./race/'+file),scripts=E.loadScripts();
 const wrap=new vm.Script(`if(window.TTRRacePowerups&&!globalThis.__clawWrapped){globalThis.__clawWrapped=true;let orig=window.TTRRacePowerups;window.TTRRacePowerups={...orig,create(d){globalThis.__clawFixture=d;return orig.create(d)}}}`);
 const all=scripts.flatMap(s=>[s,wrap]);all.push(new vm.Script(`{
 const orig=window.__TTRServer;window.__TTRServer={...orig,item(slot,kind){
 const d=globalThis.__clawFixture,r=d.getRace(),a=r.cars[slot],b=r.cars[1-slot];
 const [action,distance,condition]=kind.split(':');d.props.length=0;
 const market=r.trackId==='market-rush';const x=market&&action==='release'?1250:600,y=market&&action==='release'?1976:1240,dist=Number(distance||0);
 for(const [c,xx,yy] of [[a,x,y],[b,x+dist,y]])Object.assign(c,{x:xx,y:yy,a:0,p:.05,routeStableP:.05,done:false,eliminated:false,onBridge:false,jump:0,tableFalling:0,boxTransit:0,bridgeFalling:0,bridgeTakeoff:false,respawnGrace:0,hitVX:0,hitVY:0,skidVX:0,skidVY:0,speed:150});
 if(action==='release'){if(market){for(const c of [a,b]){const n=window.TTRCore.nearestTrack(c,window.TTRMarketTrack.points);Object.assign(c,{p:n.p,lastP:n.p,routeStableP:n.p,auditP:n.p,lastCheckpoint:n.p,routePinch:null,marketRoadSafe:null,marketState:null,offtrack:false,offtrackSeconds:0,offtrackEntry:null,lastValidPosition:{x:c.x,y:c.y,a:c.a,p:n.p,laps:c.lapsCompleted,flags:c.flags.slice(),speed:c.speed}});}}a.claw=1.28;a.clawTarget=b;orig.step(1);return {active:a.claw>0,delta:a.x-x,reason:r.recoveryHistory?.at(-1)?.reason};}
 a.item='claw';a.claw=0;a.clawTarget=null;
 if(condition==='angle')b.y+=dist*.4;
 if(condition==='behind')b.x=x-dist;
 if(condition==='blocked')d.props.push({x:x+dist/2,y,r:15,solid:true});
 if(condition==='air')b.jump=.2;
 if(condition==='fall')b.tableFalling=.2;
 if(condition==='transit')b.boxTransit=.2;
 if(condition==='done')b.done=true;
 return orig.item(slot,'claw');
 }};}`));
 const make=E.makeFactory(all);
 for(const [power,extended,event,limit] of [[false,false,false,162],[true,false,false,184],[true,true,false,260],[true,true,true,162]]){
 if(file==='r45-bagno-r11-online-lab.cjs'&&event)continue;
 const sim=make({track,...(file==='r45-bagno-r11-online-lab.cjs'?{r18Private:true,balanceV1:true}:{}),capacity:2,members:[{slot:0,car:0},{slot:1,car:0}],gridSlots:[0,1],powerBalanceV1:power,clawRangeV2:extended,clawSurfaceV1:true,...(event?{event:{forcedCar:0,pure:false}}:{})});sim.loaded();sim.step(420);
 for(const [distance,want] of [[limit,true],[limit+.01,false],[limit-1,true]]){
  const ack=sim.item(0,'claw:'+distance);A.equal(ack.reason,want?'used':'no_target',file+' '+limit+' '+distance);A.equal(sim.state().cars[0].cl,want?1.28:0);
 }
 if(extended&&!event){
  for(const cond of ['angle','behind','blocked','air','fall','transit','done'])A.equal(sim.item(0,'claw:250:'+cond).reason,'no_target',cond);
  const a=sim.item(0,'release:261');A.equal(a.active,true,file+' release 261 '+JSON.stringify(a));A(a.delta>0);
  A.equal(sim.item(0,'release:263').active,false,file+' release 263');
 }
 }
});
test('RC26 scope: only fully upgraded ordinary rooms; RC25 and RC24 fallback independent of 3D',()=>{
 const create=require('./race/service/palco.cjs');for(const enabled of [false,true]){
 const engine={VERSION:1,TRACKS:['colazione-turbo'],makeFactory:()=>c=>c};const p=create({enabled,engine});
 A(p.feature().includes('claw_range_v2'));
 for(const [p2,c2,balance,range] of [[1,2,true,true],[1,0,true,false],[0,0,false,false]])for(const extra of [{},{ranked:true},{event:{}},{career:true}]){
 const r={...extra,track:'colazione-turbo',players:new Map([[0,{palco3d:1,powerBalance:1,clawRange:2}],[1,{palco3d:1,powerBalance:p2,clawRange:c2}]])};const cfg=p.start(r,{},x=>x),valid=Object.keys(extra).length===0;
 A.equal(cfg.powerBalanceV1,balance&&valid);A.equal(cfg.clawRangeV2,range&&valid);A.equal(p.told(r).clawRangeV2,range&&valid?1:undefined);
 }
 }
});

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
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');A(h.features.includes('power_balance_v1')&&h.features.includes('claw_range_v2'));p.send({type:'snapshot_mode',mode:'binary-v2',...(three?{palco3d:1}:{}),powerBalance:1,...(capable?{clawRange:2}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track:three?'colazione-turbo':'market-rush'});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  await a.wait('room_state',x=>x.members.length===2);a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);A(start.every(x=>x.track===(three?'colazione-turbo':'market-rush')&&(x.palco3d===1)===three&&x.powerBalanceV1===1&&(x.clawRangeV2===1)===!mixed));
  a.send({type:'loaded',track:three?'colazione-turbo':'market-rush'});b.send({type:'loaded',track:three?'colazione-turbo':'market-rush'});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);A.equal((await a.wait('snapshot',d=>d.state.tick>0)).state.cars.length,4);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');A.equal(resumed.powerBalanceV1,1);A.equal(resumed.clawRangeV2,1);}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}

for(const three of [false,true])for(const mixed of [false,true])test('actual binary WS negotiation '+(three?'3D':'2D')+' '+(mixed?'mixed':'upgraded'),()=>room(mixed,three));
test('both browser clients use exact same acquisition policy for CPU and human',()=>{
 const fs=require('node:fs');
 for(const prefix of ['site/js/','site/lab-r22d/js/']){
  const page=vm.createContext({window:{},Math:Object.create(Math)});page.Math.random=()=>0;
  for(const name of ['07b-race-powerups-logic.js','09a-race-cpu-logic.js'])vm.runInContext(fs.readFileSync(prefix+name,'utf8'),page);
  const a={id:0,x:0,y:0,a:0,item:'claw',profile:{}},b={id:1,x:250,y:0,a:Math.PI,item:'claw',profile:{}};
  const r={mode:'race',player:a,cars:[a,b],powerBalanceV1:true,clawRangeV2:true,time:5,aiFactor:1};
  const distances=[];let cpuUsed=0;
  const deps={getRace:()=>r,getOnlineSession:()=>null,distance:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),props:[],clawTarget:(c,cars,props,range)=>{distances.push(range);return range>=250?(c===a?b:a):null;},SND:{sfx(){}},useItem:()=>cpuUsed++};
  page.window.TTRRacePowerups.create(deps).useItem(a);
  page.window.TTRRaceCPU.create(deps).useTacticalPowerup(b);
  A.equal(a.clawTarget,b);A.equal(cpuUsed,1);A.deepEqual(distances,[260,260]);
  r.clawRangeV2=false;r.time+=2;a.item='claw';a.clawTarget=null;b.aiItemCheckAt=0;distances.length=0;
  page.window.TTRRacePowerups.create(deps).useItem(a);
  page.window.TTRRaceCPU.create(deps).useTacticalPowerup(b);
  A.equal(a.clawTarget,null);A.equal(cpuUsed,1);A.deepEqual(distances,[184,184]);
 }
});
