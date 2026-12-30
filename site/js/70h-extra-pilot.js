/* TTR native extra-track preview, isolated local build only. Existing route validators remain authoritative. */
(()=>{'use strict';
const K=window.TTRCore,cell=80;
const specs={'playroom-panic':[.37],'laundry-slide':[.50],'terrazza-veloce':[.50],'lab-finale':[.35,.30]};
const cache=new Map;
const HG_CURB_EXCLUSIONS=/*HG_CURB_EXCLUSIONS*/{"laundry-slide":[{"index":181,"x":2069.8227721518992,"y":1930},{"index":184,"x":2137.628601265824,"y":1930}]};
function filterCurbs(id,curbs,grid){const rows=HG_CURB_EXCLUSIONS[id]||[];if(!rows.length)return;const seen=new Set();for(const r of rows){const o=curbs[r.index];if(!o||Math.hypot(o.x-r.x,o.y-r.y)>.005||seen.has(r.index))throw Error('curb exclusion mismatch '+id+' '+r.index);seen.add(r.index);}const keep=curbs.filter((_,i)=>!seen.has(i));curbs.splice(0,curbs.length,...keep);grid.clear();for(const o of curbs){const key=Math.floor(o.x/cell)+','+Math.floor(o.y/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(o);}}

function track(id){return window.TTRSeason.get(id)?.track;}
function branches(id,T){return T.shortcuts;}
// R24: intentional gaps only along sustained straight rows. Canonical
// indices remain unchanged (replay/event IDs); the same mask feeds rendering.
function spacingMask(id,T,curbs){
 const removed=new Set(),angleGap=(a,b)=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)));
 for(const side of [-1,1]){
  const row=curbs.filter(o=>o.side===side);let run=[];
  const flush=()=>{if(run.length>=6)for(let k=side>0?2:1;k<run.length-1;k+=3)removed.add(run[k]);run=[];};
  for(let i=2;i<row.length-2;i++){
   const w=row.slice(i-2,i+3),o=row[i],straight=w.every((v,j)=>angleGap(v.a,o.a)<.075&&(!j||(Math.hypot(v.x-w[j-1].x,v.y-w[j-1].y)>2.5&&Math.hypot(v.x-w[j-1].x,v.y-w[j-1].y)<46)));
   if(straight)run.push(o);else flush();
  }flush();
  // Lab's very tight inner bends contain overlapping anchors (centres only
  // 2–12 units apart for radius 9). Remove only an overlapping middle anchor
  // flanked by two retained same-side neighbours; their new span stays <=24,
  // tighter than the normal 34-unit spacing. No curve opening is created.
  if(id==='lab-finale')for(let i=1;i<row.length-1;i++){
   const a=row[i-1],b=row[i],c=row[i+1];if(removed.has(a)||removed.has(b)||removed.has(c))continue;
   const d=Math.hypot(a.x-b.x,a.y-b.y),e=Math.hypot(b.x-c.x,b.y-c.y),span=Math.hypot(a.x-c.x,a.y-c.y);
   if(Math.min(d,e)<12&&Math.max(d,e)<=16&&span<=24&&angleGap(a.a,b.a)<.4&&angleGap(b.a,c.a)<.4)removed.add(b);
  }
 }
 return removed;
}
function compile(id){if(cache.has(id))return cache.get(id);const T=track(id),bs=branches(id,T),points=T.points,N=Math.max(1,Math.ceil(T.length/34)),width=p=>typeof T.width==='function'?T.width(p):points[Math.floor(K.mod(p,1)*points.length)]?.halfWidth??T.laneHalf,objects=[...(T.props||[]),...(T.movable||[])],curbs=[],grid=new Map;
 const radius=o=>o.r??o.radius??Math.min(140,Math.hypot(o.length||0,o.width||0)/2);
 const road=q=>K.nearestTrack(q,points);
 for(let i=0;i<N;i++){const p=i/N;if(p<.008||p>.992)continue;const q=T.point(p),a=T.tangent(p),w=width(p);for(const side of [-1,1]){
  const o={x:q.x-Math.sin(a)*side*(w+10),y:q.y+Math.cos(a)*side*(w+10),a,side,r:9,length:22,solid:true};const near=road(o);
  if(near.distance<width(near.p)+4||bs.some(b=>b.near(o).distance<(b.halfWidth??T.bridgeHalf)+48)||objects.some(v=>Math.hypot(o.x-v.x,o.y-v.y)<radius(v)+o.r+5))continue;
  curbs.push(Object.freeze(o));const key=Math.floor(o.x/cell)+','+Math.floor(o.y/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(o);
 }}
 filterCurbs(id,curbs,grid);
 const gates=bs.map((b,i)=>{const u=specs[id][i],q=b.at(u),before=b.at(u-.003),after=b.at(u+.003),a=Math.atan2(after.y-before.y,after.x-before.x),w=b.halfWidth??T.bridgeHalf,postCount=Math.max(2,Math.ceil(w*2/20)),posts=Array.from({length:postCount+1},(_,j)=>{const d=-w+2*w*j/postCount;return{x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d,r:11,solid:true}}); const clearance=Math.min(...posts.map(o=>{const n=road(o);return n.distance-width(n.p)-o.r;}));if(clearance<8)throw Error(id+' gate conflicts with ordinary road: '+clearance);return Object.freeze({id:b.id,u,q,a,w,posts,clearance,entry:b.entry,exit:b.exit,trigger:id==='laundry-slide'?0:Math.max(.01,b.entry-.075),duration:1.5+i*.1});});
 const v={T,curbs:Object.freeze(curbs),grid,gates,spacingRemoved:spacingMask(id,T,curbs)};cache.set(id,v);return v;
}
function create(r){const cfg=compile(r.trackId);r.extraPilot={gates:cfg.gates.map(g=>({id:g.id,u:g.u,state:'closed',openingAt:null,openedAt:null,duration:g.duration})),curbContacts:0,gateContacts:0};}
function open(r,id=0){if(!r?.extraPilot)return true;const s=typeof id==='number'?r.extraPilot.gates[id]:r.extraPilot.gates.find(g=>g.id===id);return !!s&&s.state==='open';}
function step(r,SND){const cfg=compile(r.trackId),p=r.extraPilot;let lead=Math.max(...r.cars.filter(c=>!c.eliminated).map(c=>(c.lapsCompleted||0)+K.mod(c.routeStableP??c.p??0,1)));p.gates.forEach((s,i)=>{const g=cfg.gates[i];if(s.state==='closed'&&lead>=1+g.trigger){s.state='opening';s.openingAt=r.time;SND?.sfx('environmentWarning');}if(s.state==='opening'&&r.time-s.openingAt>=s.duration-1e-8){s.state='open';s.openedAt=s.openingAt+s.duration;SND?.sfx('impact');}});r.regole3d.aperto=p.gates.every(g=>g.state==='open');}
// The new authored scene is a different replay identity. Never opt old proof
// scenes in merely because a browser is running newer scripts.
function r22Enabled(r){
 if(r.r22CurbsV1!==true||r.fixedCurbsV1!==true||r.tutorial||r.r28?.cup)return false;
 if(r.careerParityV1===true)return true;
 const scene=s=>s==='palco-r22-low-curbs-v1'||s==='palco-r23-polish-v1'||s==='palco-r24-curb-spacing-v1';
 if((r.mode==='career'||r.mode==='elimination'&&r.careerV2)&&scene(r.careerScene))return true;
 if(r.mode==='trial'&&scene(r.trialScene))return true;
 return !r.certifiedCareer&&!r.careerV2&&!r.careerScene&&!r.trialScene&&!r.proof&&['race','elimination','online'].includes(r.mode);
}
function r24SpacingEnabled(r){
 if(r.r24CurbSpacingV1!==true||r.r23CurbPoseV1!==true||!r22Enabled(r))return false;
 const scene=r.careerScene||r.trialScene;
 return r.careerParityV1||!scene||scene==='palco-r24-curb-spacing-v1';
}
function collide(c,r){if(c.done||c.eliminated||c.tableFalling>0||c.respawnGrace>0)return;const cfg=compile(r.trackId),p=r.extraPilot;
 if(r22Enabled(r)){
  // Immutable low kerbs, like the approved Garage/Garden: wheel contact can
  // make a brief bump, but never shoves the chassis or locks it against a wall.
  // This grid contains only decorative kerbs, NOT props, gates, or table edges.
  if(c.onBridge||c.seasonBranch||c.bridgeFalling>0||c.boxTransit>0){c.r22CurbTouch=false;return;}
  const ix=Math.floor(c.x/cell),iy=Math.floor(c.y/cell),spacing=r24SpacingEnabled(r);let touch=false,impact=0,hit=null;
  const vx=Math.cos(c.a)*c.speed+(c.hitVX||0)+(c.skidVX||0),vy=Math.sin(c.a)*c.speed+(c.hitVY||0)+(c.skidVY||0);
  for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of cfg.grid.get(x+','+y)||[]){
   if(spacing&&cfg.spacingRemoved.has(o)||!K.circleRotatedRect(o,c,o.r))continue;
   touch=true;const force=Math.abs(vx*Math.sin(o.a)-vy*Math.cos(o.a));if(!hit||force>impact){impact=force;hit=o;}
  }
  if(r.r23CurbPoseV1===true&&(r.careerParityV1||!r.careerScene&&!r.trialScene||[r.careerScene,r.trialScene].includes('palco-r23-polish-v1')||[r.careerScene,r.trialScene].includes('palco-r24-curb-spacing-v1'))){
   // Same event and visual suspension impulse as Colazione/Box/Desk. Never
   // put the chassis into airborne physics just because a low kerb is touched.
   if(hit&&!c.r22CurbTouch&&!(c.jump>0)){
    const brush=impact<50,nx=-Math.sin(hit.a)*hit.side,ny=Math.cos(hit.a)*hit.side,lato=Math.sign(-Math.sin(c.a)*nx+Math.cos(c.a)*ny)||1,R=r.regole3d;
    if(R.colpi.length<64)R.colpi.push({auto:r.cars.indexOf(c),pezzo:cfg.curbs.indexOf(hit),forza:impact,lato,struscia:brush,vx:vx/45,vz:vy/45});
    p.curbContacts++;R.conti[brush?'strusciate':'scavalcate']++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;
    if(!brush)c.speed*=.985;
   }
   c.r22CurbTouch=touch;return;
  }
  if(touch&&!c.r22CurbTouch&&!(c.jump>0)&&!(c.jumpCd>0)&&impact>45){
   // Existing jump state can suppress collisions with low props. Do not start it
   // if the predicted 130ms sweep could reach any real obstacle.
   const next={x:c.x+.13*(Math.cos(c.a)*c.speed+(c.hitVX||0)+(c.skidVX||0)),y:c.y+.13*(Math.sin(c.a)*c.speed+(c.hitVY||0)+(c.skidVY||0))},radius=Math.hypot(c.width||28,c.length||45)*.5+12;
   if(!(r.regole3d.oggetti||[]).some(o=>(o.solid||o.movable)&&Number.isFinite(o.r)&&K.segmentCircle(c,next,o,o.r+radius+.13*Math.hypot(o.vx||0,o.vy||0)))){c.jump=c.jumpTotal=.13;c.jumpCd=.24;}
   c.speed*=.985;p.curbContacts++;r.regole3d.conti.scavalcate++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;
  }
  c.r22CurbTouch=touch;return;
 }
 if(!c.onBridge&&!c.seasonBranch&&!c.jump){const ix=Math.floor(c.x/cell),iy=Math.floor(c.y/cell);for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of cfg.grid.get(x+','+y)||[])if(K.resolvePropContact(c,o,{fixed:true,restitution:.10})){p.curbContacts++;r.regole3d.conti.strusciate++;if(c===r.player)r.cordoliMiei=(r.cordoliMiei||0)+1;}}
 // A closed branch is unavailable via its existing entry validator; no artificial collider post.
}
window.TTRExtraPilot=Object.freeze({ids:Object.keys(specs),track,curbs:id=>compile(id).curbs,gates:id=>compile(id).gates,create,step,open,collide,r22Enabled,r24SpacingEnabled,spacingRemoved:id=>{const a=compile(id);return a.curbs.flatMap((o,i)=>a.spacingRemoved.has(o)?[i]:[]);}});
})();
