'use strict';
// AUDIO GARA R1: recorded engines and tyre skid. Drives the shipped module with a fake AudioContext and the real WAV files.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p));
const AUDIO='src/shared/audio/main+r22d/',ASSETS='assets/shared/main+r22d/audio-gara-r1/';
const FILES=['buggy','compact','electric','heavy','muscle','rally','sport'].map(n=>n+'_loop').concat('drift_loop','drift_short');

function param(value){return {value,setTargetAtTime(v){this.value=v;},setValueAtTime(v){this.value=v;},
  linearRampToValueAtTime(v){this.value=v;},cancelScheduledValues(){}};}
function fakeContext(){
  const node=extra=>({outputs:[],connect(n){this.outputs.push(n);},disconnect(){this.off=true;},...extra});
  const ctx={currentTime:0,created:0,sources:[],
    createGain(){ctx.created++;return node({gain:param(1)});},
    createBiquadFilter(){ctx.created++;return node({type:'',frequency:param(350),Q:param(1)});},
    createBufferSource(){ctx.created++;const s=node({buffer:null,loop:false,playbackRate:param(1),
      start(at,offset,duration){this.started=true;this.duration=duration;},stop(){this.stopped=true;}});ctx.sources.push(s);return s;},
    createBuffer(channels,length,sampleRate){const data=new Float32Array(length);
      return {length,sampleRate,duration:length/sampleRate,getChannelData:()=>data};}};
  return ctx;
}
function setup({missing=false}={}){
  const timers=[],requests=[];
  const context={console,DataView,Float32Array,Promise,Math,Error,Map,Set,Object,String,Number,
    setTimeout:f=>{timers.push(f);return timers.length;},clearTimeout:id=>{if(id)timers[id-1]=null;}};
  context.window=context;vm.createContext(context);vm.runInContext(read(AUDIO+'05b-race-audio.js').toString('utf8'),context);
  const ctx=fakeContext(),engineBus={bus:'engine'},fxBus={bus:'fx'};
  const fetcher=async url=>{requests.push(url);const name=url.split('/').at(-1).split('?')[0];
    if(missing)return {ok:false,status:404};const b=read(ASSETS+name);
    return {ok:true,arrayBuffer:async()=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength)};};
  const api=context.TTRRaceAudio,audio=api.create({ctx,engineBus,fxBus,fetcher});
  const settle=async()=>{for(let i=0;i<20;i++)await new Promise(setImmediate);};
  const elapse=()=>{for(let i=0;i<timers.length;i++){const f=timers[i];timers[i]=null;f?.();}};
  const playing=()=>ctx.sources.filter(s=>s.loop&&!s.stopped);
  return {api,audio,ctx,requests,settle,elapse,playing};
}
const car=(id,extra={})=>({id:0,speed:200,a:0,skidVX:0,skidVY:0,profile:{id,max:300},...extra});

test('every car has a recorded archetype and every file ships to both clients and to the offline copy',()=>{
  const {api}=setup(),synth=read(AUDIO+'05-audio.js').toString('utf8');
  const roster=[...synth.slice(synth.indexOf('vehicleTones={')).matchAll(/^ {4}([a-z0-9]+):\{type:/gm)].map(m=>m[1]);
  assert.equal(roster.length,20);for(const id of roster)assert.ok(api.VOICES[id],id);
  assert.equal(Object.keys(api.VOICES).length,26);
  for(const [name,semitones] of Object.values(api.VOICES)){assert.ok(FILES.includes(name+'_loop'),name);
    assert.ok(api.RATES[name]&&api.MIX[name]&&Math.abs(semitones)<=4,name);}
  const map=JSON.parse(read('config/runtime-map.json')),targets=new Map(map.files.map(f=>[f.target,f.source]));
  const offline=new Map(JSON.parse(read('src/client/main/public/r33-offline-manifest.json')).files.map(f=>[f.path,f.size]));
  for(const name of FILES){const file=`assets/audio-gara-r1/${name}.wav`;
    for(const site of ['site/','site/lab-r22d/'])assert.equal(targets.get(site+file),ASSETS+name+'.wav');
    assert.equal(offline.get(file),read(ASSETS+name+'.wav').length,name);}
  assert.ok(offline.has('js/05b-race-audio.js'));
});

test('WAV reader keeps every sample and rejects anything else',()=>{
  const {api,ctx}=setup(),raw=read(ASSETS+'compact_loop.wav');
  const bytes=b=>b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength),wav=api.parseWav(bytes(raw),ctx);
  assert.equal(wav.length,168884);assert.equal(wav.sampleRate,48000);
  assert.equal(Math.round(wav.getChannelData(0)[168883]*32768),raw.readInt16LE(raw.length-2));
  assert.throws(()=>api.parseWav(bytes(Buffer.alloc(200)),ctx));
  assert.throws(()=>api.parseWav(bytes(raw.subarray(0,40)),ctx));
});

test('the long skid loop has no silent hole and no step at the repeat point',()=>{
  const {api,ctx}=setup(),raw=read(ASSETS+'drift_loop.wav');
  const loop=api.seamless(api.parseWav(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length),ctx),ctx),x=loop.getChannelData(0);
  const level=[];for(let i=0;i+2400<=x.length;i+=2400){let e=0;for(let k=i;k<i+2400;k++)e+=x[k]*x[k];level.push(10*Math.log10(e/2400));}
  assert.ok(Math.max(...level)-Math.min(...level)<10,level.map(v=>v.toFixed(1)).join(' '));
  let steps=0;for(let i=1;i<x.length;i++)steps=Math.max(steps,Math.abs(x[i]-x[i-1]));
  assert.ok(Math.abs(x[0]-x[x.length-1])<steps);
});

test('missing files keep the synthesizer and are retried later, never every frame',async()=>{
  const {audio,ctx,requests,settle,playing}=setup({missing:true});
  for(let i=0;i<100;i++){ctx.currentTime+=.05;assert.equal(audio.engine(car('scatto',{skidVY:90}),true,.5,false,false),false);
    if(i%10===0)await settle();}
  assert.equal(audio.driftReady(),false);assert.equal(playing().length,0);assert.equal(requests.length,3);
  ctx.currentTime+=30;audio.engine(car('scatto'),true,.5,false,false);await settle();assert.equal(requests.length,6);
});

test('one local loop, no new nodes while driving, crossfade on a new car',async()=>{
  const {audio,ctx,settle,playing,api}=setup();audio.prepare('scatto');await settle();
  assert.equal(audio.engine(car('scatto'),false,0,false,false),false,'silent during the countdown');assert.equal(playing().length,0);
  assert.equal(audio.engine(car('scatto'),true,.2,false,false),true);const nodes=ctx.created;
  for(let i=0;i<400;i++){ctx.currentTime+=.05;assert.equal(audio.engine(car('scatto'),true,i/400,i%50===0,false),true);}
  assert.equal(ctx.created,nodes);assert.equal(playing().length,1);
  assert.ok(Math.abs(playing()[0].playbackRate.value-api.rateOf('scatto',399/400))<1e-9);
  audio.prepare('tuono');await settle();audio.engine(car('tuono'),true,.5,false,false);
  assert.equal(playing().length,1);assert.equal(ctx.sources.filter(s=>s.stopped).length,1);
  assert.equal(audio.engine(car('hotflash'),true,.5,false,false),true);
  assert.equal(ctx.sources.length,2,'same archetype: only the pitch changes');
});

test('seven rivals share three quiet voices, the nearest first',async()=>{
  const {audio,ctx,settle,playing,api}=setup(),ids=['tuono','volt','titan','enduro','aero','polvere','scatto'];
  for(const id of ids)audio.prepare(id);await settle();
  const near=list=>list.map(([i,d])=>({c:car(ids[i],{id:i+1}),d})).sort((a,b)=>a.d-b.d).slice(0,3);
  audio.rivals(near([[0,40],[1,90],[2,140],[3,200],[4,260],[5,300],[6,330]]));assert.equal(playing().length,3);
  const nodes=ctx.created;for(let i=0;i<200;i++){ctx.currentTime+=.05;audio.rivals(near([[0,40+i/9],[1,90],[2,140-i/9]]));}
  assert.equal(ctx.created,nodes);assert.equal(audio.status().rivals,3);
  const level=s=>s.outputs[0].outputs[0].outputs[0].gain.value,length=s=>s.buffer.length;
  const share=[['muscle',167889],['electric',47942],['heavy',172320]].map(([name,n])=>level(playing().find(s=>length(s)===n))/api.MIX[name][0]);
  assert.ok(share[0]>share[1]&&share[1]>share[2]&&share[2]>0,'the nearest car is the clearest: '+share);
  assert.ok(share[0]<api.RIVAL_LEVELS[0]&&Math.hypot(...api.RIVAL_LEVELS)<.8,'all together stay below the own engine');
  audio.rivals([]);assert.ok(playing().every(s=>s.outputs[0].outputs[0].outputs[0].gain.value===0));
});

test('a slide plays one attack and one loop; oil, jumps, tunnels, respawns and pause stay silent',async()=>{
  const {audio,ctx,settle,elapse,playing,api}=setup();audio.prepare('aero');await settle();
  const frame=(extra,live=true)=>{ctx.currentTime+=.05;audio.engine(car('aero',extra),live,.6,false,false);return audio.status().drift;};
  assert.equal(frame({skidVY:20}),false,'below the smoke threshold');
  for(let i=0;i<20;i++)assert.equal(frame({skidVY:60}),true);
  assert.equal(ctx.sources.filter(s=>s.duration===api.SKID.chirp).length,1);assert.equal(playing().length,2);
  assert.equal(frame({skidVY:24}),true,'hysteresis');assert.equal(frame({skidVY:10}),false);
  for(const extra of [{oilSpin:.5},{slip:.5},{jump:.3},{boxTransit:.4},{tableFalling:.2},{bridgeFalling:.2},{respawnGrace:1},{speed:60},{done:true}]){
    assert.equal(frame({skidVY:90,...extra}),false,JSON.stringify(extra));}
  assert.equal(frame({skidVY:90}),true);assert.equal(frame({skidVY:90},false),false,'pause, finish and background');
  const online={skidVY:0,netPrediction:{a:0,svx:0,svy:80}};assert.equal(frame(online),true,'online reads the local prediction');
  audio.silence();assert.equal(audio.status().drift,false);elapse();assert.equal(playing().length,0,'silent voices release their source');
});
