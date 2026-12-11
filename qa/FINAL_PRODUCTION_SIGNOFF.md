# S급로봇연구소 아카데미 — 최종 출시 승인 검수 보고서

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-11 (KST)
- **검수 대상**:
  - 브랜치 / PR: `origin/release/beta-preview` (PR `#9`)
  - **실제 검수 커밋 SHA**: **`881bd03ae828c987a94d9d5c9ca3fd79873adcbf`**
  - 이전 기준 커밋: `9b510af41c9066a02680f561a701b357de3a7d06` (`qa/INTEGRATED_RELEASE_SIGNOFF.md`)
  - GitHub Actions: `SUCCESS` / PM 디자인 승인: 완료 / Service Worker: **`sss-academy-v9`**
- **자동 검증 게이트 실행 결과**:
  - `node tools/check-release.mjs`: **`PASS`** (콘텐츠 참조·번역·JS 문법·모의고사 100회 샘플링·PWA 자산·CNAME)
  - `node tools/check-preview.mjs`: **`PASS`** (구문·레거시 상태·잘못된 입력·HTML 이스케이프·5종 문서·55링크·23구분선·목록·인라인·내부 앵커·위험 URL 차단·그리드 규칙)
  - `node tools/check-pwa.mjs`: **`PASS`** (기기별 안내·스탠드얼론 억제·설치 프롬프트·숨김·PWA 자산 캐시·업데이트 안전 가드)
- **검증 환경**: 원본 앱 소스 무수정, `git archive` 읽기 전용 로컬 서버 + Headless Chrome CDP 실브라우저 자동화·육안 검수 + Apple Vision(`VNDetectBarcodesRequest`) QR 코드 실디코딩 (브라우저 콘솔/런타임 에러 **0건**)

---

## 1. 최종 출시 판정 (Final Production Verdict)

> **최종 판정: ✅ GO (정식 출시 승인 권고)**

| 항목 | 결과 |
|---|---|
| **최종 판정** | **GO (정식 출시 승인 권고)** |
| **실제 검수 커밋 SHA** | `881bd03ae828c987a94d9d5c9ca3fd79873adcbf` |
| **결함 집계 (Critical / High / Medium / Low)** | **Critical 0 · High 0 · Medium 0 · Low 5 (출시 비차단 백로그)** |
| **TASK 01 잔여 결함 최종 검증** | **5 / 5 (100% PASS — `RES-001`, `RES-002`, `RES-003` 전수 해결 확인)** |
| **TASK 02 PWA 신규 기능 검증** | **9 / 9 (100% PASS)** |
| **브라우저 콘솔 / 런타임 오류** | **0건** |
| **미검증 항목 (`NOT_VERIFIED`)** | 실기기 스마트폰(Android Chrome / iOS Safari) 설치·업데이트·오프라인, 운영 도메인 배포 직후 검증, `04-hands-on-guide.md` Python(`pxr`) 16건 로컬 실실행 |

- **판정 근거**: 이전 통합 검수(`9b510af`)에서 보류 사유였던 **`RES-002`(Markdown 55개 링크·23개 구분선·목록·강조·코드 렌더링)와 `RES-003`(홈 `학습 자료실` 전폭 배치 + 4버튼 2×2 대칭 구성)**이 100% 해결되었고, 신규 PWA 설치 안내·로컬 QR(`https://academy.sssrobotics.com/` 실디코딩 일치)·학습 중 강제 새로고침 방지·Service Worker `v9` 오프라인(21개 자산 사전 캐싱) 모두 결함 없이 통과했습니다.

---

## 2. TASK 01 — 잔여 결함 최종 검증 결과 (`881bd03`)

| # | 검증 항목 | 검증 방법 | 결과 | 실측 근거 (`881bd03`) |
|---:|---|---|---|---|
| **1** | **`RES-001`**: 자료실 스크롤 초기화 유지 | CDP 실브라우저 | **PASS** | 자료 1 최하단(`scrollY = 15,944px`) → `다음 자료 →` 클릭 후 **`0px`**, 자료 2 최하단(`15,753px`) → `← 자료실` 클릭 후 **`0px`** 초기화 유지 |
| **2** | **`RES-002`**: 링크 55개, 구분선 23개, 목록, 강조, 코드 렌더링 | CDP 전수 DOM 실측 | **PASS** | 5종 전체 합계: **`<a href>` 55건**(외부 28 · 내부 앵커 16 · 타 자료 11, **원문 `[text](url)` 0건**), **`<hr>` 23건**(**`<p>---</p>` 0건**), **`<ul>` 26개 · `<ol>` 8개 · `<li>` 131개**, **`<em>` 27개 · `<strong>` 165개**, **표 32개 · 코드 블록 25개**, **`code strong` 중첩 0건**, 자료 01 최상단 `TASK 01.` 헤딩 제거(`hasTask01Heading: false`) 확인 |
| **3** | 자료 내부(`#anchor`) 및 다른 자료 이동 링크 | CDP 실제 클릭 검증 | **PASS** | • **내부 앵커**: 자료 2 `7일 집중` 링크 클릭 → `id="1-7일-집중-학습-과정"` 대상 존재(`targetExists: true`) 및 `scrollY = 1,763px` 정확 이동<br>• **타 자료 이동**: 자료 5(`05-faq.md`) → 자료 2(`#3-30일-초보자-학습-과정`) 클릭 → `기간별 학습 전략` (`2 / 5`)으로 정상 전환 및 앵커 스크롤 확인 |
| **4** | 악성 URL 및 HTML 삽입 방어 회귀 검수 | CDP 동적 페이로드 주입 | **PASS** | `<script>`, `<img onerror>`, `<iframe src="javascript:">`, `<svg onload>`, `<b onclick>` + 악성 Markdown URL 7종(`javascript:`, `JAVASCRIPT:`, 공백 포함 `javascript:`, `data:text/html`, `vbscript:`, 프로토콜 상대 `//evil.example`, `file:///etc/passwd`) 동시 주입 결과: **`dangerousNodes: 0`**, **`unsafeAnchorCount: 0`**, **`xssTriggered: false`**. 정상 `https://academy.sssrobotics.com/` 링크만 `target="_blank" rel="noopener noreferrer"` 허용 |
| **5** | **`RES-003`**: 홈 `학습 자료실` 전폭 배치 및 4버튼 2×2 대칭 | CDP 5개 뷰포트 실측 (`320`·`375`·`390`·`768`·`1280px`) | **PASS** | 전 5개 뷰포트에서 `.toolsgrid .resource-feature`(`학습 자료실`)가 그리드 전체 폭(`292`/`347`/`362`/`277`/`354px`)으로 정확히 배치되고, 나머지 4버튼(`실전 모의고사`·`오답 복습` / `용어 암기`·`저장한 문제`)이 **완전한 2×2 대칭**(`row2Symmetric: true`, `row3Symmetric: true`) 구성. 최소 터치 높이 `65~73px`(44px 기준 여유 초과), 가로 오버플로우 **0건** |

---

## 3. TASK 02 — PWA 신규 기능 검증 결과 (`881bd03`)

| # | 검증 항목 | 검증 방법 | 결과 | 실측 근거 (`881bd03`) |
|---:|---|---|---|---|
| **1** | 기기별 앱 설치 안내 | CDP UA 에뮬레이션 (Desktop / Android / iOS) | **PASS** | • **Desktop**: `Chrome·Edge의 주소창 설치 아이콘 또는 메뉴의 앱 설치 기능... Mac Safari에서는 파일 → Dock에 추가...`<br>• **Android**: `Chrome의 ⋮ 메뉴 → 앱 설치 또는 홈 화면에 추가를 선택하세요.`<br>• **iOS**: `Safari에서 공유 메뉴 → 홈 화면에 추가 → 웹 앱으로 열기(표시되는 경우) → 추가를 선택하세요.` |
| **2** | Chromium 설치 요청 이벤트 (`beforeinstallprompt`) | CDP 실이벤트 + 합성 이벤트 | **PASS** | `beforeinstallprompt` 수신 시 `preventDefault()` 호출(`prevented: true`), 홈 버튼 `앱 설치하기` 전환 및 설치 페이지 `#pwaPageInstall` 노출 확인. `AcademyPWA.install()` 실행 시 `prompt()` 호출(`prompted: true`), 승인 시 `#pwaInstallStatus` 안내 갱신 및 버튼 숨김 확인 |
| **3** | iOS 수동 설치 안내 | CDP iPhone Safari UA | **PASS** | iOS Safari UA에서 수동 설치 문구 정확 표시, Chromium 전용 `#pwaPageInstall` 버튼은 자동 숨김(`pageInstallHidden: true`) 확인 |
| **4** | 설치 안내 숨김 및 재접근 | CDP 실브라우저 | **PASS** | 홈 카드 `나중에`(`AcademyPWA.dismiss()`) 클릭 시 `localStorage['sss-academy-install-dismiss-v1'] = '1'` 저장, 홈 재렌더링 시 카드 비표시(`absentOnRerender: true`). 하단 상시 버튼 `앱 설치 · 스마트폰 접속 · 업데이트` 클릭 시 `아카데미 앱 설치` 화면으로 즉시 재접근 가능 |
| **5** | QR코드의 정확한 접속 주소 | Apple Vision QR 실디코딩 + CDP DOM | **PASS** | `academy-qr.svg`(37×37 모듈, 426개 흑색 모듈)를 래스터화하여 `VNDetectBarcodesRequest`로 실제 디코딩한 페이로드가 **`https://academy.sssrobotics.com/`** (`VNBarcodeSymbologyQR`)과 100% 일치 확인. DOM `<img>` 정상 로드(`qrLoaded: true`) 및 텍스트 링크 `href` 일치 확인 |
| **6** | 업데이트 준비 알림 | CDP SW 이벤트 시뮬레이션 | **PASS** | `controllerchange` 발생 시 상단 `#pwaUpdate` 카드(`aria-live="polite"`) 자동 표시(`새 버전이 활성화되었습니다. 학습을 마친 뒤 새 버전을 열어 주세요.`) 및 `#pwaReload`(`새 버전 열기`) 버튼 노출 확인 |
| **7** | 학습 및 시험 도중 강제 새로고침 방지 | CDP 모의고사 진행 중 테스트 | **PASS** | 55문항 모의고사(`bankRun` 활성) 진행 중 `controllerchange` 발생 시 **자동 새로고침 미발생**. 사용자가 `#pwaReload` 클릭해도 `config.isStudyActive()` 가드가 작동하여 경고(`진행 중인 학습 또는 시험을 먼저 완료해 주세요.`)를 표시하고 진행 중인 55문항 시험을 안전하게 보존(`examStillAlive: true`) |
| **8** | 서비스 워커 `v9` 오프라인 실행 | CDP SW + 오프라인 에뮬레이션 | **PASS** | `sss-academy-v9` 정상 활성화(`state: "activated"`, `controllerActive: true`), 총 **21개 자산 사전 캐싱**(CORE 12개 — `pwa.js`·`academy-qr.svg` 포함 + OPTIONAL 9개 — 콘텐츠 JSON 4개·보충 자료 `.md` 5개 전수). `navigator.onLine = false` 오프라인 리로드 후 30레슨·200문항·5종 자료·QR코드(`offlineQrLoaded: true`) 모두 정상 실행 |
| **9** | 기존 학습 기록 보존 | CDP 레거시 상태 주입 + 오프라인 리로드 | **PASS** | `sss-academy-v1` 기존 진도(`done`, `libraryDone`, `bankWrong`, `bookmarks`, `bankHistory`)가 PWA 설정 키(`sss-academy-install-dismiss-v1`)와 충돌 없이 리로드 및 오프라인 환경에서도 100% 보존됨 확인 |

---

## 4. 주요 변경 화면 실제 브라우저 스크린샷 (`881bd03`)

| # | 변경 화면 | 뷰포트 | 스크린샷 |
|---:|---|---|---|
| **1** | 홈 — `학습 자료실` 전폭 + 4버튼 2×2 대칭 + PWA 재접근 버튼 | 모바일 `390×844` | [prod-390-01-home-toolsgrid.png](./screenshots/prod-signoff/prod-390-01-home-toolsgrid.png) |
| **2** | 홈 — 데스크톱 대시보드 + PWA 설치 안내 카드 | 데스크톱 `1280×800` | [prod-1280-01-home-toolsgrid.png](./screenshots/prod-signoff/prod-1280-01-home-toolsgrid.png) |
| **3** | 학습 자료실 — Markdown 링크·구분선·강조 렌더링 (`01 요약집`) | 모바일 `390×844` | [prod-390-02-resource-markdown.png](./screenshots/prod-signoff/prod-390-02-resource-markdown.png) |
| **4** | 학습 자료실 — Markdown 이탤릭·인라인 코드·링크·표 (`01 요약집`) | 데스크톱 `1280×800` | [prod-1280-02-resource-markdown.png](./screenshots/prod-signoff/prod-1280-02-resource-markdown.png) |
| **5** | PWA 앱 설치 안내 — Android Chrome + 설치 버튼 + QR | 모바일 `390×844` | [prod-390-03-pwa-install-android.png](./screenshots/prod-signoff/prod-390-03-pwa-install-android.png) |
| **6** | PWA 앱 설치 안내 — Desktop Chrome/Edge/Mac Safari + QR | 데스크톱 `1280×800` | [prod-1280-03-pwa-install-desktop.png](./screenshots/prod-signoff/prod-1280-03-pwa-install-desktop.png) |
| **7** | PWA 앱 설치 안내 — iOS Safari 수동 설치 안내 + QR | 모바일 `390×844` | [prod-390-04-pwa-install-ios.png](./screenshots/prod-signoff/prod-390-04-pwa-install-ios.png) |
| **8** | PWA 업데이트 알림 + 모의고사 중 강제 새로고침 방지 | 모바일 `390×844` | [prod-390-05-pwa-update-notice.png](./screenshots/prod-signoff/prod-390-05-pwa-update-notice.png) |

---

## 5. TASK 03 — 결함 집계, 미검증 항목 및 운영 배포 직후 체크리스트

### 5-1. 심각도별 최종 결함 집계 (`881bd03`)
| 심각도 | 건수 | 내역 |
|---|---:|---|
| **Critical** | **0** | 없음 |
| **High** | **0** | 없음 (`RED-001`, `RES-001` 모두 해결 완료) |
| **Medium** | **0** | 없음 (`RED-002`~`004`, `RES-002`, `RES-003` 모두 해결 완료) |
| **Low** | **5** | 출시 비차단 백로그: `BL-01` 브라우저 물리 뒤로가기(`pushState`) 미지원 · `BL-02` 북마크 목록 개별 해제 버튼(`BUG-021`) · `BL-03` `settings`/`backupPage` 이전 탭 `aria-current` 유지 · `BL-04` `index.html` 중복 CSS 정리(`RED-006`) · `BL-05` 보충 자료 본문 일부 내부 교차 참조 문구(`TASK 03 참고`, `TASK 02의 30일 과정`) 표현 다듬기 |

### 5-2. 실기기 미검증 항목 (`NOT_VERIFIED`)
아래 항목은 실제 스마트폰 단말 및 운영 도메인 배포 환경에서만 확인 가능하므로 **미검증**으로 구분합니다.
1. **실기기 Android Chrome PWA 설치**: 설치 배너/메뉴 동작, `icon-512-maskable.png` 원형/둥근 사각형 마스크 안전 영역, 스탠드얼론 실행
2. **실기기 iOS Safari 홈 화면 추가**: `apple-touch-icon.png`(`180×180`), `env(safe-area-inset-bottom)` 하단 바 간섭 여부, 표 가로 스와이프
3. **운영 구버전 → `sss-academy-v9` 실업데이트 전환**: 기존 설치 단말에서의 SW 업데이트 알림 노출·탭 재실행 전환·학습 기록 무손실
4. **실기기 비행기 모드 오프라인 실행**: 홈 화면 아이콘 재실행 후 30레슨·200문항·5종 자료실·QR 화면 오프라인 동작
5. **실기기 카메라 QR 스캔**: 스마트폰 카메라로 `academy-qr.svg` 스캔 시 `https://academy.sssrobotics.com/` 즉시 접속
6. **`04-hands-on-guide.md` Python (`pxr`) 실습 코드 16건 실행**: 로컬 테스트 환경 `usd-core` 미설치로 런타임 실행 미검증

### 5-3. 운영 배포 직후 확인 체크리스트 (배포 완료 후 PM/QA 실행)
- [ ] **운영 HTTPS 및 리디렉션**: `https://academy.sssrobotics.com/` 접속·TLS 인증서 유효성·`http://` → `https://` 자동 리디렉션·기존 `https://sssrobotics.com` 정상 동작·콘솔 오류 0건 확인
- [ ] **QR 스캔 접속**: 데스크톱 설치 페이지의 QR코드를 스마트폰 카메라로 스캔해 `https://academy.sssrobotics.com/`으로 정확히 이동하는지 확인
- [ ] **Android Chrome 설치**: `앱 설치하기` 또는 Chrome `⋮ → 앱 설치`로 홈 화면 설치 및 스탠드얼론 실행 확인
- [ ] **iOS Safari 설치**: Safari `공유 → 홈 화면에 추가` 실행 및 하단 Safe Area·아이콘 선명도 확인
- [ ] **기존 앱 업데이트 & 학습 기록 유지**: 기존 단말에서 업데이트 알림 노출 확인 후 앱 종료/재실행 → `v9` 반영 및 기존 진도·오답·북마크·D-Day 100% 보존 확인
- [ ] **실기기 오프라인 실행**: 비행기 모드 전환 후 홈·레슨·문제 풀이·학습 자료실 5종 열람 정상 확인
- [ ] **설치 안내 숨김 & 재접근**: 홈에서 `나중에` 클릭 후 재방문 시 미노출 확인, 하단 `앱 설치 · 스마트폰 접속 · 업데이트` 버튼으로 재진입 확인
