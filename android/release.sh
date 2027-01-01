#!/bin/bash
# 앱이 내려받을 파일을 release/ 에 만듭니다. 새로 빌드한 앱이 있으면 설치 파일도 바꿉니다.
set -euo pipefail; cd "$(dirname "$0")"; mkdir -p ../release
python3 pack.py ../release/content.json
if [ -f build/python-haru.apk ]; then
  cp build/python-haru.apk ../release/
  sed -nE 's/.*versionCode="([0-9]+)" android:versionName="([^"]+)".*/\1 \2/p' AndroidManifest.xml > ../release/apk.txt
fi
read -r C V < ../release/apk.txt
N=$(sed -nE 's/^const VER=([0-9]+);.*/\1/p' ../index.html); [ -n "$N" ]
SHA=$(sha256sum ../release/content.json | cut -d' ' -f1)
echo "{\"n\":$N,\"sha\":\"$SHA\",\"min\":$(cat min.txt),\"apk\":$C,\"apkVer\":\"$V\"}" | tee ../release/update.json
