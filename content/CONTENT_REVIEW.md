# OpenUSD 콘텐츠 품질 검증 보고서 (2차 검수)

- 대상: `content/` 콘텐츠 팩 (NCA-OFW 대비 자체 제작 문항)
- 검수일: 2026-12-10
- 기준선: PR #2의 1차 제출본(커밋 `5ecbe3c`, Technical Lead 데이터 검사 통과본)
- 작성: 교육팀(Claude, Education Engineer)
- 이 문서는 자체 검수 기록입니다. 시험 합격을 보장하지 않으며, NVIDIA 공식 교육 서비스가 아닙니다.

## 1. 요약

| 항목 | 결과 |
|---|---|
| 검토한 문항 수 | **200개 전체** (D1 54 / D2 52 / D3 48 / D4 46) |
| 변경된 문항 수 | **20개** (내용 수정 11개, 난이도만 조정 9개) |
| 한국어 해설 표기만 수정 | 35개 (용어 통일: '의견'→'오피니언' 등. 영문·정답·난이도 변경 없음) |
| 문항·선택지·레슨 ID 변경 | 없음 (200문항 ID, 선택지 A–D ID, 30개 레슨 ID 모두 유지) |
| 정답 문자 분포 | A 50 / B 51 / C 50 / D 49 |
| 난이도 분포 | Beginner 68 / Intermediate 97 / Advanced 35 |
| 검증 상태 | 코드 실행 검증 49 / 공식 문서 검증 85 / 스터디 가이드 과제 기준 판단 문항 66 |
| 한국어 번역 완료율 | 문제 200/200 (100%), 선택지 800/800 (100%), 레슨 한국어 보강 30/30 (100%) |
| 자동 검증 | `validate_content.py` OK, `run_code_examples.py` 61개 0 실패, `verify_usd_behaviors.py` 39/39 통과 |

## 2. 변경 문항 목록

| 문항 ID | 변경 유형 | 난이도 |
|---|---|---|
| Q-D1-007 | 난이도 조정 | Advanced → Intermediate |
| Q-D1-015 | 난이도 조정 | Advanced → Intermediate |
| Q-D1-037 | 난이도 조정 | Advanced → Intermediate |
| Q-D1-042 | 문항 독립성 | Intermediate |
| Q-D1-046 | 난이도 조정 | Advanced → Intermediate |
| Q-D1-048 | 의미 중복 제거 | Beginner |
| Q-D1-054 | 난이도 조정 | Advanced → Intermediate |
| Q-D2-024 | 의미 중복 제거 | Beginner → Intermediate |
| Q-D2-028 | 의미 중복 제거 | Intermediate |
| Q-D3-028 | 모호성 해소 | Intermediate |
| Q-D3-031 | 오답 품질 | Beginner |
| Q-D3-037 | 오답 품질 | Beginner |
| Q-D3-040 | 의미 중복 제거 | Intermediate |
| Q-D4-006 | 난이도 조정 | Advanced → Intermediate |
| Q-D4-009 | 근거 불충분 표현 수정 | Beginner |
| Q-D4-012 | 공식 문서 용어 정렬 | Advanced |
| Q-D4-021 | 난이도 조정 | Intermediate → Advanced |
| Q-D4-041 | 난이도 조정 | Advanced → Intermediate |
| Q-D4-045 | 사실 표현 정밀화 | Intermediate |
| Q-D4-046 | 난이도 조정 | Advanced → Intermediate |

## 3. 변경 상세 (수정 전 / 수정 후 / 사유)

영문 원문 기준입니다. 정답은 ✅로 표시했습니다. 선택지 순서는 앱에서 표시되는 A–D 순서입니다.

### Q-D1-042 — 문항 독립성

**사유:** 'Same attribute ...'로 시작해 앞 문항(Q-D1-041)을 읽어야만 풀 수 있었음. 앱이 문항을 섞어 출제하므로 조건을 문항 안에 모두 적어 독립 문항으로 수정. 정답(0.04) 불변, 코드로 재현.

**수정 전**

> Same attribute (samples {0: 0.0, 24: 0.08}, double type, default stage settings). What does attr.Get(12) return?
>
> - A. None
> - B. 0.08
> - C. 0.0
> - D. 0.04 ✅

**수정 후**

> A double attribute has time samples {0: 0.0, 24: 0.08}, no default value, and the stage uses its default interpolation settings. What does attr.Get(12) return?
>
> - A. None
> - B. 0.08
> - C. 0.0
> - D. 0.04 ✅

### Q-D1-048 — 의미 중복 제거

**사유:** '메타데이터를 타임 샘플링할 수 있나?'가 Q-D1-054와 같은 개념을 묻는 의미 중복. 같은 과제(1.7) 안에서 다루지 않던 startTimeCode/endTimeCode(스테이지 메타데이터, 재생 범위)로 교체.

**수정 전**

> Can metadata be time-sampled?
>
> - A. Only customData can be time-sampled
> - B. Yes, any metadata field can have time samples
> - C. No; values that change over time belong in time-sampled attributes ✅
> - D. Only in .usdc files

**수정 후**

> Which pair of layer metadata fields describes the intended playback range of a layer's time samples?
>
> - A. defaultPrim and kind
> - B. upAxis and metersPerUnit
> - C. startTimeCode and endTimeCode ✅
> - D. customData and assetInfo

### Q-D2-024 — 의미 중복 제거

**사유:** '프림 경로가 없으면 defaultPrim 사용'이 Q-D1-051과 중복. 'defaultPrim도 없을 때 레퍼런스가 해석되지 않는다(composition error)'로 바꿔 한 단계 더 나아간 개념을 묻도록 수정. usd-core 26.11로 'Unresolved reference prim path' 경고와 빈 프림을 재현. 난이도 Beginner→Intermediate.

**수정 전**

> If a reference does not specify a prim path, which prim in the target layer is used?
>
> - A. The first prim alphabetically
> - B. All root prims at once
> - C. The last prim defined in the file
> - D. The layer's defaultPrim ✅

**수정 후**

> A prim references robot.usda without a prim path, but robot.usda authors no defaultPrim. What happens?
>
> - A. The first root prim in robot.usda is used automatically
> - B. All root prims of robot.usda are composed under the prim
> - C. The stage refuses to open
> - D. The reference cannot be resolved: a composition error is reported and nothing from robot.usda is composed under the prim ✅

### Q-D2-028 — 의미 중복 제거

**사유:** LoadNone 후 /Conveyor/Belt 상태를 묻는 시나리오가 코드 문항 Q-D2-031과 중복. 'LoadNone 이후 특정 페이로드만 불러오는 호출 = stage.Load(path)'로 교체(코드 확인).

**수정 전**

> What is the result of opening a stage with LoadNone where /Conveyor has a payload containing /Conveyor/Belt?
>
> - A. Neither /Conveyor nor /Conveyor/Belt exists
> - B. /Conveyor exists, but /Conveyor/Belt is not populated until /Conveyor is loaded ✅
> - C. The stage fails to open
> - D. Both exist, but Belt has no attributes

**수정 후**

> A stage was opened with Usd.Stage.LoadNone. Which call loads only the payload of /Cell/Robot_07 (and its descendants)?
>
> - A. stage.Reload()
> - B. stage.Load("/Cell/Robot_07") ✅
> - C. stage.Flatten()
> - D. Usd.Stage.Open(path, Usd.Stage.LoadAll)

### Q-D3-028 — 모호성 해소

**사유:** 'custom 키워드'의 의미를 추상적으로 물어 해석이 갈릴 수 있었음. CreateAttribute를 기본 인자로 호출했을 때 USDA에 기록되는 결과를 묻는 구체 시나리오로 변경. 정답 'custom float sss:maxPayloadKg = 5'는 ExportToString으로 확인. 오답도 실제로 헷갈리는 형태(customData에 기록, 저장되지 않음, custom 키워드 없이 기록)로 교체.

**수정 전**

> How does a custom property appear in USDA when it is not defined by any schema?
>
> - A. It is marked with the custom keyword, e.g. custom float sss:maxPayloadKg = 5 ✅
> - B. It must be stored as metadata
> - C. It is written only in the session layer
> - D. It is wrapped in a variant set

**수정 후**

> A script calls prim.CreateAttribute("sss:maxPayloadKg", Sdf.ValueTypeNames.Float) with default arguments for a property no schema defines, sets 5.0, and exports the layer to USDA. How is the property written?
>
> - A. As custom float sss:maxPayloadKg = 5 ✅
> - B. As a customData entry: customData = { float sss:maxPayloadKg = 5 }
> - C. It is not written, because only schema-defined properties are saved
> - D. As float sss:maxPayloadKg = 5, with no custom keyword

### Q-D3-031 — 오답 품질

**사유:** 오답(회의 횟수, 로고 색, 모니터 브랜드)이 너무 쉬워 변별력이 없었음. 파일과 관련 있어 보이지만 의존성이 아닌 오답(작성자가 쓴 텍스트 편집기, 레이어별 프림 개수, 파일의 OS 생성일)으로 교체. 정답 불변.

**수정 전**

> Which item is a dependency that a handoff should list besides layers?
>
> - A. Textures and other referenced asset files ✅
> - B. The number of meetings held
> - C. The color of the project logo
> - D. The reviewer's monitor brand

**수정 후**

> Which item is a dependency that a handoff should list besides layers?
>
> - A. Textures and other referenced asset files ✅
> - B. The text editor the author used
> - C. The number of prims in each layer
> - D. The operating-system creation date of each layer file

### Q-D3-037 — 오답 품질

**사유:** 오답(사무실 위치, 이메일 클라이언트 등)이 명백히 무관해 변별력이 없었음. 에셋과 관련 있어 보이지만 계약 대상이 아닌 항목(개인 뷰포트 색 테마, 내보낸 시각, 작업 PC 호스트명)으로 교체. 정답 불변.

**수정 전**

> Which item belongs in an asset guideline (contract)?
>
> - A. Required units and up axis ✅
> - B. The office location
> - C. The email client used
> - D. The artist's favorite renderer

**수정 후**

> Which item belongs in an asset guideline (contract)?
>
> - A. Required units and up axis ✅
> - B. The modeler's personal viewport color theme
> - C. The time of day the asset was exported
> - D. The hostname of the workstation that exported the asset

### Q-D3-040 — 의미 중복 제거

**사유:** defaultPrim 문항이 D1·D2 문항과 중복. 같은 과제(3.7 에셋 가이드라인)에 맞게 '리프 모델 = kind "component"'를 묻도록 교체. Kind 레지스트리로 확인.

**수정 전**

> A guideline requires that every asset layer declare its root prim for referencing. Which metadata enforces this?
>
> - A. doc
> - B. startTimeCode
> - C. hidden
> - D. defaultPrim ✅

**수정 후**

> An asset guideline requires each delivered robot's root prim to be marked as a leaf model in the model hierarchy. Which authored metadata satisfies this?
>
> - A. instanceable = true
> - B. kind = "assembly"
> - C. active = false
> - D. kind = "component" ✅

### Q-D4-009 — 근거 불충분 표현 수정

**사유:** 'usdview에서 기본(default)으로 사용' 표현은 확인한 공식 문서에 명시되어 있지 않음. 'OpenUSD에 포함되어 usdview가 사용하는 실시간 렌더 델리게이트'로 바꾸고 정답 표기를 'Storm (HdStorm)'으로 명확히 함. 오답은 유지.

**수정 전**

> Which render delegate ships with OpenUSD and is used by default in usdview for real-time viewing?
>
> - A. Crate
> - B. UsdPhysics
> - C. UsdLux
> - D. Storm ✅

**수정 후**

> Which real-time render delegate ships with OpenUSD and is used by usdview?
>
> - A. Crate
> - B. UsdPhysics
> - C. UsdLux
> - D. Storm (HdStorm) ✅

### Q-D4-012 — 공식 문서 용어 정렬

**사유:** 정답의 'UsdImaging/scene index' 표현을 NVIDIA Learn OpenUSD Hydra 페이지의 구성 요소 명칭(scene delegate(UsdImaging) → render index → render delegate)에 맞춤.

**수정 전**

> Which description of the data flow in Hydra-based viewing is most accurate?
>
> - A. USD stage → render delegate directly, bypassing Hydra
> - B. USD stage → scene-facing integration (UsdImaging/scene index) → Hydra → render delegate ✅
> - C. Hydra → sublayers → payloads → renderer
> - D. Render delegate → Hydra → USD stage, which then composes the layers

**수정 후**

> Which description of the data flow in Hydra-based viewing is most accurate?
>
> - A. USD stage → render delegate directly, bypassing Hydra
> - B. USD stage → scene delegate (e.g. UsdImaging) → Hydra render index → render delegate ✅
> - C. Hydra → sublayers → payloads → renderer
> - D. Render delegate → Hydra → USD stage, which then composes the layers

### Q-D4-045 — 사실 표현 정밀화

**사유:** 'AOUSD가 어느 조직 아래에서 운영되는가'를 Linux Foundation 보도자료 표현대로 'JDF가 호스팅하도록 선택됨(chosen to host)'으로 수정하고 정답에 약어(JDF)를 병기. 오답은 유지.

**수정 전**

> Under which organization does AOUSD operate?
>
> - A. NVIDIA's internal legal department
> - B. The Joint Development Foundation, part of the Linux Foundation family ✅
> - C. The Academy of Motion Picture Arts and Sciences
> - D. ISO directly, as a sub-committee

**수정 후**

> Which organization was chosen to host the Alliance for OpenUSD project?
>
> - A. NVIDIA's internal legal department
> - B. The Joint Development Foundation (JDF), part of the Linux Foundation family ✅
> - C. The Academy of Motion Picture Arts and Sciences
> - D. ISO directly, as a sub-committee

### 난이도만 조정한 문항

| 문항 ID | 수정 전 → 수정 후 | 사유 |
|---|---|---|
| Q-D1-007 | Advanced → Intermediate | '파일 수 = 객체 수' 오개념을 바로잡는 단일 개념(레이어 vs 프림) 적용 문제로, 다단계 추론이 필요한 Advanced 기준에 못 미쳐 Intermediate로 조정. |
| Q-D1-015 | Advanced → Intermediate | 조인트를 별도 프림 + body0/body1 릴레이션십으로 모델링한다는 한 가지 규칙의 적용 문제로 Intermediate가 적절. |
| Q-D1-037 | Advanced → Intermediate | 타입(IsA) 스키마와 API 스키마의 구분을 묻는 단일 개념 문제로 Intermediate로 조정. |
| Q-D1-046 | Advanced → Intermediate | 타임 샘플은 기록된 값일 뿐 물리 재시뮬레이션이 아니라는 한 가지 개념의 적용 문제로 Intermediate로 조정. |
| Q-D1-054 | Advanced → Intermediate | 시간에 따라 변하는 값은 메타데이터가 아닌 타임 샘플 어트리뷰트에 둔다는 단일 규칙 적용 문제로, Advanced 기준(다단계 추론·코드 예측)에 맞지 않아 Intermediate로 조정. |
| Q-D4-006 | Advanced → Intermediate | 기대치 관리 판단 문제로 Intermediate가 적절. |
| Q-D4-021 | Intermediate → Advanced | FlattenLayerStack과 Stage.Flatten의 차이(배리언트 보존 여부)를 구분해야 하는 다단계 문제로 Advanced로 상향. 동작은 코드로 확인. |
| Q-D4-041 | Advanced → Intermediate | 증거와 주장의 불일치를 찾는 기본 판단 문제로 Intermediate로 조정. |
| Q-D4-046 | Advanced → Intermediate | 회원사 ≠ 호환성 보장이라는 단일 판단 문제로 Intermediate로 조정. |

난이도 기준: **Beginner** = 용어·정의 확인, **Intermediate** = 한 가지 개념을 상황에 적용, **Advanced** = 여러 규칙을 함께 추론하거나 코드 결과를 예측.

### 레슨 변경

- **L-D4-02 (Hydra)**: 영문 요약·핵심 포인트·용어·다이어그램을 NVIDIA Hydra 페이지의 구성 요소 명칭(scene delegate(UsdImaging), render index, render delegate)과 HdStorm(usdview가 사용하는 실시간 델리게이트), 예제 델리게이트(HdTiny, HdEmbree)에 맞춤.
- **30개 레슨 전체**: `summaryKo`(한국어 핵심 요약), `confusingTermsKo`(혼동 용어 비교), `examPhrasesKo`(시험 영어 표현과 뜻) 추가. 8개 레슨(L-D1-05, L-D2-01, L-D2-03, L-D3-01, L-D3-02, L-D4-02, L-D4-07, L-D4-08)의 `commonMistakesKo`에 초보자 오개념 보강.
- **번역 용어 통일**: 한국어 텍스트 전체에서 '의견' → '오피니언(Opinion)', '시간 샘플' → '타임 샘플', '하위 레이어' → '다운스트림 레이어'로 통일(영문·정답·ID 변경 없음). 용어집의 `avoidKo` 표기는 검증 스크립트가 오류로 잡습니다.

## 4. 검증 방법과 공식 출처

### 4.1 검증 절차 (200문항 전체에 적용)

1. **정답 정확성**: 문항의 `sourceIds`가 가리키는 공식 문서와 대조. 동작을 실행으로 확인할 수 있는 문항은 usd-core로 재현.
2. **복수 정답 가능성**: 오답 각각이 어떤 조건에서도 정답이 될 수 없는지 확인. 'most accurate/best' 형태는 나머지 선택지가 명확히 틀리거나 부분적인지 확인.
3. **오답의 명확성·변별력**: 너무 쉬운 오답(무관한 항목)은 그럴듯한 오개념으로 교체.
4. **문장 모호성**: 앞 문항 의존, 해석이 갈리는 표현, 문서에 없는 단정('default' 등) 제거.
5. **의미 중복**: `validate_content.py`의 유사도 검사(0.90)에 더해 같은 개념을 다른 문장으로 묻는 문항을 수작업 대조.
6. **난이도 적합성**: 위 3단계 기준으로 재분류.
7. **레슨 연결성**: 각 문항의 `lessonIds`/`objectiveId`가 해당 레슨의 과제와 일치하는지, 레슨 `questionIds`와 양방향 일치하는지 확인(자동 검사).

### 4.2 문항별 검증 기록 (`questions[].review`)

모든 문항에 `review` 필드를 추가했습니다.

| status | 의미 | 문항 수 |
|---|---|---|
| `code-verified` | usd-core 26.11에서 정답이 의존하는 동작을 실행으로 재현 (`tools/verify_usd_behaviors.py`) | 49 |
| `doc-verified` | 공식 문서(NVIDIA Learn OpenUSD, openusd.org API 문서, Linux Foundation 보도자료)와 대조 | 85 |
| `guide-aligned` | 워크플로·이해관계자 판단형 시나리오. 정답은 스터디 가이드 과제 설명과 해당 학습 모듈 원칙에 따른 '가장 적절한 선택' | 66 |

`methods` 값: `usd-core-26.11-execution`, `code-snippet-parse`, `official-docs`, `press-release`, `study-guide-task`. 확인 범위에 한계가 있는 문항은 `noteKo`에 적었습니다(5장 참고).

### 4.3 주요 공식 출처

- NVIDIA 자격증 페이지: https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/
- NCA-OFW 스터디 가이드(웹, PDF v0.4): https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html
- NVIDIA Learn OpenUSD 학습 모듈·용어집: https://docs.nvidia.com/learn-openusd/latest/index.html
- Hydra: https://docs.nvidia.com/learn-openusd/latest/beyond-basics/hydra.html
- LIVERPS: https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/strength-ordering/what-is-liverps.html
- OpenUSD API 문서(UsdStage, UsdAttribute, Scenegraph Instancing, Linear Units 등): https://openusd.org/release/api/
- AOUSD 발표(Linux Foundation): https://www.linuxfoundation.org/press/announcing-alliance-for-open-usd-aousd
- 전체 49개 출처는 `content/sources.json` 참고.

## 5. 코드 실행 결과

실행 환경: Python 3, `usd-core` 26.11 (PyPI, `pip install usd-core`).

| 스크립트 | 내용 | 결과 |
|---|---|---|
| `tools/run_code_examples.py` | 레슨 예제 53개 + 코드 문항 8개 = 61개. Python 38개 실행, USDA 17개 파싱. shell 4개·text 2개는 문서용으로 실행 제외 | **0 실패** |
| `tools/verify_usd_behaviors.py` | 정답이 의존하는 USD 동작 39가지를 재현, 49개 문항에 매핑 | **39/39 통과** |
| `tools/validate_content.py` | ID·참조·정답 정합성, 목표 문항 수, 중복, 금지 표현, 한국어 누락, 코드 토큰 보존, 핵심 용어 병기, 용어집, 표기 통일, review 필드 | **OK** |

이번 검수에서 새로 코드로 확인한 대표 동작:

- 리로케이트(relocates)가 레퍼런스된 자식 프림을 새 경로로 옮기고, 컴포지션 쿼리에서 Reference보다 강하게 나열됨 (Q-D2-008)
- defaultPrim이 없는 레이어를 프림 경로 없이 레퍼런스하면 해석되지 않음 (Q-D2-024)
- LoadNone 후 `stage.Load(path)`로 특정 페이로드만 로드 (Q-D2-028)
- `CreateAttribute` 기본값이 `custom` 어트리뷰트를 만듦 (Q-D3-028)
- kind "component"는 model, "assembly"는 group 계열 (Q-D3-040)
- `UsdUtils.ComputeAllDependencies`가 레퍼런스된 레이어를 수집 (Q-D3-023)
- 단위(metersPerUnit)가 다른 에셋을 레퍼런스해도 자동 변환되지 않음 (Q-D4-029)
- `UsdUtils.FlattenLayerStack`은 배리언트 세트를 보존, `Stage.Flatten`은 선택된 배리언트만 굽기 (Q-D4-021, Q-D2-044)

## 6. 한국어 번역

- 문제(`stemKo`) 200/200, 선택지(`options[].textKo`) 800/800 작성. 영문 `stem`·`options[].text`는 삭제·변경하지 않음.
- 선택지 중 128개는 코드·식별자만으로 이루어져 있어(예: `kind = "component"`, `Usd.Stage.Flatten`) 원문 그대로 유지했습니다. 번역하면 정답 판단이 바뀔 수 있기 때문입니다.
- 핵심 시험 용어는 '한국어(English)'로 병기했습니다. 예: 스테이지(Stage), 레이어(Layer), 프림(Prim), 컴포지션(Composition), 페이로드(Payload), 배리언트 세트(Variant Set).
- 번역은 원문의 정보량을 그대로 따랐고, 원문에 없는 설명이나 정답 힌트를 덧붙이지 않았습니다.
- 용어집 `content/glossary.json`: 112개 용어, 표준 한국어 표기(`ko`, `displayKo`), 정의, 피해야 할 표기(`avoidKo`), 연결 레슨·출처.
- 검증 스크립트가 확인하는 항목: 한국어 누락, 한글이 없는 번역(코드 선택지 제외), 코드 토큰(경로·API 이름·파일명) 보존, 영문 문제의 핵심 용어가 한국어 문제에 영어 또는 표준 표기로 들어 있는지, `avoidKo` 표기 사용 여부.

## 7. 미확인 항목과 한계

| 항목 | 관련 문항 | 상태 |
|---|---|---|
| 명령줄 도구(usdchecker, usdview, usdcat, usdzip 등)의 실제 실행 | Q-D3-038, Q-D3-039, Q-D4-009, 레슨 L-D1-03·L-D3-07 shell 예제 | PyPI `usd-core`에 명령줄 도구가 포함되지 않아 실행하지 못함. 공식 문서 기준으로만 확인 |
| 리로케이트와 배리언트의 상대 강도(LIVERPS에서 V와 R 사이) | Q-D2-008 | 레퍼런스보다 강하다는 점은 코드로 확인. 배리언트보다 약하다는 점은 문서 기준 |
| AOUSD 설립사·호스팅 조직 | Q-D4-043~045 | Linux Foundation 보도자료 기준. 이후 회원 변동은 반영하지 않음 |
| 워크플로·이해관계자 판단형 문항 | `guide-aligned` 66개 (주로 D3·D4) | 실행으로 검증할 수 없는 '가장 적절한 선택' 문항. 스터디 가이드 과제 설명과 학습 모듈 원칙에 맞췄지만, 실제 시험 채점 기준과 같다는 보장은 없음 |
| 스터디 가이드 버전 | 전체 | 과제 1.1–4.8은 스터디 가이드 v0.4(provisional) 기준. 가이드 개정 시 재검토 필요 |
| 실제 시험 문항과의 관계 | 전체 | 모든 문항은 자체 제작 예상 문제이며 실제 시험 문항이 아님 |
| **정답 선택지 길이 편향** | 전체 | 영문 기준 200문항 중 148개(74%)에서 정답이 가장 긴 선택지(정답 평균 67자, 오답 평균 33자). 내용은 정확하지만 '가장 긴 보기 고르기'로 맞힐 수 있어 학습 효과를 떨어뜨림. 이번 검수 범위(정확성·번역)에서는 수정하지 않았고, 오답을 정답과 비슷한 길이·구체성으로 다시 쓰는 후속 작업을 권장 |
| 공식 문서 접근 방식 | 전체 | 샌드박스에서 docs.nvidia.com·openusd.org에 직접 접속이 막혀 있어 웹 조회 도구로 내용을 확인함 |

## 8. 재현 방법

```bash
pip install usd-core
python3 content/tools/validate_content.py
python3 content/tools/run_code_examples.py
python3 content/tools/verify_usd_behaviors.py
```
