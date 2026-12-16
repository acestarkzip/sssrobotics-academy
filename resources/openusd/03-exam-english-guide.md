# TASK 03. 시험 영어 학습 가이드

> S급로봇연구소 아카데미 자체 제작 보충 자료입니다. 아래 표현은 공식 스터디 가이드(`SRC-GUIDE`)의 학습 목표 문구, Learn OpenUSD 공식 문서, 콘텐츠 팩의 연습 문제에서 모은 것입니다. 실제 시험에 이 표현이 나온다고 단정하지 않으며 합격을 보장하지 않습니다.
> NCA-OFW 시험은 **영어로만** 제공됩니다(`SRC-EXAM`). 콘텐츠 팩의 한국어 번역(`stemKo`)은 이해를 돕는 용도이고, 최종 연습은 영어 원문(`stem`)으로 하세요.

## 1. 시험 문제에 자주 사용될 수 있는 영어 표현

### 1-1. 질문 문장 패턴

객관식 문제는 몇 가지 정해진 틀로 질문합니다. 틀을 알면 무엇을 고르라는지 바로 보입니다.

| 영어 패턴 | 뜻 | 무엇을 고르나 | 연습 문제 예 |
|---|---|---|---|
| Which statement best describes X? | X를 가장 잘 설명하는 것은? | 정의. 부분적으로 맞는 선택지가 여럿일 수 있으니 **가장 정확한** 것 | Q-D1-002 |
| Which X best supports / fits Y? | Y를 가장 잘 지원하는(맞는) X는? | 요구사항에 맞는 기능·구조 | Q-D2-019, Q-D2-020 |
| What happens when ...? / What happens to ...? | ~하면 어떻게 되나? | 동작 결과 | Q-D1-012, Q-D2-024 |
| What does this script print? | 이 스크립트는 무엇을 출력하나? | 코드 실행 결과. 코드 한 줄씩 추적 | Q-D1-016 |
| What is X? / Which value wins? | X는 얼마인가? / 어떤 값이 이기나? | 값 해석(Value Resolution) | Q-D2-010, Q-D2-013 |
| What is the recommended first step? / What should you check first? | 권장되는 첫 단계는? / 무엇을 먼저 확인해야 하나? | **순서**가 핵심. 맞는 행동이라도 첫 단계가 아니면 오답 | Q-D2-046, Q-D3-025 |
| What is the most appropriate first conclusion? | 가장 적절한 첫 결론은? | 증거가 허락하는 범위의 결론 | Q-D1-030 |
| What is the most likely cause? | 가장 가능성 높은 원인은? | 증상과 가장 직접 연결된 원인 | Q-D2-049 |
| What can you conclude? | 무엇을 결론 내릴 수 있나? | 주어진 사실만으로 **말할 수 있는 만큼만** 말하는 선택지 | Q-D1-027 |
| Why is this not ...? / Why will this not help? | 왜 이것은 ~가 아닌가? / 왜 도움이 안 되나? | 오해를 바로잡는 이유 | Q-D3-039, Q-D1-036 |
| Which change targets this bottleneck? | 이 병목을 겨냥한 변경은? | 측정된 문제와 같은 종류의 해결책 | Q-D3-044, Q-D3-046 |
| Which ... should you check? | 무엇을 확인해야 하나? | 진단 항목 | Q-D2-052 |
| According to ..., what should ...? | ~에 따르면 무엇을 해야 하나? | 제시된 원칙(문서·계획)을 그대로 적용 | Q-D4-040 |

### 1-2. 핵심 동사 (OpenUSD에서 특별한 뜻으로 쓰이는 것)

| 동사 | 일반적 뜻 | OpenUSD에서의 뜻 | 예문 |
|---|---|---|---|
| author | 저술하다 | (값·오피니언을 레이어에) **작성하다** | The value is *authored* in the session layer. |
| compose | 작곡하다 | 여러 레이어·아크를 **합성하다** | The stage *composes* opinions from all layers. |
| resolve | 해결하다 | 최종 값을 **해석(결정)하다** / 에셋 경로를 실제 위치로 **해석하다** | The attribute *resolves* to 2.0. / The asset path does not *resolve*. |
| override | 무시하다 | 더 강한 오피니언으로 **덮어쓰다** | A local opinion *overrides* the referenced value. |
| reference | 참고하다 | 다른 레이어의 프림을 **레퍼런스 아크로 가져오다** | The cell *references* robot.usda. |
| load / unload | 싣다 / 내리다 | 페이로드를 **로드 / 언로드하다** | Open the stage without *loading* payloads. |
| apply | 지원하다 | API 스키마를 프림에 **적용하다** | *Apply* PhysicsRigidBodyAPI to the link. |
| bind | 묶다 | 재질을 **바인딩하다** | The material is *bound* to the mesh. |
| flatten | 납작하게 하다 | 합성 결과를 레이어 하나로 **평탄화하다(굽다)** | *Flattening* bakes in the selected variant. |
| traverse | 가로지르다 | 프림 계층을 **순회하다** | Inactive prims do not appear when you *traverse* the stage. |
| remap | 다시 매핑하다 | 레퍼런스된 새 위치 기준으로 경로를 **변환하다** | Relationship targets are *remapped*. |
| mask | 가면을 씌우다 | 강한 오피니언이 약한 오피니언을 **가리다** | A stronger default *masks* weaker time samples. |
| publish | 출판하다 | 결과를 **확정·공개하다(퍼블리시)** | The modeling team *publishes* v1.4.0. |
| pin | 핀으로 고정하다 | 특정 버전에 **고정하다** | *Pin* asset versions for reproducibility. |
| broadcast | 방송하다 | 여러 프림에 한 번에 **전파하다** | Inherits *broadcast* class opinions. |

### 1-3. 콘텐츠 팩 레슨의 시험 표현 모음

콘텐츠 팩의 레슨마다 `examPhrasesKo`(영어 표현과 한국어 뜻)가 있습니다. 영역별 대표 표현만 뽑았습니다. 전체 120개는 앱 레슨 화면이나 `content/associate-v2/lessons.json`에서 볼 수 있습니다.

| 영역 | 영어 표현 | 뜻 |
|---|---|---|
| D1 | composed stage | 합성된 스테이지(최종 결과) |
| D1 | contributing layer | 해당 값에 오피니언을 제공하는 레이어 |
| D1 | cannot be time-sampled | 타임 샘플을 가질 수 없음 |
| D1 | stored uncompressed | 압축하지 않고 저장됨 |
| D1 | without changing its type | 타입을 바꾸지 않고 |
| D1 | fallback is 0.01 | 작성하지 않으면 0.01(cm)로 해석 |
| D2 | strongest opinion wins | 가장 강한 오피니언이 최종 값이 된다 |
| D2 | weaker than | ~보다 약한 |
| D2 | load-control boundary | 로드를 제어하는 경계 |
| D2 | sparse override | 필요한 값만 덮어쓰는 최소 오피니언 |
| D2 | named alternatives | 이름 있는 대안들 |
| D2 | requested time | 질의한 시간(Default 또는 숫자) |
| D3 | public prim path | 외부에 공개된(의존 대상) 프림 경로 |
| D3 | orphaned override | 대상을 잃은 오버라이드 |
| D3 | upstream / downstream | 상위(이전) 단계 / 하위(다음) 단계 |
| D3 | clean environment | 작성자 고유 설정이 없는 환경 |
| D3 | measured cost | 측정된 비용 |
| D4 | observable outcome | 관찰 가능한 결과 |
| D4 | testable pilot claim | 검증 가능한 파일럿 주장 |
| D4 | pixel-identical | 픽셀 단위로 동일한 |
| D4 | one observation | 관찰 하나(충분한 증거 아님) |
| D4 | written specification | 문서화된 사양 |

---

## 2. 기술 영어 독해 방법

### 2-1. 4단계 독해 순서

1. **질문 문장(마지막 문장)을 먼저 읽습니다.** "What is the most likely cause?"인지 "Which value wins?"인지에 따라 앞의 시나리오에서 찾을 정보가 달라집니다.
2. **조건과 제약에 표시합니다.** 숫자, 경로(`/Cell/Robot_01`), 파일 이름, "without", "only", "by default", "no local opinion" 같은 단어.
3. **시나리오를 그림이나 한 줄 요약으로 바꿉니다.** 예: "루트 = [a, b] 서브레이어, 둘 다 x 작성 → 누가 이기나".
4. **선택지를 읽고 지웁니다.** 단정 표현(always, guarantee, automatically)이나 질문과 관계없는 이야기를 하는 선택지부터 지웁니다.

### 2-2. 문장 구조 읽기 요령

| 구조 | 예 | 읽는 법 |
|---|---|---|
| 명사 덩어리 (noun stack) | *asset path resolution failure* | **뒤에서 앞으로**: failure ← resolution ← asset path = "에셋 경로 해석 실패" |
| 수동태 | The opinion *is authored* in a weaker layer. | "누가"보다 "어디에, 무엇이"가 중요. 위치(in a weaker layer)를 놓치지 않기 |
| 관계절 | a layer *that is not part of the stage* | that 이하가 앞 명사를 한정. "스테이지에 포함되지 않은 레이어" |
| 분사구 | a prim *referenced at /Cell/Robot_01* | "/Cell/Robot_01에 레퍼런스된 프림" |
| 비교 | *stronger than* the root layer | 강도 비교. 무엇과 무엇을 비교하는지 표시 |
| 삽입구 | Tool A *(which understands UsdPhysics)* exports ... | 괄호 속 정보가 정답 근거인 경우가 많음 |

### 2-3. 코드가 있는 문제 읽기

- 코드 문제는 영어보다 **코드 추적**이 핵심입니다. 변수마다 현재 값을 옆에 적어 가며 한 줄씩 따라갑니다.
- `Get()`과 `Get(0)`, `Open(path)`와 `Open(path, Usd.Stage.LoadNone)`처럼 **인자 하나 차이**가 정답을 바꿉니다.
- 코드 속 이름(`sss:payloadKg`, `material:binding`)은 번역하지 말고 그대로 읽습니다.
- TASK 04 실습 코드를 직접 실행해 보면 코드 문제가 훨씬 쉬워집니다.

---

## 3. 부정형 질문 및 조건형 질문 해석

### 3-1. 부정형 질문 (Negative Questions)

부정어가 있으면 **맞는 것이 아니라 틀린 것(또는 해당하지 않는 것)**을 고르는 문제일 수 있습니다. 부정어에 동그라미를 치고, 선택지마다 참(T) / 거짓(F)을 적은 뒤 질문이 원하는 쪽을 고르세요.

| 표현 | 뜻 | 고르는 것 |
|---|---|---|
| Which is **NOT** ...? | ~이 **아닌** 것은? | 거짓인 선택지 하나 |
| All of the following ... **EXCEPT** | 다음 중 ~이 **아닌** 것은? | 나머지와 다른 하나 |
| Which is **LEAST** likely ...? | 가장 가능성이 **낮은** 것은? | 가능성이 가장 작은 것 |
| Which **cannot** ...? | ~할 수 **없는** 것은? | 불가능한 것 |
| Which is **false**? / **incorrect** | **틀린** 것은? | 거짓인 선택지 |
| ... is **not** saved by default | 기본적으로 저장되지 **않는** | 질문 속 조건(정답을 찾는 단서) |
| ... does **not** need ... | ~이 필요 **없는** | 질문 속 조건 |

주의: 부정어가 **질문 속 조건**에 들어 있는 경우도 많습니다. 이때는 여전히 "맞는 것"을 고릅니다.

| 연습 문제 | 영어 원문 일부 | 해석 포인트 |
|---|---|---|
| Q-D1-005 | Which layer ... is stronger than the root layer and, by default, is **not saved** with the root layer? | 부정어는 조건. 두 조건을 **모두** 만족하는 레이어(세션 레이어)를 고름 |
| Q-D1-050 | **If** metersPerUnit is **not authored** on a stage, what fallback does UsdGeom use? | "작성되지 않았을 때" = 폴백 값을 묻는 조건형 |
| Q-D2-020 | ... a dense forest that most users do **not need** ... Which arc best supports opening the scene **without** it? | "필요 없다", "없이 연다" → 로드 제어(페이로드) |
| Q-D3-039 | Why is this **not proof** of portability? | "왜 증거가 아닌가" → 오해를 바로잡는 이유 고르기 |
| Q-D4-035 | ... instanceable is **not set**. Do they share scenegraph structure? | 조건 하나(instanceable 없음)가 정답을 결정 |
| Q-D2-052 | ... authored correctly ..., but the prim does **not appear** in stage.Traverse() **at all**. | "전혀 안 보임" → 프림 자체가 빠지는 원인(active=false 등) |

이중 부정에 주의하세요. "It is **not** true that payloads are **never** loaded by default."는 "페이로드는 기본적으로 로드된다"는 뜻입니다. 부정이 두 번이면 긍정으로 바꿔 다시 읽습니다.

### 3-2. 조건형 질문 (Conditional Questions)

| 표현 | 뜻 | 해석 요령 |
|---|---|---|
| **If** X, what/which ...? | X라면 ...? | X는 **사실로 받아들이고** 결과만 고름. X가 현실적인지 따지지 않기 |
| **When** X, ... | X할 때 | If와 거의 같음. 시점·상황 조건 |
| **Given** X / **Assuming** X | X가 주어졌을 때 / X라고 가정하면 | 주어진 정보 밖의 가정을 추가하지 않기 |
| **Unless** X | X가 **아니라면** | = if not X. 부정형 조건 |
| **Only if** X | X일 **때에만** | X가 필수 조건 |
| **Even if** X | X**라도** | X가 결과를 바꾸지 않는다는 뜻 |
| **Without** X | X **없이** | 부정형 조건 |
| **By default** | 기본적으로(따로 설정하지 않으면) | 기본 동작을 묻는 신호. 예: 페이로드는 기본적으로 로드됨 |
| **No** local opinion / **no** default value | 로컬 오피니언이 **없다** | 다음으로 강한 오피니언을 찾으라는 신호 |
| **while** X | X**하면서도** / X하는 반면 | 두 요구사항을 동시에 만족해야 함 (Q-D2-022) |
| **most likely** / **best** / **first** | 가장 가능성 높은 / 가장 좋은 / 첫 번째 | 여러 선택지가 "어느 정도 맞을" 수 있음. 비교해서 하나만 |

### 3-3. 시나리오형 문제 예시 풀이

> *All 40 sensor mounts across many robots must share a tilt angle that engineers can change in one place, **while** individual robots may still override it locally. Which design fits best?* (Q-D2-022)

1. 질문: Which design fits best? → 요구사항에 맞는 구조.
2. 요구사항 ①: share a tilt angle, change in one place (한 곳에서 바꿔 모두 반영)
3. 요구사항 ②: **while** individual robots may still override it locally (개별 로봇은 로컬에서 덮어쓸 수 있어야 함)
4. ①+② → 클래스 프림 + 인헤릿(Inherits). 로컬 오피니언이 Inherits보다 강하므로 ②도 만족합니다. TASK 04 3-3절 코드로 확인할 수 있습니다.

---

## 4. 초보자가 혼동하기 쉬운 영어 표현

### 4-1. OpenUSD 용어로 쓰일 때 뜻이 다른 단어

| 영어 | 일상 뜻으로 읽으면 | OpenUSD에서의 뜻 |
|---|---|---|
| opinion | 의견 | 레이어에 작성된 값·설정 (**오피니언**) |
| stage | 무대 | 합성된 씬 (**스테이지**) |
| author (동사) | 저자 | 작성하다 |
| reference | 참고 문헌 | 다른 레이어의 프림을 가져오는 아크 (**레퍼런스**) |
| payload | 화물, 탑재물 | 로드/언로드 가능한 레퍼런스 (**페이로드**). 로봇의 '가반하중(payload)'과도 구분 |
| default | 채무 불이행 / 기본 설정 | 시간과 무관한 값(**기본값**), 또는 Default 시간 코드 |
| fallback | 대비책 | 작성되지 않았을 때 스키마가 주는 값 (**폴백 값**) |
| kind | 종류(일반 명사) | 모델 계층 분류 메타데이터 (component, assembly 등) |
| instance | 사례 | 프로토타입을 공유하는 인스턴스 프림 |
| prototype | 시제품 | 인스턴스들이 공유하는 구조 (**프로토타입**) |
| strength | 힘 | 오피니언의 우선순위 (**강도**) |
| local | 지역의 | 현재 레이어 스택에 직접 작성된 (LIVERPS의 L) |
| inherit | 상속받다(재산) | 클래스 프림에서 오피니언을 전파받다 (**인헤릿**) |
| specialize | 전문화하다 | 약한 기본값을 전파하는 아크 (**스페셜라이즈**) |
| relocate | 이전하다 | 네임스페이스 위치를 옮기는 아크 (**리로케이트**) |
| delegate | 대표자 | Hydra의 데이터 공급/렌더링 구현 (**델리게이트**) |
| contract | 계약서 | 팀 간 합의된 에셋 규칙 (가이드라인, 계약) |
| consumer | 소비자(고객) | 데이터를 받아 쓰는 툴·팀 |

### 4-2. 강도·순서를 나타내는 헷갈리는 표현

| 표현 | 함정 | 바르게 읽기 |
|---|---|---|
| earlier / later sublayer | "나중 것이 덮어쓴다"고 생각하기 쉬움 | `subLayers` 목록의 **앞쪽(earlier)이 더 강함** |
| stronger / weaker | strong = 큰 값으로 오해 | 값의 크기가 아니라 **우선순위** |
| wins / takes precedence | - | 최종 값이 된다 |
| loads last | "마지막에 로드되니 이긴다"고 생각하기 쉬움 | 로드 순서는 강도와 무관 |
| upstream / downstream | 강 상류/하류로만 생각 | 파이프라인의 이전 단계 / 다음 단계 |
| the former / the latter | 순서 혼동 | 전자(앞에 말한 것) / 후자(뒤에 말한 것) |
| respectively | 무시하고 읽기 쉬움 | "각각 순서대로" 짝지어 읽기 |

### 4-3. 정답·오답 신호가 되는 표현

| 표현 | 의미 | 경향 |
|---|---|---|
| always / never | 항상 / 절대 | 단정 표현은 오답 선택지에 자주 쓰임. 예외가 하나라도 있으면 틀림 |
| guarantee(s) | 보장한다 | "Hydra compatibility guarantees identical images" 같은 과장은 의심 |
| automatically | 자동으로 | "스키마를 만들면 모든 앱이 자동으로 이해한다" 같은 과장은 의심 |
| only | ~만 | 범위를 좁히는 말. 정답일 수도, 함정일 수도 있으니 정확히 확인 |
| may / can / might | ~일 수 있다 | 신중한 표현. 기술 문서다운 정답 선택지에 자주 쓰임 |
| typically / usually | 일반적으로 | 예외를 인정하는 표현 |
| by default | 기본적으로 | 설정을 바꾸면 달라질 수 있음 |

이 경향은 **판단 보조**일 뿐 규칙이 아닙니다. 마지막 판단은 항상 개념으로 합니다.

### 4-4. 발음과 철자가 비슷해 헷갈리는 단어

| 단어 A | 단어 B | 차이 |
|---|---|---|
| prim | prime | prim = 씬 노드, prime = 주된 |
| variant | variable | variant = 배리언트(대안), variable = 변수 |
| inherits | inheritance | 아크 이름(Inherits) vs 일반 명사 상속 |
| instanceable | instantiate | 메타데이터 이름 vs 인스턴스를 만들다(일반 프로그래밍) |
| composition | compositing | USD 레이어 합성 vs 이미지 합성(렌더 후 단계) |
| render delegate | scene delegate | 이미지 생성 vs 씬 데이터 공급 |
| specifier | specializes | def/over/class 지정자 vs 스페셜라이즈 아크 |

---

## 5. 영어 시험 대비 연습 루틴

1. **한·영 대조 1회차**: 레슨 문제를 처음 풀 때는 영어 원문을 읽고, 막히면 `stemKo`로 확인합니다. 모르는 표현은 이 문서 표에 체크합니다.
2. **영어 전용 2회차**: 오답 재풀이부터는 한국어를 가리고 영어로만 풉니다.
3. **소리 내어 설명하기**: 정답 선택지를 영어 그대로 읽고, 왜 맞는지 한국어로 한 문장 설명합니다.
4. **모의고사 언어 선택**: 한국어·한영 모드로 개념을 이해한 뒤, 실제 시험 적응을 위해 영어 모드에서 55문항·60분 실전 평가를 권장합니다. 앱의 언어 옵션은 NVIDIA 시험의 제공 언어와 별개입니다.
5. 영어 해석 때문에 틀린 문제는 TASK 02의 오답 노트에서 원인을 **'영어 해석'**으로 분류해 따로 모읍니다.

출처: NVIDIA 공식 시험 페이지(`SRC-EXAM`), NCA OpenUSD 스터디 가이드(`SRC-GUIDE`), [Learn OpenUSD Glossary](https://docs.nvidia.com/learn-openusd/latest/glossary.html) (`SRC-GLOSSARY`), [What Is LIVERPS?](https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/strength-ordering/what-is-liverps.html) (`R12`).


## 6. 조건을 놓치지 않는 시험 영어

| 표현 | 확인할 조건 |
|---|---|
| at most one | 최대 하나 (0개도 가능) |
| no authored default or schema fallback | 작성 기본값과 스키마 폴백이 모두 없음 |
| under linear interpolation | 선형 보간 조건 |
| in classic Hydra | 클래식 Hydra 구조에서의 역할 |
| subject to version and build options | 버전 및 빌드에 따른 제공 여부 |
| contributing property specs | 기여 프로퍼티 스펙; 최종 값 출처와 같다고 단정하지 않음 |
| unresolved target | 대상 경로가 해소되지 않음 |

조건절과 부정 표현을 먼저 표시한 다음 개념으로 판단하세요. 위 표현은 교육용 예시이며 실제 시험 문구를 예측하는 것이 아닙니다.
