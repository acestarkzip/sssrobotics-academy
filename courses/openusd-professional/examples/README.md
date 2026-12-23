# 실행 예제와 검증 기록

모든 예제는 usd-core만으로 실행되며, 각 파일은 assert로 결과를 확인한 뒤 `EXnn OK`를 출력합니다.

```bash
pip install usd-core
python3 tools/run_examples.py     # examples/verification-log.json 갱신
python3 tools/check_design.py     # 커리큘럼 데이터 일관성 검사
```

마지막 실행: 2026-12-10, Python 3.13.18, usd-core 26.11 (`Usd.GetVersion()` = 0.26.11), **12/12 통과**. 상세는 [verification-log.json](verification-log.json).

| ID | 파일 | 다루는 과제 | 상태 |
|---|---|---|---|
| EX01 | ex01_inspect_and_resolve.py | P5.4, P5.2, P1.8/P6.2 | 실행 검증 |
| EX02 | ex02_strength_and_offsets.py | P1.1, P1.3, P1.4, P1.6 | 실행 검증 |
| EX03 | ex03_primvars_extent_metadata.py | P5.1/P8.1, P5.6, P5.3/P7.6 | 실행 검증 |
| EX04 | ex04_preview_surface.py | P8.2, P8.3, P8.4, P5.5/P6.4 | 실행 검증 (렌더링 결과는 확인하지 않음) |
| EX05 | ex05_instancing.py | P1.2, P1.10/P2.5, P2.1–P2.4 | 실행 검증 |
| EX06 | ex06_changeblock_timing.py | P6.1 | 실행 검증 (측정 예: 2,000 프림 기준 약 12배, 환경마다 다름) |
| EX07 | ex07_diagnostics.py | P6.5, P6.3 | 실행 검증 (TfMallocTag·진단 델리게이트는 미포함) |
| EX08 | ex08_asset_resolution.py | P7.7, P6.3, P3.5/P7.5 개념 | 실행 검증 (커스텀 리졸버 자체는 C++이라 미포함) |
| EX09 | ex09_formats_and_delivery.py | P4.3/P7.3, P1.9 | 실행 검증 |
| EX10 | ex10_validator.py | P4.6, P7.2 | 실행 검증 |
| EX11 | ex11_converter_roundtrip.py | P4.7, P4.4/P7.4 개념, P4.1/P7.1 개념 | 실행 검증 (glTF 변환은 미포함) |
| EX12 | ex12_custom_kind_plugin.py | P3.3, P3.4·P5.3 플러그인 등록 | 실행 검증 |

## 이번 단계에서 실행하지 않은 것 (미검증)

- usdGenSchema로 스키마 코드 생성 (usd-core에 포함되지 않음)
- C++ 플러그인, 커스텀 AssetResolver, SceneIndex 플러그인, USD 소스 빌드 (P3.1, P3.2, P3.5, P3.7, P3.8)
- glTF 변환, MaterialX 매핑, DCC 라운드트립·임포터
- usdview, usdcat, usdchecker, usdzip 등 CLI 도구 (usd-core에 없음)
- 렌더러에서의 실제 색·머티리얼 표시
