'use strict';
// The 3D view draws the game's own race and adds a few rules of its own: kerbs you feel, a shortcut that opens on lap 2, a time limit off the road.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const {root,shipped}=require('./shipped.cjs');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
function world(){
  const w=vm.createContext({console});w.window=w;
  for(const f of ['src/shared/core/engine+main+r22d/01-core.js','src/client/main/tracks/70a-cordoli-colazione.js','src/client/main/tracks/70-regole-3d.js'])
    vm.runInContext(read(f),w,{filename:f});
  return {K:w.TTRCore,R:w.TTRRegole3D,D:w.TTRCordoli3D['colazione-turbo']};
}
const {K,R,D}=world();
const car=o=>({id:0,x:0,y:0,a:0,speed:300,jump:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:27,length:41,profile:{id:'scatto'},...o});
function race(cars,props=[]){const r={trackId:'colazione-turbo',time:10,cars,player:cars[0],recoveryHistory:[]};r.regole3d=R.crea(r,props);return r;}
const plain=x=>JSON.parse(JSON.stringify(x));

test('only Colazione Turbo has the 3D rules',()=>{
  assert.equal(R.supportato('colazione-turbo'),true);assert.equal(R.supportato('box-di-biliardo'),false);
  assert.equal(R.crea({trackId:'desk-drift'},[]),null);
});
test('the kerbs of the rule are the ones the scene draws, and the shipped scene comes from these sources',()=>{
  const out=execFileSync(process.execPath,[path.join(root,'palco3d/strumenti/cordoli.mjs'),'--controlla'],{encoding:'utf8'});
  assert.match(out,/cordoli allineati/);assert.match(out,/80 cereali su cento/);
  const stamp=execFileSync(process.execPath,[path.join(root,'palco3d/strumenti/impronta.mjs')],{encoding:'utf8'}).trim();
  assert.match(stamp,/^[0-9a-f]{64}$/);
  assert.ok(read('assets/main/palco3d/palco3d.js').slice(0,200).includes(stamp),'rebuild: palco3d/strumenti/costruisci.sh');
});
test('no kerb stands on the road or on the line inside the orange',()=>{
  const far=(x,y)=>Math.min(...D.pezzi.map(q=>Math.hypot(q[0]-x,q[1]-y)));
  for(let i=0;i<400;i++){const q=K.trackPoint(i/400);assert.ok(far(q.x,q.y)>45,`road ${i/400}: ${far(q.x,q.y)}`);}
  const inside=[{x:1440,y:505},{x:1410,y:426},{x:1370,y:362},{x:1330,y:335},{x:1290,y:320},{x:1225,y:315}];
  for(const q of inside)assert.ok(far(q.x,q.y)>45,`orange ${q.x},${q.y}: ${far(q.x,q.y)}`);
});
test('the solid objects are the ones of the scene; ramp, knife and orange slice stay',()=>{
  const props=[{type:'knife'},{type:'cereal'},{type:'ramp'},{type:'orange_bump'},{type:'mug'}],r=race([car()],props);
  assert.deepEqual(props.slice(0,3).map(o=>o.type),['knife','ramp','orange_bump']);
  assert.equal(props.filter(o=>o.type==='palco-3d').length,D.oggetti.length);assert.equal(props.length,3+D.oggetti.length+D.cancello.length);
  assert.ok(r.regole3d.crostini.every(o=>o.solid));
});
test('the shortcut opens when the toast lands, half way through lap 2',()=>{
  const lead=car({id:1}),r=race([car(),lead]),step=()=>R.passo(r);
  lead.p=.7;step();assert.equal(r.regole3d.pane,null,'lap 1');
  lead.lapsCompleted=1;lead.p=.95;step();assert.equal(r.regole3d.pane,null,'just over the line');
  lead.p=.5;step();assert.equal(r.regole3d.pane,10);assert.equal(r.regole3d.aperto,false);
  r.time=10+R.VOLO-.01;step();assert.equal(r.regole3d.aperto,false,'still in the air');
  r.time=10+R.VOLO+.01;step();assert.equal(r.regole3d.aperto,true);assert.ok(r.regole3d.crostini.every(o=>!o.solid));
});
// A straight piece of kerb: the car is put next to it, along or against its normal.
const piece=30,[px,py,nx,ny]=D.pezzi[piece],along=Math.atan2(nx,-ny),out=Math.atan2(ny,nx);
test('grazing a kerb pushes back and slows a little; the piece stays',()=>{
  const c=car({x:px,y:py,a:along+.1*Math.sign(Math.cos(along+Math.PI/2-out)),speed:300}),r=race([c]);
  R.cordolo(c,r,null);assert.equal(c.speed,300);assert.ok(c.dynamicSlowFactor===.9&&c.dynamicSlowTime>0);
  assert.equal(r.regole3d.via[piece],-1);assert.ok(r.regole3d.conti.strusciate>=1);
  const hits=r.regole3d.conti.strusciate;r.time+=1/60;R.cordolo(c,r,null);assert.equal(r.regole3d.conti.strusciate,hits,'one hit per contact');
});
test('the push of a kerb always points back to where the car came from, for every piece and from both sides',()=>{
  for(const [i,q] of D.pezzi.entries())for(const side of [1,-1]){
    const n=Math.atan2(q[3],q[2]),a=n+Math.PI/2-.12*side,c=car({x:q[0],y:q[1],a,speed:300}),r=race([c]);
    // Only this piece: its neighbours would add their own push.
    r.regole3d.via.fill(1e9);r.regole3d.via[i]=-1;R.cordolo(c,r,null);
    const out=(c.hitVX*q[2]+c.hitVY*q[3])/100,sideways=(c.hitVY*q[2]-c.hitVX*q[3])/100;
    assert.ok(out*side<-20,`piece ${i}: ${out}`);assert.ok(Math.abs(sideways)<1,`piece ${i} sideways ${sideways}`);}
});
test('driving straight over a kerb is possible: it costs speed and the piece is gone for six seconds',()=>{
  const c=car({x:px,y:py,a:out,speed:300}),r=race([c]),sounds=[];
  R.cordolo(c,r,{sfx:n=>sounds.push(n)});
  assert.ok(c.speed<300&&c.speed>250,c.speed);assert.equal(c.hitVX,undefined);assert.equal(c.dynamicSlowFactor,.76);assert.ok(Math.abs(c.hitYaw)>0);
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
  const at=(p,flags)=>{const q=K.trackPoint(p),c=car({x:q.x,y:q.y,a:K.tangent(p),p,flags,lastValidPosition:{p,laps:1}});return [R.ripartita(c),c];};
  const [moved,c]=at(.983,[true,true,true]),left=(1-c.p)*K.TRACK_LENGTH;
  assert.equal(moved,true);assert.ok(Math.abs(left-R.RINCORSA)<1);assert.ok(Math.hypot(c.x-K.trackPoint(c.p).x,c.y-K.trackPoint(c.p).y)<1e-6);
  assert.deepEqual([c.lastP,c.routeStableP,c.lastCheckpoint,c.lastValidPosition.p,c.lastValidPosition.laps],[c.p,c.p,c.p,c.p,1]);
  // 1.1 s of protection from a restart at 46 px/s, flat out, for the fastest car
  const top=Math.max(...K.profiles.map(q=>K.ttrCalibratedProfile(q).max));assert.ok(R.RINCORSA>top*1.1*.85,'fastest '+top);
  assert.equal(at(.9,[true,true,true])[0],false);assert.equal(at(.983,[true,true,false])[0],false,'the lap would not count anyway');
});
test('the edge of the table is the hem of the 3D cloth',()=>{
  for(const q of [{x:-61,y:500},{x:2301,y:500},{x:900,y:-231},{x:900,y:1501}])assert.equal(R.oltre(q),true);
  for(const q of [{x:-59,y:500},{x:2299,y:500},{x:900,y:-229},{x:900,y:1499}])assert.equal(R.oltre(q),false);
});
test('the 3D view is asked for only in quick races, on tracks that have it, outside cups and training',()=>{
  const wanted=o=>{const s={TTRModeConfigs:{race:{vista:'3d'}},r28Cup:null,r24Training:null,selectedTrackId:'colazione-turbo',window:{TTRRegole3D:R},...o};
    const text=read('src/client/main/core/06-game-legacy/07-results-loading.jsfrag'),a=text.indexOf('const ttrVista3DWanted=')+'const ttrVista3DWanted='.length;
    return vm.runInNewContext('('+text.slice(a,text.indexOf(';\n',a))+')',s);};
  assert.equal(wanted({})('race'),true);for(const m of ['career','trial','elimination','online'])assert.equal(wanted({})(m),false,m);
  assert.equal(wanted({r28Cup:{}})('race'),false);assert.equal(wanted({r24Training:{}})('race'),false);
  assert.equal(wanted({selectedTrackId:'desk-drift'})('race'),false);assert.equal(wanted({TTRModeConfigs:{race:{vista:'2d'}}})('race'),false);
});
test('the real server hands out every file of the 3D stage, and the offline copy has them too',async()=>{
  // The first build was refused by the server: it answers 404 to every file type it does not know, and .bin was one of them.
  const http=require('node:http'),{staticHandler}=require('../src/runtime-root/r45-real-play-static.cjs');
  const map=JSON.parse(read('config/runtime-map.json')).files,mine=map.filter(e=>/^site\/(assets\/palco3d\/|js\/70)/.test(e.target));
  assert.equal(mine.length,24);assert.ok(mine.some(e=>e.target.endsWith('LICENZA-three.txt')),'three.js is MIT: its notice travels with it');assert.equal(mine.filter(e=>e.target.endsWith('.bin')).length,20);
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
  assert.match(shipped('main','09-driver-input-and-race-adapters','startTableFall'),/if\(race\?\.regole3d\)/);
  const ai=read('src/client/main/ai/07c-race-driver-logic.js');assert.equal((ai.match(/regole3d/g)||[]).length,2,'only the closed shortcut');
});
