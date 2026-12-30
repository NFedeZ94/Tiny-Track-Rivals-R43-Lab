'use strict';
// What one sees of the 3D bathroom: the race and the picture agree, no wheel ever sinks into anything drawn, nobody is hidden from the camera, and the
// circuit costs a phone little: two small files read only when one races there, no downloaded model.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/bagno-r29.cjs');
const B=built(),{S,page}=B,P=S.B.pista,K=page.TTRCore,D=page.TTRBathG41.track,M=page.TTRCordoli3D['bagno-sprint'],Q=page.TTRBagno3D;
const inside=(o,x,z,m)=>{const {u,v}=P.locale(o,x,z);return Math.abs(u)<o.l/2+m&&Math.abs(v)<(o.w??.6)/2+m;};
test('the race copy of kerbs, gate and solid objects is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-bagno.js'),kerbFile(),'run: node test-fixtures/bagno-r29.cjs --write');});
test('no wheel is ever below what is drawn, triangle by triangle: tiles, rim, basin, towel, sponge, cotton, toothbrush',()=>{
  let worst=0,where='',done=0;const places=[],AX=Math.atan2(D.brush.Q.y-D.brush.P.y,D.brush.Q.x-D.brush.P.x); // along the rails the car turns with them
  for(let s=0;s<D.length;s+=6){const p=s/D.length,q=D.point(p),a=D.tangent(p);for(const v of [-96,-48,0,48,96])places.push([(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a]);}
  for(const o of [P.SPUGNA,P.TELO,...P.COTONE])for(let x=o.x-o.l*.6;x<o.x+o.l*.6;x+=.39)for(let z=o.z-o.w*.8;z<o.z+o.w*.8;z+=.43)for(const a of [0,.9,2.3])places.push([x,z,a]);
  for(const name of ['scatto','titan','volt']){const four=B.model(name);for(const [x,z,a] of places){
    const n=K.nearestTrack({x:x*45,y:z*45},D.points);if(n.distance>100)continue; // where one drives
    const on=Q.dove({x:x*45,y:z*45}),tight=on.u<.12?32:16;if(on.lungo&&Math.abs(on.v)>on.mezza-tight)continue; // closer to a rail the front wheel brushes its lip; on the handle it is already falling
    if(!on.lungo&&on.u<0&&on.u>-.09&&Math.abs(on.v)>76&&Math.abs(on.v)<150)continue; // the low rubber tips of the two rails
    if([P.FIOC,P.FIOC2].some(o=>inside(o,x,z,.6))||D.soaps.some(o=>Math.hypot(o.x/45-x,o.y/45-z)<o.r/45+.5))continue; // hopped over, or solid
    done++;
    for(const w of B.stand(four,x,z,on.lungo?AX:a,S.terreno)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)}`;}}}}
  assert.ok(done>12000,'checked '+done);assert.ok(worst<.16,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`); // at most the hem and the fringe of the towel
});
test('on the finished foam bridge every wheel stands on the foam',()=>{
  const four=B.model('scatto'),ground=(x,z)=>P.suSchiuma(x,z,true)??S.terreno(x,z);let worst=0;
  for(let t=.08;t<.92;t+=.004)for(const v of [-34,0,34]){const q=D.shortcutPoint(t),a=D.shortcutTangent(t);for(const w of B.stand(four,(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a,ground))worst=Math.max(worst,ground(w.x,w.z)-w.y);}
  assert.ok(worst<.035,'by '+worst);
});
test('nobody is ever hidden from the camera of the race, on the road, on the toothbrush, on the foam and at the shore',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180,points=[];assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  for(let p=0;p<1;p+=.004){const q=D.point(p),a=D.tangent(p);for(const v of [-90,0,90])points.push([(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45]);}
  for(let t=0;t<=1;t+=.05){const q=D.shortcutPoint(t);points.push([q.x/45,q.y/45]);}
  const hidden=[];for(const [x,z] of points){if(D.soaps.some(o=>Math.hypot(o.x/45-x,o.y/45-z)<o.r/45+.4))continue;const y=(P.suSchiuma(x,z,true)??S.terreno(x,z))+.45;
    for(let t=.7;t<distanza-1;t+=.12)if(B.seen(x,z+t*Math.cos(E))>y+t*Math.sin(E)){hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);break;}}
  assert.deepEqual(hidden,[],hidden.length+' of '+points.length);
});
test('everything solid is drawn where the race holds it, and nothing tall is drawn on the road',()=>{
  for(const [x,y,r] of M.oggetti)if(r>14){let top=-9;for(let u=-.8;u<=.8;u+=.2)for(let w=-.8;w<=.8;w+=.2)if(u*u+w*w<.7)top=Math.max(top,B.seen((x+u*r)/45,(y+w*r)/45));assert.ok(top>S.terreno(x/45,y/45)+.25,`an invisible wall at ${x},${y}: ${top}`);}
  for(let p=0;p<1;p+=.002){const q=D.point(p),a=D.tangent(p),on=Q.dove(q);if(on.lungo)continue;for(const v of [-80,-40,0,40,80]){const x=(q.x-Math.sin(a)*v)/45,z=(q.y+Math.cos(a)*v)/45;if(D.soaps.some(o=>Math.hypot(o.x/45-x,o.y/45-z)<o.r/45+.3)||[P.FIOC,P.FIOC2].some(o=>inside(o,x,z,.4)))continue;
    assert.ok(B.seen(x,z)-S.terreno(x,z)<.3,`something drawn and not solid on the road at ${p}, ${v}`);}}
});
test('the circuit is light: two small files read only when one races there, no downloaded model, a third of the triangles of the scene it replaces',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('bagno.js')+size('attrezzi.js')<160e3);assert.equal(fs.existsSync(path.join(SITE,'assets/palco3d/scenes/bagno-r18.glb')),false);
  assert.ok(B.triangles<240e3,'triangles '+B.triangles);assert.ok(B.meshes<75,'draw calls '+B.meshes);
  const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/const ttrSceneFiles=\{"bagno-sprint":"bagno\.js"[,}]/);assert.doesNotMatch(stage,/bagno-r18/);
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:bagno|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/bagno.js','js/17c-bagno-sprint-g41.js','js/17d-bagno-sprint-g41-2d.js','js/70a-cordoli-bagno.js','js/70f-bagno-3d.js','assets/track-previews-r25-proportions/bagno-sprint.webp']){
    const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
  assert.equal(m.files.some(f=>f.path.includes('bagno-r18')),false);
});
test('the picture has its own way down: into the water one sinks with a splash and the camera stays still; from the toothbrush a visible dry descent; no void spin',()=>{
  const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/o\.r16Fall=o\.affonda\|\|o\.surfaceDrop\?null:ttrR16FallState/);assert.match(stage,/!n\.telecamera\.fissa/);assert.equal(S.telecamera.fissa,true);assert.ok(S.telecamera.sotto<0);
  assert.equal(typeof S.stato.quadro,'function');assert.equal(S.scena.musica??null,null);
});
