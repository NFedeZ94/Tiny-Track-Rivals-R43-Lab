from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json,os
root=Path(__file__).resolve().parent/'site'
out=Path(os.environ.get('TTR_R56_PREVIEW_DIR','/tmp/r56-previews'));out.mkdir(exist_ok=True)
origin='https://tiny-track-rivals-online.go.altare.global'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':852,'height':393},device_scale_factor=1,service_workers='block',is_mobile=True,has_touch=True)
 ctx.add_init_script("""localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_intro_decision_v1','no');localStorage.setItem('ttr_diagnostic_intro_decision_v1','no');""")
 def route(r):
  u=urlparse(r.request.url)
  if u.netloc!='tiny-track-rivals-online.go.altare.global':r.abort();return
  try:
   p=(root/u.path.lstrip('/')).resolve()
   if p.is_dir():p=p/'index.html'
   if not p.is_relative_to(root) or not p.is_file():r.fulfill(status=404,body='fixture no endpoint');return
   r.fulfill(path=str(p))
  except Exception:r.abort()
 ctx.route('**/*',route);page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(origin+'/',wait_until='domcontentloaded',timeout=90000)
 page.wait_for_function('window.TTRCareer&&window.TTRCareerCore.R56&&window.TTRI18N',timeout=90000)
 # Navigate the real arcade mode using menu controls; never contact the live server.
 for mode in ('race','elim'):
  sel='#raceBtn' if mode=='race' else '#eliminationBtn'
  if mode=='elim' and not page.locator(sel).count():sel='#elimBtn'
  page.reload(wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRI18N',timeout=90000)
  page.evaluate("document.querySelectorAll('#orientationLock,#splash,#startupOverlay,#languageScreen').forEach(e=>e.hidden=true)")
  page.locator(sel).evaluate('e=>e.click()')
  page.locator('#trackSelectNext').evaluate('e=>e.click()')
  page.wait_for_function("!document.getElementById('raceConfig').hidden")
  for w,h in [(852,393),(667,375),(640,340),(540,320)]:
   page.set_viewport_size({'width':w,'height':h})
   for lang in ['it','en','es','de','fr','pt']:
    page.evaluate("(l)=>{TTRI18N.setLang(l);document.getElementById('raceConfigCancel').click();document.getElementById('trackSelectNext').click()}",lang)
    panel=page.locator('#raceConfig .ttr-mode-config-card').bounding_box();buttons=page.locator('#difficultyArcadeChoices button')
    assert buttons.count()==4
    assert panel['x']>=-1 and panel['y']>=-1 and panel['x']+panel['width']<=w+1 and panel['y']+panel['height']<=h+1,(mode,w,h,lang,panel)
    for i in range(4):
     button=buttons.nth(i);geo=button.evaluate('e=>({sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight})')
     assert geo['sw']<=geo['cw']+2 and geo['sh']<=geo['ch']+2,(mode,w,h,lang,i,geo)
    for i,v in enumerate(['0.9','1','1.075','1.13']):assert buttons.nth(i).get_attribute('data-value')==v
    buttons.nth(2).evaluate('e=>e.click()');assert page.locator('#difficulty').input_value()=='1.075'
  print('PASS',mode,'24 viewport/language checks + exact options',flush=True)
 assert not errors,errors
 b.close()
