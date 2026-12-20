/* Tiny Track Rivals · Colazione Turbo / C3. Canvas 2D at world scale.
   Static surfaces draw once into the existing track / bridge buffers.
   The original state, event zones and contact geometry are read-only. */
(() => {
'use strict';
const core=window.TTRCore, circuit=window.TTRCircuitVisuals, env=window.TTREnvironmentEvents;
if(!core || !circuit || !env || window.TTRColazioneC3)return;
const pi=Math.PI,tau=2*pi,{sin,cos}=Math;
const random=seed=>()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const ink='#362333', crust='#673122', navy='#15304c', cream='#fff8dc';
function style(c){c.lineCap='round';c.lineJoin='round'}
function grad(c,x,y,u,v,...colors){
 const g=c.createLinearGradient(x,y,u,v);
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g;
}
function radial(c,x,y,r,...colors){
 const g=c.createRadialGradient(x,y,0,x,y,r);
 colors.forEach((s,i)=>g.addColorStop(i/(colors.length-1),s));return g;
}
function fill(c,f,s,w=1){
 if(f){c.fillStyle=f;c.fill()}
 if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}
}
function path(c,d,f,s,w=1){
 const p=new Path2D(d);
 if(f){c.fillStyle=f;c.fill(p)}
 if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(p)}
 return p;
}
function disk(c,x,y,r,h,f,s,w=1,a=0){
 c.beginPath();c.ellipse(x,y,r,h,a,0,tau);fill(c,f,s,w);
}
function arc(c,x,y,r,h,a,b,s,w){
 c.beginPath();c.ellipse(x,y,r,h,0,a,b);fill(c,null,s,w);
}
function box(c,x,y,w,h,r,f,s,t){
 c.beginPath();c.roundRect(x,y,w,h,r);fill(c,f,s,t);
}
function poly(c,p,f,s,w){
 c.beginPath();for(const [x,y] of p)c.lineTo(x,y);c.closePath();fill(c,f,s,w)
}
function at(c,x,y,a,fn,sx=1,sy=sx){
 c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(sx,sy);fn();c.restore();
}
function shade(c,x,y,w,h){
 at(c,x,y,0,()=>disk(c,0,0,1,1,radial(c,0,0,1,'#37162798','#43172e68','#41182f37','#561e2900')),w,h)
}
function shine(c,x,y,r){
 disk(c,x,y,r,r*.44,'#ffffffcd',null,0,-.55);
 disk(c,x+r*1.35,y-r*.63,r*.29,r*.27,'#ffffffbd')
}
function linen(c,l,t,r,b){
 const tile=document.createElement('canvas');tile.width=tile.height=148;
 const q=tile.getContext('2d'),rng=random(565);
 q.fillStyle='#ffefd5';q.fillRect(0,0,148,148);
 for(let i=0;i<2;i++){
  q.fillStyle='#dc514135';q.fillRect(0,0,74,148);
  for(let x of [3,7,67,71]){q.fillStyle='#fff0d974';q.fillRect(x,0,1,148)}
  for(let x=0;x<148;x+=2){
   q.fillStyle=x%4?'#fffef71a':'#84322a0b';q.fillRect(x,0,1,148)
  }
  q.translate(148,0);q.rotate(pi/2);
 }
 q.setTransform(1,0,0,1,0,0);
 for(let i=0;i<900;i++){
  q.fillStyle=i%2?'#fdf7df29':'#7724280e';q.fillRect(rng()*148,rng()*148,1+rng()*3,.85)
 }
 c.save();c.translate(70,65);c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(l-70,t-65,r-l,b-t);c.restore();
}
function table(c,W,H){
 const rng=random(195);c.save();style(c);
 for(let y=0;y<H;y+=114){
  c.fillStyle=grad(c,0,y,0,y+114,'#9b492d','#cf7940','#b95d30','#964024');
  c.fillRect(0,y,W,115);
  for(let j=0;j<52;j++){
   let x=rng()*W,t=y+rng()*114;
   disk(c,x,t,32+rng()*230,.3+rng()*1.7,j%3?'#5c25192e':'#ffce7e47')
  }
  c.fillStyle='#693326';c.fillRect(0,y,W,3);c.fillStyle='#ffcc8299';c.fillRect(0,y+3,W,2)
 }
 for(let x of [285,1170,1985])for(let y of [26,H-23]){
  for(let i=0;i<5;i++)disk(c,x,y,7+14*i,2+i*3,null,'#67251951',1.8);
 }
 c.save();c.shadowColor='#36101bcc';c.shadowBlur=22;c.shadowOffsetY=13;
 box(c,70,65,W-140,H-120,14,'#984138','#743131',3);c.restore();
 c.save();box(c,70,65,W-140,H-120,14);c.clip();linen(c,70,65,W-70,H-55);
 c.fillStyle=grad(c,0,0,W,H,'#fff5b92b','#ffdac000','#9b39451a');c.fillRect(0,0,W,H);
 c.restore();
 for(const [d,color,w] of [[5,'#983c39',10],[5,'#df5745',6],[12,'#fffae2',3],[16,'#c44941',1.5],[21,'#bb5246',1.7]]){
  if(d===21)c.setLineDash([6,5]);
  box(c,70+d,65+d,W-140-d*2,H-120-d*2,Math.max(3,14-d),null,color,w)
 }
 c.restore()
}
// Crust faces are shared by all markers of a given colour and size.
const crumbs=new Map();
function crumb(c,{x,y,r,seed}){
 const key=Math.abs(seed)%5;
 if(!crumbs.has(key)){
  const cv=document.createElement('canvas');cv.width=cv.height=64;
  let q=cv.getContext('2d');q.translate(32,32);q.scale(20,20);style(q);
  const pts=Array.from({length:7},(_,i)=>[cos(i*tau/7)*(.86+.14*sin(i+key)),sin(i*tau/7)*(.7+.15*cos(i*4+key))]);
  const top=['#ffc767','#ed9141','#ffdc90','#d77731','#f3ac4e'][key];
  poly(q,pts.map(([a,b])=>[a+.04,b+.21]),'#8f411f','#502326',.22);
  poly(q,pts,top,'#6f321d',.13);
  poly(q,[pts[4],pts[5],pts[6],[.26,-.21],[-.3,-.05]],'#fff0acbb');
  disk(q,.32,.12,.17,.13,'#8a401c92');disk(q,-.26,.32,.12,.1,'#ae452081');
  crumbs.set(key,cv)
 }
 c.save();c.translate(x,y);disk(c,1,r*.48,r*1.08,r*.78,'#51192a57');
 c.rotate(seed*1.731%pi);c.drawImage(crumbs.get(key),-1.6*r,-1.6*r,r*3.2,r*3.2);c.restore()
}
function world({trackCtx:c,WORLD_W:W,WORLD_H:H,K,points,jamPatch:j,jamSpillPath,trackPoint,tangent}){
 c.save();style(c);table(c,W,H);
 const markers=K.crumbMarkers(points,8);
 for(const m of markers)crumb(c,m);
 at(c,j.x,j.y,j.angle,()=>{
  c.translate(-3,4);jamSpillPath(c);fill(c,'#59142d60','#78223666',5);c.translate(3,-4);
  jamSpillPath(c);fill(c,grad(c,-60,-30,65,58,'#700e38','#bd1244','#ed304c','#a1103e'),'#651333',3.3);
  c.save();c.clip();jamSpillPath(c);fill(c,null,'#ff857583',9);
  const rng=random(93);
  for(let i=0;i<114;i++){
   let x=rng()*122-61,y=rng()*257-95,r=1.5+rng()*6;
   disk(c,x,y,r,r*.72,i%3?'#ff536052':'#5e04265e',null,1,rng()*pi);
   if(i%3===0)disk(c,x+1,y-1,1,2,'#ffb85bce',null,1,x)
  }
  path(c,'M44 -56 Q28 -95 -10 -91 M56 -11 Q58 -26 53 -39 M36 110 Q40 64 51 39',null,'#ffbdafbc',3.5);
  c.restore()
 });
 const f=trackPoint(0);at(c,f.x,f.y,tangent(0),()=>{
  box(c,-18,-120,36,240,2,'#54223860');
  for(let i=-1;i<=1;i++)for(let j=-12;j<12;j++){
   c.fillStyle=(i+j)%2?'#191b32':'#fffdf4';c.fillRect(i*10-5,j*10,10.1,10.1);
  }
  for(const x of [-18,16]){c.fillStyle='#fcf1d6';c.fillRect(x,-120,2,240)}
 });
 c.restore();
}
// The full slice and the ramp use the same split crust, pores and browning.
function toast(c,ramp=false){
 const outline=ramp?'M-57 -26 Q-57 -34 -49 -34 L49 -36 Q58 -36 58 -28 L58 28 Q58 36 49 36 L-49 34 Q-57 34 -57 26 Z':
 'M-42 -23 C-57 -49 -20 -53 0 -45 C21 -53 57 -49 42 -23 L41 34 Q41 42 32 42 L-32 42 Q-41 42 -41 34 Z';
 const rng=random(36);
 c.save();c.translate(0,5);path(c,outline,'#923c20','#4a2421',3);c.restore();
 const p=path(c,outline,grad(c,-20,-40,20,45,'#ffd072','#d97526','#8a371d'),crust,2);
 c.save();c.scale(.885,.84);
 path(c,outline,radial(c,-8,-8,64,'#ffd17f','#ffdd93','#ed9b43','#b85622'),'#ffc45c',2);c.clip(p);
 for(let i=0;i<240;i++){
  const x=rng()*115-57,y=rng()*96-48,r=.4+rng()*1.8;
  disk(c,x,y+1,r,r*.72,'#fff3b486');disk(c,x,y,r,r*.68,i%4?'#d5682052':'#9b421e6b')
 }
 c.restore();
}
// The same fruit geometry is used on the cloth and in the carton artwork.
function pulp(c,start,end,R,n,seed,mini=false){
 const rng=random(seed),angles=[start];
 for(let k=1;k<n;k++)angles.push(start+(end-start)*(k+(rng()-.5)*.24)/n);
 angles.push(end);
 for(let i=0;i<n;i++){
  const a=angles[i]+.019,b=angles[i+1]-.019,s=.5*(b-a),m=(a+b)*.5;
  at(c,0,0,m,()=>{
   const r=R*(.971+.027*rng()),rim=r*cos(s),w=r*sin(s),hi=R*.14;
   const cell=grad(c,hi,-w,r,w,...(i%2?['#ffb632','#ff7910','#fe5910','#ff9618']:['#ffc43c','#ff9217','#ff7312','#ffa51b']));
   c.beginPath();c.moveTo(hi,-hi*s*.62);
   c.quadraticCurveTo(rim*.52,-w*.49,rim-3,-w+.9);
   c.quadraticCurveTo(rim,-w-.32,rim+1.25,-w+2.6);
   c.quadraticCurveTo(r+1.2,0,rim+1.35,w-2.6);
   c.quadraticCurveTo(rim+.65,w+.4,rim-2,w-.3);
   c.lineTo(hi,hi*s*.8);c.quadraticCurveTo(hi*.45,0,hi,-hi*s*.62);c.closePath();
   fill(c,cell,'#ffb036',R*.015);
   c.save();c.clip();
   for(let j=0;j<(mini?8:20);j++){
    const u=(rng()-.5)*1.78*s,d=(.25+.72*rng())*r;
    const rx=(.043+rng()*.078)*R,ry=R*(.014+rng()*.017);
    disk(c,cos(u)*d,sin(u)*d,rx,ry,['#ffe260b8','#ffed8aab','#e74c156d','#ffae17e0'][j%4],null,0,u);
   }
   path(c,'M '+(hi+1)+' -.7 Q '+r*.58+' '+(-w*.54)+' '+(rim-3)+' '+(-w+2.6),null,'#fff7b2c7',R*.039);
   arc(c,0,0,r-2,r-2,-s*.55,s*.62,'#fff8ada0',R*.033);
   if(!mini&&i%2===0)shine(c,r*.66,-w*.17,1.95);
   c.restore();
  })
 }
}
function halfFruit(c,r){
 at(c,0,0,-.17,()=>{
  disk(c,2,2,50,50,'#ce430f','#fffde3',4.4);
  disk(c,0,0,50,50,grad(c,-34,-44,27,51,'#ffe04c','#ff9b0a','#e95f08'),'#b84911',1.8);
  disk(c,0,0,45,45,'#fff7c0');
  pulp(c,0,tau,42,10,441,true);
  disk(c,0,0,5.1,5.1,cream);arc(c,0,0,48,48,-2.98,-1.7,'#fff597',2.2);
 },r/50)
}
function fullFruit(c,r){
 at(c,0,0,0,()=>{
  disk(c,0,0,46,46,radial(c,-16,-23,76,'#ffdf40','#ffa510','#ff7310','#cb360b'),'#fffde1',4.7);
  const rng=random(287);
  for(let i=0;i<80;i++){
   const a=tau*rng(),rr=42*Math.sqrt(rng());
   disk(c,cos(a)*rr,sin(a)*rr,.45+1.05*rng(),.86,i%3?'#ce4c1266':'#fff79d9a')
  }
  arc(c,0,0,42,42,1.85,3.8,'#ffba22',1.7);
  path(c,'M-33 -14 Q-29 -31 -7 -36 Q-16 -23 -33 -14Z','#fff2a1');
  shine(c,-34,-6,3.6);
 },r/46)
}

function leaf(c,x,y,a,s){
 at(c,x,y,a,()=>{
  path(c,'M0 0 Q13 -20 36 -7 Q22 10 0 0','#09844c','#10513c',1.5);
  path(c,'M0 0 Q13 -20 36 -7 Q17 -8 0 0','#6cc43d');
  path(c,'M0 0 Q11 -6 24 -6',null,'#cde65d',1.4)
 },s)
}
function carton(c,L,h,depth){
 // Pictorial label. No font or language dependencies.

 const x=-L/2;
 // World vertical projected into the local print coordinates.
 const tilt=core.breakfastBridge.angle-pi;
 const sideShift=sin(tilt)*depth;
 depth*=cos(tilt);
 c.save();c.shadowColor='#44112581';c.shadowOffsetY=9;c.shadowOffsetX=5;c.shadowBlur=12;
 box(c,x+sideShift,depth-h,L,2*h,5,'#702714');c.restore();
 box(c,x+sideShift,-h+depth,L,2*h,4,grad(c,x,0,-x,0,'#a3441b','#d77b1a','#efab31','#ac4c17'),'#512127',3);
 box(c,x+8,h+1,L-16,Math.max(1,depth-3),1,grad(c,0,h,0,h+depth,'#147565','#074348'));
 box(c,x,-h,L,h*2,4,grad(c,x,0,-x,0,'#ffab18','#ffcd38','#ff8a0b','#ffb920'),'#793619',2.2);
 c.save();box(c,x+2,-h+2,L-4,h*2-4,2);c.clip();
 for(let i=0;i<28;i++)at(c,13,7,i*tau/28,()=>poly(c,[[0,0],[280,0],[280,28]],'#fffdc132'));
 // Swept curves on the printed panel carry the colour around both fruits.
 path(c,'M-212 -8 C-160 45 -122 -53 -26 -12 S115 29 214 -14 L215 70 L-212 70Z','#fffbd3');
 path(c,'M-212 5 C-154 54 -112 -43 -21 3 S95 38 214 0 L214 72 L-212 72Z','#009381');
 path(c,'M-212 14 C-144 68 -124 -24 -34 17 S112 47 211 11 L211 70 L-212 70Z','#006553');
 path(c,'M-204 31 Q-182 51 -131 28 T-36 33 Q-75 24 -120 39 T-204 55Z','#024b48');
 path(c,'M120 32 Q153 19 201 29',null,'#11aea1',2.4);
 // The printed juice splash, two curling leaves and a pair of oranges have no lettering.
 path(c,'M-48 18 Q-79 -6 -135 4 Q-110 -1 -118 -11 Q-126 -28 -103 -14 Q-76 -8 -83 -23 C-88 -41 -71 '+
  '-29 -69 -20 Q-62 -7 -36 -4 L14 23 Q57 0 94 -15 Q122 -30 114 -17 Q102 4 137 0 Q150 -4 152 '+
  '6 Q152 14 134 14 Q83 11 62 32Z','#fffcd8');
 path(c,'M49 10 Q81 -16 129 -14 Q99 -8 100 -1 Q89 2 80 10Z','#ffed92');
 for(const [a,b,r] of [[-132,-17,4.2],[-121,-23,2.4],[-101,-27,3],[142,-6,3.1],[157,10,3.6],[164,1,1.6],[121,-19,2.2],[-91,13,2.75],[-144,22,
  2.9]])disk(c,a,b,r,r,'#fffde1');
 at(c,-20,4,0,()=>fullFruit(c,35.9));
 leaf(c,-32,-26,-2.81,1.12);leaf(c,-31,-27,-.134,1.08);
 leaf(c,44,21,-.19,1.19);leaf(c,37,15,-.71,1.15);
 at(c,25,9,0,()=>halfFruit(c,30.9));
 path(c,'M-84 26 Q-72 15 -47 23 Q-67 38 -84 26Z','#7eca34','#075840',1.6);
 path(c,'M-78 27 L-54 24',null,'#eafa92',1.2);
 c.restore();

 for(const sign of [-1,1])at(c,sign*(-x-1),0,0,()=>{
  box(c,-17,-h+1,17,2*h-2,1,grad(c,-17,0,0,0,'#c4a26b','#fff5cf','#eac98a'),'#9f6434',1.4);
  poly(c,[[0,-h],[-16,0],[0,h]],'#e5b977','#a6763c',1);
  for(let i=-h+4;i<h;i+=4){c.fillStyle='#fff7d5';c.fillRect(-6,i,5,1)}
 },sign,1);
 disk(c,x+36,-h+16,9,9,'#774a30','#fffbd8',2);disk(c,x+36,-h+16,6.7,6.7,grad(c,0,-39,0,-24,'#7a7e89','#fff','#878595'));
 c.save();c.translate(0,h);c.scale(1,depth/21.7);c.translate(0,-h);
 box(c,-111,h+3,219,15.7,3,'#ecffff57','#e1ffed95',1);
 box(c,-102,h+7,200,7,3,'#fffae5','#945940',1);
 for(let i=-98;i<96;i+=11)poly(c,[[i,h+7],[i+5,h+7],[i+9,h+14],[i+4,h+14]],'#e74836');
 c.restore();path(c,'M-176 -43 L175 -43',null,'#fff6b8bf',2);
}
function bridge({bridgeCtx:c,WORLD_W,WORLD_H,shortcutSamples,detail=false}){
 const b=core.breakfastBridge,L=b.length,o=shortcutSamples[0];
 const v=window.TTRCameraLab?.tilted?(TTRCameraLab.heightFactor??.342)/TTRCameraLab.factor:.18;
 const ang=b.angle,dx=cos(ang),dy=sin(ang);
 if(!detail)c.clearRect(0,0,WORLD_W,WORLD_H);
 c.save();style(c);
 for(const [from,to] of [[0,b.lip],[b.deckEnd,1]]){
  const u=(from+to)/2,dep=b.height*v;
  const x=o.x+dx*u*L,y=o.y+dy*u*L,len=L*(to-from);
  at(c,x,y,ang,()=>{
   c.save();c.shadowColor='#35162c99';c.shadowBlur=10;c.shadowOffsetY=6;
   box(c,-len/2,-34,len,68,6,'#6a362d73');c.restore()
  });
  const a=from===0?to-.025:from+.025;
  at(c,o.x+dx*a*L,o.y+dy*a*L,ang,()=>{
   box(c,-12,-36,25,72,3,'#d7ad47','#935427',1.8);
   box(c,-12,-34,24,68,2,'#fff09a','#fff3c0',2)
  });
  const ax=dx*len,ay=dy*len+(from===0?-dep:dep);
  c.save();c.transform(-ax/116,-ay/116,dy,-dx,x,y-dep*.5);toast(c,true);c.restore()
 }
 const u=(b.deckStart+b.deckEnd)/2;
 at(c,o.x+dx*u*L,o.y+dy*u*L-b.height*v,ang-pi,()=>carton(c,(b.deckEnd-b.deckStart)*L,b.half,b.height*v));
 c.restore();
}
function mug(c){
 shade(c,10,9,75,60);
 for(const [dy,w,col] of [[4,22,navy],[3,18,'#095065'],[0,17,'#21979c'],[-2,11,'#70ddd3'],[-4,3,'#ecffff']]){
  at(c,0,dy,0,()=>path(c,'M43 -30 C94 -39 95 8 42 -2',null,col,w))
 }
 disk(c,0,0,51,50,'#086976',navy,3);
 box(c,-52,-18,104,38,12,'#117381');
 disk(c,0,-6,53,52,grad(c,-52,0,52,0,'#00616d','#58d8ca','#13a4a4','#005667'),navy,2);
 arc(c,0,-3,51,48,.43,2.7,'#faffd2',2);
 disk(c,0,-23,54,53,'#008790',navy,3);
 disk(c,0,-24,52,51,grad(c,10,-78,0,27,'#f7ffff','#b1e6e1','#e6fffa'));
 disk(c,0,-24,47,46,grad(c,0,-70,0,22,'#307680','#d1f6e8'));
 disk(c,0,-21,45,43,radial(c,-9,-31,53,'#572215','#79311b','#d07837','#f5b96b'),'#692a18',1.8);
 arc(c,0,-21,42,40,2.6,4.7,'#ffdea87d',2.4);
 const rng=random(90);
 for(let i=0;i<36;i++){let a=rng()*tau,r=35+rng()*6;disk(c,r*cos(a),-21+r*sin(a),rng()*1.7+.4,1.3,'#ffda919c')}
 at(c,0,-21,-.57,()=>{
  for(let i=0;i<5;i++)for(let d of [-1,1])at(c,0,-13+i*7,0,()=>{
   path(c,'M0 4 C-3 -8 -21 -16 -22 -12 Q-24 -2 0 4','#ffedc5')
  },d*(.66+.34*sin(i*.88)),.84);
  path(c,'M0 -12 C-25 -26 -4 -36 0 -29 C8 -38 21 -27 0 -12 M0 -22 Q-4 9 2 28 L5 30 Q1 0 0 -22','#fff2c8')
 });
 arc(c,0,-24,50,49,3.55,4.5,'white',2.5);
}
function cereal(c,x,y,r,i){
 const [a,b,d]=[['#84401b','#f4ac35','#ffeb81'],['#712334','#ee5c52','#ffb17a'],['#60321f','#954b28','#eda568'],['#814418','#ffba39','#fff38d']][i%4];
 at(c,x,y,i*2.41,()=>{
  disk(c,1,1.5,r+1,r+.7,'#6f3a2157');
  for(const [t,col,w] of [[.5,a,.83],[0,b,.62]]){
   c.beginPath();c.arc(0,t,r*.71,0,tau);fill(c,null,col,r*w)
  }
  arc(c,0,0,r*.72,r*.72,-i*2.41+3.1,-i*2.41+4.8,d,r*.28)
 },1,.88)
}
function bowl(c){
 shade(c,9,9,109,91);
 disk(c,0,-4,77,73,grad(c,-77,0,77,0,'#183c84','#387acc','#2685de','#152556'),navy,3);
 arc(c,0,-7,77,70,.35,2.8,'#ffdf67',3.3);
 disk(c,0,-21,83,81,grad(c,0,-95,0,61,'#64cafa','#003887','#326fcd'),navy,3);
 disk(c,0,-22,78,76,'#fffada','#faf8ed',2);
 disk(c,0,-22,74,72,grad(c,0,-93,0,54,'#5e83b1','#b2d8ea','#fffae9'),'#1a5db9',2);
 disk(c,0,-17,71,66,radial(c,-12,-29,81,'#fffff8','#fff5d8','#dfcfb4'));
 arc(c,0,-17,66,61,3.2,4.2,'#fff',3);
 const rng=random(148);let n=0;
 for(const [d,m] of [[0,1],[20,6],[39,12],[57,17]])for(let j=0;j<m;j++){
  const a=j*tau/m+d,x=d*cos(a)+rng()*4-2,y=-16+d*sin(a)*.95+rng()*4-2;
  cereal(c,x,y,6+rng()*2.9,n++);if(j%2===0)disk(c,x-7,y+6,1.8,1.3,'white','#dec9ac',.6)
 }
 arc(c,0,-22,80,78,3.32,4.27,'#d7f9ff',2.6);
}
function milkGlass(c){
 shade(c,7,9,70,55);
 const body='M-50 -40 L-44 2 C-41 56 41 56 44 2 L50 -40Z';
 path(c,body,grad(c,-48,0,48,0,'#509ab1','#d9ffff','#78aac2','#285475'),navy,2.7);
 disk(c,0,-2,44,43,'#c1e3e5',navy,2);
 path(c,'M-45 -39 L-40 1 C-35 50 35 50 40 1 L45 -39Z',grad(c,-43,0,44,0,'#9cc8d3','#fffae9','#fff0d4','#92b6bd'));
 disk(c,0,-39,50,48,grad(c,0,-86,0,9,'#65bace','#fff','#518fa8'),navy,2.5);
 disk(c,0,-38,46.6,45,'#78a9c1','#e2ffff',1.4);
 disk(c,0,-32,45,39,grad(c,0,-73,0,9,'#ffefcc','#fffef2'),'#c8dce2',1.5);
 for(let i=0;i<15;i++){let a=i*.26+2.86;disk(c,40*cos(a),-32+34*sin(a),1.2+i%3,1+i%3,'#fffffd','#d9ceae',.6)}
 arc(c,0,-38,48,46,3.35,4.68,'white',2.5);
 path(c,'M-41 -22 L-36 11 M-32 19 L-28 23 M36 9 L38 -3',null,'#ffffffc0',4)
}
function croissant(c){
 shade(c,5,8,90,81);
 disk(c,0,1,73,71,'#94aec0',navy,2.7);
 disk(c,0,-5,73,71,grad(c,0,-76,0,66,'#fffef4','#f2efdd','#afc6db'),'#21344e',2);
 disk(c,0,-6,68,66,'#fff9e6','#197fa4',3.2);
 disk(c,0,-6,62,60,null,'#11aaa1',1.5);
 disk(c,0,-6,52,50,grad(c,-30,-44,0,44,'#c3c4ba','#fff8db','#fffdf5'),'#e5d6b7',1.5);
 at(c,0,3,-.24,()=>{
  path(c,'M-40 20 C-64 -71 57 -81 45 11',null,'#652e194d',25);
  path(c,'M-39 19 C-60 -61 54 -80 43 14',null,'#8f381a',18);
  path(c,'M-39 19 C-60 -61 54 -80 43 14',null,'#df6e1d',14);
  for(let j=4;j>=0;j--)for(const side of j?[-1,1]:[1]){
   const a=[0,.55,1.04,1.45,1.79][j]*side;
   const x=42*sin(a),y=-41*cos(a);
   at(c,x,y,a,()=>{
    const d='M-18 -14 Q-21 -23 -6 -24 Q12 -27 20 -17 Q18 4 11 20 Q0 25 -11 19 Z';
    path(c,d,grad(c,-20,-7,18,10,'#883014','#ef7721','#ffbc47','#dc571b','#893015'),'#70291a',2);
    path(c,'M-14 -14 Q-7 -26 13 -19 M-10 15 Q-16 0 -15 -10',null,'#ffe689',2.7);
    path(c,'M-7 11 Q-12 -1 -11 -12 M13 -13 Q13 -3 8 9 M-2 17 Q0 9 0 8',null,'#9931139c',1.4);
    path(c,'M-6 -13 Q-1 -16 7 -14 M-4 -9 L3 -10 M-5 17 L3 18',null,'#fff0a75c',1.25);
    shine(c,-5,-12,3)
   },1.10-j*.123,1-j*.151)
  }
 });
 for(let i=0;i<3;i++){
  let x=6+i*12,y=31+(i%2)*8;
  disk(c,x,y,8,8,radial(c,x-3,y-3,11,'#8e96e1','#483975','#241939'),'#261d41',1.5);
  disk(c,x+1,y-2,2.4,1.9,'#33213d');shine(c,x-4,y-4,1.5)
 }
 leaf(c,28,30,-.85,.56);
 for(const [x,y]of [[-29,23],[-36,16],[-13,36],[-5,34],[-31,30]])disk(c,x,y,2,1.5,'#e79534','#a85621',.8)
}
function biscuit(c,r,alt){
 shade(c,4,5,r*1.35,r*1.3);
 at(c,0,-3,0,()=>{
  const rng=random(89);const ring=(rr,yy,color,s,w)=>{
   let pts=Array.from({length:96},(_,i)=>{let a=tau*i/96,h=rr*(1+(alt?.033*sin(16*a):.025*cos(5*a)));return [h*cos(a),yy+h*sin(a)]});
   poly(c,pts,color,s,w)
  };
  ring(34,5,'#95401f','#582529',2.4);
  ring(34,0,radial(c,-7,-9,44,'#ffdc87','#ef9f3f','#ae4a1f'),crust,2);
  if(alt){ring(28,0,null,'#ae511d',1.6);ring(26,0,null,'#ffe89a',1.3)}
  for(let i=0;i<57;i++)disk(c,rng()*40-20,rng()*40-20,.3+rng(),.65,'#853b196a');
  const chips=alt?[[0,0],...Array.from({length:7},(_,i)=>[17*cos(i*tau/7),17*sin(i*tau/7)])]:[[-14,-16],[11,-19],[-21,3],[2,-3],[20,-2],[-7,19],[15,
   15],[-21,14]];
  for(let [x,y] of chips){
   let r=alt?3.7:4+rng()*2;
   disk(c,x+.5,y+1.6,r+.8,r,'#ae531d');
   disk(c,x,y,r,r*.9,radial(c,x-2,y-2,r*1.6,'#99523b','#512520','#301522'),'#552419',1.1,x);
   shine(c,x-1,y-1.6,r*.36)
  }
 },r/34)
}
function wedge(c,r,a){
 const small=r<40;
 const scale=r/57;
 // A tilted semicircle, a rind wall and a separate, irregular white pith.
 at(c,0,0,a,()=>{
  shade(c,4,10,67,30);
  shade(c,2,13,56,22);
  const d=small?12:14;
  c.save();
  c.translate(0,-24);
  c.beginPath();c.moveTo(-56,-.1);
  c.bezierCurveTo(-58,16,-52,37,-31,47);
  c.bezierCurveTo(-12,57,14,57,32,46.6);
  c.bezierCurveTo(52,36,57,16,56,0);
  c.lineTo(51,3);c.lineTo(-54,2);c.closePath();
  fill(c,grad(c,-58,7,57,1,'#be3e12','#ff9420','#ffad07','#f76b08','#b73b13'),'#692514',2.6);
  c.save();c.clip();
  const rng=random(small?101:672);
  for(let i=0;i<115;i++){
   const u=pi*rng(),x=cos(u)*55.5,y=sin(u)*39+1+rng()*d;
   disk(c,x,y,.51+rng()*.8,.62+rng()*.54,i%3?'#ad310b75':'#ffed789c',null,0,u-1.6)
  }
  arc(c,0,11,54.3,40.5,.29,pi-.3,'#ec581085',2.2);
  arc(c,-.3,4,55.4,39.2,1.76,2.88,'#ffdf57d9',2.8);
  arc(c,0,13,55.2,40.8,1.35,2.35,'#ffd64fc2',1.3);
  c.restore();
  c.save();c.scale(1,.714);
  c.beginPath();c.moveTo(-56,0);c.bezierCurveTo(-55,-5,-47,-4.4,-36,-3.6);
  c.quadraticCurveTo(-12,-2.5,-4,-1.25);c.quadraticCurveTo(3,-.6,22,-2.6);
  c.bezierCurveTo(45,-4.25,56,-5,56,.2);c.ellipse(0,0,56,56,0,.005,pi);c.closePath();
  fill(c,grad(c,-56,0,51,54,'#ffb00b','#ffdf36','#ff8908','#ee6716'),'#7c3017',2.05);
  c.beginPath();c.ellipse(0,0,51,51.2,0,-.025,pi+.035);c.quadraticCurveTo(-12,-2,0,0);c.quadraticCurveTo(21,-2,51,-1.3);c.closePath();
  fill(c,grad(c,-31,0,33,45,'#fffce7','#ffefa8','#fff3ca'),'#ffe377',.8);
  pulp(c,.04,pi-.04,47,small?5:6,small?38:89,small);
  path(c,'M-8 1 Q-5 -3 0 -1 Q8 -2 9 .5 Q6 3.9 1 7 Q-5 5.4 -8 1Z','#fffbe1');
  path(c,'M-51 -.5 Q-30 -2.2 -20 -.95 M11 -.25 L37 -.9',null,'#fffce0',1.65);
  arc(c,0,0,53.1,53.1,1.88,2.92,'#fffa9a',1.6);
  c.restore();
  shine(c,-38,29,3.1);
  disk(c,21,24,2.4,1.48,'#fffabbc9',null,0,-.84);
  c.restore();
 },scale)
}

function berryMark(c){
 const bright=radial(c,-6,-6,25,'#ff8368','#fa3831','#d71032','#950f36');
 path(c,'M-1 -12 C-11 -18 -18 -11 -15 -3 C-12 5 -4 16 1 16 C6 16 13 5 15 -3 C17 -12 9 -17 -1 -12Z',bright,'#831630',1.45);
 path(c,'M-11 -2 C-12 -6 -11 -9 -6 -9',null,'#ffdbab',1.6);
 for(let [x,y,t]of [[-7,-3,-.24],[-1,-5,0],[6,-4,.4],[10,-1,.3],[-4,2,-.26],[3,1,.1],[6,5,.24],[-.3,8,0]]){
  disk(c,x+.2,y+.3,1.3,1.8,'#af112979',null,0,t);
  disk(c,x,y,.81,1.36,'#ffdc76',null,0,t)
 }
 path(c,'M-2 -13 Q-6 -19 -12 -18 L-8 -13 Q-13 -13 -15 -8 L-6 -9 L-3 -6 L0 -10 L7 -7 L6 -11 L13 -9 '+
  'Q11 -14 7 -14 L11 -19 Q5 -19 0 -15 L-2 -21 L-4 -21Z',grad(c,-4,-20,4,-8,'#aad843','#429539','#0b6540'),'#154d38',1.2);
 path(c,'M-3 -16 L-1 -13 L-9 -16 M-1 -13 L6 -16',null,'#d7f77c',.85)
}
function jar(c){
 // One continuous glass profile, from the rolled lip to the rounded heel.
 shade(c,4,9,80,46);shade(c,5,17,62,27);
 c.save();c.translate(0,-8);
 const outline='#3c1a30',deep='#590d2b';
 const shell='M-50 -30.3 Q-47 -30.9 -45 -29.8 L-40 -29.3 C-33 -29.6 -33 -39.5 -19 -39.5 L44 -38.8 C56 '+
  '-38.8 60 -20 60 0 C60 21 55 38.8 44 38.8 L-19 39.5 C-33 39.5 -33 29.7 -40 29.3 L-45 29.8 '+
  'Q-47 30.9 -50 30.3 C-57 30.3 -62 16 -62 0 C-62 -17 -57 -30.3 -50 -30.3Z';
 const edge=grad(c,0,-40,0,40,'#b4dce6','#fffde8','#caeaf0','#85abba','#c9ece9','#70516a','#819bb0','#cde9e5','#906f82');
 path(c,shell,edge,outline,2.7);
 // The far end recedes behind the jam. It only returns a narrow translucent line.
 const jam='M-47 -26 L-37 -25.7 C-30 -26 -30 -35.6 -18 -35.6 L40 -35 C50 -35 53 -19 53 -.5 C53 17 49 '+
  '34.6 39 34.6 L-19 35.6 C-30 35.6 -30 25.8 -37 25.7 L-47 26Z';
 const liquid=grad(c,1,-36,1,36,'#820f35','#e22042','#f44352','#ce113e','#b00b36','#860328','#590b2b','#510c2c','#a9163c');
 const p=path(c,jam,liquid,'#691636',1.45);
 c.save();c.clip(p);
 const rng=random(8470);
 for(let i=0;i<96;i++){
  const x=rng()*98-44,y=rng()*66-33,r=.56+2.9*rng();
  disk(c,x,y,r,r*.79,i%3?'#5a052d58':'#ff86826b',null,0,rng()*pi);
  if(i%5===0)disk(c,x-.5,y-.5,.78,1.3,'#ffb968bf',null,0,rng()*2)
 }
 path(c,'M-45 15 C-20 23 30 14 55 19 L55 40 L-45 40Z','#39052435');
 path(c,'M-43 -17 C-20 -20 -10 -10 15 -14 Q46 -18 50 -11 L48 -21 Q28 -23 -40 -22Z','#ff72544d');
 path(c,'M-33 -29 C-19 -30 -14 -9 -17 5 C-17 17 -22 31 -30 30 C-38 26 -41 -23 -33 -29Z',grad(c,-40,0,-19,0,'#39133c83','#930c2a22','#ffabaa33'));
 path(c,'M40 -36 C51 -24 51 24 40 35 L58 36 L58 -36Z','#460d3280');
 path(c,'M40 -32 C47 -22 48 -12 48 -5 M47 10 Q46 25 40 31',null,'#f8726b9b',1.5);
 c.restore();
 path(c,'M44 -37 Q56 -34 57 -6 M57.4 4 Q56 24 50 31',null,'#fffff0',1.92);
 path(c,'M51 -27 Q58 -12 54 12',null,'#8bd2dcd4',1.35);
 path(c,'M48 33 Q44 38 34 37 L-19 37 Q-26 37 -30 31',null,'#ffeddbb2',1.58);
 path(c,'M-35 -29 Q-30 -38 -17 -37 L41 -36',null,'#fff6dc',1.6);
 // A broad curved paper band. The visible meridian projects towards the base.
 const labelX=(s,y)=>s+13.8*Math.sqrt(Math.max(0,1-(y/39.4)**2));
 function strip(x1,x2,y1,y2,col,edge,width=1,steps=12){
  const pts=[];
  for(let n=0;n<=steps;n++){const y=y1+(y2-y1)*n/steps;pts.push([labelX(x1,y),y])}
  for(let n=steps;n>=0;n--){const y=y1+(y2-y1)*n/steps;pts.push([labelX(x2,y),y])}
  poly(c,pts,col,edge,width)
 }
 strip(-25.5,26.8,-37.4,38.2,'#58072791',null,0,36);
 strip(-25.5,25.5,-38.1,37.9,grad(c,0,-38,0,38,'#b55d3b','#ffdd9d','#fffbdc','#fff4d5','#fddd9b','#bf743b','#78213a'),'#711930',1.36,44);
 for(const sign of [-1,1]){
  strip(-25,25,sign*23.8,sign*37.2,'#fff1c8');
  for(let row=0;row<2;row++)for(let col=0;col<8;col++){
   const x=-25+col*6.25;
   strip(x,x+6.32,sign*(24+row*6.25),sign*(30.5+row*6.25),(row+col)&1?'#dd3235':'#fff3d4',null,0,4)
  }
  strip(-25,25,sign*22.3,sign*23.65,'#bf2329');
  strip(-25,25,sign*24,sign*37.4,sign>0?grad(c,0,24,0,38,'#62113512','#681029b8'):grad(c,0,-24,0,-38,'#fffebe31','#91213085'));
  strip(-25,25,sign*36.7,sign*37.85,sign>0?'#752334a3':'#9a2c2d8e')
 }
 disk(c,12.2,0,22.26,23.5,'#c03829','#88302d',1.22);
 disk(c,12.2,0,20.7,21.9,grad(c,1,-21,1,22,'#fffde7','#fff6cb','#ffedb7','#e7a861'),'#ffdf95',1.06);
 // Preserve the original artwork and apply a quarter-turn towards the open end.
 at(c,14.4,0,-.04-pi/2,()=>berryMark(c),1.03,1.04);
 // Reflections continue along the short shoulder and along the far wall.
 path(c,'M-31 -26 Q-26 -34 -19 -32 Q-15 -28 -15 -24 Q-24 -26 -32 -19Z','#fff2c7dc');
 path(c,'M-28 -18 Q-24 -21 -16 -20 L-14 -15 Q-22 -15 -29 -12Z','#fff5d5a9');
 path(c,'M33 -31 Q40 -34 43 -28 L47 -19 L37 -18Z','#ffe8d9ad');
 path(c,'M38 -15 L46 -16 L47 -12 L39 -12Z','#fff2dc84');
 path(c,'M-31 16 Q-26 26 -20 29 L-20 26Z','#ffb18a8f');
 path(c,'M-9 -22 Q10 -25 31 -23 L33 -19 Q8 -17 -8 -19Z','#ffffff33');
 shine(c,-22,-9,2.3);shine(c,43,-7,1.95);
 // One shallow screw thread follows the visible side of the glass, without stacked discs.
 path(c,'M-45.5 -28.9 Q-35 -25 -34.3 -3 Q-33.8 22 -42 29.1',null,'#692d44a8',3.3);
 path(c,'M-45.5 -28.9 Q-35.7 -25 -35 -3 Q-34.4 20 -42.1 28.8',null,grad(c,0,-30,0,30,'#e6fbfa','#a7d6de','#ffd3cc','#a9b5c3','#fefad6'),1.8);
 path(c,'M-42 -26 Q-39.2 -24 -37.5 -17',null,'#ffffff',1.64);
 // Single rolled rim. Only the near end has an open ellipse.
 const rim=grad(c,-54,-30,-44,31,'#fffee9','#a3cdd5','#e7fff8','#8ca3b2','#ccb2be','#fff0e4','#95b3ba');
 disk(c,-50,0,12.15,30.1,rim,'#54223a',1.65);
 disk(c,-50.5,0,9.3,26.5,grad(c,-53,-26,-48,24,'#2c1230','#460d2e','#711033','#bb1642','#84122e'),'#651731',1.24);
 path(c,'M-58 -10 Q-55 -25 -51 -25 Q-47 -25 -44 -14 Q-52 -21 -58 -10Z','#220e2eb3');
 arc(c,-50.6,.1,10.45,28.5,-2.86,-1.03,'#fffeeb',1.9);
 arc(c,-49.9,0,11.38,28.9,-1.06,-.32,'#f8fffb',1.66);
 arc(c,-50.3,.3,10.8,28.1,.42,1.41,'#ffe9be',1.8);
 arc(c,-50,0,8.8,24.3,-1.95,-.37,'#e89aa480',1.13);
 // Jam spills over the low part of the rolled glass edge into the existing patch.
 const lipFlow=grad(c,-45,-6,-81,14,'#dc0b46','#d31748','#a8083beb','#ad0b3baa','#b6094100');
 path(c,'M-59 -1 C-56 -4 -52 -1 -48 -4 C-44 -9 -41 -3 -41 2 Q-41 19 -49 21 Q-53 23 -61 19 C-68 17 -71 23 -81 21 Q-89 17 -85 13 C-80 6 -65 10 -59 -1Z',lipFlow);
 path(c,'M-42 -3 Q-39 11 -46 19 Q-52 25 -63 19 Q-70 17 -82 22',null,grad(c,-46,19,-79,19,'#570a32','#760532ac','#8d063400'),1.55);
 path(c,'M-83 12 Q-66 10 -59 -1 C-56 -4 -52 -1 -48 -4 Q-44 -9 -42 -3',null,grad(c,-44,0,-80,10,'#ffb485','#ff8d8a','#ff716000'),1.9);
 path(c,'M-66 6 Q-60 -3 -55 -1',null,'#ffd3b4',1.8);
 path(c,'M-44 10 Q-51 14 -56 10 Q-60 8 -67 13',null,'#ef4e628c',1.5);
 disk(c,-52,8,4,3.8,'#97062ac0');disk(c,-52.7,6.1,1.1,.71,'#ffd273');shine(c,-45,1.3,1.8);
 c.restore()
}

function cutlery(c){
 shade(c,11,5,109,19);
 const steel=grad(c,0,-11,0,11,'#59687e','#d6f4f6','#8da4bf','#ffffff','#718aa0');
 path(c,'M0 -10 L87 -10 Q93 -10 102 -4 L102 3 Q98 7 87 10 L0 10Z',steel,navy,2);
 path(c,'M9 8 L88 8 L100 3 M20 -7 L84 -7',null,'#fff',1.65);
 path(c,'M-4 -9 Q-52 -16 -62 -11 Q-69 1 -62 12 Q-49 14 -4 10 Z',grad(c,0,-11,0,12,'#122339','#0f6579','#14a29e','#0f3f55'),navy,2.5);
 for(const x of [-52,-22]){disk(c,x,0,3,3,steel,navy,1);shine(c,x-1,-1,1)}
 box(c,-7,-11,10,22,2,steel,navy,1.4);
 path(c,'M-56 9 L-14 7',null,'#bffff0',1.45)
}
function milkOrganicPath(ctx,rx,ry,shape){
 // Intentional uneven silhouette with rounded corners (no repeated circles or identical outlines).
 const left=[
  [.86,-.36],[1,.02],[.75,.32],[.37,.42],[.17,.84],[-.17,.63],
  [-.43,.48],[-.99,.38],[-1.04,-.05],[-.68,-.25],[-.81,-.60],[-.27,-.78],[.11,-.57],[.48,-.54]
 ];
 const right=[
  [1.02,-.25],[.90,.18],[.70,.38],[.43,.28],[.22,.74],[-.04,.56],
  [-.30,.43],[-.53,.69],[-.70,.25],[-1.02,.32],[-1.07,-.14],
  [-.82,-.28],[-.62,-.73],[-.35,-.46],[-.08,-.79],[.17,-.46],
  [.46,-.64],[.74,-.32]
 ];
 const verts=(shape==='left'?left:right).map(([x,y])=>({x:x*rx,y:y*ry}));
 const last=verts[verts.length-1],first=verts[0];
 ctx.beginPath();ctx.moveTo((last.x+first.x)/2,(last.y+first.y)/2);
 for(let i=0;i<verts.length;i++){
  const p=verts[i],q=verts[(i+1)%verts.length];
  ctx.quadraticCurveTo(p.x,p.y,(p.x+q.x)/2,(p.y+q.y)/2);
 }
 ctx.closePath();
}

function milk(c,o,live=false){
 const rx=o.rx,ry=o.ry;if(rx<1||ry<1)return;
 c.save();c.translate(o.x,o.y);c.rotate(o.angle??o.a??0);style(c);
 const contour=()=>{
  if(!live)return milkOrganicPath(c,rx,ry,o.spillShape);
  c.beginPath();for(let i=0;i<32;i++){
   const a=tau*i/32,k=1+.06*sin(i*2.9)+.035*cos(i*1.7);
   c.lineTo(cos(a)*k*rx,sin(a)*k*ry)
  }c.closePath()
 };
 c.translate(2,3);contour();fill(c,'#47213e60');c.translate(-2,-3);contour();
 fill(c,grad(c,0,-ry,0,ry,'#fffff8','#fffef7','#e8e2d4'),'#917a73',1.8);
 c.clip();contour();fill(c,null,'#fff9e9',4);
 const count=live?6:o.spillShape==='left'?5:10;
 for(let i=0;i<count;i++){
  const a=i*2.399+.8,x=cos(a)*rx*(.19+.45*(i%4)/3),y=sin(a)*ry*.42;
  if(live||i%4===2)disk(c,x,y,3,2,'white','#c5c6bb',1);
  else cereal(c,x,y,3.8+i%2,i+3)
 }
 path(c,'M-27 -12 Q-12 -17 0 -12 M14 13 Q24 18 42 13',null,'white',2.4);c.restore();
}
function flow(c,o){
 at(c,o.x,o.y,0,()=>{
  style(c);
  for(let d of ['M-54 -8 C-90 31 -41 55 -85 81','M51 -10 C65 42 71 83 133 89']){
   path(c,d,null,'#a8887a',24);path(c,d,null,'#fffae9',21);path(c,d,null,'#fff',8)
  }
  for(const [x,y] of [[-67,53],[-80,65],[74,59],[82,72],[60,36],[101,83]])cereal(c,x,y,4.2,Math.abs(y)%4)
 })
}
function cube(c,r){
 poly(c,[[-r,-r],[r,-r],[r,r],[r*.75,r*1.3],[-r*1.25,r*1.3],[-r*1.25,-r*.7]],'#a1a1b3','#554957',1.8);
 poly(c,[[-r,r],[-r*1.25,r*1.3],[r*.75,r*1.3],[r,r]],'#d2bca4','#807568',1);
 box(c,-r,-r,2*r,2*r,r*.18,grad(c,-r,-r,r,r,'#fff','#fffbeb','#e9e2cd'),'#786858',1.4);
 const rng=random(90);
 for(let i=0;i<58;i++){c.fillStyle=i%2?'#c3b4a75e':'#ffffff';c.fillRect((rng()-.5)*1.8*r,(rng()-.5)*1.8*r,r*.11,r*.11)}
 shine(c,-r*.56,-r*.63,r*.29)
}
function events(c,s){
 if(s?.track!=='colazione-turbo'||s.active&&s.active.def?.kind!=='milk')return env.draw(c,s);
 c.save();style(c);
 if(s.sugar){
  const a=s.sugar,z=env.sugarZone(s),d=a.def;
  at(c,d.x,d.y,d.a,()=>{
   if(z&&z.level>.01){
    const rx=z.rx,ry=z.ry;c.save();c.globalAlpha*=Math.min(1,z.level*3);
    c.beginPath();
    for(let i=0;i<36;i++){let t=i*pi/18,k=.91+.06*sin(i*2.7)+.03*cos(i*4.1);c.lineTo(cos(t)*rx*k,sin(t)*ry*k)}
    c.closePath();fill(c,'#ecd3a2df','#9b6b46',1.8);c.clip();
    for(let i=0;i<92;i++){
     let t=i*2.39996,r=Math.sqrt((i+.5)/92)*.91,x=cos(t)*r*rx,y=sin(t)*r*ry,h=2+i%4;
     c.fillStyle='#ab8a6999';c.fillRect(x+1,y+1,h,h*.8);c.fillStyle=i%3?'#fff':'#fff4d6';c.fillRect(x,y,h,h*.78)
    }c.restore()
   }
   const r=z?z.r:16;
   if(r>1)at(c,0,0,(s.elapsed-a.at)*3.2,()=>cube(c,r))
  })
 }
 if(s.active){
  const z=env.zone(s),d=s.active.def;
  if(!z){
   c.globalAlpha=.35+.28*sin((s.elapsed-s.active.at)*12);
   disk(c,d.x,d.y,d.rx,d.ry,null,'#ffdf78',4,d.a)
  }
  else if(z.level>.005){
   const curve=()=>{c.beginPath();c.moveTo(z.sourceX,z.sourceY);c.bezierCurveTo(z.sourceX+10,z.sourceY+90,z.x-22,z.y-90,z.x,z.y)};
   curve();fill(c,null,'#aa8c79c9',20*z.level+3);curve();fill(c,null,'#fffbed',20*z.level);
   curve();fill(c,null,'white',6*z.level);milk(c,z,true)
  }
 }
 c.restore()
}
const painters={
 mug,glass:milkGlass,plate_croissant:croissant,milk_cereal_cup:bowl,
 jam_spill_jar:(c,o,angle)=>at(c,0,0,angle+pi/2,()=>jar(c)),
 orange:(c,o)=>wedge(c,o.r*1.18,.35),orange_bump:c=>wedge(c,33,-.24),
 knife:(c,o)=>at(c,0,0,o.angle,()=>cutlery(c)),
 toast:c=>{shade(c,6,9,65,58);at(c,0,0,.35,()=>toast(c))},
 cookie:(c,o)=>at(c,0,0,(o.x+o.y)*.004,()=>biscuit(c,o.r*.83,o.cookieKind==='cookie_alt')),
 milk_cereal_spill:(c,o)=>milk(c,{...o,x:0,y:0})
};
painters.cookie_alt=painters.cookie;
// Only props that are not already cached by prepareRaceProp keep local canvases.
const cache=new WeakMap();
const liveTypes=new Set(['mug','jam_spill_jar','milk_cereal_cup','milk_cereal_spill']);
function bake(o,angle){
 const half=o.type==='milk_cereal_spill'?o.rx+12:o.type==='milk_cereal_cup'?116:o.type==='mug'?105:92;
 const density=o.type==='jam_spill_jar'?3:1.5;
 const cv=document.createElement('canvas');cv.width=cv.height=half*2*density;
 const q=cv.getContext('2d');q.scale(density,density);q.translate(half,half);style(q);painters[o.type](q,o,angle);
 cache.set(o,{cv,half})
}
function citrusDetail(c,kind,angle){
 style(c);
 if(kind==='orange')wedge(c,49*1.18,.35);
 if(kind==='orange_bump')wedge(c,33,-.24);
 if(kind==='jam_spill_jar')at(c,0,0,angle+pi/2,()=>jar(c));
 if(kind==='brick'){
  const b=core.breakfastBridge,d=b.height*(TTRCameraLab.heightFactor/TTRCameraLab.factor);
  at(c,0,0,b.angle-pi,()=>carton(c,(b.deckEnd-b.deckStart)*b.length,b.half,d))
 }
}
function prepare(list,angle){for(const o of list)if(liveTypes.has(o.type))bake(o,angle)}
function draw(c,o,angle,t,quality){
 const paint=painters[o.type];if(!paint)return false;
 c.save();style(c);c.translate(o.x,o.y);
 if(liveTypes.has(o.type)){
  if(!cache.has(o))bake(o,angle);
  const {cv,half}=cache.get(o);if(o.type==='jam_spill_jar')c.rotate(sin(t*.6)*.006);
  c.drawImage(cv,-half,-half,half*2,half*2)
 }else paint(c,o,angle);
 if(o.type==='mug'&&quality==='high')for(let i=0;i<3;i++){
  c.save();const p=t*1.85+i*2, x=i*17-19;
  c.globalAlpha*=.73;
  c.beginPath();c.moveTo(x,-48);c.bezierCurveTo(x+10*sin(p),-64,x-12*cos(p),-78,x+7*sin(p),-98+4*cos(p));
  fill(c,null,'#86687063',6);fill(c,null,'#fffcf0d9',3.3);c.restore()
 }
 if(o.type==='milk_cereal_cup')for(let i=0;i<4;i++){
  let u=(t*.21+i*.25)%1;
  cereal(c,i%2?61+43*u:-64-8*u,25+61*u,3.35,i)
 }
 c.restore();return true
}
window.TTRColazioneC3=Object.freeze({draw,flow,prepare,detail:citrusDetail});
// Integrazione TTR: anche anteprime e minimappa usano la nuova tovaglia (stessa firma e ancoraggio 70,65).
window.TTRCircuitVisuals=Object.freeze({...circuit,paintWorld:world,paintBridgeDeck:bridge,paintClothPattern:linen});
window.TTREnvironmentEvents=Object.freeze({...env,draw:events});
})();
