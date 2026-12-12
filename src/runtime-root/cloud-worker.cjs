'use strict';
const {create}=require('./cloud/server-foundation/http.cjs');
const origins=JSON.parse(process.env.TTR_R44_ORIGINS);
let budget=false,lastBudget=0,stopping=false,working=false,nextAt=0;
process.on('message',m=>{if(m?.type==='license-budget'){budget=m.allow===true;lastBudget=Date.now();}});
const canRun=()=>!stopping&&budget&&Date.now()-lastBudget<5000;
const s=create({dbPath:process.env.TTR_DB_PATH,origins,hostSecret:process.env.TTR_RACE_HOST_SECRET,proxyMode:true,licenseBudget:canRun});
const pump=setInterval(async()=>{if(working||!canRun()||Date.now()<nextAt)return;working=true;const began=Date.now();try{const did=await s.core.proofs.pump();if(did)nextAt=Date.now()+Math.max(500,Date.now()-began);}catch(e){console.error('License worker:',e.message);}finally{working=false;}},500);pump.unref();
s.server.listen(0,'127.0.0.1',()=>process.send?.({port:s.server.address().port}));
function stop(){if(stopping)return;stopping=true;clearInterval(pump);s.server.closeAllConnections?.();s.close().then(()=>process.exit(0),()=>process.exit(1));}
process.on('disconnect',stop);process.once('SIGTERM',stop);process.once('SIGINT',stop);
