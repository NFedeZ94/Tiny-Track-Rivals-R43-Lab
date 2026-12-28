/* Career Edition — one landscape screen per step, persistent reward queue. */
(()=>{'use strict';
 const C=window.TTRCareerCore,roster=window.TTRVehicleRoster||[], $=id=>document.getElementById(id),root=$('careerScreen'),missionsScreen=$('careerMissionsScreen');
 if(!C||!roster.length||!root)return;
 let state,storageOK=true,view='home',tier=0,track=0,boss=false,chosen='scatto',activeEvent=null,raf=0,rewardToken=0;
 try{state=C.normalize(JSON.parse(localStorage.getItem(C.STORAGE_KEY)||'null'));}catch(_){state=C.fresh();storageOK=false;}
 const byId=Object.fromEntries(roster.map(v=>[v.id,v])),initial=['scatto','tuono','polvere','turbovan'],sound=window.TTRSound;
 const name=id=>byId[id]?.name||id,owned=()=>[...initial,...C.earned(state)],available=()=>roster.filter(v=>v.status==='playable'&&owned().includes(v.id)&&(!boss||v.id!=='neon'));
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function save(){try{localStorage.setItem(C.STORAGE_KEY,JSON.stringify(state));storageOK=true;}catch(_){storageOK=false;}}
 const count=i=>Object.keys(state.medals).filter(k=>Math.floor(Number(k.split(':')[0])/4)===i).length;
 const total=()=>C.medalCount(state);
 const medalRow=i=>['race','challenge','mastery'].map((m,n)=>`<span class="c19-medal ${state.medals[i+':'+m]?'earned':''}" data-kind="${m}" title="${m}">${['R','C','M'][n]}</span>`).join('');
 const questText=s=>s.split(' · ').map(x=>{const m=x.match(/^Raggiungi (\d+) medaglie$/);return m?window.TTRI18N.ui('Raggiungi {n} medaglie').replace('{n}',m[1]):window.TTRI18N.ui(x);}).join(' · ');
 const title=(t,sub='')=>`<header class="c19-head"><button class="c19-back" data-action="back" aria-label="${esc(window.TTRI18N.ui("INDIETRO"))}">${esc(window.TTRI18N.ui("INDIETRO"))}</button><div><small>${esc(sub||window.TTRI18N.ui("TINY TRACK RIVALS · CARRIERA"))}</small><h2>${esc(t)}</h2></div><div class="c19-totals"><strong>🏅 ${total()}/36</strong><small>🚗 ${owned().length}/20</small></div></header>`;
 const button=(action,text,extra='')=>`<button type="button" data-action="${action}" ${extra}>${esc(text)}</button>`;
 const art={
 trophy:'<path d="M8 3h8v6c0 3-2 5-4 5s-4-2-4-5zM8 5H4v2c0 3 2 4 5 4M16 5h4v2c0 3-2 4-5 4M12 14v4m-4 3h8m-7-3h6v3"/>',
 shield:'<path d="M12 3 20 6v7c0 4-4 7-8 9-4-2-8-5-8-9V6zM8 11l3 3 5-6"/>',
 crown:'<path d="M3 7l5 4 4-7 4 7 5-4-2 12H5zM5 22h14"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
 medal:'<path d="m6 2 4 7m8-7-4 7M7 2h3l2 4 2-4h3"/><circle cx="12" cy="15" r="6"/><path d="m12 11 1.2 2.5 2.8.4-2 2 .5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-2 2.8-.4z" fill="currentColor" stroke="none"/>',
 car:'<path d="M4 10l2-5h12l2 5M3 10h18v8H3zM6 18v3m12-3v3M6 14h3m6 0h3"/>',
 neon:'<path d="M13 2 4 14h7l-1 8 10-13h-7z" fill="currentColor" stroke="none"/>',
 check:'<path d="m5 12 4 4L19 6"/>',pending:'<circle cx="12" cy="12" r="7"/>',next:'<path d="m9 5 7 7-7 7"/>'};
 const icon=(id,cls='')=>`<svg class="c19-icon ${cls}" data-icon="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${art[id]}</svg>`;
 const thumb=id=>`<img class="rc25-car-thumb" src="assets/showroom-r15i/${esc(id)}.png?v=r15i" alt="" decoding="sync" aria-hidden="true">`;
 let missionPage=0;
 const missionWords=()=>({it:["SBLOCCHI SPECIALI","PAGINA","Precedente","Successiva"],en:["SPECIAL UNLOCKS","PAGE","Previous","Next"],es:["DESBLOQUEOS ESPECIALES","PÁGINA","Anterior","Siguiente"],de:["SPEZIELLE FREISCHALTUNGEN","SEITE","Zurück","Weiter"],fr:["DÉBLOCAGES SPÉCIAUX","PAGE","Précédente","Suivante"],pt:["DESBLOQUEIOS ESPECIAIS","PÁGINA","Anterior","Seguinte"]})[window.TTRI18N.getLang?.()||"it"]||["SPECIAL UNLOCKS","PAGE","Previous","Next"];
 const theme=()=>sound?.music(view==='stats'?'menuCalm':view==='home'?'careerHome':view==='event'&&boss?'careerBossPrep':['careerRookie','careerPro','careerMaster'][tier]);
 function chooseVehicle(){const v=available();if(!v.some(x=>x.id===chosen))chosen=v[0]?.id||'scatto';return v;}
 function render(){
  const m=total();let body='';root.classList.add('c19');missionsScreen.hidden=true;
  if(view==='home'){
   body=title(window.TTRI18N.ui("CARRIERA"))+`<div class="c19-tiers">${C.tiers.map((t,i)=>`<button class="c19-tier t${i}" data-action="tier:${i}" ${m<t.medals?'disabled':''}><span class="c19-trophy">${m<t.medals?'🔒':'🏆'}</span><b>${t.name.toUpperCase()}</b><small>${t.racers} ${window.TTRI18N.ui("concorrenti")} · ${count(i)}/12 ${window.TTRI18N.ui("medaglie")}</small><span class="c19-progress"><i style="width:${100*count(i)/12}%"></i></span><em>${m<t.medals?'Richiede '+t.medals+' medaglie':window.TTRI18N.ui("ENTRA")}</em></button>`).join('')}</div><button class="c19-boss" data-action="boss" ${m<30?'disabled':''}><span class="c19-boss-icon">⚡</span><span><b>NEON CHALLENGE</b><small>${state.finalWon?window.TTRI18N.ui("Sfida vinta · Neon EV sbloccata"):m<30?'Richiede 30 medaglie · '+m+'/30':'Lab Finale · Duello 1 contro 1'}</small></span><strong>${m<30?'🔒':'›'}</strong></button><footer class="c19-foot">${button('continue',window.TTRI18N.ui("CONTINUA"))}${button('collection',window.TTRI18N.ui("COLLEZIONE"))}${button('missions',window.TTRI18N.ui("MISSIONI"))}${button('stats',window.TTRI18N.ui("STATISTICHE"))}</footer>`;
  }else if(view==='tier'){
   const t=C.tiers[tier];body=title(t.name.toUpperCase(),`${t.racers} ${window.TTRI18N.ui("concorrenti")} · ${count(tier)}/12 ${window.TTRI18N.ui("medaglie")}`)+`<div class="c19-tracks">${Array.from({length:4},(_,j)=>{const i=tier*4+j;return `<button class="c19-track" data-action="track:${i}"><canvas width="200" height="104" data-track="${i}" aria-hidden="true"></canvas><span class="c19-track-name"><small>${String(i+1).padStart(2,'0')}</small> ${esc(C.trackNames[i])}</span><span class="c19-medals">${medalRow(i)}</span><small>${state.medals[i+':race']?'✓':window.TTRI18N.ui("Premio:")} ${esc(name(C.wins[i]))}</small></button>`;}).join('')}</div><footer class="c19-foot">${button('collection',window.TTRI18N.ui("COLLEZIONE"))}</footer>`;
  }else if(view==='event'){
   const e=C.event(state,track,boss),cars=chooseVehicle();body=title(boss?'NEON CHALLENGE':C.trackNames[track],boss?'FINAL BOSS · LAB FINALE':C.tiers[tier].name.toUpperCase())+`<div class="c19-event"><div class="c19-event-map"><canvas width="330" height="180" data-track="${track}" aria-label="Minimappa del circuito"></canvas><b>${e.racers} ${window.TTRI18N.ui("concorrenti")} · 3 giri</b><small>${window.TTRI18N.ui("Premio:")} ${esc(name(boss?'neon':C.wins[track]))}</small></div><div class="c19-objectives">${boss?`<div class="c19-objective boss"><b>⚡ ${window.TTRI18N.ui("DUELLO FINALE")}</b><span>${window.TTRI18N.ui("Batti Neon EV in una gara di 3 giri. Nessuna altra CPU. La vittoria sblocca Neon EV.")}</span></div>`:C.quests(state).filter(q=>q.id.startsWith(track+':')).map((q,i)=>`<div class="c19-objective ${q.progress?'done':''}"><b>${['RACE','CHALLENGE','MASTERY'][i]} ${q.progress?'✓':''}</b><span>${esc(questText(q.title.split(' · ').slice(1).join(' · ')))}</span></div>`).join('')}</div></div><footer class="c19-foot"><div class="c19-picker">${button('prevCar','‹','aria-label="Auto precedente"')}<div class="rc25-picker-center">${thumb(chosen)}<span><small>${window.TTRI18N.ui("VETTURA")}</small><b>${esc(name(chosen))}</b></span></div>${button('nextCar','›','aria-label="Auto successiva"')}</div>${button('start',window.TTRI18N.ui("AVVIA GARA"),'class="primary"')}</footer>`;
  }else if(view==='collection'){
   body=title(window.TTRI18N.ui("COLLEZIONE"))+`<div class="c19-collection">${roster.filter(v=>initial.includes(v.id)||C.wins.includes(v.id)||C.thresholds.some(t=>t.car===v.id)||v.id==='neon').map(v=>`<button data-action="car:${esc(v.id)}" ${owned().includes(v.id)?'':'disabled'}>${thumb(v.id)}<span class="rc25-car-name">${esc(v.name)}</span><span class="rc25-car-state">${owned().includes(v.id)?'✓':'🔒'}</span></button>`).join('')}</div><footer class="c19-foot"></footer>`;
  }else if(view==='car'){
   body=title(name(chosen),window.TTRI18N.ui("COLLEZIONE · VETTURA SBLOCCATA"))+`<div class="c19-preview"><canvas id="c19CollectionCanvas" width="600" height="300"></canvas><p id="c19CollectionStatus" role="status">${window.TTRI18N.ui("Caricamento modellino…")}</p></div><footer class="c19-foot"></footer>`;
  }else if(view==='stats'){
   body=title(window.TTRI18N.ui("STATISTICHE"))+`<div class="c19-stats"><div><span class="rc25-stat-icon">${icon('pending')}</span><b>${state.finishes}</b>${window.TTRI18N.ui("GARE CONCLUSE")}</div><div><span class="rc25-stat-icon">${icon('trophy')}</span><b>${state.wins}</b>${window.TTRI18N.ui("VITTORIE")}</div><div><span class="rc25-stat-icon">${icon('shield')}</span><b>${state.podiums}</b>${window.TTRI18N.ui("PODI")}</div><div><span class="rc25-stat-icon">${icon('medal')}</span><b>${total()}/36</b>${window.TTRI18N.ui("MEDAGLIE")}</div><div><span class="rc25-stat-icon">${icon('car')}</span><b>${owned().length}/20</b>${window.TTRI18N.ui("AUTO")}</div><div><span class="rc25-stat-icon">${icon('neon')}</span><b>${state.finalWon?'✓':'—'}</b>NEON CHALLENGE</div></div><footer class="c19-foot"></footer>`;
  }else{
   const mw=missionWords(),all=C.quests(state),items=all.filter(q=>missionPage<12?q.id.startsWith(missionPage+':'):!/^\d+:/.test(q.id)),heading=missionPage<12?C.trackNames[missionPage]:mw[0];
   body=title(window.TTRI18N.ui("MISSIONI"),heading)+`<div class="c19-mission-list rc25-mission-pages" data-page="${missionPage}" style="--mission-rows:${items.length}">${items.map(q=>`<article data-mission="${esc(q.id)}" class="${q.progress>=q.target?'done':''}"><b>${missionPage<12?`<span class="rc25-mission-type">${icon(q.progress>=q.target?'check':q.available?'pending':'lock')} ${['RACE','CHALLENGE','MASTERY'][['race','challenge','mastery'].indexOf(q.id.split(':')[1])]}</span><span class="rc39ui-mission-copy">${esc(questText(q.title.split(' · ').slice(1).join(' · ')))}</span>`:`${icon(q.progress>=q.target?'check':q.available?'pending':'lock')} ${esc(questText(q.title))}`}</b><div class="rc25-mission-reward ${q.car&&!owned().includes(q.car)?'locked':''}">${q.car?thumb(q.car):''}<small>${q.progress}/${q.target}${q.car?' · '+esc(name(q.car)):''}</small></div></article>`).join('')}</div><footer class="c19-foot rc25-mission-nav">${button('missionPrev','‹',`aria-label="${esc(mw[2])}" ${missionPage===0?'disabled':''}`)}<span aria-live="polite">${esc(mw[1])} ${missionPage+1}/13</span>${button('missionNext','›',`aria-label="${esc(mw[3])}" ${missionPage===12?'disabled':''}`)}</footer>`;
  }
  root.innerHTML=`<div class="c19-panel">${body}<div class="c19-save" role="status">${storageOK?window.TTRI18N.ui("Progressi salvati sul dispositivo"):window.TTRI18N.ui("Attenzione: memoria locale non disponibile")}</div><button hidden id="careerAllMissions" data-action="missions">Missioni</button></div>`;
  root.querySelectorAll('canvas[data-track]').forEach(c=>window.TTRCareerPreview?.(c,Number(c.dataset.track)));
  cancelAnimationFrame(raf);if(view==='car')paintCar($('c19CollectionCanvas'),chosen,$('c19CollectionStatus'),()=>!root.hidden&&view==='car');theme();
 }
 function navigate(v){if(v==='missions'&&view!=='missions')missionPage=0;view=v;render();}
 function open(){ $('screen').hidden=true;$('screen').style.display='none';$('garageScreen').hidden=true;$('languageScreen').hidden=true;root.hidden=false;view='home';render();if(state.pendingUnlocks.length)showRewards(); }
 function close(){cancelAnimationFrame(raf);window.TTRPalco3D?.closeRewardPreview?.();root.hidden=true;missionsScreen.hidden=true;window.dispatchEvent(new CustomEvent('ttr:career-close'));}
 function start(){const e=C.event(state,track,boss),v=chooseVehicle().find(v=>v.id===chosen);if(!e||!v)return;activeEvent=e;window.dispatchEvent(new CustomEvent('ttr:career-start',{detail:{carId:v.id,vehicleIndex:window.TTRCore.profiles.findIndex(p=>p.id===v.id),trackIndex:e.index,boss:e.boss}}));}
 function back(){if(view==='home')close();else if(view==='event'&&!boss)navigate('tier');else if(view==='car')navigate('collection');else navigate('home');}
 function action(a){if(a==='missionPrev'||a==='missionNext'){missionPage=Math.max(0,Math.min(12,missionPage+(a==='missionNext'?1:-1)));return render();}if(a==='back')return back();if(a==='continue'){const i=C.trackNames.findIndex((_,i)=>C.event(state,i)&&['race','challenge','mastery'].some(m=>!state.medals[i+':'+m]));if(i<0){if(total()>=30&&!state.finalWon){boss=true;track=11;tier=2;return navigate('event');}return;}track=i;tier=Math.floor(i/4);boss=false;return navigate('event');}if(a.startsWith('tier:')){tier=Number(a.split(':')[1]);if(total()>=C.tiers[tier].medals)navigate('tier');return;}if(a.startsWith('track:')){track=Number(a.split(':')[1]);boss=false;tier=Math.floor(track/4);if(C.event(state,track))navigate('event');return;}if(a==='boss'){if(total()>=30){boss=true;track=11;tier=2;navigate('event');}return;}if(a==='start')return start();if(a==='prevCar'||a==='nextCar'){const v=chooseVehicle(),i=v.findIndex(v=>v.id===chosen);chosen=v[(i+(a==='nextCar'?1:-1)+v.length)%v.length].id;return render();}if(a.startsWith('car:')){const id=a.split(':')[1];if(owned().includes(id)){chosen=id;navigate('car');}return;}if(['collection','missions','stats'].includes(a))navigate(a);}
 root.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||b.disabled)return;sound?.sfx('select');action(b.dataset.action);});
 function recordResult(rec){const out=C.applyResult(state,rec);if(out.accepted){state=out.state;save();}return out;}
 async function paintCar(canvas,id,status,valid){
  const token=++rewardToken,asset=window.TTRAssets,isReward=canvas.classList.contains('ttr-reward-preview-r13');
  const current=()=>token===rewardToken&&valid(),idx=window.TTRCore.profiles.findIndex(p=>p.id===id);
  if(idx<0)return;let native=null,ok=false;
  if(isReward){try{
    const api=window.TTRPalco3D||await (typeof ttrPalcoLoad==='function'?ttrPalcoLoad():typeof palcoLoad==='function'?palcoLoad():Promise.resolve(null));
    if(!current())return;native=await api?.createRewardPreview(id,current);
  }catch(_){}}
  if(!current()){native?.close();return;}
  if(!native){try{ok=await (isReward?asset.ensureRewardShowroomHD(id):asset.ensureShowroom(id));}catch(_){}}
  if(!current()){native?.close();return;}
  if(!native&&!ok){status.textContent='Modellino non disponibile. La ricompensa resta salvata.';return;}
  status.textContent='';canvas.dataset.previewKind=native?'native-3d':isReward?'hd-atlas':'showroom';sound?.sfx(id==='neon'?'careerNeonUnlock':'careerUnlock');
  const start=performance.now(),reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||window.TTRR29Core?.load(localStorage)?.animation===false;
  async function fallback(){native?.close();native=null;if(!current())return;
   status.textContent=window.TTRI18N.ui("Caricamento modellino…");try{ok=await asset.ensureRewardShowroomHD(id);}catch(_){ok=false;}
   if(!current())return;if(!ok){status.textContent='Modellino non disponibile. La ricompensa resta salvata.';return;}
   canvas.dataset.previewKind='hd-atlas';status.textContent='';frame(performance.now());
  }
  function frame(now){if(!current()){native?.close();return;}
   const elapsed=(now-start)/1000,light=reduced?1:Math.max(0,Math.min(1,(elapsed-.65)/.55)),smooth=light*light*(3-2*light);
   canvas.dataset.revealLight=String(smooth);
   if(native){try{if(!native.draw(canvas,elapsed,smooth,reduced)){void fallback();return;}}catch(_){void fallback();return;}}
   else window.TTRVehicleVisuals.drawShowroom(canvas,idx,'garage',reduced?0:Math.max(0,elapsed-1.4),0,window.TTRCore.profiles);
   if(!reduced)raf=requestAnimationFrame(frame);
  }frame(start);
 }
 function showRewards(){const id=state.pendingUnlocks[0];if(!id||$('c19Reward'))return false;cancelAnimationFrame(raf);const node=document.createElement('section');node.id='c19Reward';node.className='c19-reward'+(id==='neon'?' neon':'');node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.innerHTML=`<div class="c19-reward-card"><small>${id==='neon'?window.TTRI18N.ui("CARRIERA · BOSS SCONFITTO"):window.TTRI18N.ui("RICOMPENSA CARRIERA")}</small><h2>${window.TTRI18N.ui("NUOVA AUTO SBLOCCATA!")}</h2><canvas class="ttr-reward-preview-r13" width="620" height="300" aria-label="Rotazione della nuova vettura"></canvas><b>${esc(name(id))}</b><p role="status">${window.TTRI18N.ui("Caricamento modellino…")}</p><button type="button">CONTINUA ${state.pendingUnlocks.length>1?'('+state.pendingUnlocks.length+')':''}</button></div>`;document.body.appendChild(node);sound?.stopMusic();void sound?.preloadTheme?.('careerUnlock');const done=()=>{if(!$('c19Reward'))return;rewardToken++;window.TTRPalco3D?.closeRewardPreview?.();sound?.stopPresentationCue?.();cancelAnimationFrame(raf);node.remove();state.pendingUnlocks=state.pendingUnlocks.filter(x=>x!==id);save();if(!showRewards()&&!root.hidden){sound?.music('careerHome');render();}};node.querySelector('button').onclick=done;node.querySelector('button').focus();paintCar(node.querySelector('canvas'),id,node.querySelector('p'),()=>node.isConnected);return true;}
 window.TTRCareer={open,close,render,recordResult,showRewards,getEvent:()=>activeEvent,getState:()=>C.normalize(state),isUnlocked:id=>owned().includes(id)};
})();
