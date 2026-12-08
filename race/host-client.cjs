'use strict';
// Trusted race-host adapter. Instantiate only on server, never in the browser or a simulation tick.
function create({origin,secret,fetcher=globalThis.fetch,local=false}={}){
 const u=new URL(origin);if(u.username||u.password||u.pathname!=='/'||u.search||u.hash||!(u.protocol==='https:'||local&&u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname)))throw Error('Invalid cloud origin');if(typeof secret!=='string'||!/^[A-Za-z0-9_-]{43,128}$/.test(secret))throw Error('Invalid host secret');
 async function call(action,data){const res=await fetcher(u.origin+'/internal/race/'+action,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+secret},body:JSON.stringify(data),signal:AbortSignal.timeout(6000),redirect:'error'});if(!res.ok)throw Error('Cloud bridge HTTP '+res.status);const b=await res.json();return b.data;}
 return Object.freeze({automationReview:entries=>call('automation-review',{entries}),moderationCheck:pilots=>call('moderation-check',{pilots}),admit:ticket=>call('admit',{ticket}),start:(mode,admissions,week)=>call('start',{mode,admissions,...(week===undefined?{}:{week})}),finish:(match,players)=>call('finish',{match,players}),careerStart:data=>call('career-start',data),careerFinish:data=>call('career-finish',data)});
}
module.exports={create};
