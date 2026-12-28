/* Garage Grid R8 — isolated review candidate. Track Bible 05 sequence, deterministic geometry. */
(()=>{'use strict';const K=window.TTRCore,W=3900,H=2660,laneHalf=112;
 const anchors=[[830, 2282], [1286, 2282], [1577, 2150], [1868, 2282], [2158, 2150], [2490, 2282], [2864, 2282], [3403, 2158], [3627, 1926], [3627, 1643], [3411, 1436], [3071, 1436], [2880, 1220], [3063, 1013], [3461, 1013], [3627, 805], [3569, 515], [3303, 357], [2864, 357], [2407, 357], [2075, 440], [1909, 664], [1784, 872], [1494, 872], [1303, 872], [1179, 647], [988, 440], [747, 448], [622, 656], [573, 872], [374, 872], [290, 1096], [290, 1519], [324, 1917], [498, 2175], [647, 2282]];
 const samples=[];for(let i=0;i<anchors.length;i++){const [a,b,c,d]=[-1,0,1,2].map(j=>anchors[K.mod(i+j,anchors.length)]);for(let j=0;j<32;j++){const t=j/32,u=t*t,v=u*t;const f=k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(-a[k]+3*b[k]-3*c[k]+d[k])*v);samples.push({x:f(0),y:f(1)});}}
 const lengths=[0];for(let i=0;i<samples.length;i++)lengths.push(lengths[i]+K.distance(samples[i],samples[(i+1)%samples.length]));const length=lengths.at(-1);
 function point(p){const u=K.mod(p,1)*length;let a=0,b=samples.length;while(b-a>1){const m=(a+b)>>1;if(lengths[m]<=u)a=m;else b=m;}const t=(u-lengths[a])/(lengths[a+1]-lengths[a]),q=samples[a],r=samples[(a+1)%samples.length];return{x:q.x+(r.x-q.x)*t,y:q.y+(r.y-q.y)*t};}
 function tangent(p){const a=point(p-.0006),b=point(p+.0006);return Math.atan2(b.y-a.y,b.x-a.x);}
 const points=Array.from({length:640},(_,i)=>point(i/640));const phaseAt=(x,y)=>K.nearestTrack({x,y},points).p;
 const entry=phaseAt(1494,872),exit=phaseAt(465,872),P=point(entry),Q=point(exit),shortcutLength=K.distance(P,Q),bridgeHalf=33;
 const shortcutPoint=t=>({x:P.x+(Q.x-P.x)*K.clamp(t,0,1),y:P.y+(Q.y-P.y)*K.clamp(t,0,1)}),shortcutTangent=()=>Math.atan2(Q.y-P.y,Q.x-P.x),shortcutSamples=Array.from({length:81},(_,i)=>shortcutPoint(i/80));
 function shortcutNearest(c){const dx=Q.x-P.x,dy=Q.y-P.y,t=K.clamp(((c.x-P.x)*dx+(c.y-P.y)*dy)/(dx*dx+dy*dy),0,1),q=shortcutPoint(t);return {...q,t,p:entry+(exit-entry)*t,distance:K.distance(c,q),shortcut:true};}
 const sectors=[['Pit Start',0],['Tire Snake',phaseAt(1577,2150)],['Bolt Yard',phaseAt(3403,2158)],['Service Bay',phaseAt(3071,1013)],['Tool Bench Underpass',phaseAt(2407,357)],['Cone Attack',phaseAt(1784,872)],['Jack Ramp',entry],['Power Straight',phaseAt(291,1250)],['Wrench Bend',phaseAt(500,2175)]];
 const props=[],objects=[];
 const fit=(o)=>o.x-o.r>35&&o.x+o.r<W-35&&o.y-o.r>35&&o.y+o.r<H-35&&K.nearestTrack(o,points).distance>laneHalf+o.r+16&&shortcutNearest(o).distance>bridgeHalf+o.r+20&&!props.some(p=>K.distance(o,p)<o.r+p.r+15);
 function place(type,x,y,r,a=0){const o={type:'garage-'+type,x,y,r,a,solid:true};if(!fit(o))return false;if(type==='cone')Object.assign(o,{movable:true,homeX:x,homeY:y,homeA:a,vx:0,vy:0,spin:0});props.push(o);objects.push(o);return true;}
 // Locations are fixed, validated against both route and elevated shortcut.
 const wanted=[['cabinet',1050,2450,142,0],['cabinet',2900,1650,145,.08],['tyres',1700,2425,72],['tyres',2050,1950,80],['tyres',2500,2420,88],['drum',3380,1940,66],['drum',3110,1910,66],['brake-disc',3430,715,119],['cabinet',2550,790,155],['tyres',3070,1300,78],['drum',3520,330,66],['jack',1050,1100,72],['cabinet',590,1460,145],['welder',590,1750,105],['wrench',720,1900,96,-.65],['tyres',1000,400,66],['drum',420,410,66],['tyres',2150,1300,90],['cabinet',1900,500,140],['wrench',1380,1700,96,.5],['socket-case',2380,1750,128],['drum',1100,1850,66],['tyres',450,2360,70],['cabinet',3650,2440,138]];
 for(const [type,x,y,r,a] of wanted){if(place(type,x,y,r,a))continue;for(let i=0;i<96;i++){const th=i*2.399963,rad=45+Math.floor(i/12)*65;if(place(type,x+Math.cos(th)*rad,y+Math.sin(th)*rad,r,a))break;}}
 // Cones flank the road, leaving the full width of the central racing line.
 for(const p of [.12,.15,.18,.44,.46,.64,.66,.675,.86,.89]){for(const side of [-1,1]){const q=point(p),a=tangent(p),off=laneHalf+30;place('cone',q.x-Math.sin(a)*side*off,q.y+Math.cos(a)*side*off,12,a);}}
 const bench={x:2407,y:357,a:Math.PI/2};for(const side of [-1,1])place('post',bench.x,bench.y+side*(laneHalf+45),22);
 // Service furniture: same validated circular collision contract as the existing objects.
 for(const [type,x,y,r,a] of [['workstation',1790,1190,125,0],['workstation',2440,1120,125,0],['rack',970,1490,108,0],['rack',2760,550,108,0],['partsbin',1320,1210,70,.1],['partsbin',2100,1650,75,-.1],['canister',2850,1930,50,.2],['canister',1080,340,50,-.1],['battery',2670,1490,60,0]])place(type,x,y,r,a);
 // Original V8 on rolling stand, placed in the interior service bay.
 if(!place('engine',1462,1918,120,0))throw Error('V8 placement no longer clear');
 const hazards=[];
 function hazard(kind,p,side,rx,ry){const q=point(p),a=tangent(p),o={kind,p,x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,rx,ry};if(shortcutNearest(o).distance<bridgeHalf+Math.max(rx,ry)+45||props.some(v=>K.distance(o,v)<v.r+Math.max(rx,ry)+12))return;hazards.push(Object.freeze(o));}
 hazard('grease',.265,53,61,36);hazard('grease',.51,-55,68,31);hazard('grate',.07,-26,34,28);hazard('grate',.60,38,38,28);hazard('tool',.39,48,19,29);hazard('tool',.93,-46,20,30);
 // Connect a real tipped container to the first grease puddle. The visible streak
 // also belongs to the grease surface; the pail itself stays outside the lane.
 const drumRadius=66*.77;
 const spill=hazards.find(z=>z.kind==='grease'),source={x:3776,y:2104,r:85};
 const spillAngle=Math.atan2(spill.y-source.y,spill.x-source.x);
 const spillMouth={x:source.x+Math.cos(spillAngle)*source.r*.755,y:source.y+Math.sin(spillAngle)*source.r*.755};
 const greaseTrail=place('tipped-grease-pail',source.x,source.y,source.r,spillAngle)?{from:spillMouth,to:{x:spill.x,y:spill.y},r:13}:null;

 function surfaceAt(c){if(c.onBridge||c.deskBridge||c.deskExitRamp||c.jump>0||c.tableFalling>0||c.boxTransit>0||c.done||c.eliminated)return null;for(const z of hazards){const dx=c.x-z.x,dy=c.y-z.y,u=dx*Math.cos(z.a)+dy*Math.sin(z.a),v=-dx*Math.sin(z.a)+dy*Math.cos(z.a);if((u/z.rx)**2+(v/z.ry)**2<=1)return z.kind;}if(greaseTrail&&K.segmentPointDistance(greaseTrail.from.x,greaseTrail.from.y,greaseTrail.to.x,greaseTrail.to.y,c.x,c.y)<=greaseTrail.r)return 'grease';return null;}
 // One environmental grease contract, independent of the player/CPU and power-up oil.
 function applyGrease(c,dt,level=1,time){level=K.clamp(level,0,1);if(level<=0)return;const same=Number.isFinite(time)&&c.greaseAppliedAt===time,prior=same?(c.greaseAppliedLevel||0):0;const strength=Math.max(prior,level);c.greaseAppliedAt=time;c.greaseAppliedLevel=strength;const factor=1-.28*strength;c.dynamicSlowFactor=Math.min(c.dynamicSlowTime>0?(c.dynamicSlowFactor??1):1,factor);c.dynamicSlowTime=Math.max(c.dynamicSlowTime||0,.35);c.greaseGripFactor=Math.min(c.greaseGripTime>0?(c.greaseGripFactor??1):1,1-.18*strength);c.greaseGripTime=Math.max(c.greaseGripTime||0,.35);c.speed*=Math.exp(-dt*1.65*(strength-prior));}
 function applySurface(c,dt,race,SND){const kind=surfaceAt(c),prev=c.garageSurface;c.garageSurface=kind;if(!kind)return null;if(kind==='grease'){applyGrease(c,dt,1,race.time);}else if(kind==='grate'){c.speed*=Math.exp(-dt*.22);}else if(kind==='tool'){if(kind!==prev&&Math.abs(c.speed)>75&&!(c.jumpCd>0)){c.jump=c.jumpTotal=.20;c.jumpCd=.75;c.speed*=.92;}else c.speed*=Math.exp(-dt*.55);}if(kind!==prev&&c===race.player)SND?.sfx(kind==='grease'?'greaseSurface':kind==='grate'?'slowSurface':'spoon');return kind;}
 const grit=[{p:.34,side:1,r:43},{p:.64,side:-1,r:48}].map(o=>{const q=point(o.p),a=tangent(o.p);return{x:q.x-Math.sin(a)*o.side*63,y:q.y+Math.cos(a)*o.side*63,r:o.r};});
 // Small hardware lives in the same indexed props array as Desk Drift; positions replicate via environment.m.
 const movable=[];
 for(const [p,side] of [[.205,1],[.347,-1],[.785,1]])for(let i=0;i<4;i++){
  const q=point(p+(i-1.5)*.0028),a=tangent(p+(i-1.5)*.0028),off=side*(52+(i%2)*23),r=[13,11,10,12][i],x=q.x-Math.sin(a)*off,y=q.y+Math.cos(a)*off;
  const o={type:'garage-hardware',kind:['bolt','nut','washer','bolt'][i],x,y,r,a:i*.78,homeX:x,homeY:y,homeA:i*.78,vx:0,vy:0,spin:0,solid:true,movable:true};
  if(shortcutNearest(o).distance>bridgeHalf+r+65&&props.every(v=>K.distance(o,v)>r+v.r+10)&&hazards.every(v=>K.distance(o,v)>r+Math.max(v.rx,v.ry)+12)&&movable.every(v=>K.distance(o,v)>r+v.r+6))movable.push(o);
 }
 function hitHardware(c,o,dt=1/60){
  if(c.done||c.eliminated||c.jump>0||c.onBridge||c.deskBridge||c.deskExitRamp||c.tableFalling>0||c.boxTransit>0)return false;
  if(c.physicsModern===true)return K.resolvePropContact(c,o,{maxObjectSpeed:108});
  const dx=o.x-c.x,dy=o.y-c.y,ca=Math.cos(c.a),sa=Math.sin(c.a),u=dx*ca+dy*sa,v=-dx*sa+dy*ca;
  const hx=Math.max(-((c.length||65)*.5),Math.min((c.length||65)*.5,u)),hy=Math.max(-((c.width||36)*.5),Math.min((c.width||36)*.5,v));
  if(Math.hypot(u-hx,v-hy)>o.r)return false;
  const speed=Math.abs(c.speed),d=Math.hypot(dx,dy),nx=d>.01?dx/d:ca,ny=d>.01?dy/d:sa;
  const push=Math.min(108,20+speed*.34);o.vx=(o.vx||0)*.4+nx*push;o.vy=(o.vy||0)*.4+ny*push;o.spin=K.clamp((o.spin||0)+(nx*sa-ny*ca)*4,-5,5);
  c.speed*=Math.exp(-dt*.9);return true;
 }
 const T={drawEventWheel,id:'garage-grid',world:{w:W,h:H},laneHalf,length,points,point,tangent,entry,exit,gate:.02,merge:.93,bridgeHalf,shortcutLength,shortcutPoint,shortcutTangent,shortcutSamples,shortcutNearest,props,movable,hitHardware,objects,sectors,bench,grit,hazards,greaseTrail,applyGrease,drawGreasePatch,drumDiameter:drumRadius*2,surfaceAt,applySurface,pickupPhases:[.08,.31,.88],paperContact:c=>grit.some(o=>K.distance(c,o)<o.r)};
 window.TTRGarageTrack=Object.freeze(T);
 const TAU=Math.PI*2;
 function route(g){g.beginPath();points.forEach((p,i)=>i?g.lineTo(p.x,p.y):g.moveTo(p.x,p.y));g.closePath();}
 function rr(g,x,y,w,h,r,fill,stroke='#263039',lw=3){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}}
 function ellipse(g,x,y,rx,ry,fill,stroke=null,lw=3){g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}}
 function line(g,x,y,X,Y,col,w=3){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=col;g.lineWidth=w;g.stroke();}
 function poly(g,ps,fill,stroke='#263039',lw=3){g.beginPath();ps.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke();}}
 function label(g,t,x,y,size=20,col='#e9e5d4'){g.font=`900 ${size}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(t,x,y);}
 function tyre(g,x,y,r){g.save();g.translate(x,y);ellipse(g,4,8,r,r*.73,'#111a20a0');ellipse(g,0,0,r,r*.77,'#1c2229','#11171d',4);ellipse(g,0,-r*.11,r*.88,r*.65,'#343c45','#151b20',4);for(let i=0;i<16;i++){const a=i*TAU/16;line(g,Math.cos(a)*r*.75,Math.sin(a)*r*.56-r*.11,Math.cos(a+.06)*r*.91,Math.sin(a+.06)*r*.67-r*.11,'#59626a',Math.max(2,r*.06));}ellipse(g,0,-r*.12,r*.49,r*.36,'#10181d','#59636b',4);g.strokeStyle='#8e99a2';g.lineWidth=3;g.beginPath();g.ellipse(0,-r*.11,r*.80,r*.58,0,Math.PI*1.10,Math.PI*1.87);g.stroke();g.restore();}
 // Identical amber, matte raised-edge surface for both permanent and timed patches.
 function drawGreasePatch(g,rx,ry){if(rx<=0||ry<=0)return;g.save();g.scale(rx,ry);const ps=Array.from({length:34},(_,i)=>{const a=i*TAU/34,k=.96+.025*Math.sin(i*2.1)+.015*Math.cos(i*1.2);return [k*Math.cos(a),k*Math.sin(a)];});g.save();g.translate(0,.045);poly(g,ps,'#50331f66',null);g.restore();const fill=g.createLinearGradient(0,-1,0,1);fill.addColorStop(0,'#d6a461');fill.addColorStop(.38,'#b98543');fill.addColorStop(1,'#95612d');poly(g,ps,fill,'#765024',.045);ellipse(g,-.15,-.13,.53,.26,'#d2a15b');ellipse(g,.24,.22,.35,.17,'#a36b31');g.beginPath();g.moveTo(-.70,-.19);g.quadraticCurveTo(-.14,-.47,.54,-.22);g.strokeStyle='#e3ba80';g.lineWidth=.045;g.stroke();g.restore();}
 function drawEventWheel(g,x,y,r,roll){if(window.TTRPropArt?.draw(g,'tyres',x,y,r*1.65,null,roll*.25,true))return;g.save();g.translate(x,y);g.rotate(roll*.45);tyre(g,0,0,r);g.restore();}
 function tool(g,x,y,r,rot){if(window.TTRPropArt?.draw(g,'wrench',x,y,r*1.9,null,rot,true))return;g.save();g.translate(x,y);g.rotate(rot);let L=r*1.72;rr(g,-L/2,-r*.13,L,r*.26,r*.09,'#aebac2','#3d4b56',4);ellipse(g,-L/2,0,r*.24,r*.24,'#b9c7cc','#3d4b56',4);ellipse(g,-L/2,0,r*.11,r*.11,'#4f5960');poly(g,[[L/2-r*.1,-r*.29],[L/2+r*.22,-r*.24],[L/2+r*.06,-r*.08],[L/2+r*.06,r*.08],[L/2+r*.22,r*.24],[L/2-r*.1,r*.29],[L/2-r*.25,0]],'#c7d1d5','#3d4b56',3);line(g,-L/2+r*.25,-r*.045,L/2-r*.25,-r*.045,'#f0f7f6',3);g.restore();}
 // Static miniature: genuine 3D coordinates and depth-sorted orthographic faces.
 // Mesh is built lazily, once in the renderer only; server never builds it.
 let engineMeshCache=null;
 function makeEngineMesh(){const faces=[];const add=(vs,color,edge=1.25)=>faces.push({vs,color,edge});
 const sub=(a,b)=>a.map((v,i)=>v-b[i]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l);};
 function solid(v,inds,c,edge=1.4){const center=[0,1,2].map(i=>v.reduce((s,p)=>s+p[i],0)/v.length);for(const ids of inds){let a=ids.map(i=>v[i]);let n=cross(sub(a[1],a[0]),sub(a[2],a[0]));if(dot(n,sub(center,a[0]))>0)a=a.reverse();add(a,c,edge);}}
 // Rounded cast/toy parts: bevelled rings with quarter-circle corners.
 function box(x,y,z,w,l,h,c,tilt=0){const v=[],ids=[],r=Math.min(5,w*.18,l*.18,h*.28),corner=Math.min(8,w*.26,l*.26);const rings=[[-h/2,r],[-h/2+r,0],[h/2-r,0],[h/2,r]];const n=16;
 for(const [Z,inset] of rings){const W=w/2-inset,L=l/2-inset,R=Math.max(.2,corner-inset*.65);for(let k=0;k<4;k++){const t=k*Math.PI/2;const cx=(k===0||k===3?1:-1)*(W-R),cy=(k<2?1:-1)*(L-R);for(let j=0;j<4;j++){const a=t+j*Math.PI/6;const X=cx+R*Math.cos(a),Y=cy+R*Math.sin(a);v.push([x+X*Math.cos(tilt)+Z*Math.sin(tilt),y+Y,z-X*Math.sin(tilt)+Z*Math.cos(tilt)]);}}}
 ids.push(Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i+3*n));for(let k=0;k<3;k++)for(let i=0;i<n;i++)ids.push([k*n+i,k*n+(i+1)%n,(k+1)*n+(i+1)%n,(k+1)*n+i]);solid(v,ids,c,.30);}
 function cyl(a,b,r,c,r2=r,n=14,edge=.45){const d=norm(sub(b,a)),u=norm(cross(d,Math.abs(d[2])>.9?[0,1,0]:[0,0,1])),v=cross(d,u),vs=[];for(const [p,rad] of [[a,r],[b,r2]])for(let i=0;i<n;i++){const t=i*TAU/n;vs.push(p.map((x,j)=>x+rad*(u[j]*Math.cos(t)+v[j]*Math.sin(t))));}const ids=[Array.from({length:n},(_,i)=>i),Array.from({length:n},(_,i)=>i+n)];for(let i=0;i<n;i++)ids.push([i,(i+1)%n,(i+1)%n+n,i+n]);solid(vs,ids,c,edge);}
 const tube=(ps,r,c)=>{for(let i=1;i<ps.length;i++)cyl(ps[i-1],ps[i],r,c,r,10,.3);};
 const red='#c94032',redLight='#ef7655',steel='#9ab3be',dark='#465b68',black='#26323b',silver='#dbe6e8';
 // Rolling engine stand: wide H-shaped base, four casters, tall exposed column.
 box(0,-88,9,112,13,10,red);box(-48,-19,9,13,152,10,red);box(48,-19,9,13,152,10,red);box(0,-76,9,85,13,10,red);
 for(const x of [-48,48])for(const y of [-92,52]){box(x,y,9,13,13,5,steel);cyl([x-5,y,5],[x+5,y,5],6,black);cyl([x+5,y,5],[x+6,y,5],2.2,silver);}
 box(0,-98,49,20,20,83,red);box(0,-98,91,25,25,9,redLight);
 // Triangular support braces; raised mounting shaft and plate at the rear of engine.
 tube([[0,-72,14],[0,-98,48]],5.6,redLight);tube([[-29,-88,14],[0,-98,44],[29,-88,14]],4.5,red);
 cyl([0,-112,84],[0,-47,84],9,dark);cyl([0,-110,84],[0,-86,84],13,steel);cyl([0,-52,84],[0,-47,84],22,red,22,20,1);
 for(const x of [-15,15])for(const z of [69,99]){tube([[0,-49,84],[x,-48,z]],3.4,redLight);cyl([x,-49,z],[x,-43,z],3,silver,3,8,.6);}
 // Suspended V8: sump, cast crankcase, inclined banks, ribbed valve covers.
 box(0,0,48,39,70,14,dark);box(0,0,60,50,80,11,steel);box(0,0,76,56,89,27,'#74858d');
 for(const side of [-1,1]){const tilt=-side*.34;box(side*25,0,88,30,88,27,dark,tilt);box(side*31,0,101,27,89,11,steel,tilt);box(side*35,0,111,27,83,12,'#9daeb6',tilt);box(side*35,0,118,24,77,4,'#d4dce0',tilt);
  for(const dx of [-6,6])box(side*35+dx,0,121+side*dx*.34,4.2,64,4,'#647f8d',tilt);
  for(const y of [-31,-11,11,31]){cyl([side*44,y,102],[side*48,y,103],2.6,black,2.6,8);const x=side*41; tube([[x,y,90],[side*54,y,86],[side*62,y+3,72],[side*57,y+11,62]],4.1,'#b98958');}
  tube([[side*57,-20,62],[side*57,43,62],[side*51,50,64]],6,'#936945');
  for(let y=-30;y<=30;y+=20)box(side*28,y,69,6,5,16,'#aab8bc');
 }
 // Intake manifold with raised plenum and eight distinct runner necks.
 box(0,0,104,24,70,11,'#617681');for(const side of [-1,1])for(const y of [-29,-10,10,29])tube([[side*5,y,108],[side*15,y,111],[side*23,y,105]],4.1,'#aebdc1');
 box(0,0,115,19,59,14,'#aabdc3');box(0,19,124,18,23,8,steel);cyl([0,21,128],[0,21,135],11,steel);cyl([0,21,135],[0,21,135.8],7,black);
 // Front timing cover, crank and accessory pulleys, visible from front three-quarter.
 box(0,46,77,44,9,43,dark);box(0,51,77,36,4,37,'#788d95');
 const pulleys=[[-20,91,10],[20,92,10],[0,59,15]];
 for(const [x,z,r] of pulleys){cyl([x,52,z],[x,60,z],r,black);cyl([x,60,z],[x,62,z],r*.83,steel);cyl([x,62,z],[x,63,z],r*.49,dark);cyl([x,63,z],[x,65,z],r*.20,silver);}
 tube([[-28,60,89],[-13,60,56],[0,60,44],[13,60,56],[28,60,92],[20,60,101],[-20,60,100],[-28,60,89]],2.8,'#242b31');
 // Filter and starter accents on visible side.
 cyl([-32,23,75],[-47,23,75],9,'#e6d8b3');cyl([-47,23,75],[-50,23,75],9,steel);cyl([36,32,65],[36,53,65],8,black);cyl([36,53,65],[36,56,65],7,steel);
 const yaw=.43,cy=Math.cos(yaw),sy=Math.sin(yaw),tilt=window.TTRCameraLab?.factor||.83,up=Math.sqrt(1-tilt*tilt),camera=[sy*up,cy*up,tilt];
 const proj=([x,y,z])=>{const q=sy*x+cy*y;return [cy*x-sy*y,tilt*q-up*z,up*q+tilt*z];};
 const light=norm([-0.55,-.42,.90]);const color=(hex,k)=>'#'+hex.slice(1).match(/../g).map(s=>Math.max(0,Math.min(255,Math.round(parseInt(s,16)*k))).toString(16).padStart(2,'0')).join('');
 const out=[];for(const f of faces){const n=norm(cross(sub(f.vs[1],f.vs[0]),sub(f.vs[2],f.vs[0])));if(dot(n,camera)<=.0001)continue;const ps=f.vs.map(proj);out.push({ps:ps.map(p=>p.slice(0,2)),d:ps.reduce((a,p)=>a+p[2],0)/ps.length,fill:color(f.color,.77+.31*Math.max(0,dot(n,light))+.07*Math.max(0,n[2])),edge:f.edge});}
 out.sort((a,b)=>a.d-b.d);const all=out.flatMap(f=>f.ps);const lo=[0,1].map(i=>Math.min(...all.map(p=>p[i]))),hi=[0,1].map(i=>Math.max(...all.map(p=>p[i]))),mid=lo.map((v,i)=>(v+hi[i])/2);const radius=Math.max(...all.map(p=>Math.hypot(p[0]-mid[0],p[1]-mid[1])));const factor=107/radius;
 for(const f of out)f.ps=f.ps.map(p=>p.map((v,i)=>(v-mid[i])*factor));return out;
 }
 let engineSprite=null;
 function drawEngine(g,r){if(!engineSprite){engineSprite=document.createElement('canvas');engineSprite.width=engineSprite.height=544;const c=engineSprite.getContext('2d');c.translate(272,272);c.scale(2,2);c.lineJoin='round';c.lineCap='round';const mesh=engineMeshCache??=makeEngineMesh();for(const f of mesh)poly(c,f.ps,'#273640','#273640',6);for(const f of mesh){const a=Math.abs(f.ps.reduce((v,p,i)=>{const q=f.ps[(i+1)%f.ps.length];return v+p[0]*q[1]-p[1]*q[0]},0))*.5;poly(c,f.ps,f.fill,f.ps.length>=12&&a>120?'#42545d':f.fill,f.ps.length>=12&&a>120?1.65:.8);}}g.save();g.scale(r/120,r/120);ellipse(g,7,25,82,48,'#26303945');ellipse(g,8,54,64,22,'#26303928');const inv=1/(window.TTRCameraLab?.factor||1);g.drawImage(engineSprite,-136,-136*inv,272,272*inv);g.restore();}
 function obj(g,o){let r=o.r;if(o.type==='garage-tipped-grease-pail'&&r===85&&Math.abs(o.a+2.357734790254968)<.00001&&window.TTRCircuitVisuals?.drawBakedModel?.(g,'garage-pail',o.x,o.y))return;const key={'garage-tyres':'tyres','garage-toolbox':'toolbox','garage-cabinet':'cabinet','garage-drum':'drum','garage-wrench':'wrench','garage-jack':'jack','garage-cone':'cone','garage-welder':'welder','garage-battery':'battery','garage-canister':'canister','garage-partsbin':'partsbin','garage-rack':'rack','garage-workstation':'workstation','garage-brake-disc':'brake_disc','garage-socket-case':'socket_case'}[o.type];const width=o.type==='garage-drum'?drumRadius*2:o.type==='garage-tyres'?r*1.65:o.type==='garage-cone'?r*2:o.type==='garage-wrench'?r*1.9:o.type==='garage-canister'?r*1.24:r*1.58;if(key&&window.TTRPropArt?.draw(g,key,o.x,o.y,width,null,o.type==='garage-cone'?0:o.a||0,true))return;g.save();g.translate(o.x,o.y);g.rotate(o.a||0);if(o.type!=='garage-engine')ellipse(g,7,14,r*.96,r*.72,'#26303966');switch(o.type.slice(7)){
 case 'tyres':{const count=2+Math.floor(o.x)%3;for(let i=0;i<count;i++)tyre(g,Math.sin(i*1.7)*r*.09,-i*r*.17,r*(.78+i*.025));break;}
 case 'toolbox':{const w=r*1.58,h=r*1.18;for(const x of [-w*.37,w*.37])ellipse(g,x,h*.49,12,12,'#20282b');rr(g,-w/2,-h*.5,w,h,9,'#a12d31','#592426',5);rr(g,-w/2-4,-h*.62,w+8,h*.25,6,'#ef6b48','#592426',4);for(let i=0;i<4;i++){const y=-h*.30+i*h*.20;rr(g,-w*.43,y,w*.86,h*.17,3,i%2?'#bf3d38':'#d95040','#682b2d',2);rr(g,-w*.23,y+4,w*.46,5,2,'#bcc9cc','#6b7678',1);}rr(g,-w*.20,-h*.72,w*.4,13,4,'#28333c');break;}
 case 'drum':{const w=drumRadius,top=-r*.50,base=r*.50,ry=r*.35;ellipse(g,4,base+7,w,ry,'#202b2e66');ellipse(g,0,base,w,ry,'#ac641f','#463523',4);const grad=g.createLinearGradient(-w,0,w,0);grad.addColorStop(0,'#9f591b');grad.addColorStop(.23,'#e8aa40');grad.addColorStop(.43,'#f4cc68');grad.addColorStop(.70,'#cf8627');grad.addColorStop(1,'#895021');g.beginPath();g.moveTo(-w,top);g.lineTo(w,top);g.lineTo(w,base);g.ellipse(0,base,w,ry,0,0,Math.PI);g.closePath();g.fillStyle=grad;g.fill();g.strokeStyle='#4d3626';g.lineWidth=4;g.stroke();for(const y of [-r*.20,r*.30]){g.beginPath();g.ellipse(0,y,w,ry*.52,0,0,Math.PI);g.strokeStyle='#805123';g.lineWidth=r*.13;g.stroke();g.beginPath();g.ellipse(0,y-3,w*.99,ry*.52,0,0,Math.PI);g.strokeStyle='#f1bc62';g.lineWidth=3;g.stroke();}ellipse(g,0,top,w,ry,'#f1c460','#4d3626',4);ellipse(g,0,top,w*.87,ry*.78,'#b97e30','#8a592b',2);ellipse(g,0,top,w*.77,ry*.66,'#dca34c');ellipse(g,w*.35,top-r*.08,r*.12,r*.08,'#4f5350','#f0c874',2);ellipse(g,-w*.31,top+r*.09,r*.065,r*.045,'#56534a','#f0c874',2);rr(g,-w*.51,-r*.10,w*1.02,r*.33,3,'#f8e6b3','#6c4d2b',2);label(g,'OIL',0,r*.065,r*.24,'#352b23');break;}
 case 'cabinet':{const w=r*1.58,h=r*1.04,d=r*.37,x=-w/2,y=-h*.45;for(const u of [-w*.36,w*.36]){ellipse(g,u,h*.57,r*.10,r*.09,'#182128','#0d151b',4);ellipse(g,u,h*.57,r*.047,r*.047,'#6d818a');}poly(g,[[x,y],[x+d*.62,y-d],[x+w+d*.62,y-d],[x+w,y]],'#ee8056','#4c2527',5);poly(g,[[x+w,y],[x+w+d*.62,y-d],[x+w+d*.62,y+h-d],[x+w,y+h]],'#782e30','#4c2527',5);rr(g,x,y,w,h,7,'#aa3334','#4c2527',5);for(let i=0;i<5;i++){let yy=y+8+i*h*.187;rr(g,x+9,yy,w-18,h*.165,4,i%2?'#c64739':'#d85042','#64292c',3);line(g,x+16,yy+5,x+w-16,yy+5,'#ee8b61',3);rr(g,-w*.26,yy+h*.048,w*.52,9,3,'#bccdd2','#4f5f67',2);}rr(g,x-5,y-6,w+10,12,4,'#2b333a','#172027',3);for(let i=0;i<5;i++)line(g,x+20+i*w*.17,y-d+9,x+31+i*w*.17,y-10,'#f0a075',2);label(g,'TOOLS',w*.31,y+h*.91,r*.10,'#edd9b8');break;}
 case 'brake-disc':{
 // Oversized vented brake rotor, caliper at the right, simplified toy shading.
 g.save();g.scale(r/119,r/119);const x=-12,y=-6,rx=79,ry=62;
 ellipse(g,x,y+12,rx,ry,'#657783','#34444e',5);ellipse(g,x,y,rx,ry,'#c3cfd1','#354852',5);
 ellipse(g,x,y,rx*.86,ry*.86,'#a1b2b8','#6b8289',2);
 g.strokeStyle='#e6eeeb';g.lineWidth=4;g.beginPath();g.ellipse(x,y,rx*.91,ry*.91,0,3.2,5.25);g.stroke();
 for(let i=0;i<12;i++){const t=i*TAU/12;for(const v of [.67,.80])ellipse(g,x+Math.cos(t+(v-.67)*1.5)*rx*v,y+Math.sin(t+(v-.67)*1.5)*ry*v,3.6,2.9,'#4e616a','#778990',1);}
 ellipse(g,x,y,33,26,'#5c7480','#354852',4);ellipse(g,x,y-4,30,23,'#a7b9bf','#435761',3);ellipse(g,x,y-4,13,10,'#344651','#607580',2);
 for(let i=0;i<5;i++){const t=i*TAU/5;ellipse(g,x+Math.cos(t)*21,y-4+Math.sin(t)*16,4.3,3.5,'#3a4f59','#e0e5df',1.1);}
 g.save();g.translate(54,-3);g.rotate(-.27);rr(g,-11,-40,40,86,14,'#802d2c','#4b282b',4);rr(g,-15,-49,40,83,12,'#cf4939','#4e2a2b',5);rr(g,-10,-39,27,18,6,'#ec8057','#903c32',2);rr(g,-10,10,27,18,6,'#ec8057','#903c32',2);rr(g,-18,-12,35,17,5,'#a8312e','#672e2c',3);for(const yy of [-32,21])ellipse(g,10,yy,4.2,4.2,'#c1cbd0','#4f5b60',2);g.restore();g.restore();break;}
 case 'socket-case':{
 // Open socket wrench kit: rounded case, visible hinge, moulded tray and chrome tools.
 g.save();g.scale(r/128,r/128);g.rotate(-.14);const c='#2b4759',dark='#23333e';
 rr(g,-88,-54,176,125,11,'#183448',dark,5);rr(g,-88,-66,176,125,11,'#437eaa',dark,5);
 rr(g,-80,-57,160,105,8,'#264858','#1c3543',4);rr(g,-88,-96,176,41,9,'#376f99',dark,5);
 rr(g,-78,-90,156,28,5,'#578db0','#284d64',3);for(let i=0;i<5;i++)line(g,-66+i*31,-85,-66+i*31,-68,'#78a4b8',3);
 for(const x of [-55,55])rr(g,x-12,-64,24,12,3,'#97a8b0','#354852',3);
 for(let row=0;row<2;row++)for(let i=0;i<5;i++){const x=-62+i*30,y=-37+row*29,sz=7+i*1.1;ellipse(g,x,y+4,sz,sz*.69,'#536b78','#283e4a',2);ellipse(g,x,y,sz,sz*.72,'#b9cbd0','#405661',2);ellipse(g,x,y,sz*.49,sz*.35,'#334955','#758b94',1);}
 rr(g,-65,24,104,10,4,'#a9bfc8','#3c5361',2);rr(g,-65,24,43,10,4,'#334552','#1d303b',2);ellipse(g,42,29,12,10,'#b8cbd1','#3b5360',3);ellipse(g,42,29,5,4,'#435d6a');
 for(const x of [-62,62])rr(g,x-8,52,16,12,3,'#d5b45f','#615234',2);rr(g,-25,62,50,12,5,'#223a4c','#172c39',4);rr(g,-18,62,36,5,2,'#8da7b6',null);g.restore();break;}

 case 'engine':drawEngine(g,r);break;
 case 'welder':{let w=r*1.10,h=r*1.15;rr(g,-w*.5,-h*.37,w,h*.84,7,'#33596d','#172d3b',5);poly(g,[[-w*.5,-h*.37],[-w*.29,-h*.65],[w*.70,-h*.65],[w*.5,-h*.37]],'#85a9b6','#203b49',4);poly(g,[[w*.5,-h*.37],[w*.70,-h*.65],[w*.70,h*.20],[w*.5,h*.47]],'#233d50','#172d3b',4);rr(g,-w*.39,-h*.28,w*.78,h*.29,4,'#293740','#12232e',3);ellipse(g,-w*.22,-h*.13,r*.10,r*.10,'#e4b15e','#1a2730',3);rr(g,w*.02,-h*.20,w*.28,h*.12,3,'#9dd4b3','#15242a',2);for(let i=0;i<6;i++)line(g,-w*.34,h*.10+i*5,w*.34,h*.10+i*5,'#152c38',3);g.beginPath();g.moveTo(w*.18,h*.41);g.bezierCurveTo(w*.85,h*.75,-w*.87,h*.85,-w*.68,h*.18);g.strokeStyle='#18242a';g.lineWidth=9;g.stroke();line(g,-w*.68,h*.18,-w*.72,-h*.10,'#d9a650',8);break;}
 case 'tipped-grease-pail':{
 // A compact open plastic grease tub on its side. Shaded cylindrical walls,
 // moulded rim and recessed amber contents, with outlet at +.755r.
 const l=-r*.54,w=r*.55,h=r*.43,ex=r*.205;
 ellipse(g,2,h*.67,r*.77,h*.50,'#18262b66');
 ellipse(g,l,0,ex*.78,h*.94,'#244c48','#172d31',3);
 const body=g.createLinearGradient(0,-h,0,h);body.addColorStop(0,'#83b4a1');body.addColorStop(.24,'#609b89');body.addColorStop(.52,'#397565');body.addColorStop(1,'#24463e');
 g.beginPath();g.moveTo(l,-h*.94);g.lineTo(w,-h);g.lineTo(w,h);g.lineTo(l,h*.94);g.ellipse(l,0,ex*.78,h*.94,0,Math.PI/2,Math.PI*1.5);g.closePath();g.fillStyle=body;g.fill();g.strokeStyle='#203b36';g.lineWidth=3.5;g.stroke();
 rr(g,-r*.30,-h*.72,r*.67,h*1.44,r*.06,'#e7dcb8','#3d6559',2);rr(g,-r*.30,-h*.72,r*.67,h*.31,2,'#315f53',null);label(g,'GREASE',r*.035,0,r*.145,'#293b32');line(g,-r*.18,h*.37,r*.25,h*.37,'#a77938',3);
 ellipse(g,w,0,ex,h,'#a4c7b1','#203b36',3.5);ellipse(g,w,0,ex*.81,h*.84,'#33534a','#55786a',2);ellipse(g,w+ex*.03,h*.09,ex*.65,h*.66,'#bb8036','#76501e',2);ellipse(g,w+ex*.13,h*.21,ex*.48,h*.36,'#d7a24f');
 // The thick lip of grease reaches the trail origin, not a disconnected spill.
 ellipse(g,w+ex*.70,0,ex*.31,h*.28,'#b67a31','#80511f',1.8);break;}
 case 'wrench':tool(g,0,0,r,.0);break;
 case 'jack':{rr(g,-r*.75,-r*.29,r*1.5,r*.64,10,'#bc4337','#602b29',4);poly(g,[[-r*.45,0],[r*.37,-r*.55],[r*.63,-r*.43],[r*.13,r*.22]],'#df6646','#602b29',4);ellipse(g,r*.34,-r*.5,r*.23,r*.12,'#b0bfc5','#434e56',4);line(g,-r*.42,-r*.04,-r*.76,-r*.73,'#586875',9);break;}
 case 'cone':rr(g,-r,-r*.4,r*2,r*1.2,3,'#29333b');poly(g,[[-r*.7,r*.2],[0,-r*1.4],[r*.7,r*.2]],'#ef7940','#833d24',2);line(g,-r*.40,-r*.35,r*.40,-r*.35,'#f4f1df',4);break;
 case 'workstation':{let w=r*1.65,h=r*1.02;rr(g,-w/2,-h*.25,w,h*.85,9,'#324452','#182b36',5);rr(g,-w/2,-h*.62,w,h*.62,8,'#ba8a50','#493827',5);rr(g,-w/2+9,-h*.57,w-18,h*.48,5,'#d6b17a','#8c643c',3);for(let i=0;i<5;i++)line(g,-w*.39,-h*.47+i*h*.08,w*.38,-h*.47+i*h*.08,'#ad8451',2);rr(g,-w*.38,h*.05,w*.76,h*.40,4,'#a72c2e','#542128',4);for(let i=0;i<2;i++){rr(g,-w*.31,h*.11+i*h*.17,w*.62,h*.13,3,'#cf4940','#74292c',2);line(g,-w*.12,h*.17+i*h*.17,w*.12,h*.17+i*h*.17,'#c9d6d8',4);}tool(g,-w*.20,-h*.31,r*.31,.10);rr(g,w*.18,-h*.52,w*.19,h*.32,4,'#617582','#293c49',3);ellipse(g,w*.28,-h*.39,r*.09,r*.07,'#d2dbe0','#30414a',2);break;}
 case 'rack':{let w=r*1.65,h=r*1.1;rr(g,-w/2,-h/2,w,h,5,'#324853','#19282f',5);for(let i=0;i<3;i++){let y=-h*.4+i*h*.3;rr(g,-w*.43,y,w*.86,h*.23,3,'#aab3b1','#4b5859',3);for(let j=0;j<4;j++){let x=-w*.35+j*w*.20;rr(g,x,y+4,w*.15,h*.15,3,['#d3a23c','#526e85','#af5140','#759d91'][(i+j)%4],'#34434a',2);line(g,x+4,y+7,x+w*.11,y+7,'#f0e1ac',2);}}for(let x of [-w*.48,w*.44])rr(g,x,-h*.52,w*.045,h*1.04,2,'#78909b','#26343d',2);break;}
 case 'partsbin':rr(g,-r*.78,-r*.65,r*1.56,r*1.30,7,'#315b78','#1d3448',5);rr(g,-r*.66,-r*.52,r*1.32,r*1.04,4,'#203d4b','#66899b',3);for(let i=0;i<6;i++){let x=(i%3-1)*r*.38,y=(Math.floor(i/3)-.5)*r*.50;ellipse(g,x,y,r*.16,r*.14,'#abbac0','#44565f',3);ellipse(g,x,y,r*.065,r*.06,'#27383f');}rr(g,-r*.30,r*.40,r*.60,r*.12,2,'#e6d6a2','#354b56',2);break;
 case 'canister':rr(g,-r*.62,-r*.73,r*1.24,r*1.46,r*.15,'#d95937','#7c3529',4);rr(g,-r*.38,-r*.88,r*.63,r*.26,4,'#d95937','#7c3529',4);rr(g,-r*.25,-r*.80,r*.38,r*.12,3,'#38434b',null);rr(g,r*.28,-r*.85,r*.29,r*.24,3,'#26343c');line(g,-r*.38,-r*.30,r*.38,r*.30,'#ed9060',7);line(g,-r*.38,r*.30,r*.38,-r*.30,'#ed9060',7);break;
 case 'battery':rr(g,-r*.8,-r*.53,r*1.6,r*1.06,7,'#343e4b','#182531',5);rr(g,-r*.75,-r*.61,r*1.5,r*.62,4,'#667784','#293946',4);for(let x of [-r*.48,r*.48])ellipse(g,x,-r*.39,r*.14,r*.13,x<0?'#d44c40':'#bfc9cd','#343d43',3);label(g,'12V',0,r*.15,r*.26,'#e8d79c');break;
 case 'post':rr(g,-r,-r,r*2,r*2,4,'#3f5968','#202c35',4);rr(g,-r*.8,-r*.8,r*1.6,8,2,'#8da5ae');break;
 }g.restore();}
 function drawHardware(g,o){const r=o.r;if(window.TTRPropArt?.draw(g,o.kind,o.x,o.y,r*1.80,null,o.a||0,true))return;g.save();g.translate(o.x,o.y);g.rotate(o.a||0);ellipse(g,3,4,r*.96,r*.66,'#15242c66');const hex=(x,y,rx,ry)=>Array.from({length:6},(_,i)=>[x+Math.cos(i*TAU/6)*rx,y+Math.sin(i*TAU/6)*ry]);if(o.kind==='bolt'){
 // Cylindrical shaft with helical ridges, chamfered tip and metal specular strip.
 const lo=-r*.22,hi=r*.83,rad=r*.23;
 const steel=g.createLinearGradient(0,-rad,0,rad);steel.addColorStop(0,'#526774');steel.addColorStop(.28,'#aebfc7');steel.addColorStop(.48,'#e0e7e6');steel.addColorStop(.68,'#9caeb8');steel.addColorStop(1,'#455963');
 g.beginPath();g.moveTo(lo,-rad);g.lineTo(hi-r*.11,-rad);g.lineTo(hi,-rad*.64);g.lineTo(hi,rad*.64);g.lineTo(hi-r*.11,rad);g.lineTo(lo,rad);g.closePath();g.fillStyle=steel;g.fill();g.strokeStyle='#243640';g.lineWidth=1.15;g.stroke();
 g.save();g.clip();for(let j=0;j<7;j++){const x=r*.02+j*r*.115;g.beginPath();g.moveTo(x-r*.065,-rad);g.bezierCurveTo(x-r*.02,-rad*.42,x+r*.10,rad*.28,x+r*.045,rad);g.strokeStyle='#344b58';g.lineWidth=r*.095;g.stroke();g.beginPath();g.moveTo(x-r*.015,-rad*.93);g.bezierCurveTo(x+r*.035,-rad*.40,x+r*.15,rad*.26,x+r*.09,rad*.96);g.strokeStyle='#dce6e6';g.lineWidth=r*.046;g.stroke();}g.restore();ellipse(g,hi-r*.01,0,r*.055,rad*.64,'#8d9fa8','#394b55',.65);
 // Hexagonal head: two parallel cross-sections perpendicular to the shaft.
 // The face is foreshortened; three exposed side planes supply depth and thickness.
 const section=(x,y)=>Array.from({length:6},(_,i)=>{const t=i*TAU/6+Math.PI/6;return [r*(x+.235*Math.cos(t)),r*(y+.46*Math.sin(t))];});
 const front=section(-.68,-.025),back=section(-.285,.025);
 // Dark collar under the head makes the shaft connection legible.
 poly(g,back,'#586d78','#243640',.85);
 for(let i=0;i<6;i++){const j=(i+1)%6;if((front[i][0]+front[j][0])*.5>-.68*r+.001){const shade=i===0?'#9bafb9':i===5?'#748c9a':'#4a616f';poly(g,[front[i],front[j],back[j],back[i]],shade,'#263944',.8);}}
 poly(g,front,'#c6d5da','#263944',1.05);
 const inset=front.map(([x,y])=>[-.68*r+(x+.68*r)*.79,-.025*r+(y+.025*r)*.79]);poly(g,inset,'#a8bbc4','#e5eae8',.45);
 line(g,front[3][0]+r*.04,front[3][1]+r*.035,front[4][0]+r*.04,front[4][1]+r*.04,'#f2f6ef',.65);
 }

 else if(o.kind==='nut'){poly(g,hex(0,r*.16,r*.90,r*.70),'#526774','#283b47',1.5);poly(g,hex(0,-r*.13,r*.90,r*.70),'#c6d6da','#263944',1.6);ellipse(g,0,-r*.13,r*.38,r*.31,'#273b48','#667b86',1.4);line(g,-r*.73,-r*.28,-r*.40,-r*.68,'#f4f7ed',1.4);}else{ellipse(g,0,r*.13,r*.92,r*.69,'#546875','#263944',1.6);ellipse(g,0,-r*.10,r*.92,r*.69,'#c6d6da','#263944',1.4);ellipse(g,0,-r*.10,r*.40,r*.32,'#45575d','#24343c',1.2);g.beginPath();g.ellipse(0,-r*.10,r*.71,r*.51,0,3.3,5.1);g.strokeStyle='#f5f7ed';g.lineWidth=1.6;g.stroke();}g.restore();}
 function render(g,b){g.clearRect(0,0,W,H);b.clearRect(0,0,W,H);g.fillStyle='#646d70';g.fillRect(0,0,W,H);
 // Concrete floor, warm light, expansion seams and fine speckles; deterministic.
 for(let x=0;x<W;x+=260)for(let y=0;y<H;y+=260){g.fillStyle=((x/260+y/260)%2)?'#858782':'#90928a';g.fillRect(x+2,y+2,256,256);line(g,x+3,y+3,x+255,y+3,'#b4b5a4',2);}
 let seed=91;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/4294967296;for(let i=0;i<3100;i++){let x=rng()*W,y=rng()*H;g.fillStyle=i%2?'#38444416':'#f5efcf22';g.fillRect(x,y,2+rng()*6,2+rng()*4);}
 rr(g,20,20,W-40,H-40,26,'#00000000','#38484e',22);rr(g,43,43,W-86,H-86,18,'#00000000','#bac0ad',6);
 // Border workshop skirting, alternating warning tape and light falloff. No extra colliders.
 const light=g.createRadialGradient(W*.44,H*.42,160,W*.48,H*.47,W*.74);light.addColorStop(0,'#f8e8bf19');light.addColorStop(1,'#253a4b38');g.fillStyle=light;g.fillRect(0,0,W,H);
 for(const [x,y,w] of [[140,82,680],[1520,82,540],[2940,82,680],[140,H-92,460],[3070,H-92,680]]){rr(g,x,y,w,26,4,'#35474e','#202d34',3);for(let j=0;j<w-18;j+=44)poly(g,[[x+j,y+2],[x+j+17,y+2],[x+j+31,y+24],[x+j+14,y+24]],'#e2ad48',null);}
 // Painted workshop bays, background marks, floor drains (non-interactive decor).
 for(let i=0;i<4;i++){let x=1500+i*225;rr(g,x,1120,190,370,8,'#637f81','#b8c5ae',5);}
 // Painted workshop markings on the floor, no invisible obstacles.
 for(const [x,y,w,h] of [[800,1190,410,480],[2670,540,390,320],[1490,1740,430,270]]){g.save();g.strokeStyle='#d4ccaa9c';g.lineWidth=5;g.setLineDash([28,16]);g.strokeRect(x,y,w,h);g.setLineDash([]);g.restore();}

 // FIX63: only the circular drains on the driving lane are removed; keep off-lane drainage and functional rectangular grates.
 for(const [x,y] of [[900,1350],[1480,400]]){ellipse(g,x,y,47,25,'#6a6e65','#59605a',3);for(let i=-4;i<=4;i++)line(g,x-32,y+i*4,x+32,y+i*4,'#424b49',2);}
 g.lineJoin='round';g.lineCap='round'; // FIX39: uninterrupted original concrete; existing perimeter markings remain.
 for(const ring of [[[498.33,770.0],[468.45,763.37],[445.55,759.57],[418.28,757.33],[400.94,757.64],[373.52,760.91],[363.9,763.31],[338.22,773.28],[328.44,777.88],[319.19,783.46],[297.02,801.38],[285.9,812.25],[266.66,835.19],[256.59,849.78],[242.69,873.73],[231.58,897.21],[222.74,919.56],[215.4,941.53],[208.41,966.15],[199.76,1003.63],[189.43,1063.9],[184.71,1101.36],[182.68,1123.52],[180.34,1160.63],[178.97,1198.66],[178.39,1273.16],[179.61,1346.55],[186.79,1542.32],[190.9,1701.94],[193.64,1757.69],[198.51,1815.03],[203.61,1854.32],[211.67,1898.32],[221.26,1936.4],[229.6,1962.47],[237.47,1983.24],[246.18,2003.57],[265.6,2042.19],[287.15,2078.45],[298.45,2095.57],[320.57,2126.5],[357.65,2172.98],[430.89,2255.88],[462.33,2288.1],[478.99,2303.35],[497.08,2318.38],[511.26,2329.03],[531.46,2342.55],[559.55,2358.33],[581.78,2368.61],[598.28,2375.14],[621.17,2382.81],[647.39,2389.27],[659.8,2391.34],[689.19,2393.77],[713.99,2393.33],[783.32,2387.43],[829.98,2386.01],[879.47,2387.13],[1039.44,2393.91],[1113.03,2395.65],[1168.33,2395.48],[1206.45,2394.28],[1245.7,2391.76],[1268.62,2389.47],[1308.1,2383.59],[1331.2,2378.45],[1355.48,2371.25],[1383.85,2360.62],[1420.49,2343.17],[1443.07,2330.55],[1475.23,2310.43],[1519.78,2280.84],[1543.79,2266.23],[1562.1,2257.52],[1568.59,2255.45],[1576.62,2254.31],[1583.82,2255.57],[1590.95,2258.07],[1610.89,2267.83],[1635.19,2282.66],[1712.33,2333.72],[1746.98,2353.41],[1768.74,2363.72],[1793.32,2373.13],[1803.79,2376.36],[1820.98,2380.69],[1834.67,2383.18],[1860.4,2385.77],[1886.24,2384.96],[1901.63,2383.12],[1919.02,2379.72],[1931.35,2376.52],[1957.44,2367.51],[1973.7,2360.43],[1996.19,2348.95],[2019.41,2335.24],[2094.12,2284.73],[2118.47,2269.49],[2129.04,2263.74],[2146.26,2256.51],[2152.36,2254.92],[2161.4,2254.31],[2176.84,2256.98],[2187.0,2259.98],[2210.4,2269.2],[2251.36,2289.54],[2331.64,2332.8],[2365.92,2349.46],[2385.06,2357.82],[2409.96,2367.44],[2432.3,2374.76],[2455.73,2380.98],[2476.44,2385.23],[2532.89,2393.98],[2572.31,2398.19],[2611.81,2400.84],[2653.23,2401.97],[2692.14,2401.57],[2749.61,2398.73],[2806.04,2393.76],[2879.49,2384.85],[2986.85,2368.88],[3076.49,2353.49],[3166.19,2335.86],[3238.25,2319.63],[3310.76,2300.72],[3367.67,2283.25],[3403.3,2270.54],[3422.27,2263.01],[3464.21,2243.86],[3498.33,2225.31],[3517.05,2213.82],[3534.86,2201.98],[3552.91,2188.84],[3573.48,2172.43],[3590.28,2157.68],[3606.29,2142.31],[3621.68,2126.22],[3636.47,2109.33],[3650.34,2091.98],[3663.36,2074.19],[3684.89,2040.93],[3707.16,2000.11],[3723.42,1964.93],[3731.76,1943.61],[3740.73,1915.64],[3750.03,1875.98],[3754.34,1848.8],[3757.89,1808.79],[3758.47,1786.41],[3758.06,1764.13],[3756.27,1737.23],[3750.88,1697.31],[3745.12,1669.8],[3740.61,1652.64],[3733.55,1630.25],[3725.01,1607.85],[3714.94,1585.71],[3701.22,1560.12],[3679.57,1526.13],[3663.94,1504.84],[3635.96,1471.42],[3608.38,1443.06],[3575.85,1414.2],[3554.88,1397.88],[3521.59,1375.35],[3501.95,1363.85],[3475.97,1350.63],[3452.32,1340.56],[3423.57,1331.26],[3406.25,1327.44],[3395.69,1325.67],[3370.35,1323.04],[3346.8,1322.26],[3329.06,1322.55],[3283.27,1326.0],[3194.24,1337.78],[3163.43,1341.2],[3136.89,1342.49],[3126.28,1342.16],[3117.94,1341.24],[3106.96,1338.12],[3088.64,1328.66],[3078.37,1322.2],[3057.48,1306.76],[3037.38,1289.11],[3018.79,1269.8],[3002.91,1250.11],[2990.83,1231.29],[2984.7,1217.65],[2988.54,1207.26],[2998.29,1190.46],[3012.3,1172.33],[3029.35,1154.69],[3048.24,1138.76],[3068.15,1125.34],[3088.23,1114.91],[3102.68,1109.91],[3121.53,1107.52],[3133.98,1107.14],[3162.62,1107.87],[3210.68,1111.89],[3298.65,1121.59],[3336.45,1124.94],[3376.95,1126.86],[3398.17,1126.9],[3427.8,1125.24],[3454.9,1121.64],[3472.26,1117.98],[3484.65,1114.54],[3510.25,1105.26],[3533.65,1094.37],[3556.06,1081.74],[3570.92,1072.05],[3591.38,1056.77],[3615.72,1035.21],[3632.83,1017.43],[3644.38,1003.96],[3662.85,979.44],[3675.84,959.48],[3684.74,944.14],[3697.99,918.04],[3707.3,896.53],[3715.36,874.71],[3722.26,852.47],[3728.11,829.12],[3732.62,804.74],[3734.84,787.14],[3736.6,763.44],[3737.1,735.86],[3736.4,713.89],[3732.95,674.57],[3729.88,653.06],[3725.26,628.02],[3715.97,589.74],[3709.63,568.75],[3700.54,543.19],[3691.7,521.88],[3681.43,500.41],[3669.42,478.77],[3655.71,457.62],[3645.17,443.35],[3629.96,424.86],[3614.06,407.59],[3597.47,391.39],[3580.3,376.23],[3562.63,362.07],[3544.55,348.87],[3526.02,336.55],[3503.66,323.1],[3465.56,303.23],[3445.92,294.3],[3409.82,279.99],[3366.84,266.05],[3329.52,256.4],[3308.24,252.01],[3286.45,248.44],[3261.61,245.44],[3241.16,243.66],[3203.22,241.78],[3162.58,241.33],[3107.25,242.57],[2946.36,250.79],[2878.95,252.9],[2793.67,252.15],[2598.07,247.23],[2523.7,247.01],[2468.4,248.43],[2428.35,250.74],[2372.5,256.12],[2317.62,262.76],[2261.76,271.06],[2223.81,278.0],[2182.91,287.07],[2145.86,297.09],[2106.09,310.34],[2081.96,319.92],[2045.43,337.25],[2025.29,348.58],[2004.6,362.01],[1983.91,377.8],[1964.86,394.8],[1947.55,412.55],[1931.91,430.72],[1917.78,449.0],[1893.33,485.16],[1872.64,519.9],[1838.12,581.16],[1807.96,630.01],[1789.71,666.18],[1754.99,749.28],[1744.76,769.05],[1738.21,777.79],[1735.05,779.5],[1720.08,782.25],[1695.73,783.36],[1651.03,781.29],[1546.72,770.73],[1500.65,768.1],[1476.55,768.47],[1453.24,770.23],[1431.72,772.96],[1379.23,782.14],[1362.33,784.24],[1355.84,773.46],[1344.0,748.72],[1316.29,683.17],[1300.29,648.5],[1287.98,625.07],[1275.64,604.36],[1263.66,586.61],[1211.1,514.01],[1174.31,466.73],[1149.31,437.78],[1134.85,422.41],[1115.55,403.63],[1097.45,387.86],[1083.48,376.92],[1062.42,362.48],[1038.49,349.02],[1028.82,344.42],[1004.35,334.67],[980.34,327.25],[963.11,323.05],[932.81,317.69],[909.32,315.18],[885.98,314.0],[862.66,314.08],[839.29,315.42],[815.74,318.09],[798.23,320.96],[767.64,328.03],[742.91,335.86],[717.32,346.38],[701.5,354.39],[690.01,361.16],[675.35,371.12],[664.48,379.61],[651.26,391.43],[631.33,412.7],[611.23,438.97],[598.48,458.56],[589.51,473.87],[568.57,514.71],[545.48,567.76],[525.53,617.15],[517.8,639.23],[510.96,665.37],[505.72,694.51],[503.14,715.13],[498.33,770.0]],[[428.53,967.54],[475.48,978.17],[504.56,983.47],[530.06,986.0],[565.71,984.33],[575.64,982.45],[602.0,973.86],[612.34,969.65],[622.17,964.35],[631.37,958.03],[639.85,950.77],[660.03,930.71],[666.6,922.09],[680.66,897.26],[684.9,888.43],[693.65,862.34],[696.5,851.29],[701.09,827.1],[703.81,806.0],[710.0,736.89],[713.78,711.6],[719.4,692.57],[744.4,631.1],[757.12,602.55],[770.1,577.11],[776.56,566.07],[788.99,548.44],[797.96,539.28],[806.81,534.21],[824.55,528.12],[835.18,525.68],[858.33,522.57],[882.57,521.99],[906.09,523.99],[927.53,528.47],[936.8,531.44],[950.85,538.1],[966.73,549.67],[985.17,566.86],[1004.54,588.02],[1034.04,624.64],[1063.94,665.18],[1101.1,717.54],[1107.2,727.96],[1119.65,752.92],[1153.41,832.02],[1163.41,853.79],[1174.25,874.94],[1188.14,898.14],[1198.35,912.64],[1207.0,923.34],[1219.03,936.36],[1226.02,943.24],[1233.62,949.43],[1256.71,965.81],[1266.1,970.73],[1292.03,982.09],[1319.47,989.02],[1337.59,991.57],[1355.29,992.49],[1368.14,992.36],[1385.83,991.09],[1410.92,987.72],[1463.06,978.59],[1487.63,976.2],[1499.43,976.11],[1527.92,977.88],[1614.71,986.88],[1653.13,989.96],[1694.08,991.37],[1715.91,990.98],[1739.02,989.41],[1763.8,986.09],[1790.71,980.03],[1803.52,976.02],[1828.15,966.13],[1851.14,952.87],[1865.2,942.82],[1884.43,926.13],[1901.4,907.14],[1908.83,897.56],[1923.75,875.1],[1935.47,853.87],[1944.92,834.12],[1972.49,767.38],[1984.15,741.6],[1989.78,731.08],[2017.93,685.73],[2060.96,609.78],[2076.73,584.56],[2084.54,573.35],[2100.02,554.06],[2107.69,546.05],[2122.93,533.12],[2131.37,527.53],[2152.67,516.13],[2164.61,510.8],[2190.6,501.07],[2218.65,492.62],[2248.46,485.36],[2279.51,479.12],[2311.63,473.72],[2361.33,466.86],[2428.41,459.41],[2460.38,457.09],[2493.06,455.68],[2543.43,454.87],[2594.84,455.21],[2789.44,460.11],[2880.78,460.89],[2955.59,458.59],[3114.42,450.45],[3180.44,449.36],[3226.97,451.18],[3255.68,454.16],[3282.35,458.99],[3310.36,466.24],[3324.22,470.48],[3351.35,480.25],[3377.15,491.51],[3401.77,504.45],[3413.4,511.43],[3435.19,526.47],[3454.93,542.89],[3463.88,551.52],[3479.71,569.44],[3491.81,587.07],[3502.26,607.82],[3511.42,631.85],[3515.33,644.62],[3518.81,657.86],[3524.35,685.07],[3526.35,698.72],[3528.74,725.99],[3528.89,752.11],[3526.69,775.31],[3524.57,786.15],[3517.92,809.21],[3513.65,820.56],[3503.37,842.28],[3491.1,862.08],[3477.2,879.39],[3469.75,886.99],[3454.02,899.96],[3437.27,910.0],[3429.12,913.67],[3416.6,917.14],[3395.2,918.9],[3367.38,918.44],[3319.89,914.68],[3232.49,905.04],[3192.97,901.45],[3151.46,899.28],[3111.87,899.72],[3080.07,902.78],[3051.92,908.12],[3024.26,916.48],[3001.37,925.88],[2979.72,936.49],[2959.14,948.17],[2939.49,960.83],[2920.48,974.59],[2889.34,1000.85],[2869.05,1020.79],[2853.31,1038.18],[2838.22,1056.88],[2823.99,1076.91],[2810.64,1098.71],[2798.28,1123.06],[2791.48,1139.44],[2782.7,1167.4],[2779.61,1181.86],[2776.21,1209.52],[2776.28,1219.67],[2778.2,1246.64],[2784.09,1273.04],[2788.19,1286.24],[2798.56,1311.83],[2810.23,1334.55],[2819.32,1349.78],[2832.8,1369.84],[2850.08,1392.45],[2864.53,1409.34],[2892.08,1437.95],[2908.32,1452.96],[2925.18,1467.28],[2946.3,1483.59],[2965.34,1496.83],[2985.33,1509.21],[3006.86,1520.88],[3032.52,1532.42],[3049.22,1538.34],[3062.18,1542.01],[3089.97,1547.42],[3115.68,1549.93],[3133.41,1550.48],[3161.46,1549.81],[3200.13,1546.56],[3290.55,1534.57],[3321.11,1531.35],[3347.21,1530.28],[3366.61,1531.69],[3379.65,1535.49],[3400.22,1545.3],[3421.87,1558.53],[3443.03,1574.29],[3453.43,1583.1],[3473.31,1602.02],[3482.65,1612.01],[3500.1,1633.0],[3515.33,1654.69],[3521.89,1665.53],[3532.45,1686.56],[3536.57,1697.11],[3540.18,1708.3],[3545.85,1732.39],[3549.3,1757.99],[3550.46,1784.28],[3550.19,1797.42],[3547.89,1823.39],[3543.31,1848.43],[3540.2,1860.34],[3536.56,1871.7],[3526.72,1895.4],[3513.9,1920.97],[3507.02,1933.08],[3492.23,1955.93],[3484.3,1966.68],[3467.35,1986.75],[3448.58,2005.39],[3438.65,2014.04],[3417.3,2030.37],[3394.23,2045.23],[3369.51,2058.66],[3356.86,2064.7],[3315.67,2081.17],[3270.25,2095.89],[3206.23,2113.32],[3140.25,2128.7],[3056.17,2145.7],[2971.09,2160.71],[2885.48,2173.96],[2800.68,2185.11],[2750.9,2190.03],[2718.18,2192.31],[2669.84,2193.95],[2638.17,2193.68],[2606.75,2192.23],[2575.48,2189.55],[2528.65,2183.2],[2501.33,2178.01],[2478.34,2170.98],[2465.97,2166.19],[2439.59,2154.25],[2411.37,2139.78],[2330.98,2096.46],[2296.26,2079.73],[2276.58,2071.36],[2248.88,2061.37],[2224.25,2054.42],[2197.38,2049.12],[2167.43,2046.31],[2149.7,2046.32],[2135.82,2047.26],[2106.0,2052.06],[2078.99,2059.62],[2054.77,2068.92],[2032.6,2079.41],[1997.8,2099.36],[1978.2,2112.02],[1920.85,2151.32],[1897.14,2166.03],[1878.96,2174.82],[1869.36,2177.5],[1865.01,2177.28],[1852.43,2173.25],[1832.22,2163.04],[1807.44,2147.73],[1749.02,2108.57],[1729.25,2096.1],[1694.03,2076.55],[1672.0,2066.46],[1647.15,2057.36],[1618.72,2050.17],[1604.27,2047.91],[1586.6,2046.41],[1571.31,2046.24],[1553.61,2047.34],[1540.1,2049.08],[1522.7,2052.49],[1494.18,2060.86],[1468.65,2071.26],[1446.06,2082.6],[1425.97,2094.16],[1348.96,2144.32],[1324.55,2158.61],[1301.98,2169.38],[1291.25,2173.4],[1280.87,2176.6],[1257.79,2181.17],[1213.41,2185.61],[1148.4,2187.72],[1063.59,2186.57],[887.26,2179.27],[831.08,2178.01],[771.4,2179.77],[701.69,2185.66],[693.38,2185.73],[681.27,2183.63],[661.48,2176.45],[642.66,2166.73],[624.32,2153.81],[614.81,2145.81],[605.01,2136.74],[584.68,2115.83],[538.9,2064.63],[506.94,2027.17],[487.58,2002.53],[469.93,1977.83],[454.32,1953.26],[447.27,1940.88],[435.06,1916.43],[425.33,1892.03],[421.4,1879.72],[414.67,1852.96],[409.38,1823.93],[405.37,1793.21],[402.4,1761.23],[399.45,1711.54],[394.68,1535.56],[387.53,1341.1],[386.38,1272.08],[386.57,1221.1],[388.06,1171.31],[390.08,1139.33],[393.24,1108.61],[397.81,1077.0],[403.35,1046.27],[409.97,1017.54],[417.74,992.01],[422.02,980.92],[428.53,967.54]]]){g.beginPath();ring.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.lineWidth=8;g.strokeStyle='#efc353';g.setLineDash([32,24]);g.stroke();g.setLineDash([]);}
 for(const p of [.115,.16,.275,.39,.56,.70,.94]){for(const side of [-1,1]){g.beginPath();for(let i=0;i<=20;i++){let u=p-.011+i*.0011,q=point(u),a=tangent(u),off=side*24+9*Math.sin(i*.15);i?g.lineTo(q.x-Math.sin(a)*off,q.y+Math.cos(a)*off):g.moveTo(q.x-Math.sin(a)*off,q.y+Math.cos(a)*off);}g.lineWidth=5;g.strokeStyle='#373d3c34';g.stroke();}}

 const s=point(0),a=tangent(0);g.save();g.translate(s.x,s.y);g.rotate(a);for(let i=0;i<14;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#2d3940':'#f5ead7';g.fillRect(-16+j*16,-laneHalf+i*16,16,16);}g.restore();

 for(const z of grit){g.fillStyle='#a98b4f77';for(let i=0;i<70;i++){let a=rng()*TAU,d=Math.sqrt(rng())*z.r;ellipse(g,z.x+Math.cos(a)*d,z.y+Math.sin(a)*d,2+rng()*4,1+rng()*3,'#8c6c42aa');}}
 if(greaseTrail){const {from:f,to:t,r}=greaseTrail,ang=Math.atan2(t.y-f.y,t.x-f.x),d=K.distance(f,t);g.save();g.translate(f.x,f.y);g.rotate(ang);const a=[];for(let i=0;i<=12;i++)a.push([i*d/12,-r*(.78+.14*Math.sin(i*2))]);for(let i=12;i>=0;i--)a.push([i*d/12,r*(.78+.14*Math.cos(i*3))]);const fill=g.createLinearGradient(0,-r,0,r);fill.addColorStop(0,'#c38d44');fill.addColorStop(.48,'#d5a35b');fill.addColorStop(1,'#95642f');poly(g,a,fill,'#794d25',2);g.beginPath();g.moveTo(2,-r*.13);g.quadraticCurveTo(d*.46,-r*.48,d*.90,-r*.30);g.strokeStyle='#e1b979';g.lineWidth=3;g.stroke();g.restore();}
 for(const z of hazards){g.save();g.translate(z.x,z.y);g.rotate(z.a);if(z.kind==='grease'){drawGreasePatch(g,z.rx,z.ry);}else if(z.kind==='grate'){rr(g,-z.rx,-z.ry,z.rx*2,z.ry*2,5,'#79868a','#39464d',4);for(let j=-4;j<=4;j++)rr(g,-z.rx+7,j*z.ry/5-2,z.rx*2-14,4,2,'#26373e',null);for(let x of [-z.rx+6,z.rx-6])for(let y of [-z.ry+6,z.ry-6])ellipse(g,x,y,2.5,2.5,'#d1dbd9');}else{tool(g,0,0,z.ry*.82,Math.PI/2);}
 g.restore();}
 for(const o of objects)if(!o.movable&&(!window.TTRCameraLab?.tilted||!isCameraTall(o)))obj(g,o);
 // Tool bench: solid legs outside the racing lane, work surface across the lane.
 // Only the transverse beams are opaque; a translucent top keeps the race readable.
 g.save();g.translate(bench.x,bench.y);g.fillStyle='#17232a75';g.fillRect(-92,-170,184,340);g.restore();
 b.save();b.translate(bench.x,bench.y);rr(b,-76,-170,152,340,9,'#71563e38','#3e2e25',7);for(let i=0;i<4;i++){let y=-170+i*108;rr(b,-78,y,156,15,3,'#9e7349','#503c30',3);}rr(b,-76,-170,22,340,5,'#a27a4d','#563e2d',4);rr(b,54,-170,22,340,5,'#8e6039','#563e2d',4);for(const y of [-148,148]){rr(b,-78,y-13,156,26,4,'#c28e59','#694a32',3);}rr(b,-70,-162,140,52,5,'#b6834f','#5d422c',4);for(let i=0;i<5;i++)line(b,-58+i*25,-157,-58+i*25,-118,'#d5a86d',3);tool(b,-40,-130,38,.2);rr(b,23,-156,33,26,4,'#6e8089','#2b424e',3);rr(b,-70,110,140,52,5,'#b6834f','#5d422c',4);rr(b,-57,120,54,31,4,'#a63c36','#652e2d',3);for(let i=0;i<3;i++)ellipse(b,14+i*18,135,6,6,'#b8c6c9','#59676c',2);for(const x of [-60,60])for(const y of [-148,148])ellipse(b,x,y,4,4,'#c7cfd0','#5b4939',2);for(const y of [-164,111]){rr(b,-78,y,156,16,3,'#66432d','#372b24',3);line(b,-70,y+3,70,y+3,'#dfb57c',3);}b.restore();
 // Hydraulic jack ramp, textured steel surface and yellow/black approach plates.
 const deckStart=shortcutSamples.findIndex((q,i)=>i>0&&K.nearestTrack(q,points).distance>=laneHalf-3),deckEnd=shortcutSamples.findLastIndex((q,i)=>i<shortcutSamples.length-1&&K.nearestTrack(q,points).distance>=laneHalf-3);const deckFirst=deckStart>=0?deckStart:0,deckLast=deckEnd>deckFirst?deckEnd:shortcutSamples.length-1;const deckSamples=shortcutSamples.slice(deckFirst,deckLast+1);const deckOrigin=deckSamples[0];
 if(Math.abs(K.distance(deckOrigin,deckSamples.at(-1))-462.7516829970011)<.01&&bridgeHalf===33&&Math.abs(shortcutTangent()+3.138826383672814)<.00001&&window.TTRCircuitVisuals?.drawBakedModel?.(b,'garage-bridge',deckOrigin.x,deckOrigin.y))return;
 window.TTRRampDepth.paint(b,deckSamples,bridgeHalf,62,.14,.14,['#536b79','#405762','#293c45','#8da2ab']);
 b.save();b.translate(deckOrigin.x,deckOrigin.y);b.rotate(shortcutTangent());let L=K.distance(deckOrigin,deckSamples.at(-1)),h=bridgeHalf;rr(b,8,-h+15,L,2*h,8,'#26303960',null);for(const x of [L*.24,L*.54,L*.77]){for(const side of [-1,1]){rr(b,x-50,side*(h+18)-9,100,18,5,'#a43c34','#512e2c',4);line(b,x-38,side*(h+18),x+38,side*(h+3),'#df6e49',8);ellipse(b,x-38,side*(h+18),8,8,'#bdc7c8','#4e5559',2);}}rr(b,0,-h,L,2*h,8,'#637581','#273b46',5);const grad=b.createLinearGradient(0,-h,0,h);grad.addColorStop(0,'#788a94');grad.addColorStop(.48,'#c6d1d3');grad.addColorStop(1,'#75848b');rr(b,3,-h+9,L-6,2*h-18,3,grad,'#465761',3);for(let x=25;x<L-24;x+=29){line(b,x,-h+13,x+8,-h+23,'#e2e7df',3);line(b,x,h-23,x+8,h-13,'#e2e7df',3);}for(const x of [0,L*.86]){rr(b,x,-h,L*.14,h*2,3,'#e6b84a','#4b4640',3);for(let j=0;j<6;j++)line(b,x+j*L*.023,-h,x+j*L*.023+9,h,'#3c4548',5);}for(let x=L*.18;x<L*.82;x+=70){line(b,x,-h+31,x+18,-h+36,'#4b5b62',3);line(b,x,h-31,x+18,h-36,'#4b5b62',3);}for(let x=L*.16;x<L*.85;x+=100){rr(b,x,-h-8,22,9,2,'#a43b35','#5e302b',2);rr(b,x,h,22,9,2,'#a43b35','#5e302b',2);}for(const x of [L*.28,L*.63]){for(const side of [-1,1]){const y=side*(h+12);rr(b,x-45,y-9,90,18,6,'#9f3431','#40282b',4);line(b,x-34,y,x+24,y,'#e86b4e',7);ellipse(b,x+24,y,12,9,'#b8c8cd','#46545e',3);line(b,x+24,y,x+42,y-side*8,'#bfcdd0',5);}}b.restore();
 }
 function isCameraTall(o){return ['garage-cabinet','garage-drum','garage-engine','garage-rack','garage-workstation','garage-tyres'].includes(o.type);}
 window.TTRGarageVisuals=Object.freeze({render,drawHardware,isCameraTall,drawCameraObject:obj,get ready(){return window.TTRCircuitVisuals?.prepareModels?.('garage')?.then(()=>true)??Promise.resolve(true);}});
})();

/* Chat Garage V2.2: original kit base/tracciato/pista, followed by authority bridge. */
(()=>{
'use strict';
// Misure e funzioni comuni. Una unità = lunghezza di Scatto GT = 45 pixel del gioco.
// Assi: x verso destra, z verso chi guarda, h (o y) verso l'alto.
const PX = 45, DT = 1 / 60, GRAVITA = 24;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const mod = (a, n) => ((a % n) + n) % n;
const adiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
// Caso ripetibile: stesso seme, stessa gara. Nella fisica non si usa mai Math.random.
const generatore = seme => { let s = seme >>> 0; return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; }; };
// Da pochi nodi [x, z, mezzaCorsia] a molti punti equidistanti con direzione, normale e curvatura.

function campiona(nodi, { punti = 1400, chiuso = true } = {}) {
 const M = nodi.length, tratti = chiuso ? M : M - 1;
 const nodo = (i, k) => nodi[chiuso ? mod(i, M) : clamp(i, 0, M - 1)][k];
 const curva = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
 const valore = (f, k) => { const i = Math.floor(f), t = f - i; return curva(nodo(i - 1, k), nodo(i, k), nodo(i + 1, k), nodo(i + 2, k), t); };
 const fini = [];
 for (let i = 0; i < tratti; i++) for (let k = 0; k < 12; k++) { const f = i + k / 12; fini.push({ f, x: valore(f, 0), z: valore(f, 1), w: valore(f, 2) }); }
 if (!chiuso) fini.push({ f: tratti, x: nodi[M - 1][0], z: nodi[M - 1][1], w: nodi[M - 1][2] });
 const F = fini.length, cum = [0], ultimo = chiuso ? F : F - 1;
 for (let i = 1; i <= ultimo; i++) { const a = fini[i - 1], b = fini[i % F]; cum.push(cum[i - 1] + Math.hypot(b.x - a.x, b.z - a.z)); }
 const LUNG = cum.at(-1), N = punti, P = [];
 let j = 0;
 for (let i = 0; i < N; i++) {
  const s = chiuso ? LUNG * i / N : LUNG * i / (N - 1);
  while (j < ultimo - 1 && cum[j + 1] < s) j++;
  const a = fini[j], b = fini[(j + 1) % F], t = (s - cum[j]) / (cum[j + 1] - cum[j]);
  P.push({ s, i, f: lerp(a.f, j + 1 === F ? M : b.f, t), x: lerp(a.x, b.x, t), z: lerp(a.z, b.z, t), w: lerp(a.w, b.w, t) });
 }
 const vicino = i => P[chiuso ? mod(i, N) : clamp(i, 0, N - 1)], passo = LUNG / (chiuso ? N : N - 1);
 for (const p of P) { const a = vicino(p.i - 2), b = vicino(p.i + 2); p.a = Math.atan2(b.z - a.z, b.x - a.x); p.nx = -Math.sin(p.a); p.nz = Math.cos(p.a); }
 for (const p of P) p.k = adiff(vicino(p.i + 6).a, vicino(p.i - 6).a) / (12 * passo);
 const sDi = f => { let lo = 0, hi = N - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (P[m].f < f) lo = m + 1; else hi = m; } return P[lo].s; };
 const iDi = f => chiuso ? Math.round(sDi(f) / LUNG * N) % N : Math.round(sDi(f) / passo);
 return { P, N, M, LUNG, passo, chiuso, sDi, iDi };
}

// Punto del percorso più vicino, cercato attorno a dov'era l'auto. off > 0 = a destra della marcia.
function vicino(T, x, z, i, finestra = 26) {
 const { P, N, chiuso } = T;
 let d0 = 1e9, bi = i;
 for (let k = -finestra; k <= finestra; k++) {
  const j = chiuso ? mod(i + k, N) : clamp(i + k, 0, N - 1), p = P[j], d = (p.x - x) ** 2 + (p.z - z) ** 2;
  if (d < d0) { d0 = d; bi = j; }
 }
 const p = P[bi], X = x - p.x, Z = z - p.z;
 return { i: bi, p, lon: X * Math.cos(p.a) + Z * Math.sin(p.a), off: X * p.nx + Z * p.nz };
}
// Le 42 coordinate provengono dal circuito 05 del kit. Unità di Scatto GT.

const NODI = [
 [18.44,50.71,2.49],[24.45,50.92,2.49],[30.34,50.1,2.49],[35.73,47.87,2.49],[41.01,50.66,2.49],
 [46.34,48.21,2.49],[51.96,49.3,2.49],[57.64,51.01,2.49],[63.63,50.71,2.49],[69.56,49.71,2.49],
 [75.33,48.08,2.49],[79.84,44.27,2.49],[81.14,38.53,2.49],[78.25,33.42,2.49],[72.71,31.82,2.49],
 [66.95,31.18,2.49],[64.15,26.28,2.49],[68.46,22.4,2.49],[74.44,22.7,2.49],[79.58,20.32,2.49],
 [80.55,14.55,2.49],[77.42,9.63,2.49],[71.79,7.72,2.49],[65.79,7.87,2.49],[59.79,7.85,2.49],
 [53.78,7.91,2.49],[47.88,8.97,2.49],[43.54,12.85,2.49],[40.81,18.19,2.49],[35.37,19.55,2.49],
 [29.42,19.62,2.49],[26.35,14.6,2.49],[22.46,10.06,2.49],[16.69,9.91,2.49],[13.69,14.98,2.49],
 [11.34,19.53,2.49],[6.92,21.86,2.49],[6.27,27.82,2.49],[6.45,33.82,2.49],[6.68,39.82,2.49],
 [8.65,45.42,2.49],[12.67,49.85,2.49],
];
const T=campiona(NODI,{punti:1680}),{N,P,passo}=T;
const B=campiona([
 [35.37,19.55,1.63],[32.5,19.83,1.62],[29.2,19.96,1.58],[26.5,20,1.52],
 [22,20,1.52],[17,20,1.52],[13.2,20,1.57],[11.3,20.08,1.68],[9.3,20.75,1.83],[8.20,21.29,1.91]
],{chiuso:false,punti:220});
const settori=[
 [0,'BANCHI V8'],[5.2,'MOLLE'],[9.4,'GOMMISTA'],[12.6,'COMPRESSORE'],[16.6,'BUSSOLE'],
 [21.2,'SOTTO IL BANCO'],[26.2,'CRIC'],[30,'UTENSILI'],[35.7,'GRASSO'],[38.5,'BOX']
];
const zone=settori.map(([da,nome],i)=>({nome,da,bordo:'libero',vista:[50,22.7,31.8]}));
function zona(f) {
 let n=zone.length-1;while(n>0&&zone[n].da>f)n--;
 // Lo sguardo sale sul rettilineo per mostrare anche le auto sulla corsia vicina al ripiano.
 if(f>21.8&&f<27.55){
  const k=smooth((f-21.8)/2.02)*smooth((27.55-f)/1.97);
  return {...zone[n],vista:[50+3*k,22.7-.55*k,31.8]};
 }
 const u=f>39?f-42:f;
 if(Math.abs(u)>=3)return zone[n];
 const k=smooth((u+2.8)/2.3)*smooth((3-u)/1.65);
 return {...zone[n],alza:1.75*k,vista:[50+2*k,22.7+1.8*k,31.8+3.4*k]};
}
const punto=f=>P[T.iDi(f)];
const lato=(p,d)=>({x:p.x+d*p.nx,z:p.z+d*p.nz});
const MOLLA={id:'M',inizio:43.65,stacco:48.82,cima:1.65,w:2.49,base:0};
// Il ponte ha un solo profilo continuo. Le due estremità sono tangenti al pavimento.
const CRIC={id:'B',inizio:8.66,fine:21.34,cima:1.20,w:1.52};
const RAMPE=[MOLLA,CRIC];
const BANCO={x:53.49,z:7.93,lungo:8.92,prof:4.08,altezza:4.06};
function rampa(s,b=false){return !b&&s>38&&s<56.8?MOLLA:null}
function profilo(r,s) {
 if(r===CRIC)return r.cima*smooth((s-r.inizio)/4.21)*smooth((r.fine-s)/4.21);
 if(!r||s<r.inizio||s>r.stacco)return 0;
 return r.cima*((s-r.inizio)/(r.stacco-r.inizio))**1.84;
}
function quota(s,b=false){return profilo(b?CRIC:rampa(s),s)}
const progressiva=(p,l,d)=>p.s+l/clamp(1-p.k*d,.6,1.5);
for(const p of P){
 // Tre leggere rastremazioni per conservare la linea originale senza piegare l'interno.
 for(const f of [4,16,36])p.w-=.28*smooth((1.06-Math.abs(p.f-f))/.64);
 p.h=quota(p.s);
}
for(const p of B.P){
 p.secondario=true;p.h=quota(p.s,true);
 p.bordo='libero';
}
function terreno(x,z,q,g) {
 const p=q.p,b=!!p.secondario;
 if(x<-.58||x>86.9||z<-1.35||z>59.47)return null;
 if(Math.abs(q.off)>p.w+.14)return 0;
 const s=progressiva(p,q.lon,q.off);
 return quota(s,b)*(b?g.alza:1);
}
function linea(i,latoCPU){
 // Anticipo di 0,74 unità per leggere le curve a esse senza correzioni tardive.
 const p=P[mod(i+5,N)],f=p.f;
 let d=latoCPU*.49;
 if(f>6.8 && f<10.1 || f>23 && f<26.25)d=latoCPU*.35;
 if(f>13.2 && f<15.2)d=.4+latoCPU*.32;
 if(f>28.55 && f<31.4)d=.56+latoCPU*.28;
 if(f>36&&f<37.5)d=.58+latoCPU*.24;
 if(f>=37.5&&f<38.9)d=-.38+latoCPU*.24;
 return lato(p,d);
}
const GOMMA=punto(10.47),UGELLO=punto(14.25);
const GRASSO=[[36.92,-1.45,1.32,.81],[38.06,1.46,1.14,.79],[38.32,1.53,.46,.39],
 [10.98,1.49,1.33,.79],[19.9,-1.54,1.23,.73]].map(([f,d,rx,rz])=>{
 const p=punto(f);return {...lato(p,d),a:p.a,rx,rz}
});
// Stessa curva per il rigagnolo disegnato, le gocce e la superficie di guida.
// x,z = centro del barile. La bocca è quasi tangente al cemento.
const FUSTI=[[84.02,48.33,3],[13.62,26.75,0],[1.68,38.52,1]].map(([x,z,id])=>{
 const fine=GRASSO[id],a=Math.atan2(fine.z-z,fine.x-x);
 const dx=Math.cos(a),dz=Math.sin(a),l=Math.hypot(fine.z-z,fine.x-x);
 const traccia=t=>{
  const u=1.91+t*(l-1.91),v=.15*Math.sin(t*7.2)*Math.sin(t*Math.PI);
  return {x:x+dx*u-dz*v,z:z+dz*u+dx*v,r:.113+.204*t};
 };
 const punti=Array.from({length:29},(_,i)=>traccia(i/28));
 return {x,z,dx,dz,a,traccia,punti,id};
});
const unto={nome:'grasso',presa:.25,vel:.86};
function superficie(x,z,g,c) {
 if(c.ramo!=null)return null;
 for(const o of GRASSO){
  const u=x-o.x,v=z-o.z;if(Math.abs(u)>1.51||Math.abs(v)>1.51)continue;
  const co=Math.cos(o.a),si=Math.sin(o.a);
  if(((u*co+v*si)/o.rx)**2+((v*co-u*si)/o.rz)**2<1)return unto;
 }
 if(x>15&&x<78)return null;
 for(const {punti} of FUSTI)for(const p of punti){
  if((x-p.x)**2+(z-p.z)**2<=p.r*p.r)return unto;
 }
 return null;
}
const ostacoli=[
 [4.4,-3.68,'busso'],[5.86,4.35,'pila'],[11.52,-4.24,'pila'],
 [15.43,-3.77,'busso'],[17.61,4.23,'pila'],[21.75,3.69,'busso'],
 [31.93,4.23,'pila'],[33.90,-3.87,'busso'],
 [39.1,4.23,'pila'],[40.46,-3.68,'busso']
].map(([f,d,tipo])=>{const p=punto(f);return {...lato(p,d),tipo,r:tipo==='pila'?1.29:.295,i:p.i,h:0};});
for(const f of FUSTI)for(const u of [-.99,0,.99])
 ostacoli.push({x:f.x+u*f.dx,z:f.z+u*f.dz,tipo:'barile',r:1.08,h:0});
for(const x of [-1,1])for(const z of [-1,1])
 ostacoli.push({x:BANCO.x+x*1.77,z:BANCO.z+z*3.86,tipo:'piede',r:.31,h:0});
// I giunti di entrata e uscita del cric, il getto e il passaggio della ruota restano liberi.
const CORDOLI=[];
// Il centrolinea può essere ambiguo all’interno dei tornanti.
// Si cerca il dado sotto la vettura nel piano del garage, con celle di un’unità.
const celle=new Map(), chiave=(x,z)=>Math.floor(x)*128+Math.floor(z);
for(const d of [-1,1]){
 let ultimo=null,j=0;
 for(const p of P){
  if(p.s>42.98&&p.s<49.2||
     d<0&&((p.f>29.92&&p.f<30.89)||(p.f>34.26&&p.f<35.18))||
     Math.abs(p.f-10.47)<.16||(d<0&&Math.abs(p.f-14.25)<.18))continue;
  const {x,z}=lato(p,d*(p.w+.068));
  if(ultimo&&Math.hypot(x-ultimo.x,z-ultimo.z)<.658)continue;
  if(ostacoli.some(o=>(o.x-x)**2+(o.z-z)**2<(o.r+.238)**2))continue;
  if(FUSTI.some(f=>f.punti.some(t=>(t.x-x)**2+(t.z-z)**2<(t.r+.15)**2)))continue;
  ultimo={x,z};
  const n=p.f<5||p.f>39?[1,0,2,0]:p.f<12?[1,1,3,3]:p.f<21?[0,3,2,3]:p.f<30?[2,1,2,0]:[3,1,0,1];
  CORDOLI.push({x,z,k:n[j++%4]});
  for(let a=Math.floor(x-.53);a<=Math.floor(x+.53);a++)
   for(let b=Math.floor(z-.53);b<=Math.floor(z+.53);b++){
    const id=chiave(a,b);
    if(!celle.has(id))celle.set(id,[]);
    celle.get(id).push(ultimo);
   }
 }
}
// Pressione delle ruote sul dado, senza applicare impulsi al veicolo.
function vibrazione(c,x,z){
 if(c.aria||c.cade||c.ramo!=null)return 0;
 const vicini=celle.get(chiave(x,z));
 if(!vicini)return 0;
 let d2=.275;
 for(const o of vicini)d2=Math.min(d2,(x-o.x)**2+(z-o.z)**2);
 return smooth(1-d2/.275);
}
const CONI=[];
for(const [f,d] of [[1.73,1],[2.04,1],[3.3,-1],[5.16,1],[5.45,1],[6.36,-1],
 [9.44,-1],[9.72,-1],[12.89,1],[13.16,1],[13.43,1],[15.1,1],[17.31,-1],
 [18.71,-1],[18.99,-1],[20.92,1],[21.21,1],[22.08,-1],[22.38,-1],
 [26.8,1],[27.13,1],[27.46,1],[28.17,-1],[30.97,1],[31.22,1],[32.5,-1],
 [32.78,-1],[34.13,1],[35.96,1],[37.58,-1],[37.83,-1],[39.43,-1],[40.72,1],[41.07,1]]){
 const p=punto(f),q=lato(p,d*(p.w+.76));
 if(ostacoli.every(o=>(o.x-q.x)**2+(o.z-q.z)**2>(o.r+.53)**2)&&
    CONI.every(o=>(o.x-q.x)**2+(o.z-q.z)**2>1.08))CONI.push(q);
}
function mobili(){
 const dadi=[[1.82,-.68],[2.12,-.49],[3.25,.15],[5.3,-1.3],[6.49,.72],[11.03,-.31],[11.48,.88],
 [13.27,-1.13],[16.74,.33],[17.04,.89],[18.7,.1],[21.4,-.78],[22.08,.87],[26.19,1.12],[28.3,-1.36],
 [31.72,.46],[33.5,-.4],[36.42,.15],[38.85,-.73],[39.96,.29],[40.34,1.07]]
 .map(([f,d],i)=>({...lato(punto(f),d),tipo:'dado',r:.209,attrito:3.85,tinta:i%3}));
 return dadi.concat(CONI.map(p=>({...p,tipo:'cono',r:.37,attrito:5.2,freno:.016})));
}

// Physics adapter for the approved kit geometry. The standalone kit's driving
// loop is deliberately NOT imported; the game's fixed-step authority stays intact.
const K=window.TTRCore,old=window.TTRGarageTrack;
const laneHalf=2.49*PX,length=T.LUNG*PX,count=640;
const at=(track,u)=>{const a=track.P,n=a.length,cl=track.chiuso,f=cl?mod(u,1)*n:clamp(u,0,1)*(n-1),i=Math.floor(f),p=a[i],q=a[cl?(i+1)%n:Math.min(i+1,n-1)],v=f-i;return{x:lerp(p.x,q.x,v)*PX,y:lerp(p.z,q.z,v)*PX};};
const point=u=>at(T,u),tangent=u=>{const p=point(u-.0006),q=point(u+.0006);return Math.atan2(q.y-p.y,q.x-p.x);};
const points=Array.from({length:count},(_,i)=>point(i/count)),phaseAt=(x,y)=>K.nearestTrack({x,y},points).p;
const shortcutPoint=u=>at(B,u),shortcutSamples=Array.from({length:81},(_,i)=>shortcutPoint(i/80)),shortcutLength=B.LUNG*PX;
const start=shortcutPoint(0),finish=shortcutPoint(1),entry=phaseAt(start.x,start.y),exit=phaseAt(finish.x,finish.y),bridgeHalf=CRIC.w*PX;
const shortcutTangent=()=>Math.atan2(finish.y-start.y,finish.x-start.x);
function shortcutNearest(c){let d=Infinity,t=0,x=0,y=0;for(let i=0;i<shortcutSamples.length-1;i++){const a=shortcutSamples[i],b=shortcutSamples[i+1],dx=b.x-a.x,dy=b.y-a.y,f=clamp(((c.x-a.x)*dx+(c.y-a.y)*dy)/(dx*dx+dy*dy),0,1),qx=a.x+dx*f,qy=a.y+dy*f,e=Math.hypot(c.x-qx,c.y-qy);if(e<d){d=e;x=qx;y=qy;t=(i+f)/(shortcutSamples.length-1);}}return {x,y,t,p:entry+(exit-entry)*t,distance:d,shortcut:true};}
function along(c){const q=shortcutNearest(c);if(q.t>0&&q.t<1)return q.t;const a=q.t===0?shortcutPoint(0):shortcutPoint(1),b=q.t===0?shortcutPoint(.01):shortcutPoint(.99),sg=q.t===0?1:-1,dx=(b.x-a.x)*sg,dy=(b.y-a.y)*sg;return q.t+((c.x-a.x)*dx+(c.y-a.y)*dy)/(Math.hypot(dx,dy)*shortcutLength);}
// Static contacts are the actual authored obstacle footprints, not former
// GLB props at different locations. Mobile ordering is also the source order.
const props=ostacoli.map(o=>({x:o.x*PX,y:o.z*PX,r:o.r*PX,a:0,type:'garage-'+({pila:'tyres',busso:'socket-case',barile:'drum',piede:'post'}[o.tipo]),tall:true,solid:true}));
const movable=mobili().map(o=>({x:o.x*PX,y:o.z*PX,r:o.r*PX,a:0,type:o.tipo==='cono'?'garage-cone':'garage-hardware',kind:'nut',tinta:o.tinta,homeX:o.x*PX,homeY:o.z*PX,homeA:0,vx:0,vy:0,spin:0,solid:true,movable:true}));
const curbs=CORDOLI.map(o=>{const p=phaseAt(o.x*PX,o.z*PX),a=tangent(p),v=point(p),side=Math.sign((o.x*PX-v.x)*-Math.sin(a)+(o.z*PX-v.y)*Math.cos(a));return {x:o.x*PX,y:o.z*PX,r:11.2,a,side:side||1,k:o.k,solid:true};});
const hazards=GRASSO.map(o=>({kind:'grease',x:o.x*PX,y:o.z*PX,a:o.a,rx:o.rx*PX,ry:o.rz*PX}));
function surfaceAt(c){return c.onBridge||c.deskExitRamp||c.jump>0||c.tableFalling>0||c.done||c.eliminated?null:superficie(c.x/PX,c.y/PX,null,{ramo:null})?.nome==='grasso'?'grease':null;}
function applySurface(c,dt,race,SND){const k=surfaceAt(c),prev=c.garageSurface;c.garageSurface=k;if(k){old.applyGrease(c,dt,1,race.time);if(prev!==k&&c===race.player)SND?.sfx('greaseSurface');}return k;}
const gates={p: T.sDi(27.42)/T.LUNG,secondLap:1,duration:1.64};
const events=[{kind:'tyre',p:T.sDi(8.76)/T.LUNG,x:GOMMA.x*PX,y:GOMMA.z*PX,a:GOMMA.a,warning:.72,duration:2.59,r:.53*PX,travel:7.94*PX,len:0,lap:0},
 {kind:'air',p:T.sDi(12.99)/T.LUNG,x:UGELLO.x*PX,y:UGELLO.z*PX,a:UGELLO.a,warning:.82,duration:2.02,rx:75,ry:60,lap:2}];
const phase=u=>mod(u,1),mainHeight=c=>{const p=mod(c.routeStableP??phaseAt(c.x,c.y),1),s=p*T.LUNG;return Math.abs(K.nearestTrackWindow(c,points,p,.02).distance)<laneHalf+4?quota(s):0;};
function hitHardware(c,o,dt=1/60){
 if(c.done||c.eliminated||c.jump>0||c.onBridge||c.deskExitRamp||c.tableFalling>0||!K.circleRotatedRect(o,c,o.r))return false;
 // A loose nut/cone is displaced, not a brake wall. This matches the kit's
 // low movable mass, with a bounded speed effect in the shared vehicle engine.
 const dx=o.x-c.x,dy=o.y-c.y,ca=Math.cos(c.a),sa=Math.sin(c.a),lateral=-dx*sa+dy*ca,side=Math.sign(lateral)||((c.id||0)%2?1:-1);
 const force=Math.min(108,20+Math.abs(c.speed)*.26),nx=ca*.22-sa*side*.78,ny=sa*.22+ca*side*.78;
 o.vx=(o.vx||0)*.55+nx*force;o.vy=(o.vy||0)*.55+ny*force;o.spin=K.clamp((o.spin||0)+side*2,-5,5);
 c.speed*=Math.exp(-dt*(o.type==='garage-cone'?.95:.25));return true;
}
const track={...old,chatV22:true,world:{w:old.world.w,h:old.world.h},length,laneHalf,points,point,tangent,entry,exit,bridgeHalf,shortcutLength,shortcutPoint,shortcutTangent,shortcutSamples,shortcutNearest,along,gate:.02,merge:.93,props,movable,objects:props,sectors:settori.map(([f,n])=>[n,T.sDi(f)/T.LUNG]),bench:{x:BANCO.x*PX,y:BANCO.z*PX,a:Math.PI/2},hazards,grit:[],greaseTrail:null,surfaceAt,applySurface,hitHardware,paperContact:()=>false,pickupPhases:old.pickupPhases};
// Safety fallback when WebGL context is lost: identical course and obstacles,
// no fallback to the old garage image/colliders. The native source remains primary.
function renderFallback(g,b){
 g.clearRect(0,0,track.world.w,track.world.h);b.clearRect(0,0,track.world.w,track.world.h);
 g.fillStyle='#9da1a4';g.fillRect(0,0,track.world.w,track.world.h);
 g.strokeStyle='#68757b';g.lineWidth=4;g.beginPath();for(let x=0;x<track.world.w;x+=330){g.moveTo(x,0);g.lineTo(x,track.world.h);}for(let y=0;y<track.world.h;y+=330){g.moveTo(0,y);g.lineTo(track.world.w,y);}g.stroke();
 const road=points;g.beginPath();road.forEach((v,i)=>i?g.lineTo(v.x,v.y):g.moveTo(v.x,v.y));g.closePath();g.strokeStyle='#aeb5b7';g.lineWidth=2*laneHalf;g.stroke();
 for(const c of curbs){g.fillStyle=['#a9b5c2','#cb9243','#a46c5b','#9db2c5'][c.k];g.beginPath();g.arc(c.x,c.y,c.r,0,Math.PI*2);g.fill();}
 for(const o of props){g.fillStyle='#4a5058';g.beginPath();g.arc(o.x,o.y,o.r,0,Math.PI*2);g.fill();g.strokeStyle='#262c34';g.lineWidth=2;g.stroke();}
 for(const o of hazards){g.fillStyle='#342b2c';g.beginPath();g.ellipse(o.x,o.y,o.rx,o.ry,o.a,0,Math.PI*2);g.fill();}
 b.beginPath();shortcutSamples.forEach((v,i)=>i?b.lineTo(v.x,v.y):b.moveTo(v.x,v.y));b.strokeStyle='#858f9e';b.lineWidth=2*bridgeHalf;b.stroke();
 const v=point(0),a=tangent(0);g.save();g.translate(v.x,v.y);g.rotate(a);for(let i=0;i<14;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#2d3940':'#f5ead7';g.fillRect(-16+j*16,-laneHalf+i*16,16,16);}g.restore();
}
window.TTRGarageChatV22=Object.freeze({track,curbs,events,gates,mainHeight,renderFallback,pista:{T,B,NODI,P,N,passo,settori,punto,lato,CRIC,MOLLA,RAMPE,BANCO,profilo,quota,rampa,progressiva,GOMMA,UGELLO,GRASSO,FUSTI,ostacoli,CORDOLI,CONI,mobili},source:'Garage Grid V2.2 · Chat 28/12/2026'});
})();
