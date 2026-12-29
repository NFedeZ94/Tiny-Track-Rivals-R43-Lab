'use strict';
// Bagno Sprint in 3D on the owner's final map (R5-G4.1): what holds a car and what does not, the water that rises, the foam bridge that a rubber duck keeps
// shut, the toothbrush with its funnel ramp, the hair dryer, the bar of soap that slides across the basin, the jar of bath pearls of the last lap.
const {test}=require('node:test'),assert=require('node:assert/strict'),{read,world,scene}=require('./test-fixtures/bagno-r29.cjs');
const W=world(),S=scene(W),{pista:P,cordoli:KERBS,perle:PEARLS}=S.B,{TTRCore:K,TTRBathG41:G41,TTRRegole3D:R,TTRBagno3D:Q,TTRSuoni3D:SU}=W,M=W.TTRCordoli3D['bagno-sprint'],{track:D}=G41;
const plain=x=>JSON.parse(JSON.stringify(x));
const car=o=>({id:0,x:0,y:0,a:0,speed:0,jump:0,jumpCd:0,hitVX:0,hitVY:0,skidVX:0,skidVY:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:35,length:45,profile:K.profiles[0],...o});
function race(cars,props=D.props.map(o=>({...o})),more={}){const r={trackId:'bagno-sprint',mode:'race',time:10,cars,player:cars[0],recoveryHistory:[],oils:[],...more};r.regole3d=R.crea(r,props);return r;}
const [WX,WY,FULL]=M.acqua,wet=(x,y,k=1)=>{const [X,Y,r]=Q.lago(k);return Math.hypot(x-X,y-Y)<r-14;};
const full=r=>{r.regole3d.sale=r.time-99;return r;}; // the basin already filled
const heard=(r,seconds,only=/./)=>{const h=[],from=r.time;for(let i=0;i<=seconds*60;i++){r.time=from+i/60;R.passo(r,{sfx:n=>only.test(n)&&h.push([n,+(r.time-from).toFixed(2)])});}return h;};
// Drives a car with the rules of the road, step by step: straight on, or turning as `wheel` says.
function drive(c,r,steps,wheel=()=>0){const log=[];for(let i=0;i<steps;i++){const old={x:c.x,y:c.y};r.time+=1/60;c.a+=wheel(c)/60;
  c.x+=(Math.cos(c.a)*c.speed+c.hitVX)/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVX*=.9;c.hitVY*=.9;c.jump=Math.max(0,c.jump-1/60);c.jumpCd=Math.max(0,c.jumpCd-1/60);
  const ok=Q.ambiente(c,old,1/60,r,(q,why)=>{log.push('recover '+why);return false;},{sfx:n=>log.push(n)});
  log.push({x:c.x,y:c.y,on:!!c.onBridge,brush:!!c.spazzola3d,p:c.routeStableP});if(!ok)break;}return log;}
const foam=(t,v=0,o={})=>{const q=D.shortcutPoint(t),a=D.shortcutTangent(t);return car({x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a,speed:230,p:D.entry,routeStableP:D.entry-.002,shortcutEntered:0,shortcutCompleted:0,...o});};
const along=c=>{const b=D.shortcutNearest(c),m=D.shortcutPoint(Math.min(1,b.t+.08)),e=Math.atan2(m.y-c.y,m.x-c.x)-c.a;return Math.max(-3.4,Math.min(3.4,Math.atan2(Math.sin(e),Math.cos(e))*6));};
const B=D.brush,AX=Math.atan2(B.Q.y-B.P.y,B.Q.x-B.P.x);
const brush=(u,v=0,o={})=>car({x:B.P.x+Math.cos(AX)*u*B.length-Math.sin(AX)*v,y:B.P.y+Math.sin(AX)*u*B.length+Math.cos(AX)*v,a:AX,speed:200,p:B.start+(B.end-B.start)*u,routeStableP:B.start+(B.end-B.start)*u,...o});
const at=(p,side=0,o={})=>{const q=D.point(p),a=D.tangent(p);return car({x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,p,routeStableP:p,...o});};

test('Bagno Sprint has two maps: races seen in 3D use the owner\'s final one, figure by figure, everything else keeps the first',()=>{
  // figures read from the package TTR-16-Circuiti-per-Claude-S3_1-Legends-R12, TTR-Bagno-Sprint-R5-G4.1.html
  assert.deepEqual([D.world.w,D.world.h,D.laneHalf,D.points.length,D.anchors.length],[3600,2500,126,640,30]);
  assert.deepEqual([D.length,D.entry,D.exit,D.shortcutLength,B.start,B.end].map(v=>+v.toFixed(4)),[7817.4925,.5036,.7232,1321.3662,.1651,.3099]);
  assert.deepEqual([...D.soaps,...D.bottles].map(o=>[o.x,o.y,o.r].join()),['1440,504,65','1890,284,64','648,891,112','3454,1590,105','417,1767,100']);
  assert.deepEqual([D.pool.x,D.pool.y,D.pool.rx],[1840,1366,396]);
  const old=W.TTRBathTrack,rules=W.TTRBathRules,desk=W.TTRDeskTrack;assert.notEqual(old,D);assert.equal(R.pista('bagno-sprint',true),D);assert.notEqual(R.pista('bagno-sprint',false),D);
  assert.equal(R.mappa('bagno-sprint',true),D);assert.deepEqual([W.TTRBathTrack===D,W.TTRBathRules===G41.rules,W.TTRDeskTrack===desk],[true,true,true]);
  assert.equal(R.mappa('desk-drift',true).world.w,4300);assert.deepEqual([W.TTRBathTrack===old,W.TTRBathRules===rules],[true,true],'one new map at a time');
  assert.equal(R.mappa('colazione-turbo',true),null,'a circuit with one map only');assert.deepEqual([W.TTRBathTrack===old,W.TTRDeskTrack===desk],[true,true]);
  for(const page of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'])assert.match(read(page),/const map=window\.TTRRegole3D\?\.mappa\(next,seen3D\)\|\|null;Bath=window\.TTRBathTrack;/,page);
});
test('the two bars of soap stay where the map puts them; everything else solid is what the scene draws, the hidden ones too when 3D is lost',()=>{
  const props=D.props.map(o=>({...o})),soaps=props.filter(o=>o.type==='bath-soap'),r=race([car()],props),of=t=>props.filter(o=>o.type===t);
  assert.equal(soaps.length,2);assert.ok(soaps.every(o=>props.includes(o)&&o.solid));assert.equal(of('bath-bottle').length,0);assert.equal(of('palco-3d').length,M.oggetti.length);
  assert.equal(r.regole3d.cancello.length,3);assert.ok(r.regole3d.cancello.every(o=>o.solid));assert.deepEqual([of('palco-pila').length,of('palco-mobile').length],[1,1],'the jar and the soap that slides');
  assert.ok(of('palco-mobile')[0].solid);assert.equal(r.regole3d.saponetta,of('palco-mobile')[0]);
  for(const page of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js']){assert.match(read(page),/\/\^palco-\(3d\|cancello\|pila\|mobile\)\$\//,page);assert.match(read(page),/di\(race,'disegna2D'\)\?\.\(g,race\);/,page);}
});
test('four kerbs out of five are soap bubbles; none stands on the road, in the water, on the toothbrush or against something',()=>{
  const {pezzi}=KERBS.posaCordoli(),soap=pezzi.filter(o=>o.sapone).length/pezzi.length;assert.ok(soap>.77&&soap<.84,'bubbles '+soap);assert.equal(pezzi.length,M.pezzi.length,'the race copy is the one of the scene');
  assert.ok(pezzi.length>130&&pezzi.length<190,String(pezzi.length));
  for(const [x,y] of M.pezzi){assert.equal(wet(x,y),false,`in the water: ${x},${y}`);const q=Q.dove({x,y});assert.ok(!q.lungo||Math.abs(q.v)>q.mezza+10,`on the toothbrush: ${x},${y}`);
    for(const [u,w,r] of [...M.oggetti,M.pila,...D.soaps.map(o=>[o.x,o.y,o.r])])assert.ok(Math.hypot(u-x,w-y)>r+12,`kerb ${x},${y} against ${u},${w}`);
    for(const o of [D.sponge,D.towel,...D.cotton]){const dx=x-o.x,dy=y-o.y,co=Math.cos(o.a),si=Math.sin(o.a);assert.ok(Math.abs(dx*co+dy*si)>o.rx+8||Math.abs(dy*co-dx*si)>o.ry+8,`kerb ${x},${y} in something soft`);}}
  for(let i=0;i<500;i++){const q=D.point(i/500);for(const [x,y] of M.pezzi)assert.ok(Math.hypot(x-q.x,y-q.y)>95,`on the road at ${i/500}`);}
  const near=M.pezzi.map((q,i)=>Math.min(...M.pezzi.map((o,j)=>i===j||M.porta.includes(i)&&M.porta.includes(j)?1e9:Math.hypot(o[0]-q[0],o[1]-q[1])))).sort((a,b)=>a-b);
  assert.ok(near[0]>38,'closest '+near[0]);assert.ok(near[near.length>>1]>70,'median '+near[near.length>>1]);
});
test('no solid object of the scene is on the road; the two bars of soap lean into it as on the map, and a lane is always free',()=>{
  for(let i=0;i<800;i++){const q=D.point(i/800);for(const [x,y,r] of [...M.oggetti,M.pila,M.resta])assert.ok(Math.hypot(x-q.x,y-q.y)>D.laneHalf+r-4,`${x},${y} at ${i/800}`);
    for(const o of D.soaps)assert.ok(Math.hypot(o.x-q.x,o.y-q.y)>o.r+35,`soap in the middle of the road at ${i/800}`);}
  for(const [x,y,r] of M.oggetti)if(wet(x,y))assert.fail('something solid in the water at '+[x,y,r]);
});
test('lap 1 has little water, around the drain; when the first car starts lap 2 the tap opens and in six seconds the basin is full',()=>{
  const lead=car({id:1,p:.99}),r=race([car(),lead]);R.passo(r,null);assert.equal(r.regole3d.sale,null);assert.equal(Q.quanta(r),Q.POCA);
  const low=Q.lago(Q.POCA),high=Q.lago(1);assert.ok(low[2]<high[2]*.81);assert.deepEqual([...high].map(Math.round),[WX,WY,FULL]);assert.ok(Math.hypot(low[0]-high[0],low[1]-high[1])+low[2]<=high[2]+.5,'low water is inside the full one');
  Object.assign(lead,{lapsCompleted:1,p:.01});const h=heard(r,7,/rubinetto/);assert.deepEqual(h,[['rubinetto',0]],'heard once');let last=0;
  for(let t=0;t<7;t+=.1){r.time=r.regole3d.sale+t;const k=Q.quanta(r);assert.ok(k>=last&&k<=1);last=k;}assert.equal(last,1);
  // who joins a race already under way finds the basin full, without the sound of the tap
  const late=race([car({lapsCompleted:1})]);late.regole3d.sale=undefined;assert.deepEqual(heard(late,1,/rubinetto/),[]);assert.equal(Q.quanta(late),1);
});
test('the water swallows whoever drives into it where it is seen, at any level; the ceramic around it does not',()=>{
  const shore=(k,o)=>{const [X,Y,r]=Q.lago(k);return car({x:X+r+30,y:Y+90,a:Math.PI,speed:200,p:.55,routeStableP:.55,...o});};
  for(const k of [Q.POCA,1])for(const open of [false,true]){const c=shore(k),r=race([c]);if(k===1)full(r);r.regole3d.aperto=open;const log=drive(c,r,60);
    assert.ok(c.tableFalling>1&&c.tableFallImpact,'sinking, without the thud of a floor');assert.ok(log.includes('tuffo'));assert.ok(wet(c.x,c.y,k)&&!wet(c.x+30,c.y,k),'at the shore: '+c.x);
    assert.equal(r.regole3d.conti.acqua,1);assert.equal(c.lastValidPosition,undefined,'it starts again from its last good place on the road');}
  // on lap 1 the ring that will fill later is dry
  const [X,Y,r1]=Q.lago(Q.POCA),dry=car({x:WX+FULL-30,y:WY,a:Math.PI/2,speed:120,p:.55,routeStableP:.55}),r=race([dry]);assert.ok(Math.hypot(dry.x-X,dry.y-Y)>r1);drive(dry,r,10);assert.ok(!(dry.tableFalling>0));
  const same=car({x:WX+FULL-30,y:WY,a:Math.PI/2,speed:120,p:.55,routeStableP:.55});drive(same,full(race([same])),10);assert.ok(same.tableFalling>0,'and wet once the basin is full');
  const fly=car({x:WX+60,y:WY+100,jump:.4});assert.equal(Q.bagnato(fly,race([fly])),false,'not while in the air');
});
test('the shortcut stays shut for lap 1: the duck throws back whoever tries, squeaking, and nobody gets around it dry',()=>{
  const r=race([car()]),duck=r.regole3d.cancello;for(let i=1;i<duck.length;i++)assert.ok(Math.hypot(duck[i].x-duck[i-1].x,duck[i].y-duck[i-1].y)<duck[i].r+duck[i-1].r,'one body');
  for(const v of [-45,-20,20,45]){const aim=foam(.24,v),c=foam(.03,v/2,{speed:220,physicsModern:true}),q=race([c]);let hit=0,back=0;c.a=Math.atan2(aim.y-c.y,aim.x-c.x); // straight at it
    for(let i=0;i<100&&!(c.tableFalling>0);i++){const old={x:c.x,y:c.y};q.time+=1/60;c.x+=(Math.cos(c.a)*c.speed+c.hitVX)/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVX*=.95;c.hitVY*=.95;Q.ambiente(c,old,1/60,q,()=>assert.fail('restarted'),null);
      for(const o of q.regole3d.cancello)if(K.resolvePropContact(c,o,{fixed:true})){const before=Math.hypot(c.hitVX,c.hitVY);R.tocca(c,o,q);hit++;back=Math.max(back,Math.hypot(c.hitVX,c.hitVY)-before);}}
    assert.ok(hit,'touched from '+v);assert.ok(back>70,'thrown back: '+back);assert.ok(q.regole3d.pizzico,'the duck rocks');assert.ok(!c.onBridge&&!c.shortcutEntered,'not in the shortcut');assert.ok(!(c.tableFalling>0),'and dry');}
  const h=[],c=foam(.2),q=race([c]);R.tocca(c,q.regole3d.cancello[1],q);R.passo(q,{sfx:n=>h.push(n)});assert.deepEqual(h.filter(n=>n!=='phon'),['papera']);
  // the long way round, on the dry ceramic between the water and the rim, is a cut: the map sends the car back
  const cut=car({x:WX+430,y:WY-60,a:-Math.PI/2,speed:240,p:D.entry,routeStableP:D.entry}),qq=race([cut]);const log=drive(cut,qq,240,c=>{const e=Math.atan2(c.y-WY,c.x-WX)-Math.PI/2-c.a;return Math.atan2(Math.sin(e),Math.cos(e))*6;});
  assert.equal(log.filter(s=>typeof s==='string'&&s.startsWith('recover')).join(),'recover bath-route-cut');assert.ok(cut.x>WX,'not even half way: '+cut.x);
});
test('while it is shut the mouth of the shortcut is not a place to stay: three seconds and the car goes back',()=>{
  const c=foam(.17,0,{speed:0,lastValidPosition:{x:1,y:1,p:.5,a:0}}),r=race([c]),t0=r.time;const log=drive(c,r,60*5);assert.equal(log.filter(s=>typeof s==='string').join(),'recover fuori-3d');
  assert.ok(Math.abs(r.time-t0-3)<.1,'after '+(r.time-t0));const pass=at(D.entry,0,{speed:200,respawnGrace:0}),q=race([pass]);drive(pass,q,2);assert.equal(pass.respawnGrace,0,'who only drives by keeps nothing');
});
test('on lap 2 the current takes the duck away and the foam rises, in sight of the first car and before it gets there',()=>{
  const lead=car({id:1,p:.45}),r=race([car(),lead]);R.passo(r,null);assert.equal(r.regole3d.mossa,null,'lap 1');
  Object.assign(lead,{lapsCompleted:1,p:.4});R.passo(r,null);assert.equal(r.regole3d.mossa,null,'too early');
  lead.p=.43;const h=heard(r,1.5,/papera|schiuma/);assert.deepEqual(h.map(q=>q[0]),['papera','schiuma']);assert.ok(h[1][1]>h[0][1]);
  assert.equal(r.regole3d.aperto,true);assert.ok(r.regole3d.cancello.every(o=>!o.solid));assert.ok(M.porta.length>5&&M.porta.every(n=>r.regole3d.via[n]>1e6),'the bubbles in front of it have burst');
  const v=300/D.length,open=.425+v*r.regole3d.durata,duck=D.shortcutPoint(.25),seen=D.point(.425+v*.4);assert.ok(Math.abs(duck.x-seen.x)/45<18.5,'in sight: '+(duck.x-seen.x)/45);
  assert.ok((D.entry-open)/v>.8,'time to decide: '+(D.entry-open)/v);
});
test('scene and rule use the same times and the same figures',()=>{
  const {APRE,PAPERA,SBARRA,SPAZZOLA,ACQUA,PIANO,CAPI,RIVE,altaSpazzola,mezzaSpazzola}=P,{CADE}=PEARLS;
  const r=race([car({lapsCompleted:1,p:.45})]);R.passo(r,null);const t=Object.fromEntries(r.regole3d.suoni.map(([a,b])=>[b,a]));
  assert.equal(r.regole3d.durata,APRE.durata);assert.equal(t.papera,APRE.parte);assert.equal(t.schiuma,APRE.sale);assert.ok(APRE.finito-APRE.durata<.7&&APRE.finito>=APRE.durata);
  assert.equal(R.pioggia('bagno-sprint').crolla,CADE.batte);assert.equal(R.pioggia('bagno-sprint').suoni.find(q=>q[1]==='vaso')[0],CADE.batte);
  assert.ok(Math.abs(M.acqua[2]-D.pool.rx-14)<1,'the shore one sees');assert.deepEqual([[...M.acqua],[...M.piano]],[[ACQUA.x,ACQUA.z,ACQUA.r].map(v=>Math.round(v*45)),[PIANO.x0,PIANO.z0,PIANO.x1,PIANO.z1].map(v=>Math.round(v*45))]);
  assert.equal(SBARRA.length,M.cancello.length);assert.ok(Math.abs(PAPERA.chiude.x*45-M.cancello[1][0])<1);assert.deepEqual([CAPI[0],...RIVE,CAPI[1]].map(v=>+v.toFixed(3)),[...M.schiuma]);
  for(let u=-.06;u<1.02;u+=.007){const q=Q.dove(brush(u));if(!q.lungo)continue;assert.ok(Math.abs(q.alta-altaSpazzola(u)*45)<1.2,`height at ${u}: ${q.alta} ${altaSpazzola(u)*45}`);assert.ok(Math.abs(q.mezza-mezzaSpazzola(u)*45)<2.6,`width at ${u}`);}
  assert.ok(Math.atan(SPAZZOLA.alto/((SPAZZOLA.da-SPAZZOLA.entra)*SPAZZOLA.lungo))<.35,'a ramp a toy car climbs');
  // the scene asks the rules where the soap is, how high the water stands and when the hair dryer blows: it has no clock of its own
  const seen=read('assets/palco3d/bagno.js');for(const f of ['quanta','soffio','acceso','saponetta'])assert.match(seen,new RegExp('REGOLE\\.'+f+'\\('),f);
});
test('open, the foam carries a car over the water from the fork to the exit, and the lap goes on from there',()=>{
  const c=foam(.02),r=full(race([c]));r.regole3d.aperto=true;let last=0;const log=drive(c,r,420,q=>{if(D.shortcutNearest(q).t>.985)last++;return last>8?0:along(q);}),on=log.filter(q=>q.on);
  assert.ok(on.length>200,'on the foam for '+on.length);assert.equal(c.shortcutEntered,1);assert.equal(c.shortcutCompleted,1);assert.equal(c.onBridge,false);assert.ok(!(c.tableFalling>0));
  for(let i=1;i<on.length;i++)assert.ok(on[i].p>=on[i-1].p-1e-9,'progress never goes back');assert.ok(on.at(-1).p>D.exit-.02&&on.at(-1).p<=D.exit+1e-9);assert.ok(log.includes('landing'));
  assert.ok(on.some(q=>wet(q.x,q.y)),'there is water under the foam');
});
test('over the side of the foam there is water: down one goes, one second, and the lap starts again before the fork',()=>{
  for(const side of [-1,1]){const c=foam(.02,0,{lastValidPosition:{x:1,y:1,p:D.entry-.001,a:0}}),r=full(race([c]));r.regole3d.aperto=true;const log=drive(c,r,300,q=>D.shortcutNearest(q).t<.42?along(q):side*1.6);
    assert.ok(c.tableFalling>0&&log.includes('tuffo'),'sinking');assert.equal(c.onBridge,false);assert.equal(c.shortcutFailed>0,true);assert.ok(wet(c.x,c.y));
    assert.ok(c.lastValidPosition.p<D.entry-.02&&c.lastValidPosition.p>D.entry-.05,'back before the fork: '+c.lastValidPosition.p);assert.ok(D.brush.end<c.lastValidPosition.p);}
});
test('where the foam lies on the ceramic one can leave it, and it costs nothing',()=>{
  const c=foam(.02,0,{speed:120}),r=full(race([c]));r.regole3d.aperto=true;const log=drive(c,r,220,q=>q.onBridge?-2.6:q.shortcutEntered?0:along(q));
  assert.equal(c.shortcutEntered,1);assert.equal(c.onBridge,false);const left=log.findIndex((q,i)=>i&&log[i-1].on&&!q.on);assert.ok(left>0,'left it');
  assert.ok(!log.slice(0,left+1).includes('tuffo')&&!log.some(q=>q==='recover bath-shortcut-fall'));assert.deepEqual([c.shortcutFailed,c.shortcutCompleted],[0,0],'back on the road at the fork');
  // at the far end it is the quickest way back to the road: straight on over the dry ceramic, and the lap goes on from after the hairpin
  const d=foam(.5,0,{onBridge:true,p:.62,routeStableP:.62,shortcutEntered:1}),q=full(race([d]));q.regole3d.aperto=true;const way=drive(d,q,170,c=>{const b=D.shortcutNearest(c);if(b.t<.79)return along(c);const e=Math.atan2(1500-c.y,1230-c.x)-c.a;return Math.max(-3,Math.min(3,Math.atan2(Math.sin(e),Math.cos(e))*6));});
  assert.ok(!(d.tableFalling>0)&&!way.some(s=>typeof s==='string'&&s.startsWith('recover')),way.filter(s=>typeof s==='string').join());assert.deepEqual([d.onBridge,d.shortcutCompleted,d.shortcutFailed||0],[false,1,0]);
  assert.ok(d.routeStableP>D.exit&&d.routeStableP<D.exit+.05,'after the hairpin: '+d.routeStableP);assert.ok(K.nearestTrack(d,D.points).distance<D.laneHalf);
});
test('the toothbrush holds whoever is on it, as wide as it is drawn; over the side one falls on the tiles and starts again before the ramp',()=>{
  for(const v of [-40,0,40]){const c=brush(-.03,v*1.5),r=race([c]);const log=drive(c,r,60*7,q=>{const s=Q.dove(q),e=AX-q.a-s.v*.006;return Math.max(-3,Math.min(3,e*6));});
    assert.ok(!(c.tableFalling>0)&&!log.some(q=>typeof q==='string'&&q.startsWith('recover')),'across from '+v);assert.ok(log.filter(q=>q.brush).length>250);assert.equal(c.spazzola3d,false,'and off at the other end');}
  for(const side of [-1,1]){const c=brush(-.03),r=race([car({id:7}),c]);c.id=1;const log=drive(c,r,300,q=>Q.dove(q).u>.4?side*2:0);assert.ok(c.tableFalling>.9&&c.tableFalling<1.1);assert.equal(c.tableFallImpact,false,'there is a floor: a thud');
    assert.equal(r.regole3d.conti.spazzolino,1);assert.ok(Math.abs(Math.abs(Q.dove(c).v)-Q.dove(c).mezza-9)<6,'just over the edge: '+Q.dove(c).v);assert.ok(c.bathRejoinUntil>r.time,'a CPU driver takes it easy next time');assert.ok(!log.includes('tuffo'));}
});
test('the ramp is a funnel: its two rubber rails lead to the middle, from the side it is a wall, and its low end can be left',()=>{
  for(const v of [-118,-70,70,118]){const c=brush(-.06,v,{speed:260}),r=race([c]);let most=0;drive(c,r,46,q=>{const s=Q.dove(q);if(s.lungo&&q.spazzola3d)most=Math.max(most,Math.abs(s.v)-s.mezza);return 0;});
    assert.equal(c.spazzola3d,true,'up the ramp from '+v);assert.ok(Math.abs(Q.dove(c).v)<42,'led to the middle: '+Q.dove(c).v);assert.ok(most<4,'never through the rail: '+most);assert.ok(!(c.tableFalling>0));}
  const c=brush(.09,120,{a:AX-Math.PI/2,speed:120}),r=race([c]);let least=1e9;for(let i=0;i<50;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(c.a)*2;c.y+=Math.sin(c.a)*2;Q.ambiente(c,old,1/60,r,()=>false,null);const s=Q.dove(c);least=Math.min(least,Math.abs(s.v)-s.mezza);}
  assert.ok(least>17,'stopped by its side: '+least);assert.notEqual(c.spazzola3d,true);
  const low=brush(.985,60,{a:AX+Math.PI/2,speed:150}),q=race([low]);const log=drive(low,q,40);assert.ok(!(low.tableFalling>0),'the end of the ramp down is low: one just drives off it');assert.equal(low.spazzola3d,false);assert.ok(log.length>=30);
});
test('elimination: whoever keeps falling from the same place is not protected for ever, or a round with a phone left on the table would never end',()=>{
  const r=race([brush(.5)],undefined,{mode:'elimination',time:40}),c=r.cars[0];
  const protection=(times,since,road)=>{Object.assign(c,{elimProtection:2,elimRecoveryCount:times,elimRecoveryWindowStart:40-since,elimRecoveryStartDistance:900,elimDistance:900+road});
    assert.equal(Q.ambiente(c,{x:c.x,y:c.y},1/60,r,()=>false,{sfx(){}}),true);return c.elimProtection;};
  // two restarts are bad luck; the third in 16 seconds without 220 px of road is not
  assert.deepEqual([protection(2,5,0),protection(3,5,0),protection(3,5,219),protection(3,5,220),protection(3,16,0)],[2,0,0,2,2]);
  r.mode='race';assert.equal(protection(3,5,0),2);
});
test('the wall with the mirror stops a car, and over the front of the shelf the lap starts again',()=>{
  const c=car({x:1500,y:150,a:-Math.PI/2,speed:260,p:.1,routeStableP:.1}),r=race([c]);for(let i=0;i<40;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(c.a)*c.speed/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVY*=.9;Q.ambiente(c,old,1/60,r,()=>false,null);assert.ok(c.y>=M.piano[1]+17,String(c.y));}
  assert.equal(R.oltre(car({x:1800,y:2300}),r),false);assert.equal(R.oltre(car({x:1800,y:2400}),r),true);assert.equal(R.di(r,'vuoto'),undefined,'it starts again at once');
});
test('the hair dryer: always the same rhythm, heard before it blows; it moves whoever does not steer against it, and only there',()=>{
  const F=Q.PHON,blows=[];for(let t=0;t<90;t+=1/60)blows.push(Q.soffio(t));const on=blows.filter(v=>v>0).length/blows.length;assert.ok(on>.25&&on<.4,'blowing a third of the time: '+on);
  for(let t=F.parte;t<80;t+=.37)assert.ok(Math.abs(Q.soffio(t)-Q.soffio(t+F.giro))<1e-9,'same rhythm');assert.ok(Q.soffio(F.parte+F.avviso-.01)===0&&Q.soffio(F.parte+F.avviso+.6)>.9);assert.equal(Q.soffio(3),0,'not at the start');
  const near=at(.89,0,{speed:0}),r=race([near],undefined,{time:F.parte-.5}),h=heard(r,F.giro,/phon/);assert.equal(h.length,1);assert.ok(Math.abs(h[0][1]-.5)<.05,'the motor is heard almost a second before the wind: '+h[0][1]);
  const far=car({x:3000,y:1000}),q=race([far],undefined,{time:F.parte-.5});assert.deepEqual(heard(q,F.giro,/phon/),[],'not from the other side of the room');
  // the wind goes across the road, towards the outside of the straight, and stops well before the toothbrush, the towel and the start
  let reach=[1,0],most=0;const gust=F.parte+F.avviso+1.2;for(let p=0;p<1;p+=.002)for(const v of [-100,0,100]){const c=at(p,v),w=Q.vento(c.x,c.y,gust);if(!w)continue;reach=[Math.min(reach[0],p),Math.max(reach[1],p)];most=Math.max(most,Math.hypot(...w));
    const across=Math.abs(-Math.sin(c.a)*w[0]+Math.cos(c.a)*w[1])/Math.hypot(...w);assert.ok(Math.hypot(...w)<15||across>.59,`across the road at ${p}: ${across}`);}
  assert.ok(reach[0]>.85&&reach[1]<.94,'where it blows: '+reach);assert.ok(most>120&&most<=F.spinta+1e-9,String(most));assert.equal(Q.vento(...Object.values({x:at(.9).x,y:at(.9).y}),F.parte+F.avviso+F.soffia+.1),null);
});
test('the soap slides across the basin and back, always with the same rhythm, never out of it nor through the water',()=>{
  const N=Q.SAPONETTA,r=race([car()]);for(const k of [0,1]){if(k)full(r);let crossed=0,before=null;const [X,Y,R0]=Q.lago(Q.quanta(r));
    for(let t=0;t<N.giro*2;t+=1/60){const o=Q.saponetta(r,t),n=K.nearestTrack(o,D.points),b=Q.saponetta(r,t+N.giro);assert.ok(Math.hypot(o.x-b.x,o.y-b.y)<1e-6,'same rhythm');
      assert.ok(Math.hypot(o.x-X,o.y-Y)>=R0+20,'it stops at the shore');assert.ok(o.y<M.piano[3]-60,'and below the rim: '+o.y);const side=Math.sign((o.x-N.incrocio.x)*Math.cos(N.verso)+(o.y-N.incrocio.y)*Math.sin(N.verso));if(before&&side!==before)crossed++;before=side;
      assert.ok(n.p>.57&&n.p<.71,'always on the same stretch: '+n.p);}
    assert.equal(crossed,4,'it crosses the road twice in every turn');}
  for(const [x,y] of M.pezzi)for(let u=0;u<1;u+=.02){const o=Q.saponetta(r,u*N.giro);assert.ok(Math.hypot(o.x-x,o.y-y)>N.r-10,`through the kerb ${x},${y}`);}
});
test('who meets the soap bounces off, takes some of its push and has soapy tyres for a moment; nobody starts again for it',()=>{
  const c=car({profile:K.profiles[0],physicsModern:true}),r=race([c]);r.time=Q.SAPONETTA.giro/4;R.passo(r,null);const o=r.regole3d.saponetta;assert.ok(Math.hypot(o.vx,o.vy)>100,'moving');const h=[];
  Object.assign(c,{x:o.x-o.r-8,y:o.y,a:0,speed:220});assert.equal(Q.circuito.urto(c,o,r,{sfx:n=>h.push(n)}),true);assert.ok(Math.hypot(c.x-o.x,c.y-o.y)>=o.r,'pushed out of it');assert.ok(Math.hypot(c.hitVX,c.hitVY)>50);assert.ok(c.slip>.3&&c.slip<.6);assert.deepEqual(h,['saponetta']);
  Q.circuito.urto(Object.assign(c,{x:o.x-o.r-8,y:o.y}),o,r,{sfx:n=>h.push(n)});assert.equal(h.length,1,'one hit, one sound');assert.equal(Q.circuito.urto(c,{type:'bath-soap'},r),undefined,'other things are hit as usual');
  assert.equal(Q.circuito.urto(car({x:o.x,y:o.y,jump:.3}),o,r),false,'one can fly over it');
});
test('online, what depends on the clock alone is shown at the time of the player\'s own car, which is ahead of the rivals',()=>{
  const r=race([car()]);r.time=20;const now=Q.saponetta(r);r.mia=20.2;const own=Q.saponetta(r);assert.deepEqual(plain(own),plain(Q.saponetta(r,20.2)));assert.ok(Math.hypot(own.x-now.x,own.y-now.y)>1);assert.equal(Q.ora({time:4}),4);
  assert.deepEqual(plain(R.di(r,'online')),{prevedi:true,recupera:true});
});
test('the CPU ignores the shortcut while it is shut, may still choose it if it opens in time, and otherwise waits for the next lap',()=>{
  const near=(p,o)=>at(p,0,{id:1,speed:200,deskTry:true,...o}),s={pace:1,pass:0};
  const c=near(D.entry-.03),r=race([car(),c]);Q.guida(c,r,s);assert.equal(c.deskTry,false);assert.equal(c.deskChoiceVisit,undefined,'still time to choose');
  const late=near(D.entry-.005);Q.guida(late,r,s);assert.equal(late.deskTry,false);assert.equal(late.deskChoiceVisit,'0:0','too late for this lap');
  const far=near(.8,{id:2,deskTry:false,lapsCompleted:1});Q.guida(far,r,s);assert.equal(far.deskChoiceVisit,undefined,'away from the fork nothing is decided');
  r.regole3d.aperto=true;let tries=0;for(let i=0;i<60;i++){const q=near(D.entry-.03,{id:1+i%6,deskTry:false});r.cars=[q];Q.guida(q,r,s);if(q.deskTry)tries++;}assert.ok(tries>50,'open, a good driver goes for it: '+tries);
  for(const page of ['js/','lab-r22d/js/'])assert.match(read(page+'07c-race-driver-logic.js'),/const own=race\.regole3d&&window\.TTRRegole3D\.di\(race,'guida'\);if\(own\)return own\(c,race,s\);/);
});
test('the CPU studies both its roads before the start: no hiccup when the first car takes the foam',()=>{
  // it was a third of a second in the middle of the race, for everybody in an online room
  const w=world(),L=w.TTRPilota3D,r={trackId:'bagno-sprint',mode:'race',time:0,cars:[car()],recoveryHistory:[],oils:[]};r.player=r.cars[0];r.regole3d=w.TTRRegole3D.crea(r,w.TTRBathG41.track.props.map(o=>({...o})));
  const t=process.hrtime.bigint();L.strada(r);L.strada(r,true);assert.ok(Number(process.hrtime.bigint()-t)/1e6<3,'both ready already');
  let asked=0;const G=w.TTRBathG41.track,real=G.shortcutNearest;const far={x:3000,y:1200};assert.equal(typeof real,'function');assert.equal(w.TTRBagno3D.circuito.traiettoria.corta.regge(far.x,far.y),true);
  const text=read('js/70f-bagno-3d.js');assert.match(text,/function reggeCorto\(x, y\) \{\n  if \(regge\(x, y\)\) return true;/,'the bridge is looked for only where there is no other support');assert.equal(asked,0);
});
test('soap bubbles fall on the road, never in the water, on the toothbrush or on the towel one jumps from; the jet of the tap waits for the bridge',()=>{
  const place=(p,s)=>{const q=at(p,s);return {p,a:q.a,x:q.x,y:q.y};},defs=[{kind:'water',x:1840,y:1260},...[[.55,42],[.82,-42]].map(([p,s])=>({kind:'soap',rx:62,ry:34,...place(p,s)}))],r={environmentEvents:{defs}},ids=defs.slice();
  assert.ok(D.inSoft(defs[2],D.towel,30),'the game would drop one on the towel');assert.equal(Q.eventi(r),true);assert.ok(r.environmentEvents.defs.every((d,i)=>d===ids[i]),'same list, same order');
  for(const d of defs.slice(1))for(let i=0;i<24;i++){const b=i/24*6.283,u=Math.cos(b)*62,v=Math.sin(b)*34,x=d.x+u*Math.cos(d.a)-v*Math.sin(d.a),y=d.y+u*Math.sin(d.a)+v*Math.cos(d.a);
    const on=Q.dove({x,y});assert.ok(!wet(x,y)&&(!on.lungo||Math.abs(on.v)>300)&&!D.inSoft({x,y},D.towel,30)&&K.nearestTrack({x,y},D.points).distance<D.laneHalf,`soap at ${d.p}`);}
  assert.equal(Q.eventi({}),false,'not before the events exist');
  const jet=()=>{const q=race([car()]);q.environmentEvents={active:{def:{kind:'water'},started:false},index:0,elapsed:12,next:0,defs:[]};return q;},shut=jet();R.passo(shut,null);assert.equal(shut.environmentEvents.active,null);assert.equal(shut.environmentEvents.index,1);
  const open=jet();open.regole3d.aperto=true;R.passo(open,null);assert.ok(open.environmentEvents.active,'with the bridge there it does wet it');
});
test('an oil slick on the toothbrush is gone after the first car that slides on it; on the road it stays',()=>{
  const oil=Q.circuito.olio,a=G41.rules.markOil(car(),{...brush(.5),t:9}),b=G41.rules.markOil(car(),{...D.point(.9),t:9});for(const o of [a,b])oil.preso(car(),o);assert.ok(a.t<.5);assert.equal(b.t,9);
});
test('on the last lap the jar tips over beside the road and goes on stopping cars where it lies',()=>{
  const lead=car({id:1,lapsCompleted:2,p:.36}),props=[],r=race([car({x:2700,y:1300}),lead],props),jar=props.find(o=>o.type==='palco-pila');r.regole3d.sale=0;R.passo(r,null);assert.equal(r.regole3d.pioggia,null);
  lead.p=.38;const h=heard(r,4,/vetro|vaso|perle|plop/).map(q=>q[0]);assert.equal([...new Set(h)].join(),'vetro,vaso,perle,plop');assert.ok(jar.solid,'still something you cannot drive through');assert.equal([jar.x,jar.y,jar.r].join(),[...M.resta].join());
});
test('the pearls roll over the rim, down across the road and into the water; twenty stay in the jar, and the road never fills up',()=>{
  const {creaPerle,muoviPerle,CADE,QUANTE,DENTRO}=PEARLS,{VASO,ACQUA,LIVELLO,conca}=P;let s=9;const dice=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  assert.ok(QUANTE-DENTRO<=40,'the owner wants few things on the road');const l=creaPerle(dice);for(let i=0;i<30;i++)muoviPerle(l,null,1/60,[]);assert.ok(l.every(o=>o.dentro&&Math.hypot(o.x-VASO.x,o.z-VASO.z)<VASO.r),'in the jar');
  let most=0;for(let i=0;i<60*12;i++){muoviPerle(l,i/60,1/60,[]);const road=l.filter(o=>!o.dentro&&K.nearestTrack({x:o.x*45,y:o.z*45},D.points).distance<D.laneHalf).length;most=Math.max(most,road);
    for(const o of l)if(!o.dentro&&!o.via)assert.ok(o.y-o.r>Math.min(conca(o.x,o.z),LIVELLO-.4)-.05,`pearl ${o.i} under the ceramic`);}
  assert.equal(l.filter(o=>o.dentro).length,DENTRO);assert.ok(most>8&&most<=QUANTE-DENTRO,'on the road at once: '+most);const out=l.filter(o=>!o.dentro),wetOnes=out.filter(o=>Math.hypot(o.x-ACQUA.x,o.z-ACQUA.z)<ACQUA.r);
  assert.ok(wetOnes.length>out.length*.7,'most of them end up in the water: '+wetOnes.length);const lying=l.filter(o=>o.dentro);assert.ok(lying.every(o=>o.y<1.2&&o.y>=o.r-.001),'the others lie on the side of the jar');assert.ok(CADE.batte<CADE.svuota);
});
test('every sound of the bathroom exists; the countdown is given by the lights of the race, never by things in the room; the files have no words to translate',()=>{
  const rule=read('js/70f-bagno-3d.js'),asked=[...rule.matchAll(/(?:suoni: \[(.*?)\]\]|cordolo: \[(.*?)\]|suono: '(\w+)'|sfx\('(\w+)'\))/gs)].flatMap(m=>[...m[0].matchAll(/'(\w+)'/g)].map(q=>q[1]));
  assert.ok(asked.length>=16,asked.join());for(const n of asked)assert.ok(SU.ha(n)||n==='landing',n);
  const seen=read('assets/palco3d/bagno.js');assert.doesNotMatch(seen,/semafor|g\.via\b/);assert.doesNotMatch(seen,/(?:fill|stroke)Text\(/,'nothing written on the objects');
});
