/* R29 cosmetic data, shared allowlists and server-only reward catalog. */
(function(root,factory){const c=factory();if(typeof module==='object'&&module.exports)module.exports=c;else root.TTRR29Core=c;})(globalThis,()=>{'use strict';
const KEY='ttr_r29_cosmetic_v1',NAMES=Object.freeze(['Il Ribelle','Il Meccanico','La Temeraria','Il Professore','L’Asso','La Fulmine','Lo Sceriffo','Il Razzo','Il Ninja','La Capitana','La Rockstar','L’Esploratrice','Il Veterano','Pixel','La Vichinga','Mister Turbo']);
const BG=Object.freeze(['#293c5b','#a94c45','#236c76','#6952a3','#796124','#3e7354']);
const TRAILS=Object.freeze([{name:'Originale',color:null},{name:'Blu elettrico',color:'#4c8fffce'},{name:'Rosso corallo',color:'#ff6e59ce'},{name:'Verde lime',color:'#9de65cce'},{name:'Viola neon',color:'#c48affce'},{name:'Oro',color:'#ffc34fce'}].map(Object.freeze));
const LIVERIES=Object.freeze([{id:'scatto-black-gold',car:'scatto',name:'Black & Gold'},{id:'lampo-ice',car:'lampo',name:'Ice Racing'},{id:'tuono-sunset',car:'tuono',name:'Sunset'},{id:'polvere-rally',car:'polvere',name:'Rally Heritage'}].map(Object.freeze));
const isIndex=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
function normalize(v){return {avatar:isIndex(v?.avatar,NAMES.length)?v.avatar:0,background:isIndex(v?.background,BG.length)?v.background:0,trail:isIndex(v?.trail,TRAILS.length)?v.trail:0,animation:v?.animation!==false};}
function load(store){try{return normalize(JSON.parse(store.getItem(KEY)));}catch(_){return normalize(null);}}
function save(store,v){const n=normalize(v);store.setItem(KEY,JSON.stringify(n));return n;}
function avatarPath(i){return 'assets/r29/avatars/'+String(isIndex(i,NAMES.length)?i:0).padStart(2,'0')+'.svg';}
function trailColor(id,fallback){return TRAILS[isIndex(id,TRAILS.length)?id:0].color||fallback;}
function medal(rank){return rank===1?'gold':rank===2?'silver':rank===3?'bronze':'plain';}
function weekStart(now){const d=new Date(now);if(!Number.isFinite(d.getTime()))throw Error('Invalid date');d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return d.toISOString().slice(0,10);}
return Object.freeze({KEY,NAMES,BG,TRAILS,LIVERIES,normalize,load,save,avatarPath,trailColor,medal,weekStart});});
