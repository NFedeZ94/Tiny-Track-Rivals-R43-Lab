'use strict';
// Cooperative, single-owner scheduling. No overlapping passes or discarded elapsed time.
function createRoomPump({rooms,visit,finish,isClosing,sliceMs,now,wall,defer,metrics}){
 let pending=null;
 function run(pass){
  if(isClosing()||pending!==pass){if(pending===pass)pending=null;return;}
  const start=now();let visited=0;
  try{
   while(pass.index<pass.rooms.length){
    if(sliceMs&&visited&&now()-start>=sliceMs){metrics.roomYields++;defer(()=>run(pass));return;}
    visit(pass.rooms[pass.index++],sliceMs?now():pass.now,sliceMs?wall():pass.wall);visited++;
   }
   pending=null;metrics.roomPasses++;finish(sliceMs?wall():pass.wall);
  }catch(e){pending=null;throw e;}
  finally{metrics.roomSliceMaxMs=Math.max(metrics.roomSliceMaxMs,now()-start);}
 }
 return ()=>{if(isClosing())return;if(pending){metrics.roomPassSkipped++;return;}const t=now(),w=wall();pending={rooms:rooms(),index:0,now:t,wall:w};run(pending);};
}
module.exports={createRoomPump};
