/* TTR Giardino Mini GP R6 — refined concept with richer scenery, isolated from production. */
(function(root){'use strict';
const W=3010,H=2184,half=107,mod=(n,m)=>((n%m)+m)%m,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const anchors=[[559,1608],[860,1419],[1238,1299],[1600,1316],[1918,1436],[2193,1350],[2270,1144],[2141,963],[1875,946],[1548,1023],[1238,972],[972,774],[714,808],[593,989],[396,946],[301,705],[396,387],[654,258],[998,318],[1333,421],[1660,292],[1978,258],[2322,396],[2606,593],[2709,912],[2675,1273],[2546,1651],[2279,1875],[1909,1909],[1505,1737],[1152,1789],[826,1926],[507,1935],[344,1780]];
function makeCurve(a,closed){const s=[];for(let i=0;i<a.length-(closed?0:1);i++){let get=j=>a[closed?mod(j,a.length):Math.max(0,Math.min(a.length-1,j))];let [p,q,r,t]=[i-1,i,i+1,i+2].map(get);for(let j=0;j<24;j++){const u=j/24,v=u*u,z=v*u,f=k=>.5*(2*q[k]+(-p[k]+r[k])*u+(2*p[k]-5*q[k]+4*r[k]-t[k])*v+(-p[k]+3*q[k]-3*r[k]+t[k])*z);s.push({x:f(0),y:f(1)});}}if(!closed)s.push({x:a.at(-1)[0],y:a.at(-1)[1]});const l=[0];for(let i=1;i<s.length;i++)l.push(l.at(-1)+dist(s[i-1],s[i]));if(closed){s.push({...s[0]});l.push(l.at(-1)+dist(s.at(-2),s.at(-1)));}const length=l.at(-1);function point(p){const d=(closed?mod(p,1):Math.max(0,Math.min(1,p)))*length;let a=0,b=l.length-1;while(b-a>1){let m=(a+b)>>1;if(l[m]<=d)a=m;else b=m;}let f=(d-l[a])/(l[b]-l[a]||1);return{x:s[a].x+(s[b].x-s[a].x)*f,y:s[a].y+(s[b].y-s[a].y)*f};}const blocks=[];for(let i=0;i<s.length-1;i+=16){let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity;for(let j=i;j<=Math.min(i+16,s.length-1);j++){minX=Math.min(minX,s[j].x);minY=Math.min(minY,s[j].y);maxX=Math.max(maxX,s[j].x);maxY=Math.max(maxY,s[j].y);}blocks.push({minX,minY,maxX,maxY});}
function nearest(q){let best={distance:Infinity};for(let i=0;i<s.length-1;i++){if(i%16===0){const box=blocks[i/16],dx=Math.max(box.minX-q.x,0,q.x-box.maxX),dy=Math.max(box.minY-q.y,0,q.y-box.maxY);if(Math.hypot(dx,dy)>best.distance+1e-7){i+=15;continue;}}let a=s[i],b=s[i+1],dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((q.x-a.x)*dx+(q.y-a.y)*dy)/(dx*dx+dy*dy||1))),x=a.x+t*dx,y=a.y+t*dy,d=Math.hypot(q.x-x,q.y-y);if(d<best.distance)best={x,y,distance:d,p:(l[i]+t*(l[i+1]-l[i]))/length};}return best;}return {s,length,point,nearest};}
const main=makeCurve(anchors,true),phase=(x,y)=>main.nearest({x,y}).p,tangent=p=>{let a=main.point(p-.0004),b=main.point(p+.0004);return Math.atan2(b.y-a.y,b.x-a.x)};
function branch(id,entryIndex,exitIndex,mid,half){let e=phase(...anchors[entryIndex]),x=phase(...anchors[exitIndex]),P=main.point(e),Q=main.point(x);let a=tangent(e),b=tangent(x);let c=makeCurve([[P.x,P.y],[P.x+Math.cos(a)*75,P.y+Math.sin(a)*75],...mid,[Q.x-Math.cos(b)*75,Q.y-Math.sin(b)*75],[Q.x,Q.y]],false);return {id,entry:e,exit:x,half,...c,mainLength:(x-e)*main.length,saving:(x-e)*main.length-c.length};}
// Two independent cuts: inner hairpin bridge and diagonal saucer.
const shortcuts=[branch('upper-bridge',4,8,[[2005,1295],[2015,1130],[1975,990]],33),branch('saucer-jump',24,29,[[2580,1130],[2400,1420],[2100,1595],[1740,1695]],33)];
// FIX13: narrow ramps, full-size ceramic dish. Shared by rendering and route checks.
const smoothWidth=u=>{u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);};
// FIX14: entrance clear width 66, bridge body 92. Original round ceramic dish, independent from ramp width.
const saucerCenter=shortcuts[1].point(.52),saucerRadius=95;
for(const b of shortcuts){b.halfAt=t=>{if(b.id==='upper-bridge')return 33;const q=b.point(t),u=b.point(t-.0005),v=b.point(t+.0005),a=Math.atan2(v.y-u.y,v.x-u.x),dx=q.x-saucerCenter.x,dy=q.y-saucerCenter.y,l=-Math.sin(a)*dx+Math.cos(a)*dy,f=Math.cos(a)*dx+Math.sin(a)*dy;return Math.max(33,Math.sqrt(Math.max(0,saucerRadius*saucerRadius-f*f))-Math.abs(l));};b.maxHalf=b.id==='saucer-jump'?saucerRadius:33;}

const sectors=[['Patio Start',0],['Dirt Split',phase(...anchors[2])],['Garden Bridge',shortcuts[0].entry],['Damp Bend',phase(...anchors[9])],['Hose Snake',phase(...anchors[12])],['Pebble Field',phase(...anchors[19])],['Saucer Jump',shortcuts[1].entry],['Flowerbed Sweep',phase(...anchors[29])],['Patio Return',phase(...anchors[32])]];
const pickups=[phase(...anchors[2]),phase(...anchors[18]),phase(...anchors[30])];
const events=[.098,.46,.646].map((p,i)=>({kind:'sprinkler',p,side:i%2?1:-1})).concat([.35,.61,.92].map((p,i)=>({kind:'acorn',p,side:i%2?-1:1})));function offset(p,d){let q=main.point(p),a=tangent(p);return{x:q.x-Math.sin(a)*d,y:q.y+Math.cos(a)*d,a};}
const props=[];function add(type,x,y,r){let q={type,x,y,r};if(x-r<25||x+r>W-25||y-r<25||y+r>H-25||main.nearest(q).distance<half+r+18||shortcuts.some(s=>s.nearest(q).distance<(s.id==='upper-bridge'?63:58)+r+20)||props.some(o=>dist(o,q)<r+o.r+12))return false;props.push(q);return true;}
// Landmark objects first, then varied edge decoration with collision clearance.
for(const [type,x,y,r] of [['planter',1700,1750,110],['watering',1840,840,120],['pot',2050,820,105],['barrow',2800,840,105],['pot',900,650,95],['planter',1150,660,116],['pot',860,1310,91],['bag',1230,1830,85],['rake',1630,800,80],['pot',2900,300,75],['pot',3350,760,82],['pot',3350,1500,87],['pot',3040,2260,80],['planter',2500,2380,105],['pot',1900,2350,80],['pot',1300,2350,75],['pot',280,2360,76],['pot',210,1470,80],['barrow',230,260,90],['pot',1000,140,80],['pot',1800,140,75],['bag',2290,550,100],['rake',2100,1410,65],['pot',700,1600,66],['planter',2600,1780,102],['watering',660,1780,92],['pot',2420,1180,78],['pot',1490,2120,88]])add(type,x*.86,y*.86,r*.9);
for(let i=0;i<36;i++){let p=(i+.41)/36;let q=offset(p,(i%2?1:-1)*(half+116+(i%3)*12));add(i%8===0?'planter':i%9===0?'rake':'pot',q.x,q.y,i%8===0?88:60+i%4*7);}
const patio={start:.925,end:.047},dirt={start:patio.end,end:phase(...anchors[4])},damp={start:phase(...anchors[8]),end:phase(...anchors[11])},hose={start:phase(...anchors[12]),end:phase(...anchors[16])},pebbles={start:phase(...anchors[19]),end:phase(...anchors[23])};
const hoseAnchors=[];for(let i=0;i<3;i++){const p=hose.start+.018+i*.012,side=i%2?-1:1;for(const [dp,d] of [[-.001,-side*136],[0,-side*80],[.0007,-side*25],[-.0005,side*30],[0,side*80],[.001,side*136]]){const q=offset(p+dp,d);hoseAnchors.push([q.x,q.y]);}if(i<2){const q=offset(p+.006,side*153);hoseAnchors.push([q.x,q.y]);}}
const hoseCurve=makeCurve(hoseAnchors,false),hosePath=hoseCurve.s, hoseDistance=q=>hoseCurve.nearest(q).distance;
// Decorative extensions remain entirely off the racing surface. Keep the three original crossings unchanged.
const coilCenter={x:775,y:1140},coilTurns=2.1,coilRadius=66,coilEnd=-Math.PI/2;
const hoseCoil=Array.from({length:169},(_,i)=>{const u=i/168,a=coilEnd+2*Math.PI*coilTurns*(1-u),r=19+(coilRadius-19)*u;return {x:coilCenter.x+Math.cos(a)*r,y:coilCenter.y+Math.sin(a)*r};});
function cubic(a,b,c,d,n=28){return Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return{x:u*u*u*a.x+3*u*u*t*b.x+3*u*t*t*c.x+t*t*t*d.x,y:u*u*u*a.y+3*u*u*t*b.y+3*u*t*t*c.y+t*t*t*d.y};});}
const hoseLead=cubic(hoseCoil.at(-1),{x:751,y:1073},{x:754,y:1051},hosePath[0]);
const hoseTail=cubic(hosePath.at(-1),{x:508,y:810},{x:520,y:799},{x:512,y:766});
const hoseFullPath=[...hoseCoil,...hoseLead.slice(1),...hosePath.slice(1),...hoseTail.slice(1)];
const hoseInlet={...hoseCoil[0],a:Math.atan2(hoseCoil[1].y-hoseCoil[0].y,hoseCoil[1].x-hoseCoil[0].x)},hoseOutlet={...hoseTail.at(-1),a:Math.atan2(hoseTail.at(-1).y-hoseTail.at(-2).y,hoseTail.at(-1).x-hoseTail.at(-2).x)};
const hosePuddle={x:hoseOutlet.x+Math.cos(hoseOutlet.a)*30,y:hoseOutlet.y+Math.sin(hoseOutlet.a)*30,rx:27,ry:20};
const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
// Actual deck and vehicle share the same eased 3D elevation profile.
const bridgeRail=Object.freeze({start:.30,end:.70,offset:36,offsetAt:t=>shortcuts[0].halfAt(t)+3,thickness:9});
const bridgeRamp=Object.freeze({start:.21,end:.79,up:.09,down:.09});
const bridgeHeight=t=>52*ease((t-bridgeRamp.start)/bridgeRamp.up)*ease((bridgeRamp.end-t)/bridgeRamp.down),saucerHeight=t=>32*ease((t-.37)/.11)*ease((.67-t)/.11);
const pond=Object.freeze({...shortcuts[0].point(.53),rx:103,ry:198});
const inPond=q=>Math.hypot((q.x-pond.x)/pond.rx,(q.y-pond.y)/pond.ry)<=1;
root.Garden=Object.freeze({W,H,half,main,shortcuts,sectors,pickups,events,props,patio,dirt,damp,hose,pebbles,offset,tangent,dist,mod,hosePath,hoseFullPath,hoseCoil,hoseLead,hoseTail,hoseInlet,hoseOutlet,hosePuddle,hoseDistance,bridgeRail,bridgeRamp,bridgeHeight,saucerHeight,saucerCenter,saucerRadius,pond,inPond,ease});if(typeof module!=='undefined')module.exports=root.Garden;
})(typeof window==='undefined'?globalThis:window);
