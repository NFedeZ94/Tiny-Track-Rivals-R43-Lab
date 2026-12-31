'use strict';
// Terrazza Veloce in the private rooms: the server runs the same rules as the phone, everybody sees the same gusts, the same tortoise and the same lemons, whoever
// comes back finds them as they are, and the player's own car stays ahead of the network along the road, wind included.
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),{read,world}=require('./test-fixtures/terrazza-r45.cjs');
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),Fast=require('./race/snapshot-binary-fast.cjs'),E=require('./race/r45-bagno-r11-online-lab.cjs');
const plain=x=>JSON.parse(JSON.stringify(x)),track='terrazza-veloce',ending=c=>c.l>=2||c.l===1&&c.p>.59; // the gust comes when the leader, on lap 2, turns around the lantern
const config=(n,o)=>({track,r18Private:true,balanceV1:true,r22CurbsV1:true,r23SceneV1:true,clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,powerBalanceV1:true,turboSpintaV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,
  multiPickupV1:true,shieldV1:true,rankPickupV1:true,clawChargesV1:true,capacity:n,cpuDifficulty:'hard',members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],gridSlots:Array.from({length:n},(_,i)=>i),...o});
test('a whole race of eight in the engine of the rooms: the shortcut opens on lap 2, packets stay small, no step ever stalls the server',()=>{
  const m=E.makeFactory()(config(8));m.loaded();m.step(1);let s=m.state(),opened=null,open=null,most=0,pushed=0;assert.equal(s.cars.length,8);assert.equal(s.r3.a,0);assert.equal('extraR11' in s.r3,false);assert.equal('o' in s.r3,false,'nothing is told of lemons and tortoise while nobody touches them');const steps=[];
  for(let i=0;i<60*150;i++){const t=process.hrtime.bigint();m.step(1);steps.push(Number(process.hrtime.bigint()-t)/1e6);if(i%6)continue;s=m.state();if(s.r3.o)pushed=Math.max(pushed,s.r3.o.length);
    if(s.r3.m!=null&&opened===null){opened=s.r3.m;assert.ok(s.cars.some(ending),'not before the leader is on lap 2');assert.ok(s.cars.every(c=>!c.sc),'nobody has used it yet');}if(s.r3.a===1&&open===null)open=s.time;
    if(i%60===0){const p={type:'snapshot',state:s};for(const v of [1,2]){const b=Binary.encode(p,v);assert.deepEqual(plain(Binary.decode(b).state.r3),plain(s.r3));if(v===2)most=Math.max(most,b.length);}assert.deepEqual(Binary.decode(Fast.encode(p,2)),Binary.decode(Binary.encode(p,2)));}
    if(s.cars.slice(2).every(c=>c.l>=3))break;}
  assert.ok(opened>42&&opened<64,'opened at '+opened);assert.ok(Math.abs(open-opened-1.15)<.15,'and could be crossed '+(open-opened)+' s later');assert.ok(most<6500,'largest packet '+most);
  assert.ok(s.cars.slice(2).every(c=>c.l>=3),'all the CPU drivers finish');assert.ok(s.cars.slice(2).some(c=>c.sc>0),'some cut through the alley');void pushed;
  const warm=steps.slice(300).sort((a,b)=>a-b),mid=warm[warm.length>>1],top=warm.at(-1);assert.ok(top<Math.max(60,mid*80),`the slowest step took ${top.toFixed(0)} ms, the middle one ${mid.toFixed(2)}`);
});
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
  ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
  ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
  return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};}
test('two real connections see the same gust all along; who drops out and comes back finds the alley open and the wind in step; an old page is refused',async()=>{
  const before=process.env.TTR_R18_PRIVATE_RELEASE;process.env.TTR_R18_PRIVATE_RELEASE='1';const peers=[],ticket=c=>c.repeat(43);
  const host={admit:async t=>({pilot:t,admission:'a'+t,name:'Synthetic '+t[0],unlockedCars:['scatto','tuono']}),moderationCheck:async()=>({blocked:[]})},svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:1,eliminationEnabled:true,resumeMs:45000});
  const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2,sharedOverview:1};
  try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
    const connect=async(revision='r46-laboratorio-v1')=>{const p=peer(url);peers.push(p);const h=await p.wait('hello');assert.ok(h.features.includes('r39_garage_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...flags,privateSceneRevision:revision});return p;};
    const a=await connect(),b=await connect();a.send({type:'create',ticket:ticket('a'),car:0,capacity:4,track});const j=await a.wait('joined');
    const old=await connect('r44-'+'polish-v1');old.send({type:'join',ticket:ticket('c'),car:0,code:j.code});assert.match((await old.wait('error')).message,/Versione della sala/);old.ws.close();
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
test('the player\'s own car is predicted along the road, wind included; on the plank, in the soil, next to a wall and on the way of the tortoise the server decides',()=>{
  const w=world(),Q=w.TTRCordoli3D[track],src=cut('function onlineUnsafePrediction(','\nfunction onlineCanPredict('),ctx=vm.createContext({props:[],isSeason:()=>true,race:null,Math});const unsafe=vm.runInContext(src+';onlineUnsafePrediction',ctx),D=w.TTRSeason.get(track).track,at=(p,v=0)=>{const q=D.point(p),b=D.tangent(p);return {i:0,x:q.x-Math.sin(b)*v,y:q.y+Math.cos(b)*v,height:0};};
  ctx.race={online3d:w.TTRRegole3D.di({trackId:track},'online')};assert.equal(unsafe(at(.2),[]),false);assert.equal(unsafe({...at(.2),db:true},[]),true);const on=(x,y)=>unsafe({i:0,x,y,height:0},[]);assert.equal(on(Q.doga[0],Q.doga[1]),true,'on the plank');assert.equal(on(Q.terra[0],Q.terra[1]),true,'in the soil');
  assert.equal(on((Q.tartaruga.da[0]+Q.tartaruga.a[0])/2,(Q.tartaruga.da[1]+Q.tartaruga.a[1])/2),true,'on the way of the tortoise');let near=0,all=0;for(let p=0;p<1;p+=.002)for(const v of [-70,-35,0,35,70]){all++;if(unsafe(at(p,v),[]))near++;}assert.ok(near/all<.1,'on the road it is almost always predicted: '+near+' of '+all);
  assert.match(page,/di\(race,'deriva'\)\?\.\(p\.x,p\.y,palcoOra\(p\.ms\),race\)/,'the wind knows of which race');const r={regole3d:{mossa:40}};assert.ok(Math.hypot(...w.TTRRegole3D.di({trackId:track},'deriva')(900,900,41.3,r))>60);assert.equal(w.TTRRegole3D.di({trackId:track},'deriva')(900,900,41.3,{regole3d:{mossa:null}}),null);
});
test('tortoise and wind are seen by everybody at the time of the player\'s own car, and touch where they are seen',()=>{
  const w=world(),M=w.TTRTerrazza3D,r={trackId:track,countdown:0,time:30,cars:[],palco:{time:29.85,offset:1},player:{netPoseMs:29200,done:false}},ctx=vm.createContext({Map,Object,Number,race:r,palcoHop:()=>null,window:{}}),view=vm.runInContext(cut('const palcoOra=','\nfunction palcoAttach(')+';palcoView',ctx)(r);
  assert.ok(Math.abs(M.ora(view)-30.2)<1e-9);assert.equal(M.ora({time:12}),12);assert.match(read('assets/palco3d/terrazza.js'),/race\.mia \?\? race\.time/);
});
// A phone and its server, without a network in between but with its delay: the same race, the phone hears of it `late` seconds later.
function phone(){const {race}=require('./test-fixtures/terrazza-r45.cjs'),g=race({n:2,car:0,seed:3}),r=g.race;r.countdown=0;r.time=200;const o=r.cars.find(c=>c!==r.player);Object.assign(o,{done:true,x:-9e3});return {g,r,c:r.player,R:r.regole3d,M:g.page.TTRTerrazza3D,rete:g.page.TTRRegole3D.di(r,'sparsi')};}
test('lemons: what the server says of them is small and enough to draw them where they are; who has never touched them hears nothing',()=>{
  const {r,R,rete}=phone();assert.equal(rete.scrive(r),null);Object.assign(R.sparsi[0],{x:1400.4,y:1550.6,a:.523,giro:0,via:true});Object.assign(R.sparsi[2],{x:2300,y:900,a:-1.2,giro:12.34,via:true});const said=plain(rete.scrive(r));assert.deepEqual(said,[[0,1400,1551,52,0],[2,2300,900,-120,1234]]);
  const far=phone();far.c.x=-9e3;const frames=[{ms:1000,rows:said},{ms:1100,rows:[[0,1300,1551,60,0],[1,2000,1000,0,300],said[1]]}];far.rete.legge(far.r,frames,1050);const [a,one,two]=far.R.sparsi;assert.ok(Math.abs(a.x-1350)<1&&a.via);assert.deepEqual([one.x,one.y,one.via],[one.casa[0],one.casa[1],false],'not yet pushed at that time');assert.ok(Math.abs(two.giro-12.34)<1e-9);
  far.rete.legge(far.r,frames,1200);assert.ok(Math.abs(a.x-1300)<1&&one.via);
});
test('the tortoise: the phone hears only when somebody touched her, and from then on sees her where the server has her, shut and walking again',()=>{
  const s=phone(),f=phone(),frames=[],q=s.g.page.TTRCordoli3D[track].tartaruga,K=s.g.page.TTRCore,D=s.g.page.TTRSeason.get(track).track;f.c.x=-9e3;s.r.time=f.r.time=2*(q.passo+q.sosta)*7+q.sosta+q.passo/2;const at=s.M.tartaruga(s.r.time),p=K.nearestTrack(at,D.points).p,a=D.tangent(p);Object.assign(s.c,{x:at.x-Math.cos(a)*100,y:at.y-Math.sin(a)*100,a,speed:260,p,routeStableP:p,lastP:p});
  assert.equal(s.rete.scrive(s.r),null);let shut=0,far=0,heard=0;for(let i=0;i<60*6;i++){if(i===40){const z=D.point(.3),b=D.tangent(.3);Object.assign(s.c,{x:z.x,y:z.y,a:b,p:.3,lastP:.3,routeStableP:.3,auditP:.3,lastCheckpoint:.3,speed:0,hitVX:0,hitVY:0,tocco3d:null,offtrack:false,offtrackSeconds:0,seasonOffSafe:null,lastValidPosition:{x:z.x,y:z.y,a:b,p:.3,laps:0,flags:s.c.flags.slice()}});}s.g.step(1,{steer:0,gas:i<40,brake:false});const said=s.rete.scrive(s.r);if(said){heard++;assert.ok(said.every(z=>z.length===5&&z.every(Number.isInteger)));frames.push({ms:s.r.time*1000,rows:plain(said)});}
    f.r.time=s.r.time;f.rete.legge(f.r,frames.filter(z=>z.ms<=(s.r.time-.15)*1000),(s.r.time-.25)*1000);f.M.muoveTartaruga(f.r,f.R,f.r.time);if(f.R.tarta.chiusa!==null)shut++;if(i>60)far=Math.max(far,Math.hypot(f.R.guscio.x-s.R.guscio.x,f.R.guscio.y-s.R.guscio.y));}
  assert.ok(heard>200);assert.ok(shut>120&&shut<170,'shut for '+shut);assert.ok(far<5,`${far.toFixed(1)} px apart`);assert.ok(Math.abs(s.R.tarta.ferma-s.M.TARTA.chiude)<1e-9);assert.equal(s.R.conti.tartaruga,1);
});
test('the player\'s own push is seen at once, then flows into what the server decided, without a jump',()=>{
  for(const [n,late] of [[0,.12],[0,.3],[1,.2],[2,.3]]){const s=phone(),f=phone(),frames=[],[x,y]=s.R.sparsi[n].casa,D=s.g.page.TTRSeason.get(track).track,K=s.g.page.TTRCore,p=K.nearestTrack({x,y},D.points).p,a=D.tangent(p);let gone=null,jump=0,was=null,apart=0;const start={x:x-Math.cos(a)*130,y:y-Math.sin(a)*130,a,speed:290,p,routeStableP:p,lastP:p};
    Object.assign(s.c,start);for(let i=0;i<60*3;i++){s.g.step(1,{steer:0,gas:true,brake:false});const said=s.rete.scrive(s.r);if(said)frames.push({ms:s.r.time*1000,rows:plain(said)});
      Object.assign(f.r,{time:s.r.time});Object.assign(f.c,{x:s.c.x,y:s.c.y,a:s.c.a,speed:s.c.speed});const heard=frames.filter(q=>q.ms<=(s.r.time-late)*1000);f.rete.legge(f.r,heard,(s.r.time-late-.1)*1000);
      const o=f.R.sparsi[n],q=s.R.sparsi[n],then=frames.findLast(z=>z.ms<=(s.r.time-late-.1)*1000)?.rows.find(z=>z[0]===n);if(o.via&&gone===null)gone=s.r.time-(q.urto??9e9);if(was)jump=Math.max(jump,Math.hypot(o.x-was.x,o.y-was.y));was={x:o.x,y:o.y};if(i>120&&then)apart=Math.max(apart,Math.hypot(o.x-then[1],o.y-then[2]));}
    const where=`${n}, ${late} s late`;assert.ok(gone!==null&&gone<.05,`${where}: seen ${gone} s after`);assert.ok(jump<22,`${where}: a jump of ${jump.toFixed(0)} px in a frame`);assert.ok(apart<12,`${where}: ${apart.toFixed(0)} px from where the server had it`);}
});
test('the server tells of lemons and tortoise, the page keeps what it hears and draws them each frame',()=>{
  const lab=require('node:fs').readFileSync(require('node:path').join(__dirname,'race/r45-bagno-r11-online-lab.cjs'),'utf8');assert.match(lab,/di\(race,'sparsi'\)\?\.scrive\(race\);if\(loose\)s\.o=loose/);
  assert.match(page,/if\(s\.o\)\{\(q\.loose\?\?=\[\]\)\.push\(\{ms,rows:s\.o\}\)/);assert.match(page,/function onlineRenderEnvironment\(target\)\{\n if\(race\.palco&&target!==null&&race\.regole3d&&!race\.extraR11\)window\.TTRRegole3D\.di\(race,'sparsi'\)\?\.legge\(race,race\.palco\.loose,target\);/);
});
test('leaves, soil and water of the old map cross the road neither on the phone nor in a room',()=>{
  const w=world();assert.equal(w.TTRRegole3D.di({trackId:track},'eventi'),false);for(const f of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'])assert.match(read(f),/if\(isSeason\(\)&&!\(race\.regole3d&&window\.TTRRegole3D\.di\(race,'eventi'\)===false\)\)DR\.stepRace\(race,props,dt,SND\);/,f);
});
test('both pages know the new circuit; nobody asks for the old one any more',()=>{
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html']){const h=read(f);for(const n of ['70a-cordoli-terrazza','70c-attrezzi-gara-3d','70f-terrazza-3d'])assert.match(h,new RegExp(n+'\\.js\\?v=rc35-r\\d\\d-[\\w-]+'),f+' '+n);assert.ok(h.indexOf('70f-terrazza-3d')<h.indexOf('70-regole-3d'),f);assert.ok(h.indexOf('70c-attrezzi-gara-3d')<h.indexOf('70f-terrazza-3d'),f);assert.ok(h.indexOf('30b-season-rules')<h.indexOf('70c-attrezzi-gara-3d'),f);}
  const stage=read('index.html').match(/<meta name="ttr-palco3d" content="([\w-]+)">/)[1];assert.ok(page.includes("palco3d/palco3d.js?v="+stage+"'"),'one key for the 3D stage');assert.deepEqual([...E.EXTRA_TRACKS].includes(track),false);assert.ok(E.TRACKS.includes(track));
});
test('the page plays what the player\'s own car does: splash, hose, soil, plank',()=>{
  const w=world(),M=w.TTRTerrazza3D,Q=w.TTRCordoli3D[track],heard=[],SND={sfx:n=>heard.push(n)},r={time:50,countdown:0,cars:[],regole3d:{mossa:null}},c={x:0,y:0,speed:250,jump:0};const pass=(x,y,o={})=>{r.time+=1;Object.assign(c,{x,y,jump:0,jumpTotal:0},o);M.rumori(c,r,SND);};
  pass(Q.pozza[0],Q.pozza[1]);pass(900,400);pass(Q.terra[0],Q.terra[1]);const [a,b,d,e]=Q.tubo[3];pass((a+d)/2,(b+e)/2);pass(1995,448,{jump:1,jumpTotal:1.08});pass(2100,448,{jump:.6,jumpTotal:1.08});assert.deepEqual(heard,['splash','terriccio','tubo','doga']);
});
