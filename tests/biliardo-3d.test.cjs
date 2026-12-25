'use strict';
// The two dice of the billiard table (owner, 25/12/2026: "something more besides the balls and the chips"). They are thrown a few seconds after the cue
// stroke, bounce, roll and stay on the road; whoever runs into them sends them flying. Scenery only: every phone works them out for itself.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),w=vm.createContext({console});w.window=w;
for(const f of ['src/shared/core/engine+main+r22d/01-core.js','src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),w,{filename:f});
Object.assign(globalThis,{TTRCore:w.TTRCore,TTRBoxTrack:w.TTRBoxTrack}); // the scene files read the track from the game
const file=n=>import(path.join(root,'palco3d',n+'.js')),DT=1/60;
const load=async()=>({...await file('box-di-biliardo/dadi'),...await file('box-di-biliardo/pista'),...await file('motore/base')});
const plain=l=>l.map(({caso,...o})=>JSON.parse(JSON.stringify(o)));
// one throw from start to rest: `seen` is called at every step
function thrown(X,seed,cars=[],seconds=8,seen=()=>{}){const l=X.creaDadi(X.generatore(seed*977)),heard=[];
  for(let i=1;i<=seconds*60;i++){X.muoviDadi(l,i*DT,DT,cars,n=>heard.push(n));seen(l,i*DT);}return {l,heard};}

test('nobody throws them before the stroke, and then one after the other',async()=>{
  const X=await load(),l=X.creaDadi(X.generatore(5));for(const now of [null,-3.4,-.01])X.muoviDadi(l,now,DT,[],()=>assert.fail('silence'));
  assert.deepEqual(l.map(o=>o.fase),['mano','mano']);X.muoviDadi(l,.01,DT,[],()=>{});assert.deepEqual(l.map(o=>o.fase),['volo','mano']);
  X.muoviDadi(l,.2,DT,[],()=>{});assert.deepEqual(l.map(o=>o.fase),['volo','volo']);assert.ok(X.DADI.dopo>2.5,'the cue ball and the chips have their moment first');
});
test('they land inside the rails, never sink into the cloth, and come to rest flat on a face, on the road, within four seconds',async()=>{
  const X=await load(),half=X.DADI.lato/2;let onRoad=0;
  for(let seed=1;seed<=40;seed++){let still=null;
    const {l,heard}=thrown(X,seed,[],8,(l,t)=>{for(const o of l)if(o.fase!=='mano'&&o.fase!=='buca'&&o.fase!=='via'){
      assert.ok(o.y>X.terreno(o.x,o.z)+half-.06,`seed ${seed} at ${t.toFixed(2)}: ${o.y}`);assert.ok(Math.abs(Math.hypot(...o.q)-1)<1e-6);
      if(o.y<2)assert.ok(o.x>X.NASO.x0&&o.x<X.NASO.x1&&o.z>X.NASO.z0&&o.z<X.NASO.z1,`seed ${seed}: over the rail`);}
      if(still===null&&l.every(o=>o.fase==='fermo'))still=t;});
    assert.ok(still!==null&&still<4,`seed ${seed}: still after ${still}`);assert.ok(heard.length>=2&&heard.every(n=>n==='dado'),heard.join());
    for(const o of l){const [x,y,z,k]=o.q,up=[2*(x*y+k*z),1-2*(x*x+z*z),2*(y*z-k*x)].map(Math.abs).sort((a,b)=>b-a);assert.ok(up[0]>.999,`seed ${seed}: on an edge ${up}`);
      assert.ok(Math.abs(o.y-X.terreno(o.x,o.z)-half)<.03);if(X.daStrada(o.x,o.z)<X.RIGA)onRoad++;}}
  assert.ok(onRoad>=64,`${onRoad} dice of 80 stop on the road`);
});
test('a car sends them flying and does not notice',async()=>{
  const X=await load(),{l}=thrown(X,3),d=l[0],from=[d.x,d.z],v=6.8,c={rx:d.x+3,rz:d.z,ra:Math.PI,vxu:-v,vzu:0};let top=0,sounds=0;
  for(let i=0;i<120;i++){c.rx-=v*DT;const before=JSON.stringify(c);X.muoviDadi(l,9+i*DT,DT,[c],()=>sounds++);assert.equal(JSON.stringify(c),before,'scenery never touches a car');top=Math.max(top,d.y);}
  assert.ok(Math.hypot(d.x-from[0],d.z-from[1])>2,'moved');assert.ok(d.x<from[0]-1.5,'forward, where it was pushed');assert.ok(top>X.DADI.lato*.5+.25,'it hops: '+top);assert.ok(sounds>=1);
});
test('the same race gives the same throw; who joins late finds them where they usually stop; in a pocket they are gone',async()=>{
  const X=await load();assert.deepEqual(plain(thrown(X,11).l),plain(thrown(X,11).l));assert.notDeepEqual(plain(thrown(X,11).l),plain(thrown(X,12).l));
  const late=X.creaDadi(X.generatore(5));X.muoviDadi(late,40,DT,[],()=>assert.fail('silence'));
  assert.deepEqual(late.map(o=>[o.fase,o.x,o.z]),X.DADI.fermi.map(([x,z])=>['fermo',x,z]));for(const [x,z] of X.DADI.fermi)assert.ok(X.daStrada(x,z)<X.RIGA);
  const b=X.BUCHE[0],one=X.creaDadi(X.generatore(5)),heard=[];X.muoviDadi(one,40,DT,[],()=>{});Object.assign(one[0],{x:b.x,z:b.z,fase:'rotola',vx:.2});
  for(let i=0;i<90;i++)X.muoviDadi(one,40,DT,[],n=>heard.push(n));assert.equal(one[0].fase,'via');assert.ok(heard.includes('buca'));
});
test('the stage plays what it hears only when it happens near the player, and the sound exists',()=>{
  const g=fs.readFileSync(path.join(root,'palco3d/gioco.js'),'utf8'),s=fs.readFileSync(path.join(root,'src/client/main/tracks/70b-suoni-3d.js'),'utf8');
  assert.match(g,/g\.rumori\.splice\(0\)\) if \(mia && Math\.hypot\(mia\.rx - x, mia\.rz - z\) < 17\)/);assert.match(s,/\n  dado: \{ v: /);
});
