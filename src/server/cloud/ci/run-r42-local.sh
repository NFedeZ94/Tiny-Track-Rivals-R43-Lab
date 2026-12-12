#!/usr/bin/env bash
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
: "${1:?Usage: run-r42-local.sh PREPARED_STAGE_DIRECTORY}"
dest=$(cd "$1" && pwd)
site="$dest/site"; host="$dest/host/Tiny-Track-Rivals-R16C-Lab-Server-deploy-r22c1"; cloud="$dest/cloud"
test -f "$site/r42-integration.json"; test -f "$host/server.js"; test -f "$cloud/server-foundation/http.cjs"
node -e 'if(Number(process.versions.node.split(".")[0])<22)process.exit(1);require("node:sqlite")'
python3 -c 'import playwright'
export CHROMIUM=${CHROMIUM:-/usr/bin/chromium}; test -x "$CHROMIUM"
export TTR_STAGE_LOCAL=1 TTR_STAGE_ONLY=1 TTR_STAGE_ALL_GHOSTS=1
export TTR_STAGE_CLOUD_URL=http://127.0.0.1:8086 TTR_STAGE_WS_URL=ws://127.0.0.1:8087/ws-r16
python3 "$pkg/configure-r42-stage.py" "$site"
python3 "$pkg/make-offline-r33.py" "$site"
umask 077; mkdir -p "$dest/stage-data/outbox"
secret="$dest/stage-data/host-secret"
if [[ ! -s "$secret" ]]; then node -p 'require("node:crypto").randomBytes(32).toString("base64url")' > "$secret"; fi
chmod 600 "$secret"; export TTR_RACE_HOST_SECRET=$(cat "$secret")
export TTR_CLOUD_URL=$TTR_STAGE_CLOUD_URL TTR_RANKED_OUTBOX_DIR="$dest/stage-data/outbox"
export TTR_ENABLE_RANKED=1 TTR_ENABLE_EVENTS=1 TTR_ENABLE_EVENT_REWARDS=1 TTR_ENABLE_ELIMINATION=1 TTR_ENABLE_R39_VALIDATOR=1 TTR_GHOST_ALL_PAIRS=1
export TTR_R39_SITE="$site" TTR_DB_PATH="$dest/stage-data/pilots.db"
export NODE_ENV=production TTR_ORIGINS=http://127.0.0.1:8085 TTR_ALLOWED_ORIGINS=http://127.0.0.1:8085
unset ALTARE_URL RENDER_EXTERNAL_URL
pids=(); cleanup(){ for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done; wait || true; }; trap cleanup EXIT; trap 'exit 130' INT; trap 'exit 143' TERM
PORT=8086 HOST=127.0.0.1 node "$cloud/server-foundation/http.cjs" > "$dest/stage-data/cloud.log" 2>&1 & pids+=("$!")
PORT=8087 node "$host/server.js" > "$dest/stage-data/host.log" 2>&1 & pids+=("$!")
python3 -m http.server 8085 --bind 127.0.0.1 --directory "$site" > "$dest/stage-data/site.log" 2>&1 & pids+=("$!")
for i in {1..30}; do if curl -fsS http://127.0.0.1:8086/health >/dev/null 2>&1 && curl -fsS http://127.0.0.1:8087/health >/dev/null 2>&1 && curl -fsS http://127.0.0.1:8085/index.html >/dev/null 2>&1; then break; fi; sleep 1; done
curl -fsS http://127.0.0.1:8086/health; echo; curl -fsS http://127.0.0.1:8087/health; echo
printf 'Stage locale: http://127.0.0.1:8085/ (Ctrl+C per terminare)\n'
wait -n "${pids[@]}"
