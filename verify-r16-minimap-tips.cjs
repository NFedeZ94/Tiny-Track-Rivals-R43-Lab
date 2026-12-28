'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),test=require('node:test');
const tracks=['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale'],langs=['it','en','es','fr','de','pt'];
const read=p=>fs.readFileSync(p,'utf8');
test('all 12 current 3D track guides have two short localized actual-route tips; mirror matches',()=>{
 let values=[];
 for(const prefix of ['', 'lab-r22d/']){
  const s=read('site/'+prefix+'js/06-game-legacy.js'),a=s.indexOf('const TTRTrackTips=Object.freeze('),b=s.indexOf('const TTRHazardTipTitle',a),g=vm.createContext({});
  vm.runInContext(s.slice(a,b)+';this.tips=TTRTrackTips;',g);const tips=g.tips;
  assert.deepEqual(Object.keys(tips),tracks);
  for(const id of tracks)for(const lang of langs){const r=tips[id][lang];assert.equal(r.length,2,id+' '+lang);for(const t of r)assert(typeof t==='string'&&t.length>=10&&t.length<145);}
  assert(tips['laundry-slide'].it[0].includes('asse da stiro'));
  assert(tips['bagno-sprint'].it[0].includes('schiuma'));
  assert(tips['sofa-loop'].it[0].includes('telecomando'));
  assert(tips['colazione-turbo'].it[1].includes('coltello'));
  assert(s.includes("['turbo','oil','claw','shield'].entries()"));
  assert(s.includes("k==='shield'&&!shieldAvailable"));
  assert(s.includes('Base.trackPoint(Base.shortcutFrom),...Base.shortcutSamples,Base.trackPoint(Base.shortcutTo)'));
  assert(s.includes('B.point(B.entry),B.entryPocket,B.exitPocket,B.outlet'));
  assert(s.includes('phases.slice(0,count).map(point)'));assert(s.includes('loading?{...data,thumbnail}:{points:data.points,thumbnail,sterile:true}'));assert(!s.includes('TTRSelectionKey('));
  values.push(JSON.stringify(tips));
 }
 assert.equal(values[0],values[1]);
});
test('neutral preview canvas uses true proportional world scale, distinct gold pickup and cyan dynamic shortcut',()=>{
 for(const prefix of ['', 'lab-r22d/']){
  const s=read('site/'+prefix+'js/06h-game-minimap-visuals.js');
  assert(s.includes("pickup:'#ffce4d'"));assert(s.includes("shortcut:'#46f5e2'"));
  assert(s.includes('ctx.scale(k,k)'));assert(s.includes('if(sterile){ctx.restore();return;}'));assert(s.includes('path(pocketPath.length>1?pocketPath:pockets)'));
  assert(s.includes('ctx.setLineDash([6*u,5*u])'));assert(s.includes("ctx.fillStyle='#18232f'"));
 }
});
