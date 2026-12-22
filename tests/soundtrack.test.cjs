'use strict';
// MUSICHE R2: menu and garage themes chosen by the owner on 22/12/2026, and CPU engines audible offline.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {shipped,run,root}=require('./shipped.cjs');
const read=p=>fs.readFileSync(path.join(root,p));
const FOLDER='assets/shared/main+r22d/soundtrack-r20/',SOURCE='src/shared/audio/main+r22d/05-audio.js';
const MENU='M01-Menu-Pocket-Pole-Heritage',GARAGE='G01-Garage-Officina-Luce',CALM='M02-TTR-Soft',OLD='M01-Menu-Principale';
const LENGTH={[MENU]:53.33333333,[GARAGE]:72.45283333,[CALM]:35.55};
const APPROVED={
  [MENU+'.ogg']:'566f16e44f844225bad310df7a42101e56c3eb2abfcf8a5ca853621f8e33a465',
  [MENU+'.mp3']:'8086fda6a516cc0667de3734757c5fd38dbb10e7ed98f0d977e10bd7e3365c10',
  [GARAGE+'.ogg']:'8f1ee8d41c2ec153aa1f3422d24651b51560124e9beb42d8f9535916d7f242fa',
  [GARAGE+'.mp3']:'f7a3dfb001092dcd1865baf72b82f42ca3a9bed4e052fec17ee62849756477ea'};

function param(value=0){return {value,setTargetAtTime(v){this.value=v;},setValueAtTime(v){this.value=v;},
  linearRampToValueAtTime(v){this.value=v;},exponentialRampToValueAtTime(v){this.value=v;},cancelScheduledValues(){}};}
// opus: 'yes' reads Ogg, 'no' refuses it, 'clip' reads the tiny probe but fails on the real file.
function player({missing=[],padding=0,hold=false,opus='yes'}={}){
  const node=extra=>({connect(){},disconnect(){},...extra}),songs=[],requests=[],held=[],dropped=[],limits=[],names=new Map();let notes=0;
  const refuse=()=>Promise.reject(Object.assign(Error('cannot decode'),{name:'EncodingError'}));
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
    decodeAudioData(bytes){const file=names.get(bytes);
      if(!file){assert.equal(Buffer.from(bytes).subarray(0,4).toString(),'OggS');return opus==='no'?refuse():Promise.resolve({length:2880});}
      const [name,type]=file.split('.');if(type==='ogg'&&opus!=='yes')return refuse();
      const rate=48000,data=new Float32Array(6000).fill(.2);data.fill(0,0,Math.round(padding*rate));
      return Promise.resolve({file,sampleRate:rate,duration:LENGTH[name]+(padding?padding+.0041:0),getChannelData:()=>data});}
  }
  const context={AudioContext:FakeContext,console,Promise,Math,Map,Set,Object,JSON,Number,String,Float32Array,Uint8Array,atob,AbortController,
    localStorage:{getItem:()=>null,setItem(){}},setTimeout:(f,ms)=>{if(ms>=10000)limits.push(ms);return 0;},clearTimeout(){},setInterval:()=>1,clearInterval(){},
    fetch:async(url,{signal}={})=>{const file=url.split('/').at(-1).split('?')[0];requests.push(file);
      if(hold)await new Promise((r,stop)=>{held.push(r);signal?.addEventListener('abort',()=>{dropped.push(file);stop(signal.reason);});});
      if(missing.some(m=>file.startsWith(m)))return {ok:false,status:404};
      const bytes={};names.set(bytes,file);return {ok:true,arrayBuffer:async()=>bytes};}};
  context.window=context;vm.createContext(context);vm.runInContext(read(SOURCE).toString('utf8'),context);
  const sound=context.TTRSound;sound.initialize();
  const settle=async()=>{for(let i=0;i<30;i++)await new Promise(setImmediate);};
  return {sound,songs,requests,dropped,limits,settle,release:()=>held.splice(0).forEach(f=>f()),notes:()=>notes,
    playing:()=>songs.filter(s=>!s.stopped).map(s=>s.buffer.file)};
}

test('the approved recordings ship unchanged to both clients and to the offline copy, with their licences',()=>{
  const map=new Map(JSON.parse(read('config/runtime-map.json')).files.map(f=>[f.target,f.source]));
  const offline=new Map(JSON.parse(read('src/client/main/public/r33-offline-manifest.json')).files.map(f=>[f.path,f.sha256]));
  for(const [file,sha] of Object.entries(APPROVED)){const target='assets/soundtrack-r20/'+file;
    assert.equal(crypto.createHash('sha256').update(read(FOLDER+file)).digest('hex'),sha,file);
    for(const site of ['site/','site/lab-r22d/'])assert.equal(map.get(site+target),FOLDER+file);
    assert.equal(offline.get(target),sha);}
  for(const file of ['drums-LICENSE.txt','drums-README.txt','bass-LICENSE.txt','bass-README.txt'])
    assert.ok(map.has('site/assets/soundtrack-r20/crediti/'+file),file);
  assert.match(read(FOLDER+'NOTICE.txt').toString('utf8'),/MuldjordKit by Lars Muldjord[\s\S]*creativecommons\.org\/licenses\/by\/4\.0/);
  const settings=read('src/client/main/core/06-game-legacy/12-showroom-ui-and-camera.jsfrag').toString('utf8');
  assert.equal(settings.match(/ (?:it|en|es|de|fr|pt):'[^']*\{0\}[^']*Lars Muldjord[^']*\{1\}/g).length,6,'credits in six languages');
  assert.ok(map.has(`site/assets/soundtrack-r20/${CALM}.mp3`)&&map.has(`site/assets/soundtrack-r20/${OLD}.mp3`),'kept for rollback');
  assert.ok(!read(SOURCE).includes(OLD),'the old menu theme is no longer played');
});

test('menu, garage and back: one theme at a time, no restart while browsing cars',async()=>{
  const p=player();p.sound.music('menu');await p.settle();assert.deepEqual(p.playing(),[MENU+'.ogg']);
  await p.sound.preloadTheme('garage');const notes=p.notes();
  p.sound.music('garage');assert.deepEqual(p.playing(),[GARAGE+'.ogg']);
  for(let i=0;i<10;i++)p.sound.music('garage');
  assert.equal(p.songs.length,2);assert.equal(p.notes(),notes,'no synthesized melody in between');
  for(const screen of ['menu','careerHome','quickPrep','menu'])p.sound.music(screen);
  assert.deepEqual(p.playing(),[MENU+'.ogg']);assert.equal(p.songs.length,3);
  p.sound.music('resultWin');await p.settle();assert.deepEqual(p.playing(),[CALM+'.mp3'],'results keep their own theme');
});

test('one format per device: Ogg where it really decodes, MP3 elsewhere, never both in memory',async()=>{
  const files=p=>p.requests.filter(f=>f.startsWith('M01')||f.startsWith('G01'));
  const visit=async p=>{p.sound.music('menu');await p.settle();p.sound.music('garage');await p.settle();return files(p);};
  const modern=player();assert.deepEqual(await visit(modern),[MENU+'.ogg',GARAGE+'.ogg']);
  const old=player({opus:'no'});assert.deepEqual(await visit(old),[MENU+'.mp3',GARAGE+'.mp3']);
  assert.deepEqual(old.playing(),[GARAGE+'.mp3']);
  const liar=player({opus:'clip'});
  assert.deepEqual(await visit(liar),[MENU+'.ogg',MENU+'.mp3',GARAGE+'.mp3'],'one failure is enough to stop asking for Ogg');
  const partial=player({missing:[GARAGE+'.ogg']});await visit(partial);assert.deepEqual(partial.playing(),[GARAGE+'.mp3']);
});

test('a slow download waits in silence; a failed one keeps the previous garage theme or the synthesizer',async()=>{
  for(const screen of ['menu','garage']){const slow=player({hold:true});slow.sound.music(screen);await slow.settle();
    const notes=slow.notes();assert.deepEqual(slow.playing(),[]);slow.release();await slow.settle();
    assert.deepEqual(slow.playing(),[(screen==='menu'?MENU:GARAGE)+'.ogg']);assert.equal(slow.notes(),notes);}
  const left=player({hold:true});left.sound.music('garage');await left.settle();left.sound.music('menu');
  for(let i=0;i<3;i++){left.release();await left.settle();}assert.deepEqual(left.playing(),[MENU+'.ogg'],'leaving early cancels it');
  const garage=player({missing:[GARAGE]});garage.sound.music('garage');await garage.settle();
  assert.deepEqual(garage.playing(),[CALM+'.mp3']);
  const menu=player({missing:[MENU]});menu.sound.music('menu');await menu.settle();
  assert.deepEqual(menu.playing(),[]);assert.equal(menu.sound.status().mode,'menu','the synthesizer takes over');
});

test('slow network: the two heavy themes get more time, and give way to a race instead of loading under it',async()=>{
  const p=player({hold:true}),[menu,garage,race]=[MENU+'.ogg',GARAGE+'.ogg','01-Colazione-Turbo.mp3'];
  p.sound.music('menu');await p.settle();void p.sound.preloadTheme('garage');await p.settle();
  assert.deepEqual(p.requests,[menu,garage]);assert.deepEqual(p.limits,[60000,60000]);
  p.sound.preloadRace('colazione-turbo','race');await p.settle();
  assert.deepEqual(p.dropped,[garage],'the circuit takes the place of the garage, the menu is still listening');
  assert.ok(p.requests.includes(race));assert.ok(!p.requests.some(f=>f.endsWith('.mp3')&&/^[MG]0/.test(f)),'dropping is not a format problem');
  const notes=p.notes();p.sound.preloadEngines([]);p.sound.stopMusic();await p.settle();
  assert.deepEqual(p.dropped,[garage,menu]);assert.equal(p.notes(),notes,'and no substitute melody starts on the grid');
  p.release();await p.settle();p.sound.music('race');await p.settle();assert.deepEqual(p.playing(),[race]);
  p.sound.music('menu');await p.settle();p.release();await p.settle();assert.deepEqual(p.playing(),[menu],'asked again after the race');
  const waiting=player({hold:true});waiting.sound.music('garage');await waiting.settle();waiting.sound.preloadRace('colazione-turbo','race');
  await waiting.settle();assert.deepEqual(waiting.dropped,[],'whoever is in the garage keeps waiting for it');
});

test('the repeat skips the silent padding only where the browser keeps it',async()=>{
  for(const [screen,name] of [['menu',MENU],['garage',GARAGE]]){
    const clean=player();clean.sound.music(screen);await clean.settle();
    assert.deepEqual([clean.songs[0].loopStart,clean.songs[0].loopEnd,clean.songs[0].offset],[0,0,0]);
    const padded=player({padding:.023});padded.sound.music(screen);await padded.settle();const s=padded.songs[0];
    assert.ok(Math.abs(s.loopStart-.0226)<.001,String(s.loopStart));assert.equal(s.offset,s.loopStart);
    assert.ok(Math.abs(s.loopEnd-s.loopStart-LENGTH[name])<1e-6);}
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
