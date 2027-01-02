/* Career Edition — one landscape screen per step, persistent reward queue. */
(()=>{'use strict';
 const C=window.TTRCareerCore,roster=window.TTRVehicleRoster||[], $=id=>document.getElementById(id),root=$('careerScreen'),missionsScreen=$('careerMissionsScreen');
 if(!C||!roster.length||!root)return;
 const Cups=window.TTRCareerCups,CupUI=window.TTRCareerCupUI,r58=!!Cups&&!!CupUI&&window.TTR_R39_ROSTER===true;let selection=null,tierTab='cup',masteryNote='',masteryBusy=false;
 let activeView=null,state,storageOK=true,view='home',tier=0,track=0,boss=false,chosen='scatto',selectedMission='race',activeEvent=null,raf=0,rewardToken=0;
 try{state=C.activate(JSON.parse(localStorage.getItem(C.STORAGE_KEY)||'null'));}catch(_){state=C.activate(C.fresh());storageOK=false;}
 if(r58)state=Cups.state58(state);
 const byId=Object.fromEntries(roster.map(v=>[v.id,v])),initial=['scatto','tuono','polvere','turbovan'],sound=window.TTRSound;
 const localMission=t=>C.missionText(t,window.TTRI18N.getLang?.());
 const missionName=k=>localMission(({race:'VITTORIA',challenge:'SFIDA',mastery:'MAESTRIA',final:'DUELLO FINALE'})[k]);
 const nextMission=i=>C.defaultMission(state,i,false);
 const missionPrize=(i,k)=>C.missionRewards[i+':'+k];
 const selectDefault=()=>selectedMission=C.defaultMission(state,track,boss);
 const selectedEvent=()=>r58?(selection?Cups.event(state,selection.id,selection.retry,chosen):null):C.missionEvent(state,track,boss,selectedMission);
 const name=id=>byId[id]?.name||id,owned=()=>r58?Cups.owned(state):[...initial,...C.earned(state)],available=()=>roster.filter(v=>v.status==='playable'&&owned().includes(v.id)&&(!boss||v.id!=='neon'));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function save(){try{localStorage.setItem(C.STORAGE_KEY,JSON.stringify(state));storageOK=true;}catch(_){storageOK=false;}}
 const count=i=>Object.keys(state.medals).filter(k=>Math.floor(Number(k.split(':')[0])/4)===i).length;
 const total=()=>C.medalCount(state);
 const medalRow=i=>['race','challenge','mastery'].map((m,n)=>`<span class="c19-medal ${state.medals[i+':'+m]?'earned':''}" data-kind="${m}" title="${m}">${icon('medal')}<span>${['R','C','M'][n]}</span></span>`).join('');
 const questText=s=>s.split(' · ').map(x=>{const m=x.match(/^Raggiungi (\d+) medaglie$/);return m?window.TTRI18N.ui('Raggiungi {n} medaglie').replace('{n}',m[1]):localMission(window.TTRI18N.ui(x));}).join(' · ');
 const art={
 trophy:'<path d="M8 3h8v6c0 3-2 5-4 5s-4-2-4-5zM8 5H4v2c0 3 2 4 5 4M16 5h4v2c0 3-2 4-5 4M12 14v4m-4 3h8m-7-3h6v3"/>',
 shield:'<path d="M12 3 20 6v7c0 4-4 7-8 9-4-2-8-5-8-9V6zM8 11l3 3 5-6"/>',
 crown:'<path d="M3 7l5 4 4-7 4 7 5-4-2 12H5zM5 22h14"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
 medal:'<path d="m6 2 4 7m8-7-4 7M7 2h3l2 4 2-4h3"/><circle cx="12" cy="15" r="6"/><path d="m12 11 1.2 2.5 2.8.4-2 2 .5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-2 2.8-.4z" fill="currentColor" stroke="none"/>',
 car:'<path d="M4 10l2-5h12l2 5M3 10h18v8H3zM6 18v3m12-3v3M6 14h3m6 0h3"/>',
 neon:'<path d="M13 2 4 14h7l-1 8 10-13h-7z" fill="currentColor" stroke="none"/>',
 check:'<path d="m5 12 4 4L19 6"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 3 4 15 0 18M12 3c-4 3-4 15 0 18"/>',
 pending:'<circle cx="12" cy="12" r="7"/>',next:'<path d="m9 5 7 7-7 7"/>'};
 const icon=(id,cls='')=>`<svg class="c19-icon ${cls}" data-icon="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${art[id]}</svg>`;
 // CARRIERA ONLINE R1: what the server has already replayed is marked with the globe; the rest is still good on this phone.
 const online=()=>window.TTRR45CareerProofs?.status(),onlineMedal=k=>window.TTRR45CareerProofs?.medal(k);
 const say=(s,v={})=>Object.entries(v).reduce((t,[k,x])=>t.replace('{'+k+'}',x),window.TTRI18N.ui(s));
 function savedLine(){
  if(!storageOK)return say('Attenzione: memoria locale non disponibile');
  const s=online();if(!s?.account)return say(s?.pending?'Serve il Profilo Pilota per portare online le gare vinte':'Progressi salvati sul dispositivo');
  const line=say('Online: {n}/36 medaglie · {c}/20 auto',{n:C.medalCount(s.certified),c:s.cars.length});
  return s.pending?line+' · '+say('{n} in attesa',{n:s.pending}):line;
 }
 function onlineNote(e){
  const s=online();if(!s)return '';if(r58)return s.account?(s.pending?say('{n} in attesa',{n:s.pending}):say('Online: {n}/36 medaglie · {c}/20 auto',{n:C.medalCount(s.certified),c:s.cars.length})):say('Con il Profilo Pilota quello che vinci da ora varrà anche online.');if(!s.account)return say('Con il Profilo Pilota quello che vinci da ora varrà anche online.');
  const keys=e.boss?[]:[e.mission||'race'].map(k=>e.index+':'+k),won=keys.filter(k=>state.medals[k]);
  const need=C.event(s.certified,e.index,e.boss)?0:e.boss?30:C.tiers[Math.floor(e.index/4)].medals,waiting=keys.some(k=>onlineMedal(k)==='pending');
  if(waiting&&need)return say('Gara salvata: varrà online quando avrai {n} medaglie valide.',{n:need});
  if(waiting)return say(navigator.onLine?'Gara inviata: il server la sta controllando.':'Gara salvata: si invia da sola quando torna la rete.');
  if(e.boss?s.certified.finalWon:won.length>0&&won.every(k=>s.certified.medals[k]))return say('Quello che hai vinto qui vale già online.');
  if(need)return say('Per l’online servono prima {n} medaglie valide: ne hai {m}.',{n:need,m:C.medalCount(s.certified)});
  if(!e.forcedCar&&!s.cars.includes(chosen))return say('Con quest’auto la gara resta sul telefono: per l’online scegline una con il mondo.');
  return say(won.length||e.boss&&state.finalWon?'Vinta solo su questo telefono: rivincila per portarla online.'
   :'Quello che vinci qui vale anche online, pure se giochi senza rete.');
 }
 // Under the results: the race just finished, followed until the server has answered.
 function raceLine(){
  const last=window.TTRR45CareerProofs?.latest();if(!last)return '';
  if(last.state==='online')return say('Valida anche online');if(last.state==='refused')return say('Online: gara non convalidata');
  if(!online().account)return say('Online: serve il Profilo Pilota');if(!last.ready)return say('Online: varrà con più medaglie valide');
  return say(navigator.onLine?'Online: controllo in corso…':'Online: parte quando torna la rete');
 }
 function refreshOnline(){
  const line=root.querySelector('.c19-save'),note=root.querySelector('[data-online-note]'),race=document.querySelector('[data-career-race]');
  if(line)line.textContent=savedLine();if(note&&activeView)note.textContent=onlineNote(activeView);
  if(race){race.textContent=raceLine();race.dataset.state=window.TTRR45CareerProofs?.latest()?.state||'';}
 }
 window.addEventListener('ttr:career-online',refreshOnline);
 const title=(t,sub='')=>`<header class="c19-head"><button class="c19-back" data-action="back" aria-label="${esc(window.TTRI18N.ui("INDIETRO"))}">${esc(window.TTRI18N.ui("INDIETRO"))}</button><div><small>${esc(sub||window.TTRI18N.ui("TINY TRACK RIVALS · CARRIERA"))}</small><h2>${esc(t)}</h2></div><div class="c19-totals"><strong>${icon('medal')} ${total()}/36</strong><small>${icon('car')} ${owned().length}/20</small></div></header>`;
 const button=(action,text,extra='')=>`<button type="button" data-action="${action}" ${extra}>${esc(text)}</button>`;
 const thumb=id=>`<img class="rc25-car-thumb" src="assets/showroom-r15i/${esc(id)}.png?v=r15i" alt="" decoding="sync" aria-hidden="true">`;
 let missionPage=0;
 const missionWords=()=>({it:["SBLOCCHI SPECIALI","PAGINA","Precedente","Successiva"],en:["SPECIAL UNLOCKS","PAGE","Previous","Next"],es:["DESBLOQUEOS ESPECIALES","PÁGINA","Anterior","Siguiente"],de:["SPEZIELLE FREISCHALTUNGEN","SEITE","Zurück","Weiter"],fr:["DÉBLOCAGES SPÉCIAUX","PAGE","Précédente","Suivante"],pt:["DESBLOQUEIOS ESPECIAIS","PÁGINA","Anterior","Seguinte"]})[window.TTRI18N.getLang?.()||"it"]||["SPECIAL UNLOCKS","PAGE","Previous","Next"];
 const theme=()=>sound?.music(view==='stats'?'menuCalm':view==='home'?'careerHome':view==='event'&&boss?'careerBossPrep':['careerRookie','careerPro','careerMaster'][tier]);
 function chooseVehicle(){const e=selectedEvent(),v=r58?(e?.boss?roster.filter(x=>x.status==='playable'&&x.id!=='neon'&&(owned().includes(x.id)||x.id==='volt')):roster.filter(x=>x.id===e?.car&&x.status==='playable')):e?.forcedCar?roster.filter(x=>x.id===e.forcedCar&&x.status==='playable'):available();if(!v.some(x=>x.id===chosen))chosen=v[0]?.id||'scatto';return v;}
 function render(){
  const m=total();let body='';root.classList.add('c19');missionsScreen.hidden=true;
  if(r58&&['home','tier','event','missions','masteryRewards','legend'].includes(view)){body=CupUI.render({state,view,tier,tab:tierTab,selection,chosen,title,button,icon,esc,medalRow,name,thumb,masteryNote});if(view==='event')activeView=selectedEvent();}
  else if(view==='home'){
   body=title(window.TTRI18N.ui("CARRIERA"))+`<div class="c19-tiers">${C.tiers.map((t,i)=>`<button class="c19-tier t${i}" data-action="tier:${i}" ${m<t.medals?'disabled':''}><span class="c19-trophy">${icon(['trophy','shield','crown'][i])}${m<t.medals?icon('lock','c19-tier-lock'):''}</span><b>${t.name.toUpperCase()}</b><small>${t.racers} ${window.TTRI18N.ui("concorrenti")} · ${count(i)}/12 ${window.TTRI18N.ui("medaglie")}</small><span class="c19-progress"><i style="width:${100*count(i)/12}%"></i></span><em>${m<t.medals?'Richiede '+t.medals+' medaglie':window.TTRI18N.ui("ENTRA")}</em></button>`).join('')}</div><button class="c19-boss" data-action="boss" ${m<30?'disabled':''}><span class="c19-boss-icon">${icon('neon')}</span><span><b>NEON CHALLENGE</b><small>${state.finalWon?window.TTRI18N.ui("Sfida vinta · Neon EV sbloccata"):m<30?'Richiede 30 medaglie · '+m+'/30':'Lab Finale · Duello 1 contro 1'}</small></span><strong>${icon(m<30?'lock':'next')}</strong></button><footer class="c19-foot">${button('continue',window.TTRI18N.ui("CONTINUA"))}${button('collection',window.TTRI18N.ui("COLLEZIONE"))}${button('missions',window.TTRI18N.ui("MISSIONI"))}${button('stats',window.TTRI18N.ui("STATISTICHE"))}</footer>`;
  }else if(view==='tier'){
   const t=C.tiers[tier];body=title(t.name.toUpperCase(),`${t.racers} ${window.TTRI18N.ui("concorrenti")} · ${count(tier)}/12 ${window.TTRI18N.ui("medaglie")}`)+`<div class="c19-tracks">${Array.from({length:4},(_,j)=>{const i=tier*4+j;return `<button class="c19-track" data-action="track:${i}"><canvas width="200" height="104" data-track="${i}" aria-hidden="true"></canvas><span class="c19-track-name"><small>${String(i+1).padStart(2,'0')}</small> ${esc(C.trackNames[i])}</span><span class="c19-medals">${medalRow(i)}</span><small>${['race','challenge','mastery'].every(k=>state.medals[i+':'+k])?icon('check')+' '+esc(localMission('COMPLETATO')):esc(missionName(nextMission(i)))+(missionPrize(i,nextMission(i))?' · '+esc(name(missionPrize(i,nextMission(i)))):'')}</small></button>`;}).join('')}</div><footer class="c19-foot">${button('collection',window.TTRI18N.ui("COLLEZIONE"))}</footer>`;
  }else if(view==='event'){
   const e=selectedEvent(),cars=chooseVehicle(),worldwide=online()?.cars.includes(chosen);activeView=e;body=title(boss?'NEON CHALLENGE':C.trackNames[track],boss?'FINAL BOSS · LAB FINALE':C.tiers[tier].name.toUpperCase())+`<div class="c19-event"><div class="c19-event-map"><canvas width="330" height="180" data-track="${track}" aria-label="Minimappa del circuito"></canvas><b>${e.racers} ${window.TTRI18N.ui("concorrenti")} · ${e.eventMode==='elimination'?`Eliminazione · ${e.goal} punti`:'3 giri'}${e.forcedCar?' · Monomarca':''}</b><small>${esc(missionName(boss?'final':selectedMission))}${boss||missionPrize(track,selectedMission)?' · '+esc(window.TTRI18N.ui('Premio:'))+' '+esc(name(boss?'neon':missionPrize(track,selectedMission))):''}</small></div><div class="c19-objectives">${boss?`<div class="c19-objective boss"><b>${icon('neon')} ${window.TTRI18N.ui("DUELLO FINALE")}</b><span>${window.TTRI18N.ui("Batti Neon EV: primo a 5 punti. Nessuna altra CPU. La vittoria sblocca Neon EV.")}</span></div>`:C.quests(state,window.TTRCareerMissionScene?.()).filter(q=>q.id.startsWith(track+':')).map((q,i)=>`<button type="button" class="c19-objective r56-objective ${q.progress?'done':''} ${selectedMission===q.id.split(':')[1]?'selected':''}" data-action="mission:${q.id.split(':')[1]}" aria-pressed="${selectedMission===q.id.split(':')[1]}" ${q.available?'':'disabled'}><b>${esc(missionName(q.id.split(':')[1]))} ${q.progress?icon('check'):q.available?'':icon('lock')}</b><span>${esc(questText(q.title.split(' · ').slice(1).join(' · ')))}</span>${q.car?'<small>'+esc(window.TTRI18N.ui('Premio:'))+' '+esc(name(q.car))+'</small>':''}</button>`).join('')}${online()?`<div class="c19-online"><b>${icon('globe')} ONLINE</b><span role="status" data-online-note>${esc(onlineNote(e))}</span></div>`:''}</div></div><footer class="c19-foot"><div class="c19-picker">${button('prevCar','‹','aria-label="Auto precedente"')}<div class="rc25-picker-center">${thumb(chosen)}<span><small>${window.TTRI18N.ui("VETTURA")}</small><b>${esc(name(chosen))}${worldwide?' '+icon('globe'):''}</b></span></div>${button('nextCar','›','aria-label="Auto successiva"')}</div>${button('start',window.TTRI18N.ui("AVVIA GARA"),'class="primary"')}</footer>`;
  }else if(view==='collection'){
   body=title(window.TTRI18N.ui("COLLEZIONE"))+`<div class="c19-collection">${roster.filter(v=>v.status==='playable'&&(initial.includes(v.id)||C.winsFor().includes(v.id)||C.thresholds.some(t=>t.car===v.id)||v.id==='neon')).map(v=>`<button data-action="car:${esc(v.id)}" ${owned().includes(v.id)?'':'disabled'}>${thumb(v.id)}<span class="rc25-car-name">${esc(v.name)}</span><span class="rc25-car-state">${icon(!owned().includes(v.id)?'lock':online()?.cars.includes(v.id)?'globe':'check')}</span></button>`).join('')}</div><footer class="c19-foot"></footer>`;
  }else if(view==='car'){
   body=title(name(chosen),window.TTRI18N.ui("COLLEZIONE · VETTURA SBLOCCATA"))+`<div class="c19-preview"><canvas id="c19CollectionCanvas" width="600" height="300"></canvas><p id="c19CollectionStatus" role="status">${window.TTRI18N.ui("Caricamento modellino…")}</p></div><footer class="c19-foot"></footer>`;
  }else if(view==='stats'){
   body=title(window.TTRI18N.ui("STATISTICHE"))+`<div class="c19-stats"><div><span class="rc25-stat-icon">${icon('pending')}</span><b>${state.finishes}</b>${window.TTRI18N.ui("GARE CONCLUSE")}</div><div><span class="rc25-stat-icon">${icon('trophy')}</span><b>${state.wins}</b>${window.TTRI18N.ui("VITTORIE")}</div><div><span class="rc25-stat-icon">${icon('shield')}</span><b>${state.podiums}</b>${window.TTRI18N.ui("PODI")}</div><div><span class="rc25-stat-icon">${icon('medal')}</span><b>${total()}/36</b>${window.TTRI18N.ui("MEDAGLIE")}</div><div><span class="rc25-stat-icon">${icon('car')}</span><b>${owned().length}/20</b>${window.TTRI18N.ui("AUTO")}</div><div><span class="rc25-stat-icon">${icon('neon')}</span><b>${state.finalWon?icon('check'):'—'}</b>NEON CHALLENGE</div></div><footer class="c19-foot"></footer>`;
  }else{
   const mw=missionWords(),all=C.quests(state,window.TTRCareerMissionScene?.()),items=all.filter(q=>missionPage<12?q.id.startsWith(missionPage+':'):!/^\d+:/.test(q.id)),heading=missionPage<12?C.trackNames[missionPage]:mw[0];
   body=title(window.TTRI18N.ui("MISSIONI"),heading)+`<div class="c19-mission-list rc25-mission-pages" data-page="${missionPage}" style="--mission-rows:${items.length}">${items.map(q=>`<article data-mission="${esc(q.id)}" class="${q.progress>=q.target?'done':''}"><b>${missionPage<12?`<span class="rc25-mission-type">${icon(q.progress>=q.target?'check':q.available?'pending':'lock')} ${esc(missionName(q.id.split(':')[1]))}</span><span class="rc39ui-mission-copy">${esc(questText(q.title.split(' · ').slice(1).join(' · ')))}</span>`:`${icon(q.progress>=q.target?'check':q.available?'pending':'lock')} ${esc(questText(q.title))}`}</b><div class="rc25-mission-reward ${q.car&&!owned().includes(q.car)?'locked':''}">${q.car?thumb(q.car):''}<small>${q.progress}/${q.target}${q.car?' · '+esc(name(q.car)):''}</small></div></article>`).join('')}</div><footer class="c19-foot rc25-mission-nav">${button('missionPrev','‹',`aria-label="${esc(mw[2])}" ${missionPage===0?'disabled':''}`)}<span aria-live="polite">${esc(mw[1])} ${missionPage+1}/13</span>${button('missionNext','›',`aria-label="${esc(mw[3])}" ${missionPage===12?'disabled':''}`)}</footer>`;
  }
  root.innerHTML=`<div class="c19-panel">${body}<div class="c19-save" role="status">${esc(savedLine())}</div><button hidden id="careerAllMissions" data-action="missions">Missioni</button></div>`;
  root.querySelectorAll('canvas[data-track]').forEach(c=>window.TTRCareerPreview?.(c,Number(c.dataset.track)));
  cancelAnimationFrame(raf);if(view==='car')paintCar($('c19CollectionCanvas'),chosen,$('c19CollectionStatus'),()=>!root.hidden&&view==='car');theme();
 }
 function navigate(v){if(!r58&&v==='event'&&view!=='event')selectDefault();if(v==='missions'&&view!=='missions')missionPage=0;view=v;render();}
 function open(){ $('screen').hidden=true;$('screen').style.display='none';$('garageScreen').hidden=true;$('languageScreen').hidden=true;root.hidden=false;view='home';if(r58){activeEvent=null;save();}render();window.TTRR45CareerProofs?.refresh();if(state.pendingUnlocks.length)showRewards(); }
 function close(){cancelAnimationFrame(raf);root.hidden=true;missionsScreen.hidden=true;window.dispatchEvent(new CustomEvent('ttr:career-close'));}
 let starting58=false;
 async function start(){if(starting58)return;const e=selectedEvent(),v=chooseVehicle().find(v=>v.id===chosen);if(!e||!v)return;activeEvent=e;
 if(r58&&e.kind==='trial'){starting58=true;try{const ticket=await window.TTRR45CareerProofs?.trialTicket(e);if(!ticket||!window.TTRR58StartTrial?.(ticket))throw Error('Trial unavailable');}catch{activeEvent=null;render();}finally{starting58=false;}return;}
 window.dispatchEvent(new CustomEvent('ttr:career-start',{detail:{carId:v.id,vehicleIndex:window.TTRCore.profiles.findIndex(p=>p.id===v.id),trackIndex:e.index,boss:e.boss}}));}
 function back(){if(view==='home')close();else if(view==='event'&&r58&&Cups.parse(selection?.id)?.legend)navigate('legend');else if(view==='event'&&!boss)navigate('tier');else if(view==='car')navigate('collection');else navigate('home');}
 function select58(id,retry=false){if(!Cups.available(state,id,retry))return;const p=Cups.parse(id);selection={id,retry};tier=p.tier;track=p.index;boss=p.kind==='final';chosen=boss?(owned().includes('volt')?'volt':'volt'):p.car||Cups.cars[p.index];navigate('event');}
 async function equipMastery(id){
  if(masteryBusy)return;const M=window.TTRMasteryRewards,R=window.TTRR45RewardCatalog,item=R.byId(id);
  if(!item?.career||!M.earned(state).includes(id))return;
  const previous=M.choices(state)[item.kind],removing=previous===id;
  if(!M.select(state,id))return;
  masteryNote=removing?CupUI.w('remove'):CupUI.w('equipped');render();
  // Local choice never authorizes multiplayer cosmetic ownership. Only authenticated server profile may equip it online.
  const a=window.TTRR31Cloud?.create({url:window.TTR_R31_CONFIG?.url,store:localStorage});
  if(!a?.hasSession()||navigator.onLine===false)return;
  masteryBusy=true;try{
   const p=await a.call('profile');
   if(removing&&p.cosmetic?.effects?.[item.kind]!==id)return;
   if(!removing&&!p.rewards.includes(id)){masteryNote=CupUI.w('device');return;}
   const next=await a.call('rewards/equip',{kind:item.kind,id:removing?null:id});
   window.TTRR37Livery?.accept(next);masteryNote=CupUI.w('online');
  }catch{masteryNote=CupUI.w('device');}finally{masteryBusy=false;if(view==='masteryRewards'&&!root.hidden)render();}
 }
 function action(a){if(r58){
  if(a==='legend'&&state.finalWon)return navigate('legend');
  if(a==='masteryRewards'){masteryNote='';return navigate('masteryRewards');}
  if(a.startsWith('masteryEquip:'))return void equipMastery(a.split(':')[1]);

  if(a.startsWith('r58tab:')){tierTab=a.split(':')[1];return render();}
  if(a.startsWith('r58event:')){const [,id,kind]=a.split(':');return select58(id,kind==='retry');}
  if(a==='continue'){const n=Cups.next(state);if(n)return select58(n.id,n.retry);if(state.finalWon)return navigate(window.TTRLegendRules.complete(state)?'masteryRewards':'legend');return;}
  if(a==='boss')return select58('final');
  if(a.startsWith('tier:')){const i=Number(a.split(':')[1]);if(i>=0&&i<3&&Cups.cupOpen(state,i)){tier=i;tierTab='cup';navigate('tier');}return;}
 }
 if(a.startsWith('mission:')){const k=a.split(':')[1];if(C.missionEvent(state,track,boss,k)){selectedMission=k;render();}return;}if(a==='missionPrev'||a==='missionNext'){missionPage=Math.max(0,Math.min(12,missionPage+(a==='missionNext'?1:-1)));return render();}if(a==='back')return back();if(a==='continue'){const i=C.trackNames.findIndex((_,i)=>C.event(state,i)&&['race','challenge','mastery'].some(m=>!state.medals[i+':'+m]));if(i<0){if(total()>=30&&!state.finalWon){boss=true;track=11;tier=2;return navigate('event');}return;}track=i;tier=Math.floor(i/4);boss=false;return navigate('event');}if(a.startsWith('tier:')){tier=Number(a.split(':')[1]);if(total()>=C.tiers[tier].medals)navigate('tier');return;}if(a.startsWith('track:')){track=Number(a.split(':')[1]);boss=false;tier=Math.floor(track/4);if(C.event(state,track))navigate('event');return;}if(a==='boss'){if(total()>=30){boss=true;track=11;tier=2;navigate('event');}return;}if(a==='start')return start();if(a==='prevCar'||a==='nextCar'){const v=chooseVehicle(),i=v.findIndex(v=>v.id===chosen);chosen=v[(i+(a==='nextCar'?1:-1)+v.length)%v.length].id;return render();}if(a.startsWith('car:')){const id=a.split(':')[1];if(owned().includes(id)){chosen=id;navigate('car');}return;}if(['collection','missions','stats'].includes(a))navigate(a);}
 root.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;sound?.sfx('select');action(b.dataset.action);});
 function recordResult(rec){
  if(activeEvent?.missionOrder===58){
   const e=activeEvent,out=Cups.award(state,e.careerEvent,e.retryLeg,e.car,{record:rec,order:rec.r58Order});
   if(out.accepted){out.newRewards=rec.r58NewRewards=window.TTRMasteryRewards.earned(out.state).filter(id=>!window.TTRMasteryRewards.earned(state).includes(id));rec.r58NewMedals=out.newMedals;rec.r57MissionOutcome=out.success?'passed':'failed';state=out.state;save();}return out;
  }
  const modern=activeEvent?.missionOrder===56,mission=activeEvent?.mission;
  const out=C.applyResult(state,modern?{...rec,missionOrder:56,mission}:rec);
  // Mark the measured attempt, not prior ownership. This field is local diagnostic evidence only.
  if(modern&&out.accepted)rec.r57MissionOutcome=C.missionSatisfied(rec,mission)?'passed':'failed';
  if(out.accepted){state=out.state;save();}return out;
 }
 function recordTrialResult(receipt){if(!r58||activeEvent?.kind!=='trial')return null;const e=activeEvent,out=Cups.award(state,e.careerEvent,false,e.car,receipt);if(out.accepted){out.newRewards=window.TTRMasteryRewards.earned(out.state).filter(id=>!window.TTRMasteryRewards.earned(state).includes(id));state=out.state;save();}return out;}
 async function paintCar(canvas,id,status,valid){
  const token=++rewardToken,asset=window.TTRAssets,isReward=canvas.classList.contains('ttr-reward-preview-r13');
  const current=()=>token===rewardToken&&valid(),idx=window.TTRCore.profiles.findIndex(p=>p.id===id);
  if(idx<0)return;let ok=false;
  async function load(){try{return await (isReward?asset.ensureRewardShowroomHD(id):asset.ensureShowroom(id));}catch(_){return false;}}
  ok=await load();if(!current())return;
  if(!ok){status.textContent=isReward?window.TTRI18N.ui("Caricamento modellino…")+' (HD)':'Modellino non disponibile. La ricompensa resta salvata.';return;}
  status.textContent='';canvas.dataset.previewKind=isReward?'hd-atlas':'showroom';sound?.sfx(id==='neon'?'careerNeonUnlock':'careerUnlock');
  const start=performance.now(),reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||window.TTRR29Core?.load(localStorage)?.animation===false;
  async function reloadHD(){if(!current())return;status.textContent=window.TTRI18N.ui("Caricamento modellino…")+' (HD)';
   if(!await load()||!current())return;status.textContent='';frame(performance.now());
  }
  function frame(now){if(!current())return;
   // If a concurrent gallery load trims the full atlas, wait for that exact
   // asset again. Never paint the 80×60 preview or a flat race/menu poster.
   if(isReward&&!asset.rewardShowroomHD(id)){void reloadHD();return;}
   const elapsed=(now-start)/1000,light=reduced?1:Math.max(0,Math.min(1,(elapsed-.65)/.55)),smooth=light*light*(3-2*light);
   canvas.dataset.revealLight=String(smooth);
   window.TTRVehicleVisuals.drawShowroom(canvas,idx,'garage',reduced?0:Math.max(0,elapsed-1.4),0,window.TTRCore.profiles);
   if(!reduced)raf=requestAnimationFrame(frame);
  }frame(start);
 }
 function showRewards(){const id=state.pendingUnlocks[0];if(!id||$('c19Reward'))return false;cancelAnimationFrame(raf);const node=document.createElement('section');node.id='c19Reward';node.className='c19-reward'+(id==='neon'?' neon':'');node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.innerHTML=`<div class="c19-reward-card"><small>${id==='neon'?window.TTRI18N.ui("CARRIERA · BOSS SCONFITTO"):window.TTRI18N.ui("RICOMPENSA CARRIERA")}</small><h2>${window.TTRI18N.ui("NUOVA AUTO SBLOCCATA!")}</h2><canvas class="ttr-reward-preview-r13" width="620" height="300" aria-label="Rotazione della nuova vettura"></canvas><b>${esc(name(id))}</b><p role="status">${window.TTRI18N.ui("Caricamento modellino…")}</p><button type="button">CONTINUA ${state.pendingUnlocks.length>1?'('+state.pendingUnlocks.length+')':''}</button></div>`;document.body.appendChild(node);sound?.stopMusic();void sound?.preloadTheme?.('careerUnlock');const done=()=>{if(!$('c19Reward'))return;rewardToken++;sound?.stopPresentationCue?.();cancelAnimationFrame(raf);node.remove();state.pendingUnlocks=state.pendingUnlocks.filter(x=>x!==id);save();if(!showRewards()&&!root.hidden){sound?.music('careerHome');render();}};node.querySelector('button').onclick=done;node.querySelector('button').focus();paintCar(node.querySelector('canvas'),id,node.querySelector('p'),()=>node.isConnected);return true;}
 function restoreCloud(remote){if(window.TTRR42CanSync?.()!==true||!window.TTRR33Career.validate(remote))throw Error('Backup Carriera non valido');const n=r58?Cups.state58(remote):C.activate(remote);n.pendingUnlocks=state.pendingUnlocks.filter(id=>C.earned(n).includes(id));localStorage.setItem('ttr_r42_before_career_restore',JSON.stringify(state));localStorage.setItem(C.STORAGE_KEY,JSON.stringify(n));state=n;storageOK=true;if(view==='event'){if(r58)view='home';else if(C.event(state,track,boss))selectDefault();else view='home';}return true;}
 window.TTRCareer={restoreCloud,open,close,render,recordResult,showRewards,getEvent:()=>activeEvent,getState:()=>C.normalize(state),isUnlocked:id=>owned().includes(id)};
})();
