TINY TRACK RIVALS — RC25 SINGLE SLOT (TEST ONLY)
Base: deploy-r45-rc25-real-play @ d03cc8b17a1d68d0fe9be01075107b7491f58ddc
Only start.cjs is changed in executable runtime. The RC21 cooperative scheduler,
RC22 encoder, RC23 interpolation and RC24 telemetry remain unchanged.

This mode is a temporary replacement of the currently allocated Altare app,
NOT a second application and NOT a production upgrade. Existing production
clients will be unable to connect during the test. This is not a private portal.
Before deployment:
1. Recover verified access to the existing Altare application.
2. Record current branch/commit, install/start commands, runtime, env (store
   secrets privately), resource configuration and persistent storage paths.
3. Create an application snapshot and verify restore is available. Export an
   external recoverable backup of the existing database and associated durable
   data. For SQLite use a consistent backup (SQLite online backup or stopped
   writer with WAL handled); do not copy only a live .db file. Never upload
   actual account data or credentials to a public GitHub repository.
4. Confirm the deployment and rollback preserve the existing disk and that a
   new separate writable directory is available. Do not delete the app or disk.
5. Only after these checks, schedule a short test maintenance window and select
   the new branch deploy-r45-rc25-single-slot. No automatic Altare deploy.

Runtime: Node 22 (>=22.13 <23), root /, npm ci, npm start, health /health.
Set the following environment variables for the test only:
TTR_R45_REAL_PLAY=1
TTR_R45_ISOLATED=1
TTR_RC25_SINGLE_SLOT=1
TTR_RC25_BACKUP_CONFIRMED=1 (manual acknowledgement; NOT proof of a backup)
TTR_RC25_ORIGIN=https://tiny-track-rivals-online.go.altare.global
TTR_DATA_DIR=<verified absolute fresh writable directory>/ttr-rc25-single-slot-test-data
Do not set TTR_R45_PUBLIC=1. Remove conflicting lab override values; do not
replace unrelated settings blindly. No production DB import. The startup guard
requires the exact origin, isolated data directory basename and acknowledgement.
It refuses non-empty unmarked directories and symlinked data paths.

Health checks: /health header X-TTR-Deployment: R45-RC25-SINGLE-SLOT-TEST;
60 Hz tick, 20 Hz snapshot, roomSliceMs=3, snapshotFast=true, pacedLoop=false,
limits.activeRaces=1, limits.rooms=2, limits.maxQueue=8. /cloud/health must pass.
Use https://tiny-track-rivals-online.go.altare.global/ in a fresh browser session,
not the existing GitHub Pages game. Test accounts only, no real data. Origin
checking is not access control; share the test URL only with testers and keep
the test window limited. Test 2, 4, then 8 real players; collect race diagnostics.

Rollback: stop test, restore previous deployment AND its exact environment and
persistent disk configuration; restore backup only if required. Verify original
/health, /cloud/health, existing test/production account access and old client.
The rollback is an operator procedure; not an automated restoration or guarantee.
