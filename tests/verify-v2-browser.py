"""RC39 FIX16 browser smoke: actual career screens, real local gateway, no production."""
from pathlib import Path
import sys,os,subprocess,tempfile,time,socket,json,urllib.request,re
from playwright.sync_api import sync_playwright
repo=Path(sys.argv[1]).resolve();out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
with socket.socket() as sock:
 sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
url=f'http://127.0.0.1:{port}';checks=[]
def check(name,condition=True):
 assert condition,name
 checks.append(name);print('PASS: '+name,flush=True)
with tempfile.TemporaryDirectory(prefix='fix16-test-') as tmp:
 env=os.environ.copy()
 for k in ('TTR_RC25_SINGLE_SLOT','TTR_RC25_BACKUP_CONFIRMED','TTR_R45_PUBLIC','TTR_LAB_PACED_LOOP','TTR_LAB_ROOM_SLICE_MS','TTR_LAB_SNAPSHOT_HZ','TTR_LAB_SNAPSHOT_FAST','TTR_MAX_ROOMS','TTR_MAX_ACTIVE_RACES','TTR_MAX_QUEUE'):env.pop(k,None)
 env.update(PORT=str(port),TTR_R45_REAL_PLAY='1',TTR_R45_ISOLATED='1',TTR_RC25_ORIGIN=url,TTR_DATA_DIR=tmp+'/ttr-rc25-test-data')
 with (out/'gateway.log').open('w') as log:
  server=subprocess.Popen(['node','start.cjs'],cwd=repo,env=env,stdout=log,stderr=subprocess.STDOUT)
  try:
   for _ in range(120):
    try:
     with urllib.request.urlopen(url+'/health',timeout=2) as r:assert json.load(r)['ok'];break
    except Exception:
     if server.poll() is not None:raise RuntimeError('Gateway exited')
     time.sleep(.15)
   else:raise RuntimeError('Gateway startup timeout')
   with sync_playwright() as pw:
    b=pw.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage']);ctx=b.new_context(viewport={'width':926,'height':428},device_scale_factor=1,is_mobile=True,has_touch=True,service_workers='block')
    ctx.route(re.compile(r'^https?://(?!'+re.escape('127.0.0.1:'+str(port))+r'/)'),lambda r:r.abort())
    page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.set_default_timeout(12000)
    try:
     page.goto(url+'/',wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRCareerCore',timeout=30000)
     page.evaluate("document.getElementById('splash').style.setProperty('display','none','important');document.getElementById('languageScreen').hidden=false")
     page.locator('#languageScreen [data-lang=it]').click();page.locator('#r24Panel .r44-tutorial-welcome .r44-tutorial-skip').click();page.evaluate('TTRCareer.open()')
     page.locator('#careerScreen [data-action="tier:0"]').click();page.locator('#careerScreen [data-action="track:1"]').click()
     check('Elimination career preparation shows 3 points and what counts online',page.locator('#careerScreen .c19-event').evaluate("e=>e.textContent.includes('3 punti')&&!e.textContent.includes('non certificato')&&e.querySelector('[data-online-note]').textContent.length>20"));page.screenshot(path=str(out/'career-elimination.png'))
     page.locator('#careerScreen [data-action=back]').click();page.locator('#careerScreen [data-action="track:2"]').click();check('Desk Drift monomodel shows Scatto GT',page.locator('#careerScreen .c19-event-map').evaluate("e=>e.textContent.includes('Monomarca')") and 'scatto.png' in page.locator('#careerScreen .c19-picker img').get_attribute('src'));page.locator('#careerScreen [data-action=nextCar]').click();check('Monomodel cannot select a different car','scatto.png' in page.locator('#careerScreen .c19-picker img').get_attribute('src'));page.screenshot(path=str(out/'career-monomodel.png'))
     # Start via the actual preparation/loading UI, not an injected race state.
     page.locator('#careerScreen [data-action=start]').click();page.wait_for_function("!document.getElementById('ttrLaunchRace').disabled && !document.getElementById('loadingTrack').hidden",timeout=90000);page.locator('#ttrLaunchRace').click();page.wait_for_function("window.TTRDebug?.getState()?.mode==='career'",timeout=20000)
     check('Actual Scatto GT career race starts',page.evaluate("()=>{const r=TTRDebug.getState();return r.car==='scatto'&&r.carCount===4&&Number.isFinite(r.x)&&Number.isFinite(r.y)}"));page.wait_for_timeout(3600);check('Actual career race stays alive after countdown',page.evaluate("()=>{const r=TTRDebug.getState();return r&&Number.isFinite(r.speed)&&r.mode==='career'}"));page.evaluate('TTRCareer.close()');page.evaluate('TTRCareer.open()')
     page.locator('#careerScreen [data-action="tier:0"]').click();page.locator('#careerScreen [data-action="track:1"]').click();page.locator('#careerScreen [data-action=start]').click();page.wait_for_function("!document.getElementById('ttrLaunchRace').disabled && !document.getElementById('loadingTrack').hidden",timeout=90000);page.locator('#ttrLaunchRace').click();page.wait_for_function("window.TTREliminationDebug?.state()?.goal===3",timeout=20000)
     check('Actual career elimination starts with four racers and three points',page.evaluate("()=>{const r=TTREliminationDebug.state();return r.goal===3&&r.active.length===4&&r.round===1&&r.points.every(x=>x===0)}"));
     # Deterministic outcome injection through existing test hooks, not a human-driven race.
     outcome=page.evaluate("""()=>{const d=TTREliminationDebug;for(let i=0;i<3;i++){for(const id of d.state().active)if(id!==0&&!d.knockOut(id))return {error:'knockout',round:i};if(!d.award(0))return {error:'award',round:i};TTRDebug.simulate(i===2?3.7:2.4);}return {score:d.state()?.points,medal:TTRCareer.getState().medals['1:race']===true,finishes:TTRCareer.getState().finishes};}""")
     check('Career elimination points produce one saved victory medal (synthetic outcomes)',outcome.get('score',[0])[0]==3 and outcome.get('medal') is True and outcome.get('finishes')==1)
     page.screenshot(path=str(out/'career-elimination-results.png'))
     check('No uncaught exceptions in career screens and started races',not errors)
    except Exception:
     try:page.screenshot(path=str(out/'career-error.png'))
     except Exception:pass
     raise
    finally:b.close()
  finally:
   server.terminate()
   try:server.wait(8)
   except subprocess.TimeoutExpired:server.kill();server.wait()
   (out/'browser-report.json').write_text(json.dumps({'checks':checks,'count':len(checks)},indent=2))
