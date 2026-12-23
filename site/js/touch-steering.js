/* Touch steering rules shared by the two clients: what a thumb on the D-pad means for the car,
   and which control is allowed where. No DOM and no game state, so tests run exactly this file. */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRSteering=api;
})(typeof globalThis==='object'?globalThis:this,()=>{'use strict';
 // Choices of this version. Arrows saved before it were picked against the old all-or-nothing D-pad: everybody tries the new one first.
 const KEY='ttr_touch_controls_v1',CHOICE=2;
 // Steering moves in eighths: exact on the wire, and coarse enough for a resting thumb.
 const STEPS=8;
 // Thumb travel, as fractions of the pad drawn on screen: 4 px of rest and 33 px to full lock at 100%.
 // "Dimensioni comandi" therefore also sets the feel: a small pad is quicker, a large one is finer.
 const REST=.03,TRAVEL=.25;
 // The thumb has to move this far past a step, in steps, before the steering changes.
 const STICKY=.8;

 // dx: thumb offset from the centre of the pad, in screen pixels. now: the steering in use. Returns −1…+1.
 function level(dx,width,now=0){
  const side=dx<0?-1:1,rest=width*REST,held=now*side>0?Math.abs(now)*STEPS:0;
  const at=(Math.abs(dx)-rest)/(width*TRAVEL-rest)*STEPS;
  const step=Math.abs(at-held)<=STICKY?held:Math.max(0,Math.min(STEPS,Math.round(at)));
  return step?side*step/STEPS:0;
 }
 function read(raw){
  let p=null;try{p=JSON.parse(raw||'null');}catch(_){}
  return p&&typeof p==='object'&&!Array.isArray(p)?p:{};
 }
 function prefs(raw){
  const p=read(raw);
  return {steering:p.steering==='arrows'&&p.v>=CHOICE?'arrows':'dpad',size:[85,115].includes(p.size)?p.size:100,
   opacity:[55,75].includes(p.opacity)?p.opacity:100};
 }
 // What to save after a change; only an explicit choice of steering carries the version.
 function patch(raw,change){
  return JSON.stringify({...read(raw),...change,...(change.steering?{v:CHOICE}:{})});
 }
 // Competitive setting: online everybody steers with the D-pad, whatever they use offline.
 const mode=(p,online)=>online?'dpad':p.steering;
 return Object.freeze({KEY,STEPS,TRAVEL,level,prefs,patch,mode});
});
