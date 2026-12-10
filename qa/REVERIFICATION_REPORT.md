# SSS Robotics Academy — 2차 재검수 및 자동화 테스트 실행 보고서

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **작성 일자**: 2026-12-10 (KST)
- **검증 대상 통합 스테이징 스냅샷** (원본 소스코드 무수정, `git archive` 기반 읽기 전용 조합):
  - 앱 코드: `origin/feature/app-development` (`3eb531d227c48d0f3e8073390cdd8e1513fddbea`)
  - 신규 콘텐츠: `origin/feature/openusd-content` (`5ecbe3c` — 30레슨 · 200문항 · 49출처)
  - 신규 PWA 아이콘: `feature/pwa-assets` (`3db6405cf1580abf5e0733ee6a5727733220f588`, PR #4)
- **자동화 테스트 스크립트**:
  - [`tests/reverify_unverified.mjs`](../tests/reverify_unverified.mjs) — Node.js 22 + Headless Chrome(CDP) 기반 E2E 자동화
  - [`tests/verify_pwa_assets.py`](../tests/verify_pwa_assets.py) — Python 표준 라이브러리 기반 PNG/ICO 규격 및 W3C Maskable 안전 영역 검증
  - [`tests/README.md`](../tests/README.md) — 실행 가이드

---

## 1. 1차 QA 미검증 4건 + 회귀 검증 자동 실행 결과

| ID | 항목 | 검증 방법 | 결과 (`3eb531d` 스테이징) | 핵심 실측 증거 |
|---|---|---|---|---|
| **TC-11** | D-Day 당일(`D-DAY`), 경과일(`D+3`), 95일 초과 설정 클램프 | Headless Chrome CDP (`localStorage` 주입 + 리로드) | **PASS** | 오늘→`D-DAY`, 3일 전→`D+3 · 종료`, +95일→설정 `period=90`/`target=+90d` 자동 클램프 후 무수정 저장 `D-90` 성공 (`BUG-005`, `BUG-009` 해결 확인) |
| **REG-01** | `BUG-002` 회귀: 오답노트 `다시 풀기` 정답 시 `state.done` 반영 | Headless Chrome CDP | **PASS** | 오답 직후 `wrong:[0], done:[]` → 오답노트 `다시 풀기` 정답 후 `wrong:[], done:[0]` (`BUG-002` 해결 확인) |
| **TC-18A** | 기초 15분 모의고사 만료(`0:00`) 자동 제출 및 미응답 미편입 | Headless Chrome CDP (`mock.end` 단축) | **PASS** | `confirm()` 없이 `모의 연습 결과`(`8%`, `1/12`, 시각 기록 포함) 자동 제출, `wrongCount=0` (`BUG-007`, `BUG-010`, `TC-18` 해결 확인) |
| **TC-18B** | 55문항·60분 가중 모의고사 만료(`0:00`) 자동 제출 | Headless Chrome CDP (`bankRun.end` 단축) | **PASS** | 55문항(`D1:15 / D2:14 / D3:13 / D4:13`), 초기 `60:00`, 만료 후 `시험 결과`(`2%`, `1/55`), `bankHistory` 영역별 집계 저장, `bankWrongCount=0` |
| **TC-30** | Service Worker 활성화, `Cache Storage` 실측 및 실제 오프라인 리로드 | Headless Chrome CDP (`Network.emulateNetworkConditions`) | **PASS** | `sw.js` `activated` + `controlled: true`, 캐시 `sss-academy-v3`에 `/`, `/index.html`, `/data.js`, `/manifest.json`, `/icon.svg`, `/content/lessons.json`, `/content/questions.json` 적재 확인, **오프라인(`navigator.onLine=false`) 리로드 후 `S급로봇연구소 아카데미` 정상 복구** (`BUG-004`, `TC-30` 해결 확인) |
| **TC-31** | PWA 매니페스트·아이콘 연결·Chrome Installability 감사 | Headless Chrome CDP (`Page.getAppManifest`, `Page.getInstallabilityErrors`) | **FAIL (연결 대기)** | 5종 에셋 HTTP `200` 및 `manifestErrors: []` 확인. 단, PR #4 병합 전이므로 `manifest.json`(PNG 192/512, maskable) 및 `index.html`(`apple-touch-icon`, `favicon.ico`) 미연결 상태(`false` 4건). **PR #4 병합·연결 후 재실행 시 자동 PASS 전환 + 실기기 수동 설치 최종 확인 필요** |

---

## 2. PWA 브랜드 아이콘 5종 규격 및 안전 영역 검증 결과 (`feature/pwa-assets`, PR #4)

`tests/verify_pwa_assets.py` 자동 실행 및 육안 검수 완료:

| 파일 | 해상도 | 색상/알파 | 용량 | 검증 결과 |
|---|---|---|---:|---|
| `icon-192.png` | `192×192` | 8-bit RGBA | 8,574 B | **PASS** (`icon.svg` 충실 래스터화) |
| `icon-512.png` | `512×512` | 8-bit RGBA | 27,113 B | **PASS** (`icon.svg` 충실 래스터화) |
| `icon-512-maskable.png` | `512×512` | 8-bit RGB (`alpha=255` 완전 불투명) | 17,516 B | **PASS** — W3C 80% 안전 원(반경 `204.80px`) 내부에 엠블럼 전 픽셀 수납 (`emblem_max_radius = 143.72px`, 여유 마진 `61.08px / 11.9%`, `bbox = (131,112)-(380,399)`) |
| `apple-touch-icon.png` | `180×180` | 8-bit RGB (`alpha=255` 완전 불투명) | 5,381 B | **PASS** (iOS HIG 준수, 투명 모서리 없음) |
| `favicon.ico` | `16×16`, `32×32`, `48×48` | 멀티프레임 PNG ICO | 3,999 B | **PASS** (3개 PNG 프레임 검증 완료) |

---

## 3. 커밋 `3eb531d` 기준 1차 결함 해결 현황 요약

| 결함 ID | 심각도 | `3eb531d` 반영 상태 | 비고 |
|---|---|---|---|
| `BUG-002` | High | **해결 완료 (자동 검증 PASS)** | `wrong()` → `start([i], true)` 반영 |
| `BUG-003` | High | **부분 완료 (에셋 PR #4 생성 완료, 앱 연결 대기)** | `icon.svg` 링크·`apple-mobile-web-app-capable` 반영됨; PR #4 아이콘 5종 `manifest.json`/`index.html`/`sw.js` 연결 필요 |
| `BUG-004` | High | **해결 완료 (자동 검증 PASS)** | `sss-academy-v3`, 구 캐시 정리, `cache.put` 동적 캐싱 및 오프라인 리로드 복구 확인 (`skipWaiting`·`./` CORE 추가는 선택 보강) |
| `BUG-005` | Medium | **해결 완료 (자동 검증 PASS)** | `rawDaysLeft()` 기반 `D-DAY` / `D+N · 종료` 구분 확인 |
| `BUG-007` | Medium | **해결 완료 (자동 검증 PASS)** | 미응답 수 경고창 및 미응답 문항 오답노트 미편입 확인 |
| `BUG-008` | Medium | **부분 해결** | 외부 링크 `target="_blank"` 및 `beforeunload` 추가됨; 임박 타이머 색상 변경은 미반영 |
| `BUG-009` | Medium | **해결 완료 (자동 검증 PASS)** | 90일 초과 저장값 자동 클램프 동기화 확인 |
| `BUG-010` | Medium | **부분 해결** | 기초 모의고사(`state.history`)에 `time` 추가됨; 55문항(`state.bankHistory`)은 `time` 미저장 및 `report()` 미노출 |
| `BUG-012` | Medium | **부분 해결** | `esc()` 도입 및 신규 라이브러리/문제은행/리포트 적용됨; 기존 12문항 경로에는 미적용 |
| `BUG-006` | Medium | **미해결** | 12문항(`mockScreen`) 및 55문항(`bankScreen`) 점프 버튼 모두 현재 문항 강조 누락 |
| `BUG-013`~`BUG-017` | Low | **미해결 (백로그)** | UI 편의성 개선 항목 |
