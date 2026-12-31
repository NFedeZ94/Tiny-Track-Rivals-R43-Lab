'use strict';
// What one sees of the 3D playroom: the race and the picture agree, no wheel sinks, nobody is hidden from the camera, everything is on one real scale, there
// are no arrows on the road and no words on things, the castle looks at the entrance of the shortcut, and the circuit costs a phone little.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/playroom-r41.cjs');
const VEIL=61,B=built(o=>o.renderOrder===VEIL),{S,W,page}=B,P=S.B.pista,K=page.TTRCore,D=page.TTRSeason.get('playroom-panic').track,M=page.TTRCordoli3D['playroom-panic'],Q=page.TTRPlayroom3D;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return [(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a];},cut=t=>{const q=D.shortcutPoint(t),a=D.shortcutPoint(Math.max(0,t-.01)),b=D.shortcutPoint(Math.min(1,t+.01));return [q.x/45,q.y/45,Math.atan2(b.y-a.y,b.x-a.x)];};
// distance in units from the nearest solid thing: circles, turned boxes
const round=M.oggetti.map(q=>q.map(v=>v/45)),boxes=M.muri.map(([x,y,a,l,w])=>[x/45,y/45,a,l/45,w/45]);
const box=(x,z,[X,Z,a,l,w])=>{const c=Math.cos(a),s=Math.sin(a),u=Math.abs((x-X)*c+(z-Z)*s)-l,v=Math.abs((z-Z)*c-(x-X)*s)-w;return Math.max(u,v)>0?Math.hypot(Math.max(u,0),Math.max(v,0)):Math.max(u,v);};
const solid=(x,z)=>{let d=9;for(const [X,Z,r] of round)d=Math.min(d,Math.hypot(X-x,Z-z)-r);for(const b of boxes)d=Math.min(d,box(x,z,b));return d;};
const ramp=(x,z,m=0)=>P.RAMPE.some(r=>{const {u,v}=P.inRampa(r,x,z);return Math.abs(v)<r.w/2+m&&Math.abs(u)<r.l/2+m;});
const state=o=>{const g={cars:[],t:0};S.stato.nuova(g);return Object.assign(g,o);},frame=(g,dt=1/60,t=g.t)=>{S.scena.anima(W,g,dt,t);W.S.updateMatrixWorld(true);};
test('the race copy of kerbs, walls, drawbridge, ramp, xylophone and railway is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-playroom.js'),kerbFile(),'run: node test-fixtures/playroom-r41.cjs --write');});
test('no wheel is ever below what is drawn: floor, crossings, foam mat, xylophone, ramp',()=>{
  let worst=0,where='',done=0;for(const name of ['scatto','titan','volt']){const four=B.model(name);for(let s=0;s<D.length;s+=9)for(const v of [-84,-42,0,42,84]){const p=s/D.length,[x,z,a]=side(p,v);if(solid(x,z)<.55||ramp(x,z,.75))continue;done++;
    for(const w of B.stand(four,x,z,a,S.stato.suolo)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)} at ${p.toFixed(3)}`;}}}
    for(const r of P.RAMPE)for(let u=.1-r.l/2;u<r.l/2-.7;u+=.1)for(const w of B.stand(four,r.x+Math.cos(r.a)*u,r.z+Math.sin(r.a)*u,r.a,S.stato.suolo)){const d=B.seen(w.x,w.z,w.h0+.6)-w.y;if(d>worst){worst=d;where=`${name} on the ramp ${u.toFixed(1)}`;}}}
  assert.ok(done>9000,'checked '+done);assert.ok(worst<.13,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);
});
test('the drawbridge closes the arch while it is up and lies on the mat when it is down: wheels run on its planks and on the floor of the castle',()=>{
  const g=state({apre:null}),four=B.model('scatto'),tip=()=>new B.stage.three.Vector3(P.PONTE.l,0,0).applyMatrix4(W.ponte.matrixWorld);frame(g);const up=tip();assert.ok(up.y>P.TAPPETO.h+2.3&&Math.hypot(up.x-P.PONTE.x,up.z-P.PONTE.z)<.4,'up: '+[up.x,up.y,up.z].map(v=>v.toFixed(2)));
  Object.assign(g,{apre:9,corsa:9,t:9});frame(g);const down=tip();assert.ok(down.y<P.TAPPETO.h+.12&&down.y>P.TAPPETO.h-.1,'down: '+down.y);assert.ok(Math.hypot(down.x-P.PONTE.x,down.z-P.PONTE.z)>P.PONTE.l-.05);assert.ok(down.x>P.PONTE.x+2,'it falls towards the road');
  const n=new B.stage.three.Vector3();for(let u=.1;u<P.PONTE.l-.3;u+=.1){n.set(u,P.PONTE.h,0).applyMatrix4(W.ponte.matrixWorld);const h=S.stato.suolo(n.x,n.z,null,g);assert.ok(Math.abs(h-n.y)<.04,`plank at ${u.toFixed(1)}: ${n.y.toFixed(2)}, wheels ${h.toFixed(2)}`);}
  let worst=0;for(let t=.5;t<.8;t+=.01){const [x,z,a]=cut(t);for(const w of B.stand(four,x,z,a,(X,Z)=>S.stato.suolo(X,Z,null,g)))worst=Math.max(worst,B.seen(w.x,w.z,w.h0+.42)-w.y);}assert.ok(worst<.1,'in the castle a wheel sinks by '+worst);
});
test('the castle looks at the entrance of the shortcut, its door is as wide as the way in, and one comes out of the other side',()=>{
  const C=P.CASTELLO,out=[Math.cos(C.g),-Math.sin(C.g)],[ex,ez]=cut(.12),to=[ex-C.x,ez-C.z];assert.ok((out[0]*to[0]+out[1]*to[1])/Math.hypot(...to)>.6,'the door faces who comes in');assert.ok(P.PORTA.a-P.PORTA.da>2.4&&P.PORTA.h>2.2,'room for any car');
  let door=9,exit=9;for(let t=.4;t<.85;t+=.005){const [x,z]=cut(t),{u,v}=P.dalCastello(x,z);if(Math.abs(u)<.1)door=Math.abs(v-(P.PORTA.da+P.PORTA.a)/2);if(Math.abs(u-P.USCITA.u)<.1)exit=Math.min(v-P.USCITA.da,P.USCITA.a-v);assert.ok(solid(x,z)>.5,`the way passes ${solid(x,z).toFixed(2)} from a wall at ${t.toFixed(2)}`);}assert.ok(door<.75,'through the middle of the door: '+door);assert.ok(exit>.6,'through the exit: '+exit);
});
test('nobody is ever hidden from the camera of the race, on the road and in the castle: the wall in front turns to glass as soon as a car is inside',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180,points=[];assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  for(let p=0;p<1;p+=.004)for(const v of [-90,-45,0,45,90])points.push(side(p,v));for(let t=0;t<=1;t+=.02)points.push(cut(t));
  const arch=(x,z)=>{const {u}=P.dalCastello(x,z);return solid(x,z)<1.6&&(Math.abs(u-.1)<.3||Math.abs(u-P.USCITA.u+.3)<.3);}; // under the two yellow arches: a thin band, less than a fifth of a car
  const hidden=[];for(const [x,z] of points){if(solid(x,z)<.6||arch(x,z))continue; // the car would be touching it
    const y=S.terreno(x,z)+.45;for(let t=.7;t<distanza-1;t+=.12)if(B.seen(x,z+t*Math.cos(E))>y+t*Math.sin(E)){hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);break;}}
  assert.deepEqual(hidden,[],hidden.length+' of '+points.length);
  const veil=[];W.S.traverse(o=>{if(o.renderOrder===VEIL&&o.isMesh)veil.push(o);});assert.ok(veil.length>=1);const glass=veil[0].material,g=state({apre:9,corsa:9,t:9});for(let i=0;i<60;i++)frame(g);assert.equal(glass.opacity,1);
  const [x,z]=cut(.6);g.cars=[{id:0,rx:x,rz:z}];let n=0;while(glass.opacity>.3&&n<60){frame(g);n++;}assert.ok(n<=22,'glass after '+n+' frames');g.cars=[{id:0,rx:64,rz:36}];for(let i=0;i<60;i++)frame(g);assert.equal(glass.opacity,1,'and a wall again');
});
test('everything solid is drawn where the race holds it, and nothing tall is drawn on the road',()=>{
  const whole=built(),top=(x,z,r)=>{let t=-9;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)t=Math.max(t,whole.seen(x+r*.32*i,z+r*.32*j)-S.terreno(x,z));return t;};for(const [x,z,r] of round)assert.ok(top(x,z,r)>.28,`an invisible wall at ${x.toFixed(1)},${z.toFixed(1)}: ${top(x,z,r)}`);for(const [x,z,,l,w] of boxes)assert.ok(top(x,z,Math.min(l,w))>.28,`an invisible wall at ${x.toFixed(1)},${z.toFixed(1)}`);
  for(let p=0;p<1;p+=.002)for(const v of [-85,-40,0,40,85]){const [x,z]=side(p,v);if(solid(x,z)<.12)continue;assert.ok(B.seen(x,z)-S.terreno(x,z)<.14,`something drawn and not solid on the road at ${p.toFixed(3)}, ${v}: ${B.seen(x,z)-S.terreno(x,z)}`);}
});
test('the train is drawn where the race has it, and it is on its rails; each time it crosses the road twice',()=>{
  const g=state({apre:0,corsa:0});let far=0;for(let t=0;t<40;t+=.37){Object.assign(g,{apre:t,corsa:t,t});frame(g);const T=Q.treno(t);assert.equal(T.length,W.treno.length);W.treno.forEach((o,i)=>{far=Math.max(far,Math.hypot(o.position.x*45-T[i].x,o.position.z*45-T[i].y));});}assert.ok(far<6,`up to ${far.toFixed(1)} px apart`);
  assert.equal(M.treno.ponte,+(P.CADE.da+P.CADE.dura).toFixed(3));assert.equal(P.PASSAGGI.length,2);for(const o of P.PASSAGGI)assert.ok(Q.RIGHE.some(y=>Math.abs(y/45-o.z)<.05)&&Math.abs(o.x*45-Q.STRADA)<1);
});
test('who jumps from the ramp turns over backwards and is above the engine when it passes over it',()=>{
  const y=W.treno[0].geometry.attributes.position.array;let top=0;for(let i=1;i<y.length;i+=3)top=Math.max(top,y[i]);top+=W.treno[0].position.y;
  // turning over, a car reaches a third of a unit below its wheels; the slowest and the fastest jump
  const J=Q.VOLO;for(const [n,r] of P.RAMPE.entries())for(const speed of [J.spinta,310]){const q={rh:r.h,sh:0,prima:{}},rail=P.PASSAGGI[n].z;let low=9,k=0;for(let i=0;i<=80;i++){const u=i/80,d=r.l/2+speed/45*J.dura*u,x=r.x+Math.cos(r.a)*d,z=r.z+Math.sin(r.a)*d,h=S.stato.quota(q,{},0,{vola:true,tot:J.dura,u,terra:S.terreno(x,z)});assert.equal(q.capriola,true);if(Math.abs(z-rail)<P.TRENO.w/2){low=Math.min(low,h);k++;}}
    assert.ok(k>5&&low-.33>top,`ramp ${n} at ${speed} px/s: lowest over the rails ${low.toFixed(2)}, engine ${top.toFixed(2)}`);S.stato.quota(q,{},0,{vola:true,tot:.38,u:.5,terra:0});assert.equal(q.capriola,false,'not for a small hop');}
});
test('at the last lap the little door of the tray falls open, some marbles roll over the road and stop; none of them stays inside a wall',()=>{
  const g=state({apre:60,corsa:60,t:62});frame(g);const at=i=>{const a=W.biglie.instanceMatrix.array;return [a[i*16+12],a[i*16+13],a[i*16+14]];},before=Array.from({length:9},(_,i)=>at(i));for(let k=0;k<60*9;k++){g.ribalta=k/60;g.t=62+k/60;frame(g);}
  const after=Array.from({length:9},(_,i)=>at(i));assert.ok(after.filter((q,i)=>before[i][0]-q[0]>2).length>=7,'rolled out');assert.ok(after.every(q=>q.every(Number.isFinite)&&q[1]>.2&&q[1]<1.4&&q[0]>15));const end=JSON.stringify(after);for(let k=0;k<30;k++){g.ribalta+=1/60;frame(g);}assert.equal(JSON.stringify(Array.from({length:9},(_,i)=>at(i))),end,'they have stopped');
  g.cars=[{id:3,rx:after[4][0]+.7,rz:after[4][2]}];frame(g);g.cars=[{id:3,rx:after[4][0]+.4,rz:after[4][2]}];g.ribalta+=1/30;frame(g);assert.ok(Math.hypot(at(4)[0]-after[4][0],at(4)[2]-after[4][2])>.05,'and a car moves them');
});
test('the bars of the xylophone shake under every car that drives over them',()=>{
  const g=state({apre:9,corsa:9,t:30}),y=i=>W.lamine.m.instanceMatrix.array[i*16+13],still=y(3);const bar=i=>P.XILO.z0-(i+.5)*P.XILO.passo;g.cars=[{id:5,rx:P.XILO.x,rz:bar(3)}];let moved=0;for(let k=0;k<30;k++){g.t+=1/60;frame(g);moved=Math.max(moved,Math.abs(y(3)-still));}assert.ok(moved>.02,String(moved));for(let k=0;k<60;k++){g.t+=1/60;frame(g);}assert.ok(Math.abs(y(3)-still)<.001);
});
test('one real scale for everything: a unit is 3 centimetres, and each thing has the size it has in a playroom',()=>{
  const u=P.metri(.01),cm=v=>v/u,about=(v,a,b,n)=>assert.ok(cm(v)>=a&&cm(v)<=b,`${n}: ${cm(v).toFixed(1)} cm`);about(P.TRENO.vetture[0].l,8,11,'wooden engine');about(P.TRENO.w,4,5,'its width');about(P.BINARIO.w,3.8,4.2,'wooden track');about(P.TAPPETO.l,20,32,'foam tile');about(P.TAPPETO.h,.8,1.4,'its thickness');
  about(P.TAMBURO.r*2,16,22,'drum');about(P.PALLA.r*2,13,17,'ball');about(P.XILO.lama,2,3.2,'a bar');about(P.TORRI.A.l,5,8,'a tower of bricks');about(P.PORTA.h,6,9,'its door');
});
test('no arrow is painted on the road, no word on anything, and the road is the floor itself, a little lighter',()=>{
  const text=read('assets/palco3d/playroom.js');assert.doesNotMatch(text,/frecc(?!ia: '#)/i);assert.doesNotMatch(text,/fillText|strokeText|centra\(/);assert.doesNotMatch(text,/__playroom|console\./);
});
test('the circuit is light: two small files read only when one races there and no downloaded model',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('playroom.js')+size('attrezzi.js')<135e3,String(size('playroom.js')+size('attrezzi.js')));assert.deepEqual(fs.readdirSync(path.join(SITE,'assets/palco3d/scenes')).filter(n=>/^playroom/.test(n)),[]);
  assert.ok(B.triangles<790e3,'triangles '+B.triangles);const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/const ttrSceneFiles=\{"bagno-sprint":"bagno\.js","market-rush":"market\.js","sofa-loop":"sofa\.js","playroom-panic":"playroom\.js"[,}]/);assert.doesNotMatch(stage,/playroom-panic-night|playroom-panic-r7|ppPilotScene|ppRug/);assert.doesNotMatch(stage,/lfPilotScene/,'the old lab has left too');
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:playroom|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/playroom.js','js/70a-cordoli-playroom.js','js/70f-playroom-3d.js','assets/track-previews-r25-proportions/playroom-panic.webp']){const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
  assert.equal(m.files.some(f=>/scenes\/playroom/.test(f.path)),false);
});
test('what is out of the picture is not drawn: the scene is cut in tiles that know where they are',()=>{
  const tiles=[];W.S.traverse(o=>{if(o.isMesh&&o.name==='riquadro')tiles.push(o);});assert.ok(tiles.length>30,'tiles '+tiles.length);assert.ok(tiles.every(o=>o.frustumCulled!==false&&o.geometry.boundingSphere?.radius<40));
});
