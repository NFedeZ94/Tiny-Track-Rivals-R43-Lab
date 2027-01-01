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
 page.locator('#careerScreen [data-action="tier:0"]').click(force=True);page.locator('#careerScreen [data-action="track:0"]').click(force=True)
 page.wait_for_selector('.r56-objective')
 assert page.locator('.r56-objective').count()==3
 assert page.locator('.r56-objective').nth(1).is_disabled() and page.locator('.r56-objective').nth(2).is_disabled()
 assert page.locator('.r56-objective.selected').count()==1
 page.screenshot(path=str(out/'inizio.png'))
 page.evaluate("""() => {let C=TTRCareerCore,s=C.activate(C.fresh());s.medals['0:race']=true;s.r56Medals=['0:race'];s.wins=1;s.podiums=1;s.finishes=1;localStorage.setItem(C.STORAGE_KEY,JSON.stringify(s));}""")
 page.reload(wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRCareerCore.R56')
 page.evaluate('TTRCareer.open()')
 page.locator('#careerScreen [data-action="tier:0"]').click(force=True);page.locator('#careerScreen [data-action="track:0"]').click(force=True)
 assert page.locator('.r56-objective').nth(1).is_enabled()
 assert page.locator('.r56-objective').nth(2).is_disabled()
 assert page.locator('.r56-objective.selected').get_attribute('data-action')=='mission:challenge'
 page.locator('.r56-objective').first.click(force=True);assert page.locator('.r56-objective.selected').get_attribute('data-action')=='mission:race'
 page.locator('.r56-objective').nth(1).click(force=True)
 page.screenshot(path=str(out/'sfida.png'))
 # No production calls. Verify the event actually emitted includes selected mission in active event.
 page.evaluate("""() => {window.__start=null;window.addEventListener('ttr:career-start',e=>{window.__start={event:TTRCareer.getEvent(),detail:e.detail}}, {capture:true,once:true});}""")
 # Instead of starting actual race for layout tests, check selection and route then start in last check.
 checks=[]
 for w,h in [(852,393),(667,375),(640,340),(540,320)]:
  page.set_viewport_size({'width':w,'height':h})
  for lang in ['it','en','es','de','fr','pt']:
   page.evaluate('(l)=>{TTRI18N.setLang(l);TTRCareer.render()}',lang)
   p=page.locator('#careerScreen .c19-panel').bounding_box();obj=page.locator('.c19-objectives')
   geom=obj.evaluate('e=>({sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight})')
   assert p['x']>=-1 and p['y']>=-1 and p['x']+p['width']<=w+1 and p['y']+p['height']<=h+1,(w,h,lang,p)
   assert geom['sw']<=geom['cw']+2,(w,h,lang,geom)
   assert page.locator('.r56-objective.selected').count()==1
   assert page.locator('.r56-objective').nth(1).inner_text().strip()
   checks.append([w,h,lang,geom['sh'],geom['ch']])
 print('PASS 24 viewport/language checks',json.dumps(checks),flush=True)
 page.set_viewport_size({'width':852,'height':393});page.evaluate("TTRI18N.setLang('it');TTRCareer.render()")
 page.locator('#careerScreen [data-action=start]').click(force=True)
 result=page.evaluate('window.__start');assert result and result['event']['mission']=='challenge' and result['event']['missionOrder']==56,result
 print('PASS selected mission launch',result,flush=True)
 # New outbox records the exact selected stage and not other potential medals.
 queued=page.evaluate('''async () => {
  const C=TTRCareerCore,s=C.activate(C.fresh());s.medals["0:race"]=true;s.r56Medals=["0:race"];
  const event=C.missionEvent(s,0,false,"challenge"),ticket=TTRR45CareerProofs.ticket(event,"scatto",0);
  ticket.scene=C.R51_CAREER_SCENE;
  const record={mode:"career",finished:true,careerVersion:2,eventMode:"race",laps:3,place:1,racerCount:4,trackIndex:0,trackId:event.trackId,boss:false,carId:"scatto",respawns:0,failed:0,shortcuts:0,pickups:3,lapRows:[1,2,3].map(lap=>({lap,shortcuts:0,pickups:1})),scene:ticket.scene};
  await TTRR45CareerProofs.finished({ticket,runs:[[1,0,0,0]],ticks:1,marks:[]},record);
  return new Promise((ok,no)=>{const a=indexedDB.open("ttr_r45_career_proofs_v1",1);a.onerror=no;a.onsuccess=()=>{const d=a.result,q=d.transaction("outbox","readonly").objectStore("outbox").get(ticket.id);q.onsuccess=()=>{d.close();ok(q.result)};q.onerror=no;}})
 }''')
 assert queued['missionOrder']==56 and queued['mission']=='challenge' and queued['medals']==['0:challenge'],queued
 print('PASS durable browser outbox contains only selected medal',queued['medals'],flush=True)
 # Reopen with completed legacy progress, then inspect all twelve current event screens.
 page.evaluate('''() => {let C=TTRCareerCore,s=C.fresh();s.medals=Object.fromEntries(Array.from({length:36},(_,i)=>[Math.floor(i/3)+":"+["race","challenge","mastery"][i%3],true]));s.wins=12;s.podiums=12;s.finishes=12;localStorage.setItem(C.STORAGE_KEY,JSON.stringify(s));}''')
 page.reload(wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRCareerCore.R56')
 page.set_viewport_size({'width':852,'height':393})
 for i in range(12):
  page.evaluate('TTRCareer.open()')
  page.locator('#careerScreen [data-action="tier:'+str(i//4)+'"]').click(force=True);page.locator('#careerScreen [data-action="track:'+str(i)+'"]').click(force=True)
  assert page.locator('.r56-objective').count()==3
  assert page.locator('.r56-objective:disabled').count()==0
  page.locator('.r56-objective').nth(2).click(force=True)
  assert page.locator('.r56-objective.selected').get_attribute('data-action')=='mission:mastery'
  geom=page.locator('.c19-objectives').evaluate('e=>({sw:e.scrollWidth,cw:e.clientWidth,sh:e.scrollHeight,ch:e.clientHeight})')
  assert geom['sw']<=geom['cw']+2,(i,geom)
  if i in [1,3,11]:page.screenshot(path=str(out/('evento-'+str(i)+'.png')))
 print('PASS 12 current circuit event screens and completed mission selection',flush=True)
 print('pageerrors',errors,flush=True);assert not errors,errors
 b.close()
