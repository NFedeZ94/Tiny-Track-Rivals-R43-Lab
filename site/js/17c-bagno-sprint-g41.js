/* Tiny Track Rivals — Bagno Sprint, mappa a due piani (approvata dal proprietario il 31/12/2026): il ripiano del lavabo in alto, la vasca sotto.
 * Tracciato, specchio d'acqua, scorciatoia e regole della strada. Le regole nascono da quelle della mappa R5-G4.1 del proprietario; il nome del file e degli
 * oggetti globali resta quello di sempre, perché lo conoscono pagine, server e archivio delle gare. La mappa di prima si rigioca dall'archivio.
 * Scala vera: 17 pixel = 1 centimetro. La usano le gare in 3D, cioè tutte: `17-bagno-sprint-track.js` è la mappa in 2D di una volta, e qui i nomi globali
 * vengono rimessi a posto (quale mappa è in campo lo decide `mappa` in 70-regole-3d.js). */
(() => {
const prima = { TTRBathTrack: window.TTRBathTrack, TTRBathRules: window.TTRBathRules };

(()=>{'use strict';const K=window.TTRCore,W=3600,H=2500,laneHalf=126;
 // La prima ancora è il traguardo; si parte verso destra. Un giro: ripiano, asciugamano in discesa, vasca, pedana di bambù in salita, ripiano.
 const anchors=[[1075,315],[1179,315],[1276,331],[1365,382],[1427,460],[1463,555],[1511,646],[1577,720],[1659,783],
   [1746,830],[1841,867],[1938,894],[2040,911],[2140,918],[2241,917],[2341,908],[2441,888],[2538,860],
   [2631,820],[2719,768],[2795,705],[2859,625],[2900,535],[2945,444],[3028,387],[3126,379],[3218,421],
   [3276,503],[3288,609],[3276,706],[3255,802],[3231,907],[3212,1004],[3205,1100],[3196,1420],[3165,1750],
   [3010,1990],[2740,2094],[2350,2100],[2030,2010],[1846,1800],[1704,1566],[1476,1452],[1255,1534],[1140,1750],
   [1010,1975],[830,2090],[640,2050],[564,1900],[630,1725],[732,1560],[738,1400],[740,1300],[736,1090],
   [660,900],[500,780],[380,640],[352,485],[430,360],[585,317],[760,314],[920,315]];
 const samples=[];for(let i=0;i<anchors.length;i++){const [a,b,c,d]=[-1,0,1,2].map(j=>anchors[K.mod(i+j,anchors.length)]);for(let j=0;j<32;
   j++){const t=j/32,u=t*t,v=u*t;const f=k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(-a[k]+3*b[k]-3*c[k]+d[k])*v);
   samples.push({x:f(0),y:f(1)});}}
 const lengths=[0];for(let i=0;i<samples.length;i++)lengths.push(lengths[i]+K.distance(samples[i],samples[(i+1)%samples.length]));const length=lengths.at(-1);
 function point(p){const u=K.mod(p,1)*length;let a=0,b=samples.length;while(b-a>1){const m=(a+b)>>1;if(lengths[m]<=u)a=m;else b=m;
   }const t=(u-lengths[a])/(lengths[a+1]-lengths[a]),q=samples[a],r=samples[(a+1)%samples.length];return{x:q.x+(r.x-q.x)*t,y:q.y+(r.y-q.y)*t};}
 function tangent(p){const a=point(p-.0006),b=point(p+.0006);return Math.atan2(b.y-a.y,b.x-a.x);}
 const points=Array.from({length:640},(_,i)=>point(i/640));
 const phaseAt=(x,y)=>K.nearestTrack({x,y},points).p;
 const entry=phaseAt(3130,1838),exit=phaseAt(1476,1452),P=point(entry),Q=point(exit);
 // La scorciatoia: un ponte di schiuma a esse sopra l'acqua, dal piede dell'asciugamano alla curva della spugna.
 const branchAnchors=[P,{x:3005,y:1800},{x:2850,y:1738},{x:2670,y:1690},{x:2470,y:1612},{x:2260,y:1508},{x:2020,y:1438},{x:1750,y:1438},Q];
 const bs=[];for(let i=0;i<branchAnchors.length-1;i++){const [a,b,c,d]=[-1,0,1,2].map(j=>branchAnchors[K.clamp(i+j,0,branchAnchors.length-1)]);
   for(let j=0;j<32;j++){const t=j/32,u=t*t,v=u*t,f=k=>.5*(2*b[k]+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(-a[k]+3*b[k]-3*c[k]+d[k])*v);
   bs.push({x:f('x'),y:f('y')});}}bs.push(Q);
 const bl=[0];for(let i=1;i<bs.length;i++)bl.push(bl[i-1]+K.distance(bs[i-1],bs[i]));const shortcutLength=bl.at(-1);
 function shortcutPoint(t){const u=K.clamp(t,0,1)*shortcutLength;let i=0,j=bl.length-1;while(j-i>1){const m=(i+j)>>1;if(bl[m]<=u)i=m;else j=m;
   }const v=(u-bl[i])/(bl[j]-bl[i]||1);return{x:bs[i].x+(bs[j].x-bs[i].x)*v,y:bs[i].y+(bs[j].y-bs[i].y)*v};}
 const shortcutSamples=Array.from({length:129},(_,i)=>shortcutPoint(i/128));
 function shortcutTangent(t=0){const a=shortcutPoint(t-.003),b=shortcutPoint(t+.003);return Math.atan2(b.y-a.y,b.x-a.x);}
 function shortcutNearest(c){let best={distance:Infinity};for(let i=0;i<shortcutSamples.length-1;
   i++){const a=shortcutSamples[i],b=shortcutSamples[i+1],dx=b.x-a.x,dy=b.y-a.y,u=K.clamp(((c.x-a.x)*dx+(c.y-a.y)*dy)/(
   dx*dx+dy*dy||1),0,1),q={x:a.x+dx*u,y:a.y+dy*u},distance=K.distance(c,q),t=(i+u)/128;
   if(distance<best.distance)best={...q,t,p:entry+(exit-entry)*t,distance,shortcut:true};}return best;}
 // The foam lane stays readable but only slightly overruns the curb at entry and exit.
 const shortcutProfile=[[0,70],[.1,72],[.9,72],[1,70]];
 function shortcutHalfAt(t){t=K.clamp(t,0,1);for(let i=1;i<shortcutProfile.length;i++){const [a,x]=shortcutProfile[i-1],[b,y]=shortcutProfile[i];
   if(t<=b){const u=(t-a)/(b-a||1),k=u*u*(3-2*u);return x+(y-x)*k;}}return shortcutProfile.at(-1)[1];}
 // L'acqua, un'ellisse attorno allo scarico della vasca. Piena arriva fin qui; quanta ce n'è lo decide `70f-bagno-3d.js`.
 const pool={x:2505,y:1645,rx:505,ry:280},drain={x:2470,y:1735};
 /* Mezza strada in ogni punto: 126 pixel, ma si allarga a 150 sul fondo della vasca, dove si sorpassa, attorno al flacone coricato e attorno alla scatoletta
  * di crema. */
 const WIDE=[[phaseAt(2960,2020),phaseAt(2060,1970)],[phaseAt(1215,1630),phaseAt(960,2030)],[phaseAt(470,345),phaseAt(775,313)]];
 const ease=t=>{t=K.clamp(t,0,1);return t*t*(3-2*t);};
 function halfAt(p){p=K.mod(p,1);let k=0;for(const [a,b] of WIDE)k=Math.max(k,ease((p-a)/.012)*ease((b-p)/.012));return laneHalf+24*k;}
 // Il cotton fioc: chi ci passa sopra fa un saltino.
 const swab=Object.freeze({x:1752,y:926,a:1.9,p:phaseAt(1752,926),half:64,tip:9,air:.2});
 function crossesSwab(old,c){
  const ux=Math.cos(swab.a),uy=Math.sin(swab.a);
  const x0=old.x-swab.x,y0=old.y-swab.y,x1=c.x-swab.x,y1=c.y-swab.y;
  const from=y0*ux-x0*uy,to=y1*ux-x1*uy;
  if(!((from>0&&to<=0)||(from<0&&to>=0)))return false;
  const t=from/(from-to);
  const d=(x0+(x1-x0)*t)*ux+(y0+(y1-y0)*t)*uy;
  return Math.abs(d)<=swab.half+Math.min(11,(c.width||32)*.22)
 }
 /* Su questa mappa lo spazzolino che faceva da ponte non c'è più: si risale su una pedana larga quanto la strada. Il motore comune però lo chiede ancora, per
  * nome: la risposta è sempre «non sei lì sopra». */
 const brush=Object.freeze({start:2,end:3,half:0,a:0,length:1,P:{x:-1e5,y:-1e5},Q:{x:-1e5+1,y:-1e5}});
 const onBrushPhase=()=>false,brushContact=()=>({u:-9,side:9999,half:0}),brushPose=()=>({height:0,bump:0,above:false});

 /* Le due pendenze: in discesa sull'asciugamano si va un po' più forte, in salita sulla pedana un po' più piano. */
 const DOWN=[phaseAt(3205,1010),phaseAt(3190,1580)],UP=[phaseAt(725,1560),phaseAt(735,1010)];
 function gradeAt(p){const bump=([a,b])=>p>=a&&p<=b?Math.sin(Math.PI*(p-a)/(b-a)):0;return -.10*bump(DOWN)+.11*bump(UP);}
 // Quanto tengono le gomme: sulla schiuma due terzi, dove soffia un getto della vasca poco più di metà (`getto3d` lo segna 70f-bagno-3d.js), nella pozza quattro quinti.
 function wetGrip(c){return c.jump>0?1:c.onBridge?.68:c.getto3d?.56:damp(c)?.82:1;}

 const props=[],objects=[];
 function offset(p,side){const q=point(p),a=tangent(p);return {...q,x:q.x-Math.sin(a)*side,y:q.y+Math.cos(a)*side,a,p};}
 function solid(type,x,y,r,extra={}){const o={type,x,y,r,solid:true,...extra};props.push(o);objects.push(o);return o;}
 // Quello che ferma un'auto lo mette la scena (70a-cordoli-bagno.js): qui solo ciò su cui si passa. La spugna sta dentro la curva e rallenta chi taglia.
 const soaps=[],bottles=[],cotton=[];
 const sponge={x:1500,y:1566,a:Math.PI,p:exit,rx:169,ry:92},towel={...point((DOWN[0]+DOWN[1])/2),a:Math.PI/2,p:(DOWN[0]+DOWN[1])/2,rx:285,ry:150};
 const puddles=[{x:2540,y:985,a:-.25,p:phaseAt(2540,900),rx:72,ry:34}];
 function inEllipse(c,z){const dx=c.x-z.x,dy=c.y-z.y,a=z.a||0;return ((dx*Math.cos(a)+dy*Math.sin(a))/z.rx)**2+((-dx*Math.sin(a)+dy*Math.cos(a))/z.ry)**2<=1;}
 function inSoft(c,z,r=24){const dx=c.x-z.x,dy=c.y-z.y,a=z.a||0,x=Math.abs(dx*Math.cos(a)+dy*Math.sin(a)),y=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a));
   return Math.hypot(Math.max(0,x-(z.rx-r)),Math.max(0,y-(z.ry-r)))<=r;}
 function wet(c){
  if(!inEllipse(c,pool))return false;
  // La sede di schiuma e la tolleranza di atterraggio precedono il controllo di caduta.
  const q=shortcutNearest(c);
  return q.distance>shortcutHalfAt(q.t)+10
 }const damp=c=>puddles.some(z=>inEllipse(c,z));
 // Il gioco qui mette tre file di scatole: dopo la prima curva, nel tratto largo della vasca (chi prende la schiuma le perde) e prima del tornante.
 const pickupPhases=[.065,.485,.718];
 // In griglia due camion affiancati si devono vedere bene tutti e due: qui la strada è larga, e le due file stanno più lontane. In Eliminazione non si riparte
 // dove stanno per passare lo spazzolino elettrico o la saponetta.
 const startLane=84,restartAway=[{name:'bath-electric',phase:phaseAt(3272,770)},{name:'bath-soap',phase:phaseAt(548,1893)}];
 const sections=[['Mirror Start',0],['Basin Bend',phaseAt(1500,600)],['Towel Drop',DOWN[0]],['Tub Straight',phaseAt(2960,2020)],['Sponge Turn',exit],['Soap Hairpin',phaseAt(830,2090)],['Bamboo Climb',UP[0]],['Dryer Bend',phaseAt(500,780)]];
 window.TTRBathTrack=Object.freeze(
   {id:'bagno-sprint',world:{w:W,h:H},laneHalf,halfAt,length,anchors,points,point,tangent,phaseAt,pickupPhases,startLane,restartAway,props,objects,soaps,bottles,pool,swab,crossesSwab,
     puddles,sponge,towel,drain,entry,exit,shortcutPoint,shortcutSamples,shortcutLength,shortcutTangent,shortcutNearest,bridgeHalf:86,shortcutHalfAt,
     gate:.10,merge:1,wet,damp,cotton,brush,onBrushPhase,brushContact,brushPose,gradeAt,wetGrip,inEllipse,inSoft,sections,upperDeck:c=>!!c.onBridge});
})();


/* Le regole della strada: avanzamento legato alla strada vicina, ingresso e uscita dalla schiuma, spugna, pozza, cotton fioc, posti dove si riparte. */
(()=>{'use strict';const D=window.TTRBathTrack,K=window.TTRCore;
 const signed=(a,b)=>K.mod(b-a+.5,1)-.5,exitAssistDuration=.75;
 const gate=.10,gatePhase=D.entry+(D.exit-D.entry)*gate;
 const axis=D.shortcutTangent(gate),P=D.shortcutPoint(gate),Q=D.shortcutPoint(1),out=D.shortcutTangent(1);
 const plane=(q,o,a)=>(q.x-o.x)*Math.cos(a)+(q.y-o.y)*Math.sin(a);
 // Il motore comune chiede queste cose per lo spazzolino di una volta: qui non c'è, quindi non succede niente.
 const brushFootprint=()=>false,markOil=(c,o)=>{o.bathBrushOil=false;return o;},drawBrushOil=(g,o,clock,draw)=>draw(g,o,clock),beginBrushSpin=()=>false,spinTravelHeading=c=>c.a;
 const contactSnapshot=()=>null,softenContact=()=>{};
 // Dove non si fa ripartire nessuno, perché in mezzo alla strada c'è qualcosa che ferma: il flacone e la scatoletta di crema.
 const BUSY=[[1150,1690,1010,1950],[540,325,715,315]].map(([a,b,c,d])=>[D.phaseAt(a,b),D.phaseAt(c,d)]),busy=p=>BUSY.some(([a,b])=>p>a&&p<b);
 const DRYER=[D.phaseAt(735,1000),D.phaseAt(352,485)];
 function enter(){return false;}
 function transit(){return false;}
 function environment(c,old,dt,race,recover,SND){
  const p=K.mod(c.routeStableP??c.p,1),step=K.distance(c,old),physical=step<=40?step:0;
  const b=D.shortcutNearest(c),before=D.shortcutNearest(old),n=K.nearestTrackWindow(c,D.points,p,.032),advance=signed(p,n.p)*D.length;
  const trace=(decision,distance)=>{if(race.time-(c.routeTraceAt??-Infinity)<.099)return;const log=(c.routeTrace??(c.routeTrace=[]));
    log.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p:c.p,stable:c.routeStableP??p,near:b.p,d:+distance.toFixed(
    1),branchT:b.t,decision});if(log.length>40)log.shift();c.routeTraceAt=race.time;};
  const fail=reason=>{if(c.onBridge)c.shortcutFailed=(c.shortcutFailed||0)+1;trace(reason,b.distance);
    c.routeDecision={kind:reason,branch:!!c.onBridge,phase:p,t:b.t,branchDistance:b.distance,normalDistance:n.distance,exitDistance:K.nearestTrackWindow(
    c,D.points,D.exit,.025).distance,oilSpin:c.oilSpin||0,slip:c.slip||0,water:D.wet(c)};
    if(c===race.player&&reason==='bath-water')SND?.sfx('boxPocket');recover(c,reason);return false;};
  // The branch is acquired only at the real entrance plane, with forward movement.
  // R5: besides the clean gate crossing, a car already inside the first stretch of the foam lane and moving along it has entered the cut
  // (side entry over the curb, or a contact push across the gate). The rest of the route-integrity checks are unchanged.
  const gateCross=plane(old,P,axis)<0&&plane(c,P,axis)>=0&&b.t<gate+.03&&b.distance<D.bridgeHalf-15&&Math.cos(K.angleDiff(c.a,axis))>.58;
  const laneEntry=b.t>=gate&&b.t<=.24&&before.t<=b.t+.002&&b.distance<=D.shortcutHalfAt(b.t)+4&&plane(c,P,axis)>=0&&
   Math.cos(K.angleDiff(c.a,D.shortcutTangent(b.t)))>.55&&c.speed>40&&!D.wet(c);
  if(!c.onBridge&&!(c.respawnGrace>0)&&physical>.02&&(gateCross||laneEntry)&&Math.abs(signed(D.entry,p))<.043&&c.speed>0){c.onBridge=true;
    c.bridgeOffSeconds=0;c.routePinch=null;c.deskTry=false;c.shortcutEntered=(c.shortcutEntered||0)+1;if(c===race.player)SND?.sfx('oilSkid');}
  if(D.wet(c)&&!(c.jump>0))return fail('bath-water');
  if(c.onBridge){
   // The legal main lane and the shortcut form one continuous surface at the exit.
   // Rejoin only from the final branch section, after real movement and on the local exit arm.
   const rejoin=K.nearestTrackWindow(c,D.points,D.exit,.025),oldBranch=before.t;
   const exitGap=signed(D.exit,rejoin.p);
   const forward=physical>.02&&c.speed>0&&((c.x-old.x)*Math.cos(D.tangent(rejoin.p))+(c.y-old.y)*Math.sin(D.tangent(rejoin.p)))>=-physical*.2;
   const alongExit=physical>.02?((c.x-old.x)*Math.cos(D.tangent(rejoin.p))+(c.y-old.y)*Math.sin(D.tangent(rejoin.p)))/physical:0;
   // Both lanes overlap at the dry outlet; allow the final 12% only if
   // the previous sample was already there and the car actually heads into the outgoing lane.
   const half=D.shortcutHalfAt(b.t);
   // Transfer only through the dry overlap, with forward physical travel.
   const oldMain=K.nearestTrackWindow(old,D.points,D.exit,.025);
   // R15M7: accept the dry, forward exit approach only, not a wider shortcut.
   const exitApproach=p>=D.entry+(
     D.exit-D.entry)*.84&&oldBranch>=.84&&b.t>=.86&&b.t>=oldBranch-.002&&exitGap>=-.004&&exitGap<=.022&&alongExit>.15&&physical>.02&&c.speed>0&&
       oldMain.distance<=D.laneHalf+38&&rejoin.distance<=D.laneHalf+32&&rejoin.distance<oldMain.distance-.02&&Math.abs(
     b.t-oldBranch)*D.shortcutLength<=physical*2.4+5;
   const dryEarly=exitApproach&&rejoin.distance<=D.laneHalf&&(before.distance<=half+18||(c.bridgeOffSeconds||0)>0||oldMain.distance<=D.laneHalf);
   const exitMotion=physical>.02?((c.x-old.x)*Math.cos(out)+(c.y-old.y)*Math.sin(out))/physical:0;
   const dryTip=oldBranch>=.97&&b.t>=.995&&p>=D.entry+(D.exit-D.entry)*.95&&
    Math.abs(exitGap)<=.015&&b.distance<=D.bridgeHalf+18&&before.distance<=D.bridgeHalf+18&&
    rejoin.distance<=D.laneHalf-24&&oldMain.distance<=D.laneHalf-12&&
    plane(c,Q,out)>=-4&&exitMotion>.20&&physical>.02&&c.speed>0&&!D.wet(old)&&!D.wet(c);
   if((dryTip||dryEarly||oldBranch>=.88&&b.t>=.90&&Math.abs(exitGap)<=.022&&rejoin.distance<=D.laneHalf-12&&forward&&(
     b.distance>D.bridgeHalf-8||b.t>=.97))&&physical>.02&&c.speed>0&&Math.abs(b.t-oldBranch)*D.shortcutLength<=physical*2.4+5){
    c.onBridge=false;c.bridgeOffSeconds=0;c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;c.routeStableP=rejoin.p;
      c.routeResolvedNear={...rejoin,shortcut:false};c.routeDecision=dryTip?'bath-dry-tip-rejoin':dryEarly?'bath-dry-exit-rejoin':'bath-legal-rejoin';
      c.deskTry=false;c.shortcutCompleted=(c.shortcutCompleted||0)+1;trace(c.routeDecision,rejoin.distance);if(c===race.player)SND?.sfx('landing');
      return true;
   }
   // A dry edge may be grazed briefly; no progress credit while outside.
   if(b.t<gate-.045)return fail('bath-shortcut-fall');
   if(b.distance>half){c.bridgeOffSeconds=(c.bridgeOffSeconds||0)+dt;const exitGrace=exitApproach&&b.distance<=half+44&&c.bridgeOffSeconds<=.40;
     if(!exitGrace&&(b.distance>half+10||c.bridgeOffSeconds>.12))return fail('bath-shortcut-fall');c.routeResolvedNear={...b,p,shortcut:true};
     trace('bath-edge-grace',b.distance);return true;}c.bridgeOffSeconds=0;
   if(Math.abs(b.t-before.t)*D.shortcutLength>physical*2.4+5)return fail('bath-shortcut-cut');
   c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;
   const phase=D.entry+(D.exit-D.entry)*b.t;c.routeStableP=phase;c.routeResolvedNear={...b,p:phase};c.routeDecision='bath-manual-cut';
     trace(c.routeDecision,b.distance);
   // Wet ceramic: a modest speed-dependent drag, with no steering assistance.
   const cap=(c.profile?.max||250)*.97;if(c.speed>cap)c.speed=cap+(c.speed-cap)*Math.exp(-dt*4.5);
   if(plane(old,Q,out)<0&&plane(c,Q,out)>=0&&b.t>.97&&b.distance<D.bridgeHalf-10&&c.speed>0&&Math.cos(K.angleDiff(c.a,out))>.35){c.onBridge=false;
     c.routeStableP=D.exit;c.routeResolvedNear={...D.point(D.exit),distance:K.distance(c,D.point(D.exit)),p:D.exit,shortcut:false};c.deskTry=false;
     c.shortcutCompleted=(c.shortcutCompleted||0)+1;if(c===race.player)SND?.sfx('landing');}
   return true;
  }
  // The dry ceramic shoulder is physically drivable. Follow only the same local road arm, with extra breadth where the hairdryer blows. Never
  // give shortcut, checkpoint or finish credit while outside the legal lane.
  // Crossing onto a distant arm, entering the basin or going off the counter
  // still goes through the original protection and penalty paths.
  const lane=D.halfAt(p),dryLimit=lane+(p>=DRYER[0]&&p<=DRYER[1]?168:75);
  const localDry=(car,near)=>{
   if(race.r43TrackFixesV1!==true||!race.regole3d||near.distance>dryLimit)return false;
   const R=window.TTRBagno3D,outer=R.circuito.oltre(car);
   if(outer||R.nellAcqua(car.x,car.y,race))return false;
   if(near.distance<=lane+24)return true;
   const global=K.nearestTrack(car,D.points);
   return K.phaseGap(global.p,p)<=.034||global.distance>lane+16;
  };
  const returningDry=localDry(c,n);
  // Same bounded phase correction as the stability hotfix, but no global arm snap.
  let stable=p;const allowed=Math.min(24,physical*1.85+.12),from=K.nearestTrackWindow(old,D.points,p,.012);
  if(physical>.02&&(n.distance<=lane+24&&from.distance<=lane+30||returningDry&&localDry(old,from))){const a=D.tangent(n.p),align=((c.x-old.x)*Math.cos(a)+(
    c.y-old.y)*Math.sin(a))/physical;if(Math.abs(advance)<=allowed||align*Math.sign(advance)>.12)stable=K.mod(p+K.clamp(
    advance,-allowed,allowed)/D.length,1);}
  const near=K.nearestTrackWindow(c,D.points,stable,.009);c.routeStableP=stable;c.offtrack=near.distance>D.halfAt(stable)+16;
    c.offtrackSeconds=c.offtrack?(c.offtrackSeconds||0)+dt:0;c.routeResolvedNear={...near,p:stable,shortcut:false};
    c.routeDecision=c.offtrack?'bath-outside':'bath-local';c.routePinch=c.offtrack?{phase:stable}:null;
  if(race.time-(c.routeTraceAt??-Infinity)>=.099){const log=(c.routeTrace??(c.routeTrace=[]));
    log.push({t:+race.time.toFixed(3),x:+c.x.toFixed(2),y:+c.y.toFixed(2),p:c.p,stable,near:n.p,d:+near.distance.toFixed(
    1),decision:c.routeDecision,oilSpin:+(c.oilSpin||0).toFixed(3),slip:+(c.slip||0).toFixed(3)});if(log.length>40)log.shift();
    c.routeTraceAt=race.time;}
  if(c.offtrackSeconds>.8&&near.distance>D.halfAt(stable)+38&&!(c.respawnGrace>0)&&!returningDry&&!(race.r43TrackFixesV1===true&&race.regole3d&&window.TTRBagno3D.circuito.oltre(c))){recover(c,'bath-route-cut');return false;}
  if(c.jump<=0&&D.damp(c)){c.speed*=Math.exp(-dt*.32);if(!c.bathDamp&&c===race.player)SND?.sfx('oilSkid');c.bathDamp=true;}else c.bathDamp=false;
  if(c.jump<=0&&D.inSoft(c,D.sponge,31)){
   c.speed*=Math.exp(-dt*1.65);
   if(!c.bathSponge&&c===race.player)SND?.sfx('slowSurface');
   c.bathSponge=true
  }else c.bathSponge=false;
  // Un solo impulso sul passaggio effettivo, per piloti e CPU. Nessun bonus di velocità.
  if(physical>.02&&!c.offtrack&&!(c.respawnGrace>0)&&!(c.jump>0)&&!(c.jumpCd>0)&&c.speed>68&&
    Math.abs(signed(D.swab.p,stable))<.035&&D.crossesSwab(old,c)){
   c.jump=c.jumpTotal=D.swab.air;
   c.jumpCd=.56;
   c.bathSwabJumps=(c.bathSwabJumps||0)+1;
   if(c===race.player)SND?.sfx('bathBrushRib')
  }
  if(!busy(stable)&&!c.offtrack&&near.distance<80&&!D.wet(D.point(stable))&&!(c.respawnGrace>0)&&c.speed>=0&&Math.cos(K.angleDiff(
    c.a,D.tangent(stable)))>.2){c.lastCheckpoint=stable;c.lastValidPosition={...D.point(stable),p:stable,a:D.tangent(
    stable),laps:c.lapsCompleted,flags:c.flags.slice(),elimDistance:c.elimDistance};const h=(c.bathSafeHistory??(c.bathSafeHistory=[]));
    if(!h.length||h.at(-1).laps!==c.lapsCompleted||K.phaseGap(h.at(-1).p,stable)>.009){h.push({...c.lastValidPosition,flags:c.flags.slice()});
    if(h.length>16)h.shift();}}
  return true;
 }
 function drive(c,race,s){const p=c.routeStableP??c.p,near=K.nearestTrackWindow(c,D.points,p,.028),hard=s.pace>=.999;
  if(hard&&!c.aiPersonality)c.aiPersonality=['aggressive','technical','strategic'][((c.id-1)%3+3)%3];
  const speed=Math.abs(c.speed),look=(hard?86:65)+Math.min(hard?72:58,speed*.20),phase=p+look/D.length,a=D.tangent(phase),normal=D.point(
    phase),nx=-Math.sin(a),ny=Math.cos(a);
  let target=normal,lead=null,gap=Infinity,hardPaceGain=1;
  for(const o of race.cars){if(o===c||o.done||o.eliminated||o.jump>0)continue;
    const dx=o.x-c.x,dy=o.y-c.y,f=dx*Math.cos(c.a)+dy*Math.sin(c.a),l=-dx*Math.sin(c.a)+dy*Math.cos(c.a);
    if(f>10&&f<135&&Math.abs(l)<45&&f<gap){lead=o;gap=f;}}
  const valid=q=>K.nearestTrackWindow(q,D.points,phase,.035).distance<D.laneHalf-(c.width||36)*.5-8;
  const safe=q=>valid(q)&&!D.wet(q)&&!D.props.some(o=>K.distance(q,o)<o.r+32)&&!race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&K.distance(q,o)<42);
  if(hard&&!c.onBridge&&!(
    p>D.entry-.035&&p<D.entry+.043)&&near.distance<55){const delta=105/D.length,l=D.point(phase-delta),r=D.point(phase+delta),off=K.clamp(((
    l.x+r.x)/2-normal.x)*nx+((l.y+r.y)/2-normal.y)*ny,-28,28);const q={x:normal.x+nx*off,y:normal.y+ny*off};if(safe(q))target=q;}
  if((race.mode==='online'||!window.TTRRacingIntelligence)&&lead&&s.pass>0&&near.distance<75&&lead.speed<c.speed+12&&!(c.aiPassCooldown>race.time)){const side=((
    lead.x-normal.x)*nx+(lead.y-normal.y)*ny)>0?-1:1;for(const dir of [side,-side]){const q={x:normal.x+nx*dir*s.pass,y:normal.y+ny*dir*s.pass};
    if(safe(q)){c.aiPassSide=dir;c.aiPassUntil=race.time+1;c.aiPassCooldown=race.time+2;c.aiPassAttempts=(c.aiPassAttempts||0)+1;break;}}}
  if(c.aiPassUntil>race.time){const q={x:normal.x+nx*c.aiPassSide*s.pass,y:normal.y+ny*c.aiPassSide*s.pass};if(safe(q))target=q;else c.aiPassUntil=0;}
  if(race.mode!=='online'&&window.TTRRacingIntelligence&&!c.onBridge&&near.distance<65&&!(
    p>D.entry-.075&&p<D.exit+.025))target=window.TTRRacingIntelligence.plan(c,race,s,D,p,phase,target,{obstacles:D.props,valid:q=>valid(q)&&!D.wet(
    q)});
  for(const o of D.props){if(K.distance(c,o)>160||K.distance(target,o)>o.r+35)continue;const side=((o.x-normal.x)*nx+(o.y-normal.y)*ny)>0?-1:1;
    const q={x:normal.x+nx*side*46,y:normal.y+ny*side*46};if(safe(q))target=q;break;}
  if(!c.onBridge&&D.wet(target)){for(const side of [-1,1]){const q={x:normal.x+nx*side*65,y:normal.y+ny*side*65};if(safe(q)){target=q;break;}}}
  if(near.distance>100||c.aiRecoveryUntil>race.time)target=D.point(p+.008);
  const visit=(race.elim?.round||0)+':'+c.lapsCompleted;
  const decisionZone=p>D.entry-(hard?.060:.035)&&p<D.entry-(hard?.004:.010);
  if(decisionZone&&c.deskChoiceVisit!==visit){c.deskChoiceVisit=visit;c.deskTry=false;
    c.bathChoicePending=Math.random()<(s.pace<.9?.12:s.pace<.99?.35:.8);c.shortcutDecisionCount=(c.shortcutDecisionCount||0)+1;}
  if(decisionZone&&c.bathChoicePending&&!c.deskTry){const waterRisk=window.TTREnvironmentEvents.branchHazard(race.environmentEvents,D,speed);
    const gateBlocked=race.cars.some(o=>o!==c&&!o.done&&!o.eliminated&&K.distance(o,P)<(hard?64:84));const clear=(!waterRisk||hard)&&!gateBlocked;
    if(hard){const m=(c.bathGateStats??(c.bathGateStats={waterBlockedFrames:0,trafficBlockedFrames:0,alignmentBlockedFrames:0}));
    if(waterRisk)m.waterBlockedFrames++;if(gateBlocked)m.trafficBlockedFrames++;
    if(!waterRisk&&!gateBlocked&&(near.distance>=65||Math.abs(K.angleDiff(c.a,D.tangent(p)))>=.55||speed<=80))m.alignmentBlockedFrames++;
    }if(clear&&near.distance<86&&Math.abs(K.angleDiff(c.a,D.tangent(p)))<(hard?.68:.55)&&speed>(hard?68:80)&&!(
    c.respawnGrace>0)&&!(c.aiRecoveryUntil>race.time)){c.deskTry=true;c.bathChoicePending=false;c.shortcutAttemptCount=(c.shortcutAttemptCount||0)+1;
    }}
  if(!decisionZone)c.bathChoicePending=false;
  if(!hard&&!c.onBridge&&p<D.entry-.01&&c.deskTry&&window.TTREnvironmentEvents.branchHazard(race.environmentEvents,D,speed)){c.deskTry=false;
    c.environmentShortcutAvoids=(c.environmentShortcutAvoids||0)+1;}
  if(race.mode!=='online'&&!c.onBridge&&c.deskTry&&p>D.entry+.014&&near.distance<D.laneHalf-30){c.deskTry=false;c.bathChoicePending=false;c.aiPassUntil=0;}
  if(c.onBridge||c.deskTry&&p>D.entry-(hard?.060:.035)&&p<D.entry+.043){const b=D.shortcutNearest(c);
    const branchTarget=D.shortcutPoint(Math.min(1,b.t+Math.min(.11,(110+speed*.12)/D.shortcutLength)));
    if(c.onBridge){target=b.t>.91?D.point(D.exit+.006):branchTarget;}else{const w0=K.clamp((p-(D.entry-.035))/.026,0,1),w=w0*w0*(3-2*w0);
    const aim=hard?(race.mode==='online'?D.shortcutPoint(Math.max(.14,Math.min(.32,b.t+.10))):D.shortcutPoint(Math.max(.10,Math.min(
    .18,b.t+.075)))):branchTarget;target={x:normal.x+(aim.x-normal.x)*w,y:normal.y+(aim.y-normal.y)*w};}}
  if(!c.onBridge&&(p>D.entry+.043||c.aiRecoveryUntil>race.time||c.respawnGrace>0))c.deskTry=false;
  const oil=c.onBridge?window.TTRRaceDrivers.avoidOil(c,race,s,target,D.shortcutTangent(D.shortcutNearest(
    c).t),q=>!D.wet(q)&&D.shortcutNearest(q).distance<=D.bridgeHalf-(
    c.width||36)*.5-7,[],{maxOffset:36}):c.deskTry?{target,slow:false}:window.TTRRaceDrivers.avoidOil(c,race,s,target,a,q=>valid(q)&&!D.wet(q),D.props);
    target=oil.target;
  const water=window.TTREnvironmentEvents.bridgeWaterLevel?.(race.environmentEvents,c)||0;
  // Anticipate retained sideways motion on wet ceramic; no change to physical grip.
  if(c.onBridge&&water>0){const horizon=hard?.32:.17;target={x:target.x-(c.skidVX||0)*horizon,y:target.y-(c.skidVY||0)*horizon};}
  const d=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a),steer=K.clamp(d*(hard?3.7:3.3),-1,1);
  if(c.reverseRecovery>0)return {steer:-steer||1,gas:false,brake:true};
  const bend=Math.max(Math.abs(K.angleDiff(D.tangent(p+.017),D.tangent(p))),Math.abs(K.angleDiff(D.tangent(p+.029),D.tangent(p+.012))));
  const cap=c.profile.max*(c.boost>0?1.42:1);let desired=cap*(1-K.clamp((bend-.20)*(hard?.18:.55),0,.52));
    if(c.onBridge||c.deskTry){const b=D.shortcutNearest(c),t=b.t,curve=Math.abs(K.angleDiff(D.shortcutTangent(Math.min(1,t+.10)),D.shortcutTangent(
    t)));const blend=c.onBridge?1:K.clamp((p-D.entry+.035)/.035,0,1);desired=desired*(1-blend)+cap*(1-K.clamp((curve-.12)*.46,0,.36))*blend;}
  if(Math.abs(d)>.30)desired=Math.min(desired,cap*(1-K.clamp((Math.abs(d)-.25)*(hard?.43:.68),0,.65)));
  if(lead&&gap<(hard?48:60)&&!(c.aiPassUntil>race.time))desired=Math.min(desired,Math.max(70,lead.speed));
    if(c.onBridge||c.deskTry){const b=D.shortcutNearest(c);const mis=K.clamp(Math.max((b.distance-24)/65,(Math.abs(d)-.18)/.65),0,1);
    const limit=Math.min(cap*(hard?.995:.94),hard?258:235);desired=Math.min(desired,limit*(1-(b.t>.74?.18:.18)*mis));
    }else if(near.distance>95)desired=Math.min(desired,110);if(oil.slow)desired=Math.min(desired,cap*(c.onBridge?.64:hard?.86:.65));
  if(c.onBridge&&water>0){const edge=D.shortcutNearest(c).distance;const wetLimit=cap*(hard?.92:.82)*(1-.18*water*K.clamp((edge-10)/40,0,1));
    desired=Math.min(desired,wetLimit);}
  if(hard&&!(c.aiRecoveryUntil>race.time)&&!(c.respawnGrace>0))desired=Math.min(cap,desired*hardPaceGain+4);
  if(c.onBridge||c.deskTry&&p>=D.entry-.009){const z=D.shortcutNearest(c);if(Math.abs(d)>.28||z.distance>28)desired=Math.min(desired,145);}
  const brake=c.speed>desired+12&&c.speed>70;
    return {steer,gas:!brake&&(desired>=cap*(hard?.94:.96)||c.speed<desired+(hard?10:5)),brake};
 }
 window.TTRBathRules=Object.freeze(
   {environment,drive,enter,transit,exitAssistDuration,contactSnapshot,softenContact,brushFootprint,markOil,drawBrushOil,beginBrushSpin,spinTravelHeading});
   })();

window.TTRBathG41 = Object.freeze({ track: window.TTRBathTrack, rules: window.TTRBathRules });
Object.assign(window, prima);
})();
