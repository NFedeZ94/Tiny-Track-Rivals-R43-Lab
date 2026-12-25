'use strict';
// Online races in 3D. The server runs the files it sends to the phone (race/r45-palco-engine.cjs), and only when every phone in the room can draw them.
const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const runtime=path.resolve(__dirname,'../../build/runtime'),at=f=>path.join(runtime,f);
const P=require(at('race/r45-palco-engine.cjs')),createPalco=require(at('race/service/palco.cjs')),usual=require(at('race/engine.cjs'));
const {createService}=require(at('race/server.js')),W=require(at('site/lab-r22d/js/snapshot-wire.js')),B=require(at('site/lab-r22d/js/snapshot-binary.js'));
const V=P.VERSION,scripts=P.loadScripts(),make=P.makeFactory(scripts); // throws if the page has changed and an adapter does not fit any more
const pilots=n=>Array.from({length:n},(_,slot)=>({slot,car:0,name:'P'+slot}));
const config=(track,more={})=>({track,capacity:4,members:pilots(2),gridSlots:[0,1,2,3],cpuDifficulty:'hard',career:undefined,elimination:false,...more});
const {browser}=require(at('race/r45-pageless.cjs'));
// The centre of the road, for the two people of the trials: they steer towards a point ahead.
const road=(()=>{const w=browser({w:926,h:428});Object.assign(w,{TTR_PAGELESS:true,__clock:0,__tick:0,performance:{now:()=>0,mark(){},measure(){}}});
  for(const s of scripts)s.runInContext(w);
  const of={'colazione-turbo':[w.TTRCore.trackPoint,w.TTRCore.TRACK_LENGTH],'box-di-biliardo':[w.TTRBoxTrack.point,w.TTRBoxTrack.length],
    'desk-drift':[w.TTRDeskS31.track.point,w.TTRDeskS31.track.length],'bagno-sprint':[w.TTRBathG41.track.point,w.TTRBathG41.track.length]};
  return (track,c,right=0)=>{const [point,length]=of[track],v=Math.max(60,Math.abs(c.s)),p=(c.p+(v*.28+26)/length)%1,m=point(p),n=point((p+.002)%1);
    const way=Math.atan2(n.y-m.y,n.x-m.x),e=Math.atan2(m.y+Math.cos(way)*right-c.y,m.x-Math.sin(way)*right-c.x)-c.a;
    return {steer:Math.max(-1,Math.min(1,Math.atan2(Math.sin(e),Math.cos(e))*2.3)),gas:true,brake:false};};})();

test('each of the four circuits is born closed, waits for the camera, then counts down',()=>{
  for(const track of P.TRACKS){
    const s=make(config(track));let a=s.state();
    assert.deepEqual([a.trackId,a.cars.length,a.r3.v,a.r3.a,a.r3.i,a.countdown],[track,4,V,0,2.8,3],track);assert.equal(a.r3.m,undefined);assert.equal(a.r3.p,undefined);
    s.loaded();s.step(150);const b=s.state();assert.ok(b.r3.i>.2&&b.r3.i<.4,`${track} ${b.r3.i}`);assert.equal(b.countdown,3,track);
    assert.deepEqual(b.cars.map(c=>[c.x,c.y]),a.cars.map(c=>[c.x,c.y]),'nobody moves');
    s.step(30);const c=s.state();assert.equal(c.r3.i,undefined);assert.ok(c.countdown<3&&c.countdown>2.6,`${track} ${c.countdown}`);
    s.step(240);const d=s.state();assert.ok(d.countdown<=0&&d.time>0,track);assert.ok(d.cars.some(q=>q.s>50),'they drive');
  }
});
test('a phone reads the same state as in the usual race, with a few things more',()=>{
  const wanted=usual.makeFactory();
  for(const track of P.TRACKS){
    const mine=make(config(track)),theirs=wanted(config(track));for(const s of [mine,theirs]){s.loaded();s.step(400);}
    const a=mine.state(),b=theirs.state(),kind=v=>v===null?'null':typeof v;
    for(const k of Object.keys(b))assert.equal(kind(a[k]),kind(b[k]),`${track} state.${k}`);
    // What begins with g is about the garden: the phone takes it as zero when it is not there.
    for(const k of Object.keys(b.cars[2]).filter(k=>k[0]!=='g'))
      if(b.cars[2][k]!==null&&a.cars[2][k]!==null)assert.equal(kind(a.cars[2][k]),kind(b.cars[2][k]),`${track} car.${k}`);
    assert.deepEqual(Object.keys(mine).filter(k=>k!=='palco3d').sort(),Object.keys(theirs).sort(),'same calls for the service');
  }
});
test('a whole race: the shortcut opens on lap 2, the last lap has its event, kerbs are told once, everybody gets a result',()=>{
  const track='box-di-biliardo',s=make(config(track));s.loaded();let opened=null,rain=null,last=0,told=0,twice=0,a=s.state(),closed=0;const seen=new Set();
  for(let i=0;i<60*200/6&&!a.finished;i++){for(const slot of [0,1])s.input(slot,road(track,a.cars[slot]));s.step(6);a=s.state();
    if(a.r3.m!==undefined)opened??={at:a.r3.m,laps:Math.max(...a.cars.map(c=>c.l))};else closed+=a.cars.filter(c=>c.bt>0).length;if(a.r3.p!==undefined)rain??=a.r3.p;
    for(const k of a.r3.k||[]){if(seen.has(k[0]))continue;seen.add(k[0]);told++;if(k[0]<=last)twice++;last=k[0];assert.equal(k.length,8);assert.ok(k.every(Number.isFinite),String(k));}}
  assert.ok(a.finished,`t ${a.time}`);assert.equal(opened?.laps,1);assert.equal(closed,0,'nobody goes through before it opens');assert.ok(rain>opened.at);
  assert.equal(twice,0);assert.equal(told,last,'no kerb hit is lost at ten states a second');
  const r=s.results();assert.equal(r.length,4);assert.ok(r.filter(c=>c.done).length>=2);for(const c of r)if(c.done){assert.equal(c.lt.length,3);assert.ok(c.finishTime>40&&c.finishTime<200);}
  const d=s.diagnostics();assert.equal(d.palco3d.versione,V);assert.ok(d.palco3d.conti.strusciate>=0);
});
// Colazione Turbo is the circuit the page starts from: the server took it for ready and raced on a table without the knife and without the ramp (RC12).
test('at breakfast the knife throws whoever crosses its blade over the jam, and the CPU climbs on the bread',()=>{
  const track='colazione-turbo',s=make(config(track));s.loaded();let a=s.state(),jumps=0,sticky=0,bread=0;
  // The blade lies on the inside of the bend: the two pilots brake before it and keep to the right.
  const pilot=c=>c.p>.64&&c.p<.79?{...road(track,c,85),brake:c.p<.735&&c.s>175}:road(track,c);
  for(let i=0;i<60*120/3&&!a.finished;i++){for(const slot of [0,1])s.input(slot,pilot(a.cars[slot]));s.step(3);const b=s.state();
    for(const slot of [0,1]){const c=b.cars[slot],old=a.cars[slot];if(c.j>0&&!(old.j>0)&&c.p>.72&&c.p<.76)jumps++;if(c.jm>0&&!(old.jm>0)&&c.p>.73&&c.p<.79)sticky++;}
    bread+=b.cars.slice(2).filter((c,k)=>c.db&&!a.cars[k+2].db).length;a=b;}
  assert.ok(jumps>=4,`two pilots, three laps: ${jumps} jumps`);assert.ok(sticky<=1,`in the jam ${sticky} times`);assert.ok(bread>=1,'nobody took the shortcut');
});
test('who drops out leaves the wheel to the CPU and takes it back; bad requests are refused',()=>{
  const s=make(config('desk-drift'));s.loaded();s.step(400);const before=s.state().cars[1];s.suspend(1);s.step(180);const alone=s.state().cars[1];
  assert.ok(Math.hypot(alone.x-before.x,alone.y-before.y)>200,'the CPU drives on');s.resume(1);s.leave(0);s.step(60);assert.equal(s.state().cars.length,4);
  for(const more of [{career:{}},{event:{}},{elimination:true}])assert.throws(()=>make(config('desk-drift',more)));
  assert.throws(()=>make(config('garage-grid')));assert.equal(s.item(1).ok,false);
});
test('the 3D engine is used only for plain races where every pilot has asked for it',()=>{
  const said=[],log={error:(...a)=>said.push(a)},engine={VERSION:1,TRACKS:['desk-drift'],makeFactory:()=>c=>{if(c.fail)throw Error('no');return 'palco';}},other=()=>'usual';
  const room=(more={},asked=[1,1])=>({track:'desk-drift',players:new Map(asked.map((palco3d,i)=>[i,{palco3d}])),...more});
  const p=createPalco({enabled:true,engine,log}),go=(r,c={})=>[p.start(r,c,other),r.palco3d,p.told(r)];
  assert.deepEqual(p.feature(),['palco3d_v1']);assert.deepEqual(go(room()),['palco',1,{palco3d:1}]);
  for(const r of [room({},[1,0]),room({},[1,undefined]),room({},[]),room({track:'garage-grid'}),room({ranked:true}),room({event:{}}),room({elimination:true}),
    room({career:{}})])assert.deepEqual(go(r),['usual',0,{}]);
  assert.deepEqual(go(room(),{fail:true}),['usual',0,{}]);assert.equal(said.length,1,'and it is written in the log');
  assert.deepEqual([p.asked({palco3d:1}),p.asked({palco3d:2}),p.asked({palco3d:true}),p.asked({})],[1,0,0,0]);
  const off=createPalco({enabled:false,engine,log});assert.deepEqual(off.feature(),[]);assert.equal(off.start(room(),{},other),'usual');
  const bad=createPalco({enabled:true,engine:{...engine,makeFactory(){throw Error('the page has changed');}},log});
  assert.equal(bad.start(room(),{},other),'usual');assert.deepEqual(bad.feature(),[],'from then on it is not offered any more');
});

// Two real sockets on the real race service.
async function match(asks,track,seconds,then){
  const svc=createService({allowNoOrigin:true}),peers=[];await new Promise(ok=>svc.server.listen(0,'127.0.0.1',ok));
  const url=`ws://127.0.0.1:${svc.server.address().port}/ws-r16`;
  const peer=ask=>{const ws=new WebSocket(url),wire=W.decoder(),got=[],p={states:[],ws,send:d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}))};ws.binaryType='arraybuffer';
    ws.onmessage=e=>{const d=typeof e.data==='string'?JSON.parse(e.data):B.decode(e.data);
      if(d.type==='snapshot'||d.type==='snapshot_delta'){const s=wire.decode(d);if(s)p.states.push(s.state);}else got.push(d);};
    p.wait=async(type,ok=()=>true)=>{for(const end=Date.now()+15000;Date.now()<end;){const i=got.findIndex(d=>d.type===type&&ok(d));if(i>=0)return got.splice(i,1)[0];
      await new Promise(r=>setTimeout(r,10));}throw Error('no '+type+' '+JSON.stringify(got.map(d=>d.type)));};
    p.mode=()=>p.send({type:'snapshot_mode',mode:'binary-v2',...(ask?{palco3d:ask===true?V:ask}:{})});peers.push(p);return p;};
  try{
    const [a,b]=asks.map(peer),hello=await a.wait('hello');await b.wait('hello');a.mode();b.mode();
    a.send({type:'create',name:'A',car:0,capacity:4,track});const {code}=await a.wait('joined');b.send({type:'join',name:'B',car:0,code});await b.wait('joined');
    a.send({type:'ready',ready:true});b.send({type:'ready',ready:true});await a.wait('room_state',d=>d.members.length===2&&d.members.every(m=>m.ready));
    a.send({type:'start',track});const start=await a.wait('start'),other=await b.wait('start');assert.equal(start.palco3d,other.palco3d);
    a.send({type:'loaded',track});b.send({type:'loaded',track});await a.wait('all_loaded');await new Promise(r=>setTimeout(r,seconds*1000));
    if(then)await then(a,b);
    return {features:hello.features,start,states:a.states,health:await (await fetch(`http://127.0.0.1:${svc.server.address().port}/health`)).json()};
  }finally{for(const p of peers)p.ws.close();await svc.close();}
}
test('two phones that can: the start says 3D, the states carry it, the camera has its time before the lights',async()=>{
  const m=await match([true,true],'desk-drift',3.6);assert.ok(m.features.includes('palco3d_v'+V));assert.equal(m.start.palco3d,V);assert.ok(m.states.length>60);
  assert.ok(m.states.every(s=>s.r3?.v===V));assert.ok(m.states[0].r3.i>2.5);const last=m.states.at(-1);assert.equal(last.r3.i,undefined);assert.ok(last.countdown<3);
  assert.equal(m.health.counters.engineErrors,0);
});
test('one of the two goes away after the start: the CPU drives that car and the race goes on for the other',async()=>{
  let before,after;
  const m=await match([true,true],'colazione-turbo',6.2,async(a,b)=>{b.send({type:'leave'});await new Promise(r=>setTimeout(r,300));before=a.states.at(-1);
    await new Promise(r=>setTimeout(r,2500));after=a.states.at(-1);});
  assert.ok(after.time>before.time+2,`${before.time} ${after.time}`);assert.equal(after.finished,false);assert.equal(after.r3.v,V);
  const [p,q]=[before,after].map(s=>s.cars[1]);assert.ok(Math.hypot(q.x-p.x,q.y-p.y)>250,'the car left behind is driven');assert.equal(m.health.counters.engineErrors,0);
});
test('one pilot alone starts a private race only where the server has been told to allow it, never a public one',async()=>{
  for(const [soloPrivate,open,want] of [[undefined,'create','error'],[true,'create','start'],[true,'find_public','error']]){
    const svc=createService({allowNoOrigin:true,...(soloPrivate?{soloPrivate}:{})});await new Promise(ok=>svc.server.listen(0,'127.0.0.1',ok));
    const ws=new WebSocket(`ws://127.0.0.1:${svc.server.address().port}/ws-r16`),send=d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}));let features;
    try{
      const seen=await new Promise((ok,no)=>{setTimeout(()=>no(Error('no answer')),8000);ws.onmessage=e=>{if(typeof e.data!=='string')return;const d=JSON.parse(e.data);
        if(d.type==='hello'){features=d.features;send({type:'snapshot_mode',mode:'binary-v2',palco3d:V});send({type:open,name:'A',car:0,capacity:4,track:'desk-drift'});}
        if(d.type==='joined'){send({type:'ready',ready:true});send({type:'start',track:'desk-drift'});}if(d.type==='start'||d.type==='error')ok(d);};});
      assert.equal(seen.type,want,`${soloPrivate} ${open} ${seen.message}`);assert.equal(features.includes('solo_private_v1'),!!soloPrivate);
      if(want==='start')assert.deepEqual([seen.palco3d,seen.members.length],[V,1]);
    }finally{ws.close();await svc.close();}
  }
});
test('one phone that cannot, or an older page: the whole room races as always',async()=>{
  const m=await match([true,false],'desk-drift',1);assert.equal(m.start.palco3d,undefined);assert.ok(m.states.length>10);assert.ok(m.states.every(s=>s.r3===undefined));
  const flat=await match([true,true],'garage-grid',.6);assert.equal(flat.start.palco3d,undefined);assert.ok(flat.states.every(s=>s.r3===undefined));
  // a phone with the page of the release before does not know the last circuit yet: it answers with an older number, and nobody is left with the wrong road
  const before=await match([V-1,true],'bagno-sprint',.6);assert.equal(before.start.palco3d,undefined);assert.ok(before.states.every(s=>s.r3===undefined));
});
test('the rules on the phone and on the server are one file, and the online page asks for them where they are',()=>{
  const page=fs.readFileSync(at('site/lab-r22d/index.html'),'utf8'),main=fs.readFileSync(at('site/index.html'),'utf8');
  for(const f of ['70a-cordoli-colazione','70a-cordoli-biliardo','16c-desk-drift-s31','17c-bagno-sprint-g41','70a-cordoli-scrivania','70a-cordoli-bagno','70b-suoni-3d',
    '70c-scrivania-3d','70f-bagno-3d','70-regole-3d']){
    const there=main.match(new RegExp(`src="js/${f}\\.js\\?v=([a-z0-9]+)"`));assert.ok(there,f);assert.ok(page.includes(`<script src="../js/${f}.js?v=${there[1]}"></script>`),f);
    assert.ok(!fs.existsSync(at(`site/lab-r22d/js/${f}.js`)),'no second copy: '+f);}
  const stage=f=>fs.readFileSync(at(f),'utf8').match(/palco3d\.js\?v='[^;]*?'(r\d+)'\)|palco3d\.js\?v=(r\d+)'/).slice(1).find(Boolean);
  assert.equal(stage('site/js/06-game-legacy.js'),stage('site/lab-r22d/js/06-game-legacy.js'));
});
