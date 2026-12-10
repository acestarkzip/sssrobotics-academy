# Professional 콘텐츠 데이터 (`content/`)

NCP-OUSD 대비 과정의 레슨·문항·출처 데이터입니다. **이 폴더의 JSON은 직접 고치지 않습니다.** 원본은 [`../authoring/`](../authoring/)의 파이썬 파일이고, `python3 authoring/build_content.py`가 코드 예제와 문항 검증 코드를 실행한 뒤 JSON을 다시 만듭니다.

스키마는 Associate 콘텐츠 팩(`content/` on `feature/openusd-content`)을 바탕으로 하고, Professional에 필요한 필드만 추가했습니다. Associate와 ID가 겹치지 않도록 모든 ID에 `P` 접두어를 붙입니다(`tools/validate_content.py`가 Associate 데이터를 git에서 읽어 충돌을 검사).

## 파일

| 파일 | 내용 |
|---|---|
| `lessons.json` | 1차 제작 레슨 9개 (PM01 4개, PM02 5개) |
| `questions.json` | 1차 문항 60개 (계획 280개 중) |
| `curriculum.json` | `curriculum.draft.json`에서 만든 과정 구조. 레슨별 `status`(produced/planned), 문항 수, 모의고사 추출 규칙 |
| `sources.json` | 출처 31개 (`PSRC-*`), 확인일 포함 |
| `verification-log.json` | 마지막 빌드에서 실행한 코드 예제·문항 검증 결과 |

## ID 체계

| 대상 | 형식 | 예 | Associate 대응 |
|---|---|---|---|
| 영역 | `PD1`–`PD8` (Study Guide 나열 순서) | `PD5` Data Modeling | `D1`–`D4` |
| 과제 | `P{d}.{n}` | `P5.4` | `1.1` 등 |
| 모듈 | `PM{mm}` | `PM01` | 없음 |
| 레슨 | `PL-M{mm}-{nn}` | `PL-M01-03` | `L-D{d}-{nn}` |
| 문항 | `PQ-D{d}-{nnn}` (영역 번호 기준) | `PQ-D8-012` | `Q-D{d}-{nnn}` |
| 코드 예제 | `PCX-M{mm}-{nn}-{a}` | `PCX-M02-01-a` | `CX-*` |
| 출처 | `PSRC-*` | `PSRC-SG` | `SRC-*` |
| 실습 | `LAB01`–`LAB04` (`../labs/`) | `LAB03` | 없음 |

## 레슨 (`lessons[]`)

Associate 레슨 필드(`id, title, titleKo, difficulty, estimatedMinutes, summaryEn, keyPointsEn, explanationKo, keyTerms, summaryKo, confusingTermsKo, examPhrasesKo, sourceIds`)에 다음을 추가했습니다.

| 필드 | 설명 |
|---|---|
| `moduleId`, `order` | 소속 모듈과 모듈 내 순서 |
| `taskIds` | 다루는 Study Guide 과제 (`P{d}.{n}`) |
| `prerequisiteLessonIds` | 선수 Professional 레슨 |
| `associateLessonIds` | 먼저 복습하면 좋은 Associate 레슨 (`L-D*`) |
| `codeExamples[]` | `{id, title, language, code, explanationKo, verification}`. `verification`은 `{status: "code-verified", usdCore, checkedOn}`. 실행하지 않은 예제는 넣지 않음 |
| `roboticsUseCaseKo` | 로봇·디지털 트윈 작업에서의 쓰임 |
| `commonMistakesKo` | 자주 하는 실수와 주의점 |
| `questionIds` | 이 레슨에 연결된 문항 (문항의 `lessonIds`와 상호 일치해야 함) |
| `labIds` | 연결 실습 |

## 문항 (`questions[]`)

| 필드 | 설명 |
|---|---|
| `id`, `domainId`, `taskId` | 대표 영역·과제 |
| `secondaryTaskIds` | 함께 평가하는 과제 (중복 과제 대응) |
| `lessonIds` | 근거 레슨 |
| `difficulty` | `Beginner` / `Intermediate` / `Advanced` |
| `type` | 현재 모두 `single-choice` |
| `format` | `code-analysis` / `scenario` / `concept` |
| `stem`, `stemKo` | 영어 원문과 한국어 번역 |
| `code` | 코드 분석 문항만: `{language, source}` |
| `options[]` | `{id, text, textKo, correct, explanationKo}`. 정답과 오답 모두 해설이 있음. 순서는 미리 섞어 저장 |
| `answer` | 정답 선택지 id (`correct: true`와 일치) |
| `explanationKo` | 문항 전체 해설 |
| `sourceIds`, `tags` | 출처, 검색용 태그 |
| `review` | `{status, methods, reviewedOn, noteKo}`. `code-verified`는 usd-core로 실행해 정답을 확인한 문항, `doc-verified`는 문서 대조만 한 문항 |

## 검증

```bash
python3 authoring/build_content.py        # 예제·문항 실행 후 JSON 생성
python3 tools/validate_content.py --run   # 구조·교차참조·편향·금지 표현 검사 + 코드 재실행
python3 tools/run_labs.py                 # 실습 4개 테스트
```

필요 환경: Python 3.10+와 `pip install usd-core` (검증은 usd-core 26.11, Python 3.13에서 수행).
