'use strict';
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto'),{gzip}=require('node:zlib');
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.wasm':'application/wasm',
 '.bin':'application/octet-stream','.glb':'model/gltf-binary'};
// RC10: the phone keeps what it already has. Every file carries the fingerprint of its content: when it has not changed the answer is 304 with no
// body, also after a new release. Text and 3D models travel compressed. Fingerprints and compressed copies are made once per file, in small steps
// and off the loop that runs the races, and stay in memory (about 3 MB for both clients).
const PACKED=/\.(?:html|js|css|json|webmanifest|svg|txt|bin)$/,known=new Map();
async function fingerprint(filename,packed){
 const hash=createHash('sha256');
 if(!packed){for await(const part of fs.createReadStream(filename))hash.update(part);return{tag:hash.digest('hex').slice(0,20)};}
 const body=await fs.promises.readFile(filename),tag=hash.update(body).digest('hex').slice(0,20);
 const small=await new Promise((ok,no)=>gzip(body,{level:6},(e,b)=>e?no(e):ok(b)));
 return{tag,small:small.length<body.length*.9?small:null};
}
function about(filename,stat){
 const same=known.get(filename);if(same&&same.size===stat.size&&same.time===stat.mtimeMs)return same.job;
 const job=fingerprint(filename,PACKED.test(filename)&&stat.size<4e6);job.catch(()=>{if(known.get(filename)?.job===job)known.delete(filename);});
 known.set(filename,{size:stat.size,time:stat.mtimeMs,job});return job;
}
const has=(list,tag)=>String(list||'').split(',').some(t=>t.trim().replace(/^W\//,'').replace(/^"|(?:-gz)?"$/g,'')===tag);
const wantsGzip=req=>/(?:^|,)\s*gzip\s*(?:;\s*q=(?!0(?:\.0*)?\s*(?:,|$))[\d.]+\s*)?(?:,|$)/.test(req.headers['accept-encoding']||'');
function send(req,res,filename,stat,{tag,small}){
 let range=req.headers.range;if(PACKED.test(filename))res.setHeader('Vary','Accept-Encoding');
 if(range&&req.headers['if-range']&&!has(req.headers['if-range'],tag))range=undefined;
 const pack=!range&&small&&wantsGzip(req);if(tag)res.setHeader('ETag',`"${tag}${pack?'-gz':''}"`);
 if(tag&&has(req.headers['if-none-match'],tag)){res.removeHeader('Content-Type');res.writeHead(304);res.end();return;}
 if(pack){res.setHeader('Content-Encoding','gzip');res.setHeader('Content-Length',small.length);res.end(req.method==='HEAD'?undefined:small);return;}
 res.setHeader('Accept-Ranges','bytes');let start=0,end=stat.size-1;
 if(range){
  const m=/^bytes=(\d*)-(\d*)$/.exec(range),no=()=>{res.writeHead(416,{'Content-Range':`bytes */${stat.size}`});res.end();};
  if(!m||(!m[1]&&!m[2]))return no();
  if(!m[1])start=Math.max(0,stat.size-Number(m[2]));else{start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||start>=stat.size)return no();
  res.statusCode=206;res.setHeader('Content-Range',`bytes ${start}-${end}/${stat.size}`);
 }
 res.setHeader('Content-Length',Math.max(0,end-start+1));if(req.method==='HEAD'||stat.size===0){res.end();return;}
 const stream=fs.createReadStream(filename,{start,end});stream.on('error',()=>res.destroy());res.once('close',()=>stream.destroy());stream.pipe(res);
}
function staticHandler(root){root=fs.realpathSync(root);return(req,res)=>{
 if(!['GET','HEAD'].includes(req.method))return false;
 let name;try{name=decodeURIComponent(String(req.url).split('?')[0]);}catch{return false;}
 if(!name.startsWith('/')||name.includes('\\')||name.includes('\0')||name.split('/').some(s=>s==='..'||s.startsWith('.')))return false;
 if(['/health','/availability','/cloud/health','/test','/ws-r16'].includes(name)||name.startsWith('/v1/')||name.startsWith('/internal/'))return false;
 if(name.endsWith('/'))name+='index.html';
 const filename=path.resolve(root,'.'+name);if(!filename.startsWith(root+path.sep))return false;
 // A request for an unknown file falls through to the existing HTTP handler.
 let stat;try{stat=fs.statSync(filename);if(!stat.isFile()||!fs.realpathSync(filename).startsWith(root+path.sep))return false;}catch{return false;}
 const mime=MIME[path.extname(filename).toLowerCase()];if(!mime)return false;
 res.setHeader('Content-Type',mime);res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('Cache-Control',/\.(?:html|js|json|webmanifest)$/.test(filename)?'no-cache':'public, max-age=3600');
 about(filename,stat).catch(()=>({})).then(info=>{if(!res.destroyed)send(req,res,filename,stat,info);}).catch(()=>res.destroy());
 return true;
};}
module.exports={staticHandler};
