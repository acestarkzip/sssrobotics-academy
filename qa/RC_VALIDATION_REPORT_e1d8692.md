# S급로봇연구소 아카데미 — 최신 GPT PR #39 통합 검증 보고서 (Release Candidate)

- **검증 일시**: 2026-12-12 (KST)
- **검증 대상 브랜치**: `origin/feature/gpt-product-stability-20261212` (PR #39)
- **검증 대상 커밋 SHA**: `e1d869240f0d09c48f2094e8aa96f67557b48448` (`e1d8692`, `beta-v0.9.13-2026.12.12` / `beta-2026.12.12.2`)
- **이전 비교 기준 SHA**: `c454556` (3차 독립 검증 기준)
- **QA 작업 브랜치**: `feature/qa-release-candidate-validation` (앱 소스·교육 콘텐츠·배포 워크플로 미수정)
- **증빙 파일**: [rc-summary.json](./rc-evidence/rc-summary.json) · [rc-failures.log](./rc-evidence/rc-failures.log) · [화면별 스크린샷 9종](./rc-evidence/screens/)

---

## 0. 최종 출시 판정: **HOLD (출시 보류 — 2줄 P0 수정 후 즉시 재검증·GO 가능)**

GPT PR #39(`e1d8692`)는 기존에 보고된 **`REC-001`**, **`UI-001`**, **`A11Y-001` 지표 3종**, 그리고 **실데이터 홈 대시보드·7일 가중 정답률·28일 활동 히트맵·개인 학습 공간·성취 시스템**을 매우 높은 완성도로 구현했습니다(**Node CI 10/10, 핵심 43건 중 37건 PASS [+7], 확장 12건 중 11건 PASS [+1], Mobile/Desktop Lighthouse CI 모두 PASS**).

**그러나 실브라우저 E2E 통합 검증에서 단위 테스트(10/10 PASS)가 놓친 치명적 P0 결함 2건(`4acfd12`의 `,i` 인자 위치 오기)이 발견되어 출시 보류(HOLD)로 판정합니다.**
- **P0 #1 (`RC-BUG-001` — 신규 회귀)**: `index.html:103` `studyPlanCards(md, days)` 내부에서 미정의 변수 `i`를 참조(`resourceMarkup(md,true,i)`)하여 **"기간별 학습 전략"(`openResource(1)`) 진입 시 `ReferenceError: i is not defined`로 전체 화면 크래시**.
- **P0 #2 (`RC-BUG-002` — 신규 기능 미작동)**: `index.html:109` `openResource(i)`에서 3번째 인자 `i`를 누락(`resourceMarkup(md,true)`)하여 **"핵심 요약집"(`openResource(0)`)의 체크박스 24개가 `<input type="checkbox">`가 아닌 일반 텍스트로 렌더링됨**.

---

## 1. TASK 01 — 기존 결함 재검증 및 `c454556` 대비 비교

| 항목 | 이전 (`c454556`) | 최신 (`e1d8692`) | 변화 / 판정 |
|---|---:|---:|---|
| **저장소 Node CI 체크** | 7 / 7 | **10 / 10** | 신규 3종(`dashboard`, `activity`, `checklist`) 포함 전량 PASS |
| **핵심 43개 자동 테스트** | 30 / 43 (69.8%) | **37 / 43 (86.0%)** | **+7건 개선** |
| **확장 12개 테스트 (안정성·업데이트·WCAG)** | 10 / 12 (83.3%) | **11 / 12 (91.7%)** | **+1건 개선** |
| **신규 RC 16개 테스트 (TASK 02~04)** | — | **11 / 16 (68.8%)** | P0 2건(`RC-BUG-001`, `RC-BUG-002`)으로 인해 체크리스트 관련 4건 + 학습전략 1건 실패 |
| **총 자동화 테스트 합계** | 40 / 55 (72.7%) | **59 / 71 (83.1%)** | **고유 결함 3종** (`P0 2건`, `P2 1건`) |

### 기존 3대 결함 재검증 결과
1. **`REC-001` (앱 완전 종료 후 학습 위치 복원 — `E2E-05`)**: **FAIL → PASS (완전 해결)** — 새 탭 재실행 시 마지막 레슨·스크롤 복원 확인.
2. **`UI-001` (모바일 터치 영역 44px — `MOB-03`, `A11Y-W04`)**: **FAIL → PASS (6/6 엔진 완전 해결)** — Chromium·WebKit·Firefox × Desktop/Android/iOS 모두 44px 미만 요소 `0`건.
3. **`A11Y-001` (접근성 레이블 일치 — `MOB-04`, `A11Y-W02`)**: **부분 해결 (4건 → 1건 잔여)** — 홈 지표 카드 3개는 해결되었으나 상단 `.brand-home` (`aria-label="아카데미 홈"` vs 가시 텍스트 `"S급로봇연구소 아카데미"`) 1건 잔여.

---

## 2. TASK 02 — 신규 GPT 기능 검증 결과 (`specs/08-gpt-new-features.spec.mjs`)

| ID | 검증 항목 | 결과 | 실측 근거 |
|---|---|---|---|
| `FEAT-01` | 홈 대시보드 실제 학습 데이터 연동 (빈 상태 → 실데이터) | **PASS** | 빈 기록 정상 렌더링 + 완료 3레슨·8/10 응시 주입 시 `80%`, 남은 레슨 `27`, 히트맵 즉시 반영 |
| `FEAT-02` | 최근 7일 가중 정답률 계산 정확성 및 리포트 차트 | **PASS** | 동일 일자 `8/10 + 12/30 = 20/40 = 50%`(가중 평균), 비정상(`correct > total`) 무시, `.product-chart` 7일 렌더링 확인 |
| `FEAT-03` | 최근 28일 학습 활동 히트맵 | **PASS** | 28일 배열 생성, 중복 레슨 제거(`2`레슨·`30`문항), 레벨 계산 및 28셀 DOM 렌더링 확인 |
| `FEAT-04` | 개인 학습 공간 카드 및 저장 개수 | **PASS** | `.product-tiles` 4+ 타일, 단어장 `2개`·노트 `3개`·하이라이트 `1개` 정확 일치 |
| `FEAT-05` | 학습 성취 시스템 (`productMilestones`) | **PASS** | 빈 기록 vs 학습 달성 기록 간 마일스톤 상태 정상 전환 확인 |
| `FEAT-06` | 핵심 요약집 체크박스 터치(≥44px)·저장·새로고침/재실행 유지 | **FAIL (P0)** | **`RC-BUG-002`**: `openResource(0)`가 `resourceMarkup(md,true)` 호출 시 3번째 인자 `i` 누락 → `input[data-check-key]` 0개 렌더링 ([증빙](./rc-evidence/rc-feat-06-desktop-chromium-1.png)) |
| `FEAT-07` | 빈 기록 및 대량 학습 기록(700+ 항목) 처리 | **PASS** | 콘솔/페이지 오류 `0`, 홈·학습공간·분석·요약집 모두 `<2000ms` 정상 렌더링 |
| `FEAT-08` | **기간별 학습 전략(`openResource(1)`) 회귀 검증** | **FAIL (P0)** | **`RC-BUG-001` (신규 회귀)**: `studyPlanCards` 내 `resourceMarkup(md,true,i)`에서 `ReferenceError: i is not defined` 발생 → `#studyPlanContent` 미표시 ([증빙](./rc-evidence/rc-feat-08-study-plan-crash-1.png)) |

---

## 3. TASK 03 — 모바일·태블릿·PC UI/UX 정밀 검증 (`specs/09-mobile-ux-precision.spec.mjs`)

| ID | 검증 항목 | 결과 | 실측 결과 |
|---|---|---|---|
| `UX-01` | `320 · 360 · 390 · 430px` · 태블릿(`768px`) · PC(`1280px`) × 다크/라이트 가로 스크롤·카드 잘림 | **PASS** | 12개 뷰포트×테마 조합 전체 **가로 스크롤 `0`건, 카드 잘림 `0`건** |
| `UX-02` | 글자 크기 확대 (`readingSize: large` + 150% 확대, `360px`) | **PASS** | 홈·요약집 모두 가로 오버플로우 `0`건 |
| `UX-03` | 하단 고정 내비게이션(`<nav>`)과 콘텐츠 겹침 (`390×844`) | **PASS** | 홈·학습공간·요약집·설정 스크롤 최하단 도달 시 콘텐츠가 `<nav>` 위로 안전 배치 확인 |

### 화면별 실브라우저 증빙 스크린샷 (9종)
- 모바일 320px 다크: [home-320-mobile-dark.png](./rc-evidence/screens/home-320-mobile-dark.png)
- 모바일 390px 다크/라이트: [home-390-mobile-dark.png](./rc-evidence/screens/home-390-mobile-dark.png) · [home-390-mobile-light.png](./rc-evidence/screens/home-390-mobile-light.png)
- 모바일 430px 다크: [home-430-mobile-dark.png](./rc-evidence/screens/home-430-mobile-dark.png)
- 태블릿 768px / PC 1280px: [home-768-tablet-dark.png](./rc-evidence/screens/home-768-tablet-dark.png) · [home-1280-pc-dark.png](./rc-evidence/screens/home-1280-pc-dark.png)
- 신규 기능 390px (학습공간·7일 차트·요약집): [workspace-390-dark.png](./rc-evidence/screens/workspace-390-dark.png) · [report-chart-390-dark.png](./rc-evidence/screens/report-chart-390-dark.png) · [cram-checklist-390-dark.png](./rc-evidence/screens/cram-checklist-390-dark.png)

---

## 4. TASK 04 — 데이터 안정성 검증 (`specs/10-data-stability-rc.spec.mjs`)

| ID | 검증 항목 | 결과 | 실측 근거 |
|---|---|---|---|
| `DATA-01` | 기존 사용자 기록 보존 + 신규 체크리스트 공존 | **FAIL (P0 연쇄)** | 기존 `sss-academy-v1` 보존 자체는 정상이나 `RC-BUG-002`로 요약집 체크박스 DOM 미생성으로 클릭 불가 |
| `DATA-02` | 신규 `resourceChecks` 정제(중복·오염·500개 상한) 및 백업 라운드트립 | **PASS** | `cleanResourceChecks` 500개 상한·`9:invalid`·`<script>` 차단 및 JSON 백업/복원 100% 일치 |
| `DATA-03` | `QuotaExceededError` 시 체크리스트 UI·상태 롤백 | **FAIL (P0 연쇄)** | 단위 테스트(`check-resource-checklist.mjs`)는 PASS이나 실화면에서는 `RC-BUG-002`로 체크박스 `null` |
| `DATA-04` | 계정별 학습 기록 저장 키 분리 및 게스트 키 격리 | **PASS** | `accountKey(id1) !== accountKey(id2) !== 'sss-academy-v1'`, 경로 탈출(`../`) 예외 차단 |
| `DATA-05` | 오프라인 학습(레슨·문제은행·체크리스트) 및 재접속 복구 | **FAIL (P0 연쇄)** | 오프라인 레슨 30·문제 200 및 재접속은 정상(`FLT-04` PASS)이나 체크리스트 DOM이 `RC-BUG-002`로 미생성 |

---

## 5. 성능 변화 비교 (`c454556` vs `e1d8692`)

| 지표 | `c454556` | `e1d8692` | 변화 |
|---|---:|---:|---|
| **Mobile Lighthouse Performance / CLS** | `98` / `0.046` | **`99` / `0.050`** | **+1점 (LHCI PASS)** |
| **Mobile FCP / LCP / TBT** | `1.0s` / `2.3s` / `0ms` | **`0.9s` / `2.1s` / `0ms`** | **LCP -0.2s 개선** |
| **Desktop Lighthouse Performance / CLS** | `100` / `0.024` | **`100` / `0.032`** | **100 유지 (LHCI PASS)** |
| **Desktop FCP / LCP / TBT** | `0.2s` / `0.5s` / `0ms` | **`0.3s` / `0.5s` / `0ms`** | 안정 유지 |
| **전송 크기 (gzip)** | `217 KiB` | `219 KiB` | +2 KiB (신규 대시보드·히트맵·체크리스트 포함) |
| **초기 DCL / Load / 실패 요청** | `32ms` / `39ms` / `0` | `33ms` / `41ms` / `0` | 안정 유지 |

---

## 6. GPT 전달용 출시 차단 결함 (직접 수정 금지 준수)

| ID | 심각도 | 위치 (`e1d8692:index.html`) | 원인 및 재현 절차 | 권장 수정 (정확히 3줄) |
|---|---|---|---|---|
| **RC-BUG-001** | **P0 (신규 회귀)** | Line 103 (`studyPlanCards`) | `studyPlanCards(md, days)`에 없는 변수 `i`를 `resourceMarkup(md,true,i)`로 전달 → 자료실 → **"기간별 학습 전략"** 클릭 시 `ReferenceError: i is not defined` 화면 오류 발생 ([스크린샷](./rc-evidence/rc-feat-08-study-plan-crash-1.png)) | `resourceMarkup(md,true,i)` → `resourceMarkup(md,true,1)` |
| **RC-BUG-002** | **P0 (신규 기능 미작동)** | Line 109 (`openResource`) | `openResource(i)`가 `resourceMarkup(md,true)`만 호출하고 `i`를 누락 → **"핵심 요약집"** 진입 시 24개 `- [ ]` 항목이 체크박스로 변환되지 않음 ([스크린샷](./rc-evidence/rc-feat-06-desktop-chromium-1.png)) | `resourceMarkup(md,true)` → `resourceMarkup(md,true,i)` |
| **RC-BUG-003** | **P2 (접근성)** | Line 47 (`.brand-home`) | `<button class="brand-home" aria-label="아카데미 홈">`이 가시 텍스트 `"S급로봇연구소 아카데미"`를 포함하지 않아 6개 엔진 WCAG 2.5.3 불일치 ([스크린샷](./rc-evidence/rc-mob-04-desktop-chromium-1.png)) | `aria-label="아카데미 홈"` → `aria-label="S급로봇연구소 아카데미 홈"` (또는 `title` 전환) |

> 참고: 위 P0 2줄(`Line 103`, `Line 109`) 수정 시 `FEAT-06`, `FEAT-08`, `DATA-01`, `DATA-03`, `DATA-05` 5개 테스트가 즉시 해소되며, `RC-BUG-003` 1줄 수정 시 `MOB-04`(6엔진) + `A11Y-W02` 7개까지 **71/71 (100% PASS)** 달성 가능합니다.

---

## 7. 미검증 항목 (`NOT_VERIFIED`)
1. **실기기 단말 4종**: Android Chrome, iPhone/iPad Safari, Samsung Internet, Windows PC Chrome/Edge (Playwright Chromium·WebKit·Firefox 에뮬레이션으로 대체 검증)
2. **실운영 PWA 업데이트 전환**: 실제 기기 설치 앱에서 `v29/v30` → 신규 배포 버전 전환 및 데이터 보존
3. **실운영 클라우드 계정 동기화**: `cloud-config.js` `enabled: false` 상태로 실제 OTP 로그인 및 다중 기기 동시 동기화 미실행
4. **관리자 Gmail 피드백 실수신 확인**: `acestark.zip@gmail.com` 수신함 최종 도착 확인 (관리자 확인 대기)
5. **번역 Worker 한자(CJK) 혼입 방어(`TR-001`) 재배포**: 별도 PR `fix/backend-translate-cjk-guard-20261212` (`1f85a2d`) 병합·재배포 미완료
