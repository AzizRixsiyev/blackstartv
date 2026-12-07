#!/bin/bash
# Black Star Ko'zoynak APK yig'ish. Ishlatish: KS_PASS=... ./build.sh
set -e
cd "$(dirname "$0")/apk"
SDK=${ANDROID_HOME:-~/android-sdk}
BT=$SDK/build-tools/35.0.0; AJ=$SDK/platforms/android-34/android.jar
rm -rf build assets && mkdir -p build/res build/gen build/classes build/dex assets
cp ../www/* assets/
$BT/aapt2 compile --dir res -o build/res/res.zip
$BT/aapt2 link -o build/base.apk -I $AJ --manifest AndroidManifest.xml -A assets --java build/gen build/res/res.zip
javac -g:source,lines -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath $AJ -classpath $AJ:$BT/core-lambda-stubs.jar -d build/classes build/gen/uz/blackstar/kozoynak/R.java src/uz/blackstar/kozoynak/*.java
(cd build/classes && jar cf ../classes.jar .) && $BT/d8 --lib $AJ --min-api 26 --output build/dex build/classes.jar
cp build/base.apk build/unsigned.apk && (cd build/dex && zip -q ../unsigned.apk classes.dex)
$BT/zipalign -f -p 4 build/unsigned.apk build/aligned.apk
$BT/apksigner sign --ks ../kozoynak.keystore --ks-pass pass:$KS_PASS --key-pass pass:$KS_PASS --out ../../BlackStarKozoynak.apk build/aligned.apk
rm -rf assets
echo "OK: kozoynak/BlackStarKozoynak.apk"
