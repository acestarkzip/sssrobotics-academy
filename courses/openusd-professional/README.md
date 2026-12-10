# OpenUSD Professional 자격증 대비 과정 (설계안)

S급로봇연구소 아카데미의 **NVIDIA-Certified Professional: OpenUSD Development (NCP-OUSD)** 대비 과정 사전 조사·설계 결과입니다.

- 상태: **설계 초안 + 1차 콘텐츠(레슨 9/42, 문항 60/280, 실습 4개), Technical Lead 검토 대기**
- 조사일: 2026-12-10
- 본 과정은 S급로봇연구소의 자체 학습 자료이며 NVIDIA 공식 교육 서비스가 아닙니다. 시험 합격을 보장하지 않습니다.

## 문서

| 파일 | 내용 |
|---|---|
| [01-official-research.md](01-official-research.md) | TASK 01: 시험 개요, 영역 가중치, Study Guide 과제 55개 원문과 분석, Associate와의 차이, 출처 |
| [02-curriculum-design.md](02-curriculum-design.md) | TASK 02: 요청 주제 조정, 10개 모듈·42개 레슨, 학습 목표·시간·난이도 |
| [03-associate-bridge.md](03-associate-bridge.md) | TASK 03: Associate 30개 레슨과의 연결, 추가 개발 지식, 단계별 준비 전략 |
| [04-development-plan.md](04-development-plan.md) | TASK 04: 레슨 구성, 문제은행 280문항 계획, Python 실습 프로젝트, 한영 병행, 검증 방법, 모의고사, 위험 요소 |
| [curriculum.draft.json](curriculum.draft.json) | 위 설계의 기계 판독용 데이터 (영역·과제·모듈·레슨·프로젝트) |
| [examples/](examples/) | usd-core로 실행 검증한 Python 예제 12개와 검증 로그 |
| [05-official-recheck.md](05-official-recheck.md) | 1차 제작 전 Study Guide 1.1.0 재대조 (과제 55개·가중치·버전) |
| [content/](content/) | 1차 콘텐츠 JSON: 레슨 9개, 문항 60개, 출처, 커리큘럼, 검증 로그. 스키마는 [content/README.md](content/README.md) |
| [labs/](labs/) | 실습 LAB01–LAB04 (Stage Inspector, Prim/Attribute 데이터, Mesh/Primvar, UsdPreviewSurface 재질)와 실행 출력 |
| [CONTENT_REVIEW.md](CONTENT_REVIEW.md) | 1차 콘텐츠 검수 보고서 (교차참조, 커버리지, 편향, 기술 정확성, 번역) |
| [authoring/](authoring/) | 콘텐츠 원본(파이썬)과 `build_content.py`. JSON은 여기서 생성 |
| [tools/](tools/) | `run_examples.py`(예제 실행·로그), `check_design.py`(커버리지·ID 검사), `validate_content.py`(콘텐츠 검사), `run_labs.py`(실습 테스트) |

## 핵심 수치

- 시험: 120분, 60–70문항, USD 200, 영어, 8개 영역 (Composition 23% 최대, Customizing 6% 최소)
- 과제 55개 (중복 제거 시 44개) 전부 레슨에 매핑
- 학습 시간: 레슨 약 32시간 + 실습 약 24시간
- 예제: 12/12 실행 통과 (usd-core 26.11). C++·DCC·glTF 관련 내용은 미검증으로 표시
- 1차 콘텐츠: 레슨 코드 18/18, 문항 47개 실행 검증 + 13개 문서 대조, 실습 4/4 통과

## 작업 범위

이 폴더 밖의 파일(Associate 콘텐츠, 앱 코드)은 수정하지 않았습니다.
