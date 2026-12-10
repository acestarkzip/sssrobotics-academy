# SSS Robotics Academy — 3차 통합 QA 검수 보고서 (`f282daa`)

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-10 (KST)
- **로컬 통합 테스트 환경** (원본 앱 소스코드 무수정, `git archive` 기반 읽기 전용 별도 로컬 환경):
  - 개발 브랜치: `origin/feature/app-development` (`f282daa1a0d06358255dcabbd013b46803f2990e`)
  - 콘텐츠 브랜치: `origin/feature/openusd-content` (`513601b8a87ae2b02528f01943cfa2cfc7ece14d`)
  - PWA 에셋 브랜치: `origin/feature/pwa-assets` (`3db6405cf1580abf5e0733ee6a5727733220f588` — `af0b1a1`로 `f282daa`에 이미 통합됨)
  - 운영 기준 브랜치: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`)
- **자동화 실행 스크립트**: [`tests/integration_r3.mjs`](../tests/integration_r3.mjs), [`tests/verify_pwa_assets.py`](../tests/verify_pwa_assets.py), `content/tools/validate_content.py`
- **신규 모바일 증빙 스크린샷**:
  - [`qa/screenshots/v0.4-r3-mobile-55q-mock-375x667.png`](./screenshots/v0.4-r3-mobile-55q-mock-375x667.png)
  - [`qa/screenshots/v0.4-r3-mobile-flashcards-375x667.png`](./screenshots/v0.4-r3-mobile-flashcards-375x667.png)

---

## 1. 핵심 요약 (Executive Summary)

| 항목 | 결과 | 비고 |
|---|---|---|
| **전체 검수 항목 (`IT-01`~`IT-22` + `NF-01`~`NF-07` + `CONSOLE`)** | **30건** | **통과 28건 / 실패 1건 / 미검증 1건** (자동화 스위트 18개 묶음 실행, 콘솔 에러 0건) |
| **기존 High 결함 수정 여부** | **개발 측 4건 전건 해결** | `BUG-002`, `BUG-003`(자동 감사), `BUG-004`, `INT-GAP-01` 해결 확인 (`BUG-001`은 `main` 병합·배포 시 해소) |
| **3차 신규 발견 오류** | **5건** (`Critical 0 / High 0 / Medium 2 / Low 3`) | `BUG-018`~`BUG-022` (치명적/높음 등급 오류 없음) |
| **한국어 번역 데이터 상태 (Claude 작업 중)** | **콘텐츠 번역 대기 (앱 폴백 PASS)** | `questions.json` 200문항의 `stemKo`/`textKo`는 현재 `0/200`. 앱의 미번역 폴백 및 합성 번역 기반 `ko`/`both`/`en` 전환·실전 영어 고정 로직은 정상 확인 |
| **실제 스마트폰 검증 (`IT-22`)** | **미검증 (`NOT_VERIFIED`)** | Android Chrome / iOS Safari 실기기 PWA 설치·standalone 실행은 실기기 수동 검증 필요 |
| **배포 가능 여부 의견** | **조건부 배포 가능 (Ready for Beta / Staging)** | Critical 0 · High 0 달성. `BUG-018`/`BUG-019` 보완 후 통합 스테이징·운영 HTTPS 환경에서 실기기 `IT-22` 최종 확인 권장 |

---

## 2. 기존 High 등급 결함 수정 확인

| 결함 ID | 기존 내용 | 3차 검수 판정 | 근거 (`f282daa` + `513601b`) |
|---|---|---|---|
| **BUG-002** | 오답노트 `다시 풀기` 정답 시 완료 개념 미반영 | **수정 완료 (PASS)** | `basicWrong()` `start([i], true)` 반영 + 신규 `bankWrongPage()`/`retryBank()`에서 오답 9건 재풀이 정답 후 `bankWrong` 0건으로 정리 확인 |
| **BUG-003** | PWA PNG 아이콘(192/512, maskable) 및 `<head>` 메타 누락 | **수정 완료 — 자동 감사 PASS (실기기 설치는 `IT-22` 미검증)** | 5종 아이콘 HTTP `200`, `manifest.json` 4종 등록, `<link rel="apple-touch-icon">`·`favicon.ico` 연결, Chrome `getInstallabilityErrors: []` 및 `manifestErrors: []` 확인 |
| **BUG-004** | `sw.js` 캐시 갱신 불가 및 오프라인 구버전 고착 | **수정 완료 (PASS)** | `sss-academy-v4` 활성화, `CORE`(10건) + `OPTIONAL`(4건 `content/*.json`) 총 14개 사전 캐싱 확인, **완전 오프라인(`navigator.onLine=false`) 리로드 후 30레슨 열람 및 55문항 모의고사 시작 성공** |
| **INT-GAP-01** | 55문항 모의고사 기록(`bankHistory`)·오답(`bankWrong`) UI 미노출 | **수정 완료 (PASS)** | `wrong()`→`bankWrongPage()`, `report()`→`bankReport()`(D1~D4 정답률 바 + 응시 기록 + 취약 영역 추천), `road()`→`detailedRoad()`, `home()`→`academyHome()` 통합 확인 |
| **BUG-001** | 운영 URL(`main`)에 v0.3+ 기능 미배포 | **병합·배포 대기** | `main` 직접 수정 금지 원칙에 따라 PM 승인 병합·배포 시 해소 |

---

## 3. 통합 테스트 (`IT-01` ~ `IT-22`) 실행 결과

| ID | 영역 | 검증 구분 | 결과 | 실측 결과 요약 |
|---|---|---|---|---|
| `IT-01` | 콘텐츠 정합성 (`validate_content.py`) | 자동 실행 | **PASS** | `lessons=30`, `questions=200` (`D1:54/D2:52/D3:48/D4:46`, `Beg:68/Int:97/Adv:35`), `sources=49`, `OK` |
| `IT-02` | `content/lessons.json` 로딩 및 오류 폴백 | 브라우저(CDP) | **PASS** | 30레슨 `order` 오름차순 정렬 확인; 중복 ID 손상 JSON 시 안내 문구 및 기초 로드맵 폴백 동작 |
| `IT-03` | `content/questions.json` 로딩 및 오류 폴백 | 브라우저(CDP) | **PASS** | 200문항 로드 정상; 404 시 안내 문구 및 기존 기초 퀴즈 폴백 동작 |
| `IT-04` | 비동기 로딩 중 빠른 탭 전환 레이스 컨디션 | 브라우저(CDP) | **PASS** | 600ms 지연 fetch 중 `backupPage` 이동 시 `bankView` 토큰 가드로 화면 덮어쓰기 차단 |
| `IT-05` | 30레슨 전체 렌더링 및 `<...>` HTML 이스케이프 | 브라우저(CDP) | **PASS** | 30개 레슨·53개 코드 블록 전부 정상 렌더링, 미이스케이프 태그 0건, `esc()` 검증 통과 |
| `IT-06` | 코드 예제 `<details>` 아코디언 및 375px 오버플로우 | 브라우저(CDP) | **PASS** | 30레슨 모든 코드 블록 펼침 상태에서 `375x667` 가로 오버플로우 `0`건 |
| `IT-07` | 안정 ID 읽기 진도 영속성 및 `detailedRoad` 카운트 | 브라우저(CDP) | **FAIL** | 영속성 자체는 정상이나, `state.libraryDone`에 미존재(stale) ID 유입 시 `detailedRoad()`가 `2/30`으로 출력해 `academyHome()`(`남은 29`)과 불일치 (`BUG-018`) |
| `IT-08` | 미통합 콘텐츠 환경 우아한 폴백 | 브라우저(CDP) | **PASS** | `content/` 미응답 시 크래시 없이 기초 학습/퀴즈 폴백 정상 |
| `IT-09` | 55문항 도메인 가중 출제 (10회 연속) | 브라우저(CDP) | **PASS** | 10회 전 회 55문항 중복 0건, 정확히 `D1:15 / D2:14 / D3:13 / D4:13` 출제 |
| `IT-10` | 55문항 난이도 가중 출제 (10회 연속) | 브라우저(CDP) | **PASS** | 10회 전 회 정확히 `Beginner:17 / Intermediate:27 / Advanced:11` (30.9% / 49.1% / 20.0%) 출제 |
| `IT-11` | 60분 타이머, 1분 미만 경고 색상 및 `0:00` 자동 제출 | 브라우저(CDP) | **PASS** | 초기 `60:00`(`good`) → 60초 이하 `bad` 전환 → `0:00` 도달 시 `confirm()` 없이 자동 제출 및 `time` 포함 기록 저장 |
| `IT-12` | 보기 셔플, `.current` 강조, 미응답 경고 및 55문항 해설 | 브라우저(CDP) | **PASS** | `.current` 1개 정상 표시, `미응답 54문항이 남아 있습니다. 제출할까요?` 확인, 결과 카드 56개(요약 1 + 문항 55) 렌더링 |
| `IT-13` | 영역별(`D1`~`D4`) 10문항 비시간제 연습 | 브라우저(CDP) | **PASS** | 4개 도메인 모두 해당 영역 10문항(`timed=false`) 정확 출제 |
| `IT-14` | 시험 중 이탈 보호 (`navigate`, `beforeunload`, 외부 링크) | 브라우저(CDP) | **PASS** | `navigate()` 취소 시 시험·답안 유지, `beforeunload` 등록, 외부 링크 `target="_blank" rel="noopener noreferrer"` 확인 |
| `IT-15` | 모바일(`375x667`) 55문항 화면 사용성 | 브라우저(CDP) + 육안 | **PASS** | 가로 오버플로우 0건, `<details>` 문항 번호 이동 기본 접힘으로 초기 화면 깔끔 ([증빙](./screenshots/v0.4-r3-mobile-55q-mock-375x667.png)) |
| `IT-16` | 신규 문제은행 오답노트 (`bankWrongPage` / `retryBank`) | 브라우저(CDP) | **PASS** | 오답 9건 등록 및 재풀이 전 정답 시 0건 정리 확인 (단, 표시 언어 미반영은 `BUG-019` 기록) |
| `IT-17` | 신규 문제은행 학습 분석 (`bankReport`) | 브라우저(CDP) | **PASS** | `OpenUSD 기초 · 80% (8/10)`, `Composition · 30% (3/10)` 영역별 바 및 응시 기록 표시 확인 |
| `IT-18` | PWA 아이콘 5종 규격·안전 영역 (`verify_pwa_assets.py`) | 자동 실행 | **PASS** | 5종 규격·불투명도·W3C maskable 안전 영역(`143.72px <= 204.80px`) 전건 PASS |
| `IT-19` | PWA 아이콘 연결 및 Chrome Installability 감사 (`TC-31` 자동 구간) | 브라우저(CDP) | **PASS** | `manifest.json` 4종, `<head>` 링크 3종, HTTP 200, `installabilityErrors: []` |
| `IT-20` | Service Worker v4 (`sss-academy-v4`) 활성화 및 사전 캐싱 | 브라우저(CDP) | **PASS** | `CORE` 10건 + `OPTIONAL` 4건 총 **14개** 파일 첫 로드 시 사전 캐싱 완료 (`skipWaiting` 미적용은 `BUG-022` 참고) |
| `IT-21` | 완전 오프라인 리로드 + 30레슨 열람 + 55문항 모의고사 | 브라우저(CDP) | **PASS** | `navigator.onLine=false` 상태에서 리로드, 30레슨·200문항 로드, 55문항 모의고사 시작까지 전부 성공 |
| `IT-22` | 실제 스마트폰(Android Chrome / iOS Safari) PWA 설치·실행 | **실기기 수동 필수** | **NOT_VERIFIED** | 실제 스마트폰 미연결 — 운영 HTTPS 배포 후 Android Chrome 및 iOS Safari 실기기 검증 필요 |

---

## 4. 신규 학습 편의 기능 및 백업·복원 추가 검수 (`NF-01` ~ `NF-07`)

| ID | 신규 기능 | 검증 구분 | 결과 | 실측 결과 요약 |
|---|---|---|---|---|
| `NF-01` | 온보딩 카드, 설정 취소, `academyHome` D-Day | 브라우저(CDP) | **PASS** | 온보딩 `skipSetup()` 정상 숨김, `settings()` `취소` 버튼 동작, `academyHome()` `D-DAY` / `D+3` 정상 표시 |
| `NF-02` | 한국어 · 한영 병행 · 영어 학습 모드 | 브라우저(CDP) | **PASS (앱 로직)** / **번역 대기(콘텐츠)** | **앱 로직**: 합성 번역 데이터 주입 시 `ko`(한국어만) / `both`(영문+`.translation`) / `en`(영문만) 전환 및 **실전 55문항 모의고사 영어 강제 고정(`setQuestionLanguage` 차단 포함)** 100% 정상.<br>**미번역 콘텐츠(`513601b`)**: `0/200` 상태에서 크래시·`undefined` 없이 영문 폴백 정상(단, `(한국어 준비 중)` 5회/문항 반복은 `BUG-019` 개선 권장). |
| `NF-03` | 핵심 용어 암기 카드 (`flashcards`) | 브라우저(CDP) + 육안 | **PASS** | 30레슨 중복 제거 **112개** 카드 생성, 뒤집기(`뜻 확인`↔`뜻 숨기기`), `이전`/`다음` 경계 및 뒤집기 초기화, `375x667` 오버플로우 0건 ([증빙](./screenshots/v0.4-r3-mobile-flashcards-375x667.png)) |
| `NF-04` | 문제 북마크 (`toggleBookmark`, `bookmarkPage`, `retryBookmarks`) | 브라우저(CDP) | **PASS** | 추가·해제·`localStorage` 영속성·`저장 문제 풀기` 정상 동작 (목록 내 개별 삭제 버튼 부재는 `BUG-021`) |
| `NF-05` | 취약 영역 복습 추천 (`weakRecommendation`, `practiceWeak`) | 브라우저(CDP) | **PASS** | 영역별 5문항 미만 시 안내 문구 표시; `D1 80%`·`D2 30%` 응시 후 정확히 `D2` 추천 및 클릭 시 D2 10문제 연습 실행 |
| `NF-06` | 학습 기록 JSON 백업 다운로드 (`exportProgress`) | 브라우저(CDP) | **PASS** | `sss-academy-YYYY-MM-DD.json` 파일명 및 `{format:"sss-academy-backup", version:1, state}` 구조 확인 |
| `NF-07` | JSON 백업 복원 및 손상/XSS/초대형 파일 방어 (`importProgress`, `cleanState`) | 브라우저(CDP) | **PASS** | 유효 백업 복원 성공; 구문 오류·`version:2`·`>5MB` 파일 차단; `<script>` ID 제거, `right>total` 클램프, 비유효 달력일(`2026-02-31`) 거부, 미지원 도메인(`EVIL`) 제거 확인 (동일 파일 재선택 이슈는 `BUG-020`) |
| `CONSOLE` | 전체 실행 중 런타임 콘솔 에러 | 브라우저(CDP) | **PASS** | 콘솔 에러 및 미처리 예외 **0건** |

---

## 5. 한국어 번역 데이터 미완성 상태 구분 (Claude 작업 중)

- **현재 콘텐츠 상태 (`origin/feature/openusd-content` `513601b`)**:
  - `content/lessons.json` (30레슨): `titleKo`, `explanationKo`, `keyTerms`(112개), `roboticsUseCaseKo`, `commonMistakesKo` 모두 한국어 작성 완료.
  - `content/questions.json` (200문항): `explanationKo`(정답 해설 및 보기 4개별 해설)는 한국어 작성 완료. **문항 지문(`stemKo`) 및 보기 텍스트(`options[].textKo`)는 `0 / 200`으로 번역 작업 진행 중.**
- **검수 결과 분리 기준**:
  - **앱 구현 판정 (정상 / PASS)**: 번역 필드가 비어 있을 때 깨짐 없이 영문 원문으로 폴백하며, 번역 필드가 들어올 경우 `ko` / `both` / `en` 모드와 실전 모의고사 영어 고정이 정상 작동함을 합성 픽스처로 검증 완료.
  - **후속 번역 완료 후 재검증 필요 항목**: Claude가 200문항 `stemKo`/`textKo`를 반영한 뒤 (1) 실제 번역 문장 기반 `ko`/`both` 모바일 줄바꿈·가독성, (2) 코드 스니펫·USD 경로(`<primPath>`) 포함 번역 문장의 `esc()` 출력 깨짐 여부를 최종 확인해야 함.

---

## 6. 3차 QA 신규 발견 오류 (`BUG-018` ~ `BUG-022`)

| ID | 심각도 | 검증 출처 | 요약 | 재현 방법 및 권장 수정 방안 |
|---|---|---|---|---|
| **BUG-018** | **Medium** | 실제 브라우저(CDP) | `detailedRoad()`가 `state.libraryDone`의 유효하지 않은(stale) ID를 필터링하지 않고 카운트해 홈/목록과 수치 불일치 | **재현**: 백업 복원 또는 구 ID(`STALE_REMOVED_ID`)가 `state.libraryDone`에 포함된 상태에서 `학습`(`detailedRoad`) 진입 → 상단이 `읽기 완료 2/30`으로 표시되는 반면 홈(`academyHome`)은 `남은 레슨 29 (3%)`, `libraryList()`는 `1 / 30` 표시.<br>**권장 수정**: `detailedRoad()`도 `academyHome()`·`libraryList()`와 동일하게 `library.filter(l => (state.libraryDone||[]).includes(l.id)).length`로 통일. |
| **BUG-019** | **Medium** | 브라우저(CDP) + 정적 | 미번역 문항에서 `(한국어 준비 중)` 태그가 문항당 5회(55문항 결과에서 275회) 과다 반복되며, `bankWrongPage()`는 `languageMode()`를 무시하고 영문만 출력 | **재현**: (1) `한영 병행` 또는 `한국어` 모드에서 미번역 연습 문제 진입 시 지문 + 보기 4개에 `(한국어 준비 중)` 5회 출력. (2) `오답` 탭 진입 시 `bankWrongPage()`가 `esc(q.stem)`만 출력.<br>**권장 수정**: (1) 문항 단위 상단에 배너 1회만 `"한국어 번역 준비 중인 문항입니다"` 안내 표시. (2) `bankWrongPage()`도 `bilingual(q.stem, q.stemKo, languageMode())` 사용. |
| **BUG-020** | **Low** | 정적 코드 분석 | 백업 복원 파일 입력(`#backupFile`)이 취소·오류 후 `value`를 초기화하지 않아 동일 파일 재선택 시 `onchange` 미동작 | **재현**: `학습 기록 관리`에서 파일 선택 후 확인창 `취소`(또는 오류) → 같은 파일 재선택 시 이벤트 미발생. 취소 시 `#backupMsg` 안내도 비어 있음.<br>**권장 수정**: `importProgress` 종료 시(`finally`) `document.getElementById('backupFile').value = ''` 초기화 및 취소 시 `"복원이 취소되었습니다."` 출력. |
| **BUG-021** | **Low** | 실제 브라우저(CDP) | `bookmarkPage()` 목록 카드에 개별 북마크 해제 버튼 부재; `flashcards()`(`showCard`)에 홈/목록 복귀 버튼 부재 | **재현**: `저장한 문제` 목록에서 특정 1문항만 해제하려면 `저장 문제 풀기`에 진입해 해제해야 함. 용어 암기 화면은 하단 네비게이션 외 복귀 버튼 없음.<br>**권장 수정**: `bookmarkPage()` 각 카드에 `해제` 버튼 추가, `showCard()` 하단에 `홈으로` 버튼 추가. |
| **BUG-022** | **Low** | 정적 코드 분석 | `sw.js` v4에 `self.skipWaiting()` 부재 및 기존 12문항 경로 잔여 사항(`BUG-012`·`BUG-016` 일부) | **현황**: (1) 기존 v3 탭이 열려 있는 사용자는 모든 탭 종료 전까지 v4가 `waiting` 상태 유지. (2) 기존 기초 12문항(`basicRoad`/`lesson`/`question`/`answer`/`basicWrong`/`mockScreen`/`finishMock`) `innerHTML`에는 `esc()` 미적용, 하단 `<nav>` 활성 탭 표시 및 `legacyHome`/`legacyRoad` 정리 잔존.<br>**권장 수정**: 차기 정리 패치에서 `self.skipWaiting()` 추가 및 기초 경로 `esc()`·활성 탭 표시·데드 코드 정리. |

---

## 7. 최종 권고 사항

1. **Technical Lead (ChatGPT)**: `BUG-018`(1줄 필터 통일)과 `BUG-019`(번역 준비 중 배너 단일화 + `bankWrongPage` 언어 모드 적용)는 패치 범위가 매우 작으므로 통합 전 반영을 권장합니다.
2. **PM (사용자)**: `feature/app-development`(`f282daa`) + `feature/openusd-content`(`513601b`) 통합본을 스테이징 또는 베타 운영 HTTPS URL에 올린 뒤, **실제 스마트폰(Android Chrome / iOS Safari)에서 `IT-22` PWA 설치 및 아이콘 렌더링을 1회 수동 확인**하면 정식 릴리즈 기준을 충족합니다.
3. **Education Engineer (Claude)**: `content/questions.json` 200문항의 `stemKo`/`textKo` 번역이 완료되면, `tests/integration_r3.mjs`를 재실행해 실번역 데이터 기준 최종 회귀 검수를 진행하겠습니다.
