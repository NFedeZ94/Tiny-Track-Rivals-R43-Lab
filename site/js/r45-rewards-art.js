/* S1 approved reward art. No requests during the race loop; preload selected atlases. */
(()=>{'use strict';
if(globalThis.TTR_PAGELESS||typeof document==='undefined'||!document.currentScript?.src)return;
const C=window.TTRR45RewardCatalog;
const base=new URL(document.currentScript.src.includes('/lab-r22d/js/')?'../../assets/rewards-s1-r1/':'../assets/rewards-s1-r1/',document.currentScript.src);
const supported=x=>(x?.season===1||x?.career===true)&&!x.legacy&&['trail','drift','banner','frame','emblem'].includes(x.kind);
const url=(name)=>new URL(name,base).href;
const cache=new Map();
function load(name){if(cache.has(name))return cache.get(name).promise;const im=new Image();im.decoding='async';const item={im,ready:false};item.promise=new Promise(resolve=>{let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);item.ready=ok;if(!ok)cache.delete(name);resolve(ok?im:null);};const timer=setTimeout(()=>finish(false),2500);im.onload=()=>finish(true);im.onerror=()=>finish(false);im.src=url(name);});cache.set(name,item);return item.promise;}
function peek(name){const x=cache.get(name);return x?.ready?x.im:null;}
const frame=(clock)=>Math.floor(Math.max(0,clock)*12)%12;
function drawFrame(ctx,e,t,x,y,w,h){const im=peek(e.id+'-loop.webp');if(!im)return false;const f=frame(t);ctx.drawImage(im,(f%4)*192,Math.floor(f/4)*84,192,84,x,y,w,h);return true;}
function preview(e){if(!supported(e))return null;const img=new Image();img.src=url(e.id+'.webp');img.alt='';img.className='ttr-reward-preview-art';img.decoding='async';return img;}
function crate(tier){const el=new Image();el.src=url((['standard','rare','elite'].includes(tier)?tier:'standard')+'-closed.webp');el.className='rc25-chest-art ttr-reward-crate';el.alt='';return el;}
function prepCrate(tier){return load(tier+'-opening.webp');}
function opening(el,tier,alive,onDone){const canvas=document.createElement('canvas');canvas.width=240;canvas.height=160;canvas.className='ttr-opening-crate';canvas.setAttribute('aria-hidden','true');el.append(canvas);const ctx=canvas.getContext('2d');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let start=-1,last=-1;const im=peek(tier+'-opening.webp');if(!im||!ctx){canvas.replaceWith(crate(tier));onDone();return;}
 function tick(now){if(!alive()||!canvas.isConnected)return;if(start<0)start=now;const f=reduced?23:Math.min(23,Math.floor((now-start)*.015));if(f!==last){last=f;ctx.clearRect(0,0,240,160);ctx.drawImage(im,f%6*240,Math.floor(f/6)*160,240,160,0,0,240,160);}if(f===23){onDone();return;}requestAnimationFrame(tick);}requestAnimationFrame(tick);}
function decorate(el,selected){if(!el||!selected)return;const data=C.normalizeEffects(selected);
 const banner=C.byId(data.banner),emblem=C.byId(data.emblem),frame=C.byId(data.frame);
 if(supported(banner)){el.style.backgroundImage='url("'+url(banner.id+'.webp')+'")';el.style.backgroundSize='cover';el.style.backgroundPosition='center';}
 if(supported(frame)){el.classList.add('ttr-portrait-framed');const rim=preview(frame);rim.className='ttr-profile-frame';el.append(rim);}
 if(supported(emblem)){const badge=preview(emblem);badge.className='ttr-profile-emblem';badge.title=emblem.name;el.append(badge);}
}
function local(){return Object.fromEntries(['banner','frame','emblem'].map(k=>[k,(window.TTRMasteryRewards?.localEffect(k)||window.TTRR37Livery?.effect(k))?.id]));}
function portraitMarkup(driver){const e=C.normalizeEffects(driver.effects);const f=C.byId(e.frame),b=C.byId(e.banner),m=C.byId(e.emblem);const src=window.TTRR29Core.avatarPath(driver.avatar),bg=window.TTRR45Drivers.backgroundColor(driver.background);return '<span class="ttr-result-portrait'+(supported(f)?' ttr-portrait-framed':'')+'" style="background-color:'+bg+(supported(b)?';background-image:url('+url(b.id+'.webp')+')':'')+'"><img class="r45-driver-avatar" src="'+src+'" alt="">'+(supported(f)?'<img class="ttr-profile-frame" src="'+url(f.id+'.webp')+'" alt="">':'')+(supported(m)?'<img class="ttr-profile-emblem" src="'+url(m.id+'.webp')+'" alt="">':'')+'</span>';}
window.TTRRewardArt=Object.freeze({supported,url,load,peek,frame,drawFrame,preview,crate,prepCrate,opening,decorate,local,portraitMarkup});
})();
