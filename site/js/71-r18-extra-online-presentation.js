/* Explicit, versioned ordinary-online QA presentation contract. No simulation, no writes. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.TTRExtraOnlinePresentation=api;})(typeof globalThis==='object'?globalThis:this,function(){
'use strict';
const TRACKS=Object.freeze(['giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']);
const FEATURE='palco3d_extra_r18_lab_v1';
const version=1;
function gates(rows,expected){if(!Array.isArray(rows)||!Array.isArray(expected)||rows.length!==expected.length||rows.length<1||rows.length>2)return null;return rows.every((g,i)=>g&&g.id===expected[i].id&&['closed','opening','open'].includes(g.state)&&Number.isFinite(g.duration)&&Math.abs(g.duration-expected[i].duration)<1e-5&&(g.state==='closed'?g.openingAt===null&&g.openedAt===null:g.state==='opening'?Number.isFinite(g.openingAt)&&g.openedAt===null:Number.isFinite(g.openingAt)&&Number.isFinite(g.openedAt)&&Math.abs(g.openedAt-g.openingAt-g.duration)<1e-4))?rows.map(g=>({id:g.id,state:g.state,duration:g.duration,openingAt:g.openingAt,openedAt:g.openedAt})):null;}
function record(frames,ms,rows,expected,props){const gate=gates(rows,expected);if(!gate||!Number.isFinite(ms))return false;if(frames.length&&ms<frames.at(-1).ms)return false;const x={ms,gates:gate,props:Array.isArray(props)?props.slice(0,12):[]};if(frames.length&&ms===frames.at(-1).ms)frames[frames.length-1]=x;else frames.push(x);while(frames.length>180)frames.shift();return true;}
function frameAt(frames,ms){if(!frames?.length||!Number.isFinite(ms))return null;let selected=null;for(const f of frames){if(f.ms>ms)break;selected=f;}return selected;}
function fraction(g,time){if(!g||g.state==='closed')return 0;if(g.state==='open')return 1;return Math.max(0,Math.min(1,(time-g.openingAt)/g.duration));}
// Reconstruct only stage inputs, using exact authored branch objects. Never trust a wire object as executable code.
function branch(row,track){const b=row?.r11b||row;if(!b||typeof b!=='object')return {};
 const resolve=k=>{const x=b[k],s=track?.shortcuts?.find(y=>y.id===x?.id);return s&&Number.isFinite(x.t)&&x.t>=0&&x.t<=1.05?{s,t:Math.min(1,x.t)}:null;};
 return {seasonBranch:resolve('season'),seasonCandidate:resolve('candidate'),sofaBranch:Number.isFinite(b.sofa?.t)&&b.sofa.t>=0&&b.sofa.t<=1.05?{t:Math.min(1,b.sofa.t)}:null,marketState:typeof b.market==='string'?b.market:null,gardenBranch:typeof b.gb==='string'&&track?.shortcuts?.some(x=>x.id===b.gb)?b.gb:null,gardenCandidate:typeof b.gc==='string'&&track?.shortcuts?.some(x=>x.id===b.gc)?{id:b.gc,gate:!!b.gate}:null,gardenFall:Number(b.gf)||0,gardenFallLatched:!!b.gfl,gardenFallStartHeight:Number(b.gfh)||0,gardenShardBump:Number(b.gsb)||0,seasonTextureHop:Number(b.hop)||0,sofaCableBump:Number(b.cable)||0,offtrack:!!b.off};
}
function popcorn(list,rows){const keep=list.filter(o=>!String(o.id||'').startsWith('pop-event-'));const valid=(rows||[]).filter(o=>o&&/^pop-event-\d+$/.test(o.id)&&Number.isFinite(o.x)&&Number.isFinite(o.y)&&Number.isFinite(o.a)&&Number.isFinite(o.drop)).slice(0,12);for(const o of valid)keep.push({id:o.id,kind:'popcorn',type:'sofa-popcorn',movable:true,solid:false,visualOnly:true,r:13,x:o.x,y:o.y,a:o.a,drop:o.drop});list.splice(0,list.length,...keep);}
return Object.freeze({TRACKS,FEATURE,version,gates,record,frameAt,fraction,branch,popcorn});
});
