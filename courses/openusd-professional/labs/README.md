# Professional 실습 (1차: PM01·PM02)

공통 환경: Python 3.10 이상, `pip install usd-core`. 운영체제 무관. 각 실습 폴더의 `test_labNN.py`를 실행하면 정답 코드를 검사하고 `LABNN OK`를 출력합니다.

```bash
python3 ../tools/run_labs.py        # 4개 실습 전체 실행, verification-log.json과 expected_output.txt 갱신
```

| ID | 폴더 | 연계 레슨 | 프로젝트 | 실행 검증 |
|---|---|---|---|---|
| LAB01 | [lab01-stage-inspector](lab01-stage-inspector/) | PL-M01-01, PL-M01-02, PL-M01-03 | PP1 1단계 | [verification-log.json](verification-log.json) |
| LAB02 | [lab02-prim-attribute-data](lab02-prim-attribute-data/) | PL-M01-02, PL-M01-03, PL-M01-04 | PP2 준비 | 〃 |
| LAB03 | [lab03-mesh-primvar](lab03-mesh-primvar/) | PL-M02-01, PL-M02-02, PL-M02-05 | PP3 1단계 | 〃 |
| LAB04 | [lab04-material-preview](lab04-material-preview/) | PL-M02-03, PL-M02-04, PL-M02-05 | PP3 2단계 | 〃 |

수업 운영 제안: 교육생에게는 README의 과제 설명과 `test_labNN.py`만 먼저 주고, 정답 파일(`inspect_stage.py`, `robot_parts.py`, `mesh_tools.py`, `looks.py`)은 제출 후 공개합니다.
