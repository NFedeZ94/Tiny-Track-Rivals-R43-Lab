'use strict';
const A=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const C=require('./site/js/32-r24-core.js'),K=require('./site/js/01-core.js');
test('all eleven tutorial stages need the expected real input/event, preserve progress across retry',()=>{
 const s=C.newTutorial();
 const ev=e=>C.event(s,e),id=()=>C.lessons[s.index]?.id;
 A.equal(id(),'steer');A.equal(ev({type:'drive',steer:1}),false);A.equal(ev({type:'drive',steer:-1}),true);
 A.equal(id(),'reverse');ev({type:'drive',speed:100});ev({type:'drive',speed:95,brake:true});A.equal(ev({type:'drive',speed:-6,brake:true}),true);
 A.equal(id(),'curve');for(let i=0;i<20&&id()==='curve';i++)ev({type:'drive',phase:.1+i*.004,speed:120});A.equal(id(),'surface');
 A.equal(ev({type:'read'}),true);
 for(const item of ['turbo','oil','claw','shield']){
  A.equal(id(),item);A.equal(C.forcedItem(s),item);A.equal(ev({type:'item',item,success:false}),false);A.equal(ev({type:'item',item,success:true}),true);
 }
 A.equal(id(),'shortcut');A.equal(ev({type:'drive',phase:.5,speed:140}),false);C.newRace(s);A.equal(id(),'shortcut');A.equal(ev({type:'shortcutExit'}),true);
 A.equal(id(),'limits');ev({type:'read'});A.equal(id(),'lap');A.equal(ev({type:'lap',lap:1}),false);A.equal(ev({type:'lap',lap:2}),true);A.equal(s.complete,true);A.equal(s.passed.length,11);A.equal(s.skipped.length,0);
 const skipped=C.newTutorial();while(!skipped.complete)C.advance(skipped,false);A.equal(skipped.skipped.length,11);
});
test('3D tutorial uses identical Colazione shortcut geometry, open from first lap, not for ordinary/certified races',()=>{
 const sandbox={window:{TTRCore:K}};for(const f of ['70a-cordoli-colazione.js','70-regole-3d.js'])vm.runInNewContext(fs.readFileSync('site/js/'+f,'utf8'),sandbox);
 const R=sandbox.window.TTRRegole3D;const make=()=>{const race={trackId:'colazione-turbo',time:0,cars:[]},props=[];race.regole3d=R.crea(race,props);return race;};
 const ordinary=make(),tutorial=make();A.ok(ordinary.regole3d.cancello.some(o=>o.solid));A.equal(ordinary.regole3d.aperto,false);
 tutorial.tutorial=C.newTutorial();R.apriCarriera(tutorial);
 A.equal(tutorial.regole3d.aperto,true);A.ok(tutorial.regole3d.cancello.every(o=>!o.solid&&o.pocketed));A.ok(ordinary.regole3d.cancello.some(o=>o.solid));
 const B=K.breakfastBridge,at=t=>K.shortcutPoint(t);
 const c={...at(.01),a:B.angle,speed:180,jump:0};
 A.equal(R.ponte.breakfastEntry(c,at(-.01)),true);
 Object.assign(c,at(B.lip+.002),{onBridge:true,breakfastRampStage:'ascent'});A.equal(R.ponte.breakfastBridgeEvent(c,at(B.lip-.002)),'launch');
 Object.assign(c,at(B.deckStart+.01),{bridgeTakeoff:true,jump:0});A.equal(R.ponte.breakfastBridgeEvent(c,at(B.deckStart-.001)),'land');
 Object.assign(c,at(.99),{bridgeTakeoff:false,breakfastRampStage:'deck'});A.equal(R.ponte.breakfastBridgeEvent(c,at(.98)),'exit');
});
test('actual root module scope and camera sequencing, normal 2D fallback, training results excluded',()=>{
 const src=fs.readFileSync('site/js/06-game-legacy.js','utf8');
 A.ok(!src.includes('&&(!r28Cup||r28Cup.scene3d===true)&&!r24Training'));
 A.ok(src.includes("if(r24Training&&mode==='race'&&isBreakfast()){race.tutorial=r24Training;"));
 A.ok(src.includes('if(race.regole3d)window.TTRRegole3D.apriCarriera(race);'));
 A.ok(src.includes('(!race.tutorial||race.palco3d)){race.cameraIntro=PALCO_INTRO'));
 A.ok(src.includes("if(fail&&race.scene3d){"));A.ok(src.includes("ttrPaintAuthoredFallback(race);loadPalcoFallbackArt(race);return false;"));
 A.ok(src.includes("if(race.tutorial&&c===race.player)r24Emit({type:'shortcutExit'})"));
 A.ok(src.includes("race.drivingV2=!!race.regole3d"));
 A.ok(src.includes('r.tutorial||r.runtimeFault'));
 const power=fs.readFileSync('site/js/07b-race-powerups-logic.js','utf8'),ctx={window:{}};vm.runInNewContext(power,ctx);
 for(const [scene,expected] of [[{},1.20],[null,1.05]]){
  const c={item:'turbo'},race={mode:'race',player:c,tutorial:{},regole3d:scene};
  ctx.window.TTRRacePowerups.create({getRace:()=>race,getOnlineSession:()=>null,SND:{sfx(){}}}).useItem(c);A.equal(c.boost,expected);
 }
});
test('live tutorial pickup and activation paths consume three attempts, require physical pass, and grant the real shield',()=>{
 const source=fs.readFileSync('site/js/06-game-legacy.js','utf8');
 const extract=(start,end)=>source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));
 const s=C.newTutorial();while(C.lessons[s.index].id!=='turbo')C.advance(s,false);
 const player={id:0,x:0,y:0,a:0,speed:160,jump:0,lapsCompleted:0},target={id:1,x:92,y:0};
 const race={player,cars:[player,target],mode:'race',time:0,tutorial:s,regole3d:{},powerBalanceV1:true,turboSpintaV1:true,clawRangeV2:true,clawPassV1:true,clawPassV2:true,clawChargesV1:true,shieldV1:true,multiPickupV1:true,oils:[],pickups:[{x:0,y:0,r:16.5,cool:0}]};
 const sounds=[],drawn=[],SND={sfx:k=>sounds.push(k)};
 const ctx={race,SND,window:{TTRR24Core:C,TTRR24UI:{drawTutorial:x=>drawn.push(C.lessons[x.index]?.id)},TTRCore:K},isDesk:()=>false,isBath:()=>false,isBreakfast:()=>true};
 for(const f of ['07b-race-powerups-logic.js','09c-race-pickup-logic.js'])vm.runInNewContext(fs.readFileSync('site/js/'+f,'utf8'),ctx);
 let rival=null;ctx.ttrRacePowerups=ctx.window.TTRRacePowerups.create({getRace:()=>race,getOnlineSession:()=>null,SND,clawTarget:()=>rival,props:[],distance:(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)});
 const pickups=ctx.window.TTRRacePickups.create({getRace:()=>race,getOnlineSession:()=>null,circleRotatedRect:(p,c,r)=>Math.hypot(p.x-c.x,p.y-c.y)<=r,pickupType:()=>{throw Error('forced item must win')},K,SND});
 vm.runInNewContext(extract('function useItem(c){','// RC3 (offline)')+extract('function r24Emit(e){','function r24After()'),ctx);
 const collect=()=>{race.pickups[0].cool=0;pickups.collect(player);};
 collect();A.equal(player.item,'turbo');ctx.useItem(player);A.equal(player.boost,1.50);A.equal(C.lessons[s.index].id,'oil');
 collect();A.equal(player.item,'oil');ctx.useItem(player);A.equal(race.oils.length,1);A.equal(C.lessons[s.index].id,'claw');
 collect();A.equal(player.item,'claw');A.equal(player.clawCharges,3);
 for(let i=2;i>=0;i--){const attempt=ctx.useItem(player);A.equal(attempt.clawUsed,true);A.equal(attempt.clawEngaged,false);A.equal(player.clawCharges,i);A.equal(C.lessons[s.index].id,'claw');}
 A.equal(player.item,null);collect();A.equal(player.clawCharges,3);rival=target;
 const hit=ctx.useItem(player);A.equal(hit.clawEngaged,true);A.equal(player.clawCharges,2);A.equal(C.lessons[s.index].id,'claw','attachment alone does not pass');
 // The modern physical overtake emits completion only on its engine-confirmed "passed" outcome.
 const release=source.match(/if\(!result\.connected\)\{c\.claw=0;c\.clawTarget=null;if\(result\.reason==='passed'&&race\.tutorial&&c===race\.player\)r24Emit\(\{type:'item',item:'claw',success:true\}\);\}/);
 A.ok(release);ctx.c=player;ctx.result={connected:false,reason:'blocked'};vm.runInNewContext(release[0],ctx);A.equal(C.lessons[s.index].id,'claw');
 ctx.result={connected:false,reason:'passed'};vm.runInNewContext(release[0],ctx);A.equal(C.lessons[s.index].id,'shield');A.equal(player.item,null);
 collect();A.equal(player.item,'shield');A.equal(player.shield,undefined);ctx.useItem(player);A.equal(player.shield,4);A.equal(player.item,null);A.equal(C.lessons[s.index].id,'shortcut');A.ok(sounds.includes('shieldOn'));
 A.equal(ctx.window.TTRRacePowerups.shieldBlock(race,player,SND),true);A.equal(player.shield,0);A.ok(sounds.includes('shieldBreak'));
 A.deepEqual(drawn,['oil','claw','shield','shortcut']);
 A.ok(source.includes("bindTap('use',()=>race&&useItem(race.player))"));
});
test('all supported locales teach shield and three claw attempts',()=>{
 const ctx={};vm.runInNewContext(fs.readFileSync('site/js/02-i18n.js','utf8'),ctx);
 const I=ctx.TTRI18N;for(const lang of I.languages){
  I.setLang(lang);for(const id of ['shield','claw']){const raw=C.lessons.find(x=>x.id===id),localized=I.lesson(raw);A.ok(localized.title&&localized.copy);if(lang!=='it')A.notEqual(localized.copy,raw.copy);}
 }
});
