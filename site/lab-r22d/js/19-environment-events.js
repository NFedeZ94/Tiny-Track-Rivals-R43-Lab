/* TTR 14.24 — Fixed-step environment director. Host authoritative online;
   deterministic schedule in time trial; effects shared by humans and AI. */
(()=>{'use strict';
 const TRACKS=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','sofa-loop'];
 const MODES=['race','career','elimination','trial','online'];
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),smooth=u=>{u=clamp(u,0,1);return u*u*(3-2*u);};
 const DRAG=1.15,SHOT=340,WARNING=1.8;
 const stations=[{x:1350,y:1100,n:12,color:'#a74ebc'},{x:1700,y:1120,n:13,color:'#df8351'}];
 const shotAngles=[Math.PI/2,Math.PI/2-.48,Math.PI/2+.52,Math.PI/2-.75,Math.PI/2+.75,Math.PI/2];
 const trackFor=id=>id==='sofa-loop'?window.TTRSofaTrack:id==='giardino-mini-gp'?window.TTRGardenTrack:id==='desk-drift'?window.TTRDeskTrack:id==='bagno-sprint'?window.TTRBathTrack:id==='garage-grid'?window.TTRGarageTrack:window.TTRCore;
 const point=(T,p)=>T.point?T.point(p):T.trackPoint(p);
 const angle=(T,p)=>T.tangent(p);
 function offset(T,p,d){const q=point(T,p),a=angle(T,p);return{x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d,a};}
 function definitions(id,fixed=false){const T=trackFor(id);if(!T)return [];
   if(id==='colazione-turbo')return [[.036,-57],[.050,-54],[.065,-50]].map(([p,side])=>({kind:'milk',duration:6,warning:2,p,...offset(T,p,side),rx:98.9,ry:52.9,sourceX:625,sourceY:960}));
   if(id==='bagno-sprint')return [{kind:'water',duration:8,warning:2.2,x:1840,y:1260,rx:88,ry:182,a:0,sourceX:1840,sourceY:801.5}];
   if(id==='desk-drift'){const defs=[];for(const p of [.12,.67,.82])defs.push({kind:'paper',duration:6,warning:2,p,...offset(T,p,0),travel:155,len:0,r:28});for(const [p,side] of [[.16,-57],[.21,57],[.46,-57],[.585,57],[.685,-57],[.785,57],[.885,57]])defs.push({kind:'ink',duration:fixed?17:20,warning:2,p,...offset(T,p,side),rx:90,ry:49});return defs;}
   if(id==='giardino-mini-gp'&&window.Garden?.v21){const V=window.Garden.v21,p=V.SPRUZZO;return [{kind:'sprinkler',gardenV21:true,duration:6,warning:0,p:window.Garden.phase(8.76),sourceX:p.x*45,sourceY:p.z*45,x:p.x*45,y:(p.z-2.32)*45,rx:25.65,ry:104.4,a:0}];}
   if(id==='giardino-mini-gp')return window.Garden.events.map(e=>e.kind==='sprinkler'?{kind:e.kind,duration:5,warning:2,p:e.p,...offset(T,e.p,e.side*46),rx:72,ry:45,...Object.fromEntries(Object.entries(offset(T,e.p,e.side*(T.laneHalf+34))).filter(([k])=>k!=='a').map(([k,v])=>['source'+k.toUpperCase(),v]))}:{kind:e.kind,duration:6.5,warning:2,p:e.p,...offset(T,e.p,0),travel:112,len:0,r:31,side:e.side});
   if(id==='garage-grid')return (fixed?[.875]:[.875,.155,.48]).map(p=>({kind:'tyre',duration:fixed?4.5:5.5,warning:2,p,...offset(T,p,0),travel:170,len:0,r:36}));
   if(id==='sofa-loop'&&!fixed)return (T.eventPhases?.battery||[.085,.79,.89]).map((p,i)=>({kind:'battery',p,...offset(T,p,0),warning:1.5,duration:4.2,travel:150,r:17,len:52,side:i%2?1:-1})).concat([{kind:'popcorn-shower',p:T.eventPhases?.popcorn??.14,...offset(T,T.eventPhases?.popcorn??.14,0),warning:1.4,duration:2.5,rx:38,ry:27}]);
   return [];
 }
 const rollingKinds=new Set(['pencil','tyre','acorn','battery','fountain-pen','paper','spring']);
 function enhancedDefs(id,defs){const T=trackFor(id);const roll=(kind,p,r,len=0)=>({kind,p,...offset(T,p,0),warning:2,duration:5.8,travel:(T.laneHalf??T.LANE_HALF)+r+10,r,len});
 if(id==='colazione-turbo')return [...defs,...[.22,.39,.91].flatMap(p=>[-1,1].map(side=>{const h=T.laneHalf??T.LANE_HALF??100;return {kind:'sugar',p,...offset(T,p,side*h*.60),warning:1.2,duration:3.8,rx:72,ry:h*.40,side};}))];
 if(id==='desk-drift')return [...defs.filter(d=>d.kind!=='paper'),...[.12,.27,.39,.55,.67,.82,.91].map(p=>roll('paper',p,28))];
 if(id==='garage-grid'){const sites=[.07,.155,.235,.32,.40,.48,.56,.63,.79,.875,.94].filter(p=>{const q=point(T,p);return T.shortcutNearest(q).distance>T.bridgeHalf+120&&Math.min(p,1-p)>.055;});return sites.flatMap((p,i)=>[{...roll('tyre',p,36),side:i%2?1:-1,duration:7.8,warning:1.55},{...roll('spring',p,21,25),side:i%2?-1:1,warning:1.55,duration:6.5},{kind:'grease-spill',p,...offset(T,p,(i%2?1:-1)*54),duration:8,warning:1.65,rx:86,ry:45}]);}return defs;}
 function trafficSchedule(s,r){const T=trackFor(s.track),length=T.length??T.TRACK_LENGTH;const cars=(r.cars||[]).filter(c=>!c.done&&!c.eliminated&&Number.isFinite(c.p));if(!cars.length)return null;
 if(s.track==='colazione-turbo'){const pool=s.defs.filter(d=>d.kind==='milk');return pool.filter(d=>d.p!==s.lastTrafficPhase)[Math.floor(s.random()*Math.max(1,pool.length-1))]||pool[0];}
 if(s.track==='garage-grid'){const phase=c=>c.routeStableP??c.p,player=r.garagePilot?cars.reduce((a,b)=>(a.lapsCompleted||0)+phase(a)>(b.lapsCompleted||0)+phase(b)?a:b):cars.includes(r.player)?r.player:cars[0],eta=(d,c)=>((d.p-phase(c)+1)%1)*length/clamp(Math.abs(c.speed)||200,100,330),pattern=['tyre','spring','tyre','grease-spill'],kind=pattern[s.index%pattern.length];const candidates=s.defs.filter(d=>d.p!==s.lastTrafficPhase).map(d=>({d,t:eta(d,player),traffic:cars.filter(c=>{const t=eta(d,c);return t>d.warning+1.4&&t<d.warning+d.duration-.6}).length})).filter(x=>x.t>=x.d.warning+1.6&&x.t<=x.d.warning+x.d.duration-.65);const pool=candidates.filter(x=>x.d.kind===kind);const choices=pool.length?pool:candidates.filter(x=>x.d.kind==='tyre'||x.d.kind==='spring');return choices.sort((a,b)=>Math.abs(a.t-4.9)-Math.abs(b.t-4.9)||b.traffic-a.traffic)[0]?.d||null;}
 const pattern=s.track==='garage-grid'?['tyre','spring','tyre','grease-spill']:s.track==='desk-drift'?['ink','paper','paper','ink']:['milk','sugar'];
 const progress=c=>(c.lapsCompleted||0)+(c.routeStableP??c.p),lead=(s.track==='garage-grid'&&cars.includes(r.player)?r.player:cars.reduce((a,b)=>progress(a)>progress(b)?a:b));const eta=(d,c)=>((d.p-(c.routeStableP??c.p)+1)%1)*length/clamp(Math.abs(c.speed)||200,140,300);
 const dWarning=d=>d.warning+.4;
 const pool=s.defs.filter(d=>d.kind===pattern[s.index%pattern.length]&&d.p!==s.lastTrafficPhase).map(d=>({d,eta:eta(d,lead),near:cars.filter(c=>{const t=eta(d,c);return t>=d.warning+.4&&t<=d.warning+d.duration-.4}).length})).filter(x=>x.near>=1&&x.eta>=dWarning(x.d)-.65&&x.eta<=x.d.warning+x.d.duration+.6);
 return pool.sort((a,b)=>b.near-a.near||Math.abs(a.eta-4)-Math.abs(b.eta-4))[0]?.d||null;
 }
 function create(r,props,random=Math.random){for(let i=props.length-1;i>=0;i--)if(props[i].eventBall)props.splice(i,1);
   if(!r||!TRACKS.includes(r.trackId)||!MODES.includes(r.mode)||r.trackId==='sofa-loop'&&['online','trial'].includes(r.mode))return null;
   // RC20: Desk 3D uses one event catalogue on both authoritative server and embedded client.
   // The server intentionally loads the root page (no r22-config.js); the embedded page has environmentV2.
   // Snapshot event 'd' is an index, so differing lists made visible paper and physical ink disagree.
   const garageChat=r.trackId==='garage-grid'&&r.chatTracksV1===true;
   const fixed=r.mode==='trial',box=r.trackId==='box-di-biliardo',desk3d=r.trackId==='desk-drift'&&!!r.regole3d,garage3d=r.trackId==='garage-grid'&&!!r.garagePilot,
     enhanced=!fixed&&(desk3d||garage3d||r.mode!=='online'||window.TTRR22Config?.environmentV2===true)&&['colazione-turbo','desk-drift','garage-grid'].includes(r.trackId),
     defs=garageChat?window.TTRGarageChatV22.events:(enhanced||garage3d&&fixed)?enhancedDefs(r.trackId,definitions(r.trackId,fixed)):definitions(r.trackId,fixed);
   if(r.trackId==='bagno-sprint'&&!fixed){const T=trackFor(r.trackId);for(const [p,side] of [[.20,-42],[.55,42],[.82,-42]]){const q=offset(T,p,side);if(T.shortcutNearest&&T.shortcutNearest(q).distance<170)continue;const brush=T.brushContact(q);if(brush.u>-.20&&brush.u<1.20&&Math.abs(brush.side)<220)continue;if(T.pool&&dist(T.pool,q)<230)continue;defs.push({kind:'soap',p,...q,warning:1.6,duration:7.5,rx:62,ry:34});}}
   if(fixed&&r.trackId==='colazione-turbo')for(const d of defs){d.duration=15;d.rx=86;d.ry=46;}
   const balls=box?stations.map(q=>({...q,type:'box-ball',r:40,solid:true,movable:true,eventBall:true,homeX:q.x,homeY:q.y,vx:0,vy:0})):[];
   props.push(...balls);
   const order=box?(fixed||random()<.5?[0,1,0,1,0,1]:[1,0,1,0,1,0]):defs.map((_,i)=>i);
   return {track:r.trackId,fixed,enhanced,garage3d,garageChat,random,elapsed:0,sugarNext:3+random()*2,sugar:null,sugarDecisions:{avoid:0,slow:0,accept:0},contactsByKind:{},contactSeconds:{},next:fixed?8:r.trackId==='colazione-turbo'?4+random()*2:r.trackId==='bagno-sprint'?2.5+random():r.trackId==='giardino-mini-gp'?2.5+random():r.trackId==='garage-grid'&&enhanced?2.5+random():8+random()*5,index:0,order,defs,balls,lastDeskDef:-1,lastHazardByKind:{},inkDecisions:{avoid:0,slow:0,accept:0},milkDecisions:{avoid:0,slow:0,accept:0},allBalls:props.filter(o=>o.movable&&o.type==='box-ball'),active:null,shots:0,skipped:0,impacts:0,pocketed:0,activations:0,contacts:0,soundAt:-10,log:[],serial:0,lastRemoteSerial:-1};
 }
 function log(s,kind,b){if(s.log.length<128)s.log.push({seq:s.serial+1,kind,t:+s.elapsed.toFixed(3),subject:b?.n??b?.kind??null,...(Number.isFinite(b?.p)?{phase:b.p,x:+b.x.toFixed(1),y:+b.y.toFixed(1)}:{}),...(b?.eventBall&&Number.isFinite(s.active?.angle)?{angle:+s.active.angle.toFixed(3)}:{})});s.serial++;}
 function audible(r,b){return r.player&&!r.player.boxTransit&&dist(r.player,b)<950;}
 function sound(s,r,b,SND,kind){if(s.elapsed-s.soundAt<.12||!audible(r,b))return;s.soundAt=s.elapsed;SND?.sfx(kind);}
 function clearShot(b,r,props,a){if(b.pocketed||Math.hypot(b.vx,b.vy)>3||b.x<240||b.x>2360||b.y<205||b.y>1395)return false;
   const cueDistance=q=>{const dx=q.x-b.x,dy=q.y-b.y,fx=Math.cos(a),fy=Math.sin(a),t=clamp(dx*fx+dy*fy,-215,-b.r);return Math.hypot(dx-fx*t,dy-fy*t);};
   return !r.cars.some(c=>!c.done&&!c.eliminated&&!c.boxTransit&&(dist(c,b)<100||cueDistance(c)<65))&&!props.some(o=>o!==b&&o.solid&&!o.pocketed&&(dist(o,b)<b.r+(o.r||0)+5||cueDistance(o)<(o.r||0)+12));
 }
 // FIX18: schedule shared environmental hazards ahead of the race leader, not the human.
 // First lap: second sprinkler only. Later laps: two distinct sprinklers, with room for acorns.
 function gardenSchedule(s,r){
   const cars=(r.cars||[]).filter(c=>!c.done&&!c.eliminated&&Number.isFinite(c.p));
   const lead=cars.reduce((a,c)=>!a||((c.lapsCompleted||0)+c.p)>((a.lapsCompleted||0)+a.p)?c:a,null);
   if(!lead)return null;
   const p=((lead.routeStableP??lead.p)%1+1)%1,T=trackFor(s.track),speed=clamp(Math.abs(lead.speed)||200,150,290);
   let lap=lead.lapsCompleted;
   if(!Number.isFinite(lap)){if(s.gardenLastP>.85&&p<.15)s.gardenLap=(s.gardenLap||0)+1;lap=s.gardenLap||0;}
   s.gardenLastP=p;
   const pattern=lap===0?[.46,.92]:lap%2?[.098,.35,.646]:[.098,.46,.61,.92];
   const done=(s.gardenScheduled??={}),key=q=>`${r.elim?.round??0}:${lap}:${q.p}`;
   const choices=s.defs.filter(q=>pattern.includes(q.p)&&!done[key(q)]).map(q=>({q,eta:(q.p-p)*T.length/speed})).filter(x=>x.eta>=2.7&&x.eta<=5.2).sort((a,b)=>a.eta-b.eta);
   for(const {q,eta} of choices){
     // Do not start a rolling obstacle that would hide the next required sprinkler.
     if(q.kind==='acorn'&&s.defs.some(d=>d.kind==='sprinkler'&&pattern.includes(d.p)&&!done[key(d)]&&d.p>q.p&&(d.p-q.p)*T.length/speed<q.duration+q.warning-.7))continue;
     done[key(q)]=true;return q;
   }
   return null;
 }
 function step(s,r,props,dt,SND){if(!s||r.paused||r.finished||r.countdown>0)return;
   s.elapsed+=dt;
   if(s.garageChat){
    const a=s.active;if(a){let d=a.def,t=s.elapsed-a.at;if(!a.started&&t>=d.warning){a.started=true;s.activations++;log(s,'active',d);sound(s,r,d,SND,d.kind==='tyre'?'rolling':'environmentWarning');}if(t>=d.warning+d.duration){log(s,'ended',d);s.active=null;s.index++;}return;}
    const d=s.defs[s.index];if(d&&r.cars.some(c=>!c.done&&!c.eliminated&&((c.lapsCompleted||0)>d.lap||((c.lapsCompleted||0)===d.lap&&(c.routeStableP??c.p??0)>=d.p&&(c.routeStableP??c.p??0)<.90)))){
     s.active={def:d,at:s.elapsed,started:false};log(s,'warning',d);sound(s,r,d,SND,'environmentWarning');
    }return;
   }
   if(s.track==='giardino-mini-gp'&&s.defs[0]?.gardenV21){
    const d=s.defs[0],cars=(r.cars||[]).filter(c=>!c.done&&!c.eliminated),prev=s.gardenV21Previous??={};
    // Witness a forward crossing of node 8.76; starting grid behind the line at p≈.99 must not trigger.
    for(const c of cars){const p=((c.routeStableP??c.p??0)%1+1)%1,old=prev[c.id];if(s.gardenTrigger==null&&Number.isFinite(old)&&old<d.p&&p>=d.p&&p-old<.04&&c.speed>=0)s.gardenTrigger=s.elapsed;prev[c.id]=p;}
    if(s.gardenTrigger==null)return;
    const steps=Math.round((s.elapsed-s.gardenTrigger)*60),cycle=Math.floor(steps/600),phase=steps%600;
    if(phase<360){if(!s.active||s.active.cycle!==cycle){s.active={def:d,at:s.gardenTrigger+cycle*10,started:true,cycle};s.activations++;log(s,'active',d);sound(s,r,d,SND,'waterFlow');}}
    else if(s.active){log(s,'ended',d);s.active=null;s.index++;}
    return;
   }
   if(s.enhanced&&s.track==='colazione-turbo'){
     if(s.sugar){const a=s.sugar,age=s.elapsed-a.at,d=a.def;if(!a.started&&age>=d.warning){a.started=true;s.activations++;log(s,'active',d);sound(s,r,d,SND,'rolling');}if(age>=d.warning+d.duration){log(s,'ended',d);s.sugar=null;}}
     if(!s.sugar&&s.elapsed>=s.sugarNext){const choices=s.defs.filter(d=>d.kind==='sugar'&&d.p!==s.lastSugarPhase),cars=(r.cars||[]).filter(c=>!c.done&&!c.eliminated&&Number.isFinite(c.p));const T=trackFor(s.track),length=T.length??T.TRACK_LENGTH;
       const near=choices.filter(d=>cars.some(c=>{const eta=((d.p-(c.routeStableP??c.p)+1)%1)*length/clamp(Math.abs(c.speed)||200,80,330);return eta>=d.warning&&eta<d.warning+d.duration;}));const pool=near.length?near:choices,d=pool[Math.floor(s.random()*pool.length)];if(d){s.sugar={def:d,at:s.elapsed,started:false};s.lastSugarPhase=d.p;s.sugarNext=s.elapsed+7+s.random()*5;log(s,'warning',d);sound(s,r,d,SND,'environmentWarning');}}
   }
   if(s.track==='box-di-biliardo'){
     if(s.active){const a=s.active,b=a.ball;if(!clearShot(b,r,props,a.angle)){s.skipped++;log(s,'cancelled',b);s.active=null;s.index++;s.next=s.elapsed+(s.fixed?3:1.8);return;}
       if(s.elapsed-a.at>=WARNING){s.cueAfter={at:s.elapsed,x:b.x-Math.cos(a.angle)*2*b.r,y:b.y-Math.sin(a.angle)*2*b.r,r:b.r,angle:a.angle};b.vx=Math.cos(a.angle)*SHOT;b.vy=Math.sin(a.angle)*SHOT;s.shots++;s.activations++;log(s,'shot',b);sound(s,r,b,SND,'boxBall');s.active=null;s.index++;s.next=s.elapsed+(s.fixed?9:4.5+s.random()*2);}return;}
     if(s.elapsed<s.next||s.shots>=(s.fixed?6:9))return;const preferred=s.balls[s.order[s.index%s.order.length]],angle=shotAngles[s.index%shotAngles.length];const b=[preferred,...s.balls.filter(o=>o!==preferred)].find(o=>clearShot(o,r,props,angle));
     if(!b){s.skipped++;log(s,'skipped',preferred);s.index++;s.next=s.elapsed+(s.fixed?3:1.8);return;}
     s.active={ball:b,at:s.elapsed,angle};log(s,'warning',b);return;
   }
   if(s.active){const a=s.active,d=a.def,age=s.elapsed-a.at;if(!a.started&&age>=d.warning){a.started=true;s.activations++;log(s,'active',d);sound(s,r,d,SND,({milk:'milkFlow',water:'waterFlow',ink:'inkFlow',pencil:'rolling',tyre:'rolling',acorn:'rolling',sprinkler:'waterFlow',sugar:'rolling',battery:'rolling','popcorn-shower':'rolling',soap:'waterFlow','fountain-pen':'rolling',paper:'rolling',spring:'rolling','grease-spill':'greaseSurface'})[d.kind]);}
     if((s.track==='giardino-mini-gp'||s.enhanced)&&a.started&&!a.nearPlayer&&r.player){const z=zone(s);if(z&&dist(r.player,z)<420){a.nearPlayer=true;log(s,'near-player',d);}}
     if(a.started&&d.kind==='popcorn-shower'&&!a.spawned){a.spawned=true;window.TTRSofaRules?.scatterPopcorn(props,r,d);}
     if(a.started&&d.kind==='water'&&s.elapsed-(a.lastFlowSound??a.at)>1.2){a.lastFlowSound=s.elapsed;sound(s,r,d,SND,'waterFlow');}
     if(age>=d.warning+d.duration){log(s,'ended',d);s.active=null;s.index++;s.next=s.elapsed+(s.enhanced?(s.track==='colazione-turbo'?5+s.random()*3:.65):s.track==='colazione-turbo'?(s.fixed?8:6+s.random()*2):s.fixed?8:s.track==='bagno-sprint'?2.5+s.random()*1.5:s.track==='garage-grid'?4:s.track==='giardino-mini-gp'?(!s.fixed&&r.cars?.some(c=>!c.done&&!c.eliminated&&Number.isFinite(c.p)) ? .25 :1+s.random()*.7):2+s.random()*2);}
     return;
   }
   if(!s.defs.length||s.elapsed<s.next)return;let d=s.defs[s.order[s.index%s.order.length]];
   if(s.track==='giardino-mini-gp'&&!s.fixed&&r.cars?.some(c=>!c.done&&!c.eliminated&&Number.isFinite(c.p))){d=gardenSchedule(s,r);if(!d){s.next=s.elapsed+.12;return;}}
   else if(s.track==='giardino-mini-gp'){const kind=s.index%2?'sprinkler':'acorn',choices=s.defs.filter(q=>q.kind===kind);if(s.fixed)d=choices[Math.floor(s.index/2)%choices.length];else{const used=(s.usedHazardByKind??={})[kind]??=[];let pool=choices.filter(q=>!used.includes(q)&&s.defs.indexOf(q)!==s.lastHazardByKind[kind]);if(!pool.length){used.length=0;pool=choices.filter(q=>s.defs.indexOf(q)!==s.lastHazardByKind[kind]);}
 const player=r.player&&!r.player.done&&!r.player.eliminated?r.player:r.cars?.find(c=>!c.done&&!c.eliminated);if(player&&Number.isFinite(player.p)){const T=trackFor(s.track),speed=clamp(Math.abs(player.speed)||200,150,290),p=player.routeStableP??player.p;const candidates=pool.map(q=>({q,eta:((q.p-p+1)%1)*T.length/speed})).filter(x=>x.eta>=2.7&&x.eta<=5.2).sort((a,b)=>Math.abs(a.eta-4)-Math.abs(b.eta-4));if(!candidates.length){s.next=s.elapsed+.25;return;}d=candidates[0].q;}else d=pool[Math.min(pool.length-1,Math.floor(s.random()*pool.length))];used.push(d);s.lastHazardByKind[kind]=s.defs.indexOf(d);}}
   if(s.enhanced&&r.cars?.some(c=>!c.done&&!c.eliminated&&Number.isFinite(c.p))){d=trafficSchedule(s,r);if(!d){s.next=s.elapsed+.12;return;}s.lastTrafficPhase=d.p;}
   else if(s.track==='desk-drift'||s.track==='colazione-turbo'||s.track==='garage-grid'){
     const kind=s.track==='desk-drift'?(s.fixed?(s.index%2?'ink':'paper'):(s.index%3===2?('paper'):'ink')):s.track==='garage-grid'?(s.garage3d&&s.fixed?['tyre','spring','grease-spill'][s.index%3]:'tyre'):'milk',choices=s.defs.filter(q=>q.kind===kind);
     if(s.fixed)d=choices[Math.floor(s.index/(s.track==='desk-drift'?2:1))%choices.length];
     else if(kind==='milk'){const available=choices.filter(q=>s.defs.indexOf(q)!==s.lastHazardByKind[kind]);const pool=available.length?available:choices;d=pool[Math.min(pool.length-1,Math.floor(s.random()*pool.length))];}else{const used=(s.usedHazardByKind??={})[kind]??=[];let pool=choices.filter(q=>!used.includes(q)&&s.defs.indexOf(q)!==s.lastHazardByKind[kind]);if(!pool.length){used.length=0;pool=choices.filter(q=>s.defs.indexOf(q)!==s.lastHazardByKind[kind]);}if(!pool.length)pool=choices;d=pool[Math.min(pool.length-1,Math.floor(s.random()*pool.length))];used.push(d);}
     s.lastHazardByKind[kind]=s.defs.indexOf(d);
   }
   if(s.track==='bagno-sprint'&&s.defs.some(q=>q.kind==='soap')){const soaps=s.defs.filter(q=>q.kind==='soap');d=s.index%2?soaps[Math.floor(s.index/2)%soaps.length]:s.defs[0];}
   s.active={def:d,at:s.elapsed,started:false};log(s,'warning',d);sound(s,r,d,SND,'environmentWarning');
 }
 function impact(s,r,o,SND){if(!s||!o.eventBall||o.pocketed)return;s.impacts++;sound(s,r,o,SND,'boxBall');}
 function capture(s,r,o,p,SND){if(!s||!o.movable||o.pocketed||p.role!=='hazard')return false;
   const dx=p.x-o.x,dy=p.y-o.y,d=Math.hypot(dx,dy);if(d>(p.rimR||p.r)+o.r+1||o.vx*dx+o.vy*dy<=0||Math.hypot(o.vx,o.vy)<12)return false;
   o.pocketed=true;o.fallFromX=o.x;o.fallFromY=o.y;o.fallAt=s.elapsed;o.fallX=p.x;o.fallY=p.y;o.vx=o.vy=0;o.solid=false;s.pocketed++;log(s,'pocket',o);sound(s,r,p,SND,'boxPocket');return true;
 }
 function zone(s,future=0){const a=s?.active;if(!a?.def)return null;const d=a.def,t=s.elapsed+future-a.at-d.warning;if(t<0||t>=d.duration)return null;
   if(s.garageChat){const age=t+d.warning;if(d.kind==='tyre'){
     const shift=(-3.96+smooth((age-.72)/2.05)*7.94+1.39*smooth((age-2.4)/.91))*45;
     return Math.abs(shift/45)<3.19?{...d,x:d.x-Math.sin(d.a)*shift,y:d.y+Math.cos(d.a)*shift,level:1,roll:smooth((age-.72)/2.05),shift}:null;
    }const level=smooth((age-.82)/.32)*smooth((2.84-age)/.49);return level>0?{...d,level}:null;
   }
   if(d.gardenV21){const level=smooth(t/.55)*smooth((6-t)/.77),oscilla=.88*Math.sin(t*2.7)*level;return {...d,level,oscilla,t,rx:25.65,ry:104.4*level};}
   if(d.kind==='sugar'){const level=Math.min(smooth(t/.65),smooth((d.duration-t)/1.15));return {...d,level,rx:d.rx*(.35+.65*level),ry:d.ry*level,roll:t,r:16*(1-smooth(t/1.6))};}
   if(d.kind==='popcorn-shower')return null;
   const level=Math.min(smooth(t/.85),smooth((d.duration-t)/(d.kind==='milk'?(s.fixed?3:1.6):d.kind==='ink'?2.5:.9)));
   if(rollingKinds.has(d.kind)){const u=d.kind==='acorn'?(t<2.2?.5*smooth(t/2.2):.5+.5*smooth((t-2.2)/(d.duration-2.2))):smooth(t/d.duration),shift=(2*u-1)*d.travel*(d.side||1);return {...d,x:d.x-Math.sin(d.a)*shift,y:d.y+Math.cos(d.a)*shift,a:d.a+(['fountain-pen','spring'].includes(d.kind)?t*(d.kind==='spring'?.85:.65):0),level:1,r:d.kind==='sugar'?d.r*Math.max(.15,1-smooth(t/d.duration)):d.r,roll:t,hop:d.kind==='spring'?Math.abs(Math.sin(t*5.5))*13:d.kind==='paper'?Math.abs(Math.sin(t*7))*5:0};}
   return {...d,level,rx:d.rx*level,ry:d.ry*level};
 }
 function distanceTo(z,c){if(['pencil','fountain-pen','spring','battery'].includes(z.kind)){const dx=c.x-z.x,dy=c.y-z.y,x=dx*Math.cos(z.a)+dy*Math.sin(z.a),y=-dx*Math.sin(z.a)+dy*Math.cos(z.a);return Math.hypot(Math.max(0,Math.abs(x)-z.len*.5),y)-z.r;}
   if(rollingKinds.has(z.kind))return dist(z,c)-z.r;
   const dx=c.x-z.x,dy=c.y-z.y,x=dx*Math.cos(z.a)+dy*Math.sin(z.a),y=-dx*Math.sin(z.a)+dy*Math.cos(z.a);return (Math.hypot(x/Math.max(1,z.rx),y/Math.max(1,z.ry))-1)*Math.min(z.rx,z.ry);
 }
 // Flow reaches the optional ceramic lane, but never applies a positional pull on it.
 function bridgeWaterLevel(s,c){if(!c?.onBridge||c.jump>0||c.done||c.eliminated||c.tableFalling>0)return 0;const z=zone(s);if(z?.kind!=='water'||z.level<.12)return 0;const d=distanceTo(z,c);return z.level*clamp(1-d/Math.max(12,(c.width||36)*.5),0,1);}
 function affected(c,z){if(!z||z.level<.12||c.done||c.eliminated||c.boxTransit>0||c.jump>0||c.tableFalling>0)return false;if(c.onBridge)return false;if(z.gardenV21){const x=c.x/45-z.sourceX/45,d=z.sourceY/45-c.y/45;return d>.14&&d<4.64*z.level&&Math.abs(x-z.oscilla*d*.77)<.57;}if(['water','soap'].includes(z.kind)&&window.TTRBathTrack){const q=window.TTRBathTrack.brushContact(c);if(q.u>=-.12&&q.u<=1.05&&Math.abs(q.side)<140)return false;}if(['acorn','paper','tyre'].includes(z.kind))return window.TTRCore.circleRotatedRect(z,{...c,a:c.a||0},z.r);return distanceTo(z,c)<(c.width||36)*.36;}
 function effect(s,r,c,dt,SND){if(!s)return;
   const sugar=s.sugar?zone({...s,active:s.sugar}):null;
   if(affected(c,sugar)){c.sugarSlow=.16;c.speed*=Math.exp(-dt*.65*sugar.level);s.contactSeconds.sugar=(s.contactSeconds.sugar||0)+dt;if(!c.sugarResidueContact){c.sugarResidueContact=true;s.contacts++;s.contactsByKind.sugar=(s.contactsByKind.sugar||0)+1;c.environmentContacts=(c.environmentContacts||0)+1;if(c===r.player)SND?.sfx('jamSurface');}}else c.sugarResidueContact=false;
   const z=zone(s);if(!affected(c,z)){c.environmentContact=null;return;}
   s.contactSeconds[z.kind]=(s.contactSeconds[z.kind]||0)+dt;
   if(c.environmentContact!==z.kind){c.environmentContact=z.kind;s.contacts++;s.contactsByKind[z.kind]=(s.contactsByKind[z.kind]||0)+1;c.environmentContacts=(c.environmentContacts||0)+1;if(c===r.player)SND?.sfx(z.kind==='water'?'waterFlow':rollingKinds.has(z.kind)?'impact':z.kind==='milk'?'milkFlow':z.kind==='grease-spill'?'greaseSurface':'inkFlow');}
   if(s.garageChat&&z.kind==='air'){const dx=c.x-z.x,dy=c.y-z.y,off=(-Math.sin(z.a)*dx+Math.cos(z.a)*dy)/45;const f=z.level*smooth((.64-off)/1.2)*45*dt*6;c.hitVX=(c.hitVX||0)-Math.sin(z.a)*f;c.hitVY=(c.hitVY||0)+Math.cos(z.a)*f;return;}
   if(s.garageChat&&z.kind==='tyre'){window.TTRCore.resolvePropContact(c,{...z,solid:true},{fixed:true,restitution:.12});return;}
   if(z.kind==='soap'){if(!(c.oilSpin>0)&&!(c.oilCooldown>0)){const sign=Math.abs(c.steer)>.16?Math.sign(c.steer):(c.id%2?1:-1);c.slip=Math.max(c.slip||0,1.15);c.oilSpin=1.05;c.oilCooldown=1.55;c.oilSpinDir=sign;c.skidVX=(c.skidVX||0)-Math.sin(c.a)*sign*55;c.skidVY=(c.skidVY||0)+Math.cos(c.a)*sign*55;c.speed*=.84;if(c===r.player)SND?.sfx('oilSkid');}return;}
   if(z.kind==='battery'){for(const k of [-.5,0,.5]){const o={...z,x:z.x+Math.cos(z.a)*z.len*k,y:z.y+Math.sin(z.a)*z.len*k,solid:true};window.TTRCore.resolveCarObstacle(c,o);}c.speed*=Math.exp(-dt*1.6);return;}
   if(z.gardenV21){const k=z.level*45*dt*4.8;c.hitVY=(c.hitVY||0)-k;c.hitVX=(c.hitVX||0)+k*z.oscilla*.8;return;}if(z.kind==='sprinkler'){c.slip=Math.max(c.slip||0,.82);c.dynamicSlowTime=.30;c.dynamicSlowFactor=.96;c.speed*=Math.exp(-dt*.25*z.level);return;}if(['acorn','paper'].includes(z.kind)){const hit=window.TTRCore.resolveCarObstacle(c,{...z,solid:true});if(hit){const nx=c.x-z.x,ny=c.y-z.y,d=Math.hypot(nx,ny)||1,forward=Math.cos(c.a)*nx/d+Math.sin(c.a)*ny/d;if(forward*c.speed<0)c.speed*=.65;}return;}
   if(z.kind==='grease-spill'){window.TTRGarageTrack.applyGrease(c,dt,z.level,r.time??s.elapsed);return;}
   if(z.kind==='tyre'&&(r.mode!=='online'||window.TTRR22Config?.environmentV2===true)){window.TTRCore.resolvePropContact(c,{...z,solid:true,mass:.65},{fixed:true,restitution:.12});return;}
   const drag=z.kind==='water'?.72:z.kind==='milk'?.65:z.kind==='ink'?1.55:2.7;c.speed*=Math.exp(-dt*drag*z.level);
   if(z.kind==='water'){const pool=window.TTRBathTrack.pool,dx=pool.x-c.x,dy=pool.y-c.y,d=Math.hypot(dx,dy)||1;const pull=36*z.level;c.slip=Math.max(c.slip||0,.48*z.level);c.x+=dx/d*pull*dt;c.y+=dy/d*pull*dt;}
   else if(rollingKinds.has(z.kind)){const dx=c.x-z.x,dy=c.y-z.y,d=Math.hypot(dx,dy)||1;c.x+=dx/d*45*dt;c.y+=dy/d*45*dt;}
 }
 function planInk(c,r,ctl,valid,state=r.environmentEvents){const s=state,T=trackFor(s.track),d=s.active.def,p=c.routeStableP??c.p,speed=Math.max(85,Math.abs(c.speed||0)),pace=r.aiFactor||1;
   if(!Number.isFinite(p)||c.onBridge||c.deskTry||c.speed<0||c.reverseRecovery>0)return ctl;
   const length=T.length??T.TRACK_LENGTH,laneHalf=T.laneHalf??T.LANE_HALF;
   const ahead=((d.p-p+1)%1)*length,horizon=pace>=1.1?1.8:pace>=.95?1.35:.72;
   const span=d.rx+(c.length||65)*.5,near=ahead<=speed*horizon+span||ahead>length-span;
   if(!near){c.inkPlan=null;return ctl;}
   const eta=ahead>length-span?0:ahead/speed,z=zone(s,eta);if(!z||z.level<.1)return ctl;
   const n=offset(T,d.p,0),a=T.tangent(d.p),sideOf=q=>-(q.x-n.x)*Math.sin(a)+(q.y-n.y)*Math.cos(a),hazardSide=sideOf(z),half=(c.width||36)*.5;
   const targetSide=-Math.sign(hazardSide||1)*Math.min(laneHalf-half-18,pace>=1.1?55:44),token=s.active.at;
   if(c.inkPlan?.token!==token){const risk=pace<.95&&((c.id+Math.floor(token))%4===0);c.inkPlan={token,side:targetSide,accept:risk,decision:null};}
   const plan=c.inkPlan,record=decision=>{if(plan.decision!==decision){plan.decision=decision;s[d.kind==='sugar'?'sugarDecisions':d.kind==='milk'?'milkDecisions':'inkDecisions'][decision]++;}};
   if(plan.accept){record('accept');return ctl;}
   // If already in the clear lane, retain the normal driver's racing line only after passing the stain.
   const look=Math.min(Math.max(80,speed*.48),Math.max(90,ahead+span)),q=offset(T,p+look/length,plan.side),mid=offset(T,p+look*.5/length,plan.side*.65);
   const clearance=Math.abs(plan.side-hazardSide)-z.ry-half;
   if(clearance>=5&&valid(q)&&valid(mid)){
      record('avoid');const e=Math.atan2(Math.sin(Math.atan2(q.y-c.y,q.x-c.x)-c.a),Math.cos(Math.atan2(q.y-c.y,q.x-c.x)-c.a));
      return {...ctl,steer:clamp(e*(pace>=1.1?3.4:2.6),-1,1),gas:ctl.gas&&!ctl.brake,brake:ctl.brake};
   }
   // No safe lane: slow down, but keep moving through the hazard rather than stopping in it.
   record('slow');if(d.kind==='sugar')return ctl;return {...ctl,gas:c.speed<105&&!ctl.brake,brake:c.speed>145||ctl.brake};
 }
 function planSurface(c,r,ctl,tangent,valid){const s=r.environmentEvents;if(s?.sugar&&!c.jump&&!c.boxTransit&&!c.reverseRecovery){const chosen=planInk(c,r,ctl,valid,{...s,active:s.sugar});if(chosen!==ctl)return chosen;}if(!s?.active?.def||c.jump>0||c.boxTransit>0||c.reverseRecovery>0)return ctl;
   if(s.active.def.kind==='ink'||s.active.def.kind==='milk')return planInk(c,r,ctl,valid);
   const hard=(r.aiFactor||1)>=1.1,horizon=hard?1.12:(r.aiFactor||1)>=.95?.65:.40,speed=Math.max(80,Math.abs(c.speed||0));
   const fx=Math.cos(c.a),fy=Math.sin(c.a),a=tangent,dx=Math.cos(a),dy=Math.sin(a);let danger=false;
   for(let i=1;i<=4;i++){const t=horizon*i/4,z=zone(s,t);if(z&&distanceTo(z,{x:c.x+fx*speed*t,y:c.y+fy*speed*t})<(c.width||36)*.5+7){danger=true;break;}}
   if(!danger)return ctl;
   let best=null,bestScore=-Infinity;const reach=Math.max(90,speed*horizon);
   if(!c.onBridge)for(const offset of [-55,55,-85,85]){const q={x:c.x+dx*reach-dy*offset,y:c.y+dy*reach+dx*offset};if(!valid(q)||!valid({x:(c.x+q.x)/2,y:(c.y+q.y)/2}))continue;let score=Infinity;for(let i=1;i<=4;i++){const u=i/4,z=zone(s,u*horizon);if(z)score=Math.min(score,distanceTo(z,{x:c.x+(q.x-c.x)*u,y:c.y+(q.y-c.y)*u}));}if(score>bestScore){best=q;bestScore=score;}}
   if(best&&bestScore>(c.width||36)*.5+5){const d=Math.atan2(best.y-c.y,best.x-c.x)-c.a,turn=Math.atan2(Math.sin(d),Math.cos(d));return {...ctl,steer:clamp(turn*(hard?3.5:2.7),-1,1)};}
   const z=zone(s);if(z?.kind==='water'&&affected(c,z))return ctl; // don't stop in the current
   return {...ctl,gas:c.speed<100,brake:c.speed>140};
 }
 function draw(g,s){if(!s)return;
   if(s.sugar){const a=s.sugar,z=zone({...s,active:a}),d=a.def;g.save();g.translate(d.x,d.y);g.rotate(d.a);if(z){g.globalAlpha=.72+.25*z.level;g.beginPath();for(let i=0;i<36;i++){const t=i*Math.PI/18,k=.91+.06*Math.sin(i*2.7)+.03*Math.cos(i*4.1),x=Math.cos(t)*z.rx*k,y=Math.sin(t)*z.ry*k;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();g.fillStyle='#ddc9a0';g.strokeStyle='#b49b6a';g.lineWidth=2;g.fill();g.stroke();g.clip();for(let i=0;i<92;i++){const t=i*2.39996,r=Math.sqrt((i+.5)/92)*.91,x=Math.cos(t)*r*z.rx,y=Math.sin(t)*r*z.ry,h=2+i%4;g.fillStyle=i%3?'#fff1c9':'#bfa375';g.fillRect(x,y,h,h*.75);g.fillStyle='#fff9e7';g.fillRect(x,y-1,h*.7,1.3);}g.restore();g.save();g.translate(d.x,d.y);g.rotate(d.a);}const r=z?z.r:16;if(r>1){g.rotate((s.elapsed-a.at)*3.2);g.globalAlpha=1;g.fillStyle='#c6af82';g.fillRect(-r,-r+4,2*r,2*r);g.fillStyle='#fff5d9';g.fillRect(-r,-r,2*r,2*r);g.strokeStyle='#d5c198';g.lineWidth=1.5;g.strokeRect(-r,-r,2*r,2*r);for(let i=0;i<12;i++){g.fillStyle=i%2?'#e4d4b0':'#ffffff';g.fillRect(-r+(i*7%(2*r)), -r+(i*11%(2*r)),2,2);}}g.restore();}
   if(s.track==='box-di-biliardo'){
     for(const b of s.allBalls)if(b.pocketed&&s.elapsed-b.fallAt<.45){const u=clamp((s.elapsed-b.fallAt)/.45,0,1);g.save();g.globalAlpha=1-u;g.fillStyle=b.color;g.beginPath();g.arc((b.fallFromX??b.x)*(1-u)+b.fallX*u,(b.fallFromY??b.y)*(1-u)+b.fallY*u,b.r*(1-u),0,Math.PI*2);g.fill();g.restore();}
     // Visible cue ball follows the cleared shot corridor; the existing target impulse is authoritative.
     if(s.active?.ball){const a=s.active,b=a.ball,u=clamp((s.elapsed-a.at-(WARNING-.55))/.55,0,1);if(u>0){const d=215-(215-2*b.r)*u;window.TTRPropArt?.billiard(g,{n:0,r:b.r,x:b.x-Math.cos(a.angle)*d,y:b.y-Math.sin(a.angle)*d,color:'#fff'});}}
     if(s.cueAfter&&s.elapsed-s.cueAfter.at<.32){const q=s.cueAfter,u=clamp((s.elapsed-q.at)/.32,0,1);g.save();g.globalAlpha=1-u;window.TTRPropArt?.billiard(g,{n:0,r:q.r,x:q.x-Math.cos(q.angle)*12*u,y:q.y-Math.sin(q.angle)*12*u,color:'#fff'});g.restore();}
     return;
   }
   const a=s.active;if(!a?.def)return;const d=a.def,z=zone(s),age=s.elapsed-a.at;
   if(d.kind==='sprinkler'||d.kind==='acorn'){g.save();if(!z){g.strokeStyle='#ffdf78';g.lineWidth=4;g.globalAlpha=.55+.35*Math.sin(age*12);g.beginPath();g.ellipse(d.x,d.y,d.rx||38,d.ry||(d.travel+12),d.a,0,Math.PI*2);g.stroke();}else if(z.kind==='sprinkler'){g.fillStyle='#78d1e580';g.strokeStyle='#c2f5ee';g.lineWidth=2;g.beginPath();g.ellipse(z.x,z.y,Math.max(1,z.rx),Math.max(1,z.ry),z.a,0,Math.PI*2);g.fill();g.stroke();for(let i=0;i<6;i++){const u=(s.elapsed*1.1+i/6)%1;g.strokeStyle='#d5faff';g.lineWidth=2.6;g.beginPath();g.moveTo(z.sourceX,z.sourceY-35*Math.cos(70*Math.PI/180)/Math.sin(70*Math.PI/180));g.quadraticCurveTo((z.x+z.sourceX)/2,(z.y+z.sourceY)/2-50-i*7,z.x+Math.sin(u*6.28)*z.rx*.5,z.y+Math.cos(u*6.28)*z.ry*.5);g.stroke();}}else{window.GardenArt.drawLoose(g,{...z,kind:'acorn',a:z.a+Math.PI*.5,roll:z.roll});}g.restore();return;}
   if(d.kind==='popcorn-shower'){if(!a.started){g.save();g.strokeStyle='#ffe1a0';g.lineWidth=3;g.beginPath();g.ellipse(d.x,d.y,d.rx,d.ry,0,0,Math.PI*2);g.stroke();g.restore();}return;}
   g.save();if(!z){g.strokeStyle='#ffdf78';g.lineWidth=4;g.globalAlpha=.35+.28*Math.sin(age*12);g.beginPath();if(rollingKinds.has(d.kind)){const q={x:d.x+Math.sin(d.a)*d.travel,y:d.y-Math.cos(d.a)*d.travel};g.arc(q.x,q.y,(d.len||0)*.5+d.r+9,0,Math.PI*2);}else g.ellipse(d.x,d.y,d.rx,d.ry,d.a,0,Math.PI*2);g.stroke();g.restore();return;}
   if(z.kind==='battery'){g.translate(z.x,z.y);g.rotate(z.a);const l=z.len/2,r=z.r;g.fillStyle='#18232b55';g.beginPath();g.ellipse(3,5,l+r,r,0,0,Math.PI*2);g.fill();const tube=g.createLinearGradient(0,-r,0,r);tube.addColorStop(0,'#1d303b');tube.addColorStop(.24,'#536a79');tube.addColorStop(.42,'#9babb0');tube.addColorStop(.62,'#344e5b');tube.addColorStop(1,'#172a33');g.fillStyle=tube;g.beginPath();g.roundRect(-l-r,-r,2*l+2*r,2*r,5);g.fill();const metal=g.createLinearGradient(0,-r,0,r);metal.addColorStop(0,'#657780');metal.addColorStop(.4,'#e1e9e9');metal.addColorStop(.68,'#a1aeb3');metal.addColorStop(1,'#526169');g.fillStyle=metal;g.fillRect(-l-r,-r+1,7,2*r-2);g.fillRect(l+r-8,-r+1,8,2*r-2);g.beginPath();g.roundRect(l+r-1,-r*.43,5,r*.86,2);g.fill();g.fillStyle='#bd6540';g.fillRect(-l-r+9,-r+2,9,2*r-4);g.fillStyle='#eff2eb';g.font='bold 11px sans-serif';g.textAlign='center';g.fillText('AA',0,4);g.fillStyle='#fff5';g.fillRect(-l+3,-r+3+(Math.sin(z.roll*12)+1)*5,l*1.6,2);g.restore();return;}
   if(['fountain-pen','paper','spring'].includes(z.kind)&&window.GardenArt){window.GardenArt.drawLoose(g,{...z,a:z.a+(['sugar','paper'].includes(z.kind)?z.roll*.65:0),r:z.kind==='fountain-pen'?z.len*.5+z.r:z.kind==='spring'?z.r+z.len*.5:z.r});g.restore();return;}
   if(z.kind==='tyre'&&window.TTRGarageTrack?.drawEventWheel){window.TTRGarageTrack.drawEventWheel(g,z.x,z.y,z.r,z.roll);g.restore();return;}
   if(z.kind==='pencil'||z.kind==='tyre'){g.translate(z.x,z.y);g.rotate(z.a);g.fillStyle='#17212366';g.beginPath();g.ellipse(4,7,(z.len||0)*.5+z.r,z.r,0,0,Math.PI*2);g.fill();if(z.kind==='tyre'){g.fillStyle='#252932';g.beginPath();g.arc(0,0,z.r,0,Math.PI*2);g.fill();g.strokeStyle='#555e69';g.lineWidth=6;g.stroke();g.fillStyle='#b4c1cb';g.beginPath();g.arc(0,0,17,0,Math.PI*2);g.fill();g.strokeStyle='#6c7783';g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(0,0);g.lineTo(17*Math.cos(z.roll*6+i*1.257),17*Math.sin(z.roll*6+i*1.257));g.stroke();}}else{g.fillStyle='#473528';g.fillRect(-z.len*.5-2,-z.r-2,z.len+4,z.r*2+4);g.fillStyle='#f6be43';g.fillRect(-z.len*.5,-z.r,z.len,z.r*2);g.fillStyle='#ffe38c';g.fillRect(-z.len*.5,-z.r+3+(Math.sin(z.roll*9)+1)*5,z.len,5);g.fillStyle='#e58c81';g.fillRect(-z.len*.5-12,-z.r,16,z.r*2);g.beginPath();g.moveTo(z.len*.5,-z.r);g.lineTo(z.len*.5+17,0);g.lineTo(z.len*.5,z.r);g.closePath();g.fillStyle='#d2b48c';g.fill();g.fillStyle='#35343b';g.fillRect(z.len*.5+13,-2,6,4);}g.restore();return;}
   const water=z.kind==='water',milk=z.kind==='milk';
   if(water||milk){const path=()=>{g.beginPath();g.moveTo(z.sourceX,z.sourceY);g.bezierCurveTo(z.sourceX+10,z.sourceY+90,z.x-22,z.y-90,z.x,z.y);};const wide=(water?28:20)*z.level;g.lineCap='round';g.lineJoin='round';path();g.strokeStyle=water?'#256c8daa':'#d9c2a2aa';g.lineWidth=wide+4;g.stroke();path();g.strokeStyle=water?'#72c9da':'#fff3da';g.lineWidth=wide;g.stroke();path();g.strokeStyle=water?'#c6f7f1b8':'#ffffffa8';g.lineWidth=Math.max(1,wide*.36);g.stroke();
     if(water){const t=(s.elapsed*.8)%1;g.fillStyle='#e5ffffc0';for(let k=0;k<4;k++){const u=(t+k*.25)%1;g.beginPath();g.ellipse(z.sourceX+(z.x-z.sourceX)*u,z.sourceY+(z.y-z.sourceY)*u,3.2,9,0,0,Math.PI*2);g.fill();}}}
   g.translate(z.x,z.y);g.rotate(z.a);if(z.kind==='grease-spill'){window.TTRGarageTrack.drawGreasePatch(g,z.rx,z.ry);g.restore();return;}const shape=()=>{g.beginPath();for(let i=0;i<32;i++){const a=i*Math.PI/16,k=1+.06*Math.sin(i*2.9)+.035*Math.cos(i*1.7);const x=Math.cos(a)*z.rx*k,y=Math.sin(a)*z.ry*k;i?g.lineTo(x,y):g.moveTo(x,y);}g.closePath();};
   if(water||milk){g.save();g.translate(2,4);shape();g.fillStyle=water?'#24687a55':'#5b46394a';g.fill();g.restore();const fill=g.createLinearGradient(0,-Math.max(1,z.ry),0,Math.max(1,z.ry));fill.addColorStop(0,water?'#3188adb8':'#fffdf0');fill.addColorStop(.45,water?'#72c9dadc':'#fff3da');fill.addColorStop(1,water?'#b1e4e5c9':'#efdbbd');g.fillStyle=fill;}else g.fillStyle=z.kind==='soap'?'#9ae5c5ce':'#192276fa';g.strokeStyle=milk?'#e3cba8':water?'#d5f7ffb0':'#a1c4fff2';g.lineWidth=z.kind==='ink'?4:2;shape();g.fill();g.stroke();
   if(z.kind==='soap'){g.fillStyle='#e7fff3dc';g.strokeStyle='#69bca4';g.lineWidth=1;for(let i=0;i<6;i++){g.beginPath();g.ellipse(Math.cos(i*2.4)*z.rx*.66,Math.sin(i*2.4)*z.ry*.58,4+i%3,3+i%3,0,0,Math.PI*2);g.fill();g.stroke();}}
   if(milk){g.fillStyle='#ffffff78';g.beginPath();g.ellipse(-z.rx*.18,-z.ry*.22,z.rx*.55,z.ry*.25,-.12,0,Math.PI*2);g.fill();}
   if(z.kind==='ink'){g.fillStyle='#9dc8ffe0';g.beginPath();g.ellipse(-z.rx*.25,-z.ry*.35,z.rx*.40,z.ry*.09,-.22,0,Math.PI*2);g.fill();g.fillStyle='#192276f2';for(const [x,y,r] of [[.91,.32,.09],[-.75,-.54,.07],[.35,.82,.05]]){g.beginPath();g.ellipse(x*z.rx,y*z.ry,r*z.rx,r*z.ry,0,0,Math.PI*2);g.fill();}}
   if(z.kind==='water'){g.strokeStyle='#d5f7ffb0';g.lineWidth=3;for(let i=0;i<5;i++){const t=(s.elapsed*.9+i*.21)%1;g.beginPath();g.moveTo((i-2)*z.rx*.32,-z.ry+2*z.ry*t);g.lineTo((i-2)*z.rx*.32,-z.ry+2*z.ry*t+14);g.stroke();}}
   g.restore();
 }
 function snapshot(s){return s?{shots:s.shots,skipped:s.skipped,impacts:s.impacts,pocketed:s.pocketed,activations:s.activations,contacts:s.contacts,contactsByKind:{...s.contactsByKind},contactSeconds:{...s.contactSeconds},sugarDecisions:{...s.sugarDecisions},inkDecisions:{...s.inkDecisions},milkDecisions:{...s.milkDecisions},events:s.log.slice(),eventsDropped:s.netLogDropped||0}:null;}
 function net(s,props){if(!s)return null;return {e:s.elapsed,i:s.index,n:s.serial,su:s.sugar?{at:s.sugar.at,d:s.defs.indexOf(s.sugar.def),started:!!s.sugar.started}:null,a:s.active?{at:s.active.at,b:s.active.ball?.n??null,d:s.active.def?s.defs.indexOf(s.active.def):-1,angle:s.active.ball?s.active.angle:null,started:!!s.active.started}:null,c:[s.shots,s.skipped,s.impacts,s.pocketed,s.activations,s.contacts],m:props.map((o,i)=>[o,i]).filter(([o])=>o.movable&&o.type!=='box-ball').map(([o,i])=>[i,+o.x.toFixed(1),+o.y.toFixed(1),+(o.a||0).toFixed(4)]),b:props.filter(o=>o.movable&&o.type==='box-ball').map(o=>[o.n,+o.x.toFixed(1),+o.y.toFixed(1),+o.vx.toFixed(1),+o.vy.toFixed(1),!!o.pocketed,o.fallAt||0,o.fallX||0,o.fallY||0])};}
 function applyNet(s,packet,props,r,SND){if(!s||!packet||!Number.isFinite(packet.e)||packet.e<0||packet.e<s.elapsed-.3)return false;s.elapsed=packet.e;s.index=packet.i|0;if(Array.isArray(packet.log))s.log=packet.log.slice(-128);s.netLogDropped=packet.logDropped||0;if(packet.contactsByKind)s.contactsByKind={...packet.contactsByKind};if(packet.contactSeconds)s.contactSeconds={...packet.contactSeconds};const priorSugar=s.sugar,sugar=packet.su,sugarDef=sugar&&Number.isInteger(sugar.d)?s.defs[sugar.d]:null;s.sugar=sugarDef?.kind==='sugar'&&Number.isFinite(sugar.at)&&sugar.at>=0&&sugar.at<=s.elapsed?{def:sugarDef,at:sugar.at,started:!!sugar.started}:null;const prev=s.active,priorShots=s.shots,a=packet.a;const ball=a?s.balls.find(b=>b.n===a.b):null,def=a?s.defs[a.d]:null;s.active=a&&Number.isFinite(a.at)&&(ball||def)?{at:a.at,ball,def,angle:Number.isFinite(a.angle)?a.angle:Math.PI/2,started:!!a.started}:null;
   if(Array.isArray(packet.b))for(const row of packet.b){if(!Array.isArray(row)||row.length!==9||!row.every((v,i)=>i===5?typeof v==='boolean':Number.isFinite(v)))continue;const o=props.find(o=>o.type==='box-ball'&&o.movable&&o.n===row[0]);if(!o)continue;Object.assign(o,{x:row[1],y:row[2],vx:row[3],vy:row[4],pocketed:!!row[5],solid:!row[5],fallAt:row[6],fallX:row[7],fallY:row[8]});}
   if(Array.isArray(packet.m))for(const row of packet.m){if(!Array.isArray(row)||row.length!==4||!row.every(Number.isFinite))continue;const o=props[row[0]];if(o?.movable&&o.type!=='box-ball')Object.assign(o,{x:row[1],y:row[2],a:row[3]});}
   if(Array.isArray(packet.c)&&packet.c.length===6&&packet.c.every(Number.isFinite)){[s.shots,s.skipped,s.impacts,s.pocketed,s.activations,s.contacts]=packet.c;}
   if(Number.isSafeInteger(packet.n)&&packet.n>s.lastRemoteSerial){if(s.sugar&&(!priorSugar||priorSugar.at!==s.sugar.at||!priorSugar.started&&s.sugar.started))sound(s,r,s.sugar.def,SND,s.sugar.started?'rolling':'environmentWarning');const d=s.active?.def,b=s.active?.ball;if(d&&s.active.started&&(!prev?.started||prev.at!==s.active.at))sound(s,r,d,SND,({milk:'milkFlow',water:'waterFlow',ink:'inkFlow',pencil:'rolling',tyre:'rolling',acorn:'rolling',sprinkler:'waterFlow',sugar:'rolling',battery:'rolling','popcorn-shower':'rolling',soap:'waterFlow','fountain-pen':'rolling',paper:'rolling',spring:'rolling','grease-spill':'greaseSurface'})[d.kind]||'environmentWarning');else if(d&&(!prev||prev.at!==a.at))sound(s,r,d,SND,'environmentWarning');else if(prev?.ball&&s.shots>priorShots)sound(s,r,prev.ball,SND,'boxBall');s.lastRemoteSerial=packet.n;}
   return true;
 }
 function plan(c,r,s,target,tangent,valid){const state=r.environmentEvents;if(!state)return {target,slow:false};const speed=Math.max(80,Math.abs(c.speed||0)),balls=state.balls.filter(o=>!o.pocketed&&dist(c,o)<300&&Math.hypot(o.vx,o.vy)>12);if(!balls.length)return {target,slow:false};const horizon=s.pace>=.999?.85:s.pace>=.9?.65:.45,fx=Math.cos(tangent),fy=Math.sin(tangent),nx=-fy,ny=fx;
   function clearance(q){let best=Infinity;const reach=dist(c,q);for(const b of balls)for(let i=1;i<=6;i++){const t=horizon*i/6,d=speed*t,u=Math.min(1,d/Math.max(1,reach)),extra=Math.max(0,d-reach),k=(1-Math.exp(-DRAG*t))/DRAG;const x=c.x+(q.x-c.x)*u+fx*extra,y=c.y+(q.y-c.y)*u+fy*extra;best=Math.min(best,Math.hypot(x-b.x-b.vx*k,y-b.y-b.vy*k)-b.r-(c.width||36)*.5-6);}return best;}
   if(clearance(target)>=0)return {target,slow:false};let best=null,bestClear=0;for(const offset of [-42,42,-62,62]){const q={x:target.x+nx*offset,y:target.y+ny*offset};if(!valid(q))continue;const score=clearance(q);if(score>bestClear){best=q;bestClear=score;}}return best?{target:best,slow:false}:{target,slow:true};
 }
 function branchHazard(s,T,speed){if(!s?.active||s.active.def?.kind!=='water')return false;for(const t of [.25,.42,.55,.68]){const z=zone(s,T.shortcutLength*t/Math.max(120,speed));if(z&&distanceTo(z,T.shortcutPoint(t))<25)return true;}return false;}
 window.TTREnvironmentEvents=Object.freeze({bridgeWaterLevel,branchHazard,TRACKS,create,step,draw,effect,zone,sugarZone:s=>s?.sugar?zone({...s,active:s.sugar}):null,planSurface,impact,capture,snapshot,net,applyNet,plan,DRAG});
})();
