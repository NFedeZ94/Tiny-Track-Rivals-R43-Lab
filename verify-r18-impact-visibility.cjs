'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
for(const base of ['site/js/','site/lab-r22d/js/'])test(base+' 2D impact hides car/model/shield, then restores despite stale impact flag',()=>{
 const src=fs.readFileSync(base+'06f-game-vehicle-visuals.js','utf8'),start=src.indexOf('function carSprite('),end=src.indexOf('\n',start);
 let drawn=0,shield=0;
 const ctx=vm.createContext({window:{TTRAssets:{drawVehicle:()=>{drawn++;return true}},TTRVehicleArt:{draw:()=>{throw Error('fallback should not run')}}},drawShieldBubble2D:()=>shield++});
 vm.runInContext(src.slice(start,end)+';this.sprite=carSprite;',ctx);
 ctx.sprite({}, {tableFalling:1,tableFallImpact:false},0);assert.equal(drawn,1);
 ctx.sprite({}, {tableFalling:.60,tableFallImpact:true},0);assert.equal(drawn,1);assert.equal(shield,1);
 ctx.sprite({}, {tableFalling:0,tableFallImpact:true},0);assert.equal(drawn,2);assert.equal(shield,2);
 const effects=fs.readFileSync(base+'06c-game-effects-visuals.js','utf8');const fall=effects.slice(effects.indexOf("if(e.kind==='fallCloud'){"),effects.indexOf("if(e.kind==='poof')"));
 assert(fall.includes('i<10'));assert(fall.includes('ctx.createRadialGradient'));assert(fall.includes('Math.pow(life,.34)'));
});
test('native impact disappears car and marker only during active timed fall; cloud survives recovery wait',()=>{
 const s=fs.readFileSync('site/assets/palco3d/palco3d.js','utf8'),start=s.indexOf('function ttrR18FallImpact('),end=s.indexOf('function ttrR16FallState(',start);
 const ctx=vm.createContext({Math});vm.runInContext(s.slice(start,end)+';this.impact=ttrR18FallImpact;this.burst=ttrR16FallBurst;',ctx);
 assert.equal(ctx.impact({kind:'table',left:.64,p:.98}),false);assert.equal(ctx.impact({kind:'table',left:.63,p:1}),true);assert.equal(ctx.impact(null),false);assert.equal(ctx.impact({kind:'bridge',left:.01,p:1}),false);
 const p=[];ctx.burst({nuvola:(...a)=>p.push(a)},1,2,3);
 assert.equal(p.length,9);assert(p.every(v=>v[6]*(1-v[8])>.63));assert(p.some(v=>v[5]>.6));assert(p.every(v=>v[8]===.16));
 assert(s.includes('if(ttrR18FallImpact(q)){car.visible=false'));assert(s.includes('!ttrR18FallImpact(be.r16Fall)'));assert(s.includes('ghost.visible=fall.p<.82'));assert(s.includes('visible=!ve.via&&!(ve.grazia>0'));
});
