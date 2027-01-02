(()=>{'use strict';
// S18. One fixed car identity plus seven alternate paints and a separate gold finish.
const PAINT=Object.freeze({"campanella":{"palette":["356ad9","da3c43","42bc69","f1f0eb","a94de3","414856","28c5d5"],"roles":[],"exact":{"from":["ffb714","ffda5c","d77b0f","a75a0c"],"color1":["356ad9","488fff","2850a4","1f3e7e"],"color2":["da3c43","ff515a","a52d33","7f2327"],"color3":["42bc69","59fe8e","328e4f","266d3d"],"color4":["f1f0eb","ffffff","b6b5b1","8c8c89"],"color5":["a94de3","e468ff","803aab","622d84"],"color6":["414856","586174","313641","262a32"],"color7":["28c5d5","36ffff","1e95a1","17737c"],"gold":["d5a338","ffdc4c","a17b2a","7c5f21"]},"goldPanels":{"count":28082,"zones":[{"rgb":"141924","ranges":[[371,372],[466,466],[532,532],[611,612],[757,759],[813,815],[924,927],[1424,1425],[1547,1548],[2036,2037],[2238,2239],[2350,2351],[2353,2354],[2458,2459],[2707,2708],[2806,2807],[2887,2888],[3341,3342],[3491,3492],[3558,3559],[3690,3691],[3758,3758],[3841,3842],[4262,4263],[4476,4477],[4576,4577],[4626,4627],[4640,4640],[4838,4839],[5010,5013],[5260,5261],[5393,5394],[5427,5428],[5462,5463],[5658,5658],[5697,5698],[6207,6208],[6314,6316],[6547,6548],[6655,6655],[7045,7046],[7293,7294],[7390,7391],[7438,7438],[7598,7598],[7739,7739],[7783,7784],[7873,7873],[7888,7889],[8092,8093],[8115,8118],[8247,8250],[8253,8254],[8475,8476],[8577,8582],[8597,8598],[8788,8789],[8860,8861],[8864,8865],[8971,8972],[9096,9097],[9235,9236],[9254,9255],[9503,9503],[9635,9636],[9697,9698],[9909,9909],[10109,10110],[10130,10131],[10220,10220],[10325,10326],[10436,10436],[10480,10481],[10623,10623],[10725,10727],[10730,10730],[10892,10893],[11084,11085],[11179,11181],[11205,11206],[11208,11209],[11722,11723],[11787,11788],[11828,11829],[11858,11858],[12117,12118],[12227,12228],[12233,12233],[12491,12493],[13010,13011],[13061,13061],[13086,13086],[13254,13254],[13309,13310],[13625,13626],[13706,13706],[13785,13786],[13815,13816],[13922,13923],[14017,14018],[14071,14072],[14285,14286],[14395,14396],[14950,14951],[15429,15431],[16580,16581],[16705,16706],[17006,17007],[17011,17011],[17208,17209],[17373,17376],[17476,17477],[17593,17593],[17627,17627],[17689,17690],[17709,17710],[18177,18178],[18265,18266],[18473,18474],[18596,18597],[18693,18694],[19402,19404],[19776,19777],[20036,20036],[20421,20421],[20828,20829],[20831,20832],[20953,20954],[21070,21071],[21129,21130],[21340,21341],[21713,21714],[22181,22182],[22306,22306],[22527,22528],[22730,22731],[23085,23086],[23505,23506],[23561,23562],[23961,23962],[24037,24037],[24124,24125],[24130,24132],[24283,24283],[24378,24379],[24437,24438],[24657,24657],[24662,24663],[24802,24803],[25033,25034],[25138,25140],[25187,25187],[25311,25311],[25361,25362],[25410,25411],[25485,25485],[25727,25728],[25782,25783],[26020,26022],[26217,26218],[26458,26458],[26482,26483],[26486,26487],[26554,26555],[26616,26617],[26660,26665],[26971,26974],[27051,27053],[27223,27224],[27227,27228],[27520,27521],[27545,27546],[27677,27678],[27773,27773],[27798,27803],[27871,27871],[28032,28081]]},{"rgb":"343a47","ranges":[[1483,1517],[2901,2935],[7261,7290],[8438,8472],[15238,15267],[23355,23372],[23375,23391],[25261,25265]]},{"rgb":"242937","ranges":[[5512,5515],[8828,8835],[9065,9066],[9071,9072],[9400,9403],[9410,9411],[9422,9423],[12196,12203],[12560,12563],[12861,12864],[13000,13003],[16404,16407],[22801,22804],[24498,24501],[25233,25234],[25239,25240],[26520,26523]]}]}},"cava":{"palette":["356ad9","da3c43","42bc69","f1f0eb","a94de3","414856","28c5d5"],"roles":[],"exact":{"from":["e3970b","ffba16","ffcf3d","ae6712","f4a224","945117","d68a12","ffdb55","ffb713","ffe17c"],"color1":["2963c1","356ad9","5076d9","265b94","3d7bd0","26577e","2c65b6","617ed9","336ad9","7d94d9"],"color2":["c2303e","da3c43","da5756","952b40","d14458","7f2a42","b73244","da6b67","da3a42","da8381"],"color3":["36a754","42bc69","56bc7c","2f803c","47b45f","2c6d31","379e4f","63bc87","40bc67","77bc92"],"color4":["d7d5d1","f1f0eb","f1f0ec","a4a3a0","e7e5e1","8c8b89","cac9c5","f1f1ed","f1f0eb","f1f1ee"],"color5":["8d3fca","a94de3","b966e3","64369b","9853d9","513384","8240bf","c276e3","a74be3","c88fe3"],"color6":["39414d","414856","454956","2d343b","404852","272d32","373e48","474a56","414856","4a4d56"],"color7":["1db8be","28c5d5","45c1d5","1e918a","31cccb","1f7c6e","21b3b3","57bfd5","26c6d5","74c5d5"],"gold":["be872c","d5a338","d5b252","915f28","cc9140","7c4d27","b37d2f","d5ba62","d5a136","d5bf7d"]},"goldPanels":{"count":47627,"zones":[{"rgb":"10141e","ranges":[[8478,8478],[8481,8481],[10972,10972],[10975,10975],[32454,32454],[32456,32456],[44347,44347],[44349,44349],[44492,44492],[44494,44494]]},{"rgb":"171c26","ranges":[[159,160],[165,166],[277,280],[366,369],[378,381],[414,417],[641,644],[758,761],[860,863],[1003,1004],[1013,1014],[1216,1219],[1437,1440],[1591,1592],[1597,1598],[1802,1805],[2273,2280],[2842,2845],[3055,3058],[3159,3162],[3478,3479],[3482,3483],[3600,3603],[3753,3756],[38427,38428],[38431,38432],[38616,38619],[39058,39065],[39207,39210],[39365,39368],[39784,39791],[39804,39805],[39808,39809],[39994,39997],[40555,40558],[40734,40741],[41231,41232],[41235,41236],[41287,41290],[41399,41402],[41592,41599],[41702,41709],[41838,41841],[41932,41935],[42459,42462],[42471,42474],[42985,42986],[42993,42994],[43215,43218],[43469,43476],[43641,43644],[43816,43817],[43820,43821],[44306,44313],[45595,45602],[46133,46136],[46285,46288],[46442,46445],[46626,46629],[46819,46822],[47009,47012],[47073,47080],[47615,47618]]},{"rgb":"323846","ranges":[[32340,32343],[32509,32512],[32821,32828],[32960,32963],[33346,33349],[33701,33708],[33717,33720],[33977,33980],[34364,34367],[34541,34548],[34886,34889],[34946,34949],[35096,35097],[35106,35107],[35405,35412],[35512,35519],[35659,35660],[35669,35670],[35846,35847],[35852,35853],[36351,36354],[36379,36382],[36930,36931],[36934,36935],[37010,37017],[37143,37146],[37355,37358],[37495,37498],[37720,37727],[37774,37777],[37780,37783],[37929,37932],[38071,38074],[38324,38327],[38391,38398],[38429,38430],[38433,38434],[38475,38482],[39098,39101],[39231,39234],[39403,39410],[39542,39549],[39680,39683],[39770,39771],[39774,39775],[39806,39807],[39810,39811],[40174,40177],[40186,40189],[40505,40506],[40511,40512],[40815,40818],[41233,41234],[41237,41238],[41678,41685],[42080,42083],[42195,42198],[42435,42442],[42824,42827],[42989,42990],[42995,42996]]}]}},"scatto":{"palette":["9743f0","40f0f0","ff7814","f5eff0","414856","31c649","2263ed"],"roles":[],"mesh":{"body":{"vernice":"ed303e","bordo":"ed5c6a","spalla":"ae2834"},"vertexCount":7550,"decal":{}}},"tuono":{"palette":["a628ff","ff9228","28ffb1","f5eff0","2263ed","eb3d93","31c649"],"roles":["ffbf43","ed9326","ffeab3"],"fixedDecal":{"2":["24384f","162538","77a7ca"],"3":["dd5852","7f2338","ffddd0"]},"extraDecal":{"4":["196b7d","0b354a","6eacb4"],"5":["f2e3b2","b78955","fff8dd"],"6":["364052","172231","a7b9cc"],"7":["74293e","3e1828","d58e87"]},"bodyRoles":["2d3240","596378","252833"],"mesh":{"body":{"vernice":"2d3240","spalla":"252833","bordo":"596378"},"vertexCount":28119,"decal":{"0":{"rgb":"ffbf43","ranges":[[7478,7564],[7913,7951],[21598,21621],[25667,25728],[25925,25996],[26783,26854]]},"1":{"rgb":"ed9326","ranges":[[7565,7680],[7952,8003],[21622,21653],[25729,25852],[25997,26068],[26855,26926]]},"2":{"rgb":"ffeab3","ranges":[[7797,7912],[8056,8107],[21686,21717],[26069,26140],[26927,26998]]}},"scoop":{"rgb":"3c4353","range":[27569,27662]}}},"polvere":{"palette":["ff7814","da4a3a","823ada","f5eff0","31c649","414856","eb3d93"],"roles":[],"mesh":{"body":{"vernice":"3a9cda","bordo":"61b1e4"},"vertexCount":11072,"decal":{}}},"lampo":{"palette":["e29a46","9068df","e75b88","f5eff0","02c8d8","414856","2263ed"],"roles":[],"mesh":{"body":{"vernice":"a4e52f","bordo":"c2f964","spalla":"7fbb26"},"vertexCount":14764,"decal":{}},"exact":{"from":["a4e52f","c2f964","7fbb26","436c20","b2ed44"],"color1":["e29a46","e4af71","a67439","694a26","dba25e"],"color2":["9068df","a488e8","6b50a8","43336d","9577e0"],"color3":["e75b88","e87ea4","a94769","6b2d45","df6c96"],"color4":["f5eff0","f3f1f5","b3b1b4","727174","ebeaee"],"color5":["02c8d8","36d3e2","0495a3","025f69","1dc9da"],"color6":["414856","676f7d","323945","1f242e","525c6b"],"color7":["2263ed","4f84f3","1b4cb2","113173","3873eb"],"gold":["d5a338","dab666","9c7a2f","634e20","d0aa52"],"special":{"8094aa":["8094aa","98aabf","5f7081","3c4754","889db3"]}}},"aero":{"palette":["3bb7ed","ed3b3b","b43bed","f5eff0","414856","31c649","9ccd35"],"roles":[],"mesh":{"body":{"vernice":"f6751a","spalla":"b4591a","bordo":"f4924e"},"vertexCount":39714,"decal":{}},"bodyRoles":["f6751a","f4924e","b4591a"]},"enduro":{"palette":["9d2ff5","2ff5d1","f5992f","f5eff0","414856","2263ed","31c649"],"roles":["f7faf6"],"fixedDecal":{"2":["3d2c68"],"3":["1e3854"]},"extraDecal":{"4":["a92f40"],"5":["f6d4aa"],"6":["daf1f6"],"7":["23416e"]},"bodyRoles":["db253d","df546a","a12033"],"mesh":{"body":{"vernice":"db253d","spalla":"a12033","bordo":"df546a"},"vertexCount":45901,"decal":{"0":{"rgb":"f7faf6"}}},"goldDecal":["101520"]},"brezza":{"palette":["ea883c","975fd5","69bf57","f5eff0","eb3d93","414856","87552b"],"roles":[],"mesh":{"body":{"vernice":"20aaec","spalla":"1a7fb1","bordo":"4dbcf2"},"vertexCount":17304,"decal":{}},"bodyRoles":["20aaec","4dbcf2","1a7fb1"]},"volt":{"palette":["ee4843","ff7814","5071d7","31c649","02c8d8","a930e5","414856"],"roles":["0ec7d4"],"fixedDecal":{"2":["4b357b"],"3":["f3e7c2"]},"extraDecal":{"4":["763746"],"5":["21325b"],"6":["ffe071"],"7":["65e7e0"]},"bodyRoles":["edf2f4","edf4f8","aeb3b7"],"mesh":{"body":{"vernice":"edf2f4","spalla":"aeb3b7","bordo":"edf4f8"},"vertexCount":37135,"decal":{"0":{"rgb":"0ec7d4"}}}},"roccia":{"palette":["2f517b","864634","d9dcdd","02c8d8","dfbd21","a930e5","f44a30"],"roles":[],"mesh":{"body":{"vernice":"596473","bordo":"798594","spalla":"434d5a"},"vertexCount":8455,"decal":{}}},"martello":{"palette":["325c96","e49a2c","4d5851","f5eff0","a930e5","02c8d8","31c649"],"roles":[],"mesh":{"body":{"vernice":"da2836","bordo":"f65455","spalla":"ae1b2b"},"vertexCount":20068,"decal":{}},"exact":{"from":["da2836","f65455","ae1b2b","701020"],"color1":["325c96","5b7faf","274773","182d4b"],"color2":["e49a2c","e6af5c","a77427","6a4a1a"],"color3":["4d5851","707c79","3a4441","242b2b"],"color4":["f5eff0","f3f1f5","b3b1b4","727174"],"color5":["a930e5","b85ced","7d28ac","4f196f"],"color6":["02c8d8","36d3e2","0495a3","025f69"],"color7":["31c649","5ad173","26943c","185e28"],"gold":["d5a338","dab666","9c7a2f","634e20"]}},"turbovan":{"palette":["357fc1","d13a42","eaece4","a930e5","ff7814","414856","02c8d8"],"roles":["0e141e","282f39"],"bodyRoles":["20c369","4dcf8c","1a9153"],"protectOnly":true,"mesh":{"body":{"vernice":"20c369","bordo":"4dcf8c","spalla":"1a9153"},"vertexCount":11547,"decal":{}}},"titan":{"palette":["846c43","3c597c","c5c7c1","02c8d8","a930e5","ff981f","2263ed"],"roles":[],"exact":{"from":["587634","425a2c","273921","779059","e2c489","cfab72","af8855"],"color1":["846c43","685535","453823","b2925a","e2c489","cfab72","af8855"],"color2":["3c597c","2f4661","1f2e41","5178a7","e2c489","cfab72","af8855"],"color3":["c5c7c1","9b9c98","666864","ffffff","e2c489","cfab72","af8855"],"color4":["02c8d8","029daa","016870","03ffff","e2c489","cfab72","af8855"],"color5":["a930e5","8526b4","581977","e441ff","e2c489","cfab72","af8855"],"color6":["ff981f","c97818","854f10","ffcd2a","e2c489","cfab72","af8855"],"color7":["2263ed","1b4eba","12347b","2e86ff","e2c489","cfab72","af8855"],"gold":["d5a338","a7802c","6f551d","ffdc4c","171c27","101520","313644"]}},"hotflash":{"palette":["3971d1","ff7814","373b3f","f5eff0","31c649","a930e5","02c8d8"],"roles":["ffab15","ffe257"],"fixedDecal":{"2":["a72432","ec5b24"]},"extraDecal":{"4":["81273d","e9692c"],"5":["a72432","fff0b0"],"7":["a72432","ec5b24"]},"bodyRoles":["d92932",null,"9f232b"],"mesh":{"body":{"vernice":"d92932","spalla":"9f232b"},"vertexCount":8374,"decal":{"0":{"rgb":"ffab15"},"1":{"rgb":"ffe257"}}},"goldDecal":["0b0e16","202532"]},"metrocab":{"palette":["ff7814","f8fbfd","4677ab","87552b","eb3d93","31c649","02c8d8"],"roles":[],"exact":{"from":["edcc85","edd6a2","ae9867","7c6c51"],"color1":["ff7814","ffa243","bc4f12","84310d"],"color2":["f8fbfd","ffffff","babdbe","898b8c"],"color3":["4677ab","4c82ba","355980","27425f"],"color4":["87552b","935d2f","654020","4b2f18"],"color5":["eb3d93","ff42a0","b12e6e","822251"],"color6":["31c649","35d84f","259537","1b6e28"],"color7":["02c8d8","02daeb","0296a2","016f78"],"gold":["d5a338","e8b23d","a07a2a","765a1f"]}},"interceptor":{"palette":["334c85","556168","2a5d43","f5eff0","ff981f","02c8d8","a930e5"],"roles":[],"mesh":{"body":{"vernice":"242d3b","spalla":"1d2531","bordo":"505a68"},"vertexCount":12436,"decal":{}}},"retrosprint":{"palette":["c4282e","ff7814","d1d6da","a930e5","414856","31c649","eb3d93"],"roles":[],"mesh":{"body":{"vernice":"15bcc7","spalla":"128c96","bordo":"44cad5"},"vertexCount":21497,"decal":{}},"bodyRoles":["15bcc7","44cad5","128c96"]},"apex":{"palette":["192f72","ff7814","444958","ff80bc","006950","249bd2","ee1824"],"roles":[],"mesh":{"body":{"vernice":"f9f9f6","bordo":"cdced9"},"vertexCount":11938,"decal":{}},"exact":{"from":["f9f9f6","cdced9","ff3029"],"color1":["192f72","0d1d53","c2162b"],"color2":["ff7814","d44b0c","13171f"],"color3":["444958","292e38","22efc5"],"color4":["ff80bc","bf407e","2475d8"],"color5":["006950","004433","0c1119"],"color6":["249bd2","1479a9","ffdb17"],"color7":["ee1824","ba0a15","ee1824"],"gold":["d5a338","b28b35","101622"]},"bodyRoles":["f9f9f6","cdced9"]},"tempesta":{"palette":["d43037","34a46b","7536ba","f5eff0","ff7814","02c8d8","eb3d93"],"roles":["f4faff"],"fixedDecal":{"2":["fff4bd"],"3":["f5d166"]},"extraDecal":{"4":["23354c"],"5":["812037"],"6":["29456c"],"7":["384052"]},"bodyRoles":["1c58ea","5492ff","1241af"],"mesh":{"body":{"vernice":"1c58ea","bordo":"5492ff","spalla":"1241af"},"vertexCount":17932,"decal":{"0":{"rgb":"f4faff"}}},"exact":{"from":["1c58ea","5492ff","1241af","082971","f4faff"],"color1":["d43037","d95c65","9c282f","63191f","f4faff"],"color2":["34a46b","5db78d","287b54","194e37","fff4bd"],"color3":["7536ba","8f61cb","572c8d","371c5c","f5d166"],"color4":["f5eff0","f3f1f5","b3b1b4","727174","23354c"],"color5":["ff7814","ff9c45","bd4a10","76280a","812037"],"color6":["02c8d8","36d3e2","0495a3","025f69","29456c"],"color7":["eb3d93","eb67ad","ac3171","6d1f4a","384052"],"gold":["d5a338","dab666","9c7a2f","634e20","101520"]}},"neon":{"palette":["1e95b4","b2791d","1db241","f5eff0","25345a","ff981f","9ccd35"],"roles":[],"mesh":{"body":{"vernice":"8735cc","bordo":"ba6cfa","spalla":"6225a1"},"vertexCount":15031,"decal":{}},"exact":{"from":["8735cc","ba6cfa","6225a1","42166d","361051"],"color1":["1e95b4","4da4c3","197089","0f4859","0b3541"],"color2":["b2791d","b79056","835c1c","533b13","3e2b0e"],"color3":["1db241","4cb970","188536","0e5524","0b3f1a"],"color4":["f5eff0","e7e5ee","b3b1b4","727174","545356"],"color5":["25345a","525e82","1e2a48","121b2f","0e1423"],"color6":["ff981f","efa657","bb721d","764914","58360f"],"color7":["9ccd35","a7cd67","73992d","49611e","364816"],"gold":["d5a338","d0ae69","9c7a2f","634e20","493917"]},"bodyRoles":["8735cc","ba6cfa","6225a1","42166d","361051"]},"behemoth":{"palette":["e8452e","2f8bdf","f78224","f5eff0","a930e5","414856","eb3d93"],"roles":[],"mesh":{"body":{"vernice":"78cf19","bordo":"92d84e"},"vertexCount":48147,"decal":{}},"exact":{"from":["78cd1f","69c518","519514","315d13","87d13e"],"color1":["ee5734","e8452e","b13425","6a231d","ea6d4f"],"color2":["4398d7","2f8bdf","2569aa","17436c","5aa3d9"],"color3":["fc9033","f78224","bc611c","754018","f99745"],"color4":["faf4e7","f5eff0","bbb4b7","707074","f4f1e6"],"color5":["b343dd","a930e5","8224af","4e1a6f","b95cde"],"color6":["535a59","414856","333643","1f242f","686f6e"],"color7":["f14f91","eb3d93","b32e71","6c1f4a","ec679e"],"gold":["ddb041","d6a53d","a47d30","624e23","dcb85b"],"special":{"69c518":["78cd1f","69c518","519514","315d13","87d13e"]}}},"bottone":{"palette":["56bde7","76c697","f36f47","f5eff0","a930e5","414856","eb3d93"],"roles":[]},"rovente":{"palette":["ffc229","0552da","f4f4ef","31c649","a930e5","414856","02c8d8"],"roles":[]},"bolla":{"palette":["6abbd3","e5aa3a","62bc9f","a930e5","414856","97572f","02c8d8"],"roles":[]},"trike3":{"palette":["ffbe13","49c9da","65ce45","f5eff0","a930e5","414856","eb3d93"],"roles":["fff6e2"],"fixedDecal":{"1":["9d2938"],"2":["43346d"],"3":["e1e9e9"]},"extraDecal":{"4":["a23c39"],"7":["343b52"]}},"scheggia":{"palette":["106754","007edd","faa51f","f5eff0","a930e5","31c649","eb3d93"],"roles":["fff6e2"],"fixedDecal":{"3":["17465b"]},"extraDecal":{"4":["842b42"],"5":["f6e2b9"],"6":["fff1c8"],"7":["24354d"]}},"rossa":{"palette":["ffd044","16b9b4","fd7825","f5eff0","a930e5","31c649","eb3d93"],"roles":[]}});
function ttrNormalizePaint(id,hex){return id==='behemoth'&&/^(f9b529|eca91f)$/.test(hex)?'f78224':id==='apex'&&hex==='02c8d8'?'249bd2':hex;}
function paintPolicy(id){return PAINT[id]||null;}
function paintColor(key){const m=/^(.+)_color([1-7])$/.exec(key||'');const c=m&&PAINT[m[1]]?.palette[Number(m[2])-1];return c?'#'+c:null;}
function decalColors(id,variant){const p=PAINT[id];if(!p||p.protectOnly)return null;return (variant<=3?p.fixedDecal:p.extraDecal)?.[variant]||null;}
function paintRGB(hex){if(!/^[a-f0-9]{6}$/i.test(hex||''))return null;const n=parseInt(hex,16);return [n>>16,(n>>8)&255,n&255];}
function paintBodyTargets(hex){
 const c=paintRGB(hex);if(!c)return null;
 const cl=v=>Math.min(255,Math.max(0,Math.round(v)));
 return [c,c.map((v,i)=>cl(v*.78+[52,55,58][i])),c.map((v,i)=>cl(v*.72+[3,5,7][i]))];
}
// Exact per-material palettes. Non-body finishes are keyed by source swatch.
function ttrExactPaint(rgba,p,hex,base){
 if(!paintRGB(hex)||hex===base)return false;
 const to=p.exact['color'+(p.palette.indexOf(hex)+1)]||p.exact.special?.[hex]||p.exact.gold,map=new Map(p.exact.from.map((c,i)=>[parseInt(c,16),paintRGB(to[i])]));let changed=false;
 for(let i=0;i<rgba.length;i+=4){if(rgba[i+3]<201)continue;const c=map.get((rgba[i]<<16)|(rgba[i+1]<<8)|rgba[i+2]);if(c){for(let j=0;j<3;j++)rgba[i+j]=c[j];changed=true;}}
 if(hex==='d5a338'&&p.goldPanels&&rgba.length===p.goldPanels.count*4){
  for(const zone of p.goldPanels.zones){
   const rgb=paintRGB(zone.rgb);
   for(const [first,last] of zone.ranges)for(let v=first;v<=last;v++)if(rgba[v*4+3]===255)rgba.set(rgb,v*4);
  }
 }
 return changed;
}
function tintMesh(rgba,baseHex,targetHex,model){
 const p=PAINT[model],m=p?.mesh,hex=ttrNormalizePaint(model,String(targetHex||'').replace(/^#/,'').toLowerCase());
 if(p?.exact)return ttrExactPaint(rgba,p,hex,String(baseHex||'').replace(/^#/,'').toLowerCase());
 if(!m||rgba.length!==m.vertexCount*4||!paintRGB(hex)||String(targetHex).toLowerCase()===String(baseHex).toLowerCase())return false;
 const coats=paintBodyTargets(hex),body=new Map(),decor=new Map();
 for(const [j,key] of ['vernice','bordo','spalla'].entries())if(m.body[key])body.set(parseInt(m.body[key],16),coats[j]);
 const variant=p.palette.indexOf(hex)+1,secondary=hex==='d5a338'?(model==='tuono'?['202838','101928','525e70']:p.goldDecal):variant>0?decalColors(model,variant):null;
 if(m.scoop)decor.set(parseInt(m.scoop.rgb,16),{rgb:coats[0],ranges:[m.scoop.range]});
 if(secondary)for(const [j,role] of Object.entries(m.decal)){
  const c=paintRGB(secondary[Number(j)]);if(c)decor.set(parseInt(role.rgb,16),{rgb:c,ranges:role.ranges||null});
 }
 let changed=false;
 for(let i=0;i<rgba.length;i+=4){
  if(rgba[i+3]<201)continue;const key=(rgba[i]<<16)|(rgba[i+1]<<8)|rgba[i+2];
  let c=body.get(key);const dec=decor.get(key);
  if(dec&&(!dec.ranges||dec.ranges.some(([a,b])=>i/4>=a&&i/4<=b)))c=dec.rgb;
  if(!c)continue;
  for(let j=0;j<3;j++){if(rgba[i+j]!==c[j])changed=true;rgba[i+j]=c[j];}
 }
 return changed;
}
function ttrResultPaintColor(hex){
 const m=/^#([a-f\d]{6})$/i.exec(hex||'');
 if(!m)return null;
 const n=parseInt(m[1],16),r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255;
 return ttrResultRgbHsl(r,g,b);
}
function ttrResultRgbHsl(r,g,b){
 const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min,l=(max+min)/2;
 let h=0,s=delta===0?0:delta/(1-Math.abs(2*l-1));
 if(delta){if(max===r)h=((g-b)/delta)%6;else if(max===g)h=(b-r)/delta+2;else h=(r-g)/delta+4;h=(h*60+360)%360;}
 return [h,s,l];
}
function ttrResultHslRgb(h,s,l){
 const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;
 const a=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];
 return [a[0]+m,a[1]+m,a[2]+m];
}
function ttrTintResultBody(source,baseHex,targetHex,model){
 const g=source.getContext('2d',{willReadFrequently:true});
 const frame=g.getImageData(0,0,source.width,source.height);
 if(tintPixels(frame.data,baseHex,targetHex,model))g.putImageData(frame,0,0);
}
// Four cars have a grey, black or white body: there is no hue to look for, and the search below would only paint the windows. Their body is what has next
// to no colour and is as light as their paint: the lightness of the paint, the darkest and the lightest shade of it.
const TTR_GREY_BODY=Object.freeze({tuono:[.20,.13,.33],roccia:[.39,.24,.60],interceptor:[.17,.125,.26],volt:[.92,.55,2]});
function ttrGreyBody(rgba,target,[paint,dark,light]){
 const step=(v,a,b)=>Math.min(1,Math.max(0,(v-a)/(b-a)));
 for(let i=0;i<rgba.length;i+=4){
  if(rgba[i+3]<18)continue;
  const most=Math.max(rgba[i],rgba[i+1],rgba[i+2])/255,least=Math.min(rgba[i],rgba[i+1],rgba[i+2])/255,l=(most+least)/2;
  const w=step(most-least,.17,.13)*step(l,dark-.02,dark+.02)*step(l,light+.05,light);
  if(w<.035)continue;
  const rgb=ttrResultHslRgb(target[0],target[1]*.92,Math.min(.9,target[2]*.94*Math.pow(l/paint,.6)));
  for(let j=0;j<3;j++)rgba[i+j]=Math.round(rgba[i+j]+(rgb[j]*255-rgba[i+j])*w);
 }
 return true;
}
// The other paint of a car that is on the grid twice. The 3D stage uses it too, on the colours of its models: race and results show the same car.
function tintPixels(rgba,baseHex,targetHex,model){
 if(!targetHex||targetHex.toLowerCase()===baseHex?.toLowerCase())return false;
 const normalized=ttrNormalizePaint(model,String(targetHex||'').replace(/^#/,'').toLowerCase());
 const base=ttrResultPaintColor(baseHex),target=ttrResultPaintColor('#'+normalized);
 if(!base||!target)return false;
 if(TTR_GREY_BODY[model])return ttrGreyBody(rgba,target,TTR_GREY_BODY[model]);
 for(let i=0;i<rgba.length;i+=4){
  if(rgba[i+3]<18)continue;
  const [h,s,l]=ttrResultRgbHsl(rgba[i]/255,rgba[i+1]/255,rgba[i+2]/255);
  const dh=Math.abs(h-base[0]),angle=Math.min(dh,360-dh);
  // Only saturated paint close to the source body hue changes: windows,
  // tyres, glass, white graphics, and shadow pixels retain their materials.
  const hueWeight=Math.min(1,Math.max(0,(98-angle)/62));
  const satWeight=Math.min(1,Math.max(0,(s-.18)/.30));
  const lightWeight=Math.min(1,Math.max(0,(l-.10)/.13));
  const weight=hueWeight*satWeight*lightWeight;
  if(weight<.035)continue;
  // Paint and old colour are mixed, not their hues: halfway between green and violet there would be teal.
  const rgb=ttrResultHslRgb(target[0],Math.max(0,Math.min(1,s+(target[1]-base[1])*.68)),Math.max(0,Math.min(1,l+(target[2]-base[2])*.78)));
  for(let j=0;j<3;j++)rgba[i+j]=Math.round(rgba[i+j]+(rgb[j]*255-rgba[i+j])*weight);
 }
 return true;
}
const TTRResultProjectedWidthsR13=Object.freeze({"scatto":1.0,"tuono":1.0999,"polvere":1.08788,"turbovan":1.11678,"aero":1.03419,"enduro":1.11532,"brezza":0.98227,"volt":1.08752,"roccia":1.10006,"martello":1.13284,"lampo":1.01418,"titan":0.99234,"hotflash":0.96453,"metrocab":1.07798,"interceptor":1.12578,"retrosprint":0.99965,"apex":1.0802,"tempesta":1.02735,"neon":1.02644,"behemoth":1.57901,"campanella":1.7,"cava":1.75});
function ttrResultDrawRegistered(canvas,ctx,source,id,x,y,bw,bh){const w=canvas.width,h=canvas.height,ratio=TTRResultProjectedWidthsR13[id];if(!ratio)return false;const solo=canvas.classList?.contains('ttr-trial-car-r13');const unit=Math.min(w*.92/1.57901,h*.90/1.15);const pad=(id==='campanella'||id==='cava')?.78:.90;const size=solo?Math.min(w*.87/bw,h*.87/bh):Math.min(unit*ratio/bw,h*pad/bh,w*pad/bw);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';const transform=window.TTRSizing?.rigidShowroom?.(id)?null:window.TTRSizing?.matrix(id,Math.PI/4,.56),normalize=transform?Math.hypot(transform[0],transform[2]):1;
 const scale=size/normalize,draw=()=>ctx.drawImage(source,x,y,bw,bh,(w-bw*scale)/2,(h-bh*scale)/2,bw*scale,bh*scale);
 if(window.TTRSizing)window.TTRSizing.showroom(ctx,id,0,192,w/2,h/2,draw);else draw();return true;}
function ttrResultTrim(source){const sw=source.width,sh=source.height,rgba=source.getContext('2d',{willReadFrequently:true}).getImageData(0,0,sw,sh).data;let x0=sw,y0=sh,x1=-1,y1=-1;for(let y=0;y<sh;y++)for(let x=0;x<sw;x++)if(rgba[(y*sw+x)*4+3]>=18){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}return x1>=x0&&y1>=y0?[x0,y0,x1-x0+1,y1-y0+1]:null;}
function ttrDrawResultThumbnail(canvas,car,TTRShowroomStarts,goldSheet=null){
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const w=canvas.width,h=canvas.height;
 ctx.clearRect(0,0,w,h);

 const id=car.profile.id,assets=window.TTRAssets?.images||{};
 // RC19: every colour uses the same three-quarter showroom view, never a top-down race sprite.
 const atlas=assets[id+'_turntable'];
 let source=null;
 const poster=assets[id+'_presentation'];
 const isGold=!!window.TTRR37Livery?.raceImage(car);
 if(isGold&&goldSheet?.naturalWidth&&goldSheet?.naturalHeight){
  const sw=goldSheet.naturalWidth/12,sh=goldSheet.naturalHeight/16,frame=TTRShowroomStarts[id]??0;
  const sample=document.createElement('canvas');sample.width=sw;sample.height=sh;
  const g=sample.getContext('2d',{willReadFrequently:true});g.drawImage(goldSheet,(frame%12)*sw,Math.floor(frame/12)*sh,sw,sh,0,0,sw,sh);
  const data=g.getImageData(0,0,sw,sh).data;let x0=sw,y0=sh,x1=-1,y1=-1;
  for(let y=0;y<sh;y++)for(let x=0;x<sw;x++)if(data[(y*sw+x)*4+3]>=18){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
  if(x1>=x0&&y1>=y0){const bw=x1-x0+1,bh=y1-y0+1;if(ttrResultDrawRegistered(canvas,ctx,sample,id,x0,y0,bw,bh))return;const z=Math.min(w*.68/bw,h*.76/bh);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(sample,x0,y0,bw,bh,(w-bw*z)/2,(h-bh*z)/2,bw*z,bh*z);return;}
 }
 const accent=isGold?'#e4b54e':car.variantAccent;
 // S2/S1: exact material variants from the same GLB, not approximate pixel tinting.
 // One tiny optional sheet per model; every cell shares the registered 3/4 camera.
 const exact=assets[id+'_resultPaints'],paint=PAINT[id],target=ttrNormalizePaint(id,String(accent||paintColor(car.variantSprite)||'').replace(/^#/,'').toLowerCase()),variant=paint?.palette.indexOf(target)+1;
 if(!isGold&&variant>0&&(['scatto','hotflash','tuono','turbovan','aero','volt','enduro','brezza','retrosprint','behemoth','campanella','cava','apex','interceptor','martello','metrocab','neon','polvere','tempesta','titan','lampo','roccia'].includes(id))&&exact?.complete&&exact.naturalWidth===768&&exact.naturalHeight===288){
  const sample=document.createElement('canvas');sample.width=192;sample.height=144;
  sample.getContext('2d',{willReadFrequently:true}).drawImage(exact,variant%4*192,Math.floor(variant/4)*144,192,144,0,0,192,144);
  const box=ttrResultTrim(sample);if(box&&ttrResultDrawRegistered(canvas,ctx,sample,id,...box))return;
 }

 if(poster?.complete&&poster.naturalWidth){source=document.createElement('canvas');source.width=poster.naturalWidth;source.height=poster.naturalHeight;source.getContext('2d').drawImage(poster,0,0);try{ttrTintResultBody(source,car.profile.color,accent,id);}catch(_){}try{const box=ttrResultTrim(source);if(box&&ttrResultDrawRegistered(canvas,ctx,source,id,...box))return;}catch(_){}const z=Math.min(w/480,h/260);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(source,(w-480*z)/2,(h-260*z)/2,480*z,260*z);return;}
 if(atlas?.complete&&atlas.naturalWidth>=12&&atlas.naturalHeight>=16){
  const columns=12;
  const sw=Math.floor(atlas.naturalWidth/columns),sh=Math.floor(atlas.naturalHeight/16);
  const frame=TTRShowroomStarts[id]??0;
  source=document.createElement('canvas');source.width=sw;source.height=sh;
  source.getContext('2d').drawImage(atlas,(frame%columns)*sw,Math.floor(frame/columns)*sh,sw,sh,0,0,sw,sh);
 }else{
  // The garage and results have the same high-quality atlas; if it is still
  // loading, use the 3/4 showroom still (never replace it with a new model).
  const still=assets[id+'_showroom'];
  if(still?.complete&&still.naturalWidth){
   source=document.createElement('canvas');source.width=still.naturalWidth;source.height=still.naturalHeight;
   source.getContext('2d').drawImage(still,0,0);
  }
 }
 if(!source)return;
 try{
  ttrTintResultBody(source,car.profile.color,accent,id);
  const pixels=source.getContext('2d',{willReadFrequently:true}).getImageData(0,0,source.width,source.height).data;
  let minX=source.width,minY=source.height,maxX=-1,maxY=-1;
  for(let y=0;y<source.height;y++)for(let x=0;x<source.width;x++){
   if(pixels[(y*source.width+x)*4+3]<18)continue;
   if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
  }
  if(maxX<minX||maxY<minY)return;
  const pad=Math.max(2,Math.round(Math.min(source.width,source.height)*.02));
  minX=Math.max(0,minX-pad);minY=Math.max(0,minY-pad);
  maxX=Math.min(source.width-1,maxX+pad);maxY=Math.min(source.height-1,maxY+pad);
  const bw=maxX-minX+1,bh=maxY-minY+1;
  if(ttrResultDrawRegistered(canvas,ctx,source,id,minX,minY,bw,bh))return;
  const size=(atlas?.complete&&atlas.naturalWidth?window.TTRVehiclePreviewScale?.(id,w,h,'result'):null)??Math.min(w*.86/bw,h*.89/bh);
  ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
  ctx.drawImage(source,minX,minY,bw,bh,(w-bw*size)/2,(h-bh*size)/2,bw*size,bh*size);
 }catch(err){
  // A blocked pixel-read must not break the results or the race menu.
  console.warn('Results car preview could not be color-calibrated:',id,err);
  const size=Math.min(w*.82/source.width,h*.86/source.height);
  ctx.drawImage(source,(w-source.width*size)/2,(h-source.height*size)/2,source.width*size,source.height*size);
 }
}

window.TTRResultVisuals=Object.freeze({drawResultThumbnail:ttrDrawResultThumbnail,tintPixels,tintMesh,paintPolicy,paintColor,decalColors,paintBodyTargets});
})();
