'use strict';

// Certified career admission and settlement; existing policy unchanged.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: CAP, MAX_ROOMS, ROSTER, RULESET, Ranked, TRACKS, accountInUse, allowedCar,
//   closeRoom, createRoom, error, join, processStarts, rankedHost, requestStart,
//   requireRegistered, rooms, send.
module.exports = function createCertifiedCareer(serviceContext) {
  function startCertified(p, d) {
    if (
      !serviceContext.requireRegistered ||
      !serviceContext.rankedHost?.careerStart ||
      !serviceContext.rankedHost?.careerFinish ||
      p.room ||
      p.queued ||
      p.rankBusy ||
      serviceContext.rooms.size >= serviceContext.MAX_ROOMS ||
      typeof d.ticket !== 'string' ||
      !Number.isInteger(d.car) ||
      !serviceContext.ROSTER[d.car] ||
      !Number.isInteger(d.trackIndex) ||
      typeof d.boss !== 'boolean'
    )
      return (0, serviceContext.error)(p, 'Carriera certificata non disponibile.');
    const ws = p.ws,
      nonce = (p.rankNonce = (p.rankNonce || 0) + 1);
    p.rankBusy = true;
    const valid = () =>
      p.ws === ws && p.ws && !p.ws.closed && p.rankNonce === nonce && !p.room && !p.queued;
    Promise.resolve()
      .then(() => serviceContext.rankedHost.admit(d.ticket))
      .then(async (v) => {
        if (!valid()) return;
        const id = serviceContext.Ranked.identity(v);
        if (
          (0, serviceContext.accountInUse)(p, id.pilot) ||
          !(0, serviceContext.allowedCar)(id, d.car)
        )
          throw Error('Invalid pilot or car');
        const run = await serviceContext.rankedHost.careerStart({
          admission: id.admission,
          trackIndex: d.trackIndex,
          boss: d.boss,
          car: serviceContext.ROSTER[d.car].id,
          ruleset: serviceContext.RULESET
        });
        if (!valid()) return;
        if (
          (0, serviceContext.accountInUse)(p, id.pilot) ||
          serviceContext.rooms.size >= serviceContext.MAX_ROOMS ||
          !run ||
          run.pilot !== id.pilot ||
          run.config?.car !== serviceContext.ROSTER[d.car].id ||
          run.config?.ruleset !== serviceContext.RULESET ||
          !serviceContext.TRACKS.includes(run.config.trackId) ||
          !serviceContext.CAP.includes(run.config.racers)
        )
          throw Error('Invalid certified run');
        p.identity = id;
        p.rankAdmission = null;
        const r = (0, serviceContext.createRoom)(
          { capacity: run.config.racers, track: run.config.trackId, cpuDifficulty: 'hard' },
          false
        );
        (0, serviceContext.join)(p, r, { car: d.car });
        if (p.room !== r) {
          (0, serviceContext.closeRoom)(r, 'Carriera non disponibile');
          return;
        }
        r.career = run;
        p.ready = true;
        (0, serviceContext.requestStart)(r);
        (0, serviceContext.processStarts)();
      })
      .catch(() => {
        if (valid())
          (0, serviceContext.error)(
            p,
            'Evento o vettura non disponibili nella Carriera certificata.'
          );
      })
      .finally(() => {
        if (p.rankNonce === nonce) p.rankBusy = false;
      });
  }

  function settleCertified(r) {
    if (!r.career || r.careerSettling) return;
    r.careerSettling = true;
    const p = r.players.get(0),
      record = r.sim.careerResult();
    if (!p?.ws || !p.careerInput || !record) {
      if (p) (0, serviceContext.send)(p, { type: 'career_result', accepted: false });
      return;
    }
    const id = r.career.id,
      finishedAt = Date.now();
    const submit = async () => {
      let last;
      for (let i = 0; i < 4; i++) {
        try {
          return await serviceContext.rankedHost.careerFinish({ id, record, finishedAt });
        } catch (e) {
          last = e;
          if (i < 3) await new Promise((resolve) => setTimeout(resolve, 1000 * 2 ** i));
        }
      }
      throw last;
    };
    setImmediate(() =>
      submit()
        .then((v) => (0, serviceContext.send)(p, { type: 'career_result', ...v }))
        .catch(() =>
          (0, serviceContext.send)(p, {
            type: 'career_result',
            accepted: false,
            error: 'Sincronizzazione non confermata: controlla il profilo certificato.'
          })
        )
    );
  }

  return { startCertified, settleCertified };
};
