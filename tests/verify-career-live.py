"""CARRIERA ONLINE R1: a Career race on the real page (touches, drawing, uneven frames) and its replay by the server are the same race.
Usage: verify-career-live.py build/runtime out [events, e.g. 0,1,boss; twice the same is a rematch] [driving-lines.json]"""
import functools,json,random,re,subprocess,sys,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

runtime=Path(sys.argv[1]).resolve();out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
events=[e for e in (sys.argv[3] if len(sys.argv)>3 else '1,1,0').split(',') if e]
lines=json.loads(Path(sys.argv[4]).read_text()) if len(sys.argv)>4 else {}

# The page's own clock is moved by hand, so that frames can be fast, slow or skipped. Nothing else of the page is touched.
CLOCK="""(()=>{const waiting=[],own=requestAnimationFrame.bind(window);let hand=false,now=0;
 window.requestAnimationFrame=f=>hand?waiting.push(f):own(f);
 window.__frames=list=>{if(!hand){hand=true;now=performance.now();return;}for(const ms of list){now+=ms;for(const f of waiting.splice(0))f(now);}};
 window.__letGo=()=>{hand=false;const all=waiting.splice(0);own(t=>all.forEach(f=>f(t)));};})();"""
WATCH="""()=>{const own=window.TTRR45CareerProofs;window.__done=null;
 window.TTRR45CareerProofs={...own,finished:(race,record)=>{window.__done=JSON.parse(JSON.stringify({...race,record}));}};}"""
# Where to point the car: the given line, or the centre of the road.
AIM="""track=>{const s=TTRDebug.getState();if(window.__done||!s)return null;const K=TTRCore,L=window.__line;let q;
 if(L){const n=L.length;let j=0,best=1e18;const from=window.__at??0,near=window.__at!=null;
  for(let i=near?from-8:0;i<(near?from+60:n);i++){const z=L[(i%n+n)%n],d=(z[0]-s.x)**2+(z[1]-s.y)**2;if(d<best){best=d;j=i;}}
  if(near&&best>25600){window.__at=null;j=from;}else window.__at=(j%n+n)%n;
  let k=(j%n+n)%n,run=0;while(run<46+Math.abs(s.speed)*.18){const a=L[k%n],b=L[(k+1)%n];run+=Math.hypot(b[0]-a[0],b[1]-a[1])||.01;k++;}
  q={x:L[k%n][0],y:L[k%n][1]};}
 else{const road=track===1?TTRBoxTrack:K,p=((s.position+.018)%1+1)%1;q=(road.point||road.trackPoint)(p);}
 return Math.max(-1,Math.min(1,K.angleDiff(Math.atan2(q.y-s.y,q.x-s.x),s.angle)*2.5));}"""
# How far the picture moves in the very frame of the green light, for three rounds in a row.
GREEN="""async()=>{const seen=()=>{const c=TTRDebug.getEliminationCamera();return {locked:c.gridLocked,x:c.camera.x,y:c.camera.y};};
 const moves=[];let was=seen(),go=1e9;__frames([]);
 for(let n=0;n<4000&&moves.length<3;n++){__frames([16.7]);const now=seen();
  if(was.locked&&!now.locked){moves.push(+Math.hypot(now.x-was.x,now.y-was.y).toFixed(1));go=n;}
  was=now;const e=TTREliminationDebug.state();if(n>=go+300&&e.state==='race'&&!now.locked){for(const id of e.active.slice(1))TTREliminationDebug.knockOut(id);go=1e9;}
  if(n%60===0)await new Promise(r=>setTimeout(r,0));}
 __letGo();return moves;}"""
REPLAY="""const fs=require('fs'),R=require(process.argv[1]+'/race/r45-career-replay.cjs'),d=JSON.parse(fs.readFileSync(0,'utf8')),t=d.ticket;
 const config={...t.event,car:t.car,view:t.view,grid:t.grid},g=R.open({config,seed:t.seed}),run=g.run(d.runs);
 console.log(JSON.stringify({over:run.over,ticks:run.ticks,record:g.record(),marks:Array.from(g.race().proof.marks,m=>Array.from(m)),
  verdict:R.verify({config,seed:t.seed,trace:d.runs}).valid}));"""

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(runtime/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
checks=[];rng=random.Random(20261223)
def check(name,ok):
    checks.append(name);print(('PASS ' if ok else 'FAIL ')+name,flush=True)
    if not ok: raise AssertionError(name)

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
    context=browser.new_context(viewport={'width':852,'height':393},is_mobile=True,has_touch=True,service_workers='block')
    context.route(re.compile(r'^https?://(?!'+re.escape(f'127.0.0.1:{server.server_port}')+'/)'),lambda r:r.abort())
    # The page keeps its own prefix on every stored key.
    context.add_init_script(CLOCK+"""const m={},keep=(k,v)=>localStorage.setItem('TTR_NEXT_R15H::'+k,v);keep('ttr_lang','it');
     for(let i=0;i<12;i++)for(const k of ['race','challenge','mastery'])m[i+':'+k]=true;
     for(const k of ['ttr_r45_tutorial_v1','ttr_r24_tutorial_v1'])keep(k,'skipped');
     keep('ttr_career_medals_v2',JSON.stringify({version:3,medals:m,finishes:0,podiums:0,wins:0,finalWon:false,pendingUnlocks:[]}));""")
    page=context.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(60000)
    page.goto(url,wait_until='domcontentloaded');page.wait_for_function('window.TTRCareer&&window.TTRR45CareerProofs&&window.TTRDebug')
    page.evaluate("document.getElementById('splash')?.style.setProperty('display','none','important')");page.evaluate(WATCH)
    touch=context.new_cdp_session(page)
    def finger(kind,x=None,y=None):
        touch.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if x is None else [{'x':x,'y':y,'id':0}]})
    for n,name in enumerate(events):
        boss=name=='boss';index=11 if boss else int(name);page.evaluate("()=>{window.__done=null;window.__at=null;TTRCareer.open();}")
        steps=['boss'] if boss else [f'tier:{index//4}',f'track:{index}']
        for action in steps+['nextCar']*(0 if boss else n%4)+['start']: page.locator(f'#careerScreen [data-action="{action}"]').tap()
        page.wait_for_function("(()=>{const b=document.getElementById('ttrLaunchRace');return b&&!b.disabled&&b.getClientRects().length;})()")
        page.locator('#ttrLaunchRace').tap();page.wait_for_function('TTRDebug.getState()?.carCount>0')
        track=page.evaluate('TTRCareer.getEvent().trackId');page.evaluate('L=>{window.__line=L;}',lines.get(track))
        box=page.locator('#dpad').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2;down=False;page.evaluate('__frames([])')
        for turn in range(14000):
            u=page.evaluate(AIM,index)
            if u is None: break
            dx=0 if abs(u)<.05 else (1 if u>0 else -1)*(4+abs(u)*(box['width']*.25-4))
            # the D-pad lands under the thumb: straight on there, then the thumb moves
            if not down: finger('touchStart',x,y);down=True
            finger('touchMove',x+dx,y)
            if turn==260: # A phone call: pause with the item just pressed, a few seconds away, then back to the race.
                finger('touchEnd');down=False;stop=page.evaluate("document.getElementById('use')?.dispatchEvent(new Event('pointerdown',{bubbles:true}));"
                 "document.getElementById('pauseBtn').click();const at=TTRDebug.getState().x;__frames(Array(120).fill(33.4));"
                 "const still=TTRDebug.getState().x===at&&!document.getElementById('pauseOverlay').hidden;document.getElementById('resumeRace').click();still")
                assert stop,'the race goes on during the pause'
            if turn%90==45: page.evaluate("document.getElementById('use')?.dispatchEvent(new Event('pointerdown',{bubbles:true}))")
            page.evaluate('list=>__frames(list)',[rng.choice([16.7,16.7,16.7,8.3,33.4,20,rng.uniform(70,130)]) for _ in range(4)])
        finger('touchEnd');page.evaluate('__letGo()')
        page.wait_for_function('window.__done',timeout=20000);done=page.evaluate('window.__done')
        (out/f'race-{n}-{track}.json').write_text(json.dumps(done))
        replay=json.loads(subprocess.run(['node','-e',REPLAY,str(runtime)],input=json.dumps(done),capture_output=True,text=True,check=True).stdout)
        label=f"{track}{' final' if boss else ''}: {done['ticks']} steps, {len(done['runs'])} commands, {done['ticket']['car']}"
        partial=any(abs(r[1]) not in (0,8) for r in done['runs'])
        # Positions are noted every 600 steps. A race that ends right on one of them has that note only in the replay: it says nothing about the way there.
        way=lambda marks:[m for m in marks if m[0]<done['ticks']]
        check(f'Career on the page equals its replay, step by step · {label}',way(done['marks'])==way(replay['marks']) and len(done['marks'])>2 and partial)
        check(f'Same result, accepted by the server · {track}',done['record']==replay['record'] and replay['verdict'] and not replay['over'])
        page.evaluate("()=>{document.getElementById('toMenu')?.click();TTRCareer.close();}");page.wait_for_timeout(400)
    page.evaluate("TTRCareer.open()")
    for action in ['tier:0','track:1','start']: page.locator(f'#careerScreen [data-action="{action}"]').tap()
    page.wait_for_function("(()=>{const b=document.getElementById('ttrLaunchRace');return b&&!b.disabled&&b.getClientRects().length;})()")
    page.locator('#ttrLaunchRace').tap();page.wait_for_function('TTRDebug.getState()?.carCount>0');moves=page.evaluate(GREEN)
    check(f'Elimination: the picture does not jump at the green light · {moves} px',len(moves)==3 and max(moves)<8)
    check('No uncaught exceptions while racing',not errors);browser.close()
server.shutdown();(out/'browser-report.json').write_text(json.dumps({'count':len(checks),'checks':checks},indent=2,ensure_ascii=False)+'\n')
print(json.dumps({'status':'PASS','count':len(checks)}))
