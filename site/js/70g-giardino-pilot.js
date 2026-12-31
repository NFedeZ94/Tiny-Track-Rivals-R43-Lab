/* Giardino Mini GP R1 — local native stage pilot; original route and physics. */
(()=>{
'use strict';
const G=window.Garden,T=window.TTRGardenTrack,K=window.TTRCore,cell=80;
const curbs=[];
for(const [i,pts] of window.GardenCurbs.entries()){
 if(pts.length<2)continue;
 const a=pts[0],b=pts.at(-1),q={x:(a[0]+b[0])/2,y:(a[1]+b[1])/2},angle=Math.atan2(b[1]-a[1],b[0]-a[0]),length=Math.hypot(b[1]-a[1],b[0]-a[0]);
 if(length<8||pts.some(([x,y])=>G.shortcuts.some(s=>s.nearest({x,y}).distance<s.half+20))||T.props.some(o=>K.distance(o,q)<o.r+14))continue;
 curbs.push(Object.freeze({...q,a:angle,length,r:9,solid:true,index:i}));
}
const HG_GARDEN_REMOVED=/*HG_GARDEN_REMOVED*/[{"sourceOffset":336,"index":345,"x":2126.0485,"y":1514.5059999999999},{"sourceOffset":337,"index":346,"x":2162.157,"y":1499.888},{"sourceOffset":338,"index":347,"x":2197.142,"y":1482.766},{"sourceOffset":339,"index":348,"x":2230.6994999999997,"y":1463.0085},{"sourceOffset":340,"index":349,"x":2262.1915,"y":1440.134}];
for(const r of HG_GARDEN_REMOVED){const o=curbs[r.sourceOffset];if(!o||o.index!==r.index||Math.hypot(o.x-r.x,o.y-r.y)>.005)throw Error('Garden curb exclusion mismatch '+r.index);}
const removedSet=new Set(HG_GARDEN_REMOVED.map(o=>o.index));for(let i=curbs.length-1;i>=0;i--)if(removedSet.has(curbs[i].index))curbs.splice(i,1);
const grid=new Map;for(const o of curbs){const key=Math.floor(o.x/cell)+','+Math.floor(o.y/cell);if(!grid.has(key))grid.set(key,[]);grid.get(key).push(o);}
const tangent=(b,u)=>{const a=b.point(u-.003),z=b.point(u+.003);return Math.atan2(z.y-a.y,z.x-a.x);};
// Each barrier is on the isolated branch, never on a main-road arm. Both use a
// plant-themed hinged lattice, with actual collision removed only after motion.
const gates=G.shortcuts.map((b,i)=>{
 let u=Array.from({length:31},(_,j)=>.20+j*.02).filter(u=>G.main.nearest(b.point(u)).distance>G.half+40&&b.halfAt(u)<45).sort((a,z)=>Math.abs(a-.38)-Math.abs(z-.38))[0];
 if(u===undefined)u=.35;
 const q=b.point(u),a=tangent(b,u),w=b.halfAt(u),posts=[-w*.68,0,w*.68].map(d=>({x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d,r:11,solid:true}));
 if(posts.some(o=>G.main.nearest(o).distance<G.half+12))throw Error('Garden gate overlaps main road '+b.id);
 return Object.freeze({id:b.id,u,q,a,w,posts,trigger:b.entry-.075,duration:i?1.35:1.55});
});
function create(r){r.gardenPilot={gates:gates.map(g=>({id:g.id,state:'closed',openingAt:null,openedAt:null})),curbContacts:0,gateContacts:0};}
const open=(r,id)=>!r?.gardenPilot||r.gardenPilot.gates.find(g=>g.id===id)?.state==='open';
function step(r,SND){
 if(!r.gardenPilot)return;
 const lead=Math.max(...r.cars.filter(c=>!c.eliminated).map(c=>(c.lapsCompleted||0)+(c.routeStableP??c.p??0)));
 r.gardenPilot.gates.forEach((s,i)=>{const g=gates[i];if(s.state==='closed'&&lead>=1+g.trigger){s.state='opening';s.openingAt=r.time;SND?.sfx('environmentWarning');}if(s.state==='opening'&&r.time-s.openingAt>=g.duration-1e-8){s.state='open';s.openedAt=s.openingAt+g.duration;SND?.sfx('impact');}});
 r.regole3d.aperto=r.gardenPilot.gates.every(s=>s.state==='open');
}
function collide(c,r){
 if(!r.gardenPilot||c.onBridge||c.jump>0||c.done||c.eliminated||c.tableFalling>0||c.respawnGrace>0)return;
 const ix=Math.floor(c.x/cell),iy=Math.floor(c.y/cell);
 for(let x=ix-1;x<=ix+1;x++)for(let y=iy-1;y<=iy+1;y++)for(const o of grid.get(x+','+y)||[]){
 if(K.resolvePropContact(c,o,{fixed:true,restitution:.08})){r.gardenPilot.curbContacts++;r.regole3d.conti.strusciate++;}}
 // Missing deck remains unavailable via the existing branch validator; no invisible posts.
}
window.TTRGardenPilot=Object.freeze({curbs,gates,create,step,open,collide,tangent});
})();


/* Garden V2.1: source SASSI and gate schedule, no artificial solid barrier. */
(()=>{'use strict';
 const G=window.GardenV21,V=G.v21,T=window.TTRGardenTrackV21,K=window.TTRCore;
 const curbs=V.SASSI.map((o,index)=>Object.freeze({x:o.x*45,y:o.z*45,a:o.a,side:o.l,length:.55*45,r:.24*45,solid:false,index}));
 const tangent=(b,u)=>{const a=b.point(u-.003),z=b.point(u+.003);return Math.atan2(z.y-a.y,z.x-a.x);};
 const gates=G.shortcuts.map((b,i)=>Object.freeze({id:b.id,trigger:G.phase(i?26.77:3.21),lap:i?2:1,duration:i?2.43:1.46,u:V.RAMI[i].barriera/V.RAMI[i].T.LUNG}));
 // R23: the prior fixed boulders are restored at their original route-adjacent
 // sites, with a small inward/backward correction to clear V2.1 kerbs and entry.
 // Their 46px diameter is smaller than the old 54px, preserving both lanes' total width.
 const fixedRocks=Object.freeze(window.TTRGardenTrack.movable.filter(o=>o.gardenObject==='rock').map((o,i)=>{
  const n=G.main.nearest(o),scale=Math.min(1,70/n.distance),a=G.tangent(n.p),back=i===3?16:0,x=n.x+(o.x-n.x)*scale-back*Math.cos(a),y=n.y+(o.y-n.y)*scale-back*Math.sin(a);
  return Object.freeze({type:'garden-rock',gardenObject:'rock',r23FixedRock:true,solid:true,movable:false,r:23,x,y,homeX:x,homeY:y,homeA:o.a,a:o.a,variant:i,vx:0,vy:0,spin:0});
 }));
 // R42: retain the original four-rock layout for older proofs and mixed peers.
 // The new five-rock layout reuses the same radius and the same native road,
 // with the water-sector boulder moved to the pre-finish approach.
 const placedRock=(p,side,i)=>{const q=G.offset(p,side);return Object.freeze({...fixedRocks[0],x:q.x,y:q.y,homeX:q.x,homeY:q.y,a:q.a,homeA:q.a,variant:i});};
 const fixedRocksR42=Object.freeze([placedRock((G.shortcuts[1].exit+.946)/2,70,0),...fixedRocks.slice(1),placedRock(.787,70,4)]);
 // The fastest current boost is 1.60 x vehicle max. Earlier gates had identical
 // 447px warning distance despite different 1.46s/2.43s animations. Keep the
 // approved lap numbers, but provide ~0.6/0.8 seconds of steering lead time.
 const gatesR23=gates.map((g,i)=>Object.freeze({...g,trigger:G.phase(i?22:.65)}));

 function create(r,props){
  const revised=r.r23GardenV1===true,activeGates=revised?gatesR23:gates;
  r.gardenPilot={v21:true,r23GardenV1:revised,gates:activeGates.map(g=>({id:g.id,state:'closed',openingAt:null,openedAt:null,duration:g.duration})),curbContacts:0,gateContacts:0};
  if(revised&&Array.isArray(props)&&!props.some(o=>o.r23FixedRock))props.push(...(r.r42GardenRocksV1===true?fixedRocksR42:fixedRocks).map(o=>({...o})));
  // A soft berry/acorn is bigger and visible but is NOT a rigid stone. The
  // fixed rocks retain their authoritative contact geometry completely.
  if(r.r43TrackFixesV1===true&&Array.isArray(props))for(const o of props)if(!o.solid&&o.movable&&['berry','acorn'].includes(o.gardenObject)){
   o.r=o.gardenObject==='berry'?8.55:9.9;
   o.mass=.055;o.r43SoftFruit=true;
  }
 }
 const open=(r,id)=>!r?.gardenPilot||r.gardenPilot.gates.find(g=>g.id===id)?.state==='open';
 function step(r,SND){if(!r.gardenPilot)return;const lead=Math.max(...r.cars.filter(c=>!c.eliminated).map(c=>(c.lapsCompleted||0)+(c.routeStableP??c.p??0)));
  r.gardenPilot.gates.forEach((s,i)=>{const g=(r.gardenPilot.r23GardenV1?gatesR23:gates)[i];if(s.state==='closed'&&lead>=g.lap+g.trigger){s.state='opening';s.openingAt=r.time;SND?.sfx('environmentWarning');}if(s.state==='opening'&&r.time-s.openingAt>=g.duration-1e-8){s.state='open';s.openedAt=s.openingAt+g.duration;SND?.sfx('impact');}});
  r.regole3d.aperto=r.gardenPilot.gates.every(s=>s.state==='open');}
 function collide(c,r){if(!r.gardenPilot||c.onBridge||c.done||c.eliminated||c.tableFalling>0||c.respawnGrace>0)return;
  const n=G.main.nearest(c),a=G.tangent(n.p),transverse=Math.abs(Math.sin(c.a-a))*Math.abs(c.speed)/45;
  const d=V.contatto(c.x/45,c.y/45);if(d<.025)c.gardenPastCurb=false;
  if(!c.gardenPastCurb&&d>.31&&c.jump<=0&&Math.abs(c.speed)>1.18*45){c.gardenPastCurb=true;r.gardenPilot.curbContacts++;r.regole3d.conti.scavalcate++;if(transverse>.48){c.jump=c.jumpTotal=.185;}}
  const s=n.p*V.T.LUNG,last=c.gardenPrevS;c.gardenPrevS=s;
  if(c.jump<=0&&Math.abs(c.speed)>1.45*45&&Number.isFinite(last)&&Math.abs(s-last)<.37&&r.time>(c.gardenTubeUntil||0)){
   const tube=V.TUBI.find(t=>(s-t.stacco)*(last-t.stacco)<=0&&Math.abs(s-t.stacco)<.23);
   if(tube){c.jump=c.jumpTotal=.21;c.gardenTubeUntil=r.time+.361;c.gardenTubeJumps=(c.gardenTubeJumps||0)+1;}
  }
 }
 window.TTRGardenPilotV21=Object.freeze({curbs,gates,gatesR23,fixedRocks,fixedRocksR42,create,step,open,collide,tangent});
 const legacy={Garden:window.Garden,GardenRules:window.GardenRules,TTRGardenTrack:window.TTRGardenTrack,TTRGardenRules:window.TTRGardenRules,TTRGardenPilot:window.TTRGardenPilot};
 const variant={Garden:G,GardenRules:window.GardenRulesV21,TTRGardenTrack:T,TTRGardenRules:window.TTRGardenRulesV21,TTRGardenPilot:window.TTRGardenPilotV21};
 window.TTRGardenSelectV21=enabled=>Object.assign(window,enabled?variant:legacy);
})();
