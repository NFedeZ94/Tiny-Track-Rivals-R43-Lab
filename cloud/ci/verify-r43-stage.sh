#!/usr/bin/env bash
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
: "${1:?Usage: verify-r43-stage.sh PREPARED_STAGE_DIRECTORY}"
dest=$(realpath "$1"); site="$dest/site"; host="$dest/host/Tiny-Track-Rivals-R16C-Lab-Server-deploy-r22c1"
test -f "$site/r43-integration.json"
for base in "$site" "$site/lab-r22d"; do
  for f in 02-i18n.js 06-game-legacy.js 11a-race-results.js 42-r31-ui.js 36-r28-ui.js 34-r24-live.js; do
    if [[ -f "$base/js/$f" ]]; then node --check "$base/js/$f"; fi
  done
done
export TTR_RULES="$site/js" TTR_R42_SITE="$site" TTR_R42_CLOUD="$dest/cloud"
node --test "$pkg"/tests/*.cjs
node --test "$pkg/ci/r42-tests.cjs"
node "$pkg/ci/r43-polish.cjs" "$site"
python3 "$pkg/ci/r41-locales-browser.py" "$site"
python3 "$pkg/ci/r42-career-browser.py" "$site"
python3 "$pkg/ci/r43-manual-restore-browser.py" "$site"
python3 "$pkg/ci/r40-client-browser.py" "$site" "$pkg/QA/r40-elimination-fixture.json"
node "$pkg/ci/r42-ghost-live.cjs"
(cd "$host" && npm test)
echo 'R43 staged verification complete; no deploy performed.'
