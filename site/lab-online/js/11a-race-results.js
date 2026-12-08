/* Tiny Track Rivals — Fase 11a. Presentazione risultati, miniature e musica post-gara.
 * Estrazione conservativa della Fase 10: non modifica classifiche, tempi, punti o regole.
 */
(()=>{'use strict';
 function create(deps){
  const {getRace,$,SND,t,fmtTime,hideEliminationUI,profiles,getShowroomStarts,flow,navigation}=deps;
  let resultsMusicTimer=null;
  function cancelMusicTimer(){if(resultsMusicTimer!==null){clearTimeout(resultsMusicTimer);resultsMusicTimer=null;}}

function ttrResultCarCell(car,isPlayer=false){
 const accent=car.variantAccent||car.profile.color;
 return `<span class="result-car-identity"><canvas class="result-car-thumb" data-racer-id="${car.id}" width="192" height="108" aria-hidden="true"></canvas><span class="result-car-label"><span class="variantDot" style="background:${accent}" aria-hidden="true"></span><span class="result-car-name">${car.profile.name}${isPlayer?' ('+t('you')+')':''}</span></span></span>`;
}
function ttrRenderResultThumbnails(panel,completedRace){
 const paint=()=>{
  if(getRace()!==completedRace||!panel.isConnected)return;
  panel.querySelectorAll('.result-car-thumb').forEach(canvas=>{
   const car=completedRace.cars.find(c=>c.id===Number(canvas.dataset.racerId));
   if(car)window.TTRResultVisuals.drawResultThumbnail(canvas,car,getShowroomStarts());
  });
 };
 paint();window.TTRAssets?.ready?.then(paint);
}
function showEliminationResults(){
 const race=getRace();if(!race||race.mode!=='elimination')return;
 const e=race.elim;const sorted=race.cars.slice().sort((a,b)=>(e.points[b.id]-e.points[a.id])||(a.id-b.id));
 const champion=sorted[0];const won=champion===race.player;
 SND.stopMusic();SND.sfx(won?'victoryJingle':'defeatJingle');
 if(resultsMusicTimer!==null)clearTimeout(resultsMusicTimer);
 const completedRace=race;resultsMusicTimer=setTimeout(()=>{resultsMusicTimer=null;if(getRace()===completedRace&&completedRace.finished)SND.music('menu');},4900);
 const panel=document.createElement('div');panel.className='panel resultsPanel compact elimResults';
 panel.innerHTML=`<div class="flag-tape"></div><p class="eyebrow">ELIMINAZIONE · BETA · ${race.trackId==='box-di-biliardo'?'BOX DI BILIARDO':'COLAZIONE TURBO'}</p><h2>${won?'VITTORIA!':'FINE SFIDA'}</h2><p class="sub">${champion.profile.name} · ${e.points[champion.id]} punti · ${e.roundsCompleted} manche</p>
 <table class="results compact"><tbody>${sorted.map((c,i)=>`<tr class="${c===race.player?'me':''}"><td>${i+1}°</td><td class="result-car-td">${ttrResultCarCell(c,c===race.player)}</td><td><b>${e.points[c.id]} / ${e.goal} pt.</b></td></tr>`).join('')}</tbody></table>
 <div class="menu-row"><button class="btn" id="again">${t('again')}</button><button class="btn secondary" id="toMenu">${t('menu')}</button></div>
 <p class="note">Regole di punteggio provvisorie · non ancora canoniche</p>`;
 $('screen').innerHTML='';$('screen').appendChild(panel);$('screen').hidden=false;$('screen').style.display='flex';
 $('controls').style.display='none';$('hud').style.display='none';hideEliminationUI();
 ttrRenderResultThumbnails(panel,completedRace);
 const actions=flow.resultActions('elimination',navigation);$('again').onclick=actions.again;$('toMenu').onclick=actions.toMenu;
}

function showResults(){
 const race=getRace();if(!race)return;
 if(race.mode==='elimination')return showEliminationResults();const c=race.player,mode=race.mode,classification=window.TTRClassification.freeze(race),finished=classification.map(row=>race.cars.find(car=>car.id===row.id));let best='';
 const format=(n,estimated=false)=>{const scale=estimated?10:1000,ms=Math.round(n*scale);return `${String(Math.floor(ms/(60*scale))).padStart(2,'0')}:${String(Math.floor(ms/scale)%60).padStart(2,'0')}.${String(ms%scale).padStart(estimated?1:3,'0')}`;};
 const estimatedNote=({it:'Tempo / distacco dal primo · ≈ stima',en:'Time / gap to leader · ≈ estimate',es:'Tiempo / diferencia · ≈ estimación',de:'Zeit / Rückstand · ≈ geschätzt',fr:'Temps / écart · ≈ estimation',pt:'Tempo / diferença · ≈ estimativa'})[window.TTRI18N?.getLang?.()]||'≈ Tempo stimato';
 
 const place=finished.indexOf(c)+1,compact=finished.length>=4;
 let careerAward=flow.recordCareerResult(race,c,place,finished.length);

 SND.stopMusic();
 const outcome=mode==='trial'?'podiumJingle':place===1?'victoryJingle':place<=3?'podiumJingle':'defeatJingle';
 SND.sfx(outcome);
 if(resultsMusicTimer!==null)clearTimeout(resultsMusicTimer);
 const completedRace=race;
 resultsMusicTimer=setTimeout(()=>{resultsMusicTimer=null;if(getRace()===completedRace&&completedRace.finished)SND.music('menu');},4600);
 const rows=finished.map((r,i)=>{const a=classification[i],time=a.time==null?(a.unfinished?(({it:'Non arrivato',en:'Not finished',es:'No terminado',de:'Nicht beendet',fr:'Non terminé',pt:'Não terminou'})[window.TTRI18N?.getLang?.()]||'Not finished'):t('racing')):(a.estimated?'≈ ':'')+format(a.time,a.estimated),gap=a.gap==null||i===0?'—':(a.estimated?'≈ ':'')+'+'+a.gap.toFixed(a.estimated?1:3)+' s';return `<tr class="${r===c?'me':''}"><td>${i+1}°</td><td class="result-car-td">${ttrResultCarCell(r,r===c)}</td><td class="result-finish-time">${time}</td><td class="result-gap">${gap}</td></tr>`;}).join('');
 const panel=document.createElement('div');if(mode==='trial'){panel.className='panel resultsPanel trial-results';panel.innerHTML=`<h2>${t('trialDone')}</h2>${window.TTRModeTrial.results(race,profiles,t)}<div class="menu-row"><button class="btn" id="again">${t('again')}</button><button class="btn secondary" id="toMenu">${t('menu')}</button></div>`;$('screen').innerHTML='';$('screen').appendChild(panel);$('screen').hidden=false;$('screen').style.display='flex';$('controls').style.display='none';$('hud').style.display='none';const a=flow.resultActions(mode,navigation);$('again').onclick=a.again;$('toMenu').onclick=a.toMenu;return;}panel.className=`panel resultsPanel${compact?' compact':''}`;panel.innerHTML=`<div class="flag-tape"></div><p class="eyebrow">${race.trackId==='box-di-biliardo'?'Box di Biliardo':t('trackName')} · ${t('results')}</p><h2 class="resultTitle">${mode==='trial'?t('trialDone'):`${t('finish')}: ${place}° ${t('place')}`}</h2><div class="resultSummary"><div class="resultCard"><b>${t('place')}</b>${place}° / ${finished.length}</div><div class="resultCard"><b>${t('yourTime')}</b>${format(c.finishTime??race.time)}</div>${best?`<div class="resultCard" style="grid-column:${compact?'1 / -1':'auto'}"><b>${mode==='trial'?'TIME TRIAL':'INFO'}</b>${best}</div>`:''}</div>${mode==='career'?`<div class="career-result">${careerAward?.newUnlocks?.length?'🏆 MISSIONE COMPLETATA · '+careerAward.newUnlocks.map(id=>(window.TTRVehicleRoster||[]).find(v=>v.id===id)?.name||id).join(', '):'🏁 Progressi Carriera aggiornati'}</div>`:''}<table class="results classified ${compact?'compact':''}"><tbody>${rows}</tbody></table>${classification.some(r=>r.estimated)?`<div class="result-estimate-note">${estimatedNote}</div>`:''}<div class="menu-row"><button class="btn" id="again">${t('again')}</button>${mode==='career'?`<button class="btn secondary" id="resultMissions">${({it:'MISSIONI',en:'MISSIONS',es:'MISIONES'})[window.TTRI18N?.getLang?.()]||'MISSIONI'}</button>`:''}<button class="btn secondary" id="toMenu">${t('menu')}</button></div>${compact?'':`<p class="note">${t('demoNote')}</p>`}`;
 $('screen').innerHTML='';$('screen').appendChild(panel);$('screen').hidden=false;$('screen').style.display='flex';$('controls').style.display='none';$('hud').style.display='none';
 ttrRenderResultThumbnails(panel,completedRace);
 const actions=flow.resultActions(mode,navigation);$('again').onclick=actions.again;$('toMenu').onclick=actions.toMenu;
 const missions=$('resultMissions');if(missions)missions.onclick=()=>{actions.toMenu();$('careerAllMissions').click();};
}
 return Object.freeze({showResults,showEliminationResults,cancelMusicTimer});
 }
 window.TTRRaceResults=Object.freeze({create});
})();
