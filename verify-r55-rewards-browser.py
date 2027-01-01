from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json,os,sys
root=Path(__file__).resolve().parent/'site';origin='https://tiny-track-rivals-online.go.altare.global';out=Path(os.environ.get('TTR_R55_PREVIEW_DIR','/tmp/r55-previews'));out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':852,'height':393},device_scale_factor=1,service_workers='block',is_mobile=True,has_touch=True)
 ctx.add_init_script("""localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_intro_decision_v1','no');""")
 def route(r):
  u=urlparse(r.request.url)
  if u.netloc!='tiny-track-rivals-online.go.altare.global':r.abort();return
  try:
   p=(root/u.path.lstrip('/')).resolve()
   if p.is_dir():p=p/'index.html'
   if not p.is_relative_to(root) or not p.is_file():r.fulfill(status=404,body='fixture no endpoint');return
   r.fulfill(path=str(p))
  except Exception:r.abort()
 ctx.route('**/*',route);page=ctx.new_page();err=[];page.on('pageerror',lambda e:err.append(str(e)));page.goto(origin+'/',wait_until='domcontentloaded',timeout=90000)
 page.wait_for_function('window.TTRR45Rewards&&window.TTRR45RewardCatalog&&window.TTRR31Cloud&&window.TTRI18N',timeout=90000)
 page.evaluate("""() => {
 const P={id:'fixture',season:1,rewards:['fx-common-1','fx-rare-1','fx-common-banner-s1'],cosmetic:{effects:{}}};
 const status={chests:0,next:null,nextTier:'standard',nextSeason:1,season:1,owned:P.rewards,counts:{standard:0,rare:0,elite:0},exchange:{balance:0,racePoints:[25,18,15,12,10,8,6,4],prices:{standard:100,rare:250,elite:500},points:{common:25,rare:40,epic:80,legendary:150}},odds:{standard:{common:55,rare:30,epic:12,legendary:3},rare:{rare:85,epic:12,legendary:3},elite:{epic:95,legendary:5}},missions:{daily:0,weekly:0},modes:{race:{played:0,points:0,podiums:0,clean:0,featured:'metrocab'},elimination:{played:0,points:0,podiums:0,wins:0,featured:'lampo'}}};
 window.TTRR31Cloud={...window.TTRR31Cloud,create:()=>({hasSession:()=>true,call:async(a,arg)=>{if(a==='profile')return P;if(a==='rewards/status')return status;if(a==='rewards/equip'){P.cosmetic.effects[arg.kind]=arg.id;return P;}throw Error('fixture '+a);}})};
 window.originalI18N=window.TTRI18N;window.fixtureLang='it';window.TTRI18N={...originalI18N,getLang:()=>fixtureLang};
 }""")
 def coll(wait=True):
  page.evaluate('TTRR45Rewards.collection(()=>{})')
  page.locator('.rc55-collection-filter .rc25-select-trigger').last.wait_for(state='visible',timeout=12000)
  page.locator('.rc55-effect-tile').first.wait_for(state='visible',timeout=12000)
  if wait:page.wait_for_timeout(350)
 def home():
  page.evaluate('TTRR45Rewards.open(()=>{})')
  page.locator('.rc55-chest-summary').wait_for(state='visible',timeout=15000)
  page.wait_for_timeout(350)
 def bounds(selector):
  return page.locator(selector).evaluate("""e=>{let b=e.getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height,sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight}}""")
 home();page.screenshot(path=str(out/'ricompense.png'));print('home',bounds('.rc55-chest-illustration'),bounds('.r45-rewards-body'),flush=True)
 coll();page.screenshot(path=str(out/'personalizzazioni.png'));initial_card=bounds('.r45-rewards-card');print('collection',bounds('.r45-rewards-card'),bounds('.r45-rewards-body'),flush=True)
 triggers=page.locator('.rc55-collection-filter .rc25-select-trigger')
 assert triggers.count()==2 and page.locator('.rc55-collection-filter select:visible').count()==0
 triggers.nth(1).click();page.locator('.rc25-select-layer').wait_for(state='visible',timeout=10000);page.screenshot(path=str(out/'menu-categoria.png'));opts=page.locator('.rc25-select-options button')
 assert opts.count()==5,opts.count()
 opts.nth(2).click();page.wait_for_timeout(300);assert page.locator('.rc55-effect-tile').count()==4
 assert 'BANNER' in triggers.nth(1).inner_text(),triggers.nth(1).inner_text()
 assert bounds('.r45-rewards-card')==initial_card,(initial_card,bounds('.r45-rewards-card'))
 assert page.locator('.rc55-locked').count()==3
 assert page.locator('.rc55-locked img').first.evaluate('e=>getComputedStyle(e).filter').startswith('brightness(0)')
 assert page.locator('.rc55-effect-tile:not(.rc55-locked) img').first.evaluate('e=>getComputedStyle(e).filter')=='none'
 page.screenshot(path=str(out/'banner.png'))
 print('category opened and selected',triggers.nth(1).inner_text(),flush=True)
 checks=[]
 for w,h in [(852,393),(667,375),(640,340),(540,320)]:
  page.set_viewport_size({'width':w,'height':h})
  for lang in ['it','en','es','fr','de','pt']:
   page.evaluate('(l)=>fixtureLang=l',lang);coll()
   assert page.locator('.rc55-effect-tile').count()==10
   card=bounds('.r45-rewards-card');body=bounds('.r45-rewards-body')
   assert card['x']>=-1 and card['x']+card['w']<=w+1 and card['y']>=-1 and card['y']+card['h']<=h+1,(w,h,lang,card)
   assert body['sw']<=body['cw']+2 and body['sh']<=body['ch']+2,(w,h,lang,body)
   assert page.locator('.rc55-single-page').count()==1 and not page.locator('.rc55-single-page').is_visible()
   last=page.locator('.rc55-effect-tile').last.bounding_box();assert last['y']+last['height']<=body['y']+body['h']+2,(w,h,lang,body,last)
   # Explicitly open game-owned category and select first item
   page.locator('.rc55-category-select .rc25-select-trigger').click()
   page.locator('.rc25-select-options button').first.wait_for(state='visible',timeout=5000)
   menu=bounds('.rc25-select-card');assert menu['x']>=-1 and menu['x']+menu['w']<=w+1 and menu['y']>=-1 and menu['y']+menu['h']<=h+1,(w,h,lang,menu)
   page.locator('.rc25-select-options button').nth(2).click()
   page.wait_for_timeout(120);new=bounds('.r45-rewards-card');assert all(abs(new[k]-card[k])<.6 for k in ['x','y','w','h']),(w,h,lang,card,new)
   assert page.locator('.rc55-effect-tile').count()==4
   home();card=bounds('.r45-rewards-card');body=bounds('.r45-rewards-body');assert card['x']>=-1 and card['x']+card['w']<=w+1 and card['y']>=-1 and card['y']+card['h']<=h+1,(w,h,lang,card)
   assert body['sw']<=body['cw']+2,(w,h,lang,body);checks.append([w,h,lang,body['sh'],body['ch']])
 print('PASS 24 landscape viewport/locale combinations across both screens and custom popup',json.dumps(checks),flush=True)
 page.set_viewport_size({'width':390,'height':844});page.wait_for_timeout(350);assert page.locator('#orientationLock').is_visible();print('PASS: existing portrait orientation lock preserved')
 print('pageerrors',err,flush=True);assert not err,err
 b.close()
