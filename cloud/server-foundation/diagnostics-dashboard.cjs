'use strict';
// Dedicated read-only administration; no gameplay/session/account credentials.
const {createHmac,randomBytes,timingSafeEqual}=require('node:crypto');
const BASE='/v1/diagnostics/dashboard',COOKIE='__Secure-ttr_diag_session',LIFE=7*86400000;
const escape=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function equal(a,b){if(typeof a!=='string'||typeof b!=='string')return false;const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
function create({token,clock=Date.now,origins,query}){
 const enabled=typeof token==='string'&&/^[A-Za-z0-9_-]{43,128}$/.test(token),allowed=new Set(origins);
 const signature=p=>createHmac('sha256',token).update('TTR diagnostics dashboard v1\n'+p).digest('base64url');
 // Timestamp + random nonce, keyed with the dedicated admin token; token rotation revokes all cookies.
 const issue=()=>{const p=String(clock()+LIFE)+'.'+randomBytes(18).toString('base64url');return p+'.'+signature(p);};
 function signed(value){if(!enabled||typeof value!=='string'||!/^[0-9]{10,16}\.[A-Za-z0-9_-]{24}\.[A-Za-z0-9_-]{43}$/.test(value))return false;const [expiry,nonce,sig]=value.split('.'),exp=Number(expiry),now=clock();return Number.isSafeInteger(exp)&&exp>now&&exp<=now+LIFE&&equal(sig,signature(expiry+'.'+nonce));}
 function authorized(req){const values=String(req.headers.cookie||'').split(';').map(x=>x.trim()).filter(x=>x.startsWith(COOKIE+'='));return values.length===1&&signed(values[0].slice(COOKIE.length+1));}
 const cookie=(v,age)=>COOKIE+'='+v+'; Path='+BASE+'; Max-Age='+age+'; Secure; HttpOnly; SameSite=Strict';
 const shell=(title,body)=>'<!doctype html><html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+escape(title)+'</title><style>body{font:16px system-ui,sans-serif;max-width:70rem;margin:auto;padding:1rem;background:#f8fafc;color:#17233b}main{min-width:0}label{display:block;margin:.5rem 0}input,select,button{box-sizing:border-box;font:inherit;max-width:100%;padding:.4rem}pre{white-space:pre-wrap;overflow-wrap:anywhere;font-size:.8rem}table{width:100%;border-collapse:collapse;font-size:.9rem}td,th{padding:.35rem;text-align:left;border-bottom:1px solid #cbd5e1;vertical-align:top}section{overflow:auto}a{color:#1745a5}details{margin:.5rem 0}button{cursor:pointer}</style><main><h1>'+escape(title)+'</h1>'+body+'</main></html>';
 const login=(failure='')=>shell('Tiny Track Rivals · Diagnostica','<p>Area privata, sola lettura. Usa la chiave amministrativa dedicata configurata dal proprietario.</p>'+ (failure?'<p role="alert">'+escape(failure)+'</p>':'')+'<form method="post" action="'+BASE+'/login" autocomplete="off"><label>Chiave di accesso <input name="access" type="password" maxlength="128" required autocomplete="off" autocapitalize="off" spellcheck="false"></label><button>Accedi</button></form><p>Sessione valida al massimo 7 giorni. I report non contengono nomi o account.</p>');
 let minAt=-Infinity,minCount=0,hourAt=-Infinity,hourCount=0,readAt=-Infinity,readCount=0;
 function allowLogin(){const now=clock();if(now-minAt>=60000){minAt=now;minCount=0;}if(now-hourAt>=3600000){hourAt=now;hourCount=0;}return ++minCount<=5&&++hourCount<=20;}
 function filters(u){const p=u.searchParams;if([...p.keys()].some(k=>!['day','build','track','mode','offset'].includes(k))||[...p.keys()].some(k=>p.getAll(k).length!==1))throw Error('filters');const day=p.get('day')||'',build=p.get('build')||'',track=p.get('track')||'',mode=p.get('mode')||'',offset=Number(p.get('offset')||0);if(day&&(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!Number.isFinite(Date.parse(day+'T00:00:00Z'))||new Date(Date.parse(day+'T00:00:00Z')).toISOString().slice(0,10)!==day)||build&&!/^(?:unknown|R45-RC35-[A-Z0-9-]{1,64})$/.test(build)||track&&!/^[a-z0-9-]{1,48}$/.test(track)||mode&&!/^[a-z-]{1,24}$/.test(mode)||!Number.isInteger(offset)||offset<0||offset>1000)throw Error('filters');return{day,build,track,mode,offset};}
 const href=(f,offset,exporting=false)=>BASE+(exporting?'/export':'')+'?'+new URLSearchParams({...f,offset:String(offset)}).toString();
 function page(f,data){const reports=data.reports.map(({day,report:r})=>'<tr><td>'+escape(day)+'</td><td>'+escape(r.build)+'<br>'+escape(r.track)+' · '+escape(r.mode)+'</td><td>'+escape(r.performance.fps)+'</td><td>'+escape(r.network?.rttP95Ms??'—')+'</td><td>'+escape(r.self.counts.respawns??'—')+'</td><td><details><summary>Dettagli</summary><pre>'+escape(JSON.stringify(r,null,2))+'</pre></details></td></tr>').join('');
 const links=(f.offset>0?'<a href="'+escape(href(f,Math.max(0,f.offset-25)))+'">Precedente</a> · ':'')+(f.offset+25<data.count?'<a href="'+escape(href(f,f.offset+25))+'">Successiva</a> · ':'')+'<a href="'+escape(href(f,f.offset,true))+'">JSON della pagina</a>';
 return shell('Tiny Track Rivals · Report diagnostici','<p>Consultazione privata · conservazione 14 giorni · dati non identificativi. I risultati sono telemetria di collaudo, non prove certificate.</p><form method="get" action="'+BASE+'">'+[['day','Giorno UTC','date'],['build','Build','text'],['track','Circuito','text'],['mode','Modalità','text']].map(([k,l,t])=>'<label>'+l+' <input type="'+t+'" name="'+k+'" value="'+escape(f[k])+'"></label>').join('')+'<button>Filtra</button> <a href="'+BASE+'">Azzera filtri</a></form><p>'+escape(data.count)+' report · pagina '+escape(Math.floor(f.offset/25)+1)+'</p><p>'+links+'</p><section><table><thead><tr><th>Giorno</th><th>Build / circuito</th><th>FPS</th><th>RTT p95</th><th>Respawn</th><th>Report</th></tr></thead><tbody>'+reports+'</tbody></table></section><p>'+links+'</p><form method="post" action="'+BASE+'/logout"><button>Esci</button></form>');}
 function send(res,status,value,type='text/html; charset=utf-8'){res.statusCode=status;res.setHeader('Content-Type',type);res.end(value);}
 function redirect(res){res.statusCode=303;res.setHeader('Location',BASE);res.end();}
 async function handle(req,res){
  res.setHeader('Cache-Control','no-store, private');res.setHeader('Pragma','no-cache');res.setHeader('Referrer-Policy','no-referrer');res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('X-Frame-Options','DENY');res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'");
  if(!enabled)return send(res,404,'Non disponibile','text/plain; charset=utf-8');
  const origin=req.headers.origin,site=req.headers['sec-fetch-site'];if((origin&&!allowed.has(origin))||['cross-site','same-site'].includes(site)||req.method==='OPTIONS')return send(res,403,'Accesso negato','text/plain; charset=utf-8');
  let u;try{u=new URL(req.url,'http://localhost');}catch{return send(res,400,'Richiesta non valida','text/plain; charset=utf-8');}
  if(req.method==='POST'&&(u.pathname===BASE+'/login'||u.pathname===BASE+'/logout')){
   // Browser form POST must supply exact allowed origin; absent/cross-origin requests cannot change session.
   if(!origin||!allowed.has(origin)||u.search)return send(res,403,'Accesso negato','text/plain; charset=utf-8');
   if(u.pathname===BASE+'/logout'){res.setHeader('Set-Cookie',cookie('',0));return redirect(res);}
   if(!allowLogin()){res.setHeader('Retry-After','60');return send(res,429,login('Troppi tentativi. Riprova più tardi.'));}
   if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(req.headers['content-type']||'')||Number(req.headers['content-length']||0)>256)return send(res,400,login('Richiesta non valida.'));
   try{let size=0,chunks=[];for await(const chunk of req){size+=chunk.length;if(size>256)return send(res,413,login('Richiesta non valida.'));chunks.push(chunk);}const p=new URLSearchParams(Buffer.concat(chunks).toString('utf8'));if([...p.keys()].length!==1||p.getAll('access').length!==1||!equal(p.get('access'),token))return send(res,403,login('Accesso non riuscito.'));res.setHeader('Set-Cookie',cookie(issue(),LIFE/1000));return redirect(res);}catch{return send(res,400,login('Richiesta non valida.'));}
  }
  if(req.method!=='GET'||![BASE,BASE+'/export'].includes(u.pathname))return send(res,404,'Non disponibile','text/plain; charset=utf-8');
  if(!authorized(req))return u.pathname===BASE?send(res,200,login()):send(res,403,'Accesso negato','text/plain; charset=utf-8');
  if(clock()-readAt>=60000){readAt=clock();readCount=0;}if(++readCount>60){res.setHeader('Retry-After','60');return send(res,429,'Troppe richieste','text/plain; charset=utf-8');}
  try{const f=filters(u),data=query(f);if(u.pathname===BASE+'/export')return send(res,200,JSON.stringify(data),'application/json; charset=utf-8');return send(res,200,page(f,data));}catch{return send(res,400,shell('Filtri non validi','<a href="'+BASE+'">Torna ai report</a>'));}
 }
 return {handle};
}
module.exports={BASE,create};
