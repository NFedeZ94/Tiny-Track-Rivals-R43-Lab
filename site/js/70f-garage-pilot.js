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
const chat=window.TTRGarageChatV22,chatCurbs=chat?.curbs||[];
const chatGrid=new Map;for(const o of chatCurbs){const key=Math.floor(o.x/cell)+','+Math.floor(o.y/cell);if(!chatGrid.has(key))chatGrid.set(key,[]);chatGrid.get(key).push(o);}
function curbsFor(r){return r.chatTracksV1?chatCurbs:curbs;}
function create(r){r.garagePilot={state:'closed',openingAt:null,openedAt:null,curbContacts:0,gateContacts:0};}
const open=r=>!r?.garagePilot||r.garagePilot.state==='open';
function step(r,SND){
 const s=r.garagePilot;if(!s)return;
 const phase=r.chatTracksV1?chat.gates.p:.59;
 if(s.state==='closed'&&r.cars.some(c=>!c.eliminated&&((c.lapsCompleted||0)>=2||c.lapsCompleted===1&&(c.routeStableP??c.p)>=phase&&(c.routeStableP??c.p)<.95))){s.state='opening';s.openingAt=r.time;SND?.sfx('environmentWarning');}
 follow(r,s.openingAt,SND);
}
function follow(r,mossa,SND){
 const s=r.garagePilot,R=r.regole3d;if(!s)return;
 if(r.chatTracksV1&&(mossa===null||s.openingAt!==null&&s.openingAt!==mossa)){
  // New elimination round or reconnect to a newly opening bridge: reset the
  // local presentation from the authoritative timestamp, never retain an old leaf.
  s.state='closed';s.openingAt=s.openedAt=null;R.mossa=null;R.aperto=false;
 }
 if(mossa===null)return;
 if(s.state==='closed'){s.state='opening';s.openingAt=mossa;}
 R.mossa=s.openingAt;
 const duration=r.chatTracksV1?chat.gates.duration:1.5;
 if(s.state==='opening'&&r.time-s.openingAt>=duration-1e-8){s.state='open';s.openedAt=s.openingAt+duration;R.aperto=true;for(const o of R.cancello)o.solid=false;SND?.sfx('impact');}
}
function collide(c,r){
 if(!r.garagePilot||c.onBridge||c.deskExitRamp||c.jump>0||c.done||c.eliminated||c.tableFalling>0)return;
 const ix=Math.floor(c.x/cell),iy=Math.floor(c.y/cell);
 if(r.chatTracksV1){
  // Authored V2.2 curb nuts remain fixed but the wheels climb over them.
  // Unlike old solid kerbs this never imparts a blocking/reversing impulse.
  let nearest=Infinity;
  for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of chatGrid.get(x+','+y)||[]){
   const d=Math.hypot(c.x-o.x,c.y-o.y);nearest=Math.min(nearest,d);
  }
  const strength=K.clamp(1-nearest/23.7,0,1),prev=c.garageNutStrength||0;c.garageNutStrength=strength;
  if(strength>.14&&prev<=.14&&Math.abs(c.speed)>45&&!(c.jumpCd>0)){
   c.jump=c.jumpTotal=.13;c.jumpCd=.24;c.speed*=.985;r.garagePilot.curbContacts++;r.regole3d.conti.scavalcate++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;
  }
  const p=chat.pista,phase=K.mod(c.routeStableP??c.p,1),s=phase*p.T.LUNG;
  const last=c.garageSpringAt;
  if(last!=null&&last<p.MOLLA.stacco&&s>=p.MOLLA.stacco&&s-last<2&&Math.abs(c.speed)>85&&!(c.jumpCd>0)){
   c.jump=c.jumpTotal=.58;c.jumpCd=.85;r.garagePilot.springJumps=(r.garagePilot.springJumps||0)+1;
  }
  c.garageSpringAt=s;return;
 }
 for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of grid.get(x+','+y)||[]){
 if(K.resolvePropContact(c,o,{fixed:true,restitution:.1})){r.garagePilot.curbContacts++;r.regole3d.conti.strusciate++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;}
 }
}
const gateCenter=T.shortcutPoint(.40),angle=T.shortcutTangent(),gatePosts=[-22,0,22].map(d=>({x:gateCenter.x-Math.sin(angle)*d,y:gateCenter.y+Math.cos(angle)*d,r:11,solid:true}));
function gateCollide(c,r){/* Closed route is enforced by original branch entry; no artificial posts. */}
window.TTRGaragePilot=Object.freeze({curbs,curbsFor,create,step,follow,open,collide,gateCollide,gateCenter,gatePosts,angle});
})();
