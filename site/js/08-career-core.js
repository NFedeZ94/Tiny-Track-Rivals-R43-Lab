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
// Old and fallback 2D replays retain the original criterion; S3.1 counts actual contacts.
const deskClean=r=>['palco-r4','palco-r4-gate-v2','palco-r4-gate-v3'].includes(r.scene)?r.deskObstacleHits===0:r.clipHits===0;
const mainOnly=r=>r.shortcuts===0&&r.failed===0&&lapsWith(r,l=>l.shortcuts===0)===3;
const missions=[
 ['Completa il ponte di pane e cartone di succo in 2 giri distinti e raccogli almeno 2 power-up','Completa il ponte di pane e cartone di succo in tutti e 3 i giri, raccogli almeno 3 power-up e non usare il turbo',r=>crossed(r,2)&&r.pickups>=2,r=>crossed(r,3)&&r.pickups>=3&&noTurbo(r)],
 ['Completa il passaggio dalla buca A alla C in 2 giri distinti, senza urti con le biglie degli eventi','Completa il passaggio dalla buca A alla C in tutti e 3 i giri, senza urti con le biglie degli eventi né olio subito',r=>crossed(r,2,'boxPasses')&&r.ballHits===0,r=>crossed(r,3,'boxPasses')&&r.ballHits===0&&r.oilHits===0],
 ['Completa il righello in 2 giri distinti, senza urti con gomme, nastro e temperini (graffette in 2D)','Completa il righello in tutti e 3 i giri, senza urti con gomme, nastro e temperini (graffette in 2D) né ostacoli dinamici',r=>crossed(r,2)&&deskClean(r),r=>crossed(r,3)&&deskClean(r)&&r.environmentContacts===0],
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
function eventV1(input,index,boss=false){const m=medalCount(input);if(boss)return index===11&&m>=30?{index:11,trackId:trackIds[11],boss:true,racers:2,ai:1.13,laps:3}:null;if(!Number.isInteger(index)||index<0||index>=12)return null;const t=tiers[Math.floor(index/4)];return m>=t.medals?{index,trackId:trackIds[index],boss:false,racers:t.racers,ai:t.ai,laps:3}:null;}
// RC39 FIX16: local candidate; never submit these events under the v1 proof contract.
const eliminationMissions={
 1:['Conquista almeno un punto, completa il passaggio dalla buca A alla C e non fare respawn','Raggiungi 3 punti senza respawn, scorciatoie fallite o urti con le biglie degli eventi; completa il passaggio A–C',r=>r.scores[r.playerId]>=1&&r.boxPasses>=1,r=>r.boxPasses>=1&&r.ballHits===0],
 4:['Conquista almeno un punto senza respawn e senza urti con i coni','Vinci senza respawn, errori di scorciatoia o urti con i coni; completa il ponte',r=>r.scores[r.playerId]>=1&&r.coneHits===0,r=>r.coneHits===0&&r.shortcuts>=1],
 7:['Conquista almeno un punto e raccogli due power-up senza respawn','Vinci senza respawn, errori di scorciatoia o contatti con ostacoli dinamici; completa una scorciatoia',r=>r.scores[r.playerId]>=1&&r.pickups>=2,r=>r.shortcuts>=1&&r.environmentContacts===0],
 10:['Conquista almeno un punto e completa una scorciatoia senza respawn','Vinci senza respawn, errori di scorciatoia o contatti con ostacoli dinamici; completa una scorciatoia',r=>r.scores[r.playerId]>=1&&r.shortcuts>=1,r=>r.shortcuts>=1&&r.environmentContacts===0]
};
// RC27: optional dynamic-gate contract. Historical palco-r4 and 2D
// records continue to use their original objective predicates and medals.
const dynamicScene=scene=>['palco-r4-gate-v2','palco-r4-gate-v3'].includes(scene);
const finalShortcut=r=>lapsWith(r,l=>l.lap===3&&l.shortcuts>=1)===1;
const dynamicMissions={
 4:['Conquista almeno un punto senza respawn e senza urti con i coni','Vinci senza respawn, errori di scorciatoia o urti con i coni; raccogli almeno 2 power-up',r=>r.scores[r.playerId]>=1&&r.coneHits===0,r=>r.coneHits===0&&r.pickups>=2],
 0:['Completa il ponte di pane e cartone dopo l’apertura e raccogli almeno 2 power-up','Completa il ponte di pane e cartone nell’ultimo giro, almeno 3 power-up e niente turbo',r=>crossed(r,1)&&r.pickups>=2,r=>finalShortcut(r)&&r.pickups>=3&&noTurbo(r)],
 1:['Conquista almeno un punto, senza respawn né urti con le biglie degli eventi','Raggiungi 3 punti, raccogli almeno 2 power-up e non fare respawn, errori di scorciatoia o urti con le biglie degli eventi',r=>r.scores[r.playerId]>=1&&r.ballHits===0,r=>r.pickups>=2&&r.ballHits===0],
 2:['Completa il righello dopo l’apertura, senza urti con gomme, nastro e temperini','Completa il righello nell’ultimo giro, senza urti con gomme, nastro, temperini né contatti dinamici',r=>crossed(r,1)&&deskClean(r),r=>finalShortcut(r)&&deskClean(r)&&r.environmentContacts===0]
};
// R11 proposed scene contract: gated routes are unavailable on lap 1, and elimination
// rounds can end before any gate opens. Never use these predicates for old saved proofs.
const R11_SCENE='palco-r11-gate-v1',R19_SCENE='palco-r19-gate-v1',R21_SCENE='palco-r21-chat-tracks-v1',R22_SCENE='palco-r22-low-curbs-v1',R23_SCENE='palco-r23-polish-v1',R24_MARKET_SCENE='palco-r24-market-cart-v1',R24_CURB_SCENE='palco-r24-curb-spacing-v1',R24_BOX_SCENE='palco-r24-billiard-unique-v1',R29_BATH_SCENE='palco-r29-bagno-v1',R33_MARKET_SCENE='palco-r33-market-v1',R34_SOFA_SCENE='palco-r34-sofa-v1';
const lastLap=(r,p)=>lapsWith(r,l=>l.lap===3&&p(l))===1;
const afterGate=r=>lapsWith(r,l=>l.lap>=2&&l.shortcuts>=1)>=1;
const afterGateCount=r=>lapsWith(r,l=>l.lap>=2&&l.shortcuts>=0)===2?r.lapRows.slice(1).reduce((n,l)=>n+l.shortcuts,0):0;
const r11Missions={...dynamicMissions,
 3:["Completa il lavabo dopo l’apertura, senza subire olio","Completa il lavabo nell’ultimo giro, senza turbo né olio subito",r=>afterGate(r)&&r.oilHits===0,r=>finalShortcut(r)&&noTurbo(r)&&r.oilHits===0],
 4:["Conquista almeno un punto senza respawn e senza urti con i coni","Vinci senza respawn, errori di scorciatoia o urti con i coni; raccogli almeno 2 power-up",r=>r.scores[r.playerId]>=1&&r.coneHits===0,r=>r.coneHits===0&&r.pickups>=2],
 5:["Completa almeno 2 scorciatoie dopo l’apertura","Completa entrambe le scorciatoie nell’ultimo giro, senza subire olio",r=>afterGateCount(r)>=2,r=>lastLap(r,l=>l.shortcuts>=2)&&r.oilHits===0],
 6:["Percorso normale: un power-up per giro e almeno 2 utilizzati","Completa la cassa nell’ultimo giro, almeno 3 power-up e niente turbo",r=>mainOnly(r)&&crossed(r,3,"pickups")&&r.turbos+r.oils+r.claws>=2,r=>finalShortcut(r)&&r.pickups>=3&&noTurbo(r)],
 7:["Conquista almeno un punto e raccogli due power-up senza respawn","Vinci senza respawn, errori di scorciatoia o contatti con ostacoli dinamici; raccogli almeno 2 power-up",r=>r.scores[r.playerId]>=1&&r.pickups>=2,r=>r.pickups>=2&&r.environmentContacts===0],
 8:["Passa sul ponte del castello dopo l’apertura e raccogli almeno 2 power-up","Completa il ponte del castello nell’ultimo giro, almeno 3 power-up e niente turbo",r=>afterGate(r)&&r.pickups>=2,r=>finalShortcut(r)&&r.pickups>=3&&noTurbo(r)],
 9:["Percorso normale, senza contatti dinamici, olio subito né turbo","Completa l’asse da stiro nell’ultimo giro, zero contatti dinamici e zero olio subito",r=>mainOnly(r)&&r.environmentContacts===0&&r.oilHits===0&&noTurbo(r),r=>finalShortcut(r)&&r.environmentContacts===0&&r.oilHits===0],
 10:["Conquista almeno un punto e raccogli almeno 2 power-up senza respawn","Vinci senza respawn, errori di scorciatoia o contatti con ostacoli dinamici; raccogli almeno 2 power-up",r=>r.scores[r.playerId]>=1&&r.pickups>=2,r=>r.pickups>=2&&r.environmentContacts===0],
 11:["Completa entrambe le scorciatoie dopo l’apertura in almeno un giro","Completa entrambe le scorciatoie nell’ultimo giro, senza turbo né olio subito",r=>lapsWith(r,l=>l.lap>=2&&l.labRack>=1&&l.labGlass>=1)>=1,r=>lastLap(r,l=>l.labRack>=1&&l.labGlass>=1)&&noTurbo(r)&&r.oilHits===0]
};
// R21 uses the approved Garage/Garden variants. Earlier proof scene mission rules remain unchanged.
const r21Missions={...r11Missions,
 4:["Conquista almeno un punto senza respawn né contatti con gli eventi dell'officina","Vinci senza respawn, errori di scorciatoia o contatti dinamici; raccogli almeno 2 power-up",r=>r.scores[r.playerId]>=1&&r.environmentContacts===0,r=>r.environmentContacts===0&&r.pickups>=2],
 5:["Completa almeno 2 scorciatoie dopo l'apertura","Completa il ponte delle ninfee e il sottovaso nel terzo giro, senza subire olio",r=>afterGateCount(r)>=2,r=>lastLap(r,l=>l.shortcuts>=2)&&r.oilHits===0]
};
const R35_CAREER_SCENE='palco-r35-career-parity-v1',R39_CAREER_SCENE='palco-r39-roster-v1',R40_CAREER_SCENE='palco-r40-duel-v1',R41_CAREER_SCENE='palco-r41-playroom-v1',R42_CAREER_SCENE='palco-r42-tail-pickups-v1',R43_CAREER_SCENE='palco-r43-laundry-v1',R44_CAREER_SCENE='palco-r44-polish-v1',R45_CAREER_SCENE='palco-r45-terrazza-v1',R46_CAREER_SCENE='palco-r46-laboratorio-v1',R51_CAREER_SCENE='palco-r51-bagno-v1';
const parityAI=e=>e?.boss?1.13:e?.index<4?.90:e?.index<8?1.04:1.13;
const parityMissions={...r21Missions,
 2:[r21Missions[2][0],r21Missions[2][1],r=>afterGate(r)&&r.deskObstacleHits===0,r=>finalShortcut(r)&&r.deskObstacleHits===0&&r.environmentContacts===0],
 5:[r21Missions[5][0],r21Missions[5][1],r21Missions[5][2],r=>lastLap(r,l=>l.gardenBridge>=1&&l.gardenSaucer>=1)&&r.oilHits===0],
 6:[r21Missions[6][0],r21Missions[6][1],r=>mainOnly(r)&&crossed(r,3,'pickups')&&r.turbos+r.oils+r.claws+(r.shields||0)>=2,r21Missions[6][3]]};
const gatedScenes=[R35_CAREER_SCENE,R39_CAREER_SCENE,R40_CAREER_SCENE,R41_CAREER_SCENE,R42_CAREER_SCENE,R43_CAREER_SCENE,R44_CAREER_SCENE,R45_CAREER_SCENE,R46_CAREER_SCENE,R51_CAREER_SCENE,R11_SCENE,R19_SCENE,R21_SCENE,R22_SCENE,R23_SCENE,R24_MARKET_SCENE,R24_CURB_SCENE,R24_BOX_SCENE,R29_BATH_SCENE,R33_MARKET_SCENE,R34_SOFA_SCENE],gatedMissions=scene=>[R35_CAREER_SCENE,R39_CAREER_SCENE,R40_CAREER_SCENE,R41_CAREER_SCENE,R42_CAREER_SCENE,R43_CAREER_SCENE,R44_CAREER_SCENE,R45_CAREER_SCENE,R46_CAREER_SCENE,R51_CAREER_SCENE].includes(scene)?parityMissions:[R21_SCENE,R22_SCENE,R23_SCENE,R24_MARKET_SCENE,R24_CURB_SCENE,R24_BOX_SCENE,R29_BATH_SCENE,R33_MARKET_SCENE,R34_SOFA_SCENE].includes(scene)?r21Missions:r11Missions;
function event(input,index,boss=false){const e=eventV1(input,index,boss);if(!e)return null;const elim=boss||Object.hasOwn(eliminationMissions,index);return {...e,careerVersion:2,eventMode:elim?'elimination':'race',goal:elim?(boss?5:3):0,laps:elim?0:3,forcedCar:boss?null:({2:'scatto',4:'turbovan',8:'polvere',10:'tuono'}[index]||null)};}
function validV2(e,r){if(r.eventMode!==e.eventMode||e.forcedCar&&r.carId!==e.forcedCar)return false;if(e.eventMode==='race')return r.laps===3;
 const n=e.racers,ids=Array.from({length:n},(_,i)=>i),validId=i=>Number.isInteger(i)&&i>=0&&i<n;
 if(!validId(r.playerId)||!Array.isArray(r.scores)||r.scores.length!==n||r.scores.some(x=>!Number.isInteger(x)||x<0||x>e.goal)||r.scores.filter(x=>x===e.goal).length!==1||!Array.isArray(r.roundRows)||r.roundRows.length!==r.scores.reduce((a,b)=>a+b,0))return false;
 const count=Array(n).fill(0),keys=['respawns','failed','shortcuts','boxPasses','pickups','ballHits','oilHits','coneHits','cableHits','environmentContacts'],totals=Object.fromEntries(keys.map(k=>[k,0]));
 for(let i=0;i<r.roundRows.length;i++){const row=r.roundRows[i];if(!row||!validId(row.winner)||!Array.isArray(row.order)||row.order.length!==n||new Set(row.order).size!==n||!row.order.every(validId)||row.order[n-1]!==row.winner)return false;count[row.winner]++;if(count[row.winner]>=e.goal&&i!==r.roundRows.length-1)return false;for(const k of keys){if(!Number.isSafeInteger(row[k])||row[k]<0)return false;totals[k]+=row[k];}}
 if(!count.every((x,i)=>x===r.scores[i])||!keys.every(k=>r[k]===totals[k]))return false;const order=r.roundRows.at(-1).order;ids.sort((a,b)=>count[b]-count[a]||order.indexOf(b)-order.indexOf(a));return r.place===ids.indexOf(r.playerId)+1;
}

// R46 current-track presentation only. The certified criteria and historical scene labels stay intact.
// Sofa, Laundry and Terrace no longer run the legacy environmentEvents counter. Their
// modern hazards are guidance, not an unmeasured obstacle-contact requirement in the copy.
// Elimination must not require a shortcut that can still be closed when a round ends.
const r46MissionCopy=Object.freeze({
 3:["Attraversa il ponte di schiuma del lavabo dopo che la papera libera l'ingresso, senza subire olio","Attraversa il ponte di schiuma nell'ultimo giro, senza usare turbo né subire olio"],
 6:["Resta sul percorso normale, raccogli un power-up per giro e usane almeno 2 (scudo incluso)","Completa la scorciatoia sul nastro della cassa nell'ultimo giro, raccogli almeno 3 power-up e non usare il turbo"],
 7:["Conquista almeno un punto sul percorso del divano e raccogli 2 power-up senza respawn","Vinci senza respawn né scorciatoie fallite e raccogli almeno 2 power-up. Attenzione alla coda del gatto!"],
 8:["Attraversa il ponte levatoio e passa dentro il castello dopo l'apertura; raccogli almeno 2 power-up","Passa dentro il castello nell'ultimo giro, raccogli almeno 3 power-up e non usare il turbo"],
 9:["Resta sul percorso normale della lavanderia, senza subire olio né usare il turbo","Attraversa l'asse da stiro abbassata sugli asciugamani nell'ultimo giro, senza subire olio"],
 10:["Conquista almeno un punto sul percorso della terrazza e raccogli almeno 2 power-up senza respawn","Vinci senza respawn né scorciatoie fallite e raccogli almeno 2 power-up. Attenzione alla tartaruga!"],
 11:["Dopo l'apertura completa il passaggio fra le provette e la vaschetta ghiacciata nello stesso giro","Completa il passaggio fra le provette e la vaschetta ghiacciata nel terzo giro, senza usare turbo né subire olio"]
});
// R51: the foam bridge of the Bathroom now crosses the tub.
const r51MissionCopy=Object.freeze({...r46MissionCopy,3:["Attraversa il ponte di schiuma della vasca dopo che la papera libera l'ingresso, senza subire olio",r46MissionCopy[3][1]]});
function quests(input,scene){const s=normalize(input),m=medalCount(s),items=[];trackNames.forEach((name,i)=>{const certifiedCopy=gatedScenes.includes(scene)?gatedMissions(scene)[i]:dynamicScene(scene)?dynamicMissions[i]:null;const today=scene===R51_CAREER_SCENE?r51MissionCopy:scene===R46_CAREER_SCENE?r46MissionCopy:null,dyn=today?.[i]||certifiedCopy;for(const [type,title] of [['race','Vinci la gara'],['challenge',((gatedScenes.includes(scene)?Object.hasOwn(eliminationMissions,i):[1,4].includes(i))?dyn?.[0]:null)||eliminationMissions[i]?.[0]||('Podio senza respawn · '+(dyn||missions[i])[0])],['mastery',((gatedScenes.includes(scene)?Object.hasOwn(eliminationMissions,i):[1,4].includes(i))?dyn?.[1]:null)||eliminationMissions[i]?.[1]||('Vittoria senza respawn né scorciatoie fallite · '+(dyn||missions[i])[1])]])items.push({id:i+':'+type,title:name+' · '+title,desc:name,target:1,progress:s.medals[i+':'+type]?1:0,car:type==='race'?winsFor()[i]:null,available:!!event(s,i)});});thresholds.forEach(t=>items.push({id:'threshold:'+t.medals,title:'Raggiungi '+t.medals+' medaglie',desc:'Soglia di progressione',target:t.medals,progress:Math.min(m,t.medals),car:t.car,available:true}));items.push({id:'final',title:'Batti Neon EV nel duello finale',desc:'Lab Finale · 1 contro 1 · 30 medaglie',target:1,progress:s.finalWon?1:0,car:'neon',available:m>=30});return items;}
// A race driven before the garage of R39 (its scene says so) and judged only now still gives the car that was promised then, next to today's.
const newGarage=scene=>/^palco-r(39|4[0-6]|51)-/.test(scene);
function promisedBefore(s,i){if(legacyActiveWins.includes(legacyWins[i]))s.legacyRosterWins=[...new Set([...(s.legacyRosterWins||[]),legacyWins[i]])];}
function applyResult(input,rec,active=rosterActive()){const s=normalize(input,active),bad={state:s,newUnlocks:[],newMedals:[],accepted:false};if(!rec||rec.mode!=='career'||rec.finished!==true||![undefined,2].includes(rec.careerVersion)||!Number.isInteger(rec.place)||!Number.isInteger(rec.racerCount)||rec.place<1||rec.place>rec.racerCount)return bad;const e=(rec.careerVersion===2?event:eventV1)(s,rec.trackIndex,rec.boss===true);if(!e||rec.racerCount!==e.racers||rec.trackId!==e.trackId||!Number.isInteger(rec.respawns)||rec.respawns<0)return bad;if(rec.laps!==e.laps||(rec.careerVersion===2&&!validV2(e,rec)))return bad;if(e.boss&&(rec.opponentId!=='neon'||rec.carId==='neon'))return bad;const before=new Set(earned(s,active)),old=new Set(Object.keys(s.medals));s.finishes++;if(rec.place<=3)s.podiums++;if(rec.place===1)s.wins++;if(e.boss){if(rec.place===1)s.finalWon=true;}else{const i=e.index,mission=gatedScenes.includes(rec.scene)&&rec.careerVersion===2?gatedMissions(rec.scene)[i]:dynamicScene(rec.scene)&&rec.careerVersion===2&&dynamicMissions[i]?dynamicMissions[i]:rec.careerVersion===2&&e.eventMode==='elimination'?eliminationMissions[i]:missions[i];if(rec.place===1){if(active&&!s.medals[i+':race']&&rec.scene&&!newGarage(rec.scene))promisedBefore(s,i);s.medals[i+':race']=true;}if((e.eventMode==='elimination'||rec.place<=3)&&rec.respawns===0&&mission[2](rec))s.medals[i+':challenge']=true;if(rec.place===1&&rec.respawns===0&&rec.failed===0&&mission[3](rec))s.medals[i+':mastery']=true;}s.lastEarned=earned(s,active).filter(id=>!before.has(id));s.pendingUnlocks=[...new Set([...s.pendingUnlocks,...s.lastEarned])];return {state:s,newUnlocks:s.lastEarned,newMedals:Object.keys(s.medals).filter(k=>!old.has(k)),accepted:true};}
root.TTRCareerCore=Object.freeze({VERSION,STORAGE_KEY,trackNames,trackIds,wins,winsFor,legacyProofEarned,thresholds,tiers,missions,R11_SCENE,R19_SCENE,R21_SCENE,R22_SCENE,R23_SCENE,R24_MARKET_SCENE,R24_CURB_SCENE,R24_BOX_SCENE,R29_BATH_SCENE,R33_MARKET_SCENE,R34_SOFA_SCENE,R35_CAREER_SCENE,R39_CAREER_SCENE,R40_CAREER_SCENE,R41_CAREER_SCENE,R42_CAREER_SCENE,R43_CAREER_SCENE,R44_CAREER_SCENE,R45_CAREER_SCENE,R46_CAREER_SCENE,R51_CAREER_SCENE,parityAI,fresh,normalize,medalCount,earned,quests,event,applyResult});
})(globalThis);
