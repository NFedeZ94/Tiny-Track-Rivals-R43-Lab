/* TTR R37. Immutable pre-rendered liveries. Load outside simulation/rendering. */
(function(root,factory){const c=factory(root);if(typeof module==='object'&&module.exports)module.exports=c;else root.TTRR37Livery=c;})(globalThis,root=>{'use strict';
const catalog=Object.freeze({'scatto':'scatto-black-gold','lampo':'lampo-ice','tuono':'tuono-sunset','polvere':'polvere-rally'});
const valid=(car,id)=>typeof car==='string'&&Object.hasOwn(catalog,car)&&catalog[car]===id;
function normalize(v,rewards=null){const out={};for(const car of Object.keys(catalog))if(valid(car,v?.[car])&&(!rewards||rewards.includes(v[car])))out[car]=v[car];return out;}
let equipped={},session=null,owned=[],garage=null,garageJob=null,garageGen=0,raceImages=new Map(),raceGen=0;
function token(){try{return JSON.parse(root.localStorage.getItem('ttr_r31_session_v1'))?.token||null;}catch{return null;}}
function current(){return session&&session===token();}
function accept(p){const t=token();if(!t||!p||!Array.isArray(p.rewards))return false;session=t;owned=p.rewards.filter(x=>Object.values(catalog).includes(x));equipped=normalize(p.equipped,owned);return true;}
function image(id,kind){return new Promise(resolve=>{if(!Object.values(catalog).includes(id)||!['race','garage'].includes(kind))return resolve(null);const im=new root.Image();let done=false;const finish=ok=>{if(done)return;done=true;clearTimeout(timer);im.onload=im.onerror=null;resolve(ok?im:null);};const timer=setTimeout(()=>finish(false),8000);im.onerror=()=>finish(false);im.onload=()=>{const good=kind==='race'?im.naturalWidth===1024&&im.naturalHeight===512:im.naturalWidth>0&&im.naturalWidth%12===0&&im.naturalHeight%16===0;if(!good)return finish(false);if(im.decode)im.decode().then(()=>finish(true),()=>finish(false));else finish(true);};im.src='assets/r37/liveries/'+id+'-'+kind+'.webp';});}
function localChoice(car){return current()?equipped[car]||null:null;}
function releaseGarage(){garageGen++;garage=null;garageJob=null;}
function prepareGarage(car){const id=localChoice(car);if(!id){releaseGarage();return Promise.resolve(false);}if(garage?.id===id)return Promise.resolve(true);if(garageJob?.id===id)return garageJob.promise;releaseGarage();const g=garageGen;const promise=image(id,'garage').then(im=>{if(g===garageGen&&im&&localChoice(car)===id){garage={id,car,im};return true;}return false;}).finally(()=>{if(g===garageGen)garageJob=null;});garageJob={id,promise};return promise;}
function showroom(car){return garage?.car===car?garage.im:null;}
function choice(car,member,online){return online?(valid(car,member?.cosmetic?.liveries?.[car])?member.cosmetic.liveries[car]:null):localChoice(car);}
async function prepareRace(mode,indices,profiles,members,slot){releaseGarage();const g=++raceGen;raceImages=new Map();const ids=new Set();for(let i=0;i<indices.length;i++){if(mode!=='online'&&i!==0)continue;const car=profiles[indices[i]]?.id;if(!car)continue;const id=choice(car,members?.[i],mode==='online');if(id)ids.add(id);}await Promise.all([...ids].map(async id=>{const im=await image(id,'race');if(g===raceGen&&im)raceImages.set(id,im);}));return g===raceGen;}
function assign(race,members){if(!race?.cars)return;for(const car of race.cars){const id=race.mode==='online'?choice(car.profile.id,members?.[car.id],true):car===race.player?localChoice(car.profile.id):null;car.r37Livery=valid(car.profile.id,id)&&raceImages.has(id)?id:null;}}
function raceImage(car){return valid(car?.profile?.id,car?.r37Livery)?raceImages.get(car.r37Livery)||null:null;}
function clearRace(){raceGen++;raceImages.clear();}
function api(){return root.TTRR31Cloud?.create({url:root.TTR_R31_CONFIG?.url,store:root.localStorage,local:['localhost','127.0.0.1'].includes(root.location?.hostname)});}
async function refresh(){const a=api();if(!a?.configured||!a.hasSession())return null;const t=token(),p=await a.call('profile');if(t!==token())throw Error('Account cambiato');accept(p);return p;}
async function equip(car,id){if(id!==null&&!valid(car,id))throw Error('Livrea non valida');const a=api();if(!a?.configured||!a.hasSession())throw Error('Accedi prima al profilo');const t=token(),p=await a.call('livery/equip',{car,id});if(t!==token())throw Error('Account cambiato');accept(p);await prepareGarage(car);return p;}
return Object.freeze({catalog,valid,normalize,accept,refresh,equip,localChoice,prepareGarage,showroom,prepareRace,assign,raceImage,clearRace,releaseGarage,unlocked:id=>!!current()&&owned.includes(id)});
});
