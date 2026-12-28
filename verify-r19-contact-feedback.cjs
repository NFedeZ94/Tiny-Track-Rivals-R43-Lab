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
 test(base+' concurrent power-up timers use actual remaining time; break differs from expiry; third claw charge stays visible',()=>{
  const nodes=new Map();
  function node(){const children=[];return {textContent:'',dataset:{},attrs:{},children,style:{setProperty(k,v){this[k]=v}},classList:{toggle(){}},querySelector(q){return q==='.gadget-feedback'?this.children.find(e=>e.className===q.slice(1))||null:this;},get childElementCount(){return children.length;},append(el){children.push(el)},replaceChildren(...e){children.splice(0,children.length,...e)},setAttribute(k,v){this.attrs[k]=v},getAttribute(k){return this.attrs[k]},set innerHTML(x){this.html=x;children.length=0},get innerHTML(){return this.html||''}};}
  const document={createElement:node,getElementById(id){if(!nodes.has(id)){const e=node();e.parentElement=e;nodes.set(id,e);}return nodes.get(id)}};
  const window={TTRI18N:{getLang:()=> 'it',t:k=>k}};
  vm.runInNewContext(src(base+'js/06i-game-hud-visuals.js'),{window,document});
  const H=window.TTRHudVisuals, race={},sounds=[],g={race,active:true,time:0,boost:0,shield:0,claw:0,oilUses:0,SND:{sfx:k=>sounds.push(k)}},typeNames={claw:'PINZA',turbo:'TURBO',oil:'OLIO',shield:'SCUDO'};
  const show=(extra={})=>{Object.assign(g,extra);H.render({position:1,lap:1,time:'0:00',item:'claw',clawCharges:2,typeNames,shield:g.shield,shieldBroken:g.shieldBroken,gadget:g});const el=document.getElementById('use').querySelector('.gadget-feedback');return el?.hidden?[]:el?.children.map(x=>[x.textContent,x.style['--remaining']])||[]};
  A.deepEqual(show({boost:1.5,shield:4}),[['TURBO 1.5s','100%'],['SCUDO 4s','100%']]);
  A.deepEqual(show({time:.8,boost:.7,shield:3.2}),[['TURBO 0.7s','50%'],['SCUDO 3.2s','80%']]);
  A.deepEqual(show({time:1.95,boost:.1,shield:2.05}),[['TURBO 0.1s','10%'],['SCUDO 2.1s','60%']]);
  A.deepEqual(show({time:2.1,boost:0,shield:0,shieldBroken:true}),[['PARATO','0%'],['TURBO FINE','0%']]);
  A.deepEqual(sounds,['turboEnd']);
  A.deepEqual(show({time:2.9,shieldBroken:false,oilUses:1,shot:{hit:false}}),[['PINZA','0%'],['OLIO RILASCIATO','0%']]);
  A.match(document.getElementById('use').innerHTML,/>2<\/b>/);
  A.deepEqual(show({time:3.6,shot:null}),[]);
  A.deepEqual(show({time:4,shield:4}),[['SCUDO 4s','100%']]);
  show({time:7.95,shield:.05});A.deepEqual(show({time:8,shield:0}),[['SCUDO FINE','0%']]);A.deepEqual(sounds,['turboEnd','shieldEnd']);
  A.deepEqual(show({time:8.1,active:false}),[]);
 });
}
test('native contact effect uses bounded 56-instance pool with no visible draws after expiration',()=>{
 const s=src('site/assets/palco3d/palco3d.js');A.match(s,/impactMesh=r\(new ht\(1,1,1\).*56,\{renderOrder:5,visible:false\}/);A.match(s,/impactMesh.visible=count>0/);A.match(s,/impactMesh.visible=false;impactMesh.usati=0;Om\(impactMesh\)/);A.match(s,/t.impactVisuals=o.impactVisuals\?\?\(window.TTRGameEffectsVisuals\?\.impactList\(o\)/);A.match(src('site/lab-r22d/js/06-game-legacy.js'),/q.view.impactClock=race.time;q.view.impactVisuals=window.TTRGameEffectsVisuals.impactList\(race\)/);
});
