'use strict';
// The 3D view draws the game's own race and adds a few rules of its own: kerbs you feel, a shortcut that opens on lap 2, a time limit off the road.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const {root,shipped}=require('./shipped.cjs');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const CORE='src/shared/core/engine+main+r22d/01-core.js',BOX='src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js',T3='src/client/main/tracks/';
function world(){
  const w=vm.createContext({console});w.window=w;
  for(const f of [CORE,BOX,T3+'70a-cordoli-colazione.js',T3+'70a-cordoli-biliardo.js',T3+'70b-suoni-3d.js',T3+'70-regole-3d.js'])vm.runInContext(read(f),w,{filename:f});
  return {K:w.TTRCore,B:w.TTRBoxTrack,R:w.TTRRegole3D,S:w.TTRSuoni3D,D:w.TTRCordoli3D['colazione-turbo'],F:w.TTRCordoli3D['box-di-biliardo']};
}
const {K,B,R,S,D,F}=world();
const car=o=>({id:0,x:0,y:0,a:0,speed:300,jump:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:27,length:41,profile:{id:'scatto'},...o});
function race(cars,props=[],trackId='colazione-turbo',more={}){const r={trackId,time:10,cars,player:cars[0],recoveryHistory:[],...more};r.regole3d=R.crea(r,props);return r;}
const plain=x=>JSON.parse(JSON.stringify(x));
// Runs the rules step by step and writes down what is heard and when.
function open(r,seconds){const heard=[],from=r.time;for(let i=0;i<=seconds*60;i++){r.time=from+i/60;R.passo(r,{sfx:n=>heard.push([n,+(r.time-from).toFixed(2)])});}return heard;}

test('two tracks have the 3D rules, the others are left alone',()=>{
  assert.equal(R.supportato('colazione-turbo'),true);assert.equal(R.supportato('box-di-biliardo'),true);
  for(const id of ['desk-drift','bagno-sprint','lab-finale'])assert.equal(R.supportato(id),false,id);
  assert.equal(R.crea({trackId:'desk-drift'},[]),null);
});
test('the kerbs of the rule are the ones the scene draws, and the shipped scene comes from these sources',()=>{
  const out=execFileSync(process.execPath,[path.join(root,'palco3d/strumenti/cordoli.mjs'),'--controlla'],{encoding:'utf8'});
  assert.match(out,/cordoli allineati: Colazione Turbo, .* (7[6-9]|8[0-4]) cereali su cento/);assert.match(out,/cordoli allineati: Box di Biliardo, .* (7[8-9]|8[0-2]) fiches su cento/);
  const stamp=execFileSync(process.execPath,[path.join(root,'palco3d/strumenti/impronta.mjs')],{encoding:'utf8'}).trim();
  assert.match(stamp,/^[0-9a-f]{64}$/);
  assert.ok(read('assets/main/palco3d/palco3d.js').slice(0,200).includes(stamp),'rebuild: palco3d/strumenti/costruisci.sh');
});
test('the kerbs are single pieces with room between them: a car fits through',()=>{
  // The owner found the first ones too full to be crossed: 288 pieces almost touching each other.
  for(const [name,d,length] of [['breakfast',D,K.TRACK_LENGTH],['billiards',F,B.length]]){
    const near=d.pezzi.map((q,i)=>Math.min(...d.pezzi.map((o,j)=>i===j?1e9:Math.hypot(o[0]-q[0],o[1]-q[1])))).sort((a,b)=>a-b);
    assert.ok(near[0]>38,name+' closest '+near[0]);assert.ok(near[near.length>>1]>60,name+' median '+near[near.length>>1]);
    assert.ok(2*length/d.pezzi.length>70,name+' one piece every '+2*length/d.pezzi.length);}
});
test('no kerb stands on the road or on the line inside the orange',()=>{
  const far=(d,q)=>Math.min(...d.pezzi.map(o=>Math.hypot(o[0]-q.x,o[1]-q.y)));
  for(let i=0;i<400;i++){assert.ok(far(D,K.trackPoint(i/400))>45,`breakfast ${i/400}`);assert.ok(far(F,B.point(i/400))>75,`billiards ${i/400}: ${far(F,B.point(i/400))}`);}
  const inside=[{x:1440,y:505},{x:1410,y:426},{x:1370,y:362},{x:1330,y:335},{x:1290,y:320},{x:1225,y:315}];
  for(const q of inside)assert.ok(far(D,q)>45,`orange ${q.x},${q.y}: ${far(D,q)}`);
});
test('breakfast: the solid objects are the ones of the scene; ramp, knife and orange slice stay',()=>{
  const props=[{type:'knife'},{type:'cereal'},{type:'ramp'},{type:'orange_bump'},{type:'mug'}],r=race([car()],props);
  assert.deepEqual(props.slice(0,3).map(o=>o.type),['knife','ramp','orange_bump']);
  assert.equal(props.filter(o=>o.type==='palco-3d').length,D.oggetti.length);assert.equal(props.length,3+D.oggetti.length+D.cancello.length);
  assert.ok(r.regole3d.cancello.every(o=>o.solid));
});
test('breakfast: the shortcut opens when the toast lands, half way through lap 2, and it can be heard',()=>{
  const lead=car({id:1}),r=race([car(),lead]),step=()=>R.passo(r,null);
  lead.p=.7;step();assert.equal(r.regole3d.mossa,null,'lap 1');
  lead.lapsCompleted=1;lead.p=.95;step();assert.equal(r.regole3d.mossa,null,'just over the line');
  assert.ok(D.porta.length>2,'the edge of the road goes on in front of the shortcut');assert.ok(D.porta.every(n=>r.regole3d.via[n]<r.time));
  lead.p=.5;const heard=open(r,1.4);assert.equal(r.regole3d.mossa,10);assert.equal(r.regole3d.aperto,false,'still in the air');
  assert.deepEqual(heard,[['tostapane',0]]);assert.ok(r.regole3d.cancello.every(o=>o.solid),'the juice box is a wall without the toast');
  r.time=10+r.regole3d.durata+.01;R.passo(r,{sfx:n=>heard.push([n])});assert.deepEqual(heard[1],['fetta']);
  assert.equal(r.regole3d.aperto,true);assert.ok(r.regole3d.cancello.every(o=>!o.solid));assert.ok(D.porta.every(n=>r.regole3d.via[n]>1e6),'blown away for good');
});
test('billiards: a ball covers the golden pocket on lap 1 and is potted, with its noise, when the leader starts lap 2',()=>{
  const lead=car({id:1}),mine=[{type:'box-ball',n:9,movable:true}],props=[...mine,{type:'box-proxy'}],r=race([car(),lead],props,'box-di-biliardo',{boxBalls:mine.slice()});
  const [ball,white]=r.regole3d.cancello,A=B.entryPocket;assert.equal(props.length,4,'nothing of the game is taken away');
  const d=Math.hypot(ball.x-A.x,ball.y-A.y);assert.ok(d>A.rimR&&d<A.rimR+8,'it stands on the very edge: '+d);
  // A car is at least 13 pixels from its centre to its side: neither along the cushions nor over the ball can it reach the pocket.
  for(const q of [{x:2404,y:161},{x:2404,y:230},{x:2330,y:161},{x:2370,y:161},{x:2404,y:190}])assert.ok(Math.hypot(ball.x-q.x,ball.y-q.y)<ball.r+13||Math.hypot(A.x-q.x,A.y-q.y)>A.triggerR,JSON.stringify(q));
  assert.ok(B.nearest(ball).distance>ball.r+30,'the middle of the road stays free');assert.ok(B.nearest(white).distance>B.laneHalf+white.r,'the white waits off the road');
  assert.ok(r.boxBalls.some(o=>o.finta&&o.movable&&o.x===ball.x),'the CPU steers around it');
  lead.p=.99;assert.deepEqual(open(r,3),[]);assert.equal(r.regole3d.aperto,false,'all of lap 1');
  lead.lapsCompleted=1;lead.p=.001;const heard=open(r,1.45);assert.deepEqual(heard.map(h=>h[0]),['stecca','biglie','buca']);
  for(const [i,t] of [.7,1.25,1.42].entries())assert.ok(heard[i][1]>=t-.005&&heard[i][1]<t+1/60+.005,heard[i].join());
  assert.ok(ball.solid&&!white.solid,'the white is in the air');assert.equal(r.regole3d.aperto,false);
  open(r,.1);assert.equal(r.regole3d.aperto,true);assert.ok(!ball.solid&&ball.pocketed);assert.ok(r.boxBalls.filter(o=>o.finta).every(o=>o.pocketed),'the CPU too');
  open(r,1);assert.equal(white.solid,true,'back in its place');
});
test('billiards: the CPU does not try the pocket while it is closed',()=>{
  const w=vm.createContext({console,Math:Object.assign(Object.create(Math),{random:()=>0})});w.window=w;
  for(const f of [CORE,BOX,'src/shared/core/engine+main+r22d/15b-box-biliardo-rules.js'])vm.runInContext(read(f),w,{filename:f});
  const line=read('src/client/main/ai/07c-race-driver-logic.js').split('\n').find(l=>l.includes('box-di-biliardo')&&l.includes('regole3d'));
  const asks=aperto=>{const p=w.TTRBoxTrack.entry-.04,q=w.TTRBoxTrack.point(p),c={...q,p,routeStableP:p,lapsCompleted:0,aiPersonality:'aggressive'},o={trackId:'box-di-biliardo',cars:[c],regole3d:{aperto}};
    vm.runInNewContext(line,{race:o,c});return w.TTRBoxRules.cpuTarget(c,o,{pace:1,shortcut:1},'road');};
  assert.equal(asks(false),'road');assert.equal(asks(true).id,'A','open, it goes for it');
});
test('billiards: scene and rule use the same times, and the ones of the game for the pocket',async()=>{
  globalThis.window=globalThis;for(const f of [CORE,BOX])vm.runInThisContext(read(f),{filename:f});
  const {COLPO}=await import(path.join(root,'palco3d/box-di-biliardo/pista.js')),rule=read(T3+'70-regole-3d.js'),n=v=>String(v).replace(/^0/,'');
  assert.ok(rule.includes(`suoni: [[${n(COLPO.stecca)}, 'stecca'], [${n(COLPO.tocco)}, 'biglie'], [${n(COLPO.cade)}, 'buca']], volo: [${n(COLPO.stecca)}, ${n(COLPO.torna)}]`));
  assert.ok(rule.includes(`durata: ${n(COLPO.fine)}, suoni: [[${n(COLPO.stecca)}`));
  assert.match(read('palco3d/box-di-biliardo/stato.js'),/CADE = \.38, SALTA = \.8,/);assert.match(read('src/shared/core/engine+main+r22d/15b-box-biliardo-rules.js'),/exitDuration=\.8,entryDuration=\.38/);
});
test('every sound the rules ask for exists, is made of numbers and never touches the dice of the race',()=>{
  const asked=[...read(T3+'70-regole-3d.js').matchAll(/(?:suoni: \[(.*?)\]\]|cordolo: \[(.*?)\]|sfx\('(\w+)'\))/g)].flatMap(m=>[...m[0].matchAll(/'(\w+)'/g)].map(q=>q[1]));
  assert.ok(asked.length>=9,asked.join());for(const n of asked)assert.ok(S.ha(n),n);
  for(const n of S.nomi){const b=S.onda(n,22050);let top=0;for(const v of b){assert.ok(Number.isFinite(v),n);top=Math.max(top,Math.abs(v));}assert.ok(top>.2&&top<=1.0001,n+' '+top);assert.ok(Math.abs(b.at(-1))<.01,n+' ends in silence');}
  const loud=n=>Math.max(...S.onda(n,22050).map(Math.abs));assert.ok(loud('buca')>.95&&loud('fiches')<.6,'the pocket is heard over everything else');
  assert.doesNotMatch(read(T3+'70b-suoni-3d.js'),/Math\.random/);assert.match(read('src/shared/audio/main+r22d/05-audio.js'),/if\(root\.TTRSuoni3D\?\.ha\(kind\)\)return root\.TTRSuoni3D\.suona\(kind,ctx,fxBus,at\);/);
});
// A straight piece of kerb: the car is put next to it, along or against its normal.
const piece=30,[px,py,nx,ny]=D.pezzi[piece],along=Math.atan2(nx,-ny),out=Math.atan2(ny,nx);
test('grazing a kerb leads back and slows a little; the piece stays',()=>{
  const c=car({x:px,y:py,a:along+.1*Math.sign(Math.cos(along+Math.PI/2-out)),speed:300}),r=race([c]);
  R.cordolo(c,r,null);assert.equal(c.speed,300);assert.ok(c.dynamicSlowFactor===.94&&c.dynamicSlowTime>0);
  assert.equal(r.regole3d.via[piece],-1);assert.ok(r.regole3d.conti.strusciate>=1);
  const hits=r.regole3d.conti.strusciate;r.time+=1/60;R.cordolo(c,r,null);assert.equal(r.regole3d.conti.strusciate,hits,'one hit per contact');
});
test('the push of a kerb always points back to where the car came from, for every piece and from both sides',()=>{
  for(const [id,d] of [['colazione-turbo',D],['box-di-biliardo',F]])for(const [i,q] of d.pezzi.entries())for(const side of [1,-1]){
    const n=Math.atan2(q[3],q[2]),a=n+Math.PI/2-.12*side,c=car({x:q[0],y:q[1],a,speed:300}),r=race([c],[],id);
    // Only this piece: its neighbours would add their own push.
    r.regole3d.via.fill(1e9);r.regole3d.via[i]=-1;R.cordolo(c,r,null);
    const out=(c.hitVX*q[2]+c.hitVY*q[3])/100,sideways=(c.hitVY*q[2]-c.hitVX*q[3])/100;
    assert.ok(out*side<-20,`${id} piece ${i}: ${out}`);assert.ok(Math.abs(sideways)<1,`${id} piece ${i} sideways ${sideways}`);}
});
test('driving over a kerb is easy: at an angle of ten degrees it is crossed, almost no speed is lost and the piece is gone for six seconds',()=>{
  const c=car({x:px,y:py,a:out,speed:300}),r=race([c]),sounds=[];
  R.cordolo(c,r,{sfx:n=>sounds.push(n)});
  assert.ok(c.speed<300&&c.speed>290,c.speed);assert.equal(c.hitVX,undefined);assert.equal(c.dynamicSlowFactor,.88);assert.ok(c.dynamicSlowTime<=.2);assert.ok(Math.abs(c.hitYaw)>0);
  const flat=car({x:px,y:py,a:along+10/57.3*Math.sign(Math.cos(along+Math.PI/2-out)),speed:300}),r2=race([flat]);R.cordolo(flat,r2,null);assert.ok(r2.regole3d.conti.scavalcate>=1,'ten degrees');
  assert.equal(r.regole3d.via[piece],10+R.VIA);assert.equal(sounds.length,1);assert.ok(r.regole3d.colpi.some(e=>e.pezzo===piece&&!e.struscia));
  const again=car({id:1,x:px,y:py,a:out,speed:300}),before=r.regole3d.conti.scavalcate;r.cars.push(again);r.time=10+R.VIA-.1;
  R.cordolo(again,r,null);assert.ok(!r.regole3d.colpi.slice(before).some(e=>e.pezzo===piece&&e.auto===1),'nothing there yet');
  r.time=10+R.VIA+.1;again.tocca3d=null;R.cordolo(again,r,null);assert.ok(r.regole3d.colpi.some(e=>e.pezzo===piece&&e.auto===1),'back in place');
});
test('cars in the air, on the juice box, just back on the road or finished do not feel the kerbs',()=>{
  for(const o of [{jump:.4},{onBridge:true},{respawnGrace:1},{done:true},{tableFalling:1}]){
    const c=car({x:px,y:py,a:out,...o}),r=race([c]);R.cordolo(c,r,null);assert.deepEqual(plain(r.regole3d.conti),{strusciate:0,scavalcate:0,fuori:0,bordo:0});}
});
test('three seconds to come back on the road, one when far away; no limit on legal lines',()=>{
  const wait=(near,o={})=>{const c=car(o),r=race([c]);let t=0;while(t<600&&!R.fuori(c,near,1/60,r))t++;return t/60;};
  assert.ok(Math.abs(wait({distance:200})-3)<.05);assert.ok(Math.abs(wait({distance:300})-1)<.05);
  assert.equal(wait({distance:140}),10,'on the road');assert.equal(wait({distance:200,orangeLine:true}),10,'inside the orange');
  assert.equal(wait({distance:200},{onBridge:true}),10);assert.equal(wait({distance:200},{jump:1}),10);
  const c=car(),r=race([c]);for(let i=0;i<170;i++)R.fuori(c,{distance:200},1/60,r);R.fuori(c,{distance:100},1/60,r);
  for(let i=0;i<170;i++)assert.equal(R.fuori(c,{distance:200},1/60,r),false,'coming back resets the clock');
});
test('a restart close to the finish line goes back far enough for the lap to count',()=>{
  const at=(p,flags)=>{const q=K.trackPoint(p),c=car({x:q.x,y:q.y,a:K.tangent(p),p,flags,lastValidPosition:{p,laps:1}});return [R.ripartita(c,{trackId:'colazione-turbo'}),c];};
  const [moved,c]=at(.983,[true,true,true]),left=(1-c.p)*K.TRACK_LENGTH;
  assert.equal(moved,true);assert.ok(Math.abs(left-R.RINCORSA)<1);assert.ok(Math.hypot(c.x-K.trackPoint(c.p).x,c.y-K.trackPoint(c.p).y)<1e-6);
  assert.deepEqual([c.lastP,c.routeStableP,c.lastCheckpoint,c.lastValidPosition.p,c.lastValidPosition.laps],[c.p,c.p,c.p,c.p,1]);
  // 1.1 s of protection from a restart at 46 px/s, flat out, for the fastest car
  const top=Math.max(...K.profiles.map(q=>K.ttrCalibratedProfile(q).max));assert.ok(R.RINCORSA>top*1.1*.85,'fastest '+top);
  assert.equal(at(.9,[true,true,true])[0],false);assert.equal(at(.983,[true,true,false])[0],false,'the lap would not count anyway');
  const q=B.point(.98),b=car({...q,p:.98,flags:[true,true,true,true]});assert.equal(R.ripartita(b,{trackId:'box-di-biliardo'}),true);
  assert.ok(Math.abs((1-b.p)*B.length-R.RINCORSA)<1);assert.ok(Math.hypot(b.x-B.point(b.p).x,b.y-B.point(b.p).y)<1e-6,'on the road of the billiard table');
});
test('the edge of the table is the hem of the 3D cloth; on the billiard table the cushions stop the cars',()=>{
  const oltre=(q,trackId='colazione-turbo')=>R.oltre(q,{trackId});assert.equal(oltre({x:-500,y:-500},'box-di-biliardo'),false);
  for(const q of [{x:-61,y:500},{x:2301,y:500},{x:900,y:-231},{x:900,y:1501}])assert.equal(oltre(q),true);
  for(const q of [{x:-59,y:500},{x:2299,y:500},{x:900,y:-229},{x:900,y:1499}])assert.equal(oltre(q),false);
});
test('quick races on the tracks that have it are in 3D, with nothing to choose; cups, training and the other modes are not',()=>{
  assert.doesNotMatch(read('src/client/main/public/index.html'),/id="vista/);assert.doesNotMatch(read('src/client/main/core/06-game-legacy/11-track-selection-and-race-configuration.jsfrag'),/vista/);
  const wanted=o=>{const s={TTRModeConfigs:{race:{racers:'4'}},r28Cup:null,r24Training:null,selectedTrackId:'colazione-turbo',window:{TTRRegole3D:R},...o};
    const text=read('src/client/main/core/06-game-legacy/07-results-loading.jsfrag'),a=text.indexOf('const ttrVista3DWanted=')+'const ttrVista3DWanted='.length;
    return vm.runInNewContext('('+text.slice(a,text.indexOf(';\n',a))+')',s);};
  assert.equal(wanted({})('race'),true);for(const m of ['career','trial','elimination','online'])assert.equal(wanted({})(m),false,m);
  assert.equal(wanted({r28Cup:{}})('race'),false);assert.equal(wanted({r24Training:{}})('race'),false);
  assert.equal(wanted({selectedTrackId:'box-di-biliardo'})('race'),true);assert.equal(wanted({selectedTrackId:'desk-drift'})('race'),false);
  assert.equal(wanted({TTRModeConfigs:{race:{vista:'2d'}}})('race'),false,'only tests ask for 2D');
});
test('the real server hands out every file of the 3D stage, and the offline copy has them too',async()=>{
  // The first build was refused by the server: it answers 404 to every file type it does not know, and .bin was one of them.
  const http=require('node:http'),{staticHandler}=require('../src/runtime-root/r45-real-play-static.cjs');
  const map=JSON.parse(read('config/runtime-map.json')).files,mine=map.filter(e=>/^site\/(assets\/palco3d\/|js\/70)/.test(e.target));
  assert.equal(mine.length,26);assert.ok(mine.some(e=>e.target.endsWith('LICENZA-three.txt')),'three.js is MIT: its notice travels with it');assert.equal(mine.filter(e=>e.target.endsWith('.bin')).length,20);
  const serve=staticHandler(path.join(root,'assets/main')),server=http.createServer((q,r)=>{if(!serve(q,r)){r.writeHead(404);r.end();}});
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  try{
    for(const e of mine.filter(e=>e.source.startsWith('assets/main/'))){
      const r=await fetch(`http://127.0.0.1:${server.address().port}/${e.source.slice('assets/main/'.length)}?v=r1`),b=Buffer.from(await r.arrayBuffer());
      assert.equal(r.status,200,e.target);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),e.sha256,e.target);
      if(e.target.endsWith('.bin'))assert.equal(b.toString('latin1',0,4),'TTR3',e.target);}
  }finally{server.close();}
  const offline=new Map(JSON.parse(read('src/client/main/public/r33-offline-manifest.json')).files.map(f=>[f.path,f.sha256]));
  for(const e of mine)assert.equal(offline.get(e.target.slice(5)),e.sha256,e.target);
});
test('every car of the garage has its 3D model',()=>{
  const have=new Set(fs.readdirSync(path.join(root,'assets/main/palco3d/auto')).map(f=>f.replace('.bin','')));
  for(const q of K.profiles)assert.ok(have.has(q.id),q.id);
});
test('a 3D file that never arrives does not hold the race back, and the next race asks for it again',async()=>{
  const scripts=[],timers=[],ctx={window:{},Error,Promise,document:{querySelector:()=>null,createElement:()=>({remove(){this.gone=true;}}),
    head:{append:s=>scripts.push(s)}},setTimeout:(f,ms,...a)=>timers.push({f,ms,a}),clearTimeout:n=>{if(timers[n-1])timers[n-1].off=true;}};
  vm.createContext(ctx);vm.runInContext('let ttrPalcoScript=null;'+shipped('main','07-results-loading','ttrPalcoLoad')+';globalThis.load=ttrPalcoLoad;',ctx);
  const first=ctx.load();assert.equal(ctx.load(),first,'one request at a time');assert.equal(timers[0].ms,20000);
  timers[0].f(...timers[0].a);await assert.rejects(first,/timeout/);assert.equal(scripts[0].gone,true);
  const second=ctx.load();assert.notEqual(second,first);ctx.window.TTRPalco3D={ok:1};scripts[1].onload();
  assert.deepEqual(await second,{ok:1});assert.equal(timers[1].off,true);assert.equal(ctx.load(),second,'kept once loaded');
});
test('without the 3D rules the race code takes the old path',()=>{
  const sim=read('src/client/main/core/06-game-legacy/10-simulation-and-track-catalog.jsfrag');
  for(const line of sim.split('\n').filter(l=>l.includes('TTRRegole3D')))assert.match(line,/if\(race\.regole3d/,line.slice(0,80));
  assert.match(shipped('main','09-driver-input-and-race-adapters','startTableFall'),/if\(race\?\.regole3d\)/);assert.match(read('src/client/main/core/06-game-legacy/13-race-rendering.jsfrag'),/filter\(o=>!o\.finta\)/);
  const ai=read('src/client/main/ai/07c-race-driver-logic.js');assert.equal((ai.match(/race\.regole3d&&!race\.regole3d\.aperto/g)||[]).length,2);assert.equal((ai.match(/regole3d/g)||[]).length,4,'only the closed shortcuts');
});
