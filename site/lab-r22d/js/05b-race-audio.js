/* Tiny Track Rivals — AUDIO GARA R1: recorded engine loops and tyre skid. Client only, observed state only.
 * Land recordings: BigSoundBank / LaSonotheque, CC0 (sources and licence in docs/AUDIO-GARA-R1.md). Water loops: original approved prototype sound effects.
 * The synthesizer of 05-audio.js stays as the immediate fallback: a voice moves to its recording when the buffer
 * is ready, and simply keeps the synthesizer when the file cannot be downloaded or decoded. */
(function(root){'use strict';
 const chance=root.TTRSteadyMath?.random||Math.random; // Its own dice: a sound never moves the random numbers of a race.
 const DIR='assets/audio-gara-r1/',VERSION='r1',FADE=.12,RIVAL_VOICES=3,RIVAL_RANGE=340;
 // Archetype and pitch offset in semitones, from the owner's map: 20 roster cars, then the 6 hidden reserve cars.
 const VOICES=Object.freeze({
  scatto:['compact',0],tuono:['muscle',0],polvere:['rally',-1],lampo:['sport',1],aero:['sport',0],enduro:['buggy',3],
  volt:['electric',0],neon:['electric',2],roccia:['heavy',2],martello:['heavy',0],turbovan:['heavy',3],titan:['heavy',-1],
  hotflash:['muscle',1],metrocab:['compact',-2],interceptor:['muscle',2],retrosprint:['compact',1],apex:['sport',4],
  tempesta:['rally',2],behemoth:['heavy',-3],campanella:['heavy',-2],cava:['heavy',-4],brezza:['sport',2],
  bottone:['compact',2],rovente:['sport',3],bolla:['compact',-1],trike3:['buggy',1],scheggia:['rally',3],rossa:['buggy',-1]});
 // Playback rate when standing still and at top speed, from the package manifest.
 const RATES=Object.freeze({compact:[.78,1.78],muscle:[.72,1.53],rally:[.81,1.92],sport:[.76,1.89],heavy:[.82,1.38],
  buggy:[.74,1.79],electric:[.68,1.65],outboard:[.34,1.02],liftfan:[.66,1.03]});
 // Level at top speed and low-pass range in Hz. Measured against the race music (-37 LUFS): the engine keeps the loudness
 // of the synthesizer on headphones and sits next to the music on a phone speaker, where the darker loops need more gain.
 const MIX=Object.freeze({compact:[.150,1100,3300],muscle:[.265,1900,4600],rally:[.220,1700,4600],sport:[.150,2100,5600],
  heavy:[.180,1500,4000],buggy:[.225,1700,4600],electric:[.150,1900,5200],outboard:[.19,1000,3400],liftfan:[.14,1550,4900]});
 // Rivals, against the local engine: the nearest car must emerge from music and engine when it comes alongside (measured per
 // critical band, 22/12/2026), the second and third only fill the background.
 const RIVAL_LEVELS=Object.freeze([.60,.38,.26]);
 // Same thresholds and intensity as the tyre smoke (28 px/s of slide above 90 px/s, full at 115); lower exit to avoid chatter.
 const SKID=Object.freeze({on:28,off:20,full:115,speed:90,attack:.035,release:.125,chirp:.18,cooldown:.32});
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 // Dormant catalogue IDs stay source-only. Reserved aliases retain the exact approved R1 loops.
 const RESERVE_ALIASES=Object.freeze({
  'future-mini-rally':'scheggia','future-atv-trike':'trike3','future-rasante':'rossa',
  'future-tascorri':'bottone','future-vampa-vx':'rovente','future-guscio63':'bolla'});
 const LAND=Object.freeze({
  'future-cuneo-r':['rally',.75],'future-fiamma-x':['sport',3.5],
  'future-cava-max':['heavy',-5],'future-campanella':['heavy',-2],
  'future-azzurra-neo':['sport',-.75],'future-furgosole':['compact',-3],
  'future-ellisse16':['muscle',-1],'future-arco40':['sport',-2],
  'future-doppio-rosso':['heavy',-4]});
 // Original audition-derived seamless loops; water physics and roster remain separately dormant.
 const WATER=Object.freeze({'future-squalo-gt':['outboard',0],'future-vortice-hx':['liftfan',0]});
 const isWater=id=>Object.hasOwn(WATER,id);
 const canonicalId=id=>RESERVE_ALIASES[id]||id;
 const ENGINE_OVERRIDES=Object.freeze({
  'future-cuneo-r':[1.01,1.05,1.05],'future-fiamma-x':[.98,1.08,1.08],
  'future-cava-max':[1.05,.82,.78],'future-campanella':[.98,.96,1.02],
  'future-azzurra-neo':[.96,.97,.94],'future-furgosole':[1.00,.89,.86],
  'future-ellisse16':[.98,1.08,1.12],'future-arco40':[1.00,1.06,1.03],
  'future-doppio-rosso':[1.02,.92,.89]});
 const voiceOf=id=>WATER[id]||LAND[canonicalId(id)]||VOICES[canonicalId(id)]||VOICES.scatto;
 const supported=id=>!!voiceOf(id);
 function mixOf(id){
  const voice=voiceOf(id);if(!voice)return null;
  const mix=MIX[voice[0]],scale=ENGINE_OVERRIDES[canonicalId(id)];
  return scale?mix.map((v,i)=>v*scale[i]):mix;
 }
 function rateOf(id,rpm){const voice=voiceOf(id);if(!voice)return null;const [name,semitones]=voice,[low,high]=RATES[name];
  return (low+(high-low)*Math.pow(clamp(rpm,0,1),.92))*Math.pow(2,semitones/12);}
 // Dormant fallback uses matching tonal archetypes and separate water engine / fan tones.
 // All original active synthesizer tones and recorded-loop parameters are left unchanged.
 const FALLBACK_BASE=Object.freeze({compact:'scatto',muscle:'tuono',rally:'polvere',sport:'aero',heavy:'martello',buggy:'enduro',electric:'volt'});
 const WATER_TONES=Object.freeze({
  'future-squalo-gt':Object.freeze({type:'sawtooth',sub:'triangle',harm:'sine',base:58,range:119,filter:900,cut:1250,mix:.15,submix:.075,harmmix:.019,detune:0,flutter:.018,flutterHz:9,ratio:1.99}),
  'future-vortice-hx':Object.freeze({type:'triangle',sub:'sine',harm:'triangle',base:117,range:64,filter:1450,cut:1900,mix:.116,submix:.032,harmmix:.037,detune:0,flutter:.003,flutterHz:16,ratio:2.99})
 });
 function fallbackTone(id,tones){
  if(tones[id])return tones[id];
  if(WATER_TONES[id])return WATER_TONES[id];
  const key=canonicalId(id),voice=LAND[key]||VOICES[key];if(!voice)return tones.scatto;
  const [name,pitch]=voice,baseId=FALLBACK_BASE[name],base=tones[baseId],reference=VOICES[baseId][1];
  const factor=Math.pow(2,(pitch-reference)/12),scale=ENGINE_OVERRIDES[key]||[1,1,1];
  return {...base,base:base.base*factor,range:base.range*factor,filter:base.filter*scale[1],cut:base.cut*scale[2],mix:base.mix*scale[0]};
 }

 // Mono PCM16 reader. decodeAudioData would resample to the device rate and leave a seam at the loop point.
 function parseWav(bytes,ctx){
  const view=new DataView(bytes),tag=i=>String.fromCharCode(view.getUint8(i),view.getUint8(i+1),view.getUint8(i+2),view.getUint8(i+3));
  if(bytes.byteLength<44||tag(0)!=='RIFF'||tag(8)!=='WAVE')throw Error('WAV header');
  let at=12,rate=0;
  while(at+8<=bytes.byteLength){
   const id=tag(at),size=view.getUint32(at+4,true),body=at+8;
   if(id==='fmt '){
    if(view.getUint16(body,true)!==1||view.getUint16(body+2,true)!==1||view.getUint16(body+14,true)!==16)throw Error('WAV format');
    rate=view.getUint32(body+4,true);
   }else if(id==='data'){
    const frames=Math.min(size,bytes.byteLength-body)>>1;if(!rate||frames<2)throw Error('WAV data');
    const buffer=ctx.createBuffer(1,frames,rate),out=buffer.getChannelData(0);
    for(let i=0;i<frames;i++)out[i]=view.getInt16(body+i*2,true)/32768;
    return buffer;
   }
   at=body+size+(size&1);
  }
  throw Error('WAV data missing');
 }

 // The recorded screech dies out after .88 s. Blend that tail into the head: a long skid has no hole and no click.
 function seamless(buffer,ctx,end=.88,fade=.06){
  const rate=buffer.sampleRate,x=buffer.getChannelData(0),n=Math.floor((end-fade)*rate),f=Math.floor(fade*rate);
  if(x.length<n+f)return buffer;const out=ctx.createBuffer(1,n,rate),y=out.getChannelData(0);y.set(x.subarray(0,n));
  for(let i=0;i<f;i++){const u=i/f;y[i]=x[i]*Math.sqrt(u)+x[n+i]*Math.sqrt(1-u);}
  return out;
 }

 // Sideways slide of the car in px/s. Oil, soap, jumps, falls, tunnels and the moments after a respawn stay silent.
 function slideOf(car){
  if(!car||isWater(car.profile?.id)||Math.abs(car.speed||0)<SKID.speed||car.jump>0||car.tableFalling>0||car.bridgeFalling>0||car.boxTransit>0)return 0;
  if(car.oilSpin>0||car.slip>0||car.respawnGrace>0||car.done||car.eliminated)return 0;
  const net=car.netPrediction,a=net?.a??car.a??0,vx=net?.svx??car.skidVX??0,vy=net?.svy??car.skidVY??0;
  return Math.abs(vy*Math.cos(a)-vx*Math.sin(a));
 }

 function create({ctx,engineBus,fxBus,fetcher=root.fetch?.bind(root)}){
  const buffers=new Map(),pending=new Set(),retryAt=new Map(),pool=[];
  let local=null,drift=null,sliding=false,chirpAt=-1,nodes=0;
  function load(name){
   const ready=buffers.get(name);if(ready)return ready;
   if(!fetcher||pending.has(name)||(retryAt.get(name)??-1)>ctx.currentTime)return null;
   pending.add(name);
   const abort=typeof root.AbortController==='function'?new root.AbortController():null;
   const timer=abort?setTimeout(()=>abort.abort(),15000):null;
   Promise.resolve().then(()=>fetcher(DIR+name+'.wav?v='+VERSION,{cache:'force-cache',...(abort?{signal:abort.signal}:{})}))
    .then(r=>{if(!r.ok)throw Error('audio HTTP '+r.status);return r.arrayBuffer();})
    .then(b=>{const wav=parseWav(b,ctx);buffers.set(name,name==='drift_loop'?seamless(wav,ctx):wav);})
    .catch(()=>{retryAt.set(name,ctx.currentTime+20);})
    .finally(()=>{if(timer!==null)clearTimeout(timer);pending.delete(name);});
   return null;
  }
  // One filter and one gain per voice, kept for the whole session; the looping source changes only with the archetype.
  function voice(bus){
   const filter=ctx.createBiquadFilter(),gain=ctx.createGain();filter.type='lowpass';filter.Q.value=.4;
   filter.frequency.value=4200;gain.gain.value=0;filter.connect(gain);gain.connect(bus);
   return {filter,gain,source:null,fade:null,key:'',car:null,want:null,timer:null};
  }
  function stop(v){
   if(!v?.source)return;const {source,fade}=v,at=ctx.currentTime;v.source=v.fade=null;v.key='';
   const now=fade.gain.value;fade.gain.cancelScheduledValues(at);fade.gain.setValueAtTime(now,at);fade.gain.setTargetAtTime(0,at,FADE/3);
   try{source.stop(at+FADE*2);}catch(_){source.disconnect();}
  }
  // A silent voice releases its source after a while (pause, menu); it starts again with the same short fade.
  function rest(v){if(v&&v.source&&v.timer===null)v.timer=setTimeout(()=>{v.timer=null;stop(v);},3000);}
  function wake(v){if(v.timer!==null){clearTimeout(v.timer);v.timer=null;}}
  function play(v,name){
   if(v.key===name&&v.source)return true;const buffer=load(name);if(!buffer)return false;
   const at=ctx.currentTime,source=ctx.createBufferSource(),fade=ctx.createGain();stop(v);nodes++;
   source.buffer=buffer;source.loop=true;fade.gain.setValueAtTime(0,at);fade.gain.linearRampToValueAtTime(1,at+FADE);
   source.connect(fade);fade.connect(v.filter);source.onended=()=>{source.disconnect();fade.disconnect();};
   source.start(at,chance()*buffer.duration);v.source=source;v.fade=fade;v.key=name;return true;
  }
  function chirp(at,intensity){
   const buffer=load('drift_short');if(!buffer||at-chirpAt<SKID.cooldown)return;chirpAt=at;nodes++;
   const source=ctx.createBufferSource(),gain=ctx.createGain();source.buffer=buffer;
   gain.gain.setValueAtTime(.14+.14*intensity,at);gain.gain.setValueAtTime(.14+.14*intensity,at+SKID.chirp-.05);
   gain.gain.linearRampToValueAtTime(0,at+SKID.chirp);source.connect(gain);gain.connect(fxBus);
   source.onended=()=>{source.disconnect();gain.disconnect();};source.start(at,0,SKID.chirp);
  }
  // One continuous loop follows the slide: no retriggers, 35 ms attack and 125 ms release.
  function skid(car,live){
   const slide=live?slideOf(car):0,at=ctx.currentTime,was=sliding;sliding=slide>=(sliding?SKID.off:SKID.on);
   if(!sliding){if(drift){drift.gain.gain.setTargetAtTime(0,at,SKID.release/3);if(!live)rest(drift);}return;}
   const intensity=clamp(slide/SKID.full,0,1);drift??=voice(fxBus);wake(drift);
   if(!was)chirp(at,intensity);if(!play(drift,'drift_loop'))return;
   drift.filter.frequency.setTargetAtTime(3400+1600*intensity,at,.05);
   drift.source.playbackRate.setTargetAtTime(.94+.12*intensity,at,.06);
   drift.gain.gain.setTargetAtTime(.04+.26*intensity,at,SKID.attack/3);
  }
  // Download and decode ahead of the race, from the circuit and loading screens (after the first user gesture).
  function prepare(id){if(!supported(id))return;if(isWater(id)){load(voiceOf(id)[0]+'_loop');return;}load('drift_loop');load('drift_short');if(VOICES[canonicalId(id)]||LAND[canonicalId(id)])load(voiceOf(id)[0]+'_loop');}
  // Returns true when the recording is playing this car: the caller then mutes its synthesizer voice.
  function engine(car,live,rpm,boost,tunnel){
   const id=car?.profile?.id,at=ctx.currentTime;if(car)prepare(id);skid(car,live&&supported(id)&&!isWater(id));
   if(!car||!supported(id)){if(local){local.gain.gain.setTargetAtTime(0,at,.05);rest(local);}return false;}
   if(!live){if(local){local.gain.gain.setTargetAtTime(0,at,.05);rest(local);}return false;}
   local??=voice(engineBus);wake(local);
   if(!play(local,voiceOf(id)[0]+'_loop')){local.gain.gain.setTargetAtTime(0,at,.05);return false;}
   local.source.playbackRate.setTargetAtTime(rateOf(id,rpm)*(boost?1.06:1)*(tunnel?.82:1),at,.10);
   const [level,low,high]=mixOf(id);
   local.filter.frequency.setTargetAtTime(tunnel?420:low+(high-low)*rpm,at,.15);
   local.gain.gain.setTargetAtTime(level*(.72+.28*rpm+(boost?.06:0))*(tunnel?.32:1),at,.12);return true;
  }
  // The three nearest rivals, nearest first, quieter than the local car. A car keeps its voice while it stays near.
  function rivals(nearest){
   nearest=nearest.filter(n=>supported(n.c?.profile?.id));
   const at=ctx.currentTime;for(const v of pool)v.want=null;
   for(const n of nearest){const v=pool.find(x=>x.car===n.c.id);if(v)v.want=n;}
   for(const n of nearest){
    if(pool.some(x=>x.want===n))continue;
    let v=pool.find(x=>!x.want);if(!v){if(pool.length>=RIVAL_VOICES)continue;pool.push(v=voice(engineBus));}
    v.car=n.c.id;v.want=n;
   }
   for(const v of pool){
    if(!v.want){v.car=null;v.gain.gain.setTargetAtTime(0,at,.08);rest(v);continue;}
    const {c,d}=v.want,id=c.profile?.id,rpm=clamp(Math.abs(c.speed||0)/(c.profile?.max||250),0,1);wake(v);
    if(!play(v,voiceOf(id)[0]+'_loop')){v.gain.gain.setTargetAtTime(0,at,.08);v.want=null;continue;}
    v.source.playbackRate.setTargetAtTime(rateOf(id,rpm)*(c.boost>0?1.06:1),at,.12);
    const [level,low,high]=mixOf(id),near=Math.pow(1-Math.min(1,d/RIVAL_RANGE),1.5);
    v.filter.frequency.setTargetAtTime(low*.85+(high-low)*.8*rpm,at,.15);
    v.gain.gain.setTargetAtTime(level*(RIVAL_LEVELS[nearest.indexOf(v.want)]||0)*near*(c.boxTransit>0?.3:1),at,.15);
   }
   return n=>pool.some(v=>v.want===n);
  }
  function silence(){
   const at=ctx.currentTime;sliding=false;
   for(const v of [local,drift,...pool])if(v){v.gain.gain.setTargetAtTime(0,at,.02);rest(v);}
  }
  const driftReady=()=>buffers.has('drift_loop')&&buffers.has('drift_short');
  const status=()=>({engine:local?.source?local.key:null,drift:sliding,rivals:pool.filter(v=>v.source).length,
   loaded:[...buffers.keys()],failed:[...retryAt.keys()].filter(k=>!buffers.has(k)),nodes});
  return Object.freeze({prepare,engine,rivals,silence,driftReady,status});
 }
 root.TTRRaceAudio=Object.freeze({create,parseWav,seamless,voiceOf,rateOf,mixOf,fallbackTone,supported,isWater,canonicalId,slideOf,VOICES,RATES,MIX,RESERVE_ALIASES,LAND,WATER,ENGINE_OVERRIDES,RIVAL_LEVELS,SKID});
})(typeof window==='undefined'?globalThis:window);
