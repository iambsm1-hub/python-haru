#!/bin/bash
# 설치 파일(build/python-haru.apk)을 만듭니다.
# 필요한 것(우분투): apt install aapt apksigner zipalign dalvik-exchange libandroid-23-java default-jdk
set -euo pipefail; cd "$(dirname "$0")"
JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
[ -f key/key.jks ] || { echo "android/key/ 에 서명 열쇠(key.jks, key.pass)를 넣어 주세요."; exit 1; }
rm -rf build; mkdir -p build/cls build/gen build/assets build/res
cp ../*.html ../*.js ../mono.woff2 build/assets/; cp -r ../py build/assets/; cp -r res/. build/res/
VER=$(sed -nE 's/^const VER=([0-9]+);.*/\1/p' ../index.html); [ -n "$VER" ]
echo "<resources><string name=\"update_url\">$(cat update-url.txt)</string><integer name=\"content\">$VER</integer></resources>" > build/res/values/update.xml
aapt2 compile --dir build/res -o build/res.zip
aapt2 link -o build/a.apk -I $JAR --manifest AndroidManifest.xml -A build/assets --java build/gen -0 wasm --auto-add-overlay build/res.zip
javac -nowarn --release 8 -cp $JAR -d build/cls $(find src build/gen -name '*.java')
dalvik-exchange --dex --min-sdk-version=26 --output=build/classes.dex build/cls
(cd build && zip -q a.apk classes.dex)
zipalign -f -p 4 build/a.apk build/b.apk
apksigner sign --ks key/key.jks --ks-pass file:key/key.pass --out build/python-haru.apk build/b.apk
apksigner verify --print-certs build/python-haru.apk | grep "SHA-256"
aapt dump badging build/python-haru.apk | grep -iE "^package|sdk|permission"
