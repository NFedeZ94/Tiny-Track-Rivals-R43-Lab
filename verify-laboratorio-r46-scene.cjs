'use strict';
// What one sees of the 3D lab: the race and the picture agree, no wheel sinks, nothing hides a car, the magnet and the nitrogen do what the race says when it says it,
// everything has one real scale, no words and no arrows. The real scene is built in Node with the game's own three.js.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/laboratorio-r46.cjs');
const B=built(),{S,W,page}=B,P=S.B.pista,D=page.TTRSeason.get('lab-finale').track,M=page.TTRCordoli3D['lab-finale'],Q=page.TTRLaboratorio3D,T=B.stage.three,[RACK,TRAY]=D.shortcuts;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return [(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a];},cut=(s,t,v=0)=>{const q=s.at(t),a=s.at(Math.max(0,t-.01)),b=s.at(Math.min(1,t+.01)),n=Math.atan2(b.y-a.y,b.x-a.x);return [(q.x-Math.sin(n)*v)/45,(q.y+Math.cos(n)*v)/45,n];};
// distance in units from the nearest solid thing: circles, turned boxes
const small=q=>q.map((v,i)=>i===2?v:v/45),round=[...M.oggetti,...M.strada].map(q=>q.slice(0,3).map(v=>v/45)),boxes=M.muri.map(small),glass=M.sponde.map(small),bar=small(M.ancoretta.slice(0,5));
const box=(x,z,[X,Z,a,l,w])=>{const c=Math.cos(a),s=Math.sin(a),u=Math.abs((x-X)*c+(z-Z)*s)-l,v=Math.abs((z-Z)*c-(x-X)*s)-w;return Math.max(u,v)>0?Math.hypot(Math.max(u,0),Math.max(v,0)):Math.max(u,v);};
const solid=(x,z)=>{let d=9;for(const [X,Z,r] of round)d=Math.min(d,Math.hypot(X-x,Z-z)-r);for(const b of [...boxes,...glass])d=Math.min(d,box(x,z,b));return d;};
const light=(x,z)=>Math.min(...P.SPARSI.map(o=>Math.hypot(o.x-x,o.z-z)-Math.max(P.LEGGERE[o.tipo].r,(P.LEGGERE[o.tipo].l||0)/2))),spins=(x,z)=>Math.hypot(bar[0]-x,bar[1]-z)-bar[3];
const state=o=>{const g={cars:[],t:0};S.stato.nuova(g);return Object.assign(g,o);},frame=(g,dt=1/60,t=g.t)=>{S.scena.anima(W,g,dt,t,{corpi:[],schizzi(){},nuvola(){}});W.S.updateMatrixWorld(true);};
const balls=()=>Array.from({length:W.biglie.count},(_,i)=>{const a=W.biglie.instanceMatrix.array;return [a[i*16+12],a[i*16+13],a[i*16+14]];});
test('the race copy of kerbs, balls, glassware, tray, stir bar, fluid, weight and turntable is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-laboratorio.js'),kerbFile(),'run: node test-fixtures/laboratorio-r46.cjs --write');});
test('no wheel is ever below what is drawn: bench, stirring plate, turntable, fluid, and the ice with its two ramps',()=>{
  frame(state({}));B.look();let worst=0,where='',done=0;for(const name of ['scatto','titan','volt']){const four=B.model(name);for(let s=0;s<D.length;s+=9)for(const v of [-84,-42,0,42,84]){const p=s/D.length,[x,z,a]=side(p,v);if(solid(x,z)<.75||light(x,z)<.85||spins(x,z)<.75)continue;done++;
    for(const w of B.stand(four,x,z,a,(X,Z)=>S.stato.suolo(X,Z,null,{gela:null}))){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)} at ${p.toFixed(3)}`;}}}}
  assert.ok(done>16000,'checked '+done);assert.ok(worst<.13,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);
  const g=state({gela:30,apre:60});frame(g);B.look();let low=0,high=0;for(const name of ['scatto','titan','volt']){const four=B.model(name);for(let t=.16;t<.86;t+=.004)for(const v of [-12,0,12]){const [x,z,a]=cut(TRAY,t,v);for(const w of B.stand(four,x,z,a,(X,Z)=>S.stato.suolo(X,Z,null,g))){low=Math.max(low,B.seen(w.x,w.z,w.h0+.42)-w.y);high=Math.max(high,w.y);}}}
  assert.ok(low<.13,`on the ice a wheel sinks by ${(low*45).toFixed(1)} px`);assert.ok(high>P.VASCA.ghiaccio-.02,'and they do ride on it: '+high.toFixed(2));
});
test('the balls stand where the race has them; the magnet swings over, takes them all, and when the shortcut opens nothing is left on it or low above it',()=>{
  frame(state({}));let b=balls();for(const [x,y,r] of M.cancello)assert.ok(b.some(q=>Math.hypot(q[0]-x/45,q[2]-y/45)<.03&&Math.abs(q[1]-r/45)<.05),`no ball at ${x},${y}`);const lane=(x,z)=>RACK.near({x:x*45,y:z*45}).distance/45;
  for(let s=0;s<4;s+=1/60){frame(state({apre:s,t:60+s}));b=balls();if(s<Q.circuito.durata)continue;for(const q of b)if(lane(q[0],q[2])<RACK.halfWidth/45+P.BIGLIA)assert.ok(q[1]-P.BIGLIA>.72,`a ball ${q[1].toFixed(2)} above the shortcut ${s.toFixed(2)} s after`);
    const tip=S.B.mosse.polo(s);if(lane(tip.x,tip.z)<RACK.halfWidth/45)assert.ok(tip.y>.9,`the magnet ${tip.y.toFixed(2)} above the shortcut at ${s.toFixed(2)} s`);}
  // it ends up against its rod, balls and all, and stays there
  const at=balls();for(const q of at)assert.ok(Math.hypot(q[0]-P.SOSTEGNO.x,q[2]-P.SOSTEGNO.z)<2.9,`a ball ${Math.hypot(q[0]-P.SOSTEGNO.x,q[2]-P.SOSTEGNO.z).toFixed(1)} from the rod`);frame(state({apre:300,t:360}));balls().forEach((q,i)=>assert.ok(Math.hypot(...q.map((v,k)=>v-at[i][k]))<.05));
});
test('water first; then the flask tips, the ice grows from where the nitrogen falls to both ends by the time the race lets cars on it, and the flask goes back up',()=>{
  frame(state({}));assert.ok(W.ghiaccio.every(q=>!q.visible));assert.equal(W.acqua.visible,true);const up=W.termos.rotation.x;frame(state({gela:1.2,t:70}));assert.ok(Math.abs(W.termos.rotation.x-up)>1,'it tips');const half=W.ghiaccio[0].scale.x;assert.ok(half>.02&&half<.6);
  const g=state({gela:Q.GELA,t:71});frame(g);B.look();assert.ok(W.ghiaccio.every(q=>q.visible&&q.scale.x>.995));for(let t=P.VASCA.da+.01;t<P.VASCA.a1;t+=.01)for(const v of [-24,0,24]){const [x,z]=cut(TRAY,t,v);assert.ok(Math.abs(B.seen(x,z,1)-P.suGhiaccio(x,z))<.05,`ice at ${t.toFixed(2)}, ${v}: ${B.seen(x,z,1).toFixed(2)}`);}
  frame(state({gela:12,t:82}));assert.ok(Math.abs(W.termos.rotation.x-up)<.12);const fog=W.fumi.slice(0,W.quantiFumi).filter(f=>f.q.visible).length;assert.equal(fog,0,'the fog is gone');
});
test('nobody is ever hidden from the camera of the race, on the road and in both shortcuts, before and after they open',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180,points=[];assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  for(let p=0;p<1;p+=.003)for(const v of [-90,-45,0,45,90])points.push([...side(p,v),null]);for(let t=0;t<=1;t+=.02){points.push([...cut(RACK,t),RACK]);points.push([...cut(TRAY,t),TRAY]);}
  for(const s of [null,60]){const g=state({apre:s,gela:s,t:0});frame(g);B.look();const hidden=[];for(const [x,z,,on] of points){if(on&&s===null||on!==TRAY&&solid(x,z)<.6||light(x,z)<.7||spins(x,z)<.6)continue; // the car would be touching it, or it is closed
    const y=S.stato.suolo(x,z,null,g)+.45,out=(X,Z)=>{for(let t=.7;t<distanza-1;t+=.12)if(B.seen(X,Z+t*Math.cos(E))>y+t*Math.sin(E))return false;return true;};
    if(!out(x,z)&&[-.45,-.22,0,.22,.45].flatMap(u=>[-.3,-.15,0,.15,.3].map(v=>out(x+u,z+v))).filter(Boolean).length<14)hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);}
    assert.deepEqual(hidden,[],`${hidden.length} of ${points.length} after ${s} s`);}
});
test('everything solid is drawn where the race holds it, and nothing else stands on the road or in the first shortcut',()=>{
  const top=(x,z,r)=>{let t=-9;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)t=Math.max(t,B.seen(x+r*.32*i,z+r*.32*j)-S.terreno(x,z));return t;};const g=state({apre:60});frame(g);B.look();for(const [x,z,r] of round)assert.ok(top(x,z,r)>.2,`an invisible wall at ${x.toFixed(1)},${z.toFixed(1)}`);
  for(const [X,Z,a,l,w] of [...boxes,...glass])for(const [u,v] of [[.9,0],[-.9,0],[0,.8],[0,-.8]]){const c=Math.cos(a),s=Math.sin(a),x=X+c*u*l-s*v*w,z=Z+s*u*l+c*v*w;let h=-9;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)h=Math.max(h,B.seen(x+i*.12,z+j*.12)-S.terreno(x,z));assert.ok(h>.1,`nothing is drawn at ${x.toFixed(1)},${z.toFixed(1)}: ${h.toFixed(2)}`);}
  for(let p=0;p<1;p+=.002)for(const v of [-85,-40,0,40,85]){const [x,z]=side(p,v);if(solid(x,z)<.14||light(x,z)<.2||spins(x,z)<.1)continue;const h=B.seen(x,z,1.6)-S.terreno(x,z);assert.ok(h<.17,`something drawn and not solid on the road at ${p.toFixed(3)}, ${v}: ${h.toFixed(2)}`);}
  for(let t=.12;t<.9;t+=.01)for(const v of [-45,0,45]){const [x,z]=cut(RACK,t,v);if(solid(x,z)<.14)continue;const h=B.seen(x,z,1.2)-S.terreno(x,z);assert.ok(h<.17,`something in the first shortcut at ${t.toFixed(2)}, ${v}: ${h.toFixed(2)}`);}
});
test('stir bar, turntable, tubes and stoppers are drawn where the race has them',()=>{
  const turned=(m,a)=>{const v=new T.Vector3(1,0,0).applyQuaternion(m.quaternion);return Math.abs(Math.atan2(Math.sin(Math.atan2(v.z,v.x)-a),Math.cos(Math.atan2(v.z,v.x)-a)));};
  for(const t of [0,1.7,33.3,121.9]){frame(state({t}));assert.ok(turned(W.anco,Q.angolo(t))<1e-6,`the bar at ${t} s`);assert.ok(turned(W.piatto,M.piatto[3]*t)<1e-6);assert.ok(Math.hypot(W.anco.position.x-bar[0],W.anco.position.z-bar[1])<.02);assert.ok(Math.hypot(W.piatto.position.x-M.piatto[0]/45,W.piatto.position.z-M.piatto[1]/45)<.02);}
  const g=state({t:9});g.sparsi=P.SPARSI.map((o,i)=>({x:o.x+i*.5,z:o.z-.5,a:.4,giro:2,via:true}));for(let i=0;i<60;i++)frame(g,1/60,9+i/60);g.sparsi.forEach((o,i)=>{const v=W.leggere[i].g.position;assert.ok(Math.hypot(v.x-o.x,v.z-o.z)<.001&&v.y>.1&&v.y<.8);});
});
test('a car on the fluid shows what the fluid does: hard under who is fast, soft under who is slow',()=>{
  const at=speed=>{const q={rh:0,sh:0,prima:{}},[x,y]=M.fluido,c={speed,x,y};S.stato.quota(q,c,{x,y},{vola:false,tot:0,u:0,terra:0});return q.sup;};assert.equal(at(300),'duro');assert.equal(at(-150),'molle');assert.equal(at(Q.DURO-1),'molle');assert.equal(at(Q.DURO+1),'duro');
});
test('at the last lap the foam comes out of the cylinder and settles around it, off the road',()=>{
  const g=state({apre:60,gela:40,t:90});frame(g);assert.equal(W.schiuma.visible,false);let highest=0;for(let k=0;k<60*9;k++){g.ribalta=k/60;frame(g,1/60,90+k/60);const a=W.schiuma.instanceMatrix.array;for(let i=0;i<W.schiuma.count;i+=7)if(a[i*16]>.05)highest=Math.max(highest,a[i*16+13]);}
  assert.equal(W.schiuma.visible,true);assert.ok(highest>P.CILINDRO.h,'out of the top');const a=W.schiuma.instanceMatrix.array;let there=0;for(let i=0;i<W.schiuma.count;i++){const [x,y,z]=[a[i*16+12],a[i*16+13],a[i*16+14]];assert.ok(y>0&&y<4,'settled at '+y);assert.ok(P.fuori(x,z)>.3,`foam on the road at ${x.toFixed(1)},${z.toFixed(1)}`);there++;}assert.ok(there>150);
});
test('the mouse turns its head to who plays',()=>{const g=state({t:3,cars:[{rx:P.TOPO.x+6,rz:P.TOPO.z-8,via:false}],io:0});for(let i=0;i<90;i++)frame(g,1/60,3+i/60);const right=W.testa.rotation.y;g.cars[0].rx=P.TOPO.x-8;for(let i=0;i<120;i++)frame(g,1/60,5+i/60);assert.ok(Math.abs(W.testa.rotation.y-right)>.4);});
test('one real scale for everything: a unit is 3.4 centimetres, and each thing has the size it has on a lab bench',()=>{
  const u=P.metri(.01),about=(v,a,b,n)=>assert.ok(v/u>=a&&v/u<=b,`${n}: ${(v/u).toFixed(1)} cm`);about(P.BECHER.r*2,6.7,6.9,'250 ml beaker');about(P.BEUTA.r*2,8.1,8.3,'250 ml flask');about(P.PETRI.r*2,8.5,9.5,'Petri dish');about(P.PROVETTA.r*2,1.2,1.8,'test tube');about(P.PROVETTA.h,9,12,'its length');about(P.MICROSCOPIO.h,30,42,'microscope');about(P.PIASTRA.l,13,20,'hot plate');
  about(P.BILANCIA.l,14,20,'scale');about(P.FALCON.l,11,12.5,'centrifuge tube');about(P.BIGLIA*2,2,3,'steel ball');about(P.CALAMITA.h,7,11,'magnet');about(P.PESO.h,5,8,'one kilo of brass');about(P.TERMOS.h,18,26,'flask of nitrogen');about(P.CILINDRO.h,17,26,'graduated cylinder');about(P.LEGGERE.provetta.l,3.6,4.5,'microtube');about(P.LEGGERE.tappo.r*2,2.8,4,'rubber stopper');about(P.ANCORETTA.l,4,7,'stir bar');
});
test('no arrow is painted on the road, no word on anything, and the road is the bench itself, a little lighter',()=>{
  const text=read('assets/palco3d/laboratorio.js');assert.doesNotMatch(text,/frecc(?!ia: '#)/i);assert.doesNotMatch(text,/fillText|strokeText|centra\(/);assert.doesNotMatch(text,/__lab|console\./);
});
test('the circuit is light: two small files read only when one races there and no downloaded model',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('laboratorio.js')+size('attrezzi.js')<142e3,String(size('laboratorio.js')+size('attrezzi.js')));assert.deepEqual(fs.readdirSync(path.join(SITE,'assets/palco3d/scenes')).filter(n=>/^lab-/.test(n)),[],'the old model is gone');
  assert.ok(B.triangles<790e3,'triangles '+B.triangles);const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/"terrazza-veloce":"terrazza\.js","lab-finale":"laboratorio\.js"[,}]/);assert.doesNotMatch(stage,/lfPilot|lfGate|lfMoving|lfEvent|lab-finale-night|R24_CURB_THEMES/);
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:laboratorio|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/laboratorio.js','js/70a-cordoli-laboratorio.js','js/70c-attrezzi-gara-3d.js','js/70f-laboratorio-3d.js','assets/track-previews-r25-proportions/lab-finale.webp']){const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
  assert.equal(m.files.some(f=>/scenes\/lab-/.test(f.path)),false);
});
test('what is out of the picture is not drawn: the scene is cut in tiles that know where they are',()=>{
  const tiles=[];W.S.traverse(o=>{if(o.isMesh&&o.name==='riquadro')tiles.push(o);});assert.ok(tiles.length>30,'tiles '+tiles.length);assert.ok(tiles.every(o=>o.frustumCulled!==false&&o.geometry.boundingSphere?.radius<40));
});
