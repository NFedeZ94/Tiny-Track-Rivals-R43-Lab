'use strict';
// Local-only test: the archived R51 production replay engine receives ordinary
// quantized player commands. A synthetic controller only observes the state.
// It never changes lap counters, positions, collision rules, rewards or CPU.
const E=require('../../race/r45-career-replay.cjs'),Trial=require('../../race/r58-trial-replay.cjs');
function drive(config,seed){
const track=config.index,car=config.car,view=config.kind==='trial'?{w:926,h:428}:config.view,boss=!!config.boss,e=config,trial=config.kind==='trial';
const event={kind:trial?'trial':'race',racers:trial?1:config.racers,mode:trial?'trial':config.eventMode};
const g=trial?Trial.open(config.trackId,car,view,config.version):E.open({config,seed});if(!g)throw Error('initialization failed');
const r=g.race(),page=g.page,P=page.TTRPilota3D,K=page.TTRCore,real=g.race().player;
if(r.cars.length!==event.racers||r.mode!==(trial?'trial':event.mode==='race'?'career':'elimination')||!r.regole3d)throw Error('wrong mode, roster, or scene');
if(trial){const scenes={0:'palco-r11-trial-v1',2:'palco-r11-trial-v1',3:'palco-r51-bagno-v1',10:'palco-r45-terrazza-v1',5:'palco-r44-polish-v1',6:'palco-r33-market-v1',9:'palco-r44-polish-v1',11:'palco-r46-laboratorio-v1'};if(r.trialScene!==scenes[track])throw Error('wrong trial scene '+r.trialScene);console.error('TRIAL_SCENE',track,r.trialScene);}if(!trial&&(!r.shieldV1||!r.rankPickupV1||!r.clawRangeV2))throw Error('career powerups lost');
const trace=[];let last=null;function remember(n,s,b,i){if(!n)return;if(last&&last[1]===s&&last[2]===b&&!last[3]&&!i&&last[0]+n<=600)last[0]+=n;else trace.push(last=[n,s,b,i]);}
let st=null,prevRound=-1,lastUse=-10,steps=0,commands=0,braked=0,lastMoveAt=0,lastPos={x:real.x,y:real.y},reverseUntil=0;
const start=Date.now(),max=60*(boss?540:e.eventMode==='elimination'?600:240),interval=3;
function angle(a,b){return Math.atan2(Math.sin(a-b),Math.cos(a-b))}
function fallback(c,rr){
 const via=page.TTRRegole3D.di(rr,'traiettoria')||{},branch=via.corte?via.quale?.(c):c.onBridge&&via.corta?true:false;
 let G=branch===true?via.corta?.giro?.():branch?via.corte?.[branch]?.giro?.():null;
 if(G){
  let nearest=0,dist=Infinity;
  for(let i=0;i<80;i++){const q=G.punto(i/80),d=(q.x-c.x)**2+(q.y-c.y)**2;if(d<dist){dist=d;nearest=i/80;}}
  const q=G.punto(Math.min(.998,nearest+Math.max(.035,75/G.lungo)));const err=angle(Math.atan2(q.y-c.y,q.x-c.x),c.a);return {steer:Math.max(-1,Math.min(1,err*3.1)),gas:Math.abs(err)<.8,pedal:Math.abs(err)>.80&&c.speed>115};
 }
 const M=page.TTRRegole3D.di(rr,'giro')(),p=c.routeStableP??c.p,b=(p+Math.max(58,Math.abs(c.speed)*.26)/M.lungo)%1,q=M.punto(b);
 const err=angle(Math.atan2(q.y-c.y,q.x-c.x),c.a);
 return {steer:Math.max(-1,Math.min(1,err*3.1)),gas:Math.abs(err)<.9,pedal:Math.abs(err)>.83&&c.speed>130};
}
function input(){
 const c=r.player,round=r.elim?.round??0;
 if(round!==prevRound){prevRound=round;st=null;lastMoveAt=r.time;lastPos={x:c.x,y:c.y};reverseUntil=0}
 if(r.countdown>0||r.intro3d>0||c.done||c.eliminated||c.tableFalling>0)return [0,0,0];
 // Shallow shadow + separate per-driver decision state; the live player car
 // and actual race list are untouched. Planner's route cache is shared read-only.
 const shadow={...c,pilota3d:st},rr={...r,aiFactor:1.13,player:shadow,cars:r.cars.map(o=>o===c?shadow:o)};
 let u=P.guida(shadow,rr,{steer:0,gas:true})||fallback(shadow,rr);st=shadow.pilota3d;
 if(Math.hypot(c.x-lastPos.x,c.y-lastPos.y)>12){lastMoveAt=r.time;lastPos={x:c.x,y:c.y}}
 if(r.time-lastMoveAt>1.3&&Math.abs(c.speed)<35){reverseUntil=r.time+.38;lastMoveAt=r.time;lastPos={x:c.x,y:c.y}}
 let steer=Math.max(-8,Math.min(8,Math.round((u.steer||0)*8)));
 let brake=Number((u.pedal||!u.gas)&&c.speed>42);
 if(r.time<reverseUntil){brake=1;steer=-steer||5}
 let item=0;
 if(c.item&&r.time-lastUse>.45&&!(c.jump>0||c.boxTransit>0)){
  let use=c.item==='shield'||c.item==='oil'||c.item==='turbo'&&!config.noTurbo&&Math.abs(steer)<=3;

  if(c.item==='claw')use=r.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&Math.hypot(c.x-o.x,c.y-o.y)<155&&Math.abs(angle(Math.atan2(o.y-c.y,o.x-c.x),c.a))<.32);
  if(use){item=1;lastUse=r.time}
 }
 return [steer,brake,item];
}
let lastProgress=0;
while(!r.finished&&steps<max){
 const [steer,brake,item]=input(),n=item?1:interval;
 const result=g.run([[n,steer,brake,item]]);
 remember(result.ticks,steer,brake,item);steps+=result.ticks;commands++;braked+=brake*result.ticks;
 if(steps-lastProgress>=3600){lastProgress=steps;console.error(JSON.stringify({index:track,seed,t:Math.round(r.time),laps:r.player.lapsCompleted,round:r.elim?.round,done:r.cars.filter(c=>c.done).length,cpu:r.cars.filter(c=>c!==r.player&&c.done).map(c=>c.finishTime)}));}
 if(result.over||!result.ticks)break;
}

if(!trial&&r.finished&&!g.record())g.run([]);
function getOrder(game){const r=game.race();if(trial)return [0];if(r.mode==='elimination'){const z=r.careerRecord;const ids=Array.from({length:z.racerCount},(_,i)=>i),last=z.roundRows.at(-1).order;return ids.sort((a,b)=>z.scores[b]-z.scores[a]||last.indexOf(b)-last.indexOf(a));}return Array.from(game.page.TTRClassification.freeze(r),x=>x.id);}
if(!r.finished)throw Error('Synthetic run unfinished '+config.careerEvent);
return trace;
}
module.exports={drive};
