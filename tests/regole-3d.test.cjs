'use strict';
// The 3D view draws the game's own race and adds a few rules of its own: kerbs you feel, a shortcut that opens on lap 2, a time limit off the road.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const {root,run,shipped}=require('./shipped.cjs');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const CORE='src/shared/core/engine+main+r22d/01-core.js',BOX='src/shared/tracks/engine+main+r22d/15-box-biliardo-track.js',
  DESK='src/shared/tracks/engine+main+r22d/16-desk-drift-track.js',T3='src/client/main/tracks/';
function world(){
  const w=vm.createContext({console});w.window=w;
  for(const f of [CORE,BOX,DESK,'src/shared/tracks/main+r22d/16b-desk-drift-rules.js','src/shared/tracks/engine+main+r22d/17-bagno-sprint-track.js',
    'src/shared/core/engine+main+r22d/17b-bagno-sprint-rules.js',...['16c-desk-drift-s31','17c-bagno-sprint-g41','70a-cordoli-colazione','70a-cordoli-biliardo',
    '70a-cordoli-scrivania','70a-cordoli-bagno','70b-suoni-3d','70c-scrivania-3d','70f-bagno-3d','70-regole-3d'].map(n=>T3+n+'.js')])vm.runInContext(read(f),w,{filename:f});
  return {K:w.TTRCore,B:w.TTRBoxTrack,R:w.TTRRegole3D,S:w.TTRSuoni3D,D:w.TTRCordoli3D['colazione-turbo'],F:w.TTRCordoli3D['box-di-biliardo']};
}
const {K,B,R,S,D,F}=world();
Object.assign(globalThis,{TTRCore:K,TTRBoxTrack:B}); // the scene files read the track from the game
const car=o=>({id:0,x:0,y:0,a:0,speed:300,jump:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:27,length:41,profile:{id:'scatto'},...o});
function race(cars,props=[],trackId='colazione-turbo',more={}){const r={trackId,time:10,cars,player:cars[0],recoveryHistory:[],...more};r.regole3d=R.crea(r,props);return r;}
const plain=x=>JSON.parse(JSON.stringify(x));
// Runs the rules step by step and writes down what is heard and when.
function open(r,seconds){const heard=[],from=r.time;for(let i=0;i<=seconds*60;i++){r.time=from+i/60;R.passo(r,{sfx:n=>heard.push([n,+(r.time-from).toFixed(2)])});}return heard;}

test('four tracks have the 3D rules, the others are left alone',()=>{
  for(const id of ['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint'])assert.equal(R.supportato(id),true,id);
  for(const id of ['garage-grid','giardino-mini-gp','lab-finale'])assert.equal(R.supportato(id),false,id);
  assert.equal(R.crea({trackId:'garage-grid'},[]),null);
});
test('the kerbs of the rule are the ones the scene draws, and the shipped scene comes from these sources',()=>{
  const out=execFileSync(process.execPath,[path.join(root,'palco3d/strumenti/cordoli.mjs'),'--controlla'],{encoding:'utf8'});
  assert.match(out,/cordoli allineati: Colazione Turbo, .* (7[6-9]|8[0-4]) cereali su cento/);assert.match(out,/cordoli allineati: Box di Biliardo, .* (7[8-9]|8[0-2]) fiches su cento/);
  assert.match(out,/cordoli allineati: Desk Drift, .* (7[8-9]|8[0-2]) graffette su cento/);assert.match(out,/cordoli allineati: Bagno Sprint, .* (7[8-9]|8[0-3]) bolle su cento/);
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
  assert.equal(props.filter(o=>o.type==='palco-3d').length,D.oggetti.length);assert.equal(props.length,3+D.oggetti.length+D.cancello.length+1);
  const bridge=props.find(o=>o.type==='palco-ponte');assert.ok(bridge&&!bridge.solid,'one object for the whole bridge; the drivers of the CPU do not steer around it');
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
// --- the bread bridge, as wide as it is drawn. A point of the bridge: `t` along it, `v` pixels to the side.
const BR=K.breakfastBridge,A0=K.shortcutPoint(0),at=(t,v=0,o={})=>car({x:A0.x+Math.cos(BR.angle)*t*BR.length-Math.sin(BR.angle)*v,y:A0.y+Math.sin(BR.angle)*t*BR.length+Math.cos(BR.angle)*v,a:BR.angle,speed:260,...o});
test('breakfast: the bread holds whoever drives on it, as wide as it is drawn',async()=>{
  const {PONTE}=await import('../palco3d/colazione-turbo/pista.js');assert.equal(D.ponte,Math.round(PONTE.mezza*45),'the rule reads the width from the scene');
  for(const v of [-50,-30,0,30,50])assert.equal(R.ponte.breakfastEntry(at(.01,v),at(-.004,v)),true,`${v} pixels from the middle`);
  for(const v of [-60,60])assert.equal(R.ponte.breakfastEntry(at(.01,v),at(-.004,v)),true,`${v}: half of the car on the bread is enough`);
  for(const v of [-72,72])assert.equal(R.ponte.breakfastEntry(at(.01,v),at(-.004,v)),false,`${v}: beside the bread`);
  assert.equal(K.breakfastEntry(at(.01,30),at(-.004,30)),false,'the 2D game asks for the whole car inside 35 pixels: that is where the car sank into the bread');
  assert.equal(R.ponte.breakfastEntry(at(.03),at(.02)),true,'also from the side, while the bread is still low');
  assert.equal(R.ponte.breakfastEntry(at(.08),at(.07)),false);assert.equal(R.ponte.breakfastEntry(at(.01,0,{a:BR.angle+Math.PI}),at(-.004)),false,'not backwards');
  assert.equal(R.ponte.breakfastEntry(at(.01,0,{jump:.3}),at(-.004)),false,'not in the air');
});
test('breakfast: on the bridge a car falls where the bread and the juice box end, not before',()=>{
  const ev=(t,v,o,t0=t-.004)=>R.ponte.breakfastBridgeEvent(at(t,v,o),at(t0,v,o)),up={breakfastRampStage:'ascent'},deck={breakfastRampStage:'deck'},air={breakfastRampStage:'flight',bridgeTakeoff:true};
  for(const v of [-50,0,50]){assert.equal(ev(.1,v,up),'roll');assert.equal(ev(.151,v,up),'launch');assert.equal(ev(.4,v,air),'land');assert.equal(ev(.6,v,deck),'roll');assert.equal(ev(.9,v,deck),'roll');assert.equal(ev(.99,v,deck),'exit');}
  for(const v of [-62,62]){assert.equal(ev(.1,Math.sign(v)*72,up),'edge');assert.equal(ev(.6,v,deck),'edge');assert.equal(ev(.4,v,air),'land','half of the car on the box');assert.equal(ev(.4,Math.sign(v)*72,air),'miss');}
  assert.equal(ev(.3,0,air),'miss','too slow: into the gap');assert.equal(ev(.3,0,{...air,jump:.2}),'air');assert.equal(ev(.33,0,deck),'edge','back into the gap');
  assert.equal(ev(-.01,0,up,.005),'scende','rolling back off the bread is not a fall');assert.equal(ev(.02,72,up),'scende','nor is leaving it where it is low');
  assert.equal(ev(.985,60,deck),'exit');
});
test('breakfast: who takes the bread with half a car is led onto it while climbing',()=>{
  for(const v of [-64,64,20]){const c=at(.01,v,{onBridge:true,breakfastRampStage:'ascent'}),r=race([c]);let n=0;while(K.breakfastProjection(c).t<BR.lip){c.x+=Math.cos(c.a)*c.speed/60;c.y+=Math.sin(c.a)*c.speed/60;R.libera(c,1/60,r);n++;}
    const end=K.breakfastProjection(c).lateral;if(v===20)assert.ok(Math.abs(end-20)<.01,'nobody is moved in the middle');else assert.ok(Math.abs(end)<=D.ponte-4,`${v} -> ${end} in ${n} steps`);}
});
test('breakfast: whoever falls slides down beside the juice box and starts again from the fork after a second',()=>{
  for(const [t,v] of [[.6,54],[.5,-54],[.1,55]]){
    const c=at(t,v),r=race([c]),a={elapsed:0};let n=0;while(!R.ponte.caduto(c,a,1/60,r)){n++;assert.ok(n<120);if(n===20)assert.ok(Math.abs(K.breakfastProjection(c).lateral)>=D.ponte+c.width/2,`${t}: ${K.breakfastProjection(c).lateral}`);}
    assert.ok(n/60>.9&&n/60<1.2,n/60+' s');}
  const gap=at(.33,0),q=race([gap]);for(let i=0;i<30;i++)R.ponte.caduto(gap,{elapsed:0},1/60,q);const u=K.breakfastProjection(gap).t*BR.length;
  assert.ok(u>BR.lip*BR.length+20&&u<BR.deckStart*BR.length-20,'in the gap it stands between bread and box');
});
test('breakfast: bread and juice box are solid for a car on the table, from every side',()=>{
  const push=(c,open=true)=>{const r=race([c]);r.regole3d.aperto=open;let hit=false;for(let i=0;i<240;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(c.a)*c.speed/60;c.y+=Math.sin(c.a)*c.speed/60;hit=R.ponte.fianco(c,old,r,K.resolveCarObstacle)||hit;c.speed=Math.min(160,c.speed+4);c.hitVX=c.hitVY=0;}return [hit,K.breakfastProjection(c)];};
  for(const side of [-1,1])for(const t of [.1,.5,.8]){const [hit,q]=push(at(t,side*150,{a:BR.angle-side*Math.PI/2,speed:160,physicsModern:true}));assert.ok(hit);assert.ok(q.lateral*side>D.ponte+15,`${t}: ${q.lateral}`);}
  const [front,f]=push(at(.25,0,{speed:160,physicsModern:true}));assert.ok(front);assert.ok(f.t<BR.deckStart,'the face of the box stops who fell into the gap');
  const [toe]=push(at(.02,150,{a:BR.angle-Math.PI/2,speed:120,physicsModern:true}));assert.equal(toe,false,'where the bread is low it can be crossed');
  const [shut,s]=push(at(.1,150,{a:BR.angle-Math.PI/2,speed:160,physicsModern:true}),false);assert.equal(shut,false,'before the toast lands there is only cloth: '+s.lateral);
  const on=at(.6,0,{onBridge:true});assert.equal(R.ponte.fianco(on,on,race([on]),K.resolveCarObstacle),false,'who is on top does not feel it');
});
test('a car pushing against a fixed thing turns towards the free side instead of standing there',()=>{
  const run=(dy,o={})=>{const c=car({x:500,y:500,a:0,speed:8,...o}),r=race([c],[],'box-di-biliardo');for(let i=0;i<45;i++){r.time+=1/60;R.tocca(c,{x:560,y:500+dy},r);R.libera(c,1/60,r);}return c.a;};
  assert.ok(run(12)<-.5,'thing on the right: to the left '+run(12));assert.ok(run(-12)>.5);assert.ok(run(12,{steer:1})>.5,'the driver decides');
  assert.equal(run(12,{speed:120}),0,'not while passing by');assert.equal(run(12,{jump:.4}),0);assert.equal(run(12,{reverseRecovery:.5}),0,'not while backing out');
  const c=car({x:500,y:500,a:0,speed:8}),r=race([c]);for(let i=0;i<10;i++){r.time+=1/60;R.tocca(c,{x:560,y:512},r);R.libera(c,1/60,r);}assert.equal(c.a,0,'a short touch changes nothing');
  r.time+=1;R.libera(c,1/60,r);assert.equal(c.a,0,'nor does an old one');
});
test('the CPU finds the way around the oil along the road, in the bends too, and inside the lane',()=>{
  for(const [id,G,half] of [['colazione-turbo',{L:K.TRACK_LENGTH,P:K.trackPoint,T:K.tangent},118],['box-di-biliardo',{L:B.length,P:B.point,T:B.tangent},B.laneHalf]]){
    const place=(p,v)=>{const m=G.P(p),a=G.T(p);return {x:m.x-Math.sin(a)*v,y:m.y+Math.cos(a)*v};},side=(q,p)=>{const m=G.P(p),a=G.T(p);return (q.y-m.y)*Math.cos(a)-(q.x-m.x)*Math.sin(a);};
    let turned=0;for(let i=0;i<60;i++)for(const v of [-22,14]){const p=.02+i/62,far=170,at=p+far/G.L,c=car({...place(p,0),a:G.T(p),p,routeStableP:p,speed:270}),oil={...place(at,v),r:30,t:9,owner:3},r=race([c],[],id,{oils:[oil]});
      const plan=R.schiva(c,r,{pace:1},place(p+100/G.L,0));assert.ok(plan,`${id} ${p.toFixed(3)}: no way found`);const w=c.varco3d.v;
      assert.ok(Math.abs(w-side(oil,at))>=30+c.width*.375,`${id} ${p.toFixed(3)}: passes at ${w}, oil at ${v}`);assert.ok(Math.abs(w)<=half-c.width/2-5);turned++;}
    assert.equal(turned,120);
    const c=car({...place(.3,0),a:G.T(.3),p:.3,routeStableP:.3,speed:270}),t=place(.3+100/G.L,0);
    assert.equal(R.schiva(c,race([c],[],id,{oils:[]}),{pace:1},t),null);assert.equal(R.schiva(c,race([c],[],id,{oils:[{...place(.8,0),r:30,t:9,owner:3}]}),{pace:1},t),null,'too far away');
    assert.equal(R.schiva(c,race([c],[],id,{oils:[{...place(.3+150/G.L,0),r:30,t:9,owner:3}]}),{pace:.8},t),null,'easy drivers keep falling for it');}
});
test('billiards: a car still under the cushion when the race ends gets the time it would really make',()=>{
  const w=vm.createContext({console,performance:{now:()=>0}});w.window=w;for(const f of [CORE,BOX,'src/shared/core/legacy-online+main+r22d/25b-race-classification.js'])vm.runInContext(read(f),w,{filename:f});
  const pace=(laps,cross)=>({laps,lap:2,cross,samples:[]}),grid=rules=>({trackId:'box-di-biliardo',mode:'race',time:66,regole3d:rules,cars:[car({id:0,done:true,finishTime:66,lapsCompleted:3}),
    car({id:1,lapsCompleted:2,p:.62,resultPace:pace([23,23],46)}),car({id:2,lapsCompleted:2,p:.43,boxTransit:1.9,resultPace:{...pace([22,22],44),samples:[{t:62,p:2.4},{t:66,p:2.43}]}})]});
  const now=w.TTRClassification.freeze(grid({})),old=w.TTRClassification.freeze(grid(null)),of=(l,id)=>l.find(q=>q.id===id);
  const real=66+1.9+(1-w.TTRBoxTrack.exit)*22;assert.ok(Math.abs(of(now,2).time-real)<.6,`${of(now,2).time} instead of ${real}`);
  assert.deepEqual(plain(now.map(q=>q.id)),[0,2,1],'who comes out of the pocket is ahead of who is still on the long way round');assert.ok(now.every((q,i)=>i===0||q.time>now[i-1].time));
  assert.ok(of(old,2).time>real+6,'the 2D game keeps its own estimate');assert.deepEqual(plain(old.map(q=>q.id)),[0,1,2]);
});
test('almonds and chips fall once, when the leader gets there, and are heard only by who is near',()=>{
  for(const [id,before,when] of [['colazione-turbo',2.15,2.21],['box-di-biliardo',1.9,1.94]]){
    const at=v=>({lapsCompleted:Math.floor(v),p:v%1}),me=car({id:0}),lead=car({id:1,...at(before)}),r=race([me,lead],[],id);R.passo(r,null);assert.equal(r.regole3d.pioggia,null,id);
    Object.assign(lead,at(when));R.passo(r,null);assert.equal(r.regole3d.pioggia,r.time,id);const t0=r.time;r.time+=5;R.passo(r,null);assert.equal(r.regole3d.pioggia,t0,'once');
    const hear=far=>{const c=car({id:0}),l=car({id:1,...at(when)}),q=race([c,l],[],id);R.passo(q,null);const D3=R.pioggia(id);c.x=D3.x+far;c.y=D3.y;return open(q,4).map(e=>e[0]).filter(n=>D3.suoni.some(k=>k[1]===n)).length;};
    assert.ok(hear(100)>=4,id+' near '+hear(100));assert.equal(hear(2500),0,id+' far');}
});
test('billiards: the tower of chips stands beside the road, is solid until it falls and then blocks nobody',async()=>{
  const {PILA}=await import('../palco3d/box-di-biliardo/pista.js'),r=race([car(),car({id:1})],[],'box-di-biliardo'),props=[];r.regole3d=R.crea(r,props);const q=props.find(o=>o.type==='palco-pila');
  assert.ok(q&&q.solid);assert.ok(Math.hypot(q.x-PILA.x*45,q.y-PILA.z*45)<1,'the one that is drawn');
  let d=1e9;for(let i=0;i<2000;i++){const p=B.point(i/2000);d=Math.min(d,Math.hypot(p.x-q.x,p.y-q.y));}assert.ok(d>94+q.r,'off the road: '+d);
  Object.assign(r.cars[1],{lapsCompleted:1,p:.95});R.passo(r,null);r.time+=2;R.passo(r,null);assert.equal(q.solid,false);
});
test('breakfast: the orange slice and the half orange stand apart, both away from the line inside the bend',async()=>{
  const {SPICCHIO,META,TAGLIO}=await import('../palco3d/colazione-turbo/pista.js'),props=[{type:'orange_bump',x:1,y:2,r:29}];race([car()],props);
  assert.deepEqual([props[0].x,props[0].y],[Math.round(SPICCHIO.x*45),Math.round(SPICCHIO.z*45)],'the rule feels it where it is drawn');
  assert.ok(Math.hypot(SPICCHIO.x-META.x,SPICCHIO.z-META.z)>5,'two different places');
  assert.ok(Math.min(...TAGLIO.slice(1).map(([x,z])=>Math.hypot(x-SPICCHIO.x,z-SPICCHIO.z)))>2);
});
test('billiards: a ball covers the golden pocket on lap 1 and is potted, with its noise, when the leader starts lap 2',()=>{
  const lead=car({id:1}),mine=[{type:'box-ball',n:9,movable:true}],props=[...mine,{type:'box-proxy'}],r=race([car(),lead],props,'box-di-biliardo',{boxBalls:mine.slice()});
  const [ball,white]=r.regole3d.cancello,A=B.entryPocket;assert.equal(props.length,5,'nothing of the game is taken away, the tower of chips is added');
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
// Online the server decides when things happen; the phone gets the time and plays the same scene from there.
test('online: the phone opens the shortcut and drops the last-lap objects at the times of the server, with the same sounds',()=>{
  for(const trackId of ['colazione-turbo','box-di-biliardo','desk-drift']){
    const near={'colazione-turbo':[1589,819],'box-di-biliardo':[900,1250],'desk-drift':[2190,1850]}[trackId]; // where things fall: they are heard
    const lead=car({id:1,x:near[0],y:near[1],lapsCompleted:1,p:.6}),mine=race([lead],[],trackId),theirs=race([car({id:1,x:near[0],y:near[1]})],[],trackId);
    const heard={mine:[],theirs:[]},ear=k=>({sfx:n=>heard[k].push([n,+mine.time.toFixed(2)])});let opened=null,moved=null,rain=null;
    for(let i=0;i<60*14;i++){
      mine.time=theirs.time=10+i/60;if(i===60*6){lead.lapsCompleted=2;lead.p=.97;}
      R.passo(mine,ear('mine'));moved=mine.regole3d.mossa;rain=mine.regole3d.pioggia;
      R.segui(theirs,moved,rain,ear('theirs'));
      if(mine.regole3d.aperto&&opened===null)opened=mine.time;
      assert.equal(theirs.regole3d.aperto,mine.regole3d.aperto,`${trackId} ${mine.time}`);
    }
    assert.ok(opened&&moved&&rain,`${trackId} ${opened} ${moved} ${rain}`);assert.deepEqual(heard.theirs,heard.mine,trackId);
    assert.ok(heard.mine.length>5,`${trackId} ${heard.mine}`);
  }
});
test('online: who comes back in the middle of a race finds the shortcut as it is and does not hear the past',()=>{
  const r=race([car({x:2190,y:1850})],[],'desk-drift',{time:90}),heard=[];
  R.segui(r,40,88,{sfx:n=>heard.push(n)});
  assert.equal(r.regole3d.aperto,true);assert.deepEqual(plain(heard),['matita'],'only what falls now, not the jar and the pencils of two seconds ago');
  const early=race([car()],[],'desk-drift',{time:20});for(let i=0;i<300;i++){early.time+=1/60;R.segui(early,null,null,null);}
  assert.equal(early.regole3d.aperto,false,'nothing opens before the server says so');assert.equal(early.regole3d.pioggia,null);
});
test('online: the car of the player feels the same kerbs as on the server, without being moved by them',()=>{
  const q=D.pezzi[20],n=[q[2]/100,q[3]/100],a=Math.atan2(n[1],n[0]),from={x:q[0]-n[0]*60,y:q[1]-n[1]*60,a,speed:280};
  const real=car(from),r=race([real]),seen=car(from),o=race([seen]);let hits=0;const told=[];
  for(let i=0;i<30;i++){for(const c of [real,seen]){c.x+=Math.cos(a)*280/60;c.y+=Math.sin(a)*280/60;}
    const before=r.regole3d.colpi.length;R.cordolo(real,r,null);hits+=r.regole3d.colpi.length-before;
    const was={...seen};told.push(...R.sfiora(seen,o));for(const k of ['x','y','a','speed','hitVX','hitVY','hitYaw'])assert.equal(seen[k],was[k],k);}
  assert.ok(hits>=1);const which=l=>plain(l.map(e=>[e.pezzo,e.lato,e.struscia]));assert.deepEqual(which(told),which(r.regole3d.colpi));assert.ok(o.regole3d.via.every(v=>v===-1));
});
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
  for(const id of ['box-di-biliardo','desk-drift','bagno-sprint'])assert.equal(wanted({selectedTrackId:id})('race'),true,id);assert.equal(wanted({selectedTrackId:'garage-grid'})('race'),false);
  assert.equal(wanted({TTRModeConfigs:{race:{vista:'2d'}}})('race'),false,'only tests ask for 2D');
});
test('the camera comes all the way down to the cars first; only then the lights and the countdown start',async()=>{
  const {creaStato}=await import('../palco3d/motore/stato.js'),me=car({done:false,speed:0}),heard=[];
  const race={mode:'race',trackId:'colazione-turbo',time:0,countdown:3,intro3d:2.8,paused:false,finished:false,cars:[me],player:me,pickups:[],oils:[],startGreenUntil:0};
  const step=run(shipped('main','10-simulation-and-track-catalog','update'),{race,clock:0,innerWidth:900,innerHeight:400,onlineSession:null,syncAudio(){},
    SND:{sfx:n=>heard.push(n)},ttrRaceTiming:{advanceCountdown(dt){race.countdown-=dt;}}});
  const view=creaStato({terreno:()=>0,stato:{nuova(){},quadro(){},quota:()=>0}}),pan=[];let waited=0;
  assert.equal(view.quadro(race,c=>c,0).pano,1,'the whole track is seen first');
  while(race.countdown===3&&waited<600){const g=view.quadro(race,c=>c,1/60);pan.push(g.pano);if(race.intro3d>0){assert.equal(g.via,null,'no light yet');assert.deepEqual(heard,[]);}step(1/60);waited++;}
  assert.ok(waited>150&&waited<200,`${waited} steps`);for(let i=1;i<pan.length;i++)assert.ok(pan[i]<=pan[i-1]);assert.equal(pan.at(-1),0);assert.equal(pan.at(-8),0,'it is already still');
  assert.deepEqual(heard,['count'],'the first beep is the one of the first light');assert.equal(view.quadro(race,c=>c,1/60).pano,0);assert.ok(view.quadro(race,c=>c,1/60).via>2.9);
  // without the stage nothing waits, and who asked the phone for less motion starts next to the cars
  const attach=shipped('main','07-results-loading','ttrPalcoAttach');assert.match(attach,/prefers-reduced-motion:reduce\)'\)\.matches\?0:PALCO_INTRO/);
  assert.match(shipped('main','13-race-rendering','renderPalco3D'),/const lights=!\(race\.intro3d>0\)&&/);
});
test('the real server hands out every file of the 3D stage, and the offline copy has them too',async()=>{
  // The first build was refused by the server: it answers 404 to every file type it does not know, and .bin was one of them.
  const http=require('node:http'),{staticHandler}=require('../src/runtime-root/r45-real-play-static.cjs');
  const map=JSON.parse(read('config/runtime-map.json')).files,mine=map.filter(e=>/^site\/(assets\/palco3d\/|js\/70)/.test(e.target));
  assert.equal(mine.length,30);assert.ok(mine.some(e=>e.target.endsWith('LICENZA-three.txt')),'three.js is MIT: its notice travels with it');assert.equal(mine.filter(e=>e.target.endsWith('.bin')).length,20);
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
test('no wheel is ever below the ground you see: slopes, steps, landings with the nose down, every car',async()=>{
  const {ruote,terra,pendenza,alza}=await import('../palco3d/motore/appoggio.js'),{terreno,SPICCHIO,COLTELLO,P}=await import('../palco3d/colazione-turbo/pista.js');
  let lifted=0;for(const q of K.profiles){
    const b=fs.readFileSync(path.join(root,'assets/main/palco3d/auto',q.id+'.bin')),n=b.readUInt32LE(4),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let j=0;j<3;j++)p[i*3+j]=b.readInt16LE(20+i*16+j*2)/8192;
    const W=ruote(p);assert.equal(W.length,4,q.id);for(const w of W)assert.ok(Math.abs(w.a)>.25&&Math.abs(w.a)<.6&&Math.abs(w.b)>.18&&Math.abs(w.b)<.55,`${q.id} ${JSON.stringify(w)}`);
    const spots=[[SPICCHIO.x+.3,SPICCHIO.z],[SPICCHIO.x-.6,SPICCHIO.z+.2],[COLTELLO.a.x,COLTELLO.a.z],...P.filter((_,i)=>i%90===0).map(o=>[o.x,o.z])];
    for(const [x,z] of spots)for(let k=0;k<6;k++){const ra=k*1.05,h=terra(W,x,z,ra,terreno),lie=pendenza(W,h);
      for(const [bec,rol] of [[lie.bec,lie.rol],[-.36,.06],[.3,-.08]]){const y=terreno(x,z),up=alza(W,x,y,z,ra,rol,bec,terreno);assert.ok(up>=0&&up<.5);if(up>.05)lifted++;
        for(const {a,b} of W){const u=a*Math.cos(bec),w=a*Math.sin(bec)*Math.sin(rol)+b*Math.cos(rol),g=terreno(x+Math.cos(ra)*u-Math.sin(ra)*w,z+Math.sin(ra)*u+Math.cos(ra)*w);
          assert.ok(y+up+a*Math.sin(bec)*Math.cos(rol)-b*Math.sin(rol)>=g-1e-6||g-y>=.42,`${q.id} at ${x.toFixed(1)},${z.toFixed(1)}`);}}}}
  assert.ok(lifted>500,'the nose-down poses do need it');
  const {stato}=await import('../palco3d/colazione-turbo/stato.js'),{PONTE,fuoriDa}=await import('../palco3d/colazione-turbo/pista.js'),under=(u,v,o,g)=>{const q=fuoriDa(PONTE,u,v);return stato.suolo(q.x,q.z,{c:o},g);};
  for(const v of [0,PONTE.mezza-.03,.03-PONTE.mezza]){const low=PONTE.lungo-.6;assert.ok(under(low,v,{},{aperta:false})>.25,'the edge of the bread carries a wheel like its middle');
    assert.ok(under(.5,v,{},{aperta:true})>.2);assert.ok(under(.5,v,{},{aperta:false})<.1,'no bread, no height');assert.ok(under(PONTE.lungo/2,v,{onBridge:true},{aperta:true})>1.3);assert.ok(under(PONTE.lungo/2,v,{},{aperta:true})<.1);}
  const W=[{a:.3,b:.2},{a:.3,b:-.2},{a:-.3,b:.2},{a:-.3,b:-.2}];assert.deepEqual(terra(W,0,0,0,x=>x>.1?2:0),[0,0,0,0],'a wall is not a step to stand on');
  const up=pendenza(W,terra(W,0,0,0,x=>x*.3));assert.ok(Math.abs(up.bec-Math.atan(.3))<1e-9&&Math.abs(up.rol)<1e-9,'uphill the nose goes up');
  const side=pendenza(W,terra(W,0,0,0,(x,z)=>z*.3));assert.ok(side.rol<0&&Math.abs(side.bec)<1e-9);
  assert.match(read('palco3d/motore/palco.js'),/alza\(R4, c\.rx, c\.rh, c\.rz, c\.ra, c\.rol, c\.bec, suolo\)/);
});
test('the tower of chips falls onto the road, comes to rest on the table and moves out of the way of the cars',async()=>{
  const {creaPila,muoviPila}=await import('../palco3d/box-di-biliardo/pila.js'),{PILA,NASO,terreno}=await import('../palco3d/box-di-biliardo/pista.js');
  const run=(seed,cars=[],seconds=9)=>{let s=seed;const caso=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;},l=creaPila(caso);muoviPila(l,null,1/60,cars);
    assert.ok(l.every((o,i)=>Math.abs(o.y-PILA.spessa*(i+.5))<1e-9&&Math.hypot(o.x-PILA.x,o.z-PILA.z)<.08),'it stands still before');for(let t=0;t<seconds;t+=1/60)muoviPila(l,t,1/60,cars);return l;};
  let road=0;for(let seed=1;seed<13;seed++){const l=run(seed*977);assert.ok(l.every(o=>o.fase==='ferma'),seed+': '+l.map(o=>o.fase));
    for(const o of l){assert.ok(o.y>=terreno(o.x,o.z)+PILA.spessa/2-1e-6);assert.ok(o.x>NASO.x0&&o.x<NASO.x1&&o.z>NASO.z0&&o.z<NASO.z1);if(B.nearest({x:o.x*45,y:o.z*45}).distance<B.laneHalf)road++;}}
  assert.ok(road/12>=4,'chips on the road: '+road/12);assert.deepEqual(run(5),run(5),'the same dice, the same fall');
  for(const [k,v,edge] of [['x','vx',NASO.x0],['x','vx',NASO.x1],['z','vz',NASO.z0],['z','vz',NASO.z1]]){const t=run(3),q=t[0],way=edge>10?1:-1;Object.assign(q,{fase:'trottola',tilt:.3,[k]:edge-way,[v]:9*way});
    for(let i=0;i<120;i++)muoviPila(t,20,1/60,[]);assert.ok(way*(edge-q[k])>.3,'the cushion sends it back: '+k+' '+q[k]);}
  const l=run(977),o=l.find(q=>B.nearest({x:q.x*45,y:q.z*45}).distance<B.laneHalf),x0=o.x,c={rx:o.x-1.5,rz:o.z,ra:0,vxu:6.5,vzu:0};
  for(let i=0;i<60;i++){c.rx+=6.5/60;muoviPila(l,20,1/60,[c]);assert.ok(Math.hypot(o.x-c.rx-.3,o.z-c.rz)>.55||o.y>.5,'not inside the car');}assert.ok(o.x-x0>1,'pushed along: '+(o.x-x0));
});
test('the race looks at the outside of every car: no face of a body is turned inside out',()=>{
  // Graphics cards skip a face seen from its back. The first models had from 3 to 57 per cent of what you see turned the wrong way: roofs and
  // windscreens were missing, the inside showed through and the outline ran over the bodywork. Drawn here from the race angle, on eight sides.
  const L=150,E=48*Math.PI/180,Z=new Float32Array(L*L),F=new Float32Array(L*L); // nearest face of any side, nearest face the card draws
  for(const p of K.profiles){
    const b=fs.readFileSync(path.join(root,'assets/main/palco3d/auto',p.id+'.bin')),n=b.readUInt32LE(4),m=(b.readUInt32LE(8)+b.readUInt32LE(12)+b.readUInt32LE(16))/3,I=20+n*16;let good=0,bad=0;
    for(let q=0;q<8;q++){const A=q*Math.PI/4+.2,d=[Math.cos(E)*Math.cos(A),Math.sin(E),Math.cos(E)*Math.sin(A)],r=[Math.sin(A),0,-Math.cos(A)],u=[d[1]*r[2]-d[2]*r[1],d[2]*r[0]-d[0]*r[2],d[0]*r[1]-d[1]*r[0]];Z.fill(-1e9);F.fill(-1e9);
      for(let t=0;t<m;t++){const v=[0,1,2].map(k=>{const o=20+16*b.readUInt16LE(I+(t*3+k)*2),c=[0,2,4].map(j=>b.readInt16LE(o+j)/8192);return[r,u,d].map(e=>c[0]*e[0]+c[1]*e[1]+c[2]*e[2]);}),[P,Q,R]=v.map(c=>[c[0]*L*.6+L/2,c[1]*L*.6+L/3,c[2]]);
        const D=(Q[0]-P[0])*(R[1]-P[1])-(R[0]-P[0])*(Q[1]-P[1]);if(Math.abs(D)<1e-6)continue;
        for(let y=Math.max(0,Math.floor(Math.min(P[1],Q[1],R[1])));y<=Math.min(L-1,Math.max(P[1],Q[1],R[1]));y++)for(let x=Math.max(0,Math.floor(Math.min(P[0],Q[0],R[0])));x<=Math.min(L-1,Math.max(P[0],Q[0],R[0]));x++){
          const X=x+.5-P[0],Y=y+.5-P[1],e=(X*(R[1]-P[1])-(R[0]-P[0])*Y)/D,f=((Q[0]-P[0])*Y-X*(Q[1]-P[1]))/D;if(e<0||f<0||e+f>1)continue;
          const z=P[2]+e*(Q[2]-P[2])+f*(R[2]-P[2]),i=y*L+x;if(z>Z[i])Z[i]=z;if(D>0&&z>F[i])F[i]=z;}}
      for(let i=0;i<L*L;i++)if(Z[i]>-1e8)if(Z[i]-F[i]<.004)good++;else bad++;}
    assert.ok(good>20000,`${p.id}: ${good} points seen`);assert.ok(bad<good*.01,`${p.id}: ${(100*bad/(good+bad)).toFixed(1)} per cent of what the race sees is turned inside out`);}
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
test('the menu fetches the 3D engine and its cars once, the chosen one first, before the Garage pictures',async()=>{
  const asked=[],ctx={window:{TTRRegole3D:R},navigator:{},Promise,Set,profiles:[{id:'scatto'},{id:'tuono'},{id:'aero'}],selectedCar:2,ttrPalcoLoad:async()=>({scorta:async l=>{asked.push([...l]);}})};
  vm.createContext(ctx);vm.runInContext('let ttrPalcoStock=null;'+shipped('main','07-results-loading','ttrPalcoWarm')+';globalThis.warm=ttrPalcoWarm;',ctx);
  await ctx.warm();await ctx.warm();assert.deepEqual(asked,[['aero','scatto','tuono']]);
  ctx.navigator.connection={saveData:true};asked.length=0;vm.runInContext('ttrPalcoStock=null',ctx);await ctx.warm();assert.deepEqual(asked,[],'not when the phone asks to save data');
  assert.match(shipped('main','12-showroom-ui-and-camera','warmGarageFromMenu'),/ttrPalcoWarm\(\)\.finally\(\(\)=>\{if\(!race&&[^}]*warmAllShowroom/);
  const w=vm.createContext({self:{registration:{scope:'https://x/'},addEventListener(){}},URL,Promise,Uint8Array}),text=read('src/client/main/public/sw-r33.js');
  vm.runInContext(text.slice(0,text.indexOf('const MAX='))+';globalThis.keep=warmEligible;globalThis.stage=stageEligible;',w);
  const files=JSON.parse(read('src/client/main/public/r33-offline-manifest.json')).files.map(f=>f.path);assert.equal(files.filter(w.stage).length,21,'engine and twenty cars');
  assert.ok(files.filter(w.stage).every(w.keep));assert.equal(w.stage('assets/palco3d/../x.bin'),false);assert.match(text,/stageEligible\(b\.path\)-stageEligible\(a\.path\)/,'first in the queue');
});
test('the opening screen gets its own pictures before anything is fetched for later',()=>{
  const intro=read('src/client/main/rendering/31-r17-intro.js');assert.equal((intro.match(/preload\(\)/g)||[]).length,1);assert.match(intro,/assetLoad\.then\(\(\)=>\{try\{Promise\.resolve\(preload\(\)\)/);
});
test('a 3D race asks for the 2D cars only if the stage cannot start or stops',()=>{
  const text=read('src/client/main/core/06-game-legacy/07-results-loading.jsfrag'),load=text.slice(text.indexOf('async function openCircuitLoading('),text.indexOf('let offlineGridCursor'));assert.match(load,/cars2D=ttrVista3DWanted\(mode\)\?vista3D\.then\(ok=>ok\|\|art\(\)\):art\(\)/);assert.match(load,/Promise\.all\(\[cars2D,/);
  assert.equal((load.match(/ensureRaceReady/g)||[]).length,1);assert.match(shipped('main','13-race-rendering','renderPalco3D'),/if\(fail\)\{[\s\S]{0,240}?ensureRaceReady\(race\.cars\.map\(c=>c\.profile\.id\)\)/);
});
test('the menu, the reports and the online page all say the same release',()=>{
  const main=read('src/client/main/public/index.html'),online=read('src/client/r22d/public/index.html'),build=s=>s.match(/<meta name="ttr-build" content="([^"]+)"/)[1];
  assert.match(build(main),/^R45-RC\d+$/);assert.equal(build(online),build(main));
  assert.deepEqual([...new Set(main.match(/R45[- ·]+RC\d+/g).map(t=>t.replace(/\W+/g,'-')))],[build(main)]);
});
test('without the 3D rules the race code takes the old path',()=>{
  const sim=read('src/client/main/core/06-game-legacy/10-simulation-and-track-catalog.jsfrag');
  for(const line of sim.split('\n').filter(l=>l.includes('TTRRegole3D')))
    assert.match(line,/if\(race\.regole3d|race\.regole3d\?window\.TTRRegole3D\.ponte:Base;|=race\.regole3d&&window\.TTRRegole3D\.di\(race,'ambiente'\)\|\|DR\.environment;/,line.slice(0,80));
  assert.match(shipped('main','09-driver-input-and-race-adapters','startTableFall'),/if\(race\?\.regole3d\)/);assert.match(read('src/client/main/core/06-game-legacy/13-race-rendering.jsfrag'),/filter\(o=>!o\.finta\)/);
  assert.match(shipped('main','05-prop-collisions-powerups','contactWithProp'),/^function contactWithProp\(c,o,previous=null\)\{\s*if\(!race\?\.regole3d\)return contactWithSolid\(c,o,previous\);/);
  assert.match(shipped('main','09-driver-input-and-race-adapters','breakfastMissReturn'),/^function breakfastMissReturn\(c,dt\)\{\s*if\(race\.regole3d\)\{/);
  const ai=read('src/client/main/ai/07c-race-driver-logic.js');assert.equal((ai.match(/race\.regole3d&&!race\.regole3d\.aperto/g)||[]).length,2);assert.equal((ai.match(/regole3d/g)||[]).length,6,'only the closed shortcuts, the desk and the way around the oil');
  assert.match(ai,/race\.regole3d\?window\.TTRRegole3D\.di\(race,'guida'\)\(c,race,s\):window\.TTRDeskRules\.drive\(c,race,s\);/);
  const input=read('src/client/main/core/06-game-legacy/09-driver-input-and-race-adapters.jsfrag');
  assert.match(input,/race\.regole3d\?window\.TTRRegole3D\.di\(race,'pilota'\)\(c,race,factor\):window\.TTRR45Desk\.plan\(c,D,factor\);/);
  assert.match(input,/\(deck\?\.stesso\|\|DR\.sameOilSurface\)/);
  assert.match(ai,/if\(race\.regole3d&&race\.oils\?\.length\)\{const plan=window\.TTRRegole3D\.schiva\(/);
});
