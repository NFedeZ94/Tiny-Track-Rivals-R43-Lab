/* Tiny Track Rivals — Fase 6h: grafica delle minimappe.
 * Estratto dal legacy senza modificare gli algoritmi di disegno.
 */
(()=>{'use strict';
const COLORS=Object.freeze({shortcut:'#46f5e2',pickup:'#ffce4d',entry:'#ffd45b',exit:'#46f5e2'});
// Schematic previews use the canonical race coordinates with one uniform scale.
function drawTrackPreview(canvas,options){
 const {points,point,tangent,shortcuts=[],pickups=[],pockets=[],pocketPath=[],thumbnail=false,sterile=false}=options||{};
 if(!canvas||!points?.length)return;
 const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height;
 const bounds=[...points,...shortcuts.flat(),...pickups,...pockets,...pocketPath].filter(p=>Number.isFinite(p?.x)&&Number.isFinite(p?.y));
 const x0=Math.min(...bounds.map(p=>p.x)),x1=Math.max(...bounds.map(p=>p.x)),y0=Math.min(...bounds.map(p=>p.y)),y1=Math.max(...bounds.map(p=>p.y));
 const unit=Math.min(W/440,H/260),pad=thumbnail?8:Math.max(14,18*unit),k=Math.min((W-2*pad)/Math.max(1,x1-x0),(H-2*pad)/Math.max(1,y1-y0));
 const cx=(x0+x1)/2,cy=(y0+y1)/2;
 ctx.clearRect(0,0,W,H);ctx.fillStyle='#18232f';ctx.fillRect(0,0,W,H);
 ctx.save();ctx.translate(W/2,H/2);ctx.scale(k,k);ctx.translate(-cx,-cy);ctx.lineCap='round';ctx.lineJoin='round';
 const u=(thumbnail?.74:Math.max(.75,unit))/k;
 function path(list,close=false){ctx.beginPath();list.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));if(close)ctx.closePath();}
 const stroke=(color,width)=>{ctx.strokeStyle=color;ctx.lineWidth=width*u;ctx.stroke();};
 path(points,true);stroke('#071019',13);stroke('#8998a7',9);stroke('#c4ced7',2);
 if(sterile){ctx.restore();return;}
 for(const line of shortcuts){if(!line?.length)continue;path(line);stroke('#101c25',7);ctx.setLineDash([6*u,5*u]);stroke(COLORS.shortcut,3.8);ctx.setLineDash([]);}
 if(pockets.length>1){path(pocketPath.length>1?pocketPath:pockets);ctx.setLineDash([3*u,6*u]);stroke(COLORS.shortcut,2.4);ctx.setLineDash([]);}
 for(const q of pickups){const r=6.7*u;path([{x:q.x,y:q.y-r},{x:q.x+r,y:q.y},{x:q.x,y:q.y+r},{x:q.x-r,y:q.y}],true);ctx.fillStyle=COLORS.pickup;ctx.fill();stroke('#071019',1.7);}
 for(const p of pockets){const r=7*u;ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.fillStyle=p.role==='entry'?COLORS.entry:COLORS.exit;ctx.fill();stroke('#071019',1.6);if(!thumbnail){ctx.fillStyle='#071019';ctx.font='bold '+(10*u)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(p.role==='entry'?'A':'C',p.x,p.y);}}
 const f=point(0),a=tangent(0);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(a);
 const cell=2.7*u;for(let row=0;row<2;row++)for(let col=0;col<6;col++){ctx.fillStyle=(row+col)%2?'#071019':'#fff';ctx.fillRect((row-1)*cell,(col-3)*cell,cell,cell);}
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
