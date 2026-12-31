'use strict';
// The bathroom on two levels, online: the server runs the same rules as the phone, everybody sees the same water, duck and bridge, whoever comes back finds them
// as they are, a page that still holds the map of before is refused, and the player's own car stays ahead of the network also on towel, board and in the wind.
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),{read,world}=require('./test-fixtures/bagno-r29.cjs');
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),Fast=require('./race/snapshot-binary-fast.cjs'),E=require('./race/r45-bagno-r11-online-lab.cjs');
const plain=x=>JSON.parse(JSON.stringify(x)),track='bagno-sprint';
const config=(n,o)=>({track,r18Private:true,balanceV1:true,r22CurbsV1:true,r23SceneV1:true,clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,powerBalanceV1:true,turboSpintaV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,
  multiPickupV1:true,shieldV1:true,rankPickupV1:true,clawChargesV1:true,capacity:n,cpuDifficulty:'hard',members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],gridSlots:Array.from({length:n},(_,i)=>i),...o});
test('a whole race of eight in the engine of the rooms: the shortcut opens on lap 2, packets stay small, no step ever stalls the server',()=>{
  const m=E.makeFactory()(config(8));m.loaded();m.step(1);let s=m.state(),opened=null,open=null,most=0;assert.equal(s.cars.length,8);assert.equal(s.r3.a,0);assert.equal('bathR11' in s.r3,false);const steps=[];
  for(let i=0;i<60*135;i++){const t=process.hrtime.bigint();m.step(1);steps.push(Number(process.hrtime.bigint()-t)/1e6);if(i%6)continue;s=m.state();
    if(s.r3.m!=null&&opened===null){opened=s.r3.m;assert.ok(s.cars.some(c=>c.l>=1),'not before lap 2');}if(s.r3.a===1&&open===null)open=s.time;
    if(i%60===0){const p={type:'snapshot',state:s};for(const v of [1,2]){const b=Binary.encode(p,v);assert.deepEqual(plain(Binary.decode(b).state.r3),plain(s.r3));if(v===2)most=Math.max(most,b.length);}assert.deepEqual(Binary.decode(Fast.encode(p,2)),Binary.decode(Binary.encode(p,2)));}
    if(s.cars.slice(2).every(c=>c.l>=3))break;}
  assert.ok(opened>28&&opened<50,'opened at '+opened);assert.ok(Math.abs(open-opened-1.2)<.15,'and could be crossed '+(open-opened)+' s later');assert.ok(most<6500,'largest packet '+most);
  assert.ok(s.cars.slice(2).every(c=>c.l>=3),'all the CPU drivers finish');assert.ok(s.cars.slice(2).some(c=>c.sc>0),'some took the foam');
  const warm=steps.slice(300).sort((a,b)=>a-b),mid=warm[warm.length>>1],top=warm.at(-1);assert.ok(top<Math.max(60,mid*80),`the slowest step took ${top.toFixed(0)} ms, the middle one ${mid.toFixed(2)}`);
});
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
  ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
  ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
  return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};}
test('two real connections see the same tub all along; who drops out and comes back finds the bridge as it is; an old page is refused',async()=>{
  const before=process.env.TTR_R18_PRIVATE_RELEASE;process.env.TTR_R18_PRIVATE_RELEASE='1';const peers=[],ticket=c=>c.repeat(43);
  const host={admit:async t=>({pilot:t,admission:'a'+t,name:'Synthetic '+t[0],unlockedCars:['scatto','tuono']}),moderationCheck:async()=>({blocked:[]})},svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:1,eliminationEnabled:true,resumeMs:45000});
  const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2,sharedOverview:1};
  try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
    const connect=async(revision='r51-bagno-v1')=>{const p=peer(url);peers.push(p);const h=await p.wait('hello');assert.ok(h.features.includes('r39_garage_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...flags,privateSceneRevision:revision});return p;};
    const a=await connect(),b=await connect();a.send({type:'create',ticket:ticket('a'),car:0,capacity:4,track});const j=await a.wait('joined');
    for(const before of ['r46-laboratorio-v1','r48-online-v1']){const old=await connect(before);old.send({type:'join',ticket:ticket('c'),car:0,code:j.code});assert.match((await old.wait('error')).message,/Versione della sala/,before);old.ws.close();}
    b.send({type:'join',ticket:ticket('b'),car:0,code:j.code});const k=await b.wait('joined');await a.wait('room_state',x=>x.members.length===2);for(const p of [a,b])p.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
    const [x]=await Promise.all([a.wait('start'),b.wait('start')]);assert.equal(x.palco3d,1);assert.equal('palco3dBagnoR11' in x,false);const epoch=(await a.wait('room_state',m=>m.overview?.phase==='waiting')).overview.epoch;for(const p of [a,b])p.send({type:'overview_ready',track,epoch});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
    const s=await a.wait('snapshot',m=>m.state.tick>0),t=await b.wait('snapshot',m=>m.state.tick===s.state.tick);assert.deepEqual(s.state.r3,t.state.r3);assert.equal(s.state.r3.a,0);
    // naturally driven CPU cars reach lap 2: nothing is placed by hand
    const rising=await a.wait('snapshot',m=>m.state.r3?.m!=null,90000),open=await a.wait('snapshot',m=>m.state.r3?.a===1,12000),same=await b.wait('snapshot',m=>m.state.tick===open.state.tick,12000);
    assert.deepEqual(open.state.r3,same.state.r3);assert.ok(rising.state.cars.some(c=>c.l>=1));
    b.ws.close();await a.wait('player_disconnected');const late=await connect();late.send({type:'resume',code:k.code,token:k.resumeToken});assert.equal((await late.wait('resumed')).running,true);const back=await late.wait('snapshot');assert.equal(back.state.r3.a,1);assert.ok(Math.abs(back.state.r3.m-open.state.r3.m)<1e-3);
  }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();if(before===undefined)delete process.env.TTR_R18_PRIVATE_RELEASE;else process.env.TTR_R18_PRIVATE_RELEASE=before;}
});
const page=read('lab-r22d/js/06-game-legacy.js'),cut=(a,b)=>{const i=page.indexOf(a),j=page.indexOf(b,i);assert.ok(i>=0&&j>i,a);return page.slice(i,j);};
test('the player\'s own car keeps being predicted on towel and board, in the wind and over the jets; only beside what stops or pushes it the server decides',()=>{
  const w=world(),src=cut('function onlineUnsafePrediction(','\nfunction onlineCanPredict('),ctx=vm.createContext({props:[],isSeason:()=>false,race:null,Math});const unsafe=vm.runInContext(src+';onlineUnsafePrediction',ctx),row={i:0,x:0,y:0,height:54};
  ctx.race={online3d:null};assert.equal(unsafe(row,[]),true,'elsewhere a raised car is shown as the server says, a moment late');ctx.race={online3d:w.TTRRegole3D.di({trackId:track},'online')};assert.equal(unsafe(row,[]),false);assert.equal(unsafe({...row,tf:.5},[]),true,'not while it falls');
  assert.match(page,/r\.online3d=window\.TTRRegole3D\.di\(r,'online'\)\|\|null;/);assert.match(page,/const air=race\.online3d\?\.prevedi&&window\.TTRRegole3D\.di\(race,'deriva'\)\?\.\(p\.x,p\.y,palcoOra\(p\.ms\),race\);if\(air\)\{p\.x\+=air\[0\]\*dt;p\.y\+=air\[1\]\*dt;\}/);
  // the phone moves its own car with the very same wind and jets the server has, at the same time
  const Q=w.TTRBagno3D,push=w.TTRRegole3D.di({trackId:track},'deriva'),F=Q.PHON,G=Q.GETTO,gust=F.parte+F.avviso+1,jet=G.avviso+1;assert.ok(push(F.x+300*Math.cos(F.a),F.y+300*Math.sin(F.a),gust)[0]>80);assert.ok(Math.hypot(...push(Q.GETTI[0].x+40,Q.GETTI[0].y,jet))>20);assert.ok(!push(1500,600,gust));
});
test('soap and hair dryer are shown at the time of the player\'s own car; rivals, water and duck at the time of the rivals',()=>{
  const r={trackId:track,countdown:0,time:30,cars:[],palco:{time:29.85,offset:1},player:{netPoseMs:29200,done:false}},ctx=vm.createContext({Map,Object,Number,race:r,palcoHop:()=>null,window:{}});
  const view=vm.runInContext(cut('const palcoOra=','\nfunction palcoAttach(')+';palcoView',ctx)(r);assert.equal(view.time,29.85);assert.ok(Math.abs(view.mia-30.2)<1e-9);r.player.done=true;assert.equal(view.mia,29.85,'who has finished watches the others');
  r.player.done=false;r.palco.offset=null;assert.equal(view.mia,30);
});
test('both pages know the new circuit and nobody asks for the old one',()=>{
  for(const f of ['lab-r22d/js/06-game-legacy.js','js/06-game-legacy.js','../race/service/palco.cjs','../race/server.js','../race/r45-bagno-r11-online-lab.cjs'])assert.doesNotMatch(read(f),/bagnoR11|palco3dBagnoR11|TTRBathFoamPilot|r11BathLab/,f);
  for(const f of ['js/62-r44-online-shell.js','../race/service/palco.cjs','lab-r22d/js/06-game-legacy.js'])assert.doesNotMatch(read(f),/r46-laboratorio-v1'|r48-online-v1/,f+': one map, one name');
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html']){const h=read(f);assert.doesNotMatch(h,/17c-bagno-foam-pilot/);for(const n of ['17c-bagno-sprint-g41','70a-cordoli-bagno','70f-bagno-3d'])assert.match(h,new RegExp(n+'\\.js\\?v=rc35-r51-bagno-v1'),f+' '+n+': a phone must not keep the one of before');assert.ok(h.indexOf('70f-bagno-3d')<h.indexOf('70-regole-3d'),f);}
  const stage=read('index.html').match(/<meta name="ttr-palco3d" content="([\w-]+)">/)[1];assert.ok(page.includes("palco3d/palco3d.js?v="+stage+"'"),'one key for the 3D stage');
});
