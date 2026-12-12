'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const site=process.argv[2];if(!site)throw Error('Usage: r43-polish.cjs ASSEMBLED_SITE');
const pkg=path.join(__dirname,'..');
const [head,...lines]=fs.readFileSync(path.join(pkg,'r43-locales.tsv'),'utf8').trim().split('\n');const langs=head.split('\t');const rows=lines.map(l=>Object.fromEntries(l.split('\t').map((v,i)=>[langs[i],v])));
for(const base of [site,path.join(site,'lab-r22d')]){
 const ctx=vm.createContext({localStorage:{getItem:()=>null,setItem:()=>{}},console});
 vm.runInContext(fs.readFileSync(path.join(base,'js/02-i18n.js'),'utf8'),ctx);
 for(const lang of langs){ctx.TTRI18N.setLang(lang);for(const r of rows)assert.equal(ctx.TTRI18N.ui(r.it),r[lang],lang+' '+r.it);assert.equal(ctx.TTRI18N.ui('ABC123'),'ABC123');}
 console.log('PASS',base,'56 entries, six languages; unknown values unchanged');
 const cat=Object.fromEntries(['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'].map((id,i)=>[id,'Track '+i]));
 let panel;const el=()=>({style:{},querySelectorAll:()=>[],appendChild(){},innerHTML:'',hidden:false}); const nodes={screen:el(),controls:el(),hud:el(),again:el(),toMenu:el()};
 ctx.window=ctx;ctx.document={createElement:()=>panel=el()};ctx.TTRTrackCatalog=Object.entries(cat).map(([id,name])=>({id,name}));ctx.setTimeout=()=>0;ctx.clearTimeout=()=>{};
 vm.runInContext(fs.readFileSync(path.join(base,'js/11a-race-results.js'),'utf8'),ctx);
 let race={mode:'elimination',player:{id:0,profile:{name:'Scatto GT',color:'#ccc'}},elim:{points:[3],goal:3,roundsCompleted:3,round:3},cars:[],trackId:'colazione-turbo',finished:true};race.cars=[race.player];
 const mod=ctx.TTRRaceResults.create({getRace:()=>race,$:k=>nodes[k],SND:{stopMusic(){},sfx(){}},t:x=>x,hideEliminationUI(){},flow:{resultActions:()=>({again(){},toMenu(){}})},navigation:{}});
 for(const id of Object.keys(cat)){race.trackId=id;mod.showEliminationResults();assert(panel.innerHTML.includes(cat[id].toUpperCase()),id+' wrong title');}
 console.log('PASS',base,'all twelve circuit names in actual elimination results renderer');
}
