# 05. 공식 시험 범위 최종 대조 (6차 TASK 01)

- 대조일: **2026-12-10**
- 대상 문서: **NCP: OpenUSD Development Exam Study Guide 1.1.0** (© 2025 NVIDIA, 문서 코드 4379350, "Oct25") — [PSRC-GUIDE](https://dam-cdn.nvd.orangelogic.com/AssetLink/sjrg2vjhic7285sph487x53f5e54erf7.pdf)
- 시험 페이지: [PSRC-EXAM](https://www.nvidia.com/en-us/learn/certification/openusd-development-professional/) (120분, 60–70문항, USD 200, 영어, 원격 감독, 유효 2년)
- 대조 방법: Study Guide PDF 본문을 웹 조회 도구로 다시 읽어 과제 문장 55개를 번호와 함께 원문 그대로 추출하고, `curriculum.draft.json`의 `tasks[].textEn`과 한 줄씩 비교했습니다. 작업 환경의 네트워크 정책상 PDF 파일 자체는 내려받지 못했습니다.

## 결과

| 항목 | 결과 |
|---|---|
| 영역 수와 이름 | 8개, 이름 일치 (Composition, Content Aggregation, Customizing USD, Data Exchange, Data Modeling, Debugging and Troubleshooting, Pipeline Development, Visualization) |
| 영역별 가중치 | 23 / 10 / 6 / 15 / 13 / 11 / 14 / 8 = 100%. 시험 페이지와 Study Guide 모두 동일 |
| 과제 수 | 11 + 5 + 8 + 8 + 6 + 5 + 8 + 4 = **55개** 일치 |
| 과제 번호 | Study Guide 번호(1.1–8.4)가 본 과정 과제 ID(P1.1–P8.4)와 1:1 일치 |
| 과제 문장 | 55개 중 53개 글자 단위 일치. 4.4와 7.4는 원문이 둥근 따옴표(“round-trip”)를 쓰고 있어 데이터를 원문대로 수정 |
| 중복 과제 | 11쌍 확인 (1.8=6.2, 1.10=2.5, 3.5≈7.5, 3.6=4.5, 4.1=7.1, 4.3=7.3, 4.4≈7.4, 4.8=7.8, 5.1=8.1, 5.3=7.6, 5.5=6.4) |
| 레슨 매핑 | 42개 레슨이 55개 과제를 모두 커버 (`tools/check_design.py` OK) |

## 1차 제작 범위와 과제

| 레슨 | 과제 | 문항 수 |
|---|---|---:|
| PL-M01-01 모듈 지도와 개발 환경 | P5.4 | 6 |
| PL-M01-02 Usd·Sdf API, 에디트 타깃 | P5.4, P1.1 | 7 |
| PL-M01-03 프로퍼티 조회와 값 타입 | P5.4, P5.2 | 8 |
| PL-M01-04 커스텀 메타데이터 | P5.3, P7.6 | 7 |
| PL-M02-01 primvar와 보간 | P5.1, P8.1 | 7 |
| PL-M02-02 extent와 바운드 | P5.6 | 6 |
| PL-M02-03 UsdPreviewSurface와 바인딩 | P8.2, P8.3 | 7 |
| PL-M02-04 primvar 셰이딩 네트워크 | P8.4 | 6 |
| PL-M02-05 예상과 다른 시각 결과 | P5.5, P6.4 | 6 |

1차 범위의 공식 과제는 13개입니다 (55개 중 24%). Data Modeling(PD5) 6개 과제 전부와 Visualization(PD8) 4개 과제 전부가 포함되어, 두 영역(합계 21%)은 이번 배치로 레슨이 완성됩니다.

## 남은 확인 사항

- 문항 형식(단일/복수 선택)과 불합격 재응시 정책은 공식 페이지에 여전히 없습니다.
- Study Guide 버전이 바뀌면 이 문서와 `curriculum.draft.json`을 다시 대조합니다.
