/* Tiny Track Rivals — Fase 11a. Presentazione risultati, miniature e musica post-gara.
 * Estrazione conservativa della Fase 10: non modifica classifiche, tempi, punti o regole.
 */
(()=>{'use strict';
 function create(deps){
  const {getRace,$,SND,t,fmtTime,hideEliminationUI,profiles,getShowroomStarts,getMembers,flow,navigation}=deps;
  let resultsMusicTimer=null,presentedRace=null,presentedPanel=null;
  const alreadyPresented=r=>presentedRace===r&&presentedPanel?.isConnected;
  function cancelMusicTimer(){window.TTRPodiumR13?.dismiss();SND.stopPresentationCue?.();if(resultsMusicTimer!==null){clearTimeout(resultsMusicTimer);resultsMusicTimer=null;}}
  function resultMusic(completedRace,cue,theme,reward=null){
   cancelMusicTimer();SND.stopMusic();if(cue)SND.sfx(cue);void SND.preloadTheme?.(theme,()=>getRace()===completedRace&&completedRace.finished);
   const begin=()=>{resultsMusicTimer=null;if(getRace()!==completedRace||!completedRace.finished)return;if(reward&&window.TTRPodiumR13?.active(completedRace)){resultsMusicTimer=setTimeout(begin,100);return;}if(reward){const reveal=reward;reward=null;reveal();}if($('c19Reward')){resultsMusicTimer=setTimeout(begin,200);return;}SND.music(theme);};
   resultsMusicTimer=setTimeout(begin,cue?Math.ceil((SND.cueDuration?.(cue)||1.7)*1000)+80:0);
  }

function ttrResultCarCell(car,isPlayer=false){
 const d=window.TTRR45Drivers?.identity(car,getRace(),getMembers?.()),accent=window.TTRR37Livery?.raceImage(car)?'#d9a83b':(car.variantAccent||car.profile.color);
 const driver=d?`<span class="r45-result-driver">${window.TTRRewardArt.portraitMarkup(d)}<span class="r45-driver-name">${window.TTRR45Drivers.escape(d.name)}</span>${d.cpu?'<span class="r45-cpu-tag">CPU</span>':''}${d.betaTester?window.TTRBetaBadge?.markup?.()||'':''}</span>`:'';
 return `<span class="result-car-identity"><canvas class="result-car-thumb" data-racer-id="${car.id}" width="192" height="108" aria-hidden="true"></canvas><span class="result-car-label"><span class="variantDot" style="background:${accent}" aria-hidden="true"></span><span class="result-car-name">${car.profile.name}</span>${driver}</span></span>`;
}
function ttrRenderResultThumbnails(panel,completedRace){
 const goldSheets=new Map();
 const paint=()=>{
  if(getRace()!==completedRace||!panel.isConnected)return;
  panel.querySelectorAll('.result-car-thumb').forEach(canvas=>{
   const car=completedRace.cars.find(c=>c.id===Number(canvas.dataset.racerId));
   if(car)window.TTRResultVisuals.drawResultThumbnail(canvas,car,getShowroomStarts(),goldSheets.get(car.r37Livery));
  });
 };
 paint();window.TTRAssets?.ready?.then(paint);
 // Only equipped Gold liveries need an existing garage atlas; request after finish, not during the race.
 const liveries=[...new Set(completedRace.cars.filter(c=>window.TTRR37Livery?.raceImage(c)).map(c=>c.r37Livery))];
 for(const id of liveries)void window.TTRR37Livery.previewSkin(id,'garage').then(im=>{if(im&&panel.isConnected&&getRace()===completedRace){goldSheets.set(id,im);paint();}}).catch(()=>{});
}
// What a Career race brought on this phone; beside it, whether it is already valid online (09-career-ui.js keeps it up to date).
function careerLine(award,race,place){
 const cars=(award?.newUnlocks||[]).map(id=>(window.TTRVehicleRoster||[]).find(v=>v.id===id)?.name||id).join(', ');
 const medals=(award?.newMedals||[]).map(id=>id.split(':')[1].toUpperCase()).join(' · ');
 const event=window.TTRCareer?.getEvent?.();
 if(event?.missionOrder===58||race.proof?.ticket?.event?.missionOrder===58){
  const W=window.TTRCareerCupUI?.w||((x)=>x),ev=event?.missionOrder===58?event:race.proof.ticket.event,kind=window.TTRCareerCups?.parse(ev.careerEvent)?.kind;
  const prizes=(award?.newRewards||[]).map(id=>window.TTRR45RewardCatalog?.byId(id)?.name||'').filter(Boolean).join(' + ');
  const label=award?.accepted?(kind==='cup'&&!ev.retryLeg?W('recorded'):W(award.success?'passed':'failed')):W('failed');
  return `<div class="career-result"><span>${label}${medals?' · '+medals:''}${cars?' · '+cars:''}${prizes?' · '+window.TTRI18N.ui('Premio:')+' '+prizes:''}</span><span role="status" data-career-race></span></div>`;
 }
 const modern=window.TTRCareerCore?.resultText?.(window.TTRCareer?.getEvent?.(),award,window.TTRI18N?.getLang?.());
 const text=modern?(award?.newMedals?.length||cars?'🏅 ':'🏁 ')+modern+(cars?' · '+cars:''):cars?'🏆 MISSIONE COMPLETATA · '+cars:medals?'🏅 '+medals+' · NUOVE MEDAGLIE'
  :race.careerBoss&&place===1?'⚡ NEON SCONFITTO':'🏁 Progressi Carriera aggiornati';
 return `<div class="career-result"><span>${text}</span><span role="status" data-career-race></span></div>`;
}
function showEliminationResults(){
 const race=getRace();if(!race||race.mode!=='elimination')return;if(alreadyPresented(race))return;
 const e=race.elim;const sorted=race.cars.slice().sort((a,b)=>(e.points[b.id]-e.points[a.id])||(race.careerV2?e.lastRoundOrder.indexOf(b.id)-e.lastRoundOrder.indexOf(a.id):a.id-b.id));
 const champion=sorted[0];const won=champion===race.player;
 const completedRace=race,place=sorted.indexOf(race.player)+1;const award=race.careerV2?flow.recordCareerResult(race,race.player,place,sorted.length,sorted.map(c=>c.id)):null;resultMusic(race,won?'victoryJingle':place<=3?'podiumJingle':'defeatJingle','menuCalm',award?.newUnlocks?.length?()=>window.TTRCareer?.showRewards():null);
 const panel=document.createElement('div');panel.className='panel resultsPanel compact elimResults';
 panel.innerHTML=`<div class="flag-tape"></div><p class="eyebrow">${window.TTRI18N.ui("ELIMINAZIONE")} · ${String(window.TTRTrackCatalog?.find(t=>t.id===race.trackId)?.name||'—').toUpperCase()}</p><h2>${won?window.TTRI18N.ui("VITTORIA!"):place<=3?window.TTRI18N.ui("PODIO"):window.TTRI18N.ui("FINE SFIDA")}</h2><p class="sub">${champion.profile.name} · ${e.points[champion.id]} ${window.TTRI18N.ui("punti")} · ${e.roundsCompleted} ${window.TTRI18N.ui("manche")}</p>${race.careerV2?careerLine(award,race,place):''}
 <table class="results compact"><tbody>${sorted.map((c,i)=>`<tr class="${c===race.player?'me':''}"><td>${i+1}°</td><td class="result-car-td">${ttrResultCarCell(c,c===race.player)}</td><td><b>${e.points[c.id]} / ${e.goal} pt.</b></td></tr>`).join('')}</tbody></table>
 <div class="menu-row"><button class="btn" id="again">${t('again')}</button>${race.careerV2?`<button class="btn secondary" id="resultMissions">${window.TTRI18N.ui("MISSIONI")}</button>`:''}<button class="btn secondary" id="toMenu">${t('menu')}</button></div>
 <p class="note">${window.TTRI18N.ui("Punteggio per manche")}</p>`;
 $('screen').innerHTML='';$('screen').appendChild(panel);$('screen').hidden=false;$('screen').style.display='flex';
 $('controls').style.display='none';$('hud').style.display='none';hideEliminationUI();
 ttrRenderResultThumbnails(panel,completedRace);
 presentedRace=race;presentedPanel=panel;
 window.TTRPodiumR13?.decorate(panel,place,false);
 window.TTRPodiumR13?.show({race,order:sorted,panel,getRace,members:getMembers?.()});
 const actions=flow.resultActions(race.careerV2?'career':'elimination',navigation);$('again').onclick=race.careerV2?.missionOrder===58?actions.toMenu:actions.again;$('toMenu').onclick=race.careerV2?.missionOrder===58?navigation.mainMenu:actions.toMenu;if(race.careerV2?.missionOrder===58)$('again').textContent=window.TTRI18N.ui('CONTINUA');
 const missions=$('resultMissions');if(missions)missions.onclick=()=>{actions.toMenu();$('careerAllMissions')?.click();};
}

function showResults(){
 const race=getRace();if(!race)return;if(alreadyPresented(race))return;
 if(race.mode==='elimination')return showEliminationResults();const c=race.player,mode=race.mode,classification=window.TTRClassification.freeze(race),finished=classification.map(row=>race.cars.find(car=>car.id===row.id));let best='';
 const format=(n,estimated=false)=>{const scale=estimated?10:1000,ms=Math.round(n*scale);return `${String(Math.floor(ms/(60*scale))).padStart(2,'0')}:${String(Math.floor(ms/scale)%60).padStart(2,'0')}.${String(ms%scale).padStart(estimated?1:3,'0')}`;};
 const estimatedNote=({it:'Tempo / distacco dal primo · ≈ stima',en:'Time / gap to leader · ≈ estimate',es:'Tiempo / diferencia · ≈ estimación',de:'Zeit / Rückstand · ≈ geschätzt',fr:'Temps / écart · ≈ estimation',pt:'Tempo / diferença · ≈ estimativa'})[window.TTRI18N?.getLang?.()]||'≈ Tempo stimato';
 
 const place=finished.indexOf(c)+1,compact=finished.length>=4;
 let careerAward=flow.recordCareerResult(race,c,place,finished.length,finished.map(c=>c.id));

 const trialRecord=mode==='trial'?window.TTRModeTrial.save?.(race,profiles):null;
 if(mode==='trial'&&race.proof?.ticket?.event?.missionOrder===58&&!race.r58TrialRecorded){const x=race.proof.ticket.event,r=race.trialSession?.result();if(r){race.r58TrialRecorded=true;race.r58TrialAward=window.TTRCareer?.recordTrialResult({track:x.trackId,car:x.car,version:x.version,ms:Math.round(r.total*1000),lapMs:r.laps.map(l=>Math.round(l.time*1000)),respawns:race.player.shortcutRespawns||0});}}
 const outcome=mode==='trial'?(trialRecord?.newRecord?'record':null):place===1?'victoryJingle':place<=3?'podiumJingle':'defeatJingle';
 const completedRace=race;const resultTheme='menuCalm';resultMusic(race,race.careerBoss&&place!==1?'defeatJingle':outcome,resultTheme,mode==='career'&&careerAward?.newUnlocks?.length?()=>window.TTRCareer?.showRewards():null);
 const rows=finished.map((r,i)=>{const a=classification[i],time=a.time==null?t('racing'):(a.estimated?'≈ ':'')+format(a.time,a.estimated),gap=a.gap==null||i===0?'—':(a.estimated?'≈ ':'')+'+'+a.gap.toFixed(a.estimated?1:3)+' s';return `<tr class="${r===c?'me':''}"><td>${i+1}°</td><td class="result-car-td">${ttrResultCarCell(r,r===c)}</td><td class="result-finish-time">${time}</td><td class="result-gap">${gap}</td></tr>`;}).join('');
 const panel=document.createElement('div');if(mode==='trial'){panel.className='panel resultsPanel trial-results';panel.innerHTML=`<h2>${trialRecord?.newRecord?window.TTRPodiumR13?.recordLabel()||t('trialDone'):t('trialDone')}</h2><div class="ttr-trial-feature"><canvas class="result-car-thumb ttr-trial-car-r13" data-racer-id="${c.id}" width="320" height="180" aria-hidden="true"></canvas></div>${window.TTRModeTrial.results(race,profiles,t)}${race.r58TrialAward?careerLine(race.r58TrialAward,race,1):''}<div class="menu-row"><button class="btn" id="again">${t('again')}</button><button class="btn secondary" id="toMenu">${t('menu')}</button></div>`;$('screen').innerHTML='';$('screen').appendChild(panel);$('screen').hidden=false;$('screen').style.display='flex';$('controls').style.display='none';$('hud').style.display='none';const summary=panel.querySelector('.trial-summary');if(summary)panel.querySelector('.ttr-trial-feature').append(summary);ttrRenderResultThumbnails(panel,completedRace);window.TTRR29?.result(race);window.TTRPodiumR13?.decorate(panel,null,!!trialRecord?.newRecord);const a=flow.resultActions(race.proof?.ticket?.event?.missionOrder===58?'career':mode,navigation);$('again').onclick=race.proof?.ticket?.event?.missionOrder===58?a.toMenu:a.again;$('toMenu').onclick=race.proof?.ticket?.event?.missionOrder===58?navigation.mainMenu:a.toMenu;if(race.proof?.ticket?.event?.missionOrder===58)$('again').textContent=window.TTRI18N.ui('CONTINUA');return;}panel.className=`panel resultsPanel${compact?' compact':''}`;panel.innerHTML=`<div class="flag-tape"></div><p class="eyebrow">${race.trackId==='box-di-biliardo'?'Box di Biliardo':t('trackName')} · ${t('results')}</p><h2 class="resultTitle">${place===1?window.TTRI18N.ui("VITTORIA!"):place<=3?window.TTRI18N.ui("PODIO"):window.TTRI18N.ui("FINE SFIDA")}</h2><div class="resultSummary"><div class="resultCard"><b>${t('place')}</b>${place}° / ${finished.length}</div><div class="resultCard"><b>${t('yourTime')}</b>${format(c.finishTime??race.time)}</div>${best?`<div class="resultCard" style="grid-column:${compact?'1 / -1':'auto'}"><b>${mode==='trial'?'TIME TRIAL':'INFO'}</b>${best}</div>`:''}</div>${mode==='career'?careerLine(careerAward,race,place):''}<table class="results classified ${compact?'compact':''}"><tbody>${rows}</tbody></table>${classification.some(r=>r.estimated)?`<div class="result-estimate-note">${estimatedNote}</div>`:''}<div class="menu-row"><button class="btn" id="again">${t('again')}</button>${mode==='career'?`<button class="btn secondary" id="resultMissions">${window.TTRI18N.ui("MISSIONI")}</button>`:''}<button class="btn secondary" id="toMenu">${t('menu')}</button></div>${compact?'':`<p class="note">${t('demoNote')}</p>`}`;
 $('screen').innerHTML='';$('screen').appendChild(panel);$('screen').hidden=false;$('screen').style.display='flex';$('controls').style.display='none';$('hud').style.display='none';
 ttrRenderResultThumbnails(panel,completedRace);
 presentedRace=race;presentedPanel=panel;
 window.TTRPodiumR13?.decorate(panel,place,false);
 window.TTRPodiumR13?.show({race,order:finished,panel,getRace,members:getMembers?.()});
 const actions=flow.resultActions(mode,navigation);$('again').onclick=race.careerV2?.missionOrder===58?actions.toMenu:actions.again;$('toMenu').onclick=race.careerV2?.missionOrder===58?navigation.mainMenu:actions.toMenu;if(race.careerV2?.missionOrder===58)$('again').textContent=window.TTRI18N.ui('CONTINUA');
 const missions=$('resultMissions');if(missions)missions.onclick=()=>{actions.toMenu();$('careerAllMissions')?.click();};
}
 return Object.freeze({showResults,showEliminationResults,cancelMusicTimer});
 }
 window.TTRRaceResults=Object.freeze({create});
})();
