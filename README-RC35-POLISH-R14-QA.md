# R45 RC35 — visual and audio polish R14 QA
Base: b316965d994618d7a683119ef559c15f72f95ab5, dot-rc35-lane-grid-r12-qa.
Includes every change from the already-tested R12 baseline and the R13/BG1 local visual candidate. No production deployment is part of this branch.

- All 16 original driver identities and 80 registered expression frames, with constant silhouette height, user-selected profile backgrounds and personal result highlighted, plus exact nickname. Podium overlay is skippable; race ranking and statistics are not recomputed.
- Results: proportional miniatures, podium / finish / stopwatch symbols, large vehicle only for the time trial; career reports archived in Settings, not in the results dialog.
- Unlock: original garage studio, light reveals at .65–1.2 s, 360° turntable starts at 1.4 s. Audio begins after showroom art is ready so the reveal and trumpet hit align. Early dismissal stops the cue.
- Four owner-approved original stingers, shared MP3 assets (350,384 bytes): R9 A Pit Party for 1st, R9 Secondo for 2nd/3rd, R9 Fuori Podio for 4th–8th, R14 A Trofeo for every vehicle unlock including Neon. Podium gain −1.5 dB, unlock −1 dB; music volume and mute controls remain intact. Short cues are warmed through the existing nonblocking audio cache with immediate procedural fallback if unavailable. The final elimination round uses the point cue; the player's actual finishing classification triggers the exclusive result jingle. The time trial record cue, menu, garage, engine, gadget and race tracks are unchanged.
- Single shared asset directory; no new dependencies, workflows, dormant vehicles, server rules, protocol, physics, collision or progression changes. Historical replay files and checksums preserved. All 847 offline manifest entries rehashed; cache version changed.
- Build marker: R45-RC35-POLISH-R14-QA. Physical phone/online multiplayer collaudo remains to be done after deployment.
