'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),vm=require('node:vm'),fs=require('node:fs');
const {world,read}=require('./test-fixtures/bagno-r29.cjs');
const page=read('lab-r22d/js/06-game-legacy.js');
const cut=(a,b)=>{const i=page.indexOf(a),j=page.indexOf(b,i);assert.ok(i>=0&&j>i,a);return page.slice(i,j);};
const plain=x=>JSON.parse(JSON.stringify(x));
function rules(){const w=world();for(const f of ['28-market-rush','70a-cordoli-market','70f-market-3d','29-sofa-loop-track','29b-sofa-loop-rules','70a-cordoli-sofa','70f-sofa-3d','30-season-tracks','30b-season-rules','70a-cordoli-playroom','70f-playroom-3d','70a-cordoli-laundry','70f-laundry-3d','70a-cordoli-terrazza','70c-attrezzi-gara-3d','70f-terrazza-3d','70a-cordoli-laboratorio','70f-laboratorio-3d','70h-extra-pilot'])vm.runInContext(read('js/'+f+'.js'),w);vm.runInContext(read('js/70-regole-3d.js'),w);return w.TTRRegole3D;}
const tracks=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'];
test('all twelve real circuit definitions: predict/recover on eleven, billiard unchanged',()=>{
 const R=rules();for(const id of tracks){const v=R.di({trackId:id},'online');if(id==='box-di-biliardo')assert.deepEqual(plain(v),{recupera:true},'billiards: steering as before, but a stalled screen catches up too');else assert.deepEqual(plain({prevedi:v.prevedi,recupera:v.recupera}),{prevedi:true,recupera:true},id);}
});
test('real attachment path resolves the same flags in extra, standard and disabled modes',()=>{
 const R=rules(),context=vm.createContext({window:{TTRRegole3D:{di:R.di,crea(r){if(r.trackId==='sofa-loop')r.extraPilot=true;if(r.trackId==='giardino-mini-gp')r.gardenPilot=true;return {};}}},palcoWanted:()=>true,onlineSession:{extraR11:true},props:[],PALCO_INTRO:3,palcoReady:false,palcoDrawn:{},palcoIn2D:()=>{}});
 const attach=vm.runInContext(cut('function palcoAttach(','// Without the stage')+';palcoAttach',context);
 for(const id of ['sofa-loop','giardino-mini-gp','garage-grid','box-di-biliardo']){context.onlineSession.extraR11=id==='sofa-loop'||id==='giardino-mini-gp';const r={trackId:id};attach(r,'online');assert.equal(r.online3d?.prevedi,id==='box-di-biliardo'?undefined:true,id);assert.ok(r.palco);}
 context.palcoWanted=()=>false;const disabled={trackId:'sofa-loop'};attach(disabled,'online');assert.equal(disabled.online3d,undefined);
});
test('local prediction enabled only in eligible extra track and safe race phase',()=>{
 const c=vm.createContext({race:{extraR11:true,online3d:rules().di({trackId:'sofa-loop'},'online'),countdown:0},performance:{now:()=>1000}});
 const can=vm.runInContext(cut('function onlineCanPredict(','function onlineAdvanceDrive(')+';onlineCanPredict',c);assert.equal(can({}),true);
 for(const k of ['done','tableFalling','boxTransit','onBridge','gardenCandidate','gardenFallLatched','rampEntryVisual','bridgeExitVisual','claw','bridgeFalling','oilSpin','jump','deskExitRamp'])assert.equal(can({[k]:1}),false,k);
 assert.equal(can({netContactUntil:1001}),false);c.race.countdown=1;assert.equal(can({}),false);c.race.countdown=0;c.race.r40Elimination={phase:'waiting'};assert.equal(can({}),false);c.race.r40Elimination.phase='race';assert.equal(can({}),true);c.race.online3d=null;assert.equal(Boolean(can({})),false);c.race.extraR11=false;assert.equal(can({}),true);
});
test('raised safe road is predicted, but unsafe snapshots and nearby collision objects still stop prediction',()=>{
 const ctx=vm.createContext({race:{online3d:{prevedi:true}},props:[],isSeason:()=>true,Math});const unsafe=vm.runInContext(cut('function onlineUnsafePrediction(','function onlineCanPredict(')+';onlineUnsafePrediction',ctx),r={i:0,x:0,y:0,height:60};assert.equal(unsafe(r,[]),false);
 for(const k of ['swet','db','gc','gfl','jm','sl','cl','bt','tf','os'])assert.equal(unsafe({...r,[k]:1},[]),true,k);assert.equal(unsafe({...r,hvx:13},[]),true);assert.equal(unsafe(r,[{i:1,x:80,y:0}]),true);ctx.props.push({x:30,y:0,r:25,solid:true});assert.equal(unsafe(r,[]),true);ctx.props.length=0;ctx.race.online3d=null;assert.equal(unsafe(r,[]),true); const R=rules();for(const id of tracks){ctx.race.online3d=R.di({trackId:id},'online');assert.equal(unsafe({'market-rush':{...r,x:3206,y:1300},'sofa-loop':{...r,x:3069,y:1492}}[id]||r,[]),id==='box-di-biliardo',id+' raised safe surface');assert.equal(unsafe({...r,tf:.48},[]),true,id+' genuine fall');}
});
test('all eight historical manifests still certify exact sources',()=>{
 const {read}=require('./race/replay-source.cjs');let n=0;for(const [id,dir] of Object.entries({rc33:'rc33',r11:'rc34',r19:'r19',r21:'r21',r22:'r22',r23:'r23',r24:'r24',r29:'r29'}))for(const f of Object.keys(require('./race/replay-'+dir+'/manifest.json').sha256)){assert.doesNotThrow(()=>read(f,id),id+' '+f);n++;}assert.ok(n>=1005);console.log('Historical certified sources:',n);
});
