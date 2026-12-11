# S급로봇연구소 아카데미 — 자동화 품질 검증 보고서

- **자동 생성 일시**: 2026-12-11T23:52:48.953Z
- **검증 대상 커밋**: `969239f` (`beta-v0.9.13-2026.12.12` / `beta-2026.12.12.2`)
- **검증 엔진**: Playwright (`Chromium`, `WebKit`, `Firefox`) + Google Lighthouse CI (`Mobile`, `Desktop`)
- **실패 로그 원본**: [failures.log](./automation-evidence/failures.log) · [summary.json](./automation-evidence/summary.json)

---

## 1. 실행 결과 요약

| 구분 | 건수 | 비율 / 비고 |
|---|---:|---|
| **총 자동 실행 테스트 케이스** | **43** | Playwright 6개 프로젝트(3대 엔진) + Lighthouse CI 2종 + 런타임 성능 |
| **성공 (PASS)** | **28** | **65.1%** |
| **실패 (FAIL)** | **15** | 고유 결함 **5종** (실패 스크린샷·로그 자동 저장 완료) |
| **미검증 (`NOT_VERIFIED`)** | **6** | 실기기·미활성 백엔드·관리자 메일 수신 확인 |

### 심각도별 실패 케이스 집계
- **Critical**: 1건 · **High**: 2건 · **Medium**: 6건 · **Low**: 6건

---

## 2. 영역별 자동 검증 결과

| 영역 | 실행 케이스 | 성공 | 실패 | 비고 |
|---|---:|---:|---:|---|
| **TASK 01. E2E 사용자 시나리오** | 7 | 5 | 2 | 레슨·번역·단어장·오답·모의고사·새로고침/뒤로가기·백업/복원 |
| **TASK 02. 모바일·멀티엔진 호환성** | 24 | 12 | 12 | Chromium·WebKit·Firefox × Desktop/Android(Pixel 7)/iOS(iPhone 14 Pro) |
| **TASK 03. 성능 및 Lighthouse CI** | 3 | 2 | 1 | Mobile Perf `99`, Desktop Perf `77` (CLS `0.73`) |
| **TASK 04. 장애 대응 및 복원력** | 5 | 5 | 0 | 번역 500/429/중단, 피드백 502, 저장공간 부족 롤백, 오프라인, SW 500 |
| **TASK 05. 보안 및 개인정보 보호** | 4 | 4 | 0 | XSS DOM 실행 0건, 비밀키 노출 0건, 동의 거부 시 요청 0건, Worker 403/429/400 |

---

## 3. 성능 검증 실측 결과 (TASK 03 — Lighthouse CI & Runtime)

| 측정 항목 | Mobile (LHCI) | Desktop (LHCI) |
|---|---:|---:|
| **Performance** | **99** | **77** |
| **Accessibility** | **100** | **100** |
| **Best Practices** | **100** | **100** |
| **SEO** | **100** | **100** |
| **FCP / LCP** | `0.9 s` / `2.0 s` | `0.3 s` / `0.5 s` |
| **TBT / CLS** | `0 ms` / `0.024` | `0 ms` / `0.73` |
| **LHCI Assertion** | **PASS** | **FAIL** |

- **초기 로딩 속도 (Chromium)**: DCL `33ms`, Load `43ms`, FCP `32ms`
- **화면 전환 속도 (ms)**: `home_to_road: 90ms` · `road_to_lesson: 262ms` · `lesson_to_bank: 61ms` · `bank_to_wrong: 41ms` · `wrong_to_report: 33ms` · `report_to_settings: 40ms`
- **네트워크 감사**: 총 요청 `31`건, 4xx/5xx 실패 `0`건, 중복 요청(>2회) `0`건
- **느린 네트워크 (Slow 3G) / 오프라인**: Slow 3G 재로드 `54ms`, 오프라인 재로드 `27ms` (`30레슨 / 200문항` 정상)

---

## 4. 자동 탐지된 실패 결함, 증빙 스크린샷 및 수정 제안

### [High] E2E-05 — 새로고침 상태 유지, 브라우저 뒤로가기 및 완전 재실행 복원(REC-001)
- **영향 환경 (1개)**: `desktop-chromium`
- **재현 방법**: 레슨 화면에서 스크롤한 뒤 브라우저 탭/앱을 완전히 닫고 새 탭으로 https://academy.sssrobotics.com/에 재접속합니다.
- **실패 로그 요약**: `Error: REC-001: 앱 완전 종료 후 재실행 시 마지막 학습 화면이 복원되어야 합니다. `
- **증빙 스크린샷**: [e2e-05-desktop-chromium-1.png](./automation-evidence/e2e-05-desktop-chromium-1.png)
- **권장 수정 제안**: localStorage(sss-academy-last-session-v1)에 최근 학습 화면과 스크롤 좌표를 7일 TTL로 저장하고, cold start 시 restoreInitialView()가 복원하도록 개선합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)

### [Critical] E2E-07 — 코드 스니펫 포함 문항(Q-D1-006) 코드 블록 렌더링 검증(STAB-001)
- **영향 환경 (1개)**: `desktop-chromium`
- **재현 방법**: 연습 문제 또는 실전 모의고사에서 코드 스니펫 포함 문항(예: Q-D1-006, QM-01-009)을 엽니다.
- **실패 로그 요약**: `Error: STAB-001: q.code.source가 존재하는 11개 문항의 코드 스니펫이 DOM에 렌더링되어야 합니다. `
- **증빙 스크린샷**: [e2e-07-desktop-chromium-1.png](./automation-evidence/e2e-07-desktop-chromium-1.png)
- **권장 수정 제안**: index.html에 questionCodeBlock(q) 헬퍼를 추가하여 bankScreen, 즉시 해설, renderBankResult, renderBankWrong 4곳에 q.code.source를 안전 이스케이프 렌더링합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)

### [Medium] MOB-03 — 터치 영역 최소 44px 준수 검증(UI-001)
- **영향 환경 (6개)**: `desktop-chromium`, `desktop-webkit`, `desktop-firefox`, `mobile-android-chromium`, `mobile-ios-webkit`, `mobile-firefox`
- **재현 방법**: 홈 화면을 모바일(390px/412px) 또는 데스크톱에서 열고 하단 .footer-note a("공식 학습 가이드") 등의 높이를 측정합니다.
- **실패 로그 요약**: `Error: UI-001: 44px 미만 인터랙티브 요소 발견: [{"tag":"SUMMARY","text":"학습 관리","height":25},{"tag":"A","text":"공식 학습 가이드","height":16}] `
- **증빙 스크린샷**: [mob-03-desktop-chromium-1.png](./automation-evidence/mob-03-desktop-chromium-1.png), [mob-03-desktop-webkit-1.png](./automation-evidence/mob-03-desktop-webkit-1.png), [mob-03-desktop-firefox-1.png](./automation-evidence/mob-03-desktop-firefox-1.png)
- **권장 수정 제안**: .footer-note a, .pwa-qr a, #installDeviceGuide a 및 details>summary에 min-height: 44px; display: inline-flex; align-items: center를 적용합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)

### [Low] MOB-04 — 기본 접근성(랜드마크·alt·WCAG 2.5.3 레이블 일치 A11Y-001)
- **영향 환경 (6개)**: `desktop-chromium`, `desktop-webkit`, `desktop-firefox`, `mobile-android-chromium`, `mobile-ios-webkit`, `mobile-firefox`
- **재현 방법**: 홈 화면의 .brand-home 및 지표 카드 3개(.exam-date-card, .metric-link)의 가시 텍스트와 aria-label을 비교합니다.
- **실패 로그 요약**: `Error: A11Y-001: 가시 텍스트와 aria-label 불일치: [{"visible":"S급로봇연구소 아카데미SSS ROBOTICS ACADE","ariaLabel":"아카데미 홈"},{"visible":"시험까지 D-242027-01-05","ariaLabel":"시험 예정일 확인 및 변경"},{"visible":"평균 정답률 —누적 제출 기준","ariaLabel":"누적 제출 문항 정답률 및 학습 분석"},{"visible":"남은 레슨 30읽기 `
- **증빙 스크린샷**: [mob-04-desktop-chromium-1.png](./automation-evidence/mob-04-desktop-chromium-1.png), [mob-04-desktop-webkit-1.png](./automation-evidence/mob-04-desktop-webkit-1.png), [mob-04-desktop-firefox-1.png](./automation-evidence/mob-04-desktop-firefox-1.png)
- **권장 수정 제안**: 가시 텍스트가 이미 충분한 버튼의 덮어쓰기 aria-label을 title로 전환하고 장식 기호(›)에 aria-hidden="true"를 부여합니다. (기존 PR qa/pre-release-full-qa-20261212에 수정 코드 준비 완료)

### [High] LHCI-DESKTOP — Lighthouse CI 데스크톱 기준 충족 (Perf 77, CLS 0.73)
- **영향 환경 (1개)**: `lighthouse-desktop`
- **재현 방법**: Lighthouse CI를 --preset=desktop으로 실행하여 CLS와 Performance 점수를 측정합니다.
- **실패 로그 요약**: `expected: >=0.9 | expected: <=0.1 | Assertion failed. Exiting with status code 1.`
- **증빙 스크린샷**: 해당 없음(LHCI 메트릭 실패)
- **권장 수정 제안**: html{overflow-y:scroll;scrollbar-gutter:stable} 및 main{min-height:100vh}을 추가하여 데스크톱 스크롤바 생성 시 <main> 가로 시프트(CLS 0.73)를 제거합니다.

---

## 5. 미검증 항목 (`NOT_VERIFIED` 6건)

| ID | 미검증 항목 | 사유 |
|---|---|---|
| NV-01 | 실제 Android 스마트폰(Chrome) PWA 설치, 터치 드래그 및 OS 선택 팝업 | 실단말 미보유 (Playwright Pixel 7 Chromium 에뮬레이션으로 대체 검증) |
| NV-02 | 실제 iPhone/iPad(Safari) 홈 화면 추가 및 Standalone 모드 | 실단말 미보유 (Playwright iPhone 14 Pro WebKit 엔진으로 대체 검증) |
| NV-03 | Samsung Internet 브라우저 실기기 호환성 | Playwright 미지원 브라우저 및 실기기 미보유 |
| NV-04 | Windows PC(Chrome/Edge) 실기기 렌더링 및 설치 흐름 | macOS 실행 환경 |
| NV-05 | 실운영 클라우드 계정 OTP 로그인 및 멀티 기기 동기화 | cloud-config.js enabled: false (백엔드 미활성) |
| NV-06 | 실운영 피드백 메일의 관리자 Gmail 수신함 도착 확인 | 관리자 수신함 직접 확인 필요 (Worker 200 응답·장애 대응은 검증 완료) |
