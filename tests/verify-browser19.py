#!/usr/bin/env python3
"""Exercise actual client screens in Chromium, isolated temporary Node server. No external traffic."""
from pathlib import Path
import sys,os,subprocess,tempfile,time,socket,json,urllib.request,urllib.error,mimetypes,re,faulthandler
faulthandler.enable()
faulthandler.dump_traceback_later(65,repeat=True)
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
repo=Path(sys.argv[1]).resolve(); out=Path(sys.argv[2]).resolve();out.mkdir(parents=True,exist_ok=True)
with socket.socket() as sock:
 sock.bind(('127.0.0.1',0));port=sock.getsockname()[1]
url=f'http://127.0.0.1:{port}'; checks=[]
def check(name,condition=True):
 assert condition,name
 checks.append(name);print('PASS: '+name,flush=True)
def get(path):
 with urllib.request.urlopen(url+path,timeout=3) as r:return json.load(r)
with tempfile.TemporaryDirectory(prefix='rc25-ui-only-') as tmp:
 env=os.environ.copy()
 for k in ('TTR_RC25_SINGLE_SLOT','TTR_RC25_BACKUP_CONFIRMED','TTR_R45_PUBLIC','TTR_LAB_PACED_LOOP','TTR_LAB_ROOM_SLICE_MS','TTR_LAB_SNAPSHOT_HZ','TTR_LAB_SNAPSHOT_FAST','TTR_MAX_ROOMS','TTR_MAX_ACTIVE_RACES','TTR_MAX_QUEUE'):env.pop(k,None)
 env.update(PORT=str(port),TTR_R45_REAL_PLAY='1',TTR_R45_ISOLATED='1',TTR_RC25_ORIGIN=url,TTR_DATA_DIR=tmp+'/ttr-rc25-test-data')
 with (out/'gateway.log').open('w') as log:
  server=subprocess.Popen(['node','start.cjs'],cwd=repo,env=env,stdout=log,stderr=subprocess.STDOUT)
  try:
   for _ in range(120):
    try:
     h=get('/health');break
    except Exception:
     if server.poll() is not None:raise RuntimeError('Gateway exited; inspect gateway.log')
     time.sleep(.15)
   else:raise RuntimeError('Gateway startup timeout')
   check('Actual gateway and cloud health',h['ok'] and h['tickHz']==60 and h['snapshotHz']==30 and h['limits']['activeRaces']==1 and get('/cloud/health')['ok'])
   with sync_playwright() as pw:
    chromium=os.environ.get('TTR_CHROMIUM');b=pw.chromium.launch(**({'executable_path':chromium} if chromium else {}),headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required'])
    ctx=b.new_context(viewport={'width':926,'height':428},device_scale_factor=1,is_mobile=True,has_touch=True,service_workers='block')
    # Test-only capture of native sockets, installed before any page or iframe scripts.
    # No message interception or modification; preserve native constructor/prototype.
    ctx.add_init_script("""(() => {
      const Native = window.WebSocket;
      const sockets = new Set();
      Object.defineProperty(window, '__rc38TestSockets', {value: sockets});
      window.WebSocket = new Proxy(Native, {
        construct(target, args, newTarget) {
          const ws = Reflect.construct(target, args, newTarget);
          sockets.add(ws);
          return ws;
        }
      });
    })();""")
    # Real gateway serves the exact files and API; no external traffic.
    ctx.route(re.compile(r'^https?://(?!'+re.escape('127.0.0.1:'+str(port)) +r'/)'),lambda r:r.abort())
    # Same-origin gateway WebSockets remain enabled; closing every retry can flood the renderer.
    page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(12000)
    active=page
    try:
     page.goto(url+'/',wait_until='domcontentloaded',timeout=90000);page.wait_for_function('window.TTRCareer&&window.TTRR29&&window.TTRR45Rewards&&window.TTRR24UI',timeout=30000)
     # Skip only splash animation in browser automation, not the menus being exercised.
     page.evaluate("document.getElementById('splash').style.setProperty('display','none','important');document.getElementById('languageScreen').hidden=false")
     check('Six original SVG language flags',page.locator('#languageScreen .language-btn svg').count()==6)
     check('Language panels square and violet',page.locator('#languageScreen .lang-panel').evaluate("e=>getComputedStyle(e).borderRadius==='2px'&&getComputedStyle(e).backgroundImage.includes('48, 38, 89')"))
     page.screenshot(path=str(out/'01-language.png'))
     # First-run onboarding is part of the actual user flow: select the language,
     # wait for the real welcome dialog, and use its own Skip Tutorial button.
     page.locator('#languageScreen [data-lang=it]').click()
     page.wait_for_selector('#r24Panel .r44-tutorial-welcome .r44-tutorial-skip',state='visible')
     check('First-run tutorial keeps its two actions and no redundant Back',page.locator('#r24Panel .r44-tutorial-welcome footer button:visible').count()==2 and page.locator('#r24Panel .r44-tutorial-welcome .r24-close:visible').count()==0)
     check('FIX19 tutorial actions upright',page.locator('#r24Panel .r44-tutorial-welcome footer button').evaluate_all("a=>a.length===2&&a.every(e=>getComputedStyle(e).fontStyle==='normal'&&getComputedStyle(e).textTransform==='uppercase')"))
     page.screenshot(path=str(out/'01b-tutorial-welcome.png'))
     page.locator('#r24Panel .r44-tutorial-skip').click()
     page.wait_for_selector('#r24Panel',state='hidden')
     check('Skip tutorial closes welcome using original handler',page.evaluate("localStorage.getItem('ttr_r45_tutorial_v1')==='skipped'"))
     page.evaluate('TTRCareer.open()')
     check('RC39 career Back on right',page.locator('#careerScreen .c19-back').evaluate('e=>{const r=e.getBoundingClientRect(),h=e.parentElement.getBoundingClientRect();return r.left>h.left+h.width*.5&&r.right<=h.right+1}'))
     check('RC39 PRO and MASTER locks horizontally centred',page.locator('#careerScreen .c19-tier:disabled .c19-trophy').evaluate_all('a=>a.length===2&&a.every(e=>Math.abs((e.getBoundingClientRect().left+e.getBoundingClientRect().width/2)-(e.parentElement.getBoundingClientRect().left+e.parentElement.getBoundingClientRect().width/2))<3)'))
     page.locator('#careerScreen [data-action=collection]').click();page.wait_for_selector('#careerScreen .c19-collection')
     check('Career grid: 20 authentic images',page.locator('.c19-collection .rc25-car-thumb').count()==20)
     page.wait_for_function("[...document.querySelectorAll('.c19-collection .rc25-car-thumb')].every(i=>i.complete&&i.naturalWidth>0)",timeout=30000)
     check('Four unlocked and sixteen locked; one status icon per card',page.locator('.c19-collection button:not(:disabled)').count()==4 and page.locator('.c19-collection button:disabled').count()==16 and page.locator('.c19-collection .rc25-car-state').count()==20)
     check('One Back in collection',page.locator('#careerScreen [data-action=back]:visible').count()==1)
     check('All 20 cards fit without vertical scroll',page.locator('.c19-collection').evaluate('e=>e.scrollHeight<=e.clientHeight+1'))
     check('Locked cars are black silhouettes',page.locator('.c19-collection button:disabled .rc25-car-thumb').evaluate_all("a=>a.length===16&&a.every(e=>getComputedStyle(e).filter.includes('brightness(0)'))"))
     page.screenshot(path=str(out/'02-career-collection.png'))
     page.locator('#careerScreen [data-action=back]').click();page.locator('#careerScreen [data-action=missions]:visible').click();check('Mission pages have reward silhouette',page.locator('.rc25-mission-pages article').count()==3 and page.locator('.rc25-mission-reward.locked img').count()==1 and page.locator('.rc25-mission-reward.locked img').evaluate("e=>getComputedStyle(e).filter.includes('brightness(0)')"));page.wait_for_function("[...document.querySelectorAll('.rc25-mission-reward img')].every(i=>i.complete&&i.naturalWidth>0)");check('Mission objective is beside its type',page.locator('.rc25-mission-pages article').evaluate_all("a=>a.every(e=>{const t=e.querySelector('.rc25-mission-type'),c=e.querySelector('.rc39ui-mission-copy');if(!t||!c)return false;const r=t.getBoundingClientRect(),q=c.getBoundingClientRect();return q.left>=r.right&&Math.abs(q.top+q.height/2-r.top-r.height/2)<3&&c.scrollWidth<=c.clientWidth+2})"));page.screenshot(path=str(out/'02b-missions.png'))
     for i in range(12):
      page.locator('[data-action=missionNext]').click();assert page.locator('.rc25-mission-pages').get_attribute('data-page')==str(i+1);assert page.locator('.rc25-mission-pages').evaluate('e=>e.scrollHeight<=e.clientHeight+1&&[...e.children].every(a=>a.scrollHeight<=a.clientHeight+2)')
     check('All 13 mission pages without vertical overflow',page.locator('.rc25-mission-pages article').count()==4 and page.locator('.rc25-mission-reward.locked img').count()==4 and page.locator('[data-action=missionNext]').is_disabled());page.screenshot(path=str(out/'02c-special-missions.png'));page.locator('#careerScreen [data-action=back]').click();page.locator('#careerScreen [data-action=collection]').click()
     page.locator('#careerScreen [data-action=back]').click();page.locator('#careerScreen [data-action=stats]').click();check('Career stats 6 cards, one Back',page.locator('.c19-stats>div').count()==6 and page.locator('#careerScreen [data-action=back]:visible').count()==1)
     check('Statistics icons and violet',page.locator('.rc25-stat-icon').count()==6 and page.locator('.c19-stats>div').first.evaluate("e=>getComputedStyle(e).backgroundImage.includes('59, 48, 92')"));page.screenshot(path=str(out/'03-career-statistics.png'))
     page.locator('#careerScreen [data-action=back]').click();page.locator('#careerScreen [data-action="tier:0"]').click();check('Career tracks: four cards, single Back',page.locator('.c19-track').count()==4 and page.locator('#careerScreen [data-action=back]:visible').count()==1)
     check('Career track cards visibly violet',page.locator('.c19-track').evaluate_all("a=>a.length===4&&a.every(e=>getComputedStyle(e).backgroundImage.includes('73, 57, 110'))"));check('FIX5 mission medals are square',page.locator('.c19-medal').evaluate_all("a=>a.length===12&&a.every(e=>getComputedStyle(e).borderRadius==='2px')"));page.screenshot(path=str(out/'03b-career-tracks.png'))
     page.locator('#careerScreen [data-action="track:0"]').click();check('Career preparation: 3 objectives, thumbnail, one Back',page.locator('.c19-objective').count()==3 and page.locator('.c19-picker .rc25-car-thumb').count()==1 and page.locator('#careerScreen [data-action=back]:visible').count()==1)
     prior=page.locator('.c19-picker img').get_attribute('src');page.locator('[data-action=nextCar]').click();check('Changing car updates thumbnail',page.locator('.c19-picker img').get_attribute('src')!=prior);page.wait_for_function("(()=>{const i=document.querySelector('.c19-picker img');return i&&i.complete&&i.naturalWidth>0&&i.getBoundingClientRect().width>=38;})()",timeout=15000);check('Next vehicle thumbnail actually loaded');page.locator('[data-action=prevCar]').click();check('Previous car restores thumbnail',page.locator('.c19-picker img').get_attribute('src')==prior)
     page.wait_for_function("(()=>{const i=document.querySelector('.c19-picker .rc25-car-thumb');if(!i||!i.complete||!i.naturalWidth)return false;const r=i.getBoundingClientRect(),s=getComputedStyle(i);return r.width>=38&&r.height>=28&&r.left>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&s.visibility==='visible'&&Number(s.opacity)>0&&s.display!=='none';})()",timeout=15000)
     check('Career preparation thumbnail actually decoded and visible');check('FIX5 vehicle selector aligned to minimap',page.locator('.c19-picker').evaluate("e=>{const a=e.getBoundingClientRect(),b=document.querySelector('.c19-event-map').getBoundingClientRect();return Math.abs(a.left-b.left)<3&&Math.abs(a.right-b.right)<3}"))
     page.screenshot(path=str(out/'04-career-prepare.png'));page.evaluate('TTRCareer.close()')
     # Avatar editor is the real UI. The test only changes a draft and cancels.
     page.evaluate('TTRR28UI.pilot()');check('FIX5 no separate edit profile tile',page.locator('#r28Panel .r30-home button').count()==4)
     pilot=page.locator('#r28Panel');home=pilot.locator('.r30-home')
     def pilot_x(label):
      x=pilot.locator('header .rc25-modal-x:visible');x.wait_for()
      check('FIX19 '+label+' single X',pilot.locator('header button:visible').count()==1 and x.inner_text()=='✕' and pilot.locator('footer button:visible').evaluate_all("a=>a.every(e=>!e.textContent.includes('INDIETRO'))"));return x
     home.locator('button').filter(has_text='PROFILO PILOTA').click();pilot_x('profile');page.screenshot(path=str(out/'fix19-pilot-profile.png'))
     pilot.locator('footer button:visible').filter(has_text='STORICO GARE').click();pilot_x('history').click()
     pilot.locator('header h2').filter(has_text='PROFILO PILOTA').wait_for();pilot_x('profile return').click();home.wait_for()
     for label in ('TROFEI','RECORD'):
      home.locator('button').filter(has_text=label).click();pilot_x(label).click();home.wait_for()
     page.evaluate('TTRR28UI.close();TTRR29.open()');page.wait_for_selector('#r29Panel .rc25-select-trigger');page.wait_for_timeout(150)
     check('Avatar: four custom selectors, no native picker visible',page.locator('#r29Panel .rc25-select-trigger').count()==4 and page.locator('#r29Panel select:visible').count()==0)
     check('Avatar: one X and Save',page.locator('#r29Panel .rc25-modal-x:visible').count()==1 and page.locator('#r29Panel .r24-primary:visible').count()==1)
     (out/'cta-computed.json').write_text(json.dumps(page.evaluate("()=>[document.querySelector('#r29Panel .r24-primary'),document.getElementById('garageSelect')].map(e=>{const s=getComputedStyle(e);return {background:s.backgroundImage,border:s.borderTopColor,color:s.color,radius:s.borderRadius}})"),indent=2))
     check('Save has same gradient, border and text color as Garage',page.locator('#r29Panel .r24-primary').evaluate("e=>{const a=getComputedStyle(e),b=getComputedStyle(document.getElementById('garageSelect'));return a.backgroundImage===b.backgroundImage&&a.backgroundImage.includes('255, 242, 122')&&a.borderTopColor===b.borderTopColor&&a.color===b.color}"))
     page.screenshot(path=str(out/'05a-save.png'));page.locator('#r29Panel .rc39-name-edit').click();page.locator('#r29Panel .rc39-name-row input').fill('UiOffline');check('FIX5 nickname editing inside Personalizza',page.locator('#r29Panel .rc39-name-row input').input_value()=='UiOffline' and not page.locator('#r24Panel').is_visible())
     s=page.locator('#r29Panel select').first;old=s.evaluate('e=>e.value');page.locator('#r29Panel .rc25-select-trigger').first.click();page.wait_for_selector('.rc25-select-card');check('Custom picker opens in game',page.locator('.rc25-select-card').count()==1);page.screenshot(path=str(out/'05-avatar-custom.png'))
     page.locator('.rc25-select-options button:not(:disabled):not([aria-pressed=true])').first.click();check('Selected option updates original state',s.evaluate('e=>e.value')!=old)
     page.locator('#r29Panel .rc25-select-trigger').last.click();page.wait_for_selector('.rc25-select-card');check('Locked titles stay disabled',page.locator('.rc25-select-options button:disabled').count()>0);check('Locked titles use the career outline SVG, not an emoji',page.locator('.rc25-select-options button:disabled').evaluate_all("a=>a.length>0&&a.every(e=>!!e.querySelector('svg.rc39ui-title-lock')&&!e.textContent.includes('🔒'))"));page.screenshot(path=str(out/'06-titles.png'));page.keyboard.press('Escape');check('Escape closes only custom picker',page.locator('.rc25-select-layer').count()==0 and page.locator('#r29Panel').is_visible());page.locator('#r29Panel .rc25-back-label:visible').click();check('Avatar X returns',not page.locator('#r29Panel').is_visible())
     page.evaluate("TTRR45Rewards.garage(TTRVehicleRoster.find(v=>v.id==='scatto'))");page.wait_for_selector('.r45-rewards-garage');page.wait_for_timeout(100)
     check('Livery: only original and Gold Champion',page.locator('.r45-rewards-garage .r45-rewards-tile').count()==2 and 'Black & Gold' not in page.locator('.r45-rewards-garage').inner_text())
     check('Livery fits viewport; one X',page.locator('.r45-rewards-card').evaluate('e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1}') and page.locator('.r45-rewards-card .rc25-modal-x:visible').count()==1)
     check('FIX5 Gold Champion swatch beside title',page.locator('.rc39-gold-title').evaluate("e=>{const a=e.querySelector('strong').getBoundingClientRect(),b=e.querySelector('.r45-reward-swatch').getBoundingClientRect();return b.left>=a.right&&Math.abs((a.top+a.bottom-b.top-b.bottom)/2)<4}"));page.screenshot(path=str(out/'07-liveries.png'));page.locator('.r45-rewards-card .rc25-back-label:visible').click()
     page.evaluate("document.getElementById('garageScreen').hidden=false;document.getElementById('ttrRosterOpen').click()");page.wait_for_selector('#ttrRosterModal:not([hidden])');check('Garage header controls violet',page.locator('#garageScreen .garage-header button').evaluate_all("a=>a.length===3&&a.every(e=>{const s=getComputedStyle(e);return s.backgroundImage.includes('73, 57, 110')&&['rgb(228, 188, 98)','rgb(255, 224, 76)'].includes(s.borderTopColor)&&s.borderRadius==='2px';})"));check('Garage collection detail squared violet',page.locator('.ttr-roster-detail').evaluate("e=>getComputedStyle(e).borderRadius==='2px'&&getComputedStyle(e).backgroundImage.includes('59, 48, 92')"));page.screenshot(path=str(out/'08-garage-collection.png'));page.locator('#ttrRosterClose').click();check('Collection X closes modal',not page.locator('#ttrRosterModal').is_visible())
     page.evaluate("document.getElementById('garageScreen').hidden=true;TTRModeTrial.menu(TTRCore.profiles,TTRCore.profiles[0],()=>{})")
     page.wait_for_selector('.ttr-trial-menu .trial-menu-panel');check('Time trial violet squared panel, one Back',page.locator('.ttr-trial-menu .trial-menu-panel').evaluate("e=>getComputedStyle(e).borderRadius==='2px'&&getComputedStyle(e).backgroundImage.includes('48, 38, 89')") and page.locator('.ttr-trial-menu [data-back]:visible').count()==1)
     check('Time trial secondary buttons visibly violet',page.locator('.ttr-trial-menu .menu-row button:not([data-start])').evaluate_all("a=>a.length>=1&&a.every(e=>getComputedStyle(e).backgroundImage.includes('73, 57, 110')&&getComputedStyle(e).borderRadius==='2px')"))
     def nav_style(loc):
      return loc.evaluate("e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return {background:s.backgroundImage,border:s.borderTopColor,radius:s.borderRadius,font:s.fontFamily,weight:s.fontWeight,style:s.fontStyle,size:s.fontSize,height:r.height,text:e.textContent.trim()}}")
     reference_nav=nav_style(page.locator('.ttr-trial-menu [data-back]'))
     check('FIX19 trial Back arrow and purple gold style',reference_nav['text']=='← INDIETRO' and '73, 57, 110' in reference_nav['background'] and reference_nav['border']=='rgb(228, 188, 98)' and reference_nav['style']=='normal')
     check('Trial Back is in heading and proportional',page.locator('.ttr-trial-menu [data-back]').evaluate("e=>e.parentElement.tagName==='H2'&&e.getBoundingClientRect().height<=45"));trial_styles=page.locator('.ttr-trial-menu').evaluate("e=>[e.querySelector('[data-start]'),e.querySelector('[data-ghost][aria-pressed=true]')].map(b=>{const s=getComputedStyle(b);return {background:s.backgroundImage,border:s.borderTopColor,color:s.color,radius:s.borderRadius}})");(out/'trial-cta-computed.json').write_text(json.dumps(trial_styles,indent=2));garage_style=json.loads((out/'cta-computed.json').read_text())[1];check('Trial active selection and launch match menu gradient',all(s==garage_style and s['radius']=='2px' and '255, 242, 122' in s['background'] for s in trial_styles));page.screenshot(path=str(out/'12-time-trial.png'));page.locator('.ttr-trial-menu [data-back]').click();check('Time trial Back closes menu',page.locator('.ttr-trial-menu').count()==0)
     page.evaluate("document.getElementById('settingsBtn').click()")
     page.wait_for_selector('#retroSettings[open]');page.wait_for_selector('#closeSettings.rc25-modal-x')
     check('Settings uses only X and one Preferences launcher, no inline marker',page.locator('#closeSettings').inner_text()=='✕' and page.locator('#rc39uiPreferences:visible').count()==1 and page.locator('#retroSettings .rc39-marker-settings').count()==0)
     mount=page.evaluate('window.TTRSettingsMount11||null');(out/'settings-mount.json').write_text(json.dumps(mount,indent=2));check('FIX11 settings mounted by original initializer with five rows',bool(mount and mount.get('ok') and mount.get('rows')==5 and mount.get('source')=='settings-init'));
     page.wait_for_selector('#retroSettings .rc39s-home:visible')
     check('FIX9 settings home hides audio sliders and report actions',page.locator('#volMaster:visible').count()==0 and page.locator('#ttrPerfExport:visible').count()==0 and page.locator('#rc39AudioSettings:visible').count()==1 and page.locator('#rc39DiagnosticSettings:visible').count()==1)
     check('FIX9 typography settings title italic and command upright',page.locator('#retroSettings .v11-settings-head>b').evaluate("e=>getComputedStyle(e).fontStyle==='italic'") and page.locator('#rc39AudioSettings').evaluate("e=>getComputedStyle(e).fontStyle==='normal'"))
     for width,height in [(926,428),(844,390),(956,415)]:
      page.set_viewport_size({'width':width,'height':height});page.wait_for_timeout(100)
      for view,button in [('home',None),('audio','#rc39AudioSettings'),('diagnostic','#rc39DiagnosticSettings')]:
       if button:page.locator(button).click()
       if view=='home':check(f'FIX9 five equal ordered full-width rows {width}x{height}',page.locator('.rc39s-home').evaluate("e=>{const a=[...e.children];if(a.length!==5||a.map(n=>n.querySelector('button')?.id||n.id).join(',')!=='ttrSettingsLanguageButton,ttrQuality,rc39AudioSettings,rc39DiagnosticSettings,rc39uiPreferences')return false;const r=a.map(n=>n.getBoundingClientRect());return r.every((q,i)=>Math.abs(q.left-r[0].left)<=1&&Math.abs(q.width-r[0].width)<=1&&Math.abs(q.height-r[0].height)<=1&&q.height>=32&&(!i||q.top>=r[i-1].bottom))}"))
       if view=='home':
        check(f'FIX12 quality text contained {width}x{height}',page.locator('.rc39s-home').evaluate("e=>{const b=e.querySelector('#ttrQuality'),v=b?.querySelector('.ttr-quality-value');if(!v||!v.textContent.trim())return false;const row=b.closest('.rc39s-choice').getBoundingClientRect(),br=b.getBoundingClientRect(),r=document.createRange();r.selectNodeContents(v);const a=[...r.getClientRects()];return a.length===1&&a[0].width>20&&a[0].left>=br.left-1&&a[0].right<=br.right-12&&a[0].top>=row.top+1&&a[0].bottom<=row.bottom-1}"))
        check(f'FIX12 localized quality labels fit {width}x{height}',page.locator('.rc39s-home').evaluate("e=>{const b=e.querySelector('#ttrQuality'),v=b?.querySelector('.ttr-quality-value');if(!v)return false;const old=v.textContent,labels=['AUTOMATICA','ELEVATA','BILANCIATA','RISPARMIO ENERGETICO','AUTOMATIC','HIGH','BALANCED','POWER SAVING','AUTOMÁTICA','ALTA','EQUILIBRADA','AHORRO DE ENERGÍA','AUTOMATISCH','HOCH','AUSGEWOGEN','ENERGIESPAREN','AUTOMATIQUE','ÉLEVÉE','ÉQUILIBRÉE','ÉCONOMIE D’ÉNERGIE','POUPANÇA DE ENERGIA'];try{return labels.every(t=>{v.textContent=t;return (e=>{const b=e.querySelector('#ttrQuality'),v=b?.querySelector('.ttr-quality-value');if(!v||!v.textContent.trim())return false;const row=b.closest('.rc39s-choice').getBoundingClientRect(),br=b.getBoundingClientRect(),r=document.createRange();r.selectNodeContents(v);const a=[...r.getClientRects()];return a.length===1&&a[0].width>20&&a[0].left>=br.left-1&&a[0].right<=br.right-12&&a[0].top>=row.top+1&&a[0].bottom<=row.bottom-1})(e)})}finally{v.textContent=old}}"))
       if view=='diagnostic':check(f'FIX12 diagnostic grid aligned {width}x{height}',page.locator('.rc39s-diagnostic').evaluate("e=>{const a=[...e.querySelectorAll('.ttr-diagnostic-actions>button')].map(b=>b.getBoundingClientRect());return a.length===4&&a.every(r=>Math.abs(r.width-a[0].width)<=1&&Math.abs(r.height-a[0].height)<=1)&&Math.abs(a[0].top-a[1].top)<=1&&Math.abs(a[2].top-a[3].top)<=1&&Math.abs(a[0].left-a[2].left)<=1&&Math.abs(a[1].left-a[3].left)<=1&&a[2].top>=a[0].bottom}"))
       check(f'FIX9 {view} fits {width}x{height}',page.locator('#retroSettings .v11-settings-card').evaluate("e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&e.scrollWidth<=e.clientWidth+2&&e.scrollHeight<=e.clientHeight+2}"))
       if width==926:page.screenshot(path=str(out/f'fix9-{view}.png'))
       if button:page.locator('#closeSettings').click();page.wait_for_selector('#retroSettings .rc39s-home:visible')
     page.set_viewport_size({'width':926,'height':428});page.locator('#rc39AudioSettings').click();check('FIX9 audio keeps four controls and original mute/test',page.locator('.rc39s-audio input[type=range]:visible').count()==4 and page.locator('#menuMute:visible').count()==1 and page.locator('#audioTest:visible').count()==1)
     muted=page.evaluate('TTRSound.getSettings().muted');page.locator('#menuMute').click();page.wait_for_function('(m)=>TTRSound.getSettings().muted!==m',arg=muted);page.locator('#menuMute').click();page.wait_for_function('(m)=>TTRSound.getSettings().muted===m',arg=muted);page.locator('#closeSettings').click();check('FIX9 audio original mute callback and return',page.locator('.rc39s-home:visible').count()==1)
     page.locator('#rc39AudioSettings').click();original_mute=page.evaluate('TTRSound.status().muted')
     if not original_mute:page.locator('#menuMute').click()
     page.wait_for_function("TTRSound.status().muted && document.getElementById('audioStatus').textContent==='AUDIO DISATTIVATO'")
     check('FIX14 audio OFF shows AUDIO DISATTIVATO',page.locator('#menuMute').get_attribute('aria-pressed')=='false');page.screenshot(path=str(out/'fix14-audio-off.png'));page.locator('#closeSettings').click();check('FIX14 audio overview OFF agrees with detail',page.locator('#rc39AudioSettings .rc39s-value').inner_text()=='OFF')
     page.locator('#rc39AudioSettings').click();page.locator('#menuMute').click();page.wait_for_function("!TTRSound.status().muted && document.getElementById('audioStatus').textContent!=='AUDIO DISATTIVATO'");check('FIX14 audio ON restores live audio status',page.locator('#menuMute').get_attribute('aria-pressed')=='true');page.locator('#closeSettings').click();check('FIX14 audio overview ON agrees with detail',page.locator('#rc39AudioSettings .rc39s-value').inner_text()=='ON')
     if original_mute:page.locator('#rc39AudioSettings').click();page.locator('#menuMute').click();page.locator('#closeSettings').click()
     check('FIX14 all six localized muted messages',page.evaluate("()=>{const l=TTRI18N.getLang(),expected=['AUDIO DISATTIVATO','SOUND OFF','SONIDO DESACTIVADO','TON AUS','SON DÉSACTIVÉ','ÁUDIO DESATIVADO'];try{return ['it','en','es','de','fr','pt'].every((x,i)=>{TTRI18N.setLang(x);return TTRI18N.t('audioDisabled')===expected[i]})}finally{TTRI18N.setLang(l)}}"))
     page.locator('#rc39DiagnosticSettings').click();check('FIX9 diagnostic retains four actions and toggle',page.locator('.rc39s-diagnostic .ttr-diagnostic-actions button:visible').count()==4 and page.locator('#ttrPerfToggle:visible').count()==1)
     old=page.locator('#ttrPerfToggle').is_checked();page.locator('#ttrPerfToggle').set_checked(not old);check('FIX9 diagnostics persists',page.evaluate("localStorage.getItem('ttr_perf')")==('0' if old else '1'));page.locator('#ttrPerfToggle').set_checked(old);page.locator('#ttrPerfHistoryClear').click();page.wait_for_selector('.ttr-settings-choice-layer:visible');page.locator('.ttr-settings-choice-layer .ttr-settings-choice-grid button').first.click();check('FIX9 clear history confirmation can cancel',page.locator('.rc39s-diagnostic:visible').count()==1);page.locator('#closeSettings').click()
     page.locator('#ttrSettingsLanguageButton').click();page.wait_for_selector('.ttr-settings-choice-layer:visible');check('FIX9 original language selector has six choices',page.locator('.ttr-settings-choice-grid button').count()==6);page.locator('.ttr-choice-close').click();page.locator('#ttrQuality').click();page.wait_for_selector('.ttr-settings-choice-layer:visible');check('FIX9 original graphics selector has four choices',page.locator('.ttr-settings-choice-grid button').count()==4);page.locator('.ttr-choice-close').click()
     page.screenshot(path=str(out/'12b-settings.png'));page.locator('#rc39uiPreferences').click();page.wait_for_selector('#r28Panel .r28-settings:visible');check('Preferences reachable from Settings',not page.locator('#retroSettings').evaluate('e=>e.open'))
     pref=page.locator('#r28Panel .rc39-preferences-card:visible');pref.wait_for();check('Preferences includes seven controls (six existing plus touch steering), storage actions and one marker',pref.locator('.r28-settings select').count()==7 and pref.locator('.r33-offline').count()==2 and pref.locator('.rc39-marker-settings').count()==1 and pref.locator('footer button:visible').count()==2)
     check('Touch steering R3 starts from the D-pad that follows the finger; fixed pad and arrows are choices',page.evaluate("(()=>{const s=document.getElementById('r28TouchSteering'),c=document.getElementById('controls').dataset;return !!s&&[...s.options].map(o=>o.value).join()==='follow,fixed,arrows'&&s.value==='follow'&&c.steer==='dpad'&&c.pad==='follow';})()"))
     # The arrows stay chosen for the rest of the run: the real online race below must show the D-pad all the same.
     page.evaluate("()=>{const s=document.getElementById('r28TouchSteering');s.value='arrows';s.dispatchEvent(new Event('change',{bubbles:true}));}")
     check('Touch steering R2 arrows apply offline at once and are remembered',page.evaluate("document.getElementById('controls').dataset.steer==='arrows'&&TTRSteering.prefs(localStorage.getItem(TTRSteering.KEY)).steering==='arrows'"))
     check('FIX14 Preferences typography follows hierarchy',pref.evaluate("e=>getComputedStyle(e.querySelector('header h2')).fontStyle==='italic'&&[...e.querySelectorAll('.r28-setting>span,.rc25-select-trigger,.rc39-marker-group-label,.rc39-marker-controls button')].every(n=>getComputedStyle(n).textTransform==='uppercase'&&getComputedStyle(n).fontStyle==='normal')&&![...e.querySelectorAll('p')].some(n=>n.textContent.includes('Solo opzioni locali'))"))
     pref.locator('.rc25-select-trigger').first.wait_for()
     for i in range(7):
      expected=pref.locator('.r28-settings select').nth(i).get_attribute('aria-label');assert expected
      pref.locator('.r28-settings .rc25-select-trigger').nth(i).click();page.wait_for_selector('.rc25-select-card:visible');check(f'FIX14 preference selector {i+1} has semantic title',page.locator('.rc25-select-card h3').text_content()==expected and page.locator('.rc25-select-card h3').evaluate("e=>getComputedStyle(e).textTransform==='uppercase'"));
      if i==6:page.screenshot(path=str(out/'fix14-theme-title.png'))
      page.keyboard.press('Escape');page.wait_for_selector('.rc25-select-card',state='detached')
     check('Marker preferences controls',pref.locator('.rc39-marker-swatch').count()==8 and pref.locator('.rc39-marker-choices').count()==3 and pref.locator('.rc39-marker-group-label').count()==3)
     check('Marker sizes use full localized words',pref.locator('[data-marker-field=size] button').all_text_contents()==['Piccolo','Medio','Grande'])
     check('Marker selected options use shared garage CTA style',pref.locator('.rc39-marker-controls button[aria-pressed=true]').evaluate_all("a=>a.length===4&&a.every(b=>{const s=getComputedStyle(b);return s.backgroundImage.includes('255, 242, 122')&&s.borderTopColor==='rgb(255, 250, 213)'&&s.borderRadius==='2px'})"))

     for width,height in [(926,428),(844,390),(956,415)]:
      page.set_viewport_size({'width':width,'height':height});page.wait_for_timeout(120)
      check(f'Preferences fits {width}x{height} without clipping',pref.evaluate("e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&e.scrollHeight<=e.clientHeight+2&&e.scrollWidth<=e.clientWidth+2&&[...e.querySelectorAll('button:not([data-rc25-nav-hidden]):not([hidden])')].filter(b=>b.getClientRects().length).every(b=>{const q=b.getBoundingClientRect();return q.left>=r.left-1&&q.right<=r.right+1&&q.top>=r.top-1&&q.bottom<=r.bottom+1})}"));page.screenshot(path=str(out/f'12b-preferences-{width}x{height}.png'))
     page.set_viewport_size({'width':926,'height':428});pref.locator('.rc39-marker-swatch').last.click();check('Marker color changes and persists',page.evaluate("TTRR45Markers.getPreferences().color===7&&JSON.parse(localStorage.getItem('ttr_rc39_marker_v1')).color===7"));pref.locator('[data-marker-field=size] button').last.click();pref.locator('[data-marker-field=shape] button').last.click();check('Marker size and shape change through Preferences',page.evaluate("TTRR45Markers.getPreferences().size===2&&TTRR45Markers.getPreferences().shape==='triangle'"));pref.locator('.rc39-marker-reset').click();check('Marker reset restores defaults',page.evaluate("TTRR45Markers.getPreferences().color===0&&TTRR45Markers.getPreferences().size===1&&TTRR45Markers.getPreferences().shape==='chevron'&&TTRR45Markers.getPreferences().enabled"))
     check('FIX5 Preferences closes with X',pref.locator('header button:visible').inner_text()=='✕');page.evaluate("document.getElementById('r28Panel').style.setProperty('padding-left','48px','important');document.getElementById('r28Panel').style.setProperty('padding-right','40px','important')");check('FIX5 Preferences asymmetric safe area',pref.evaluate("e=>{const r=e.getBoundingClientRect();return r.left>=48&&r.right<=innerWidth-40+1&&e.scrollWidth<=e.clientWidth+2}"));page.evaluate("document.getElementById('r28Panel').style.removeProperty('padding-left');document.getElementById('r28Panel').style.removeProperty('padding-right')");page.screenshot(path=str(out/'12b-preferences.png'));page.locator('#r28Panel header button:visible').click();page.wait_for_selector('#retroSettings[open]');check('Preferences Back returns to Settings');page.locator('#rc39uiPreferences').click();page.wait_for_selector('#r28Panel .rc39-preferences-card:visible');check('Preferences reopen with one marker and seven controls (six original plus touch steering)',page.locator('#r28Panel .rc39-marker-settings').count()==1 and page.locator('#r28Panel .r28-settings select').count()==7);page.locator('#r28Panel header button:visible').click();page.wait_for_selector('#retroSettings[open]');page.locator('#closeSettings').click()
     page.evaluate('TTRR28UI.extra()');page.wait_for_selector('#r28Panel .rc25-modal-x:visible');check('Extra uses X',page.locator('#r28Panel .rc25-modal-x:visible').count()==1);check('Extra has just Grand Prix and Driving School',page.locator('#r28Panel .rc39ui-extra-grid button').count()==2 and 'GRAND PRIX' in page.locator('#r28Panel .rc39ui-extra-grid').inner_text() and 'SCUOLA DI GUIDA' in page.locator('#r28Panel .rc39ui-extra-grid').inner_text());check('FIX9 Extra title italic and commands upright',page.locator('#r28Panel header h2').evaluate("e=>getComputedStyle(e).fontStyle==='italic'") and page.locator('#r28Panel .rc39ui-extra-grid button').evaluate_all("a=>a.every(e=>getComputedStyle(e).fontStyle==='normal')"));page.screenshot(path=str(out/'12c-extra.png'));page.locator('#r28Panel .rc39ui-extra-grid button').filter(has_text='GRAND PRIX').click();page.locator('#r28Panel .r28-grid button').first.wait_for();page.locator('#r28Panel .r28-grid button').first.click();page.locator('#r28Panel .rc25-select-trigger').wait_for();page.locator('#r28Panel .rc25-select-trigger').click();page.wait_for_selector('.rc25-select-card:visible');check('FIX14 Grand Prix difficulty selector has semantic title',page.locator('.rc25-select-card h3').text_content()==page.evaluate("TTRI18N.t('difficulty')"));page.screenshot(path=str(out/'fix14-grand-prix-title.png'));page.keyboard.press('Escape');page.evaluate('TTRR28UI.close()');page.wait_for_selector('#r28Panel',state='hidden')
     for mode,btn in [('race','raceBtn'),('elimination','eliminationBtn')]:
      page.evaluate(f"document.getElementById('{btn}').click()")
      page.wait_for_selector('#trackSelect:not([hidden])');check('FIX19 '+mode+' track selector Back matches trial',nav_style(page.locator('#trackSelectBack'))==reference_nav);page.locator('#trackSelectNext').click();page.wait_for_selector('#raceConfig:not([hidden])')
      check('FIX19 '+mode+' setup Back matches trial',nav_style(page.locator('#raceConfigCancel'))==reference_nav)
      check(mode+' config: single choice control per field and violet track tile',page.locator('#raceConfig').evaluate("e=>!e.querySelector('.rc25-select-trigger')&&[...e.querySelectorAll('.ttr-mode-fields select')].every(s=>!s.getClientRects().length)&&getComputedStyle(e.querySelector('#raceSelectedTrack')).backgroundColor==='rgb(57, 46, 88)'"))
      check(mode+' config: Back in heading and selected style',page.locator('#raceConfig').evaluate("e=>e.querySelector('header #raceConfigCancel')&&[...e.querySelectorAll('.ttr-mode-choice-group button[aria-pressed=true]')].every(b=>getComputedStyle(b).backgroundImage.includes('255, 242, 122')&&getComputedStyle(b).borderRadius==='2px')"))
      group=page.locator('#difficultyArcadeChoices');group.locator('button[data-value="0.9"]').click();check('FIX15 '+mode+' easy selects 0.90',page.locator('#difficulty').input_value()=='0.9')
      group=page.locator('#difficultyArcadeChoices');group.locator('button[data-value="1.13"]').click();check(mode+' actual difficulty select changes',page.locator('#difficulty').input_value()=='1.13')
      page.screenshot(path=str(out/('12c-'+mode+'-config.png')));page.locator('#raceConfigCancel').click();page.locator('#trackSelectBack').click()
     # Use the same shell and same-origin iframe as a real online player. No forced DOM opening.
     print('STEP: open embedded lobby',flush=True)
     # Create a disposable real cloud account via the actual client API; never expose tokens.
     check('Synthetic cloud account registered',page.evaluate("async()=>{const cloud=TTRR31Cloud.create({url:TTR_R31_CONFIG.url,store:localStorage});const r=await cloud.register('UiPilot',{avatar:0});return !!r.profile&&cloud.hasSession();}"))
     # Who uses the arrows is told once that online is D-pad only, before the menu.
     page.evaluate("()=>{setTimeout(()=>TTRR24UI.openOnline(),0);}");page.wait_for_function("document.querySelector('#r24Panel h2')?.textContent==='CONFIGURAZIONE COMPETITIVA'",timeout=12000)
     check('Competitive setting notice fits and explains the D-pad',page.locator('#r24Panel .r24-card').evaluate("e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1&&e.scrollHeight<=e.clientHeight+2&&e.textContent.includes('Tu usi le frecce')}"));page.screenshot(path=str(out/'12b-competitive.png'))
     page.locator('#r24Panel .r24-primary').click();page.wait_for_selector('#r24Panel .r24-grid .r24-mode:visible');page.evaluate('TTRR24UI.close()')
     page.evaluate("()=>{setTimeout(()=>TTRR24UI.openOnline(),0);}");page.wait_for_selector('#r24Panel .r24-grid .r24-mode:visible');check('Competitive notice is shown once; its rule stays in the Online menu',page.locator('#r24Panel .r24-grid .r24-mode').count()==6 and 'SOLO D-PAD' in page.locator('#r24Panel .r24-grid .r24-mode').last.inner_text())
     page.wait_for_function("document.querySelector('#r24Panel .r44-quality')?.dataset.quality==='good'||['medium','poor'].includes(document.querySelector('#r24Panel .r44-quality')?.dataset.quality)",timeout=12000);check('FIX15 real gateway responds to menu ping')
     page.screenshot(path=str(out/'fix15-online-status.png'))
     check('Online retains rewards and exposes Competitions',page.locator('#r24Panel').get_by_text('RICOMPENSE ONLINE',exact=True).is_visible() and page.locator('#r24Panel').get_by_text('COMPETIZIONI',exact=False).count()>=1)
     page.locator('#r24Panel .r24-mode').filter(has_text='COMPETIZIONI').click();page.wait_for_selector('#r30Panel:not([hidden])');page.screenshot(path=str(out/'12c-competitions.png'));page.locator('#r30Panel header button:visible').click();page.wait_for_selector('#r24Panel .r24-grid .r24-mode:visible');check('Competitions returns to Online');page.evaluate('TTRR24UI.close()')
     page.evaluate("TTRR45Rewards.shop(()=>{})");page.wait_for_selector('.r45-rewards-grid .rc25-chest-art svg');check('Three distinct volume-styled chest illustrations',page.locator('.r45-rewards-grid .rc25-chest-art svg').count()==3);page.wait_for_selector('.r45-rewards-card .rc25-modal-x:visible');check('RC39 three chests branded TTR',page.locator('.rc25-chest-art svg text').evaluate_all("a=>a.length===3&&a.every(e=>e.textContent==='TTR')"));check('FIX6 Racing Crates distinct tiers and valid gradients',page.locator('.r45-rewards-grid .rc25-chest-art svg').evaluate_all("a=>{const ids=a.flatMap(s=>[...s.querySelectorAll('linearGradient')].map(e=>e.id));return a.length===3&&a.every(s=>s.dataset.crateStyle==='racing-paddock'&&[...s.querySelectorAll('[fill]')].filter(e=>e.getAttribute('fill').startsWith('url(#')).every(e=>s.contains(document.getElementById(e.getAttribute('fill').slice(5,-1)))))&&new Set(a.map(s=>s.dataset.tier)).size===3&&ids.length===new Set(ids).size}"));page.screenshot(path=str(out/'12d-shop.png'));page.locator('.r45-rewards-card .rc25-modal-x:visible').click();page.wait_for_selector('.r45-rewards-panel',state='detached')
     page.evaluate('TTRR45Rewards.open(()=>{})');page.wait_for_selector('.rc39-rewards-home .rc39ui-trial')
     check('RC39 rewards card stays inside viewport',page.locator('.rc39-rewards-home').evaluate('e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1}'))
     check('RC39 rewards body fits at 926 x 428',page.locator('.rc39-rewards-home .r45-rewards-body').evaluate('e=>e.scrollHeight<=e.clientHeight+2&&e.scrollWidth<=e.clientWidth+2'))
     check('Rewards have five tiles and three drop lines inside chest',page.locator('.rc39ui-reward-grid > .r45-rewards-tile').count()==5 and page.locator('.rc39ui-chest .rc39ui-drop small').count()==3)
     check('Reward chest order is CASSE then DROP then all three actions',page.locator('.rc39ui-chest').evaluate("e=>{const a=[...e.children],d=a.indexOf(e.querySelector('.rc39ui-drop')),t=a.findIndex(x=>x.tagName==='STRONG'),buttons=a.filter(x=>x.tagName==='BUTTON');return t>=0&&t<d&&buttons.length===3&&buttons.every(b=>a.indexOf(b)>d)&&buttons[0].textContent.includes('APRI CASSA')&&buttons[1].textContent.includes('COLLEZIONE EFFETTI')&&buttons[2].textContent.includes('NEGOZIO')&&buttons[0].getBoundingClientRect().top>=a[d].getBoundingClientRect().bottom-1}"))
     page.screenshot(path=str(out/'12e-rewards.png'));page.locator('.rc39ui-trial button').click();page.wait_for_selector('.r45-board-card:visible');check('Trial reward tile opens real Trial ranking',page.locator('.r45-board-tabs button[aria-pressed=true]').inner_text().upper()=='PROVA A TEMPO')
     for width,height in [(956,415),(844,390),(926,428)]:
      page.set_viewport_size({'width':width,'height':height});page.wait_for_timeout(120)
      check(f'Rankings safe margins {width}x{height}',page.locator('.r45-board-card').evaluate('e=>{const r=e.getBoundingClientRect();return r.left>=innerWidth*.069&&r.right<=innerWidth*.931&&r.top>=7&&r.bottom<=innerHeight-7}'))
      check('Ranking selection uses square menu gradient',page.locator('.r45-board-tabs button[aria-pressed=true]').evaluate("e=>getComputedStyle(e).borderRadius==='2px'&&getComputedStyle(e).backgroundImage.includes('255, 242, 122')"));page.screenshot(path=str(out/f'12f-rankings-{width}x{height}.png'))
     page.locator('.r45-board-card header button:visible').click();page.wait_for_selector('.rc39-rewards-home .rc39ui-trial');check('Rankings Back restores rewards');page.locator('.rc39-rewards-home .rc25-modal-x:visible').click();page.wait_for_selector('.r45-rewards-panel',state='detached')
     # Schedule normal account verification / entry asynchronously, not a blocking cross-frame call.
     page.evaluate("()=>{setTimeout(()=>TTRR24UI.openOnline({kind:'private',mode:'race'}),0);}")
     print('STEP: wait for iframe',flush=True)
     page.wait_for_selector('iframe.r44-live-visible',state='visible',timeout=30000)
     live=page.locator('iframe.r44-live-visible').element_handle().content_frame()
     assert live is not None
     print('STEP: wait for embedded adapter',flush=True)
     live.wait_for_function("window.TTRR44Embedded?.enabled&&window.TTRR44Embedded.active()")
     print('STEP: wait for real lobby controls',flush=True)
     live.wait_for_selector('#onlineTrackArcade',state='visible',timeout=12000);live.wait_for_selector('#onlineClose',state='visible',timeout=12000)
     print('STEP: wait for WebSocket handshake',flush=True)
     live.wait_for_function("document.getElementById('onlineStatus')?.textContent.includes('Server connesso')",timeout=15000)
     check('Real gateway accepted a WebSocket',get('/health')['wsAdmission']['accepted']>=1)
     check('Online separators use gold',live.locator('.online-head').evaluate("e=>getComputedStyle(e).borderBottomColor==='rgb(228, 188, 98)'&&getComputedStyle(document.querySelector('.online-footer')).borderTopColor==='rgb(228, 188, 98)'"))
     live.locator('#onlineCode').click();live.wait_for_function("()=>{const s=TTRSound.status();return s.context==='running'&&!s.muted&&['menu','onlineLobby'].includes(s.mode)}",timeout=15000);check('Online audio starts in embedded context after user interaction')
     live.wait_for_selector('#onlineModal .rc25-select-trigger',state='visible',timeout=12000)
     page.screenshot(path=str(out/'09a-online-entry.png'),timeout=5000)
     check('Online: redundant direct menu exit hidden',live.locator('#r24MainReturn').count()==1 and not live.locator('#r24MainReturn').is_visible() and live.locator('#onlineClose').is_visible())
     check('Online CPU picker custom and no native select visible',live.locator('#r45CpuDifficulty').count()==1 and live.locator('#r45CpuDifficulty').evaluate("e=>e.dataset.rc25Select==='1'&&!e.getClientRects().length") and live.locator('#onlineModal select:visible').count()==0 and live.locator('#onlineModal .rc25-select-trigger:visible').count()==2)
     check('Online fields violet and square',live.locator('#onlineName').evaluate("e=>getComputedStyle(e).backgroundColor==='rgb(50, 40, 78)'&&getComputedStyle(e).borderRadius==='2px'") and live.locator('#onlineCode').evaluate("e=>getComputedStyle(e).backgroundColor==='rgb(50, 40, 78)'"))
     check('Private create and join are inside viewport and configuration',live.locator('.online-config').evaluate("e=>{const r=e.getBoundingClientRect();return ['onlineCreate','onlineJoin'].every(id=>{const b=document.getElementById(id).getBoundingClientRect();return b.width>0&&b.height>0&&b.top>=r.top&&b.bottom<=r.bottom+1&&b.right<=innerWidth+1&&b.bottom<=innerHeight+1})}"))
     cpu=live.locator('#r45CpuDifficulty');live.locator('#r45CpuDifficulty + .rc25-select-trigger').click();live.wait_for_selector('.rc25-select-card');check('CPU selector opens three game-owned choices',live.locator('.rc25-select-options button').count()==3);check('RC39 CPU choices uppercase and tick',live.locator('.rc25-select-options button').evaluate_all("a=>a.every(e=>getComputedStyle(e).textTransform==='uppercase')&&a.some(e=>e.getAttribute('aria-pressed')==='true'&&getComputedStyle(e,'::after').content.includes('✓'))"));live.locator('.rc25-select-options button:not(:disabled):not([aria-pressed=true])').first.click();check('CPU choice preserves actual select state',cpu.evaluate("e=>e.value==='easy'"));live.locator('#r45CpuDifficulty + .rc25-select-trigger').click();live.locator('.rc25-select-options button').last.click();check('CPU default can be restored',cpu.evaluate("e=>e.value==='hard'"))
     page.screenshot(path=str(out/'09-online.png'));live.locator('#onlineCarArcade').click();live.wait_for_selector('#onlineChoiceLayer .r44-car-picker');live.wait_for_selector('#onlineChoiceLayer .rc25-back-label',state='visible');check('Online vehicle popup: violet, original thumbnails, one X',live.locator('#onlineChoiceLayer .r44-car-picker').evaluate("e=>getComputedStyle(e).backgroundImage.includes('48, 38, 89')") and live.locator('#onlineChoiceLayer .r44-online-car-thumb').count()==4 and live.locator('#onlineChoiceLayer .rc25-modal-x:visible').count()==1)
     check('Rendered online-vehicles buttons all violet and square',live.locator('#onlineChoiceLayer .r44-car-picker').evaluate("e=>{const a=[...e.querySelectorAll('button:not([aria-pressed=true])')];return a.length>0&&a.every(b=>{const s=getComputedStyle(b);return s.backgroundImage.includes('73, 57, 110')&&['rgb(228, 188, 98)','rgb(255, 224, 76)'].includes(s.borderTopColor)&&s.borderRadius==='2px';});}"));page.screenshot(path=str(out/'10-online-vehicles.png'));live.locator('#onlineChoiceLayer .rc25-back-label').click();live.locator('#onlineTrackArcade').click();live.wait_for_selector('#onlineChoiceLayer .rc25-back-label',state='visible');check('Online track popup: 12 tracks and violet',live.locator('#onlineChoiceLayer .ttr-online-choice-grid button').count()==12 and live.locator('#onlineChoiceLayer .ttr-online-choice-box').evaluate("e=>getComputedStyle(e).backgroundImage.includes('48, 38, 89')"));check('Rendered online-tracks buttons all violet and square',live.locator('#onlineChoiceLayer .ttr-online-choice-box').evaluate("e=>{const a=[...e.querySelectorAll('button:not([aria-pressed=true])')];return a.length>0&&a.every(b=>{const s=getComputedStyle(b);return s.backgroundImage.includes('73, 57, 110')&&['rgb(228, 188, 98)','rgb(255, 224, 76)'].includes(s.borderTopColor)&&s.borderRadius==='2px';});}"));page.screenshot(path=str(out/'11-online-tracks.png'));live.locator('#onlineChoiceLayer .rc25-back-label').click();check('Online popup X closes only popup',live.locator('#onlineChoiceLayer').count()==0 and live.locator('#onlineModal').is_visible())
     mode=live.locator('#rc25PrivateMode');live.locator('#rc25PrivateMode + .rc25-select-trigger').click();live.wait_for_selector('.rc25-select-card');check('Private mode picker offers exactly two choices',live.locator('.rc25-select-options button').count()==2);live.locator('.rc25-select-options button').last.click();check('Private elimination selected',mode.evaluate("e=>e.value==='elimination'"));live.locator('#onlineCreate').click();live.wait_for_function("document.getElementById('onlineRoomCode')?.textContent.length===6",timeout=15000);live.wait_for_function("document.getElementById('rc25PrivateMode').disabled&&document.getElementById('rc25PrivateMode').value==='elimination'");check('Private elimination room created with real account on gateway',get('/health')['rooms']==1);page.screenshot(path=str(out/'13-private-elimination.png'));live.locator('#onlineLeave').click();live.wait_for_function("!document.getElementById('onlineRoomCode')?.textContent");
     live.locator('#onlineClose').click();page.wait_for_function('!TTRR44Online.active()&&!document.querySelector("iframe.r44-live-visible")');check('Online Back returns through actual parent shell')
     print('STEP: monomodel eight-player actual game and reconnect',flush=True)
     page.evaluate("()=>{setTimeout(()=>TTRR24UI.openOnline({kind:'private',mode:'race'}),0);}")
     page.wait_for_selector('iframe.r44-live-visible',state='visible',timeout=30000)
     live=page.locator('iframe.r44-live-visible').element_handle().content_frame();assert live is not None
     live.wait_for_selector('#onlineCreate',state='visible',timeout=30000)
     live.wait_for_function("document.getElementById('onlineStatus')?.textContent.includes('Server connesso')",timeout=15000)
     live.wait_for_selector('#rc25PrivateMode + .rc25-select-trigger',state='visible')
     if live.locator('#rc25PrivateMode').input_value()!='race':
      live.locator('#rc25PrivateMode + .rc25-select-trigger').click();live.locator('.rc25-select-options button').first.click()
     fallback=live.evaluate('''async()=>{const old=localStorage.getItem('ttr_quality');try{localStorage.setItem('ttr_quality','low');const ok=await TTRArt70.prepareRace(TTRRaceGrid.duplicateArtPlan(Array(8).fill('scatto')));return {ok,...TTRArt70.paintStats()};}finally{old===null?localStorage.removeItem('ttr_quality'):localStorage.setItem('ttr_quality',old);TTRArt70.leaveRace();}}''');check('Low quality fallback keeps four original atlases',fallback['ok'] and len(fallback['fallback'])==4 and not fallback['generated']);(out/'paint-fallback.json').write_text(json.dumps(fallback,indent=2))
     # Numeric CSS attribute values must be quoted. Use the existing real button.
     capacity8=live.locator('#onlineCapacityButtons button[data-capacity="8"]')
     capacity8.wait_for(state='visible',timeout=12000)
     check('Monomodel host uses Scatto GT',live.locator('#onlineCar').input_value()=='0')
     check('Monomodel capacity button exists and is enabled',capacity8.count()==1 and capacity8.is_enabled())
     capacity8.click()
     check('Monomodel room capacity eight',live.locator('#onlineCapacity').input_value()=='8')
     live.locator('#onlineCreate').click();live.wait_for_function("document.getElementById('onlineRoomCode')?.textContent.length===6",timeout=15000)
     code=live.locator('#onlineRoomCode').inner_text();assert len(code)==6
     ctx.grant_permissions(['clipboard-read','clipboard-write'],origin=url)
     live.locator('#onlineCopy').click();live.wait_for_function("document.getElementById('onlineCopy').textContent==='CODICE COPIATO'",timeout=5000)
     check('FIX15 copy room code without input focus',live.evaluate("document.activeElement?.id!=='onlineCode'"))
     check('FIX15 actual clipboard contains room code',live.evaluate('navigator.clipboard.readText()')==code)
     page.screenshot(path=str(out/'fix15-copy.png'))

     joined=live.evaluate('''async code=>{
      const post=async(route,body={},session)=>{const r=await fetch('/v1/'+route,{method:'POST',headers:{'Content-Type':'application/json',...(session?{Authorization:'Bearer '+session}:{})},body:JSON.stringify(body)});if(!r.ok)throw Error(route+' '+r.status);return (await r.json()).data;};
      window.__rc38Rivals=[];window.__rc38RivalSteer=-1;return Promise.all(Array.from({length:7},async(_,i)=>{const account=await post('register',{name:'RC39 Rival '+(i+1),cosmetic:{avatar:13}}),ticket=await post('race/ticket',{},account.session);
      return new Promise((resolve,reject)=>{const ws=new WebSocket('ws://'+location.host+'/ws-r16');let seq=0,timer=null;const send=d=>ws.send(JSON.stringify({...d,ruleset:'R45-DRIVING-C6'}));const timeout=setTimeout(()=>{ws.close();reject(Error('rival join timeout'));},12000);const rival={ws,errors:[]};window.__rc38Rivals.push(rival);ws.onerror=()=>{clearTimeout(timeout);reject(Error('rival websocket'));};ws.onclose=()=>{clearTimeout(timeout);clearInterval(timer);};ws.onmessage=e=>{try{const m=JSON.parse(e.data);if(m.type==='hello')send({type:'join',code,car:0,ticket:ticket.ticket});if(m.type==='joined'){send({type:'ready',ready:true});clearTimeout(timeout);resolve({slot:m.slot});}if(m.type==='start'){seq=0;send({type:'loaded',track:m.track});}if(m.type==='all_loaded'&&!timer)timer=setInterval(()=>{if(ws.readyState===1)send({type:'input',seq:++seq,steer:window.__rc38RivalSteer,gas:true,brake:false});},50);if(m.type==='error')rival.errors.push(m.message);}catch(e){rival.errors.push(String(e));}};});}));
     }''',code);assert len(joined)==7 and len({x['slot'] for x in joined})==7
     live.wait_for_function("[...document.querySelectorAll('#onlineMembers .online-member>b')].filter(e=>e.textContent.includes('RC39 Rival')).length===7")
     check('RC39 eight real nickname rows have visible text',live.locator('#onlineMembers .online-member:not(.r45-cpu-member)>b').evaluate_all("a=>a.length===8&&a.every(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>15&&r.height>0&&s.visibility==='visible'&&s.display!=='none'&&s.opacity!=='0'})"))
     check('RC39 own name near avatar',live.locator('.rc39-header-pilot .rc39-pilot-name').evaluate("e=>e.textContent==='UiPilot'&&e.getBoundingClientRect().width>10"))
     live.locator('#onlineReady').click();live.locator('#onlineStart:enabled').wait_for(state='visible',timeout=15000);live.locator('#onlineStart').click()
     # Real simulation, one deadline. Only the seven test drivers change direction.
     # They turn left at lights-out while the browser car keeps going straight.
     probe=Path(__file__).with_name('race-gate-probe.js').read_text()
     observe="""first => {
       const passed=("""+probe+""")();
       const row=window.__rc39GateTrace.at(-1), gates=row.gates;
       const cars=window.TTRDebug?.getCars?.()??[];
       const me=cars.find(c=>c.id===row.slot);
       row.phase=first?'prediction':'eight';
       row.grid=window.TTROnlineDebug?.state()?.gridSlots?.[row.slot]??null;
       row.cars=cars.length;
       row.nearestRendered=me&&cars.length===8
         ? Math.min(...cars.filter(c=>c!==me).map(c=>Math.hypot(c.x-me.x,c.y-me.y))) : null;
       const eight=me && cars.length===8 && new Set(cars.map(c=>c.id)).size===8 &&
         Number.isFinite(row.nearestRendered) && row.rivalStates.length===7 &&
         row.rivalStates.every(x=>x===WebSocket.OPEN) && row.rivalErrors.every(x=>x.length===0);
       if(!eight) return false;
       if(!first){
         if(!(gates.race && gates.connected && gates.loaded && gates.snapshots &&
              gates.frames && gates.ack && gates.finite)) return false;
       }else{
         // The unchanged probe must now pass all eight conditions at once.
         // Displayed distance is additional evidence, never a proxy for prediction.
         if(!passed || row.nearestRendered<180 || row.slot!==first.slot ||
            row.snapshots<=first.snapshots || row.frames<=first.frames || row.ack<=first.ack) return false;
       }
       return {phase:row.phase,ms:row.ms,slot:row.slot,grid:row.grid,cars:row.cars,
               snapshots:row.snapshots,frames:row.frames,ack:row.ack,
               nearestRendered:row.nearestRendered,gates,pass:passed};
     }"""
     live.evaluate("()=>{window.__rc39GateTrace=[]}")
     gate_started=time.monotonic()
     phases={}
     try:
      first=live.wait_for_function(observe,arg=None,polling=100,timeout=60000).json_value()
      first['runningPlayers']=get('/health')['runningPlayers']
      phases['eight']=first
      check('FIX2 eight live participants with advancing race data',first['runningPlayers']==8)
      remaining=60000-int((time.monotonic()-gate_started)*1000)
      if remaining<=0:raise TimeoutError('No time left for local prediction')
      clear=live.wait_for_function(observe,arg=first,polling=100,timeout=remaining).json_value()
      clear['runningPlayers']=get('/health')['runningPlayers']
      phases['prediction']=clear
      check('FIX2 original prediction gate on a clear stretch with all eight connected',
            clear['runningPlayers']==8 and clear['pass'] and clear['gates']['prediction'] and clear['nearestRendered']>=180)
     finally:
      diagnostic={'elapsedSec':round(time.monotonic()-gate_started,3),'phases':phases}
      try:
       samples=live.evaluate("()=>{window.__rc38RivalSteer=0;return window.__rc39GateTrace||[];}")
       diagnostic['samples']=samples
       if samples:
        diagnostic['last']=samples[-1]
        diagnostic['neverTrue']=[k for k in samples[0]['gates'] if not any(x['gates'][k] for x in samples)]
        diagnostic['falseCounts']={k:sum(not x['gates'][k] for x in samples) for k in samples[0]['gates']}
      except Exception as e:diagnostic['captureError']=str(e)
      try:diagnostic['health']=get('/health')
      except Exception as e:diagnostic['healthError']=str(e)
      (out/'monomodel-gate-trace.json').write_text(json.dumps(diagnostic,indent=2))
      print('MONOMODEL GATE:',json.dumps({k:v for k,v in diagnostic.items() if k not in ('samples','health')}),flush=True)
     check('RC38 rendered race receives authoritative updates and predicts local car',get('/health')['runningPlayers']==8)
     variants=live.evaluate("TTRDebug.getVariantSprites()");paint=live.evaluate("TTRArt70.paintStats()");(out/'monomodel-paint.json').write_text(json.dumps({'variants':variants,'paint':paint,'atlas':live.evaluate('TTRArt70.stats()'),'health':get('/health')},indent=2))
     sheet=live.evaluate("()=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.fillStyle='#32284e';x.fillRect(0,0,c.width,c.height);const cars=TTRDebug.getVariantSprites();cars.forEach((v,i)=>{const a=TTRArt70.peek(v.sprite),f=TTRArt70.frame('scatto',-Math.PI/2);x.drawImage(a,(f%8)*128,Math.floor(f/8)*128,128,128,i*128,0,128,128);x.fillStyle='#ffe7a4';x.font='14px sans-serif';x.fillText(v.sprite,i*128+4,150);});return c.toDataURL('image/png').split(',')[1]}");import base64;(out/'eight-scatto-colors.png').write_bytes(base64.b64decode(sheet))
     check('Eight Scatto GT use eight distinct prepared atlases',len(variants)==8 and all(x['model']=='scatto' for x in variants) and len({x['sprite'] for x in variants})==8 and len(paint['generated'])==4 and not paint['fallback'])
     live.wait_for_function("TTRR45Markers.stats().last?.id===TTROnlineDebug.state().slot",timeout=10000);check('Personal extruded marker drawn in actual online race')
     check('Online race is D-pad only even for who chose the arrows offline',live.evaluate("document.getElementById('controls').dataset.steer==='dpad'&&document.getElementById('dpad').getClientRects().length===1&&!document.getElementById('left').getClientRects().length") and page.evaluate("document.getElementById('controls').dataset.steer==='arrows'"))
     # A real finger half way across the pad is half lock, and the authoritative server steers the car by that much.
     live.evaluate("()=>{const slot=TTROnlineDebug.state().slot;window.__dpadSteer=[];window.__rc38Rivals[0].ws.addEventListener('message',e=>{const c=JSON.parse(e.data).state?.cars?.find(c=>c.i===slot);if(c)window.__dpadSteer.push(c.st);});}")
     pad=live.evaluate("(()=>{const r=document.getElementById('dpad').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.width];})()");finger=ctx.new_cdp_session(page)
     thumb=lambda kind,at=None:finger.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[] if at is None else [{'x':pad[0]+at*pad[2],'y':pad[1],'id':0}]})
     thumb('touchStart',0);thumb('touchMove',.14);live.wait_for_function("window.__dpadSteer.at(-1)===.5",timeout=8000)
     check('D-pad half way is half lock on the server',live.evaluate("TTROnlineDebug.state().controls.steer===.5"))
     thumb('touchMove',-.4);live.wait_for_function("window.__dpadSteer.at(-1)===-1",timeout=8000);thumb('touchEnd');live.wait_for_function("window.__dpadSteer.at(-1)===0",timeout=8000)
     check('D-pad full lock and release reach the server',live.evaluate("window.__rc38Rivals.every(r=>!r.errors.length)"))
     check('FIX15 legacy brake pseudo-element disabled',live.locator('#brake').evaluate("e=>getComputedStyle(e,'::before').display==='none'&&getComputedStyle(e,'::before').backgroundImage==='none'"))
     check('FIX15 exit label fits inside button',live.locator('#pauseBtn').evaluate("e=>{const r=document.createRange();r.selectNodeContents(e);const t=r.getBoundingClientRect(),b=e.getBoundingClientRect();return t.left>=b.left-1&&t.right<=b.right+1&&t.top>=b.top-1&&t.bottom<=b.bottom+1}"))
     check('RC39 actual brake control is pictogram with accessible label',live.locator('#brake').evaluate("e=>e.textContent.trim()!=='B/R'&&getComputedStyle(e,'::after').backgroundImage.includes('svg')&&e.getAttribute('aria-label').length>0"))
     page.keyboard.press('ArrowLeft');page.wait_for_timeout(500)
     before=live.evaluate("()=>{const s=TTROnlineDebug.state();return {slot:s.slot,ack:s.net.lastAck,snapshots:s.net.snapshots,frames:s.net.frameCount,prediction:s.prediction};}")
     page.screenshot(path=str(out/'14-rc38-live-race.png'),timeout=5000)
     # Close only the actual game transport, not the synthetic rival's connection.
     transport=live.evaluate("""() => {
       const rivals=window.__rc38Rivals.map(r=>r.ws);
       const captured=window.__rc38TestSockets;
       if (!(captured instanceof Set) || rivals.length!==7 || rivals.some(r=>!captured.has(r)||r.readyState!==WebSocket.OPEN)) throw Error('RC38 test capture: rival socket missing or not open');
       const candidates=[...captured].filter(ws=>!rivals.includes(ws)&&ws.readyState===WebSocket.OPEN&&new URL(ws.url).pathname==='/ws-r16');
       if(candidates.length!==1) throw Error('RC38 test capture: expected one game socket, got '+candidates.length);
       const ws=candidates[0]; window.__rc38ClosedGameSocket=ws;
       ws.close();
       return {gameState:ws.readyState,rivalState:rivals.every(r=>r.readyState===1)?1:0};
     }""")
     check('RC38 closes only the game WebSocket',transport['gameState'] in (2,3) and transport['rivalState']==1)
     live.wait_for_function("before=>{const s=TTROnlineDebug.state();return s?.connected&&s.raceMode==='online'&&s.slot===before.slot&&s.net.reconnects>=1&&s.net.lastAck>before.ack&&s.net.snapshots>before.snapshots;}",arg=before,timeout=30000)
     after=live.evaluate("()=>{const s=TTROnlineDebug.state();return {slot:s.slot,ack:s.net.lastAck,snapshots:s.net.snapshots,frames:s.net.frameCount,reconnects:s.net.reconnects,prediction:s.prediction,rivalErrors:window.__rc38Rivals.flatMap(r=>r.errors)};}")
     socket_proof=live.evaluate("""() => {
       const old=window.__rc38ClosedGameSocket,rivals=window.__rc38Rivals.map(r=>r.ws);
       const fresh=[...window.__rc38TestSockets].filter(ws=>ws!==old&&!rivals.includes(ws)&&ws.readyState===WebSocket.OPEN&&new URL(ws.url).pathname==='/ws-r16');
       return {oldClosed:old.readyState===WebSocket.CLOSED,newGameSockets:fresh.length,rivalOpen:rivals.every(r=>r.readyState===WebSocket.OPEN)};
     }""")
     check('RC38 reconnect uses a new game socket while rival stays connected',socket_proof['oldClosed'] and socket_proof['newGameSockets']==1 and socket_proof['rivalOpen'])
     check('RC38 browser reconnects to same slot and receives advancing acknowledgements',after['slot']==before['slot'] and after['ack']>before['ack'] and not after['rivalErrors'])
     check('RC38 browser race without engine errors or overloads',get('/health')['counters']['engineErrors']==0 and get('/health')['counters']['overloads']==0)
     (out/'rc38-live-race.json').write_text(json.dumps({'scope':'one actual Chromium graphical client and seven synthetic registered participants, local gateway; not a full race or mobile FPS validation','before':before,'after':after,'transport':transport,'socketProof':socket_proof,'pass':True},indent=2))
     page.screenshot(path=str(out/'15-rc38-reconnected.png'),timeout=5000)
     check('No uncaught JavaScript exceptions',not errors)
    except Exception:
     try:active.screenshot(path=str(out/'99-browser-failure.png'),timeout=5000)
     except Exception:pass
     try:
      details=active.evaluate("() => ({visiblePanels:[...document.querySelectorAll('[role=dialog],#careerScreen,#onlineModal')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').map(e=>({id:e.id,classes:e.className})),viewport:[innerWidth,innerHeight],settingsMount:window.TTRSettingsMount11||null,settingsControls:[...document.querySelectorAll('#retroSettings button,#retroSettings select')].map(e=>({id:e.id,tag:e.tagName,parent:e.parentElement?.className})),settingsScripts:[...document.scripts].map(e=>e.src).filter(s=>s.includes('06-game-legacy')||s.includes('rc25-ui-polish'))})")
      (out/'browser-failure-context.json').write_text(json.dumps({'lastCheck':checks[-1] if checks else None,'pageErrors':errors,'context':details},indent=2))
     except Exception:pass
     raise
    finally:b.close()
  finally:
   server.terminate()
   try:server.wait(8)
   except subprocess.TimeoutExpired:server.kill();server.wait()
   (out/'browser-report.json').write_text(json.dumps({'checks':checks,'count':len(checks)},indent=2))
faulthandler.cancel_dump_traceback_later()
print(f'PASS: {len(checks)} browser checks',flush=True)
