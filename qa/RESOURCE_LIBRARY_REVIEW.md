# S급로봇연구소 아카데미 — 학습 자료실(PR #8) 독립 품질 검수 보고서

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-10 (KST)
- **검수 대상 (TASK 02 — PR #8 독립 검수)**:
  - 브랜치 / PR: `origin/feature/resource-library` (PR `#8`)
  - **실제 검수 커밋 SHA**: **`89ddfd90e51dd99b9a53f06c231b0f5bc30e0dba`**
  - 분기 베이스 커밋: `f500b6e2144c3879f71229357cd37d16088a4d9c` (**PR #7의 최신 수정 커밋 `b5ebcbe` 이전 분기**)
- **검증 환경**: 원본 앱 소스 무수정, `git archive` 읽기 전용 로컬 서버 + Headless Chrome CDP 실브라우저 자동화·육안 검수 + `resources/openusd/tools/check_resources.py` 실행 (콘솔 에러 **0건**)
- **분리 원칙**: PR `#8`은 PR `#7`의 2차 수정(`b5ebcbe`)이 포함되지 않은 별도 브랜치이므로, UI/UX 최종 승인([`UI_REDESIGN_FINAL_SIGNOFF.md`](./UI_REDESIGN_FINAL_SIGNOFF.md))과 명확히 분리하여 판정합니다.

---

## 1. 종합 판정 (Executive Summary)

> **PR #8 (`feature/resource-library`, `89ddfd90e51dd99b9a53f06c231b0f5bc30e0dba`): ⚠️ 조건부 보류 (Conditional Hold — PR #7 리베이스 + `RES-001`·`RES-002`·`RES-003` 수정 후 병합 권장)**

| 항목 | 결과 |
|---|---|
| **최종 판정** | **조건부 보류 (Conditional Hold)** |
| **결함 집계 (PR #8 기준)** | **Critical 0 · High 1 (`RES-001`) · Medium 2 (`RES-002`, `RES-003`) · Low 0** |
| **콘텐츠 교차 참조 검증** | **PASS** (레슨 288건 · 문항 432건 · 출처 43건 · 7/14/30일 플랜 · 모의고사 A/B 55문항 일치) |
| **XSS / HTML 삽입 방어** | **PASS** (위험 DOM 노드 **0건**, 스크립트 실행 **0건**) |
| **Service Worker v6 오프라인 열람** | **PASS** (`sss-academy-v6` 19개 자산 사전 캐싱, 오프라인 5종 전체 열람 성공) |
| **모바일/데스크톱 가로 오버플로우** | **PASS** (`320px`, `390px`, `1280px` 전 문서 가로 오버플로우 **0건**) |
| **브라우저 콘솔/런타임 오류** | **0건** |
| **미검증 항목** | `04-hands-on-guide.md` 내 `pxr` Python 실습 코드 16개 실실행(`usd-core` 미설치), 실기기 스마트폰 오프라인/표 스크롤 (`NOT_VERIFIED`) |

- **총평**: 보충 자료 5종의 교육적 완성도, XSS 방어(`escapeHtml` 선적용), 가로 스크롤 표 래퍼(`.resource-table`), Service Worker `v6` 오프라인 사전 캐싱 구현은 매우 탄탄합니다.
- 다만 **(1) 자료 간 이동 시 스크롤 미초기화(`RES-001`, High)**, **(2) 55개 마크다운 링크·23개 구분선·131개 리스트·이탤릭이 원문 그대로 노출되는 파서 한계(`RES-002`, Medium)**, **(3) PR #7(`b5ebcbe`)과의 `index.html` 충돌 및 홈 2열 도구 그리드 5번째 고아 버튼(`RES-003`, Medium)** 3건은 리베이스 및 간단한 보완 후 병합하는 것이 안전합니다.

---

## 2. 세부 검수 항목 결과표 (`89ddfd9`)

### 2-1. 기능·보안·오프라인·반응형 검증 결과
| # | 검수 항목 | 검증 방법 | 결과 | 실측 근거 |
|---:|---|---|---|---|
| **1** | 보충 자료 5종 로딩 및 열람 | CDP 실브라우저 | **PASS** | `01-exam-cram-summary.md`(260줄·23.4KB), `02-study-plans.md`(236줄·19.3KB), `03-exam-english-guide.md`(237줄·18.7KB), `04-hands-on-guide.md`(912줄·39.7KB), `05-faq.md`(131줄·12.5KB) 5종 모두 정상 로드 및 렌더링 |
| **2** | 콘텐츠 교차 참조 정합성 | `check_resources.py` | **PASS** (`pxr` 실행은 `NOT_VERIFIED`) | 레슨 참조 **288건**, 문항 참조 **432건**, 출처 참조 **43건** 전수 일치. 7/14/30일 학습 플랜 30레슨/200문항 100% 커버. 모의고사 A·B 각 55문항(`D1:15 / D2:14 / D3:13 / D4:13`) 정확 일치. (단, `04-hands-on-guide.md`의 `pxr` 스니펫 16건은 로컬 `usd-core` 미설치로 **미검증**) |
| **3** | 표·코드 블록 가독성 | CDP + 육안 | **PASS** | 5개 문서 전체 **표 32개**가 모두 `.resource-table`(`overflow-x: auto; tabindex="0"`)로 감싸져 있으며, **코드 블록 25개**(`<pre><code>`)가 모노스페이스 다크 박스로 정상 렌더링됨 |
| **4** | 모바일·데스크톱 반응형 | CDP (`320`/`390`/`1280px`) | **PASS** | 5종 전체 문서 × 3개 뷰포트에서 페이지 레벨 가로 오버플로우 **0건** 확인 |
| **5** | HTML 삽입 / XSS 방어 | CDP 동적 페이로드 주입 | **PASS** | `<script>`, `<img onerror>`, `<iframe src="javascript:">`, `<svg onload>`, `<b onclick>` 5종 악성 마크다운 입력을 `resourceMarkup()`에 주입 검증: `dangerousNodes: 0`, `xssTriggered: false` (`escapeHtml()` 선적용으로 완전 차단) |
| **6** | 오프라인 열람 (`sw.js` v6) | CDP SW + 오프라인 에뮬레이션 | **PASS** | `sw.js` 캐시 키 `sss-academy-v6` 정상 활성화(`state: "activated"`, `controller: true`), **19개 파일 사전 캐싱**(5개 `/resources/openusd/01~05.md` 전수 포함). 네트워크 차단(`navigator.onLine = false`) 후 리로드 및 5종 자료 전체 열람 **`ok: true`** 확인 |
| **7** | 마크다운 문법 렌더링 품질 | CDP + 전수 스캔 | **FAIL (`RES-002`)** | 55개 마크다운 링크(`[text](url)`), 23개 수평선(`---`), 98개 불릿·33개 번호 리스트, 단일 `*이탤릭*` 미파싱. 코드 내 `<strong>` 중첩 2건, 자료 01 제목에 내부 작업명 `TASK 01.` 노출 |
| **8** | 화면 이동·스크롤 및 PR #7 정합성 | CDP + `git diff` | **FAIL (`RES-001`, `RES-003`)** | 자료 하단(`scrollY = 17,514px`)에서 `다음 자료 →` 클릭 시 다음 자료 하단(`scrollY = 16,876px`)으로 착지. PR #7(`b5ebcbe`) 이전 분기로 `index.html` 충돌 및 2열 도구 그리드 5번째 고아 버튼 발생 |

### 2-2. 학습 자료실 실제 브라우저 스크린샷 (`89ddfd9`)
| 화면 | 모바일 (`390×844`) | 데스크톱 (`1280×800`) |
|---|---|---|
| **학습 자료실 목록** | [signoff-390-09-resources.png](./screenshots/signoff/signoff-390-09-resources.png) | [signoff-1280-09-resources.png](./screenshots/signoff/signoff-1280-09-resources.png) |
| **학습 자료 상세 (01 요약집)** | [signoff-390-09b-resource-detail.png](./screenshots/signoff/signoff-390-09b-resource-detail.png) | [signoff-1280-09b-resource-detail.png](./screenshots/signoff/signoff-1280-09b-resource-detail.png) |

---

## 3. 발견 결함 상세 목록 및 권장 수정 방안

### `RES-001` [High] — 학습 자료실 진입 및 `다음 자료 →` / `← 이전 자료` 이동 시 스크롤 미초기화
- **재현 방법**:
  1. 홈 → `학습 자료실` → 첫 번째 자료(`시험 직전 핵심 요약집`)를 연다.
  2. 문서 최하단까지 스크롤한다 (`scrollY = 17,514px`).
  3. 하단의 `다음 자료 →` 버튼을 클릭하여 `7·14·30일 맞춤형 학습 플랜`으로 이동한다.
- **실제 결과**: 문서 상단이 아닌 **다음 자료의 최하단(`scrollY = 16,876px`)**에 착지하여 교육생이 수동으로 최상단까지 거슬러 올라가야 함.
- **원인**: PR `#8`이 PR `#7`의 `b5ebcbe`(`scrollTopView()` 도입) 이전에 분기되어 `resourceLibrary()`와 `openResource()`에 스크롤 초기화가 빠져 있음.
- **권장 수정**: PR `#7` 리베이스 후 `resourceLibrary()` 및 `openResource()` 렌더링 직후 `scrollTopView()` 호출 추가.

### `RES-002` [Medium] — `resourceMarkup(md)` 커스텀 마크다운 파서 미지원 문법 노출 및 내부 제목 잔존
- **관찰 결과** (5종 전체 실측):
  - **마크다운 링크 55건** (`01`: 13건, `02`: 15건, `03`: 2건, `04`: 9건, `05`: 16건 — 공식 NVIDIA 문서 URL 및 문서 내 앵커 포함)이 클릭 불가능한 원문 `[텍스트](https://...)` 형태로 그대로 노출됨.
  - **수평선(`---`) 23건**이 `<hr>` 대신 리터럴 `<p>---</p>` 텍스트로 출력됨.
  - **불릿 리스트 98건 / 번호 리스트 33건**이 `<ul>`/`<ol>` 대신 평면 `<p>` 문단으로 렌더링되어 들여쓰기 및 줄바꿈 가독성이 저하됨.
  - **단일 별표 이탤릭(`*provisional blueprint*` 등)**이 별표 기호 그대로 노출됨 (`signoff-390-09b-resource-detail.png` 육안 확인).
  - **`04-hands-on-guide.md` 내 코드-볼드 중첩 2건**: 인라인 `` `...` `` 내부의 `__init__` 등 이중 언더바/별표가 `<strong>`으로 오파싱되어 `<code ...><strong>...</strong></code>` 생성.
  - **`01-exam-cram-summary.md` 최상단 제목**에 교육생용이 아닌 내부 작업 번호 **`TASK 01. 시험 직전 핵심 요약집`**이 그대로 노출됨.
- **권장 수정**:
  1. `resourceMarkup()`에서 인라인 치환 순서를 **인라인 코드 토큰 보호 → `**bold**` → `*italic*` → 안전한 `[label](https://...)` 링크(`https?://` 스킴 화이트리스트 + `target="_blank" rel="noopener noreferrer"`, 내부 `#anchor` 지원)** 순으로 정리하여 XSS 방어를 유지하면서 55개 링크를 활성화.
  2. `---` 단독 줄을 `<hr>`로, `- ` / `1. ` 연속 줄을 `<ul>`/`<ol>`로 변환.
  3. `01-exam-cram-summary.md`의 `# TASK 01. 시험 직전 핵심 요약집`을 `# 시험 직전 핵심 요약집`으로 정리 (Education Engineer / Technical Lead 협의).

### `RES-003` [Medium] — PR #7(`b5ebcbe`)과의 브랜치 분기 충돌 및 홈 도구 그리드 비대칭(5버튼 고아 행)
- **관찰 결과**:
  1. **브랜치 충돌**: PR `#8`은 `f500b6e`에서 분기되어 `index.html`의 수정 위치가 PR `#7`(`b5ebcbe`)과 직접 충돌합니다. 그대로 병합할 경우 PR `#7`에서 해결한 `RED-001`~`RED-005` 수정(개선 아이콘, 스크롤 초기화, 모바일 여백, 동일 세트 재풀이, 하위 화면 뒤로가기)이 덮어쓰이거나 충돌할 위험이 큽니다.
  2. **홈 `.toolsgrid` 레이아웃 비대칭**: 2열 그리드(`.toolsgrid`)에 `학습 자료실`이 5번째 버튼으로 추가되면서 3행 좌측에 `저장한 문제` 버튼 1개만 남고 우측 절반이 비어 보이는 고아(orphan) 레이아웃이 발생합니다 (`signoff-390-09-resources.png` 이전 홈 화면 확인).
- **권장 수정**:
  1. PR `#7` 병합 후 PR `#8`을 최신 베이스로 리베이스하여 `b5ebcbe` 수정 사항을 100% 보존하고, 서비스 워커 캐시 버전은 PR `#8`의 `sss-academy-v6`로 단일화.
  2. 홈 `.toolsgrid`의 `학습 자료실` 버튼에 전체 폭 강조 스타일(`grid-column: 1 / -1`)을 부여하거나, 별도 보조 카드로 분리하여 2×2 대칭 균형을 유지.

---

## 4. 미검증 항목 (`NOT_VERIFIED`)

1. **`04-hands-on-guide.md` Python (`pxr`) 실습 코드 16개 실실행**: 테스트 환경에 `usd-core`(`pxr`) 패키지가 설치되어 있지 않아 `check_resources.py`의 런타임 코드 실행 검증은 미수행 상태입니다. (`usd-core`가 설치된 환경 또는 CI 컨테이너에서 실행 검증 권장)
2. **실기기 스마트폰 오프라인 열람 및 가로 표 터치 스크롤**: 모바일 에뮬레이션(`320px`/`390px`)에서는 정상 동작을 확인했으나, 실제 Android Chrome / iOS Safari 단말에서의 `.resource-table` 터치 스와이프 및 `sw.js` `v5` → `v6` 오프라인 전환은 미검증입니다.

---

## 5. 병합 전 필수 체크리스트 (PR #8)

- [ ] PR `#7`(`b5ebcbe`) 병합 완료 후 `feature/resource-library` 리베이스 (PR `#7` 아이콘·스크롤·뒤로가기·모바일 공간 수정 100% 유지 확인)
- [ ] `RES-001`: `resourceLibrary()` 및 `openResource()`에 `scrollTopView()` 적용
- [ ] `RES-002`: `resourceMarkup()`의 안전한 링크(`https://` 화이트리스트)·`<hr>`·리스트·인라인 코드 보호 처리 및 `01-exam-cram-summary.md`의 `TASK 01.` 접두어 정리
- [ ] `RES-003`: 홈 `.toolsgrid` 5버튼 비대칭 정리 (`grid-column: 1 / -1` 등)
- [ ] 수정 후 `node tools/check-release.mjs` 및 XSS/오프라인 회귀 재검증 완료
