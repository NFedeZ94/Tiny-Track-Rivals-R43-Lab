/* Tiny Track Rivals — Fase 6h: grafica delle minimappe.
 * Estratto dal legacy senza modificare gli algoritmi di disegno.
 */
(()=>{'use strict';
const COLORS=Object.freeze({shortcut:'#46f5e2',pickup:'#26d8f1',entry:'#ffd45b',exit:'#46f5e2'});
// RC3: Colazione Turbo C3 and Box di Biliardo B1 previews draw a reduced snapshot of the real static world
// (same world coordinates), so cloth, felt, frame and props match the race. A preview drawn before its
// image is ready is repainted once, if its canvas is still on screen and was not redrawn meanwhile.
const ART=Object.freeze({breakfast:{src:'assets/track-previews/colazione-c3.webp?v=rc3',w:2200,h:1450},
  billiard:{src:'assets/track-previews/box-b1.webp?v=rc3',w:2600,h:1600}});
const artImages={},artWaiting=new Map();
function artFor(theme){
 const a=ART[theme];if(!a||typeof Image!=='function')return null;let img=artImages[theme];
 if(!img){img=artImages[theme]=new Image();img.onload=()=>{for(const [canvas,job] of [...artWaiting])if(job.theme===theme){
   artWaiting.delete(canvas);if(canvas.isConnected)drawTrackPreview(canvas,job.options);}};img.src=a.src;}
 return img.complete&&img.naturalWidth?{img,w:a.w,h:a.h}:null;
}
for(const theme of Object.keys(ART))artFor(theme);
function drawTrackPreview(canvas,options){
 const {points,point,tangent,world,theme='plain',shortcuts=[],pickups=[],pockets=[],selection=false,thumbnail=false}=options||{};
 if(!canvas||!points?.length)return;
 artWaiting.delete(canvas);const art=ART[theme]?artFor(theme):null;if(ART[theme]&&!art)artWaiting.set(canvas,{theme,options});
 const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
 const compact=selection&&thumbnail&&(theme==='breakfast'||theme==='billiard');
 const baseBounds=theme==='billiard'?[...points,...pockets.flatMap(p=>{const r=compact?(p.rimR??p.r):p.r+12;return [{x:p.x-r,y:p.y-r},{x:p.x+r,y:p.y+r}];})]:points;
 const bounds=selection?[...baseBounds,...shortcuts.flat(),...pickups]:baseBounds;
 let x0=Math.min(...bounds.map(p=>p.x)),x1=Math.max(...bounds.map(p=>p.x)),y0=Math.min(...bounds.map(p=>p.y)),y1=Math.max(...bounds.map(p=>p.y));
 // With the real art, frame the whole lane (crumb or cushion edges included) inside the painted world.
 if(art){const m=150;x0=Math.max(0,x0-m);y0=Math.max(0,y0-m);x1=Math.min(art.w,x1+m);y1=Math.min(art.h,y1+m);}
 const pad=art?0:compact?(theme==='breakfast'?7:3):selection&&theme!=='breakfast'?Math.max(8,Math.min(W,H)*.035):theme==='plain'?24:16;
 const k=Math.min((W-pad*2)/(x1-x0),(H-pad*2)/(y1-y0));
 const cx=(x0+x1)/2,cy=(y0+y1)/2;
 ctx.clearRect(0,0,W,H);ctx.save();ctx.translate(W/2,H/2);ctx.scale(k,k);ctx.translate(-cx,-cy);
 const left=cx-W/(2*k),top=cy-H/(2*k),right=cx+W/(2*k),bottom=cy+H/(2*k);
 if(art){ctx.fillStyle=theme==='billiard'?'#241a2e':'#6b3a22';ctx.fillRect(left,top,right-left,bottom-top);ctx.drawImage(art.img,0,0,art.w,art.h);}
 else if(theme==='breakfast')window.TTRCircuitVisuals.paintClothPattern(ctx,left,top,right,bottom);
 else {let bg=theme==='desk'?'#956749':theme==='bath'?'#b7dce4':theme==='garage'?'#777c80':theme==='garden'?'#527448':theme==='market'?'#ded8c9':theme==='sofa'?'#66847e':'#111d40';if(theme==='billiard'){bg=ctx.createLinearGradient(250,145,2300,1450);bg.addColorStop(0,'#226d50');bg.addColorStop(.5,'#175b45');bg.addColorStop(1,'#124839');}ctx.fillStyle=bg;ctx.fillRect(left,top,right-left,bottom-top);
  if(theme==='bath'||theme==='garage'||theme==='market'){
   const tile=(theme==='bath'?19:39)/k;ctx.beginPath();
   for(let x=Math.floor(left/tile)*tile;x<right;x+=tile){ctx.moveTo(x,top);ctx.lineTo(x,bottom);}
   for(let y=Math.floor(top/tile)*tile;y<bottom;y+=tile){ctx.moveTo(left,y);ctx.lineTo(right,y);}
   ctx.strokeStyle=theme==='bath'?'#eaf5f5':theme==='market'?'#bdb7aa':'#65696d';ctx.lineWidth=1/k;ctx.stroke();
  }
 }
 ctx.lineCap='round';ctx.lineJoin='round';
 function path(list,close=false){ctx.beginPath();list.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));if(close)ctx.closePath();}
 if(art){ctx.restore();return;}
 path(points,true);ctx.strokeStyle=theme==='breakfast'?'#50382f':theme==='billiard'?'#11382d':theme==='bath'?'#31566a':theme==='garage'?'#292f35':'#274f86';ctx.lineWidth=8/k;ctx.stroke();
 ctx.strokeStyle=theme==='breakfast'?'#fff5dd':theme==='billiard'?'#dcefc7':theme==='bath'?'#fff4d5':theme==='garage'?'#f2dfae':'#f2d78e';ctx.lineWidth=3/k;ctx.stroke();
 if(['plain','desk','bath','garage','garden','market','sofa'].includes(theme)){
  for(const line of shortcuts){path(line);ctx.strokeStyle='#073f61';ctx.lineWidth=6/k;ctx.stroke();ctx.strokeStyle=COLORS.shortcut;ctx.lineWidth=3/k;ctx.stroke();}
  for(const q of pickups){const r=3.5/k;path([{x:q.x,y:q.y-r},{x:q.x+r,y:q.y},{x:q.x,y:q.y+r},{x:q.x-r,y:q.y}],true);ctx.fillStyle=COLORS.pickup;ctx.fill();}
  for(const p of pockets){ctx.beginPath();ctx.arc(p.x,p.y,5/k,0,Math.PI*2);ctx.fillStyle=p.role==='entry'?COLORS.entry:COLORS.exit;ctx.fill();}
 }
 if(theme==='billiard'){
  // All six physical pockets; no labels or additional decorative objects.
  for(const p of pockets){ctx.beginPath();ctx.arc(p.x,p.y,p.rimR,0,Math.PI*2);ctx.fillStyle='#091512';ctx.fill();ctx.strokeStyle=p.role==='entry'?'#e4b63c':p.role==='exit'?'#52cbdf':'#62462e';ctx.lineWidth=2/k;ctx.stroke();}
 }
 const f=point(0),a=tangent(0);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(a);
 const cell=2.6/k;for(let row=0;row<2;row++)for(let col=0;col<6;col++){ctx.fillStyle=(row+col)%2?'#122239':'#fff';ctx.fillRect((row-1)*cell,(col-3)*cell,cell,cell);}
 ctx.restore();ctx.restore();
}
function drawActualMinimap(canvas,points,trackPoint){
 drawTrackPreview(canvas,{points,point:trackPoint,tangent:p=>{const a=trackPoint(p-.001),b=trackPoint(p+.001);return Math.atan2(b.y-a.y,b.x-a.x);}});
}

function createRaceMiniBase(points,shortcutSamples,WORLD_W,WORLD_H,pickups=[]){
const miniBase=document.createElement('canvas');miniBase.width=280;miniBase.height=180;
const miniBg=miniBase.getContext('2d');miniBg.save();miniBg.translate(140,90);miniBg.scale(245/WORLD_W,153/WORLD_H);miniBg.translate(-WORLD_W/2,-WORLD_H/2);
miniBg.beginPath();points.forEach((p,i)=>i?miniBg.lineTo(p.x,p.y):miniBg.moveTo(p.x,p.y));miniBg.closePath();
miniBg.strokeStyle='#dce8e9';miniBg.lineWidth=52;miniBg.stroke();miniBg.strokeStyle='#5d778c';miniBg.lineWidth=37;miniBg.stroke();
for(const line of (Array.isArray(shortcutSamples[0])?shortcutSamples:[shortcutSamples])){miniBg.save();miniBg.beginPath();line.forEach((q,i)=>i?miniBg.lineTo(q.x,q.y):miniBg.moveTo(q.x,q.y));
miniBg.lineCap='round';miniBg.lineJoin='round';miniBg.strokeStyle='#083d55';miniBg.lineWidth=33;miniBg.stroke();
miniBg.strokeStyle='#46f5e2';miniBg.lineWidth=20;miniBg.stroke();miniBg.restore();}for(const q of pickups){miniBg.fillStyle=COLORS.pickup;miniBg.beginPath();miniBg.moveTo(q.x,q.y-30);miniBg.lineTo(q.x+30,q.y);miniBg.lineTo(q.x,q.y+30);miniBg.lineTo(q.x-30,q.y);miniBg.closePath();miniBg.fill();}miniBg.restore();
return miniBase;
}
function renderRaceMini(mg,miniBase,race,WORLD_W,WORLD_H){if(!race)return;mg.clearRect(0,0,280,180);mg.drawImage(miniBase,0,0);mg.save();mg.translate(140,90);mg.scale(245/WORLD_W,153/WORLD_H);mg.translate(-WORLD_W/2,-WORLD_H/2);
for(const c of race.cars){mg.fillStyle=window.TTRR45Drivers?.color(c.id,c===race.player)||(c===race.player?'#ffdc76':'#ff766f');mg.beginPath();mg.arc(c.x,c.y,c===race.player?20:14,0,Math.PI*2);mg.fill();}mg.restore();}

window.TTRMinimapVisuals=Object.freeze({COLORS,drawTrackPreview,drawActualMinimap,createRaceMiniBase,renderRaceMini});
})();
