"""Batch 2 questions for PM05 (PL-M05-01 .. PL-M05-04): PQ-D1-057..064 and PQ-D2-001..028.
The FIRST option is the correct one (see q_common.Q)."""
from q_common import Q

QUESTIONS = []
A = QUESTIONS.append

ROBOT = """asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot"
{
    def Mesh "Body"
    {
        float sss:massKg = 12
    }
}
''')
"""

FLEET_CHECK_ASSET = """asset = Sdf.Layer.CreateAnonymous()
asset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "R"\\n)\\ndef Xform "R"\\n{\\n    def Mesh "Body"\\n    {\\n    }\\n}\\n')
"""

PI_SETUP = """from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
pi = UsdGeom.PointInstancer.Define(stage, "/Bin")
proto = UsdGeom.Cube.Define(stage, "/Bin/Prototypes/Box")
pi.CreatePrototypesRel().AddTarget(proto.GetPath())
pi.CreateProtoIndicesAttr([0] * 5)
pi.CreatePositionsAttr([(i, 0, 0) for i in range(5)])
"""

# ---------------- PL-M05-01 (P1.2) : 4 ----------------
A(Q("PQ-D1-057", "PL-M05-01", "P1.2", "Beginner", "scenario",
 "A warehouse twin must show 200,000 identical cardboard boxes on shelves. Which instancing style fits best?",
 "창고 디지털 트윈에 똑같은 종이 상자 20만 개를 선반 위에 표시해야 합니다. 어떤 인스턴싱 방식이 가장 적합합니까?",
 [("A UsdGeomPointInstancer with the box as a prototype", "상자를 프로토타입으로 하는 UsdGeomPointInstancer",
   "단순하고 매우 많은 반복 항목은 배열 기반 포인트 인스턴싱이 적합합니다."),
  ("200,000 instanceable references to the box asset", "상자 에셋을 가리키는 instanceable 레퍼런스 20만 개",
   "인스턴스마다 프림이 생겨 이 규모에서는 프림 수 자체가 부담입니다."),
  ("200,000 plain references, one per box, without instancing", "인스턴싱 없이 상자마다 일반 레퍼런스 20만 개",
   "모든 상자가 개별 합성되어 메모리와 로딩 시간이 가장 큽니다."),
  ("One variant per shelf position inside the box asset", "상자 에셋 안에 선반 위치마다 배리언트 하나",
   "배치는 배리언트로 표현하지 않습니다.")],
 "규모와 단순성: 수만 개 이상의 단순 항목은 PointInstancer.",
 ["PSRC-LO-PI-INTRO", "PSRC-LO-INSTANCING"]))

A(Q("PQ-D1-058", "PL-M05-01", "P1.2", "Intermediate", "scenario",
 "A fleet view shows 300 mobile robots. Operators select individual robots, move them and set per-robot status colors, while each robot's internal hierarchy stays identical. Which style fits?",
 "플릿 화면에 이동 로봇 300대가 있습니다. 운영자는 로봇을 하나씩 선택·이동하고 로봇별 상태 색을 지정하지만, 각 로봇의 내부 계층은 동일합니다. 어떤 방식이 적합합니까?",
 [("Scenegraph instancing: instanceable references with root-level overrides", "씬그래프 인스턴싱: 루트 수준 오버라이드를 가진 instanceable 레퍼런스",
   "인스턴스는 프림이므로 선택·이동·루트 primvar가 가능하고, 내부 계층은 프로토타입으로 공유됩니다."),
  ("A PointInstancer, because 300 items is a large number", "300개는 많은 수이므로 PointInstancer",
   "PointInstancer 인스턴스는 프림이 아니어서 개별 선택·오버라이드가 불편합니다."),
  ("No instancing, because selection breaks scenegraph instances", "선택하면 씬그래프 인스턴스가 깨지므로 인스턴싱하지 않음",
   "인스턴스 루트 선택과 변환은 인스턴싱을 깨지 않습니다."),
  ("One variant per robot inside a single fleet asset", "하나의 플릿 에셋 안에 로봇마다 배리언트 하나",
   "배리언트는 동시에 하나만 선택되므로 300대를 표현할 수 없습니다.")],
 "계층이 있고 개별 조작이 필요한 수백~수천 개 에셋은 씬그래프 인스턴싱.",
 ["PSRC-LO-SG-INSTANCING", "PSRC-LO-INSTANCING"]))

A(Q("PQ-D1-059", "PL-M05-01", "P1.2", "Intermediate", "scenario",
 "One prototype robot in a cell is being redesigned: engineers edit its links, joints and materials daily. How should it be placed?",
 "셀의 시제품 로봇 한 대가 재설계 중이며, 엔지니어들이 링크·관절·머티리얼을 매일 수정합니다. 어떻게 배치해야 합니까?",
 [("As a plain reference without instancing", "인스턴싱 없는 일반 레퍼런스",
   "한 대뿐이고 하위 프림 수정이 많으므로 인스턴싱 이점이 없고 편집 제약만 생깁니다."),
  ("As an instanceable reference, editing its proxies", "instanceable 레퍼런스로 두고 프록시를 편집",
   "인스턴스 프록시는 편집할 수 없습니다."),
  ("As a PointInstancer with a single instance", "인스턴스 하나를 가진 PointInstancer",
   "개별 프림 편집이 어려워지고 이점이 없습니다."),
  ("As a prototype under /__Prototype_1 edited directly", "/__Prototype_1 아래 프로토타입을 직접 편집",
   "프로토타입은 런타임 객체라 편집할 수 없습니다.")],
 "인스턴싱하지 말아야 할 경우: 고유하고 하위 수정이 많은 에셋.",
 ["PSRC-LO-SG-REFINE", "PSRC-LO-INSTANCING"]))

A(Q("PQ-D1-060", "PL-M05-01", "P1.2", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("True 0", "True 0",
   "instanceable 메타데이터는 작성되지만 컴포지션 아크가 없어 공유할 프로토타입이 생성되지 않습니다."),
  ("True 1", "True 1",
   "프로토타입은 아크에서 암묵적으로 생성됩니다. 아크가 없으면 프로토타입도 없습니다."),
  ("False 1", "False 1",
   "IsInstanceable()은 작성된 메타데이터를 그대로 보고하므로 True입니다."),
  ("True 3", "True 3",
   "아크가 없는 프림은 인스턴스가 되지 않으므로 프로토타입이 만들어지지 않습니다.")],
 "'explicit instances, implicit prototypes': 프로토타입은 아크에서 만들어집니다.",
 ["PSRC-LO-SG-INSTANCING"],
 code=("python", """from pxr import Usd
stage = Usd.Stage.CreateInMemory()
for i in range(3):
    stage.DefinePrim(f"/Rack/Shelf{i}").SetInstanceable(True)
print(stage.GetPrimAtPath("/Rack/Shelf0").IsInstanceable(), len(stage.GetPrototypes()))"""),
 check="out == 'True 0'"))

# ---------------- PL-M05-01 (P2.4) : 3 ----------------
A(Q("PQ-D2-001", "PL-M05-01", "P2.4", "Intermediate", "code-analysis",
 "Each robot asset has four prims (Robot, Base, Arm, Tool). What does the code print for 200 instanced robots?",
 "로봇 에셋마다 프림이 4개(Robot, Base, Arm, Tool) 있습니다. 인스턴싱한 로봇 200대에 대해 코드는 무엇을 출력합니까?",
 [("201 801 1", "201 801 1",
   "기본 순회는 /Fleet과 인스턴스 루트 200개만, 프록시 순회는 하위 600개까지 포함하며, 프로토타입은 1개입니다."),
  ("801 801 1", "801 801 1",
   "기본 Traverse()는 인스턴스 아래로 내려가지 않습니다."),
  ("201 201 200", "201 201 200",
   "같은 아크를 가진 인스턴스는 프로토타입 하나를 공유하며, 프록시 순회는 하위 프림을 포함합니다."),
  ("801 201 0", "801 201 0",
   "인스턴싱하면 기본 순회 결과가 줄어듭니다.")],
 "인스턴싱의 효과와 Traverse/TraverseInstanceProxies의 차이를 수치로 확인합니다.",
 ["PSRC-LO-SG-INSTANCING", "PSRC-LO-TRAVERSAL"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot"
{
    def Xform "Base"
    {
        def Xform "Arm"
        {
            def Xform "Tool"
            {
            }
        }
    }
}
''')
stage = Usd.Stage.CreateInMemory()
for i in range(200):
    r = stage.DefinePrim(f"/Fleet/R{i:03d}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
print(len(list(stage.Traverse())),
      len(list(stage.Traverse(Usd.TraverseInstanceProxies()))),
      len(stage.GetPrototypes()))"""),
 check="out == '201 801 1'"))

A(Q("PQ-D2-002", "PL-M05-01", "P2.4", "Intermediate", "concept",
 "When do two instanceable prims share the same prototype?",
 "두 instanceable 프림은 언제 같은 프로토타입을 공유합니까?",
 [("When their composition arcs and variant selections are the same", "컴포지션 아크와 배리언트 선택이 같을 때",
   "프로토타입은 아크 구성에서 암묵적으로 만들어지며, 구성이 같은 인스턴스끼리 공유합니다."),
  ("When they have the same prim name, regardless of their arcs", "아크와 관계없이 프림 이름이 같을 때",
   "이름은 공유 조건이 아닙니다."),
  ("When their transforms and root attributes are identical", "변환과 루트 어트리뷰트가 같을 때",
   "인스턴스 루트의 변환·속성은 인스턴스별로 달라도 공유에 영향이 없습니다."),
  ("When they are siblings under the same parent prim", "같은 부모 아래 형제 프림일 때",
   "위치는 공유 조건이 아닙니다.")],
 "인스턴스 루트의 로컬 값은 공유를 깨지 않고, 아크·배리언트 차이는 새 프로토타입을 만듭니다.",
 ["PSRC-LO-SG-INSTANCING", "PSRC-LO-SG-VARIANT"],
 check=FLEET_CHECK_ASSET + """st = Usd.Stage.CreateInMemory()
for i in range(2):
    r = st.DefinePrim(f"/W/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
UsdGeom.Xformable(st.GetPrimAtPath("/W/R1")).AddTranslateOp().Set((5, 0, 0))
same = len(st.GetPrototypes()) == 1
st.GetPrimAtPath("/W/R1").GetVariantSets().AddVariantSet("lod").AddVariant("low")
st.GetPrimAtPath("/W/R1").GetVariantSet("lod").SetVariantSelection("low")
ok = same and len(st.GetPrototypes()) == 2"""))

A(Q("PQ-D2-003", "PL-M05-01", "P2.4", "Advanced", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("1 2 2", "1 2 2",
   "처음엔 프로토타입 1개, R2에 배리언트 선택을 추가하면 아크가 달라져 2개, R1을 디인스턴싱해도 R0과 R2가 각자 프로토타입을 써서 2개입니다."),
  ("1 1 1", "1 1 1",
   "R2의 배리언트 선택이 컴포지션을 바꿔 새 프로토타입이 생깁니다."),
  ("1 2 3", "1 2 3",
   "디인스턴싱은 프로토타입을 늘리지 않습니다. R1은 더 이상 인스턴스가 아닙니다."),
  ("3 3 2", "3 3 2",
   "같은 아크를 가진 인스턴스 세 개는 처음에 하나의 프로토타입을 공유합니다.")],
 "프로토타입 수는 서로 다른 아크 구성의 수입니다.",
 ["PSRC-LO-SG-INSTANCING", "PSRC-LO-SG-DEINSTANCE"],
 code=("python", "from pxr import Usd, Sdf\n" + ROBOT + """stage = Usd.Stage.CreateInMemory()
for i in range(3):
    r = stage.DefinePrim(f"/World/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
counts = [len(stage.GetPrototypes())]
r2 = stage.GetPrimAtPath("/World/R2")
r2.GetVariantSets().AddVariantSet("lod").AddVariant("low")
r2.GetVariantSet("lod").SetVariantSelection("low")
counts.append(len(stage.GetPrototypes()))
stage.GetPrimAtPath("/World/R1").SetInstanceable(False)
counts.append(len(stage.GetPrototypes()))
print(*counts)"""),
 check="out == '1 2 2'"))

# ---------------- PL-M05-02 (P2.2 x5, P2.4 x3) : 8 ----------------
A(Q("PQ-D2-004", "PL-M05-02", "P2.4", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("True 12.0", "True 12.0",
   "인스턴스 프록시에 Set()하면 Tf.ErrorException으로 거부되고 값은 에셋의 12.0 그대로입니다."),
  ("False 9.0", "False 9.0",
   "프록시 쓰기는 허용되지 않아 예외가 발생합니다."),
  ("False 12.0", "False 12.0",
   "쓰기는 예외로 거부됩니다. 조용히 무시되는 것이 아닙니다."),
  ("True 9.0", "True 9.0",
   "예외가 발생했다면 아무것도 기록되지 않았습니다.")],
 "인스턴스 프록시는 읽기 전용입니다.",
 ["PSRC-LO-SG-REFINE", "PSRC-LO-SG-INSTANCING"],
 code=("python", "from pxr import Usd, Sdf, Tf\n" + ROBOT + """stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/World/R0")
robot.GetReferences().AddReference(asset.identifier)
robot.SetInstanceable(True)
mass = stage.GetPrimAtPath("/World/R0/Body").GetAttribute("sss:massKg")
try:
    mass.Set(9.0)
    rejected = False
except Tf.ErrorException:
    rejected = True
print(rejected, mass.Get())"""),
 check="out == 'True 12.0'"))

A(Q("PQ-D2-005", "PL-M05-02", "P2.2", "Intermediate", "scenario",
 "You must turn one instanced robot's body red. The body mesh is an instance proxy, and the robot must stay instanced. What do you author?",
 "인스턴싱된 로봇 한 대의 몸체를 빨간색으로 바꿔야 합니다. 몸체 메시는 인스턴스 프록시이며 로봇은 인스턴싱을 유지해야 합니다. 무엇을 작성합니까?",
 [("A constant primvars:displayColor on the instanceable root prim", "instanceable 루트 프림에 constant primvars:displayColor",
   "인스턴스 루트는 편집 가능하고, constant primvar는 자손 지오메트리로 상속되며 프로토타입 공유도 유지됩니다."),
  ("primvars:displayColor directly on the body mesh proxy", "몸체 메시 프록시에 직접 primvars:displayColor",
   "인스턴스 프록시에는 쓸 수 없습니다."),
  ("An over on /__Prototype_1/Body with the new color", "/__Prototype_1/Body에 새 색을 담은 over",
   "프로토타입은 런타임 객체라 편집할 수 없고, 바꿔도 모든 인스턴스에 영향을 줍니다."),
  ("instanceable = false on the robot, then set the mesh color", "로봇의 instanceable을 false로 바꾼 뒤 메시 색 설정",
   "디인스턴싱은 인스턴싱 상태를 바꾸므로 요구 조건을 어깁니다.")],
 "시험 과제 P2.2의 정석: 인스턴스 루트의 상속 primvar.",
 ["PSRC-LO-SG-HIER", "PSRC-UG-PRIMVARS"],
 check=FLEET_CHECK_ASSET + """st = Usd.Stage.CreateInMemory()
for i in range(2):
    r = st.DefinePrim(f"/W/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
r0 = st.GetPrimAtPath("/W/R0")
UsdGeom.PrimvarsAPI(r0).CreatePrimvar("displayColor", Sdf.ValueTypeNames.Color3fArray, UsdGeom.Tokens.constant).Set([(1, 0, 0)])
seen = UsdGeom.PrimvarsAPI(st.GetPrimAtPath("/W/R0/Body")).FindPrimvarWithInheritance("displayColor").Get()
other = UsdGeom.PrimvarsAPI(st.GetPrimAtPath("/W/R1/Body")).FindPrimvarWithInheritance("displayColor")
ok = list(seen) == [Gf.Vec3f(1, 0, 0)] and not other and r0.IsInstance() and len(st.GetPrototypes()) == 1"""))

A(Q("PQ-D2-006", "PL-M05-02", "P2.2", "Advanced", "code-analysis",
 "A red displayColor is authored on the instance root. What does the code print?",
 "인스턴스 루트에 빨간 displayColor를 작성했습니다. 코드는 무엇을 출력합니까?",
 [("[(0.5, 0.5, 0.5)]", "[(0.5, 0.5, 0.5)]",
   "에셋의 메시가 자기 displayColor를 갖고 있어, 자손에 작성된 primvar가 조상에서 상속되는 값보다 우선합니다."),
  ("[(1, 0, 0)]", "[(1, 0, 0)]",
   "자손이 같은 이름의 primvar를 작성하면 상속값은 쓰이지 않습니다."),
  ("[]", "[]",
   "메시에 작성된 회색 값이 있습니다."),
  ("Tf.ErrorException", "Tf.ErrorException",
   "인스턴스 루트에 쓰는 것은 허용되며, 읽기 동작도 오류가 없습니다.")],
 "인스턴싱 친화적 에셋은 메시에 색을 박지 않고 루트로 끌어올립니다.",
 ["PSRC-UG-PRIMVARS", "PSRC-API-PRIMVARSAPI", "PSRC-LO-SG-HIER"],
 code=("python", """from pxr import Usd, Sdf, UsdGeom
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot"
{
    def Mesh "Body"
    {
        color3f[] primvars:displayColor = [(0.5, 0.5, 0.5)]
    }
}
''')
stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/World/R0")
robot.GetReferences().AddReference(asset.identifier)
robot.SetInstanceable(True)
UsdGeom.PrimvarsAPI(robot).CreatePrimvar("displayColor", Sdf.ValueTypeNames.Color3fArray,
                                         UsdGeom.Tokens.constant).Set([(1, 0, 0)])
body = stage.GetPrimAtPath("/World/R0/Body")
color = UsdGeom.PrimvarsAPI(body).FindPrimvarWithInheritance("displayColor").Get()
print([tuple(round(c, 2) for c in v) for v in color])"""),
 check="out == '[(0.5, 0.5, 0.5)]'"))

A(Q("PQ-D2-007", "PL-M05-02", "P2.2", "Intermediate", "scenario",
 "Asset guidelines must let every instanced robot get its own status color without de-instancing. Which rule should the robot asset follow?",
 "에셋 가이드라인은 모든 인스턴싱된 로봇이 디인스턴싱 없이 자기 상태 색을 가질 수 있게 해야 합니다. 로봇 에셋은 어떤 규칙을 따라야 합니까?",
 [("Do not author displayColor on descendant meshes; expose it at the asset root", "자손 메시에 displayColor를 작성하지 않고 에셋 루트에서 노출",
   "루트로 끌어올린(lofted) primvar는 인스턴스 루트에서 덮어쓸 수 있고 자손에 상속됩니다."),
  ("Author displayColor on every mesh so renderers always find a color", "렌더러가 항상 색을 찾도록 모든 메시에 displayColor 작성",
   "메시에 작성된 값이 인스턴스 루트의 상속값보다 우선해 인스턴스별 색이 막힙니다."),
  ("Put each status color into its own variant of the robot asset", "상태 색마다 로봇 에셋의 배리언트를 하나씩 만든다",
   "선택마다 프로토타입이 늘고 상태가 자주 바뀌는 용도에도 맞지 않습니다."),
  ("Make the meshes instanceable instead of the robot root", "로봇 루트 대신 메시를 instanceable로 만든다",
   "에셋 구조와 인스턴스별 색 문제는 별개이며 프림 수만 늘어납니다.")],
 "에셋 설계 단계에서 인스턴스 리파인을 가능하게 하는 규칙입니다.",
 ["PSRC-LO-SG-HIER", "PSRC-LO-ASSET-IFACE"]))

A(Q("PQ-D2-008", "PL-M05-02", "P2.2", "Beginner", "concept",
 "Which of these can be edited in a scene that uses scenegraph instancing?",
 "씬그래프 인스턴싱을 쓰는 장면에서 편집할 수 있는 것은 무엇입니까?",
 [("The instanceable prim itself, e.g. its transform and primvars", "instanceable 프림 자체(예: 변환과 primvar)",
   "인스턴스 루트는 편집 가능합니다."),
  ("Instance proxies below the instanceable prim", "instanceable 프림 아래의 인스턴스 프록시",
   "프록시는 읽기 전용입니다."),
  ("The prototype prims under /__Prototype_N", "/__Prototype_N 아래의 프로토타입 프림",
   "프로토타입은 런타임 데이터 모델이며 편집할 수 없습니다."),
  ("Prototype prims, but only through Sdf APIs", "Sdf API를 통한 프로토타입 프림",
   "프로토타입은 레이어에 존재하지 않으므로 Sdf로도 편집할 대상이 없습니다.")],
 "편집 규칙: 루트 = 가능, 프록시·프로토타입 = 불가.",
 ["PSRC-LO-SG-REFINE"]))

A(Q("PQ-D2-009", "PL-M05-02", "P2.4", "Intermediate", "code-analysis",
 "A validation script must visit every mesh inside 3 instanced robots. What does the code print?",
 "검증 스크립트가 인스턴싱된 로봇 3대 안의 모든 메시를 방문해야 합니다. 코드는 무엇을 출력합니까?",
 [("0 3", "0 3",
   "기본 Traverse()는 인스턴스에서 멈춰 메시를 찾지 못하고, TraverseInstanceProxies()는 프록시 메시 3개를 방문합니다."),
  ("3 3", "3 3",
   "기본 순회는 인스턴스 아래로 내려가지 않습니다."),
  ("0 0", "0 0",
   "프록시 순회는 인스턴스 하위 프림을 포함합니다."),
  ("3 1", "3 1",
   "프록시 순회는 인스턴스마다 하위 프림을 방문하므로 3개입니다.")],
 "LAB02의 collect_parts처럼 기본 순회를 쓰는 도구는 인스턴싱된 장면에서 하위 데이터를 놓칩니다.",
 ["PSRC-LO-TRAVERSAL", "PSRC-LO-SG-INSTANCING"],
 code=("python", "from pxr import Usd, Sdf, UsdGeom\n" + ROBOT + """stage = Usd.Stage.CreateInMemory()
for i in range(3):
    r = stage.DefinePrim(f"/World/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
plain = [p for p in stage.Traverse() if p.IsA(UsdGeom.Mesh)]
proxies = [p for p in stage.Traverse(Usd.TraverseInstanceProxies()) if p.IsA(UsdGeom.Mesh)]
print(len(plain), len(proxies))"""),
 check="out == '0 3'"))

A(Q("PQ-D2-010", "PL-M05-02", "P2.4", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("/__Prototype_1/Body True", "/__Prototype_1/Body True",
   "GetPrimInPrototype()은 프록시에 대응하는 프로토타입 안의 프림을 돌려주며, 두 인스턴스는 같은 프로토타입을 공유합니다."),
  ("/World/R0/Body True", "/World/R0/Body True",
   "GetPrimInPrototype()은 프록시 경로가 아니라 프로토타입 경로를 돌려줍니다."),
  ("/__Prototype_1/Body False", "/__Prototype_1/Body False",
   "아크가 같은 두 인스턴스는 같은 프로토타입을 씁니다."),
  ("/Robot/Body True", "/Robot/Body True",
   "에셋 레이어의 경로가 아니라 스테이지의 프로토타입 경로입니다.")],
 "프록시 ↔ 프로토타입 대응을 확인하는 API입니다.",
 ["PSRC-API-PRIM", "PSRC-LO-SG-INSTANCING"],
 code=("python", "from pxr import Usd, Sdf\n" + ROBOT + """stage = Usd.Stage.CreateInMemory()
for i in range(2):
    r = stage.DefinePrim(f"/World/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
body = stage.GetPrimAtPath("/World/R0/Body")
same = stage.GetPrimAtPath("/World/R0").GetPrototype() == stage.GetPrimAtPath("/World/R1").GetPrototype()
print(body.GetPrimInPrototype().GetPath(), same)"""),
 check="out == '/__Prototype_1/Body True'"))

A(Q("PQ-D2-011", "PL-M05-02", "P2.2", "Advanced", "scenario",
 "To recolor one instanced robot, a developer adds a second reference (to a 'red_paint.usda' layer) on that robot's instance root. What happens?",
 "인스턴싱된 로봇 한 대의 색을 바꾸려고 개발자가 그 로봇의 인스턴스 루트에 두 번째 레퍼런스('red_paint.usda')를 추가했습니다. 어떤 일이 일어납니까?",
 [("The robot stays an instance but gets its own new prototype, because its arcs differ",
   "로봇은 인스턴스로 남지만 아크가 달라져 자기만의 새 프로토타입을 얻는다",
   "아크 구성이 다르면 별도의 프로토타입이 생깁니다. 공유 이점이 줄어듭니다. primvar 방식이 더 가볍습니다."),
  ("The robot keeps sharing the original prototype and the reference is ignored",
   "로봇은 원래 프로토타입을 계속 공유하고 레퍼런스는 무시된다",
   "인스턴스 루트의 아크는 무시되지 않고 프로토타입 계산에 반영됩니다."),
  ("Authoring a reference on an instance root raises an instance-proxy error",
   "인스턴스 루트에 레퍼런스를 작성하면 인스턴스 프록시 오류가 발생한다",
   "인스턴스 루트는 프록시가 아니므로 편집할 수 있습니다."),
  ("Every robot in the scene turns red, since they share one prototype",
   "모든 로봇이 하나의 프로토타입을 공유하므로 모두 빨간색이 된다",
   "아크를 추가한 로봇만 다른 프로토타입을 씁니다.")],
 "공유를 유지하는 리파인(루트 primvar)과 새 프로토타입을 만드는 리파인(아크 변경)을 구분합니다.",
 ["PSRC-LO-SG-REFINE", "PSRC-LO-SG-INSTANCING"],
 check=FLEET_CHECK_ASSET + """paint = Sdf.Layer.CreateAnonymous()
paint.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "P"\\n)\\ndef "P"\\n{\\n    token sss:paint = "red"\\n}\\n')
st = Usd.Stage.CreateInMemory()
for i in range(3):
    r = st.DefinePrim(f"/W/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
r0 = st.GetPrimAtPath("/W/R0")
r0.GetReferences().AddReference(paint.identifier)
ok = r0.IsInstance() and len(st.GetPrototypes()) == 2 and r0.GetPrototype() != st.GetPrimAtPath("/W/R1").GetPrototype()"""))

# ---------------- PL-M05-03 (P1.10) : 4 ----------------
A(Q("PQ-D1-061", "PL-M05-03", "P1.10", "Advanced", "code-analysis",
 "The robot asset inherits /_class_Robot. The assembly blocks sss:legacyTag on that class. What does the code print?",
 "로봇 에셋은 /_class_Robot을 상속합니다. 어셈블리는 그 클래스에서 sss:legacyTag를 블록합니다. 코드는 무엇을 출력합니까?",
 [("[None, None, None] 1", "[None, None, None] 1",
   "어셈블리 레이어의 클래스 수정은 모든 인스턴스의 프로토타입에 반영되어 값이 블록되고, 프로토타입은 하나로 유지됩니다."),
  ("[1.0, 1.0, 1.0] 1", "[1.0, 1.0, 1.0] 1",
   "상속 경로는 어셈블리의 루트 레이어 스택에서도 해석되므로 클래스의 블록이 적용됩니다."),
  ("[None, None, None] 3", "[None, None, None] 3",
   "모든 인스턴스의 아크 구성이 같으므로 프로토타입은 하나입니다."),
  ("[None, 1.0, 1.0] 1", "[None, 1.0, 1.0] 1",
   "클래스 수정은 상속하는 모든 인스턴스에 똑같이 적용됩니다.")],
 "브로드캐스트 리파인: 상속 클래스로 모든 인스턴스를 한 번에 수정합니다.",
 ["PSRC-LO-SG-BROADCAST", "PSRC-LO-INHERITS"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot" (
    inherits = </_class_Robot>
)
{
    def Mesh "Body"
    {
        float sss:legacyTag = 1
    }
}
class "_class_Robot"
{
}
''')
stage = Usd.Stage.CreateInMemory()
for i in range(3):
    r = stage.DefinePrim(f"/Cell/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
stage.CreateClassPrim("/_class_Robot")
body_over = stage.OverridePrim("/_class_Robot/Body")
body_over.CreateAttribute("sss:legacyTag", Sdf.ValueTypeNames.Float).Block()
tags = [stage.GetPrimAtPath(f"/Cell/R{i}/Body").GetAttribute("sss:legacyTag").Get() for i in range(3)]
print(tags, len(stage.GetPrototypes()))"""),
 check="out == '[None, None, None] 1'"))

A(Q("PQ-D1-062", "PL-M05-03", "P1.10", "Intermediate", "code-analysis",
 "R1 is de-instanced so its body can be edited. What does the code print?",
 "R1은 몸체를 편집하기 위해 디인스턴싱되었습니다. 코드는 무엇을 출력합니까?",
 [("None 1.0", "None 1.0",
   "Block()은 값을 None으로 만들고, RemoveProperty()는 루트 레이어의 블록 스펙만 지워 에셋의 1.0이 다시 보입니다."),
  ("None None", "None None",
   "RemoveProperty는 현재 에디트 타깃의 스펙만 지웁니다. 에셋의 정의는 남습니다."),
  ("1.0 None", "1.0 None",
   "블록 직후에는 None, 블록을 지운 뒤에는 원래 값입니다."),
  ("None and then an error, because asset properties cannot be removed", "None 후 오류(에셋 프로퍼티는 제거할 수 없어서)",
   "RemoveProperty는 오류 없이 에디트 타깃의 스펙을 지우고 True를 돌려줍니다.")],
 "합성 결과에서 '삭제'는 불가능하고, 블록과 스펙 제거는 다른 동작입니다.",
 ["PSRC-API-ATTRIBUTE", "PSRC-API-PRIM"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot"
{
    def Mesh "Body"
    {
        float sss:legacyTag = 1
    }
}
''')
stage = Usd.Stage.CreateInMemory()
for i in range(2):
    r = stage.DefinePrim(f"/Cell/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
stage.GetPrimAtPath("/Cell/R1").SetInstanceable(False)
body = stage.GetPrimAtPath("/Cell/R1/Body")
tag = body.GetAttribute("sss:legacyTag")
tag.Block()
blocked = tag.Get()
body.RemoveProperty("sss:legacyTag")
print(blocked, tag.Get())"""),
 check="out == 'None 1.0'"))

A(Q("PQ-D1-063", "PL-M05-03", "P1.10", "Advanced", "scenario",
 "An assembly holds 80 instanced robot components that inherit /_class_Robot. An internal property inside each robot's Body must disappear for all 80 while instancing is kept. What is the best approach?",
 "어셈블리에 /_class_Robot을 상속하는 인스턴스 로봇 컴포넌트 80개가 있습니다. 각 로봇 Body 안의 사내 프로퍼티를 80대 모두에서 없애되 인스턴싱은 유지해야 합니다. 가장 좋은 방법은 무엇입니까?",
 [("Block it once on an over of Body under /_class_Robot in the assembly layer",
   "어셈블리 레이어의 /_class_Robot 아래 Body over에서 한 번 블록",
   "상속 클래스 수정은 모든 인스턴스의 프로토타입에 반영되고 공유가 유지됩니다."),
  ("Block it on each robot's Body proxy, one by one", "로봇마다 Body 프록시에서 하나씩 블록",
   "프록시에는 쓸 수 없습니다."),
  ("De-instance all 80 robots and block the property on each Body", "80대 모두 디인스턴싱하고 각 Body에서 블록",
   "작동은 하지만 인스턴싱을 포기하므로 요구 조건을 어깁니다."),
  ("Call RemoveProperty on the assembly stage for each Body path", "어셈블리 스테이지에서 Body 경로마다 RemoveProperty 호출",
   "RemoveProperty는 에디트 타깃의 스펙만 지우며, 프록시 경로에는 쓸 수도 없습니다.")],
 "에셋이 상속 아크를 갖도록 설계되어 있으면 브로드캐스트 리파인이 가장 효율적입니다.",
 ["PSRC-LO-SG-BROADCAST", "PSRC-LO-SG-REFINE"]))

A(Q("PQ-D1-064", "PL-M05-03", "P1.10", "Intermediate", "scenario",
 "Only one of 80 instanced robots must lose a property inside its Body; the other 79 keep it. The asset has no class or variant for this. Which approach works?",
 "인스턴스 로봇 80대 중 한 대만 Body 안의 프로퍼티를 없애야 하고, 나머지 79대는 유지합니다. 에셋에는 이를 위한 클래스나 배리언트가 없습니다. 가능한 방법은 무엇입니까?",
 [("De-instance that one robot and block the property on its Body", "그 로봇 한 대를 디인스턴싱하고 Body에서 프로퍼티를 블록",
   "한 대만 공유를 포기하고 나머지는 인스턴싱을 유지합니다."),
  ("Author the block on that robot's Body proxy", "그 로봇의 Body 프록시에 블록 작성",
   "프록시는 편집할 수 없습니다."),
  ("Author the block in the robot asset file", "로봇 에셋 파일에 블록 작성",
   "80대 모두에서 프로퍼티가 사라집니다."),
  ("Author the block on /__Prototype_1/Body", "/__Prototype_1/Body에 블록 작성",
   "프로토타입은 편집할 수 없고, 바뀐다면 모든 인스턴스에 영향을 줍니다.")],
 "단일 인스턴스만 다른 경우 디인스턴싱이 가장 직접적입니다(비용: 그 한 대의 공유 상실).",
 ["PSRC-LO-SG-DEINSTANCE"],
 check=FLEET_CHECK_ASSET.replace('def Mesh "Body"\\n    {\\n    }', 'def Mesh "Body"\\n    {\\n        float tag = 1\\n    }') + """st = Usd.Stage.CreateInMemory()
for i in range(4):
    r = st.DefinePrim(f"/W/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
st.GetPrimAtPath("/W/R3").SetInstanceable(False)
st.GetPrimAtPath("/W/R3/Body").GetAttribute("tag").Block()
vals = [st.GetPrimAtPath(f"/W/R{i}/Body").GetAttribute("tag").Get() for i in range(4)]
ok = vals == [1.0, 1.0, 1.0, None] and all(st.GetPrimAtPath(f"/W/R{i}").IsInstance() for i in range(3))"""))

# ---------------- PL-M05-03 (P2.5) : 5 ----------------
A(Q("PQ-D2-012", "PL-M05-03", "P2.5", "Beginner", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("True None False", "True None False",
   "Block() 후에도 어트리뷰트는 존재(HasAttribute True)하고, 값은 None, HasAuthoredValue()는 False입니다."),
  ("False None False", "False None False",
   "블록은 프로퍼티를 삭제하지 않습니다."),
  ("True 12.0 True", "True 12.0 True",
   "블록은 약한 값을 가려 None을 돌려줍니다."),
  ("True None True", "True None True",
   "블록된 어트리뷰트는 '작성된 값'이 없는 것으로 취급됩니다.")],
 "값 블록 = 프로퍼티는 남고 값만 '없음'.",
 ["PSRC-API-ATTRIBUTE"],
 code=("python", "from pxr import Usd, Sdf\n" + ROBOT + """stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/Cell/R0")
robot.GetReferences().AddReference(asset.identifier)
body = stage.GetPrimAtPath("/Cell/R0/Body")
mass = body.GetAttribute("sss:massKg")
mass.Block()
print(body.HasAttribute("sss:massKg"), mass.Get(), mass.HasAuthoredValue())"""),
 check="out == 'True None False'"))

A(Q("PQ-D2-013", "PL-M05-03", "P2.5", "Advanced", "code-analysis",
 "Robot R1 selects the asset's 'clean' variant, which blocks sss:legacyTag. What does the code print?",
 "로봇 R1은 sss:legacyTag를 블록하는 에셋의 'clean' 배리언트를 선택합니다. 코드는 무엇을 출력합니까?",
 [("1.0 2", "1.0 2",
   "에셋이 Body에 legacyTag를 로컬로 작성해 같은 에셋의 배리언트 블록을 이깁니다. 선택이 달라 프로토타입은 2개가 됩니다."),
  ("None 2", "None 2",
   "에셋 안의 로컬 값이 배리언트보다 강해 블록이 적용되지 않습니다."),
  ("None 1", "None 1",
   "블록이 적용되지 않고, 배리언트 선택이 다르면 프로토타입도 따로 생깁니다."),
  ("1.0 1", "1.0 1",
   "R1의 배리언트 선택이 다르므로 프로토타입이 하나 더 생깁니다.")],
 "배리언트로 프로퍼티를 제거하려면 에셋이 그 프로퍼티를 배리언트 안에서만 작성해야 합니다.",
 ["PSRC-LO-SG-VARIANT", "PSRC-LO-LIVERPS-TRACE"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot" (
    variants = {
        string export = "full"
    }
    prepend variantSets = "export"
)
{
    def Mesh "Body"
    {
        float sss:legacyTag = 1
    }
    variantSet "export" = {
        "full" {
        }
        "clean" {
            over "Body"
            {
                float sss:legacyTag = None
            }
        }
    }
}
''')
stage = Usd.Stage.CreateInMemory()
for i in range(2):
    r = stage.DefinePrim(f"/Cell/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
stage.GetPrimAtPath("/Cell/R1").GetVariantSet("export").SetVariantSelection("clean")
print(stage.GetPrimAtPath("/Cell/R1/Body").GetAttribute("sss:legacyTag").Get(), len(stage.GetPrototypes()))"""),
 check="out == '1.0 2'"))

A(Q("PQ-D2-014", "PL-M05-03", "P2.5", "Beginner", "scenario",
 "The property to remove, sss:assetId, is authored on the instance root of each instanced component, not below it. What is the simplest correct action in the assembly?",
 "제거할 프로퍼티 sss:assetId는 각 인스턴스 컴포넌트의 하위가 아니라 인스턴스 루트에 작성되어 있습니다. 어셈블리에서 가장 간단한 올바른 조치는 무엇입니까?",
 [("Block it directly on each instance root, which is editable", "편집 가능한 각 인스턴스 루트에서 직접 블록",
   "인스턴스 루트는 프록시가 아니므로 바로 작성할 수 있고 인스턴싱도 유지됩니다."),
  ("De-instance every component first, because roots are read-only", "루트가 읽기 전용이므로 먼저 모든 컴포넌트를 디인스턴싱",
   "인스턴스 루트는 읽기 전용이 아닙니다."),
  ("Create a variant in the component asset for every component", "모든 컴포넌트를 위해 컴포넌트 에셋에 배리언트를 만든다",
   "루트 프로퍼티라면 불필요하게 복잡합니다."),
  ("Edit /__Prototype_N, where root properties are stored", "루트 프로퍼티가 저장된 /__Prototype_N을 편집",
   "프로토타입은 편집할 수 없습니다.")],
 "프로퍼티 위치(루트 vs 하위)에 따라 방법이 달라집니다.",
 ["PSRC-LO-SG-REFINE"],
 check=FLEET_CHECK_ASSET.replace('def Xform "R"\\n{\\n', 'def Xform "R"\\n{\\n    string sss:assetId = "A7"\\n') + """st = Usd.Stage.CreateInMemory()
for i in range(2):
    r = st.DefinePrim(f"/W/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
    r.GetAttribute("sss:assetId").Block()
ok = all(st.GetPrimAtPath(f"/W/R{i}").GetAttribute("sss:assetId").Get() is None for i in range(2)) and len(st.GetPrototypes()) == 1"""))

A(Q("PQ-D2-015", "PL-M05-03", "P2.5", "Intermediate", "concept",
 "What does Usd.Attribute.Block() author?",
 "Usd.Attribute.Block()은 무엇을 작성합니까?",
 [("A value-block opinion that makes weaker values resolve to no value", "약한 값들이 '값 없음'으로 해석되게 하는 값 블록 오피니언",
   "블록은 오피니언이므로 강도 규칙을 따르며, 그보다 약한 값을 가립니다."),
  ("A deletion of the attribute from every layer that defines it", "정의한 모든 레이어에서 어트리뷰트 삭제",
   "다른 레이어를 수정하지 않습니다. 현재 에디트 타깃에 오피니언 하나를 씁니다."),
  ("A reset to the schema fallback value for that attribute", "어트리뷰트의 스키마 fallback 값으로 재설정",
   "블록된 어트리뷰트는 fallback도 쓰지 않고 None을 돌려줍니다."),
  ("A lock that prevents stronger layers from authoring values", "더 강한 레이어가 값을 쓰지 못하게 하는 잠금",
   "더 강한 오피니언은 블록을 이길 수 있습니다.")],
 "블록은 '값 없음'을 나타내는 일반 오피니언입니다.",
 ["PSRC-API-ATTRIBUTE", "PSRC-LO-VALUERES"],
 check="""st = Usd.Stage.CreateInMemory()
m = UsdGeom.Mesh.Define(st, "/M")
a = m.GetSubdivisionSchemeAttr()
a.Block()
blocked = a.Get()
with Usd.EditContext(st, st.GetSessionLayer()):
    a.Set("none")
ok = blocked is None and a.Get() == "none"
"""))

A(Q("PQ-D2-016", "PL-M05-03", "P2.5", "Intermediate", "scenario",
 "A legacy property inside the robot component is no longer used by any project. Every assembly currently blocks it in its own way. What should be done?",
 "로봇 컴포넌트 안의 레거시 프로퍼티를 이제 어떤 프로젝트도 쓰지 않습니다. 현재 모든 어셈블리가 각자 방식으로 블록하고 있습니다. 어떻게 해야 합니까?",
 [("Remove it from the robot component asset itself and publish a new version", "로봇 컴포넌트 에셋 자체에서 제거하고 새 버전을 배포",
   "어떤 인스턴스에도 필요 없는 프로퍼티는 원본에서 지우는 것이 옳습니다. 어셈블리별 우회가 사라집니다."),
  ("Keep blocking it in every assembly, since assets must never change", "에셋은 절대 바뀌면 안 되므로 어셈블리마다 계속 블록",
   "불필요한 우회가 늘어나고 새 어셈블리마다 반복해야 합니다."),
  ("De-instance every robot in every assembly and delete the property", "모든 어셈블리의 모든 로봇을 디인스턴싱하고 프로퍼티 삭제",
   "인스턴싱을 모두 잃고, 합성 결과에서 약한 정의를 지울 수도 없습니다."),
  ("Add a variant named 'noLegacy' and select it everywhere", "'noLegacy' 배리언트를 추가하고 모든 곳에서 선택",
   "모두에게 필요 없는 것을 선택 사항으로 만드는 것은 과합니다.")],
 "제거 위치를 고르는 판단: 모든 곳에서 불필요하면 원본 에셋 수정.",
 ["PSRC-LO-SG-REFINE", "PSRC-LO-ASSET-WHY"]))

# ---------------- PL-M05-04 (P2.1) : 6 ----------------
A(Q("PQ-D2-017", "PL-M05-04", "P2.1", "Intermediate", "code-analysis",
 "A third prototype is appended and used for instance 4. What does the code print?",
 "세 번째 프로토타입을 끝에 추가하고 인스턴스 4에 사용합니다. 코드는 무엇을 출력합니까?",
 [("['Small', 'Large', 'Small', 'Large', 'Ball']", "['Small', 'Large', 'Small', 'Large', 'Ball']",
   "끝에 추가하면 기존 인덱스 0, 1은 그대로이고 인스턴스 4만 새 인덱스 2를 씁니다."),
  ("['Ball', 'Small', 'Ball', 'Small', 'Large']", "['Ball', 'Small', 'Ball', 'Small', 'Large']",
   "새 타깃을 앞에 넣었을 때의 결과입니다. AddTarget은 끝에 추가합니다."),
  ("['Small', 'Large', 'Small', 'Large', 'Large']", "['Small', 'Large', 'Small', 'Large', 'Large']",
   "protoIndices[4]를 새 인덱스로 바꿨습니다."),
  ("['Small', 'Large', 'Small', 'Large', 'Small']", "['Small', 'Large', 'Small', 'Large', 'Small']",
   "인스턴스 4는 새 인덱스 2를 가리킵니다.")],
 "프로토타입 추가: 정의 → prototypes 끝에 추가 → protoIndices 갱신.",
 ["PSRC-API-POINTINSTANCER", "PSRC-LO-PI-REFINE"],
 code=("python", """from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
pi = UsdGeom.PointInstancer.Define(stage, "/Warehouse/Boxes")
rel = pi.CreatePrototypesRel()
for name in ("Small", "Large"):
    rel.AddTarget(UsdGeom.Cube.Define(stage, f"/Warehouse/Boxes/Prototypes/{name}").GetPath())
pi.CreateProtoIndicesAttr([0, 1, 0, 1, 0])
pi.CreatePositionsAttr([(i, 0, 0) for i in range(5)])

rel.AddTarget(UsdGeom.Sphere.Define(stage, "/Warehouse/Boxes/Prototypes/Ball").GetPath())
indices = list(pi.GetProtoIndicesAttr().Get())
indices[4] = len(rel.GetTargets()) - 1
pi.GetProtoIndicesAttr().Set(indices)
names = [t.name for t in rel.GetTargets()]
print([names[i] for i in pi.GetProtoIndicesAttr().Get()])"""),
 check="out == \"['Small', 'Large', 'Small', 'Large', 'Ball']\""))

A(Q("PQ-D2-018", "PL-M05-04", "P2.1", "Beginner", "scenario",
 "Which sequence correctly adds a new prototype to an existing PointInstancer?",
 "기존 PointInstancer에 새 프로토타입을 추가하는 올바른 순서는 무엇입니까?",
 [("Define the prototype prim, append it to prototypes, update protoIndices for the instances that use it",
   "프로토타입 프림 정의 → prototypes에 추가 → 그것을 쓸 인스턴스의 protoIndices 갱신",
   "공식 학습 자료가 제시하는 세 단계입니다."),
  ("Add the new prim to protoIndices, then reference it from each instance",
   "새 프림을 protoIndices에 넣고 각 인스턴스에서 레퍼런스",
   "protoIndices는 정수 인덱스 배열이며, 인스턴스는 프림이 아니라 레퍼런스할 수 없습니다."),
  ("Mark the new prim instanceable; the instancer picks it up automatically",
   "새 프림을 instanceable로 표시하면 인스턴서가 자동으로 사용",
   "prototypes 관계에 추가하지 않으면 인스턴서는 그 프림을 모릅니다."),
  ("Append the prim to positions, since positions also select prototypes",
   "positions도 프로토타입을 고르므로 positions에 프림을 추가",
   "positions는 위치 배열이며 프로토타입 선택은 protoIndices가 합니다.")],
 "prototypes(관계) ↔ protoIndices(배열)의 관계를 묻습니다.",
 ["PSRC-LO-PI-REFINE", "PSRC-API-POINTINSTANCER"]))

A(Q("PQ-D2-019", "PL-M05-04", "P2.1", "Advanced", "code-analysis",
 "A developer inserts the new prototype at the FRONT of the targets list. What does the code print?",
 "개발자가 새 프로토타입을 타깃 목록의 맨 앞에 넣었습니다. 코드는 무엇을 출력합니까?",
 [("['Ball', 'Small', 'Ball', 'Small']", "['Ball', 'Small', 'Ball', 'Small']",
   "protoIndices는 그대로 [0, 1, 0, 1]인데 목록이 밀려 0이 Ball, 1이 Small을 가리킵니다. 기존 배치가 깨집니다."),
  ("['Small', 'Large', 'Small', 'Large']", "['Small', 'Large', 'Small', 'Large']",
   "인덱스는 이름이 아니라 위치를 가리키므로 앞에 끼워 넣으면 의미가 바뀝니다."),
  ("['Large', 'Ball', 'Large', 'Ball']", "['Large', 'Ball', 'Large', 'Ball']",
   "새 목록은 [Ball, Small, Large]입니다."),
  ("A validation error, because protoIndices no longer match", "protoIndices가 맞지 않아 검증 오류",
   "인덱스는 여전히 범위 안이라 오류 없이 잘못된 프로토타입이 배치됩니다.")],
 "새 프로토타입은 끝에 추가해야 기존 인덱스가 유지됩니다.",
 ["PSRC-API-POINTINSTANCER"],
 code=("python", """from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
pi = UsdGeom.PointInstancer.Define(stage, "/Boxes")
small = UsdGeom.Cube.Define(stage, "/Boxes/Prototypes/Small").GetPath()
large = UsdGeom.Cube.Define(stage, "/Boxes/Prototypes/Large").GetPath()
ball = UsdGeom.Sphere.Define(stage, "/Boxes/Prototypes/Ball").GetPath()
rel = pi.CreatePrototypesRel()
rel.SetTargets([small, large])
pi.CreateProtoIndicesAttr([0, 1, 0, 1])
rel.SetTargets([ball, small, large])       # inserted at the front
names = [t.name for t in rel.GetTargets()]
print([names[i] for i in pi.GetProtoIndicesAttr().Get()])"""),
 check="out == \"['Ball', 'Small', 'Ball', 'Small']\""))

A(Q("PQ-D2-020", "PL-M05-04", "P2.1", "Beginner", "concept",
 "What does protoIndices[i] mean on a UsdGeomPointInstancer?",
 "UsdGeomPointInstancer에서 protoIndices[i]는 무엇을 뜻합니까?",
 [("The index, in the prototypes targets, of the prototype used by instance i", "인스턴스 i가 사용하는 프로토타입의 prototypes 타깃 목록 내 인덱스",
   "protoIndices는 인스턴스마다 prototypes 목록의 위치를 가리킵니다."),
  ("The id of instance i used by invisibleIds and inactiveIds", "invisibleIds·inactiveIds가 쓰는 인스턴스 i의 id",
   "id는 별도의 ids 어트리뷰트에 있습니다."),
  ("The number of copies of prototype i that should be generated", "생성할 프로토타입 i의 복사 개수",
   "인스턴스 수는 protoIndices 배열 길이로 정해집니다."),
  ("The draw order of instance i relative to the other instances", "다른 인스턴스 대비 인스턴스 i의 그리기 순서",
   "그리기 순서와 관계없습니다.")],
 "인스턴스 수 = protoIndices 길이, 각 값 = prototypes 인덱스.",
 ["PSRC-API-POINTINSTANCER", "PSRC-LO-PI-INTRO"],
 check="""st = Usd.Stage.CreateInMemory()
pi = UsdGeom.PointInstancer.Define(st, "/P")
pi.CreatePrototypesRel().SetTargets([UsdGeom.Cube.Define(st, "/P/A").GetPath(), UsdGeom.Sphere.Define(st, "/P/B").GetPath()])
pi.CreateProtoIndicesAttr([1, 1, 0])
pi.CreatePositionsAttr([(0, 0, 0)] * 3)
ok = pi.GetInstanceCount() == 3"""))

A(Q("PQ-D2-021", "PL-M05-04", "P2.1", "Advanced", "code-analysis",
 "The Prototypes scope is made an 'over' before a new prototype is added with Define(). What does the code print?",
 "새 프로토타입을 Define()으로 추가하기 전에 Prototypes 스코프를 over로 만들었습니다. 코드는 무엇을 출력합니까?",
 [("Sdf.SpecifierDef 4", "Sdf.SpecifierDef 4",
   "Define()은 정의되지 않은(over) 조상을 def로 바꿉니다. 그래서 스코프가 def가 되고 프로토타입이 기본 순회에 다시 나타납니다."),
  ("Sdf.SpecifierOver 2", "Sdf.SpecifierOver 2",
   "Define()이 over 조상을 def로 바꿉니다. 스코프를 over로 하려면 모든 프로토타입을 만든 뒤 설정합니다."),
  ("Sdf.SpecifierOver 4", "Sdf.SpecifierOver 4",
   "over 스코프라면 그 아래 프로토타입은 기본 순회에서 빠집니다."),
  ("Sdf.SpecifierDef 2", "Sdf.SpecifierDef 2",
   "스코프가 def가 되었으므로 /Bin/Prototypes와 그 아래 프로토타입까지 순회됩니다.")],
 "프로토타입 스코프를 over로 만드는 것은 모든 프로토타입을 정의한 뒤에 합니다.",
 ["PSRC-LO-PI-INTRO", "PSRC-API-STAGE"],
 code=("python", """from pxr import Usd, UsdGeom, Sdf
stage = Usd.Stage.CreateInMemory()
pi = UsdGeom.PointInstancer.Define(stage, "/Bin")
UsdGeom.Cube.Define(stage, "/Bin/Prototypes/Box")
scope = stage.GetPrimAtPath("/Bin/Prototypes")
scope.SetSpecifier(Sdf.SpecifierOver)
UsdGeom.Sphere.Define(stage, "/Bin/Prototypes/Ball")      # added later
print(scope.GetSpecifier(), len(list(stage.Traverse())))"""),
 check="out == 'Sdf.SpecifierDef 4'"))

A(Q("PQ-D2-022", "PL-M05-04", "P2.1", "Intermediate", "scenario",
 "Where should prototype prims for a PointInstancer usually live, and why?",
 "PointInstancer의 프로토타입 프림은 보통 어디에 두며, 그 이유는 무엇입니까?",
 [("Under an 'over' Scope below the instancer, so default traversals and renderers skip the originals",
   "인스턴서 아래 over 스코프. 기본 순회와 렌더러가 원본을 건너뛰게 하려고",
   "공식 학습 자료의 권장 방식입니다. 프로토타입 원본이 장면에 따로 그려지지 않습니다."),
  ("At the stage root as regular def prims, so they can be selected in viewers",
   "뷰어에서 선택할 수 있도록 스테이지 루트의 일반 def 프림",
   "원본이 일반 지오메트리로 렌더링되고 순회에도 섞입니다."),
  ("In a separate layer that is muted whenever the scene renders",
   "장면을 렌더링할 때마다 뮤트하는 별도 레이어",
   "뮤트하면 프로토타입 자체가 사라져 인스턴서가 그릴 것이 없습니다."),
  ("Under /__Prototype_N, which is reserved for point instancing",
   "포인트 인스턴싱 전용으로 예약된 /__Prototype_N 아래",
   "/__Prototype_N은 씬그래프 인스턴싱이 런타임에 만드는 경로입니다.")],
 "프로토타입 배치 모범 사례.",
 ["PSRC-LO-PI-INTRO"],
 check=PI_SETUP.replace("from pxr import Usd, UsdGeom\n", "") + """stage.GetPrimAtPath("/Bin/Prototypes").SetSpecifier(Sdf.SpecifierOver)
ok = [str(p.GetPath()) for p in stage.Traverse()] == ["/Bin"] and pi.GetInstanceCount() == 5"""))

# ---------------- PL-M05-04 (P2.3) : 6 ----------------
A(Q("PQ-D2-023", "PL-M05-04", "P2.3", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("[10.0] [True, True, True, False, True]", "[10.0] [True, True, True, False, True]",
   "InvisId(3, 10)은 invisibleIds를 시간 10의 타임 샘플로 작성하고, 시간 10의 마스크에서 인스턴스 3이 False입니다."),
  ("[] [True, True, True, False, True]", "[] [True, True, True, False, True]",
   "InvisId에 시간을 주면 그 시간의 타임 샘플이 작성됩니다."),
  ("[10.0] [True, True, True, True, True]", "[10.0] [True, True, True, True, True]",
   "비가시 id도 마스크에 반영됩니다."),
  ("[10.0] [True, True, False, True, True]", "[10.0] [True, True, False, True, True]",
   "ids가 없으므로 id 3은 인덱스 3(네 번째)입니다.")],
 "invisibleIds는 타임 샘플이 가능한 어트리뷰트입니다.",
 ["PSRC-API-POINTINSTANCER", "PSRC-LO-PI-REFINE"],
 code=("python", PI_SETUP + """pi.InvisId(3, 10)
print(pi.GetInvisibleIdsAttr().GetTimeSamples(), list(pi.ComputeMaskAtTime(10)))"""),
 check="out == '[10.0] [True, True, True, False, True]'"))

A(Q("PQ-D2-024", "PL-M05-04", "P2.3", "Beginner", "scenario",
 "In a recorded simulation, boxes disappear from a shelf one by one as they are picked. Which mechanism should hide them?",
 "기록된 시뮬레이션에서 상자를 집을 때마다 선반에서 하나씩 사라집니다. 어떤 방법으로 숨겨야 합니까?",
 [("invisibleIds with time samples (e.g. InvisId(id, time))", "타임 샘플이 있는 invisibleIds (예: InvisId(id, time))",
   "시간에 따라 켜고 끄는 경우 invisibleIds를 씁니다."),
  ("inactiveIds, because it is list-edited per frame", "프레임마다 list-edit되는 inactiveIds",
   "inactiveIds는 메타데이터라 시간에 따라 바꿀 수 없습니다."),
  ("Removing entries from positions at each frame", "프레임마다 positions에서 항목 제거",
   "배열 길이가 바뀌면 protoIndices 등과 어긋나고 인스턴스 정체성이 흔들립니다."),
  ("Setting the instancer's visibility to invisible", "인스턴서의 visibility를 invisible로 설정",
   "모든 상자가 한꺼번에 사라집니다.")],
 "시간 변화 = invisibleIds, 영구 제거 = inactiveIds.",
 ["PSRC-LO-PI-REFINE", "PSRC-API-POINTINSTANCER"],
 check=PI_SETUP.replace("from pxr import Usd, UsdGeom\n", "") + """for t, i in ((10, 0), (20, 1)):
    pi.InvisIds(list(range(i + 1)), t)
m5, m15, m25 = (list(pi.ComputeMaskAtTime(t)) for t in (5, 15, 25))
ok = m5 == [] and m15[:2] == [False, True] and m25[:2] == [False, False]"""))

A(Q("PQ-D2-025", "PL-M05-04", "P2.3", "Intermediate", "scenario",
 "Damaged pallets must be pruned from a PointInstancer for the whole shot, and a later department layer must be able to restore a few of them sparsely. Which mechanism fits?",
 "파손된 팔레트를 PointInstancer에서 장면 전체 시간 동안 잘라내야 하고, 나중 부서 레이어가 그중 몇 개를 희소하게 복원할 수 있어야 합니다. 어떤 방법이 적합합니까?",
 [("inactiveIds via DeactivateId, because it is a list-op that can be edited sparsely",
   "DeactivateId로 작성하는 inactiveIds. 희소하게 편집할 수 있는 list-op이므로",
   "inactiveIds는 int64 list-op 메타데이터라 다른 레이어에서 일부 id만 추가·삭제할 수 있습니다."),
  ("invisibleIds, because attributes can be blocked by later layers",
   "나중 레이어가 블록할 수 있는 어트리뷰트인 invisibleIds",
   "블록하면 모든 숨김이 함께 풀립니다. 배열을 희소하게 편집할 수 없습니다."),
  ("A variant per pallet that toggles its visibility", "팔레트마다 가시성을 전환하는 배리언트",
   "포인트 인스턴스는 프림이 아니어서 인스턴스별 배리언트를 둘 수 없습니다."),
  ("Setting scales to zero for damaged pallets", "파손 팔레트의 scales를 0으로 설정",
   "숨김을 흉내 낼 뿐이며 배열 전체를 다시 써야 하고 희소 복원이 불가능합니다.")],
 "inactiveIds의 장점: list-edit로 희소하게 추가·제거.",
 ["PSRC-LO-PI-REFINE", "PSRC-API-POINTINSTANCER"],
 check=PI_SETUP.replace("from pxr import Usd, UsdGeom\n", "") + """pi.DeactivateIds([1, 2, 3])
op = pi.GetPrim().GetMetadata("inactiveIds")
ok = isinstance(op, Sdf.Int64ListOp) and list(op.explicitItems) == [1, 2, 3]"""))

A(Q("PQ-D2-026", "PL-M05-04", "P2.3", "Advanced", "code-analysis",
 "The instancer has authored ids. What does the code print?",
 "인스턴서에 ids가 작성되어 있습니다. 코드는 무엇을 출력합니까?",
 [("[] [True, True, False, True, True]", "[] [True, True, False, True, True]",
   "ids가 있으면 DeactivateId 인자는 id입니다. id 2는 없어서 아무것도 숨겨지지 않고(빈 마스크), id 102는 세 번째 인스턴스입니다."),
  ("[True, True, False, True, True] [True, True, False, True, True]", "[True, True, False, True, True] [True, True, False, True, True]",
   "ids가 작성된 뒤에는 인덱스 2가 아니라 id 2를 찾습니다."),
  ("[] []", "[] []",
   "id 102는 존재하므로 세 번째 인스턴스가 비활성화됩니다."),
  ("[True, True, False, True, True] [True, True, True, True, True]", "[True, True, False, True, True] [True, True, True, True, True]",
   "두 결과가 반대입니다.")],
 "ids 어트리뷰트가 있으면 숨기기 API는 id 기준입니다. 빈 마스크는 '모두 표시'입니다.",
 ["PSRC-API-POINTINSTANCER"],
 code=("python", PI_SETUP + """pi.CreateIdsAttr([100, 101, 102, 103, 104])
pi.DeactivateId(2)
first = list(pi.ComputeMaskAtTime(0))
pi.DeactivateId(102)
print(first, list(pi.ComputeMaskAtTime(0)))"""),
 check="out == '[] [True, True, False, True, True]'"))

A(Q("PQ-D2-027", "PL-M05-04", "P2.3", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("3 5", "3 5",
   "기본적으로 마스크가 적용되어 숨긴 2개가 빠지고, IgnoreMask를 주면 5개 모두 계산됩니다."),
  ("5 5", "5 5",
   "ComputeInstanceTransformsAtTime은 기본값으로 마스크를 적용합니다."),
  ("3 3", "3 3",
   "IgnoreMask는 숨긴 인스턴스까지 포함합니다."),
  ("5 3", "5 3",
   "두 호출의 결과가 반대입니다.")],
 "숨긴 인스턴스의 변환이 필요하면 applyMask=IgnoreMask를 씁니다.",
 ["PSRC-API-POINTINSTANCER", "PSRC-LO-PI-REFINE"],
 code=("python", PI_SETUP + """pi.DeactivateId(1)
pi.InvisId(3, Usd.TimeCode.Default())
t = Usd.TimeCode.Default()
masked = pi.ComputeInstanceTransformsAtTime(t, t)
everything = pi.ComputeInstanceTransformsAtTime(t, t, applyMask=UsdGeom.PointInstancer.IgnoreMask)
print(len(masked), len(everything))"""),
 check="out == '3 5'"))

A(Q("PQ-D2-028", "PL-M05-04", "P2.3", "Beginner", "concept",
 "How is inactiveIds stored on a PointInstancer?",
 "PointInstancer에서 inactiveIds는 어떻게 저장됩니까?",
 [("As int64 list-op metadata on the prim, which cannot be time-sampled", "프림의 int64 list-op 메타데이터. 타임 샘플 불가",
   "DeactivateId는 inactiveIds 메타데이터를 작성합니다. 시간에 따라 바뀌지 않습니다."),
  ("As an int64 array attribute that can be time-sampled", "타임 샘플이 가능한 int64 배열 어트리뷰트",
   "이 설명은 invisibleIds에 해당합니다."),
  ("As a relationship to the hidden prototype prims", "숨긴 프로토타입 프림으로의 관계",
   "inactiveIds는 인스턴스 id 목록이며 프로토타입 관계가 아닙니다."),
  ("As a boolean primvar with one value per instance", "인스턴스마다 값 하나를 갖는 boolean primvar",
   "primvar가 아니라 메타데이터입니다.")],
 "invisibleIds(어트리뷰트, 시간 변화 가능) vs inactiveIds(메타데이터 list-op).",
 ["PSRC-API-POINTINSTANCER", "PSRC-LO-PI-REFINE"],
 check=PI_SETUP.replace("from pxr import Usd, UsdGeom\n", "") + """pi.DeactivateId(0)
ok = pi.GetPrim().HasMetadata("inactiveIds") and not pi.GetPrim().HasAttribute("inactiveIds") and pi.GetInvisibleIdsAttr().GetTypeName() == Sdf.ValueTypeNames.Int64Array"""))
