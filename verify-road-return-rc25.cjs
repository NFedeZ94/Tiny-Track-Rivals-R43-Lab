'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path');
const Engine=require('./race/r45-palco-engine.cjs'),{createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary');
function peer(url){
 const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
 ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);
  if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}
  const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else messages.push(m);
 };
 ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
 return {ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};
}

async function room(track,mixed,elim){
 const svc=createService({allowNoOrigin:true,eliminationEnabled:true,maxActive:1,resumeMs:45000}),peers=[];
 try{
  await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
  async function connect(capable){const p=peer(url);peers.push(p);const h=await p.wait('hello');assert(h.features.includes('palco3d_road_return_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',palco3d:1,palco3dElimination:1,...(capable?{palco3dRoadReturn:1}:{})});return p}
  const a=await connect(true),b=await connect(!mixed);
  a.send({type:'create',name:'QAAlpha',car:0,capacity:4,track,...(elim?{mode:'elimination'}:{})});const j=await a.wait('joined');
  b.send({type:'join',name:'QABeta',car:1,code:j.code});const k=await b.wait('joined');
  a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
  const start=await Promise.all([a.wait('start'),b.wait('start')]);assert(start.every(x=>x.track===track&&x.palco3d===1&&(x.roadReturnV1===1)===!mixed));
  a.send({type:'loaded',track});b.send({type:'loaded',track});
  await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
  const first=(await a.wait('snapshot',d=>d.state.tick>0)).state;
  const other=(await b.wait('snapshot',d=>d.state.tick===first.tick)).state;assert.deepEqual(first,other);
  a.send({type:'input',seq:7,steer:.25,gas:true,brake:false});
  await a.wait('snapshot',d=>d.state.inputAcks[j.slot]===7);
  if(!mixed){b.ws.close();await a.wait('player_disconnected');const old=await connect(false);old.send({type:'resume',code:k.code,token:k.resumeToken});await old.wait('resume_rejected');const newp=await connect(true);newp.send({type:'resume',code:k.code,token:k.resumeToken});const resumed=await newp.wait('resumed');assert.equal(resumed.roadReturnV1,1);await newp.wait('snapshot');}
 }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();}
}
for(const [track,elim] of [['colazione-turbo',false],['box-di-biliardo',true],['desk-drift',false]])test(track+' upgraded WebSocket room'+(elim?' elimination':''),()=>room(track,false,elim));
test('RC25 mixed cached 3D clients keep legacy recovery throughout room',()=>room('desk-drift',true,false));

const {browser}=require('./race/r45-pageless.cjs'), vm=require('node:vm');
const scripts=Engine.loadScripts();
function opened(track,enabled=true,elimination=false){
 const page=browser({w:932,h:430});page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 for(const script of scripts)script.runInContext(page);
 const E=page.TTREnvironmentEvents;page.TTREnvironmentEvents={...E,create(...args){page.qaRace=args[0];return E.create(...args)}};
 page.__TTRServer.start({track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],elimination,roadReturnV1:enabled});
 assert.equal(page.qaRace.roadReturnV1,enabled);
 return page;
}

test('Ground return timer: normal 3s, visible approach extends bounded to 6s, no phase mutation',()=>{
 const p=opened('colazione-turbo'),R=p.TTRRegole3D,car={speed:120,p:.4,routeStableP:.4,flags:[true,false,false]};
 for(let i=0;i<120;i++)assert.equal(R.roadReturn(car,1/60,300,150),false);
 for(let i=0;i<100;i++)assert.equal(R.roadReturn(car,1/60,300-(i+1)*1.6,150),false);
 assert.equal(car.rc25RoadReturn,null);assert.equal(car.p,.4);assert.deepEqual(car.flags,[true,false,false]);
 const still={};let expired=false;
 for(let i=0;i<181;i++)expired ||= R.roadReturn(still,1/60,300,150);
 assert(expired,'irrecoverable off-road timeout absent');
 const drifting={};expired=false;
 for(let i=0;i<361;i++)expired ||= R.roadReturn(drifting,1/60,900-i*1.1,150);
 assert(expired,'grace must be bounded');
});
test('Colazione ordinary wider safe window, true table edge and shortcut fall unchanged',()=>{
 const a=opened('colazione-turbo',true),b=opened('colazione-turbo',false),c=a.qaRace.cars[0],d=b.qaRace.cars[0];
 for(const x of [c,d])Object.assign(x,{onBridge:false,jump:0,bridgeFallAudit:null,respawnGrace:0,bridgeMissGrace:0,bridgeLandingActive:false});
 let old=false;
 for(let i=0;i<90;i++){assert.equal(a.TTRRegole3D.fuori(c,{distance:280},1/60,a.qaRace),false);old ||= b.TTRRegole3D.fuori(d,{distance:280},1/60,b.qaRace);}
 assert(old);for(let i=0;i<75;i++)assert.equal(a.TTRRegole3D.fuori(c,{distance:280-(i+1)*2},1/60,a.qaRace),false);
 assert.equal(c.rc25RoadReturn,null);
 assert(a.TTRRegole3D.oltre({...c,x:-61},a.qaRace));
 const K=a.TTRCore,B=K.breakfastBridge,q=K.shortcutPoint(.6),f={...c,x:q.x-Math.sin(B.angle)*58,y:q.y+Math.cos(B.angle)*58,a:B.angle,breakfastRampStage:'deck'};
 assert.equal(a.TTRRegole3D.ponte.breakfastBridgeEvent(f,f),'edge');
});
test('Negotiation protects mixed, ranked, rewarded/ordinary event and certified sessions',()=>{
 const create=require('./race/service/palco.cjs');const engine={VERSION:1,TRACKS:Engine.TRACKS,makeFactory:()=>cfg=>cfg};
 const palco=create({enabled:true,engine}),p={palco3d:1,palco3dRoadReturn:1,palco3dRanked:1,palco3dEvent:1,palco3dElimination:1};
 const room={track:Engine.TRACKS[0],players:new Map([[0,p],[1,p]])};
 assert.equal(palco.start({...room},{},()=>({})).roadReturnV1,true);
 for(const extra of [{ranked:true},{event:{rewarded:false}},{players:new Map([[0,p],[1,{palco3d:1}]])}])assert.equal(palco.start({...room,...extra},{},()=>({})).roadReturnV1,false);
 for(const extra of [{career:{}},{event:{rewarded:true}},{track:'garden'}])assert.equal(palco.start({...room,...extra},{},()=>({})).roadReturnV1,undefined);
});
test('Desk/Billiards actual normal-ground rules allow a bounded same-arm return without respawn',()=>{
 for(const id of ['desk-drift','box-di-biliardo']){
  const a=opened(id,true),b=opened(id,false);
  const K=a.TTRCore,T=id==='desk-drift'?a.TTRDeskTrack:a.TTRBoxTrack,lim=id==='desk-drift'?T.laneHalf+38:205;
  const point=(p,v)=>{const q=T.point(p),angle=T.tangent(p);return {x:q.x-Math.sin(angle)*v,y:q.y+Math.cos(angle)*v,a:angle};};
  const candidates=[];
  for(let i=8;i<95;i++)for(const sign of [-1,1]){
    const p=i/100,q=point(p,sign*(lim+22)),n=K.nearestTrack(q,T.points),local=K.nearestTrackWindow(q,T.points,p,.009);
    if(q.x>280&&q.x<2200&&q.y>300&&q.y<1200&&n.distance>lim&&local.distance>lim&&K.phaseGap(p,n.p)<.025&&!(T.pockets||[]).some(z=>Math.hypot(q.x-z.x,q.y-z.y)<105))candidates.push({p,sign,q});
  }
  assert(candidates.length,id+' no safe fixture');
  const z=candidates[0],run=(page,isNew)=>{
    const race=page.qaRace,c=race.cars[0],env=id==='desk-drift'?page.TTRDeskRules:page.TTRBoxRules;
    Object.assign(c,z.q,{p:z.p,lastP:z.p,routeStableP:z.p,done:false,onBridge:false,jump:0,respawnGrace:0,boxTransit:0,bridgeFallAudit:null,bridgeMissGrace:0,speed:80,offtrackSeconds:0,boxOutside:0,boxRouteCredit:0,tableFalling:0});
    const recoveries=[],recover=(_c,reason)=>recoveries.push(reason),snd={sfx(){}};
    let old={x:c.x,y:c.y};
    // Two seconds in the same lane's outside area. The legacy timeout triggers.
    for(let i=0;i<120&&!recoveries.length;i++){race.time+=1/60;env.environment(c,old,1/60,race,recover,snd);old={x:c.x,y:c.y};}
    if(isNew){
      assert.equal(recoveries.length,0,id+' too-early respawn');
      for(let i=1;i<=90;i++){
        old={x:c.x,y:c.y};Object.assign(c,point(z.p,z.sign*(lim+22)*(1-i/90)));
        race.time+=1/60;assert(env.environment(c,old,1/60,race,recover,snd));
      }
      assert.equal(recoveries.length,0);assert(!c.offtrack);assert(K.phaseGap(c.routeStableP,z.p)<.03);assert.equal(c.rc25RoadReturn,null);
    }else assert(recoveries.length>0,id+' legacy timeout not reproduced');
    console.log(id,'normal arm',z.p,'legacy vs upgrade',recoveries.length);
  };
  run(a,true);run(b,false);
 }
});
test('Desk/Billiards remote arm remains a cut under the new return timer',()=>{
 for(const id of ['desk-drift','box-di-biliardo']){
   const p=opened(id,true),r=p.qaRace,c=r.cars[0],T=id==='desk-drift'?p.TTRDeskTrack:p.TTRBoxTrack,env=id==='desk-drift'?p.TTRDeskRules:p.TTRBoxRules;
   const q=T.point(.6),a=T.tangent(.6);
   Object.assign(c,q,{a,p:.1,lastP:.1,routeStableP:.1,done:false,onBridge:false,jump:0,respawnGrace:0,boxTransit:0,bridgeFallAudit:null,bridgeMissGrace:0,speed:80,offtrackSeconds:0,boxOutside:0,boxRouteCredit:0,tableFalling:0});
   const why=[];for(let i=0;i<122&&!why.length;i++){r.time+=1/60;env.environment(c,{x:c.x+.5,y:c.y},1/60,r,(_c,reason)=>why.push(reason),{sfx(){}});}
   assert(why.includes(id==='desk-drift'?'desk-route-cut':'box-route-cut'),id+' remote arm escaped');
   assert(p.TTRCore.phaseGap(c.routeStableP,.1)<.03,'invalid route advanced');
 }
});
