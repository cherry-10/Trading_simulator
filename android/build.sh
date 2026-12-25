#!/usr/bin/env bash
# Builds nifty-practice.apk with the plain Android tools. Usage: android/build.sh <version number>
set -euo pipefail
cd "$(dirname "$0")"
N=${1:-1}; T="$ANDROID_HOME/build-tools/35.0.0"; J="$ANDROID_HOME/platforms/android-35/android.jar"
rm -rf out; mkdir -p out/classes
"$T/aapt2" compile --dir res -o out/res.zip
"$T/aapt2" link -o out/base.apk -I "$J" --manifest AndroidManifest.xml --java out/gen --min-sdk-version 24 --target-sdk-version 35 --version-code "$N" --version-name "1.$N" out/res.zip
javac -nowarn --release 11 -classpath "$J" -d out/classes $(find src out/gen -name '*.java')
"$T/d8" --release --min-api 24 --lib "$J" --output out $(find out/classes -name '*.class')
(cd out && zip -q base.apk classes.dex)
"$T/zipalign" -f 4 out/base.apk out/aligned.apk
KEY=${KEYSTORE:-out/key.jks}
[ -f "$KEY" ] || keytool -genkeypair -keystore "$KEY" -storepass android -alias app -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Nifty Practice"
"$T/apksigner" sign --ks "$KEY" --ks-pass pass:android --out out/nifty-practice.apk out/aligned.apk
"$T/apksigner" verify --print-certs out/nifty-practice.apk
