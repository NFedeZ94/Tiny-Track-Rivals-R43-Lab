/* Tiny Track Rivals — fase 6.3. Effetti grafici estratti dal legacy senza cambiare gli algoritmi. */
(()=>{'use strict';
function drawClawCable(ctx,user,target,clock,reach=1){
 const angle=Math.atan2(target.y-user.y,target.x-user.x),fx=Math.cos(angle),fy=Math.sin(angle);
 const sx=user.x+fx*24,sy=user.y+fy*24,tx=target.x-fx*15,ty=target.y-fy*15;
 const k=Math.max(0,Math.min(1,reach));
 drawClawLine(ctx,sx,sy,sx+(tx-sx)*k,sy+(ty-sy)*k,angle,clock);
}
function drawClawShot(ctx,user,shot,clock){
 const a=user.a+shot.bearing,fx=Math.cos(a),fy=Math.sin(a);
 const front=Math.max(12,(user.length||45)*.5),d=front+Math.max(0,shot.distance-front)*shot.reach;
 // The pincer moves from the bumper outwards and retracts back into the nose.
 drawClawLine(ctx,user.x+fx*front,user.y+fy*front,user.x+fx*d,user.y+fy*d,a,clock);
}
function drawClawLine(ctx,sx,sy,tx,ty,angle,clock){
 ctx.save();ctx.lineCap='round';
 ctx.strokeStyle='#142331';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();
 ctx.strokeStyle='#d1e3ec';ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.lineDashOffset=-clock*37;
 ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(tx,ty);ctx.stroke();ctx.setLineDash([]);
 // A gripping metal claw, with two opposing curved pincers around the rival's bumper.
 ctx.translate(tx,ty);ctx.rotate(angle);ctx.shadowColor='#061222';ctx.shadowBlur=5;
 ctx.fillStyle='#e9eff4';ctx.strokeStyle='#243648';ctx.lineWidth=2.8;
 ctx.beginPath();ctx.moveTo(-13,-7);ctx.lineTo(0,-14);ctx.lineTo(11,-14);ctx.lineTo(16,-7);ctx.lineTo(5,-4);ctx.lineTo(-2,-7);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.moveTo(-13,7);ctx.lineTo(0,14);ctx.lineTo(11,14);ctx.lineTo(16,7);ctx.lineTo(5,4);ctx.lineTo(-2,7);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='#f6bd4b';ctx.strokeStyle='#1b2737';ctx.beginPath();ctx.roundRect(-16,-6,18,12,3);ctx.fill();ctx.stroke();
 ctx.fillStyle='#a4bbc7';ctx.beginPath();ctx.arc(-8,0,3,0,Math.PI*2);ctx.fill();
 ctx.restore();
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
window.TTRGameEffectsVisuals=Object.freeze({drawClawCable,drawClawShot,renderOil,renderEffect,observeContacts,impactList,drawContact,kindOf});
})();
