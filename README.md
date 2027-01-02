# 파이썬 하루 5문제

한국어로 배우는 파이썬 학습 화면과, 그것을 담은 안드로이드 앱입니다. 40개 단원(기초·초급·중급·고급·실무·심화 6단계), 퀴즈 200문제와 매번 새로 만드는 생성 문제(퀴즈 틀 159개, 코딩 틀 50개), 코딩 문제 81개, 미니게임 3개, 실습장, 찾아보기가 있습니다.

**앱 설치:** 휴대전화에서 `release/python-haru.apk`를 받아 엽니다. 한 번 설치하면 새 학습 내용은 앱을 열 때 자동으로 받고, 첫 화면에서 스스로 적용합니다.

- `index.html` 화면, `lessons.js` 1~9장, `more.js` 10~17장과 찾아보기, `blocks.js` 코딩 문제의 줄 고르기, `adv.js` 18~21장, `pro.js` 22~25장과 단계·분야 정보, `work.js` 26~35장(VS Code, pip, NumPy, 판다스, 그래프, 엑셀, 웹 API, Git, SQL), `deep.js` 36~40장(주피터, 머신러닝, 심화), `gen.js` 퀴즈 생성기, `code-gen.js` 코딩 문제 생성기, `walk.js` 한 줄씩 따라가기와 자주 하는 실수, `fig.js` 개념 그림, `news.js` 새로워진 점, `game.js` 코드 게임 5개와 바로 시작, 로봇 꾸미기, `font.js` 화면 글꼴, `missions.js`·`more-missions.js` 코딩 문제, `runner.js` 파이썬 실행기, `py/` 파이썬 엔진
- `android/` 앱 소스, `release/` 앱이 내려받는 파일

## 학습 내용만 고칠 때 (앱에 자동 반영)

1. 내용을 고치고 `index.html`의 `VER`를 1 올립니다. 번호가 커져야 앱이 새 내용으로 봅니다.
2. `bash android/release.sh`를 실행하고 `main`에 올립니다.

문제의 `id`는 학습 기록과 연결되므로 바꾸지 않습니다.

## 앱 기능이나 `py/`를 고칠 때 (다시 설치 필요)

1. `android/AndroidManifest.xml`의 `versionCode`와 `versionName`을 올립니다. 새 내용이 새 앱을 꼭 필요로 하면 `android/min.txt`도 바꿉니다.
2. `android/key/`에 서명 열쇠를 넣고 `bash android/build.sh`, `bash android/release.sh`를 실행합니다. **열쇠는 저장소에 올리지 않습니다.**

## 함께 쓴 것

[Pyodide](https://github.com/pyodide/pyodide) 0.28.3(MPL 2.0)과 파이썬 표준 라이브러리(PSF License, 일부만), [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono)(OFL 1.1), [Pretendard](https://github.com/orioncactus/pretendard)(OFL 1.1, 글자 일부만).

문제를 고치거나 더한 뒤에는 `test/run.sh`로 모든 답과 화면을 확인합니다. 한 일과 후보는 `IMPROVEMENTS.md`에 있습니다.
