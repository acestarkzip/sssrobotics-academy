"""PM01 lesson sources: OpenUSD Python API foundations (PL-M01-01 .. PL-M01-04)."""

LESSONS = []

LESSONS.append({
"id": "PL-M01-01",
"title": "Module map and development environment",
"titleKo": "모듈 지도와 개발 환경",
"difficulty": "Beginner", "estimatedMinutes": 35,
"taskIds": ["P5.4"],
"prerequisiteLessonIds": [],
"associateLessonIds": ["L-D1-01", "L-D1-03"],
"summaryEn": "OpenUSD's Python bindings live in the pxr package and are split into layered libraries: base (Tf, Gf, Vt), scene description (Sdf, Pcp, Ar), the composed scenegraph (Usd) and domain schemas (UsdGeom, UsdShade, ...). Knowing which library owns a concept tells you where to look for an API and why a call behaves the way it does.",
"keyPointsEn": [
  "Tf: tokens, diagnostics (errors raise Tf.ErrorException in Python), notices and TfDebug.",
  "Gf and Vt: math value types (Gf.Vec3f, Gf.Matrix4d) and value arrays (Vt.Vec3fArray) returned by attribute reads.",
  "Sdf: layers, specs, paths and value type names; it knows nothing about composition.",
  "Pcp composes layers into prim indexes; Ar resolves asset paths; Usd presents the composed stage.",
  "Schema libraries (UsdGeom, UsdShade, UsdLux, UsdPhysics, ...) are typed wrappers around Usd prims and attributes.",
  "Stage.Traverse() uses the default predicate: active, loaded, defined, non-abstract prims only. TraverseAll() also yields overs, classes and inactive prims.",
  "The PyPI package usd-core contains the Python libraries but not usdview or command-line tools such as usdcat and usdchecker."
],
"explanationKo": "Professional 시험은 \"이 일을 하려면 어떤 API를 써야 하는가\"를 자주 묻습니다. 그래서 첫 레슨은 pxr 패키지의 모듈 지도를 머리에 넣는 것부터 시작합니다.\n\n가장 아래에는 기반 라이브러리가 있습니다. Tf는 토큰(TfToken), 오류·경고 같은 진단, 알림(notice), 디버그 플래그(TfDebug)를 담당합니다. Python에서 USD 내부 오류는 Tf.ErrorException 예외로 올라옵니다. Gf는 벡터·행렬 같은 수학 타입, Vt는 그 값들의 배열(Vt.Vec3fArray 등)을 담당합니다. 어트리뷰트를 Get()하면 대부분 Gf/Vt 객체가 돌아옵니다.\n\n그 위에 씬 기술(scene description) 계층이 있습니다. Sdf는 레이어 파일 하나 안의 스펙(PrimSpec, AttributeSpec), 경로(Sdf.Path), 값 타입 이름(Sdf.ValueTypeNames)을 다룹니다. Sdf는 컴포지션을 모릅니다. 여러 레이어를 LIVERPS 규칙으로 합성해 프림 인덱스를 만드는 것은 Pcp이고, @경로@ 형태의 에셋 경로를 실제 위치로 바꾸는 것은 Ar(Asset Resolution)입니다.\n\nUsd는 이 결과를 \"합성된 스테이지\"로 보여 주는 API입니다. Usd.Prim, Usd.Attribute는 항상 합성 결과를 읽고, 쓰기는 현재 에디트 타깃 레이어에 기록합니다. 마지막으로 UsdGeom, UsdShade, UsdLux, UsdPhysics 같은 스키마 라이브러리는 Usd 프림 위에 타입이 있는 편의 API(예: UsdGeom.Mesh.GetPointsAttr())를 얹은 것입니다.\n\n스테이지를 순회할 때는 기본 조건(predicate)을 이해해야 합니다. stage.Traverse()는 활성(active), 로드됨(loaded), 정의됨(defined, over가 아님), 추상이 아님(class가 아님) 조건을 모두 만족하는 프림만 돌려줍니다. 비활성 프림이나 over, class 프림까지 보려면 stage.TraverseAll() 또는 Usd.PrimRange(..., Usd.PrimAllPrimsPredicate)를 씁니다. \"순회 결과에 프림이 안 보인다\"는 문제의 상당수가 이 조건 때문입니다.\n\n개발 환경은 pip install usd-core로 바로 만들 수 있습니다. 단, usd-core에는 usdview(뷰어)와 usdcat·usdchecker 같은 명령줄 도구가 들어 있지 않습니다. 이런 도구가 필요하면 NVIDIA가 배포하는 사전 빌드 바이너리나 소스 빌드를 사용합니다. 본 과정의 모든 Python 예제는 usd-core 26.11에서 실행 검증했습니다.",
"keyTerms": [
  {"term": "pxr", "ko": "pxr 패키지", "definitionKo": "OpenUSD Python 바인딩의 최상위 패키지. from pxr import Usd, Sdf 형태로 사용."},
  {"term": "Tf.ErrorException", "ko": "Tf 오류 예외", "definitionKo": "USD C++ 코드에서 발생한 오류가 Python으로 올라올 때의 예외 타입."},
  {"term": "Sdf", "ko": "Sdf (씬 기술 기반)", "definitionKo": "레이어, 스펙, 경로, 값 타입을 다루는 라이브러리. 컴포지션을 하지 않음."},
  {"term": "Pcp", "ko": "Pcp (컴포지션 엔진)", "definitionKo": "레이어와 아크를 합성해 프림 인덱스를 계산하는 라이브러리."},
  {"term": "Traversal predicate", "ko": "순회 조건", "definitionKo": "어떤 프림을 순회에 포함할지 정하는 조건. 기본값은 active·loaded·defined·non-abstract."},
  {"term": "usd-core", "ko": "usd-core 패키지", "definitionKo": "PyPI로 배포되는 OpenUSD Python 라이브러리. usdview와 CLI 도구는 포함하지 않음."}
],
"codeExamples": [
  {"id": "PCX-M01-01-a", "language": "python", "title": "Which library returns what",
   "code": "from pxr import Usd, Sdf, UsdGeom, Gf, Vt, Tf\n\nstage = Usd.Stage.CreateInMemory()\nmesh = UsdGeom.Mesh.Define(stage, \"/Robot/Base\")      # schema library\nmesh.CreatePointsAttr([(0, 0, 0), (1, 0, 0), (0, 1, 0)])\n\npts = mesh.GetPointsAttr().Get()\nprint(type(pts).__name__, type(pts[0]).__name__)   # Vec3fArray Vec3f\nassert isinstance(pts, Vt.Vec3fArray) and isinstance(pts[0], Gf.Vec3f)\n\nlayer = stage.GetRootLayer()                         # Sdf layer\nspec = layer.GetPrimAtPath(\"/Robot/Base\")\nprint(type(spec).__name__, spec.typeName)            # PrimSpec Mesh\n\ntry:\n    stage.GetPrimAtPath(\"/Robot/Base\").GetAttribute(\"points\").Set(\"oops\")\nexcept Tf.ErrorException as err:\n    print(\"Tf.ErrorException raised\")\n",
   "explanationKo": "UsdGeom(스키마) → Usd(합성 결과) → Vt/Gf(값) → Sdf(레이어 스펙) 순서로 각 라이브러리가 무엇을 돌려주는지 확인합니다. 잘못된 타입으로 Set하면 Tf.ErrorException이 발생합니다."},
  {"id": "PCX-M01-01-b", "language": "python", "title": "Default traversal versus TraverseAll",
   "code": "from pxr import Usd\n\nstage = Usd.Stage.CreateInMemory()\nstage.DefinePrim(\"/Robot/Arm\")\nstage.CreateClassPrim(\"/_class_Robot\")\nstage.OverridePrim(\"/Fixes\")\nstage.DefinePrim(\"/OldRobot\").SetActive(False)\n\nprint([str(p.GetPath()) for p in stage.Traverse()])\n# ['/Robot', '/Robot/Arm']\nprint([str(p.GetPath()) for p in stage.TraverseAll()])\n# ['/Robot', '/Robot/Arm', '/_class_Robot', '/Fixes', '/OldRobot']\n",
   "explanationKo": "class 프림, over만 있는 프림, 비활성 프림은 기본 Traverse()에 나타나지 않습니다. 검증 도구나 인스펙터를 만들 때는 의도한 순회 조건을 명시해야 합니다."}
],
"roboticsUseCaseKo": {"title": "로봇 셀 스테이지 점검 스크립트", "description": "로봇 셀 USD를 받아 링크·센서 프림을 나열하는 점검 스크립트를 만들 때, 기본 Traverse()만 쓰면 비활성화된 예비 그리퍼나 over로만 남은 수정 사항이 빠집니다. 목적(렌더링 대상 확인인지, 파일 전체 감사인지)에 따라 순회 조건을 고릅니다."},
"commonMistakesKo": [
  "Sdf API로 읽으면 합성 결과가 나온다고 생각함 (Sdf는 레이어 하나의 내용만 봄)",
  "stage.Traverse()가 모든 프림을 돌려준다고 가정함",
  "usd-core만 설치하고 usdview, usdcat이 있을 것이라 기대함",
  "Tf.ErrorException을 잡지 않아 배치 스크립트 전체가 중단됨"
],
"summaryKo": [
  "Tf·Gf·Vt(기반) → Sdf·Pcp·Ar(씬 기술·합성·해석) → Usd(합성된 스테이지) → 스키마 라이브러리 순서로 쌓여 있습니다.",
  "Usd는 합성 결과를 읽고, Sdf는 레이어 하나의 스펙을 봅니다.",
  "Traverse()의 기본 조건은 active·loaded·defined·non-abstract입니다.",
  "usd-core에는 usdview와 CLI 도구가 없습니다."
],
"confusingTermsKo": [
  {"terms": ["Usd.Prim", "Sdf.PrimSpec"], "differenceKo": "Usd.Prim은 여러 레이어가 합성된 결과의 프림, Sdf.PrimSpec은 레이어 하나 안에 적힌 프림 기술(오피니언 묶음)입니다."},
  {"terms": ["Traverse()", "TraverseAll()"], "differenceKo": "Traverse()는 기본 조건으로 걸러서, TraverseAll()은 over·class·비활성 프림까지 모두 순회합니다."}
],
"examPhrasesKo": [
  {"en": "default predicate", "ko": "기본 순회 조건 (active, loaded, defined, non-abstract)"},
  {"en": "composed stage", "ko": "합성된 스테이지"},
  {"en": "spec", "ko": "레이어에 기록된 개별 기술 단위 (PrimSpec, AttributeSpec)"}
],
"sourceIds": ["PSRC-LO-MODULES", "PSRC-LO-TRAVERSAL", "PSRC-API-STAGE", "PSRC-API-PRIM", "PSRC-USDVIEW"],
"labIds": ["LAB01"]
})

LESSONS.append({
"id": "PL-M01-02",
"title": "Stage vs layer editing: Usd and Sdf APIs, edit targets",
"titleKo": "스테이지 편집과 레이어 편집: Usd·Sdf API, 에디트 타깃",
"difficulty": "Intermediate", "estimatedMinutes": 45,
"taskIds": ["P5.4", "P1.1"],
"prerequisiteLessonIds": ["PL-M01-01"],
"associateLessonIds": ["L-D1-01", "L-D2-05"],
"summaryEn": "Usd-level edits are written to the stage's current edit target, which is the root layer by default. To change which opinion wins you either author in a stronger layer, remove the stronger opinion, or reorder layers. Sdf-level edits write specs directly into a chosen layer and are the fast path for bulk authoring.",
"keyPointsEn": [
  "Usd.Attribute.Set() writes an opinion into the current edit target layer; reads always return the composed (strongest) value.",
  "The edit target must belong to the stage's local layer stack; targeting an unrelated layer raises an error.",
  "Usd.EditContext temporarily switches the edit target inside a with-block.",
  "Writing into a weaker layer does not change the result if a stronger layer already has an opinion.",
  "Clearing the strongest opinion (Clear / ClearDefault) lets the next-strongest opinion win; Block() authors an explicit 'no value' opinion.",
  "Sdf.CreatePrimInLayer and Sdf.AttributeSpec author specs directly in a layer without going through the composed stage.",
  "GetPrimStack() and GetPropertyStack() list the contributing specs from strongest to weakest."
],
"explanationKo": "Usd API로 값을 쓰면 그 값은 \"스테이지\"가 아니라 특정 레이어에 기록됩니다. 그 레이어가 에디트 타깃(edit target)이며 기본값은 루트 레이어입니다. 읽기는 언제나 합성 결과, 즉 가장 강한 오피니언을 돌려줍니다. 이 비대칭을 이해하지 못하면 \"Set()은 성공했는데 값이 안 바뀐다\"는 상황을 만나게 됩니다.\n\n시험 과제 1.1 \"Change the strength of an opinion\"은 바로 이것을 다룹니다. 오피니언의 강도는 값 자체가 아니라 그 오피니언이 어느 레이어·어느 아크에 있는지로 정해집니다. 강도를 바꾸는 방법은 세 가지입니다. (1) 더 강한 레이어(예: 세션 레이어, 서브레이어 목록 앞쪽 레이어)로 에디트 타깃을 옮겨 다시 쓴다. (2) 더 강한 레이어에 있는 기존 오피니언을 Clear()로 지워 다음 오피니언이 이기게 한다. (3) 레이어 순서 자체(subLayerPaths 순서)를 바꾼다. 약한 레이어에 아무리 써도 더 강한 오피니언이 있으면 결과는 바뀌지 않습니다.\n\n에디트 타깃은 stage.SetEditTarget(layer) 또는 with Usd.EditContext(stage, layer): 블록으로 바꿉니다. 대상 레이어는 반드시 스테이지의 로컬 레이어 스택(루트 레이어, 세션 레이어, 그 서브레이어들)에 속해야 하며, 관계없는 레이어를 지정하면 오류가 납니다. 배리언트 안이나 레퍼런스된 레이어로 편집을 보내는 고급 에디트 타깃도 있지만, 이것은 PM03·PM04에서 다룹니다.\n\nClear()와 Block()은 다릅니다. Clear()는 현재 에디트 타깃 레이어에서 오피니언을 지우므로 약한 오피니언이 다시 보입니다. Block()은 \"값 없음\"이라는 오피니언을 새로 써서 약한 오피니언까지 가립니다.\n\nSdf API는 합성 과정을 거치지 않고 레이어에 스펙을 직접 씁니다. Sdf.CreatePrimInLayer(layer, path)로 프림 스펙을 만들고 Sdf.AttributeSpec으로 어트리뷰트를 추가합니다. 수천 개의 프림을 한 번에 만드는 컨버터나 임포터에서 자주 쓰며, Sdf.ChangeBlock과 함께 쓰면 변경 알림 비용을 크게 줄일 수 있습니다(PM08에서 자세히 다룹니다). 반대로 스키마의 fallback 값이나 합성 결과를 확인해야 하는 일에는 Usd API가 맞습니다.\n\n어떤 오피니언이 왜 이겼는지는 prim.GetPrimStack()과 attr.GetPropertyStack()으로 확인합니다. 둘 다 강한 것부터 약한 것 순서로 스펙 목록을 돌려줍니다.",
"keyTerms": [
  {"term": "Edit target", "ko": "에디트 타깃", "definitionKo": "Usd API의 쓰기가 기록되는 레이어(와 경로 매핑). 기본값은 루트 레이어."},
  {"term": "Usd.EditContext", "ko": "에디트 컨텍스트", "definitionKo": "with 블록 안에서만 에디트 타깃을 바꾸는 도구."},
  {"term": "Local layer stack", "ko": "로컬 레이어 스택", "definitionKo": "세션 레이어, 루트 레이어와 그 서브레이어들로 이루어진 스택."},
  {"term": "Clear vs Block", "ko": "지우기와 차단", "definitionKo": "Clear는 오피니언 삭제, Block은 '값 없음' 오피니언 작성."},
  {"term": "Prim stack", "ko": "프림 스택", "definitionKo": "한 프림에 기여하는 PrimSpec 목록. 강한 순서."}
],
"codeExamples": [
  {"id": "PCX-M01-02-a", "language": "python", "title": "Edit targets decide where an opinion lands",
   "code": "from pxr import Usd, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nroot = stage.GetRootLayer()\nweak = Sdf.Layer.CreateAnonymous(\"weak\")\nroot.subLayerPaths.append(weak.identifier)\n\nattr = stage.DefinePrim(\"/Arm\").CreateAttribute(\"maxSpeed\", Sdf.ValueTypeNames.Float)\nattr.Set(1.0)                                   # root layer (edit target by default)\n\nwith Usd.EditContext(stage, weak):\n    attr.Set(9.0)                               # lands in the weaker sublayer\nprint(attr.Get())                               # 1.0: root is stronger\n\nattr.Clear()                                    # remove the root-layer opinion\nprint(attr.Get())                               # 9.0: next-strongest wins\n\nwith Usd.EditContext(stage, stage.GetSessionLayer()):\n    attr.Set(0.5)                               # session layer is strongest\nprint(attr.Get())                               # 0.5\nprint([s.layer.identifier.split(':')[-1] for s in attr.GetPropertyStack()])\n",
   "explanationKo": "같은 Set() 호출이라도 에디트 타깃에 따라 결과가 달라집니다. 세션 레이어 > 루트 레이어 > 서브레이어 순서로 강합니다."},
  {"id": "PCX-M01-02-b", "language": "python", "title": "Authoring specs directly with Sdf",
   "code": "from pxr import Sdf, Usd\n\nlayer = Sdf.Layer.CreateAnonymous(\"links\")\nwith Sdf.ChangeBlock():\n    for i in range(3):\n        spec = Sdf.CreatePrimInLayer(layer, f\"/Robot/Link{i}\")\n        spec.specifier = Sdf.SpecifierDef\n        spec.typeName = \"Xform\"\n        mass = Sdf.AttributeSpec(spec, \"sss:massKg\", Sdf.ValueTypeNames.Double)\n        mass.default = 1.5 + i\n\nstage = Usd.Stage.Open(layer)\nprint([str(p.GetPath()) for p in stage.Traverse()])          # []\nprint(stage.GetPrimAtPath(\"/Robot/Link2\").GetAttribute(\"sss:massKg\").Get())   # 3.5\n\nlayer.GetPrimAtPath(\"/Robot\").specifier = Sdf.SpecifierDef   # fix the parent\nprint([str(p.GetPath()) for p in stage.Traverse()])\n# ['/Robot', '/Robot/Link0', '/Robot/Link1', '/Robot/Link2']\n",
   "explanationKo": "Sdf.CreatePrimInLayer는 없는 부모 경로(/Robot)를 over 스펙으로 자동 생성합니다. 기본 Traverse()는 정의되지 않은(over) 프림에서 가지치기를 하므로 그 아래의 def 자식까지 모두 건너뜁니다. 값은 경로로 직접 읽을 수 있지만, 순회에 나타나게 하려면 부모의 specifier를 def로 바꿔야 합니다."}
],
"roboticsUseCaseKo": {"title": "시뮬레이션 튜닝 값을 세션 레이어에 임시 적용", "description": "조인트 최대 속도를 실험적으로 바꿔 볼 때 원본 로봇 에셋 레이어를 건드리지 않고 세션 레이어에 오피니언을 써서 즉시 확인합니다. 결과가 좋으면 팀이 합의한 튜닝 레이어로 에디트 타깃을 바꿔 다시 기록합니다."},
"commonMistakesKo": [
  "약한 서브레이어에 값을 쓰고 결과가 바뀌지 않는 이유를 찾지 못함",
  "Clear()와 Block()을 같은 것으로 생각함",
  "로컬 레이어 스택에 없는 레이어를 에디트 타깃으로 지정함",
  "Sdf.CreatePrimInLayer가 만든 부모가 def라고 가정함 (실제로는 over라서 기본 순회에서 하위 전체가 빠짐)"
],
"summaryKo": [
  "Usd API의 쓰기는 에디트 타깃 레이어에, 읽기는 합성 결과에서 일어납니다.",
  "오피니언 강도를 바꾸려면 강한 레이어에 쓰거나, 강한 오피니언을 지우거나, 레이어 순서를 바꿉니다.",
  "Clear는 지우기, Block은 '값 없음' 오피니언 작성입니다.",
  "Sdf API는 레이어에 스펙을 직접 쓰는 대량 작성용 경로입니다."
],
"confusingTermsKo": [
  {"terms": ["Clear()", "Block()"], "differenceKo": "Clear()는 현재 에디트 타깃의 오피니언을 없애 약한 값이 다시 보이게 하고, Block()은 약한 값까지 가리는 차단 오피니언을 씁니다."},
  {"terms": ["Root layer", "Session layer"], "differenceKo": "세션 레이어는 루트 레이어보다 강하며 보통 저장하지 않는 임시 편집에 씁니다."}
],
"examPhrasesKo": [
  {"en": "edit target", "ko": "편집이 기록될 레이어"},
  {"en": "stronger opinion", "ko": "더 강한 오피니언"},
  {"en": "author a spec directly", "ko": "레이어에 스펙을 직접 작성"}
],
"sourceIds": ["PSRC-LO-EDITTARGET", "PSRC-API-EDITTARGET", "PSRC-LO-VALUERES", "PSRC-API-STAGE"],
"labIds": ["LAB01", "LAB02"]
})

LESSONS.append({
"id": "PL-M01-03",
"title": "Retrieving properties and choosing value types",
"titleKo": "프로퍼티 조회와 값 타입 선택",
"difficulty": "Intermediate", "estimatedMinutes": 40,
"taskIds": ["P5.4", "P5.2"],
"prerequisiteLessonIds": ["PL-M01-02"],
"associateLessonIds": ["L-D1-02", "L-D1-05", "L-D1-06"],
"summaryEn": "Retrieving properties means knowing the difference between defined, authored and fallback values, and between missing and invalid objects. Choosing a value type means picking the right scalar or array type, precision and role (point, vector, normal, color) so that consumers interpret the data correctly.",
"keyPointsEn": [
  "GetAttribute(name) on a missing attribute returns an invalid object that evaluates to False; check it before calling Get().",
  "HasAuthoredValue() is False for a schema fallback, while HasValue() and Get() still return the fallback (e.g. Mesh subdivisionScheme = catmullClark).",
  "GetProperties(), GetAuthoredProperties(), GetPropertyNames() and GetPropertiesInNamespace() list properties with different filters.",
  "Point3f, Vector3f, Normal3f and Color3f share the float3 storage type but carry different roles that tell consumers how to transform or display them.",
  "Use token for a fixed set of identifiers, string for free text, and asset for file paths that must be resolved by Ar.",
  "Use double precision for transforms and world-scale values; geometry points are float (point3f[]).",
  "Setting a value of the wrong type raises an error instead of silently converting."
],
"explanationKo": "프로퍼티 조회의 핵심은 \"값이 있다\"의 세 가지 의미를 구분하는 것입니다. 첫째, 정의됨(defined): 어트리뷰트가 스키마에 정의되어 있거나 어딘가에 작성되어 있다. 둘째, 작성됨(authored): 어느 레이어든 실제 오피니언이 있다. 셋째, fallback: 작성된 값은 없지만 스키마가 기본값을 제공한다. 예를 들어 UsdGeom.Mesh의 subdivisionScheme은 아무도 쓰지 않아도 Get()이 catmullClark를 돌려줍니다. 이때 HasAuthoredValue()는 False, HasValue()는 True입니다. 익스포터가 \"작성된 값만 내보낸다\"고 할 때 이 차이가 결과를 바꿉니다.\n\n없는 어트리뷰트를 GetAttribute()로 요청하면 예외 대신 무효(invalid) 객체가 돌아옵니다. 이 객체는 bool로 평가하면 False입니다. 그래서 if attr: 또는 prim.HasAttribute(name)로 먼저 확인합니다. 프로퍼티 목록은 GetProperties()(스키마 정의 + 작성된 것), GetAuthoredProperties()(작성된 것만), GetPropertyNames()(이름만), GetPropertiesInNamespace(\"primvars\")(네임스페이스별)로 필요에 맞게 고릅니다.\n\n값 타입 선택(과제 5.2)은 세 가지 축으로 판단합니다.\n(1) 의미: 정해진 선택지 중 하나면 token(allowedTokens와 함께), 자유 텍스트면 string, 파일 경로면 asset입니다. asset 타입은 Ar 리졸버가 해석하고 패키징 도구가 의존성으로 인식합니다. 경로를 string에 넣으면 이런 혜택이 없습니다.\n(2) 정밀도: 변환(xformOp:translate 등)과 큰 월드 좌표는 double, 메시 점(points)은 float입니다. half는 저장 공간이 중요한 색·가중치 같은 데이터에 씁니다.\n(3) 역할(role): point3f, vector3f, normal3f, color3f는 모두 float3로 저장되지만 역할이 다릅니다. 점은 이동(translation)의 영향을 받고, 벡터와 법선은 받지 않으며, 법선은 비균일 스케일에서 역전치 행렬로 변환되어야 하고, 색은 색 공간 처리 대상입니다. 소비자(렌더러, 변환기)는 이 역할을 보고 처리 방식을 정합니다.\n\n배열이 필요하면 FloatArray, Point3fArray처럼 Array 타입을 씁니다. 시간에 따라 변하지 않아야 하는 값은 variability를 uniform으로 지정합니다. 타입이 맞지 않는 값을 Set()하면 USD는 조용히 변환하지 않고 오류(Python에서는 Tf.ErrorException)를 냅니다.",
"keyTerms": [
  {"term": "Fallback value", "ko": "fallback 값", "definitionKo": "작성된 오피니언이 없을 때 스키마가 제공하는 기본값."},
  {"term": "HasAuthoredValue", "ko": "작성 여부 확인", "definitionKo": "어느 레이어든 실제로 작성된 값이 있는지 확인. fallback은 포함하지 않음."},
  {"term": "Value type name", "ko": "값 타입 이름", "definitionKo": "Sdf.ValueTypeNames.Float3, Point3fArray 등 어트리뷰트의 타입."},
  {"term": "Role", "ko": "역할", "definitionKo": "같은 저장 타입에 붙는 의미 정보(Point, Vector, Normal, Color, TextureCoordinate 등)."},
  {"term": "token / string / asset", "ko": "토큰·문자열·에셋 경로", "definitionKo": "열거형 식별자, 자유 텍스트, 리졸버가 해석하는 파일 경로."},
  {"term": "Invalid object", "ko": "무효 객체", "definitionKo": "존재하지 않는 프림·프로퍼티를 요청했을 때 돌아오는 객체. bool로 False."}
],
"codeExamples": [
  {"id": "PCX-M01-03-a", "language": "python", "title": "Defined, authored and fallback",
   "code": "from pxr import Usd, UsdGeom\n\nstage = Usd.Stage.CreateInMemory()\nmesh = UsdGeom.Mesh.Define(stage, \"/Gripper/Finger\")\nscheme = mesh.GetSubdivisionSchemeAttr()\n\nprint(scheme.Get())                 # catmullClark (schema fallback)\nprint(scheme.HasAuthoredValue())    # False\nprint(scheme.HasValue())            # True\n\nprim = mesh.GetPrim()\nmissing = prim.GetAttribute(\"sss:torque\")\nprint(bool(missing), prim.HasAttribute(\"sss:torque\"))   # False False\n\nprint(len(prim.GetAuthoredProperties()))   # 0: nothing authored yet\nprint(\"points\" in prim.GetPropertyNames())  # True: defined by the schema\n",
   "explanationKo": "스키마가 정의한 프로퍼티는 작성하지 않아도 목록에 나타나고 fallback 값을 가집니다. 작성된 것만 필요하면 GetAuthoredProperties()를 씁니다."},
  {"id": "PCX-M01-03-b", "language": "python", "title": "Same storage, different roles",
   "code": "from pxr import Sdf\n\nfor name in [\"Float3\", \"Point3f\", \"Vector3f\", \"Normal3f\", \"Color3f\"]:\n    t = getattr(Sdf.ValueTypeNames, name)\n    print(f\"{name:9s} storage={t.type.typeName:10s} role={t.role!r}\")\n\nassert Sdf.ValueTypeNames.Point3f.type == Sdf.ValueTypeNames.Float3.type\nassert Sdf.ValueTypeNames.Point3f != Sdf.ValueTypeNames.Float3\n",
   "explanationKo": "다섯 타입 모두 저장 형식은 GfVec3f로 같지만 role이 다릅니다. Float3는 역할이 없습니다(빈 문자열)."},
  {"id": "PCX-M01-03-c", "language": "python", "title": "Choosing types for a robot joint",
   "code": "from pxr import Usd, Sdf\n\nstage = Usd.Stage.CreateInMemory()\njoint = stage.DefinePrim(\"/Robot/Joints/Elbow\")\nmode = joint.CreateAttribute(\"sss:driveMode\", Sdf.ValueTypeNames.Token,\n                             variability=Sdf.VariabilityUniform)\nmode.SetMetadata(\"allowedTokens\", [\"position\", \"velocity\", \"effort\"])\nmode.Set(\"position\")\njoint.CreateAttribute(\"sss:note\", Sdf.ValueTypeNames.String).Set(\"replaced 2026-11\")\njoint.CreateAttribute(\"sss:calibrationFile\", Sdf.ValueTypeNames.Asset).Set(\"./calib/elbow.json\")\njoint.CreateAttribute(\"sss:limitDeg\", Sdf.ValueTypeNames.Double2).Set((-120.0, 120.0))\n\nprint(stage.GetRootLayer().ExportToString())\n",
   "explanationKo": "선택지가 정해진 값은 token + allowedTokens + uniform, 메모는 string, 파일은 asset, 정밀도가 필요한 한계값은 double을 씁니다."}
],
"roboticsUseCaseKo": {"title": "로봇 설명 데이터의 타입 설계", "description": "링크 질량은 double, 조인트 구동 모드는 token(position/velocity/effort), 보정 파일은 asset, 센서 장착 위치는 double3 변환으로 저장합니다. 그러면 시뮬레이터 임포터가 값의 의미를 추측하지 않아도 되고, 패키징 도구가 보정 파일을 의존성으로 함께 수집합니다."},
"commonMistakesKo": [
  "fallback 값을 '작성된 값'으로 착각해 익스포트 결과를 잘못 예측함",
  "GetAttribute() 결과를 확인하지 않고 바로 Get()을 호출함",
  "파일 경로를 string 타입에 저장해 리졸버와 패키징 도구가 인식하지 못함",
  "법선을 float3(역할 없음)나 vector3f로 저장해 변환 처리가 달라짐",
  "열거형 값을 string으로 저장해 오타를 검증하지 못함"
],
"summaryKo": [
  "정의됨·작성됨·fallback을 구분합니다. fallback은 HasAuthoredValue()가 False입니다.",
  "없는 프로퍼티는 무효 객체(False)로 돌아옵니다.",
  "token은 열거형, string은 자유 텍스트, asset은 파일 경로입니다.",
  "point/vector/normal/color는 같은 float3 저장 형식에 다른 역할을 가집니다."
],
"confusingTermsKo": [
  {"terms": ["HasValue()", "HasAuthoredValue()"], "differenceKo": "HasValue()는 fallback을 포함해 값이 있는지, HasAuthoredValue()는 실제 작성된 오피니언이 있는지 봅니다."},
  {"terms": ["token", "string"], "differenceKo": "token은 정해진 식별자(내부적으로 공유되는 문자열), string은 임의의 텍스트입니다."},
  {"terms": ["point3f", "vector3f"], "differenceKo": "point는 위치라서 이동 변환을 받고, vector는 방향이라 이동 변환을 받지 않습니다."}
],
"examPhrasesKo": [
  {"en": "fallback value", "ko": "스키마 기본값"},
  {"en": "role", "ko": "값 타입의 의미 역할"},
  {"en": "precision", "ko": "정밀도 (float vs double)"},
  {"en": "allowedTokens", "ko": "토큰 어트리뷰트에 허용된 값 목록 메타데이터"}
],
"sourceIds": ["PSRC-LO-ATTRIBUTES", "PSRC-API-ATTRIBUTE", "PSRC-API-PRIM", "PSRC-SDF-TYPES", "PSRC-TUT-PROPS"],
"labIds": ["LAB01", "LAB02"]
})

LESSONS.append({
"id": "PL-M01-04",
"title": "Representing custom metadata",
"titleKo": "커스텀 메타데이터 표현",
"difficulty": "Intermediate", "estimatedMinutes": 35,
"taskIds": ["P5.3", "P7.6"],
"prerequisiteLessonIds": ["PL-M01-03"],
"associateLessonIds": ["L-D1-07", "L-D3-05"],
"summaryEn": "Custom metadata can be stored in customData or assetInfo dictionaries without any plugin, in layer-level customLayerData, as namespaced custom attributes when the data is a real (possibly animated) value, or as new registered metadata fields declared in a plugInfo.json. Each option differs in who can read it, how it composes and whether it can vary over time.",
"keyPointsEn": [
  "customData is a dictionary available on prims, properties and layers (customLayerData); no plugin is required.",
  "assetInfo holds asset identity (identifier, name, version) and is read by asset tools.",
  "Dictionary-valued metadata composes key by key: stronger layers override individual keys, other keys survive.",
  "Metadata is never time-sampled; data that changes over time must be an attribute.",
  "Arbitrary new metadata keys must be registered (SdfMetadata in plugInfo.json); the API rejects unregistered keys.",
  "Text layers that contain unregistered metadata still open, but the value is kept as an opaque unregistered value.",
  "Namespacing keys (e.g. 'sss:pipeline:approvedBy') avoids collisions; ':' in SetCustomDataByKey creates nested dictionaries."
],
"explanationKo": "과제 5.3과 7.6은 같은 문장(\"Represent custom metadata\")입니다. 핵심은 \"어디에 저장해야 하는가\"를 판단하는 것입니다. 선택지는 다섯 가지입니다.\n\n1) customData: 프림, 프로퍼티에 붙는 사전(dictionary)입니다. 레이어에는 customLayerData가 있습니다. 플러그인 없이 바로 쓸 수 있어 파이프라인 정보(승인자, 원본 DCC, 변환 도구 버전)를 담기에 가장 쉽습니다.\n2) assetInfo: 에셋의 정체성(identifier, name, version, payloadAssetDependencies)을 담는 표준 사전입니다. 에셋 관리 도구가 읽는 자리이므로 버전·이름 같은 정보는 customData보다 assetInfo가 맞습니다.\n3) 커스텀 어트리뷰트: 값이 시간에 따라 변하거나, 다른 레이어에서 값으로 덮어써야 하거나, 시뮬레이션·렌더링이 실제로 읽어야 하는 데이터라면 메타데이터가 아니라 어트리뷰트입니다. 메타데이터는 타임 샘플을 가질 수 없습니다.\n4) 등록된 메타데이터 필드: prim 자체의 새 메타데이터 키(예: sssReviewer)가 꼭 필요하면 plugInfo.json의 SdfMetadata로 등록합니다. 등록하지 않은 키는 API(SetMetadata)가 거부합니다. 텍스트 레이어에 이미 적혀 있는 미등록 키는 파일은 열리지만 값이 해석되지 않은 UnregisteredValue로만 보존됩니다. 이 레이어를 읽는 모든 도구에 플러그인이 배포되어야 하므로 비용이 큰 선택입니다.\n5) 커스텀 스키마: 여러 필드가 묶인 구조화된 데이터 모델이라면 API 스키마로 정의합니다(PM09).\n\n사전형 메타데이터는 키 단위로 합성됩니다. 약한 레이어의 customData {a:1, c:5}와 강한 레이어의 {b:2, c:9}가 합성되면 결과는 {a:1, b:2, c:9}입니다. 즉 강한 레이어가 사전 전체를 대체하지 않고 겹치는 키만 이깁니다. 반대로 일반 메타데이터(예: kind)는 가장 강한 값 하나가 이깁니다.\n\nSetCustomDataByKey(\"sss:pipeline:approvedBy\", ...)처럼 콜론이 들어간 키는 중첩 사전 {sss: {pipeline: {approvedBy: ...}}}을 만듭니다. 스튜디오 접두사로 네임스페이스를 두면 다른 도구와 충돌하지 않습니다.",
"keyTerms": [
  {"term": "customData", "ko": "커스텀 데이터", "definitionKo": "프림·프로퍼티에 붙는 자유 사전 메타데이터. 플러그인 불필요."},
  {"term": "customLayerData", "ko": "레이어 커스텀 데이터", "definitionKo": "레이어 단위 자유 사전 메타데이터."},
  {"term": "assetInfo", "ko": "에셋 정보", "definitionKo": "identifier, name, version 등 에셋 정체성을 담는 표준 사전."},
  {"term": "SdfMetadata (plugInfo)", "ko": "메타데이터 필드 등록", "definitionKo": "plugInfo.json에서 새 메타데이터 키와 타입을 선언하는 방법."},
  {"term": "Dictionary composition", "ko": "사전 합성", "definitionKo": "사전형 메타데이터가 키 단위로 합성되는 규칙."},
  {"term": "UnregisteredValue", "ko": "미등록 값", "definitionKo": "등록되지 않은 메타데이터를 텍스트 레이어에서 읽었을 때 보존되는 해석되지 않은 값."}
],
"codeExamples": [
  {"id": "PCX-M01-04-a", "language": "python", "title": "customData, assetInfo and layer data",
   "code": "from pxr import Usd\n\nstage = Usd.Stage.CreateInMemory()\nprim = stage.DefinePrim(\"/Robot\")\nprim.SetCustomDataByKey(\"sss:pipeline:approvedBy\", \"lead\")\nprim.SetCustomDataByKey(\"sss:pipeline:sourceTool\", \"cad2usd 1.4\")\nprim.SetAssetInfoByKey(\"name\", \"sss_arm\")\nprim.SetAssetInfoByKey(\"version\", \"2.1.0\")\n\nlayer = stage.GetRootLayer()\nlayer.customLayerData = {\"sss:exportedBy\": \"cad2usd\"}\n\nprint(prim.GetCustomData())\n# {'sss': {'pipeline': {'approvedBy': 'lead', 'sourceTool': 'cad2usd 1.4'}}}\nprint(prim.GetAssetInfo())\nprint(layer.customLayerData)\n\ntry:\n    prim.SetMetadata(\"sssReviewer\", \"lead\")\nexcept Exception:\n    print(\"unregistered metadata key rejected\")\n",
   "explanationKo": "콜론이 들어간 키는 중첩 사전이 됩니다. 미등록 메타데이터 키는 SetMetadata가 거부합니다."},
  {"id": "PCX-M01-04-b", "language": "python", "title": "Dictionary metadata composes per key",
   "code": "from pxr import Sdf, Usd\n\nweak = Sdf.Layer.CreateAnonymous(\"weak\")\nweak.ImportFromString('''#usda 1.0\ndef \"Arm\" (\n    customData = {\n        string owner = \"rigging\"\n        int rev = 1\n    }\n) {}\n''')\nstrong = Sdf.Layer.CreateAnonymous(\"strong\")\nstrong.ImportFromString('''#usda 1.0\nover \"Arm\" (\n    customData = {\n        int rev = 3\n        string reviewer = \"sim\"\n    }\n) {}\n''')\nroot = Sdf.Layer.CreateAnonymous(\"root\")\nroot.subLayerPaths = [strong.identifier, weak.identifier]\nstage = Usd.Stage.Open(root)\nprint(dict(stage.GetPrimAtPath(\"/Arm\").GetCustomData()))\n# {'owner': 'rigging', 'rev': 3, 'reviewer': 'sim'}\n",
   "explanationKo": "강한 레이어가 사전 전체를 대체하지 않습니다. 겹치는 키(rev)만 강한 값이 이기고 나머지 키는 합쳐집니다."}
],
"roboticsUseCaseKo": {"title": "CAD 변환 이력과 로봇 에셋 버전 기록", "description": "CAD에서 변환된 로봇 팔 에셋의 이름·버전은 assetInfo에, 변환 도구 버전과 승인자는 customData의 sss 네임스페이스에 기록합니다. 반면 시뮬레이터가 읽어야 하는 조인트 감쇠값은 메타데이터가 아니라 어트리뷰트로 둡니다."},
"commonMistakesKo": [
  "시간에 따라 변하는 값을 메타데이터에 넣으려 함 (메타데이터는 타임 샘플 불가)",
  "강한 레이어의 customData가 사전 전체를 대체한다고 생각함",
  "plugInfo 등록 없이 새 메타데이터 키를 SetMetadata로 쓰려 함",
  "에셋 버전을 assetInfo가 아닌 임의의 위치에 기록해 에셋 도구가 찾지 못함"
],
"summaryKo": [
  "플러그인 없이 쓸 수 있는 곳은 customData, customLayerData, assetInfo입니다.",
  "시간에 따라 변하거나 소비자가 값으로 읽어야 하는 데이터는 어트리뷰트입니다.",
  "새 메타데이터 키는 plugInfo.json 등록이 필요합니다.",
  "사전형 메타데이터는 키 단위로 합성됩니다."
],
"confusingTermsKo": [
  {"terms": ["customData", "assetInfo"], "differenceKo": "customData는 자유 정보, assetInfo는 에셋 정체성(이름·버전·식별자) 전용 사전입니다."},
  {"terms": ["Metadata", "Attribute"], "differenceKo": "메타데이터는 시간에 따라 변하지 않는 부가 정보, 어트리뷰트는 타임 샘플이 가능한 실제 데이터입니다."}
],
"examPhrasesKo": [
  {"en": "customData dictionary", "ko": "커스텀 데이터 사전"},
  {"en": "registered metadata field", "ko": "등록된 메타데이터 필드"},
  {"en": "composes per key", "ko": "키 단위로 합성"}
],
"sourceIds": ["PSRC-LO-METADATA", "PSRC-LO-ASSETINFO", "PSRC-LO-CUSTOMPROPS", "PSRC-API-PRIM"],
"labIds": ["LAB02"]
})
