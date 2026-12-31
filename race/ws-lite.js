'use strict';
// Existing TTR beta transport, bounded RFC6455 text frames. No dependencies.
const crypto=require('node:crypto');
const sharedFrames=new WeakMap();
const utf8Decoder=new TextDecoder('utf-8',{fatal:true});
const MAGIC='258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
class WSConnection {
  constructor(socket,{maxMessageBytes=24000,onMessage,onClose}){
    this.socket=socket;this.maxMessageBytes=maxMessageBytes;this.onMessage=onMessage;this.onClose=onClose;
    this.buffer=Buffer.alloc(0);this.closed=false;this.closing=false;this.partType=0;this.parts=[];this.partSize=0;this.lastPong=Date.now();
    socket.on('data',b=>this.feed(b));socket.on('error',()=>this.terminate());socket.on('close',()=>this.terminate());
  }
  frame(op,payload=Buffer.alloc(0)){
    if(this.closed||this.socket.destroyed)return;
    const data=Buffer.isBuffer(payload)?payload:Buffer.from(String(payload));let hdr;
    if(data.length<126)hdr=Buffer.from([0x80|op,data.length]);
    else if(data.length<=65535){hdr=Buffer.alloc(4);hdr[0]=0x80|op;hdr[1]=126;hdr.writeUInt16BE(data.length,2);}
    else {hdr=Buffer.alloc(10);hdr[0]=0x80|op;hdr[1]=127;hdr.writeBigUInt64BE(BigInt(data.length),2);}
    if(op!==8&&this.socket.writableLength>180000){this.close(1013,'slow client');return;}
    this.socket.write(Buffer.concat([hdr,data]));
  }
  // Only for immutable broadcast payloads. A single wire frame per payload/opcode.
  /** A whole frame made elsewhere (race/r48-snapshot-encoder.cjs), the same bytes for everybody. */
  ready(wire){if(this.closed||this.socket.destroyed)return;if(this.socket.writableLength>180000){this.close(1013,'slow client');return;}this.socket.write(wire);}
  frameShared(op,data){
    if(this.closed||this.socket.destroyed)return;
    if(op!==1&&op!==2||!Buffer.isBuffer(data))return this.frame(op,data);
    if(this.socket.writableLength>180000){this.close(1013,'slow client');return;}
    let pair=sharedFrames.get(data);if(!pair){pair=[];sharedFrames.set(data,pair);}
    let wire=pair[op];if(!wire){const n=data.length,h=n<126?2:n<=65535?4:10;wire=Buffer.allocUnsafe(h+n);wire[0]=0x80|op;if(h===2)wire[1]=n;else if(h===4){wire[1]=126;wire.writeUInt16BE(n,2);}else{wire[1]=127;wire.writeBigUInt64BE(BigInt(n),2);}data.copy(wire,h);pair[op]=wire;}
    this.socket.write(wire);
  }
  send(obj){if(!this.closed&&!this.closing)this.frame(1,JSON.stringify(obj));}
  ping(){if(this.closed||this.closing)return;const now=Date.now();if(this.rttPending&&now-this.rttPending.at<6000)return;const data=crypto.randomBytes(8);this.rttPending={data,at:now};this.frame(9,data);}
  close(code=1000,reason=''){
    if(this.closed||this.closing)return;this.closing=true;
    const msg=Buffer.from(reason).subarray(0,100),data=Buffer.alloc(2+msg.length);
    data.writeUInt16BE(code,0);msg.copy(data,2);this.frame(8,data);
    this.socket.end();setTimeout(()=>{if(!this.socket.destroyed)this.socket.destroy();},1200).unref();
  }
  fail(code=1002,msg='protocol error'){this.close(code,msg);}
  feed(bytes){if(this.closed||this.closing)return;
    if(this.buffer.length+bytes.length>this.maxMessageBytes+10000){this.fail(1009,'buffer too large');return;}
    this.buffer=this.buffer.length?Buffer.concat([this.buffer,bytes]):bytes;
    while(this.buffer.length>=2&&!this.closed&&!this.closing){
      const b=this.buffer,fin=(b[0]&0x80)!==0,rsv=b[0]&0x70,op=b[0]&0x0f,masked=(b[1]&0x80)!==0;
      let n=b[1]&0x7f,pos=2;
      if(rsv||!masked){this.fail(1002,'bad frame');return;}
      if(n===126){if(b.length<4)return;n=b.readUInt16BE(2);pos=4;}
      else if(n===127){if(b.length<10)return;const big=b.readBigUInt64BE(2);if(big>BigInt(this.maxMessageBytes)){this.fail(1009,'too large');return;}n=Number(big);pos=10;}
      if(n>this.maxMessageBytes){this.fail(1009,'too large');return;}
      if((op&8)&&(!fin||n>125)){this.fail(1002,'bad control');return;}
      if(b.length<pos+4+n)return;
      const mask=b.subarray(pos,pos+4),data=Buffer.from(b.subarray(pos+4,pos+4+n));
      for(let i=0;i<data.length;i++)data[i]^=mask[i%4];this.buffer=b.subarray(pos+4+n);
      if(op===8){this.close(1000,'bye');return;}
      if(op===9){this.frame(10,data);continue;}
      if(op===10){this.lastPong=Date.now();const p=this.rttPending;if(p&&p.data.equals(data)){const ms=this.lastPong-p.at;if(ms>=0&&ms<=6000){this.rttRawMs=ms;this.rttJitter=this.rttMs==null?0:(this.rttJitter||0)*.75+Math.abs(ms-this.rttMs)*.25;this.rttMs=this.rttMs==null?ms:this.rttMs*.65+ms*.35;this.rttAt=this.lastPong;}this.rttPending=null;}continue;}
      if(op!==0&&op!==1){this.fail(1003,'text only');return;}
      if(op===1){if(this.partType){this.fail(1002,'nested messages');return;}this.partType=1;this.parts=[];this.partSize=0;}
      else if(!this.partType){this.fail(1002,'unexpected continuation');return;}
      this.parts.push(data);this.partSize+=data.length;
      if(this.partSize>this.maxMessageBytes||this.parts.length>512){this.fail(1009,'message too large');return;}
      if(fin){const full=this.parts.length===1?this.parts[0]:Buffer.concat(this.parts);this.partType=0;this.parts=[];this.partSize=0;
        let decoded;try{decoded=utf8Decoder.decode(full);}catch(_){this.fail(1007,'invalid utf8');return;}
        try{this.onMessage?.(decoded,this);}catch(err){console.error('[TTR R16A] message handler:',err);this.fail(1011,'server error');return;}
      }
    }
  }
  terminate(){if(this.closed)return;this.closed=true;this.closing=true;try{this.onClose?.(this);}catch(e){console.error(e);}}
}
function acceptWebSocket(req,socket,head,options){
  const key=req.headers['sec-websocket-key'];
  if(req.method!=='GET'||req.headers.upgrade?.toLowerCase()!=='websocket'||typeof key!=='string'||
     !/^[A-Za-z0-9+/]{22}==$/.test(key)||req.headers['sec-websocket-version']!=='13'){
    socket.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');return null;
  }
  const accept=crypto.createHash('sha1').update(key+MAGIC).digest('base64');
  socket.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: '+accept+'\r\n\r\n');
  socket.setNoDelay(true);const ws=new WSConnection(socket,options);if(head?.length)queueMicrotask(()=>ws.feed(head));return ws;
}
module.exports={WSConnection,acceptWebSocket};
