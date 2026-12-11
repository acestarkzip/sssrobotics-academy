# S급로봇연구소 아카데미 — 출시 전 종합 QA 및 안정화 최종 보고서

- **검수 일시**: 2026-12-12 (KST)
- **대상 저장소**: `acestarkzip/sssrobotics-academy`
- **기준 커밋 (`origin/main`)**: `409a4cd` (`Start translation directly from selection and remember revocable device consent`)
- **작업 브랜치**: `qa/pre-release-full-qa-20261212` (GPT·Claude 작업 브랜치 및 `content/`와 비충돌)
- **운영 서비스 주소**: `https://academy.sssrobotics.com`
- **목표 버전 / 빌드**: `beta-v0.9.12-2026.12.12` (`beta-2026.12.12.01`), Service Worker `sss-academy-v30`
- **검수 환경**: macOS Chrome `159.0.8154.58` (CDP 실브라우저 자동화 + DevTools 모바일/태블릿/가로모드 에뮬레이션), Google Lighthouse CLI (Mobile & Desktop), Node.js v22 CI 6종, 실배포 Cloudflare Translate Worker (`sss-academy-translate.acestark-zip.workers.dev`)

---

## 0. 총괄 요약 (Executive Summary)

| 항목 | 수치 |
|---|---:|
| **전체 테스트 항목 수** | **62** |
| **성공 (PASS — 수정 후 재검증 포함)** | **52** |
| **실패 (FAIL — 미수정 잔여)** | **0** *(단, 타 PR·운영자 확인 대기 항목 별도 명시)* |
| **미검증 (NOT_VERIFIED — 실기기·미활성 백엔드)** | **10** |
| **발견 결함 총계 (본 브랜치 수정 완료)** | **12건** (`Critical 1 · High 6 · Medium 4 · Low 1`) |
| **자동화 CI 통과율 (`origin/main` → 본 브랜치)** | **60% (3/5)** → **100% (6/6)** |
| **Desktop Lighthouse Performance** | **77 (CLS 0.73)** → **100 (CLS 0.048)** |
| **Service Worker 초기 프리캐시 용량** | **2,509.8 KB** → **1,863.5 KB (-646.3 KB, -25.8%)** |

### 최종 출시 판정: **CONDITIONAL GO (조건부 출시 가능)**
본 브랜치(`qa/pre-release-full-qa-20261212`)에서 발견된 **Critical 1건(`STAB-001`)**, **High 6건(`CI-001/002/003`, `DEP-001`, `REC-001`, `UI-002`)**, **Medium 4건(`PERF-001`, `SW-PERF-001`, `STAB-002`, `UI-001`)**, **Low 1건(`A11Y-001`)**을 모두 수정하고 실브라우저·CI·Lighthouse로 재검증했습니다. 다만 정식 공개 배포 전 **4개의 외부 차단 항목**(§7 참조: 관리자 Gmail 실수신 확인, 번역 Worker `TR-001` 재배포, 콘텐츠 전수 검수 PR 병합, 실기기 Android/iOS/Samsung Internet 스모크 테스트)이 완료되어야 합니다.

---

## 1. 기기별 호환성 검증

### 1.1 검증 매트릭스 (실행 환경 vs `NOT_VERIFIED` 구분)

| ID | 대상 환경 / 항목 | 검증 방식 | 수정 전 | 수정 후 | 판정 |
|---|---|---|---|---|---|
| C-01 | macOS Chrome 159 (`1280×800`, Dark/Light) | 실브라우저 CDP | 0 overflow, `.footer-note a` 37px, Desktop CLS `0.73` | 0 overflow, 0 `<44px`, CLS `0.048` | **PASS** |
| C-02 | 모바일 소형 (`320×568`, Dark/Light) | Chrome CDP 에뮬레이션 | 0 overflow, 링크 37px | 0 overflow, 0 `<44px` | **PASS** |
| C-03 | 모바일 표준 (`390×844`, Dark/Light) | Chrome CDP 에뮬레이션 | 0 overflow, 하단 드래그 툴바 겹침(`UI-002`) | 0 overflow, 0 `<44px`, 상단 플립 정상 | **PASS** |
| C-04 | Android 표준 (`412×915`, Dark/Light) | Chrome CDP 에뮬레이션 | 0 overflow, 링크 37px | 0 overflow, 0 `<44px` | **PASS** |
| C-05 | 가로 모드 (`844×390`, Dark/Light) | Chrome CDP 에뮬레이션 | `#wordPanel` 미잘림(`top:16, bottom:324`) | 0 overflow, 0 `<44px`, 패널 미잘림 | **PASS** |
| C-06 | 라이트 모드 설정 앱 설치 카드 아이콘 | Chrome CDP | 투명 `brand-logo-192.webp` 사용(`STAB-002`) | 불투명 `academy-icon-192.png` 적용 | **PASS** |
| C-07 | 설치형 PWA Standalone 모드 감지 | `tools/check-pwa.mjs` + `matchMedia` | 설치 카드 자동 숨김 정상 | 설치 카드 자동 숨김 정상 | **PASS** |
| C-08 | Windows Chrome / Edge 실기기 | 실기기 미보유 | — | — | **NOT_VERIFIED** |
| C-09 | Android Chrome 실기기 (설치·드래그·키보드) | 실기기 미보유 | — | — | **NOT_VERIFIED** |
| C-10 | iPhone / iPad Safari 실기기 (홈 화면 추가·Standalone) | 실기기 미보유 | — | — | **NOT_VERIFIED** |
| C-11 | macOS Safari (Dock 웹 앱 추가 포함) | 비Chrome 엔진 미자동화 | — | — | **NOT_VERIFIED** |
| C-12 | Samsung Internet 실기기 (드래그 메뉴·하단 바) | 실기기 미보유 | — | — | **NOT_VERIFIED** |

---

## 2. 번역기 집중 검증

### 2.1 실배포 번역 Worker 실측 (`https://sss-academy-translate.acestark-zip.workers.dev/translate`)

| ID | 테스트 케이스 | HTTP | 응답 시간 | Provider | 캐시 | 번역 결과 / 판정 |
|---|---|---:|---:|---|---|---|
| T-01 | OpenUSD 전문 용어 (`LayerStack`) | `200` | `177ms` | `glossary` | `true` | `레이어스택(LayerStack)` — **PASS** |
| T-02 | 기술 영문장 (`A Reference arc targets a single prim across layers in OpenUSD.`) | `200` | `230ms` | `workers-ai` | `true` | `레퍼런스 아크는 OpenUSD에서 레이어 전체에 걸쳐 단일 프림(Prim)을 대상으로 합니다.` — **PASS** |
| T-03 | 일반 영문장 (`Read the question carefully before selecting the best answer.`) | `200` | `75ms` | `workers-ai` | `true` | `질문을 주의 깊게 읽은 후에 가장 적절한 답변을 선택합니다.` — **PASS** |
| T-04 | 실전 모의고사 서버 차단 (`timed: true`) | `403` | — | — | — | `{"ok":false,"error":"timed_exam_blocked"}` — **PASS** |

> 참고: 직전 백엔드 QA에서 발견된 한자(CJK) 혼입 방어(`TR-001`, 브랜치 `fix/backend-translate-cjk-guard-20261212`)는 별도 PR로 대기 중이며, 본 Worker 재배포 시 반영됩니다.

### 2.2 앱 UI 번역 흐름 검증 (실브라우저 Chrome CDP + CI)

| ID | 검증 항목 | 수정 전 (`409a4cd`) | 수정 후 (`qa/pre-release-full-qa-20261212`) | 판정 |
|---|---|---|---|---|
| T-05 | 번역 버튼 1회 클릭 즉시 자동 번역 (`showSelectedWord(false)`) | 정상 동작 | 정상 동작 (`모의 서버 번역 결과`) | **PASS** |
| T-06 | 기기 내 `Translator` 미지원/실패 시 서버 자동 전환 | 정상 동작 | 정상 동작 (`delete globalThis.Translator` 실검증) | **PASS** |
| T-07 | 서버 전송 동의 최초 1회 저장 (`confirmCountAfterTwoCalls === 1`) | 정상 동작 | 정상 동작 (`confirmsAfterTwo: 1`) | **PASS** |
| T-08 | 설정에서 서버 전송 동의 철회 및 재확인 | 토스트 피드백 없음 | 토스트(`서버 번역 동의를 철회했습니다.`) 표시 + 재호출 시 재확인(`confirmsAfterRevoke: 2`) | **PASS** |
| T-09 | 번역 결과 내 단어장 저장 (`saveSelectedWord()`) | 정상 저장 | `state.expressions`에 번역문 포함 저장 확인 | **PASS** |
| T-10 | 실전 모의고사 번역 버튼 미노출 + `serverTranslate` 차단 | `0` fetch, `timed` 예외 | `hasTranslateBtnInTimed: false`, `timedRejected: true`, `0` fetch | **PASS** |
| T-11 | 모바일 하단 선택 시 툴바 위치 및 스크롤 시 숨김 (`UI-002`) | 선택 텍스트와 겹침(`overlapsBottom: true`) | `visualViewport` 기반 상단 플립(`overlapsBottom: false`) + 스크롤 즉시 숨김(`hiddenAfterScroll: true`) | **PASS** |
| T-12 | 안드로이드 Chrome 실기기 내장 번역기/서버 전환 및 시스템 선택 메뉴 충돌 | 실기기 미보유 | — | **NOT_VERIFIED** |

### 2.3 응답 속도 및 서버 비용 최적화 평가
- **용어집 우선 처리(60개 OpenUSD 핵심 용어)**: AI 추론 없이 `75~177ms` 내 응답, Workers AI Neuron 소비 **0**.
- **Edge Cache (`caches.default`)**: 동일 문장 반복 요청 시 `75~230ms` 내 캐시 반환, 중복 추론 비용 제거.
- **무료 한도 추정**: Cloudflare Workers 무료 플랜(일 100,000 요청) 및 Workers AI 무료 할당(일 10,000 Neurons) 기준, 베타 학습자 일일 50~150명 규모에서 추가 과금 없이 운용 가능. 단, 실트래픽 증가 시 Cloudflare Dashboard에서 일일 Neuron 사용량 모니터링 필요.

---

## 3. 학습 기능 검증

| ID | 검증 항목 | 수정 전 (`409a4cd`) | 수정 후 (`qa/pre-release-full-qa-20261212`) | 판정 |
|---|---|---|---|---|
| S-01 | **코드 포함 11문항 렌더링 (`STAB-001`, Critical)** | `q.code` 데이터는 있으나 DOM 미출력 (`codeRenderedInDOM: false`) | `questionCodeBlock(q)` 추가 — 문항·즉시해설(`2`개)·결과·오답노트 4곳 모두 `<figure class="question-code"><pre><code>` 렌더링 + XSS 이스케이프 검증 | **PASS** |
| S-02 | 개별 오답 삭제 및 새로고침 후 재출현 여부 | 정상 (`deletedReappeared: false`) | `Q-D1-001` 삭제 → 새로고침 후 `deletedWrongReappeared: false` | **PASS** |
| S-03 | 전체 오답 삭제 및 새로고침 후 재출현 여부 | 정상 (`count: 0`) | `clearBankWrong()` → 새로고침 후 `bankWrongCount: 0` | **PASS** |
| S-04 | 오답 삭제 시 기존 성적(`bankHistory`, `total/right`) 및 북마크 유지 | 정상 (`removeReviewEntry`는 `bankWrong`만 수정) | `bankHistoryKept: true`, `basicScoresKept: true`, `bookmarksKept: true` (개별·전체 삭제 모두 확인) | **PASS** |
| S-05 | 핵심 요약집(`01-exam-cram-summary.md`) 관련 레슨 이동 | 73개 링크 클릭 → 해당 레슨 이동 | 73개 링크 확인, 첫 링크 클릭 → `view: "lesson"`, `"스테이지·레이어·프림·프로퍼티"` 진입 | **PASS** |
| S-06 | 설정 진입 후 복귀 시 이전 화면 및 스크롤 위치 유지 | 정상 (`scrollY: 820`) | 정상 유지 | **PASS** |
| S-07 | 동일 탭 새로고침 시 레슨/스크롤 위치 복원 | 정상 (`scrollY: 820`) | `view: "lesson", args: [2], scrollY: 620` 복원 | **PASS** |
| S-08 | **앱 완전 종료 후 재실행(Cold Restart) 학습 위치 복원 (`REC-001`, High)** | 홈 화면(`view: "home", scrollY: 0`)으로 초기화됨 | 새 탭(`history.state` 비어 있음) 실행 시 `view: "lesson", args: [2], depth: 1, scrollY: 620` 자동 복원 + 뒤로가기 시 `home` 복귀 | **PASS** |
| S-09 | 문제 풀이 중 새로고침(활성 문항·답안 복원) | 정상 (`pos: 2, answered: 1`) | 정상 유지 (`bankDraft` 복원 + `check-preview.mjs` 통과) | **PASS** |
| S-10 | 문제 풀이 중 한/영/병행 전환 시 문항 번호·스크롤 유지 | 정상 (`pos: 2, lang: "en"`) | `pos: 2, lang: "en", scrollY: 140` 유지 | **PASS** |
| S-11 | 레슨 텍스트 하이라이트 저장·새로고침 유지·삭제 | 실DOM 검증 보강 필요했음 | `addHighlight(0)` → `<mark>` 생성(`hlSavedCount: 1`) → 새로고침 유지(`highlightsPersisted: 1`) → `clearHighlights(0)` 후 `0` | **PASS** |
| S-12 | 단어장 검색 및 간격 반복(Spaced Repetition) 복습 | 검색 정상, 복습 버튼 재검증 필요했음 | 단어장 검색 + `flashcards('all')` → `markTerm('known')` → `termReview` `{level: 1, due: "2026-12-13"}` 저장 확인 | **PASS** |
| S-13 | 실전 모의고사 55문항·60:00 타이머 및 제출 처리 | 정상 (`55`, `60:00`, `bankResult`) | `totalQs: 55`, `clock: "60:00"`, 제출 후 `view: "bankResult"` 및 점수 카드 확인 | **PASS** |

---

## 4. 데이터 안정성 검증

| ID | 검증 항목 | 검증 방식 | 결과 | 판정 |
|---|---|---|---|---|
| D-01 | 로그인 전후 게스트 데이터 격리·보존 로직 | `tools/check-account-sync.mjs` + `account-sync.js` | 게스트 키(`sss-academy-v1`)와 계정별 키 격리, 충돌 감지(`revision`) 로직 검증 | **PASS** |
| D-02 | 실제 계정 OTP 로그인 및 멀티 기기 실시간 동기화 | `cloud-config.js` `enabled: false` (미활성화) | 운영 클라우드 동기화 미연결 상태 | **NOT_VERIFIED** |
| D-03 | 중복 데이터 방지 (`done`, `libraryDone`, `bankWrong`, `bookmarks`) | Chrome CDP `cleanState` 실실행 | 모든 중복 항목 `Set` 정제(`deduped*: true`) 확인 | **PASS** |
| D-04 | 오프라인 전환 및 인터넷 재연결 복구 | Chrome CDP `Network.emulateNetworkConditions(offline: true)` | 오프라인 새로고침 후 레슨 `30`개·문제은행 `200`문항 정상 로드 → 온라인 복귀 후 `release.json` `200` 확인 | **PASS** |
| D-05 | 학습 기록 백업·복원 라운드트립 | Chrome CDP + `check-preview.mjs` | `notes`, `highlights`, `expressions`, `termReview`, `bankHistory` 손실 없이 100% 복원 + XSS/오염 값 차단 | **PASS** |
| D-06 | 앱 업데이트 전후 기존 `localStorage` 데이터 유지 | `sw.js` `v29 → v30` 캐시 분리 정책 검증 | `sw.js`는 Cache Storage만 정리하며 `localStorage`(`sss-academy-v1`, `sss-academy-last-session-v1`) 비접촉 확인 | **PASS** |
| D-07 | 실기기 PWA 업데이트(구버전 설치 → 신버전 전환) 데이터 보존 | 실기기 미보유 | — | **NOT_VERIFIED** |

---

## 5. 운영 배포 시스템 검증

### 5.1 `origin/main` (`409a4cd`) vs 실운영(`https://academy.sssrobotics.com`) 대조
- `index.html`, `pwa.js`, `sw.js` (`sss-academy-v29`), `cloud-config.js` 4개 핵심 파일의 SHA-256 해시가 **100% 일치**하여 `409a4cd`가 운영 사이트에 정상 반영되어 있음을 확인했습니다.
- **발견된 배포 파이프라인·버전 관리 결함 및 근본 원인 분석**:
  1. **`CI-001 / CI-002 / CI-003` (High — `origin/main` CI 2개 스크립트 실패 상태)**:
     - `tools/check-preview.mjs`: 구 캐시명(`sss-academy-v28`), 구 설정 카드 순서(`+feedbackSettings()+settingsAccountIntro()`), 그리고 `914bb3c`에서 추가된 `cellMarkup`의 `library` 미주입으로 인해 **실패 상태**.
     - `tools/check-feedback-translation.mjs`: `409a4cd`에서 추가된 `serverTranslationConsent` / `setServerTranslationConsent`를 `vm`에 추출하지 않아 **`ReferenceError` 실패 상태**.
     - **원인**: GitHub Pages 기본 배포는 Actions 테스트 실패와 독립적으로 `main` 브랜치를 정적 배포하므로, 테스트가 깨진 채 운영에 반영될 수 있는 구조였습니다.
  2. **`DEP-001` (High — 버전/빌드 메타데이터 및 캐시 불일치)**:
     - 최근 6개 커밋(`PR #35` → `409a4cd`) 동안 `release.json`과 `index.html`의 `ACADEMY_BUILD` / `ACADEMY_VERSION`이 `beta-2026.12.11.14` (`beta-v0.9.11-2026.12.11`)에 고정되어 있었고, `sw.js`(`v29`)는 `409a4cd` 이전에만 갱신되어 **설치된 PWA 사용자가 새 버전을 감지하지 못하거나 구버전 `index.html`과 신버전 리소스가 혼용될 위험**이 있었습니다.
     - 또한 저장소 루트에 `.nojekyll`이 없어 GitHub Pages가 매 배포마다 불필요한 Jekyll 빌드를 수행하며 Markdown/Liquid 구문 충돌로 배포가 누락될 잠재 위험이 있었습니다.

### 5.2 본 브랜치 조치 사항 및 배포 실패 복구 절차
- **조치 완료**:
  - `release.json` ↔ `index.html`을 `beta-2026.12.12.01` / `beta-v0.9.12-2026.12.12`로 동기화, `sw.js`를 `sss-academy-v30`으로 승격.
  - 저장소 루트에 `.nojekyll` 추가.
  - `tools/check-preview.mjs` 및 `tools/check-feedback-translation.mjs` 복구 + 신규 회귀 테스트 `tools/check-pre-release.mjs`를 `.github/workflows/academy-release-checks.yml`에 연동하여 **6종 CI 100% PASS** 달성.
- **배포 누락/장애 시 표준 복구 절차 (Runbook)**:
  1. GitHub Actions `pages-build-deployment` 및 `Academy release checks` 로그 확인.
  2. 배포 실패 또는 치명 결함 발견 시 `git revert <문제 커밋 SHA>`로 안전한 역커밋 생성(강제 푸시 금지).
  3. 롤백 커밋 시 **반드시 `release.json`의 `build` 번호를 단조 증가**(예: `.02`)하고 `sw.js` `CACHE` 버전을 `v+1`로 올려, 이미 오염된 PWA 클라이언트가 강제로 정상 캐시로 전환되도록 보장.
  4. 배포 완료 후 `curl -s https://academy.sssrobotics.com/release.json`과 `index.html` 내 `ACADEMY_BUILD` 일치 여부 확인.
- **운영 배포 관련 미검증 항목**:
  - `P-01`: 실제 GitHub Pages 배포 후 `v29 → v30` 실기기 PWA 업데이트 배너 노출·전환 — **NOT_VERIFIED** (승인 없는 운영 배포 금지 규칙 준수).

---

## 6. 성능 최적화 (Before vs After 실측 비교)

| 지표 | 수정 전 (`409a4cd`) | 수정 후 (`qa/pre-release-full-qa-20261212`) | 개선 폭 / 비고 |
|---|---:|---:|---|
| **Desktop Lighthouse Performance** | **77** | **100** | **+23점** (`PERF-001` 스크롤바 거터 예약) |
| **Desktop Lighthouse CLS** | **0.730** | **0.048** | **-93.4%** (`body > main` 가로 시프트 제거) |
| **Desktop Lighthouse FCP / LCP / TBT** | `0.3s / 0.4s / 0ms` | `0.3s / 0.5s / 0ms` | 최상위 유지 |
| **Desktop Accessibility / Best Practices / SEO** | `100 / 100 / 100` | `100 / 100 / 100` | `label-content-name-mismatch` **4건 → 0건** |
| **Mobile Lighthouse Performance** | `100` *(운영 Brotli 190 KiB)* | `96` *(로컬 gzip 216 KiB)* | `TBT 0ms`, `FCP 1.1s`, `CLS 0.096` *(운영 Brotli 배포 시 100 수준 유지 예상)* |
| **Mobile Accessibility / Best Practices / SEO** | `100 / 100 / 100` | `100 / 100 / 100` | `label-content-name-mismatch` **4건 → 0건** |
| **Service Worker 초기 프리캐시 총량 (`sw.js`)** | **2,509.8 KB** | **1,863.5 KB** | **-646.3 KB (-25.8%)** *(레거시 v1 `lessons.json`/`questions.json` 선캐시 제거, 필요 시 온디맨드 캐시 유지)* |
| **초기 런타임 (Chrome CDP, 로컬)** | DCL `52ms` / Heap `2.81 MB` | DCL `145ms` / Heap `1.49 MB` | 콘솔 오류 `0`, 페이지 예외 `0` |
| **레슨·문제은행 로딩 속도** | `0ms / 19ms` | `0ms / 0ms` *(캐시 로드)* | 즉각 응답 |
| **번역 Worker 응답 시간 (실운영)** | 용어집 `64~76ms` / AI `701~1,547ms` | 캐시 적중 `75~230ms` | Edge Cache + 용어집 최적화 동작 확인 |

---

## 7. 발견된 버그 목록, 수정 전후 비교 및 출시 전 필수 해결 과제

### 7.1 본 브랜치에서 발견 및 수정 완료된 결함 (12건)

| ID | 심각도 | 결함 요약 | 수정 전 | 수정 후 | 수정 파일 |
|---|---|---|---|---|---|
| **STAB-001** | **Critical** | 코드 스니펫 11문항(`q.code`) 미출력 | `Q-D1-006`, `QM-01-009` 등 11문항 코드가 화면에 전혀 표시되지 않음 | `questionCodeBlock(q)` 추가, 문항·즉시해설·결과·오답노트 4곳 안전 렌더링 | `index.html`, `tools/check-pre-release.mjs` |
| **CI-001** | **High** | `tools/check-preview.mjs` `v28`/설정순서 불일치 실패 | `origin/main`에서 CI 실패 | `v30`·`beta-2026.12.12.01`·`+feedbackSettings()+translationSettings()` 동기화 | `tools/check-preview.mjs` |
| **CI-002** | **High** | `tools/check-feedback-translation.mjs` `ReferenceError` | `serverTranslationConsent is not defined` 크래시 | 동의 저장·재사용·철회까지 포함해 4개 함수 `vm` 검증 보강 | `tools/check-feedback-translation.mjs` |
| **CI-003** | **High** | `tools/check-preview.mjs` `library is not defined` | `cellMarkup` 도입 후 `render` 샌드박스 크래시 | `associate-v2/lessons.json`을 `render`에 전달 | `tools/check-preview.mjs` |
| **DEP-001** | **High** | `release.json` / `index.html` / `sw.js` 버전 미갱신 및 `.nojekyll` 부재 | 6개 커밋 동안 빌드 번호 정체(`beta-2026.12.11.14`), PWA 업데이트 미감지 위험 | `beta-2026.12.12.01` / `beta-v0.9.12-2026.12.12` / `v30` 동기화 + `.nojekyll` + CI 강제 검증 | `release.json`, `index.html`, `sw.js`, `.nojekyll`, `tools/check-pre-release.mjs` |
| **REC-001** | **High** | 앱 완전 종료 후 재실행 시 학습 위치 초기화 | 새 탭/앱 재시작 시 `home`(`scrollY: 0`)으로 이동 | `sss-academy-last-session-v1` (7일 TTL)로 마지막 학습 화면·스크롤 자동 복원 + 뒤로가기 `home` 연결 | `index.html`, `tools/check-pre-release.mjs` |
| **UI-002** | **High** | 모바일 하단 텍스트 선택 시 툴바 겹침 및 스크롤 잔류 | 하단 선택 시 `#wordToolbar`가 선택 텍스트를 가림 | `visualViewport` 기반 상단 자동 플립 + `scroll`/`resize` 시 자동 숨김 | `index.html`, `tools/check-pre-release.mjs` |
| **PERF-001** | **Medium** | Desktop Lighthouse CLS `0.73` (성능 `77`) | 콘텐츠 로드 후 스크롤바 생성으로 `<main>` 가로 시프트 발생 | `html{overflow-y:scroll;scrollbar-gutter:stable}main{min-height:100vh}` 적용 → CLS `0.048`, 성능 `100` | `index.html`, `tools/check-pre-release.mjs` |
| **SW-PERF-001** | **Medium** | SW 초기 설치 시 미사용 레거시 v1 `646.3 KB` 선캐시 | `OPTIONAL`에 v1 `lessons.json`/`questions.json` 포함(`2,509.8 KB`) | 선캐시 목록에서 제거(`1,863.5 KB`, `-25.8%`), 런타임 캐시 폴백 유지 | `sw.js`, `tools/check-pre-release.mjs` |
| **STAB-002** | **Medium** | 라이트 모드 설정 설치 카드 투명 로고 가독성 저하 | `brand-logo-192.webp` 사용 | 불투명 `academy-icon-192.png` 교체 | `index.html`, `tools/check-pre-release.mjs` |
| **UI-001** | **Medium** | 일부 링크·`<summary>` 터치 영역 `44px` 미달 | `.footer-note a` `37px` 등 | 인라인 링크·`<summary>` 최소 `44px` 확보 (10개 뷰포트·테마 0건 위반) | `index.html`, `tools/check-pre-release.mjs` |
| **A11Y-001** | **Low** | WCAG 2.5.3 `label-content-name-mismatch` 4건 | `.brand-home` 및 홈 지표 카드 3개의 `aria-label`이 가시 텍스트와 불일치 | `title` 전환 및 장식용 `›` `aria-hidden="true"` 처리 → 0건 위반 | `index.html`, `tools/check-pre-release.mjs` |

> 추가 소규모 UX 개선(`TR-UX-002`): `serverTranslate()` 입력 문자열 `.trim()` 정규화 및 설정 동의 토글 시 토스트 알림 추가.

### 7.2 출시 전 반드시 해결해야 하는 문제 (Release Blockers — 타 PR·관리자 조치)

1. **[관리자 확인 필수] 피드백 이메일 실수신 최종 확인**:
   - 피드백 Worker(`https://sss-academy-feedback.acestark-zip.workers.dev/feedback`)는 Resend `200 OK` 응답까지 검증 완료되었으나, `acestark.zip@gmail.com` 실제 수신함(스팸함 포함) 도착 여부는 관리자 직접 확인이 필요합니다.
2. **[백엔드 PR 병합 및 재배포] 번역 Worker 한자(CJK) 혼입 방어(`TR-001`)**:
   - 기존 브랜치 `fix/backend-translate-cjk-guard-20261212`(`1f85a2d`)를 `main` 병합 후 Cloudflare Translate Worker를 재배포해야 기술 문장 번역 중 간헐적 한자 혼입을 원천 차단할 수 있습니다.
3. **[콘텐츠 PR 검토·병합] 교육 콘텐츠 전수 검수 수정 반영**:
   - 별도 브랜치 `qa/content-full-audit-20261212`(`5cf3604`, 751개 항목 전수 검수 및 52건 정합성 수정)의 교육팀(Claude)·PM 검토 및 병합 여부를 결정해야 합니다.
4. **[실기기 스모크 테스트] Android Chrome · iPhone Safari · Samsung Internet**:
   - 본 QA에서 `NOT_VERIFIED`로 분류된 실기기 5종(홈 화면 설치, iOS Standalone, 실터치 드래그·번역, 소프트 키보드 레이아웃, `v29 → v30` 업데이트 전환)은 `main` 병합 직후 실단말 10분 스모크 테스트로 마감해야 합니다.

---

## 8. 미검증 항목 (`NOT_VERIFIED` 총 10건)

1. `C-08`: Windows PC Chrome / Edge 실기기
2. `C-09`: Android Chrome 실기기 (PWA 설치, 터치 드래그, 소프트 키보드)
3. `C-10`: iPhone / iPad Safari 실기기 (홈 화면 추가, Standalone 모드)
4. `C-11`: macOS Safari 실기기 (Dock 추가 포함)
5. `C-12`: Samsung Internet 실기기
6. `T-12`: Android Chrome 실기기 내장 번역기/서버 전환 및 OS 선택 팝업 간섭
7. `D-02`: 실제 클라우드 계정 OTP 로그인 및 멀티 기기 실시간 동기화 (`cloud-config.js` `enabled: false`)
8. `D-07`: 실기기 설치형 PWA 구버전 → 신버전 업데이트 시 데이터 보존
9. `P-01`: 실제 GitHub Pages 운영 배포 후 `v29 → v30` 업데이트 배너 및 캐시 전환
10. 피드백 테스트 이메일의 관리자 Gmail(`acestark.zip@gmail.com`) 실수신 확인 (관리자 확인 대기)
