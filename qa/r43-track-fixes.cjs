'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const E=require('../race/r45-bagno-r11-online-lab.cjs'),{browser}=require('../race/r45-pageless.cjs'),{world,localRace}=require('../test-fixtures/bagno-r29.cjs');
const W=world(),K=W.TTRCore,Q=W.TTRBagno3D,D=W.TTRBathG41.track, R=W.TTRRegole3D;
const at=(p,side=0)=>{const a=D.tangent(p),q=D.point(p);return {id:0,x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,p,routeStableP:p,speed:210,jump:0,jumpCd:0,hitVX:0,hitVY:0,skidVX:0,skidVY:0,lapsCompleted:0,flags:[false,false,false],length:45,width:35,profile:K.profiles[0]};};
const race=(c,fix=true)=>{const r={trackId:'bagno-sprint',mode:'race',time:8,cars:[c],player:c,r43TrackFixesV1:fix};r.regole3d=R.crea(r,D.props.map(o=>({...o})));return r;};
const run=(c,r,trajectory)=>{let hit=null,seen=0;for(let i=0;i<trajectory.length;i++){const old={x:c.x,y:c.y};r.time+=1/60;Object.assign(c,trajectory[i]);const ok=Q.ambiente(c,old,1/60,r,(_,why)=>{hit=why;},null);if(c.offtrack){A.ok(c.routePinch);seen++;}if(!ok)break;}return {hit,seen};};
test('dry shoulder at hairdryer remains driveable with no recovery; original penalty remains for archived scenes',()=>{
 for(const fix of [false,true]){
  const c=at(.885,168),r=race(c,fix);let tr=[];
  // Longitudinal motion around the same arm, then steer gently back onto the road.
  for(let i=0;i<100;i++){const q=at(.885+i*.00018,168);tr.push({x:q.x,y:q.y,a:q.a});}
  for(let i=0;i<75;i++){const q=at(.903+i*.00018,168*(1-(i+1)/75));tr.push({x:q.x,y:q.y,a:q.a});}
  const out=run(c,r,tr);console.log('bath shoulder',fix,out,c.routeStableP);
  if(fix){A.equal(out.hit,null);A.ok(out.seen>50);A.equal(c.offtrack,false);A.equal(c.tableFalling||0,0);A.equal(c.routePinch,null);A.ok(K.phaseGap(c.routeStableP,.9163)<.009);A.ok(c.flags.every(v=>!v));}
  else A.equal(out.hit,'bath-route-cut');
 }
});
test('true water still sinks, dry locked shortcut cannot be traversed around the duck, actual outside edge remains a fall',()=>{
 const [x,y]=Q.lago(Q.POCA),c={...at(.56),x,y};const r=race(c);A.equal(Q.ambiente(c,{x,y},1/60,r,()=>A.fail('unexpected raw recovery'),null),false);A.ok(c.tableFalling>1);A.equal(r.regole3d.conti.acqua,1);
 const [WX,WY,FULL]=W.TTRCordoli3D['bagno-sprint'].acqua;
 const cut={...at(D.entry),x:WX+430,y:WY-60,a:-Math.PI/2,speed:240};
 const q=race(cut);let reason;for(let i=0;i<240;i++){const old={x:cut.x,y:cut.y},e=Math.atan2(cut.y-WY,cut.x-WX)-Math.PI/2-cut.a;cut.a+=Math.atan2(Math.sin(e),Math.cos(e))*6/60;cut.x+=Math.cos(cut.a)*cut.speed/60;cut.y+=Math.sin(cut.a)*cut.speed/60;q.time+=1/60;if(!Q.ambiente(cut,old,1/60,q,(_,why)=>{reason=why;},null))break;}A.equal(reason,'bath-route-cut');A.ok(cut.x>WX);
 const out={...at(.89),x:-380,y:860,offtrackSeconds:1};const edge=race(out);A.ok(Q.circuito.oltre(out));A.ok(Q.ambiente(out,{x:-379,y:860},1/60,edge,()=>A.fail('must use actual edge fall'),null));A.ok(Q.circuito.oltre(out));
});
function ctx(){const p=browser({w:926,h:428});p.TTR_PAGELESS=true;p.document.baseURI='http://localhost/index.html';for(const s of E.loadScripts())s.runInContext(p,{timeout:20000});return p;}
test('native Giardino fixes are versioned, fruits visible and movable at their new contact radius; rigid boulders are distinct',()=>{
 const p=ctx();p.TTRGardenSelectV21(true);const G=p.Garden,T=p.TTRGardenTrack,U=p.TTRGardenPilot,R=p.TTRGardenRules;
 for(const fix of [false,true]){const props=[...T.props,...T.movable].map(o=>({...o})),r={trackId:'giardino-mini-gp',r23GardenV1:true,r42GardenRocksV1:true,r43TrackFixesV1:fix};U.create(r,props);const fruits=props.filter(o=>['berry','acorn'].includes(o.gardenObject)),rocks=props.filter(o=>o.r23FixedRock);A.equal(fruits.length,20);A.equal(rocks.length,5);A.ok(rocks.every(o=>o.r===23&&o.solid&&!o.movable));
  for(const o of fruits){A.ok(!o.solid&&o.movable);if(!fix){A.ok(o.r<=7.2);A.equal(o.r43SoftFruit,undefined);continue;}
   A.equal(o.r,o.gardenObject==='berry'?8.55:9.9);A.ok(o.r43SoftFruit);const a=G.tangent(G.main.nearest(o).p),c={x:o.x-Math.cos(a)*22,y:o.y-Math.sin(a)*22,a,speed:250,width:32,length:45,profile:{mass:1,stabilityFactor:1},physicsModern:true};const before={...c};A.ok(R.hitObject(c,o,()=>A.fail('fruit incorrectly rigid')));A.equal(c.x,before.x);A.equal(c.y,before.y);A.ok(c.speed>=247-1e-8);const speed=c.speed;A.ok(Math.hypot(o.vx,o.vy)>100);for(let i=0;i<30;i++)R.hitObject(c,o,()=>A.fail('fruit incorrectly rigid'));A.equal(c.speed,speed);const start={...o};R.stepObjects([o],1/60,r);A.ok(Math.hypot(o.x-start.x,o.y-start.y)>0);
  }
 }
});
test('production native Garage backflip only on the confirmed spring flight, not an ordinary hop, no unconfirmed turn',()=>{
 const p=ctx(),anchor='hgInstall(Ps);const ggLegacyScenes=';let script=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');
 A(script.includes(anchor));script=script.replace(anchor,`window.r43Garage=()=>{const S=ggChatScene.stato,G=TTRGarageChatV22.track,M=TTRGarageChatV22.pista.MOLLA,track=TTRGarageChatV22.pista.T,p=G.point(M.stacco/track.LUNG),c={speed:250},seq=[];for(const enabled of [false,true]){const n={},g={t:1,ggGate:1,ggBackflipV1:enabled},a=[];for(let i=0;i<=60;i++){g.t+=1/60;S.quota(n,c,p,{vola:i<60,u:i/60,tot:.58},g);a.push(n.ggFlipAngle);}seq.push(a);}const n={};S.quota(n,c,p,{vola:true,u:.5,tot:.13},{ggBackflipV1:true});const curb=n.ggFlipAngle;S.quota(n,{...c,onBridge:true},p,{vola:true,u:.5,tot:.58},{ggBackflipV1:true});const bridge=n.ggFlipAngle;return {seq,curb,bridge};};${anchor}`);
 new vm.Script(script).runInContext(p,{timeout:20000});const a=vm.runInContext('r43Garage()',p);A.deepEqual(a.seq[0],a.seq[1]);const turn=a.seq[1];A.equal(turn[0],0);A.ok(turn[30]>Math.PI&&turn[30]<Math.PI*1.3);A.equal(turn[59],2*Math.PI);A.equal(turn[60],0);A.ok(turn.slice(1,60).every((v,i)=>v>=turn[i]));A.equal(a.curb,0);A.equal(a.bridge,0);
});
test('shared private authority and ordinary local games activate R43 before creating garden contacts',()=>{
 const make=(track,elimination,fix)=>{const p=ctx();const env=p.TTREnvironmentEvents;p.TTREnvironmentEvents={...env,create(...args){p.qaRace=args[0];return env.create(...args)}};p.__TTRServer.start({track,capacity:4,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[0,1,2,3],r18Private:true,r11ExtraLab:track==='giardino-mini-gp',chatTracksV1:true,r23SceneV1:true,balanceV1:true,rankPickupV1:true,rankPickupV2:true,r43TrackFixesV1:fix,roadReturnV1:true,drivingV2:true,shieldV1:true,r18ElimLab:elimination,elimination});p.__TTRServer.loaded();return p;};
 for(const mode of ['race','elimination'])for(const track of ['bagno-sprint','giardino-mini-gp','garage-grid']){
  const x=localRace({track,mode,n:4});A.equal(x.race.r43TrackFixesV1,true,track+' local '+mode);
  if(track==='giardino-mini-gp')A.equal(x.props.filter(o=>o.r43SoftFruit).length,20);
 }
 for(const fix of [false,true])for(const mode of [false,true]){
  const p=make('giardino-mini-gp',mode,fix);A.equal(p.qaRace.r43TrackFixesV1,fix);A.equal(p.qaRace.deskProps.filter(o=>o.r43SoftFruit).length,fix?20:0);p.__TTRServer.step(210);
 }
 for(const fix of [false,true]){
  const p=make('bagno-sprint',false,fix),r=p.qaRace,c=r.cars[0],D=p.TTRBathTrack,q=at(.885,168);Object.assign(c,{...q,profile:c.profile,lastP:q.p,lastCheckpoint:q.p,lastValidPosition:{...D.point(q.p),a:D.tangent(q.p),p:q.p,laps:0,flags:[false,false,false]},respawnGrace:0,impactGrace:0});r.countdown=0;r.intro3d=0;r.time=8;
  // Real engine ticks, with timed wind and actual collision/safety paths.
  for(let i=0;i<80;i++){p.__TTRServer.input(0,{steer:0,gas:true,brake:false});p.__TTRServer.step(1);}
  console.log('actual bath authority',fix,r.recoveryHistory?.map(q=>q.reason),c.x,c.y,c.shortcutRespawns,c.routeStableP);
  if(fix)A.ok(!r.recoveryHistory?.some(q=>q.car===0&&q.reason==='bath-route-cut'));
  else A.ok(r.recoveryHistory?.some(q=>q.car===0&&q.reason==='bath-route-cut'));
 }
});
