/* Presentation-only R13: a single registered sprite sheet per participant.
 * Ranking and progression are already resolved by the existing result flow. */
(()=>{'use strict';
if(window.TTR_PAGELESS||!document.currentScript?.src)return;
const base=new URL('../assets/r44/podium-r13/',document.currentScript.src);
const duration=5200, targetHeight=112;
const register={"0":[[4,4,106,119],[4,4,106,119],[4,4,107,119],[4,4,107,119],[4,4,108,119]],"1":[[5,6,103,111],[5,7,103,110],[5,6,103,111],[5,7,103,111],[5,7,103,111]],"2":[[12,6,105,115],[12,6,105,115],[12,6,105,115],[12,6,105,115],[12,7,105,114]],"3":[[4,5,109,117],[4,5,109,117],[4,5,109,117],[4,5,109,117],[4,5,109,117]],"4":[[1,7,117,120],[1,7,117,120],[1,7,117,120],[1,7,117,120],[1,7,117,120]],"5":[[3,4,115,120],[3,4,115,120],[3,4,115,120],[3,4,115,120],[3,4,115,120]],"6":[[3,3,122,123],[3,3,123,123],[3,3,122,123],[3,3,123,123],[3,3,122,123]],"7":[[10,3,97,114],[10,3,97,114],[10,4,97,113],[10,3,97,114],[10,4,97,113]],"8":[[2,6,118,121],[2,6,118,121],[2,6,118,121],[2,6,118,121],[2,6,118,121]],"9":[[4,3,114,119],[4,3,114,119],[4,3,114,119],[5,3,113,119],[4,3,114,119]],"10":[[6,2,107,118],[6,3,107,117],[6,2,107,118],[6,3,107,117],[6,3,107,117]],"11":[[6,5,107,122],[6,5,108,122],[6,5,108,122],[6,5,108,122],[6,5,108,122]],"12":[[6,8,116,112],[6,8,116,112],[6,8,116,112],[6,8,116,112],[6,8,116,112]],"13":[[14,5,100,103],[14,5,100,103],[14,5,100,103],[14,5,100,103],[14,5,100,103]],"14":[[2,9,124,117],[2,9,124,117],[2,9,124,117],[2,9,124,117],[2,9,124,117]],"15":[[6,5,110,117],[6,5,110,117],[6,5,110,117],[6,5,110,117],[6,5,110,117]]};
const cache=new Map(), shown=new WeakSet();
let current=null;
const strings={
 it:['VITTORIA!','PODIO!','FINE SFIDA','IL TUO RISULTATO','PODIO','ALTRI PILOTI','CLASSIFICA · TOCCA PER SALTARE'],
 en:['VICTORY!','PODIUM!','RACE COMPLETE','YOUR RESULT','PODIUM','OTHER DRIVERS','RESULTS · TAP TO SKIP'],
 es:['¡VICTORIA!','¡PODIO!','FIN DE CARRERA','TU RESULTADO','PODIO','OTROS PILOTOS','CLASIFICACIÓN · TOCA PARA SALTAR'],
 fr:['VICTOIRE !','PODIUM !','FIN DE COURSE','TON RÉSULTAT','PODIUM','AUTRES PILOTES','CLASSEMENT · TOUCHER POUR PASSER'],
 de:['SIEG!','PODIUM!','RENNEN BEENDET','DEIN ERGEBNIS','PODIUM','ANDERE FAHRER','ERGEBNISSE · TIPPE ZUM ÜBERSPRINGEN'],
 pt:['VITÓRIA!','PÓDIO!','FIM DA CORRIDA','TEU RESULTADO','PÓDIO','OUTROS PILOTOS','CLASSIFICAÇÃO · TOCA PARA SALTAR']
};
const labels=()=>strings[window.TTRI18N?.getLang?.()]||strings.en;
const el=(tag,cls,value)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(value!==undefined)a.textContent=value;return a;};
const validId=id=>Number.isInteger(id)&&id>=0&&id<16?id:0;
function load(id){
 id=validId(id);
 if(cache.has(id))return cache.get(id);
 const im=new Image();im.decoding='async';const url=new URL(String(id).padStart(2,'0')+'.webp'+(id===4?'?v=r43-alpha1':''),base).href,item={image:im,url,ready:false,failed:false};
 im.onload=()=>{item.ready=im.naturalWidth===640&&im.naturalHeight===128;item.failed=!item.ready;};
 im.onerror=()=>{item.failed=true;cache.delete(id);};
 cache.set(id,item);im.src=url;
 return item;
}
function frameAt(rank,t){
 if(t<550)return 0;
 if(rank===1)return t<1100||(t>2000&&(t-2000)%1300<150)?1:2;
 if(rank<=3)return 1;
 return t<1300?3:4;
}
function draw(canvas,image,id,frame){
 const [x,y,w,h]=register[id][frame],s=targetHeight/h;
 const ctx=canvas.getContext('2d');ctx.clearRect(0,0,128,128);ctx.imageSmoothingEnabled=false;
 // Fixed 112px silhouette height, centered on same baseline regardless of expression.
 ctx.drawImage(image,frame*128+x,y,w,h,(128-w*s)/2,8,w*s,targetHeight);
}
// Render the registered source rectangle directly as a CSS sprite. Safari need
// not paint an initially-hidden Canvas, and no extra image files are required.
// Background-position is relative to the remaining space after sizing the image.
function spriteFrame(sprite,url,id,frame){
 const [x,y,w,h]=register[id][frame],dw=w*targetHeight/h;
 Object.assign(sprite.style,{left:((128-dw)/2/128*100)+'%',top:'6.25%',width:(dw/128*100)+'%',height:'87.5%',
  backgroundImage:'url('+JSON.stringify(url)+')',backgroundSize:(640/w*100)+'% '+(128/h*100)+'%',
  backgroundPosition:((frame*128+x)/(640-w)*100)+'% '+(y/(128-h)*100)+'%'});
}
function dismiss(){
 const a=current;if(!a)return;current=null;cancelAnimationFrame(a.raf);
 const diagnostic=a.race.podiumDiagnostic;if(diagnostic){diagnostic.dismissed=true;diagnostic.elapsedMs=Math.round(a.elapsed);try{if(typeof CustomEvent==='function')window.dispatchEvent?.(new CustomEvent('ttr:podium-diagnostic',{detail:{race:a.race,diagnostic:{...diagnostic}}}));}catch(_){}}
 a.stage.remove();
 if(a.panel.isConnected){a.panel.inert=a.previousInert;if(a.aria===null)a.panel.removeAttribute('aria-hidden');else a.panel.setAttribute('aria-hidden',a.aria);a.panel.classList.remove('ttr-podium-covered');}
}
function show({race,order,panel,getRace,members}){
 if(!race?.finished||race.tutorial||race.runtimeFault||race.mode==='trial'||window.TTR_PAGELESS||!Array.isArray(order)||order.length<2||order.length>8||!panel?.isConnected||shown.has(race))return false;
 // Reduced-motion / avatar-animation settings suppress movement, not the result screen.
 const systemReduced=!!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches,profileAnimation=window.TTRR29Core?.load(window.localStorage)?.animation!==false;
 const reduced=systemReduced||!profileAnimation;
 const idx=order.findIndex(c=>c===race.player||c?.id===race.player?.id);
 if(idx<0||order.some(c=>!c))return false;
 const drivers=window.TTRR45Drivers;if(!drivers)return false;
 dismiss();shown.add(race);
 const l=labels(),stage=el('section','ttr-podium-stage');stage.setAttribute('role','dialog');stage.setAttribute('aria-modal','true');stage.setAttribute('aria-label',l[idx===0?0:idx<3?1:2]);
 const header=el('header','ttr-podium-head');const self=drivers.identity(order[idx],race,members);
 const badge=el('div','ttr-podium-own');badge.append(el('small','',l[3]),el('strong','',(idx+1)+'°  '+self.name));
 header.append(badge,el('h2','',l[idx===0?0:idx<3?1:2]),el('div','ttr-podium-spacer'));stage.append(header);
 const content=el('div','ttr-podium-content'),pod=el('section','ttr-podium-side'),other=el('section','ttr-podium-side');
 pod.append(el('h3','',l[4]));other.append(el('h3','',l[5]));const pgrid=el('div','ttr-podium-stands'),ogrid=el('div','ttr-podium-others');
 pod.append(pgrid);other.append(ogrid);content.append(pod,other);stage.append(content);
 const renderers=[];
 function portrait(driver,rank,me){
  const id=validId(driver.avatar),slot=el('div','ttr-podium-portrait');
  slot.style.backgroundColor=drivers.backgroundColor(driver.background);
  const img=el('img');img.src=window.TTRR29Core.avatarPath(id);img.alt='';slot.append(img);
  const sprite=el('span','ttr-podium-sprite');sprite.hidden=true;sprite.setAttribute('aria-hidden','true');slot.append(sprite);window.TTRRewardArt?.decorate(slot,driver.effects);
  const item=profileAnimation?load(id):null;renderers.push({id,rank,slot,img,sprite,item,frame:-1,changed:0});return slot;
 }
 function card(car,rank){
  const d=drivers.identity(car,race,members),me=car===race.player||car.id===race.player.id;
  const item=el('article','ttr-podium-card'+(me?' is-me':'')+(rank<=3?' podium-place-'+rank:''));item.dataset.position=rank;
  if(me)item.setAttribute('aria-current','true');
  item.append(portrait(d,rank,me));const info=el('div','ttr-podium-name');
  const name=el('strong','',d.name);if(d.betaTester&&window.TTRBetaBadge)name.append(window.TTRBetaBadge.node(false));info.append(name);if(me)info.append(el('small','ttr-podium-mark',l[3]));info.append(el('span','ttr-podium-position',rank+'°'));item.append(info);
  return item;
 }
 [2,1,3].forEach(rank=>{if(order[rank-1])pgrid.append(card(order[rank-1],rank));});
 for(let rank=4;rank<=order.length;rank++)ogrid.append(card(order[rank-1],rank));
 if(order.length<=3){content.classList.add('only-podium');other.hidden=true;}
 if(order.length>3&&(order.length-3)%2)ogrid.lastElementChild?.classList.add('center-last');
 const skip=el('button','ttr-podium-skip',l[6]);skip.type='button';skip.addEventListener('click',e=>{e.stopPropagation();if(current?.race===race&&current.elapsed>=350)dismiss();});stage.append(skip);
 // A touch that began on an in-race button can end on this layer (iOS). Only the explicit skip button dismisses it.
 stage.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dismiss();}});
 const a={race,panel,stage,previousInert:panel.inert,aria:panel.getAttribute('aria-hidden'),raf:0,elapsed:0,last:null};current=a;panel.inert=true;panel.setAttribute('aria-hidden','true');panel.classList.add('ttr-podium-covered');panel.parentNode.append(stage);
 // Only a translation for the winner's little bounce, never a CSS scale/zoom.
 race.podiumDiagnostic={shown:true,reducedMotion:reduced,systemReducedMotion:systemReduced,profileAnimation,participants:order.length,renderer:'css-registered-sprite',ready:0,animated:0,failed:0,elapsedMs:0};
 function tick(now){
  if(current!==a)return;
  if(!stage.isConnected||!panel.isConnected||getRace()!==race){dismiss();return;}
  // Count visible animation time, not background time. Safari may suspend RAF while the tab/iframe is hidden.
  const dt=a.last===null?0:Math.max(0,Math.min(100,now-a.last));a.last=now;
  if(!document.hidden)a.elapsed+=dt;const elapsed=a.elapsed;
  for(const r of renderers){
   if(r.item?.ready){
    // Join the current visible timeline even after a slow load. The old hard
    // two-second timeout could freeze every portrait despite a later successful load.
    const f=frameAt(r.rank,elapsed);
    if(f!==r.frame){spriteFrame(r.sprite,r.item.url,r.id,f);r.frame=f;r.changed++;r.sprite.hidden=false;r.img.hidden=true;}
   }
   if(!reduced&&elapsed>=1100&&r.rank===1)r.slot.style.transform='translateY('+(-Math.round(4*Math.abs(Math.sin((elapsed-1100)/1000*Math.PI*1.55))))+'px)';
  }
  Object.assign(race.podiumDiagnostic,{ready:renderers.filter(r=>r.item?.ready).length,animated:renderers.filter(r=>r.frame>0).length,failed:renderers.filter(r=>r.item?.failed).length,elapsedMs:Math.round(elapsed)});
  skip.style.setProperty('--progress',Math.min(1,elapsed/duration)*100+'%');
  if(elapsed>=duration){dismiss();return;}
  a.raf=requestAnimationFrame(tick);
 }
 a.raf=requestAnimationFrame(tick);return true;
}
function recordLabel(){return ({it:'NUOVO RECORD!',en:'NEW RECORD!',es:'¡NUEVO RÉCORD!',fr:'NOUVEAU RECORD !',de:'NEUER REKORD!',pt:'NOVO RECORDE!'})[window.TTRI18N?.getLang?.()]||'NEW RECORD!';}
function decorate(panel,rank,newRecord){
 const h=panel.querySelector('h2');if(!h||h.querySelector('.ttr-r13-outcome-icon'))return;
 const mark=el('span','ttr-r13-outcome-icon');mark.setAttribute('aria-hidden','true');
 if(newRecord)mark.innerHTML='<svg viewBox="0 0 40 40"><path fill="none" stroke="#ffe073" stroke-width="3" stroke-linecap="round" d="M17 3h6M20 3v6m12 3 3-3M20 20v-7m0 7 6 4"/><circle cx="20" cy="23" r="13" fill="none" stroke="#ffe073" stroke-width="3"/></svg>';
 else if(rank>3)mark.innerHTML='<svg viewBox="0 0 40 40"><path fill="none" stroke="#aaa0c5" stroke-width="3" stroke-linecap="round" d="m8 34 8-29"/><path fill="#aaa0c5" d="m15 6 18 5-5 17-17-5z"/><path fill="#332b4b" d="m15 6 6 2-2 6-6-2zm10 3 8 2-2 6-7-2zm-6 5 5 1-2 7-5-2zm-8 9 6 2 2-5-6-2zm11-1 6 2-1 5-6-2z"/></svg>';
 else return;
 h.append(mark);
}
window.TTRPodiumR13=Object.freeze({show,dismiss,active:race=>current?.race===race,frameAt,draw,spriteFrame,decorate,recordLabel});
})();
