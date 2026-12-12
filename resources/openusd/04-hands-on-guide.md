# TASK 04. OpenUSD 초보자 실습 가이드

> S급로봇연구소 아카데미 자체 제작 보충 자료입니다. NVIDIA 공식 교육 자료가 아니며, 실제 시험 문항을 담고 있지 않고 합격을 보장하지 않습니다.
> 개념 설명은 콘텐츠 팩 레슨(`L-D1-01` 형식)과 같은 용어를 씁니다. 처음 나오는 용어는 `한국어(English)` 형식으로 병기합니다.

## 이 가이드의 코드 검증 방식

- 공식 스터디 가이드 v0.4(2026-11-24)는 코딩·Python 부분을 선택 학습으로 두고, 프로그래밍과 API 메서드 이름 암기를 시험 범위 밖으로 둡니다. 이 실습은 개념을 눈으로 확인하는 용도이며, 시험 대비의 필수 과정은 아닙니다.

- 아래의 모든 ```python 블록과 ```usda 블록은 `usd-core` 26.11 (PyPI 패키지, Python 3)에서 **직접 실행 또는 파싱해 통과**했습니다. 검증 명령은 `python3 resources/openusd/tools/check_resources.py`입니다.
- 각 Python 블록은 **독립 실행형**입니다. 빈 임시 폴더에서 처음부터 끝까지 실행되며, 앞 블록의 결과에 의존하지 않습니다. 블록 안의 `assert` 문이 설명과 실제 동작이 같은지 확인합니다. 설명과 다르게 동작하면 검증 스크립트가 실패합니다.
- ```shell 블록(예: `usdview`, `usdcat`)은 **실행하지 않았습니다**. PyPI의 `usd-core` 패키지에는 명령줄 도구와 usdview가 포함되어 있지 않기 때문입니다. 실행하지 못한 항목은 [9. 검증 결과와 실행하지 못한 항목](#9-검증-결과와-실행하지-못한-항목)에 모아 두었습니다.

| 절 | 주제 | 관련 레슨 | 함께 풀 문제 (예) |
|---|---|---|---|
| 0 | 환경 준비 | - | - |
| 1 | Stage와 Prim 생성 | `L-D1-01`, `L-D1-07` | Q-D1-001, Q-D1-006, Q-D1-050 |
| 2 | Attribute와 Relationship, 타임 샘플 | `L-D1-02`, `L-D1-06` | Q-D1-012, Q-D1-016, Q-D1-041 |
| 3 | Layer와 Composition (서브레이어, 강도, 편집 대상) | `L-D2-01`, `L-D2-02`, `L-D2-05`, `L-D2-07` | Q-D2-010, Q-D2-034, Q-D2-049 |
| 4 | Reference와 Payload, 인스턴싱 | `L-D2-04`, `L-D4-06` | Q-D2-024, Q-D2-027, Q-D4-035 |
| 5 | Variant Set | `L-D2-06`, `L-D4-04` | Q-D2-043, Q-D2-044, Q-D4-021 |
| 6 | Python API와 USDA 예제 정리 | `L-D1-03`, `L-D1-05` | Q-D1-033, Q-D1-037 |
| 7 | 로보틱스 적용 사례 | `L-D1-04`, `L-D3-05`, `L-D3-07` | Q-D1-030, Q-D3-028, Q-D3-040 |
| 8 | 심화 실습: 강도 비교, 문제 해결, 평탄화, 납품 점검, 컨베이어 셀, 디지털 트윈 레이어 | 8절 표 참고 | 8절 표 참고 |

---

## 0. 환경 준비

```shell
python3 -m pip install usd-core
python3 -c "from pxr import Usd; print(Usd.GetVersion())"
```

- `usd-core`는 Pixar OpenUSD의 Python 바인딩(`pxr` 모듈)만 담은 패키지입니다. 이 가이드의 Python 예제는 이것만으로 충분합니다.
- 씬을 눈으로 보고 싶다면 usdview가 필요합니다. 설치 방법은 공식 안내 [Installing usdview and Setting Up Python](https://docs.nvidia.com/learn-openusd/latest/usdview-install-instructions.html) (`SRC-USDVIEW`)를 따르세요. 이 가이드에서는 usdview를 실행하지 않았습니다.

설치가 끝났다면 아래 코드로 확인합니다.

```python
from pxr import Usd, Sdf, UsdGeom
major, minor, patch = Usd.GetVersion()
print("OpenUSD", major, minor, patch)
assert (major, minor) >= (0, 24)
```

---

## 1. Stage와 Prim 생성

관련 레슨: `L-D1-01` 스테이지·레이어·프림·프로퍼티, `L-D1-07` 메타데이터

핵심 개념

- 스테이지(Stage)는 여러 레이어(Layer)의 오피니언(Opinion)을 합성한 **결과**입니다. `Usd.Stage.CreateNew("robot.usda")`는 새 루트 레이어(Root Layer) 파일을 만들고 그 위에 스테이지를 엽니다.
- 프림(Prim)은 `/World/Robot`처럼 경로(Path)로 주소가 매겨지는 씬 계층의 노드입니다.
- `def`는 프림을 정의하는 지정자(Specifier)입니다. 타입 이름(typeName)은 `Xform`, `Cube`, `Mesh` 같은 타입 스키마(IsA Schema)에서 옵니다.
- defaultPrim, upAxis, metersPerUnit은 **레이어 메타데이터(Layer Metadata)**입니다. 작성하지 않으면 UsdGeom은 metersPerUnit을 0.01(센티미터), upAxis를 Y로 해석합니다.

```python
from pxr import Usd, UsdGeom, Sdf

# 1) 새 스테이지 = 새 루트 레이어 파일
stage = Usd.Stage.CreateNew("robot_arm.usda")

# 2) 프림 정의: 경로 + 타입
world = UsdGeom.Xform.Define(stage, "/RobotArm")
base = UsdGeom.Cube.Define(stage, "/RobotArm/Base")
link1 = UsdGeom.Cube.Define(stage, "/RobotArm/Link1")

# 타입이 없는 프림도 만들 수 있습니다 (typeName이 빈 문자열)
sensors = stage.DefinePrim("/RobotArm/Sensors")
assert sensors.GetTypeName() == ""
assert base.GetPrim().GetTypeName() == "Cube"

# 3) 레이어 메타데이터: 작성 전에는 폴백 값
assert UsdGeom.GetStageMetersPerUnit(stage) == 0.01      # 미작성 시 센티미터
assert UsdGeom.GetStageUpAxis(stage) == UsdGeom.Tokens.y  # 미작성 시 Y-up

UsdGeom.SetStageMetersPerUnit(stage, UsdGeom.LinearUnits.meters)  # 1.0
UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.z)                     # 로봇/CAD에서 흔한 Z-up
stage.SetDefaultPrim(world.GetPrim())                               # 프림 경로 없이 레퍼런스될 대상

# 4) Xform 변환(Transform) 작성
UsdGeom.XformCommonAPI(link1).SetTranslate((0.0, 0.0, 0.5))

stage.GetRootLayer().Save()

# 5) 확인: 경로로 프림 찾기, 계층 순회
print([str(p.GetPath()) for p in stage.Traverse()])
assert stage.GetPrimAtPath("/RobotArm/Link1").IsValid()
assert not stage.GetPrimAtPath("/RobotArm/Link9").IsValid()   # 없는 경로는 유효하지 않은 프림

# 저장된 파일을 다시 열어도 같은 결과
reopened = Usd.Stage.Open("robot_arm.usda")
assert reopened.GetDefaultPrim().GetPath() == Sdf.Path("/RobotArm")
assert UsdGeom.GetStageMetersPerUnit(reopened) == 1.0
print(reopened.GetRootLayer().ExportToString())
```

위 코드가 저장하는 `robot_arm.usda`는 대략 아래와 같습니다. 텍스트 포맷(USDA)이라 사람이 읽고 비교(diff)할 수 있습니다.

```usda
#usda 1.0
(
    defaultPrim = "RobotArm"
    metersPerUnit = 1
    upAxis = "Z"
)

def Xform "RobotArm"
{
    def Cube "Base"
    {
    }

    def Cube "Link1"
    {
        double3 xformOp:translate = (0, 0, 0.5)
        uniform token[] xformOpOrder = ["xformOp:translate"]
    }

    def "Sensors"
    {
    }
}
```

자주 하는 실수

- `Usd.Stage.Open()`은 **기존 파일**을 엽니다. 새로 만들 때는 `CreateNew()`, 파일 없이 메모리에서 연습할 때는 `CreateInMemory()`를 씁니다.
- 레이어 하나와 스테이지 하나는 같은 것이 아닙니다. 프림 하나의 값을 여러 레이어가 함께 결정할 수 있습니다(3절).

---

## 2. Attribute와 Relationship

관련 레슨: `L-D1-02` 어트리뷰트와 릴레이션십, `L-D1-06` 기본값과 타임 샘플

핵심 개념

- 프로퍼티(Property)는 어트리뷰트(Attribute)와 릴레이션십(Relationship) 두 종류입니다.
- 어트리뷰트는 **타입이 있는 값**(double, float3, token, asset 등)을 담고, 기본값(Default Value)과 타임 샘플(Time Sample)을 가질 수 있습니다.
- 릴레이션십은 다른 프림이나 프로퍼티의 **경로**를 담습니다. 타임 샘플을 가질 수 없습니다.
- 기본값은 0프레임 값이 아닙니다. `attr.Get()`은 Default 시간 질의, `attr.Get(0)`은 숫자 시간 0 질의입니다.

### 2-1. 어트리뷰트, 커스텀 프로퍼티, 타임 샘플

```python
from pxr import Usd, UsdGeom, Sdf

stage = Usd.Stage.CreateInMemory()
joint = stage.DefinePrim("/Robot/Joint1", "Xform")

# 커스텀 프로퍼티는 네임스페이스를 붙여 이름 충돌을 피합니다 (L-D3-05)
max_torque = joint.CreateAttribute("sss:maxTorqueNm", Sdf.ValueTypeNames.Double)
max_torque.Set(35.0)                       # 시간과 무관한 기본값
assert max_torque.Get() == 35.0

# 관절 각도: 기본값 + 타임 샘플
angle = joint.CreateAttribute("sss:angleDeg", Sdf.ValueTypeNames.Double)
angle.Set(-1.0)                            # 기본값 (Default)
angle.Set(0.0, 0)                          # time code 0
angle.Set(90.0, 24)                        # time code 24

assert angle.Get() == -1.0                 # Default 질의 -> 기본값 (타임 샘플 무시)
assert angle.Get(0) == 0.0                 # 숫자 시간 -> 타임 샘플
assert angle.Get(12) == 45.0               # double은 샘플 사이를 선형 보간 (Linear)
assert angle.Get(100) == 90.0              # 마지막 샘플 뒤에서는 마지막 값 유지
assert angle.Get(Usd.TimeCode.Default()) == -1.0
assert angle.GetTimeSamples() == [0.0, 24.0]

# token처럼 보간할 수 없는 타입은 이전 값을 유지 (Held)
mode = joint.CreateAttribute("sss:mode", Sdf.ValueTypeNames.Token)
mode.Set("idle", 0)
mode.Set("pick", 24)
assert mode.Get(12) == "idle"

# 스테이지 보간 방식을 Held로 바꾸면 double도 계단식
stage.SetInterpolationType(Usd.InterpolationTypeHeld)
assert angle.Get(12) == 0.0

# timeCodesPerSecond: 미작성 시 24
assert stage.GetTimeCodesPerSecond() == 24.0
print("attribute checks passed")
```

### 2-2. 릴레이션십: 재질 바인딩과 '문자열 경로'의 차이

```python
from pxr import Usd, UsdGeom, UsdShade, Sdf

# 로봇 에셋: 그리퍼 패드에 고무 재질을 바인딩
asset = Usd.Stage.CreateNew("gripper.usda")
root = UsdGeom.Xform.Define(asset, "/Gripper")
asset.SetDefaultPrim(root.GetPrim())
pad = UsdGeom.Cube.Define(asset, "/Gripper/Pad")
rubber = UsdShade.Material.Define(asset, "/Gripper/Looks/Rubber")

# 릴레이션십: material:binding -> </Gripper/Looks/Rubber>
UsdShade.MaterialBindingAPI.Apply(pad.GetPrim()).Bind(rubber)

# 같은 경로를 문자열 어트리뷰트로 적은 경우 (관계가 아님)
pad.GetPrim().CreateAttribute("sss:materialPath", Sdf.ValueTypeNames.String).Set("/Gripper/Looks/Rubber")
asset.GetRootLayer().Save()

# 셀 씬에서 에셋을 다른 경로(/Cell/Gripper_01)로 레퍼런스
cell = Usd.Stage.CreateNew("cell.usda")
g = cell.DefinePrim("/Cell/Gripper_01")
g.GetReferences().AddReference("./gripper.usda")
pad_in_cell = cell.GetPrimAtPath("/Cell/Gripper_01/Pad")

rel = pad_in_cell.GetRelationship("material:binding")
assert rel.GetTargets() == [Sdf.Path("/Cell/Gripper_01/Looks/Rubber")]   # 새 위치로 리맵됨
text = pad_in_cell.GetAttribute("sss:materialPath").Get()
assert text == "/Gripper/Looks/Rubber"                                    # 문자열은 그대로 (리맵 안 됨)

bound, _ = UsdShade.MaterialBindingAPI(pad_in_cell).ComputeBoundMaterial()
assert bound.GetPath() == Sdf.Path("/Cell/Gripper_01/Looks/Rubber")

# 릴레이션십은 타임 샘플을 가질 수 없습니다: API에 시간 인자가 없음
assert not hasattr(rel, "GetTimeSamples")
print("relationship checks passed")
```

정리: **경로는 릴레이션십으로 저장해야** 레퍼런스(Reference)로 옮겨져도 따라옵니다. 이 차이는 문제 Q-D1-012에서 다룹니다.

---

## 3. Layer와 Composition

관련 레슨: `L-D2-01` 컴포지션 메커니즘, `L-D2-02` 강도 순서(LIVERPS), `L-D2-05` 비파괴 협업, `L-D2-07` 오피니언 진단

핵심 개념

- 서브레이어(Sublayer)는 레이어 전체를 **같은 경로**에 겹칩니다. 부서·팀별 워크스트림(Workstream)을 나눌 때 씁니다.
- 레이어 스택(Layer Stack) 안의 강도: 세션 레이어(Session Layer) > 루트 레이어 > `subLayers` 목록의 **앞쪽** > 뒤쪽.
- 아크 간 강도는 LIVERPS: Local > Inherits > VariantSets > Relocates > References > Payloads > Specializes. 예전 자료의 LIVRPS는 Relocates(E)를 뺀 표기입니다.
- 강도는 **구조**로 정해집니다. 파일을 나중에 저장했다고 이기지 않습니다.
- 편집은 항상 어떤 레이어에 기록됩니다. 그 레이어를 편집 대상(Edit Target)이라 하고, 기본값은 루트 레이어입니다.

### 3-1. 서브레이어 순서와 세션 레이어

```python
from pxr import Usd, Sdf, UsdGeom

# 팀별 레이어: layout(배치)과 sim(시뮬레이션 설정)이 같은 프림의 같은 값을 작성
layout = Sdf.Layer.CreateNew("layout.usda")
sim = Sdf.Layer.CreateNew("sim.usda")
for layer, value in ((layout, 1.0), (sim, 2.0)):
    st = Usd.Stage.Open(layer)
    prim = st.OverridePrim("/Cell/Robot_01")          # over: 정의하지 않고 오피니언만
    prim.CreateAttribute("sss:speedScale", Sdf.ValueTypeNames.Double).Set(value)
    layer.Save()

shot = Sdf.Layer.CreateNew("shot.usda")
shot.subLayerPaths = ["./sim.usda", "./layout.usda"]   # 앞쪽(sim)이 더 강함
shot.Save()

stage = Usd.Stage.Open("shot.usda")
UsdGeom.Xform.Define(stage, "/Cell/Robot_01")          # 루트 레이어에 def (값은 작성 안 함)
attr = stage.GetPrimAtPath("/Cell/Robot_01").GetAttribute("sss:speedScale")
assert attr.Get() == 2.0                               # sim이 목록 앞쪽 -> 승리

# 어떤 레이어가 기여하는지 강한 순서로 확인 (진단의 기본 도구)
stack = [spec.layer.identifier.split("/")[-1] for spec in attr.GetPropertyStack()]
print(stack)
assert stack == ["sim.usda", "layout.usda"]

# layout.usda를 '나중에' 다시 저장해도 강도는 바뀌지 않음
layout.Save(force=True)
check = Usd.Stage.Open("shot.usda")
assert check.GetPrimAtPath("/Cell/Robot_01").GetAttribute("sss:speedScale").Get() == 2.0

# 루트 레이어의 로컬 오피니언은 서브레이어보다 강함
attr.Set(3.0)                                          # 기본 편집 대상 = 루트 레이어(shot.usda)
assert stage.GetEditTarget().GetLayer() == stage.GetRootLayer()
assert attr.Get() == 3.0

# 세션 레이어는 루트보다 강하고, 루트 레이어를 저장해도 함께 저장되지 않음
with Usd.EditContext(stage, stage.GetSessionLayer()):
    attr.Set(9.0)
assert attr.Get() == 9.0
stage.GetRootLayer().Save()
reopened = Usd.Stage.Open("shot.usda", Usd.Stage.LoadAll)
assert reopened.GetSessionLayer().empty                # 새로 연 스테이지의 세션 레이어는 비어 있음
assert reopened.GetPrimAtPath("/Cell/Robot_01").GetAttribute("sss:speedScale").Get() == 3.0
print("layer strength checks passed")
```

### 3-2. 편집 대상으로 '내 레이어'에만 쓰기 (비파괴 협업)

```python
from pxr import Usd, Sdf

base = Sdf.Layer.CreateNew("asset_model.usda")       # 다른 팀 원본 (수정 금지)
st = Usd.Stage.Open(base)
st.DefinePrim("/Robot", "Xform").CreateAttribute("sss:colorId", Sdf.ValueTypeNames.Int).Set(1)
base.Save()

mine = Sdf.Layer.CreateNew("lighting_overrides.usda")  # 내 팀 레이어
root = Sdf.Layer.CreateNew("shot_root.usda")
root.subLayerPaths = ["./lighting_overrides.usda", "./asset_model.usda"]
root.Save()

stage = Usd.Stage.Open("shot_root.usda")
stage.SetEditTarget(Usd.EditTarget(mine))            # 이후 편집은 mine에 기록
stage.GetPrimAtPath("/Robot").GetAttribute("sss:colorId").Set(7)
mine.Save()

assert stage.GetPrimAtPath("/Robot").GetAttribute("sss:colorId").Get() == 7
# 원본 레이어는 그대로
assert base.GetAttributeAtPath("/Robot.sss:colorId").default == 1
# 내 레이어에는 def가 아니라 over(희소 오버라이드)만 생김
assert mine.GetPrimAtPath("/Robot").specifier == Sdf.SpecifierOver
print(mine.ExportToString())
```

### 3-3. Inherits로 '한 번 고쳐 여러 곳 반영'

```python
from pxr import Usd, Sdf

stage = Usd.Stage.CreateInMemory()
# 클래스 프림: class 지정자, 직접 렌더/순회 대상이 아님
cls = stage.CreateClassPrim("/_class_SensorMount")
cls.CreateAttribute("sss:tiltDeg", Sdf.ValueTypeNames.Double).Set(15.0)

mounts = []
for i in range(3):
    m = stage.DefinePrim(f"/Cell/Robot_{i:02d}/SensorMount", "Xform")
    m.GetInherits().AddInherit("/_class_SensorMount")
    mounts.append(m)

assert all(m.GetAttribute("sss:tiltDeg").Get() == 15.0 for m in mounts)

cls.GetAttribute("sss:tiltDeg").Set(20.0)            # 한 곳만 수정
assert all(m.GetAttribute("sss:tiltDeg").Get() == 20.0 for m in mounts)

mounts[1].GetAttribute("sss:tiltDeg").Set(5.0)       # 개별 로컬 오버라이드 (Local > Inherits)
assert [m.GetAttribute("sss:tiltDeg").Get() for m in mounts] == [20.0, 5.0, 20.0]

# 클래스 프림은 기본 Traverse에 나오지 않음
assert "/_class_SensorMount" not in [str(p.GetPath()) for p in stage.Traverse()]
print("inherits checks passed")
```

이 패턴은 Q-D2-022(40개 센서 마운트의 공통 틸트 각도)와 같은 구조입니다.

---

## 4. Reference와 Payload

관련 레슨: `L-D2-04` 레퍼런스와 페이로드, `L-D4-06` 대규모 씬 확장성

핵심 개념

- 레퍼런스(Reference)는 다른 레이어의 프림을 **원하는 경로에** 가져옵니다. 같은 에셋을 여러 위치에 배치할 수 있습니다. 프림 경로를 생략하면 대상 레이어의 defaultPrim을 씁니다.
- 페이로드(Payload)는 로드/언로드할 수 있는 레퍼런스입니다. LIVERPS에서 References보다 약합니다.
- `Usd.Stage.Open()`은 기본적으로 **모든 페이로드를 로드**합니다. `Usd.Stage.LoadNone`으로 열면 로드하지 않습니다.
- `instanceable = true`인, 컴포지션이 같은 프림들은 프로토타입(Prototype)을 공유합니다. 레퍼런스만으로는 공유되지 않습니다.

### 4-1. 로봇 에셋을 셀에 두 번 배치하고 하나만 오버라이드

```python
from pxr import Usd, UsdGeom, Sdf

# 에셋 파일: defaultPrim 필수 (프림 경로 없이 레퍼런스하려면)
asset = Usd.Stage.CreateNew("ur_robot.usda")
root = UsdGeom.Xform.Define(asset, "/Robot")
asset.SetDefaultPrim(root.GetPrim())
UsdGeom.Cube.Define(asset, "/Robot/Base")
root.GetPrim().CreateAttribute("sss:payloadKg", Sdf.ValueTypeNames.Double).Set(5.0)
asset.GetRootLayer().Save()

cell = Usd.Stage.CreateNew("work_cell.usda")
UsdGeom.Xform.Define(cell, "/Cell")
for name, x in (("Robot_01", 0.0), ("Robot_02", 2.0)):
    r = UsdGeom.Xform.Define(cell, f"/Cell/{name}")
    r.GetPrim().GetReferences().AddReference("./ur_robot.usda")   # defaultPrim(/Robot) 사용
    UsdGeom.XformCommonAPI(r).SetTranslate((x, 0.0, 0.0))

# 한 대만 가반하중 변경: 셀 레이어(Local)가 레퍼런스보다 강함
cell.GetPrimAtPath("/Cell/Robot_02").GetAttribute("sss:payloadKg").Set(10.0)
cell.GetRootLayer().Save()

assert cell.GetPrimAtPath("/Cell/Robot_01/Base").IsValid()       # 에셋 내용이 새 경로에 나타남
assert cell.GetPrimAtPath("/Cell/Robot_01").GetAttribute("sss:payloadKg").Get() == 5.0
assert cell.GetPrimAtPath("/Cell/Robot_02").GetAttribute("sss:payloadKg").Get() == 10.0
# 원본 에셋 파일은 바뀌지 않음 (비파괴)
src = Usd.Stage.Open("ur_robot.usda")
assert src.GetPrimAtPath("/Robot").GetAttribute("sss:payloadKg").Get() == 5.0

# defaultPrim이 없는 파일을 경로 없이 레퍼런스하면 해석되지 않음
nodp = Usd.Stage.CreateNew("no_default.usda"); nodp.DefinePrim("/Thing"); nodp.GetRootLayer().Save()
p = cell.DefinePrim("/Cell/Broken")
p.GetReferences().AddReference("./no_default.usda")
assert len(p.GetChildren()) == 0 and not p.GetTypeName()
# 프림 경로를 명시하면 해석됨
p2 = cell.DefinePrim("/Cell/Fixed")
p2.GetReferences().AddReference("./no_default.usda", "/Thing")
print("reference checks passed")
```

### 4-2. 페이로드로 무거운 데이터 로드 제어

```python
from pxr import Usd, UsdGeom, Sdf

# 무거운 고해상도 메시가 있다고 가정한 레이어
heavy = Usd.Stage.CreateNew("robot_highres.usda")
hr = UsdGeom.Xform.Define(heavy, "/Robot")
heavy.SetDefaultPrim(hr.GetPrim())
UsdGeom.Mesh.Define(heavy, "/Robot/HighResMesh")
heavy.GetRootLayer().Save()

asset = Usd.Stage.CreateNew("robot_asset.usda")
r = UsdGeom.Xform.Define(asset, "/Robot")
asset.SetDefaultPrim(r.GetPrim())
Usd.ModelAPI(r.GetPrim()).SetKind("component")       # 식별 정보는 페이로드 바깥에
r.GetPrim().GetPayloads().AddPayload("./robot_highres.usda")
asset.GetRootLayer().Save()

# 1) 기본 열기: 페이로드 로드됨
s1 = Usd.Stage.Open("robot_asset.usda")
assert s1.GetPrimAtPath("/Robot/HighResMesh").IsValid()

# 2) LoadNone: 페이로드 미로드, 그래도 kind는 보임
s2 = Usd.Stage.Open("robot_asset.usda", Usd.Stage.LoadNone)
robot = s2.GetPrimAtPath("/Robot")
assert not s2.GetPrimAtPath("/Robot/HighResMesh").IsValid()
assert robot.HasAuthoredPayloads() and not robot.IsLoaded()
assert Usd.ModelAPI(robot).GetKind() == "component"

# 3) 필요한 부분만 로드 / 언로드 (작업 집합 조절)
s2.Load("/Robot")
assert s2.GetPrimAtPath("/Robot/HighResMesh").IsValid()
s2.Unload("/Robot")
assert not s2.GetPrimAtPath("/Robot/HighResMesh").IsValid()
print("payload checks passed")
```

### 4-3. 인스턴싱: 같은 랙 100개

```python
from pxr import Usd, UsdGeom, Sdf

asset = Usd.Stage.CreateNew("rack.usda")
r = UsdGeom.Xform.Define(asset, "/Rack")
asset.SetDefaultPrim(r.GetPrim())
UsdGeom.Cube.Define(asset, "/Rack/Shelf")
asset.GetRootLayer().Save()

def build(instanceable):
    st = Usd.Stage.CreateInMemory()
    for i in range(100):
        p = st.DefinePrim(f"/Warehouse/Rack_{i:03d}", "Xform")
        p.GetReferences().AddReference("./rack.usda")
        p.SetInstanceable(instanceable)
    return st

plain = build(False)
assert len(plain.GetPrototypes()) == 0          # 레퍼런스만으로는 공유 안 됨

inst = build(True)
assert len(inst.GetPrototypes()) == 1           # 100개가 프로토타입 1개 공유
root0 = inst.GetPrimAtPath("/Warehouse/Rack_000")
shelf0 = inst.GetPrimAtPath("/Warehouse/Rack_000/Shelf")
assert root0.IsInstance() and shelf0.IsInstanceProxy()

# 인스턴스 루트는 편집 가능 (위치 등)
UsdGeom.XformCommonAPI(UsdGeom.Xform(root0)).SetTranslate((1.0, 0.0, 0.0))

# 인스턴스 프록시(하위 프림)는 직접 편집할 수 없음
try:
    shelf0.CreateAttribute("sss:label", Sdf.ValueTypeNames.String).Set("A")
    edited = True
except Exception:
    edited = False
assert edited is False
print("instancing checks passed")
```

---

## 5. Variant Set

관련 레슨: `L-D2-06` 배리언트 세트, `L-D4-04` 도구 호환성(Flatten)

핵심 개념

- 배리언트 세트(Variant Set)는 이름 있는 대안(배리언트, Variant)의 묶음이며, **세트당 하나만** 선택됩니다.
- 배리언트 선택(Variant Selection)은 메타데이터 오피니언이라 더 강한 레이어에서 바꿀 수 있습니다.
- 공통 내용은 배리언트 **밖에**, 차이점만 안에 둡니다.
- `Stage.Flatten()`은 선택된 배리언트만 구워 넣고 다른 대안을 없앱니다.

```python
from pxr import Usd, UsdGeom, Sdf

asset = Usd.Stage.CreateNew("robot_gripper.usda")
robot = UsdGeom.Xform.Define(asset, "/Robot").GetPrim()
asset.SetDefaultPrim(robot)
UsdGeom.Cube.Define(asset, "/Robot/Flange")          # 공통 장착 플랜지: 배리언트 밖

vset = robot.GetVariantSets().AddVariantSet("gripper")
for name in ("two_finger", "suction"):
    vset.AddVariant(name)
    vset.SetVariantSelection(name)
    with vset.GetVariantEditContext():               # 이 블록의 편집은 배리언트 안에 기록
        if name == "two_finger":
            UsdGeom.Cube.Define(asset, "/Robot/Flange/FingerL")
            UsdGeom.Cube.Define(asset, "/Robot/Flange/FingerR")
            robot.CreateAttribute("sss:gripForceN", Sdf.ValueTypeNames.Double).Set(40.0)
        else:
            UsdGeom.Cylinder.Define(asset, "/Robot/Flange/SuctionCup")
            robot.CreateAttribute("sss:vacuumKpa", Sdf.ValueTypeNames.Double).Set(-60.0)

vset.SetVariantSelection("two_finger")              # 에셋의 기본 선택
asset.GetRootLayer().Save()

# 셀에서 레퍼런스한 뒤, 셀 레이어에서 선택만 바꿈 (Local > 에셋 안의 선택)
cell = Usd.Stage.CreateNew("cell_variants.usda")
r1 = cell.DefinePrim("/Cell/Robot_01"); r1.GetReferences().AddReference("./robot_gripper.usda")
r2 = cell.DefinePrim("/Cell/Robot_02"); r2.GetReferences().AddReference("./robot_gripper.usda")
r2.GetVariantSets().GetVariantSet("gripper").SetVariantSelection("suction")

assert cell.GetPrimAtPath("/Cell/Robot_01/Flange/FingerL").IsValid()
assert not cell.GetPrimAtPath("/Cell/Robot_01/Flange/SuctionCup").IsValid()
assert cell.GetPrimAtPath("/Cell/Robot_02/Flange/SuctionCup").IsValid()
assert cell.GetPrimAtPath("/Cell/Robot_02/Flange").IsValid()       # 공통 부분은 양쪽 모두
assert r1.GetVariantSets().GetVariantSet("gripper").GetVariantNames() == ["suction", "two_finger"]

# Flatten: 선택된 배리언트만 남고 배리언트 세트 자체가 사라짐
flat = cell.Flatten()
flat_robot2 = flat.GetPrimAtPath("/Cell/Robot_02")
assert len(flat_robot2.variantSets) == 0
assert flat.GetPrimAtPath("/Cell/Robot_02/Flange/SuctionCup") is not None
assert flat.GetPrimAtPath("/Cell/Robot_02/Flange/FingerL") is None
print("variant checks passed")
```

위 코드가 저장하는 `robot_gripper.usda`의 내용입니다(`ExportToString()` 출력과 같음). `custom`은 스키마에 정의되지 않은 사용자 프로퍼티라는 표시입니다.

```usda
#usda 1.0
(
    defaultPrim = "Robot"
)

def Xform "Robot" (
    variants = {
        string gripper = "two_finger"
    }
    prepend variantSets = "gripper"
)
{
    def Cube "Flange"
    {
    }

    variantSet "gripper" = {
        "suction" {
            custom double sss:vacuumKpa = -60

            over "Flange"
            {
                def Cylinder "SuctionCup"
                {
                }
            }
        }
        "two_finger" {
            custom double sss:gripForceN = 40

            over "Flange"
            {
                def Cube "FingerL"
                {
                }

                def Cube "FingerR"
                {
                }
            }
        }
    }
}
```

---

## 6. Python API와 USDA 예제 정리

관련 레슨: `L-D1-03` 파일 포맷, `L-D1-05` 스키마

### 6-1. 자주 쓰는 Python API 한눈에 보기

| 하고 싶은 일 | API | 메모 |
|---|---|---|
| 새 스테이지 / 기존 열기 / 메모리 | `Usd.Stage.CreateNew(path)`, `Usd.Stage.Open(path)`, `Usd.Stage.CreateInMemory()` | `Open(path, Usd.Stage.LoadNone)`은 페이로드 미로드 |
| 타입 있는 프림 정의 | `UsdGeom.Xform.Define(stage, path)` | 스키마 클래스의 `Define` |
| 일반 프림 / over / class | `stage.DefinePrim`, `stage.OverridePrim`, `stage.CreateClassPrim` | 지정자 def / over / class |
| 어트리뷰트 | `prim.CreateAttribute(name, Sdf.ValueTypeNames.Double)` | `Set(v)`, `Set(v, time)`, `Get()`, `Get(time)` |
| 릴레이션십 | `prim.CreateRelationship(name)` | `AddTarget(path)`, `GetTargets()` |
| 레퍼런스 / 페이로드 | `prim.GetReferences().AddReference(file, primPath)` / `prim.GetPayloads().AddPayload(...)` | 프림 경로 생략 시 defaultPrim |
| 서브레이어 | `layer.subLayerPaths.append(path)` | 앞쪽이 더 강함 |
| 배리언트 | `prim.GetVariantSets().AddVariantSet(name)` | `GetVariantEditContext()` 안에서 내용 작성 |
| API 스키마 적용 | `UsdPhysics.RigidBodyAPI.Apply(prim)` | `apiSchemas` 메타데이터에 기록, 타입은 그대로 |
| 편집 대상 | `stage.SetEditTarget(layer)`, `Usd.EditContext(stage, layer)` | 기본은 루트 레이어 |
| 기여 레이어 확인 | `attr.GetPropertyStack()`, `prim.GetPrimStack()` | 강한 순서 |
| 평탄화 | `stage.Flatten()` / `UsdUtils.FlattenLayerStack(stage)` | 전자는 모든 아크, 후자는 레이어 스택만 |
| 텍스트로 보기 | `layer.ExportToString()` | 디버깅에 유용 |

### 6-2. 파일 포맷: 인코딩은 강도와 무관

```python
from pxr import Usd, Sdf

st = Usd.Stage.CreateNew("part.usda")
st.DefinePrim("/Part", "Xform").CreateAttribute("sss:id", Sdf.ValueTypeNames.Int).Set(42)
st.GetRootLayer().Save()

# 같은 내용을 바이너리(crate) 포맷으로 내보내기
st.GetRootLayer().Export("part.usdc")
# .usd 확장자는 텍스트/바이너리 어느 쪽도 가능 (여기서는 usdc 인코딩으로 지정)
st.GetRootLayer().Export("part.usd", args={"format": "usdc"})

for path in ("part.usda", "part.usdc", "part.usd"):
    s = Usd.Stage.Open(path)
    assert s.GetPrimAtPath("/Part").GetAttribute("sss:id").Get() == 42

with open("part.usda", "rb") as f:
    assert f.read(8) == b"#usda 1."           # 텍스트
with open("part.usdc", "rb") as f:
    assert f.read(8) == b"PXR-USDC"           # 바이너리 crate 헤더
with open("part.usd", "rb") as f:
    assert f.read(8) == b"PXR-USDC"
print("format checks passed")
```

USDZ 패키지는 명령줄 도구 `usdzip` 대신 Python `UsdUtils.CreateNewUsdzPackage`로 만들 수 있습니다.

```python
from pxr import Usd, UsdGeom, UsdUtils, Sdf
import zipfile

st = Usd.Stage.CreateNew("deliver.usda")
st.SetDefaultPrim(UsdGeom.Xform.Define(st, "/Robot").GetPrim())
st.GetRootLayer().Save()

assert UsdUtils.CreateNewUsdzPackage(Sdf.AssetPath("deliver.usda"), "deliver.usdz")
with zipfile.ZipFile("deliver.usdz") as z:
    infos = z.infolist()
    assert all(i.compress_type == zipfile.ZIP_STORED for i in infos)   # 비압축 저장
    print([i.filename for i in infos])
pkg = Usd.Stage.Open("deliver.usdz")
assert pkg.GetPrimAtPath("/Robot").IsValid()
```

### 6-3. 타입 스키마와 API 스키마

```python
from pxr import Usd, UsdGeom, UsdPhysics

stage = Usd.Stage.CreateInMemory()
link = UsdGeom.Cube.Define(stage, "/Robot/Link1").GetPrim()

UsdPhysics.RigidBodyAPI.Apply(link)
UsdPhysics.CollisionAPI.Apply(link)
UsdPhysics.MassAPI.Apply(link).CreateMassAttr(2.5)

assert link.GetTypeName() == "Cube"                       # 타입은 그대로 (IsA는 하나)
assert list(link.GetAppliedSchemas()) == ["PhysicsRigidBodyAPI", "PhysicsCollisionAPI", "PhysicsMassAPI"]
assert link.HasAPI(UsdPhysics.RigidBodyAPI)

# 다중 적용(multiple-apply) API 스키마: 인스턴스 이름이 붙음
Usd.CollectionAPI.Apply(link, "grippable")
assert "CollectionAPI:grippable" in link.GetAppliedSchemas()

# 폴백 값: 작성하지 않아도 스키마가 주는 값
cube = UsdGeom.Cube(link)
assert cube.GetSizeAttr().Get() == 2.0 and not cube.GetSizeAttr().HasAuthoredValue()
print(stage.GetRootLayer().ExportToString())
```

### 6-4. 손으로 쓰는 USDA: 로봇 셀 전체

아래 USDA는 지금까지 배운 요소(레이어 메타데이터, def/over/class, 어트리뷰트, 릴레이션십, 레퍼런스, 페이로드, 배리언트, 인헤릿, instanceable)를 한 파일에 모은 예시입니다. 참조하는 외부 파일(`./ur_robot.usda` 등)이 없어도 **구문 파싱**은 통과합니다. 외부 파일까지 합성하려면 4절 코드로 파일을 먼저 만드세요.

```usda
#usda 1.0
(
    defaultPrim = "Cell"
    metersPerUnit = 1
    upAxis = "Z"
    timeCodesPerSecond = 24
    startTimeCode = 0
    endTimeCode = 48
    subLayers = [
        @./sim_setup.usda@,
        @./layout.usda@
    ]
)

class "_class_SensorMount"
{
    double sss:tiltDeg = 15
}

def Xform "Cell" (
    kind = "assembly"
)
{
    def Xform "Robot_01" (
        prepend references = @./ur_robot.usda@
        variants = {
            string gripper = "suction"
        }
    )
    {
        double3 xformOp:translate = (0, 0, 0)
        uniform token[] xformOpOrder = ["xformOp:translate"]

        def Xform "SensorMount" (
            prepend inherits = </_class_SensorMount>
        )
        {
            rel sss:targetConveyor = </Cell/Conveyor>
        }
    }

    def Xform "Conveyor" (
        prepend payload = @./conveyor_highres.usda@
    )
    {
        double sss:speedMps.timeSamples = {
            0: 0,
            24: 0.5,
        }
    }

    def Xform "Pallet_000" (
        instanceable = true
        prepend references = @./pallet.usda@
    )
    {
    }

    over "Lights"
    {
    }
}
```

---

## 7. 로보틱스 적용 사례

관련 레슨: `L-D1-04` 표현 가능한 데이터 영역, `L-D3-05` 확장 결정, `L-D3-07` 에셋 가이드라인

### 7-1. UsdPhysics로 2링크 로봇 팔 기술하기

중요: USD는 물리 데이터를 **기술(describe)**할 뿐, 시뮬레이션을 **실행(execute)**하지 않습니다. 아래 파일을 물리를 지원하지 않는 뷰어에서 열면 모양은 보이지만 관절은 움직이지 않습니다(Q-D1-027, Q-D1-030).

```python
from pxr import Usd, UsdGeom, UsdPhysics, Sdf, Gf

stage = Usd.Stage.CreateNew("two_link_arm.usda")
UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.z)
UsdGeom.SetStageMetersPerUnit(stage, 1.0)
UsdPhysics.SetStageKilogramsPerUnit(stage, 1.0)

arm = UsdGeom.Xform.Define(stage, "/Arm")
stage.SetDefaultPrim(arm.GetPrim())
UsdPhysics.ArticulationRootAPI.Apply(arm.GetPrim())          # 관절 체인의 루트

scene = UsdPhysics.Scene.Define(stage, "/PhysicsScene")
scene.CreateGravityDirectionAttr(Gf.Vec3f(0, 0, -1))
scene.CreateGravityMagnitudeAttr(9.81)

def make_link(name, z):
    link = UsdGeom.Cube.Define(stage, f"/Arm/{name}")
    link.CreateSizeAttr(0.1)
    UsdGeom.XformCommonAPI(link).SetTranslate((0, 0, z))
    UsdPhysics.RigidBodyAPI.Apply(link.GetPrim())
    UsdPhysics.CollisionAPI.Apply(link.GetPrim())
    UsdPhysics.MassAPI.Apply(link.GetPrim()).CreateMassAttr(1.0)
    return link

base = make_link("Base", 0.05)
link1 = make_link("Link1", 0.3)
link2 = make_link("Link2", 0.6)

# 관절은 메시의 속성이 아니라 '별도 프림' + body0/body1 릴레이션십
def make_revolute(name, body0, body1, axis, lo, hi):
    j = UsdPhysics.RevoluteJoint.Define(stage, f"/Arm/Joints/{name}")
    j.CreateBody0Rel().SetTargets([body0.GetPath()])
    j.CreateBody1Rel().SetTargets([body1.GetPath()])
    j.CreateAxisAttr(axis)
    j.CreateLowerLimitAttr(lo)   # degrees
    j.CreateUpperLimitAttr(hi)
    drive = UsdPhysics.DriveAPI.Apply(j.GetPrim(), "angular")
    drive.CreateStiffnessAttr(1000.0)
    drive.CreateDampingAttr(50.0)
    return j

base.GetPrim().CreateAttribute("sss:note", Sdf.ValueTypeNames.String).Set("fixed to table in real cell")
j1 = make_revolute("Shoulder", base, link1, "Y", -90.0, 90.0)
j2 = make_revolute("Elbow", link1, link2, "Y", -120.0, 120.0)

# 로봇 고유 데이터: 기존 스키마에 없으면 네임스페이스 커스텀 프로퍼티 (L-D3-05)
arm.GetPrim().CreateAttribute("sss:maxPayloadKg", Sdf.ValueTypeNames.Double).Set(3.0)
arm.GetPrim().SetCustomDataByKey("sss:assetOwner", "robotics-team")   # 주석일 뿐, 강제력 없음

stage.GetRootLayer().Save()

# 검증
s = Usd.Stage.Open("two_link_arm.usda")
shoulder = UsdPhysics.RevoluteJoint(s.GetPrimAtPath("/Arm/Joints/Shoulder"))
assert shoulder.GetBody0Rel().GetTargets() == [Sdf.Path("/Arm/Base")]
assert shoulder.GetBody1Rel().GetTargets() == [Sdf.Path("/Arm/Link1")]
assert shoulder.GetAxisAttr().Get() == "Y"
assert s.GetPrimAtPath("/Arm/Link1").HasAPI(UsdPhysics.RigidBodyAPI)
assert UsdPhysics.GetStageKilogramsPerUnit(s) == 1.0
joints = [p.GetPath().name for p in s.Traverse() if p.IsA(UsdPhysics.Joint)]
assert joints == ["Shoulder", "Elbow"]
print("physics description checks passed:", joints)
```

이 파일을 Isaac Sim 같은 물리 지원 애플리케이션에서 열면 관절이 시뮬레이션될 수 있지만, **실제 동작은 해당 애플리케이션의 UsdPhysics 지원 범위와 버전에 따라 다릅니다.** 이 가이드에서는 물리 시뮬레이션을 실행하지 않았습니다.

### 7-2. 에셋 가이드라인(계약) 자동 점검

`L-D3-07`의 '계약'을 코드로 간단히 점검하는 예입니다. 실제 파이프라인에서는 `usdchecker`나 UsdValidation 프레임워크를 함께 씁니다.

```python
from pxr import Usd, UsdGeom, Kind

def check_asset(path):
    problems = []
    st = Usd.Stage.Open(path)
    layer = st.GetRootLayer()
    if not layer.HasDefaultPrim():
        problems.append("defaultPrim 없음")
    if not st.HasAuthoredMetadata("metersPerUnit"):
        problems.append("metersPerUnit 미작성 (폴백 0.01로 해석됨)")
    if not st.HasAuthoredMetadata("upAxis"):
        problems.append("upAxis 미작성 (폴백 Y로 해석됨)")
    dp = st.GetDefaultPrim()
    if dp and not Usd.ModelAPI(dp).GetKind():
        problems.append("루트 프림 kind 없음")
    for p in st.Traverse():
        if " " in p.GetName():
            problems.append(f"공백이 있는 이름: {p.GetPath()}")
    return problems

good = Usd.Stage.CreateNew("good_gripper.usda")
g = UsdGeom.Xform.Define(good, "/Gripper")
good.SetDefaultPrim(g.GetPrim())
Usd.ModelAPI(g.GetPrim()).SetKind(Kind.Tokens.component)
UsdGeom.SetStageMetersPerUnit(good, 1.0)
UsdGeom.SetStageUpAxis(good, UsdGeom.Tokens.z)
good.GetRootLayer().Save()

bad = Usd.Stage.CreateNew("bad_gripper.usda")
bad.DefinePrim("/Gripper", "Xform")
bad.GetRootLayer().Save()

assert check_asset("good_gripper.usda") == []
issues = check_asset("bad_gripper.usda")
print(issues)
assert len(issues) == 3
```

### 7-3. 더 많은 로보틱스 활용 장면

| 장면 | OpenUSD 기능 | 관련 레슨 |
|---|---|---|
| 같은 로봇 모델을 셀 여러 곳에 배치 | 레퍼런스, 필요하면 instanceable | `L-D2-03`, `L-D4-06` |
| 그리퍼(2지/흡착) 교체 검토 | 배리언트 세트 | `L-D2-06` |
| 공장 전체 씬을 열 때 고해상도 설비 제외 | 페이로드 + `LoadNone` | `L-D2-04`, `L-D3-08` |
| 배치팀·시뮬레이션팀·조명팀 병렬 작업 | 팀별 서브레이어 + 편집 대상 | `L-D3-01`, `L-D2-05` |
| CAD(Z-up, mm)에서 시뮬레이터로 전달 | metersPerUnit/upAxis 명시, 2단계 교환 | `L-D4-05`, `L-D3-06` |
| 센서 마운트 공통 각도 일괄 변경 | 인헤릿(클래스 프림) | `L-D2-03` |
| 창고 팔레트 수천 개 | 포인트 인스턴싱(PointInstancer) | `L-D3-08`, `L-D4-06` |
| 렌더 결과 비교 리뷰 | 렌더 델리게이트·설정·씬 상태 고정 | `L-D4-03` |

---

## 8. 심화 실습 (2026-12-11 보강)

1~7절을 마친 뒤 진행합니다. 모든 블록은 1~7절과 같은 방식으로 `usd-core` 26.11에서 실행해 `assert`까지 통과했습니다(빈 임시 폴더에서 독립 실행). 마지막 8-7절의 셸 명령만 **실행하지 않았습니다**.

| 절 | 주제 | 관련 레슨 | 함께 풀 문제 (예) |
|---|---|---|---|
| 8-1 | Inherits와 Specializes의 강도 차이 | `L-D2-03` | Q-D2-015, Q-D2-021 |
| 8-2 | 문제 해결: 값과 프림이 왜 이렇게 보이나 | `L-D2-05`, `L-D2-07` | Q-D2-049, Q-D2-051, Q-D2-052 |
| 8-3 | Flatten, FlattenLayerStack, Export 비교 | `L-D2-06`, `L-D4-04` | Q-D4-024 |
| 8-4 | 납품 전 의존성 점검과 USDZ 패키징 | `L-D1-03`, `L-D3-06` | Q-D1-019, Q-D1-023 |
| 8-5 | 로보틱스: 컨베이어 셀(시간, 물리, 센서, 컬렉션) | `L-D1-04`, `L-D1-06` | Q-D1-025, Q-D1-040 |
| 8-6 | 디지털 트윈 팀 레이어: 편집 대상, 뮤트, 세션 레이어 | `L-D3-01`, `L-D2-05` | Q-D1-005, Q-D3-004 |

### 8-1. Inherits와 Specializes: 같은 클래스, 다른 강도

LIVERPS에서 인헤릿(I)은 레퍼런스(R)보다 강하고, 스페셜라이즈(S)는 가장 약합니다. 그래서 같은 값을 클래스에 적어도 결과가 달라집니다. 스페셜라이즈는 "다른 곳에 값이 없을 때만 쓰는 기본값"에 맞습니다.

```python
from pxr import Usd, Sdf

stage = Usd.Stage.CreateInMemory()
# 공통 클래스 두 개: 인헤릿용과 스페셜라이즈용
base_i = stage.CreateClassPrim("/_MountInherit")
base_i.CreateAttribute("sss:tiltDeg", Sdf.ValueTypeNames.Double).Set(15.0)
base_s = stage.CreateClassPrim("/_MountSpecialize")
base_s.CreateAttribute("sss:tiltDeg", Sdf.ValueTypeNames.Double).Set(15.0)

# 레퍼런스로 들어오는 에셋 값 = 30
asset = Sdf.Layer.CreateAnonymous("mount.usda")
asset.ImportFromString('''#usda 1.0
(defaultPrim = "Mount")
def Xform "Mount"
{
    double sss:tiltDeg = 30
}
''')

a = stage.DefinePrim("/Robot_A/Mount")
a.GetReferences().AddReference(asset.identifier)
a.GetInherits().AddInherit("/_MountInherit")
b = stage.DefinePrim("/Robot_B/Mount")
b.GetReferences().AddReference(asset.identifier)
b.GetSpecializes().AddSpecialize("/_MountSpecialize")

# 인헤릿(I)은 레퍼런스(R)보다 강함 -> 15
assert a.GetAttribute("sss:tiltDeg").Get() == 15.0
# 스페셜라이즈(S)는 레퍼런스(R)보다 약함 -> 에셋 값 30이 이김
assert b.GetAttribute("sss:tiltDeg").Get() == 30.0

# 레퍼런스에 값이 없는 프림에서는 스페셜라이즈 값이 '기본값'처럼 쓰임
c = stage.DefinePrim("/Robot_C/Mount")
c.GetSpecializes().AddSpecialize("/_MountSpecialize")
assert c.GetAttribute("sss:tiltDeg").Get() == 15.0
# 로컬 오피니언은 둘 다 이김
c.GetAttribute("sss:tiltDeg").Set(5.0)
assert c.GetAttribute("sss:tiltDeg").Get() == 5.0
print("inherits vs specializes checks passed")
```

### 8-2. 문제 해결: 값과 프림이 왜 이렇게 보이나

현장에서 가장 많이 묻는 질문 네 가지를 코드로 확인합니다. ① 이 값은 어느 레이어에서 왔나(프로퍼티 스택), ② 프림이 왜 순회에 안 보이나(active), ③ 오버라이드가 왜 적용되지 않았나(경로 오타), ④ 이 프림에 어떤 컴포지션 아크가 있나(컴포지션 쿼리).

```python
from pxr import Usd, Sdf, Pcp

# 두 레이어: 약한 layout, 강한 safety
layout = Sdf.Layer.CreateAnonymous("layout.usda")
layout.ImportFromString('''#usda 1.0
def Xform "Cell"
{
    def Xform "Robot_01"
    {
        double sss:maxSpeed = 1.5
    }
    def Xform "Robot_03" (
        active = false
    )
    {
    }
    def Xform "Robot_04"
    {
    }
}
''')
safety = Sdf.Layer.CreateAnonymous("safety.usda")
safety.ImportFromString('''#usda 1.0
over "Cell"
{
    over "Robot_01"
    {
        double sss:maxSpeed = 0.25
    }
    over "Robot_4"
    {
        double sss:maxSpeed = 0.1
    }
}
''')
root = Sdf.Layer.CreateAnonymous("shot.usda")
root.subLayerPaths = [safety.identifier, layout.identifier]  # 앞쪽이 더 강함
stage = Usd.Stage.Open(root)

# 질문 1. Robot_01의 속도는 왜 0.25인가? -> 프로퍼티 스택을 강한 순으로 본다
attr = stage.GetAttributeAtPath("/Cell/Robot_01.sss:maxSpeed")
assert attr.Get() == 0.25
stack = [(spec.layer.identifier, spec.default) for spec in attr.GetPropertyStack()]
assert stack[0] == (safety.identifier, 0.25) and stack[1] == (layout.identifier, 1.5)
info = attr.GetResolveInfo()
assert info.GetSource() == Usd.ResolveInfoSourceDefault   # 기본값에서 해석됨

# 질문 2. Robot_03이 Traverse에 안 보이는 이유는? -> active = false
names = [p.GetName() for p in stage.Traverse()]
assert "Robot_03" not in names
r3 = stage.GetPrimAtPath("/Cell/Robot_03")
assert r3.IsValid() and not r3.IsActive()      # 프림은 남아 있고 비활성일 뿐

# 질문 3. Robot_04에 0.1이 안 들어간 이유는? -> over 이름 오타(Robot_4)
assert not stage.GetPrimAtPath("/Cell/Robot_04").GetAttribute("sss:maxSpeed").HasAuthoredValue()
typo = stage.GetPrimAtPath("/Cell/Robot_4")
assert typo.IsValid() and not typo.IsDefined()  # 정의되지 않은 over 프림이 생김
assert "Robot_4" not in names                    # 기본 Traverse에도 안 보임

# 질문 4. Robot_01에 어떤 컴포지션 아크가 있나? -> 컴포지션 쿼리
arcs = Usd.PrimCompositionQuery(stage.GetPrimAtPath("/Cell/Robot_01")).GetCompositionArcs()
# 서브레이어는 별도 아크가 아니라 루트 레이어 스택의 일부 -> 루트 아크 하나만 보임
assert len(arcs) == 1 and arcs[0].GetArcType() == Pcp.ArcTypeRoot
print("debugging checks passed")
```

포인트: 오타가 난 `over`는 오류를 내지 않고 **정의되지 않은 프림**을 조용히 만듭니다. 값이 안 바뀌면 경로 철자부터 확인하세요.

### 8-3. Flatten, FlattenLayerStack, Export: 무엇이 남고 무엇이 사라지나

```python
from pxr import Usd, Sdf, UsdUtils

asset = Sdf.Layer.CreateNew("gripper.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Gripper"
)
def Xform "Gripper" (
    variantSets = "type"
    variants = {
        string type = "two_finger"
    }
)
{
    variantSet "type" = {
        "two_finger" {
            double sss:fingerCount = 2
        }
        "suction" {
            double sss:fingerCount = 0
        }
    }
}
''')
asset.Save()
team = Sdf.Layer.CreateNew("sim_team.usda")
team.ImportFromString('''#usda 1.0
over "Cell"
{
    over "Gripper_01"
    {
        double sss:gripForceN = 40
    }
}
''')
team.Save()
shot = Sdf.Layer.CreateNew("shot.usda")
shot.ImportFromString('''#usda 1.0
(
    subLayers = [@./sim_team.usda@]
)
def Xform "Cell"
{
    def "Gripper_01" (
        references = @./gripper.usda@
    )
    {
    }
}
''')
shot.Save()
stage = Usd.Stage.Open("shot.usda")

# (1) Flatten: 모든 합성을 굽는다 -> 서브레이어·레퍼런스·배리언트 세트가 사라짐
flat = stage.Flatten()
g = flat.GetPrimAtPath("/Cell/Gripper_01")
assert not flat.subLayerPaths
assert not g.referenceList.GetAddedOrExplicitItems()
assert not g.variantSets                                   # 선택된 값만 남음
assert g.properties["sss:fingerCount"].default == 2
assert g.properties["sss:gripForceN"].default == 40

# (2) FlattenLayerStack: 서브레이어만 합치고 레퍼런스(와 그 안의 배리언트)는 유지
fls = UsdUtils.FlattenLayerStack(stage)
g2 = fls.GetPrimAtPath("/Cell/Gripper_01")
assert not fls.subLayerPaths
assert g2.referenceList.GetAddedOrExplicitItems()           # 레퍼런스가 남아 있음
assert g2.properties["sss:gripForceN"].default == 40      # 서브레이어 값은 합쳐짐

# (3) Export(): 루트 레이어만 저장. 서브레이어 목록은 남고 값은 합치지 않음
stage.GetRootLayer().Export("shot_copy.usda")
copy = Sdf.Layer.FindOrOpen("shot_copy.usda")
assert copy.subLayerPaths == ["./sim_team.usda"]
print("flatten checks passed")
```

| 방법 | 서브레이어 | 레퍼런스 | 배리언트 세트 | 언제 쓰나 |
|---|---|---|---|---|
| `stage.Flatten()` | 합쳐짐 | 사라짐(내용이 복사됨) | 선택된 값만 남음 | 구조가 필요 없는 최종 납품 |
| `UsdUtils.FlattenLayerStack()` | 합쳐짐 | 유지 | 유지 | 팀 레이어만 한 파일로 정리 |
| `layer.Export()` | 목록 그대로 | 유지 | 유지 | 레이어 하나를 다른 이름·포맷으로 저장 |

### 8-4. 납품 전 의존성 점검과 USDZ 패키징

`UsdUtils.ComputeAllDependencies`로 빠진 파일을 먼저 찾고, `UsdUtils.CreateNewUsdzPackage`(명령줄 `usdzip`과 같은 일)로 묶습니다. USDZ는 압축하지 않은 zip이고 첫 파일이 기본 레이어입니다(`R33`).

```python
import os, zipfile
from pxr import Usd, Sdf, UsdUtils

os.makedirs("textures", exist_ok=True)
with open("textures/rubber.png", "wb") as f:
    f.write(b"\x89PNG\r\n\x1a\n")          # 실습용 자리 표시 파일(실제 이미지 아님)

layer = Sdf.Layer.CreateNew("gripper.usda")
layer.ImportFromString('''#usda 1.0
(
    defaultPrim = "Gripper"
)
def Xform "Gripper"
{
    asset sss:padTexture = @./textures/rubber.png@
    asset sss:logoTexture = @./textures/logo.png@
}
''')
layer.Save()

# (1) 납품 전 의존성 점검: 해석하지 못한 경로를 찾는다
layers, assets, unresolved = UsdUtils.ComputeAllDependencies("gripper.usda")
assert len(layers) == 1
assert any(p.endswith("rubber.png") for p in assets)
assert any(p.endswith("logo.png") for p in unresolved)   # 없는 파일이 잡힘

# (2) 없는 경로를 고친 뒤 다시 점검
layer.GetPrimAtPath("/Gripper").properties["sss:logoTexture"].default = Sdf.AssetPath("./textures/rubber.png")
layer.Save()
layers, assets, unresolved = UsdUtils.ComputeAllDependencies("gripper.usda")
assert unresolved == []

# (3) USDZ로 묶기 (usdzip 명령과 같은 일을 하는 Python API)
assert UsdUtils.CreateNewUsdzPackage(Sdf.AssetPath("gripper.usda"), "gripper.usdz")
with zipfile.ZipFile("gripper.usdz") as z:
    infos = z.infolist()
    assert infos[0].filename.endswith(".usdc") or infos[0].filename.endswith(".usda")  # 첫 파일 = 기본 레이어(여기서는 gripper.usda)
    assert all(i.compress_type == zipfile.ZIP_STORED for i in infos)                 # 압축하지 않음
    assert any(i.filename.endswith("rubber.png") for i in infos)                     # 텍스처 포함

# (4) 패키지 안 기본 레이어를 그대로 연다
stage = Usd.Stage.Open("gripper.usdz")
assert stage.GetDefaultPrim().GetName() == "Gripper"
print("delivery checks passed:", [i.filename for i in infos])
```

### 8-5. 로보틱스: 컨베이어 셀

상자가 컨베이어를 따라 3초 동안 1.5 m 움직이고, 위에서 카메라가 내려다보는 셀입니다. 시간(timeCodesPerSecond), 물리 기술(RigidBodyAPI, CollisionAPI, MassAPI), 센서(Camera), 표시 용도(purpose), 시간에 따른 보이기(visibility), 컬렉션을 한 번에 연습합니다.

```python
from pxr import Usd, UsdGeom, UsdPhysics, Sdf, Gf

stage = Usd.Stage.CreateNew("conveyor_cell.usda")
UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.z)
UsdGeom.SetStageMetersPerUnit(stage, 1.0)          # 1 단위 = 1 m
stage.SetTimeCodesPerSecond(30)
stage.SetStartTimeCode(0)
stage.SetEndTimeCode(90)                            # 3초

world = UsdGeom.Xform.Define(stage, "/Cell")
stage.SetDefaultPrim(world.GetPrim())

# (1) 컨베이어 위 상자: 3초 동안 x 0 m -> 1.5 m 이동 (타임 샘플)
box = UsdGeom.Cube.Define(stage, "/Cell/Box")
box.GetSizeAttr().Set(0.3)
move = box.AddTranslateOp()
move.Set(Gf.Vec3d(0, 0, 0.15), 0)
move.Set(Gf.Vec3d(1.5, 0, 0.15), 90)
assert move.Get(45) == Gf.Vec3d(0.75, 0, 0.15)     # 1.5초 = 타임코드 45, 선형 보간
assert 45 / stage.GetTimeCodesPerSecond() == 1.5

# (2) 강체와 질량: 물리 '기술'만 하고 계산은 시뮬레이터가 함
UsdPhysics.RigidBodyAPI.Apply(box.GetPrim())
UsdPhysics.CollisionAPI.Apply(box.GetPrim())
UsdPhysics.MassAPI.Apply(box.GetPrim()).CreateMassAttr(2.0)    # kg
assert "PhysicsMassAPI" in box.GetPrim().GetAppliedSchemas()

# (3) 카메라 센서: 초점 거리와 클리핑 범위를 기술
cam = UsdGeom.Camera.Define(stage, "/Cell/Sensors/TopCamera")
cam.GetFocalLengthAttr().Set(18.0)
cam.GetClippingRangeAttr().Set(Gf.Vec2f(0.05, 10.0))
cam.AddTranslateOp().Set(Gf.Vec3d(0.75, 0, 2.0))

# (4) 센서 시야 표시용 도형은 guide 용도: 최종 렌더에서 빠지도록
frustum = UsdGeom.Cone.Define(stage, "/Cell/Sensors/TopCamera/FovGuide")
frustum.GetPurposeAttr().Set(UsdGeom.Tokens.guide)

# (5) 상자가 1초 뒤에 나타나도록 visibility를 시간에 따라 바꿈
vis = box.GetVisibilityAttr()
vis.Set(UsdGeom.Tokens.invisible, 0)
vis.Set(UsdGeom.Tokens.inherited, 30)
assert vis.Get(10) == UsdGeom.Tokens.invisible       # token은 보간하지 않고 이전 값 유지
assert vis.Get(40) == UsdGeom.Tokens.inherited

# (6) 센서 묶음을 이름 붙은 컬렉션으로 정의
sensors = Usd.CollectionAPI.Apply(world.GetPrim(), "sensors")
sensors.CreateIncludesRel().AddTarget("/Cell/Sensors")
assert sensors.ComputeMembershipQuery().IsPathIncluded("/Cell/Sensors/TopCamera")

stage.GetRootLayer().Save()
text = stage.GetRootLayer().ExportToString()
assert 'uniform token purpose = "guide"' in text
assert "timeCodesPerSecond = 30" in text
print("robot cell checks passed")
```

포인트: USD 파일은 질량과 충돌체를 **기술**할 뿐입니다. 상자가 실제로 떨어지거나 미끄러지는 계산은 시뮬레이터(예: Isaac Sim)가 합니다. 이 실습에서는 시뮬레이션을 실행하지 않았습니다.

### 8-6. 디지털 트윈 팀 레이어: 편집 대상, 뮤트, 세션 레이어

```python
from pxr import Usd, Sdf

# 디지털 트윈 셀: 팀마다 레이어 하나, shot.usda가 모두 모음
for name, body in [
    ("layout.usda", 'def Xform "Cell"\n{\n    def Xform "Robot_01"\n    {\n        double sss:maxSpeed = 1.5\n    }\n}\n'),
    ("sim.usda", 'over "Cell"\n{\n    over "Robot_01"\n    {\n        double sss:gripForceN = 40\n    }\n}\n'),
    ("safety.usda", 'over "Cell"\n{\n    over "Robot_01"\n    {\n        double sss:maxSpeed = 0.25\n    }\n}\n'),
]:
    layer = Sdf.Layer.CreateNew(name)
    layer.ImportFromString("#usda 1.0\n" + body)
    layer.Save()

shot = Sdf.Layer.CreateNew("shot.usda")
shot.subLayerPaths = ["./safety.usda", "./sim.usda", "./layout.usda"]   # 안전 규칙이 가장 강함
shot.Save()

stage = Usd.Stage.Open("shot.usda")
speed = stage.GetAttributeAtPath("/Cell/Robot_01.sss:maxSpeed")
assert speed.Get() == 0.25

# (1) 시뮬레이션 팀은 자기 레이어에만 씀 (편집 대상)
sim = Sdf.Layer.FindOrOpen("sim.usda")
stage.SetEditTarget(Usd.EditTarget(sim))
stage.GetPrimAtPath("/Cell/Robot_01").GetAttribute("sss:gripForceN").Set(45.0)
assert sim.GetAttributeAtPath("/Cell/Robot_01.sss:gripForceN").default == 45.0
assert Sdf.Layer.FindOrOpen("layout.usda").GetAttributeAtPath("/Cell/Robot_01.sss:gripForceN") is None

# (2) 안전 레이어를 잠시 빼고 보기: 뮤트(mute)는 파일을 지우지 않고 합성에서만 제외
safety_id = Sdf.Layer.FindOrOpen("safety.usda").identifier
stage.MuteLayer(safety_id)
assert speed.Get() == 1.5
stage.UnmuteLayer(safety_id)
assert speed.Get() == 0.25

# (3) 리뷰 중 임시 변경은 세션 레이어에: 가장 강하고, 파일로 저장되지 않음
stage.SetEditTarget(Usd.EditTarget(stage.GetSessionLayer()))
speed.Set(0.1)
assert speed.Get() == 0.1
stage.Save()                                          # 세션 레이어는 저장 대상이 아님
again = Usd.Stage.Open("shot.usda")
assert again.GetAttributeAtPath("/Cell/Robot_01.sss:maxSpeed").Get() == 0.25
print("digital twin layer checks passed")
```

| 도구 | 하는 일 | 파일 변경 |
|---|---|---|
| 편집 대상(`SetEditTarget`) | 내가 쓰는 값이 어느 레이어에 들어갈지 정함 | 고른 레이어만 바뀜 |
| 뮤트(`MuteLayer`) | 레이어를 잠시 합성에서 뺌 | 없음 |
| 세션 레이어 | 가장 강한 임시 레이어 | 저장되지 않음 |

### 8-7. 직접 확인할 명령 (⚠ 검증하지 않은 예제)

아래 명령은 OpenUSD 전체 빌드나 NVIDIA 배포판에 들어 있는 명령줄 도구입니다. `usd-core`에는 포함되지 않아 **이 문서에서 실행하지 않았습니다.** 옵션과 출력 형식은 버전마다 다를 수 있으니 `--help`로 먼저 확인하세요.

```shell
usdchecker gripper.usdz          # 패키지 규칙 위반 검사
usdzip --list gripper.usdz       # 패키지 안 파일 목록
usdtree shot.usda                # 합성된 프림 계층 보기
```

## 9. 검증 결과와 실행하지 못한 항목

검증 환경: Linux, Python 3, `usd-core` 26.11 (PyPI), 2026-12-10 (8절은 2026-12-11). 검증 명령:

```shell
python3 -m pip install usd-core
python3 resources/openusd/tools/check_resources.py
```

| 항목 | 결과 |
|---|---|
| 이 문서의 ```python 블록 | 전부 실행 통과 (블록 안 `assert`로 설명한 동작 확인) |
| 이 문서의 ```usda 블록 | 전부 Sdf 파서로 구문 파싱 통과 |
| 6-4절 USDA의 외부 파일 합성 | 구문만 확인. 참조 파일이 없으므로 합성 결과는 확인하지 않음 |

**실행하지 못한 항목** (직접 확인 필요)

| 항목 | 이유 |
|---|---|
| `usdview`로 씬 보기 | GUI 도구이며 `usd-core`에 포함되지 않음. 공식 설치 안내 `SRC-USDVIEW` 참고 |
| `usdcat`, `usdtree`, `usdchecker`, `usdzip`, `usdresolve` 명령 (8-7절 포함) | `usd-core`에 명령줄 도구가 포함되지 않음. 이 문서에서는 같은 일을 하는 Python API(`ExportToString`, `UsdUtils.CreateNewUsdzPackage` 등)로 대신 검증함 |
| 7-1절 로봇 팔의 실제 물리 시뮬레이션 | USD는 기술만 담당하며 시뮬레이션 런타임(예: Isaac Sim)이 필요함. 런타임 동작은 실행하지 않음 |
| Omniverse / Isaac Sim에서의 import 결과 | 애플리케이션과 버전별로 지원 범위가 다름 |
| 0절의 `pip install` 셸 명령 | 셸 블록이라 스크립트가 실행하지 않음. 같은 환경에서 수동 설치 후 나머지 블록을 실행함 |

공식 참고 자료: Learn OpenUSD [Setting the Stage](https://docs.nvidia.com/learn-openusd/latest/stage-setting/index.html) (`SRC-TR-STAGE-SETTING`), [Creating Composition Arcs](https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/index.html) (`SRC-TR-ARCS`), [What Are Payloads?](https://docs.nvidia.com/learn-openusd/latest/creating-composition-arcs/references-payloads/what-are-payloads.html) (`R10`), [Scenegraph Instancing](https://openusd.org/release/api/_usd__page__scenegraph_instancing.html) (`R26`), [USD Physics Schema](https://openusd.org/release/api/usd_physics_page_front.html) (`R27`), [UsdStage class reference](https://openusd.org/release/api/class_usd_stage.html) (`R29`), [USDZ File Format Specification](https://openusd.org/release/spec_usdz.html) (`R33`).
