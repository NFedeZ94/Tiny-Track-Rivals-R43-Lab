'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),test=require('node:test');
const path=require('node:path');
const sources=['site','site/lab-r22d'];
const mf=require('./site/lab-r22d/assets/future-vehicles/manifest.json');
const read=(base,f)=>fs.readFileSync(path.join(base,'js',f),'utf8');
const active=['scatto','tuono','polvere','lampo','aero','enduro','volt','neon','roccia','martello','turbovan','titan','hotflash','metrocab','interceptor','retrosprint','apex','tempesta','behemoth','brezza'];
const legacy=(()=>{const window={};vm.runInNewContext(fs.readFileSync('race/replay-r19/js/05b-race-audio.js','utf8'),{window});return window.TTRRaceAudio})();
const plain=v=>JSON.parse(JSON.stringify(v));
for(const base of sources){
 function harness(fail=false){
  const fetches=[],sources=[],osc=[],gains=[],filters=[];
  const param=()=>({value:0,setValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v},linearRampToValueAtTime(v){this.value=v},setTargetAtTime(v){this.value=v},cancelScheduledValues(){}});
  const node=()=>({connect(n){this.target=n;},disconnect(){},gain:param(),frequency:param(),detune:param(),Q:param(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param(),playbackRate:param()});
  class AudioContext {state='running';currentTime=1;destination=node();resume(){return Promise.resolve()};createGain(){const n=node();gains.push(n);return n}createDynamicsCompressor(){return node()};createAnalyser(){const n=node();n.getFloatTimeDomainData=a=>a.fill(0);return n};createBiquadFilter(){const n=node();filters.push(n);return n}createOscillator(){const n=node();n.start=()=>{};n.stop=()=>{};osc.push(n);return n}createBufferSource(){let n=node();n.start=()=>{n.started=true};n.stop=()=>{n.stopped=true};sources.push(n);return n}
    createBuffer(ch,length,sampleRate){let data=new Float32Array(length);return {duration:length/sampleRate,length,sampleRate,getChannelData:()=>data};}}
  const root={AudioContext,fetch:async(url)=>{fetches.push(url);let b=fail?Buffer.alloc(0):fs.readFileSync(path.join(base,url.split('?')[0]));return {ok:!fail,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)}},TTRSteadyMath:{random:()=>.5},document:{currentScript:{src:'https://example.test/ttr/js/05-audio.js'}}};
  const ctx=vm.createContext({window:root,URL,localStorage:{getItem:()=>null,setItem(){}},setTimeout:()=>0,clearTimeout(){}});
  vm.runInContext(read(base,'05b-race-audio.js'),ctx);vm.runInContext(read(base,'05-audio.js'),ctx);
  return {snd:root.TTRSound,a:root.TTRRaceAudio,fetches,sources,osc,gains,filters};
 }
 const car=(id,slot=0)=>({id:slot,profile:{id,max:300},speed:170,x:slot*20,y:0,a:0});
 async function settled(){for(let i=0;i<5;i++)await new Promise(setImmediate);}
 test(base+' canonical coverage, unchanged active and reserve loops, two dormant water loops',()=>{
  const {a}=harness();
  for(const id of Object.keys(legacy.VOICES)){
    A.deepEqual(plain(a.voiceOf(id)),plain(legacy.voiceOf(id)),id);
    A.deepEqual(plain(a.mixOf(id)),plain(legacy.MIX[legacy.voiceOf(id)[0]]),id);
    for(const rpm of [0,.5,1])A.equal(a.rateOf(id,rpm),legacy.rateOf(id,rpm),id);
  }
  A.equal(active.length,20);
  const land=mf.vehicles.filter(v=>v.statsDomain==='land'&&v.id!=='future-coda-rs'), // it joined the reserves later (R38) and has no voice of its own yet
    water=mf.vehicles.filter(v=>v.statsDomain==='water');
  A.equal(land.length,15);A.equal(water.length,2);
  const unique=new Set(active.map(id=>JSON.stringify(a.voiceOf(id))));
  for(const v of land){
    A.ok(a.voiceOf(v.id),v.id);A.ok(a.supported(v.id));
    if(v.reserveId)A.equal(a.canonicalId(v.id),v.reserveId);
    A.ok(!unique.has(JSON.stringify(a.voiceOf(v.id))),v.id);unique.add(JSON.stringify(a.voiceOf(v.id)));
    A.ok(fs.existsSync(path.join(base,'assets/audio-gara-r1',a.voiceOf(v.id)[0]+'_loop.wav')));
    A.ok(a.rateOf(v.id,0)>0);A.ok(a.rateOf(v.id,1)>a.rateOf(v.id,0));
    A.equal(v.enabled,false);A.equal(v.selectable,false);A.equal(v.preload,false);
  }
  for(const v of water){
    A.equal(a.supported(v.id),true);A.equal(a.isWater(v.id),true);A.ok(a.WATER[v.id]);
    A.ok(!unique.has(JSON.stringify(a.voiceOf(v.id))),v.id);unique.add(JSON.stringify(a.voiceOf(v.id)));
    A.ok(fs.existsSync(path.join(base,'assets/audio-gara-r1',a.voiceOf(v.id)[0]+'_loop.wav')));
    A.ok(a.rateOf(v.id,1)>a.rateOf(v.id,0));A.equal(v.enabled,false);A.equal(v.selectable,false);A.equal(v.preload,false);
  }
  A.equal(unique.size,37);
 });
 test(base+' actual TTRSound entry: current and dormant engines, on-demand water, no rival voice excess',async()=>{
  const h=harness();await h.snd.unlock();
  A.equal(h.fetches.length,0); // merely initializing audio does not fetch hidden engines
  const p=car('future-cava-max');
  h.snd.preloadEngines([p.profile.id]);await settled();
  h.snd.syncEngine(p,true);A.equal(h.snd.status().raceAudio.engine,'heavy_loop');
  const sport=car('future-fiamma-x');
  h.snd.preloadEngines([sport.profile.id]);await settled();
  h.snd.syncEngine(sport,true);A.equal(h.snd.status().raceAudio.engine,'sport_loop');
  const many=active.slice(0,8).map((id,i)=>car(id,i+1));h.snd.preloadEngines(many.map(c=>c.profile.id));await settled();
  h.snd.syncRivals(many,p);A.ok(h.snd.status().raceAudio.rivals<=3);
  const before=h.fetches.length;A.ok(!h.fetches.some(x=>/outboard|liftfan/.test(x)));
  h.snd.preloadEngines(['future-squalo-gt','future-vortice-hx']);await settled();
  A.equal(h.fetches.length,before+2);
  h.snd.syncEngine({...car('future-squalo-gt'),skidVX:190,skidVY:200},true);A.equal(h.snd.status().raceAudio.engine,'outboard_loop');A.equal(h.snd.status().raceAudio.drift,false);
  h.snd.syncEngine(car('future-vortice-hx'),true);A.equal(h.snd.status().raceAudio.engine,'liftfan_loop');
  const w=harness();await w.snd.unlock();w.snd.preloadEngines(['future-squalo-gt']);await settled();A.deepEqual(w.fetches,['assets/audio-gara-r1/outboard_loop.wav?v=r1']);
  w.snd.syncEngine({...car('future-squalo-gt'),skidVX:190,skidVY:200},true);A.equal(w.snd.status().raceAudio.drift,false);
  A.ok(h.fetches.every(x=>/^assets\/audio-gara-r1\/[a-z_]+\.wav\?v=r1$/.test(x)));
  h.snd.setMuted(true);h.snd.syncEngine(p,true);h.snd.syncRivals(many,p);
  A.equal(h.snd.status().activeRivals,0);A.equal(h.snd.status().muted,true);
 });
 test(base+' unavailable recordings use distinct dormant synthesized fallbacks and water tones',async()=>{
  const h=harness(true);await h.snd.unlock();
  const ids=['scatto','future-cava-max','future-fiamma-x','future-furgosole','future-cuneo-r','future-campanella','future-squalo-gt','future-vortice-hx'];
  const freqs=[];
  for(const id of ids){h.snd.syncEngine(car(id),true);await settled();freqs.push(h.osc[0].frequency.value);}
  A.equal(h.snd.status().raceAudio.engine,null);
  A.equal(new Set(freqs.map(f=>f.toFixed(5))).size,ids.length);
  A.equal(h.snd.status().raceAudio.engine,null);
 });
}
test('both live audio entrypoints match byte-for-byte, all 3 HTML entries ask for the same version; replay source hash exact',()=>{
 for(const file of ['05-audio.js','05b-race-audio.js'])A.equal(read('site',file),read('site/lab-r22d',file));
 const keys=[];for(const html of ['site/index.html','site/lab-r22d/index.html','site/lab-r22d/extra-lab.html']){const s=fs.readFileSync(html,'utf8');const key=n=>s.match(new RegExp('/'+n+'\\.js\\?v=(rc35-[\\w-]+)'))?.[1];keys.push([key('05b-race-audio'),key('05-audio')].join(' '));A.ok(key('05b-race-audio')&&key('05-audio'));}
 A.equal(new Set(keys).size,1);
 for(const r of ['rc33','r11','r19'])A.doesNotThrow(()=>require('./race/replay-source.cjs').read('js/05b-race-audio.js',r));
});
test('two water loops are small, mirrored, seamless relative to their audio slopes, and PCM16 mono',()=>{
 for(const id of ['outboard','liftfan']){
  const name='assets/audio-gara-r1/'+id+'_loop.wav',a=fs.readFileSync('site/'+name),b=fs.readFileSync('site/lab-r22d/'+name);
  A.ok(a.equals(b));A.ok(a.length<30*1024);A.equal(a.toString('ascii',0,4),'RIFF');A.equal(a.readUInt16LE(22),1);A.equal(a.readUInt16LE(34),16);A.equal(a.readUInt32LE(24),24000);
  const x=[];for(let i=44;i<a.length;i+=2)x.push(a.readInt16LE(i)/32768);
  const slopes=x.slice(1).map((v,i)=>Math.abs(v-x[i])).sort((a,b)=>a-b);
  A.ok(Math.abs(x.at(-1)-x[0])<=slopes[Math.floor(slopes.length*.99)]*1.25);
  A.ok(x.every(v=>Math.abs(v)<.9));
 }
});
