'use strict';
// What one sees of the bathroom on two levels: the race and the picture agree, no wheel ever sinks into anything drawn, nobody is hidden from the camera, and the
// circuit costs a phone little: two files read only when one races there, no downloaded model.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/bagno-r29.cjs');
const B=built(),{S,page}=B,P=S.B.pista,K=page.TTRCore,D=page.TTRBathG41.track,M=page.TTRCordoli3D['bagno-sprint'],Q=page.TTRBagno3D;
const inside=(o,x,z,m)=>{const {u,v}=P.locale(o,x,z);return Math.abs(u)<(o.l??o.half*2/45)/2+m&&Math.abs(v)<(o.w??.6)/2+m;};
const solid=(x,z,m)=>M.strada.some(([X,Y,r])=>Math.hypot(X/45-x,Y/45-z)<r/45+m);
// where a car can stand: the road, side to side, without the three things that stop it and the swab one hops over
const places=(sides,step=.004)=>{const L=[];for(let p=0;p<1;p+=step){const q=D.point(p),a=D.tangent(p),h=D.halfAt(p)-24;for(const f of sides){const v=f*h,x=(q.x-Math.sin(a)*v)/45,z=(q.y+Math.cos(a)*v)/45;if(!solid(x,z,.55)&&!inside(P.FIOC,x,z,.75))L.push([x,z,a,p,v]);}}return L;};
test('the race copy of kerbs, gate and solid objects is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-bagno.js'),kerbFile(),'run: node test-fixtures/bagno-r29.cjs --write');});
test('no wheel is ever below what is drawn, triangle by triangle: tiles, rim, towel, tub, sponge, bamboo board',()=>{
  let worst=0,where='',done=0;const L=places([-1,-.5,0,.5,1],.0018);for(let x=P.SPUGNA.x-3;x<P.SPUGNA.x+3;x+=.37)for(let z=P.SPUGNA.z-2;z<P.SPUGNA.z+2;z+=.41)L.push([x,z,.4],[x,z,2.1]);
  for(const name of ['scatto','titan','volt']){const four=B.model(name);for(const [x,z,a] of L){if(K.nearestTrack({x:x*45,y:z*45},D.points).distance>128)continue;done++;
    for(const w of B.stand(four,x,z,a,S.terreno)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)}`;}}}}
  assert.ok(done>8000,'checked '+done);assert.ok(worst<.16,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);
});
test('on the finished foam bridge every wheel stands on the foam',()=>{
  const four=B.model('scatto'),ground=(x,z)=>P.suSchiuma(x,z,true)??S.terreno(x,z);let worst=0;
  for(let t=.06;t<.94;t+=.004)for(const v of [-36,0,36]){const q=D.shortcutPoint(t),a=D.shortcutTangent(t);for(const w of B.stand(four,(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a,ground))worst=Math.max(worst,ground(w.x,w.z)-w.y);}
  assert.ok(worst<.035,'by '+worst);
});
test('nobody is ever hidden from the camera of the race: on the counter behind the basin, on towel and board, down in the tub, on the foam',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180;assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  const points=places([-1,0,1]).map(q=>q.slice(0,2));for(let t=0;t<=1;t+=.05){const q=D.shortcutPoint(t);points.push([q.x/45,q.y/45]);}
  const hidden=[];for(const [x,z] of points){const y=(P.suSchiuma(x,z,true)??S.terreno(x,z))+.45;
    for(let t=.7;t<distanza-1;t+=.12)if(B.seen(x,z+t*Math.cos(E))>y+t*Math.sin(E)){hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);break;}}
  assert.deepEqual(hidden,[],hidden.length+' of '+points.length);
});
test('everything solid is drawn where the race holds it, and nothing tall is drawn on the road',()=>{
  for(const [x,y,r] of [...M.oggetti,...M.strada])if(r>14){let top=-9;for(let u=-.8;u<=.8;u+=.2)for(let w=-.8;w<=.8;w+=.2)if(u*u+w*w<.7)top=Math.max(top,B.seen((x+u*r)/45,(y+w*r)/45));assert.ok(top>S.terreno(x/45,y/45)+.2,`an invisible wall at ${x},${y}: ${top}`);}
  for(const [x,z,,p,v] of places([-1,-.5,0,.5,1],.002)){if(inside(P.SPUGNA,x,z,.6))continue;assert.ok(B.seen(x,z)-S.terreno(x,z)<.3,`something drawn and not solid on the road at ${p.toFixed(3)}, ${v.toFixed(0)}`);}
});
test('basin and tub are drawn where they push a car back',()=>{
  const [X,Y,rx,ry]=M.catino;for(let i=0;i<48;i++){const b=i/48*6.283,k=1.16,x=(X+Math.cos(b)*rx*k)/45,z=(Y+Math.sin(b)*ry*k)/45,over=B.seen(x,z);if(z*45<M.piano[1]+20)continue;const d=K.nearestTrack({x:x*45,y:z*45},D.points);if(d.distance<D.halfAt(d.p)-30)assert.ok(over-S.terreno(x,z)<.3,'the rim of the basin over the road');}
  for(let i=0;i<48;i++){const b=i/48*6.283,x=(X+Math.cos(b)*rx*.7)/45,z=(Y+Math.sin(b)*ry*.7)/45;assert.ok(B.seen(x,z)>.8,'the basin is there');}
  for(let p=0;p<1;p+=.004){const q=D.point(p);if(q.y<1600)continue;for(const s of [-1,1]){const a=D.tangent(p),h=D.halfAt(p),x=q.x-Math.sin(a)*h*s,y=q.y+Math.cos(a)*h*s;assert.ok(Q.parete(x,y).d<4,`the wall of the tub on the road at ${p.toFixed(3)}`);}}
});
test('the circuit is light: two files read only when one races there, no downloaded model',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('bagno.js')+size('attrezzi.js')<190e3,String(size('bagno.js')+size('attrezzi.js')));assert.equal(fs.existsSync(path.join(SITE,'assets/palco3d/scenes/bagno-r18.glb')),false);
  assert.ok(B.triangles<330e3,'triangles '+B.triangles);assert.ok(B.meshes<95,'draw calls '+B.meshes);
  const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/const ttrSceneFiles=\{"bagno-sprint":"bagno\.js"[,}]/);assert.doesNotMatch(stage,/bagno-r18/);
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:bagno|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/bagno.js','js/17c-bagno-sprint-g41.js','js/17d-bagno-sprint-g41-2d.js','js/70a-cordoli-bagno.js','js/70f-bagno-3d.js','assets/track-previews-r25-proportions/bagno-sprint.webp']){
    const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
});
test('the picture has its own way down: into the water one sinks with a splash and the camera stays still; no void spin',()=>{
  const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/o\.r16Fall=o\.affonda\|\|o\.surfaceDrop\?null:ttrR16FallState/);assert.match(stage,/!n\.telecamera\.fissa/);assert.equal(S.telecamera.fissa,true);assert.ok(S.telecamera.sotto<0);
  assert.equal(typeof S.stato.quadro,'function');assert.equal(S.scena.musica??null,null);
});
test('a phone that loses 3D half way goes on in 2D on the same map: the drawing follows road, ramps, water and foam of this one, and says nothing in words',()=>{
  const text=read('js/17d-bagno-sprint-g41-2d.js');assert.match(text,/window\.TTRBathG41Veste = Object\.freeze\(/);assert.doesNotMatch(text,/(?:fill|stroke)Text\(/);
  const calls=[],ctx=new Proxy({},{get:(_,k)=>k==='canvas'?{}:(...a)=>{calls.push([k,...a]);return {addColorStop(){}};},set:()=>true}),vm=require('node:vm');vm.runInContext(text,page.window?.document?page:page);
  const V=page.TTRBathG41Veste.TTRBathVisuals;for(const f of ['render','waterMotion','drawBottle','drawTowel'])assert.equal(typeof V[f],'function',f);V.render(ctx,ctx);V.waterMotion(ctx,1.2);
  const ovals=calls.filter(c=>c[0]==='ellipse').map(c=>c.slice(1,5).map(Math.round).join());assert.ok(ovals.includes([M.catino[0],M.catino[1],M.catino[2],M.catino[3]].join()),'the basin');assert.ok(ovals.includes([D.pool.x,D.pool.y,D.pool.rx,D.pool.ry].join()),'the water');
  for(const f of ['js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'])assert.ok(read(f).includes("'17d-bagno-sprint-g41-2d.js?v=rc35-r51-bagno-v1'"),f+' asks for this one, not for the one a phone may still hold');
});
