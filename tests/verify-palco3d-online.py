"""Online race in 3D on the real gateway: a phone with the whole page, and a second pilot who only speaks to the server.
Everything runs in real time, because the server moves the race. We check that the phone shows it in 3D, that the camera has arrived before the lights, that
whatever happens to WebGL the same race goes on, and that a room with somebody who cannot draw it races as always.
Usage: verify-palco3d-online.py build/runtime out"""
import json,os,re,socket,subprocess,sys,tempfile,time,urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

runtime=Path(sys.argv[1]).resolve();out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
with socket.socket() as s: s.bind(('127.0.0.1',0));port=s.getsockname()[1]
url=f'http://127.0.0.1:{port}';checks=[]
def check(name,ok,seen=None):
    checks.append(name);print(('PASS ' if ok else 'FAIL ')+name+('' if ok or seen is None else ' · '+json.dumps(seen)[:900]),flush=True)
    if not ok: raise AssertionError(name)
# The second pilot: an account, a ticket, a place in the room. It keeps the wheel straight; what matters is what it asks for.
PILOT="""async([code,asks,name])=>{
 const post=async(route,body={},session)=>{const r=await fetch('/v1/'+route,{method:'POST',headers:{'Content-Type':'application/json',
  ...(session?{Authorization:'Bearer '+session}:{})},body:JSON.stringify(body)});if(!r.ok)throw Error(route+' '+r.status);return (await r.json()).data;};
 const account=await post('register',{name,cosmetic:{avatar:3}}),ticket=await post('race/ticket',{},account.session);
 return new Promise((ok,no)=>{const ws=new WebSocket('ws://'+location.host+'/ws-r16'),p=window.pilot={ws,start:null,errors:[],states:0};ws.binaryType='arraybuffer';
  p.send=d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}));setTimeout(()=>no(Error('pilot timeout')),15000);
  ws.onmessage=e=>{if(typeof e.data!=='string'){p.states++;return;}const d=JSON.parse(e.data);
   if(d.type==='hello'){p.send({type:'snapshot_mode',mode:'binary-v2',...(asks?{palco3d:2}:{})});p.send({type:'join',code,car:0,ticket:ticket.ticket});}
   if(d.type==='joined'){p.send({type:'ready',ready:true});ok(d.slot);}
   if(d.type==='start'){p.start=d;p.send({type:'loaded',track:d.track});}if(d.type==='error')p.errors.push(d.message);};});}"""
STATE="""()=>{const d=document.getElementById('palco3d'),r=TTRPerformance.snapshot(),s=TTROnlineDebug.state(),c=TTRDebug.getCars?.()||[];
 return {stage:d?d.style.display:'none',game:getComputedStyle(document.getElementById('game')).visibility,on:!!window.TTRPalco3D?.attivo,track:TTRTrackDebug.current(),
 desk:TTRDeskTrack.world.w,bath:Math.round(TTRBathTrack.length),mode:s?.raceMode,loaded:!!s?.allLoaded,cars:c.map(q=>[Math.round(q.x),Math.round(q.y)]),view:r.vista3D&&{inVista:r.vista3D.inVista,
 errore:r.vista3D.palco?.errore,circuito:r.vista3D.palco?.circuito,aperta:r.vista3D.scorciatoiaAperta},time:document.getElementById('time')?.textContent,fault:r.runtimeFault};}"""
# Written down at every frame from the start: how high the camera is, whether the lights are on, whether everybody is there.
WATCH="""()=>{window.__seen=[];const g=()=>{const P=window.TTRPalco3D?._palco;if(P&&TTRPalco3D.attivo)
 __seen.push([+P.cam.position.y.toFixed(1),!!document.getElementById('palcoLuci'),!!TTROnlineDebug.state()?.allLoaded]);requestAnimationFrame(g);};g();}"""

with tempfile.TemporaryDirectory(prefix='palco-online-') as tmp, (out/'gateway.log').open('w') as log, sync_playwright() as pw:
    env={k:v for k,v in os.environ.items() if not k.startswith('TTR_') or k=='TTR_CHROMIUM'}
    env.update(PORT=str(port),TTR_R45_REAL_PLAY='1',TTR_R45_ISOLATED='1',TTR_RC25_ORIGIN=url,TTR_DATA_DIR=tmp+'/ttr-rc25-test-data')
    server=subprocess.Popen(['node','start.cjs'],cwd=runtime,env=env,stdout=log,stderr=subprocess.STDOUT)
    try:
        for _ in range(120):
            try: urllib.request.urlopen(url+'/health',timeout=3).read();break
            except Exception:
                if server.poll() is not None: raise RuntimeError('Gateway exited; read gateway.log')
                time.sleep(.15)
        browser=pw.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required',
            '--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        errors=[]
        def context():
            c=browser.new_context(viewport={'width':640,'height':296},device_scale_factor=1,is_mobile=True,has_touch=True,service_workers='block')
            c.route(re.compile(r'^https?://(?!'+re.escape(f'127.0.0.1:{port}')+'/)'),lambda r:r.abort())
            c.add_init_script("localStorage.setItem('ttr_lang','it');localStorage.setItem('ttr_r45_tutorial_v1','skipped');");return c
        phone=context();page=phone.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(60000)
        page.goto(url+'/',wait_until='domcontentloaded',timeout=90000)
        page.wait_for_function('window.TTRCareer&&window.TTRR29&&window.TTRR45Rewards&&window.TTRR24UI')
        page.evaluate("document.getElementById('splash').style.setProperty('display','none','important')")
        page.evaluate("async()=>{const c=TTRR31Cloud.create({url:TTR_R31_CONFIG.url,store:localStorage});await c.register('PalcoPilot',{avatar:0});}")
        others=context()
        def room(track,asks,name):
            page.evaluate("()=>{setTimeout(()=>TTRR24UI.openOnline({kind:'private',mode:'race'}),0);}")
            page.wait_for_selector('iframe.r44-live-visible',state='visible')
            live=page.locator('iframe.r44-live-visible').element_handle().content_frame()
            live.wait_for_function("document.getElementById('onlineStatus')?.textContent.includes('Server connesso')")
            if not any('number of cars' in c for c in checks):
                lit=lambda n: live.evaluate("""n=>{document.querySelector(`#onlineCapacityButtons [data-capacity="${n}"]`).click();
                    return [...document.querySelectorAll('#onlineCapacityButtons button')].map(b=>{const s=getComputedStyle(b);
                    return [+b.dataset.capacity,s.backgroundImage+s.backgroundColor,s.color];});}""",n)
                for n in (8,4):
                    seen=lit(n);mine=[r for r in seen if r[0]==n][0];rest=[r for r in seen if r[0]!=n]
                    check(f'The chosen number of cars is lit: {n}',all(r[1]!=mine[1] and r[2]!=mine[2] for r in rest) and len({r[1] for r in rest})==1,seen)
            live.evaluate("t=>{document.getElementById('onlineTrack').value=t;document.getElementById('onlineCapacity').value='4';}",track)
            live.locator('#onlineCreate').click();live.wait_for_function("document.getElementById('onlineRoomCode')?.textContent.length===6")
            second=others.new_page();second.goto(url+'/health');second.evaluate(PILOT,[live.locator('#onlineRoomCode').inner_text(),asks,name])
            live.evaluate(WATCH);live.locator('#onlineReady').click();live.locator('#onlineStart:enabled').wait_for(state='visible');live.locator('#onlineStart').click()
            live.wait_for_function("TTROnlineDebug.state()?.raceMode==='online'",timeout=90000);return live,second
        def later(live,seconds):
            begin=live.evaluate(STATE);end=time.monotonic()+seconds
            while time.monotonic()<end: page.wait_for_timeout(200)
            return begin,live.evaluate(STATE)
        def leave(live):
            # The button of the race: it tells the server too, or the account would stay in the room for the time of a reconnection.
            live.evaluate("()=>{setTimeout(()=>{document.getElementById('pauseBtn').click();setTimeout(()=>{const b=document.getElementById('exitRace');"
                "if(b?.getClientRects().length)b.click();},500);},0);}");page.wait_for_function("!document.querySelector('iframe.r44-live-frame')")

        live,second=room('desk-drift',True,'SecondPilot')
        told=second.evaluate('pilot.start');check('The server says 3D when both phones have asked for it',told.get('palco3d')==2,told)
        live.wait_for_function("document.getElementById('time')?.textContent>'00:01'",timeout=90000);page.screenshot(path=str(out/'online-3d.png'),timeout=90000)
        a,b=later(live,4);check('The race is drawn by the stage, on the new map of the desk',b['stage']=='block' and b['game']=='hidden' and b['on'] and
            b['desk']==4300 and b['view']=={'inVista':True,'errore':None,'circuito':'desk-drift','aperta':False},b)
        moved=[abs(p[0]-q[0])+abs(p[1]-q[1]) for p,q in zip(a['cars'],b['cars'])];check('Every car moves, also those of the CPU',len(moved)==4 and min(moved)>30,moved)
        seen=[q for q in live.evaluate('__seen') if q[2]];lit=next(i for i,q in enumerate(seen) if q[1]);heights=[q[0] for q in seen]
        check('The camera is next to the cars when the first light comes on',abs(heights[lit]-min(heights[:lit+1]))<.2 and heights[lit]<20 and max(heights)>heights[lit],
            seen[:lit+3][-20:])
        live.evaluate("document.getElementById('palco3d').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()")
        live.wait_for_function("getComputedStyle(document.getElementById('game')).visibility==='visible'",timeout=60000);a,b=later(live,3)
        page.screenshot(path=str(out/'online-2d.png'),timeout=90000)
        check('Without WebGL the same online race goes on in 2D, on the same map',b['mode']=='online' and not b['on'] and b['desk']==4300 and b['fault'] is None and
            b['time']>a['time'] and b['cars']!=a['cars'],[a,b]);second.close();leave(live)

        live,second=room('bagno-sprint',True,'ThirdPilot')
        live.wait_for_function("document.getElementById('time')?.textContent>'00:01'",timeout=90000);page.screenshot(path=str(out/'online-bathroom.png'),timeout=90000)
        a,b=later(live,3);check('The last circuit too: the bathroom, on its final map',b['stage']=='block' and b['on'] and b['bath']==7817 and b['desk']==3850 and
            b['view']=={'inVista':True,'errore':None,'circuito':'bagno-sprint','aperta':False} and b['fault'] is None and b['cars']!=a['cars'],b);second.close();leave(live)

        live,second=room('desk-drift',False,'OldPilot')
        told=second.evaluate('pilot.start');check('With somebody who has not asked, the room races as always',told.get('palco3d') is None,told)
        live.wait_for_function("document.getElementById('time')?.textContent>'00:01'",timeout=90000);a,b=later(live,2)
        check('in 2D and on the first map of the desk',b['stage']!='block' and b['game']=='visible' and b['desk']==3850 and b['view'] is None and b['fault'] is None and
            b['cars']!=a['cars'],b);second.close();leave(live)
        check('Leaving online closes its page and its stage',page.evaluate("document.querySelectorAll('iframe').length")==0)
        health=json.loads(urllib.request.urlopen(url+'/health',timeout=5).read());check('No engine errors on the server',health['counters']['engineErrors']==0,health['counters'])
        check('No uncaught exceptions',not errors,errors[:4]);browser.close()
    finally:
        server.terminate();server.wait(timeout=20)
report={'status':'PASS','count':len(checks),'checks':checks};(out/'browser-report.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({'status':'PASS','count':len(checks)}))
