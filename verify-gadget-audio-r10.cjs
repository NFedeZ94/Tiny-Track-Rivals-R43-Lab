'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),test=require('node:test');
const cues=['turbo','oil','shieldOn','shieldBreak','claw','clawFail'];
for(const base of ['site/js','site/lab-r22d/js']){
 const read=n=>fs.readFileSync(base+'/'+n,'utf8');
 test(base+' WebAudio public sfx generates distinct recipes; mute suppresses all',async()=>{
  const osc=[];
  function param(){return {value:0,log:[],setValueAtTime(...a){this.log.push(a)},exponentialRampToValueAtTime(...a){this.log.push(a)},linearRampToValueAtTime(...a){this.log.push(a)},setTargetAtTime(){}}}
  const node=()=>({connect(){},disconnect(){},gain:param(),frequency:param(),Q:param(),threshold:param(),knee:param(),ratio:param(),attack:param(),release:param()});
  class AudioContext {state='running';currentTime=1;destination=node();resume(){return Promise.resolve()};createGain(){return node()};createDynamicsCompressor(){return node()};createAnalyser(){return node()};createBiquadFilter(){return node()};createOscillator(){const n=node();n.start=t=>n.startAt=t;n.stop=t=>n.stopAt=t;osc.push(n);return n}}
  const ctx=vm.createContext({window:{AudioContext},localStorage:{getItem:()=>null,setItem(){}}});vm.runInContext(read('05-audio.js'),ctx);
  const snd=ctx.window.TTRSound;A.equal(await snd.unlock(),true);
  const shapes=cues.map(cue=>{osc.length=0;A.equal(snd.sfx(cue),true);A.ok(osc.length>=2);return JSON.stringify(osc.map(o=>[o.type,o.frequency.log,o.startAt,o.stopAt]));});
  A.equal(new Set(shapes).size,cues.length);snd.setMuted(true);osc.length=0;for(const c of cues)A.equal(snd.sfx(c),false);A.equal(osc.length,0);
 });
 test(base+' actual offline powerup API emits shield activation, one real break, no expiry/reset and distinct attack outcomes',()=>{
  const ctx=vm.createContext({window:{}});vm.runInContext(read('07b-race-powerups-logic.js'),ctx);const P=ctx.window.TTRRacePowerups;
  const player={id:0,x:0,y:0,a:0},opponent={id:1,x:80,y:0,a:0};
  const race={player,cars:[player,opponent],mode:'race',time:10,shieldV1:true,clawChargesV1:true,oils:[]};let target=null;
  const calls=[],SND={sfx:k=>calls.push(k)};const api=P.create({getRace:()=>race,getOnlineSession:()=>null,SND,clawTarget:()=>target,props:[],distance:()=>80});
  const use=item=>{player.item=item;player.claw=0;player.clawCharges=3;api.useItem(player)};
  use('shield');A.deepEqual(calls,['shieldOn']);A.equal(P.shieldBlock(race,player,SND),true);A.equal(P.shieldBlock(race,player,SND),false);
  use('shield');P.shieldStep(race,5);A.equal(player.shield,0);use('shield');P.shieldReset(race,player);A.equal(player.shield,0);
  use('turbo');use('oil');use('claw');target=opponent;use('claw');opponent.shield=4;use('claw');
  A.deepEqual(calls,['shieldOn','shieldBreak','shieldOn','shieldOn','turbo','oil','clawFail','claw','clawFail']);
 });
 test(base+' online actual action_ack dispatch deduplicates matched ACK, excludes rejects and separates claw outcomes',()=>{
  const s=read('06-game-legacy.js');const h=s.split('\n').find(l=>l.trim().startsWith("if(d.type==='action_ack')"));
  const events=[];const ctx=vm.createContext({SND:{sfx:k=>events.push(k)},onlineTrace(){}});
  vm.runInContext("let onlineItemPending=null;function pending(id){onlineItemPending={id}};function receive(d){"+h+"}",ctx);
  let id=0;const actual=(item,ok=true,reason='used',extra={})=>{id++;ctx.pending(id);const d={type:'action_ack',item,id,ok,reason,...extra};ctx.receive(d);ctx.receive(d);};
  actual('turbo');actual('oil');actual('shield');actual('claw');actual('claw',true,'no_target',{clawUsed:true});actual('claw',true,'shield_blocked',{clawUsed:true,shieldBlocked:true});actual('claw',false,'claw_active');actual('oil',false,'rate_limit');actual('turbo',false,'item_changed');
  A.deepEqual(events,['turbo','oil','shieldOn','claw','clawFail','clawFail']);
  const snapshot=s.split('\n').find(l=>l.includes("c===race.player&&prior&&race.countdown<=0"));
  A.ok(!snapshot.includes("sfx('turbo')")&&!snapshot.includes("sfx('oil')"));
  A.ok(s.includes("if(c===race.player)SND.sfx('shieldBreak')"));
 });
 test(base+' original turquoise matches intro and legacy 2D; custom cosmetic selection remains',()=>{
  A.ok(read('31-r17-intro.js').includes("'#21cfff','#c8faff'"));A.ok(read('04-assets.js').includes("turboColor(car,'#21cfffce')"));
  A.ok(read('04-assets.js').includes('effect.color:effect.secondary'));A.ok(read('03-vehicle-art.js').includes("'#21cfff'"));
 });
}
test('native 3D original blue and cyan, selected trail custom colors preserved',()=>{
 const s=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8');A.ok(s.includes('outer=hex(custom,"#21cfff"),inner=hex(effect?.secondary,custom?outer:"#c8faff")'));
});
