from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json,os,sys
root=Path(__file__).resolve().parent/'site';origin='https://tiny-track-rivals-online.go.altare.global';out=Path(os.environ.get('TTR_R55_AUDIT_DIR','/tmp/r552-results'));out.mkdir(exist_ok=True)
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

 page.evaluate("""()=>{window.r55ResultFixture=(mode,place=2)=>{
 const profiles=TTRCore.profiles,cars=profiles.slice(0,mode==='trial'?1:8).map((profile,id)=>({id,profile,variantAccent:profile.color,done:true,finishTime:42+id*.43,lapsCompleted:3,p:1,speed:0}));
 const player=cars[Math.min(place-1,cars.length-1)],race={mode,player,cars,finished:true,tutorial:false,trackId:'colazione-turbo',time:player.finishTime,finalClassification:cars.map((c,i)=>({id:c.id,time:c.finishTime,gap:c.finishTime-42,estimated:false}))};
 if(mode==='elimination')race.elim={points:Object.fromEntries(cars.map((c,i)=>[c.id,Math.max(0,7-i)])),goal:7,lastRoundOrder:cars.map(c=>c.id)};
 if(mode==='trial'){const r={carId:player.profile.id,carName:player.profile.name,total:42,laps:[{number:1,time:14,gap:null},{number:2,time:13,gap:-1},{number:3,time:15,gap:2}],bestLap:13};race.trialSaved={r,db:{[r.carId]:{name:r.carName,runs:[{total:r.total,laps:r.laps,bestLap:r.bestLap}],bestLap:r.bestLap}},stored:true,newRecord:true};}
 const noop=()=>{},SND={stopMusic:noop,sfx:noop,music:noop,stopPresentationCue:noop};
 window.r55ResultAPI=TTRRaceResults.create({getRace:()=>race,$:id=>document.getElementById(id),SND,t:k=>TTRI18N.t?.(k)||TTRI18N.ui(k),fmtTime:x=>String(x),hideEliminationUI:noop,profiles,getShowroomStarts:()=>TTRVehicleVisuals.TTRShowroomStarts||{},getMembers:()=>mode==='online'?cars.map((c,i)=>({name:'Pilota '+(i+1),cosmetic:{avatar:i,background:i%6,betaTester:i===0}})):null,flow:{recordCareerResult:()=>null,resultActions:()=>({again:noop,toMenu:noop})},navigation:{}});
 window.r55ResultAPI.showResults();
 };}""")
 for mode,place in [('race',1),('elimination',3),('career',2),('online',7),('trial',1)]:
  reset()
  try:
   page.evaluate('([m,p])=>r55ResultFixture(m,p)',[mode,place])
   if mode!='trial':
    snap(mode+'-podio','.ttr-podium-stage',delay=1200)
    page.evaluate('TTRPodiumR13.dismiss()')
   snap(mode+'-risultato','.resultsPanel',delay=250)
   page.evaluate('r55ResultAPI.cancelMusicTimer()')
  except Exception as ex:report[mode]={'error':str(ex).splitlines()[0]};print(mode,'ERROR',report[mode],flush=True)
 report['errors']=err;(out/'audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('DONE',len(report),'pageerrors',err,flush=True)
 b.close()
