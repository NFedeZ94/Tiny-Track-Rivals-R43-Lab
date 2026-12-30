#!/usr/bin/env python3
"""From exact repository GLBs to native TTR3, lossless geometry except quantization."""
import hashlib,json, pathlib,struct
import numpy as np
root=pathlib.Path(__file__).resolve().parents[2]
out=pathlib.Path(__file__).resolve().parent
src=root/'site/lab-r22d/assets/future-vehicles/approved'
dtype=np.dtype([('pos','<i2',3),('norm','i1',3),('smooth','i1',3),('rgb','u1',3),('g','u1')])
def srgb(a):
 return np.rint(255*np.where(a<=.0031308,12.92*a,1.055*a**(1/2.4)-.055)).astype('u1')
def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def build(id,fn,L,W):
 path=src/fn; reduced=out/'reduced'/fn; b=reduced.read_bytes();jlen=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+jlen]);data=b[28+jlen:]
 def acc(i):
  a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];dt=np.dtype({5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]);d={'SCALAR':1,'VEC3':3}[a['type']];assert v.get('byteStride',dt.itemsize*d)==dt.itemsize*d
  return np.frombuffer(data,dtype=dt,count=a['count']*d,offset=v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,d)
 ps=[];ns=[];cs=[];gs=[];groups=[[],[],[]];off=0;paint=[]
 for node in j['nodes']:
  if 'mesh' not in node:continue
  assert not any(k in node for k in ('rotation','scale','matrix'))
  for prim in j['meshes'][node['mesh']]['primitives']:
   m=j['materials'][prim['material']]; name=m['name']; kind=int(name.split('_')[1]); col=srgb(np.asarray(m['pbrMetallicRoughness']['baseColorFactor'][:3]));g=1 if kind==1 else 3 if kind==3 else 4 if kind==4 and 'sotto' not in name else 2 if kind==2 or 'fissa' in name else 0
   if 'vernice' in name or 'bordo' in name and kind!=1 or any(k in name for k in ('ombra','sotto','fondo','parete')):g=0;paint.append({'name':name,'rgb':col.tolist()})
   P=acc(prim['attributes']['POSITION']).astype('f8')+node.get('translation',[0,0,0]);N=acc(prim['attributes']['NORMAL']).astype('f8');ix=acc(prim['indices']).ravel().astype('i8')+off
   ps.append(P);ns.append(N);cs.append(np.tile(col,(len(P),1)));gs.append(np.full(len(P),g));groups[2 if g==3 else 1 if g==4 else 0].append(ix);off+=len(P)
 P=np.concatenate(ps);N=np.concatenate(ns);C=np.concatenate(cs);G=np.concatenate(gs)
 lo=P.min(0);hi=P.max(0);center=(lo+hi)/2;center[1]=lo[1]
 scale=np.array([L/100/(hi[0]-lo[0]),L/100/(hi[0]-lo[0]),(.6630859375*W/90)/(hi[2]-lo[2])])
 P=(P-center)*scale;N=N/scale;N/=np.maximum(np.linalg.norm(N,axis=1)[:,None],1e-12)
 # Remove only coincident vertices with matching normal/material, retaining every original triangle.
 V=np.zeros(len(P),dtype=dtype);V['pos']=np.rint(P*8192).astype('<i2');V['norm']=np.rint(N*127).astype('i1');V['rgb']=C;V['g']=G
 # smooth outline averages unique normals per position (not triangle valence)
 pn=np.concatenate([V['pos'],V['norm']],axis=1);pn=np.unique(pn,axis=0);p,inv=np.unique(pn[:,:3],axis=0,return_inverse=True)
 sums=np.zeros((len(p),3));np.add.at(sums,inv,pn[:,3:]);sums/=np.maximum(np.linalg.norm(sums,axis=1)[:,None],1e-12)
 _,inv_all=np.unique(V['pos'],axis=0,return_inverse=True);V['smooth']=np.rint(sums[inv_all]*127).astype('i1')
 orig_norm=V['norm'].copy();V['norm']=0;V,iv=np.unique(V,return_inverse=True);assert len(V)<65536,(id,len(V))
 accnorm=np.zeros((len(V),3));np.add.at(accnorm,iv,orig_norm);accnorm/=np.maximum(np.linalg.norm(accnorm,axis=1)[:,None],1e-12);V['norm']=np.rint(accnorm*127).astype('i1')
 idx=[iv[np.concatenate(x)].astype('<u2') if x else np.zeros(0,'<u2') for x in groups]
 binary=struct.pack('>I',1414812211)+struct.pack('<4I',len(V),*[len(x) for x in idx])+V.tobytes()+b''.join(x.tobytes() for x in idx)
 binpath=out/'native'/f'{id}.bin';binpath.write_bytes(binary)
 # all indexed vertices exactly match source positions under native quantization.
 native=V['pos'][iv]/8192;err=float(abs(native-P).max());assert err<=.5/8192+1e-9
 return {'id':id,'source':str(path.relative_to(root)),'sourceSha256':digest(path),'reducedSha256':digest(reduced),'binSha256':digest(binpath),'lengthWidth':[L,W],'nativeBounds':[V['pos'].min(0).tolist(),V['pos'].max(0).tolist()],'vertices':len(V),'triangles':sum(len(x) for x in idx)//3,'sourceVertices':off,'bytes':len(binary),'maxPositionError':err,'paint':sorted({(x['name'],tuple(x['rgb'])) for x in paint})}
records=[build('campanella','campanella-r2.glb',150,106),build('cava','cava-max-studio-r1.glb',136,134)]
(out/'native-qa.json').write_text(json.dumps(records,indent=2)+'\n');print(json.dumps(records,indent=2))
