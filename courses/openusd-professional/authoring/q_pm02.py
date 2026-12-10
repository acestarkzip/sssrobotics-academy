from q_common import Q

QUESTIONS = []
A = QUESTIONS.append

MESH2 = ('from pxr import Usd, UsdGeom, Sdf\nstage = Usd.Stage.CreateInMemory()\nmesh = UsdGeom.Mesh.Define(stage, "/Plate")\n'
         'mesh.CreatePointsAttr([(0,0,0),(1,0,0),(2,0,0),(0,1,0),(1,1,0),(2,1,0)])\n'
         'mesh.CreateFaceVertexCountsAttr([4, 4])\nmesh.CreateFaceVertexIndicesAttr([0,1,4,3, 1,2,5,4])\n')

# ---------------- PL-M02-01 (P5.1 x4, P8.1 x3) : 7 ----------------
A(Q("PQ-D5-023", "PL-M02-01", "P5.1", "Intermediate", "code-analysis",
 "The mesh below has 6 points and 2 quads. How many values must a faceVarying primvar on it contain?",
 "아래 메시는 점 6개, 사각면 2개입니다. 이 메시의 faceVarying primvar는 값을 몇 개 가져야 합니까?",
 [("8", "8", "faceVarying은 면-정점마다 1개이므로 faceVertexCounts의 합 4 + 4 = 8입니다."),
  ("6", "6", "6은 점 개수로 vertex/varying 보간의 개수입니다."),
  ("2", "2", "2는 면 개수로 uniform 보간의 개수입니다."),
  ("12", "12", "공유 점을 중복으로 세어도 12가 되지 않습니다. 면-정점은 8개입니다.")],
 "보간별 개수: constant 1, uniform 면 수, vertex·varying 점 수, faceVarying 면-정점 수.",
 ["PSRC-API-PRIMVAR", "PSRC-UG-PRIMVARS"],
 code=("python", MESH2),
 check="sum(mesh.GetFaceVertexCountsAttr().Get()) == 8 and len(mesh.GetPointsAttr().Get()) == 6"))

A(Q("PQ-D5-024", "PL-M02-01", "P5.1", "Beginner", "code-analysis",
 "What does the code print?", "코드는 무엇을 출력합니까?",
 [("primvars:sss:health uniform", "primvars:sss:health uniform", "CreatePrimvar는 primvars: 네임스페이스에 어트리뷰트를 만들고 보간을 기록합니다."),
  ("sss:health uniform", "sss:health uniform", "어트리뷰트 이름에는 primvars: 접두사가 붙습니다."),
  ("primvars:sss:health constant", "primvars:sss:health constant", "보간을 uniform으로 지정했으므로 constant가 아닙니다."),
  ("primvars:health uniform", "primvars:health uniform", "이름의 sss: 네임스페이스는 그대로 유지됩니다.")],
 "GetPrimvarName()은 접두사 없는 이름, GetAttr().GetName()은 전체 어트리뷰트 이름을 돌려줍니다.",
 ["PSRC-API-PRIMVARSAPI"],
 code=("python", MESH2 + 'pv = UsdGeom.PrimvarsAPI(mesh).CreatePrimvar("sss:health", Sdf.ValueTypeNames.FloatArray, UsdGeom.Tokens.uniform)\nprint(pv.GetAttr().GetName(), pv.GetInterpolation())'),
 check="out == 'primvars:sss:health uniform'"))

A(Q("PQ-D5-025", "PL-M02-01", "P5.1", "Intermediate", "code-analysis",
 "What does ComputeFlattened() return here?", "여기서 ComputeFlattened()는 무엇을 돌려줍니까?",
 [("[10, 20, 20, 10]", "[10, 20, 20, 10]", "인덱스 [0,1,1,0]을 값 배열 [10,20]에 적용해 펼친 결과입니다."),
  ("[10, 20]", "[10, 20]", "그것은 Get()이 돌려주는 인덱스 적용 전 고유 값 배열입니다."),
  ("[0, 1, 1, 0]", "[0, 1, 1, 0]", "그것은 indices 배열 자체입니다."),
  ("[10, 20, 10, 20]", "[10, 20, 10, 20]", "인덱스 순서를 따라야 하므로 10, 20, 20, 10입니다.")],
 "인덱스 primvar는 Get()과 ComputeFlattened()의 결과가 다릅니다.",
 ["PSRC-API-PRIMVAR"],
 code=("python", 'from pxr import Usd, UsdGeom, Sdf, Vt\nstage = Usd.Stage.CreateInMemory()\nmesh = UsdGeom.Mesh.Define(stage, "/M")\npv = UsdGeom.PrimvarsAPI(mesh).CreatePrimvar("zone", Sdf.ValueTypeNames.IntArray, UsdGeom.Tokens.uniform)\npv.Set([10, 20])\npv.SetIndices(Vt.IntArray([0, 1, 1, 0]))\nprint(list(pv.ComputeFlattened()))'),
 check="out == '[10, 20, 20, 10]'"))

A(Q("PQ-D5-026", "PL-M02-01", "P5.1", "Advanced", "scenario",
 "A tool authors primvars:sss:heat with CreateAttribute() (not CreatePrimvar) and writes one value per point. A renderer ignores it. What is the most likely reason?",
 "도구가 CreatePrimvar가 아닌 CreateAttribute()로 primvars:sss:heat를 만들고 점마다 값을 하나씩 썼습니다. 렌더러가 이를 무시합니다. 가장 가능성 높은 이유는?",
 [("No interpolation was authored, so it is constant but holds many values",
   "보간이 작성되지 않아 constant로 해석되는데 값이 여러 개다",
   "작성되지 않은 보간은 constant입니다. constant에 점 개수만큼 값이 있으면 개수가 맞지 않습니다."),
  ("Attributes created with CreateAttribute can never be primvars", "CreateAttribute로 만든 어트리뷰트는 primvar가 될 수 없다",
   "primvars: 네임스페이스면 primvar로 인식됩니다(IsPrimvar True)."),
  ("Primvar names may not contain a second namespace such as sss:", "primvar 이름에는 sss: 같은 두 번째 네임스페이스를 쓸 수 없다",
   "중첩 네임스페이스는 허용됩니다."),
  ("Renderers only read primvars named displayColor", "렌더러는 displayColor라는 이름의 primvar만 읽는다",
   "렌더러와 셰이더는 임의 이름의 primvar를 읽을 수 있습니다.")],
 "primvar를 만들 때는 보간을 명시하고 개수를 검증합니다(LAB03 check_primvars).",
 ["PSRC-API-PRIMVAR", "PSRC-UG-PRIMVARS"],
 check=("s = Usd.Stage.CreateInMemory(); m = UsdGeom.Mesh.Define(s, '/M')\n"
        "a = m.GetPrim().CreateAttribute('primvars:sss:heat', Sdf.ValueTypeNames.FloatArray); a.Set([1, 2, 3])\n"
        "pv = UsdGeom.Primvar(a); assert UsdGeom.Primvar.IsPrimvar(a) and pv.GetInterpolation() == 'constant' and not pv.HasAuthoredInterpolation()\nok = True")))

A(Q("PQ-D8-001", "PL-M02-01", "P8.1", "Intermediate", "scenario",
 "UVs must differ on each side of a seam even where faces share a point. Which interpolation should the st primvar use?",
 "면들이 점을 공유하는 곳에서도 이음매 양쪽의 UV가 달라야 합니다. st primvar는 어떤 보간을 써야 합니까?",
 [("faceVarying", "faceVarying", "faceVarying은 면마다 각 꼭짓점에 값을 주므로 같은 점이 면마다 다른 UV를 가질 수 있습니다."),
  ("vertex", "vertex", "vertex는 점마다 값 하나라 이음매에서 UV를 나눌 수 없습니다."),
  ("uniform", "uniform", "uniform은 면마다 값 하나라 면 안에서 UV가 변하지 않습니다."),
  ("constant", "constant", "constant는 프림 전체에 값 하나입니다.")],
 "UV(st)는 보통 faceVarying, 경우에 따라 인덱스를 함께 씁니다.",
 ["PSRC-UG-PRIMVARS", "PSRC-API-PRIMVAR"],
 secondary=["P5.1"]))

A(Q("PQ-D8-002", "PL-M02-01", "P8.1", "Advanced", "code-analysis",
 "What does the code print?", "코드는 무엇을 출력합니까?",
 [("True False", "True False", "조상의 constant primvar(team)는 상속되지만 uniform primvar(faceTag)는 상속되지 않습니다."),
  ("True True", "True True", "uniform primvar는 토폴로지에 묶여 있어 상속되지 않습니다."),
  ("False False", "False False", "constant primvar는 자손에게 상속됩니다."),
  ("False True", "False True", "결과가 거꾸로입니다.")],
 "이 성질 덕분에 어셈블리 루트의 constant displayColor로 자손 전체의 기본 색을 지정할 수 있습니다.",
 ["PSRC-API-PRIMVARSAPI", "PSRC-UG-PRIMVARS"],
 secondary=["P5.1"],
 code=("python", 'from pxr import Usd, UsdGeom, Sdf\nstage = Usd.Stage.CreateInMemory()\nroot = UsdGeom.Xform.Define(stage, "/Robot")\nbody = UsdGeom.Mesh.Define(stage, "/Robot/Body")\napi = UsdGeom.PrimvarsAPI(root)\napi.CreatePrimvar("team", Sdf.ValueTypeNames.String).Set("blue")\napi.CreatePrimvar("faceTag", Sdf.ValueTypeNames.IntArray, UsdGeom.Tokens.uniform).Set([1])\nb = UsdGeom.PrimvarsAPI(body)\nprint(bool(b.FindPrimvarWithInheritance("team")), bool(b.FindPrimvarWithInheritance("faceTag")))'),
 check="out == 'True False'"))

A(Q("PQ-D8-003", "PL-M02-01", "P8.1", "Intermediate", "scenario",
 "1,000 faces of a conveyor mesh use only three colours. Which representation keeps the file small and still gives a per-face colour?",
 "컨베이어 메시의 면 1,000개가 세 가지 색만 씁니다. 파일을 작게 유지하면서 면마다 색을 주는 표현은?",
 [("Indexed uniform displayColor: 3 values plus 1,000 indices", "인덱스 uniform displayColor: 값 3개 + 인덱스 1,000개",
   "인덱스 primvar는 고유 값을 한 번만 저장합니다."),
  ("Non-indexed faceVarying displayColor with one value per face-vertex", "면-정점마다 값을 둔 인덱스 없는 faceVarying displayColor",
   "면당 꼭짓점 수만큼 값이 늘어 오히려 커집니다."),
  ("A constant displayColor with 1,000 values", "값 1,000개를 가진 constant displayColor",
   "constant는 값 1개만 허용됩니다."),
  ("Three separate meshes, each with a constant colour", "각각 constant 색을 가진 메시 3개로 분리",
   "토폴로지를 쪼개는 것은 원래 요구(한 메시의 면별 색)를 바꾸며 관리 비용이 늘어납니다.")],
 "인덱스 primvar는 반복 값이 많을 때 저장 공간을 줄입니다.",
 ["PSRC-API-PRIMVAR"],
 secondary=["P5.1"]))

# ---------------- PL-M02-02 (P5.6 x6) ----------------
A(Q("PQ-D5-027", "PL-M02-02", "P5.6", "Intermediate", "code-analysis",
 "The points were edited but the extent was not. What does the code print?",
 "점은 수정했지만 extent는 수정하지 않았습니다. 코드는 무엇을 출력합니까?",
 [("[(10, 0, 0)...(11, 1, 0)]", "[(10, 0, 0)...(11, 1, 0)]", "BBoxCache는 작성된(오래된) extent를 사용하고 부모 변환 +10을 더합니다."),
  ("[(10, 0, 0)...(14, 2, 0)]", "[(10, 0, 0)...(14, 2, 0)]", "점을 다시 계산했다면 이 값이 나오지만, 캐시는 작성된 extent를 믿습니다."),
  ("[(0, 0, 0)...(1, 1, 0)]", "[(0, 0, 0)...(1, 1, 0)]", "월드 바운드에는 부모 변환(+10)이 적용됩니다."),
  ("[(0, 0, 0)...(4, 2, 0)]", "[(0, 0, 0)...(4, 2, 0)]", "새 점 기준 로컬 값이며, 월드 변환도 extent 갱신도 반영되지 않은 값입니다.")],
 "점을 수정하면 extent를 반드시 다시 계산해 작성해야 합니다(과제 5.6).",
 ["PSRC-API-BBOXCACHE", "PSRC-API-BOUNDABLE"],
 code=("python", 'from pxr import Usd, UsdGeom\nstage = Usd.Stage.CreateInMemory()\nUsdGeom.XformCommonAPI(UsdGeom.Xform.Define(stage, "/Arm")).SetTranslate((10, 0, 0))\nlink = UsdGeom.Mesh.Define(stage, "/Arm/Link")\nlink.CreatePointsAttr([(0, 0, 0), (1, 0, 0), (1, 1, 0)])\nlink.CreateExtentAttr(UsdGeom.PointBased.ComputeExtent(link.GetPointsAttr().Get()))\nlink.GetPointsAttr().Set([(0, 0, 0), (4, 0, 0), (4, 2, 0)])\ncache = UsdGeom.BBoxCache(Usd.TimeCode.Default(), [UsdGeom.Tokens.default_])\nprint(cache.ComputeWorldBound(link.GetPrim()).ComputeAlignedRange())'),
 check="out == '[(10, 0, 0)...(11, 1, 0)]'"))

A(Q("PQ-D5-028", "PL-M02-02", "P5.6", "Beginner", "concept",
 "In which space is a gprim's extent attribute expressed?", "gprim의 extent 어트리뷰트는 어느 공간 기준으로 표현됩니까?",
 [("The prim's own local space, without its transform", "자신의 변환을 뺀 프림 로컬 공간",
   "extent는 로컬 공간 경계 상자이며 변환은 바운드 계산 시 따로 적용됩니다."),
  ("World space, including all ancestor transforms", "모든 조상 변환을 포함한 월드 공간",
   "월드 바운드는 BBoxCache가 계산하는 값이지 extent가 아닙니다."),
  ("The parent prim's space, including the prim's transform", "프림 변환을 포함한 부모 프림 공간",
   "extent에는 자기 변환이 포함되지 않습니다."),
  ("Camera space of the default camera", "기본 카메라의 카메라 공간", "extent는 카메라와 무관합니다.")],
 "extent를 월드 좌표로 기록하는 것은 흔한 컨버터 실수입니다.",
 ["PSRC-API-BOUNDABLE"],
 check=("s = Usd.Stage.CreateInMemory(); m = UsdGeom.Mesh.Define(s, '/M'); UsdGeom.XformCommonAPI(m).SetTranslate((5, 0, 0))\n"
        "m.CreatePointsAttr([(0,0,0),(1,1,1)]); e = UsdGeom.Boundable.ComputeExtentFromPlugins(m, Usd.TimeCode.Default())\n"
        "assert e[0] == Gf.Vec3f(0,0,0) and e[1] == Gf.Vec3f(1,1,1)\nok = True")))

A(Q("PQ-D5-029", "PL-M02-02", "P5.6", "Intermediate", "scenario",
 "A soft-gripper simulation writes points at 120 time samples. How should extent be authored?",
 "소프트 그리퍼 시뮬레이션이 점을 120개의 타임 샘플로 기록합니다. extent는 어떻게 작성해야 합니까?",
 [("Author extent at the same 120 samples, computed from each sample's points",
   "같은 120개 시간에 각 시점의 점으로 계산한 extent를 작성한다",
   "점이 시간에 따라 변하면 extent도 같은 시간에 기록해야 모든 프레임의 바운드가 맞습니다."),
  ("Author a single default extent, computed once from the first frame's points", "첫 프레임으로 계산한 기본값 extent 하나를 작성한다",
   "다른 프레임에서는 오래된 바운드가 됩니다."),
  ("Leave extent unauthored; renderers always recompute it from points", "extent를 작성하지 않는다. 렌더러가 항상 점에서 다시 계산한다",
   "바운드 계산은 작성된 extent에 의존하는 경우가 많습니다."),
  ("Author extent only on the last frame because later samples win", "나중 샘플이 이기므로 마지막 프레임에만 extent를 작성한다",
   "타임 샘플에 '나중이 이긴다'는 규칙은 없습니다. 시간별로 값이 다릅니다.")],
 "LAB03 set_points()처럼 points와 extent를 같은 시간으로 함께 쓰는 함수를 둡니다.",
 ["PSRC-API-BOUNDABLE"],
 check=("s = Usd.Stage.CreateInMemory(); m = UsdGeom.Mesh.Define(s, '/M')\n"
        "m.GetPointsAttr().Set([(0,0,0),(1,1,1)], 1); m.GetPointsAttr().Set([(0,0,0),(2,2,2)], 2)\n"
        "m.GetExtentAttr().Set(UsdGeom.PointBased.ComputeExtent(m.GetPointsAttr().Get(1)))\n"
        "assert m.GetExtentAttr().Get(2)[1] == Gf.Vec3f(1,1,1)\nok = True")))

A(Q("PQ-D5-030", "PL-M02-02", "P5.6", "Advanced", "code-analysis",
 "Which line correctly updates the extent of the Points prim 'cloud' after its points changed?",
 "Points 프림 'cloud'의 점이 바뀐 뒤 extent를 올바르게 갱신하는 줄은 무엇입니까?",
 [("cloud.GetExtentAttr().Set(UsdGeom.Boundable.ComputeExtentFromPlugins(cloud, t))",
   "cloud.GetExtentAttr().Set(UsdGeom.Boundable.ComputeExtentFromPlugins(cloud, t))",
   "플러그인 경로는 Points의 widths(반지름)까지 반영합니다."),
  ("cloud.GetExtentAttr().Set(UsdGeom.PointBased.ComputeExtent(cloud.GetPointsAttr().Get(t)))",
   "cloud.GetExtentAttr().Set(UsdGeom.PointBased.ComputeExtent(cloud.GetPointsAttr().Get(t)))",
   "점 좌표만 사용하므로 widths만큼 경계가 작게 계산됩니다."),
  ("cloud.GetExtentAttr().Clear()", "cloud.GetExtentAttr().Clear()",
   "extent를 지우면 바운드 계산이 비효율적이거나 실패할 수 있습니다."),
  ("cloud.GetExtentAttr().Set(cloud.GetPointsAttr().Get(t)[:2])", "cloud.GetExtentAttr().Set(cloud.GetPointsAttr().Get(t)[:2])",
   "처음 두 점은 최소·최대점이 아닙니다.")],
 "Points와 Curves는 폭(widths)을 포함해 extent를 계산해야 합니다.",
 ["PSRC-API-BOUNDABLE"],
 code=("python", 'from pxr import Usd, UsdGeom\nstage = Usd.Stage.CreateInMemory()\ncloud = UsdGeom.Points.Define(stage, "/Lidar/Hits")\ncloud.CreatePointsAttr([(0, 0, 0), (2, 0, 0)])\ncloud.CreateWidthsAttr([0.5, 0.5])\nt = Usd.TimeCode.Default()'),
 check=("list(UsdGeom.Boundable.ComputeExtentFromPlugins(cloud, t)) == [Gf.Vec3f(-0.25,-0.25,-0.25), Gf.Vec3f(2.25,0.25,0.25)] "
        "and list(UsdGeom.PointBased.ComputeExtent(cloud.GetPointsAttr().Get(t))) == [Gf.Vec3f(0,0,0), Gf.Vec3f(2,0,0)]")))

A(Q("PQ-D5-031", "PL-M02-02", "P5.6", "Intermediate", "scenario",
 "After a CAD re-import, a robot base disappears near the edge of the viewport while it should still be on screen, and 'frame selected' zooms to the wrong size. What should be checked first?",
 "CAD를 다시 가져온 뒤 로봇 베이스가 아직 화면 안에 있어야 하는데 뷰포트 가장자리에서 사라지고, '선택 항목 맞춤'이 엉뚱한 크기로 확대됩니다. 무엇부터 확인해야 합니까?",
 [("Whether extent was recomputed after the points changed", "새 점을 쓴 뒤 extent를 다시 계산했는지",
   "오래된 extent는 컬링과 프레이밍 오류를 일으킵니다."),
  ("Whether the bound material uses a UsdPreviewSurface shader", "머티리얼이 UsdPreviewSurface를 쓰는지",
   "머티리얼은 경계와 무관합니다."),
  ("Whether the displayColor primvar uses indexed values", "displayColor primvar가 인덱스 방식인지",
   "색 표현 방식은 경계에 영향을 주지 않습니다."),
  ("Whether the layer was saved as .usdc instead of .usda", "레이어가 .usda 대신 .usdc로 저장됐는지",
   "파일 포맷은 값의 의미를 바꾸지 않습니다.")],
 "extent 문제는 '예상과 다른 시각 결과'(5.5/6.4)의 대표 원인입니다.",
 ["PSRC-API-BOUNDABLE", "PSRC-API-BBOXCACHE"]))

A(Q("PQ-D5-032", "PL-M02-02", "P5.6", "Intermediate", "code-analysis",
 "What does the code print?", "코드는 무엇을 출력합니까?",
 [("[(-1, -1, -1), (1, 1, 1)]", "[(-1, -1, -1), (1, 1, 1)]", "Cube의 size fallback은 2이므로 extent는 -1에서 1까지입니다."),
  ("[(0, 0, 0), (1, 1, 1)]", "[(0, 0, 0), (1, 1, 1)]", "Cube는 원점 중심입니다."),
  ("[(-2, -2, -2), (2, 2, 2)]", "[(-2, -2, -2), (2, 2, 2)]", "size는 한 변의 길이 2이므로 반은 1입니다."),
  ("None", "None", "플러그인 계산은 기본 도형의 extent도 계산합니다.")],
 "기본 도형도 size·radius를 바꾸면 extent를 함께 갱신해야 합니다.",
 ["PSRC-API-BOUNDABLE"],
 code=("python", 'from pxr import Usd, UsdGeom\nstage = Usd.Stage.CreateInMemory()\ncube = UsdGeom.Cube.Define(stage, "/Crate")\nprint(UsdGeom.Boundable.ComputeExtentFromPlugins(cube, Usd.TimeCode.Default()))'),
 check="out == '[(-1, -1, -1), (1, 1, 1)]'"))

# ---------------- PL-M02-03 (P8.2 x3, P8.3 x4) ----------------
A(Q("PQ-D8-004", "PL-M02-03", "P8.2", "Beginner", "concept",
 "Which info:id identifies the portable surface shader used for asset preview across renderers?",
 "렌더러 간 에셋 미리보기에 쓰는 이식 가능한 표면 셰이더의 info:id는 무엇입니까?",
 [("UsdPreviewSurface", "UsdPreviewSurface", "UsdPreviewSurface 규격은 렌더러 간 공통 해석을 목표로 합니다."),
  ("UsdUVTexture", "UsdUVTexture", "텍스처 샘플링 노드이며 표면 셰이더가 아닙니다."),
  ("UsdPrimvarReader_float3", "UsdPrimvarReader_float3", "primvar를 읽는 노드입니다."),
  ("UsdLuxShapingAPI", "UsdLuxShapingAPI", "조명 API 스키마이며 셰이더가 아닙니다.")],
 "UsdPreviewSurface 계열 노드: 표면(UsdPreviewSurface), 텍스처(UsdUVTexture), primvar 리더, Transform2d.",
 ["PSRC-SPEC-PREVIEWSURFACE"],
 check=("node = Sdr.Registry().GetShaderNodeByIdentifier('UsdPreviewSurface'); assert 'surface' in node.GetShaderOutputNames()\nok = True")))

A(Q("PQ-D8-005", "PL-M02-03", "P8.2", "Intermediate", "scenario",
 "A UsdPreviewSurface shader authors only inputs:metallic = 1. What diffuseColor and roughness will a conforming renderer use?",
 "UsdPreviewSurface 셰이더가 inputs:metallic = 1만 작성했습니다. 규격을 따르는 렌더러는 diffuseColor와 roughness로 무엇을 씁니까?",
 [("diffuseColor (0.18, 0.18, 0.18), roughness 0.5", "diffuseColor (0.18, 0.18, 0.18), roughness 0.5",
   "규격 기본값입니다. usd-core 26.11의 셰이더 레지스트리에서도 같은 값을 확인했습니다."),
  ("diffuseColor (1.0, 1.0, 1.0), roughness 0.0", "diffuseColor (1.0, 1.0, 1.0), roughness 0.0", "기본값이 아닙니다."),
  ("diffuseColor (0.0, 0.0, 0.0), roughness 1.0", "diffuseColor (0.0, 0.0, 0.0), roughness 1.0", "기본값이 아닙니다."),
  ("The shader is invalid until every input is authored", "모든 입력을 작성하기 전에는 셰이더가 무효이다",
   "작성하지 않은 입력은 규격 기본값을 씁니다.")],
 "작성되지 않은 입력은 규격 기본값을 사용합니다. 의도한 외형이 있으면 명시적으로 작성합니다.",
 ["PSRC-SPEC-PREVIEWSURFACE"],
 check=("node = Sdr.Registry().GetShaderNodeByIdentifier('UsdPreviewSurface')\n"
        "assert tuple(round(x, 3) for x in node.GetShaderInput('diffuseColor').GetDefaultValue()) == (0.18, 0.18, 0.18)\n"
        "assert node.GetShaderInput('roughness').GetDefaultValue() == 0.5\nok = True")))

A(Q("PQ-D8-006", "PL-M02-03", "P8.2", "Intermediate", "code-analysis",
 "The mesh renders with no material even though the network looks complete. Which line is missing?",
 "네트워크가 완성된 것처럼 보이는데 메시가 머티리얼 없이 렌더링됩니다. 빠진 줄은 무엇입니까?",
 [("mat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), 'surface')",
   "mat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), 'surface')",
   "Material의 outputs:surface가 셰이더에 연결되지 않으면 머티리얼에 표면이 없습니다."),
  ("surf.CreateInput('opacity', Sdf.ValueTypeNames.Float).Set(1.0)", "surf.CreateInput('opacity', Sdf.ValueTypeNames.Float).Set(1.0)",
   "opacity 기본값이 이미 1입니다."),
  ("surf.CreateInput('roughness', Sdf.ValueTypeNames.Float).ConnectToSource(mat.CreateInput('roughness', Sdf.ValueTypeNames.Float))", "surf.CreateInput('roughness', Sdf.ValueTypeNames.Float).ConnectToSource(mat.CreateInput('roughness', Sdf.ValueTypeNames.Float))", "머티리얼 인터페이스 연결은 선택 사항이며, 표면 출력 연결 누락을 해결하지 못합니다."),
  ("UsdGeom.Imageable(mesh).MakeVisible()", "UsdGeom.Imageable(mesh).MakeVisible()", "가시성은 이미 기본값(inherited)입니다.")],
 "Material → Shader 출력 연결은 필수입니다. ComputeSurfaceSource()로 확인할 수 있습니다.",
 ["PSRC-API-MATERIAL", "PSRC-SPEC-PREVIEWSURFACE"],
 code=("python", 'from pxr import Usd, UsdGeom, UsdShade, Sdf\nstage = Usd.Stage.CreateInMemory()\nmesh = UsdGeom.Mesh.Define(stage, "/Robot/Cover")\nmat = UsdShade.Material.Define(stage, "/Looks/Paint")\nsurf = UsdShade.Shader.Define(stage, "/Looks/Paint/Surface")\nsurf.CreateIdAttr("UsdPreviewSurface")\nsurf.CreateInput("diffuseColor", Sdf.ValueTypeNames.Color3f).Set((0.8, 0.2, 0.1))\nUsdShade.MaterialBindingAPI.Apply(mesh.GetPrim()).Bind(mat)'),
 check="not mat.ComputeSurfaceSource()[0]"))

A(Q("PQ-D8-007", "PL-M02-03", "P8.3", "Intermediate", "code-analysis",
 "What does the code print?", "코드는 무엇을 출력합니까?",
 [("/Looks/Rubber", "/Looks/Rubber", "기본 바인딩 강도(weakerThanDescendants)에서는 자손의 자기 바인딩이 이깁니다."),
  ("/Looks/Paint", "/Looks/Paint", "조상 바인딩은 자손에 자기 바인딩이 없을 때만 상속됩니다."),
  ("Nothing: two bindings conflict and neither applies", "아무것도: 두 바인딩이 충돌해 둘 다 적용되지 않는다",
   "충돌이 아니라 정해진 우선 규칙으로 해결됩니다."),
  ("/Looks/Paint and /Looks/Rubber together", "/Looks/Paint와 /Looks/Rubber 둘 다", "하나의 용도에 대해 하나의 머티리얼만 결정됩니다.")],
 "바인딩은 상속되며 기본적으로 자손이 이깁니다.",
 ["PSRC-API-MATBINDING"],
 code=("python", 'from pxr import Usd, UsdGeom, UsdShade\nstage = Usd.Stage.CreateInMemory()\nrobot = UsdGeom.Xform.Define(stage, "/Robot").GetPrim()\npad = UsdGeom.Mesh.Define(stage, "/Robot/Pad").GetPrim()\npaint = UsdShade.Material.Define(stage, "/Looks/Paint")\nrubber = UsdShade.Material.Define(stage, "/Looks/Rubber")\nUsdShade.MaterialBindingAPI.Apply(robot).Bind(paint)\nUsdShade.MaterialBindingAPI.Apply(pad).Bind(rubber)\nprint(UsdShade.MaterialBindingAPI(pad).ComputeBoundMaterial()[0].GetPath())'),
 check="out == '/Looks/Rubber'"))

A(Q("PQ-D8-008", "PL-M02-03", "P8.3", "Advanced", "scenario",
 "A safety-review layer must force every part of a robot to show a bright 'inspection' material, even parts that already have their own bindings. What should the review layer author on /Robot?",
 "안전 검토 레이어가 로봇의 모든 부품(자기 바인딩이 있는 부품 포함)에 눈에 띄는 '점검' 머티리얼을 강제로 보여야 합니다. 검토 레이어는 /Robot에 무엇을 작성해야 합니까?",
 [("A binding to Inspection with bindMaterialAs = strongerThanDescendants",
   "strongerThanDescendants로 Inspection에 바인딩",
   "조상 바인딩을 stronger로 지정하면 자손 바인딩보다 우선합니다."),
  ("A binding to Inspection with the default weakerThanDescendants strength", "기본 강도(weakerThanDescendants)로 Inspection에 바인딩",
   "기본은 자손 바인딩이 이기므로 자기 바인딩이 있는 부품에는 적용되지 않습니다."),
  ("A constant displayColor primvar on /Robot", "/Robot에 constant displayColor primvar",
   "머티리얼이 바인딩된 부품에서는 displayColor가 보통 무시됩니다."),
  ("A preview-purpose binding on /Robot", "/Robot에 preview 용도로 Inspection 바인딩",
   "용도를 바꿔도 자손의 allPurpose 바인딩 강도 문제는 해결되지 않습니다.")],
 "바인딩 강도(bindMaterialAs)는 조상-자손 우선순위를 바꿉니다.",
 ["PSRC-API-MATBINDING"],
 check=("s = Usd.Stage.CreateInMemory(); r = UsdGeom.Xform.Define(s, '/Robot').GetPrim(); p = UsdGeom.Mesh.Define(s, '/Robot/Pad').GetPrim()\n"
        "ins = UsdShade.Material.Define(s, '/L/Inspection'); rub = UsdShade.Material.Define(s, '/L/Rubber')\n"
        "UsdShade.MaterialBindingAPI.Apply(p).Bind(rub); UsdShade.MaterialBindingAPI.Apply(r).Bind(ins)\n"
        "assert UsdShade.MaterialBindingAPI(p).ComputeBoundMaterial()[0].GetPath() == rub.GetPath()\n"
        "UsdShade.MaterialBindingAPI(r).Bind(ins, bindingStrength=UsdShade.Tokens.strongerThanDescendants)\n"
        "assert UsdShade.MaterialBindingAPI(p).ComputeBoundMaterial()[0].GetPath() == ins.GetPath()\nok = True")))

A(Q("PQ-D8-009", "PL-M02-03", "P8.3", "Advanced", "code-analysis",
 "What do the two print() calls output?", "두 print()는 무엇을 출력합니까?",
 [("/Looks/Fast then /Looks/Paint", "/Looks/Fast 다음 /Looks/Paint",
   "preview 요청에는 preview 바인딩이, full 요청에는 preview 바인딩이 아닌 allPurpose 바인딩이 쓰입니다."),
  ("/Looks/Fast then /Looks/Fast", "/Looks/Fast 다음 /Looks/Fast", "preview 바인딩은 full 요청에 쓰이지 않습니다."),
  ("/Looks/Paint then /Looks/Paint", "/Looks/Paint 다음 /Looks/Paint", "preview 요청에는 preview 바인딩이 우선합니다."),
  ("/Looks/Paint then /Looks/Fast", "/Looks/Paint 다음 /Looks/Fast", "결과가 거꾸로입니다.")],
 "용도별 바인딩이 없으면 allPurpose 바인딩으로 돌아갑니다.",
 ["PSRC-API-MATBINDING"],
 code=("python", 'from pxr import Usd, UsdGeom, UsdShade\nstage = Usd.Stage.CreateInMemory()\nlink = UsdGeom.Mesh.Define(stage, "/Robot/Link").GetPrim()\npaint = UsdShade.Material.Define(stage, "/Looks/Paint")\nfast = UsdShade.Material.Define(stage, "/Looks/Fast")\napi = UsdShade.MaterialBindingAPI.Apply(link)\napi.Bind(paint)\napi.Bind(fast, materialPurpose=UsdShade.Tokens.preview)\nprint(api.ComputeBoundMaterial(UsdShade.Tokens.preview)[0].GetPath())\nprint(api.ComputeBoundMaterial(UsdShade.Tokens.full)[0].GetPath())'),
 check="out.split() == ['/Looks/Fast', '/Looks/Paint']"))

A(Q("PQ-D8-010", "PL-M02-03", "P8.3", "Intermediate", "scenario",
 "A validation script finds 'rel material:binding' on many meshes, but GetAppliedSchemas() is empty on them. What is the recommended fix?",
 "검증 스크립트가 많은 메시에서 'rel material:binding'을 찾았지만 GetAppliedSchemas()는 비어 있습니다. 권장하는 수정은?",
 [("Apply UsdShade.MaterialBindingAPI to those prims",
   "해당 프림에 UsdShade.MaterialBindingAPI를 적용한다",
   "바인딩 프림에는 MaterialBindingAPI가 적용되어야 합니다. usd-core 26.11은 경고 후 해석하지만 엄격 모드에서는 무시될 수 있습니다."),
  ("Delete the relationships; bindings without the API are always ignored",
   "관계를 삭제한다. API가 없는 바인딩은 항상 무시된다",
   "26.11에서는 경고와 함께 해석되므로 '항상 무시'는 사실이 아니며, 삭제는 데이터 손실입니다."),
  ("Rename the relationship to material:binding:preview", "관계 이름을 material:binding:preview로 바꾼다",
   "용도 이름을 바꾸는 것은 문제와 무관하며 의미를 바꿉니다."),
  ("Move the relationship onto the Material prim instead", "관계를 Material 프림으로 옮긴다",
   "바인딩은 지오메트리 쪽에 작성합니다.")],
 "usd-core 26.11 실행 결과: API 없이 관계만 있으면 \"MaterialBindingAPI is not applied\" 경고를 내고 바인딩은 해석합니다.",
 ["PSRC-API-MATBINDING"],
 check=("s = Usd.Stage.CreateInMemory(); m = UsdGeom.Mesh.Define(s, '/G').GetPrim(); mat = UsdShade.Material.Define(s, '/Mat')\n"
        "m.CreateRelationship('material:binding').SetTargets([mat.GetPath()])\nassert m.GetAppliedSchemas() == []\n"
        "UsdShade.MaterialBindingAPI.Apply(m); assert m.GetAppliedSchemas() == ['MaterialBindingAPI']\n"
        "assert UsdShade.MaterialBindingAPI(m).ComputeBoundMaterial()[0].GetPath() == mat.GetPath()\nok = True")))

# ---------------- PL-M02-04 (P8.4 x6) ----------------
A(Q("PQ-D8-011", "PL-M02-04", "P8.4", "Intermediate", "concept",
 "In a network that reads diffuse colour from the displayColor primvar, what should inputs:varname of the UsdPrimvarReader_float3 contain?",
 "displayColor primvar에서 diffuse 색을 읽는 네트워크에서 UsdPrimvarReader_float3의 inputs:varname에는 무엇을 넣어야 합니까?",
 [("displayColor", "displayColor", "varname은 primvars: 네임스페이스를 뺀 primvar 이름입니다."),
  ("primvars:displayColor", "primvars:displayColor", "어트리뷰트 전체 이름이 아니라 primvar 이름을 씁니다."),
  ("</Robot/Geom/Cover.primvars:displayColor>", "</Robot/Geom/Cover.primvars:displayColor>",
   "varname은 경로가 아닙니다. 바인딩된 지오메트리에서 이름으로 찾습니다."),
  ("diffuseColor", "diffuseColor", "그것은 UsdPreviewSurface의 입력 이름입니다.")],
 "리더는 바인딩된 지오메트리에서 이름으로 primvar를 찾으므로 하나의 머티리얼을 여러 메시가 공유할 수 있습니다.",
 ["PSRC-SPEC-PREVIEWSURFACE", "PSRC-UG-PRIMVARS"]))

A(Q("PQ-D8-012", "PL-M02-04", "P8.4", "Intermediate", "code-analysis",
 "Which two lines complete the network so that diffuseColor comes from the displayColor primvar?",
 "diffuseColor가 displayColor primvar에서 오도록 네트워크를 완성하는 두 줄은 무엇입니까?",
 [("reader.CreateInput('varname', Sdf.ValueTypeNames.String).Set('displayColor') and surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(result)",
   "reader.CreateInput('varname', Sdf.ValueTypeNames.String).Set('displayColor') 와 surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(result)",
   "리더에 읽을 이름을 주고, 리더 출력(result)을 표면의 diffuseColor 입력에 연결합니다."),
  ("reader.CreateInput('varname', Sdf.ValueTypeNames.String).Set('displayColor') and result.ConnectToSource(surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f))",
   "reader.CreateInput('varname', Sdf.ValueTypeNames.String).Set('displayColor') 와 result.ConnectToSource(surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f))",
   "연결 방향이 거꾸로입니다. 입력이 출력을 소스로 가리켜야 합니다."),
  ("surf.CreateInput('varname', Sdf.ValueTypeNames.String).Set('displayColor') and surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(result)",
   "surf.CreateInput('varname', Sdf.ValueTypeNames.String).Set('displayColor') 와 surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(result)",
   "varname은 UsdPreviewSurface가 아니라 리더의 입력입니다."),
  ("reader.CreateInput('varname', Sdf.ValueTypeNames.String).Set('primvars:displayColor') and surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(result)",
   "reader.CreateInput('varname', Sdf.ValueTypeNames.String).Set('primvars:displayColor') 와 surf.CreateInput('diffuseColor', Sdf.ValueTypeNames.Color3f).ConnectToSource(result)",
   "varname에 primvars: 접두사를 넣으면 primvar를 찾지 못해 fallback 색이 나옵니다.")],
 "셰이더 연결은 '입력 → 소스 출력' 방향으로 작성합니다.",
 ["PSRC-SPEC-PREVIEWSURFACE", "PSRC-API-MATERIAL"],
 code=("python", 'from pxr import Usd, UsdShade, Sdf\nstage = Usd.Stage.CreateInMemory()\nmat = UsdShade.Material.Define(stage, "/Looks/Team")\nsurf = UsdShade.Shader.Define(stage, "/Looks/Team/Surface")\nsurf.CreateIdAttr("UsdPreviewSurface")\nreader = UsdShade.Shader.Define(stage, "/Looks/Team/Reader")\nreader.CreateIdAttr("UsdPrimvarReader_float3")\nresult = reader.CreateOutput("result", Sdf.ValueTypeNames.Float3)\n# ??? two lines ???\nmat.CreateSurfaceOutput().ConnectToSource(surf.ConnectableAPI(), "surface")'),
 check=None,
 noteKo="정답 두 줄을 삽입한 버전을 별도 검사 스크립트로 실행해 연결 결과를 확인함 (check_extra)"))

A(Q("PQ-D8-013", "PL-M02-04", "P8.4", "Intermediate", "scenario",
 "A shared 'TeamColor' material reads displayColor through a primvar reader with fallback (1, 0, 1). One robot part renders magenta. What is the most likely cause?",
 "공유 머티리얼 'TeamColor'가 fallback (1, 0, 1)인 primvar 리더로 displayColor를 읽습니다. 로봇 부품 하나가 마젠타로 렌더링됩니다. 가장 가능성 높은 원인은?",
 [("That part (and its ancestors) has no displayColor primvar", "그 부품(과 조상)에 displayColor primvar가 없다",
   "primvar가 없으면 리더는 fallback을 내보냅니다. 마젠타 fallback은 이런 누락을 드러내기 위한 것입니다."),
  ("The material is bound with strongerThanDescendants", "머티리얼이 strongerThanDescendants로 바인딩되었다",
   "바인딩 강도는 어떤 머티리얼이 쓰이는지를 바꿀 뿐 리더 값과 무관합니다."),
  ("The part's mesh is saved in a .usdc layer", "부품 메시가 .usdc 레이어에 저장되어 있다", "포맷은 무관합니다."),
  ("UsdPreviewSurface does not support connected inputs", "UsdPreviewSurface는 연결된 입력을 지원하지 않는다",
   "diffuseColor는 연결을 받을 수 있습니다.")],
 "눈에 띄는 fallback 색은 연결 누락 진단에 유용합니다(LAB04 diagnose_look).",
 ["PSRC-SPEC-PREVIEWSURFACE", "PSRC-UG-PRIMVARS"]))

A(Q("PQ-D8-014", "PL-M02-04", "P8.4", "Advanced", "code-analysis",
 "What does the code print?", "코드는 무엇을 출력합니까?",
 [("Reader result", "Reader result", "GetConnectedSources()의 첫 소스는 리더 셰이더이며 출력 이름은 result입니다."),
  ("Surface diffuseColor", "Surface diffuseColor", "그것은 연결을 받는 쪽(입력)입니다."),
  ("Team surface", "Team surface", "머티리얼의 surface 출력은 diffuseColor의 소스가 아닙니다."),
  ("Reader varname", "Reader varname", "varname은 리더의 입력이지 출력이 아닙니다.")],
 "연결 검사: GetConnectedSources()는 (유효 소스 목록, 무효 소스 목록)을 돌려줍니다(usd-core 26.11).",
 ["PSRC-API-MATERIAL"],
 code=("python", 'from pxr import Usd, UsdShade, Sdf\nstage = Usd.Stage.CreateInMemory()\nmat = UsdShade.Material.Define(stage, "/Looks/Team")\nsurf = UsdShade.Shader.Define(stage, "/Looks/Team/Surface")\nreader = UsdShade.Shader.Define(stage, "/Looks/Team/Reader")\nresult = reader.CreateOutput("result", Sdf.ValueTypeNames.Float3)\nsurf.CreateInput("diffuseColor", Sdf.ValueTypeNames.Color3f).ConnectToSource(result)\nvalid, invalid = surf.GetInput("diffuseColor").GetConnectedSources()\nprint(valid[0].source.GetPrim().GetName(), valid[0].sourceName)'),
 check="out == 'Reader result'"))

A(Q("PQ-D8-015", "PL-M02-04", "P8.4", "Intermediate", "scenario",
 "A robot decal uses a normal map through UsdUVTexture. The lighting looks wrong. Which input setting should be checked on the normal-map texture node?",
 "로봇 데칼이 UsdUVTexture로 노멀 맵을 씁니다. 조명이 이상하게 보입니다. 노멀 맵 텍스처 노드에서 어떤 입력을 확인해야 합니까?",
 [("sourceColorSpace should be 'raw'", "sourceColorSpace가 'raw'여야 한다",
   "노멀 맵은 색이 아닌 데이터이므로 sRGB 변환이 적용되면 안 됩니다."),
  ("sourceColorSpace should be 'sRGB'", "sourceColorSpace가 'sRGB'여야 한다", "sRGB 변환은 데이터 값을 왜곡합니다."),
  ("wrapS should be 'black'", "wrapS가 'black'이어야 한다", "가장자리 반복 방식은 조명 오류의 주 원인이 아닙니다."),
  ("fallback should be (1, 1, 1, 1)", "fallback이 (1, 1, 1, 1)이어야 한다", "fallback은 파일을 읽지 못할 때만 쓰입니다.")],
 "데이터 텍스처(노멀, 거칠기 등)는 raw, 색 텍스처는 보통 sRGB 또는 auto입니다.",
 ["PSRC-SPEC-PREVIEWSURFACE"],
 check=("node = Sdr.Registry().GetShaderNodeByIdentifier('UsdUVTexture'); assert node.GetShaderInput('sourceColorSpace').GetDefaultValue() == 'auto'\nok = True"),
 noteKo="raw 권장은 규격 문서 근거. 레지스트리에서는 sourceColorSpace 입력과 기본값 auto만 실행 확인"))

A(Q("PQ-D8-016", "PL-M02-04", "P8.4", "Advanced", "scenario",
 "Artists should adjust roughness of a referenced robot material without editing the shading network inside it. What structure supports this best?",
 "아티스트가 레퍼런스된 로봇 머티리얼 내부 네트워크를 편집하지 않고 roughness를 조정해야 합니다. 이를 가장 잘 지원하는 구조는?",
 [("Expose inputs:roughness on the Material and connect the shader to it",
   "Material에 inputs:roughness를 노출하고 셰이더 입력을 연결한다",
   "머티리얼 인터페이스 입력을 덮어쓰면 내부 구조를 몰라도 외형을 조정할 수 있습니다."),
  ("Duplicate the whole material once for every roughness value needed", "필요한 roughness 값마다 머티리얼 전체를 복제한다",
   "관리 비용이 크고 일관성이 깨집니다."),
  ("Store the roughness value in customData on each bound mesh", "바인딩된 각 메시의 customData에 roughness 값을 저장한다", "셰이더는 customData를 읽지 않습니다."),
  ("Ask artists to edit the shader prim inside the referenced file", "아티스트에게 레퍼런스된 파일 안의 셰이더 프림을 직접 편집하게 한다",
   "원본 에셋을 직접 수정하는 비파괴 원칙 위반입니다.")],
 "LAB04·PCX-M02-04-b의 머티리얼 인터페이스 예제를 참고하세요.",
 ["PSRC-API-MATERIAL", "PSRC-SPEC-PREVIEWSURFACE"],
 check=("s = Usd.Stage.CreateInMemory(); m = UsdShade.Material.Define(s, '/M'); sh = UsdShade.Shader.Define(s, '/M/S')\n"
        "k = m.CreateInput('roughness', Sdf.ValueTypeNames.Float); k.Set(0.7)\n"
        "i = sh.CreateInput('roughness', Sdf.ValueTypeNames.Float); i.ConnectToSource(k)\n"
        "src = i.GetConnectedSources()[0][0]; assert src.source.GetPath() == m.GetPath() and src.sourceName == 'roughness'\nok = True")))

# ---------------- PL-M02-05 (P5.5 x3, P6.4 x3) ----------------
A(Q("PQ-D5-033", "PL-M02-05", "P5.5", "Intermediate", "scenario",
 "Hard-edged CAD brackets imported as polygon meshes look rounded and slightly shrunken in the renderer. What is the most likely cause?",
 "폴리곤 메시로 가져온 각진 CAD 브래킷이 렌더러에서 둥글고 약간 작아 보입니다. 가장 가능성 높은 원인은?",
 [("subdivisionScheme is unauthored, so catmullClark applies", "subdivisionScheme 미작성으로 catmullClark가 적용됐다",
   "폴리곤 모델은 subdivisionScheme = none을 명시해야 합니다."),
  ("The meshes have no displayColor primvar authored on them", "메시에 displayColor primvar가 작성되지 않았다", "색과 형상은 무관합니다."),
  ("orientation is rightHanded instead of leftHanded", "orientation이 leftHanded가 아니라 rightHanded이다", "면 방향은 둥글게 보이는 현상과 무관합니다."),
  ("The extent was authored in local space, not world space", "extent가 월드가 아닌 로컬 공간으로 작성됐다", "extent는 원래 로컬 공간 값입니다.")],
 "Mesh의 subdivisionScheme fallback은 catmullClark입니다. CAD·폴리곤 데이터 변환기는 none을 작성해야 합니다.",
 ["PSRC-API-MESH"],
 check=("s = Usd.Stage.CreateInMemory(); m = UsdGeom.Mesh.Define(s, '/B'); assert m.GetSubdivisionSchemeAttr().Get() == 'catmullClark'\nok = True")))

A(Q("PQ-D5-034", "PL-M02-05", "P5.5", "Intermediate", "code-analysis",
 "What does the code print?", "코드는 무엇을 출력합니까?",
 [("invisible", "invisible", "조상 /Cell이 invisible이면 자손의 계산된 가시성도 invisible입니다."),
  ("inherited", "inherited", "inherited는 Bracket에 작성된(기본) 값이며, 계산된 결과는 조상 상태를 반영합니다."),
  ("visible", "visible", "조상이 숨겨져 있으므로 visible이 아닙니다."),
  ("None", "None", "ComputeVisibility는 항상 토큰을 돌려줍니다.")],
 "가시성은 상속됩니다. 진단 시 attribute 값이 아니라 ComputeVisibility()를 봅니다.",
 ["PSRC-API-IMAGEABLE"],
 code=("python", 'from pxr import Usd, UsdGeom\nstage = Usd.Stage.CreateInMemory()\ncell = UsdGeom.Xform.Define(stage, "/Cell")\nbracket = UsdGeom.Mesh.Define(stage, "/Cell/Bracket")\nUsdGeom.Imageable(cell).MakeInvisible()\nprint(UsdGeom.Imageable(bracket).ComputeVisibility())'),
 check="out == 'invisible'"))

A(Q("PQ-D5-035", "PL-M02-05", "P5.5", "Advanced", "scenario",
 "A gripper asset authored in centimetres (metersPerUnit 0.01) is referenced into a robot cell authored in metres (metersPerUnit 1). Nothing else is done. What will users see?",
 "센티미터 단위(metersPerUnit 0.01)로 작성된 그리퍼 에셋을 미터 단위(metersPerUnit 1) 로봇 셀에 레퍼런스했습니다. 다른 조치는 하지 않았습니다. 사용자는 무엇을 보게 됩니까?",
 [("It appears 100 times too large; references do not convert units",
   "100배 크게 보인다. 레퍼런스는 단위를 변환하지 않는다",
   "에셋의 값 10(cm 의도)이 셀에서는 10m로 해석됩니다. 단위 보정 변환을 명시해야 합니다."),
  ("The gripper's units are converted automatically, so it looks correct", "그리퍼 단위가 자동으로 변환되어 올바르게 보인다", "USD는 레퍼런스 시 단위를 자동 변환하지 않습니다."),
  ("The gripper appears 100 times too small after composition", "합성 후 그리퍼가 100배 작게 보인다", "방향이 반대입니다."),
  ("Composition stops and the reference fails with a unit-mismatch error", "합성이 멈추고 단위 불일치 오류로 레퍼런스가 실패한다", "오류 없이 합성됩니다.")],
 "단위·upAxis 불일치는 '예상과 다른 시각 결과'의 대표 원인입니다. 검증기에서 레이어 메타데이터를 비교합니다.",
 ["PSRC-LO-UNITS"],
 check=("g = Sdf.Layer.CreateAnonymous(); g.ImportFromString('#usda 1.0\\n(\\n metersPerUnit = 0.01\\n defaultPrim = \"G\"\\n)\\ndef Xform \"G\" {\\n double3 xformOp:translate = (10, 0, 0)\\n uniform token[] xformOpOrder = [\"xformOp:translate\"]\\n}\\n')\n"
        "s = Usd.Stage.CreateInMemory(); UsdGeom.SetStageMetersPerUnit(s, 1.0); p = s.DefinePrim('/Cell/G'); p.GetReferences().AddReference(g.identifier)\n"
        "assert p.GetAttribute('xformOp:translate').Get()[0] == 10.0 and UsdGeom.GetStageMetersPerUnit(s) == 1.0\nok = True")))

A(Q("PQ-D6-001", "PL-M02-05", "P6.4", "Intermediate", "scenario",
 "A team changes primvars:displayColor on a mesh, but the rendered colour does not change. ComputeBoundMaterial() returns a UsdPreviewSurface material with a constant diffuseColor. What explains this?",
 "팀이 메시의 primvars:displayColor를 바꿨지만 렌더링 색이 바뀌지 않습니다. ComputeBoundMaterial()은 상수 diffuseColor를 가진 UsdPreviewSurface 머티리얼을 돌려줍니다. 원인은?",
 [("The bound material sets the colour; displayColor is just a fallback",
   "바인딩된 머티리얼이 색을 정하며 displayColor는 대체 표시용이다",
   "머티리얼이 displayColor를 primvar 리더로 읽도록 연결되지 않았다면 displayColor 변경은 반영되지 않습니다."),
  ("displayColor must be authored as an indexed primvar to be visible", "displayColor는 인덱스 primvar로 작성해야만 보인다", "인덱스 여부는 무관합니다."),
  ("displayColor only works on prims with kind = component", "displayColor는 kind = component 프림에서만 동작한다", "kind와 무관합니다."),
  ("The layer must be reloaded before any primvar edits are applied", "primvar 편집을 적용하려면 레이어를 다시 열어야 한다", "편집은 즉시 합성 결과에 반영됩니다.")],
 "색을 데이터로 구동하려면 PL-M02-04의 primvar 리더 네트워크를 사용합니다.",
 ["PSRC-UG-RENDERING", "PSRC-API-MATBINDING"],
 secondary=["P5.5"]))

A(Q("PQ-D6-002", "PL-M02-05", "P6.4", "Advanced", "code-analysis",
 "This diagnostic reports one problem for the mesh below. Which one?",
 "이 진단 코드는 아래 메시에서 문제 하나를 보고합니다. 무엇입니까?",
 [("displayColor: 1 value for vertex interpolation, 4 needed", "displayColor: vertex 보간인데 값 1개, 4개 필요",
   "점 4개 메시의 vertex primvar는 값 4개가 필요합니다."),
  ("displayColor: 4 values for constant interpolation", "displayColor: constant 보간인데 값 4개", "보간은 vertex로 작성되어 있습니다."),
  ("extent is stale", "extent가 오래되었다", "이 진단 코드는 extent를 검사하지 않습니다. 출력은 primvar 개수 문제입니다."),
  ("displayColor is not a valid primvar name", "displayColor는 유효한 primvar 이름이 아니다", "displayColor는 표준 primvar입니다.")],
 "개수-보간 불일치는 렌더러가 primvar를 무시하게 만듭니다. LAB03의 check_primvars와 같은 논리입니다.",
 ["PSRC-API-PRIMVAR", "PSRC-UG-PRIMVARS"],
 secondary=["P5.5", "P5.1"],
 code=("python", 'from pxr import Usd, UsdGeom, Sdf\nstage = Usd.Stage.CreateInMemory()\nm = UsdGeom.Mesh.Define(stage, "/Bracket")\nm.CreatePointsAttr([(0,0,0),(1,0,0),(1,1,0),(0,1,0)])\nm.CreateFaceVertexCountsAttr([4]); m.CreateFaceVertexIndicesAttr([0,1,2,3])\nm.CreateDisplayColorPrimvar(UsdGeom.Tokens.vertex).Set([(1, 0, 0)])\nneed = {"constant": 1, "uniform": 1, "vertex": 4, "varying": 4, "faceVarying": 4}\nfor pv in UsdGeom.PrimvarsAPI(m).GetPrimvarsWithValues():\n    n = len(pv.Get())\n    if n != need[pv.GetInterpolation()]:\n        print(pv.GetPrimvarName(), n, pv.GetInterpolation(), need[pv.GetInterpolation()])'),
 check="out == 'displayColor 1 vertex 4'"))

A(Q("PQ-D6-003", "PL-M02-05", "P6.4", "Intermediate", "scenario",
 "Collision helper meshes appear in a viewport but never in final renders. Their purpose attribute is 'guide'. What is the correct assessment?",
 "충돌 보조 메시가 뷰포트에는 보이지만 최종 렌더에는 나오지 않습니다. purpose 어트리뷰트는 'guide'입니다. 올바른 판단은?",
 [("Expected: guide prims are excluded from default renders", "정상이다: guide 용도 프림은 기본 렌더에서 제외된다",
   "purpose는 렌더 대상 분류입니다. guide는 보조 표시용으로 최종 렌더에 포함되지 않습니다."),
  ("A bug: purpose only affects bounding-box computation", "버그다: purpose는 바운드 계산에만 영향을 준다", "purpose는 렌더 포함 여부도 결정합니다."),
  ("The meshes need a displayColor primvar before they can render", "메시가 렌더되려면 먼저 displayColor primvar가 필요하다", "색 유무와 렌더 포함 여부는 별개입니다."),
  ("The meshes are inactive in the composed stage", "합성된 스테이지에서 메시가 비활성 상태다", "비활성 프림은 뷰포트에도 나타나지 않습니다.")],
 "보이지 않는 문제 진단: visibility(상속) → purpose → active → 로드 상태 순서로 확인합니다.",
 ["PSRC-API-IMAGEABLE", "PSRC-UG-RENDERING"],
 secondary=["P5.5"],
 check=("s = Usd.Stage.CreateInMemory(); m = UsdGeom.Mesh.Define(s, '/C'); m.GetPurposeAttr().Set(UsdGeom.Tokens.guide)\n"
        "assert UsdGeom.Imageable(m).ComputePurpose() == 'guide'\nok = True")))
