/* R58: screens share the established career panel, colors, rewards, preview and navigation. */
(function(root){
'use strict';
const P=root.TTRCareerCups,C=root.TTRCareerCore,L=root.TTRLegendRules;if(!P||!C||!L)return;
const langs=['it','en','es','de','fr','pt'];
const words={
 legend:['LEGGENDA','LEGEND','LEYENDA','LEGENDE','LÉGENDE','LENDA'],
 legendChallenge:['SFIDE AVANZATE','ADVANCED CHALLENGES','DESAFÍOS AVANZADOS','FORTGESCHRITTENE HERAUSFORDERUNGEN','DÉFIS AVANCÉS','DESAFIOS AVANÇADOS'],
 legendUnlock:['Disponibile dopo Neon Challenge','Available after Neon Challenge','Disponible tras Neon Challenge','Nach Neon Challenge verfügbar','Disponible après Neon Challenge','Disponível após Neon Challenge'],
 legendPrize:['Completa 6 sfide per ottenere lo stemma','Complete 6 challenges to earn the badge','Completa 6 desafíos para ganar el emblema','Schließe 6 Herausforderungen für das Abzeichen ab','Termine 6 défis pour gagner le badge','Conclui 6 desafios para obter o emblema'],
 cleanWin:['Vinci senza respawn o scorciatoie fallite','Win without respawns or failed shortcuts','Gana sin reaparecer ni fallar atajos','Gewinne ohne Respawns oder misslungene Abkürzungen','Gagne sans réapparition ni raccourci raté','Vence sem reaparecer nem falhar atalhos'],
 cleanRounds:['Primi 2 · vinci 2 manche pulite · zero respawn e scorciatoie fallite','Top 2 · win 2 clean rounds · no respawns or failed shortcuts','Top 2 · gana 2 rondas limpias · sin reaparecer ni fallar atajos','Top 2 · 2 saubere Runden gewinnen · keine Respawns oder verfehlten Abkürzungen','Top 2 · gagne 2 manches propres · sans réapparition ni raccourci raté','Top 2 · vence 2 rondas limpas · sem reaparecer nem falhar atalhos'],
 duelWin:['Vinci il duello a parità di vettura','Win the one-make duel','Gana el duelo monomarca','Gewinne das Markenduell','Gagne le duel monomarque','Vence o duelo monomarca'],
 cleanPodium:['Podio · zero turbo, respawn e scorciatoie fallite','Podium · no boost, respawns or failed shortcuts','Podio · sin turbo, reapariciones ni atajos fallidos','Podium · ohne Turbo, Respawns oder verfehlte Abkürzungen','Podium · sans turbo, réapparition ni raccourci raté','Pódio · sem turbo, reaparecer ou atalhos falhados'],
 prizes:['PREMI','REWARDS','PREMIOS','BELOHNUNGEN','RÉCOMPENSES','PRÉMIOS'],
 masteryPrizes:['PREMI MAESTRIA','MASTERY REWARDS','PREMIOS DE MAESTRÍA','MEISTERSCHAFTSBELOHNUNGEN','RÉCOMPENSES MAÎTRISE','PRÉMIOS DE MAESTRIA'],
 equipped:['EQUIPAGGIATO','EQUIPPED','EQUIPADO','AUSGERÜSTET','ÉQUIPÉ','EQUIPADO'],
 equip:['EQUIPAGGIA','EQUIP','EQUIPAR','AUSRÜSTEN','ÉQUIPER','EQUIPAR'],
 remove:['RIMUOVI','REMOVE','QUITAR','ENTFERNEN','RETIRER','REMOVER'],
 planned:['IN PREPARAZIONE','IN DEVELOPMENT','EN PREPARACIÓN','IN ENTWICKLUNG','EN PRÉPARATION','EM PREPARAÇÃO'],
 device:['Valido sul dispositivo','Available on this device','Disponible en este dispositivo','Auf diesem Gerät verfügbar','Disponible sur cet appareil','Disponível neste dispositivo'],
 online:['Valido online','Available online','Disponible en línea','Online verfügbar','Disponible en ligne','Disponível online'],
 cosmeticsOnly:['SOLO PREMI ESTETICI · NON NELLE CASSE','COSMETIC REWARDS ONLY · NOT IN CRATES','SOLO COSMÉTICOS · NO EN CAJAS','NUR KOSMETIK · NICHT IN KISTEN','COSMÉTIQUES UNIQUEMENT · HORS CAISSES','SÓ COSMÉTICOS · NÃO NAS CAIXAS'],
 cup:['COPPA','CUP','COPA','POKAL','COUPE','TAÇA'],special:['SPECIALIZZAZIONI','SPECIALIZATIONS','ESPECIALIZACIONES','SPEZIALISIERUNGEN','SPÉCIALISATIONS','ESPECIALIZAÇÕES'],
 mastery:['MAESTRIE','MASTERIES','MAESTRÍAS','MEISTERSCHAFTEN','MAÎTRISES','MAESTRIAS'],
 stages:['TAPPE','STAGES','ETAPAS','ETAPPEN','ÉTAPES','ETAPAS'],
 top:['Qualificati nei primi 2','Finish in the top 2','Queda entre los 2 primeros','Unter die ersten 2 kommen','Termine dans les 2 premiers','Termina nos 2 primeiros'],
 choose:['Completa una specializzazione a scelta','Complete one specialization of your choice','Completa una especialización a elegir','Schließe eine Spezialisierung ab','Termine une spécialisation au choix','Conclui uma especialização à escolha'],
 qualified:['QUALIFICATO','QUALIFIED','CLASIFICADO','QUALIFIZIERT','QUALIFIÉ','QUALIFICADO'],
 gold:['ORO','GOLD','ORO','GOLD','OR','OURO'],
 locked:['BLOCCATO','LOCKED','BLOQUEADO','GESPERRT','VERROUILLÉ','BLOQUEADO'],
 retry:['RECUPERA TAPPA','RETRY STAGE','REPETIR ETAPA','ETAPPE WIEDERHOLEN','REJOUER ÉTAPE','REPETIR ETAPA'],
 optional:['FACOLTATIVO','OPTIONAL','OPCIONAL','OPTIONAL','FACULTATIF','OPCIONAL'],
 trial:['PROVA A TEMPO','TIME TRIAL','CONTRARRELOJ','ZEITFAHREN','CONTRE-LA-MONTRE','CONTRARRELÓGIO'],
 duel:['DUELLO MONOMARCA','ONE-MAKE DUEL','DUELO MONOMARCA','MARKENDUELL','DUEL MONOMARQUE','DUELO MONOMARCA'],
 noRespawn:['Zero respawn','No respawns','Sin reaparecer','Keine Respawns','Aucune réapparition','Sem reaparecer'],
 loan:['PRESTITO VOLT GX · SOLO DUELLO','VOLT GX LOAN · DUEL ONLY','PRÉSTAMO VOLT GX · SOLO DUELO','VOLT GX LEIHFAHRZEUG · NUR DUELL','PRÊT VOLT GX · DUEL SEULEMENT','EMPRÉSTIMO VOLT GX · SÓ DUELO'],
 passed:['OBIETTIVO RAGGIUNTO','TARGET ACHIEVED','OBJETIVO SUPERADO','ZIEL ERREICHT','OBJECTIF ATTEINT','OBJETIVO CONCLUÍDO'],
 failed:['OBIETTIVO NON RAGGIUNTO','TARGET NOT ACHIEVED','OBJETIVO NO SUPERADO','ZIEL NICHT ERREICHT','OBJECTIF NON ATTEINT','OBJETIVO NÃO CONCLUÍDO'],
 recorded:['RISULTATO REGISTRATO','RESULT RECORDED','RESULTADO REGISTRADO','ERGEBNIS GESPEICHERT','RÉSULTAT ENREGISTRÉ','RESULTADO REGISTADO'],
 progress:['PROGRESSI','PROGRESS','PROGRESO','FORTSCHRITT','PROGRESSION','PROGRESSO'],
 player:['TU','YOU','TÚ','DU','TOI','TU'],
 rank:['CLASSIFICA COPPA','CUP STANDINGS','CLASIFICACIÓN COPA','POKALWERTUNG','CLASSEMENT COUPE','CLASSIFICAÇÃO TAÇA'],
 win:['Vinci','Win','Gana','Gewinne','Gagne','Vence'],
 target:['OBIETTIVO','TARGET','OBJETIVO','ZIEL','OBJECTIF','OBJETIVO'],
 unlocks:['SBLOCCHI','UNLOCKS','DESBLOQUEOS','FREISCHALTUNGEN','DÉBLOCAGES','DESBLOQUEIOS'],
 all:['100% CARRIERA','100% CAREER','100% CARRERA','100% KARRIERE','100% CARRIÈRE','100% CARREIRA'],
 medals:['medaglie','medals','medallas','Medaillen','médailles','medalhas'],
 finalGate:['Qualificati nelle tre coppe e ottieni una specializzazione per ciascuna','Qualify in all three cups and complete one specialization in each','Clasifícate en las tres copas y completa una especialización en cada una','Qualifiziere dich in allen drei Pokalen und schließe je eine Spezialisierung ab','Qualifie-toi aux trois coupes et termine une spécialisation par coupe','Qualifica-te nas três taças e conclui uma especialização em cada'],
 allDetails:['36 medaglie, 9 specializzazioni, 3 ori e finale','36 medals, 9 specializations, 3 golds and final','36 medallas, 9 especializaciones, 3 oros y final','36 Medaillen, 9 Spezialisierungen, 3 Goldpokale und Finale','36 médailles, 9 spécialisations, 3 ors et finale','36 medalhas, 9 especializações, 3 ouros e final'],
 more:['Migliora soltanto una tappa non vinta','Improve only a stage you did not win','Mejora solo una etapa que no ganaste','Verbessere nur eine nicht gewonnene Etappe','Améliore seulement une étape non gagnée','Melhora só uma etapa não vencida']
};
const w=k=>words[k]?.[Math.max(0,langs.indexOf(root.TTRI18N.getLang?.()))]||k;
const T=k=>root.TTRI18N.ui(k),time=ms=>Math.floor(ms/60000)+':'+String(Math.floor(ms/1000)%60).padStart(2,'0');
const drivers=['','Kai Blaze','Mia Drift','Rex Volt','Luna Rush','Max Nitro','Zoe Apex','Nico Dash'];
function pilot(slot){return slot===0?w('player'):root.TTRR45Drivers?.cpu(slot)?.name||drivers[slot]||'CPU '+slot;}
function descriptions(s,i,esc){
 return C.quests(s,P.SCENE).filter(q=>q.id.startsWith(i+':')).map(q=>{
  const k=q.id.split(':')[1];let desc=q.title.split(' · ').slice(1).join(' · ');
  if(k==='mastery'&&i===7)desc='Podio nei primi 2 · 2 manche pulite vinte · 2 power-up raccolti · zero respawn e scorciatoie fallite';
  if(k==='mastery'&&i===8)desc='Primi 2 · scorciatoia nei giri 2 e 3 · 3 power-up raccolti · zero respawn e scorciatoie fallite';
  return '<div class="c19-objective '+(s.medals[q.id]?'done':'')+'"><b>'+esc(C.missionText(({race:'VITTORIA',challenge:'SFIDA',mastery:'MAESTRIA'})[k],root.TTRI18N.getLang?.()))+(s.medals[q.id]?' ✓':'')+'</b><span>'+esc(desc.split(' · ').map(x=>C.missionText(T(x),root.TTRI18N.getLang?.())).join(' · '))+'</span></div>';
 }).join('');
}
function legendText(e){return e.kind==='trial'?'≤ '+time(e.targetMs)+' · '+w('noRespawn'):w(({ 'clean-win':'cleanWin','clean-rounds':'cleanRounds','duel-win':'duelWin','no-turbo-podium':'cleanPodium'})[e.objective]);}
function render({state:s,view,tier,tab,selection,chosen,title,button,icon,esc,medalRow,name,thumb,masteryNote=''}){
 const c=P.CUPS[tier],progress=s.r58.cups[tier];
 if(view==='home'){
  const tiers=P.CUPS.map((c,i)=>{const a=s.r58.cups[i],open=P.cupOpen(s,i);return '<button class="c19-tier t'+i+'" data-action="tier:'+i+'" '+(open?'':'disabled')+'><span class="c19-trophy">'+icon(['trophy','shield','crown'][i])+(open?'':icon('lock','c19-tier-lock'))+'</span><b>'+w('cup')+' '+c.name.toUpperCase()+'</b><small>'+a.legs.length+'/4 '+w('stages')+' · '+(a.champion?w('gold'):a.passed?w('qualified'):w('top'))+'</small><span class="c19-progress"><i style="width:'+25*a.legs.length+'%"></i></span><em>'+SPECIALtext(s,i,esc)+'</em></button>';}).join('');
  return title(T('CARRIERA'))+'<div class="c19-tiers">'+tiers+'</div><div class="r58-final-grid"><button class="c19-boss" data-action="boss" '+(P.finalOpen(s)?'':'disabled')+'><span class="c19-boss-icon">'+icon('neon')+'</span><span><b>NEON CHALLENGE</b><small>'+esc(s.finalWon?T('Sfida vinta · Neon EV sbloccata'):w('finalGate'))+'</small></span><strong>'+icon(P.finalOpen(s)?'next':'lock')+'</strong></button><button class="c19-boss r58-legend-boss" data-action="legend" '+(s.finalWon?'':'disabled')+'><span class="c19-boss-icon">'+icon('crown')+'</span><span><b>'+w('legend')+'</b><small>'+esc(s.finalWon?L.count(s)+'/6 · '+w('legendChallenge'):w('legendUnlock'))+'</small></span><strong>'+icon(s.finalWon?'next':'lock')+'</strong></button></div><footer class="c19-foot">'+button('continue',T('CONTINUA'))+button('collection',T('COLLEZIONE'))+button('missions',T('MISSIONI'))+button('stats',T('STATISTICHE'))+button('masteryRewards',w('prizes'))+'</footer>';
 }
 if(view==='masteryRewards'){
  const M=root.TTRMasteryRewards,R=root.TTRR45RewardCatalog,n=M.count(s),owned=M.earned(s),chosen=M.choices(s),cert=root.TTRR45CareerProofs?.status?.()?.certified,verified=M.earned(cert);
  const cards=M.ids.map((id,i)=>{const a=R.byId(id),isOwned=owned.includes(id),on=chosen[a.kind]===id,threshold=M.thresholds[i];
   const subtitle=threshold===null?L.count(s)+'/6 '+w('legendChallenge').toLowerCase():Math.min(n,threshold)+'/'+threshold+' '+w('mastery').toLowerCase();
   return '<article class="r58-mastery-card '+(isOwned?'':'locked')+'"><div class="r58-mastery-art"><img alt="" src="assets/rewards-s1-r1/'+id+'.webp" '+(isOwned?'':'class="locked-art"')+'>'+(isOwned?'':icon('lock','r58-mastery-lock'))+'</div><b>'+esc(a.name)+'</b><small>'+esc(subtitle)+'</small><small>'+esc(isOwned?(verified.includes(id)?w('online'):w('device')):w('locked'))+'</small>'+button('masteryEquip:'+id,on?w('remove'):w('equip'),isOwned?'':'disabled')+'</article>';
  }).join('');
  return title(w('masteryPrizes'),w('cosmeticsOnly'))+'<div class="r58-mastery-grid">'+cards+'</div><footer class="c19-foot r58-mastery-foot"><span role="status">'+esc(masteryNote||n+'/12 '+w('mastery'))+'</span>'+'</footer>';
 }
 if(view==='legend'){
  const cards=L.list.map(e=>{const done=s.r58.legend[e.id],open=P.available(s,e.id);return '<button class="c19-track r58-legend-card" data-action="r58event:'+e.id+'" '+(open?'':'disabled')+'><canvas width="170" height="82" data-track="'+e.index+'"></canvas><div><b>'+esc(C.trackNames[e.index])+(done?' ✓':'')+'</b><small>'+esc(legendText(e))+'</small><small>'+esc(name(e.car))+' · '+(e.kind==='trial'?w('trial'):e.objective==='duel-win'?w('duel'):w('legend'))+'</small></div></button>';}).join('');
  return title(w('legend'),w('legendPrize'))+'<div class="r58-legend-grid">'+cards+'</div><footer class="c19-foot r58-legend-foot"><span>'+L.count(s)+'/6 · '+w('legendChallenge')+'</span>'+button('masteryRewards',w('prizes'))+'</footer>';
 }
 if(view==='tier'){
  const nav='<div class="r58-tabs">'+[['cup','cup'],['special','special'],['mastery','mastery']].map(([k,v])=>button('r58tab:'+k,w(v),'class="'+(tab===k?'selected':'')+'"')).join('')+'</div>';
  if(tab==='special'){
   const cards=P.SPECIAL[tier].map(id=>{const e=P.parse(id),ok=P.available(s,id),done=s.r58.bonus[id];return '<button class="c19-track r58-special" data-action="r58event:'+id+'" '+(ok?'':'disabled')+'><canvas width="200" height="104" data-track="'+e.index+'"></canvas><span class="c19-track-name">'+esc(C.trackNames[e.index])+'</span><b>'+w(e.kind==='trial'?'trial':'duel')+'</b><small>'+esc(e.kind==='trial'?'≤ '+time(e.targetMs)+' · '+w('noRespawn'):w('win')+' · 3 '+T('giri'))+'</small><small>'+esc(name(P.cars[e.index]))+' '+(done?'✓':'')+'</small></button>';}).join('');
   return title(c.name.toUpperCase(),w('choose'))+nav+'<div class="r58-card-grid r58-three">'+cards+'</div><footer class="c19-foot">'+button('collection',T('COLLEZIONE'))+'</footer>';
  }
  if(tab==='mastery'){
   return title(c.name.toUpperCase(),w('optional'))+nav+'<div class="c19-tracks">'+c.tracks.map(i=>'<button class="c19-track" data-action="r58event:technical-'+i+'" '+(P.available(s,'technical-'+i)?'':'disabled')+'><canvas width="200" height="104" data-track="'+i+'"></canvas><span class="c19-track-name">'+esc(C.trackNames[i])+'</span><span class="c19-medals">'+medalRow(i)+'</span><small>'+w('mastery')+'</small></button>').join('')+'</div><footer class="c19-foot">'+button('collection',T('COLLEZIONE'))+'</footer>';
  }
  const scores=P.score(progress.legs,c.racers);
  const cards=c.tracks.map((i,j)=>{const id=c.id+'-'+j,done=progress.legs[j],retry=!!done&&P.available(s,id,true),open=P.available(s,id);return '<button class="c19-track" data-action="r58event:'+id+(retry?':retry':'')+'" '+(open||retry?'':'disabled')+'><canvas width="200" height="104" data-track="'+i+'"></canvas><span class="c19-track-name">'+esc(C.trackNames[i])+'</span><span class="c19-medals">'+medalRow(i)+'</span><small>'+(done?'#'+(done.order.indexOf(0)+1)+' · '+(retry?w('retry'):'✓'):(open?'→ '+w('target'):w('locked')))+'</small></button>';}).join('');
  return title(c.name.toUpperCase(),w('top'))+nav+'<div class="c19-tracks r58-cuptracks">'+cards+'</div><div class="r58-standing"><b>'+w('rank')+'</b>'+scores.order.map((id,j)=>'<span class="'+(id===0?'me':'')+'">'+(j+1)+' · '+esc(pilot(id))+' '+scores.pts[id]+' pt</span>').join('')+'</div><footer class="c19-foot">'+button('collection',T('COLLEZIONE'))+'</footer>';
 }
 if(view==='event'){
  const p=P.parse(selection.id),e=P.event(s,selection.id,selection.retry,chosen);if(!e)return title(T('CARRIERA'))+'<footer class="c19-foot">'+button('back',T('INDIETRO'))+'</footer>';
  const cars=e.boss?[...new Set([...P.owned(s).filter(id=>id!=='neon'),'volt'])]:[e.car];
  const info=p.legend?'<div class="c19-objective boss"><b>'+w('legend')+' · '+w('target')+'</b><span>'+esc(legendText(p))+'</span></div>':e.kind==='trial'?'<div class="c19-objective"><b>'+w('trial')+'</b><span>≤ '+time(e.targetMs)+' · '+w('noRespawn')+'</span></div>':e.boss?'<div class="c19-objective"><b>NEON CHALLENGE</b><span>'+esc(T('Batti Neon EV: primo a 5 punti. Nessuna altra CPU. La vittoria sblocca Neon EV.'))+'</span></div>':p.kind==='rival'?'<div class="c19-objective"><b>'+w('duel')+'</b><span>'+w('win')+' · 3 '+T('giri')+'</span></div>':descriptions(s,p.index,esc);
  return title(e.boss?'NEON CHALLENGE':C.trackNames[p.index],p.legend?w('legend'):selection.retry?w('retry'):e.kind==='trial'?w('trial'):p.kind==='rival'?w('duel'):w('cup')+' '+P.CUPS[p.tier].name.toUpperCase())+'<div class="c19-event"><div class="c19-event-map"><canvas width="330" height="180" data-track="'+p.index+'"></canvas><b>'+esc(name(e.car))+' · '+(e.kind==='trial'?time(e.targetMs):e.eventMode==='elimination'?e.goal+' pt · '+T('Eliminazione'):'3 '+T('giri'))+'</b><small>'+esc(e.boss&&!P.owned(s).includes(e.car)?w('loan'):p.legend?w('optional')+' · '+w('legend'):selection.retry?w('more'):w('optional')+' · '+w('mastery'))+'</small></div><div class="c19-objectives">'+info+'</div></div><footer class="c19-foot"><div class="c19-picker">'+(cars.length>1?button('prevCar','‹'):'')+'<div class="rc25-picker-center">'+thumb(e.car)+'<span><small>'+T('VETTURA')+'</small><b>'+esc(name(e.car))+'</b></span></div>'+(cars.length>1?button('nextCar','›'):'')+'</div>'+button('start',T('AVVIA GARA'),'class="primary"')+'</footer>';
 }
 if(view==='missions'){
  const textRule=k=>k.includes(':')?C.trackNames[+k.split(':')[0]]+' · '+C.missionText(({race:'VITTORIA',challenge:'SFIDA',mastery:'MAESTRIA'})[k.split(':')[1]],root.TTRI18N.getLang?.()):C.trackNames[P.parse(k).index]+' · '+w(P.parse(k).kind==='trial'?'trial':'duel');
  const rows=P.RULES.map(([id,t,a,b])=>[id,[...(t===null?[]:[P.CUPS[t].name+' · '+w('top')]),...a.map(textRule),...(b?[b.map(textRule).join(' / ')]:[])].join(' + ')]).concat([['tempesta','9 '+w('medals')],['apex','21 '+w('medals')],['behemoth','30 '+w('medals')],['neon','NEON CHALLENGE']]);
  return title(T('MISSIONI'),w('unlocks'))+'<div class="r58-unlocks">'+rows.map(([id,desc])=>'<article class="c19-objective">'+thumb(id)+'<div><b>'+esc(name(id))+(P.owned(s).includes(id)?' ✓':'')+'</b><span>'+esc(desc)+'</span></div></article>').join('')+'<article class="c19-objective"><b>'+w('all')+(P.complete(s)?' ✓':'')+'</b><span>'+w('allDetails')+'</span></article></div><footer class="c19-foot">'+button('collection',T('COLLEZIONE'))+'</footer>';
 }
 return null;
}
function SPECIALtext(s,i,esc){return esc(P.certified(s,i)?w('qualified')+' ✓':w('choose'));}
root.TTRCareerCupUI=Object.freeze({render,pilot,w});
})(globalThis);
