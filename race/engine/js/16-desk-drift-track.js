/* Desk Drift R3: entirely procedural geometry. World units match canvas and collisions. */
(()=>{'use strict';const K=window.TTRCore,W=3850,H=2550,laneHalf=126;
 const anchors=[[1850,1950],[1300,1950],[780,1950],[490,1830],[330,1560],[330,1170],[440,830],[700,570],[1010,470],[1350,470],[1530,570],[1510,800],[1340,980],[1320,1170],[1510,1290],[1770,1210],[1930,980],[2000,790],[2180,700],[2350,700],[2470,465],[2640,340],[2850,340],[3030,465],[3140,700],[3300,700],[3470,850],[3500,1110],[3350,1350],[3030,1370],[2820,1520],[2820,1740],[2670,1900],[2330,1950]];
 const samples=[];for(let i=0;i<anchors.length;i++){const [a,b,c,d]=[-1,0,1,2].map(j=>anchors[K.mod(i+j,anchors.length)]);for(let j=0;j<32;j++){const t=j/32,u=t*t,v=u*t;const f=k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(-a[k]+3*b[k]-3*c[k]+d[k])*v);samples.push({x:f(0),y:f(1)});}}
 const lengths=[0];for(let i=0;i<samples.length;i++)lengths.push(lengths[i]+K.distance(samples[i],samples[(i+1)%samples.length]));const length=lengths.at(-1);
 function point(p){const u=K.mod(p,1)*length;let a=0,b=samples.length;while(b-a>1){const m=(a+b)>>1;if(lengths[m]<=u)a=m;else b=m;}const t=(u-lengths[a])/(lengths[a+1]-lengths[a]),q=samples[a],r=samples[(a+1)%samples.length];return{x:q.x+(r.x-q.x)*t,y:q.y+(r.y-q.y)*t};}
 function tangent(p){const a=point(p-.0006),b=point(p+.0006);return Math.atan2(b.y-a.y,b.x-a.x);}
 const points=Array.from({length:640},(_,i)=>point(i/640));
 const phaseAt=(x,y)=>K.nearestTrack({x,y},points).p;
 const entry=phaseAt(2350,700),exit=phaseAt(3140,700),P=point(entry),Q=point(exit);
 const shortcutPoint=t=>({x:P.x+(Q.x-P.x)*K.clamp(t,0,1),y:P.y+(Q.y-P.y)*K.clamp(t,0,1)});
 const shortcutSamples=Array.from({length:81},(_,i)=>shortcutPoint(i/80));
 const shortcutLength=K.distance(P,Q),shortcutTangent=()=>Math.atan2(Q.y-P.y,Q.x-P.x);
 function shortcutNearest(c){const dx=Q.x-P.x,dy=Q.y-P.y,t=K.clamp(((c.x-P.x)*dx+(c.y-P.y)*dy)/(dx*dx+dy*dy),0,1),q=shortcutPoint(t);return {...q,t,p:entry+(exit-entry)*t,distance:K.distance(c,q),shortcut:true};}
 const props=[];const objects=[];
 // Rounded rectangular or cylindrical stationery; overlapping circles match silhouette.
 function prop(type,x,y,a,len,w){objects.push({type,x,y,a,len,w});const r=w/2,n=Math.max(2,Math.ceil((len-w)/r)+1);for(let i=0;i<n;i++){const u=(i/(n-1)-.5)*(len-w);props.push({type,x:x+Math.cos(a)*u,y:y+Math.sin(a)*u,r,solid:true});}}
 prop('desk-highlighter',1225,690,-.7,270,76);
 prop('desk-eraser',1635,1090,-.40,145,72);
 prop('desk-pencil',2050,1450,-.19,440,36);
 prop('desk-eraser',3290,1210,-.10,140,65);
 // Stationery placed on the edge of the legal driving corridor; the centre stays open.
 function offset(p,side){const q=point(p),a=tangent(p);return {...q,x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,p};}
 for(const [type,p,side,l,w] of [['desk-pencil',.105,93,174,26],['desk-eraser',.345,-97,82,44],['desk-highlighter',.805,94,104,39]]){
  const o=offset(p,side);if(!props.some(v=>K.distance(o,v)<v.r+l/2+15)&&shortcutNearest(o).distance>bridgeHalfValue()+80)prop(type,o.x,o.y,o.a+.16,l,w);
 }
 function bridgeHalfValue(){return 78;}
 const papers=[{...offset(.059,-43),rx:92,ry:43},{...offset(.88,48),rx:74,ry:49}];
 const clips=[],count=Math.floor(length/120);
 for(let i=1;i<count;i++){const p=i/count;if(p<.016||p>.984)continue;
  for(const side of [-1,1]){const o=offset(p,side*(laneHalf+5));
   if(shortcutNearest(o).distance<145||K.nearestTrack(o,points).distance<laneHalf-10||props.some(v=>K.distance(o,v)<v.r+34)||clips.some(v=>K.distance(o,v)<53))continue;
   const clip={...o,type:'desk-clip',r:18,solid:false};clips.push(clip);props.push(clip);
  }
 }
 // Low metal clips are traversable; detect overlap separately from hard colliders.
 function clipContact(c){if(c.onBridge||c.deskBridge||c.deskExitRamp||c.jump>0||c.tableFalling>0||c.boxTransit>0||c.done||c.eliminated||Math.abs(c.speed||0)<25)return null;
  let hit=null,best=Infinity;const reach=(c.width||36)*.35;
  for(const o of clips){const dx=c.x-o.x,dy=c.y-o.y,R=o.r+reach;if(Math.abs(dx)>R||Math.abs(dy)>R)continue;const d=dx*dx+dy*dy;if(d<=R*R&&d<best){best=d;hit=o;}}
  return hit;
 }
 function clipBump(c){const o=clipContact(c);if(!o)return 0;const r=o.r+(c.width||36)*.35,d=K.distance(c,o),w=Math.max(0,1-d/r);return (2+2*Math.cos(d*.55))*w*Math.min(1,Math.abs(c.speed||0)/120);}
 function paperContact(c){return papers.some(o=>{const dx=c.x-o.x,dy=c.y-o.y;return Math.abs(dx*Math.cos(o.a)+dy*Math.sin(o.a))<=o.rx&&Math.abs(-dx*Math.sin(o.a)+dy*Math.cos(o.a))<=o.ry;});}
 // Small movable objects are independent runtime bodies, not painted onto the desk.
 const movable=[];
 for(const [type,phase,side,r] of [['desk-eraser',.185,70,24],['desk-eraser',.416,-72,23],['desk-sharpener',.89,-66,25]]){
  const q=offset(phase,side);if(props.some(o=>K.distance(q,o)<o.r+r+18)||shortcutNearest(q).distance<220||movable.some(o=>K.distance(o,q)<o.r+r+20))continue;
  movable.push({...q,type,r,len:r*1.85,w:r*1.6,movable:true,solid:true,homeX:q.x,homeY:q.y,homeA:q.a,vx:0,vy:0,spin:0});
 }
 // A fixed sharpener occupies one side of the lane, leaving the racing line open.
 for(const [phase,side] of [[.265,89],[.755,-89]]){const q=offset(phase,side),r=28;if(props.some(o=>K.distance(q,o)<o.r+r+16)||shortcutNearest(q).distance<200||movable.some(o=>K.distance(q,o)<o.r+r+16))continue;const o={...q,type:'desk-sharpener',r,len:48,w:42,solid:true};objects.push(o);props.push(o);}
 const pickupPhases=[.10,.31,.74,.91];
 // Keep the original physical layout and object generation unchanged.
 // The directional view reverses every progress-dependent quantity exactly once.
 const reverse=p=>K.mod(-p,1),rPoint=p=>point(-p),rTangent=p=>K.mod(tangent(-p)+2*Math.PI,2*Math.PI)-Math.PI;
 const rPoints=Array.from({length:640},(_,i)=>rPoint(i/640));
 const rEntry=reverse(exit),rExit=reverse(entry),rShortcutPoint=t=>shortcutPoint(1-K.clamp(t,0,1));
 const rShortcutSamples=Array.from({length:81},(_,i)=>rShortcutPoint(i/80));
 const rShortcutTangent=()=>Math.atan2(P.y-Q.y,P.x-Q.x);
 function rShortcutNearest(c){const b=shortcutNearest(c),t=1-b.t;return {...b,t,p:rEntry+(rExit-rEntry)*t};}
 const voidRegion=o=>o.x>2680&&o.x<3200&&o.y>1220&&o.y<1800;for(const list of [props,objects,clips,papers,movable])for(let i=list.length-1;i>=0;i--)if(voidRegion(list[i]))list.splice(i,1);
 window.TTRDeskTrack=Object.freeze({id:'desk-drift',world:{w:W,h:H},laneHalf,length,anchors:[anchors[0],...anchors.slice(1).reverse()],points:rPoints,point:rPoint,tangent:rTangent,pickupPhases:pickupPhases.map(reverse),props,objects,clips,papers,movable,paperContact,clipContact,clipBump,entry:rEntry,exit:rExit,shortcutPoint:rShortcutPoint,shortcutSamples:rShortcutSamples,shortcutLength,shortcutTangent:rShortcutTangent,shortcutNearest:rShortcutNearest,bridgeHalf:78,gate:.02,merge:.93});
})();

/* World-space geometry for the actual Desk Drift main route, R45 candidate. */
(()=>{'use strict';const K=window.TTRCore;
const region=Object.freeze({x:2680,y:1220,w:520,h:580});
function rect(id,x,y,w,h,depth,type='table'){return {id,x:x+w/2,y:y+h/2,l:w,w:h,a:0,depth,type};}
function ruler(id,x,y,X,Y,w){return {id,x:(x+X)/2,y:(y+Y)/2,l:Math.hypot(X-x,Y-y),w,a:Math.atan2(Y-y,X-x),depth:8,type:'ruler'};}
const solids=Object.freeze([rect('entry-desk',2680,1694,240,106,23),ruler('ruler-a',2824,1722,2817,1521,90),rect('side-table',2734,1373,241,199,24),ruler('ruler-b',2934,1418,3111,1362,74),rect('exit-desk',3080,1220,120,290,24)].map(Object.freeze));
function inRegion(x,y){return x>=region.x&&x<=region.x+region.w&&y>=region.y&&y<=region.y+region.h;}
function top(s,x,y){const dx=x-s.x,dy=y-s.y,cs=Math.cos(s.a),sn=Math.sin(s.a);return Math.abs(dx*cs+dy*sn)<=s.l/2&&Math.abs(-dx*sn+dy*cs)<=s.w/2;}
function support(x,y){return !inRegion(x,y)||solids.some(s=>top(s,x,y));}
function fits(c){const cs=Math.cos(c.a),sn=Math.sin(c.a),l=(c.length||45)*.38,w=(c.width||35)*.38;let n=0;for(const dx of [-l,l])for(const dy of [-w,w])if(support(c.x+dx*cs-dy*sn,c.y+dx*sn+dy*cs))n++;return support(c.x,c.y)&&n>=3;}
// Solids use the same XY footprint as collision support. Each box has eight 3D vertices and six faces.
function mesh(s){const cs=Math.cos(s.a),sn=Math.sin(s.a),vertices=[];for(const z of [0,-s.depth])for(const [x,y] of [[-s.l/2,-s.w/2],[s.l/2,-s.w/2],[s.l/2,s.w/2],[-s.l/2,s.w/2]])vertices.push({x:s.x+x*cs-y*sn,y:s.y+x*sn+y*cs,z});return {vertices,faces:[[0,1,2,3],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0],[4,7,6,5]]};}
function draw(g){g.save();g.fillStyle='#242438';g.fillRect(region.x,region.y,region.w,region.h);g.beginPath();g.rect(region.x,region.y,region.w,region.h);g.clip();const project=v=>({x:v.x-v.z*.20,y:v.y-v.z*.65});function face(v,inds,color){g.beginPath();inds.forEach((i,j)=>{const p=project(v[i]);j?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y);});g.closePath();g.fillStyle=color;g.fill();g.strokeStyle='#4b3529';g.lineWidth=1;g.stroke();}
for(const s of solids){if(s.type==='table'){for(const dx of [-1,1])for(const dy of [-1,1]){const leg={...s,x:s.x+dx*(s.l/2-19),y:s.y+dy*(s.w/2-19),l:17,w:17,depth:112};let m=mesh(leg);m.vertices.forEach(v=>v.z-=s.depth);for(const i of [1,2,3,4,0])face(m.vertices,m.faces[i],'#785036');}}}
for(const s of solids){const m=mesh(s);for(const i of [1,2,3,4])face(m.vertices,m.faces[i],s.type==='ruler'?'#9a713b':'#815234');face(m.vertices,m.faces[0],s.type==='ruler'?'#edcb90':'#c89661');g.save();g.translate(s.x,s.y);g.rotate(s.a);g.strokeStyle=s.type==='ruler'?'#68502f':'#a97a4e';g.lineWidth=1.5;if(s.type==='ruler'){g.fillStyle='#68502f';g.font='10px sans-serif';for(let x=-s.l/2+8,i=0;x<s.l/2-4;x+=8,i++){const h=i%5===0?13:i%2===0?8:4;g.beginPath();g.moveTo(x,-s.w/2+3);g.lineTo(x,-s.w/2+3+h);g.stroke();if(i%5===0)g.fillText(String(i/5),x-2,-s.w/2+27);}}else for(let x=-s.l/2+8;x<s.l/2;x+=19){g.beginPath();g.moveTo(x,-s.w/2+4);g.lineTo(x+2,s.w/2-4);g.stroke();}g.restore();}g.restore();}
// Dedicated look-ahead for the two narrow supports. No position snaps or extra grip.
function plan(c,D,level){const p0=c.routeStableP??c.p;if(p0<.077||p0>.202||c.onBridge||c.jump>0||c.reverseRecovery>0)return null;
 const profile=c.profile,skill=level>=1.1?1:level>=.95?.88:.75,hard=level>=1.1;
 function guide(v,p){const speed=Math.max(0,v.speed),look=K.clamp(speed*.22+18,29,76),q=D.point(p+look/D.length),target=Math.atan2(q.y-v.y,q.x-v.x),vel=Math.atan2(Math.sin(v.a)*v.speed+(v.skidVY||0),Math.cos(v.a)*v.speed+(v.skidVX||0));
  const err=K.angleDiff(target,v.a),travel=K.angleDiff(target,vel);let cap=profile.max;
  // Braking envelope before the table's turn and before the narrower exit ruler.
  const turn=.128,curveEnd=.153;if(p<curveEnd){const distance=Math.max(0,(turn-p)*D.length-20),curve=145*skill;cap=Math.min(cap,Math.sqrt(curve*curve+2*K.r45BrakeRate(profile)*distance));}
  if(p>.105&&p<.174)cap=Math.min(cap,(p<.128?214:p<.153?145:218)*skill);
  cap=Math.min(cap,K.r45CurveCap(D.point,D.tangent,p,speed,profile,skill,D.length));
  const near=K.nearestTrackWindow(v,D.points,p,.025);if(near.distance>16)cap=Math.min(cap,Math.max(78,180-near.distance*2));
  return {steer:K.clamp(err*3.1+(speed>35?travel*.55:0),-1,1),pedal:speed>cap+3,brake:false,gas:true};}
 const base=guide(c,p0);if(!hard)return {...base,gas:!base.pedal};
 // Reuse a short plan for three fixed steps to keep CPU cost bounded.
 if(c.r45DeskPlan&&c.r45DeskPlan.until>(c.r45DeskTick||0)){c.r45DeskTick=(c.r45DeskTick||0)+1;return {...c.r45DeskPlan.ctl};}c.r45DeskTick=(c.r45DeskTick||0)+1;
 let best={...base,gas:!base.pedal},bestScore=-Infinity;
 for(const delta of [-.38,-.16,0,.16,.38])for(const brake of [false,true]){const first={steer:K.clamp(base.steer+delta,-1,1),pedal:brake,brake:false,gas:!brake};const v={...c};let p=p0,cost=0;for(let i=0;i<18;i++){let ctl=i<6?first:guide(v,p);ctl={...ctl,gas:!ctl.pedal};const dt=1/30,old=v.a;v.speed=K.stepDriveSpeed(v.speed,ctl,dt,profile,false);const turn=profile.turn*(.24+K.clamp(Math.abs(v.speed)/160,0,1)*.76)*(profile.gripFactor||1);v.a+=ctl.steer*turn*dt;const skid=K.r45Skid(v.skidVX,v.skidVY,old,v.a,v.speed,profile.gripFactor,profile.stabilityFactor,dt);v.skidVX=skid.x;v.skidVY=skid.y;v.x+=(Math.cos(v.a)*v.speed+skid.x)*dt;v.y+=(Math.sin(v.a)*v.speed+skid.y)*dt;if(!fits(v)){cost+=9000;break;}const near=K.nearestTrackWindow(v,D.points,p,.022);p=near.p;cost+=near.distance*.37+Math.abs(skid.slip)*6;}
  const score=(p-p0)*D.length+v.speed*.018-cost-Math.abs(delta)*2-(brake?1:0);if(score>bestScore){bestScore=score;best=first;}}
 c.r45DeskPlan={until:c.r45DeskTick+3,ctl:best};return {...best};}
window.TTRR45Desk=Object.freeze({region,solids,inRegion,support,fits,mesh,draw,plan});})();
