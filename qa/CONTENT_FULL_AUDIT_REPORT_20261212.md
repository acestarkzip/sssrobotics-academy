# S급로봇연구소 아카데미 — 교육 콘텐츠 전수 검수 최종 보고서

- **검수 일시**: 2026-12-12 08:08 KST
- **담당**: Antigravity (QA & Technical Content Auditor)
- **검수 브랜치**: `qa/content-full-audit-20261212` (`origin/main` `0e95f54` 분기 — Claude의 `feature/associate-content-improvement`, `feature/associate-content-phase4`와 충돌 방지, `index.html`·`pwa.js`·`sw.js`·프런트엔드 디자인 일체 미수정)
- **검수 원칙**: 샘플 검수 없이 **전체 교육 콘텐츠 100% 전수 검수** 수행. NVIDIA 공식 Learn OpenUSD / NCA-OFW Study Guide 및 Pixar OpenUSD 공식 문서를 최우선 근거로 사용하며, 모든 문제는 독립 제작 예상 문제 원칙 유지. 기존 문항·레슨 ID 및 학습 기록 100% 호환 유지.

---

## 1. 전체 검수 대상 및 완료 현황 (100% 전수 검수)

| 콘텐츠 범주 | 파일 경로 | 전체 대상 | 실제 검수 완료 | 검수율 |
|---|---|---:|---:|---:|
| v2 연습 문제 (D1~D4) | `content/associate-v2/questions.json` | 200문항 (800선택지) | **200문항** | **100%** |
| v2 전용 실전 모의고사 (M1·M2) | `content/associate-v2/questions.mock.json`, `mock-sets.json` | 110문항 (2세트) | **110문항** | **100%** |
| v2 상세 레슨 (D1~D4) | `content/associate-v2/lessons.json` | 30레슨 (57 Python/USDA/Shell 예제 포함) | **30레슨** | **100%** |
| v2 개념 도식 (SVG) | `content/associate-v2/diagrams/*.svg` | 3종 | **3종** | **100%** |
| 핵심 용어 사전 | `content/glossary.json` | 112용어 | **112용어** | **100%** |
| 학습 자료실 가이드 | `resources/openusd/01~05*.md` | 5문서 | **5문서** | **100%** |
| 공식 출처 레지스트리 | `content/sources.json` | 49출처 | **49출처** | **100%** |
| 레거시 v1 콘텐츠 (호환성 점검) | `content/questions.json`, `content/lessons.json`, `data.js` | 200문항 · 30레슨 · 12기초카드 | **242항목** | **100%** |
| **합계** | — | **751개 항목** | **751개 항목** | **100%** |

### 구조·통계 정합성 확인 (v2 310문항 기준)
- **정답 데이터 일치**: 310/310 문항 모두 `answer`와 유일한 `options[].correct === true` 및 `[정답]`/`[오답]` 라벨 100% 일치 (정답 없음·복수 정답 결함 **0건**).
- **선택지 정답 위치 분포**: `A: 78 · B: 76 · C: 80 · D: 76` (균등 분포).
- **영역·난이도 분포**: `D1: 84 · D2: 80 · D3: 74 · D4: 72` / `Beginner: 102 · Intermediate: 151 · Advanced: 57`. M1/M2 각 55문항(`D1 15 · D2 14 · D3 13 · D4 13`, `초급 17 · 중급 27 · 고급 11`), 중복 문항 ID **0건**.
- **Python 코드 문법 검사 (`ast.parse`)**: 질문·레슨·실습 가이드 전체 **57/57 Python 블록 구문 오류 0건**.
- **독립 제작 원칙 준수**: 5개 가이드 및 문제은행 전체에서 실제 시험 문항 유출·공식 보증 표기 **0건** 확인.

---

## 2. 발견 오류 요약 (심각도별 집계)

| 심각도 | 발견 건수 | 본 브랜치 수정 완료 | 검토 대상 / 별도 조치 |
|---|---:|---:|---:|
| **Critical** | **0** *(단, 프런트엔드 플랫폼 결함 `STAB-001` 별도 명시)* | 0 | *(프런트엔드 `index.html` 미수정 원칙)* |
| **High** | **6** | **6** | 0 |
| **Medium** | **27** | **26** | 1 (`Q-D2-002`/`019` 시나리오 차별화) |
| **Low** | **29** | **20** | 9 (레거시 `data.js`/v1, `sources.json`, 순서·선택 폴리시) |
| **합계** | **62** | **52** | **10** |

---

## 3. 오류 수정 전후 상세 내역

### 3.1 High 심각도 (6건 발견 · 6건 수정 완료)

| ID / 파일 | 위치 | 수정 전 | 수정 후 | 근거 |
|---|---|---|---|---|
| `Q-D1-011` (`questions.json`) | `code.source` vs Option A | 코드에 `string label = "/Looks/Steel"` 작성, Option A는 `string materialPath = "/Looks/Steel"` 인용(불일치) | `code.source`를 `string materialPath = "/Looks/Steel"`로 일치 | 코드·선택지 일치성 |
| `QM-01-018` · `QM-01-025` (`questions.mock.json`) | M1 동일 시험 내 문항 간 단서 노출 | 두 문항 모두 `Robot_03`의 `color` 배리언트(`red→blue`)를 사용해 `QM-01-018` 지문이 `QM-01-025` 정답을 직접 노출 | `QM-01-018` 지문에 `"color" variant set` 명시, `QM-01-025` 시나리오를 `Arm_05`·`gripper` 배리언트(`twoFinger→suction`)로 완전 차별화 (정답 D 및 핵심 개념 유지) | 평가 문항 독립성 |
| `L-D4-06` (`lessons.json`) | `confusingTermsKo[1]` | `"프로토타입은 공유 구조이므로 직접 바꾸면 모든 인스턴스에 영향을 줍니다."` (**기술적 오류**: 프로토타입 프림은 읽기 전용으로 직접 편집 불가) | `"프로토타입 프림 자체는 읽기 전용이라 직접 편집할 수 없습니다. 모든 인스턴스에 공통 변경을 반영하려면 프로토타입이 참조하는 원본 에셋(레이어)을 수정해야 합니다."` | [OpenUSD Scenegraph Instancing](https://openusd.org/release/api/_usd__page__scenegraph_instancing.html) |
| `02-study-plans.md` | 4-3절 오답 노트 예시 (`Q-D2-013`) | 레거시 v1 기준 `내 답: D · 정답: C` 표기 (현행 v2 `Q-D2-013` 정답은 **A**, 오답 함정은 **B**) | v2 기준 `내 답: B · 정답: A`로 수정 및 앱 선택지 셔플 안내 추가 | 현행 v2 `questions.json` 일치 |
| `02-study-plans.md` | 4행 및 부록 B | `"앱에 모의고사 기능이 없어도..."`, v1 경로(`content/questions.json`)만 안내 | 현행 v2 경로(`content/associate-v2/`) 및 앱 내 전용 실전 모의고사 1·2회(`M1`/`M2`, 각 55문항) 우선 안내로 현행화 | 현행 v2 `mock-sets.json` 일치 |
| `04-hands-on-guide.md` | 8·10·898·899행 | 본문·표 안에 인라인 삼중 백틱(```` ```python ````, ```` ```usda ````, ```` ```shell ````) 사용으로 GFM 및 앱 렌더러에서 HTML 깨짐 발생 | 단일 백틱 코드 스팬(`` `python` 코드 블록 ``, `` `usda` 코드 블록 ``, `` `shell` 명령 블록 ``)으로 수정 | CommonMark / `resourceMarkup()` |

### 3.2 Medium 심각도 주요 수정 (26건 수정 완료 · 1건 검토 대상)

- **연습 문제 (`content/associate-v2/questions.json`)**:
  - `Q-D1-041`: `An attribute` → `A custom attribute` (커스텀 어트리뷰트 명시 및 스키마 폴백 예외 보완 — `Q-D1-034`와의 정합성 확보).
  - `Q-D1-014`, `Q-D2-040`: 복수 주어(`relationships`, `variant selections`)에 단수 대명사 `It`을 사용해 정답 선택지만 병렬 구조가 깨지던 문제 수정 (`A relationship ...`, `A selection ...`).
  - `Q-D2-008`, `Q-D2-029`: `lessonIds`에 해설이 인용한 레슨(`L-D2-02`, `L-D2-01`) 추가 및 `Q-D2-029` `"Which USDA authors..."` → `"Which USDA snippet authors..."` + LayerStack 범위 보완.
  - `Q-D2-047`: `scope:advanced` 문항의 난이도 `Beginner` → `Intermediate` 보정.
  - `Q-D2-049`, `Q-D2-050`, `Q-D2-052`: `L-D2-07` 체크리스트 번호(6번·7번·3번/8번) 및 `다시 볼 곳` 레슨 인용 일치화.
  - `Q-D3-009`: 영어 원문에 없는 `", 담당 영업 연락처"` 제거.
  - `Q-D4-029`: 지문 `"A CAD model"`과 선택지 `"The robot"` 불일치 → `"A robot CAD model"` / `"로봇 CAD 모델"`로 통일.
- **전용 모의고사 (`content/associate-v2/questions.mock.json`)**:
  - `QM-01-042` (**정답 선택지 C 번역 왜곡 수정**): `"Decline; payloads control loading, not shader compile time"` → 기존 `"페이로드는 로딩 제어이므로 셰이더 컴파일 시간을 겨냥한다"`(부정 누락!) → `"거절한다. 페이로드는 로딩 제어 기능이지 셰이더 컴파일 시간을 줄이는 기능이 아니다"`.
  - `QM-01-003`: `"경로 값 타입"` → `"어트리뷰트 연결"` (OpenUSD 프림 경로 리맵 대상 정확화).
  - `QM-01-005`: 부자연스러운 `"win over text layers in reviews"` → `"are stronger than text layers in composition"`.
  - `QM-01-053`: 맞춤법 오류 `"풀므로"` → `"해결하므로"`, 영문 `"both loading time and memory issues"` 보완.
  - `QM-02-011`: Option C 해설 `"time이라는 메타데이터"` → `"timeCode라는 메타데이터"` (옵션 텍스트 일치) + Option B 이중 공백 제거.
  - `QM-02-013`: 과도한 일반화 `"숫자 시간 질의는 가장 강한 타임 샘플을 씁니다"` → `"가장 강한 레이어의 값(여기서는 강한 서브레이어의 타임 샘플)을 씁니다"` (강한 레이어 기본값이 약한 레이어 타임샘플을 가리는 OpenUSD 값 해석 규칙 준수).
- **레슨 및 도식 (`content/associate-v2/lessons.json`, `diagrams/*.svg`)**:
  - `L-D1-01`: `GetLayerStack()` 주석을 루트 레이어 스택(세션+루트+서브레이어)으로 정확화 (`GetUsedLayers()`와 구분).
  - `L-D1-02`: `def Mesh "Finger"`에 `prepend apiSchemas = ["MaterialBindingAPI"]` 추가, `"변형성"` → `"가변성"`.
  - `L-D1-03`: 일반 배포용 명령 `usdzip --arkitAsset` → `usdzip --asset` 수정.
  - `L-D1-06`: `Default` 시간 질의 시 스키마 폴백 예외 명시.
  - `L-D2-02`: `summaryEn` `"for the same property"` → `"for the same attribute value"` (릴레이션십 리스트 편집과 구분).
  - `L-D1-01-layers-to-stage.svg`: `← 프림(물체)` 화살표 `y=181` 정렬 및 하단 프로퍼티 박스 폭 확장(`210 → 228`).
- **용어 사전 (`content/glossary.json`)**:
  - `G-005` (`Opinion`): `avoidKo: ["의견"]` 위반 및 이중 괄호 `"오피니언(의견)(Opinion)"` → `"오피니언(Opinion)"`.
  - `G-010` (`Variability`): `"변형성"` → `"가변성"` 및 `varying` 설명 추가.
  - `G-032` (`Reference`): `"아래로 합성"` → `"현재 프림에 합성"` + 내부 레퍼런스 포함.
  - `G-042` (`Load policy`): `UsdStage::InitialLoadSet` (`LoadAll`/`LoadNone`)과 `UsdLoadPolicy` (`LoadWithDescendants`/`LoadWithoutDescendants`) 구분.
- **학습 자료실 (`resources/openusd/*.md`)**:
  - `04-hands-on-guide.md`: 도달 불가능한 `if " " in p.GetName():` 검사를 실제 발생 가능한 버전/상태 토큰(`_v1`, `_v2`, `_final`) 검사로 교체, Windows 호환 `os.path.basename` 적용, 6-4절 `sss:*` 속성에 `custom` 키워드 보완.
  - `05-faq.md`: `L-D2-02` 소요시간 `40분 → 45분`, 전체 문항 수 `200문제 → 연습 200문제 + 실전 모의고사 110문제(총 310문제)`, 오개념 확인 문항 ID 수정(`Q-D1-019 → Q-D1-020`, `Q-D2-026 → Q-D2-025`).
  - `02-study-plans.md`: 7·14·30일 전 과정의 `L-D1-01 (40)`, `L-D2-02 (45)`, `L-D4-02 (35)` 시간 현행화.
  - `03-exam-english-guide.md`: 인용 지문 및 레슨 경로를 현행 v2에 맞게 동기화.

### 3.3 Low 심각도 주요 수정 (20건 수정 완료)
- 영문 문법/표현: `Q-D1-006` (`Python code`), `Q-D1-015` (`modeling approach`), `QM-01-010` (`GetRadiusAttr().HasAuthoredValue()`), `QM-01-012` (`48 time codes`), `QM-02-029` (명시적 reference arc), `QM-02-032` (`validation step that data must pass`), `QM-02-034` (`incl.` → `including`), `QM-01-042` (`stage.Flatten()`).
- 한국어 표현/정확성: `Q-D1-013` (`새 씬` → `새 장면`), `Q-D1-053` (`active = false` 비활성화 정확화), `Q-D3-011` (원문 외 문구 제거), `Q-D3-013` (밑줄 `_` 시작 허용), `Q-D4-003` (`14→5건으로`), `Q-D4-011` (`아무것도 하지 않는다`), `Q-D4-014` (`렌더러 및 색 설정`), `Q-D4-034` (`변환(transform)`), `L-D1-05` (`물리 API 두 개`), `L-D2-06` (`선택되는 일도`), `L-D3-02` (중복 주의사항 교체), `L-D3-05` (커스텀 프로퍼티에 릴레이션십 포함), `G-028` (`subcomponent` 비모델 구분), `G-036` (루트 vs 일반 레이어 스택), `G-039` (`avoidKo` 준수), `G-052` (C++/Python 공용), `01-exam-cram-summary.md` (`커스텀 스키마(코드리스 스키마 포함)`).
- 도식/코드 위생: `L-D2-02-strength-ladder.svg` (`P` 행 WCAG 대비 `#431407` 개선), `L-D4-02-hydra-flow.svg` (역방향 금지 화살표 추가), `L-D1-03`/`L-D2-05` 미사용 import 정리.

---

## 4. 공식 근거 URL 목록
- NVIDIA Certified Associate: OpenUSD Foundations and Workflows (NCA-OFW): https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/
- NVIDIA Learn OpenUSD Study Guide: https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html
- NVIDIA Learn OpenUSD — Value Resolution: https://docs.nvidia.com/learn-openusd/latest/beyond-basics/value-resolution.html
- NVIDIA Learn OpenUSD — LIVERPS Strength Ordering: https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/strength-ordering/what-is-liverps.html
- OpenUSD Scenegraph Instancing (Prototype read-only): https://openusd.org/release/api/_usd__page__scenegraph_instancing.html
- OpenUSD `UsdStage` (`GetLayerStack`, `GetUsedLayers`, `InitialLoadSet`, `UsdLoadPolicy`, `Traverse`): https://openusd.org/release/api/class_usd_stage.html
- OpenUSD `UsdAttribute` (`TimeSamples` vs `Default` & Schema Fallback): https://openusd.org/release/api/class_usd_attribute.html
- OpenUSD `UsdRelationship` & `MaterialBindingAPI`: https://openusd.org/release/api/class_usd_relationship.html
- OpenUSD `KindRegistry` & Model Hierarchy: https://openusd.org/release/api/kind_page_front.html
- OpenUSD `SdfPath::IsValidIdentifier` & USDZ (`usdzip --asset` vs `--arkitAsset`): https://openusd.org/release/spec_usdz.html

---

## 5. 검증 실행 결과
- `node tools/check-release.mjs`: **PASS** (v1·v2 출처·레슨·번역·100회 모의고사 샘플·전용 시험 분리 통과)
- `node tools/check-pwa.mjs` / `check-account-sync.mjs` / `check-feedback-translation.mjs`: **PASS**
- `python3 resources/openusd/tools/check_resources.py --no-run`: **PASS** (`288` 레슨 참조, `431` 문제 참조, `43` 출처 참조, 7/14/30일 계획 및 모의고사 A/B 통과)
- 전체 Python 스니펫 `ast.parse` 검증: **57/57 PASS**
- *(참고 — 본 브랜치와 무관한 기존 `origin/main` CI 이슈)*: `origin/main` `0e95f54`에서 `index.html` 설정 카드 순서가 변경되어 `tools/check-preview.mjs` 179행(`+feedbackSettings()+settingsAccountIntro()`)이 기존부터 실패 상태입니다. 본 검수 브랜치는 `index.html`을 수정하지 않았으며, `check-preview.mjs`의 콘텐츠·자료실 검증 항목(55개 링크, 23개 구분선, v2 문항·출처·레슨 정합성)은 **100% PASS**를 확인했습니다.

---

## 6. 미해결 / 검토 대상 항목 (임의 수정 보류)
1. **[Critical 플랫폼 의존성 · 프런트엔드 별도 조치 필요]** `STAB-001`: v2 문제은행의 코드 포함 11개 문항(`Q-D1-006`, `011`, `016`, `034`, `038`, `Q-D2-031`, `038`, `045`, `QM-01-009`, `013`, `QM-02-004`)의 코드 데이터는 본 검수(`Q-D1-011` 수정 포함)로 100% 정확해졌으나, 현행 `origin/main` `index.html`이 아직 `q.code`를 렌더링하지 않습니다(Technical Lead / 별도 프런트엔드 PR 반영 필요).
2. **`Q-D2-002` ↔ `Q-D2-019` 유사 시나리오 (Medium · Claude 검토 대상)**: 두 문항 모두 기술적으로 정답이나 3개 팀 서브레이어 시나리오가 유사함 → Claude의 Phase 4 작업과 충돌을 피하기 위해 임의 개작 보류.
3. **`Q-D1-025` 오답 선택지 단위 (`UsdGeomCamera` vs `UsdGeom`) (Low · 검토 대상)**: 사실 오류는 아니나 다른 선택지(`UsdShade`, `UsdLux`, `UsdPhysics`)와 단위 일치를 위해 향후 개선 권장.
4. **레거시 `content/questions.json` (v1) 및 `data.js` (Low · 호환성 유지)**: `tools/check-preview.mjs`가 불변 v1 드래프트 복원을 검증하므로 `content/questions.json`(사실 오류 0건)은 동결 유지. `data.js` 3~4번 항목의 `target connection` 표현(릴레이션십은 target path, 어트리뷰트가 connection)은 Technical Lead 검토 후 정리 권장.
5. **`content/sources.json` (Low · 메타 정리)**: `R23` 번호 공백 및 미사용 항목 2건(`SRC-CERT-PATHS`, `SRC-CHEATSHEET`), 출처 주석 범위 보완은 선택 정리 사항.
6. **`L-D2-04`/`L-D2-07` 선수 개념 순서 및 `glossary.json` `G-087~091` 동기화 (Low · 교육 설계 검토)**: 학습 순서상 `L-D2-07`(진단)을 `L-D2-05`/`L-D2-06` 뒤로 배치하는 교육 설계 개선은 Claude와 협의 후 반영 권장.
