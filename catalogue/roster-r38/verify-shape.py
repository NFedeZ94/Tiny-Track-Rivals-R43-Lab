"""Orthographic silhouettes from every indexed source versus every indexed native triangle."""
import json,struct,pathlib
import numpy as np
from PIL import Image,ImageDraw
out=pathlib.Path(__file__).resolve().parent
root=out.parents[1]
def unpack_glb(path):
 b=path.read_bytes();jl=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+jl]);data=b[28+jl:]
 def acc(i):
  a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];dt=np.dtype({5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]);d={'SCALAR':1,'VEC3':3}[a['type']]
  return np.frombuffer(data,dtype=dt,count=a['count']*d,offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,d)
 p=[];i=[];n=0
 for node in j['nodes']:
  if 'mesh' not in node:continue
  for prim in j['meshes'][node['mesh']]['primitives']:
   x=acc(prim['attributes']['POSITION']).astype('f8')+node.get('translation',[0,0,0]);p.append(x);i.append(acc(prim['indices']).ravel().astype('i8')+n);n+=len(x)
 return np.concatenate(p),np.concatenate(i).reshape(-1,3)
def unpack_bin(path):
 b=path.read_bytes();n=struct.unpack_from('<I',b,4)[0]
 p=np.ndarray((n,3),'<i2',buffer=b,offset=20,strides=(16,2))/8192
 i=np.frombuffer(b,dtype='<u2',offset=20+n*16).reshape(-1,3)
 return p,i
def mask(p,i,a,e):
 a,e=np.radians([a,e]);right=np.array([-np.sin(a),0,np.cos(a)]);up=np.array([-np.cos(a)*np.sin(e),np.cos(e),-np.sin(a)*np.sin(e)])
 q=np.round((p@np.stack([right,-up],1))*240+256).astype('i4')
 im=Image.new('1',(512,512));d=ImageDraw.Draw(im)
 for tri in q[i].reshape(-1,6).tolist():d.polygon(tri,fill=1)
 return np.asarray(im,dtype=bool)
rows=json.loads((out/'native-qa.json').read_text())
for row in rows:
 p,i=unpack_glb(root/row['source']);q,j=unpack_bin(out/'native'/f"{row['id']}.bin")
 lo=p.min(0);hi=p.max(0);center=(lo+hi)/2;center[1]=lo[1];L,W=row['lengthWidth']
 p=(p-center)*[L/100/(hi[0]-lo[0]),L/100/(hi[0]-lo[0]),.6630859375*W/90/(hi[2]-lo[2])]
 vals=[]
 for az,el in [(0,0),(90,0),(180,0),(270,0),(45,30),(135,30),(225,50),(315,50)]:
  a=mask(p,i,az,el);b=mask(q,j,az,el);vals.append({'az':az,'el':el,'iou':float((a&b).sum()/(a|b).sum())})
 row['shapeQA']=vals;print(row['id'],min(x['iou'] for x in vals),flush=True)
(out/'native-qa.json').write_text(json.dumps(rows,indent=2)+'\n')
assert min(x['iou'] for row in rows for x in row['shapeQA'])>=.985
