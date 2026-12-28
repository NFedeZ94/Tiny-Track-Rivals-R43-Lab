'use strict';
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict'),test=require('node:test');
const src=f=>fs.readFileSync(f,'utf8');
for(const base of ['site/','site/lab-r22d/']){
 function effects(pageless=false){const window={TTR_PAGELESS:pageless};vm.runInNewContext(src(base+'js/06c-game-effects-visuals.js'),{window});return window.TTRGameEffectsVisuals;}
 test(base+' contact strength, per-pair coalescing, proximity, expiry and immutable simulation',()=>{
  const E=effects(),cars=[{id:0,x:100,y:100},{id:1,x:140,y:100},{id:2,x:1500,y:100},{id:3,x:1540,y:100}],race={cars,player:cars[0],time:1,countdown:0},sounds=[],SND={sfx:k=>sounds.push(k)},hit=(a,b,d)=>({a,b,deltaA:d,deltaB:d*.5,impulse:d*20});
  const before=JSON.stringify(race);
  A.equal(E.observeContacts(race,[hit(0,1,6)],SND),false);
  A.equal(E.observeContacts(race,[hit(0,1,25)],SND),true);
  A.deepEqual(sounds,['impactLight']);A.equal(E.impactList(race).length,1);A.equal(E.impactList(race)[0].hard,false);
  A.equal(JSON.stringify(race),before);
  A.equal(E.observeContacts(race,[hit(0,1,25)],SND,1.05),false);
  A.equal(E.impactList(race,1.05).length,1);
  // A hard contact can replace a recent light contact, but does not spam audio.
  A.equal(E.observeContacts(race,[hit(0,1,85)],SND,1.1),false);
  A.equal(E.impactList(race,1.1).at(-1).hard,true);
  A.equal(E.observeContacts(race,[hit(2,3,95)],SND,1.2),false);
  A.equal(E.observeContacts(race,[hit(0,1,110)],SND,1.4),true);
  A.deepEqual(sounds,['impactLight','impactHard']);A.equal(E.impactList(race,1.8).length,0);
  A.equal(E.observeContacts(race,[{...hit(0,1,90),time:1.0}],SND,2),false);
  race.countdown=2;A.equal(E.observeContacts(race,[hit(0,1,90)],SND,3),false);
  A.equal(effects(true).observeContacts({...race,countdown:0},[hit(0,1,90)],SND),false);
 });
 test(base+' 3 light rays vs 7 strong rays, no lingering graphics',()=>{
  const E=effects(),counts=[],ctx={save(){},restore(){},translate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){counts.push(this.strokeStyle)}};
  E.drawContact(ctx,{x:10,y:15,time:1,ttl:.2,hard:false},1.06,(x,a,b)=>Math.max(a,Math.min(x,b)));
  A.equal(counts.length,3);A.equal(counts[0],'#e6f4ff');
  E.drawContact(ctx,{x:10,y:15,time:1,ttl:.36,hard:true},1.06,(x,a,b)=>Math.max(a,Math.min(x,b)));
  A.equal(counts.length,10);A.equal(counts.at(-1),'#ffcf6a');
 });
 test(base+' no visual timers or bars; natural end sound and claw charge retained',()=>{
  const nodes=new Map();
  function node(){return {textContent:'',dataset:{},attrs:{},classList:{toggle(){}},querySelector(){return this},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},innerHTML:''};}
  const document={getElementById(id){if(!nodes.has(id)){const e=node();e.parentElement=e;nodes.set(id,e);}return nodes.get(id)}};
  const window={TTRI18N:{getLang:()=> 'it',t:k=>k}};
  vm.runInNewContext(src(base+'js/06i-game-hud-visuals.js'),{window,document});
  const H=window.TTRHudVisuals, race={},sounds=[],g={race,active:true,time:0,boost:0,shield:0,SND:{sfx:k=>sounds.push(k)}},typeNames={claw:'PINZA',turbo:'TURBO',oil:'OLIO',shield:'SCUDO'};
  const show=(extra={})=>{Object.assign(g,extra);H.render({position:1,lap:1,time:'0:00',item:'claw',clawCharges:2,typeNames,shield:g.shield,shieldBroken:g.shieldBroken,gadget:g});const el=document.getElementById('use');A.equal(el.dataset.shield,undefined);A.doesNotMatch(el.innerHTML,/gadget-feedback|gadget-chip/);A.match(el.innerHTML,/>2<\/b>/);};
  show({boost:1.5,shield:4});show({time:1.4,boost:.1,shield:2.6});show({time:1.5,boost:0,shield:2.5});A.deepEqual(sounds,['turboEnd']);
  show({time:2,shield:0,shieldBroken:true});A.deepEqual(sounds,['turboEnd']);
  show({time:3,shield:4,shieldBroken:false});show({time:6.95,shield:.05});show({time:7,shield:0});A.deepEqual(sounds,['turboEnd','shieldEnd']);
  show({active:false,time:8});A.deepEqual(sounds,['turboEnd','shieldEnd']);
  A.doesNotMatch(src(base+'css/00-core.css'),/gadget-feedback|gadget-chip|#use\[data-shield\]::after/);
 });
}
test('native contact effect uses bounded 56-instance pool with no visible draws after expiration',()=>{
 const s=src('site/assets/palco3d/palco3d.js');A.match(s,/impactMesh=r\(new ht\(1,1,1\).*56,\{renderOrder:5,visible:false\}/);A.match(s,/impactMesh.visible=count>0/);A.match(s,/impactMesh.visible=false;impactMesh.usati=0;Om\(impactMesh\)/);A.match(s,/t.impactVisuals=o.impactVisuals\?\?\(window.TTRGameEffectsVisuals\?\.impactList\(o\)/);A.match(src('site/lab-r22d/js/06-game-legacy.js'),/q.view.impactClock=race.time;q.view.impactVisuals=window.TTRGameEffectsVisuals.impactList\(race\)/);
});
