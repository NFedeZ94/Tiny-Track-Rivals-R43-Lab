'use strict';
// MUSICHE R1: menu and garage themes chosen by the owner on 22/12/2026, and CPU engines audible offline.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {shipped,run,root}=require('./shipped.cjs');
const read=p=>fs.readFileSync(path.join(root,p));
const FOLDER='assets/shared/main+r22d/soundtrack-r20/',SOURCE='src/shared/audio/main+r22d/05-audio.js';
const MENU='M01-Menu-Principale',GARAGE='G01-Garage-Officina-Luce',CALM='M02-TTR-Soft';
const LENGTH={[MENU]:27.82609375,[GARAGE]:72.45283333,[CALM]:35.55};

function param(value=0){return {value,setTargetAtTime(v){this.value=v;},setValueAtTime(v){this.value=v;},
  linearRampToValueAtTime(v){this.value=v;},exponentialRampToValueAtTime(v){this.value=v;},cancelScheduledValues(){}};}
function player({missing=[],padding=0,hold=false}={}){
  const node=extra=>({connect(){},disconnect(){},...extra}),songs=[],requests=[],held=[];let notes=0;
  const names=new Map();
  class FakeContext{
    constructor(){this.state='running';this.currentTime=0;this.destination={};this.sampleRate=48000;}
    resume(){return Promise.resolve();}
    createGain(){return node({gain:param(1)});}
    createBiquadFilter(){return node({frequency:param(),Q:param(),gain:param()});}
    createDynamicsCompressor(){return node({threshold:param(),knee:param(),ratio:param(),attack:param(),release:param()});}
    createAnalyser(){return node({fftSize:0,getFloatTimeDomainData(){}});}
    createOscillator(){notes++;return node({frequency:param(),detune:param(),start(){},stop(){}});}
    createBufferSource(){const s=node({loop:false,loopStart:0,loopEnd:0,playbackRate:param(1),
      start(at,offset){s.offset=offset;if(s.loop)songs.push(s);},stop(){s.stopped=true;}});return s;}
    decodeAudioData(bytes){const name=names.get(bytes),rate=48000,silent=Math.round(padding*rate);
      const data=new Float32Array(6000).fill(.2);data.fill(0,0,silent);
      return Promise.resolve({name,sampleRate:rate,duration:LENGTH[name]+(padding?padding+.0041:0),getChannelData:()=>data});}
  }
  const context={AudioContext:FakeContext,console,Promise,Math,Map,Set,Object,JSON,Number,String,Float32Array,
    localStorage:{getItem:()=>null,setItem(){}},setTimeout:()=>0,clearTimeout(){},setInterval:()=>1,clearInterval(){},
    fetch:async url=>{const name=url.split('/').at(-1).split('.mp3')[0];requests.push(url);
      if(hold)await new Promise(r=>held.push(r));
      if(missing.includes(name))return {ok:false,status:404};
      const bytes={};names.set(bytes,name);return {ok:true,arrayBuffer:async()=>bytes};}};
  context.window=context;vm.createContext(context);vm.runInContext(read(SOURCE).toString('utf8'),context);
  const sound=context.TTRSound;sound.initialize();
  const settle=async()=>{for(let i=0;i<20;i++)await new Promise(setImmediate);};
  return {sound,songs,requests,settle,release:()=>held.splice(0).forEach(f=>f()),notes:()=>notes,
    playing:()=>songs.filter(s=>!s.stopped).map(s=>s.buffer.name)};
}

test('the two approved recordings ship unchanged to both clients and to the offline copy',()=>{
  const approved={[MENU]:'053714f21960b4d87999646e55343a90ecd15339beb798584ba99424007be226',
    [GARAGE]:'a9dbacfed18153ff63a62e08fed1451cdfd5cd62a9140c76b205d1cd2ead6d34'};
  const map=new Map(JSON.parse(read('config/runtime-map.json')).files.map(f=>[f.target,f.source]));
  const offline=new Map(JSON.parse(read('src/client/main/public/r33-offline-manifest.json')).files.map(f=>[f.path,f.sha256]));
  for(const [name,sha] of Object.entries(approved)){const file=`assets/soundtrack-r20/${name}.mp3`;
    assert.equal(crypto.createHash('sha256').update(read(FOLDER+name+'.mp3')).digest('hex'),sha);
    for(const site of ['site/','site/lab-r22d/'])assert.equal(map.get(site+file),FOLDER+name+'.mp3');
    assert.equal(offline.get(file),sha);}
  assert.ok(map.has(`site/assets/soundtrack-r20/${CALM}.mp3`),'the previous garage theme stays for results and rollback');
});

test('menu, garage and back: one theme at a time, no restart while browsing cars',async()=>{
  const p=player();p.sound.music('menu');await p.settle();assert.deepEqual(p.playing(),[MENU]);
  await p.sound.preloadTheme('garage');const notes=p.notes();
  p.sound.music('garage');assert.deepEqual(p.playing(),[GARAGE]);
  for(let i=0;i<10;i++)p.sound.music('garage');
  assert.equal(p.songs.length,2);assert.equal(p.notes(),notes,'no synthesized melody in between');
  for(const screen of ['menu','careerHome','quickPrep','menu'])p.sound.music(screen);
  assert.deepEqual(p.playing(),[MENU]);assert.equal(p.songs.length,3);
  p.sound.music('resultWin');await p.settle();assert.deepEqual(p.playing(),[CALM],'results keep their own theme');
});

test('a slow download waits in silence, a failed one keeps the previous garage theme',async()=>{
  const slow=player({hold:true});slow.sound.music('garage');await slow.settle();const notes=slow.notes();
  assert.deepEqual(slow.playing(),[]);slow.release();await slow.settle();assert.deepEqual(slow.playing(),[GARAGE]);
  assert.equal(slow.notes(),notes);
  const left=player({hold:true});left.sound.music('garage');await left.settle();left.sound.music('menu');left.release();
  await left.settle();left.release();await left.settle();assert.deepEqual(left.playing(),[MENU],'leaving early cancels it');
  const failed=player({missing:[GARAGE]});failed.sound.music('garage');await failed.settle();assert.deepEqual(failed.playing(),[CALM]);
});

test('the repeat skips the silent padding only where the browser keeps it',async()=>{
  const clean=player();clean.sound.music('garage');await clean.settle();
  assert.deepEqual([clean.songs[0].loopStart,clean.songs[0].loopEnd,clean.songs[0].offset],[0,0,0]);
  const padded=player({padding:.023});padded.sound.music('garage');await padded.settle();const s=padded.songs[0];
  assert.ok(Math.abs(s.loopStart-.0224)<.001,String(s.loopStart));assert.equal(s.offset,s.loopStart);
  assert.ok(Math.abs(s.loopEnd-s.loopStart-LENGTH[GARAGE])<1e-6);
});

for(const client of ['main','r22d'])test(`${client}: nearby CPU engines are heard offline, network cars online as before`,()=>{
  const me={id:0},live={id:1},cars=[me,live,{id:2,done:true},{id:3,eliminated:true},{id:4,tableFalling:.3}];
  const state={race:{mode:'race',cars},onlineResumeUntil:0};
  const engines=run(shipped(client,'08-race-initialization-recovery-ai','rivalEngines'),state);
  assert.deepEqual([...engines(true,me,1000)],[live]);assert.equal(engines(false,me,1000).length,0,'pause, countdown, finish');
  state.race.mode='online';state.race.cars=[me,{id:5,netAt:900,netRender:{x:7}},{id:6,netAt:100}];
  const online=engines(true,me,1000);assert.equal(online.length,1);assert.equal(online[0].x,7);
  state.onlineResumeUntil=5000;assert.equal(engines(true,me,1000).length,0);
  state.race=null;assert.equal(engines(true,null,1000).length,0);
});
