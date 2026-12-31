'use strict';
// What one sees of the 3D terrace: the race and the picture agree, no wheel sinks, nobody is hidden from the camera, everything is on one real scale, there are no
// arrows on the road and no words on things, what moves is drawn where the race has it, and the circuit costs a phone little.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/terrazza-r45.cjs');
const B=built(),{S,W,page}=B,P=S.B.pista,D=page.TTRSeason.get('terrazza-veloce').track,M=page.TTRCordoli3D['terrazza-veloce'],Q=page.TTRTerrazza3D,T=B.stage.three;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return [(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a];},cut=(t,v=0)=>{const q=D.shortcutPoint(t),a=D.shortcutPoint(Math.max(0,t-.01)),b=D.shortcutPoint(Math.min(1,t+.01)),n=Math.atan2(b.y-a.y,b.x-a.x);return [(q.x-Math.sin(n)*v)/45,(q.y+Math.cos(n)*v)/45,n];};
// distance in units from the nearest solid thing: circles, turned boxes
const round=[...M.oggetti,...M.strada].map(q=>q.slice(0,3).map(v=>v/45)),boxes=M.muri.map(([x,y,a,l,w])=>[x/45,y/45,a,l/45,w/45]),plank=(([x,y,a,l,w])=>[x/45,y/45,a,l/45,w/45])(M.doga);
const box=(x,z,[X,Z,a,l,w])=>{const c=Math.cos(a),s=Math.sin(a),u=Math.abs((x-X)*c+(z-Z)*s)-l,v=Math.abs((z-Z)*c-(x-X)*s)-w;return Math.max(u,v)>0?Math.hypot(Math.max(u,0),Math.max(v,0)):Math.max(u,v);};
const solid=(x,z)=>{let d=9;for(const [X,Z,r] of round)d=Math.min(d,Math.hypot(X-x,Z-z)-r);for(const b of boxes)d=Math.min(d,box(x,z,b));return d;};
const light=(x,z)=>Math.min(...P.SPARSI.map(o=>Math.hypot(o.x-x,o.z-z)-P.LIMONE.l)),walker=(x,z,t=0)=>{const q=Q.tartaruga(t);return Math.hypot(q.x/45-x,q.y/45-z)-M.tartaruga.r/45-.35;};
const state=o=>{const g={cars:[],t:0};S.stato.nuova(g);return Object.assign(g,o);},frame=(g,dt=1/60,t=g.t)=>{S.scena.anima(W,g,dt,t,{corpi:[],schizzi(){},nuvola(){}});W.S.updateMatrixWorld(true);};
test('the race copy of kerbs, pots, plank, puddle, soil, hose, lemons and tortoise is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-terrazza.js'),kerbFile(),'run: node test-fixtures/terrazza-r45.cjs --write');});
test('no wheel is ever below what is drawn: planks, rug, hose, loose plank, soil',()=>{
  frame(state({}));B.look();let worst=0,where='',done=0;for(const name of ['scatto','titan','volt']){const four=B.model(name);for(let s=0;s<D.length;s+=9)for(const v of [-84,-42,0,42,84]){const p=s/D.length,[x,z,a]=side(p,v);if(solid(x,z)<.75||light(x,z)<.75||walker(x,z)<.6||Math.abs(box(x,z,plank))<.8&&!(box(x,z,plank)<-.55))continue;done++;
    for(const w of B.stand(four,x,z,a,S.stato.suolo)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)} at ${p.toFixed(3)}`;}}}}
  assert.ok(done>11000,'checked '+done);assert.ok(worst<.13,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);
  // up the loose plank, from its foot to its lip
  const [X,Z,a,l]=plank;let low=0,high=0;for(const name of ['scatto','titan']){const four=B.model(name);for(let u=-l+.9;u<l-.75;u+=.12)for(const w of B.stand(four,X+u,Z,a,S.stato.suolo)){low=Math.max(low,B.seen(w.x,w.z,w.h0+.42)-w.y);high=Math.max(high,w.y);}}assert.ok(low<.13,`sinks into the plank by ${(low*45).toFixed(1)} px`);assert.ok(high>.55);
});
test('the hat stands in the alley until the gust; then it rises, flies over the road well above the cars and ends up on the lantern, where it stays',()=>{
  const g=state({}),at=()=>W.cappello.getWorldPosition(new T.Vector3()),[[hx,hz,hr]]=M.cancello.map(q=>q.map(v=>v/45));frame(g);B.look();let v=at();assert.ok(Math.hypot(v.x-hx,v.z-hz)<.02&&v.y<.1);for(const t of [.26,.34])for(const s of [-40,0,40]){const [x,z]=cut(t,s);if(Math.hypot(x-hx,z-hz)<hr-.15)assert.ok(B.seen(x,z)>.05,`no hat at ${t}, ${s}`);}
  let over=0;for(let s=0;s<5;s+=1/60){g.apre=s;frame(g);v=at();const [,f]=[0,P.fuori(v.x,v.z)];if(s>=Q.circuito.durata)assert.ok(v.y>1.5,`the alley is open at ${s.toFixed(2)} s and the hat is at ${v.y.toFixed(2)}`);if(f<1.5&&s>.8){over++;assert.ok(v.y>2.4,`over the road at ${v.y.toFixed(2)}`);}}
  assert.ok(over>10,'never over the road');const L=P.LANTERNE[2];assert.ok(Math.hypot(v.x-L.x,v.z-L.z)<.05&&v.y>P.LANTERNA.h*.6&&v.y<P.LANTERNA.h);g.apre=300;frame(g);const z=at();assert.ok(z.distanceTo(v)<.1);
});
test('nobody is ever hidden from the camera of the race, on the road and in the alley, before and after the hat has flown (the thin spout of the watering can never covers half a car)',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180,points=[];assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  for(let p=0;p<1;p+=.004)for(const v of [-90,-45,0,45,90])points.push([...side(p,v),0]);for(let t=0;t<=1;t+=.02)points.push([...cut(t),1]);
  for(const s of [null,60]){const g=state({apre:s,t:0});frame(g);B.look();const hidden=[];for(const [x,z,,on] of points){if(on&&s===null||solid(x,z)<.6||light(x,z)<.7||walker(x,z)<.5)continue; // the car would be touching it, or the alley is closed
    const y=S.stato.suolo(x,z)+.45,out=(X,Z)=>{for(let t=.7;t<distanza-1;t+=.12)if(B.seen(X,Z+t*Math.cos(E))>y+t*Math.sin(E))return false;return true;};
    if(!out(x,z)&&[-.45,-.22,0,.22,.45].flatMap(u=>[-.3,-.15,0,.15,.3].map(v=>out(x+u,z+v))).filter(Boolean).length<14)hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);}
    assert.deepEqual(hidden,[],`${hidden.length} of ${points.length} after ${s} s`);}
});
test('everything solid is drawn where the race holds it, and nothing else stands on the road',()=>{
  const top=(x,z,r)=>{let t=-9;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)t=Math.max(t,B.seen(x+r*.32*i,z+r*.32*j)-S.terreno(x,z));return t;};frame(state({}));B.look();for(const [x,z,r] of round)assert.ok(top(x,z,r)>.2,`an invisible wall at ${x.toFixed(1)},${z.toFixed(1)}`);
  for(const [X,Z,a,l,w] of [...boxes.slice(0,-1),plank])for(const [u,v] of [[.9,0],[0,.85],[0,-.85]]){const c=Math.cos(a),s=Math.sin(a),x=X+c*u*l-s*v*w,z=Z+s*u*l+c*v*w;let h=-9;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)h=Math.max(h,B.seen(x+i*.12,z+j*.12)-S.terreno(x,z));assert.ok(h>.1,`nothing is drawn at ${x.toFixed(1)},${z.toFixed(1)}: ${h.toFixed(2)}`);}
  // what hangs over the road (spout and pinwheels) is above the cars: seen from below the height of a car there is nothing
  for(let p=0;p<1;p+=.002)for(const v of [-85,-40,0,40,85]){const [x,z]=side(p,v);if(solid(x,z)<.14||light(x,z)<.2||walker(x,z)<.1||P.suTubo(x,z)>0||box(x,z,plank)<.12)continue;const h=B.seen(x,z,1.6)-S.terreno(x,z)-P.suTerra(x,z);assert.ok(h<.17,`something drawn and not solid on the road at ${p.toFixed(3)}, ${v}: ${h.toFixed(2)}`);}
});
test('tortoise and lemons are drawn where the race has them; touched, she draws in head and legs and does not move',()=>{
  const lap=2*(M.tartaruga.passo+M.tartaruga.sosta);for(let s=0;s<lap;s+=.7){const g=state({t:s,passi:s});frame(g);const q=Q.tartaruga(s),v=W.tarta.position;assert.ok(Math.hypot(v.x-q.x/45,v.z-q.y/45)<.03,`at ${s.toFixed(1)} s`);}
  const g=state({t:9,passi:9});for(let i=0;i<30;i++)frame(g);const out=W.testa.position.x,leg=W.zampe[0].scale.x;g.chiusa=true;for(let i=0;i<40;i++)frame(g,1/60,9+i/60);assert.ok(W.testa.position.x<out-.4,'head in');assert.ok(W.zampe[0].scale.x<leg*.4,'legs in');g.chiusa=false;for(let i=0;i<60;i++)frame(g);assert.ok(Math.abs(W.testa.position.x-out)<.05);
  g.sparsi=P.SPARSI.map((o,i)=>({x:o.x+i,z:o.z-1,a:.4,giro:2}));frame(g);g.sparsi.forEach((o,i)=>{const v=W.limoni[i].position;assert.ok(Math.hypot(v.x-o.x,v.z-o.z)<.001&&v.y>.2&&v.y<.5);});
});
test('pinwheels run before the gust, leaves and streaks run with it, and in between the air is quiet',()=>{
  const run=(o,n=60)=>{const g=state({apre:20,...o});S.scena.nuova({W});for(let i=0;i<n;i++)frame(g,1/60,i/60);return {spin:W.girandole.reduce((s,q)=>s+q.v,0)/W.girandole.length,streaks:W.strisce.filter(q=>q.q.visible&&q.q.material.opacity>.1).length,leaves:W.gira};};
  const calm=run({}),warned=run({avvisa:1}),blown=run({avvisa:1,soffia:1});assert.ok(warned.spin>calm.spin*4,`${calm.spin} ${warned.spin}`);assert.equal(calm.streaks,0);assert.equal(warned.streaks,0);assert.ok(blown.streaks>12,String(blown.streaks));assert.ok(blown.leaves>calm.leaves*8);
});
test('at the last lap the petals sway down on the starting straight and stay on the floor',()=>{
  const g=state({apre:60,t:62}),y=()=>{const a=W.petali.m.instanceMatrix.array,l=[];for(let i=0;i<W.petali.L.length;i++)l.push([a[i*16+12],a[i*16+13],a[i*16+14]]);return l;};frame(g);assert.equal(W.petali.m.visible,false);for(let k=0;k<60*9;k++){g.ribalta=k/60;frame(g,1/60,62+k/60);}
  assert.equal(W.petali.m.visible,true);const l=y();assert.ok(l.every(q=>q[1]>0&&q[1]<.2));assert.ok(l.filter(([x,,z])=>P.fuori(x,z)<0).length>25,'on the road');
});
test('one real scale for everything: a unit is 9.1 centimetres, and each thing has the size it has on a terrace',()=>{
  const u=P.metri(.01),about=(v,a,b,n)=>assert.ok(v/u>=a&&v/u<=b,`${n}: ${(v/u).toFixed(1)} cm`);about(P.VASO.r*2,14,18,'pot');about(P.FIORIERA.l,38,42,'flower box');about(P.FIORIERA.w,18,22,'its width');about(P.LANTERNA.h,26,34,'lantern');about(P.CAPPELLO.r*2,28,36,"child's straw hat");about(P.TUBO.r*2,2,3,'garden hose');about(P.TARTARUGA.l,14,20,'tortoise');
  about(P.LIMONE.l*2,6,10,'lemon');about(P.DOGA.w,12,16,'deck plank');about(P.ANNAFFIATOIO.r*2,14,20,'body of the watering can');about(P.SALVAGENTE.r*2,42,60,'swim ring');about(P.PALLONE.r*2,22,30,'beach ball');about(P.ASCIUGAMANO.l,90,140,'towel');about(P.TAVOLINO.r*2,48,60,'low table');about(P.CUSCINO.l,38,46,'cushion');about(P.LIMONAIA.r*2,42,54,'pot of the lemon tree');
});
test('no arrow is painted on the road, no word on anything, and the road is the floor itself, a little lighter',()=>{
  const text=read('assets/palco3d/terrazza.js');assert.doesNotMatch(text,/frecc(?!ia: '#)/i);assert.doesNotMatch(text,/fillText|strokeText|centra\(/);assert.doesNotMatch(text,/__terrazza|console\./);
});
test('the circuit is light: two small files read only when one races there and no downloaded model',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('terrazza.js')+size('attrezzi.js')<142e3,String(size('terrazza.js')+size('attrezzi.js')));assert.deepEqual(fs.readdirSync(path.join(SITE,'assets/palco3d/scenes')).filter(n=>/^terrazza/.test(n)),[],'the old model is gone');
  assert.ok(B.triangles<790e3,'triangles '+B.triangles);const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/"laundry-slide":"laundry\.js","terrazza-veloce":"terrazza\.js"[,}]/);assert.doesNotMatch(stage,/tvPilot|tvGateA|terrazza-veloce-night|ttrTerraceHoseEnds/);
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:terrazza|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/terrazza.js','js/70a-cordoli-terrazza.js','js/70c-attrezzi-gara-3d.js','js/70f-terrazza-3d.js','assets/track-previews-r25-proportions/terrazza-veloce.webp']){const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
  assert.equal(m.files.some(f=>/scenes\/terrazza/.test(f.path)),false);
});
test('what is out of the picture is not drawn: the scene is cut in tiles that know where they are',()=>{
  const tiles=[];W.S.traverse(o=>{if(o.isMesh&&o.name==='riquadro')tiles.push(o);});assert.ok(tiles.length>30,'tiles '+tiles.length);assert.ok(tiles.every(o=>o.frustumCulled!==false&&o.geometry.boundingSphere?.radius<40));
});
