/* Bagno Sprint R4.1 — refined toothbrush and tighter shortcut edges. */
(()=>{'use strict';const T=window.TTRBathTrack;
 const tau=Math.PI*2;
 function rr(c,x,y,w,h,r,fill,stroke,lw=3){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function ell(c,x,y,rx,ry,fill,stroke,lw=3){c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke();}}
 function grad(c,x,y,x2,y2,stops){const g=c.createLinearGradient(x,y,x2,y2);for(const [p,s] of stops)g.addColorStop(p,s);return g;}
 function rad(c,x,y,r,stops){const g=c.createRadialGradient(x-r*.24,y-r*.27,0,x,y,r);for(const [p,s] of stops)g.addColorStop(p,s);return g;}
 function path(c,pts,close=false){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));if(close)c.closePath();}
 function line(c,pts,w,color,close=false){c.lineWidth=w;c.strokeStyle=color;c.lineCap='round';c.lineJoin='round';path(c,pts,close);c.stroke();}
 function at(c,o,f){c.save();c.translate(o.x,o.y);c.rotate(o.a||0);f();c.restore();}
 let seed=123;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
 function counter(c){const {w,h}=T.world;c.fillStyle=grad(c,0,0,w,h,[[0,'#eee8dd'],[.5,'#d5cabe'],[1,'#b4a99d']]);c.fillRect(0,0,w,h);seed=31;
  for(let i=0;i<22000;i++){c.fillStyle=i%3?'#8d7d691c':'#ffffff45';c.fillRect(rnd()*w,rnd()*h,2+rnd()*5,1+rnd()*3);}
  // mirror on the rear wall and countertop front lip
  rr(c,90,40,w-180,205,25,'#585e61');rr(c,108,54,w-216,171,15,grad(c,0,54,0,225,[[0,'#93b1bb'],[.45,'#e4f4f5'],[1,'#8ca6ae']]),'#fff',4);
  c.save();c.beginPath();c.roundRect(108,54,w-216,171,15);c.clip();for(let i=0;i<7;i++){c.fillStyle='#f7ffff45';c.beginPath();c.moveTo(i*550,54);c.lineTo(i*550+110,54);c.lineTo(i*550-20,225);c.lineTo(i*550-130,225);c.fill();}c.restore();
  rr(c,54,h-128,w-108,95,22,'#8c8175');rr(c,54,h-142,w-108,37,15,'#efe6d7');
 }
 function basin(c){const {x,y,rx,ry}=T.pool;ell(c,x+25,y+42,1190,818,'#635d5360');ell(c,x,y,1180,812,grad(c,x-900,y-700,x+900,y+700,[[0,'#fff'],[.52,'#e8e8e2'],[1,'#a4b1b5']]),'#a5abad',7);
  // recessed bowl: white rim, shaded slopes, then the standing water
  ell(c,x,y,1075,712,'#fcfcf6','#fff',6);ell(c,x,y+12,1000,646,rad(c,x,y+12,1090,[[0,'#c1cdd0'],[.63,'#dbe3e2'],[.86,'#9dabb1'],[1,'#718b95']]),'#aab5b8',5);
  ell(c,x,y+25,865,550,grad(c,x,y-530,x,y+560,[[0,'#a3b7be'],[.32,'#d0dfdf'],[1,'#eef4ee']]),'#c2d1d1',4);
  const water=grad(c,x,y-ry,x,y+ry,[[0,'#3188ad'],[.42,'#72c9da'],[1,'#b1e4e5']]);ell(c,x,y+9,rx,ry,'#24687a66');ell(c,x,y,rx,ry,water,'#e4f9f7',7);c.save();c.beginPath();c.ellipse(x,y,rx-4,ry-4,0,0,tau);c.clip();const depth=rad(c,x-rx*.18,y-ry*.23,rx,[[0,'#bdf8f62a'],[.72,'#17678108'],[1,'#124b7066']]);c.fillStyle=depth;c.fillRect(x-rx,y-ry,rx*2,ry*2);c.restore();
  c.save();c.beginPath();c.ellipse(x,y,rx-4,ry-4,0,0,tau);c.clip();seed=173;for(let i=0;i<45;i++){const xx=x+(rnd()-.5)*2*rx,yy=y+(rnd()-.5)*2*ry;c.strokeStyle=i%3?'#dcffff60':'#2a779b35';c.lineWidth=3+rnd()*4;c.beginPath();c.ellipse(xx,yy,25+rnd()*95,6+rnd()*11,0,0,tau);c.stroke();}c.restore();
  const d=T.drain;ell(c,d.x,d.y,83,83,'#408b9a8c');ell(c,d.x,d.y,67,67,grad(c,d.x-70,d.y-70,d.x+70,d.y+70,[[0,'#e7fbfb'],[.48,'#668c99'],[1,'#d2ebee']]),'#afdae2',4);for(let i=0;i<7;i++){const a=i*tau/7;ell(c,d.x+37*Math.cos(a),d.y+37*Math.sin(a),9,9,'#214953');}ell(c,d.x,d.y,11,11,'#214953');
 }
 // True 3D geometry, projected once into cached 2.5D sprites at the active camera angle.
 const bathMeshCache=new Map();
 const sub3=(a,b)=>a.map((v,i)=>v-b[i]), dot3=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], unit3=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n);};
 function meshBuilder(){const faces=[];
  const add=(v,color,metal=false)=>faces.push({v,color,metal});
  // Rounded rectangular / elliptical horizontal sections. z is genuine height.
  function profile(rows,color,power=1,cx=0,cy=0,metal=false){const N=40;const rings=rows.map(([z,rx,ry])=>Array.from({length:N},(_,i)=>{const a=i*tau/N,u=Math.cos(a),v=Math.sin(a);return [cx+rx*Math.sign(u)*Math.abs(u)**power,cy+ry*Math.sign(v)*Math.abs(v)**power,z];}));add([...rings[0]].reverse(),color,metal);for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++)add([rings[j][i],rings[j][(i+1)%N],rings[j+1][(i+1)%N],rings[j+1][i]],color,metal);add(rings.at(-1),color,metal);}
  function pipe(points,radii,color,metal=false){const N=32;const rings=points.map((p,j)=>{const d=unit3(sub3(points[Math.min(j+1,points.length-1)],points[Math.max(0,j-1)])),u=unit3(cross3(Math.abs(d[0])>.9?[0,1,0]:[1,0,0],d)),v=cross3(d,u),r=Array.isArray(radii)?radii[j]:radii;return Array.from({length:N},(_,i)=>{const a=i*tau/N;return p.map((x,k)=>x+r*(Math.cos(a)*u[k]+Math.sin(a)*v[k]));});});add([...rings[0]].reverse(),color,metal);for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++)add([rings[j][i],rings[j][(i+1)%N],rings[j+1][(i+1)%N],rings[j+1][i]],color,metal);add(rings.at(-1),color,metal);}
  return {faces,profile,pipe};
 }
 function bakeBathMesh(key,make,yaw=0){const factor=window.TTRCameraLab?.factor||Math.sin(70*Math.PI/180),up=Math.sqrt(1-factor*factor),cacheKey=key+'@'+factor;if(bathMeshCache.has(cacheKey))return bathMeshCache.get(cacheKey);
  const m=meshBuilder();make(m);const co=Math.cos(yaw),si=Math.sin(yaw),cam=[si*up,co*up,factor],light=unit3([-.62,-.38,.82]),half=unit3(light.map((v,i)=>v+cam[i]));
  const project=([x,y,z])=>{const q=si*x+co*y;return [co*x-si*y,factor*q-up*z,up*q+factor*z];};
  const color=(hex,k,glint)=>'#'+hex.slice(1).match(/../g).map(v=>Math.round(Math.min(255,Math.max(0,parseInt(v,16)*k+glint))).toString(16).padStart(2,'0')).join('');
  const faces=[];for(const f of m.faces){const n=unit3(cross3(sub3(f.v[1],f.v[0]),sub3(f.v[2],f.v[0])));if(dot3(n,cam)<=.0001)continue;const p=f.v.map(project),d=p.reduce((s,v)=>s+v[2],0)/p.length;const lit=Math.max(0,dot3(n,light)),spec=Math.max(0,dot3(n,half));faces.push({p,d,fill:color(f.color,f.metal?.55+lit*.54:.73+lit*.31,f.metal?100*spec**14:19*spec**9)});}
  faces.sort((a,b)=>a.d-b.d);const all=faces.flatMap(f=>f.p),lo=[0,1].map(i=>Math.floor(Math.min(...all.map(v=>v[i]))-4)),hi=[0,1].map(i=>Math.ceil(Math.max(...all.map(v=>v[i]))+4));const cv=document.createElement('canvas'),scale=2;cv.width=(hi[0]-lo[0])*scale;cv.height=(hi[1]-lo[1])*scale;const g=cv.getContext('2d');g.scale(scale,scale);g.translate(-lo[0],-lo[1]);g.lineJoin='round';g.lineCap='round';
  function polygon(f){g.beginPath();f.p.forEach((v,i)=>i?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();}for(const f of faces){polygon(f);g.fillStyle='#344952';g.strokeStyle='#344952';g.lineWidth=3;g.fill();g.stroke();}for(const f of faces){polygon(f);g.fillStyle=f.fill;g.strokeStyle=f.fill;g.lineWidth=.65;g.fill();g.stroke();}
  const asset={cv,x:lo[0],y:lo[1]/factor,w:hi[0]-lo[0],h:(hi[1]-lo[1])/factor};bathMeshCache.set(cacheKey,asset);return asset;
 }
 function paintMesh(c,s,x,y){c.drawImage(s.cv,x+s.x,y+s.y,s.w,s.h);}
 function faucet(c){const x=1840,y=625;ell(c,x+11,y+20,108,76,'#344e5940');const s=bakeBathMesh('faucet',({profile,pipe})=>{const steel='#b3c4ce',dark='#425966';profile([[0,104,65],[6,105,66],[14,102,64],[21,92,57]],steel,1,0,0,true);profile([[21,66,57],[28,69,59],[42,65,56],[126,60,51],[150,57,49],[169,49,42],[178,38,33]],steel,1,0,-7,true);profile([[163,51,44],[172,50,43],[182,43,37],[186,36,32]],'#c6d7dc',1,0,-7,true);
  // Rounded spout: base to curved neck to the exact original water-source anchor.
  pipe([[0,8,139],[0,36,153],[0,70,158],[0,112,159],[0,151,155],[0,178,146],[0,196,135],[0,208,120],[0,214,110],[0,214,103]],[41,39,36,34,32,30,29,28,28,28],steel,true);
  profile([[100,26,26],[104,30,30],[111,30,30]],dark,1,0,214,true);profile([[99,19,19],[101,23,23]],'#394e57',1,0,214,true);
  pipe([[24,-7,176],[48,-7,189],[88,-7,196],[126,-7,196],[145,-7,192]],[17,16,15,12,10],'#d0dee3',true);
 },0);paintMesh(c,s,x,y);}
 function bottle(c,o){const {x,y,r,h,variant}=o;const factor=window.TTRCameraLab?.factor||1;ell(c,x+6,y+9,r*1.03,r*.79,'#35464b36');const s=bakeBathMesh(variant+':'+r+':'+h,({profile,pipe})=>{
  if(variant==='shampoo'){
   const peach='#ee947e';profile([[0,r*.64,r*.50],[8,r*.85,r*.61],[h*.20,r*.94,r*.66],[h*.62,r*.90,r*.64],[h*.72,r*.84,r*.60],[h*.80,r*.70,r*.50],[h*.86,r*.49,r*.37],[h*.88,r*.42,r*.34]],peach,.76);
   profile([[h*.28,r*.95,r*.67],[h*.58,r*.91,r*.64]],'#f9e4c8',.76);profile([[h*.88,r*.41,r*.34],[h*.98,r*.43,r*.34],[h,r*.36,r*.29]],'#465e75',.72);profile([[h*.975,r*.44,r*.35],[h*.99,r*.40,r*.32]],'#a9bcc5',.72);
  }else if(variant==='pump'){
   const violet='#a985cf';profile([[0,r*.82,r*.75],[8,r*.94,r*.86],[h*.60,r*.94,r*.86],[h*.67,r*.92,r*.84],[h*.72,r*.84,r*.77],[h*.76,r*.62,r*.57],[h*.77,r*.51,r*.47]],violet,1);profile([[h*.23,r*.95,r*.87],[h*.52,r*.95,r*.87]],'#e7dcf4',1);profile([[h*.77,r*.35,r*.35],[h*.85,r*.35,r*.35]],'#4c536d');profile([[h*.85,r*.15,r*.15],[h*.98,r*.15,r*.15]],'#dce7e8');pipe([[0,0,h*.98],[r*.24,0,h*.98],[r*.65,0,h*.98],[r*.94,0,h*.94]],[r*.19,r*.19,r*.15,r*.12],'#f2eef7');
  }else{
   // Squeeze tube stands on its wide flip-cap; flattened heat-sealed top.
   profile([[0,r*.60,r*.43],[h*.15,r*.62,r*.44],[h*.18,r*.56,r*.40]],'#427e79',.65);profile([[h*.18,r*.53,r*.36],[h*.30,r*.68,r*.42],[h*.63,r*.91,r*.40],[h*.80,r*.95,r*.31],[h*.94,r*.96,r*.19],[h,r*.96,r*.12]],'#83c5aa',.58);profile([[h*.35,r*.75,r*.43],[h*.56,r*.88,r*.42]],'#d9f1d5',.58);profile([[h*.94,r*.98,r*.20],[h,r*.98,r*.13]],'#d5eadd',.32);
  }
 },variant==='pump'?.24:variant==='tube'?-.22:.14);paintMesh(c,s,x,y);}
 function bubble(c,x,y,r){ell(c,x+2,y+3,r,r*.91,'#557d8430');ell(c,x,y,r,r*.94,rad(c,x,y,r,[[0,'#ffffffb8'],[.55,'#daeeefb0'],[.8,'#8ac2c9c0'],[1,'#eaffffdf']]),'#e7faf5',1.5);ell(c,x-r*.27,y-r*.34,r*.30,r*.17,'#ffffffd0');}
 function waterMotion(c,time){const {x,y,rx,ry}=T.pool;c.save();c.beginPath();c.ellipse(x,y,rx-6,ry-6,0,0,tau);c.clip();for(let i=0;i<12;i++){const t=time*.65+i*1.17,xx=x+Math.sin(i*2.42)*rx*.81,yy=y+Math.cos(i*2.07)*ry*.83;if(Math.hypot(xx-x,yy-y)<100)continue;const r=22+((t%2+2)%2)*19;c.beginPath();c.ellipse(xx,yy,r,r*.19,0,0,tau);c.strokeStyle=`rgba(235,255,255,${.10+.12*(1+Math.sin(t*3))/2})`;c.lineWidth=2.8;c.stroke();c.beginPath();c.ellipse(xx,yy+3,r,r*.19,0,0,tau);c.strokeStyle='rgba(25,99,129,.13)';c.lineWidth=2;c.stroke();}c.restore();}
 function road(c){const pts=T.points,br=T.brush;
  // Draw only the supported ceramic lanes. The toothbrush replaces, rather than covers, the missing road.
  const n=pts.length,i0=Math.ceil(br.start*n),i1=Math.floor(br.end*n),base=pts.slice(i1).concat(pts.slice(0,i0+1));
  line(c,base,2*T.laneHalf+18,'#4a6c7040');line(c,base,2*T.laneHalf+7,'#6b8185');line(c,base,2*T.laneHalf-3,'#f9f9f1');line(c,base,2*T.laneHalf-22,'#d5d4c7');line(c,base,2*T.laneHalf-36,'#e7e2d5');c.setLineDash([20,30]);line(c,base,3,'#fffaf1ac');c.setLineDash([]);
  // The descent and ascent are integrated ceramic ramps, shaded with the same width as the road.
  for(const [p0,p1,reverse] of [[T.entry-.028,T.entry+.012,false],[T.towel.p-T.towel.rx/T.length,T.towel.p+T.towel.rx/T.length,true]]){const a=T.point(p0),b=T.point(p1),seg=Array.from({length:36},(_,i)=>T.point(p0+(p1-p0)*i/35));const g=grad(c,a.x,a.y,b.x,b.y,reverse?[[0,'#aabbbf'],[1,'#eee8dc']]:[[0,'#eee8dc'],[1,'#aabbbf']]);line(c,seg,2*T.laneHalf-38,g);for(let i=5;i<34;i+=6){const p=p0+(p1-p0)*i/35,q=T.point(p),a=T.tangent(p);at(c,{...q,a},()=>{rr(c,-3,-T.laneHalf+24,6,2*T.laneHalf-48,3,'#617f8730');});}}
  // Foam covers the existing dry ceramic, not an artificial second road.
  const bank=(t,side,inset=0)=>{const q=T.shortcutPoint(t),a=T.shortcutTangent(t),h=T.shortcutHalfAt(t)-inset;return {x:q.x-Math.sin(a)*side*h,y:q.y+Math.cos(a)*side*h};};
  // Clip the foam DECAL at the actual ceramic curb, not at the branch centreline.
  // The invisible continuation within the already legal main road keeps entry/exit rules intact.
  const ribbon=Array.from({length:129},(_,i)=>bank(i/128,1)).concat(Array.from({length:129},(_,i)=>bank(1-i/128,-1)));
  const minX=Math.floor(Math.min(...ribbon.map(q=>q.x))-5),minY=Math.floor(Math.min(...ribbon.map(q=>q.y))-5),maxX=Math.ceil(Math.max(...ribbon.map(q=>q.x))+5),maxY=Math.ceil(Math.max(...ribbon.map(q=>q.y))+5);
  const foam=document.createElement('canvas');foam.width=maxX-minX;foam.height=maxY-minY;const f=foam.getContext('2d');f.translate(-minX,-minY);
  path(f,ribbon,true);f.fillStyle='#d9e5df';f.fill();f.lineWidth=3;f.strokeStyle='#a4bfc0';f.stroke();
  f.save();path(f,ribbon,true);f.clip();line(f,T.shortcutSamples,2*T.bridgeHalf-8,'#d9ebe5a0');seed=182;
  for(let i=0;i<=64;i++){const t=i/64,q=T.shortcutPoint(t),a=T.shortcutTangent(t);for(let k=0;k<5;k++){const r=8+rnd()*8,y=(k-2)*(T.shortcutHalfAt(t)-19)/2+(rnd()-.5)*5,x=(rnd()-.5)*12;at(f,{...q,a},()=>bubble(f,x,y,r));}}f.restore();
  // Road curb inner edge = laneHalf-18. Extend the decal 16 units past it (6 more than R15M4).
  f.globalCompositeOperation='destination-out';line(f,base,2*(T.laneHalf-34),'#000');f.globalCompositeOperation='source-over';c.drawImage(foam,minX,minY);
  // Small groups of bubbles define the edge without making a solid wall.
  const edges=[];for(let i=0,n=Math.round(T.length/62);i<n;i++){const p=i/n;if(T.onBrushPhase(p)||Math.abs(p-T.towel.p)<.028)continue;const q=T.point(p),a=T.tangent(p);for(const side of [-1,1]){const o={x:q.x-Math.sin(a)*side*(T.laneHalf-5),y:q.y+Math.cos(a)*side*(T.laneHalf-5),a};const cut=T.shortcutNearest(o);if(cut.distance<T.shortcutHalfAt(cut.t)+25||edges.some(e=>Math.hypot(e.x-o.x,e.y-o.y)<40))continue;edges.push(o);at(c,o,()=>{bubble(c,-11,0,13);bubble(c,8,3,10);bubble(c,21,-3,6);});}}
  at(c,{...T.point(0),a:T.tangent(0)},()=>{for(let i=0;i<12;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#20313c':'#fff';c.fillRect(-20+j*20,-120+i*20,20,20);}});
 }
 function puddle(c,z){at(c,z,()=>{const shape=()=>{c.beginPath();for(let i=0;i<=64;i++){const a=i/64*tau,k=1+.09*Math.sin(a*3+.7)+.055*Math.cos(a*5);const x=Math.cos(a)*z.rx*k,y=Math.sin(a)*z.ry*k;i?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();};c.save();c.translate(2,5);shape();c.fillStyle='#24687a55';c.fill();c.restore();shape();c.fillStyle=grad(c,0,-z.ry,0,z.ry,[[0,'#bdf2efb8'],[.16,'#75d2dfcc'],[.55,'#3188adb8'],[.86,'#72c9dadc'],[1,'#b1e4e5c9']]);c.fill();c.strokeStyle='#d5f7ffb0';c.lineWidth=3;c.stroke();c.save();shape();c.clip();ell(c,-z.rx*.25,-z.ry*.38,z.rx*.45,z.ry*.16,'#ffffffa0');ell(c,z.rx*.35,z.ry*.35,z.rx*.2,z.ry*.09,'#d8f6fa80');c.restore();});}
 function soap(c,o){if(window.TTRPropArt?.draw(c,'soap',o.x,o.y,o.r*2,o.r*1.48,0,true))return;ell(c,o.x+6,o.y+9,o.r,o.r*.75,'#78605660');rr(c,o.x-o.r,o.y-o.r*.63,o.r*2,o.r*1.48,18,'#c07d8b','#9b6675');rr(c,o.x-o.r,o.y-o.r*.85,o.r*2,o.r*1.45,19,grad(c,o.x,o.y-o.r,o.x,o.y+o.r,[[0,'#ffe1e3'],[1,'#dc8eaa']]),'#fbe2de',3);ell(c,o.x,o.y-7,20,9,null,'#ae7585',2);}
 function sponge(c,o){if(window.TTRPropArt?.draw(c,'sponge',o.x,o.y,o.rx*2,o.ry*2,o.a,true))return;at(c,o,()=>{ell(c,7,16,o.rx,o.ry,'#61533350');rr(c,-o.rx,-o.ry+16,o.rx*2,o.ry*2,31,'#b98d2e','#9f7625',4);rr(c,-o.rx,-o.ry,o.rx*2,o.ry*2,31,grad(c,0,-o.ry,0,o.ry,[[0,'#fff0a0'],[.56,'#efcb57'],[1,'#d4a63a']]),'#f3d77a',4);c.save();c.beginPath();c.roundRect(-o.rx+5,-o.ry+5,o.rx*2-10,o.ry*2-10,27);c.clip();seed=765;for(let i=0;i<480;i++){const x=(rnd()-.5)*o.rx*2,y=(rnd()-.5)*o.ry*2,r=2+rnd()*6;ell(c,x,y,r,r*.62,i%4?'#9b742e62':'#fff6b6aa');ell(c,x-1,y-1,r*.65,r*.35,'#6f54252a');}c.restore();});}
 function towel(c,o){if(window.TTRCircuitVisuals?.drawSceneModel?.(c,'bath-towel',o.x,o.y))return;at(c,o,()=>{const X=o.rx,Y=o.ry;rr(c,-X+6,-Y+15,2*X,2*Y,24,'#334a6450');rr(c,-X,-Y+9,2*X,2*Y,20,'#285781');rr(c,-X,-Y,2*X,2*Y,20,grad(c,-X,0,X,0,[[0,'#9cc5d9'],[.4,'#78aec7'],[.72,'#4c83aa'],[1,'#285a86']]),'#a6d2e0',3);
  // Folded fabric rises toward the same lip used by the jump trigger.
  for(let i=0;i<3;i++){let x=X*.28+i*X*.17;rr(c,x,-Y+6, X*.42-i*X*.07,2*Y-12,18,grad(c,x,0,x+X*.42,0,[[0,'#b3d9e4'],[.35,'#659fbd'],[1,'#386b96']]),'#86b3ca',2);}
  c.save();c.beginPath();c.roundRect(-X+4,-Y+4,2*X-8,2*Y-8,16);c.clip();seed=532;for(let i=0;i<850;i++){const x=(rnd()-.5)*2*X,y=(rnd()-.5)*2*Y;ell(c,x,y,2.3,1.5,i%2?'#d1ecf470':'#315e8a55');}c.restore();
  for(const y of [-Y+11,Y-11]){c.setLineDash([4,6]);line(c,[{x:-X+17,y},{x:X-16,y}],2,'#c5dce9');c.setLineDash([]);}for(let y=-Y+12;y<Y-8;y+=9)line(c,[{x:-X+2,y},{x:-X-8,y:y+2}],3,'#7faac7');});}
 function cotton(c,o){at(c,o,()=>{ell(c,5,12,o.rx,o.ry,'#6c70735c');seed=724;for(let i=0;i<30;i++){let a=rnd()*tau,r=Math.sqrt(rnd()),x=Math.cos(a)*r*(o.rx-13),y=Math.sin(a)*r*(o.ry-13),v=12+rnd()*14;ell(c,x,y,v,v*.89,rad(c,x,y,v,[[0,'#fffef8'],[.68,'#f6f2e8'],[1,'#c8ccca']]));}});}
 function bridge(c){const {P,Q,length:L}=T.brush,a=Math.atan2(Q.y-P.y,Q.x-P.x);
  at(c,{...P,a},()=>{
   // Two ceramic supports and a visible recessed gap, not a second road.
   rr(c,L*.12,-57,L*.76,114,15,grad(c,0,-94,0,94,[[0,'#677e84'],[.46,'#354c54'],[1,'#90a5a9']]),'#b0c0c1',3);
   for(const [x,w] of [[-35,L*.10+35],[L*.965,L*.035+35]])rr(c,x,-T.laneHalf,w,2*T.laneHalf,20,grad(c,0,-T.laneHalf,0,T.laneHalf,[[0,'#fffef5'],[.5,'#d8dcd4'],[1,'#9aadb2']]),'#bbc9c9',3);
  });
  // Real extruded geometry, baked once with the same world yaw and camera as the other props.
  const shape=bakeBathMesh('brush-fix63',({faces,profile})=>{
   const face=(v,color)=>faces.push({v,color,metal:false});
   // Separate ceramic ramp blocks. The toothbrush itself has a constant top and underside.
   for(const [from,to] of [[0,T.brushStart],[T.brushEnd,1]]){
    const ramp=Array.from({length:41},(_,i)=>{const u=from+(to-from)*i/40,x=u*L,w=T.brushRampHalf(u),z=T.brushHeight(u);return [[x,-w,-12],[x,w,-12],[x,w,z],[x,-w,z]];});
    for(let i=1;i<ramp.length;i++)for(let k=0;k<4;k++){const n=(k+1)%4;face([ramp[i-1][k],ramp[i-1][n],ramp[i][n],ramp[i][k]],k===2?'#e4dfd2':k===0?'#64777b':'#9baeb1');}
    face([...ramp[0]].reverse(),'#9baeb1');face(ramp.at(-1),'#9baeb1');
    // Subtle ceramic traction stripes, visually independent of the rubber grip.
    for(let i=1;i<6;i++){const u=from+(to-from)*i/6,v=u+.0025,w=Math.min(T.brushRampHalf(u),T.brushRampHalf(v))*.86;face([[u*L,w,T.brushHeight(u)+.35],[u*L,-w,T.brushHeight(u)+.35],[v*L,-w,T.brushHeight(v)+.35],[v*L,w,T.brushHeight(v)+.35]],'#a9b9b7');}
   }
   // Flat ceramic landings under the rounded ends keep the transition visibly supported.
   for(const [u,v] of [[T.brushStart,T.brushStart+.022],[T.brushEnd-.022,T.brushEnd]]){const w=45,z=68.5,x=u*L,X=v*L;face([[x,w,z],[x,-w,z],[X,-w,z],[X,w,z]],'#deded2');face([[x,w,0],[x,w,z],[X,w,z],[X,w,0]],'#9aaeb1');face([[X,-w,0],[X,-w,z],[x,-w,z],[x,-w,0]],'#9aaeb1');}
   const sections=Array.from({length:193},(_,i)=>{const u=T.brushStart+(T.brushEnd-T.brushStart)*i/192;const t=i/192;const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};const cap=Math.min(.055,43/(L*(T.brushEnd-T.brushStart)));const rounded=t<cap?Math.sqrt(Math.max(.0001,1-((cap-t)/cap)**2)):t>1-cap?Math.sqrt(Math.max(.0001,1-((t-1+cap)/cap)**2)):1;const width=t<.27?48+4*smooth(t/.27):t<.49?52:t<.76?52-7*smooth((t-.49)/.27):45+5*smooth((t-.76)/.11);return {u,t,x:u*L,w:Math.max(.3,width*rounded),z:72};});
   const ring=q=>{const w=q.w,z=q.z,b=42;return [[q.x,-w*.78,b],[q.x,w*.78,b],[q.x,w*.96,b+4],[q.x,w,z-7],[q.x,w*.91,z-2],[q.x,w*.75,z],[q.x,-w*.75,z],[q.x,-w*.91,z-2],[q.x,-w,z-7],[q.x,-w*.96,b+4]];};
   const rings=sections.map(ring);for(let i=1;i<rings.length;i++){const p=rings[i-1],q=rings[i],u=sections[i].t;for(let k=0;k<10;k++){const n=(k+1)%10,head=u>.79,neck=u>.59&&u<=.79;const color=k===5?(head?'#f0fcf6':neck?'#c6e8e5':'#48b9c8'):k===0?'#16445a':(k===2||k===7||k===8)?(head?'#5e9fa8':'#11677e'):(head?'#c5e7e5':neck?'#9bd4d4':'#218ea5');face([p[k],p[n],q[n],q[k]],color);}}
   face([...rings[0]].reverse(),'#1b7890');face(rings.at(-1),'#d8f2ed');
   // Inlaid rubber thumb grip, long rounded ellipse, raised transverse ribs.
   for(let i=1;i<sections.length;i++){const p=sections[i-1],q=sections[i];if(p.u<.18||q.u>.59)continue;const w=v=>28*Math.sqrt(Math.max(0,1-((v.u-.385)/.205)**8));face([[p.x,w(p),p.z+.5],[p.x,-w(p),p.z+.5],[q.x,-w(q),q.z+.5],[q.x,w(q),q.z+.5]],'#285e70');}
   for(const [i,u] of T.brushRibs.entries()){const x=L*u,z=T.brushHeight(u);profile([[z,7,26],[z+2,7,27],[z+5,5.2,24]],i%2?'#65d4d8':'#92e4df',.52,x,0);}
   // Oval head with differentiated tuft layout and individual rounded bundles.
   for(let i=1;i<sections.length;i++){const p=sections[i-1],q=sections[i];if(p.t<.79||q.t>.972)continue;const w=v=>Math.min(v.w*.77,37*Math.sqrt(Math.max(0,1-((v.t-.881)/.092)**2)));face([[p.x,w(p),p.z+1],[p.x,-w(p),p.z+1],[q.x,-w(q),q.z+1],[q.x,w(q),q.z+1]],'#b7dbdb');}
   for(let col=0;col<9;col++){const t=.808+col*.0185,u=T.brushStart+(T.brushEnd-T.brushStart)*t;const x=L*u;const edge=Math.sqrt(Math.max(0,1-((t-.882)/.088)**2));for(let row=-2;row<=2;row++){const y=row*13;if(Math.abs(y)>edge*34)continue;const z=T.brushHeight(u)+3,h=13+(Math.abs(row)===2?3:0);const color=col===0||col===8||Math.abs(row)===2?'#28a4ba':row===0?'#fafff1':'#b5e2d9';profile([[z,4.7,5.6],[z+3,5.1,6],[z+h,4.3,5],[z+h+2,3.8,4.3]],color,1,x,y);}}
  },a);paintMesh(c,shape,P.x,P.y);

 }
 function render(c,b){const {w,h}=T.world;c.clearRect(0,0,w,h);b.clearRect(0,0,w,h);counter(c);basin(c);road(c);faucet(c);T.puddles.forEach(o=>puddle(c,o));T.soaps.forEach(o=>soap(c,o));if(!window.TTRCameraLab?.tilted)T.bottles.forEach(o=>bottle(c,o));T.cotton.forEach(o=>cotton(c,o));sponge(c,T.sponge);towel(c,T.towel);bridge(c);}
 window.TTRBathVisuals=Object.freeze({render,waterMotion,drawBottle:bottle,drawTowel:towel,get ready(){return window.TTRCircuitVisuals?.prepareSceneModels?.('bath')?.then(()=>true)??Promise.resolve(true);}});
})();
