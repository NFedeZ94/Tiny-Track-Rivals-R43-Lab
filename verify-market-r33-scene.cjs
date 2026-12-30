'use strict';
// What one sees of the 3D supermarket: the race and the picture agree, no wheel sinks, nobody is hidden from the camera, everything is on one real scale,
// there are no arrows on the road, and the circuit costs a phone little: two small files read only when one races there, no downloaded model.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/market-r33.cjs');
const B=built(),{S,page}=B,P=S.B.pista,G=S.B.pezzi,K=page.TTRCore,D=page.TTRMarketTrack,M=page.TTRCordoli3D['market-rush'],Q=page.TTRMarket3D;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return [(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a];};
test('the race copy of kerbs, barrier, walls, sauce and solid objects is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-market.js'),kerbFile(),'run: node test-fixtures/market-r33.cjs --write');});
test('no wheel is ever below what is drawn: floor, sauce, folded and flat cardboard',()=>{
  let worst=0,where='',done=0;const places=[];for(let s=0;s<D.length;s+=7){const p=s/D.length;for(const v of [-96,-48,0,48,96])places.push(side(p,v));}
  const c=P.CARTONE,cs=Math.cos(c.a),sn=Math.sin(c.a);for(let u=-c.l;u<-.05;u+=.1)for(let v=-.7;v<=.7;v+=.35)places.push([c.x+cs*u-sn*v,c.z+sn*u+cs*v,c.a]);
  for(const name of ['scatto','titan','volt']){const four=B.model(name);for(const [x,z,a] of places){const {u,v}=P.locale(c,x,z);if(u>-1.3&&u<1.4&&Math.abs(v)>.75&&Math.abs(v)<2.2)continue; // half on the fold: the car tips on its edge
    if(u>=-.05&&u<1.5&&Math.abs(v)<1.6)continue;done++;for(const w of B.stand(four,x,z,a,S.terreno)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)}`;}}}}
  assert.ok(done>12000,'checked '+done);assert.ok(worst<.1,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);
});
test('on the belt every wheel stands on the belt, on both ramps too',()=>{
  const four=B.model('scatto'),N=P.NASTRO,ground=(x,z)=>S.stato.suolo(x,z,{sup:'nastro'});let worst=0,above=0;for(let z=N.z0+.8;z<N.z1-.8;z+=.12)for(const v of [-.2,0,.2])for(const w of B.stand(four,N.x+v,z,-Math.PI/2,ground)){const d=B.seen(w.x,w.z,w.y+.5)-w.y;worst=Math.max(worst,d);above=Math.max(above,-d);}
  assert.ok(worst<.06,'sinks '+worst);assert.ok(above<.09,'floats '+above);
});
test('nobody is ever hidden from the camera of the race, on the road and on the belt',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180,points=[];assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  for(let p=0;p<1;p+=.004)for(const v of [-90,0,90])points.push(side(p,v));for(let t=0;t<=1;t+=.04){const q=D.shortcutPoint(t);points.push([q.x/45,q.y/45]);}
  const hidden=[];for(const [x,z] of points){const y=S.terreno(x,z)+.45;for(let t=.7;t<distanza-1;t+=.12)if(B.seen(x,z+t*Math.cos(E))>y+t*Math.sin(E)){hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);break;}}
  assert.deepEqual(hidden,[],hidden.length+' of '+points.length);
});
test('everything solid is drawn where the race holds it, and nothing tall is drawn on the road',()=>{
  const top=(x0,y0,x1,y1)=>{let t=-9;for(let i=1;i<8;i++)for(let j=1;j<8;j++)t=Math.max(t,B.seen((x0+(x1-x0)*i/8)/45,(y0+(y1-y0)*j/8)/45));return t;};
  for(const [x,y,r] of M.oggetti)assert.ok(top(x-r*.7,y-r*.7,x+r*.7,y+r*.7)>.35,`an invisible wall at ${x},${y}`);for(const m of M.muri.slice(0,-3))assert.ok(top(...m)>.2,`an invisible wall at ${m}`);
  for(let p=0;p<1;p+=.002)for(const v of [-85,-40,0,40,85]){const [x,z]=side(p,v);assert.ok(B.seen(x,z)-S.terreno(x,z)<.12,`something drawn and not solid on the road at ${p.toFixed(3)}, ${v}`);}
});
test('one real scale for everything: a unit is forty centimetres, and goods, shelves, trolleys and tills have the size they have in a shop',()=>{
  const cm=v=>v*40;assert.equal(P.metri(.4),1);const box=k=>{const g=G.STAMPI[k];return [cm(g[0]),cm(g[1])];};
  for(const [k,a,b] of [['cereali',7,22],['lattina',7,9],['bottiglia',8,11],['latte',6,9]]){const [x,z]=box(k);assert.ok(x>=a&&x<=b&&z>=a&&z<=b,`${k}: ${x} × ${z} cm`);}
  assert.ok(Math.abs(cm(S.B.pelati.LARGO*2)-9.9)<.1,'a tin of tomatoes');for(const s of P.SCAFFALI)assert.ok(cm(s.w)>90&&cm(s.w)<120,'a double shelf');assert.ok(Math.abs(cm(P.ROBOT.r*2)-60)<2,'the robot');assert.ok(Math.abs(cm(P.VASCHE.w)-95)<1,'a freezer');
  for(const [n,o] of Object.entries(G.ORTO))assert.ok(cm(o.forma[0]*2)>4&&cm(o.forma[0]*2)<10,n);
});
test('no arrow is painted on the road, and the road is the floor itself, a little lighter',()=>{
  const text=read('assets/palco3d/market.js');assert.doesNotMatch(text,/frecc(?!ia: '#)/i);const base=text.indexOf('const velo = () =>'),veil=text.slice(base,text.indexOf('return t;',base));assert.match(veil,/rgba\(255,255,255,\$\{a\}\)/);
  const a=[...veil.matchAll(/\[\[1\.15, ([\d.]+)\], \[1\.08, ([\d.]+)\], \[1\.02, ([\d.]+)\], \[\.95, ([\d.]+)\]\]/g)][0].slice(1).map(Number).reduce((s,v)=>s+v,0);assert.ok(a>.15&&a<.35,'how much lighter: '+a);
});
test('the circuit is light: two small files read only when one races there and no downloaded model',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('market.js')+size('attrezzi.js')<125e3);for(const n of ['market-rush-night-r6.glb','market-jump-object-r24.glb'])assert.equal(fs.existsSync(path.join(SITE,'assets/palco3d/scenes',n)),false);
  assert.ok(B.triangles<520e3,'triangles '+B.triangles); // in all: a view draws a third of them
  const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/const ttrSceneFiles=\{"bagno-sprint":"bagno\.js","market-rush":"market\.js"[,}]/);assert.doesNotMatch(stage,/market-rush-night|market-jump|mrPilotScene/);
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:market|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/market.js','js/70a-cordoli-market.js','js/70f-market-3d.js','assets/track-previews-r25-proportions/market-rush.webp']){const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
  assert.equal(m.files.some(f=>/scenes\/market/.test(f.path)),false);
});
test('what is out of the picture is not drawn: the scene is cut in tiles that know where they are',()=>{
  let tiles=0,wide=0;B.W.S.traverse(o=>{if(!o.isMesh||!/^(riquadro|merce|cordoli)/.test(o.name))return;tiles++;assert.equal(o.frustumCulled,true,o.name);const s=o.isInstancedMesh?o.boundingSphere:o.geometry.boundingSphere;assert.ok(s&&s.radius>0,o.name);if(s.radius>14)wide++;});assert.ok(tiles>100,String(tiles));assert.ok(wide<14,'too wide to be skipped: '+wide);
});
