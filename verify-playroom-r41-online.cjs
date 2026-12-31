'use strict';
// Playroom Panic in the private rooms: the server runs the same rules as the phone, everybody sees the same train and the same drawbridge, whoever comes back
// finds them as they are, and the player's own car stays ahead of the network along the road.
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),{read,world}=require('./test-fixtures/playroom-r41.cjs');
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),Fast=require('./race/snapshot-binary-fast.cjs'),E=require('./race/r45-bagno-r11-online-lab.cjs');
const plain=x=>JSON.parse(JSON.stringify(x)),track='playroom-panic',ending=c=>c.l>=1||c.p>.95; // the string is pulled by the train that leaves when the leader is on the last bend of lap 1
const config=(n,o)=>({track,r18Private:true,balanceV1:true,r22CurbsV1:true,r23SceneV1:true,clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,powerBalanceV1:true,turboSpintaV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,
  multiPickupV1:true,shieldV1:true,rankPickupV1:true,clawChargesV1:true,capacity:n,cpuDifficulty:'hard',members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],gridSlots:Array.from({length:n},(_,i)=>i),...o});
test('a whole race of eight in the engine of the rooms: the shortcut opens on lap 2, packets stay small, no step ever stalls the server',()=>{
  const m=E.makeFactory()(config(8));m.loaded();m.step(1);let s=m.state(),opened=null,open=null,most=0,jumps=0;assert.equal(s.cars.length,8);assert.equal(s.r3.a,0);assert.equal('extraR11' in s.r3,false);const steps=[];
  for(let i=0;i<60*125;i++){const t=process.hrtime.bigint();m.step(1);steps.push(Number(process.hrtime.bigint()-t)/1e6);if(i%6)continue;s=m.state();jumps+=s.cars.filter(c=>c.j>0&&c.jt>.8).length;
    if(s.r3.m!=null&&opened===null){opened=s.r3.m;assert.ok(s.cars.some(ending),'not before the leader is about to finish lap 1');assert.ok(s.cars.every(c=>!c.sc),'nobody has used it yet');}if(s.r3.a===1&&open===null)open=s.time;
    if(i%60===0){const p={type:'snapshot',state:s};for(const v of [1,2]){const b=Binary.encode(p,v);assert.deepEqual(plain(Binary.decode(b).state.r3),plain(s.r3));if(v===2)most=Math.max(most,b.length);}assert.deepEqual(Binary.decode(Fast.encode(p,2)),Binary.decode(Binary.encode(p,2)));}
    if(s.cars.slice(2).every(c=>c.l>=3))break;}
  assert.ok(opened>20&&opened<40,'opened at '+opened);assert.ok(Math.abs(open-opened-1.67)<.15,'and could be crossed '+(open-opened)+' s later');assert.ok(most<6500,'largest packet '+most);
  assert.ok(s.cars.slice(2).every(c=>c.l>=3),'all the CPU drivers finish');assert.ok(s.cars.slice(2).some(c=>c.sc>0),'some went through the castle');assert.ok(jumps>0,'and some jumped the train');
  const warm=steps.slice(300).sort((a,b)=>a-b),mid=warm[warm.length>>1],top=warm.at(-1);assert.ok(top<Math.max(60,mid*80),`the slowest step took ${top.toFixed(0)} ms, the middle one ${mid.toFixed(2)}`);
});
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
  ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
  ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
  return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};}
test('two real connections see the same train all along; who drops out and comes back finds the drawbridge down as it is; an old page is refused',async()=>{
  const before=process.env.TTR_R18_PRIVATE_RELEASE;process.env.TTR_R18_PRIVATE_RELEASE='1';const peers=[],ticket=c=>c.repeat(43);
  const host={admit:async t=>({pilot:t,admission:'a'+t,name:'Synthetic '+t[0],unlockedCars:['scatto','tuono']}),moderationCheck:async()=>({blocked:[]})},svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:1,eliminationEnabled:true,resumeMs:45000});
  const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2,sharedOverview:1};
  try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
    const connect=async(revision='r46-laboratorio-v1')=>{const p=peer(url);peers.push(p);const h=await p.wait('hello');assert.ok(h.features.includes('r39_garage_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...flags,privateSceneRevision:revision});return p;};
    const a=await connect(),b=await connect();a.send({type:'create',ticket:ticket('a'),car:0,capacity:4,track});const j=await a.wait('joined');
    const old=await connect('r41-'+'playroom-v1');old.send({type:'join',ticket:ticket('c'),car:0,code:j.code});assert.match((await old.wait('error')).message,/Versione della sala/);old.ws.close();
    b.send({type:'join',ticket:ticket('b'),car:0,code:j.code});const k=await b.wait('joined');await a.wait('room_state',x=>x.members.length===2);for(const p of [a,b])p.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
    const [x]=await Promise.all([a.wait('start'),b.wait('start')]);assert.equal(x.palco3d,1);assert.equal('palco3dExtraR11' in x,false);const epoch=(await a.wait('room_state',m=>m.overview?.phase==='waiting')).overview.epoch;for(const p of [a,b])p.send({type:'overview_ready',track,epoch});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
    const s=await a.wait('snapshot',m=>m.state.tick>0),t=await b.wait('snapshot',m=>m.state.tick===s.state.tick);assert.deepEqual(s.state.r3,t.state.r3);assert.equal(s.state.r3.a,0);
    // naturally driven CPU cars reach lap 2: nothing is placed by hand
    const rising=await a.wait('snapshot',m=>m.state.r3?.m!=null,75000),open=await a.wait('snapshot',m=>m.state.r3?.a===1,12000),same=await b.wait('snapshot',m=>m.state.tick===open.state.tick,12000);
    assert.deepEqual(open.state.r3,same.state.r3);assert.ok(rising.state.cars.some(ending));
    b.ws.close();await a.wait('player_disconnected');const late=await connect();late.send({type:'resume',code:k.code,token:k.resumeToken});assert.equal((await late.wait('resumed')).running,true);const back=await late.wait('snapshot');assert.equal(back.state.r3.a,1);assert.ok(Math.abs(back.state.r3.m-open.state.r3.m)<1e-3);
  }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();if(before===undefined)delete process.env.TTR_R18_PRIVATE_RELEASE;else process.env.TTR_R18_PRIVATE_RELEASE=before;}
});
const page=read('lab-r22d/js/06-game-legacy.js'),cut=(a,b)=>{const i=page.indexOf(a),j=page.indexOf(b,i);assert.ok(i>=0&&j>i,a);return page.slice(i,j);};
test('the player\'s own car is predicted along the road; in the castle, as on every bridge, next to a wall, on the rails and on the ramp the server decides',()=>{
  const w=world(),Q=w.TTRCordoli3D[track],src=cut('function onlineUnsafePrediction(','\nfunction onlineCanPredict('),ctx=vm.createContext({props:[],isSeason:()=>true,race:null,Math});const unsafe=vm.runInContext(src+';onlineUnsafePrediction',ctx),row={i:0,x:2200,y:1700,height:0};
  ctx.race={online3d:w.TTRRegole3D.di({trackId:track},'online')};assert.equal(unsafe(row,[]),false);assert.equal(unsafe({...row,db:true},[]),true,'in the castle');const [x,y,a,l]=Q.muri[0];assert.equal(unsafe({...row,x:x+Math.cos(a)*(l+30),y:y+Math.sin(a)*(l+30)},[]),true,'beside a tower');
  for(const r of w.TTRPlayroom3D.RIGHE)assert.equal(unsafe({...row,x:2880,y:r-40},[]),true,'on the rails');for(const [x,y] of Q.rampe)assert.equal(unsafe({...row,x,y},[]),true,'on a ramp');assert.equal(unsafe({...row,x:2820,y:Q.rampe[1][1]},[]),false,'beside it');
  let near=0,all=0;const D=w.TTRSeason.get(track).track;for(let p=0;p<1;p+=.002)for(const v of [-70,-35,0,35,70]){const q=D.point(p),b=D.tangent(p);all++;if(unsafe({i:0,x:q.x-Math.sin(b)*v,y:q.y+Math.cos(b)*v,height:0},[]))near++;}assert.ok(near/all<.08,'on the road it is almost always predicted: '+near+' of '+all);
});
test('the train is seen by everybody at the time of the player\'s own car, and touches where it is seen',()=>{
  const w=world(),M=w.TTRPlayroom3D,r={trackId:track,countdown:0,time:30,cars:[],palco:{time:29.85,offset:1},player:{netPoseMs:29200,done:false}},ctx=vm.createContext({Map,Object,Number,race:r,palcoHop:()=>null,window:{}}),view=vm.runInContext(cut('const palcoOra=','\nfunction palcoAttach(')+';palcoView',ctx)(r);
  assert.ok(Math.abs(M.ora(view)-30.2)<1e-9);assert.equal(M.ora({time:12}),12);assert.match(read('assets/palco3d/playroom.js'),/g\.t = race\.mia \?\? race\.time/);assert.match(page,/'playroom-panic':'tavole'[^}]*\}\[race\.trackId\]/);
});
test('ball and spinning top of the old map cross the road neither on the phone nor in a room',()=>{
  for(const f of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'])assert.match(read(f),/if\(isSeason\(\)&&!\(race\.regole3d&&window\.TTRRegole3D\.di\(race,'eventi'\)===false\)\)DR\.stepRace\(race,props,dt,SND\);/,f);
  assert.match(page,/if\(isSeason\(\)\)\{if\(!\(race\.regole3d&&window\.TTRRegole3D\.di\(race,'eventi'\)===false\)\)DR\.applyNet\(race,props,frame\.season,SND\);\}else/);
});
test('both pages know the new circuit; nobody asks for the old one any more',()=>{
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html']){const h=read(f);for(const n of ['70a-cordoli-playroom','70f-playroom-3d'])assert.match(h,new RegExp(n+'\\.js\\?v=rc35-r\\d\\d-[\\w-]+'),f+' '+n);assert.ok(h.indexOf('70f-playroom-3d')<h.indexOf('70-regole-3d'),f);assert.ok(h.indexOf('30b-season-rules')<h.indexOf('70f-playroom-3d'),f);}
  const stage=read('index.html').match(/<meta name="ttr-palco3d" content="([\w-]+)">/)[1];assert.ok(page.includes("palco3d/palco3d.js?v="+stage+"'"),'one key for the 3D stage');assert.deepEqual([...E.EXTRA_TRACKS].includes(track),false);assert.ok(E.TRACKS.includes(track));
});
