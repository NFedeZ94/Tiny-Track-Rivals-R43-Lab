/* Career Edition: stable medal IDs, legacy-save migration, explicit event authorization. */
(function(root){'use strict';
const VERSION=3,STORAGE_KEY='ttr_career_medals_v2';
const trackNames=['Colazione Turbo','Box di Biliardo','Desk Drift','Bagno Sprint','Garage Grid','Giardino Mini GP','Market Rush','Sofa Loop','Playroom Panic','Laundry Slide','Terrazza Veloce','Lab Finale'];
const trackIds=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
const legacyWins=['aero','enduro','brezza','volt','roccia','martello','lampo','titan','hotflash','metrocab','interceptor','retrosprint'];
// Candidate R39: one reward per win, in the approved Rookie/Pro/Master group order.
const rosterWins=['metrocab','titan','brezza','campanella','lampo','martello','retrosprint','interceptor','enduro','volt','hotflash','cava'];
const rosterActive=()=>root.TTR_R39_ROSTER===true;
const winsFor=(active=rosterActive())=>active?rosterWins:legacyWins;
const wins=winsFor();
const legacyActiveWins=legacyWins.filter(id=>!['aero','roccia'].includes(id));
const thresholds=[{medals:9,car:'tempesta'},{medals:21,car:'apex'},{medals:30,car:'behemoth'}];
const tiers=[{name:'Rookie',medals:0,racers:4,ai:.95},{name:'Pro',medals:9,racers:6,ai:1.04},{name:'Master',medals:21,racers:8,ai:1.13}];
// Only validated finish-plane laps count; repeated traversals within one lap cannot farm medals.
const lapsWith=(r,p)=>Array.isArray(r.lapRows)&&r.lapRows.length===3&&r.lapRows.every((x,i)=>x?.lap===i+1)?r.lapRows.filter(p).length:0;
const crossed=(r,n,key='shortcuts')=>lapsWith(r,l=>l[key]>=1)>=n;
const both=(r,n)=>lapsWith(r,l=>l.labRack>=1&&l.labGlass>=1)>=n;
const noTurbo=r=>r.turbos===0;
const mainOnly=r=>r.shortcuts===0&&r.failed===0&&lapsWith(r,l=>l.shortcuts===0)===3;
const missions=[
 ['Completa il ponte di pane e cartone di succo in 2 giri distinti e raccogli almeno 2 power-up','Completa il ponte di pane e cartone di succo in tutti e 3 i giri, raccogli almeno 3 power-up e non usare il turbo',r=>crossed(r,2)&&r.pickups>=2,r=>crossed(r,3)&&r.pickups>=3&&noTurbo(r)],
 ['Completa il passaggio dalla buca A alla C in 2 giri distinti, senza urti con le biglie degli eventi','Completa il passaggio dalla buca A alla C in tutti e 3 i giri, senza urti con le biglie degli eventi né olio subito',r=>crossed(r,2,'boxPasses')&&r.ballHits===0,r=>crossed(r,3,'boxPasses')&&r.ballHits===0&&r.oilHits===0],
 ['Righello in 2 giri e zero contatti con graffette','Righello in tutti i giri, zero graffette e zero contatti con eventi dinamici',r=>crossed(r,2)&&r.clipHits===0,r=>crossed(r,3)&&r.clipHits===0&&r.environmentContacts===0],
 ['Scorciatoia del lavabo in 2 giri, senza subire olio','Scorciatoia del lavabo in tutti i giri, senza turbo né olio subito',r=>crossed(r,2)&&r.oilHits===0,r=>crossed(r,3)&&noTurbo(r)&&r.oilHits===0],
 ['Percorso normale: un power-up per giro, nessun urto con coni','Ponte in tutti i giri, almeno 3 power-up e nessun contatto con coni o eventi dinamici',r=>mainOnly(r)&&crossed(r,3,'pickups')&&r.coneHits===0,r=>crossed(r,3)&&r.pickups>=3&&r.coneHits===0&&r.environmentContacts===0],
 ['Almeno 3 scorciatoie in almeno 2 giri','Almeno 5 scorciatoie, una per giro, senza subire olio',r=>r.shortcuts>=3&&crossed(r,2),r=>r.shortcuts>=5&&crossed(r,3)&&r.oilHits===0],
 ['Percorso normale: un power-up per giro e almeno 2 utilizzati','Cassa in tutti i giri e almeno 3 power-up, senza turbo',r=>mainOnly(r)&&crossed(r,3,'pickups')&&r.turbos+r.oils+r.claws>=2,r=>crossed(r,3)&&r.pickups>=3&&noTurbo(r)],
 ['Telecomando e cavo in almeno 2 giri distinti ciascuno','Telecomando e cavo in tutti i giri, senza subire olio',r=>crossed(r,2)&&crossed(r,2,'cableHits'),r=>crossed(r,3)&&crossed(r,3,'cableHits')&&r.oilHits===0],
 ['Costruzioni in 2 giri e almeno un power-up per giro','Costruzioni in tutti i giri, almeno 3 power-up e nessun turbo',r=>crossed(r,2)&&crossed(r,3,'pickups'),r=>crossed(r,3)&&r.pickups>=3&&noTurbo(r)],
 ['Percorso normale, senza contatti dinamici, olio subito né turbo','Scorciatoia in tutti i giri, zero contatti dinamici e zero olio subito',r=>mainOnly(r)&&r.environmentContacts===0&&r.oilHits===0&&noTurbo(r),r=>crossed(r,3)&&r.environmentContacts===0&&r.oilHits===0],
 ['Slalom in 2 giri e almeno 2 power-up','Slalom in tutti i giri, zero contatti dinamici e nessun turbo',r=>crossed(r,2)&&r.pickups>=2,r=>crossed(r,3)&&r.environmentContacts===0&&noTurbo(r)],
 ['Entrambe le scorciatoie in 2 giri distinti','Entrambe le scorciatoie in tutti i giri (6 passaggi), senza turbo né olio subito',r=>both(r,2),r=>both(r,3)&&noTurbo(r)&&r.oilHits===0]
];
const fresh=(active=rosterActive())=>({version:VERSION,unlockOrder:2,legacyApex:false,...(active?{rosterOrder:39,legacyRosterWins:[]}:{}),medals:{},finishes:0,podiums:0,wins:0,finalWon:false,lastEarned:[],pendingUnlocks:[]});
function normalize(raw,active=rosterActive()){const s=fresh(active);if(!raw||![2,VERSION].includes(raw.version))return s;for(const k of ['finishes','podiums','wins'])s[k]=Number.isSafeInteger(raw[k])?Math.max(0,raw[k]):0;s.finalWon=raw.finalWon===true;for(let i=0;i<12;i++)for(const type of ['race','challenge','mastery']){const key=i+':'+type;if(raw.medals?.[key]===true)s.medals[key]=true;}s.legacyApex=Object.keys(s.medals).length>=9&&(raw.unlockOrder===2?raw.legacyApex===true:true);if(active||raw.rosterOrder===39){s.rosterOrder=39;
 s.legacyRosterWins=legacyActiveWins.filter(id=>s.medals[legacyWins.indexOf(id)+':race']&&(raw.rosterOrder===39?Array.isArray(raw.legacyRosterWins)&&raw.legacyRosterWins.includes(id):active));}
 if(Array.isArray(raw.pendingUnlocks))s.pendingUnlocks=[...new Set(raw.pendingUnlocks.filter(x=>[...winsFor(active),...thresholds.map(t=>t.car),'neon'].includes(x)))];return s;}
const medalCount=s=>Object.keys(normalize(s).medals).length;
function thresholdCars(s){const m=Object.keys(s.medals).length;return [...thresholds.filter(t=>m>=t.medals).map(t=>t.car),...(s.legacyApex&&m<21?['apex']:[]),...(s.finalWon?['neon']:[])];}
// Historical eligibility is a proof-only view of stable medal IDs, never the active garage list.
function legacyProofEarned(input){const s=normalize(input,false);return [...legacyWins.filter((car,i)=>s.medals[i+':race']),...thresholdCars(s)];}
function earned(input,active=rosterActive()){const s=normalize(input,active);return [...new Set([...winsFor(active).filter((car,i)=>s.medals[i+':race']),...(active?s.legacyRosterWins||[]:[]),...thresholdCars(s)])];}
function event(input,index,boss=false){const m=medalCount(input);if(boss)return index===11&&m>=30?{index:11,trackId:trackIds[11],boss:true,racers:2,ai:1.13,laps:3}:null;if(!Number.isInteger(index)||index<0||index>=12)return null;const t=tiers[Math.floor(index/4)];return m>=t.medals?{index,trackId:trackIds[index],boss:false,racers:t.racers,ai:t.ai,laps:3}:null;}
function quests(input){const s=normalize(input),m=medalCount(s),items=[];trackNames.forEach((name,i)=>{for(const [type,title] of [['race','Vinci la gara'],['challenge','Podio senza respawn · '+missions[i][0]],['mastery','Vittoria senza respawn né scorciatoie fallite · '+missions[i][1]]])items.push({id:i+':'+type,title:name+' · '+title,desc:name,target:1,progress:s.medals[i+':'+type]?1:0,car:type==='race'?winsFor()[i]:null,available:!!event(s,i)});});thresholds.forEach(t=>items.push({id:'threshold:'+t.medals,title:'Raggiungi '+t.medals+' medaglie',desc:'Soglia di progressione',target:t.medals,progress:Math.min(m,t.medals),car:t.car,available:true}));items.push({id:'final',title:'Batti Neon EV nel duello finale',desc:'Lab Finale · 1 contro 1 · 30 medaglie',target:1,progress:s.finalWon?1:0,car:'neon',available:m>=30});return items;}
// A race driven before the garage of R39 (its scene says so) and judged only now still gives the car that was promised then, next to today's.
const newGarage=scene=>/^palco-r(39|4[0-6]|51)-/.test(scene);
function promisedBefore(s,i){if(legacyActiveWins.includes(legacyWins[i]))s.legacyRosterWins=[...new Set([...(s.legacyRosterWins||[]),legacyWins[i]])];}
function applyResult(input,rec,active=rosterActive()){const s=normalize(input,active),bad={state:s,newUnlocks:[],newMedals:[],accepted:false};if(!rec||rec.mode!=='career'||rec.finished!==true||rec.laps!==3||!Number.isInteger(rec.place)||!Number.isInteger(rec.racerCount)||rec.place<1||rec.place>rec.racerCount)return bad;const e=event(s,rec.trackIndex,rec.boss===true);if(!e||rec.racerCount!==e.racers||rec.trackId!==e.trackId||!Number.isInteger(rec.respawns)||rec.respawns<0)return bad;if(e.boss&&(rec.opponentId!=='neon'||rec.carId==='neon'))return bad;const before=new Set(earned(s,active)),old=new Set(Object.keys(s.medals));s.finishes++;if(rec.place<=3)s.podiums++;if(rec.place===1)s.wins++;if(e.boss){if(rec.place===1)s.finalWon=true;}else{const i=e.index,mission=missions[i];if(rec.place===1){if(active&&!s.medals[i+':race']&&rec.scene&&!newGarage(rec.scene))promisedBefore(s,i);s.medals[i+':race']=true;}if(rec.place<=3&&rec.respawns===0&&mission[2](rec))s.medals[i+':challenge']=true;if(rec.place===1&&rec.respawns===0&&rec.failed===0&&mission[3](rec))s.medals[i+':mastery']=true;}s.lastEarned=earned(s,active).filter(id=>!before.has(id));s.pendingUnlocks=[...new Set([...s.pendingUnlocks,...s.lastEarned])];return {state:s,newUnlocks:s.lastEarned,newMedals:Object.keys(s.medals).filter(k=>!old.has(k)),accepted:true};}
root.TTRCareerCore=Object.freeze({VERSION,STORAGE_KEY,trackNames,trackIds,wins,winsFor,legacyProofEarned,thresholds,tiers,missions,fresh,normalize,medalCount,earned,quests,event,applyResult});
})(globalThis);
