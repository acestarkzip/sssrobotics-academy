"""PM04 lesson sources: Composition in depth II - asset structure and collaboration (PL-M04-01 .. PL-M04-05)."""

LESSONS = []

LESSONS.append({
"id": "PL-M04-01",
"title": "Layering strategies for multi-user workflows",
"titleKo": "멀티유저 워크플로를 위한 레이어링 전략",
"difficulty": "Advanced", "estimatedMinutes": 40,
"taskIds": ["P1.5"],
"prerequisiteLessonIds": ["PL-M03-01", "PL-M03-03"],
"associateLessonIds": ["L-D3-01", "L-D3-02", "L-D2-05"],
"summaryEn": "Multi-user scenes stay workable when each person or department owns its own layer and the scene's root layer only assembles them as sublayers. Order the sublayers so the department that must have the final say is strongest, keep each layer sparse, point each user's edit target at their own layer, and use muting and the session layer to isolate or try changes without touching shared files.",
"keyPointsEn": [
  "One writer per layer: concurrent edits to one file are what break collaboration, not the number of layers.",
  "The root (shot or scene) layer should mostly list sublayers; content lives in department or user layers.",
  "Sublayer order expresses authority: put the department that must override others (for example a review or fix layer) first.",
  "Each workstream authors sparse overrides (over specs) instead of redefining whole prims.",
  "Set the edit target (Usd.EditContext) to the user's own layer so tools never write into someone else's layer.",
  "Mute layers to review one department in isolation; use the session layer for unsaved experiments.",
  "Each additional layer has an open and composition cost and is not a replacement for version control."
],
"explanationKo": "여러 사람이 같은 장면을 동시에 편집할 때 핵심 원칙은 '레이어 하나에 작성자 하나'입니다. 레이어 수가 많아서가 아니라, 두 사람이 같은 파일을 동시에 고칠 때 충돌이 생깁니다.\n\n일반적인 구성은 장면의 루트 레이어가 거의 내용을 갖지 않고 부서·작업자 레이어를 서브레이어로 나열하는 것입니다. 예를 들어 cell.usda의 subLayerPaths = [review.usda, sim_tuning.usda, layout.usda, base.usda]처럼 두면 앞쪽이 강하므로 '최종 결정권'이 필요한 레이어를 앞에 둡니다. 각 부서는 자신이 책임지는 값만 over 스펙으로 얇게(sparse) 작성합니다. 프림 전체를 다시 정의하면 다른 부서의 수정과 겹치기 쉽습니다.\n\n도구 쪽에서는 사용자의 에디트 타깃을 자기 레이어로 고정합니다(Usd.EditContext). 그러면 실수로 다른 부서 레이어에 쓰는 일을 막을 수 있습니다. 특정 부서의 작업만 보고 싶으면 다른 레이어를 뮤트(stage.MuteLayer)하고, 공유 파일에 남기지 않을 시험은 세션 레이어에 씁니다.\n\n같은 어트리뷰트에 둘 이상의 부서 레이어가 오피니언을 쓰는 '충돌'은 레이어 순서 때문에 조용히 한쪽이 무시되므로, 정기적으로 검출하는 것이 좋습니다. 이 레슨의 두 번째 예제는 레이어별 스펙을 훑어 충돌 목록을 만드는 방법을 보여 줍니다.\n\n주의할 점: 레이어를 열고 합성하는 데도 비용이 있으므로 작업자마다 무한히 레이어를 늘리지 않습니다. 또 레이어 분리는 버전 관리(누가 언제 무엇을 바꿨는지)를 대신하지 않습니다.",
"keyTerms": [
  {"term": "Workstream layer", "ko": "워크스트림 레이어", "definitionKo": "부서·작업자 하나가 책임지는 레이어."},
  {"term": "Sparse override", "ko": "희소 오버라이드", "definitionKo": "필요한 값만 over로 덧쓰는 작성 방식."},
  {"term": "MuteLayer", "ko": "레이어 뮤트", "definitionKo": "레이어를 스테이지 합성에서 일시적으로 제외."},
  {"term": "Edit target", "ko": "에디트 타깃", "definitionKo": "Usd API 쓰기가 기록될 레이어(및 경로 매핑)."}
],
"codeExamples": [
  {"id": "PCX-M04-01-a", "language": "python", "title": "Department layers with their own edit targets",
   "code": "from pxr import Usd, Sdf\n\nbase = Sdf.Layer.CreateAnonymous(\"base.usda\")\nbase.ImportFromString('#usda 1.0\\ndef \"Cell\"\\n{\\n    def \"Conveyor\"\\n    {\\n        double speed = 1\\n    }\\n}\\n')\nlayout = Sdf.Layer.CreateAnonymous(\"layout.usda\")\nsim = Sdf.Layer.CreateAnonymous(\"sim_tuning.usda\")\nreview = Sdf.Layer.CreateAnonymous(\"review.usda\")\nroot = Sdf.Layer.CreateAnonymous(\"cell.usda\")\nroot.subLayerPaths[:] = [review.identifier, sim.identifier, layout.identifier, base.identifier]\nstage = Usd.Stage.Open(root)\nspeed = stage.GetPrimAtPath(\"/Cell/Conveyor\").GetAttribute(\"speed\")\n\nwith Usd.EditContext(stage, layout):      # layout artist\n    speed.Set(1.5)\nwith Usd.EditContext(stage, sim):         # simulation engineer\n    speed.Set(1.2)\nprint(speed.Get())                        # 1.2: sim_tuning is stronger than layout\n\nstage.MuteLayer(sim.identifier)           # review layout alone\nprint(speed.Get())                        # 1.5\nstage.UnmuteLayer(sim.identifier)\nprint(root.GetPrimAtPath(\"/Cell\") is None)  # True: the root layer only lists sublayers\n",
   "explanationKo": "각 작업자는 자기 레이어를 에디트 타깃으로 씁니다. 결과는 서브레이어 순서에 따라 sim_tuning의 1.2이고, sim 레이어를 뮤트하면 레이아웃 값만 볼 수 있습니다. 루트 레이어에는 아무 프림도 기록되지 않았습니다."},
  {"id": "PCX-M04-01-b", "language": "python", "title": "Report attributes that several workstreams override",
   "code": "from pxr import Usd, Sdf\n\ndef layer(name, text):\n    l = Sdf.Layer.CreateAnonymous(name)\n    l.ImportFromString('#usda 1.0\\n' + text)\n    return l\n\nlayers = [\n    layer(\"sim.usda\", 'over \"Cell\"\\n{\\n    over \"Robot\"\\n    {\\n        float maxSpeed = 2\\n    }\\n}\\n'),\n    layer(\"layout.usda\", 'over \"Cell\"\\n{\\n    over \"Robot\"\\n    {\\n        float maxSpeed = 3\\n        double3 xformOp:translate = (1, 0, 0)\\n    }\\n}\\n'),\n    layer(\"base.usda\", 'def \"Cell\"\\n{\\n    def \"Robot\"\\n    {\\n    }\\n}\\n'),\n]\n\ndef conflicts(layers):\n    owners = {}\n    for l in layers:\n        def visit(path):\n            if path.IsPropertyPath():\n                owners.setdefault(str(path), []).append(l.identifier.split(\":\")[-1])\n        l.Traverse(\"/\", visit)\n    return {p: o for p, o in owners.items() if len(o) > 1}\n\nprint(conflicts(layers))   # {'/Cell/Robot.maxSpeed': ['sim.usda', 'layout.usda']}\n",
   "explanationKo": "레이어마다 Sdf.Layer.Traverse로 프로퍼티 스펙 경로를 모아, 둘 이상의 레이어가 같은 프로퍼티를 쓰면 충돌로 보고합니다. 합성 결과만 보면 한쪽 값이 조용히 무시되므로 이런 보고가 협업에 유용합니다."}
],
"roboticsUseCaseKo": {"title": "셀 설계·시뮬레이션·안전 검토의 동시 작업", "description": "레이아웃 엔지니어는 layout.usda, 시뮬레이션 엔지니어는 sim_tuning.usda, 안전 검토자는 review.usda만 씁니다. 안전 검토 레이어를 가장 앞에 두면 검토에서 막은 속도 제한이 항상 이깁니다. 매일 충돌 보고서를 돌려 같은 값을 두 부서가 다르게 쓰는 일을 찾아냅니다."},
"commonMistakesKo": [
  "모든 작업자가 루트 레이어에 직접 저장함",
  "부서 레이어에 프림 전체를 def로 다시 정의해 다른 부서 수정과 겹침",
  "서브레이어 순서를 정하지 않아 어느 부서가 이기는지 우연에 맡김",
  "레이어 분리를 버전 관리로 착각함"
],
"summaryKo": [
  "레이어 하나에 작성자 하나, 루트 레이어는 조립만 합니다.",
  "서브레이어 순서가 권한 순서입니다(앞이 강함).",
  "에디트 타깃을 사용자 레이어로 고정하고, 뮤트·세션 레이어로 격리합니다.",
  "여러 레이어가 같은 프로퍼티를 쓰는 충돌을 주기적으로 검출합니다."
],
"confusingTermsKo": [
  {"terms": ["mute", "deactivate"], "differenceKo": "뮤트는 레이어 단위로 스테이지에서 잠시 빼는 것(파일에 기록 안 됨), 비활성은 프림 단위 오피니언(파일에 기록됨)입니다."}
],
"examPhrasesKo": [
  {"en": "multi-user workflow", "ko": "멀티유저(다중 작업자) 워크플로"},
  {"en": "contention", "ko": "같은 파일을 동시에 편집하려는 경합"},
  {"en": "department layer", "ko": "부서 레이어"}
],
"sourceIds": ["PSRC-LO-WORKSTREAMS", "PSRC-LO-SUBLAYERS", "PSRC-LO-EDITTARGET", "PSRC-API-EDITTARGET"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M04-02",
"title": "Splitting a monolithic asset into workstreams",
"titleKo": "모놀리식 에셋을 워크스트림으로 분할",
"difficulty": "Advanced", "estimatedMinutes": 40,
"taskIds": ["P1.11"],
"prerequisiteLessonIds": ["PL-M04-01"],
"associateLessonIds": ["L-D3-01", "L-D3-06"],
"summaryEn": "A monolithic asset file forces every contributor to edit the same layer. Splitting it means keeping a small interface layer (defaultPrim, kind, variant sets, payload) and moving each workstream's contributions (geometry, looks, physics or rigging) into its own layer, composed as sublayers of the asset's contents layer. A correct split changes nothing in the composed result; verify that by comparing the composed values before and after.",
"keyPointsEn": [
  "Keep a lightweight entry (interface) layer that consumers reference; put heavy contents behind a payload.",
  "Give each workstream its own layer: for example geo, look and physics sublayers of a contents layer.",
  "Each workstream layer authors only its own properties, mostly as over specs; the geometry layer usually defines the prims.",
  "Order workstream sublayers so the layer that must win a conflict is first; ideally workstreams never author the same property.",
  "A split is a refactor: the flattened or composed values must be identical before and after.",
  "Asset-relative paths (./robot_geo.usda) keep the split asset relocatable."
],
"explanationKo": "에셋 하나가 큰 파일 하나에 모두 들어 있으면(모놀리식) 모델러, 머티리얼 담당, 물리 담당이 모두 같은 파일을 고쳐야 합니다. 이를 워크스트림별 레이어로 나누는 것이 이 과제의 핵심입니다.\n\n권장 구조는 다음과 같습니다. 소비자가 레퍼런스하는 진입 레이어(robot.usda)는 가볍게 유지합니다. 여기에는 defaultPrim, kind, 배리언트 세트, 그리고 무거운 내용을 가리키는 페이로드만 둡니다. 페이로드 대상인 내용 레이어(robot_contents.usda)는 워크스트림 레이어들을 서브레이어로 모읍니다: robot_physics.usda, robot_look.usda, robot_geo.usda. 지오메트리 레이어가 프림을 def로 정의하고, 나머지 레이어는 자기 프로퍼티만 over로 덧씁니다.\n\n분할 기준은 '누가 이 값을 책임지는가'입니다. 점·토폴로지·extent는 지오메트리, 머티리얼과 바인딩·displayColor는 룩, 질량·충돌·관절 한계는 물리 담당입니다. 이상적으로는 두 워크스트림이 같은 프로퍼티를 쓰지 않아야 하며, 그래도 겹친다면 서브레이어 순서로 이길 쪽을 명시합니다.\n\n분할은 리팩터링이므로 합성 결과가 바뀌면 안 됩니다. 분할 전후 스테이지의 모든 프림·어트리뷰트 값을 비교(또는 Flatten 결과 비교)해 동일함을 확인합니다. 예제 b가 이 검증을 자동으로 수행합니다.\n\n경로는 에셋 기준 상대 경로(./robot_geo.usda)로 씁니다. 절대 경로를 쓰면 폴더를 옮기거나 외부에 전달할 때 깨집니다.",
"keyTerms": [
  {"term": "Monolithic asset", "ko": "모놀리식 에셋", "definitionKo": "모든 워크스트림의 내용이 한 레이어에 있는 에셋."},
  {"term": "Interface layer", "ko": "인터페이스(진입) 레이어", "definitionKo": "소비자가 레퍼런스하는 가벼운 최상위 레이어."},
  {"term": "Contents layer", "ko": "내용 레이어", "definitionKo": "워크스트림 레이어를 서브레이어로 모은 레이어. 보통 페이로드 대상."},
  {"term": "Reference/payload pattern", "ko": "레퍼런스/페이로드 패턴", "definitionKo": "가벼운 인터페이스는 레퍼런스, 무거운 내용은 페이로드로 두는 구성."}
],
"codeExamples": [
  {"id": "PCX-M04-02-a", "language": "python", "title": "Split a monolith by property ownership",
   "code": "from pxr import Usd, Sdf\n\nmono = Sdf.Layer.CreateAnonymous(\"robot_mono.usda\")\nmono.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Robot\"\n)\ndef Xform \"Robot\"\n{\n    def Mesh \"Body\"\n    {\n        point3f[] points = [(0, 0, 0), (1, 0, 0), (0, 1, 0)]\n        int[] faceVertexCounts = [3]\n        int[] faceVertexIndices = [0, 1, 2]\n        color3f[] primvars:displayColor = [(1, 0.5, 0)]\n        double physics:mass = 12\n    }\n}\n''')\nOWNER = {\"points\": \"geo\", \"faceVertexCounts\": \"geo\", \"faceVertexIndices\": \"geo\",\n         \"primvars:displayColor\": \"look\", \"physics:mass\": \"physics\"}\n\ndef split(mono):\n    out = {ws: Sdf.Layer.CreateAnonymous(f\"robot_{ws}.usda\") for ws in (\"physics\", \"look\", \"geo\")}\n    def visit(path):\n        if not path.IsPropertyPath():\n            return\n        ws = OWNER[path.name]\n        dst = out[ws]\n        prim_path = path.GetPrimPath()\n        # geo defines the prims; other workstreams only author overs\n        Sdf.CreatePrimInLayer(dst, prim_path)\n        if ws == \"geo\":\n            for p in prim_path.GetPrefixes():\n                src = mono.GetPrimAtPath(p)\n                spec = dst.GetPrimAtPath(p)\n                spec.specifier, spec.typeName = src.specifier, src.typeName\n        Sdf.CopySpec(mono, path, dst, path)\n    mono.Traverse(\"/\", visit)\n    contents = Sdf.Layer.CreateAnonymous(\"robot_contents.usda\")\n    contents.subLayerPaths[:] = [out[\"physics\"].identifier, out[\"look\"].identifier, out[\"geo\"].identifier]\n    contents.defaultPrim = mono.defaultPrim\n    return contents, out\n\ncontents, parts = split(mono)\nfor ws, l in parts.items():\n    print(ws, sorted(str(p.name) for p in l.GetPrimAtPath(\"/Robot/Body\").properties))\n",
   "explanationKo": "프로퍼티 이름별 책임자 표(OWNER)를 기준으로 Sdf.CopySpec을 써서 각 워크스트림 레이어로 옮깁니다. geo 레이어만 프림을 def로 정의하고 나머지는 over만 갖습니다. 내용 레이어는 세 레이어를 서브레이어로 모읍니다."},
  {"id": "PCX-M04-02-b", "language": "python", "title": "Prove that the split changed nothing",
   "code": "from pxr import Usd, Sdf\n\ndef composed_values(stage):\n    values = {}\n    for prim in stage.TraverseAll():\n        values[str(prim.GetPath())] = (prim.GetTypeName(), prim.GetSpecifier())\n        for attr in prim.GetAuthoredAttributes():\n            values[str(attr.GetPath())] = attr.Get()\n    return values\n\nmono = Sdf.Layer.CreateAnonymous(\"mono.usda\")\nmono.ImportFromString('#usda 1.0\\ndef Mesh \"Body\"\\n{\\n    point3f[] points = [(0, 0, 0), (1, 0, 0)]\\n    double physics:mass = 12\\n}\\n')\ngeo = Sdf.Layer.CreateAnonymous(\"geo.usda\")\ngeo.ImportFromString('#usda 1.0\\ndef Mesh \"Body\"\\n{\\n    point3f[] points = [(0, 0, 0), (1, 0, 0)]\\n}\\n')\nphysics = Sdf.Layer.CreateAnonymous(\"physics.usda\")\nphysics.ImportFromString('#usda 1.0\\nover \"Body\"\\n{\\n    double physics:mass = 12\\n}\\n')\nsplit = Sdf.Layer.CreateAnonymous(\"contents.usda\")\nsplit.subLayerPaths[:] = [physics.identifier, geo.identifier]\n\nbefore = composed_values(Usd.Stage.Open(mono))\nafter = composed_values(Usd.Stage.Open(split))\nprint(\"identical:\", before == after)\n\nphysics.GetPrimAtPath(\"/Body\").specifier = Sdf.SpecifierDef   # a mistake: physics redefines the prim\nphysics.GetPrimAtPath(\"/Body\").typeName = \"Xform\"\nafter = composed_values(Usd.Stage.Open(split))\nprint(\"identical:\", before == after, after[\"/Body\"])\n",
   "explanationKo": "분할 전후의 합성 값(프림 타입·specifier, 작성된 어트리뷰트 값)을 비교합니다. 물리 레이어가 실수로 프림을 Xform으로 다시 정의하면 더 강한 레이어의 타입이 이겨 비교가 실패합니다. 워크스트림 레이어는 over만 써야 하는 이유입니다."}
],
"roboticsUseCaseKo": {"title": "CAD 변환 로봇 에셋의 부서 분리", "description": "CAD에서 변환한 로봇 파일 하나에 메시, 색, 질량, 충돌 설정이 모두 들어 있으면 재변환할 때마다 물리 튜닝이 사라집니다. 지오메트리 레이어만 재변환 결과로 교체하고 물리·룩 레이어는 유지하도록 분할하면 재변환 후에도 튜닝 값이 보존됩니다."},
"commonMistakesKo": [
  "워크스트림 레이어마다 프림을 def와 타입으로 다시 정의함",
  "분할 후 합성 결과를 비교 검증하지 않음",
  "서브레이어 경로를 절대 경로로 작성함",
  "진입 레이어에 무거운 지오메트리를 그대로 둬서 페이로드 이점을 잃음"
],
"summaryKo": [
  "가벼운 진입 레이어 + 페이로드 + 워크스트림 서브레이어 구조로 나눕니다.",
  "분할 기준은 프로퍼티의 책임자입니다.",
  "지오메트리 레이어가 정의, 나머지는 over로 희소하게 작성합니다.",
  "분할 전후 합성 결과가 같아야 합니다."
],
"confusingTermsKo": [
  {"terms": ["workstream layer", "variant"], "differenceKo": "워크스트림 레이어는 '누가 작업하는가'로 나눈 동시 존재하는 기여이고, 배리언트는 '무엇을 선택하는가'로 나눈 서로 배타적인 대안입니다."}
],
"examPhrasesKo": [
  {"en": "monolithic asset", "ko": "하나의 파일에 모든 내용이 있는 에셋"},
  {"en": "collaborative workstreams", "ko": "협업 워크스트림"},
  {"en": "asset entry point", "ko": "에셋 진입점(진입 레이어)"}
],
"sourceIds": ["PSRC-LO-WORKSTREAMS", "PSRC-LO-ASSET-IFACE", "PSRC-LO-REFPAYLOAD", "PSRC-LO-ASSET-WHY"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M04-03",
"title": "When variants are and are not appropriate",
"titleKo": "배리언트가 적합한 경우와 아닌 경우",
"difficulty": "Intermediate", "estimatedMinutes": 35,
"taskIds": ["P1.7"],
"prerequisiteLessonIds": ["PL-M03-02", "PL-M03-03"],
"associateLessonIds": ["L-D2-06", "L-D2-03"],
"summaryEn": "Variant sets fit a small number of discrete, mutually exclusive, named alternatives of the same asset that a consumer chooses once, such as a gripper type or an LOD. They fit poorly for continuous parameters, values that change over time, per-instance uniqueness in instanced scenes, combinatorial explosions of independent options, unrelated assets, and data that belongs to a workstream rather than to a choice.",
"keyPointsEn": [
  "Good fit: discrete named alternatives switched by consumers (tool type, LOD, paint scheme, configuration).",
  "Variant selections are metadata and cannot be time-sampled; use attributes or visibility for animated switches.",
  "Continuous values (payload capacity, speed) belong in attributes, not in a variant per value.",
  "In instanced scenes each distinct selection produces another prototype; many unique selections defeat instancing.",
  "Independent options multiply: three sets of four variants already define 64 combinations to author and test.",
  "Inside an asset, a value authored locally beats the same value in a variant; author switched values only inside variants.",
  "Lightweight switches change values; heavyweight switches change composition (references, activation) and cost more."
],
"explanationKo": "배리언트 세트는 강력하지만 아무 데나 쓰면 에셋이 복잡해지고 성능이 떨어집니다. 시험은 '이 상황에 배리언트가 적합한가'를 묻습니다.\n\n적합한 경우: 같은 에셋의 이름 있는, 서로 배타적인 소수의 대안을 소비자가 골라 쓰는 경우입니다. 그리퍼 종류(parallel/vacuum), 상세도(LOD: high/low/proxy), 도색 사양(standard/safety), 설치 방식(floor/ceiling) 같은 것이 대표적입니다.\n\n부적합한 경우는 다음과 같습니다. ① 연속값: 적재 용량 5kg/7kg/10kg마다 배리언트를 만들기보다 어트리뷰트로 표현합니다. ② 시간에 따라 바뀌는 전환: 배리언트 선택은 메타데이터라 타임 샘플을 가질 수 없습니다. 애니메이션으로 켜고 끄려면 visibility 같은 어트리뷰트를 씁니다. ③ 인스턴스마다 다른 작은 차이: 인스턴싱된 장면에서 선택이 다르면 프로토타입이 따로 생깁니다. 로봇 100대에 서로 다른 색 배리언트를 주면 프로토타입도 100개가 됩니다. 이런 차이는 인스턴스 루트의 primvar로 표현합니다. ④ 독립 옵션의 조합 폭발: 독립된 세트가 여러 개면 조합 수가 곱으로 늘어 작성·검증 부담이 커집니다. ⑤ 전혀 다른 에셋: 다른 로봇 모델이라면 다른 에셋을 레퍼런스합니다. ⑥ 워크스트림 데이터: 부서별 기여는 레이어로 나눕니다.\n\n작성 시 함정도 있습니다. 에셋 안에서 프림에 직접 쓴 값은 같은 에셋의 배리언트보다 강합니다(LIVERPS의 재귀 적용). 배리언트로 바꿀 값은 배리언트 안에만 씁니다. 또 값만 바꾸는 가벼운 전환과 레퍼런스·활성 상태를 바꾸는 무거운 전환을 구분해, 무거운 전환은 자주 바꾸지 않는 선택에만 씁니다.",
"keyTerms": [
  {"term": "VariantSet", "ko": "배리언트 세트", "definitionKo": "이름 있는 대안(배리언트)들의 묶음. 하나만 선택되어 합성됨."},
  {"term": "Variant selection", "ko": "배리언트 선택", "definitionKo": "어떤 배리언트를 합성할지 정하는 메타데이터. 시간에 따라 바꿀 수 없음."},
  {"term": "Combinatorial explosion", "ko": "조합 폭발", "definitionKo": "독립된 배리언트 세트가 늘면서 조합 수가 곱으로 늘어나는 현상."},
  {"term": "Prototype", "ko": "프로토타입", "definitionKo": "인스턴스들이 공유하는 합성 결과. 선택이 다르면 따로 생김."}
],
"codeExamples": [
  {"id": "PCX-M04-03-a", "language": "python", "title": "A gripper variant set authored the right way",
   "code": "from pxr import Usd, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nrobot = stage.DefinePrim(\"/Robot\", \"Xform\")\nstage.SetDefaultPrim(robot)\ngrip = robot.GetVariantSets().AddVariantSet(\"gripper\")\nfor name, kind in ((\"parallel\", \"Cube\"), (\"vacuum\", \"Cylinder\")):\n    grip.AddVariant(name)\n    grip.SetVariantSelection(name)\n    with grip.GetVariantEditContext():\n        tool = stage.DefinePrim(\"/Robot/Tool\", kind)\n        tool.CreateAttribute(\"sss:gripType\", Sdf.ValueTypeNames.Token).Set(name)\ngrip.SetVariantSelection(\"vacuum\")\ntool = stage.GetPrimAtPath(\"/Robot/Tool\")\nprint(tool.GetTypeName(), tool.GetAttribute(\"sss:gripType\").Get())\nprint(grip.GetVariantNames())\nprint(stage.GetRootLayer().GetPrimAtPath(\"/Robot/Tool\"))   # None: everything lives inside variants\nprint(robot.GetMetadata(\"variantSelection\"))              # selection is prim metadata\n",
   "explanationKo": "툴 프림과 속성을 모두 배리언트 편집 문맥 안에서 정의해, 배리언트 밖에는 /Robot/Tool 스펙이 없습니다. 선택은 프림 메타데이터(variantSelection)이므로 타임 샘플을 가질 수 없습니다."},
  {"id": "PCX-M04-03-b", "language": "python", "title": "Variants vs primvars in an instanced fleet",
   "code": "from pxr import Usd, Sdf, UsdGeom\n\nasset = Sdf.Layer.CreateAnonymous(\"robot.usda\")\nasset.ImportFromString('''#usda 1.0\n(\n    defaultPrim = \"Robot\"\n)\ndef Xform \"Robot\" (\n    prepend variantSets = \"paint\"\n)\n{\n    def Mesh \"Body\"\n    {\n    }\n    variantSet \"paint\" = {\n        \"c0\" {\n        }\n        \"c1\" {\n        }\n        \"c2\" {\n        }\n        \"c3\" {\n        }\n    }\n}\n''')\n\ndef fleet(use_variants):\n    stage = Usd.Stage.CreateInMemory()\n    for i in range(40):\n        r = stage.DefinePrim(f\"/Fleet/R{i}\")\n        r.GetReferences().AddReference(asset.identifier)\n        r.SetInstanceable(True)\n        if use_variants:\n            r.GetVariantSet(\"paint\").SetVariantSelection(f\"c{i % 4}\")\n        else:\n            pv = UsdGeom.PrimvarsAPI(r).CreatePrimvar(\"displayColor\", Sdf.ValueTypeNames.Color3fArray,\n                                                      UsdGeom.Tokens.constant)\n            pv.Set([(i / 40.0, 0.2, 0.2)])\n    return len(stage.GetPrototypes())\n\nprint(\"prototypes with 4 paint variants:\", fleet(True))\nprint(\"prototypes with per-robot primvars:\", fleet(False))\n",
   "explanationKo": "로봇 40대에 배리언트 4종을 나눠 선택하면 프로토타입이 4개 생깁니다. 대수마다 다른 색을 배리언트로 만들면 프로토타입도 그만큼 늘어납니다. 인스턴스 루트의 constant primvar는 프로토타입을 늘리지 않습니다."}
],
"roboticsUseCaseKo": {"title": "로봇 모델 구성 옵션 설계", "description": "같은 로봇 팔의 그리퍼 종류와 설치 방식은 배리언트로, 최대 적재량과 관절 속도 제한은 어트리뷰트로, 셀 안 로봇별 색 구분은 인스턴스 루트 primvar로 표현합니다. 전혀 다른 제조사 모델은 별도 에셋으로 레퍼런스합니다."},
"commonMistakesKo": [
  "연속값마다 배리언트를 만듦",
  "시뮬레이션 중 배리언트 선택을 시간에 따라 바꾸려 함",
  "인스턴스마다 다른 배리언트를 선택해 인스턴싱 이점을 잃음",
  "배리언트로 바꿀 값을 배리언트 밖에도 작성해 전환이 무시됨"
],
"summaryKo": [
  "배리언트 = 같은 에셋의 소수의 이름 있는 배타적 대안.",
  "연속값은 어트리뷰트, 시간 전환은 visibility 등 어트리뷰트.",
  "인스턴스별 차이는 primvar, 다른 에셋은 다른 레퍼런스.",
  "독립 세트의 조합 수와 프로토타입 수 증가에 주의합니다."
],
"confusingTermsKo": [
  {"terms": ["variant", "attribute value"], "differenceKo": "배리언트는 합성 구조까지 바꿀 수 있는 이름 있는 대안이고, 어트리뷰트 값은 연속적이며 시간에 따라 바뀔 수 있습니다."},
  {"terms": ["lightweight switch", "heavyweight switch"], "differenceKo": "값만 바꾸는 전환은 가볍고, 레퍼런스·활성 상태를 바꾸는 전환은 재합성이 필요해 무겁습니다."}
],
"examPhrasesKo": [
  {"en": "mutually exclusive", "ko": "서로 배타적인"},
  {"en": "variant selection", "ko": "배리언트 선택"},
  {"en": "prototype count", "ko": "프로토타입 수"}
],
"sourceIds": ["PSRC-LO-VARIANTS", "PSRC-API-VARIANTSET", "PSRC-LO-SG-VARIANT", "PSRC-LO-PARAM"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M04-04",
"title": "Preparing an internal asset for external delivery",
"titleKo": "내부 에셋을 외부 전달용으로 준비",
"difficulty": "Advanced", "estimatedMinutes": 40,
"taskIds": ["P1.9"],
"prerequisiteLessonIds": ["PL-M04-02"],
"associateLessonIds": ["L-D3-04", "L-D1-03", "L-D4-05"],
"summaryEn": "Delivering an asset outside the studio means the receiver has none of your paths, resolver, plugins or conventions. Decide whether to keep composition (collect the layer stack and dependencies) or flatten it, load all payloads before flattening, choose the variants to keep, make every path relative, remove internal-only data, set defaultPrim and stage metrics, then package (for example as USDZ) and validate the result in a clean environment.",
"keyPointsEn": [
  "UsdUtils.ComputeAllDependencies(path) returns the layers, assets and unresolved paths an asset needs.",
  "Stage.Flatten()/Export() bakes the composed result into one layer: arcs disappear, only selected variants remain.",
  "Payloads that are unloaded when you flatten are dropped; open with Usd.Stage.LoadAll first.",
  "UsdUtils.FlattenLayerStack keeps references and payloads but merges the root layer stack into one layer.",
  "Use asset-relative paths; absolute or studio-resolver paths will not resolve for the receiver.",
  "Strip internal customData, review notes and studio-only schemas; keep defaultPrim, kind, metersPerUnit and upAxis.",
  "UsdUtils.CreateNewUsdzPackage builds an uncompressed, 64-byte-aligned zip with the asset and its dependencies."
],
"explanationKo": "외부 협력사나 고객에게 에셋을 보낼 때 받는 쪽에는 우리 스튜디오의 폴더 구조, 리졸버, 플러그인, 사내 스키마가 없습니다. 그래서 '받는 사람이 아무 설정 없이 열 수 있는가'가 기준입니다.\n\n먼저 컴포지션을 유지할지 평탄화할지 정합니다. 수정 가능성을 남기려면 레이어 구조를 유지하고 UsdUtils.ComputeAllDependencies로 필요한 레이어·텍스처를 모두 모읍니다. 반환값의 세 번째 항목(해석되지 않은 경로)이 비어 있어야 합니다. 단일 파일이 필요하면 stage.Flatten() 또는 stage.Export()로 평탄화합니다. 이때 모든 아크가 사라지고 '현재 선택된 배리언트'만 남으며, 언로드된 페이로드의 내용은 빠집니다. 그래서 Usd.Stage.Open(path, Usd.Stage.LoadAll)로 연 뒤 평탄화합니다. 루트 레이어 스택만 합치고 레퍼런스는 유지하려면 UsdUtils.FlattenLayerStack을 씁니다.\n\n다음은 정리입니다. 모든 에셋 경로를 상대 경로로 바꾸고, 사내 리뷰 메모·내부 customData·사내 전용 스키마나 어트리뷰트를 제거합니다. defaultPrim, kind, metersPerUnit, upAxis는 반드시 남깁니다.\n\n마지막으로 패키징과 검증입니다. UsdUtils.CreateNewUsdzPackage는 에셋과 의존 파일을 USDZ로 묶습니다. USDZ는 압축하지 않은 zip이고 각 파일 데이터가 64바이트 경계에 정렬됩니다. 패키지를 사내 설정이 없는 깨끗한 환경에서 다시 열어 컴포지션 오류가 없는지, 경로가 모두 해석되는지 확인합니다.",
"keyTerms": [
  {"term": "Flatten", "ko": "평탄화", "definitionKo": "합성 결과를 아크 없는 단일 레이어로 굽는 작업."},
  {"term": "FlattenLayerStack", "ko": "레이어 스택 평탄화", "definitionKo": "루트 레이어 스택만 한 레이어로 합치고 레퍼런스·페이로드는 유지."},
  {"term": "ComputeAllDependencies", "ko": "의존성 계산", "definitionKo": "에셋이 필요로 하는 레이어·에셋·미해석 경로 목록을 계산."},
  {"term": "USDZ", "ko": "USDZ 패키지", "definitionKo": "압축하지 않은 zip 기반 단일 파일 패키지 형식."},
  {"term": "LoadAll", "ko": "모두 로드", "definitionKo": "모든 페이로드를 로드한 상태로 스테이지를 여는 정책."}
],
"codeExamples": [
  {"id": "PCX-M04-04-a", "language": "python", "title": "Flatten pitfalls: unloaded payloads and unselected variants",
   "code": "import os, tempfile\nfrom pxr import Usd, UsdGeom\n\nd = tempfile.mkdtemp()\ngeo = Usd.Stage.CreateNew(os.path.join(d, \"robot_geo.usda\"))\nUsdGeom.Mesh.Define(geo, \"/Robot/Body\")\ngeo.SetDefaultPrim(geo.GetPrimAtPath(\"/Robot\"))\ngeo.Save()\n\nasset = Usd.Stage.CreateNew(os.path.join(d, \"robot.usda\"))\nrobot = asset.DefinePrim(\"/Robot\", \"Xform\")\nasset.SetDefaultPrim(robot)\nrobot.GetPayloads().AddPayload(\"./robot_geo.usda\")\nvs = robot.GetVariantSets().AddVariantSet(\"gripper\")\nfor name in (\"parallel\", \"vacuum\"):\n    vs.AddVariant(name)\n    vs.SetVariantSelection(name)\n    with vs.GetVariantEditContext():\n        asset.DefinePrim(f\"/Robot/{name.title()}Tool\")\nvs.SetVariantSelection(\"parallel\")\nasset.Save()\n\nfor policy in (Usd.Stage.LoadNone, Usd.Stage.LoadAll):\n    stage = Usd.Stage.Open(os.path.join(d, \"robot.usda\"), policy)\n    flat = stage.Flatten()\n    print(\"LoadAll \" if policy == Usd.Stage.LoadAll else \"LoadNone\",\n          sorted(str(p.path) for p in flat.GetPrimAtPath(\"/Robot\").nameChildren))\n# LoadNone ['/Robot/ParallelTool']\n# LoadAll  ['/Robot/Body', '/Robot/ParallelTool']\n",
   "explanationKo": "LoadNone 상태로 평탄화하면 페이로드의 Body가 빠지고, 어느 경우든 선택되지 않은 VacuumTool은 사라집니다. 외부 전달용 평탄화는 LoadAll로 열고, 남길 배리언트를 의도적으로 선택한 뒤 수행합니다."},
  {"id": "PCX-M04-04-b", "language": "python", "title": "Collect dependencies, check paths, package as USDZ",
   "code": "import os, tempfile, zipfile\nfrom pxr import Usd, UsdGeom, UsdUtils, Sdf\n\nd = tempfile.mkdtemp()\npart = Usd.Stage.CreateNew(os.path.join(d, \"gripper.usda\"))\nUsdGeom.Cube.Define(part, \"/Gripper\")\npart.SetDefaultPrim(part.GetPrimAtPath(\"/Gripper\"))\npart.Save()\n\ncell = Usd.Stage.CreateNew(os.path.join(d, \"robot.usda\"))\nrobot = cell.DefinePrim(\"/Robot\", \"Xform\")\ncell.SetDefaultPrim(robot)\nUsdGeom.SetStageMetersPerUnit(cell, 1.0)\nUsdGeom.SetStageUpAxis(cell, UsdGeom.Tokens.z)\ncell.DefinePrim(\"/Robot/Tool\").GetReferences().AddReference(\"./gripper.usda\")\ncell.DefinePrim(\"/Robot/Legacy\").GetReferences().AddReference(\"/studio/library/old_base.usda\")\ncell.Save()\n\nlayers, assets, unresolved = UsdUtils.ComputeAllDependencies(os.path.join(d, \"robot.usda\"))\nprint(sorted(os.path.basename(l.identifier) for l in layers), [os.path.basename(u) for u in unresolved])\n\n# fix: remove the studio-only absolute reference, then package\ncell.RemovePrim(\"/Robot/Legacy\")\ncell.Save()\nlayers, assets, unresolved = UsdUtils.ComputeAllDependencies(os.path.join(d, \"robot.usda\"))\nprint(\"unresolved after fix:\", unresolved)\nusdz = os.path.join(d, \"robot.usdz\")\nprint(UsdUtils.CreateNewUsdzPackage(Sdf.AssetPath(os.path.join(d, \"robot.usda\")), usdz))\nwith zipfile.ZipFile(usdz) as z:\n    print([(i.filename, i.compress_type) for i in z.infolist()])\n",
   "explanationKo": "사내 절대 경로 레퍼런스는 unresolved로 드러납니다. 이를 제거한 뒤 USDZ로 패키징하면 robot.usda와 gripper.usda가 압축 없이(compress_type 0) 담깁니다."}
],
"roboticsUseCaseKo": {"title": "고객사 시뮬레이션 팀에 로봇 셀 전달", "description": "고객사는 우리 사내 리졸버와 사내 스키마가 없습니다. 셀을 LoadAll로 열어 고객이 쓸 그리퍼 배리언트를 선택하고, 사내 메모와 내부 경로를 제거한 뒤 USDZ로 묶어, 깨끗한 환경에서 다시 열어 컴포지션 오류와 미해석 경로가 없음을 확인하고 전달합니다."},
"commonMistakesKo": [
  "LoadNone 상태에서 평탄화해 페이로드 내용이 빠짐",
  "평탄화하면 모든 배리언트가 유지된다고 생각함",
  "절대 경로나 사내 리졸버 경로를 그대로 전달함",
  "패키지를 만든 환경에서만 열어 보고 검증을 마침"
],
"summaryKo": [
  "구조 유지(의존성 수집) 또는 평탄화(Flatten) 중 선택합니다.",
  "평탄화 전 LoadAll, 남길 배리언트 선택.",
  "상대 경로, 내부 데이터 제거, defaultPrim·단위·축 유지.",
  "USDZ로 묶고 깨끗한 환경에서 검증합니다."
],
"confusingTermsKo": [
  {"terms": ["Stage.Flatten()", "UsdUtils.FlattenLayerStack"], "differenceKo": "Flatten은 모든 아크를 풀어 합성 결과를 굽고, FlattenLayerStack은 루트 레이어 스택만 합치고 레퍼런스·페이로드는 유지합니다."}
],
"examPhrasesKo": [
  {"en": "external parties", "ko": "외부 당사자(협력사·고객)"},
  {"en": "self-contained", "ko": "자기 완결적인(외부 의존 없는)"},
  {"en": "dependencies", "ko": "의존 파일"}
],
"sourceIds": ["PSRC-SPEC-USDZ", "PSRC-API-STAGE", "PSRC-LO-REFPAYLOAD", "PSRC-LO-UNITS", "PSRC-LO-ASSET-WHY"],
"labIds": ["LAB05"]
})

LESSONS.append({
"id": "PL-M04-05",
"title": "Documenting asset structure guidelines",
"titleKo": "에셋 구조 가이드라인 문서화",
"difficulty": "Intermediate", "estimatedMinutes": 30,
"taskIds": ["P7.2"],
"prerequisiteLessonIds": ["PL-M04-02"],
"associateLessonIds": ["L-D3-07", "L-D3-03"],
"summaryEn": "Asset structure guidelines tell every contributor and tool what a valid asset looks like: entry file and folder layout, defaultPrim and root prim type, kind hierarchy, layer split and naming, variant set names, scopes for geometry and materials, units and up axis, path rules. Good guidelines give each rule an ID, a reason and an automated check, so the document and the validator never drift apart.",
"keyPointsEn": [
  "Specify the entry point: one interface file per asset with defaultPrim set to a single root prim.",
  "Specify the model hierarchy: root kind (component or assembly), groups, and no component nested inside a component.",
  "Specify layer split and file names (for example robot.usda, robot_payload.usda, robot_geo.usda, robot_look.usda).",
  "Specify namespace conventions: Geom and Looks scopes, variant set names, custom attribute namespaces.",
  "Specify metrics and paths: metersPerUnit, upAxis, asset-relative paths only.",
  "Give every rule an ID, a rationale and a check; generate the human-readable table and the validator from one rule list.",
  "Record the guideline version in the asset (for example customLayerData) so validators know which rules apply."
],
"explanationKo": "에셋 구조 가이드라인은 '좋은 에셋이 어떤 모양인가'를 모든 작업자와 도구가 똑같이 이해하도록 적은 규칙입니다. 문서만 있으면 시간이 지나며 실제 에셋과 어긋나므로, 실행 가능한 검사와 짝을 이루는 것이 핵심입니다.\n\n가이드라인에 들어갈 항목은 다음과 같습니다. ① 진입점: 에셋마다 인터페이스 파일 하나, defaultPrim은 루트 프림 하나. ② 모델 계층: 루트 kind는 component 또는 assembly, 중간 그룹은 group, component 안에 component를 두지 않음. ③ 레이어 분리와 파일 이름: robot.usda(인터페이스), robot_payload.usda(내용), robot_geo.usda, robot_look.usda 등. ④ 네임스페이스: 지오메트리는 Geom, 머티리얼은 Looks 스코프 아래, 배리언트 세트 이름 목록, 사내 커스텀 어트리뷰트 접두어(sss:). ⑤ 단위와 경로: metersPerUnit, upAxis, 에셋 기준 상대 경로만 사용.\n\n각 규칙에는 ID(예: AS-001), 이유, 자동 검사를 붙입니다. 이유가 적혀 있어야 예외 요청을 판단할 수 있고, 검사가 있어야 규칙이 지켜집니다. 가장 좋은 방법은 규칙 목록 하나에서 사람이 읽는 표와 검사기를 모두 생성하는 것입니다. 이 레슨의 예제가 그 방식입니다.\n\n가이드라인 버전도 관리합니다. 에셋의 customLayerData에 적용한 가이드라인 버전을 기록해 두면, 규칙이 바뀐 뒤에도 검사기가 어느 규칙을 적용해야 하는지 알 수 있습니다.",
"keyTerms": [
  {"term": "Asset structure guideline", "ko": "에셋 구조 가이드라인", "definitionKo": "에셋의 파일·계층·이름·단위 규칙을 정한 문서."},
  {"term": "Model kind", "ko": "모델 kind", "definitionKo": "component, assembly, group, subcomponent 등 모델 계층 분류."},
  {"term": "customLayerData", "ko": "사용자 레이어 데이터", "definitionKo": "레이어 메타데이터에 넣는 사용자 정의 딕셔너리."},
  {"term": "Rule ID", "ko": "규칙 ID", "definitionKo": "문서와 검사 결과를 연결하는 규칙 식별자."}
],
"codeExamples": [
  {"id": "PCX-M04-05-a", "language": "python", "title": "One rule list for the document and the validator",
   "code": "from pxr import Usd, UsdGeom, Kind\n\nRULES = [\n    (\"AS-001\", \"defaultPrim is set\", \"consumers reference without a prim path\",\n     lambda s: bool(s.GetDefaultPrim())),\n    (\"AS-002\", \"root kind is component or assembly\", \"model hierarchy for selection and LOD\",\n     lambda s: bool(s.GetDefaultPrim()) and Usd.ModelAPI(s.GetDefaultPrim()).GetKind()\n     in (Kind.Tokens.component, Kind.Tokens.assembly)),\n    (\"AS-003\", \"metersPerUnit authored\", \"robots are built in metres\",\n     lambda s: s.HasAuthoredMetadata(\"metersPerUnit\")),\n    (\"AS-004\", \"upAxis is Z\", \"matches the simulation convention\",\n     lambda s: UsdGeom.GetStageUpAxis(s) == UsdGeom.Tokens.z),\n    (\"AS-005\", \"geometry lives under Geom\", \"tools find meshes in one place\",\n     lambda s: all(\"/Geom/\" in str(p.GetPath()) + \"/\" for p in s.Traverse() if p.IsA(UsdGeom.Gprim))),\n]\n\nprint(\"| ID | Rule | Why |\")\nprint(\"|---|---|---|\")\nfor rid, rule, why, _ in RULES:\n    print(f\"| {rid} | {rule} | {why} |\")\n\nstage = Usd.Stage.CreateInMemory()\nroot = stage.DefinePrim(\"/Robot\", \"Xform\")\nstage.SetDefaultPrim(root)\nUsd.ModelAPI(root).SetKind(Kind.Tokens.component)\nUsdGeom.Mesh.Define(stage, \"/Robot/Body\")          # violates AS-005\nprint([rid for rid, _, _, check in RULES if not check(stage)])\n",
   "explanationKo": "규칙 목록 하나에서 마크다운 표와 검사 결과를 함께 만듭니다. 예제 스테이지는 단위·축이 없고 메시가 Geom 밖에 있어 AS-003, AS-004, AS-005를 위반합니다."},
  {"id": "PCX-M04-05-b", "language": "python", "title": "Record the guideline version in the asset",
   "code": "from pxr import Usd, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nlayer = stage.GetRootLayer()\nlayer.customLayerData = {\"sss\": {\"assetGuideline\": \"AS-2.1\", \"owner\": \"robotics-assets\"}}\nprint(layer.customLayerData[\"sss\"][\"assetGuideline\"])\n\ntext = layer.ExportToString()\nprint(\"customLayerData\" in text)\n\ndef guideline_version(stage):\n    return stage.GetRootLayer().customLayerData.get(\"sss\", {}).get(\"assetGuideline\", \"unknown\")\nprint(guideline_version(stage), guideline_version(Usd.Stage.CreateInMemory()))\n",
   "explanationKo": "가이드라인 버전을 루트 레이어의 customLayerData에 중첩 딕셔너리로 기록합니다. 검사기는 이 값을 읽어 적용할 규칙 버전을 정하고, 값이 없으면 unknown으로 처리합니다."}
],
"roboticsUseCaseKo": {"title": "로봇 에셋 납품 기준서", "description": "여러 협력사가 로봇·그리퍼 에셋을 납품할 때 '로봇 에셋 기준서 AS-2.1'을 공유하고, 같은 규칙 목록으로 만든 검사기를 함께 배포합니다. 납품물은 검사기를 통과해야 접수되며, 위반 시 규칙 ID로 수정 요청을 보냅니다."},
"commonMistakesKo": [
  "규칙만 적고 이유와 자동 검사를 두지 않음",
  "문서와 검사기를 따로 관리해 내용이 어긋남",
  "단위·축·defaultPrim처럼 기본 항목을 생략함",
  "가이드라인 버전을 에셋에 기록하지 않아 옛 에셋에 새 규칙을 적용함"
],
"summaryKo": [
  "진입점, 모델 계층, 레이어 분리·이름, 네임스페이스, 단위·경로를 규정합니다.",
  "규칙마다 ID·이유·검사를 둡니다.",
  "한 규칙 목록에서 문서와 검사기를 생성합니다.",
  "가이드라인 버전을 에셋 메타데이터에 기록합니다."
],
"confusingTermsKo": [
  {"terms": ["guideline", "schema"], "differenceKo": "가이드라인은 에셋 구성 방식에 대한 조직의 규칙이고, 스키마는 프림 타입과 속성을 정의하는 USD 데이터 모델입니다."}
],
"examPhrasesKo": [
  {"en": "asset structure guidelines", "ko": "에셋 구조 가이드라인"},
  {"en": "naming convention", "ko": "이름 규칙"},
  {"en": "enforce", "ko": "(규칙을) 강제·검사하다"}
],
"sourceIds": ["PSRC-LO-ASSET-WHY", "PSRC-LO-ASSET-IFACE", "PSRC-LO-KINDS", "PSRC-LO-UNITS", "PSRC-LO-METADATA"],
"labIds": ["LAB05"]
})
