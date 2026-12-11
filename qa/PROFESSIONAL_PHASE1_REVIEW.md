# S급로봇연구소 아카데미 — OpenUSD Professional 1차 콘텐츠 독립 검수 보고서 (TASK 02)

- **작성자**: Antigravity (QA Engineer, S급로봇연구소)
- **검수 일자**: 2026-12-11 (KST)
- **검수 대상**:
  - 브랜치 / PR: `origin/feature/openusd-professional-content` (**PR `#12`**)
  - **실제 검수 커밋 SHA**: **`783eb6a29a9bfe8ea0b33ec20bb838fb6ebf89d4`**
  - 수록 규모: **상세 레슨 9개** (`PL-M01-01`~`PL-M02-05`), **예상 문제 60개** (`PQ-*`), **레슨 코드 예제 18개** (`PCX-*`) + **독립 실행 예제 12개** (`examples/ex01~12.py`), **실습 프로젝트 4개** (`LAB01`~`LAB04`), **공식 출처 31개** (`PSRC-*`)
- **검수 방법**: 원본 코드 무수정, `git archive` 독립 추출 → `validate_content.py`·독립 Python 정량/스키마/AST/번역/편향 감사 스크립트 실행 + **문서 대조(`doc-verified`) 13문항 전수 정밀 판독** + 배포된 Associate(`origin/main`)와의 ID·스키마 대조

---

## 1. 종합 판정 (Executive Summary)

> **PR `#12` (`783eb6a29a9bfe8ea0b33ec20bb838fb6ebf89d4`) 독립 검수 판정: ✅ 조건부 승인 (Conditional GO — 콘텐츠 품질 매우 우수, 단 다중 과정 플랫폼 통합 전 스키마 어댑터 및 4건의 경미 보완 사항 반영 권장)**

| 항목 | 결과 | 요약 |
|---|---|---|
| **기술적 정확성 & 문서 대조 13문항** | **PASS** | 13문항 전수 OpenUSD 공식 사양·Learn OpenUSD와 **13/13 정확 일치** |
| **ID 독립성 & Associate 교차 참조** | **PASS** | 배포된 `origin/main` Associate와 ID 충돌 **0건**, `associateLessonIds` 깨진 참조 **0건** |
| **한영 번역 & 용어 일관성** | **PASS (경미 2건)** | 빈 필드 **0건**(240개 선택지 해설 포함), 금지 오역(`의견`) **0건**; 단 3문항 영국식 철자(`colour`) 및 3개 선택지 과축약 번역 보완 권장 |
| **선택지 정답 편향** | **PASS (주의 관찰)** | A/B/C/D 완벽 균등(**15/15/15/15**, 최대 연속 2회), 뚜렷한 최장 정답 **0/60**; 단 동률 포함 최장 비율(KO **45.0%**) 및 오답 한정어(`only`/`always` 17:2) 경미 편향 존재 |
| **난이도 적절성 & 공식 범위 정합성** | **PASS** | NCP-OUSD 공식 8영역·55과제와 1:1 일치, 1차 13과제(PD5 6/6 + PD8 4/4 완성) 커버, 실무 코드 분석 27 + 시나리오 27 중심의 Professional 수준 적합 |
| **코드 실행 검증 재현** | **정적 AST PASS / 런타임 `NOT_VERIFIED`** | 18개 `PCX` + 21개 `.py`(예제 12 + 실습 4) **AST 문법 오류 0건**, 작성자 `verification-log.json` 전수 pass 기록 확인; 단 **로컬 QA 환경에 `usd-core`(`pxr`) 미설치로 런타임 재실행은 `NOT_VERIFIED`** |
| **플랫폼 통합 리스크 (Technical Lead 공유 필수)** | **주의 (Medium 통합 이슈)** | Associate 대비 필드명 차이(`moduleId`/`taskIds`/`taskId`/`code`) 존재 — 현재 `index.html`에 그대로 연결 시 `domainId`/`objectiveId` 누락 및 27개 코드 분석 문항의 `code` 블록 미렌더링 발생 |

---

## 2. 검수 항목별 상세 분석

### 2-1. 문서 대조(`doc-verified`) 13문항 전수 정답 근거 검수 (**13 / 13 PASS**)

실행 코드만으로 판정하기 어려운 설계 판단·도구 배포·렌더링 동작 문항 13건을 전수 판독하여 정답·해설·공식 출처 정합성을 검증했습니다.

| # | 문항 ID | 영역 / 과제 | 난이도 | 정답 | 핵심 근거 및 독립 검수 판정 |
|---:|---|---|---|---|---|
| 1 | `PQ-D5-003` | PD5 / P5.4 | Beginner | B (`Pcp`) | 레이어·아크를 합성해 PrimIndex를 생성하는 코어 모듈은 `Pcp`(Prim Cache Population). 출처 `PSRC-LO-MODULES` 일치 — **PASS** |
| 2 | `PQ-D5-005` | PD5 / P5.4 | Beginner | D | PyPI `usd-core`는 Python 라이브러리만 배포하며 `usdview`/`usdcat` CLI·뷰어는 별도 빌드 필요. 출처 `PSRC-USDVIEW` 일치 — **PASS** |
| 3 | `PQ-D5-009` | PD5 / P5.4 | Advanced | B | 5만 프림 고속 임포트 시 `Sdf.ChangeBlock` + `Sdf` API로 스펙 작성 후 스테이지 오픈이 표준 모범 사례. 출처 `PSRC-API-STAGE` 일치 — **PASS** |
| 4 | `PQ-D5-015` | PD5 / P5.2 | Intermediate | A | 시간 불변 열거형 구동 모드는 `uniform token` + `allowedTokens` 메타데이터가 최적. 출처 `PSRC-LO-ATTRIBUTES`·`PSRC-SDF-TYPES` 일치 — **PASS** |
| 5 | `PQ-D5-021` | PD5 / P5.3 | Intermediate | D | 프레임마다 변하고 시각화 도구가 소비하는 데이터는 메타데이터가 아닌 타임 샘플 커스텀 어트리뷰트. 출처 `PSRC-LO-METADATA`·`PSRC-LO-CUSTOMPROPS` 일치 — **PASS** |
| 6 | `PQ-D5-031` | PD5 / P5.6 | Intermediate | C | CAD 재임포트 후 프러스텀 컬링 오작동·Frame Selected 배율 오류의 1차 원인은 `points` 갱신 후 `extent` 미재계산. 출처 `PSRC-API-BOUNDABLE`·`PSRC-API-BBOXCACHE` 일치 — **PASS** |
| 7 | `PQ-D6-001` | PD6 / P6.4 | Intermediate | D | 상수 `diffuseColor`를 가진 `UsdPreviewSurface` 바인딩 시 `primvars:displayColor`는 대체 표시용으로 무시됨. 출처 `PSRC-UG-RENDERING`·`PSRC-API-MATBINDING` 일치 — **PASS** *(참고: 영문 `colour` 영국식 철자)* |
| 8 | `PQ-D7-001` | PD7 / P7.6 | Intermediate | B | 에셋 이름·릴리스 버전 표준 메타데이터 위치는 `assetInfo (name, version)`. 출처 `PSRC-LO-ASSETINFO` 일치 — **PASS** |
| 9 | `PQ-D7-003` | PD7 / P7.6 | Advanced | A | 커스텀 프림 메타데이터 등록 시 교환 대상 모든 도구에 등록 플러그인 배포가 필요한 것이 주된 비용. 출처 `PSRC-LO-METADATA`·`PSRC-LO-CUSTOMPROPS` 일치 — **PASS** *(참고: 오답 C에 `always`/`항상` 단서어 포함)* |
| 10 | `PQ-D8-001` | PD8 / P8.1 | Intermediate | B (`faceVarying`) | 공유 정점의 UV 심(seam) 양쪽 값이 다를 때 `st` primvar 보간은 `faceVarying`. 출처 `PSRC-UG-PRIMVARS`·`PSRC-API-PRIMVAR` 일치 — **PASS** |
| 11 | `PQ-D8-003` | PD8 / P8.1 | Intermediate | A | 1,000개 면이 3색만 쓸 때 저장 공간 최소화는 `Indexed uniform displayColor`(값 3개 + 인덱스 1,000개). 출처 `PSRC-API-PRIMVAR` 일치 — **PASS** *(참고: 영문 `colour` 영국식 철자)* |
| 12 | `PQ-D8-011` | PD8 / P8.4 | Intermediate | C (`displayColor`) | `UsdPrimvarReader_float3`의 `inputs:varname`은 `primvars:` 접두어 없는 순수 이름(`displayColor`) 지정. 출처 `PSRC-SPEC-PREVIEWSURFACE`·`PSRC-UG-PRIMVARS` 일치 — **PASS** *(참고: 영문 `colour` 영국식 철자)* |
| 13 | `PQ-D8-013` | PD8 / P8.4 | Intermediate | B | `fallback (1, 0, 1)` 마젠타 출력은 해당 부품 및 조상 프림에 `displayColor` primvar가 없어 폴백 색이 사용된 결과. 출처 `PSRC-SPEC-PREVIEWSURFACE` 일치 — **PASS** |

### 2-2. 선택지 정답 편향 정량 분석 (60문항 전수)
| 지표 | 실측 결과 | 판정 및 해석 |
|---|---|---|
| 정답 위치 분포 (A/B/C/D) | **15 / 15 / 15 / 15** (최대 연속 동일 위치 **2회**) | **우수 (완벽 균등)** |
| 엄격 최장 정답 (`>`) | EN **13/60 (21.7%)**, KO **15/60 (25.0%)** | **PASS** (무작위 기대치 25% 충족) |
| 뚜렷한 최장 정답 (`>= 1.15×`) | EN **0/60**, KO **0/60** | **우수** |
| 동률 포함 최장 정답 (`>=`, 전 60문항) | EN **22/60 (36.7%)**, KO **27/60 (45.0%)** | **주의 관찰** — 평균 길이 비율(정답/오답 평균) EN `1.072`, KO `1.106`; 최단 정답은 EN/KO 각 `7/60 (11.7%)`. 정답이 미세하게 긴 경향이 남아 있어 2차 배치에서는 오답 설명력을 5~10% 더 보강 권장 |
| 절대/한정 단서어 (`only`/`always`/`항상`) | 정답 **2건** vs 오답 **17건** (`PQ-D5-002`, `PQ-D5-005`, `PQ-D5-010`, `PQ-D7-002`, `PQ-D7-003` 등) | **경미 개선 권장** — `only`/`always`가 오답에 8.5배 집중되어 요령 풀이(test-wiseness) 단서가 될 수 있음 |

### 2-3. 한영 번역 품질 및 용어 일관성
- **강점**: 9개 레슨·60개 문항·**240개 개별 선택지 해설(`options[].explanationKo`)** 모두 빈 필드 **0건**. Associate 표준 용어(`오피니언`, `타임 샘플`, `배리언트`, `릴레이션십`, `어트리뷰트`) 일관 적용, 금지 오역(`의견`) **0건**.
- **경미 보완 권고 2건**:
  1. **영국식 철자 혼용 (Low — 3문항)**: `PQ-D8-003`, `PQ-D8-011`, `PQ-D6-001`에서 `colour`/`colours` 6회 사용. OpenUSD API(`displayColor`, `diffuseColor`) 및 NVIDIA 공식 시험 표기는 미국식 **`color`/`colors`**이므로 통일 권장.
  2. **한국어 과축약 번역 (Low — 3개 선택지)**: `PQ-D1-001` C(`KO/EN 비율 0.29`), `PQ-D5-018` B(`0.34`: 영문 *"The string cannot be parsed, so 0.0 is stored..."* → 한국어 *"문자열이 0.0으로 변환되어 저장된다"*로 "파싱 실패" 원인 생략), `PQ-D5-028` C(`0.35`). 2차 수정 시 원인 절 보강 권장.

### 2-4. 난이도 적절성 및 공식 시험 범위 정합성
- **공식 시험(`NCP-OUSD` Study Guide 1.1.0) 대조**: 8개 영역(가중치 `23/10/6/15/13/11/14/8 = 100%`) 및 55개 과제(`P1.1`~`P8.4`) 1:1 일치 확인.
- **1차 배치 범위**: 13/55 과제(24%), 특히 **PD5 Data Modeling(6/6 과제, 35문항)**과 **PD8 Visualization(4/4 과제, 16문항)** 두 영역을 완결적으로 구성(그 외 PD1 3 · PD6 3 · PD7 3).
- **난이도·형식 분포**: `Beginner 7 (11.7%) · Intermediate 38 (63.3%) · Advanced 15 (25.0%)` / `code-analysis 27 (45%) · scenario 27 (45%) · concept 6 (10%)`. Associate(개념 중심)와 명확히 차별화된 **실무 개발자(Professional) 수준**에 부합.

### 2-5. 코드 실행 검증 재현 (`NOT_VERIFIED` 구분)
- **정적 검증 (PASS)**:
  - 레슨 코드 예제 **18개 (`PCX-M01-01-a`~`PCX-M02-05-b`)** + 독립 예제 **12개 (`examples/ex01~12.py`)** + 실습 프로젝트 **4개 (`labs/lab01~04/*.py`, 9개 파일)** 총 **39개 Python 코드** `ast.parse()` 구문 오류 **0건**.
  - 작성자 기록 로그 검증: `content/verification-log.json` (`usd-core 0.26.11`, Python `3.13.18`) — 코드 예제 **18/18 pass**, `code-verified` 문항 **47/47 pass**; `examples/verification-log.json` — **12/12 verified**; `labs/verification-log.json` — **4/4 verified**.
- **런타임 재실행 (`NOT_VERIFIED`)**:
  - 로컬 QA 환경(macOS Python 3.9)에 `usd-core` (`pxr`) 패키지가 설치되어 있지 않아 `validate_content.py --run`, `run_examples.py`, `run_labs.py`의 실제 실행 재현은 **`NOT_VERIFIED`**입니다.
  - **권장 조치**: GitHub Actions에 Python 3.11+ & `pip install usd-core` 기반의 별도 CI 검증 잡을 추가하여 PR 병합 시 18개 레슨 예제 + 47개 `code-verified` 문항 + 12개 예제 + 4개 실습 테스트를 자동 재현 검증할 것을 강력 권장합니다.
- **보조 도구 실행 참고**: `tools/check_design.py`는 현재 `origin/feature/openusd-content` 브랜치를 하드코딩하여 참조하므로, 향후 `origin/main` 또는 `--assoc-dir` 기본값을 참조하도록 개선 권장.

---

## 3. 다중 과정 플랫폼 통합 전 필수 확인 사항 (Technical Lead 전달용)

배포된 Associate(`origin/main`)와 Professional(`783eb6a`)의 JSON 스키마를 직접 대조한 결과, 다음 차이점이 확인되었습니다. GPT가 다중 교육 과정 플랫폼을 개발할 때 반드시 어댑터 또는 공용 스키마로 흡수해야 합니다.

| 구분 | Associate (`origin/main`) | Professional (`783eb6a`) | 플랫폼 대응 필요 사항 |
|---|---|---|---|
| **레슨 분류 키** | `domainId`, `objectiveIds` | `moduleId`, `taskIds`, `associateLessonIds`, `labIds` | 로드맵/분석 화면이 `domainId` 부재 시 `moduleId` 또는 `taskIds`에서 영역을 파생하도록 처리 |
| **문항 분류 키** | `objectiveId` | `taskId`, `secondaryTaskIds`, `format` | 영역·목표별 학습 분석 시 `objectiveId \|\| taskId` 공용 참조 |
| **문항 코드 블록** | 없음 | **`code` 필드 (27개 코드 분석 문항)** | 현재 `index.html` 문제 화면은 `q.code`를 렌더링하지 않음 → `<pre><code>` 렌더링 및 HTML 이스케이프 필수 추가 |
| **ID 독립성** | `L-D*`, `Q-D*` | `PL-M*`, `PQ-D*` | 충돌 **0건** 확인 완료 (`localStorage` 진도 키도 과정별 네임스페이스 분리 권장) |
