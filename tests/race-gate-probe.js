() => {
 const s=window.TTROnlineDebug?.state(), n=s?.net, local=s?.local;
 const gates={race:s?.raceMode==='online',connected:!!s?.connected,loaded:!!s?.allLoaded,
 snapshots:(n?.snapshots??0)>=20,frames:(n?.frameCount??0)>=10,ack:(n?.lastAck??0)>0,
 prediction:!!s?.prediction,finite:!!local&&[local.x,local.y,local.a].every(Number.isFinite)};
 const pass=Object.values(gates).every(Boolean);
 const trace=window.__rc39GateTrace??=[];
 const entry={ms:Math.round(performance.now()),gates,pass,slot:s?.slot??null,host:s?.host??null,
 snapshots:n?.snapshots??null,frames:n?.frameCount??null,ack:n?.lastAck??null,inputs:n?.inputs??null,
 lastTick:n?.lastTick??null,contactEvents:n?.contactEvents??null,staleFrames:n?.staleFrames??null,
 predictionSwitches:n?.predictionSwitches??null,local:local?{x:local.x,y:local.y,a:local.a}:null,
 recentEvents:(n?.events??[]).slice(-6),rivalErrors:(window.__rc38Rivals??[]).map(r=>r.errors.slice(-3)),
 rivalStates:(window.__rc38Rivals??[]).map(r=>r.ws.readyState)};
 if(trace.length>=640)trace.shift();trace.push(entry);
 return pass;
}
