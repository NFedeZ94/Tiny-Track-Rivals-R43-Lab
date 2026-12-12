'use strict';
// Shadow-mode behavioural telemetry, never an authorization or sanction decision.
// Track simulated ticks rather than wall clock/packet timing. Ignore ordinary repeated
// packets and RLE boundaries; disconnect/CPU assistance breaks the observation window.
const CAP=512,MIN_TICKS=600;
function create(){return {codes:new Uint8Array(CAP),durations:new Uint16Array(CAP),count:0,head:0,code:-1,run:0,ticks:0};}
function flush(s){if(s.code<0||!s.run)return;s.codes[s.head]=s.code;s.durations[s.head]=Math.min(65535,s.run);s.head=(s.head+1)%CAP;s.count=Math.min(CAP,s.count+1);}
function reset(s){s.count=0;s.head=0;s.code=-1;s.run=0;s.ticks=0;}
function sample(s,steer,brake,gas,n){if(!Number.isInteger(n)||n<1||!Number.isFinite(steer))return;const code=(steer<-.25?0:steer>.25?2:1)+(brake?3:0)+(gas?6:0);if(s.code!==code){flush(s);s.code=code;s.run=0;}s.run=Math.min(65535,s.run+n);s.ticks+=n;}
function inspect(s){if(s.ticks<MIN_TICKS||s.count<24)return null;
 // Only complete runs: last partial run must not manufacture a match. Long and
 // diverse exact repeated motifs are a weak signal, not proof of automation.
 const c=[],d=[];for(let i=0;i<s.count;i++){const j=(s.head-s.count+i+CAP)%CAP;c.push(s.codes[j]);d.push(s.durations[j]);}
 // Sustained full-direction reversals every one/two simulation ticks are an
 // independent signal. Quantization, controller quirks and network coalescing
 // can still affect it; this never blocks a reward or a race.
 let rapid=0,maxRapid=0;
 for(let i=0;i<c.length;i++){
  const direction=c[i]%3,previous=i?c[i-1]%3:1;
  if(d[i]<=2&&direction!==1){rapid=i&&d[i-1]<=2&&previous!==1&&direction!==previous?rapid+1:1;maxRapid=Math.max(maxRapid,rapid);}else rapid=0;
 }
 if(maxRapid>=24)return {version:1,mode:'review_only',signal:'sustained_rapid_reversals',runs:maxRapid,observedTicks:s.ticks};
 let best=null;
 for(let period=12;period<=48&&period*3<=c.length;period++){
  let streak=0;for(let i=period;i<c.length;i++){
   if(c[i]===c[i-period]&&d[i]===d[i-period])streak++;else streak=0;
   if(streak<2*period||streak%period!==0)continue;
   const start=i-period+1,distinct=new Set(c.slice(start,i+1));let ticks=0;for(let k=start;k<=i;k++)ticks+=d[k];
   if(distinct.size<3||new Set(d.slice(start,i+1)).size<4||ticks*3<MIN_TICKS)continue;
   if(!best||ticks*3>best.repeatTicks)best={signal:'exact_repeated_control_motif',periodRuns:period,repeatTicks:ticks*3};
  }
 }
 return best?{version:1,mode:'review_only',...best,observedTicks:s.ticks}:null;
}
function traceReview(trace){const s=create();for(const [n,steer,brake] of trace)sample(s,steer,!!brake,true,n);return inspect(s);}
module.exports={create,reset,sample,inspect,traceReview};
