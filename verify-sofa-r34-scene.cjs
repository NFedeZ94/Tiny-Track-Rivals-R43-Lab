'use strict';
// What one sees of the 3D living room: the race and the picture agree, no wheel sinks, nobody is hidden from the camera, everything is on one real scale, there
// are no arrows on the road, television and console face the sofa, and the circuit costs a phone little: two small files read only when one races there.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/sofa-r34.cjs');
const B=built(),{S,page}=B,P=S.B.pista,K=page.TTRCore,D=page.TTRSofaTrack,M=page.TTRCordoli3D['sofa-loop'],Q=page.TTRSofa3D;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return [(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a];};
// distance in units from the nearest solid thing: circles, turned boxes
const round=[...M.oggetti,...M.cuscino].map(q=>q.map(v=>v/45)),boxes=M.muri.map(([x,y,a,l,w])=>[x/45,y/45,a,l/45,w/45]);
const solid=(x,z)=>{let d=9;for(const [X,Z,r] of round)d=Math.min(d,Math.hypot(X-x,Z-z)-r);for(const [X,Z,a,l,w] of boxes){const c=Math.cos(a),s=Math.sin(a),u=Math.abs((x-X)*c+(z-Z)*s)-l,v=Math.abs((z-Z)*c-(x-X)*s)-w;d=Math.min(d,Math.max(u,v)>0?Math.hypot(Math.max(u,0),Math.max(v,0)):Math.max(u,v));}return d;};
// what moves is drawn where it was at the start: there the tail is not looked at
const tail=(x,z)=>Q.coda(0).some(q=>Math.hypot(q.x/45-x,q.y/45-z)<1.1);
test('the race copy of kerbs, phone, remote, walls, cable and solid objects is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-sofa.js'),kerbFile(),'run: node test-fixtures/sofa-r34.cjs --write');});
test('no wheel is ever below what is drawn: velvet, magazines, table, crumbs, cola and the cable',()=>{
  let worst=0,where='',done=0;for(const name of ['scatto','titan','volt']){const four=B.model(name);for(let s=0;s<D.length;s+=7)for(const v of [-84,-42,0,42,84]){const p=s/D.length,[x,z,a]=side(p,v);if(solid(x,z)<.55||tail(x,z))continue;done++;
    for(const w of B.stand(four,x,z,a,S.stato.suolo)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)} at ${p.toFixed(3)}`;}}}}
  assert.ok(done>12000,'checked '+done);assert.ok(worst<.13,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);
});
test('on the remote every wheel stands on a button or on the case, tips included',()=>{
  const four=B.model('scatto'),T=P.TELECOMANDO,cs=Math.cos(T.a),sn=Math.sin(T.a);let worst=0,above=0;for(let u=-T.l/2+.2;u<T.l/2-.2;u+=.06)for(const v of [-.45,-.2,0,.2,.45])for(const w of B.stand(four,T.x+cs*u-sn*v,T.z+sn*u+cs*v,T.a,S.stato.suolo)){const d=B.seen(w.x,w.z,w.y+.5)-w.y;worst=Math.max(worst,d);above=Math.max(above,-d);}
  assert.ok(worst<.12,'sinks '+worst);assert.ok(above<.25,'floats '+above); // four rigid wheels on uneven buttons: one is in the air
});
test('the buttons are felt one by one: along the remote the ground goes up and down under a wheel at every row, never by a step',()=>{
  const T=P.TELECOMANDO,h=u=>S.stato.suolo(T.x+Math.cos(T.a)*u-Math.sin(T.a)*.5,T.z+Math.sin(T.a)*u+Math.cos(T.a)*.5)-P.TAVOLO.h-P.dorso(u);let ups=0,on=false;for(let u=-2.6;u<2.6;u+=.01){const v=h(u);if(v>.08&&!on){on=true;ups++;}else if(v<.05)on=false;assert.ok(Math.abs(h(u+.01)-v)<.03);}assert.ok(ups>=7,'rows of buttons '+ups);
  assert.match(read('assets/palco3d/sofa.js'),/q\.rotation\.x \+= \.055/,'and the car shakes, as on the gravel of the garden');
});
test('nobody is ever hidden from the camera of the race, on the road and on the remote',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180,points=[];assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  for(let p=0;p<1;p+=.004)for(const v of [-90,-45,0,45,90])points.push(side(p,v));for(let t=0;t<=1;t+=.04){const q=D.shortcutPoint(t);points.push([q.x/45,q.y/45]);}
  const hidden=[];for(const [x,z] of points){if(solid(x,z)<.6||tail(x,z))continue; // the car would be touching it
    const y=S.terreno(x,z)+.45;for(let t=.7;t<distanza-1;t+=.12)if(B.seen(x,z+t*Math.cos(E))>y+t*Math.sin(E)){hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);break;}}
  assert.deepEqual(hidden,[],hidden.length+' of '+points.length);
});
test('everything solid is drawn where the race holds it, and nothing tall is drawn on the road',()=>{
  const top=(x,z,r)=>{let t=-9;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)t=Math.max(t,B.seen(x+r*.23*i,z+r*.23*j)-S.terreno(x,z));return t;};for(const [x,z,r] of round)assert.ok(top(x,z,r)>.28,`an invisible wall at ${x.toFixed(1)},${z.toFixed(1)}: ${top(x,z,r)}`);for(const [x,z,,l,w] of boxes.slice(2))assert.ok(top(x,z,Math.min(l,w))>.1,`an invisible wall at ${x},${z}`);
  const cable=(x,z)=>P.alzaCavo(x,z)>.004;for(let p=0;p<1;p+=.002)for(const v of [-85,-40,0,40,85]){const [x,z]=side(p,v);if(solid(x,z)<.12||cable(x,z)||tail(x,z))continue;assert.ok(B.seen(x,z)-S.terreno(x,z)<.14,`something drawn and not solid on the road at ${p.toFixed(3)}, ${v}: ${B.seen(x,z)-S.terreno(x,z)}`);}
});
test('one real scale for everything: a unit is 3.6 centimetres, and each thing has the size it has in a living room',()=>{
  const cm=v=>v*3.6,about=(v,a,b,n)=>assert.ok(cm(v)>=a&&cm(v)<=b,`${n}: ${cm(v).toFixed(1)} cm`);assert.ok(Math.abs(P.metri(.036)-1)<1e-9);about(P.TELECOMANDO.l,18,22,'remote');about(P.TELEFONO.l,14,17,'phone');about(P.PIZZA.l,31,35,'pizza box');about(P.TV.l,34,42,'television');about(P.CONSOLE.l,13,17,'console');
  about(P.PAD.l,14,17,'controller');about(P.BICCHIERE.r*2,6.5,9,'glass');about(P.TAPPO.r*2,3,4.5,'bottle cap');about(P.CIAMBELLA.r*2,9,13,'doughnut');about(P.CIOTOLA.r*2,18,23,'bowl');about(P.BOTTIGLIA.l,24,30,'bottle');about(P.CUSCINO.l,25,40,'cushion');
});
test('television and console stand side by side on the table and face the sofa; one wire only, from the front of the console to the controller by the cushion',()=>{
  const {TV,CONSOLE:C,PAD,CUSCINO,CAVO,SOFA}=P;for(const [o,n] of [[TV,'television'],[C,'console']]){assert.ok(P.suTavolo(o.x,o.z),n+' on the table');const f=[-Math.sin(o.a),Math.cos(o.a)],to=[SOFA.cx+6-o.x,SOFA.cz+8-o.z],l=Math.hypot(...to);assert.ok(f[0]<-.7&&(f[0]*to[0]+f[1]*to[1])/l>.85,n+' faces the sofa');}
  assert.ok(Math.hypot(TV.x-C.x,TV.z-C.z)<TV.l/2+C.l/2,'next to each other');assert.ok(TV.l>P.metri(.325)&&C.l<P.metri(.21),'the one larger, the other smaller than before');const end=CAVO.at(-1);assert.ok(Math.hypot(end[0]-PAD.x,end[1]-PAD.z)<2.2,'the cable ends at the controller');assert.ok(Math.hypot(PAD.x-CUSCINO.x,PAD.z-CUSCINO.z)<9,'by the cushion');
  const text=read('assets/palco3d/sofa.js');assert.equal((text.match(/presa\(-\.66/g)||[]).length,2,'plugged into a front socket');
});
test('no arrow is painted on the road, no word on anything, and the road is the surface itself, a little lighter',()=>{
  const text=read('assets/palco3d/sofa.js');assert.doesNotMatch(text,/frecc(?!ia: '#)/i);const words=[...text.matchAll(/fillText\(([^,]+),/g)].map(m=>m[1]);assert.deepEqual(words,['s'],'only digits and signs on the buttons');assert.match(text,/const SEGNI = \['1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '0', '\*', 'acceso', 'quadro', '\+', 'pausa'\]/);
  const a=[...text.matchAll(/\[\[1\.14, ([\d.]+)\], \[1\.07, ([\d.]+)\], \[1\.01, ([\d.]+)\], \[\.94, ([\d.]+)\]\]/g)][0].slice(1).map(Number).reduce((s,v)=>s+v,0);assert.ok(a>.1&&a<.35,'how much lighter: '+a);
});
test('the circuit is light: two small files read only when one races there and no downloaded model',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('sofa.js')+size('attrezzi.js')<135e3,String(size('sofa.js')+size('attrezzi.js')));assert.deepEqual(fs.readdirSync(path.join(SITE,'assets/palco3d/scenes')).filter(n=>/^sofa/.test(n)),[]);
  assert.ok(B.triangles<520e3,'triangles '+B.triangles);
  const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/const ttrSceneFiles=\{"bagno-sprint":"bagno\.js","market-rush":"market\.js","sofa-loop":"sofa\.js"[,}]/);assert.doesNotMatch(stage,/sofa-loop-night|sofa-loop-r10|slPilotScene|hgSofaAnim/);
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:sofa|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/sofa.js','js/70a-cordoli-sofa.js','js/70f-sofa-3d.js','assets/track-previews-r25-proportions/sofa-loop.webp']){const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
  assert.equal(m.files.some(f=>/scenes\/sofa/.test(f.path)),false);
});
test('what is out of the picture is not drawn: the scene is cut in tiles that know where they are',()=>{
  let tiles=0,wide=0;B.W.S.traverse(o=>{if(!o.isMesh||!/^(riquadro|merce|cordoli)/.test(o.name))return;tiles++;assert.equal(o.frustumCulled,true,o.name);const s=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere;assert.ok(s&&s.radius>0,o.name);if(s.radius>16)wide++;});assert.ok(tiles>50,String(tiles));assert.ok(wide<14,'too wide to be skipped: '+wide);
});
