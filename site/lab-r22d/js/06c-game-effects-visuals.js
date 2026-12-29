/* Tiny Track Rivals — fase 6.3. Effetti grafici estratti dal legacy senza cambiare gli algoritmi. */
(()=>{'use strict';
function drawClawCable(ctx,user,target,clock,reach=1,jawOpen=reach>=.999?0:1){
 const angle=Math.atan2(target.y-user.y,target.x-user.x),fx=Math.cos(angle),fy=Math.sin(angle),ta=Number.isFinite(target.a)?target.a:angle;
 const k=Math.max(0,Math.min(1,reach)),deploy=Math.min(1,k/.70),smooth=deploy*deploy*(3-2*deploy);
 const sizeX=.59+(Math.max(.65,Math.min(1.65,(target.length||52.2)/52.2))-.59)*smooth,sizeY=.29+(Math.max(.48,Math.min(2.1,(target.width||32.4)/32.4))-.29)*smooth;
 const nose=(user.length||45)*.51,sx=user.x+fx*nose,sy=user.y+fy*nose,rear=(target.length||52.2)*.52+6.525*sizeX,tx=target.x-Math.cos(ta)*rear,ty=target.y-Math.sin(ta)*rear;
 const turn=Math.max(0,Math.min(1,(k-.45)/.55)),rot=angle+Math.atan2(Math.sin(ta-angle),Math.cos(ta-angle))*turn*turn*(3-2*turn);
 drawClawLine(ctx,sx,sy,sx+(tx-sx)*k+fx*4.05*(1-k),sy+(ty-sy)*k+fy*4.05*(1-k),angle,clock,true,k,jawOpen,sizeX,sizeY,rot);
}
function drawClawShot(ctx,user,shot,clock){
 const a=user.a+shot.bearing,fx=Math.cos(a),fy=Math.sin(a);
 const front=Math.max(12,(user.length||45)*.5),d=front+Math.max(0,shot.distance-front)*shot.reach;
 // The pincer moves from the bumper outwards and retracts back into the nose.
 const u=Math.max(0,Math.min(1,shot.reach/.70)),k=u*u*(3-2*u);
 drawClawLine(ctx,user.x+fx*front,user.y+fy*front,user.x+fx*(d+4.05*(1-shot.reach)),user.y+fy*(d+4.05*(1-shot.reach)),a,clock,false,shot.reach,shot.jawOpen??1,.59+.41*k,.29+.71*k,a);
}
// Shared held/extended 2D head, in the same forward-X axis and palette as
// the native 3D clamp. The attached pose closes both tips, never a third jaw.
const clawRim='#192d47',clawGold='#e9b33b',clawSteel='#a8bacb';
function clawPoly(ctx,points,color,width=1.6){ctx.fillStyle=color;ctx.strokeStyle=clawRim;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();}
function drawClawMount(ctx){
 ctx.lineJoin='round';ctx.lineCap='round';clawPoly(ctx,[[-4.5,-4.3],[-3.4,-5.9],[-.8,-5.9],[2,-4.3],[2.7,-3.1],[2.7,3.1],[2,4.3],[-.8,5.9],[-3.4,5.9],[-4.5,4.3]],'#65798f');
 ctx.fillStyle='#b68126';ctx.beginPath();ctx.roundRect(-3.4,-4.5,4.3,9,1.3);ctx.fill();ctx.fillStyle='#ffdc76';ctx.fillRect(-2.8,-3.4,3.1,1.8);
 ctx.fillStyle=clawRim;ctx.beginPath();ctx.arc(2.1,0,3.1,0,Math.PI*2);ctx.fill();ctx.fillStyle=clawSteel;ctx.beginPath();ctx.arc(2.6,0,2,0,Math.PI*2);ctx.fill();
}
function drawClawHead(ctx,closed=false){
 const closeBy=typeof closed==='number'?Math.max(0,Math.min(1,closed)):closed?1:0;
 ctx.lineJoin='round';ctx.lineCap='round';
 const ribbon=rows=>rows.map(([x,o])=>[x,o]).concat(rows.slice().reverse().map(([x,o,i])=>[x,i]));
 const opened=ribbon([[.015,.100,.045],[.115,.390,.145],[.250,.710,.490],[.430,.850,.605],[.560,.820,.603],[.603,.762,.615],[.630,.682,.634]]),gripping=ribbon([[.015,.100,.045],[.110,.325,.145],[.240,.550,.360],[.420,.600,.366],[.560,.570,.354],[.603,.505,.355],[.630,.407,.360]]);
 for(const side of [-1,1]){
  const jaw=opened.map(([x,y],i)=>[45*(x+(gripping[i][0]-x)*closeBy),45*side*(y+(gripping[i][1]-y)*closeBy)]);clawPoly(ctx,jaw,clawSteel,2.4);
  // A second fine blue-grey edge, inside the dark outer contour.
  ctx.strokeStyle='#536983';ctx.lineWidth=.85;ctx.stroke();
  ctx.strokeStyle='#dce8f0';ctx.lineWidth=1.35;ctx.beginPath();ctx.moveTo(12.15,45*side*(.616-.178*closeBy));ctx.lineTo(21.6,45*side*(.735-.265*closeBy));ctx.stroke();
 }
 clawPoly(ctx,[[-3.4,-3.1],[-2.5,-4.7],[3.4,-4.7],[5,-3],[5,3],[3.4,4.7],[-2.5,4.7],[-3.4,3.1]],clawGold,1.5);ctx.fillStyle='#ffdc76';ctx.fillRect(-2,-3.4,4.9,1.7);
 for(const side of [-1,1]){ctx.fillStyle=clawRim;ctx.beginPath();ctx.arc(2.5,side*4.1,1.65,0,Math.PI*2);ctx.fill();ctx.fillStyle='#dce8f0';ctx.beginPath();ctx.arc(2.5,side*4.1,1.03,0,Math.PI*2);ctx.fill();}
}
function drawClawLine(ctx,sx,sy,tx,ty,angle,clock,attached=false,reach=1,jawOpen=attached&&reach>=.999?0:1,sizeX=1,sizeY=1,rotation=angle){
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 const dx=tx-sx,dy=ty-sy,len=Math.hypot(dx,dy),fx=len>1e-6?dx/len:Math.cos(angle),fy=len>1e-6?dy/len:Math.sin(angle);
 const endX=tx,endY=ty;
 // A compact pivot remains at the user's bumper while the shaft extends.
 ctx.save();ctx.transform(Math.cos(angle),Math.sin(angle),-Math.sin(angle),Math.cos(angle),sx,sy);drawClawMount(ctx);ctx.restore();
 // Three nested metal sleeves with dark outline and collar transitions.
 const stroke=(a,b,width,color)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(sx+(endX-sx)*a,sy+(endY-sy)*a);ctx.lineTo(sx+(endX-sx)*b,sy+(endY-sy)*b);ctx.stroke();};
 if(len>.7){for(const [a,b,w,col] of [[0,.35,6.6,'#65798f'],[.35,.70,5.3,'#a8bacb'],[.70,1,4.1,'#dce8f0']]){stroke(a,b,w,clawRim);stroke(a,b,Math.max(1,w-2.1),col);}for(const [a,b,w] of [[0,.042,7.3],[.315,.350,7.1],[.665,.700,5.9],[.976,1,4.7]])stroke(a,b,w,clawRim);}
 ctx.translate(endX,endY);ctx.rotate(rotation);ctx.scale(sizeX,sizeY);drawClawHead(ctx,1-Math.max(0,Math.min(1,jawOpen)));ctx.restore();
}
function renderOil(ctx,o,clock){
 ctx.save();ctx.translate(o.x,o.y);ctx.rotate(.14);const b=Math.sin(clock*4+(o.phase||0));
 ctx.fillStyle='#18142373';ctx.beginPath();ctx.ellipse(3,7,39,24,0,0,Math.PI*2);ctx.fill();
 ctx.beginPath();ctx.moveTo(-36,-5);ctx.bezierCurveTo(-40,-20,-16,-27,1,-19);ctx.bezierCurveTo(22,-31,41,-12,37,2);
 ctx.bezierCurveTo(51,18,10,26,-6,22);ctx.bezierCurveTo(-34,28,-43,12,-36,-5);ctx.closePath();
 ctx.fillStyle='#14192bed';ctx.strokeStyle='#151524';ctx.lineWidth=5;ctx.lineJoin='round';ctx.fill();ctx.stroke();
 ctx.strokeStyle='#85a9c5a8';ctx.lineWidth=2.6;ctx.beginPath();ctx.ellipse(-4,-3,22+b,10,0,3.3,5.95);ctx.stroke();
 ctx.fillStyle='#e8e9f1bb';for(const [x,y,r] of [[-16,-8,3],[9,8,2.4],[22,-7,1.6]]){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
 ctx.restore();
}
function renderEffect(ctx,e,clamp){ctx.save();const life=clamp(e.t/e.ttl,0,1);
 if(e.kind==='impactBurst'){
   const p=1-life,energy=e.intensity||.4;
   ctx.translate(e.x,e.y);ctx.globalAlpha=.68*life;
   ctx.strokeStyle=energy>.68?'#ffe29b':'#c8d8dc';ctx.lineWidth=1.4+energy;
   for(let i=0;i<6;i++){
     const angle=i*Math.PI/3+p*.7,length=(5+energy*14)*(1+p*.8);
     ctx.beginPath();ctx.moveTo(Math.cos(angle)*5,Math.sin(angle)*5);
     ctx.lineTo(Math.cos(angle)*length,Math.sin(angle)*length);ctx.stroke();
   }
   ctx.restore();return;
 }
 if(e.kind==='fallCloud'){
   const p=1-life;
   for(let i=0;i<10;i++){
     const a=(i/10)*Math.PI*2+e.x*.031, radius=15+i%3*7+p*29;
     const px=e.x+Math.cos(a)*radius,py=e.y+Math.sin(a)*radius*.76-4-p*8;
     const puffRadius=17+(i%3)*4+Math.sin(p*Math.PI)*10;
     const soft=ctx.createRadialGradient(px,py,puffRadius*.29,px,py,puffRadius);
     soft.addColorStop(0,i%3===0?'#fff9ec':'#f1f3f5');soft.addColorStop(.58,i%4===0?'#e0d7ca':'#e4e6e9');soft.addColorStop(1,'rgba(240,242,245,0)');
     ctx.globalAlpha=.86*Math.pow(life,.34);ctx.fillStyle=soft;ctx.beginPath();ctx.arc(px,py,puffRadius,0,Math.PI*2);ctx.fill();
   }
   ctx.globalAlpha=.74*Math.pow(life,.42);ctx.fillStyle='#eff2f1';ctx.beginPath();ctx.ellipse(e.x,e.y-5,24+p*22,19+p*15,0,0,Math.PI*2);ctx.fill();
   ctx.restore();return;
 }
 if(e.kind==='poof'){const p=1-life;ctx.globalAlpha=.48*life;for(let i=0;i<6;i++){const ang=i*(Math.PI/3)+p*1.6;ctx.fillStyle=i<3?'rgba(240,242,245,.8)':'rgba(201,176,144,.45)';ctx.beginPath();ctx.arc(e.x+Math.cos(ang)*(12+p*26),e.y+Math.sin(ang*.8)*(10+p*18),8+i+p*7,0,Math.PI*2);ctx.fill();}ctx.restore();return;}ctx.globalAlpha=life;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='900 19px system-ui';ctx.strokeStyle='#0a1325';ctx.lineWidth=4;ctx.strokeText(e.text,e.x,e.y-30*(1-life));ctx.fillStyle=e.color;ctx.fillText(e.text,e.x,e.y-30*(1-life));ctx.restore();}
// Client-only presentation: never write vehicle coordinates, clocks, race effects or RNG.
const impactStates=new WeakMap();
const finite=v=>typeof v==='number'&&Number.isFinite(v);
const energyOf=h=>Math.max(0,Number(h.deltaA)||0,Number(h.deltaB)||0);
const kindOf=h=>energyOf(h)>=63?'impactHard':energyOf(h)>=12?'impactLight':null;
function impactList(race,now=race.time){
 const state=impactStates.get(race);
 if(!state||!state.events.length)return [];
 state.events=state.events.filter(e=>now>=e.time-.05&&now-e.time<e.ttl);
 return state.events;
}
function observeContacts(race,hits,SND,now=race.time){
 if(!race||race.finished||race.countdown>0||window.TTR_PAGELESS)return false;
 let state=impactStates.get(race);
 if(!state||now<(state.lastNow??now)-.1){state={events:[],pairs:new Map(),audioAt:-Infinity};impactStates.set(race,state);}
 state.lastNow=now;
 impactList(race,now);
 let sound=null;
 for(const h of hits||[]){
  const kind=kindOf(h),time=finite(h.time)?h.time:now;
  if(!kind||!finite(h.a)||!finite(h.b)||now-time>.45||time>now+.05)continue;
  const a=race.cars.find(c=>c.id===h.a),b=race.cars.find(c=>c.id===h.b);
  if(!a||!b)continue;
  const hard=kind==='impactHard',energy=Math.min(1,energyOf(h)/115),key=[h.a,h.b].sort((a,b)=>a-b).join(':');
  const previous=state.pairs.get(key);
  // One burst per contact episode; let a much harder second impulse replace a light tap.
  if(previous&&time-previous.time<.25&&(!hard||previous.hard))continue;
  state.pairs.set(key,{time,hard});
  const x=finite(h.x)?h.x:(a.x+b.x)*.5,y=finite(h.y)?h.y:(a.y+b.y)*.5;
  if(!finite(x)||!finite(y))continue;
  const ttl=hard?.36:.20;
  if(now-time<ttl){state.events.push({kind:'impactBurst',x,y,time,ttl,a:h.a,b:h.b,hard,intensity:energy});if(state.events.length>8)state.events.shift();}
  // Local player only, no cacophony from cars across the circuit.
  if(a===race.player||b===race.player){if(!sound||hard)sound=kind;}
 }
 if(sound&&now-state.audioAt>=.20){state.audioAt=now;SND?.sfx(sound);return true;}
 return false;
}
function drawContact(ctx,e,now,clamp){
 const t=clamp(1-(now-e.time)/e.ttl,0,1),p=1-t;
 ctx.save();ctx.translate(e.x,e.y);ctx.globalAlpha=t*(e.hard?.93:.76);
 ctx.strokeStyle=e.hard?'#ffcf6a':'#e6f4ff';ctx.lineCap='round';ctx.lineWidth=e.hard?2.8:1.6;
 const n=e.hard?7:3;
 for(let i=0;i<n;i++){const a=i*2*Math.PI/n+.35,r=(e.hard?11:6)+p*(e.hard?24:12),l=(e.hard?12:6)*t;ctx.beginPath();ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r);ctx.lineTo(Math.cos(a)*(r+l),Math.sin(a)*(r+l));ctx.stroke();}
 ctx.restore();
}
window.TTRGameEffectsVisuals=Object.freeze({drawClawCable,drawClawShot,drawClawHead,drawClawMount,renderOil,renderEffect,observeContacts,impactList,drawContact,kindOf});
})();
