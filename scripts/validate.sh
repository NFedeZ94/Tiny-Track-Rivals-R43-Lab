#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
report="${1:-$PWD/test-results}"
mkdir -p "$report"
report="$(cd "$report" && pwd)"
node scripts/source-map.cjs audit | tee "$report/source-map.json"
node scripts/build.cjs | tee "$report/build.log"
npm test | tee "$report/race-gate.log"
python -u tests/verify-browser19.py "$PWD/build/runtime" "$report/browser" 2>&1 | tee "$report/browser.log"
python -u tests/verify-v2-browser.py "$PWD/build/runtime" "$report/browser-v2" 2>&1 | tee "$report/browser-v2.log"
python -u tests/verify-career-live.py "$PWD/build/runtime" "$report/career-live" 2>&1 | tee "$report/career-live.log"
python -u tests/verify-palco3d-live.py "$PWD/build/runtime" "$report/palco3d-live" 2>&1 | tee "$report/palco3d-live.log"
python -u tests/verify-palco3d-online.py "$PWD/build/runtime" "$report/palco3d-online" 2>&1 | tee "$report/palco3d-online.log"
python - "$report" <<'PY'
import json,sys
from pathlib import Path
p=Path(sys.argv[1]);b=json.loads((p/'browser/browser-report.json').read_text());v=json.loads((p/'browser-v2/browser-report.json').read_text())
live=json.loads((p/'career-live/browser-report.json').read_text());assert live['count']>=8,live['count']
stage=json.loads((p/'palco3d-live/browser-report.json').read_text());assert stage['count']>=10,stage['count']
online=json.loads((p/'palco3d-online/browser-report.json').read_text());assert online['count']>=10,online['count']
assert len(b['checks'])>=188 and v['count']>=8, (len(b['checks']),v['count'])
assert len([k for k in b['checks'] if k.startswith('FIX19 ')])>=11
out={'status':'PASS_FOR_MANUAL_REVIEW','browserChecks':len(b['checks']),'careerChecks':v['count'],'liveCareerChecks':live['count'],'stage3dChecks':stage['count'],'online3dChecks':online['count'],'deployment':'not authorized'}
(p/'verdict.json').write_text(json.dumps(out,indent=2)+'\n');print(out)
PY
