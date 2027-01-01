#!/bin/bash
# 필요: aapt zipalign apksigner dalvik-exchange android-sdk-platform-23, JDK
set -e
cd "$(dirname "$0")"; J=/usr/lib/android-sdk/platforms/android-23/android.jar
# 컴파일할 때만 필요한 안드로이드 14 클래스
A34=${A34:-android34.jar}; [ -f "$A34" ] || curl -sSfo "$A34" https://repo1.maven.org/maven2/org/robolectric/android-all/14-robolectric-10818077/android-all-14-robolectric-10818077.jar
# 지난 빌드와 섞이지 않게 매번 새 임시 폴더에 만든다
OUT=$(mktemp -d); mkdir -p "$OUT/classes" "$OUT/assets" "$OUT/dex" "$OUT/gen"
cp boot.html "$OUT"/assets/index.html
# 학습 화면을 파일 하나로 묶는다. 인터넷 글꼴은 빼고 음성 연결부(app.js)를 넣는다
python3 pack.py ../index.html "$OUT"/assets/app.html
N=$(sed -nE 's/.*const VER="[^"]+", BUILD=([0-9]+);.*/\1/p' ../index.html); [ -n "$N" ]
cp -r res "$OUT"/res
# 업데이트 주소는 update-url.txt에 적는다(끝에 / 포함). 비어 있으면 자동 업데이트를 하지 않는다
echo "<?xml version=\"1.0\" encoding=\"utf-8\"?><resources><string name=\"update_url\">$(cat update-url.txt)</string><integer name=\"content\">$N</integer></resources>" > "$OUT"/res/values/update.xml
aapt package -f -m -J "$OUT"/gen -M AndroidManifest.xml -S "$OUT"/res -I $A34
javac -nowarn -source 8 -target 8 -bootclasspath "$A34:$J" -d "$OUT"/classes src/kr/kaiwa/english/*.java "$OUT"/gen/kr/kaiwa/english/R.java 2>&1 | { grep -v -i "picked\|warning" || true; }
[ -f "$OUT"/classes/kr/kaiwa/english/MainActivity.class ]
dalvik-exchange --dex --min-sdk-version=24 --output="$OUT"/dex/classes.dex "$OUT"/classes
aapt package -f -M AndroidManifest.xml -S "$OUT"/res -A "$OUT"/assets -I $A34 -F "$OUT"/raw.apk
(cd "$OUT"/dex && aapt add ../raw.apk classes.dex >/dev/null)
zipalign -f 4 "$OUT"/raw.apk "$OUT"/aligned.apk
apksigner sign --ks key/kaiwa.jks --ks-pass file:key/password.txt --out kaiwa.apk "$OUT"/aligned.apk
apksigner verify --verbose kaiwa.apk
