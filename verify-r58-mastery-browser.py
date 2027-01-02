from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import os,json
site=Path(__file__).resolve().parent/'site'
out=Path('/tmp/ttr-r58-mastery-previews');out.mkdir(exist_ok=True)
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
 def load(n):
  page.goto(origin+'/',wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRMasteryRewards')
  page.evaluate('''n=>{const C=TTRCareerCore,P=TTRCareerCups,s=P.state58(C.fresh());s.medals=Object.fromEntries(Array.from({length:n},(_,i)=>[i+':mastery',true]));localStorage.setItem(C.STORAGE_KEY,JSON.stringify(P.state58(s)));}''',n)
  page.reload(wait_until='domcontentloaded',timeout=90000)
  page.wait_for_function('window.TTRCareer&&window.TTRMasteryRewards')
  page.evaluate("document.querySelectorAll('#orientationLock,#splash,#startupOverlay').forEach(e=>e.hidden=true);TTRI18N.setLang('it');TTRCareer.open()")
  page.locator('#careerScreen [data-action=masteryRewards]').evaluate('e=>e.click()')
  page.wait_for_function("document.querySelectorAll('.r58-mastery-card img').length===5&&Array.from(document.querySelectorAll('.r58-mastery-card img')).every(i=>i.complete&&i.naturalWidth>0)")
  assert page.locator('.r58-mastery-card.locked').count()==5-(n//4+(n==12))
  assert page.locator('.r58-mastery-card.locked button:disabled').count()==5-(n//4+(n==12))
  page.screenshot(path=str(out/f'{n:02d}-mastery.png'))
 load(0)
 for n in [8,12]:load(n)
 for w,h in [(852,393),(667,375),(640,340),(540,320)]:
  page.set_viewport_size({'width':w,'height':h})
  for lang in ['it','en','es','de','fr','pt']:
   page.evaluate('(l)=>{TTRI18N.setLang(l);TTRCareer.render()}',lang)
   p=page.locator('#careerScreen .c19-panel').bounding_box();grid=page.locator('.r58-mastery-grid')
   geom=grid.evaluate('e=>({sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight})')
   assert p['x']>=-1 and p['y']>=-1 and p['x']+p['width']<=w+1 and p['y']+p['height']<=h+1,(w,h,lang,p)
   assert geom['sw']<=geom['cw']+2 and geom['sh']<=geom['ch']+2,(w,h,lang,geom)
 print('PASS 24 layout/language combinations',flush=True)
 page.set_viewport_size({'width':852,'height':393});page.evaluate("TTRI18N.setLang('it');TTRCareer.render()")
 for id in ['mastery-campione','mastery-traguardo']:page.locator('#careerScreen [data-action="masteryEquip:'+id+'"]').evaluate('e=>e.click()')
 assert page.evaluate("TTRMasteryRewards.localEffect('emblem').id")=='mastery-campione'
 assert page.evaluate("TTRMasteryRewards.localEffect('trail').id")=='mastery-traguardo'
 assert page.evaluate("TTRRewardArt.local().emblem")=='mastery-campione'
 assert page.evaluate('''async()=>{const p={id:'scatto'};await TTRR37Livery.prepareRace('career',[0],[p],null,0);const car={id:0,profile:p},r={mode:'career',cars:[car],player:car};TTRR37Livery.assign(r);const c=document.createElement('canvas');c.width=192;c.height=84;return car.r45Effects.trail.id==='mastery-traguardo'&&TTRRewardArt.drawFrame(c.getContext('2d'),car.r45Effects.trail,.5,0,0,192,84)&&c.getContext('2d').getImageData(0,0,192,84).data.some(x=>x>0)}''')
 # Local selection is ignored in an online car; only member cosmetic from server can equip.
 assert page.evaluate('''()=>{const p={id:'scatto'},car={id:0,profile:p},r={mode:'online',cars:[car],player:car};TTRR37Livery.assign(r,[{cosmetic:{}}]);return car.r45Effects.trail===null}''')
 page.screenshot(path=str(out/'12-equipped.png'))
 assert not errors,errors
 print('PASS native atlas preload/draw, local equip, online separation and portrait',flush=True);b.close()
