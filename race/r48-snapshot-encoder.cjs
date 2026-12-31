'use strict';
// From the state of a race to the bytes the phones receive: rounding, differences from the snapshot before, binary form, WebSocket frame already on.
// Same choices as broadcastSnapshot (race/service/snapshots-and-network.cjs) for a room where every page reads binary-v2 and differences, that is every page of
// today; verify-online-r48-threads.cjs compares the two byte by byte. Here it runs in the thread of the race, so the bytes are made once and only passed on.
const Wire=require('./snapshot-wire');
const compactNumber=(key,value)=>typeof value==='number'&&Number.isFinite(value)&&!Number.isInteger(value)&&Math.abs(value)<1e9?Math.round(value*1e5)/1e5:value;
/** History and full metrics travel once a second and at the end, not in every snapshot. */
function compactRace(state,index,hz){
 if(index%hz===1||state.finished)return state;
 const out={...state};
 if(state.environment){const {log,contactsByKind,contactSeconds,...live}=state.environment;out.environment=live;}
 if(state.server)out.server={debtMs:state.server.debtMs};
 return out;
}
/** A finished WebSocket frame (server to phone, no mask) in memory of its own, so that it can change thread without a copy. */
function frame(text,payload){
 const n=payload.length,h=n<126?2:n<=65535?4:10,out=new Uint8Array(h+n);out[0]=0x80|(text?1:2);
 if(h===2)out[1]=n;else{const v=new DataView(out.buffer);if(h===4){out[1]=126;v.setUint16(2,n);}else{out[1]=127;v.setUint32(2,Math.floor(n/4294967296));v.setUint32(6,n>>>0);}}
 out.set(payload,h);return out;
}
module.exports=function createEncoder({hz=30,fast=true,compact=true}={}){
 const Binary=require(fast?'./snapshot-binary-fast.cjs':'./snapshot-binary');let previous=null;
 const binary=object=>{const e=Binary.encode(object,2);return Buffer.from(e.buffer,e.byteOffset,e.byteLength);};
 /** `index` counts the snapshots of the race from 1; `full` asks for the whole state too, for a page that has no snapshot to start from. */
 return function encode(state,index,full=false){
  const serialized=JSON.stringify({type:'snapshot',state:compactRace(state,index,hz)},compact?compactNumber:undefined),data=Buffer.from(serialized);
  if(data.length>128000)throw Error('Snapshot too large');
  const canonical=JSON.parse(serialized).state,keyframe=!previous||index%hz===1||!!state.finished,out={tick:canonical.tick,previous:previous?.tick??null,jsonBytes:data.length,delta:null,full:null};
  if(!keyframe){
   const patch=Wire.build(previous,canonical);
   if(patch){
    let small=null;try{const b=binary(patch);if(b.length<data.length)small=b;}catch{/* text */}
    if(small)out.delta={text:false,bytes:small.length,wire:frame(false,small)};
    else{const t=Buffer.from(JSON.stringify(patch));if(t.length<data.length){let b=null;try{b=binary(patch);}catch{/* text */}
     out.delta=b&&b.length<t.length?{text:false,bytes:b.length,wire:frame(false,b)}:{text:true,bytes:t.length,wire:frame(true,t)};}}
   }
  }
  if(full||!out.delta){let b=null;try{b=binary({type:'snapshot',state:canonical});}catch{/* text */}
   out.full=b&&b.length<data.length?{text:false,bytes:b.length,wire:frame(false,b)}:{text:true,bytes:data.length,wire:frame(true,data)};}
  previous=canonical;return out;
 };
};
Object.assign(module.exports,{compactNumber,compactRace,frame});
