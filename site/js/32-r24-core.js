/* TTR R24: isolated tutorial state and track voting rules. No engine dependencies. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRR24Core=api;})(typeof globalThis==='object'?globalThis:this,()=>{'use strict';
const lessons=Object.freeze([
 ['steer','COMANDI','L’auto accelera da sola. Usa ◀ e ▶: prova entrambe le direzioni.'],
 ['reverse','FRENO / RETROMARCIA','Tieni premuto il pedale del freno per frenare. A velocità molto bassa o da fermo, continua a premere per arretrare. Rilascia per ripartire.'],
 ['curve','TRAIETTORIA','Anticipa la curva e sterza con tocchi brevi. Frena prima di una curva stretta se arrivi troppo veloce; percorri un tratto tra i cordoli.'],
 ['surface','OSTACOLI','Il latte fa sbandare; la marmellata rallenta. Evita le scorze e gli ostacoli dinamici.'],
 ['turbo','TURBO','Raccogli una scatola: in questa prova contiene Turbo. Attivalo con il pulsante power-up, preferibilmente sul rettilineo.'],
 ['oil','OLIO','Raccogli la prossima scatola e attiva Olio: lasci una macchia dietro di te.'],
 ['claw','PINZA','Raccogli una scatola: hai tre tentativi. Usa la Pinza su un rivale davanti a te, sul rettilineo con spazio libero: ti trascina fino a sorpassarlo. Anche a vuoto consumi un tentativo.'],
 ['shield','SCUDO','Raccogli la prossima scatola e attiva lo Scudo: ti protegge per quattro secondi o fino al primo colpo di olio o pinza.'],
 ['shortcut','SCORCIATOIA','Allinea l’auto alla fetta di pane. Mantieni la direzione durante il salto e sopra il cartone di succo, poi torna in pista dalla rampa di uscita.'],
 ['limits','LIMITI DEL CIRCUITO','Non tagliare le curve. Il salto autorizzato è una scorciatoia; fuori percorso puoi perdere velocità o essere riposizionato.'],
 ['lap','GIRO FINALE','Completa un giro valido contro le CPU. Il giro inizia al prossimo passaggio sul traguardo.']
].map(([id,title,copy])=>Object.freeze({id,title,copy})));
// The same lessons explained for the progressive D-pad.
const dpadLessons=Object.freeze({
 steer:{id:'steer-dpad',title:'COMANDI',
  copy:'L’auto accelera da sola. Sposta il pollice sul D-pad: più lo sposti, più l’auto sterza. Prova entrambe le direzioni.'},
 curve:{id:'curve-dpad',title:'TRAIETTORIA',
  copy:'Anticipa la curva: sposta poco il pollice se è larga, di più se è stretta. Frena prima di una curva stretta se arrivi troppo veloce. Rimani tra i cordoli.'}
});
function newTutorial(){return {index:0,passed:[],skipped:[],left:false,right:false,distance:0,phase:null,lapStart:null,complete:false};}
function advance(s,passed=true){if(s.complete)return false;const id=lessons[s.index].id;(passed?s.passed:s.skipped).push(id);s.index++;s.left=s.right=false;s.distance=0;s.phase=null;s.lapStart=null;s.complete=s.index===lessons.length;return true;}
function event(s,e){if(!s||s.complete)return false;const id=lessons[s.index].id;
 if(id==='steer'&&e.type==='drive'){s.left||=e.steer<-.2;s.right||=e.steer>.2;return s.left&&s.right?advance(s):false;}
 if(id==='reverse'&&e.type==='drive'){if(e.brake&&e.speed>45&&Number.isFinite(s.previousSpeed)&&s.previousSpeed-e.speed>0.4)s.braked=true;s.previousSpeed=e.speed;if(s.braked&&e.speed< -5)return advance(s);}
 if(id==='curve'&&e.type==='drive'&&Number.isFinite(e.phase)){if(s.phase!==null){const d=((e.phase-s.phase+1.5)%1)-.5;if(e.speed>0&&d>0&&d<.008)s.distance+=d;}s.phase=e.phase;if(s.distance>=.065)return advance(s);}
 if(id==='surface'&&e.type==='read')return advance(s);
 if(['turbo','oil','claw','shield'].includes(id)&&e.type==='item'&&e.item===id&&e.success)return advance(s);
 if(id==='shortcut'&&e.type==='shortcutExit')return advance(s);
 if(id==='limits'&&e.type==='read')return advance(s);
 if(id==='lap'&&e.type==='lap'){if(s.lapStart===null){s.lapStart=e.lap;return false;}if(e.lap>s.lapStart)return advance(s);}
 return false;
}
function forcedItem(s){const id=s&&!s.complete&&lessons[s.index].id;return ['turbo','oil','claw','shield'].includes(id)?id:null;}
function newRace(s){s.previousSpeed=null;s.phase=null;s.distance=0;s.lapStart=null;return s;}
function nickname(v){const n=String(v??'').normalize('NFKC').trim();return /^[\p{L}\p{N}][\p{L}\p{N} _.-]{1,17}$/u.test(n)&&Array.from(n).length<=18?n:null;}
function pickOptions(ids,previous,random=Math.random){const a=[...new Set(ids)].filter(x=>x!==previous);if(a.length<3)throw Error('At least three eligible tracks');for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,3);}
function tally(options,eligible,votes,random=Math.random){if(options.length!==3||new Set(options).size!==3||!eligible.length||new Set(eligible).size!==eligible.length)throw Error('Invalid vote');const counts=[0,0,0];for(const id of eligible){const choice=votes instanceof Map?votes.get(id):undefined;let i=options.indexOf(choice);if(i<0)i=Math.floor(random()*3);counts[i]++;}const r=Math.floor(random()*eligible.length);let acc=0;const winner=options[counts.findIndex(n=>(acc+=n)>r)];return {counts,winner};}
return Object.freeze({lessons,dpadLessons,newTutorial,advance,event,forcedItem,newRace,nickname,pickOptions,tally});});
