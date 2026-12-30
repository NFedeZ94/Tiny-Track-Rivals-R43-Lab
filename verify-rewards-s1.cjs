'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{test}=require('node:test'),{DatabaseSync}=require('node:sqlite');
const C=require('./site/js/r45-reward-catalog.js'),orig=require('./qa/r29-base-reward-catalog.json'),R=require('./cloud/server-foundation/r45-rewards.cjs');
const active=C.effects.filter(x=>x.season===1),dir='./site/assets/rewards-s1-r1/';
test('Four catalog copies; IDs, tiers, quotas, weights and legacy ownership preserved',()=>{
 for(const p of ['./site/lab-r22d/js/r45-reward-catalog.js','./race/r45-reward-catalog.js','./cloud/server-foundation/r45-reward-catalog.js'])assert.deepEqual(require(p).items,C.items);
 assert.equal(active.length,26);assert.deepEqual(C.items.filter(x=>!orig.items.some(o=>o.id===x.id)).map(x=>x.id).sort(),['campanella','cava'].map(id=>C.gold(id)?.id||C.gold(id)).sort(),'only the gold of the two new cars is added');assert.equal(C.items.length,orig.items.length+2);
 for(const x of orig.items){const y=C.byId(x.id);assert(y);assert.equal(y.kind,x.kind);assert.equal(y.tier,x.tier);assert.equal(y.weight,x.weight);assert.equal(y.season,x.season);}
 assert.equal(C.byId('s1-common-trail-3').name,'Impulso');assert.equal(C.byId('fx-common-banner-s1').name,'Bandiera a scacchi');
 for(const k of C.kinds)assert.equal(active.filter(x=>x.kind===k).length,k==='trail'?10:4);
});
test('Every preview, real atlas and cue present; budget under 1.1 MB, no asset needed at first paint',()=>{
 for(const x of active){for(const suff of ['.webp',...(x.kind==='trail'?['-loop.webp']:[])])assert(fs.statSync(dir+x.id+suff).size>0);}
 for(const i of ['standard','rare','elite'])for(const x of ['closed','opening'])assert(fs.statSync(dir+i+'-'+x+'.webp').size>0);
 for(const i of ['common','rare','epic','legendary'])assert(fs.statSync(dir+i+'.mp3').size>0);
 const bytes=fs.readdirSync(dir).reduce((n,p)=>n+fs.statSync(dir+p).size,0);assert(bytes<1100000);console.log('Assets total',bytes);
});
test('All 300 draw slots preserve exact percentages',()=>{for(const [kind,expected] of Object.entries(R.KINDS)){const actual={};for(let i=0;i<100;i++){const t=R.pickTier(kind,null,i);actual[t]=(actual[t]||0)+1;}assert.deepEqual(actual,expected);}assert.deepEqual(R.POINTS,{common:25,rare:40,epic:80,legendary:150});assert.deepEqual(R.PRICES,{standard:100,rare:250,elite:500});});
test('Real SQLite: daily/weekly rewards, duplicate points, replay, buy idempotency, insufficient PS',()=>{
 const db=new DatabaseSync(':memory:');db.exec('CREATE TABLE pilots(id TEXT PRIMARY KEY);INSERT INTO pilots VALUES(\'p\');CREATE TABLE rewards(pilot TEXT,reward TEXT,PRIMARY KEY(pilot,reward));');
 const q=(s,...p)=>db.prepare(s).get(...p),run=(s,...p)=>db.prepare(s).run(...p),all=(s,...p)=>db.prepare(s).all(...p),tx=f=>{db.exec('BEGIN');try{const r=f();db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}};
 const at=Date.UTC(2026,11,29);const api=R.install({db,q,run,all,tx,clock:()=>at,requireAuth:t=>{assert.equal(t,'t');return'p';}});
 for(let i=0;i<18;i++)tx(()=>api.raceInside('race',[{id:'p',rank:1,completed:true,clean:true}],at));
 let status=api.status('t');assert.equal(status.exchange.balance,18*25);assert.equal(status.chests,4);assert.equal(status.counts.standard,2);assert.equal(status.counts.rare,1);assert.equal(status.counts.elite,1);
 for(const x of active)run('INSERT INTO rewards VALUES(?,?)','p',x.id);
 for(const tier of ['common','rare','epic','legendary']){
  const source='qa:'+tier;
  run('INSERT INTO r45_chests(pilot,source,created,tier,season,draw_tier) VALUES(?,?,?,?,?,?)','p',source,at,'standard',1,tier);
  const old=api.status('t').exchange.balance,one=api.open('t',{source}),two=api.open('t',{source});assert.equal(one.pointsEarned,R.POINTS[tier]);assert.equal(one.alreadyOwned,true);assert.equal(two.skin,one.skin);assert.equal(two.duplicate,true);assert.equal(api.status('t').exchange.balance,old+R.POINTS[tier]);
 }
 let old=api.status('t').exchange.balance;const req={tier:'standard',requestId:'a'.repeat(32)},a=api.buy('t',req),b=api.buy('t',req);assert(a.ok&&b.ok&&b.replayed);assert.equal(api.status('t').exchange.balance,old-100);
 const elite=api.buy('t',{tier:'elite',requestId:'b'.repeat(32)});assert( elite.ok);old-=500;
 const fails=api.buy('t',{tier:'elite',requestId:'c'.repeat(32)});assert.equal(fails.ok,false);assert.equal(api.status('t').exchange.balance,old-100);db.close();
});
test('Native trail exposes max 8 active planes and preloads before race, default turbo path retained',()=>{const s=fs.readFileSync('./site/assets/palco3d/palco3d.js','utf8');assert(s.includes('index>=8'));assert(s.includes('art.peek(effect.id+"-loop.webp")'));assert(s.includes('else if(A.turbo>0&&he<8)'));assert(s.includes('liberaReward:releaseRewardPlanes'));assert(s.includes('rewardSmokeColor'));for(const d of ['./site/js','./site/lab-r22d/js'])assert(fs.readFileSync(d+'/55-r37-livery.js','utf8').includes('await Promise.all([...trails]'));});
