# CLEAN10 — circuits

## CLEAN10 — circuit source organization

The four season track definitions are separated by track and by metadata, geometry, shortcuts, props and events/settings. Sofa Loop and garden paving are split into ordered data fragments; the seasonal rules and environment director are split by responsibility. Existing individual track modules remain unchanged. `config/runtime-map.json` is authoritative. Fragments are not independent browser modules or standalone JSON; preserve exact order and bytes. Generated runtime paths, hashes, executable modes, offline manifests, replay workers, server engine manifest and online protocol remain identical. No new tracks, art, gameplay, balancing or deployment. `npm test` includes characterization tests for geometry, registry, props, events and public APIs. See `docs/CLEAN10.md`.

Remaining work: independent runtime modules and physics changes require separate reviewed changes and gameplay tests. The automatic checks do not replace manual driving on real devices.
