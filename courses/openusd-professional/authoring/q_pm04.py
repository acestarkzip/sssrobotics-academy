"""Batch 2 questions for PM04 (PL-M04-01 .. PL-M04-05): PQ-D1-035..056 and PQ-D7-004..007.
The FIRST option is the correct one (see q_common.Q)."""
from q_common import Q

QUESTIONS = []
A = QUESTIONS.append

# ---------------- PL-M04-01 (P1.5) : 5 ----------------
A(Q("PQ-D1-035", "PL-M04-01", "P1.5", "Beginner", "scenario",
 "Two engineers keep overwriting each other's changes because both save into cell.usda. Which layering change fixes this?",
 "두 엔지니어가 모두 cell.usda에 저장해서 서로의 변경을 계속 덮어씁니다. 어떤 레이어링 변경이 이 문제를 해결합니까?",
 [("Give each engineer a layer and have cell.usda list both as sublayers",
   "엔지니어마다 레이어를 주고 cell.usda가 두 레이어를 서브레이어로 나열",
   "레이어 하나에 작성자 하나가 원칙입니다. 루트 레이어는 조립만 합니다."),
  ("Save cell.usda as USDC so that concurrent writes are merged by the format",
   "동시 쓰기를 형식이 병합하도록 cell.usda를 USDC로 저장",
   "USDC는 이진 인코딩일 뿐 동시 쓰기를 병합하지 않습니다."),
  ("Have the second engineer reference cell.usda into a new file and edit there",
   "두 번째 엔지니어가 cell.usda를 새 파일에 레퍼런스해 그곳에서 편집",
   "레퍼런스는 경로를 재매핑해 다른 프림 아래 사본이 생기므로 같은 장면의 수정이 되지 않습니다."),
  ("Put each engineer's changes in a different variant of the cell root prim",
   "각 엔지니어의 변경을 셀 루트 프림의 다른 배리언트에 둔다",
   "배리언트는 하나만 선택되므로 두 사람의 수정이 동시에 반영되지 않습니다.")],
 "멀티유저 레이어링의 기본: 작업자·부서별 레이어 + 서브레이어 조립.",
 ["PSRC-LO-WORKSTREAMS", "PSRC-LO-SUBLAYERS"]))

A(Q("PQ-D1-036", "PL-M04-01", "P1.5", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("1.2 True", "1.2 True",
   "각 작업자는 자기 레이어에 썼고, sim_tuning이 layout보다 앞이라 1.2가 이깁니다. 루트 레이어에는 /Cell 스펙이 없습니다."),
  ("1.5 True", "1.5 True",
   "나중에 쓴 값이 아니라 더 강한 레이어(sim_tuning)의 값이 이깁니다."),
  ("1.2 False", "1.2 False",
   "EditContext 때문에 쓰기는 루트 레이어가 아니라 각 부서 레이어에 기록됩니다."),
  ("1.0 True", "1.0 True",
   "base의 1은 두 부서 레이어보다 약합니다.")],
 "에디트 타깃을 작업자 레이어로 고정하면 루트 레이어는 조립 역할만 합니다.",
 ["PSRC-LO-EDITTARGET", "PSRC-API-EDITTARGET"],
 code=("python", """from pxr import Usd, Sdf
base = Sdf.Layer.CreateAnonymous("base.usda")
base.ImportFromString('#usda 1.0\\ndef "Cell"\\n{\\n    def "Conveyor"\\n    {\\n        double speed = 1\\n    }\\n}\\n')
layout = Sdf.Layer.CreateAnonymous("layout.usda")
sim = Sdf.Layer.CreateAnonymous("sim_tuning.usda")
root = Sdf.Layer.CreateAnonymous("cell.usda")
root.subLayerPaths[:] = [sim.identifier, layout.identifier, base.identifier]
stage = Usd.Stage.Open(root)
speed = stage.GetPrimAtPath("/Cell/Conveyor").GetAttribute("speed")
with Usd.EditContext(stage, sim):
    speed.Set(1.2)
with Usd.EditContext(stage, layout):
    speed.Set(1.5)
print(speed.Get(), root.GetPrimAtPath("/Cell") is None)"""),
 check="out == '1.2 True'"))

A(Q("PQ-D1-037", "PL-M04-01", "P1.5", "Intermediate", "scenario",
 "A safety review team must always have the final say over speed limits set by layout and simulation teams. How should the shot's sublayers be ordered?",
 "안전 검토 팀은 레이아웃·시뮬레이션 팀이 정한 속도 제한에 대해 항상 최종 결정권을 가져야 합니다. 장면의 서브레이어 순서는 어떻게 해야 합니까?",
 [("review.usda first, then sim_tuning.usda, then layout.usda",
   "review.usda를 맨 앞, 그다음 sim_tuning.usda, layout.usda",
   "subLayerPaths는 앞이 강합니다. 최종 결정권을 가진 레이어를 맨 앞에 둡니다."),
  ("layout.usda first, then sim_tuning.usda, then review.usda",
   "layout.usda를 맨 앞, 그다음 sim_tuning.usda, review.usda",
   "맨 뒤의 review.usda가 가장 약해 다른 팀 값에 가려집니다."),
  ("Any order, as long as review.usda is saved after the others",
   "review.usda를 나중에 저장하기만 하면 순서는 상관없음",
   "저장 시점은 강도와 무관합니다."),
  ("Reference review.usda from the root prim instead of sublayering it",
   "review.usda를 서브레이어 대신 루트 프림에서 레퍼런스",
   "레퍼런스 오피니언은 로컬 레이어 스택보다 약해 최종 결정권을 가질 수 없습니다.")],
 "서브레이어 순서 = 권한 순서.",
 ["PSRC-LO-SUBLAYERS", "PSRC-LO-WORKSTREAMS"],
 check="""def lay(v):
    l = Sdf.Layer.CreateAnonymous()
    l.ImportFromString(f'#usda 1.0\\nover "R"\\n{{\\n    float maxSpeed = {v}\\n}}\\n')
    return l
review, sim, layout = lay(1), lay(2), lay(3)
root = Sdf.Layer.CreateAnonymous()
root.ImportFromString('#usda 1.0\\ndef "R"\\n{\\n}\\n')
root.subLayerPaths[:] = [review.identifier, sim.identifier, layout.identifier]
st = Usd.Stage.Open(root)
ok = st.GetPrimAtPath("/R").GetAttribute("maxSpeed").Get() == 1"""))

A(Q("PQ-D1-038", "PL-M04-01", "P1.5", "Advanced", "code-analysis",
 "The function reports properties that more than one workstream layer authors. What does it print?",
 "이 함수는 둘 이상의 워크스트림 레이어가 작성한 프로퍼티를 보고합니다. 무엇을 출력합니까?",
 [("{'/Cell/Robot.maxSpeed': ['sim.usda', 'layout.usda']}", "{'/Cell/Robot.maxSpeed': ['sim.usda', 'layout.usda']}",
   "maxSpeed만 두 레이어에 스펙이 있습니다. xformOp:translate는 layout.usda에만 있습니다."),
  ("{}", "{}",
   "sim.usda와 layout.usda 모두 /Cell/Robot.maxSpeed 스펙을 갖고 있습니다."),
  ("{'/Cell/Robot.maxSpeed': ['sim.usda']}", "{'/Cell/Robot.maxSpeed': ['sim.usda']}",
   "함수는 합성 결과가 아니라 레이어별 스펙을 모으므로, 이긴 레이어만이 아니라 모든 작성 레이어가 나옵니다."),
  ("{'/Cell/Robot.maxSpeed': ['sim.usda', 'layout.usda'], '/Cell/Robot.xformOp:translate': ['layout.usda']}",
   "{'/Cell/Robot.maxSpeed': ['sim.usda', 'layout.usda'], '/Cell/Robot.xformOp:translate': ['layout.usda']}",
   "len(o) > 1 조건 때문에 레이어 하나만 작성한 프로퍼티는 빠집니다.")],
 "합성 결과는 한쪽 값만 보여 주므로, 충돌 검출은 레이어별 스펙을 직접 훑어야 합니다.",
 ["PSRC-LO-WORKSTREAMS"],
 code=("python", """from pxr import Sdf

def layer(name, text):
    l = Sdf.Layer.CreateAnonymous(name)
    l.ImportFromString('#usda 1.0\\n' + text)
    return l

layers = [
    layer("sim.usda", 'over "Cell"\\n{\\n    over "Robot"\\n    {\\n        float maxSpeed = 2\\n    }\\n}\\n'),
    layer("layout.usda", 'over "Cell"\\n{\\n    over "Robot"\\n    {\\n        float maxSpeed = 3\\n'
                         '        double3 xformOp:translate = (1, 0, 0)\\n    }\\n}\\n'),
]

def conflicts(layers):
    owners = {}
    for l in layers:
        def visit(path):
            if path.IsPropertyPath():
                owners.setdefault(str(path), []).append(l.identifier.split(":")[-1])
        l.Traverse("/", visit)
    return {p: o for p, o in owners.items() if len(o) > 1}

print(conflicts(layers))"""),
 check="out == \"{'/Cell/Robot.maxSpeed': ['sim.usda', 'layout.usda']}\""))

A(Q("PQ-D1-039", "PL-M04-01", "P1.5", "Intermediate", "scenario",
 "A supervisor wants to see the scene without the simulation team's layer for a quick comparison, without editing or saving any file. What should the tool do?",
 "감독자가 빠른 비교를 위해 파일을 편집하거나 저장하지 않고 시뮬레이션 팀 레이어를 뺀 장면을 보려 합니다. 도구는 무엇을 해야 합니까?",
 [("Mute the simulation layer on the open stage, then unmute it", "열린 스테이지에서 시뮬레이션 레이어를 뮤트한 뒤 다시 해제",
   "뮤트는 스테이지 수준의 일시적 상태로, 레이어 파일을 수정하지 않습니다."),
  ("Remove the layer from subLayerPaths and save, then add it back", "subLayerPaths에서 레이어를 빼고 저장한 뒤 다시 추가",
   "루트 레이어 파일을 수정·저장하게 됩니다."),
  ("Deactivate every prim that the simulation layer overrides", "시뮬레이션 레이어가 덮어쓰는 모든 프림을 비활성화",
   "비활성화는 프림을 장면에서 잘라내는 오피니언이며 레이어 비교가 아닙니다."),
  ("Block every attribute that the simulation layer authors", "시뮬레이션 레이어가 작성한 모든 어트리뷰트를 블록",
   "블록은 값을 None으로 만들 뿐 그 아래 레이어 값이 보이게 하지 않으며, 파일에 오피니언이 기록됩니다.")],
 "부서별 격리 검토에는 MuteLayer/UnmuteLayer를 씁니다.",
 ["PSRC-LO-EDITTARGET", "PSRC-API-STAGE"],
 check="""sim = Sdf.Layer.CreateAnonymous()
sim.ImportFromString('#usda 1.0\\nover "R"\\n{\\n    float v = 2\\n}\\n')
root = Sdf.Layer.CreateAnonymous()
root.ImportFromString('#usda 1.0\\ndef "R"\\n{\\n    float v = 1\\n}\\n')
base_root = Sdf.Layer.CreateAnonymous()
base_root.subLayerPaths[:] = [sim.identifier, root.identifier]
st = Usd.Stage.Open(base_root)
a = st.GetPrimAtPath("/R").GetAttribute("v")
v1 = a.Get()
st.MuteLayer(sim.identifier)
v2 = a.Get()
st.UnmuteLayer(sim.identifier)
ok = (v1, v2, a.Get()) == (2, 1, 2) and list(base_root.subLayerPaths) == [sim.identifier, root.identifier]"""))

# ---------------- PL-M04-02 (P1.11) : 5 ----------------
A(Q("PQ-D1-040", "PL-M04-02", "P1.11", "Intermediate", "scenario",
 "A monolithic robot.usda holds geometry, materials and physics, and three teams edit it. Which split follows the recommended structure?",
 "모놀리식 robot.usda에 지오메트리·머티리얼·물리가 모두 있고 세 팀이 편집합니다. 권장 구조에 맞는 분할은 무엇입니까?",
 [("A light robot.usda that payloads robot_contents.usda, which sublayers physics, look and geo layers",
   "가벼운 robot.usda가 robot_contents.usda를 페이로드하고, 이 레이어가 physics·look·geo 레이어를 서브레이어",
   "인터페이스(진입) 레이어 + 페이로드 + 워크스트림 서브레이어 구조입니다."),
  ("Three variants on the robot root prim, one per team, selected one at a time",
   "로봇 루트 프림에 팀마다 하나씩 배리언트 3개를 두고 한 번에 하나 선택",
   "배리언트는 하나만 선택되어 세 팀의 기여가 동시에 합성되지 않습니다."),
  ("Three robot files that each define the full robot, referenced in turn",
   "각각 로봇 전체를 정의하는 파일 3개를 차례로 레퍼런스",
   "같은 프림을 세 번 완전히 정의하면 중복과 충돌이 생기고 책임 분리가 되지 않습니다."),
  ("One file per team, with absolute paths so every team opens the same copy",
   "팀마다 파일 하나, 모두 같은 사본을 열도록 절대 경로 사용",
   "절대 경로는 에셋 이동·전달 시 깨집니다. 상대 경로를 씁니다.")],
 "레퍼런스/페이로드 패턴과 워크스트림 레이어를 결합한 구조입니다.",
 ["PSRC-LO-WORKSTREAMS", "PSRC-LO-REFPAYLOAD", "PSRC-LO-ASSET-IFACE"]))

A(Q("PQ-D1-041", "PL-M04-02", "P1.11", "Advanced", "code-analysis",
 "After a split, the physics layer accidentally redefines the prim. What does the code print?",
 "분할 후 물리 레이어가 실수로 프림을 다시 정의했습니다. 코드는 무엇을 출력합니까?",
 [("False Xform", "False Xform",
   "물리 레이어가 더 강하므로 그 typeName Xform이 이겨 합성 결과가 분할 전과 달라집니다."),
  ("True Mesh", "True Mesh",
   "강한 레이어의 typeName이 약한 레이어의 Mesh를 이깁니다."),
  ("False Mesh", "False Mesh",
   "typeName도 강도 순서로 해석됩니다. 물리 레이어가 앞에 있습니다."),
  ("True Xform", "True Xform",
   "타입이 바뀌었으므로 비교 결과는 False입니다.")],
 "워크스트림 레이어는 over로 자기 프로퍼티만 작성해야 합니다. 분할 전후 합성 결과 비교로 이런 실수를 잡습니다.",
 ["PSRC-LO-WORKSTREAMS"],
 code=("python", """from pxr import Usd, Sdf
mono = Sdf.Layer.CreateAnonymous("mono.usda")
mono.ImportFromString('#usda 1.0\\ndef Mesh "Body"\\n{\\n    double physics:mass = 12\\n}\\n')
geo = Sdf.Layer.CreateAnonymous("geo.usda")
geo.ImportFromString('#usda 1.0\\ndef Mesh "Body"\\n{\\n}\\n')
physics = Sdf.Layer.CreateAnonymous("physics.usda")
physics.ImportFromString('#usda 1.0\\ndef Xform "Body"\\n{\\n    double physics:mass = 12\\n}\\n')
contents = Sdf.Layer.CreateAnonymous("contents.usda")
contents.subLayerPaths[:] = [physics.identifier, geo.identifier]

before_stage = Usd.Stage.Open(mono)
before = before_stage.GetPrimAtPath("/Body").GetTypeName()
after_stage = Usd.Stage.Open(contents)
after = after_stage.GetPrimAtPath("/Body").GetTypeName()
print(before == after, after)"""),
 check="out == 'False Xform'"))

A(Q("PQ-D1-042", "PL-M04-02", "P1.11", "Beginner", "scenario",
 "When splitting a robot asset into geo, look and physics layers, which layer should hold primvars:displayColor and material bindings?",
 "로봇 에셋을 geo, look, physics 레이어로 나눌 때 primvars:displayColor와 머티리얼 바인딩은 어느 레이어에 두어야 합니까?",
 [("The look layer", "look 레이어",
   "색과 머티리얼은 룩(셰이딩) 워크스트림의 책임입니다."),
  ("The geo layer, because primvars are stored on meshes", "primvar는 메시에 저장되므로 geo 레이어",
   "프림 위치가 아니라 '누가 책임지는가'로 나눕니다. 룩 레이어가 같은 메시에 over로 작성합니다."),
  ("The physics layer, because color affects sensor simulation", "색이 센서 시뮬레이션에 영향을 주므로 physics 레이어",
   "센서 시뮬레이션이 색을 읽더라도 색의 작성 책임은 룩 워크스트림입니다."),
  ("The interface layer, so consumers can see it without loading the payload", "페이로드를 로드하지 않아도 보이도록 인터페이스 레이어",
   "인터페이스 레이어는 가볍게 유지하며, 메시 단위 룩 데이터는 페이로드 내용에 둡니다.")],
 "분할 기준은 프로퍼티의 책임자입니다.",
 ["PSRC-LO-WORKSTREAMS"]))

A(Q("PQ-D1-043", "PL-M04-02", "P1.11", "Intermediate", "concept",
 "Why should the look and physics workstream layers author 'over' specs rather than 'def' specs with a type?",
 "look·physics 워크스트림 레이어는 왜 타입이 있는 def 스펙 대신 over 스펙을 작성해야 합니까?",
 [("So they add only their own opinions and never change what the geo layer defines",
   "자기 오피니언만 더하고 geo 레이어가 정의한 내용(specifier·타입)을 바꾸지 않기 위해",
   "더 강한 레이어의 def와 typeName은 합성 결과의 specifier와 타입을 바꿀 수 있습니다. over는 정의를 건드리지 않습니다."),
  ("Because def specs in sublayers are ignored unless they are in the root layer",
   "서브레이어의 def 스펙은 루트 레이어에 있지 않으면 무시되기 때문에",
   "서브레이어의 def도 합성됩니다. 그래서 실수로 정의를 바꿀 위험이 있습니다."),
  ("Because over specs are loaded lazily and make the stage open faster",
   "over 스펙은 지연 로드되어 스테이지가 더 빨리 열리기 때문에",
   "over와 def의 차이는 로딩 속도가 아니라 '정의 여부'입니다."),
  ("Because only over specs may contain primvars and physics attributes",
   "primvar와 물리 어트리뷰트는 over 스펙에만 담을 수 있기 때문에",
   "def 스펙에도 어떤 프로퍼티든 작성할 수 있습니다.")],
 "희소(sparse) 오버라이드 원칙입니다.",
 ["PSRC-LO-WORKSTREAMS", "PSRC-LO-ASSET-IFACE"],
 check="""geo = Sdf.Layer.CreateAnonymous()
geo.ImportFromString('#usda 1.0\\ndef Mesh "Body"\\n{\\n}\\n')
look = Sdf.Layer.CreateAnonymous()
look.ImportFromString('#usda 1.0\\nover "Body"\\n{\\n    color3f[] primvars:displayColor = [(1, 0, 0)]\\n}\\n')
r = Sdf.Layer.CreateAnonymous()
r.subLayerPaths[:] = [look.identifier, geo.identifier]
st = Usd.Stage.Open(r)
p = st.GetPrimAtPath("/Body")
ok = p.GetTypeName() == "Mesh" and p.GetSpecifier() == Sdf.SpecifierDef"""))

A(Q("PQ-D1-044", "PL-M04-02", "P1.11", "Advanced", "scenario",
 "Each CAD re-import of a robot overwrites robot.usda and wipes the physics team's tuned joint limits. What is the best structural fix?",
 "로봇 CAD를 다시 변환할 때마다 robot.usda가 덮어써져 물리 팀이 튜닝한 관절 한계가 사라집니다. 가장 좋은 구조적 해결책은 무엇입니까?",
 [("Write the importer output only to robot_geo.usda and keep physics in its own stronger sublayer",
   "변환 결과는 robot_geo.usda에만 쓰고, 물리 값은 더 강한 별도 서브레이어에 유지",
   "재변환이 지오메트리 레이어만 교체하므로 물리 레이어의 튜닝은 보존되고 계속 이깁니다."),
  ("Re-apply the physics values from a spreadsheet after every import",
   "매번 변환 후 스프레드시트에서 물리 값을 다시 입력",
   "수작업 재입력은 오류가 쉽고 구조 문제를 해결하지 않습니다."),
  ("Store the joint limits in the session layer so the importer cannot touch them",
   "변환기가 건드리지 못하도록 관절 한계를 세션 레이어에 저장",
   "세션 레이어는 보통 저장되지 않는 임시 레이어입니다."),
  ("Put the joint limits in a variant that the importer does not know about",
   "변환기가 모르는 배리언트에 관절 한계를 둔다",
   "변환기가 파일 전체를 덮어쓰면 배리언트도 사라집니다. 문제는 레이어 소유권입니다.")],
 "워크스트림 분할의 실질적 이점: 한 워크스트림의 재생성이 다른 워크스트림을 지우지 않습니다.",
 ["PSRC-LO-WORKSTREAMS", "PSRC-LO-ASSET-WHY"]))

# ---------------- PL-M04-03 (P1.7) : 6 ----------------
A(Q("PQ-D1-045", "PL-M04-03", "P1.7", "Beginner", "scenario",
 "A gripper is sold with payload capacities of 5, 7, 10 and 12.5 kg, and simulations sweep values in between. How should capacity be represented?",
 "그리퍼가 5, 7, 10, 12.5kg 적재 용량으로 판매되고, 시뮬레이션은 그 사이 값도 바꿔 가며 시험합니다. 용량은 어떻게 표현해야 합니까?",
 [("As an attribute such as sss:payloadKg", "sss:payloadKg 같은 어트리뷰트",
   "연속값은 어트리뷰트로 표현합니다. 시뮬레이션이 임의의 값을 넣을 수 있습니다."),
  ("As a variant set with one variant per catalogue value", "카탈로그 값마다 하나의 배리언트를 가진 배리언트 세트",
   "중간 값을 표현할 수 없고 값마다 배리언트가 늘어납니다."),
  ("As four separate asset files referenced by name", "이름으로 레퍼런스하는 에셋 파일 4개",
   "숫자 하나 차이로 에셋을 복제하는 것은 과합니다."),
  ("As a kind value such as kind = 'payload7kg'", "kind = 'payload7kg' 같은 kind 값",
   "kind는 모델 계층 분류이며 수치 표현에 쓰지 않습니다.")],
 "배리언트는 이산적인 이름 있는 대안에 적합하고, 연속값에는 맞지 않습니다.",
 ["PSRC-LO-VARIANTS", "PSRC-LO-PARAM"]))

A(Q("PQ-D1-046", "PL-M04-03", "P1.7", "Beginner", "scenario",
 "The same robot arm ships with either a parallel gripper or a vacuum gripper, and each cell chooses one. Which representation fits?",
 "같은 로봇 팔이 평행 그리퍼 또는 진공 그리퍼 중 하나로 출고되고, 셀마다 하나를 고릅니다. 어떤 표현이 적합합니까?",
 [("A 'gripper' variant set with 'parallel' and 'vacuum' variants", "'parallel'과 'vacuum' 배리언트를 가진 'gripper' 배리언트 세트",
   "같은 에셋의 이름 있는 배타적 대안을 소비자가 고르는 전형적인 배리언트 사례입니다."),
  ("Two sublayers, one per gripper, both always present in the asset", "그리퍼마다 하나씩, 에셋에 항상 함께 있는 서브레이어 2개",
   "서브레이어는 둘 다 합성되어 배타적 선택이 되지 않습니다."),
  ("A float attribute gripperType where 0 is parallel and 1 is vacuum", "0은 평행, 1은 진공인 float 어트리뷰트 gripperType",
   "어트리뷰트로는 그리퍼 지오메트리 하위 트리를 바꿀 수 없습니다."),
  ("Two copies of the whole robot asset, one per gripper", "그리퍼마다 로봇 에셋 전체를 하나씩 복사",
   "팔 부분이 중복되어 유지보수가 어려워집니다.")],
 "배리언트가 적합한 대표 사례입니다.",
 ["PSRC-LO-VARIANTS"]))

A(Q("PQ-D1-047", "PL-M04-03", "P1.7", "Intermediate", "code-analysis",
 "40 instanceable robots select 'paint' variants c0 to c3 in rotation. What does the code print?",
 "instanceable 로봇 40대가 'paint' 배리언트 c0~c3을 번갈아 선택합니다. 코드는 무엇을 출력합니까?",
 [("4", "4",
   "배리언트 선택이 다르면 컴포지션이 달라져 선택마다 프로토타입이 하나씩 생깁니다."),
  ("1", "1",
   "선택이 다른 인스턴스는 같은 프로토타입을 공유하지 못합니다."),
  ("40", "40",
   "같은 선택을 가진 인스턴스끼리는 프로토타입을 공유합니다."),
  ("0", "0",
   "레퍼런스가 있는 instanceable 프림이므로 프로토타입이 생성됩니다.")],
 "인스턴싱된 장면에서 배리언트 선택 수가 프로토타입 수를 늘립니다.",
 ["PSRC-LO-SG-VARIANT", "PSRC-LO-VARIANTS"],
 code=("python", """from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("robot.usda")
asset.ImportFromString('''#usda 1.0
(
    defaultPrim = "Robot"
)
def Xform "Robot" (
    prepend variantSets = "paint"
)
{
    def Mesh "Body"
    {
    }
    variantSet "paint" = {
        "c0" {
        }
        "c1" {
        }
        "c2" {
        }
        "c3" {
        }
    }
}
''')
stage = Usd.Stage.CreateInMemory()
for i in range(40):
    r = stage.DefinePrim(f"/Fleet/R{i}")
    r.GetReferences().AddReference(asset.identifier)
    r.SetInstanceable(True)
    r.GetVariantSet("paint").SetVariantSelection(f"c{i % 4}")
print(len(stage.GetPrototypes()))"""),
 check="out == '4'"))

A(Q("PQ-D1-048", "PL-M04-03", "P1.7", "Intermediate", "scenario",
 "A warning beacon on a robot must switch on at frame 120 and off at frame 180 in a recorded simulation. Why is a variant set the wrong tool?",
 "기록된 시뮬레이션에서 로봇의 경고등이 120프레임에 켜지고 180프레임에 꺼져야 합니다. 배리언트 세트가 맞지 않는 이유는 무엇입니까?",
 [("Variant selections are metadata and cannot be time-sampled; use an attribute such as visibility",
   "배리언트 선택은 메타데이터라 타임 샘플을 가질 수 없다. visibility 같은 어트리뷰트를 써야 한다",
   "시간에 따라 바뀌는 전환은 타임 샘플이 가능한 어트리뷰트로 표현합니다."),
  ("Variant sets can hold only two variants, and a beacon needs three states",
   "배리언트 세트는 배리언트를 두 개까지만 가질 수 있는데 경고등에는 세 상태가 필요하다",
   "배리언트 수에는 그런 제한이 없습니다."),
  ("Variants are composed only when the stage is opened, not when it is saved",
   "배리언트는 스테이지를 열 때만 합성되고 저장할 때는 합성되지 않는다",
   "합성 시점의 문제가 아니라 선택 자체를 시간에 따라 바꿀 수 없는 것이 이유입니다."),
  ("Variant sets cannot be authored on prims that also have time samples",
   "타임 샘플이 있는 프림에는 배리언트 세트를 작성할 수 없다",
   "타임 샘플이 있는 프림에도 배리언트 세트를 작성할 수 있습니다.")],
 "배리언트는 '한 번 고르는 선택'에, 시간에 따른 변화는 어트리뷰트에 맞습니다.",
 ["PSRC-LO-VARIANTS", "PSRC-API-VARIANTSET"],
 check="""st = Usd.Stage.CreateInMemory()
p = st.DefinePrim("/Beacon", "Cube")
img = UsdGeom.Imageable(p)
img.GetVisibilityAttr().Set(UsdGeom.Tokens.invisible, 0)
img.GetVisibilityAttr().Set(UsdGeom.Tokens.inherited, 120)
img.GetVisibilityAttr().Set(UsdGeom.Tokens.invisible, 180)
ok = img.ComputeVisibility(150) == UsdGeom.Tokens.inherited and img.ComputeVisibility(200) == UsdGeom.Tokens.invisible"""))

A(Q("PQ-D1-049", "PL-M04-03", "P1.7", "Intermediate", "scenario",
 "A cell can contain robot arms from two different manufacturers with different kinematics, meshes and parameters. How should the choice of manufacturer be represented?",
 "셀에는 기구학·메시·파라미터가 서로 다른 두 제조사의 로봇 팔이 들어갈 수 있습니다. 제조사 선택은 어떻게 표현해야 합니까?",
 [("As separate assets; each cell references the asset it uses", "별도 에셋으로 두고 각 셀이 사용하는 에셋을 레퍼런스",
   "공통점이 없는 다른 모델은 다른 에셋입니다. 배리언트는 같은 에셋의 대안에 적합합니다."),
  ("As a 'vendor' variant set inside one robot asset that contains both robots",
   "두 로봇을 모두 담은 하나의 로봇 에셋 안의 'vendor' 배리언트 세트",
   "사실상 두 에셋을 한 파일에 묶는 것이라 유지보수와 로딩이 비효율적입니다."),
  ("As an inherits arc from a class that holds both manufacturers' data",
   "두 제조사 데이터를 모두 담은 클래스에서 상속",
   "상속은 공통 수정 전파용이며 대안 선택 수단이 아닙니다."),
  ("As a vendor attribute that renderers use to pick a mesh", "렌더러가 메시를 고르는 데 쓰는 vendor 어트리뷰트",
   "어트리뷰트 값으로 다른 하위 트리를 합성하게 할 수 없습니다.")],
 "배리언트 부적합 사례: 서로 관련 없는 에셋.",
 ["PSRC-LO-VARIANTS", "PSRC-LO-ASSET-WHY"]))

A(Q("PQ-D1-050", "PL-M04-03", "P1.7", "Intermediate", "code-analysis",
 "Both tools are authored inside variant edit contexts. What does the code print?",
 "두 툴 모두 배리언트 편집 문맥 안에서 작성됩니다. 코드는 무엇을 출력합니까?",
 [("Cylinder None", "Cylinder None",
   "vacuum 선택 시 Tool은 Cylinder이고, /Robot/Tool 스펙은 배리언트 안에만 있어 루트 레이어의 일반 경로에는 없습니다."),
  ("Cube None", "Cube None",
   "마지막 선택이 vacuum이므로 Cylinder입니다."),
  ("Cylinder Sdf.Find('anon:...')", "Cylinder Sdf.Find('anon:...')",
   "배리언트 편집 문맥에서 정의한 스펙은 /Robot{gripper=vacuum}Tool 같은 배리언트 경로에 저장되고, /Robot/Tool에는 없습니다."),
  ("Xform None", "Xform None",
   "배리언트 안에서 Tool을 Cylinder 타입으로 정의했습니다.")],
 "배리언트 편집 문맥으로 작성한 내용은 배리언트 밖에 스펙을 남기지 않습니다.",
 ["PSRC-API-VARIANTSET", "PSRC-LO-VARIANTS"],
 code=("python", """from pxr import Usd
stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/Robot", "Xform")
grip = robot.GetVariantSets().AddVariantSet("gripper")
for name, kind in (("parallel", "Cube"), ("vacuum", "Cylinder")):
    grip.AddVariant(name)
    grip.SetVariantSelection(name)
    with grip.GetVariantEditContext():
        stage.DefinePrim("/Robot/Tool", kind)
print(stage.GetPrimAtPath("/Robot/Tool").GetTypeName(), stage.GetRootLayer().GetPrimAtPath("/Robot/Tool"))"""),
 check="out == 'Cylinder None'"))

# ---------------- PL-M04-04 (P1.9) : 6 ----------------
A(Q("PQ-D1-051", "PL-M04-04", "P1.9", "Advanced", "code-analysis",
 "robot.usda payloads robot_geo.usda, which defines /Robot/Body. What does the code print?",
 "robot.usda는 /Robot/Body를 정의하는 robot_geo.usda를 페이로드합니다. 코드는 무엇을 출력합니까?",
 [("False True", "False True",
   "LoadNone으로 연 스테이지를 평탄화하면 언로드된 페이로드 내용이 빠집니다. LoadAll로 열면 Body가 포함됩니다."),
  ("True True", "True True",
   "평탄화는 현재 합성 결과를 굽습니다. 언로드된 내용은 합성되지 않았으므로 포함되지 않습니다."),
  ("False False", "False False",
   "LoadAll로 열면 페이로드가 로드되어 Body가 평탄화 결과에 들어갑니다."),
  ("True False", "True False",
   "로드 정책이 반대로 적용된 결과입니다.")],
 "외부 전달용 평탄화는 LoadAll로 연 뒤 수행합니다.",
 ["PSRC-LO-PAYLOADS", "PSRC-API-STAGE"],
 code=("python", """import os, tempfile
from pxr import Usd, UsdGeom
d = tempfile.mkdtemp()
geo = Usd.Stage.CreateNew(os.path.join(d, "robot_geo.usda"))
UsdGeom.Mesh.Define(geo, "/Robot/Body")
geo.SetDefaultPrim(geo.GetPrimAtPath("/Robot"))
geo.Save()
asset = Usd.Stage.CreateNew(os.path.join(d, "robot.usda"))
robot = asset.DefinePrim("/Robot", "Xform")
asset.SetDefaultPrim(robot)
robot.GetPayloads().AddPayload("./robot_geo.usda")
asset.Save()

result = []
for policy in (Usd.Stage.LoadNone, Usd.Stage.LoadAll):
    stage = Usd.Stage.Open(os.path.join(d, "robot.usda"), policy)
    result.append(stage.Flatten().GetPrimAtPath("/Robot/Body") is not None)
print(*result)"""),
 check="out == 'False True'"))

A(Q("PQ-D1-052", "PL-M04-04", "P1.9", "Intermediate", "scenario",
 "A customer needs a single flattened file of a robot that has 'gripper' variants and wants the vacuum version. What must happen before flattening?",
 "고객이 'gripper' 배리언트가 있는 로봇의 단일 평탄화 파일을 원하며 진공 그리퍼 버전이 필요합니다. 평탄화 전에 무엇을 해야 합니까?",
 [("Select the vacuum variant, because flattening keeps only the selected variant",
   "평탄화는 선택된 배리언트만 남기므로 vacuum 배리언트를 선택",
   "Flatten은 합성 결과를 굽기 때문에 선택되지 않은 배리언트 내용은 사라집니다."),
  ("Nothing, because flattening keeps every variant and the customer selects later",
   "평탄화는 모든 배리언트를 유지하므로 고객이 나중에 고르면 됨",
   "평탄화 결과에는 배리언트 세트가 남지 않습니다."),
  ("Delete the variant set, because flattening fails when variant sets exist",
   "배리언트 세트가 있으면 평탄화가 실패하므로 배리언트 세트를 삭제",
   "평탄화는 실패하지 않으며 선택된 배리언트를 반영합니다."),
  ("Mute the parallel variant's layer before flattening", "평탄화 전에 parallel 배리언트의 레이어를 뮤트",
   "배리언트는 레이어가 아니라 프림의 아크입니다. 선택을 바꿔야 합니다.")],
 "평탄화 = 현재 합성 결과를 아크 없이 굽는 것.",
 ["PSRC-API-STAGE", "PSRC-LO-VARIANTS"],
 check="""st = Usd.Stage.CreateInMemory()
r = st.DefinePrim("/Robot")
vs = r.GetVariantSets().AddVariantSet("gripper")
for n in ("parallel", "vacuum"):
    vs.AddVariant(n)
    vs.SetVariantSelection(n)
    with vs.GetVariantEditContext():
        st.DefinePrim(f"/Robot/{n}Tool")
vs.SetVariantSelection("vacuum")
flat = st.Flatten()
kids = [c.name for c in flat.GetPrimAtPath("/Robot").nameChildren]
ok = kids == ["vacuumTool"] and not flat.GetPrimAtPath("/Robot").variantSets"""))

A(Q("PQ-D1-053", "PL-M04-04", "P1.9", "Intermediate", "code-analysis",
 "What does the code print for the third value returned by ComputeAllDependencies?",
 "ComputeAllDependencies가 돌려준 세 번째 값에 대해 코드는 무엇을 출력합니까?",
 [("['old_base.usda']", "['old_base.usda']",
   "세 번째 값은 해석되지 않은 경로 목록입니다. 사내 절대 경로 /studio/library/old_base.usda가 여기에 나옵니다."),
  ("['gripper.usda']", "['gripper.usda']",
   "./gripper.usda는 상대 경로로 해석되어 레이어 목록(첫 번째 값)에 들어갑니다."),
  ("[]", "[]",
   "존재하지 않는 절대 경로는 해석되지 않은 경로로 보고됩니다."),
  ("['gripper.usda', 'old_base.usda']", "['gripper.usda', 'old_base.usda']",
   "해석된 레이어는 세 번째 목록에 들어가지 않습니다.")],
 "외부 전달 전 미해석 경로 목록이 비어 있어야 합니다.",
 ["PSRC-API-STAGE", "PSRC-SPEC-USDZ"],
 code=("python", """import os, tempfile
from pxr import Usd, UsdGeom, UsdUtils
d = tempfile.mkdtemp()
part = Usd.Stage.CreateNew(os.path.join(d, "gripper.usda"))
UsdGeom.Cube.Define(part, "/Gripper")
part.SetDefaultPrim(part.GetPrimAtPath("/Gripper"))
part.Save()
asset = Usd.Stage.CreateNew(os.path.join(d, "robot.usda"))
asset.SetDefaultPrim(asset.DefinePrim("/Robot", "Xform"))
asset.DefinePrim("/Robot/Tool").GetReferences().AddReference("./gripper.usda")
asset.DefinePrim("/Robot/Legacy").GetReferences().AddReference("/studio/library/old_base.usda")
asset.Save()
layers, assets, unresolved = UsdUtils.ComputeAllDependencies(os.path.join(d, "robot.usda"))
print([os.path.basename(u) for u in unresolved])"""),
 check="out == \"['old_base.usda']\""))

A(Q("PQ-D1-054", "PL-M04-04", "P1.9", "Beginner", "concept",
 "Which statement about a USDZ package matches the specification?",
 "USDZ 패키지에 대한 설명 중 사양과 일치하는 것은 무엇입니까?",
 [("It is an uncompressed, unencrypted zip whose file data start at 64-byte boundaries",
   "압축·암호화하지 않은 zip이며 각 파일 데이터가 64바이트 경계에서 시작한다",
   "USDZ 사양의 핵심 규칙입니다. 그래서 내부 파일을 압축 해제 없이 바로 읽을 수 있습니다."),
  ("It is a compressed zip whose root layer must be stored in the USDA format",
   "압축된 zip이며 루트 레이어는 USDA 형식이어야 한다",
   "USDZ는 압축하지 않으며, 루트 레이어는 usda나 usdc 등이 될 수 있습니다."),
  ("It may contain any file type, including Python plugins needed by the asset",
   "에셋에 필요한 Python 플러그인을 포함해 어떤 파일 형식이든 담을 수 있다",
   "사양은 USD, 이미지, 오디오 등 허용 형식을 정합니다. 플러그인 코드는 대상이 아닙니다."),
  ("It is a single USDC layer with textures embedded as attribute values",
   "텍스처를 어트리뷰트 값으로 포함한 단일 USDC 레이어다",
   "USDZ는 여러 파일을 담는 zip 패키지입니다.")],
 "USDZ 사양: 무압축, 비암호화 zip, 64바이트 정렬, 허용 파일 형식 목록.",
 ["PSRC-SPEC-USDZ"],
 check="""import os, tempfile, zipfile
d = tempfile.mkdtemp()
s = Usd.Stage.CreateNew(os.path.join(d, "a.usda"))
UsdGeom.Cube.Define(s, "/A")
s.SetDefaultPrim(s.GetPrimAtPath("/A"))
s.Save()
z = os.path.join(d, "a.usdz")
UsdUtils.CreateNewUsdzPackage(Sdf.AssetPath(os.path.join(d, "a.usda")), z)
with zipfile.ZipFile(z) as zf:
    infos = zf.infolist()
    ok = all(i.compress_type == 0 for i in infos)
    with open(z, "rb") as f:
        for i in infos:
            f.seek(i.header_offset + 26)
            n, m = int.from_bytes(f.read(2), "little"), int.from_bytes(f.read(2), "little")
            ok = ok and (i.header_offset + 30 + n + m) % 64 == 0"""))

A(Q("PQ-D1-055", "PL-M04-04", "P1.9", "Advanced", "scenario",
 "A partner studio will keep editing a delivered cell, so its references to robot assets must stay as references, but the cell's five department sublayers should arrive as one layer. Which approach fits?",
 "협력 스튜디오가 전달받은 셀을 계속 편집할 예정이라 로봇 에셋 레퍼런스는 레퍼런스로 유지해야 하지만, 셀의 부서 서브레이어 5개는 한 레이어로 전달해야 합니다. 맞는 방법은 무엇입니까?",
 [("UsdUtils.FlattenLayerStack on the cell, then deliver it with the referenced assets",
   "셀에 UsdUtils.FlattenLayerStack을 적용하고 참조 에셋과 함께 전달",
   "레이어 스택만 한 레이어로 합치고 레퍼런스·페이로드 아크는 유지합니다."),
  ("stage.Flatten(), which keeps references while merging sublayers",
   "서브레이어를 합치면서 레퍼런스를 유지하는 stage.Flatten()",
   "Flatten은 레퍼런스까지 모두 풀어 아크 없는 결과를 만듭니다."),
  ("Package only cell.usda as USDZ, since sublayers are merged automatically",
   "서브레이어는 자동으로 합쳐지므로 cell.usda만 USDZ로 패키징",
   "USDZ 패키징은 레이어를 합치지 않고 파일을 묶을 뿐입니다."),
  ("Mute four of the department layers and save the root layer",
   "부서 레이어 4개를 뮤트하고 루트 레이어 저장",
   "뮤트한 레이어의 오피니언이 빠질 뿐 합쳐지지 않습니다.")],
 "Flatten과 FlattenLayerStack의 차이를 묻습니다.",
 ["PSRC-API-STAGE", "PSRC-LO-SUBLAYERS"],
 check="""asset = Sdf.Layer.CreateAnonymous()
asset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = "R"\\n)\\ndef "R"\\n{\\n}\\n')
a = Sdf.Layer.CreateAnonymous()
a.ImportFromString('#usda 1.0\\nover "Cell"\\n{\\n    float v = 1\\n}\\n')
root = Sdf.Layer.CreateAnonymous()
root.subLayerPaths.append(a.identifier)
st = Usd.Stage.Open(root)
st.DefinePrim("/Cell/Robot").GetReferences().AddReference(asset.identifier)
fls = UsdUtils.FlattenLayerStack(st)
flat = st.Flatten()
ok = (not fls.subLayerPaths and fls.GetPrimAtPath("/Cell/Robot").referenceList.prependedItems
      and not flat.GetPrimAtPath("/Cell/Robot").referenceList.prependedItems)"""))

A(Q("PQ-D1-056", "PL-M04-04", "P1.9", "Intermediate", "scenario",
 "Which checklist best prepares an internal robot asset for an external customer?",
 "사내 로봇 에셋을 외부 고객에게 전달하기 위한 체크리스트로 가장 알맞은 것은 무엇입니까?",
 [("Relative paths, no internal notes or studio-only data, defaultPrim and stage metrics kept, validated in a clean setup",
   "상대 경로, 사내 메모·전용 데이터 제거, defaultPrim과 단위·축 유지, 깨끗한 환경에서 검증",
   "받는 쪽이 아무 설정 없이 열 수 있는지가 기준입니다."),
  ("Absolute paths for safety, internal notes kept for context, defaultPrim removed",
   "안전을 위해 절대 경로, 맥락용 사내 메모 유지, defaultPrim 제거",
   "절대 경로는 고객 환경에서 해석되지 않고, defaultPrim이 없으면 경로 없이 레퍼런스할 수 없습니다."),
  ("Only convert every layer to USDC, since the binary format hides internal data",
   "이진 형식이 내부 데이터를 숨기므로 모든 레이어를 USDC로만 변환",
   "USDC도 모든 데이터를 그대로 담습니다. 형식 변환은 정리 작업을 대신하지 않습니다."),
  ("Keep the studio resolver URIs, and send the resolver plugin along with the asset",
   "사내 리졸버 URI를 유지하고 리졸버 플러그인을 함께 보낸다",
   "고객이 사내 플러그인을 설치해야 하므로 자기 완결적인 전달이 아닙니다.")],
 "외부 전달 = 자기 완결성(경로·데이터·메타데이터) + 깨끗한 환경 검증.",
 ["PSRC-LO-ASSET-WHY", "PSRC-LO-UNITS", "PSRC-SPEC-USDZ"]))

# ---------------- PL-M04-05 (P7.2) : 4 ----------------
A(Q("PQ-D7-004", "PL-M04-05", "P7.2", "Intermediate", "scenario",
 "A studio's written asset guideline and its validator keep drifting apart. Which practice prevents this?",
 "스튜디오의 에셋 가이드라인 문서와 검사기 내용이 계속 어긋납니다. 이를 막는 방법은 무엇입니까?",
 [("Keep one rule list with ID, rationale and check, and generate both the document and the validator from it",
   "ID·이유·검사를 가진 규칙 목록 하나에서 문서와 검사기를 모두 생성",
   "단일 출처에서 생성하면 둘이 어긋날 수 없습니다."),
  ("Review the document once a year and update the validator when someone complains",
   "1년에 한 번 문서를 검토하고 불만이 나오면 검사기를 고침",
   "수동 동기화는 계속 어긋납니다."),
  ("Write the guideline only as comments inside the validator source code",
   "가이드라인을 검사기 소스 코드 주석으로만 작성",
   "작업자가 읽을 문서가 없어 규칙 공유가 어렵습니다."),
  ("Drop the validator and rely on artists reading the guideline carefully",
   "검사기를 없애고 작업자가 가이드라인을 꼼꼼히 읽기를 기대",
   "자동 검사 없는 규칙은 지켜지지 않습니다.")],
 "가이드라인 문서화의 핵심: 규칙 ID, 이유, 자동 검사, 단일 출처.",
 ["PSRC-LO-ASSET-WHY"]))

A(Q("PQ-D7-005", "PL-M04-05", "P7.2", "Intermediate", "code-analysis",
 "What does the following code print?", "다음 코드는 무엇을 출력합니까?",
 [("['AS-003', 'AS-004']", "['AS-003', 'AS-004']",
   "defaultPrim과 component kind는 설정됐지만 metersPerUnit이 작성되지 않았고 upAxis 기본값은 Y입니다."),
  ("[]", "[]",
   "metersPerUnit은 작성되지 않았고 upAxis는 Z가 아닙니다."),
  ("['AS-002', 'AS-003', 'AS-004']", "['AS-002', 'AS-003', 'AS-004']",
   "루트 kind가 component로 설정되어 AS-002는 통과합니다."),
  ("['AS-004']", "['AS-004']",
   "HasAuthoredMetadata('metersPerUnit')는 작성하지 않았으므로 False입니다.")],
 "가이드라인 규칙을 실행 가능한 검사로 만든 예입니다. 업 축 fallback은 Y입니다.",
 ["PSRC-LO-UNITS", "PSRC-LO-KINDS"],
 code=("python", """from pxr import Usd, UsdGeom, Kind
RULES = [
    ("AS-001", lambda s: bool(s.GetDefaultPrim())),
    ("AS-002", lambda s: Usd.ModelAPI(s.GetDefaultPrim()).GetKind() in (Kind.Tokens.component, Kind.Tokens.assembly)),
    ("AS-003", lambda s: s.HasAuthoredMetadata("metersPerUnit")),
    ("AS-004", lambda s: UsdGeom.GetStageUpAxis(s) == UsdGeom.Tokens.z),
]
stage = Usd.Stage.CreateInMemory()
root = stage.DefinePrim("/Robot", "Xform")
stage.SetDefaultPrim(root)
Usd.ModelAPI(root).SetKind(Kind.Tokens.component)
print([rid for rid, check in RULES if not check(stage)])"""),
 check="out == \"['AS-003', 'AS-004']\""))

A(Q("PQ-D7-006", "PL-M04-05", "P7.2", "Beginner", "scenario",
 "Validators must know which version of the asset guideline an asset was built against. Where is a good place to record it?",
 "검사기는 에셋이 어느 버전의 가이드라인으로 만들어졌는지 알아야 합니다. 어디에 기록하는 것이 좋습니까?",
 [("In the root layer's customLayerData, e.g. {'sss': {'assetGuideline': 'AS-2.1'}}",
   "루트 레이어의 customLayerData (예: {'sss': {'assetGuideline': 'AS-2.1'}})",
   "레이어 수준의 사용자 메타데이터로, 파일과 함께 이동하며 검사기가 쉽게 읽을 수 있습니다."),
  ("In the file name, e.g. robot_AS-2.1.usda", "파일 이름 (예: robot_AS-2.1.usda)",
   "파일 이름을 바꾸면 모든 레퍼런스 경로가 깨집니다."),
  ("In a variant set named after the guideline version", "가이드라인 버전 이름의 배리언트 세트",
   "배리언트는 선택 가능한 대안에 쓰며 버전 기록 수단이 아닙니다."),
  ("Only in an external spreadsheet maintained by the asset team", "에셋 팀이 관리하는 외부 스프레드시트에만",
   "외부 기록은 파일과 분리되어 쉽게 어긋납니다.")],
 "가이드라인 버전 기록 = customLayerData.",
 ["PSRC-LO-METADATA"],
 check="""st = Usd.Stage.CreateInMemory()
st.GetRootLayer().customLayerData = {"sss": {"assetGuideline": "AS-2.1"}}
ok = Sdf.Layer.CreateAnonymous() is not None and "assetGuideline" in st.GetRootLayer().ExportToString()"""))

A(Q("PQ-D7-007", "PL-M04-05", "P7.2", "Advanced", "code-analysis",
 "A guideline says components must not contain components. What does the code print?",
 "가이드라인에 'component 안에 component를 두지 않는다'는 규칙이 있습니다. 코드는 무엇을 출력합니까?",
 [("[True, True, False]", "[True, True, False]",
   "component 아래의 component는 모델 계층이 끊겨 IsModel()이 False입니다. 그래서 그리퍼는 subcomponent로 표시하거나 별도 component로 배치합니다."),
  ("[True, True, True]", "[True, True, True]",
   "모델 계층은 component에서 끝나므로 그 아래 component는 모델로 인정되지 않습니다."),
  ("[True, False, False]", "[True, False, False]",
   "assembly 아래의 component는 올바른 모델입니다."),
  ("[False, True, True]", "[False, True, True]",
   "assembly 루트는 모델입니다.")],
 "모델 계층 규칙을 가이드라인에 명시하고 IsModel()로 검사할 수 있습니다.",
 ["PSRC-LO-KINDS"],
 code=("python", """from pxr import Usd, Kind
stage = Usd.Stage.CreateInMemory()
for path, kind in (("/Cell", Kind.Tokens.assembly),
                   ("/Cell/Robot", Kind.Tokens.component),
                   ("/Cell/Robot/Gripper", Kind.Tokens.component)):
    Usd.ModelAPI(stage.DefinePrim(path)).SetKind(kind)
print([p.IsModel() for p in stage.Traverse()])"""),
 check="out == '[True, True, False]'"))
