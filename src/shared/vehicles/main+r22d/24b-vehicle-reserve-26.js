/* TTR 26 R2 — six reserve models (collection R2, numbers 21-26), present in code but not playable.
   Single list of reserve IDs, game names, link to the frozen catalogue versions (origin) and garage metrics.
   IDs, file names and game names are original to Tiny Track Rivals (owner's choice, 20/12/2026);
   origin keeps only the internal code of the source catalogue entry, for traceability.
   The metrics stay out of TTRShowroomI.data on purpose: that table drives the shared garage scale,
   the boot preload of posters and the visible roster, which remain those of the 20 cars.
   No physics profile, stats, unlock, career, CPU or online entry exists for these IDs.
   R6.2 atlases use a fixed centre, so every one of the 192 anchors is the cell centre. */
(()=>{'use strict';
const centre=()=>Object.freeze(Array.from({length:192},()=>Object.freeze([96,72])));
const entry=(maxW,maxH,length)=>Object.freeze({cols:12,rows:16,width:192,height:144,start:0,maxW,maxH,length,anchors:centre()});
const showroom=Object.freeze({
 bottone:entry(141,102,93),
 rovente:entry(163,102,118.3),
 bolla:entry(161,95,102),
 trike3:entry(135,105,79),
 scheggia:entry(150,109,89),
 rossa:entry(166,114,108.41192513241704)
});
const names=Object.freeze({bottone:'Bottone',rovente:'Rovente GT',bolla:'Bolla S',
 trike3:'Trike 3',scheggia:'Scheggia R',rossa:'Copertina Rossa'});
const origin=Object.freeze({bottone:'icone_13',rovente:'icone_36',bolla:'icone_06',
 trike3:'veh_legends_08_trike_3',scheggia:'veh_legends_01_mini_s',rossa:'copertina_rossa_r10'});
window.TTRVehicleReserve26=Object.freeze({
 ids:Object.freeze(Object.keys(showroom)),enabled:false,names,origin,showroom,
 poster:id=>'assets/showroom-r15i/'+id+'.png?v=r26'
});
})();
