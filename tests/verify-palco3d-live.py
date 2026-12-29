"""3D view of Colazione Turbo, Box di Biliardo, Desk Drift and Bagno Sprint on the real page: the race drawn by the stage, the kerbs, the restart, and the way back to 2D.
The race is the game's own; here we check that the stage draws it and that, whatever happens to WebGL, the same race goes on.
Usage: verify-palco3d-live.py build/runtime out"""
import functools,io,json,re,sys,threading
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

runtime=Path(sys.argv[1]).resolve();out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
# The page's own clock is moved by hand: a software renderer is slow, the race must not notice.
CLOCK="""(()=>{const waiting=[],own=requestAnimationFrame.bind(window);let hand=false,now=0;
 window.requestAnimationFrame=f=>hand?waiting.push(f):own(f);
 window.__frames=list=>{if(!hand){hand=true;now=performance.now();return;}for(const ms of list){now+=ms;for(const f of waiting.splice(0))f(now);}};
 window.__queued=()=>waiting.length;
 window.__letGo=()=>{hand=false;const all=waiting.splice(0);own(t=>all.forEach(f=>f(t)));};})();"""
AIM="""()=>{const s=TTRDebug.getState();if(!s)return null;const K=TTRCore,q=(window.__road||K.trackPoint)(((s.position+.02)%1+1)%1);
 return Math.max(-1,Math.min(1,K.angleDiff(Math.atan2(q.y-s.y,q.x-s.x),s.angle)*2.5));}"""
VIEW="""()=>{const p=document.getElementById('palco3d'),d=TTRPerformance.snapshot().vista3D;
 return {stage:p?p.style.display:'none',game:getComputedStyle(document.getElementById('game')).visibility,on:!!window.TTRPalco3D?.attivo,
 lights:!!document.getElementById('palcoLuci'),t:(([m,s])=>+m*60+ +s)((document.getElementById('time')?.textContent||'0:0').split(':')),x:TTRDebug.getState()?.x,data:d};}"""

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(runtime/'site')))
threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
checks=[]
def check(name,ok,seen=None):
    checks.append(name);print(('PASS ' if ok else 'FAIL ')+name+('' if ok or seen is None else ' · '+json.dumps(seen)[:600]),flush=True)
    if not ok: raise AssertionError(name)

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required',
        '--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errors=[]
    def open_page(extra='',motion='reduce'):
        context=browser.new_context(viewport={'width':852,'height':393},is_mobile=True,has_touch=True,service_workers='block',
            reduced_motion=motion)
        context.route(re.compile(r'^https?://(?!'+re.escape(f'127.0.0.1:{server.server_port}')+'/)'),lambda r:r.abort())
        context.add_init_script(CLOCK+extra+"""const keep=(k,v)=>localStorage.setItem('TTR_NEXT_R15H::'+k,v);keep('ttr_lang','it');
         for(const k of ['ttr_r45_tutorial_v1','ttr_r24_tutorial_v1'])keep(k,'skipped');""")
        page=context.new_page();page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(90000)
        page.goto(url,wait_until='domcontentloaded');page.wait_for_function('window.TTRDebug&&window.TTRRegole3D&&window.TTRPerformance')
        for _ in range(40): # The opening animation goes away at the first tap it accepts.
            if page.locator('#raceBtn').is_visible(): break
            page.mouse.click(426,196);page.wait_for_timeout(500)
        return context,page
    def choose(page,card):
        page.locator('#raceBtn').tap();page.locator('.ttr-track-card').nth(card).tap();page.locator('#trackSelectNext').tap()
        page.wait_for_function("document.getElementById('raceConfigStart').getClientRects().length>0")
        choices=page.locator('#raceConfig .ttr-mode-choice-group:visible').count();page.locator('#raceConfigStart').tap()
        page.wait_for_function("(()=>{const b=document.getElementById('ttrLaunchRace');return b&&!b.disabled&&b.getClientRects().length;})()")
        label=page.locator('#loadingStateLabel').text_content()
        page.locator('#ttrLaunchRace').tap();page.wait_for_function('TTRDebug.getState()?.carCount>0');return choices,label
    def by_hand(page): # The browser still owes one frame: on a slow machine it comes late, and time moved before it would be lost.
        page.evaluate('__frames([])');page.wait_for_function('__queued()>0',polling=20);page.evaluate('__frames([16.7,16.7,16.7])')
    context,page=open_page();touch=context.new_cdp_session(page);asked=[];page.on('request',lambda r:asked.append(r.url))
    def finger(kind,x=None,y=None): touch.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if x is None else [{'x':x,'y':y,'id':0}]})
    choices,label=choose(page,0);check('Colazione Turbo is in 3D with nothing to choose and gets ready while loading',choices==2 and label=='CIRCUITO PRONTO',[choices,label])
    flat=[u for u in asked if re.search(r'vehicles-r15/\w+_70\.webp',u)];check('A 3D race does not load the 2D cars',not flat,flat[:4])
    by_hand(page);v=page.evaluate(VIEW)
    check('The stage draws, the 2D canvas is hidden, the starting lights are there',
        v['stage']=='block' and v['game']=='hidden' and v['on'] and v['lights'] and v['data']['palco']['errore'] is None,v)
    box=page.locator('#dpad').bounding_box();x=box['x']+box['width']/2;y=box['y']+box['height']/2;down=False
    def drive(turns,steer=None,stop=None):
        global down
        for _ in range(turns):
            u=page.evaluate(AIM) if steer is None else steer;dx=0 if abs(u)<.05 else (1 if u>0 else -1)*(4+abs(u)*(box['width']*.25-4))
            # the D-pad lands under the thumb: straight on there, then the thumb moves
            if not down: finger('touchStart',x,y);down=True
            finger('touchMove',x+dx,y);page.evaluate('__frames([100])')
            if stop and stop(page.evaluate(VIEW)): return True
        return False
    page.evaluate('__frames(Array(32).fill(100))');drive(24);v=page.evaluate(VIEW);shot=page.screenshot(type='png',timeout=90000);(out/'race.png').write_bytes(shot)
    trace=v['data']['traccia'];check('The race runs and its drive is in the diagnostics',v['t']>1.5 and len(trace)>8 and trace[-1][3]>200 and
        v['data']['palco']['triangoli']>50000 and not v['lights'],{'t':v['t'],'rows':len(trace),'last':trace[-1:],'lights':v['lights'],'stage':v['data']['palco']})
    pixels=page.evaluate("""async b=>{const i=new Image();i.src='data:image/png;base64,'+b;await i.decode();const c=document.createElement('canvas');c.width=213;c.height=98;
     const g=c.getContext('2d');g.drawImage(i,0,0,213,98);const d=g.getImageData(0,0,213,98).data,s=new Set();for(let k=0;k<d.length;k+=4)s.add(d[k]>>3<<10|d[k+1]>>3<<5|d[k+2]>>3);
     return s.size;}""",__import__('base64').b64encode(shot).decode())
    check(f'There is a picture, not a flat colour · {pixels} shades',pixels>500)
    hit=drive(60,1,lambda v:v['data']['cordoli']['delGiocatore']>0);check('Steering off the road the car feels the kerb',hit,page.evaluate(VIEW)['data']['cordoli'])
    back=drive(80,.35,lambda v:v['data']['ripartenzeGiocatore']>0);check('Whoever stays off the road starts again from the road',back,page.evaluate('TTRDebug.getState()'))
    finger('touchEnd');down=False;t=page.evaluate(VIEW)['t']
    page.evaluate("document.getElementById('palco3d').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");page.wait_for_timeout(300)
    drive(12);v=page.evaluate(VIEW);(out/'back-to-2d.png').write_bytes(page.screenshot(type='png'))
    check('The 2D cars are fetched only now that the stage has stopped',any(re.search(r'vehicles-r15/\w+_70\.webp',u) for u in asked))
    check('If the phone takes WebGL away the same race goes on in 2D',v['game']=='visible' and not v['on'] and v['t']>t+.8 and v['stage']!='block',v)
    finger('touchEnd');down=False;page.evaluate('__letGo()')
    page.evaluate("document.getElementById('pauseBtn').click()");page.evaluate("document.getElementById('exitRace').click()");page.wait_for_timeout(500)
    # Second circuit: another stage on the same page, balls that roll, a pocket closed on lap 1, and again the way back to 2D.
    choose(page,1);page.evaluate("window.__road=TTRBoxTrack.point");by_hand(page)
    page.evaluate('__frames(Array(32).fill(100))');drive(20);v=page.evaluate(VIEW);(out/'billiards.png').write_bytes(page.screenshot(type='png',timeout=90000))
    d=v['data'];check('Box di Biliardo is in 3D too, with the golden pocket still closed',v['stage']=='block' and v['on'] and d['palco']['circuito']=='box-di-biliardo' and
        d['palco']['errore'] is None and d['scorciatoiaAperta'] is False and v['t']>1.5 and d['palco']['triangoli']>50000,v)
    first=d['palco']['geometrie'];finger('touchEnd');down=False;page.evaluate('__letGo()')
    page.evaluate("document.getElementById('pauseBtn').click()");page.evaluate("document.getElementById('exitRace').click()");page.wait_for_timeout(500)
    choose(page,1);by_hand(page);page.evaluate('__frames(Array(32).fill(100))');drive(6);v=page.evaluate(VIEW);second=v['data']['palco']['geometrie']
    check('The cars of the last race leave the graphics memory',v['on'] and first>40 and second<=first+1,[first,second])
    kind=touch.send('Runtime.evaluate',{'expression':'WebGL2RenderingContext.prototype'})['result']['objectId'] # queryObjects collects the rubbish first
    alive=touch.send('Runtime.queryObjects',{'prototypeObjectId':kind})['objects']['objectId']
    alive=touch.send('Runtime.callFunctionOn',{'objectId':alive,'functionDeclaration':'function(){return this.length;}','returnByValue':True})['result']['value']
    check('Changing circuit leaves only one graphics context alive',alive==1,alive)
    t=v['t'];page.evaluate("document.getElementById('palco3d').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");page.wait_for_timeout(300)
    drive(14);v=page.evaluate(VIEW);(out/'billiards-2d.png').write_bytes(page.screenshot(type='png'))
    check('Without WebGL the billiard race goes on in 2D as well',v['game']=='visible' and not v['on'] and v['t']>t+.8 and v['stage']!='block',v)
    finger('touchEnd');down=False;page.evaluate('__letGo()')
    page.evaluate("document.getElementById('pauseBtn').click()");page.evaluate("document.getElementById('exitRace').click()");page.wait_for_timeout(500)
    # Third circuit: the desk, with the rubber band still stretched across the shortcut.
    choices,label=choose(page,2);page.evaluate("window.__road=TTRDeskTrack.point");by_hand(page);shaders='TTRPalco3D._palco.R.info.programs.length'
    ready=page.evaluate(shaders);page.evaluate('__frames(Array(32).fill(100))');drive(20);v=page.evaluate(VIEW)
    (out/'desk.png').write_bytes(page.screenshot(type='png',timeout=90000));later=page.evaluate(shaders)
    d=v['data'];check('Desk Drift is in 3D as well, with the shortcut still closed',label=='CIRCUITO PRONTO' and v['stage']=='block' and v['on'] and
        d['palco']['circuito']=='desk-drift' and d['palco']['errore'] is None and d['scorciatoiaAperta'] is False and v['t']>1.5 and d['palco']['triangoli']>50000,[label,v])
    check('Every shader is ready before the start',ready>20 and later==ready,[ready,later])
    MAP="[TTRDeskTrack.world.w,!!window.TTRDeskS31Veste&&TTRDeskVisuals===TTRDeskS31Veste.TTRDeskVisuals]"
    check('It is raced on the new map',page.evaluate(MAP)==[4300,False],page.evaluate(MAP));page.wait_for_function('window.TTRDeskS31Veste')
    t=v['t'];page.evaluate("document.getElementById('palco3d').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");page.wait_for_timeout(300)
    drive(14);v=page.evaluate(VIEW);(out/'desk-2d.png').write_bytes(page.screenshot(type='png'))
    check('Without WebGL the desk race goes on in 2D, on the same map',v['game']=='visible' and not v['on'] and v['t']>t+.8 and v['stage']!='block' and
        page.evaluate(MAP)==[4300,True],[v,page.evaluate(MAP)])
    finger('touchEnd');down=False;page.evaluate('window.__road=null');page.evaluate('__letGo()')
    page.evaluate("document.getElementById('pauseBtn').click()");page.evaluate("document.getElementById('exitRace').click()");page.wait_for_timeout(500)
    # Fourth circuit: the bathroom, with the duck across the mouth of the shortcut; the desk is back on its first map by now.
    BATH="[TTRDeskTrack.world.w,Math.round(TTRBathTrack.length),!!window.TTRBathG41Veste&&TTRBathVisuals===TTRBathG41Veste.TTRBathVisuals]"
    choices,label=choose(page,3);page.evaluate("window.__road=TTRBathTrack.point");by_hand(page)
    page.evaluate('__frames(Array(32).fill(100))');drive(20);v=page.evaluate(VIEW);(out/'bathroom.png').write_bytes(page.screenshot(type='png',timeout=90000))
    d=v['data'];check('Bagno Sprint is in 3D as well, on its final map, with the shortcut still closed',label=='CIRCUITO PRONTO' and v['stage']=='block' and
        v['on'] and d['palco']['circuito']=='bagno-sprint' and d['palco']['errore'] is None and d['scorciatoiaAperta'] is False and v['t']>1.5 and
        d['palco']['triangoli']>50000 and page.evaluate(BATH)==[3850,7817,False],[label,v,page.evaluate(BATH)]);page.wait_for_function('window.TTRBathG41Veste')
    t=v['t'];page.evaluate("document.getElementById('palco3d').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");page.wait_for_timeout(300)
    drive(14);v=page.evaluate(VIEW);(out/'bathroom-2d.png').write_bytes(page.screenshot(type='png'))
    check('Without WebGL the bathroom race goes on in 2D, on the same map',v['game']=='visible' and not v['on'] and v['t']>t+.8 and v['stage']!='block' and
        page.evaluate(BATH)==[3850,7817,True],[v,page.evaluate(BATH)])
    finger('touchEnd');down=False;page.evaluate('window.__road=null');page.evaluate('__letGo()')
    page.evaluate("document.getElementById('pauseBtn').click()");page.evaluate("document.getElementById('exitRace').click()");page.wait_for_timeout(500)
    choices,label=choose(page,4);page.wait_for_timeout(600);v=page.evaluate(VIEW)
    check('The other circuits stay in 2D',choices==2 and v['game']=='visible' and v['stage']!='block' and v['data'] is None,[choices,v])
    check('and desk and bathroom are back on their first maps for everything that is not in 3D',page.evaluate(BATH)==[3850,7570,False],page.evaluate(BATH));context.close()
    # Who has not asked for less motion sees the whole track first: lights and countdown start when the camera has reached the cars.
    context,page=open_page(motion='no-preference');choose(page,0);page.evaluate('__frames([])');page.wait_for_function('__queued()>0',polling=20)
    HIGH="[+TTRPalco3D._palco.cam.position.y.toFixed(1),!!document.getElementById('palcoLuci')]";seen=[]
    for _ in range(32): page.evaluate('__frames([100])');seen.append(page.evaluate(HIGH))
    # The page has run some frames by itself before the clock is taken over: what counts is that it comes down, stops, and only then the light goes on.
    first=next(i for i,q in enumerate(seen) if q[1]);heights=[q[0] for q in seen];check('The camera is still, next to the cars, when the first light comes on',
        heights[0]>heights[-1]+3 and heights==sorted(heights,reverse=True) and first>=2 and heights[first-1]==heights[-1]<20,seen);context.close()
    context,page=open_page("const own=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,...a){return k==='webgl2'?null:own.call(this,k,...a);};")
    choices,label=choose(page,0);page.wait_for_timeout(600);v=page.evaluate(VIEW)
    check('Without WebGL2 the game says so and races in 2D',label=='Vista 3D non disponibile: si corre in 2D' and v['game']=='visible' and v['data'] is None,[label,v])
    page.evaluate("document.getElementById('pauseBtn').click()");page.evaluate("document.getElementById('exitRace').click()");page.wait_for_timeout(500)
    memory=context.new_cdp_session(page);memory.send('Performance.enable');memory.send('HeapProfiler.enable')
    def held(trips): # What is still alive after opening the menu again that many times.
        for _ in range(trips): page.evaluate("window.dispatchEvent(new Event('ttr:career-close'))");page.wait_for_timeout(120)
        page.wait_for_timeout(600)
        for _ in range(3): memory.send('HeapProfiler.collectGarbage')
        now={m['name']:m['value'] for m in memory.send('Performance.getMetrics')['metrics']};return now['Nodes'],now['JSEventListeners']
    before,after=held(2),held(8);check('Going back to the menu leaves no old menu behind',after[0]-before[0]<100 and after[1]-before[1]<20,[before,after])
    context.close();check('No uncaught exceptions',not errors,errors);browser.close()
server.shutdown();(out/'browser-report.json').write_text(json.dumps({'count':len(checks),'checks':checks},indent=2,ensure_ascii=False)+'\n')
print(json.dumps({'status':'PASS','count':len(checks)}))
