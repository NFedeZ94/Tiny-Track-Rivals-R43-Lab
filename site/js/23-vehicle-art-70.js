/* R15F: one common ground-plane scale, selective decoded atlases; no simulation dependencies. */
(()=>{'use strict';const meta=Object.freeze({"campanella":{"length":150,"width":78.1,"offset":0},"cava":{"length":136,"width":98.7,"offset":24},"bottone":{"length":93,"width":59.993668659866344,"offset":0},"rovente":{"length":118.3,"width":65.71134105960265,"offset":0},"bolla":{"length":102,"width":60.02295186483902,"offset":0},"trike3":{"length":79,"width":50.30091583078936,"offset":0},"scheggia":{"length":89,"width":52.826475155279496,"offset":0},"rossa":{"length":108.41192513241704,"width":73.20308810018997,"offset":0},"scatto":{"width":66.6331292277421,"length":100.0,"offset":0},"tuono":{"width":68.03821204810379,"length":120.65217391304348,"offset":0},"polvere":{"width":82.58938925985012,"length":110.86956521739131,"offset":0},"lampo":{"width":63.310322,"length":113.3,"offset":0},"aero":{"width":71.07533784292491,"length":107,"offset":0},"enduro":{"width":70.33496974039444,"length":108,"offset":0},"brezza":{"width":68.11386543280304,"length":102,"offset":0},"volt":{"width":72.55607404798585,"length":109,"offset":0},"roccia":{"width":78.356683,"length":130.5,"offset":0},"martello":{"width":83.16581654992903,"length":130.43478260869566,"offset":0},"turbovan":{"width":78.71516641410761,"length":125.0,"offset":0},"titan":{"width":70.36816578064312,"length":119.66304347826089,"offset":0},"hotflash":{"width":61.541563794992385,"length":100.0,"offset":0},"metrocab":{"width":62.580826864915636,"length":118.4782608695652,"offset":0},"interceptor":{"width":60.330417770334186,"length":119.56521739130434,"offset":0},"retrosprint":{"width":68.8542335353335,"length":102,"offset":0},"apex":{"width":72.890676,"length":118.956522,"offset":0},"tempesta":{"width":62.98121364031114,"length":111.19565217391303,"offset":0},"neon":{"width":63.88512065300166,"length":119.56521739130434,"offset":0},"behemoth":{"width":106.619749,"length":144.130435,"offset":0}}),cache=new Map(),pending=new Map();let allowed=null,epoch=0;const pxPerLength=60.37735849056603,worldPerPixel=40.87359325/pxPerLength,cell=128,root='assets/vehicles-r15/';const counters={draws:0,misses:0,loads:0};
// One set of pictures for the game and for the online page one folder below.
const ttrSharedArt=k=>/^(?:behemoth|lampo|campanella|cava|apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)(?:_|$)/.test(k)&&typeof location!=='undefined'&&location.pathname.includes('/lab-r22d/')?'../':'';
const s17Extra=k=>/^(?:tuono_color[4-7]|turbovan_color5)$/.test(k);
const valid=k=>s17Extra(k)||/^(?:lampo|behemoth|cava|apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)_color[4-7]$/.test(k)||Object.hasOwn(meta,k.replace(/_color[123]$/,''));const peek=k=>cache.get(k)||null;
function load(k){if(!valid(k)||allowed&&!allowed.has(k))return Promise.resolve(false);if(cache.has(k))return Promise.resolve(true);if(pending.has(k))return pending.get(k);const generation=epoch;let job=new Promise(resolve=>{const img=new Image();let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);img.onload=img.onerror=null;const accept=ok&&generation===epoch&&(!allowed||allowed.has(k));if(accept){cache.set(k,img);counters.loads++;if(!allowed)while(cache.size>8)cache.delete(cache.keys().next().value);}resolve(accept);};const timer=setTimeout(()=>finish(false),15000);img.onload=()=>{if(img.naturalWidth!==1024||img.naturalHeight!==512){finish(false);return;}if(img.decode)img.decode().then(()=>finish(true),()=>finish(false));else finish(true);};img.onerror=()=>finish(false);const m=/^(.+)_color([1-3])$/.exec(k),rev=m&&window.TTRResultVisuals?.paintPolicy(m[1])?.fixedDecal?.[Number(m[2])]?'r25-catalogue':'r25-catalogue';const fresh=/^(?:scatto_color3|turbovan_color5|volt_color2|hotflash_color2|metrocab_color1|retrosprint_color2|tempesta_color5|polvere|polvere_color1|tuono_color1|tuono_color2|tuono_color3|tuono_color4|tuono_color5|tuono_color6|tuono_color7)$/.test(k);img.src=(fresh&&typeof location!=='undefined'&&location.pathname.includes('/lab-r22d/')?'../':ttrSharedArt(k))+root+k+'_70.webp?v='+(/^apex_color[1-7]$/.test(k)?'r58-palette':fresh?'r57-s17':/^cava(?:_|$)/.test(k)?'r53-s12':/^(?:titan|metrocab|campanella)(?:_|$)/.test(k)?'r52-s10':/^(?:apex|neon)(?:_|$)/.test(k)?'r49-s9':/^(?:tempesta|martello)(?:_|$)/.test(k)?'r47-s8':/^lampo(?:_|$)/.test(k)?'r47-s7':/^(?:lampo|campanella|cava|apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)(?:_|$)/.test(k)?'r42-models':/^behemoth(?:_|$)/.test(k)?'r58-palette':/^(tuono|turbovan)(?:_|$)/.test(k)?'r25-catalogue':rev);});job=job.finally(()=>{if(pending.get(k)===job)pending.delete(k);});pending.set(k,job);return job;}
function setScope(keys){epoch++;pending.clear();allowed=keys?new Set(keys):null;for(const k of cache.keys())if(!allowed||!allowed.has(k))cache.delete(k);}
async function ensure(keys,onProgress){const unique=[...new Set(keys)];let ok=true,done=0;for(let i=0;i<unique.length;i+=4){const r=await Promise.all(unique.slice(i,i+4).map(async k=>{const success=await load(k);if(success)onProgress?.(++done,unique.length);return success;}));ok=ok&&r.every(Boolean);}return ok;}
/* Extra paint: infer conservative mask from the four existing aligned atlases.
   No image generation in render loop; preserve alpha, geometry and unmasked pixels. */
const paintPalette=['#2263ed','#f44a30','#31c649','#f5eff0','#a930e5','#ff981f','#02c8d8','#dfbd21','#eb3d93','#414856','#87552b','#9ccd35'];
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function paintPixels(samples,protect=null){
 const base=samples[0],n=base.length,mask=new Uint8Array(n/4),sums=samples.map(()=>[0,0,0]);let count=0;
 for(let i=0;i<n;i+=4){if(samples.some(s=>s[i+3]<240)||protect&&(protect[i]||protect[i+1]||protect[i+2]))continue;let delta=0;for(let j=1;j<samples.length;j++){let v=0;for(let k=0;k<3;k++)v+=Math.abs(samples[j][i+k]-base[i+k]);delta=Math.max(delta,v);}if(delta<52)continue;const w=Math.min(1,(delta-52)/65);mask[i/4]=Math.round(w*255);if(w>.65){count++;for(let j=0;j<samples.length;j++)for(let k=0;k<3;k++)sums[j][k]+=samples[j][i+k];}}
 if(count<300||count>n/4*.35)return null;
 const means=sums.map(s=>s.map(v=>v/count)),chosen=[];const dist=(a,b)=>a.reduce((s,v,i)=>s+(v-b[i])**2,0);
 for(let i=0;i<4;i++){const available=paintPalette.filter(h=>!chosen.includes(h));available.sort((a,b)=>Math.min(...means.concat(chosen.map(rgb)).map(x=>dist(rgb(b),x)))-Math.min(...means.concat(chosen.map(rgb)).map(x=>dist(rgb(a),x))));chosen.push(available[0]);}
 return {mask,chosen,count,baseMean:means[0]};
}
function recolorPixels(base,mask,hex,baseMean,semantic){
 const out=new Uint8ClampedArray(base),c=rgb(hex),lum=(r,g,b)=>.2126*r+.7152*g+.0722*b,cl=x=>Math.max(0,Math.min(255,x));const meanL=Math.max(16,lum(...baseMean));
 if(!semantic){const targetL=lum(...c);for(let i=0;i<base.length;i+=4){const w=mask[i/4]/255;if(!w)continue;const y=lum(base[i],base[i+1],base[i+2]),shade=.35+.65*y/150;for(let k=0;k<3;k++){const v=cl(y+(c[k]-targetL)*shade);out[i+k]=base[i+k]*(1-w)+v*w;}}return out;}

 for(let i=0;i<base.length;i+=4){const w=mask[i/4]/255;if(!w)continue;const y=lum(base[i],base[i+1],base[i+2]),shade=Math.min(1.7,Math.max(.35,y/meanL));
  for(let k=0;k<3;k++){const v=cl(c[k]*shade+(base[i+k]-baseMean[k]*shade)*.25);out[i+k]=base[i+k]*(1-w)+v*w;}
 }return out;
}
// Exact visible-material coverage at the same camera and AA as the frozen GLB.
// The masks are tiny RGB PNGs loaded only for a car requesting an extra paint.
function loadRoleMask(id,suffix=''){
 const locationPath=typeof location!=='undefined'?location.pathname:'';
 const prefix=locationPath.includes('/lab-r22d/')?'../':'';
 return new Promise((resolve,reject)=>{
  const im=new Image();let done=false;const finish=(error,data)=>{if(done)return;done=true;clearTimeout(timer);im.onload=im.onerror=null;error?reject(error):resolve(data);};
  const timer=setTimeout(()=>finish(Error('Paint role mask not ready')),1500);
  im.onload=()=>{try{if(im.naturalWidth!==1024||im.naturalHeight!==512)throw Error('Paint mask dimensions');const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const ctx=cv.getContext('2d',{willReadFrequently:true});ctx.drawImage(im,0,0);finish(null,ctx.getImageData(0,0,1024,512).data);}catch(e){finish(e);}};
  im.onerror=()=>finish(Error('Paint role mask unavailable'));im.src=prefix+root+'paint-roles/'+id+suffix+'.png?v='+(['tuono','turbovan'].includes(id)?'r25-catalogue':'r25-catalogue');
 });
}
function applyRoleDeltas(base,out,masks){
 const lum=(r,g,b)=>.2126*r+.7152*g+.0722*b;
 const active=masks.filter(m=>m.mask&&m.target&&m.source).flatMap(entry=>entry.source.map((a,j)=>{const b=entry.target[j];return a&&b?{mask:entry.mask,j,oldY:lum(...a),dR:b[0]-a[0],dG:b[1]-a[1],dB:b[2]-a[2]}:null;}).filter(Boolean));
 for(let i=0;i<base.length;i+=4){
  if(!base[i+3])continue;
  let coverage=0,oldY=0,dR=0,dG=0,dB=0;
  for(const entry of active){const w=entry.mask[i+entry.j]/255;if(!w)continue;coverage+=w;oldY+=w*entry.oldY;dR+=w*entry.dR;dG+=w*entry.dG;dB+=w*entry.dB;}
  if(!coverage)continue;
  const shade=coverage>.7?Math.max(.35,Math.min(1.55,lum(base[i],base[i+1],base[i+2])/Math.max(12,oldY/coverage))):.85;
  out[i]=Math.max(0,Math.min(255,Math.round(out[i]+dR*shade)));out[i+1]=Math.max(0,Math.min(255,Math.round(out[i+1]+dG*shade)));out[i+2]=Math.max(0,Math.min(255,Math.round(out[i+2]+dB*shade)));
 }return out;
}


let paintInfo={generated:[],fallback:[],ms:0,colors:{}};
async function prepareExtraPaint(keys,onProgress){
 const dynamic=k=>!s17Extra(k)&&/_color[4-7]$/.test(k)&&!/^(?:lampo|behemoth|cava|apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)_color[4-7]$/.test(k);const extra=[...new Set(keys)].filter(dynamic),ordinary=[...new Set(keys.filter(k=>!dynamic(k)))];
 const fallback=k=>k.replace(/_color([4-7])$/,(_,n)=>Number(n)===4?'':'_color'+(Number(n)-4));
 const policy=id=>window.TTRResultVisuals?.paintPolicy(id)||null;
 for(const k of extra){const id=k.replace(/_color[4-7]$/,'');const p=policy(id);const needed=p?.bodyRoles?[id,fallback(k)]:[id,id+'_color1',id+'_color2',id+'_color3'];for(const v of needed)if(!ordinary.includes(v))ordinary.push(v);}
 setScope([...ordinary,...extra]);for(const k of extra)cache.delete(k);const gen=epoch;paintInfo={generated:[],fallback:[],ms:0,colors:{}};const info=paintInfo;
 if(!await ensure(ordinary,onProgress)||gen!==epoch)return false;
 let low=false;try{low=localStorage.getItem('ttr_quality')==='low'||(navigator.deviceMemory>0&&navigator.deviceMemory<=2);}catch(_){}
 const start=performance.now(),groups=new Map();
 for(const k of extra){if(gen!==epoch)return false;if(low||performance.now()-start>1600){info.fallback.push(k);continue;}
  const id=k.replace(/_color[4-7]$/,''),variant=Number(k.slice(-1)),p=policy(id);
  try{
   let group=groups.get(id);
   if(!group){
    const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const cx=cv.getContext('2d',{willReadFrequently:true});
    const sample=v=>{cx.clearRect(0,0,1024,512);cx.drawImage(peek(v),0,0);return cx.getImageData(0,0,1024,512).data;};
    const [bodyRole,decalRole]=await Promise.all([p?.bodyRoles?loadRoleMask(id,'-body'):null,p?.roles?.length&&!p.protectOnly?loadRoleMask(id):null]);
    if(gen!==epoch)return false;
    if(bodyRole)group={base:sample(id),bodyRole,decalRole};
    else{const samples=[id,id+'_color1',id+'_color2',id+'_color3'].map(sample);const data=paintPixels(samples,decalRole);if(!data)throw Error('Insufficient reliable paint mask');group={base:samples[0],decalRole,...data};}
    groups.set(id,group);
   }
   const hex=window.TTRResultVisuals?.paintColor(k)||group.chosen?.[variant-4];if(!hex)throw Error('No paint colour');
   let pixels;
   if(group.bodyRole){
    const semantic=[{mask:group.bodyRole,source:p.bodyRoles.map(c=>c?rgb('#'+c):null),target:window.TTRResultVisuals.paintBodyTargets(hex.slice(1))}];
    const secondary=window.TTRResultVisuals.decalColors(id,variant);
    if(group.decalRole&&secondary)semantic.push({mask:group.decalRole,source:p.roles.map(c=>rgb('#'+c)),target:secondary.map(c=>rgb('#'+c))});
    pixels=applyRoleDeltas(group.base,new Uint8ClampedArray(group.base),semantic);
   }else{
    pixels=recolorPixels(group.base,group.mask,hex,group.baseMean,!!group.decalRole);
    const secondary=window.TTRResultVisuals?.decalColors(id,variant);
    if(group.decalRole&&secondary)applyRoleDeltas(group.base,pixels,[{mask:group.decalRole,source:p.roles.map(c=>rgb('#'+c)),target:secondary.map(c=>rgb('#'+c))}]);
   }
   const cv=document.createElement('canvas');cv.width=1024;cv.height=512;const cx=cv.getContext('2d');cx.putImageData(new ImageData(pixels,1024,512),0,0);if(gen!==epoch)return false;cache.set(k,cv);info.generated.push(k);info.colors[k]=hex;
  }catch(e){info.fallback.push(k);}await new Promise(r=>setTimeout(r,0));
 }
 info.ms=Math.round(performance.now()-start);return gen===epoch&&extra.every(k=>peek(k)||peek(fallback(k)));
}

function prepareRace(keys,onProgress){return prepareExtraPaint(keys,onProgress);}
function leaveRace(){if(allowed)setScope(null);}
function trim(ids){if(!allowed){const s=new Set(ids);for(const k of cache.keys())if(!s.has(k))cache.delete(k);}}
function frame(id,a){return ((Math.round(-(a+Math.PI/2)*32/(2*Math.PI))+(meta[id]?.offset||0))%32+32)%32;}
function tile(ctx,img,i,x,y,size){ctx.drawImage(img,(i%8)*cell,Math.floor(i/8)*cell,cell,cell,x,y,size,size);}
function raceBody(ctx,car,a){const id=car.profile.id,k=car.variantSprite||id,img=window.TTRR37Livery?.raceImage(car)||peek(k);if(!img){counters.misses++;return false;}const size=cell*worldPerPixel*(car.mini?1.1:1);ctx.save();ctx.scale(1,1/(window.TTRCameraLab?.factor||1));const f=frame(id,a),base=-Math.PI/2-(f-(meta[id]?.offset||0))*Math.PI/16;const delta=Math.atan2(Math.sin(a-base),Math.cos(a-base));if(id!=='polvere'||car.physicsModern!==false)window.TTRSizing.apply(ctx,id,a,window.TTRCameraLab?.factor||1);ctx.rotate(delta);tile(ctx,img,f,-size/2,-size/2,size);ctx.restore();counters.draws++;return true;}
function previewScale(w,h){return Math.min(w*.88/110,h*.90/116);}
function showroom(ctx,id,w,h,clock,origin,menu,drive,hop,drivePixels){const img=peek(id);if(!img){load(id);return false;}const i=((Math.floor(menu?0:-(clock-origin)*32/6)+(meta[id]?.offset||0)+28)%32+32)%32;const size=cell*previewScale(w,h);window.TTRSizing.anchored(ctx,id,-Math.PI/2-i*Math.PI/16,1,w/2,h/2,()=>tile(ctx,img,i,w/2-size/2+(menu?drive*drivePixels:0),h/2-size/2-(menu?hop:0),size));return true;}
function thumbnail(ctx,car,w,h){const id=car.profile.id,img=window.TTRR37Livery?.raceImage(car)||peek(car.variantSprite||id);if(!img)return false;const size=cell*previewScale(w,h);const i=((meta[id]?.offset||0)+28)%32;window.TTRSizing.anchored(ctx,id,-Math.PI/2-i*Math.PI/16,1,w/2,h/2,()=>tile(ctx,img,i,w/2-size/2,h/2-size/2,size));return true;}
window.TTRArt70=Object.freeze({meta,peek,load,ensure,prepareRace,leaveRace,trim,frame,raceBody,showroom,thumbnail,preview:id=>ttrSharedArt(id)+root+id+'_preview.png?v='+(id==='polvere'?'r57-s17':id==='behemoth'?'r53-s131':id==='cava'?'r53-s12':/^(?:titan|metrocab|campanella)$/.test(id)?'r52-s10':/^(?:apex|neon)$/.test(id)?'r49-s9':/^(?:tempesta|martello)$/.test(id)?'r47-s8':id==='lampo'?'r47-s7':/^(?:campanella|cava)$/.test(id)?'r39-garage':id==='behemoth'?'r53-s131':'r25-catalogue'),worldPerPixel,paintColor:k=>paintInfo.colors[k]||window.TTRResultVisuals?.paintColor(k)||null,paintStats:()=>({...paintInfo,generated:[...paintInfo.generated],fallback:[...paintInfo.fallback],colors:{...paintInfo.colors}}),stats:()=>({loaded:[...cache.keys()],pending:[...pending.keys()],race:allowed?[...allowed]:null,decodedBytes:cache.size*1024*512*4,...counters})});})();