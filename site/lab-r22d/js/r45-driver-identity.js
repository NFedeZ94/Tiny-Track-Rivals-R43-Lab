/* Presentation only: IDs are not account identities. */
(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRR45Drivers=api;})(globalThis,root=>{'use strict';
const names=Object.freeze(['Axel Rush','Maya Drift','Nico Dash','Luna Vortex','Kai Blaze','Zoe Sprint','Rex Volt','Ivy Apex','Jett Cross','Nova Swift','Leo Torque','Skye Nitro','Max Rally','Jade Boost','Finn Flash','Echo Gear']);
const colors=Object.freeze(['#ffbc62','#a4a8ff','#fb8bb7','#73c9ff','#a9e27e','#ff8a70','#e9d47e','#e1b5ff']);
const index=id=>Number.isSafeInteger(id)&&id>=0?id:0;
function cpu(id){const i=index(id)%names.length;return {name:names[i],avatar:i,background:i%6,cpu:true};}
const backgroundIndex=v=>Number.isInteger(v)&&v>=0&&v<6?v:0;
function backgroundColor(v){return root.TTRR29Core?.BG?.[backgroundIndex(v)]||'#293c5b';}
function identity(car,race,members){
 const id=index(car?.id),me=car===race?.player||id===race?.player?.id;
 let profile=null;try{if(me)profile=root.TTRR29Core?.load(root.localStorage);}catch{}
 if(race?.mode==='online'){
  const m=members?.[id];if(m)return {name:String(m.name||root.TTRR45Text?.t('Pilota')||'Pilota').slice(0,40),avatar:Number.isInteger(m.cosmetic?.avatar)?m.cosmetic.avatar:profile?.avatar??0,background:backgroundIndex(m.cosmetic?.background??profile?.background),cpu:m.connected===false,effects:m.connected===false?{}:root.TTRR45RewardCatalog?.normalizeEffects(m.cosmetic?.effects)||{},...(m.connected!==false&&m.cosmetic?.betaTester===true?{betaTester:true}:{})};
  if(!me)return cpu(id);
 }
 if(!me)return cpu(id);
 let name=root.TTRR45Text?.t('TU')||'TU';try{name=root.localStorage?.getItem('ttr_online_name')||JSON.parse(root.localStorage?.getItem('ttr_r24_profile_draft_v1')||'null')?.name||name;}catch{}
 return {name:String(name).slice(0,40),avatar:profile?.avatar??0,background:backgroundIndex(profile?.background),cpu:false,effects:root.TTRRewardArt?.local?.()||{}};
}
function escape(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);}
function color(id,me){return me?'#73efd2':colors[index(id)%8];}
return Object.freeze({cpu,identity,color,escape,backgroundColor});});
