# S급로봇연구소 아카데미 — 출시 통합 검수 준비 및 릴리스 사인오프 보고서

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-11 (KST)
- **검수 대상**:
  - 브랜치 / PR: `origin/release/beta-preview` (PR `#9`)
  - **실제 검수 커밋 SHA**: **`9b510af41c9066a02680f561a701b357de3a7d06`**
  - 병합 구성: `b5ebcbe` (PR `#7` UI/UX 리뉴얼 최종본) + `89ddfd9` (PR `#8` 학습 자료실) + 프리뷰 검증 스크립트(`tools/check-preview.mjs`) + `sw.js` `sss-academy-v7`
- **검증 환경**: 원본 앱 소스 무수정, `git archive` 읽기 전용 로컬 서버 + Headless Chrome CDP 실브라우저 자동화 + `tools/check-release.mjs` + `tools/check-preview.mjs` + `resources/openusd/tools/check_resources.py` (브라우저 콘솔 에러 **0건**)

---

## 1. 종합 판정 (Executive Summary)

> **현재 커밋(`9b510af`) 기준 판정:**
> - **통합 회귀 기준선 (PR `#7` + PR `#8` + `RES-001` 해결): ✅ PASS (Critical 0 · High 0)**
> - **정식 출시 최종 GO: ⏳ 조건부 대기 — Technical Lead의 `RES-002`(Markdown 렌더링) 및 `RES-003`(홈 도구 그리드 레이아웃) 수정 반영 후 1회 최종 재검증 뒤 GO 전환 권장**

| 항목 | 결과 |
|---|---|
| **실제 검수 커밋 SHA** | `9b510af41c9066a02680f561a701b357de3a7d06` |
| **결함 집계 (`9b510af` 기준)** | **Critical 0 · High 0 (`RES-001` 해결됨) · Medium 2 (`RES-002`, `RES-003` 수정 예정) · Low 4 (비차단 백로그)** |
| **TASK 01 통합 회귀 통과율** | **7 / 7 (100% PASS)** |
| **자동 릴리스 게이트** | `tools/check-release.mjs` **PASS** · `tools/check-preview.mjs` **PASS** |
| **브라우저 콘솔/런타임 오류** | **0건** |
| **미검증 항목 (`NOT_VERIFIED`)** | 실기기 스마트폰(Android Chrome / iOS Safari) 및 운영 도메인 배포 후 검증(TASK 03), `04-hands-on-guide.md` Python(`pxr`) 코드 16건 런타임 실행(`usd-core` 미설치) |

---

## 2. TASK 01 — 통합 버전 회귀 검수 결과 (`9b510af`)

| # | 검수 항목 | 검증 방법 | 결과 | 실측 근거 (`9b510af`) |
|---:|---|---|---|---|
| **1** | **PR `#7` `RED-001`~`RED-005` + 신규 수정 유지** | CDP 실브라우저 | **PASS** | • **`RED-001`**: 긴 레슨 하단(`3,174px`) → `다음 레슨`(`0px`), `관련 문제 풀기`(`0px`), `시험 제출`(`686px→0px`) 전 경로 스크롤 초기화 유지<br>• **`RED-002`**: 오답 복습(`← 오답노트`, 활성 탭 `wrong`, 복귀 `오답노트`), 북마크 복습(`← 저장한 문제`), 하위 4화면(`settings`·`backupPage`·`flashcards`·`bookmarkPage`) 상단 `.backline` 유지<br>• **`RED-003`**: 브랜드/히어로 OpenUSD 중앙 노드 큐브, 헤더 슬라이더(`3` 핸들), `오답` 탭 회전 복습 아이콘(`M3 12a9 9 0 1 1 3 6.7M3 4v8h8`) 유지<br>• **`RED-004` (`375×667`)**: 북마크 컴팩트 버튼 `65×44px`, 선택지 A 하단 `485px <= 602px`(하단 바 위 노출), `.presets` 최소 `45×44px`, 결과 링 `108×108px`, 주 CTA 하단 `555px <= 602px` 유지<br>• **`RED-005`**: 온보딩 Primary CTA 1개(`heroBtnBefore: "wide"` → 설정 후 `"primary wide"`), `.result-ring` `role="img" aria-label="정답률 88%"` 유지<br>• **동일 세트 재풀이**: `retryLastBank()` 동일 문항 ID 배열 재출제(`sameSetRetried: true`) 유지 |
| **2** | **30개 레슨 및 200개 문제은행** | `check-release.mjs` + CDP | **PASS** | `content/lessons.json` **30개**, `content/questions.json` **200개** 정상 로드. 번역·참조·JS 문법·모의고사 100회 샘플링·PWA 자산·CNAME 전수 **PASS** |
| **3** | **레슨별 연속 학습** | CDP 전수 검증 | **PASS** | 30개 전체 레슨(`L-D1-01`~`L-D4-08`) `lessonPractice()` 확인: 최소 **5문항** ~ 최대 **8문항** (범위 이탈 **0건**). `completeAndNext(0)` 실행 시 다음 레슨(`Attributes and Relationships`) 이동 및 스크롤 `0px` 정상 |
| **4** | **55문항 · 60분 모의고사** | CDP 실브라우저 | **PASS** | `startBank(true)` 실행 시 정확히 **55문항** 출제, 영역 가중치 **`D1:15 / D2:14 / D3:13 / D4:13`** 일치, `bankTimer` 활성 및 `#bankClock` `60:00` 표시, 제출 후 채점·결과 화면 정상 |
| **5** | **기존 학습 기록 보존 및 백업·복원** | `check-preview.mjs` + CDP | **PASS** | `sss-academy-v1`에 기존 기록(`done: [0,1,2]`, `libraryDone: ['L-D1-01','L-D1-02']`, `bankWrong`, `bookmarks`, `bankHistory`) 주입 후 새로고침 시 전 항목 100% 보존. `backupPage()` 내보내기 버튼 및 JSON 복원 파일 입력 정상. `check-preview.mjs`의 legacy state & invalid input 테스트 **PASS** |
| **6** | **학습 자료실 5종** | `check_resources.py` + CDP | **PASS** *(파서·레이아웃은 TASK 02 분리)* | 5종 Markdown 전체 로드, 표 **32개** `.resource-table` 가로 스크롤 래퍼, 코드 블록 **25개** 정상 렌더링. `320px`·`390px`·`1280px` 가로 오버플로우 **0건**. XSS 악성 입력 5종 주입 시 `dangerousNodes: 0`, `xssTriggered: false`. `check_resources.py` 교차 참조(레슨 288·문항 432·출처 43·7/14/30일 플랜·모의고사 A/B 55문항) 일치 |
| **7** | **서비스 워커 `v7` 및 오프라인 기능** | CDP SW + 오프라인 에뮬레이션 | **PASS** | `sw.js` 캐시 키 **`sss-academy-v7`** 정상 활성화(`state: "activated"`, `controllerActive: true`), 총 **19개 파일 사전 캐싱**(4개 콘텐츠 JSON + 5개 보충 자료 `.md` 전수 포함). 네트워크 차단(`navigator.onLine = false`) 후 페이지 새로고침 시 30레슨·200문항·5종 자료 모두 오류 없이 오프라인 열람 성공 |

---

## 3. TASK 02 — 자료실 수정 검증 준비 (`현재 상태` vs `수정 이후 검증 기준`)

`RES-002` 및 `RES-003` 레이아웃 수정은 Technical Lead가 후속 커밋으로 진행할 예정이므로, **현재 커밋(`9b510af`)의 실측 상태**와 **수정 커밋 수령 후 QA 재검증 통과 기준**을 명확히 구분합니다.

### 3-1. 항목별 현재 상태 vs 수정 이후 목표 비교표

| 결함 ID | 항목 | 현재 상태 (`9b510af` 실측) | 수정 이후 상태 (후속 커밋 재검증 기준) |
|---|---|---|---|
| **`RES-001`** | 학습 자료실 스크롤 초기화 | **✅ 수정 완료 (PASS)**<br>• `resourceLibrary()`·`openResource()`에 `scrollTopView()` 반영됨<br>• 실측: 자료 1 최하단(`17,502px`) → `다음 자료 →` 클릭 → 자료 2(`기간별 학습 전략`) **`scrollY = 0px`** 착지<br>• 실측: 자료 2 최하단(`16,864px`) → `← 자료실` 클릭 → **`scrollY = 0px`** 착지 | **회귀 유지 확인**<br>• `RES-002`/`003` 수정 후에도 자료 전환·목록 복귀 시 `scrollY === 0` 유지 |
| **`RES-002`** | Markdown 링크·목록·구분선 렌더링 | **⏳ 미수정 (Medium 잔존)**<br>• `<a href>` **0건** / 원문 `[text](url)` **55건** 노출 (`01`:13, `02`:15, `03`:2, `04`:9, `05`:16)<br>• `<hr>` **0건** / 리터럴 `<p>---</p>` **23건** 노출<br>• `<ul>`·`<ol>` **0건** (불릿 98·번호 33건이 평면 `<p>` 처리)<br>• 코드-볼드 중첩 `code strong` **2건** (`04-hands-on-guide.md`)<br>• 단일 `*이탤릭*` 원문 기호 노출 (자료 `01`·`03`·`05`)<br>• 자료 `01` 최상단 내부 작업명 `TASK 01.` 노출 | **재검증 통과 조건 (전 항목 충족 시 PASS)**<br>1. `https://` 외부 링크가 `<a target="_blank" rel="noopener noreferrer">`로 변환되고 원문 `[text](url)` **0건**<br>2. 보안 회귀: `[x](javascript:alert(1))`·`data:`·`<script>` 등 악성 링크/HTML 주입 시 `dangerousNodes === 0`, `xssTriggered === false` 유지<br>3. `---` 구분선 23건이 `<hr>`로 렌더링 (`<p>---</p>` **0건**)<br>4. 불릿/번호 목록이 `<ul>`/`<ol>`로 구조화, `code strong, strong code` **0건**, `*italic*` 정상 `<em>` 변환<br>5. 자료 `01` 제목의 `TASK 01.` 접두어 정리 확인 |
| **`RES-003`** | PR `#7` 병합 정합성 및 홈 학습 도구 레이아웃 | **⚠️ 부분 해결 (브랜치 통합 PASS / 레이아웃 미수정)**<br>• **브랜치 병합 충돌**: 해결 완료 (`b5ebcbe` 수정 사항 100% 보존 + `sw.js` `v7` 단일화)<br>• **홈 `.toolsgrid` 비대칭**: 잔존 — 2열 그리드에 5개 버튼(`학습 자료실`, `실전 모의고사`, `오답 복습`, `용어 암기`, `저장한 문제`) 배치로 3행 좌측에 `저장한 문제` 단독 고아(orphan) 버튼 발생 (`390px`: `x=14, y=1232, w=176`; `1280px`: `x=731, y=865, w=172`) | **재검증 통과 조건 (전 항목 충족 시 PASS)**<br>1. `320px`·`375px`·`390px`·`768px`·`1280px` 전 뷰포트에서 홈 학습 도구 영역 고아 행 해소 (예: `학습 자료실` 전폭 `grid-column: 1 / -1` 배치 또는 6버튼 대칭/별도 카드 분리)<br>2. 모든 버튼 터치 영역 `>= 44×44px` 유지<br>3. 가로 오버플로우 **0건** 및 스크린샷 육안 승인 |

### 3-2. Technical Lead 수정 완료 후 QA 즉시 재검증 절차
후속 커밋이 `release/beta-preview`에 푸시되면 QA는 다음 4단계만 즉시 실행하여 최종 **GO** 판정을 갱신합니다.
1. `node tools/check-release.mjs && node tools/check-preview.mjs` 실행
2. CDP 자동화로 `RES-002` DOM 카운트(`rawLinks === 0`, `rawHrParagraphs === 0`, `uls > 0`, `nestedCodeStrong === 0`) + 확장 XSS 페이로드(`[xss](javascript:window.__xss=true)` 포함) 0건 확인
3. CDP 뷰포트(`320`/`390`/`1280px`)에서 `.toolsgrid` 좌표 대칭 확인 및 홈/자료실 업데이트 스크린샷 촬영
4. `RES-001` 스크롤 초기화 및 `sw.js` 오프라인 회귀 확인

---

## 4. TASK 03 — 출시 후 실기기 테스트 체크리스트 (`NOT_VERIFIED` — 운영 배포 직후 수행)

아래 항목은 로컬 Headless 브라우저 환경에서는 완전히 대체할 수 없는 **실기기 및 운영 인프라 검증 항목**으로, 현재 **`미검증 (NOT_VERIFIED)`** 상태입니다. 운영 배포 직후 PM/QA가 실제 단말에서 순서대로 체크합니다.

### 4-1. 운영 HTTPS 및 리디렉션 검증 (배포 직후 최우선)
- [ ] **운영 URL 접속**: `https://academy.sssrobotics.com` 정상 로드 및 신규 UI(`오늘의 학습`, OpenUSD 큐브 아이콘, `학습 자료실`) 표시 확인
- [ ] **HTTPS 인증서**: 브라우저 주소창 자물쇠 정상, 인증서 유효기간·도메인(`academy.sssrobotics.com`) 일치 확인
- [ ] **HTTP → HTTPS 리디렉션**: `http://academy.sssrobotics.com` 접속 시 자동으로 `https://academy.sssrobotics.com`으로 리디렉션되는지 확인
- [ ] **기존 홈페이지 무영향**: `https://sssrobotics.com` 및 기존 경로 정상 작동 확인
- [ ] **운영 콘솔 오류**: DevTools Console / Network 탭에서 404·MIME·CORS·JS 런타임 에러 **0건** 확인

### 4-2. Android Chrome PWA 설치 검증
- [ ] **설치 프롬프트**: Android Chrome에서 `https://academy.sssrobotics.com` 접속 후 `앱 설치` 또는 메뉴 → `홈 화면에 추가` 실행
- [ ] **브랜드 아이콘 및 안전 영역**: 런처 아이콘이 `icon-512-maskable.png` 기준으로 원형/둥근 사각형 마스크 안에서 로고 잘림 없이 중앙 정렬되는지 확인
- [ ] **스탠드얼론 실행**: 설치된 앱 실행 시 브라우저 주소창 없이 전체 화면(`display: standalone`)으로 열리고 스플래시 화면이 정상 표시되는지 확인
- [ ] **터치 및 스크롤**: 하단 5탭 터치 반응, 모의고사/레슨 스크롤, 자료실 가로 표(`.resource-table`) 좌우 스와이프 정상 확인

### 4-3. iOS Safari 홈 화면 추가 검증
- [ ] **홈 화면 추가**: iOS Safari 공유 버튼 → `홈 화면에 추가` 실행 시 `apple-touch-icon.png` (`180×180`) 선명도 및 앱 이름 정상 확인
- [ ] **스탠드얼론 및 Safe Area**: 홈 화면 아이콘으로 실행 시 상단 상태바 및 하단 홈 인디케이터(`env(safe-area-inset-bottom)`)가 하단 5탭 버튼과 겹치지 않는지 확인
- [ ] **iOS 특유 동작**: 날짜 입력(`input[type="date"]`), `scrollTo` 최상단 초기화, 자료실 표 좌우 스크롤 시 화면 전체 흔들림(가로 바운스) 없음 확인

### 4-4. 기존 앱 업데이트 및 학습 기록 유지 검증
- [ ] **사전 상태 기록**: 업데이트 전 기존 운영 버전에서 레슨 1개 이상 완료, 오답노트·북마크 각 1건 이상, D-Day 설정 후 스크린샷 기록
- [ ] **Service Worker 전환 (`v4` → `v7`)**: 배포 후 기존 단말에서 앱을 열었다가 **완전 종료 후 재실행**(또는 새로고침 1~2회)하여 신규 버전 및 `sss-academy-v7` 캐시로 정상 갱신되는지 확인
- [ ] **학습 기록 무손실**: 업데이트 후 홈 진도율, D-Day, 완료 레슨, 오답노트, 북마크, 모의고사 이력이 100% 유지되는지 대조 확인
- [ ] **실기기 백업·복원**: `학습 관리 → 학습 기록 백업`에서 JSON 파일 저장 후 별도 기기/시크릿 창에서 복원 성공 확인

### 4-5. 실기기 오프라인 실행 검증
- [ ] **오프라인 전환**: 앱을 1회 이상 정상 로드한 뒤 단말을 **비행기 모드(Wi-Fi·셀룰러 차단)**로 전환
- [ ] **오프라인 앱 재실행**: 홈 화면 PWA 아이콘으로 앱을 다시 열어 홈·로드맵·30개 레슨 중 임의 레슨·문제 풀이 화면 정상 표시 확인
- [ ] **오프라인 자료실 5종**: 비행기 모드 상태에서 `학습 자료실` 진입 후 보충 자료 5종(`01`~`05`) 모두 네트워크 오류 없이 열람되는지 확인
- [ ] **온라인 복구**: 비행기 모드 해제 후 학습 기록 저장 및 화면 전환 이상 없음 확인

---

## 5. 미검증 항목 요약 (`NOT_VERIFIED`)

1. **TASK 03 실기기 및 운영 배포 검증 일체**: Android Chrome PWA, iOS Safari 홈 화면 추가/Safe Area, 운영 구버전→`v7` 실업데이트, 실기기 오프라인, 배포 직후 `https://academy.sssrobotics.com` HTTPS·리디렉션.
2. **`04-hands-on-guide.md` Python (`pxr`) 코드 16건 실실행**: 로컬 테스트 환경에 `usd-core`(`pxr`) 미설치로 런타임 검증 미수행 (`usd-core` 포함 환경에서 별도 실행 검증 권장).
3. **`RES-002`·`RES-003` 수정 이후 상태**: Technical Lead 수정 커밋 반영 전이므로 수정 후 재검증 필요.
