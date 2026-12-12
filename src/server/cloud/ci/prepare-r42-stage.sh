#!/usr/bin/env bash
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
: "${1:?Usage: prepare-r42-stage.sh R23_PAGES_ARTIFACT.zip EMPTY_DIRECTORY}"
: "${2:?Empty directory required}"
zip=$(realpath "$1"); mkdir -p "$2"; dest=$(cd "$2" && pwd)
[[ -z $(ls -A "$dest") ]] || { echo 'Destination must be empty' >&2; exit 1; }
(cd "$pkg" && sha256sum -c r42.sha256)
mkdir "$dest/site"
unzip -p "$zip" artifact.tar | tar -xf - -C "$dest/site"
site="$dest/site"
(cd "$site" && sha256sum -c "$pkg/baseline.sha256")
(cd "$pkg/payload" && sha256sum -c "$pkg/payload.sha256")
cp -a "$pkg/payload/." "$site/"
python3 "$pkg/apply-online.py" "$site/lab-r22d"
for n in 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42; do
  if [[ "$n" == 41 ]]; then python3 "$pkg/ci/prepare-r41-anchor.py" "$site"; fi
  python3 "$pkg/apply-r${n}.py" "$site"
done
python3 "$pkg/make-offline-r33.py" "$site"
bash "$pkg/ci/rebuild-r40-server.sh" "$dest/host"
server="$dest/host/Tiny-Track-Rivals-R16C-Lab-Server-deploy-r22c1"
python3 "$pkg/server-patch/apply-r42-server.py" "$server"
node --check "$server/server.js"
bash "$pkg/ci/rebuild-r42-cloud.sh" "$dest/cloud"
printf 'Stage assembled (not deployed): %s\n' "$dest"
