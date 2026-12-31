'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),http=require('node:http'),path=require('node:path'),fs=require('node:fs');
const {staticHandler}=require('./r45-real-play-static.cjs');
test('R18 scene is available on actual gateway static path, with streaming ranges and revalidation',async()=>{
 const root=path.join(__dirname,'site'),rel='assets/palco3d/scenes/garage-grid-night-r6-curb-r10.glb',file=path.join(root,rel),handler=staticHandler(root);
 const server=http.createServer((req,res)=>{if(!handler(req,res)){res.writeHead(404);res.end();}});await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try{const u=`http://127.0.0.1:${server.address().port}/${rel}`,size=fs.statSync(file).size;
  const head=await fetch(u,{method:'HEAD'});a.equal(head.status,200);a.equal(head.headers.get('content-type'),'model/gltf-binary');a.equal(Number(head.headers.get('content-length')),size);a.ok(head.headers.get('etag'));a.equal(head.headers.get('accept-ranges'),'bytes');a.equal(head.headers.get('content-encoding'),null);
  const range=await fetch(u,{headers:{Range:'bytes=0-11'}});a.equal(range.status,206);a.equal(range.headers.get('content-range'),`bytes 0-11/${size}`);const bytes=Buffer.from(await range.arrayBuffer());a.equal(bytes.toString('ascii',0,4),'glTF');a.equal(bytes.readUInt32LE(4),2);a.equal(bytes.readUInt32LE(8),size);
  const cached=await fetch(u,{headers:{'If-None-Match':head.headers.get('etag')}});a.equal(cached.status,304);a.equal((await cached.arrayBuffer()).byteLength,0);
  const bad=await fetch(u,{headers:{Range:`bytes=${size}-${size+10}`}});a.equal(bad.status,416);
 }finally{await new Promise(r=>server.close(r));}
});
