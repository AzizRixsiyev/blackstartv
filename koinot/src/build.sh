#!/bin/bash
# Koinot Kitobi APK yig'ish. Ishlatish: KS_PASS=... ./build.sh  (apk/ ichida assets/index.html bo'lishi kerak)
set -e
cd "$(dirname "$0")"
rm -rf apk/assets/*.js apk/assets/index.html && cp -r www/. apk/assets/
cd apk
BT=${ANDROID_HOME:-~/android-sdk}/build-tools/34.0.0; AJ=${ANDROID_HOME:-~/android-sdk}/platforms/android-34/android.jar
rm -rf build && mkdir -p build/res build/gen build/classes build/dex
$BT/aapt2 compile --dir res -o build/res/res.zip
$BT/aapt2 link -o build/base.apk -I $AJ --manifest AndroidManifest.xml -A assets --java build/gen build/res/res.zip
javac -nowarn -source 8 -target 8 -bootclasspath $AJ -classpath $AJ -d build/classes build/gen/uz/koinotkitobi/R.java src/uz/koinotkitobi/*.java
(cd build/classes && jar cf ../classes.jar .) && $BT/d8 --lib $AJ --min-api 24 --output build/dex build/classes.jar
cp build/base.apk build/unsigned.apk && (cd build/dex && zip -q ../unsigned.apk classes.dex)
$BT/zipalign -f -p 4 build/unsigned.apk build/aligned.apk
$BT/apksigner sign --ks ../koinot.keystore --ks-pass pass:$KS_PASS --key-pass pass:$KS_PASS --out ../KoinotKitobi.apk build/aligned.apk
echo "OK: KoinotKitobi.apk"
