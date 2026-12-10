# SSS Robotics Academy — Initial QA Assessment Report (v0.2 / v0.3)

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-10 (KST)
- **QA 작업 브랜치**: `feature/qa-testing`
- **관련 문서**:
  - 상세 결함 목록 및 수정 가이드: [`qa/BUG_REPORT.md`](./BUG_REPORT.md)
  - 테스트 계획 및 32개 항목 실행 결과: [`qa/TEST_PLAN.md`](./TEST_PLAN.md)
  - 브라우저 테스트 증빙 스크린샷: [`qa/screenshots/`](./screenshots/)

---

## 1. 검수 대상 브랜치 및 커밋 SHA

| 구분 | 브랜치 / 환경 | 커밋 SHA (Full) | 버전 / 비고 |
|---|---|---|---|
| **운영 배포 환경** | `https://sssrobotics.com/sssrobotics-academy/` (`www` 리다이렉트) | `8d1440bbeff2a310264964ffc1f1bbfd670745d9` (`origin/main` 일치 확인) | **BETA v0.2** |
| **기준 브랜치** | `origin/main` | `8d1440bbeff2a310264964ffc1f1bbfd670745d9` | `index.html`, `data.js`, `manifest.json`, `sw.js`, `icon.svg`, `README.md` |
| **기능 개발 브랜치** | `origin/feature/app-development` | `63abde5ba62a5a242be15871e02965e1552419bb` | **BETA v0.3** (`index.html`에 시간 제한 모의고사·오답 해설·학습 분석 추가) |
| **QA 기준 브랜치** | `feature/qa-testing` (Base) | `8d1440bbeff2a310264964ffc1f1bbfd670745d9` | 기존 앱 소스 미수정, `qa/` 디렉터리만 추가 |
| **참고 원격 브랜치** | `origin/feature/openusd-content` | `1568fe1a3dc37272efc94380998483c6e9ad9b05` | 30개 레슨 콘텐츠 추가 (향후 연동 리스크 참고용) |

---

## 2. 검수 결과 요약 (Metrics & Verdict)

### 2.1 테스트 항목 집계 (`qa/TEST_PLAN.md` 기준)

| 구분 | 항목 수 | 비율 | 비고 |
|---|---:|---:|---|
| **전체 테스트 항목** | **32** | 100.0% | `TC-01` ~ `TC-32` |
| **통과 (`PASS`)** | **16** | 50.0% | 16건 모두 실제 브라우저 테스트로 검증 완료 |
| **실패 (`FAIL`)** | **12** | 37.5% | 실제 브라우저 확인 9건(중 2건은 정적 분석 병행) + 정적 코드 분석 확정 3건 |
| **미검증 (`NOT_VERIFIED`)** | **4** | 12.5% | 테스트 환경 제약(오프라인/SW API/15분 만료/`localStorage` 직접 주입/실기기) |

### 2.2 심각도별 발견 오류 집계 (`qa/BUG_REPORT.md` 기준)

| 심각도 | 오류 수 | 실제 브라우저 확인 | 브라우저 + 정적 병행 | 정적 코드 분석 | 오류 ID |
|---|---:|---:|---:|---:|---|
| **Critical** | **0** | 0 | 0 | 0 | 없음 |
| **High** | **4** | 2 | 1 | 1 | `BUG-001`, `BUG-002`, `BUG-003`, `BUG-004` |
| **Medium** | **8** | 3 | 0 | 5 | `BUG-005` ~ `BUG-012` |
| **Low** | **5** | 3 | 1 | 1 | `BUG-013` ~ `BUG-017` |
| **합계** | **17** | **8** | **2** | **7** | `BUG-001` ~ `BUG-017` |

### 2.3 배포 가능 여부 의견 (Go / No-Go)

> **판정: 조건부 보류 (Conditional Hold — v0.3 병합·배포 전 High 결함 수정 및 미검증 4건 재검증 권장)**

- **근거**:
  1. 앱 크래시나 콘솔 런타임 에러(`Critical`)는 **0건**이며, v0.2 학습 로드맵과 v0.3 모의고사·학습 기록의 기본 플로우는 정상 동작합니다.
  2. 그러나 현재 운영 URL에는 v0.2만 배포되어 있고(`BUG-001`), v0.3을 그대로 병합·배포할 경우 **오답노트 재풀이 시 개념 완료 미반영(`BUG-002`)**, **PWA PNG 아이콘·iOS 메타 누락(`BUG-003`)**, **Service Worker 오프라인 구버전 캐시 고착(`BUG-004`)** 등 사용자 체감도가 높은 High 결함 3건이 운영에 그대로 노출됩니다.
  3. 또한 오프라인 복구·실기기 PWA 설치·15분 타임아웃 자동 제출·D-Day 경과일 런타임 렌더링 4건이 **미검증** 상태이므로, Technical Lead의 High 결함 패치 이후 해당 4건을 포함한 회귀 QA를 마친 뒤 `main` 병합 및 배포를 권장합니다.

---

## 3. 실제 브라우저 테스트 vs 정적 코드 분석 결과 구분

### 3.1 실제 브라우저 테스트로 검증된 결과

- **테스트 대상**:
  1. 운영 서비스 `https://www.sssrobotics.com/sssrobotics-academy/` (`origin/main`, BETA v0.2)
  2. `origin/feature/app-development` (`63abde5ba62a5a242be15871e02965e1552419bb`, BETA v0.3) — 원본 저장소를 건드리지 않고 `git archive`로 별도 로컬 프리뷰 서버에 배포해 실행
- **정상 동작 확인 (`PASS`)**:
  - v0.2 운영·v0.3 프리뷰 모두 초기 로드 HTTP `200`, 콘솔 에러 `0`건.
  - 맞춤형 학습 기간: 프리셋(`3`/`7`/`14`/`30일`) 클릭 시 `#period`·`#target` 동기화, 비정상 입력(`0`, `91`, `-5`, `""`, `1.5`, 당일/과거/+95일) 차단 및 `#err` 표시, 유효 기간 `7일` 저장 후 로드맵 7일 분배(2/2/2/1/2/2/1) 및 새로고침 영속성.
  - 개념 학습: 확인 문제 오답 시 피드백·정답·해설 출력 및 선택지 비활성화, 로드맵 경유 정답 시 진도율(`8%`)·남은 개념(`11`)·로드맵 재배치 정상 반영.
  - 모의고사(v0.3): `12문항 · 15분 연습 모드`, 타이머 카운트다운(`15:00` → `14:58`), 선택지 `.selected`, 진행률 바, `이전`/`다음`/문항 점프, 하단 탭 이탈 확인창(취소 시 유지 / 확인 시 미저장 종료), 제출 후 결과(`%`, 정답/미응답 수, 12문항 개별 해설).
  - 학습 기록(v0.3): 모의고사 결과 역순 기록 및 새로고침 후 통계/기록 영속성 유지.
  - 모바일(`375x667`): 가로 오버플로우 없음, v0.2 4탭 및 v0.3 5탭 모두 단일 행 정렬 정상.
- **실제 브라우저에서 확인된 결함 (`FAIL`)**:
  - `BUG-001` (High): 운영 서비스에 v0.3 모의고사(`시험`)·학습 분석(`분석`) 미배포.
  - `BUG-002` (High): 오답노트 `다시 풀기`로 정답을 맞혀도 `완료 개념(state.done)`에 미반영(`0%` 유지).
  - `BUG-003` (High, 정적 병행): `<link rel="icon">`·`apple-touch-icon` DOM 부재 및 `/sssrobotics-academy/favicon.ico` HTTP `404`.
  - `BUG-006` (Medium): 모의고사 하단 `1`~`12` 문항 점프 버튼에 현재 풀이 중인 문항 시각적 표시 없음.
  - `BUG-007` (Medium): 제출 확인창에 미응답 수 안내 누락; 미응답 9문항이 전부 오답노트에 자동 등록됨(총 10개).
  - `BUG-010` (Medium): 동일 날짜 2회 응시 시 기록 2건 모두 `2026-12-10`으로만 표시되어 시각/회차 구분 불가.
  - `BUG-013` (Low): 완료 개념 0개일 때 `완료한 개념` 빈 카드 렌더링.
  - `BUG-014` (Low): 오답노트 카드에 문제·정답 미표시 및 전체 오답 연속 풀이 버튼 없음.
  - `BUG-016` (Low, 정적 병행): 하단 탭 현재 활성 상태 표시 누락.
  - `BUG-017` (Low): 결과 화면에 `오답 복습`/`다시 응시` 바로가기 없음; 375px 모바일에서 번호판 2행(`8`~`12`)과 제출 버튼이 하단 고정 `nav` 아래로 스크롤 필요.

### 3.2 정적 코드 분석으로 식별된 결과

- **분석 대상**: `origin/main` 및 `origin/feature/app-development`의 `index.html`, `data.js`, `manifest.json`, `sw.js`, `icon.svg` 전체
- **정적 분석 확정 결함**:
  - `BUG-003` (High, 브라우저 병행): `manifest.json`에 `icon.svg`(`sizes: "any"`)만 존재하며 `192x192`/`512x512` PNG 및 `maskable` 아이콘 누락.
  - `BUG-004` (High): `sw.js`의 `CACHE = 'sss-academy-v1'` 고정, 온라인 `fetch` 성공 시 `cache.put` 미수행, `activate` 구 캐시 삭제 및 `skipWaiting()` 부재.
  - `BUG-005` (Medium): `daysLeft()`의 `Math.max(0, ...)` 절사로 시험 당일(`D-DAY`)과 시험일 경과(`D+N`) 미구분; `daysLeft()===0` 시 `road()`의 `남은 0일` 표기와 `plan()`의 당일 전량 배치 모순.
  - `BUG-008` (Medium): `navigate()` 이탈 보호가 하단 `<nav>`에만 묶여 외부 링크(`target="_blank"` 없음)·새로고침·뒤로가기 시 시험 상태 즉시 유실; `#clock` 임박 색상 미변경; `confirm()` 도중 타임아웃 시 취소 클릭 후 자동 제출 경합.
  - `BUG-009` (Medium): 저장된 `target`이 90일 초과인 상태에서 설정 진입 시 `#period`(90 클램프)와 `#target`(원값)이 불일치하여 무수정 저장 시 검증 실패.
  - `BUG-011` (Medium): `state.history`에 모의고사 결과만 기록(일반 퀴즈/개념 확인 제외), 데이터 초기화 기능 부재.
  - `BUG-012` (Medium): `data.js` 필드를 HTML 이스케이프 없이 `innerHTML`에 직접 보간(`origin/feature/openusd-content` 등 `<primPath>` 포함 콘텐츠 연동 시 깨짐/XSS 위험).
  - `BUG-015` (Low): 설정 화면 취소 버튼·프리셋 활성 표시 없음; 완료 후/90일 설정 시 빈 복습 카드 최대 90개 생성.
  - `BUG-016` (Low, 브라우저 병행): 미사용 `legacyHome()`/`legacyRoad()`(하드코딩 `12`) 및 중복 CSS 규칙 잔존, `localStorage` 부분 손상 객체 방어 미흡.

### 3.3 미검증 항목 (`NOT_VERIFIED` — 정상 판정 보류)

1. **`TC-11` D-Day 당일 / 경과일 / 95일 초과 런타임 DOM 렌더링**: 브라우저 테스트 환경에서 `page.evaluate` 및 `localStorage` 직접 주입 제한으로 런타임 화면 미확인.
2. **`TC-18` 모의고사 15분 제한 시간 만료(`0:00`) 자동 제출**: 15분 대기 또는 시계 모킹 미수행.
3. **`TC-30` Service Worker 런타임 등록·Cache Storage 실측·오프라인 새로고침 복구**: `page.evaluate` 및 오프라인 에뮬레이션 제한으로 런타임 미확인.
4. **`TC-31` 실기기(Android Chrome / iOS Safari) PWA 설치 및 홈 화면 추가**: 실기기 테스트 미수행.

---

## 4. 집중 검수 6대 기능 종합 평가

| 영역 | v0.2 (`main`) | v0.3 (`app-development`) | 핵심 이슈 |
|---|---|---|---|
| **1. 맞춤형 학습 기간** | 브라우저 검증(부분 통과) | 동일 로직 유지 | `BUG-009`, `BUG-013`, `BUG-015` |
| **2. D-Day 카운트다운** | 브라우저 부분 검증 + 정적 분석 | 동일 로직 유지 | `BUG-005` (`TC-11` 미검증) |
| **3. 모의고사** | **미구현 (운영 미배포)** | 브라우저 검증(결함 확인) | `BUG-001`, `BUG-006`, `BUG-007`, `BUG-008`, `BUG-017` (`TC-18` 미검증) |
| **4. 오답노트** | 브라우저 검증(결함 확인) | 브라우저 검증(결함 확인) | `BUG-002` (High), `BUG-007`, `BUG-014` |
| **5. 학습 기록** | **미구현 (운영 미배포)** | 브라우저 검증(부분 통과) | `BUG-001`, `BUG-010`, `BUG-011` |
| **6. PWA 기능** | 브라우저 부분 검증 + 정적 분석 | 동일 파일 유지 | `BUG-003` (High), `BUG-004` (High) (`TC-30`, `TC-31` 미검증) |

---

## 5. 테스트 증빙 스크린샷

호스트 브라우저 검증을 통해 확보한 모바일(`375x667`) 증빙 이미지 2종을 [`qa/screenshots/`](./screenshots/)에 첨부했습니다.

| 파일 | 대상 | 확인 사항 |
|---|---|---|
| [`v0.2-live-mobile-home-375x667.png`](./screenshots/v0.2-live-mobile-home-375x667.png) | 운영 `origin/main` (BETA v0.2) | `D-7`, 진도 `8%`, 정답률 `67%`, 남은 개념 `11`, 하단 4탭(활성 표시 없음), 가로 오버플로우 없음 |
| [`v0.3-appdev-mobile-mock-375x667.png`](./screenshots/v0.3-appdev-mobile-mock-375x667.png) | 프리뷰 `origin/feature/app-development` (BETA v0.3) | `MOCK PRACTICE · 1 / 12`, 타이머 `14:52`, 보기 4개, 번호판 `1`~`12`(현재 문항 강조 없음, 2행 하단 스크롤 필요), 하단 5탭 1줄 배치 |

---

## 6. 협업 팀별 후속 권장 사항

- **Technical Lead (ChatGPT)**: [`qa/BUG_REPORT.md`](./BUG_REPORT.md)의 `BUG-002` → `BUG-003` → `BUG-004`(High) 우선 수정 후, `BUG-005`~`BUG-012`(Medium) 순차 반영 및 `feature/app-development` 통합 준비 권장.
- **Education Engineer (Claude)**: `origin/feature/openusd-content`(`1568fe1`)의 30레슨 데이터를 앱과 통합할 때 `BUG-012`(HTML 이스케이프) 및 `data.js`↔`content/lessons.json` 스키마 정합성 사전 합의 권장.
- **PM (사용자)**: 아래 3건의 제품 정책 확정 필요
  1. 오답노트 `다시 풀기` 정답 시 개념 완료(`state.done`)로 인정할지 여부 (`BUG-002`)
  2. 모의고사 미응답 문항을 오답노트에 자동 편입하고 누적 정답률 분모에 포함할지 여부 (`BUG-007`)
  3. 시험일 경과 시 표기(`D+N` vs `종료`) 및 새 목표일 재설정 유도 방식 (`BUG-005`)
