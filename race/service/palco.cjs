'use strict';

// Which races are run with the rules of the 3D view (see r45-palco-engine.cjs), and with which engine.
// Separately negotiated elimination, ranked and non-rewarded events on its three revised circuits. Older/incompatible peers keep the room on the usual engine.
// Rewarded weekly events and certified careers retain the established competition scene and records.
const Garage=require('../garage.cjs'),{randomInt}=require('node:crypto');
module.exports = function createPalco({ enabled, engine, extraLab = null, extraElim = false, privateRelease = false, privateAllCarsQA = false, publicToday = true, log = console }) {
  let factory = null, extraFactory = null,
    broken = !enabled;
  // Built when the first room needs it. If the files of the site do not fit any more, the server says it once and goes on without.
  function build() {
    if (!factory && !broken)
      try {
        factory = engine.makeFactory();
      } catch (e) {
        broken = true;
        log.error('[palco]', e);
      }
    return factory;
  }
  const wants = (r) =>
    !broken &&
    !r.event?.rewarded &&
    !r.career &&
    engine.TRACKS.includes(r.track) &&
    (r.track!=='garage-grid'||(!r.ranked&&!r.event)) &&
    r.players.size > 0 &&
    [...r.players.values()].every((p) => p.palco3d === engine.VERSION &&
      (r.track!=='garage-grid'||p.palco3dGarage===1) &&
      (!r.elimination || p.palco3dElimination === 1) &&
      (!r.ranked || p.palco3dRanked === 1) &&
      (!r.event || p.palco3dEvent === 1));

  const revision = () => !broken && privateRelease && extraLab && extraElim ? 'r46-laboratorio-v1' : null;
  // R48. "Today's scene" is no longer only of the private rooms: quick races, elimination, ranked and events run on the same engine, circuits and cars.
  // The flag keeps its first name (privateSceneR18) on pilots and rooms. A room holds pilots of one kind only, so an old page still open never meets a new one.
  // TTR_PUBLIC_3D=0 on the server closes this door and every public room goes back to the engine it had until R47.
  const publicRevision = () => publicToday && revision() ? 'r48-online-v1' : null;
  const compatiblePrivate = (p) => p?.privateSceneR18===1 && p.sharedOverview===1 && p.palco3d===engine.VERSION && p.palco3dGarage===1 && p.palco3dExtraR11===1 && p.palco3dElimination===1 && p.palco3dExtraElimR18===1;
  const privateAllCars = () => privateAllCarsQA && !!revision();
  // Where a race runs: in a thread of its own if the server has threads (R48) and every page reads the bytes they make, otherwise here.
  const everyBinary = (r) => [...r.players.values()].every((p) => !p.ws || p.binarySnapshots && p.binaryVersion === 2 && p.deltaSnapshots);
  const run = (threads, r, kind, config, here) => threads?.usable() && everyBinary(r)
    ? threads.open({ kind, config, watched: [...r.players.values()].filter((p) => p.identity?.pilot).map((p) => p.slot) })
    : here()(config);
  function start(r, config, usual, threads = null) {
    const today = r.privateSceneR18 === true, plain = today || !r.ranked && !r.event;
    r.cpuCars = null;
    r.sharedOverviewV1 = !r.career&&plain&&r.players.size>0&&[...r.players.values()].every(p=>p.sharedOverview===1);
    r.palco3d = 0;
    r.elimCamera50V1=false;
    const camera50=!!r.elimination&&!r.career&&plain&&r.players.size>0&&[...r.players.values()].every(p=>p.elimCamera50V1===1);
    const cameraReady=sim=>{r.elimCamera50V1=camera50;return sim;};
    r.palco3dGarage = false;
    r.chatTracksV1 = false;
    r.r22CurbsV1 = false;r.r23SceneV1=false;r.marketCartContactV1=false;r.r24CurbSpacingV1=false;r.r24BilliardUniqueV1=false;
    r.extraR11=false; r.extraElimR18=false;
    r.deskPowerV1 = false;
    r.clawSurfaceV1 = false;
    r.drivingV2 = false;
    r.fixedCurbsV1 = false;
    r.powerBalanceV1 = plain && !r.career && r.players.size>0 && [...r.players.values()].every(p => p.powerBalance === 1);
    r.turboSpintaV1 = r.powerBalanceV1 && [...r.players.values()].every(p => p.turboSpinta === 1);
    r.clawRangeV2 = r.powerBalanceV1 && [...r.players.values()].every(p => p.clawRange === 2);
    r.clawPassV1 = r.clawRangeV2 && [...r.players.values()].every(p => [1,2].includes(p.clawPass));
    r.clawPassV2 = r.clawPassV1 && [...r.players.values()].every(p => p.clawPass === 2);
    r.multiPickupV1 = r.powerBalanceV1 && [...r.players.values()].every(p => p.multiPickup === 1);
    r.shieldV1 = r.powerBalanceV1 && [...r.players.values()].every(p => p.shield === 1);
    r.rankPickupV1 = r.shieldV1 && [...r.players.values()].every(p=>p.rankPickup===1);
    r.r43TrackFixesV1 = !!r.privateSceneR18 && r.players.size>0 && [...r.players.values()].every(p=>p.r43TrackFixesV1===1);
    r.rankPickupV2 = !!r.privateSceneR18 && r.rankPickupV1 && [...r.players.values()].every(p=>p.rankPickupV2===1);
    r.breakfastPickupsV1=r.track==='colazione-turbo'&&!r.career&&plain&&r.players.size>0&&[...r.players.values()].every(p=>p.breakfastPickups===1);
    r.clawChargesV1 = r.clawPassV1 && [...r.players.values()].every(p => p.clawCharges === 1);
    config = {...config,turboSpintaV1:r.turboSpintaV1};
    config = {...config, breakfastPickupsV1:r.breakfastPickupsV1,powerBalanceV1:r.powerBalanceV1,clawRangeV2:r.clawRangeV2,clawPassV1:r.clawPassV1,clawPassV2:r.clawPassV2,multiPickupV1:r.multiPickupV1,shieldV1:r.shieldV1,rankPickupV1:r.rankPickupV1,rankPickupV2:r.rankPickupV2,r43TrackFixesV1:r.r43TrackFixesV1,clawChargesV1:r.clawChargesV1};
    r.roadReturnV1 = false;
    const elimLabAllowed=!r.elimination||extraElim&&[...r.players.values()].every(p=>p.palco3dElimination===1&&p.palco3dExtraElimR18===1);
    // A versioned registered room must use the exact current authored engine, not silently fallback.
    if(r.privateSceneR18){
      if(revision()!=='r46-laboratorio-v1'||r.public&&!publicRevision()||r.career||!r.players.size||![...r.players.values()].every(compatiblePrivate))throw Error('R46 scene incompatible');
      // The engine and every page get the same list: the CPU cars of a private room come from today's garage.
      r.cpuCars=Garage.cpuCars(r.capacity,[...r.players.values()],randomInt);
      if(Number.isInteger(config.event?.forcedCar))r.cpuCars=r.cpuCars.map(car=>car===null?null:config.event.forcedCar);
      const deskPowerV1=r.track==='desk-drift'&&[...r.players.values()].every(p=>p.palco3dDeskPower===1);
      const clawSurfaceV1=[...r.players.values()].every(p=>p.palco3dClawSurface===1),drivingV2=[...r.players.values()].every(p=>p.palco3dOverdrive===1),fixedCurbsV1=[...r.players.values()].every(p=>p.palco3dFixedCurbs===1),roadReturnV1=[...r.players.values()].every(p=>p.palco3dRoadReturn===1);
      const extra=extraLab.EXTRA_TRACKS.includes(r.track);
      const chatTracksV1=r.track==='garage-grid'||r.track==='giardino-mini-gp';
      // The rules of a weekly event (one car for all, no power-ups) are the only thing it changes in today's race.
      const {event:todayEvent,...race}=config;
      const sim=run(threads,r,'today',{...race,...(todayEvent?{todayEvent}:{}),cpuCars:r.cpuCars,elimCamera50V1:camera50,r18Private:true,balanceV1:true,chatTracksV1,r22CurbsV1:true,r23SceneV1:true,marketCartContactV1:r.track==='market-rush',r24CurbSpacingV1:false,r24BilliardUniqueV1:r.track==='box-di-biliardo',r11ExtraLab:extra,r18ElimLab:r.elimination===true,deskPowerV1,clawSurfaceV1,drivingV2,fixedCurbsV1,roadReturnV1},()=>extraFactory??=extraLab.makeFactory());
      Object.assign(r,{chatTracksV1,r22CurbsV1:true,r23SceneV1:true,marketCartContactV1:r.track==='market-rush',r24CurbSpacingV1:false,r24BilliardUniqueV1:r.track==='box-di-biliardo',palco3d:engine.VERSION,palco3dGarage:r.track==='garage-grid',extraR11:extra,extraElimR18:r.elimination===true&&extra,deskPowerV1,clawSurfaceV1,drivingV2,fixedCurbsV1,roadReturnV1});return cameraReady(sim);
    }
    // Isolated local ordinary private games only. No ranked/events/career/legacy changes.
    if(!privateRelease&&!broken&&extraLab&&extraLab.EXTRA_TRACKS.includes(r.track)&&!r.public&&elimLabAllowed&&!r.ranked&&!r.event&&!r.career&&r.players.size>0&&[...r.players.values()].every(p=>p.palco3d===engine.VERSION&&p.palco3dExtraR11===1)){
      try{extraFactory??=extraLab.makeFactory();const sim=extraFactory({...config,elimCamera50V1:camera50,r11ExtraLab:true,r18ElimLab:r.elimination===true});r.palco3d=engine.VERSION;r.extraR11=true;r.extraElimR18=r.elimination===true;return cameraReady(sim);}
      catch(e){log.error('[extra-r11-lab]',e);throw e;}
    }
    const make = wants(r) && build();
    if (make)
      try {
        // The fourth box must never be invisible to an older cached client.
        const deskPowerV1 = r.track === "desk-drift" && !r.event && [...r.players.values()].every(p => p.palco3dDeskPower === 1);
        const clawSurfaceV1 = !r.event && !r.ranked && [...r.players.values()].every(p => p.palco3dClawSurface === 1);
        const drivingV2 = !r.event && !r.ranked && [...r.players.values()].every(p => p.palco3dOverdrive === 1);
        const fixedCurbsV1 = !r.event && !r.ranked && [...r.players.values()].every(p => p.palco3dFixedCurbs === 1);
        const roadReturnV1 = !r.event && !r.ranked && [...r.players.values()].every(p => p.palco3dRoadReturn === 1);
        const sim = run(threads, r, 'palco', {...config,elimCamera50V1:camera50, deskPowerV1, clawSurfaceV1, drivingV2, fixedCurbsV1, roadReturnV1}, () => make);
        r.roadReturnV1 = roadReturnV1;
        r.fixedCurbsV1 = fixedCurbsV1;
        r.drivingV2 = drivingV2;
        r.clawSurfaceV1 = clawSurfaceV1;
        r.deskPowerV1 = deskPowerV1;
        r.palco3d = engine.VERSION;
        r.palco3dGarage = r.track==='garage-grid';
        return cameraReady(sim);
      } catch (e) {
        log.error('[palco]', r.track, e);
      }
    return run(threads, r, 'usual', config, () => usual);
  }

  return {
    everyBinary,
    privateRevision: revision,
    publicRevision,
    privateCar: Garage.carId,
    privateCars: () => revision() ? Garage.active.map(c => c.id) : null,
    privateAllCars,
    askedPrivateSceneR18: d => revision()==='r46-laboratorio-v1'&&d.privateSceneRevision==='r46-laboratorio-v1'&&d.sharedOverview===1&&d.palco3d===engine.VERSION&&d.palco3dGarage===1&&d.palco3dExtraR11===1&&d.palco3dElimination===1&&d.palco3dExtraElimR18===1?1:0,
    feature: () => [...(privateAllCars()?['qa_private_all_cars_v1']:[]),...(revision()?['r39_garage_v1']:[]),...(publicRevision()?['public_today_v1']:[]),'shared_overview_v1',...(!broken&&extraElim&&extraLab?['palco3d_extra_elimination_r18_lab_v1']:[]),...(!broken&&extraLab?['palco3d_extra_r18_lab_v1']:[]),'power_balance_v1','turbo_spinta_v1','claw_range_v2','claw_pass_v1','claw_pass_v2','multi_pickup_v1','shield_v1','rank_pickup_v1',...(revision()?['rank_pickup_v2','r43_track_fixes_v1']:[]),'breakfast_pickups_v1','claw_charges_v1', ...(broken ? [] : ['palco3d_v' + engine.VERSION, 'palco3d_elimination_v1','palco3d_elim_camera_50_v1', 'palco3d_ranked_v1', 'palco3d_event_v1', 'palco3d_desk_powerups_v1', 'palco3d_claw_surface_v1', 'palco3d_overdrive_v1', 'palco3d_fixed_curbs_v1', 'palco3d_road_return_v1','palco3d_garage_r2'])],
    askedElimCamera50: d=>!broken&&d.palco3d===engine.VERSION&&d.palco3dElimination===1&&d.elimCamera50V1===1?1:0,
    askedTurboSpinta: d => d.turboSpinta === 1 ? 1 : 0,
    askedPowerBalance: d => d.powerBalance === 1 ? 1 : 0,
    askedClawPass: d => d.clawPass === 2 ? 2 : d.clawPass === 1 ? 1 : 0,
    askedMultiPickup: d => d.multiPickup === 1 ? 1 : 0,
    askedShield: d => d.shield === 1 ? 1 : 0,
    askedRankPickup: d => d.rankPickup === 1 ? 1 : 0,
    askedR43TrackFixesV1: d => revision()&&d.r43TrackFixesV1===1?1:0,
    askedRankPickupV2: d => revision()&&d.rankPickup===1&&d.rankPickupV2===1 ? 1 : 0,
    askedBreakfastPickups: d => d.breakfastPickups===1?1:0,
    askedClawCharges: d => d.clawCharges === 1 ? 1 : 0,
    askedClawRange: d => d.clawRange === 2 ? 2 : 0,
    asked: (d) => (d.palco3d === engine.VERSION ? engine.VERSION : 0),
    askedExtraElimR18:d => !broken&&extraElim&&d.palco3d===engine.VERSION&&d.palco3dElimination===1&&d.palco3dExtraElimR18===1?1:0,
    askedExtraR11:d => !broken&&extraLab&&d.palco3d===engine.VERSION&&d.palco3dExtraR11===1?1:0,
    askedGarage:d => d.palco3d===engine.VERSION&&d.palco3dGarage===1?1:0,
    askedElimination: (d) => (d.palco3d === engine.VERSION && d.palco3dElimination === 1 ? 1 : 0),
    askedRanked: (d) => (d.palco3d === engine.VERSION && d.palco3dRanked === 1 ? 1 : 0),
    askedEvent: (d) => (d.palco3d === engine.VERSION && d.palco3dEvent === 1 ? 1 : 0),
    askedDeskPower: (d) => (d.palco3d === engine.VERSION && d.palco3dDeskPower === 1 ? 1 : 0),
    askedClawSurface: (d) => (d.palco3d === engine.VERSION && d.palco3dClawSurface === 1 ? 1 : 0),
    askedFixedCurbs: (d) => (d.palco3d === engine.VERSION && d.palco3dFixedCurbs === 1 ? 1 : 0),
    askedRoadReturn: (d) => (d.palco3d === engine.VERSION && d.palco3dRoadReturn === 1 ? 1 : 0),
    askedOverdrive: (d) => (d.palco3d === engine.VERSION && d.palco3dOverdrive === 1 ? 1 : 0),
    told: (r) => ({...(r.cpuCars?{cpuCars:r.cpuCars}:{}),...(r.elimCamera50V1?{elimCamera50V1:1,initialElimCamera:r.sim?.state()?.elimination?.camera}:{}),...(r.r22CurbsV1?{r22CurbsV1:1}:{}),...(r.r23SceneV1?{r23SceneV1:1}:{}),...(r.marketCartContactV1?{marketCartContactV1:1}:{}),...(r.r24CurbSpacingV1?{r24CurbSpacingV1:1}:{}),...(r.r24BilliardUniqueV1?{r24BilliardUniqueV1:1}:{}),...(r.chatTracksV1?{chatTracksV1:1}:{}),...(r.sharedOverviewV1?{sharedOverviewV1:1}:{}),...(r.powerBalanceV1?{powerBalanceV1:1}:{}), ...(r.turboSpintaV1?{turboSpintaV1:1}:{}), ...(r.clawRangeV2?{clawRangeV2:1}:{}), ...(r.clawPassV1?{clawPassV1:1}:{}), ...(r.clawPassV2?{clawPassV2:1}:{}), ...(r.multiPickupV1?{multiPickupV1:1}:{}), ...(r.shieldV1?{shieldV1:1}:{}), ...(r.rankPickupV1?{rankPickupV1:1}:{}), ...(r.rankPickupV2?{rankPickupV2:1}:{}),...(r.r43TrackFixesV1?{r43TrackFixesV1:1}:{}), ...(r.breakfastPickupsV1?{breakfastPickupsV1:1}:{}), ...(r.clawChargesV1?{clawChargesV1:1}:{}), ...(r.palco3d ? { palco3d: r.palco3d, ...(r.palco3dGarage?{palco3dGarage:1}:{}), ...(r.extraR11?{palco3dExtraR11:1}:{}), ...(r.extraElimR18?{palco3dExtraElimR18:1}:{}), ...(r.deskPowerV1 ? {deskPowerV1:1} : {}), ...(r.clawSurfaceV1 ? {clawSurfaceV1:1} : {}), ...(r.drivingV2 ? {drivingV2:1} : {}), ...(r.fixedCurbsV1 ? {fixedCurbsV1:1} : {}), ...(r.roadReturnV1 ? {roadReturnV1:1} : {}) } : {})}),
    start
  };
};
