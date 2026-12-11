# S급로봇연구소 아카데미 — 출시 전 QA 및 안정화 작업 보고서

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **작업 일자**: 2026-12-11 (KST)
- **기준 브랜치 및 커밋**:
  - 운영 기준 (`origin/main`): `669cc745c0995712d8e4b83eb244a8f5ce469873` (`beta-v0.9.6-2026.12.11`)
  - 검증 포함 PR (`origin/pr-27` / `fix/academy-learning-flow-20261211`): **`7c69920bead57d07ebf6a2c46060271ed9d424af`**
  - **QA 안정화 전용 브랜치**: **`qa/pre-release-stabilization`** (`origin/pr-27` 기반 분기, `content/` 무수정으로 Claude 개발 작업과 충돌 0건)
- **검증 방법**: 5대 자동 회귀 게이트(`check-release.mjs` · `check-preview.mjs` · `check-pwa.mjs` · `check-account-sync.mjs` · 신규 `check-regression.mjs`) + Headless Chrome CDP 실브라우저 19개 화면·다크/라이트 모드·`320`/`375`/`390`/`430`/`1280px` 전수 조작 및 육안 검수 (콘솔/HTTP 에러 **0건**)

---

## 1. 종합 판정 (Executive Summary)

> - **발견된 치명 결함(`STAB-001` Critical) 및 시각 결함(`STAB-002` Medium) 수정 완료 — `qa/pre-release-stabilization`의 우선 검토·병합 권고**
> - **운영 베타 배포 가능 여부**: **✅ 수정 반영 후 즉시 베타 업데이트 권고** *(현재 운영 `669cc74` 및 PR `#27`에는 11개 코드 문항의 코드 블록이 표시되지 않는 Critical 결함 `STAB-001`이 존재하므로 본 패치의 조기 반영이 필수)*
> - **정식 출시(`v1.0` GA) 및 스토어 출시 가능 여부**: **⏸ 조건부 보류 (HOLD)** — 물리 Android/iOS 단말 검증(`NOT_VERIFIED`), 인증 서버 실연동, 베타 교육생 3~5명 실사용 테스트, 스토어 요건([`STORE_LAUNCH_READINESS.md`](./STORE_LAUNCH_READINESS.md)) 충족 후 출시

| 구분 | 결과 |
|---|---|
| **12개 점검 영역 결과** | **10개 영역 실브라우저 PASS** · **1개 영역 CI 보강 완료** · **1개 영역 스토어 준비서 작성 완료** *(실기기·실인증 서버는 `NOT_VERIFIED` 구분)* |
| **발견 결함 & 수정 결과** | **Critical 1건 (`STAB-001`) 수정 완료** · **Medium 1건 (`STAB-002`) 수정 완료** · **CI 회귀 게이트 신규 구축 (`tools/check-regression.mjs`)** |
| **PR `#27` (`7c69920`) 검증** | **PASS** — 연습 언어 전환 스크롤(`y=260→260`)·문항 목록 열림(`navKeptOpen: true`)·이중언어 복습·레슨 단어장 저장(`question: 'L-D1-01'`) 모두 정상 |
| **310문항 · 1,240선택지 정합성** | **데이터 구조 100% PASS** (0 중복 ID · 0 누락 번역 · 0 깨진 참조 · 전용 110문항 100% 분리) + **11개 `q.code` 문항 UI 렌더링 결함(`STAB-001`) 해결 완료** |

---

## 2. 12개 점검 항목별 테스트 결과

| # | 점검 항목 | 검증 결과 | 실측 근거 |
|---:|---|---|---|
| **1** | **전체 메뉴와 버튼 정상 작동** | **PASS** | 19개 전체 화면(`home`·`road`·`libraryList`·`lesson`·`bankMenu`·`wrong`·`report`·`settings`·`workspace`·`notes`·`highlights`·`expressions`·`bookmarks`·`flashcards`·`glossary`·`backup`·`account`·`install`·`resources`) 전수 순회: 콘솔/HTTP 에러 **0건**, 가로 오버플로우 **0px**, 44px 미만 터치 타깃 **0건** |
| **2** | **화면 이동·뒤로가기·설정 닫기·스크롤 유지** | **PASS** | 중첩 히스토리 복귀, `toggleSettings()` 닫기 시 이전 레슨 `scrollY = 900 → 900 (delta 0px)`, 모의고사 `M1` 중 설정 변경 후 동일 문항·답안·플래그 복원, `pwa.js` 설치 화면 `routeBack()` 정상 |
| **3** | **한·영·한영 전환 시 학습 상태 유지 (PR `#27`)** | **PASS** | 연습 문제 언어 전환 시 스크롤(`260 → 260`, `220 → 220`), `.question-navigator` 열림 상태(`navKeptOpen: true`), 선택 답안 모두 유지. 시간 제한 실전 모의고사는 영어 고정 유지 |
| **4** | **정답 해설 및 오답노트 번역 표시 (PR `#27`)** | **PASS (수정 후)** | 즉시 해설 카드의 `문제 원문 및 한국어 번역`, 결과 화면 `optionResult` 한영 병행, 오답노트 원문·한국어 번역 정상. **`STAB-001` 수정으로 코드 문항의 `<pre><code>`도 결과·오답노트까지 일관 노출** |
| **5** | **영어 드래그·하이라이트·번역·단어장 (PR `#27`)** | **PASS** *(터치 `NOT_VERIFIED`)* | 레슨 20개 `[data-highlight-field]` 한글·영어 하이라이트, 레슨 내 영어 단어 드래그 → `[번역]`·`[단어장 추가]`(`question: 'L-D1-01'`) 및 연습 문제 번역·설명·저장 모두 정상. 실전 시험에서는 번역/설명 차단 유지 |
| **6** | **모바일 화면별 레이아웃 및 터치 인터랙션** | **PASS (수정 후)** | `320`·`375`·`390`·`430`·`1280px` × 다크/라이트 70조합 오버플로우 **0px**, 44px 미만 버튼 **0건**, `STAB-002` 수정으로 라이트 모드 설정 설치 카드 로고 가독성 정상화 |
| **7** | **앱 종료·새로고침 후 학습 데이터 복구** | **PASS** | 리로드 후 `sss-academy-v1` 진도·하이라이트·노트·단어장·간격 반복(`termReview`)·읽던 단원(`readerPosition`)·글자 크기·테마·진행 중 모의고사 초안 100% 복구 |
| **8** | **계정 로그인·동기화·백업 및 복구** | **모의/로컬 PASS / 실서버 `NOT_VERIFIED`** | `tools/check-account-sync.mjs` PASS(OTP/API 모킹·충돌 해결·게스트 보존·SQL 보안 구조), JSON 백업·복원 전 필드 라운드트립 PASS. **실제 운영 인증 서버·RLS 연동은 미연결 상태(`NOT_VERIFIED`)** |
| **9** | **PWA 설치·오프라인·버전 업데이트** | **브라우저 PASS / 실기기 `NOT_VERIFIED`** | 표준 래스터 PNG 4종(`192/512/maskable/180`), `sw.js` `sss-academy-v23` 31자산 사전 캐싱, 오프라인 30레슨·200문항·5종 자료 열람, 업데이트 알림 1회 노출·닫기 영속화 확인 |
| **10** | **문제은행 310개·선택지 1,240개 정합성** | **데이터 PASS / UI `STAB-001` 수정 완료** | 연습 `200` + 전용 모의고사 `110` = **`310`문항 / `1,240`선택지**. ID 충돌 **0**, 연습∩전용 중복 **0**, 빈 필드 **0**, 깨진 레슨/출처 참조 **0**, 금지어(`의견`) **0**, 정답 위치 `A:78/B:76/C:80/D:76`, 엄격 최장 정답 EN `25.8%`/KO `23.9%`. **UI에서 누락됐던 11개 `q.code` 문항 렌더링 수정 완료** |
| **11** | **GitHub Actions 회귀 테스트 보강** | **완료** | 신규 `tools/check-regression.mjs` 작성 및 `.github/workflows/academy-release-checks.yml` 연동 + `fix/**`, `qa/**`, `feature/associate-*` 브랜치 자동 CI 트리거 확장 |
| **12** | **앱스토어·플레이스토어 출시 준비 정리** | **완료** | [`qa/STORE_LAUNCH_READINESS.md`](./STORE_LAUNCH_READINESS.md) 별도 문서로 패키징 전략(TWA vs Capacitor/Guideline 4.2), 자산 규격, 개인정보·계정 삭제 정책, 심사 리스크 정리 |

---

## 3. 발견된 오류, 재현 절차 및 수정 내역

### `STAB-001` [Critical — 수정 완료] — 11개 코드 분석 문항의 `q.code` 코드 블록 UI 미렌더링
- **영향 범위**: 연습 문제 **8문항**(`Q-D1-006`, `Q-D1-011`, `Q-D1-016`, `Q-D1-034`, `Q-D1-038`, `Q-D2-031`, `Q-D2-038`, `Q-D2-045`) 및 실전 평가 전용 모의고사 **3문항**(`QM-01-009`, `QM-01-013`, `QM-02-004`) — **총 11문항**.
- **재현 절차 (수정 전 `669cc74` / `7c69920`)**:
  1. `시험 대비 → 실전 평가 1회 (M1)` 시작 후 `QM-01-009`로 이동(또는 `레슨 1 → 관련 연습 문제 풀기 → Q-D1-006` 이동).
  2. 화면에 `"What does this code print?"` 질문과 선택지 A~D만 표시되고 **정작 분석해야 할 Python/USDA 코드가 전혀 출력되지 않음** (`#app pre code` = 0건).
  3. 결과 화면 및 오답노트에서도 동일하게 코드가 누락됨.
- **원인**: `content/associate-v2/questions*.json`의 코드 문항은 `{ code: { language, source } }` 구조로 코드를 분리 저장하나, `index.html`에 `q.code` 렌더링 로직이 누락되어 있었음.
- **수정 내역 (`index.html`)**:
  - XSS-안전 `questionCodeBlock(q)` 헬퍼 및 다크/라이트 공용 `.question-code` 스타일(`overflow-x: auto`) 추가.
  - `bankScreen()`(연습·실전 모의고사), `renderBankResult()`(결과 해설), `bankWrongPage()`(오답노트) 3곳에 모두 `questionCodeBlock(q)` 반영.
- **수정 검증 결과**:
  - `QM-01-009`(다크, [stab-390-01](./screenshots/stabilization/stab-390-01-code-question-fixed-dark.png)) 및 `Q-D1-006`(라이트, [stab-390-02](./screenshots/stabilization/stab-390-02-code-question-fixed-light.png))에서 `PYTHON` 배지·코드 블록 정상 출력, `320px`/`390px` 가로 오버플로우 `0px`, 결과 화면(`codeInResult: 1`)·오답노트(`codeInWrong: 1`) 노출 확인, `tools/check-regression.mjs` XSS 이스케이프 검증 PASS.

### `STAB-002` [Medium — 수정 완료] — 라이트 모드 `설정 → APP INSTALL` 카드 투명 로고 가독성 저하
- **재현 절차 (수정 전)**: `설정` → `라이트` 테마 전환 → `APP INSTALL` 카드의 `brand-logo-192.webp` 투명 배경 위 흰 글씨(`로봇 연구소`)가 흰 카드 배경에 묻혀 판독 불가.
- **수정 내역 (`index.html`)**: `settingsInstallIntro()` 아이콘을 불투명 흑배경 `academy-icon-192.png`로 교체하고 `.settings-install-title img { border-radius: 10px }` 적용.
- **수정 검증 결과**: 라이트 모드 `설정`에서 헤더·히어로와 동일한 선명한 불투명 로고 표시 확인 ([stab-390-03](./screenshots/stabilization/stab-390-03-settings-light-logo-fixed.png)).

### CI 회귀 테스트 보강 (`tools/check-regression.mjs` & `.github/workflows/academy-release-checks.yml`)
- 310문항·1,240선택지 전수 스키마/번역/참조/금지어 검증, 11개 코드 문항 렌더링 및 XSS 이스케이프 검증, 라이트 모드 불투명 아이콘 검증, `pwa.js` `routeBack()` 검증, `manifest.json`·`sw.js` 파일 실존 검증을 CI에 영구 편입.
- 워크플로우 `push` 브랜치 패턴에 `fix/**`, `qa/**`, `feature/associate-*`를 추가해 향후 안정화 PR 누락 방지.

---

## 4. 미해결 사항 및 실기기 미검증 항목 (`NOT_VERIFIED`)

1. **물리 Android / iPhone / PC 실기기 테스트 (`NOT_VERIFIED`)**:
   - 실제 스마트폰 터치 롱프레스 하이라이트·영어 단어 선택 팝업 간섭, Android/iOS 홈 화면 설치·아이콘 크롭·앱 이름(`S급로봇연구소 아카데미` 11자) 말줄임 여부, 하드웨어 뒤로가기 종료, 비행기 모드 오프라인.
2. **실제 운영 인증 서버 및 클라우드 동기화 (`USA-006` — `NOT_VERIFIED`)**:
   - 현재 `cloud-config.js` / `account-sync.js`는 모의 검증만 완료되었으며 실제 백엔드 인증·RLS 서버 연결 후 별도 보안·동기화 QA 필요.
3. **베타 교육생 3~5명 7일 실사용 테스트 (`NOT_VERIFIED`)**:
   - `qa/BETA_USER_TEST_PLAN.md` 기반 실사용자 테스트 완료 전 정식 `v1.0` 승인 보류.
4. **저위험 폴리싱 백로그 (Low)**:
   - 완전 신규 방문자 최초 홈 진입 시 `"업데이트 적용됨"` 배너 1회 노출, `2027-01-05` 기한 경과 후 기본 시험일 자동 폴백.

---

## 5. 수정 증빙 스크린샷 (`qa/screenshots/stabilization/`)

| # | 항목 | 화면 | 스크린샷 |
|---:|---|---|---|
| 1 | `STAB-001` 수정 검증 | 전용 모의고사 `M1` `QM-01-009` Python 코드 블록 정상 렌더링 (다크 `390px`) | [stab-390-01-code-question-fixed-dark.png](./screenshots/stabilization/stab-390-01-code-question-fixed-dark.png) |
| 2 | `STAB-001` 수정 검증 | 연습 문제 `Q-D1-006` Python 코드 블록 정상 렌더링 (라이트 `390px`) | [stab-390-02-code-question-fixed-light.png](./screenshots/stabilization/stab-390-02-code-question-fixed-light.png) |
| 3 | `STAB-002` 수정 검증 | 라이트 모드 `설정 → APP INSTALL` 불투명 로고 가독성 정상화 (`390px`) | [stab-390-03-settings-light-logo-fixed.png](./screenshots/stabilization/stab-390-03-settings-light-logo-fixed.png) |
