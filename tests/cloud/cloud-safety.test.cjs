'use strict';

// FASE 2B-1: tests only.
// Never open a configured or real account database.

const {test}=require('node:test');
const a=require('node:assert/strict');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const {createHash,randomBytes}=require('node:crypto');

const runtime=path.resolve(__dirname,'../../build/runtime');
const foundation=path.join(runtime,'cloud/server-foundation');

const P=require(path.join(foundation,'progression.cjs'));
const H=require(path.join(foundation,'http.cjs'));
const C=require(path.join(foundation,'r45-reward-catalog.js'));
const R=require(path.join(foundation,'r45-rewards.cjs'));
const R28=require(path.join(runtime,'cloud/extension/js/35-r28-core.js'));
const R30=require(path.join(runtime,'cloud/r30/js/39-r30-core.js'));
const Outbox=require(path.join(runtime,'race/durable-finish.cjs'));

const DAY=86400000;
const ORIGIN='http://127.0.0.1:8765';
const START=Date.parse('2026-12-14T12:00:00Z');

const plain=x=>JSON.parse(JSON.stringify(x));
const hash=x=>createHash('sha256').update(x).digest('hex');
const sorted=x=>[...x].sort();

const tables=sorted(`pilots sessions settled weekly rewards ghosts friend_links friend_blocks recent_rivals season_scores season_awards service_flags r45_chests r45_week_scores r45_week_closed r45_week_final r45_mission_days r45_exchange_wallet equipped_liveries r45_anomalies r45_moderation r45_moderation_audit race_tickets host_admissions host_matches lobby_presence friend_invites career_backups certified_career certified_career_runs r45_trial_events r45_trial_event_results r45_trial_podium r45_trial_final r45_trial_tickets r45_career_proofs r45_auto_calendar r45_auto_review`.split(' '));

for(const k of Object.keys(process.env)){
  if(k.startsWith('TTR_'))delete process.env[k];
}

process.env.TTR_COSMETIC_SEASON='1';

async function fixture(t,{http=false,options={}}={}){
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'ttr-fase2b1-'));
  const dir=path.join(root,'ttr-rc25-test-data');

  fs.mkdirSync(dir,{mode:0o700});

  fs.writeFileSync(
    path.join(dir,'.rc25-test-only'),
    'RC25 ISOLATED TEST ONLY\n',
    {mode:0o600}
  );

  const file=path.join(dir,'pilots.db');

  a.equal(fs.realpathSync(dir),dir);

  let now=START,core=null,svc=null,url=null;

  const secret=randomBytes(32).toString('base64url');
  const clock=()=>now;

  async function close(){
    if(svc){
      const s=svc;
      svc=null;
      core=null;
      s.server.closeAllConnections?.();
      await s.close();
    }else if(core){
      const c=core;
      core=null;
      await c.close();
    }
  }

  t.after(async()=>{
    try{
      await close();
    }finally{
      fs.rmSync(root,{recursive:true,force:true});
    }
  });

  async function open(){
    a.equal(core,null);

    if(http){
      svc=H.create({
        dbPath:file,
        origins:[ORIGIN],
        clock,
        hostSecret:secret,
        proxyMode:true,
        ...options
      });

      core=svc.core;

      await new Promise((ok,fail)=>{
        svc.server.once('error',fail);
        svc.server.listen(0,'127.0.0.1',ok);
      });

      url='http://127.0.0.1:'+svc.server.address().port;
    }else{
      core=P.open(file,{
        clock,
        trialEnabled:false,
        autoEvents:false,
        ...options
      });
    }
  }

  await open();

  // Observer and fault injector: temporary database only.

  function sql(fn){
    a.equal(path.dirname(file),dir);
    a.equal(fs.realpathSync(dir),dir);

    const db=new DatabaseSync(file);

    try{
      db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=1000');
      return fn(db);
    }finally{
      db.close();
    }
  }

  const all=(q,...v)=>sql(db=>plain(db.prepare(q).all(...v)));
  const get=(q,...v)=>all(q,...v)[0];
  const run=(q,...v)=>sql(db=>db.prepare(q).run(...v));
  const exec=q=>sql(db=>db.exec(q));

  const schema=()=>all(
    'SELECT type,name,tbl_name,sql FROM sqlite_schema ORDER BY type,name'
  );

  const count=table=>{
    a.ok(tables.includes(table));
    return get('SELECT count(*) n FROM '+table).n;
  };

  const register=(name='QA Alpha',cosmetic={})=>
    core.register(name,cosmetic);

  async function request(route,{
    method='POST',
    token,
    origin=ORIGIN,
    body={},
    raw,
    type='application/json',
    headers={}
  }={}){
    const h={
      ...(origin===null?{}:{Origin:origin}),
      ...(token?{Authorization:'Bearer '+token}:{}),
      ...(type===null?{}:{'Content-Type':type}),
      ...headers
    };

    const res=await fetch(url+route,{
      method,
      headers:h,
      ...(['GET','HEAD','OPTIONS'].includes(method)
        ?{}
        :{body:raw??JSON.stringify(body)}),
      signal:AbortSignal.timeout(8000)
    });

    const txt=await res.text();

    return {
      status:res.status,
      headers:res.headers,
      body:txt?JSON.parse(txt):null
    };
  }

  return {
    get core(){return core;},
    get url(){return url;},
    file,dir,secret,clock,
    advance:ms=>{now+=ms;},
    all,get,run,exec,schema,count,register,request,close,
    reopen:async()=>{
      await close();
      await open();
    }
  };
}

function pair(f){
  return [f.register('QA Alpha'),f.register('QA Bravo')];
}

function players(p,extra={}){
  return p.map((x,i)=>({
    id:x.profile.id,
    rank:i+1,
    clean:true,
    abandoned:false,
    ...extra
  }));
}

function start(f,p,mode='race'){
  const admissions=p.map(x=>
    f.core.bridge.admit(
      f.core.bridge.ticket(x.session).ticket
    ).admission
  );

  return f.core.bridge.start({
    mode,
    admissions,
    ...(mode==='event'
      ?{week:R30.weeklyEvent(f.clock()).week}
      :{})
  });
}

function finish(f,p,mode='race',extra={}){
  const m=start(f,p,mode);
  return {
    m,
    result:f.core.bridge.finish({
      match:m.match,
      players:players(p,extra)
    })
  };
}

function ratings(f,p){
  return p.map(x=>f.core.get(x.session).rating);
}

const save=(version=3,wins=1)=>({
  version,
  finishes:wins,
  podiums:wins,
  wins,
  finalWon:false,
  medals:wins?{'0:race':true}:{}
});

function seedWallet(f,p,balance){
  f.run(
    'INSERT INTO r45_exchange_wallet(pilot,balance) VALUES(?,?)',
    p.profile.id,
    balance
  );
}

function chest(f,p,source='trial:qa:participation'){
  const event=source.split(':')[1];

  a.equal(
    f.core.rewards.trialParticipation(p.profile.id,event),
    true
  );

  return source;
}

// GROUP 1 - SCHEMA AND MIGRATIONS

test('G1.01 schema: 38 tables, 51 indexes including autoindexes, no licenses',async t=>{
  const f=await fixture(t);
  const s=f.schema();

  a.deepEqual(
    sorted(s.filter(x=>x.type==='table').map(x=>x.name)),
    tables
  );

  a.equal(s.filter(x=>x.type==='index').length,51);
  a.ok(!s.some(x=>/^(r45_licenses|r45_license_runs)$/.test(x.name)));

  a.equal(f.get('PRAGMA integrity_check').integrity_check,'ok');
  a.deepEqual(f.all('PRAGMA foreign_key_check'),[]);
  a.equal(f.get('PRAGMA journal_mode').journal_mode,'wal');

  a.deepEqual(
    f.core.social.flags(),
    {maintenance:false,events:true}
  );

  const cols=f.all('PRAGMA table_info(r45_chests)');

  a.deepEqual(
    cols.slice(5).map(x=>x.name),
    ['tier','draw_tier','season','repeat_reward','points_awarded']
  );

  a.equal(cols.find(x=>x.name==='tier').dflt_value,"'standard'");
  a.equal(cols.find(x=>x.name==='repeat_reward').dflt_value,'0');
  a.equal(cols.find(x=>x.name==='points_awarded').dflt_value,'0');

  a.deepEqual(
    f.all('PRAGMA table_info(r45_trial_events)').slice(-2).map(x=>x.name),
    ['required_car','qualifying_ms']
  );

  await f.reopen();
  a.deepEqual(f.schema(),s);
});

test('G1.02 migrations: old columns absent, rows survive and reopening is idempotent',async t=>{
  const f=await fixture(t);
  const p=f.register();
  const id=p.profile.id;

  await f.close();

  for(const name of ['points_awarded','repeat_reward','season','draw_tier','tier']){
    f.exec('ALTER TABLE r45_chests DROP COLUMN '+name);
  }

  for(const name of ['qualifying_ms','required_car']){
    f.exec('ALTER TABLE r45_trial_events DROP COLUMN '+name);
  }

  f.run('INSERT INTO r45_chests VALUES(?,?,?,?,?)',id,'legacy:qa',START,null,null);

  f.run(
    'INSERT INTO r45_trial_events VALUES(?,?,?,?,?)',
    'qa-event','colazione-turbo',START,START+DAY,null
  );

  await f.reopen();

  const c=f.get('SELECT * FROM r45_chests WHERE pilot=?',id);

  a.equal(c.source,'legacy:qa');
  a.equal(c.tier,'standard');
  a.equal(c.repeat_reward,0);
  a.equal(c.points_awarded,0);
  a.equal(c.season,null);
  a.equal(c.draw_tier,null);

  const e=f.get('SELECT * FROM r45_trial_events WHERE id=?','qa-event');

  a.equal(e.required_car,null);
  a.equal(e.qualifying_ms,null);
  a.equal(e.track,'colazione-turbo');

  const s=f.schema();

  await f.reopen();

  a.deepEqual(f.schema(),s);
  a.deepEqual(f.get('SELECT * FROM r45_chests WHERE pilot=?',id),c);
  a.equal(f.get('PRAGMA integrity_check').integrity_check,'ok');
});

test('G1.03 startup changes running proofs to pending without deleting trace; legacy table stays',async t=>{
  const f=await fixture(t);
  const p=f.register();
  const id=p.profile.id;

  f.run(
    'INSERT INTO r45_career_proofs(id,pilot,digest,config,seed,created,status,trace,result) VALUES(?,?,?,?,?,?,?,?,?)',
    'qa-proof',id,'digest','{}',1,START,'running','[[1,0,1,0]]',null
  );

  f.exec('CREATE TABLE qa_legacy_preserve(value TEXT)');
  f.run('INSERT INTO qa_legacy_preserve VALUES(?)','keep');

  await f.reopen();

  a.equal(f.get('SELECT status FROM r45_career_proofs').status,'pending');
  a.equal(f.get('SELECT trace FROM r45_career_proofs').trace,'[[1,0,1,0]]');
  a.equal(f.get('SELECT value FROM qa_legacy_preserve').value,'keep');
});

test('G1.04 constraints: foreign keys, unique nickname and nonnegative wallet',async t=>{
  const f=await fixture(t);
  const p=f.register();

  a.throws(()=>f.run('INSERT INTO r45_exchange_wallet VALUES(?,?)',p.profile.id,-1));
  a.throws(()=>f.run('INSERT INTO rewards VALUES(?,?)','missing','fake'));
  a.throws(()=>f.register('qa alpha'));

  a.deepEqual(f.all('PRAGMA foreign_key_check'),[]);
});

// GROUP 2 - ACCOUNTS

test('G2.01 register normalizes nickname and cosmetic; stores only hashed credentials',async t=>{
  const f=await fixture(t);

  const p=f.register('  ＱＡ Alpha  ',{
    avatar:999,
    background:1,
    trail:-2,
    animation:false
  });

  a.equal(p.profile.name,'QA Alpha');

  a.deepEqual(p.profile.cosmetic,{
    avatar:0,
    background:1,
    trail:0,
    animation:false
  });

  a.deepEqual(p.profile.rating,{race:1000,elimination:1000});
  a.deepEqual(p.profile.unlockedCars,['scatto','tuono','polvere','turbovan']);

  a.match(p.session,/^[\w-]{43}$/);
  a.match(p.recovery,/^[\w-]{43}$/);
  a.notEqual(p.session,p.recovery);

  a.equal(f.get('SELECT recovery FROM pilots').recovery,hash(p.recovery));
  a.equal(f.get('SELECT hash FROM sessions').hash,hash(p.session));
  a.equal(f.core.auth(p.session),p.profile.id);

  a.throws(()=>f.register('qa alpha'));
  a.throws(()=>f.register('!'));
  a.equal(f.count('pilots'),1);
});

test('G2.02 session persists, expires at 30 days and logout affects only that token',async t=>{
  const f=await fixture(t);
  const [p,q]=pair(f);

  await f.reopen();

  a.equal(f.core.get(p.session).id,p.profile.id);

  f.core.logout(q.session);

  a.equal(f.core.auth(q.session),null);
  a.equal(f.core.auth(p.session),p.profile.id);

  f.advance(30*DAY-1);
  a.equal(f.core.auth(p.session),p.profile.id);

  f.advance(1);
  a.equal(f.core.auth(p.session),null);
  a.throws(()=>f.core.get(p.session));
});

test('G2.03 recovery rotates secret, revokes credentials/presence and preserves other account',async t=>{
  const f=await fixture(t);
  const [p,q]=pair(f);
  const m=start(f,[p,q]);

  const unused=f.core.bridge.admit(
    f.core.bridge.ticket(p.session).ticket
  ).admission;

  const ticket=f.core.bridge.ticket(p.session).ticket;

  f.core.bridge.pulse(p.session);

  const n=f.core.recover(p.recovery);

  a.equal(n.profile.id,p.profile.id);
  a.notEqual(n.recovery,p.recovery);
  a.equal(f.core.auth(p.session),null);
  a.equal(f.core.auth(n.session),p.profile.id);

  a.throws(()=>f.core.recover(p.recovery));
  a.throws(()=>f.core.bridge.admit(ticket));

  a.equal(f.get('SELECT id FROM host_admissions WHERE id=?',unused),undefined);

  a.equal(
    f.get('SELECT count(*) n FROM host_admissions WHERE pilot=? AND used=1',p.profile.id).n,
    1
  );

  a.equal(
    f.get('SELECT count(*) n FROM lobby_presence WHERE pilot=?',p.profile.id).n,
    0
  );

  a.equal(f.core.auth(q.session),q.profile.id);
  a.equal(f.get('SELECT completed FROM host_matches WHERE id=?',m.match).completed,0);
});

test('G2.04 invalid secrets and profile mutation cannot cross accounts',async t=>{
  const f=await fixture(t);
  const [p,q]=pair(f);

  a.equal(f.core.auth('x'),null);

  a.throws(()=>f.core.recover(randomBytes(32).toString('base64url')));
  a.throws(()=>f.core.cosmetics(null,{}));

  f.core.cosmetics(p.session,{avatar:5});

  a.equal(f.core.get(p.session).cosmetic.avatar,5);
  a.equal(f.core.get(q.session).cosmetic.avatar,0);
  a.equal(f.count('pilots'),2);
});

// GROUP 3 - HTTP CONTRACT

const publicRoutes=`profile logout cosmetics livery/equip backup/read backup/write career/proof/submit career/proof/status career/certified sync/state career/read career/write weekly rewards/status rewards/open rewards/shop/buy rewards/equip rewards/weekly/page rankings rankings/page time-trial/proof/submit time-trial/proof/status time-trial/board time-trial/event/page time-trial/event/current time-trial/event/ticket time-trial/event/archive time-trial/event/podium time-trial/event/ghost season events friends/list friends/find friends/request friends/accept friends/remove friends/block rivals presence/pulse presence/friends invites/send invites/list invites/dismiss race/ticket`.split(' ');

const internalRoutes=`automation-review moderation-check admit start finish career-start career-finish`.split(' ');

test('G3.01 HTTP health, headers, CORS preflight and denied origin',async t=>{
  const f=await fixture(t,{http:true});

  let r=await f.request('/health',{method:'GET'});

  a.equal(r.status,200);

  a.deepEqual(r.body,{
    ok:true,
    release:'R42',
    allGhostPairs:false,
    raceConnected:false,
    hostBridgeConfigured:true,
    replayValidation:false
  });

  a.equal(r.headers.get('cache-control'),'no-store');
  a.equal(r.headers.get('x-content-type-options'),'nosniff');
  a.equal(r.headers.get('vary'),'Origin');
  a.equal(r.headers.get('access-control-allow-origin'),ORIGIN);
  a.match(r.headers.get('content-type'),/^application\/json/);

  r=await f.request('/v1/profile',{method:'OPTIONS'});

  a.equal(r.status,204);
  a.equal(r.headers.get('access-control-allow-methods'),'POST, GET, OPTIONS');
  a.equal(r.headers.get('access-control-allow-headers'),'Content-Type, Authorization');

  a.equal(
    (await f.request('/v1/profile',{method:'OPTIONS',origin:null})).status,
    403
  );

  a.equal(
    (await f.request('/health',{method:'GET',origin:'https://invalid.example'})).status,
    403
  );
});

test('G3.02 all known authenticated routes reject missing credentials; removed ghosts routes stay 404',async t=>{
  const f=await fixture(t,{http:true,options:{rate:1000}});

  for(const route of publicRoutes){
    const r=await f.request('/v1/'+route);

    a.equal(r.status,401,route);
    a.deepEqual(r.body,{error:'Sessione non valida'},route);
  }

  for(const route of ['ghosts/submit','ghosts/list','ghosts/download','unknown','settleRace','admin/flags']){
    a.equal((await f.request('/v1/'+route)).status,404,route);
  }

  a.equal((await f.request('/v1/profile',{method:'GET'})).status,404);
});

test('G3.03 trusted host routes reject missing/invalid secret and any Origin',async t=>{
  const f=await fixture(t,{http:true});

  for(const route of internalRoutes){
    const u='/internal/race/'+route;

    a.equal((await f.request(u,{origin:null})).status,403,route);

    a.equal(
      (await f.request(u,{
        origin:null,
        token:randomBytes(32).toString('base64url')
      })).status,
      403,
      route
    );

    a.equal((await f.request(u,{token:f.secret})).status,403,route);
  }

  const p=f.register();
  const ticket=f.core.bridge.ticket(p.session).ticket;

  const r=await f.request('/internal/race/admit',{
    origin:null,
    token:f.secret,
    body:{ticket}
  });

  a.equal(r.status,200);
  a.equal(r.body.data.pilot,p.profile.id);

  a.equal(
    (await f.request('/internal/race/admit',{
      origin:null,
      token:f.secret,
      body:{ticket}
    })).status,
    400
  );
});

test('G3.04 HTTP register/profile/recover, errors and response envelope',async t=>{
  const f=await fixture(t,{http:true});

  const reg=await f.request('/v1/register',{
    body:{name:'QA HTTP',cosmetic:{avatar:2}}
  });

  a.equal(reg.status,200);
  a.deepEqual(Object.keys(reg.body),['data']);

  const p=reg.body.data;

  const dup=await f.request('/v1/register',{body:{name:'qa http'}});

  a.equal(dup.status,400);
  a.deepEqual(dup.body,{error:'Nickname già utilizzato'});

  const profile=await f.request('/v1/profile',{token:p.session});

  a.equal(profile.status,200);
  a.equal(profile.body.data.id,p.profile.id);
  a.equal(profile.body.data.cosmetic.avatar,2);

  const r=await f.request('/v1/recover',{body:{code:p.recovery}});

  a.equal(r.status,200);
  a.equal(r.body.data.profile.id,p.profile.id);
  a.equal((await f.request('/v1/profile',{token:p.session})).status,401);
});

test('G3.05 HTTP parsing, type, body bound and disabled trial submission',async t=>{
  const f=await fixture(t,{http:true});
  const p=f.register();
  const opts={token:p.session};

  for(const raw of ['{','null','[]','1']){
    a.equal((await f.request('/v1/profile',{...opts,raw})).status,400,raw);
  }

  a.equal(
    (await f.request('/v1/profile',{...opts,type:'text/plain'})).status,
    415
  );

  a.equal(
    (await f.request('/v1/profile',{
      ...opts,
      raw:JSON.stringify({blob:'x'.repeat(270001)})
    })).status,
    413
  );

  const r=await f.request('/v1/time-trial/proof/submit',{
    ...opts,
    body:{id:'qa-disabled'}
  });

  a.equal(r.status,200);
  a.equal(r.body.data.status,'disabled');

  a.equal((await f.request('/v1/time-trial/event/ticket',opts)).status,400);
});

test('G3.06 HTTP per-account and registration quotas, reset on injected clock',async t=>{
  const f=await fixture(t,{
    http:true,
    options:{accountRate:2,registrationRate:2}
  });

  const [p,q]=pair(f);

  for(let i=0;i<2;i++){
    a.equal((await f.request('/v1/profile',{token:p.session})).status,200);
  }

  const denied=await f.request('/v1/profile',{token:p.session});

  a.equal(denied.status,429);
  a.equal(denied.headers.get('retry-after'),'60');
  a.equal((await f.request('/v1/profile',{token:q.session})).status,200);

  for(let i=0;i<2;i++){
    a.equal(
      (await f.request('/v1/register',{body:{name:'QA Limit '+i}})).status,
      200
    );
  }

  a.equal(
    (await f.request('/v1/register',{body:{name:'QA Limit 2'}})).status,
    429
  );

  f.advance(60000);

  a.equal((await f.request('/v1/profile',{token:p.session})).status,200);

  a.equal(
    (await f.request('/v1/register',{body:{name:'QA Limit 2'}})).status,
    200
  );
});

// GROUP 4 - BACKUP AND CAS

test('G4.01 offline backup exact CAS, stale writes and per-pilot isolation',async t=>{
  const f=await fixture(t);
  const [p,q]=pair(f);

  const data={progression:R28.empty()};

  a.deepEqual(f.core.loadOffline(p.session),{revision:0,data:{}});

  a.deepEqual(
    f.core.saveOffline(p.session,0,data),
    {ok:true,revision:1}
  );

  const altered={progression:R28.empty()};
  altered.progression.totals.wins=4;

  a.deepEqual(
    f.core.saveOffline(p.session,0,altered),
    {ok:false,conflict:true,revision:1}
  );

  a.deepEqual(f.core.loadOffline(p.session),{revision:1,data});
  a.deepEqual(f.core.loadOffline(q.session),{revision:0,data:{}});

  a.deepEqual(
    f.core.saveOffline(p.session,1,altered),
    {ok:true,revision:2}
  );

  await f.reopen();

  a.deepEqual(f.core.loadOffline(p.session),{revision:2,data:altered});
});

test('G4.02 career backup versions 2 and 3, independent revisions and conflict',async t=>{
  const f=await fixture(t);
  const [p,q]=pair(f);

  a.deepEqual(f.core.career.read(p.session),{revision:0,data:null});

  a.deepEqual(
    f.core.career.write(p.session,{revision:0,data:save(2)}),
    {ok:true,revision:1}
  );

  a.deepEqual(
    f.core.career.write(p.session,{revision:0,data:save(3,2)}),
    {ok:false,conflict:true,revision:1}
  );

  a.deepEqual(
    f.core.career.write(p.session,{revision:1,data:save(3,2)}),
    {ok:true,revision:2}
  );

  await f.reopen();

  a.deepEqual(f.core.career.read(p.session),{revision:2,data:save(3,2)});
  a.deepEqual(f.core.career.read(q.session),{revision:0,data:null});
  a.equal(f.core.get(p.session).revision,0);
});

test('G4.03 invalid revision, malformed career and oversized backup do not write',async t=>{
  const f=await fixture(t);
  const p=f.register();

  for(const revision of [-1,0.5,'0']){
    a.throws(()=>f.core.saveOffline(p.session,revision,{}));
    a.throws(()=>f.core.career.write(p.session,{revision,data:save()}));
  }

  a.throws(()=>f.core.saveOffline(p.session,0,{rating:1234}));

  a.throws(()=>f.core.saveOffline(p.session,0,{
    progression:'x'.repeat(256*1024)
  }));

  a.throws(()=>f.core.career.write(p.session,{
    revision:0,
    data:{...save(),wins:10}
  }));

  a.equal(f.core.loadOffline(p.session).revision,0);
  a.equal(f.core.career.read(p.session).revision,0);
});

test('G4.04 HTTP two simultaneous CAS writes: exactly one winner, no competitive entitlement',async t=>{
  const f=await fixture(t,{http:true});
  const p=f.register();

  const before=f.core.certified.read(p.session);
  const profile=f.core.get(p.session);

  const r=await Promise.all(
    [save(2),save(3,2)].map(data=>
      f.request('/v1/career/write',{
        token:p.session,
        body:{revision:0,data}
      })
    )
  );

  a.ok(r.every(x=>x.status===200));
  a.equal(r.filter(x=>x.body.data.ok).length,1);
  a.equal(r.filter(x=>x.body.data.conflict).length,1);
  a.equal(f.core.career.read(p.session).revision,1);

  const data={progression:R28.empty()};
  data.progression.totals.wins=999;

  const b=await f.request('/v1/backup/write',{
    token:p.session,
    body:{revision:0,data}
  });

  a.equal(b.status,200);
  a.equal(b.body.data.ok,true);

  a.equal(
    (await f.request('/v1/backup/write',{
      token:p.session,
      body:{revision:1,data:{career:save()}}
    })).status,
    400
  );

  a.deepEqual(f.core.certified.read(p.session),before);

  const after=f.core.get(p.session);

  a.deepEqual(after.rating,profile.rating);
  a.deepEqual(after.unlockedCars,profile.unlockedCars);
  a.deepEqual(after.rewards,profile.rewards);

  a.equal(f.count('certified_career'),0);
});

// GROUP 7 - BRIDGE AND SETTLEMENT

test('G7.01 ticket rotation, one use and 60 second expiry',async t=>{
  const f=await fixture(t);
  const p=f.register();

  const first=f.core.bridge.ticket(p.session);
  const second=f.core.bridge.ticket(p.session);

  a.equal(second.expiresInMs,60000);
  a.throws(()=>f.core.bridge.admit(first.ticket));

  const ad=f.core.bridge.admit(second.ticket);

  a.equal(ad.pilot,p.profile.id);
  a.throws(()=>f.core.bridge.admit(second.ticket));

  const third=f.core.bridge.ticket(p.session);

  f.advance(60000);

  a.throws(()=>f.core.bridge.admit(third.ticket));
});

test('G7.02 admission expiry, duplicate accounts, atomic start and consumption',async t=>{
  const f=await fixture(t);
  const [p,q]=pair(f);

  const admit=x=>f.core.bridge.admit(
    f.core.bridge.ticket(x.session).ticket
  ).admission;

  const x=admit(p),y=admit(p),z=admit(q);

  a.throws(()=>f.core.bridge.start({mode:'race',admissions:[x,y]}));
  a.equal(f.get('SELECT used FROM host_admissions WHERE id=?',x).used,0);

  a.throws(()=>f.core.bridge.start({mode:'race',admissions:[x,x]}));

  const m=f.core.bridge.start({mode:'race',admissions:[x,z]});

  a.deepEqual(m.players,[p.profile.id,q.profile.id]);

  a.throws(()=>f.core.bridge.start({mode:'race',admissions:[x,z]}));

  f.advance(30*60000);

  a.throws(()=>f.core.bridge.start({mode:'race',admissions:[y,admit(q)]}));
});

test('G7.03 maintenance and manual suspension prevent ticket/admit',async t=>{
  const f=await fixture(t);
  const p=f.register();

  const ticket=f.core.bridge.ticket(p.session).ticket;

  f.core.social.setFlags({maintenance:true,events:true});

  a.throws(()=>f.core.bridge.ticket(p.session));
  a.throws(()=>f.core.bridge.admit(ticket));

  f.core.social.setFlags({maintenance:false,events:true});

  f.core.moderation.decide({
    pilot:p.profile.id,
    action:'confirm',
    days:1,
    reason:'Synthetic QA suspension',
    reference:'qa-001'
  });

  a.throws(()=>f.core.bridge.ticket(p.session));
  a.throws(()=>f.core.bridge.admit(ticket));

  f.advance(DAY+1);

  a.ok(f.core.bridge.ticket(p.session).ticket);
});

test('G7.04 ranked settlement, roster validation, idempotency and restart',async t=>{
  const f=await fixture(t);
  const p=pair(f),m=start(f,p);
  const rows=players(p);

  a.throws(()=>f.core.bridge.finish({
    match:m.match,
    players:[rows[0],{...rows[1],id:'outsider'}]
  }));

  a.throws(()=>f.core.bridge.finish({
    match:m.match,
    players:[rows[0],{...rows[1],rank:1}]
  }));

  a.equal(f.count('settled'),0);

  const r=f.core.bridge.finish({match:m.match,players:rows});

  a.equal(r.duplicate,false);

  a.deepEqual(ratings(f,p),[
    {race:1016,elimination:1000},
    {race:984,elimination:1000}
  ]);

  a.equal(f.get('SELECT completed FROM host_matches WHERE id=?',m.match).completed,1);
  a.equal(f.count('weekly'),2);
  a.equal(f.count('season_scores'),2);
  a.equal(f.count('recent_rivals'),2);

  await f.reopen();

  a.deepEqual(
    f.core.bridge.finish({match:m.match,players:rows}),
    {duplicate:true}
  );

  a.equal(f.count('settled'),1);
  a.equal(f.get('SELECT sum(races) n FROM weekly').n,2);
});

test('G7.05 elimination rating isolated; event settlement does not change ratings',async t=>{
  const f=await fixture(t);
  const p=pair(f);

  finish(f,p,'elimination');

  const before=ratings(f,p);

  a.deepEqual(before,[
    {race:1000,elimination:1016},
    {race:1000,elimination:984}
  ]);

  const {m,result}=finish(f,p,'event');

  a.equal(result.duplicate,false);
  a.deepEqual(ratings(f,p),before);

  a.equal(f.get('SELECT completed FROM host_matches WHERE id=?',m.match).completed,1);
  a.equal(f.get('SELECT sum(races) n FROM weekly').n,4);

  a.deepEqual(
    f.core.bridge.finish({match:m.match,players:players(p)}),
    {duplicate:true}
  );
});

const interruption=`CREATE TRIGGER qa_interrupt_completed BEFORE UPDATE OF completed ON host_matches WHEN NEW.completed=1 BEGIN SELECT RAISE(ABORT,'QA interrupted completed'); END`;

test('G7.06 [caratterizzazione F01] ranked interruption after settle commit, retry repairs flag only',async t=>{
  const f=await fixture(t);
  const p=pair(f),m=start(f,p);
  const rows=players(p,{completed:true});

  f.exec(interruption);

  a.throws(
    ()=>f.core.bridge.finish({match:m.match,players:rows}),
    /QA interrupted completed/
  );

  a.equal(f.get('SELECT completed FROM host_matches WHERE id=?',m.match).completed,0);
  a.equal(f.get('SELECT mode FROM settled WHERE id=?',m.match).mode,'race');

  a.deepEqual(ratings(f,p),[
    {race:1016,elimination:1000},
    {race:984,elimination:1000}
  ]);

  a.equal(f.get('SELECT sum(races) n FROM weekly').n,2);
  a.equal(f.get('SELECT sum(played) n FROM season_scores').n,2);
  a.equal(f.get('SELECT sum(played) n FROM r45_week_scores').n,2);

  const tracked=[
    'pilots','settled','weekly','season_scores','recent_rivals',
    'r45_week_scores','r45_mission_days','r45_chests','rewards'
  ];

  const snapshot=tracked.map(table=>
    f.all('SELECT * FROM '+table+' ORDER BY 1,2')
  );

  f.exec('DROP TRIGGER qa_interrupt_completed');

  await f.reopen();

  a.deepEqual(
    f.core.bridge.finish({match:m.match,players:rows}),
    {duplicate:true}
  );

  a.equal(f.get('SELECT completed FROM host_matches WHERE id=?',m.match).completed,1);

  a.deepEqual(
    tracked.map(table=>f.all('SELECT * FROM '+table+' ORDER BY 1,2')),
    snapshot
  );
});

test('G7.07 [caratterizzazione F01] interrupted ranked flag cannot be repaired after 24h',async t=>{
  const f=await fixture(t);
  const p=pair(f),m=start(f,p);
  const rows=players(p);

  f.exec(interruption);

  a.throws(()=>f.core.bridge.finish({match:m.match,players:rows}));

  f.exec('DROP TRIGGER qa_interrupt_completed');

  await f.reopen();

  f.advance(DAY+1);

  a.throws(()=>f.core.bridge.finish({match:m.match,players:rows}));

  a.equal(f.get('SELECT completed FROM host_matches WHERE id=?',m.match).completed,0);
  a.equal(f.count('settled'),1);
  a.equal(f.core.get(p[0].session).rating.race,1016);
});

test('G7.08 event interruption rolls back settlement and completion together',async t=>{
  const f=await fixture(t);
  const p=pair(f),m=start(f,p,'event');

  f.exec(interruption);

  a.throws(
    ()=>f.core.bridge.finish({match:m.match,players:players(p)}),
    /QA interrupted completed/
  );

  a.equal(f.count('settled'),0);
  a.equal(f.count('weekly'),0);

  a.equal(f.get('SELECT completed FROM host_matches WHERE id=?',m.match).completed,0);

  f.exec('DROP TRIGGER qa_interrupt_completed');

  a.equal(
    f.core.bridge.finish({match:m.match,players:players(p)}).duplicate,
    false
  );
});

// GROUP 10 - REWARDS

test('G10.01 [regressione F02] outbox preserves completed and credits missions',async t=>{
  const f=await fixture(t);
  const p=pair(f);

  for(let i=0;i<3;i++){
    const m=start(f,p);

    const payload=Outbox.payload(
      m.match,
      players(p,{completed:true})
    );

    a.ok(payload.players.every(x=>x.completed===true));

    f.core.bridge.finish(payload);
  }

  a.equal(f.get('SELECT sum(races) n FROM weekly').n,6);
  a.equal(f.get('SELECT sum(played) n FROM season_scores').n,6);

  a.equal(f.count('r45_week_scores'),2);
  a.equal(f.count('r45_mission_days'),2);
  a.equal(f.count('r45_chests'),2);
  for(const pilot of p){
    const status=f.core.rewards.status(pilot.session);
    a.equal(status.modes.race.played,3);
    a.equal(status.missions.daily,3);
    a.equal(status.missions.weekly,3);
    a.deepEqual(status.counts,{standard:1});
  }
});

test('G10.02 trusted synthetic completed rows: daily and weekly grants, no double credit',async t=>{
  const f=await fixture(t);
  const p=pair(f);

  let last;

  for(let i=0;i<18;i++){
    last=finish(f,p,'race',{completed:true}).m;
  }

  const s=f.core.rewards.status(p[0].session);

  a.equal(s.missions.daily,18);
  a.equal(s.missions.weekly,18);
  a.equal(s.modes.race.points,1000);
  a.deepEqual(s.counts,{standard:2,rare:1,elite:1});

  a.deepEqual(
    f.core.bridge.finish({
      match:last.match,
      players:players(p,{completed:true})
    }),
    {duplicate:true}
  );

  a.equal(f.core.rewards.status(p[0].session).chests,4);
});

test('G10.03 chest grant unique, non-owner denied, open and replay persist',async t=>{
  const f=await fixture(t);
  const [p,q]=pair(f);
  const source=chest(f,p);

  a.equal(f.core.rewards.trialParticipation(p.profile.id,'qa'),false);
  a.throws(()=>f.core.rewards.open(q.session,{source}));

  const r=f.core.rewards.open(p.session,{source});

  a.equal(r.duplicate,false);
  a.equal(r.alreadyOwned,false);
  a.equal(r.pointsEarned,0);

  a.ok(C.byId(r.skin));
  a.equal(f.core.rewards.status(p.session).chests,0);

  await f.reopen();

  const replay=f.core.rewards.open(p.session,{source});

  a.deepEqual(replay,{...r,duplicate:true});
  a.equal(f.count('rewards'),1);
});

test('G10.04 duplicate reward awards exact points once regardless of random draw',async t=>{
  const f=await fixture(t);
  const p=f.register(),source=chest(f,p);
  const id=p.profile.id;

  // All common rewards already owned in this synthetic fixture.
  // Production RNG and catalog remain unchanged.

  f.run(
    'UPDATE r45_chests SET draw_tier=? WHERE pilot=? AND source=?',
    'common',id,source
  );

  const pool=C.effects.filter(x=>x.season===1&&x.tier==='common');

  a.ok(pool.length>0);

  for(const x of pool){
    f.run('INSERT INTO rewards VALUES(?,?)',id,x.id);
  }

  const r=f.core.rewards.open(p.session,{source});

  a.equal(r.alreadyOwned,true);
  a.equal(r.pointsEarned,R.POINTS.common);
  a.equal(r.balance,25);

  a.equal(f.core.rewards.open(p.session,{source}).balance,25);
  a.equal(f.count('rewards'),pool.length);
});

test('G10.05 shop atomic price, request replay and conflicting tier, insufficient balance',async t=>{
  const f=await fixture(t);
  const p=f.register(),id='1'.repeat(32);

  seedWallet(f,p,250);

  const r=f.core.rewards.buy(p.session,{
    tier:'rare',
    requestId:id
  });

  a.equal(r.ok,true);
  a.equal(r.balance,0);
  a.equal(r.replayed,false);

  a.equal(
    f.core.rewards.buy(p.session,{tier:'rare',requestId:id}).replayed,
    true
  );

  a.throws(()=>f.core.rewards.buy(p.session,{
    tier:'elite',
    requestId:id
  }));

  a.deepEqual(
    f.core.rewards.buy(p.session,{
      tier:'standard',
      requestId:'2'.repeat(32)
    }),
    {ok:false,reason:'insufficient',balance:0}
  );

  a.equal(f.count('r45_chests'),1);
});

test('G10.06 shop rollback if chest insertion fails after wallet debit',async t=>{
  const f=await fixture(t);
  const p=f.register();

  seedWallet(f,p,100);

  f.exec(`CREATE TRIGGER qa_fail_grant BEFORE INSERT ON r45_chests BEGIN SELECT RAISE(ABORT,'QA grant failure'); END`);

  const input={
    tier:'standard',
    requestId:'3'.repeat(32)
  };

  a.throws(
    ()=>f.core.rewards.buy(p.session,input),
    /QA grant failure/
  );

  a.equal(f.core.rewards.status(p.session).exchange.balance,100);
  a.equal(f.count('r45_chests'),0);

  f.exec('DROP TRIGGER qa_fail_grant');

  a.equal(f.core.rewards.buy(p.session,input).balance,0);
});

test('G10.07 concurrent HTTP purchases and opens: one debit, one draw',async t=>{
  const f=await fixture(t,{http:true});
  const p=f.register();

  seedWallet(f,p,100);

  const body={
    tier:'standard',
    requestId:'4'.repeat(32)
  };

  const call=(route,body)=>f.request('/v1/'+route,{
    token:p.session,
    body
  });

  const buys=await Promise.all([
    call('rewards/shop/buy',body),
    call('rewards/shop/buy',body)
  ]);

  a.ok(buys.every(x=>x.status===200&&x.body.data.ok));
  a.equal(buys.filter(x=>x.body.data.replayed).length,1);
  a.equal(f.count('r45_chests'),1);

  a.equal(f.core.rewards.status(p.session).exchange.balance,0);

  const source=buys[0].body.data.source;

  const opens=await Promise.all([
    call('rewards/open',{source}),
    call('rewards/open',{source})
  ]);

  a.ok(opens.every(x=>x.status===200));
  a.equal(opens.filter(x=>x.body.data.duplicate).length,1);
  a.equal(opens[0].body.data.skin,opens[1].body.data.skin);
  a.equal(f.count('rewards'),1);
});

test('G10.08 weekly finalization UTC boundary, review required and no repeat awards',async t=>{
  const f=await fixture(t);
  const p=pair(f);

  for(let i=0;i<5;i++){
    finish(f,p,'race',{completed:true});
  }

  const week=R.weekStart(f.clock());

  a.throws(()=>f.core.rewards.finishWeek(week,'race',{
    reviewComplete:true
  }));

  f.advance(7*DAY);

  a.throws(()=>f.core.rewards.finishWeek(week,'race'));

  a.equal(
    f.core.rewards.finishWeek(week,'race',{reviewComplete:true}),
    true
  );

  const count=f.count('r45_chests');

  a.equal(
    f.core.rewards.finishWeek(week,'race',{reviewComplete:true}),
    false
  );

  a.equal(f.count('r45_chests'),count);

  const page=f.core.rewards.page(p[0].session,'race',week,0,10);

  a.equal(page.closed,true);
  a.equal(page.rows.length,2);
  a.equal(page.rows[0].pilot,p[0].profile.id);

  a.ok(
    f.core.get(p[0].session).rewards.includes(
      C.gold(R.featured(week,'race'))
    )
  );
});


// FASE 4A - F02. Uses the actual settlement module, ranked classifier/retry,
// persistent outbox, authenticated host HTTP adapter and unchanged cloud.
// Race final state and socket recipients are synthetic (not a full race simulation).
const F02Ranked=require(path.join(runtime,'race/ranked-runtime.cjs'));
const F02Events=require(path.join(runtime,'race/service/ranked-events.cjs'));
const F02Host=require(path.join(runtime,'race/host-client.cjs'));

function f02Legacy(match,rows){
  // Exact canonical format of the previous release, used even without a second checkout.
  return {match,players:rows.map(({id,rank,abandoned,clean})=>({id,rank,abandoned,clean})).sort((x,y)=>x.id.localeCompare(y.id))};
}
function f02Status(f,p){return f.core.rewards.status(p.session);}
function f02Progress(f,p,mode,n){
  const s=f02Status(f,p);
  a.equal(s.modes[mode].played,n);
  a.equal(s.missions.daily,n);
  a.equal(s.missions.weekly,n);
  return s;
}
async function f02Lab(t){
  const f=await fixture(t,{http:true});
  const host=F02Host.create({origin:f.url,secret:f.secret,local:true});
  const directory=path.join(f.dir,'f02-outbox');
  fs.mkdirSync(directory,{mode:0o700});
  const deliveries=[];
  let loseNext=false;
  const out=Outbox.create({finish:async(match,rows)=>{
    const wire=plain({match,players:rows});
    const result=await host.finish(match,rows);
    deliveries.push({wire,result:plain(result)});
    if(loseNext){loseNext=false;throw Error('QA response lost after cloud commit');}
    return result;
  }},{directory,intervalMs:3600000});
  t.after(()=>out.close());
  async function match(p,mode='race'){
    const admissions=[];
    for(const pilot of p){
      const token=f.core.bridge.ticket(pilot.session).ticket;
      admissions.push((await host.admit(token)).admission);
    }
    const m=await host.start(mode,admissions);
    a.deepEqual(m.players,p.map(x=>x.profile.id));
    return m;
  }
  async function settle(p,m,{mode='race',flags=[],rows=[],collisionCount=0}={}){
    const roster=p.map((x,i)=>({pilot:x.profile.id,slot:i,abandoned:false,assisted:false,...flags[i]}));
    const results=p.map((_,i)=>({id:i,laps:3,p:1,done:true,finishTime:20+i,...rows[i]}));
    const state={finished:true,collisionCount,cars:results.map(x=>({i:x.id,progress:x.laps+x.p,sr:0}))};
    if(mode==='elimination')state.elimination={points:p.map((_,i)=>i===0?5:0),winner:0,goal:5,order:p.map((_,i)=>i).reverse()};
    const messages=[];
    const recipients=new Map(p.map((x,i)=>[i,{ws:true,identity:{pilot:x.profile.id}}]));
    await new Promise((ok,fail)=>{
      const timer=setTimeout(()=>fail(Error('settleRanked did not deliver a result')),12000);
      const context={Ranked:F02Ranked,rankedHost:out,send:(recipient,message)=>{
        messages.push({pilot:recipient.identity.pilot,message});
        if(messages.length===p.length){clearTimeout(timer);ok();}
      }};
      try{F02Events(context).settleRanked({ranked:true,rankMatch:m.match,rankRoster:roster,elimination:mode==='elimination',players:recipients,sim:{results:()=>results}},state);}
      catch(e){clearTimeout(timer);fail(e);}
    });
    a.equal(messages.length,p.length);
    a.ok(messages.every(x=>x.message.type==='ranked_result'&&x.message.match===m.match&&!x.message.error));
    return messages;
  }
  const sentFor=m=>deliveries.filter(x=>x.wire.match===m.match);
  return {f,host,out,directory,deliveries,match,settle,sentFor,loseNext:()=>{loseNext=true;}};
}

test('F02.01 canonical serializer preserves optional boolean and legacy shape',()=>{
  const rows=[{id:'z',rank:1,abandoned:false,clean:true,completed:true,ignored:123},{id:'a',rank:2,abandoned:true,clean:false,completed:false}];
  a.deepEqual(Outbox.payload('qa-match',rows),{match:'qa-match',players:[
    {id:'a',rank:2,abandoned:true,clean:false,completed:false},
    {id:'z',rank:1,abandoned:false,clean:true,completed:true}
  ]});
  const legacy=f02Legacy('qa-match',rows);
  a.equal(JSON.stringify(Outbox.payload(legacy.match,legacy.players)),JSON.stringify(legacy));
  for(const bad of [null,'true',1,{},undefined]){
    a.throws(()=>Outbox.payload('qa-match',[{...rows[0],completed:bad},rows[1]]),/Invalid result payload/);
  }
  a.equal(Object.hasOwn(Outbox.payload('qa-match',[legacy.players[0],rows[0]]).players[0],'completed'),false);
});

test('F02.02 real settleRanked through HTTP credits finishers even if not clean',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p);
  await l.settle(p,m,{collisionCount:1});
  const calls=l.sentFor(m);a.equal(calls.length,1);
  a.ok(calls[0].wire.players.every(x=>x.completed===true&&x.clean===false));
  for(const pilot of p){const s=f02Progress(l.f,pilot,'race',1);a.equal(s.chests,0);}
  a.deepEqual(ratings(l.f,p),[{race:1016,elimination:1000},{race:984,elimination:1000}]);
  a.equal(l.f.count('settled'),1);a.equal(await l.out.pending(),0);
});

test('F02.03 abandoned participant gets no R45 credit even with finite finish',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p);
  await l.settle(p,m,{flags:[{abandoned:true}]});
  const rows=l.sentFor(m)[0].wire.players;
  a.equal(rows.find(x=>x.id===p[0].profile.id).completed,false);
  a.equal(rows.find(x=>x.id===p[1].profile.id).completed,true);
  f02Progress(l.f,p[0],'race',0);f02Progress(l.f,p[1],'race',1);
  a.equal(l.f.count('weekly'),1);
  a.deepEqual(ratings(l.f,p),[{race:984,elimination:1000},{race:1016,elimination:1000}]);
});

test('F02.04 CPU assisted race finisher is excluded from R45 not legacy rating',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p);
  await l.settle(p,m,{flags:[{assisted:true}]});
  const rows=l.sentFor(m)[0].wire.players;
  a.equal(rows.find(x=>x.id===p[0].profile.id).completed,false);
  a.equal(rows.find(x=>x.id===p[1].profile.id).completed,true);
  f02Progress(l.f,p[0],'race',0);f02Progress(l.f,p[1],'race',1);
  a.equal(l.f.get('SELECT sum(races) n FROM weekly').n,2);
  a.deepEqual(ratings(l.f,p),[{race:1016,elimination:1000},{race:984,elimination:1000}]);
});

test('F02.05 no finish and non-finite finish time are not eligible',async t=>{
  const l=await f02Lab(t),p=[...pair(l.f),l.f.register('QA Charlie')],m=await l.match(p);
  await l.settle(p,m,{rows:[{done:false,finishTime:null,laps:1,p:.5},{done:true,finishTime:Infinity,laps:2,p:.8},{}]});
  const rows=l.sentFor(m)[0].wire.players;
  for(let i=0;i<3;i++){
    a.equal(rows.find(x=>x.id===p[i].profile.id).completed,i===2);
    f02Progress(l.f,p[i],'race',i===2?1:0);
  }
});

test('F02.06 regular elimination credits both winner and eliminated player',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p,'elimination');
  await l.settle(p,m,{mode:'elimination',rows:[{done:false,finishTime:null},{done:false,finishTime:null}]});
  a.ok(l.sentFor(m)[0].wire.players.every(x=>x.completed===true&&x.clean===false));
  for(const pilot of p){const s=f02Progress(l.f,pilot,'elimination',1);a.equal(s.modes.race.played,0);}
  a.deepEqual(ratings(l.f,p),[{race:1000,elimination:1016},{race:1000,elimination:984}]);
});

test('F02.07 assisted non-abandoned elimination remains void, no delivery',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p,'elimination');
  const messages=await l.settle(p,m,{mode:'elimination',flags:[{assisted:true}]});
  a.ok(messages.every(x=>x.message.void===true));
  a.equal(l.sentFor(m).length,0);a.equal(await l.out.pending(),0);a.equal(l.f.count('settled'),0);
  for(const pilot of p)f02Progress(l.f,pilot,'elimination',0);
});

test('F02.08 old-format pending file drains unchanged, conflicting upgrade rejected, no backfill',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p);
  const rows=players(p,{completed:true}),old=f02Legacy(m.match,rows);
  // In CI the actual pinned previous host must generate these very bytes.
  if(process.env.F02_BASELINE_RUNTIME){
    const oldHost=require(path.join(process.env.F02_BASELINE_RUNTIME,'race/durable-finish.cjs'));
    a.equal(JSON.stringify(oldHost.payload(m.match,rows)),JSON.stringify(old));
  }
  const file=path.join(l.directory,m.match+'.json'),raw=JSON.stringify(old);
  fs.writeFileSync(file,raw,{flag:'wx',mode:0o600});
  await a.rejects(l.out.finish(m.match,rows),/Conflicting result for match/);
  a.equal(fs.readFileSync(file,'utf8'),raw);
  await l.out.drain();
  a.equal(await l.out.pending(),0);
  a.equal(JSON.stringify(l.sentFor(m)[0].wire),raw);
  for(const pilot of p)f02Progress(l.f,pilot,'race',0);
  a.equal(l.f.get('SELECT sum(races) n FROM weekly').n,2);
  const before=ratings(l.f,p);
  a.deepEqual(await l.out.finish(m.match,rows),{duplicate:true});
  a.deepEqual(ratings(l.f,p),before);
  for(const pilot of p)f02Progress(l.f,pilot,'race',0);
});

test('F02.09 response lost after commit, real ranked retry and idempotent delivery',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p);
  l.loseNext();
  const messages=await l.settle(p,m);
  const calls=l.sentFor(m);a.equal(calls.length,2);
  a.deepEqual(calls[0].wire,calls[1].wire);
  a.ok(calls[0].wire.players.every(x=>x.completed===true));
  a.equal(calls[0].result.duplicate,false);a.deepEqual(calls[1].result,{duplicate:true});
  a.ok(messages.every(x=>x.message.duplicate===true));
  for(const pilot of p)f02Progress(l.f,pilot,'race',1);
  a.equal(l.f.count('settled'),1);a.equal(await l.out.pending(),0);
  a.deepEqual(ratings(l.f,p),[{race:1016,elimination:1000},{race:984,elimination:1000}]);
});

test('F02.10 real settlement at ten and eighteen races credits exact missions and chests once',async t=>{
  const l=await f02Lab(t),p=pair(l.f);let m;
  for(let i=1;i<=18;i++){
    m=await l.match(p);await l.settle(p,m);
    if(i===10||i===18){
      for(const pilot of p){
        const s=f02Progress(l.f,pilot,'race',i);
        a.deepEqual(s.counts,i===10?{standard:2}:{standard:2,rare:1,elite:1});
        a.equal(s.chests,i===10?2:4);
      }
      const first=f02Status(l.f,p[0]);
      a.equal(first.modes.race.points,1000);a.equal(first.modes.race.wins,10);
      a.equal(f02Status(l.f,p[1]).modes.race.points,0);
    }
  }
  const saved=p.map(pilot=>f02Status(l.f,pilot)),before=ratings(l.f,p);
  const exact=l.sentFor(m)[0].wire.players;
  const x=l.out.finish(m.match,exact),y=l.out.finish(m.match,[...exact].reverse());
  a.equal(x,y);
  await a.rejects(l.out.finish(m.match,exact.map((row,i)=>i===0?{...row,completed:!row.completed}:row)),/Conflicting result for match/);
  a.deepEqual(await x,{duplicate:true});
  a.deepEqual(p.map(pilot=>f02Status(l.f,pilot)),saved);a.deepEqual(ratings(l.f,p),before);
  a.equal(l.f.count('settled'),18);a.equal(await l.out.pending(),0);
});

test('F02.11 rollback risk: old host consumes new pending file without R45 credit',async t=>{
  const l=await f02Lab(t),p=pair(l.f),m=await l.match(p);
  const fresh=Outbox.payload(m.match,players(p,{completed:true}));
  const file=path.join(l.directory,m.match+'.json');
  fs.writeFileSync(file,JSON.stringify(fresh),{flag:'wx',mode:0o600});
  const expected=f02Legacy(m.match,fresh.players);
  const delivered=[];
  // The workflow always supplies the actual old runtime. In normal npm test,
  // a literal old-wire fixture independently tests cloud compatibility.
  if(process.env.F02_BASELINE_RUNTIME){
    const old=require(path.join(process.env.F02_BASELINE_RUNTIME,'race/durable-finish.cjs'));
    const prior=old.create({finish:async(match,rows)=>{
      delivered.push(plain({match,players:rows}));return l.host.finish(match,rows);
    }},{directory:l.directory,intervalMs:3600000});
    try{await prior.drain();a.equal(await prior.pending(),0);}finally{prior.close();}
  }else{
    delivered.push(expected);await l.host.finish(expected.match,expected.players);fs.unlinkSync(file);
  }
  a.deepEqual(delivered,[expected]);
  for(const pilot of p)f02Progress(l.f,pilot,'race',0);
  a.equal(l.f.count('settled'),1);a.equal(l.f.get('SELECT sum(races) n FROM weekly').n,2);
  const before=ratings(l.f,p);
  a.deepEqual(await l.out.finish(m.match,fresh.players),{duplicate:true});
  a.deepEqual(ratings(l.f,p),before);
  for(const pilot of p)f02Progress(l.f,pilot,'race',0);
});
