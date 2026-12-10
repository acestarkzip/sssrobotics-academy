# LAB04 Material·UsdPreviewSurface

연계: PL-M02-03(머티리얼·바인딩), PL-M02-04(primvar 리더), PL-M02-05(진단) · 시험 과제 P8.2, P8.3, P8.4, P5.5/P6.4

## 학습 목표
- UsdPreviewSurface 머티리얼을 상수 색 또는 primvar 리더로 만든다.
- MaterialBindingAPI로 바인딩하고 상속·자손 우선 규칙을 확인한다.
- 셰이딩 네트워크와 바인딩 문제를 코드로 진단한다.

## 과제
1. `make_preview_material(...)`: 상수 diffuseColor 또는 `UsdPrimvarReader_float3`(varname, fallback) 연결.
2. `bind(prim, material, purpose)`: API 적용 후 바인딩.
3. `check_network(material)`: surface 연결, 셰이더 id, 알 수 없는 입력(Sdr 레지스트리와 비교), 리더 varname 검사.
4. `diagnose_look(mesh, purpose)`: 가시성, purpose, 바인딩 유무, 리더가 읽는 primvar 존재 여부.

## 결과물과 성공 기준
- `python3 test_lab04.py` → `LAB04 OK`.
- 루트 바인딩(Steel)이 상속되고, Pad는 자손 바인딩(Rubber)이 이김.
- varname에 `primvars:` 접두사, 오타, 바인딩 없음, 조상 invisible을 각각 검출.

## 한계
렌더러로 실제 이미지를 그려 색을 확인하지는 않았습니다. usd-core에는 렌더러(Storm 등)가 포함되지 않으므로, 이 실습의 검증은 데이터 구조 수준입니다.

## 도전 과제
- `UsdUVTexture` + `UsdPrimvarReader_float2(st)` 텍스처 머티리얼과 sourceColorSpace 검사.
- GeomSubset(familyName `materialBind`)으로 면 일부에만 고무 머티리얼 바인딩.
