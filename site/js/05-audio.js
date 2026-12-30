/* Tiny Track Rivals — original WebAudio soundtrack and arcade effects. */
(function(root){'use strict';
  const AC=root.AudioContext||root.webkitAudioContext;
  const chance=root.TTRSteadyMath?.random||Math.random; // Its own dice: a sound never moves the random numbers of a race.
  const settings={master:.76,music:.52,engine:.54,effects:.70,muted:false};
  try{const saved=JSON.parse(localStorage.getItem('ttr_audio_settings')||'{}');for(const k of Object.keys(settings))if(typeof saved[k]===typeof settings[k])settings[k]=saved[k];}catch(_){}
  let ctx=null,master=null,musicBus=null,engineBus=null,fxBus=null,engine=null,analyser=null,mode='silent',seqTimer=null,seqIndex=0,sequenceToken=0,lastError='',lastSound='',unlocked=false,vehicleId='';
  // AUDIO GARA R1: recorded engines and tyre skid (05b-race-audio.js). Null means synthesizer only.
  let raceAudio=null;
  const frequencies={C3:130.81,D3:146.83,E3:164.81,F3:174.61,G3:196,A3:220,B3:246.94,C4:261.63,D4:293.66,E4:329.63,F4:349.23,G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99,A5:880,B5:987.77,C6:1046.5,D6:1174.66,E6:1318.51};
  const vehicleTones={
    scatto:{type:'triangle',sub:'sine',harm:'triangle',base:96,range:143,filter:720,cut:460,mix:.165,submix:.065,harmmix:.026,detune:1,flutter:.008,flutterHz:7.0,ratio:1.98},
    tuono:{type:'triangle',sub:'sine',harm:'sine',base:67,range:106,filter:570,cut:410,mix:.153,submix:.115,harmmix:.015,detune:-2,flutter:.024,flutterHz:5.1,ratio:1.5},
    polvere:{type:'triangle',sub:'sine',harm:'triangle',base:84,range:123,filter:640,cut:390,mix:.165,submix:.084,harmmix:.023,detune:1,flutter:.017,flutterHz:8.4,ratio:1.64},
    lampo:{type:'triangle',sub:'sine',harm:'triangle',base:111,range:161,filter:790,cut:480,mix:.167,submix:.046,harmmix:.022,detune:2,flutter:.006,flutterHz:9.0,ratio:2.15},
    aero:{type:'triangle',sub:'sine',harm:'sine',base:101,range:157,filter:720,cut:470,mix:.159,submix:.058,harmmix:.019,detune:0,flutter:.004,flutterHz:6.7,ratio:2.1},
    enduro:{type:'triangle',sub:'sine',harm:'triangle',base:124,range:171,filter:830,cut:550,mix:.155,submix:.042,harmmix:.031,detune:3,flutter:.009,flutterHz:10.6,ratio:2.27},
    volt:{type:'sine',sub:'sine',harm:'triangle',base:158,range:230,filter:1000,cut:630,mix:.105,submix:.032,harmmix:.013,detune:0,flutter:.002,flutterHz:12,ratio:2.6},
    neon:{type:'sine',sub:'triangle',harm:'sine',base:192,range:260,filter:1240,cut:760,mix:.100,submix:.040,harmmix:.023,detune:3,flutter:.007,flutterHz:17,ratio:3.2},
    roccia:{type:'triangle',sub:'sine',harm:'sine',base:76,range:100,filter:530,cut:320,mix:.153,submix:.100,harmmix:.018,detune:-1,flutter:.012,flutterHz:6.2,ratio:1.72},
    martello:{type:'triangle',sub:'sine',harm:'triangle',base:62,range:116,filter:660,cut:360,mix:.157,submix:.112,harmmix:.027,detune:-3,flutter:.032,flutterHz:5.6,ratio:1.85},
    turbovan:{type:'triangle',sub:'sine',harm:'triangle',base:89,range:122,filter:670,cut:380,mix:.150,submix:.076,harmmix:.018,detune:1,flutter:.018,flutterHz:8.7,ratio:2.05},
    titan:{type:'triangle',sub:'sine',harm:'sine',base:70,range:88,filter:500,cut:290,mix:.147,submix:.118,harmmix:.014,detune:-2,flutter:.026,flutterHz:4.7,ratio:1.45},
    hotflash:{type:'triangle',sub:'sine',harm:'triangle',base:62,range:150,filter:740,cut:436,mix:.15,submix:0.11,harmmix:.024,detune:1,flutter:.012,flutterHz:5.5,ratio:2.1},
    metrocab:{type:'triangle',sub:'sine',harm:'triangle',base:92,range:93,filter:550,cut:324,mix:.15,submix:0.07,harmmix:.024,detune:1,flutter:.012,flutterHz:7,ratio:2.1},
    interceptor:{type:'triangle',sub:'sine',harm:'triangle',base:74,range:143,filter:760,cut:448,mix:.15,submix:0.09,harmmix:.024,detune:1,flutter:.012,flutterHz:6.4,ratio:2.1},
    retrosprint:{type:'triangle',sub:'sine',harm:'triangle',base:104,range:120,filter:620,cut:365,mix:.15,submix:0.06,harmmix:.024,detune:1,flutter:.012,flutterHz:8,ratio:2.1},
    apex:{type:'triangle',sub:'sine',harm:'triangle',base:155,range:220,filter:1160,cut:684,mix:.15,submix:0.025,harmmix:.024,detune:1,flutter:.012,flutterHz:14,ratio:2.1},
    tempesta:{type:'triangle',sub:'sine',harm:'triangle',base:119,range:170,filter:910,cut:536,mix:.15,submix:0.06,harmmix:.024,detune:1,flutter:.012,flutterHz:10,ratio:2.1},
    behemoth:{type:'triangle',sub:'sine',harm:'triangle',base:49,range:80,filter:450,cut:265,mix:.15,submix:0.13,harmmix:.024,detune:1,flutter:.012,flutterHz:4,ratio:2.1},
    campanella:{type:'triangle',sub:'sine',harm:'triangle',base:56,range:78,filter:440,cut:262,mix:.15,submix:.115,harmmix:.022,detune:-1,flutter:.015,flutterHz:5,ratio:1.9},
    cava:{type:'triangle',sub:'sine',harm:'triangle',base:45,range:70,filter:420,cut:250,mix:.155,submix:.135,harmmix:.024,detune:0,flutter:.018,flutterHz:3.4,ratio:2},
    brezza:{type:'sawtooth',sub:'sine',harm:'triangle',base:108,range:184,filter:690,cut:420,mix:.118,submix:.047,harmmix:.024,detune:1,flutter:.005,flutterHz:8.1,ratio:2.42}
  };
  function persist(){try{localStorage.setItem('ttr_audio_settings',JSON.stringify(settings));}catch(_){}}
  function gainNode(value,destination){const g=ctx.createGain();g.gain.value=value;g.connect(destination);return g;}
  function initialize(){if(ctx||!AC)return !!ctx;
    try{
      ctx=new AC();const compressor=ctx.createDynamicsCompressor();compressor.threshold.value=-17;compressor.knee.value=18;compressor.ratio.value=2.5;compressor.attack.value=.018;compressor.release.value=.22;
      master=gainNode(settings.muted?0:settings.master,compressor);analyser=ctx.createAnalyser();analyser.fftSize=512;compressor.connect(analyser);analyser.connect(ctx.destination);
      musicBus=gainNode(settings.music*.48,master);engineBus=gainNode(settings.engine*.68,master);fxBus=gainNode(settings.effects*.55,master);
      const mix=gainNode(.0,engineBus),filter=ctx.createBiquadFilter(),highpass=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=900;filter.Q.value=.55;highpass.type='highpass';highpass.frequency.value=54;filter.connect(highpass);highpass.connect(mix);
      const osc=ctx.createOscillator(),sub=ctx.createOscillator(),harm=ctx.createOscillator();osc.type='sawtooth';sub.type='sine';harm.type='triangle';osc.frequency.value=96;sub.frequency.value=48;harm.frequency.value=192;
      const mainGain=gainNode(.16,filter),subGain=gainNode(.06,filter),harmGain=gainNode(.02,filter);osc.connect(mainGain);sub.connect(subGain);harm.connect(harmGain);osc.start();sub.start();harm.start();
      engine={osc,sub,harm,mix,filter,highpass,mainGain,subGain,harmGain,filteredRpm:0,lastSync:ctx.currentTime};
      try{raceAudio=root.TTRRaceAudio?.create({ctx,engineBus,fxBus})??null;}catch(_){raceAudio=null;}
      return true;
    }catch(e){lastError=String(e);return false;}
  }
  let transitionGain=1;
  function fadeMusic(value){transitionGain=Math.max(0,Math.min(1,value));if(ctx&&musicBus)musicBus.gain.setTargetAtTime(settings.music*.48*transitionGain,ctx.currentTime,.075);}
  function setLevels(){if(!ctx)return;const at=ctx.currentTime;master.gain.setTargetAtTime(settings.muted?0:settings.master,at,.025);musicBus.gain.setTargetAtTime(settings.music*.48*transitionGain,at,.04);engineBus.gain.setTargetAtTime(settings.engine*.68,at,.08);fxBus.gain.setTargetAtTime(settings.effects*.55,at,.04);}
  function unlock(){if(!initialize())return Promise.resolve(false);const p=ctx.resume();return Promise.resolve(p).then(()=>{unlocked=ctx.state==='running';if(unlocked)lastError='';else lastError='AudioContext: '+ctx.state;return unlocked;}).catch(e=>{lastError=String(e);return false;});}
  function setMuted(value){settings.muted=!!value;persist();setLevels();if(settings.muted){stopMusic();stopPresentationCue();stopRewardCue();}return settings.muted;}
  function setVolume(bus,value){if(!['master','music','engine','effects'].includes(bus))return;settings[bus]=Math.max(0,Math.min(1,Number(value)||0));persist();setLevels();}
  function tone(freq,duration=.12,vol=.3,type='triangle',destination=fxBus,when=null,endFreq=null,held=false){if(!ctx||ctx.state!=='running'||settings.muted||!destination)return;
    const start=when===null?ctx.currentTime:when,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(Math.max(20,freq),start);
    if(endFreq)o.frequency.exponentialRampToValueAtTime(Math.max(20,endFreq),start+duration);
    g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(Math.max(.0001,vol),start+.008);if(held){g.gain.linearRampToValueAtTime(Math.max(.0001,vol*.62),start+duration*.72);g.gain.exponentialRampToValueAtTime(.0001,start+duration);}else g.gain.exponentialRampToValueAtTime(.0001,start+duration);
    o.connect(g);g.connect(destination);o.start(start);o.stop(start+duration+.02);o.onended=()=>{o.disconnect();g.disconnect();};
  }
  function sfx(kind){if(!ctx||ctx.state!=='running'||settings.muted)return false;lastSound=kind;const at=ctx.currentTime;
    if(root.TTRSuoni3D?.ha(kind))return root.TTRSuoni3D.suona(kind,ctx,fxBus,at); // 3D tracks: 70b-suoni-3d.js
    if(kind==='pickup'){tone(710,.13,.31,'sine',fxBus,at,1050);tone(1110,.19,.19,'triangle',fxBus,at+.06,1500);}
    else if(kind==='turbo'){tone(150,.35,.15,'sawtooth',fxBus,at,560);tone(360,.37,.14,'triangle',fxBus,at+.035,1320);tone(980,.19,.075,'sine',fxBus,at+.14,1680);}
    else if(kind==='oil'){tone(230,.13,.20,'sine',fxBus,at,70);tone(142,.12,.13,'triangle',fxBus,at+.10,58);tone(94,.11,.08,'sine',fxBus,at+.17,43);}
    else if(kind==='r45Skid'){if(raceAudio?.driftReady())return true;tone(690,.12,.045,'sawtooth',fxBus,at,420);tone(950,.10,.018,'triangle',fxBus,at,610); }
    else if(kind==='oilSkid'){tone(290,.28,.25,'sawtooth',fxBus,at,95);tone(430,.25,.10,'triangle',fxBus,at+.07,145);}
    else if(kind==='shieldOn'){tone(480,.23,.14,'sine',fxBus,at,940);tone(720,.33,.13,'triangle',fxBus,at+.045,1360,true);tone(1510,.19,.07,'sine',fxBus,at+.16,1200);}
    else if(kind==='shieldBreak'){tone(1660,.055,.16,'triangle',fxBus,at,850);tone(910,.095,.13,'square',fxBus,at+.014,250);tone(310,.22,.11,'sine',fxBus,at+.055,96);}
    else if(kind==='claw'){tone(690,.06,.18,'square',fxBus,at,330);tone(1060,.10,.10,'triangle',fxBus,at+.045,420);tone(270,.11,.16,'square',fxBus,at+.18,430);}
    else if(kind==='clawFail'){tone(690,.06,.18,'square',fxBus,at,330);tone(1060,.10,.10,'triangle',fxBus,at+.045,420);tone(340,.17,.13,'triangle',fxBus,at+.18,95);}
    else if(kind==='respawn'){tone(380,.22,.31,'sawtooth',fxBus,at,145);tone(520,.19,.21,'triangle',fxBus,at+.16,310);}
    else if(kind==='elimPoint'){[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,i===3?.36:.20,.40,'triangle',fxBus,at+.035+i*.15));tone(261.63,.32,.16,'sine',fxBus,at+.035);}
    else if(kind==='elimClose'){tone(392,.11,.17,'triangle',fxBus,at,440);tone(523.25,.16,.17,'triangle',fxBus,at+.12,587);tone(174,.42,.13,'sine',fxBus,at,98);}
    else if(kind==='elimOut'){tone(420,.16,.11,'triangle',fxBus,at,220);tone(250,.22,.13,'sine',fxBus,at+.09,115);}
    else if(kind==='careerUnlock'||kind==='careerNeonUnlock'){const special=kind==='careerNeonUnlock';const melody=special?[220,329.63,440,554.37,659.25,880,1108.73,1318.51]:[392,523.25,659.25,783.99,1046.5];melody.forEach((f,i)=>{tone(f,i===melody.length-1?.75:.18,.17,special?'sine':'triangle',fxBus,at+i*.16);tone(f/2,.22,.07,'triangle',fxBus,at+i*.16);});}
    else if(kind==='victoryJingle'){[523.25,659.25,783.99,1046.5,783.99,1046.5,1318.5,1567.98].forEach((f,i)=>tone(f,i===7?1.05:.29,.39,'triangle',fxBus,at+i*.28));[130.81,196,261.63].forEach((f,i)=>tone(f,.30,.26,'sawtooth',fxBus,at+i*.37));}
    else if(kind==='podiumJingle'){[[392,493.88,587.33],[440,523.25,659.25],[523.25,659.25,783.99]].forEach((notes,i)=>notes.forEach(f=>tone(f,i===2?.95:.38,.19,'triangle',fxBus,at+i*.48)));}
    else if(kind==='defeatJingle'){[493.88,440,392,329.63,293.66,246.94].forEach((f,i)=>tone(f,i===5?.85:.29,.24,'triangle',fxBus,at+i*.36));[164.81,146.83,130.81].forEach((f,i)=>tone(f,.48,.16,'sine',fxBus,at+i*.64));}
    else if(kind==='jump'){tone(320,.25,.31,'triangle',fxBus,at,810);tone(620,.22,.13,'sine',fxBus,at+.08,1060);}
    else if(kind==='impactLight'){tone(410,.045,.095,'triangle',fxBus,at,180);tone(185,.065,.09,'triangle',fxBus,at+.009,100);}
    else if(kind==='impactHard'){tone(205,.095,.25,'sawtooth',fxBus,at,55);tone(110,.18,.23,'triangle',fxBus,at,48);tone(610,.046,.09,'square',fxBus,at+.016,225);}
    else if(kind==='turboEnd'){tone(490,.075,.07,'triangle',fxBus,at,220);}
    else if(kind==='shieldEnd'){tone(830,.11,.08,'sine',fxBus,at,430);}
    else if(kind==='impact'){tone(170,.075,.30,'sawtooth',fxBus,at,63);tone(94,.12,.19,'triangle',fxBus,at,47);}
    else if(kind==='record'){[659,784,988,1319].forEach((f,i)=>tone(f,.18,.19,'triangle',fxBus,at+i*.11));}
    else if(kind==='lap'){[440,660,880].forEach((f,i)=>tone(f,.19,.23,'triangle',fxBus,at+i*.10));}
    else if(kind==='gardenTile'){tone(225,.035,.075,'triangle',fxBus,at,130);tone(460,.018,.035,'sine',fxBus,at+.018,220);}
    else if(kind==='gardenDirt'){tone(88,.11,.075,'triangle',fxBus,at,54);tone(131,.06,.035,'triangle',fxBus,at+.04,64);}
    else if(kind==='gardenPebble'){tone(155,.026,.065,'triangle',fxBus,at,74);tone(320,.03,.045,'triangle',fxBus,at+.045,110);}
    else if(kind==='gardenTerracotta'){tone(710,.032,.075,'triangle',fxBus,at,390);tone(1030,.045,.045,'triangle',fxBus,at+.025,470);}
    else if(kind==='bathBrushRib'){tone(165,.035,.105,'triangle',fxBus,at,83);tone(630,.022,.045,'triangle',fxBus,at,270);}
    else if(kind==='spoon'){tone(480,.10,.13,'triangle',fxBus,at,250);tone(1020,.09,.08,'sine',fxBus,at+.04,570);}
    else if(kind==='greaseSurface'){tone(112,.16,.12,'triangle',fxBus,at,64);tone(180,.085,.055,'sine',fxBus,at+.035,95);}
    else if(kind==='slowSurface'){tone(170,.19,.15,'triangle',fxBus,at,90);tone(115,.16,.10,'sawtooth',fxBus,at+.08,65);}
    else if(kind==='offtrack'){tone(134,.17,.11,'sawtooth',fxBus,at,95);}
    else if(kind==='fall'){tone(720,.65,.12,'triangle',fxBus,at,95);tone(360,.78,.18,'sawtooth',fxBus,at+.13,66);tone(188,.82,.16,'triangle',fxBus,at+.30,43);tone(84,.46,.10,'sine',fxBus,at+.67,31);}
    else if(kind==='fallImpact'){tone(110,.46,.28,'sawtooth',fxBus,at,38);tone(74,.51,.22,'triangle',fxBus,at+.04,32);tone(320,.17,.09,'triangle',fxBus,at+.03,82);}
    else if(kind==='boxPocket'){tone(580,.22,.18,'sine',fxBus,at,145);tone(185,.29,.16,'triangle',fxBus,at+.035,67);tone(415,.15,.07,'sine',fxBus,at+.09,230);}
    else if(kind==='boxBall'){tone(1460,.045,.15,'sine',fxBus,at,920);tone(780,.08,.12,'triangle',fxBus,at,460);}
    else if(kind==='boxWood'){tone(430,.09,.17,'triangle',fxBus,at,150);tone(245,.07,.10,'sine',fxBus,at+.012,115);}
    else if(kind==='boxRack'){tone(285,.115,.16,'triangle',fxBus,at,92);tone(470,.065,.09,'triangle',fxBus,at+.02,170);}
    else if(kind==='boxChalk'){tone(310,.065,.10,'sawtooth',fxBus,at,120);tone(180,.09,.09,'triangle',fxBus,at+.02,80);}
    else if(kind==='landing'){tone(125,.11,.18,'triangle',fxBus,at,55);tone(220,.055,.07,'sine',fxBus,at,100);}
    else if(kind==='environmentWarning'){tone(450,.13,.12,'triangle',fxBus,at,610);tone(610,.15,.10,'sine',fxBus,at+.18,700);}
    else if(kind==='waterFlow'||kind==='milkFlow'){tone(kind==='waterFlow'?950:310,.29,.09,'sine',fxBus,at,180);tone(520,.19,.075,'triangle',fxBus,at+.13,160);}
    else if(kind==='inkFlow'){tone(220,.22,.13,'triangle',fxBus,at,83);}
    else if(kind==='rolling'){tone(140,.25,.15,'triangle',fxBus,at,84);tone(360,.12,.07,'sine',fxBus,at+.12,180);}
    else if(kind==='rampDown'){tone(280,.15,.12,'triangle',fxBus,at,115);tone(185,.08,.08,'sine',fxBus,at+.10,84);}
    else if(kind==='jamSurface'){tone(210,.21,.12,'triangle',fxBus,at,85);tone(160,.14,.09,'sine',fxBus,at+.07,60);}
    else if(kind==='rindSurface'){[0,.035,.075].forEach((t,i)=>tone(440-i*75,.035,.09,'triangle',fxBus,at+t,150));}
    else if(kind==='ramp'){tone(365,.19,.24,'triangle',fxBus,at,740);}
    else if(kind==='finish'){[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,.30,.28,'triangle',fxBus,at+i*.14));}
    else if(kind==='count'){tone(550,.11,.22,'sine',fxBus,at,540);}
    else if(kind==='go'){tone(880,.24,.35,'triangle',fxBus,at,1050);}
    else if(kind==='select'){tone(520,.10,.19,'triangle',fxBus,at,780);}
    else if(kind==='start'){[392,523.25,659.25,783.99].forEach((f,i)=>tone(f,.28,.22,'triangle',fxBus,at+i*.105));}
    else tone(660,.12,.22,'triangle',fxBus,at,480);
    return true;
  }
  function introEngines(){
    if(!ctx||ctx.state!=='running'||settings.muted)return false;
    stopMusic();lastSound='introEngines';const at=ctx.currentTime+.025;
    function rev(type,start,duration,f0,f1,f2,peak,cutoff){
      const o=ctx.createOscillator(),harm=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();
      f.type='lowpass';f.frequency.setValueAtTime(cutoff*.73,start);f.frequency.exponentialRampToValueAtTime(cutoff,start+duration*.55);f.frequency.exponentialRampToValueAtTime(cutoff*.62,start+duration);
      o.type=type;harm.type='triangle';o.frequency.setValueAtTime(f0,start);o.frequency.exponentialRampToValueAtTime(f1,start+duration*.56);o.frequency.exponentialRampToValueAtTime(f2,start+duration);
      harm.frequency.setValueAtTime(f0*2.05,start);harm.frequency.exponentialRampToValueAtTime(f1*2,start+duration*.56);harm.frequency.exponentialRampToValueAtTime(f2*2,start+duration);
      g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(peak*.62,start+.075);g.gain.linearRampToValueAtTime(peak,start+duration*.55);g.gain.exponentialRampToValueAtTime(.0001,start+duration);
      o.connect(f);harm.connect(f);f.connect(g);g.connect(engineBus);o.start(start);harm.start(start);o.stop(start+duration+.025);harm.stop(start+duration+.025);o.onended=()=>{o.disconnect();harm.disconnect();f.disconnect();g.disconnect();};
    }
    function starterNoise(start,duration,volume,filterHz){
      const buffer=ctx.createBuffer(1,Math.max(128,Math.ceil(ctx.sampleRate*duration)),ctx.sampleRate),samples=buffer.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=(chance()*2-1)*(.8+.2*Math.sin(i*.12));
      const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();src.buffer=buffer;f.type='bandpass';f.frequency.value=filterHz;f.Q.value=.65;
      g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(volume,start+.011);g.gain.exponentialRampToValueAtTime(.0001,start+duration);src.connect(f);f.connect(g);g.connect(fxBus);src.start(start);src.stop(start+duration+.009);src.onended=()=>{src.disconnect();f.disconnect();g.disconnect();};
    }
    for(const [i,p] of [0,1,2].entries()){const t=at+i*.135;tone(88+i*9,.105,.17,'triangle',engineBus,t,66+i*6);starterNoise(t,.060,.11+i*.012,290+i*55);}
    starterNoise(at+.385,.11,.11,470);rev('triangle',at+.36,1.35,76,147,90,.16,740);rev('triangle',at+.74,1.15,131,258,153,.24,1540);tone(580,.06,.046,'triangle',fxBus,at+.40,290);return true;
  }
  function syncEngine(car,playing){
    if(!engine||!ctx)return;const at=ctx.currentTime;const id=car?.profile?.id,profile=root.TTRRaceAudio?.fallbackTone?root.TTRRaceAudio.fallbackTone(id,vehicleTones):vehicleTones[id]||vehicleTones.scatto;
    if(!profile){raceAudio?.engine(car,false,0,false,false);engine.mix.gain.setTargetAtTime(0,at,.05);return;}
    const raw=Math.min(1,Math.abs(car?.speed||0)/(car?.profile?.max||250));const dt=Math.max(.008,Math.min(.12,at-(engine.lastSync||at-.016)));engine.lastSync=at;
    const smooth=1-Math.exp(-dt/.18);engine.filteredRpm+=smooth*(raw-engine.filteredRpm);const rpm=Math.max(0,Math.min(1,engine.filteredRpm));
    if(vehicleId!==(car?.profile?.id||'scatto')){vehicleId=car?.profile?.id||'scatto';engine.osc.type=profile.type;engine.sub.type=profile.sub;engine.harm.type=profile.harm;engine.osc.detune.setTargetAtTime(profile.detune,at,.22);}
    const boost=car?.boost>0,inTunnel=car?.boxTransit>0,freq=inTunnel?88+18*Math.sin(at*2.1):profile.base+profile.range*Math.pow(rpm,.92)+(boost?22:0);
    engine.osc.frequency.setTargetAtTime(freq,at,.24);engine.sub.frequency.setTargetAtTime(freq*.5,at,.23);engine.harm.frequency.setTargetAtTime(freq*(profile.ratio||2),at,.24);engine.filter.frequency.setTargetAtTime(inTunnel?260:profile.filter+profile.cut*rpm,at,.17);
    const pulse=1+(profile.flutter||0)*Math.sin(at*Math.PI*2*(profile.flutterHz||7))*(.4+.6*rpm);engine.mainGain.gain.setTargetAtTime(profile.mix*pulse,at,.14);engine.subGain.gain.setTargetAtTime(profile.submix,at,.19);engine.harmGain.gain.setTargetAtTime(profile.harmmix,at,.18);
    const tunnel=inTunnel?.32:1,live=!!playing&&!settings.muted;
    // The recorded loop takes over once its buffer is ready; until then, or if it fails, the synthesizer plays.
    const recorded=raceAudio?.engine(car,live,rpm,boost,inTunnel)===true;
    engine.mix.gain.setTargetAtTime(live&&!recorded?(.26+rpm*.105+(boost?.018:0))*tunnel:0,at,.12);
  }
  // Three reusable remote engine voices; no per-frame oscillator allocation.
  const rivals=[];let activeRivals=0;
  // In a tight pack the third place changes hands many times a second: a car already heard keeps a small advantage.
  let heardRivals=[];
  const rivalRank=n=>n.d*(heardRivals.includes(n.c.id)?.75:1);
  // Fetch the recordings of the whole grid during the countdown, so nothing is downloaded while racing.
  function preloadEngines(ids){for(const download of themeDownloads.values())download.abort();for(const id of new Set(ids))raceAudio?.prepare(id);}
  function syncRivals(cars,player){if(!ctx||!engine)return;const at=ctx.currentTime;
    const near=player&&!settings.muted&&ctx.state==='running'?cars.map(c=>({c,d:Math.hypot(c.x-player.x,c.y-player.y)})).filter(x=>x.d<340):[];
    const nearest=near.sort((a,b)=>rivalRank(a)-rivalRank(b)).slice(0,3);heardRivals=nearest.map(n=>n.c.id);
    activeRivals=nearest.length;const recorded=raceAudio?.rivals(nearest);
    for(let i=0;i<Math.max(nearest.length,rivals.length);i++){let v=rivals[i],n=nearest[i];if(!v&&n){const osc=ctx.createOscillator(),sub=ctx.createOscillator(),filter=ctx.createBiquadFilter(),mix=gainNode(0,engineBus),subMix=gainNode(.35,filter);filter.type='lowpass';osc.connect(filter);sub.connect(subMix);filter.connect(mix);osc.start();sub.start();v=rivals[i]={osc,sub,filter,mix,id:null};}if(!v)continue;
      if(!n){v.mix.gain.setTargetAtTime(0,at,.08);continue;}const c=n.c,id=c.profile?.id,p=root.TTRRaceAudio?.fallbackTone?root.TTRRaceAudio.fallbackTone(id,vehicleTones):vehicleTones[id]||vehicleTones.scatto,rpm=Math.min(1,Math.abs(c.speed||0)/(c.profile?.max||250));
      if(!p){v.mix.gain.setTargetAtTime(0,at,.05);continue;}
      if(v.id!==c.profile?.id){v.id=c.profile?.id;v.osc.type=p.type;v.sub.type=p.sub;}
      const f=p.base+p.range*Math.pow(rpm,.92)+(c.boost>0?22:0);v.osc.frequency.setTargetAtTime(f,at,.12);v.sub.frequency.setTargetAtTime(f*.5,at,.12);v.filter.frequency.setTargetAtTime(p.filter+p.cut*rpm,at,.15);v.mix.gain.setTargetAtTime(recorded?.(n)?0:.035*Math.pow(1-n.d/340,1.5)*(c.boxTransit>0?.3:1),at,.10);
    }
  }
  const tunes={
    menuCalm:{bpm:126,lead:['E5','G5','A5','G5','E5','D5','C5','D5','E5','G5','B5','A5','G5','E5','D5','C5'],bass:['C3','C3','G3','G3','A3','A3','G3','G3','F3','F3','G3','G3','C3','C3','G3','G3']},
    garage:{bpm:104,lead:['A4',null,'C5',null,'E5',null,'D5',null,'G4',null,'A4',null,'C5',null,'B4',null],bass:['D3','D3','A3','A3','G3','G3','A3','A3','C3','C3','G3','G3','A3','A3','D3','D3']},
    race:{bpm:142,lead:['C5',null,'D5','E5',null,'G5','E5',null,'A4',null,'C5','D5',null,'E5','G5',null],bass:['C3','C3','C3','G3','A3','A3','G3','G3','F3','F3','F3','G3','G3','G3','C3','C3']},
    podium:{bpm:104,lead:['C5',null,'E5',null,'G5',null,'E5',null,'F5',null,'E5',null,'D5',null,'C5',null],bass:['C3','C3','G3','G3','F3','F3','G3','G3','A3','A3','G3','G3','C3','C3','G3','G3']},
    victory:{bpm:132,lead:['C5','E5','G5','A5','G5','E5','G5','A5','C5','E5','G5','A5','G5','F5','E5','C5'],bass:['C3','C3','G3','G3','A3','A3','F3','F3','G3','G3','C3','C3','F3','F3','G3','G3']}
  };
  const garageVoicings=[['D4','F4','A4','C5'],['G3','B3','D4','F4'],['A3','C4','E4','G4'],['C4','E4','G4','B4']];
  const garageLead=['A4',null,'C5',null,'E5',null,'D5',null,'G4',null,'A4',null,'C5',null,'B4',null,
                    'F4',null,'A4',null,'C5',null,'D5',null,'A4',null,'G4',null,'E4',null,'G4',null,
                    'B4',null,'D5',null,'F5',null,'E5',null,'D5',null,'B4',null,'A4',null,'G4',null,
                    'C5',null,'E5',null,'G5',null,'A5',null,'G5',null,'E5',null,'D5','C5',null,'A4',null];
  const garageBass=[['D3','A3','C4','A3'],['G3','D3','F3','D3'],['A3','E3','G3','E3'],['C3','G3','B3','G3']];
  // Seven original 16-bar, instrumental arcade loops. MIDI notes, not samples.
  // Eight-bar A/B motifs, with a second pass using a distinct arrangement.
  const raceTunes={
    careerHome:{bpm:110,style:'rock',roots:[48,53,57,55,48,53,50,55],chords:[[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7]],lead:['72 - 76 79 - 76 74 -','77 - 81 84 - 81 79 -','76 79 81 - 84 81 - 79','74 - 79 83 - 79 76 -','72 - 76 79 84 - 79 -','77 - 81 84 89 - 84 -','74 77 81 - 79 77 - 74','74 79 - 83 86 - 79 -']},
    careerRookie:{bpm:118,style:'swing',roots:[48,55,57,53,48,55,53,55],chords:[[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7]],lead:['72 76 - 79 76 - 74 -','74 - 79 83 - 79 74 -','76 79 81 - 79 76 - 72','77 - 81 84 - 81 77 -','72 - 76 79 84 - 79 -','74 79 83 - 86 83 - 79','77 81 - 84 81 - 77 -','74 79 - 83 86 - 79 -']},
    careerPro:{bpm:128,style:'rock',roots:[45,48,43,50,45,48,53,52],chords:[[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],lead:['69 - 76 81 79 - 76 -','72 - 79 84 79 - 76 -','71 74 79 - 83 79 - 74','74 - 77 81 84 - 81 -','69 76 - 81 84 81 - 79','72 76 79 - 84 79 - 76','77 - 81 84 88 - 84 -','76 80 83 - 88 83 - 80']},
    careerMaster:{bpm:138,style:'rock',roots:[45,41,43,40,45,41,50,52],chords:[[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],lead:['69 76 81 - 84 81 76 -','77 - 81 84 81 - 77 -','74 79 83 - 86 83 79 -','76 - 79 83 86 - 83 -','81 84 - 88 91 - 88 84','77 81 84 - 89 - 84 81','74 77 81 84 - 81 77 -','76 80 83 88 - 83 80 -']},
    careerBossPrep:{bpm:100,style:'electro',roots:[45,45,41,40,45,48,41,40],chords:[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],lead:['69 - - 76 - 81 - -','69 - 72 - 76 - 81 -','65 - - 72 77 - - -','64 - 71 - 76 - 80 -','69 - 76 - 81 - 84 -','72 - 79 - 84 - 88 -','77 - - 81 - 84 - -','76 - 80 - 83 - 88 -']},
    careerBoss:{bpm:152,style:'electro',roots:[45,45,41,40,45,48,41,40],chords:[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],lead:['69 76 - 81 84 - 81 76','69 - 72 76 81 84 81 -','65 72 77 - 81 84 - 81','64 71 76 80 - 83 80 -','81 84 88 - 91 88 84 -','79 84 88 - 91 88 84 -','77 81 84 89 - 84 81 -','76 80 83 88 92 - 88 83']},
    breakfast:{bpm:132,style:'swing',roots:[48,53,50,55,48,57,53,55],chords:[[0,4,7,9],[0,4,7,11],[0,3,7,10],[0,4,7,10],[0,4,7,9],[0,3,7,10],[0,4,7,11],[0,4,7,10]],lead:['76 - 79 81 - 79 74 -','77 81 - 84 81 - 79 -','77 - 81 84 - 81 76 -','74 77 79 - 83 - 81 79','84 - 79 76 - 74 76 -','72 76 - 81 79 - 76 -','77 - 79 81 84 - 81 -','83 81 79 - 77 74 72 -']},
    billiards:{bpm:122,style:'jazz',roots:[50,55,48,57,50,55,52,57],chords:[[0,3,7,10],[0,4,7,10],[0,4,7,11],[0,3,7,10],[0,3,7,10],[0,4,7,10],[0,3,6,10],[0,4,7,10]],lead:['69 - 72 77 - 76 - 72','71 74 - 77 76 - 74 -','67 - 72 76 - 79 - 76','69 72 - 76 79 - 76 72','65 - 69 72 - 76 74 -','71 - 77 74 - 71 69 -','67 70 - 74 76 - 74 -','73 - 76 79 - 76 73 -']},
    desk:{bpm:142,style:'break',roots:[45,48,53,55,45,48,50,52],chords:[[0,3,7,10],[0,4,7,11],[0,4,7,9],[0,4,7,10],[0,3,7,10],[0,4,7,11],[0,3,7,10],[0,4,7,10]],lead:['69 72 - 76 79 - 76 72','67 - 72 76 - 79 84 -','77 81 - 84 81 - 79 77','74 - 79 83 - 81 79 -','81 - 79 76 72 - 76 79','84 79 - 76 72 - 74 -','77 - 81 84 - 81 77 76','76 80 83 - 86 - 83 80']},
    bath:{bpm:128,style:'tropical',roots:[48,55,57,53,48,55,50,55],chords:[[0,4,7,9],[0,4,7,10],[0,3,7,10],[0,4,7,9],[0,4,7,9],[0,4,7,10],[0,3,7,10],[0,4,7,10]],lead:['84 - 79 - 76 79 - 81','83 - 79 74 - 76 79 -','81 84 - 88 - 84 81 -','77 - 81 84 81 - 79 -','76 79 - 84 - 81 79 -','74 79 - 83 81 - 79 -','77 - 81 84 - 81 76 -','79 - 83 86 84 - 79 -']},
    workshop:{bpm:144,style:'rock',roots:[40,43,45,43,40,48,45,47],chords:[[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],lead:['64 - 67 71 - 69 67 -','67 71 - 74 71 - 69 -','69 - 72 76 74 - 72 -','67 - 71 74 - 71 69 -','76 71 67 - 69 - 71 -','72 - 76 79 - 76 74 -','69 72 - 76 79 - 76 -','75 - 78 83 - 78 75 -']},
    garden:{bpm:146,style:'garden',roots:[50,55,47,45,50,52,55,57],chords:[[0,4,7,9],[0,4,7,9],[0,3,7,10],[0,4,7,10],[0,4,7,9],[0,3,7,10],[0,4,7,9],[0,4,7,10]],lead:['78 76 - 74 69 - 74 76','79 - 83 81 - 79 74 -','78 74 - 71 74 76 - 78','76 - 73 69 - 73 76 -','81 78 76 - 74 76 78 -','79 - 76 74 71 - 74 76','83 81 - 79 74 - 79 81','85 - 83 81 76 73 - 74']},
    market:{bpm:148,style:'break',roots:[43,43,48,50,43,46,48,50],chords:[[0,3,7,10],[0,3,7,10],[0,4,7,9],[0,4,7,10],[0,3,7,10],[0,4,7,9],[0,4,7,9],[0,4,7,10]],lead:['79 - 82 84 - 79 77 -','75 77 - 79 82 - 79 -','84 - 88 86 84 - 79 -','81 86 - 89 - 86 81 -','79 82 - 86 84 - 79 -','82 - 86 89 86 - 82 -','84 88 - 91 88 - 84 -','86 - 84 81 - 77 78 -']},
    sofa:{bpm:132,style:'jazz',roots:[48,45,50,55,48,45,53,55],chords:[[0,4,7,11],[0,3,7,10],[0,3,7,10],[0,4,7,10],[0,4,7,11],[0,3,7,10],[0,4,7,9],[0,4,7,10]],lead:['76 - 79 81 - 79 74 -','72 76 - 79 76 - 72 -','77 - 81 84 - 81 77 -','83 81 - 79 74 - 77 -','84 - 83 79 - 76 74 -','76 79 - 81 79 - 76 -','77 - 81 84 86 - 84 -','83 - 79 74 77 - 71 -']},
    playroom:{"bpm":144,"style":"break","roots":[48,50,53,55,48,57,53,55],"chords":[[0,4,7,9],[0,3,7,10],[0,4,7,9],[0,4,7,10],[0,4,7,9],[0,3,7,10],[0,4,7,9],[0,4,7,10]],"lead":["84 81 - 79 76 - 79 81","77 - 74 77 81 - 77 74","81 84 - 88 84 81 - 79","83 - 79 74 79 - 83 -","84 88 - 84 81 - 79 76","81 84 88 - 91 88 - 84","89 - 84 81 84 - 81 77","79 83 - 86 83 79 74 -"]},
    laundry:{"bpm":126,"style":"swing","roots":[45,50,55,48,45,50,53,52],"chords":[[0,3,7,9],[0,3,7,10],[0,4,7,10],[0,4,7,9],[0,3,7,9],[0,3,7,10],[0,4,7,9],[0,4,7,10]],"lead":["69 - 72 76 - 78 76 -","77 74 - 69 72 - 74 -","71 - 74 79 77 - 74 -","76 79 - 81 - 79 76 -","84 - 81 78 76 - 72 -","74 77 - 81 77 - 74 -","77 - 81 84 81 79 - 77","76 80 - 83 80 - 76 -"]},
    terrace:{"bpm":150,"style":"tropical","roots":[50,55,52,57,50,55,52,57],"chords":[[0,4,7,9],[0,4,7,11],[0,3,7,10],[0,4,7,10],[0,4,7,9],[0,4,7,11],[0,3,7,10],[0,4,7,10]],"lead":["86 - 81 78 - 81 83 -","83 79 - 74 78 - 79 -","76 - 79 83 - 86 83 -","85 81 - 76 81 - 83 -","86 90 - 88 86 - 81 -","83 - 86 90 - 86 83 -","88 83 - 79 83 86 - 83","85 - 88 91 88 - 85 81"]},
    lab:{"bpm":154,"style":"pulse","roots":[45,48,46,52,45,53,50,52],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7,10],[0,3,7],[0,4,7],[0,3,7],[0,4,7,10]],"lead":["81 - 84 88 - 84 81 -","79 84 - 91 88 - 84 79","82 - 86 89 86 82 - 77","83 - 88 92 - 88 83 -","81 84 - 88 91 - 88 84","84 - 89 93 89 - 84 81","86 - 89 93 - 89 86 -","88 92 - 95 92 - 88 83"]},
    career:{bpm:138,style:'rock',roots:[45,41,48,43,45,41,50,52],chords:[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],lead:['69 - 76 81 - 79 76 -','77 - 81 84 - 81 77 -','79 84 - 88 84 - 79 -','74 - 79 83 86 - 83 -','81 - 84 88 - 91 88 -','84 - 81 77 81 - 84 -','77 81 - 86 84 - 81 -','80 83 88 - 86 - 83 80']},
    trial:{bpm:150,style:'pulse',roots:[45,45,53,55,45,48,50,52],chords:[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],lead:['69 - 76 - 72 - 76 -','81 - 76 - 79 - 76 -','77 - 84 - 81 - 84 -','79 - 86 - 83 - 86 -','81 - 88 - 84 - 88 -','84 - 79 - 76 - 79 -','74 - 81 - 77 - 81 -','76 - 83 - 80 - 83 -']},
    elimination:{bpm:160,style:'urgent',roots:[40,43,45,47,40,43,45,47],chords:[[0,3,7],[0,4,7],[0,3,7],[0,3,6],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],lead:['76 79 83 - 81 79 76 -','79 83 - 86 83 - 79 74','81 84 88 - 84 81 79 -','83 - 86 89 - 86 83 -','88 83 79 - 76 79 83 -','86 83 79 - 83 86 91 -','88 84 81 - 84 88 93 -','83 87 90 - 87 83 80 -']}
  };
  for(const tune of Object.values(raceTunes))tune.notes=tune.lead.map(bar=>bar.split(' ').map(n=>n==='-'?null:Number(n)));
  let raceTheme='breakfast';
  const circuitThemes=Object.freeze({'colazione-turbo':'breakfast','box-di-biliardo':'billiards','desk-drift':'desk','bagno-sprint':'bath','garage-grid':'workshop','giardino-mini-gp':'garden','market-rush':'market','sofa-loop':'sofa','playroom-panic':'playroom','laundry-slide':'laundry','terrazza-veloce':'terrace','lab-finale':'lab'});
  function setRaceContext(track,kind){raceTheme=kind==='careerBoss'&&track==='lab-finale'?'careerBoss':kind==='trial'?'trialPocket':kind==='elimination'?'elimination':circuitThemes[track]||'breakfast';return raceTheme;}
  function modeTheme(kind){return ({race:'quickPrep',trial:'trialPocket',elimination:'elimPrep',online:'onlineLobby',career:'careerHome'})[kind]||'menu';}
  const midi=n=>440*Math.pow(2,(n-69)/12);
  function raceStep(tune,i,at,interval,dest=musicBus){
    const bar=Math.floor(i/8)%16,k=bar%8,step=i%8,second=bar>=8,style=tune.style,root=tune.roots[k],chord=tune.chords[k],note=tune.notes[k][step];
    const swing=style==='swing'||style==='jazz',when=at+(swing&&step%2?interval*.16:0);
    if(style==='garden'){if(note!==null){tone(midi(note+(second&&step===6?12:0)),interval*.57,.085,'triangle',dest,when);tone(midi(note+12),interval*.24,.021,'sine',dest,when); }if([0,2,4,5,7].includes(step))tone(midi(root+(step===2?7:step===5?12:step===7?7:0)),interval*.72,.12,'triangle',dest,when);if([1,3,6].includes(step))for(const n of chord.slice(0,3))tone(midi(root+24+n),interval*.38,.026,'triangle',dest,when);if([0,3,4].includes(step))tone(92,.07,.092,'sine',dest,at,43);if(step===2||step===6)tone(590,.048,.045,'triangle',dest,at,250);if(step%2===1)tone(1580,.025,.02,'triangle',dest,at,790);return;}
    if(note!==null)tone(midi(note+(second&&step===6?12:0)),interval*(style==='pulse'?.48:.82),style==='urgent'?.125:.105,style==='tropical'?'sine':'triangle',dest,when);
    const bassSteps=style==='pulse'||style==='urgent'?[0,2,3,4,6,7]:style==='tropical'?[0,3,4,7]:[0,2,4,6];
    if(bassSteps.includes(step))tone(midi(root+(step===6?7:step===3||step===7?12:0)),interval*1.2,.125,'triangle',dest,when);
    const stabs=style==='tropical'?[1,3,5,7]:swing?[0,3,6]:style==='rock'?[0,4]:[2,6];
    if(stabs.includes(step)&&!(style==='pulse'&&!second))for(const n of chord.slice(0,3))tone(midi(root+12+n),interval*1.1,.032,'triangle',dest,when);
    const kick=style==='tropical'?[0,2,4,6]:style==='break'||style==='urgent'?[0,3,4,6]:[0,4];
    if(kick.includes(step))tone(style==='urgent'?96:78,.075,.095,'sine',dest,at,42);
    if(step===2||step===6)tone(style==='jazz'?650:920,.045,.032,'triangle',dest,when,360);
    if(step%2===1||second&&style==='urgent')tone(style==='tropical'?1300:1100,.024,.018,'triangle',dest,when,760);
  }
  // R19C — Pocket Pole Position: original 16-bit arcade menu theme.
  // 16 bars at 144 BPM; A/A'/B/A'' phrases, syncopated bass and short brass stabs.
  // A separate score keeps every other soundtrack exactly as it was.
  const menuArcade={bpm:144,steps:256,roots:[45,48,41,43,45,48,50,52,53,55,48,45,41,43,52,45],
    chords:[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7]],
    lead:[
      '76 - 79 81 - 76 - 72 74 - 76 - 81 - 79 -',
      '76 - 72 - 74 76 - 79 84 - - 79 76 - 74 -',
      '77 - 81 84 - 81 - 77 76 - 77 - 81 - 84 -',
      '83 - 79 74 - 79 - 83 86 - 83 - 79 - 74 -',
      '76 - 79 81 - 76 - 72 74 - 76 79 81 - 84 -',
      '88 - - 84 79 - 76 - 79 81 - 79 76 - 72 -',
      '74 - 77 81 - 84 - 81 77 - 74 - 77 - 81 -',
      '80 - 83 88 - 83 - 80 76 - 80 - 83 86 88 -',
      '89 - - 84 81 - 84 - 89 - 88 - 84 - 81 -',
      '86 - 83 - 79 83 - 86 91 - - 86 83 - 79 -',
      '88 - 84 79 - 76 - 79 84 - 86 - 88 - 84 -',
      '81 - 76 - 72 76 - 79 81 - - 84 79 - 76 -',
      '77 - 81 84 - 81 - 77 89 - 84 - 81 - 77 -',
      '79 - 83 86 - 83 - 79 91 - 86 - 83 - 79 -',
      '80 83 - 88 86 - 83 - 80 83 - 86 88 - 83 -',
      '81 - - 76 72 - 76 - 81 - 79 - 76 - 72 -'
    ].map(row=>row.split(' ').map(n=>n==='-'?null:Number(n)))};
  function menuArcadeStep(i,at,dt,emit){
    const bar=Math.floor(i/16)%16,step=i%16,root=menuArcade.roots[bar],chord=menuArcade.chords[bar],note=menuArcade.lead[bar][step];
    const n=(m,len,vol,shape,delay=0)=>emit(midi(m),dt*len,vol,shape,at+delay);
    // Melody uses warm triangle + a quiet pulse overtone rather than a harsh square lead.
    if(note!==null){const len=menuArcade.lead[bar][step+1]===null?1.65:.82;n(note,len,.105,'triangle');n(note,len*.64,.027,'square');if(bar>=8&&step%4===0)n(note-12,len*.8,.028,'triangle');}
    const bass={0:0,2:0,3:12,4:7,6:0,8:0,10:7,11:12,12:0,14:7,15:12};
    if(bass[step]!==undefined){const b=root+bass[step];n(b,step%2?.64:1.55,.14,'triangle');n(b-12,step%2?.55:1.15,.048,'sine');}
    if([2,6,9,14].includes(step)){for(const c of chord)n(root+24+c,.75,.023,'triangle');}
    if(bar>=8&&[3,7,11,15].includes(step))n(root+36+chord[(step>>2)%3],.65,.022,'sine');
    // Synthesized kick, snare and hi-hat: no external samples or network downloads.
    if([0,7,8,11].includes(step))emit(104,.105,.15,'sine',at,42);
    if(step===4||step===12){emit(175,.08,.08,'triangle',at,92);emit(1450,.035,.038,'square',at,380);}
    if(step%2===0||step===15)emit(step%4===2?3100:2300,.027,step%4===2?.025:.014,'square',at,1450);
    if(bar%4===3&&step===15)emit(660,.075,.035,'triangle',at,220);
  }
  // R19D — original 16-bit score collection. Distinct compositions, no sampled game audio.
  const score=(bpm,style,roots,chords,rows)=>({bpm,style,roots,chords,steps:256,lead:rows.map(r=>r.split(' ').map(n=>n==='-'?null:Number(n)))});
  const modeScores={
    menu:score(158,'brass',[43,48,45,50,43,48,50,55],[[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7]],[
      '79 79 - 74 76 - 79 - 83 - 81 79 - 74 76 -',
      '84 - 79 76 - 79 84 - 86 84 - 79 76 - 72 -',
      '81 - 81 84 - 88 84 - 81 - 79 76 - 79 81 -',
      '78 81 - 86 - 81 78 - 74 76 78 - 81 - 86 -',
      '91 - 86 83 79 - 83 86 - 88 86 - 83 79 - 74',
      '84 84 - 79 76 - 79 84 - 88 84 - 79 76 - 79',
      '86 - 90 93 - 90 86 - 81 - 78 81 86 - 90 -',
      '91 86 83 - 86 83 79 - 74 76 79 - 83 - 79 -']),
    careerHome:score(124,'hero',[48,55,57,53,50,55,53,48],[[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],[
      '72 - - 76 79 - - - 84 - 83 - 79 - 76 -',
      '74 - 79 - 83 - - 86 - - 83 - 79 - 74 -',
      '76 - 81 - 84 - - - 88 - 84 - 81 - 79 -',
      '77 - 81 - 84 - - - 89 - 84 - 81 - 77 -',
      '74 - - 77 81 - 86 - 84 - 81 - 77 - 74 -',
      '79 - 83 - 86 - - 91 - - 86 - 83 - 79 -',
      '77 - 81 - 84 - 89 - 88 - 84 - 81 - 77 -',
      '76 - 79 - 84 - - - 79 - 76 - 72 - - -']),
    quickPrep:score(138,'brass',[45,48,43,50,45,53,48,52],[[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],[
      '69 - 72 76 - 79 - 76 81 - 76 - 72 - 76 -','72 - 76 79 - 84 - 79 76 - 79 - 84 - 79 -','74 - 79 83 - 79 - 74 71 - 74 - 79 - 83 -','77 - 81 86 - 81 - 77 74 - 77 - 81 - 84 -','81 - 84 88 - 84 - 81 79 - 76 - 79 - 81 -','77 - 81 84 - 89 - 84 81 - 84 - 89 - 81 -','79 - 84 88 - 84 - 79 76 - 79 - 84 - 88 -','80 - 83 88 - 83 - 80 76 - 80 - 83 - 88 -']),
    careerBossPrep:score(96,'tension',[42,42,38,40,42,45,38,41],[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,3,6]],[
      '66 - - - - - 73 - 69 - - - - - 76 -','66 - - - 69 - - - 78 - - - - - 73 -','62 - - - - - 69 - 66 - - - - - 74 -','64 - - - 71 - - - 76 - - - 80 - 76 -','78 - - - - - 85 - 81 - - - - - 88 -','81 - - - 84 - - - 88 - - - - - 84 -','74 - - - - - 81 - 78 - - - - - 86 -','77 - - - 80 - - - 83 - - - 89 - 83 -']),
    careerBoss:score(164,'boss',[42,42,38,40,42,45,38,41],[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,3,6]],[
      '78 - 78 81 85 - 81 78 - 76 78 - 85 81 - 73','78 81 - 85 88 - 85 81 - 78 76 - 73 76 - 78','74 - 78 81 - 86 81 - 78 74 - 69 74 - 81 -','76 80 - 83 88 - 83 80 - 76 71 - 76 80 - 83','90 - 85 81 78 - 81 85 88 - 85 81 90 - 88 -','88 84 - 81 76 - 81 84 91 - 88 84 81 - 76 -','86 - 81 78 74 - 78 81 89 - 86 81 78 - 74 -','89 83 - 80 77 - 80 83 92 - 89 83 80 - 77 -']),
    onlineLobby:score(126,'network',[47,50,43,45,47,50,43,46],[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,3,6]],[
      '71 - - 74 - 78 - - 81 - 78 - 74 - 78 -','74 - 78 - 81 - - 86 - 81 - 78 - 74 - -','67 - - 71 - 74 - - 79 - 74 - 71 - 74 -','69 - 73 - 76 - - 81 - 76 - 73 - 69 - -','83 - - 78 - 74 - - 78 - 81 - 83 - 86 -','86 - 81 - 78 - - 74 - 78 - 81 - 86 - -','79 - - 83 - 86 - - 91 - 86 - 83 - 79 -','82 - 85 - 88 - - 94 - 88 - 85 - 82 - -']),
    elimPrep:score(146,'urgent',[40,43,45,47,40,43,45,47],[[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],[
      '76 - 76 - 79 83 - 79 76 - 74 76 - 79 - 83','79 - 79 - 83 86 - 83 79 - 74 79 - 83 - 86','81 - 81 - 84 88 - 84 81 - 76 81 - 84 - 88','83 - 83 - 87 90 - 87 83 - 78 83 - 87 - 90','88 - 83 - 79 76 - 79 83 - 88 83 - 79 - 76','91 - 86 - 83 79 - 83 86 - 91 86 - 83 - 79','93 - 88 - 84 81 - 84 88 - 93 88 - 84 - 81','90 - 87 - 83 78 - 83 87 - 90 87 - 83 - 78'])
  };
  function modeScoreStep(t,i,at,dt,emit){
    const bar=Math.floor(i/16)%16,k=bar%8,step=i%16,root=t.roots[k],chord=t.chords[k],note=t.lead[k][step],second=bar>=8,style=t.style,heavy=style==='boss'||style==='urgent',brass=style==='brass',slow=style==='tension';
    const n=(m,len,vol,w,delay=0)=>emit(midi(m),dt*len,vol,w,at+delay);
    if(note!==null){const len=t.lead[k][step+1]===null?(slow?2.8:1.55):.78;n(note,len,slow?.08:.11,brass?'square':heavy?'sawtooth':'triangle');n(note-12,len*.88,brass?.045:heavy?.039:.023,'triangle');if(second&&step%4===0)n(note+12,len*.55,.018,'sine');}
    const bassSteps=slow?[0,8]:heavy?[0,2,3,4,6,8,10,11,12,14,15]:brass?[0,2,3,4,6,7,8,10,12,14,15]:[0,3,4,7,8,11,12,14];
    if(bassSteps.includes(step)){const b=root+(step===3||step===11||step===15?12:step===6||step===14?7:0);n(b,slow?3.5:step%2?.62:1.25,heavy?.145:.13,heavy?'sawtooth':'triangle');n(b-12,slow?3:1.05,.045,'sine');}
    if((slow?[0,8]:brass?[1,6,10,14]:[2,6,10,14]).includes(step))for(const c of chord)n(root+24+c,slow?3.6:.72,slow?.018:.025,brass?'square':'triangle');
    if((slow?[0,8]:heavy?[0,4,7,8,12,14]:[0,3,8,11]).includes(step))emit(heavy?125:108,.09,heavy?.17:.14,'sine',at,42);
    if(!slow&&(step===4||step===12)){emit(190,.085,.075,'triangle',at,65);emit(1850,.039,.037,'square',at,540);}
    if(!slow&&(step%2===0||heavy&&step%4===3))emit(3200,.023,step%4===2?.025:.014,'square',at,1700);
    // Pitch sweeps and arcade blips, musically timed rather than random engine effects.
    if(brass&&step===15&&k%2===1)emit(760,.067,.039,'square',at,240);
    if(style==='boss'&&step===15&&k%2===1)emit(290,.09,.047,'sawtooth',at,1080);
    if(style==='network'&&step===7)emit(1450,.035,.02,'sine',at,830);
  }
  // R19E: original 90s console-inspired arrangements. R19D scores retained verbatim above.
  const retroScores=Object.freeze({"menu":{"bpm":112,"style":"console","roots":[48,50,53,55,48,57,53,55],"chords":[[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[67,4],null,null,null,[69,2],null,[72,4],null,null,null,[71,2],null,[67,4],null,null,null],[[69,4],null,null,null,[65,2],null,[69,2],null,[74,6],null,null,null,null,null,null,null],[[72,4],null,null,null,[69,4],null,null,null,[65,4],null,null,null,[69,4],null,null,null],[[71,4],null,null,null,[74,4],null,null,null,[72,2],null,[71,2],null,[67,4],null,null,null],[[76,4],null,null,null,[74,2],null,[72,4],null,null,null,[67,2],null,[69,4],null,null,null],[[72,4],null,null,null,[76,4],null,null,null,[81,4],null,null,null,[76,4],null,null,null],[[77,4],null,null,null,[76,2],null,[72,2],null,[69,4],null,null,null,[65,4],null,null,null],[[67,4],null,null,null,[71,2],null,[74,2],null,[72,6],null,null,null,null,null,null,null]]},"careerHome":{"bpm":98,"style":"warm","roots":[53,48,50,46,53,48,46,48],"chords":[[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[65,4],null,null,null,[69,4],null,null,null,[72,6],null,null,null,null,null,null,null],[[67,4],null,null,null,[64,4],null,null,null,[60,8],null,null,null,null,null,null,null],[[62,4],null,null,null,[65,4],null,null,null,[69,4],null,null,null,[72,4],null,null,null],[[70,6],null,null,null,null,null,[69,2],null,[65,8],null,null,null,null,null,null,null],[[69,4],null,null,null,[72,4],null,null,null,[77,6],null,null,null,null,null,null,null],[[76,4],null,null,null,[72,4],null,null,null,[67,8],null,null,null,null,null,null,null],[[65,4],null,null,null,[70,4],null,null,null,[74,4],null,null,null,[72,4],null,null,null],[[67,4],null,null,null,[64,4],null,null,null,[65,8],null,null,null,null,null,null,null]]},"quickPrep":{"bpm":108,"style":"console","roots":[43,45,48,50,43,45,48,50],"chords":[[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[67,4],null,null,null,[71,4],null,null,null,[74,4],null,null,null,[71,4],null,null,null],[[72,6],null,null,null,null,null,[69,2],null,[64,8],null,null,null,null,null,null,null],[[67,4],null,null,null,[72,4],null,null,null,[76,6],null,null,null,null,null,null,null],[[74,4],null,null,null,[69,4],null,null,null,[66,8],null,null,null,null,null,null,null],[[71,4],null,null,null,[74,4],null,null,null,[79,4],null,null,null,[74,4],null,null,null],[[72,4],null,null,null,[76,4],null,null,null,[69,8],null,null,null,null,null,null,null],[[76,4],null,null,null,[72,2],null,[67,2],null,[72,8],null,null,null,null,null,null,null],[[74,4],null,null,null,[76,2],null,[74,2],null,[71,8],null,null,null,null,null,null,null]]},"trialPocket":{"bpm":118,"style":"cruise","roots":[45,53,48,55,45,53,50,52],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[69,4],null,null,null,[72,2],null,[76,2],null,[74,4],null,null,null,[72,4],null,null,null],[[69,4],null,null,null,[72,4],null,null,null,[77,6],null,null,null,null,null,null,null],[[76,4],null,null,null,[72,4],null,null,null,[67,4],null,null,null,[72,4],null,null,null],[[71,4],null,null,null,[74,2],null,[79,2],null,[76,4],null,null,null,[74,4],null,null,null],[[76,4],null,null,null,[81,4],null,null,null,[79,2],null,[76,2],null,[72,4],null,null,null],[[77,4],null,null,null,[81,4],null,null,null,[84,4],null,null,null,[81,4],null,null,null],[[77,4],null,null,null,[74,4],null,null,null,[69,4],null,null,null,[72,4],null,null,null],[[71,4],null,null,null,[76,4],null,null,null,[80,4],null,null,null,[76,4],null,null,null]]},"elimPrep":{"bpm":106,"style":"mischief","roots":[50,50,46,48,50,53,46,45],"chords":[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[62,4],null,null,null,[65,2],null,[69,2],null,[65,4],null,null,null,null,null,null,null],[[69,4],null,null,null,[72,4],null,null,null,[74,4],null,null,null,[69,4],null,null,null],[[70,4],null,null,null,[65,4],null,null,null,[62,4],null,null,null,[65,4],null,null,null],[[67,6],null,null,null,null,null,[64,2],null,[60,8],null,null,null,null,null,null,null],[[74,4],null,null,null,[77,2],null,[81,2],null,[77,4],null,null,null,null,null,null,null],[[72,4],null,null,null,[69,4],null,null,null,[65,8],null,null,null,null,null,null,null],[[70,4],null,null,null,[74,4],null,null,null,[77,4],null,null,null,[74,4],null,null,null],[[73,4],null,null,null,[69,4],null,null,null,[65,4],null,null,null,[64,4],null,null,null]]},"onlineLobby":{"bpm":102,"style":"lounge","roots":[47,43,50,45,47,43,52,54],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[66,4],null,null,null,[69,4],null,null,null,[71,8],null,null,null,null,null,null,null],[[67,4],null,null,null,[71,4],null,null,null,[74,6],null,null,null,null,null,null,null],[[69,4],null,null,null,[66,4],null,null,null,[62,4],null,null,null,[66,4],null,null,null],[[64,6],null,null,null,null,null,[69,2],null,[73,8],null,null,null,null,null,null,null],[[74,4],null,null,null,[71,4],null,null,null,[78,4],null,null,null,[74,4],null,null,null],[[71,4],null,null,null,[67,4],null,null,null,[74,8],null,null,null,null,null,null,null],[[76,4],null,null,null,[71,4],null,null,null,[67,4],null,null,null,[64,4],null,null,null],[[66,4],null,null,null,[70,4],null,null,null,[73,4],null,null,null,[71,4],null,null,null]]},"careerBossPrep":{"bpm":84,"style":"shadow","roots":[42,42,38,40,42,45,38,41],"chords":[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[54,8],null,null,null,null,null,null,null,[61,4],null,null,null,[57,4],null,null,null],[[66,6],null,null,null,null,null,null,null,[61,8],null,null,null,null,null,null,null],[[62,8],null,null,null,null,null,null,null,[57,4],null,null,null,[54,4],null,null,null],[[64,4],null,null,null,[59,4],null,null,null,[68,8],null,null,null,null,null,null,null],[[66,8],null,null,null,null,null,null,null,[73,4],null,null,null,[69,4],null,null,null],[[72,6],null,null,null,null,null,[69,2],null,[64,8],null,null,null,null,null,null,null],[[62,4],null,null,null,[66,4],null,null,null,[74,8],null,null,null,null,null,null,null],[[65,8],null,null,null,null,null,null,null,[68,4],null,null,null,[61,4],null,null,null]]},"careerBoss":{"bpm":126,"style":"duel","roots":[42,38,45,40,42,38,47,41],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[66,4],null,null,null,[69,4],null,null,null,[73,4],null,null,null,[71,4],null,null,null],[[74,4],null,null,null,[69,4],null,null,null,[66,8],null,null,null,null,null,null,null],[[69,4],null,null,null,[73,2],null,[76,2],null,[81,4],null,null,null,[76,4],null,null,null],[[68,4],null,null,null,[71,4],null,null,null,[76,4],null,null,null,[73,4],null,null,null],[[78,4],null,null,null,[76,2],null,[73,2],null,[69,4],null,null,null,[73,4],null,null,null],[[74,4],null,null,null,[78,4],null,null,null,[81,4],null,null,null,[78,4],null,null,null],[[71,4],null,null,null,[74,4],null,null,null,[78,6],null,null,null,null,null,null,null],[[77,4],null,null,null,[73,4],null,null,null,[68,4],null,null,null,[65,4],null,null,null]]},"careerRookie":{"bpm":96,"style":"warm","roots":[48,53,48,55,48,57,50,55],"chords":[[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[64,4],null,null,null,[67,4],null,null,null,[72,8],null,null,null,null,null,null,null],[[69,4],null,null,null,[65,4],null,null,null,[72,8],null,null,null,null,null,null,null],[[67,4],null,null,null,[64,4],null,null,null,[60,4],null,null,null,[64,4],null,null,null],[[62,4],null,null,null,[67,4],null,null,null,[71,8],null,null,null,null,null,null,null],[[72,4],null,null,null,[76,4],null,null,null,[79,6],null,null,null,null,null,null,null],[[76,4],null,null,null,[72,4],null,null,null,[69,8],null,null,null,null,null,null,null],[[65,4],null,null,null,[69,4],null,null,null,[74,4],null,null,null,[72,4],null,null,null],[[71,4],null,null,null,[67,4],null,null,null,[72,8],null,null,null,null,null,null,null]]},"careerPro":{"bpm":106,"style":"cruise","roots":[45,43,48,50,45,53,50,52],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[69,4],null,null,null,[72,4],null,null,null,[76,8],null,null,null,null,null,null,null],[[71,4],null,null,null,[74,4],null,null,null,[67,8],null,null,null,null,null,null,null],[[72,4],null,null,null,[76,2],null,[79,2],null,[76,8],null,null,null,null,null,null,null],[[74,4],null,null,null,[69,4],null,null,null,[65,8],null,null,null,null,null,null,null],[[76,4],null,null,null,[81,4],null,null,null,[79,4],null,null,null,[76,4],null,null,null],[[77,4],null,null,null,[72,4],null,null,null,[69,8],null,null,null,null,null,null,null],[[77,4],null,null,null,[74,4],null,null,null,[81,4],null,null,null,[77,4],null,null,null],[[76,4],null,null,null,[80,4],null,null,null,[83,4],null,null,null,[76,4],null,null,null]]},"careerMaster":{"bpm":114,"style":"console","roots":[45,41,48,43,45,41,50,52],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[69,4],null,null,null,[76,4],null,null,null,[72,4],null,null,null,[69,4],null,null,null],[[77,4],null,null,null,[81,4],null,null,null,[72,8],null,null,null,null,null,null,null],[[76,4],null,null,null,[79,4],null,null,null,[84,4],null,null,null,[79,4],null,null,null],[[74,4],null,null,null,[71,4],null,null,null,[67,8],null,null,null,null,null,null,null],[[81,4],null,null,null,[84,2],null,[88,2],null,[84,4],null,null,null,[81,4],null,null,null],[[77,4],null,null,null,[84,4],null,null,null,[81,8],null,null,null,null,null,null,null],[[74,4],null,null,null,[77,4],null,null,null,[81,4],null,null,null,[84,4],null,null,null],[[80,4],null,null,null,[83,4],null,null,null,[76,8],null,null,null,null,null,null,null]]},"elimination":{"bpm":122,"style":"mischief","roots":[40,43,45,47,40,43,48,47],"chords":[[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[64,4],null,null,null,[67,4],null,null,null,[71,4],null,null,null,[67,4],null,null,null],[[74,4],null,null,null,[71,4],null,null,null,[67,4],null,null,null,[71,4],null,null,null],[[69,4],null,null,null,[72,2],null,[76,2],null,[72,8],null,null,null,null,null,null,null],[[75,4],null,null,null,[71,4],null,null,null,[78,4],null,null,null,[75,4],null,null,null],[[76,4],null,null,null,[79,4],null,null,null,[83,4],null,null,null,[79,4],null,null,null],[[74,4],null,null,null,[79,4],null,null,null,[83,8],null,null,null,null,null,null,null],[[72,4],null,null,null,[76,4],null,null,null,[79,4],null,null,null,[76,4],null,null,null],[[75,4],null,null,null,[78,4],null,null,null,[71,8],null,null,null,null,null,null,null]]}});
  function retroScoreStep(t,i,at,dt,emit){
    const bar=Math.floor(i/16)%16,k=bar%8,s=i%16,root=t.roots[k],chord=t.chords[k],lead=t.lead[k][s],b=bar>=8;
    const st=t.style,quiet=st==='shadow'||st==='warm'||st==='lounge',duel=st==='duel',arcade=st==='console'||st==='mischief';
    const n=(m,len,v,w,delay=0,held=true)=>emit(midi(m),dt*len,v,w,at+delay,null,held);
    // Long phrases, with a rounded FM-like composite lead instead of constant rapid arpeggios.
    if(lead){const [m,len]=lead;n(m,len*.88,quiet?.094:.115,'triangle');n(m,len*.72,arcade?.035:duel?.027:.019,'square');if(b&&s%8===0)n(m-12,len*.8,.023,'triangle');}
    // Two or three bass notes per bar, not a continuous sixteenth-note pulse.
    if((quiet?[0,8]:[0,6,8]).includes(s))n(root+(s===6?7:s===8&&b?12:0),s===0?5.4:s===6?1.65:6.4,.09,'triangle');
    if(s===0||s===8){for(const c of chord)n(root+12+c,6.8,quiet?.023:.019,'triangle');if(duel)n(root-12,7,.035,'sine');}
    // Countermelody in the second phrase; sparse arcade ornaments, never a constant hi-hat.
    if(b&&s===12&&!lead)n(root+24+chord[1],2.7,.035,'sine');
    if(s===0||(!quiet&&s===8))emit(85,.12,quiet?.058:.083,'sine',at,42,false);
    if(!quiet&&(s===4||s===12)){emit(180,.075,.028,'triangle',at,83,false);emit(1250,.036,.012,'square',at,640,false);}
    if(quiet&&s===12)emit(660,.045,.013,'triangle',at,370,false);
    if(arcade&&s===14&&k%4===3)emit(780,.09,.024,'square',at,390,false);
    if(st==='lounge'&&s===12&&k%2===1)emit(1040,.12,.018,'sine',at,780,false);
    if(duel&&s===14&&k%4===3)emit(180,.17,.025,'triangle',at,480,false);
  }
  // R19F: new original 16-bit racing suite. All prior score banks stay byte-for-byte intact.
  const adrenalineScores=Object.freeze({"menu":{"title":"Ignition Parade","bpm":132,"style":"brass","roots":[43,48,50,43,40,48,45,50],"chords":[[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[67,2],null,[67,2],null,[71,2],null,[74,4],null,null,null,[76,2],null,[74,2],null,[71,2],null],[[72,4],null,null,null,[76,2],null,[79,4],null,null,null,[76,2],null,[74,2],null,[72,2],null],[[74,2],null,[74,2],null,[78,2],null,[81,4],null,null,null,[78,2],null,[76,2],null,[74,2],null],[[79,4],null,null,null,[74,2],null,[71,2],null,[67,4],null,null,null,[69,2],null,[71,2],null],[[76,4],null,null,null,[79,2],null,[83,4],null,null,null,[79,2],null,[76,2],null,[74,2],null],[[72,2],null,[76,2],null,[79,4],null,null,null,[81,4],null,null,null,[79,2],null,[76,2],null],[[69,4],null,null,null,[72,2],null,[76,2],null,[74,2],null,[72,2],null,[69,4],null,null,null],[[74,2],null,[78,2],null,[81,4],null,null,null,[78,2],null,[76,2],null,[74,4],null,null,null]]},"careerHome":{"title":"Road of Rivals","bpm":120,"style":"anthem","roots":[50,47,43,45,50,47,43,45],"chords":[[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[74,4],null,null,null,[69,2],null,[74,2],null,[78,4],null,null,null,[81,4],null,null,null],[[78,2],null,[74,2],null,[71,4],null,null,null,[74,4],null,null,null,[76,4],null,null,null],[[67,2],null,[71,2],null,[74,4],null,null,null,[79,4],null,null,null,[78,2],null,[74,2],null],[[73,4],null,null,null,[76,2],null,[81,4],null,null,null,[76,2],null,[73,4],null,null,null],[[81,4],null,null,null,[78,2],null,[74,2],null,[76,2],null,[78,2],null,[81,4],null,null,null],[[83,4],null,null,null,[78,2],null,[74,4],null,null,null,[71,2],null,[74,4],null,null,null],[[79,2],null,[78,2],null,[74,4],null,null,null,[71,2],null,[74,2],null,[79,4],null,null,null],[[76,2],null,[73,2],null,[69,4],null,null,null,[73,2],null,[76,2],null,[81,4],null,null,null]]},"careerRookie":{"title":"First Gear Heroes","bpm":124,"style":"funk","roots":[48,53,55,48,45,53,50,55],"chords":[[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[72,2],null,[76,4],null,null,null,[79,2],null,[76,4],null,null,null,[72,2],null,[74,2],null],[[77,2],null,[77,2],null,[81,4],null,null,null,[84,2],null,[81,4],null,null,null,[77,2],null],[[79,4],null,null,null,[83,2],null,[86,4],null,null,null,[83,2],null,[79,4],null,null,null],[[76,2],null,[74,2],null,[72,4],null,null,null,[67,4],null,null,null,[72,4],null,null,null],[[69,2],null,[72,2],null,[76,4],null,null,null,[79,2],null,[76,2],null,[72,4],null,null,null],[[77,4],null,null,null,[81,2],null,[84,4],null,null,null,[81,2],null,[77,4],null,null,null],[[74,2],null,[77,2],null,[81,4],null,null,null,[84,4],null,null,null,[81,2],null,[77,2],null],[[79,2],null,[83,2],null,[86,4],null,null,null,[84,2],null,[83,2],null,[79,4],null,null,null]]},"careerPro":{"title":"Redline League","bpm":132,"style":"rock","roots":[40,43,48,47,40,45,48,47],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,3,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[64,2],null,[67,2],null,[71,4],null,null,null,[74,2],null,[71,2],null,[67,4],null,null,null],[[67,4],null,null,null,[71,2],null,[74,2],null,[79,4],null,null,null,[74,2],null,[71,2],null],[[72,2],null,[76,2],null,[79,4],null,null,null,[81,4],null,null,null,[79,2],null,[76,2],null],[[75,4],null,null,null,[78,2],null,[83,4],null,null,null,[78,2],null,[75,4],null,null,null],[[76,2],null,[76,2],null,[79,2],null,[83,4],null,null,null,[86,2],null,[83,2],null,[79,2],null],[[69,2],null,[72,2],null,[76,4],null,null,null,[79,2],null,[76,2],null,[72,4],null,null,null],[[72,4],null,null,null,[76,2],null,[79,2],null,[84,4],null,null,null,[79,2],null,[76,2],null],[[75,2],null,[78,2],null,[83,4],null,null,null,[81,2],null,[78,2],null,[75,4],null,null,null]]},"careerMaster":{"title":"Champion Circuit","bpm":140,"style":"anthem","roots":[45,41,48,43,45,41,50,52],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[81,4],null,null,null,[76,2],null,[81,2],null,[84,4],null,null,null,[88,4],null,null,null],[[84,2],null,[81,2],null,[77,4],null,null,null,[81,2],null,[84,4],null,null,null,[89,2],null],[[84,4],null,null,null,[79,2],null,[76,2],null,[79,2],null,[84,2],null,[88,4],null,null,null],[[83,2],null,[79,2],null,[74,4],null,null,null,[79,2],null,[83,2],null,[86,4],null,null,null],[[88,4],null,null,null,[84,2],null,[81,2],null,[84,2],null,[88,2],null,[91,4],null,null,null],[[89,2],null,[84,2],null,[81,4],null,null,null,[77,2],null,[81,2],null,[84,4],null,null,null],[[86,4],null,null,null,[81,2],null,[77,2],null,[81,2],null,[86,2],null,[89,4],null,null,null],[[88,2],null,[83,2],null,[80,4],null,null,null,[76,2],null,[80,2],null,[83,4],null,null,null]]},"quickPrep":{"title":"Grid Countdown","bpm":126,"style":"funk","roots":[45,48,50,52,45,48,53,52],"chords":[[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[69,2],null,[72,2],null,[76,4],null,null,null,[69,4],null,null,null,[72,2],null,[76,2],null],[[72,4],null,null,null,[76,2],null,[79,2],null,[84,4],null,null,null,[79,2],null,[76,2],null],[[74,2],null,[77,4],null,null,null,[81,2],null,[77,2],null,[74,4],null,null,null,[77,2],null],[[76,2],null,[80,2],null,[83,4],null,null,null,[80,2],null,[76,4],null,null,null,[83,2],null],[[81,4],null,null,null,[76,2],null,[72,2],null,[76,4],null,null,null,[81,4],null,null,null],[[84,2],null,[79,2],null,[76,4],null,null,null,[72,2],null,[76,2],null,[79,4],null,null,null],[[77,2],null,[81,2],null,[84,4],null,null,null,[89,2],null,[84,2],null,[81,4],null,null,null],[[80,4],null,null,null,[83,2],null,[88,2],null,[83,2],null,[80,2],null,[76,4],null,null,null]]},"trialPocket":{"title":"Split Second","bpm":142,"style":"drive","roots":[47,43,50,45,47,43,52,46],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,3,7]],"steps":256,"lead":[[[71,2],null,[78,4],null,null,null,[74,2],null,[78,2],null,[83,4],null,null,null,[81,2],null],[[79,2],null,[74,2],null,[71,4],null,null,null,[74,2],null,[79,2],null,[81,4],null,null,null],[[78,2],null,[81,2],null,[86,4],null,null,null,[81,2],null,[78,2],null,[76,4],null,null,null],[[73,2],null,[76,2],null,[81,4],null,null,null,[85,2],null,[81,2],null,[76,4],null,null,null],[[83,2],null,[78,2],null,[74,2],null,[78,4],null,null,null,[83,2],null,[86,4],null,null,null],[[79,4],null,null,null,[83,2],null,[86,2],null,[83,2],null,[79,2],null,[74,4],null,null,null],[[76,2],null,[79,2],null,[83,4],null,null,null,[86,2],null,[83,2],null,[79,4],null,null,null],[[77,2],null,[82,2],null,[85,4],null,null,null,[82,2],null,[77,2],null,[73,4],null,null,null]]},"elimPrep":{"title":"Knockout Line","bpm":126,"style":"rock","roots":[43,46,48,50,43,46,48,50],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[67,4],null,null,null,[70,2],null,[74,2],null,[77,4],null,null,null,[74,2],null,[70,2],null],[[70,2],null,[74,2],null,[77,4],null,null,null,[82,4],null,null,null,[77,2],null,[74,2],null],[[72,4],null,null,null,[76,2],null,[79,2],null,[84,4],null,null,null,[79,2],null,[76,2],null],[[74,2],null,[78,2],null,[81,4],null,null,null,[84,2],null,[81,2],null,[78,4],null,null,null],[[79,2],null,[77,2],null,[74,4],null,null,null,[70,2],null,[74,2],null,[77,4],null,null,null],[[82,4],null,null,null,[77,2],null,[74,2],null,[77,4],null,null,null,[82,4],null,null,null],[[84,2],null,[79,2],null,[76,4],null,null,null,[79,2],null,[84,2],null,[88,4],null,null,null],[[81,2],null,[78,2],null,[74,4],null,null,null,[78,2],null,[81,2],null,[86,4],null,null,null]]},"elimination":{"title":"Last Lap Riot","bpm":144,"style":"drive","roots":[40,43,45,47,40,43,48,47],"chords":[[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[76,2],null,[76,2],null,[79,2],null,[83,4],null,null,null,[79,2],null,[76,2],null,[74,2],null],[[79,2],null,[83,2],null,[86,4],null,null,null,[83,2],null,[79,2],null,[74,4],null,null,null],[[81,4],null,null,null,[84,2],null,[88,2],null,[84,2],null,[81,2],null,[76,4],null,null,null],[[83,2],null,[78,2],null,[75,4],null,null,null,[78,2],null,[83,2],null,[86,4],null,null,null],[[76,2],null,[79,2],null,[83,2],null,[86,2],null,[83,4],null,null,null,[79,4],null,null,null],[[86,2],null,[83,2],null,[79,4],null,null,null,[74,2],null,[79,2],null,[83,4],null,null,null],[[84,2],null,[88,2],null,[91,4],null,null,null,[88,2],null,[84,2],null,[79,4],null,null,null],[[83,2],null,[86,2],null,[90,4],null,null,null,[87,2],null,[83,2],null,[78,4],null,null,null]]},"onlineLobby":{"title":"Link-Up Speedway","bpm":128,"style":"funk","roots":[50,55,48,45,50,55,47,45],"chords":[[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[74,2],null,[78,2],null,[81,4],null,null,null,[83,2],null,[81,2],null,[78,4],null,null,null],[[79,4],null,null,null,[83,2],null,[86,4],null,null,null,[83,2],null,[81,2],null,[79,2],null],[[76,2],null,[79,2],null,[84,4],null,null,null,[79,2],null,[76,2],null,[72,4],null,null,null],[[73,4],null,null,null,[76,2],null,[81,4],null,null,null,[76,2],null,[73,4],null,null,null],[[81,2],null,[81,2],null,[78,2],null,[74,4],null,null,null,[78,2],null,[81,2],null,[86,2],null],[[83,4],null,null,null,[79,2],null,[74,2],null,[79,2],null,[83,2],null,[86,4],null,null,null],[[78,2],null,[74,2],null,[71,4],null,null,null,[74,2],null,[78,2],null,[83,4],null,null,null],[[81,2],null,[76,2],null,[73,4],null,null,null,[76,2],null,[81,2],null,[85,4],null,null,null]]},"careerBossPrep":{"title":"Neon Overdrive: Warning","bpm":112,"style":"dark","roots":[42,42,38,40,42,45,38,41],"chords":[[0,3,7],[0,3,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,4,7],[0,4,7]],"steps":256,"lead":[[[54,4],null,null,null,[61,2],null,[66,4],null,null,null,[69,2],null,[66,4],null,null,null],[[61,2],null,[66,4],null,null,null,[69,2],null,[73,4],null,null,null,[69,4],null,null,null],[[62,4],null,null,null,[66,2],null,[69,4],null,null,null,[74,2],null,[69,4],null,null,null],[[64,2],null,[71,4],null,null,null,[68,2],null,[76,4],null,null,null,[71,4],null,null,null],[[66,4],null,null,null,[73,2],null,[78,4],null,null,null,[81,2],null,[78,4],null,null,null],[[69,2],null,[73,2],null,[76,4],null,null,null,[81,4],null,null,null,[76,4],null,null,null],[[74,2],null,[69,2],null,[66,4],null,null,null,[69,2],null,[74,2],null,[78,4],null,null,null],[[65,2],null,[69,2],null,[72,4],null,null,null,[77,2],null,[72,2],null,[69,4],null,null,null]]},"careerBoss":{"title":"Neon Overdrive: Final Duel","bpm":146,"style":"boss","roots":[42,38,45,40,42,38,47,41],"chords":[[0,3,7],[0,4,7],[0,4,7],[0,4,7],[0,3,7],[0,4,7],[0,3,7],[0,4,7]],"steps":256,"lead":[[[78,2],null,[73,2],null,[69,2],null,[73,2],null,[78,4],null,null,null,[81,2],null,[85,2],null],[[81,2],null,[78,2],null,[74,4],null,null,null,[69,2],null,[74,2],null,[78,4],null,null,null],[[81,2],null,[85,2],null,[88,4],null,null,null,[85,2],null,[81,2],null,[76,4],null,null,null],[[80,4],null,null,null,[83,2],null,[88,2],null,[83,2],null,[80,2],null,[76,4],null,null,null],[[85,2],null,[81,2],null,[78,2],null,[81,2],null,[85,4],null,null,null,[90,2],null,[88,2],null],[[86,2],null,[81,2],null,[78,4],null,null,null,[74,2],null,[78,2],null,[81,4],null,null,null],[[83,2],null,[86,2],null,[90,4],null,null,null,[86,2],null,[83,2],null,[78,4],null,null,null],[[84,2],null,[81,2],null,[77,4],null,null,null,[72,2],null,[77,2],null,[81,4],null,null,null]]}});
  function adrenalineScoreStep(t,i,at,dt,emit){
    const bar=Math.floor(i/16)%16,k=bar%8,s=i%16,r=t.roots[k],ch=t.chords[k],lead=t.lead[k][s],b=bar>=8;
    const st=t.style,boss=st==='boss',dark=st==='dark',funk=st==='funk',anthem=st==='anthem',rock=st==='rock'||st==='drive'||boss;
    const n=(m,len,v,w,delay=0,held=true)=>emit(midi(m),dt*len,v,w,at+delay,null,held);
    // Composite console lead: clear front edge, warm body, occasional response in second section.
    if(lead){const [m,len]=lead;n(m,len*.89,.115,'triangle');n(m,len*.68,dark?.036:.053,rock?'sawtooth':'square');if(b&&s%8===0)n(m-12,len*.72,.033,'triangle');}
    const bassPattern=dark?[0,6,8,14]:funk?[0,3,6,8,11,14]:[0,4,6,8,12,14];
    if(bassPattern.includes(s)){const off=s===6||s===14?7:s===11||s===12?12:s===3?ch[1]:0;const len=s===0||s===8?3.2:1.55;n(r+off-12,len,.13,'triangle');n(r+off,len,.048,'square');}
    // Chord stabs rather than ambient pads: rhythmic energy without a nonstop sixteenth-note wall.
    const stabs=dark?[0,8]:funk?[2,7,10,14]:anthem?[0,6,10]:[0,6,8,12];
    if(stabs.includes(s)){for(const c of ch)n(r+12+c,dark?5.8:anthem?3.4:1.7,.028,rock?'sawtooth':'triangle');}
    if(s===0||s===8||(!dark&&s===6&&k%2===1)){emit(125,.15,.13,'sine',at,44,false);emit(360,.035,.025,'triangle',at,94,false);}
    if(s===4||s===12){emit(198,.11,.056,'triangle',at,85,false);emit(1790,.058,.034,'square',at,420,false);}
    if(!dark&&(s===2||s===10||s===14))emit(4200,.028,.012,'square',at,2200,false);
    if(b&&s===15&&k%4===3)emit(350,.09,.024,'triangle',at,780,false);
    if((boss||st==='brass')&&s===14&&k%4===3)emit(470,.16,.034,'square',at,980,false);
  }
  // Archived R19E bank remains callable by the original fallback path.
  function startAdrenalineMusic(next){startArcadeMenu(next,adrenalineScores[next],adrenalineScoreStep);}
  let menuChannel=null;
  function startArcadeMenu(next='menu',t=retroScores[next],scoreStep=retroScoreStep){
    const step=(i,at,dt,emit)=>scoreStep(t,i,at,dt,emit);
    mode=next;seqIndex=0;const token=sequenceToken,dt=60/t.bpm/4;
    const channel=menuChannel=gainNode(1,musicBus);let nextAt=ctx.currentTime+.035;
    const tick=()=>{if(token!==sequenceToken||ctx.state!=='running'||settings.muted)return;
      if(nextAt<ctx.currentTime)nextAt=ctx.currentTime+.025;
      while(nextAt<ctx.currentTime+.12){step(seqIndex++%t.steps,nextAt,dt,(f,d,v,w,a,e,held)=>tone(f,d,v,w,channel,a,e,held));nextAt+=dt;}
    };tick();seqTimer=setInterval(tick,25);
  }
  function stopMusic(){stopSample();if(menuChannel){const old=menuChannel;menuChannel=null;old.gain.setTargetAtTime(0,ctx.currentTime,.008);setTimeout(()=>old.disconnect(),80);}sequenceToken++;if(seqTimer!==null){clearInterval(seqTimer);seqTimer=null;}mode='silent';}
  function music(next){if(!ctx||ctx.state!=='running'||settings.muted)return;if(next==='race')next=raceTheme;if(mode===next&&seqTimer!==null)return;stopMusic();if(next==='menu'||next==='menuCalm'){const soft=next==='menuCalm';startArcadeMenu(next,{...menuArcade,bpm:soft?108:138},(_t,i,at,dt,emit)=>menuArcadeStep(i,at,dt,(f,d,v,w,a,e)=>emit(f,d,v*(soft?(w==='square'?.35:.64):.84),w,a,e)));return;}if(adrenalineScores[next]){startAdrenalineMusic(next);return;}if(retroScores[next]){startArcadeMenu(next);return;}const tune=tunes[next]||raceTunes[next];if(!tune)return;
    mode=next;seqIndex=0;const token=sequenceToken,interval=60/tune.bpm/2;
    const channel=menuChannel=gainNode(1,musicBus);
    const playStep=()=>{if(token!==sequenceToken||ctx.state!=='running'||settings.muted)return;
      const i=seqIndex++,at=ctx.currentTime+.015;
      if(raceTunes[next]){raceStep(tune,i,at,interval,channel);return;}
      const lead=tune.lead[i%16],bass=tune.bass[i%16];
      if(next==='garage'){
        const bar=Math.floor((i%64)/16),step=i%16;
        if(step===0||step===6||step===10||step===14){for(const note of garageVoicings[bar]){const f=frequencies[note];if(f)tone(f,interval*3.4,.040,'triangle',channel,at);}}
        if(step%4===0||step===6||step===10||step===14){const f=frequencies[garageBass[bar][Math.floor(step/4)]||garageBass[bar][0]];if(f)tone(f,interval*2.7,.13,'triangle',channel,at);}
        const n=garageLead[i%64];if(n&&frequencies[n])tone(frequencies[n],interval*1.25,.10,'triangle',channel,at+.027);
        if(step%4===0)tone(71,.09,.062,'sine',channel,at);
        if(step===4||step===12)tone(810,.05,.016,'triangle',channel,at+.02);
        if(step%8===6)tone(540,.06,.014,'triangle',channel,at);
        return;
      }
      if(lead&&Number.isFinite(frequencies[lead]))tone(frequencies[lead],interval*.83,next==='podium'?.13:next==='victory'?.19:.17,'triangle',channel,at);
      if(i%2===0&&Number.isFinite(frequencies[bass]))tone(frequencies[bass],interval*1.65,.17,'sine',channel,at);
      if(i%4===0)tone(75,.085,.13,'triangle',channel,at,45);
      if(i%2===1)tone(950,.036,.045,'triangle',channel,at,680);
    };
    playStep();seqTimer=setInterval(playStep,interval*1000);
  }
  function playEliminationJingle(kind){
    const context=ctx?.state||'not-created';
    if(settings.muted||settings.master<=0||settings.effects<=0)return {scheduled:false,reason:'muted-or-zero-volume',context};
    if(context!=='running')return {scheduled:false,reason:'context-not-running',context};
    if(kind!=='elimPoint'&&kind!=='victoryJingle')return {scheduled:false,reason:'invalid-jingle',context};
    syncEngine(null,false);syncRivals([],null);
    // The final round celebrates the point; the player's actual finishing position owns the only result fanfare.
    const played=kind==='victoryJingle'?'elimPoint':kind;
    return {scheduled:sampledSfx(played)===true,reason:'scheduled',context,played};
  }
  function quietRace(){syncRivals([],null);raceAudio?.silence();if(engine&&ctx)engine.mix.gain.setTargetAtTime(0,ctx.currentTime,.03);}
  function suspend(){quietRace();stopMusic();}
  // In the background the race loop stops: silence engines and skid here, the next frame restores them.
  root.document?.addEventListener?.('visibilitychange',()=>{if(root.document.hidden)quietRace();});
  function signalLevel(){if(!analyser)return 0;const values=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(values);let sum=0;for(const v of values)sum+=v*v;return Math.sqrt(sum/values.length);}
  function status(){return {signalRms:Math.round(signalLevel()*10000)/10000,supported:!!AC,context:ctx?.state||'not-created',unlocked,muted:settings.muted,mode,vehicle:vehicleId,lastSound,activeRivals,error:lastError,settings:{...settings},
    raceAudio:raceAudio?.status()??null};}

  // R20 sample soundtrack. The existing synthesizer remains an immediate, offline fallback.
  const sampledFiles=Object.freeze({"breakfast":"01-Colazione-Turbo","billiards":"02-Box-di-Biliardo","desk":"03-Desk-Drift","bath":"04-Bagno-Sprint","workshop":"05-Garage-Grid","garden":"06-Giardino-Mini-GP","market":"07-Market-Rush","sofa":"08-Sofa-Loop","playroom":"09-Playroom-Panic","laundry":"10-Laundry-Slide","terrace":"11-Terrazza-Veloce","lab":"12-Lab-Finale","menu":"M01-Menu-Pocket-Pole-Heritage","menuCalm":"M02-TTR-Soft","garage":"G01-Garage-Officina-Luce","careerBossPrep":"N01-Neon-Pre-Challenge","careerBoss":"N02-Neon-Voltage-Overdrive","deep":"Deep-Start-APPROVATO"});
  const resultFallback=Object.freeze({resultWin:'menuCalm',resultPodium:'menuCalm',resultDefeat:'menuCalm',resultTrial:'menuCalm',resultNeon:'menuCalm'});
  // Shared, owner-approved original stingers: one file per outcome, also used by the embedded client.
  const presentationFiles=Object.freeze({victoryJingle:'victory.mp3',podiumJingle:'podium.mp3',defeatJingle:'outside.mp3',careerUnlock:'unlock.mp3'});
  const presentationGains=Object.freeze({victoryJingle:1,podiumJingle:.8414,defeatJingle:1,careerUnlock:.8913});
  const presentationScript=root.document?.currentScript?.src;
  const presentationBase=presentationScript?new URL(presentationScript.includes('/lab-r22d/js/')?'../../assets/soundtrack-r14/':'../assets/soundtrack-r14/',presentationScript).href:'assets/soundtrack-r14/';
  const cueKeys=new Set(['deep',...Object.keys(presentationFiles)]);
  let activePresentation=null,cuePreloadPending=null;
  function stopPresentationCue(){
    const a=activePresentation;activePresentation=null;if(!a)return;
    try{a.gain.gain.setTargetAtTime(0,ctx.currentTime,.018);a.source.stop(ctx.currentTime+.075);}catch(_){try{a.source.disconnect();a.gain.disconnect();}catch(__){}}
  }
  const menuAliases=new Set(['careerHome','careerRookie','careerPro','careerMaster','quickPrep','trialMenu','trialPocket','elimPrep','elimination','onlineLobby']);
  // Shared sound identity. Never restart a loop when moving between ordinary menu screens.
  function identityTheme(next){return menuAliases.has(next)?'menu':resultFallback[next]?'menuCalm':next;}
  function identityRaceContext(track,kind){return setRaceContext(track,kind==='careerBoss'?'careerBoss':'race');}
  function identityModeTheme(){return 'menu';}
  const sampleCache=new Map(),samplePending=new Map();let sampleGeneration=0,sampleIntent=null,samplePlaying=null;
  const sampleAvailable=()=>typeof root.fetch==='function'&&ctx&&typeof ctx.decodeAudioData==='function'&&typeof ctx.createBufferSource==='function';
  function cacheSample(key,buffer){sampleCache.delete(key);sampleCache.set(key,buffer);
    // At most two decoded music tracks, plus six short cues. The currently playing source owns its own reference.
    const songs=[...sampleCache.keys()].filter(k=>!cueKeys.has(k));while(songs.length>2){let i=songs.findIndex(k=>k!==sampleIntent&&k!==key);if(i<0)i=0;sampleCache.delete(songs.splice(i,1)[0]);}}
  // MUSICHE R2 (22/12/2026): the menu and garage themes chosen by the owner ship as Ogg Opus, which repeats without a fade, and
  // as MP3 for browsers that cannot read it. What a browser declares is not reliable: decode a tiny clip once and trust that.
  const ownThemes=new Set(['menu','garage']);
  const opusClip=[
    'T2dnUwACAAAAAAAAAAAAAAAAAAAAAAIotXIBE09wdXNIZWFkAQE4AYC7AAAAAABPZ2dTAAAAAAAAAAAAAAAAAAABAAAASZW+VAEuT3B1c1RhZ3MGAAAAZmZtcGVnAQAAABQAAABlbmNvZG',
    'VyPUxhdmMgbGlib3B1c09nZ1MABHgMAAAAAAAAAAAAAAIAAABGzvF6BA8PDw8Igz9e48IgaPj92aBTWfALQQGs54r6/uLF+J7IEAAIpeO7Nfl0oELrWdHy3ggLQQAGV75BLlAQ6zjUBGI='].join('');
  let opusReady=null;
  // They weigh three times as much as the others. On a slow phone network they get the time they need, but they give way to a
  // race: the garage theme as soon as a circuit is chosen, both of them when the cars line up on the grid.
  const themeDownloads=new Map();
  function readsOpus(){
    return opusReady??=Promise.resolve().then(()=>ctx.decodeAudioData(Uint8Array.from(root.atob(opusClip),c=>c.charCodeAt(0)).buffer))
      .then(b=>b.length>0,()=>false);
  }
  function themeBuffer(file,signal){
    return root.fetch('assets/soundtrack-r20/'+file,{cache:'force-cache',...(signal?{signal}:{})})
      .then(r=>{if(!r.ok)throw Error('audio HTTP '+r.status);return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b));
  }
  async function loadTheme(key,signal){
    if(presentationFiles[key])return root.fetch(presentationBase+presentationFiles[key],{cache:'force-cache',...(signal?{signal}:{})}).then(r=>{if(!r.ok)throw Error('audio HTTP '+r.status);return r.arrayBuffer();}).then(b=>ctx.decodeAudioData(b));
    const name=sampledFiles[key];
    if(!ownThemes.has(key))return themeBuffer(name+'.mp3?v='+(['deep','careerBoss','careerBossPrep'].includes(key)?'r20a':'r20e'),signal);
    if(await readsOpus())try{return await themeBuffer(name+'.ogg?v=r2',signal);}
      catch(e){if(signal?.aborted)throw e;if(e?.name==='EncodingError')opusReady=Promise.resolve(false);}
    return themeBuffer(name+'.mp3?v=r2',signal);
  }
  function preloadTheme(key,stillNeeded=()=>true){key=identityTheme(key);if(!stillNeeded()||!(sampledFiles[key]||presentationFiles[key])||settings.muted||!sampleAvailable())return Promise.resolve(null);
    if(sampleCache.has(key))return Promise.resolve(sampleCache.get(key));if(samplePending.has(key))return samplePending.get(key);
    // Bounded network + decode work, never gates screen transitions. Retry on later entry.
    if(samplePending.size>=2)return Promise.race([...samplePending.values()]).then(()=>stillNeeded()?preloadTheme(key,stillNeeded):null);
    const controller=typeof root.AbortController==='function'?new root.AbortController():null,heavy=ownThemes.has(key);
    const timeout=controller?setTimeout(()=>controller.abort(),heavy?60000:15000):null;if(heavy&&controller)themeDownloads.set(key,controller);
    const request=loadTheme(key,controller?.signal).then(b=>{cacheSample(key,b);return b;}).catch(()=>null)
      .finally(()=>{if(timeout!==null)clearTimeout(timeout);samplePending.delete(key);if(heavy)themeDownloads.delete(key);});
    samplePending.set(key,request);return request;
  }
  function preloadStartup(){void preloadTheme('menu');void preloadTheme('deep');}
  function preloadCues(){if(cuePreloadPending)return cuePreloadPending;
    cuePreloadPending=(async()=>{for(const key of cueKeys){if(settings.muted)return;await preloadTheme(key);}})().finally(()=>{cuePreloadPending=null;});
    return cuePreloadPending;
  }
  function sampledKey(next){return next==='race'?raceTheme:identityTheme(next);}
  let racePreloadGeneration=0;
  function preloadRace(track,kind,car=''){if(sampleIntent!=='garage')themeDownloads.get('garage')?.abort();raceAudio?.prepare(car);const request=++racePreloadGeneration,key=kind==='careerBoss'&&track==='lab-finale'?'careerBoss':circuitThemes[track]||'breakfast';void preloadTheme(key,()=>request===racePreloadGeneration);void preloadTheme('deep');void preloadCues();}
  function stopSample(){sampleGeneration++;sampleIntent=null;if(!samplePlaying)return;const {source,gain}=samplePlaying;samplePlaying=null;
    try{gain.gain.setTargetAtTime(0,ctx.currentTime,.015);source.stop(ctx.currentTime+.09);}catch(_){try{source.disconnect();gain.disconnect();}catch(__){}}}
  // Useful length of the two themes and their first audible moment, in seconds. A browser that keeps the silent padding of the
  // encoder would leave a small hole at every repeat: there, loop only the useful part.
  const themeLoops=Object.freeze({menu:[53.33333333,.0001],garage:[72.45283333,.0006]});
  function loopWindow(key,buffer){
    const [length,onset]=themeLoops[key]||[];if(!length||buffer.duration-length<.002)return null;
    const data=buffer.getChannelData(0),limit=Math.min(data.length,Math.ceil(buffer.sampleRate*.12));
    let first=0;while(first<limit&&Math.abs(data[first])<.01)first++;
    const start=Math.max(0,first/buffer.sampleRate-onset),end=start+length;
    return end>buffer.duration+.001?null:{start,end:Math.min(end,buffer.duration)};
  }
  function beginSample(key,next,buffer){if(!buffer||!sampleAvailable()||ctx.state!=='running'||settings.muted)return false;
    let source,gain;try{source=ctx.createBufferSource();source.buffer=buffer;source.loop=true;gain=gainNode(0,musicBus);source.connect(gain);source.onended=()=>{source.disconnect();gain.disconnect();};const loop=loopWindow(key,buffer);if(loop){source.loopStart=loop.start;source.loopEnd=loop.end;}source.start(0,loop?.start||0);}catch(_){try{source?.disconnect();gain?.disconnect();}catch(__){}return false;}
    stopMusic();samplePlaying={source,gain,key};sampleIntent=key;mode=key;gain.gain.setTargetAtTime(Object.values(circuitThemes).includes(key)||key==='careerBoss'?.72:1,ctx.currentTime,.035);return true;
  }
  function sampledMusic(next){const key=sampledKey(next),fallback=key==='garage'?'menuCalm':key;
    if(mode===key&&seqTimer!==null&&!sampleIntent&&(!sampleAvailable()||!sampledFiles[key]))return;if(!sampleAvailable()||!sampledFiles[key]||cueKeys.has(key)||ctx.state!=='running'||settings.muted){music(fallback);return;}
    if(sampleIntent===key&&(samplePlaying||seqTimer!==null))return;
    if(sampleCache.has(key)&&beginSample(key,next,sampleCache.get(key)))return;
    // Start the known local procedural soundtrack immediately. Switch only if the request is still current.
    // The two chosen themes have no synthesized twin: wait for the recording in silence, so two melodies never follow each other.
    if(ownThemes.has(key)&&!(mode===fallback&&seqTimer!==null))stopMusic();else music(fallback);
    sampleIntent=key;const generation=++sampleGeneration;
    void preloadTheme(key,()=>generation===sampleGeneration&&sampleIntent===key).then(buffer=>{if(generation!==sampleGeneration||sampleIntent!==key)return;
      if(buffer)beginSample(key,next,buffer);else if(key==='garage')sampledMusic('menuCalm');else music(fallback);});
  }
  function sampledSfx(kind){if(!sampleAvailable()||ctx.state!=='running'||settings.muted)return sfx(kind);
    const key=kind==='count'||kind==='go'?'deep':kind==='careerNeonUnlock'?'careerUnlock':kind;const buffer=sampleCache.get(key);
    if(presentationFiles[key]){
      stopPresentationCue();
      if(!buffer){void preloadTheme(key);return sfx(kind);}
      try{const source=ctx.createBufferSource(),gain=gainNode(presentationGains[key],fxBus);source.buffer=buffer;source.connect(gain);const active={source,gain};activePresentation=active;
        source.onended=()=>{if(activePresentation===active)activePresentation=null;source.disconnect();gain.disconnect();};lastSound=kind;source.start();return true;
      }catch(_){stopPresentationCue();return sfx(kind);}
    }
    if(!cueKeys.has(key)||!buffer)return sfx(kind);
    try{const source=ctx.createBufferSource();source.buffer=buffer;source.connect(fxBus);source.onended=()=>source.disconnect();lastSound=kind;
      if(key==='deep')source.start(0,kind==='go'?3:0,kind==='go'?.54:.22);else source.start();return true;}catch(_){return sfx(kind);}}

  function cueDuration(kind){return ({victoryJingle:4.49,podiumJingle:2.93,defeatJingle:2.98,record:.51,careerUnlock:4.11,careerNeonUnlock:4.11,finish:.72}[kind]||.6);}
  let rewardSource=null,rewardCueGen=0;const rewardCueBuffers=new Map(),rewardCuePending=new Map();
  function preloadRewardCue(tier){if(!ctx||settings.muted)return Promise.resolve(null);if(rewardCueBuffers.has(tier))return Promise.resolve(rewardCueBuffers.get(tier));if(rewardCuePending.has(tier))return rewardCuePending.get(tier);const task=fetch(window.TTRRewardArt.url(tier+'.mp3'),{cache:'force-cache'}).then(r=>r.ok?r.arrayBuffer():null).then(b=>b?ctx.decodeAudioData(b):null).then(b=>{if(b)rewardCueBuffers.set(tier,b);return b;}).catch(()=>null).finally(()=>rewardCuePending.delete(tier));rewardCuePending.set(tier,task);return task;}
  function preloadRewardCues(){if(!ctx||settings.muted)return;void Promise.all(['common','rare','epic','legendary'].map(preloadRewardCue));}

  function stopRewardCue(){rewardCueGen++;if(rewardSource){try{rewardSource.stop();}catch{}rewardSource=null;}}
  async function playRewardCue(tier,alive=()=>true){stopRewardCue();const g=rewardCueGen;if(!['common','rare','epic','legendary'].includes(tier)||!ctx||ctx.state!=='running'||settings.muted)return false;try{const buffer=await preloadRewardCue(tier);if(!buffer)return false;if(g!==rewardCueGen||!alive()||settings.muted||ctx.state!=='running')return false;const s=ctx.createBufferSource(),gain=ctx.createGain();s.buffer=buffer;gain.gain.value=.70;s.connect(gain);gain.connect(fxBus);rewardSource=s;s.onended=()=>{if(rewardSource===s)rewardSource=null;s.disconnect();gain.disconnect();};s.start();return true;}catch{return false;}}
  root.TTRSound={playRewardCue,stopRewardCue,preloadRewardCues,fadeMusic,cueDuration,stopPresentationCue,unlock,initialize,music:sampledMusic,stopMusic,suspend,sfx:sampledSfx,preloadTheme,preloadStartup,preloadCues,preloadRace,preloadEngines,playEliminationJingle,introEngines,syncEngine,syncRivals,setMuted,setVolume,status,setRaceContext:identityRaceContext,modeTheme:identityModeTheme,getSettings:()=>({...settings})};
})(window);
