#!/usr/bin/env bash
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
: "${1:?Usage: prepare-r43-stage.sh R23_PAGES_ARTIFACT.zip EMPTY_DIRECTORY}"
: "${2:?Empty directory required}"
(cd "$pkg" && sha256sum -c r43.sha256)
# Check the actual published Pages payload (the outer ZIP may be recompressed).
actual=$(unzip -p "$1" artifact.tar | sha256sum | cut -d' ' -f1)
[[ "$actual" = '67e5588e2437af040b1e062b4645914b236dc3aa17db481708a8289b6d7cbfbb' ]] || { echo 'R23 Pages artifact differs from the verified baseline; aborting' >&2; exit 1; }
bash "$pkg/ci/prepare-r42-stage.sh" "$1" "$2"
python3 "$pkg/apply-r43.py" "$2/site"
node "$pkg/ci/r43-polish.cjs" "$2/site"
printf 'R43 assembled (verify only): %s\n' "$2"
