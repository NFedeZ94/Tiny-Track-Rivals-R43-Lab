'use strict';
// Separate durable queue for trusted career records. Never called by browser RPCs.
const fs=require('node:fs/promises'),path=require('node:path'),{randomUUID}=require('node:crypto');
function create(host,{directory,intervalMs=15000,maxPending=1000}={}){
 if(!path.isAbsolute(directory)||typeof host.careerFinish!=='function')throw Error('Certified career outbox requires trusted host and absolute directory');
 const ready=fs.mkdir(directory,{recursive:true,mode:0o700}),inflight=new Map();let closed=false,draining=false;
 const filename=id=>path.join(directory,id+'.json');
 const valid=d=>d&&typeof d.id==='string'&&/^[a-f0-9-]{36}$/.test(d.id)&&Number.isSafeInteger(d.finishedAt)&&d.record&&typeof d.record==='object'&&!Array.isArray(d.record);
 const syncDir=async()=>{const h=await fs.open(directory,'r');try{await h.sync();}finally{await h.close();}};
 async function persist(d){await ready;const file=filename(d.id),raw=JSON.stringify(d);if(Buffer.byteLength(raw)>32000)throw Error('Career record too large');try{if(await fs.readFile(file,'utf8')!==raw)throw Error('Conflicting career result');return;}catch(e){if(e.code!=='ENOENT')throw e;}if((await fs.readdir(directory)).filter(x=>x.endsWith('.json')).length>=maxPending)throw Error('Career outbox full');const tmp=path.join(directory,'.'+randomUUID()+'.tmp');let h;try{h=await fs.open(tmp,'wx',0o600);await h.writeFile(raw);await h.sync();await h.close();h=null;await fs.rename(tmp,file);await syncDir();}finally{if(h)await h.close();await fs.unlink(tmp).catch(()=>{});}}
 function finish(d){if(closed||!valid(d))return Promise.reject(Error('Invalid career result'));const key=JSON.stringify(d),prior=inflight.get(d.id);if(prior)return prior.key===key?prior.promise:Promise.reject(Error('Conflicting career result'));const promise=(async()=>{await persist(d);const result=await host.careerFinish(d);if(result?.accepted!==true)throw Error('Career commit not acknowledged');await fs.unlink(filename(d.id));await syncDir();return result;})().finally(()=>inflight.delete(d.id));inflight.set(d.id,{key,promise});return promise;}
 async function drain(){if(closed||draining)return;draining=true;try{await ready;for(const f of (await fs.readdir(directory)).filter(x=>/^[a-f0-9-]{36}\.json$/.test(x)).slice(0,20)){try{const d=JSON.parse(await fs.readFile(path.join(directory,f),'utf8'));if(f!==d.id+'.json')throw Error('Wrong file');await finish(d);}catch(e){console.warn('[career outbox] pending:',f,e.message);}}}finally{draining=false;}}
 const timer=setInterval(()=>drain().catch(e=>console.warn('[career outbox]',e.message)),intervalMs);timer.unref();return {finish,drain,close(){closed=true;clearInterval(timer);}};
}
module.exports={create};
