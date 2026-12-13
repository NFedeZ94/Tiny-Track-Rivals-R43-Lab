#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
report="${1:-$PWD/test-results}"
mkdir -p "$report"
report="$(cd "$report" && pwd)"
node scripts/build.cjs | tee "$report/build.log"
node --test tests/race-gate-probe.test.cjs tests/perf-metrics.test.cjs tests/reward-catalog.test.cjs tests/localization.test.cjs tests/track-structure.test.cjs tests/style-structure.test.cjs | tee "$report/race-gate.log"
python -u tests/verify-browser19.py "$PWD/build/runtime" "$report/browser" 2>&1 | tee "$report/browser.log"
python -u tests/verify-v2-browser.py "$PWD/build/runtime" "$report/browser-v2" 2>&1 | tee "$report/browser-v2.log"
python - "$report" <<'PY'
import json,sys
from pathlib import Path
p=Path(sys.argv[1]);b=json.loads((p/'browser/browser-report.json').read_text());v=json.loads((p/'browser-v2/browser-report.json').read_text())
assert len(b['checks'])>=188 and v['count']>=8, (len(b['checks']),v['count'])
assert len([k for k in b['checks'] if k.startswith('FIX19 ')])>=11
out={'status':'PASS_FOR_MANUAL_REVIEW','browserChecks':len(b['checks']),'careerChecks':v['count'],'deployment':'not authorized'}
(p/'verdict.json').write_text(json.dumps(out,indent=2)+'\n');print(out)
PY
