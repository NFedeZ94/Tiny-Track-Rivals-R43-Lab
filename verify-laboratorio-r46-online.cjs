'use strict';
// Lab Finale in the private rooms: the server runs the same rules as the phone, everybody sees magnet, nitrogen, stir bar and turntable at the same moment, whoever
// comes back finds both shortcuts as they are, and the player's own car stays ahead of the network along the road, turntable included.
const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),{read,world}=require('./test-fixtures/laboratorio-r46.cjs');
const {createService}=require('./race/server.js'),Wire=require('./race/snapshot-wire'),Binary=require('./race/snapshot-binary'),Fast=require('./race/snapshot-binary-fast.cjs'),E=require('./race/r45-bagno-r11-online-lab.cjs');
const plain=x=>JSON.parse(JSON.stringify(x)),track='lab-finale',ending=c=>c.l>=2||c.l===1&&c.p>.28; // the magnet lets go when the leader, on lap 2, comes up to the first shortcut
const config=(n,o)=>({track,r18Private:true,balanceV1:true,r22CurbsV1:true,r23SceneV1:true,clawSurfaceV1:true,drivingV2:true,fixedCurbsV1:true,roadReturnV1:true,powerBalanceV1:true,turboSpintaV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,
  multiPickupV1:true,shieldV1:true,rankPickupV1:true,clawChargesV1:true,capacity:n,cpuDifficulty:'hard',members:[{slot:0,car:0,name:'A'},{slot:1,car:1,name:'B'}],gridSlots:Array.from({length:n},(_,i)=>i),...o});
test('a whole race of eight in the engine of the rooms: both shortcuts open on lap 2, packets stay small, no step ever stalls the server',()=>{
  const m=E.makeFactory()(config(8));m.loaded();m.step(1);let s=m.state(),opened=null,open=null,poured=null,most=0;assert.equal(s.cars.length,8);assert.equal(s.r3.a,0);assert.equal('extraR11' in s.r3,false);assert.equal('o' in s.r3,false,'nothing is told of tubes and tray while nothing happens to them');const steps=[];
  for(let i=0;i<60*170;i++){const t=process.hrtime.bigint();m.step(1);steps.push(Number(process.hrtime.bigint()-t)/1e6);if(i%6)continue;s=m.state();
    if(s.r3.m!=null&&opened===null){opened=s.r3.m;assert.ok(s.cars.some(ending),'not before the leader is on lap 2');assert.ok(s.cars.every(c=>!c.sc),'nobody has used one yet');}if(s.r3.a===1&&open===null)open=s.time;
    const row=s.r3.o?.find(q=>q[0]===90);if(row&&poured===null){poured=row[1]/100;assert.ok(Math.abs(poured-s.time)<.2);assert.ok(s.cars.some(c=>c.l>=2||c.l===1&&c.p>.73),'the nitrogen waits for the leader');}if(poured!==null)assert.ok(row&&row[1]===Math.round(poured*100),'and is told in every packet from then on');
    if(i%60===0){const p={type:'snapshot',state:s};for(const v of [1,2]){const b=Binary.encode(p,v);assert.deepEqual(plain(Binary.decode(b).state.r3),plain(s.r3));if(v===2)most=Math.max(most,b.length);}assert.deepEqual(Binary.decode(Fast.encode(p,2)),Binary.decode(Binary.encode(p,2)));}
    if(s.cars.slice(2).every(c=>c.l>=3))break;}
  assert.ok(opened>42&&opened<68,'opened at '+opened);assert.ok(Math.abs(open-opened-1.1)<.15,'and could be crossed '+(open-opened)+' s later');assert.ok(poured>opened+8&&poured<opened+30,`nitrogen at ${poured}`);assert.ok(most<6500,'largest packet '+most);
  assert.ok(s.cars.slice(2).every(c=>c.l>=3),'all the CPU drivers finish');assert.ok(s.cars.slice(2).some(c=>c.sc>1),'some cut through');
  const warm=steps.slice(300).sort((a,b)=>a-b),mid=warm[warm.length>>1],top=warm.at(-1);assert.ok(top<Math.max(60,mid*80),`the slowest step took ${top.toFixed(0)} ms, the middle one ${mid.toFixed(2)}`);
});
function peer(url){const ws=new WebSocket(url);ws.binaryType='arraybuffer';const dec=Wire.decoder(),messages=[],waiters=[];
  ws.onmessage=e=>{let m=typeof e.data==='string'?JSON.parse(e.data):Binary.decode(e.data);if(m?.type==='snapshot'||m?.type==='snapshot_delta'){m=dec.decode(m);if(!m)return;}if(!m)return;const i=waiters.findIndex(x=>m.type===x.type&&x.fn(m));if(i>=0){const w=waiters.splice(i,1)[0];clearTimeout(w.timer);w.resolve(m);}else{messages.push(m);if(messages.length>800)messages.shift();}};
  ws.onclose=()=>{for(const w of waiters.splice(0)){clearTimeout(w.timer);w.reject(Error('socket closed'));}};
  return {ws,messages,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'})),wait(type,fn=()=>true,timeout=20000){const i=messages.findIndex(x=>x.type===type&&fn(x));if(i>=0)return Promise.resolve(messages.splice(i,1)[0]);return new Promise((resolve,reject)=>{const w={type,fn,resolve,reject,timer:setTimeout(()=>{const i=waiters.indexOf(w);if(i>=0)waiters.splice(i,1);reject(Error('timeout '+type));},timeout)};waiters.push(w);});}};}
test('two real connections see the same magnet and the same ice; who drops out and comes back finds both shortcuts open; an old page is refused',async()=>{
  const before=process.env.TTR_R18_PRIVATE_RELEASE;process.env.TTR_R18_PRIVATE_RELEASE='1';const peers=[],ticket=c=>c.repeat(43);
  const host={admit:async t=>({pilot:t,admission:'a'+t,name:'Synthetic '+t[0],unlockedCars:['scatto','tuono']}),moderationCheck:async()=>({blocked:[]})},svc=createService({allowNoOrigin:true,requireRegistered:true,rankedHost:host,maxActive:1,eliminationEnabled:true,resumeMs:45000});
  const flags={palco3d:1,palco3dGarage:1,palco3dExtraR11:1,palco3dElimination:1,palco3dExtraElimR18:1,palco3dDeskPower:1,palco3dClawSurface:1,palco3dOverdrive:1,palco3dFixedCurbs:1,palco3dRoadReturn:1,powerBalance:1,shield:1,rankPickup:1,clawRange:2,clawPass:2,sharedOverview:1};
  try{await new Promise(r=>svc.server.listen(0,'127.0.0.1',r));const url='ws://127.0.0.1:'+svc.server.address().port+'/ws-r16';
    const connect=async(revision='r46-laboratorio-v1')=>{const p=peer(url);peers.push(p);const h=await p.wait('hello');assert.ok(h.features.includes('r39_garage_v1'));p.send({type:'snapshot_mode',mode:'binary-v2',...flags,privateSceneRevision:revision});return p;};
    const a=await connect(),b=await connect();a.send({type:'create',ticket:ticket('a'),car:0,capacity:4,track});const j=await a.wait('joined');
    const old=await connect('r45-'+'terrazza-v1');old.send({type:'join',ticket:ticket('c'),car:0,code:j.code});assert.match((await old.wait('error')).message,/Versione della sala/);old.ws.close();
    b.send({type:'join',ticket:ticket('b'),car:0,code:j.code});const k=await b.wait('joined');await a.wait('room_state',x=>x.members.length===2);for(const p of [a,b])p.send({type:'ready',ready:true});await a.wait('room_state',x=>x.members.length===2&&x.members.every(m=>m.ready));a.send({type:'start'});
    const [x]=await Promise.all([a.wait('start'),b.wait('start')]);assert.equal(x.palco3d,1);assert.equal('palco3dExtraR11' in x,false);const epoch=(await a.wait('room_state',m=>m.overview?.phase==='waiting')).overview.epoch;for(const p of [a,b])p.send({type:'overview_ready',track,epoch});await Promise.all([a.wait('all_loaded'),b.wait('all_loaded')]);
    const s=await a.wait('snapshot',m=>m.state.tick>0),t=await b.wait('snapshot',m=>m.state.tick===s.state.tick);assert.deepEqual(s.state.r3,t.state.r3);assert.equal(s.state.r3.a,0);
    // naturally driven CPU cars reach lap 2: nothing is placed by hand
    const rising=await a.wait('snapshot',m=>m.state.r3?.m!=null,75000),open=await a.wait('snapshot',m=>m.state.r3?.a===1,12000),same=await b.wait('snapshot',m=>m.state.tick===open.state.tick,12000);
    assert.deepEqual(open.state.r3,same.state.r3);assert.ok(rising.state.cars.some(ending));
    const row=m=>m.state.r3?.o?.find(q=>q[0]===90),poured=await a.wait('snapshot',m=>!!row(m),40000),also=await b.wait('snapshot',m=>m.state.tick===poured.state.tick,12000);assert.deepEqual(row(poured),row(also));
    b.ws.close();await a.wait('player_disconnected');const late=await connect();late.send({type:'resume',code:k.code,token:k.resumeToken});assert.equal((await late.wait('resumed')).running,true);const back=await late.wait('snapshot');assert.equal(back.state.r3.a,1);assert.ok(Math.abs(back.state.r3.m-open.state.r3.m)<1e-3);assert.deepEqual(row(back),row(poured),'and the same ice');
  }finally{for(const p of peers)try{p.ws.close();}catch{}await svc.close();if(before===undefined)delete process.env.TTR_R18_PRIVATE_RELEASE;else process.env.TTR_R18_PRIVATE_RELEASE=before;}
});
const page=read('lab-r22d/js/06-game-legacy.js'),cut=(a,b)=>{const i=page.indexOf(a),j=page.indexOf(b,i);assert.ok(i>=0&&j>i,a);return page.slice(i,j);};
test('the player\'s own car is predicted along the road and over the ice, turntable included; next to the weight, the stir bar and the ends of the tray the server decides',()=>{
  const w=world(),Q=w.TTRCordoli3D[track],src=cut('function onlineUnsafePrediction(','\nfunction onlineCanPredict('),ctx=vm.createContext({props:[],isSeason:()=>true,race:null,Math});const unsafe=vm.runInContext(src+';onlineUnsafePrediction',ctx),D=w.TTRSeason.get(track).track,at=(p,v=0)=>{const q=D.point(p),b=D.tangent(p);return {i:0,x:q.x-Math.sin(b)*v,y:q.y+Math.cos(b)*v,height:0};};
  ctx.race={online3d:w.TTRRegole3D.di({trackId:track},'online')};assert.equal(unsafe(at(.2),[]),false);assert.equal(unsafe({...at(.2),db:true},[]),true);const on=(x,y)=>unsafe({i:0,x,y,height:0},[]);assert.equal(on(Q.strada[0][0],Q.strada[0][1]+40),true,'at the weight');assert.equal(on(Q.ancoretta[0],Q.ancoretta[1]+50),true,'at the stir bar');assert.equal(on(Q.tappi[0][0],Q.tappi[0][1]),true,'at the end of the tray');
  assert.equal(on(Q.vasca[0],Q.vasca[1]),false,'over the ice it is predicted');assert.equal(on(Q.piatto[0],Q.piatto[1]),false,'on the turntable too');let near=0,all=0;for(let p=0;p<1;p+=.002)for(const v of [-70,-35,0,35,70]){all++;if(unsafe(at(p,v),[]))near++;}assert.ok(near/all<.05,'on the road it is almost always predicted: '+near+' of '+all);
  const drift=w.TTRRegole3D.di({trackId:track},'deriva'),[X,Y,r,turn]=Q.piatto;assert.equal(drift(900,900,41.3,{}),null);const push=drift(X+60,Y,0,{});assert.ok(Math.abs(push[0])<1e-9&&push[1]>0&&push[1]<60*turn,'it goes round, not quite as fast as the table');assert.ok(r>90);
});
test('the stir bar is seen by everybody at the time of the player\'s own car, and touches where it is seen',()=>{
  const w=world(),M=w.TTRLaboratorio3D,r={trackId:track,countdown:0,time:30,cars:[],palco:{time:29.85,offset:1},player:{netPoseMs:29200,done:false}},ctx=vm.createContext({Map,Object,Number,race:r,palcoHop:()=>null,window:{}}),view=vm.runInContext(cut('const palcoOra=','\nfunction palcoAttach(')+';palcoView',ctx)(r);
  assert.ok(Math.abs(M.ora(view)-30.2)<1e-9);assert.equal(M.ora({time:12}),12);assert.match(read('assets/palco3d/laboratorio.js'),/race\.mia \?\? race\.time/);const R={ancora:{a:0},suoniGela:[],gela:null,mossa:null,sparsi:[]};M.circuito.ogni(view,R,null,true);assert.ok(Math.abs(R.ancora.a-M.angolo(30.2))<1e-9);
});
// A phone and its server, without a network in between but with its delay: the same race, the phone hears of it `late` seconds later.
function phone(){const {race}=require('./test-fixtures/laboratorio-r46.cjs'),g=race({n:2,car:0,seed:3}),r=g.race;r.countdown=0;r.time=200;const o=r.cars.find(c=>c!==r.player);Object.assign(o,{done:true,x:-9e3});return {g,r,c:r.player,R:r.regole3d,M:g.page.TTRLaboratorio3D,rete:g.page.TTRRegole3D.di(r,'sparsi')};}
test('tubes and stoppers: what the server says of them is small and enough to draw them where they are; who has never touched them hears nothing',()=>{
  const {r,R,rete}=phone();assert.equal(rete.scrive(r),null);Object.assign(R.sparsi[0],{x:1400.4,y:1550.6,a:.523,giro:0,via:true});Object.assign(R.sparsi[2],{x:2300,y:900,a:-1.2,giro:12.34,via:true});const said=plain(rete.scrive(r));assert.deepEqual(said,[[0,1400,1551,52,0],[2,2300,900,-120,1234]]);
  const far=phone();far.c.x=-9e3;const frames=[{ms:1000,rows:said},{ms:1100,rows:[[0,1300,1551,60,0],[1,2000,1000,0,300],said[1]]}];far.rete.legge(far.r,frames,1050);const [a,one,two]=far.R.sparsi;assert.ok(Math.abs(a.x-1350)<1&&a.via);assert.deepEqual([one.x,one.y,one.via],[one.casa[0],one.casa[1],false],'not yet pushed at that time');assert.ok(Math.abs(two.giro-12.34)<1e-9);
  far.rete.legge(far.r,frames,1200);assert.ok(Math.abs(a.x-1300)<1&&one.via);
});
test('the ice: the phone hears when the nitrogen started, freezes at the same moment as the server, and who comes in later does not hear it all over again',()=>{
  const s=phone(),f=phone(),heard=[],SND={sfx:n=>heard.push(n)};f.c.x=-9e3;s.R.mossa=190;s.R.aperto=true;s.M.versa(s.R,s.r.time);const said=plain(s.rete.scrive(s.r));assert.deepEqual(said,[[90,20000,0,0,0]]);assert.equal(f.M.gelata(f.r),false);
  for(let i=0;i<60*4;i++){s.r.time=f.r.time=200+i/60;f.rete.legge(f.r,i>9?[{ms:200000,rows:said}]:[],f.r.time*1000-100);f.M.circuito.ogni(f.r,f.R,SND,true);if(i>9)assert.equal(f.M.gelata(f.r),s.M.gelata(s.r),`step ${i}`);}
  assert.equal(f.M.gelata(f.r),true);assert.deepEqual(heard.filter(n=>n==='azoto'||n==='gelo'),['azoto','gelo']);assert.deepEqual([...f.M.vie.map(v=>!!v.aperta(f.r))],[f.R.aperto,true]);
  const late=phone(),after=[];late.c.x=-9e3;late.r.time=230;late.rete.legge(late.r,[{ms:229900,rows:said}],229900);late.M.circuito.ogni(late.r,late.R,{sfx:n=>after.push(n)},true);assert.equal(late.M.gelata(late.r),true);assert.deepEqual(after,[]);
});
test('the player\'s own push is seen at once, then flows into what the server decided, without a jump',()=>{
  for(const [n,late] of [[0,.12],[0,.3],[1,.2],[2,.3]]){const s=phone(),f=phone(),frames=[],[x,y]=s.R.sparsi[n].casa,D=s.g.page.TTRSeason.get(track).track,K=s.g.page.TTRCore,p=K.nearestTrack({x,y},D.points).p,a=D.tangent(p);let gone=null,jump=0,was=null,apart=0;const start={x:x-Math.cos(a)*130,y:y-Math.sin(a)*130,a,speed:290,p,routeStableP:p,lastP:p};
    Object.assign(s.c,start);for(let i=0;i<60*3;i++){s.g.step(1,{steer:0,gas:true,brake:false});const said=s.rete.scrive(s.r);if(said)frames.push({ms:s.r.time*1000,rows:plain(said)});
      Object.assign(f.r,{time:s.r.time});Object.assign(f.c,{x:s.c.x,y:s.c.y,a:s.c.a,speed:s.c.speed});const heard=frames.filter(q=>q.ms<=(s.r.time-late)*1000);f.rete.legge(f.r,heard,(s.r.time-late-.1)*1000);
      const o=f.R.sparsi[n],q=s.R.sparsi[n],then=frames.findLast(z=>z.ms<=(s.r.time-late-.1)*1000)?.rows.find(z=>z[0]===n);if(o.via&&gone===null)gone=s.r.time-(q.urto??9e9);if(was)jump=Math.max(jump,Math.hypot(o.x-was.x,o.y-was.y));was={x:o.x,y:o.y};if(i>120&&then)apart=Math.max(apart,Math.hypot(o.x-then[1],o.y-then[2]));}
    const where=`${n}, ${late} s late`;assert.ok(gone!==null&&gone<.05,`${where}: seen ${gone} s after`);assert.ok(jump<22,`${where}: a jump of ${jump.toFixed(0)} px in a frame`);assert.ok(apart<12,`${where}: ${apart.toFixed(0)} px from where the server had it`);}
});
test('the server tells of loose things and ice, the page keeps what it hears and draws them each frame',()=>{
  const lab=require('node:fs').readFileSync(require('node:path').join(__dirname,'race/r45-bagno-r11-online-lab.cjs'),'utf8');assert.match(lab,/di\(race,'sparsi'\)\?\.scrive\(race\);if\(loose\)s\.o=loose/);
  assert.match(page,/if\(s\.o\)\{\(q\.loose\?\?=\[\]\)\.push\(\{ms,rows:s\.o\}\)/);assert.match(page,/function onlineRenderEnvironment\(target\)\{\n if\(race\.palco&&target!==null&&race\.regole3d&&!race\.extraR11\)window\.TTRRegole3D\.di\(race,'sparsi'\)\?\.legge\(race,race\.palco\.loose,target\);/);
});
test('steam, cables and rolling stoppers of the old map cross the road neither on the phone nor in a room',()=>{
  const w=world();assert.equal(w.TTRRegole3D.di({trackId:track},'eventi'),false);for(const f of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'])assert.match(read(f),/if\(isSeason\(\)&&!\(race\.regole3d&&window\.TTRRegole3D\.di\(race,'eventi'\)===false\)\)DR\.stepRace\(race,props,dt,SND\);/,f);
});
test('both pages know the new circuit; nobody asks for the old one any more',()=>{
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html']){const h=read(f);for(const n of ['70a-cordoli-laboratorio','70c-attrezzi-gara-3d','70f-laboratorio-3d'])assert.match(h,new RegExp(n+'\\.js\\?v=rc35-r\\d\\d-[\\w-]+'),f+' '+n);assert.ok(h.indexOf('70f-laboratorio-3d')<h.indexOf('70-regole-3d'),f);assert.ok(h.indexOf('70c-attrezzi-gara-3d')<h.indexOf('70f-laboratorio-3d'),f);assert.ok(h.indexOf('70a-cordoli-laboratorio')<h.indexOf('70-regole-3d'),f);assert.ok(h.indexOf('30b-season-rules')<h.indexOf('70c-attrezzi-gara-3d'),f);}
  const stage=read('index.html').match(/<meta name="ttr-palco3d" content="([\w-]+)">/)[1];assert.ok(page.includes("palco3d/palco3d.js?v="+stage+"'"),'one key for the 3D stage');assert.deepEqual([...E.EXTRA_TRACKS].includes(track),false);assert.ok(E.TRACKS.includes(track));
});
test('the page plays what the player\'s own car does: fluid hard and soft, ice, turntable',()=>{
  const w=world(),M=w.TTRLaboratorio3D,Q=w.TTRCordoli3D[track],heard=[],SND={sfx:n=>heard.push(n)},r={time:50,countdown:0,cars:[],regole3d:{mossa:null}},c={x:0,y:0,speed:250,jump:0};const pass=(x,y,o={})=>{r.time+=1;Object.assign(c,{x,y,jump:0,speed:300,seasonBranch:null},o);M.rumori(c,r,SND);};
  pass(Q.fluido[0],Q.fluido[1]);pass(900,900);pass(Q.fluido[0],Q.fluido[1],{speed:150});pass(900,900);pass(Q.vasca[0],Q.vasca[1],{seasonBranch:{s:{wetGlass:true}}});pass(900,900);pass(Q.piatto[0],Q.piatto[1]);pass(Q.piatto[0]+20,Q.piatto[1]);assert.deepEqual(heard,['fluidoDuro','fluidoMolle','ghiaccio','girevole']);
});
