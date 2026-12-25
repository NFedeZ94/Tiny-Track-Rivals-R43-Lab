'use strict';
// Exercise the actual ordinary race entry points in both server engines and the
// embedded client's initRace. VM browser fakes only DOM/audio/canvas; the scripts
// and authoritative pickup geometry, collision and timers are the shipped ones.
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const E2=require('./race/engine.cjs'),E3=require('./race/r45-palco-engine.cjs'),{browser}=require('./race/r45-pageless.cjs');
const plain=x=>JSON.parse(JSON.stringify(x));
const config=(track,capacity,palco3d,enable=true)=>({track,capacity,members:Array.from({length:Math.min(capacity,3)},(_,slot)=>({slot,car:slot})),cpuDifficulty:'hard',powerBalanceV1:true,multiPickupV1:enable,palco3d,deskPowerV1:palco3d&&track==='desk-drift'});
function probeFactory(Engine){
 let context, capture, collector;
 const scripts=Engine.loadScripts(),probe={runInContext(ctx){
   context=ctx;const P=ctx.TTRRacePickups;
   ctx.TTRRacePickups=Object.freeze({...P,expandStations(stations,args){
     const original=plain(stations),out=P.expandStations(stations,args);capture={original,out,args};return out;
   },create(deps){const a=P.create(deps);collector=a;return a;}});
 }};
 scripts.splice(scripts.length-1,0,probe);const make=Engine.makeFactory(scripts);
 return cfg=>{capture=null;collector=null;const engine=make(cfg);return {engine,context,capture,collector};};
}
function embedded(){
 const dir=path.join(__dirname,'site/lab-r22d'),html=fs.readFileSync(path.join(dir,'index.html'),'utf8'),page=browser({w:932,h:430});
 page.TTR_PAGELESS=true;page.__clock=page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
 const files=[...html.matchAll(/<script[^>]+src=["']((?:\.\.\/)?js\/[^"'?]+)/g)].map(m=>m[1]),end=files.indexOf('js/06-game-legacy.js');assert(end>0);
 for(const f of files.slice(0,end))new vm.Script(fs.readFileSync(path.resolve(dir,f),'utf8'),{filename:f}).runInContext(page);
 const noop=()=>{};page.TTRSound=new Proxy({sfx:()=>true,music:noop,stopMusic:noop,syncEngine:noop,setRaceContext:noop,preloadEngines:noop,unlock:()=>new Promise(noop),status:()=>({muted:true}),getSettings:()=>({muted:true})},{get:(o,k)=>k in o?o[k]:noop});page.TTRBoxVisuals={render:noop};
 const marker='onlineWire();worldInit();window.TTRCircuitVisuals?.toastReady.then',source=fs.readFileSync(path.join(dir,'js/06-game-legacy.js'),'utf8');
 assert.equal(source.split(marker).length,2);
 new vm.Script(source.split(marker)[0]+`window.qaStart=cfg=>{onlineSession={host:false,started:true,trackId:cfg.track,slot:0,capacity:cfg.capacity,members:Array(cfg.capacity).fill(null),allLoaded:true,deskPowerV1:cfg.deskPowerV1,powerBalanceV1:true,multiPickupV1:cfg.multiPickupV1,palco3d:cfg.palco3d};for(const m of cfg.members)onlineSession.members[m.slot]=m;onlineSession.grid=onlineSession.members.slice();preparedCircuitId=null;initRace('online');return race;};})();`,{filename:'embedded-legacy'}).runInContext(page);
 return cfg=>page.qaStart(plain(cfg));
}
const embed=embedded();
for(const [Engine,palco3d] of [[E2,false],[E3,true]])test('actual '+(palco3d?'3D':'frozen 2D')+' authoritative + embedded placements: every supported circuit, 2/4/8 field',()=>{
 const make=probeFactory(Engine);
 for(const track of Engine.TRACKS)for(const capacity of [2,4,8]){
   const cfg=config(track,capacity,palco3d),{capture,engine,context}=make(cfg);assert(capture,'negotiated pickup expansion not called');
   const {original,out,args}=capture,expected=capacity<4?1:capacity<6?2:3;
   assert.equal(out.length,original.length*expected,track+' row width');
   assert.equal(engine.state().pickups.length,out.length,track+' snapshot cooldown ordering');
   assert(engine.state().pickups.every(c=>c===0));
   const other=embed(cfg);
   assert.equal(other.pickups.length,out.length);
   if(palco3d&&track==='garage-grid'){const a=other.environmentEvents.defs,b=args.race.environmentEvents.defs;assert.equal(a.length,b.length);for(let n=0;n<a.length;n++){assert.deepEqual(Object.keys(a[n]).sort(),Object.keys(b[n]).sort());for(const k of Object.keys(a[n]))if(typeof a[n][k]==='number')assert(Math.abs(a[n][k]-b[n][k])<1e-8,k);else assert.equal(a[n][k],b[n][k]);}assert.deepEqual([...new Set(other.environmentEvents.defs.map(d=>d.kind))].sort(),['grease-spill','spring','tyre']);}
   for(const [i,p] of out.entries()){
     const q=other.pickups[i],k=args.K;
     for(const f of ['x','y','r','segment','phase'])assert(Math.abs(q[f]-p[f])<1e-8,track+' '+capacity+' '+i+' '+f);
     assert.equal(p.station,q.station);assert.equal(p.lane,q.lane);assert.equal(p.cool,0);
     if(expected>1){
       assert.equal(p.station,Math.floor(i/expected));assert.equal(p.lane,i%expected);
       const near=k.nearestTrackWindow(p,null,p.segment,.022),width=Math.min(args.race.regole3d?context.TTRRegole3D.di(args.race,'giro')().mezza:k.LANE_HALF,k.trackPoint(p.segment).halfWidth??Infinity);
       assert(near.distance+p.r+8.99<=width,track+' '+i+' inside lane');
       for(let j=0;j<i;j++)assert(Math.hypot(p.x-out[j].x,p.y-out[j].y)>=Math.max(46,p.r*2+8)-1e-6,track+' overlapping boxes');
       for(const o of args.props)if(o.solid||o.movable||o.jump)assert(Math.hypot(p.x-(o.homeX??o.x),p.y-(o.homeY??o.y))>=p.r+9+(o.r??o.radius??0)-1e-6,track+' overlap with '+o.type);
     }
   }
   const legacy=make(config(track,capacity,palco3d,false));assert.equal(legacy.capture,null);assert.equal(legacy.engine.state().pickups.length,original.length,track+' nonnegotiated historical count');
 }
});
for(const [Engine,palco3d] of [[E2,false],[E3,true]])test('independent nonzero cooldown, one item, wrong layer, same timers in real '+(palco3d?'3D':'2D')+' race',()=>{
 const make=probeFactory(Engine),track=palco3d?'desk-drift':'colazione-turbo';
 for(const capacity of [2,4,8]){
   const {capture,collector,context,engine}=make(config(track,capacity,palco3d));
   const r=capture.args.race,P=context.TTRRacePickups,timing=context.TTRRaceTiming.create({getRace:()=>r,SND:{}}),[first,second]=r.pickups;
   const stay=(c,p)=>{Object.assign(c,{x:p.x,y:p.y,a:capture.args.K.tangent(p.segment),speed:0,respawnGrace:0,jump:0,item:null,done:false,eliminated:false,onBridge:false,boxTransit:0,tableFalling:0,bridgeFalling:0,deskBridge:false,seasonBranch:null,sofaBranch:null});};
   const a=r.cars[0],b=r.cars[1],seconds=capacity===2?2:capacity===4?2.5:3;
   stay(a,first);collector.collect(a);assert(a.item);assert.equal(first.cool,seconds);assert.equal(second.cool,0);
   stay(a,second);a.item='turbo';collector.collect(a);assert.equal(second.cool,0,'full inventory must not consume second box');
   timing.advanceLiveFrame(1);assert.equal(first.cool,seconds-1);
   stay(b,second);collector.collect(b);assert(b.item);assert.equal(second.cool,seconds);
   stay(a,first);collector.collect(a);assert.equal(a.item,null);assert.equal(first.cool,seconds-1);
   stay(a,first);a.onBridge=true;collector.collect(a);assert.equal(a.item,null);a.onBridge=false;
   timing.advanceLiveFrame(seconds-1+.00001);assert.equal(first.cool,0);assert(second.cool>0&&second.cool<seconds,'second timer independent');
   collector.collect(a);assert(a.item);assert.equal(first.cool,seconds);assert(second.cool>0);
   assert.deepEqual(engine.state().pickups.slice(0,2),[first.cool,second.cool]);
   for(const [n,s] of [[1,10],[2,2],[3,2],[4,2.5],[5,2.5],[6,3],[7,3],[8,3]])assert.equal(P.multiRecharge(n),s);
 }
});
test('3D stage capacity covers 4 stations × 3, 2D/3D charging preview hidden only in new policy',()=>{
 const s=fs.readFileSync(path.join(__dirname,'site/assets/palco3d/palco3d.js'),'utf8');
 assert.match(s,/j=Array\.from\(\s*\{length:12\}/);
 assert.match(s,/preview:o\.powerBalanceV1===true&&!o\.multiPickupV1&&p\.cool>0/);
 for(const f of ['site/js/06-game-legacy.js','site/lab-r22d/js/06-game-legacy.js'])assert.match(fs.readFileSync(f,'utf8'),/const preview=!!race\?\.powerBalanceV1&&!race\.multiPickupV1&&p\.cool>0/);
});
