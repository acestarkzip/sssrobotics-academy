"""Batch 2 questions for PM03 (PL-M03-01 .. PL-M03-05): PQ-D1-004..034 and PQ-D6-004..010.
The FIRST option is the correct one (see q_common.Q)."""
from q_common import Q

QUESTIONS = []
A = QUESTIONS.append

ROBOT_ASSET = """asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def "Robot"
{
    def "Arm"
    {
        float reach = 1
    }
}
''')
"""

# ---------------- PL-M03-01 (P1.3) : 7 ----------------
A(Q("PQ-D1-004", "PL-M03-01", "P1.3", "Beginner", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("['/Gripper', '/Notes']", "['/Gripper', '/Notes']",
   "서브레이어는 레이어의 모든 루트 프림을 같은 경로로 가져옵니다. defaultPrim과 무관합니다."),
  ("['/Gripper']", "['/Gripper']",
   "defaultPrim만 가져오는 것은 경로 없이 작성한 레퍼런스·페이로드의 동작입니다."),
  ("['/Cell', '/Cell/Gripper']", "['/Cell', '/Cell/Gripper']",
   "서브레이어는 네임스페이스를 재매핑하지 않습니다. /Cell 아래로 옮겨지지 않습니다."),
  ("[] because sublayered prims are only overs until the layer is saved",
   "[] (서브레이어의 프림은 저장 전까지 over라서)",
   "익명 레이어도 즉시 합성됩니다. 저장 여부와 관계없이 def 프림은 순회됩니다.")],
 "서브레이어와 레퍼런스의 차이(레이어 전체 vs 프림 하나, 재매핑 없음 vs 재매핑)를 확인하는 문항입니다.",
 ["PSRC-LO-SUBLAYERS", "PSRC-LO-REFERENCES"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("gripper.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Gripper"
)
def "Gripper"
{
}
def "Notes"
{
}
''')
root = Sdf.Layer.CreateAnonymous()
root.subLayerPaths.append(asset.identifier)
stage = Usd.Stage.Open(root)
print([str(p.GetPath()) for p in stage.Traverse()])"""),
 check="out == \"['/Gripper', '/Notes']\""))

A(Q("PQ-D1-005", "PL-M03-01", "P1.3", "Beginner", "scenario",
 "The layout team and the lighting team must edit the same factory scene at the same time without overwriting each other's files. Which composition arc fits best?",
 "레이아웃 팀과 조명 팀이 서로의 파일을 덮어쓰지 않고 같은 공장 장면을 동시에 편집해야 합니다. 어떤 컴포지션 아크가 가장 적합합니까?",
 [("Sublayers: one layer per team, listed in the scene's root layer",
   "서브레이어: 팀마다 레이어 하나, 장면 루트 레이어에 나열",
   "같은 장면 네임스페이스에 팀별 기여를 합치는 용도가 서브레이어입니다. 각 팀은 자기 레이어만 씁니다."),
  ("References: each team references the scene into a new prim of its own file",
   "레퍼런스: 각 팀이 장면을 자기 파일의 새 프림으로 참조",
   "레퍼런스는 경로를 재매핑하므로 두 팀의 결과가 서로 다른 프림 아래에 생겨 하나의 장면으로 합쳐지지 않습니다."),
  ("Payloads: each team's edits are loaded only when that team opens the scene",
   "페이로드: 각 팀의 수정은 그 팀이 장면을 열 때만 로드",
   "페이로드는 로딩 제어용 아크입니다. 동시 편집 문제를 해결하지 않습니다."),
  ("Specializes: the lighting layer specializes the layout layer so neither can win",
   "특수화: 조명 레이어가 레이아웃 레이어를 특수화해 어느 쪽도 이기지 않게 함",
   "특수화는 프림 사이의 아크이며 레이어를 합치는 수단이 아닙니다. 또 오피니언 승패는 항상 정해집니다.")],
 "부서·작업자별 기여를 같은 경로로 합치는 것은 서브레이어의 대표적 용도입니다.",
 ["PSRC-LO-SUBLAYERS", "PSRC-LO-WORKSTREAMS"]))

A(Q("PQ-D1-006", "PL-M03-01", "P1.3", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("False False", "False False",
   "LoadNone으로 열면 페이로드가 언로드 상태이고, 언로드된 페이로드의 자식 프림은 합성되지 않아 존재하지 않습니다."),
  ("False True", "False True",
   "언로드 상태에서는 페이로드 내용이 합성되지 않으므로 /Cell/R0/Body는 유효하지 않습니다."),
  ("True True", "True True",
   "Usd.Stage.LoadNone은 모든 페이로드를 언로드한 상태로 엽니다."),
  ("True False", "True False",
   "프림이 로드되었다면 페이로드 내용인 Body도 존재해야 합니다.")],
 "LoadNone, IsLoaded(), 언로드된 페이로드 하위 프림의 존재 여부를 묻습니다.",
 ["PSRC-LO-PAYLOADS", "PSRC-API-STAGE"],
 code=("python", """from pxr import Usd, Sdf
heavy = Sdf.Layer.CreateAnonymous("robot_geo.usda")
heavy.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def "Robot"
{
    def "Body"
    {
    }
}
''')
stage = Usd.Stage.Open(Sdf.Layer.CreateAnonymous(), Usd.Stage.LoadNone)
robot = stage.DefinePrim("/Cell/R0")
robot.GetPayloads().AddPayload(heavy.identifier)
print(robot.IsLoaded(), stage.GetPrimAtPath("/Cell/R0/Body").IsValid())"""),
 check="out == 'False False'"))

A(Q("PQ-D1-007", "PL-M03-01", "P1.3", "Intermediate", "scenario",
 "A city-scale digital twin takes minutes to open. Users usually inspect one district at a time. Which change gives them a fast open and on-demand detail?",
 "도시 규모 디지털 트윈을 여는 데 몇 분이 걸립니다. 사용자는 보통 한 번에 한 구역만 봅니다. 빠르게 열고 필요할 때 상세 데이터를 보게 하려면 어떻게 바꿔야 합니까?",
 [("Bring each district's heavy contents in through payloads and open with LoadNone",
   "각 구역의 무거운 내용을 페이로드로 가져오고 LoadNone으로 연다",
   "페이로드는 로드/언로드할 수 있어 필요한 구역만 Load()하면 됩니다."),
  ("Convert every district reference into a sublayer of the city root layer",
   "모든 구역 레퍼런스를 도시 루트 레이어의 서브레이어로 바꾼다",
   "서브레이어는 언로드할 수 없어 항상 전체가 합성됩니다."),
  ("Mark every district prim inactive and activate the ones being inspected",
   "모든 구역 프림을 비활성으로 표시하고 보는 구역만 활성화한다",
   "활성 상태는 레이어에 기록되는 오피니언이라 사용자마다 바꾸면 공유 파일이 수정됩니다. 로딩 제어는 페이로드가 맞습니다."),
  ("Mute the layers of all districts that are not inspected at the moment",
   "지금 보지 않는 모든 구역의 레이어를 뮤트한다",
   "뮤트는 레이어 스택의 레이어에 적용합니다. 레퍼런스로 들어온 구역 에셋을 선택적으로 늦게 로드하는 표준 방법은 페이로드입니다.")],
 "페이로드의 존재 이유가 '지연 로딩'입니다. 활성/비활성은 장면 내용 자체를 바꾸는 오피니언입니다.",
 ["PSRC-LO-PAYLOADS", "PSRC-LO-REFPAYLOAD"]))

A(Q("PQ-D1-008", "PL-M03-01", "P1.3", "Intermediate", "code-analysis",
 "The referenced layer has no defaultPrim. What does the code print?",
 "참조한 레이어에는 defaultPrim이 없습니다. 코드는 무엇을 출력합니까?",
 [("None 1", "None 1",
   "경로 없는 레퍼런스가 defaultPrim 없는 레이어를 가리키면 해석되지 않아 아무 오피니언도 들어오지 않고 컴포지션 오류가 1개 기록됩니다."),
  ("5.0 0", "5.0 0",
   "레이어의 첫 번째 루트 프림이 자동으로 선택되지는 않습니다."),
  ("5.0 1", "5.0 1",
   "레퍼런스가 해석되지 않았으므로 x 값도 들어오지 않습니다."),
  ("A Tf.ErrorException is raised by AddReference()", "AddReference()에서 Tf.ErrorException 발생",
   "AddReference는 아크를 작성할 뿐이며 해석 실패는 합성 시 컴포지션 오류로 보고됩니다(경고 출력).")],
 "레퍼런스는 대상 프림 경로 또는 defaultPrim이 필요합니다. 오류는 stage.GetCompositionErrors()로 확인합니다.",
 ["PSRC-API-REFERENCES", "PSRC-LO-REFERENCES"],
 code=("python", """from pxr import Usd, Sdf
part = Sdf.Layer.CreateAnonymous("part.usda")
part.ImportFromString('''#usda 1.0
def "Part"
{
    float x = 5
}
''')
stage = Usd.Stage.CreateInMemory()
fixture = stage.DefinePrim("/Cell/Fixture")
fixture.GetReferences().AddReference(part.identifier)
print(fixture.GetAttribute("x").Get(), len(stage.GetCompositionErrors()))"""),
 check="out == 'None 1'"))

A(Q("PQ-D1-009", "PL-M03-01", "P1.3", "Intermediate", "scenario",
 "cell.usda sublayers tuning.usda, which sets /Cell/Robot.maxSpeed = 2. /Cell/Robot references robot.usda, which sets maxSpeed = 3 on its root prim. What is the composed value?",
 "cell.usda는 tuning.usda를 서브레이어로 가지며, tuning.usda는 /Cell/Robot.maxSpeed = 2를 씁니다. /Cell/Robot은 robot.usda를 레퍼런스하고, robot.usda는 루트 프림에 maxSpeed = 3을 씁니다. 합성된 값은 무엇입니까?",
 [("2, because opinions from the layer stack are local and beat references",
   "2, 레이어 스택의 오피니언은 로컬이라 레퍼런스를 이김",
   "서브레이어는 같은 레이어 스택의 일부이므로 그 오피니언은 L(로컬)입니다."),
  ("3, because a reference is a stronger arc than a sublayer",
   "3, 레퍼런스가 서브레이어보다 강한 아크",
   "서브레이어는 아크로 비교되지 않고 로컬 레이어 스택을 이룹니다. 레퍼런스(R)는 로컬보다 약합니다."),
  ("3, because the value authored on the asset's own root prim always wins",
   "3, 에셋 자신의 루트 프림에 쓴 값이 항상 이김",
   "에셋 쪽 값은 레퍼런스를 통해 들어오므로 장면의 로컬 값보다 약합니다."),
  ("It depends on which of the two files was saved last",
   "두 파일 중 나중에 저장된 쪽",
   "강도는 저장 시점이 아니라 레이어 위치와 아크로 결정됩니다.")],
 "LIVERPS의 L에는 루트 레이어뿐 아니라 그 서브레이어까지 포함됩니다.",
 ["PSRC-LO-LIVERPS", "PSRC-LO-SUBLAYERS"],
 check="""tuning = Sdf.Layer.CreateAnonymous()
tuning.ImportFromString('#usda 1.0\\nover "Cell"\\n{\\n    over "Robot"\\n    {\\n        float maxSpeed = 2\\n    }\\n}\\n')
asset = Sdf.Layer.CreateAnonymous()
asset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "Robot"\\n)\\ndef "Robot"\\n{\\n    float maxSpeed = 3\\n}\\n')
root = Sdf.Layer.CreateAnonymous()
root.subLayerPaths.append(tuning.identifier)
st = Usd.Stage.Open(root)
st.DefinePrim("/Cell/Robot").GetReferences().AddReference(asset.identifier)
ok = st.GetPrimAtPath("/Cell/Robot").GetAttribute("maxSpeed").Get() == 2"""))

A(Q("PQ-D1-010", "PL-M03-01", "P1.3", "Advanced", "scenario",
 "A robot asset will be placed 50 times under different paths in a cell, and the cell must open quickly with robot geometry loadable per robot. Which structure meets both needs?",
 "로봇 에셋을 셀 안의 서로 다른 경로에 50번 배치해야 하고, 셀은 빠르게 열리면서 로봇별로 지오메트리를 로드할 수 있어야 합니다. 두 요구를 모두 만족하는 구조는 무엇입니까?",
 [("Reference a light interface layer per robot; the interface payloads the geometry",
   "로봇마다 가벼운 인터페이스 레이어를 레퍼런스하고, 인터페이스가 지오메트리를 페이로드",
   "레퍼런스/페이로드 패턴입니다. 레퍼런스로 경로를 재매핑해 여러 번 배치하고, 페이로드로 로딩을 제어합니다."),
  ("Sublayer the robot file 50 times, each entry with a different layer offset",
   "로봇 파일을 서로 다른 레이어 오프셋으로 50번 서브레이어",
   "서브레이어는 경로를 재매핑하지 않아 50개가 모두 같은 경로에 겹치며, 오프셋은 시간만 바꿉니다."),
  ("Copy the robot's prims into the cell file 50 times with Sdf.CopySpec",
   "Sdf.CopySpec으로 로봇 프림을 셀 파일에 50번 복사",
   "복사는 재사용·로딩 제어가 없고 원본 변경이 반영되지 않습니다."),
  ("Specialize a single hidden robot prim from 50 empty placeholder prims",
   "숨긴 로봇 프림 하나를 빈 자리표시 프림 50개에서 특수화",
   "특수화는 가장 약한 아크이고 로딩 제어 기능이 없습니다.")],
 "레퍼런스는 배치(재매핑), 페이로드는 로딩 제어를 담당합니다. 둘을 조합한 것이 레퍼런스/페이로드 패턴입니다.",
 ["PSRC-LO-REFPAYLOAD", "PSRC-LO-PAYLOADS", "PSRC-LO-REFERENCES"]))

# ---------------- PL-M03-02 (P1.6) : 5 ----------------
A(Q("PQ-D1-011", "PL-M03-02", "P1.6", "Beginner", "concept",
 "Which list gives the LIVERPS strength order from strongest to weakest?",
 "LIVERPS 강도 순서를 가장 강한 것부터 바르게 나열한 것은 무엇입니까?",
 [("Local, Inherits, VariantSets, Relocates, References, Payloads, Specializes",
   "로컬, 상속, 배리언트, 재배치, 레퍼런스, 페이로드, 특수화",
   "L-I-V-E-R-P-S 순서입니다."),
  ("Local, VariantSets, Inherits, Relocates, References, Payloads, Specializes",
   "로컬, 배리언트, 상속, 재배치, 레퍼런스, 페이로드, 특수화",
   "상속(I)이 배리언트(V)보다 강합니다."),
  ("Local, Inherits, VariantSets, Relocates, Payloads, References, Specializes",
   "로컬, 상속, 배리언트, 재배치, 페이로드, 레퍼런스, 특수화",
   "레퍼런스(R)가 페이로드(P)보다 강합니다."),
  ("Specializes, Inherits, VariantSets, Relocates, References, Payloads, Local",
   "특수화, 상속, 배리언트, 재배치, 레퍼런스, 페이로드, 로컬",
   "특수화는 가장 약하고 로컬이 가장 강합니다.")],
 "약어 그대로 L > I > V > E(rElocates) > R > P > S입니다.",
 ["PSRC-LO-LIVERPS", "PSRC-GLOSSARY"]))

A(Q("PQ-D1-012", "PL-M03-02", "P1.6", "Intermediate", "code-analysis",
 "/P inherits /_cls, has variant 'a' selected, references an asset and specializes /_spec. What does the code print?",
 "/P는 /_cls를 상속하고, 배리언트 'a'가 선택되어 있으며, 에셋을 레퍼런스하고 /_spec을 특수화합니다. 코드는 무엇을 출력합니까?",
 [("2.0 3.0 1.0", "2.0 3.0 1.0",
   "v는 상속(2)이 배리언트(3)를, w는 배리언트(3)가 레퍼런스(1)를, r은 레퍼런스(1)가 특수화(9)를 이깁니다."),
  ("3.0 3.0 1.0", "3.0 3.0 1.0",
   "v에서 상속(I)이 배리언트(V)보다 강하므로 2.0입니다."),
  ("2.0 1.0 9.0", "2.0 1.0 9.0",
   "배리언트는 레퍼런스보다, 레퍼런스는 특수화보다 강합니다."),
  ("1.0 1.0 1.0", "1.0 1.0 1.0",
   "레퍼런스한 에셋 값이 항상 이기는 것은 아닙니다. 상속·배리언트가 더 강합니다.")],
 "한 프림에 여러 아크가 있을 때 속성마다 가장 강한 아크의 값이 선택됩니다.",
 ["PSRC-LO-LIVERPS", "PSRC-LO-LIVERPS-TRACE"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("arm.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Arm"
)
def "Arm"
{
    float v = 1
    float w = 1
    float r = 1
}
''')
stage = Usd.Stage.CreateInMemory()
stage.GetRootLayer().ImportFromString('''#usda 1.0
class "_cls"
{
    float v = 2
}
def "P" (
    inherits = </_cls>
    specializes = </_spec>
    variants = {
        string vs = "a"
    }
    prepend variantSets = "vs"
)
{
    variantSet "vs" = {
        "a" {
            float v = 3
            float w = 3
        }
    }
}
def "_spec"
{
    float r = 9
}
''')
p = stage.GetPrimAtPath("/P")
p.GetReferences().AddReference(asset.identifier)
print(*[p.GetAttribute(n).Get() for n in ("v", "w", "r")])"""),
 check="out == '2.0 3.0 1.0'"))

A(Q("PQ-D1-013", "PL-M03-02", "P1.6", "Advanced", "code-analysis",
 "The asset selects variant 'red', yet the code prints something else. What does it print, and why?",
 "에셋은 배리언트 'red'를 선택하지만 코드는 다른 값을 출력합니다. 무엇을 출력하며 이유는 무엇입니까?",
 [("grey: inside the asset, its local opinion beats its own variant",
   "grey: 에셋 안에서는 에셋의 로컬 오피니언이 자기 배리언트를 이김",
   "LIVERPS는 참조한 에셋 안에서도 재귀적으로 적용됩니다. 같은 레이어 스택의 로컬 값이 배리언트보다 강합니다."),
  ("red: the selected variant always overrides the prim's own values",
   "red: 선택된 배리언트가 항상 프림 자체 값을 덮음",
   "배리언트(V)는 로컬(L)보다 약합니다. 에셋 안에서도 마찬가지입니다."),
  ("None: conflicting opinions in one layer cancel each other out",
   "None: 한 레이어 안의 상충 오피니언은 서로 상쇄됨",
   "오피니언은 상쇄되지 않고 강도 순서대로 하나가 이깁니다."),
  ("grey: variant selections are ignored on referenced prims",
   "grey: 참조된 프림에서는 배리언트 선택이 무시됨",
   "배리언트 선택은 참조된 프림에서도 작동합니다. 이 결과의 원인은 강도 순서입니다.")],
 "배리언트로 바꿀 값은 배리언트 안에만 작성해야 합니다.",
 ["PSRC-LO-LIVERPS-TRACE", "PSRC-LO-VARIANTS"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def "Robot" (
    variants = {
        string paint = "red"
    }
    prepend variantSets = "paint"
)
{
    token sss:paint = "grey"
    variantSet "paint" = {
        "red" {
            token sss:paint = "red"
        }
    }
}
''')
stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/Cell/Robot")
robot.GetReferences().AddReference(asset.identifier)
print(robot.GetAttribute("sss:paint").Get())"""),
 check="out == 'grey'"))

A(Q("PQ-D1-014", "PL-M03-02", "P1.6", "Beginner", "scenario",
 "A new team member asks for a one-sentence explanation of LIVERPS. Which explanation is accurate?",
 "신입 팀원이 LIVERPS를 한 문장으로 설명해 달라고 합니다. 정확한 설명은 무엇입니까?",
 [("Values you author here beat class edits, which beat the chosen variant, which beat referenced content; specializes only fills gaps",
   "여기서 직접 쓴 값 > 클래스 수정 > 선택한 배리언트 > 참조로 가져온 내용 순으로 이기고, 특수화는 빈 곳만 채운다",
   "로컬 > 상속 > 배리언트 > (재배치) > 레퍼런스·페이로드 > 특수화의 흐름을 쉽게 풀어 쓴 설명입니다."),
  ("Referenced assets win because they are the original source; local edits only fill gaps",
   "참조한 에셋이 원본이라 이기고, 로컬 수정은 빈 곳만 채운다",
   "순서가 반대입니다. 로컬 오피니언이 가장 강합니다."),
  ("The most recently saved layer wins, and arcs only decide ties between saves",
   "가장 최근에 저장된 레이어가 이기고, 아크는 저장 시점이 같을 때만 승패를 정한다",
   "저장 시점은 강도와 무관합니다."),
  ("Variants beat everything, because a selection is an explicit user choice",
   "선택은 사용자의 명시적 선택이라 배리언트가 모든 것을 이긴다",
   "배리언트는 로컬과 상속보다 약합니다.")],
 "시험 과제 P1.6은 LIVERPS를 '쉽게 설명'하는 능력을 묻습니다.",
 ["PSRC-LO-LIVERPS"]))

A(Q("PQ-D1-015", "PL-M03-02", "P1.6", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("7.0 5.0", "7.0 5.0",
   "payloadKg는 레퍼런스(7)가 특수화(5)를 이기고, reachM은 특수화만 값을 주므로 5.0입니다."),
  ("5.0 5.0", "5.0 5.0",
   "특수화는 가장 약한 아크라 레퍼런스 값 7을 이기지 못합니다."),
  ("7.0 None", "7.0 None",
   "다른 오피니언이 없으면 특수화 값이 사용됩니다."),
  ("5.0 None", "5.0 None",
   "특수화는 레퍼런스보다 약하고, 값이 없는 곳은 채웁니다.")],
 "특수화는 '기본값 제공' 아크로, 다른 어떤 아크보다 약합니다.",
 ["PSRC-LO-SPECIALIZES", "PSRC-LO-LIVERPS"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("gripper.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Gripper"
)
def "Gripper"
{
    float payloadKg = 7
}
''')
stage = Usd.Stage.CreateInMemory()
defaults = stage.DefinePrim("/_defaults")
defaults.CreateAttribute("payloadKg", Sdf.ValueTypeNames.Float).Set(5)
defaults.CreateAttribute("reachM", Sdf.ValueTypeNames.Float).Set(5)
tool = stage.DefinePrim("/Cell/Tool")
tool.GetReferences().AddReference(asset.identifier)
tool.GetSpecializes().AddSpecialize("/_defaults")
print(tool.GetAttribute("payloadKg").Get(), tool.GetAttribute("reachM").Get())"""),
 check="out == '7.0 5.0'"))

# ---------------- PL-M03-03 (P1.1) : 7 ----------------
A(Q("PQ-D1-016", "PL-M03-03", "P1.1", "Beginner", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("1.0 2.0", "1.0 2.0",
   "처음에는 layout이 앞이라 1, 순서를 바꾼 뒤에는 anim이 앞이라 2입니다. 값은 하나도 고치지 않았습니다."),
  ("2.0 1.0", "2.0 1.0",
   "subLayerPaths에서 앞에 있는 레이어가 더 강합니다."),
  ("1.0 1.0", "1.0 1.0",
   "서브레이어 순서를 바꾸면 스테이지가 다시 합성되어 결과가 바뀝니다."),
  ("2.0 2.0", "2.0 2.0",
   "처음 순서에서는 layout(1)이 더 강합니다.")],
 "서브레이어 순서 변경은 값을 고치지 않고 강도를 바꾸는 가장 단순한 방법입니다.",
 ["PSRC-LO-SUBLAYERS", "PSRC-LO-EDITTARGET"],
 code=("python", """from pxr import Usd, Sdf

def layer(value):
    l = Sdf.Layer.CreateAnonymous()
    l.ImportFromString(f'#usda 1.0\\nover "Arm"\\n{{\\n    double speed = {value}\\n}}\\n')
    return l

layout, anim = layer(1), layer(2)
root = Sdf.Layer.CreateAnonymous()
root.ImportFromString('#usda 1.0\\ndef "Arm"\\n{\\n}\\n')
root.subLayerPaths[:] = [layout.identifier, anim.identifier]
stage = Usd.Stage.Open(root)
speed = stage.GetPrimAtPath("/Arm").GetAttribute("speed")
first = speed.Get()
root.subLayerPaths[:] = [anim.identifier, layout.identifier]
print(first, speed.Get())"""),
 check="out == '1.0 2.0'"))

A(Q("PQ-D1-017", "PL-M03-03", "P1.1", "Advanced", "scenario",
 "Every robot in a cell references robot.usda, whose 'paint' variants set sss:color. The cell must force one color on all robots, overriding both the asset and any variant, with a single edit. Where should it be authored?",
 "셀의 모든 로봇은 robot.usda를 레퍼런스하며, 이 에셋의 'paint' 배리언트가 sss:color를 설정합니다. 셀에서 한 번의 수정으로 에셋과 배리언트를 모두 덮고 모든 로봇에 한 색을 강제해야 합니다. 어디에 작성해야 합니까?",
 [("On a class in the cell layer that every robot inherits",
   "모든 로봇이 상속하는 셀 레이어의 클래스",
   "상속(I)은 배리언트(V)와 레퍼런스(R)보다 강하고, 클래스 한 곳의 수정이 상속하는 모든 프림에 전파됩니다."),
  ("Inside a new variant of the asset's 'paint' variant set",
   "에셋의 'paint' 배리언트 세트에 새 배리언트를 추가",
   "에셋을 수정해야 하고, 모든 로봇의 선택도 바꿔야 해 한 번의 수정이 아닙니다."),
  ("On a /_defaults prim that every robot specializes",
   "모든 로봇이 특수화하는 /_defaults 프림",
   "특수화는 가장 약해 에셋 값과 배리언트 값을 이기지 못합니다."),
  ("In a payload added to each robot that carries the new color",
   "새 색을 담은 페이로드를 각 로봇에 추가",
   "페이로드(P)는 레퍼런스(R)보다 약하고, 로봇마다 추가해야 합니다.")],
 "상속은 '여러 프림에 대한 강한 일괄 수정'을 위한 아크입니다.",
 ["PSRC-LO-INHERITS", "PSRC-LO-LIVERPS"],
 check="""asset = Sdf.Layer.CreateAnonymous()
asset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "Robot"\\n)\\ndef "Robot" (\\n    inherits = </_class_Robot>\\n    variants = {\\n        string paint = "red"\\n    }\\n    prepend variantSets = "paint"\\n)\\n{\\n    variantSet "paint" = {\\n        "red" {\\n            token sss:color = "red"\\n        }\\n    }\\n}\\n')
st = Usd.Stage.CreateInMemory()
for i in range(3):
    st.DefinePrim(f"/Cell/R{i}").GetReferences().AddReference(asset.identifier)
st.CreateClassPrim("/_class_Robot").CreateAttribute("sss:color", Sdf.ValueTypeNames.Token).Set("orange")
ok = all(st.GetPrimAtPath(f"/Cell/R{i}").GetAttribute("sss:color").Get() == "orange" for i in range(3))""",
 noteKo="에셋이 /_class_Robot 상속을 미리 갖고 있어야 합니다(실행 검사에서도 그렇게 구성)."))

A(Q("PQ-D1-018", "PL-M03-03", "P1.1", "Intermediate", "code-analysis",
 "The author forgot the variant edit context for one value. What does the code print?",
 "작성자가 값 하나에 대해 배리언트 편집 문맥을 빠뜨렸습니다. 코드는 무엇을 출력합니까?",
 [("15.0", "15.0",
   "두 번째 Set()은 배리언트 밖, 프림의 로컬 스펙에 기록됩니다. 로컬은 배리언트보다 강하므로 parallel을 선택해도 15.0입니다."),
  ("40.0", "40.0",
   "parallel 배리언트 안의 40은 로컬 값 15보다 약합니다."),
  ("None", "None",
   "로컬 스펙에 15.0이 기록되어 있습니다."),
  ("A Tf.ErrorException because no variant edit context is active",
   "배리언트 편집 문맥이 없어서 Tf.ErrorException 발생",
   "문맥 없이 Set()해도 오류가 아니라 현재 에디트 타깃(루트 레이어의 로컬 스펙)에 기록됩니다.")],
 "배리언트 안에 쓰려면 반드시 variantSet.GetVariantEditContext()를 사용해야 합니다.",
 ["PSRC-API-VARIANTSET", "PSRC-LO-EDITTARGET"],
 code=("python", """from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/Robot")
vset = robot.GetVariantSets().AddVariantSet("tool")
vset.AddVariant("parallel")
vset.AddVariant("vacuum")
vset.SetVariantSelection("parallel")
with vset.GetVariantEditContext():
    robot.CreateAttribute("force", Sdf.ValueTypeNames.Float).Set(40)
vset.SetVariantSelection("vacuum")
robot.CreateAttribute("force", Sdf.ValueTypeNames.Float).Set(15)   # no edit context
vset.SetVariantSelection("parallel")
print(robot.GetAttribute("force").Get())"""),
 check="out == '15.0'"))

A(Q("PQ-D1-019", "PL-M03-03", "P1.1", "Beginner", "scenario",
 "In a review session, an engineer wants to try a stronger joint limit on screen without saving it into any layer of the scene. Where should the tool author the value?",
 "리뷰 중 엔지니어가 장면의 어떤 레이어에도 저장하지 않고 더 강한 관절 한계를 화면에서 시험해 보려 합니다. 도구는 값을 어디에 작성해야 합니까?",
 [("In the stage's session layer", "스테이지의 세션 레이어",
   "세션 레이어는 루트 레이어보다 강하고 보통 저장하지 않는 임시 수정에 씁니다."),
  ("In the weakest sublayer of the root layer", "루트 레이어의 가장 약한 서브레이어",
   "약한 레이어에 쓰면 더 강한 값에 가려질 수 있고, 장면 파일이 수정됩니다."),
  ("In a specializes target shared by all joints", "모든 관절이 공유하는 특수화 대상",
   "특수화는 가장 약한 아크라 기존 값을 이기지 못하며 장면에 기록됩니다."),
  ("In the referenced robot asset layer, then reload", "레퍼런스한 로봇 에셋 레이어에 쓰고 다시 로드",
   "에셋 원본을 수정하게 되며 레퍼런스 값은 로컬보다 약합니다.")],
 "세션 레이어 = 가장 강하고 저장하지 않는 임시 레이어.",
 ["PSRC-LO-EDITTARGET", "PSRC-API-STAGE"],
 check="""root = Sdf.Layer.CreateAnonymous()
st = Usd.Stage.Open(root)
a = st.DefinePrim("/J").CreateAttribute("limit", Sdf.ValueTypeNames.Float)
a.Set(1.0)
with Usd.EditContext(st, st.GetSessionLayer()):
    a.Set(2.0)
ok = a.Get() == 2.0 and root.GetAttributeAtPath("/J.limit").default == 1.0"""))

A(Q("PQ-D1-020", "PL-M03-03", "P1.1", "Advanced", "scenario",
 "A vendor layer, listed first in subLayerPaths and stored read-only, sets /Cell/Conveyor.speed. You must make your value win without editing the vendor file. Which option works?",
 "subLayerPaths의 첫 번째이며 읽기 전용인 협력사 레이어가 /Cell/Conveyor.speed를 설정합니다. 협력사 파일을 고치지 않고 내 값이 이기게 해야 합니다. 가능한 방법은 무엇입니까?",
 [("Author it in the root layer itself or in a new sublayer listed before the vendor layer",
   "루트 레이어 자체에 쓰거나, 협력사 레이어보다 앞에 둔 새 서브레이어에 쓴다",
   "루트 레이어의 오피니언은 모든 서브레이어보다 강하고, 앞에 둔 서브레이어는 뒤의 서브레이어보다 강합니다."),
  ("Author it in a sublayer appended at the end of subLayerPaths",
   "subLayerPaths 끝에 추가한 서브레이어에 쓴다",
   "끝에 있는 서브레이어가 가장 약합니다."),
  ("Author it in a referenced layer, because references are applied after sublayers",
   "레퍼런스는 서브레이어 다음에 적용되므로 레퍼런스한 레이어에 쓴다",
   "레퍼런스로 들어온 오피니언은 로컬 레이어 스택보다 약합니다."),
  ("Add the value to a specializes target, since it is evaluated last",
   "특수화 대상은 마지막에 평가되므로 그곳에 값을 추가한다",
   "특수화는 가장 약해 다른 값이 없을 때만 쓰입니다.")],
 "레이어 스택 안의 강도: 세션 레이어 > 루트 레이어 > 서브레이어(앞쪽이 강함).",
 ["PSRC-LO-SUBLAYERS", "PSRC-LO-LIVERPS"],
 check="""vendor = Sdf.Layer.CreateAnonymous()
vendor.ImportFromString('#usda 1.0\\ndef "Cell"\\n{\\n    def "Conveyor"\\n    {\\n        float speed = 1\\n    }\\n}\\n')
root = Sdf.Layer.CreateAnonymous()
root.subLayerPaths.append(vendor.identifier)
st = Usd.Stage.Open(root)
st.GetPrimAtPath("/Cell/Conveyor").GetAttribute("speed").Set(3.0)
mine = Sdf.Layer.CreateAnonymous()
mine.ImportFromString('#usda 1.0\\nover "Cell"\\n{\\n    over "Conveyor"\\n    {\\n        float speed = 2\\n    }\\n}\\n')
root2 = Sdf.Layer.CreateAnonymous()
root2.subLayerPaths[:] = [mine.identifier, vendor.identifier]
st2 = Usd.Stage.Open(root2)
ok = (st.GetPrimAtPath("/Cell/Conveyor").GetAttribute("speed").Get() == 3.0
      and st2.GetPrimAtPath("/Cell/Conveyor").GetAttribute("speed").Get() == 2.0)"""))

A(Q("PQ-D1-021", "PL-M03-03", "P1.1", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("7.0", "7.0",
   "/_defaults는 특수화 대상이라 레퍼런스한 에셋 값 7이 이깁니다. 특수화 값은 다른 값이 없을 때만 쓰입니다."),
  ("5.0", "5.0",
   "특수화(S)는 레퍼런스(R)보다 약합니다."),
  ("None", "None",
   "에셋과 특수화 대상 모두 값을 주므로 None이 아닙니다."),
  ("12.0", "12.0",
   "USD는 여러 오피니언의 값을 더하지 않습니다. 가장 강한 하나가 이깁니다.")],
 "특수화로 옮긴 오피니언은 '약한 기본값'이 됩니다.",
 ["PSRC-LO-SPECIALIZES"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("tool.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Tool"
)
def "Tool"
{
    float payloadKg = 7
}
''')
stage = Usd.Stage.CreateInMemory()
defaults = stage.DefinePrim("/_defaults")
defaults.CreateAttribute("payloadKg", Sdf.ValueTypeNames.Float).Set(5)
tool = stage.DefinePrim("/Cell/Tool")
tool.GetSpecializes().AddSpecialize("/_defaults")
tool.GetReferences().AddReference(asset.identifier)
print(tool.GetAttribute("payloadKg").Get())"""),
 check="out == '7.0'"))

A(Q("PQ-D1-022", "PL-M03-03", "P1.1", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("None 3.0", "None 3.0",
   "강한 레이어의 블록이 약한 레이어의 3을 가려 None이고, 강한 레이어에서 Clear()하면 블록 스펙이 지워져 3.0이 다시 보입니다."),
  ("3.0 3.0", "3.0 3.0",
   "더 강한 레이어의 값 블록은 약한 값을 가립니다."),
  ("None None", "None None",
   "Clear()는 에디트 타깃 레이어의 오피니언(블록)을 지웁니다. 그 뒤에는 약한 값이 보입니다."),
  ("3.0 None", "3.0 None",
   "순서가 반대입니다. 블록이 있을 때 None, 지운 뒤 3.0입니다.")],
 "Block()은 '값 없음' 오피니언을 쓰고, Clear()는 현재 에디트 타깃의 오피니언을 지웁니다.",
 ["PSRC-API-ATTRIBUTE", "PSRC-LO-VALUERES"],
 code=("python", """from pxr import Usd, Sdf
weak = Sdf.Layer.CreateAnonymous("weak.usda")
weak.ImportFromString('#usda 1.0\\ndef "Arm"\\n{\\n    float reach = 3\\n}\\n')
strong = Sdf.Layer.CreateAnonymous("strong.usda")
root = Sdf.Layer.CreateAnonymous()
root.subLayerPaths[:] = [strong.identifier, weak.identifier]
stage = Usd.Stage.Open(root)
reach = stage.GetPrimAtPath("/Arm").GetAttribute("reach")
with Usd.EditContext(stage, strong):
    reach.Block()
    blocked = reach.Get()
    reach.Clear()
print(blocked, reach.Get())"""),
 check="out == 'None 3.0'"))

# ---------------- PL-M03-04 (P1.4) : 7 ----------------
A(Q("PQ-D1-023", "PL-M03-04", "P1.4", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("[5.0, 25.0]", "[5.0, 25.0]",
   "스테이지 시간 = offset + scale × 레이어 시간 = 5 + 2×0, 5 + 2×10입니다."),
  ("[10.0, 30.0]", "[10.0, 30.0]",
   "offset을 먼저 더하고 scale을 곱한 계산입니다. USD는 scale을 먼저 적용합니다."),
  ("[5.0, 15.0]", "[5.0, 15.0]",
   "scale 2가 빠진 계산입니다."),
  ("[0.0, 10.0]", "[0.0, 10.0]",
   "GetTimeSamples()는 레이어 오프셋이 적용된 스테이지 시간을 돌려줍니다.")],
 "Sdf.LayerOffset(offset, scale): 스테이지 시간 = offset + scale × 레이어 시간.",
 ["PSRC-API-LAYEROFFSET", "PSRC-LO-TIMECODES"],
 code=("python", """from pxr import Usd, Sdf
anim = Sdf.Layer.CreateAnonymous("pick.usda")
anim.ImportFromString('''#usda 1.0
(
    defaultPrim = "Arm"
)
def "Arm"
{
    double angle.timeSamples = {
        0: 0,
        10: 90,
    }
}
''')
stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/Cell/Robot")
robot.GetReferences().AddReference(anim.identifier, Sdf.LayerOffset(5, 2))
print(robot.GetAttribute("angle").GetTimeSamples())"""),
 check="out == '[5.0, 25.0]'"))

A(Q("PQ-D1-024", "PL-M03-04", "P1.4", "Beginner", "concept",
 "How does a layer offset with offset o and scale s map a time t authored in the referenced layer to stage time?",
 "offset o, scale s인 레이어 오프셋은 참조된 레이어에 작성된 시간 t를 스테이지 시간으로 어떻게 바꿉니까?",
 [("o + s * t", "o + s × t", "먼저 scale을 곱하고 offset을 더합니다."),
  ("s * (t + o)", "s × (t + o)", "offset을 먼저 더하는 순서가 아닙니다."),
  ("(t - o) / s", "(t − o) / s", "이것은 스테이지 시간에서 레이어 시간으로 되돌리는 역변환입니다."),
  ("t + o, while s is only used for playback speed hints", "t + o (s는 재생 속도 힌트일 뿐)",
   "scale은 실제로 타임 샘플 시간을 늘이거나 줄입니다.")],
 "SdfLayerOffset 문서: 시간 값에 대해 '먼저 scale, 다음 offset'을 적용합니다.",
 ["PSRC-API-LAYEROFFSET"],
 check="""o = Sdf.LayerOffset(24, 2)
ok = o * 3.0 == 30.0 and o.GetInverse() * 30.0 == 3.0"""))

A(Q("PQ-D1-025", "PL-M03-04", "P1.4", "Beginner", "scenario",
 "Four robots must run the same pick-and-place animation, each starting 5 frames after the previous one, while the animation stays in one file. What is the standard approach?",
 "로봇 4대가 같은 픽앤플레이스 애니메이션을 이전 로봇보다 5프레임씩 늦게 시작해야 하며, 애니메이션은 파일 하나에만 두어야 합니다. 표준 방법은 무엇입니까?",
 [("Reference the animation layer from each robot with layer offsets 0, 5, 10 and 15",
   "각 로봇에서 애니메이션 레이어를 레이어 오프셋 0, 5, 10, 15로 레퍼런스",
   "아크마다 Sdf.LayerOffset을 주면 하나의 애니메이션을 시간만 다르게 재사용할 수 있습니다."),
  ("Copy the time samples four times and shift each copy with a script",
   "타임 샘플을 네 번 복사하고 스크립트로 각 복사본을 이동",
   "애니메이션이 네 벌로 늘어나고 원본 수정이 반영되지 않습니다."),
  ("Create four variants of the animation, one per start frame",
   "시작 프레임마다 하나씩 애니메이션 배리언트 4개를 만든다",
   "시간 이동을 배리언트로 표현하면 불필요하게 복잡하고 데이터가 중복됩니다."),
  ("Set a different timeCodesPerSecond on each robot prim",
   "로봇 프림마다 timeCodesPerSecond를 다르게 설정",
   "timeCodesPerSecond는 레이어 메타데이터이며 시작 시간을 옮기지 않습니다.")],
 "시험 과제 P1.4 '같은 애니메이션을 서로 다른 시간 오프셋으로 참조하는 장면 만들기'의 정석입니다.",
 ["PSRC-API-LAYEROFFSET", "PSRC-API-REFERENCES"],
 check="""anim = Sdf.Layer.CreateAnonymous()
anim.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "Arm"\\n)\\ndef "Arm"\\n{\\n    double a.timeSamples = {\\n        0: 0,\\n    }\\n}\\n')
st = Usd.Stage.CreateInMemory()
for i in range(4):
    st.DefinePrim(f"/R{i}").GetReferences().AddReference(anim.identifier, Sdf.LayerOffset(5 * i))
ok = [st.GetPrimAtPath(f"/R{i}").GetAttribute("a").GetTimeSamples()[0] for i in range(4)] == [0, 5, 10, 15]"""))

A(Q("PQ-D1-026", "PL-M03-04", "P1.4", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("[100.0, 124.0]", "[100.0, 124.0]",
   "서브레이어 오프셋은 부모 레이어의 subLayerOffsets에 지정하며, 샘플 0과 24가 100만큼 밀립니다."),
  ("[0.0, 24.0]", "[0.0, 24.0]",
   "subLayerOffsets[0]에 지정한 오프셋이 적용됩니다."),
  ("[100.0, 2400.0]", "[100.0, 2400.0]",
   "LayerOffset(100)은 offset 100, scale 1입니다."),
  ("[-100.0, -76.0]", "[-100.0, -76.0]",
   "양수 offset은 샘플을 뒤(나중 시간)로 이동합니다.")],
 "서브레이어 오프셋은 레퍼런스의 layerOffset과 같은 방식으로 적용됩니다.",
 ["PSRC-API-LAYEROFFSET", "PSRC-LO-SUBLAYERS"],
 code=("python", """from pxr import Usd, Sdf
anim = Sdf.Layer.CreateAnonymous("anim.usda")
anim.ImportFromString('''#usda 1.0
def "Arm"
{
    double angle.timeSamples = {
        0: 0,
        24: 90,
    }
}
''')
shot = Sdf.Layer.CreateAnonymous("shot.usda")
shot.subLayerPaths.append(anim.identifier)
shot.subLayerOffsets[0] = Sdf.LayerOffset(100)
stage = Usd.Stage.Open(shot)
print(stage.GetPrimAtPath("/Arm").GetAttribute("angle").GetTimeSamples())"""),
 check="out == '[100.0, 124.0]'"))

A(Q("PQ-D1-027", "PL-M03-04", "P1.4", "Advanced", "code-analysis",
 "The robot asset references the animation with offset 5, and the cell references the robot asset with offset 10. What does the code print?",
 "로봇 에셋은 애니메이션을 offset 5로, 셀은 로봇 에셋을 offset 10으로 레퍼런스합니다. 코드는 무엇을 출력합니까?",
 [("[15.0, 25.0]", "[15.0, 25.0]",
   "중첩된 아크의 레이어 오프셋은 합성됩니다. 5 + 10 = 15만큼 밀립니다."),
  ("[10.0, 20.0]", "[10.0, 20.0]",
   "에셋 안의 오프셋 5도 함께 적용됩니다."),
  ("[5.0, 15.0]", "[5.0, 15.0]",
   "셀의 오프셋 10도 적용됩니다. 가장 안쪽 오프셋만 쓰이는 것이 아닙니다."),
  ("[50.0, 60.0]", "[50.0, 60.0]",
   "오프셋은 곱해지지 않고 더해집니다(scale이 1일 때).")],
 "오프셋은 아크를 따라 합성됩니다.",
 ["PSRC-API-LAYEROFFSET", "PSRC-LO-TIMECODES"],
 code=("python", """from pxr import Usd, Sdf
anim = Sdf.Layer.CreateAnonymous("anim.usda")
anim.ImportFromString('''#usda 1.0
(
    defaultPrim = "Arm"
)
def "Arm"
{
    double angle.timeSamples = {
        0: 0,
        10: 90,
    }
}
''')
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "Robot"\\n)\\ndef "Robot"\\n{\\n}\\n')
asset_stage = Usd.Stage.Open(asset)
asset_stage.GetPrimAtPath("/Robot").GetReferences().AddReference(anim.identifier, Sdf.LayerOffset(5))
cell = Usd.Stage.CreateInMemory()
robot = cell.DefinePrim("/Cell/R")
robot.GetReferences().AddReference(asset.identifier, Sdf.LayerOffset(10))
print(robot.GetAttribute("angle").GetTimeSamples())"""),
 check="out == '[15.0, 25.0]'"))

A(Q("PQ-D1-028", "PL-M03-04", "P1.4", "Intermediate", "code-analysis",
 "The animation layer authors only a default value for 'speed'. What does the code print?",
 "애니메이션 레이어는 'speed'에 기본값(default)만 작성합니다. 코드는 무엇을 출력합니까?",
 [("7.0 7.0 []", "7.0 7.0 []",
   "레이어 오프셋은 타임 샘플에만 적용됩니다. 기본값은 시간과 무관하므로 어느 시간에 조회해도 7.0이고 샘플은 없습니다."),
  ("None 7.0 [50.0]", "None 7.0 [50.0]",
   "기본값은 타임 샘플이 아니므로 오프셋으로 50으로 옮겨지지 않습니다."),
  ("7.0 None []", "7.0 None []",
   "기본값은 모든 시간에서 같습니다."),
  ("7.0 7.0 [50.0]", "7.0 7.0 [50.0]",
   "GetTimeSamples()는 타임 샘플이 없으면 빈 목록입니다.")],
 "오프셋은 기본값에 영향을 주지 않습니다.",
 ["PSRC-API-LAYEROFFSET", "PSRC-LO-TIMECODES"],
 code=("python", """from pxr import Usd, Sdf
anim = Sdf.Layer.CreateAnonymous("anim.usda")
anim.ImportFromString('''#usda 1.0
(
    defaultPrim = "Arm"
)
def "Arm"
{
    double speed = 7
}
''')
stage = Usd.Stage.CreateInMemory()
arm = stage.DefinePrim("/Cell/Arm")
arm.GetReferences().AddReference(anim.identifier, Sdf.LayerOffset(50))
speed = arm.GetAttribute("speed")
print(speed.Get(0), speed.Get(50), speed.GetTimeSamples())"""),
 check="out == '7.0 7.0 []'"))

A(Q("PQ-D1-029", "PL-M03-04", "P1.4", "Advanced", "code-analysis",
 "The animation layer uses 24 timeCodesPerSecond and the stage uses 48. What does the code print?",
 "애니메이션 레이어의 timeCodesPerSecond는 24, 스테이지는 48입니다. 코드는 무엇을 출력합니까?",
 [("[0.0, 48.0]", "[0.0, 48.0]",
   "레이어 간 timeCodesPerSecond 차이는 자동으로 보정되어 1초(24 타임코드)가 스테이지의 48 타임코드가 됩니다."),
  ("[0.0, 24.0]", "[0.0, 24.0]",
   "USD는 timeCodesPerSecond 차이를 자동으로 scale에 반영합니다."),
  ("[0.0, 12.0]", "[0.0, 12.0]",
   "보정 방향이 반대입니다. 스테이지의 초당 타임코드가 더 많으므로 값이 커집니다."),
  ("A composition error because the rates differ", "초당 타임코드가 달라서 컴포지션 오류",
   "다른 초당 타임코드는 오류가 아니라 자동 보정 대상입니다.")],
 "실제 시간이 유지되도록 scale이 자동으로 더해집니다.",
 ["PSRC-LO-TIMECODES", "PSRC-API-LAYEROFFSET"],
 code=("python", """from pxr import Usd, Sdf
anim = Sdf.Layer.CreateAnonymous("anim.usda")
anim.ImportFromString('''#usda 1.0
(
    defaultPrim = "Arm"
    timeCodesPerSecond = 24
)
def "Arm"
{
    double angle.timeSamples = {
        0: 0,
        24: 90,
    }
}
''')
stage = Usd.Stage.CreateInMemory()
stage.SetTimeCodesPerSecond(48)
arm = stage.DefinePrim("/Arm")
arm.GetReferences().AddReference(anim.identifier)
print(arm.GetAttribute("angle").GetTimeSamples())"""),
 check="out == '[0.0, 48.0]'"))

# ---------------- PL-M03-05 (P1.8) : 5 ----------------
A(Q("PQ-D1-030", "PL-M03-05", "P1.8", "Intermediate", "code-analysis",
 "tuning.usda is a sublayer of the cell and overrides reach. What does the code print?",
 "tuning.usda는 셀의 서브레이어이며 reach를 덮어씁니다. 코드는 무엇을 출력합니까?",
 [("1.0", "1.0",
   "tuning.usda는 에셋 경로 /Robot/Arm에 썼습니다. 장면의 로봇은 /Cell/R1이므로 이 오피니언은 /Cell/R1/Arm에 매핑되지 않습니다."),
  ("2.0", "2.0",
   "레퍼런스는 /Robot을 /Cell/R1로 재매핑합니다. 셀 레이어 스택의 /Robot/Arm 스펙은 별개 프림입니다."),
  ("None", "None",
   "에셋의 값 1이 레퍼런스로 들어옵니다."),
  ("3.0", "3.0",
   "USD는 오피니언 값을 더하지 않습니다.")],
 "오피니언이 반영되지 않는 대표적 원인: 재매핑된 장면 경로가 아니라 에셋 경로로 작성.",
 ["PSRC-LO-REFERENCES", "PSRC-LO-LIVERPS-TRACE"],
 code=("python", ROBOT_ASSET + """tuning = Sdf.Layer.CreateAnonymous("tuning.usda")
tuning.ImportFromString('''#usda 1.0
over "Robot"
{
    over "Arm"
    {
        float reach = 2
    }
}
''')
root = Sdf.Layer.CreateAnonymous("cell.usda")
root.subLayerPaths.append(tuning.identifier)
stage = Usd.Stage.Open(root)
stage.DefinePrim("/Cell/R1").GetReferences().AddReference(asset.identifier)
print(stage.GetPrimAtPath("/Cell/R1/Arm").GetAttribute("reach").Get())"""),
 check="out == '1.0'"))

A(Q("PQ-D1-031", "PL-M03-05", "P1.8", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("4.0 3.0", "4.0 3.0",
   "fix.usda가 앞에 있어 4가 이기고, 뮤트하면 fix.usda가 합성에서 빠져 tuning.usda의 3이 보입니다."),
  ("3.0 4.0", "3.0 4.0",
   "subLayerPaths에서 앞의 fix.usda가 더 강합니다."),
  ("4.0 4.0", "4.0 4.0",
   "뮤트된 레이어는 오피니언을 주지 않습니다."),
  ("4.0 1.0", "4.0 1.0",
   "fix.usda를 뮤트해도 tuning.usda의 3이 에셋 값 1보다 강합니다.")],
 "뮤트된 레이어는 스테이지에서 제외됩니다. 반영되지 않는 오피니언을 볼 때 GetMutedLayers()를 확인합니다.",
 ["PSRC-LO-EDITTARGET", "PSRC-API-STAGE"],
 code=("python", ROBOT_ASSET + """def over(name, value):
    l = Sdf.Layer.CreateAnonymous(name)
    l.ImportFromString('#usda 1.0\\nover "Cell"\\n{\\n    over "R1"\\n    {\\n        over "Arm"\\n'
                       f'        {{\\n            float reach = {value}\\n        }}\\n    }}\\n}}\\n')
    return l

fix, tuning = over("fix.usda", 4), over("tuning.usda", 3)
root = Sdf.Layer.CreateAnonymous("cell.usda")
root.subLayerPaths[:] = [fix.identifier, tuning.identifier]
stage = Usd.Stage.Open(root)
stage.DefinePrim("/Cell/R1").GetReferences().AddReference(asset.identifier)
reach = stage.GetPrimAtPath("/Cell/R1/Arm").GetAttribute("reach")
before = reach.Get()
stage.MuteLayer(fix.identifier)
print(before, reach.Get())"""),
 check="out == '4.0 3.0'"))

A(Q("PQ-D1-032", "PL-M03-05", "P1.8", "Advanced", "code-analysis",
 "anim.usda has time samples for angle; layout.usda, the stronger sublayer, has only a default. What does the code print?",
 "anim.usda에는 angle의 타임 샘플이, 더 강한 서브레이어 layout.usda에는 기본값만 있습니다. 코드는 무엇을 출력합니까?",
 [("0.0", "0.0",
   "더 강한 레이어의 기본값이 약한 레이어의 타임 샘플을 이깁니다. 숫자 시간으로 조회해도 마찬가지입니다."),
  ("30.0", "30.0",
   "타임 샘플이 기본값보다 우선하는 것은 같은 레이어(같은 스펙) 안에서입니다."),
  ("15.0", "15.0",
   "USD는 레이어 사이의 값을 보간하거나 섞지 않습니다."),
  ("None", "None",
   "layout.usda의 기본값 0이 이깁니다.")],
 "애니메이션이 반영되지 않을 때는 더 강한 레이어의 default 값이 있는지 확인합니다.",
 ["PSRC-LO-VALUERES", "PSRC-API-ATTRIBUTE"],
 code=("python", """from pxr import Usd, Sdf
weak = Sdf.Layer.CreateAnonymous("anim.usda")
weak.ImportFromString('#usda 1.0\\ndef "Joint"\\n{\\n    float angle.timeSamples = {\\n        1: 30,\\n    }\\n}\\n')
strong = Sdf.Layer.CreateAnonymous("layout.usda")
strong.ImportFromString('#usda 1.0\\nover "Joint"\\n{\\n    float angle = 0\\n}\\n')
root = Sdf.Layer.CreateAnonymous()
root.subLayerPaths[:] = [strong.identifier, weak.identifier]
stage = Usd.Stage.Open(root)
print(stage.GetPrimAtPath("/Joint").GetAttribute("angle").Get(1))"""),
 check="out == '0.0'"))

A(Q("PQ-D1-033", "PL-M03-05", "P1.8", "Beginner", "scenario",
 "An engineer saved tuning.usda next to cell.usda, but attr.GetPropertyStack() lists only specs from cell.usda and robot.usda. What is the most likely cause?",
 "엔지니어가 cell.usda 옆에 tuning.usda를 저장했지만 attr.GetPropertyStack()에는 cell.usda와 robot.usda의 스펙만 나옵니다. 가장 가능성 높은 원인은 무엇입니까?",
 [("tuning.usda was never added to the cell's subLayerPaths", "tuning.usda를 셀의 subLayerPaths에 추가하지 않았다",
   "같은 폴더에 있다는 이유만으로 레이어가 합성되지는 않습니다. 레이어 스택이나 아크에 포함되어야 합니다."),
  ("tuning.usda is stronger than every other layer, so it is hidden", "tuning.usda가 다른 모든 레이어보다 강해서 숨겨졌다",
   "더 강한 레이어라면 프로퍼티 스택의 맨 앞에 나타납니다."),
  ("Property stacks never show opinions that come from sublayers", "프로퍼티 스택은 서브레이어의 오피니언을 보여 주지 않는다",
   "프로퍼티 스택은 서브레이어를 포함한 모든 기여 스펙을 보여 줍니다."),
  ("The value is cached until Usd.Stage.Reload() is called", "Usd.Stage.Reload()를 호출할 때까지 값이 캐시된다",
   "스택에 레이어 자체가 없는 것은 캐시 문제가 아니라 레이어가 합성에 포함되지 않았다는 뜻입니다.")],
 "프로퍼티 스택에 레이어가 아예 없으면, 레이어가 스테이지에 포함되지 않은 것(미추가·경로 오류·뮤트)입니다.",
 ["PSRC-API-ATTRIBUTE", "PSRC-LO-SUBLAYERS"]))

A(Q("PQ-D1-034", "PL-M03-05", "P1.8", "Advanced", "scenario",
 "A cell selects the 'safety' variant of a referenced robot, but the robot keeps its default color. Inside robot.usda, sss:color is authored on the root prim and again inside each variant. What explains it?",
 "셀에서 참조한 로봇의 'safety' 배리언트를 선택했지만 로봇은 기본 색을 유지합니다. robot.usda 안에서 sss:color가 루트 프림에 직접, 그리고 각 배리언트 안에 다시 작성되어 있습니다. 원인은 무엇입니까?",
 [("Inside the asset, the root prim's local opinion is stronger than its variants",
   "에셋 안에서는 루트 프림의 로컬 오피니언이 배리언트보다 강하다",
   "LIVERPS는 참조된 에셋 안에서도 적용됩니다. 에셋의 로컬 값이 배리언트 값을 가립니다."),
  ("Variant selections authored in the cell cannot reach referenced assets",
   "셀에서 작성한 배리언트 선택은 참조된 에셋에 닿지 않는다",
   "장면에서 작성한 배리언트 선택은 참조된 에셋의 배리언트 세트에 적용됩니다."),
  ("The variant name must be selected through a session-layer edit",
   "배리언트 이름은 세션 레이어 편집으로만 선택할 수 있다",
   "배리언트 선택은 어떤 레이어에서든 작성할 수 있습니다."),
  ("Colors are primvars, so variants cannot change them on references",
   "색은 primvar라서 레퍼런스의 배리언트로 바꿀 수 없다",
   "어트리뷰트나 primvar도 배리언트 안에서 작성할 수 있습니다.")],
 "에셋에서 배리언트로 바꿀 값은 배리언트 밖에 작성하지 않아야 합니다.",
 ["PSRC-LO-LIVERPS-TRACE", "PSRC-LO-VARIANTS"],
 check="""asset = Sdf.Layer.CreateAnonymous()
asset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "Robot"\\n)\\ndef "Robot" (\\n    prepend variantSets = "paint"\\n)\\n{\\n    token sss:color = "grey"\\n    variantSet "paint" = {\\n        "safety" {\\n            token sss:color = "orange"\\n        }\\n    }\\n}\\n')
st = Usd.Stage.CreateInMemory()
r = st.DefinePrim("/Cell/R")
r.GetReferences().AddReference(asset.identifier)
r.GetVariantSet("paint").SetVariantSelection("safety")
ok = r.GetAttribute("sss:color").Get() == "grey"
"""))

# ---------------- PL-M03-05 (P6.2) : 7 ----------------
A(Q("PQ-D6-004", "PL-M03-05", "P6.2", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("1.0 Usd.ResolveInfoSourceTimeSamples", "1.0 Usd.ResolveInfoSourceTimeSamples",
   "같은 스펙에 default와 타임 샘플이 모두 있으면 숫자 시간 조회에서는 타임 샘플이 쓰입니다."),
  ("5.0 Usd.ResolveInfoSourceDefault", "5.0 Usd.ResolveInfoSourceDefault",
   "default는 Usd.TimeCode.Default()로 조회할 때 쓰입니다. 시간 10의 조회에는 타임 샘플이 쓰입니다."),
  ("5.0 Usd.ResolveInfoSourceTimeSamples", "5.0 Usd.ResolveInfoSourceTimeSamples",
   "타임 샘플이 출처라면 값도 타임 샘플의 1.0입니다."),
  ("1.0 Usd.ResolveInfoSourceFallback", "1.0 Usd.ResolveInfoSourceFallback",
   "fallback은 스키마 기본값을 뜻합니다. 이 값은 작성된 타임 샘플에서 왔습니다.")],
 "GetResolveInfo(time).GetSource()로 값이 default, 타임 샘플, fallback 중 어디서 왔는지 확인합니다.",
 ["PSRC-LO-VALUERES", "PSRC-API-ATTRIBUTE"],
 code=("python", """from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/Joint").CreateAttribute("angle", Sdf.ValueTypeNames.Float)
attr.Set(5.0)        # default
attr.Set(1.0, 10)    # time sample
print(attr.Get(10), attr.GetResolveInfo(10).GetSource())"""),
 check="out == '1.0 Usd.ResolveInfoSourceTimeSamples'"))

A(Q("PQ-D6-005", "PL-M03-05", "P6.2", "Beginner", "concept",
 "Which API lists the composition arcs (root, inherit, variant, reference, ...) that contribute to a prim?",
 "프림에 기여하는 컴포지션 아크(root, inherit, variant, reference 등) 목록을 보여 주는 API는 무엇입니까?",
 [("Usd.PrimCompositionQuery(prim).GetCompositionArcs()", "Usd.PrimCompositionQuery(prim).GetCompositionArcs()",
   "컴포지션 쿼리는 프림의 아크를 종류·대상 노드와 함께 나열합니다."),
  ("prim.GetPropertyNames()", "prim.GetPropertyNames()",
   "프로퍼티 이름 목록일 뿐 아크 정보는 없습니다."),
  ("stage.GetLayerStack()", "stage.GetLayerStack()",
   "루트 레이어 스택의 레이어 목록이며 프림별 아크를 보여 주지 않습니다."),
  ("Sdf.Layer.GetCompositionAssetDependencies()", "Sdf.Layer.GetCompositionAssetDependencies()",
   "레이어가 가리키는 파일 경로 목록이며 특정 프림의 아크 종류와 강도를 알려 주지 않습니다.")],
 "진단 도구: 아크 = PrimCompositionQuery, 오피니언 순서 = GetPropertyStack, 값 출처 = GetResolveInfo.",
 ["PSRC-API-COMPQUERY"],
 check="""st = Usd.Stage.CreateInMemory()
st.CreateClassPrim("/_c")
p = st.DefinePrim("/P")
p.GetInherits().AddInherit("/_c")
arcs = [a.GetArcType() for a in Usd.PrimCompositionQuery(p).GetCompositionArcs()]
from pxr import Pcp
ok = arcs == [Pcp.ArcTypeRoot, Pcp.ArcTypeInherit]"""))

A(Q("PQ-D6-006", "PL-M03-05", "P6.2", "Intermediate", "code-analysis",
 "The sublayer path has a typo. What does the code print?",
 "서브레이어 경로에 오타가 있습니다. 코드는 무엇을 출력합니까?",
 [("1 None", "1 None",
   "해석할 수 없는 서브레이어는 건너뛰고(ErrorInvalidSublayerPath) 컴포지션 오류로 기록됩니다. 그 레이어의 값은 들어오지 않습니다."),
  ("0 None", "0 None",
   "건너뛴 서브레이어는 stage.GetCompositionErrors()에 보고됩니다."),
  ("1 2.0", "1 2.0",
   "레이어를 열 수 없으므로 그 안의 값 2.0도 합성되지 않습니다."),
  ("Usd.Stage.Open raises because the sublayer is missing", "서브레이어가 없어서 Usd.Stage.Open이 예외를 발생",
   "없는 서브레이어는 경고와 함께 건너뛰며 스테이지는 열립니다.")],
 "오피니언이 반영되지 않으면 GetCompositionErrors()로 해석 실패를 먼저 확인합니다.",
 ["PSRC-API-STAGE", "PSRC-LO-SUBLAYERS"],
 code=("python", """from pxr import Usd, Sdf
root = Sdf.Layer.CreateAnonymous("cell.usda")
root.ImportFromString('#usda 1.0\\ndef "Arm"\\n{\\n}\\n')
root.subLayerPaths.append("./tunning.usda")    # the file is tuning.usda (speed = 2)
stage = Usd.Stage.Open(root)
print(len(stage.GetCompositionErrors()), stage.GetPrimAtPath("/Arm").GetAttribute("speed").Get())"""),
 check="out == '1 None'"))

A(Q("PQ-D6-007", "PL-M03-05", "P6.2", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("['fix.usda', 'tuning.usda', 'robot.usda']", "['fix.usda', 'tuning.usda', 'robot.usda']",
   "GetPropertyStack()은 기여하는 스펙을 강한 순서로 돌려줍니다: 앞쪽 서브레이어, 뒤쪽 서브레이어, 레퍼런스한 에셋."),
  ("['robot.usda', 'tuning.usda', 'fix.usda']", "['robot.usda', 'tuning.usda', 'fix.usda']",
   "약한 순서가 아니라 강한 순서입니다."),
  ("['fix.usda']", "['fix.usda']",
   "이긴 스펙만이 아니라 기여하는 모든 스펙이 나옵니다."),
  ("['cell.usda', 'fix.usda', 'tuning.usda', 'robot.usda']", "['cell.usda', 'fix.usda', 'tuning.usda', 'robot.usda']",
   "cell.usda에는 /Cell/R1/Arm.reach 스펙이 없으므로 나오지 않습니다.")],
 "프로퍼티 스택은 '어디서 값이 오는가'를 보여 주는 첫 번째 진단 도구입니다.",
 ["PSRC-API-ATTRIBUTE", "PSRC-LO-VALUERES"],
 code=("python", ROBOT_ASSET + """def over(name, value):
    l = Sdf.Layer.CreateAnonymous(name)
    l.ImportFromString('#usda 1.0\\nover "Cell"\\n{\\n    over "R1"\\n    {\\n        over "Arm"\\n'
                       f'        {{\\n            float reach = {value}\\n        }}\\n    }}\\n}}\\n')
    return l

root = Sdf.Layer.CreateAnonymous("cell.usda")
fix, tuning = over("fix.usda", 4), over("tuning.usda", 3)   # keep anonymous layers alive
root.subLayerPaths[:] = [fix.identifier, tuning.identifier]
stage = Usd.Stage.Open(root)
stage.DefinePrim("/Cell/R1").GetReferences().AddReference(asset.identifier)
reach = stage.GetPrimAtPath("/Cell/R1/Arm").GetAttribute("reach")
print([s.layer.identifier.split(":")[-1] for s in reach.GetPropertyStack()])"""),
 check="out == \"['fix.usda', 'tuning.usda', 'robot.usda']\""))

A(Q("PQ-D6-008", "PL-M03-05", "P6.2", "Intermediate", "scenario",
 "A script sets a joint limit on /Factory/Robot_07/Arm/Joint2. Robot_07 is instanceable. The script logs an error and the value never changes. Why?",
 "스크립트가 /Factory/Robot_07/Arm/Joint2에 관절 한계를 설정합니다. Robot_07은 instanceable입니다. 스크립트는 오류를 기록하고 값은 바뀌지 않습니다. 이유는 무엇입니까?",
 [("Joint2 is an instance proxy, and authoring to instance proxies is not allowed",
   "Joint2는 인스턴스 프록시이고 인스턴스 프록시에는 쓸 수 없다",
   "인스턴스 하위 프림은 공유 프로토타입의 읽기 전용 프록시입니다. Set()은 Tf.ErrorException으로 거부됩니다."),
  ("The value is written but hidden by the prototype until the stage is saved",
   "값은 기록되지만 스테이지를 저장할 때까지 프로토타입에 가려진다",
   "아무것도 기록되지 않습니다. 저장과 무관합니다."),
  ("Joint limits can only be authored through the UsdPhysics schema API",
   "관절 한계는 UsdPhysics 스키마 API로만 작성할 수 있다",
   "API 종류와 무관하게 인스턴스 프록시에는 쓸 수 없습니다."),
  ("The edit target must be switched to the prototype's layer first",
   "먼저 에디트 타깃을 프로토타입 레이어로 바꿔야 한다",
   "프로토타입은 런타임 객체이며 편집할 레이어가 아닙니다.")],
 "인스턴스 프록시 쓰기 거부는 '오피니언이 반영되지 않는' 원인 중 쓰기 단계의 문제입니다.",
 ["PSRC-LO-SG-REFINE", "PSRC-LO-SG-INSTANCING"],
 check="""asset = Sdf.Layer.CreateAnonymous()
asset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "R"\\n)\\ndef "R"\\n{\\n    def "Joint2"\\n    {\\n        float limit = 1\\n    }\\n}\\n')
st = Usd.Stage.CreateInMemory()
r = st.DefinePrim("/Factory/Robot_07")
r.GetReferences().AddReference(asset.identifier)
r.SetInstanceable(True)
j = st.GetPrimAtPath("/Factory/Robot_07/Joint2")
try:
    j.GetAttribute("limit").Set(2.0)
    raised = False
except Tf.ErrorException:
    raised = True
ok = raised and j.IsInstanceProxy() and j.GetAttribute("limit").Get() == 1.0"""))

A(Q("PQ-D6-009", "PL-M03-05", "P6.2", "Beginner", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("False 1", "False 1",
   "비활성 프림의 하위 트리는 합성 결과에서 잘려 Gripper 프림이 유효하지 않습니다. 레이어에는 스펙이 그대로 남아 있습니다."),
  ("True 1", "True 1",
   "조상이 비활성이면 하위 프림은 스테이지에 존재하지 않습니다."),
  ("False 0", "False 0",
   "비활성화는 레이어의 스펙을 지우지 않습니다."),
  ("True 0", "True 0",
   "SetActive(False)는 오피니언을 추가할 뿐 기존 스펙을 삭제하지 않습니다.")],
 "값이 아니라 프림이 사라진 경우, 조상의 active 상태와 페이로드 로드 상태를 확인합니다.",
 ["PSRC-API-PRIM", "PSRC-LO-TRAVERSAL"],
 code=("python", """from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
stage.DefinePrim("/Cell/Robot/Gripper").CreateAttribute("force", Sdf.ValueTypeNames.Float).Set(40)
stage.GetPrimAtPath("/Cell/Robot").SetActive(False)
layer = stage.GetRootLayer()
specs = 1 if layer.GetPrimAtPath("/Cell/Robot/Gripper") else 0
print(stage.GetPrimAtPath("/Cell/Robot/Gripper").IsValid(), specs)"""),
 check="out == 'False 1'"))

A(Q("PQ-D6-010", "PL-M03-05", "P6.2", "Advanced", "scenario",
 "A dashboard opens the factory with Usd.Stage.LoadNone. A report reads /Factory/Line2/Robot_03/Base.massKg and gets an invalid attribute, although the robot's geometry payload authors it. What should the report do?",
 "대시보드는 Usd.Stage.LoadNone으로 공장을 엽니다. 보고서가 /Factory/Line2/Robot_03/Base.massKg를 읽으면 유효하지 않은 어트리뷰트가 나오지만, 로봇의 지오메트리 페이로드에는 이 값이 작성되어 있습니다. 보고서는 어떻게 해야 합니까?",
 [("Load the needed payload, e.g. stage.Load('/Factory/Line2/Robot_03'), before reading",
   "읽기 전에 필요한 페이로드를 로드한다(예: stage.Load('/Factory/Line2/Robot_03'))",
   "언로드된 페이로드의 내용은 합성되지 않으므로 Base 프림이 없습니다. 필요한 부분만 로드합니다."),
  ("Read the value from the session layer, where unloaded data is cached",
   "언로드된 데이터가 캐시된 세션 레이어에서 값을 읽는다",
   "세션 레이어는 캐시가 아닙니다. 언로드된 내용은 어디에도 합성되지 않습니다."),
  ("Call TraverseAll(), which also composes unloaded payloads",
   "언로드된 페이로드도 합성하는 TraverseAll()을 호출한다",
   "TraverseAll은 순회 조건만 바꿀 뿐 언로드된 페이로드를 합성하지 않습니다."),
  ("Mark Robot_03 active, because LoadNone deactivates payload prims",
   "LoadNone이 페이로드 프림을 비활성화하므로 Robot_03을 활성화한다",
   "로드 상태와 활성 상태는 다른 개념입니다. LoadNone은 active 오피니언을 쓰지 않습니다.")],
 "언로드(로딩 상태)와 비활성(오피니언)을 구분하는 문제입니다.",
 ["PSRC-LO-PAYLOADS", "PSRC-API-STAGE"],
 check="""heavy = Sdf.Layer.CreateAnonymous()
heavy.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "R"\\n)\\ndef "R"\\n{\\n    def "Base"\\n    {\\n        float massKg = 40\\n    }\\n}\\n')
st = Usd.Stage.Open(Sdf.Layer.CreateAnonymous(), Usd.Stage.LoadNone)
st.DefinePrim("/Factory/Line2/Robot_03").GetPayloads().AddPayload(heavy.identifier)
before = st.GetAttributeAtPath("/Factory/Line2/Robot_03/Base.massKg").IsValid()
all_before = any(p.GetName() == "Base" for p in st.TraverseAll())
st.Load("/Factory/Line2/Robot_03")
ok = (not before) and (not all_before) and st.GetAttributeAtPath("/Factory/Line2/Robot_03/Base.massKg").Get() == 40"""))
