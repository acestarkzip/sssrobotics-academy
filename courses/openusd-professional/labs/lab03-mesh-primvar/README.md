# LAB03 Mesh·Primvar

연계: PL-M02-01(primvar·보간), PL-M02-02(extent), PL-M02-05(시각 문제 진단) · 시험 과제 P5.1/P8.1, P5.6, P5.5/P6.4

## 학습 목표
- 메시 토폴로지(점, faceVertexCounts, faceVertexIndices)를 직접 작성한다.
- 보간별 필요한 값 개수를 계산하고 primvar를 검증한다.
- 점을 바꿀 때마다 extent를 같은 시간 샘플로 갱신한다.

## 과제
1. `make_box(stage, path, size)`: 점 8개·사각면 6개 박스, extent, `subdivisionScheme = none`.
2. `expected_count(mesh, interpolation)`: constant 1, uniform 면 수, vertex/varying 점 수, faceVarying 면-정점 수.
3. `check_primvars(mesh)`: 보간 유효성, 값 개수 × elementSize, 인덱스 범위 검사.
4. `set_points(mesh, points, time)`: points와 extent를 함께 작성.

## 결과물과 성공 기준
- `python3 test_lab03.py` → `LAB03 OK`.
- 정상 primvar 3종(uniform displayColor, 인덱스 uniform, faceVarying st) 문제 0건.
- 일부러 만든 오류 2건(vertex 값 6개, 범위 밖 인덱스) 검출.
- 시간 10에서 점을 늘린 뒤 extent와 월드 바운드가 함께 바뀜.

## 도전 과제
- 원기둥(실린더) 메시 생성기와 faceVarying UV.
- `normals`를 vertex/faceVarying으로 추가하고 개수 검증.
