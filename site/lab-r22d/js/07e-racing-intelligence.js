/* Shared offline racing-line planner. Circuit-specific controls retain final authority. */
(()=>{'use strict';const K=window.TTRCore;
const profiles=[{name:'aggressive',bias:-18,apex:.9,pass:1.15},{name:'technical',bias:4,apex:1.25,pass:.93},{name:'strategic',bias:18,apex:.65,pass:1},{name:'cautious',bias:-29,apex:.5,pass:.72},{name:'opportunistic',bias:29,apex:.83,pass:1.1}];
const clamp=K.clamp,delta=(a,b)=>K.mod(a-b+.5,1)-.5;
function personality(c,race,allowOnlineCpu=false){if(!allowOnlineCpu&&(race.mode==='online'||c===race.player))return null;if(!c.racingPersonality){if(!race.racingRoster){const order=profiles.slice();let seed=(race.cars||[]).reduce((v,o)=>Math.imul(v^((o.gridSlot??o.id??0)+17),16777619)>>>0,2166136261);for(let i=order.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[order[i],order[j]]=[order[j],order[i]];}race.racingRoster=order;}c.racingPersonality=race.racingRoster[((c.id-1)%5+5)%5];}c.aiPersonality=c.racingPersonality.name;return c.racingPersonality;}
function plan(c,race,s,T,p,phase,target,options={}){
 const style=personality(c,race,options.allowOnlineCpu===true);if(!style||options.protected||c.onBridge||c.offtrack||c.jump>0||c.slip>.2||c.oilSpin>0||c.respawnGrace>0||c.reverseRecovery>0||c.aiRecoveryUntil>race.time||c.bridgeExitVisual>0||c.deskExitRamp||c.gardenFallLatched){c.racingLine=null;return target;}
 const point=T.point,tangent=T.tangent,half=T.laneHalf,len=T.length;const level=s.pace<.9?0:s.pace<.99?1:2;
 const base=point(phase),a=tangent(phase),nx=-Math.sin(a),ny=Math.cos(a),q0=point(p),a0=tangent(p),ox=-Math.sin(a0),oy=Math.cos(a0);
 const current=(c.x-q0.x)*ox+(c.y-q0.y)*oy,baseOffset=(target.x-base.x)*nx+(target.y-base.y)*ny;
 const limit=Math.min(half*.56,half-(c.width||35)*.5-17);if(limit<12||Math.abs(current)>half-(c.width||35)*.5-9||Math.abs(baseOffset)>limit)return target;
 const dist=Math.max(40,delta(phase,p)*len),speed=Math.max(70,c.speed||0),horizon=dist/speed;
 const valid=q=>!options.valid||options.valid(q);const old=c.racingLine;const key=(race.elim?.round??0)+':'+(c.shortcutRespawns||0)+':'+race.trackId;
 let state=old&&old.key===key?old:null;if(!state)c.racingLine=state={key,offset:baseOffset,next:-1,pass:null};
 const lane=o=>({f:(o.x-c.x)*Math.cos(c.a)+(o.y-c.y)*Math.sin(c.a),l:-(o.x-c.x)*Math.sin(c.a)+(o.y-c.y)*Math.cos(c.a)});
 const cars=(race.cars||[]).filter(o=>o!==c&&o.id!==c.id&&!o.done&&!o.eliminated&&!o.onBridge&&!(o.jump>0)&&!(o.boxTransit>0)&&Math.hypot(o.x-c.x,o.y-c.y)<dist+150);
 if(state.pass){const v=(race.cars||[]).find(o=>o.id===state.pass.carId);const expired=!v||v.done||v.eliminated||v.onBridge||v.boxTransit>0||v.respawnGrace>0||(v.shortcutRespawns||0)!==state.pass.otherRespawns||race.time>state.pass.until;if(expired)state.pass=null;else {const gap=delta(p,v.routeStableP??v.p),z=lane(v);if(gap>.002&&gap<.035&&z.f<-((v.length||45)+(c.length||45))*.5&&Math.abs(z.l)<half*1.5){c.aiPassSuccess=(c.aiPassSuccess||0)+1;state.pass=null;}}}
 const lead=cars.filter(o=>{const z=lane(o);return z.f>15&&z.f<Math.max(100,dist+35)&&Math.abs(z.l)<((o.width||35)+(c.width||35))*.5+9&&(o.speed||0)<speed+(level===2?10:-3);}).sort((u,v)=>lane(u).f-lane(v).f)[0];
 const at=off=>({x:target.x+nx*(off-baseOffset),y:target.y+ny*(off-baseOffset)});
 if(race.time>=state.next){state.next=race.time+[.25,.18,.13][level];
  const bend=K.angleDiff(tangent(phase+55/len),tangent(phase-55/len)),apex=clamp(bend*28,-20,20)*style.apex;
  const drift=Math.sin((phase*3+(c.id%5)*.21)*Math.PI*2)*8;
  const preferred=clamp(baseOffset+apex*[.20,.55,.72][level]+(style.bias+drift)*[.50,.72,.90][level],-limit,limit);
  const hazards=(options.obstacles||[]).filter(o=>(o.solid!==false||o.movable)&&!o.pocketed&&Number.isFinite(o.r)&&Math.hypot(o.x-c.x,o.y-c.y)<dist+130);
  const oils=(race.oils||[]).filter(o=>o.owner!==c.id&&(o.t??1)>0&&!o.deskDeck&&Math.hypot(o.x-c.x,o.y-c.y)<dist+130);
  const pickups=level>0&&!c.item?(race.pickups||[]).filter(o=>(o.cool<=0||race.powerBalanceV1&&o.cool<=Math.min(1.25,Math.max(0,delta(o.segment,p)*len-18)/Math.max(90,speed)+.10))&&Math.hypot(o.x-c.x,o.y-c.y)<dist+70&&delta(o.segment,p)>0&&delta(o.segment,p)*len<dist+70):[];const choices=[preferred,baseOffset,0,-limit*.85,limit*.85,state.offset];if(level===2)choices.push(-limit*.48,limit*.48,-limit*.22,limit*.22);if(pickups.length){const o=pickups[0];choices.push(clamp((o.x-base.x)*nx+(o.y-base.y)*ny,-limit,limit));}if(lead&&level>0){const z=lane(lead),side=z.l>=0?-1:1;choices.push(side*limit,-side*limit);}
  function score(off){const end=at(off);if(!valid(end))return Infinity;let cost=Math.abs(off-preferred)*.30+Math.abs(off-state.offset)*.18;for(const u of [.45,.78,1]){const ph=p+delta(phase,p)*u,center=point(ph),h=tangent(ph),d=current+(off-current)*u,pt={x:center.x-Math.sin(h)*d,y:center.y+Math.cos(h)*d};if(u===1){pt.x=end.x;pt.y=end.y;}if(Math.abs(d)>limit+10)return Infinity;
    for(const o of hazards){const r=o.r+(c.width||35)*.5+7,sep=Math.hypot(pt.x-o.x-(o.vx||0)*Math.min(.5,horizon*u),pt.y-o.y-(o.vy||0)*Math.min(.5,horizon*u));if(sep<r)cost+=130+(r-sep)*8;}
    for(const o of oils){const r=(o.r||31)+(c.width||35)*.35,sep=Math.hypot(pt.x-o.x,pt.y-o.y);if(sep<r)cost+=60+(r-sep)*3;}
    for(const o of cars){const t=horizon*u,px=o.x+Math.cos(o.a??a0)*(o.speed||0)*t,py=o.y+Math.sin(o.a??a0)*(o.speed||0)*t,dx=px-pt.x,dy=py-pt.y,f=dx*Math.cos(h)+dy*Math.sin(h),l=-dx*Math.sin(h)+dy*Math.cos(h),wide=((c.width||35)+(o.width||35))*.5+5,long=((c.length||45)+(o.length||45))*.5+8;if(Math.abs(f)<long+18&&Math.abs(l)<wide+8)cost+=(Math.max(0,1-Math.abs(f)/(long+18))*Math.max(0,1-Math.abs(l)/(wide+8)))*420;}
   }if(lead&&level>0&&Math.abs(off-current)>18)cost-=9*style.pass;if(state.pass&&Math.sign(off-current)===state.pass.side)cost-=8;if(pickups.length){const sep=Math.min(...pickups.map(o=>Math.hypot(end.x-o.x,end.y-o.y)));cost-=Math.max(0,30-sep)*(race.powerBalanceV1?1.25:1)*(.35+(style.name==='strategic'?.5:0)+(race.trackId==='colazione-turbo'&&level===2?.8:0));}return cost;}
  const ranked=choices.map(v=>clamp(v,-limit,limit)).map(off=>({off,cost:score(off)})).sort((a,b)=>a.cost-b.cost);const best=ranked[0];if(best&&Number.isFinite(best.cost)){state.offset=best.off;c.aiLinePlans=(c.aiLinePlans||0)+1;c.aiLineOffsetSum=(c.aiLineOffsetSum||0)+Math.abs(best.off);const bucket=best.off<-12?'aiLineLeftPlans':best.off>12?'aiLineRightPlans':'aiLineCenterPlans';c[bucket]=(c[bucket]||0)+1;if(lead&&level>0&&!state.pass&&Math.abs(best.off-current)>20&&race.time>=(c.racingPassCooldown||0)){state.pass={carId:lead.id,otherRespawns:lead.shortcutRespawns||0,side:Math.sign(best.off-current),until:race.time+1.6};c.racingPassCooldown=race.time+1.8;c.aiPassAttempts=(c.aiPassAttempts||0)+1;}}
 }
 const q=at(clamp(state.offset,-limit,limit));return valid(q)?q:target;
}
window.TTRRacingIntelligence=Object.freeze({plan,personality,profiles});})();
