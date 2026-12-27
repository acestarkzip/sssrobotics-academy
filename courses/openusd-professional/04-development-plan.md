# 04. 교육 콘텐츠 개발 계획 (TASK 04)

이 문서는 Technical Lead 승인 후 진행할 제작 계획입니다. 이번 PR에서는 레슨 본문과 문제은행을 만들지 않았습니다.

## 1. 전체 레슨 구성

- 10개 모듈 / 42개 레슨 (목록은 [02-curriculum-design.md](02-curriculum-design.md))
- 레슨 데이터는 Associate의 `content/lessons.json` 스키마를 그대로 따르고, 다음만 바꿉니다.

| 필드 | Associate | Professional |
|---|---|---|
| `id` | `L-D{d}-{nn}` | `PL-M{mm}-{nn}` |
| `domainId` / `objectiveIds` | `D1` / `1.1` | `moduleId` / `taskIds` (`P1.1` 등, 여러 영역 가능) |
| 신규 | — | `associateLessonIds` (선수 레슨), `exampleIds` (검증된 실행 예제), `apiRefs` (다루는 API 심볼) |
| 공통 유지 | title/titleKo, difficulty, estimatedMinutes, summaryEn/Ko, keyPointsEn, explanationKo, keyTerms, codeExamples, commonMistakesKo, confusingTermsKo, examPhrasesKo, sourceIds, questionIds | 동일 |

- 레슨 1개 구성: 개념 설명(한국어) → 핵심 영어 문장(시험 표현) → 실행 가능한 코드 예제 → 자주 하는 실수 → 확인 문제 3–5개 → 출처
- 앱 통합 방식(별도 과정 탭, 데이터 파일 위치)은 Technical Lead가 결정합니다. 콘텐츠는 `courses/openusd-professional/content/` 아래에 두는 것을 제안합니다.

## 2. 예상 문제은행 구성

### 2.1 영역별 문항 수 (총 280문항, 가중치 비례)

| 영역 | 가중치 | 문항 수 | 모의고사 1회분 |
|---|---:|---:|---:|
| PD1 Composition | 23% | 64 | 15 |
| PD2 Content Aggregation | 10% | 28 | 7 |
| PD3 Customizing USD | 6% | 18 | 4 |
| PD4 Data Exchange | 15% | 42 | 10 |
| PD5 Data Modeling | 13% | 36 | 8 |
| PD6 Debugging and Troubleshooting | 11% | 31 | 7 |
| PD7 Pipeline Development | 14% | 39 | 9 |
| PD8 Visualization | 8% | 22 | 5 |
| 합계 | 100% | 280 | 65 |

- 문항 ID: `PQ-D{영역번호}-{nnn}` (예: `PQ-D1-001`). 중복 과제(예: P1.8 = P6.2)는 문항마다 주 과제 1개를 정해 그 영역 수량에 넣고, `secondaryTaskIds`로 다른 영역을 표시합니다.
- 난이도 비율: Beginner 20% / Intermediate 45% / Advanced 35% (Associate보다 상향)
- 유형 비율(목표): 코드·USDA 읽기 및 결과 예측 40%, 시나리오 판단 35%, 개념·API 선택 25%
- 형식: 4지선다 단일 정답 기본. 공식 페이지가 문항 형식을 밝히지 않으므로, 복수 선택형은 공식 확인 후 도입합니다.
- 모든 문항: 영문 문제 + 한국어 해설, 오답별 해설, 공식 출처 URL, 검증 상태(`verified-by-run` / `verified-by-source` / `unverified`)
- 실제 시험 문항 복제, 덤프 사이트 참고 금지. "합격 보장", "NVIDIA 공식" 표현 금지 (Associate 규칙과 동일)
- Associate 3차 작업의 선택지 길이 편향 검사(15% 기준)를 그대로 적용합니다.

### 2.2 제작 순서

1차 PD1·PD5·PD8 (130문항, usd-core로 대부분 실행 검증 가능) → 2차 PD2·PD6 (59문항) → 3차 PD4·PD7·PD3 (99문항, DCC/C++ 관련은 출처 검증 위주)

## 3. Python 실습 프로젝트

공통 환경: Python 3.10+, `pip install usd-core`, 운영체제 무관. 각 프로젝트는 시작 코드 + 테스트(assert 또는 pytest) + 채점 기준을 제공합니다.

| ID | 프로젝트 | 학습 목표 | 결과물 | 성공 기준 | 기반 예제 | 검증 상태 |
|---|---|---|---|---|---|---|
| PP1 | 스테이지 인스펙터 CLI | 순회, 프로퍼티 조회, 프로퍼티 스택·ResolveInfo로 오피니언 출처 추적 | `inspect_stage.py <file> [--prim] [--attr]` | 제공된 5개 테스트 스테이지에서 각 어트리뷰트 값의 출처 레이어를 정확히 출력 | EX01, EX02 | 예제 실행 검증 완료, 프로젝트 코드 미작성 |
| PP2 | 로봇 에셋 빌더 | 레퍼런스/페이로드 패턴, 배리언트, kind, 메타데이터, 커스텀 kind 플러그인 | 그리퍼 2종 배리언트를 가진 component 에셋 생성기 | 검증기(PP4) 통과, 배리언트 전환 시 지오메트리 교체, 페이로드 언로드 가능 | EX02, EX03, EX12 | 예제 검증 완료, 프로젝트 미작성 |
| PP3 | 메시·룩 변환 파이프라인 | OBJ→USD 컨버터, primvar, extent, UsdPreviewSurface 바인딩, 라운드트립 충실도 | `obj2usd.py` + 충실도 리포트 | 왕복 후 점·면 수와 인덱스 일치, extent 정확, 머티리얼 바인딩 확인 | EX03, EX04, EX11 | 예제 검증 완료, 프로젝트 미작성 |
| PP4 | 에셋 검증기·경로 린터 | 가이드라인을 코드 규칙으로, 경로 이식성·해석 검사, UsdValidation 활용 | `validate_asset.py` (JSON 리포트) | 결함 10종을 심은 테스트 에셋에서 10개 모두 검출, 정상 에셋 오탐 0 | EX08, EX10 | 예제 검증 완료, 프로젝트 미작성 |
| PP5 | 대규모 씬 팩토리 | 씬그래프/포인트 인스턴싱 선택, 인스턴스 프록시 편집, SdfChangeBlock·Trace 측정 | 1만 개 객체 씬 생성기 + 성능 리포트 | 프로토타입 수 기대값 일치, ChangeBlock 적용 전후 측정 수치 제출 | EX05, EX06, EX07 | 예제 검증 완료, 프로젝트 미작성 |
| PP6 | 외부 전달 패키저 | 의존성 수집, flatten, USDZ, USDA/USDC 선택 | `package_asset.py` | 다른 폴더에서 열어도 미해석 경로 0, USDZ 열기 성공 | EX09 | 예제 검증 완료, 프로젝트 미작성 |
| PP7 | 커스터마이징 랩 (선택) | usdGenSchema로 스키마 생성, C++ 리졸버, SceneIndex 플러그인 | 빌드 가이드 + 샘플 플러그인 | 지정 USD 버전에 대해 빌드·로드 성공 | 없음 | **미검증** (소스 빌드 환경 필요, 이번 단계에서 실행하지 않음) |

## 4. 한영 병행 콘텐츠 제작 방안

- 시험이 영어로만 출제되므로 **문제와 선택지는 영어 원문을 기본**으로 하고, 한국어 번역(`stemKo`, `textKo`)과 한국어 해설을 함께 둡니다 (Associate 방식 유지).
- 레슨: 설명은 한국어, 핵심 문장(`keyPointsEn`, `examPhrasesKo`의 영어 표현)과 API 이름은 영어 그대로.
- 용어: Associate 표기 표준(오피니언, 타임 샘플, 배리언트, 릴레이션십, 어트리뷰트)을 따르고, Professional 신규 용어(primvar, 인스턴스 프록시, 프로토타입, 리졸버, 에디트 타깃, 체인지 블록 등)는 기존 `glossary.json`에 추가하는 별도 파일로 관리합니다. 코드 심볼(`UsdGeom.PrimvarsAPI` 등)은 번역하지 않습니다.
- 시험 영어 자료: Study Guide 과제 동사(Write, Implement, Identify, Explain)별 문제 유형 해설을 Associate의 `03-exam-english-guide.md` 형식으로 추가합니다.

## 5. 기술적 정확성 검증 방법

1. **코드 실행 검증**: 레슨·문항·프로젝트의 모든 Python 코드는 `tools/run_examples.py` 방식으로 격리 프로세스에서 실행하고, 결과를 `verification-log.json`에 버전(usd-core, Python)과 함께 기록합니다. 실행하지 못한 코드는 `unverified`로 표시하고 "검증 완료"로 쓰지 않습니다.
2. **USDA 스니펫 검증**: 문항 속 USDA는 `Sdf.Layer.ImportFromString`으로 파싱하고, 정답이 합성 결과에 의존하면 스테이지를 열어 값을 비교합니다.
3. **출처 검증**: 개념 문항마다 openusd.org API 문서 또는 Learn OpenUSD 페이지 URL과 확인일을 기록합니다.
4. **버전 고정**: 기준 버전을 usd-core 26.11로 고정하고, 버전에 따라 달라지는 API(예: UsdValidation, Python 열거형 이름)는 레슨에 명시합니다. 실제로 EX01 작성 중 `Usd.ResolveInfoSource.Default`가 아닌 `Usd.ResolveInfoSourceDefault`가 맞다는 것을 실행으로 확인해 수정했습니다.
5. **자동 검사**: `tools/check_design.py`(과제 커버리지, Associate ID 존재, 예제 검증 상태)를 문항·레슨 단계까지 확장합니다 (문항 수, 영역 비율, 길이 편향, 금지 표현).
6. **2단계 검토**: Education Engineer(작성·자동 검사) → Technical Lead(샘플 검수, 앱 통합 확인).

## 6. 모의고사 설계

- 2개 고정 세트(A, B), 각 65문항 / 120분 (실제 시험 60–70문항, 120분에 맞춤)
- 영역 배분: 2.1 표의 "모의고사 1회분" 열 (가중치 비례)
- 문제은행 280문항과 별도로 모의고사 전용 130문항을 만들지, 문제은행에서 고정 추출할지는 Technical Lead 결정 사항입니다. 권장: 문제은행에서 고정 추출 + 세트 간 중복 0 (Associate 모의고사 A/B 방식과 동일)
- 목표 점수: 공식 합격 기준이 공개되지 않았으므로 "70% 이상"을 자체 권장 기준으로만 안내합니다.
- 결과 화면: 영역별 정답률, 중복 과제(두 영역에 걸친 문항) 정답률, 문항당 평균 소요 시간

## 7. 기술적 위험 요소

| 위험 | 영향 | 대응 |
|---|---|---|
| Study Guide 개정 (현재 v1.1.0, 2025년 10월) | 과제 목록 변경 시 매핑 재작업 | 제작 착수 직전과 배포 전 재확인, 과제 ID를 데이터로 관리 |
| 문항 형식 미공개 | 앱 문항 유형 설계 영향 | 단일 정답 4지선다로 시작, 확인 후 확장 |
| C++ 전용 과제 (P3.1, P3.2, P3.5, P3.7, P3.8) | usd-core로 실행 검증 불가 | 개념·코드 읽기 문항 중심, 출처 검증, PP7은 선택 과제·미검증 표시 |
| DCC 의존 과제 (라운드트립, 임포터) | 특정 DCC 없이 실습 불가 | DCC 비의존 원리 + OBJ 컨버터 실습, DCC는 부록 |
| glTF 변환 도구가 usd-core에 없음 | P4.1/P7.1 실습 제한 | 데이터 매핑·충실도 검사 중심, 외부 변환기 사용은 부록(미검증 표시) |
| usd-core에 usdview·usdcat·usdchecker 없음 | Study Guide의 CLI 도구 실습 불가 | Python API 대응 기능으로 대체(Export, UsdValidation), CLI는 설명만 |
| API 버전 차이 | 교육생 환경과 예제 불일치 | 기준 버전 명시, 예제 실행 로그 공개 |
| Python 비경험 교육생 | 진도 지연 | 0단계 진단 + Python 보강 자료 |
| 권장 경력 2–3년 | 과정만으로 충분하다는 오해 | 안내 문구에 명시, 합격 보장 표현 금지 |

## 8. 우선순위와 선행 조건

| 순서 | 작업 | 선행 조건 |
|---|---|---|
| 0 | Technical Lead 커리큘럼 검토·승인 (본 PR) | — |
| 1 | 레슨/문항 스키마 확정, 앱 통합 위치 결정 | 0 |
| 2 | PM01–PM03 레슨 + PD1·PD5·PD8 문항 1차 (130) | 1 |
| 3 | PP1·PP3 실습 프로젝트 | 2 |
| 4 | PM04–PM06 레슨 + PD2·PD6 문항 (59) + PP2·PP5 | 2 |
| 5 | PM07–PM09 레슨 + PD3·PD4·PD7 문항 (99) + PP4·PP6 | 4 |
| 6 | 모의고사 A/B, 시험 영어 자료, 용어집 확장 | 5 |
| 7 | 전체 검증·검수 보고서, Study Guide 재확인 | 6 |
| 선택 | PP7 커스터마이징 랩 (소스 빌드 환경 마련 후) | 별도 승인 |
