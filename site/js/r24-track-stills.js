/* R24 selection-only stills from the actual game stage. One shared URL per track. */
(()=>{'use strict';
 if(window.TTR_PAGELESS||!document.currentScript?.src)return;
 const base=new URL('../assets/track-previews-r25-proportions/',document.currentScript.src);
 const ids=new Set(['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);
 const redone={'bagno-sprint':'r30-bagno-preview-v3','market-rush':'r38-market-preview-v2','sofa-loop':'r38-sofa-preview-v2','playroom-panic':'r42-playroom-preview-v1','laundry-slide':'r43-laundry-preview-v1','terrazza-veloce':'r45-terrazza-preview-v1','lab-finale':'r46-laboratorio-preview-v1'}; // a redrawn picture needs a new address
 const cache=new Map(),paintToken=new WeakMap();
 function load(id){
  if(cache.has(id))return cache.get(id);
  const item=new Promise(resolve=>{const im=new Image();im.decoding='async';
   im.onload=()=>resolve(im.naturalWidth>0&&im.naturalHeight>0?im:null);im.onerror=()=>resolve(null);
   const url=new URL(id+'.webp',base);url.searchParams.set('v',redone[id]||'r25-proportions-v2');im.src=url.href;
  });cache.set(id,item);return item;
 }
 function cancel(canvas){if(canvas)paintToken.delete(canvas);}
 function draw(canvas,id){
  if(!canvas||!ids.has(id))return false;
  const token={};paintToken.set(canvas,token);
  void load(id).then(im=>{
   if(!im||canvas.isConnected===false||paintToken.get(canvas)!==token)return;
   const w=canvas.width,h=canvas.height,iw=im.naturalWidth,ih=im.naturalHeight;
   if(!(w>0&&h>0))return;
   // Center crop only: preserves proportions and existing menu/card dimensions.
   const sw=Math.min(iw,ih*w/h),sh=Math.min(ih,iw*h/w);
   let ctx,saved=false;try{ctx=canvas.getContext('2d');if(!ctx)return;ctx.save();saved=true;ctx.imageSmoothingEnabled=true;ctx.drawImage(im,(iw-sw)/2,(ih-sh)/2,sw,sh,0,0,w,h);}catch(_){/* Keep drawn neutral minimap fallback. */}finally{if(saved)ctx.restore();}
  });return true;
 }
 window.TTRTrackStills=Object.freeze({draw,cancel});
})();
