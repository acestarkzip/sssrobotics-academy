# 3차 업무 결과 보고 (2026-12-11)

브랜치 `feature/associate-content-improvement`, PR #15(초안, 병합 금지). 산출물은 모두 `content/improvement/` 아래에 있고, 운영 파일(`content/*.json`, `resources/`, 앱 코드)은 수정하지 않았습니다. 레슨·문항 ID는 그대로이며 연습 문제와 모의고사 문항은 분리되어 있습니다.

| # | 업무 | 결과 | 확인 위치 |
|---|---|---|---|
| 1 | 모의고사 3~5회 165문항 | 3·4·5회 각 55문항. 회차마다 영역 15/14/13/13, 난이도 17/27/11, 30개 과제 전부, 정답 글자 20~30% | `mock/MOCK_PREVIEW.md` |
| 2 | 전용 모의고사 총 275문항 | 1~5회 275문항. 연습 200문항·다른 회차와 유사도 0.72 미만(최고 0.71). 코드 문항은 usd-core로 실행해 출력 = 정답 확인 | `mock/questions.mock.json`, `mock/mock-sets.json` |
| 3 | 나머지 27개 레슨 구조 개선 | 30개 레슨 모두 목표 → 핵심 3줄 → 쉬운 비유 → 단계(단계당 4문장 이하) → 그림으로 보기 → 스스로 확인 → 시험 영어. 보충 문단을 단계 안으로 통합 | `v2/LESSON_PREVIEW.md` |
| 4 | 7·14·30일 학습 전략 | 일차별 체크리스트 카드, ID·필드명 대신 레슨 제목과 앱 화면 구역, 예상 시간 자동 계산, 모의고사는 전용 회차 사용 | `study-plan/STUDY_PLAN.md` |
| 5 | 핵심 개념 도식 | 새 SVG 12개(기존 3개 포함 15개), 레슨별 매핑과 대체 텍스트 | `diagrams/`, `diagrams/diagrams-manifest.json` |
| 6 | 문항-레슨 교육 근거 재검증 | 연습 200/200, 모의고사 275/275 충분. 재검증 중 근거가 약했던 6곳은 레슨 본문을 보강 | `coverage/COVERAGE_REPORT.md`, `mock/coverage/MOCK_COVERAGE_REPORT.md` |

## 재검증에서 보강한 레슨 내용

- 스키마: `UsdGeom.Cube.Define()`이 그 타입의 프림을 정의(없으면 생성)한다는 설명
- 메타데이터: `active = false`는 자식까지 빠지지만 오피니언은 지워지지 않는다는 설명
- 레퍼런스와 페이로드: `stage.Unload()` 후 페이로드를 가진 프림은 남는다는 설명
- 오피니언 진단: 경로를 잘못 적은 over는 새 빈 프림 스펙을 만들 뿐이라는 설명
- 워크플로 다이어그램: 변경의 첫 영향은 바로 다음 소비자라는 설명
- 도구 호환성: 점검 항목은 하위 파이프라인이 기대는 기능에서 고른다는 설명

## 검사 (모두 통과)

```
python3 content/improvement/tools/check_v2.py .          # 연습 팩 + 레슨 구조 30개 + 교육 근거 200/200
python3 content/improvement/tools/check_mock.py .        # 모의고사 275 + 교육 근거 275/275
python3 content/improvement/tools/check_study_plan.py .  # 학습 전략
python3 content/improvement/tools/check_pilot.py .       # 시범본
```

## Technical Lead 결정이 필요한 것

1. 앱 레슨 스키마에는 그림 필드가 없습니다. SVG 도식을 앱에 넣을 방식(필드 추가 또는 본문 링크)은 `SCHEMA_PROPOSAL.md`와 함께 결정이 필요합니다.
2. 모의고사 회차(`mock-sets.json`)와 학습 전략(`study-plans.json`)을 앱이 읽는 방식.
3. `STUDY_PLAN.md`로 `resources/openusd/02-study-plans.md`를 교체할지 여부(이번 작업에서는 resources를 건드리지 않았습니다).
4. 앱 레슨 화면이 summaryKo·confusingTermsKo·examPhrasesKo를 표시하지 않는 문제(1차 감사부터 유지).
