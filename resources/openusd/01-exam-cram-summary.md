# TASK 01. 시험 직전 핵심 요약집

> S급로봇연구소 아카데미 자체 제작 보충 자료입니다. NVIDIA 공식 자료가 아니며, 실제 시험 문항이나 출제 범위를 단정하지 않고 합격을 보장하지 않습니다.
> 기준: NVIDIA 공식 시험 페이지(`SRC-EXAM`)와 NCA OpenUSD 스터디 가이드 v0.4(`SRC-GUIDE`, 스스로 *provisional blueprint*라고 밝힘). 2026-12-10 기준이므로 응시 전 공식 페이지를 다시 확인하세요.
> 용어 표기는 콘텐츠 팩 `glossary.json` 표준을 따릅니다: 오피니언(Opinion), 타임 샘플(Time Sample), 배리언트(Variant), 릴레이션십(Relationship), 어트리뷰트(Attribute).

## 0. 시험 한눈에 보기

| 항목 | 내용 |
|---|---|
| 정식 명칭 | NVIDIA-Certified Associate: OpenUSD Foundations and Workflows (NCA-OFW) |
| 형식 | 객관식 50–60문항, 60분, 영어, Pass/Fail |
| 비용·유효기간 | USD 125, 2년 |
| 영역 비중 | D1 OpenUSD 기초 27% · D2 컴포지션과 씬 조립 26% · D3 워크플로 아키텍처 24% · D4 가치와 생태계 23% |
| 공식 페이지 | [NCA-OFW exam page](https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/) (`SRC-EXAM`), [Study Guide](https://docs.nvidia.com/learn-openusd/latest/nca-ousd-study-guide.html) (`SRC-GUIDE`) |

시간 감각: 60분에 50–60문항이면 **문항당 약 1분**입니다. 긴 시나리오 문제는 마지막 문장(질문)부터 읽으세요(TASK 03 참고).

---

## 1. 공식 학습 목표 30개 핵심 요약

각 줄은 "이것만은 기억" 수준으로 줄였습니다. 자세한 설명은 연결된 레슨, 확인 문제는 오른쪽 문제 ID로 풉니다.

### D1. OpenUSD 기초 (Fundamentals) · 27%

| 목표 | 주제 | 핵심 요약 | 레슨 | 확인 문제 |
|---|---|---|---|---|
| 1.1 | 스테이지·레이어·프림·프로퍼티 (Stage, Layer, Prim, Property) | 레이어는 오피니언을 담은 문서, 스테이지는 합성 결과. 프림은 경로(`/World/Robot`)로 찾는 노드, 데이터는 프로퍼티에. 파일 수 ≠ 객체 수 | L-D1-01 | Q-D1-002, Q-D1-005 |
| 1.2 | 어트리뷰트와 릴레이션십 (Attribute, Relationship) | 어트리뷰트 = 타입 있는 값(타임 샘플 가능), 릴레이션십 = 대상 경로(타임 샘플 불가). 문자열에 쓴 경로는 리맵되지 않음 | L-D1-02 | Q-D1-012, Q-D1-016 |
| 1.3 | 파일 포맷 (File Formats) | `.usda` 텍스트, `.usdc` 바이너리(crate), `.usd` 둘 중 하나, `.usdz` 비압축 zip 패키지. 인코딩은 강도와 무관 | L-D1-03 | Q-D1-019, Q-D1-022 |
| 1.4 | 표현 가능한 데이터 영역 (Representable Domains) | UsdGeom·UsdShade·UsdLux·UsdSkel·UsdPhysics. USD는 기술(describe)할 뿐 실행(execute)하지 않음. 열린다 ≠ 동작이 같다 | L-D1-04 | Q-D1-027, Q-D1-030 |
| 1.5 | 스키마 (Schemas) | 타입 스키마(IsA)는 프림당 하나(Mesh, Xform). API 스키마는 타입을 바꾸지 않고 `apiSchemas`로 추가. 단일 적용 / 다중 적용(`CollectionAPI:name`) | L-D1-05 | Q-D1-033, Q-D1-036 |
| 1.6 | 기본값과 타임 샘플 (Defaults, Time Samples) | 기본값은 0프레임 값이 아님. `Get()` = Default 질의, `Get(0)` = 숫자 시간 질의. 실수형은 선형 보간, token/string/bool/int는 held | L-D1-06 | Q-D1-041, Q-D1-045 |
| 1.7 | 메타데이터 (Metadata) | 시간에 따라 변하지 않음. defaultPrim, upAxis, metersPerUnit(미작성 시 0.01), kind, customData. variants·active·instanceable은 합성 결과를 바꿈 | L-D1-07 | Q-D1-050, Q-D1-053 |

### D2. 컴포지션과 씬 조립 (Composition and Scene Assembly) · 26%

| 목표 | 주제 | 핵심 요약 | 레슨 | 확인 문제 |
|---|---|---|---|---|
| 2.1 | 컴포지션 메커니즘 (Composition Mechanisms) | 서브레이어 = 같은 경로에 겹치기, 레퍼런스 = 다른 위치로 가져오기, 페이로드 = 로드 제어, 배리언트 세트 = 대안 선택, 인헤릿/스페셜라이즈 = 클래스 오피니언 전파. 조합 가능 | L-D2-01 | Q-D2-002, Q-D2-008 |
| 2.2 | 강도 순서 (Strength Ordering, LIVERPS) | Local > Inherits > VariantSets > Relocates > References > Payloads > Specializes. 레이어 스택: 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽. 저장 시각과 무관 | L-D2-02 | Q-D2-010, Q-D2-013 |
| 2.3 | 아크 선택 (Arc Selection) | 여러 곳 배치 → 레퍼런스, 선택적 무거운 데이터 → 페이로드, 대안 → 배리언트, 같은 경로 팀 작업 → 서브레이어, 한 번 고쳐 여러 곳 → 인헤릿 | L-D2-03 | Q-D2-019, Q-D2-022 |
| 2.4 | 레퍼런스와 페이로드 (References, Payloads) | 경로 생략 시 defaultPrim 사용. `Stage.Open`은 기본적으로 페이로드 모두 로드, `LoadNone`이면 미로드. 식별 정보(kind, assetInfo)는 페이로드 밖에 | L-D2-04 | Q-D2-024, Q-D2-027 |
| 2.5 | 비파괴 협업 (Non-destructive Collaboration) | 원본을 고치지 않고 자기 레이어에 over로 필요한 것만. 편집 대상(Edit Target) 기본값은 루트 레이어. 강도 규칙은 의도 충돌을 해결해 주지 않음 | L-D2-05 | Q-D2-034, Q-D2-036 |
| 2.6 | 배리언트 세트 (Variant Sets) | 세트당 유효한 이름 있는 선택은 최대 하나. 작성된 선택과 적용 가능한 폴백이 없으면 대안이 합성되지 않음. 선택도 오피니언이라 강한 레이어에서 바뀜. 공통은 밖, 차이만 안. Flatten하면 선택된 것만 남음 | L-D2-06 | Q-D2-041, Q-D2-043 |
| 2.7 | 보이지 않는 오피니언 진단 (Missing Opinions) | 레이어를 더 붙이기 전에 경로·의도 레이어·기대 값 확정 → 레이어 참여, 페이로드 로드, 배리언트 선택, 더 강한 오피니언, 편집 대상, 질의 시간, active 순서로 확인. `GetPropertyStack()` | L-D2-07 | Q-D2-046, Q-D2-049 |

### D3. 워크플로 아키텍처 (Workflow Architecture) · 24%

| 목표 | 주제 | 핵심 요약 | 레슨 | 확인 문제 |
|---|---|---|---|---|
| 3.1 | 워크스트림 (Workstreams) | 레이어보다 책임(작성 경로·입력·출력)을 먼저 정의. 워크스트림당 서브레이어 하나, 이겨야 할 것을 앞에. 편집 이력마다 레이어 만들기 금지 | L-D3-01 | Q-D3-001, Q-D3-006 |
| 3.2 | 워크플로 다이어그램 (Workflow Diagrams) | 생산자·산출물·소비자·검사, 화살표마다 이동 데이터, 퍼블리시 경계와 소유자. 데이터 흐름 ≠ 컴포지션 관계 | L-D3-02 | Q-D3-009, Q-D3-011 |
| 3.3 | 명명 규칙 (Naming Conventions) | 공개 프림 경로는 인터페이스. 파일 이름 변경 → `@경로@` 깨짐, 프림 이름 변경 → `</경로>` 기반 오버라이드·타깃 깨짐. 버전을 프림 이름에 넣지 않음 | L-D3-03 | Q-D3-013, Q-D3-017 |
| 3.4 | 버전 관리 (Versioning) | 재현하려면 고정 버전(pinned)과 의존성 매니페스트. latest는 편리하지만 재현 불가. 승인은 기록이지 파일 이름이 아님 | L-D3-04 | Q-D3-019, Q-D3-022 |
| 3.5 | 확장 결정 (Extension Decisions) | 기존 스키마 먼저 확인 → 한 툴용이면 네임스페이스 커스텀 프로퍼티(`sss:maxPayloadKg`) → 여러 소비자가 의미 공유하면 커스텀(코드리스) 스키마. 스키마도 소비자 지원 필요 | L-D3-05 | Q-D3-025, Q-D3-029 |
| 3.6 | 의존성과 핸드오프 (Dependencies, Handoffs) | 의존성 = 레이어·텍스처·버전·앱 가정(단위·축·스키마). 상위 토폴로지·경로·단위 변경 시 이전 승인 무효, 관련 검사 재실행 | L-D3-06 | Q-D3-033, Q-D3-034 |
| 3.7 | 에셋 가이드라인 (Asset Guidelines) | 단위·축·defaultPrim·kind·안정 경로·스키마·의존성·배리언트·릴리스 식별을 정한 계약. 자동 검사(usdchecker) + 깨끗한 환경 테스트 | L-D3-07 | Q-D3-039, Q-D3-041 |
| 3.8 | 워크플로 병목 (Workflow Bottlenecks) | 먼저 측정. 로딩 → 페이로드·로드 정책, 반복 → 인스턴싱, 덮어쓰기 → 소유권·레이어 분리, 승인 지연 → 프로세스 개선(USD 기능 아님) | L-D3-08 | Q-D3-044, Q-D3-046 |

### D4. OpenUSD 가치와 생태계 (Value and Ecosystem) · 23%

| 목표 | 주제 | 핵심 요약 | 레슨 | 확인 문제 |
|---|---|---|---|---|
| 4.1 | 이해관계자 가치 (Stakeholder Benefits) | 기능 → 특정 이해관계자의 관찰 가능한 결과. 전제·남은 통합 작업 명시. 도입 효과는 파일럿으로 검증할 가설. 활동 수치는 결과가 아님 | L-D4-01 | Q-D4-001, Q-D4-003 |
| 4.2 | Hydra 아키텍처 (Hydra) | 클래식 Hydra: 씬 델리게이트(UsdImaging) → 렌더 인덱스 → 렌더 델리게이트(HdStorm 등). 렌더러 전환 자체는 USD 편집이 아님. Hydra 2는 씬 인덱스 기반 인터페이스도 사용 | L-D4-02 | Q-D4-007, Q-D4-011 |
| 4.3 | 시각화 전략 (Visualization) | 같은 파일이라도 델리게이트·설정·컬러 매니지먼트·카메라·조명·씬 상태(배리언트, 페이로드, 타임코드)가 다르면 이미지가 다름 | L-D4-03 | Q-D4-016, Q-D4-017 |
| 4.4 | 도구 호환성 (Tool Compatibility) | 'USD 지원'을 기능별·방향별로 검증. `Stage.Flatten`은 현재 합성 결과를 기록하고 원래 아크를 해소함(인스턴싱 보존용 내부 레퍼런스가 생성될 수 있음). `FlattenLayerStack`은 로컬 레이어 스택을 병합하고 다른 아크를 보존. 미해석 프로퍼티 보존 확인 | L-D4-04 | Q-D4-020, Q-D4-021 |
| 4.5 | 상호운용성 (Interoperability) | 경계마다 살아남을 데이터와 소비자별 수용 기준. 개념 데이터 매핑. 2단계 교환(충실한 추출 → 소비자별 변환)은 유용한 패턴이지 필수 조건은 아님 | L-D4-05 | Q-D4-025, Q-D4-029 |
| 4.6 | 확장성 (Scalability) | 페이로드 = 무엇을 로드할지, 인스턴싱 = 로드된 반복 구조 공유. `instanceable` 없으면 공유 안 됨. 인스턴스 프록시는 읽기 전용 | L-D4-06 | Q-D4-034, Q-D4-035 |
| 4.7 | 도입 사례 (Adoption Cases) | 문제(기준값)·변경·기대 결과·비용·수용 증거·대안 계획. 멋진 렌더 한 장은 증거가 아님 | L-D4-07 | Q-D4-037, Q-D4-040 |
| 4.8 | AOUSD와 커뮤니티 (AOUSD, Community) | USD는 Pixar 개발, 2016년 오픈소스. AOUSD는 2023년 Pixar·Adobe·Apple·Autodesk·NVIDIA가 결성, JDF(Linux Foundation 계열) 산하, 사양·표준화 중심. 회원 여부 ≠ 호환성 보장 | L-D4-08 | Q-D4-044, Q-D4-045 |

---

## 2. 시험 영역별 필수 개념

### D1 필수 개념 체크리스트

- [ ] Stage는 합성 결과, Layer는 오피니언 저장소라는 구분을 한 문장으로 설명할 수 있다.
- [ ] 프림 경로 `/A/B/C`를 읽고 부모·자식 관계를 말할 수 있다.
- [ ] USDA에서 `rel` 키워드가 붙은 줄은 릴레이션십이라는 것을 안다.
- [ ] 4가지 파일 포맷의 용도를 말하고, "USDZ = USDC를 압축한 것"이 틀린 이유를 안다.
- [ ] 타입 스키마와 API 스키마의 차이, `apiSchemas` 메타데이터의 역할을 안다.
- [ ] Default 값과 time code 0 값이 다를 수 있음을 코드로 설명할 수 있다.
- [ ] metersPerUnit 폴백 0.01, upAxis 표준 폴백 Y(사이트 설정 가능), timeCodesPerSecond 기본 24를 기억한다.

### D2 필수 개념 체크리스트

- [ ] LIVERPS를 순서대로 쓰고 각 글자가 무엇인지 말할 수 있다.
- [ ] 레이어 스택 강도(세션 > 루트 > 앞쪽 서브레이어)를 안다.
- [ ] 요구사항 문장을 보고 맞는 아크를 고를 수 있다(2.3 표).
- [ ] 레퍼런스에서 프림 경로를 생략하면 defaultPrim이 쓰인다는 것을 안다.
- [ ] `LoadAll`(기본)과 `LoadNone`의 차이를 안다.
- [ ] def와 over의 차이, 편집 대상의 기본값을 안다.
- [ ] 값이 안 보일 때의 진단 순서를 말할 수 있다.

### D3 필수 개념 체크리스트

- [ ] "레이어 순서 = 작업 순서"가 아니라 "레이어 순서 = 강도"임을 안다.
- [ ] 데이터 흐름 다이어그램과 컴포지션 다이어그램을 구분한다.
- [ ] 파일 이름 변경과 프림 이름 변경이 깨뜨리는 것이 다르다는 것을 안다.
- [ ] pinned vs floating(latest)의 장단점을 안다.
- [ ] 커스텀 프로퍼티와 커스텀 스키마를 언제 고르는지 안다.
- [ ] 측정 없이 기능부터 고르는 답이 오답 패턴임을 안다.

### D4 필수 개념 체크리스트

- [ ] outcome(결과)과 activity(활동)를 구분한다.
- [ ] 클래식 Hydra의 세 구성 요소와 HdStorm의 위치, Hydra 2의 씬 인덱스 개념을 구분한다.
- [ ] 같은 USD 파일이 다른 이미지를 만드는 이유를 5가지 이상 말할 수 있다.
- [ ] Flatten과 FlattenLayerStack의 차이를 안다.
- [ ] 2단계 교환(extract → transform)을 설명할 수 있다.
- [ ] instance root와 instance proxy의 편집 가능 여부를 안다.
- [ ] AOUSD 결성 연도·참여사·역할을 안다.

---

## 3. 혼동하기 쉬운 개념 비교

| 개념 A | 개념 B | 핵심 차이 | 레슨 |
|---|---|---|---|
| Stage (스테이지) | Layer (레이어) | Layer = 오피니언을 저장하는 문서, Stage = Layer들을 합성한 결과 | L-D1-01 |
| Root layer (루트 레이어) | Session layer (세션 레이어) | 세션 레이어가 더 강하고 기본적으로 저장되지 않는 임시 레이어 | L-D1-01 |
| Attribute (어트리뷰트) | Relationship (릴레이션십) | 값(타임 샘플 가능) vs 대상 경로(타임 샘플 불가) | L-D1-02 |
| Relationship target | String path | 타깃은 레퍼런스 시 리맵, 문자열은 그대로 | L-D1-02 |
| USDZ | USDC | 패키지(비압축 zip) vs 바이너리 인코딩 | L-D1-03 |
| Represented data | Executing behavior | 파일에 기술된 값 vs 런타임이 계산한 동작 | L-D1-04 |
| Typed (IsA) schema | API schema | 무엇인가(하나만) vs 무엇을 할 수 있나(여러 개) | L-D1-05 |
| Fallback value (폴백 값) | Default value (기본값) | 스키마가 정의(작성 안 해도 반환) vs 레이어에 작성된 시간 무관 값 | L-D1-05 |
| Default value | Value at frame 0 | `Get()` vs `Get(0)` | L-D1-06 |
| Linear | Held | 직선 보간 vs 다음 샘플 전까지 이전 값 유지 | L-D1-06 |
| Metadata (메타데이터) | Attribute | 시간 무관 vs 타임 샘플 가능 | L-D1-07 |
| kind | typeName | 모델 계층 분류(component, assembly) vs 스키마 타입(Mesh) | L-D1-07 |
| customData | assetInfo | 자유 주석 vs 에셋 식별 정보 | L-D1-07 |
| Sublayer (서브레이어) | Reference (레퍼런스) | 같은 경로에 레이어 전체 겹치기 vs 특정 프림을 원하는 위치(여러 곳)로 | L-D2-01 |
| Reference | Payload (페이로드) | 둘 다 가져오지만 페이로드는 로드/언로드 가능, 더 약함 | L-D2-01 |
| LIVRPS | LIVERPS | LIVERPS는 Relocates(E)를 VariantSets와 References 사이에 추가한 최신 표기 | L-D2-02 |
| Inherits (인헤릿) | Specializes (스페셜라이즈) | 둘 다 클래스 오피니언 전파, Inherits는 두 번째로 강하고 Specializes는 가장 약함 | L-D2-02 |
| Earlier sublayer | Later sublayer | 목록 앞쪽(위)이 더 강함. "나중에 적용되니 이긴다"는 오해 | L-D2-02 |
| Inherits | Reference | 클래스 오피니언 전파 vs 에셋 배치 | L-D2-03 |
| LoadAll | LoadNone | 기본은 모든 페이로드 로드 vs 로드하지 않고 열기 | L-D2-04 |
| Internal reference | External reference | `</Path>` vs `@file@</Path>` | L-D2-04 |
| def | over | 프림 정의 vs 다른 곳에서 정의된 프림에 오피니언만 추가 | L-D2-05 |
| Variant set | Variant | 대안 묶음(gripper) vs 대안 하나(suction) | L-D2-06 |
| GetPrimStack | GetPropertyStack | 프림 단위 vs 프로퍼티 단위 기여 스펙 | L-D2-07 |
| Inactive | Unloaded | active=false로 끔 vs 페이로드를 로드하지 않음 | L-D2-07 |
| Layer order | Workflow order | 서브레이어 순서는 강도일 뿐 작업 순서가 아님 | L-D3-01 |
| Data flow | Composition | 누가 무엇을 넘기는가 vs 어떤 레이어가 무엇을 참조하는가 | L-D3-02 |
| File rename | Prim rename | `@경로@` 깨짐 vs `</경로>` 기반 오버라이드·릴레이션십 깨짐 | L-D3-03 |
| Pinned | Floating (latest) | 특정 버전 고정(재현 가능) vs 시간에 따라 바뀜 | L-D3-04 |
| Custom property | Custom schema | 가볍고 빠르지만 강제 없음 vs 정의 공유, 배포·유지보수 필요 | L-D3-05 |
| Handoff | Publish | 다음 팀이 넘겨받는 지점 vs 결과를 확정·공개하는 행위 | L-D3-06 |
| Opens on my machine | Portable | 로컬 경로·플러그인 덕분일 수 있음 vs 깨끗한 환경에서 확인 | L-D3-07 |
| Payload | Instancing | 무엇을 로드할지 vs 로드된 반복 구조를 공유 | L-D3-08 |
| Scenegraph instancing | Point instancing | instanceable 프림이 프로토타입 공유 vs 배열로 대량 복제 | L-D3-08 |
| Outcome | Activity | 개선된 지표 vs 수행한 일의 양 | L-D4-01 |
| Scene delegate | Render delegate | 씬 데이터 공급 vs 이미지 생성 | L-D4-02 |
| Hydra | Storm (HdStorm) | 프레임워크 vs 그 위의 렌더 델리게이트 하나 | L-D4-02 |
| Stage.Flatten | FlattenLayerStack | 완전 합성 결과 굽기 vs 레이어 스택만 병합 | L-D4-04 |
| Phase 1 (extract) | Phase 2 (transform) | 원본에 충실한 USD화 vs 소비자별 변환 | L-D4-05 |
| metersPerUnit | upAxis | 크기 문제 vs 방향(누움) 문제 | L-D4-05 |
| Instance root | Instance proxy | 편집 가능 vs 읽기 전용 | L-D4-06 |
| Demo | Evidence | 가능성 보여주기 vs 측정된 결과 지표 | L-D4-07 |
| AOUSD | OpenUSD project | 표준화 단체 vs 오픈소스 소프트웨어 | L-D4-08 |

---

## 4. 반드시 이해해야 하는 OpenUSD 작동 원리

### 원리 1. 오피니언과 값 해석 (Opinions and Value Resolution)

- 여러 레이어가 같은 프로퍼티에 값을 쓸 수 있습니다. 각각을 오피니언(Opinion)이라 합니다.
- 최종 값은 **가장 강한 오피니언(strongest opinion wins)**입니다. 평균이나 합이 아닙니다.
- 강도는 컴포지션 **구조**로 정해집니다. 파일 수정 시간, 저장 순서, 파일 크기는 관계없습니다.
- 확인 문제: Q-D2-013, Q-D2-015. 실습: TASK 04 3-1절.

### 원리 2. LIVERPS 강도 순서

```text
강함  L  Local        현재 레이어 스택(세션 > 루트 > 서브레이어)에 직접 쓴 오피니언
      I  Inherits     클래스 프림에서 전파
      V  VariantSets  선택된 배리언트 안의 오피니언
      E  Relocates    네임스페이스 위치 이동 (최신 표기에서 추가)
      R  References   가져온 에셋
      P  Payloads     로드 제어 가능한 레퍼런스
약함  S  Specializes  덮어쓰기 쉬운 약한 기본값
```

- 외우는 법: 글자 순서를 그대로 소리 내어 "리버프스(L-I-V-E-R-P-S)"로 기억하고, 특히 **References가 Payloads보다 강하고 Specializes가 가장 약하다**는 두 지점을 확실히 해 두세요.
- 중첩 구조(레퍼런스 안의 배리언트 등)는 아크를 하나씩 따라가며 판단합니다.

### 원리 3. Default 시간과 숫자 시간

```text
attr.Get()        -> Default 질의: 타임 샘플 무시, 기본값 반환
attr.Get(t)       -> 숫자 시간 질의: 타임 샘플 우선, 없으면 기본값
샘플 사이         -> 실수형 Linear 보간 / token·string·bool·int는 Held
첫 샘플 이전·마지막 이후 -> 경계 값 유지
```

강한 레이어의 기본값이 약한 레이어의 타임 샘플을 가릴 수 있습니다(`L-D1-06`). 실습: TASK 04 2-1절.

### 원리 4. 페이로드와 작업 집합 (Working Set)

- `Usd.Stage.Open(path)`는 **모든 페이로드를 로드**합니다.
- `Usd.Stage.Open(path, Usd.Stage.LoadNone)` → 페이로드 미로드, 이후 `stage.Load(path)` / `stage.Unload(path)`.
- 언로드 상태에서도 보여야 할 정보(kind, assetInfo, 대략적 크기)는 페이로드 **밖에** 작성합니다.

### 원리 5. 인스턴싱 (Scenegraph Instancing)

- `instanceable = true`이고 컴포지션이 같은 프림들은 **프로토타입(Prototype) 하나**를 공유합니다.
- 인스턴스 루트(Instance Root)는 위치·배리언트 선택을 바꿀 수 있지만, 그 아래 인스턴스 프록시(Instance Proxy)는 직접 편집할 수 없습니다.
- 레퍼런스만으로는 공유되지 않습니다(Q-D4-035).

### 원리 6. 비파괴 편집과 편집 대상

- 편집은 항상 하나의 레이어(편집 대상)에 기록됩니다. 기본은 루트 레이어입니다.
- 다른 팀 원본을 고치지 않고, 자기 레이어에 `over`로 필요한 값만 씁니다.
- 실습: TASK 04 3-2절.

### 원리 7. Hydra 렌더링 구조

```text
USD Stage --(UsdImaging: 씬 델리게이트)--> 렌더 인덱스 --> 렌더 델리게이트(HdStorm, 기타 렌더러) --> 이미지
```

렌더 델리게이트를 바꾸면 같은 씬을 다른 렌더러로 그릴 수 있지만, 이미지가 같다는 보장은 없습니다(`L-D4-03`).

### 원리 8. 기술(Description) vs 실행(Behavior)

USD 파일은 무엇이 있는지 **기술**합니다. 물리 시뮬레이션, 애니메이션 계산, 렌더링은 그 데이터를 읽는 **런타임/애플리케이션**이 합니다. 그래서 "파일이 열린다"와 "같은 동작을 한다"는 다른 주장입니다(`L-D1-04`, `L-D4-04`).

---

## 5. 시험 직전 30초 체크 (외울 숫자와 이름)

| 항목 | 값 |
|---|---|
| metersPerUnit 폴백 | 0.01 (센티미터) |
| upAxis 폴백 | Y |
| timeCodesPerSecond 기본 | 24 |
| 레이어 스택 강도 | 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어 |
| 아크 강도 | L > I > V > (E) > R > P > S |
| 페이로드 기본 로드 정책 | LoadAll (모두 로드) |
| 편집 대상 기본값 | 루트 레이어 |
| 프림당 타입 스키마 수 | 1개 (API 스키마는 여러 개 가능) |
| 릴레이션십 타임 샘플 | 불가 |
| USDZ 압축 | 비압축(stored) zip |
| Hydra 3요소 | 씬 델리게이트 / 렌더 인덱스 / 렌더 델리게이트 |
| usdview 기본 실시간 렌더러 | HdStorm (Storm) |
| USD 오픈소스 공개 | 2016년 (Pixar) |
| AOUSD 결성 | 2023년, Pixar·Adobe·Apple·Autodesk·NVIDIA, Joint Development Foundation |

## 출처

- NVIDIA 공식 시험 페이지 (`SRC-EXAM`), NCA OpenUSD 스터디 가이드 (`SRC-GUIDE`, `SRC-GUIDE-PDF`)
- Learn OpenUSD 학습 모듈: [Setting the Stage](https://docs.nvidia.com/learn-openusd/latest/stage-setting/index.html) (`SRC-TR-STAGE-SETTING`), [Creating Composition Arcs](https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/index.html) (`SRC-TR-ARCS`), [Asset Structure](https://docs.nvidia.com/learn-openusd/latest/asset-structure/index.html) (`SRC-TR-ASSET-STRUCTURE`), [Data Exchange](https://docs.nvidia.com/learn-openusd/latest/data-exchange/index.html) (`SRC-TR-DATA-EXCHANGE`), [Asset Modularity and Instancing](https://docs.nvidia.com/learn-openusd/latest/asset-modularity-instancing/index.html) (`SRC-TR-MODULARITY`)
- [What Is LIVERPS?](https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/strength-ordering/what-is-liverps.html) (`R12`), [Value Resolution](https://docs.nvidia.com/learn-openusd/latest/beyond-basics/value-resolution.html) (`R13`), [Hydra](https://docs.nvidia.com/learn-openusd/latest/beyond-basics/hydra.html) (`R18`), [UsdGeom Stage Linear Units](https://openusd.org/release/api/group___usd_geom_linear_units__group.html) (`R24`), [AOUSD](https://aousd.org/) (`R22`), [AOUSD 결성 보도자료](https://www.linuxfoundation.org/press/announcing-alliance-for-open-usd-aousd) (`SRC-AOUSD-PR`)


## 기술 조건을 함께 확인하기

- 비활성 프림은 직접 조회할 수 있어도 기본 순회에서는 제외됩니다. 비활성 조상 아래 자식은 합성되지 않을 수 있습니다.
- Property Stack은 기여 스펙의 진단 목록입니다. 실제 값 출처는 질의 시간과 값 해소 정보를 함께 확인합니다.
- 이름 있는 배리언트 선택은 세트당 최대 하나이며, 작성된 선택과 적용 가능한 폴백이 없으면 대안은 합성되지 않습니다.
- upAxis의 표준 폴백 Y는 사이트 설정으로 변경될 수 있습니다. metersPerUnit 폴백은 0.01입니다. timeCodesPerSecond는 framesPerSecond 등의 폴백 조건도 확인합니다.
- 클래식 Hydra의 역할 구분과 Hydra 2의 씬 인덱스 구조를 혼동하지 않습니다. 전체 스테이지 평탄화와 로컬 레이어 스택 평탄화도 구분합니다.
- 참고: [OpenUSD Glossary](https://openusd.org/release/glossary.html), [Attribute API](https://openusd.org/release/api/class_usd_attribute.html), [VariantSet API](https://openusd.org/release/api/class_usd_variant_set.html).
