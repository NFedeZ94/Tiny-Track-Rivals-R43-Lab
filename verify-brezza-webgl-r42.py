"""Optional actual native WebGL regression (local Chromium + Python Playwright, Pillow, NumPy).
Run: CHROMIUM_BIN=/path/to/chromium python verify-brezza-webgl-r42.py [output-dir]
No external navigation, production connections, account or game state.
"""
from pathlib import Path
import base64, io, json, os, re, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
result_dir = Path(sys.argv[1]) if len(sys.argv)>1 else Path(tempfile.mkdtemp(prefix='ttr-brezza-qa-'))
result_dir.mkdir(parents=True,exist_ok=True)
source=(root/'site/assets/palco3d/palco3d.js').read_text()
# Harness uses actual Hx, Um and the material selected by the candidate.
# Only the "before" control mimics the lost source flag.
hook = """
window.brezzaWebGL=async function(payload,az,before){
 const canvas=document.createElement('canvas'),r=new Ll({canvas,alpha:true,antialias:true,stencil:true,preserveDrawingBuffer:true});r.setSize(300,220,false);r.setClearColor(0,0);r.setPixelRatio(1);
 r.shadowMap.enabled=true;r.shadowMap.type=Zf;r.shadowMap.autoUpdate=true;r.outputColorSpace=br;
 const S=new eo,C={scena:{}},s={S,C,strada:'#7fcdc6'};
 const raw=Uint8Array.from(atob(payload),x=>x.charCodeAt(0)),g=Hx(raw.buffer,'brezza');
 if(before)g.userData.sourceDoubleSided=false;
 const car=Um(s,g,1);
 s.matAuto[0].color.setScalar(.9);s.matAuto[0].envMapIntensity=.6;s.matAuto[0].roughness=.3;ttrSyncNativeCarMaterials(s);
 const env=new eo;env.background=new _e('#6f9aa6');
 // Bagno ambient/reflection rig and first light phase.
 for(let[d,p,m,g,f,v,x,y]of [[-7,7,-4,5,.3,4,'#ffffff',7],[3,8,-5,6,.3,1.2,'#fff6e0',6],[9,4,-2,.4,5,8,'#cdeeff',2.4]]){let b=new xe(new ht(g,f,v),new je({color:new _e(x).multiplyScalar(y)}));b.position.set(d,p,m);env.add(b)}
 const pm=new es(r);S.environment=pm.fromScene(env,.03).texture;S.environmentIntensity=.42;pm.dispose();
 S.add(new jl('#f4fbff','#7fb9bd',.95));const p=new ql('#fff6e6',2.9);p.position.set(-20,40,-20);p.castShadow=true;p.shadow.mapSize.set(2048,2048);Object.assign(p.shadow.camera,{left:-24,right:24,top:22,bottom:-22,near:5,far:150});p.shadow.bias=-6e-4;p.shadow.normalBias=.035;S.add(p,p.target);
 const ground=new xe(new tt(50,50).rotateX(-Math.PI/2),new we({color:'#e4e6d9'}));ground.position.y=-.003;ground.receiveShadow=true;S.add(ground);
 const camera=new Qa(-.9,.9,.66,-.66,.01,100);let ee=Math.PI/180*50;camera.position.set(8*Math.cos(az)*Math.cos(ee),.18+8*Math.sin(ee),8*Math.sin(az)*Math.cos(ee));camera.lookAt(0,.18,0);r.render(S,camera);
 const out={image:canvas.toDataURL('image/png'),calls:r.info.render.calls,triangles:r.info.render.triangles,
  side:car.userData.corpo.material.map(m=>m.side),
  shadow:car.userData.corpo.castShadow&&car.userData.corpo.receiveShadow&&car.userData.ombra.visible&&ground.receiveShadow,
  outline:car.children[1].visible&&car.children[1].material.uniforms.s.value===.00175};
 r.dispose();r.forceContextLoss();S.environment.dispose();return out;
};
"""
s=source[:source.index('hgInstall(Ps);')]+hook+'})();'
payload=base64.b64encode((root/'site/assets/palco3d/auto/brezza.bin').read_bytes()).decode()
angles=[.65,-.65,1.3,-1.3,2.4,-2.4]
contact=Image.new('RGB',(600,240*len(angles)),'#ddd')
draw=ImageDraw.Draw(contact)
stats=[]
def blue_pixels(im):
    rr,gg,bb=np.asarray(im.convert('RGB')).astype(float).transpose(2,0,1)
    return int(((bb>gg*1.12)&(gg>rr*1.18)&(bb-rr>45)&(gg-rr>25)).sum())
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'),headless=True,args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage'])
    page=browser.new_page();page.set_default_timeout(120000)
    errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
    page.route('http://roster.local/**',lambda route:route.fulfill(status=200,content_type='text/html',body='<html><body></body></html>'))
    page.goto('http://roster.local/')
    names=re.findall(r'<script[^>]*src="([^"?]+)',(root/'site/index.html').read_text())
    for name in names:
        if re.match(r'js/(steady-math|01-core|06c-|06b-|07b-|15|16|17-bagno|17b-|17c-|19-environment|20-garage|27|28-market|29|30-|30b-|37-r29|70|colazione-c3|box-b1)',name):
            page.add_script_tag(content=(root/'site'/name).read_text())
    page.add_script_tag(content=s)
    for i,angle in enumerate(angles):
        pair=[]
        for j,before in enumerate([True,False]):
            record=page.evaluate('args=>brezzaWebGL(...args)',[payload,angle,before])
            im=Image.open(io.BytesIO(base64.b64decode(record.pop('image').split(',',1)[1])))
            record['bluePixels']=blue_pixels(im)
            assert record['side']==([0,0,0] if before else [2,2,2]),record
            assert record['shadow'] and record['outline'],record
            pair.append(record)
            contact.paste(im,(j*300,i*240+20))
            draw.text((j*300+4,i*240+3),f"{angle:+.2f}: {'lost flag (control)' if before else 'source double-sided'}",fill='#000')
        assert pair[1]['bluePixels']>=pair[0]['bluePixels']*1.05,(angle,pair)
        assert pair[0]['calls']==pair[1]['calls'],(angle,pair)
        assert pair[0]['triangles']==pair[1]['triangles'],(angle,pair)
        stats.append({'azimuth':angle,'legacy':pair[0],'fixed':pair[1]})
        print(angle,pair[0]['bluePixels'],pair[1]['bluePixels'],flush=True)
    assert not errors,errors
    browser.close()
contact.save(result_dir/'comparison.jpg',quality=96)
(result_dir/'metrics.json').write_text(json.dumps(stats,indent=2)+'\n')
print('PASS: six real WebGL view pairs, shadows/outline retained, draw calls and triangles identical')
