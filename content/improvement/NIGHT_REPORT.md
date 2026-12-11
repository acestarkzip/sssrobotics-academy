# 야간 개발 결과 보고 (TASK 07)

- 작업 기간: 2026-12-11 22:49 ~ 2026-12-12 07:00 KST
- 브랜치: `claude/project-thread-mxe6lj` (PR #15 브랜치 `feature/associate-content-improvement` 위에 쌓음)
- 규칙 준수: index.html, data.js, sw.js, manifest.json, pwa.js와 tools/ 폴더는 수정하지 않았습니다. 변경은 `content/`와 `resources/`에만 있습니다. 문항 ID, 정답, 레슨 ID, 데이터 구조는 그대로입니다. 자동 병합과 배포는 하지 않았습니다.

## 1. 요약

| 항목 | 결과 |
|---|---|
| 수정한 레슨 수 | 0개 (30개 전부 검토, 기술 오류 없음) |
| 수정한 문제 수 | 475개 (연습 200 + 모의고사 275의 해설 "다시 볼 곳" 줄). 이 중 2개는 한국어 선택지도 수정. 정답 변경 0개 |
| 발견한 기술적 오류 | 레슨의 기술 오류 0건, 정답 오류 0건. 해설 위치 오류 475건, 영문-한국어 불일치 2건 (모두 수정) |
| 추가한 전문 용어 | 새 용어 32개 + 기존 용어 44개 보강 (사전 112개 → 144개) |
| 추가한 교육 콘텐츠 | 시험 영어 가이드 4개 절, 심화 실습 6개, 모의고사 최종 품질 보고서, 용어 사전 미리보기 |
| 검증 결과 | 자동 검사 18종 전부 통과 (3장) |

## 2. 작업별 결과

### TASK 01 기존 교육 콘텐츠 전수 검토

- **레슨 30개**: 개선 레슨의 기술 설명 35개를 usd-core 0.26.11로 직접 실행해 재현했습니다(35/35). 폴백 값, 보간, 레퍼런스·페이로드 동작, 배리언트, 평탄화, 인스턴싱, 강도 순서 등입니다. 검사 스크립트: `content/improvement/tools/verify_lesson_claims.py`.
- **공식 자료 대조**: LIVERPS 순서, USDZ 사양(무압축 zip, 64바이트 정렬, 읽기 전용, 첫 파일 = 기본 레이어), 파일 포맷 설명을 openusd.org와 NVIDIA Learn OpenUSD 문서로 다시 확인했습니다. 레슨 내용과 일치했습니다.
- **문항 475개**(연습 200 + 모의고사 275): 영문-한국어 숫자·코드 이름 일치, 부정 질문 번역, 중복 문항, 중복 선택지, 단정 표현을 자동 검사했습니다. 검사 스크립트: `content/improvement/tools/review_all.py`.
- **발견 1 (가장 큰 문제)**: 해설 끝의 "다시 볼 곳" 475개가 3차 작업에서 레슨을 개편하기 전의 문단 번호("본문 3번째 문단")나 앱에 보이지 않는 칸("헷갈리는 용어 비교")을 가리키고 있었습니다. 모두 지금 레슨의 단계 이름으로 바꿨습니다. 예: `다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 2단계 '서브레이어 순서'`. 475개 중 456개는 번호 단계, 19개는 핵심 용어·흔한 실수·스스로 확인 칸을 가리킵니다.
- **발견 2**: 모의고사 영문-한국어 의미가 다른 선택지 2개(QM-02-029 B, QM-03-028 B)를 고쳤습니다.
- 자동 검사에서 정보용으로만 표시한 "정답에 단정어가 든 선택지" 34개는 하나씩 읽고, 모두 내용상 맞는 단정이라 유지했습니다.

### TASK 02 문제 및 해설 품질 개선

- 위 "다시 볼 곳" 수정으로 해설마다 정확한 복습 위치가 생겼습니다.
- 475개 해설 모두 "정답 → 왜 그런가요? → 기억 팁 → 다시 볼 곳" 구조와, 선택지별 "[정답]" 또는 "[오답 · 함정: 오해 이름]" 설명을 갖추고 있음을 다시 확인했습니다. 같은 문장을 되풀이한 선택지 해설은 0개였습니다.
- 정답 위치는 바꾸지 않았습니다.

### TASK 03 OpenUSD 전문 용어 사전 확장

- `content/glossary.json` schema 1.0.0 → 1.1.0. 기존 필드(id, term, ko, displayKo, definitionKo, avoidKo, domainIds, lessonIds, sourceIds)와 ID G-001~G-112는 그대로입니다. 번역 기능이 쓰는 term·ko·displayKo·avoidKo도 바꾸지 않았습니다(호환성 검사로 확인).
- 새 **선택** 필드: `detailKo`(자세한 설명), `useCaseKo`(실무·로보틱스 사례), `examPhrases`(시험 영어 표현과 뜻), `compareWith`(혼동 개념과 차이).
- 기존 44개 용어에 새 필드 추가, 새 용어 32개(G-113~G-144) 추가: Specifier, Spec, Value resolution, Relocates, Instanceable, Model hierarchy, Xform/Xformable, Scope, Mesh, Primvar, Purpose, Visibility, Extent, Material binding, UsdPreviewSurface, CollectionAPI, Rigid body, Collider, Physics joint, timeCodesPerSecond, startTimeCode/endTimeCode, Asset path, Traverse, usdview, usdzip, FlattenLayerStack, ComputeAllDependencies, UsdValidation, UsdLux light, Camera, UsdSkel, Digital twin.
- 새 용어의 API 설명 15개를 usd-core로 재현했습니다(`tools/verify_glossary_claims.py`, 15/15).
- 읽기용 미리보기: `content/improvement/glossary/GLOSSARY_PREVIEW.md`. 스키마 설명: `content/README.md`.
- 참고: 앱은 현재 glossary.json을 화면에 쓰지 않습니다. 새 필드를 보여 줄지는 Technical Lead가 정할 부분입니다.

### TASK 04 시험 영어 학습 콘텐츠 개선 (`resources/openusd/03-exam-english-guide.md`)

- 5절 질문 유형별 분석: 아카데미 문항 475개를 9개 유형으로 나눠 개수, 알아보는 신호, 푸는 순서, 예제 문항을 정리했습니다. 실제 시험 비율이 아니라고 명시했습니다.
- 6절 혼동하기 쉬운 문법·연결 표현 14개와, 기술 문서에서 뜻이 좁아지는 일반 단어 10개(예문과 한국어 해설 포함).
- 7절 문장 구조 분석: 연습 문제 실제 영어 문장 10개를 구조, 해설, 정답 단서로 나눠 설명했습니다. 정답 근거는 문항 데이터와 대조했습니다.
- 8절 아카데미 문항에서 자주 나온 기술 단어 24개.

### TASK 05 OpenUSD 실습 콘텐츠 보강 (`resources/openusd/04-hands-on-guide.md` 8절)

| 실습 | 내용 |
|---|---|
| 8-1 | Inherits와 Specializes의 강도 차이 (같은 클래스 값이 레퍼런스에 이기고 지는 경우) |
| 8-2 | 문제 해결: 프로퍼티 스택, ResolveInfo, 비활성 프림, over 경로 오타, 컴포지션 쿼리 |
| 8-3 | Flatten, FlattenLayerStack, Export가 남기는 것과 없애는 것 |
| 8-4 | 납품 전 의존성 점검(ComputeAllDependencies)과 USDZ 패키징 |
| 8-5 | 로보틱스 컨베이어 셀: 시간, 강체·질량, 카메라, purpose, visibility, 컬렉션 |
| 8-6 | 디지털 트윈 팀 레이어: 편집 대상, 레이어 뮤트, 세션 레이어 |

- 6개 실습 모두 빈 폴더에서 독립 실행되고, 블록 안 `assert`로 설명과 실제 동작이 같은지 확인합니다. 문서 전체 Python 블록 22/22, USDA 블록 3/3 통과.
- usd-core에 없는 명령줄 도구(usdchecker, usdzip, usdtree)는 8-7절에 **"⚠ 검증하지 않은 예제"**로 따로 표시했습니다. 물리 시뮬레이션 실행도 하지 않았다고 적었습니다.

### TASK 06 모의고사 최종 품질 검사 (`content/improvement/mock/MOCK_FINAL_QA.md`)

- 5회 × 55문항 = 275문항. 회차마다 영역 15/14/13/13(공식 비중 27/26/24/23%를 55문항에 반올림), 30개 학습 목표 전부 포함, 난이도 17/27/11.
- 정답 분포: 회차마다 각 글자 13~15개(24~27%), 같은 글자 최대 2번 연속.
- 선택지 품질: 정답이 뚜렷하게 가장 긴 문항 0개(영어·한국어), "all/none of the above" 0개, 문장형 선택지 중복 0쌍. 코드 출력처럼 일부러 비슷하게 만든 선택지 문항 12개는 목록으로 남겼습니다.
- 공식 문항·유출 문항처럼 표현한 문장 0개. 모든 문항은 아카데미 자체 예상 문제입니다.
- 학습 목표 적합성: 275문항 모두 레슨 근거 "충분", 연습 문제와 최대 유사도 0.71(기준 0.72 미만).
- 남은 점: 사고 수준 분포가 회차마다 다릅니다(적용 9~17문항). 난이도는 작성자 판단이라 교육생 정답률로 다시 조정해야 합니다.

### 학습 기록 호환성 검증 (`content/improvement/tools/check_compat.py`)

앱(index.html)이 저장하는 값을 확인했습니다. 읽은 레슨은 레슨 ID, 오답과 저장한 문제는 문항 ID, 응시 기록은 점수 숫자로 저장합니다. 풀고 있는 시험의 답(미제출 답안)은 메모리에만 있고 저장되지 않습니다.

- origin/main(현재 교육생이 쓰는 콘텐츠)과 비교해 레슨 ID와 순서, 문항 ID 집합이 같습니다.
- 모든 레슨 ID와 문항 ID를 저장한 가상 교육생 기록이 개선본에서 100% 그대로 찾아집니다.
- 앱의 문제은행 검사(선택지 4개, 정답 1개, answer와 정답 표시 일치)와 레슨 검사를 연습, 개선본, 모의고사에 똑같이 돌려 모두 통과했습니다.
- 개선본(v2)은 정답 글자 균형을 맞추느라 187문항의 정답 글자가 main과 다릅니다. 기록에는 글자가 아니라 문항 ID만 저장되므로 기존 기록은 깨지지 않습니다. 다만 Technical Lead가 v2를 반영할 때 시험 도중에 콘텐츠를 바꾸지 않도록 배포 시점을 정해야 합니다(풀고 있는 세션은 이미 불러온 문항으로 끝까지 진행되므로 현재 구조에서도 문제는 없을 것으로 보입니다).
- 모의고사 문항 ID(QM-…)는 연습 문항 ID와 겹치지 않습니다.
- 용어 사전의 기존 112개 용어는 term, ko, displayKo, avoidKo가 바뀌지 않았습니다.

## 3. 검증 결과

| 검사 | 결과 |
|---|---|
| `content/improvement/tools/check_v2.py` | 통과 (근거 200/200) |
| `check_mock.py` | 통과 (5회 275문항, 근거 275/275, 코드 예제 84개 0 실패) |
| `check_pilot.py`, `check_study_plan.py` | 통과 |
| `review_all.py` | 통과 (정보용 단정어 34개, 검토 후 유지) |
| `verify_lesson_claims.py` | 35/35 |
| `verify_glossary_claims.py` | 15/15 |
| `verify_mock_behaviors.py` / `verify_pilot_behaviors.py` | 11/11 / 13/13 |
| `mock_final_qa.py` | 통과 |
| `check_compat.py` | 통과 |
| `content/tools/validate_content.py content` | 통과 (main 원본 문항의 길이 경고는 기존 그대로, v2에서 해결됨) |
| `content/tools/run_code_examples.py`, `verify_usd_behaviors.py` | 0 실패, 39/39 |
| `resources/openusd/tools/check_resources.py` | 통과 (Python 22, USDA 3) |
| `node tools/check-release.mjs`, `check-preview.mjs`, `check-pwa.mjs` | 통과 |

참고: `tools/check-preview.mjs`는 자료 문서 전체의 구분선(`---`) 개수를 23개로 고정해 검사합니다. 이 파일은 Technical Lead 담당이라 고치지 않고, 새로 쓴 절에 구분선을 넣지 않는 방식으로 맞췄습니다. 자료를 더 늘리려면 이 고정값을 Technical Lead가 조정해야 합니다.

## 4. 변경 파일 (PR #15 대비)

- `content/glossary.json` (용어 사전 1.1.0)
- `content/README.md` (용어 사전 스키마 설명)
- `content/improvement/v2/questions.json` (해설 "다시 볼 곳" 200개)
- `content/improvement/mock/questions.mock.json`, `MOCK_PREVIEW.md` (해설 275개, 선택지 2개)
- `content/improvement/mock/MOCK_FINAL_QA.md` (새 파일)
- `content/improvement/glossary/GLOSSARY_PREVIEW.md` (새 파일)
- `content/improvement/tools/` 새 검사 도구 5개: `verify_lesson_claims.py`, `review_all.py`, `verify_glossary_claims.py`, `mock_final_qa.py`, `check_compat.py`
- `resources/openusd/03-exam-english-guide.md`, `04-hands-on-guide.md`
- `content/improvement/NIGHT_REPORT.md` (이 문서)

생성 원본(직접 수정 금지 JSON의 원본 스크립트)은 프로젝트 파일 `associate-improvement-build/`에 있습니다: `where_fix.py`(다시 볼 곳), `glossary_ext.py`, `glossary_preview.py` 추가, `build_v2.py`·`build_mock.py`·`mock_m2.py`·`mock_m3.py` 수정.

## 5. 미완료 작업과 결정이 필요한 것

- **앱 반영은 하지 않았습니다.** 개선 레슨·문항(v2), 모의고사 5회, 용어 사전 새 필드를 앱에 연결하는 일은 Technical Lead 담당입니다. 현재 앱이 읽는 `content/lessons.json`, `content/questions.json`은 main과 같습니다.
- 모의고사 6~10회(275문항)와 연습 문항 +100은 아직 만들지 않았습니다(최종 목표 연습 300+ / 모의고사 10회 550).
- 난이도와 사고 수준 분포는 교육생 정답률 데이터가 생기면 다시 조정해야 합니다.
- usdview·명령줄 도구 예제와 Isaac Sim 시뮬레이션 결과는 이 환경에서 실행할 수 없어 검증하지 못했습니다.
- PR은 병합하지 않았습니다. 검수 후 결정해 주세요.
