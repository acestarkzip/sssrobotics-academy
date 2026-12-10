# OpenUSD Associate 보충 학습 자료

S급로봇연구소 아카데미의 NVIDIA-Certified Associate: OpenUSD Foundations and Workflows (NCA-OFW) 대비 **보충 학습 자료**입니다. 앱 콘텐츠 팩(`content/`)의 레슨·문제와 함께 쓰도록 만들었습니다.

> 본 자료는 S급로봇연구소가 자체 제작한 학습 자료이며 NVIDIA 공식 교육 서비스가 아닙니다. 실제 시험 문항이나 출제 범위를 단정하지 않으며 합격을 보장하지 않습니다. 시험 정보는 2026-12-10 기준이므로 응시 전 [NVIDIA 공식 시험 페이지](https://www.nvidia.com/en-us/learn/certification/openusd-foundations-workflows-associate/)를 확인하세요.

## 구성

| 파일 | 업무 | 내용 |
|---|---|---|
| [01-exam-cram-summary.md](01-exam-cram-summary.md) | TASK 01 | 시험 직전 핵심 요약집: 공식 학습 목표 30개 요약, 영역별 필수 개념 체크리스트, 혼동 개념 비교표(43쌍), 작동 원리 8가지, 30초 체크 |
| [02-study-plans.md](02-study-plans.md) | TASK 02 | 7일 집중 / 14일 표준 / 30일 초보자 과정, 일자별 레슨·문제·풀이 전략, 취약 영역 복습법, 모의고사 세트 2개(각 55문항) |
| [03-exam-english-guide.md](03-exam-english-guide.md) | TASK 03 | 질문 패턴, OpenUSD 핵심 동사, 기술 영어 독해법, 부정형·조건형 질문 해석, 혼동 영어 표현 |
| [04-hands-on-guide.md](04-hands-on-guide.md) | TASK 04 | Stage·Prim, Attribute·Relationship, Layer·Composition, Reference·Payload, Variant Set, Python API·USDA, 로보틱스(UsdPhysics) 실습 |
| [05-faq.md](05-faq.md) | TASK 05 | 처음 공부하는 법, 학습 순서, 영어 시험 대비, 개념적 오해 17가지, 오답 복습 전략 |
| [tools/check_resources.py](tools/check_resources.py) | 검증 | ID 참조·학습 계획 범위·모의고사 구성 검사, 코드 예제 실행 |

## 콘텐츠 팩과의 관계

- 학습 목표 ID(`1.1` … `4.8`), 레슨 ID(`L-D1-01` …), 문제 ID(`Q-D1-001` …), 출처 ID(`R12`, `SRC-EXAM` …)는 콘텐츠 팩(`feature/openusd-content` 브랜치, PR #2)의 ID를 그대로 씁니다. 새 ID를 만들지 않았습니다.
- 한국어 용어 표기는 `content/glossary.json` 표준(오피니언, 타임 샘플, 배리언트, 릴레이션십, 어트리뷰트)을 따르고, 처음 나올 때 영어를 병기합니다.
- 이 폴더는 `content/`를 읽기만 하며 수정하지 않습니다. 앱 소스코드도 수정하지 않았습니다.
- 공식 출처: NVIDIA 시험 페이지, NCA OpenUSD 스터디 가이드 v0.4(잠정 블루프린트), Learn OpenUSD, openusd.org, AOUSD. URL은 `content/sources.json`과 같습니다.

## 검증

```shell
python3 -m pip install usd-core
python3 resources/openusd/tools/check_resources.py                 # content/ 가 있는 브랜치에서
python3 resources/openusd/tools/check_resources.py --content DIR   # 콘텐츠 팩 위치를 직접 지정
```

`content/`가 없는 브랜치(예: 현재 `main`)에서는 git의 `origin/feature/openusd-content` 또는 `origin/release/beta-integration`에서 콘텐츠 팩을 읽습니다.

검사 항목과 2026-12-10 결과 (`usd-core` 26.11, Python 3):

| 검사 | 결과 |
|---|---|
| 레슨·문제·출처 ID가 콘텐츠 팩에 존재 | 통과 |
| 요약집 목표 표의 레슨·문제가 해당 목표에 속함 | 통과 |
| 7/14/30일 계획이 각각 레슨 30개와 문제 200개를 모두 배정 | 통과 |
| 모의고사 A/B가 `mockExam` 구성(55문항, D1 15 · D2 14 · D3 13 · D4 13)과 일치하고 서로 겹치지 않음 | 통과 |
| TASK 04의 Python 예제 16개 실행 (블록 안 `assert`로 설명한 동작 확인) | 16개 통과 |
| TASK 04의 USDA 예제 3개 Sdf 파싱 | 3개 통과 |
| 합격 보장·실제 시험 문항 주장 금지 표현 검사 | 통과 |

**실행하지 못한 항목**: `usdview`, `usdcat`, `usdchecker`, `usdzip` 등 명령줄 도구(`usd-core`에 포함되지 않음), 물리 시뮬레이션 런타임(Isaac Sim 등), Omniverse 애플리케이션에서의 import 결과. 자세한 내용은 [04-hands-on-guide.md 8절](04-hands-on-guide.md#8-검증-결과와-실행하지-못한-항목)을 보세요.

## 앱 연동 참고 (Technical Lead용)

- 이 폴더는 Markdown만 담고 있어 앱 동작에 영향을 주지 않습니다.
- 앱에서 보여 주려면 Markdown 렌더링이 필요합니다. 문서 안의 `L-D1-01`, `Q-D1-001` 형식 ID는 앱의 레슨·문제 화면 링크로 바꿀 수 있습니다(정규식 `L-D[1-4]-\d{2}`, `Q-D[1-4]-\d{3}`).
- 모의고사 세트는 `02-study-plans.md`의 `<!-- mock:A -->` / `<!-- mock:B -->` 블록에서 문제 ID를 추출할 수 있습니다.
