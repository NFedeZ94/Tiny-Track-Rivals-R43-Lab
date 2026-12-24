'use strict';
const fs=require('node:fs'),path=require('node:path');
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.ico':'image/x-icon','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.wasm':'application/wasm',
 '.bin':'application/octet-stream'};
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
 res.setHeader('Content-Type',mime);res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Robots-Tag','noindex, nofollow');res.setHeader('Cache-Control',/\.(?:html|js|json|webmanifest)$/.test(filename)?'no-cache':'public, max-age=3600');res.setHeader('Accept-Ranges','bytes');
 let start=0,end=stat.size-1;const range=req.headers.range;
 if(range){const m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m||(!m[1]&&!m[2])){res.writeHead(416,{'Content-Range':`bytes */${stat.size}`});res.end();return true;}if(!m[1]){start=Math.max(0,stat.size-Number(m[2]));}else{start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));}if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>end||start>=stat.size){res.writeHead(416,{'Content-Range':`bytes */${stat.size}`});res.end();return true;}res.statusCode=206;res.setHeader('Content-Range',`bytes ${start}-${end}/${stat.size}`);}
 res.setHeader('Content-Length',Math.max(0,end-start+1));if(req.method==='HEAD'||stat.size===0){res.end();return true;}
 const stream=fs.createReadStream(filename,{start,end});stream.on('error',()=>res.destroy());res.once('close',()=>stream.destroy());stream.pipe(res);return true;
};}
module.exports={staticHandler};
