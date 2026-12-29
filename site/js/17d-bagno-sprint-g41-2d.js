/* Tiny Track Rivals — Bagno Sprint, mappa finale R5-G4.1: il disegno in 2D (la grafica G3 del proprietario, testo uguale).
 * Serve in un caso solo: una gara 3D su questa mappa a cui il telefono toglie WebGL. La stessa gara prosegue in 2D, e il disegno di prima mostrerebbe
 * un'altra strada. Lo scarica la pagina insieme al palco; lo indossa e lo toglie `veste` in 70-regole-3d.js. */
(() => {
const prima = { TTRBathTrack: window.TTRBathTrack, TTRBathVisuals: window.TTRBathVisuals };
window.TTRBathTrack = window.TTRBathG41.track;

/* Tiny Track Rivals / Bagno Sprint • grafica G3 per la geometria R5.
 * Il fondale viene dipinto una volta. Solo acqua e flaconi passano dal disegno di gara.
 * Le decorazioni hanno un generatore locale per non alterare la sequenza di gioco.
 */
(() => {
 'use strict';
 const T=window.TTRBathTrack, ink='#153553', deep='#074665', snow='#ffffff';
 const pi=Math.PI, tau=2*pi, cos=Math.cos, sin=Math.sin;
 let g,seed;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function context(ctx,fn){
  const before=g;
  g=ctx;g.save();g.lineCap='round';g.lineJoin='round';
  try{fn()}finally{g.restore();g=before}
 }
 function at(x,y,a,fn){g.save();g.translate(x,y);if(a)g.rotate(a);fn();g.restore()}
 function colors(v,list){
  list.forEach((f,i)=>v.addColorStop(i/(list.length-1),f));return v
 }
 const H=(x,a,...v)=>colors(g.createLinearGradient(x,0,a,0),v);
 const V=(y,a,...v)=>colors(g.createLinearGradient(0,y,0,a),v);
 const R=(x,y,r,...v)=>colors(g.createRadialGradient(x,y,0,x,y,r),v);
 const steel=['#597c98','#edfaff','#fff','#accede','#5a8baa','#28506e','#b1d6e6','#f8ffff','#789ab8'];
 function finish(f,k,s=1){
  if(f){g.fillStyle=f;g.fill()}
  if(k){g.strokeStyle=k;g.lineWidth=s;g.stroke()}
 }
 function e(x,y,w,h,f,k,s=1,a=0){
  g.beginPath();g.ellipse(x,y,w,h,a,0,tau);finish(f,k,s)
 }
 function box(x,y,w,h,r,f,k,s){
  g.beginPath();g.roundRect(x,y,w,h,r);finish(f,k,s)
 }
 function path(p,f,k,s,close=false){
  g.beginPath();g.moveTo(...p[0]);for(let i=1;i<p.length;i++){
   const q=p[i];
   if(q.length===6)g.bezierCurveTo(...q);else if(q.length===4)g.quadraticCurveTo(...q);else g.lineTo(...q)
  }
  if(close)g.closePath();finish(f,k,s)
 }
 function line(x,y,x1,y1,k,s){path([[x,y],[x1,y1]],null,k,s)}
 function arc(x,y,w,h,a,b,k,s){
  g.beginPath();g.ellipse(x,y,w,h,0,a,b);finish(null,k,s)
 }
 function clip(fn){g.save();g.clip();fn();g.restore()}
 function shade(x,y,w,h,t=.33){
  at(x,y,0,()=>{
   g.globalAlpha*=t;g.scale(1,h/w);e(0,0,w,w,R(0,0,w,'#082547','#10274bd6','#04224500'))
  })
 }
 function spark(x,y,r){
  at(x,y,.16,()=>{
   path([[0,-r],[r*.1,-r*.09,r*.76,0],[r*.07,r*.1,0,r],[-r*.08,r*.13,-r*.76,0],[-r*.1,-r*.09,0,-r]],snow)
  })
 }
 function bubble(x,y,r,foam=false){
  const f=foam?'#e7ffffd9':'#bcf7ff42';
  e(x+r*.16,y+r*.24,r,r,'#0d527027');
  e(x,y,r,r,R(x-r*.16,y-r*.21,r*1.22,f,f,'#9bdef0b8','#fcffff'),foam?'#64b6c8':'#3d98aeab',1.25);
  arc(x,y,r*.79,r*.78,3.55,4.76,'#ffffff',r*.18);
  arc(x,y,r*.77,r*.77,.3,1.67,'#fff8fdc9',r*.12);
  e(x-r*.24,y-r*.36,r*.19,r*.15,snow);
  e(x+r*.16,y-r*.67,r*.1,r*.1,snow)
 }
 function beads(x,y,n,r){
  for(let i=0;i<n;i++){
   const a=rand()*tau,d=rand()*r;
   bubble(x+cos(a)*d,y+sin(a)*d*.72,4+rand()*12)
  }
 }
 function countertop(){
  const {w,h}=T.world;
  g.fillStyle='#267b91';g.fillRect(0,0,w,h);
  const tints=['#5ebbb7','#6bc6c1','#6ecec5','#65c1c3','#60b6bd','#75cfc6'];
  for(let i=-1;i<13;i++)for(let j=-1;j<10;j++)at(i*300+36,j*300+64,0,()=>{
   const base=tints[Math.floor(rand()*tints.length)];
   box(0,0,297,297,15,'#217e92');
   box(1,1,295,291,14,V(0,295,'#bdf6ea',base,'#50aeb3'),'#c8f3ea',2.2);
   box(7,8,283,278,10,V(0,290,base,'#ffffff06','#4a989633'));
   path([[7,70],[7,7,9,7],[102,7]],null,'#faffff8f',3);
   for(let q=0;q<108;q++){
    const x=12+rand()*273,y=12+rand()*268,r=rand()**3*5+1;
    e(x,y,r,r*.49,q%3?'#edffff36':'#096f8527',null,0,rand()*tau)
   }
  });
  g.fillStyle=V(0,h,'#13487360','#bffdf500','#01789921','#13578175');g.fillRect(0,0,w,h);
  for(let i=0;i<55;i++){
   const x=rand()*w,y=rand()*h;
   for(let j=0;j<4;j++){
    const u=x+rand()*76,v=y+rand()*42,r=rand()*9+2;
    e(u+2,v+3,r,r*.86,'#1254724a');e(u,v,r,r*.85,V(v-r,v+r,'#45afc399','#a6f6f8'),'#318e9ca4');
    e(u-.3*r,v-.35*r,r*.32,r*.21,'#ffffffdb')
   }
  }
  box(-25,2378,3650,174,35,V(2378,2500,'#1c7182','#8cdacb','#397d95','#215879'),ink,6);
  box(-25,2367,3650,59,23,V(2367,2426,'#ddfff5','#a0e9df','#70bfbd'),'#286c7e',4);
  line(0,2376,w,2376,'#edffff',5);
  for(const x of [870,2730]){
   box(x-220,2452,440,48,22,'#1b516b92');
   box(x-208,2440,416,42,18,V(2440,2482,...steel),ink,4)
  }
  mirror()
 }
 function mirror(){
  box(106,45,3396,184,80,'#07374d59');
  box(92,23,3416,189,86,V(20,209,...steel),ink,7);
  box(106,35,3388,157,76,V(35,192,'#3f8fab','#a2e4f6','#dcfafb','#7bbad8'),'#345d79',5);
  clip(()=>{
   for(const x of [160,812,1470,2410,3160])for(const [offset,w] of [[0,125],[157,30]]){
    const u=x+offset;path([[u,193],[u+122,35],[u+122+w,35],[u+w,193]],'#ffffff55')
   }
   line(106,182,3480,182,'#d7fafd',4)
  });
  for(const x of [186,387,588,3012,3213,3414]){
   e(x,121,55,55,'#2447614d');e(x,112,54,54,V(55,168,...steel),ink,4);
   e(x,110,43,43,R(x-14,97,62,'#fff','#fffde3','#ffc965'),'#796044',3);
   e(x-12,96,19,12,snow);e(x,110,90,90,R(x,110,90,'#fffbc988','#ffde6e00'))
  }
 }
 function basin(){
  at(1840,1545,0,()=>{
   e(28,37,1187,810,'#0b365256');e(11,28,1180,803,'#457993',ink,8);
   e(0,0,1180,805,H(-1180,1180,'#a4ceda','#f7ffff','#d5e6f4','#a7d2e2'),ink,6);
   e(-4,-13,1170,787,V(-790,780,'#fff','#eafaff','#fff','#cce6ef'),'#ffffff',5);
   e(-6,-18,1089,703,V(-712,680,'#badcef','#ffffff','#fff'),'#bad9e3',3);
   e(0,0,1032,674,V(-670,680,'#4885a5','#9dccdf','#ecfcff','#72acc6'),'#6092b0',6);
   clip(()=>{
    e(0,92,1020,637,V(-555,612,'#6fa2c1','#c4e6f0','#f4fdfc'));
    e(0,108,929,578,V(-480,680,'#92c4d9','#d9f3f6','#f0ffff'));
    for(const s of [-1,1])at(0,0,0,()=>{
     g.scale(s,1);
     path([[830,-415],[1050,-285,1050,128,916,275],[980,28,973,-239,830,-415]],'#ffffff60');
     arc(0,42,887,584,4.02,4.5,'#e1ffff85',7)
    });
    e(0,-549,68,31,V(-578,-519,'#43758d','#d5ebf5'),snow,3);
    e(0,-550,52,20,V(-571,-532,ink,'#54899d'),'#144369',4);
    arc(0,-553,48,17,.4,2.7,'#acf1ff',4)
   });
   arc(-1,-18,1150,770,3.22,4.29,'#fff',14);
   arc(-1,-18,1150,770,5.51,6.12,'#fff',10);

  })
 }
 // L'acqua è disegnata in coordinate mondo. Le dimensioni di T.pool servono alla fisica R5.
 const poolShape=[
  [1840, 939],
  [2160, 939, 2400, 1028, 2400, 1154],
  [2400, 1263, 2274, 1330, 2196, 1496],
  [2098, 1704, 2049, 1862, 1840, 1862],
  [1631, 1862, 1576, 1708, 1469, 1502],
  [1382, 1334, 1193, 1310, 1193, 1177],
  [1193, 1051, 1413, 939, 1840, 939]
 ];
 const rim=(f,k,w)=>path(poolShape,f,k,w,true);
 function water(){
  e(1840,1545,1032,674);
  clip(()=>{
   rim('#d6ffff','#e8ffff',11);
   rim(V(939,1872,'#24abd5','#58e6ed','#10c5e0','#0697cf'),'#318eaf',3.3);
   clip(()=>{
    g.fillStyle=R(1810,1510,623,'#026ca9','#098fcf','#14b7ddaa','#42dcf400');
    g.fillRect(1100,915,1420,1004);
    for(const [w,f] of [[97,'#1286b323'],[58,'#13bfe638'],[26,'#d7ffff89'],[11,'#ffffff97']])rim(null,f,w);
    submergedDrain();
    reflections()
   })
  })
 }
 function submergedDrain(){
  at(T.drain.x,T.drain.y,0,()=>{
   e(9,16,112,102,'#06457956');
   e(0,0,102,94,H(-102,102,...steel),ink,6);
   e(0,0,83,77,V(-76,79,...steel),deep,4);
   e(0,0,73,68,H(-73,72,'#5d8198','#b6cdd6','#729aad'),'#dcfcff',4);
   for(let i=0;i<9;i++){
    const x=50*cos(i*tau/9),y=46*sin(i*tau/9);
    e(x,y+3,11,11,'#ddfeff');e(x,y,11,11,V(y-5,y+11,'#062039','#175b78'))
   }
   e(0,0,22,22,H(-24,22,...steel),ink,3);line(-9,6,9,-6,deep,5);
   e(0,0,106,98,V(-104,97,'#09cde0a8','#00a6dc6b','#13d9f7bd'));
   arc(0,0,92,86,3.58,4.8,'#a3edf4',4);
   for(let i=0;i<16;i++){
    const a=rand()*tau,d=118+rand()*102;
    bubble(cos(a)*d,sin(a)*d*.91,3+rand()*7)
   }
  })
 }
 function reflections(){
  // Riflessi dello specchio e della luce sulle increspature.
  for(const [x,y,w,h] of [[1430,1057,155,475],[1637,1067,47,525],[2081,883,129,406],[2291,962,47,434]]){
   path([[x,y-h*.51],[x+w*1.4,y-h*.51],[x-230+w,y+h*.54],[x-230,y+h*.54]],
    V(y-h*.52,y+h*.51,'#ffffff04','#f5ffff4f','#eaffff00'))
  }
  for(let i=0;i<82;i++){
   const x=1110+rand()*1430,y=680+rand()*1210,r=rand()**2*71+16;
   const a=rand()*pi;
   arc(x,y,r,5+rand()*9,a,a+rand()*2.2+.63,i%3?'#dfffff75':'#0e80bf3b',1.6+rand()*2)
  }
  for(let j=0;j<20;j++){
   const x=1170+rand()*1340,y=700+rand()*1130,r=10+rand()*24;
   path([[x-r,y],[x-r*.5,y-7,x+r*.51,y+5,x+r,y-1]],null,'#e8ffffa8',2+rand()*2);
   line(x+3,y+6,x+r*.55,y+6,'#efffff6f',2)
  }
  path([[1211,1111],[1263,1032,1518,967,1707,969]],null,'#cbffffc0',6);
  path([[1291,1074],[1355,1035,1553,980,1623,989]],null,'#fff9',4);
  path([[2007,967],[2180,980,2372,1044,2412,1111]],null,'#c7ffffcc',8);
  path([[2130,997],[2194,1005,2303,1044,2342,1085]],null,'#ffffffae',3);
  path([[1618,1668],[1670,1783,1739,1842,1847,1840]],null,'#a9fdff99',8);
  path([[1941,1814],[1997,1790,2040,1734,2058,1691]],null,'#fff9',4);
  // Il foro troppo pieno si vede in trasparenza sotto il pelo dell'acqua.
  e(1840,999,63,25,'#0680a9a0','#b1ffff80',3);
  e(1840,998,53,18,'#0e5c7e77');arc(1840,998,46,16,.21,2.4,'#aff7ff90',3);
  for(const [x,y,r] of [[1199,1183,20],[2273,1145,61],[2121,1051,36],[1970,1745,35],[1683,1651,28],[2018,1124,19]]){
   for(let j=0;j<12;j++){
    const a=rand()*tau,d=rand()*r;
    bubble(x+d*cos(a),y+.63*d*sin(a),4+rand()**2*13,j%3===0)
   }
  }
  e(1380,1168,142,58,'#04749a66');
  path([[1380,1218],[1432,1215,1455,1201,1493,1176]],null,'#ffc55480',8);
  arc(1380,1161,169,72,-.48,2.76,'#e1ffffeb',4);
  arc(1380,1161,189,90,.52,2.76,'#96fcff',4);
  arc(1380,1161,196,86,3.52,4.07,'#e9ffffbc',4);
  for(const [x,y] of [[1622,1549],[2320,1100],[2033,1658],[1891,1077],[1709,1008],[1360,1255]])spark(x,y,9+rand()*7)
 }
 function waterMotion(c,time){
  // Soltanto punti d'acqua libera. Gli archi non coprono schiuma, papera o ceramica.
  context(c,()=>{
   rim();g.clip();
   const {x,y}=T.drain;
   for(let i=0;i<6;i++){
    const a=time*.42+i*2.35,r=116+18*i+sin(time*2+i)*6;
    arc(x,y,r,r*.91,a,a+.56,'#efffff93',3.3);
    arc(x,y,r+5,r*.91+6,a+.25,a+.58,'#beffffa8',1.6)
   }
   const t=time*.85;
   for(const [u,v,w,h] of [[1840,1045,112,11],[2086,1124,77,8],[1950,1428,67,7],[1780,1730,68,8],[2200,1108,75,8],[1701,1128,52,6]]){
    const j=t+u*.13;
    arc(u+12*sin(j),v+cos(j)*7,w+12*cos(j),h,.45,2.6,'#f1ffff9b',2.4);
    arc(u+18*sin(j),v+cos(j)*7+12,w*.42,h*.79,3.13,5.66,'#cfffff80',2)
   }
   for(let i=0;i<2;i++){
    const f=(t*.57+.5*i)%1;
    g.globalAlpha=.83*sin(f*pi);
    arc(1380,1161,129+53*f,55+44*f,.47,2.57,'#e1ffff',3.4)
   }
  })
 }
 // I cordoli sono unicamente bolle. Le due curve parallele sono campionate in base
 // alla loro lunghezza, così sul lato interno del tornante le bolle non si accavallano.
 function pearl(x,y,r){
  e(x+1.6,y+2.7,r+.9,r+.7,'#143c6280');
  e(x,y,r,r,R(x-2,y-2,r*1.38,'#f1ffffed','#adeaf9','#78cfe5','#fff'),'#2a7797',1.8);
  arc(x,y,r*.79,r*.78,3.6,4.8,snow,r*.21);
  arc(x,y,r*.75,r*.74,.36,1.67,'#fff6f7ed',r*.16);
  e(x-.25*r,y-.32*r,.18*r,.17*r,snow);
  e(x+.28*r,y-.61*r,.11*r,.11*r,snow)
 }
 function bankPoint(p,s){
  const q=T.point(p),a=T.tangent(p),w=T.laneHalf*s;
  return {x:q.x-w*sin(a),y:q.y+w*cos(a),a}
 }
 function curbs(){
  const {start,end}=T.brush;
  for(const s of [-1,1]){
   let prev=bankPoint(end,s),dist=0,next=7,count=0;
   for(let i=1;i<=3600;i++){
    const p=end+(1+start-end)*i/3600,q=bankPoint(p,s);
    dist+=Math.hypot(q.x-prev.x,q.y-prev.y);prev=q;
    if(dist<next)continue;
    next+=20.6;
    if(p<.74&&p>.48&&T.shortcutNearest(q).distance<82)continue;
    const dx=cos(q.a),dy=sin(q.a),j=1.6*sin(i*.44);
    pearl(q.x-dy*j,q.y+dx*j,10.6+.9*sin(count*.83));
    if(count%17===15)bubble(q.x+dx*4-s*dy*14,q.y+dy*4+s*dx*14,5.6,true);
    count++
   }
  }
 }
 function start(){
  const p=T.point(0);
  at(p.x,p.y,T.tangent(0),()=>{
   box(-23,-114,46,228,3,ink);
   for(let i=0;i<2;i++)for(let j=0;j<10;j++)if((i+j)%2===0)box(-22+22*i,-112+22.4*j,22,22.4,1,snow);
   for(const s of [-1,1])box(-26,s*119-7,52,14,4,'#ffbf35',ink,3)
  })
 }
 function foam(){
  // La fascia praticabile ha esattamente il profilo R5. Il bordo è formato da bolle sovrapposte.
  const sample=(t,d=0)=>{
   const p=T.shortcutPoint(t),a=T.shortcutTangent(t);
   return [p.x-sin(a)*d,p.y+cos(a)*d]
  };
  const edge=(sign,extra)=>T.shortcutSamples.map((q,i)=>{
   const t=i/(T.shortcutSamples.length-1);
   return sample(t,sign*(T.shortcutHalfAt(t)+extra))
  });
  const ribbon=(d,f)=>path(edge(1,d).concat(edge(-1,d).reverse()),f,null,0,true);
  at(1,10,0,()=>ribbon(2,'#1239574b'));
  // L'ombra si allarga solo sullo specchio d'acqua.
  rim();
  clip(()=>{
   // Riflesso spezzato sotto i banchi di schiuma.
   for(const [t0,t1,s] of [[.23,.31,1],[.32,.42,-1],[.49,.62,1],[.58,.72,-1],[.72,.77,1]]){
    const points=Array.from({length:14},(_,j)=>{
     const t=t0+j*(t1-t0)/13;
     return sample(t,s*(T.shortcutHalfAt(t)+24+4*sin(8*pi*t)+3*sin(j*.81)))
    });
    path(points,null,'#dcffff99',3.3)
   }
   at(3,27,0,()=>ribbon(13,'#035d9326'));
   at(2,20,0,()=>ribbon(7,'#00467754'));
   at(2,12,0,()=>ribbon(2,'#0b5b79ad'));
  });
  for(let i=0;i<54;i++){
   const t=(i+rand())/54,s=rand()<.5?1:-1,d=s*(T.shortcutHalfAt(t)+12+rand()**2*33);
   const [x,y]=sample(t,d);
   bubble(x,y,3.5+rand()*6.5,i%2===0)
  }
  // Trasparenza sotto le bolle, più luce al centro.
  at(0,8,0,()=>ribbon(-3,'#58adc5'));
  ribbon(-3,V(1130,1700,'#ceffff','#faffff','#d6f6ff','#deffff'));
  for(const s of [-1,1]){
   for(let i=0;i<=86;i++){
    const t=i/86,w=T.shortcutHalfAt(t);
    const [x,y]=sample(t,s*(w-7+rand()*6)),r=9+rand()*7;
    e(x+1,y+4,r+2,r+2,'#2f8db389');
    e(x,y,r+1,r+1,'#daffff')
   }
  }
  for(let i=0;i<84;i++){
   const t=(i+.45)/84;
   for(let j=-3;j<=3;j++){
    const d=j*14.5+rand()*8-4,[x,y]=sample(t+(rand()-.5)*.006,d);
    g.globalAlpha=j===0?.37:Math.abs(j)===1?.49:.81;
    bubble(x,y,6+rand()*6,true)
   }
  }
  g.globalAlpha=1;
  for(const s of [-1,1]){
   const t0=s===1?1:0,[x,y]=sample(t0);
   at(x,y,T.shortcutTangent(t0),()=>{
    for(let i=-3;i<=3;i++){
     bubble(s*(i%2===0?2:6),i*14,10+rand()*2,true);
     bubble(s*(i%2===0?13:19),i*14+4,4+rand()*3,true)
    }
    for(let j=0;j<16;j++){
     const y=rand()*96-48;
     bubble(s*(10+(1-Math.abs(y)/68)*rand()*40),y,3+rand()*6,true)
    }
   });
   for(let i=0;i<=80;i++){
    const t=i/80;
    const [x,y]=sample(t,s*(T.shortcutHalfAt(t)-4+rand()*7));
    bubble(x,y,9+rand()*5,true);bubble(x+8,y-7,5+rand()*3,true);
    if(i%8===0)bubble(x+4,y+9,4+rand()*2,true);
    if(i%13===4)bubble(x-3,y-3,13+rand()*4,true)
   }
  }
 }
 function heightScale(){
  const cam=window.TTRCameraLab;
  return cam?.tilted?(cam.heightFactor??Math.cos(70*pi/180))/(cam.factor||1):0
 }
 // Un profilo per i due raccordi ceramici. Le estremità sono misurate a partire
 // dal piano rialzato, a uguale distanza, con una larghezza di 224 al piede.
 function accessProfile(t){
  const knee=t*t*(3-2*t);
  return 49+63*knee
 }
 function access(sign,length,tilt,a){
  const z=T.brushHeight(.5)*tilt*cos(a);
  const local=(t,y,drop=0)=>[sign*t*length,y+z*(1-T.brushHeight(T.brushStart*(1-t))/72)+drop];
  const face=(offset,inset,paint,k,w)=>{
   const nodes=[];
   for(const s of [1,-1])for(let i=0;i<=48;i++){
    const t=s===1?i/48:1-i/48;
    nodes.push(local(t,s*(accessProfile(t)-inset),offset))
   }
   path(nodes,paint,k,w,true)
  };
  face(21,0,'#0b425b49');
  face(11,0,'#5495ad',ink,5);
  face(5,0,'#96cfdd',ink,3);
  face(0,0,'#f3fdff',ink,5);
  face(0,5,H(0,sign*length,'#b8cbd0','#f4f9f3','#fffdf0','#d3e2e8'),'#fff',3);
  for(let j=1;j<=4;j++){
   const t=j/5,w=accessProfile(t)-14;
   const [x,y]=local(t,0);
   line(x,y-w,x,y+w,'#68899a',5.5);
   line(x+1.4,y-w,x+1.4,y+w,'#c7dce5',3);
   line(x+4,y-w,x+4,y+w,snow,2.8)
  }
  for(const s of [1,-1]){
   const p=[];
   for(let j=1;j<=35;j++){
    const t=j/36;
    p.push(local(t,s*(accessProfile(t)-8)))
   }
   path(p,null,s===1?'#8eb6bf':'#ffffff',3.5)
  }
 }
 function brush(){
  const b=T.brush,L=b.length,a=Math.atan2(b.Q.y-b.P.y,b.Q.x-b.P.x);
  const tilt=heightScale(),length=T.brushStart*L;
  const projected=(u,y=0)=>[u*L-72*tilt*sin(a),y-72*tilt*cos(a)];
  at(b.P.x,b.P.y,a,()=>{
   const [x,y]=projected(T.brushStart),[end]=projected(T.brushEnd);
   box(x,y-20,end-x,113,47,'#10375135');
   box(x,y-40,end-x,111,43,'#0b5c77',ink,5);
   for(const [dx,sign] of [[x,-1],[end,1]])at(dx,y,0,()=>{
    box(-18,-45,36,93,9,'#94bed0',ink,4);
    access(sign,length,tilt,a)
   });
   at(x,y,0,()=>{
    const len=end-x;
    box(-8,-49,len+14,105,45,'#188da6',ink,6);
    box(-8,-51,len+14,96,44,V(-51,45,'#fff','#e3ffff','#bae7f4','#85c5db'),ink,4);
    const tail=len*.72;
    path([[tail+30,39],[tail-145,19,tail+15,-43,tail+110,-40],[524,-44],[208,-50,60,-52,32,-48],
     [-20,-47,-28,43,33,45],[230,51,413,37,tail+30,39]],V(-49,48,'#45ebd7','#1acbbf','#009ead','#037390'),ink,4,true);
    box(56,-35,503,68,33,V(-34,34,'#103b64','#126688','#115077'),ink,4);
    for(let i=0;i<T.brushRibs.length;i++){
     const [p]=projected(T.brushRibs[i]);
     at(p-x,0,0,()=>{
      box(-10,-32,23,68,11,'#092a4c');
      box(-10,-35,21,65,10,H(-10,11,'#3bafc2','#c6ffef','#54eed7','#1294ac'),ink,3);
      line(-4,-25,-4,16,'#e4fffa',3)
     })
    }
    line(65,-43,269,-43,'#a8fff1',4);
    arc(37,-3,36,37,3.28,4.77,'#d7fffc',5);
    path([[490,-39],[569,-39,589,-30,612,-19]],null,'#b3fffd',3);
    box(len-173,-38,164,77,34,V(-38,38,'#528ca8','#d6f5f8'),'#3a87a3',3);
    for(let i=0;i<8;i++)for(let j=-1;j<=1;j++){
     if((i===0||i===7)&&j!==0)continue;
     const px=len-153+i*18,py=j*20+5,mid=(i+j)%3===0;
     box(px-7,py-16,15,24,7,mid?'#167575':'#2877b9',ink,2.1);
     e(px,py-12,7.6,6.9,mid?'#8cffe1':'#9ae6ff',ink,1.9);
     e(px-2,py-14,3,2,snow);
     line(px-3,py-3,px-3,py+3,mid?'#46ffe6':'#85e8ff',1.8)
    }
    line(664,-37,694,-37,'#fff',5)
   })
  })
 }
 // Metallo lucidato. Le fasce scure riprendono il bordo della ceramica.
 const chrome=['#355475','#9fc6dc','#f9ffff','#b3d4e4','#6698b7','#244a6e','#5c9ebd','#f4ffff','#80a6c1'];
 function valve(x,y,warm){
  at(x,y,0,()=>{
   const face=warm?'#ff5743':'#168df2',light=warm?'#ffb19a':'#76eaff',low=warm?'#a22245':'#0a41a3';
   shade(6,14,86,67,.4);
   e(0,7,60,48,H(-61,61,...chrome),ink,5);
   e(0,0,60,47,V(-50,47,...steel),ink,4.2);
   e(0,-2,49,39,H(-45,46,...chrome),deep,2);
   e(0,-3,38,29,deep,ink,2);
   box(-30,-44,60,60,21,H(-30,30,...chrome),ink,3);
   e(0,-29,32,28,'#aacbdf',ink,3);
   // Crociera con inserti colorati e due leve sfalsate in profondità.
   at(0,-35,warm?.52:-.52,()=>{
    g.scale(1,.88);
    for(const a of [0,pi/2]){
     at(0,0,a,()=>{
      box(-66,-10,132,27,13,'#325572',ink,4.3);
      box(-65,-14,130,25,11,V(-15,12,'#7197ae','#faffff','#bbd3e2','#447492','#efffff'),ink,3.8);
      for(const d of [-1,1]){
       e(55*d,-2,13,14,R(55*d-4,-9,21,'#fff','#b8d5e6','#598aa6','#dffaff'),ink,3.6);
       arc(55*d,-3,9,10,3.37,4.99,snow,2.4)
      }
     })
    }
   });
   e(0,-34,29,27,H(-30,30,...chrome),ink,4);
   e(0,-39,28,24,V(-64,-14,'#fff','#dae9f2','#7193b3'),ink,2.4);
   e(0,-40,20,17,V(-57,-23,light,face,low),ink,2.3);
   arc(0,-39,15,12,3.7,5.35,'#ffffffe6',3.3);
   e(-7,-44,3.2,2,snow)
  })
 }
 function tap(){
  // Centro del rompigetto in (1840, 801.5), sulla sorgente dell'evento.
  at(1840,636,0,()=>{
   shade(18,30,249,84,.41);
   box(-196,-25,392,84,38,'#456983',ink,5);
   box(-200,-39,400,86,42,V(-39,47,...chrome),ink,4);
   line(-131,-23,126,-23,'#ffffffed',5);
   e(0,11,101,73,H(-100,101,...chrome),ink,5);
   e(0,0,101,71,V(-72,72,...steel),ink,5);
   e(0,-3,91,62,H(-92,92,...chrome),'#efffff',2.6);
   e(0,-7,77,52,'#1c4969',deep,3);
   valve(-151,2,true);valve(151,2,false);
   box(-71,-63,142,100,44,H(-71,71,...chrome),ink,4.3);
   e(0,-39,70,53,V(-90,18,...steel),ink,4);
   e(0,-47,53,40,H(-52,52,...steel),ink,3);
   arc(0,-48,59,46,3.6,4.75,snow,4);
   // Collo del miscelatore con base larga, dorso lucidato e testa sporgente.
   const neck=[[-54,-40],[-50,-112,50,-112,54,-40],[54,8,35,72,39,126],
    [33,164,-33,164,-39,126],[-35,72,-54,8,-54,-40]];
   at(12,21,0,()=>path(neck,'#0c2e4852',null,0,true));
   path(neck,H(-52,53,...chrome),ink,6,true);
   clip(()=>{
    path([[-9,-86],[28,-20,-8,42,19,152],[36,148],[17,17,50,-39,33,-90]],'#2a526f85');
    path([[-33,-78],[-28,-5,-19,36,-20,130],[-3,143],[-10,7,9,-28,3,-90]],'#ffffffe0');
    box(-60,-102,120,105,4,V(-92,0,'#46617d','#edfeff8f','#ffffff00'));
    path([[-49,-47],[-38,-88,15,-97,38,-56]],null,'#f8ffff',6);
    path([[-28,-35],[-29,3,-16,82,-23,114]],null,'#fff',3.3)
   });
   box(-45,92,90,66,21,H(-43,44,...chrome),ink,4.6);
   arc(0,103,43,13,pi,2*pi,ink,3);
   arc(0,106,42,12,pi,2*pi,'#efffff',3.3);
   e(0,144,45,24,H(-45,45,...steel),ink,4);
   box(-41,138,82,28,10,H(-42,42,...chrome),ink,3);
   for(let i=-4;i<=4;i++)line(i*8,143,i*8,152,'#314e69b0',2);
   e(0,162,42,24,V(141,185,'#385d7d','#cce6ef','#f2feff','#7aa6cb'),ink,4.5);
   e(0,165.5,32,16,'#123b5b',ink,2.8);
   clip(()=>{
    for(let i=-5;i<=5;i++){
     line(i*9-19,148,i*9+19,183,'#9ccde2',1.8);
     line(i*9+19,148,i*9-19,183,'#5789ab',1.6)
    }
   });
   arc(0,163,36,19,.78,2.76,snow,2.4);
   spark(-33,-56,15);spark(159,-55,9);spark(32,101,10)
  })
 }
 function puddle(o){
  at(o.x,o.y,o.a,()=>{
   const {rx,ry}=o;
   e(3,5,rx,ry,'#13446630');
   e(0,0,rx,ry,V(-ry,ry,'#168fc6','#49d6e7','#9df4fb'),deep,3.8);
   arc(0,0,rx-6,ry-5,.14,2.1,snow,4);
   arc(0,0,rx-9,ry-9,3.56,4.91,'#b3f7ff',5);
   e(-25,-14,31,5,'#ecffff');e(27,-14,12,4,snow);
   bubble(-76,14,9);bubble(63,12,10);bubble(76,6,6)
  })
 }
 function soap(o,i){
  const pink=!i;
  at(o.x,o.y,i?.14:-.13,()=>{
   g.scale(o.r/43,o.r/43);shade(6,11,74,55,.56);
   box(-47,-31,94,71,26,pink?'#ba4162':'#da7c1d',ink,5);
   box(-47,-42,94,69,26,V(-42,29,...(pink?['#ffd7ee','#ff8eb2','#ff688c']:['#fff9ac','#ffcf4c','#ffa231'])),ink,4.2);
   box(-39,-35,78,53,21,null,pink?'#ffc9df':'#ffeba0',3);
   e(0,-5,19,12,pink?'#ffc2d6':'#ffe99b',pink?'#e26f94':'#e89735',2.2);
   arc(-17,-15,19,17,3.4,4.95,snow,4);e(11,-30,6,2,snow);
   for(let j=0;j<4;j++)bubble(-50+rand()*19,11+rand()*24,4+rand()*5,true)
  })
 }
 function cotton(o){
  at(o.x,o.y,o.a+pi,()=>{
   const {rx,ry}=o;
   shade(8,10,rx*1.35,ry*1.5,.4);
   box(-rx,-ry,2*rx,ry*2,28,'#b2b5cb','#425375',4);
   for(const [x,y,r] of [[-28,12,30],[28,10,30],[-31,-15,28],[25,-16,30],[0,-10,31]]){
    const u=x*rx/60,v=y*ry/44;
    e(u,v,r,r*.91,R(u-10,v-11,r*1.4,'#fff','#fffbf6','#e6e5f3','#98adca'),'#76869f',2.1);
    arc(u,v,r*.85,r*.75,3.6,5.13,snow,3.4);
    for(let i=0;i<42;i++){
     const a=rand()*tau,d=rand()*r*.96;
     arc(u+cos(a)*d,v+sin(a)*d*.89,3.2,2,a,a+3,i%3?'#a1a8bc42':'#ffffffae',.95)
    }
   }
  })
 }
 function sponge(o){
  at(o.x,o.y,o.a+pi,()=>{
   g.scale(o.rx/123,o.ry/68);const w=123,h=68;
   // Spugna bicolore. L'incavo della presa lascia leggibile l'ingombro morbido.
   function form(y,scale,f,k,s){
    at(0,y,0,()=>{
     g.scale(scale,scale);
     path([[-w+28,-h],[-65,-h,-44,-h+13,0,-h+13],[44,-h+13,65,-h,w-28,-h],
      [w-6,-h,w,-h+12,w,-h+31],[w,h-31],[w,h-10,w-8,h,w-28,h],
      [66,h,43,h-12,0,h-12],[-42,h-12,-62,h,-w+28,h],[-w+19,h,-w,h-5,-w,h-29],
      [-w,31-h],[-w,11-h,-w+8,-h,-w+28,-h]],f,k,s,true)
    })
   }
   shade(7,19,175,97,.58);
   at(4,8,0,()=>form(7,1.02,'#113a5666'));
   form(7,1,H(-w,w,'#0d564c','#25ae7e','#10745b','#148564','#0b594e'),ink,5);
   clip(()=>{
    for(let i=0;i<740;i++){
     const x=rand()*2*w-w,y=rand()*28+38;
     line(x,y,x+rand()*5-2,y+rand()*4-2,i%2?'#a6fca675':'#04334492',1.35)
    }
   });
   form(-6,1,H(-w,w,'#3aca9b','#85ebb0','#36b98a','#62ce8a','#2e9063'),ink,3);
   form(-11,.995,H(-w,w,'#df761c','#ffbe28','#e69117','#ffbc28','#c56518'),ink,3.4);
   clip(()=>{
    for(let j=0;j<170;j++){
     const x=rand()*w*2-w,y=rand()*29+23;
     e(x,y,rand()*3+1,rand()*2+1,'#b456115f')
    }
   });
   form(-28,1,V(-h-28,h-18,'#fff6a4','#ffe454','#ffca21','#ffaf16'),ink,4.5);
   clip(()=>{
    for(let i=0;i<660;i++){
     const x=rand()*w*2-w,y=rand()*h*2-h-28;
     e(x,y,.6+rand()*1.7,.4+rand(),i%2?'#ff9b1d73':'#fffad67f')
    }
    const pores=[];
    for(let j=0;j<260;j++){
     const x=rand()*2*w-w,y=rand()*2*h-h-28,r=j<22?4.7+rand()*4.1:1.35+rand()*2.9;
     if(pores.some(p=>(p.x-x)**2+(p.y-y)**2<(p.r+r+3)**2))continue;
     pores.push({x,y,r});
     at(x,y,rand()*.84-.42,()=>{
      e(0,r*.24,r,r*.79,'#fff59b');
      e(0,0,r,r*.8,V(-r,r,'#9a4b11','#ed8e10','#ffb627'));
      arc(0,0,r*.86,r*.67,3.38,4.78,'#9e521267',1.1)
     })
    }
   });
   path([[-114,-52],[-114,-78,-104,-89,-82,-87],[-23,-73,33,-72,89,-87]],null,'#fffab6',5);
   path([[-105,28],[-95,39,-42,21,-4,20]],null,'#ffec70',3.3);
   for(const [x,y,n] of [[82,-76,14],[-90,24,6]]){
    for(let i=0;i<n;i++)bubble(x+rand()*43-21,y+rand()*25-12,4+rand()*7,true)
   }
   bubble(103,-86,14);bubble(79,-92,9);bubble(46,-64,6);spark(96,-95,7)
  })
 }
 function cloth(o){
  at(o.x,o.y,o.a+pi,()=>{
   const w=o.rx,h=o.ry;
   box(10-w,17-h,2*w,2*h,23,'#0d324641');
   for(let i=0;i<3;i++){
    box(i*4-w,-h-i*6,2*w-i*5,2*h,19,V(-h,h,'#ff7b76','#f54b54','#ae3649'),ink,4);
    line(-w+18+i*5,h-5-i*6,w-20,h-5-i*6,'#ffafa3',2.5)
   }
   box(-w+3,-h-14,2*w-3,2*h-4,17,H(-w,w,'#df3d56','#ff846e','#ff695c','#ff907b','#ed5364','#ff8472'),ink,4.6);
   clip(()=>{
    // La cucitura larga coincide con la linea che attiva il salto.
    const seam=-o.rx*.56;
    for(const [x,d] of [[seam,17],[seam-22,5],[seam+19,6],[w-25,9],[w-38,4]]){
     line(x+1,-h-14,x+1,h,'#a43352',d+3);line(x,-h-14,x,h,'#fff0c8',d)
    }
    for(let j=0;j<4700;j++){
     const x=rand()*2*w-w,y=rand()*2*h-h-16;
     line(x,y,x+1+rand()*2,y-rand()*3,j%2?'#ffcfb353':'#93214a30',1.2+rand())
    }
    for(const y of [-h-5,h-27]){
     line(-w,y,w,y,'#b62d48',5);
     for(let i=-w;i<w;i+=8)line(i,y-1,i+4,y-1,'#ffd7a5',2.8)
    }
   });
   for(let i=0;i<28;i++){
    const y=i*9.2-h+13;
    line(w+1,y,w+9+rand()*6,y+1,'#89334a',5);line(w+2,y-1,w+11,y,'#ffa184',3)
   }
  })
 }
 function towel(ctx,o){
  const saved=seed;seed=373;context(ctx,()=>cloth(o));seed=saved
 }
 function droplet(x,y,r,f,k){
  at(x,y,0,()=>{
   g.scale(r,r);
   path([[0,-1.3],[.41,-.54,.9,-.15,.85,.39],[.78,1.34,-.77,1.34,-.85,.39],[-.91,-.15,-.41,-.54,0,-1.3]],f,k,.13);
   arc(0,.33,.54,.42,2.47,3.54,'#ffffffc0',.18)
  })
 }
 // Tre silhouette, tre pittogrammi senza testo. Il baricentro resta sul punto di contatto R5.
 function leaf(x,y,a,s){
  at(x,y,a,()=>{
   g.scale(s,s);
   path([[-1,0],[-5,-15,2,-23,18,-28],[20,-13,15,0,-1,0]],V(-28,0,'#e3ff72','#6bd740','#008460'),'#125c52',2.2);
   path([[0,-1],[3,-12,12,-20]],null,'#135d48',1.8);
   line(5,-11,11,-12,'#dcff9e',1.8)
  })
 }
 function citrus(){
  e(0,0,20,20,'#fffada','#bb3830',2.3);
  e(0,0,16.9,16.9,R(-7,-8,26,'#ffec6e','#ffb718','#f45b27'));
  for(let i=0;i<8;i++)at(0,0,i*pi/4+.17,()=>line(0,0,16,0,'#fff9d6',2.1));
  e(0,0,3.8,3.8,'#fff9da');
  arc(0,0,18,18,3.23,4.6,snow,1.8);
  leaf(6,-16,.46,.78);leaf(5,-16,-.87,.55)
 }
 function shampoo(){
  const red='#9e294b',dark='#07354e';
  const skin=H(-61,61,'#bf295c','#ff716d','#ffb182','#ff8474','#ff545f','#cd254c','#fa7c74');
  path([[-25,-84],[-66,-69,-63,-36,-57,-14],[-54,1,-65,9,-58,30],[-45,70,43,70,57,30],
   [65,8,54,3,57,-15],[63,-48,59,-69,25,-84],[10,-90,-10,-90,-25,-84]],skin,ink,4.8,true);
  clip(()=>{
   path([[-65,-26],[-23,-8,24,-3,65,-42],[67,13],[25,44,-27,48,-63,28]],V(-31,39,'#fff3c5','#fffdf5','#ffcb86'),red,2);
   path([[-68,-24],[-15,-4,25,-4,65,-41]],null,'#fed957',5);
   path([[-66,26],[-18,47,18,46,61,14]],null,'#ffda62',4);
   path([[-61,26],[-40,59,39,59,61,24],[63,73],[-64,75]],'#9a1d484f');
   path([[-51,32],[-39,49,12,56,35,42]],null,'#ffbaa9',3.3);
   path([[-42,-59],[-60,-36,-40,-15,-50,20]],null,'#fff8dd9c',7);
   path([[42,-59],[60,-37,38,-8,52,16]],null,'#ffc39999',3.3)
  });
  at(-3,10,-.18,citrus);
  arc(0,-62,43,23,.15,pi-.16,'#a7224355',4);
  e(0,-67,38,21,'#b52f57',red,2);
  box(-32,-94,64,33,10,H(-32,32,deep,'#55dacf',deep,dark,'#27a4ad'),ink,3.8);
  arc(0,-77,32,17,0,pi,dark,3.4);
  e(0,-93,33,20,V(-113,-72,'#78f8ea','#0698a8','#01547a'),ink,4);
  arc(0,-93,26,15,3.34,4.69,snow,3.4);
  path([[-24,-96],[-2,-102,25,-94]],null,'#015269',2.6);
  box(-11,-78,22,9,4,'#70eeee',dark,2.4);
  line(-7,-76,3,-76,snow,2);spark(-42,-53,7)
 }
 function dispenser(){
  const violet='#54357f';
  const skin=H(-60,60,'#502f8c','#ad82ed','#e1baff','#ac81fe','#834adc','#4d2e93','#9768e3');
  box(-59,-70,118,123,31,skin,ink,5);
  clip(()=>{
   box(-59,-78,118,106,32,V(-66,35,'#ffd9ff','#ba83f580','#6537b800'));
   box(-56,-39,112,83,23,'#7834d83d');
   path([[-62,30],[-29,50,37,48,62,28]],null,'#d495ff88',4.5);
   path([[-35,-22],[-13,-30,10,-30,34,-23],[42,-20,41,17,34,23],[16,39,-17,39,-35,23],[-41,14,-42,-16,-35,-22]],
    V(-23,32,'#fefaff','#eee5ff','#bfa9f3'),violet,2.8,true);
   line(-49,-21,-49,17,'#ffffffe3',5.5);line(51,-19,51,9,'#fceaff92',3);
   path([[-53,9],[-52,40,-24,42]],null,'#ffe9ffa2',3.1)
  });
  droplet(-5,5,17,V(-14,21,'#5bf8ee','#219eed','#4654bb'),violet);
  bubble(15,-9,7);bubble(19,5,4);bubble(-22,-7,3.7);
  box(-57,-76,114,49,24,R(-16,-76,79,'#fff3ff','#ce9cfd','#7139b4'),'#503c85',3);
  arc(-30,-51,19,17,3.22,4.61,snow,3.6);
  e(0,-57,34,17,'#6933ac8f');
  box(-27,-82,54,27,9,H(-27,27,...steel),ink,3.5);
  for(let i=-21;i<=21;i+=5)line(i,-73,i,-61,'#2042649e',1.8);
  e(0,-80,27,14,V(-94,-66,snow,'#bfbfea','#9263b1'),ink,3.5);
  box(-10,-110,20,33,6,H(-10,10,...steel),ink,3);
  e(0,-103,26,12,'#a2bbcc',ink,3);
  at(0,-110,.23,()=>{
   path([[17,10],[-5,18,-22,4,-58,10],[-61,21],[-78,20],[-77,-3,-69,-9,-55,-10],
    [-21,-13,-14,-21,9,-18],[30,-15,31,3,17,10]],V(-18,20,snow,'#d5e5f3','#749cbb'),ink,4,true);
   path([[-68,0],[-50,-8,-24,-4,-1,-13]],null,snow,4);
   e(-69,19,8.5,4.4,'#5c679c',ink,3);
   arc(1,-5,18,10,.29,2.66,'#89a4c4',2.8)
  });
  spark(-39,-58,7)
 }
 function softTube(){
  const pine='#07665e';
  box(-34,13,68,42,16,H(-35,34,'#0e626a','#58dcba','#168b88','#095360','#27918a'),ink,4.5);
  e(0,39,34,18,V(26,56,'#31ada2','#064860'),ink,4);
  arc(0,40,26,11,.75,2.67,'#79ece0',2.8);
  box(-10,29,20,9,4,'#83e3d8',ink,2.5);
  const skin=H(-62,62,'#006961','#30c89c','#adffd2','#69e6af','#33c592','#008967','#1cc894');
  path([[-61,-101],[-58,-48,-42,-19,-36,21],[-34,39,34,39,36,21],[42,-19,58,-48,61,-101]],skin,ink,4.4,true);
  clip(()=>{
   path([[-67,-41],[0,-36,25,-84,66,-68],[60,-4],[17,-26,-3,34,-59,6]],V(-65,8,snow,'#e5ffe2','#b1edc6'),pine,2.1);
   path([[-61,-48],[0,-44,27,-92,59,-74]],null,'#deff6c',4);
   path([[-46,7],[-13,26,18,20,45,2]],null,'#005b567d',3);
   path([[-40,15],[-11,34,20,29,38,13]],null,'#affff0',3);
   path([[-44,-86],[-43,-52,-31,-33,-28,-2]],null,'#ffffffe8',5.5);
   path([[53,-86],[50,-54,34,-31,31,-12]],null,'#dcffd889',2.8);
   leaf(-4,-6,-1.13,.97);leaf(-4,-7,.16,1.34)
  });
  box(-63,-111,126,21,5,V(-111,-90,'#e4ffe5','#92f9cc','#43bd9e'),ink,4);
  for(let i=-57;i<=57;i+=6)line(i,-106,i,-96,'#137e7d',1.8);
  line(-57,-106,56,-106,'#fff9',2.5);spark(-39,-64,6)
 }
 function flask(o){
  const pump=o.variant==='pump',tube=o.variant==='tube';
  shade(10,18,o.r*1.48,o.r*1.11,.58);
  e(5,16,o.r*(tube?.67:.96),o.r*.83,'#0e305a42');
  const lean=pump?.09:tube?-.15:.11;
  at(0,0,lean,()=>{
   const r=o.r/60,sy=.78+.22*Math.min(1.25,heightScale()/.364);
   g.scale(r,sy*o.h/180);
   if(pump)dispenser();else if(tube)softTube();else shampoo()
  })
 }
 const bottles=new Map();
 function bottle(ctx,o){
  const key=[o.variant,o.r,o.h,window.TTRCameraLab?.angle,window.TTRCameraLab?.tilted].join('/');
  let tile=bottles.get(key);
  if(!tile){
   tile=document.createElement('canvas');tile.width=448;tile.height=504;
   context(tile.getContext('2d'),()=>{g.scale(2,2);at(112,152,0,()=>flask(o))});
   bottles.set(key,tile)
  }
  ctx.drawImage(tile,o.x-112,o.y-152,224,252)
 }
 function duck(x,y){
  at(x,y,-.1,()=>{
   shade(9,65,161,78,.24);
   path([[-103,9],[-155,-26,-161,-14,-140,34],[-127,80,-99,105,-39,112],
    [62,121,118,71,99,15],[87,-30,6,-74,-103,9]],R(-34,-20,149,'#fffebe','#ffdc28','#f68715'),ink,7,true);
   path([[-103,32],[-50,32,-40,-10,5,21],[59,63,-29,101,-78,71],[-93,62,-99,52,-103,32]],
    V(10,79,'#fff674','#ffc119'),'#e89612',4);
   path([[-73,47],[-43,49,-32,23,-8,29]],null,'#fff9b3',6);
   e(37,-16,88,84,'#bd670b80');
   e(34,-35,88,87,R(8,-67,126,'#fff881','#ffdf1c','#ffab08'),ink,6);
   arc(34,-35,75,74,3.54,4.59,'#fffdb3',9);
   e(106,-59,9,15,ink);e(58,-50,13,16,ink);e(61,-56,5,6,snow);e(107,-65,3,4,snow);
   e(42,-21,16,9,'#ff9944');
   path([[76,-14],[73,22,122,44,143,4],[147,-13,110,-12,76,-14]],'#e25823',ink,5);
   path([[71,-20],[91,-42,102,-29,122,-28],[167,-28,165,-5,131,3],[103,10,75,-2,71,-20]],
    V(-33,4,'#ffb545','#ff6f1c'),ink,5);
   line(106,-22,125,-20,'#ffec9e',4);
   beads(-63,101,12,68);bubble(-110,-58,22);bubble(-74,-102,11);spark(-82,-62,9)
  })
 }
 function paste(x,y,a){
  at(x,y,a,()=>{
   const cream=[[201,2],[269,-15,254,-90,329,-67],[396,-48,324,20,390,21],[441,22,416,-31,474,-33]];
   for(const [w,k,d] of [[43,'#12506d55',8],[45,deep,0],[37,'#d7faff',0],[15,'#2fd6c7',-4],[6,snow,-11]]){
    at(0,d,0,()=>path(cream,null,k,w))
   }
   for(let j=0;j<2;j++)box(164+j*42,-27+j*7,48,54-j*14,7,V(-25,25,...steel),ink,4);
   for(let i=0;i<5;i++)line(215+i*7,-18,215+i*7,18,deep,2);
   const p=[[-257,-102],[102,-83],[145,-76,180,-36,182,-23],[182,24],[158,79,97,82],[-257,99]];
   at(10,16,0,()=>path(p,'#083c5a50',null,0,true));
   path(p,V(-100,102,'#78bbcf','#fff','#f8fbff','#87becf'),ink,7,true);
   clip(()=>{
    path([[-242,-118],[-149,-102,-38,75,163,-82],[244,-74],[221,74],[-250,105]],V(-81,103,'#60cfef','#268ce0','#13539e'));
    path([[-245,-76],[-165,-32,-39,97,159,-21],[23,125,-100,67,-240,68]],'#04cbbb');
    path([[-239,-43],[-103,66,33,56,108,5]],null,'#e1fff6',10);
    line(-212,-73,86,-57,'#ffffff95',6);
    path([[91,-78],[149,-6,89,82]],null,'#29567b',4)
   });
   box(-270,-108,38,214,5,V(-100,111,...steel),ink,5);
   for(let j=-98;j<100;j+=8)line(-264,j,-239,j,deep,2);
   spark(17,-4,36);spark(-29,-26,20);spark(-14,22,12);
   at(268,102,.46,()=>{
    box(-49,-39,98,90,17,'#174b675c');
    box(-51,-47,93,87,20,V(-47,39,'#39d8de','#2c84bd','#165995'),ink,5);
    for(let i=-35;i<36;i+=9)line(-41,i,23,i,'#12507e',3);
    e(31,-3,19,43,'#249ec8',ink,4);e(33,-3,12,30,deep,ink,3)
   })
  })
 }
 function comb(x,y,a){
  at(x,y,a,()=>{g.scale(1.095,1.02);
   for(let j=0;j<22;j++){
    const u=-278+26*j,h=133+sin(pi*j/22)*22;
    box(u+9,-58,17,h,8,'#103c5759');
    box(u,-70,16,h,8,H(u,u+17,'#952b58','#ff8487','#df3a56'),ink,3)
   }
   box(-302,-91,601,61,24,V(-91,-30,'#ffab98','#fc5059','#a51a41'),ink,6);
   line(-277,-78,267,-78,'#ffdacf',6);
   for(const u of [-302,280])box(u,-61,19,138,9,'#f15661',ink,4)
  })
 }
 function swab(x,y,a){
  at(x,y,a,()=>{
   line(-160,8,186,8,'#0e476049',25);line(-166,0,166,0,ink,23);line(-166,0,166,0,'#ffaca0',16);
   line(-139,-4,139,-4,'#ffe1cf',4);
   for(const d of [-1,1])at(d*168,0,d>0?0:pi,()=>{
    box(-40,-19,101,59,27,'#0c365852');
    box(-45,-26,101,52,25,V(-26,22,'#fff','#fffbfc','#b1cedd'),ink,4);
    for(let i=-26;i<41;i+=11)path([[i,-20],[i-16,-8,i,18]],null,'#afc6d9',2)
   })
  })
 }
 function plant(x,y){
  at(x,y,0,()=>{
   shade(12,40,204,172,.6);
   e(0,18,139,136,'#c06a3f',ink,6);
   e(0,0,144,141,V(-134,121,'#ffe5af','#ff9563'),ink,6);
   e(0,0,119,118,'#764539',ink,4);
   for(let j=0;j<3;j++)for(let i=0;i<8-j*2;i++){
    const a=i*tau/(8-2*j)+j*.34,r=179-49*j+rand()*26;
    at(0,0,a,()=>{
     path([[0,0],[34,-77,r*.76,-54,r,-12],[r*.89,31,42,75,0,0]],H(0,r,'#0b7273','#31bc7f','#c4ed61'),ink,4);
     path([[16,1],[r*.5,-12,r-19,-12]],null,'#d3fb867c',5)
    })
   }
   e(0,0,19,18,'#8bd946',ink,4)
  })
 }
 function decor(){
  plant(3342,444);
  swab(1061,675,.16);swab(1095,707,-.26);
  comb(596,2092,-.31);
  paste(2823,2029,.24);
  duck(1380,1085);
  for(const [x,y,n,r] of [[390,1838,14,79],[762,825,14,73],[3474,1377,7,67],[2537,2110,13,105],[2298,913,11,89],[408,2125,11,88]]){
   beads(x,y,n,r);bubble(x-55,y-24,28);bubble(x+51,y-36,15)
  }
  for(const [x,y] of [[2417,1037],[2969,1732],[598,1058],[999,1937],[138,1145],[3091,1676]]){
   bubble(x,y,30);bubble(x+35,y+18,15);bubble(x+51,y-29,9);spark(x-14,y-20,13)
  }
 }
 function render(c,b){
  const {w,h}=T.world;
  seed=55105;
  b.clearRect(0,0,w,h);
  context(c,()=>{
   g.clearRect(0,0,w,h);
   countertop();basin();water();
   seed=1236380925;
   decor();curbs();start();foam();brush();tap();
   seed=4208039505;
   T.puddles.forEach(puddle);T.soaps.forEach(soap);T.cotton.forEach(cotton);
   sponge(T.sponge);towel(g,T.towel);
   if(!window.TTRCameraLab?.tilted)T.bottles.forEach(o=>bottle(g,o))
  })
 }
 const ready=Promise.resolve(true);
 window.TTRBathVisuals=Object.freeze({render,waterMotion,drawBottle:bottle,drawTowel:towel,ready})
})();

window.TTRBathG41Veste = Object.freeze({ TTRBathVisuals: window.TTRBathVisuals });
Object.assign(window, prima);
})();
