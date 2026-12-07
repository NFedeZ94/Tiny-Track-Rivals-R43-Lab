#!/usr/bin/env bash
set -euo pipefail
pkg=$(cd "$(dirname "$0")/.." && pwd)
: "${1:?Usage: run-r43-local.sh PREPARED_STAGE_DIRECTORY}"
test -f "$1/site/r43-integration.json"
exec bash "$pkg/ci/run-r42-local.sh" "$1"
