from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json,os,sys
root=Path(__file__).resolve().parent/'site';origin='https://tiny-track-rivals-online.go.altare.global';out=Path(os.environ.get('TTR_R55_AUDIT_DIR','/tmp/r552-audit'));out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':int(os.environ.get('TTR_AUDIT_W',852)),'height':int(os.environ.get('TTR_AUDIT_H',393))},device_scale_factor=1,service_workers='block',is_mobile=True,has_touch=True)
 ctx.add_init_script("""localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_intro_decision_v1','no');localStorage.setItem('ttr_r45_tutorial_v1','1');""")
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

 page.wait_for_function('window.TTRCareer&&window.TTRR24UI&&window.TTRR28UI&&window.TTRR29&&window.TTRR30',timeout=90000)
 page.evaluate("""()=>{document.getElementById('splash').hidden=true;document.documentElement.classList.remove('fix45-boot-active');TTRI18N.setLang('it');window.dispatchEvent(new CustomEvent('ttr:career-close'));TTRR24UI.close();}""")
 report={}
 def reset():
  page.evaluate("""()=>{for(const id of ['r24Panel','r28Panel','r29Panel','r30Panel','r31Panel','onlineModal','ttrRosterModal','careerScreen','careerMissionsScreen','garageScreen','languageScreen']){const el=document.getElementById(id);if(el)el.hidden=true;}document.querySelectorAll('.r45-rewards-panel,.r45-board,.rc25-select-layer,.ttr-trial-menu').forEach(e=>e.remove());document.getElementById('splash').hidden=true;window.dispatchEvent(new CustomEvent('ttr:career-close'));TTRR24UI.close();}""")
  page.wait_for_timeout(150)
 def click(sel):page.locator(sel).first.evaluate('e=>e.click()')
 def snap(name,sel,action=None,delay=300):
  try:
   if action:action()
   el=page.locator(sel).first;el.wait_for(state='visible',timeout=7000);page.wait_for_timeout(delay)
   page.screenshot(path=str(out/(name+'.png')))
   data=el.evaluate(r"""e=>{let b=e.getBoundingClientRect();const visible=x=>{let r=x.getBoundingClientRect(),s=getComputedStyle(x);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};const norm=x=>{let s=getComputedStyle(x),r=x.getBoundingClientRect(),text=(x.innerText||x.textContent||'').trim().replace(/\s+/g,' ');return {text:text.slice(0,100),class:x.className?.baseVal||x.className,tag:x.tagName,font:s.fontFamily,style:s.fontStyle,transform:s.textTransform,size:s.fontSize,overflow:x.scrollWidth>x.clientWidth+3,rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]}};return {bounds:[b.x,b.y,b.width,b.height],head:[...e.querySelectorAll('h2,h3,.v11-settings-head>b,.v11-prompt,.ttr-roster-head>div>strong')].filter(visible).map(norm),buttons:[...e.querySelectorAll('button')].filter(visible).map(norm),labels:[...e.querySelectorAll('label>span,.eyebrow,.ttr-choice-label,.garage-stat-label')].filter(visible).map(norm),text:[...e.querySelectorAll('p,.r24-sub,.r45-rewards-note')].filter(visible).slice(0,10).map(norm)}}""")
   report[name]=data;print(name,'OK',len(data['head']),len(data['buttons']),flush=True)
  except Exception as ex:report[name]={'error':str(ex).splitlines()[0]};print(name,'ERROR',report[name],flush=True)
 def run(name,sel,action,delay=300):
  reset();snap(name,sel,action,delay)
 run('01-menu','#screen',None)
 run('02-impostazioni','#retroSettings .v11-settings-card',lambda:click('#settingsBtn'))
 for i,mode in enumerate(['race','elimination','trial'],3):
  reset();snap(f'0{i}-{mode}-circuiti','#trackSelect .ttr-track-panel',lambda m=mode:click('#'+m+'Btn'))
  if mode!='trial':snap(f'0{i}-{mode}-config','#raceConfig .ttr-mode-config-card',lambda:click('#trackSelectNext'))
 run('06-carriera','#careerScreen .c19-panel',lambda:page.evaluate('TTRCareer.open()'))
 snap('07-carriera-rookie','#careerScreen .c19-panel',lambda:click('[data-action="tier:0"]'))
 snap('08-carriera-evento','#careerScreen .c19-panel',lambda:click('[data-action="track:0"]'))
 run('09-missioni','#careerScreen .c19-panel',lambda:(page.evaluate('TTRCareer.open()'),click('#careerAllMissions')))
 run('10-garage','#garageScreen .garage-panel',lambda:click('#garageBtn'),delay=600)
 snap('11-collezione','#ttrRosterModal',lambda:click('#ttrRosterOpen'))
 run('12-pilota','#r28Panel .r24-card',lambda:page.evaluate('TTRR28UI.pilot()'))
 run('13-extra','#r28Panel .r24-card',lambda:page.evaluate('TTRR28UI.extra()'))
 run('14-preferenze','#r28Panel .r24-card',lambda:page.evaluate('TTRR28UI.openPreferences(()=>{})'))
 run('15-personalizzazione','#r29Panel .r24-card',lambda:page.evaluate('TTRR29.open(()=>{})'))
 run('16-tutorial','#r24Panel .r24-card',lambda:page.evaluate('TTRR24UI.welcome(true)'))
 run('17-online','#r24Panel .r24-card',lambda:page.evaluate('void TTRR24UI.openOnline()'))
 run('18-eventi','#r30Panel .r24-card',lambda:page.evaluate('TTRR30.events(()=>{})'))
 run('19-account','#r31Panel .r24-card',lambda:page.evaluate('TTRR31.open(()=>{})'))
 run('20-competizioni','#r30Panel .r24-card',lambda:page.evaluate('TTRR30.onlineHub(()=>{})'))
 # Additional subviews, same production components.
 run('21-carriera-collezione','#careerScreen .c19-panel',lambda:(page.evaluate('TTRCareer.open()'),click('[data-action="collection"]')))
 run('22-carriera-statistiche','#careerScreen .c19-panel',lambda:(page.evaluate('TTRCareer.open()'),click('[data-action="stats"]')))
 run('23-pilota-profilo','#r28Panel .r24-card',lambda:(page.evaluate('TTRR28UI.pilot()'),click('#r28Panel .r24-mode:nth-child(1)')))
 snap('24-storico-gare','#r28Panel .r24-card',lambda:click('#r28Panel button:has-text("STORICO GARE")'))
 run('25-trofei','#r28Panel .r24-card',lambda:(page.evaluate('TTRR28UI.pilot()'),click('#r28Panel .r24-mode:nth-child(3)')))
 run('26-record','#r28Panel .r24-card',lambda:(page.evaluate('TTRR28UI.pilot()'),click('#r28Panel .r24-mode:nth-child(4)')))
 run('27-grand-prix','#r28Panel .r24-card',lambda:(page.evaluate('TTRR28UI.extra()'),click('#r28Panel .r24-mode:nth-child(1)')))
 reset();click('#trialBtn');snap('28-prova-tempo-opzioni','.ttr-trial-menu .trial-menu-panel',lambda:click('#trackSelectNext'))
 report['errors']=err;(out/'audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('DONE',len(report),'pageerrors',err,flush=True)
 b.close()
