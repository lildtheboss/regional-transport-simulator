#!/usr/bin/env bash
# Builds dist/mon-petit-quartier.apk: the offline game inside a small Android app (android/).
# Needs: Python 3, a JDK, and the Android build tools from Ubuntu/Debian:
#   sudo apt-get install aapt zipalign apksigner android-sdk-platform-23 dalvik-exchange
# Signing key: android/release.keystore (created on first build, NOT committed).
#   Keep it safe: Android only installs an update over an existing install when it is signed with the same key.
#   Use another key with KEYSTORE=/path/to/key.keystore KEY_ALIAS=... KEY_PASS=...
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT="$PWD"
SDK_JAR="${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}"
BUILD="$ROOT/android/build"
KEYSTORE="${KEYSTORE:-$ROOT/android/release.keystore}"
KEY_ALIAS="${KEY_ALIAS:-monpetitquartier}"
KEY_PASS="${KEY_PASS:-monpetitquartier}"
OUT="$ROOT/dist/mon-petit-quartier.apk"

for t in aapt zipalign apksigner dalvik-exchange javac keytool python3; do command -v "$t" >/dev/null || { echo "missing tool: $t"; exit 1; }; done
[ -f "$SDK_JAR" ] || { echo "missing $SDK_JAR (apt-get install android-sdk-platform-23)"; exit 1; }

echo "1/6 single-file game"
python3 tools/build-single.py
case "$BUILD" in "$ROOT"/android/build) [ -d "$BUILD" ] && find "$BUILD" -mindepth 1 -delete ;; esac
mkdir -p "$BUILD/assets" "$BUILD/classes" "$BUILD/dex"
cp dist/mon-petit-quartier.html "$BUILD/assets/index.html"

echo "2/6 compile Java"
javac -nowarn -source 8 -target 8 -bootclasspath "$SDK_JAR" -classpath "$SDK_JAR" -d "$BUILD/classes" $(find android/src -name '*.java') 2>&1 | grep -v -e 'bootstrap classpath' -e 'source value 8' -e 'target value 8' -e 'warnings' -e 'To suppress' || true
[ -n "$(find "$BUILD/classes" -name '*.class')" ] || { echo "javac failed"; exit 1; }

echo "3/6 dex"
dalvik-exchange --dex --min-sdk-version=21 --output="$BUILD/dex/classes.dex" "$BUILD/classes"

# version from js/core/version.js: 1.5.0 → versionName 1.5.0, versionCode 10500 (must grow with every release)
VERSION="$(python3 -c "import re;print(re.search(r\"ARA.VERSION = '([0-9.]+)'\", open('js/core/version.js').read()).group(1))")"
VCODE="$(python3 -c "a=('$VERSION'.split('.')+['0','0'])[:3];print(int(a[0])*10000+int(a[1])*100+int(a[2]))")"
echo "4/6 package (version $VERSION, code $VCODE)"
aapt package -f --version-code "$VCODE" --version-name "$VERSION" -M android/AndroidManifest.xml -S android/res -A "$BUILD/assets" -I "$SDK_JAR" -F "$BUILD/unsigned.apk"
(cd "$BUILD/dex" && aapt add "$BUILD/unsigned.apk" classes.dex >/dev/null)

echo "5/6 align"
zipalign -f -p 4 "$BUILD/unsigned.apk" "$BUILD/aligned.apk"

echo "6/6 sign"
if [ ! -f "$KEYSTORE" ] && [ -z "${NEW_KEY:-}" ]; then
  echo "Signing key not found: $KEYSTORE"
  echo "Put the key you saved (mon-petit-quartier-signing.keystore) there. A NEW key makes Android refuse the update,"
  echo "so the old app would have to be uninstalled, which deletes its progress. To start fresh anyway: NEW_KEY=1 bash tools/build-apk.sh"
  exit 1
fi
if [ ! -f "$KEYSTORE" ]; then
  keytool -genkeypair -keystore "$KEYSTORE" -alias "$KEY_ALIAS" -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass "$KEY_PASS" -keypass "$KEY_PASS" -dname "CN=Mon petit quartier, O=Tutor, C=CA" >/dev/null 2>&1
  echo "   created signing key $KEYSTORE (keep a copy)"
fi
apksigner sign --ks "$KEYSTORE" --ks-key-alias "$KEY_ALIAS" --ks-pass "pass:$KEY_PASS" --key-pass "pass:$KEY_PASS" --out "$OUT" "$BUILD/aligned.apk"
apksigner verify "$OUT"
echo "built $OUT ($(du -h "$OUT" | cut -f1))"
