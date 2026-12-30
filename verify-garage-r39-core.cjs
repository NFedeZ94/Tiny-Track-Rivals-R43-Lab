'use strict';
// The garage of R39: Campanella (20) and Cava Max (21) next to the eighteen cars that stay, Aero R (4) and Roccia SUV (9) out of it. Numbers never move, the
// approved figures are the ones that race, nobody meets a car that left, and eight of the biggest fit on every grid.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),plain=x=>JSON.parse(JSON.stringify(x));
const approved=JSON.parse(read('catalogue/roster-r38/roster.json')),before=JSON.parse(read('race/replay-r34/manifest.json')).sha256;
const {read:archived}=require('./race/replay-source.cjs'),{garage,active,carId,cpuCars}=require('./race/garage.cjs');
function core(text){const w=vm.createContext({console});w.window=w.globalThis=w;vm.runInContext(text,w);return w.TTRCore;}
const live=core(read('site/js/01-core.js')),old=core(archived('js/01-core.js','r34')),NEW=approved.nextWireIds,GONE=approved.historicalOnly,TABLE=Object.values(approved.groups);

test('numbers 0-19 and everything about those cars are what they were; the two new ones come after them',()=>{
  assert.equal(old.profiles.length,20);assert.deepEqual(plain(live.profiles.slice(0,20)),plain(old.profiles));assert.deepEqual(plain(live.profiles.map(p=>p.id)),[...approved.legacyWireOrder,...Object.keys(NEW)]);
  for(const [id,n] of Object.entries(NEW))assert.equal(live.profiles.findIndex(p=>p.id===id),n);assert.deepEqual(plain(live.retiredCars),GONE);
  assert.equal(read('site/js/01-core.js'),read('site/lab-r22d/js/01-core.js'),'the online page has the same cars');
});
test('the two new cars race with the approved figures',()=>{
  const {race}=require('./test-fixtures/sofa-r34.cjs');
  for(const [id,n] of Object.entries(NEW)){const c=race({car:n,n:2}).race.player,p=c.profile,a=approved.physicsDraft[id],near=(x,y,what)=>assert.ok(Math.abs(x-y)<1e-6,`${id} ${what}: ${x} / ${y}`);assert.equal(p.id,id);
    for(const [k,v] of [['max','max'],['acc','acc'],['turn','turn'],['mass','mass'],['gripFactor','grip'],['impactFactor','impact'],['stabilityFactor','stability'],['brakeFactor','brake']])near(p[k],a[v],k);
    near(c.length,a.footprint[0],'length');near(c.width,a.footprint[1],'width');}
});
test('both pages and the server show the approved groups, twenty cars, in the same order',()=>{
  for(const f of ['site/js/06-game-legacy.js','site/lab-r22d/js/06-game-legacy.js']){const m=read(f).match(/const TTR_GARAGE=Object\.freeze\((\[\[.*?\]\])\.map/);assert.ok(m,f);assert.deepEqual(plain(vm.runInNewContext(m[1])),TABLE,f);}
  const roster=read('site/js/07-vehicle-roster.js'),i=roster.indexOf('const vehicles='),list=JSON.parse(roster.slice(i+15,roster.indexOf('];\n',i)+1));
  assert.deepEqual(list.map(v=>v.id),TABLE.flat());assert.deepEqual(list.map(v=>v.index),TABLE.flat().map((_,k)=>k+1));assert.match(roster,/window\.TTR_R39_ROSTER=true/);
  assert.deepEqual(active.map(c=>c.id).sort(),TABLE.flat().sort());assert.equal(garage.length,22);for(const n of [4,9,22,-1,1.5,'20',null])assert.equal(carId(n),null,String(n));assert.equal(carId(20),'campanella');assert.equal(carId(21),'cava');
  for(const f of ['site/index.html','site/lab-r22d/index.html','site/lab-r22d/extra-lab.html']){const h=read(f);assert.doesNotMatch(h,/<option value="(4|9)"[^>]*>(Aero|Roccia)/,f);assert.equal(/<option value="20"/.test(h)&&/<option value="21"/.test(h),f.endsWith('extra-lab.html'),f+': the new cars only where private rooms are');}
});
test('nobody meets a car that left the garage: races, eliminations, Career, private rooms',()=>{
  const w=vm.createContext({console});w.window=w.globalThis=w;vm.runInContext(read('site/js/01-core.js'),w);vm.runInContext(read('site/js/07a-race-grid-logic.js'),w);const src=read('site/js/07a-race-grid-logic.js'),pick=src.match(/(\w+)\s*=\s*Object\.freeze\(\{[^}]*offlineOpponentsForTrack/)?.[1]||src.match(/window\.(\w+)=/)[1],G=w[pick]||w.window[pick];
  const P=w.TTRCore.profiles,seen=new Set();
  for(let player=0;player<P.length;player++)for(let slots=1;slots<=7;slots++)for(let cursor=0;cursor<44;cursor++)for(const [mode,boss] of [['race',false],['elimination',false],['career',false],['career',true]]){
    const o=G.offlineOpponentsForTrack(P,player,slots,cursor,mode,'colazione-turbo',boss);assert.equal(o.length,slots);
    for(const i of o){assert.ok(!GONE.includes(P[i].id),P[i].id);assert.notEqual(i,player);seen.add(P[i].id);}if(!boss)assert.equal(new Set(o).size,slots,'all different');if(mode==='career'&&!boss)assert.ok(o.every(i=>P[i].id!=='neon'));}
  assert.deepEqual([...seen].sort(),TABLE.flat().sort(),'and everybody else turns up');
  let s=3;const random=n=>{s=(s*48271)%2147483647;return s%n;};
  for(let k=0;k<400;k++){const drivers=[{slot:0,car:k%2?20:0},{slot:k%7+1,car:21}],o=cpuCars(8,drivers,random);assert.equal(o.length,8);assert.equal(o.filter(c=>c===null).length,2);const cars=o.filter(c=>c!==null);assert.equal(new Set(cars).size,6);for(const c of cars){assert.ok(carId(c));assert.ok(!drivers.some(d=>d.car===c));}}
  assert.ok(cpuCars(8,[],random).every(c=>carId(c)));
});
test('eight of the biggest cars fit on every grid, with room between them',()=>{
  const E=require('./race/r45-bagno-r11-online-lab.cjs'),make=E.makeFactory(),tracks=[...new Set([...E.TRACKS,...E.EXTRA_TRACKS])];assert.equal(tracks.length,12);
  const corners=(c,[l,w])=>{const k=Math.cos(c.a),s=Math.sin(c.a);return [[1,1],[1,-1],[-1,-1],[-1,1]].map(([u,v])=>[c.x+k*l/2*u-s*w/2*v,c.y+s*l/2*u+k*w/2*v]);};
  const gap=(A,B)=>{let best=-Infinity;for(const [P,Q] of [[A,B],[B,A]])for(let i=0;i<4;i++){const p=P[i],q=P[(i+1)%4],r=P[(i+2)%4],nx=q[1]-p[1],ny=p[0]-q[0],L=Math.hypot(nx,ny),side=Math.sign((r[0]-p[0])*nx+(r[1]-p[1])*ny);best=Math.max(best,Math.min(...Q.map(t=>-side*((t[0]-p[0])*nx+(t[1]-p[1])*ny)/L)));}return best;};
  for(const track of tracks)for(const [id,n] of Object.entries(NEW)){
    const sim=make({track,r18Private:true,balanceV1:true,r11ExtraLab:E.EXTRA_TRACKS.includes(track),chatTracksV1:['garage-grid','giardino-mini-gp'].includes(track),r22CurbsV1:true,r23SceneV1:true,capacity:8,seed:7,cpuDifficulty:'hard',members:[{slot:0,car:n},{slot:1,car:n}],gridSlots:[0,1,2,3,4,5,6,7],cpuCars:[null,null,n,n,n,n,n,n]});
    const boxes=sim.state().cars.map(c=>corners(c,approved.physicsDraft[id].footprint));for(let i=0;i<8;i++)for(let j=0;j<i;j++){const g=gap(boxes[i],boxes[j]);assert.ok(g>10,`${track}, eight ${id}: ${i} and ${j} are ${g.toFixed(1)} apart`);}}
});
test('whoever comes from the Sofa release downloads every script that changed: its address is new',()=>{
  const sha=t=>crypto.createHash('sha256').update(t).digest('hex'),keys=h=>new Map([...h.matchAll(/<script[^>]*? src="(js\/[^"?]+)\?v=([\w-]+)"/g)].map(m=>[m[1],m[2]]));
  const now=keys(read('site/index.html')),was=keys(archived('index.html','r34'));let changed=0;
  for(const [name,key] of now)if(before[name]&&sha(read('site/'+name))!==before[name]){changed++;assert.notEqual(key,was.get(name),name+' changed and kept its address');}
  assert.ok(changed>=20,'changed '+changed);
});
