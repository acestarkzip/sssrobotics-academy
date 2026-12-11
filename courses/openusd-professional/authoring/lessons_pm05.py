"""PM05 lesson sources: Content aggregation and instancing (PL-M05-01 .. PL-M05-04)."""

LESSONS = []

LESSONS.append({
"id": "PL-M05-01",
"title": "Choosing an instancing style by scale",
"titleKo": "규모에 따른 인스턴싱 방식 선택",
"difficulty": "Intermediate", "estimatedMinutes": 35,
"taskIds": ["P1.2", "P2.4"],
"prerequisiteLessonIds": ["PL-M03-01"],
"associateLessonIds": ["L-D4-06", "L-D3-08"],
"summaryEn": "OpenUSD offers two instancing styles. Scenegraph instancing (instanceable prims with composition arcs) shares one composed prototype among many prims that keep their own prim, transform and root-level overrides, and fits hundreds to thousands of rich assets. Point instancing (UsdGeomPointInstancer) stores instances as arrays on a single prim and fits very large numbers of simple, repeated items. Unique or heavily edited assets should not be instanced at all.",
"keyPointsEn": [
  "Scenegraph instancing: mark prims instanceable; prims with identical composition arcs share one prototype.",
  "Each scenegraph instance is still a prim: it can be selected, transformed and overridden at its root.",
  "Descendants of an instance are read-only instance proxies; per-instance edits below the root are not possible.",
  "PointInstancer: one prim with protoIndices, positions, orientations and scales arrays; instances are not prims.",
  "PointInstancer scales to very large counts but has no sparse per-instance overrides; editing one instance rewrites arrays.",
  "Prototypes are created implicitly from composition arcs; instanceable prims without arcs produce no prototypes.",
  "Styles can be nested: a PointInstancer prototype can itself be an instanceable reference."
],
"explanationKo": "인스턴싱은 반복되는 내용을 한 번만 합성·저장해 메모리와 로딩 시간을 줄이는 방법입니다. OpenUSD에는 두 가지 방식이 있고, 데이터의 규모와 편집 요구에 따라 고릅니다.\n\n씬그래프 인스턴싱은 레퍼런스 같은 컴포지션 아크가 있는 프림에 instanceable = true를 표시하는 방식입니다. 아크 구성이 같은 인스턴스들은 하나의 프로토타입을 공유합니다. 각 인스턴스는 여전히 프림이므로 선택, 이동, 루트 수준 오버라이드가 가능합니다. 대신 인스턴스 아래의 프림은 읽기 전용 '인스턴스 프록시'라 개별 수정이 안 됩니다. 수백~수천 대의 로봇, 랙, 차량처럼 계층 구조가 있는 에셋을 배치할 때 적합합니다.\n\n포인트 인스턴싱(UsdGeom.PointInstancer)은 프림 하나에 protoIndices, positions, orientations, scales 배열로 인스턴스를 저장합니다. 인스턴스는 프림이 아니므로 수만~수백만 개도 가볍게 표현됩니다. 대신 특정 인스턴스만 희소하게 수정할 수 없고, 하나를 옮기려면 배열 전체를 다시 써야 합니다. 창고의 상자, 볼트, 부품 더미, 나뭇잎처럼 단순하고 매우 많은 항목에 적합합니다.\n\n둘 다 맞지 않는 경우도 있습니다. 장면에 한두 개뿐이거나 개별 수정이 많은 에셋은 인스턴싱하지 않는 것이 낫습니다. 또 아크가 없는 프림에 instanceable만 표시하면 공유할 프로토타입이 생기지 않습니다(프로토타입은 아크에서 암묵적으로 생성).\n\n두 방식은 섞을 수 있습니다. 포인트 인스턴서의 프로토타입을 instanceable 레퍼런스로 만들면 대량 배치와 계층 공유를 함께 얻습니다.",
"keyTerms": [
  {"term": "Scenegraph instancing", "ko": "씬그래프 인스턴싱", "definitionKo": "instanceable 프림들이 같은 프로토타입을 공유하는 방식."},
  {"term": "Point instancing", "ko": "포인트 인스턴싱", "definitionKo": "PointInstancer 프림 하나의 배열로 많은 인스턴스를 표현하는 방식."},
  {"term": "Prototype", "ko": "프로토타입", "definitionKo": "인스턴스들이 공유하는 합성 결과(씬그래프) 또는 배치할 원본 프림(포인트)."},
  {"term": "instanceable", "ko": "인스턴스 가능 메타데이터", "definitionKo": "프림을 씬그래프 인스턴스로 만드는 메타데이터."}
],
"codeExamples": [
  {"id": "PCX-M05-01-a", "language": "python", "title": "Same fleet with and without scenegraph instancing",
   "code": "from pxr import Usd, Sdf\n\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Robot\"\n)\ndef Xform \"Robot\"\n{\n    def Xform \"Base\"\n    {\n        def Xform \"Arm\"\n        {\n            def Xform \"Tool\"\n            {\n            }\n        }\n    }\n}\n''')\n\ndef fleet(n, instanced):\n    stage = Usd.Stage.CreateInMemory()\n    for i in range(n):\n        r = stage.DefinePrim(f\"/Fleet/R{i:03d}\")\n        r.GetReferences().AddReference(asset.identifier)\n        r.SetInstanceable(instanced)\n    prims = len(list(stage.Traverse()))\n    with_proxies = len(list(stage.Traverse(Usd.TraverseInstanceProxies())))\n    return prims, with_proxies, len(stage.GetPrototypes())\n\nprint(\"plain     \", fleet(200, False))   # (801, 801, 0)\nprint(\"instanced \", fleet(200, True))    # (201, 801, 1)\n\nempty = Usd.Stage.CreateInMemory()\nempty.DefinePrim(\"/NoArcs\").SetInstanceable(True)\nprint(\"no arcs:\", len(empty.GetPrototypes()))\n",
   "explanationKo": "인스턴싱하지 않으면 로봇 200대의 하위 프림이 모두 개별 합성됩니다. 인스턴싱하면 일반 순회에는 인스턴스 루트만 나오고, 하위 프림은 프록시로만 보이며, 프로토타입 하나를 공유합니다. 아크가 없는 프림은 프로토타입을 만들지 않습니다."},
  {"id": "PCX-M05-01-b", "language": "python", "title": "Ten thousand bolts with one PointInstancer",
   "code": "from pxr import Usd, UsdGeom, Gf, Sdf\n\nstage = Usd.Stage.CreateInMemory()\npi = UsdGeom.PointInstancer.Define(stage, \"/Bin/Bolts\")\nshort = UsdGeom.Cylinder.Define(stage, \"/Bin/Bolts/Prototypes/M6\")\nlong = UsdGeom.Cylinder.Define(stage, \"/Bin/Bolts/Prototypes/M10\")\n# Define() authored a def for the Prototypes scope; turn it into an over\nstage.GetPrimAtPath(\"/Bin/Bolts/Prototypes\").SetSpecifier(Sdf.SpecifierOver)\npi.CreatePrototypesRel().SetTargets([short.GetPath(), long.GetPath()])\n\nn = 10000\npi.CreateProtoIndicesAttr([i % 2 for i in range(n)])\npi.CreatePositionsAttr([Gf.Vec3f(i % 100, i // 100, 0) for i in range(n)])\nprint(\"instances:\", pi.GetInstanceCount())\nprint(\"prims traversed:\", [str(p.GetPath()) for p in stage.Traverse()])\nprint(\"transforms:\", len(pi.ComputeInstanceTransformsAtTime(Usd.TimeCode.Default(), Usd.TimeCode.Default())))\n",
   "explanationKo": "볼트 1만 개가 프림 하나의 배열로 표현됩니다. 프로토타입은 over 스코프 아래에 두어 기본 순회와 렌더링 대상에서 빠지므로, 순회에는 /Bin과 /Bin/Bolts만 나옵니다."}
],
"roboticsUseCaseKo": {"title": "물류 센터 디지털 트윈", "description": "AMR 300대와 로봇 팔 80대는 씬그래프 인스턴싱으로 배치해 각각 선택·이동·상태 표시가 가능하게 하고, 선반 위 상자 20만 개는 PointInstancer로 표현합니다. 시운전 중인 시제품 로봇 한 대는 인스턴싱하지 않고 자유롭게 수정합니다."},
"commonMistakesKo": [
  "아크 없는 프림에 instanceable만 표시하고 공유를 기대함",
  "인스턴스 하위 프림을 개별 수정할 수 있다고 생각함",
  "수십만 개의 단순 항목을 프림으로 각각 만듦",
  "PointInstancer의 개별 인스턴스를 희소하게 오버라이드하려 함"
],
"summaryKo": [
  "계층이 있는 에셋 수백~수천 개 → 씬그래프 인스턴싱.",
  "단순 항목 수만 개 이상 → PointInstancer.",
  "개별 수정이 많은 소수 에셋 → 인스턴싱하지 않음.",
  "프로토타입은 컴포지션 아크에서 암묵적으로 생성됩니다."
],
"confusingTermsKo": [
  {"terms": ["instance (scenegraph)", "instance (point)"], "differenceKo": "씬그래프 인스턴스는 프림이고, 포인트 인스턴스는 배열의 한 항목(인덱스)입니다."},
  {"terms": ["prototype", "prototypes relationship"], "differenceKo": "씬그래프 프로토타입은 USD가 자동 생성하는 공유 합성 결과이고, PointInstancer의 prototypes는 작성자가 지정하는 원본 프림 목록입니다."}
],
"examPhrasesKo": [
  {"en": "instanceable", "ko": "인스턴스 가능(메타데이터)"},
  {"en": "at scale", "ko": "대규모에서"},
  {"en": "deduplication", "ko": "중복 제거"}
],
"sourceIds": ["PSRC-LO-INSTANCING", "PSRC-LO-SG-INSTANCING", "PSRC-LO-PI-INTRO", "PSRC-API-POINTINSTANCER", "PSRC-LO-INSTANCING-FAQ"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M05-02",
"title": "Scenegraph instances and instance proxies",
"titleKo": "씬그래프 인스턴스와 인스턴스 프록시",
"difficulty": "Advanced", "estimatedMinutes": 40,
"taskIds": ["P2.2", "P2.4"],
"prerequisiteLessonIds": ["PL-M05-01"],
"associateLessonIds": ["L-D4-06"],
"summaryEn": "An instance's descendants are instance proxies: readable at their normal paths but not editable, because their data comes from a shared prototype. To change the color of one instanced mesh without de-instancing, author on the instanceable root, which is editable, using an inherited constant primvar such as displayColor, and make sure the asset does not author the same primvar lower down. Prototypes themselves are runtime objects and cannot be edited either.",
"keyPointsEn": [
  "prim.IsInstance() is true on the instanceable root; prim.IsInstanceProxy() is true on its descendants.",
  "Authoring to an instance proxy raises an error ('authoring to an instance proxy is not allowed'); nothing is written.",
  "The instanceable prim itself is editable: transforms, visibility, primvars, material bindings and variant selections.",
  "Constant primvars authored on an ancestor are inherited by descendant gprims unless a descendant authors the same primvar.",
  "A per-instance displayColor on the instance root keeps the prototype shared; changing composition arcs does not.",
  "Default traversal stops at instances; use Usd.TraverseInstanceProxies() to walk proxies, and GetPrimInPrototype() to map back.",
  "stage.GetPrototypes() lists prototypes; they live under /__Prototype_N and are not editable."
],
"explanationKo": "인스턴스 아래 프림은 '인스턴스 프록시'입니다. 경로(/World/R0/Body)로 읽을 수는 있지만 실제 데이터는 공유 프로토타입에서 오므로 쓸 수 없습니다. 프록시에 Set()하면 'authoring to an instance proxy is not allowed' 오류(Python에서는 Tf.ErrorException)가 나고 아무것도 기록되지 않습니다. 프로토타입(/__Prototype_N) 자체도 런타임 객체라 편집할 수 없습니다.\n\n편집 가능한 곳은 instanceable 루트 프림입니다. 여기에는 변환, visibility, primvar, 머티리얼 바인딩, 배리언트 선택을 쓸 수 있습니다. 시험 과제 '인스턴스 상태를 바꾸지 않고 instanceProxy 메시의 색 바꾸기'의 정석은 인스턴스 루트에 constant 보간의 primvars:displayColor를 쓰는 것입니다. constant primvar는 조상에서 자손 지오메트리로 상속되므로 프록시 메시가 그 색을 사용하고, 프로토타입은 계속 공유됩니다.\n\n단, 자손 메시가 같은 primvar를 직접 가지고 있으면 그 값이 우선합니다. 그래서 에셋 쪽에서 색을 메시에 박아 두지 말고 루트로 끌어올려(lofting) 두거나 아예 비워 두는 것이 인스턴싱 친화적인 에셋 설계입니다. 반대로 인스턴스 루트에 레퍼런스를 추가하거나 다른 배리언트를 선택하면 아크가 달라져 새 프로토타입이 생깁니다.\n\n조회 도구도 알아야 합니다. 기본 Traverse()는 인스턴스에서 멈추므로, 프록시까지 보려면 stage.Traverse(Usd.TraverseInstanceProxies())를 씁니다. 프록시가 어떤 프로토타입 프림에 대응하는지는 GetPrimInPrototype(), 인스턴스의 프로토타입은 GetPrototype()으로 확인합니다.",
"keyTerms": [
  {"term": "Instance proxy", "ko": "인스턴스 프록시", "definitionKo": "인스턴스 하위 프림을 경로로 읽게 해 주는 읽기 전용 대리 프림."},
  {"term": "Instanceable prim", "ko": "인스턴스 루트", "definitionKo": "instanceable=true인 프림. 루트 자체는 편집 가능."},
  {"term": "Primvar inheritance", "ko": "primvar 상속", "definitionKo": "조상의 constant primvar가 자손 지오메트리에 적용되는 규칙."},
  {"term": "TraverseInstanceProxies", "ko": "인스턴스 프록시 순회", "definitionKo": "인스턴스 하위 프록시까지 순회하도록 하는 predicate 래퍼."},
  {"term": "Lofting", "ko": "끌어올리기", "definitionKo": "자손에 있던 값을 인스턴스 루트처럼 편집 가능한 위치로 올려 두는 에셋 설계."}
],
"codeExamples": [
  {"id": "PCX-M05-02-a", "language": "python", "title": "Proxies are read-only, the root is not",
   "code": "from pxr import Usd, Sdf, Tf\n\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = \"Robot\"\\n)\\ndef Xform \"Robot\"\\n{\\n    def Mesh \"Body\"\\n    {\\n        float sss:massKg = 12\\n    }\\n}\\n')\nstage = Usd.Stage.CreateInMemory()\nfor i in range(3):\n    r = stage.DefinePrim(f\"/World/R{i}\")\n    r.GetReferences().AddReference(asset.identifier)\n    r.SetInstanceable(True)\n\nroot = stage.GetPrimAtPath(\"/World/R0\")\nbody = stage.GetPrimAtPath(\"/World/R0/Body\")\nprint(root.IsInstance(), body.IsInstanceProxy(), body.GetPrimInPrototype().GetPath())\ntry:\n    body.GetAttribute(\"sss:massKg\").Set(9.0)\nexcept Tf.ErrorException as e:\n    print(\"rejected:\", \"instance proxy is not allowed\" in str(e))\n\nroot.CreateAttribute(\"sss:fleetId\", Sdf.ValueTypeNames.Int).Set(7)   # root is editable\nprint(root.GetAttribute(\"sss:fleetId\").Get(), len(stage.GetPrototypes()), root.IsInstance())\nprint([str(p.GetPath()) for p in stage.Traverse()])\n",
   "explanationKo": "프록시의 질량을 바꾸려 하면 거부되고, 인스턴스 루트에 쓰는 것은 허용되며 인스턴싱도 유지됩니다. 기본 순회는 인스턴스 루트에서 멈춥니다."},
  {"id": "PCX-M05-02-b", "language": "python", "title": "Recolor one instanced robot without de-instancing",
   "code": "from pxr import Usd, Sdf, UsdGeom\n\ndef make_asset(color_on_mesh):\n    layer = Sdf.Layer.CreateAnonymous(\"robot.usda\")\n    mesh_color = \"\\n        color3f[] primvars:displayColor = [(0.5, 0.5, 0.5)]\" if color_on_mesh else \"\"\n    layer.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = \"Robot\"\\n)\\ndef Xform \"Robot\"\\n{\\n'\n                           '    def Mesh \"Body\"\\n    {' + mesh_color + '\\n    }\\n}\\n')\n    return layer\n\nfor color_on_mesh in (False, True):\n    asset = make_asset(color_on_mesh)\n    stage = Usd.Stage.CreateInMemory()\n    for i in range(2):\n        r = stage.DefinePrim(f\"/World/R{i}\")\n        r.GetReferences().AddReference(asset.identifier)\n        r.SetInstanceable(True)\n    r0 = stage.GetPrimAtPath(\"/World/R0\")\n    UsdGeom.PrimvarsAPI(r0).CreatePrimvar(\"displayColor\", Sdf.ValueTypeNames.Color3fArray,\n                                          UsdGeom.Tokens.constant).Set([(1, 0, 0)])\n    body = stage.GetPrimAtPath(\"/World/R0/Body\")\n    seen = UsdGeom.PrimvarsAPI(body).FindPrimvarWithInheritance(\"displayColor\").Get()\n    print(\"color on mesh\" if color_on_mesh else \"no mesh color\", list(seen),\n          \"prototypes:\", len(stage.GetPrototypes()), \"still instance:\", r0.IsInstance())\n",
   "explanationKo": "에셋 메시에 색이 없으면 인스턴스 루트의 constant primvar가 상속되어 R0만 빨간색이 되고 프로토타입은 1개로 유지됩니다. 메시가 자기 displayColor를 가지면 그 값이 우선해 루트 색이 보이지 않습니다. 인스턴싱 친화적 에셋은 색을 루트로 끌어올려 둡니다."}
],
"roboticsUseCaseKo": {"title": "고장 로봇 강조 표시", "description": "운영 대시보드에서 오류 상태인 로봇만 빨간색으로 표시할 때, 로봇 인스턴스 루트에 displayColor primvar를 쓰면 인스턴싱을 유지한 채 색이 바뀝니다. 이를 위해 로봇 에셋은 메시 단위 displayColor를 갖지 않도록 가이드라인에 규정합니다."},
"commonMistakesKo": [
  "프록시 경로로 Set()을 호출하고 예외를 무시함",
  "색을 바꾸려고 인스턴스를 해제(de-instance)함",
  "에셋 메시에 displayColor를 직접 작성해 루트 primvar가 무시됨",
  "프로토타입(/__Prototype_N)에 over를 작성함"
],
"summaryKo": [
  "인스턴스 루트는 편집 가능, 하위 프록시와 프로토타입은 편집 불가.",
  "인스턴스별 색은 루트의 constant displayColor primvar로.",
  "자손이 같은 primvar를 가지면 상속값보다 우선합니다.",
  "프록시 순회는 Usd.TraverseInstanceProxies()."
],
"confusingTermsKo": [
  {"terms": ["IsInstance()", "IsInstanceProxy()"], "differenceKo": "IsInstance()는 instanceable 루트에서, IsInstanceProxy()는 그 하위 프록시 프림에서 참입니다."},
  {"terms": ["de-instance", "refine"], "differenceKo": "디인스턴싱은 instanceable을 꺼 공유를 포기하는 것이고, 리파인은 루트 오버라이드·primvar·클래스 등으로 공유를 유지하며 차이를 주는 것입니다."}
],
"examPhrasesKo": [
  {"en": "instance proxy", "ko": "인스턴스 프록시"},
  {"en": "without changing its instancing status", "ko": "인스턴싱 상태를 바꾸지 않고"},
  {"en": "inherited primvar", "ko": "상속된 primvar"}
],
"sourceIds": ["PSRC-LO-SG-INSTANCING", "PSRC-LO-SG-REFINE", "PSRC-LO-SG-HIER", "PSRC-API-PRIMVARSAPI", "PSRC-UG-PRIMVARS", "PSRC-API-PRIM"],
"labIds": ["LAB04", "LAB05"]
})

LESSONS.append({
"id": "PL-M05-03",
"title": "Removing properties from instanced components in an assembly",
"titleKo": "어셈블리의 인스턴스 컴포넌트에서 프로퍼티 제거",
"difficulty": "Advanced", "estimatedMinutes": 35,
"taskIds": ["P1.10", "P2.5"],
"prerequisiteLessonIds": ["PL-M05-02", "PL-M03-03"],
"associateLessonIds": ["L-D4-06", "L-D2-05"],
"summaryEn": "In a composed stage you cannot delete a property that a weaker layer defines; you can only author a stronger opinion that blocks its value. For instanced components the block must be authored somewhere that is not an instance proxy: on the instance root itself, on a class the components inherit (broadcast to every instance, sharing kept), in a variant the instances select (one prototype per selection), in the component asset, or on a de-instanced copy. RemoveProperty only removes the spec in the current edit target.",
"keyPointsEn": [
  "Attribute.Block() authors a value block: the attribute still exists but Get() returns None and HasAuthoredValue() is False.",
  "Prim.RemoveProperty(name) removes the property spec from the current edit target only; weaker opinions remain visible.",
  "Properties on the instance root can be blocked directly in the assembly.",
  "A class authored in the assembly and inherited by the component reaches every instance's prototype: blocks there keep instancing.",
  "A variant that blocks the property works only if the asset authors that property inside variants, not locally.",
  "De-instancing one component (SetInstanceable(False)) allows a local block on its descendants at the cost of sharing.",
  "Fixing the component asset itself is the right choice when no instance should have the property."
],
"explanationKo": "시험 과제 '어셈블리 스테이지에서 인스턴스 컴포넌트 프림의 프로퍼티 제거'는 두 가지를 이해해야 풉니다. 첫째, 합성된 스테이지에서 약한 레이어가 정의한 프로퍼티를 '삭제'할 수는 없고 더 강한 '값 블록'만 쓸 수 있습니다. 둘째, 인스턴스 하위 프록시에는 쓸 수 없으므로 블록을 어디에 쓸지 골라야 합니다.\n\n블록과 삭제의 차이: attr.Block()은 값 블록 오피니언을 작성합니다. 어트리뷰트는 여전히 존재하지만 Get()은 None, HasAuthoredValue()는 False가 됩니다. prim.RemoveProperty(name)는 현재 에디트 타깃 레이어의 스펙만 지웁니다. 약한 레이어에 원래 값이 있으면 그 값이 다시 보입니다.\n\n인스턴스 컴포넌트에서 쓸 수 있는 선택지는 다섯 가지입니다. ① 프로퍼티가 인스턴스 루트에 있으면 어셈블리에서 루트에 직접 블록합니다. ② 컴포넌트가 상속하는 클래스(예: _class_Robot)를 어셈블리 레이어에 작성하고 그 안의 over에 블록하면, 상속 경로가 어셈블리의 루트 레이어 스택에서 해석되므로 모든 인스턴스의 프로토타입에 반영되고 공유도 유지됩니다(브로드캐스트 리파인). ③ 컴포넌트 에셋에 '정리용' 배리언트가 있으면 인스턴스 루트에서 그 배리언트를 선택합니다. 선택이 다르면 프로토타입이 하나 더 생기고, 에셋이 그 프로퍼티를 배리언트 밖에 직접 쓰고 있으면 배리언트 블록이 이기지 못합니다. ④ 특정 인스턴스만 다르게 해야 하면 그 인스턴스를 디인스턴싱하고 하위에 블록합니다. 공유를 잃습니다. ⑤ 어떤 인스턴스에도 필요 없는 프로퍼티라면 컴포넌트 에셋 자체를 고치는 것이 옳습니다.",
"keyTerms": [
  {"term": "Value block", "ko": "값 블록", "definitionKo": "값을 None으로 만드는 오피니언. 프로퍼티 자체는 남음."},
  {"term": "RemoveProperty", "ko": "프로퍼티 스펙 제거", "definitionKo": "현재 에디트 타깃 레이어의 프로퍼티 스펙만 삭제."},
  {"term": "Broadcast refinement", "ko": "브로드캐스트 리파인", "definitionKo": "상속 클래스에 쓴 수정이 모든 인스턴스에 퍼지는 방식."},
  {"term": "Assembly", "ko": "어셈블리", "definitionKo": "여러 컴포넌트를 모은 상위 모델(kind=assembly)."},
  {"term": "De-instancing", "ko": "디인스턴싱", "definitionKo": "instanceable을 꺼 개별 편집을 허용하는 것. 공유를 잃음."}
],
"codeExamples": [
  {"id": "PCX-M05-03-a", "language": "python", "title": "Block a property for every instance through a class",
   "code": "from pxr import Usd, Sdf\n\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Robot\"\n)\ndef Xform \"Robot\" (\n    inherits = </_class_Robot>\n    kind = \"component\"\n)\n{\n    def Mesh \"Body\"\n    {\n        float sss:legacyTag = 1\n    }\n}\nclass \"_class_Robot\"\n{\n}\n''')\nstage = Usd.Stage.CreateInMemory()       # the assembly\nfor i in range(3):\n    r = stage.DefinePrim(f\"/Cell/R{i}\")\n    r.GetReferences().AddReference(asset.identifier)\n    r.SetInstanceable(True)\n\nstage.CreateClassPrim(\"/_class_Robot\")\nover = stage.OverridePrim(\"/_class_Robot/Body\")\nover.CreateAttribute(\"sss:legacyTag\", Sdf.ValueTypeNames.Float).Block()\n\nfor i in range(3):\n    tag = stage.GetPrimAtPath(f\"/Cell/R{i}/Body\").GetAttribute(\"sss:legacyTag\")\n    print(i, tag.Get(), tag.HasAuthoredValue())\nprint(\"prototypes:\", len(stage.GetPrototypes()),\n      \"instances:\", all(stage.GetPrimAtPath(f\"/Cell/R{i}\").IsInstance() for i in range(3)))\n",
   "explanationKo": "어셈블리 레이어에 _class_Robot을 만들고 그 안의 Body에 블록을 쓰면, 모든 인스턴스에서 sss:legacyTag가 None이 되고 프로토타입은 하나로 유지됩니다. 컴포넌트가 상속 아크를 미리 갖고 있어야 쓸 수 있는 방법입니다."},
  {"id": "PCX-M05-03-b", "language": "python", "title": "Block vs RemoveProperty, and de-instancing one component",
   "code": "from pxr import Usd, Sdf\n\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('#usda 1.0\\n(\\n    defaultPrim = \"Robot\"\\n)\\ndef Xform \"Robot\"\\n{\\n    def Mesh \"Body\"\\n    {\\n        float sss:legacyTag = 1\\n    }\\n}\\n')\nstage = Usd.Stage.CreateInMemory()\nfor i in range(2):\n    r = stage.DefinePrim(f\"/Cell/R{i}\")\n    r.GetReferences().AddReference(asset.identifier)\n    r.SetInstanceable(True)\n\nstage.GetPrimAtPath(\"/Cell/R1\").SetInstanceable(False)      # give up sharing for R1 only\nbody = stage.GetPrimAtPath(\"/Cell/R1/Body\")\ntag = body.GetAttribute(\"sss:legacyTag\")\ntag.Block()\nprint(\"blocked:\", tag.Get(), body.HasAttribute(\"sss:legacyTag\"))\n\nbody.RemoveProperty(\"sss:legacyTag\")                         # removes only our block spec\nprint(\"after RemoveProperty:\", tag.Get())\nprint(\"R0 still instanced:\", stage.GetPrimAtPath(\"/Cell/R0\").IsInstance(),\n      \"R1:\", stage.GetPrimAtPath(\"/Cell/R1\").IsInstance())\n",
   "explanationKo": "R1만 디인스턴싱해 하위 프림에 블록을 쓸 수 있습니다. 블록 후에도 어트리뷰트는 존재하고 값만 None입니다. RemoveProperty는 루트 레이어의 블록 스펙만 지우므로 에셋의 값 1.0이 다시 보입니다."}
],
"roboticsUseCaseKo": {"title": "협력사 전달 전 사내 태그 제거", "description": "공장 어셈블리의 로봇 80대가 모두 인스턴스이고, 각 로봇 메시에 사내 추적용 sss:legacyTag가 남아 있습니다. 로봇 에셋이 _class_Robot을 상속하도록 설계되어 있으므로 어셈블리 레이어의 클래스에 블록 한 번으로 80대 모두에서 값을 없애고 인스턴싱을 유지합니다."},
"commonMistakesKo": [
  "RemoveProperty가 약한 레이어의 정의까지 지운다고 생각함",
  "프록시에 Block()을 호출함 (쓰기 불가)",
  "색 하나를 바꾸려고 모든 인스턴스를 디인스턴싱함",
  "에셋이 로컬로 쓴 값을 배리언트 블록으로 덮으려 함"
],
"summaryKo": [
  "합성 결과에서 '삭제'는 없고 더 강한 블록만 있습니다.",
  "루트 프로퍼티는 직접, 하위 프로퍼티는 클래스·배리언트·에셋 수정·디인스턴싱으로.",
  "클래스 블록은 공유 유지, 배리언트는 선택별 프로토타입, 디인스턴싱은 공유 상실.",
  "RemoveProperty는 현재 에디트 타깃의 스펙만 지웁니다."
],
"confusingTermsKo": [
  {"terms": ["Block()", "RemoveProperty()"], "differenceKo": "Block()은 '값 없음' 오피니언을 추가하고, RemoveProperty()는 에디트 타깃 레이어의 스펙을 지웁니다."},
  {"terms": ["component", "assembly"], "differenceKo": "component는 재사용 단위 에셋(로봇 한 대), assembly는 여러 컴포넌트를 모은 상위 모델(셀, 공장)입니다."}
],
"examPhrasesKo": [
  {"en": "remove properties", "ko": "프로퍼티 제거(실제로는 값 블록)"},
  {"en": "instanced component prims", "ko": "인스턴스화된 컴포넌트 프림"},
  {"en": "assembly stage", "ko": "어셈블리 스테이지"}
],
"sourceIds": ["PSRC-LO-SG-REFINE", "PSRC-LO-SG-BROADCAST", "PSRC-LO-SG-DEINSTANCE", "PSRC-LO-SG-VARIANT", "PSRC-API-ATTRIBUTE", "PSRC-LO-KINDS"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M05-04",
"title": "PointInstancer: adding prototypes and hiding instances",
"titleKo": "PointInstancer: 프로토타입 추가와 인스턴스 숨기기",
"difficulty": "Intermediate", "estimatedMinutes": 35,
"taskIds": ["P2.1", "P2.3"],
"prerequisiteLessonIds": ["PL-M05-01"],
"associateLessonIds": ["L-D4-06"],
"summaryEn": "A PointInstancer's prototypes relationship lists prototype prims; protoIndices picks a prototype per instance by position in that list. Adding a prototype means defining it (usually under an over Scope beneath the instancer), appending its path to prototypes, and pointing protoIndices at the new index. To hide instances, use invisibleIds (an attribute that can be time-sampled) for visibility that changes over time, or inactiveIds (list-edited metadata, via DeactivateId) to prune instances entirely.",
"keyPointsEn": [
  "protoIndices[i] is an index into the ordered prototypes targets; appending a target keeps existing indices valid.",
  "Prototypes are usually defined under an 'over' Scope below the instancer so default traversals and renderers skip them.",
  "InvisId/InvisIds author the invisibleIds attribute, which can be time-sampled (animate instances on and off).",
  "DeactivateId/DeactivateIds author the inactiveIds metadata, an int64 list-op; it is not time-varying.",
  "Once the ids attribute is authored, all of these calls refer to ids, not array indices.",
  "ComputeMaskAtTime returns the per-instance mask (False for inactive or invisible ids, an empty array when nothing is masked); ComputeInstanceTransformsAtTime applies it unless IgnoreMask is passed.",
  "Instances cannot be overridden sparsely; changing one position rewrites the whole positions array."
],
"explanationKo": "PointInstancer는 prototypes 관계(relationship)에 프로토타입 프림 목록을 갖고, protoIndices 배열이 인스턴스마다 '목록의 몇 번째 프로토타입인지'를 가리킵니다. 그래서 프로토타입을 추가할 때는 ① 새 프로토타입 프림을 정의하고(보통 인스턴서 아래 over 스코프), ② prototypes 관계 끝에 경로를 추가하고, ③ 새 프로토타입을 쓸 인스턴스의 protoIndices를 새 인덱스로 바꿉니다. 끝에 추가하면 기존 인덱스가 그대로 유효합니다. 중간에 끼워 넣으면 뒤쪽 인덱스가 모두 밀려 엉뚱한 프로토타입이 배치됩니다.\n\n프로토타입을 over 스코프 아래에 두는 이유는 기본 순회와 렌더러가 프로토타입 원본을 장면의 일반 지오메트리로 그리지 않게 하기 위해서입니다.\n\n인스턴스를 숨기는 방법은 두 가지입니다. invisibleIds는 어트리뷰트라 타임 샘플을 가질 수 있어 '시간에 따라 켜고 끄기'에 씁니다(InvisId, VisId, InvisIds, VisAllIds). inactiveIds는 int64 list-op 메타데이터로, 인스턴스를 완전히 잘라냅니다(DeactivateId, ActivateId, ActivateAllIds). 시간에 따라 바뀌지 않으며 list-edit이므로 다른 레이어에서 희소하게 추가·제거할 수 있습니다.\n\n주의: ids 어트리뷰트가 작성되어 있으면 이 함수들의 인자는 배열 인덱스가 아니라 id 값입니다. ids가 [10, 11, 12]인데 InvisId(1)을 호출하면 아무 인스턴스도 숨겨지지 않습니다.\n\n결과 확인은 ComputeMaskAtTime(time)으로 합니다. 비활성·비가시 인스턴스는 False이고, 숨긴 인스턴스가 하나도 없으면 빈 배열을 돌려줍니다(모두 표시라는 뜻). ComputeInstanceTransformsAtTime은 기본적으로 마스크를 적용해 숨긴 인스턴스를 빼고, applyMask=UsdGeom.PointInstancer.IgnoreMask를 주면 모두 계산합니다.",
"keyTerms": [
  {"term": "prototypes", "ko": "프로토타입 관계", "definitionKo": "PointInstancer가 배치할 원본 프림 목록(순서 있음)."},
  {"term": "protoIndices", "ko": "프로토타입 인덱스", "definitionKo": "인스턴스마다 prototypes 목록의 인덱스를 지정하는 배열."},
  {"term": "invisibleIds", "ko": "비가시 id", "definitionKo": "숨길 인스턴스 id 목록 어트리뷰트. 타임 샘플 가능."},
  {"term": "inactiveIds", "ko": "비활성 id", "definitionKo": "잘라낼 인스턴스 id 목록 메타데이터(int64 list-op)."},
  {"term": "ids", "ko": "인스턴스 id", "definitionKo": "인스턴스의 고유 id 배열. 작성 시 숨기기 API가 id 기준으로 동작."}
],
"codeExamples": [
  {"id": "PCX-M05-04-a", "language": "python", "title": "Add a prototype without breaking existing indices",
   "code": "from pxr import Usd, UsdGeom, Sdf\n\nstage = Usd.Stage.CreateInMemory()\npi = UsdGeom.PointInstancer.Define(stage, \"/Warehouse/Boxes\")\nrel = pi.CreatePrototypesRel()\nfor name in (\"Small\", \"Large\"):\n    rel.AddTarget(UsdGeom.Cube.Define(stage, f\"/Warehouse/Boxes/Prototypes/{name}\").GetPath())\npi.CreateProtoIndicesAttr([0, 1, 0, 1, 0])\npi.CreatePositionsAttr([(i, 0, 0) for i in range(5)])\n\n# add a third prototype at the END and use it for instance 4\nball = UsdGeom.Sphere.Define(stage, \"/Warehouse/Boxes/Prototypes/Ball\")\nrel.AddTarget(ball.GetPath())\nnew_index = len(rel.GetTargets()) - 1\nindices = list(pi.GetProtoIndicesAttr().Get())\nindices[4] = new_index\npi.GetProtoIndicesAttr().Set(indices)\n\n# Define() turns undefined (over) ancestors into def; mark the scope as over once all prototypes exist\nstage.GetPrimAtPath(\"/Warehouse/Boxes/Prototypes\").SetSpecifier(Sdf.SpecifierOver)\nnames = [t.name for t in rel.GetTargets()]\nprint([names[i] for i in pi.GetProtoIndicesAttr().Get()])\nprint([str(p.GetPath()) for p in stage.Traverse()])\n",
   "explanationKo": "새 프로토타입을 목록 끝에 추가하면 기존 인덱스 0, 1은 그대로 Small, Large를 가리킵니다. 인스턴스 4만 새 인덱스 2(Ball)로 바꿨습니다. over 스코프 아래 프로토타입은 기본 순회에 나오지 않습니다."},
  {"id": "PCX-M05-04-b", "language": "python", "title": "invisibleIds vs inactiveIds, and the ids pitfall",
   "code": "from pxr import Usd, UsdGeom\n\nstage = Usd.Stage.CreateInMemory()\npi = UsdGeom.PointInstancer.Define(stage, \"/Bin\")\nproto = UsdGeom.Cube.Define(stage, \"/Bin/Prototypes/Box\")\npi.CreatePrototypesRel().AddTarget(proto.GetPath())\npi.CreateProtoIndicesAttr([0] * 5)\npi.CreatePositionsAttr([(i, 0, 0) for i in range(5)])\n\npi.InvisId(3, 10)                      # hidden from time 10 (time-sampled attribute)\npi.DeactivateId(1)                     # pruned at all times (metadata)\nprint(pi.GetInvisibleIdsAttr().GetTimeSamples(), pi.GetPrim().GetMetadata(\"inactiveIds\"))\nprint(list(pi.ComputeMaskAtTime(10)))\nall_xf = pi.ComputeInstanceTransformsAtTime(10, 10, applyMask=UsdGeom.PointInstancer.IgnoreMask)\nprint(len(pi.ComputeInstanceTransformsAtTime(10, 10)), len(all_xf))\n\npi.ActivateAllIds()\npi.CreateIdsAttr([100, 101, 102, 103, 104])   # now the API speaks ids, not indices\npi.DeactivateId(2)                             # no instance has id 2\nprint(list(pi.ComputeMaskAtTime(0)))            # [] means nothing is masked\npi.DeactivateId(102)\nprint(list(pi.ComputeMaskAtTime(0)))\n",
   "explanationKo": "InvisId(3, 10)은 invisibleIds를 시간 10의 타임 샘플로 작성하고, DeactivateId(1)은 inactiveIds 메타데이터를 작성합니다. 마스크와 변환 계산이 이를 반영합니다. ids를 작성한 뒤에는 DeactivateId(2)가 아무것도 숨기지 않아 빈 마스크(모두 표시)가 나오고, id 102를 지정해야 세 번째 인스턴스가 비활성화됩니다."}
],
"roboticsUseCaseKo": {"title": "창고 재고 시각화", "description": "선반의 상자 20만 개를 PointInstancer로 표현합니다. 출고된 상자는 시뮬레이션 시간에 맞춰 invisibleIds로 숨기고, 재고 목록에서 영구 삭제된 상자는 inactiveIds로 잘라냅니다. 새 포장 규격이 생기면 프로토타입을 목록 끝에 추가해 기존 배치를 깨지 않습니다."},
"commonMistakesKo": [
  "프로토타입을 목록 중간에 끼워 넣어 기존 인덱스가 밀림",
  "시간에 따라 켜고 끄는 데 inactiveIds를 사용함 (시간 변화 불가)",
  "ids를 작성한 뒤에도 배열 인덱스로 InvisId를 호출함",
  "프로토타입을 일반 def 프림으로 두어 원본까지 렌더링됨",
  "over 스코프를 먼저 만든 뒤 Define()으로 프로토타입을 추가해 스코프가 다시 def가 됨 (Define은 정의되지 않은 조상, 즉 over 조상도 def로 바꿈)"
],
"summaryKo": [
  "프로토타입 추가 = 정의 → prototypes 끝에 추가 → protoIndices 갱신.",
  "시간에 따라 숨기기 = invisibleIds, 완전히 제거 = inactiveIds.",
  "ids가 있으면 API는 id 기준입니다.",
  "ComputeMaskAtTime으로 확인, IgnoreMask로 숨긴 인스턴스까지 계산."
],
"confusingTermsKo": [
  {"terms": ["invisibleIds", "inactiveIds"], "differenceKo": "invisibleIds는 시간별로 바꿀 수 있는 어트리뷰트(가시성), inactiveIds는 시간 변화가 없는 list-op 메타데이터(제거)입니다."},
  {"terms": ["instance index", "instance id"], "differenceKo": "인덱스는 배열 위치, id는 ids 어트리뷰트에 적힌 고유 번호입니다. ids가 있으면 숨기기 API는 id를 씁니다."}
],
"examPhrasesKo": [
  {"en": "hide instances efficiently", "ko": "인스턴스를 효율적으로 숨기기"},
  {"en": "add a new prototype", "ko": "새 프로토타입 추가"},
  {"en": "mask", "ko": "인스턴스 마스크(표시 여부 배열)"}
],
"sourceIds": ["PSRC-API-POINTINSTANCER", "PSRC-LO-PI-INTRO", "PSRC-LO-PI-REFINE", "PSRC-LO-INSTANCING-FAQ"],
"labIds": ["LAB05"]
})
