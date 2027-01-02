
/* Tiny Track Rivals v0.13.6.51 - Tuono V8 v11 + Lampo ZX v4.2; deferred asset loader. */
(function(root){'use strict';
const inlineAssets={'aero_turntable':'assets/images/aero_turntable.webp','aero_showroom':'assets/images/aero_showroom.png','aero':'assets/images/aero.png','aero_color3':'assets/images/aero_color3.png','aero_color2':'assets/images/aero_color2.png','aero_color1':'assets/images/aero_color1.png','toast':'assets/images/toast.png','tuono':'assets/images/tuono.png','scatto_showroom':'assets/images/scatto_showroom.png','scatto':'assets/images/scatto.png','polvere_showroom':'assets/images/polvere_showroom.png','tuono_showroom':'assets/images/tuono_showroom.png','scatto_turntable':'assets/images/scatto_turntable.webp','tuono_turntable':'assets/images/tuono_turntable.webp','cookie':'assets/images/cookie.png','knife':'assets/images/knife.png','polvere_turntable':'assets/images/polvere_turntable.webp','lampo_turntable':'assets/images/lampo_turntable.webp','lampo_showroom':'assets/images/lampo_showroom.png','plate_croissant':'assets/images/plate_croissant.png','pickup_sheet':'assets/images/pickup_sheet.png','polvere':'assets/images/polvere.png','cookie_alt':'assets/images/cookie_alt.png','jam_tipped':'assets/images/jam_tipped.png','jam':'assets/images/jam.png','mug':'assets/images/mug.png','cereal':'assets/images/cereal.png','orange':'assets/images/orange.png','glass':'assets/images/glass.png','lampo':'assets/images/lampo.png','ramp':'assets/images/ramp.png'};Object.assign(inlineAssets,{'scatto_color1':'assets/images/scatto_color1.png','scatto_color2':'assets/images/scatto_color2.png','scatto_color3':'assets/images/scatto_color3.png','tuono_color1':'assets/images/tuono_color1.png','tuono_color2':'assets/images/tuono_color2.png','tuono_color3':'assets/images/tuono_color3.png','polvere_color1':'assets/images/polvere_color1.png','polvere_color2':'assets/images/polvere_color2.png','polvere_color3':'assets/images/polvere_color3.png','lampo_color1':'assets/images/lampo_color1.png','lampo_color2':'assets/images/lampo_color2.png','lampo_color3':'assets/images/lampo_color3.png'}); const names=['scatto','tuono','polvere','lampo','scatto_color1','scatto_color2','scatto_color3','tuono_color1','tuono_color2','tuono_color3','polvere_color1','polvere_color2','polvere_color3','lampo_color1','lampo_color2','lampo_color3','scatto_showroom','scatto_turntable','tuono_showroom','tuono_turntable','polvere_showroom','polvere_turntable','lampo_showroom','lampo_turntable','aero','aero_color1','aero_color2','aero_color3','aero_showroom','aero_turntable','enduro','enduro_color1','enduro_color2','enduro_color3','enduro_showroom','enduro_turntable','mug','knife','jam_tipped','cookie','cookie_alt','toast','ramp','pickup_sheet','plate_croissant','cereal','orange','jam','glass'];
inlineAssets['enduro']='assets/images/enduro.png';
inlineAssets['enduro_color1']='assets/images/enduro_color1.png';
inlineAssets['enduro_color2']='assets/images/enduro_color2.png';
inlineAssets['enduro_color3']='assets/images/enduro_color3.png';
inlineAssets['enduro_showroom']='assets/images/enduro_showroom.png';
inlineAssets['enduro_turntable']='assets/images/enduro_turntable.webp';
for(const suffix of ['', '_color1','_color2','_color3','_showroom','_turntable']){for(const model of ['brezza','volt','neon','roccia','martello','turbovan','titan','hotflash','metrocab','interceptor','retrosprint','apex','tempesta','behemoth','campanella','cava']){if(suffix==='_showroom'&&/^(campanella|cava)$/.test(model))continue;const key=model+suffix;names.push(key);inlineAssets[key]='assets/images/'+key+(suffix==='_turntable'?'.webp':'.png');}}
// TTR 26 R2: six reserve models. Art paths are registered but never queued:
// they stay out of names/modelNames, garage packs, warm-up and the boot preload until enabled.
const ttrReserve26=Object.freeze([...(root.TTRVehicleReserve26?.ids||[])]);
for(const id of ttrReserve26){
 inlineAssets[id+'_turntable']='assets/images/'+id+'_turntable_compact.webp';
 inlineAssets[id+'_garage80']='assets/garage-r15k/'+id+'.webp';
 for(const suffix of ['','_color1','_color2','_color3'])inlineAssets[id+suffix]='assets/images/'+id+'_ttr26'+suffix+'.png';
}
for(const id of Object.keys(window.TTRShowroomI.data)){const k=id+'_presentation';names.push(k);inlineAssets[k]=window.TTRShowroomI.poster(id).split('?')[0];}
const images={}; const status={};
// One lossless atlas per model. Only transparent margins are removed.
const atlasLayouts=Object.freeze({"campanella":[0,0,256,192,256,192],"cava":[0,0,256,192,256,192],"bottone":[0,0,192,144,192,144],"rovente":[0,0,192,144,192,144],"bolla":[0,0,192,144,192,144],"trike3":[0,0,192,144,192,144],"scheggia":[0,0,192,144,192,144],"rossa":[0,0,192,144,192,144],"aero":[24,54,144,87,192,192],"apex":[0,0,192,144,192,144],"behemoth":[0,0,192,144,192,144],"brezza":[19,78,218,119,256,256],"enduro":[17,7,158,108,192,128],"hotflash":[52,88,152,99,256,256],"interceptor":[0,0,192,144,192,144],"lampo":[0,0,192,144,192,144],"martello":[0,0,192,144,192,144],"metrocab":[0,0,192,144,192,144],"neon":[0,0,192,144,192,144],"polvere":[0,0,192,144,192,144],"retrosprint":[46,95,164,92,256,256],"roccia":[0,0,192,144,192,144],"tempesta":[0,0,192,144,192,144],"titan":[0,0,192,144,192,144],"tuono":[0,0,192,144,192,144],"turbovan":[0,0,192,144,192,144],"volt":[4,35,248,172,256,256]});
const atlasNames=names.filter(name=>name.endsWith('_turntable'));
for(const id of ['scatto','hotflash','tuono','turbovan','aero','volt','enduro','brezza','retrosprint','behemoth','campanella','cava','apex','interceptor','martello','metrocab','neon','polvere','tempesta','titan','lampo','roccia'])inlineAssets[id+'_resultPaints']='assets/vehicles-r15/'+id+'-result-paints.webp';
for(const id of Object.keys(atlasLayouts))inlineAssets[id+'_turntable']='assets/images/'+id+'_turntable_compact.webp';
// .153: bounded loading, retryable failures, and explicit readiness by asset group.
const pending=new Map(),queue=[];let active=0;
const MAX_PARALLEL=4, TIMEOUT=15000;
// Campanella and Cava Max have one set of pictures, the game's: the online page, one folder below, reads the same files.
const ttrSharedArt=(typeof location!=='undefined'&&location.pathname.includes('/lab-r22d/')?'../':'');
const assetUrl=name=>{const target=inlineAssets[name]||'assets/'+name+((name.includes('_concept_')||name.includes('_menu_clean'))?'.jpg':'.png');const match=name.match(/^(.+)_(?:turntable|garage80|presentation|showroom|resultPaints)$/);if(/^apex_(?:resultPaints|color[1-7])$/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r58-palette';if(/^(?:(?:scatto|turbovan|volt|hotflash|metrocab|retrosprint|tempesta|polvere|tuono)_resultPaints|polvere(?:_turntable|_garage80|_showroom|_presentation)?|scatto_color3|turbovan_color5|volt_color2|hotflash_color2|metrocab_color1|retrosprint_color2|tempesta_color5|polvere|polvere_color1|tuono_color1|tuono_color2|tuono_color3|tuono_color4|tuono_color5|tuono_color6|tuono_color7)$/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r57-s17';if(/^(?:turbovan|tuono|roccia|titan)_(?:turntable|garage80|resultPaints)$/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=s16-r57-garage';if(/^behemoth(?:_|$)/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r58-palette';if(/^cava(?:_|$)/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r53-s12';if(/^(?:titan|metrocab|campanella)(?:_|$)/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r52-s10';if(/^(?:apex|neon)(?:_|$)/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r49-s9';if(/^(?:tempesta|martello)(?:_|$)/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r47-s8';if(match&&match[1]==='lampo')return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r47-s7';if(/^lampo(?:_|$)/.test(name))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r47-s7';if(match&&window.TTRSizing?.bakedShowroom?.(match[1]))return (target.startsWith('../')?'':ttrSharedArt)+target+'?v=r42-rigid-garage';const revised=/^assets\/(?:garage-r15k\/|showroom-r15i\/|images\/[a-z0-9]+_turntable(?:_compact)?\.webp$)/.test(target);return (/^(?:campanella|cava|apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)(?:_|$)/.test(name)&&!target.startsWith('../')?ttrSharedArt:'')+target+(/^(?:campanella|cava|apex|campanella|interceptor|martello|metrocab|neon|polvere|tempesta|titan)(?:_|$)/.test(name)?'?v=r42-models':/^behemoth(?:_|$)/.test(name)?'?v=r38-flame-r4':/^(tuono|turbovan|aero|volt|enduro|brezza|retrosprint)(?:_|$)/.test(name)?'?v=r25-catalogue':revised?'?v=r25-catalogue':name.startsWith('behemoth')?'?v=0.13.6.157':'?v=0.13.6.120');};
// An aborted job must never delete or overwrite a replacement job after a fast re-selection.
const currentJob=job=>pending.get(job.name)===job&&!job.cancelled;
function pump(){while(active<MAX_PARALLEL&&queue.length){const job=queue.shift();active++;
 run(job).then(job.resolve,()=>job.resolve(false)).finally(()=>{active--;if(pending.get(job.name)===job)pending.delete(job.name);pump();});}}
// Safari may reject or stall Image.decode() despite a complete, usable image.
// Only accept that fallback after an actual canvas draw succeeds.
function drawableAtlas(img){if(!img.complete||!img.naturalWidth||!img.naturalHeight)return false;try{
 const sample=document.createElement('canvas');sample.width=sample.height=2;
 const ctx=sample.getContext('2d');if(!ctx)return false;
 ctx.drawImage(img,Math.floor(img.naturalWidth/2),Math.floor(img.naturalHeight/2),1,1,0,0,2,2);
 sample.width=sample.height=0;return true;
 }catch(_err){return false;}}
async function run(job){const {name}=job;for(let attempt=0;attempt<2&&currentJob(job);attempt++){
 status[name]='loading';const ok=await new Promise(resolve=>{const img=new Image();let settled=false,decodeTimer=null;
 const finish=ok=>{if(settled)return;settled=true;clearTimeout(timer);clearTimeout(decodeTimer);img.onload=img.onerror=null;
 if(ok&&currentJob(job)&&img.naturalWidth>0&&img.naturalHeight>0){images[name]=img;resolve(true);}else resolve(false);};
 job.cancel=()=>{finish(false);try{img.src='';}catch(_){}};const timer=setTimeout(job.cancel,TIMEOUT);
 img.onload=()=>{if(!(name.endsWith('_turntable')||name.endsWith('_garage80'))||typeof img.decode!=='function'){finish(true);return;}
 const fallback=()=>{if(!settled&&currentJob(job))finish(drawableAtlas(img));};
 decodeTimer=setTimeout(fallback,2000);
 Promise.resolve().then(()=>img.decode()).then(()=>finish(true),fallback);
 };img.onerror=()=>finish(false);img.src=assetUrl(name);});
 if(ok&&currentJob(job)){status[name]='ready';return true;}if(attempt===0&&currentJob(job))await new Promise(r=>setTimeout(r,300));
 }if(pending.get(name)===job){if(job.cancelled)drop(name);else status[name]='failed';}return false;}
function loadAsset(name,priority=false){if(status[name]==='ready')return Promise.resolve(true);const existing=pending.get(name);
 if(existing&&!existing.cancelled){if(priority){const i=queue.indexOf(existing);if(i>=0){queue.splice(i,1);queue.unshift(existing);}}return existing.promise;}
 let resolve;const promise=new Promise(r=>resolve=r),job={name,promise,resolve};pending.set(name,job);status[name]='queued';if(priority)queue.unshift(job);else queue.push(job);pump();return promise;}
// Interrupt optional rotation sheets immediately before entering a race, not just
// discard their late decode. Core sprites and the requested race's art are untouched.
function cancelOptional(keep=null){
 for(const [name,job] of pending){
  if(!/_(?:turntable|garage80)$/.test(name)||keep&&keep.has(name.replace(/_(?:turntable|garage80)$/,'')))continue;
  job.cancelled=true;
  const i=queue.indexOf(job);if(i>=0){queue.splice(i,1);pending.delete(name);drop(name);job.resolve(false);}else job.cancel?.();
 }
}
const modelNames=atlasNames.map(n=>n.replace(/_turntable$/,''));
const raceNames=modelNames.flatMap(id=>[id,id+'_color1',id+'_color2',id+'_color3']);
function groupReady(keys){return keys.every(k=>status[k]==='ready');}
async function ensureGroup(keys,limit=45000){let timer;try{return await Promise.race([Promise.all([...keys].reverse().map(k=>loadAsset(k,true))).then(v=>v.every(Boolean)),new Promise(r=>{timer=setTimeout(()=>r(false),limit);})]);}finally{clearTimeout(timer);}}
const ready=Promise.all([...modelNames,...names.filter(n=>!atlasNames.includes(n)&&!raceNames.includes(n))].map(n=>loadAsset(n)));
// R15K2: preload every original showroom atlas before entry; retain all until racing.
let showroomEpoch=0,showroomWanted=new Set(),lowEpoch=0,lowWarm=null,lowKeep=null;
const highKey=id=>id+'_turntable',lowKey=id=>id+'_garage80';
for(const id of modelNames)inlineAssets[lowKey(id)]='assets/garage-r15k/'+id+'.webp';
const getReady=k=>status[k]==='ready'?images[k]:null;
const drop=k=>{delete images[k];delete status[k];};
function ensureTurntable(id){return getReady(highKey(id))||getReady(lowKey(id));}
function isGarageReady(ids=[]){return ids.length>0&&ids.every(id=>!!ensureTurntable(id));}
function trimGarageAtlases(keep){showroomWanted=new Set(keep);for(const id of modelNames)if(!showroomWanted.has(id)){
 const name=highKey(id),job=pending.get(name);
 if(job&&!job.cancelled){job.cancelled=true;const i=queue.indexOf(job);
 if(i>=0){queue.splice(i,1);pending.delete(name);drop(name);job.resolve(false);}else job.cancel?.();}
 if(getReady(name))drop(name);
}}
async function loadHigh(id){const k=highKey(id),ok=await loadAsset(k,true);if(!showroomWanted.has(id)){if(getReady(k))drop(k);return false;}return ok;}
function retainLowGarageAtlases(ids){lowKeep=new Set(ids);cancelOptional(lowKeep);for(const id of modelNames)if(!lowKeep.has(id)&&getReady(lowKey(id)))drop(lowKey(id));}
function ensureMenuPoster(id){return modelNames.includes(id)?loadAsset(id+'_presentation',true):Promise.resolve(false);}
async function loadLow(id,priority=true){const epoch=lowEpoch,k=lowKey(id),ok=await loadAsset(k,priority);if(epoch!==lowEpoch||(lowKeep&&!lowKeep.has(id))){if(getReady(k))drop(k);return false;}return ok;}
let showroomHDIntent=0;
function upgradeShowroom(id){if(!modelNames.includes(id))return;trimGarageAtlases([id]);const intent=++showroomHDIntent;
 if(!getReady(highKey(id)))void (async()=>{if(await loadHigh(id)||intent!==showroomHDIntent||!showroomWanted.has(id))return;
 await new Promise(resolve=>setTimeout(resolve,750));
 if(intent===showroomHDIntent&&showroomWanted.has(id)&&!getReady(highKey(id)))await loadHigh(id);
 })();
}
async function ensureGaragePack(ids,onProgress,retain=[]){
 const order=[...new Set(ids)].filter(id=>modelNames.includes(id));if(!order.length)return false;
 const epoch=++showroomEpoch;
 const report=()=>{if(epoch===showroomEpoch)onProgress?.(order.filter(id=>ensureTurntable(id)).length,order.length);};report();
 for(const id of order){if(epoch!==showroomEpoch||(lowKeep&&!lowKeep.has(id)))return false;if(!ensureTurntable(id)){let ok=await loadLow(id);if(epoch!==showroomEpoch||(lowKeep&&!lowKeep.has(id)))return false;if(!ok){showroomWanted.add(id);ok=await loadHigh(id);if(epoch!==showroomEpoch||!ok||(lowKeep&&!lowKeep.has(id)))return false;}}report();}
 return epoch===showroomEpoch&&isGarageReady(order);
}
function warmAllShowroom(first){retainLowGarageAtlases(modelNames);if(lowWarm)return lowWarm;const epoch=lowEpoch;const job=(async()=>{for(const id of [...new Set([first,...modelNames])]){if(epoch!==lowEpoch)return false;if(!modelNames.includes(id)||ensureTurntable(id))continue;await loadLow(id,false);}return epoch===lowEpoch;})();lowWarm=job;job.finally(()=>{if(lowWarm===job)lowWarm=null;});return job;}
function ensureGarageAll(id,onProgress){retainLowGarageAtlases(modelNames);return ensureGaragePack([id,...modelNames],onProgress);}
const garageReady=()=>ensureGarageAll(modelNames[0]);
// Explicit previews (e.g. a newly unlocked Career reward) are not restricted to
// the current Garage pack. Admit the requested model on demand, still bounding
// the optional working set to a pack + current/previous preview.
function allowShowroomDemand(id){
 if(!modelNames.includes(id))return false;
 if(!lowKeep?.has(id)){const ids=[...(lowKeep||[])];ids.push(id);retainLowGarageAtlases(ids.slice(-6));}
 return true;
}
async function ensureShowroom(id){if(!allowShowroomDemand(id))return false;if(ensureTurntable(id))return true;return ensureGaragePack([id]);}
// Reward reveals always use the full 12×16 turntable: cells of 192×144, or 256×192 for the two cars of R39.
function rewardShowroomHD(id){const im=getReady(highKey(id));return im?.complete&&(im.naturalWidth===2304&&im.naturalHeight===2304||im.naturalWidth===3072&&im.naturalHeight===3072)?im:null;}
async function ensureRewardShowroomHD(id){if(!allowShowroomDemand(id))return false;trimGarageAtlases([id]);if(!rewardShowroomHD(id))await loadHigh(id);return !!rewardShowroomHD(id);}
function requestTurntable(id){if(allowShowroomDemand(id)&&!ensureTurntable(id)&&!pending.has(lowKey(id)))void loadLow(id);}
function releaseShowroom(){showroomHDIntent++;showroomEpoch++;lowEpoch++;lowWarm=null;lowKeep=null;cancelOptional();trimGarageAtlases([]);for(const id of modelNames)if(getReady(lowKey(id)))drop(lowKey(id));}
function showroomStats(){const keys=modelNames.flatMap(id=>[highKey(id),lowKey(id)]).filter(k=>getReady(k));return {keys,ready:modelNames.filter(id=>ensureTurntable(id)).length,total:modelNames.length,wanted:[...showroomWanted],decodedBytes:keys.reduce((n,k)=>n+images[k].naturalWidth*images[k].naturalHeight*4,0)};}
async function ensureRaceReady(keys,onProgress){if(!keys)return ensureGroup(modelNames);releaseShowroom();
 const ordinary=keys.filter(k=>!/_color[4-7]$/.test(k));const required=[...new Set([...ordinary,...keys.map(k=>k.replace(/_color[1-7]$/,'')),...names.filter(n=>!atlasNames.includes(n)&&!raceNames.includes(n)&&!n.endsWith('_showroom'))])];
 // Legacy fallback sprites are still referenced by drawVehicle, and environmental art by the world renderer.
 const [art,legacy]=await Promise.all([window.TTRArt70.prepareRace(keys,onProgress),ensureGroup(required)]);
 if(!art||!legacy)return false;const decoded=await Promise.all(required.map(k=>{const im=images[k];return im?.decode?im.decode().then(()=>true,()=>false):Promise.resolve(!!im);}));return decoded.every(Boolean);
}
function prepareResultPaints(ids){return Promise.all([...new Set(ids)].filter(id=>['scatto','hotflash','tuono','turbovan','aero','volt','enduro','brezza','retrosprint','behemoth','campanella','cava','apex','interceptor','martello','metrocab','neon','polvere','tempesta','titan','lampo','roccia'].includes(id)).map(id=>loadAsset(id+'_resultPaints')));}
function ensureGarageReady(id){return ensureShowroom(id);}
function missingRace(){return modelNames.filter(k=>status[k]!=='ready');}
// v0.13.6.34: visual-only race scale, measured from the opaque footprint of each top-down sprite.
// No modifications to physics widths/lengths, track, or GLB meshes.
window.TTRArtRevision='TTRToyScaleV1-Scatto92-Tuono125-Brezza93-Volt-Neon-v100';
const spriteVisualScale=Object.freeze({"campanella":1.11,"cava":0.9917,"bottone": 1.2378859670116051, "rovente": 1.2378859670116051, "bolla": 1.2378859670116051, "trike3": 1.2378859670116051, "scheggia": 1.2378859670116051, "rossa": 1.2378859670116051,"scatto":0.6443128,"polvere":0.85129411,"enduro":0.86291893,"brezza":0.80727716,"lampo":0.83974417,"aero":0.79993688,"tuono":0.90990739,"volt":0.7892473051224944,"neon":0.7874934222222222,"roccia":0.8884409112709831,"martello":0.9270687769784174,"turbovan":0.89057659,"titan":0.78215857,"hotflash":0.71246127,"metrocab":0.84411172,"interceptor":0.85185587,"retrosprint":0.82862343,"apex":0.88283244,"tempesta":0.85185587,"behemoth":1.00673875});
const raceAspect=Object.freeze({"tuono":[1.0518499073663916,1],"titan":[1.1310891050175118,0.9564356402721607]});
const vehicleLengthRatios=Object.freeze({"scatto":0.92,"polvere":1.02,"enduro":1.05,"brezza":1.07,"lampo":1.1,"aero":1.1,"tuono":1.11,"volt":1.1,"neon":1.1,"roccia":1.15,"martello":1.2,"turbovan":1.15,"titan":1.01,"hotflash":0.92,"metrocab":1.09,"interceptor":1.1,"retrosprint":1.07,"apex":1.14,"tempesta":1.1,"behemoth":1.3,"campanella":1.4,"cava":1.27});
const has=name=>status[name]==='ready';
const draw=(ctx,name,x,y,w,h)=>{if(!has(name))return false;ctx.drawImage(images[name],x,y,w,h);return true;};
function drawVehicle(ctx,car,clock){
  if(!car||!car.profile)return false;
  if(!car.mini&&car.tableFalling>0&&(car.tableFallImpact===true||car.tableFalling<=.63))return true;
  if(!has(car.profile.id))return false;
  const art=has(car.variantSprite)?images[car.variantSprite]:images[car.profile.id];
  ctx.save();ctx.translate(car.x,car.y-(car.gardenDeckLift||0));
  const mini=car.mini;
  const size=(mini?77:70)*(spriteVisualScale[car.profile.id]??1);
  const [aspectW,aspectL]=raceAspect[car.profile.id]??[1,1];
  const total=car.jumpTotal||.72;
  const t=car.jump>0?Math.max(0,Math.min(1,1-car.jump/total)):0;
  const breakfastArc=Number.isFinite(car.breakfastAirLift);
  const lift=breakfastArc?Math.max(0,Math.min(1,car.breakfastAirLift)):(car.jump>0?Math.sin(Math.PI*t):0);
  const flip=car.elimCelebration>0&&!mini?Math.max(0,Math.min(1,1-car.elimCelebration/1.56)):0;
  const jump=lift*44+(car.elimCelebration>0?Math.sin(Math.PI*flip)*46:0);
  const slipAmt=Math.max(0,Math.min(1,(car.slip||0)/1.9));
  const wobble=slipAmt>0&&!mini?Math.sin(clock*26+car.id*1.7)*0.17*slipAmt:0;
  const rolling=!mini&&!(car.tableFalling>0)&&car.jump<=0;
  const rollSpeed=Math.min(1,Math.abs(car.speed||0)/190);
  const wheelPhase=car.wheelPhase||0;
  ctx.save();ctx.rotate(car.a+Math.PI/2);ctx.scale(aspectW,aspectL);
  // Two faint, moving tyre traces stay below the body; no fake circle under the car.
  if(rolling&&rollSpeed>.18){
    const trail=9+16*rollSpeed;
    ctx.lineWidth=1.4;ctx.strokeStyle='rgba(41,36,33,'+(0.08+rollSpeed*.13)+')';
    for(const side of [-1,1]){
      const x=side*size*.29;
      ctx.beginPath();ctx.moveTo(x,size*.28);ctx.lineTo(x+Math.sin(wheelPhase*.38+side)*.4,size*.29+trail);ctx.stroke();
    }
  }
  const bodyMeta=window.TTRArt70.meta[car.profile.id],bodyLoaded=window.TTRArt70.peek(car.variantSprite||car.profile.id);
  const shadowW=bodyLoaded?(car.physicsModern&&car.width?car.width:bodyMeta.width*.4087359325)*.51/aspectW:20,shadowL=bodyLoaded?(car.physicsModern&&car.length?car.length:bodyMeta.length*.4087359325)*.51/aspectL:32;
  ctx.fillStyle='rgba(23,16,15,.28)';ctx.beginPath();ctx.ellipse(bodyLoaded?2:4,bodyLoaded?4:9,shadowW*(1-lift*.30),shadowL*(1-lift*.30),0,0,Math.PI*2);ctx.fill();
  if(slipAmt>.14&&rolling&&rollSpeed>.35&&!mini){
    // Soft, low-opacity rear tyre haze in the 2D fallback; preserve player drift colour.
    const color=car.r45Effects?.drift?.color||'rgba(238,242,244,.85)';
    for(const side of [-1,1]){
      ctx.save();const puffAge=(clock*2.1+(side>0?.47:0))%1;ctx.translate(side*12+Math.sin(clock*11+side)*2,29+puffAge*8);ctx.scale(1.06,1.12);
      const radius=(10+slipAmt*5)*(1+puffAge*.55),smoke=ctx.createRadialGradient(0,0,1,0,0,radius);
      smoke.addColorStop(0,color);smoke.addColorStop(.52,color);smoke.addColorStop(1,'rgba(238,242,244,0)');
      ctx.globalAlpha=.55*Math.min(1,slipAmt)*Math.sin(Math.PI*puffAge);ctx.fillStyle=smoke;ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.fill();ctx.restore();
    }
  }
  ctx.restore();
  ctx.translate(0,-jump/(window.TTRCameraLab?.factor||1)-(car.gardenFloorLift||0));
  if(!mini&&car.tableFalling>0){const p=Math.max(0,Math.min(1,(1.22-car.tableFalling)/.59));ctx.translate(0,28*p*p/(window.TTRCameraLab?.factor||1));}
  ctx.rotate(car.a+Math.PI/2+wobble);
  
  if(car.elimCelebration>0&&!mini){const proj=Math.cos(flip*2*Math.PI);ctx.scale(1,(proj<0?-1:1)*Math.max(.18,Math.abs(proj)));}if(car.tableFalling>0){ctx.scale(car.tableFallImpact?.89:1,car.tableFallImpact?.89:1);}
  ctx.scale(aspectW,aspectL);
  if(breakfastArc?lift>0:lift>0.1)ctx.scale(1+lift*.13,1+lift*.13);
  if(rolling&&rollSpeed>.3){
    const bob=Math.sin(wheelPhase*2)*.32*rollSpeed;
    ctx.translate(0,bob);
  }
  window.TTRR45Markers?.capture(ctx,car);
  const bodyAngle=car.a+wobble;
  ctx.save();ctx.scale(1/aspectW,1/aspectL);ctx.rotate(-bodyAngle-Math.PI/2);const newArt=window.TTRArt70.raceBody(ctx,car,bodyAngle);ctx.restore();
  if(!newArt){const [l,w]=car.profile.id==='polvere'&&car.physicsModern===false?[1,1]:window.TTRSizing.factors(car.profile.id);ctx.drawImage(art,-size*w/2,-size*l/2,size*w,size*l);}
  // RC29: the held claw sits on the nose and follows all vehicle lift/rotation.
  // The extended cable keeps its existing renderer while an attack is active.
  if(!mini&&car.item==='claw'&&car.clawCharges>0&&!car.clawVisualActive&&!(car.claw>0)&&!car.eliminated&&!(car.boxTransit>0)){
    ctx.save();ctx.translate(0,-(newArt?shadowL:size*.43)+1);
    ctx.scale(Math.max(.78,Math.min(1.15,shadowW/18)),1);
    const clawVisual=window.TTRGameEffectsVisuals;if(clawVisual?.drawClawMount&&clawVisual?.drawClawHead){ctx.rotate(-Math.PI/2);clawVisual.drawClawMount(ctx);ctx.translate(4.05,0);ctx.scale(.59,.29);clawVisual.drawClawHead(ctx,.75);}else{
    ctx.lineJoin='round';ctx.lineCap='round';ctx.fillStyle='#ffcb48';ctx.strokeStyle='#21334a';ctx.lineWidth=1.8;
    ctx.beginPath();ctx.roundRect(-5,-6,10,9,2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#d9e3ec';ctx.strokeStyle='#21334a';ctx.lineWidth=2;
    for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(side*4,-3);ctx.lineTo(side*10,-8);ctx.lineTo(side*11,-15);ctx.lineTo(side*5,-19);ctx.lineTo(side*3,-15);ctx.lineTo(side*7,-13);ctx.lineTo(side*6,-9);ctx.lineTo(side*1,-6);ctx.closePath();ctx.fill();ctx.stroke();}
    ctx.fillStyle='#f6fafc';ctx.beginPath();ctx.arc(0,-2,2,0,Math.PI*2);ctx.fill();}ctx.restore();
  }
  // The separate tyres in a 2D sprite cannot rotate in 3D. Short glints run along
  // their visible outside edges, synchronised with speed, so stationary cars remain still.
  if(!newArt&&rolling&&rollSpeed>.07){
    ctx.fillStyle='rgba(171,209,216,'+(.13+.47*rollSpeed)+')';
    for(const side of [-1,1])for(const axle of [-1,1]){
      const x=side*size*.34,y=axle*size*.28;
      const phase=wheelPhase+(axle>0?1.3:0)+side*.45;
      ctx.save();ctx.translate(x,y);
      if(axle<0)ctx.rotate((car.steer||0)*.19);
      const tick=Math.max(1.0,size*.028),slide=Math.sin(phase)*Math.max(.8,size*.04);
      ctx.fillRect(-tick/2,slide-1.0,tick,2.1);
      ctx.restore();
    }
  }
  if(car.boost>0&&!mini&&car.r45Effects?.trail?.pattern){drawSeasonTrail(ctx,car.r45Effects.trail,clock);}else if(car.boost>0&&!mini){ctx.fillStyle=(window.TTRR29?.turboColor(car,'#21cfffce')||'#21cfffce');for(const k of [-8,8]){const effect=car.r45Effects?.trail;if(effect)ctx.fillStyle=k<0?effect.color:effect.secondary;ctx.beginPath();ctx.moveTo(k,28);ctx.lineTo(k-5,49+Math.sin(clock*27)*5);ctx.lineTo(k+5,48);ctx.fill();}}
  ctx.restore();return true;
}
const seasonRainbow=['#ff6464','#ffcb59','#a2e665','#63dfff','#bd88ff'];function seasonLine(ctx,x,y,x2,y2){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();}function seasonDot(ctx,x,y,r,fill){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);fill?ctx.fill():ctx.stroke();}function drawSeasonTrail(ctx,e,clock){if(window.TTRRewardArt?.supported(e)){ctx.save();ctx.translate(0,28);ctx.rotate(-Math.PI/2);const ok=window.TTRRewardArt.drawFrame(ctx,e,clock,-51,-11,53,23);ctx.restore();if(ok)return;}const p=e.pattern,t=clock*12;ctx.save();ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=2;for(let i=0;i<5;i++){const y=30+i*5.5+(Math.sin(t+i)*1.6),x=Math.sin(t+i*1.4)*7;ctx.globalAlpha=(1-i*.12);ctx.strokeStyle=ctx.fillStyle=i%2?e.secondary:e.color;switch(p){case 'bubbles':seasonDot(ctx,x,y,2+i*.45,false);break;case 'pixel':ctx.fillRect(x-2,y,4,4);break;case 'confetti':ctx.fillRect(x,y,2,5);break;case 'bolt':seasonLine(ctx,x-4,y,x+4,y-2);break;case 'electric':ctx.beginPath();ctx.moveTo(x-3,y-2);ctx.lineTo(x+2,y);ctx.lineTo(x-2,y+3);ctx.stroke();break;case 'cosmic':seasonDot(ctx,x,y,1.4,true);if(i%2===0)seasonLine(ctx,x-4,y,x+4,y);break;case 'gold':ctx.fillRect(x-2,y-2,4,4);seasonLine(ctx,x-4,y,x+4,y);break;case 'spark':seasonLine(ctx,x-2,y,x+2,y);seasonLine(ctx,x,y-2,x,y+2);break;case 'ice':seasonLine(ctx,x-3,y-2,x+3,y+2);seasonLine(ctx,x+3,y-2,x-3,y+2);break;case 'meteor':ctx.fillRect(x-2,y-1,4,3);seasonLine(ctx,x,y,x-5,y-5);break;case 'comet':seasonLine(ctx,x,y-5,x+2,y+2);seasonDot(ctx,x+2,y+2,1.8,true);break;case 'fire':ctx.beginPath();ctx.moveTo(x-4,y-3);ctx.lineTo(x+3,y+5);ctx.lineTo(x+4,y-3);ctx.fill();break;case 'rainbow':ctx.strokeStyle=seasonRainbow[i];seasonLine(ctx,-8,y,8,y);break;case 'aurora':seasonLine(ctx,-8,y,x+8,y+2);break;case 'vortex':ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*1.4);ctx.stroke();break;case 'smoke':seasonDot(ctx,x,y,3+i*.3,true);break;case 'comic':seasonLine(ctx,x-4,y,x+4,y);if(i%2===0)seasonLine(ctx,x,y-2,x,y+2);break;case 'music':seasonDot(ctx,x,y,1.8,true);seasonLine(ctx,x+1,y,x+1,y-5);break;case 'plasma':case 'prism':ctx.beginPath();ctx.moveTo(x,y-3);ctx.lineTo(x+4,y);ctx.lineTo(x,y+3);ctx.lineTo(x-4,y);ctx.closePath();p==='plasma'?ctx.fill():ctx.stroke();break;default:seasonLine(ctx,x-3,y,x+3,y);}}ctx.restore();}
root.TTRAssets={drawSeasonTrail,images,status,ready,get garageReady(){return garageReady();},isGarageReady,atlasLayouts,reserveModels:ttrReserve26,ensureTurntable,requestTurntable,ensureRaceReady,prepareResultPaints,ensureGarageReady,ensureGaragePack,ensureGarageAll,trimGarageAtlases,retainLowGarageAtlases,ensureMenuPoster,ensureShowroom,rewardShowroomHD,ensureRewardShowroomHD,upgradeShowroom,warmAllShowroom,releaseShowroom,showroomStats,missingRace,has,draw,drawVehicle,raceVisualScale:spriteVisualScale,raceAspect,vehicleLengthRatios};
})(typeof window==='undefined'?globalThis:window);

