(()=>{'use strict';const G=window.Garden,TAU=Math.PI*2,F=Math.sin(70*Math.PI/180),Z=Math.cos(70*Math.PI/180),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));function render(ctx,deck){
function path(ctx,ps,close=false){ctx.beginPath();ps.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));if(close)ctx.closePath();}
function stroke(ctx,ps,col,w,close=false){path(ctx,ps,close);ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke();}
function ell(ctx,x,y,rx,ry,col,edge=null,lw=3){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=col;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=lw;ctx.stroke();}}
function poly(ctx,ps,col,edge='#303e32',lw=2){path(ctx,ps.map(p=>({x:p[0],y:p[1]})),true);ctx.fillStyle=col;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=lw;ctx.stroke();}}
function rect(ctx,x,y,w,h,r,col,edge=null){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=col;ctx.fill();if(edge){ctx.strokeStyle=edge;ctx.lineWidth=3;ctx.stroke();}}
let seed=536;function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
// Cached ground. All objects are drawn at actual track coordinates.
const ground=ctx.canvas;let b=ctx;ctx.clearRect(0,0,G.W,G.H);deck.clearRect(0,0,G.W,G.H);
let sky=b.createLinearGradient(0,0,0,G.H);sky.addColorStop(0,'#7fb05a');sky.addColorStop(1,'#5c8740');b.fillStyle=sky;b.fillRect(0,0,G.W,G.H);
for(let y=0;y<G.H;y+=110)for(let x=0;x<G.W;x+=110){b.fillStyle=Math.floor(x/110)%2?'#6d964b':'#689148';b.fillRect(x,y,110,110);}for(let i=0;i<7600;i++){let x=rnd()*G.W,y=rnd()*G.H;b.fillStyle=i%3===0?'#4a773c55':i%3===1?'#88aa5966':'#d4e2a61c';b.fillRect(x,y,2+rnd()*6,3+rnd()*5);}for(let i=0;i<240;i++){let x=rnd()*G.W,y=rnd()*G.H;ell(b,x,y,18+rnd()*34,8+rnd()*15,rnd()>.5?'#6e9d4b22':'#4c72331d');}
// Raised planting beds and ornamental pond, clear of driveable paths.
const pond=G.pond;ell(b,pond.x,pond.y,125,225,'#344e35');ell(b,pond.x,pond.y,116,214,'#527d82','#2c4c48',8);ell(b,pond.x,pond.y,103,198,'#64a4aa');for(let i=0;i<28;i++){let x=pond.x+(rnd()-.5)*190,y=pond.y+(rnd()-.5)*360;if(Math.hypot((x-pond.x)/103,(y-pond.y)/198)<.9)ell(b,x,y,12+rnd()*13,3,'#b3d9d477');}
// Main route: gravel borders, pale stone, shadow and curbs.
stroke(b,G.main.s,'#324c34',G.half*2+38,true);stroke(b,G.main.s,'#8a7656',G.half*2+19,true);stroke(b,G.main.s,'#dbc8a8',G.half*2,true);stroke(b,G.main.s,'#cdb48c',G.half*2-17,true);
function portion(a,z,n=180){return Array.from({length:n+1},(_,i)=>G.main.point(a+(z-a)*i/n));}
const dirtPath=portion(G.dirt.start,G.dirt.end), dampPath=portion(G.damp.start,G.damp.end), pebblePath=portion(G.pebbles.start,G.pebbles.end), hosePath=portion(G.hose.start,G.hose.end);
stroke(b,dirtPath,'#9b754d',G.half*1.14);stroke(b,dirtPath,'#a98256',G.half*.88);stroke(b,dampPath,'#8d9182',G.half*1.22);stroke(b,dampPath,'#a7ab9e',G.half*.85);stroke(b,pebblePath,'#b2a28a',G.half*1.6);stroke(b,hosePath,'#7d9167',G.half*.95);
for(let i=0;i<240;i++){let p=G.dirt.start+rnd()*(G.dirt.end-G.dirt.start),q=G.offset(p,(rnd()-.5)*130);b.save();b.translate(q.x,q.y);b.rotate(q.a+.4);rect(b,-10,-4,20,8,3,rnd()>.5?'#8b6845':'#b38858',null);b.restore();}
for(let i=0;i<90;i++){let p=G.damp.start+rnd()*(G.damp.end-G.damp.start),q=G.offset(p,(rnd()-.5)*120);ell(b,q.x,q.y,14+rnd()*20,5+rnd()*8,'#9bc0c944');ell(b,q.x,q.y,10+rnd()*10,3+rnd()*5,'#cfe5eb33');}
for(let i=0;i<180;i++){let p=G.pebbles.start+rnd()*(G.pebbles.end-G.pebbles.start),q=G.offset(p,(rnd()-.5)*140);ell(b,q.x+2,q.y+4,5+rnd()*5,4,'#655f52');ell(b,q.x,q.y,5+rnd()*5,4,'#d6c9b1','#8a8170',1);}
// A single dressed-stone patio, bounded by two transverse thresholds.
const paving=GardenPaving, outline=paving.outline.map(([x,y])=>({x,y}));
function polygonPoints(a){return a.map(([x,y])=>({x,y}));}
function inside(q,a){let hit=false;for(let i=0,j=a.length-1;i<a.length;j=i++){const [x,y]=a[i],[u,v]=a[j];if((y>q.y)!=(v>q.y)&&q.x<(u-x)*(q.y-y)/(v-y)+x)hit=!hit;}return hit;}
// Dirt covers the entire width right up to the stone threshold.
for(const a of paving.dirt){path(b,polygonPoints(a),true);b.fillStyle='#aa8359';b.fill();b.save();b.clip();for(let i=0;i<620;i++){let p=G.dirt.start+rnd()*(G.dirt.end-G.dirt.start),q=G.offset(p,(rnd()-.5)*204);ell(b,q.x,q.y,2+rnd()*5,1+rnd()*2,i%2?'#8f6c4a66':'#c6a47488');}b.restore();}
// Raised continuous rim, inner field and individually inset, non-overlapping stones.
poly(b,paving.outline,'#ae9a7d','#746b57',2.4);
poly(b,paving.field,'#c7b79e','#e4d3b3',2);
// Fine mineral texture on the continuous compensation bed.
b.save();path(b,polygonPoints(paving.field),true);b.clip();let bedSeed=7123;const bedRand=()=>((bedSeed=(bedSeed*1664525+1013904223)>>>0)/4294967296);let bx=paving.field.map(p=>p[0]),by=paving.field.map(p=>p[1]);let minx=Math.min(...bx),maxx=Math.max(...bx),miny=Math.min(...by),maxy=Math.max(...by);for(let i=0;i<5800;i++){let x=minx+bedRand()*(maxx-minx),y=miny+bedRand()*(maxy-miny);ell(b,x,y,1+bedRand()*1.7,.6+bedRand(),i%2?'#8f806b22':'#efe2c63b');}b.restore();
const stone=['#d2c1a8','#d9c9b0','#c9bba5','#dfcdb1','#c5b49b','#d3c7b6'];
for(let i=0;i<paving.tiles.length;i++){const a=paving.tiles[i];poly(b,a,'#9b8a73','#756c5b',.7);b.save();path(b,polygonPoints(a),true);b.clip();let x=a.reduce((s,p)=>s+p[0],0)/a.length,y=a.reduce((s,p)=>s+p[1],0)/a.length;let grad=b.createLinearGradient(x-25,y-24,x+25,y+24);grad.addColorStop(0,'#e5d7be');grad.addColorStop(.24,stone[(i*13)%6]);grad.addColorStop(1,stone[(i*13)%6]);b.fillStyle=grad;b.fillRect(x-110,y-110,220,220);b.strokeStyle='#eee3ce9c';b.lineWidth=2;path(b,polygonPoints(a),true);b.stroke();for(let k=0;k<5;k++)ell(b,x+(bedRand()-.5)*40,y+(bedRand()-.5)*30,1,1,'#96887255');b.restore();}
for(let i=0;i<870;i++)rnd(); // preserve R6 scenery seed
// End caps span the full width; their flat seam separates the materials, not loose tiles.
for(const [p,sgn] of [[G.patio.start,1],[G.patio.end,-1]]){let q=G.main.point(p),a=G.tangent(p);b.save();b.translate(q.x,q.y);b.rotate(a);b.beginPath();b.rect(sgn===1?0:-20,-G.half+4,20,G.half*2-8);b.clip();for(let k=0;k<5;k++){let y=-G.half+4+k*(G.half*2-8)/5;rect(b,sgn===1?1:-19,y+1,18,(G.half*2-8)/5-2,1.5,k%2?'#c2af90':'#cbb99b','#85755e');}b.restore();}
// Curbs are sampled on the boundary of the actual buffered road, not on
// independent rectangles. Rounded turns retain a single coherent edge.
for(let i=0;i<GardenCurbs.length;i++){let ps=GardenCurbs[i].map(([x,y])=>({x,y}));if(ps.some(q=>G.shortcuts.some(s=>s.nearest(q).distance<s.half+15)))continue;path(b,ps);b.lineJoin='round';b.lineCap='butt';b.lineWidth=16;b.strokeStyle='#606b50';b.stroke();b.lineWidth=11;b.strokeStyle=i%2?'#d8d1ad':'#bdb995';b.stroke();}
// Branches: narrow, readable approaches, raised structures at the actual
// shortcut coordinates. Project the same visual height into the car sprite.
const [bridge,saucer]=G.shortcuts;
function onBranch(s,t,d=0,h=0){let q=s.point(t),u=s.point(Math.max(0,t-.0004)),v=s.point(Math.min(1,t+.0004)),a=Math.atan2(v.y-u.y,v.x-u.x);return {x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d-h*Z/F,a};}
const bridgeHeight=G.bridgeHeight;
const saucerHeight=G.saucerHeight;
function strip(ctx,s,t0,t1,half,height,top,edge,side){let n=Math.max(2,Math.ceil((t1-t0)*s.length/10)),a=[],d=[],base=[];for(let i=0;i<=n;i++){let t=t0+(t1-t0)*i/n,h=height(t),w=typeof half==='function'?half(t):half;a.push(onBranch(s,t,-w,h));d.push(onBranch(s,t,w,h));base.push(onBranch(s,t,w,0));}poly(ctx,d.concat(base.reverse()).map(p=>[p.x,p.y]),side,edge,2);poly(ctx,a.concat(d.reverse()).map(p=>[p.x,p.y]),top,edge,2);}
function branchApproach(s){
 // Isolate the branch artwork before erasing the main road footprint. Do not
 // erase the real road/curbs or change the underlying route/height geometry.
 const samples=Array.from({length:161},(_,i)=>s.point(i/160)),pad=(s.maxHalf||s.half)+8;
 const left=Math.floor(Math.min(...samples.map(q=>q.x))-pad),top=Math.floor(Math.min(...samples.map(q=>q.y))-pad);
 const right=Math.ceil(Math.max(...samples.map(q=>q.x))+pad),bottom=Math.ceil(Math.max(...samples.map(q=>q.y))+pad);
 const layer=document.createElement('canvas');layer.width=right-left;layer.height=bottom-top;
 const c=layer.getContext('2d');c.translate(-left,-top);
 strip(c,s,0,1,t=>s.halfAt(t),()=>0,'#b8a481','#6d6850','#6d6850');
 c.globalCompositeOperation='destination-out';stroke(c,G.main.s,'#000',G.half*2,true);
 b.drawImage(layer,left,top);layer.width=layer.height=1;
}
// R20Q: short ground transitions fill the removed ramp toes; the bridge deck and rails stay fixed.
// Ramp toes are part of the continuous deck ribbon below.
branchApproach(saucer);
// pond details: reeds, reflected arcs and lily pads, beneath the bridge.
for(let i=0;i<5;i++){let q=i===0?{x:pond.x-180,y:pond.y-35}:{x:pond.x+(i%2?1:-1)*(91+(i%3)*8),y:pond.y-130+i*57};ell(b,q.x,q.y,18,12,'#386f55','#285746',1.8);b.strokeStyle='#a1c77d';b.lineWidth=1.5;b.beginPath();b.moveTo(q.x,q.y);b.lineTo(q.x+10,q.y-7);b.stroke();if(i%2===0){for(let j=0;j<5;j++)ell(b,q.x+Math.cos(j*TAU/5)*6,q.y+Math.sin(j*TAU/5)*5,5,4,'#f5c2d1','#b57995',.8);ell(b,q.x,q.y,3,3,'#f5d477');}}
b=deck;
// One wooden inclined board at each end, and a plank deck exactly bounded by the rails.
// Rebuild the deck from the approved shared geometry: the baked model
// contains the old multi-board ramps and must not hide this correction.
{
const r=G.bridgeRail,plankStart=r.start,plankEnd=r.end,planks=Math.round((plankEnd-plankStart)*bridge.length/25);
const rampRanges=[[G.bridgeRamp.start,plankStart],[plankEnd,G.bridgeRamp.end]];
// Continuous structural ribbon bounded by the outer edges of the two wooden ramps.
// The two small boards retain the v2 pitch. No separate outlined end caps.
const arc=(a,z)=>{let sum=0,q=onBranch(bridge,a,0,bridgeHeight(a));for(let i=1;i<=64;i++){const t=a+(z-a)*i/64,v=onBranch(bridge,t,0,bridgeHeight(t));sum+=Math.hypot(v.x-q.x,v.y-q.y);q=v;}return sum;};
const pitch=Math.min(arc(plankStart,plankEnd)/planks,...rampRanges.map(([a,z])=>arc(a,z)/2));
function stepFrom(a,z,length){let lo=0,hi=1;for(let i=0;i<24;i++){let mid=(lo+hi)/2,t=a+(z-a)*mid;if(arc(a,t)<length)lo=mid;else hi=mid;}return a+(z-a)*(lo+hi)/2;}
const start=stepFrom(plankStart,G.bridgeRamp.start,2*pitch),end=stepFrom(plankEnd,G.bridgeRamp.end,2*pitch);
strip(b,bridge,start,end,bridge.halfAt,bridgeHeight,'#bda17a',null,'#977854');
// Contiguous panel geometry, sampled along the curved path; shared seams have
// no uncovered gaps, no transverse outline around individual ramp sections.
const edge=(t,side,inset=0)=>onBranch(bridge,t,side*(bridge.halfAt(t)-inset),bridgeHeight(t));
function panel(t,u,color){const n=Math.max(2,Math.ceil((u-t)*bridge.length/5));const left=[],right=[];for(let i=0;i<=n;i++){const q=t+(u-t)*i/n;left.push(edge(q,-1,2));right.push(edge(q,1,2));}poly(b,left.concat(right.reverse()).map(q=>[q.x,q.y]),color,null);}
function seam(t,color='#806044',width=1){stroke(b,[edge(t,-1,2),edge(t,1,2)],color,width);}
function board(t,u,i){panel(t,u,['#c99a65','#d1a575','#c19360'][i%3]);const mid=(t+u)/2;for(const d of [-bridge.halfAt(mid)+9,bridge.halfAt(mid)-9]){const q=onBranch(bridge,mid,d,bridgeHeight(mid));ell(b,q.x,q.y,1.3,1.3,'#705a43');}}
for(const [a,z] of rampRanges){const entry=a<.5,join=entry?z:a,foot=entry?a:z;const mid=stepFrom(join,foot,pitch),toe=stepFrom(join,foot,2*pitch);
 // The two boards meet each other and the deck at exactly shared edges.
 board(Math.min(join,mid),Math.max(join,mid),0);board(Math.min(mid,toe),Math.max(mid,toe),1);seam(mid,'#805d3c',1);seam(toe);
}
for(let i=0;i<planks;i++){const t=plankStart+(plankEnd-plankStart)*i/planks,u=plankStart+(plankEnd-plankStart)*(i+1)/planks;board(t,u,i);seam(t);}
seam(plankEnd);
// Continuous perimeter on both sides, ending at the outermost wooden planks.
for(const side of [-1,1]){const line=Array.from({length:161},(_,i)=>edge(start+(end-start)*i/160,side));stroke(b,line,'#806044',1.8);}
for(const side of [-1,1]){const beam=Array.from({length:65},(_,i)=>{const t=plankStart+(plankEnd-plankStart)*i/64;return onBranch(bridge,t,side*(bridge.halfAt(t)-1),bridgeHeight(t));});stroke(b,beam,'#79563a',4);let rail=[];for(let i=0;i<=44;i++){let t=r.start+(r.end-r.start)*i/44;rail.push(onBranch(bridge,t,side*r.offsetAt(t),bridgeHeight(t)+13));}for(let i=0;i<7;i++){let t=r.start+(r.end-r.start)*i/6,q=onBranch(bridge,t,side*r.offsetAt(t),bridgeHeight(t)),top=onBranch(bridge,t,side*r.offsetAt(t),bridgeHeight(t)+16);stroke(b,[q,top],'#62492f',8);stroke(b,[q,top],'#d2ad79',4);}stroke(b,rail,'#5d432e',r.thickness);stroke(b,rail,'#e0b783',5);}
}
// Round terracotta saucer with visible ceramic side, inset dish, and two
// distinct approach ramps. The open arcs align with the driving direction.
let sq=saucer.point(.52),sa=onBranch(saucer,.52).a,sz=saucerHeight(.52)*Z/F;ell(b,sq.x+5,sq.y+9,109,108,'#3f493855');ell(b,sq.x,sq.y+3,106,105,'#96523e','#673d31',3);ell(b,sq.x,sq.y-sz,105,104,'#d58a60','#784c36',3);ell(b,sq.x,sq.y-sz,87,86,'#ae664b','#88503b',2);ell(b,sq.x,sq.y-sz,78,77,'#cf9670');
for(let j=0;j<2;j++){let t0=j===0?.37:.56,t1=j===0?.48:.67;strip(b,saucer,t0,t1,saucer.half,saucerHeight,'#d7aa83','#896247','#a27858');for(let i=1;i<5;i++){let t=t0+(t1-t0)*i/5;stroke(b,[onBranch(saucer,t,-saucer.half+14,saucerHeight(t)),onBranch(saucer,t,saucer.half-14,saucerHeight(t))],'#b58a68',1.4);}}
// Rim arcs leave a gap on each side of the travel axis.
for(let k=0;k<2;k++){let start=.35+k*Math.PI;let ps=Array.from({length:44},(_,i)=>{let t=start+(Math.PI-.70)*i/43,x=Math.cos(t)*96,y=Math.sin(t)*95;return{x:sq.x+x*Math.cos(sa)-y*Math.sin(sa),y:sq.y+x*Math.sin(sa)+y*Math.cos(sa)-sz-4}});stroke(b,ps,'#91543b',12);stroke(b,ps,'#e2a577',7);}
b=ctx;
// Hose coils straddling a part of the track, traversable bumps.
const puddle=G.hosePuddle;
const wet=Array.from({length:40},(_,i)=>{const a=i*TAU/40,k=1+.09*Math.sin(3*a+.6)+.06*Math.cos(5*a);return{x:puddle.x+Math.cos(a)*puddle.rx*k,y:puddle.y+Math.sin(a)*puddle.ry*k};});
path(b,wet.map(q=>({x:puddle.x+(q.x-puddle.x)*1.25,y:puddle.y+(q.y-puddle.y)*1.25})),true);b.fillStyle='#496d43';b.fill();path(b,wet,true);b.fillStyle='#609b9d';b.fill();b.strokeStyle='#416d69';b.lineWidth=2;b.stroke();ell(b,puddle.x-5,puddle.y-4,17,9,'#94c5bc66');
const hp=G.hoseFullPath;stroke(b,hp.map(p=>({x:p.x+3,y:p.y+4})),'#364c3266',22);
if(!window.TTRCircuitVisuals?.drawSceneModel?.(b,'garden-hose',hp[0].x,hp[0].y)){stroke(b,hp,'#225838',18);stroke(b,hp,'#4d8f56',13);stroke(b,hp.map(p=>({x:p.x-1.6,y:p.y-2.2})),'#9bcb71',4);
// Brass inlet and nozzle give the hose a visible beginning and end.
function fitting(q,outlet){b.save();b.translate(q.x,q.y);b.rotate(q.a);rect(b,-10,-9,21,18,3,'#9c793a','#574f2b');rect(b,-8,-6,16,10,2,'#d7b76a');for(let i=-6;i<=7;i+=5){b.fillStyle='#705b34';b.fillRect(i,-8,2,16);}if(outlet){rect(b,5,-11,15,22,4,'#405f51','#293f35');rect(b,9,-7,7,10,2,'#a8b8a1');ell(b,20,0,3,8,'#253f3b','#1d332c',1);}else{rect(b,-15,-9,9,18,3,'#b3b0a2','#5e695e');}b.restore();}
fitting(G.hoseInlet,false);fitting(G.hoseOutlet,true);
}
// Mesh tap uses its ground outlet as origin, aligned with the hose inlet.
GardenArt.drawWaterFixture(b,'tap',G.hoseInlet.x,G.hoseInlet.y,G.hoseInlet.a);

let st=G.main.point(0),a=G.tangent(0);b.save();b.translate(st.x,st.y);b.rotate(a);for(let i=0;i<2;i++)for(let j=0;j<12;j++){b.fillStyle=(i+j)%2?'#283339':'#fff8df';b.fillRect(i*13-13,j*17-102,13,17);}b.restore();
// Real shaded mesh props: generated once, then baked into the ground cache.

// Leave the coil, nozzle and water visibly clear of decorative foliage.
const nearHose=q=>G.hoseFullPath.some(p=>G.dist(q,p)<28)||G.dist(q,G.hosePuddle)<44;
// Decorative flowers, shrubs, fence posts and stepping stones outside racing lines.
for(let i=0;i<260;i++){let p=rnd(),q=G.offset(p,(rnd()<.5?-1:1)*(G.half+36+rnd()*34));if(G.main.nearest(q).distance<G.half+25||G.shortcuts.some(s=>s.nearest(q).distance<s.half+30)||G.props.some(o=>G.dist(q,o)<o.r+9)||nearHose(q)||Math.hypot((q.x-pond.x)/139,(q.y-pond.y)/239)<1)continue;ell(b,q.x+2,q.y+4,8,5,'#395f38');ell(b,q.x,q.y,7,5,i%4===0?'#ead58a':i%4===1?'#e79aa0':i%4===2?'#d7b9dc':'#fff2b3');ell(b,q.x,q.y,2.5,2.5,'#b38b38');}
for(let i=0;i<48;i++){let p=i/48,q=G.offset(p,(i%2?-1:1)*(G.half+84+((i%3)*8)));if(G.main.nearest(q).distance<G.half+30||G.shortcuts.some(s=>s.nearest(q).distance<s.half+35)||G.props.some(o=>G.dist(q,o)<o.r+26)||nearHose(q))continue;ell(b,q.x+4,q.y+6,23,11,'#33562e44');ell(b,q.x,q.y,21,10,'#4e8743');ell(b,q.x-11,q.y-2,15,9,'#5f974d');ell(b,q.x+10,q.y-6,14,8,'#7cab58');}
// Loose leaves and irregular patches of lawn, rather than isolated fence posts.
for(let i=0;i<70;i++){let p=(i+.23)/70,q=G.offset(p,(i%2?-1:1)*(G.half+72+(i%5)*7));if(q.x<60||q.y<60||q.x>G.W-60||q.y>G.H-60||G.main.nearest(q).distance<G.half+28||G.shortcuts.some(s=>s.nearest(q).distance<s.half+38)||G.props.some(o=>G.dist(q,o)<o.r+19)||nearHose(q))continue;b.save();b.translate(q.x,q.y);b.rotate(i*2.39);ell(b,1,2,7,3,'#395f3655');ell(b,0,0,7,3,i%4===0?'#b79855':'#8baa51');b.strokeStyle='#54763e';b.lineWidth=1;b.beginPath();b.moveTo(-5,0);b.lineTo(5,0);b.stroke();b.restore();}
for(let i=0;i<24;i++){let p=.14+i*.026,q=G.offset(p,(i%2?-1:1)*(G.half+68));if(G.main.nearest(q).distance<G.half+20||G.shortcuts.some(s=>s.nearest(q).distance<s.half+25)||G.props.some(o=>G.dist(q,o)<o.r+14)||nearHose(q))continue;ell(b,q.x+1,q.y+3,11,7,'#5b4f4060');ell(b,q.x,q.y,10,6,'#d4c19c','#8f8167',1);}
// Irrigation heads placed at the edge, associated with their actual event coordinates.
for(const e of G.events.filter(e=>e.kind==='sprinkler')){const q=G.offset(e.p,e.side*(G.half+34));GardenArt.drawWaterFixture(b,'sprinkler',q.x,q.y,q.a+(e.side>0?Math.PI/2:-Math.PI/2));}

const warm=document.createElement('canvas').getContext('2d');G.props.forEach((o,i)=>GardenArt.draw(warm,o,i));GardenArt.warmLoose(window.TTRGardenTrack.movable);
} function drawLoose(ctx,o){if(o.gardenObject!=='leaf'){GardenArt.drawLoose(ctx,o);return;}const r=o.r;ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.a||0);const ell=(x,y,w,h,fill,stroke=null)=>{ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.6;ctx.stroke();}};
 if(o.gardenObject==='leaf'){ctx.fillStyle=['#bf8439','#bb6737','#ce9e47','#a96b35'][o.variant];ctx.beginPath();ctx.moveTo(-r*1.5,0);ctx.quadraticCurveTo(0,-r*1.1,r*1.5,0);ctx.quadraticCurveTo(0,r*1.1,-r*1.5,0);ctx.fill();ctx.strokeStyle='#795b36';ctx.lineWidth=.8;ctx.stroke();ctx.beginPath();ctx.moveTo(-r*1.5,0);ctx.lineTo(r*1.25,0);ctx.stroke();}

 ctx.restore();}
function drawProp(ctx,o){if(o.gardenObject){drawLoose(ctx,o);return;}const i=G.props.findIndex(q=>q.x===o.x&&q.y===o.y);if(i>=0)GardenArt.draw(ctx,G.props[i],i);}// Visual-only stream: fixed pool outside the road, small moving droplets and concentric ripples.
function hoseWater(ctx,time){const q=G.hoseOutlet,p=G.hosePuddle,fx=Math.cos(q.a),fy=Math.sin(q.a),start={x:q.x+fx*20,y:q.y+fy*20};ctx.save();ctx.lineCap='round';ctx.strokeStyle='#83c5ce';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(start.x,start.y);ctx.quadraticCurveTo(start.x+fx*5,start.y+fy*5-5,p.x,p.y);ctx.stroke();for(let i=0;i<4;i++){const u=G.mod(time*2.7+i/4,1),x=start.x+(p.x-start.x)*u,y=start.y+(p.y-start.y)*u-4*Math.sin(Math.PI*u);ctx.fillStyle='#d2f3ed';ctx.beginPath();ctx.ellipse(x,y,1.8,2.4,0,0,TAU);ctx.fill();}for(let i=0;i<3;i++){const u=G.mod(time*.9+i/3,1);ctx.globalAlpha=(1-u)*.65;ctx.strokeStyle='#c2e6df';ctx.lineWidth=1.3;ctx.beginPath();ctx.ellipse(p.x,p.y,3+u*19,2+u*11,0,0,TAU);ctx.stroke();}ctx.restore();}
window.TTRGardenVisuals=Object.freeze({render,drawProp,hoseWater,get ready(){return window.TTRCircuitVisuals?.prepareSceneModels?.('garden')?.then(()=>true)??Promise.resolve(true);}});})();