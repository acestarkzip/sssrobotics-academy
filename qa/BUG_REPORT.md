# SSS Robotics Academy — Bug & Defect Report

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **작성 일자**: 2026-12-10 (KST)
- **검수 대상 커밋**:
  - `origin/main`: `8d1440bbeff2a310264964ffc1f1bbfd670745d9` (BETA v0.2, 운영 서비스 배포본)
  - `origin/feature/app-development`: `63abde5ba62a5a242be15871e02965e1552419bb` (BETA v0.3)

## 심각도 요약

| 심각도 | 건수 | 목록 |
|---|---:|---|
| **Critical** | **0** | 없음 |
| **High** | **4** | `BUG-001`, `BUG-002`, `BUG-003`, `BUG-004` |
| **Medium** | **8** | `BUG-005`, `BUG-006`, `BUG-007`, `BUG-008`, `BUG-009`, `BUG-010`, `BUG-011`, `BUG-012` |
| **Low** | **5** | `BUG-013`, `BUG-014`, `BUG-015`, `BUG-016`, `BUG-017` |
| **총계** | **17** | 실제 브라우저 8건 · 브라우저+정적 2건 · 정적 분석 7건 |

---

## Critical (0건)

- 해당 없음 (실제 브라우저 검수 범위 내 앱 크래시·미처리 예외·콘솔 에러 없음).

---

## High (4건)

### BUG-001 — 운영 서비스에 v0.3 모의고사 및 학습 기록 미배포 (`main` vs `app-development` 불일치)
- **심각도**: High
- **발견 출처**: 실제 브라우저 테스트
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`) · 운영 URL `https://sssrobotics.com/sssrobotics-academy/`
- **재현 방법**:
  1. 브라우저로 `https://sssrobotics.com/sssrobotics-academy/`에 접속한다.
  2. 홈 하단 버전 문구 및 고정 네비게이션 탭을 확인한다.
- **실제 결과**: `BETA v0.2 · 개념 12개 · 자체 예상 문제 12개`가 표시되며 하단 탭이 `홈 / 학습 / 퀴즈 / 오답노트` 4개뿐이다. 시간 제한 모의고사(`시험` 탭)와 학습 분석(`분석` 탭)이 존재하지 않는다.
- **기대 결과**: v0.3 품질 검증 완료 후 운영 환경에서도 모의고사·학습 기록 기능이 정상 제공되어야 한다.
- **권장 수정 방안**: `feature/app-development`의 High 결함(`BUG-002`, `BUG-003`, `BUG-004`) 수정 및 미검증 4건 재검수 완료 후 `main` 병합 및 운영 배포를 진행한다.

---

### BUG-002 — 오답노트 `다시 풀기` 정답 시 개념 완료(`state.done`) 미반영
- **심각도**: High
- **발견 출처**: 실제 브라우저 테스트
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `wrong()`, `start(ids, m=false)`, `answer(v)`
- **재현 방법**:
  1. 초기 상태(`학습 진도 0%`, `남은 개념 12`)에서 `학습` → `OpenUSD Basics` → `확인 문제 풀기`를 클릭한다.
  2. 의도적으로 오답을 선택해 `오답노트`에 등록되도록 한다.
  3. 하단 `오답노트`(`오답`) 탭으로 이동해 `OpenUSD Basics`의 `다시 풀기`를 클릭하고 **정답**을 선택한다.
  4. `홈` 및 `학습` 탭으로 돌아가 진도율과 완료 개념을 확인한다.
- **실제 결과**: `오답노트`에서는 제거되어 `오답노트 · 0`이 되지만, 홈의 `학습 진도`는 여전히 `0%`, `남은 개념`은 `12`, 로드맵의 `완료한 개념`도 비어 있다. 사용자가 로드맵에서 같은 개념을 다시 들어가 한 번 더 풀어야만 완료(`8%`) 처리된다.
- **기대 결과**: 오답노트에서 해당 개념 문제를 최종 정답으로 통과하면 개념 완료 상태(`state.done`)에도 반영되거나, 최소한 완료 미반영 사유와 개념 재학습 동선이 명확해야 한다.
- **원인**: `wrong()` 버튼이 `start([i])`를 호출해 `mode`가 기본값 `false`로 실행되며, `answer(v)`는 `if (mode && !state.done.includes(i)) state.done.push(i)`일 때만 `state.done`에 추가한다.
- **권장 수정 방안**:
  - PM 정책 확정 후, 오답 재풀이 정답을 개념 완료로 인정한다면 `wrong()`에서 `start([i], true)`를 호출하거나, `answer(v)`에서 단일 개념 복습(`mode`)·오답 복습 모두 `state.done`에 반영하도록 통일한다.

---

### BUG-003 — PWA 설치 요건 아이콘(`192x192`/`512x512` PNG) 및 `<link rel="icon">`·`apple-touch-icon` 누락
- **심각도**: High
- **발견 출처**: 실제 브라우저 테스트 + 정적 코드 분석
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `manifest.json`, `index.html` `<head>`
- **재현 방법**:
  1. `https://sssrobotics.com/sssrobotics-academy/manifest.json`의 `icons` 배열을 확인한다.
  2. `index.html`의 `<head>` DOM을 검사해 `<link rel="icon">` 및 `<link rel="apple-touch-icon">` 존재 여부를 확인한다.
  3. `/sssrobotics-academy/favicon.ico`를 요청한다.
- **실제 결과**:
  - `manifest.json`에 `{"src":"icon.svg","sizes":"any","type":"image/svg+xml","purpose":"any"}` 1개만 정의되어 있으며, Chromium/Android PWA 설치성 기준에 필요한 `192x192` 및 `512x512` PNG(및 `maskable`) 아이콘이 없다.
  - `<head>`에 `<link rel="icon">`, `<link rel="apple-touch-icon">`, `<meta name="apple-mobile-web-app-capable">`가 모두 누락되어 iOS Safari 홈 화면 추가 시 앱 아이콘 대신 웹페이지 스크린샷이 사용된다.
  - `/sssrobotics-academy/favicon.ico` 요청 시 HTTP `404`가 발생한다.
- **기대 결과**: Chrome/Edge/Android/iOS 전반에서 PWA 설치 기준을 충족하고 브랜드 아이콘이 정상 표시되어야 한다.
- **권장 수정 방안**:
  1. `icon.svg`로부터 `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, `apple-touch-icon.png`(180x180)을 생성해 `manifest.json`의 `icons` 배열에 등록한다.
  2. `index.html` `<head>`에 `<link rel="icon" type="image/svg+xml" href="icon.svg">`, `<link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">`를 추가한다.

---

### BUG-004 — Service Worker(`sw.js`) 캐시 갱신 불가 및 구 캐시 미정리(오프라인 구버전 고착)
- **심각도**: High
- **발견 출처**: 정적 코드 분석
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `sw.js` 전체
- **재현 방법**:
  1. `sw.js`의 `CACHE`, `install`, `activate`, `fetch` 핸들러를 검토한다.
  2. (런타임 재현 시나리오) v0.2 방문으로 `sss-academy-v1` 캐시가 생성된 브라우저에서 v0.3 배포 후 재방문한 뒤 오프라인으로 전환해 새로고침한다.
- **실제 결과 (코드상 확정)**:
  - `CACHE` 상수가 v0.1 → v0.2 → v0.3 동안 `'sss-academy-v1'`로 고정되어 있고 `sw.js`가 바이트 단위로 동일해 브라우저가 신규 `install`을 트리거하지 않는다.
  - `fetch` 핸들러가 온라인 `fetch(e.request)` 성공 응답을 `cache.put()`으로 갱신하지 않는다.
  - `activate` 핸들러에 구버전 캐시 삭제(`caches.keys` → `caches.delete`)와 `self.skipWaiting()`이 없다.
  - 또한 프리캐시 목록에 `'./'`(디렉터리 루트 URL)가 없고 `'./index.html'`만 포함되어 있다.
- **기대 결과**: 온라인 방문 시 최신 앱 리소스가 캐시에 반영되고, 배포 버전 상승 시 구 캐시가 정리되어 오프라인에서도 최신 버전이 제공되어야 한다.
- **권장 수정 방안**:
  1. 배포마다 `CACHE` 버전을 올리고(예: `sss-academy-v3`), `install`에서 `self.skipWaiting()` 호출 및 `'./'` 포함 프리캐시를 수행한다.
  2. `activate`에서 현재 `CACHE`와 다른 이전 캐시를 모두 삭제한다.
  3. `fetch`에서 네트워크 응답이 `res.ok`일 때 `res.clone()`을 `caches.open(CACHE).then(c => c.put(e.request, clone))`으로 동적 갱신한다.

---

## Medium (8건)

### BUG-005 — D-Day 당일(`D-DAY`)과 시험일 경과(`D+N`) 미구분 및 `daysLeft()===0` 로드맵 모순
- **심각도**: Medium
- **발견 출처**: 정적 코드 분석 (런타임 `localStorage` 주입은 `TC-11` 미검증)
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `daysLeft()`, `plan()`, `home()`, `road()`
- **재현 방법**:
  1. `localStorage['sss-academy-v1']`의 `target`이 오늘 날짜인 경우와 3일 전 과거 날짜인 경우의 코드 실행 경로를 추적한다.
- **실제 결과**: `daysLeft()`가 `Math.max(0, ...)`로 음수를 `0`으로 묶어 시험 당일과 시험 경과일 모두 `D-DAY / 종료`로 동일 표시된다. 또한 `road()`는 `남은 0일`이라 표기하면서 `plan()`이 `Math.max(1, 0) = 1`로 당일 슬롯에 미완료 개념 전체를 배치한다.
- **기대 결과**: 시험 당일(`D-DAY`)과 경과일(`D+N` 또는 `시험 종료 — 새 일정 설정`)을 구분하고, 경과 시 새 목표일 재설정을 안내해야 한다.
- **권장 수정 방안**: 부호 있는 일수 함수 `rawDaysLeft()`를 분리하여 `> 0`이면 `D-N`, `=== 0`이면 `D-DAY`, `< 0`이면 `D+${Math.abs(d)} (종료)` 및 일정 재설정 배너를 표시한다.

---

### BUG-006 — 모의고사 문항 점프 버튼(`1`~`12`)에 현재 풀이 중인 문항 표시 누락
- **심각도**: Medium
- **발견 출처**: 실제 브라우저 테스트 (증빙: [`v0.3-appdev-mobile-mock-375x667.png`](./screenshots/v0.3-appdev-mobile-mock-375x667.png))
- **대상 브랜치 / 커밋**: `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `mockScreen()`
- **재현 방법**:
  1. v0.3에서 `시험` → `모의 연습 시작`을 클릭한다.
  2. Q1, Q2에 답안을 선택한 뒤 문항 점프 버튼 `1` 또는 `3`을 클릭한다.
  3. 하단 `1`~`12` 버튼의 클래스 및 시각적 스타일을 확인한다.
- **실제 결과**: `m.answers[j] !== undefined ? 'selected' : ''`만 부여되며, 현재 문항(`j === i`)을 구분하는 클래스·스타일·`aria-current`가 전혀 없다. Q1을 보고 있을 때 `1`과 `2`가 완전히 동일하게 보이고, 미응답 Q3을 보고 있을 때 `3`과 `4`~`12`가 동일하게 보인다.
- **기대 결과**: 현재 보고 있는 문항 번호 버튼에 명확한 활성 스타일(예: `.current` 테두리/배지)과 `aria-current="step"`이 표시되어야 한다.
- **권장 수정 방안**: 점프 버튼 클래스에 `(j === i ? ' current' : '')` 및 `aria-current="step"`을 추가하고, `.current` 전용 테두리/강조 CSS를 정의한다.

---

### BUG-007 — 모의고사 제출 시 미응답 문항 수 경고 누락 및 미응답 전량 오답노트 자동 편입
- **심각도**: Medium
- **발견 출처**: 실제 브라우저 테스트
- **대상 브랜치 / 커밋**: `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `submitMock()`, `finishMock()`
- **재현 방법**:
  1. v0.3에서 `시험` → `모의 연습 시작` 후 3문항만 선택(9문항 미응답)하고 `시험 제출 (3/12)`을 클릭한다.
  2. 확인 대화상자 문구와 제출 후 `오답` 탭을 확인한다.
- **실제 결과**: 확인창이 `"모의 연습을 종료하고 제출할까요?"`만 표시해 9문항 미응답 사실을 경고하지 않는다. 제출 후 오답 1문항 + 미응답 9문항 총 **10문항**이 모두 `state.wrong`에 추가되고 `state.total`에 합산되어 정답률이 급락한다.
- **기대 결과**: 미응답 문항이 남아 있으면 확인창에 `"미응답 N문항이 남아 있습니다. 그래도 제출할까요?"`를 명시해야 하며, 미응답 문항의 오답노트 편입 여부는 PM 정책에 따라 명확히 처리되어야 한다.
- **권장 수정 방안**: `submitMock()`에서 미응답 개수 `unanswered = mock.ids.length - Object.keys(mock.answers).length`를 계산해 확인 메시지에 포함하고, 미응답의 오답노트/정답률 반영 기준을 정책 확정 후 명시한다.

---

### BUG-008 — 모의고사 중 외부 링크·새로고침·뒤로가기 시 이탈 보호 누락 및 타이머 경고 부재
- **심각도**: Medium
- **발견 출처**: 정적 코드 분석
- **대상 브랜치 / 커밋**: `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `<main>` 푸터 `<a>`, `navigate()`, `updateClock()`, `submitMock()`
- **재현 방법**:
  1. `index.html`에서 모의고사 진행 중 이탈 보호(`navigate()`)가 연결된 요소를 확인한다.
  2. 푸터 `<a href="https://docs.nvidia.com/...">` 속성과 `window.onbeforeunload`, `#clock` 클래스를 확인한다.
- **실제 결과**:
  - `navigate()`는 하단 `<nav>` 버튼 5개에만 적용되어, 본문 하단 `공식 학습 가이드` 링크(`target="_blank"` 없음) 클릭이나 새로고침/뒤로가기 시 경고 없이 시험 상태와 타이머가 유실된다.
  - `#clock`이 항상 `class="good"`(초록색)으로 고정되어 1분 미만 임박 시 시각적 경고가 없다.
  - `confirm()`이 열린 동안 벽시계(`Date.now()`)는 계속 흐르므로, 만료 직전 확인창을 열었다가 `취소`를 눌러도 즉시 다음 `setInterval` 틱에 `finishMock()`이 호출된다.
- **기대 결과**: 외부 링크는 새 탭으로 열리고, 시험 진행 중 새로고침/창 닫기 시 브라우저 이탈 경고가 동작하며, 1분 미만 남았을 때 타이머가 경고 색상으로 변경되어야 한다.
- **권장 수정 방안**:
  1. 외부 링크에 `target="_blank" rel="noopener noreferrer"`를 추가한다.
  2. 모의고사 진행 중(`mock !== null`) `beforeunload` 이벤트 리스너를 등록하고, 종료 시 해제한다.
  3. 남은 시간이 60초 이하일 때 `#clock` 클래스를 `bad`로 전환한다.

---

### BUG-009 — 저장된 목표일이 90일 초과일 때 학습 기간 설정 무수정 저장 실패
- **심각도**: Medium
- **발견 출처**: 정적 코드 분석 (`TC-11` 런타임 미검증)
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `settings()`, `applyPlan()`
- **재현 방법**:
  1. `state.target`이 오늘로부터 95일 뒤인 상태에서 `settings()`를 호출한다.
  2. 사용자가 값을 수정하지 않고 `학습 계획 저장`을 클릭한다.
- **실제 결과**: `#period` 초기값은 `Math.max(1, Math.min(90, daysLeft()))`로 `90`이 되지만, `#target` 초기값은 `daysLeft() > 0 ? state.target : ...`로 95일 뒤 날짜가 그대로 들어가 `applyPlan()`의 `t !== dateAfter(n)` 검증에 실패한다.
- **기대 결과**: `#period`와 `#target`의 초기값은 항상 동일한 기준(1~90일 범위로 클램프된 값)으로 동기화되어야 한다.
- **권장 수정 방안**: `settings()`에서 `const clamped = Math.max(1, Math.min(90, daysLeft()))`를 계산해 `#period`에는 `clamped`, `#target`에는 `dateAfter(clamped)`를 기본값으로 설정한다.

---

### BUG-010 — 동일 날짜 다회 모의고사 응시 시 `모의 연습 기록` 구분 불가
- **심각도**: Medium
- **발견 출처**: 실제 브라우저 테스트
- **대상 브랜치 / 커밋**: `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `finishMock()`, `report()`
- **재현 방법**:
  1. v0.3에서 같은 날 모의고사를 2회 제출한다(예: 1회차 `2/12`, 2회차 `0/12`).
  2. `분석` 탭의 `모의 연습 기록` 목록을 확인한다.
- **실제 결과**: `2026-12-10` — `0/12`, `2026-12-10` — `2/12`처럼 날짜 문자열만 동일하게 출력되어 응시 시각·회차·소요 시간·백분율(%) 및 과거 응시 상세 복기를 확인할 수 없다.
- **기대 결과**: 같은 날 여러 번 응시해도 시각(HH:mm)·회차·정답률(%)·소요 시간 등으로 각 기록을 명확히 구분할 수 있어야 한다.
- **권장 수정 방안**: `state.history.push({ date: today(), time: ..., elapsedSec: ..., correct, total: m.ids.length })`로 스키마를 확장하고, `report()`에서 `YYYY-MM-DD HH:mm · X/12 (Y%)` 형식으로 렌더링한다(기존 `{date, correct, total}` 항목과 하위 호환 유지).

---

### BUG-011 — `학습 분석`에 일반 퀴즈·개념 확인 이력 미기록 및 학습 데이터 초기화 부재
- **심각도**: Medium
- **발견 출처**: 정적 코드 분석
- **대상 브랜치 / 커밋**: `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `answer(v)`, `finishMock()`, `report()`
- **재현 방법**:
  1. `즉시 해설 퀴즈`(`exam()`) 또는 `확인 문제`(`lesson()`)를 완료한 뒤 `분석` 탭(`report()`)의 기록 목록을 확인한다.
  2. 학습 기록/진도를 초기화할 수 있는 UI가 있는지 확인한다.
- **실제 결과**: `state.history`는 `finishMock()`에서만 기록되므로 모의고사 외 학습 세션 이력이 남지 않으며, `누적 정답률`은 동일 문항 반복 풀이로 무한 누적된다. 학습 기록을 초기화할 수 있는 버튼도 없다.
- **기대 결과**: 학습 세션 유형별 기록 또는 명확한 범위 표기와 함께, 사용자가 필요 시 확인 절차를 거쳐 학습 기록을 초기화할 수 있어야 한다.
- **권장 수정 방안**: `report()`에 기록 대상 범위를 명확히 표기하거나 퀴즈 완료 이력을 유형(`mock` / `quiz`)별로 함께 저장하고, 2단계 확인이 포함된 `학습 기록 초기화` 옵션을 설정 또는 분석 화면에 추가한다.

---

### BUG-012 — `innerHTML` 직접 문자열 보간 시 HTML 이스케이프 미적용 (콘텐츠 깨짐 / XSS 리스크)
- **심각도**: Medium (향후 30레슨 콘텐츠 연동 시 High 상승 가능)
- **발견 출처**: 정적 코드 분석
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `lesson()`, `question()`, `answer()`, `wrong()`, `road()`, `mockScreen()`, `finishMock()`
- **재현 방법**:
  1. `index.html`에서 `l.title`, `l.en`, `l.ko`, `l.q`, `l.opts[v]`가 `innerHTML`에 삽입되는 방식을 확인한다.
- **실제 결과**: 모든 문자열이 HTML 이스케이프 없이 직접 결합된다. 현재 12문항에는 `<`/`>`가 없어 깨지지 않으나, `origin/feature/openusd-content`(`1568fe1`) 등 OpenUSD 문법(`<primPath>`, `</World/Robot>`, `@asset.usd@`)이 포함된 콘텐츠가 유입되면 태그로 오인되어 텍스트가 사라지거나 스크립트가 실행될 위험이 있다.
- **기대 결과**: 모든 데이터 문자열은 렌더링 시 HTML 이스케이프(`&`, `<`, `>`, `"`, `'`) 또는 `textContent`로 안전하게 출력되어야 한다.
- **권장 수정 방안**: `function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}` 헬퍼를 도입해 모든 동적 데이터 출력에 적용한다.

---

## Low (5건)

### BUG-013 — 로드맵 `완료한 개념` 0개일 때 빈 카드 렌더링
- **심각도**: Low
- **발견 출처**: 실제 브라우저 테스트
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `road()`
- **재현 방법**: 완료한 개념이 없는 상태에서 하단 `학습` 탭을 열고 페이지 최하단으로 스크롤한다.
- **실제 결과**: `<section class="card"><h2>완료한 개념</h2></section>`이 빈 상태로 표시된다.
- **기대 결과**: `"아직 완료한 개념이 없습니다."` 안내 문구를 표시하거나 완료 개념이 있을 때만 섹션을 렌더링해야 한다.
- **권장 수정 방안**: `state.done.length ? ... : '<p class="muted">아직 완료한 개념이 없습니다.</p>'` 분기를 추가한다.

---

### BUG-014 — 오답노트 카드에 문제·정답 미표시 및 전체 오답 연속 풀이 부재
- **심각도**: Low
- **발견 출처**: 실제 브라우저 테스트
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `wrong()`
- **재현 방법**: 2개 이상 문항을 틀린 뒤 `오답노트`(`오답`) 탭을 연다.
- **실제 결과**: 카드에 개념 제목(`l.title`)과 한국어 해설(`l.ko`)만 노출되고 실제 문제(`l.q`)는 보이지 않으며, 여러 오답을 한 번에 연속 복습할 수 있는 버튼이 없다.
- **기대 결과**: 오답 목록에서 문항 요약 확인과 `전체 오답 다시 풀기` 기능이 제공되면 복습 효율이 높아진다.
- **권장 수정 방안**: `wrong()` 상단에 `<button class="primary wide" onclick="start([...state.wrong], true)">전체 오답 다시 풀기 (${state.wrong.length}문항)</button>`을 추가하고 각 카드에 문제 문구(`l.q`)를 표시한다.

---

### BUG-015 — 설정 화면 취소 버튼·프리셋 활성 표시 누락 및 90일/완료 후 빈 복습 카드 과다 생성
- **심각도**: Low
- **발견 출처**: 정적 코드 분석
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `settings()`, `plan()`, `road()`
- **재현 방법**: `settings()` 화면 UI와 `plan()`에서 `n = 90` 또는 `remaining().length === 0`일 때의 `road()` 렌더링 결과를 확인한다.
- **실제 결과**: 설정 화면에 취소/뒤로가기 버튼과 선택된 프리셋 강조가 없으며, 90일 설정 또는 전체 개념 완료 시 빈 `"복습 및 오답 정리"` 카드가 최대 90개 렌더링된다.
- **기대 결과**: 설정 취소 버튼과 프리셋 활성 표시를 제공하고, 연속된 빈 복습 일정은 요약/접기 처리해야 한다.
- **권장 수정 방안**: `settings()`에 `취소` 버튼 및 현재 기간과 일치하는 프리셋 `.selected` 스타일을 추가하고, `road()`에서 빈 복습 일정을 그룹화(예: `DAY 2–DAY 7 · 복습 구간`)해 표시한다.

---

### BUG-016 — 하단 탭 활성 상태 미표시, 데드 코드·중복 CSS 잔존 및 `localStorage` 방어 미흡
- **심각도**: Low
- **발견 출처**: 실제 브라우저 테스트 + 정적 코드 분석 (증빙: [`v0.2-live-mobile-home-375x667.png`](./screenshots/v0.2-live-mobile-home-375x667.png), [`v0.3-appdev-mobile-mock-375x667.png`](./screenshots/v0.3-appdev-mobile-mock-375x667.png))
- **대상 브랜치 / 커밋**: `origin/main` (`8d1440bbeff2a310264964ffc1f1bbfd670745d9`), `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `<style>`, `<nav>`, `legacyHome()`, `legacyRoad()`, 초기 `state` 파싱
- **재현 방법**: 하단 탭을 이동하며 활성 스타일 변화를 확인하고 `index.html` 소스 코드를 검토한다.
- **실제 결과**: 현재 선택된 탭이 다른 탭과 시각적으로 구분되지 않는다. 소스 내부에 호출되지 않는 `legacyHome()`, `legacyRoad()`(하드코딩 `12`)와 중복 CSS 규칙(`main`, `.brand`, `h1`, `nav`, `nav button`)이 남아 있고, `localStorage`에 `{"done":null}` 같은 부분 손상 객체가 저장된 경우 방어 로직이 없다.
- **기대 결과**: 현재 탭에 활성 스타일/`aria-current="page"`가 적용되고, 데드 코드·중복 CSS 제거 및 안전한 기본값 병합이 구현되어야 한다.
- **권장 수정 방안**: 탭 전환 함수에서 활성 버튼에 `.selected` 및 `aria-current="page"`를 토글하고, 미사용 레거시 함수·중복 CSS 정리 및 `state` 필드별 타입 검증(`Array.isArray(...)`)을 추가한다.

---

### BUG-017 — 모의고사 결과 화면 바로가기 부족 및 375px 모바일 제출 버튼 하단 스크롤 필요
- **심각도**: Low
- **발견 출처**: 실제 브라우저 테스트 (증빙: [`v0.3-appdev-mobile-mock-375x667.png`](./screenshots/v0.3-appdev-mobile-mock-375x667.png))
- **대상 브랜치 / 커밋**: `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`)
- **관련 코드**: `index.html` — `mockScreen()`, `finishMock()`
- **재현 방법**:
  1. `375x667` 뷰포트에서 v0.3 모의고사를 시작하고 초기 화면(스크롤 전)을 확인한다.
  2. 시험 제출 후 결과 화면 상단 카드의 액션 버튼을 확인한다.
- **실제 결과**:
  - 375x667 모바일 모의고사 화면에서 번호판 2행(`8`~`12`) 하단 일부와 `시험 제출` 버튼이 고정 `nav` 아래에 위치해 스크롤해야 보인다.
  - 결과 화면 상단 카드에는 `학습 분석` 버튼만 있어 `오답 복습`이나 `다시 응시`로 바로 이동하기 어렵다.
- **기대 결과**: 결과 화면에서 `오답 복습`, `다시 응시`, `학습 분석`으로 즉시 이동할 수 있어야 하며, 모바일 모의고사 화면 여백을 최적화해 번호판과 제출 버튼 접근성을 높이는 것이 바람직하다.
- **권장 수정 방안**: `finishMock()` 상단 카드에 `오답 복습`·`다시 응시` 버튼을 추가하고, 모바일에서 `.presets button` 패딩과 간격을 컴팩트하게 조정한다.
