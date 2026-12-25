'use strict';

// JSON/binary snapshot selection, fanout, backpressure and diagnostic messages.
// The context exposes live bindings of exactly one createService() instance.
// Dependencies: Binary, SNAPSHOT_FAST, SNAPSHOT_HZ, Wire, asBinaryBuffer, compactNumber,
//   compactRaceDiagnostics, compactSnapshots, hostMetrics, performance.
module.exports = function createSnapshotsAndNetwork(serviceContext) {
  const send = (p, d) => p.ws?.send(d);

  const broadcast = (r, d) => {
    let bytes;
    for (const p of r.players.values()) {
      if (!p.ws || p.ws.closed || p.ws.closing) continue;
      if (!bytes) bytes = Buffer.from(JSON.stringify(d));
      p.ws.frameShared(1, bytes);
    }
  };

  function sendDiagnostics(r, p = null) {
    if (!r.sim?.diagnostics) return;
    const d = r.sim.diagnostics(),
      out = (msg) => (p ? send(p, msg) : broadcast(r, msg));
    d.recoveries = d.recoveries.map((e, i) => {
      const { trajectory, ...rest } = e;
      return {
        ...rest,
        trajectory: i >= d.recoveries.length - 24 ? (trajectory || []).slice(-12) : []
      };
    });
    out({
      type: 'race_diagnostics',
      reset: true,
      recoveriesDropped: d.recoveriesDropped,
      bridgeEventsDropped: d.bridgeEventsDropped,
      ...(d.deskPickupCoverage ? {deskPickupCoverage:d.deskPickupCoverage,deskApproach:d.deskApproach} : {})
    });
    for (let i = 0; i < d.recoveries.length; i += 4)
      out({ type: 'race_diagnostics', recoveries: d.recoveries.slice(i, i + 4) });
    for (let i = 0; i < d.bridgeEvents.length; i += 24)
      out({ type: 'race_diagnostics', bridgeEvents: d.bridgeEvents.slice(i, i + 24) });
    if (Array.isArray(d.pickupEvents)) for(let i=0;i<Math.min(180,d.pickupEvents.length);i+=24)
      out({type:'race_diagnostics',pickupEvents:d.pickupEvents.slice(i,Math.min(i+24,180))});
  }

  function broadcastSnapshot(r, state) {
    const canonicalStart = serviceContext.performance.now();
    state = (0, serviceContext.compactRaceDiagnostics)(state, r.metrics.snapshots);
    const serialized = JSON.stringify(
      { type: 'snapshot', state },
      serviceContext.compactSnapshots ? serviceContext.compactNumber : undefined
    );
    const data = Buffer.from(serialized);
    if (data.length > 128000) throw Error('Snapshot too large');
    // All deltas are computed from the exact rounded JSON wire representation, never the physics state.
    const canonical = JSON.parse(serviceContext.SNAPSHOT_FAST ? serialized : data.toString()).state,
      previous = r.lastWireState;
    const encodeStart = serviceContext.performance.now();
    serviceContext.hostMetrics.snapshotCanonicalMs += encodeStart - canonicalStart;
    const keyframe =
      !previous || r.metrics.snapshots % serviceContext.SNAPSHOT_HZ === 1 || !!state.finished;
    const online = [...r.players.values()].filter((p) => p.ws && !p.ws.closed && !p.ws.closing);
    const allBinary = online.length > 0 && online.every((p) => p.binarySnapshots);
    const binaryVersion = online
      .filter((p) => p.binarySnapshots)
      .every((p) => p.binaryVersion === 2)
      ? 2
      : 1;
    let delta = null,
      deltaObject = null,
      binaryFull = null,
      binaryDelta = null;
    if (!keyframe && online.some((p) => p.deltaSnapshots && p.lastWireTick === previous.tick)) {
      const patch = serviceContext.Wire.build(previous, canonical);
      if (patch) {
        if (allBinary) {
          try {
            const encoded = serviceContext.Binary.encode(patch, binaryVersion),
              bytes = Buffer.from(encoded.buffer, encoded.byteOffset, encoded.byteLength);
            if (bytes.length < data.length) {
              binaryDelta = bytes;
              deltaObject = patch;
            }
          } catch {
            /* JSON fallback */
          }
        }
        if (!binaryDelta) {
          const bytes = Buffer.from(JSON.stringify(patch));
          if (bytes.length < data.length) {
            delta = bytes;
            deltaObject = patch;
          }
        }
      }
    }
    if (online.some((p) => p.binarySnapshots)) {
      try {
        if (delta && !binaryDelta)
          binaryDelta = (0, serviceContext.asBinaryBuffer)(
            serviceContext.Binary.encode(deltaObject, binaryVersion)
          );
        if (
          !deltaObject ||
          online.some(
            (p) => p.binarySnapshots && (!p.deltaSnapshots || p.lastWireTick !== previous?.tick)
          )
        )
          binaryFull = (0, serviceContext.asBinaryBuffer)(
            serviceContext.Binary.encode({ type: 'snapshot', state: canonical }, binaryVersion)
          );
      } catch {
        /* JSON fallback */
      }
    }
    const fanoutStart = serviceContext.performance.now();
    serviceContext.hostMetrics.snapshotEncodeMs += fanoutStart - encodeStart;
    r.metrics.snapshotBytes += data.length;
    for (const p of r.players.values()) {
      if (!p.ws || p.ws.closed || p.ws.closing) continue;
      if (p.ws.socket.writableLength > 24000) {
        r.metrics.skippedSlowPeers++;
        continue;
      }
      const useDelta = !!(
        deltaObject &&
        p.deltaSnapshots &&
        p.lastWireTick === previous.tick &&
        (delta || (p.binarySnapshots && binaryDelta))
      );
      const jsonBytes = useDelta && delta ? delta : data;
      const candidate = p.binarySnapshots ? (useDelta ? binaryDelta : binaryFull) : null;
      const binary = !!(candidate && candidate.length < jsonBytes.length);
      const bytes = binary ? candidate : jsonBytes;
      p.ws.frameShared(binary ? 2 : 1, bytes);
      if (binary) {
        serviceContext.hostMetrics.binarySnapshotsSent++;
        serviceContext.hostMetrics.binaryPayloadBytes += bytes.length;
        r.metrics.wireBinaryFrames = (r.metrics.wireBinaryFrames || 0) + 1;
        r.metrics.wireBinaryBytes = (r.metrics.wireBinaryBytes || 0) + bytes.length;
      }
      p.lastWireTick = canonical.tick;
      serviceContext.hostMetrics.snapshotPayloadBytes += bytes.length;
      r.metrics.wirePayloadBytes += bytes.length;
      if (useDelta) {
        serviceContext.hostMetrics.deltaSnapshotsSent++;
        r.metrics.wireDeltaFrames++;
      } else {
        serviceContext.hostMetrics.fullSnapshotsSent++;
        r.metrics.wireFullFrames++;
      }
    }
    r.lastWireState = canonical;
    serviceContext.hostMetrics.snapshotFanoutMs += serviceContext.performance.now() - fanoutStart;
  }

  return { send, broadcast, sendDiagnostics, broadcastSnapshot };
};
