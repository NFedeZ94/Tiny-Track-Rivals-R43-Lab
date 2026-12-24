/* Tiny Track Rivals — Desk Drift, mappa S3.1 (proprietario, 24/12/2026): tracciato, ripiani, passerella, cavo, anello elastico, risposta dei materiali.
 * Dentro le parentesi c'è il testo originale di `16-desk-drift-track.js` e `oggetti.js` del pacchetto «TTR-Desk-Drift-S3.1-per-Claude», con le righe
 * mandate a capo: le coordinate non si toccano. La usano solo le gare con la vista 3D. In 2D, in Carriera e online Desk Drift resta sulla mappa di
 * prima: qui i nomi globali vengono rimessi a posto, e quale mappa è in campo lo decide `TTRScrivania3D.mappa` (`70c-scrivania-3d.js`). */
(() => {
const prima = { TTRDeskTrack: window.TTRDeskTrack, TTRR45Desk: window.TTRR45Desk };

/* Desk Drift D4: entirely procedural geometry. World units match canvas and collisions. */
(()=>{'use strict';const K=window.TTRCore,W=4300,H=2550,laneHalf=126;

 // Going west from the desk, down the outside spine, then east on the bottom straight.
 const layout=Object.freeze({
  dx:450,desk:858,outer:55,edge:539,cx:340,cy:1210,
  top:150,north:762,south:1658,bottom:2270,corner:38,
  out:470,back:1950,radius:124,lip:65,outWidth:148,backWidth:144,spineWidth:158
 });
 const G=layout;
 const fixed=[[1010,470],[1350,470],[1530,570],[1510,800],[1340,980],[1320,1170],[1510,1290],[1770,1210],
  [1930,980],[2000,790],[2180,700],[2350,700],[2470,465],[2640,340],[2850,340],[3030,465],
  [3140,700],[3300,700],[3470,850],[3500,1110],[3350,1350],[3030,1370],[2820,1520],[2820,1740],[2670,1900],[2330,1950]];
 // Reference anchors are listed counter to travel. The two quarter turns are supported by the pads.
 const arc=(y,start)=>Array.from({length:5},(_,i)=>{
   const a=start+i*Math.PI/8;
   return [G.cx+G.radius*(1-Math.sin(a)),y+G.radius*Math.cos(a)];
 });
 const anchors=[[1850+G.dx,1950],[1780,1950],[1380,1950],[1050,1950],[825,1950],[655,1950],[518,1950],
  ...arc(G.back-G.radius,0),[G.cx,1768],[G.cx,1610],[G.cx,1210],[G.cx,810],[G.cx,652],
  ...arc(G.out+G.radius,Math.PI/2),[518,470],[655,470],[825,470],[1050,470],[1270,470],
  ...fixed.map(([x,y])=>[x+G.dx,y])];
 const samples=[];for(let i=0;i<anchors.length;i++){const [a,b,c,d]=[-1,0,1,2].map(j=>anchors[K.mod(i+j,anchors.length)]);for(let j=0;j<32;
   j++){const t=j/32,u=t*t,v=u*t;const f=k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(-a[k]+3*b[k]-3*c[k]+d[k])*v);
   samples.push({x:f(0),y:f(1)});}}
 const lengths=[0];for(let i=0;i<samples.length;i++)lengths.push(lengths[i]+K.distance(samples[i],samples[(i+1)%samples.length]));const length=lengths.at(-1);
 function point(p){const u=K.mod(p,1)*length;let a=0,b=samples.length;while(b-a>1){const m=(a+b)>>1;if(lengths[m]<=u)a=m;else b=m;
   }const t=(u-lengths[a])/(lengths[a+1]-lengths[a]),q=samples[a],r=samples[(a+1)%samples.length];return{x:q.x+(r.x-q.x)*t,y:q.y+(r.y-q.y)*t};}
 function tangent(p){const a=point(p-.0006),b=point(p+.0006);return Math.atan2(b.y-a.y,b.x-a.x);}
 const points=Array.from({length:640},(_,i)=>point(i/640));
 const phaseAt=(x,y)=>K.nearestTrack({x,y},points).p;
 const entry=phaseAt(G.dx+2350,700),exit=phaseAt(G.dx+3140,700),P=point(entry),Q=point(exit);
 const shortcutPoint=t=>({x:P.x+(Q.x-P.x)*K.clamp(t,0,1),y:P.y+(Q.y-P.y)*K.clamp(t,0,1)});
 const shortcutSamples=Array.from({length:81},(_,i)=>shortcutPoint(i/80));
 const shortcutLength=K.distance(P,Q),shortcutTangent=()=>Math.atan2(Q.y-P.y,Q.x-P.x);
 function shortcutNearest(c){const dx=Q.x-P.x,dy=Q.y-P.y,t=K.clamp(((c.x-P.x)*dx+(c.y-P.y)*dy)/(dx*dx+dy*dy),0,1),q=shortcutPoint(t);
   return {...q,t,p:entry+(exit-entry)*t,distance:K.distance(c,q),shortcut:true};}
 const props=[];const objects=[];
 // Rounded rectangular or cylindrical stationery; overlapping circles match silhouette.
 function prop(type,x,y,a,len,w){objects.push({type,x,y,a,len,w});const r=w/2,n=Math.max(2,Math.ceil((len-w)/r)+1);for(let i=0;i<n;
   i++){const u=(i/(n-1)-.5)*(len-w);props.push({type,x:x+Math.cos(a)*u,y:y+Math.sin(a)*u,r,solid:true});}}
 prop('desk-highlighter',G.dx+1225,690,-.7,257,58);
 prop('desk-eraser',G.dx+1635,1090,-.40,149.5,53);
 prop('desk-pencil',G.dx+2050,1450,-.19,402.5,18.5);
 prop('desk-eraser',G.dx+3220,1268,.05,149.5,53);
 // Stationery placed on the edge of the legal driving corridor; the centre stays open.
 function offset(p,side){const q=point(p),a=tangent(p);return {...q,x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,p};}

 const rDistance=(x,y)=>(1-phaseAt(x,y))*length;
 const first=rDistance(G.desk,G.out),second=rDistance(G.desk,G.back),spine=rDistance(G.cx,G.cy);
 const offsets={first,second,spine};
 const via=(x,y,side)=>offset(phaseAt(x,y),side);
 for(const [type,x,y,side,l,w] of [['desk-pencil',1380,1950,96,174,18.5],['desk-eraser',1670,470,-97,92,42]]){
  const o=via(x,y,side);
  if(!props.some(v=>K.distance(o,v)<v.r+l/2+15))prop(type,o.x,o.y,o.a+.16,l,w);
 }
 const papers=[{...via(1725,1950,-43),rx:92,ry:43},{...via(2820+G.dx,1620,48),rx:74,ry:49}];
 const clips=[],count=Math.floor(length/120);
 for(let i=1;i<count;i++){const p=i/count;if(p<.016||p>.984)continue;
  for(const side of [-1,1]){const o=offset(p,side*(laneHalf+5));
   if(o.x<G.desk+44)continue;
   if(shortcutNearest(o).distance<145||K.nearestTrack(o,points).distance<laneHalf-10||props.some(v=>K.distance(o,v)<v.r+34)||clips.some(v=>K.distance(
     o,v)<53))continue;
   const clip={...o,type:'desk-clip',r:18,solid:false};clips.push(clip);props.push(clip);
  }
 }

 // Match the visible clips on the outside of both turns to the same contact test.
 for(const turn of [0,1])for(let j=0;j<=4;j++){
  const t=(turn?Math.PI:Math.PI*.5)+j*Math.PI/8;
  const x=G.cx+G.radius+249*Math.cos(t),y=(turn?G.back-G.radius:G.out+G.radius)-249*Math.sin(t);
  const clip={x,y,p:phaseAt(x,y),a:Math.PI/2-t,type:'desk-clip',r:18,solid:false};
  clips.push(clip);props.push(clip)
 }
 // Low metal clips are traversable; detect overlap separately from hard colliders.
 function clipContact(c){if(c.onBridge||c.deskBridge||c.deskExitRamp||c.jump>0||c.tableFalling>0||c.boxTransit>0||c.done||c.eliminated||Math.abs(
   c.speed||0)<25)return null;
  let hit=null,best=Infinity;const reach=(c.width||36)*.35;
  for(const o of clips){const dx=c.x-o.x,dy=c.y-o.y,R=o.r+reach;if(Math.abs(dx)>R||Math.abs(dy)>R)continue;const d=dx*dx+dy*dy;
    if(d<=R*R&&d<best){best=d;hit=o;}}
  return hit;
 }
 function clipBump(c){const o=clipContact(c);if(!o)return 0;const r=o.r+(c.width||36)*.35,d=K.distance(c,o),w=Math.max(0,1-d/r);
   return (2+2*Math.cos(d*.55))*w*Math.min(1,Math.abs(c.speed||0)/120);}
 function paperContact(c){return papers.some(o=>{const dx=c.x-o.x,dy=c.y-o.y;
   return Math.abs(dx*Math.cos(o.a)+dy*Math.sin(o.a))<=o.rx&&Math.abs(-dx*Math.sin(o.a)+dy*Math.cos(o.a))<=o.ry;});}
 // Small movable objects are independent runtime bodies, not painted onto the desk.
 const movable=[];
 for(const [type,phase,side,r] of [['desk-eraser',phaseAt(3518,1370),70,24],['desk-eraser',phaseAt(1933,938),-72,23],['desk-sharpener',phaseAt(
   3010,1920),-66,25]]){
  const q=offset(phase,side);if(props.some(o=>K.distance(q,o)<o.r+r+18)||shortcutNearest(q).distance<220||movable.some(o=>K.distance(o,q)<o.r+r+20))continue;
  movable.push({...q,type,r,len:r*1.85,w:r*1.6,movable:true,solid:true,homeX:q.x,homeY:q.y,homeA:q.a,vx:0,vy:0,spin:0});
 }
 // A fixed sharpener occupies one side of the lane, leaving the racing line open.
 for(const [phase,side] of [[phaseAt(3890,870),-89]]){const q=offset(phase,side),r=28;
   if(props.some(o=>K.distance(q,o)<o.r+r+16)||shortcutNearest(q).distance<200||movable.some(o=>K.distance(q,o)<o.r+r+16))continue;
   const o={...q,type:'desk-sharpener',r,len:48,w:42,solid:true};objects.push(o);props.push(o);}
 const metal={type:'desk-sharpener',x:2517,y:875,a:0,r:28,len:54,w:46,solid:true};
 objects.push(metal);props.push(metal);
 const tape={type:'desk-tape',x:4034,y:1052,a:.37,r:33,len:66,w:66,mass:.32,movable:true,solid:true};
 movable.push({...tape,homeX:tape.x,homeY:tape.y,homeA:tape.a,vx:0,vy:0,spin:0});
 // Le graffette devono restare leggibili dove i nuovi oggetti attraversano il bordo.
 for(let i=clips.length-1;i>=0;i--){
  const o=clips[i];
  if(K.distance(o,metal)<62||K.distance(o,tape)<72||
    (o.x>2520&&o.x<2720&&o.y>492&&o.y<725)||
    (o.x>3675&&o.x<4040&&o.y>1080&&o.y<1510&&Math.abs(o.x-o.y-2553)<100)){
    props.splice(props.indexOf(o),1);clips.splice(i,1)
  }
 }
 const pickupPhases=[[1170,1950],[1920,850],[3570,1364],[2780,1950]].map(([x,y])=>phaseAt(x,y));

 // The directional view reverses every progress-dependent quantity exactly once.
 const reverse=p=>K.mod(-p,1),rPoint=p=>point(-p),rTangent=p=>K.mod(tangent(-p)+2*Math.PI,2*Math.PI)-Math.PI;
 const rPoints=Array.from({length:640},(_,i)=>rPoint(i/640));
 const rEntry=reverse(exit),rExit=reverse(entry),rShortcutPoint=t=>shortcutPoint(1-K.clamp(t,0,1));
 const rShortcutSamples=Array.from({length:81},(_,i)=>rShortcutPoint(i/80));
 const rShortcutTangent=()=>Math.atan2(P.y-Q.y,P.x-Q.x);
 function rShortcutNearest(c){const b=shortcutNearest(c),t=1-b.t;return {...b,t,p:rEntry+(rExit-rEntry)*t};}
 window.TTRDeskTrack=Object.freeze({id:'desk-drift',world:{w:W,h:H},laneHalf,length,layout,offsets:Object.freeze(
   offsets),anchors:[anchors[0],...anchors.slice(1).reverse()],points:rPoints,point:rPoint,tangent:rTangent,pickupPhases:pickupPhases.map(
   reverse),props,objects,clips,papers,movable,paperContact,clipContact,clipBump,entry:rEntry,exit:rExit,
    shortcutPoint:rShortcutPoint,shortcutSamples:rShortcutSamples,shortcutLength,shortcutTangent:rShortcutTangent,shortcutNearest:rShortcutNearest,
    bridgeHalf:78,gate:.02,merge:.93});
})();


/* No continuous side desk. Two small landing pads share one narrow longitudinal support. */
(()=>{'use strict';
const K=window.TTRCore,D=window.TTRDeskTrack,G=D.layout,{w:W,h:H}=D.world;
const region=Object.freeze({x:0,y:0,w:G.desk+150,h:H});
function rect(id,x,y,w,h,depth,r=0,type='table'){
  return Object.freeze({id,x:x+w/2,y:y+h/2,l:w,w:h,a:0,depth,type,r});
}
const solids=Object.freeze([
  rect('desk',G.desk,0,W-G.desk,H,48),
  rect('pad-north',G.outer,G.top,G.edge-G.outer,G.north-G.top,46,G.corner),
  rect('pad-south',G.outer,G.south,G.edge-G.outer,G.bottom-G.south,46,G.corner),
  rect('spine',G.cx-G.spineWidth/2,G.north-G.lip,G.spineWidth,G.south-G.north+G.lip*2,22,6,'plank'),
  ...[G.out,G.back].map((y,i)=>{
    const w=i?G.backWidth:G.outWidth;
    return rect(i?'ruler-b':'ruler-a',G.edge-G.lip,y-w/2,G.desk-G.edge+2*G.lip,w,10,5,'ruler');
  })
]);
// Update the recovery point independently before each crossing.
function inRegion(x,y){
 if(x>region.w||y<0||y>H)return false;
 return (x>G.edge-81&&(Math.abs(y-G.out)<235||Math.abs(y-G.back)<235))
   ||(x<G.edge+4&&y>G.north-85&&y<G.south+85);
}
function top(s,x,y){
  const u=Math.abs(x-s.x)-s.l/2,v=Math.abs(y-s.y)-s.w/2;
  if(u>0||v>0)return false;
  return Math.max(0,u+s.r)**2+Math.max(0,v+s.r)**2<=s.r*s.r;
}
function support(x,y){
  if(x>=G.desk)return x<=W&&y>=0&&y<=H;
  if(x>G.edge)return Math.abs(y-G.out)<=G.outWidth/2||Math.abs(y-G.back)<=G.backWidth/2;
  return top(solids[1],x,y)||top(solids[2],x,y)||top(solids[3],x,y)
}
function fits(c){const cs=Math.cos(c.a),sn=Math.sin(c.a),l=(c.length||45)*.38,w=(c.width||35)*.38;let n=0;
  for(const dx of [-l,l])for(const dy of [-w,w])if(support(c.x+dx*cs-dy*sn,c.y+dx*sn+dy*cs))n++;return support(c.x,c.y)&&n>=3;}
// Solids use the same XY footprint as collision support. Each box has eight 3D vertices and six faces.
function mesh(s){const cs=Math.cos(s.a),sn=Math.sin(s.a),vertices=[];for(const z of [0,-s.depth])for(
  const [x,y] of [[-s.l/2,-s.w/2],[s.l/2,-s.w/2],[s.l/2,s.w/2],[-s.l/2,s.w/2]])vertices.push({x:s.x+x*cs-y*sn,y:s.y+x*sn+y*cs,z});
  return {vertices,faces:[[0,1,2,3],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0],[4,7,6,5]]};}

function draw(g){window.TTRDeskD4.drawCrossing(g)}
const {first,second,spine}=D.offsets;
const from=first-515,to=second+130;
function plan(c,D,level){
 const p0=c.routeStableP??c.p,dist=p0*D.length;
 if(dist<from||dist>to||c.onBridge||c.jump>0||c.reverseRecovery>0)return null;
 const profile=c.profile,skill=level>=1.1?1:level>=.95?.88:.75,hard=level>=1.1;
 function guide(v,p){const speed=Math.max(0,v.speed),look=K.clamp(speed*.22+18,29,76),q=D.point(p+look/D.length),target=Math.atan2(
   q.y-v.y,q.x-v.x),vel=Math.atan2(Math.sin(v.a)*v.speed+(v.skidVY||0),Math.cos(v.a)*v.speed+(v.skidVX||0));
  const err=K.angleDiff(target,v.a),travel=K.angleDiff(target,vel);let cap=profile.max;

  // Brake before each quarter turn. No position correction or change in tyre grip.
  const s=p*D.length;
  for(const entry of [first+G.desk-G.cx-G.radius,spine+G.back-G.radius-G.cy]){
   if(s>entry+Math.PI*G.radius/2+40)continue;
   const safe=165*skill;
   cap=Math.min(cap,Math.sqrt(safe*safe+2*K.r45BrakeRate(profile)*Math.max(0,entry-s-34)));
  }
  cap=Math.min(cap,284*skill);
  cap=Math.min(cap,K.r45CurveCap(D.point,D.tangent,p,speed,profile,skill,D.length));
  const near=K.nearestTrackWindow(v,D.points,p,.025);if(near.distance>16)cap=Math.min(cap,Math.max(78,180-near.distance*2));
  return {steer:K.clamp(err*3.1+(speed>35?travel*.55:0),-1,1),pedal:speed>cap+3,brake:false,gas:true};}
 const base=guide(c,p0);if(!hard)return {...base,gas:!base.pedal};
 // Reuse a short plan for three fixed steps to keep CPU cost bounded.
 if(c.r45DeskPlan&&c.r45DeskPlan.until>(c.r45DeskTick||0)){c.r45DeskTick=(c.r45DeskTick||0)+1;return {...c.r45DeskPlan.ctl};}c.r45DeskTick=(c.r45DeskTick||0)+1;
 let best={...base,gas:!base.pedal},bestScore=-Infinity;
 for(const delta of [-.38,-.16,0,.16,.38])for(const brake of [false,true]){const first={steer:K.clamp(
   base.steer+delta,-1,1),pedal:brake,brake:false,gas:!brake};const v={...c};let p=p0,cost=0;for(let i=0;i<18;i++){let ctl=i<6?first:guide(v,p);
   ctl={...ctl,gas:!ctl.pedal};const dt=1/30,old=v.a;v.speed=K.stepDriveSpeed(v.speed,ctl,dt,profile,false);
   const turn=profile.turn*(.24+K.clamp(Math.abs(v.speed)/160,0,1)*.76)*(profile.gripFactor||1);v.a+=ctl.steer*turn*dt;
   const skid=K.r45Skid(v.skidVX,v.skidVY,old,v.a,v.speed,profile.gripFactor,profile.stabilityFactor,dt);v.skidVX=skid.x;v.skidVY=skid.y;
   v.x+=(Math.cos(v.a)*v.speed+skid.x)*dt;v.y+=(Math.sin(v.a)*v.speed+skid.y)*dt;if(!fits(v)){cost+=9000;break;
   }const near=K.nearestTrackWindow(v,D.points,p,.022);p=near.p;cost+=near.distance*.37+Math.abs(skid.slip)*6;}
  const score=(p-p0)*D.length+v.speed*.018-cost-Math.abs(delta)*2-(brake?1:0);if(score>bestScore){bestScore=score;best=first;}}
 c.r45DeskPlan={until:c.r45DeskTick+3,ctl:best};return {...best};}
window.TTRR45Desk=Object.freeze({region,solids,first,spine,second,inRegion,support,fits,mesh,draw,plan});})();

/* Desk Drift D4. Le sagome vengono campionate una volta all'avvio.
   Il disegno e le ruote usano le stesse coordinate sul piano del tavolo. */
(()=>{
'use strict';
const K=window.TTRCore,D=window.TTRDeskTrack;
const wire=[[3796,1791]],loop=[[2634,540]];
function bezier(out,b,c,d,steps=24){
 const a=out.at(-1);
 for(let i=1;i<=steps;i++){
  const t=i/steps,u=1-t;
  out.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j]))
 }
}
bezier(wire,[3776,1675],[4010,1630],[4022,1500]);
bezier(wire,[4030,1410],[3940,1370],[3856,1303]);
bezier(wire,[3760,1225],[3700,1040],[3550,1040],36);
bezier(loop,[2693,539],[2687,615],[2676,690]);
bezier(loop,[2667,770],[2563,773],[2571,691]);
bezier(loop,[2578,612],[2577,543],[2634,540]);
const paths=[wire,loop];
const patch=wire.reduce((a,b)=>Math.abs(a[0]-3930)<Math.abs(b[0]-3930)?a:b);
const segments=paths.map(path=>path.slice(1).map(([b,d],i)=>{
 const [x,y]=path[i],u=b-x,v=d-y;
 return {x,y,u,v,inv:1/(u*u+v*v)}
}));
function near(k,x,y,r){
 for(const s of segments[k]){
  let dx=x-s.x,dy=y-s.y;
  if(Math.abs(dx)>Math.abs(s.u)+r||Math.abs(dy)>Math.abs(s.v)+r)continue;
  const t=K.clamp((dx*s.u+dy*s.v)*s.inv,0,1);
  if((dx-t*s.u)**2+(dy-t*s.v)**2<r*r)return true;
 }
 return false
}
function newState(){
 return {cable:0,band:0,tape:0,rubber:0,metal:0,z:0,vz:0,latched:false,lock:0,landing:0};
}
// Il sobbalzo non attiva il salto da rampa. Le collisioni laterali e lo sterzo restano attivi.
function step(c,oldX,oldY,dt){
 const k=c.x>3500&&c.x<4075&&c.y>990&&c.y<1845?0:
         c.x>2515&&c.x<2740&&c.y>490&&c.y<804?1:-1;
 if(k<0&&!c.d4)return;
 const m=c.d4||(c.d4=newState());
 if(c.jump>0||c.onBridge||c.deskBridge||c.deskExitRamp||c.tableFalling>0||c.done||c.eliminated||
    Math.abs(c.x-oldX)+Math.abs(c.y-oldY)>45){
  m.z=m.vz=m.landing=m.lock=0;m.latched=false;return;
 }
 m.lock=Math.max(0,m.lock-dt);m.landing=Math.max(0,m.landing-dt);
 const g=2480;
 if(m.vz!==0||m.z>0){
  m.z+=dt*(m.vz-.5*g*dt);m.vz-=g*dt;
  if(m.z<=0){m.z=m.vz=0;m.landing=.105}
 }
 if(k<0){m.latched=false;return}
 const speed=Math.abs(c.speed),cs=Math.cos(c.a),sn=Math.sin(c.a);
 const axle=(c.length||52)*.28*Math.sign(c.speed||1),w=(c.width||32)*.31;
 const x=c.x+cs*axle,y=c.y+sn*axle,r=(k===0?7.5:5.7)+(m.latched?7:2);
 const touching=near(k,x-sn*w,y+cs*w,r)||near(k,x+sn*w,y-cs*w,r)||near(k,x,y,r);
 const enter=touching&&!m.latched;
 m.latched=touching;
 if(!enter||speed<38||m.lock>0||m.z>0||m.vz>0||c.respawnGrace>0)return;
 const taped=k===0&&Math.hypot(x-patch[0],y-patch[1])<=39;
 const strength=K.clamp(speed/205,.36,1.15);
 const h=(k===0?(taped?6.3:16.5):8.3)*strength;
 m.vz=Math.sqrt(2*g*h);m.lock=k===0?.285:.176;
 m[k===0?'cable':'band']++;m.taped=taped;
 c.speed*=k===0?(taped?.995:.985):.994;
}
// Applica la risposta normale del materiale, conservando la velocità tangente.
// I profili dell'auto e il punto di contatto regolano ancora l'imbardata.
function hit(c,o){
 if(o.type==='desk-tape'){
  const moved=K.resolvePropContact(c,o,{restitution:.12,maxObjectSpeed:190});
  if(moved){
   const m=c.d4||(c.d4=newState());
   if(!m.tape||Math.abs(o.spin)<.1){
    const arm=(o.x-c.x)*Math.sin(c.a)-(o.y-c.y)*Math.cos(c.a);
    o.spin=K.clamp(o.spin+arm*.14,-4,4);
   }
   m.tape++;
  }
  return moved
 }
 const cs=Math.cos(c.a),sn=Math.sin(c.a),dx=o.x-c.x,dy=o.y-c.y;
 const u=dx*cs+dy*sn,v=dy*cs-dx*sn,hl=(c.length||45)/2,hw=(c.width||28)/2;
 const a=u-K.clamp(u,-hl,hl),b=v-K.clamp(v,-hw,hw),d=Math.hypot(a,b);
 if(d>=o.r)return false;
 const soft=o.type==='desk-eraser',e=soft?.48:0;
 if(d<1e-6)return K.resolvePropContact(c,o,{fixed:true,restitution:e});
 const nx=(a*cs-b*sn)/d,ny=(a*sn+b*cs)/d;
 const vx=cs*c.speed+(c.hitVX||0)+(c.skidVX||0),vy=sn*c.speed+(c.hitVY||0)+(c.skidVY||0);
 const approach=vx*nx+vy*ny;
 const contact=K.resolvePropContact(c,o,{fixed:true,restitution:e});
 if(!contact||approach<=2)return contact;
 const rebound=soft&&approach>24?Math.min(112,approach*e):0;
 const tx=vx-nx*approach,ty=vy-ny*approach;
 c.speed=K.clamp(tx*cs+ty*sn,-112,(c.profile.max||267)*1.42);
 c.hitVX=tx-cs*c.speed-(c.skidVX||0)-nx*rebound;
 c.hitVY=ty-sn*c.speed-(c.skidVY||0)-ny*rebound;
 const m=c.d4||(c.d4=newState());
 if(approach>20){m[soft?'rubber':'metal']++;m.normalIn=approach;m.normalOut=-rebound}
 return true
}
const trials={
 cable:{x:3515,y:1366,a:.028,name:'CAVO',title:'UN SALTELLO',tip:'IL TRATTO SOTTO IL NASTRO GIALLO È PIÙ BASSO'},
 band:{x:2798,y:700,a:Math.PI,name:'ELASTICO',title:'DUE SALTELLI',tip:'PASSA SOTTO L’ANELLO PER EVITARLO'},
 tape:{x:4060,y:1242,a:-Math.PI/2,name:'NASTRO',title:'ROTOLO SPOSTATO',tip:'IL ROTOLO PUÒ FINIRE DAVANTI A CHI SEGUE'},
 rubber:{x:3662,y:1475,a:-Math.PI/2+.05,name:'GOMMA',title:'RIMBALZO',tip:'LA GOMMA RESPINGE LA MACCHININA'},
 metal:{x:2323,y:875,a:0,name:'TEMPERINO',title:'ARRESTO',tip:'DI FRONTE TI FERMI, DI LATO PUOI SFILARE'}
};
window.TTRDeskPlay=Object.freeze({wire,loop,patch,near,hit,step,trials});
})();

window.TTRDeskS31 = Object.freeze({ track: window.TTRDeskTrack, desk: window.TTRR45Desk, play: window.TTRDeskPlay,
  rules: window.TTRDeskRulesFor?.(window.TTRDeskTrack) });
Object.assign(window, prima);
delete window.TTRDeskPlay;
})();
