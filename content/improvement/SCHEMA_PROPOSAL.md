# 스키마 확장 제안 (lessons/questions v1.2.0, 추가형)

> 제안 문서입니다. 시범본은 이 제안을 쓰지 않고 기존 v1.1.0 스키마만 사용합니다. 채택 여부는 Technical Lead가 결정합니다.

## 원칙

- 기존 필드는 하나도 지우거나 바꾸지 않습니다. 새 필드는 모두 선택(optional)입니다.
- 새 필드를 모르는 앱은 지금처럼 `explanationKo`를 보여 주면 됩니다. 콘텐츠 빌드가 새 필드로부터 `explanationKo`를 계속 생성합니다.

## lessons.json

```jsonc
{
  // 기존 필드 전부 유지
  "goalKo": "강도 순서를 보고 어느 값이 이기는지 고를 수 있다",          // 레슨 목표 한 문장
  "analogyKo": { "title": "회사의 결재 권한", "body": "..." },            // 쉬운 비유
  "stepsKo": [ { "title": "레이어 스택 안에서", "body": "..." } ],        // 단계별 상세 (explanationKo를 구조화)
  "diagrams": [ { "id": "DG-D2-02-a", "file": "content/diagrams/L-D2-02-strength-ladder.svg",
                  "altKo": "...", "captionKo": "..." } ],                 // 도식
  "selfCheckKo": [ { "q": "...", "a": "..." } ],                          // 스스로 확인
  "timeBreakdown": { "readMinutes": 20, "codeMinutes": 6, "quizMinutes": 16 } // 시간 산정 근거
}
```

앱 표시 순서 제안: 목표 → 핵심 요약(`summaryKo`) → 비유 → 도식 → 단계 → 스스로 확인 → 용어 비교 → 시험 영어 → 코드 → 문제 시작.

## questions.json

```jsonc
{
  // 기존 필드 전부 유지
  "skill": "apply",                       // recall | understand | apply | analyze (시범본은 tags의 skill:로 대신함)
  "scope": "core",                        // core | advanced (코드 출력·API 세부는 advanced, 모의고사 비중 조절용)
  "lessonRef": { "lessonId": "L-D2-02", "stepIndex": 3 },   // '다시 볼 곳'을 앱이 링크로 표시
  "options[].misconceptionKo": "나중에 적용된 것이 이긴다"   // 오답이 대표하는 오해 이름 (시범본은 해설 첫머리 [오답 · 함정: ...]로 대신함)
}
```

## curriculum.json

```jsonc
{
  "scheduling": {
    // 기존 필드 유지
    "timeModel": { "koCharsPerMinute": 400, "minutesPerCodeExample": 3, "minutesPerQuestion": 2,
                   "minutesPerReviewQuestion": 3, "optionalLabMinutes": 15 }
  }
}
```

학습 전략 문서와 앱이 같은 시간 산정식을 쓰면 "하루 1시간 과정인데 실제로는 80분"인 문제가 생기지 않습니다.
