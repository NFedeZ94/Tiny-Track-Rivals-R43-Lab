/* Bagno R8 local pilot: open recessed washbasin; exact RC33 path unchanged. */
(()=>{'use strict';const T=window.TTRBathTrack,K=window.TTRCore;
const spec=Object.freeze({x:1840,y:1390,rx:330,ry:410,rim:.93,duration:2.4,waterBottom:-104,waterTop:-.8});
const smooth=u=>{u=K.clamp(u,0,1);return u*u*(3-2*u);};
function open(r){return !r.bathFoamPilot||r.bathFoamPilot.state==='open';}
function level(r){const g=r.bathFoamPilot;return !g||g.state==='open'?1:g.state==='closed'?0:smooth((r.time-g.openingAt)/spec.duration);}
function create(r){r.bathFoamPilot={state:'closed',openingAt:null,openedAt:null,duration:spec.duration,falls:0,openedLap:null};}
function step(r,SND){const g=r.bathFoamPilot;if(!g||r.countdown>0||r.paused||r.finished)return;
 if(g.state==='closed'&&r.cars.some(c=>!c.eliminated&&(c.lapsCompleted||0)>=1)){g.state='opening';g.openingAt=r.time;g.openedLap=1;SND?.sfx('waterFlow');}
 if(g.state==='opening'&&r.time-g.openingAt>=spec.duration-1e-8){g.state='open';g.openedAt=r.time;SND?.sfx('impact');}
}
function basin(x,y){return ((x-spec.x)/spec.rx)**2+((y-spec.y)/spec.ry)**2<spec.rim**2;}
function unsupported(c,r){if(!r.bathFoamPilot||open(r)||c.done||c.eliminated||c.jump>0||c.respawnGrace>0)return false;return basin(c.x,c.y);}
function contact(c,old,r,SND){if(!unsupported(c,r))return false;r.bathFoamPilot.falls++;return true;}
function height(t){return 0;}
function draw(g,r){if(!r.bathFoamPilot)return;const u=level(r),rx=spec.rx,ry=spec.ry;g.save();
 g.fillStyle='#ced6d0';g.beginPath();g.ellipse(spec.x,spec.y,rx,ry,0,0,2*Math.PI);g.fill();
 g.fillStyle='#758788';g.beginPath();g.ellipse(spec.x,spec.y,rx*.93,ry*.93,0,0,2*Math.PI);g.fill();
 g.fillStyle='#408ba5';g.beginPath();g.ellipse(spec.x,spec.y,rx*(.42+.51*u),ry*(.42+.51*u),0,0,2*Math.PI);g.fill();
 if(u>.86){g.fillStyle='rgba(250,255,255,'+((u-.86)/.14)+')';for(let i=24;i<111;i+=3){let t=i/128,p=T.shortcutSamples[i],a=T.shortcutTangent(t);for(let j of [-2,-1,0,1,2]){const d=T.shortcutHalfAt(t)*j*.34+5*Math.sin(i*1.93+j*.64),x=p.x-Math.sin(a)*d,y=p.y+Math.cos(a)*d;if(basin(x,y)||(open(r)&&((x-spec.x)/spec.rx)**2+((y-spec.y)/spec.ry)**2<=1.16**2)){g.beginPath();g.arc(x,y,10+i%6,0,2*Math.PI);g.fill();}}}}
 g.restore();}
window.TTRBathFoamPilot=Object.freeze({spec,open,level,create,step,contact,height,draw,unsupported,basin});})();
