from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import os,json
site=Path(__file__).resolve().parent/'site'
out=Path('/tmp/ttr-r58-legend-previews');out.mkdir(exist_ok=True)
origin='https://tiny-track-rivals-online.go.altare.global'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':852,'height':393},device_scale_factor=2,service_workers='block',is_mobile=True,has_touch=True)
 ctx.add_init_script("localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_intro_decision_v1','no');localStorage.setItem('ttr_diagnostic_intro_decision_v1','no');")
 def route(r):
  u=urlparse(r.request.url)
  if u.netloc!='tiny-track-rivals-online.go.altare.global':r.abort();return
  try:
   p=(site/u.path.lstrip('/')).resolve()
   if p.is_dir():p=p/'index.html'
   if not p.is_relative_to(site) or not p.is_file():r.fulfill(status=404,body='fixture no endpoint');return
   r.fulfill(path=str(p))
  except Exception:r.abort()
 ctx.route('**/*',route);page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 def begin():
  page.goto(origin+'/',wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRLegendRules')
  page.evaluate("document.querySelectorAll('#orientationLock,#splash,#startupOverlay').forEach(e=>e.hidden=true);TTRI18N.setLang('it');TTRCareer.open()")
 begin();assert page.locator('#careerScreen [data-action=legend]').is_disabled()
 page.evaluate("const C=TTRCareerCore,P=TTRCareerCups,s=P.state58(C.fresh());s.finalWon=true;localStorage.setItem(C.STORAGE_KEY,JSON.stringify(P.state58(s)))")
 begin();assert page.locator('#careerScreen [data-action=legend]').is_enabled()
 page.locator('#careerScreen [data-action=legend]').evaluate('e=>e.click()')
 assert page.locator('.r58-legend-card').count()==6
 page.wait_for_timeout(300)
 page.screenshot(path=str(out/'legend-board.png'))
 for w,h in [(852,393),(667,375),(640,340),(540,320)]:
  page.set_viewport_size({'width':w,'height':h})
  for lang in ['it','en','es','de','fr','pt']:
   page.evaluate('(l)=>{TTRI18N.setLang(l);TTRCareer.render()}',lang)
   p=page.locator('#careerScreen .c19-panel').bounding_box();grid=page.locator('.r58-legend-grid')
   geom=grid.evaluate('e=>({sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight})')
   assert p['x']>=-1 and p['y']>=-1 and p['x']+p['width']<=w+1 and p['y']+p['height']<=h+1,(w,h,lang,p)
   assert geom['sw']<=geom['cw']+2 and geom['sh']<=geom['ch']+2,(w,h,lang,geom)
 print('PASS 24 legend board viewport/language checks',flush=True)
 page.set_viewport_size({'width':852,'height':393});page.evaluate("TTRI18N.setLang('it');TTRCareer.render()")
 page.locator('#careerScreen [data-action="r58event:legend-bagno"]').evaluate('e=>e.click()')
 assert '1:35' in page.locator('.c19-objectives').inner_text()
 page.locator('#careerScreen [data-action=start]').evaluate('e=>e.click()')
 page.wait_for_function('!document.querySelector("#ttrLaunchRace").disabled && !document.querySelector("#loadingTrack").hidden',timeout=90000)
 page.locator('#ttrLaunchRace').evaluate('e=>e.click()')
 page.wait_for_function('window.TTRRacing?.()===true && !!document.getElementById("palco3d")',timeout=90000)
 print('PASS actual advanced Bagno 3D trial start',flush=True)
 page.locator('#pauseBtn').evaluate('e=>e.click()');page.locator('#exitRace').evaluate('e=>e.click()')
 page.evaluate("TTRCareer.open()")
 page.locator('#careerScreen [data-action=legend]').evaluate('e=>e.click()')
 page.locator('#careerScreen [data-action="r58event:legend-colazione"]').evaluate('e=>e.click()')
 page.locator('#careerScreen [data-action=start]').evaluate('e=>e.click()')
 page.wait_for_function('!document.querySelector("#ttrLaunchRace").disabled && !document.querySelector("#loadingTrack").hidden',timeout=90000)
 page.locator('#ttrLaunchRace').evaluate('e=>e.click()')
 page.wait_for_function('window.TTRRacing?.()===true && !!document.getElementById("palco3d")',timeout=90000)
 print('PASS actual advanced 8-car hard race start',flush=True)
 assert not errors,errors
 b.close()
