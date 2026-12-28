'use strict';
const fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto'),assert=require('node:assert/strict'),test=require('node:test');
const names={victoryJingle:'victory.mp3',podiumJingle:'podium.mp3',defeatJingle:'outside.mp3',careerUnlock:'unlock.mp3',careerNeonUnlock:'unlock.mp3'};
const sha=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
test('the four approved MP3 recordings are bit-exact and shared (no duplicate mirrored assets)',()=>{
 const expected={'victory.mp3':'030315eb8edf10e805e01a842077f644200521b2332f8814aff369c6e7c87b51','podium.mp3':'fecc6275212a8219f88b4a1da51950d0f25627df26c45f74f404d7d013682eaf','outside.mp3':'8044c5eca9c05a0884a4827e3422902ba4569b5ede56ac54008758fe71c336c7','unlock.mp3':'ed6718ceff406a9d53765fcdca8bba5c0bc7b398f8674d4b11ff788f06dfd679'};
 for(const [name,hash] of Object.entries(expected))assert.equal(sha('site/assets/soundtrack-r14/'+name),hash);
 assert(!fs.existsSync('site/lab-r22d/assets/soundtrack-r14'));
});
for(const prefix of ['', 'lab-r22d/']){
 function harness(fail=false){
  const fetches=[],sources=[],osc=[];
  function param(){return {value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},linearRampToValueAtTime(){},setTargetAtTime(){}}}
  const node=()=>({connect(n){this.target=n;},disconnect(){},gain:param(),frequency:param(),detune:param(),Q:param(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param()});
  class AudioContext {state='running';currentTime=1;destination=node();resume(){return Promise.resolve()};createGain(){return node()};createDynamicsCompressor(){return node()};createAnalyser(){return node()};createBiquadFilter(){return node()};createOscillator(){const n=node();n.start=()=>{};n.stop=()=>{};osc.push(n);return n}createBufferSource(){let n=node();n.start=()=>{n.started=true};n.stop=()=>{n.stopped=true};sources.push(n);return n}decodeAudioData(b){return Promise.resolve({file:b,duration:4.5,length:100});}}
  const root={AudioContext,fetch:async(url)=>{fetches.push(url);return {ok:!fail,arrayBuffer:async()=>url}},document:{currentScript:{src:'https://example.test/ttr/'+prefix+'js/05-audio.js'}}};
  vm.runInContext(fs.readFileSync('site/'+prefix+'js/05-audio.js','utf8'),vm.createContext({window:root,URL,localStorage:{getItem:()=>null,setItem(){}},setTimeout,clearTimeout}));
  return {snd:root.TTRSound,fetches,sources,osc};
 }
 test(prefix+' preload, exact shared cue routes, gain, mute, no overlap, final elimination neutral point',async()=>{
  let {snd,fetches,sources,osc}=harness();
  await snd.unlock();await snd.preloadCues();
  for(const name of new Set(Object.values(names)))assert.equal(fetches.filter(x=>x==='https://example.test/ttr/assets/soundtrack-r14/'+name).length,1);
  for(const [kind,name] of Object.entries(names)){
   const last=sources.at(-1),before=osc.length;
   assert.equal(snd.sfx(kind),true);assert.equal(sources.at(-1).buffer.file,'https://example.test/ttr/assets/soundtrack-r14/'+name);
   assert.equal(sources.at(-1).started,true);assert.equal(osc.length,before);
   if(last)assert.equal(last.stopped,true);
  }
  assert.equal(sources.at(-1).target.gain.value,.8913);
  assert.equal(snd.sfx('podiumJingle'),true);assert.equal(sources.at(-1).target.gain.value,.8414);
  assert.equal(snd.cueDuration('victoryJingle'),4.49);assert.equal(snd.cueDuration('careerUnlock'),4.11);
  const x=sources.length;assert.equal(snd.playEliminationJingle('victoryJingle').played,'elimPoint');assert.equal(sources.length,x);
  snd.setMuted(true);assert.equal(sources.at(-1).stopped,true);assert.equal(snd.sfx('victoryJingle'),false);
 });
 test(prefix+' offline/missing decoder falls back immediately without delayed stale playback',async()=>{
  let {snd,sources,osc}=harness(true);await snd.unlock();await snd.preloadCues();
  assert.equal(snd.sfx('careerUnlock'),true);assert(osc.length>3);assert.equal(sources.length,0);
  assert.equal(snd.sfx('victoryJingle'),true);assert.equal(sources.length,0);
 });
 test(prefix+' result mapping fixed at 1 / 2–3 / 4+, unlock waits for model and uses the same standard for Neon',()=>{
  let results=fs.readFileSync('site/'+prefix+'js/11a-race-results.js','utf8');
  assert(results.includes("place===1?'victoryJingle':place<=3?'podiumJingle':'defeatJingle'"));
  assert(results.includes("won?'victoryJingle':place<=3?'podiumJingle':'defeatJingle'"));
  const reward=fs.readFileSync('site/'+prefix+'js/09-career-ui.js','utf8');
  assert(reward.indexOf("await asset.ensureShowroom(id)")<reward.indexOf("sound?.sfx(id==='neon'?'careerNeonUnlock':'careerUnlock')"));
  assert(reward.includes('rewardToken++;sound?.stopPresentationCue?.()'));
 });
}
