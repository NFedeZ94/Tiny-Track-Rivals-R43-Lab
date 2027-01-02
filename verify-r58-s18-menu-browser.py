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
 # Use actual career UI navigation/selection; synthetic save fixture, never write real user data.
 page.evaluate("""() => {document.querySelectorAll('#orientationLock,#splash,#startupOverlay').forEach(e=>e.hidden=true);TTRCareer.open()}""")

 page.locator('#careerScreen [data-action="tier:0"]').click(force=True)
 assert page.locator('.r58-cuptracks button').count()==4
 assert page.locator('.r58-cuptracks button').first.is_enabled()
 assert page.locator('.r58-cuptracks button').nth(1).is_disabled()
 page.locator('#careerScreen [data-action="r58event:cup-0-0"]').click(force=True)
 assert page.locator('.c19-objectives .c19-objective').count()==3
 for w,h in [(852,393),(667,375),(640,340),(540,320)]:
  page.set_viewport_size({'width':w,'height':h})
  for lang in ['it','en','es','de','fr','pt']:
   page.evaluate('(l)=>{TTRI18N.setLang(l);TTRCareer.render()}',lang)
   p=page.locator('#careerScreen .c19-panel').bounding_box();obj=page.locator('.c19-objectives')
   geom=obj.evaluate('e=>({sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight})')
   assert p['x']>=-1 and p['y']>=-1 and p['x']+p['width']<=w+1 and p['y']+p['height']<=h+1,(w,h,lang,p)
   assert geom['sw']<=geom['cw']+2,(w,h,lang,geom)
 print('PASS 24 viewport/language checks',flush=True)
 page.set_viewport_size({'width':852,'height':393});page.evaluate("TTRI18N.setLang('it');TTRCareer.render()")
 page.evaluate("window.__start=null;window.addEventListener('ttr:career-start',e=>{window.__start={event:TTRCareer.getEvent(),detail:e.detail}}, {capture:true,once:true});")
 page.locator('#careerScreen [data-action=start]').click(force=True)
 result=page.evaluate('window.__start');assert result and result['event']['careerEvent']=='cup-0-0' and result['event']['missionOrder']==58,result
 print('PASS selected event launch',result,flush=True)
 page.wait_for_function('!document.querySelector("#ttrLaunchRace").disabled && !document.querySelector("#loadingTrack").hidden',timeout=90000)
 page.locator('#ttrLaunchRace').evaluate('e=>e.click()')
 page.wait_for_function('window.TTRRacing?.()===true',timeout=90000)
 print('PASS actual 3D career race started',flush=True)
 assert page.locator('#palco3d').count()==1
 assert page.evaluate("TTRCore.profiles.find(x=>x.id==='polvere').color")=='#3a9cda'
 page.locator("#pauseBtn").evaluate("e=>e.click()");page.locator("#exitRace").evaluate("e=>e.click()")
 assert page.locator('#palco3d').count()==1, 'grace period removed canvas too early'
 page.evaluate("TTRCareer.open()")
 page.locator('#careerScreen [data-action=continue]').evaluate('e=>e.click()')
 page.locator('#careerScreen [data-action=start]').evaluate('e=>e.click()')
 page.wait_for_function('!document.querySelector("#ttrLaunchRace").disabled && !document.querySelector("#loadingTrack").hidden',timeout=90000)
 page.locator('#ttrLaunchRace').evaluate('e=>e.click()')
 page.wait_for_function('window.TTRRacing?.()===true',timeout=90000)
 print('PASS quick return during grace',flush=True)
 page.locator("#pauseBtn").evaluate("e=>e.click()");page.locator("#exitRace").evaluate("e=>e.click()")
 page.wait_for_function("!document.getElementById('palco3d')",timeout=30000)
 print('PASS idle renderer actually released',flush=True)
 page.evaluate("TTRCareer.open()")
 page.locator('#careerScreen [data-action=continue]').evaluate('e=>e.click()')
 page.locator('#careerScreen [data-action=start]').evaluate('e=>e.click()')
 page.wait_for_function('!document.querySelector("#ttrLaunchRace").disabled && !document.querySelector("#loadingTrack").hidden',timeout=90000)
 page.locator('#ttrLaunchRace').evaluate('e=>e.click()')
 page.wait_for_function('window.TTRRacing?.()===true && !!document.getElementById("palco3d")',timeout=90000)
 print('PASS real 3D reload after release',flush=True)

 # New browser state exercises a specialization on a visited track.
 page.evaluate('''() => {let C=TTRCareerCore,P=TTRCareerCups,s=P.state58(C.fresh());s.r58.cups[0].legs=[{track:0,order:[0,1,2,3]}];localStorage.setItem(C.STORAGE_KEY,JSON.stringify(P.state58(s)));}''')
 page.reload(wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRCareerCups')
 page.evaluate("""() => {document.querySelectorAll('#orientationLock,#splash,#startupOverlay').forEach(e=>e.hidden=true);TTRCareer.open()}""")
 page.locator('#careerScreen [data-action="tier:0"]').click(force=True)
 page.locator('#careerScreen [data-action="r58tab:special"]').click(force=True)
 page.locator('#careerScreen [data-action="r58event:trial-0"]').click(force=True)
 page.locator('#careerScreen [data-action=start]').click(force=True)
 page.wait_for_function('!document.querySelector("#ttrLaunchRace").disabled && !document.querySelector("#loadingTrack").hidden',timeout=90000)
 page.locator('#ttrLaunchRace').evaluate('e=>e.click()')
 page.wait_for_function('window.TTRRacing?.()===true',timeout=90000)
 print('PASS actual 3D specialization started',flush=True)
 assert not errors,errors
 b.close()
