(()=>{'use strict';
// R20M: shared prerendered 3D models. All anchors are world-space coordinates.
// Orthographic projection keeps mesh widths stable. No rescaling, no live 3D.
const toastBounds=Object.freeze({"toast-up-70.png":[-138,-56,157,122],"toast-down-70.png":[-16,-83,157,135],"toast-up-flat.png":[-138,-49,157,115],"toast-down-flat.png":[-16,-73,157,125],"brick-70.png":[-416,-79,437,186],"desk-ruler-70.png":[-803,-114,819,214],"desk-keyboard-70.png":[418,-17,1527,330],"desk-mouse-70.png":[-266,-282,535,565],"garage-bridge-70.png":[-475,-85,491,151],"garage-pail-70.png":[-84,-95,159,169],"brick-flat.png":[-416,-68,437,175],"desk-ruler-flat.png":[-803,-106,819,207],"desk-keyboard-flat.png":[418,-15,1527,329],"desk-mouse-flat.png":[-266,-281,535,565],"garage-bridge-flat.png":[-475,-75,491,141],"garage-pail-flat.png":[-84,-84,159,158]}),modelRatios=Object.freeze({"desk-keyboard-70.png":1,"desk-mouse-70.png":1,"desk-keyboard-flat.png":1,"desk-mouse-flat.png":1}),toastImages={},modelPromises=new Map(),paintedBridges=new Set();
const cameraKey=()=>window.TTRCameraLab?.tilted?'70':'flat';
const loadToast=key=>{if(modelPromises.has(key))return modelPromises.get(key);const task=new Promise(resolve=>{if(typeof Image==='undefined'){resolve(false);return;}const im=new Image();let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);if(ok)toastImages[key]=im;resolve(ok);};const timer=setTimeout(()=>finish(false),4000);im.onload=()=>{const b=toastBounds[key];const ratio=modelRatios[key]||2;finish(im.naturalWidth===b[2]*ratio&&im.naturalHeight===b[3]*ratio);};im.onerror=()=>finish(false);im.src='assets/breakfast-r20k/'+key+'?v=r20o';});modelPromises.set(key,task);return task;};
const modelKeys=Object.freeze({breakfast:['toast-up','toast-down','brick'],desk:['desk-ruler','desk-keyboard','desk-mouse'],garage:['garage-bridge','garage-pail']});
function prepareModels(group){return Promise.all((modelKeys[group]||[]).map(name=>loadToast(name+'-'+cameraKey()+'.png')));}
const toastReady=prepareModels('breakfast');
function drawBakedModel(ctx,name,x,y,vertical){const key=name+'-'+cameraKey()+'.png',im=toastImages[key],b=toastBounds[key];const expected=cameraKey()==='70'?Math.cos(70*Math.PI/180)/Math.sin(70*Math.PI/180):.18;const actual=vertical??(window.TTRCameraLab?.tilted?(window.TTRCameraLab.heightFactor??.342)/(window.TTRCameraLab.factor||1):.18);if(!im||!b||Math.abs(actual-expected)>.0005){paintedBridges.delete(key);return false;}ctx.drawImage(im,x+b[0],y+b[1],b[2],b[3]);if(name==='desk-ruler'||name==='garage-bridge')paintedBridges.add(key);return true;}
// R20O: shared visual profile of the raised bridges. Only rendering, never physics.
const bridgeProfiles=Object.freeze({"desk-ruler":{"height":54,"up":0.18,"down":0.17,"start":0,"end":1},"garage-bridge":{"height":62,"up":0.14,"down":0.14,"start":0.325,"end":0.775}});
function bridgeSurfaceHeight(name,t){const p=bridgeProfiles[name];if(!p||!Number.isFinite(t))return 0;const u=(t-p.start)/(p.end-p.start);return p.height*Math.max(0,Math.min(1,u/p.up,(1-u)/p.down));}
function bridgeName(track){return track?.id==='garage-grid'?'garage-bridge':track?.id==='desk-drift'?'desk-ruler':null;}
function bridgeVisualActive(track){const name=bridgeName(track);return !!name&&paintedBridges.has(name+'-'+cameraKey()+'.png');}
function bridgeVisualLift(track,point){if(!bridgeVisualActive(track))return 0;const p=track.shortcutPoint(0),a=track.shortcutTangent(),t=((point.x-p.x)*Math.cos(a)+(point.y-p.y)*Math.sin(a))/track.shortcutLength;const vertical=window.TTRCameraLab?.tilted?(window.TTRCameraLab.heightFactor??.342)/(window.TTRCameraLab.factor||1):.18;return bridgeSurfaceHeight(bridgeName(track),t)*vertical;}
function drawProjectedBridgeOil(ctx,track,o,clock,draw){if(!bridgeVisualActive(track))return false;const name=bridgeName(track),p=bridgeProfiles[name],origin=track.shortcutPoint(0),a=track.shortcutTangent(),ca=Math.cos(a),sa=Math.sin(a),l=track.shortcutLength,h=track.bridgeHalf;const ts=[...new Set([0,p.start,p.start+(p.end-p.start)*p.up,p.end-(p.end-p.start)*p.down,p.end,1])];const project=(t,y)=>{const x=origin.x+ca*t*l-sa*y,Y=origin.y+sa*t*l+ca*y;return [x,Y-bridgeVisualLift(track,{x,y:Y})];};ctx.save();ctx.beginPath();const corners=[...ts.map(t=>project(t,-h)),...ts.slice().reverse().map(t=>project(t,h))];corners.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.clip();ctx.translate(0,-bridgeVisualLift(track,o));draw(ctx,o,clock);ctx.restore();return true;}
function drawToastModel(ctx,x,y,ascending,vertical){return drawBakedModel(ctx,'toast-'+(ascending?'up':'down'),x,y,vertical);}
// R20P: remaining scene models. Lazy by circuit, non-blocking on errors.
const sceneBounds=Object.freeze({"garden-bridge-70":[-75,-446,145,464],"garden-hose-70":[-527,-397,600,489],"bath-towel-70":[-199,-198,401,399],"bath-towel-flat":[-199,-198,401,399]}),sceneImages=new Map(),sceneLoads=new Map();
const sceneKey=name=>name+'-'+(name.startsWith('garden-')?'70':cameraKey());
function loadSceneModel(name){const key=sceneKey(name);if(sceneLoads.has(key))return sceneLoads.get(key);const task=new Promise(resolve=>{if(typeof Image==='undefined'){resolve(false);return;}const im=new Image(),b=sceneBounds[key];let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);if(ok)sceneImages.set(key,im);resolve(ok);};const timer=setTimeout(()=>finish(false),4000);im.onload=()=>finish(!!b&&im.naturalWidth===b[2]*2&&im.naturalHeight===b[3]*2);im.onerror=()=>finish(false);im.src='assets/props-r20p/'+key+'.webp?v=r20q';});sceneLoads.set(key,task);return task;}
function prepareSceneModels(group){const names=group==='garden'?['garden-bridge','garden-hose']:group==='bath'?['bath-towel']:[];return Promise.all(names.map(loadSceneModel));}
function drawSceneModel(ctx,name,x,y){const key=sceneKey(name),im=sceneImages.get(key),b=sceneBounds[key];if(!im||!b)return false;ctx.drawImage(im,x+b[0],y+b[1],b[2],b[3]);return true;}
// R15M6: shared ramp side faces. The existing driving surface is the upper plane.
// Offset the underside in world Y, never the route or upper deck. Bake with static track art.
function paintRampDepth(ctx,pts,half,height,up,down,palette){
 if(pts.length<2)return;
 const factor=window.TTRCameraLab?.factor||1,vertical=window.TTRCameraLab?.tilted?(window.TTRCameraLab.heightFactor??Math.cos(70*Math.PI/180))/factor:.18;
 const lengths=[0];for(let i=1;i<pts.length;i++)lengths.push(lengths[i-1]+Math.hypot(pts[i].x-pts[i-1].x,pts[i].y-pts[i-1].y));const total=lengths.at(-1)||1;
 const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
 const edges=pts.map((q,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],ang=Math.atan2(b.y-a.y,b.x-a.x),t=lengths[i]/total,d=height*vertical*ease(t/up)*ease((1-t)/down),nx=-Math.sin(ang)*half,ny=Math.cos(ang)*half;return {l:{x:q.x+nx,y:q.y+ny},r:{x:q.x-nx,y:q.y-ny},d};});
 ctx.save();ctx.lineJoin='round';
 for(const side of ['l','r']){const e=edges;ctx.beginPath();e.forEach((v,i)=>i?ctx.lineTo(v[side].x,v[side].y):ctx.moveTo(v[side].x,v[side].y));for(let i=e.length-1;i>=0;i--)ctx.lineTo(e[i][side].x,e[i][side].y+e[i].d);ctx.closePath();ctx.fillStyle=palette[side==='l'?0:1];ctx.fill();ctx.strokeStyle=palette[2];ctx.lineWidth=1.5;ctx.stroke();
 ctx.beginPath();e.forEach((v,i)=>i?ctx.lineTo(v[side].x,v[side].y+v.d*.72):ctx.moveTo(v[side].x,v[side].y+v.d*.72));ctx.strokeStyle=palette[3];ctx.lineWidth=2;ctx.stroke();}
 ctx.restore();
}
window.TTRRampDepth=Object.freeze({paint:paintRampDepth});
// Fase 6.4: solo pittura del circuito, algoritmo originale.
function paintBridgeDeck(deps){const {bridgeCtx,WORLD_W,WORLD_H,shortcutSamples}=deps;const ctx=bridgeCtx;
 ctx.clearRect(0,0,WORLD_W,WORLD_H);
 // FIX65: three real surfaces, never paint the old continuous toast below the carton.
 const B=window.TTRCore.breakfastBridge,first=shortcutSamples[0],last=shortcutSamples.at(-1),L=B.length;
 const factor=window.TTRCameraLab?.factor||1,vertical=window.TTRCameraLab?.tilted?(window.TTRCameraLab.heightFactor??.342)/factor:.18;
 // Project the depth in world Y; the upper faces stay aligned with the actual driving coordinates.
 const ca=Math.cos(B.angle),sa=Math.sin(B.angle),depth=B.height*vertical;
 const P=(x,y,d=0)=>[first.x+ca*x-sa*y,first.y+sa*x+ca*y-window.TTRCore.breakfastSurfaceHeight(x/L)*vertical+d];
 const poly=(ps,fill,stroke='#754023',w=2.8)=>{ctx.beginPath();ps.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.lineJoin='round';ctx.stroke();}};
 // R20J: solid breakfast props, not a stretched sprite or a triangular bread wedge.
 // All top coordinates still come from the approved driving plane. Butter is decorative.
 const ramp=(start,end,ascending)=>{
   const toe=(ascending?start:end)*L;
   if(drawToastModel(ctx,first.x+ca*toe,first.y+sa*toe,ascending,vertical))return;
   // Retain the previous drawing only as a deterministic fallback if sprite decoding fails.
   const uToX=u=>(ascending?start+(end-start)*u:end-(end-start)*u)*L;
   const onPlane=(u,v)=>{const x=uToX(u);return P(x,v*window.TTRCore.breakfastHalf(x/L));};
   const atHeight=(u,y,h)=>{const x=uToX(u);return P(x,y,window.TTRCore.breakfastSurfaceHeight(x/L)*vertical-h*vertical);};
   const mix=(a,b,t)=>a+(b-a)*t;
   // Two actual rectangular butter pats, with flat tops and folded wrapper bases.
   // The top rests against the underside at the lower end of each pat.
   const butter=(lo,hi)=>{
     const u0=.77,u1=.96,h=window.TTRCore.breakfastSurfaceHeight(uToX(u0)/L)-5;
     const corners=[[u0,lo],[u1,lo],[u1,hi],[u0,hi]];
     const top=corners.map(([u,y])=>atHeight(u,y,h));
     const base=corners.map(([u,y])=>atHeight(u,y,0));
     const foot=[[u0-.026,lo-3],[u1+.019,lo-3],[u1+.019,hi+3],[u0-.026,hi+3]].map(([u,y])=>atHeight(u,y,0));
     ctx.save();ctx.shadowColor='#61402e70';ctx.shadowBlur=6;ctx.shadowOffsetY=3;poly(foot,'#c7ae83',null);ctx.restore();
     poly(foot,'#f9efcb','#b4a07a',1.25);
     // Paint the far faces first; the nearest edge is selected in world Y.
     const faces=top.map((p,i)=>({i,j:(i+1)%4,y:(base[i][1]+base[(i+1)%4][1])/2})).sort((a,b)=>a.y-b.y);
     for(const {i,j} of faces){
       const g=ctx.createLinearGradient(...top[i],...base[i]);g.addColorStop(0,'#f7d96d');g.addColorStop(1,'#d7a23b');
       poly([top[i],top[j],base[j],base[i]],g,'#ad7931',1.4);
       const seam=[mix(top[i][0],base[i][0],.83),mix(top[i][1],base[i][1],.83)],seam2=[mix(top[j][0],base[j][0],.83),mix(top[j][1],base[j][1],.83)];
       poly([seam,seam2,base[j],base[i]],'#f7e9bc','#c6ab72',.8);
     }
     poly(top,'#fff0a0','#c59b40',1.2);
   };
   // Two separate pats under the high end, within the ramp footprint.
   // A proper bread silhouette in plane coordinates: broad rounded shoulders,
   // crust and irregular porous crumb. Both slices share identical geometry.
   const outline=[[0,-.68],[.012,-.82],[.04,-.94],[.075,-.98],[.16,-1],[.73,-1],[.82,-.99],[.9,-.96],[.955,-.87],[.988,-.69],[1,-.47],[.998,-.27],[.986,0],[.998,.27],[1,.47],[.988,.69],[.955,.87],[.9,.96],[.82,.99],[.73,1],[.16,1],[.075,.98],[.04,.94],[.012,.82],[0,.68]];
   const face=outline.map(([u,v])=>onPlane(u,v));
   const underside=outline.map(([u,v],i)=>{const z=window.TTRCore.breakfastSurfaceHeight(uToX(u)/L)*vertical;return [face[i][0],face[i][1]+Math.min(5.5,z)];});
   const shadow=outline.map(([u,v])=>atHeight(u,v*window.TTRCore.breakfastHalf(uToX(u)/L),0));
   // A thin crust edge, never a face extending to the cloth except at the toe.
   ctx.save();ctx.shadowColor='#6e493943';ctx.shadowBlur=7;ctx.shadowOffsetY=3;poly(shadow,'#7e543820',null);ctx.restore();
   butter(-36,-3);butter(3,36);
   const edges=face.map((p,i)=>({i,j:(i+1)%face.length,y:(underside[i][1]+underside[(i+1)%face.length][1])/2})).sort((a,b)=>a.y-b.y);
   for(const {i,j} of edges)poly([face[i],face[j],underside[j],underside[i]],'#a76131',null);
   const crust=ctx.createLinearGradient(...onPlane(0,0),...onPlane(1,0));crust.addColorStop(0,'#c98b45');crust.addColorStop(.52,'#b77937');crust.addColorStop(1,'#9b592d');
   poly(face,crust,'#704326',2.2);
   const inner=outline.map(([u,v])=>onPlane(.055+.89*u,.83*v));
   const crumb=ctx.createLinearGradient(...onPlane(.1,-.6),...onPlane(.88,.7));crumb.addColorStop(0,'#fff0be');crumb.addColorStop(.55,'#f2d89b');crumb.addColorStop(1,'#e1b87b');
   poly(inner,crumb,'#bc8247',1.6);
   ctx.save();ctx.clip();
   // Deterministic baked crumb texture; no animation, new image or network request.
   const rand=(i,k)=>{const n=Math.sin(i*129.17+k*37.31)*43758.5453;return n-Math.floor(n);};
   for(let i=0;i<64;i++){
     const u=.085+.83*rand(i,1),v=(rand(i,2)-.5)*1.58,p=onPlane(u,v),r=.65+1.55*rand(i,3);
     ctx.beginPath();ctx.ellipse(p[0],p[1],r,r*(.58+.28*rand(i,4)),B.angle+rand(i,5)*1.3,0,Math.PI*2);ctx.fillStyle=i%4===0?'#ab783f9c':'#b98b4a69';ctx.fill();
     if(i%3===0){ctx.beginPath();ctx.ellipse(p[0]-.25,p[1]+.7,r*.65,r*.30,B.angle,0,Math.PI*2);ctx.fillStyle='#fff4c78c';ctx.fill();}
   }
   ctx.restore();
 };
 // Independent shadows on the cloth, also leave the air gap visible.
 const x0=B.deckStart*L,x1=B.deckEnd*L,h=B.half;
 const A=P(x0,-h),C=P(x1,-h),D=P(x1,h),E=P(x0,h),low=p=>[p[0],p[1]+depth];
 ramp(0,B.lip,true);ramp(B.deckEnd,1,false);
 if(drawBakedModel(ctx,'brick',first.x+ca*x0,first.y+sa*x0,vertical))return;
 ctx.save();ctx.shadowColor='#492c246b';ctx.shadowBlur=14;ctx.shadowOffsetY=6;poly([low(A),low(C),low(D),low(E)],'#73513648',null);ctx.restore();
 // FIX72: a real laid-flat juice box: printed paperboard, sealed folded ends,
 // a foil straw opening and a wrapped straw printed on the side face.
 poly([A,E,low(E),low(A)],'#d6c6a2','#70543a',2.4);poly([A,C,low(C),low(A)],'#e4dbbd','#70543a',2.4);poly([C,D,low(D),low(C)],'#b6a383','#70543a',2.4);poly([E,D,low(D),low(E)],'#d7b884','#70543a',2.4);
 const grad=ctx.createLinearGradient(...A,...E);grad.addColorStop(0,'#fff6d8');grad.addColorStop(.50,'#fffdf0');grad.addColorStop(1,'#e5d5ad');poly([A,C,D,E],grad,'#846344',3);
 const span=x1-x0;
 poly([P(x0+18,-h+2),P(x0+span*.71,-h+2),P(x0+span*.85,h-2),P(x0+18,h-2)],'#f6a52b',null);
 poly([P(x0+18,h-15),P(x1-18,h-15),P(x1-18,h-2),P(x0+18,h-2)],'#347742',null);
 // folded and crimped seals drawn flat, not additional obstacles
 for(const x of [x0,x1-15]){poly([P(x,-h+1),P(x+15,-h+1),P(x+15,h-1),P(x,h-1)],'#e7dfc7','#a18c67',1.2);poly([P(x,-h+1),P(x+15,0),P(x,h-1)],'#b8a687','#aa9878',1);}
 // Side wrapper: paper straw in translucent sleeve.
 poly([P(x0+span*.30,h,depth*.34),P(x0+span*.68,h,depth*.34),P(x0+span*.68,h,depth*.69),P(x0+span*.30,h,depth*.69)],'#faf2d5','#ab9369',1);
 const center=P(x0+span*.54,0);ctx.save();ctx.translate(...center);ctx.rotate(B.angle+Math.PI);
 // Unbranded orange artwork only.
 ctx.save();ctx.translate(0,-1);ctx.fillStyle='#e98416';ctx.strokeStyle='#a94d14';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-14,0,24,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle='#ffbb3c';ctx.beginPath();ctx.arc(15,9,22,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.strokeStyle='#fff0af';ctx.lineWidth=2;for(let i=0;i<8;i++){const a=i*Math.PI/4;ctx.beginPath();ctx.moveTo(15,9);ctx.lineTo(15+Math.cos(a)*19,9+Math.sin(a)*19);ctx.stroke();}ctx.fillStyle='#398648';ctx.beginPath();ctx.ellipse(-5,-25,17,6,-.5,0,Math.PI*2);ctx.fill();ctx.restore();
 ctx.fillStyle='#d8d8d1';ctx.strokeStyle='#a0967a';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(-span*.41,-h+14,6,6,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();

}
function paintClothPattern(ctx,left,top,right,bottom){
  // Original 74-unit tiles, anchored to the real tablecloth coordinates.
  const x0=70+Math.floor((left-70)/74)*74,y0=65+Math.floor((top-65)/74)*74;
  for(let y=y0;y<bottom;y+=74)for(let x=x0;x<right;x+=74){
    const xx=Math.floor((x-70)/74),yy=Math.floor((y-65)/74);
    ctx.fillStyle=(xx+yy)%2?'#f0c8bc':'#fbf0e5';ctx.fillRect(x,y,74,74);
    ctx.fillStyle='#a8554a1b';ctx.fillRect(x,y,74,2);ctx.fillRect(x,y,2,74);
  }
}
function paintWorld(deps){const {trackCtx,WORLD_W,WORLD_H,K,points,drawCrumb,jamPatch,jamSpillPath,trackPoint,tangent,drawPoly}=deps;const ctx=trackCtx,W=WORLD_W,H=WORLD_H;
  // Original cartoon breakfast-table world; no external sprites or copyrighted materials.
  const wood=ctx.createLinearGradient(0,0,W,H);wood.addColorStop(0,'#a86a48');wood.addColorStop(.47,'#d19a65');wood.addColorStop(1,'#875638');
  ctx.fillStyle=wood;ctx.fillRect(0,0,W,H);
  for(let y=0;y<H;y+=91){ctx.fillStyle=y%182===0?'#fff3d00c':'#54382712';ctx.fillRect(0,y,W,90);ctx.strokeStyle='#65412531';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  // A vast red gingham tablecloth and stitched hem, with warm, soft colours.
  ctx.save();ctx.shadowColor='#412f30a1';ctx.shadowBlur=22;ctx.shadowOffsetY=18;
  ctx.fillStyle='#f7e6d7';ctx.fillRect(70,65,W-140,H-120);ctx.restore();
  paintClothPattern(ctx,70,65,W-70,H-55);
  ctx.strokeStyle='#e9dad0';ctx.lineWidth=8;ctx.setLineDash([7,9]);ctx.strokeRect(89,82,W-178,H-154);ctx.setLineDash([]);
  // The course IS the uninterrupted gingham cloth. No tinted pavement or translucent curbs.
  // The crumb edges alone define the winding route and reveal its driving direction.
  // Pixel-toon racing boundary: hand-placed bread and biscuit crumbs, never plastic curbs.
  // The lane remains the same softly compressed gingham fabric beneath them.
  ctx.lineCap='round';ctx.lineJoin='round';
  // Render ONLY individually validated marker positions (including tiny chips):
  // no unchecked decorative scatter can invade the cloth driving corridor.
  for(const marker of K.crumbMarkers(points,8)){
    drawCrumb(ctx,marker.x,marker.y,marker.r,marker.seed);
  }
  // A single wide, irregular puddle runs from the jar lip to the race lane.
  // Its central part still matches the existing sticky physics footprint.
  ctx.save();ctx.translate(jamPatch.x,jamPatch.y);ctx.rotate(jamPatch.angle);
  jamSpillPath(ctx);
  const jamBase=ctx.createLinearGradient(-42,-75,48,158);
  jamBase.addColorStop(0,'#79183b');jamBase.addColorStop(.45,'#a51f53');
  jamBase.addColorStop(.82,'#bd2b60');jamBase.addColorStop(1,'#8a1a45');
  ctx.fillStyle=jamBase;ctx.strokeStyle='#61152fcf';ctx.lineWidth=3.5;ctx.fill();ctx.stroke();
  jamSpillPath(ctx);ctx.clip();
  // Semi-opaque cooked fruit pulp: many irregular translucent lobes suspended
  // inside darker syrup. Deterministic positions prevent shimmer or flicker.
  for(let i=0;i<78;i++){
    const h=n=>{const x=Math.sin(i*83.29+n*19.17)*43758.5453;return x-Math.floor(x);};
    const x=(h(1)-.5)*112,y=-94+h(2)*254,rx=2.5+h(3)*7.6,ry=2+h(4)*6.3;
    ctx.save();ctx.translate(x,y);ctx.rotate((h(5)-.5)*1.3);
    ctx.fillStyle=i%5===0?'#e66677a8':i%3===0?'#781b35c4':'#c63b58a5';
    ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#e67b8892';ctx.beginPath();ctx.ellipse(-rx*.18,-ry*.18,rx*.35,ry*.29,0,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  // Tiny fruit flecks and embedded seeds, not reflective paint spots.
  for(let i=0;i<54;i++){
    const hash=n=>{const x=Math.sin(i*127.12+n*9.67)*17643.312;return x-Math.floor(x);};
    const x=(hash(1)-.5)*109,y=-90+hash(2)*245;
    ctx.fillStyle=i%4===0?'#e78e91c4':'#61213cd0';ctx.beginPath();
    ctx.ellipse(x,y,.8+hash(3)*1.15,1.4+hash(4)*1.25,hash(5)*3,0,Math.PI*2);ctx.fill();
  }
  ctx.restore();
  // Elevated toast bridge lives in an independent overpass layer; ground cars
  // going across the original track can pass visually UNDER its deck.
  // Start/finish spans the actual full lane, including both sides of the line.
  const f=trackPoint(0),ang=tangent(0),nx=-Math.sin(ang),ny=Math.cos(ang),fx=Math.cos(ang),fy=Math.sin(ang);
  for(let row=0;row<3;row++)for(let col=-12;col<12;col++){
    const cx=f.x+nx*(col*10+5)+fx*(row*10-10),cy=f.y+ny*(col*10+5)+fy*(row*10-10);
    drawPoly(ctx,[[cx-nx*5-fx*5,cy-ny*5-fy*5],[cx+nx*5-fx*5,cy+ny*5-fy*5],[cx+nx*5+fx*5,cy+ny*5+fy*5],[cx-nx*5+fx*5,cy-ny*5+fy*5]],(row+col)%2?'#f9f5e9':'#292d3b');
  }
}
window.TTRCircuitVisuals=Object.freeze({paintBridgeDeck,paintWorld,paintClothPattern,toastReady,prepareModels,drawBakedModel,bridgeSurfaceHeight,bridgeVisualActive,bridgeVisualLift,drawProjectedBridgeOil,prepareSceneModels,drawSceneModel});
})();
