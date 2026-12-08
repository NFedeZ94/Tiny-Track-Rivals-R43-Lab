#!/usr/bin/env bash
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
: "${1:?Usage: rebuild-r40-server.sh EMPTY_OUTPUT_DIRECTORY}"
mkdir -p "$1"; dest=$(cd "$1" && pwd)
if [[ -n $(ls -A "$dest") ]]; then echo 'Destination must be empty' >&2; exit 1; fi
(cd "$pkg" && sha256sum -c r40.sha256)
unzip -q "$pkg/server-source/Tiny-Track-Rivals-R16C-Lab-Server-deploy-r22c1.zip" -d "$dest"
server="$dest/Tiny-Track-Rivals-R16C-Lab-Server-deploy-r22c1"
for n in 33 34 35 37 38 40; do python3 "$pkg/server-patch/apply-r${n}-server.py" "$server"; done
node --check "$server/server.js"
node --check "$server/engine.cjs"
printf 'Rebuilt server (not deployed): %s\n' "$server"
