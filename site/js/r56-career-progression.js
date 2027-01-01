/* R56: one selected objective per event, independent of the frozen R51 physics.
 * Old medal IDs and replay contracts never change. The R56 marker tracks awards
 * under the new contract so historical wins retain their original car. */
(function(root){'use strict';
const old=root.TTRCareerCore;
if(!old||old.R56)return;
const kinds=['race','challenge','mastery'],elim=new Set([1,4,7,10]);
const rewards=Object.freeze({'0:race':'metrocab','2:race':'brezza','1:challenge':'titan','3:mastery':'campanella',
 '4:race':'lampo','5:challenge':'martello','7:challenge':'interceptor','6:mastery':'retrosprint',
 '8:challenge':'enduro','9:mastery':'volt','10:mastery':'hotflash','11:mastery':'cava'});
const validKey=k=>typeof k==='string'&&/^(?:[0-9]|1[01]):(?:race|challenge|mastery)$/.test(k);
const active=()=>root.TTR_R39_ROSTER===true;
function normalize(raw,on=active()){
 const s=old.normalize(raw,on);
 if(raw?.missionOrder===56&&on){s.missionOrder=56;s.r56Medals=[...new Set((Array.isArray(raw.r56Medals)?raw.r56Medals:[]).filter(k=>validKey(k)&&s.medals[k]))];}
 return s;
}
function activate(raw,on=active()){
 const s=normalize(raw,on);
 if(on&&s.missionOrder!==56){s.missionOrder=56;s.r56Medals=[];}
 return s;
}
function earned(raw,on=active()){
 const s=normalize(raw,on);
 if(s.missionOrder!==56)return old.earned(s,on);
 // R55 wins not earned under R56 still give their old promised rewards.
 const historic={...s,medals:{...s.medals}};
 for(const k of s.r56Medals)if(k.endsWith(':race'))delete historic.medals[k];
 const legacy=old.earned(historic,on).filter(id=>old.winsFor(on).includes(id));
 // Thresholds use ALL medals, not the filtered historic view.
 const specials=old.earned(s,on).filter(id=>!old.winsFor(on).includes(id));
 return [...new Set([...Object.entries(rewards).filter(([k])=>s.medals[k]).map(([,id])=>id),...legacy,...(s.legacyRosterWins||[]),...specials])];
}
function available(s,index,kind,boss=false){
 if(!old.event(s,index,boss))return false;
 if(boss)return kind==='final';
 const pos=kinds.indexOf(kind);return pos>=0&&kinds.slice(0,pos).every(k=>s.medals[index+':'+k]===true);
}
function defaultMission(s,index,boss=false){return boss?'final':kinds.find(k=>!s.medals[index+':'+k]&&available(s,index,k))||'race';}
function missionEvent(raw,index,boss=false,kind){
 const s=activate(raw),e=old.event(s,index,boss);
 return e&&s.missionOrder===56&&available(s,index,kind,boss)?{...e,mission:kind,missionOrder:56}:null;
}
const laps=(r,p)=>Array.isArray(r.lapRows)&&r.lapRows.length===3&&r.lapRows.every((l,i)=>l?.lap===i+1)?r.lapRows.filter(p).length:0;
const last=(r,p)=>laps(r,l=>l.lap===3&&p(l))===1;
const normal=r=>r.shortcuts===0&&r.failed===0&&laps(r,l=>l.shortcuts===0)===3;
const clean=row=>row.respawns===0&&row.failed===0;
const won=r=>r.roundRows.filter(row=>row.winner===r.playerId&&clean(row));
const noTurbo=r=>r.turbos===0;
const conditions=[
 [r=>normal(r)&&laps(r,l=>l.pickups>=1)===3,r=>last(r,l=>l.shortcuts>=1)&&r.pickups>=3],
 [r=>won(r).some(x=>x.ballHits===0),r=>won(r).length===3&&won(r).every(x=>x.ballHits===0)],
 [r=>normal(r)&&r.deskObstacleHits===0,r=>last(r,l=>l.shortcuts>=1)&&r.deskObstacleHits===0],
 [r=>normal(r)&&noTurbo(r),r=>last(r,l=>l.shortcuts>=1)],
 [r=>won(r).some(x=>x.pickups>=1),r=>won(r).length===3&&r.pickups>=2],
 [r=>laps(r,l=>l.lap>=2&&l.gardenBridge>=1)>=1,r=>last(r,l=>l.gardenBridge>=1&&l.gardenSaucer>=1)],
 [r=>normal(r)&&laps(r,l=>l.pickups>=1)===3&&r.turbos+r.oils+r.claws+(r.shields||0)>=2,r=>last(r,l=>l.shortcuts>=1)&&noTurbo(r)],
 [r=>won(r).some(x=>x.pickups>=1),r=>won(r).length===3&&r.pickups>=2],
 [r=>normal(r)&&laps(r,l=>l.pickups>=1)>=2,r=>last(r,l=>l.shortcuts>=1)&&r.pickups>=3],
 [r=>normal(r)&&noTurbo(r),r=>last(r,l=>l.shortcuts>=1)],
 [r=>won(r).some(x=>x.pickups>=1),r=>won(r).length===3&&r.pickups>=3],
 [r=>laps(r,l=>l.lap>=2&&l.labRack>=1&&l.labGlass>=1)>=1,r=>last(r,l=>l.labRack>=1&&l.labGlass>=1)]
];
const copy=[
 ['Percorso normale: raccogli un power-up a ogni giro','Ponte nell’ultimo giro e almeno 3 power-up raccolti'],
 ['Una manche vinta senza urti con le biglie mobili','Nessun urto con le biglie mobili nelle manche vinte'],
 ['Percorso normale senza urti con gli ostacoli della scrivania','Righello nell’ultimo giro senza urti con gli ostacoli della scrivania'],
 ['Percorso normale senza usare il turbo','Ponte di schiuma della vasca nell’ultimo giro'],
 ['Una manche pulita vinta con un power-up raccolto','Almeno 2 power-up raccolti'],
 ['Ponte delle ninfee dopo l’apertura','Ponte delle ninfee e sottovaso nel terzo giro'],
 ['Percorso normale: un power-up per giro e almeno 2 utilizzati (scudo incluso)','Nastro della cassa nell’ultimo giro senza turbo'],
 ['Una manche pulita vinta con un power-up raccolto','Almeno 2 power-up raccolti'],
 ['Percorso normale: raccogli power-up in almeno 2 giri','Castello nell’ultimo giro e almeno 3 power-up raccolti'],
 ['Percorso normale senza usare il turbo','Asse da stiro nell’ultimo giro'],
 ['Una manche pulita vinta con un power-up raccolto','Almeno 3 power-up raccolti'],
 ['Entrambe le scorciatoie nello stesso giro dopo l’apertura','Entrambe le scorciatoie nel terzo giro']
];
const translations={
 "DUELLO FINALE":["FINAL DUEL","DUELO FINAL","FINALES DUELL","DUEL FINAL","DUELO FINAL"],
 "COMPLETATO":["COMPLETE","COMPLETADO","ABGESCHLOSSEN","TERMINÉ","CONCLUÍDO"],
 "MISSIONE COMPLETATA":["MISSION COMPLETE","MISIÓN COMPLETADA","MISSION ABGESCHLOSSEN","MISSION RÉUSSIE","MISSÃO CONCLUÍDA"],
 "MISSIONE NON COMPLETATA":["MISSION INCOMPLETE","MISIÓN INCOMPLETA","MISSION NICHT ABGESCHLOSSEN","MISSION NON RÉUSSIE","MISSÃO INCOMPLETA"],
 "MISSIONE GIÀ COMPLETATA":["MISSION ALREADY COMPLETE","MISIÓN YA COMPLETADA","MISSION BEREITS ABGESCHLOSSEN","MISSION DÉJÀ RÉUSSIE","MISSÃO JÁ CONCLUÍDA"],
 "VITTORIA": [
  "VICTORY",
  "VICTORIA",
  "SIEG",
  "VICTOIRE",
  "VITÓRIA"
 ],
 "SFIDA": [
  "CHALLENGE",
  "DESAFÍO",
  "HERAUSFORDERUNG",
  "DÉFI",
  "DESAFIO"
 ],
 "MAESTRIA": [
  "MASTERY",
  "MAESTRÍA",
  "MEISTERSCHAFT",
  "MAÎTRISE",
  "MAESTRIA"
 ],
 "Almeno 2 punti; vinci una manche senza respawn né scorciatoie fallite": [
  "At least 2 points; win a round without respawns or failed shortcuts",
  "Al menos 2 puntos; gana una ronda sin reaparecer ni fallar atajos",
  "Mindestens 2 Punkte; gewinne eine Runde ohne Respawn oder verfehlte Abkürzung",
  "Au moins 2 points ; gagne une manche sans réapparition ni raccourci raté",
  "Pelo menos 2 pontos; vence uma ronda sem reaparecer nem falhar atalhos"
 ],
 "Vinci 3 manche senza respawn né scorciatoie fallite": [
  "Win 3 rounds without respawns or failed shortcuts",
  "Gana 3 rondas sin reaparecer ni fallar atajos",
  "Gewinne 3 Runden ohne Respawn oder verfehlte Abkürzung",
  "Gagne 3 manches sans réapparition ni raccourci raté",
  "Vence 3 rondas sem reaparecer nem falhar atalhos"
 ],
 "Percorso normale: raccogli un power-up a ogni giro": [
  "Main route: collect a power-up each lap",
  "Ruta normal: recoge un potenciador en cada vuelta",
  "Hauptstrecke: sammle ein Power-up pro Runde",
  "Parcours normal : ramasse un bonus par tour",
  "Percurso normal: recolhe um power-up por volta"
 ],
 "Ponte nell’ultimo giro e almeno 3 power-up raccolti": [
  "Bridge on the last lap; collect at least 3 power-ups",
  "Puente en la última vuelta; recoge al menos 3 potenciadores",
  "Brücke in der letzten Runde; sammle mindestens 3 Power-ups",
  "Pont au dernier tour ; ramasse au moins 3 bonus",
  "Ponte na última volta; recolhe pelo menos 3 power-ups"
 ],
 "Una manche vinta senza urti con le biglie mobili": [
  "Win one round without hitting moving balls",
  "Gana una ronda sin chocar con bolas móviles",
  "Gewinne eine Runde ohne Kontakt mit beweglichen Kugeln",
  "Gagne une manche sans heurter les billes mobiles",
  "Vence uma ronda sem bater nas bolas móveis"
 ],
 "Nessun urto con le biglie mobili nelle manche vinte": [
  "No moving-ball hits in won rounds",
  "Sin golpes con bolas móviles en las rondas ganadas",
  "Kein Kugelkontakt in gewonnenen Runden",
  "Aucun choc avec les billes mobiles dans les manches gagnées",
  "Sem choques com bolas móveis nas rondas vencidas"
 ],
 "Percorso normale senza urti con gli ostacoli della scrivania": [
  "Main route without hitting desk obstacles",
  "Ruta normal sin chocar con obstáculos del escritorio",
  "Hauptstrecke ohne Schreibtischhindernisse zu treffen",
  "Parcours normal sans heurter les obstacles du bureau",
  "Percurso normal sem bater nos obstáculos da secretária"
 ],
 "Righello nell’ultimo giro senza urti con gli ostacoli della scrivania": [
  "Ruler on the last lap without hitting desk obstacles",
  "Regla en la última vuelta sin golpear obstáculos del escritorio",
  "Lineal in der letzten Runde ohne Hindernisse zu treffen",
  "Règle au dernier tour sans heurter les obstacles du bureau",
  "Régua na última volta sem bater nos obstáculos da secretária"
 ],
 "Percorso normale senza usare il turbo": [
  "Main route without using turbo",
  "Ruta normal sin usar turbo",
  "Hauptstrecke ohne Turbo",
  "Parcours normal sans turbo",
  "Percurso normal sem usar turbo"
 ],
 "Ponte di schiuma della vasca nell’ultimo giro": [
  "Bathtub foam bridge on the last lap",
  "Puente de espuma de la bañera en la última vuelta",
  "Schaumbrücke der Badewanne in der letzten Runde",
  "Pont de mousse de la baignoire au dernier tour",
  "Ponte de espuma da banheira na última volta"
 ],
 "Una manche pulita vinta con un power-up raccolto": [
  "Win a clean round and collect a power-up",
  "Gana una ronda limpia y recoge un potenciador",
  "Gewinne eine saubere Runde mit einem Power-up",
  "Gagne une manche propre en ramassant un bonus",
  "Vence uma ronda limpa recolhendo um power-up"
 ],
 "Almeno 2 power-up raccolti": [
  "Collect at least 2 power-ups",
  "Recoge al menos 2 potenciadores",
  "Sammle mindestens 2 Power-ups",
  "Ramasse au moins 2 bonus",
  "Recolhe pelo menos 2 power-ups"
 ],
 "Ponte delle ninfee dopo l’apertura": [
  "Lily-pad bridge after it opens",
  "Puente de nenúfares tras abrirse",
  "Seerosenbrücke nach der Öffnung",
  "Pont de nénuphars après son ouverture",
  "Ponte de nenúfares após a abertura"
 ],
 "Ponte delle ninfee e sottovaso nel terzo giro": [
  "Lily-pad bridge and plant saucer on lap three",
  "Puente de nenúfares y plato de maceta en la tercera vuelta",
  "Seerosenbrücke und Untersetzer in Runde drei",
  "Pont de nénuphars et soucoupe au troisième tour",
  "Ponte de nenúfares e prato do vaso na terceira volta"
 ],
 "Percorso normale: un power-up per giro e almeno 2 utilizzati (scudo incluso)": [
  "Main route: one power-up each lap; use at least 2 (shield counts)",
  "Ruta normal: un potenciador por vuelta; usa al menos 2 (escudo incluido)",
  "Hauptstrecke: ein Power-up pro Runde; nutze mindestens 2 (Schild zählt)",
  "Parcours normal : un bonus par tour ; utilise au moins 2 (bouclier inclus)",
  "Percurso normal: um power-up por volta; usa pelo menos 2 (escudo incluído)"
 ],
 "Nastro della cassa nell’ultimo giro senza turbo": [
  "Checkout belt on the final lap, no turbo",
  "Cinta de caja en la última vuelta sin turbo",
  "Kassenband in der letzten Runde ohne Turbo",
  "Tapis de caisse au dernier tour sans turbo",
  "Tapete da caixa na última volta sem turbo"
 ],
 "Percorso normale: raccogli power-up in almeno 2 giri": [
  "Main route: collect power-ups on at least 2 laps",
  "Ruta normal: recoge potenciadores en al menos 2 vueltas",
  "Hauptstrecke: Power-ups in mindestens 2 Runden sammeln",
  "Parcours normal : ramasse des bonus sur au moins 2 tours",
  "Percurso normal: recolhe power-ups em pelo menos 2 voltas"
 ],
 "Castello nell’ultimo giro e almeno 3 power-up raccolti": [
  "Castle on the last lap; collect at least 3 power-ups",
  "Castillo en la última vuelta; recoge al menos 3 potenciadores",
  "Burg in der letzten Runde; sammle mindestens 3 Power-ups",
  "Château au dernier tour ; ramasse au moins 3 bonus",
  "Castelo na última volta; recolhe pelo menos 3 power-ups"
 ],
 "Asse da stiro nell’ultimo giro": [
  "Ironing board on the last lap",
  "Tabla de planchar en la última vuelta",
  "Bügelbrett in der letzten Runde",
  "Planche à repasser au dernier tour",
  "Tábua de engomar na última volta"
 ],
 "Almeno 3 power-up raccolti": [
  "Collect at least 3 power-ups",
  "Recoge al menos 3 potenciadores",
  "Sammle mindestens 3 Power-ups",
  "Ramasse au moins 3 bonus",
  "Recolhe pelo menos 3 power-ups"
 ],
 "Entrambe le scorciatoie nello stesso giro dopo l’apertura": [
  "Both shortcuts on the same lap after they open",
  "Ambos atajos en la misma vuelta tras abrirse",
  "Beide Abkürzungen nach Öffnung in derselben Runde",
  "Les deux raccourcis au même tour après ouverture",
  "Ambos os atalhos na mesma volta após a abertura"
 ],
 "Entrambe le scorciatoie nel terzo giro": [
  "Both shortcuts on lap three",
  "Ambos atajos en la tercera vuelta",
  "Beide Abkürzungen in Runde drei",
  "Les deux raccourcis au troisième tour",
  "Ambos os atalhos na terceira volta"
 ]
};
function missionText(t,lang){return translations[t]?.[['en','es','de','fr','pt'].indexOf(lang)]??t;}
function resultText(e,award,lang){if(e?.missionOrder!==56||!award)return null;
 const label=missionText(({race:'VITTORIA',challenge:'SFIDA',mastery:'MAESTRIA',final:'DUELLO FINALE'})[e.mission],lang);
 const earnedNow=award.newMedals?.length||e.boss&&award.newUnlocks?.includes('neon');
 const had=e.boss?award.state?.finalWon:award.state?.medals?.[e.index+':'+e.mission];
 return label+' · '+missionText(earnedNow?'MISSIONE COMPLETATA':had?'MISSIONE GIÀ COMPLETATA':'MISSIONE NON COMPLETATA',lang);
}
function qualifies(r,index,kind){
 if(kind==='race'||kind==='final')return r.place===1;
 const c=conditions[index];if(!c)return false;
 if(elim.has(index)){
  if(!Array.isArray(r.roundRows)||!Array.isArray(r.scores))return false;
  return kind==='challenge'?r.scores[r.playerId]>=2&&won(r).length>=1&&c[0](r):
   kind==='mastery'&&r.place===1&&won(r).length===3&&c[1](r);
 }
 return kind==='challenge'?r.place<=3&&r.respawns===0&&c[0](r):
  kind==='mastery'&&r.place===1&&r.respawns===0&&r.failed===0&&c[1](r);
}
function applyResult(raw,r,on=active()){
 if(r?.missionOrder!==56&&r?.mission===undefined){
  const res=old.applyResult(raw,r,on);
  if(raw?.missionOrder!==56||!on)return res;
  const before=earned(raw,on);res.state={...res.state,missionOrder:56,r56Medals:normalize(raw,on).r56Medals};
  if(res.accepted){res.newUnlocks=earned(res.state,on).filter(id=>!before.includes(id));res.state.lastEarned=res.newUnlocks;
   res.state.pendingUnlocks=[...new Set([...normalize(raw,on).pendingUnlocks,...res.newUnlocks])];}
  return res;
 }
 const s=activate(raw,on),bad={accepted:false,state:s,newMedals:[],newUnlocks:[]};
 if(!on||r?.missionOrder!==56||r.scene!==old.R51_CAREER_SCENE||r.careerVersion!==2||!available(s,r.trackIndex,r.mission,r.boss===true))return bad;
 // The old engine remains the trusted structural validator; ignore its medal output.
 const check=old.applyResult(s,r,on);
 if(!check.accepted)return bad;
 const before=earned(s,on),key=r.trackIndex+':'+r.mission,newMedals=[];
 s.finishes=check.state.finishes;s.podiums=check.state.podiums;s.wins=check.state.wins;
 if(qualifies(r,r.trackIndex,r.mission)){
  if(r.boss)s.finalWon=true;
  else if(!s.medals[key]){s.medals[key]=true;s.r56Medals.push(key);newMedals.push(key);}
 }
 const newUnlocks=earned(s,on).filter(id=>!before.includes(id));s.lastEarned=newUnlocks;s.pendingUnlocks=[...new Set([...s.pendingUnlocks,...newUnlocks])];
 return {accepted:true,state:s,newMedals,newUnlocks};
}
function quests(raw,scene){
 if(raw?.missionOrder!==56||!active()||scene!==old.R51_CAREER_SCENE)return old.quests(raw,scene);
 const s=activate(raw),rows=old.quests(s,scene);
 return rows.map(q=>{
  if(!validKey(q.id))return q;
  const [i,k]=q.id.split(':'),index=Number(i),type=kinds.indexOf(k);
  const title=type===0?'Vinci la gara':(elim.has(index)?type===1?'Almeno 2 punti; vinci una manche senza respawn né scorciatoie fallite':'Vinci 3 manche senza respawn né scorciatoie fallite':type===1?'Podio senza respawn':'Vittoria senza respawn né scorciatoie fallite')+' · '+copy[index][type-1];
  return {...q,title:old.trackNames[index]+' · '+title,car:rewards[q.id]||null,available:available(s,index,k)};
 });
}
root.TTRCareerCore=Object.freeze({...old,R56:true,normalize,activate,earned,applyResult,quests,missionEvent,defaultMission,availableMission:available,missionRewards:rewards,missionText,resultText,missionSatisfied:(r,kind)=>qualifies(r,r.trackIndex,kind)});
})(globalThis);
