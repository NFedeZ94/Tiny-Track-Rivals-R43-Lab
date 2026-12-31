'use strict';
// What one sees of the 3D laundry: the race and the picture agree, no wheel sinks, nobody is hidden from the camera, everything is on one real scale, there are no
// arrows on the road and no words on things, what moves is drawn where the race has it, and the circuit costs a phone little.
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const {SITE,read,kerbFile,built}=require('./test-fixtures/laundry-r43.cjs');
const B=built(),{S,W,page}=B,P=S.B.pista,K=page.TTRCore,D=page.TTRSeason.get('laundry-slide').track,M=page.TTRCordoli3D['laundry-slide'],Q=page.TTRLaundry3D,T=B.stage.three;
const side=(p,v)=>{const q=D.point(p),a=D.tangent(p);return [(q.x-Math.sin(a)*v)/45,(q.y+Math.cos(a)*v)/45,a];},cut=(t,v=0)=>{const q=D.shortcutPoint(t),a=D.shortcutPoint(Math.max(0,t-.01)),b=D.shortcutPoint(Math.min(1,t+.01)),n=Math.atan2(b.y-a.y,b.x-a.x);return [(q.x-Math.sin(n)*v)/45,(q.y+Math.cos(n)*v)/45,n];};
// distance in units from the nearest solid thing: circles, turned boxes
const round=[...M.oggetti,...M.strada].map(q=>q.slice(0,3).map(v=>v/45)),boxes=[...M.muri,M.rullo].map(([x,y,a,l,w])=>[x/45,y/45,a,l/45,w/45]);
const box=(x,z,[X,Z,a,l,w])=>{const c=Math.cos(a),s=Math.sin(a),u=Math.abs((x-X)*c+(z-Z)*s)-l,v=Math.abs((z-Z)*c-(x-X)*s)-w;return Math.max(u,v)>0?Math.hypot(Math.max(u,0),Math.max(v,0)):Math.max(u,v);};
const solid=(x,z)=>{let d=9;for(const [X,Z,r] of round)d=Math.min(d,Math.hypot(X-x,Z-z)-r);for(const b of boxes)d=Math.min(d,box(x,z,b));return d;};
const light=(x,z)=>Math.min(...P.SPARSI.map(o=>Math.hypot(o.x-x,o.z-z)-o.r)); // soap and reels: a car pushes them, it never stands on them
const state=o=>{const g={cars:[],t:0};S.stato.nuova(g);return Object.assign(g,o);},frame=(g,dt=1/60,t=g.t)=>{S.scena.anima(W,g,dt,t);W.S.updateMatrixWorld(true);};
const spun=(s,more={})=>state({apre:s,balla:s,t:300,...more});
test('the race copy of kerbs, walls, towels, roller, soap, steam and balls is the one the scene writes',()=>{assert.equal(read('js/70a-cordoli-laundry.js'),kerbFile(),'run: node test-fixtures/laundry-r43.cjs --write');});
test('no wheel is ever below what is drawn: floor, rug, washboard, handle of the roller',()=>{
  frame(state({}));B.look();let worst=0,where='',done=0;for(const name of ['scatto','titan','volt']){const four=B.model(name);for(let s=0;s<D.length;s+=9)for(const v of [-84,-42,0,42,84]){const p=s/D.length,[x,z,a]=side(p,v);if(solid(x,z)<.75||light(x,z)<.95)continue;done++;
    for(const w of B.stand(four,x,z,a,S.stato.suolo)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${(w.x*45).toFixed(0)},${(w.z*45).toFixed(0)} at ${p.toFixed(3)}`;}}}}
  assert.ok(done>11000,'checked '+done);assert.ok(worst<.13,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);
});
test('the board stands on its legs above the towels, then lies on them: wheels run on towel, board and towel, never below what is drawn',()=>{
  const g=state({});frame(g);B.look();const tip=()=>new T.Vector3(.4,0,0).applyMatrix4(W.asse.matrixWorld),end=()=>new T.Vector3(P.ASSE.l-.4,0,0).applyMatrix4(W.asse.matrixWorld);assert.ok(tip().y>3&&end().y>3,'up: '+tip().y);
  for(const [x,z] of [cut(.24),cut(.76)])assert.ok(B.seen(x,z,2.4)>.9,'the towels are piled up in the way');
  Object.assign(g,spun(Q.circuito.durata));frame(g);B.look();assert.ok(Math.abs(tip().y-P.ASSE.giu)<.05&&Math.abs(end().y-P.ASSE.giu)<.05,'down: '+tip().y);
  let worst=0,where='',high=0,step=0;const suolo=(x,z)=>S.stato.suolo(x,z,null,g);for(const name of ['scatto','titan']){const four=B.model(name);for(const v of [-28,0,28]){let was=null;for(let t=.02;t<.98;t+=.004){const [x,z,a]=cut(t,v);for(const w of B.stand(four,x,z,a,suolo)){const d=B.seen(w.x,w.z,w.h0+.42)-w.y;if(d>worst){worst=d;where=`${name} ${t.toFixed(3)}, ${v}`;}}
    const h=suolo(x,z);high=Math.max(high,h);if(was!==null&&!v)step=Math.max(step,Math.abs(h-was));was=h;}}}
  assert.ok(worst<.15,`a wheel sinks by ${(worst*45).toFixed(1)} px at ${where}`);assert.ok(high>P.ASSE.giu-.02);assert.ok(step<.075,'no step on the way up or down: '+step.toFixed(3));
});
test('nobody is ever hidden from the camera of the race, on the road and on the board, wherever the washing machine has walked',()=>{
  const {gradi,distanza}=S.telecamera,E=gradi*Math.PI/180,points=[];assert.deepEqual([gradi,distanza,S.telecamera.campo],[50,23,28.300286203955547]);
  for(let p=0;p<1;p+=.004)for(const v of [-90,-45,0,45,90])points.push([...side(p,v),0]);for(let t=0;t<=1;t+=.02)points.push([...cut(t),1]);
  for(const s of [9,Q.BALLO.parte+Q.BALLO.va+.5]){const g=spun(s);frame(g);B.look();const hidden=[],out=Q.cammina(s)/45;for(const [x,z,,on] of points){if(solid(x,z)<.6||light(x,z)<.7||x<P.LAVATRICE.x+P.LAVATRICE.l/2+out+.6&&x>12.5&&z>25.6&&z<34)continue; // the car would be touching it
    const y=(on?S.stato.suolo(x,z,null,g):S.terreno(x,z))+.45;for(let t=.7;t<distanza-1;t+=.12)if(B.seen(x,z+t*Math.cos(E))>y+t*Math.sin(E)){hidden.push(`${(x*45).toFixed(0)},${(z*45).toFixed(0)}`);break;}}
    assert.deepEqual(hidden,[],`${hidden.length} of ${points.length} after ${s} s`);}
});
test('everything solid is drawn where the race holds it, and nothing else stands on the road',()=>{
  const top=(x,z,r)=>{let t=-9;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)t=Math.max(t,B.seen(x+r*.32*i,z+r*.32*j)-S.terreno(x,z));return t;};frame(state({}));B.look();for(const [x,z,r] of round)assert.ok(top(x,z,r)>.25,`an invisible wall at ${x.toFixed(1)},${z.toFixed(1)}`);
  for(const [X,Z,a,l,w] of boxes)for(const [u,v] of [[.9,0],[-.9,0],[0,.9],[0,-.9]]){const c=Math.cos(a),s=Math.sin(a),x=X+c*u*l-s*v*w,z=Z+s*u*l+c*v*w;if(z<0)continue;let h=-9;for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)h=Math.max(h,B.seen(x+i*.12,z+j*.12)-S.terreno(x,z));assert.ok(h>.1,`nothing is drawn at ${x.toFixed(1)},${z.toFixed(1)}: ${h.toFixed(2)}`);}
  for(let p=0;p<1;p+=.002)for(const v of [-85,-40,0,40,85]){const [x,z]=side(p,v);if(solid(x,z)<.14||light(x,z)<.2||P.suManico(x,z)>0)continue;assert.ok(B.seen(x,z)-S.terreno(x,z)<.14,`something drawn and not solid on the road at ${p.toFixed(3)}, ${v}: ${(B.seen(x,z)-S.terreno(x,z)).toFixed(2)}`);}
});
test('washing machine, ball and steam are drawn where the race has them',()=>{
  const g=spun(0);let far=0,wide=0,seen=0;for(let s=0;s<40;s+=.31){Object.assign(g,{apre:s,balla:s});frame(g);far=Math.max(far,Math.abs(W.lavatrice.position.x-P.LAVATRICE.x-Q.cammina(s)/45));}assert.ok(far<.08,`the machine is ${(far*45).toFixed(1)} px off`);
  const {prima,ogni}=M.palline,a=W.palline.instanceMatrix.array;for(let t=1;t<prima+ogni*4;t+=.057){g.t=t;frame(g);const q=Q.pallina(t);if(!q)continue;seen++;const i=q.i*16;assert.ok(Math.hypot(a[i+12]*45-q.x,a[i+14]*45-q.y)<1.5&&Math.abs(a[i+13]*45-q.h)<1.5,`ball at ${t.toFixed(2)}`);}assert.ok(seen>100);
  // the cloud: seen when it blows, only then, and inside the strip where it pushes
  const V=Q.VAPORE,cloud=()=>W.vapore.slice(3).filter(q=>q.material.opacity>.12);g.t=V.parte+V.giro*5+.9;frame(g);const puffs=cloud();assert.ok(puffs.length>8,String(puffs.length));for(const q of puffs){const d=Q.vento(q.position.x*45,(q.position.z-.2)*45,g.t);if(!d)wide++;}assert.ok(wide<puffs.length*.35,`${wide} of ${puffs.length} puffs outside`);g.t=V.parte+V.giro*5-.8;frame(g);assert.equal(cloud().length,0);
});
test('soap and reels are drawn where the race has them: the reels fall over, roll and unwind their thread, the soap leaves foam behind',()=>{
  const g=spun(20,{sparsi:P.SPARSI.map(o=>({x:o.x,z:o.z,a:o.a,giro:0,via:false})),scia:[]});S.scena.nuova({W});frame(g);const up=q=>new T.Vector3(0,1,0).applyQuaternion(q.g.quaternion).y;assert.ok(up(W.sparsi[1])>.99,'standing');const thread=q=>q.filo.m.geometry.drawRange.count;assert.equal(thread(W.sparsi[1]),0);
  Object.assign(g.sparsi[1],{via:true});for(let i=0;i<40;i++){g.sparsi[1].x+=.1;g.sparsi[1].giro+=.27;g.sparsi[1].a=-Math.PI/2;g.sparsi[0].x-=.1;frame(g);}
  assert.ok(Math.abs(up(W.sparsi[1]))<.02,'lying');assert.ok(thread(W.sparsi[1])>=60);for(const i of [0,1])assert.ok(Math.hypot(W.sparsi[i].g.position.x-g.sparsi[i].x,W.sparsi[i].g.position.z-g.sparsi[i].z)<.001);const y=W.sparsi[1].g.position.y;assert.ok(y>.25&&y<.45,'on the floor: '+y);
  g.scia=[{x:30,z:34,eta:1},{x:31,z:34,eta:5.4}];frame(g);const s=(i,j)=>W.scia.instanceMatrix.array[(i*4+j)*16];assert.ok(s(0,1)>.08&&s(1,1)<.02);assert.equal(W.scia.count,8);g.scia=[];frame(g);assert.equal(W.scia.visible,false);S.scena.nuova({W});
});
test('at the last lap the socks sway down from the rack and stay on the floor',()=>{
  const g=spun(60,{t:62});frame(g);assert.ok(W.calzini.every(c=>!c.q.visible));let low=99;for(let k=0;k<60*6;k++){g.ribalta=k/60;g.t=62+k/60;frame(g);for(const c of W.calzini)if(c.q.visible)low=Math.min(low,c.q.position.y);}assert.ok(W.calzini.length>=7&&W.calzini.every(c=>c.q.visible&&c.q.position.y<.12));assert.ok(low>0);
});
test('one real scale for everything: a unit is 8.2 centimetres, and each thing has the size it has in a laundry',()=>{
  const u=P.metri(.01),about=(v,a,b,n)=>assert.ok(v/u>=a&&v/u<=b,`${n}: ${(v/u).toFixed(1)} cm`);about(P.LAVATRICE.l,58,62,'washing machine');about(P.LAVATRICE.h,82,88,'its height');about(P.ASCIUGATRICE.l,58,62,'dryer');about(P.ASSE.l,55,80,'table-top ironing board');about(P.ASSE.w,26,34,'its width');
  about(P.SOTTOPENTOLA.l,30,36,'mat of the iron');about(P.SAPONE.l,9,12,'soap');about(P.ROCCA.h,6,8,'reel');about(P.RULLO.z1-P.RULLO.z0,10,13,'roll of the lint roller');about(P.RULLO.z1-P.RULLO.manico,23,30,'the whole roller');about(P.PALLINE.r*2,6,8,'dryer ball');about(P.LAVATOIO.l,55,62,'washboard');about(P.STENDINO.h,85,105,'rack');
});
test('no arrow is painted on the road, no word on anything, and the road is the floor itself, a little lighter',()=>{
  const text=read('assets/palco3d/laundry.js');assert.doesNotMatch(text,/frecc(?!ia: '#)/i);assert.doesNotMatch(text,/fillText|strokeText|centra\(/);assert.doesNotMatch(text,/__laundry|console\./);
});
test('the circuit is light: two small files read only when one races there and no downloaded model',()=>{
  const size=n=>fs.statSync(path.join(SITE,'assets/palco3d',n)).size;assert.ok(size('laundry.js')+size('attrezzi.js')<142e3,String(size('laundry.js')+size('attrezzi.js')));assert.deepEqual(fs.readdirSync(path.join(SITE,'assets/palco3d/scenes')).filter(n=>/^laundry/.test(n)),[],'the old model is gone');
  assert.ok(B.triangles<790e3,'triangles '+B.triangles);const stage=read('assets/palco3d/palco3d.js');assert.match(stage,/const ttrSceneFiles=\{"bagno-sprint":"bagno\.js","market-rush":"market\.js","sofa-loop":"sofa\.js","playroom-panic":"playroom\.js","laundry-slide":"laundry\.js"[,}]/);assert.doesNotMatch(stage,/lsPilot|lsGate|laundry-slide-night/);
  for(const f of ['index.html','lab-r22d/index.html','lab-r22d/extra-lab.html'])assert.doesNotMatch(read(f),/palco3d\/(?:laundry|attrezzi)\.js/,f+' does not read them by itself');
  const m=JSON.parse(read('r33-offline-manifest.json')),listed=Object.fromEntries(m.files.map(f=>[f.path,f]));assert.match(read('sw-r33.js'),new RegExp("const BUILD='"+m.build+"'"));
  for(const f of ['assets/palco3d/attrezzi.js','assets/palco3d/laundry.js','js/70a-cordoli-laundry.js','js/70f-laundry-3d.js','assets/track-previews-r25-proportions/laundry-slide.webp']){const b=fs.readFileSync(path.join(SITE,f));assert.ok(listed[f],f+' is in the offline copy');assert.equal(listed[f].sha256,createHash('sha256').update(b).digest('hex'),f);}
  assert.equal(m.files.some(f=>/scenes\/laundry/.test(f.path)),false);
});
test('what is out of the picture is not drawn: the scene is cut in tiles that know where they are',()=>{
  const tiles=[];W.S.traverse(o=>{if(o.isMesh&&o.name==='riquadro')tiles.push(o);});assert.ok(tiles.length>30,'tiles '+tiles.length);assert.ok(tiles.every(o=>o.frustumCulled!==false&&o.geometry.boundingSphere?.radius<40));
});
