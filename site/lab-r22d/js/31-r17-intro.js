/* FIX45: orientation-gated title, silent arrival, parked wait, tap-triggered launch. */
(function(root){'use strict';
 const logoDuration=1400,logoReduced=900,arrivalDuration=1050,duration=2544,fade=350,watchdogSlack=300;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const smooth=t=>t*t*(3-2*t);
 // The last arrival pose is exactly the first launch pose: no jumps on tap.
 function arrivalPose(t,side){
  const u=smooth(clamp(t,0,1));
  return {x:.5+side*(.66-.405*u),y:.60,scale:.9-.08*(1-u),frame:Math.round(9*u)};
 }
 // FIX67: two straight diagonals from rest to exit, one crossing point, separated in time. Scatto goes first.
 function pose(t,side){
  t=clamp(t,0,1);
  const start=side<0?.10:.49,end=side<0?.62:1;
  const phase=clamp((t-start)/(end-start),0,1),u=Math.pow(phase,1.35);
  const travel=1.055*u;
  const depth=.60+.90*u;
  return {x:.5+side*(.255-travel),y:depth,scale:.9+.46*u,frame:Math.round(9+15*smooth(clamp(phase/.55,0,1)))};
 }
 // RC19 angles from the current approved B showroom atlases: transparent pixels do not count as vehicle body.
 const cellW=384,cellH=288,atlasCols=7,atlasRows=7;
 const spriteBounds=[[[0.21354167,0.7890625],[0.20833333,0.79166667],[0.203125,0.79427083],[0.20052083,0.79947917],[0.19791667,0.8046875],[0.19270833,0.80729167],[0.1875,0.80989583],[0.1875,0.80989583],[0.18489583,0.81510417],[0.18229167,0.81770833],[0.18229167,0.8203125],[0.18229167,0.8203125],[0.17708333,0.82552083],[0.17708333,0.82552083],[0.17708333,0.82552083],[0.17447917,0.82291667],[0.17447917,0.82291667],[0.17447917,0.82291667],[0.17708333,0.82552083],[0.17708333,0.82552083],[0.18229167,0.8203125],[0.1796875,0.81770833],[0.18489583,0.81510417],[0.18489583,0.81510417],[0.1875,0.80989583],[0.19270833,0.80729167],[0.19270833,0.80729167],[0.19791667,0.8046875],[0.20052083,0.79947917],[0.203125,0.79427083],[0.20833333,0.79166667],[0.21354167,0.7890625],[0.21875,0.77864583],[0.22395833,0.77604167],[0.22916667,0.7734375],[0.234375,0.76302083],[0.23958333,0.76041667],[0.24739583,0.75260417],[0.25520833,0.74479167],[0.26041667,0.7421875],[0.265625,0.73177083],[0.27604167,0.7265625],[0.27604167,0.71875],[0.28645833,0.71354167],[0.29166667,0.7109375],[0.296875,0.70052083],[0.30208333,0.69791667],[0.30729167,0.6953125],[0.30729167,0.6953125]],[[0.09114583333333333,0.9088541666666666],[0.08854166666666667,0.9140625],[0.0859375,0.921875],[0.078125,0.9270833333333334],[0.07291666666666667,0.9322916666666666],[0.06770833333333333,0.9348958333333334],[0.06510416666666667,0.9401041666666666],[0.059895833333333336,0.9427083333333334],[0.057291666666666664,0.9453125],[0.052083333333333336,0.9479166666666666],[0.049479166666666664,0.9505208333333334],[0.046875,0.953125],[0.044270833333333336,0.953125],[0.044270833333333336,0.9557291666666666],[0.041666666666666664,0.9557291666666666],[0.041666666666666664,0.9583333333333334],[0.041666666666666664,0.9583333333333334],[0.0390625,0.9583333333333334],[0.041666666666666664,0.9557291666666666],[0.041666666666666664,0.9557291666666666],[0.041666666666666664,0.9557291666666666],[0.044270833333333336,0.953125],[0.046875,0.9505208333333334],[0.049479166666666664,0.9479166666666666],[0.052083333333333336,0.9453125],[0.0546875,0.9427083333333334],[0.059895833333333336,0.9375],[0.06510416666666667,0.9322916666666666],[0.06770833333333333,0.9296875],[0.07552083333333333,0.9244791666666666],[0.08072916666666667,0.9166666666666666],[0.0859375,0.9114583333333334],[0.09375,0.9036458333333334],[0.1015625,0.8984375],[0.10677083333333333,0.890625],[0.1171875,0.8828125],[0.125,0.875],[0.1328125,0.8645833333333334],[0.14322916666666666,0.8567708333333334],[0.15104166666666666,0.8463541666666666],[0.16145833333333334,0.8359375],[0.171875,0.8255208333333334],[0.18229166666666666,0.8151041666666666],[0.1953125,0.8046875],[0.20572916666666666,0.7942708333333334],[0.21614583333333334,0.78125],[0.22916666666666666,0.7708333333333334],[0.23958333333333334,0.7630208333333334],[0.24479166666666666,0.7552083333333334]]];
 const bodyBounds=[[[0.21354167,0.18489583,0.7890625,0.5625],[0.20833333,0.18229167,0.79166667,0.56510417],[0.203125,0.17708333,0.79427083,0.56770833],[0.20052083,0.17708333,0.79947917,0.56770833],[0.19791667,0.171875,0.8046875,0.5703125],[0.19270833,0.16927083,0.80729167,0.57291667],[0.1875,0.16666667,0.80989583,0.578125],[0.1875,0.1640625,0.80989583,0.57552083],[0.18489583,0.16145833,0.81510417,0.57552083],[0.18229167,0.15625,0.81770833,0.578125],[0.18229167,0.15885417,0.8203125,0.58072917],[0.18229167,0.15625,0.8203125,0.58333333],[0.17708333,0.15364583,0.82552083,0.58333333],[0.17708333,0.15104167,0.82552083,0.5859375],[0.17708333,0.15104167,0.82552083,0.5859375],[0.17447917,0.14583333,0.82291667,0.58854167],[0.17447917,0.14583333,0.82291667,0.58854167],[0.17447917,0.14322917,0.82291667,0.58854167],[0.17708333,0.14322917,0.82552083,0.58854167],[0.17708333,0.140625,0.82552083,0.5859375],[0.18229167,0.13802083,0.8203125,0.59114583],[0.1796875,0.13802083,0.81770833,0.59114583],[0.18489583,0.13541667,0.81510417,0.58854167],[0.18489583,0.13541667,0.81510417,0.59375],[0.1875,0.13541667,0.80989583,0.59375],[0.19270833,0.1328125,0.80729167,0.59114583],[0.19270833,0.1328125,0.80729167,0.59114583],[0.19791667,0.13020833,0.8046875,0.59114583],[0.20052083,0.13020833,0.79947917,0.59114583],[0.203125,0.13020833,0.79427083,0.59114583],[0.20833333,0.13020833,0.79166667,0.59114583],[0.21354167,0.13020833,0.7890625,0.59114583],[0.21875,0.13020833,0.77864583,0.58854167],[0.22395833,0.13020833,0.77604167,0.58854167],[0.22916667,0.13020833,0.7734375,0.58854167],[0.234375,0.13020833,0.76302083,0.58854167],[0.23958333,0.13020833,0.76041667,0.58854167],[0.24739583,0.13541667,0.75260417,0.5859375],[0.25520833,0.1328125,0.74479167,0.58333333],[0.26041667,0.1328125,0.7421875,0.58333333],[0.265625,0.13541667,0.73177083,0.58072917],[0.27604167,0.13541667,0.7265625,0.58072917],[0.27604167,0.13541667,0.71875,0.578125],[0.28645833,0.13802083,0.71354167,0.57552083],[0.29166667,0.13802083,0.7109375,0.57552083],[0.296875,0.140625,0.70052083,0.5703125],[0.30208333,0.140625,0.69791667,0.5703125],[0.30729167,0.14322917,0.6953125,0.5703125],[0.30729167,0.14583333,0.6953125,0.56770833]],[[0.09114583333333333,0.1640625,0.9088541666666666,0.609375],[0.08854166666666667,0.1640625,0.9140625,0.6119791666666666],[0.0859375,0.1640625,0.921875,0.6145833333333334],[0.078125,0.1640625,0.9270833333333334,0.6171875],[0.07291666666666667,0.1640625,0.9322916666666666,0.6197916666666666],[0.06770833333333333,0.16145833333333334,0.9348958333333334,0.6223958333333334],[0.06510416666666667,0.16145833333333334,0.9401041666666666,0.625],[0.059895833333333336,0.16145833333333334,0.9427083333333334,0.6276041666666666],[0.057291666666666664,0.16145833333333334,0.9453125,0.6302083333333334],[0.052083333333333336,0.16145833333333334,0.9479166666666666,0.6328125],[0.049479166666666664,0.15885416666666666,0.9505208333333334,0.6354166666666666],[0.046875,0.15885416666666666,0.953125,0.6380208333333334],[0.044270833333333336,0.15885416666666666,0.953125,0.640625],[0.044270833333333336,0.15625,0.9557291666666666,0.640625],[0.041666666666666664,0.15625,0.9557291666666666,0.6432291666666666],[0.041666666666666664,0.15625,0.9583333333333334,0.6458333333333334],[0.041666666666666664,0.15625,0.9583333333333334,0.6458333333333334],[0.0390625,0.15625,0.9583333333333334,0.6484375],[0.041666666666666664,0.15364583333333334,0.9557291666666666,0.6484375],[0.041666666666666664,0.15104166666666666,0.9557291666666666,0.6510416666666666],[0.041666666666666664,0.1484375,0.9557291666666666,0.6510416666666666],[0.044270833333333336,0.14583333333333334,0.953125,0.6510416666666666],[0.046875,0.14322916666666666,0.9505208333333334,0.6536458333333334],[0.049479166666666664,0.14322916666666666,0.9479166666666666,0.6536458333333334],[0.052083333333333336,0.140625,0.9453125,0.6536458333333334],[0.0546875,0.140625,0.9427083333333334,0.6536458333333334],[0.059895833333333336,0.13802083333333334,0.9375,0.6536458333333334],[0.06510416666666667,0.13802083333333334,0.9322916666666666,0.6536458333333334],[0.06770833333333333,0.13802083333333334,0.9296875,0.6536458333333334],[0.07552083333333333,0.13802083333333334,0.9244791666666666,0.6536458333333334],[0.08072916666666667,0.13541666666666666,0.9166666666666666,0.6536458333333334],[0.0859375,0.13541666666666666,0.9114583333333334,0.6536458333333334],[0.09375,0.13541666666666666,0.9036458333333334,0.6536458333333334],[0.1015625,0.13541666666666666,0.8984375,0.6510416666666666],[0.10677083333333333,0.13541666666666666,0.890625,0.6510416666666666],[0.1171875,0.13802083333333334,0.8828125,0.6510416666666666],[0.125,0.13802083333333334,0.875,0.6510416666666666],[0.1328125,0.13802083333333334,0.8645833333333334,0.6510416666666666],[0.14322916666666666,0.140625,0.8567708333333334,0.6510416666666666],[0.15104166666666666,0.140625,0.8463541666666666,0.6484375],[0.16145833333333334,0.14322916666666666,0.8359375,0.6484375],[0.171875,0.14322916666666666,0.8255208333333334,0.6458333333333334],[0.18229166666666666,0.14583333333333334,0.8151041666666666,0.6458333333333334],[0.1953125,0.14583333333333334,0.8046875,0.6432291666666666],[0.20572916666666666,0.1484375,0.7942708333333334,0.6432291666666666],[0.21614583333333334,0.15104166666666666,0.78125,0.640625],[0.22916666666666666,0.15104166666666666,0.7708333333333334,0.6380208333333334],[0.23958333333333334,0.15364583333333334,0.7630208333333334,0.6380208333333334],[0.24479166666666666,0.15364583333333334,0.7552083333333334,0.6354166666666666]]];
 function bodyRect(p,index,w,h){
  const size=Math.min(w*.30,h*.50)*p.scale,[l,t,r,b]=bodyBounds[index][p.frame];
  return {left:p.x*w+(l-.5)*size,right:p.x*w+(r-.5)*size,top:p.y*h+(t-.375)*size,bottom:p.y*h+(b-.375)*size};
 }
 function layout(t,w,h,kind='launch',reduce=false,full=[true,true]){
  const fn=kind==='arrival'?arrivalPose:pose, a=fn(t,-1),b=fn(t,1),base=Math.min(w*.30,h*.50);
  if(kind==='arrival'){
   const poses=[a,b];
   const frames=poses.map((p,i)=>full[i]?p.frame:9);
   const inward=spriteBounds[0][frames[0]][1]-.5+.5-spriteBounds[1][frames[1]][0];
   const maxScale=((poses[1].x-poses[0].x)*w-w*.025)/(base*Math.max(.01,inward));
   return poses.map((p,i)=>({...p,scale:Math.min(p.scale,Math.max(0,maxScale)),frame:frames[i]}));
  }
  // Keep the parked size identical to arrival. Use a single viewport-dependent scale cap,
  // never shrink a car mid-launch to artificially avoid the crossing.
  const parkedGap=(.51*w-w*.025)/(base*(spriteBounds[0][9][1]-spriteBounds[1][9][0]));
  const factor=Math.min(1,parkedGap/.9);
  return [a,b].map((p,i)=>({...p,scale:(reduce?.9:p.scale)*factor,frame:full[i]?p.frame:9}));
 }
 // FIX64: high-contrast turbo wake, anchored to the rear bumper. Reduced motion
 // keeps a shorter steady exhaust without flicker or air streaks.
 // Rear bumper points adjusted to the current B showroom model bounds on the 384px atlas cells (frames 9–24).
 // FIX70: separate the near and far outlets along the projected rear face.
 // The far outlet is behind the opaque sprite, not under the rear wheel.
 const bumperKeys=[[[9,74.0,165.652],[14,74.024,159.393],[19,77.036,150.436],[24,82.954,144.526]],[[9,355.91411176705094,191.5383066196963],[14,355.62594894351923,181.53902110004404],[19,350.9935045311475,171.69087690712888],[24,342.1405265732384,162.25695082408077]]];
 const tuonoFarKeys=[[9,321.01952342380395,146.68145780398996],[14,302.98287489071373,139.30954633813255],[19,281.9815035492622,133.1367263327712],[24,258.57642608498907,128.32789440172866]];
 function rearNozzles(index,frame,full=true){
  const keys=bumperKeys[index],f=clamp(full?frame:9,9,24),dir=index===0?1:-1;
  let a=keys[0],b=keys[1];for(let j=1;j<keys.length;j++){a=keys[j-1];b=keys[j];if(f<=b[0])break;}
  const k=(f-a[0])/(b[0]-a[0]),x=a[1]+(b[1]-a[1])*k,y=a[2]+(b[2]-a[2])*k;
  // y is in cell pixels; both axes use the cell width in the existing SVG/canvas.
  if(index===1){const j=keys.indexOf(a),fa=tuonoFarKeys[j],fb=tuonoFarKeys[j+1];return [[(x-1)/cellW,(y-3)/cellW],[(fa[1]+(fb[1]-fa[1])*k)/cellW,(fa[2]+(fb[2]-fa[2])*k)/cellW]];}
  return [[(x+dir*1)/cellW,(y-3)/cellW],[(x+dir*24)/cellW,(y-27)/cellW]];
 }
 function wakeDirection(index,w,h){return {dx:index===0?-1:1,dy:-.90*h/(1.055*w)};}
 const fxColors=['#21cfff','#c8faff','#b5e7ff'];
 function launchEffects(t,index,p,w,h,reduced=false,full=true){
  const start=index===0?.10:.49,end=index===0?.62:1;
  const u=clamp((t-start)/(end-start),0,1);
  if(u<=0||u>=1)return [];
  const a=smooth(clamp(u/.045,0,1))*smooth(clamp((1-u)/.055,0,1));
  if(a<.003)return [];
  const [left,top,right,bottom]=bodyBounds[index][p.frame];
  const {dx,dy}=wakeDirection(index,w,h),shapes=[];
  const norm=Math.hypot(dx,dy),nx=-dy/norm,ny=dx/norm;
  const point=(x,y,d,off=0)=>[x+dx*d+nx*off,y+dy*d+ny*off];
  const flicker=reduced?1:.96+.04*Math.sin(t*84+index*2);
  const length=(reduced?.40+.12*u:.72+.62*u)*flicker;
  function poly(color,alpha,points){if(alpha>.005)shapes.push({color,alpha:clamp(alpha,0,1),points});}
  // Rearward speed ribbons first, then bright jets and white-hot cores.
  for(const [j,[x,y]] of rearNozzles(index,p.frame,full).entries()){
   const L=length*(j===1?.92:1);
   poly('#1576e9',a*(reduced?.46:.64),[point(x,y,0,-.012),point(x,y,0,.012),point(x,y,L*.55,.020),point(x,y,L),point(x,y,L*.55,-.020)]);
   poly(fxColors[0],a*.97,[point(x,y,0,-.009),point(x,y,0,.009),point(x,y,L*.42,.014),point(x,y,L*.88),point(x,y,L*.42,-.014)]);
   poly(fxColors[1],a,[point(x,y,0,-.0045),point(x,y,0,.0045),point(x,y,L*.49)]);
  }
  if(!reduced)for(const side of [-1,1])for(let j=0;j<2;j++){
   const k=(u*2.7+j*.5+index*.17)%1;
   const x=left+(right-left)*(.18+.64*k),y=(side<0?top:bottom)+side*(.028+j*.035);
   const len=.31+.23*u+j*.13,thick=.009+j*.002;
   poly(fxColors[2],a*(.65+.30*u)*Math.sin(Math.PI*k),[[x,y],[x+dx*.028,y+thick],[x+dx*len,y+dy*len],[x+dx*.028,y-thick]]);
  }
  return shapes;
 }
 function paintEffectsCanvas(ctx,shapes,x,y,size){
  ctx.save();for(const shape of shapes){ctx.globalAlpha*=shape.alpha;ctx.fillStyle=shape.color;ctx.beginPath();shape.points.forEach(([px,py],i)=>{const xx=x-size/2+px*size,yy=y-size*.375+py*size;if(i)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy);});ctx.closePath();ctx.fill();ctx.globalAlpha/=shape.alpha;}ctx.restore();
 }
 function createEffectsNode(doc){
  const ns='http://www.w3.org/2000/svg',svg=doc.createElementNS(ns,'svg');svg.setAttribute('class','fix57-effects');svg.setAttribute('viewBox','-1.6 -1.6 4.2 3.95');svg.setAttribute('aria-hidden','true');
  for(let i=0;i<10;i++)svg.append(doc.createElementNS(ns,'polygon'));
  return svg;
 }
 function paintEffectsNode(svg,shapes){
  for(let i=0;i<svg.children.length;i++){const el=svg.children[i],shape=shapes[i];if(!shape){el.setAttribute('opacity','0');continue;}el.setAttribute('fill',shape.color);el.setAttribute('opacity',String(shape.alpha));el.setAttribute('points',shape.points.map(p=>p.join(',')).join(' '));}
 }
 // FIX54: source duration is 2.544s (MP3 metadata); actual media clock wins when available.
 const ignition=t=>t<.12?-2*Math.sin(Math.PI*clamp(t/.12,0,1)*2):0;
 function logoOpacity(t){const keys=[[0,1],[.09,1],[.28,.9],[.58,.36],[.85,0],[1,0]];for(let i=1;i<keys.length;i++){const [x,y]=keys[i],[a,b]=keys[i-1];if(t<=x)return b+(y-b)*smooth(clamp((t-a)/(x-a),0,1));}return 0;}
 function createLaunchClock(audio,start){
  const media=audio?.media;let failed=!media,ended=false,lastTime=0,lastAdvance=start,fallbackStart=null,fallbackT=0,progress=0,disposed=false;
  const onEnded=()=>{ended=true;},onError=()=>{failed=true;};
  media?.addEventListener('ended',onEnded);media?.addEventListener('error',onError);
  if(audio?.play?.catch)audio.play.catch(()=>{if(!disposed)failed=true;});
  function read(now){
   if(media&&!failed){
    if(ended||media.ended)return {t:1,done:true};
    const current=Number(media.currentTime)||0,seconds=Number.isFinite(media.duration)&&media.duration>0?media.duration:duration/1000;
    if(current>lastTime+.001){lastTime=current;lastAdvance=now;}
    progress=Math.max(progress,clamp(current/seconds,0,1));
    // Never cut normal playback short. Recover only if playback has failed or stalled for 3s.
    if(now-lastAdvance<3000)return {t:progress,done:false};
    failed=true;
   }
   if(fallbackStart===null){fallbackStart=media?now:start;fallbackT=progress;if(media)try{media.pause();}catch(_){}}
   progress=clamp(fallbackT+(now-fallbackStart)/duration,0,1);
   return {t:progress,done:progress>=1};
  }
  function dispose(){disposed=true;media?.removeEventListener('ended',onEnded);media?.removeEventListener('error',onError);}
  return {read,dispose};
 }
 function init({splash,button,preload,loadingLabel=()=> 'Loading…',onTap,onFinish,onCancel=()=>{}}){
  if(splash.dataset.introBound==='true')return;
  splash.dataset.introBound='true';
  const logo=splash.querySelector('#r17Logo'),canvas=splash.querySelector('#r17Cars'),ctx=canvas.getContext('2d');
  const orientation=root.matchMedia('(orientation: landscape)'),reduced=root.matchMedia('(prefers-reduced-motion: reduce)');
  let prepared=false,revealGeneration=0,launchClock=null;
  let warmPromise=null,warmSettled=false,warmOk=false;
  const status=root.document.createElement('p');status.hidden=true;status.setAttribute('role','status');
  Object.assign(status.style,{position:'absolute',bottom:'8%',left:'10%',right:'10%',zIndex:'12',margin:'0',textAlign:'center',color:'#fff',fontSize:'clamp(12px,3vh,17px)',fontWeight:'bold',textShadow:'0 2px 3px #000'});
  splash.append(status);
  function startWarm(){if(!warmPromise){splash.dataset.startupPreload='pending';warmPromise=Promise.resolve().then(preload).then(ok=>{warmOk=ok===true;return warmOk;},()=>false).finally(()=>{warmSettled=true;splash.dataset.startupPreload=warmOk?'ready':'fallback';});}return warmPromise;}
  async function waitWarm(){if(warmSettled||root.navigator?.onLine===false||root.navigator?.connection?.saveData)return;const start=root.performance.now();status.textContent=loadingLabel();status.hidden=false;splash.dataset.startupPreloadWait='true';let timer;try{await Promise.race([startWarm(),new Promise(resolve=>{timer=setTimeout(resolve,2500);})]);}finally{clearTimeout(timer);status.hidden=true;splash.dataset.startupPreloadWaitMs=String(Math.round(root.performance.now()-start));}}


  let phase='portrait',logoTimer=0,raf=0,fadeTimer=0,motionTimer=0,motionGeneration=0,finished=false,assetsReady=false,logoReady=false,visibleFrames=0;
  const setPhase=p=>{phase=p;splash.dataset.introPhase=p;};
  const landscape=()=>orientation.matches&&root.innerWidth>root.innerHeight;
  const images=['scatto','tuono'].map(name=>{const im=new Image(),fallback=new Image();return {im,fallback,name};});
  // Complete loading *and decoding* before selecting a renderer source. Keep a bounded fallback.
  const load=(im,src)=>new Promise(resolve=>{let settled=false,decoding=false;const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);im.onload=im.onerror=null;resolve(ok);};const timer=setTimeout(()=>done(false),6000);const loaded=()=>{if(decoding||settled)return;decoding=true;if(!im.naturalWidth)return done(false);if(typeof im.decode==='function')Promise.resolve().then(()=>im.decode()).then(()=>done(true),()=>done(false));else done(true);};im.onload=loaded;im.onerror=()=>done(false);im.src=src;if(im.complete&&im.naturalWidth)loaded();});
  const fullSheet=entry=>entry.source==='sheet';
  const usable=entry=>entry.source==='sheet'||entry.source==='fallback';
  const assetLoad=Promise.all(images.map(async entry=>{
   const [primary,secondary]=await Promise.all([load(entry.im,'assets/r17/'+entry.name+'-turn.webp?v=rc19-b'+(entry.name==='tuono'?'-s2':'')),load(entry.fallback,'assets/r17/'+entry.name+'-fallback.png?v=rc19-b'+(entry.name==='tuono'?'-s2':''))]);
   entry.source=primary&&entry.im.naturalWidth===cellW*atlasCols&&entry.im.naturalHeight===cellH*atlasRows?'sheet':secondary?'fallback':'missing';
   entry.fallbackReady=secondary;
   splash.dataset['intro'+(entry.name==='scatto'?'Scatto':'Tuono')]=entry.source;
  }));
  root.document.documentElement.classList.add('fix45-boot-active');splash.classList.add('r17');button.hidden=true;setPhase('portrait');
  function updateButton(){if(phase==='ready'&&landscape()){button.hidden=false;button.disabled=!assetsReady;}}
  function clearMotion(){status.hidden=true;launchClock?.dispose();launchClock=null;revealGeneration++;prepared=false;splash.classList.remove('r17-menu-prepared');splash.style.removeProperty('--fix44-title-opacity');logo.style.removeProperty('opacity');logo.style.removeProperty('transform');logoReady=false;motionGeneration++;clearTimeout(motionTimer);clearTimeout(logoTimer);clearTimeout(fadeTimer);cancelAnimationFrame(raf);raf=0;splash.classList.remove('r17-landscape','r17-cars-visible','r17-running','r17-fade');button.hidden=true;button.disabled=true;if(ctx)ctx.clearRect(0,0,canvas.width,canvas.height);}
  function syncOrientation(){
   if(finished)return;
   if(!landscape()){
    if(phase==='portrait')return;
    if(phase==='running'||phase==='warming'||phase==='fading')try{onCancel();}catch(_){}
    clearMotion();setPhase('portrait');return;
   }
   if(phase==='ready'){safePaint(1,'arrival');return;}
   if(phase!=='portrait')return; // Browser toolbar resizes must not restart the logo.
   clearMotion();setPhase('logo');void logo.offsetWidth;splash.classList.add('r17-landscape');
   logoTimer=setTimeout(()=>{if(!landscape()){syncOrientation();return;}if(phase==='logo'){logoReady=true;maybeArrival();}},reduced.matches?logoReduced:logoDuration);
  }
  function detach(){orientation.removeEventListener?.('change',syncOrientation);if(!orientation.removeEventListener)orientation.removeListener?.(syncOrientation);root.removeEventListener('resize',syncOrientation);root.removeEventListener('orientationchange',syncOrientation);root.visualViewport?.removeEventListener('resize',syncOrientation);}
  function retryMenu(e){launchClock?.dispose();launchClock=null;console.error('R17 menu transition failed',e);splash.dataset.introError='menu';try{onCancel();}catch(_){}prepared=false;splash.classList.remove('r17-menu-prepared','r17-running','r17-fade');splash.style.removeProperty('--fix44-title-opacity');logo.style.removeProperty('opacity');logo.style.removeProperty('transform');setPhase('ready');safePaint(1,'arrival');updateButton();}
  function finish(){if(finished||phase!=='fading')return;if(!landscape()){syncOrientation();return;}
   clearTimeout(fadeTimer);clearTimeout(motionTimer);cancelAnimationFrame(raf);
   if(!prepared)return;
   finished=true;setPhase('done');detach();button.removeEventListener('click',launch);button.removeEventListener('touchend',launch);for(const entry of images){entry.im.removeAttribute('src');entry.fallback.removeAttribute('src');}splash.hidden=true;root.document.documentElement.classList.remove('fix45-boot-active');
  }
  async function revealMenu(){
   if(phase!=='running'||!landscape()){syncOrientation();return;}
   if(!warmSettled){setPhase('warming');const token=++revealGeneration;await waitWarm();if(token!==revealGeneration||phase!=='warming'||!landscape())return;setPhase('running');}
   // First render the real destination behind the still-opaque intro.
   try{onFinish();prepared=true;}catch(e){retryMenu(e);return;}
   splash.classList.add('r17-menu-prepared');setPhase('fading');
   const token=++revealGeneration;let started=false;
   function begin(){if(started||token!==revealGeneration||phase!=='fading')return;if(!landscape()){syncOrientation();return;}started=true;clearTimeout(fadeTimer);splash.classList.add('r17-fade');fadeTimer=setTimeout(finish,fade+40);}
   // Two rendering opportunities, with a deadline even when RAF is unavailable.
   fadeTimer=setTimeout(begin,100);requestAnimationFrame(()=>requestAnimationFrame(begin));
  }
  function safePaint(t,kind='launch'){try{return paint(t,kind);}catch(e){splash.dataset.introError='canvas';return false;}}
  function paint(t,kind='launch'){
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h||!ctx)return false;
   const dpr=Math.min(3,root.devicePixelRatio||1);if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';let drawn=0;
   const poses=layout(t,w,h,kind,reduced.matches,images.map(fullSheet));
   for(const i of [1,0]){
    const entry=images[i],im=entry.im,full=fullSheet(entry),src=full?im:entry.fallback;if(!usable(entry))continue;
    const p=poses[i];const size=Math.min(w*.30,h*.50)*p.scale,x=p.x*w,y=p.y*h+(kind==='launch'&&!reduced.matches?ignition(t):0);
    ctx.save();ctx.globalAlpha=kind==='launch'&&t>.92?1-(t-.92)/.08*.35:1;ctx.save();ctx.translate(x,y+size*.22);ctx.scale(1,.32);const shadow=ctx.createRadialGradient(0,0,0,0,0,size*.38);shadow.addColorStop(0,'#02091688');shadow.addColorStop(1,'#02091600');ctx.fillStyle=shadow;ctx.beginPath();ctx.arc(0,0,size*.38,0,Math.PI*2);ctx.fill();ctx.restore();
    if(kind==='launch')paintEffectsCanvas(ctx,launchEffects(t,i,p,w,h,reduced.matches,full),x,y,size);
    try{if(full)ctx.drawImage(src,(p.frame%atlasCols)*cellW,Math.floor(p.frame/atlasCols)*cellH,cellW,cellH,x-size/2,y-size*.375,size,size*.75);else ctx.drawImage(src,x-size/2,y-size*.375,size,size*.75);drawn++;}catch(e){if(full&&entry.fallbackReady){entry.source='fallback';splash.dataset['intro'+(entry.name==='scatto'?'Scatto':'Tuono')]='fallback';try{ctx.drawImage(entry.fallback,x-size/2,y-size*.375,size,size*.75);drawn++;}catch(_){splash.dataset.introError='asset-draw';}}else splash.dataset.introError='asset-draw';}finally{ctx.restore();}
   }return drawn===2;
  }
  // Independent deadline: mobile browsers can throttle or suspend requestAnimationFrame.
  function runMotion(kind,ms,complete){
   const expected=kind==='arrival'?'arrival':'running',generation=++motionGeneration,start=root.performance.now();
   const valid=()=>!finished&&phase===expected&&generation===motionGeneration;
   function end(source){
    if(!valid())return;if(!landscape()){syncOrientation();return;}
    motionGeneration++;clearTimeout(motionTimer);cancelAnimationFrame(raf);raf=0;
    if(source==='watchdog')splash.dataset.introWatchdog=kind;
    safePaint(1,kind);complete();
   }
   function animate(now){
    if(!valid())return;if(!landscape()){syncOrientation();return;}
    const t=clamp((now-start)/ms,0,1);
    if(safePaint(t,kind)){visibleFrames++;splash.dataset.introFrames=String(visibleFrames);}
    if(t<1){raf=requestAnimationFrame(animate);return;}end('frames');
   }
   clearTimeout(motionTimer);motionTimer=setTimeout(()=>end('watchdog'),ms+watchdogSlack);
   raf=requestAnimationFrame(animate);
  }
  function runLaunch(audio){
   const generation=++motionGeneration,start=root.performance.now();
   launchClock=createLaunchClock(audio,start);
   const valid=()=>!finished&&phase==='running'&&generation===motionGeneration;
   function tick(source){
    if(!valid())return;if(!landscape()){syncOrientation();return;}
    const {t,done}=launchClock.read(root.performance.now());
    const drawn=safePaint(t,'launch');
    if(drawn){visibleFrames++;splash.dataset.introFrames=String(visibleFrames);}
    splash.dataset.introProgress=t.toFixed(3);
    logo.style.opacity=String(logoOpacity(t));logo.style.transform=`translate(-50%,-50%) scale(${1+.025*smooth(clamp((t-.58)/.27,0,1))})`;
    if(done){motionGeneration++;clearTimeout(motionTimer);cancelAnimationFrame(raf);raf=0;launchClock.dispose();launchClock=null;revealMenu();return;}
    if(source==='frame')raf=requestAnimationFrame(()=>tick('frame'));
    else motionTimer=setTimeout(()=>tick('watchdog'),100);
   }
   motionTimer=setTimeout(()=>tick('watchdog'),100);raf=requestAnimationFrame(()=>tick('frame'));
  }
  function maybeArrival(){
   if(phase!=='logo'||!logoReady||!assetsReady||!landscape())return;
   if(!images.every(usable)){setPhase('ready');splash.dataset.introRenderer='logo-only';updateButton();return;}
   setPhase('arrival');splash.classList.add('r17-cars-visible');visibleFrames=0;splash.dataset.introFrames='0';
   runMotion('arrival',reduced.matches?650:arrivalDuration,()=>{setPhase('ready');updateButton();});
  }
  function launch(event){
   if(phase!=='ready'||!landscape()||!assetsReady)return;
   if(event?.cancelable)event.preventDefault();
   setPhase('running');button.hidden=true;button.disabled=true;visibleFrames=0;splash.dataset.introFrames='0';splash.classList.add('r17-running');
   // Start audio synchronously inside the user gesture; drive the persistent canvas from its playback clock.
   let audio=null;try{audio=onTap();}catch(e){console.warn('R17 audio unavailable',e);}
   if(!images.every(usable)){splash.dataset.introRenderer='logo-only';revealMenu();return;}
   // The arrival canvas is already visible. Never hide it or request CSS background copies on tap.
   splash.dataset.introRenderer='canvas';safePaint(0,'launch');
   splash.dataset.introReducedMotion=String(reduced.matches);runLaunch(audio);
  }
  button.addEventListener('click',launch);
  button.addEventListener('touchend',launch,{passive:false});
  if(orientation.addEventListener)orientation.addEventListener('change',syncOrientation);else orientation.addListener?.(syncOrientation);
  root.addEventListener('resize',syncOrientation);root.addEventListener('orientationchange',syncOrientation);root.visualViewport?.addEventListener('resize',syncOrientation);syncOrientation();
  assetLoad.then(()=>{assetsReady=true;splash.dataset.introAssets=images.every(fullSheet)?'ready':images.every(usable)?'fallback':'degraded';maybeArrival();updateButton();});
  // Non-visual asset preparation only; never start animation/audio in portrait.
  assetLoad.then(startWarm);
 }
 root.TTRIntroR17=Object.freeze({init,pose,arrivalPose,layout,bodyRect,rearNozzles,wakeDirection,launchEffects,paintEffectsCanvas,createEffectsNode,paintEffectsNode,createLaunchClock,logoDuration,logoReduced,arrivalDuration,duration,fade,watchdogSlack});
 if(typeof module!=='undefined')module.exports=root.TTRIntroR17;
})(typeof window!=='undefined'?window:globalThis);

/* FIX44: real career counts, no fake controls or changes to menu flow. */
(function(root){'use strict';
 const copy={it:['Statistiche carriera','Gare','Vittorie','In arrivo','Nuove modalità'],en:['Career stats','Races','Wins','Coming soon','New modes'],es:['Estadísticas de carrera','Carreras','Victorias','Próximamente','Nuevos modos'],de:['Karrierestatistik','Rennen','Siege','Demnächst','Neue Modi'],fr:['Stats carrière','Courses','Victoires','À venir','Nouveaux modes'],pt:['Estatísticas de carreira','Corridas','Vitórias','Em breve','Novos modos']};
 function labels(lang,state){const c=copy[lang]||copy.it;const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;return [c[0],c[1]+': '+count(state?.finishes)+' · '+c[2]+': '+count(state?.wins),c[3],c[4]];}
 function layout(){const d=root.document,box=d?.querySelector('#screen .fix44-cards');if(!box)return;const parent=box.parentElement,online=d.getElementById('onlineBtn'),garage=d.getElementById('garageBtn');if(!online||!garage)return;const a=parent.getBoundingClientRect(),b=online.getBoundingClientRect(),c=garage.getBoundingClientRect();const gap=c.top-b.bottom;box.hidden=!(a.width>0&&gap>=30&&root.innerWidth>root.innerHeight);if(box.hidden)return;const pad=Math.min(6,gap*.08);box.style.setProperty('--fix44-card-top',(b.bottom-a.top+pad)+'px');box.style.setProperty('--fix44-card-height',(gap-2*pad)+'px');}
 function refresh(){const box=root.document?.querySelector('#screen .fix44-cards');if(!box)return;let state;try{state=root.TTRCareer?.getState?.();}catch(_){}const values=labels(root.TTRI18N?.getLang?.(),state);box.querySelectorAll('[data-fix44-copy]').forEach((el,i)=>el.textContent=values[i]);layout();}
 root.TTRMenu44=Object.freeze({refresh,layout,labels});if(root.addEventListener){root.addEventListener('resize',layout);root.visualViewport?.addEventListener('resize',layout);}
})(typeof window!=='undefined'?window:globalThis);
