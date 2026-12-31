'use strict';
// Bagno Sprint on two levels (the plan the owner approved on 31/12/2026): the washbasin counter above, the bathtub below, a towel to go down and a bamboo board to
// come back up. What holds a car and what does not, the water that rises, the foam bridge that a rubber duck keeps shut, hair dryer, whirlpool jets, electric
// toothbrush, sliding soap, the jar of bath pearls of the last lap. It takes the place of the checks of the map of before (verify-bagno-r29-*).
const {test}=require('node:test'),assert=require('node:assert/strict'),{read,world,scene}=require('./test-fixtures/bagno-r29.cjs');
const W=world(),S=scene(W),{pista:P,cordoli:KERBS,perle:PEARLS}=S.B,{TTRCore:K,TTRBathG41:G41,TTRRegole3D:R,TTRBagno3D:Q,TTRSuoni3D:SU}=W,M=W.TTRCordoli3D['bagno-sprint'],{track:D}=G41;
const plain=x=>JSON.parse(JSON.stringify(x)),mod=(a,n)=>((a%n)+n)%n;
const car=o=>({id:0,x:0,y:0,a:0,speed:0,jump:0,jumpCd:0,hitVX:0,hitVY:0,skidVX:0,skidVY:0,lapsCompleted:0,p:.1,flags:[false,false,false],width:35,length:45,profile:K.profiles[0],...o});
function race(cars,props=D.props.map(o=>({...o})),more={}){const r={trackId:'bagno-sprint',mode:'race',time:10,cars,player:cars[0],recoveryHistory:[],oils:[],...more};r.regole3d=R.crea(r,props);return r;}
const [WX,WY,WRX,WRY]=M.acqua,wet=(x,y,k=1)=>{const [X,Y,a,b]=Q.lago(k);return Math.hypot((x-X)/(a-14),(y-Y)/(b-14))<1;};
const full=r=>{r.regole3d.sale=r.time-99;return r;}; // the tub already filled
const heard=(r,seconds,only=/./)=>{const h=[],from=r.time;for(let i=0;i<=seconds*60;i++){r.time=from+i/60;R.passo(r,{sfx:n=>only.test(n)&&h.push([n,+(r.time-from).toFixed(2)])});}return h;};
// Drives a car with the rules of the road, step by step: straight on, or turning as `wheel` says.
function drive(c,r,steps,wheel=()=>0){const log=[];for(let i=0;i<steps;i++){const old={x:c.x,y:c.y};r.time+=1/60;c.a+=wheel(c)/60;
  c.x+=(Math.cos(c.a)*c.speed+c.hitVX)/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVX*=.9;c.hitVY*=.9;c.jump=Math.max(0,c.jump-1/60);c.jumpCd=Math.max(0,c.jumpCd-1/60);
  const ok=Q.ambiente(c,old,1/60,r,(q,why)=>{log.push('recover '+why);return false;},{sfx:n=>log.push(n)});
  log.push({x:c.x,y:c.y,on:!!c.onBridge,over:c.sopra3d||null,p:c.routeStableP});if(!ok)break;}return log;}
const turn=(c,x,y,k=6,most=3.4)=>{const e=Math.atan2(y-c.y,x-c.x)-c.a;return Math.max(-most,Math.min(most,Math.atan2(Math.sin(e),Math.cos(e))*k));};
const foam=(t,v=0,o={})=>{const q=D.shortcutPoint(t),a=D.shortcutTangent(t);return car({x:q.x-Math.sin(a)*v,y:q.y+Math.cos(a)*v,a,speed:230,p:D.entry,routeStableP:D.entry-.002,shortcutEntered:0,shortcutCompleted:0,...o});};
const along=c=>{const b=D.shortcutNearest(c),m=D.shortcutPoint(Math.min(1,b.t+.08));return turn(c,m.x,m.y);};
const at=(p,side=0,o={})=>{const q=D.point(p),a=D.tangent(p);return car({x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,p:mod(p,1),routeStableP:mod(p,1),lastP:mod(p,1),...o});};
// keeps its place on the road, `side` pixels from the middle
const keep=(side)=>{let last=null;return c=>{const q=K.nearestTrackWindow(c,D.points,last??c.routeStableP,.05);last=q.p;const m=at(q.p+.011,side);return turn(c,m.x,m.y,7,4);};};
const roadSide=(x,y)=>{const q=K.nearestTrack({x,y},D.points),a=D.tangent(q.p),m=D.point(q.p);return {p:q.p,d:q.distance,side:(y-m.y)*Math.cos(a)-(x-m.x)*Math.sin(a)};};

test('Bagno Sprint has two maps: races seen in 3D use the one of the owner, on two levels; everything else keeps the first',()=>{
  assert.deepEqual([D.world.w,D.world.h,D.laneHalf],[3600,2500,126]);assert.deepEqual([D.length,D.shortcutLength].map(v=>Math.round(v)),[9865,1727]);assert.deepEqual([D.entry,D.exit].map(v=>+v.toFixed(3)),[.414,.62]);
  assert.deepEqual(plain([D.pool.x,D.pool.y,D.pool.rx,D.pool.ry]),[2505,1645,505,280]);
  // eight times the road changes side, each time by more than forty degrees (the map of before: five)
  let bends=0,sum=0,sign=0;for(let i=0;i<=1000;i++){const d=K.angleDiff(D.tangent((i+1)/1000),D.tangent(i/1000)),s=Math.abs(d)<.004?0:Math.sign(d);if(s&&s!==sign){if(Math.abs(sum)>.7)bends++;sum=0;sign=s;}sum+=d;}if(Math.abs(sum)>.7)bends++;
  assert.equal(bends,8);
  const old=W.TTRBathTrack,rules=W.TTRBathRules,desk=W.TTRDeskTrack;assert.notEqual(old,D);assert.equal(R.pista('bagno-sprint',true),D);assert.notEqual(R.pista('bagno-sprint',false),D);
  assert.equal(R.mappa('bagno-sprint',true),D);assert.deepEqual([W.TTRBathTrack===D,W.TTRBathRules===G41.rules,W.TTRDeskTrack===desk],[true,true,true]);
  assert.equal(R.mappa('desk-drift',true).world.w,4300);assert.deepEqual([W.TTRBathTrack===old,W.TTRBathRules===rules],[true,true],'one new map at a time');
  assert.equal(R.mappa('colazione-turbo',true),null,'a circuit with one map only');assert.deepEqual([W.TTRBathTrack===old,W.TTRDeskTrack===desk],[true,true]);
  for(const page of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'])assert.match(read(page),/const map=window\.TTRRegole3D\?\.mappa\(next,seen3D\)\|\|null;Bath=window\.TTRBathTrack;/,page);
});
test('everything solid is what the scene draws, the hidden ones too when 3D is lost; nothing is left of the map of before',()=>{
  const props=D.props.map(o=>({...o})),r=race([car()],props),of=t=>props.filter(o=>o.type===t);
  for(const t of ['bath-soap','bath-bottle'])assert.equal(of(t).length,0,t);assert.equal(of('palco-3d').length,M.oggetti.length+M.strada.length);assert.equal(of('palco-muro').length,2,'handle and neck of the electric toothbrush');
  assert.equal(r.regole3d.cancello.length,3);assert.ok(r.regole3d.cancello.every(o=>o.solid));assert.deepEqual([of('palco-pila').length,of('palco-mobile').length],[1,1],'the jar and the soap that slides');
  assert.ok(of('palco-mobile')[0].solid);assert.equal(r.regole3d.saponetta,of('palco-mobile')[0]);
  for(const page of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'])assert.match(read(page),/di\(race,'disegna2D'\)\?\.\(g,race\);/,page);
  const text=read('js/17c-bagno-sprint-g41.js');assert.doesNotMatch(text,/brushApproach|brushNarrow|touchCotton|brushRibs/,'no rule of the toothbrush bridge is left');
});
test('four kerbs out of five are soap bubbles; none stands on the road, in the water, on towel and board or against something',()=>{
  const {pezzi}=KERBS.posaCordoli(),soap=pezzi.filter(o=>o.sapone).length/pezzi.length;assert.ok(soap>.77&&soap<.84,'bubbles '+soap);assert.equal(pezzi.length,M.pezzi.length,'the race copy is the one of the scene');
  assert.ok(pezzi.length>170&&pezzi.length<260,String(pezzi.length));
  for(const [x,y] of M.pezzi){assert.equal(wet(x,y),false,`in the water: ${x},${y}`);for(const n in M.passaggi){const q=M.passaggi[n];assert.ok(y<q.da||y>q.a||Math.abs(x-Q.centro(q,y))>q.mezza+8,`on the ${n}: ${x},${y}`);}
    for(const [u,w,r] of [...M.oggetti,...M.strada,M.pila])assert.ok(Math.hypot(u-x,w-y)>r+8,`kerb ${x},${y} against ${u},${w}`);
    const o=D.sponge,dx=x-o.x,dy=y-o.y,co=Math.cos(o.a),si=Math.sin(o.a);assert.ok(Math.abs(dx*co+dy*si)>o.rx+4||Math.abs(dy*co-dx*si)>o.ry+4,`kerb ${x},${y} in the sponge`);
    for(let u=0;u<1;u+=.05){const s=Q.saponetta({time:0},u*Q.SAPONETTA.giro);assert.ok(Math.hypot(s.x-x,s.y-y)>Q.SAPONETTA.r-6,`the soap goes through the kerb ${x},${y}`);}
    assert.ok(roadSide(x,y).d>95,`on the road: ${x},${y}`);}
  const near=M.pezzi.map((q,i)=>Math.min(...M.pezzi.map((o,j)=>i===j||M.porta.includes(i)&&M.porta.includes(j)?1e9:Math.hypot(o[0]-q[0],o[1]-q[1])))).sort((a,b)=>a-b);
  assert.ok(near[0]>30,'closest '+near[0]);assert.ok(near[near.length>>1]>70,'median '+near[near.length>>1]);
});
test('three things stand on the road and cannot be moved: beside each of them there is always room for a big truck; everything else is off the road',()=>{
  assert.deepEqual([...new Set(M.strada.map(o=>o[4]))],['tubetto','flacone','latta']);
  for(let i=0;i<900;i++){const q=D.point(i/900),h=D.halfAt(i/900);for(const [x,y,r] of [...M.oggetti,M.pila,M.resta])assert.ok(Math.hypot(x-q.x,y-q.y)>h+r-6,`${x},${y} at ${i/900}`);}
  for(const [x,y,r,side,name] of M.strada){const q=roadSide(x,y),h=D.halfAt(q.p),free=side>0?h-(q.side+r):q.side-r+h;assert.ok(free>105,`${name}: ${free.toFixed(0)} px left beside ${x},${y}`);}
  // one alone is never in the way of another: at least three seconds from one to the next
  const p=[...new Set(M.strada.map(o=>o[4]))].map(n=>{const L=M.strada.filter(o=>o[4]===n).map(o=>roadSide(o[0],o[1]).p);return L.reduce((a,b)=>a+b)/L.length;}).sort((a,b)=>a-b);
  p.forEach((v,i)=>assert.ok(mod(p[(i+1)%p.length]-v,1)*D.length/320>3,'too close: '+p));
});
test('the road is never under water, at any level, and it is wider in the tub, beside the bottle and before the line',()=>{
  for(let i=0;i<1200;i++){const p=i/1200,h=D.halfAt(p);for(const s of [-1,-.5,0,.5,1]){const q=at(p,h*s);assert.equal(Math.hypot((q.x-WX)/WRX,(q.y-WY)/WRY)<1,false,`water on the road at ${p.toFixed(3)}, ${(h*s).toFixed(0)} px from the middle`);}}
  for(const [x,y] of [[2500,2100],[1090,1800],[640,320]])assert.ok(D.halfAt(D.phaseAt(x,y))>148,`wide at ${x},${y}`);assert.equal(D.halfAt(.2),126);
});
test('lap 1 has little water, around the drain; when the first car starts lap 2 the tap opens and in six seconds the tub is full',()=>{
  const lead=car({id:1,p:.99}),r=race([car(),lead]);R.passo(r,null);assert.equal(r.regole3d.sale,null);assert.equal(Q.quanta(r),Q.POCA);
  const low=Q.lago(Q.POCA),high=Q.lago(1);assert.ok(low[2]<high[2]*.86&&low[3]<high[3]*.86,plain(low)+' in '+plain(high));assert.deepEqual([...high].map(Math.round),[WX,WY,WRX,WRY]);
  for(let i=0;i<40;i++){const b=i/40*6.283,x=low[0]+Math.cos(b)*low[2],y=low[1]+Math.sin(b)*low[3];assert.ok(Math.hypot((x-WX)/WRX,(y-WY)/WRY)<1.002,'low water is inside the full one');}
  Object.assign(lead,{lapsCompleted:1,p:.01});const h=heard(r,7,/rubinetto/);assert.deepEqual(h,[['rubinetto',0]],'heard once');let last=0;
  for(let t=0;t<7;t+=.1){r.time=r.regole3d.sale+t;const k=Q.quanta(r);assert.ok(k>=last&&k<=1);last=k;}assert.equal(last,1);
  // who joins a race already under way finds the tub full, without the sound of the tap
  const late=race([car({lapsCompleted:1})]);late.regole3d.sale=undefined;assert.deepEqual(heard(late,1,/rubinetto/),[]);assert.equal(Q.quanta(late),1);
});
test('the water swallows whoever drives into it where it is seen, at any level; the ceramic around it does not',()=>{
  const shore=(k,o)=>{const [X,Y,,b]=Q.lago(k);return car({x:X-60,y:Y-b-30,a:Math.PI/2,speed:200,p:.4,routeStableP:.4,...o});};
  for(const k of [Q.POCA,1])for(const open of [false,true]){const c=shore(k),r=race([c]);if(k===1)full(r);r.regole3d.aperto=open;const log=drive(c,r,60);
    if(log.some(q=>typeof q==='string'&&q.startsWith('recover')))assert.fail(log.filter(q=>typeof q==='string').join());assert.ok(c.tableFalling>1&&c.tableFallImpact,'sinking, without the thud of a floor');assert.ok(log.includes('tuffo'));assert.ok(wet(c.x,c.y,k)&&!wet(c.x,c.y-30,k),'at the shore: '+c.y);
    assert.equal(r.regole3d.conti.acqua,1);assert.equal(c.lastValidPosition,undefined,'it starts again from its last good place on the road');}
  // on lap 1 the ring that will fill later is dry
  const [X,Y,a1,b1]=Q.lago(Q.POCA),x=WX+WRX-34,dry=car({x,y:WY,a:Math.PI/2,speed:60,p:.4,routeStableP:.4}),r=race([dry]);assert.ok(Math.hypot((dry.x-X)/a1,(dry.y-Y)/b1)>1);drive(dry,r,8);assert.ok(!(dry.tableFalling>0));
  const same=car({x,y:WY,a:Math.PI/2,speed:60,p:.4,routeStableP:.4});drive(same,full(race([same])),8);assert.ok(same.tableFalling>0,'and wet once the tub is full');
  const fly=car({x:WX+60,y:WY+40,jump:.4});assert.equal(Q.bagnato(fly,race([fly])),false,'not while in the air');
});
test('towel and bamboo board are one continuous slope as wide as the road: from any side of it and at any speed a car goes across without jumping, falling or starting again',()=>{
  for(const n of ['telo','pedana']){const q=M.passaggi[n];assert.ok(q.mezza>=148,`${n} wide ${q.mezza*2}`);// as a car feels it, from one axle to the other
    const lean=y=>{const x=Q.centro(q,y)/45;return Math.atan((P.terreno(x,(y+15)/45)-P.terreno(x,(y-15)/45))/(30/45))*57.3;},L=[];for(let y=q.da-30;y<q.a+30;y+=3)L.push(lean(y));
    assert.ok(Math.max(...L.map(Math.abs))<28.5,`${n}: ${Math.max(...L.map(Math.abs)).toFixed(1)} degrees at most`);assert.ok(Math.max(...L.slice(3).map((v,i)=>Math.abs(v-L[i])))<13,`${n}: no fold`);
    const from=D.phaseAt(Q.centro(q,n==='telo'?q.da:q.a),n==='telo'?q.da-60:q.a+60);
    for(const side of [-118,-60,0,60,118])for(const speed of [90,200,330]){const c=at(from,side,{speed}),r=race([c]),w=keep(side);let least=1e9;const log=drive(c,r,Math.round(760/speed*60),c=>{least=Math.min(least,c.speed);return w(c);});
      const said=log.filter(s=>typeof s==='string'&&(s.startsWith('recover')||s==='tuffo'));assert.deepEqual(said,[],`${n} from ${side} at ${speed}`);assert.ok(!(c.jump>0)&&!(c.tableFalling>0));assert.ok(log.some(s=>s.over===n),'it was on it');
      assert.ok(log.at(-1).over===null&&(n==='telo'?c.y>q.a-40:c.y<q.da+40),`${n}: across, at ${c.x.toFixed(0)},${c.y.toFixed(0)}`);assert.ok(least>speed*.75,'and nothing holds it back: '+least);}}
});
test('a car put back in the middle of towel or board, by a restart or at the start of an elimination round, stays on it',()=>{
  for(const n of ['telo','pedana']){const q=M.passaggi[n];for(let y=q.da+10;y<q.a;y+=40)for(const v of [-110,-50,0,50,110]){const x=Q.centro(q,y)+v,p=D.phaseAt(x,y),c=car({x,y,a:n==='telo'?Math.PI/2:-Math.PI/2,speed:46,p,routeStableP:p}),r=race([c]);assert.equal(c.sopra3d,undefined);
    const log=drive(c,r,6);assert.equal(log.filter(s=>typeof s==='string'&&s!=='bambu').join(),'');assert.ok(Math.abs(c.x-x)<4,`${n} at ${y}, ${v} from the middle: moved to ${(c.x-x).toFixed(0)}`);if(y>q.alto[0]&&y<q.alto[1])assert.equal(c.sopra3d,n);}}
});
test('along towel and board there is a wall on both sides where they are high; at the two ends one gets on and off freely',()=>{
  for(const n of ['telo','pedana']){const q=M.passaggi[n],mid=(q.alto[0]+q.alto[1])/2;
    for(const side of [-1,1]){const c=car({x:Q.centro(q,mid),y:mid,a:side>0?0:Math.PI,speed:160,p:D.phaseAt(Q.centro(q,mid),mid),routeStableP:D.phaseAt(Q.centro(q,mid),mid),sopra3d:n}),r=race([c]);drive(c,r,70);
      assert.ok(Math.abs(c.x-Q.centro(q,c.y))<=q.mezza-17.5,`${n}: held at ${(c.x-Q.centro(q,c.y)).toFixed(0)}`);assert.equal(c.sopra3d,n);assert.ok(!(c.tableFalling>0));}}
});
test('counter edge, belly of the basin and wall of the tub push a car back: nobody falls off them and nobody starts again',()=>{
  const [X,Y,mx,my,rr]=M.vasca,[CX,CY,crx,cry]=M.catino;
  const ep=D.phaseAt(2170,1000),edge=car({x:2170,y:M.filo-60,a:Math.PI/2,speed:200,p:ep,routeStableP:ep}),re=race([edge]);let most=0;for(let i=0;i<60;i++){const old={x:edge.x,y:edge.y};edge.y+=Math.sin(edge.a)*edge.speed/60;assert.equal(Q.ambiente(edge,old,1/60,re,()=>assert.fail('restarted'),null),true);most=Math.max(most,edge.y);}
  assert.ok(most<=M.filo,'never past the edge: '+most);
  for(const a of [.4,1.2,2,2.8]){const c=car({x:CX+Math.cos(a)*(crx+80),y:CY+Math.sin(a)*(cry+80),speed:200,p:.12,routeStableP:.12});c.a=Math.atan2(CY-c.y,CX-c.x);const r=race([c]);let in0=1e9;
    for(let i=0;i<60;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(c.a)*c.speed/60;c.y+=Math.sin(c.a)*c.speed/60;Q.ambiente(c,old,1/60,r,()=>{},null);in0=Math.min(in0,Math.hypot((c.x-CX)/crx,(c.y-CY)/cry));}assert.ok(in0>=1,'outside the basin: '+in0);}
  for(const [x,y,a] of [[X-mx+90,Y,Math.PI],[X,Y+my-90,Math.PI/2],[X+mx-90,Y,0],[X-mx+rr*.45,Y+my-rr*.45,2.36]]){const c=car({x,y,a,speed:240,p:D.phaseAt(x,y),routeStableP:D.phaseAt(x,y)}),r=race([c]);let far=-1e9;
    for(let i=0;i<80;i++){const old={x:c.x,y:c.y};c.x+=Math.cos(c.a)*c.speed/60;c.y+=Math.sin(c.a)*c.speed/60;Q.bordi(c,1/60,r,null);far=Math.max(far,Q.parete(c.x,c.y).d);}assert.ok(far<=29,'a little up the wall, then no further: '+far);assert.ok(!(c.tableFalling>0));}
});
test('nobody starts again where the road is good: every point of the lap, on every side of it, slow and fast, with the wind and the jets on',()=>{
  const near=(x,y)=>M.strada.some(([a,b,r])=>Math.hypot(x-a,y-b)<r+34);let n=0;
  for(const time of [23.4,27.5])for(let i=0;i<180;i++)for(const f of [-1,-.6,0,.6,1])for(const speed of [70,310]){const p=i/180,side=f*(D.halfAt(p)-8),c=at(p,side,{speed});if(near(c.x,c.y))continue;for(const k in M.passaggi){const q=M.passaggi[k];if(c.y>q.da&&c.y<q.a&&Math.abs(c.x-Q.centro(q,c.y))<q.mezza)c.sopra3d=k;}
    const r=full(race([c],undefined,{time}));r.regole3d.aperto=true;const w=keep(side);n++;
    for(let s=0;s<30;s++){const old={x:c.x,y:c.y};r.time+=1/60;c.a+=w(c)/60;c.x+=Math.cos(c.a)*c.speed/60;c.y+=Math.sin(c.a)*c.speed/60;let why='';const ok=Q.ambiente(c,old,1/60,r,(q,e)=>{why=e;return false;},null);
      if(!ok||why){const m=roadSide(old.x,old.y);assert.ok(m.d>D.halfAt(m.p)+2,`p ${p.toFixed(3)} side ${side.toFixed(0)} speed ${speed}: ${why||'falling'} at ${old.x.toFixed(0)},${old.y.toFixed(0)}`);break;}}}
  assert.ok(n>3300,String(n));
});
test('the shortcut stays shut for lap 1: the duck throws back whoever tries, squeaking, and nobody gets around it dry',()=>{
  const r=race([car()]),duck=r.regole3d.cancello;for(let i=1;i<duck.length;i++)assert.ok(Math.hypot(duck[i].x-duck[i-1].x,duck[i].y-duck[i-1].y)<duck[i].r+duck[i-1].r,'one body');
  for(const v of [-45,-20,20,45]){const aim=foam(.2,v),c=foam(.01,v/2,{speed:220,physicsModern:true}),q=race([c]);let hit=0,back=0;c.a=Math.atan2(aim.y-c.y,aim.x-c.x); // straight at it
    for(let i=0;i<100&&!(c.tableFalling>0);i++){const old={x:c.x,y:c.y};q.time+=1/60;c.x+=(Math.cos(c.a)*c.speed+c.hitVX)/60;c.y+=(Math.sin(c.a)*c.speed+c.hitVY)/60;c.hitVX*=.95;c.hitVY*=.95;Q.ambiente(c,old,1/60,q,()=>assert.fail('restarted'),null);
      for(const o of q.regole3d.cancello)if(K.resolvePropContact(c,o,{fixed:true})){const before=Math.hypot(c.hitVX,c.hitVY);R.tocca(c,o,q);hit++;back=Math.max(back,Math.hypot(c.hitVX,c.hitVY)-before);}}
    assert.ok(hit,'touched from '+v);assert.ok(back>70,'thrown back: '+back);assert.ok(q.regole3d.pizzico,'the duck rocks');assert.ok(!c.onBridge&&!c.shortcutEntered,'not in the shortcut');assert.ok(!(c.tableFalling>0),'and dry');}
  const h=[],c=foam(.12),q=race([c]);R.tocca(c,q.regole3d.cancello[1],q);R.passo(q,{sfx:n=>h.push(n)});assert.deepEqual(h.filter(n=>!['phon','getto','elettrico'].includes(n)),['papera']);
  // the duck is drawn where it stops cars, touched or not: it only rocks in its place
  const seen=read('assets/palco3d/bagno.js');assert.match(seen,/PINTA/);
});
test('while it is shut the mouth of the shortcut is not a place to stay: three seconds and the car goes back',()=>{
  const c=foam(.1,0,{speed:0,lastValidPosition:{x:1,y:1,p:.4,a:0}}),r=race([c]),t0=r.time;const log=drive(c,r,60*5);assert.equal(log.filter(s=>typeof s==='string'&&s.startsWith('recover')).join(),'recover fuori-3d');
  assert.ok(Math.abs(r.time-t0-3)<.1,'after '+(r.time-t0));const pass=at(D.entry,0,{speed:200,respawnGrace:0}),q=race([pass]);drive(pass,q,2);assert.equal(pass.respawnGrace,0,'who only drives by keeps nothing');
});
test('on lap 2 the current takes the duck away and the foam rises, in sight of the first car and long before it gets there',()=>{
  const lead=car({id:1,p:.35}),r=race([car(),lead]);R.passo(r,null);assert.equal(r.regole3d.mossa,null,'lap 1');
  Object.assign(lead,{lapsCompleted:1,p:.3});R.passo(r,null);assert.equal(r.regole3d.mossa,null,'too early');
  lead.p=.33;const h=heard(r,1.5,/papera|schiuma/);assert.deepEqual(h.map(q=>q[0]),['papera','schiuma']);assert.ok(h[1][1]>h[0][1]);
  assert.equal(r.regole3d.aperto,true);assert.ok(r.regole3d.cancello.every(o=>!o.solid));assert.ok(M.porta.length>5&&M.porta.every(n=>r.regole3d.via[n]>1e6),'the bubbles in front of it have burst');
  const v=320/D.length,open=.33+v*r.regole3d.durata;assert.ok((D.entry-open)/v>.8,'time to decide: '+(D.entry-open)/v);
  // it stays open until the end: who comes after the first one has the same road, lap after lap
  r.time+=80;R.passo(r,null);assert.equal(r.regole3d.aperto,true);
});
test('scene and rule use the same times and the same figures',()=>{
  const {APRE,PAPERA,SBARRA,ACQUA,PIANO,CAPI,RIVE,PASSAGGI,altoTelo}=P,{CADE}=PEARLS;
  const r=race([car({lapsCompleted:1,p:.35})]);R.passo(r,null);const t=Object.fromEntries(r.regole3d.suoni.map(([a,b])=>[b,a]));
  assert.equal(r.regole3d.durata,APRE.durata);assert.equal(t.papera,APRE.parte);assert.equal(t.schiuma,APRE.sale);assert.ok(APRE.finito-APRE.durata<.7&&APRE.finito>=APRE.durata);
  assert.equal(R.pioggia('bagno-sprint').crolla,CADE.batte);assert.equal(R.pioggia('bagno-sprint').suoni.find(q=>q[1]==='vaso')[0],CADE.batte);
  assert.ok(Math.abs(M.acqua[2]-D.pool.rx-14)<1&&Math.abs(M.acqua[3]-D.pool.ry-14)<1,'the shore one sees');assert.deepEqual([[...M.acqua],[...M.piano]],[[ACQUA.x,ACQUA.z,ACQUA.rx,ACQUA.rz].map(v=>Math.round(v*45)),[PIANO.x0,PIANO.z0,PIANO.x1,PIANO.z1].map(v=>Math.round(v*45))]);
  assert.equal(SBARRA.length,M.cancello.length);assert.ok(Math.abs(PAPERA.chiude.x*45-M.cancello[1][0])<1);assert.deepEqual([CAPI[0],...RIVE,CAPI[1]].map(v=>+v.toFixed(3)),[...M.schiuma]);
  for(const n of ['telo','pedana'])assert.ok(Math.abs(PASSAGGI[n].mezza*45-M.passaggi[n].mezza)<1,n);assert.equal(typeof altoTelo,'function');
  // the scene asks the rules where the soap is, how high the water stands and when dryer, jets and toothbrush are on: it has no clock of its own
  const seen=read('assets/palco3d/bagno.js');for(const f of ['quanta','soffio','acceso','saponetta','elettrico','getto'])assert.match(seen,new RegExp('REGOLE\\.'+f+'\\('),f);
});
test('open, the foam carries a car over the water from the fork to the exit, and the lap goes on from there',()=>{
  const c=foam(.02),r=full(race([c]));r.regole3d.aperto=true;let last=0;const log=drive(c,r,520,q=>{if(D.shortcutNearest(q).t>.985)last++;return last>8?0:along(q);}),on=log.filter(q=>q.on);
  assert.ok(on.length>250,'on the foam for '+on.length);assert.equal(c.shortcutEntered,1);assert.equal(c.shortcutCompleted,1);assert.equal(c.onBridge,false);assert.ok(!(c.tableFalling>0));
  for(let i=1;i<on.length;i++)assert.ok(on[i].p>=on[i-1].p-1e-9,'progress never goes back');assert.ok(on.at(-1).p>D.exit-.03&&on.at(-1).p<=D.exit+1e-9);assert.ok(log.includes('landing'));
  assert.ok(on.some(q=>wet(q.x,q.y)),'there is water under the foam');
});
test('the shortcut is worth a second at most, and one has to want it: the foam starts across the road, away from the foot of the towel',()=>{
  const road=mod(D.exit-D.entry,1)*D.length;assert.ok(road-D.shortcutLength>150&&road-D.shortcutLength<340,'shorter by '+(road-D.shortcutLength).toFixed(0));
  const across=Math.abs(K.angleDiff(D.shortcutTangent(.04),D.tangent(D.entry)))*57.3;assert.ok(across>60&&across<100,'the fork turns by '+across.toFixed(0)+' degrees');
  const foot=D.phaseAt(Q.centro(M.passaggi.telo,M.passaggi.telo.a),M.passaggi.telo.a);assert.ok((D.entry-foot)*D.length>250,'road between towel and fork: '+((D.entry-foot)*D.length).toFixed(0));
  for(let t=0;t<=1;t+=.05)assert.ok(Math.abs(D.shortcutHalfAt(t)-71)<2,'the same width from end to end');
});
test('over the side of the foam there is water: down one goes, one second, and the lap starts again before the fork',()=>{
  for(const side of [-1,1]){const c=foam(.02,0,{lastValidPosition:{x:1,y:1,p:D.entry-.001,a:0}}),r=full(race([c]));r.regole3d.aperto=true;const log=drive(c,r,300,q=>D.shortcutNearest(q).t<.36?along(q):side*1.6);
    assert.ok(c.tableFalling>0&&log.includes('tuffo'),'sinking');assert.equal(c.onBridge,false);assert.equal(c.shortcutFailed>0,true);assert.ok(wet(c.x,c.y));
    assert.ok(c.lastValidPosition.p<D.entry-.015&&c.lastValidPosition.p>D.entry-.05,'back before the fork: '+c.lastValidPosition.p);}
});
test('where the foam lies on the ceramic one can leave it, and it costs nothing',()=>{
  const d=foam(.5,0,{onBridge:true,p:.5,routeStableP:.5,shortcutEntered:1}),q=full(race([d]));q.regole3d.aperto=true;const m=at(D.exit+.02);const way=drive(d,q,260,c=>D.shortcutNearest(c).t<.74?along(c):turn(c,m.x,m.y,6,3));
  assert.ok(!(d.tableFalling>0)&&!way.some(s=>typeof s==='string'&&s.startsWith('recover')),way.filter(s=>typeof s==='string').join());assert.deepEqual([d.onBridge,d.shortcutCompleted,d.shortcutFailed||0],[false,1,0]);
  assert.ok(d.routeStableP>D.exit-.02&&d.routeStableP<D.exit+.08,'the lap goes on from there: '+d.routeStableP);
});
test('elimination: whoever keeps falling from the same place is not protected for ever, or a round with a phone left on the table would never end',()=>{
  const r=race([at(.5)],undefined,{mode:'elimination',time:40}),c=r.cars[0];
  const protection=(times,since,road)=>{Object.assign(c,{elimProtection:2,elimRecoveryCount:times,elimRecoveryWindowStart:40-since,elimRecoveryStartDistance:900,elimDistance:900+road});
    assert.equal(Q.ambiente(c,{x:c.x,y:c.y},1/60,r,()=>false,{sfx(){}}),true);return c.elimProtection;};
  // two restarts are bad luck; the third in 16 seconds without 220 px of road is not
  assert.deepEqual([protection(2,5,0),protection(3,5,0),protection(3,5,219),protection(3,5,220),protection(3,16,0)],[2,0,0,2,2]);
  // nor by the moment of grace, nor by the pending verdict on a cut, which would send it back once more
  const loop=()=>{Object.assign(c,{elimProtection:2,respawnGrace:1.1,elimRecoveryCount:4,elimRecoveryWindowStart:36,elimRecoveryStartDistance:900,elimDistance:950,x:700,y:2080,p:.733,routeStableP:.733,offtrack:true,offtrackSeconds:.5,routePinch:{phase:.733}});Q.ambiente(c,{x:c.x,y:c.y},1/60,r,()=>false,{sfx(){}});return [c.elimProtection,c.respawnGrace,c.routePinch];};
  assert.deepEqual(loop(),[0,0,null]);
  r.mode='race';assert.equal(protection(3,5,0),2);
});
test('who ends up pushing against the edge of the counter or the wall of the tub, off the road, starts again after two seconds; who drives along beside the road does not',()=>{
  const spots=[[3013,1030,Math.PI/2],[908,1240,-Math.PI/2]];for(const [x,y,a] of spots){const p=D.phaseAt(x,y),c=car({x,y,a,speed:200,p,routeStableP:p,lastValidPosition:{x:1,y:1,p,a:0}}),r=race([c],undefined,{r43TrackFixesV1:true}),t0=r.time,log=drive(c,r,60*6);
    assert.equal(log.filter(s=>typeof s==='string'&&s.startsWith('recover')).join(),'recover fuori-3d',`${x},${y}`);assert.ok(r.time-t0>2&&r.time-t0<3.4,'after '+(r.time-t0).toFixed(1));}
});
test('the hair dryer: always the same rhythm, heard before it blows; it moves whoever does not steer against it, and only there',()=>{
  const F=Q.PHON,blows=[];for(let t=0;t<90;t+=1/60)blows.push(Q.soffio(t));const on=blows.filter(v=>v>0).length/blows.length;assert.ok(on>.25&&on<.4,'blowing a third of the time: '+on);
  for(let t=F.parte;t<80;t+=.37)assert.ok(Math.abs(Q.soffio(t)-Q.soffio(t+F.giro))<1e-9,'same rhythm');assert.ok(Q.soffio(F.parte+F.avviso-.01)===0&&Q.soffio(F.parte+F.avviso+.6)>.9);assert.equal(Q.soffio(3),0,'not at the start');
  const p0=D.phaseAt(420,800),near=at(p0,0,{speed:0}),r=race([near],undefined,{time:F.parte-.5}),h=heard(r,F.giro,/phon/);assert.equal(h.length,1);assert.ok(Math.abs(h[0][1]-.5)<.05,'the motor is heard almost a second before the wind: '+h[0][1]);
  const far=car({x:3000,y:1000}),q=race([far],undefined,{time:F.parte-.5});assert.deepEqual(heard(q,F.giro,/phon/),[],'not from the other side of the room');
  let reach=[1,0],most=0;const gust=F.parte+F.avviso+1.2;for(let p=0;p<1;p+=.002)for(const v of [-100,0,100]){const c=at(p,v),w=Q.vento(c.x,c.y,gust);if(!w)continue;reach=[Math.min(reach[0],p),Math.max(reach[1],p)];most=Math.max(most,Math.hypot(...w));}
  assert.ok(reach[0]>.81&&reach[1]<.91,'from the end of the board to the last bend: '+reach);assert.ok(most>120&&most<=F.spinta+1e-9,String(most));
});
test('the two whirlpool jets take turns, bubbles first; half of the road is always dry, and a jet takes grip away but never stops anybody',()=>{
  const G=Q.GETTO;let both=0,on=0,n=0;for(let t=0;t<60;t+=1/30){const a=Q.getto(0,t),b=Q.getto(1,t);n++;if(a>0)on++;if(a>0&&b>0)both++;assert.ok(Math.abs(Q.getto(0,t)-Q.getto(0,t+G.giro))<1e-9);if(a>0)assert.ok(Q.daGetto(0,t)>=0);}
  assert.equal(both,0,'never together');assert.ok(on/n>.3&&on/n<.45,'on for '+on/n);assert.ok(G.avviso>=.8,'announced');
  Q.GETTI.forEach((g,i)=>{const q=roadSide(g.x,g.y),h=D.halfAt(q.p);assert.ok(h>148,'where the road is wide');const free=Math.max(h-(q.side+G.r),q.side-G.r+h);assert.ok(free>90,`beside jet ${i}: ${free.toFixed(0)} px`);
    const t=i*G.giro/2+G.avviso+1,c=car({x:g.x-40,y:g.y,speed:300,a:D.tangent(q.p),p:q.p,routeStableP:q.p}),r=race([c],undefined,{time:t});r.regole3d.aperto=true;const log=drive(c,r,20);assert.ok(log.length===20&&c.speed>290,'it goes on at full speed');
    c.getto3d=true;const wetG=G41.rules.wetGrip?G41.rules.wetGrip(c):D.wetGrip?.(c);if(wetG!==undefined)assert.ok(wetG>.5&&wetG<.6,'a little more than half the grip: '+wetG);});
  assert.notEqual(Math.sign(roadSide(Q.GETTI[0].x,Q.GETTI[0].y).side),Math.sign(roadSide(Q.GETTI[1].x,Q.GETTI[1].y).side),'one on each side');
});
test('the electric toothbrush stands beside the road; when it buzzes it makes one turn, going the way of the race, and never takes the whole road',()=>{
  const E=Q.ELETTRICO,at0=Q.elettrico(0);assert.ok(E.avvisa>=1,'it buzzes for a second first');for(let t=0;t<30;t+=.13){const a=Q.elettrico(t),b=Q.elettrico(t+E.ogni);assert.ok(Math.abs(a.a-b.a)<1e-9&&a.gira===b.gira,'always the same');}
  for(let t=0;t<E.avvisa;t+=.1)assert.equal(Q.elettrico(t).gira,false);assert.ok(Math.abs(K.angleDiff(Q.elettrico(E.avvisa+E.gira+.05).a,at0.a))<1e-6,'back in its place');
  const head=roadSide(E.x+Math.cos(at0.a)*E.testa,E.y+Math.sin(at0.a)*E.testa);assert.ok(head.d>D.laneHalf,'at rest it is off the road');
  let reach=1e9,forward=0,n=0;for(let t=E.avvisa;t<E.avvisa+E.gira;t+=.02){const q=Q.elettrico(t);for(const u of [E.testa+16,-E.fondo]){const x=E.x+Math.cos(q.a)*u,y=E.y+Math.sin(q.a)*u,s=roadSide(x,y);if(s.d>D.laneHalf+4||Math.abs(s.p-E.p)>.05)continue;reach=Math.min(reach,s.side);
    const vx=-Math.sin(q.a)*u*q.w,vy=Math.cos(q.a)*u*q.w,a=D.tangent(s.p);n++;if(vx*Math.cos(a)+vy*Math.sin(a)>0)forward++;}}
  assert.ok(n>20,'it does cross the road');assert.ok(reach-(-D.laneHalf)>70||D.laneHalf-reach>70,'beside it there is always a lane: '+reach);assert.ok(forward/n>.95,'it pushes the way one is going: '+forward/n);
});
test('the soap slides across the outer half of the road after the hairpin, always with the same rhythm; whoever takes the bend tight never meets it',()=>{
  const N=Q.SAPONETTA,r=race([car()]);let far=-1e9,out=1e9;for(let t=0;t<N.giro*2;t+=1/60){const o=Q.saponetta(r,t),b=Q.saponetta(r,t+N.giro);assert.ok(Math.hypot(o.x-b.x,o.y-b.y)<1e-6,'same rhythm');assert.ok(!wet(o.x,o.y));
    const s=roadSide(o.x,o.y);assert.ok(s.p>.72&&s.p<.78,'always on the same stretch: '+s.p);far=Math.max(far,s.side+N.r);out=Math.min(out,s.side);assert.ok(Q.parete(o.x,o.y).d<N.r,'it stops at the wall of the tub');}
  assert.ok(D.laneHalf-far>45,`inside there is always room: ${(D.laneHalf-far).toFixed(0)} px`);assert.ok(out<-90&&far>30,'and it does cross half of the road: '+out+' '+far);
});
test('who meets the soap bounces off, takes some of its push and has soapy tyres for a moment; nobody starts again for it',()=>{
  const c=car({profile:K.profiles[0],physicsModern:true}),r=race([c]);r.time=Q.SAPONETTA.giro/4;R.passo(r,null);const o=r.regole3d.saponetta;assert.ok(Math.hypot(o.vx,o.vy)>80,'moving');const h=[];
  const hit={x:o.x-o.r-8,y:o.y,a:0,speed:220},still=car({profile:K.profiles[0],physicsModern:true,...hit});K.resolveCarObstacle(still,o);
  Object.assign(c,hit);assert.equal(Q.circuito.urto(c,o,r,{sfx:n=>h.push(n)}),true);assert.ok(Math.hypot(c.x-o.x,c.y-o.y)>=o.r,'pushed out of it');assert.ok(Math.abs(c.hitVX-still.hitVX-o.vx*.55)<.01&&Math.abs(o.vx*.55)>40,'more than half of its push: '+(c.hitVX-still.hitVX));assert.ok(c.slip>.3&&c.slip<.6);assert.deepEqual(h,['saponetta']);
  Q.circuito.urto(Object.assign(c,{x:o.x-o.r-8,y:o.y}),o,r,{sfx:n=>h.push(n)});assert.equal(h.length,1,'one hit, one sound');assert.equal(Q.circuito.urto(c,{type:'bath-soap'},r),undefined,'other things are hit as usual');
  assert.equal(Q.circuito.urto(car({x:o.x,y:o.y,jump:.3}),o,r),false,'one can fly over it');
});
test('online, what depends on the clock alone is shown at the time of the player\'s own car, which is ahead of the rivals; beside what stops or pushes the server decides',()=>{
  const r=race([car()]);r.time=20;const now=Q.saponetta(r);r.mia=20.2;const own=Q.saponetta(r);assert.deepEqual(plain(own),plain(Q.saponetta(r,20.2)));assert.ok(Math.hypot(own.x-now.x,own.y-now.y)>1);assert.equal(Q.ora({time:4}),4);
  const o=R.di(r,'online');assert.deepEqual([o.prevedi,o.recupera],[true,true]);for(const [x,y] of M.strada)assert.equal(o.pericolo(x,y),true);assert.equal(o.pericolo(Q.ELETTRICO.x,Q.ELETTRICO.y+100),true);const q=D.point(.5);assert.equal(o.pericolo(q.x,q.y),false,'elsewhere the phone goes ahead by itself');
});
test('the CPU ignores the shortcut while it is shut, may still choose it if it opens in time, and otherwise waits for the next lap',()=>{
  const near=(p,o)=>at(p,60,{id:1,speed:200,deskTry:true,...o}),s={pace:1,pass:0};
  const c=near(D.entry-.03),r=race([car(),c]);Q.guida(c,r,s);assert.equal(c.deskTry,false);assert.equal(c.deskChoiceVisit,undefined,'still time to choose');
  const late=near(D.entry-.005);Q.guida(late,r,s);assert.equal(late.deskTry,false);assert.equal(late.deskChoiceVisit,'0:0','too late for this lap');
  const far=near(.8,{id:2,deskTry:false,lapsCompleted:1});Q.guida(far,r,s);assert.equal(far.deskChoiceVisit,undefined,'away from the fork nothing is decided');
  // the better they drive the more often they go for it; from the inside of the bend, where their line passes
  r.regole3d.aperto=true;const tries=(p,pace)=>{let n=0;for(let i=0;i<200;i++){const q=near(p,{id:1+i%6,deskTry:false});r.cars=[q];Q.guida(q,r,{...s,pace});if(q.deskTry)n++;}return n/200;};
  const [easy,medium,hard]=[tries(D.entry-.02,.88),tries(D.entry-.02,.95),tries(D.entry-.03,1)];assert.ok(easy<medium&&medium<hard&&easy>.02&&hard>.65&&hard<.95,[easy,medium,hard].join());
  for(const page of ['js/','lab-r22d/js/'])assert.match(read(page+'07c-race-driver-logic.js'),/const own=race\.regole3d&&window\.TTRRegole3D\.di\(race,'guida'\);if\(own\)return own\(c,race,s\);/);
});
test('the CPU studies both its roads before the start: no hiccup when the first car takes the foam',()=>{
  const w=world(),L=w.TTRPilota3D,r={trackId:'bagno-sprint',mode:'race',time:0,cars:[car()],recoveryHistory:[],oils:[]};r.player=r.cars[0];r.regole3d=w.TTRRegole3D.crea(r,w.TTRBathG41.track.props.map(o=>({...o})));
  const t=process.hrtime.bigint();const a=L.strada(r),b=L.strada(r,true);assert.ok(Number(process.hrtime.bigint()-t)/1e6<3,'both ready already');
  // and both have a line searched with the physics of the game, one point for every fourteen pixels of road
  for(const [S,n] of [[a,'bagno-sprint'],[b,'bagno-sprint:corta']])assert.equal(w.TTRTraiettorie3D[n]?.length,S.N,n);
  // nowhere is the way open to them pinched: not where counter, towel, board and tub meet, not beside what stands on the road
  for(const [S,n,least] of [[a,'road',64],[b,'foam',64]])for(let i=0;i<S.N;i++){const [from,to]=S.argini;assert.ok(to[i]-from[i]>least,`${n}: ${(to[i]-from[i]).toFixed(0)} px at ${(i/S.N).toFixed(3)}`);}
});
test('soap bubbles fall on the road, in the middle of it, never on something else; the jet of the tap waits for the bridge',()=>{
  const defs=[{kind:'water',x:1840,y:1260},...[.55,.82,.3].map(p=>({kind:'soap',rx:62,ry:34,p,x:0,y:0,a:0}))],r={environmentEvents:{defs}};assert.equal(Q.eventi(r),true);
  const soap=r.environmentEvents.defs.filter(d=>d.kind==='soap');assert.equal(soap.length,2,'one above and one below');assert.ok(soap[0].y<M.filo&&soap[1].y>1140);
  for(const d of soap){for(let i=0;i<24;i++){const b=i/24*6.283,u=Math.cos(b)*62,v=Math.sin(b)*34,x=d.x+u*Math.cos(d.a)-v*Math.sin(d.a),y=d.y+u*Math.sin(d.a)+v*Math.cos(d.a);assert.ok(!wet(x,y)&&roadSide(x,y).d<D.laneHalf-40,`soap at ${d.p}`);for(const [X,Y,q] of M.strada)assert.ok(Math.hypot(x-X,y-Y)>q+60);}
    const s=roadSide(d.x,d.y).side;assert.ok(D.laneHalf-Math.abs(s)-34>70,'room on both sides');}
  assert.equal(Q.eventi({}),false,'not before the events exist');
  const jet=()=>{const q=race([car()]);q.environmentEvents={active:{def:{kind:'water'},started:false},index:0,elapsed:12,next:0,defs:[]};return q;},shut=jet();R.passo(shut,null);assert.equal(shut.environmentEvents.active,null);assert.equal(shut.environmentEvents.index,1);
  const open=jet();open.regole3d.aperto=true;R.passo(open,null);assert.ok(open.environmentEvents.active,'with the bridge there it does wet it');
});
test('three rows of three boxes, where the game asks for them: on the road, clear of everything, never on towel, board or foam',()=>{
  assert.equal(D.pickupPhases.length,3,'the map of the loading screen shows the ones there are');
  for(const p of D.pickupPhases)for(const side of [-46,0,46]){const c=at(p,side);for(const [x,y,r] of [...M.strada,...M.oggetti])assert.ok(Math.hypot(c.x-x,c.y-y)>r+30,`${p}: against something`);for(const n in M.passaggi){const q=M.passaggi[n];assert.ok(c.y<q.da-20||c.y>q.a+20||Math.abs(c.x-Q.centro(q,c.y))>q.mezza+30,n);}
    assert.ok(!wet(c.x,c.y)&&D.shortcutNearest(c).distance>110,'the foam has none: who takes it gives them up');}
  const gap=[...D.pickupPhases,D.pickupPhases[0]+1].map((v,i,l)=>i?v-l[i-1]:0).slice(1);assert.ok(Math.max(...gap)<.45&&Math.min(...gap)>.2,gap.join());
});
test('at the start of the last lap the jar tips over beside the road and goes on stopping cars where it lies',()=>{
  const lead=car({id:1,lapsCompleted:1,p:.95}),props=[],r=race([car({x:1300,y:420}),lead],props),jar=props.find(o=>o.type==='palco-pila');r.regole3d.sale=0;R.passo(r,null);assert.equal(r.regole3d.pioggia,null);
  Object.assign(lead,{p:.975});const h=heard(r,4,/vetro|vaso|perle/).map(q=>q[0]);assert.equal([...new Set(h)].join(),'vetro,vaso,perle');assert.ok(jar.solid,'still something you cannot drive through');assert.equal([jar.x,jar.y,jar.r].join(),[...M.resta].join());
});
test('the pearls roll down across the road; twenty stay in the jar, and the road never fills up',()=>{
  const {creaPerle,muoviPerle,CADE,QUANTE,DENTRO}=PEARLS,{VASO}=P;let s=9;const dice=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};
  assert.ok(QUANTE-DENTRO<=40,'the owner wants few things on the road');const l=creaPerle(dice);for(let i=0;i<30;i++)muoviPerle(l,null,1/60,[]);assert.ok(l.every(o=>o.dentro&&Math.hypot(o.x-VASO.x,o.z-VASO.z)<VASO.r),'in the jar');
  let most=0;for(let i=0;i<60*12;i++){muoviPerle(l,i/60,1/60,[]);const road=l.filter(o=>!o.dentro&&!o.via&&K.nearestTrack({x:o.x*45,y:o.z*45},D.points).distance<D.laneHalf).length;most=Math.max(most,road);
    for(const o of l)if(!o.dentro&&!o.via)assert.ok(o.y-o.r>P.conca(o.x,o.z)-.1,`pearl ${o.i} under the counter`);}
  assert.equal(l.filter(o=>o.dentro).length,DENTRO);assert.ok(most>8&&most<=QUANTE-DENTRO,'on the road at once: '+most);assert.ok(CADE.batte<CADE.svuota);
});
test('on the grid the two files are eighty-four pixels apart, so two trucks side by side are both clearly seen; elimination never restarts where toothbrush or soap are about to pass',()=>{
  assert.equal(D.startLane,84);const zones=plain(D.restartAway);assert.deepEqual(zones.map(z=>z.name),['bath-electric','bath-soap']);assert.ok(Math.abs(zones[0].phase-Q.ELETTRICO.p)<.002);assert.ok(Math.abs(zones[1].phase-roadSide(Q.SAPONETTA.x+Q.SAPONETTA.corsa/2,Q.SAPONETTA.y).p)<.012);
  for(const page of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js']){assert.match(read(page),/minLane:isBath\(\)&&Bath\.startLane\|\|0\}\);/,page);assert.match(read(page),/\.\.\.\(Bath\.restartAway\|\|\[\]\)\];/,page);}
  const w=world();require('node:vm').runInContext(read('js/07a-race-grid-logic.js'),w);const T=w.TTRBathG41.track,make=(count,cars,o)=>w.TTRRaceGrid.laneArcGrid({anchor:0,count,offset:65,trackPoint:T.point,tangent:T.tangent,trackLength:T.length,cars,safe:()=>true,projectPhase:(q,p)=>K.nearestTrackWindow(q,T.points,p,.045).p,...o});
  for(const [id,width,length] of [['cava',40.6,55.6],['campanella',32.1,61.3],['behemoth',40,58],['lampo',25.9,46.3]]){const cars=Array.from({length:8},()=>car({profile:{id},width,length})),g=make(8,cars,{minLane:T.startLane});assert.equal(g.lanePitch,84);
    for(let i=0;i<8;i++)for(let j=0;j<i;j++)assert.ok(w.TTRRaceGrid.separatedGridBoxes(g.grid[i],g.grid[j],length,width,10),`${id}: ${i} and ${j}`);assert.ok(make(8,cars,{}).lanePitch<66,'every other circuit keeps its own');}
});
test('every sound of the bathroom exists; the countdown is given by the lights of the race, never by things in the room; nothing is written on the objects',()=>{
  const rule=read('js/70f-bagno-3d.js'),asked=[...rule.matchAll(/(?:suoni: \[(.*?)\]\]|cordolo: \[(.*?)\]|suono: '(\w+)'|sfx\('(\w+)'\)|volta\([^;]*?'(\w+)'\))/gs)].flatMap(m=>[...m[0].matchAll(/'(\w+)'/g)].map(q=>q[1])).filter(n=>!['spazzolinoAcceso'].includes(n)),known=n=>SU.ha(n)||n==='landing';
  assert.ok(asked.length>=16,asked.join());for(const n of [...asked,...M.strada.map(o=>o[4])])assert.ok(known(n),n);
  const seen=read('assets/palco3d/bagno.js');assert.doesNotMatch(seen,/semafor|g\.via\b/);assert.doesNotMatch(seen,/(?:fill|stroke)Text\(/);
});
