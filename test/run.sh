#!/bin/bash
# 모든 시험을 한꺼번에 돌립니다(1분 안팎). 필요한 것: node + playwright, 그리고 PY에 pandas numpy matplotlib openpyxl scikit-learn이 설치된 파이썬
# 예: python3 -m venv /tmp/v && /tmp/v/bin/pip install pandas numpy matplotlib openpyxl scikit-learn && PY=/tmp/v/bin/python bash test/run.sh
cd "$(dirname "$0")"; PY=${PY:-python3}; O=$(mktemp -d); bash ../android/release.sh > /dev/null
(node dump.js 80 "$O/d.json" && "$PY" check.py "$O/d.json") > "$O/gen" 2>&1 & P="$!"
(node blocks.js 25 "$O/b.json" && "$PY" blocks.py "$O/b.json") > "$O/blocks" 2>&1 & P="$P $!"
for i in 0 1 2; do timeout 110 node content.js $i 3 > "$O/content$i" 2>&1 & P="$P $!"; done
for i in m d; do ONLY=$i timeout 110 node ui.js games $SHOTS > "$O/games$i" 2>&1 & P="$P $!"; done
for i in flow app look quiz code tap walk fig; do timeout 110 node ui.js $i $SHOTS > "$O/$i" 2>&1 & P="$P $!"; done
R=0; for p in $P; do wait "$p" || R=1; done
tail -n 40 "$O"/{gen,blocks,content0,content1,content2,flow,app,look,quiz,gamesm,gamesd,code,tap,walk,fig}; [ $R = 0 ] && echo "모두 통과" || echo "실패가 있습니다"; exit $R
