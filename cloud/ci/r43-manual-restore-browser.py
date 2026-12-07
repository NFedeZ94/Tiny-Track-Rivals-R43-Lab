#!/usr/bin/env python3
# Actual assembled UI with simulated HTTP replies; only navigation reload is intercepted.
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,sys,os
root=Path(sys.argv[1]);html=(root/'index.html').read_text()
def script(m):
 name=m[1].split('?')[0];source=(root/name).read_text()
 if name=='js/42-r31-ui.js':
  assert 'location.reload();' in source
  source=source.replace('location.reload();','window.__r43Reloaded=true;')
 return '<script>'+source.replace('</script','<\\/script')+'</script>'
html=re.sub(r'<script\b[^>]*\bsrc=["\']([^"\']+)["\'][^>]*>\s*</script>',script,html)
html=re.sub(r'<link\b[^>]*\bhref=["\']([^"\']+\.css(?:\?[^"\']*)?)["\'][^>]*>',lambda m:'<style>'+ (root/m[1].split('?')[0]).read_text()+'</style>',html)
shim='''<script>const storage=new Map([['ttr_lang','it'],['ttr_r24_tutorial_v1','seen']]);Object.defineProperty(window,'localStorage',{value:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v)),removeItem:k=>storage.delete(k)}});Object.defineProperty(window,'sessionStorage',{value:{getItem:()=>null,setItem:()=>{},removeItem:()=>{}}});window.requestAnimationFrame=()=>0;window.cancelAnimationFrame=()=>{};</script>''';html=html.replace('</head>',shim+'</head>',1)
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage']);
 for w,h in [(956,440),(667,375)]:
  pp=b.new_page(viewport={'width':w,'height':h});errors=[];pp.route('**/*',lambda route:route.abort());pp.on('pageerror',lambda e:errors.append(str(e)));pp.set_content(html,wait_until='domcontentloaded',timeout=20000);assert not errors,errors
  pp.evaluate('''()=>{const P=TTRR28Core;const local=P.empty();local.settings.controls=85;P.save(localStorage,local);const remote=P.empty();remote.settings.controls=115;remote.totals.races=7;window.__r43Remote=remote;window.TTR_R31_CONFIG={url:'https://staging.example.invalid'};localStorage.setItem(TTRR31Cloud.KEY,JSON.stringify({base:'https://staging.example.invalid',token:'A'.repeat(43)}));window.confirm=()=>true;window.fetch=async (url)=>{const a=String(url).split('/v1/')[1];if(a==='profile')return new Response(JSON.stringify({data:{name:'QA',rating:{race:1000,elimination:1000}}}));if(a==='backup/read')return new Response(JSON.stringify({data:{revision:1,data:{progression:remote}}}));throw Error('Unexpected request '+url);};TTRI18N.setLang('it');TTRR31.open();}''')
  def press(label):
   pp.locator('#r31Panel').get_by_role('button',name=label,exact=True).wait_for(state='attached',timeout=5000)
   pp.locator('#r31Panel').get_by_role('button',name=label,exact=True).evaluate('b=>b.click()')
  press('BACKUP');press('LEGGI STATO CLOUD');pp.wait_for_function("document.querySelector('#r31Panel .r31-note:last-child').textContent.includes('Revisione cloud:')")
  press('RIPRISTINA COPIA CLOUD');pp.wait_for_function('window.__r43Reloaded===true');d=pp.evaluate('TTRR28Core.load(localStorage)');assert d['totals']['races']==7 and d['settings']['controls']==85,d
  old=pp.evaluate("TTRR28Core.restore(localStorage.getItem('ttr_r31_before_restore'))");assert old['totals']['races']==0 and old['settings']['controls']==85;assert not errors,errors
  print('PASS',w,h,'manual R28 restore keeps local controls and safety copy (simulated HTTP)',flush=True);pp.close()
 b.close()
