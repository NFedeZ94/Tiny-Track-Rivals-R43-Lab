# Manual acceptance matrix — pending

Run against an explicitly authorized isolated candidate, not production. Record commit, device, OS/browser, viewport, network, quality, battery mode, timestamp and diagnostic reports. Automated Chromium tests do not establish actual Safari/Android performance, complete translations or release readiness.

| Area | Test | Evidence / expected result |
|---|---|---|
| iPhone 18 Pro Max / Samsung Android | Landscape, portrait transition, notch/safe area, ordinary and battery-saving mode | No cropped UI, accidental text selection or inaccessible controls; record FPS/frame times, do not assume 60 FPS in low-power mode |
| First run | Language selection, tutorial, skip, intro, audio | Buttons, transitions and visible cars; preferences persist |
| Menus / Garage | All 20 vehicles, rotation, pack selector, collection, profile, preferences, back/X | Correct art, labels, sizes and navigation; no model changes |
| Six languages | Italian, English, Spanish, German, French, Portuguese | Check labels and all screens for clipping, missing text or fallback |
| Local racing | Quick race, elimination, career, time trial, ghost | Starts, finishes, results, restart, pause, controls, turbo/oil/claw |
| All 12 circuits | Road boundaries, shortcuts, bridges, dynamic props, collision and respawn | Legal progress, no unexpected recoveries; capture reports for Breakfast, Desk, Billiards, Garden, Market and Terrazza |
| CPU | Easy/Medium/Hard, same vehicle | Same physical capabilities; different driving decisions; no repeated unnecessary braking |
| Online isolated test | Wi-Fi and 5G, private room, public lobby, eight cars, reconnect | Room code copy, nickname, colors, marker, advancing snapshots, input acknowledgments; measure RTT, FPS, frame time, recovery |
| Account and rewards | Profile, mission progress, chest status/open, duplicate points, retry shop purchase | Server-authoritative results, no duplicate charge or unauthorized rewards; use temporary users |
| Career / proof | Pending proof, sync, local progress, certified time trial | No data loss; certification migration and compatibility explicitly reviewed |
| Offline | Install, cache, airplane mode, reopen, sync on reconnection | Verify cache manifest and storage; avoid live database |
| Release | Compare approved candidate, backup, rollback plan, operational review | Separate explicit approval; no automatic deployment |

Keep actual observations and reproduction steps; do not mark a row PASS without evidence. Known open issues are listed in `CLEAN12.md`. Targets of 60 FPS and personal RTT near 30 ms are goals, not verified guarantees.
