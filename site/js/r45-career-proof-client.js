/* CARRIERA ONLINE R1. What you win in the Career becomes valid online, also when you race without network or before having a profile.
 * The race is the usual one on this phone. Its commands wait here until the server has replayed them (06-game-legacy/07b-career-proof). */
(()=>{'use strict';
 const C=window.TTRCareerCore,Seed=window.TTRR45ProofSeed,DB='ttr_r45_career_proofs_v1',CACHE='ttr_r45_proof_identity_v1',DEVICE='ttr_r45_device_v1';
 const STARTERS=['scatto','tuono','polvere','turbovan'],KINDS=['race','challenge','mastery'],SOON=5000,LATER=20000,REFUSED=3;
 let identity=null,certified=C.activate(C.fresh()),kept=[],current=null,working=false,again=false,timer=0,last=0,sentAt=0;
 const session=()=>{try{return localStorage.getItem(window.TTRR31Cloud.KEY);}catch{return null;}};
 const api=()=>window.TTRR31Cloud.create({url:window.TTR_R31_CONFIG?.url,store:localStorage});
 const signedIn=()=>!!identity&&identity.raw===session();
 const announce=()=>window.dispatchEvent(new Event('ttr:career-online'));

 // Who is racing. The last known profile also works without network; only a fingerprint of the session is stored with it.
 async function fingerprint(raw){
  try{const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));
   return [...new Uint8Array(bytes)].map(x=>x.toString(16).padStart(2,'0')).join('');}catch{return null;}
 }
 async function adopt(id,raw,state){
  identity={id,raw};certified=C.activate(state);const mark=await fingerprint(raw);
  if(mark)try{localStorage.setItem(CACHE,JSON.stringify({id,fingerprint:mark,certified}));}catch{}
 }
 async function profile(refresh=false){
  const raw=session();if(!raw||!api().hasSession()){identity=null;certified=C.activate(C.fresh());return null;}
  if(!refresh&&signedIn())return identity;
  if(navigator.onLine)try{
   const all=await api().call('sync/state');if(session()!==raw)return null;
   await adopt(all.profile.id,raw,all.certified.state);return identity;
  }catch{}
  if(signedIn())return identity;
  let cached=null;try{cached=JSON.parse(localStorage.getItem(CACHE)||'null');}catch{}
  if(cached?.id&&cached.fingerprint&&cached.fingerprint===await fingerprint(raw)){identity={id:cached.id,raw};certified=C.activate(cached.certified);}
  return signedIn()?identity:null;
 }
 // Before a profile exists, races belong to this phone.
 function phone(){
  let id=null;try{id=localStorage.getItem(DEVICE);if(!id){id=crypto.randomUUID();localStorage.setItem(DEVICE,id);}}catch{}return id;
 }
 const mine=x=>signedIn()?x.pilot===identity.id||!x.pilot&&x.device===phone():!x.pilot;

 function store(){return new Promise((ok,no)=>{const r=indexedDB.open(DB,1);
  r.onupgradeneeded=()=>r.result.createObjectStore('outbox',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});}
 async function disk(mode,work){
  const d=await store();
  try{return await new Promise((ok,no)=>{const t=d.transaction('outbox',mode),r=work(t.objectStore('outbox'));
   t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error||r.error);});}finally{d.close();}
 }
 // The page may lose its storage (private browsing): the race then still counts while the game stays open.
 const write=x=>disk('readwrite',s=>s.put(x)).catch(()=>{}),erase=id=>disk('readwrite',s=>s.delete(id)).catch(()=>{});
 const drop=x=>{kept=kept.filter(y=>y!==x);return erase(x.id);};
 const loaded=disk('readonly',s=>s.getAll()).then(all=>{kept=[...all.filter(x=>x.version===2||x.version===3),...kept];},()=>{});

 // The game asks for a ticket when a Career race starts: its number decides opponents and chance, the same way here and on the server.
 // "grid" is where the rotation of the opponents has got to: they are announced, and their cars loaded, before the start.
 function ticket(event,car,grid){
  if(event?.careerVersion!==2||!car||typeof crypto.randomUUID!=='function')return null;
  const id=crypto.randomUUID(),pilot=signedIn()?identity.id:null,device=pilot?null:phone();if(!pilot&&!device)return null;
  const between=(x,a,b)=>Math.max(a,Math.min(b,Math.round(x))),h=between(Math.min(innerWidth,innerHeight),200,2400);
  const view={w:between(Math.max(innerWidth,innerHeight),Math.max(400,h),Math.min(4000,h*4)),h};
  const p=window.TTRCareerCups?.parse(event.careerEvent);
  const fixedGrid=event.missionOrder===58?(p?.kind==='cup'||p?.kind==='technical'?p.tier*4:0):grid;
  return {id,seed:Seed.online(pilot||'device:'+device,{index:event.index,boss:event.boss,car},id),event,car,view,grid:fixedGrid,pilot,device};
 }
 async function trialTicket(event){
  if(event?.missionOrder!==58||event.kind!=='trial')return null;
  const t=ticket({...event,careerVersion:2,boss:false},event.car,0);if(!t)return null;
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify([event.version,event.trackId,event.car])));
  return {...t,kind:'trial',track:event.trackId,version:event.version,seed:new DataView(bytes).getUint32(0,true),event};
 }
 async function finish58({ticket:t,runs},receipt){
  if(!t?.event||t.event.missionOrder!==58||!Array.isArray(runs)||!runs.length){announce();return;}
  if(kept.some(x=>x.id===t.id))return;
  const entry=current={id:t.id,version:3,pilot:t.pilot,device:t.device,index:t.event.index,boss:t.event.boss===true,car:t.car,
   view:t.view,grid:t.grid,careerEvent:t.event.careerEvent,retryLeg:t.event.retryLeg===true,medals:receipt?.record?.r58NewMedals||[],final:t.event.boss===true&&receipt?.record?.place===1,
   runs,state:'pending',created:Date.now()};
  kept.push(entry);await write(entry);announce();return sync(true);
 }
 // Every medal this race is worth, whatever was already won.
 function worth(event,record){
  const others=C.fresh();for(let i=0;i<12;i++)if(i!==event.index)for(const k of KINDS)others.medals[i+':'+k]=true;
  if(event.missionOrder===56){for(const k of KINDS.slice(0,KINDS.indexOf(event.mission)))others.medals[event.index+':'+k]=true;}
  const out=C.applyResult(others,event.missionOrder===56?{...record,missionOrder:56,mission:event.mission}:record);return out.accepted?{medals:[...out.newMedals],final:out.state.finalWon}:{medals:[],final:false};
 }
 async function finished({ticket:t,runs,ticks,marks},record){
  if(t.event.missionOrder===58)return finish58({ticket:t,runs},{record});
  const {medals,final}=worth(t.event,record),{index,boss}=t.event;
  const fresh=medals.some(k=>!certified.medals[k])||final&&!certified.finalWon;
  current=null;if(!fresh||!runs?.length){announce();return sync(true);}
  const same=x=>x.state==='pending'&&x.pilot===t.pilot&&x.index===index&&x.boss===boss&&x.scene===t.scene&&x.mission===t.event.mission&&(x.car===t.car||STARTERS.includes(x.car));
  current=kept.find(x=>same(x)&&medals.every(k=>x.medals.includes(k))&&(x.final||!final));
  if(!current){
   const entry=current={id:t.id,version:2,pilot:t.pilot,device:t.device,index,boss,car:t.car,view:t.view,grid:t.grid,...(t.scene?{scene:t.scene}:{}),...(t.event.missionOrder===56?{missionOrder:56,mission:t.event.mission}:{}),medals,final,runs,ticks,marks,
    state:'pending',created:Date.now()};
   kept.push(entry);await write(entry);
  }
  announce();return sync(true);
 }

 const garage=()=>[...STARTERS,...C.earned(certified)];
 const proofGarage=x=>[C.R39_CAREER_SCENE,C.R40_CAREER_SCENE,C.R41_CAREER_SCENE,C.R42_CAREER_SCENE,C.R43_CAREER_SCENE,C.R44_CAREER_SCENE,C.R45_CAREER_SCENE,C.R46_CAREER_SCENE,C.R51_CAREER_SCENE].includes(x.scene)?window.TTR_R39_ROSTER===true?garage():[]:[...STARTERS,...C.legacyProofEarned(certified)];
 // What the server would refuse for now stays here, without asking: earlier medals first, and only cars already valid online.
 function ready(x){if(x.version===3)return true;const e=x.missionOrder===56?C.missionEvent(certified,x.index,x.boss,x.mission):C.event(certified,x.index,x.boss);return !!e&&(e.forcedCar?x.car===e.forcedCar:proofGarage(x).includes(x.car));}
 const next=tried=>kept.filter(x=>x.state==='pending'&&!tried.has(x)&&mine(x)&&ready(x))
  .sort((a,b)=>a.version-b.version||(a.version===3?a.created-b.created:a.boss-b.boss||Math.floor(a.index/4)-Math.floor(b.index/4)||a.created-b.created))[0];
 async function sync(force=false){
  if(working){again=again||force;return;}
  if(!navigator.onLine||!force&&(document.hidden||window.TTRRacing?.()||Date.now()-last<3000)){plan();return;}
  working=true;last=Date.now();
  try{
   await loaded;const p=await profile(),tried=new Set();
   for(let x=p&&next(tried);x&&session()===p.raw;x=next(tried)){
    tried.add(x);const cloud=api();let r=await cloud.call('career/proof/status',{id:x.id});
    if(r.status==='missing'){sentAt=Date.now();r=await cloud.call('career/proof/submit',x.version===3?{version:3,id:x.id,careerEvent:x.careerEvent,retryLeg:x.retryLeg,car:x.car,view:x.view,grid:x.grid,device:x.device,trace:x.runs}:{version:2,id:x.id,index:x.index,boss:x.boss,car:x.car,
     view:x.view,grid:x.grid,device:x.device,...(x.scene?{scene:x.scene}:{}),...(x.missionOrder===56?{missionOrder:56,mission:x.mission}:{}),trace:x.runs});}
    if(session()!==p.raw)break;
    if(r.state)await adopt(p.id,p.raw,r.state);
    if(['verified','already_certified'].includes(r.status)){x.state='online';await drop(x);}
    else if(['rejected','failed','other_pilot'].includes(r.status))await refuse(x,r.status);
    else if(r.status!=='prerequisite')break; // Waiting for its turn: ask again in a moment.
   }
  }catch{/* No connection now: the races stay here. */}
  finally{working=false;announce();plan();if(again){again=false;sync(true);}}
 }
 function plan(){
  clearTimeout(timer);if(!navigator.onLine||document.hidden||!signedIn()||!next(new Set()))return;
  timer=setTimeout(()=>sync(),Date.now()-sentAt<60000?SOON:LATER);
 }
 // A refused race is worth nothing, but its data can explain why: the last ones travel with the exported reports.
 async function refuse(x,state){
  x.state=state;await write(x);const old=kept.filter(y=>y.state!=='pending').sort((a,b)=>b.created-a.created).slice(REFUSED);
  for(const y of old)await drop(y);
 }
 async function refresh(){if(document.hidden||window.TTRRacing?.())return;await loaded;await profile(true);announce();await sync(true);}

 const waiting=()=>kept.filter(x=>x.state==='pending'&&mine(x));
 function medal(key){return certified.medals[key]?'online':waiting().some(x=>x.medals.includes(key))?'pending':null;}
 function status(){
  return {account:signedIn(),certified,cars:garage(),pending:waiting().length,refused:kept.filter(x=>x.state!=='pending'&&mine(x)).length};
 }
 // The race just finished: kept, online or refused; null when it had nothing new to bring.
 const latest=()=>current&&{state:current.state==='pending'?'kept':current.state==='online'?'online':'refused',ready:ready(current)};
 function report(){
  const s=status(),brief=({id,index,boss,car,ticks,state,created,medals})=>({id,index,boss,car,ticks,state,created,medals});
  return {account:s.account,medals:Object.keys(certified.medals).length,cars:s.cars.length,waiting:waiting().map(brief),
   refused:kept.filter(x=>x.state!=='pending'&&mine(x)).map(({pilot,device,...x})=>x)};
 }
 window.addEventListener('online',()=>refresh());window.addEventListener('focus',()=>sync());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});
 window.addEventListener('ttr:r45-account-ready',()=>refresh());
 window.TTRR45CareerProofs=Object.freeze({ticket,trialTicket,finish58,finished,sync,refresh,returned:()=>refresh(),status,medal,latest,report});
 refresh();
})();
