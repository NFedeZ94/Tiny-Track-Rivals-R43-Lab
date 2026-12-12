#!/usr/bin/env bash
set -euo pipefail
: "${RUNNER_TEMP:?RUNNER_TEMP required}"
test -f TTR-R43-FINAL-POLISH.zip
test ! -e _site

printf '%s\n' 'Preflight R24 cumulativo e R23 V2 incluso'
bash -e -o pipefail <<'TTR_R23_STEP_1'
set -euo pipefail
test -f TTR-R43-FINAL-POLISH.zip || { echo "::error::Caricare TTR-R43-FINAL-POLISH.zip nella radice del repository"; exit 1; }
unzip -tq TTR-R43-FINAL-POLISH.zip
mkdir -p "$RUNNER_TEMP/r24-package" "$RUNNER_TEMP/r23-polish"
unzip -q TTR-R43-FINAL-POLISH.zip -d "$RUNNER_TEMP/r24-package"
pkg="$RUNNER_TEMP/r24-package"
(cd "$pkg/payload" && sha256sum -c ../payload.sha256)
echo "9ce431261bc50aaf9b267bf27f62149d771b16950a801e4de51b91c12d4d62ea  $pkg/r23-base.zip" | sha256sum -c -
unzip -tq "$pkg/r23-base.zip"
unzip -q "$pkg/r23-base.zip" -d "$RUNNER_TEMP/r23-polish"
(cd "$RUNNER_TEMP/r23-polish/payload" && sha256sum -c ../payload.sha256)
TTR_R23_STEP_1

printf '%s\n' 'Ricomponi il client R16B.3'
bash -e -o pipefail <<'TTR_R23_STEP_3'
set -euo pipefail
mkdir -p _site
cat r15h-site.part-00 r15h-site.part-01 r15h-site.part-02 r15h-site.part-03 > site.zip
sha256sum -c r15h-site.sha256
unzip -tq site.zip
unzip -q site.zip -d _site
echo "8158edd4d838d2f898a8b561fc0da2a4697b8134677802d2fe49531026a51fae  r15i-patch.zip" | sha256sum -c -
unzip -tq r15i-patch.zip
unzip -oq r15i-patch.zip -d _site
echo "52d543803772b1874bb83f38f2071b91a0f90b62d7cb07091100200a8386cea7  r15j-patch.zip" | sha256sum -c -
unzip -tq r15j-patch.zip
unzip -oq r15j-patch.zip -d _site
echo "0c40009fe57dbd1720bfd6085c57348d0c93ed9f9fda1787a9d4c3f3f9a6a37d  r15k-patch.zip" | sha256sum -c -
unzip -tq r15k-patch.zip
unzip -oq r15k-patch.zip -d _site
echo "47ba5b4c5d9419194cbe3c82a4654091a56e7a91c4df4a96c5492e2434095219  r15l-patch.zip" | sha256sum -c -
unzip -tq r15l-patch.zip
unzip -oq r15l-patch.zip -d _site
echo "bad7ee6a762368a1fd402434068a1939e843713ed45128759f76911753391626  r16b3-client-patch.zip" | sha256sum -c -
unzip -tq r16b3-client-patch.zip
unzip -oq r16b3-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.3-cumulativa'
TTR_R23_STEP_3

printf '%s\n' 'Applica patch retromarcia R16B.4'
bash -e -o pipefail <<'TTR_R23_STEP_4'
set -euo pipefail
echo "dd585b2705b80f65a1e81971d96808dc45a01b3251a958f93ffe1e73bf47e6e7  r16b4-reverse-patch.py" | sha256sum -c -
python3 r16b4-reverse-patch.py _site
test "$(cat _site/version.txt)" = 'R16B.4-reverse1-cumulativa'
TTR_R23_STEP_4

printf '%s\n' 'Applica e verifica R16B.5-circuit1'
bash -e -o pipefail <<'TTR_R23_STEP_5'
set -euo pipefail
echo "351ec952f0b586679a2430bbf662d7c6f90476462ceded10432fdbbff75b1bfe  r16b5-client-patch.zip" | sha256sum -c -
unzip -tq r16b5-client-patch.zip
unzip -oq r16b5-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.5-circuit1-cumulativa'
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/r16b5-circuit-test.cjs
rm _site/tests/r16b5-circuit-test.cjs
for f in 21-r15m10-settings-track.css 22-r15m12-settings-arcade.css 23-r15m13-mode-arcade.css 24-r15m14-classification.css 25-r15m16-loading-safearea.css 26-r16b-online.css 27-r16b1.css 28-r16b2-immersive.css; do test -f "_site/css/$f"; done
for f in 21-online-netcode.js 26-r16b2-immersive.js 25-r15m14-sizing.js 25b-race-classification.js 17-bagno-sprint-track.js 17b-bagno-sprint-rules.js 15b-box-biliardo-rules.js 06-game-legacy.js; do test -f "_site/js/$f"; done
test -f _site/index.html
test -f _site/manifest.webmanifest
test -f _site/assets/props-r10/atlas-camera-70.png
test "$(find _site/assets/garage-r15k -name '*.webp' | wc -l)" -eq 20
TTR_R23_STEP_5

printf '%s\n' 'Applica e verifica R16B.6-balance1'
bash -e -o pipefail <<'TTR_R23_STEP_6'
set -euo pipefail
echo "76c60afff87366676233a5a31a02745d7e802fad356b7f5e35f114118706421d  r16b6-client-patch.zip" | sha256sum -c -
unzip -tq r16b6-client-patch.zip
unzip -oq r16b6-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.6-balance1-cumulativa'
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/r16b6-balance-test.cjs
rm _site/tests/r16b6-balance-test.cjs
TTR_R23_STEP_6

printf '%s\n' 'Applica e verifica ELIM1'
bash -e -o pipefail <<'TTR_R23_STEP_7'
set -euo pipefail
echo "f73acd2318150dd5ed19a2755686b88a09a11eff815b6c053657da9f3280dc93  r16b6-elim1-client-patch.zip" | sha256sum -c -
unzip -tq r16b6-elim1-client-patch.zip
unzip -oq r16b6-elim1-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.6-balance1-ELIM1-cumulativa'
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/r16b6-elim1-test.cjs
rm _site/tests/r16b6-elim1-test.cjs
TTR_R23_STEP_7

printf '%s\n' 'Applica e verifica ELIM2'
bash -e -o pipefail <<'TTR_R23_STEP_8'
set -euo pipefail
echo "b365f19fb76e032388082e54e0f1bc95d0565dd7191397f7518d4d2f3a8cef99  r16b6-elim2-client-patch.zip" | sha256sum -c -
unzip -tq r16b6-elim2-client-patch.zip
unzip -oq r16b6-elim2-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.6-balance1-ELIM2-cumulativa'
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/r16b6-elim2-test.cjs
rm _site/tests/r16b6-elim2-test.cjs
TTR_R23_STEP_8

printf '%s\n' 'Integra FIX20 - Circuit Refinement'
bash -e -o pipefail <<'TTR_R23_STEP_9'
set -euo pipefail
echo "9d26bf8f6a33d9098819d5757b9c4c5a892c9a14d6c1af7d270e4a9b30365ae0  r16b7-garden1-fix20-client-patch.zip" | sha256sum -c -
unzip -tq r16b7-garden1-fix20-client-patch.zip
unzip -oq r16b7-garden1-fix20-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.7-garden1-FIX20-cumulativa'
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/garden-main-test.cjs _site/tests/racing-intelligence-test.cjs _site/tests/circuit-refinement-test.cjs
rm _site/tests/garden-main-test.cjs _site/tests/racing-intelligence-test.cjs _site/tests/circuit-refinement-test.cjs
test ! -e _site/lab-giardino
test -f _site/index.html
TTR_R23_STEP_9

printf '%s\n' 'Crea laboratorio R16C.4 senza modificare FIX20'
bash -e -o pipefail <<'TTR_R23_STEP_10'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-garden1-FIX20-cumulativa'
test ! -e _site/lab-online
echo "5c24e46ea52fe8118c35030739e06a52837c3521bfab1a7fc9132c9b13af9f2f  r16c4-client-patch.zip" | sha256sum -c -
unzip -tq r16c4-client-patch.zip
cp -a _site "$RUNNER_TEMP/ttr-online-lab"
unzip -oq r16c4-client-patch.zip -d "$RUNNER_TEMP/ttr-online-lab"
test "$(cat "$RUNNER_TEMP/ttr-online-lab/version.txt")" = 'R16C.4-garden-FIX22'
for f in "$RUNNER_TEMP/ttr-online-lab"/js/*.js; do node --check "$f"; done
node --test "$RUNNER_TEMP/ttr-online-lab/tests/r16c3-events-test.cjs" "$RUNNER_TEMP/ttr-online-lab/tests/fix21-elimination-garden-test.cjs" "$RUNNER_TEMP/ttr-online-lab/tests/fix22-cpu-test.cjs"
rm "$RUNNER_TEMP/ttr-online-lab/tests/r16c3-events-test.cjs" "$RUNNER_TEMP/ttr-online-lab/tests/fix21-elimination-garden-test.cjs" "$RUNNER_TEMP/ttr-online-lab/tests/fix22-cpu-test.cjs"
python3 - "$RUNNER_TEMP/ttr-online-lab/js/r16c-host-config.js" <<'PYCODE'
import os, sys, json
from urllib.parse import urlsplit
origin = os.environ.get('TTR_R16C_SERVER_ORIGIN', '').strip()
if origin:
    u = urlsplit(origin)
    if u.scheme != 'https' or not u.hostname or u.username or u.password or u.path not in ('', '/') or u.query or u.fragment:
        raise SystemExit('TTR_R16C_SERVER_ORIGIN deve essere una origine HTTPS, senza percorso')
    origin = 'https://' + u.netloc
else:
    print('Server non ancora configurato; il laboratorio si apre ma Online resta disabilitato.')
with open(sys.argv[1], 'w', encoding='utf-8') as f:
    f.write('window.TTR_R16C_CONFIG=Object.freeze(' + json.dumps({'origin':origin}) + ');\n')
PYCODE
node --check "$RUNNER_TEMP/ttr-online-lab/js/r16c-host-config.js"
mv "$RUNNER_TEMP/ttr-online-lab" _site/lab-online
test "$(cat _site/version.txt)" = 'R16B.7-garden1-FIX20-cumulativa'
TTR_R23_STEP_10

printf '%s\n' 'Applica FIX22 solo al client principale'
bash -e -o pipefail <<'TTR_R23_STEP_11'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-garden1-FIX20-cumulativa'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-garden-FIX22'
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-lab-before.sha256"
echo "cbc0df909bf93b486ae299594554f6799072145b168e570daebf9d76a1730ab4  r16b7-garden1-fix22-client-patch.zip" | sha256sum -c -
unzip -tq r16b7-garden1-fix22-client-patch.zip
unzip -oq r16b7-garden1-fix22-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.7-garden1-FIX22-cumulativa'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-garden-FIX22'
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/fix21-elimination-garden-test.cjs _site/tests/fix22-cpu-test.cjs
rm _site/tests/fix21-elimination-garden-test.cjs _site/tests/fix22-cpu-test.cjs
sha256sum --quiet -c "$RUNNER_TEMP/ttr-lab-before.sha256"
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-lab-after.sha256"
cmp "$RUNNER_TEMP/ttr-lab-before.sha256" "$RUNNER_TEMP/ttr-lab-after.sha256"
cmp _site/js/27c-garden-engine-adapter.js _site/lab-online/js/27c-garden-engine-adapter.js
test -f _site/index.html
TTR_R23_STEP_11

printf '%s\n' 'Integra Market Rush R3B solo nel laboratorio'
bash -e -o pipefail <<'TTR_R23_STEP_12'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-garden1-FIX22-cumulativa'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-garden-FIX22'
find _site -path _site/lab-online -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-public-before-market.sha256"
echo "8dc9cf0e607da3d061084f54260452f094ea7e03b0108842c13151f36c0084ef  market-r3b-client-patch.zip" | sha256sum -c -
unzip -tq market-r3b-client-patch.zip
unzip -oq market-r3b-client-patch.zip -d _site/lab-online
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B'
for f in _site/lab-online/js/*.js; do node --check "$f"; done
node --test _site/lab-online/tests/market-r3b-test.cjs
rm _site/lab-online/tests/market-r3b-test.cjs
sha256sum --quiet -c "$RUNNER_TEMP/ttr-public-before-market.sha256"
find _site -path _site/lab-online -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-public-after-market.sha256"
cmp "$RUNNER_TEMP/ttr-public-before-market.sha256" "$RUNNER_TEMP/ttr-public-after-market.sha256"
TTR_R23_STEP_12

printf '%s\n' 'Sblocca Market Rush nel client principale FIX1'
bash -e -o pipefail <<'TTR_R23_STEP_13'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-garden1-FIX22-cumulativa'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B'
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-lab-before-fix1.sha256"
echo "6ac720db487641214b7c8913fc6f8ca4f6a2e1a46747ae13c04e6db4e62cc615  market-r3b-fix1-main-patch.zip" | sha256sum -c -
unzip -tq market-r3b-fix1-main-patch.zip
unzip -oq market-r3b-fix1-main-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX1'
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/market-r3b-test.cjs _site/tests/market-selector-fix1-test.cjs
TTR_TEST_ROOT="$PWD/_site/lab-online" node --test _site/tests/market-selector-fix1-test.cjs
rm _site/tests/market-r3b-test.cjs _site/tests/market-selector-fix1-test.cjs
sha256sum --quiet -c "$RUNNER_TEMP/ttr-lab-before-fix1.sha256"
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-lab-after-fix1.sha256"
cmp "$RUNNER_TEMP/ttr-lab-before-fix1.sha256" "$RUNNER_TEMP/ttr-lab-after-fix1.sha256"
TTR_R23_STEP_13

printf '%s\n' 'Applica Market Rush FIX2A a entrambi i client'
bash -e -o pipefail <<'TTR_R23_STEP_14'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX1'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B'
sha256sum _site/lab-online/js/r16c-host-config.js > "$RUNNER_TEMP/ttr-host-before-fix2.sha256"
echo "a72805d2edc84aa58fd38ad99d149b4b53f246ddc1e546961e82a5859df8a9ad  market-r3b-fix2a-client-patch.zip" | sha256sum -c -
unzip -tq market-r3b-fix2a-client-patch.zip
unzip -oq market-r3b-fix2a-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX2A'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B-FIX2A'
sha256sum --quiet -c "$RUNNER_TEMP/ttr-host-before-fix2.sha256"
for f in _site/js/*.js _site/lab-online/js/*.js; do node --check "$f"; done
node --test _site/tests/market-fix2-test.cjs _site/tests/market-selector-fix2-test.cjs
node --test _site/lab-online/tests/market-fix2-test.cjs
TTR_TEST_ROOT="$PWD/_site/lab-online" node --test _site/tests/market-selector-fix2-test.cjs
rm _site/tests/market-fix2-test.cjs _site/tests/market-selector-fix2-test.cjs _site/lab-online/tests/market-fix2-test.cjs
cmp _site/js/28-market-rush.js _site/lab-online/js/28-market-rush.js
for f in floor.webp jar.png tuna.png water.png butter.png crate.png coffee.png; do
  test -f "_site/assets/market-r3b/$f"
  cmp "_site/assets/market-r3b/$f" "_site/lab-online/assets/market-r3b/$f"
done
TTR_R23_STEP_14

printf '%s\n' 'Applica Market Rush FIX3 a entrambi i client'
bash -e -o pipefail <<'TTR_R23_STEP_15'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX2A'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B-FIX2A'
sha256sum _site/lab-online/js/r16c-host-config.js > "$RUNNER_TEMP/ttr-host-before-fix3.sha256"
echo "b6471a69a6d6bd9dde5c22ae82c0d81a47ff69d2b64295e8bda429a9aeab67ef  market-r3b-fix3-client-patch.zip" | sha256sum -c -
unzip -tq market-r3b-fix3-client-patch.zip
unzip -oq market-r3b-fix3-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX3'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B-FIX3'
sha256sum --quiet -c "$RUNNER_TEMP/ttr-host-before-fix3.sha256"
for f in _site/js/*.js _site/lab-online/js/*.js; do node --check "$f"; done
node --test _site/tests/market-fix3-test.cjs _site/tests/market-selector-fix2-test.cjs
node --test _site/lab-online/tests/market-fix3-test.cjs
TTR_TEST_ROOT="$PWD/_site/lab-online" node --test _site/tests/market-selector-fix2-test.cjs
rm _site/tests/market-fix3-test.cjs _site/tests/market-selector-fix2-test.cjs _site/lab-online/tests/market-fix3-test.cjs
cmp _site/js/28-market-rush.js _site/lab-online/js/28-market-rush.js
for n in apple can cardboard detergent basket jar water crate banana bottle egg shell cart passata; do
  test -f "_site/assets/market-r3b/$n.png"
  cmp "_site/assets/market-r3b/$n.png" "_site/lab-online/assets/market-r3b/$n.png"
done
TTR_R23_STEP_15

printf '%s\n' 'Applica Market Rush FIX4A senso inverso a entrambi i client'
bash -e -o pipefail <<'TTR_R23_STEP_16'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX3'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B-FIX3'
sha256sum _site/lab-online/js/r16c-host-config.js > "$RUNNER_TEMP/ttr-host-before-fix4.sha256"
echo "4380992e6d9508e1fd82f15f9772055dd54be10b38d0200f595c5cbf5dd4220c  market-r3b-fix4a-client-patch.zip" | sha256sum -c -
unzip -tq market-r3b-fix4a-client-patch.zip
unzip -oq market-r3b-fix4a-client-patch.zip -d _site
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX4A'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B-FIX4A'
sha256sum --quiet -c "$RUNNER_TEMP/ttr-host-before-fix4.sha256"
for f in _site/js/*.js _site/lab-online/js/*.js; do node --check "$f"; done
node --test _site/tests/market-fix4-test.cjs _site/tests/market-selector-fix2-test.cjs
node --test _site/lab-online/tests/market-fix4-test.cjs
TTR_TEST_ROOT="$PWD/_site/lab-online" node --test _site/tests/market-selector-fix2-test.cjs
rm _site/tests/market-fix4-test.cjs _site/tests/market-selector-fix2-test.cjs _site/lab-online/tests/market-fix4-test.cjs
cmp _site/js/28-market-rush.js _site/lab-online/js/28-market-rush.js
for f in floor.webp banana.png eggplant.png; do
  test -f "_site/assets/market-r3b/$f"
  cmp "_site/assets/market-r3b/$f" "_site/lab-online/assets/market-r3b/$f"
done
TTR_R23_STEP_16

printf '%s\n' 'Applica R16D.1 esclusivamente al laboratorio'
bash -e -o pipefail <<'TTR_R23_STEP_17'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX4A'
test "$(cat _site/lab-online/version.txt)" = 'R16C.4-market-R3B-FIX4A'
find _site -path _site/lab-online -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-main-r16d.sha256"
sha256sum _site/lab-online/js/r16c-host-config.js > "$RUNNER_TEMP/ttr-host-r16d.sha256"
echo "427c277c666c3edb674c755fe9c5bc5c9ada07d33f08e11cf5287ef95fe7b15a  r16d1-lab-client-patch.zip" | sha256sum -c -
unzip -tq r16d1-lab-client-patch.zip
unzip -oq r16d1-lab-client-patch.zip -d _site
test "$(cat _site/lab-online/version.txt)" = 'R16D.1-market-FIX4A'
sha256sum --quiet -c "$RUNNER_TEMP/ttr-host-r16d.sha256"
sha256sum --quiet -c "$RUNNER_TEMP/ttr-main-r16d.sha256"
find _site -path _site/lab-online -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-main-r16d-after.sha256"
cmp "$RUNNER_TEMP/ttr-main-r16d.sha256" "$RUNNER_TEMP/ttr-main-r16d-after.sha256"
for f in _site/lab-online/js/*.js; do node --check "$f"; done
grep -q 'r16d-snapshot-binary.js?v=r16d1' _site/lab-online/index.html
grep -q 'snapshot_binary_v1' _site/lab-online/js/06-game-legacy.js
TTR_R23_STEP_17

printf '%s\n' 'Crea laboratorio offline FIX23B Sofa R2B'
bash -e -o pipefail <<'TTR_R23_STEP_18'
set -euo pipefail
patch=TTR-FIX23B-Sofa-R2B-client-LAB.zip
lab=_site/lab-fix23b
echo "a6b96c327afbf2e5a566c1367779ba8362a16d496d69e45e4761fbf2e1c573fa  $patch" | sha256sum -c -
unzip -tq "$patch"
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX4A'
test ! -e "$lab"
find _site -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-before-fix23b.sha256"
mkdir -p "$lab"
rsync -a --exclude='/lab-*' _site/ "$lab/"
mkdir -p "$lab/tests"
unzip -p market-r3b-fix4a-client-patch.zip tests/market-fix4-test.cjs > "$lab/tests/market-fix4-test.cjs"
unzip -p r16b7-garden1-fix22-client-patch.zip tests/fix22-cpu-test.cjs > "$lab/tests/fix22-cpu-test.cjs"
(cd "$lab"; sha256sum -c - <<'HASHES'
d71ca04c01d4f817c7ed12abeba647352009e7d54fc4be0c48a5cbb3d8d88956  assets/market-r3b/floor.webp
3e6485f0627fa5367000cb9139ccbe06d0b6500cc5c2e2772d274917cef3ca09  index.html
0bb1eaa409769ea323f558e65a5c8de7b52b5cd94b931bc6a55b2eb0c8bdc916  js/01-core.js
30efefe3bf9ee58f83dd0c87d7e66452adb085444e49e84989329536ae2a83b8  js/06-game-legacy.js
124324ab32f68db2ce25b3d7bfac15f117a3cb4fbf955fee15d0c2b79ec920c3  js/06h-game-minimap-visuals.js
869af0084700faee05ca2a6ed501c30b0da038e705f6b2b878459bca873195ba  js/07c-race-driver-logic.js
995db1429b9da7a654917f4d6107e2c805b452a501873f4d0f437741dca5ee24  js/08a-race-progress-logic.js
32a6ea00b292615524bd6d8051ac27beff21639e7719638e4b9c03622b3115f1  js/09a-race-cpu-logic.js
ce365efa9ef4e0639ccd5b5e4d69d798f7d7fd0374c9554c0ab9ccca73f37865  js/10b-mode-trial.js
fa41281e23e0ad5d8e2ed544c76569174aaf54ef232873675b2744d89a3eb4dc  js/15b-box-biliardo-rules.js
c61acb36f638ebc8af37998daa14326c6cb7f2786fbbfe5c0ec678ba9b8170a0  js/16b-desk-drift-rules.js
713beeba68e2f09cc6ac110227bf3f67f71d94c6c9f276bc25efba803b566bb5  js/19-environment-events.js
77be443b339fa3d384e31df55c444a421b22052de9dce49b344a76f642c0ab54  js/28-market-rush.js
eee92adec57ea0dec7a34c340a0bb907a7429d566534453c55b619e9e65c6cec  tests/market-fix4-test.cjs
68ddc82fc01d6b5b2ad4d41816bb5dd3f8437a9c05816144c72b7871a7c05a3f  version.txt
HASHES
)
unzip -oq "$patch" -d "$lab"
test "$(cat "$lab/version.txt")" = 'R16B.7-FIX23B-SOFA-R2B-LAB'
for f in "$lab"/js/*.js; do node --check "$f"; done
node --test "$lab/tests/fix22-cpu-test.cjs" "$lab"/tests/fix23-*.test.cjs "$lab/tests/market-fix4-test.cjs" "$lab/tests/sofa-cpu-fix23b.test.cjs"
python3 - "$lab" <<'PYCODE'
import sys, json, re
from pathlib import Path
lab = Path(sys.argv[1])
p = lab / 'index.html'
s = p.read_text(encoding='utf-8')
assert s.count('TTR_NEXT_R15H::') == 1
s = s.replace('TTR_NEXT_R15H::', 'TTR_FIX23B_LAB::')
s, count = re.subn(r'<title>[^<]*</title>', '<title>Tiny Track Rivals - FIX23B LAB</title>', s, count=1)
assert count == 1
assert s.count('<button id="onlineBtn"') == 1
s = s.replace('<button id="onlineBtn"', '<button disabled title="Online non disponibile in questa build di test" id="onlineBtn"')
s, count = re.subn(r'(<head\b[^>]*>)', lambda m: m.group(1) + '<meta http-equiv="Content-Security-Policy" content="connect-src ' + chr(39) + 'self' + chr(39) + '">', s, count=1, flags=re.I)
assert count == 1
p.write_text(s, encoding='utf-8')
p = lab / 'manifest.webmanifest'
m = json.loads(p.read_text(encoding='utf-8'))
m.update(name='Tiny Track Rivals FIX23B LAB', short_name='TTR FIX23B', description='8 circuiti offline - laboratorio', start_url='./?build=fix23b', scope='./', id='./', version='R16B.7-FIX23B-SOFA-R2B-LAB')
p.write_text(json.dumps(m, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
PYCODE
rm -rf "$lab/tests"
sha256sum --quiet -c "$RUNNER_TEMP/ttr-before-fix23b.sha256"
find _site -path "$lab" -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-after-fix23b.sha256"
cmp "$RUNNER_TEMP/ttr-before-fix23b.sha256" "$RUNNER_TEMP/ttr-after-fix23b.sha256"
echo 'FIX23B LAB pronta: /lab-fix23b/'
TTR_R23_STEP_18

printf '%s\n' 'Pubblica FIX23B nel gioco principale e verifica Sofa Loop'
bash -e -o pipefail <<'TTR_R23_STEP_19'
set -euo pipefail
patch=TTR-FIX23B-Sofa-R2B-client-LAB.zip
lab=_site/lab-fix23b
# The preceding lab step validated the exact source archive and all base hashes.
test "$(cat _site/version.txt)" = 'R16B.7-market-R3B-FIX4A'
test "$(cat "$lab/version.txt")" = 'R16B.7-FIX23B-SOFA-R2B-LAB'
find _site/lab-online "$lab" -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-labs-before-main.sha256"
# Copy only the production files from the verified patch. Do not copy lab-specific HTML or manifest.
unzip -oq "$patch" -d _site -x 'tests/*'
python3 - <<'PYCODE'
import json,re
from pathlib import Path
root=Path('_site')
version='R16B.7-FIX23B-SOFA-R2B-MAIN'
p=root/'index.html'; s=p.read_text(encoding='utf-8')
assert s.count('TTR_NEXT_R15H::')==1
assert '<button id="onlineBtn"' in s
s,n=re.subn(r'<title>[^<]*</title>','<title>Tiny Track Rivals</title>',s,count=1); assert n==1
s=s.replace('?v=fix23a-lab','?v=fix23b-main1').replace('?v=fix23b-lab','?v=fix23b-main1')
p.write_text(s,encoding='utf-8')
p=root/'js/29-sofa-loop-track.js'; s=p.read_text(encoding='utf-8'); old='"availability":{"offline":false,"online":false}'; assert s.count(old)==1
s=s.replace(old,'"availability":{"offline":true,"online":false}'); p.write_text(s,encoding='utf-8')
p=root/'version.txt'; p.write_text(version+'\n',encoding='utf-8')
p=root/'manifest.webmanifest'; m=json.loads(p.read_text(encoding='utf-8')); m.update(name='Tiny Track Rivals',short_name='TTR',description='Arcade racing · 8 circuiti offline',start_url='./?build=fix23b-main1',version=version); p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
PYCODE
for f in _site/js/*.js; do node --check "$f"; done
cat > "$RUNNER_TEMP/sofa-selector-test.cjs" <<'JSCODE'
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const base=path.resolve(process.argv[2]||'_site');
const read=n=>fs.readFileSync(path.join(base,n),'utf8');
const html=read('index.html'),legacy=read('js/06-game-legacy.js');
function extract(start,end){const a=legacy.indexOf(start),b=legacy.indexOf(end,a);assert(a>=0&&b>a);return legacy.slice(a,b);}
function setup(){
 class El{constructor(){this.dataset={};this.children=[];this.classList={toggle(){},add(){}};this.disabled=false;this.hidden=true;this.textContent='';}replaceChildren(...a){this.children=a;}append(...a){this.children.push(...a);}setAttribute(){}removeAttribute(){}addEventListener(e,fn){this[e]=fn;}querySelectorAll(){return this.children;}querySelector(){return null;}getContext(){return {clearRect(){}};}focus(){}}
 const ids=new Map(),$=id=>{if(!ids.has(id))ids.set(id,new El());return ids.get(id);};const calls=[];let track;
 const stub=()=>({});const Sofa=require(path.join(base,'js/29b-sofa-loop-rules.js')).track;
 const context=vm.createContext({console,window:{TTRModeTrial:{setTrack(id){track=id},menu(p,c,launch){launch()}}},document:{createElement:()=>new El()},$,Desk:stub(),Bath:stub(),Garage:stub(),GardenTrack:stub(),Market:stub(),Sofa,B:stub(),Base:stub(),TTRModeConfigs:{race:{},elimination:{}},TTRCloseRaceConfig(){},I18N:{getLang:()=> 'it',apply(){}},t:x=>x,SND:{sfx(){},unlock(){}},TTRDrawSelectedTrack(){},stopMenuMusic(){},openCircuitLoading:m=>calls.push([m,vm.runInContext('selectedTrackId',context)]),TTROpenRaceConfig:m=>calls.push([m,vm.runInContext('selectedTrackId',context)]),localStorage:{getItem:()=>null,setItem(){}},profiles:[{}],selectedCar:0,TTRLoadText:()=>[],TTRMinimapVisuals:{}});
 vm.runInContext(extract('const TTRCircuitCatalog=','function TTRDrawSelectedTrack('),context);
 vm.runInContext(extract('function TTROpenTrackSelect(','// v67:'),context);return {context,$,calls,Sofa};}
test('all 3 Sofa modules exist and load before the game engine with same cache version',()=>{let prev=-1,key;for(const n of ['29-sofa-loop-track','29b-sofa-loop-rules','29c-sofa-loop-visuals','06-game-legacy']){const f='js/'+n+'.js';assert(fs.existsSync(path.join(base,f)));const m=html.match(new RegExp('<script src="'+f.replace('.','\\.')+'\\?v=([^" ]+)"'));assert(m&&m.index>prev);prev=m.index;key??=m[1];assert.equal(m[1],key);}});
for(const mode of ['race','trial','career','elimination'])test(`Sofa Loop selectable and advances in ${mode}`,()=>{let {context,$,calls}=setup();vm.runInContext(`TTROpenTrackSelect('${mode}')`,context);let btn=$('trackSelectGrid').children.find(e=>e.dataset.track==='sofa-loop');assert(btn);assert.equal(btn.disabled,false);btn.click();assert.equal($('trackSelectNext').disabled,false);assert.equal(vm.runInContext('selectedTrackId',context),'sofa-loop');assert.equal($('trackSelectSubtitle').textContent.split(' · ').at(-1),'8 / 12');vm.runInContext('TTRAdvanceTrackSelect()',context);assert.deepEqual(calls,[[mode,'sofa-loop']]);});
test('only eight offline tracks enabled, Sofa remains excluded online',()=>{let {context,Sofa}=setup();assert.equal(Sofa.availability.offline,true);assert.equal(Sofa.availability.online,false);assert.equal(vm.runInContext(`TTRTrackAvailable(TTRCircuitCatalog.find(c=>c.id==='sofa-loop'),'online')`,context),false);assert.equal(vm.runInContext(`TTRCircuitCatalog.filter(c=>TTRTrackAvailable(c,'race')).length`,context),8);assert(!html.match(/<option value="sofa-loop"/));});
JSCODE
node "$RUNNER_TEMP/sofa-selector-test.cjs" _site
sha256sum --quiet -c "$RUNNER_TEMP/ttr-labs-before-main.sha256"
find _site/lab-online "$lab" -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-labs-after-main.sha256"
cmp "$RUNNER_TEMP/ttr-labs-before-main.sha256" "$RUNNER_TEMP/ttr-labs-after-main.sha256"
echo 'FIX23B MAIN pronta: 8 circuiti offline, Sofa Loop selezionabile.'
TTR_R23_STEP_19

printf '%s\n' 'FIX31 MAIN - pubblica tutti i 12 circuiti e rimuovi copie offline'
bash -e -o pipefail <<'TTR_R23_STEP_20'
set -euo pipefail
patch=TTR-FIX31-ChemLab-R1-client-LAB.zip
test "$(cat _site/version.txt)" = 'R16B.7-FIX23B-SOFA-R2B-MAIN'
test "$(cat _site/lab-online/version.txt)" = 'R16D.1-market-FIX4A'
echo '83c4ff3a086808eb2db3385424e3fd8d9e5e7ad5c06e0df70b852d4232367edd  TTR-FIX31-ChemLab-R1-client-LAB.zip' | sha256sum -c -
unzip -tq "$patch"
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-online-before-fix31-main.sha256"
unzip -oq "$patch" -d _site
python3 - <<'PYCODE'
import json,re,zipfile
from pathlib import Path
root=Path('_site'); version='R16B.7-FIX31-ChemLab-R1-MAIN'; cache='fix31-main1'
p=root/'index.html'; s=p.read_text(encoding='utf-8')
assert s.count('TTR_NEXT_R15H::')==1, 'Non cambiare lo spazio dei salvataggi MAIN'
assert '<button id="onlineBtn"' in s and 'TTR_FIX23B_LAB::' not in s
assert 'Content-Security-Policy' not in s
s,n=re.subn(r'<title>[^<]*</title>','<title>Tiny Track Rivals</title>',s,count=1); assert n==1
s,n=re.subn(r'(<meta name="ttr-build" content=")[^"]+(")',lambda m:m.group(1)+version+m.group(2),s,count=1); assert n==1
with zipfile.ZipFile('TTR-FIX31-ChemLab-R1-client-LAB.zip') as archive:
    changed=[f for f in archive.namelist() if f.startswith('js/') and f.endswith('.js')]
for file in changed:
    if file.startswith('js/30'): continue
    s,n=re.subn(r'(src="'+re.escape(file)+r')\?v=[^"]+"',lambda m:m.group(1)+'?v='+cache+'"',s,count=1); assert n==1,file
legacy=re.search(r'<script src="js/06-game-legacy\.js\?v=[^"]+"></script>',s); assert legacy
assert 'js/30-season-tracks.js' not in s
mods=''.join('<script src="js/'+f+'.js?v='+cache+'"></script>' for f in ('30-season-tracks','30b-season-rules','30c-season-visuals'))
s=s[:legacy.start()]+mods+s[legacy.start():]
p.write_text(s,encoding='utf-8')
for rel in re.findall(r'<script[^>]+src="(js/[^"?]+)',s): assert (root/rel).is_file(),rel
p=root/'js/06-game-legacy.js'; s=p.read_text(encoding='utf-8')
s=s.replace("dataset.ttrJsBuild='R16B.7-market-R3B-FIX4A-camera70'", "dataset.ttrJsBuild='"+version+"-camera70'")
s=s.replace("buildLabel.textContent='R16B.7-market-R3B-FIX4A · CAMERA 70°'", "buildLabel.textContent='"+version+" · CAMERA 70°'")
assert version+'-camera70' in s and version+' · CAMERA 70°' in s
p.write_text(s,encoding='utf-8')
p=root/'manifest.webmanifest'; m=json.loads(p.read_text(encoding='utf-8'))
m.update(name='Tiny Track Rivals',short_name='TTR',description='Arcade racing · 12 circuiti offline',start_url='./?build='+cache,scope='./',version=version)
p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(root/'version.txt').write_text(version+'\n',encoding='utf-8')
# Extend the existing selector test to every circuit in every offline mode.
p=root/'tests/fix26-selector.cjs'; s=p.read_text(encoding='utf-8')
old="['playroom-panic','laundry-slide','terrazza-veloce','lab-finale']"
new="['colazione-turbo','box-di-biliardo','desk-drift','bagno-sprint','garage-grid','giardino-mini-gp','market-rush','sofa-loop','playroom-panic','laundry-slide','terrazza-veloce','lab-finale']"
assert s.count(old)==1; p.write_text(s.replace(old,new),encoding='utf-8')
PYCODE
for f in _site/js/*.js; do node --check "$f"; done
node --test _site/tests/fix24.test.cjs _site/tests/sofa-cpu-fix23b.test.cjs _site/tests/fix25.test.cjs _site/tests/fix26.test.cjs _site/tests/fix26-selector.cjs _site/tests/playroom-r1.test.cjs _site/tests/laundry-r1.test.cjs _site/tests/terrace-r1.test.cjs _site/tests/chem-r1.test.cjs
rm -rf _site/tests
# Temporary FIX23B staging and any obsolete offline labs never enter the deployment.
find _site -mindepth 1 -maxdepth 1 -type d -name 'lab-fix*' -exec rm -rf -- {} +
test "$(find _site -mindepth 1 -maxdepth 1 -type d -name 'lab-*' ! -name lab-online | wc -l)" -eq 0
sha256sum --quiet -c "$RUNNER_TEMP/ttr-online-before-fix31-main.sha256"
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-online-after-fix31-main.sha256"
cmp "$RUNNER_TEMP/ttr-online-before-fix31-main.sha256" "$RUNNER_TEMP/ttr-online-after-fix31-main.sha256"
test "$(cat _site/version.txt)" = 'R16B.7-FIX31-ChemLab-R1-MAIN'
echo 'MAIN: 12 circuiti offline selezionabili; nessuna copia offline pubblicata; lab-online invariato.'
TTR_R23_STEP_20

printf '%s\n' 'R21A COLLISION GARAGE MAIN'
bash -e -o pipefail <<'TTR_R23_STEP_21'
set -euo pipefail
patch=TTR-R21A-COLLISION-GARAGE-MAIN.zip
test "$(cat _site/version.txt)" = 'R16B.7-FIX31-ChemLab-R1-MAIN'
echo 'a011fcc57fc14ba2322e64401c1f6a02d44cda32c51e48a4bbde1df1a6dbd0d9  TTR-R21A-COLLISION-GARAGE-MAIN.zip' | sha256sum -c -
unzip -tq "$patch"
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-online-before-fix33.sha256"
unzip -oq "$patch" -d _site
python3 - <<'PYCODE'
from pathlib import Path
import json,re,zipfile
root=Path('_site'); old='R16B.7-FIX31-ChemLab-R1-MAIN'; version='R16B.7-FIX38-Sofa-MAIN'; cache='fix38-main1'
p=root/'index.html'; s=p.read_text(encoding='utf-8'); assert s.count('TTR_NEXT_R15H::')==1
assert old in s
s=s.replace(old,version).replace('fix31-main1',cache)
assert version in s
p.write_text(s,encoding='utf-8')
p=root/'js/06-game-legacy.js'; s=p.read_text(encoding='utf-8')
s=s.replace("dataset.ttrJsBuild='R16B.7-market-R3B-FIX4A-camera70'", "dataset.ttrJsBuild='"+version+"-camera70'")
s=s.replace("buildLabel.textContent='R16B.7-market-R3B-FIX4A · CAMERA 70°'", "buildLabel.textContent='"+version+" · CAMERA 70°'")
assert version+'-camera70' in s and version+' · CAMERA 70°' in s
p.write_text(s,encoding='utf-8')
p=root/'manifest.webmanifest'; m=json.loads(p.read_text(encoding='utf-8')); m.update(version=version,start_url='./?build='+cache); p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(root/'version.txt').write_text(version+'\n',encoding='utf-8')
PYCODE
for f in _site/js/*.js; do node --check "$f"; done
python3 _site/apply-r17.py _site
rm _site/apply-r17.py
python3 _site/apply-fix39.py _site
rm _site/apply-fix39.py
python3 _site/apply-career.py _site
rm _site/apply-career.py
python3 _site/apply-r20.py _site
rm _site/apply-r20.py
python3 _site/apply-r21a.py _site
rm _site/apply-r21a.py
# R21A CI fix: retain the season cache invariant and test the actual menu transition.
python3 - _site <<'PYCODE'
from pathlib import Path
import re,sys
root=Path(sys.argv[1])
p=root/'index.html'; s=p.read_text(encoding='utf-8')
for name in ('30-season-tracks','30b-season-rules','30c-season-visuals'):
    s,n=re.subn(r'(<script src="js/'+re.escape(name)+r'\.js\?v=)[^" ]+("\s*>)',r'\g<1>r21a-main1\g<2>',s)
    assert n==1,(name,n)
p.write_text(s,encoding='utf-8')
p=root/'tests/r19c-menu-music.test.cjs';s=p.read_text(encoding='utf-8')
old='''assert(game.includes("function startMenuMusic(){SND.music('menu');}"));'''
new='''const fn=game.match(/function startMenuMusic\\(\\)\\s*\\{[^{}]*\\}/);assert(fn,'startMenuMusic missing');const calls=[];vm.runInNewContext(fn[0]+';startMenuMusic();',{SND:{fadeMusic:value=>calls.push(['fade',value]),music:theme=>calls.push(['music',theme])}});assert.deepEqual(calls,[['fade',1],['music','menu']]);const fallback=[];vm.runInNewContext(fn[0]+';startMenuMusic();',{SND:{music:theme=>fallback.push(theme)}});assert.deepEqual(fallback,['menu']);'''
assert s.count(old)==1;s=s.replace(old,new,1);p.write_text(s,encoding='utf-8')
PYCODE
test "$(find _site/assets/soundtrack-r20 -name '*.mp3' | wc -l)" -eq 17
node --check _site/js/06-game-legacy.js
node --test _site/tests/fix24.test.cjs _site/tests/sofa-cpu-fix23b.test.cjs _site/tests/fix25.test.cjs _site/tests/fix26.test.cjs _site/tests/fix26-selector.cjs _site/tests/playroom-r1.test.cjs _site/tests/laundry-r1.test.cjs _site/tests/terrace-r1.test.cjs _site/tests/chem-r1.test.cjs _site/tests/fix32a.test.cjs _site/tests/fix32c.test.cjs _site/tests/fix32d.test.cjs _site/tests/fix32i.test.cjs _site/tests/fix33.test.cjs _site/tests/fix34-loading.test.cjs _site/tests/fix35.test.cjs _site/tests/fix36.test.cjs _site/tests/fix37.test.cjs _site/tests/fix38.test.cjs _site/tests/r17-intro.test.cjs _site/tests/fix39.test.cjs _site/tests/fix41-menu.test.cjs _site/tests/fix44.test.cjs _site/tests/fix45.test.cjs _site/tests/fix46.test.cjs _site/tests/fix47-branding.test.cjs _site/tests/fix48-branding.test.cjs _site/tests/fix49-branding.test.cjs _site/tests/fix50-branding.test.cjs _site/tests/fix51-branding.test.cjs _site/tests/fix52-branding.test.cjs _site/tests/fix53-branding.test.cjs _site/tests/fix54-intro-sync.test.cjs _site/tests/fix55-intro-perspective.test.cjs _site/tests/fix56-intro-motion.test.cjs _site/tests/fix57-intro-effects.test.cjs _site/tests/fix58-physics.test.cjs _site/tests/fix59-physics.test.cjs _site/tests/fix61-intro-runtime.test.cjs _site/tests/fix62-track-regressions.test.cjs _site/tests/fix63-circuits.test.cjs _site/tests/fix64-turbo.test.cjs _site/tests/fix65-breakfast.test.cjs _site/tests/fix66-regressions.test.cjs _site/tests/fix67-diagonal-trail.test.cjs _site/tests/fix68-boss.test.cjs _site/tests/fix69-lab-chicanes.test.cjs _site/tests/fix70-twin-exhaust.test.cjs _site/tests/fix71-breakfast-render.test.cjs _site/tests/r19-career.test.cjs _site/tests/r19b-challenges.test.cjs _site/tests/r19c-menu-music.test.cjs _site/tests/r19d-soundtrack.test.cjs _site/tests/r19e-retro.test.cjs _site/tests/r19f-adrenaline.test.cjs _site/tests/fix72-breakfast.test.cjs _site/tests/fix73-rusks.test.cjs _site/tests/fix74-breakfast.test.cjs _site/tests/r20-loading.test.cjs _site/tests/fix75-breakfast.test.cjs _site/tests/r20c-audio-start.test.cjs _site/tests/r20f-gameplay.test.cjs _site/tests/r20g-grease.test.cjs _site/tests/r20i-hud.test.cjs _site/tests/r20j-butter-ramp.test.cjs _site/tests/r20k-3d-ramp.test.cjs _site/tests/r20m-models.test.cjs _site/tests/r20p-scene-models.test.cjs _site/tests/r20q-assets.test.cjs _site/tests/r21a-collision.test.cjs _site/tests/r21a-garage.test.cjs
rm -rf _site/tests
sha256sum --quiet -c "$RUNNER_TEMP/ttr-online-before-fix33.sha256"
find _site/lab-online -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/ttr-online-after-fix33.sha256"
cmp "$RUNNER_TEMP/ttr-online-before-fix33.sha256" "$RUNNER_TEMP/ttr-online-after-fix33.sha256"
test "$(find _site -mindepth 1 -maxdepth 1 -type d -name 'lab-*' ! -name lab-online | wc -l)" -eq 0
test "$(cat _site/version.txt)" = 'R21A-COLLISION-GARAGE-MAIN'
TTR_R23_STEP_21

printf '%s\n' 'Prepara candidato separato (non pubblicare)'
bash -e -o pipefail <<'TTR_R23_STEP_22'
set -euo pipefail
echo "7037ea7dd57c25a396e8363f75d86dae3949f110049747de1b13e6e56b2cb8cd  TTR-R21B-HIDDEN-ASSETS.zip" | sha256sum -c -
echo "214fc4c872fca38855b4d07857a8c02f3dce7602fd5cdd7e91f3a09e45f075f2  TTR-R22C1-CLIENT-CANDIDATE.zip" | sha256sum -c -
echo "c3d1e048b3168fcd69fc98e94d88d48852e8bd1d6ad85636f099592571616c40  TTR-R22C1-SERVER-CANDIDATE.zip" | sha256sum -c -
cp -a _site _candidate
mkdir -p _r22patch _r22server _r22reports
unzip -tq TTR-R21B-HIDDEN-ASSETS.zip
unzip -oq TTR-R21B-HIDDEN-ASSETS.zip -d _candidate
unzip -oq TTR-R22C1-CLIENT-CANDIDATE.zip -d _r22patch
unzip -oq TTR-R22C1-SERVER-CANDIDATE.zip -d _r22server
python3 _r22patch/apply-r22c.py _candidate
for f in _candidate/js/*.js; do node --check "$f"; done
python3 - <<'PYCODE'
from pathlib import Path
import json,hashlib
root=Path('_candidate/assets/future-vehicles')
m=json.loads((root/'manifest.json').read_text())
assert len(m['vehicles'])==2 and all(not v['enabled'] and not v['selectable'] and not v['preload'] for v in m['vehicles'])
for name,sha in m['sha256'].items(): assert hashlib.sha256((root/name).read_bytes()).hexdigest()==sha,name
engine=Path('_r22server/engine'); modules=json.loads((engine/'manifest.json').read_text())['modules']
rows=[]
for name,h in modules.items():
    assert hashlib.sha256((engine/'js'/name).read_bytes()).hexdigest()==h,name
    p=Path('_candidate/js')/name
    rows.append({'module':name,'same_bytes':p.exists() and hashlib.sha256(p.read_bytes()).hexdigest()==h})
Path('_r22reports/module-parity.json').write_text(json.dumps(rows,indent=2))
for name in ['19-environment-events.js','07a-race-grid-logic.js']:
    assert (_candidate := Path('_candidate/js')/name).read_bytes() == (engine/'js'/name).read_bytes(),name
for name in ['snapshot-wire.js','snapshot-binary.js']:
    assert (Path('_candidate/js')/name).read_bytes() == (Path('_r22server')/name).read_bytes(),name
assert Path('_candidate/js/r22-config.js').read_text().find("url:''")>=0
assert Path('_site/version.txt').read_text().strip()=='R21A-COLLISION-GARAGE-MAIN'
PYCODE
TTR_R23_STEP_22

printf '%s\n' 'Test mirati R22C'
bash -e -o pipefail <<'TTR_R23_STEP_23'
set -o pipefail
cd _r22server
npm run test:candidate 2>&1 | tee ../_r22reports/candidate.log
TTR_R23_STEP_23

printf '%s\n' 'Test specifici della revisione R22C.1'
bash -e -o pipefail <<'TTR_R23_STEP_24'
set -o pipefail
cd _r22server
npm run test:revision 2>&1 | tee ../_r22reports/revision.log
TTR_R23_STEP_24

printf '%s\n' 'Regressioni storiche (bloccanti)'
bash -e -o pipefail <<'TTR_R23_STEP_25'
set -o pipefail
cd _r22server
npm test 2>&1 | tee ../_r22reports/regressions.log
TTR_R23_STEP_25

printf '%s\n' 'Configura laboratorio R22D e conserva MAIN'
bash -e -o pipefail <<'TTR_R23_STEP_27'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R21A-COLLISION-GARAGE-MAIN'
test ! -e _site/lab-r22d
find _site -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/r22d-main-before.sha256"
python3 - _candidate <<'PYCODE'
from pathlib import Path
import hashlib,json,re,shutil,sys
root=Path(sys.argv[1]); version='R22D-ALTARE-COLLAUDO'; url='wss://tiny-track-rivals-online.go.altare.global/ws-r16'
assert root.name=='_candidate'
assert (root/'version.txt').read_text().strip()=='R22C.1-CANDIDATE-NOT-FOR-PRODUCTION'
p=root/'js/r22-config.js'; assert "url:''" in p.read_text()
p.write_text("// R22D: endpoint Altare, solo laboratorio grafico.\nwindow.TTRR22Config=Object.freeze({url:"+json.dumps(url)+",environmentV2:true});\n",encoding='utf-8')
p=root/'index.html'; s=p.read_text(encoding='utf-8')
assert s.count('TTR_NEXT_R15H::')==1
s=s.replace('TTR_NEXT_R15H::','TTR_R22D_LAB::')
s,n=re.subn(r'<title>[^<]*</title>','<title>Tiny Track Rivals - R22D collaudo</title>',s,count=1);assert n==1
s,n=re.subn(r'(<meta name="ttr-build" content=")[^"]+("\s*/?>)',lambda m:m[1]+version+m[2],s,count=1);assert n==1
s=s.replace('</head>','<meta name="robots" content="noindex,nofollow"></head>',1)
s,n=re.subn(r'(js/r22-config\.js\?v=)[^" ]+',r'\g<1>r22d-altare1',s);assert n==1
# The production build already has an Online button. The lab must also have it enabled.
pat=r'<button\b[^>]*\bid="onlineBtn"[^>]*>.*?</button>'
def online_button(m):
    start,body=m[0].split('>',1)
    start=re.sub(r'\s+disabled(?:\s*=\s*(?:"[^"]*"|\'[^\']*\'|[^\s>]+))?(?=\s|$)','',start)
    start=re.sub(r'\s+aria-disabled\s*=\s*"true"','',start)
    start=re.sub(r'\s+title="Online non disponibile[^"]*"','',start)
    if 'NON DISPONIBILE' in body.upper(): body='ONLINE</button>'
    return start+'>'+body
s,n=re.subn(pat,online_button,s,flags=re.S);assert n==1
s=re.sub(r'(<span class="v11-version">)[^<]+',lambda m:m[1]+version+' · ONLINE BETA',s,count=1)
p.write_text(s,encoding='utf-8')
p=root/'manifest.webmanifest'; m=json.loads(p.read_text(encoding='utf-8'));m.update(name='Tiny Track Rivals R22D - Collaudo',short_name='TTR Test',id='./',scope='./',start_url='./?build=r22d-altare1',version=version,description='Laboratorio multiplayer R22D - Altare Amsterdam');p.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
(root/'version.txt').write_text(version+'\n',encoding='utf-8')
# Do not nest the older online laboratory inside this laboratory.
old=root/'lab-online'
if old.exists():shutil.rmtree(old)
# Preserve approved hidden models; verify bytes and disabled state after final assembly.
a=root/'assets/future-vehicles'; m=json.loads((a/'manifest.json').read_text())
assert len(m['vehicles'])==2 and all(not v['enabled'] and not v['selectable'] and not v['preload'] for v in m['vehicles'])
for name,sha in m['sha256'].items():assert hashlib.sha256((a/name).read_bytes()).hexdigest()==sha,name
legacy=(root/'js/06-game-legacy.js').read_text()
assert 'window.TTRR22Config?.url' in legacy and 'snapshot_binary_v1' in legacy and 'R22C.1-engine-candidate' in legacy
assert 'TTR_R22D_LAB::' in s and 'TTR_NEXT_R15H::' not in s
btn=re.search(r'<button\b[^>]*\bid="onlineBtn"[^>]*>',s)[0];assert not re.search(r'\sdisabled(?:\s|=|>)',btn),btn
print('R22D: URL configurato, salvataggi separati, pulsante Online abilitato, asset nascosti verificati.')
PYCODE
node - <<'JSCODE'
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync('_candidate/js/r22-config.js','utf8'),ctx);
assert.equal(ctx.window.TTRR22Config.url,'wss://tiny-track-rivals-online.go.altare.global/ws-r16');
assert.equal(ctx.window.TTRR22Config.environmentV2,true);
const html=fs.readFileSync('_candidate/index.html','utf8');
assert(html.indexOf('js/r22-config.js?v=r22d-altare1')<html.indexOf('js/06-game-legacy.js?v=r22c1-candidate'));
assert(html.includes('js/snapshot-binary.js?v=r22c1'));
assert(html.includes('js/snapshot-wire.js?v=r22c1'));
JSCODE
for f in _candidate/js/*.js; do node --check "$f"; done
# R22D.1: standalone same-origin WebSocket diagnostic; does not change game code.
cat > _candidate/connection-test.html <<'TTR_DIAG_HTML'
<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>TTR R22D - Diagnosi connessione</title><style>body{background:#121826;color:#eef2ff;font:16px system-ui;margin:24px;max-width:760px}button{padding:12px 16px;margin:6px 6px 6px 0;font:inherit;border:0;border-radius:8px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#222d40;padding:16px;border-radius:10px;font-size:14px}a{color:#8acbff}</style></head><body><h1>TTR - Diagnosi R22D.1</h1><p>Il test apre una stanza privata temporanea e la chiude subito. Non avvia gare e non modifica i salvataggi.</p><button id="run">Esegui diagnosi</button><button id="copy">Copia report</button><pre id="report">Pronto.</pre><p><a href="./">Torna al gioco</a></p><script src="js/r22-config.js?v=r22d-altare1"></script><script>
'use strict';
const out=document.getElementById('report'),run=document.getElementById('run');
const expected='wss://tiny-track-rivals-online.go.altare.global/ws-r16';
let lines=[];function log(s){lines.push(s);out.textContent=lines.join('\n');}
async function probe(){run.disabled=true;lines=[];let ws,timer,phase='configurazione',done=false,start=performance.now();
function finish(result){if(done)return;done=true;clearTimeout(timer);log('ESITO: '+result);if(ws&&ws.readyState<2)ws.close();run.disabled=false;}
log('Origine: '+location.origin);log('Pagina: '+location.pathname);log('Endpoint: '+(window.TTRR22Config?.url||'MANCANTE'));
if(window.TTRR22Config?.url!==expected){finish('Configurazione endpoint errata');return;}
try{const r=await fetch('./version.txt?diagnosi='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(6000)});log('Build: HTTP '+r.status+' '+(await r.text()).trim().slice(0,100));}catch(e){log('Lettura build: '+e.message);}
phase='apertura WebSocket';start=performance.now();
try{ws=new WebSocket(expected);}catch(e){finish('Errore apertura: '+e.message);return;}
function limit(ms){clearTimeout(timer);timer=setTimeout(()=>finish('Timeout: '+phase),ms);}
limit(18000);
ws.onopen=()=>{if(done)return;log('WebSocket APERTO in '+Math.round(performance.now()-start)+' ms');phase='attesa hello';limit(8000);};
ws.onerror=()=>{if(!done)log('Evento WebSocket error durante: '+phase);};
ws.onclose=e=>{if(!done){log('Chiusura: '+e.code+' / '+(e.reason||'nessun dettaglio'));finish('Connessione chiusa durante: '+phase);}};
ws.onmessage=e=>{if(done)return;let d;try{d=JSON.parse(e.data);}catch(_){log('Frame non JSON');return;}
if(d.type==='hello'&&phase==='attesa hello'){log('HELLO: '+d.release+' / '+d.engine+' / '+d.protocol);log('Circuiti: '+(d.tracks?.length??0)+'; vetture: '+(d.roster?.length??0));if(d.release!=='R22C.1-candidate'||d.engine!=='R22C.1-engine-candidate'||d.protocol!=='ttr-r16a-2'||d.authority!=='server'){finish('Versione server incompatibile');return;}phase='attesa pong';start=performance.now();limit(8000);ws.send(JSON.stringify({type:'ping',seq:1}));return;}
if(d.type==='pong'&&d.seq===1&&phase==='attesa pong'){log('PING: '+Math.round(performance.now()-start)+' ms RTT');phase='creazione stanza';limit(10000);if(d.type==='pong'){ws.send(JSON.stringify({type:'snapshot_mode',mode:'binary-v1'}));ws.send(JSON.stringify({type:'create',name:'Diagnosi R22D',track:'colazione-turbo',car:0,capacity:2}));}return;}
if(d.type==='error'){finish('Errore server durante '+phase+': '+String(d.message||'nessun dettaglio'));return;}
if(d.type==='joined'&&phase==='creazione stanza'){log('STANZA PRIVATA CREATA');phase='chiusura stanza';limit(5000);ws.send(JSON.stringify({type:'leave'}));return;}
if(d.type==='left'&&phase==='chiusura stanza'){log('STANZA CHIUSA');finish('PASS - collegamento e creazione stanza funzionanti');}
};}
run.onclick=probe;document.getElementById('copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.textContent);}catch(_){const sel=window.getSelection(),r=document.createRange();r.selectNodeContents(out);sel.removeAllRanges();sel.addRange(r);}};
</script></body></html>
TTR_DIAG_HTML
test -s _candidate/connection-test.html
python3 - client _candidate <<'R22E_patch_py'
from pathlib import Path
import sys,json,hashlib,re
root=Path(sys.argv[2]); mode=sys.argv[1]
def edit(path,changes):
 p=root/path;s=p.read_text();
 for old,new in changes:
  assert s.count(old)==1,(str(path),old[:100],s.count(old));s=s.replace(old,new,1)
 p.write_text(s)
if mode=='server':
 edit('engine/js/09d-race-collision-logic.js',[
 ("surfaceOf:race.mode==='online'?null:collisionSurface,diagnostics:race.mode!=='online'",'surfaceOf:collisionSurface,diagnostics:true'),
 (" race.collisionCount=(race.collisionCount||0)+contacts.impacts;",''' race.collisionCount=(race.collisionCount||0)+contacts.impacts;
 if(race.mode==='online'){
  const t=race.onlineContacts??={seq:0,impulses:0,layerRejected:0,maxDeltaV:0,events:[]};
  t.impulses+=contacts.impulses;t.layerRejected+=contacts.layerRejected;t.maxDeltaV=Math.max(t.maxDeltaV,contacts.maxDeltaV);
  for(const h of contacts.details){if(h.impulse<=24)continue;t.events.push({seq:++t.seq,time:+race.time.toFixed(3),a:h.a,b:h.b,impulse:+h.impulse.toFixed(2),type:h.type,deltaA:+h.deltaA.toFixed(2),deltaB:+h.deltaB.toFixed(2)});if(t.events.length>48)t.events.shift();}
 }''')])
 # Preserve original game rules, including legitimate fall/route penalties. Use bounded diagnostics.
 edit('engine.cjs', [('s.collisionCount=race.collisionCount??0;for(const row of s.cars)', '''s.collisionCount=race.collisionCount??0;const ct=race.onlineContacts||{seq:0,impulses:0,layerRejected:0,maxDeltaV:0,events:[]};s.contacts={seq:ct.seq,impulses:ct.impulses,layerRejected:ct.layerRejected,maxDeltaV:ct.maxDeltaV,events:ct.events.slice(-24)};const env=window.TTREnvironmentEvents.snapshot(race.environmentEvents);if(s.environment&&env){s.environment.log=env.events;s.environment.contactsByKind=env.contactsByKind;s.environment.contactSeconds=env.contactSeconds;}for(const row of s.cars)'''),('row.model=c.profile.id;row.flags=', 'row.model=c.profile.id;row.pc=c.pickupsCollected||0;row.gh=c.gardenRockHits||0;row.gp=c.gardenPebbleHits||0;row.gsh=c.gardenShardHits||0;row.height=collisionSurface(c);row.flags=')])
 # Exact SHA validation is updated only for the intentional engine module edit.
 p=root/'engine/manifest.json';m=json.loads(p.read_text());name='09d-race-collision-logic.js';m['modules'][name]=hashlib.sha256((root/'engine/js'/name).read_bytes()).hexdigest();p.write_text(json.dumps(m,indent=2)+'\n')
 # More direct visibility of actual binary frames, while keeping wire compatibility.
 edit('server.js', [('if(binary){hostMetrics.binarySnapshotsSent++;hostMetrics.binaryPayloadBytes+=bytes.length;}', 'if(binary){hostMetrics.binarySnapshotsSent++;hostMetrics.binaryPayloadBytes+=bytes.length;r.metrics.wireBinaryFrames=(r.metrics.wireBinaryFrames||0)+1;r.metrics.wireBinaryBytes=(r.metrics.wireBinaryBytes||0)+bytes.length;}')])
elif mode=='client':
 edit('js/06-game-legacy.js', [
 ("const artKeys=indices.map(i=>profiles[i].id);",'''const artKeys=indices.map(i=>profiles[i].id);
 if(mode==='online'){const seen=new Map(),offset={scatto:0,tuono:1,polvere:1,lampo:2};for(let i=0;i<artKeys.length;i++){const id=artKeys[i],n=seen.get(id)||0;seen.set(id,n+1);if(n)artKeys[i]=id+'_color'+((n-1+(offset[id]||0))%3+1);}}'''),
 ("const visual=c.netRender?{x:c.netRender.x,y:c.netRender.y,a:c.netRender.a}:{x:c.x,y:c.y,a:c.a};", "const visual={x:c.x,y:c.y,a:c.a}; // Never feed post-projection render offsets back into prediction."),
 ("if(c===race.player&&onlineCanPredict(c)&&!onlineResumeUntil){", "if(c===race.player&&onlineCanPredict(c)&&!onlineResumeUntil&&!onlineUnsafePrediction(r,state.cars)){"),
 ("function onlineCanPredict(c){",'''function onlineUnsafePrediction(r,cars){if(!r||r.db||r.gc||r.gfl||r.jm>0||r.sl>0||r.cl>0||r.bt>0||r.tf>0||r.height>8||Math.hypot(r.hvx||0,r.hvy||0)>12)return true;return cars.some(o=>o.i!==r.i&&!o.d&&Math.hypot(o.x-r.x,o.y-r.y)<155);}
function onlineCanPredict(c){'''),
 ("&&c.netPrediction){const p=c.netPrediction,limit=latest+(debt>250?110:220),goal=limit;", "&&c.netPrediction){const p=c.netPrediction,limit=latest+(debt>250?75:125),goal=limit;"),
 ("const desired=target===null?safeLocal:target+(safeLocal-target)*c.netNearWeight;", "const desired=race.player.netPrediction?(target===null?safeLocal:target+(safeLocal-target)*c.netNearWeight):target;"),
 ("const localPoseTarget=c.netSpecialTarget==null?safeLocal:safeLocal==null?c.netSpecialTarget:Net.followPlayback(c.netSpecialTarget,safeLocal,latest+100,dt);", "const localPoseTarget=c.netSpecialTarget==null?target:target==null?c.netSpecialTarget:Net.followPlayback(c.netSpecialTarget,target,latest+75,dt);"),
 ("if(c===race.player&&c.netPrediction)c.netSpecialCorrection=null;c.netPrediction=null;c.netCorrection=null;", "if(c===race.player&&c.netPrediction){c.netSpecialCorrection=null;c.netSpecialTarget=c.netPrediction.ms;}c.netPrediction=null;c.netCorrection=null;"),
 ("c.rampBoosts=r.rb||0;c.environmentContacts=", "c.pickupsCollected=r.pc??c.pickupsCollected??0;c.gardenRockHits=r.gh??0;c.gardenPebbleHits=r.gp??0;c.gardenShardHits=r.gsh??0;c.rampBoosts=r.rb||0;c.environmentContacts="),
 ("server:n.server};}","server:n.server,binaryFrames:n.binaryFrames||0,jsonFrames:n.jsonFrames||0,wireRevision:'R22E-A'};}"),
 ("function onlineDecodeFrame(data){if(typeof data==='string'){try{return JSON.parse(data);}catch{return null;}}const d=window.TTRR16DBinary.decode(data);if(!d)onlineRequestKeyframe();return d;}", "function onlineDecodeFrame(data){if(typeof data==='string'){try{const d=JSON.parse(data);if(d.type==='snapshot'||d.type==='snapshot_delta')onlineNetStats.jsonFrames=(onlineNetStats.jsonFrames||0)+1;return d;}catch{return null;}}const d=window.TTRR16DBinary.decode(data);if(!d)onlineRequestKeyframe();else if(d.type==='snapshot'||d.type==='snapshot_delta')onlineNetStats.binaryFrames=(onlineNetStats.binaryFrames||0)+1;return d;}")])
 edit('js/21-online-netcode.js', [
 ("const target=clamp(90+Math.max(2.5*t.jitter,quantile(t.lateness,.95)||0,quantile(t.gapExcess,.95)||0),105,240);", "const target=clamp(95+Math.max(3*t.jitter,quantile(t.lateness,.95)||0,quantile(t.gapExcess,.98)||0),105,280);"),
 ("t.delay+=clamp(target-t.delay,-.75,25);", "t.delay+=clamp(target-t.delay,-.35,40);"),
 ("const correction=Math.min(depth+.5,42);", "const correction=Math.min(depth+.5,3);"),
 ("for(let k=0;k<3;k++)for(let i=0;i<cars.length;i++)", "for(let k=0;k<1;k++)for(let i=0;i<cars.length;i++)")])
 edit('js/19-environment-events.js', [
 ("s.elapsed=packet.e;s.index=packet.i|0;", "s.elapsed=packet.e;s.index=packet.i|0;if(Array.isArray(packet.log))s.log=packet.log.slice(-128);if(packet.contactsByKind)s.contactsByKind={...packet.contactsByKind};if(packet.contactSeconds)s.contactSeconds={...packet.contactSeconds};"),
 ("const prev=s.active,priorShots=s.shots,a=packet.a;", "const prev=s.active,priorShots=s.shots,a=packet.a;"),
 ("if(packet.n!==s.lastRemoteSerial)", "if(Number.isSafeInteger(packet.n)&&packet.n>s.lastRemoteSerial)")])
else: raise SystemExit('mode')
R22E_patch_py
python3 - client _candidate <<'R22E_patch2_py'
from pathlib import Path
import sys,json,hashlib
root=Path(sys.argv[2]);mode=sys.argv[1]
def edit(path,changes):
 p=root/path;s=p.read_text()
 for a,b in changes:
  assert s.count(a)==1,(path,a[:110],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)
if mode=='server':
 edit('engine.cjs', [('s.environment.contactSeconds=env.contactSeconds;}for(const row', "s.environment.contactSeconds=env.contactSeconds;}if(race.trackId==='market-rush')s.marketEvents=(race.marketEvents||[]).map(e=>({...e}));for(const row")])
 # CPU-only saucer approach: preserves all physical parameters and human input.
 edit('engine/js/27c-garden-engine-adapter.js',[("const cap=slow?((c.width||35)>36?180:205):Infinity;return", "const saucerPace=race.mode==='online'&&chosen?.id==='saucer-jump'&&(!!b||R.diff(chosen.entry,p)<.024);const cap=saucerPace?(b?185:200):slow?((c.width||35)>36?180:205):Infinity;return"),("gardenSpeedControl:slow};}","gardenSpeedControl:slow||saucerPace};}")])
 p=root/'engine/manifest.json';m=json.loads(p.read_text());name='27c-garden-engine-adapter.js';m['modules'][name]=hashlib.sha256((root/'engine/js'/name).read_bytes()).hexdigest();p.write_text(json.dumps(m,indent=2)+'\n')
elif mode=='client':
 edit('js/06-game-legacy.js', [
 ("c.netSpecialTarget=c.netPrediction.ms;", "c.netSpecialTarget=null;"),
 ("r.height>8||Math.hypot", "r.height>8||r.os>0||Math.hypot"),
 ("return cars.some(o=>o.i!==r.i&&!o.d&&Math.hypot(o.x-r.x,o.y-r.y)<155);", "return cars.some(o=>o.i!==r.i&&!o.d&&Math.hypot(o.x-r.x,o.y-r.y)<155)||props.some(o=>o.solid&&!o.pocketed&&Math.hypot(o.x-r.x,o.y-r.y)<Math.min(150,(o.r||25)+55));"),
 ("window.TTREnvironmentEvents.applyNet(race.environmentEvents,state.environment,props,race,SND);", "onlineQueueEnvironment(state);"),
 ("function onlineUnsafePrediction(r,cars){", '''function onlineQueueEnvironment(state){
 const frames=race.netEnvironmentFrames??=[];frames.push({ms:state.tick*1000/60,environment:state.environment,marketEvents:state.marketEvents});if(frames.length>24)frames.shift();
 race.netEnvironmentLatest=state.environment;race.netMarketLatest=state.marketEvents;
}
function onlineRenderEnvironment(target){
 const frames=race.netEnvironmentFrames;if(!frames?.length||target===null)return;
 const frame=Net.environmentPose(frames,target);if(!frame)return;
 window.TTREnvironmentEvents.applyNet(race.environmentEvents,frame.environment,props,race,SND);
 if(Array.isArray(frame.marketEvents))race.marketEvents=frame.marketEvents;
}
function onlineUnsafePrediction(r,cars){'''),
 ("onlineHold('remote',target!==null&&target>=latest+99,{reserveMs:onlineTimeline.reserve,debtMs:debt});", "onlineHold('remote',target!==null&&target>=latest+99,{reserveMs:onlineTimeline.reserve,debtMs:debt});onlineRenderEnvironment(target);"),
 ("race.finished=true;onlinePreserveReport();SND.stopMusic();", "if(race.netEnvironmentLatest)window.TTREnvironmentEvents.applyNet(race.environmentEvents,race.netEnvironmentLatest,props,race,null);if(Array.isArray(race.netMarketLatest))race.marketEvents=race.netMarketLatest;race.finished=true;onlinePreserveReport();SND.stopMusic();"),
 ("onlineTimeline=Net.timeline();if(race?.mode==='online'){for(const c", "onlineTimeline=Net.timeline();if(race?.mode==='online'){race.netEnvironmentFrames=[];for(const c")])
 edit('js/21-online-netcode.js', [
 ("function quantile(a,p){", '''function environmentPose(frames,target){
 if(!frames.length||!Number.isFinite(target))return null;
 let i=0;while(i<frames.length-1&&frames[i+1].ms<=target)i++;
 const a=frames[i],b=frames[i+1];if(!b||target<=a.ms)return a;
 const u=clamp((target-a.ms)/(b.ms-a.ms||1),0,1),x=a.environment,y=b.environment;
 const blend=(v,w)=>Number.isFinite(v)&&Number.isFinite(w)?v+(w-v)*u:v;
 let environment=x;
 if(x&&y){environment={...x,e:blend(x.e,y.e)};
  if(Array.isArray(x.m)&&Array.isArray(y.m)){const by=new Map(y.m.map(r=>[r[0],r]));environment.m=x.m.map(r=>{const q=by.get(r[0]);return q?[r[0],blend(r[1],q[1]),blend(r[2],q[2]),r[3]+angle(q[3],r[3])*u]:r;});}
  if(Array.isArray(x.b)&&Array.isArray(y.b)){const by=new Map(y.b.map(r=>[r[0],r]));environment.b=x.b.map(r=>{const q=by.get(r[0]);return q&&q[5]===r[5]?[r[0],blend(r[1],q[1]),blend(r[2],q[2]),blend(r[3],q[3]),blend(r[4],q[4]),r[5],r[6],r[7],r[8]]:r;});}
 }
 let marketEvents=a.marketEvents;if(Array.isArray(marketEvents)&&Array.isArray(b.marketEvents)){const by=new Map(b.marketEvents.map(e=>[e.id,e]));marketEvents=marketEvents.map(e=>{const n=by.get(e.id);return n&&n.serial===e.serial&&n.active===e.active&&n.broken===e.broken?{...e,age:blend(e.age,n.age),fall:blend(e.fall,n.fall)}:e;});}
 return {ms:target,environment,marketEvents};
}
function quantile(a,p){'''),
 ("visualContact,separateVisual,quantile,append", "visualContact,separateVisual,environmentPose,quantile,append")])
 edit('js/19-environment-events.js',[("({milk:'milkFlow',water:'waterFlow',ink:'inkFlow',pencil:'rolling',tyre:'rolling'})[d.kind]", "({milk:'milkFlow',water:'waterFlow',ink:'inkFlow',pencil:'rolling',tyre:'rolling',acorn:'rolling',sprinkler:'waterFlow',sugar:'rolling',battery:'rolling','popcorn-shower':'rolling',soap:'waterFlow','fountain-pen':'rolling',paper:'rolling',spring:'rolling','grease-spill':'greaseSurface'})[d.kind]||'environmentWarning'")])
else: raise SystemExit('mode')
R22E_patch2_py
python3 - client _candidate <<'R22E_patch3_py'
from pathlib import Path
import sys,json,hashlib
root=Path(sys.argv[2]);mode=sys.argv[1]
def edit(path,changes):
 p=root/path;s=p.read_text()
 for a,b in changes:
  assert s.count(a)==1,(str(path),a[:110],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)
if mode=='server':
 edit('server.js',[("networkRevision:'R22C-binary-v1',protocol:PROTOCOL", "networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-A',protocol:PROTOCOL"),("type:'hello',release:RELEASE,protocol:PROTOCOL", "type:'hello',release:RELEASE,gameplayRevision:'R22E-A',protocol:PROTOCOL")])
 # A unique serial is assigned to every event; preserve the bounded full log and explicitly report truncation.
 edit('engine/js/19-environment-events.js',[("function log(s,kind,b){if(s.log.length<128)s.log.push({kind,", "function log(s,kind,b){if(s.log.length<128)s.log.push({seq:s.serial+1,kind,")])
 p=root/'engine/manifest.json';m=json.loads(p.read_text());name='19-environment-events.js';m['modules'][name]=hashlib.sha256((root/'engine/js'/name).read_bytes()).hexdigest();p.write_text(json.dumps(m,indent=2)+'\n')
 edit('engine.cjs',[("s.environment.log=env.events;s.environment.contactsByKind=", "s.environment.log=env.events;s.environment.logDropped=Math.max(0,(race.environmentEvents?.serial||0)-env.events.length);s.environment.contactsByKind=")])
elif mode=='client':
 edit('js/06-game-legacy.js',[("function onlineCompatible(d){return d.protocol===", "function onlineCompatible(d){return d.gameplayRevision==='R22E-A'&&d.protocol==="),("visual:{gardenBranch:r.gb||null,", "visual:{height:r.height??null,gardenBranch:r.gb||null,"),("rampEntryVisual:!!r.rev,bridgeExitVisual:", "rampEntryVisual:!!r.rev,bridgeExitVisual:"),("speed:p.speed,jump:c.jump,onBridge:c.onBridge,", "speed:p.speed,jump:c.jump,onBridge:c.onBridge,"),("race.player.netContactUntil=now+120;SND.sfx('impact');", "race.player.netContactUntil=now+160;SND.sfx('impact');")])
 edit('js/21-online-netcode.js',[("function groundPair(a,b){return !a.d", "function groundPair(a,b){return !(Number.isFinite(a.height)&&Number.isFinite(b.height)&&Math.abs(a.height-b.height)>15)&&!a.d"),("{d:a.done,j:pa.jump,db:pa.onBridge,tf:pa.tableFalling,bt:pa.boxTransit},{d:b.done,j:pb.jump,db:pb.onBridge,tf:pb.tableFalling,bt:pb.boxTransit}", "{d:a.done,height:pa.height,j:pa.jump,db:pa.onBridge,tf:pa.tableFalling,bt:pa.boxTransit},{d:b.done,height:pb.height,j:pb.jump,db:pb.onBridge,tf:pb.tableFalling,bt:pb.boxTransit}")])
 edit('js/19-environment-events.js',[("const sugar=packet.su,sugarDef=", "const priorSugar=s.sugar,sugar=packet.su,sugarDef="),("if(Number.isSafeInteger(packet.n)&&packet.n>s.lastRemoteSerial){const d=", "if(Number.isSafeInteger(packet.n)&&packet.n>s.lastRemoteSerial){if(s.sugar&&(!priorSugar||priorSugar.at!==s.sugar.at||!priorSugar.started&&s.sugar.started))sound(s,r,s.sugar.def,SND,s.sugar.started?'rolling':'environmentWarning');const d="),("if(Array.isArray(packet.log))s.log=packet.log.slice(-128);", "if(Array.isArray(packet.log))s.log=packet.log.slice(-128);s.netLogDropped=packet.logDropped||0;"),("events:s.log.slice()}:null;", "events:s.log.slice(),eventsDropped:s.netLogDropped||0}:null;")])
else: raise SystemExit('mode')
R22E_patch3_py
python3 - client _candidate <<'R22E_patch4_py'
from pathlib import Path
import sys
root=Path(sys.argv[2]);mode=sys.argv[1]
def edit(path,changes):
 p=root/path;s=p.read_text()
 for a,b in changes:
  assert s.count(a)==1,(str(path),a[:110],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)
if mode=='client':
 edit('js/21-online-netcode.js',[("const l=frames[frames.length-1],dt=clamp((target-l.ms)/1000,0,maxExtra/1000);return {x:l.x+(Math.cos(l.a)*l.s+(l.vx||0))*dt,y:l.y+(Math.sin(l.a)*l.s+(l.vy||0))*dt,a:l.a,s:l.s,visual:l.visual};",'''const l=frames[frames.length-1],prev=frames[frames.length-2],special=l.visual&&(l.visual.onBridge||l.visual.jump>0||l.visual.boxTransit>0||l.visual.tableFalling>0||l.visual.bridgeFalling>0||l.visual.gardenFallLatched);const dt=clamp((target-l.ms)/1000,0,Math.min(maxExtra,special?35:100)/1000);
 let vx=Math.cos(l.a)*l.s+(l.vx||0),vy=Math.sin(l.a)*l.s+(l.vy||0);const span=prev?(l.ms-prev.ms)/1000:0;
 if(span>0&&span<=.15){vx=(l.x-prev.x)/span;vy=(l.y-prev.y)/span;const speed=Math.hypot(vx,vy),cap=Math.abs(l.s)+Math.hypot(l.vx||0,l.vy||0)+40;if(speed>cap&&speed>0){vx*=cap/speed;vy*=cap/speed;}}
 return {x:l.x+vx*dt,y:l.y+vy*dt,a:l.a,s:l.s,visual:l.visual};''')])
 # The old display string describes the engine, but not the new required revision.
 p=root/'js/06-game-legacy.js';s=p.read_text();old="onlineStatus('Server non compatibile: richiesto R22C.1-candidate.');";legacy="onlineStatus('Server non compatibile: richiesto R16B.6-balance1.');";assert s.count(old)+s.count(legacy)==1;s=s.replace(old,"onlineStatus('Server non compatibile: richiesto R22E-A.');").replace(legacy,"onlineStatus('Server non compatibile: richiesto R22E-A.');");p.write_text(s)
R22E_patch4_py
python3 - <<'R22E_VERSION'
from pathlib import Path
import json,re
root=Path('_candidate'); version='R22E-C-ALTARE-COLLAUDO'
assert (root/'version.txt').read_text().strip()=='R22D-ALTARE-COLLAUDO'
p=root/'index.html';s=p.read_text();s=s.replace('R22D-ALTARE-COLLAUDO',version).replace('R22D collaudo','R22E-C collaudo').replace('r22d-altare1','r22e-c1')
for name in ['06-game-legacy','19-environment-events','21-online-netcode','snapshot-wire']:
 s,n=re.subn(r'(js/'+re.escape(name)+r'\.js)(?:\?[^" ]+)?(?=")',r'\1?v=r22e-c1',s);assert n==1,(name,n)
assert 'TTR_R22D_LAB::' in s and 'TTR_NEXT_R15H::' not in s
p.write_text(s)
p=root/'manifest.webmanifest';v=json.loads(p.read_text());v.update(name='Tiny Track Rivals R22E-C - Collaudo',version=version,start_url='./?build=r22e-c1',description='Laboratorio multiplayer R22E-C - Altare Amsterdam');p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n')
p=root/'connection-test.html';s=p.read_text().replace('r22d-altare1','r22e-c1').replace('Diagnosi R22D.1','Diagnosi R22E-C');old="if(d.release!=='R22C.1-candidate'||";assert s.count(old)==1;s=s.replace(old,"if(d.gameplayRevision!=='R22E-C'||d.release!=='R22C.1-candidate'||");s=s.replace("log('Circuiti: '","log('Gameplay: '+d.gameplayRevision);log('Circuiti: '");p.write_text(s)
(root/'version.txt').write_text(version+'\n')
R22E_VERSION
cat > "$RUNNER_TEMP/ttr-r22e-client-test.cjs" <<'R22E_TEST_CLIENT'
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{test}=require('node:test');
const root=process.argv[2]||process.env.TTR_CLIENT||'_candidate';
const src=fs.readFileSync(path.join(root,'js/06-game-legacy.js'),'utf8');const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'js/21-online-netcode.js'),'utf8'),ctx);const N=ctx.window.TTROnlineNet;
const plain=x=>JSON.parse(JSON.stringify(x));
test('R22E-A: clock monotonic under late packets',()=>{const t=N.timeline();let tick=0,last=null;for(let now=0;now<8000;now+=1000/60){const hold=now>2000&&now<2230;if(!hold&&Math.floor(now/50)*3>tick){tick=Math.floor(now/50)*3;N.observe(t,tick,now);}const p=N.playback(t,now,1/60);if(p!==null){assert(last===null||p>=last);assert(p<=tick*1000/60+100+.001);last=p;}}assert(t.delay>=105&&t.delay<=280);});
test('R22E-A: no extrapolated movement for blocked car despite reported drive speed',()=>{const f=[{ms:0,x:10,y:15,a:0,s:257},{ms:50,x:10,y:15,a:0,s:257}];const p=N.pose(f,100);assert.equal(p.x,10);assert.equal(p.y,15);});
test('R22E-A: interpolation of objects, no premature activation or ball pocketing',()=>{const a={ms:0,environment:{e:2,n:1,a:{started:false},m:[[7,0,10,3.13]],b:[[1,0,1,100,0,false,0,0,0]]},marketEvents:[{id:'egg-a',serial:1,active:true,broken:false,fall:0,age:0}]};const b={ms:50,environment:{e:2.05,n:2,a:{started:true},m:[[7,10,20,-3.13]],b:[[1,10,1,0,0,true,1,10,1]]},marketEvents:[{id:'egg-a',serial:1,active:true,broken:false,fall:.2,age:.05}]};let p=N.environmentPose([a,b],25);assert.equal(p.environment.e,2.025);assert.equal(p.environment.m[0][1],5);assert(Math.abs(Math.abs(p.environment.m[0][3])-Math.PI)<.02);assert.equal(p.environment.a.started,false);assert.equal(p.environment.b[0][5],false);assert.equal(p.marketEvents[0].fall,.1);p=N.environmentPose([a,b],50);assert.equal(p.environment.a.started,true);assert.equal(p.environment.b[0][5],true);assert.equal(a.environment.m[0][1],0);});
test('R22E-A: layer-aware visual contacts and bounded correction',()=>{const car=(x,h)=>({length:42,width:28,profile:{mass:1},netState:{x,y:0,a:0,height:h,db:true},netRender:{x,y:0,a:0,height:h,onBridge:true}});let a=car(0,0),b=car(10,40);assert.equal(N.separateVisual([a,b]).count,0);b=car(10,0);const r=N.separateVisual([a,b]);assert(r.count>0);assert(Math.abs(a.netRender.x)<=1.5);assert(Math.abs(b.netRender.x-10)<=1.5);assert.equal(a.netState.x,0);});
test('R22E-A: near rival, layer and obstacle guard; isolated prediction retained',()=>{const code=src.slice(src.indexOf('function onlineUnsafePrediction('),src.indexOf('function onlineCanPredict('));const s={props:[]};vm.createContext(s);vm.runInContext(code,s);const r={i:0,x:0,y:0,s:257};assert(!s.onlineUnsafePrediction(r,[r,{i:1,x:300,y:0}]));assert(s.onlineUnsafePrediction(r,[r,{i:1,x:80,y:0}]));assert(s.onlineUnsafePrediction({...r,height:12},[r]));s.props.push({x:20,y:10,solid:true,r:25});assert(s.onlineUnsafePrediction(r,[r]));});
test('R22E-A: load exact duplicate art variants without loading unused cars',()=>{const code=src.slice(src.indexOf('const artKeys=indices.map('),src.indexOf('const [vehiclesReady,deskReady,propsReady]'));const s={indices:[0,1,1,2],profiles:[{id:'enduro'},{id:'volt'},{id:'lampo'}],mode:'online'};vm.createContext(s);vm.runInContext(code+';globalThis.keys=artKeys;',s);assert.deepEqual(plain(s.keys),['enduro','volt','volt_color1','lampo']);s.mode='race';const x={...s};vm.createContext(x);vm.runInContext(code+';globalThis.keys=artKeys;',x);assert.deepEqual(plain(x.keys),['enduro','volt','volt','lampo']);});
R22E_TEST_CLIENT
python3 - client _candidate <<'R22EB_PATCH'
from pathlib import Path
import sys,json,hashlib
mode,root=sys.argv[1:];root=Path(root)
def edit(file,pairs):
 p=root/file;s=p.read_text()
 for a,b in pairs:
  assert s.count(a)==1,(file,a[:150],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)
if mode=='client':
 edit('js/21-online-netcode.js',[
 ('return {x:l.x+vx*dt,y:l.y+vy*dt,a:l.a,s:l.s,visual:l.visual};}', 'const yaw=span>0&&span<=.15?clamp(angle(l.a,prev.a)/span,-5,5):0;return {x:l.x+vx*dt,y:l.y+vy*dt,a:l.a+yaw*dt,s:l.s,visual:l.visual};}'),
 ('out[k]=a[k]+(b[k]-a[k])*u;return out;', 'out[k]=a[k]+(k===\'wheelPhase\'?angle(b[k],a[k]):b[k]-a[k])*u;return out;'),
 ('move=Math.min(alpha*mag,maxSpeed*elapsed);','move=Math.min(alpha*mag,(maxSpeed+clamp((mag-18)*3,0,320))*elapsed);'),
 ('c.a-=clamp(c.a*alpha,-1.4*elapsed,1.4*elapsed);return c;', 'c.a=angle(c.a,0);const yawRate=clamp(2+Math.abs(c.a)*5,2,7);c.a-=clamp(c.a*(1-Math.exp(-elapsed*9)),-yawRate*elapsed,yawRate*elapsed);return c;'),
 ('function replayLead(tick,previousMs,rtt,debt,near)', '''// Same time reference across prediction and authoritative interpolation. A late
// packet may require catching up, never revisiting an older rendered tick.
function localHorizon(previous,target,latest,dt,special=false){
 if(!Number.isFinite(target))return previous??null;
 const limit=latest+(special?35:100),desired=Math.min(target-(special?55:20),limit);
 if(!Number.isFinite(previous))return desired;
 if(previous<latest-180)return Math.max(previous,desired);
 return Math.max(previous,Math.min(limit,previous+clamp(dt*1000,0,100)*(1+clamp((desired-previous)*.008,-.25,.25))));
}
function replayLead(tick,previousMs,rtt,debt,near)'''),
 ('correctionLimit,nearWeight,groundPair','correctionLimit,localHorizon,nearWeight,groundPair')])
 edit('js/06-game-legacy.js',[
 ("d.gameplayRevision==='R22E-A'","d.gameplayRevision==='R22E-B'"),
 ("wireRevision:'R22E-A'","wireRevision:'R22E-B',resyncs:n.resyncs||0,yawErrorP95:Net.quantile(n.yawErrors||[],.95),yawRateP95:Net.quantile(n.yawRates||[],.95),predictionSwitches:n.predictionSwitches||0"),
 ('const TTR_NET={inputIntervalMs:100,snapshotIntervalMs:50};','const TTR_NET={inputIntervalMs:50,snapshotIntervalMs:50};'),
 ('else if(now-onlineLastSend<TTR_NET.inputIntervalMs)return;', 'else if(sig===onlineLastInputSignature&&now-onlineLastSend<TTR_NET.inputIntervalMs)return;'),
 ('n.server=state.server??n.server;', 'n.server=state.server?{...n.server,...state.server}:n.server;'),
 ('c.netCameraRecovery=teleport;c.x=r.x;', 'c.netCameraRecovery=teleport;c.netPoseMs=null;c.netUnsafeUntil=0;c.x=r.x;'),
 ('const visual={x:c.x,y:c.y,a:c.a};', 'const visual={x:c.x,y:c.y,a:c.a};const wasPredicted=!!c.netPrediction;'),
 ('if(c===race.player&&onlineCanPredict(c)&&!onlineResumeUntil&&!onlineUnsafePrediction(r,state.cars)){', '''const unsafe=c===race.player&&(!onlineCanPredict(c)||onlineUnsafePrediction(r,state.cars));
  if(unsafe)c.netUnsafeUntil=now+120;
  if(c===race.player&&!unsafe&&now>=(c.netUnsafeUntil||0)&&!onlineResumeUntil){'''),
 ('c.netPrediction?.ms??onlineTimeline.localPlay','c.netPoseMs??c.netPrediction?.ms??onlineTimeline.localPlay'),
 ('c.netCorrection=first||teleport?{x:0,y:0,a:0}:Net.correction(visual,base);if(err>25)', '''c.netCorrection=first||teleport?{x:0,y:0,a:0}:Net.correction(visual,base);
   if(!first&&!teleport&&!c.done){Net.append(n.yawErrors??=[],Math.abs(c.netCorrection.a)*180/Math.PI);if(err>160){n.resyncs=(n.resyncs||0)+1;onlineTrace('localResync',{error:+err.toFixed(2),phase:r.p});c.netCorrection={x:0,y:0,a:0};}}
   if(err>25)'''),
 ('}else {if(c===race.player&&c.netPrediction){c.netSpecialCorrection=null;c.netSpecialTarget=null;}c.netPrediction=null;c.netCorrection=null;}', '''}else {if(c===race.player&&c.netPrediction){c.netSpecialCorrection=null;c.netSpecialTarget=c.netPoseMs??null;}c.netPrediction=null;c.netCorrection=null;}
  if(c===race.player&&wasPredicted!==!!c.netPrediction)n.predictionSwitches=(n.predictionSwitches||0)+1;'''),
 ('if(c===race.player&&stale){onlineNetStats.staleFrames++;', 'if(c===race.player&&stale&&!c.done){onlineNetStats.staleFrames++;'),
 ('goal=limit;let remain=Math.max(0,Math.min(dt,.10,(goal-p.ms)/1000));','goal=Math.min(limit,Math.max(p.ms,(localTarget??p.ms)));let remain=Math.max(0,Math.min(dt*1.25,.10,(goal-p.ms)/1000));'),
 ('c.a=p.a+correction.a;c.netRender=', 'c.a=p.a+correction.a;c.netPoseMs=p.ms;c.netRender='),
 ('const desired=race.player.netPrediction?(target===null?safeLocal:target+(safeLocal-target)*c.netNearWeight):target;', 'const shared=race.player.netPoseMs??safeLocal;const desired=target===null?shared:shared===null?target:target+(shared-target)*c.netNearWeight;'),
 ('const localPoseTarget=c.netSpecialTarget==null?target:target==null?c.netSpecialTarget:Net.followPlayback(c.netSpecialTarget,target,latest+75,dt);',''),
 ('const pose=Net.pose(c.netFrames,c===race.player?localPoseTarget:remoteTarget,100);','const localPoseTarget=Net.localHorizon(c.netPoseMs??c.netSpecialTarget,localTarget,latest,dt,special);const pose=Net.pose(c.netFrames,c===race.player?localPoseTarget:remoteTarget,100);'),
 ('const correction=c.netSpecialCorrection??=Net.correction(c,pose);if(special)Net.limitOffset(correction,52);c.netSpecialTarget=localPoseTarget;', '''const correction=c.netSpecialCorrection??=Net.correction(c,pose);if(Math.hypot(correction.x,correction.y)>160){onlineNetStats.resyncs=(onlineNetStats.resyncs||0)+1;onlineTrace('localResync',{error:Math.hypot(correction.x,correction.y),special});correction.x=correction.y=correction.a=0;}c.netSpecialTarget=localPoseTarget;c.netPoseMs=localPoseTarget;'''),
 ('if(v&&dt>0&&race.countdown<=0){const last=n.lastVisual;', 'if(v&&dt>0&&race.countdown<=0&&!race.player.done){const last=n.lastVisual;'),
 ('const rate=Math.hypot(v.x-last.x,v.y-last.y)/(dt*Math.abs(v.speed));','const yaw=Math.abs(angleDiff(v.a,last.a))*180/Math.PI/dt;Net.append(n.yawRates??=[],yaw);if(yaw>360)onlineTrace(\'visualYaw\',{degPerSec:+yaw.toFixed(1),phase:race.player.p,steer:onlineLocalInput().steer},150);const rate=Math.hypot(v.x-last.x,v.y-last.y)/(dt*Math.abs(v.speed));'),
 ('n.lastVisual={x:v.x,y:v.y,speed:v.speed,sr:race.player.shortcutRespawns};}', 'n.lastVisual={x:v.x,y:v.y,a:v.a,speed:v.speed,sr:race.player.shortcutRespawns};}else if(race.player?.done)n.lastVisual=null;'),
 ('const frames=race.netEnvironmentFrames??=[];frames.push({ms:state.tick*1000/60,environment:state.environment,marketEvents:state.marketEvents});', '''const frames=race.netEnvironmentFrames??=[];const previous=race.netEnvironmentLatest;
 const environment=state.environment&&previous?{...state.environment,log:state.environment.log??previous.log,logDropped:state.environment.logDropped??previous.logDropped,contactsByKind:state.environment.contactsByKind??previous.contactsByKind,contactSeconds:state.environment.contactSeconds??previous.contactSeconds}:state.environment;
 frames.push({ms:state.tick*1000/60,environment,marketEvents:state.marketEvents});'''),
 ('race.netEnvironmentLatest=state.environment;', 'race.netEnvironmentLatest=environment;'),
 ('const targetX=pocketCamera?pocketCamera.x:gridLocked?elimGridCamera.x:groupTarget?groupTarget.x:player?player.x+Math.cos(player.a)*look:WORLD_W/2;\n const targetY=pocketCamera?pocketCamera.y:gridLocked?elimGridCamera.y:groupTarget?groupTarget.y:player?player.y+Math.sin(player.a)*look:WORLD_H/2;', '''let lookX=player?Math.cos(player.a)*look:0,lookY=player?Math.sin(player.a)*look:0;
 if(race?.mode==='online'&&player){const offset=race.netCameraLook??={x:lookX,y:lookY};const alpha=physicalPlayer.netCameraRecovery?1:1-Math.exp(-Math.min(.10,renderDelta)*12);offset.x+=(lookX-offset.x)*alpha;offset.y+=(lookY-offset.y)*alpha;lookX=offset.x;lookY=offset.y;}
 const targetX=pocketCamera?pocketCamera.x:gridLocked?elimGridCamera.x:groupTarget?groupTarget.x:player?player.x+lookX:WORLD_W/2;
 const targetY=pocketCamera?pocketCamera.y:gridLocked?elimGridCamera.y:groupTarget?groupTarget.y:player?player.y+lookY:WORLD_H/2;'''),
 ('race.netEnvironmentFrames=[];for(const c of race.cars)', 'race.netEnvironmentFrames=[];race.netEnvironmentLatest=null;for(const c of race.cars)'),
 ('c.netX=undefined;c.netSpecialTarget=null;c.netRemoteTarget=null;', 'c.netX=undefined;c.netSpecialTarget=null;c.netRemoteTarget=null;c.netPoseMs=null;c.netUnsafeUntil=0;')])
 # Actual exact candidate's status string is updated in previous workflow.
 p=root/'js/06-game-legacy.js';s=p.read_text().replace('richiesto R22E-A.','richiesto R22E-B.');p.write_text(s)
elif mode=='server':
 edit('server.js',[
 ("networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-A'", "networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-B'"),
 ("type:'hello',release:RELEASE,gameplayRevision:'R22E-A'", "type:'hello',release:RELEASE,gameplayRevision:'R22E-B'"),
 (' function broadcastSnapshot(r,state){\n  const data=', ''' function broadcastSnapshot(r,state){
  state=compactRaceDiagnostics(state,r.metrics.snapshots);
  const data='''),
 ('function createService({factory=', '''// Gameplay state stays at 20 Hz. Bulky historical diagnostic arrays and the
// full metrics report are refreshed every second and at finish, not every tick.
function compactRaceDiagnostics(state,index){
 if(index%20===1||state.finished)return state;
 const out={...state};
 if(state.environment){const {log,contactsByKind,contactSeconds,...live}=state.environment;out.environment=live;}
 if(state.server)out.server={debtMs:state.server.debtMs};
 return out;
}
function createService({factory='''),
 ('module.exports={createService,RELEASE,PROTOCOL};','module.exports={createService,RELEASE,PROTOCOL,compactRaceDiagnostics};')])
 edit('engine/js/06-game-legacy.js',[
 (' const requested=human?!!ctl.brake:c.reverseRecovery>0;', ''' // In online racing CPU throttle decisions must survive the reverse-only adapter.
 // Coasting is not reverse; humans retain identical automatic throttle controls.
 if(race.mode==='online'&&!human&&!(c.reverseRecovery>0))return {...ctl,gas:!!ctl.gas&&!ctl.brake,brake:false,reverseActive:false,reverseDenied:false};
 const requested=human?!!ctl.brake:c.reverseRecovery>0;'''),
 ("if(race?.mode==='online')return circuitId!=='desk-drift'||DR.clawCompatible(a,b);", "if(race?.mode==='online'&&circuitId==='desk-drift')return DR.clawCompatible(a,b)&&Math.abs(collisionSurface(a)-collisionSurface(b))<12;")])
 edit('engine/js/16b-desk-drift-rules.js',[
 ('  const narrow=c.onBridge||c.deskTry;const brake=', '''  if(race.mode==='online'){
   if(garage&&c.deskTry&&approach){const u=along(c),alignment=Math.abs(K.angleDiff(c.a,axis));if(u<.25)desired=Math.min(desired,alignment>.22?125:180);}
   if(garage&&c.onBridge){const u=along(c),side=Math.abs((c.x-P.x)*(-fy)+(c.y-P.y)*fx);if(u<.30||side>22||Math.abs(d)>.22)desired=Math.min(desired,side>32||Math.abs(d)>.36?115:175);}
   if(!c.onBridge&&!c.deskTry&&near.distance>65)desired=Math.min(desired,Math.abs(d)>.55?100:155);
  }
  const narrow=c.onBridge||c.deskTry;const brake=''')])
 p=root/'engine/manifest.json';data=json.loads(p.read_text());
 for name in ['06-game-legacy.js','16b-desk-drift-rules.js']:
  data['modules'][name]=hashlib.sha256((root/'engine/js'/name).read_bytes()).hexdigest()
 p.write_text(json.dumps(data,indent=2)+'\n')
else: raise ValueError(mode)
R22EB_PATCH
cat > "$RUNNER_TEMP/ttr-r22eb-client-test.cjs" <<'R22EB_TEST'
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{test}=require('node:test');
const root=process.env.TTR_CLIENT||'_candidate',src=fs.readFileSync(path.join(root,'js/06-game-legacy.js'),'utf8'),ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'js/21-online-netcode.js'),'utf8'),ctx);const N=ctx.window.TTROnlineNet;
const angle=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
test('yaw extrapolates smoothly, wraps and stays bounded',()=>{let f=[{ms:0,x:0,y:0,a:3.10,s:200},{ms:50,x:-10,y:0,a:-3.083185307179586,s:200}];const p=N.pose(f,75);assert(Math.abs(angle(p.a,f[1].a)-.05)<1e-8);const q=N.pose(f,1000);assert(Math.abs(angle(q.a,f[1].a))<=.201);f[1].a=0;assert(Math.abs(angle(N.pose(f,1000).a,f[1].a))<=.501);});
test('special transitions and severe packet gaps do not rewind local time',()=>{let p=1100;for(let i=0;i<60;i++){let latest=1000+Math.floor(i/3)*50;let target=latest+65;const q=N.localHorizon(p,target,latest,1/60,i<25);assert(q>=p);p=q;}const q=N.localHorizon(p,3000,2950,1/60);assert(q>=p&&q<=3050&&q>=2900);});
test('large correction converges without ordinary snap, angular error uses shortest arc',()=>{const p={x:100,y:0,a:2*Math.PI+.4};N.decay(p,1/60,52);assert(p.x<100&&p.x>90);assert(p.a>0&&p.a<.4);for(let i=0;i<120;i++)N.decay(p,1/60,52);assert(p.x<.05&&Math.abs(p.a)<.001);});
test('controls refresh on signature change even inside periodic interval',()=>{const code=src.slice(src.indexOf('function onlineGuestSendInput('),src.indexOf('function onlineApplySnapshot('));let sent=[];const s={onlineResumeUntil:0,race:{mode:'online'},onlineSession:{allLoaded:true,host:false},onlineSocket:{readyState:1,bufferedAmount:0},WebSocket:{OPEN:1},performance:{now:()=>101},onlineLocalInput:()=>({steer:-1,gas:true,brake:false}),onlineLastInputSignature:'1|1|0',onlineLastSend:100,TTR_NET:{inputIntervalMs:50},onlineInputSeq:0,onlineInputHistory:[],onlineNetStats:{inputs:0},onlineSend:d=>sent.push(d)};vm.createContext(s);vm.runInContext(code,s);s.onlineGuestSendInput(false);assert.equal(sent.length,1);assert.equal(sent[0].steer,-1);s.onlineGuestSendInput(false);assert.equal(sent.length,1);});
test('sparse environmental diagnostic log preserved without overwriting live positions',()=>{const code=src.slice(src.indexOf('function onlineQueueEnvironment('),src.indexOf('function onlineRenderEnvironment('));const s={race:{}};vm.createContext(s);vm.runInContext(code,s);s.onlineQueueEnvironment({tick:1,environment:{e:1,log:[{seq:1}],m:[[0,1,1,0]],logDropped:0}});s.onlineQueueEnvironment({tick:4,environment:{e:1.05,m:[[0,2,2,0]]}});assert.equal(s.race.netEnvironmentLatest.log[0].seq,1);assert.equal(s.race.netEnvironmentLatest.m[0][1],2);assert.equal(s.race.netEnvironmentFrames.length,2);});
R22EB_TEST
TTR_CLIENT=_candidate node --test "$RUNNER_TEMP/ttr-r22eb-client-test.cjs"
TTR_CLIENT=_candidate node --test "$RUNNER_TEMP/ttr-r22e-client-test.cjs"
python3 - client _candidate <<'R22EC_PATCH'
from pathlib import Path
import sys,json,hashlib
mode,root=sys.argv[1:];root=Path(root)
def edit(file,pairs):
 p=root/file;s=p.read_text()
 for a,b in pairs:
  assert s.count(a)==1,(file,a[:120],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)
# Lossless per-object market delta. Full frames and ordinary tracks keep exact schema.
wire='js/snapshot-wire.js' if mode=='client' else 'snapshot-wire.js'
edit(wire,[('function build(before,after){','''function marketPatch(before,after){
 if(!Array.isArray(before)||!Array.isArray(after)||before.length!==after.length||before.length>64)return null;
 const rows=[];for(let i=0;i<after.length;i++){if(!obj(before[i])||!obj(after[i])||typeof after[i].id!=='string'||before[i].id!==after[i].id)return null;const [s,d]=patch(before[i],after[i]);if(Object.keys(s).length||d.length)rows.push([i,s,d]);}return rows;
 }
 function build(before,after){'''),('return {type:\'snapshot_delta\',base:before.tick,tick:after.tick,set,del,cars};','''const out={type:'snapshot_delta',base:before.tick,tick:after.tick,set,del,cars};
 if(own(set,'marketEvents')){const rows=marketPatch(before.marketEvents,after.marketEvents);if(rows&&JSON.stringify(rows).length<JSON.stringify(set.marketEvents).length){delete set.marketEvents;out.market=rows;}}
 return out;'''),('return out;}catch{return null;}}','''if(own(d,'market')){if(!Array.isArray(before.marketEvents)||!Array.isArray(d.market)||d.market.length>before.marketEvents.length||own(d.set,'marketEvents')||d.del.includes('marketEvents'))return null;out.marketEvents=before.marketEvents.slice();const used=new Set();for(const row of d.market){if(!Array.isArray(row)||row.length!==3)return null;const [i,set,del]=row;if(!Number.isInteger(i)||i<0||i>=out.marketEvents.length||used.has(i))return null;const next=applyPatch(before.marketEvents[i],set,del);if(next.id!==before.marketEvents[i].id)return null;used.add(i);out.marketEvents[i]=next;}}
 return out;}catch{return null;}}''')])
if mode=='client':
 edit('js/21-online-netcode.js',[
 ('limit=latest+(debt>250?110:220),target=Math.min(limit,latest+Math.max(0,now-t.lastAt)+clamp((rtt??90)/2,0,65));','limit=latest+(debt>250?75:100),target=Math.min(limit,now-t.offset+clamp((rtt??90)/2,0,35));'),
 ('const limit=latest+(special?35:100),desired=Math.min(target-(special?55:20),limit);','''// One horizon for ordinary driving and supported decks. Never pause merely
 const limit=latest+100,desired=Math.min(target-20,limit);'''),
 ('const latest=tick*1000/60,cap=debt>250?55:near?85:130;','const latest=tick*1000/60,cap=debt>250?55:100;'),
 ('Math.max(clamp((rtt??90)/2,0,65),Number.isFinite(previousMs)?previousMs-latest:0)','Math.max(clamp((rtt??90)/2,0,25),Number.isFinite(previousMs)?previousMs-latest:0)'),
 ('function pose(frames,target,maxExtra=100){','function pose(frames,target,maxExtra=100,local=false){'),
 ('const dt=clamp((target-l.ms)/1000,0,Math.min(maxExtra,special?35:100)/1000);','''const discontinuous=l.visual&&(l.visual.tableFalling>0||l.visual.bridgeFalling>0||l.visual.boxTransit>0||l.visual.gardenFallLatched);const dt=clamp((target-l.ms)/1000,0,Math.min(maxExtra,discontinuous||special&&!local?35:100)/1000);'''),
 ('function rebase(frames,sample,target,oldCorrection){if(!frames.length||target===null)return null;const before=pose(frames.slice(),target),after=pose([...frames,sample],target);','function rebase(frames,sample,target,oldCorrection,local=false){if(!frames.length||target===null)return null;const before=pose(frames.slice(),target,100,local),after=pose([...frames,sample],target,100,local);'),
 ('const yawRate=clamp(2+Math.abs(c.a)*5,2,7);','const yawRate=clamp(1.5+Math.abs(c.a)*3,1.5,4);'),
 ('const target=clamp(95+Math.max(3*t.jitter,quantile(t.lateness,.95)||0,quantile(t.gapExcess,.98)||0),105,280);','const target=clamp(85+Math.max(3*t.jitter,quantile(t.lateness,.95)||0,quantile(t.gapExcess,.98)||0),95,280);')])
 edit('js/06-game-legacy.js',[
 ("d.gameplayRevision==='R22E-B'","d.gameplayRevision==='R22E-C'"),
 ("wireRevision:'R22E-B'","wireRevision:'R22E-C',renderLocalHolds:n.renderLocalHolds||0,inputBackpressure:n.inputBackpressure||0"),
 ('if(onlineSocket.bufferedAmount>16000)return;','if(onlineSocket.bufferedAmount>4096){onlineNetStats.inputBackpressure=(onlineNetStats.inputBackpressure||0)+1;return;}'),
 ('c.netSpecialTarget??null,c.netSpecialCorrection);','c.netSpecialTarget??null,c.netSpecialCorrection,true);'),
 ('limit=latest+(debt>250?75:125),goal=Math.min(limit,Math.max(p.ms,(localTarget??p.ms)));','limit=latest+(debt>250?75:100),goal=Math.min(limit,Net.localHorizon(p.ms,localTarget,latest,dt));'),
 ('const pose=Net.pose(c.netFrames,c===race.player?localPoseTarget:remoteTarget,100);','const pose=Net.pose(c.netFrames,c===race.player?localPoseTarget:remoteTarget,100,c===race.player);'),
 ('if(dt>0)onlineHold(\'local\',c.netSpecialTarget!=null&&localPoseTarget<=c.netSpecialTarget+1e-6,{special:true,debtMs:debt});const correction=c.netSpecialCorrection??=Net.correction(c,pose);','''if(dt>0){const held=c.netSpecialTarget!=null&&localPoseTarget<=c.netSpecialTarget+1e-6;onlineHold('local',held,{special:true,debtMs:debt});if(held&&!c.done&&race.countdown<=0)onlineNetStats.renderLocalHolds=(onlineNetStats.renderLocalHolds||0)+1;}const previousPose=Net.pose(c.netFrames,c.netSpecialTarget??c.netPoseMs??localPoseTarget,100,true)||pose;const correction=c.netSpecialCorrection??=Net.correction(c,previousPose);'''),
 ('if(c===race.player&&c.netPrediction){c.netSpecialCorrection=null;c.netSpecialTarget=c.netPoseMs??null;}','if(c===race.player&&c.netPrediction){c.netSpecialTarget=c.netPoseMs??null;const handoff=Net.pose(frames,c.netSpecialTarget,100,true);c.netSpecialCorrection=handoff?Net.correction(visual,handoff):null;}'),
 ('if(unsafe)c.netUnsafeUntil=now+120;','if(unsafe)c.netUnsafeUntil=now+180;')])
 p=root/'js/06-game-legacy.js';s=p.read_text().replace('richiesto R22E-B.','richiesto R22E-C.');p.write_text(s)
elif mode=='server':
 edit('server.js',[("networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-B'","networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-C'"),("type:'hello',release:RELEASE,gameplayRevision:'R22E-B'","type:'hello',release:RELEASE,gameplayRevision:'R22E-C'")])
 edit('engine/js/17b-bagno-sprint-rules.js',[
 ("p>D.brush.start-(race.mode==='online'?.035:.045)","p>D.brush.start-(race.mode==='online'?.065:.045)"),
 ("race.mode==='online'?(q.u+.20)/.16:(q.u+.28)/.21","race.mode==='online'?(q.u+.33)/.24:(q.u+.28)/.21"),
 ("  const d=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a),steer=",'''  if(race.mode==='online'&&brushApproach){const z=D.brushContact(c);if(z.u<.93){const span=K.clamp(80+speed*.20,80,130),u=K.clamp(z.u+span/D.brush.length,-.10,1.04);const w0=K.clamp((z.u+.30)/.18,0,1),w=w0*w0*(3-2*w0);target={x:target.x+(D.brush.P.x+(D.brush.Q.x-D.brush.P.x)*u-target.x)*w,y:target.y+(D.brush.P.y+(D.brush.Q.y-D.brush.P.y)*u-target.y)*w};}}
  const d=K.angleDiff(Math.atan2(target.y-c.y,target.x-c.x),c.a),steer='''),
 ("  if(hard&&!(c.aiRecoveryUntil>race.time)&&!(c.respawnGrace>0))desired=Math.min(cap,desired*hardPaceGain+(brushApproach?3:4));",'''  if(hard&&!(c.aiRecoveryUntil>race.time)&&!(c.respawnGrace>0))desired=Math.min(cap,desired*hardPaceGain+(brushApproach?3:4));
  // Online CPU only: enter centred, coast earlier and never use hard pace gain to cancel the safe cap.
  if(race.mode==='online'&&brushApproach){const z=D.brushContact(c),heading=Math.abs(K.angleDiff(c.a,brushAxis)),off=Math.abs(z.side);const safe=off>38||heading>.45?125:off>20||heading>.22?165:205;desired=Math.min(desired,safe,c.bathRejoinUntil>race.time?150:Infinity);}
  if(race.mode==='online'&&(c.onBridge||c.deskTry)){const z=D.shortcutNearest(c);desired=Math.min(desired,Math.abs(d)>.28||z.distance>28?145:205);}
''')])
 edit('engine/js/06-game-legacy.js',[("if(reason==='bath-toothbrush-fall'&&c!==race.player){c.bathRejoinUntil=race.time+5;c.aiPassUntil=0;c.aiPassCooldown=race.time+5;c.reverseRecovery=0;}",'''if(reason==='bath-toothbrush-fall'&&(race.mode==='online'?!onlineSession?.members[c.id]:c!==race.player)){c.bathRejoinUntil=race.time+7;c.aiPassUntil=0;c.aiPassCooldown=race.time+7;c.reverseRecovery=0;
   if(race.mode==='online'){const safe=c.routePinch?.safe||c.offtrackEntry||c.lastValidPosition;const earlier=safe&&(c.bathSafeHistory||[]).slice().reverse().find(q=>q.laps===c.lapsCompleted&&K.forwardProgress(q.p,safe.p)>=.018&&K.forwardProgress(q.p,safe.p)<=.065&&q.p<D.brush.start-.008&&!D.wet(q));if(earlier){c.routePinch={phase:earlier.p,safe:{...earlier,flags:earlier.flags.slice()}};c.offtrackEntry=null;}c.deskTry=false;c.bathChoicePending=false;}}
''')])
 edit('engine/js/06-game-legacy.js',[
 ("const result=ttrRaceSafety.recoverCar(c,reason);if(isGarden()", """const result=ttrRaceSafety.recoverCar(c,reason);
 if(race.mode==='online'&&!onlineSession?.members[c.id]){
  const visit=(race.elim?.round||0)+':'+c.lapsCompleted;
  if(isGarage()&&(reason==='garage-bridge-fall'||reason==='garage-route-cut'&&Math.abs(c.p-D.entry)<.065)){c.deskTry=false;c.deskChoiceVisit=visit;c.deskRetryUntil=race.time+8;c.aiPassUntil=0;c.aiPassCooldown=race.time+5;}
  if(isBreakfast()&&(reason==='bridge-cut'||reason==='junction-cut')){c.tryShortcut=false;c.shortcutDecisionLap=visit;c.aiRecoveryUntil=race.time+1.5;c.aiPassUntil=0;}
 }
 if(isGarden()"""),
 ("function inputForBase(c){const ctl=ttrRaceDrivers.inputFor(c);if(c===race.player", """function inputForBase(c){const ctl=ttrRaceDrivers.inputFor(c);
 // The mandatory narrow toothbrush already has its own hazard-aware driver.
 // Do not let the generic off-axis surface detour replace that safe trajectory.
 if(race.mode==='online'&&isBath()&&!onlineSession?.members[c.id]&&!c.onBridge){const p=c.routeStableP??c.p;if(p>D.brush.start-.065&&p<D.brush.end+.004)return ctl;}
 if(c===race.player""")])
 edit('engine/js/30b-season-rules.js',[("  if(d.id==='laundry-slide'&&c.laundryWet>0)",'''  if(race.mode==='online'&&playroom&&taking){const b=s.near(c);cap=Math.min(cap,c.profile.max*(b.distance>30||Math.abs(err)>.30?.58:b.t<.25||b.t>.78?.70:.84));}
  if(d.id==='laundry-slide'&&c.laundryWet>0)''')])
 # Actual manifest hashes must match the modified modules.
 p=root/'engine/manifest.json';data=json.loads(p.read_text());
 for name in ['06-game-legacy.js','17b-bagno-sprint-rules.js','30b-season-rules.js']:data['modules'][name]=hashlib.sha256((root/'engine/js'/name).read_bytes()).hexdigest()
 p.write_text(json.dumps(data,indent=2)+'\n')
else:raise ValueError(mode)
R22EC_PATCH
cat > "$RUNNER_TEMP/ttr-r22ec-client-test.cjs" <<'R22EC_TEST'
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),{test}=require('node:test');
const root=process.env.TTR_CLIENT||'_candidate',ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'js/21-online-netcode.js'),'utf8'),ctx);const N=ctx.window.TTROnlineNet;
const W=require(path.resolve(root,'js/snapshot-wire.js'));
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,`${x} != ${y}`);
test('supported local deck advances between 50ms snapshots, fall remains bounded',()=>{const f=[{ms:0,x:0,y:0,a:0,s:250,visual:{onBridge:true}},{ms:50,x:12.5,y:0,a:0,s:250,visual:{onBridge:true}}];near(N.pose(f,90,100,true).x,22.5);near(N.pose(f,105,100,true).x,26.25);near(N.pose(f,105).x,21.25);f[1].visual.tableFalling=1;near(N.pose(f,105,100,true).x,21.25);});
test('single local horizon survives 30/60/100/150ms RTT, jitter and special transitions',()=>{for(const rtt of [30,60,100,150]){const t=N.timeline(),pending=[];let tick=0,p=null,stops=0,samples=0;for(let i=0;i<720;i++){const now=i*1000/60;while(tick*1000/60<=now){pending.push({tick,at:tick*1000/60+rtt/2+(tick%15===0?17:0)+(tick>=240&&tick<252?80:0)});tick+=3;}while(pending[0]?.at<=now){N.observe(t,pending.shift().tick,now);}if(t.lastTick===null)continue;const local=N.localPlayback(t,now,rtt,1/60),latest=t.lastTick*1000/60,q=N.localHorizon(p,local,latest,1/60,i%60<30);if(p!==null){assert(q>=p);if(i>40&&q===p)stops++;}assert(q<=latest+100+1e-7);p=q;samples++;}assert(samples>650);assert(stops<20,`RTT ${rtt}: ${stops} held frames`);}});
test('local handoff rebase preserves the current pose before the next render step',()=>{const f=[{ms:0,x:0,y:0,a:0,s:250,visual:{onBridge:true}},{ms:50,x:12.5,y:0,a:0,s:250,visual:{onBridge:true}}],sample={ms:100,x:24,y:1,a:.1,s:240,visual:{onBridge:true}},t=100;const old={x:1,y:-1,a:.02};const p=N.pose(f,t,100,true);const c=N.rebase(f,sample,t,old,true),q=N.pose([...f,sample],t,100,true);near(p.x+old.x,q.x+c.x);near(p.y+old.y,q.y+c.y);near(p.a+old.a,q.a+c.a);});
test('market decoder keeps static fields, updates active and broken, rejects duplicate patch rows',()=>{const base={tick:1,trackId:'market-rush',cars:[{i:0}],marketEvents:Array.from({length:9},(_,i)=>({id:`event-${i}`,kind:'egg',x:200+i,y:400,offset:12,p:.3,period:20,start:5,age:1,active:true,broken:true}))};const next=JSON.parse(JSON.stringify(base));next.tick=4;next.marketEvents[1].age=1.05;next.marketEvents[2].active=false;const d=W.build(base,next);assert(d.market);assert.deepEqual(W.apply(base,d),next);assert.equal(base.marketEvents[2].active,true);assert.equal(W.apply(base,{...d,market:[d.market[0],d.market[0]]}),null);const dec=W.decoder();dec.decode({type:'snapshot',state:base});assert.deepEqual(dec.decode(d).state,next);});
R22EC_TEST
TTR_CLIENT=_candidate node --test "$RUNNER_TEMP/ttr-r22ec-client-test.cjs" "$RUNNER_TEMP/ttr-r22eb-client-test.cjs" "$RUNNER_TEMP/ttr-r22e-client-test.cjs"
for f in _candidate/js/*.js; do node --check "$f"; done
mv _candidate _site/lab-r22d
sha256sum --quiet -c "$RUNNER_TEMP/r22d-main-before.sha256"
find _site -path _site/lab-r22d -prune -o -type f -print0 | sort -z | xargs -0 sha256sum > "$RUNNER_TEMP/r22d-main-after.sha256"
cmp "$RUNNER_TEMP/r22d-main-before.sha256" "$RUNNER_TEMP/r22d-main-after.sha256"
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-C-ALTARE-COLLAUDO'
echo 'MAIN invariato byte per byte; laboratorio R22E-C pronto.'
TTR_R23_STEP_27

printf '%s\n' 'Applica R22E-D solo a Garden, Playroom e regole Garage'
bash -e -o pipefail <<'TTR_R23_STEP_28'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R21A-COLLISION-GARAGE-MAIN'
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-C-ALTARE-COLLAUDO'
python3 - <<'R22ED_HASH'
from pathlib import Path
import hashlib,json,os
root=Path('_site')
hashes={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}
Path(os.environ['RUNNER_TEMP'],'r22ed-before.json').write_text(json.dumps(hashes))
R22ED_HASH
cat > "$RUNNER_TEMP/r22ed-patch.py" <<'R22ED_PATCH'
from pathlib import Path
import sys,hashlib,json,re,base64
mode=sys.argv[1]; root=Path(sys.argv[2])
def edit(path, pairs):
 p=root/path;s=p.read_text()
 for a,b in pairs:
  assert s.count(a)==1,(str(p),a[:110],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)
# Shared route change. Only abort a branch within the local, connected main road.
rule='engine/js/16b-desk-drift-rules.js' if mode=='server' else 'js/16b-desk-drift-rules.js'
edit(rule,[
 ('const gateCross=garage?prevU>=-.055', '''if(garage&&c.garageRejoinBlocked&&(u<-.035||Math.abs(signed(D.entry,p))>.055))c.garageRejoinBlocked=false;
  const gateCross=garage?!c.garageRejoinBlocked&&prevU>=-.055'''),
 ("if(c.bridgeOffSeconds>.18){c.shortcutFailed=(c.shortcutFailed||0)+1;logBridge(race,c,'fall');",'''if(c.bridgeOffSeconds>.18){
    // R22E-D: the Garage ramp shares the entry arm of the main road. A car that
    // leaves the narrow deck BEFORE the split may still be driving on that arm.
    // A validated return is not a completed shortcut and never jumps phase.
    if(garage&&!c.garageBridgeGate&&u>=0&&u<=.31&&physical>.02){
     const local=K.nearestTrackWindow(c,D.points,D.entry,.040),prior=K.nearestTrackWindow(old,D.points,D.entry,.040),progress=signed(D.entry,local.p),travel=signed(prior.p,local.p)*D.length;
     const forward=((c.x-old.x)*Math.cos(D.tangent(local.p))+(c.y-old.y)*Math.sin(D.tangent(local.p)))/physical;
     if(progress>=-.004&&progress<=.038&&local.distance<=D.laneHalf-12&&prior.distance<=D.laneHalf-8&&travel>=-physical*1.25&&travel<=physical*1.85+2&&forward>=-.25){
      c.onBridge=false;c.deskExitRamp=false;c.bridgeOffSeconds=0;c.offtrack=false;c.offtrackSeconds=0;c.routePinch=null;c.routeStableP=local.p;c.routeResolvedNear={...local,shortcut:false};c.routeDecision='garage-main-return';c.garageBridgeEntry=null;c.garageBridgeGate=false;c.garageBridgeTravel=0;c.garageRejoinBlocked=true;c.deskTry=false;c.deskRetryUntil=race.time+4;c.shortcutFailed=(c.shortcutFailed||0)+1;logBridge(race,c,'return-main');return true;
     }
    }
    c.shortcutFailed=(c.shortcutFailed||0)+1;logBridge(race,c,'fall');''')])
if mode!='server':
 edit('js/27e-garden-visuals.js',[
 ('function branchApproach(s){strip(b,s,0,1,t=>s.halfAt(t),()=>0,\'#b8a481\',\'#6d6850\',\'#6d6850\');}', '''function branchApproach(s){
 // Isolate the branch artwork before erasing the main road footprint. Do not
 // erase the real road/curbs or change the underlying route/height geometry.
 const samples=Array.from({length:161},(_,i)=>s.point(i/160)),pad=(s.maxHalf||s.half)+8;
 const left=Math.floor(Math.min(...samples.map(q=>q.x))-pad),top=Math.floor(Math.min(...samples.map(q=>q.y))-pad);
 const right=Math.ceil(Math.max(...samples.map(q=>q.x))+pad),bottom=Math.ceil(Math.max(...samples.map(q=>q.y))+pad);
 const layer=document.createElement('canvas');layer.width=right-left;layer.height=bottom-top;
 const c=layer.getContext('2d');c.translate(-left,-top);
 strip(c,s,0,1,t=>s.halfAt(t),()=>0,'#b8a481','#6d6850','#6d6850');
 c.globalCompositeOperation='destination-out';stroke(c,G.main.s,'#000',G.half*2,true);
 b.drawImage(layer,left,top);layer.width=layer.height=1;
}'''),
 ("const bridgeAnchor=bridge.point(.18);\nif(!window.TTRCircuitVisuals?.drawSceneModel?.(b,'garden-bridge',bridgeAnchor.x,bridgeAnchor.y)){",'''// Rebuild the deck from the approved shared geometry: the baked model
// contains the old multi-board ramps and must not hide this correction.
{'''),
 (" // Plank joints are part of the continuous inclined timber surface.\n for(let t=start+.018;t<end;t+=.028)stroke(b,[onBranch(bridge,t,-bridge.halfAt(t)+2,bridgeHeight(t)),onBranch(bridge,t,bridge.halfAt(t)-2,bridgeHeight(t))],'#805d3c',1.8);",''' // Two boards per ramp: exactly one transverse joint, at the midpoint.
 const joint=(start+end)/2;stroke(b,[onBranch(bridge,joint,-bridge.halfAt(joint)+2,bridgeHeight(joint)),onBranch(bridge,joint,bridge.halfAt(joint)-2,bridgeHeight(joint))],'#805d3c',2.2);''')])
 edit('js/30c-season-visuals.js',[
 ("const url='assets/season1/'+f+'?v=r20q2true3d';", "const url='assets/season1/'+(id==='playroom-panic'&&f==='toy-stack.png'?'toy-stack-r22ed.png?v=r22ed1':f+'?v=r20q2true3d');"),
 ("function render(id,g,b)",'''// World-space castle: the roof stays the approved model, projected upwards.
// Ground shadow and posts are anchored to the existing tunnel collision geometry.
function drawPlayroomTunnel(T,g,b,img){
 const s=T.shortcuts.find(q=>q.tunnel);if(!s||!img?.naturalWidth)return false;
 const [x,y]=s.tunnelCenter,a=s.tunnelAngle,cs=Math.cos(a),sn=Math.sin(a),lift=s.clearance*.364,thickness=9;
 const point=(u,v,z=0)=>({x:x+u*cs-v*sn,y:y+u*sn+v*cs-z});
 const face=(c,pts,color,edge=null)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.6;c.stroke();}};
 const box=(cx,cy,r,angle)=>{const u=Math.cos(angle),v=Math.sin(angle);return [[-r,-r],[r,-r],[r,r],[-r,r]].map(([i,j])=>({x:cx+i*u-j*v,y:cy+i*v+j*u}));};
 const shade=(p,z)=>p.map(q=>({x:q.x,y:q.y-z}));
 const corners=[point(-s.tunnelLength/2-9,-s.halfWidth-23),point(s.tunnelLength/2+9,-s.halfWidth-23),point(s.tunnelLength/2+9,s.halfWidth+23),point(-s.tunnelLength/2-9,s.halfWidth+23)];
 g.save();face(g,corners.map(q=>({x:q.x+6,y:q.y+12})),'rgba(48,35,28,.26)');g.restore();
 b.save();const posts=T.props.filter(o=>o.colliderOnly&&o.id.startsWith('tunnel-post-')).sort((p,q)=>p.y-q.y);
 for(const o of posts){const base=box(o.x,o.y,o.r,o.a||a),top=shade(base,lift);for(let i=0;i<4;i++){const j=(i+1)%4;face(b,[base[i],base[j],top[j],top[i]],i%2?'#a8784b':'#785136','#68452e');}face(b,top,'#d7ad71','#8c633d');}
 const lower=shade(corners,lift),upper=shade(corners,lift+thickness);
 for(let i=0;i<4;i++){const j=(i+1)%4;face(b,[lower[i],lower[j],upper[j],upper[i]],i%2?'#7d5036':'#a16a42','#61452e');}
 // The existing deck image is transparent outside the castle. Draw at the
 // projected roof height, after ground cars; no driveable upper layer is added.
 b.drawImage(img,0,-lift-thickness,T.world.w,T.world.h);b.restore();return true;
}
function render(id,g,b)'''),
 ("if(e?.images.deck?.naturalWidth)b.drawImage(e.images.deck,0,0,T.world.w,T.world.h);", "if(e?.images.deck?.naturalWidth){if(id!=='playroom-panic'||!drawPlayroomTunnel(T,g,b,e.images.deck))b.drawImage(e.images.deck,0,0,T.world.w,T.world.h);}"),
 ("g.translate(o.x,o.y-(o.bounceBody?",'''// Upright 3D ring stack: its rendered Z axis must never rotate in the
// screen plane with the ground yaw. Align the base footprint to the collider.
if(id==='playroom-panic'&&o.kind==='toy-stack'){
 const scale=size/384;g.translate(o.x,o.y);g.fillStyle='rgba(36,38,33,.24)';g.beginPath();g.ellipse(4*scale,10*scale,106*scale,57*scale,0,0,Math.PI*2);g.fill();g.drawImage(img,-192*scale,-226*scale,size,size);g.restore();return;
}g.translate(o.x,o.y-(o.bounceBody?''')])
# Retain the model, remove only the detached baked shadow. Decode the
# known RGBA PNG with the standard library, no extra CI dependency.
 src=root/'assets/season1/toy-stack.png'
 if src.exists():
  import struct,zlib
  raw=src.read_bytes();assert hashlib.sha256(raw).hexdigest()=='a7264945507f32a27fe87b340f350adb6a4f99c7e8ee1a309659da8ab53c8ef5'
  pos=8;data=[];header=None
  while pos<len(raw):
   size=struct.unpack_from('>I',raw,pos)[0];kind=raw[pos+4:pos+8];payload=raw[pos+8:pos+8+size];pos+=size+12
   if kind==b'IHDR':header=payload
   if kind==b'IDAT':data.append(payload)
  w,h,depth,color,comp,filt,inter=struct.unpack('>IIBBBBB',header);assert (w,h,depth,color,comp,filt,inter)==(384,384,8,6,0,0,0)
  scan=zlib.decompress(b''.join(data));stride=w*4;prev=bytearray(stride);result=[];removed=0
  def paeth(a,b,c):
   p=a+b-c;pa,pb,pc=abs(p-a),abs(p-b),abs(p-c);return a if pa<=pb and pa<=pc else b if pb<=pc else c
  for y in range(h):
   offset=y*(stride+1);f=scan[offset];row=bytearray(scan[offset+1:offset+1+stride]);assert f<=4
   for x in range(stride):
    a=row[x-4] if x>=4 else 0;b=prev[x];c=prev[x-4] if x>=4 else 0
    row[x]=(row[x]+(0 if f==0 else a if f==1 else b if f==2 else (a+b)//2 if f==3 else paeth(a,b,c)))&255
   prev=row[:]
   if y>=240:
    for x in range(0,stride,4):
     if row[x:x+3]==bytes((28,37,42)) and row[x+3]:row[x:x+4]=bytes(4);removed+=1
   result.append(b'\0'+row)
  assert removed==7356,removed
  def chunk(kind,payload):return struct.pack('>I',len(payload))+kind+payload+struct.pack('>I',zlib.crc32(kind+payload)&0xffffffff)
  (root/'assets/season1/toy-stack-r22ed.png').write_bytes(raw[:8]+chunk(b'IHDR',header)+chunk(b'IDAT',zlib.compress(b''.join(result),9))+chunk(b'IEND',b''))
if mode=='server':
 edit('server.js',[("networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-C'","networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-D'"),("type:'hello',release:RELEASE,gameplayRevision:'R22E-C'","type:'hello',release:RELEASE,gameplayRevision:'R22E-D'")])
 p=root/'engine/manifest.json';m=json.loads(p.read_text());n='16b-desk-drift-rules.js';m['modules'][n]=hashlib.sha256((root/'engine/js'/n).read_bytes()).hexdigest();p.write_text(json.dumps(m,indent=2)+'\n')
elif mode=='client':
 edit('js/06-game-legacy.js',[("d.gameplayRevision==='R22E-C'","d.gameplayRevision==='R22E-D'"),("wireRevision:'R22E-C'","wireRevision:'R22E-D'")]);p=root/'js/06-game-legacy.js';p.write_text(p.read_text().replace('richiesto R22E-C.','richiesto R22E-D.'))
R22ED_PATCH
python3 "$RUNNER_TEMP/r22ed-patch.py" main _site
python3 "$RUNNER_TEMP/r22ed-patch.py" client _site/lab-r22d
cat > "$RUNNER_TEMP/r22ed-visual-refine.py" <<'R22ED_REFINE'
from pathlib import Path
import sys
root=Path(sys.argv[1])
for file,start,end,old,new in [
 ("27e-garden-visuals.js","const rampRanges=","strip(b,bridge,plankStart,plankEnd","const rampRanges=[[G.bridgeRamp.start,plankStart],[plankEnd,G.bridgeRamp.end]];\nfor(const [start,end] of rampRanges){\n const entry=start<.5,low=onBranch(bridge,entry?start:end,0,0),high=onBranch(bridge,entry?end:start,0,bridgeHeight(entry?end:start));\n const finish=b.createLinearGradient(low.x,low.y,high.x,high.y);finish.addColorStop(0,'#ad8050');finish.addColorStop(.28,'#c79a65');finish.addColorStop(1,'#d7ad79');\n strip(b,bridge,start,end,bridge.halfAt,bridgeHeight,finish,'#725137','#694a32');\n // Two boards per ramp: exactly one transverse joint, at the midpoint.\n const joint=(start+end)/2;stroke(b,[onBranch(bridge,joint,-bridge.halfAt(joint)+2,bridgeHeight(joint)),onBranch(bridge,joint,bridge.halfAt(joint)-2,bridgeHeight(joint))],'#805d3c',2.2);\n for(const d of [-18,0,18]){const grain=Array.from({length:13},(_,i)=>{const t=start+(end-start)*(.12+.76*i/12);return onBranch(bridge,t,d+Math.sin(i*.65+d)*.9,bridgeHeight(t));});stroke(b,grain,'#805d3c66',1.1);}\n const foot=entry?start:end;stroke(b,[-1,1].map(side=>onBranch(bridge,foot,side*(bridge.halfAt(foot)-1),0)),'#8e653f',2);\n}\n","const rampRanges=[[G.bridgeRamp.start,plankStart],[plankEnd,G.bridgeRamp.end]];\n// Measure visible arc length: two ramp boards use the same projected pitch as\n// the central deck, not half of the full inclined surface.\nconst arc=(a,z)=>{let sum=0,q=onBranch(bridge,a,0,bridgeHeight(a));for(let i=1;i<=64;i++){const t=a+(z-a)*i/64,v=onBranch(bridge,t,0,bridgeHeight(t));sum+=Math.hypot(v.x-q.x,v.y-q.y);q=v;}return sum;};\nconst pitch=Math.min(arc(plankStart,plankEnd)/planks,...rampRanges.map(([a,z])=>arc(a,z)/2));\nfunction stepFrom(a,z,length){let lo=0,hi=1;for(let i=0;i<24;i++){let mid=(lo+hi)/2,t=a+(z-a)*mid;if(arc(a,t)<length)lo=mid;else hi=mid;}return a+(z-a)*(lo+hi)/2;}\nfor(const [start,end] of rampRanges){\n const entry=start<.5,join=entry?end:start,foot=entry?start:end;\n const mid=stepFrom(join,foot,pitch),toe=stepFrom(join,foot,2*pitch),a=Math.min(join,toe),z=Math.max(join,toe);\n // The remaining incline is a neutral approach, not a third timber board.\n strip(b,bridge,start,end,bridge.halfAt,bridgeHeight,'#cdb48c',null,'#bda681');\n strip(b,bridge,a,z,bridge.halfAt,bridgeHeight,'#936d42','#725137','#694a32');\n for(const [i,t,u] of [[0,Math.min(join,mid),Math.max(join,mid)],[1,Math.min(mid,toe),Math.max(mid,toe)]]){\n  const t1=t+(u-t)*.95,center=(t+t1)/2;\n  const corners=[onBranch(bridge,t,-bridge.halfAt(t)+2,bridgeHeight(t)),onBranch(bridge,t1,-bridge.halfAt(t1)+2,bridgeHeight(t1)),onBranch(bridge,t1,bridge.halfAt(t1)-2,bridgeHeight(t1)),onBranch(bridge,t,bridge.halfAt(t)-2,bridgeHeight(t))];\n  poly(b,corners.map(q=>[q.x,q.y]),['#c99a65','#d1a575'][i],'#806044',1);\n  for(const d of [-bridge.halfAt(center)+9,bridge.halfAt(center)-9]){const q=onBranch(bridge,center,d,bridgeHeight(center));ell(b,q.x,q.y,1.3,1.3,'#705a43');}\n }\n // One joint per ramp, with the same thin seam as the central deck.\n stroke(b,[onBranch(bridge,mid,-bridge.halfAt(mid)+2,bridgeHeight(mid)),onBranch(bridge,mid,bridge.halfAt(mid)-2,bridgeHeight(mid))],'#805d3c',1);\n}\n"),
 ("30c-season-visuals.js","function drawPlayroomTunnel(","function render(","function drawPlayroomTunnel(T,g,b,img){\n const s=T.shortcuts.find(q=>q.tunnel);if(!s||!img?.naturalWidth)return false;\n const [x,y]=s.tunnelCenter,a=s.tunnelAngle,cs=Math.cos(a),sn=Math.sin(a),lift=s.clearance*.364,thickness=9;\n const point=(u,v,z=0)=>({x:x+u*cs-v*sn,y:y+u*sn+v*cs-z});\n const face=(c,pts,color,edge=null)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=1.6;c.stroke();}};\n const box=(cx,cy,r,angle)=>{const u=Math.cos(angle),v=Math.sin(angle);return [[-r,-r],[r,-r],[r,r],[-r,r]].map(([i,j])=>({x:cx+i*u-j*v,y:cy+i*v+j*u}));};\n const shade=(p,z)=>p.map(q=>({x:q.x,y:q.y-z}));\n const corners=[point(-s.tunnelLength/2-9,-s.halfWidth-23),point(s.tunnelLength/2+9,-s.halfWidth-23),point(s.tunnelLength/2+9,s.halfWidth+23),point(-s.tunnelLength/2-9,s.halfWidth+23)];\n g.save();face(g,corners.map(q=>({x:q.x+6,y:q.y+12})),'rgba(48,35,28,.26)');g.restore();\n b.save();const posts=T.props.filter(o=>o.colliderOnly&&o.id.startsWith('tunnel-post-')).sort((p,q)=>p.y-q.y);\n for(const o of posts){const base=box(o.x,o.y,o.r,o.a||a),top=shade(base,lift);for(let i=0;i<4;i++){const j=(i+1)%4;face(b,[base[i],base[j],top[j],top[i]],i%2?'#a8784b':'#785136','#68452e');}face(b,top,'#d7ad71','#8c633d');}\n const lower=shade(corners,lift),upper=shade(corners,lift+thickness);\n for(let i=0;i<4;i++){const j=(i+1)%4;face(b,[lower[i],lower[j],upper[j],upper[i]],i%2?'#7d5036':'#a16a42','#61452e');}\n // The existing deck image is transparent outside the castle. Draw at the\n // projected roof height, after ground cars; no driveable upper layer is added.\n b.drawImage(img,0,-lift-thickness,T.world.w,T.world.h);b.restore();return true;\n}\n","function drawPlayroomTunnel(T,g,b,img){\n const s=T.shortcuts.find(q=>q.tunnel);if(!s)return false;\n const [x,y]=s.tunnelCenter,a=s.tunnelAngle,cs=Math.cos(a),sn=Math.sin(a),Z=1/Math.tan(70*Math.PI/180),clear=s.clearance;\n const point=(u,v,z=0)=>({x:x+u*cs-v*sn,y:y+u*sn+v*cs-z*Z});\n const face=(c,pts,color,edge='#694831',width=1.3)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}};\n const rect=(u0,u1,v0,v1,z)=>[point(u0,v0,z),point(u1,v0,z),point(u1,v1,z),point(u0,v1,z)];\n const box=(u0,u1,v0,v1,z0,z1,colors)=>{const lo=rect(u0,u1,v0,v1,z0),hi=rect(u0,u1,v0,v1,z1);for(let i=0;i<4;i++){const j=(i+1)%4,k=(i+2)%4,l=(i+3)%4;if(lo[i].y+lo[j].y>lo[k].y+lo[l].y)face(b,[lo[i],lo[j],hi[j],hi[i]],i%2?colors[1]:colors[2]);}face(b,hi,colors[0]);};\n const L=s.tunnelLength/2+9,W=s.halfWidth+23,roof=clear+22;\n // Same footprint and collider posts. The clearance is an actual Z dimension.\n g.save();face(g,rect(-L,L,-W,W,0).map(q=>({x:q.x+10,y:q.y+12})),'rgba(48,35,28,.23)',null);g.restore();\n b.save();const posts=T.props.filter(o=>o.colliderOnly&&o.id.startsWith('tunnel-post-')).sort((p,q)=>p.y-q.y);\n for(const o of posts){const dx=o.x-x,dy=o.y-y,u=dx*cs+dy*sn,v=-dx*sn+dy*cs;box(u-o.r,u+o.r,v-o.r,v+o.r,0,clear,['#d7ad71','#a8784b','#825438']);}\n // Wooden lintel and individually modeled planks, not a shifted raster roof.\n box(-L,L,-W,W,clear,roof,['#deb175','#a37243','#805334']);\n const n=8;for(let i=0;i<n;i++){const u=-L+3+(2*L-6)*i/n,u1=-L+3+(2*L-6)*(i+1)/n-1.6;box(u,u1,-s.halfWidth+4,s.halfWidth-4,roof,roof+4,[i%2?'#e7b961':'#eec477','#bd8b46','#a9793e']);}\n // Two rows of original colorful castle blocks. Each has a top and two side\n // faces, so its vertical volume remains visible from the fixed game camera.\n const palette=[['#4296d3','#266ba8','#1e4f80'],['#dc6550','#ac4034','#82352e'],['#e5bd4b','#b58a2d','#967020'],['#70ac72','#47834e','#355e39'],['#4296d3','#266ba8','#1e4f80'],['#dc6550','#ac4034','#82352e']];\n const blocks=[];for(const side of [-1,1]){for(let i=0;i<6;i++){const u=-L+6+(2*L-12)*i/6,u1=-L+6+(2*L-12)*(i+1)/6-5,v=side<0?-W+3:s.halfWidth+3,v1=side<0?-s.halfWidth-3:W-3;blocks.push({u,u1,v,v1,colors:palette[i],y:point((u+u1)/2,(v+v1)/2).y});}}\n blocks.sort((a,b)=>a.y-b.y);for(const q of blocks)box(q.u,q.u1,q.v,q.v1,roof,roof+38,q.colors);\n b.restore();return true;\n}\n")]:
 p=root/'js'/file;s=p.read_text();a=s.index(start);z=s.index(end,a);assert s[a:z]==old,(file,'R22E-D renderer differs');p.write_text(s[:a]+new+s[z:])
R22ED_REFINE
python3 "$RUNNER_TEMP/r22ed-visual-refine.py" _site
python3 "$RUNNER_TEMP/r22ed-visual-refine.py" _site/lab-r22d
cat > "$RUNNER_TEMP/r22ed-visual-v3.py" <<'R22ED_V3'
from pathlib import Path
import sys
root=Path(sys.argv[1])
for file,old,new in [
 ('27e-garden-visuals.js',"strip(b,bridge,.18,G.bridgeRamp.start,bridge.halfAt,()=>0,'#b8a481','#6d6850','#6d6850');\nstrip(b,bridge,G.bridgeRamp.end,.82,bridge.halfAt,()=>0,'#b8a481','#6d6850','#6d6850');",'// Ramp toes are part of the continuous deck ribbon below.'),
 ('27e-garden-visuals.js',"const rampRanges=[[G.bridgeRamp.start,plankStart],[plankEnd,G.bridgeRamp.end]];\n// Measure visible arc length: two ramp boards use the same projected pitch as\n// the central deck, not half of the full inclined surface.\nconst arc=(a,z)=>{let sum=0,q=onBranch(bridge,a,0,bridgeHeight(a));for(let i=1;i<=64;i++){const t=a+(z-a)*i/64,v=onBranch(bridge,t,0,bridgeHeight(t));sum+=Math.hypot(v.x-q.x,v.y-q.y);q=v;}return sum;};\nconst pitch=Math.min(arc(plankStart,plankEnd)/planks,...rampRanges.map(([a,z])=>arc(a,z)/2));\nfunction stepFrom(a,z,length){let lo=0,hi=1;for(let i=0;i<24;i++){let mid=(lo+hi)/2,t=a+(z-a)*mid;if(arc(a,t)<length)lo=mid;else hi=mid;}return a+(z-a)*(lo+hi)/2;}\nfor(const [start,end] of rampRanges){\n const entry=start<.5,join=entry?end:start,foot=entry?start:end;\n const mid=stepFrom(join,foot,pitch),toe=stepFrom(join,foot,2*pitch),a=Math.min(join,toe),z=Math.max(join,toe);\n // The remaining incline is a neutral approach, not a third timber board.\n strip(b,bridge,start,end,bridge.halfAt,bridgeHeight,'#cdb48c',null,'#bda681');\n strip(b,bridge,a,z,bridge.halfAt,bridgeHeight,'#936d42','#725137','#694a32');\n for(const [i,t,u] of [[0,Math.min(join,mid),Math.max(join,mid)],[1,Math.min(mid,toe),Math.max(mid,toe)]]){\n  const t1=t+(u-t)*.95,center=(t+t1)/2;\n  const corners=[onBranch(bridge,t,-bridge.halfAt(t)+2,bridgeHeight(t)),onBranch(bridge,t1,-bridge.halfAt(t1)+2,bridgeHeight(t1)),onBranch(bridge,t1,bridge.halfAt(t1)-2,bridgeHeight(t1)),onBranch(bridge,t,bridge.halfAt(t)-2,bridgeHeight(t))];\n  poly(b,corners.map(q=>[q.x,q.y]),['#c99a65','#d1a575'][i],'#806044',1);\n  for(const d of [-bridge.halfAt(center)+9,bridge.halfAt(center)-9]){const q=onBranch(bridge,center,d,bridgeHeight(center));ell(b,q.x,q.y,1.3,1.3,'#705a43');}\n }\n // One joint per ramp, with the same thin seam as the central deck.\n stroke(b,[onBranch(bridge,mid,-bridge.halfAt(mid)+2,bridgeHeight(mid)),onBranch(bridge,mid,bridge.halfAt(mid)-2,bridgeHeight(mid))],'#805d3c',1);\n}\nstrip(b,bridge,plankStart,plankEnd,bridge.halfAt,bridgeHeight,'#936d42','#57412d','#694a32');\nfor(let i=0;i<planks;i++){const t=plankStart+(plankEnd-plankStart)*i/planks,t1=plankStart+(plankEnd-plankStart)*(i+.95)/planks,mid=(t+t1)/2;\n const corners=[onBranch(bridge,t,-bridge.halfAt(t)+2,bridgeHeight(t)),onBranch(bridge,t1,-bridge.halfAt(t1)+2,bridgeHeight(t1)),onBranch(bridge,t1,bridge.halfAt(t1)-2,bridgeHeight(t1)),onBranch(bridge,t,bridge.halfAt(t)-2,bridgeHeight(t))];\n poly(b,corners.map(p=>[p.x,p.y]),['#c99a65','#d1a575','#c19360'][i%3],'#806044',1);for(const d of [-bridge.halfAt(mid)+9,bridge.halfAt(mid)-9]){const q=onBranch(bridge,mid,d,bridgeHeight(mid));ell(b,q.x,q.y,1.3,1.3,'#705a43');}}\n","const rampRanges=[[G.bridgeRamp.start,plankStart],[plankEnd,G.bridgeRamp.end]];\n// One continuous structural ribbon joins both ground approaches to the central deck.\n// The two small boards retain the v2 pitch. No separate outlined end caps.\nconst arc=(a,z)=>{let sum=0,q=onBranch(bridge,a,0,bridgeHeight(a));for(let i=1;i<=64;i++){const t=a+(z-a)*i/64,v=onBranch(bridge,t,0,bridgeHeight(t));sum+=Math.hypot(v.x-q.x,v.y-q.y);q=v;}return sum;};\nconst pitch=Math.min(arc(plankStart,plankEnd)/planks,...rampRanges.map(([a,z])=>arc(a,z)/2));\nfunction stepFrom(a,z,length){let lo=0,hi=1;for(let i=0;i<24;i++){let mid=(lo+hi)/2,t=a+(z-a)*mid;if(arc(a,t)<length)lo=mid;else hi=mid;}return a+(z-a)*(lo+hi)/2;}\nconst start=.18,end=.82;\nstrip(b,bridge,start,end,bridge.halfAt,bridgeHeight,'#bda17a',null,'#977854');\n// Contiguous panel geometry, sampled along the curved path; shared seams have\n// no uncovered gaps, no transverse outline around individual ramp sections.\nconst edge=(t,side,inset=0)=>onBranch(bridge,t,side*(bridge.halfAt(t)-inset),bridgeHeight(t));\nfunction panel(t,u,color){const n=Math.max(2,Math.ceil((u-t)*bridge.length/5));const left=[],right=[];for(let i=0;i<=n;i++){const q=t+(u-t)*i/n;left.push(edge(q,-1,2));right.push(edge(q,1,2));}poly(b,left.concat(right.reverse()).map(q=>[q.x,q.y]),color,null);}\nfunction seam(t,color='#806044',width=1){stroke(b,[edge(t,-1,2),edge(t,1,2)],color,width);}\nfunction board(t,u,i){panel(t,u,['#c99a65','#d1a575','#c19360'][i%3]);const mid=(t+u)/2;for(const d of [-bridge.halfAt(mid)+9,bridge.halfAt(mid)-9]){const q=onBranch(bridge,mid,d,bridgeHeight(mid));ell(b,q.x,q.y,1.3,1.3,'#705a43');}}\nfor(const [a,z] of rampRanges){const entry=a<.5,join=entry?z:a,foot=entry?a:z;const mid=stepFrom(join,foot,pitch),toe=stepFrom(join,foot,2*pitch);\n // The two boards meet each other and the deck at exactly shared edges.\n board(Math.min(join,mid),Math.max(join,mid),0);board(Math.min(mid,toe),Math.max(mid,toe),1);seam(mid,'#805d3c',1);seam(toe);\n}\nfor(let i=0;i<planks;i++){const t=plankStart+(plankEnd-plankStart)*i/planks,u=plankStart+(plankEnd-plankStart)*(i+1)/planks;board(t,u,i);seam(t);}\nseam(plankEnd);\n// Continuous perimeter on both sides, including the neutral incline and toes.\nfor(const side of [-1,1]){const line=Array.from({length:161},(_,i)=>edge(start+(end-start)*i/160,side));stroke(b,line,'#806044',1.8);}\n"),
 ('30c-season-visuals.js',"function drawPlayroomTunnel(T,g,b,img){\n const s=T.shortcuts.find(q=>q.tunnel);if(!s)return false;\n const [x,y]=s.tunnelCenter,a=s.tunnelAngle,cs=Math.cos(a),sn=Math.sin(a),Z=1/Math.tan(70*Math.PI/180),clear=s.clearance;\n const point=(u,v,z=0)=>({x:x+u*cs-v*sn,y:y+u*sn+v*cs-z*Z});\n const face=(c,pts,color,edge='#694831',width=1.3)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}};\n const rect=(u0,u1,v0,v1,z)=>[point(u0,v0,z),point(u1,v0,z),point(u1,v1,z),point(u0,v1,z)];\n const box=(u0,u1,v0,v1,z0,z1,colors)=>{const lo=rect(u0,u1,v0,v1,z0),hi=rect(u0,u1,v0,v1,z1);for(let i=0;i<4;i++){const j=(i+1)%4,k=(i+2)%4,l=(i+3)%4;if(lo[i].y+lo[j].y>lo[k].y+lo[l].y)face(b,[lo[i],lo[j],hi[j],hi[i]],i%2?colors[1]:colors[2]);}face(b,hi,colors[0]);};\n const L=s.tunnelLength/2+9,W=s.halfWidth+23,roof=clear+22;\n // Same footprint and collider posts. The clearance is an actual Z dimension.\n g.save();face(g,rect(-L,L,-W,W,0).map(q=>({x:q.x+10,y:q.y+12})),'rgba(48,35,28,.23)',null);g.restore();\n b.save();const posts=T.props.filter(o=>o.colliderOnly&&o.id.startsWith('tunnel-post-')).sort((p,q)=>p.y-q.y);\n for(const o of posts){const dx=o.x-x,dy=o.y-y,u=dx*cs+dy*sn,v=-dx*sn+dy*cs;box(u-o.r,u+o.r,v-o.r,v+o.r,0,clear,['#d7ad71','#a8784b','#825438']);}\n // Wooden lintel and individually modeled planks, not a shifted raster roof.\n box(-L,L,-W,W,clear,roof,['#deb175','#a37243','#805334']);\n const n=8;for(let i=0;i<n;i++){const u=-L+3+(2*L-6)*i/n,u1=-L+3+(2*L-6)*(i+1)/n-1.6;box(u,u1,-s.halfWidth+4,s.halfWidth-4,roof,roof+4,[i%2?'#e7b961':'#eec477','#bd8b46','#a9793e']);}\n // Two rows of original colorful castle blocks. Each has a top and two side\n // faces, so its vertical volume remains visible from the fixed game camera.\n const palette=[['#4296d3','#266ba8','#1e4f80'],['#dc6550','#ac4034','#82352e'],['#e5bd4b','#b58a2d','#967020'],['#70ac72','#47834e','#355e39'],['#4296d3','#266ba8','#1e4f80'],['#dc6550','#ac4034','#82352e']];\n const blocks=[];for(const side of [-1,1]){for(let i=0;i<6;i++){const u=-L+6+(2*L-12)*i/6,u1=-L+6+(2*L-12)*(i+1)/6-5,v=side<0?-W+3:s.halfWidth+3,v1=side<0?-s.halfWidth-3:W-3;blocks.push({u,u1,v,v1,colors:palette[i],y:point((u+u1)/2,(v+v1)/2).y});}}\n blocks.sort((a,b)=>a.y-b.y);for(const q of blocks)box(q.u,q.u1,q.v,q.v1,roof,roof+38,q.colors);\n b.restore();return true;\n}\n","function drawPlayroomTunnel(T,g,b,img){\n const s=T.shortcuts.find(q=>q.tunnel);if(!s)return false;\n const [x,y]=s.tunnelCenter,a=s.tunnelAngle,cs=Math.cos(a),sn=Math.sin(a),Z=1/Math.tan(70*Math.PI/180),clear=s.clearance;\n const point=(u,v,z=0)=>({x:x+u*cs-v*sn,y:y+u*sn+v*cs-z*Z});\n const face=(c,pts,color,edge='#694831',width=1.3)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}};\n const rect=(u0,u1,v0,v1,z)=>[point(u0,v0,z),point(u1,v0,z),point(u1,v1,z),point(u0,v1,z)];\n const box=(u0,u1,v0,v1,z0,z1,colors)=>{const lo=rect(u0,u1,v0,v1,z0),hi=rect(u0,u1,v0,v1,z1);for(let i=0;i<4;i++){const j=(i+1)%4,k=(i+2)%4,l=(i+3)%4;if(lo[i].y+lo[j].y>lo[k].y+lo[l].y)face(b,[lo[i],lo[j],hi[j],hi[i]],i%2?colors[1]:colors[2]);}face(b,hi,colors[0]);};\n const L=s.tunnelLength/2+9,W=s.halfWidth+23,roof=clear+30;\n // Same footprint and collider posts. The clearance is an actual Z dimension.\n const n=8,slots=Array.from({length:n},(_,i)=>{const u=-L+3+(2*L-6)*i/n;return [u,-L+3+(2*L-6)*(i+1)/n-1.6];});\n const shadow=(u0,u1,v0,v1,alpha)=>face(g,rect(u0,u1,v0,v1,0).map(q=>({x:q.x+10,y:q.y+12})),`rgba(48,35,28,${alpha})`,null);\n g.save();for(const [v0,v1] of [[-W,-s.halfWidth+1],[s.halfWidth-1,W]])shadow(-L,L,v0,v1,.22);\n for(let i=0;i<n;i+=2)shadow(...slots[i],-s.halfWidth+1,s.halfWidth-1,.17);g.restore();\n b.save();const posts=T.props.filter(o=>o.colliderOnly&&o.id.startsWith('tunnel-post-')).sort((p,q)=>p.y-q.y);\n for(const o of posts){const dx=o.x-x,dy=o.y-y,u=dx*cs+dy*sn,v=-dx*sn+dy*cs;box(u-o.r,u+o.r,v-o.r,v+o.r,0,clear,['#d7ad71','#a8784b','#825438']);}\n // Side beams support four independent cross-planks. Nothing opaque fills\n // the four alternate slots; ground cars remain visible through those holes.\n const wood=['#deb175','#a37243','#805334'];\n const parts=[{u0:-L,u1:L,v0:-W,v1:-s.halfWidth+1,z0:clear,z1:roof,colors:wood},{u0:-L,u1:L,v0:s.halfWidth-1,v1:W,z0:clear,z1:roof,colors:wood}];\n for(let i=0;i<n;i+=2){const [u0,u1]=slots[i];parts.push({u0,u1,v0:-s.halfWidth-2,v1:s.halfWidth+2,z0:roof-12,z1:roof+6,colors:['#eec477','#bd8b46','#9a6837']});}\n parts.sort((p,q)=>point((p.u0+p.u1)/2,(p.v0+p.v1)/2).y-point((q.u0+q.u1)/2,(q.v0+q.v1)/2).y);for(const q of parts)box(q.u0,q.u1,q.v0,q.v1,q.z0,q.z1,q.colors);\n // Two rows of original colorful castle blocks. Each has a top and two side\n // faces, so its vertical volume remains visible from the fixed game camera.\n const palette=[['#4296d3','#266ba8','#1e4f80'],['#dc6550','#ac4034','#82352e'],['#e5bd4b','#b58a2d','#967020'],['#70ac72','#47834e','#355e39'],['#4296d3','#266ba8','#1e4f80'],['#dc6550','#ac4034','#82352e']];\n const blocks=[];for(const side of [-1,1]){for(let i=0;i<6;i++){const u=-L+6+(2*L-12)*i/6,u1=-L+6+(2*L-12)*(i+1)/6-5,v=side<0?-W+3:s.halfWidth+3,v1=side<0?-s.halfWidth-3:W-3;blocks.push({u,u1,v,v1,colors:palette[i],y:point((u+u1)/2,(v+v1)/2).y});}}\n blocks.sort((a,b)=>a.y-b.y);for(const q of blocks)box(q.u,q.u1,q.v,q.v1,roof,roof+47,q.colors);\n b.restore();return true;\n}\n")]:
 p=root/'js'/file;s=p.read_text();assert s.count(old)==1,(file,'R22E-D v2 renderer differs');p.write_text(s.replace(old,new,1))
R22ED_V3
python3 "$RUNNER_TEMP/r22ed-visual-v3.py" _site
python3 "$RUNNER_TEMP/r22ed-visual-v3.py" _site/lab-r22d
cat > "$RUNNER_TEMP/r22ed-visual-v4.py" <<'R22ED_V4'
from pathlib import Path
import sys
root=Path(sys.argv[1])
def edit(file, pairs):
 p=root/'js'/file;s=p.read_text()
 for old,new in pairs:
  assert s.count(old)==1,(file,old,s.count(old))
  s=s.replace(old,new,1)
 p.write_text(s)
edit('27e-garden-visuals.js',[
 ('// One continuous structural ribbon joins both ground approaches to the central deck.','// Continuous structural ribbon bounded by the outer edges of the two wooden ramps.'),
 ('const start=.18,end=.82;', '''const start=stepFrom(plankStart,G.bridgeRamp.start,2*pitch),end=stepFrom(plankEnd,G.bridgeRamp.end,2*pitch);'''),
 ('// Continuous perimeter on both sides, including the neutral incline and toes.','// Continuous perimeter on both sides, ending at the outermost wooden planks.')])
edit('30c-season-visuals.js',[
 ('const n=8,slots=','const n=9,slots='),
 ('// Side beams support four independent cross-planks. Nothing opaque fills','// Side beams support five independent cross-planks, including both ends. Nothing opaque fills')])
R22ED_V4
python3 "$RUNNER_TEMP/r22ed-visual-v4.py" _site
python3 "$RUNNER_TEMP/r22ed-visual-v4.py" _site/lab-r22d
cat > "$RUNNER_TEMP/r22ed-visual-v5.py" <<'R22ED_V5'
from pathlib import Path
import sys
root=Path(sys.argv[1]); model="function drawPlayroomTunnel(T,g,b,img){\n const s=T.shortcuts.find(q=>q.tunnel);if(!s)return false;\n const [x,y]=s.tunnelCenter,a=s.tunnelAngle,cs=Math.cos(a),sn=Math.sin(a),Z=1/Math.tan(70*Math.PI/180),clear=s.clearance;\n const point=(u,v,z=0)=>({x:x+u*cs-v*sn,y:y+u*sn+v*cs-z*Z});\n const face=(c,pts,color,edge=null,width=.8)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.closePath();c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=width;c.stroke();}};\n const L=s.tunnelLength/2-3,W=s.halfWidth+24,roof=clear+12,n=9,pitch=2*L/n;\n const slots=Array.from({length:n},(_,i)=>[-L+i*pitch+1,-L+(i+1)*pitch-1]);\n const wood={top:'#eec477',side:'#b58148',dark:'#956339',edge:'#8a6139',bevel:'#f7d99b'},beam={top:'#deb175',side:'#af8050',dark:'#8b603b',edge:'#795537',bevel:'#f1cc91'};\n const palette=[{top:'#e87560',side:'#bd4c3b',dark:'#963a32',bevel:'#f6a18b',edge:'#913e36'},{top:'#62a4d5',side:'#367cba',dark:'#285d94',bevel:'#90c6eb',edge:'#315d86'},{top:'#ecc75a',side:'#c79b33',dark:'#a87a26',bevel:'#f7de8b',edge:'#aa812c'},{top:'#89b87a',side:'#5b9257',dark:'#497849',bevel:'#b2d49b',edge:'#4c7447'}];\n const rect=(u0,u1,v0,v1,z)=>[point(u0,v0,z),point(u1,v0,z),point(u1,v1,z),point(u0,v1,z)];\n const groundShadow=(u0,u1,v0,v1,z,alpha)=>face(g,rect(u0,u1,v0,v1,0).map(q=>({x:q.x+z*.10,y:q.y+z*.13})),`rgba(46,34,25,${alpha})`);\n // New solid geometry: bevelled cuboids with actual vertical height; no baked roof.\n // All footprints are local to the same collider row, and faces are painted back-to-front.\n const solids=[];\n const add=(u0,u1,v0,v1,z0,z1,m,bevel=2)=>solids.push({u0,u1,v0,v1,z0,z1,m,bevel});\n const drawSolid=o=>{const {u0,u1,v0,v1,z0,z1,m}=o,d=Math.min(o.bevel,(u1-u0)/4,(v1-v0)/4,(z1-z0)/3),ring=(inset,z)=>rect(u0+inset,u1-inset,v0+inset,v1-inset,z);const lo=ring(0,z0),hi=ring(0,z1-d),top=ring(d,z1);const visible=[];for(let i=0;i<4;i++){const j=(i+1)%4;const k=(i+2)%4,l=(i+3)%4;if(lo[i].y+lo[j].y>lo[k].y+lo[l].y)visible.push(i);}\n  for(const i of visible){const j=(i+1)%4;face(b,[lo[i],lo[j],hi[j],hi[i]],i%2?m.side:m.dark,m.edge);}\n  for(let i=0;i<4;i++){const j=(i+1)%4;face(b,[hi[i],hi[j],top[j],top[i]],visible.includes(i)?m.bevel:m.side);}\n  face(b,top,m.top,m.edge,.65);\n };\n g.save();for(const side of [-1,1]){const v=side*(s.halfWidth+12);groundShadow(-L-1,L+1,v-13,v+13,32,.23);}for(let i=0;i<n;i+=2)groundShadow(...slots[i],-s.halfWidth-2,s.halfWidth+2,roof,.14);g.restore();\n b.save();const posts=T.props.filter(o=>o.colliderOnly&&o.id.startsWith('tunnel-post-'));\n // A pair of continuous rows of real toy bricks, each stacked in three courses.\n // The end posts have the same finish as the inner posts, avoiding exposed slab ends.\n for(const o of posts){const dx=o.x-x,dy=o.y-y,u=dx*cs+dy*sn,v=-dx*sn+dy*cs,i=Math.round(u/27)+4;const r=o.r-.55;\n  for(let row=0;row<3;row++){const m=palette[(i+row+(v>0?1:0)+12)%4];add(u-r,u+r,v-r,v+r,row*clear/3+.5,(row+1)*clear/3-.5,m,2.4);}\n  add(u-r,u+r,v-r,v+r,clear-1,clear+2,{...beam,top:'#d7ad71'},1);\n }\n // Two slender timber rails support the five crossbars, not a solid roof.\n for(const side of [-1,1]){const v=side*(s.halfWidth+12);add(-L,L,v-11,v+11,clear+2,roof,beam,2.2);}\n for(let i=0;i<n;i+=2){const [u0,u1]=slots[i];add(u0,u1,-W,W,roof,roof+10,wood,2.1);}\n // The view direction is consistent with the world camera. Sort by camera-depth,\n // not the screen Y of an already lifted top face; every cube is individually shaded.\n solids.sort((p,q)=>{const depth=o=>point((o.u0+o.u1)/2,(o.v0+o.v1)/2).y+(o.z0+o.z1)/2*Z;return depth(p)-depth(q);});for(const o of solids)drawSolid(o);\n b.restore();return true;\n}\n"
p=root/'js/27e-garden-visuals.js';s=p.read_text();old="for(let i=0;i<5;i++){let q={x:pond.x+(i%2?1:-1)*(91+(i%3)*8),y:pond.y-130+i*57};ell(b,q.x,q.y,18,12,"
new="for(let i=0;i<5;i++){let q=i===0?{x:pond.x-180,y:pond.y-35}:{x:pond.x+(i%2?1:-1)*(91+(i%3)*8),y:pond.y-130+i*57};ell(b,q.x,q.y,18,12,"
assert s.count(old)==1;s=s.replace(old,new,1)
# Lawn flowers must never be placed in the pond or on its rim.
old="||nearHose(q))continue;ell(b,q.x+2,q.y+4,8,5,'#395f38');"
new="||nearHose(q)||Math.hypot((q.x-pond.x)/139,(q.y-pond.y)/239)<1)continue;ell(b,q.x+2,q.y+4,8,5,'#395f38');"
assert s.count(old)==1;s=s.replace(old,new,1);p.write_text(s)
p=root/'js/30c-season-visuals.js';s=p.read_text();a=s.index('function drawPlayroomTunnel(');z=s.index('function render(',a);assert 'const n=9,slots=' in s[a:z];p.write_text(s[:a]+model+s[z:])
R22ED_V5
python3 "$RUNNER_TEMP/r22ed-visual-v5.py" _site
python3 "$RUNNER_TEMP/r22ed-visual-v5.py" _site/lab-r22d
python3 - <<'R22ED_VERSION'
from pathlib import Path
import json,re,hashlib,os
for root,old,new,cache in [(Path('_site'),'R21A-COLLISION-GARAGE-MAIN','R22E-D-MAIN','r22e-d-main5'),(Path('_site/lab-r22d'),'R22E-C-ALTARE-COLLAUDO','R22E-D-ALTARE-COLLAUDO','r22e-d5')]:
 assert (root/'version.txt').read_text().strip()==old
 p=root/'index.html';s=p.read_text();assert old in s;s=s.replace(old,new)
 if root.name=='lab-r22d':s=s.replace('R22E-C collaudo','R22E-D collaudo').replace('r22e-c1','r22e-d5')
 for name in ['27e-garden-visuals','30c-season-visuals','16b-desk-drift-rules','06-game-legacy']:
  s,n=re.subn(r'(js/'+re.escape(name)+r'\.js)(?:\?[^" ]+)?(?=")',lambda m:m[1]+'?v='+cache,s);assert n==1,(root,name,n)
 p.write_text(s)
 p=root/'js/06-game-legacy.js';s=p.read_text().replace(old,new)
 s,n=re.subn(r"(document\.documentElement\.dataset\.ttrJsBuild=')[^']+'",lambda m:m[1]+new+'-camera70'+"'",s);assert n==1,(root,n)
 s,n=re.subn(r"(buildLabel\.textContent=')[^']+'",lambda m:m[1]+new+' · CAMERA 70°'+"'",s);assert n==1,(root,n)
 p.write_text(s)
 p=root/'manifest.webmanifest';v=json.loads(p.read_text());v.update(version=new,start_url='./?build='+cache)
 if root.name=='lab-r22d':v.update(name='Tiny Track Rivals R22E-D - Collaudo',description='Laboratorio multiplayer R22E-D - Altare Amsterdam')
 p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n');(root/'version.txt').write_text(new+'\n')
 if root.name=='lab-r22d':
  p=root/'connection-test.html';s=p.read_text();assert "d.gameplayRevision!=='R22E-C'" in s;s=s.replace('R22E-C','R22E-D').replace('r22e-c1','r22e-d5');p.write_text(s)
root=Path('_site');before=json.loads(Path(os.environ['RUNNER_TEMP'],'r22ed-before.json').read_text());after={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}
allowed={'index.html','manifest.webmanifest','version.txt','js/06-game-legacy.js','js/16b-desk-drift-rules.js','js/27e-garden-visuals.js','js/30c-season-visuals.js','assets/season1/toy-stack-r22ed.png'}
allowed|={'lab-r22d/'+p for p in allowed}|{'lab-r22d/connection-test.html'}
changed={k for k in before.keys()|after.keys() if before.get(k)!=after.get(k)}
assert changed<=allowed,changed-allowed
assert {'js/27e-garden-visuals.js','js/30c-season-visuals.js','js/16b-desk-drift-rules.js','assets/season1/toy-stack-r22ed.png'}<=changed
assert {'lab-r22d/'+p for p in ['js/27e-garden-visuals.js','js/30c-season-visuals.js','js/16b-desk-drift-rules.js','assets/season1/toy-stack-r22ed.png']}<=changed
print('R22E-D: sole modifiche autorizzate:',sorted(changed))
R22ED_VERSION
cat > "$RUNNER_TEMP/r22ed-visual.cjs" <<'R22ED_VISUAL'
'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=process.env.TTR_CLIENT||process.cwd(),load=(ctx,n)=>vm.runInContext(fs.readFileSync(path.join(root,'js',n),'utf8'),ctx,{filename:n});
function fixture(){const ops=[],assets=[],models=[];const gradient={addColorStop(){}};
 const make=(label='temp')=>{const canvas={width:1,height:1,label};const ctx=new Proxy({canvas,poly:[]},{get(o,k){if(k==='createLinearGradient'||k==='createRadialGradient')return ()=>gradient;if(k in o)return o[k];return (...args)=>{if(k==='beginPath')o.poly=[];if(k==='moveTo'||k==='lineTo')o.poly.push(args.slice(0,2));if(['stroke','fill','drawImage','translate','rotate','ellipse'].includes(k))ops.push({label,k,args,color:o.strokeStyle,fillColor:o.fillStyle,poly:o.poly.slice(),width:o.lineWidth,composite:o.globalCompositeOperation});};},set(o,k,v){o[k]=v;return true;}});canvas.getContext=()=>ctx;return ctx;};
 class Image{set src(s){this.key=s.split('/').pop().split('?')[0];assets.push(this.key);this.naturalWidth=384;this.naturalHeight=384;queueMicrotask(()=>this.onload?.());}}
 const ctx=vm.createContext({console,Math,Image,setTimeout,clearTimeout,document:{createElement(){return make().canvas;}},GardenArt:{draw(){},drawWaterFixture(){},warmLoose(){}}});ctx.window=ctx;ctx.TTRGardenTrack={movable:[]};ctx.TTRCircuitVisuals={drawSceneModel(c,n){models.push(n);return true;},prepareSceneModels:()=>Promise.resolve(true)};
 for(const n of ['01-core.js','27-garden-track.js','27a-garden-paving.js','27e-garden-visuals.js','30-season-tracks.js','30b-season-rules.js','30c-season-visuals.js'])load(ctx,n);
 return {ctx,make,ops,assets,models};}
test('Garden: exactly one seam per two-board ramp; old baked bridge bypassed; branch clip affects only temporary layer',()=>{const f=fixture(),g=f.make('ground'),b=f.make('deck');f.ctx.TTRGardenVisuals.render(g,b);a.equal(f.ops.filter(x=>x.label==='deck'&&x.k==='stroke'&&x.color==='#805d3c'&&x.width===1).length,2);const sides=f.ops.filter(x=>x.label==='deck'&&x.k==='stroke'&&x.color==='#806044'&&x.width===1.8);a.equal(sides.length,2,'continuous side edges');a(sides.every(x=>x.poly.length===161),'side edges cover both ramps and deck');const boards=f.ops.filter(x=>x.label==='deck'&&x.k==='fill'&&['#c99a65','#d1a575','#c19360'].includes(x.fillColor));const G=f.ctx.Garden;a.equal(boards.length,Math.round((G.bridgeRail.end-G.bridgeRail.start)*G.shortcuts[0].length/25)+4,'exactly two planks per approach');a(!f.models.includes('garden-bridge'));a(f.models.includes('garden-hose'));const erase=f.ops.filter(x=>x.k==='stroke'&&x.composite==='destination-out');a.equal(erase.length,1);a.equal(erase[0].label,'temp');a.equal(erase[0].width,2*f.ctx.Garden.half);a(f.ops.some(x=>x.label==='ground'&&x.k==='drawImage'&&x.args[0]?.label==='temp'));for(const edge of sides){for(const end of [edge.poly[0],edge.poly.at(-1)]){a(boards.some(q=>q.poly.some(p=>Math.hypot(p[0]-end[0],p[1]-end[1])<2.1)),'side edge ends at a wooden board, no neutral tail');}}});
test('Playroom 3D wooden castle, supports on existing geometry; toy stays upright with footprint shadow',async()=>{const f=fixture(),S=f.ctx.TTRSeasonVisuals,T=f.ctx.TTRSeason.get('playroom-panic').track,id=T.id;a(await S.ensureReady(id));a(f.assets.includes('toy-stack-r22ed.png'));const g=f.make('ground'),b=f.make('deck');S.render(id,g,b);const roof=f.ops.find(x=>x.label==='deck'&&x.k==='drawImage'&&x.args[0].key==='playroom-panic-deck.webp');a(!roof,'no flat castle raster');const faces=f.ops.filter(x=>x.label==='deck'&&x.k==='fill');a.equal(faces.filter(x=>x.fillColor==='#eec477').length,5,'five alternating planks including both ends');a.equal(faces.filter(x=>x.fillColor==='#deb175').length,2,'two side beams, no opaque slab');const tunnel=T.shortcuts.find(q=>q.tunnel),L=tunnel.tunnelLength/2-3,[cx,cy]=tunnel.tunnelCenter,cs=Math.cos(tunnel.tunnelAngle),sn=Math.sin(tunnel.tunnelAngle);const contains=(poly,x,y)=>{let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [a,b]=poly[i],[c,d]=poly[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;}return hit;};for(let i=1;i<9;i+=2){const u=-L+2*L*(i+.5)/9,x=cx+u*cs,y=cy+u*sn-(tunnel.clearance+22)/Math.tan(70*Math.PI/180);a(!faces.some(f=>contains(f.poly,x,y)),`roof slot ${i} is genuinely open`);}for(const i of [0,8]){const u=-L+2*L*(i+.5)/9,x=cx+u*cs,y=cy+u*sn-(tunnel.clearance+22)/Math.tan(70*Math.PI/180);a(faces.some(f=>f.fillColor==='#eec477'&&contains(f.poly,x,y)),`end plank ${i} exists`);}a(faces.filter(x=>x.fillColor==='#d7ad71').length>=T.props.filter(o=>o.colliderOnly&&o.id.startsWith('tunnel-post-')).length);const start=f.ops.length;S.drawProp(id,g,{kind:'toy-stack',x:100,y:100,r:62,a:Math.PI});const calls=f.ops.slice(start);a(calls.some(x=>x.k==='ellipse'));a(!calls.some(x=>x.k==='rotate'));const draw=calls.find(x=>x.k==='drawImage');a(draw.args[2]<-draw.args[4]/2);const png=fs.readFileSync(path.join(root,'assets/season1/toy-stack-r22ed.png'));a.equal(png.readUInt32BE(16),384);a.equal(png.readUInt32BE(20),384);});
test('Garden: relocated pink flower fully on green and small lawn flowers clear of pond',()=>{const f=fixture(),g=f.make('ground'),b=f.make('deck'),G=f.ctx.Garden;f.ctx.TTRGardenVisuals.render(g,b);const q={x:G.pond.x-180,y:G.pond.y-35};const pads=f.ops.filter(o=>o.label==='ground'&&o.k==='ellipse'&&o.args[2]===18&&o.args[3]===12);a(pads.some(o=>Math.hypot(o.args[0]-q.x,o.args[1]-q.y)<.01));a(!pads.some(o=>Math.hypot(o.args[0]-(G.pond.x-91),o.args[1]-(G.pond.y-130))<.01));for(let i=0;i<32;i++){const t=i*Math.PI/16,r={x:q.x+20*Math.cos(t),y:q.y+14*Math.sin(t)};a(G.main.nearest(r).distance>G.half+19);a(Math.hypot((r.x-G.pond.x)/125,(r.y-G.pond.y)/225)>1);a(G.shortcuts.every(s=>s.nearest(r).distance>s.half+15));}const lawn=f.ops.filter(o=>o.label==='ground'&&o.k==='ellipse'&&o.args[2]===7&&o.args[3]===5);a(lawn.every(o=>Math.hypot((o.args[0]-G.pond.x)/139,(o.args[1]-G.pond.y)/239)>=1));});
R22ED_VISUAL
cat > "$RUNNER_TEMP/r22ed-garage.cjs" <<'R22ED_GARAGE'
'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=process.env.TTR_RULES||path.join(__dirname,'engine/js');
const ctx=vm.createContext({console,Math});ctx.window=ctx;
for(const f of ['01-core.js','16-desk-drift-track.js','20-garage-grid.js','16b-desk-drift-rules.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
const D=ctx.TTRGarageTrack,K=ctx.TTRCore,R=ctx.TTRGarageRules;
function trial(u,side,{gate=false,oldJump=false}={}){const center=D.shortcutPoint(u),angle=D.shortcutTangent(),nx=-Math.sin(angle),ny=Math.cos(angle),q={x:center.x+nx*side,y:center.y+ny*side};const main=K.nearestTrackWindow(q,D.points,D.entry,.04),heading=D.tangent(main.p);const c={...q,id:0,a:heading,p:D.entry+(D.exit-D.entry)*u,routeStableP:D.entry+(D.exit-D.entry)*u,speed:260,flags:[true,true,false],lapsCompleted:1,onBridge:true,garageBridgeGate:gate,bridgeOffSeconds:.181,garageBridgePrevU:u,garageBridgeTravel:120,lastValidPosition:{...D.point(D.entry-.03),p:D.entry-.03,laps:1,flags:[true,true,false],a:D.tangent(D.entry-.03)},garageBridgeEntry:{...D.point(D.entry-.03),p:D.entry-.03,laps:1,flags:[true,true,false]},width:27,length:42,shortcutEntered:1,shortcutCompleted:0};const old={x:c.x-Math.cos(heading)*(oldJump?200:3),y:c.y-Math.sin(heading)*(oldJump?200:3)};let reasons=[];let race={time:30,player:c,cars:[c]};const ok=R.environment(c,old,1/60,race,(_,reason)=>reasons.push(reason),{sfx(){}});return {c,ok,reasons,race,main};}
test('garage: local main-road return before split, no teleport or shortcut credit',()=>{let x=trial(.21,-52);a.equal(x.ok,true);a.equal(x.c.onBridge,false);a.equal(x.c.shortcutCompleted,0);a.equal(x.c.shortcutFailed,1);a.equal(x.c.lapsCompleted,1);a.equal(x.c.routeStableP,x.main.p);a.equal(x.c.routeDecision,'garage-main-return');a.equal(x.c.garageRejoinBlocked,true);a.equal(x.race.bridgeEvents[0].kind,'return-main');a.deepEqual(x.reasons,[]);});
test('garage: actual off-road fall, after split, committed midgate and teleport still penalized',()=>{for(const x of [trial(.21,-230),trial(.56,70),trial(.21,-52,{gate:true}),trial(.21,-52,{oldJump:true})]){a.equal(x.ok,false,JSON.stringify(x.c));a.deepEqual(x.reasons,['garage-bridge-fall']);a.equal(x.c.shortcutCompleted,0);}});
test('garage: narrow valid bridge retains normal progress',()=>{const x=trial(.21,0);a.equal(x.ok,true);a.equal(x.c.onBridge,true);a.equal(x.c.shortcutCompleted,0);a.deepEqual(x.reasons,[]);});
R22ED_GARAGE
for root in _site _site/lab-r22d; do
  for f in "$root"/js/*.js; do node --check "$f"; done
  TTR_CLIENT="$root" TTR_RULES="$root/js" node --test "$RUNNER_TEMP/r22ed-visual.cjs" "$RUNNER_TEMP/r22ed-garage.cjs"
done
TTR_CLIENT=_site/lab-r22d node --test "$RUNNER_TEMP/ttr-r22ec-client-test.cjs" "$RUNNER_TEMP/ttr-r22eb-client-test.cjs" "$RUNNER_TEMP/ttr-r22e-client-test.cjs"
test "$(cat _site/version.txt)" = 'R22E-D-MAIN'
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-D-ALTARE-COLLAUDO'
TTR_R23_STEP_28

printf '%s\n' 'Applica R22E-E - fluidita e rientro Giardino'
bash -e -o pipefail <<'TTR_R23_STEP_29'
set -euo pipefail
python3 - <<'R22EE_BEFORE'
from pathlib import Path
import json,hashlib,os
root=Path('_site');Path(os.environ['RUNNER_TEMP'],'r22ee-before.json').write_text(json.dumps({str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}))
R22EE_BEFORE
cat > "$RUNNER_TEMP/r22ee-patch.py" <<'R22EE_PATCH'
from pathlib import Path
import sys,hashlib,json,re
mode=sys.argv[1]; root=Path(sys.argv[2])
def edit(path,pairs):
 p=root/path;s=p.read_text()
 for a,b in pairs:
  assert s.count(a)==1,(str(p),a[:100],s.count(a));s=s.replace(a,b,1)
 p.write_text(s)
garden='engine/js/27c-garden-engine-adapter.js' if mode=='server' else 'js/27c-garden-engine-adapter.js'
edit(garden,[
 ("  if(legal&&lag<Math.max(32,b.length*.08))",'''  // R22E-E: a low exit ramp can merge laterally into the same valid road.
  // Use previously credited deck progress and continuous local road motion,
  // never the untrusted nearest-deck projection alone. A latched fall is
  // handled above and cannot be cancelled by this handoff.
  if(b.id==='upper-bridge'&&prior>=.70&&q.p>=.78&&G.bridgeHeight(q.p)<=8&&q.distance>b.halfAt(q.p)+10&&travel>.01&&travel<=28&&observed<=28&&exitOk&&exitNear.distance<=G.half-10){
   const prevRoad=R.localNearest(old,b.exit,.025),step=R.diff(exitNear.p,prevRoad.p)*G.main.length,roadGlobal=G.main.nearest(c);
   const reached=(c.gardenBranchTravel||0)>=prior*b.length*.65-65;
   if(reached&&prevRoad.distance<=G.half-5&&Math.abs(R.diff(roadGlobal.p,exitNear.p))<.003&&Math.abs(R.diff(exitNear.p,p))<.035&&step>=-travel*1.25&&step<=travel*1.9+3){
    const id=b.id;c.onBridge=false;c.gardenBranch=null;c.gardenCandidate=null;c.gardenAim=null;c.gardenRoute={sample:{x:c.x,y:c.y},credit:0};c.gardenBranchSample=null;c.gardenBranchCredit=0;c.gardenFall=0;c.gardenRetryUntil=race.time+3;c.offtrack=false;c.routePinch=null;c.routeStableP=exitNear.p;c.routeResolvedNear={...exitNear,p:exitNear.p,shortcut:false};c.routeDecision='garden-branch-exit-road';c.shortcutFailed=(c.shortcutFailed||0)+1;log(race,c,'exit-road',id);finishHandoff(c,race,exitNear.p);return true;
   }
  }
  if(legal&&lag<Math.max(32,b.length*.08))'''),
 ("  if(q.p>.94)target=G.main.point(chosen.exit+.009);",'''  if(b&&chosen.id==='upper-bridge'&&c.gardenBranchT>=.65){
   const t=Math.min(q.p,c.gardenBranchT+.045),ahead=Math.min(1,t+34/chosen.length),deck=chosen.point(ahead),road=G.main.point(chosen.exit+.009),u=G.ease(clamp((t-.92)/.08,0,1));target={x:deck.x+(road.x-deck.x)*u,y:deck.y+(road.y-deck.y)*u};
  }else if(q.p>.94)target=G.main.point(chosen.exit+.009);''')])
p=root/garden;s=p.read_text();old='const cap=slow?((c.width||35)>36?180:205):Infinity;';old2='const cap=saucerPace?(b?185:200):slow?((c.width||35)>36?180:205):Infinity;';prefix='const exitPace=!!b&&b.id===\'upper-bridge\'&&c.gardenBranchT>=.62;'
if old2 in s:
 s=s.replace(old2,prefix+'const cap=exitPace?190:saucerPace?(b?185:200):slow?((c.width||35)>36?180:205):Infinity;',1).replace('gardenSpeedControl:slow||saucerPace','gardenSpeedControl:slow||saucerPace||exitPace',1)
else:
 assert s.count(old)==1;s=s.replace(old,prefix+'const cap=exitPace?190:slow?((c.width||35)>36?180:205):Infinity;',1).replace('gardenSpeedControl:slow','gardenSpeedControl:slow||exitPace',1)
p.write_text(s)
if mode=='server':
 edit('server.js',[("networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-D'","networkRevision:'R22C-binary-v1',gameplayRevision:'R22E-E'"),("type:'hello',release:RELEASE,gameplayRevision:'R22E-D'","type:'hello',release:RELEASE,gameplayRevision:'R22E-E'")]);p=root/'engine/manifest.json';m=json.loads(p.read_text());n='27c-garden-engine-adapter.js';m['modules'][n]=hashlib.sha256((root/'engine/js'/n).read_bytes()).hexdigest();p.write_text(json.dumps(m,indent=2)+'\n')
elif mode=='client':
 edit('js/21-online-netcode.js',[
 ('const latest=t.lastTick*1000/60,limit=latest+(debt>250?75:100),target=Math.min(limit,now-t.offset+clamp((rtt??90)/2,0,35));','const latest=t.lastTick*1000/60,limit=latest+(debt>250?75:100),target=Math.min(limit-25,now-t.offset+clamp((rtt??90)/2,0,25)-20);'),
 ('const step=clamp(dt*1000,0,100),prev=t.localPlay,rate=1+clamp((target-prev)*.002,-.30,.08);','const step=clamp(dt*1000,0,100),prev=t.localPlay,rate=Math.min(1+clamp((target-prev)*.003,-.25,.08),clamp((limit-prev)/35,.30,1.08));'),
 ('const limit=latest+100,desired=Math.min(target-20,limit);','const limit=latest+100,desired=Math.min(target,limit-25);'),
 ('return Math.max(previous,Math.min(limit,previous+clamp(dt*1000,0,100)*(1+clamp((desired-previous)*.008,-.25,.25))));','return Math.max(previous,Math.min(limit,previous+clamp(dt*1000,0,100)*Math.min(1+clamp((desired-previous)*.004,-.22,.12),clamp((limit-previous)/35,.30,1.12))));'),
 ('return clamp(Math.max(clamp((rtt??90)/2,0,25),Number.isFinite(previousMs)?previousMs-latest:0),0,cap);','return clamp(Number.isFinite(previousMs)?previousMs-latest:clamp((rtt??90)/2,0,20),0,cap);'),
 ('function pose(frames,target,maxExtra=100,local=false)', '''// Shape-preserving Hermite interpolation: tangents are derived from actual
// neighboring samples, not commanded speed. Never overshoot the interval.
function smoothAxis(p,a,b,q,ta,tb,tp,tq,u){const span=tb-ta,d=b-a;if(!Number.isFinite(d)||Math.abs(d)<1e-8||span<=0)return a+d*u;const v=d/span;
 const tangent=(l,r)=>l*r>0?2*l*r/(l+r):0;let m0=Number.isFinite(p)&&ta>tp?tangent((a-p)/(ta-tp),v):v,m1=Number.isFinite(q)&&tq>tb?tangent(v,(q-b)/(tq-tb)):v;
 m0=clamp(m0/v,0,2)*d;m1=clamp(m1/v,0,2)*d;const u2=u*u,u3=u2*u;return clamp((2*u3-3*u2+1)*a+(u3-2*u2+u)*m0+(-2*u3+3*u2)*b+(u3-u2)*m1,Math.min(a,b),Math.max(a,b));}
function continuousPair(a,b){if(!a||!b||b.ms<=a.ms||b.ms-a.ms>120)return false;const x=a.visual||{},y=b.visual||{};return ![x,y].some(v=>v.tableFalling||v.bridgeFalling||v.boxTransit||v.gardenFallLatched||v.oilSpin||v.jump>0)&&!!x.onBridge===!!y.onBridge&&x.gardenBranch===y.gardenBranch&&Math.hypot(a.vx||0,a.vy||0)<12&&Math.hypot(b.vx||0,b.vy||0)<12&&a.s*b.s>=0&&Math.hypot(b.x-a.x,b.y-a.y)<=Math.max(12,(Math.max(Math.abs(a.s),Math.abs(b.s))+40)*(b.ms-a.ms)/1000);}
function pose(frames,target,maxExtra=100,local=false)'''),
 ('return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,a:a.a+angle(b.a,a.a)*u,s:a.s+(b.s-a.s)*u,visual:blendVisual(a.visual,b.visual,u)};', '''const p=frames[i-1],q=frames[i+2],curved=continuousPair(a,b)&&continuousPair(p,a)&&continuousPair(b,q);const axis=k=>curved?smoothAxis(p[k],a[k],b[k],q[k],a.ms,b.ms,p.ms,q.ms,u):a[k]+(b[k]-a[k])*u;return {x:axis('x'),y:axis('y'),a:a.a+angle(b.a,a.a)*u,s:a.s+(b.s-a.s)*u,visual:blendVisual(a.visual,b.visual,u)};'''),
 ('const yaw=span>0&&span<=.15?clamp(angle(l.a,prev.a)/span,-5,5):0;return {x:l.x+vx*dt,y:l.y+vy*dt,a:l.a+yaw*dt,s:l.s,visual:l.visual};','''const yaw=span>0&&span<=.15?clamp(angle(l.a,prev.a)/span,-5,5):0;
 // Continue a measured turn only when three samples agree on direction and
 // the car is actually moving. Falls, collisions and blocked cars stay linear.
 const pp=frames[frames.length-3],before=pp&&prev?angle(prev.a,pp.a)/((prev.ms-pp.ms)/1000):0,move=Math.hypot(vx,vy);
 if(!special&&continuousPair(pp,prev)&&continuousPair(prev,l)&&Math.abs(yaw)>.08&&yaw*before>0&&Math.abs(yaw-before)<2&&move>20&&Math.hypot(l.vx||0,l.vy||0)<12){const theta=yaw*(span+dt)*.5,cs=Math.cos(theta),sn=Math.sin(theta),scale=Math.sin(yaw*dt/2)/(yaw*dt/2||1);const x=vx*cs-vy*sn,y=vx*sn+vy*cs;vx=x*scale;vy=y*scale;}
 return {x:l.x+vx*dt,y:l.y+vy*dt,a:l.a+yaw*dt,s:l.s,visual:l.visual};''')])
 # Use exact existing strings; keep the obstacle and special-state guards.
 edit('js/06-game-legacy.js',[("d.gameplayRevision==='R22E-D'","d.gameplayRevision==='R22E-E'"),("wireRevision:'R22E-D'","wireRevision:'R22E-E'"),("onlineUnsafePrediction(r,state.cars));","onlineUnsafePrediction(r,state.cars,wasPredicted?155:180));"),("function onlineUnsafePrediction(r,cars){","function onlineUnsafePrediction(r,cars,nearRadius=155){"),("Math.hypot(o.x-r.x,o.y-r.y)<155)||props.some","Math.hypot(o.x-r.x,o.y-r.y)<nearRadius)||props.some"),("if(unsafe)c.netUnsafeUntil=now+180;","if(unsafe)c.netUnsafeUntil=now+220;"),("speed:+v.speed.toFixed(1),phase:race.player.p,debtMs:debt},150)","speed:+v.speed.toFixed(1),phase:race.player.p,debtMs:debt,mode:race.player.netPrediction?'predict':'interpolate',leadMs:Math.round((race.player.netPoseMs??latest)-latest),snapshotAgeMs:Math.round(now-race.player.netAt)},150)")]);p=root/'js/06-game-legacy.js';p.write_text(p.read_text().replace('richiesto R22E-D.','richiesto R22E-E.'))
 # Contact projection is presentation-only; smooth small offsets across frames
 # without feeding them back into authoritative/predicted vehicle positions.
 edit('js/21-online-netcode.js',[
 ('function environmentPose(frames,target){', '''function smoothVisualSeparation(cars,dt){
 const slots=[];
 for(const c of cars){const p=c.netRender,old=c.netContactVisual;if(!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)){c.netContactVisual=null;continue;}
  // A stale render object may be reused; remove its old display-only offset.
  if(old?.render===p){p.x-=old.x;p.y-=old.y;}
  const key=[!!p.onBridge,p.gardenBranch||'',!!(p.jump>0),!!p.tableFalling,!!p.bridgeFalling,!!p.boxTransit,!!p.gardenFallLatched,!!c.done].join(':');
  const prior=old?.key===key?old:{x:0,y:0};slots.push({c,p,key,x:p.x,y:p.y,prior});
 }
 const result=separateVisual(cars),elapsed=clamp(dt||0,0,.05),alpha=1-Math.exp(-elapsed*24);
 for(const v of slots){const {c,p,key,prior}=v,dx=p.x-v.x,dy=p.y-v.y;const desired=limitOffset({x:dx,y:dy},3),change=limitOffset({x:(desired.x-prior.x)*alpha,y:(desired.y-prior.y)*alpha},90*elapsed);const off=limitOffset({x:prior.x+change.x,y:prior.y+change.y},3);
  if(c.done||p.tableFalling||p.bridgeFalling||p.boxTransit||p.gardenFallLatched)off.x=off.y=0;
  p.x=v.x+off.x;p.y=v.y+off.y;c.netContactVisual={...off,key,render:p};
 }
 return result;
}
function environmentPose(frames,target){'''),
 ('groundPair,visualContact,separateVisual,environmentPose','groundPair,visualContact,separateVisual,smoothVisualSeparation,environmentPose')])
 edit('js/06-game-legacy.js',[
 ('const projected=Net.separateVisual(race.cars);','const projected=Net.smoothVisualSeparation(race.cars,dt);'),
 ('c.netCameraRecovery=teleport;c.netPoseMs=null;','c.netCameraRecovery=teleport;c.netContactVisual=null;c.netPoseMs=null;'),
 ('c.netX=undefined;c.netSpecialTarget=null;','c.netX=undefined;c.netContactVisual=null;c.netSpecialTarget=null;')])
R22EE_PATCH
python3 "$RUNNER_TEMP/r22ee-patch.py" main _site
python3 "$RUNNER_TEMP/r22ee-patch.py" client _site/lab-r22d
python3 - <<'R22EE_VERSION'
from pathlib import Path
import json,re,hashlib,os
for root,old,new,cache in [(Path('_site'),'R22E-D-MAIN','R22E-E-MAIN','r22e-e-main1'),(Path('_site/lab-r22d'),'R22E-D-ALTARE-COLLAUDO','R22E-E-ALTARE-COLLAUDO','r22e-e1')]:
 assert (root/'version.txt').read_text().strip()==old
 p=root/'index.html';s=p.read_text();assert old in s;s=s.replace(old,new).replace('R22E-D collaudo','R22E-E collaudo')
 names=['27c-garden-engine-adapter','06-game-legacy']+(['21-online-netcode'] if root.name=='lab-r22d' else [])
 for name in names:
  s,n=re.subn(r'(js/'+re.escape(name)+r'\.js)(?:\?[^" ]+)?(?=")',lambda m:m[1]+'?v='+cache,s);assert n==1,(root,name,n)
 p.write_text(s)
 p=root/'js/06-game-legacy.js';s=p.read_text().replace(old,new)
 s,n=re.subn(r"(document\.documentElement\.dataset\.ttrJsBuild=')[^']+'",lambda m:m[1]+new+'-camera70' + "'",s);assert n==1,(root,n)
 s,n=re.subn(r"(buildLabel\.textContent=')[^']+'",lambda m:m[1]+new+' · CAMERA 70°'+"'",s);assert n==1,(root,n);p.write_text(s)
 p=root/'manifest.webmanifest';v=json.loads(p.read_text());v.update(version=new,start_url='./?build='+cache)
 if root.name=='lab-r22d':v.update(name='Tiny Track Rivals R22E-E - Collaudo',description='Laboratorio multiplayer R22E-E - Altare Amsterdam')
 p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n');(root/'version.txt').write_text(new+'\n')
 if root.name=='lab-r22d':
  p=root/'connection-test.html';s=p.read_text();assert "d.gameplayRevision!=='R22E-D'" in s;p.write_text(s.replace('R22E-D','R22E-E').replace('r22e-d5','r22e-e1'))
root=Path('_site');before=json.loads(Path(os.environ['RUNNER_TEMP'],'r22ee-before.json').read_text());after={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}
allowed={'index.html','manifest.webmanifest','version.txt','js/06-game-legacy.js','js/27c-garden-engine-adapter.js'}
allowed|={'lab-r22d/'+p for p in allowed}|{'lab-r22d/js/21-online-netcode.js','lab-r22d/connection-test.html'}
changed={k for k in before.keys()|after.keys() if before.get(k)!=after.get(k)}
assert changed<=allowed,changed-allowed
assert {'js/27c-garden-engine-adapter.js','lab-r22d/js/27c-garden-engine-adapter.js','lab-r22d/js/21-online-netcode.js'}<=changed
print('R22E-E: sole modifiche autorizzate:',sorted(changed))
R22EE_VERSION
cat > "$RUNNER_TEMP/r22ee-garden.cjs" <<'R22EE_GARDEN'
'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=process.env.TTR_RULES||path.join(__dirname,'server/engine/js'),ctx=vm.createContext({console,Math});ctx.window=ctx;
for(const f of ['01-core.js','27-garden-track.js','27a-garden-paving.js','27b-garden-rules.js','27c-garden-engine-adapter.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx,{filename:f});
const G=ctx.Garden,R=ctx.GardenRules,D=ctx.TTRGardenRules,B=G.shortcuts[0];
function trial({x=1766.98,y=992.87,prior=.775,latch=false,teleport=false,travel=560,mode='online',fall=.68}={}){const near=G.main.nearest({x,y}),angle=G.tangent(near.p),old={x:x-Math.cos(angle)*(teleport?200:3),y:y-Math.sin(angle)*(teleport?200:3)};const c={x,y,a:angle,id:0,p:B.entry+(B.exit-B.entry)*prior,routeStableP:B.entry+(B.exit-B.entry)*prior,speed:252,flags:[true,false,false],lapsCompleted:1,gardenBranch:B.id,gardenBranchT:prior,gardenBranchTravel:travel,gardenBranchSample:old,gardenBranchCredit:20,gardenEntryRoadP:B.entry,onBridge:true,gardenFall:fall,gardenFallLatched:latch,shortcutEntered:1,shortcutCompleted:0,width:27,length:42};const race={time:50,mode,player:c,cars:[c]},reasons=[];const ok=D.environment(c,old,1/60,race,(_,reason)=>reasons.push(reason),{sfx(){}});return {c,ok,race,reasons,near};}
test('Garden: report coordinates at 50.200 and 94.017, same road arm exits without shortcut credit',()=>{for(const opts of [{},{x:1754,y:1005.23,prior:.805}]){const r=trial(opts);a.equal(r.ok,true);a.equal(r.c.onBridge,false);a.equal(r.c.routeDecision,'garden-branch-exit-road');a.equal(r.c.shortcutCompleted,0);a.equal(r.c.shortcutFailed,1);a.equal(r.c.lapsCompleted,1);a.equal(r.race.bridgeEvents[0].kind,'exit-road');a.deepEqual(r.reasons,[]);a(Math.abs(R.diff(r.c.routeStableP,r.near.p))<.003);}});
test('Garden: teleport, insufficient prior deck traversal and latched fall cannot use exit-road',()=>{for(const opts of [{teleport:true,fall:.71},{travel:0,fall:.71},{latch:true,fall:.24},{prior:.35,fall:.71},{x:1650,y:1250,fall:.71}]){const r=trial(opts);a.notEqual(r.c.routeDecision,'garden-branch-exit-road',JSON.stringify(opts));a.equal(r.c.shortcutCompleted,0);a.equal(r.ok,false,JSON.stringify(opts));a.equal(r.reasons[0],'garden-bridge-fall');}});
test('Garden: CPU anticipates the exit and brakes, physical profile unchanged',()=>{const q=B.point(.73),prev=B.point(.72),c={...q,id:2,a:Math.atan2(q.y-prev.y,q.x-prev.x),speed:260,p:B.entry+.73*(B.exit-B.entry),routeStableP:B.entry+.73*(B.exit-B.entry),gardenBranch:B.id,gardenBranchT:.73,onBridge:true,lapsCompleted:1,width:27,length:42,profile:{max:265}};const ctl=D.drive(c,{time:20,mode:'online',cars:[c]}, {pace:.9,shortcut:.6},[]);a.equal(ctl.gas,false);a.equal(ctl.brake,true);a.equal(ctl.gardenSpeedControl,true);a.equal(c.profile.max,265);});
R22EE_GARDEN
cat > "$RUNNER_TEMP/r22ee-client.cjs" <<'R22EE_CLIENT'
'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(process.env.TTR_CLIENT||'_site/lab-r22d','js/21-online-netcode.js'),'utf8'),ctx);const N=ctx.window.TTROnlineNet;
const near=(x,y)=>a(Math.abs(x-y)<1e-6,`${x} != ${y}`);
test('curved interpolation remains inside each authoritative interval, including turn apex',()=>{const f=[{ms:0,x:0,y:0,a:0,s:250},{ms:50,x:12,y:1,a:.1,s:250},{ms:100,x:23,y:5,a:.25,s:250},{ms:150,x:32,y:12,a:.4,s:250}];let last=N.pose(f,50);for(let t=51;t<=100;t++){const q=N.pose(f,t);a(q.x>=last.x&&q.y>=last.y);a(q.x<=23&&q.y<=5);last=q;}near(last.x,23);near(last.y,5);const mid=N.pose(f,75);a(Math.abs(mid.y-3)>.02);f[2].vx=40;near(N.pose(f,75).y,3);});
test('stable measured turn extrapolates along an arc; stationary vehicle does not slide',()=>{const f=Array.from({length:4},(_,i)=>({ms:50*i,x:125*Math.sin(i*.1),y:125*(1-Math.cos(i*.1)),a:i*.1,s:250}));const p=N.pose(f,200);a(Math.hypot(p.x-125*Math.sin(.4),p.y-125*(1-Math.cos(.4)))<.5);const frozen=f.map(x=>({...x,x:12,y:15}));near(N.pose(frozen,200).x,12);near(N.pose(frozen,200).y,15);});
test('playback leaves reserve and never artificially jumps lead forward on receipt',()=>{for(const rtt of [30,60,100,150]){const t=N.timeline(),pending=[];let tick=0,p=null,stops=0;for(let i=0;i<720;i++){const now=i*1000/60;while(tick*1000/60<=now){pending.push({tick,at:tick*1000/60+rtt/2+(tick%15===0?17:0)+(tick>=240&&tick<252?70:0)});tick+=3;}while(pending[0]?.at<=now)N.observe(t,pending.shift().tick,now);if(t.lastTick===null)continue;const local=N.localPlayback(t,now,rtt,1/60),latest=t.lastTick*1000/60,q=N.localHorizon(p,local,latest,1/60);if(p!==null){a(q>=p);if(i>40&&q===p)stops++;}a(q<=latest+100+1e-6);p=q;}a(stops<12,`${rtt}ms, holds ${stops}`);}near(N.replayLead(60,1010,90,0,false),10);near(N.replayLead(60,990,90,0,false),0);});
test('visual contact offsets are gradual, bounded and do not accumulate on a stale pose',()=>{const car=(x,h=0)=>({length:42,width:28,profile:{mass:1},netState:{x,y:0,a:0,height:h,db:true},netRender:{x,y:0,a:0,height:h,onBridge:true}});const c=car(0),d=car(10);let previous=0;for(let i=0;i<60;i++){const r=N.smoothVisualSeparation([c,d],1/60);a(r.count>0);a(Math.abs(c.netRender.x)<=1.5+1e-8);a(Math.abs(c.netRender.x-previous)<=1.5+1e-8);previous=c.netRender.x;}near(c.netState.x,0);near(d.netState.x,10);c.netRender={x:0,y:0,a:0,height:0,onBridge:false};c.netState.db=false;const r=N.smoothVisualSeparation([c,d],1/60);a.equal(r.count,0);near(c.netRender.x,0);const high=car(10,40),low=car(0,0);a.equal(N.smoothVisualSeparation([low,high],1/60).count,0);near(low.netRender.x,0);});
R22EE_CLIENT
for root in _site _site/lab-r22d; do
  node --check "$root/js/27c-garden-engine-adapter.js"
  node --check "$root/js/06-game-legacy.js"
  TTR_RULES="$root/js" TTR_CLIENT="$root" node --test "$RUNNER_TEMP/r22ee-garden.cjs" "$RUNNER_TEMP/r22ed-garage.cjs" "$RUNNER_TEMP/r22ed-visual.cjs"
done
node --check _site/lab-r22d/js/21-online-netcode.js
TTR_CLIENT=_site/lab-r22d node --test "$RUNNER_TEMP/r22ee-client.cjs" "$RUNNER_TEMP/ttr-r22ec-client-test.cjs" "$RUNNER_TEMP/ttr-r22eb-client-test.cjs" "$RUNNER_TEMP/ttr-r22e-client-test.cjs"
test "$(cat _site/version.txt)" = 'R22E-E-MAIN'
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-E-ALTARE-COLLAUDO'
TTR_R23_STEP_29

printf '%s\n' 'Applica R22E-E2 - verifica curva dopo coltello'
bash -e -o pipefail <<'TTR_R23_STEP_30'
set -euo pipefail
python3 - <<'R22EE2_BEFORE'
from pathlib import Path
import json,hashlib,os
root=Path('_site');Path(os.environ['RUNNER_TEMP'],'r22ee2-before.json').write_text(json.dumps({str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}))
R22EE2_BEFORE
cat > "$RUNNER_TEMP/r22ee2-patch.py" <<'R22EE2_PATCH'
from pathlib import Path
import sys,json,hashlib
mode=sys.argv[1]; root=Path(sys.argv[2]); path=root/('engine/js/06-game-legacy.js' if mode=='server' else 'js/06-game-legacy.js'); s=path.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
replace('function contactWithProp(c,o,previous=null){','''// R22E-E2: the knife grants a hop over jam, never a shortcut across the bend.
// Two directed, finite road cross-sections certify the actual swept path.
// Their half-width matches the existing 138u driving corridor plus 8u tolerance.
function knifeRouteBegin(c){
 const near=nearestTrackWindow(c,points,.747,.035),prior=c.lastValidPosition;
 const p=clamp(near.p-.006,.705,.741),fallback={...trackPoint(p),p,a:tangent(p),laps:c.lapsCompleted,flags:c.flags.slice(),mugApexPassed:!!c.mugApexPassed,elimDistance:c.elimDistance};
 const safe=prior&&prior.laps===c.lapsCompleted&&prior.p>=.695&&prior.p<=.747?{...prior,flags:prior.flags.slice()}:fallback;
 c.knifeRoute={lap:c.lapsCompleted,start:near.p,safe,gates:[false,false],missed:[false,false]};
 ttrRaceSafety.bridgeLog(c,'knife-launch',{anchor:safe.p});
}
function knifeRouteStep(c,old,near){
 const a=c.knifeRoute;if(!a)return 'none';
 if(c.lapsCompleted!==a.lap){c.knifeRoute=null;return 'none';}
 const step=Math.hypot(c.x-old.x,c.y-old.y),gates=[.805,.835];
 for(let i=0;i<gates.length;i++){
  const p=gates[i],q=trackPoint(p),angle=tangent(p),tx=Math.cos(angle),ty=Math.sin(angle);
  const u=(old.x-q.x)*tx+(old.y-q.y)*ty,v=(c.x-q.x)*tx+(c.y-q.y)*ty;
  if(u>=0&&v<0&&a.gates[i]&&Math.abs(near.p-p)<.025){const k=u/(u-v),x=old.x+(c.x-old.x)*k,y=old.y+(c.y-old.y)*k,lateral=-(x-q.x)*ty+(y-q.y)*tx;
   if(Math.abs(lateral)<=146){for(let j=i;j<gates.length;j++){a.gates[j]=false;a.missed[j]=false;}}}
  if(u<0&&v>=0){const k=-u/(v-u),x=old.x+(c.x-old.x)*k,y=old.y+(c.y-old.y)*k,lateral=-(x-q.x)*ty+(y-q.y)*tx;
   if(step<=40&&Math.abs(lateral)<=146&&Math.abs(near.p-p)<.025&&(i===0||a.gates[i-1])){if(!a.gates[i])ttrRaceSafety.bridgeLog(c,'knife-gate',{gate:i+1,lateral:+lateral.toFixed(1)});a.gates[i]=true;a.missed[i]=false;}
   else if(!a.gates[i])a.missed[i]=true;
  }
 }
 // Returning to the approach is allowed. A verified crossing clears only
 // after the full bend, not at landing. Collision/landing grace never grants a gate.
 if(!c.jump&&near.distance<=138&&near.p>=.68&&near.p<a.start-.027){c.knifeRoute=null;return 'none';}
 const missing=gates.findIndex((p,i)=>!a.gates[i]&&((near.p>=p+.018&&near.p<.995)||(near.p<.05&&a.missed[i])));
 if(missing>=0&&near.distance<=138){
  c.routeDecision={kind:'knife-curve-cut',gate:missing+1,gatePhase:gates[missing],candidatePhase:near.p,roadDistance:near.distance,airborne:!!c.jump};
  c.routePinch={phase:a.safe.p,safe:a.safe};c.offtrackEntry=a.safe;
  ttrRaceSafety.bridgeLog(c,'knife-curve-cut',{gate:missing+1,candidate:near.p});c.knifeRoute=null;return 'reject';
 }
 if(!c.jump&&a.gates.every(Boolean)&&near.distance<=138&&near.p>=.853&&near.p<.98){ttrRaceSafety.bridgeLog(c,'knife-curve-cleared');c.knifeRoute=null;}
 return 'none';
}
function contactWithProp(c,o,previous=null){''')
replace('c.jump=1.13;c.jumpTotal=1.13;c.jumpCd=1.54;c.knifeCd=1.2;', 'c.jump=1.13;c.jumpTotal=1.13;c.jumpCd=1.54;c.knifeCd=1.2;if(isBreakfast())knifeRouteBegin(c);')
replace('const routeCheck=junctionContinuity(c,near,oldX,oldY,dt);',"if(isBreakfast()&&c.knifeRoute&&knifeRouteStep(c,{x:oldX,y:oldY},nearestTrack(c,points))==='reject'){recoverCar(c,'knife-curve-cut');continue;}\n const routeCheck=junctionContinuity(c,near,oldX,oldY,dt);")
replace("function recoverCar(c,reason='edge'){", "function recoverCar(c,reason='edge'){c.knifeRoute=null;")
if mode=='client':
 replace("d.gameplayRevision==='R22E-E'","d.gameplayRevision==='R22E-E2'");replace("wireRevision:'R22E-E'","wireRevision:'R22E-E2'");s=s.replace('richiesto R22E-E.','richiesto R22E-E2.')
path.write_text(s)
if mode=='server':
 p=root/'server.js';s=p.read_text();assert s.count("gameplayRevision:'R22E-E'")==2;s=s.replace("gameplayRevision:'R22E-E'","gameplayRevision:'R22E-E2'");p.write_text(s)
 p=root/'engine/manifest.json';m=json.loads(p.read_text());m['modules']['06-game-legacy.js']=hashlib.sha256(path.read_bytes()).hexdigest();p.write_text(json.dumps(m,indent=2)+'\n')
R22EE2_PATCH
python3 "$RUNNER_TEMP/r22ee2-patch.py" main _site
python3 "$RUNNER_TEMP/r22ee2-patch.py" client _site/lab-r22d
python3 - <<'R22EE2_VERSION'
from pathlib import Path
import json,re,hashlib,os
for root,old,new,cache in [(Path('_site'),'R22E-E-MAIN','R22E-E2-MAIN','r22e-e2-main1'),(Path('_site/lab-r22d'),'R22E-E-ALTARE-COLLAUDO','R22E-E2-ALTARE-COLLAUDO','r22e-e2')]:
 assert (root/'version.txt').read_text().strip()==old
 p=root/'index.html';s=p.read_text();assert old in s;s=s.replace(old,new).replace('R22E-E collaudo','R22E-E2 collaudo')
 s,n=re.subn(r'(js/06-game-legacy\.js)(?:\?[^" ]+)?(?=")',lambda m:m[1]+'?v='+cache,s);assert n==1,(root,n);p.write_text(s)
 p=root/'js/06-game-legacy.js';s=p.read_text().replace(old,new);p.write_text(s)
 p=root/'manifest.webmanifest';v=json.loads(p.read_text());v.update(version=new,start_url='./?build='+cache)
 if root.name=='lab-r22d':v.update(name='Tiny Track Rivals R22E-E2 - Collaudo',description='Laboratorio multiplayer R22E-E2 - Altare Amsterdam')
 p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n');(root/'version.txt').write_text(new+'\n')
 if root.name=='lab-r22d':
  p=root/'connection-test.html';s=p.read_text();assert "d.gameplayRevision!=='R22E-E'" in s;p.write_text(s.replace('R22E-E','R22E-E2').replace('r22e-e1','r22e-e2'))
root=Path('_site');before=json.loads(Path(os.environ['RUNNER_TEMP'],'r22ee2-before.json').read_text());after={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}
allowed={'index.html','manifest.webmanifest','version.txt','js/06-game-legacy.js'};allowed|={'lab-r22d/'+p for p in allowed}|{'lab-r22d/connection-test.html'}
changed={k for k in before.keys()|after.keys() if before.get(k)!=after.get(k)};assert changed<=allowed,changed-allowed
assert {'js/06-game-legacy.js','lab-r22d/js/06-game-legacy.js'}<=changed
print('R22E-E2: sole modifiche autorizzate:',sorted(changed))
R22EE2_VERSION
cat > "$RUNNER_TEMP/r22ee2-knife.cjs" <<'R22EE2_TEST'
'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dir=path.resolve(process.env.TTR_RULES||path.join(__dirname,'server/engine/js')),core=path.resolve(process.env.TTR_CORE||path.join(dir,'01-core.js')),K=require(core),points=Array.from({length:520},(_,i)=>K.trackPoint(i/520));
const src=fs.readFileSync(path.join(dir,'06-game-legacy.js'),'utf8');
const logs=[];const ctx=vm.createContext({points,trackPoint:K.trackPoint,tangent:K.tangent,nearestTrackWindow:K.nearestTrackWindow,clamp:(v,l,h)=>Math.max(l,Math.min(h,v)),ttrRaceSafety:{bridgeLog:(c,k,e)=>logs.push({k,e})}});
vm.runInContext(src.slice(src.indexOf('function knifeRouteBegin('),src.indexOf('function contactWithProp(')),ctx);
function road(p,offset=0){const q=K.trackPoint(p),t=K.tangent(p);return {x:q.x-Math.sin(t)*offset,y:q.y+Math.cos(t)*offset};}
function start(offset=0){logs.length=0;const p=.742,c={...road(p,offset),p,lap:0,lapsCompleted:1,flags:[true,true,true],mugApexPassed:true,elimDistance:500,jump:1.13,lastValidPosition:{...road(.735),p:.735,a:K.tangent(.735),laps:1,flags:[true,true,true],mugApexPassed:true,elimDistance:456}};ctx.knifeRouteBegin(c);return c;}
function move(c,to){const old={x:c.x,y:c.y};Object.assign(c,to);return ctx.knifeRouteStep(c,old,K.nearestTrack(c,points));}
function follow(c,from,to,offset=0){for(let p=from;p<=to+.00001;p+=.0006){const result=move(c,road(p,offset));if(result==='reject')return result;c.jump=Math.max(0,c.jump-1/60);}return 'none';}
function chord(c,end){const from={x:c.x,y:c.y},target=road(end),steps=Math.ceil(Math.hypot(target.x-from.x,target.y-from.y)/4.3);for(let i=1;i<=steps;i++){const u=i/steps;const result=move(c,{x:from.x+(target.x-from.x)*u,y:from.y+(target.y-from.y)*u});if(result==='reject')return result;c.jump=Math.max(0,c.jump-1/60);}return 'none';}
test('normal knife jump follows road, including inner and outer legal lines',()=>{for(const offset of [0,-100,100,-125,125]){const c=start(offset);a.equal(follow(c,.7426,.875,offset),'none',`offset ${offset}`);a.equal(c.knifeRoute,null,`offset ${offset}`);a.deepEqual([...new Set(logs.filter(e=>e.k==='knife-gate').map(e=>e.e.gate))],[1,2]);}});
test('direct cut across jam curve is rejected and restores pre-launch checkpoint',()=>{for(const end of [.85,.86,.87,.88,.90]){const c=start();const result=chord(c,end);a.equal(result,'reject',`end ${end}`);a.equal(c.routePinch.safe.p,.735);a.equal(c.routePinch.safe.laps,1);a.equal(c.routePinch.safe.elimDistance,456);a.equal(c.routeDecision.kind,'knife-curve-cut');}});
test('legitimate shallow inside line remains allowed',()=>{const c=start();a.equal(chord(c,.83),'none');a.equal(follow(c,.8306,.875),'none');a.equal(c.knifeRoute,null);});
test('land before bend does not clear gate and subsequent direct cut remains blocked',()=>{const c=start();a.equal(follow(c,.7426,.771),'none');c.jump=0;a(c.knifeRoute);a.equal(chord(c,.875),'reject');});
test('collision grace does not legalize a direct curve cut',()=>{const c=start();c.impactGrace=2;c.respawnGrace=.5;a.equal(chord(c,.88),'reject');});
test('ordinary route is unaffected; launch and recovery wired into the production update',()=>{a.equal(ctx.knifeRouteStep({},{},{p:.85,distance:0}),'none');a.match(src,/if\(isBreakfast\(\)\)knifeRouteBegin\(c\)/);a.match(src,/knifeRouteStep\(c,\{x:oldX,y:oldY\},nearestTrack\(c,points\)\)==='reject'\)\{recoverCar\(c,'knife-curve-cut'\);continue;\}/);a(src.indexOf("recoverCar(c,'knife-curve-cut')")<src.indexOf('const routeCheck=junctionContinuity(c,near,oldX,oldY,dt);'));a.match(src,/function recoverCar\(c,reason='edge'\)\{c.knifeRoute=null;/);});
R22EE2_TEST
for root in _site _site/lab-r22d; do
  node --check "$root/js/06-game-legacy.js"
  TTR_RULES="$PWD/$root/js" node --test "$RUNNER_TEMP/r22ee2-knife.cjs"
done
test "$(cat _site/version.txt)" = 'R22E-E2-MAIN'
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-E2-ALTARE-COLLAUDO'
TTR_R23_STEP_30

printf '%s\n' 'Applica R22E-E3 - traffico CPU e supporto spazzolino'
bash -e -o pipefail <<'TTR_R23_STEP_31'
set -euo pipefail
python3 - <<'R22EE3_BEFORE'
from pathlib import Path
import json,hashlib,os
root=Path('_site');Path(os.environ['RUNNER_TEMP'],'r22ee3-before.json').write_text(json.dumps({str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}))
R22EE3_BEFORE
cat > "$RUNNER_TEMP/r22ee3-patch.py" <<'R22EE3_PATCH'
from pathlib import Path
import sys,json,hashlib
mode=sys.argv[1];root=Path(sys.argv[2]);js=root/('engine/js' if mode=='server' else 'js')
def edit(name,fn):
 p=js/name;s=p.read_text();new=fn(s);assert new!=s,name;p.write_text(new)
def rep(s,a,b):
 assert s.count(a)==1,(a[:120],s.count(a));return s.replace(a,b,1)
# Keep driver decisions and vehicle mechanics separate. Forward braking is never reverse.
helper='''// R22E-E3: honor AI throttle decisions offline as well as online.
// A short forward traffic prediction prevents repeated pushing of a slower car.
function cpuTrafficPace(c,ctl,cars,layerOf){
 if(c.reverseRecovery>0)return ctl;
 const speed=Math.max(0,c.speed||0),fx=Math.cos(c.a),fy=Math.sin(c.a);
 let cap=Infinity;
 if(!c.jump&&!c.bridgeTakeoff&&!c.bridgeFalling&&!c.bridgeMissActive&&!c.boxTransit&&!c.deskBridge&&!c.tableFalling){
  for(const o of cars){
   if(o===c||o.done||o.eliminated||o.tableFalling>0||o.bridgeFalling>0||o.boxTransit||o.deskBridge)continue;
   const dx=o.x-c.x,dy=o.y-c.y,forward=dx*fx+dy*fy,side=-dx*fy+dy*fx;
   if(forward<=0||forward>170||Math.abs(side)>85)continue;
   if(Math.abs(layerOf(c)-layerOf(o))>15)continue;
   const cos=Math.cos(o.a-c.a),sin=Math.sin(o.a-c.a),
    halfL=((c.length||45)+(o.length||45)*Math.abs(cos)+(o.width||30)*Math.abs(sin))*.5,
    halfW=((c.width||30)+(o.width||30)*Math.abs(cos)+(o.length||45)*Math.abs(sin))*.5;
   const gap=forward-halfL,otherV=Math.max(0,(o.speed||0)*cos+(o.hitVX||0)*fx+(o.hitVY||0)*fy+(o.skidVX||0)*fx+(o.skidVY||0)*fy);
   const closing=Math.max(0,speed+(c.hitVX||0)*fx+(c.hitVY||0)*fy-otherV);
   const horizon=Math.min(.38,Math.max(.06,gap/Math.max(1,closing))),
    otherSide=(o.speed||0)*sin-(o.hitVX||0)*fy+(o.hitVY||0)*fx-(o.skidVX||0)*fy+(o.skidVY||0)*fx,
    ownSide=-(c.hitVX||0)*fy+(c.hitVY||0)*fx-(c.skidVX||0)*fy+(c.skidVY||0)*fx,
    projectedSide=side+(otherSide-ownSide)*horizon;
   // A clear adjacent lane remains free for overtaking. Only the swept overlap matters.
   if(Math.abs(side)>halfW+3&&Math.abs(projectedSide)>halfW+3&&Math.sign(side)===Math.sign(projectedSide))continue;
   if(gap>Math.max(18,closing*.32+closing*closing/650+8))continue;
   const desired=Math.max(0,Math.min(otherV+(gap-8)*2.1,Math.sqrt(Math.max(0,otherV*otherV+2*320*Math.max(0,gap-8)))));
   cap=Math.min(cap,desired);
  }
 }
 const trafficBrake=speed>cap+5,trafficCoast=speed>=cap-2;
 const brake=speed>7&&(!!ctl.brake||trafficBrake);
 const gas=!brake&&!ctl.brake&&!trafficCoast&&!!ctl.gas;
 return {...ctl,gas,brake,reverseActive:false,reverseDenied:false};
}
'''
def legacy(s):
 s=rep(s,'function inputFor(c){',helper+'function inputFor(c){')
 a=" const ctl=inputForBase(c),human=race.mode==='online'?!!onlineSession?.members[c.id]:c===race.player;"
 s=rep(s,a,a+'''
 // Keep the existing ramp launch/flight control; no new braking in a committed jump.
 if(!human&&Array.isArray(race.cars)&&!(c.reverseRecovery>0)&&['colazione-turbo','bagno-sprint','playroom-panic'].includes(race.trackId)&&!c.bridgeTakeoff&&!(c.jump>0))return cpuTrafficPace(c,ctl,race.cars,o=>Base.contactHeight(o,collisionSurface(o)));
''')
 # all offline and online clients: don't replace the brush's own centring plan with generic surface avoidance.
 if ' // The mandatory narrow toothbrush already has its own hazard-aware driver.' in s:
  s=rep(s,"if(race.mode==='online'&&isBath()&&!onlineSession?.members[c.id]&&!c.onBridge)","if(isBath()&&(race.mode==='online'?!onlineSession?.members[c.id]:c!==race.player)&&!c.onBridge)")
 else:
  s=rep(s,'function inputForBase(c){const ctl=ttrRaceDrivers.inputFor(c);',"function inputForBase(c){const ctl=ttrRaceDrivers.inputFor(c);if(isBath()&&(race.mode==='online'?!onlineSession?.members[c.id]:c!==race.player)&&!c.onBridge){const p=c.routeStableP??c.p;if(p>D.brush.start-.065&&p<D.brush.end+.008)return ctl;}")
 # Avoid another attempt in the same lap after an actual bath shortcut fall; player unaffected.
 s=rep(s,' const result=ttrRaceSafety.recoverCar(c,reason);', ''' const result=ttrRaceSafety.recoverCar(c,reason);
 if(isBath()&&(race.mode==='online'?!onlineSession?.members[c.id]:c!==race.player)){
  if(reason==='bath-shortcut-fall'||reason==='bath-shortcut-cut'||reason==='bath-water'){
   c.deskTry=false;c.bathChoicePending=false;c.deskChoiceVisit=(race.elim?.round||0)+':'+c.lapsCompleted;c.aiPassUntil=0;c.aiPassCooldown=race.time+4;
  }
 }
''')
 # Preserve the penalty, but attach the actual reason to the report (not a stale orange-route flag).
 s=rep(s,"if(a.elapsed>3.5){ttrRaceSafety.bridgeLog(c,'illegal-return'", "if(a.elapsed>3.5){c.routeDecision={kind:'breakfast-bridge-illegal-return',mainP:main.p,roadDistance:main.distance,anchor:a.safe.p,elapsed:a.elapsed,travel:a.travel};ttrRaceSafety.bridgeLog(c,'illegal-return'")
 if mode=='client':
  s=rep(s,"d.gameplayRevision==='R22E-E2'","d.gameplayRevision==='R22E-E3'");s=rep(s,"wireRevision:'R22E-E2'","wireRevision:'R22E-E3'");s=s.replace('richiesto R22E-E2.','richiesto R22E-E3.')
 return s
edit('06-game-legacy.js',legacy)
# One shared brush support envelope for physics and rendering. Only +4u beyond previous support.
def brush(s):
 s=rep(s,'Math.abs(q.side)>brushRampHalf(q.u)+3','Math.abs(q.side)>brushLimit(c,q.u)')
 s=rep(s,'function brushLimit(c,u){return brushRampHalf(u)+4;}','function brushLimit(c,u){return brushRampHalf(u)+8;}')
 return s
edit('17-bagno-sprint-track.js',brush)
def bath(s):
 # Apply early centreline steering on the brush in every mode; retain stricter online speed cap.
 if "race.mode==='online'?.065:.045" in s:
  s=rep(s,"race.mode==='online'?.065:.045",'.065')
  s=rep(s,"race.mode==='online'?(q.u+.33)/.24:(q.u+.28)/.21",'(q.u+.33)/.24')
 else:
  s=rep(s,"race.mode==='online'?.035:.045",'.065')
  s=rep(s,"race.mode==='online'?(q.u+.20)/.16:(q.u+.28)/.21",'(q.u+.33)/.24')
 # alignment safety after all hard-level gains (including offline); no extra speed cap when aligned offline.
 a='  const brake=c.speed>desired+(brushApproach?5:12)&&c.speed>(brushApproach?8:70);'
 s=rep(s,a,'''  if(brushApproach){const z=D.brushContact(c),heading=Math.abs(K.angleDiff(c.a,brushAxis)),off=Math.abs(z.side);const safe=off>38||heading>.45?125:off>20||heading>.22?165:Infinity;desired=Math.min(desired,safe,c.bathRejoinUntil>race.time?150:Infinity);}
  if(c.onBridge||c.deskTry){const z=D.shortcutNearest(c);if(Math.abs(d)>.28||z.distance>28)desired=Math.min(desired,145);}
'''+a)
 return s
edit('17b-bagno-sprint-rules.js',bath)
if mode=='server':
 p=root/'server.js';s=p.read_text();assert s.count("gameplayRevision:'R22E-E2'")==2;p.write_text(s.replace("gameplayRevision:'R22E-E2'","gameplayRevision:'R22E-E3'"));p=root/'engine/manifest.json';m=json.loads(p.read_text());
 for n in ['06-game-legacy.js','17-bagno-sprint-track.js','17b-bagno-sprint-rules.js']:m['modules'][n]=hashlib.sha256((js/n).read_bytes()).hexdigest()
 p.write_text(json.dumps(m,indent=2)+'\n')
R22EE3_PATCH
python3 "$RUNNER_TEMP/r22ee3-patch.py" main _site
python3 "$RUNNER_TEMP/r22ee3-patch.py" client _site/lab-r22d
python3 - <<'R22EE3_VERSION'
from pathlib import Path
import json,re,hashlib,os
modules=['06-game-legacy.js','17-bagno-sprint-track.js','17b-bagno-sprint-rules.js']
for root,old,new,cache in [(Path('_site'),'R22E-E2-MAIN','R22E-E3-MAIN','r22e-e3-main1'),(Path('_site/lab-r22d'),'R22E-E2-ALTARE-COLLAUDO','R22E-E3-ALTARE-COLLAUDO','r22e-e3')]:
 assert (root/'version.txt').read_text().strip()==old
 p=root/'index.html';s=p.read_text();assert old in s;s=s.replace(old,new).replace('R22E-E2 collaudo','R22E-E3 collaudo')
 for name in modules:
  s,n=re.subn(r'(js/'+re.escape(name)+r')(?:\?[^" ]+)?(?=")',lambda m:m[1]+'?v='+cache,s);assert n==1,(root,name,n)
 p.write_text(s)
 p=root/'js/06-game-legacy.js';s=p.read_text().replace(old,new);p.write_text(s)
 p=root/'manifest.webmanifest';v=json.loads(p.read_text());v.update(version=new,start_url='./?build='+cache)
 if root.name=='lab-r22d':v.update(name='Tiny Track Rivals R22E-E3 - Collaudo',description='Laboratorio multiplayer R22E-E3 - Altare Amsterdam')
 p.write_text(json.dumps(v,ensure_ascii=False,indent=2)+'\n');(root/'version.txt').write_text(new+'\n')
 if root.name=='lab-r22d':
  p=root/'connection-test.html';s=p.read_text();assert "d.gameplayRevision!=='R22E-E2'" in s;p.write_text(s.replace('R22E-E2','R22E-E3').replace('r22e-e2','r22e-e3'))
root=Path('_site');before=json.loads(Path(os.environ['RUNNER_TEMP'],'r22ee3-before.json').read_text());after={str(p.relative_to(root)):hashlib.sha256(p.read_bytes()).hexdigest() for p in root.rglob('*') if p.is_file()}
allowed={'index.html','manifest.webmanifest','version.txt'}|{'js/'+m for m in modules};allowed|={'lab-r22d/'+p for p in allowed}|{'lab-r22d/connection-test.html'}
changed={k for k in before.keys()|after.keys() if before.get(k)!=after.get(k)};assert changed<=allowed,changed-allowed
assert {prefix+'js/'+m for prefix in ['','lab-r22d/'] for m in modules}<=changed
print('R22E-E3: sole modifiche autorizzate:',sorted(changed))
R22EE3_VERSION
cat > "$RUNNER_TEMP/r22ee3-traffic.cjs" <<'R22EE3_TEST'
'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.env.TTR_RULES||path.resolve('engine/js');
const ctx=vm.createContext({console});ctx.window=ctx;
for(const f of ['01-core.js','17-bagno-sprint-track.js','17b-bagno-sprint-rules.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const src=fs.readFileSync(path.join(root,'06-game-legacy.js'),'utf8'),begin=src.indexOf('function cpuTrafficPace('),end=src.indexOf('\nfunction inputFor(c){',begin);a(begin>=0&&end>begin);vm.runInContext(src.slice(begin,end),ctx);
const K=ctx.TTRCore,D=ctx.TTRBathTrack,R=ctx.TTRBathRules;
const car=(v={})=>({id:0,x:0,y:0,a:0,p:0,speed:210,profile:{max:257,acc:130},width:27.235,length:40.874,jump:0,jumpCd:0,flags:[true,true,true],lapsCompleted:0,...v});
const ctrl={steer:0,gas:true,brake:false};const pace=(c,others=[],ctl=ctrl)=>ctx.cpuTrafficPace(c,ctl,[c,...others],o=>o.height||0);
test('AI honors braking and coasting even in offline mode; reverse is explicit only',()=>{const c=car();a.equal(pace(c,[],{...ctrl,brake:true}).brake,true);a.equal(pace(c,[],{...ctrl,gas:false}).gas,false);a.equal(pace({...c,speed:0},[],{...ctrl,brake:true}).brake,false);a.equal(pace({...c,reverseRecovery:1},[],{...ctrl,brake:true}).brake,true);});
test('slow leader in swept lane induces braking; clear passing lane and different height do not',()=>{const c=car(),o=car({id:1,x:58,speed:80});a.equal(pace(c,[o]).brake,true);a.equal(pace(c,[{...o,y:75}]).gas,true);a.equal(pace(c,[{...o,height:60}]).gas,true);a.equal(pace(c,[{...o,x:-45}]).gas,true);a.equal(pace(c,[{...o,speed:255}]).gas,true);});
test('approaching stopped traffic never selects reverse even after 180 frames',()=>{const c=car({speed:70}),o=car({id:1,x:50,speed:0});let brake=0;for(let i=0;i<180;i++){const ctl=pace(c,[o]);if(ctl.brake)brake++;c.speed=K.stepDriveSpeed(c.speed,ctl,1/60,c.profile);a(c.speed>=0);c.x+=c.speed/60;}a(brake>0);a(c.x<o.x);a(c.speed<8);});
test('human path retains the original reverse adapter; only selected CPU modes use pacing',()=>{a.match(src,/if\(!human&&[^\n]+return cpuTrafficPace/);a.match(src,/const requested=human\?!!ctl\.brake:c\.reverseRecovery>0/);a.match(src,/K\.reverseOnlyControl\(c\.speed/);});
function brushAt(u,side){const {P,Q,length:L}=D.brush;return {x:P.x+(Q.x-P.x)*u-(Q.y-P.y)/L*side,y:P.y+(Q.y-P.y)*u+(Q.x-P.x)/L*side};}
const SND={sfx(){}};function check(c,old){let failures=[];const ok=R.environment(c,old,1/60,{time:37.083,player:c},(_,reason)=>failures.push(reason),SND);return {ok,failures};}
test('recorded near-edge brush coordinates keep physical and visual support, no teleport',()=>{const c=car({x:2423.19,y:597.57,p:.22956069236119436,routeStableP:.22956069236119436,speed:242,bathBrushOff:.15,a:Math.atan2(D.brush.Q.y-D.brush.P.y,D.brush.Q.x-D.brush.P.x)});const q=D.brushContact(c);a(Math.abs(q.side)>D.brushRampHalf(q.u)+4);a(D.brushSupported(c));a(D.brushPose(c).above);const x=c.x,y=c.y;const res=check(c,{x:2419.3,y:596.1});a(res.ok,JSON.stringify(res));a.equal(c.bathBrushOff,0);a.equal(c.x,x);a.equal(c.y,y);});
test('a real departure from the brush still fails; no height outside support',()=>{const p=(D.brush.start+D.brush.end)/2,c=car({...brushAt(.50,90),p,routeStableP:p,bathBrushOff:.15});a(!D.brushSupported(c));a(!D.brushPose(c).above);const res=check(c,{x:c.x-2,y:c.y});a.equal(res.ok,false);a.equal(res.failures[0],'bath-toothbrush-fall');});
test('support and visual elevation use the same boundary across the narrow deck',()=>{for(const u of [.14,.25,.398,.5,.75,.9,.95])for(const offset of [-.01,.01]){const p=D.brush.start+(D.brush.end-D.brush.start)*u;const c=car({...brushAt(u,D.brushLimit(null,u)+offset),p,routeStableP:p});a.equal(D.brushSupported(c),D.brushPose(c).above,`${u}/${offset}`);}});
test('bath CPU is aligned earlier offline too; reattempt after a true failure remains disabled',()=>{const b=fs.readFileSync(path.join(root,'17b-bagno-sprint-rules.js'),'utf8');a.match(b,/brushApproach=!c\.onBridge&&p>D\.brush\.start-\(\.065\)/);a.match(src,/if\(reason==='bath-shortcut-fall'\|\|reason==='bath-shortcut-cut'\|\|reason==='bath-water'\)/);a.match(src,/c\.deskChoiceVisit=\(race\.elim\?\.round\|\|0\)\+':'\+c\.lapsCompleted/);});

test('Market keeps its dedicated pacing rather than a generic traffic stop',()=>{a.match(src,/\['colazione-turbo','bagno-sprint','playroom-panic'\]\.includes\(race.trackId\)/);});
R22EE3_TEST
for root in _site _site/lab-r22d; do
  for f in 06-game-legacy.js 17-bagno-sprint-track.js 17b-bagno-sprint-rules.js; do node --check "$root/js/$f"; done
  TTR_RULES="$PWD/$root/js" node --test "$RUNNER_TEMP/r22ee3-traffic.cjs" "$RUNNER_TEMP/r22ee2-knife.cjs"
done
test "$(cat _site/version.txt)" = 'R22E-E3-MAIN'
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-E3-ALTARE-COLLAUDO'
TTR_R23_STEP_31

printf '%s\n' 'Applica R23 Gameplay and Circuit Polish (solo client principale)'
bash -e -o pipefail <<'TTR_R23_STEP_32'
set -euo pipefail
test "$(cat _site/version.txt)" = 'R22E-E3-MAIN'
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-E3-ALTARE-COLLAUDO'
test -d "$RUNNER_TEMP/r23-polish/payload"
(cd _site && sha256sum -c "$RUNNER_TEMP/r23-polish/baseline.sha256")
cp -a "$RUNNER_TEMP/r23-polish/payload/." _site/
(cd _site && sha256sum -c "$RUNNER_TEMP/r23-polish/payload.sha256")
while IFS= read -r -d '' file; do node --check "$file"; done < <(find "$RUNNER_TEMP/r23-polish/payload/js" -name '*.js' -print0)
TTR_RULES="$PWD/_site/js" node --test "$RUNNER_TEMP/r23-polish/r23-tests.cjs"
test "$(cat _site/version.txt)" = 'R23-POLISH-MAIN'
test "$(cat _site/lab-r22d/version.txt)" = 'R22E-E3-ALTARE-COLLAUDO'
TTR_R23_STEP_32

test "$(cat _site/version.txt)" = R23-POLISH-MAIN
test "$(cat _site/lab-r22d/version.txt)" = R22E-E3-ALTARE-COLLAUDO
