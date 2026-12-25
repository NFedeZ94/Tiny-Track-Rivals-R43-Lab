'use strict';
// The CPU of the races seen in 3D (owner, 25/12/2026: "check where it brakes and improve it"). It drives the page's own files, as the server does.
const {test}=require('node:test'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../..'),at=f=>path.join(root,'build/runtime',f);
const P=require(at('race/r45-palco-engine.cjs')),{browser}=require(at('race/r45-pageless.cjs')),scripts=P.loadScripts(),DT=1/60;
const page=()=>{const w=browser({w:926,h:428});Object.assign(w,{TTR_PAGELESS:true,__clock:0,__tick:0,performance:{now:()=>0,mark(){},measure(){}}});for(const s of scripts)s.runInContext(w);return w;};
const w=page(),K=w.TTRCore,D=w.TTRPilota3D,R=w.TTRRegole3D,LINES=w.TTRTraiettorie3D;R.mappa('desk-drift',true);
const profile=id=>w.TTRBalanceProfiles[id]; // the figures a car has in a race
function race(trackId,level=1.13,more={}){const r={trackId,mode:'race',time:0,aiFactor:level,cars:[],oils:[],pickups:[],environmentEvents:null,recoveryHistory:[],...more};r.regole3d=R.crea(r,[]);r.regole3d.oggetti=[];return r;}
// a car on its line at point `i` of the road, already at full speed
function put(r,i,more={}){const S=D.strada(r),x=k=>S.x[k]-S.s[k]*S.linea[k],y=k=>S.y[k]+S.c[k]*S.linea[k],n=(i+2)%S.N,p=more.profile||profile('scatto');
  const c={id:0,profile:p,x:x(i),y:y(i),a:Math.atan2(y(n)-y(i),x(n)-x(i)),speed:p.max,skidVX:0,skidVY:0,jump:0,boost:0,p:i/S.N,routeStableP:i/S.N,width:36,length:45,item:'x',...more};r.cars.push(c);return c;}
// the physics of the road, without kerbs, traffic, jam or knife
function drive(r,c,seconds,seen=()=>false){const S=D.strada(r);let i=Math.round(c.p*S.N),done=0;
  for(let k=0;k<seconds*60;k++){const u=D.guida(c,r,{});assert.ok(u,`${r.trackId}: nobody drives at ${c.p.toFixed(3)}`);const pr=c.profile,ox=c.x,oy=c.y,old=c.a;
    c.speed=K.stepDriveSpeed(c.speed,u,DT,pr,false);c.a+=u.steer*pr.turn*(.24+Math.min(1,Math.abs(c.speed)/160)*.76)*(pr.gripFactor||1)*DT;
    const s=K.r45Skid(c.skidVX,c.skidVY,old,c.a,c.speed,pr.gripFactor||1,pr.stabilityFactor,DT);c.skidVX=s.x;c.skidVY=s.y;
    c.x+=(Math.cos(c.a)*c.speed+s.x)*DT;c.y+=(Math.sin(c.a)*c.speed+s.y)*DT;r.time+=DT;const q=D.trova(S,c.x,c.y,i,8);done+=q.i-i-Math.round((q.i-i)/S.N)*S.N;i=q.i;c.p=c.routeStableP=K.mod(q.f/S.N,1);
    if(seen({q,S,ox,oy,done,u}))return r.time;}return null;}
const lap=(track,level,id=0)=>{const r=race(track,level),c=put(r,0,{id});let slow=1,out=0;const time=drive(r,c,60,({q,S,done})=>{slow=Math.min(slow,c.speed/c.profile.max);out=Math.max(out,q.l-S.a[q.i],S.da[q.i]-q.l);return done>=S.N;});return {time,slow,out};};

test('every circuit has its own line: as long as the road, between the kerbs, and it is the one the CPU follows',()=>{
  for(const track of P.TRACKS){const S=D.strada(race(track)),L=LINES[track];assert.equal(L?.length,S.N,track);
    assert.ok(L.every((v,i)=>v>=S.da[i]-1&&v<=S.a[i]+1),track+' outside its corridor');assert.ok(L.every((v,i)=>Math.abs(S.linea[i]-v)<1),track);
    assert.ok(S.da.every((v,i)=>v<=S.a[i]));}
  // the way over the foam has a line of its own; it joins the road before the fork and after the hairpin
  const short=D.strada(race('bagno-sprint'),true),long=D.strada(race('bagno-sprint')),L=LINES['bagno-sprint:corta'];assert.equal(L?.length,short.N);assert.ok(short.N<long.N-30,'shorter: '+short.N);
  assert.ok(L.every((v,i)=>v>=short.da[i]-1&&v<=short.a[i]+1));for(let i=0;i<short.N;i++){const p=short.fase[i];if(p>.46&&p<.76)continue;const q=D.trova(long,short.x[i],short.y[i]);assert.ok(q.d<12,`${p} ${q.d}`);}
  const S=D.strada(race('colazione-turbo')),blade=[...S.da].slice(Math.round(.73*S.N),Math.round(.745*S.N));assert.ok(blade.every(v=>v>=30),'at breakfast it crosses the blade, not the jam');
});
test('at Hard, alone on the road, it keeps its foot down and stays between the kerbs',()=>{
  for(const [track,best,least] of [['colazione-turbo',17.4,.93],['box-di-biliardo',22.9,.84],['desk-drift',32.9,.93],['bagno-sprint',24.2,.93]]){const {time,slow,out}=lap(track,1.13);
    assert.ok(time&&time<best,`${track} ${time}`);assert.ok(slow>least,`${track}: down to ${(slow*100).toFixed(0)} per cent of its speed`);assert.ok(out<14,`${track}: ${out.toFixed(0)} pixels out`);}
});
test('three levels, one way of driving: Medium is slower than Hard, Easy slower still, and no two drivers are the same',()=>{
  for(const track of P.TRACKS){const [easy,medium,hard]=[.9,1,1.13].map(l=>lap(track,l).time);
    assert.ok(medium/hard>1.03&&medium/hard<1.1,`${track} medium ${medium/hard}`);assert.ok(easy/hard>1.09&&easy/hard<1.2,`${track} easy ${easy/hard}`);}
  const times=[0,1,2,3,4,5,6,7].map(id=>lap('colazione-turbo',1.13,id).time);assert.ok(new Set(times.map(t=>t.toFixed(2))).size>=6,String(times));assert.ok(Math.max(...times)/Math.min(...times)<1.06);
});
test('an oil slick on its line, wherever it is, is seen in time and left alone',()=>{
  for(const track of P.TRACKS){let hits=0,tries=0;const N=D.strada(race(track)).N;
    for(let k=0;k<16;k++){const r=race(track),from=Math.round(k*N/16),S=D.strada(r),c=put(r,from,{id:k%7}),n=(from+20)%N,o={x:S.x[n]-S.s[n]*S.linea[n],y:S.y[n]+S.c[n]*S.linea[n],r:34,t:9,owner:5};
      r.oils.push(o);let hit=false;drive(r,c,1.6,({ox,oy})=>hit=K.oilHit(c,ox,oy,o));tries++;if(hit)hits++;}
    assert.ok(hits<=1,`${track}: ${hits} of ${tries}`);}
});
test('a slow car in front is passed, not pushed',()=>{
  for(const track of P.TRACKS){let touched=0,passed=0;const N=D.strada(race(track)).N;
    for(let k=0;k<10;k++){const r=race(track),from=Math.round(k*N/10),c=put(r,from),o=put(r,(from+16)%N,{id:1,speed:120});let near=1e9;
      drive(r,c,2.5,()=>{const S=D.strada(r),q=D.trova(S,o.x,o.y);o.a=Math.atan2(S.s[q.i],S.c[q.i]);o.x+=Math.cos(o.a)*o.speed*DT;o.y+=Math.sin(o.a)*o.speed*DT;o.p=o.routeStableP=q.f/S.N;
        near=Math.min(near,Math.hypot(o.x-c.x,o.y-c.y));return false;});if(near<30)touched++;if(K.mod(c.p-o.p,1)<.5)passed++;}
    assert.ok(touched<=1&&passed>=9,`${track}: ${touched} pushed, ${passed} passed of 10`);}
});
test('jumps, bridges, pockets, spins, claws, falls and restarts stay with the usual driver; on the way to a shortcut it only steers round the oil',()=>{
  const flags=[{onBridge:true},{jump:.5},{deskBridge:{}},{boxTransit:1},{tableFalling:1},{oilSpin:.4},{slip:.5},{reverseRecovery:1},{bridgeMissActive:true},{bridgeFalling:1},{bridgeTakeoff:{}},
    {boxExitAssist:.3},{deskExitAssist:.3},{claw:.5},{aiRecoveryUntil:5},{deskTry:true}];
  for(const f of flags){const r=race('desk-drift'),c=put(r,40,f);assert.equal(D.guida(c,r,{steer:.3,gas:true}),null,JSON.stringify(f));assert.equal(c.pilota3d,null);}
  const usual={steer:.1,gas:true},r=race('box-di-biliardo'),c=put(r,200,{boxTryPocket:true});assert.equal(D.guida(c,r,usual),usual,'nothing in the way: untouched');
  const slick=side=>({x:c.x+Math.cos(c.a)*120-Math.sin(c.a)*side,y:c.y+Math.sin(c.a)*120+Math.cos(c.a)*side,r:34,t:9,owner:3});
  r.oils=[slick(12)];assert.ok(D.guida(c,r,usual).steer<-.5,'oil on the right: to the left');r.oils=[slick(-12)];assert.ok(D.guida(c,r,usual).steer>.5);assert.equal(D.guida(c,r,usual).gas,true);
  r.oils=[{...slick(0),owner:0}];assert.equal(D.guida(c,r,usual),usual,'its own oil does it no harm');r.oils=[slick(90)];assert.equal(D.guida(c,r,usual),usual);
  const fly=put(race('colazione-turbo'),332,{jump:.6,knifeRoute:{}});assert.ok(D.guida(fly,race('colazione-turbo'),{}),'over the jam it can still turn the wheel');
});
test('it drives only the races seen in 3D, on the page and on the server; who has driven the cup bend has driven it, shove or not',()=>{
  const read=f=>fs.readFileSync(path.join(root,'src/client',f),'utf8'),F='main/core/06-game-legacy/';
  assert.match(read(F+'09-driver-input-and-race-adapters.jsfrag'),/const mine=race\.regole3d\?window\.TTRPilota3D\.guida\(c,race,ctl\):null;if\(mine\)return mine;/);
  assert.match(read(F+'10-simulation-and-track-catalog.jsfrag'),/if\(race\.regole3d&&!near\.shortcut&&!c\.onBridge&&mugBendGate\(near,c\)\.legalApex\)c\.mugApexPassed=true;\n if\(!near\.shortcut/);
  // the same for the bread: who has crossed it and is shoved wide goes on from its end, not from before the ramp
  assert.match(read(F+'10-simulation-and-track-catalog.jsfrag'),/if\(race\.regole3d\)\{const q=trackPoint\(shortcutTo\);\s*c\.lastValidPosition=\{\.\.\.c\.lastValidPosition,x:q\.x,y:q\.y,a:tangent\(shortcutTo\),p:shortcutTo/);
  assert.equal(/70e-pilota-3d/.test(read('r22d/public/index.html')),false,'online the phone does not drive the others');
});
