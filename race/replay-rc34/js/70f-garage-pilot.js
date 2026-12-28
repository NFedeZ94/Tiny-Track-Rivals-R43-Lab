/* Garage Grid R2: shared deterministic physical gate and immovable curbs. */
(()=>{
'use strict';
const T=window.TTRGarageTrack,K=window.TTRCore,cell=80;
const clamp=K.clamp;
const curbs=[];
for(let i=0;i<640;i+=3){
 const p=i/640,q=T.point(p),a=T.tangent(p);
 for(const side of [-1,1]){
  const o={x:q.x-Math.sin(a)*side*(T.laneHalf+9),y:q.y+Math.cos(a)*side*(T.laneHalf+9),r:10,a,side,solid:true};
  if(T.shortcutNearest(o).distance<T.bridgeHalf+45||K.nearestTrack(o,T.points).distance<T.laneHalf+4||T.props.some(v=>K.distance(o,v)<v.r+o.r+3))continue;
  curbs.push(Object.freeze(o));
 }
}
const HG_GARAGE_REMOVED=/*HG_GARAGE_REMOVED*/[];
const removeSet=new Set();for(const r of HG_GARAGE_REMOVED){const o=curbs[r.index];if(!o||Math.hypot(o.x-r.x,o.y-r.y)>.005||removeSet.has(r.index))throw Error('Garage curb exclusion mismatch '+r.index);removeSet.add(r.index);}
for(let i=curbs.length-1;i>=0;i--)if(removeSet.has(i))curbs.splice(i,1);
const grid=new Map;for(const o of curbs){const key=Math.floor(o.x/cell)+','+Math.floor(o.y/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(o);}
function create(r){r.garagePilot={state:'closed',openingAt:null,openedAt:null,curbContacts:0,gateContacts:0};}
const open=r=>!r?.garagePilot||r.garagePilot.state==='open';
function step(r,SND){
 const s=r.garagePilot;if(!s)return;
 if(s.state==='closed'&&r.cars.some(c=>!c.eliminated&&((c.lapsCompleted||0)>=2||c.lapsCompleted===1&&(c.routeStableP??c.p)>=.59&&(c.routeStableP??c.p)<.95))){s.state='opening';s.openingAt=r.time;SND?.sfx('environmentWarning');}
 follow(r,s.openingAt,SND);
}
function follow(r,mossa,SND){
 const s=r.garagePilot,R=r.regole3d;if(!s||mossa===null)return;
 if(s.state==='closed'){s.state='opening';s.openingAt=mossa;}
 R.mossa=s.openingAt;
 if(s.state==='opening'&&r.time-s.openingAt>=1.5-1e-8){s.state='open';s.openedAt=s.openingAt+1.5;R.aperto=true;for(const o of R.cancello)o.solid=false;SND?.sfx('impact');}
}
function collide(c,r){
 if(!r.garagePilot||c.onBridge||c.deskExitRamp||c.jump>0||c.done||c.eliminated||c.tableFalling>0)return;
 const ix=Math.floor(c.x/cell),iy=Math.floor(c.y/cell);
 for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of grid.get(x+','+y)||[]){
 if(K.resolvePropContact(c,o,{fixed:true,restitution:.1})){r.garagePilot.curbContacts++;r.regole3d.conti.strusciate++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;}
 }
}
const gateCenter=T.shortcutPoint(.40),angle=T.shortcutTangent(),gatePosts=[-22,0,22].map(d=>({x:gateCenter.x-Math.sin(angle)*d,y:gateCenter.y+Math.cos(angle)*d,r:11,solid:true}));
function gateCollide(c,r){/* Closed route is enforced by original branch entry; no artificial posts. */}
window.TTRGaragePilot=Object.freeze({curbs,create,step,follow,open,collide,gateCollide,gateCenter,gatePosts,angle});
})();
