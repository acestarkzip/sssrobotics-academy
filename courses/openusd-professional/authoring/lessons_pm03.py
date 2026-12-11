"""PM03 lesson sources: Composition in depth I - strength and resolution (PL-M03-01 .. PL-M03-05)."""

LESSONS = []

LESSONS.append({
"id": "PL-M03-01",
"title": "Sublayers vs references vs payloads",
"titleKo": "서브레이어·레퍼런스·페이로드 비교",
"difficulty": "Intermediate", "estimatedMinutes": 40,
"taskIds": ["P1.3"],
"prerequisiteLessonIds": ["PL-M01-02"],
"associateLessonIds": ["L-D2-01", "L-D2-04"],
"summaryEn": "Sublayers, references and payloads all bring opinions from another layer into a stage, but they differ in what they bring, where it lands in namespace, how strong it is and whether it can be deferred. Sublayers merge whole layers into one layer stack without remapping. References graft one prim's subtree onto a target prim. Payloads are references that can be loaded and unloaded on demand and are weaker than references.",
"keyPointsEn": [
  "A sublayer contributes every prim of the layer at the same paths; it becomes part of the layer stack, and earlier entries in subLayerPaths are stronger.",
  "A reference targets one prim (an explicit prim path or the layer's defaultPrim) and remaps its namespace under the referencing prim.",
  "A reference to a layer with no defaultPrim and no prim path is a composition error; the referencing prim receives nothing.",
  "A payload behaves like a reference but can be unloaded; Usd.Stage.Open(path, Usd.Stage.LoadNone) opens the stage with all payloads unloaded.",
  "Unloaded payload contents are not composed: their descendants do not exist and default traversal skips the unloaded prim itself.",
  "In LIVERPS, references (R) are stronger than payloads (P); local opinions in the layer stack, including sublayers, are stronger than both.",
  "Typical use: sublayers for shot/department workstreams, references for reusable assets, payloads for heavy data that should be loadable."
],
"explanationKo": "세 가지 모두 다른 레이어의 오피니언을 가져오지만, 무엇을 어디에 얼마나 강하게 가져오는지가 다릅니다. 시험은 이 차이를 상황 문제로 자주 묻습니다.\n\n서브레이어(subLayer)는 레이어 전체를 현재 레이어 스택에 합칩니다. 경로를 바꾸지 않으므로 서브레이어 안의 /World/Robot은 스테이지에서도 /World/Robot입니다. subLayerPaths 목록에서 앞에 있는 레이어가 더 강합니다. 서브레이어로 들어온 오피니언은 모두 '로컬(L)' 오피니언이므로 레퍼런스나 페이로드로 들어온 값보다 항상 강합니다. 부서별·작업자별 작업 레이어처럼 같은 장면을 여러 사람이 나눠 편집할 때 적합합니다.\n\n레퍼런스(reference)는 다른 레이어의 프림 하나(지정 경로 또는 defaultPrim)의 하위 트리를 참조하는 프림 아래로 옮겨 붙입니다(네임스페이스 재매핑). 그래서 같은 로봇 에셋을 /Cell/Robot_01, /Cell/Robot_02처럼 여러 번 배치할 수 있습니다. 대상 레이어에 defaultPrim이 없는데 경로도 지정하지 않으면 컴포지션 오류가 나고 참조하는 프림에는 아무것도 들어오지 않습니다. stage.GetCompositionErrors()로 확인할 수 있습니다.\n\n페이로드(payload)는 레퍼런스와 같은 방식으로 합성되지만 '로드/언로드'할 수 있습니다. Usd.Stage.Open(path, Usd.Stage.LoadNone)으로 열면 모든 페이로드가 언로드된 상태입니다. 언로드된 페이로드의 내용은 합성되지 않으므로 그 아래 자식 프림은 존재하지 않고, 기본 Traverse()는 언로드된 프림 자체도 건너뜁니다(기본 조건에 loaded가 포함됨). prim.Load()나 stage.Load(path)로 필요한 부분만 불러옵니다. LIVERPS에서 페이로드(P)는 레퍼런스(R)보다 약합니다.\n\n정리하면, 장면을 '나눠서 함께 편집'하려면 서브레이어, 에셋을 '재사용 배치'하려면 레퍼런스, 무거운 데이터를 '필요할 때만 로드'하려면 페이로드입니다. 실무에서는 에셋 진입 레이어(가벼운 인터페이스)가 무거운 지오메트리를 페이로드로 가져오고, 장면은 그 진입 레이어를 레퍼런스하는 '레퍼런스/페이로드 패턴'을 많이 씁니다.",
"keyTerms": [
  {"term": "subLayerPaths", "ko": "서브레이어 경로 목록", "definitionKo": "레이어 스택을 구성하는 하위 레이어 목록. 앞쪽이 더 강함."},
  {"term": "Reference", "ko": "레퍼런스", "definitionKo": "다른 레이어(또는 같은 레이어)의 프림 하위 트리를 참조 프림 아래로 재매핑해 합성하는 아크."},
  {"term": "Payload", "ko": "페이로드", "definitionKo": "로드/언로드할 수 있는 레퍼런스. LIVERPS에서 레퍼런스보다 약함."},
  {"term": "defaultPrim", "ko": "기본 프림", "definitionKo": "프림 경로 없이 레퍼런스·페이로드할 때 대상이 되는 레이어 메타데이터."},
  {"term": "Load set", "ko": "로드 집합", "definitionKo": "현재 로드된 페이로드 프림 경로 목록. stage.GetLoadSet()으로 조회."},
  {"term": "Composition error", "ko": "컴포지션 오류", "definitionKo": "해석할 수 없는 아크 등 합성 중 발생한 문제. stage.GetCompositionErrors()로 조회."}
],
"codeExamples": [
  {"id": "PCX-M03-01-a", "language": "python", "title": "One asset, three ways to bring it in",
   "code": "from pxr import Usd, Sdf\n\nasset = Sdf.Layer.CreateAnonymous(\"gripper.usda\")\nasset.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Gripper\"\n)\ndef \"Gripper\"\n{\n    float sss:force = 40\n}\ndef \"Notes\"\n{\n}\n''')\n\n# 1) sublayer: every root prim, same paths\nroot = Sdf.Layer.CreateAnonymous()\nroot.subLayerPaths.append(asset.identifier)\ns1 = Usd.Stage.Open(root)\nprint(\"sublayer:\", [str(p.GetPath()) for p in s1.Traverse()])\n\n# 2) reference: only the defaultPrim subtree, remapped under /Cell/Tool\ns2 = Usd.Stage.CreateInMemory()\ns2.DefinePrim(\"/Cell/Tool\").GetReferences().AddReference(asset.identifier)\nprint(\"reference:\", [str(p.GetPath()) for p in s2.Traverse()])\n\n# 3) payload: same remapping, but can be unloaded\ns3 = Usd.Stage.CreateInMemory(load=Usd.Stage.LoadNone)\ntool = s3.DefinePrim(\"/Cell/Tool\")\ntool.GetPayloads().AddPayload(asset.identifier)\nprint(\"payload unloaded:\", tool.IsLoaded(), tool.GetAttribute(\"sss:force\").Get())\ntool.Load()\nprint(\"payload loaded:\", tool.IsLoaded(), tool.GetAttribute(\"sss:force\").Get())\n",
   "explanationKo": "서브레이어는 /Gripper와 /Notes를 같은 경로로 모두 가져오고, 레퍼런스와 페이로드는 defaultPrim(/Gripper)의 내용만 /Cell/Tool 아래로 재매핑합니다. 페이로드는 로드하기 전에는 sss:force가 None입니다."},
  {"id": "PCX-M03-01-b", "language": "python", "title": "Unloaded payloads, traversal and missing defaultPrim",
   "code": "from pxr import Usd, Sdf\n\nheavy = Sdf.Layer.CreateAnonymous(\"robot_geo.usda\")\nheavy.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Robot\"\n)\ndef \"Robot\"\n{\n    def \"Body\"\n    {\n    }\n}\n''')\nlayer = Sdf.Layer.CreateAnonymous()\nstage = Usd.Stage.Open(layer, Usd.Stage.LoadNone)\nfor i in range(2):\n    stage.DefinePrim(f\"/Cell/R{i}\").GetPayloads().AddPayload(heavy.identifier)\n\nprint([str(p.GetPath()) for p in stage.Traverse()])   # unloaded prims are skipped\nstage.Load(\"/Cell/R1\")\nprint([str(p) for p in stage.GetLoadSet()])\nprint([str(p.GetPath()) for p in stage.Traverse()])\n\n# reference without prim path to a layer that has no defaultPrim\nnodp = Sdf.Layer.CreateAnonymous(\"nodp.usda\")\nnodp.ImportFromString('#usda 1.0\\ndef \"Part\"\\n{\\n}\\n')\nstage.DefinePrim(\"/Cell/Fixture\").GetReferences().AddReference(nodp.identifier)\nprint(len(stage.GetCompositionErrors()), \"composition error(s)\")\n",
   "explanationKo": "LoadNone으로 연 스테이지에서는 /Cell/R0, /Cell/R1이 언로드 상태라 기본 순회에 나오지 않습니다. R1만 로드하면 R1과 그 자식만 나타납니다. defaultPrim이 없는 레이어를 경로 없이 레퍼런스하면 컴포지션 오류가 기록됩니다(경고 메시지가 함께 출력됨)."}
],
"roboticsUseCaseKo": {"title": "공장 디지털 트윈의 로딩 전략", "description": "공장 전체 장면은 레이아웃·조명·시뮬레이션 설정을 서브레이어로 나누고, 로봇과 컨베이어는 레퍼런스로 배치합니다. 고해상도 CAD 메시는 각 에셋의 페이로드로 두어, 운영 대시보드는 LoadNone으로 빠르게 열고 점검할 셀만 로드합니다."},
"commonMistakesKo": [
  "서브레이어도 경로를 재매핑한다고 생각함 (재매핑은 레퍼런스·페이로드만)",
  "defaultPrim 없이 경로를 생략한 레퍼런스를 만들고 오류 확인을 하지 않음",
  "언로드된 페이로드의 자식 프림을 찾다가 '프림이 없다'고 판단함",
  "페이로드가 레퍼런스보다 강하다고 기억함 (LIVERPS에서 R이 P보다 앞)"
],
"summaryKo": [
  "서브레이어 = 레이어 전체, 같은 경로, 로컬 오피니언.",
  "레퍼런스 = 프림 하나의 하위 트리, 재매핑, defaultPrim 또는 경로 필요.",
  "페이로드 = 로드/언로드 가능한 레퍼런스, 레퍼런스보다 약함.",
  "LoadNone으로 열면 페이로드 내용은 합성되지 않고 기본 순회에서도 빠집니다."
],
"confusingTermsKo": [
  {"terms": ["sublayer", "reference"], "differenceKo": "서브레이어는 레이어 전체를 같은 경로로 합치고, 레퍼런스는 프림 하나의 내용을 다른 경로로 옮겨 붙입니다."},
  {"terms": ["unloaded", "inactive"], "differenceKo": "언로드는 페이로드 내용을 합성하지 않는 로딩 상태이고(로드 집합), 비활성(active=false)은 프림과 하위 트리를 잘라내는 오피니언입니다."}
],
"examPhrasesKo": [
  {"en": "deferred loading", "ko": "지연 로딩 (필요할 때 페이로드를 로드)"},
  {"en": "namespace remapping", "ko": "네임스페이스 재매핑 (참조한 프림 경로가 참조하는 프림 경로로 바뀜)"},
  {"en": "layer stack", "ko": "레이어 스택 (루트 레이어와 모든 서브레이어)"}
],
"sourceIds": ["PSRC-LO-SUBLAYERS", "PSRC-LO-REFERENCES", "PSRC-LO-PAYLOADS", "PSRC-API-REFERENCES", "PSRC-API-STAGE", "PSRC-LO-REFPAYLOAD"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M03-02",
"title": "Explaining LIVERPS simply",
"titleKo": "LIVERPS를 쉽게 설명하기",
"difficulty": "Intermediate", "estimatedMinutes": 35,
"taskIds": ["P1.6"],
"prerequisiteLessonIds": ["PL-M03-01"],
"associateLessonIds": ["L-D2-02"],
"summaryEn": "LIVERPS is the strength order OpenUSD uses when several composition arcs contribute opinions to the same prim: Local, Inherits, VariantSets, rElocates, References, Payloads, Specializes. Explained simply: what you author here beats what you get from classes, which beats the chosen variant, which beats what you brought in by reference or payload; specializes only supplies fallbacks. The same order is applied again inside every referenced asset.",
"keyPointsEn": [
  "Order from strongest to weakest: Local, Inherits, VariantSets, rElocates, References, Payloads, Specializes.",
  "Local means opinions authored directly at the prim's path in the current layer stack (root layer and its sublayers).",
  "Within one layer stack, sublayer order decides between local opinions; arcs are compared only after that.",
  "Inherits beat variants, so a class edit can override a variant's value; specializes is weaker than even the referenced asset.",
  "The rule is recursive: inside a referenced asset, that asset's own local opinions beat its own variants.",
  "UsdPrimCompositionQuery and Attribute.GetPropertyStack() show the arcs and the strongest-first opinion order for debugging."
],
"explanationKo": "LIVERPS는 한 프림에 여러 아크가 오피니언을 줄 때 '누가 이기는가'를 정하는 순서입니다. Local(로컬) → Inherits(상속) → VariantSets(배리언트) → rElocates(재배치) → References(레퍼런스) → Payloads(페이로드) → Specializes(특수화) 순으로 강합니다. 일부 자료는 재배치를 빼고 LIVRPS라고도 부릅니다.\n\n쉽게 설명하면 이렇습니다. ① 지금 이 장면에서 직접 쓴 값(로컬)이 가장 셉니다. ② 그다음은 클래스에서 물려받은 값(상속)으로, 여러 인스턴스에 한꺼번에 적용하는 수정입니다. ③ 그다음은 선택한 배리언트의 값입니다. ④ 재배치는 참조한 프림의 위치를 옮긴 결과입니다. ⑤ 레퍼런스와 ⑥ 페이로드로 가져온 에셋 원본 값은 그보다 약합니다. ⑦ 특수화는 '아무도 값을 주지 않을 때의 기본값' 역할이라 가장 약합니다.\n\n'로컬'은 루트 레이어만이 아니라 같은 레이어 스택(서브레이어 포함)에서 그 프림 경로에 직접 적힌 오피니언 전체를 뜻합니다. 로컬 오피니언끼리는 서브레이어 순서로 먼저 승부가 나고, 아크 사이의 비교는 그다음입니다.\n\n중요한 함정은 '재귀'입니다. 레퍼런스한 에셋 안에서도 LIVERPS가 다시 적용됩니다. 에셋 파일 안에서 프림에 직접 값을 쓰고 같은 값을 배리언트에서도 쓰면, 에셋 안의 로컬 값이 배리언트를 이깁니다. 그래서 배리언트로 바꿀 값은 배리언트 안에만 써야 합니다. 반대로 장면(루트 레이어 스택)의 클래스에 쓴 값은 참조된 에셋 내용보다 강하므로, 모든 로봇에 한 번에 적용하는 수정에 쓸 수 있습니다.\n\n디버깅할 때는 Usd.PrimCompositionQuery(prim).GetCompositionArcs()로 아크 목록을, attr.GetPropertyStack()으로 강한 순서의 오피니언 목록을, attr.GetResolveInfo().GetNode().arcType으로 이긴 오피니언이 어떤 아크에서 왔는지를 확인합니다.",
"keyTerms": [
  {"term": "LIVERPS", "ko": "LIVERPS 강도 순서", "definitionKo": "Local, Inherits, VariantSets, rElocates, References, Payloads, Specializes. 앞이 강함."},
  {"term": "Inherits", "ko": "상속", "definitionKo": "클래스 프림의 오피니언을 여러 프림에 전파하는 아크. 레퍼런스보다 강함."},
  {"term": "Specializes", "ko": "특수화", "definitionKo": "기본값을 제공하는 아크. 다른 모든 아크보다 약함."},
  {"term": "Relocates", "ko": "재배치", "definitionKo": "참조로 들어온 프림을 다른 네임스페이스 위치로 옮기는 레이어 메타데이터."},
  {"term": "UsdPrimCompositionQuery", "ko": "컴포지션 쿼리", "definitionKo": "프림의 컴포지션 아크 목록을 조회하는 API."}
],
"codeExamples": [
  {"id": "PCX-M03-02-a", "language": "python", "title": "Five arcs on one prim",
   "code": "from pxr import Usd, Sdf\n\nasset = Sdf.Layer.CreateAnonymous(\"arm.usda\")\nasset.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Arm\"\n)\ndef \"Arm\"\n{\n    float v = 1\n    float w = 1\n    float r = 1\n}\n''')\nstage = Usd.Stage.CreateInMemory()\nstage.GetRootLayer().ImportFromString('''#usda 1.0\nclass \"_cls\"\n{\n    float v = 2\n}\ndef \"P\" (\n    inherits = </_cls>\n    specializes = </_spec>\n    variants = {\n        string vs = \"a\"\n    }\n    prepend variantSets = \"vs\"\n)\n{\n    variantSet \"vs\" = {\n        \"a\" {\n            float v = 3\n            float w = 3\n        }\n    }\n}\ndef \"_spec\"\n{\n    float v = 9\n    float w = 9\n    float r = 9\n    float s = 9\n}\n''')\np = stage.GetPrimAtPath(\"/P\")\np.GetReferences().AddReference(asset.identifier)\n\nfor name in \"vwrs\":\n    print(name, p.GetAttribute(name).Get())   # v 2 (I), w 3 (V), r 1 (R), s 9 (S)\nfor arc in Usd.PrimCompositionQuery(p).GetCompositionArcs():\n    print(arc.GetArcType(), arc.GetTargetNode().path)\nprint([str(s.path) for s in p.GetAttribute(\"v\").GetPropertyStack()])\n",
   "explanationKo": "v는 상속(I)이 배리언트(V)를 이겨 2, w는 배리언트가 레퍼런스(R)를 이겨 3, r은 레퍼런스가 특수화(S)를 이겨 1, s는 특수화만 값을 주므로 9입니다. 컴포지션 쿼리는 아크를 강한 순서로 나열합니다."},
  {"id": "PCX-M03-02-b", "language": "python", "title": "LIVERPS again inside a referenced asset",
   "code": "from pxr import Usd, Sdf\n\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Robot\"\n)\ndef \"Robot\" (\n    variants = {\n        string paint = \"red\"\n    }\n    prepend variantSets = \"paint\"\n)\n{\n    token sss:paint = \"grey\"\n    variantSet \"paint\" = {\n        \"red\" {\n            token sss:paint = \"red\"\n        }\n    }\n}\n''')\nstage = Usd.Stage.CreateInMemory()\nrobot = stage.DefinePrim(\"/Cell/Robot\")\nrobot.GetReferences().AddReference(asset.identifier)\nprint(robot.GetAttribute(\"sss:paint\").Get())   # grey: the asset's local opinion beats its variant\n\nrobot.CreateAttribute(\"sss:paint\", Sdf.ValueTypeNames.Token).Set(\"blue\")\nprint(robot.GetAttribute(\"sss:paint\").Get())   # blue: local opinion in the cell's layer stack\n",
   "explanationKo": "에셋 파일 안에서 프림에 직접 쓴 grey가 같은 에셋의 배리언트 red를 이깁니다. 배리언트를 바꿔도 결과가 변하지 않는 흔한 버그의 원인입니다. 장면 레이어에 직접 쓴 blue는 레퍼런스로 들어온 모든 값보다 강합니다."}
],
"roboticsUseCaseKo": {"title": "로봇 색상 표준이 반영되지 않는 문제", "description": "셀 장면에서 모든 로봇을 안전 주황색으로 바꾸려면 각 로봇에 로컬 값을 쓰지 않고 공통 클래스(_class_Robot)에 한 번 쓰는 것이 좋습니다. 상속은 레퍼런스로 들어온 에셋 색보다 강하므로 모든 로봇에 적용되고, 특정 로봇만 다른 색이 필요하면 그 로봇에 로컬 값을 씁니다."},
"commonMistakesKo": [
  "배리언트가 로컬 값보다 강하다고 생각함",
  "에셋 안에 기본값을 직접 쓰고 같은 속성을 배리언트에서도 써서 배리언트가 무시됨",
  "특수화를 상속과 같은 강도로 생각함 (특수화는 가장 약함)",
  "서브레이어로 들어온 값을 '레퍼런스'로 분류함 (서브레이어 값은 로컬)"
],
"summaryKo": [
  "L > I > V > E > R > P > S.",
  "로컬은 같은 레이어 스택에서 그 경로에 직접 적힌 모든 오피니언입니다.",
  "LIVERPS는 참조한 에셋 안에서도 재귀적으로 다시 적용됩니다.",
  "PrimCompositionQuery·GetPropertyStack·GetResolveInfo로 확인합니다."
],
"confusingTermsKo": [
  {"terms": ["Inherits", "Specializes"], "differenceKo": "둘 다 클래스처럼 쓰지만 상속은 레퍼런스보다 강해 '일괄 수정'에, 특수화는 가장 약해 '기본값 제공'에 씁니다."},
  {"terms": ["LIVERPS", "LIVRPS"], "differenceKo": "같은 순서입니다. LIVRPS는 재배치(rElocates)를 생략한 옛 표기입니다."}
],
"examPhrasesKo": [
  {"en": "strength ordering", "ko": "강도 순서"},
  {"en": "strongest opinion wins", "ko": "가장 강한 오피니언이 이긴다"},
  {"en": "recursively applied", "ko": "(참조된 에셋 안에서) 재귀적으로 적용됨"}
],
"sourceIds": ["PSRC-LO-LIVERPS", "PSRC-LO-LIVERPS-TRACE", "PSRC-LO-INHERITS", "PSRC-LO-SPECIALIZES", "PSRC-GLOSSARY", "PSRC-API-COMPQUERY"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M03-03",
"title": "Changing the strength of an opinion",
"titleKo": "오피니언 강도 바꾸기",
"difficulty": "Advanced", "estimatedMinutes": 40,
"taskIds": ["P1.1"],
"prerequisiteLessonIds": ["PL-M01-02", "PL-M03-02"],
"associateLessonIds": ["L-D2-02", "L-D2-05"],
"summaryEn": "An opinion's strength is decided by where it is authored: which layer in the layer stack and which arc brings it in. To make an opinion stronger or weaker you move it: reorder sublayers, author it in a stronger layer or the session layer, move it from a variant or reference into a local or inherited opinion, or turn it into a specializes fallback. Edit targets and variant edit contexts decide where Usd API writes go.",
"keyPointsEn": [
  "Reordering subLayerPaths changes which local opinion wins without editing any value.",
  "The session layer is stronger than the root layer; use it for temporary, non-saved overrides.",
  "An opinion moved from a referenced asset into a class that the prim inherits becomes stronger than the asset and than its variants.",
  "An opinion moved into a specializes target becomes a fallback that any other arc can override.",
  "VariantSet.GetVariantEditContext() makes Usd writes go into the selected variant instead of the prim's local spec.",
  "Value blocks (Block()) are opinions too: a stronger block hides weaker values."
],
"explanationKo": "오피니언의 '값'이 아니라 '강도'를 바꾸고 싶을 때가 있습니다. 강도는 오피니언이 어디에 적혀 있는지(어느 레이어, 어느 아크)로 결정되므로, 강도를 바꾼다는 것은 오피니언의 위치를 옮긴다는 뜻입니다.\n\n같은 레이어 스택 안이라면 서브레이어 순서를 바꾸는 것이 가장 단순합니다. subLayerPaths에서 앞에 있는 레이어가 강하므로 목록 순서만 바꿔도 이기는 값이 달라집니다. 저장하지 않는 임시 수정은 세션 레이어(stage.GetSessionLayer())에 씁니다. 세션 레이어는 루트 레이어보다 강합니다.\n\n아크를 바꾸는 방법도 있습니다. 레퍼런스한 에셋의 값보다 강하게 만들려면 로컬에 쓰거나 상속 클래스에 씁니다. 클래스에 쓰면 그 클래스를 상속하는 모든 프림에 한 번에 적용되고, 배리언트보다도 강합니다. 반대로 '어떤 값도 없을 때만 쓰이는 기본값'으로 약하게 만들려면 특수화(specializes) 대상에 씁니다. 특수화는 레퍼런스로 들어온 에셋 값보다도 약합니다.\n\nUsd API로 쓰는 위치는 에디트 타깃이 정합니다. 기본은 루트 레이어의 프림 로컬 스펙입니다. 다른 서브레이어에 쓰려면 Usd.EditContext(stage, layer)를, 선택된 배리언트 안에 쓰려면 variantSet.GetVariantEditContext()를 사용합니다. 배리언트 편집 문맥 없이 Set()하면 값이 배리언트 밖(로컬)에 기록되어 이후 배리언트를 바꿔도 결과가 변하지 않습니다.\n\n값을 '없앤다'는 것도 강도 문제입니다. 약한 레이어의 값을 지우려면 그 레이어를 직접 편집하거나, 더 강한 레이어에 Block()으로 '값 없음' 오피니언을 씁니다. 블록은 그보다 약한 모든 값을 가립니다.",
"keyTerms": [
  {"term": "Session layer", "ko": "세션 레이어", "definitionKo": "루트 레이어보다 강한 임시 레이어. 보통 저장하지 않는 수정에 사용."},
  {"term": "Usd.EditContext", "ko": "에디트 컨텍스트", "definitionKo": "with 블록 동안 에디트 타깃을 바꾸는 도우미."},
  {"term": "GetVariantEditContext", "ko": "배리언트 편집 문맥", "definitionKo": "선택된 배리언트 안으로 쓰기를 보내는 에디트 컨텍스트."},
  {"term": "Value block", "ko": "값 블록", "definitionKo": "'값 없음'을 나타내는 오피니언. 약한 값을 가림."},
  {"term": "Fallback via specializes", "ko": "특수화 기본값", "definitionKo": "다른 아크가 값을 주지 않을 때만 쓰이는 약한 오피니언."}
],
"codeExamples": [
  {"id": "PCX-M03-03-a", "language": "python", "title": "Reorder sublayers and use the session layer",
   "code": "from pxr import Usd, Sdf\n\ndef layer(value):\n    l = Sdf.Layer.CreateAnonymous()\n    l.ImportFromString(f'#usda 1.0\\nover \"Arm\"\\n{{\\n    float speed = {value}\\n}}\\n')\n    return l\n\nlayout, anim = layer(1), layer(2)\nroot = Sdf.Layer.CreateAnonymous()\nroot.ImportFromString('#usda 1.0\\ndef \"Arm\"\\n{\\n}\\n')\nroot.subLayerPaths[:] = [layout.identifier, anim.identifier]\nstage = Usd.Stage.Open(root)\nspeed = stage.GetPrimAtPath(\"/Arm\").GetAttribute(\"speed\")\nprint(speed.Get())                                 # 1.0 (layout is first)\n\nroot.subLayerPaths[:] = [anim.identifier, layout.identifier]\nprint(speed.Get())                                 # 2.0 (order changed, no value edited)\n\nwith Usd.EditContext(stage, stage.GetSessionLayer()):\n    speed.Set(0.5)\nprint(speed.Get(), root.GetPrimAtPath(\"/Arm\").properties.get(\"speed\"))  # 0.5 None\n",
   "explanationKo": "값을 하나도 고치지 않고 서브레이어 순서만 바꿔 이기는 오피니언을 바꿉니다. 세션 레이어에 쓴 값은 루트 레이어 스택보다 강하지만 루트 레이어에는 아무것도 기록되지 않습니다."},
  {"id": "PCX-M03-03-b", "language": "python", "title": "Write into a variant, a class or a specializes fallback",
   "code": "from pxr import Usd, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nrobot = stage.DefinePrim(\"/Cell/Robot\")\nvset = robot.GetVariantSets().AddVariantSet(\"tool\")\nfor name, force in ((\"parallel\", 40.0), (\"vacuum\", 15.0)):\n    vset.AddVariant(name)\n    vset.SetVariantSelection(name)\n    with vset.GetVariantEditContext():\n        robot.CreateAttribute(\"sss:force\", Sdf.ValueTypeNames.Float).Set(force)\nvset.SetVariantSelection(\"parallel\")\nforce = robot.GetAttribute(\"sss:force\")\nprint(force.Get())                                    # 40.0 from the variant\n\ncls = stage.CreateClassPrim(\"/_class_Robot\")\nrobot.GetInherits().AddInherit(cls.GetPath())\ncls.CreateAttribute(\"sss:force\", Sdf.ValueTypeNames.Float).Set(25.0)\nprint(force.Get())                                    # 25.0: inherits beat variants\n\ndefaults = stage.DefinePrim(\"/_defaults\")\nrobot.GetSpecializes().AddSpecialize(defaults.GetPath())\ndefaults.CreateAttribute(\"sss:payloadKg\", Sdf.ValueTypeNames.Float).Set(5.0)\nprint(robot.GetAttribute(\"sss:payloadKg\").Get())      # 5.0 only because nothing else has it\n",
   "explanationKo": "GetVariantEditContext로 값이 각 배리언트 안에 기록됩니다. 같은 속성을 상속 클래스에 쓰면 배리언트보다 강해 25.0이 되고, 특수화 대상에 쓴 값은 다른 오피니언이 없을 때만 쓰이는 기본값입니다."}
],
"roboticsUseCaseKo": {"title": "현장 튜닝 값을 임시로 시험하기", "description": "현장 엔지니어가 로봇 관절 속도 제한을 시험할 때는 세션 레이어에 써서 원본 셀 파일을 건드리지 않습니다. 결과가 좋으면 그 값을 튜닝 서브레이어로 옮기고, 모든 셀에 적용할 기준값이라면 공통 클래스로 옮깁니다."},
"commonMistakesKo": [
  "배리언트 편집 문맥 없이 Set()해서 값이 배리언트 밖 로컬 스펙에 기록됨",
  "약한 서브레이어에 값을 계속 고치면서 결과가 안 바뀐다고 혼란스러워함",
  "세션 레이어의 수정이 저장된다고 생각함",
  "특수화가 '강제 적용'이라고 오해함 (실제로는 가장 약한 기본값)"
],
"summaryKo": [
  "강도를 바꾸려면 오피니언의 위치(레이어·아크)를 옮깁니다.",
  "서브레이어 순서, 세션 레이어, 에디트 타깃으로 레이어 강도를 조절합니다.",
  "상속은 일괄 강제 수정, 특수화는 약한 기본값입니다.",
  "배리언트 안에 쓰려면 GetVariantEditContext()를 씁니다."
],
"confusingTermsKo": [
  {"terms": ["session layer", "root layer"], "differenceKo": "세션 레이어는 루트 레이어보다 강하고 보통 저장하지 않는 임시 수정에 씁니다."},
  {"terms": ["Block()", "Clear()"], "differenceKo": "Block()은 '값 없음' 오피니언을 새로 쓰고, Clear()는 현재 에디트 타깃의 오피니언을 지워 약한 값이 다시 보이게 합니다."}
],
"examPhrasesKo": [
  {"en": "author the opinion in a stronger layer", "ko": "더 강한 레이어에 오피니언을 작성"},
  {"en": "variant edit context", "ko": "배리언트 편집 문맥"},
  {"en": "fallback opinion", "ko": "기본값(대체) 오피니언"}
],
"sourceIds": ["PSRC-LO-EDITTARGET", "PSRC-API-EDITTARGET", "PSRC-API-VARIANTSET", "PSRC-LO-INHERITS", "PSRC-LO-SPECIALIZES", "PSRC-LO-SUBLAYERS"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M03-04",
"title": "Layer offsets: one animation, many time offsets",
"titleKo": "레이어 오프셋: 하나의 애니메이션, 여러 시간 오프셋",
"difficulty": "Intermediate", "estimatedMinutes": 35,
"taskIds": ["P1.4"],
"prerequisiteLessonIds": ["PL-M03-01"],
"associateLessonIds": ["L-D1-06", "L-D2-04"],
"summaryEn": "A layer offset (Sdf.LayerOffset) shifts and scales the time of everything brought in by a sublayer, reference or payload. Stage time equals offset + scale x layer time, so one animation layer can drive many prims that start at different times or play at different speeds. Offsets compose through nested arcs, and differing timeCodesPerSecond between layers is compensated automatically.",
"keyPointsEn": [
  "Sdf.LayerOffset(offset, scale): stage time = offset + scale * layer time (scale first, then offset).",
  "References and payloads take a layerOffset argument; sublayers use layer.subLayerOffsets[i].",
  "Time samples are remapped: a sample at layer time 10 with offset 5 appears at stage time 15.",
  "Offsets apply to time samples only; default values are not time-dependent.",
  "Offsets of nested arcs compose (an offset inside the referenced asset is applied too).",
  "If layers declare different timeCodesPerSecond, USD adds the scale needed to keep real time consistent."
],
"explanationKo": "로봇 셀에 같은 픽앤플레이스 동작을 하는 로봇 4대가 있다고 합시다. 동작 애니메이션은 하나의 레이어에 한 번만 만들고, 각 로봇이 그 레이어를 레퍼런스하면서 시작 시간을 다르게 하고 싶습니다. 이때 쓰는 것이 레이어 오프셋(Sdf.LayerOffset)입니다.\n\n레이어 오프셋은 offset과 scale 두 값을 가집니다. 공식은 '스테이지 시간 = offset + scale × 레이어 시간'으로, 먼저 scale을 곱하고 offset을 더합니다. 예를 들어 레이어에서 0~10 프레임에 걸친 동작에 offset 5를 주면 스테이지에서는 5~15 프레임에 재생되고, scale 2를 주면 0~20 프레임에 걸쳐 두 배 느리게 재생됩니다.\n\n레퍼런스와 페이로드는 AddReference(asset, layerOffset=Sdf.LayerOffset(5))처럼 아크마다 오프셋을 지정합니다. 서브레이어는 부모 레이어의 subLayerOffsets[i]로 지정합니다. 오프셋은 타임 샘플에만 영향을 주며, 기본값(default)은 시간과 무관하므로 그대로입니다.\n\n아크가 중첩되면 오프셋도 합성됩니다. 셀이 로봇 에셋을 offset 10으로 레퍼런스하고, 로봇 에셋이 다시 동작 레이어를 offset 5로 레퍼런스하면 스테이지에서는 15만큼 밀립니다. 또 레이어마다 timeCodesPerSecond가 다르면(예: 24와 48) USD가 실제 시간이 맞도록 필요한 scale을 자동으로 더합니다.\n\n확인은 attr.GetTimeSamples()로 합니다. 이 함수는 스테이지 시간으로 변환된 샘플 시간을 돌려주므로 오프셋이 제대로 적용됐는지 바로 볼 수 있습니다.",
"keyTerms": [
  {"term": "Sdf.LayerOffset", "ko": "레이어 오프셋", "definitionKo": "아크로 가져온 레이어의 시간을 이동(offset)·확대(scale)하는 값."},
  {"term": "subLayerOffsets", "ko": "서브레이어 오프셋", "definitionKo": "서브레이어별 레이어 오프셋 목록."},
  {"term": "timeCodesPerSecond", "ko": "초당 타임코드", "definitionKo": "레이어의 타임코드와 실제 초 사이 비율. 레이어 간 차이는 자동 보정."},
  {"term": "Time sample", "ko": "타임 샘플", "definitionKo": "특정 타임코드에서의 어트리뷰트 값."}
],
"codeExamples": [
  {"id": "PCX-M03-04-a", "language": "python", "title": "Four robots, one animation layer",
   "code": "from pxr import Usd, Sdf\n\nanim = Sdf.Layer.CreateAnonymous(\"pick.usda\")\nanim.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Arm\"\n)\ndef \"Arm\"\n{\n    double angle.timeSamples = {\n        0: 0,\n        10: 100,\n    }\n}\n''')\nstage = Usd.Stage.CreateInMemory()\noffsets = [(0, 1), (5, 1), (0, 2), (10, 0.5)]\nfor i, (offset, scale) in enumerate(offsets):\n    prim = stage.DefinePrim(f\"/Cell/Robot{i}\")\n    prim.GetReferences().AddReference(anim.identifier, Sdf.LayerOffset(offset, scale))\n\nfor i in range(len(offsets)):\n    angle = stage.GetPrimAtPath(f\"/Cell/Robot{i}\").GetAttribute(\"angle\")\n    print(i, angle.GetTimeSamples(), angle.Get(10))\n# 0 [0.0, 10.0] 100.0\n# 1 [5.0, 15.0] 50.0\n# 2 [0.0, 20.0] 50.0\n# 3 [10.0, 15.0] 0.0\n",
   "explanationKo": "Robot1은 5프레임 늦게, Robot2는 두 배 느리게, Robot3은 10프레임에 시작해 두 배 빠르게 같은 동작을 재생합니다. GetTimeSamples()는 스테이지 시간으로 변환된 값을 돌려줍니다."},
  {"id": "PCX-M03-04-b", "language": "python", "title": "Sublayer offsets, nesting and timeCodesPerSecond",
   "code": "from pxr import Usd, Sdf\n\nanim = Sdf.Layer.CreateAnonymous(\"anim.usda\")\nanim.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Arm\"\n    timeCodesPerSecond = 24\n)\ndef \"Arm\"\n{\n    double angle.timeSamples = {\n        0: 0,\n        24: 90,\n    }\n}\n''')\n# sublayer with an offset\nshot = Sdf.Layer.CreateAnonymous()\nshot.subLayerPaths.append(anim.identifier)\nshot.subLayerOffsets[0] = Sdf.LayerOffset(100)\nshot_stage = Usd.Stage.Open(shot)          # keep the stage alive while using its prims\nprint(shot_stage.GetPrimAtPath(\"/Arm\").GetAttribute(\"angle\").GetTimeSamples())\n\n# nested: asset references anim with +5, cell references asset with +10\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = \"Robot\"\\n    timeCodesPerSecond = 24\\n)\\ndef \"Robot\"\\n{\\n}\\n')\nasset_stage = Usd.Stage.Open(asset)\nasset_stage.GetPrimAtPath(\"/Robot\").GetReferences().AddReference(anim.identifier, Sdf.LayerOffset(5))\ncell = Usd.Stage.CreateInMemory()\ncell.DefinePrim(\"/Cell/R\").GetReferences().AddReference(asset.identifier, Sdf.LayerOffset(10))\nprint(cell.GetPrimAtPath(\"/Cell/R\").GetAttribute(\"angle\").GetTimeSamples())\n\n# a 48 tcps stage referencing a 24 tcps layer: samples are scaled to keep real time\nfast = Usd.Stage.CreateInMemory()\nfast.SetTimeCodesPerSecond(48)\nfast.DefinePrim(\"/Arm\").GetReferences().AddReference(anim.identifier)\nprint(fast.GetPrimAtPath(\"/Arm\").GetAttribute(\"angle\").GetTimeSamples())\n",
   "explanationKo": "서브레이어 오프셋 100은 샘플을 100, 124로 옮깁니다. 중첩된 오프셋 5와 10은 합쳐져 15, 39가 됩니다. 초당 타임코드가 48인 스테이지에서 24인 레이어를 참조하면 1초 = 48 타임코드가 되도록 샘플이 0, 48로 조정됩니다."}
],
"roboticsUseCaseKo": {"title": "다수 로봇의 작업 주기 엇갈리기", "description": "같은 셀의 로봇들이 동시에 같은 동작을 하면 충돌 검사나 처리량 분석이 비현실적입니다. 동작 애니메이션 하나를 레퍼런스하면서 로봇마다 offset을 주면 작업 주기를 엇갈리게 만들 수 있고, scale로 사이클 타임이 다른 모델도 표현할 수 있습니다."},
"commonMistakesKo": [
  "offset을 먼저 더하고 scale을 곱한다고 계산함 (scale 먼저)",
  "레이어 오프셋이 기본값(default)에도 적용된다고 생각함",
  "서브레이어 오프셋을 서브레이어 쪽 레이어에 써야 한다고 생각함 (부모 레이어의 subLayerOffsets)",
  "timeCodesPerSecond가 다른 레이어를 섞을 때 수동으로 scale을 또 넣어 두 번 보정함"
],
"summaryKo": [
  "스테이지 시간 = offset + scale × 레이어 시간.",
  "레퍼런스·페이로드는 아크별 layerOffset, 서브레이어는 subLayerOffsets.",
  "오프셋은 타임 샘플에만 적용되고 중첩 아크에서는 합성됩니다.",
  "timeCodesPerSecond 차이는 자동으로 보정됩니다."
],
"confusingTermsKo": [
  {"terms": ["layer offset", "time sample"], "differenceKo": "타임 샘플은 값이 적힌 시간이고, 레이어 오프셋은 그 시간들을 아크 단위로 옮기거나 늘이는 변환입니다."},
  {"terms": ["timeCodesPerSecond", "framesPerSecond"], "differenceKo": "timeCodesPerSecond는 타임코드와 실제 초의 비율로 레이어 간 시간 보정에 쓰이고, framesPerSecond는 재생 도구를 위한 힌트입니다."}
],
"examPhrasesKo": [
  {"en": "time offset", "ko": "시간 오프셋"},
  {"en": "time scale", "ko": "시간 배율"},
  {"en": "retime", "ko": "시간 재조정"}
],
"sourceIds": ["PSRC-API-LAYEROFFSET", "PSRC-LO-TIMECODES", "PSRC-GLOSSARY", "PSRC-API-REFERENCES"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M03-05",
"title": "Why an opinion does not take effect",
"titleKo": "오피니언이 반영되지 않는 이유 진단",
"difficulty": "Advanced", "estimatedMinutes": 45,
"taskIds": ["P1.8", "P6.2"],
"prerequisiteLessonIds": ["PL-M03-02", "PL-M03-03"],
"associateLessonIds": ["L-D2-07", "L-D2-02"],
"summaryEn": "When an authored value does not show up in the composed stage, the cause is almost always one of a short list: a stronger opinion wins, the opinion is at the wrong path, its layer is not in the stage (unresolved, muted or never added), a stronger default hides weaker time samples, a value block hides it, the prim or payload is inactive or unloaded, or the write was rejected (instance proxy). Inspect before guessing: property stack, resolve info, composition arcs and composition errors.",
"keyPointsEn": [
  "Attribute.GetPropertyStack() lists contributing specs strongest first; if your spec is not first, something stronger wins.",
  "GetResolveInfo().GetSource() tells whether the value came from a default, time samples, value clips, a fallback, or nothing.",
  "A spec authored at the asset's path (/Robot/Arm) does not affect a referencing prim (/Cell/R1/Arm); paths are remapped.",
  "Muted layers and unresolved sublayers or references contribute nothing; stage.GetCompositionErrors() lists unresolved arcs.",
  "A stronger layer's default value beats a weaker layer's time samples; within the same layer, time samples are used at numeric times.",
  "Inactive prims and unloaded payloads hide everything below them; authoring to an instance proxy raises an error and writes nothing.",
  "Inside a referenced asset, local opinions beat that asset's variants (LIVERPS is recursive)."
],
"explanationKo": "'분명히 값을 썼는데 화면에 반영되지 않는다'는 시험과 실무 모두에서 가장 흔한 질문입니다. 원인은 대부분 다음 목록 안에 있으므로, 추측하기 전에 순서대로 확인합니다.\n\n① 더 강한 오피니언이 있음: attr.GetPropertyStack()을 출력해 내 스펙이 맨 앞인지 봅니다. 맨 앞이 아니면 더 강한 레이어나 아크가 이긴 것입니다. GetResolveInfo().GetNode().arcType으로 어떤 아크인지도 알 수 있습니다.\n② 경로가 다름: 레퍼런스는 경로를 재매핑합니다. 에셋 경로(/Robot/Arm)로 over를 써도 장면의 /Cell/R1/Arm에는 영향이 없습니다.\n③ 레이어가 스테이지에 없음: 서브레이어 경로 오타, 해석되지 않는 레퍼런스, 뮤트된 레이어(stage.GetMutedLayers()), 아예 추가하지 않은 레이어. stage.GetCompositionErrors()가 해석 실패를 알려 줍니다.\n④ 기본값과 타임 샘플: 강한 레이어의 default 값은 약한 레이어의 타임 샘플을 이깁니다. 같은 레이어 안에서는 숫자 시간으로 조회할 때 타임 샘플이 쓰이고, Usd.TimeCode.Default()로 조회할 때만 default가 쓰입니다. GetResolveInfo().GetSource()로 값 출처를 확인합니다.\n⑤ 값 블록: 더 강한 곳에 Block()이 있으면 값이 None입니다.\n⑥ 프림 상태: 조상이 비활성(inactive)이거나 페이로드가 언로드되었으면 하위 프림 자체가 없습니다.\n⑦ 쓰기 자체가 거부됨: 인스턴스 프록시에 쓰면 Tf.ErrorException이 발생하고 아무것도 기록되지 않습니다.\n⑧ 재귀 LIVERPS: 에셋 안의 로컬 값이 같은 에셋의 배리언트를 이깁니다.\n\n진단 순서를 도구로 만들어 두면 좋습니다. 실습 LAB05의 diagnose() 함수는 LAB01의 opinion_sources()를 재사용해 이 점검을 자동으로 수행합니다.",
"keyTerms": [
  {"term": "Property stack", "ko": "프로퍼티 스택", "definitionKo": "어트리뷰트 값에 기여하는 스펙 목록(강한 순서)."},
  {"term": "UsdResolveInfo", "ko": "값 해석 정보", "definitionKo": "값의 출처 종류(default, time samples, fallback 등)와 이긴 노드를 알려 주는 객체."},
  {"term": "Muted layer", "ko": "뮤트된 레이어", "definitionKo": "스테이지에서 일시적으로 제외된 레이어. 오피니언을 주지 않음."},
  {"term": "Instance proxy", "ko": "인스턴스 프록시", "definitionKo": "인스턴스 내부 프림의 읽기 전용 대리 객체. 쓰기 불가."},
  {"term": "Namespace remapping", "ko": "네임스페이스 재매핑", "definitionKo": "참조된 프림 경로가 참조하는 프림 경로로 바뀌는 것."}
],
"codeExamples": [
  {"id": "PCX-M03-05-a", "language": "python", "title": "Three planted problems, one checklist",
   "code": "from pxr import Usd, Sdf\n\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = \"Robot\"\\n)\\ndef \"Robot\"\\n{\\n    def \"Arm\"\\n    {\\n        float reach = 1\\n    }\\n}\\n')\ntuning = Sdf.Layer.CreateAnonymous(\"tuning.usda\")\ntuning.ImportFromString('''#usda 1.0\nover \"Robot\"\n{\n    over \"Arm\"\n    {\n        float reach = 2\n    }\n}\nover \"Cell\"\n{\n    over \"R1\"\n    {\n        over \"Arm\"\n        {\n            float reach = 3\n        }\n    }\n}\n''')\nfix = Sdf.Layer.CreateAnonymous(\"fix.usda\")\nfix.ImportFromString('#usda 1.0\\nover \"Cell\"\\n{\\n    over \"R1\"\\n    {\\n        over \"Arm\"\\n        {\\n            float reach = 4\\n        }\\n    }\\n}\\n')\n\nroot = Sdf.Layer.CreateAnonymous(\"cell.usda\")\nroot.subLayerPaths[:] = [fix.identifier, tuning.identifier]\nstage = Usd.Stage.Open(root)\nstage.DefinePrim(\"/Cell/R1\").GetReferences().AddReference(asset.identifier)\nreach = stage.GetPrimAtPath(\"/Cell/R1/Arm\").GetAttribute(\"reach\")\n\nprint(\"value:\", reach.Get())\nfor spec in reach.GetPropertyStack():\n    print(\"  \", spec.layer.identifier.split(\":\")[-1], spec.path)\n# 4 wins (fix.usda is the stronger sublayer); /Robot/Arm in tuning.usda never appears: wrong path\n\nstage.MuteLayer(fix.identifier)\nprint(\"after muting fix:\", reach.Get())   # 3 from tuning.usda\n",
   "explanationKo": "프로퍼티 스택에 fix.usda(4), tuning.usda의 /Cell/R1/Arm(3), 에셋(1)이 순서대로 나옵니다. tuning.usda의 /Robot/Arm 값 2는 장면 경로와 맞지 않아 스택에 아예 없습니다. fix.usda를 뮤트하면 다음으로 강한 3이 보입니다."},
  {"id": "PCX-M03-05-b", "language": "python", "title": "Default vs time samples, blocks and resolve info",
   "code": "from pxr import Usd, Sdf\n\nweak = Sdf.Layer.CreateAnonymous(\"anim.usda\")\nweak.ImportFromString('#usda 1.0\\ndef \"Joint\"\\n{\\n    float angle.timeSamples = {\\n        1: 30,\\n    }\\n}\\n')\nstrong = Sdf.Layer.CreateAnonymous(\"layout.usda\")\nstrong.ImportFromString('#usda 1.0\\nover \"Joint\"\\n{\\n    float angle = 0\\n}\\n')\nroot = Sdf.Layer.CreateAnonymous()\nroot.subLayerPaths[:] = [strong.identifier, weak.identifier]\nstage = Usd.Stage.Open(root)\nangle = stage.GetPrimAtPath(\"/Joint\").GetAttribute(\"angle\")\n\nprint(angle.Get(1), angle.GetResolveInfo(1).GetSource())   # 0.0 default from the stronger layer\nwith Usd.EditContext(stage, strong):\n    angle.Clear()\nprint(angle.Get(1), angle.GetResolveInfo(1).GetSource())   # 30.0 time samples now visible\nangle.Block()                                              # root layer: strongest\nprint(angle.Get(1), angle.GetResolveInfo(1).GetSource())   # None, blocked\nprint(stage.GetCompositionErrors())\n",
   "explanationKo": "강한 레이어의 default 0이 약한 레이어의 타임 샘플 30을 가립니다. 강한 레이어에서 Clear()하면 타임 샘플이 보이고, 루트 레이어에 Block()하면 모든 값이 가려집니다. GetResolveInfo().GetSource()가 출처를 알려 줍니다."}
],
"roboticsUseCaseKo": {"title": "튜닝한 관절 한계가 시뮬레이션에 반영되지 않을 때", "description": "엔지니어가 관절 한계를 튜닝 레이어에 썼는데 시뮬레이션에서 그대로라면, 먼저 프로퍼티 스택으로 더 강한 레이어가 있는지, 에셋 경로가 아니라 장면 경로에 썼는지, 튜닝 레이어가 실제로 서브레이어로 들어와 있고 뮤트되지 않았는지를 확인합니다. 인스턴싱된 로봇이라면 인스턴스 프록시에 쓰려다 거부된 것일 수 있습니다."},
"commonMistakesKo": [
  "에셋 경로로 over를 작성하고 장면 경로에 반영되기를 기대함",
  "약한 레이어에 타임 샘플을 쓰고 강한 레이어의 default가 이를 가리는 것을 모름",
  "레이어 뮤트 상태나 컴포지션 오류를 확인하지 않음",
  "인스턴스 프록시에 쓰기 실패 예외를 무시함"
],
"summaryKo": [
  "먼저 GetPropertyStack()으로 내 스펙이 맨 앞인지 봅니다.",
  "경로 재매핑, 레이어 누락·뮤트, 컴포지션 오류를 확인합니다.",
  "강한 default는 약한 타임 샘플을 이깁니다. GetResolveInfo().GetSource()로 확인합니다.",
  "비활성·언로드·인스턴스 프록시는 값이 아니라 프림 단계의 문제입니다."
],
"confusingTermsKo": [
  {"terms": ["muted layer", "inactive prim"], "differenceKo": "뮤트는 레이어 전체를 스테이지에서 빼는 것이고, 비활성은 프림 하나와 그 하위 트리를 잘라내는 오피니언입니다."},
  {"terms": ["default value", "time samples"], "differenceKo": "default는 시간과 무관한 값, 타임 샘플은 시간별 값입니다. 서로 다른 레이어라면 강한 레이어가 이깁니다."}
],
"examPhrasesKo": [
  {"en": "does not take effect", "ko": "반영되지 않는다"},
  {"en": "composed stage", "ko": "합성된 스테이지"},
  {"en": "unresolved reference", "ko": "해석되지 않은 레퍼런스"}
],
"sourceIds": ["PSRC-LO-VALUERES", "PSRC-API-ATTRIBUTE", "PSRC-LO-EDITTARGET", "PSRC-API-COMPQUERY", "PSRC-LO-LIVERPS-TRACE", "PSRC-LO-SG-REFINE"],
"labIds": ["LAB01", "LAB05"]
})
