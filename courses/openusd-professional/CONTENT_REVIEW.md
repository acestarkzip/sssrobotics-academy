# 1차 콘텐츠 검수 보고서 (TASK05)

- 범위: PM01 레슨 4개, PM02 레슨 5개, 문항 60개, 실습 4개
- 검수일: 2026-12-10
- 실행 환경: Python 3.13.18, usd-core 0.26.11 (`Usd.GetVersion() == (0, 26, 11)`)
- 재현 명령: `python3 authoring/build_content.py && python3 tools/validate_content.py --run && python3 tools/run_labs.py`

## 1. 결과 요약

| 항목 | 결과 |
|---|---|
| 레슨 | 9개, 전부 영어 핵심 개념·한국어 설명·용어·코드·로봇 활용·주의점 포함 |
| 레슨 코드 예제 | 18개 실행 통과 (`code-verified`) |
| 문항 | 60개 (PD5 35, PD8 16, PD1 3, PD6 3, PD7 3) |
| 문항 검증 | `code-verified` 47개 (실행해 정답 확인), `doc-verified` 13개 (문서 대조) |
| 형식 | 코드 분석 27, 시나리오 27, 개념 6 |
| 난이도 | Beginner 7, Intermediate 38, Advanced 15 |
| 정답 위치 | A/B/C/D 각 15개, 같은 위치 정답 3개 연속 없음 |
| 실습 | LAB01–LAB04 테스트 4/4 통과, 실행 출력은 각 폴더 `expected_output.txt`, 로그는 `labs/verification-log.json` |
| `validate_content.py --run` | OK |

## 2. ID 교차참조

`tools/validate_content.py`가 매 빌드마다 확인합니다.

- 형식: `PL-M{mm}-{nn}`, `PQ-D{d}-{nnn}`, `PCX-M{mm}-{nn}-{a}`, `PSRC-*`, `P{d}.{n}`, `LAB0n`
- 레슨 `questionIds` ↔ 문항 `lessonIds` 양방향 일치
- 문항 `taskId`/`secondaryTaskIds`가 해당 레슨의 `taskIds` 안에 있음, 문항의 `domainId`가 `taskId`의 영역과 일치
- 모든 `sourceIds`, `labIds`, `associateLessonIds`, `prerequisiteLessonIds`가 실제로 존재
- **Associate와 독립**: Associate 콘텐츠(`origin/feature/openusd-content`의 `content/`)를 git에서 읽어 모든 ID를 대조, 겹치는 ID 0개. Associate 파일은 읽기만 했고 수정하지 않음

## 3. 공식 목표 커버리지

Study Guide 1.1.0 재대조 결과는 [05-official-recheck.md](05-official-recheck.md)에 있습니다. 1차 범위 과제 13개와 문항 수:

| 과제 | 문항 | 과제 | 문항 |
|---|---|---|---|
| P1.1 | 3 | P6.4 | 3 |
| P5.1 | 4 | P7.6 | 3 |
| P5.2 | 5 | P8.1 | 3 |
| P5.3 | 4 | P8.2 | 3 |
| P5.4 | 13 | P8.3 | 4 |
| P5.5 | 3 | P8.4 | 6 |
| P5.6 | 6 | | |

PD5 Data Modeling(6개 과제)과 PD8 Visualization(4개 과제)은 모든 과제가 1차에서 다뤄졌습니다. 나머지 42개 과제는 2차 이후 레슨에서 다룹니다(`curriculum.json`의 `status: planned`).

## 4. 선택지 길이 편향

Associate 3차 작업과 같은 기준(정답이 다른 선택지보다 1.15배 이상 길면 "뚜렷하게 가장 김")으로 검사합니다.

| 지표 | 영어 | 한국어 | 기준 |
|---|---|---|---|
| 정답이 가장 긴 선택지 | 13/60 (22%) | 15/60 (25%) | 30% 이하 (무작위면 25%) |
| 정답이 뚜렷하게 가장 김 | 0 | 0 | 15% 이하 |

`PQ-D8-001`은 선택지가 interpolation 토큰 이름 자체라 길이 검사에서 제외했습니다. 초안 단계에서 영어 기준 27개가 가장 길었고 17개가 뚜렷하게 길어서 오답을 구체화하고 정답을 줄여 고쳤습니다.

## 5. 기술 정확성

- 코드 분석 문항은 문항 코드를 그대로 실행하고, 출력이나 상태가 정답 선택지와 같은지 검사식으로 확인합니다. 시나리오 문항도 가능한 경우 별도 검사 코드를 실행합니다.
- 작성 중 실행으로 바로잡은 내용 (초안의 주장이 실제 동작과 달랐던 경우):
  - `Sdf.CreatePrimInLayer`로 만든 부모는 `over`라서 `Traverse()`가 그 아래 `def` 자식까지 건너뜀. 예제 PCX-M01-02-b를 부모 specifier를 `def`로 바꾸도록 수정
  - `Usd.Stage.Open(...).GetPrimAtPath(...)`처럼 스테이지를 변수에 담지 않으면 prim이 만료됨. 해당 문항 코드 3개 수정, 레슨 주의점에 추가
  - Sdf 레벨 `customData` 키에는 `:`를 쓸 수 없음. LAB02를 중첩 딕셔너리로 바꾸고 README에 설명
  - float32 정밀도 문항(PQ-D5-017)의 수치를 실제 오차(5000 부근 ulp 약 0.49 mm)에 맞게 조정
- `doc-verified` 13개는 실행으로 판정하기 어려운 설계 판단·도구 설치·렌더링 결과를 묻는 문항입니다: PQ-D5-003, 005, 009, 015, 021, 031, PQ-D6-001, PQ-D7-001, 003, PQ-D8-001, 003, 011, 013. 이 문항들은 "검증 완료"로 표시하지 않았습니다.

## 6. 번역·용어 검수

- 모든 레슨과 문항에 한국어 필드가 있음 (`stemKo`, 선택지 `textKo`, 정답·오답 해설 `explanationKo`, 레슨 `explanationKo`/`summaryKo`/`commonMistakesKo` 등) — 자동 검사로 빈 필드 0개
- 한국어 표기는 Associate 표준을 따름: 오피니언(‘의견’ 사용 안 함, 자동 검사), 타임 샘플, 배리언트, 릴레이션십, 어트리뷰트. API·토큰 이름(`faceVarying`, `UsdPreviewSurface`, `inputs:varname` 등)은 번역하지 않음
- 금지 표현(합격 보장, 기출, 덤프, NVIDIA 공식 문제 등) 0건. 문항은 모두 직접 작성했고 실제 시험 문항이나 덤프 사이트를 참고하지 않음

## 7. 한계와 후속 작업

- 렌더링 결과(색, 텍스처)는 usd-core에 렌더러와 usdview가 없어 화면으로 확인하지 못했습니다. 재질 실습과 문항은 네트워크 연결·스키마 값·Sdr 레지스트리 기본값까지만 실행으로 확인했습니다.
- Study Guide PDF는 이 환경에서 직접 내려받을 수 없어 웹 읽기 도구로 본문을 대조했습니다.
- 동작은 usd-core 26.11 기준입니다. 다른 버전에서는 경고 문구나 기본값이 다를 수 있습니다.
- 모의고사 A/B는 280문항이 모두 만들어진 뒤 고정 추출합니다(`curriculum.json`의 `mockExamPlan`, 현재 설계만).
- 기술 검토자(Technical Lead)의 사람 검수가 아직 없습니다.
