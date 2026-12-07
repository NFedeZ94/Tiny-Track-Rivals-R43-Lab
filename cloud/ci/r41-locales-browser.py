#!/usr/bin/env python3
# Actual assembled client, no sockets or asset loading. Verify language at UI construction time.
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os,csv
root=Path(sys.argv[1]);pkg=Path(__file__).parent.parent;html=(root/'index.html').read_text()
rows={r['it']:r for r in csv.DictReader((pkg/'r41-locales.tsv').open(),delimiter='\t')}
lessons={r['id']:r for r in csv.DictReader((pkg/'r41-lessons.tsv').open(),delimiter='\t')}
def script(m):return '<script>'+(root/m[1].split('?')[0]).read_text().replace('</script','<\\/script')+'</script>'
html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',script,html)
html=re.sub(r'<link\b[^>]*\bhref=["\']([^"\']+\.css(?:\?[^"\']*)?)["\'][^>]*>',lambda m:'<style>'+ (root/m[1].split('?')[0]).read_text()+'</style>',html)
shim='''<script>const storage=new Map([['ttr_lang','it'],['ttr_r24_tutorial_v1','seen'],['ttr_r24_profile_draft_v1',JSON.stringify({name:'SALVA',avatar:0})]]);Object.defineProperty(window,'localStorage',{value:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}});Object.defineProperty(window,'sessionStorage',{value:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}});window.requestAnimationFrame=()=>0;window.cancelAnimationFrame=()=>{};</script>''';html=html.replace('</head>',shim+'</head>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);
 for w,h in [(956,440),(667,375)]:
  pp=b.new_page(viewport={'width':w,'height':h});errors=[];pp.route('**/*',lambda route:route.abort());pp.on('pageerror',lambda e:errors.append(str(e)));pp.set_content(html,wait_until='domcontentloaded',timeout=20000);assert not errors,errors
  for lang in ['it','en','es','fr','de','pt']:
   pp.evaluate('l=>TTRI18N.setLang(l)',lang)
   pp.evaluate('TTRR24UI.welcome(true)');assert pp.locator('#r24Panel h2').text_content()==rows['SCUOLA DI GUIDA'][lang];assert pp.locator('#r24Panel button').filter(has_text=rows['INIZIA TUTORIAL'][lang]).count()==1
   pp.evaluate('TTRR24UI.close()');pp.evaluate('TTRR24UI.drawTutorial(TTRR24Core.newTutorial())');assert pp.locator('#r24TutorialHud strong').text_content()==('COMANDI' if lang=='it' else lessons['steer'][lang+'_title']);pp.evaluate('TTRR24UI.resetHud()')
   pp.evaluate('TTRR24UI.openOnline()');assert pp.locator('#r24Panel .r24-mode').count()==4;assert rows['Eliminazione casuale o classificata · verifica nella lobby'][lang] in pp.locator('#r24Panel').text_content();assert 'SALVA' in pp.locator('#r24Panel .r24-row strong').text_content();pp.evaluate('TTRR24UI.close()')
   pp.evaluate('TTRR29.open()');assert pp.locator('#r29Panel h2').text_content()==rows['CREA IL TUO PILOTA'][lang];pp.evaluate('TTRR29.close()')
   pp.evaluate('TTRR31.open()');assert pp.locator('#r31Panel h2').text_content()==rows['ACCOUNT & CLOUD'][lang];pp.evaluate("document.getElementById('r31Panel').hidden=true")
   assert not errors,errors
   print('PASS',w,h,lang,'tutorial, online menu, unchanged nickname, cosmetic and account panels',flush=True)
  pp.close()
 b.close()
