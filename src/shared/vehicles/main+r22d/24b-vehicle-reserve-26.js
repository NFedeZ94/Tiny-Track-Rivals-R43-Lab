/* TTR 26 R2 — six reserve models (collection R2, numbers 21-26), present in code but not playable.
   Single list of reserve IDs, link to the frozen catalogue versions (origin) and garage metrics.
   The metrics stay out of TTRShowroomI.data on purpose: that table drives the shared garage scale,
   the boot preload of posters and the visible roster, which remain those of the 20 cars.
   No physics profile, stats, unlock, career, CPU or online entry exists for these IDs.
   R6.2 atlases use a fixed centre, so every one of the 192 anchors is the cell centre. */
(()=>{'use strict';
const centre=()=>Object.freeze(Array.from({length:192},()=>Object.freeze([96,72])));
const entry=(maxW,maxH,length)=>Object.freeze({cols:12,rows:16,width:192,height:144,start:0,maxW,maxH,length,anchors:centre()});
const showroom=Object.freeze({
 fiat500:entry(141,102,93),
 f40:entry(163,102,118.3),
 maggiolino:entry(161,95,102),
 trike3:entry(135,105,79),
 mini:entry(150,109,89),
 rossa:entry(166,114,108.41192513241704)
});
const origin=Object.freeze({fiat500:'icone_13',f40:'icone_36',maggiolino:'icone_06',
 trike3:'veh_legends_08_trike_3',mini:'veh_legends_01_mini_s',rossa:'copertina_rossa_r10'});
window.TTRVehicleReserve26=Object.freeze({
 ids:Object.freeze(Object.keys(showroom)),enabled:false,origin,showroom,
 poster:id=>'assets/showroom-r15i/'+id+'.png?v=r26'
});
})();
