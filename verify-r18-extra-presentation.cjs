'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),test=require('node:test');
const E=require('./race/r45-bagno-r11-online-lab.cjs'),B=require('./race/snapshot-binary'),W=require('./race/snapshot-wire'),P=require('./site/js/71-r18-extra-online-presentation.js'),{browser}=require('./race/r45-pageless.cjs');
const scripts=E.loadScripts(),make=E.makeFactory(scripts),page=browser({w:926,h:428});page.TTR_PAGELESS=true;page.__clock=0;page.__tick=0;page.performance={now:()=>page.__clock,mark(){},measure(){}};
for(const script of scripts)script.runInContext(page,{timeout:20000});
const plain=x=>JSON.parse(JSON.stringify(x));
const qa=fs.readFileSync('site/lab-r22d/extra-lab.html','utf8'),normal=fs.readFileSync('site/lab-r22d/index.html','utf8'),child=fs.readFileSync('site/lab-r22d/js/06-game-legacy.js','utf8');
test('local QA page loads exact changed authored files and capability only with explicit marker',()=>{for(const f of ['27c-garden-engine-adapter.js','28-market-rush.js','29b-sofa-loop-rules.js','30-season-tracks.js','30b-season-rules.js','30c-season-visuals.js','70g-giardino-pilot.js','70h-extra-pilot.js','71-r18-extra-online-presentation.js'])assert(qa.includes('../js/'+f),f);assert(qa.includes('ttr-extra-online-qa'));assert(qa.includes("'localhost','127.0.0.1'"));assert(!normal.includes('ttr-extra-online-qa'));assert(!normal.includes('71-r18-extra-online-presentation'));assert(child.includes('window.TTRExtraOnlineLab===true&&window.TTRExtraOnlinePresentation?.TRACKS.includes(d.track)'));});
for(const track of P.TRACKS)test('actual authority snapshot -> authored stage presentation '+track,()=>{
 const garden=track==='giardino-mini-gp',season=page.TTRSeason.has(track),map=garden?page.TTRGardenTrack:season?page.TTRSeason.get(track).track:track==='sofa-loop'?page.TTRSofaTrack:page.TTRMarketTrack,expected=plain(garden?page.TTRGardenPilot.gates:page.TTRExtraPilot.gates(track)).map(g=>({id:g.id,duration:g.duration}));
 const rules=season?page.TTRSeason.get(track).rules:null,props=rules?rules.createRaceProps():[],view={player:{x:0,y:0},elim:null};const m=make({track,r11ExtraLab:true,capacity:8,members:[{slot:0,car:0},{slot:1,car:1}],gridSlots:[0,1,2,3,4,5,6,7]}),frames=[];
 let last=m.state(),opening=0,opened=null,branches=0,events=0,pop=0,allOpenAt=null;
 function apply(s){const ms=s.tick*1000/60;assert(P.record(frames,ms,s.r3.extraR11,expected,s.r3.extraProps));const selected=P.frameAt(frames,ms);assert.deepEqual(selected.gates,s.r3.extraR11);for(const g of selected.gates){const u=P.fraction(g,s.time);assert(u>=0&&u<=1);if(g.state==='closed')assert.equal(u,0);else if(g.state==='open')assert.equal(u,1);else opening++;}
  if(rules){assert(rules.applyNet(view,props,s.season,null));if(s.season.active)assert.equal(view.seasonEvents.active.id,s.season.active);events=Math.max(events,s.season.activations);}
  if(track==='market-rush'){assert(Array.isArray(s.marketEvents));events=Math.max(events,s.marketEvents.length);}
  if(track==='sofa-loop'){P.popcorn(props,s.r3.extraProps);assert.equal(props.length,s.r3.extraProps.length);pop=Math.max(pop,props.length);}
  for(const c of s.cars){const wire=c.r11b,branch=P.branch(wire,map);assert(wire&&branch);if(wire.season){assert.equal(branch.seasonBranch.s.id,wire.season.id);branches++;}if(wire.candidate){assert.equal(branch.seasonCandidate.s.id,wire.candidate.id);branches++;}if(wire.gb){assert.equal(branch.gardenBranch,wire.gb);branches++;}if(wire.sofa){assert.equal(branch.sofaBranch.t,wire.sofa.t);branches++;}if(wire.market){assert.equal(branch.marketState,wire.market);branches++;}}
  if(selected.gates.every(g=>g.state==='open')){opened??=s;allOpenAt??=s.time;}
 }
 apply(last);m.loaded();
 for(let i=0;i<60*95;i+=30){m.step(30);const s=m.state(),packet={type:'snapshot',state:s};const round=B.decode(B.encode(packet,2)).state;assert.deepEqual(round,s);const delta=W.build(last,s);assert.deepEqual(W.apply(last,B.decode(B.encode(delta,2))),s);last=s;apply(round);if(allOpenAt!==null&&s.time>allOpenAt+12)break;}
 assert(opened,'natural all gates open');assert(opening>0);const ms=opened.tick*1000/60;assert(P.record([],ms,opened.r3.extraR11,expected,opened.r3.extraProps),'reconnect independent keyframe can restore open state');
 const bad=plain(opened.r3.extraR11);bad[0].id='invalid-gate';assert.equal(P.gates(bad,expected),null);assert.equal(P.frameAt(frames,-1),null);
 console.log(JSON.stringify({track,gates:opened.r3.extraR11,openingSamples:opening,branchSamples:branches,events,popcorn:pop,fullBytes:B.encode({type:'snapshot',state:opened},2).length}));
});
