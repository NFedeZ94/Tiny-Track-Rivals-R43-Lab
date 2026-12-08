#!/usr/bin/env bash
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
: "${1:?Usage: rebuild-r42-cloud.sh EMPTY_OUTPUT_DIRECTORY}"
mkdir -p "$1"; dest=$(cd "$1" && pwd)
[[ -z $(ls -A "$dest") ]] || { echo 'Destination must be empty' >&2; exit 1; }
for x in server-foundation r29 r30 r33 r36 r37 r38 r39 extension ci Dockerfile.cloud; do cp -a "$pkg/$x" "$dest/"; done
for n in 36 37 38 39 41 42; do python3 "$pkg/apply-r${n}-cloud.py" "$dest"; done
node --check "$dest/server-foundation/http.cjs"
node --check "$dest/server-foundation/progression.cjs"
node --check "$dest/r39/server/validate.cjs"
