'use strict';
const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const box={window:{}};vm.runInNewContext(fs.readFileSync('site/js/70b-suoni-3d.js','utf8'),box);
const audio=box.window.TTRShortcutAudio,recipes=box.window.TTRSuoni3D;
const names={
 'bagno-sprint':['scLavabo'],'garage-grid':['scOfficina'],'giardino-mini-gp':['scGardenBridge','scGardenSaucer'],
 'market-rush':['scMarket'],'sofa-loop':['scRemote'],'playroom-panic':['scCastle'],'laundry-slide':['scIroning'],
 'terrazza-veloce':['scTerrace'],'lab-finale':['scLabRack','scLabTray'],
};
const closed=()=>({state:'closed',openingAt:null,openedAt:null,duration:1.5});
function race(track){const gates=names[track].map(closed);let pilot=track==='bagno-sprint'?{bathFoamPilot:gates[0]}:track==='garage-grid'?{garagePilot:gates[0]}:track==='giardino-mini-gp'?{gardenPilot:{gates}}:{extraPilot:{gates}};
 return [{trackId:track,time:0,countdown:0,...pilot},gates];}
test('all nine newer tracks: one original mechanism cue per gate; no repeat on opening/open snapshots',()=>{
 for(const [track,cues] of Object.entries(names)){
  const [r,gates]=race(track),out=[],snd={sfx:s=>out.push(s)};
  assert(audio.authored(r));audio.step(r,snd);assert.deepEqual(out,[]);
  gates.forEach((g,i)=>{const at=5+i*4;r.time=at;Object.assign(g,{state:'opening',openingAt:at});audio.step(r,snd);
   for(let j=0;j<20;j++)audio.step(r,snd,at+j*.05);
   Object.assign(g,{state:'open',openedAt:at+1.5});audio.step(r,snd,at+1.5);audio.step(r,snd,at+1.55);
  });assert.deepEqual(out,cues,track);
 }
});
test('fresh open packet when opening frame missed, stale reconnect, backwards presentation, mode guard and round restart',()=>{
 const [r,[g]]=race('garage-grid'),out=[],snd={sfx:s=>out.push(s)};
 Object.assign(g,{state:'open',openingAt:4,openedAt:5.5});audio.step(r,snd,5.60);assert.deepEqual(out,['scOfficina']);
 audio.step(r,snd,5.10);audio.step(r,snd,6);assert.equal(out.length,1);
 const [resume,[rg]]=race('bagno-sprint');Object.assign(rg,{state:'open',openingAt:4,openedAt:5.5});audio.step(resume,snd,12);audio.step(resume,snd,12.1);assert.equal(out.length,1);
 const [offline,[og]]=race('sofa-loop');Object.assign(og,{state:'open',openingAt:-10,openedAt:-8});audio.step(offline,snd,0);assert.equal(out.length,1);
 r.r40Elimination={round:2,phase:'race'};r.countdown=2;Object.assign(g,{state:'opening',openingAt:20,openedAt:null});audio.step(r,snd,20);assert.equal(out.length,1);
 r.countdown=0;audio.step(r,snd,20.1);assert.equal(out.length,2);
});
test('three existing circuits unchanged, and each new in-game effect has valid non-silent deterministic samples',()=>{
 for(const trackId of ['colazione-turbo','box-di-biliardo','desk-drift'])assert(!audio.authored({trackId,regole3d:{}}));
 for(const name of Object.values(names).flat()){
  assert(recipes.ha(name));const a=recipes.onda(name,24000),b=recipes.onda(name,24000);
  assert(a.length>2400&&a.length<72000,name);assert.deepEqual(a,b);assert(a.every(Number.isFinite));
  assert(a.some(v=>Math.abs(v)>.2));assert.equal(Math.abs(a.at(-1)),0);
 }
});
test('live hooks installed for offline pilot and delayed online state (no server/proof changes)',()=>{
 const off=fs.readFileSync('site/js/06-game-legacy.js','utf8'),on=fs.readFileSync('site/lab-r22d/js/06-game-legacy.js','utf8');
 assert(off.includes('shortcutAudio.step(race,SND)'));
 assert(off.includes('window.TTRRegole3D.passo(race,authoredShortcut?null:SND)'));
 assert(on.includes('window.TTRShortcutAudio.step(r,SND,q.view.time)'));
 assert(on.includes('window.TTRShortcutAudio?.authored(r)?null:SND'));
});
