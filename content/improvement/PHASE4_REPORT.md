# 4차 개발 결과 보고서: 모의고사 6~10회 + 연습 문제 100문항

- 작성: Education Engineer (Claude) · 2026-12-12
- 브랜치: `feature/associate-content-phase4` (PR #34 브랜치 `claude/project-thread-mxe6lj` 위에 쌓음)
- 범위: `content/improvement/` 아래 콘텐츠·검사 도구만 수정. `index.html`, `cloud-config.js`, 번역기, 피드백 서버, PWA 관련 코드는 건드리지 않았습니다(`check_compat.py`가 확인).
- 병합·배포: 하지 않았습니다. 초안 PR로 검수를 요청합니다.

> 모든 문항은 아카데미가 공식 스터디 가이드의 과제 범위에 맞춰 자체 제작한 예상문제입니다. 실제 시험에 나온 문항을 옮기거나 재구성하지 않았고, NVIDIA가 제공한 문항도 아니며, 합격을 예측하거나 보장하지 않습니다. 이 문구는 `mock/mock-sets.json`의 note, `practice-extra/questions.extra.json`의 note, 두 미리보기 문서 머리말, `mock/MOCK_DESIGN.md`에 들어 있습니다.

## 1. 추가 문항 수

| 구분 | 이전 | 추가 | 현재 |
|---|---|---|---|
| 실전 모의고사 | 5회 275문항 | 6~10회 275문항 (`QM-06-001` ~ `QM-10-055`) | 10회 550문항 |
| 연습 문제 | 200문항 (v2) | 100문항 (`Q-D1-055`~`081`, `Q-D2-053`~`078`, `Q-D3-049`~`072`, `Q-D4-047`~`069`) | 300문항 |
| 합계 | 475 | **375** | 850 |

### 1-1. 모의고사 6~10회 구성 (회차마다 같음)

| 항목 | 값 |
|---|---|
| 문항 수·시간 | 55문항 · 60분 |
| 영역 | D1 15 · D2 14 · D3 13 · D4 13 (공식 비중 27/26/24/23%를 55문항에 반올림) |
| 난이도 | 초급 17 · 중급 27 · 고급 11 (영역별 D1 5/7/3, D2 4/7/3, D3 4/7/2, D4 4/6/3) |
| 학습 목표 | 30개 과제 모두 포함 |
| 정답 글자 | 회차마다 A·B·C·D 각 13~14개(20~30%), 같은 글자 3번 연속 없음 |
| 코드 실행 문항 | 6~10회 합계 19개 (실행 출력 = 정답 선택지) |

### 1-2. 연습 문제 추가 100문항 구성

| 항목 | 값 |
|---|---|
| 영역 | D1 27 · D2 26 · D3 24 · D4 23 |
| 학습 목표 | 30개 과제마다 2~4문항 (기존 5~8문항에 더해 과제당 7~12문항) |
| 난이도 | 초급 34 · 중급 48 · 고급 18 (기존 200문항 비율과 같음) |
| 정답 글자 | A 24 · B 25 · C 25 · D 26 |
| 코드 실행 문항 | 12개 |
| 위치 | `content/improvement/practice-extra/questions.extra.json` (기존 연습 200문항과 같은 스키마) |

### 1-3. 모든 문항에 들어 있는 것

영문 문제(`stem`)와 한글 문제(`stemKo`), 선택지 4개의 영문(`text`)과 한글(`textKo`), 정답(`answer`, `correct`), 선택지마다의 해설(`[정답] …` / `[오답 · 함정: 오해] …`, 45자 이상), 종합 해설(정답 · 왜 · 기억 팁 · 다시 볼 곳). '다시 볼 곳'은 교육 근거를 찾은 레슨의 단계 이름으로 자동 생성합니다.

## 2. 검증 결과

| 검사 | 결과 |
|---|---|
| `check_mock.py` (10회 550문항: 스키마, 작성 규칙, 회차 규격, 중복, 교육 근거) | 통과. 교육 근거 충분 550/550 |
| `check_practice_extra.py` (새 검사: 스키마, 작성 규칙, ID 연속성, 균형, 중복, 교육 근거) | 통과. 교육 근거 충분 100/100 |
| `mock_final_qa.py` (10회분으로 확장: 영역·난이도·정답 분포, 선택지 품질, 공식·유출 표현 금지) | 통과, 오류 0 |
| `check_compat.py` (학습 기록 호환성, 새 연습 팩·M1/M2 비교 추가) | PASS |
| `validate_content.py` (연습 300 + 모의고사 550 합친 팩) | OK |
| `run_code_examples.py` (합친 팩) | 115개 실행, 실패 0 |
| `verify_mock_behaviors.py` / `verify_pilot_behaviors.py` | 11/11, 13/13 |
| `verify_lesson_claims.py` / `verify_glossary_claims.py` | 35/35, 15/15 |
| `check_v2.py`, `check_pilot.py`, `check_study_plan.py` | 모두 OK |
| `content/tools/verify_usd_behaviors.py` (운영 콘텐츠) | 39/39 |
| `resources/openusd/tools/check_resources.py` | PASS |
| `tools/check-release.mjs`, `check-preview.mjs`, `check-pwa.mjs` (앱 릴리스 검사, 읽기만 함) | 모두 PASS |

### 2-1. 정답 검증 방법

- **코드 기반 (31문항):** 모의고사 19개, 연습 12개는 문항에 실행 코드가 있고, 빌드할 때 usd-core 26.11로 실행해 출력이 정답 선택지와 글자 그대로 같은지 확인합니다(다르면 빌드 실패). 예: LIVRPS에서 인헤릿이 레퍼런스를 이기는지, 아크 안의 아크 강도, 페이로드 언로드 후 자식 수, 배리언트 선택이 다른 인스턴스의 프로토타입 수, `Stage.Flatten()`과 `UsdUtils.FlattenLayerStack()`의 배리언트 보존 차이, `UsdUtils.ComputeAllDependencies`의 미해결 경로, `Sdf.Path.IsValidIdentifier` 명명 규칙.
- **문서 기반 (344문항):** 정답에 필요한 개념과 근거 문장을 문항마다 지정하고, 그 문장이 연결 레슨(공식 문서 출처를 단 v2 레슨)의 앱에 보이는 설명에 실제로 있는지 자동 대조했습니다. 근거가 다른 레슨에 있거나 없으면 빌드가 실패합니다. 대조표: `mock/coverage/MOCK_COVERAGE_REPORT.md`, `practice-extra/coverage/EXTRA_COVERAGE_REPORT.md`.
- 레슨에 적힌 동작 주장 35개와 용어집 주장 15개도 usd-core로 다시 재현했습니다.

### 2-2. 중복 검사

- 기준: 질문(코드 포함) 또는 질문+정답 문장의 단어열 유사도 0.72 이상이면 실패.
- 모의고사 6~10회: 연습 200문항과 1~5회, 앞 회차 전체와 비교. 가장 비슷한 쌍 0.71.
- 연습 추가 100문항: 기존 연습 200 + 모의고사 550 + 추가분끼리 비교(849문항). 가장 비슷한 쌍 0.71.
- 숫자로는 통과했지만 같은 개념을 같은 숫자로 묻는 문항 2개(타임코드 48 = 2초, Pixar 2016)는 직접 찾아 다른 개념 문항으로 바꿨습니다.
- 한 문항 안의 선택지끼리 85% 이상 비슷한 문장형 쌍 4건(`QM-07-055`, `QM-08-007`, `QM-08-012`, `QM-08-018`)을 고쳤습니다.

## 3. ID와 학습 기록 호환성

- 기존 연습 200문항, 레슨 30개, 모의고사 1~5회의 ID·정답·순서는 바꾸지 않았습니다. 새 문항은 새 ID만 씁니다.
- 새 연습 ID는 도메인별 기존 번호 다음부터 빈칸 없이 이어지고, 앱의 ID 형식 `Q-D[1-4]-ddd`에 맞습니다. 연습·모의고사 어느 ID와도 겹치지 않습니다.
- 앱 저장 구조(완료 레슨 ID, 오답·북마크 문항 ID)를 흉내 낸 검사에서 기존 기록이 100% 그대로 찾아집니다.

## 4. PR 의존 관계와 최신 main 충돌 확인 (2026-12-12)

```
main (969239f, 68개 커밋 앞섬)
 └ PR #15 feature/associate-content-improvement → main (초안)
    └ PR #34 claude/project-thread-mxe6lj → feature/associate-content-improvement (초안)
       └ 이번 PR feature/associate-content-phase4 → claude/project-thread-mxe6lj
```

- 이 브랜치에는 #15와 #34 브랜치가 모두 조상으로 들어 있습니다. #34를 먼저 검수·병합해야 이 PR의 차이만 보입니다.
- 최신 main과 시험 병합(`git merge-tree`)한 결과 충돌 0건입니다.
- main에는 Technical Lead가 PR #15 내용을 통합한 `content/associate-v2/`(연습 200, 모의고사 M1·M2 110, 레슨 30)가 들어가 있고, 앱은 이 폴더를 읽습니다. 이 PR은 `content/improvement/`만 바꾸므로 운영 화면에는 영향이 없습니다.

## 5. 변경 파일

| 파일 | 내용 |
|---|---|
| `content/improvement/mock/questions.mock.json` | 모의고사 550문항 (6~10회 275문항 추가, 7·8회 선택지 4건 수정) |
| `content/improvement/mock/mock-sets.json` | 10회 세트 정의, 자체 제작 예상문제 안내 |
| `content/improvement/mock/MOCK_PREVIEW.md` | 550문항 미리보기 (자동 생성) |
| `content/improvement/mock/coverage/*` | 550문항 교육 근거 대조 (자동 생성) |
| `content/improvement/mock/MOCK_FINAL_QA.md` | 10회분 최종 품질 검사 (자동 생성) |
| `content/improvement/mock/MOCK_DESIGN.md` | 상태·수량 갱신 |
| `content/improvement/practice-extra/questions.extra.json` | 연습 추가 100문항 (새 파일) |
| `content/improvement/practice-extra/PRACTICE_EXTRA_PREVIEW.md` | 100문항 미리보기 (새 파일) |
| `content/improvement/practice-extra/coverage/*` | 100문항 교육 근거 대조 (새 파일) |
| `content/improvement/tools/check_practice_extra.py` | 연습 추가분 검사 (새 파일) |
| `content/improvement/tools/check_compat.py` | 연습 추가분 검사, main의 M1/M2와 저장 답안 비교, 금지 파일 목록 보강 |
| `content/improvement/tools/mock_final_qa.py` | 회차 수에 맞게 보고 문구 자동화 |
| `content/improvement/PHASE4_REPORT.md` | 이 보고서 |

JSON은 손으로 고치지 않았습니다. 원본은 프로젝트 파일 `associate-improvement-build/`의 `mock_m6~m10*.py`, `px_d1~d4.py`이고, `build_mock.py`와 새 `build_practice_extra.py`가 생성합니다.

## 6. 미해결 문제

1. **앱 연결은 Technical Lead 작업이 필요합니다.** main의 `index.html`은 `content/associate-v2/`에서 연습 정확히 200개와 모의고사 정확히 110개(M1·M2)를 읽고, 합계 ID 310개를 확인합니다. 3~10회와 연습 100문항을 쓰려면 ① `associate-v2`로 옮기거나 경로 추가 ② 문항 수 검사(200/110/310) 변경 ③ `dedicatedMockForms`에 M3~M10 추가 ④ 저장 답안 ID 검사 `QM-0[12]`와 메모 ID 검사 `QM-0[1-9]`를 `QM-10`까지 받도록 넓히는 작업이 필요합니다.
2. **M2 미제출 답안 1문항.** `QM-02-029`의 선택지 B 한국어가 main(`associate-v2`)과 다릅니다(PR #34 용어 수정). 앱은 문항 내용의 해시로 미제출 답안을 묶으므로, 이 버전을 반영하면 그 문항에 저장된 미제출 답안만 다시 시작됩니다. 제출한 기록과 다른 문항에는 영향이 없습니다.
3. **main은 PR #34 이전 내용입니다.** `associate-v2`의 해설(연습 200, 모의고사 110)과 레슨 27개 설명이 이 브랜치(=#34 반영)와 다릅니다. 반영할지는 Technical Lead 판단이 필요합니다.
4. **난이도는 작성자 판단입니다.** 교육생 정답률이 쌓이면 다시 조정해야 합니다. 공식 시험의 난이도 분포는 공개되어 있지 않습니다.
5. **문서 기반 344문항의 공식 문서 직접 대조는 이번에 새로 하지 않았습니다.** 근거는 공식 출처를 달아 이미 검수한 v2 레슨 문장이며, 레슨 문장 자체는 1~3차에 공식 문서로 확인했습니다.
6. **사람 검수 대기.** 375문항 모두 자동 검사는 통과했지만 PM/TL 검수 전입니다.
