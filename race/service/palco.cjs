'use strict';

// Which races are run with the rules of the 3D view (see r45-palco-engine.cjs), and with which engine.
// Plain races only, on its three circuits, and only when every pilot in the room has asked for it: an older page, or a phone that
// cannot draw it, keeps the whole room on the usual race. Ranked races, events, eliminations and careers never change engine.
module.exports = function createPalco({ enabled, engine, log = console }) {
  let factory = null,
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
    !r.ranked &&
    !r.event &&
    !r.elimination &&
    !r.career &&
    engine.TRACKS.includes(r.track) &&
    r.players.size > 0 &&
    [...r.players.values()].every((p) => p.palco3d === engine.VERSION);

  function start(r, config, usual) {
    r.palco3d = 0;
    const make = wants(r) && build();
    if (make)
      try {
        const sim = make(config);
        r.palco3d = engine.VERSION;
        return sim;
      } catch (e) {
        log.error('[palco]', r.track, e);
      }
    return usual(config);
  }

  return {
    feature: () => (broken ? [] : ['palco3d_v' + engine.VERSION]),
    asked: (d) => (d.palco3d === engine.VERSION ? engine.VERSION : 0),
    told: (r) => (r.palco3d ? { palco3d: r.palco3d } : {}),
    start
  };
};
