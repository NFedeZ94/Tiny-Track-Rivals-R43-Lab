from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import json,os
root=Path(__file__).resolve().parent/'site';origin='https://tiny-track-rivals-online.go.altare.global';sent=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
 ctx=b.new_context(viewport={'width':852,'height':393},device_scale_factor=1,service_workers='block',is_mobile=True,has_touch=True)
 ctx.add_init_script("""localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_upload_consent_v1','1'); localStorage.setItem('TTR_NEXT_R15H::ttr_diagnostic_intro_decision_v1','yes');""")
 def route(r):
  u=urlparse(r.request.url)
  if u.netloc!='tiny-track-rivals-online.go.altare.global':r.abort();return
  if u.path=='/v1/diagnostics/ingest' and r.request.method=='POST':
   sent.append(r.request.post_data_json);r.fulfill(status=200,content_type='application/json',body='{"ok":true}');return
  try:
   p=(root/u.path.lstrip('/')).resolve()
   if p.is_dir():p=p/'index.html'
   if not p.is_relative_to(root) or not p.is_file():r.fulfill(status=404,body='fixture no endpoint');return
   r.fulfill(path=str(p))
  except Exception:r.abort()
 ctx.route('**/*',route);page=ctx.new_page();err=[];page.on('pageerror',lambda e:err.append(str(e)));page.goto(origin+'/',wait_until='domcontentloaded',timeout=90000)
 page.wait_for_function('window.TTRDiagnosticAuto&&window.TTRR28UI&&window.TTRR29Core',timeout=90000)
 # Use the actual preferences entry point on the live page, not a mock DOM.
 page.evaluate('TTRR28UI.openPreferences(()=>{})')
 d=page.locator('[data-diagnostic-delivery]');d.wait_for(state='attached',timeout=15000)
 print('initial',d.text_content())
 assert 'In attesa: 0' in d.text_content(),d.text_content()
 page.evaluate("""() => {TTRDiagnosticAuto.configure(()=>false); TTRDiagnosticAuto.archive({htmlBuild:'R45-RC35-POST-COLLAUDO-R54-DIAGNOSTICA-QA',raceMode:'career',raceDiscipline:'elimination',trackId:'bagno-sprint',completed:true,wholeRace:{frames:3000},cars:[],playerId:0,podiumDiagnostic:{shown:true,dismissed:true,ready:8,animated:8,failed:0,participants:8}},'12345678-1234-1234-1234-123456789abc')}""")
 page.wait_for_function('TTRDiagnosticAuto.status().lastReceipt>0',timeout=20000)
 print('receipt',d.text_content(),'posts',len(sent))
 assert sent and sent[0]['mode']=='career' and sent[0]['discipline']=='elimination'
 assert 'Ultimo invio confermato' in d.text_content()
 assert len(sent)==1
 page.screenshot(path=os.environ.get('TTR_DIAG_SCREENSHOT','/tmp/r54-prefs.png'))
 assert not err,err;print('PASS: actual preferences, one synthetic Career elimination report, local receipt, no page errors')
 b.close()
