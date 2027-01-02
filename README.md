# 영어 매일 회화

기초부터 쌓는 영어 학습 화면과, 그것을 담은 안드로이드 앱입니다.

**앱 설치:** 휴대전화에서 [english-kaiwa.apk](https://github.com/iambsm1-hub/english-kaiwa/raw/main/release/english-kaiwa.apk)를 받아 엽니다. 한 번 설치하면 새 내용은 앱을 열 때 자동으로 받습니다.

- `index.html`: 학습 화면. `dialogs.js` 회화, `chapters.js` 챕터 순서와 단어·문법, `more.js` 챕터마다 더한 단어·두 번째 문법·응용 대화와 단어 그림, `plus.js` 뒤에 더한 챕터·단어·예문과 시험 학습 단계, `exam.js` 말하기 시험과 그림(`toeic.js` TOEIC Speaking 형식 6~20회 문제), `opic.js` OPIc 형식 20회 문제, `voca.js` 필수 단어 5,000개(자주 쓰는 순서, 뜻과 예문), `phrase.js` 생활 표현 300개(구동사와 관용 표현, 상황별 30칸), `pron.js` 발음 연습(짝 단어, 이어지는 소리), `drill.js` 같은 틀로 도는 다른 연습(불규칙 동사, 숫자 듣기), `story.js` 짧은 이야기(수준별로 듣고, 문제 셋을 풀고, 읽는다. 더하는 법은 파일 맨 위에 있다), `gram.js` 문법 찾아보기의 주제별 묶음(챕터를 더하면 여기에도 넣는다), `game.js` 게임, `news.js` 바뀐 내용 창에 나오는 글
- `android/`: 앱 소스. `check.js`는 올리기 전 내용 검사, `ids.json`은 지난번에 올린 단어와 문장의 순서
- `release/`: 앱이 내려받는 파일. `update.json`(번호와 검사값), `app.html`(학습 화면), `english-kaiwa.apk`(설치 파일)

영어 글꼴은 [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk)(Copyright 2023 The Schibsted-Grotesk Project Authors, [SIL OFL 1.1](https://scripts.sil.org/OFL))를 `index.html`에 넣어 씁니다.

## 내용만 고칠 때 (앱에 자동 반영)

1. 고친 뒤 `index.html`의 `VER`와 `BUILD`를 올리고, `news.js` 맨 위에 같은 버전으로 바뀐 내용을 적습니다. 사용자가 새 버전을 처음 열 때 창으로 나옵니다. `BUILD`가 커져야 앱이 새 내용으로 봅니다.
2. `bash android/release.sh`를 실행합니다. 서명 열쇠는 필요 없습니다. 먼저 내용 검사(`android/check.js`, Node.js 필요)가 돌아가, 코드 오류, 빠진 뜻, 겹친 id, 바뀐 순서가 있으면 멈춥니다.
3. `node android/smoke.js`로 모든 화면을 여러 폭과 글자 크기로 열어 오류, 넘침, 가려짐이 없는지 봅니다(Playwright 필요).
4. `main`에 올립니다.

챕터 id와 단어 순서는 학습 기록이 쓰므로 바꾸지 않습니다. 새 단어는 끝에 더합니다. `voca.js`와 `phrase.js`도 줄을 지우거나 순서를 바꾸지 않습니다.

**내용을 더하는 곳**

| 더할 것 | 파일 | 방법 |
|---|---|---|
| 챕터의 단어, 예문, 대화 | `plus.js`, `more.js` | 그 챕터의 줄 끝에 붙입니다 |
| 생활 표현 | `phrase.js` | 맨 끝에 `# 제목`과 열 줄을 붙이고, `index.html`의 `COURSE`에서 마지막 `z`와 고급의 끝 번호, 이름의 개수를 늘립니다 |
| 게임 | `game.js` | `GAMES`에 이름, `ART`에 그림, `make`에 문제 만드는 함수를 더합니다 |
| 새 단어 과정 | 새 `.js` 파일 | `index.html`에 파일을 부르는 줄을 넣고, `COURSE`에 한 줄, `VSRC` 끝에 단어를 잇습니다. 길, 다섯 단계, 깜빡이, 게임, 복습에 모두 나옵니다 |

필수 단어의 순서는 공개 빈도 자료 [wordfreq](https://github.com/rspeer/wordfreq)(자료 CC BY-SA 4.0)를 참고했고, 기초 회화 단어는 앞쪽으로 옮겼습니다. 뜻과 예문은 새로 썼습니다.

## 앱 기능을 고칠 때 (다시 설치 필요)

1. `android/AndroidManifest.xml`의 `versionCode`와 `versionName`도 올립니다. 새 내용이 새 앱 기능을 꼭 필요로 하면 `android/min.txt`를 새 `versionCode`로 바꿉니다.
2. `android/key/`에 서명 열쇠(`kaiwa.jks`, `password.txt`)를 넣고 `bash android/build.sh`, `bash android/release.sh`를 실행합니다. 같은 열쇠로 서명해야 기존 앱 위에 설치됩니다. **열쇠는 저장소에 올리지 않습니다.**

빌드에 필요한 것(우분투): JDK, `apt-get install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23`. 처음 빌드할 때 컴파일용 파일(약 140MB)을 Maven Central에서 받습니다.
