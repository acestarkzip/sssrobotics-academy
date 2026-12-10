"""PM02 lesson sources: geometry data and visualization (PL-M02-01 .. PL-M02-05)."""

LESSONS = []

LESSONS.append({
"id": "PL-M02-01",
"title": "Mesh topology, primvars and interpolation",
"titleKo": "메시 토폴로지, primvar와 보간",
"difficulty": "Intermediate", "estimatedMinutes": 45,
"taskIds": ["P5.1", "P8.1"],
"prerequisiteLessonIds": ["PL-M01-03"],
"associateLessonIds": ["L-D1-02", "L-D1-05"],
"summaryEn": "A primvar is an attribute in the 'primvars:' namespace whose interpolation tells renderers how its values map onto the geometry. Adding a primvar correctly means choosing the right type, interpolation and element count for the mesh topology, optionally using indices to share values.",
"keyPointsEn": [
  "Create primvars with UsdGeom.PrimvarsAPI(prim).CreatePrimvar(name, typeName, interpolation); the attribute is named 'primvars:<name>'.",
  "Interpolation defaults to constant when unauthored.",
  "For a polygon mesh: constant = 1 value, uniform = one per face, vertex and varying = one per point, faceVarying = one per face-vertex (sum of faceVertexCounts).",
  "Indexed primvars store unique values once plus a 'primvars:<name>:indices' int array; ComputeFlattened() expands them.",
  "elementSize groups several values per element (default 1).",
  "Only constant-interpolation primvars are inherited by descendant prims (FindPrimvarWithInheritance).",
  "displayColor and displayOpacity are the built-in preview primvars; st (texCoord2f[]) is the conventional UV set, usually faceVarying."
],
"explanationKo": "primvar(primitive variable)는 \"지오메트리 표면 위에 값을 어떻게 펼칠지\"를 아는 어트리뷰트입니다. 일반 어트리뷰트와 다른 점은 이름이 primvars: 네임스페이스에 있고 interpolation(보간) 메타데이터를 가진다는 것입니다. 렌더러와 셰이더는 primvar를 표면 데이터로 읽습니다.\n\n보간 모드는 값의 개수를 결정합니다. 폴리곤 메시 기준으로 정리하면 다음과 같습니다.\n- constant: 프림 전체에 값 1개\n- uniform: 면(face)마다 1개 → 개수 = faceVertexCounts의 길이\n- vertex: 점(point)마다 1개 → 개수 = points 길이. 서브디비전 표면이면 표면 규칙으로 보간\n- varying: 점마다 1개. 표면을 따라 선형 보간 (폴리곤 메시에서는 개수가 vertex와 같음)\n- faceVarying: 면-정점(face-vertex)마다 1개 → 개수 = faceVertexCounts의 합. 같은 점이라도 면마다 다른 값을 가질 수 있어 UV 이음매나 하드 엣지 색에 씁니다.\n보간을 작성하지 않으면 constant로 해석됩니다. 개수가 보간과 맞지 않으면 렌더러가 primvar를 무시하거나 경고를 내므로, primvar를 추가한 뒤 개수를 반드시 검증합니다.\n\n인덱스 primvar는 고유한 값만 저장하고 primvars:<이름>:indices 정수 배열로 참조합니다. 예를 들어 면 1,000개에 색이 3종류뿐이면 값 3개 + 인덱스 1,000개로 표현합니다. 최종 값은 ComputeFlattened()로 펼쳐서 확인합니다. faceVarying UV에서 인덱스는 저장 절약보다 \"어느 면-정점이 같은 UV를 공유하는가\"라는 토폴로지 정보를 표현하는 역할이 큽니다.\n\nprimvar는 상속됩니다. 단, 조상 프림의 constant 보간 primvar만 자손에게 상속됩니다. 그래서 어셈블리 루트에 constant displayColor를 쓰면 그 아래 메시 전체의 기본 색이 됩니다(자식이 자기 값을 가지면 자식이 이김). uniform이나 vertex primvar는 토폴로지에 묶여 있으므로 상속되지 않습니다. PM05에서는 이 성질을 이용해 인스턴스를 깨지 않고 색을 바꿉니다.\n\nAPI로는 UsdGeom.PrimvarsAPI(prim).CreatePrimvar(이름, 타입, 보간)을 씁니다. 같은 이름의 어트리뷰트를 CreateAttribute(\"primvars:x\")로 만들어도 primvar로 인식되지만 보간이 작성되지 않아 constant가 됩니다. 메시의 displayColor는 mesh.CreateDisplayColorPrimvar(interpolation)라는 편의 함수도 있습니다.",
"keyTerms": [
  {"term": "Primvar", "ko": "primvar", "definitionKo": "primvars: 네임스페이스의 어트리뷰트로, 보간 정보를 통해 지오메트리 표면에 값을 매핑."},
  {"term": "Interpolation", "ko": "보간", "definitionKo": "constant, uniform, varying, vertex, faceVarying. 값의 개수와 펼치는 방식을 결정."},
  {"term": "faceVarying", "ko": "면-정점 보간", "definitionKo": "면마다 각 꼭짓점에 별도 값을 주는 보간. 개수 = faceVertexCounts 합."},
  {"term": "Indexed primvar", "ko": "인덱스 primvar", "definitionKo": "고유 값 배열 + indices 배열로 값을 공유하는 primvar."},
  {"term": "elementSize", "ko": "요소 크기", "definitionKo": "보간 단위 하나에 할당되는 값의 개수. 기본 1."},
  {"term": "Primvar inheritance", "ko": "primvar 상속", "definitionKo": "조상의 constant primvar가 자손 프림에 적용되는 규칙."}
],
"codeExamples": [
  {"id": "PCX-M02-01-a", "language": "python", "title": "Interpolation decides the element count",
   "code": "from pxr import Usd, UsdGeom, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nmesh = UsdGeom.Mesh.Define(stage, \"/Plate\")\n# two quads sharing an edge: 6 points, 2 faces, 8 face-vertices\nmesh.CreatePointsAttr([(0,0,0),(1,0,0),(2,0,0),(0,1,0),(1,1,0),(2,1,0)])\nmesh.CreateFaceVertexCountsAttr([4, 4])\nmesh.CreateFaceVertexIndicesAttr([0,1,4,3, 1,2,5,4])\n\nexpected = {\n    \"constant\": 1,\n    \"uniform\": len(mesh.GetFaceVertexCountsAttr().Get()),\n    \"vertex\": len(mesh.GetPointsAttr().Get()),\n    \"varying\": len(mesh.GetPointsAttr().Get()),\n    \"faceVarying\": sum(mesh.GetFaceVertexCountsAttr().Get()),\n}\nprint(expected)   # {'constant': 1, 'uniform': 2, 'vertex': 6, 'varying': 6, 'faceVarying': 8}\n\napi = UsdGeom.PrimvarsAPI(mesh)\npv = api.CreatePrimvar(\"partHealth\", Sdf.ValueTypeNames.FloatArray, UsdGeom.Tokens.uniform)\npv.Set([1.0, 0.4])\nassert len(pv.Get()) == expected[pv.GetInterpolation()]\nprint(pv.GetAttr().GetName(), pv.GetInterpolation())   # primvars:partHealth uniform\n",
   "explanationKo": "면 2개, 점 6개, 면-정점 8개인 메시에서 보간별 필요한 값 개수를 계산하고, 작성한 primvar의 개수가 맞는지 검사합니다."},
  {"id": "PCX-M02-01-b", "language": "python", "title": "Indexed primvar and inheritance",
   "code": "from pxr import Usd, UsdGeom, Sdf, Vt\n\nstage = Usd.Stage.CreateInMemory()\nroot = UsdGeom.Xform.Define(stage, \"/Robot\")\nbody = UsdGeom.Mesh.Define(stage, \"/Robot/Body\")\nbody.CreateFaceVertexCountsAttr([4, 4, 4, 4])\n\n# 4 faces, 2 unique colors\ncolors = UsdGeom.PrimvarsAPI(body).CreatePrimvar(\n    \"displayColor\", Sdf.ValueTypeNames.Color3fArray, UsdGeom.Tokens.uniform)\ncolors.Set([(1, 0.5, 0), (0.2, 0.2, 0.2)])\ncolors.SetIndices(Vt.IntArray([0, 1, 1, 0]))\nprint(colors.IsIndexed(), len(colors.ComputeFlattened()))   # True 4\n\n# a constant primvar on the ancestor is inherited, a uniform one is not\nroot_api = UsdGeom.PrimvarsAPI(root)\nroot_api.CreatePrimvar(\"sss:team\", Sdf.ValueTypeNames.String).Set(\"blue\")\nroot_api.CreatePrimvar(\"sss:faceTag\", Sdf.ValueTypeNames.IntArray,\n                       UsdGeom.Tokens.uniform).Set([1, 2, 3, 4])\nbody_api = UsdGeom.PrimvarsAPI(body)\nprint(bool(body_api.FindPrimvarWithInheritance(\"sss:team\")))     # True\nprint(bool(body_api.FindPrimvarWithInheritance(\"sss:faceTag\")))  # False\n",
   "explanationKo": "인덱스로 값 2개를 면 4개에 공유합니다. 조상의 constant primvar(sss:team)는 자손에게 상속되지만 uniform primvar는 상속되지 않습니다."}
],
"roboticsUseCaseKo": {"title": "센서 시뮬레이션용 의미(semantic) 데이터", "description": "로봇 그리퍼 메시의 면마다 접촉 패드 여부를 uniform primvar(sss:contactPad)로 기록하고, 링크별 팀 색은 어셈블리 루트의 constant displayColor로 지정합니다. 합성 데이터 생성 시 렌더러가 primvar를 읽어 분할(segmentation) 마스크를 만들 수 있습니다."},
"commonMistakesKo": [
  "보간을 지정하지 않아 constant로 해석되는데 값은 점 개수만큼 넣음",
  "faceVarying 값 개수를 점 개수로 계산함 (면-정점 개수가 맞음)",
  "uniform이나 vertex primvar가 자식 프림에 상속될 것이라 기대함",
  "인덱스 primvar를 Get()으로 읽고 펼쳐진 값이라고 생각함 (ComputeFlattened 필요)"
],
"summaryKo": [
  "primvar = primvars: 네임스페이스 어트리뷰트 + 보간.",
  "보간별 개수: constant 1, uniform 면 수, vertex/varying 점 수, faceVarying 면-정점 수.",
  "인덱스 primvar는 ComputeFlattened()로 최종 값을 얻습니다.",
  "조상의 constant primvar만 상속됩니다."
],
"confusingTermsKo": [
  {"terms": ["vertex", "varying"], "differenceKo": "둘 다 점마다 값 1개지만, vertex는 서브디비전 표면 규칙으로, varying은 선형으로 보간합니다."},
  {"terms": ["vertex", "faceVarying"], "differenceKo": "vertex는 점마다 1개, faceVarying은 면마다 각 꼭짓점에 1개라 같은 점이 면마다 다른 값을 가질 수 있습니다."}
],
"examPhrasesKo": [
  {"en": "interpolation", "ko": "primvar 값이 표면에 매핑되는 방식"},
  {"en": "face-vertex", "ko": "면의 각 꼭짓점 (faceVarying 단위)"},
  {"en": "flattened value", "ko": "인덱스를 적용해 펼친 최종 값"},
  {"en": "inherited primvar", "ko": "조상에서 상속된 primvar"}
],
"sourceIds": ["PSRC-LO-PRIMVARS", "PSRC-API-PRIMVAR", "PSRC-API-PRIMVARSAPI", "PSRC-UG-PRIMVARS", "PSRC-API-MESH"],
"labIds": ["LAB03"]
})

LESSONS.append({
"id": "PL-M02-02",
"title": "Extents and bounds after point edits",
"titleKo": "포인트 수정 후 extent와 바운드",
"difficulty": "Intermediate", "estimatedMinutes": 30,
"taskIds": ["P5.6"],
"prerequisiteLessonIds": ["PL-M02-01"],
"associateLessonIds": ["L-D1-05", "L-D3-07"],
"summaryEn": "extent is an authored float3[2] bounding box of a gprim in its own local space, not including its transform. Bounds computations such as UsdGeom.BBoxCache trust the authored extent, so after editing points you must recompute and re-author extent, at the same time samples as the points.",
"keyPointsEn": [
  "extent = [(minX, minY, minZ), (maxX, maxY, maxZ)] in the prim's local space; the prim's own transform is not applied.",
  "UsdGeom.BBoxCache uses the authored extent of point-based prims; a stale extent produces wrong world bounds, culling and camera framing.",
  "Recompute with UsdGeom.PointBased.ComputeExtent(points) or UsdGeom.Boundable.ComputeExtentFromPlugins(prim, time).",
  "Points and Curves need widths for a correct extent; use the schema-specific ComputeExtent or the plugin path.",
  "If points are time-sampled, author extent at the same time samples; a single default extent is stale at other times.",
  "Intrinsic shapes (Cube, Sphere, ...) also have extents that must match their size or radius when those change."
],
"explanationKo": "과제 5.6 \"Update the extent attribute of a mesh after having updated its points\"는 간단해 보이지만 실무에서 매우 자주 틀립니다.\n\nextent는 Boundable 프림(메시, 포인트, 커브, 기본 도형 등)의 로컬 공간 경계 상자입니다. 값은 float3 두 개, 즉 최소점과 최대점입니다. 프림 자신의 변환(xformOp)은 포함하지 않습니다. 변환은 월드 바운드를 계산할 때 따로 적용됩니다.\n\n왜 중요할까요? UsdGeom.BBoxCache 같은 바운드 계산과 이를 쓰는 뷰포트·렌더러는 매번 점을 모두 훑지 않고 작성된 extent를 믿습니다. 점을 옮긴 뒤 extent를 갱신하지 않으면 바운드는 예전 크기 그대로입니다. 그 결과 \"카메라 프레이밍이 이상하다\", \"객체가 화면 끝에서 갑자기 사라진다(컬링)\", \"충돌 영역 계산이 틀린다\" 같은 증상이 나타납니다. 즉 extent 문제는 PD5와 PD6의 '예상과 다른 시각 결과' 원인이기도 합니다.\n\n갱신 방법은 두 가지입니다. UsdGeom.PointBased.ComputeExtent(points)는 점 배열에서 바로 계산합니다. UsdGeom.Boundable.ComputeExtentFromPlugins(prim, time)은 프림 타입에 맞게 등록된 계산 함수를 호출하므로 Points(widths 반영), Curves, Cube(size) 등 다양한 타입을 한 코드로 처리할 수 있습니다. 둘 다 작성된 extent가 아니라 현재 지오메트리에서 새로 계산한다는 점이 BBoxCache와 다릅니다.\n\n애니메이션되는 점(타임 샘플)이라면 extent도 같은 시간에 타임 샘플로 작성해야 합니다. 기본값(default) extent 하나만 있으면 다른 시간에서는 틀린 바운드가 됩니다. Points 프림은 점 반지름(widths)까지 포함해야 하므로 점 좌표만으로 계산하면 경계가 작게 나옵니다.\n\n좋은 익스포터와 컨버터는 점을 쓸 때 항상 extent도 함께 씁니다. 검증기(PM07)에서는 \"작성된 extent == 다시 계산한 extent\"를 규칙으로 둡니다.",
"keyTerms": [
  {"term": "extent", "ko": "extent (로컬 경계 상자)", "definitionKo": "Boundable 프림의 로컬 공간 최소·최대점. 자신의 변환은 미포함."},
  {"term": "Boundable", "ko": "Boundable 스키마", "definitionKo": "extent를 가지는 프림의 기반 스키마."},
  {"term": "BBoxCache", "ko": "바운드 캐시", "definitionKo": "월드·로컬 바운드를 계산하고 캐시하는 UsdGeom 도구. 작성된 extent를 사용."},
  {"term": "ComputeExtentFromPlugins", "ko": "플러그인 extent 계산", "definitionKo": "프림 타입별 등록 함수로 extent를 새로 계산하는 API."},
  {"term": "widths", "ko": "widths (점 폭)", "definitionKo": "Points·Curves의 지름 값. extent 계산에 포함되어야 함."}
],
"codeExamples": [
  {"id": "PCX-M02-02-a", "language": "python", "title": "A stale extent breaks world bounds",
   "code": "from pxr import Usd, UsdGeom\n\nstage = Usd.Stage.CreateInMemory()\narm = UsdGeom.Xform.Define(stage, \"/Arm\")\nUsdGeom.XformCommonAPI(arm).SetTranslate((10, 0, 0))\nlink = UsdGeom.Mesh.Define(stage, \"/Arm/Link\")\nlink.CreatePointsAttr([(0, 0, 0), (1, 0, 0), (1, 1, 0)])\nlink.CreateFaceVertexCountsAttr([3]); link.CreateFaceVertexIndicesAttr([0, 1, 2])\nlink.CreateExtentAttr(UsdGeom.PointBased.ComputeExtent(link.GetPointsAttr().Get()))\n\nlink.GetPointsAttr().Set([(0, 0, 0), (4, 0, 0), (4, 2, 0)])     # link got longer\ncache = UsdGeom.BBoxCache(Usd.TimeCode.Default(), [UsdGeom.Tokens.default_])\nprint(cache.ComputeWorldBound(link.GetPrim()).ComputeAlignedRange())  # stale: max (11, 1, 0)\n\nlink.GetExtentAttr().Set(\n    UsdGeom.Boundable.ComputeExtentFromPlugins(link, Usd.TimeCode.Default()))\ncache.Clear()\nprint(cache.ComputeWorldBound(link.GetPrim()).ComputeAlignedRange())  # max (14, 2, 0)\n",
   "explanationKo": "점을 늘려도 extent를 갱신하기 전에는 BBoxCache가 예전 경계를 돌려줍니다. extent는 로컬 값이고, 월드 바운드에는 부모 변환(+10)이 더해집니다."},
  {"id": "PCX-M02-02-b", "language": "python", "title": "Animated points need animated extents; points need widths",
   "code": "from pxr import Usd, UsdGeom\n\nstage = Usd.Stage.CreateInMemory()\nm = UsdGeom.Mesh.Define(stage, \"/Gripper/Jaw\")\nsamples = {1: [(0, 0, 0), (1, 1, 1)], 24: [(0, 0, 0), (1, 3, 1)]}\nfor t, pts in samples.items():\n    m.GetPointsAttr().Set(pts, t)\n    m.GetExtentAttr().Set(UsdGeom.PointBased.ComputeExtent(pts), t)\nprint(m.GetExtentAttr().GetTimeSamples())       # [1.0, 24.0]\nprint(m.GetExtentAttr().Get(24))                # [(0, 0, 0), (1, 3, 1)]\n\ncloud = UsdGeom.Points.Define(stage, \"/Lidar/Hits\")\ncloud.CreatePointsAttr([(0, 0, 0), (2, 0, 0)])\ncloud.CreateWidthsAttr([0.5, 0.5])\nprint(UsdGeom.PointBased.ComputeExtent(cloud.GetPointsAttr().Get()))   # ignores widths\nprint(UsdGeom.Boundable.ComputeExtentFromPlugins(cloud, Usd.TimeCode.Default()))\n# [(-0.25, -0.25, -0.25), (2.25, 0.25, 0.25)]\n",
   "explanationKo": "타임 샘플마다 extent를 함께 씁니다. Points는 widths를 반영해야 하므로 플러그인 경로(또는 UsdGeom.Points.ComputeExtent(points, widths))를 씁니다."}
],
"roboticsUseCaseKo": {"title": "변형되는 소프트 그리퍼와 라이다 점군", "description": "시뮬레이션 결과로 소프트 그리퍼 메시의 점이 프레임마다 바뀌어 USD로 캐시할 때, 각 프레임에 extent를 같이 기록해야 뷰어와 합성 데이터 렌더러가 객체를 잘못 컬링하지 않습니다. 라이다 점군(Points)은 점 폭을 포함한 extent를 써야 합니다."},
"commonMistakesKo": [
  "점을 수정한 뒤 extent를 갱신하지 않음",
  "extent에 부모나 자기 변환을 적용한 월드 좌표를 기록함",
  "애니메이션 점에 기본값 extent 하나만 기록함",
  "Points의 widths를 빼고 extent를 계산함",
  "BBoxCache가 매번 점을 다시 계산한다고 생각함"
],
"summaryKo": [
  "extent는 로컬 공간 경계 상자이며 자신의 변환은 포함하지 않습니다.",
  "BBoxCache는 작성된 extent를 믿으므로 점 수정 후 반드시 갱신합니다.",
  "ComputeExtentFromPlugins는 타입별 규칙(widths 등)을 반영해 새로 계산합니다.",
  "점이 애니메이션되면 extent도 같은 시간에 기록합니다."
],
"confusingTermsKo": [
  {"terms": ["extent", "world bound"], "differenceKo": "extent는 프림 로컬 공간의 저장된 값, 월드 바운드는 조상 변환까지 적용해 계산한 결과입니다."},
  {"terms": ["PointBased.ComputeExtent", "Boundable.ComputeExtentFromPlugins"], "differenceKo": "앞의 것은 점 배열만 사용하고, 뒤의 것은 프림 타입별 등록 함수로 widths·size 등을 반영합니다."}
],
"examPhrasesKo": [
  {"en": "stale extent", "ko": "갱신되지 않은 extent"},
  {"en": "local space", "ko": "프림 자신의 좌표 공간"},
  {"en": "bounds computation", "ko": "경계 계산"}
],
"sourceIds": ["PSRC-API-BOUNDABLE", "PSRC-API-BBOXCACHE", "PSRC-API-MESH"],
"labIds": ["LAB03"]
})

LESSONS.append({
"id": "PL-M02-03",
"title": "UsdPreviewSurface materials and binding",
"titleKo": "UsdPreviewSurface 머티리얼과 바인딩",
"difficulty": "Intermediate", "estimatedMinutes": 40,
"taskIds": ["P8.2", "P8.3"],
"prerequisiteLessonIds": ["PL-M02-01"],
"associateLessonIds": ["L-D4-02", "L-D4-03", "L-D1-05"],
"summaryEn": "A UsdShade Material encapsulates a shading network; its outputs:surface connects to a Shader whose info:id is UsdPreviewSurface. Geometry is bound to the material through the material:binding relationship authored by UsdShadeMaterialBindingAPI, which should be applied to the bound prim. Bindings are inherited down namespace and can be qualified by purpose.",
"keyPointsEn": [
  "UsdPreviewSurface is a portable surface shader identified by info:id = 'UsdPreviewSurface'; its inputs include diffuseColor (default 0.18 grey), roughness (0.5), metallic (0), opacity (1) and ior (1.5).",
  "The Material's outputs:surface must be connected to the shader's outputs:surface.",
  "Apply MaterialBindingAPI and call Bind(material); this authors the 'material:binding' relationship and records the API schema.",
  "A binding on an ancestor applies to descendants that have no binding of their own; bindMaterialAs = strongerThanDescendants lets the ancestor win.",
  "Material purpose: allPurpose (default), preview and full; ComputeBoundMaterial(purpose) resolves the effective material.",
  "GeomSubset with familyName 'materialBind' binds different materials to groups of faces.",
  "Bind to a Material prim, never directly to a Shader."
],
"explanationKo": "시각화 영역(PD8)의 중심은 UsdPreviewSurface입니다. 이것은 어떤 렌더러에서나 \"대략 같은 모습\"을 보장하기 위한 이식 가능한 표면 셰이더 규격입니다. 렌더러마다 고급 머티리얼(MaterialX, MDL 등)이 달라도 UsdPreviewSurface는 공통으로 해석할 수 있어 에셋 미리보기와 교환에 쓰입니다.\n\n구조는 세 단계입니다.\n1) Material 프림: 셰이딩 네트워크를 감싸는 컨테이너입니다. outputs:surface 출력을 가집니다.\n2) Shader 프림: info:id = \"UsdPreviewSurface\". inputs:diffuseColor, inputs:roughness, inputs:metallic 등을 갖고 outputs:surface를 냅니다. 입력을 쓰지 않으면 규격 기본값(diffuseColor 0.18 회색, roughness 0.5, metallic 0, opacity 1, ior 1.5)이 적용됩니다.\n3) 연결: Material의 outputs:surface → Shader의 outputs:surface. 이 연결이 없으면 머티리얼은 빈 껍데기입니다.\n셰이더는 보통 Material 프림 아래에 둡니다(캡슐화). 그래야 머티리얼을 레퍼런스할 때 네트워크 전체가 함께 이동합니다.\n\n바인딩(과제 8.3)은 메시에 UsdShade.MaterialBindingAPI를 적용(Apply)하고 Bind(material)를 호출하는 것입니다. 그러면 rel material:binding = </Looks/Steel>이 작성되고 apiSchemas에 MaterialBindingAPI가 기록됩니다. OpenUSD는 바인딩이 있는 프림에 이 API 스키마가 적용되어 있기를 요구하는 방향으로 바뀌어 왔습니다. usd-core 26.11에서는 API 없이 관계만 있으면 경고를 출력하고 바인딩은 해석합니다. 향후 엄격해질 수 있으므로 항상 Apply를 사용합니다.\n\n바인딩은 네임스페이스를 따라 상속됩니다. 어셈블리 루트에 바인딩하면 자기 바인딩이 없는 모든 자손이 그 머티리얼을 씁니다. 기본 규칙은 자손의 바인딩이 이기는 것(weakerThanDescendants)이고, 조상 바인딩에 bindMaterialAs = strongerThanDescendants를 지정하면 조상이 이깁니다. 용도(purpose)는 allPurpose(기본), preview(빠른 미리보기), full(최종 렌더)이 있습니다. 렌더러는 자기 용도의 바인딩을 먼저 찾고, 없으면 allPurpose를 씁니다. 최종 결과는 ComputeBoundMaterial(purpose)로 확인합니다.\n\n면마다 다른 머티리얼이 필요하면 GeomSubset(familyName = \"materialBind\")으로 면 인덱스 묶음을 만들고 각 서브셋에 바인딩합니다. 바인딩 대상은 반드시 Material 프림이어야 하며 Shader를 직접 가리키면 무효입니다.",
"keyTerms": [
  {"term": "UsdPreviewSurface", "ko": "UsdPreviewSurface", "definitionKo": "렌더러 간 이식 가능한 표준 표면 셰이더 규격."},
  {"term": "Material", "ko": "머티리얼 프림", "definitionKo": "셰이딩 네트워크를 감싸고 surface 등의 출력을 노출하는 UsdShade 프림."},
  {"term": "info:id", "ko": "셰이더 식별자", "definitionKo": "Shader 프림이 어떤 셰이더 노드인지 나타내는 어트리뷰트."},
  {"term": "MaterialBindingAPI", "ko": "머티리얼 바인딩 API", "definitionKo": "material:binding 관계를 작성·해석하는 API 스키마. 바인딩 프림에 적용."},
  {"term": "bindMaterialAs", "ko": "바인딩 강도", "definitionKo": "weakerThanDescendants(기본) 또는 strongerThanDescendants."},
  {"term": "Material purpose", "ko": "머티리얼 용도", "definitionKo": "allPurpose, preview, full. 렌더 용도별 바인딩 선택."},
  {"term": "GeomSubset", "ko": "지오메트리 서브셋", "definitionKo": "메시의 면 인덱스 묶음. familyName materialBind로 부분 바인딩."}
],
"codeExamples": [
  {"id": "PCX-M02-03-a", "language": "python", "title": "Build, connect and bind a UsdPreviewSurface material",
   "code": "from pxr import Usd, UsdGeom, UsdShade, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nlink = UsdGeom.Mesh.Define(stage, \"/Robot/Geom/Link1\")\n\nmat = UsdShade.Material.Define(stage, \"/Robot/Looks/BrushedSteel\")\nsurf = UsdShade.Shader.Define(stage, \"/Robot/Looks/BrushedSteel/PreviewSurface\")\nsurf.CreateIdAttr(\"UsdPreviewSurface\")\nsurf.CreateInput(\"diffuseColor\", Sdf.ValueTypeNames.Color3f).Set((0.6, 0.6, 0.62))\nsurf.CreateInput(\"metallic\", Sdf.ValueTypeNames.Float).Set(1.0)\nsurf.CreateInput(\"roughness\", Sdf.ValueTypeNames.Float).Set(0.35)\nmat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), \"surface\")\n\nUsdShade.MaterialBindingAPI.Apply(link.GetPrim()).Bind(mat)\n\nbound, _ = UsdShade.MaterialBindingAPI(link.GetPrim()).ComputeBoundMaterial()\nprint(bound.GetPath())                                   # /Robot/Looks/BrushedSteel\nprint(link.GetPrim().GetAppliedSchemas())                # ['MaterialBindingAPI']\nprint(link.GetPrim().GetRelationship(\"material:binding\").GetTargets())\n",
   "explanationKo": "머티리얼 → 셰이더 연결, 바인딩 API 적용, 바인딩 결과 확인까지의 최소 흐름입니다."},
  {"id": "PCX-M02-03-b", "language": "python", "title": "Inherited bindings, strength and purpose",
   "code": "from pxr import Usd, UsdGeom, UsdShade\n\nstage = Usd.Stage.CreateInMemory()\nrobot = UsdGeom.Xform.Define(stage, \"/Robot\").GetPrim()\nlink = UsdGeom.Mesh.Define(stage, \"/Robot/Link\").GetPrim()\npaint = UsdShade.Material.Define(stage, \"/Looks/Paint\")\nrubber = UsdShade.Material.Define(stage, \"/Looks/Rubber\")\nproxy = UsdShade.Material.Define(stage, \"/Looks/FastPreview\")\n\nUsdShade.MaterialBindingAPI.Apply(robot).Bind(paint)\nprint(UsdShade.MaterialBindingAPI(link).ComputeBoundMaterial()[0].GetPath())  # inherited Paint\n\nUsdShade.MaterialBindingAPI.Apply(link).Bind(rubber)\nprint(UsdShade.MaterialBindingAPI(link).ComputeBoundMaterial()[0].GetPath())  # Rubber (descendant wins)\n\nUsdShade.MaterialBindingAPI(robot).Bind(\n    paint, bindingStrength=UsdShade.Tokens.strongerThanDescendants)\nprint(UsdShade.MaterialBindingAPI(link).ComputeBoundMaterial()[0].GetPath())  # Paint again\n\nUsdShade.MaterialBindingAPI(link).Bind(proxy, materialPurpose=UsdShade.Tokens.preview)\napi = UsdShade.MaterialBindingAPI(link)\nprint(api.ComputeBoundMaterial(UsdShade.Tokens.preview)[0].GetPath())   # FastPreview\nprint(api.ComputeBoundMaterial(UsdShade.Tokens.full)[0].GetPath())      # Paint (allPurpose)\n",
   "explanationKo": "기본은 자손 바인딩이 이기고, strongerThanDescendants면 조상이 이깁니다. preview 용도 바인딩은 preview 요청에만 쓰이고 full 요청은 allPurpose 바인딩으로 돌아갑니다."}
],
"roboticsUseCaseKo": {"title": "로봇 셀 디지털 트윈의 시각 확인용 머티리얼", "description": "CAD에서 가져온 로봇 링크마다 UsdPreviewSurface 머티리얼(도장 금속, 고무 패드)을 바인딩하면 어떤 뷰어에서도 부품을 구분할 수 있습니다. 시뮬레이터 전용 고급 머티리얼은 full 용도로, 빠른 확인용은 preview 용도로 따로 바인딩합니다."},
"commonMistakesKo": [
  "Material outputs:surface를 셰이더에 연결하지 않음",
  "MaterialBindingAPI를 적용하지 않고 material:binding 관계만 작성함",
  "Shader 프림에 직접 바인딩함",
  "조상 바인딩이 항상 자손을 덮어쓴다고 생각함 (기본은 자손이 이김)",
  "preview 바인딩만 하고 full 렌더에서도 쓰일 것이라 기대함"
],
"summaryKo": [
  "Material.outputs:surface → Shader(UsdPreviewSurface).outputs:surface 연결이 필수입니다.",
  "MaterialBindingAPI.Apply(prim).Bind(material)로 바인딩합니다.",
  "바인딩은 상속되며 기본은 자손이 이깁니다. strongerThanDescendants로 뒤집을 수 있습니다.",
  "용도(preview/full)별 바인딩이 없으면 allPurpose가 쓰입니다."
],
"confusingTermsKo": [
  {"terms": ["weakerThanDescendants", "strongerThanDescendants"], "differenceKo": "기본(weaker)은 자손 바인딩이 이기고, stronger는 조상 바인딩이 자손 바인딩을 이깁니다."},
  {"terms": ["Material", "Shader"], "differenceKo": "Material은 바인딩 대상이 되는 컨테이너, Shader는 그 안의 계산 노드입니다."}
],
"examPhrasesKo": [
  {"en": "bind a material", "ko": "머티리얼을 지오메트리에 연결"},
  {"en": "material purpose", "ko": "머티리얼 용도 (preview, full, allPurpose)"},
  {"en": "binding strength", "ko": "바인딩 강도"},
  {"en": "surface output", "ko": "머티리얼의 표면 출력"}
],
"sourceIds": ["PSRC-SPEC-PREVIEWSURFACE", "PSRC-API-MATBINDING", "PSRC-API-MATERIAL", "PSRC-UG-RENDERING"],
"labIds": ["LAB04"]
})

LESSONS.append({
"id": "PL-M02-04",
"title": "Primvar-driven shading networks",
"titleKo": "primvar를 읽는 셰이딩 네트워크",
"difficulty": "Advanced", "estimatedMinutes": 35,
"taskIds": ["P8.4"],
"prerequisiteLessonIds": ["PL-M02-03"],
"associateLessonIds": ["L-D4-03"],
"summaryEn": "To read diffuse colors from a primvar, add a UsdPrimvarReader_float3 shader whose inputs:varname names the primvar (without the 'primvars:' prefix), connect its outputs:result to the UsdPreviewSurface inputs:diffuseColor, and keep the primvar on the bound geometry. Texture lookups follow the same pattern with UsdPrimvarReader_float2 for 'st' feeding UsdUVTexture.",
"keyPointsEn": [
  "UsdPrimvarReader_float3: inputs:varname (string in the current spec), inputs:fallback (float3), outputs:result (float3).",
  "varname is the primvar name without the namespace: 'displayColor', not 'primvars:displayColor'.",
  "If the named primvar is missing on the geometry, the renderer uses the reader's fallback value.",
  "Connect reader outputs:result -> surface inputs:diffuseColor with ConnectToSource; inspect with GetConnectedSources().",
  "Textures: UsdPrimvarReader_float2(varname='st') -> UsdUVTexture inputs:st; UsdUVTexture outputs:rgb -> diffuseColor.",
  "Set sourceColorSpace = 'raw' for data textures such as normal maps; 'auto' lets the renderer decide.",
  "Material interface inputs (inputs on the Material connected to shader inputs) expose tweakable parameters without editing the network."
],
"explanationKo": "과제 8.4는 \"primvar에서 diffuse 색을 읽는 UsdPreviewSurface 셰이딩 네트워크를 만들어라\"입니다. displayColor 같은 primvar는 지오메트리에 붙어 있고, 셰이더는 그 값을 primvar 리더 노드로 읽어 옵니다.\n\n구성은 다음과 같습니다.\n1) UsdPrimvarReader_float3 셰이더를 Material 아래에 만듭니다. info:id = \"UsdPrimvarReader_float3\".\n2) inputs:varname에 primvar 이름을 씁니다. 네임스페이스를 뺀 이름(displayColor)이어야 합니다. 현재 규격과 usd-core 26.11의 셰이더 레지스트리에서 varname 타입은 string입니다(과거 에셋에는 token으로 작성된 경우가 있습니다).\n3) inputs:fallback에 primvar가 없을 때 쓸 값을 지정합니다. 규격 기본값은 (0, 0, 0)이므로 눈에 띄는 색(예: 마젠타)을 넣어 두면 연결 문제를 쉽게 발견할 수 있습니다.\n4) 리더의 outputs:result(float3)를 UsdPreviewSurface의 inputs:diffuseColor(color3f)에 ConnectToSource로 연결합니다.\n5) 바인딩된 메시에 primvars:displayColor가 실제로 있어야 합니다. 보간은 constant, uniform, vertex, faceVarying 모두 가능합니다.\n\n텍스처도 같은 패턴입니다. UsdPrimvarReader_float2(varname = \"st\")로 UV를 읽어 UsdUVTexture의 inputs:st에 연결하고, UsdUVTexture의 outputs:rgb를 diffuseColor에 연결합니다. 노멀 맵처럼 색이 아닌 데이터 텍스처는 sourceColorSpace = \"raw\"로 지정해야 sRGB 변환이 적용되지 않습니다.\n\n머티리얼 인터페이스: Material 프림에 inputs:tint 같은 입력을 만들고 셰이더 입력이 그것을 소스로 삼게 하면, 사용자는 네트워크 내부를 몰라도 Material의 입력만 바꿔 외형을 조정할 수 있습니다. 레퍼런스된 머티리얼을 오버라이드할 때 특히 유용합니다.\n\n연결을 검사할 때는 input.GetConnectedSources()를 씁니다. usd-core 26.11에서는 (유효한 소스 목록, 무효 소스 목록) 튜플을 돌려주며, 각 소스 정보에서 source(연결된 프림의 ConnectableAPI)와 sourceName(출력 이름)을 확인할 수 있습니다. 참고로 UsdShade의 CanConnect는 float 출력을 color3f 입력에 연결하는 것도 막지 않으므로, 타입 일치는 검증기에서 직접 확인해야 합니다.",
"keyTerms": [
  {"term": "UsdPrimvarReader_float3", "ko": "float3 primvar 리더", "definitionKo": "지오메트리의 float3/color3f primvar를 읽어 셰이더에 전달하는 노드."},
  {"term": "varname", "ko": "변수 이름 입력", "definitionKo": "읽을 primvar 이름. primvars: 접두사 없이 작성."},
  {"term": "fallback", "ko": "대체 값", "definitionKo": "primvar가 없을 때 리더가 내보내는 값."},
  {"term": "UsdUVTexture", "ko": "UV 텍스처 노드", "definitionKo": "파일 텍스처를 st 좌표로 샘플링하는 UsdPreviewSurface 계열 노드."},
  {"term": "sourceColorSpace", "ko": "소스 색 공간", "definitionKo": "텍스처의 색 공간. auto, raw, sRGB."},
  {"term": "Material interface", "ko": "머티리얼 인터페이스", "definitionKo": "Material 프림에 노출한 입력. 내부 셰이더 입력이 이를 소스로 사용."}
],
"codeExamples": [
  {"id": "PCX-M02-04-a", "language": "python", "title": "diffuseColor from the displayColor primvar",
   "code": "from pxr import Usd, UsdGeom, UsdShade, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nmesh = UsdGeom.Mesh.Define(stage, \"/Robot/Geom/Cover\")\nmesh.CreateDisplayColorPrimvar(UsdGeom.Tokens.constant).Set([(0.1, 0.4, 0.9)])\n\nmat = UsdShade.Material.Define(stage, \"/Robot/Looks/TeamColor\")\nsurf = UsdShade.Shader.Define(stage, mat.GetPath().AppendChild(\"Surface\"))\nsurf.CreateIdAttr(\"UsdPreviewSurface\")\nreader = UsdShade.Shader.Define(stage, mat.GetPath().AppendChild(\"ColorReader\"))\nreader.CreateIdAttr(\"UsdPrimvarReader_float3\")\nreader.CreateInput(\"varname\", Sdf.ValueTypeNames.String).Set(\"displayColor\")\nreader.CreateInput(\"fallback\", Sdf.ValueTypeNames.Float3).Set((1, 0, 1))   # magenta = 'missing'\nresult = reader.CreateOutput(\"result\", Sdf.ValueTypeNames.Float3)\n\nsurf.CreateInput(\"diffuseColor\", Sdf.ValueTypeNames.Color3f).ConnectToSource(result)\nmat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), \"surface\")\nUsdShade.MaterialBindingAPI.Apply(mesh.GetPrim()).Bind(mat)\n\nvalid, invalid = surf.GetInput(\"diffuseColor\").GetConnectedSources()\nsrc = valid[0]\nprint(src.source.GetPath(), src.sourceName)        # .../ColorReader result\nvarname = reader.GetInput(\"varname\").Get()\nprint(UsdGeom.PrimvarsAPI(mesh).HasPrimvar(varname))   # True: geometry provides it\n",
   "explanationKo": "리더의 varname은 네임스페이스 없는 이름입니다. 연결과 primvar 존재 여부를 코드로 확인합니다."},
  {"id": "PCX-M02-04-b", "language": "python", "title": "Texture lookup and a material interface input",
   "code": "from pxr import Usd, UsdShade, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nmat = UsdShade.Material.Define(stage, \"/Looks/Decal\")\nsurf = UsdShade.Shader.Define(stage, \"/Looks/Decal/Surface\")\nsurf.CreateIdAttr(\"UsdPreviewSurface\")\n\nst = UsdShade.Shader.Define(stage, \"/Looks/Decal/stReader\")\nst.CreateIdAttr(\"UsdPrimvarReader_float2\")\nst.CreateInput(\"varname\", Sdf.ValueTypeNames.String).Set(\"st\")\n\ntex = UsdShade.Shader.Define(stage, \"/Looks/Decal/Albedo\")\ntex.CreateIdAttr(\"UsdUVTexture\")\ntex.CreateInput(\"file\", Sdf.ValueTypeNames.Asset).Set(\"./textures/sss_logo.png\")\ntex.CreateInput(\"sourceColorSpace\", Sdf.ValueTypeNames.Token).Set(\"sRGB\")\ntex.CreateInput(\"st\", Sdf.ValueTypeNames.Float2).ConnectToSource(\n    st.CreateOutput(\"result\", Sdf.ValueTypeNames.Float2))\nsurf.CreateInput(\"diffuseColor\", Sdf.ValueTypeNames.Color3f).ConnectToSource(\n    tex.CreateOutput(\"rgb\", Sdf.ValueTypeNames.Float3))\n\n# material interface: expose roughness on the Material\nknob = mat.CreateInput(\"roughness\", Sdf.ValueTypeNames.Float)\nknob.Set(0.7)\nsurf.CreateInput(\"roughness\", Sdf.ValueTypeNames.Float).ConnectToSource(knob)\nmat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), \"surface\")\n\nprint(stage.GetRootLayer().ExportToString())\n",
   "explanationKo": "UV primvar(st) → 텍스처 → diffuseColor 흐름과, Material에 노출한 roughness 입력을 내부 셰이더가 읽는 구조입니다. 텍스처 파일은 이 예제에서 실제로 존재하지 않으며, 구조만 검증합니다."}
],
"roboticsUseCaseKo": {"title": "부품 상태를 색으로 표시하는 디지털 트윈", "description": "로봇 링크마다 온도나 마모도에 따라 displayColor primvar를 갱신하고, 하나의 공유 머티리얼이 primvar 리더로 그 색을 읽게 하면 부품마다 머티리얼을 따로 만들지 않고도 상태를 색으로 시각화할 수 있습니다."},
"commonMistakesKo": [
  "varname에 primvars:displayColor처럼 네임스페이스까지 적음",
  "리더의 fallback을 지정하지 않아 primvar가 없을 때 검정색이 나와 원인을 찾기 어려움",
  "노멀 맵 텍스처에 sourceColorSpace를 raw로 지정하지 않음",
  "리더 출력을 연결했지만 바인딩된 메시에 primvar가 없음",
  "CanConnect가 타입 불일치를 막아 줄 것이라 기대함"
],
"summaryKo": [
  "UsdPrimvarReader_float3.varname = 네임스페이스 없는 primvar 이름 (string).",
  "outputs:result → UsdPreviewSurface inputs:diffuseColor 연결.",
  "primvar가 없으면 fallback 값이 쓰입니다.",
  "텍스처는 float2 리더(st) → UsdUVTexture → rgb 연결 패턴입니다."
],
"confusingTermsKo": [
  {"terms": ["displayColor", "primvars:displayColor"], "differenceKo": "앞의 것은 primvar 이름(varname에 쓰는 값), 뒤의 것은 실제 어트리뷰트 이름입니다."},
  {"terms": ["fallback (reader input)", "schema fallback"], "differenceKo": "리더의 inputs:fallback은 primvar가 없을 때 쓰는 셰이딩 값이고, 스키마 fallback은 작성되지 않은 어트리뷰트의 기본값입니다."}
],
"examPhrasesKo": [
  {"en": "primvar reader", "ko": "primvar를 읽는 셰이더 노드"},
  {"en": "shading network", "ko": "셰이더 노드 연결망"},
  {"en": "connect to source", "ko": "입력을 다른 노드의 출력에 연결"}
],
"sourceIds": ["PSRC-SPEC-PREVIEWSURFACE", "PSRC-UG-PRIMVARS", "PSRC-API-MATERIAL", "PSRC-UG-RENDERING"],
"labIds": ["LAB04"]
})

LESSONS.append({
"id": "PL-M02-05",
"title": "Diagnosing unexpected visual results",
"titleKo": "예상과 다른 시각 결과 진단",
"difficulty": "Advanced", "estimatedMinutes": 40,
"taskIds": ["P5.5", "P6.4"],
"prerequisiteLessonIds": ["PL-M02-02", "PL-M02-04"],
"associateLessonIds": ["L-D2-07", "L-D4-03"],
"summaryEn": "Unexpected visuals usually come from data, not from the renderer: a stale extent, a primvar whose count does not match its interpolation, a reader varname typo, a missing or purpose-specific binding, an inherited invisibility or non-default purpose, an unintended subdivision scheme, flipped orientation, or unit and up-axis mismatches. Each cause can be checked with the Python API.",
"keyPointsEn": [
  "Mesh subdivisionScheme falls back to catmullClark: low-poly CAD meshes look smoothed or shrunk unless 'none' is authored.",
  "orientation (rightHanded by default) and doubleSided affect which faces are visible and lit.",
  "Visibility is inherited: ComputeVisibility() reports 'invisible' if any ancestor is invisible.",
  "Purpose guide or proxy prims are not drawn in a default render; check ComputePurpose().",
  "A primvar whose element count does not match its interpolation is ignored or reported as an error by renderers.",
  "A bound material usually overrides displayColor; check ComputeBoundMaterial() for the purpose the renderer asks for.",
  "metersPerUnit and upAxis mismatches between layers make assets appear 100x too big or lying on their side.",
  "Stale extents cause objects to be culled or framed incorrectly."
],
"explanationKo": "과제 5.5와 6.4는 같은 문장(\"Understand what causes unexpected visual results\")이 두 영역에 나옵니다. 그만큼 출제 가능성이 높습니다. 시험은 보통 \"증상 → 가장 가능성 높은 원인\" 또는 \"이 USDA에서 화면이 이상한 이유\" 형태로 물을 것으로 예상합니다(공식 문항 형식은 미공개).\n\n증상별 원인을 정리합니다.\n1) 각진 CAD 부품이 둥글고 작아 보인다: Mesh의 subdivisionScheme fallback은 catmullClark입니다. 폴리곤 모델은 \"none\"을 명시해야 합니다.\n2) 면이 뒤집혀 보이거나 안쪽만 보인다: orientation(기본 rightHanded)과 면 감김 순서가 맞지 않거나, 얇은 판인데 doubleSided가 false입니다.\n3) 객체가 아예 안 보인다: 조상 중 하나가 visibility = invisible이면 자손도 안 보입니다(ComputeVisibility). purpose가 guide나 proxy면 기본 렌더에서 그려지지 않습니다(ComputePurpose). 프림이 비활성(active = false)이거나 페이로드가 언로드된 경우도 있습니다.\n4) 화면 끝에서 갑자기 사라지거나 카메라 맞춤이 이상하다: extent가 갱신되지 않았습니다(PL-M02-02).\n5) 색이 회색이거나 마젠타·검정이다: 머티리얼이 없으면 렌더러는 displayColor나 기본 회색을 씁니다. 머티리얼이 바인딩되어 있으면 displayColor는 보통 무시됩니다. primvar 리더의 varname 오타나 primvar 누락이면 fallback 색이 나옵니다. preview 용도에만 바인딩했는데 full 렌더를 했다면 다른 머티리얼이 쓰입니다.\n6) 색이 일부 면에만 적용되거나 무시된다: primvar 값 개수가 보간과 맞지 않습니다(PL-M02-01).\n7) 크기가 100배이거나 옆으로 누워 있다: 레이어 간 metersPerUnit(예: 0.01 cm vs 1.0 m)이나 upAxis(Y vs Z)가 다릅니다. 레퍼런스는 단위를 자동 변환하지 않습니다.\n8) 텍스처 색이 탁하거나 노멀 맵이 이상하다: sourceColorSpace 설정 오류입니다.\n\n진단 순서는 \"보이는가(visibility·purpose·active·load) → 경계가 맞는가(extent) → 형상이 맞는가(subdivision·orientation·units) → 외형이 맞는가(binding·network·primvar)\"로 정리하면 빠짐없이 확인할 수 있습니다. 이 순서는 LAB04의 진단 스크립트에 그대로 구현되어 있습니다.",
"keyTerms": [
  {"term": "subdivisionScheme", "ko": "서브디비전 방식", "definitionKo": "Mesh 표면 정의 방식. fallback catmullClark, 폴리곤은 none."},
  {"term": "orientation", "ko": "면 방향", "definitionKo": "면 감김 순서의 손잡이 규칙. 기본 rightHanded."},
  {"term": "doubleSided", "ko": "양면 렌더링", "definitionKo": "뒷면도 렌더링할지 여부. 기본 false."},
  {"term": "ComputeVisibility", "ko": "가시성 계산", "definitionKo": "조상 상속까지 반영한 실제 가시성 계산."},
  {"term": "purpose", "ko": "용도", "definitionKo": "default, render, proxy, guide. 렌더 대상 선택에 사용."},
  {"term": "metersPerUnit / upAxis", "ko": "단위·상향 축", "definitionKo": "스테이지의 길이 단위와 위쪽 축 메타데이터."}
],
"codeExamples": [
  {"id": "PCX-M02-05-a", "language": "python", "title": "A visual-debug checklist in code",
   "code": "from pxr import Usd, UsdGeom, UsdShade, Sdf\n\nstage = Usd.Stage.CreateInMemory()\nUsdGeom.SetStageMetersPerUnit(stage, 0.01)          # authored in centimeters\ncell = UsdGeom.Xform.Define(stage, \"/Cell\")\nbracket = UsdGeom.Mesh.Define(stage, \"/Cell/Bracket\")\nbracket.CreatePointsAttr([(0,0,0),(1,0,0),(1,1,0),(0,1,0)])\nbracket.CreateFaceVertexCountsAttr([4]); bracket.CreateFaceVertexIndicesAttr([0,1,2,3])\nbad = UsdGeom.PrimvarsAPI(bracket).CreatePrimvar(\n    \"displayColor\", Sdf.ValueTypeNames.Color3fArray, UsdGeom.Tokens.vertex)\nbad.Set([(1, 0, 0)])                                  # 1 value, 4 needed\nUsdGeom.Imageable(cell).MakeInvisible()\n\ndef diagnose(mesh):\n    prim = mesh.GetPrim(); issues = []\n    if UsdGeom.Imageable(prim).ComputeVisibility() == UsdGeom.Tokens.invisible:\n        issues.append(\"invisible (possibly inherited)\")\n    if UsdGeom.Imageable(prim).ComputePurpose() in (UsdGeom.Tokens.guide, UsdGeom.Tokens.proxy):\n        issues.append(\"non-render purpose\")\n    if not mesh.GetExtentAttr().HasAuthoredValue():\n        issues.append(\"extent not authored\")\n    if not mesh.GetSubdivisionSchemeAttr().HasAuthoredValue():\n        issues.append(\"subdivisionScheme falls back to catmullClark\")\n    counts = {\"constant\": 1, \"uniform\": len(mesh.GetFaceVertexCountsAttr().Get()),\n              \"vertex\": len(mesh.GetPointsAttr().Get()), \"varying\": len(mesh.GetPointsAttr().Get()),\n              \"faceVarying\": sum(mesh.GetFaceVertexCountsAttr().Get())}\n    for pv in UsdGeom.PrimvarsAPI(prim).GetPrimvarsWithValues():\n        n = len(pv.ComputeFlattened() or [])\n        if n != counts[pv.GetInterpolation()] * pv.GetElementSize():\n            issues.append(f\"{pv.GetPrimvarName()}: {n} values for {pv.GetInterpolation()}\")\n    if UsdGeom.GetStageMetersPerUnit(prim.GetStage()) != 1.0:\n        issues.append(f\"metersPerUnit = {UsdGeom.GetStageMetersPerUnit(prim.GetStage())}\")\n    return issues\n\nfor issue in diagnose(bracket):\n    print(\"-\", issue)\n",
   "explanationKo": "가시성 → 용도 → extent → 서브디비전 → primvar 개수 → 단위 순서로 확인하는 진단 함수입니다. 예제 메시는 일부러 다섯 가지 문제를 갖고 있습니다."}
],
"roboticsUseCaseKo": {"title": "CAD에서 들어온 로봇 셀이 '이상하게 보일' 때", "description": "cm 단위 CAD 내보내기 파일을 m 단위 로봇 셀에 레퍼런스하면 부품이 100배 크게 보이고, subdivisionScheme을 지정하지 않은 브래킷은 모서리가 둥글게 보입니다. 진단 스크립트로 단위·서브디비전·가시성을 먼저 점검한 뒤 머티리얼을 확인합니다."},
"commonMistakesKo": [
  "렌더러 버그부터 의심하고 데이터(primvar 개수, extent, 바인딩)를 확인하지 않음",
  "조상 프림의 invisible 상속을 놓침",
  "머티리얼이 바인딩되어 있는데 displayColor를 바꾸고 색이 안 바뀐다고 생각함",
  "CAD 메시에 subdivisionScheme = none을 작성하지 않음",
  "레퍼런스가 단위(metersPerUnit)를 자동 변환한다고 생각함"
],
"summaryKo": [
  "안 보임: visibility 상속, purpose, active, 페이로드 로드 상태를 확인합니다.",
  "사라짐·프레이밍 오류: extent를 확인합니다.",
  "모양 이상: subdivisionScheme, orientation, doubleSided, 단위·upAxis를 확인합니다.",
  "색 이상: 바인딩(용도 포함), 리더 varname, primvar 개수, 텍스처 색 공간을 확인합니다."
],
"confusingTermsKo": [
  {"terms": ["visibility", "purpose"], "differenceKo": "visibility는 보임/숨김 상태(상속됨), purpose는 어떤 렌더 목적에 포함될지(default/render/proxy/guide)입니다."},
  {"terms": ["active = false", "invisible"], "differenceKo": "비활성 프림은 스테이지에서 사실상 제거되어 자식도 합성되지 않고, invisible은 존재하지만 그려지지 않을 뿐입니다."}
],
"examPhrasesKo": [
  {"en": "unexpected visual results", "ko": "예상과 다른 시각 결과"},
  {"en": "inherited visibility", "ko": "상속된 가시성"},
  {"en": "unit mismatch", "ko": "단위 불일치"}
],
"sourceIds": ["PSRC-API-MESH", "PSRC-API-IMAGEABLE", "PSRC-UG-PRIMVARS", "PSRC-API-MATBINDING", "PSRC-LO-UNITS"],
"labIds": ["LAB03", "LAB04"]
})
