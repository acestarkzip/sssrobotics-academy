# 실전 모의고사 10회분 미리보기 (550문항)

> 자동 생성 문서입니다(`build_mock.py`). 직접 수정하지 마세요. 설계 기준은 [MOCK_DESIGN.md](MOCK_DESIGN.md)에 있습니다.

> 모든 문항은 공식 스터디 가이드의 과제를 바탕으로 자체 제작한 예상문제입니다. 실제 시험에 나온 문항을 옮기거나 NVIDIA가 제공한 문항이 아닙니다.

## 실전 모의고사 1회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 14, 'B': 13, 'C': 15, 'D': 13}

### 1. QM-01-001 · D1 1.1 · Intermediate · 이해 · doc-verified

You open cell.usda, which sublayers layout.usda and lighting.usda. What does stage.GetRootLayer() return?

> cell.usda를 열었고, 이 파일은 layout.usda와 lighting.usda를 서브레이어로 가집니다. stage.GetRootLayer()는 무엇을 돌려줍니까?

- **A.** The strongest sublayer, layout.usda, because it is listed first / 목록 맨 앞에 있어 가장 강한 서브레이어인 layout.usda
  - [오답 · 함정: 가장 강한 서브레이어 = 루트] 서브레이어 순서는 강도를 정할 뿐입니다. 루트 레이어는 스테이지를 열 때 시작점이 된 파일입니다.
- **B.** The layer for cell.usda, the file the stage was opened from / 스테이지를 열 때 시작점이 된 cell.usda 레이어 ✅
  - [정답] 루트 레이어는 스테이지를 연 파일 그 자체입니다. 서브레이어들은 루트 레이어가 연결한 레이어로, 루트 레이어와 함께 레이어 스택을 이룹니다.
- **C.** A new anonymous layer that holds the composed result of all three / 세 파일을 합친 결과를 담은 새 익명 레이어
  - [오답 · 함정: 루트 = 합성 결과] 합성 결과는 스테이지이지 레이어가 아닙니다. 합친 결과를 레이어로 만들려면 Flatten을 따로 호출해야 합니다.
- **D.** The session layer, because it is stronger than every other layer / 다른 모든 레이어보다 강한 세션 레이어
  - [오답 · 함정: 가장 강한 레이어 = 루트] 세션 레이어는 루트보다 강하지만 루트 레이어가 아닙니다. GetSessionLayer()로 따로 얻습니다.

<details><summary>종합 해설</summary>

정답: B. 루트 레이어는 스테이지를 연 파일(cell.usda)입니다.  
  
왜 그런가요?  
스테이지는 루트 레이어에서 시작해 그 레이어가 연결한 서브레이어를 모두 합칩니다. 루트 레이어, 서브레이어, 세션 레이어는 각각 역할이 다르므로 '가장 강한 것'과 '시작점'을 섞지 않아야 합니다.  
  
기억 팁: 루트 = 내가 연 파일.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### 2. QM-01-002 · D1 1.1 · Intermediate · 이해 · doc-verified

layout.usda defines /Cell/Robot, and shot.usda (stronger) has an over for /Cell/Robot that sets its color. How many prims at /Cell/Robot does the composed stage contain?

> layout.usda는 /Cell/Robot을 정의(def)하고, 더 강한 shot.usda는 /Cell/Robot에 over로 색을 지정합니다. 합성된 스테이지에서 /Cell/Robot 경로의 프림은 몇 개입니까?

- **A.** Two prims, one from each layer, shown side by side in the scene / 레이어마다 하나씩, 장면에 나란히 보이는 프림 두 개
  - [오답 · 함정: 레이어 수 = 프림 수] 같은 경로의 오피니언은 한 프림으로 합쳐집니다. 경로가 같으면 프림도 하나입니다.
- **B.** None, because a def and an over on one path conflict with each other / 없다. 같은 경로의 def와 over가 서로 충돌하기 때문
  - [오답 · 함정: def와 over는 충돌한다] over는 '이미 있는 프림에 오피니언을 보탠다'는 뜻이므로 def와 자연스럽게 합쳐집니다.
- **C.** Two prims, but the one from the weaker layout.usda is hidden / 프림은 두 개지만, 약한 layout.usda의 프림이 숨겨진다
  - [오답 · 함정: 약한 쪽 프림이 가려진다] 강도는 같은 프로퍼티의 값 중 무엇을 쓸지 정할 뿐, 프림을 따로 만들거나 숨기지 않습니다.
- **D.** One prim whose opinions are combined from both layers / 두 레이어의 오피니언을 합친 프림 하나 ✅
  - [정답] 스테이지에서 한 경로에는 프림이 하나뿐입니다. layout.usda의 정의와 shot.usda의 색 오피니언이 합쳐져 하나의 프림을 이룹니다.

<details><summary>종합 해설</summary>

정답: D. 같은 경로의 오피니언은 하나의 프림으로 합쳐집니다.  
  
왜 그런가요?  
파일(레이어) 수와 프림 수는 다릅니다. 여러 레이어가 같은 경로에 오피니언을 적으면 스테이지에서는 그 경로의 프림 하나가 되고, 같은 프로퍼티에 값이 겹칠 때만 강도 규칙이 어느 값을 쓸지 정합니다.  
  
기억 팁: 경로 하나 = 프림 하나.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1단계 '레이어: 내용을 적어 두는 문서', 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### 3. QM-01-003 · D1 1.2 · Intermediate · 적용 · doc-verified

A camera rig must keep pointing at the robot it tracks, and the link must stay correct when the rig asset is referenced into other scenes. How should the link be stored?

> 카메라 리그가 추적하는 로봇을 계속 가리켜야 하고, 리그 에셋을 다른 장면에 레퍼런스해도 연결이 올바르게 유지되어야 합니다. 이 연결은 어떻게 저장해야 합니까?

- **A.** As a relationship whose target is the tracked robot prim / 추적 대상 로봇 프림을 타깃으로 하는 릴레이션십 ✅
  - [정답] 릴레이션십은 경로를 '연결'로 저장하므로, 레퍼런스로 위치가 바뀌어도 USD가 경로를 함께 옮겨 줍니다(리맵).
- **B.** As a string attribute that holds the robot's full prim path / 로봇의 전체 프림 경로를 담은 문자열 어트리뷰트
  - [오답 · 함정: 경로를 글자로 적으면 된다] 문자열은 단순한 글자라서 레퍼런스할 때 리맵되지 않습니다. 새 장면에서는 엉뚱한 경로를 가리킵니다.
- **C.** As customData on the camera, with a key named trackedRobot / 카메라의 customData에 trackedRobot이라는 키로 기록
  - [오답 · 함정: 메타데이터면 연결이 된다] customData는 주석일 뿐 경로를 연결로 다루지 않습니다. 리맵도 일어나지 않습니다.
- **D.** As a token attribute, since tokens are remapped like paths / 토큰은 경로처럼 리맵되므로 토큰 어트리뷰트
  - [오답 · 함정: 토큰은 특별하다] 토큰도 문자열 계열의 값입니다. 경로 리맵은 릴레이션십(과 경로 값 타입)에만 적용됩니다.

<details><summary>종합 해설</summary>

정답: A. 다른 프림을 가리키는 연결은 릴레이션십으로 저장합니다.  
  
왜 그런가요?  
릴레이션십의 타깃은 USD가 '경로'로 이해합니다. 그래서 에셋을 다른 위치에 레퍼런스하면 타깃 경로도 새 위치에 맞게 바뀝니다. 문자열에 적은 경로는 그런 처리를 받지 못합니다.  
  
기억 팁: 가리키기 = 릴레이션십, 글자 = 리맵 안 됨.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로', 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### 4. QM-01-004 · D1 1.2 · Beginner · 기억 · doc-verified

Which value type is the usual choice for an attribute that stores an RGB display color?

> RGB 표시 색상을 저장하는 어트리뷰트에 보통 쓰는 값 타입은 무엇입니까?

- **A.** token, because a color is one of a fixed set of names / 색은 정해진 이름 중 하나이므로 token
  - [오답 · 함정: 색 이름 = 색 값] token은 'red' 같은 이름을 담을 수 있지만 RGB 값 세 개를 담는 타입이 아닙니다.
- **B.** rel, because the color points to a material prim / 색은 재질 프림을 가리키므로 rel
  - [오답 · 함정: 색 = 재질 연결] rel은 릴레이션십 선언입니다. 재질을 연결할 때는 쓰지만 색 값 자체를 담지는 않습니다.
- **C.** color3f, a typed value made of three floats / 실수 세 개로 이루어진 타입 값 color3f ✅
  - [정답] 어트리뷰트는 타입이 정해진 값을 담습니다. RGB 색은 실수 세 개로 이루어진 color3f로 저장하는 것이 일반적입니다.
- **D.** string, so that any color notation can be written / 어떤 색 표기든 적을 수 있도록 string
  - [오답 · 함정: 자유 형식이 편하다] 문자열로 적으면 도구가 색으로 해석할 수 없습니다. 타입 있는 값이 의미를 보장합니다.

<details><summary>종합 해설</summary>

정답: C. RGB 색은 color3f 어트리뷰트로 저장합니다.  
  
왜 그런가요?  
어트리뷰트는 double, float3, color3f, token, string처럼 타입이 정해진 값을 담습니다. 타입이 맞아야 모든 도구가 같은 뜻으로 읽을 수 있습니다.  
  
기억 팁: 색 = color3f (RGB 실수 3개).  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### 5. QM-01-005 · D1 1.3 · Intermediate · 적용 · doc-verified

A team keeps small layout override layers that change daily and are reviewed as text diffs in code review. Which encoding fits these layers best?

> 매일 바뀌고 코드 리뷰에서 텍스트 diff로 검토하는 작은 레이아웃 오버라이드 레이어가 있습니다. 이 레이어에 가장 알맞은 인코딩은 무엇입니까?

- **A.** .usdz, so that each override travels with its textures / 각 오버라이드가 텍스처와 함께 이동하도록 .usdz
  - [오답 · 함정: 묶으면 편하다] USDZ는 전달용 패키지입니다. 매일 고치고 diff로 검토하는 작업 레이어에는 맞지 않습니다.
- **B.** .usda, because it is human-readable text that diffs cleanly / 사람이 읽을 수 있는 텍스트라 diff가 깔끔한 .usda ✅
  - [정답] 작은 오버라이드 레이어처럼 사람이 읽고 검토해야 하는 레이어에는 텍스트 형식인 .usda가 알맞습니다.
- **C.** .usdc, because binary layers win over text layers in reviews / 바이너리 레이어가 텍스트 레이어보다 강하므로 .usdc
  - [오답 · 함정: 바이너리가 더 강하다] 포맷은 강도와 관계가 없습니다. 또 바이너리는 diff로 읽기 어려워 리뷰에 불리합니다.
- **D.** Any encoding works, since diff tools decode all USD formats / diff 도구가 모든 USD 포맷을 해독하므로 아무 인코딩이나 된다
  - [오답 · 함정: 도구가 알아서 한다] 일반 diff 도구는 바이너리 .usdc 내용을 읽기 좋게 보여 주지 못합니다.

<details><summary>종합 해설</summary>

정답: B. 사람이 읽고 검토하는 작은 레이어는 .usda가 알맞습니다.  
  
왜 그런가요?  
포맷은 용도에 따라 고릅니다. 사람이 읽고 비교해야 하면 .usda, 크고 빠르게 읽어야 하면 .usdc, 묶어서 전달하면 .usdz입니다. 어느 포맷이든 오피니언의 강도는 같습니다.  
  
기억 팁: 읽고 비교 = usda, 크고 빠름 = usdc, 배달 = usdz.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트'

</details>

### 6. QM-01-006 · D1 1.4 · Beginner · 기억 · doc-verified

Which OpenUSD domain provides Material and Shader prims and material binding?

> Material·Shader 프림과 재질 바인딩을 제공하는 OpenUSD 도메인은 무엇입니까?

- **A.** UsdGeom, because materials are part of the geometry / 재질은 형상의 일부이므로 UsdGeom
  - [오답 · 함정: 재질 = 형상 속성] UsdGeom은 메시, Xform, 카메라 같은 형상을 다룹니다. 재질은 별도 도메인입니다.
- **B.** UsdLux, because materials react to the scene's lights / 재질은 조명에 반응하므로 UsdLux
  - [오답 · 함정: 빛과 관련 = 조명 도메인] UsdLux는 DistantLight, DomeLight 같은 조명을 정의합니다. 재질은 다루지 않습니다.
- **C.** UsdSkel, because materials deform with skinned meshes / 재질은 스키닝된 메시와 함께 변형되므로 UsdSkel
  - [오답 · 함정: 함께 움직인다 = 같은 도메인] UsdSkel은 스켈레톤과 스키닝을 다룹니다. 재질 정의와는 관계가 없습니다.
- **D.** UsdShade, which also defines how materials bind to prims / 재질이 프림에 연결되는 방식까지 정의하는 UsdShade ✅
  - [정답] UsdShade는 Material, Shader와 재질 바인딩을 정의하는 도메인입니다.

<details><summary>종합 해설</summary>

정답: D. 재질·셰이더·재질 바인딩은 UsdShade입니다.  
  
왜 그런가요?  
도메인 이름을 역할과 짝지어 외워 두면 헷갈리지 않습니다. Geom은 형상, Shade는 재질, Lux는 조명, Skel은 스켈레톤, Physics는 물리입니다.  
  
기억 팁: Shade = 칠하기(재질).  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역'

</details>

### 7. QM-01-007 · D1 1.4 · Beginner · 기억 · doc-verified

Which prim type is typically used to group robot links and give the group its own transform, without any geometry of its own?

> 로봇 링크를 묶고 그 묶음에 고유한 변환(transform)을 주되, 자기 형상은 없는 프림 타입으로 보통 무엇을 씁니까?

- **A.** Xform, a transformable prim from UsdGeom / UsdGeom의 변환 가능한 프림 Xform ✅
  - [정답] Xform은 형상 없이 위치·회전·크기만 가지는 프림입니다. 자식 프림을 묶어 함께 움직일 때 씁니다.
- **B.** Material, which can carry a transform for its shaders / 셰이더용 변환을 가질 수 있는 Material
  - [오답 · 함정: 아무 프림이나 묶을 수 있다] Material은 UsdShade의 재질 프림입니다. 링크를 묶는 그룹으로 쓰지 않습니다.
- **C.** DomeLight, which surrounds the links it groups / 묶은 링크를 둘러싸는 DomeLight
  - [오답 · 함정: 둘러싼다 = 묶는다] DomeLight는 환경 조명입니다. 그룹이나 변환 용도가 아닙니다.
- **D.** Mesh with zero points, used as an empty container / 점이 0개인 Mesh를 빈 그릇으로 사용
  - [오답 · 함정: 빈 메시 = 그룹] 빈 메시는 의미가 없는 형상일 뿐입니다. 그룹과 변환에는 Xform이 정해진 타입입니다.

<details><summary>종합 해설</summary>

정답: A. 형상 없이 묶고 움직이는 프림은 Xform입니다.  
  
왜 그런가요?  
UsdGeom에는 메시, 기본 도형, 카메라와 함께 Xform이 있습니다. Xform 아래에 링크를 넣으면 Xform의 변환이 자식 모두에 함께 적용됩니다.  
  
기억 팁: Xform = 형상 없는 이동용 그룹.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역'

</details>

### 8. QM-01-008 · D1 1.5 · Intermediate · 이해 · doc-verified

What does UsdGeom.Sphere.Define(stage, "/Ball") do?

> UsdGeom.Sphere.Define(stage, "/Ball")은 무엇을 합니까?

- **A.** It applies a Sphere API schema to an existing prim at /Ball / /Ball에 있는 기존 프림에 Sphere API 스키마를 적용한다
  - [오답 · 함정: Define = Apply] Sphere는 타입 스키마입니다. API 스키마를 붙이는 것은 Apply이고, Define은 프림을 그 타입으로 정의합니다.
- **B.** It reads /Ball and fails unless a Sphere is already authored / /Ball을 읽기만 하며, Sphere가 이미 작성되어 있지 않으면 실패한다
  - [오답 · 함정: Define = Get] 기존 프림을 읽기만 하는 것은 Get입니다. Define은 필요하면 프림을 새로 만듭니다.
- **C.** It defines a prim at /Ball (creating it if needed) typed as Sphere / /Ball에 Sphere 타입 프림을 정의한다(없으면 새로 만든다) ✅
  - [정답] 타입 스키마 클래스의 Define은 해당 경로에 그 타입의 프림을 정의합니다. 없으면 만들고, 있으면 타입을 Sphere로 정합니다.
- **D.** It writes a sphere mesh file named Ball.usda next to the stage / 스테이지 옆에 Ball.usda라는 구 메시 파일을 쓴다
  - [오답 · 함정: 정의 = 파일 생성] Define은 현재 편집 대상 레이어에 프림을 작성할 뿐, 새 파일을 만들지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 타입 스키마의 Define은 그 경로에 그 타입의 프림을 정의합니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정합니다. Sphere.Define은 def Sphere "Ball"을 작성하는 것과 같고, API 스키마는 Apply로 기존 프림에 기능을 덧붙입니다.  
  
기억 팁: 타입 = Define, API = Apply.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### 9. QM-01-009 · D1 1.5 · Advanced · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, UsdPhysics
stage = Usd.Stage.CreateInMemory()
prim = UsdGeom.Cube.Define(stage, "/Box").GetPrim()
UsdPhysics.RigidBodyAPI.Apply(prim)
print(prim.HasAPI(UsdPhysics.RigidBodyAPI), prim.IsA(UsdGeom.Mesh), prim.IsA(UsdGeom.Gprim))
```

- **A.** True True True
  - [오답 · 함정: API를 적용하면 Mesh가 된다] 물리 API를 적용해도 프림 타입은 Cube 그대로입니다. Cube는 Mesh가 아니므로 두 번째 값은 False입니다.
- **B.** True False True ✅
  - [정답] HasAPI는 적용된 API를 확인해 True, Cube는 Mesh가 아니라 False, Cube는 Gprim에서 파생된 타입이므로 IsA(Gprim)은 True입니다.
- **C.** False False True
  - [오답 · 함정: API는 타입이 아니라 확인이 안 된다] API 스키마는 HasAPI로 확인합니다. Apply했으므로 True입니다.
- **D.** True False False
  - [오답 · 함정: IsA는 정확한 타입만 본다] IsA는 상위 타입 관계도 따집니다. Cube는 Gprim의 한 종류라서 True입니다.

<details><summary>종합 해설</summary>

정답: B. HasAPI는 True, Cube는 Mesh가 아니고 Gprim입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 무엇인지 정하고, API 스키마는 타입을 바꾸지 않고 기능을 더합니다. 그래서 RigidBodyAPI를 적용해도 타입은 Cube이고, IsA는 Cube의 상위 타입인 Gprim에 대해서도 True를 돌려줍니다.  
  
기억 팁: API는 HasAPI로, 타입은 IsA로 확인.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 6단계 '코드로 확인하기'

</details>

### 10. QM-01-010 · D1 1.5 · Intermediate · 이해 · code-verified

A Sphere prim is defined but its radius is never authored. What do GetRadiusAttr().Get() and HasAuthoredValue() return?

> Sphere 프림을 정의했지만 radius는 한 번도 작성하지 않았습니다. GetRadiusAttr().Get()과 HasAuthoredValue()는 각각 무엇을 돌려줍니까?

- **A.** None and False, because nothing has been authored yet / 아직 아무것도 작성하지 않았으므로 None과 False
  - [오답 · 함정: 작성 안 함 = 값 없음] 스키마가 정의한 어트리뷰트는 작성하지 않아도 스키마의 폴백 값을 돌려줍니다.
- **B.** 1.0 and True, because Define authors the default radius / Define이 기본 반지름을 작성하므로 1.0과 True
  - [오답 · 함정: 폴백 = 작성된 값] Define은 반지름을 작성하지 않습니다. 값은 스키마의 폴백에서 오므로 HasAuthoredValue는 False입니다.
- **C.** 0.0 and False, because numeric attributes start at zero / 숫자 어트리뷰트는 0에서 시작하므로 0.0과 False
  - [오답 · 함정: 숫자 기본은 0] 폴백 값은 스키마마다 정해져 있습니다. Sphere의 radius 폴백은 1.0입니다.
- **D.** 1.0 and False: the schema fallback, with no authored opinion / 1.0과 False: 스키마 폴백이며 작성된 값은 없다 ✅
  - [정답] Sphere 스키마는 radius의 폴백을 1.0으로 정합니다. 작성된 오피니언이 없으므로 HasAuthoredValue()는 False입니다.

<details><summary>종합 해설</summary>

정답: D. 작성하지 않은 스키마 어트리뷰트는 폴백 값(1.0)을 돌려주고, 작성 여부는 False입니다.  
  
왜 그런가요?  
스키마는 프로퍼티와 그 폴백 값까지 정의하는 설계도입니다. 그래서 값을 쓰지 않아도 Get()은 폴백을 주고, 실제로 어떤 레이어에 적혔는지는 HasAuthoredValue()로 따로 확인합니다.  
  
기억 팁: 폴백은 '읽을 때만' 생긴다. 파일에는 없다.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 3단계 '폴백(fallback) 값'

</details>

### 11. QM-01-011 · D1 1.6 · Beginner · 기억 · doc-verified

What is a time code in OpenUSD?

> OpenUSD에서 타임코드(time code)는 무엇입니까?

- **A.** A timestamp in seconds since the stage file was created / 스테이지 파일이 처음 만들어진 뒤로 지금까지 흐른 초 단위 시각
  - [오답 · 함정: 타임코드 = 실제 시각] 타임코드는 파일 생성 시각과 관계가 없습니다. 장면 안의 시간 축 위치입니다.
- **B.** A frame number that always equals the default value's time / 항상 기본값의 시간과 같은 프레임 번호
  - [오답 · 함정: 기본값 = 0프레임] 기본값은 시간과 무관한 별도의 값입니다. 특정 타임코드에 묶여 있지 않습니다.
- **C.** A unitless number mapped to seconds via timeCodesPerSecond / 단위 없는 숫자, timeCodesPerSecond로 초와 연결 ✅
  - [정답] 타임코드는 단위가 없는 숫자입니다. timeCodesPerSecond(기본 24)가 타임코드와 실제 초 사이의 비율을 정합니다.
- **D.** A metadata field that stores when a layer was last edited / 레이어가 마지막으로 수정된 때를 저장하는 메타데이터
  - [오답 · 함정: 시간 관련 = 수정 이력] 수정 이력은 버전 관리의 몫입니다. 타임코드는 애니메이션 시간 축의 위치입니다.

<details><summary>종합 해설</summary>

정답: C. 타임코드는 단위 없는 숫자이고, timeCodesPerSecond가 초와 연결합니다.  
  
왜 그런가요?  
타임 샘플은 '타임코드 → 값' 쌍입니다. timeCodesPerSecond가 24이면 타임코드 48은 2초입니다.  
  
기억 팁: 타임코드 ÷ timeCodesPerSecond = 초.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### 12. QM-01-012 · D1 1.6 · Intermediate · 적용 · doc-verified

A layer has timeCodesPerSecond = 24. A gripper animation is authored from time code 0 to 48. How long does it last in seconds?

> 레이어의 timeCodesPerSecond가 24입니다. 그리퍼 애니메이션이 타임코드 0부터 48까지 작성되어 있습니다. 실제 시간으로 몇 초입니까?

- **A.** 2 seconds, because 48 time codes at 24 per second is 2 s / 2초. 초당 24 타임코드이므로 48 타임코드는 2초 ✅
  - [정답] 길이(48 타임코드)를 timeCodesPerSecond(24)로 나누면 2초입니다.
- **B.** 48 seconds, because each time code is always one second / 48초. 타임코드 하나는 항상 1초이기 때문
  - [오답 · 함정: 타임코드 = 초] 타임코드는 단위가 없습니다. 초와의 비율은 timeCodesPerSecond가 정합니다.
- **C.** 0.5 seconds, because 24 time codes are divided by the 48 samples / 0.5초. 24를 샘플 48개로 나누기 때문
  - [오답 · 함정: 나눗셈 방향 혼동] 초는 타임코드 수를 초당 타임코드 수로 나눠 구합니다. 48 ÷ 24 = 2입니다.
- **D.** It cannot be known until a renderer chooses its frame rate / 렌더러가 프레임 속도를 정하기 전에는 알 수 없다
  - [오답 · 함정: 렌더러가 시간을 정한다] 레이어 메타데이터인 timeCodesPerSecond가 이미 초와의 관계를 정해 둡니다.

<details><summary>종합 해설</summary>

정답: A. 48 ÷ 24 = 2초입니다.  
  
왜 그런가요?  
timeCodesPerSecond는 레이어 메타데이터로, 타임코드를 실제 초로 바꾸는 비율입니다. 같은 샘플이라도 이 값이 다르면 재생 길이가 달라집니다.  
  
기억 팁: 초 = 타임코드 길이 ÷ timeCodesPerSecond.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### 13. QM-01-013 · D1 1.6 · Advanced · 분석 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/Arm").CreateAttribute("sss:angle", Sdf.ValueTypeNames.Double)
attr.Set(1.0, 10)
attr.Set(3.0, 20)
print(attr.Get(5), attr.Get(25), attr.Get(15))
```

- **A.** 0.0 0.0 2.0
  - [오답 · 함정: 범위 밖은 0] 첫 샘플 앞에서는 첫 샘플 값, 마지막 샘플 뒤에서는 마지막 샘플 값을 그대로 씁니다. 0이 되지 않습니다.
- **B.** None None 2.0
  - [오답 · 함정: 범위 밖은 값 없음] 타임 샘플이 하나라도 있으면 숫자 시간 질의는 범위 밖에서도 가장 가까운 끝 샘플 값을 돌려줍니다.
- **C.** 1.0 3.0 2.0 ✅
  - [정답] 시간 5는 첫 샘플(10) 앞이라 1.0, 25는 마지막 샘플(20) 뒤라 3.0, 15는 10과 20 사이라 선형 보간되어 2.0입니다.
- **D.** 1.0 3.0 1.0
  - [오답 · 함정: double도 이전 값 유지] double은 선형 보간됩니다. 이전 값을 유지하는 것은 int, string, token, bool 같은 타입입니다.

<details><summary>종합 해설</summary>

정답: C. 범위 밖은 끝 샘플 값을 유지하고, 사이 값은 선형 보간합니다.  
  
왜 그런가요?  
타임 샘플이 있는 어트리뷰트를 숫자 시간으로 질의하면 첫 샘플 이전은 첫 값, 마지막 샘플 이후는 마지막 값을 씁니다. double 같은 실수형은 샘플 사이를 선형 보간합니다.  
  
기억 팁: 앞뒤는 끝값 유지, 사이는 보간.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 14. QM-01-014 · D1 1.7 · Beginner · 기억 · doc-verified

Which metadata setting removes a prim and its descendants from the composed stage without deleting any opinions?

> 오피니언을 지우지 않고 프림과 그 하위 프림을 합성된 스테이지에서 빠지게 하는 메타데이터 설정은 무엇입니까?

- **A.** kind = "subcomponent"
  - [오답 · 함정: kind로 숨긴다] kind는 모델 계층에서의 역할을 표시할 뿐입니다. 프림을 스테이지에서 빼지 않습니다.
- **B.** active = false ✅
  - [정답] active = false로 비활성화하면 프림과 하위 프림이 스테이지 순회와 합성 결과에서 빠집니다. 원래 오피니언은 그대로 남습니다.
- **C.** instanceable = true
  - [오답 · 함정: 인스턴스 = 숨김] instanceable은 같은 에셋의 구조를 공유하게 할 뿐입니다. 프림은 장면에 그대로 있습니다.
- **D.** customData = { bool hidden = 1 }
  - [오답 · 함정: 주석이 동작을 바꾼다] customData는 주석입니다. USD는 이 값을 보고 프림을 빼지 않습니다.

<details><summary>종합 해설</summary>

정답: B. active = false가 프림을 비파괴로 빼냅니다.  
  
왜 그런가요?  
메타데이터 중에는 active처럼 합성 결과 자체를 바꾸는 것이 있습니다. 비활성화는 되돌리기도 쉽습니다. 더 강한 레이어에서 active = true로 바꾸면 다시 나타납니다.  
  
기억 팁: active = 켜고 끄는 스위치.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 15. QM-01-015 · D1 1.7 · Advanced · 분석 · doc-verified

A supplier asset is authored Y-up in centimeters (metersPerUnit = 0.01). It is referenced into your Z-up stage in meters. What happens, and what should you do?

> 협력사 에셋이 Y-up, 센티미터(metersPerUnit = 0.01)로 작성되어 있고, 이를 Z-up·미터 단위인 우리 스테이지에 레퍼런스했습니다. 무슨 일이 생기며, 어떻게 해야 합니까?

- **A.** USD converts nothing; add a documented correction or fix the source / USD는 변환하지 않는다. 문서화된 보정을 넣거나 원본을 고친다 ✅
  - [정답] upAxis와 metersPerUnit은 '선언'일 뿐 자동 변환이 일어나지 않습니다. 로봇이 눕고 100배 크게 보일 수 있으므로 정해진 절차로 보정합니다.
- **B.** USD rotates and scales the asset automatically when referencing / 레퍼런스할 때 USD가 에셋을 자동으로 회전·축소한다
  - [오답 · 함정: 메타데이터가 알아서 변환한다] 레퍼런스는 오피니언을 가져올 뿐입니다. 축과 단위 차이를 자동으로 맞추지 않습니다.
- **C.** Nothing visible changes, because upAxis only affects cameras / upAxis는 카메라에만 영향을 주므로 겉으로 달라지는 것은 없다
  - [오답 · 함정: 축은 카메라 설정이다] upAxis는 장면 전체의 위쪽 방향 선언입니다. 축이 다르면 에셋이 누워 보입니다.
- **D.** The reference fails to compose because the metadata disagrees / 메타데이터가 서로 달라 레퍼런스가 합성되지 않는다
  - [오답 · 함정: 불일치 = 오류] 메타데이터가 달라도 레퍼런스는 합성됩니다. 그래서 오히려 문제를 놓치기 쉽습니다.

<details><summary>종합 해설</summary>

정답: A. USD는 축·단위를 자동 변환하지 않으므로 직접 보정해야 합니다.  
  
왜 그런가요?  
upAxis와 metersPerUnit은 데이터를 어떻게 해석해야 하는지 알려 주는 레이어 메타데이터입니다. 서로 다른 값의 에셋을 합치면 결과가 눕거나 크기가 틀리므로, 가이드라인에 맞게 원본을 고치거나 문서화된 변환을 적용합니다.  
  
기억 팁: 선언 ≠ 변환.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터', 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### 16. QM-01-016 · D2 2.1 · Beginner · 이해 · doc-verified

What does adding a layer as a sublayer contribute to a stage?

> 어떤 레이어를 서브레이어로 추가하면 스테이지에 무엇이 더해집니까?

- **A.** A copy of one chosen prim, placed at a new path you specify / 지정한 새 경로에 놓이는, 고른 프림 하나의 사본
  - [오답 · 함정: 서브레이어 = 레퍼런스] 프림 하나를 다른 경로로 가져오는 것은 레퍼런스입니다. 서브레이어는 레이어 전체를 겹칩니다.
- **B.** A set of alternatives from which one is chosen per prim / 프림마다 하나를 고르는 대안 묶음
  - [오답 · 함정: 서브레이어 = 배리언트] 대안 중 하나를 고르는 것은 배리언트 세트입니다.
- **C.** All of its opinions, at the same paths, in the layer stack / 그 레이어의 모든 오피니언을 같은 경로 그대로 ✅
  - [정답] 서브레이어는 레이어 전체를 레이어 스택에 겹쳐 쌓습니다. 각 오피니언은 원래 경로 그대로 합쳐집니다.
- **D.** Only its metadata, while its prims stay out until loaded / 메타데이터만 더하고, 프림은 로드할 때까지 빠져 있다
  - [오답 · 함정: 서브레이어 = 페이로드] 로드 여부를 고르는 것은 페이로드입니다. 서브레이어는 바로 모두 합쳐집니다.

<details><summary>종합 해설</summary>

정답: C. 서브레이어는 레이어 전체를 같은 경로 그대로 겹칩니다.  
  
왜 그런가요?  
서브레이어는 투명 필름을 겹치듯 레이어를 쌓습니다. 경로를 옮기지 않으므로, 여러 팀이 같은 장면 경로에서 각자 작업할 때 씁니다.  
  
기억 팁: 서브레이어 = 같은 경로에 겹치기.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 2단계 '서브레이어: 겹쳐 쌓기'

</details>

### 17. QM-01-017 · D2 2.2 · Beginner · 기억 · doc-verified

In LIVRPS, what does the letter L stand for?

> LIVRPS에서 L은 무엇을 뜻합니까?

- **A.** Layers that are loaded on demand through payloads / 페이로드를 통해 필요할 때 로드되는 레이어
  - [오답 · 함정: L = Load] 로드 제어는 P(Payloads)입니다. L은 가장 강한 단계입니다.
- **B.** Links between prims that relationships create / 릴레이션십이 만드는 프림 사이 연결
  - [오답 · 함정: L = Link] 릴레이션십은 컴포지션 아크가 아닙니다. 강도 순서에 들어가지 않습니다.
- **C.** Library assets brought in with references / 레퍼런스로 가져온 라이브러리 에셋
  - [오답 · 함정: L = Library] 레퍼런스는 R입니다. 레퍼런스로 가져온 오피니언은 로컬보다 약합니다.
- **D.** Local opinions authored in the prim's own layer stack / 프림의 레이어 스택에 직접 쓴 로컬 오피니언 ✅
  - [정답] L은 Local입니다. 프림의 레이어 스택에 직접 적은 오피니언이 아크로 가져온 어떤 오피니언보다 강합니다.

<details><summary>종합 해설</summary>

정답: D. L = Local, 레이어 스택에 직접 쓴 오피니언입니다.  
  
왜 그런가요?  
LIVRPS는 Local, Inherits, VariantSets, References, Payloads, Specializes의 순서입니다. 맨 앞의 L이 가장 강합니다.  
  
기억 팁: L(내가 직접 쓴 것)이 제일 세다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 18. QM-01-018 · D2 2.2 · Intermediate · 적용 · code-verified

A robot asset selects color = "red" as its default. In the shot layer, Robot_03 references that asset and selects color = "blue". Which color does Robot_03 show?

> 로봇 에셋은 color = "red"를 기본 선택으로 가집니다. 샷 레이어의 Robot_03은 그 에셋을 레퍼런스하면서 color = "blue"를 선택합니다. Robot_03은 어떤 색입니까?

- **A.** Blue, because the shot's local selection beats the referenced one / 파란색. 샷의 로컬 선택이 레퍼런스로 온 선택보다 강하기 때문 ✅
  - [정답] 배리언트 선택도 오피니언입니다. 샷 레이어에 직접 적은 선택(Local)이 레퍼런스로 가져온 에셋의 선택보다 강합니다.
- **B.** Red, because the asset's own default always takes priority / 빨간색. 에셋 자신의 기본 선택이 항상 우선하기 때문
  - [오답 · 함정: 원본이 우선] 에셋의 기본 선택은 레퍼런스로 들어오므로 더 약합니다. 그래서 씬에서 바꿀 수 있습니다.
- **C.** Both, blended, because two selections are averaged / 둘 다 섞인다. 선택 두 개가 평균되기 때문
  - [오답 · 함정: 오피니언이 섞인다] 같은 값에 오피니언이 여럿이면 가장 강한 하나만 씁니다. 섞이지 않습니다.
- **D.** Neither, because conflicting selections disable the variant set / 어느 쪽도 아니다. 선택이 충돌하면 배리언트 세트가 꺼지기 때문
  - [오답 · 함정: 충돌 = 오류] 서로 다른 선택은 충돌이 아니라 강도 비교 대상입니다. 강한 쪽이 이깁니다.

<details><summary>종합 해설</summary>

정답: A. 샷에 직접 쓴 선택이 이겨 파란색입니다.  
  
왜 그런가요?  
에셋에서 기본 선택을 정하고, 씬 레이어에서 더 강한 오피니언으로 바꾸는 것이 배리언트의 일반적인 쓰임입니다. 로컬 오피니언은 레퍼런스보다 강합니다.  
  
기억 팁: 에셋은 기본값, 씬은 최종 결정.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### 19. QM-01-019 · D2 2.2 · Advanced · 분석 · code-verified

A root layer has subLayers = [strong.usda, weak.usda]. In strong.usda, the class /_Base sets x = 7. In weak.usda, /Robot inherits /_Base and sets x = 3. What is /Robot.x?

> 루트 레이어의 subLayers = [strong.usda, weak.usda]입니다. strong.usda에서는 클래스 /_Base가 x = 7을, weak.usda에서는 /_Base를 인헤릿하는 /Robot이 x = 3을 작성합니다. /Robot.x는 얼마입니까?

- **A.** 7, because strong.usda is listed first in the subLayers / 7. subLayers에서 strong.usda가 먼저 나오기 때문
  - [오답 · 함정: 레이어 순서가 먼저] 레이어 순서는 같은 경로의 오피니언끼리 비교할 때 씁니다. 여기서는 /Robot과 /_Base, 경로가 다릅니다.
- **B.** 3, because /Robot's local opinion beats any inherited one / 3. /Robot의 로컬 오피니언이 인헤릿보다 강하기 때문 ✅
  - [정답] /Robot에 직접 적힌 값은 레이어 스택의 어느 레이어에 있든 Local입니다. Local은 Inherits보다 강하므로 3입니다.
- **C.** 10, because inherited and local values are added together / 10. 인헤릿 값과 로컬 값이 더해지기 때문
  - [오답 · 함정: 오피니언이 합산된다] 오피니언은 더해지지 않습니다. 가장 강한 하나만 최종 값이 됩니다.
- **D.** It depends on which layer was saved most recently / 가장 최근에 저장된 레이어에 따라 달라진다
  - [오답 · 함정: 나중에 쓴 것이 이긴다] 강도는 저장 시각과 관계가 없습니다. 레이어 순서와 아크 종류로만 정해집니다.

<details><summary>종합 해설</summary>

정답: B. 프림 자신의 로컬 오피니언(3)이 인헤릿(7)보다 강합니다.  
  
왜 그런가요?  
먼저 '같은 경로의 오피니언인가'를 봅니다. /Robot에 직접 쓴 값은 약한 서브레이어에 있어도 Local입니다. 클래스 /_Base의 값은 인헤릿 아크로 들어오므로, 레이어 순서와 상관없이 Local보다 약합니다.  
  
기억 팁: 먼저 아크 종류, 그다음 레이어 순서.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-01-020 · D2 2.3 · Intermediate · 적용 · doc-verified

A robot arm asset must offer high and low levels of detail chosen per scene, and the heavy high-detail mesh should load only when needed. Which combination fits?

> 로봇 팔 에셋에서 장면마다 고해상도와 저해상도 중 하나를 고를 수 있어야 하고, 무거운 고해상도 메시는 필요할 때만 로드되어야 합니다. 어떤 조합이 알맞습니까?

- **A.** Two sublayers, one per detail level, swapped in the layer stack / 해상도마다 서브레이어 하나씩 두고 레이어 스택에서 바꿔 끼우기
  - [오답 · 함정: 서브레이어로 대안 선택] 서브레이어는 겹치기만 합니다. 장면마다 하나를 고르는 기능도, 로드 제어도 없습니다.
- **B.** An inherit to a class prim that holds both meshes / 두 메시를 모두 담은 클래스 프림으로의 인헤릿
  - [오답 · 함정: 인헤릿으로 선택] 인헤릿은 공통 수정을 전파합니다. 둘 중 하나를 고르거나 로드를 미루지 않습니다.
- **C.** A variant set for the detail level, with a payload in the high one / 해상도용 배리언트 세트, 고해상도 쪽에 페이로드 ✅
  - [정답] 대안 중 하나를 고르는 것은 배리언트 세트, 무거운 데이터를 필요할 때만 로드하는 것은 페이로드입니다. 둘을 조합합니다.
- **D.** A single reference, letting each renderer pick its own detail / 레퍼런스 하나만 두고 렌더러가 알아서 해상도를 고르게 하기
  - [오답 · 함정: 렌더러가 정한다] 렌더러는 무엇이 대안인지 모릅니다. 선택과 로드 제어는 장면 구조로 표현해야 합니다.

<details><summary>종합 해설</summary>

정답: C. 대안 선택은 배리언트 세트, 무거운 데이터는 페이로드로 조합합니다.  
  
왜 그런가요?  
요구사항을 키워드로 나눕니다. '여러 대안 중 선택' → 배리언트 세트, '무거운 디테일을 선택적으로 로드' → 페이로드. 아크는 함께 쓸 수 있으므로 배리언트 안에 페이로드를 넣습니다.  
  
기억 팁: 고르기 = 배리언트, 미루기 = 페이로드.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 2단계 '무거운 디테일을 선택적으로 로드 → 페이로드', 3단계 '여러 대안 중 선택 → 배리언트 세트', 6단계 '요구사항이 여러 개면 조합'

</details>

### 21. QM-01-021 · D2 2.4 · Intermediate · 이해 · code-verified

A stage was opened with everything loaded. You call stage.Unload("/Cell/Line2"), where /Cell/Line2 has a payload. What is true afterwards?

> 모든 것을 로드한 상태로 스테이지를 열었습니다. 페이로드를 가진 /Cell/Line2에 stage.Unload("/Cell/Line2")를 호출했습니다. 그 뒤에 맞는 설명은 무엇입니까?

- **A.** /Cell/Line2 is deleted from its layer and must be re-authored / /Cell/Line2가 레이어에서 삭제되어 다시 작성해야 한다
  - [오답 · 함정: 언로드 = 삭제] 언로드는 로드 상태만 바꿉니다. 어떤 레이어의 오피니언도 지우지 않습니다.
- **B.** The whole stage is closed and reopened with LoadNone / 스테이지 전체가 닫히고 LoadNone으로 다시 열린다
  - [오답 · 함정: 언로드 = 전체 다시 열기] Unload는 지정한 경로의 페이로드만 내립니다. 다른 부분은 그대로입니다.
- **C.** /Cell/Line2 stays loaded, since payloads cannot be unloaded later / 페이로드는 나중에 언로드할 수 없으므로 /Cell/Line2는 로드된 채로 남는다
  - [오답 · 함정: 열 때만 정할 수 있다] 열 때뿐 아니라 연 뒤에도 Load/Unload로 작업 집합을 바꿀 수 있습니다.
- **D.** /Cell/Line2 remains, but the prims its payload brought in are gone / /Cell/Line2는 남지만, 페이로드가 가져온 하위 프림은 사라진다 ✅
  - [정답] 페이로드 밖에 적힌 /Cell/Line2 자체(이름, kind 등)는 남고, 페이로드가 가져온 내용만 메모리에서 빠집니다.

<details><summary>종합 해설</summary>

정답: D. 프림은 남고 페이로드 내용만 빠집니다.  
  
왜 그런가요?  
페이로드는 '로드 제어가 가능한 레퍼런스'입니다. 언로드해도 무엇인지 알 수 있도록 kind나 assetInfo 같은 식별 정보는 페이로드 밖에 두는 것이 좋습니다.  
  
기억 팁: 언로드 = 내용만 내리고 이름표는 남긴다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### 22. QM-01-022 · D2 2.4 · Intermediate · 적용 · code-verified

/Cell/Arm_01 references robot.usda with the prim path </Robot/Arm>. In robot.usda, /Robot/Arm has a child Wrist and /Robot has another child Base. Which prims appear under /Cell/Arm_01?

> /Cell/Arm_01이 robot.usda를 프림 경로 </Robot/Arm>와 함께 레퍼런스합니다. robot.usda에서 /Robot/Arm에는 자식 Wrist가, /Robot에는 또 다른 자식 Base가 있습니다. /Cell/Arm_01 아래에는 어떤 프림이 나타납니까?

- **A.** Only /Cell/Arm_01/Wrist, from the referenced Arm subtree / 레퍼런스한 Arm 하위 트리에서 온 /Cell/Arm_01/Wrist만 ✅
  - [정답] 레퍼런스는 지정한 프림(/Robot/Arm)의 내용을 참조하는 프림 위치로 가져옵니다. 그래서 Arm의 자식 Wrist만 나타납니다.
- **B.** /Cell/Arm_01/Arm/Wrist, keeping the original prim's name / 원래 프림 이름을 유지한 /Cell/Arm_01/Arm/Wrist
  - [오답 · 함정: 원래 이름이 한 단계 생긴다] 레퍼런스한 프림은 참조하는 프림 자리 그 자체가 됩니다. Arm이라는 중간 단계는 생기지 않습니다.
- **C.** Both Wrist and Base, because the whole file is referenced / 파일 전체를 레퍼런스하므로 Wrist와 Base 둘 다
  - [오답 · 함정: 파일 단위로 가져온다] 프림 경로를 지정했으므로 그 하위 트리만 가져옵니다. /Robot/Base는 범위 밖입니다.
- **D.** Nothing, because a prim path is only allowed for internal references / 아무것도 없다. 프림 경로는 내부 레퍼런스에만 쓸 수 있기 때문
  - [오답 · 함정: 외부 파일에는 경로 지정 불가] 외부 레퍼런스도 @file@</Path> 형태로 프림 경로를 지정할 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. 지정한 프림의 하위 트리만, 참조하는 프림 자리로 가져옵니다.  
  
왜 그런가요?  
references = @./robot.usda@</Robot/Arm>는 'robot.usda의 /Robot/Arm 내용을 여기로'라는 뜻입니다. 경로를 생략하면 defaultPrim을 가져옵니다.  
  
기억 팁: 레퍼런스 = 그 프림이 '여기'가 된다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기'

</details>

### 23. QM-01-023 · D2 2.5 · Intermediate · 적용 · doc-verified

A layout artist must remove a damaged spare part from a referenced robot asset for one scene only, without editing the asset file. What is the best approach?

> 레이아웃 담당자가 한 장면에서만, 에셋 파일을 고치지 않고 레퍼런스한 로봇 에셋의 파손된 예비 부품을 빼야 합니다. 가장 좋은 방법은 무엇입니까?

- **A.** Delete the part's prim from the robot asset and save it / 로봇 에셋에서 그 부품 프림을 삭제하고 저장한다
  - [오답 · 함정: 원본을 고치면 빠르다] 에셋을 고치면 그 에셋을 쓰는 모든 장면이 바뀝니다. 비파괴 원칙에 어긋납니다.
- **B.** Author active = false on that part in the scene's own layer / 장면 레이어에서 그 부품에 active = false를 작성 ✅
  - [정답] 내 레이어에 비활성화 오피니언만 적으면 이 장면에서만 부품이 빠지고, 에셋 원본과 다른 장면은 그대로입니다.
- **C.** Copy the robot asset, delete the part in the copy, use the copy / 로봇 에셋을 복사해 사본에서 부품을 지우고 사본을 쓴다
  - [오답 · 함정: 사본은 안전하다] 사본을 만들면 원본 업데이트를 더 이상 받지 못하고 관리할 파일만 늘어납니다.
- **D.** Set the part's size to zero in a weaker sublayer of the scene / 장면의 더 약한 서브레이어에서 부품 크기를 0으로 만든다
  - [오답 · 함정: 안 보이면 된 것] 크기 0은 꼼수일 뿐 프림은 남습니다. 또 약한 레이어의 값은 다른 오피니언에 가려질 수 있습니다.

<details><summary>종합 해설</summary>

정답: B. 내 레이어에 active = false를 쓰는 것이 비파괴 방법입니다.  
  
왜 그런가요?  
비파괴 협업은 남의 파일을 직접 고치지 않고 내 레이어에 더 강한 오피니언만 작성하는 방식입니다. 비활성화는 되돌리기도 쉽습니다.  
  
기억 팁: 남의 파일은 그대로, 내 레이어에서 끄기.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란', 2단계 '희소(sparse) 오버라이드'

</details>

### 24. QM-01-024 · D2 2.6 · Beginner · 기억 · doc-verified

Can a single prim have more than one variant set, for example 'gripper' and 'color'?

> 프림 하나가 'gripper'와 'color'처럼 배리언트 세트를 둘 이상 가질 수 있습니까?

- **A.** No; a prim can hold exactly one variant set / 아니다. 프림은 배리언트 세트를 정확히 하나만 가질 수 있다
  - [오답 · 함정: 세트도 하나만] '하나만 선택'은 세트 안의 배리언트에 대한 규칙입니다. 세트 자체는 여러 개를 둘 수 있습니다.
- **B.** Yes, but only if the sets are stored in separate files / 그렇다. 단, 세트를 서로 다른 파일에 저장한 경우에만
  - [오답 · 함정: 파일을 나눠야 한다] 같은 레이어 안에서도 한 프림에 여러 배리언트 세트를 정의할 수 있습니다.
- **C.** Yes; each set has its own selection of one variant / 그렇다. 세트마다 배리언트 하나씩 따로 선택한다 ✅
  - [정답] 한 프림에 여러 배리언트 세트를 둘 수 있고, 세트마다 각각 하나의 배리언트가 선택됩니다.
- **D.** Yes, and all variants of all sets are applied together / 그렇다. 모든 세트의 모든 배리언트가 함께 적용된다
  - [오답 · 함정: 전부 적용] 각 세트에서는 선택된 배리언트 하나만 적용됩니다. 나머지는 쓰이지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 세트는 여러 개, 세트마다 선택은 하나입니다.  
  
왜 그런가요?  
예를 들어 gripper 세트에서 suction, color 세트에서 blue를 고를 수 있습니다. 두 선택은 서로 독립된 오피니언입니다.  
  
기억 팁: 세트 여러 개 × 세트당 선택 1개.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### 25. QM-01-025 · D2 2.6 · Intermediate · 적용 · doc-verified

A robot asset's 'color' variant set defaults to red. In one scene, only Robot_03 must be blue. What should you author?

> 로봇 에셋의 'color' 배리언트 세트는 기본이 red입니다. 한 장면에서 Robot_03만 파란색이어야 합니다. 무엇을 작성해야 합니까?

- **A.** Change the asset's default selection to blue and save the asset / 에셋의 기본 선택을 blue로 바꾸고 에셋을 저장한다
  - [오답 · 함정: 원본 기본값을 바꾼다] 그러면 이 에셋을 쓰는 모든 로봇과 장면이 파란색이 됩니다. 요구는 Robot_03 하나입니다.
- **B.** Add a new 'blue' variant set beside the existing 'color' set / 기존 'color' 세트 옆에 'blue'라는 새 배리언트 세트를 만든다
  - [오답 · 함정: 새 세트를 만든다] 이미 있는 color 세트의 선택만 바꾸면 됩니다. 새 세트는 구조만 복잡하게 합니다.
- **C.** Author a blue color attribute in the asset's variant for red / 에셋의 red 배리언트 안에 파란 색 어트리뷰트를 작성한다
  - [오답 · 함정: 배리언트 내용을 고친다] red 배리언트를 고치면 red를 쓰는 모든 로봇의 색이 바뀝니다.
- **D.** A variant selection color = "blue" on Robot_03 in the scene layer / 장면 레이어에서 Robot_03에 color = "blue" 선택을 작성 ✅
  - [정답] 선택도 오피니언이므로, 장면 레이어에 Robot_03의 선택만 적으면 그 로봇만 파란색이 되고 나머지는 기본(red)을 따릅니다.

<details><summary>종합 해설</summary>

정답: D. 장면 레이어에서 Robot_03의 선택만 바꿉니다.  
  
왜 그런가요?  
배리언트 선택은 메타데이터 오피니언입니다. 에셋은 기본 선택을 제공하고, 각 장면은 필요한 프림에만 더 강한 선택을 적습니다.  
  
기억 팁: 기본은 에셋에서, 예외는 장면에서.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### 26. QM-01-026 · D2 2.6 · Advanced · 분석 · doc-verified

A designer put the complete robot (body, flange and gripper) inside each of three gripper variants. The body design now changes. What is the consequence, and the better design?

> 디자이너가 그리퍼 배리언트 세 개 각각에 로봇 전체(본체, 플랜지, 그리퍼)를 넣었습니다. 이제 본체 디자인이 바뀝니다. 그 결과와 더 나은 설계는 무엇입니까?

- **A.** The body must be fixed three times; keep shared parts outside variants / 본체를 세 번 고쳐야 한다. 공통 부분은 배리언트 밖에 둔다 ✅
  - [정답] 공통 내용을 배리언트마다 복사하면 수정할 때 모든 배리언트를 고쳐야 합니다. 본체와 플랜지는 밖에, 그리퍼만 안에 둡니다.
- **B.** USD updates all three copies automatically, so nothing is needed / USD가 세 사본을 자동으로 맞춰 주므로 할 일이 없다
  - [오답 · 함정: 복사본이 연결되어 있다] 배리언트 안의 내용은 서로 독립된 오피니언입니다. 자동으로 동기화되지 않습니다.
- **C.** Only the selected variant must be fixed; the others never load / 선택된 배리언트만 고치면 된다. 나머지는 로드되지 않는다
  - [오답 · 함정: 안 쓰는 배리언트는 무시해도 된다] 나중에 선택을 바꾸면 고치지 않은 옛 본체가 나타납니다.
- **D.** Move the whole robot into three separate sublayers instead / 로봇 전체를 서브레이어 세 개로 나눠 옮긴다
  - [오답 · 함정: 레이어로 나누면 해결] 서브레이어는 대안 선택 기능이 없고, 본체 중복 문제도 그대로 남습니다.

<details><summary>종합 해설</summary>

정답: A. 공통 부분을 배리언트 밖으로 빼야 수정이 한 번으로 끝납니다.  
  
왜 그런가요?  
배리언트에는 '다른 부분'만 넣는 것이 설계 원칙입니다. 그래야 본체 수정이 모든 선택에 한 번에 반영되고, 중복도 사라집니다.  
  
기억 팁: 공통은 밖, 차이만 안.  
  
다시 볼 곳: 레슨 「배리언트 세트」 6단계 '설계 원칙: 공통은 밖, 차이만 안'

</details>

### 27. QM-01-027 · D2 2.7 · Beginner · 기억 · doc-verified

Which tool view helps you see which layers contribute opinions to a selected prim?

> 선택한 프림에 어떤 레이어들이 오피니언을 주는지 확인하는 데 도움이 되는 도구 화면은 무엇입니까?

- **A.** The renderer's sample-count settings panel / 렌더러의 샘플 수 설정 패널
  - [오답 · 함정: 화면이 다르면 렌더 설정 문제] 샘플 수는 이미지 품질 설정입니다. 오피니언 출처를 보여 주지 않습니다.
- **B.** usdview's Layer Stack and Composition panels / usdview의 Layer Stack, Composition 패널 ✅
  - [정답] usdview의 이 패널들은 프림에 기여하는 레이어와 아크를 보여 줍니다. Python에서는 GetPrimStack(), GetPropertyStack()을 씁니다.
- **C.** The operating system's file properties dialog / 운영체제의 파일 속성 창
  - [오답 · 함정: 파일 정보 = 합성 정보] 파일 속성 창은 크기나 날짜만 보여 줍니다. 합성 구조는 USD 도구로 봐야 합니다.
- **D.** A text search for the prim name across all files / 모든 레이어 파일에서 프림 이름을 텍스트로 찾아보는 전체 검색
  - [오답 · 함정: 검색하면 다 나온다] 텍스트 검색은 레퍼런스·배리언트로 들어온 오피니언과 강도 순서를 알려 주지 못합니다.

<details><summary>종합 해설</summary>

정답: B. usdview의 Layer Stack·Composition 패널로 기여 레이어를 확인합니다.  
  
왜 그런가요?  
값이 예상과 다를 때는 추측 대신 도구로 확인합니다. usdview의 패널이나 GetPropertyStack()이 오피니언을 강한 순서로 보여 줍니다.  
  
기억 팁: 추측 말고 스택을 본다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구'

</details>

### 28. QM-01-028 · D2 2.7 · Intermediate · 분석 · doc-verified

Your override on a conveyor's speed is inside the content of a payload. The stage was opened with LoadNone, and the speed does not appear. What should you check?

> 컨베이어 속도 오버라이드가 페이로드 내용 안에 있습니다. 스테이지는 LoadNone으로 열렸고 속도가 보이지 않습니다. 무엇을 확인해야 합니까?

- **A.** Whether the payload file is encoded as .usdc rather than .usda / 페이로드 파일이 .usda가 아니라 .usdc로 인코딩되었는지
  - [오답 · 함정: 포맷이 원인] 인코딩은 로드 여부와 강도에 영향을 주지 않습니다.
- **B.** Whether the speed was authored as metadata / 속도가 메타데이터로 작성되었는지
  - [오답 · 함정: 엉뚱한 곳부터 의심] 증상의 직접 원인은 로드 상태입니다. 값의 종류는 그다음 문제입니다.
- **C.** The payload's load state; unloaded content does not count / 페이로드 로드 상태. 언로드된 내용은 반영되지 않는다 ✅
  - [정답] 언로드된 페이로드 안의 오피니언은 스테이지에 나타나지 않습니다. 해당 경로를 Load한 뒤 다시 확인합니다.
- **D.** Whether a session layer exists on the stage / 스테이지에 세션 레이어가 있는지
  - [오답 · 함정: 세션 레이어가 막는다] 세션 레이어는 항상 있으며 페이로드 로드 여부와 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: C. 페이로드 안의 값은 로드해야 보입니다.  
  
왜 그런가요?  
진단 순서에서 '로드 상태' 확인은 레이어 참여 확인 다음 단계입니다. LoadNone으로 열었다면 필요한 경로를 stage.Load()로 불러온 뒤 다시 봅니다.  
  
기억 팁: 안 보이면: 레이어 → 로드 → 배리언트 → 강도.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 3단계 '로드 상태와 배리언트'

</details>

### 29. QM-01-029 · D2 2.7 · Advanced · 분석 · code-verified

In layout.usda you author over "Robot01" under /Cell to move a robot, but the robot is defined as /Cell/Robot_01. What happens?

> 로봇을 옮기려고 layout.usda에서 /Cell 아래에 over "Robot01"을 작성했지만, 로봇은 /Cell/Robot_01로 정의되어 있습니다. 어떻게 됩니까?

- **A.** USD matches the nearest name and moves /Cell/Robot_01 / USD가 가장 비슷한 이름을 찾아 /Cell/Robot_01을 옮긴다
  - [오답 · 함정: 비슷하면 찾아 준다] 경로는 정확히 일치해야 합니다. USD는 이름을 추측하지 않습니다.
- **B.** Composition fails and the stage refuses to open / 컴포지션이 실패하고 스테이지가 열리지 않는다
  - [오답 · 함정: 틀린 경로 = 오류] 정의되지 않은 경로의 over는 오류가 아닙니다. 그래서 더 찾기 어렵습니다.
- **C.** A new visible robot appears at /Cell/Robot01 / /Cell/Robot01에 보이는 새 로봇이 생긴다
  - [오답 · 함정: over도 프림을 만든다] over는 정의(def)가 아닙니다. 형상도 타입도 없는 빈 오버만 생깁니다.
- **D.** An undefined over is created; Robot_01 does not move / 정의되지 않은 오버만 생기고 Robot_01은 움직이지 않는다 ✅
  - [정답] over는 다른 곳의 정의에 오피니언을 보탤 뿐입니다. 이름이 틀리면 정의 없는 오버가 따로 생기고, 순회에도 나타나지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 경로가 틀린 over는 정의 없는 빈 오버가 되고 원래 프림은 그대로입니다.  
  
왜 그런가요?  
값이 반영되지 않으면 먼저 프림 경로를 정확히 확인합니다. 정의 없는 over는 오류를 내지 않고 Traverse에도 나오지 않아 놓치기 쉽습니다.  
  
기억 팁: over는 이름이 정확해야 붙는다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### 30. QM-01-030 · D3 3.1 · Beginner · 기억 · doc-verified

In layer-stack modeling, what is a workstream?

> 레이어 스택 모델링에서 워크스트림(workstream)은 무엇입니까?

- **A.** An area of work that one team or role is responsible for / 한 팀이나 역할이 책임지는 작업 흐름 ✅
  - [정답] 워크스트림은 레이아웃, 조명, 물리 설정처럼 한 팀이 책임지는 작업 흐름입니다. 보통 워크스트림마다 레이어를 둡니다.
- **B.** A compressed stream of USD data sent over the network / 네트워크로 보내는 압축된 USD 데이터 스트림
  - [오답 · 함정: 스트림 = 데이터 전송] 워크스트림은 전송 방식이 아니라 사람과 책임의 단위입니다.
- **C.** The ordered list of every saved version of a layer / 레이어의 저장된 모든 버전을 순서대로 나열한 목록
  - [오답 · 함정: 흐름 = 버전 이력] 버전 이력은 버전 관리의 몫입니다. 워크스트림과 섞으면 레이어가 끝없이 늘어납니다.
- **D.** A render pass that a renderer produces for compositing / 렌더러가 합성용으로 만드는 렌더 패스
  - [오답 · 함정: 렌더 용어 혼동] 렌더 패스는 이미지 출력 단위입니다. 레이어 스택 모델링과 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: A. 워크스트림 = 한 팀·역할이 책임지는 작업 흐름입니다.  
  
왜 그런가요?  
레이어 구조를 그리기 전에 먼저 누가 무엇을 책임지는지 정합니다. 그 책임 단위가 워크스트림이고, 보통 워크스트림 하나에 레이어 하나를 둡니다.  
  
기억 팁: 워크스트림 = 책임 단위.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 1단계 '워크스트림이란'

</details>

### 31. QM-01-031 · D3 3.1 · Intermediate · 적용 · doc-verified

A new simulation-tuning team joins a shot whose layer stack already has layout and lighting layers. Its tuning values must override layout but never lighting. What should you do?

> 레이아웃·조명 레이어가 이미 있는 샷에 시뮬레이션 튜닝 팀이 새로 합류합니다. 튜닝 값은 레이아웃보다는 강하되 조명보다는 강하면 안 됩니다. 어떻게 해야 합니까?

- **A.** Let the team write directly into the layout layer / 튜닝 팀이 레이아웃 레이어에 직접 쓰게 한다
  - [오답 · 함정: 있는 레이어를 같이 쓴다] 한 레이어를 두 팀이 쓰면 책임이 섞이고 서로 덮어쓰게 됩니다.
- **B.** Add the team's layer as the strongest sublayer of the shot / 튜닝 레이어를 샷의 가장 강한 서브레이어로 추가한다
  - [오답 · 함정: 새 팀은 맨 위] 가장 강하게 두면 조명 값까지 덮어쓸 수 있어 요구와 맞지 않습니다.
- **C.** Add its own sublayer, ordered between lighting and layout / 전용 서브레이어를 만들어 조명과 레이아웃 사이에 둔다 ✅
  - [정답] 새 워크스트림에는 전용 레이어를 주고, 누구의 값이 이겨야 하는지에 따라 위치를 정합니다. 조명 > 튜닝 > 레이아웃 순서입니다.
- **D.** Reference the tuning file into every robot asset instead / 대신 튜닝 파일을 모든 로봇 에셋에 레퍼런스한다
  - [오답 · 함정: 에셋에 넣으면 된다] 샷 단위 조정을 에셋에 넣으면 다른 샷까지 영향을 받고, 레퍼런스는 로컬보다 약합니다.

<details><summary>종합 해설</summary>

정답: C. 새 팀에 전용 서브레이어를 주고, 이겨야 할 순서대로 배치합니다.  
  
왜 그런가요?  
레이어 스택에서는 앞(위)에 있는 레이어가 더 강합니다. 책임을 먼저 정한 뒤, 충돌할 때 누구의 값이 이겨야 하는지에 맞춰 순서를 정합니다.  
  
기억 팁: 책임 → 레이어 → 순서.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### 32. QM-01-032 · D3 3.2 · Beginner · 이해 · doc-verified

In a workflow diagram, what does an arrow between two boxes usually represent?

> 워크플로 다이어그램에서 두 상자 사이의 화살표는 보통 무엇을 나타냅니까?

- **A.** That the two teams work in the same office building and floor / 두 팀이 같은 건물, 같은 층의 사무실에 있다는 것
  - [오답 · 함정: 화살표 = 조직도] 다이어그램은 사람의 위치가 아니라 데이터의 흐름을 보여 줍니다.
- **B.** That the second layer is stronger than the first / 두 번째 레이어가 첫 번째보다 강하다는 것
  - [오답 · 함정: 화살표 = 강도] 강도 관계는 컴포지션 다이어그램의 내용입니다. 데이터 흐름과 따로 그립니다.
- **C.** That both boxes are saved in the same USD file / 두 상자가 같은 USD 파일에 저장된다는 것
  - [오답 · 함정: 화살표 = 같은 파일] 화살표는 저장 위치가 아니라 넘겨주는 관계를 나타냅니다.
- **D.** A handoff of an artifact from a producer to a consumer / 핸드오프. 생산자가 소비자에게 산출물을 넘기는 것 ✅
  - [정답] 화살표는 누가 무엇을 누구에게 넘기는지를 보여 줍니다. 좋은 다이어그램은 화살표에 넘기는 데이터와 검사를 적습니다.

<details><summary>종합 해설</summary>

정답: D. 화살표는 생산자에서 소비자로의 핸드오프입니다.  
  
왜 그런가요?  
워크플로 다이어그램의 구성 요소는 생산자, 산출물, 소비자, 검사입니다. 화살표에 '무엇을 넘기는지'를 적어야 다이어그램이 쓸모 있습니다.  
  
기억 팁: 화살표 = 넘겨주기.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자', 2단계 '검사와 화살표 라벨'

</details>

### 33. QM-01-033 · D3 3.2 · Intermediate · 분석 · doc-verified

A workflow diagram shows layout → lighting → render review. The layout team republishes with renamed prims. Who must be told first?

> 워크플로 다이어그램이 레이아웃 → 조명 → 렌더 리뷰로 되어 있습니다. 레이아웃 팀이 프림 이름을 바꿔 다시 퍼블리시합니다. 가장 먼저 알려야 할 대상은 누구입니까?

- **A.** Nobody, because the change happens inside the layout layer only / 아무도 없다. 변경은 레이아웃 레이어 안에서만 일어나기 때문
  - [오답 · 함정: 내 레이어 안이면 괜찮다] 프림 이름은 하위 팀이 의존하는 인터페이스입니다. 바꾸면 아래쪽이 깨질 수 있습니다.
- **B.** The lighting team, the direct consumer downstream of layout / 레이아웃 바로 아래 소비자인 조명 팀 ✅
  - [정답] 화살표를 따라가면 레이아웃의 직접 소비자는 조명 팀입니다. 조명의 오버라이드가 바뀐 이름에 걸려 있을 수 있습니다.
- **C.** Only the render reviewers, who will see the final images / 최종 이미지를 볼 렌더 리뷰어만
  - [오답 · 함정: 마지막 사람만] 리뷰어도 영향을 받지만, 먼저 깨지는 곳은 바로 아래 단계인 조명입니다.
- **D.** The renderer vendor, so that it can update its delegate / 렌더 델리게이트를 고치도록 렌더러 공급사
  - [오답 · 함정: 도구 문제로 착각] 프림 이름 변경은 파이프라인 내부의 인터페이스 문제입니다. 렌더러와 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: B. 화살표를 따라 바로 아래 소비자(조명 팀)부터 알립니다.  
  
왜 그런가요?  
다이어그램의 쓸모 중 하나는 변경의 영향 범위를 보는 것입니다. 화살표를 따라 소비자를 찾고, 그다음 단계로 이어서 확인합니다.  
  
기억 팁: 변경 영향 = 화살표를 따라간다.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### 34. QM-01-034 · D3 3.3 · Beginner · 기억 · doc-verified

A converter tries to create a prim named 2nd_Gripper and fails. What is the reason?

> 변환기가 2nd_Gripper라는 이름의 프림을 만들려다 실패합니다. 이유는 무엇입니까?

- **A.** Prim names must not start with a digit / 프림 이름은 숫자로 시작할 수 없다 ✅
  - [정답] 프림 이름은 영문자, 숫자, 밑줄로 이루어지며 숫자로 시작하면 안 됩니다. Gripper_2nd처럼 바꾸면 됩니다.
- **B.** Prim names must not contain an underscore / 프림 이름에는 밑줄을 쓸 수 없다
  - [오답 · 함정: 밑줄은 금지] 밑줄은 프림 이름에 쓸 수 있는 문자입니다. 문제는 맨 앞의 숫자입니다.
- **C.** Prim names must use only uppercase letters / 프림 이름은 대문자만 써야 한다
  - [오답 · 함정: 대문자 규칙] 대소문자는 규칙상 제한이 없습니다. gripper처럼 소문자로 시작해도 유효합니다.
- **D.** Prim names are limited to eight characters / 프림 이름은 여덟 글자로 제한된다
  - [오답 · 함정: 길이 제한] 그런 짧은 길이 제한은 없습니다. 이름이 길어도 규칙에 맞는 문자면 유효합니다.

<details><summary>종합 해설</summary>

정답: A. 프림 이름은 숫자로 시작할 수 없습니다.  
  
왜 그런가요?  
프림 이름 규칙은 영문자, 숫자, 밑줄이며 숫자로 시작하지 않는 것입니다. 공백과 하이픈도 쓸 수 없습니다. 변환기는 원본 이름을 규칙에 맞게 바꾸는 규칙(예: 앞에 밑줄이나 글자 붙이기)을 정해 두어야 합니다.  
  
기억 팁: 글자·숫자·밑줄만, 숫자로 시작 금지.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙'

</details>

### 35. QM-01-035 · D3 3.4 · Intermediate · 이해 · doc-verified

A folder holds robot_final.usd, robot_final_v2.usd and robot_really_final.usd. Why is this a problem for reproducibility?

> 폴더에 robot_final.usd, robot_final_v2.usd, robot_really_final.usd가 있습니다. 이것이 재현성에 문제가 되는 이유는 무엇입니까?

- **A.** Because USD cannot open files whose names contain 'final' / USD는 이름에 'final'이 들어간 파일을 열 수 없기 때문
  - [오답 · 함정: 파일 이름 규칙 문제] USD는 이 파일들을 문제없이 엽니다. 문제는 어떤 버전이 쓰였는지 알 수 없다는 점입니다.
- **B.** Because the files should have been saved as .usdz packages / 파일을 .usdz 패키지로 저장했어야 하기 때문
  - [오답 · 함정: 포맷 문제] 포맷을 바꿔도 어떤 버전을 썼는지는 여전히 알 수 없습니다.
- **C.** Because only binary files can be placed under version control / 바이너리 파일만 버전 관리에 넣을 수 있기 때문
  - [오답 · 함정: 버전 관리는 바이너리 전용] 텍스트와 바이너리 모두 버전 관리할 수 있습니다.
- **D.** Names do not identify exact versions; record versions and approvals / 이름으로는 정확한 버전을 알 수 없어 버전·승인 기록이 필요하다 ✅
  - [정답] 'final'은 버전이 아닙니다. 어떤 결과물에 어떤 정확한 버전이 쓰였는지 매니페스트와 승인 기록으로 남겨야 재현할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 이름이 아니라 정확한 버전 기록이 재현성을 만듭니다.  
  
왜 그런가요?  
재현하려면 그 결과물을 만든 모든 에셋과 의존성의 정확한 버전 목록이 필요합니다. 승인도 누가, 언제, 어떤 버전을 승인했는지 기록해야 합니다.  
  
기억 팁: final은 버전이 아니다.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 5단계 '에셋 해석기와 승인 기록'

</details>

### 36. QM-01-036 · D3 3.4 · Advanced · 분석 · doc-verified

On Monday QA approved a shot that references robot/latest/robot.usd. On Tuesday the asset team published an update. On Wednesday the shot renders differently. What is the root cause and the fix?

> 월요일에 QA가 robot/latest/robot.usd를 레퍼런스하는 샷을 승인했습니다. 화요일에 에셋 팀이 업데이트를 퍼블리시했고, 수요일에 샷이 다르게 렌더링됩니다. 근본 원인과 해결책은 무엇입니까?

- **A.** A floating path; pin exact versions and tie approval to them / 유동 경로 탓. 정확한 버전을 고정하고 승인을 거기에 묶는다 ✅
  - [정답] latest는 시간이 지나면 내용이 바뀌는 유동 경로입니다. 승인은 그때의 정확한 버전에 대한 것이므로, 버전을 고정해 기록해야 합니다.
- **B.** The renderer changed; reinstall Monday's renderer version / 렌더러가 바뀌었다. 월요일의 렌더러 버전을 다시 설치한다
  - [오답 · 함정: 화면이 다르면 렌더러 탓] 확인된 변화는 에셋 업데이트입니다. 렌더러는 근거 없이 의심한 것입니다.
- **C.** The shot layer is corrupt; rebuild it from scratch / 샷 레이어가 손상되었다. 처음부터 다시 만든다
  - [오답 · 함정: 다르면 손상] 샷 레이어는 그대로입니다. 레퍼런스한 대상의 내용이 바뀐 것입니다.
- **D.** QA approved too early; approvals should wait a week / QA가 너무 일찍 승인했다. 승인은 일주일을 기다려야 한다
  - [오답 · 함정: 시간이 해결한다] 기다려도 latest는 계속 바뀝니다. 문제는 승인 시점이 아니라 고정되지 않은 버전입니다.

<details><summary>종합 해설</summary>

정답: A. 유동 경로가 원인이므로 버전을 고정하고 승인을 그 버전에 묶습니다.  
  
왜 그런가요?  
latest 같은 유동 경로는 편리하지만 재현성이 없습니다. 리뷰나 승인 시점에는 사용한 정확한 버전을 기록하고, 필요하면 그 버전으로 고정해 둡니다.  
  
기억 팁: 승인은 '버전'에 한다.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 1단계 '편의: 유동(floating) 경로', 2단계 '재현: 고정(pinned) 경로'

</details>

### 37. QM-01-037 · D3 3.5 · Intermediate · 적용 · doc-verified

A planner, a simulator and a dashboard, built by different teams, must all read a robot's rated lifting capacity with the same meaning and default. What is the most suitable extension?

> 서로 다른 팀이 만든 계획 도구, 시뮬레이터, 대시보드가 모두 로봇의 정격 가반하중을 같은 의미와 기본값으로 읽어야 합니다. 가장 알맞은 확장 방법은 무엇입니까?

- **A.** A note in customData that each tool parses in its own way / 각 도구가 제각각 해석하는 customData 메모
  - [오답 · 함정: 주석이면 충분] customData는 의미와 기본값을 정의하지 않습니다. 도구마다 다르게 해석할 수 있습니다.
- **B.** A namespaced custom property that only the planner documents / 계획 도구 쪽만 문서화한 네임스페이스 커스텀 프로퍼티
  - [오답 · 함정: 커스텀 프로퍼티면 다 된다] 한 도구만 쓰는 데이터에는 알맞지만, 여러 소비자가 같은 의미로 읽어야 하면 부족합니다.
- **C.** A custom schema that defines the property, type and fallback / 프로퍼티, 타입, 폴백 값을 정의하는 커스텀 스키마 ✅
  - [정답] 여러 소비자가 같은 의미로 데이터를 읽어야 할 때는 커스텀 스키마로 이름, 타입, 기본값을 정해 공유하는 것이 알맞습니다.
- **D.** A separate JSON file next to each asset, outside of USD / USD 밖에 두는, 에셋마다 별도의 JSON 파일
  - [오답 · 함정: USD 밖에 두면 자유롭다] 레이어링과 컴포지션의 이점을 잃고, 에셋과 따로 놀기 쉽습니다.

<details><summary>종합 해설</summary>

정답: C. 여러 소비자가 같은 의미로 읽어야 하면 커스텀 스키마가 알맞습니다.  
  
왜 그런가요?  
확장 순서는 기존 스키마 확인 → 한 도구용이면 커스텀 프로퍼티 → 여러 소비자가 공유하면 커스텀 스키마입니다. 스키마를 만들어도 각 도구가 그 스키마를 지원하도록 구현해야 한다는 점은 따로 챙깁니다.  
  
기억 팁: 혼자 쓰면 프로퍼티, 함께 쓰면 스키마.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### 38. QM-01-038 · D3 3.6 · Intermediate · 분석 · doc-verified

A handoff message says only: "Robot v2 delivered." Which information is most importantly missing?

> 핸드오프 메시지에 "로봇 v2 전달 완료."라고만 적혀 있습니다. 가장 중요하게 빠진 정보는 무엇입니까?

- **A.** The name of the person who typed the message / 메시지를 입력한 사람의 이름
  - [오답 · 함정: 작성자가 핵심] 작성자를 알아도 무엇을 보장하는지, 무엇을 검사했는지는 알 수 없습니다.
- **B.** What is delivered, what is guaranteed and which checks passed / 무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지 ✅
  - [정답] 좋은 핸드오프에는 전달물, 보장 범위, 통과한 검사가 있어야 합니다. 그래야 받는 팀이 무엇을 믿어도 되는지 압니다.
- **C.** The file size of each layer in the delivery / 전달물에 포함된 각 레이어의 파일 크기
  - [오답 · 함정: 크기 정보가 중요] 파일 크기는 참고 정보일 뿐입니다. 받는 팀이 판단하는 데 필요한 핵심이 아닙니다.
- **D.** A rendered image proving that the robot looks correct on screen / 로봇이 화면에서 올바르게 보인다는 것을 증명하는 렌더 이미지
  - [오답 · 함정: 보이면 된다] 이미지 한 장은 관찰 하나입니다. 단위, 경로, 물리 같은 보장은 보여 주지 못합니다.

<details><summary>종합 해설</summary>

정답: B. 전달물, 보장 범위, 통과한 검사가 빠졌습니다.  
  
왜 그런가요?  
핸드오프는 문제가 가장 많이 생기는 순간입니다. 의존성(레이어, 텍스처, 버전, 단위·축 같은 가정)과 함께 무엇을 보장하고 무엇을 검사했는지 명시해야 합니다.  
  
기억 팁: 넘긴 것·보장한 것·검사한 것.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 1단계 '핸드오프란'

</details>

### 39. QM-01-039 · D3 3.7 · Intermediate · 이해 · doc-verified

An asset guideline requires every delivered asset file to author defaultPrim. Why is this rule useful?

> 에셋 가이드라인이 모든 납품 에셋 파일에 defaultPrim 작성을 요구합니다. 이 규칙이 유용한 이유는 무엇입니까?

- **A.** It makes the asset load faster in every renderer / 모든 렌더러에서 에셋이 더 빨리 로드되게 한다
  - [오답 · 함정: 메타데이터 = 성능] defaultPrim은 성능 설정이 아닙니다. 로드 속도와 관계가 없습니다.
- **B.** It marks which prim is approved for production use / 어느 프림이 제작용으로 승인되었는지 표시한다
  - [오답 · 함정: 기본 = 승인] 승인은 따로 기록해야 합니다. defaultPrim은 승인 정보를 담지 않습니다.
- **C.** It converts the asset's units into the consumer's units on load / 로드할 때 에셋의 단위를 소비자의 단위로 바꿔 준다
  - [오답 · 함정: 메타데이터가 변환한다] 단위는 metersPerUnit의 일이고, 그것도 자동 변환은 하지 않습니다.
- **D.** References without a prim path then resolve to the right prim / 프림 경로 없이 레퍼런스해도 올바른 프림으로 해석된다 ✅
  - [정답] 레퍼런스에서 프림 경로를 생략하면 defaultPrim을 씁니다. 없으면 해석되지 않으므로 계약에 넣어 두면 소비자가 안전합니다.

<details><summary>종합 해설</summary>

정답: D. defaultPrim이 있어야 경로 없는 레퍼런스가 해석됩니다.  
  
왜 그런가요?  
가이드라인은 만드는 쪽과 쓰는 쪽의 계약입니다. defaultPrim, 단위, 축, 명명 규칙처럼 소비자가 기대는 항목을 정하고, 검증 도구로 확인합니다.  
  
기억 팁: 계약 항목 = 소비자가 기대는 것.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조'

</details>

### 40. QM-01-040 · D3 3.7 · Beginner · 이해 · doc-verified

When is the best time to validate a delivery against the asset guidelines?

> 납품물을 에셋 가이드라인에 맞는지 검증하기에 가장 좋은 시점은 언제입니까?

- **A.** After the final render, if the image looks wrong / 최종 렌더 후 이미지가 이상해 보일 때
  - [오답 · 함정: 문제가 보이면 검사] 마지막에 발견하면 되돌릴 작업이 많습니다. 검증은 들어오는 순간에 합니다.
- **B.** Only once a year, during a pipeline audit / 파이프라인 감사 때 1년에 한 번만
  - [오답 · 함정: 가끔 점검이면 충분] 납품마다 계약을 확인하지 않으면 규칙을 어긴 에셋이 이미 쓰이고 있을 수 있습니다.
- **C.** Automatically at intake or publish, before others use it / 다른 팀이 쓰기 전, 접수·퍼블리시 시점에 자동으로 ✅
  - [정답] 계약은 검증되어야 의미가 있습니다. 접수·퍼블리시 단계에서 자동 검사로 걸러야 문제가 아래로 퍼지지 않습니다.
- **D.** Whenever an artist has some free time to look through the files / 작업자가 시간이 날 때마다 파일을 하나씩 살펴보며
  - [오답 · 함정: 사람이 틈틈이 보면 된다] 수동 확인은 빠뜨리기 쉽습니다. 정해진 시점의 자동 검사가 안정적입니다.

<details><summary>종합 해설</summary>

정답: C. 접수·퍼블리시 시점에 자동으로 검증합니다.  
  
왜 그런가요?  
usdchecker나 검증 프레임워크로 가이드라인을 자동 검사하면, 규칙을 어긴 납품이 하위 팀에 닿기 전에 걸러집니다.  
  
기억 팁: 들어오는 문에서 검사.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 3단계 '계약 항목 3: 릴리스 식별과 허용 오차', 5단계 '계약을 지키지 않은 납품이 들어오면'

</details>

### 41. QM-01-041 · D3 3.8 · Intermediate · 적용 · doc-verified

Profiling shows that most of a scene's open time is spent parsing a 3 GB .usda text layer. Which change targets this measured bottleneck?

> 프로파일링 결과, 장면을 여는 시간의 대부분이 3 GB짜리 .usda 텍스트 레이어를 해석하는 데 쓰입니다. 측정된 이 병목을 겨냥한 변경은 무엇입니까?

- **A.** Store that layer as binary .usdc, which reads faster / 그 레이어를 더 빨리 읽히는 바이너리 .usdc로 저장한다 ✅
  - [정답] 측정된 병목은 큰 텍스트의 해석 시간입니다. 같은 내용을 바이너리(.usdc)로 저장하면 읽기 속도가 크게 좋아집니다.
- **B.** Split the shot into more sublayers so each team owns a part / 팀마다 일부를 맡도록 샷을 더 많은 서브레이어로 나눈다
  - [오답 · 함정: 구조 개선이 성능 개선] 협업 구조는 덮어쓰기 문제를 풀 뿐, 큰 텍스트 해석 시간을 줄이지 않습니다.
- **C.** Add customData notes that tell tools to skip parsing / 도구에게 해석을 건너뛰라고 알리는 customData 메모를 단다
  - [오답 · 함정: 주석이 동작을 바꾼다] customData는 주석입니다. 파일을 읽는 방식에 영향을 주지 않습니다.
- **D.** Turn on instancing for every prim in the scene / 장면의 모든 프림에 인스턴싱을 켠다
  - [오답 · 함정: 인스턴싱이 만능] 인스턴싱은 반복되는 구조의 메모리를 줄입니다. 텍스트 해석 시간과는 맞지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 큰 텍스트 해석이 병목이면 바이너리 .usdc로 바꿉니다.  
  
왜 그런가요?  
먼저 측정하고, 측정된 병목에 맞는 기능을 고릅니다. 바꾼 뒤에는 대표성 있는 장면에서 다시 측정해 효과를 확인합니다.  
  
기억 팁: 병목 → 맞춤 처방 → 재측정.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 1단계 '측정이 먼저' · 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### 42. QM-01-042 · D3 3.8 · Advanced · 분석 · doc-verified

One frame takes 40 minutes to render. Measurements show that shader compilation takes 35 of those minutes. A teammate proposes converting all references into payloads. What is the best response?

> 프레임 하나를 렌더링하는 데 40분이 걸립니다. 측정해 보니 그중 35분이 셰이더 컴파일입니다. 동료가 모든 레퍼런스를 페이로드로 바꾸자고 제안합니다. 가장 좋은 대응은 무엇입니까?

- **A.** Agree, because payloads always make rendering faster / 동의한다. 페이로드는 항상 렌더링을 빠르게 하기 때문
  - [오답 · 함정: 페이로드 = 무조건 빨라짐] 페이로드는 무엇을 로드할지 정할 뿐입니다. 셰이더 컴파일 시간과는 관계가 없습니다.
- **B.** Agree, but also convert every layer to .usdz first / 동의하되, 먼저 모든 레이어를 .usdz로 바꾼다
  - [오답 · 함정: 기능을 더 얹으면 해결] 측정된 병목과 상관없는 변경을 더하는 것입니다. 컴파일 시간은 그대로입니다.
- **C.** Decline; payloads control loading, not shader compile time / 거절한다. 페이로드는 로딩 제어이므로 셰이더 컴파일 시간을 겨냥한다 ✅
  - [정답] 측정된 병목(셰이더 컴파일)과 제안한 기능(로드 제어)이 맞지 않습니다. 셰이더 캐시나 렌더러 설정처럼 병목에 맞는 해결책을 찾습니다.
- **D.** Decline, and instead merge all layers with Stage.Flatten / 거절하고, 대신 Stage.Flatten으로 모든 레이어를 합친다
  - [오답 · 함정: 평탄화 = 성능 개선] 평탄화도 셰이더 컴파일과 관계가 없고, 레이어 구조와 배리언트만 잃습니다.

<details><summary>종합 해설</summary>

정답: C. 병목(셰이더 컴파일)에 맞지 않는 기능은 효과가 없습니다.  
  
왜 그런가요?  
'USD 기능을 쓰면 빨라진다'는 막연한 기대 대신, 측정된 원인에 맞는 해결책을 고릅니다. 로딩 문제에는 페이로드, 메모리 문제에는 인스턴싱, 렌더 비용 문제에는 렌더 쪽 해결책이 맞습니다.  
  
기억 팁: 측정된 원인과 기능이 짝이 맞아야 한다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 1단계 '측정이 먼저', 2단계 '열기가 느리고 메모리 부족 → 페이로드'

</details>

### 43. QM-01-043 · D4 4.1 · Beginner · 이해 · doc-verified

You are explaining OpenUSD's value to a simulation engineer. Which statement speaks to that person's daily work?

> 시뮬레이션 엔지니어에게 OpenUSD의 가치를 설명하고 있습니다. 그 사람의 일상 업무에 맞춘 문장은 무엇입니까?

- **A.** "OpenUSD has a powerful layering system." / "OpenUSD에는 강력한 레이어링 시스템이 있다."
  - [오답 · 함정: 기능 = 효과] 기능 이름만 말하면 그 사람에게 무엇이 좋아지는지 알 수 없습니다.
- **B.** "OpenUSD is supported by many of the largest tech companies." / "세계의 많은 대형 기술 기업이 OpenUSD를 지원한다."
  - [오답 · 함정: 유명하면 가치 있다] 지원 기업 수는 이 엔지니어의 일이 어떻게 나아지는지 보여 주지 않습니다.
- **C.** "OpenUSD files can be opened in a web browser." / "OpenUSD 파일은 웹 브라우저에서 열 수 있다."
  - [오답 · 함정: 아무 장점이나] 시뮬레이션 엔지니어의 일과 연결되지 않은 일반적인 주장입니다.
- **D.** "Design changes reach your sim scene without re-importing." / "설계 변경이 재가져오기 없이 시뮬레이션 장면에 반영된다." ✅
  - [정답] 그 사람의 실제 업무에서 관찰할 수 있는 결과(재가져오기 작업 감소)로 표현했습니다.

<details><summary>종합 해설</summary>

정답: D. 그 사람의 일에서 관찰 가능한 결과로 말해야 합니다.  
  
왜 그런가요?  
이해관계자 가치는 '기능 목록'이 아니라 '누구에게 어떤 관찰 가능한 결과가 생기는가'로 설명합니다. 엔지니어, 관리자, 경영진마다 다른 결과를 말해야 합니다.  
  
기억 팁: 기능 말고 그 사람의 결과.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 1단계 '기능이 아니라 결과로', 2단계 '엔지니어와 시뮬레이션 담당'

</details>

### 44. QM-01-044 · D4 4.1 · Intermediate · 적용 · doc-verified

A finance director asks for a reason to fund an OpenUSD pilot. Which answer fits best?

> 재무 책임자가 OpenUSD 파일럿에 예산을 줄 근거를 묻습니다. 가장 알맞은 답은 무엇입니까?

- **A.** A list of every OpenUSD feature the team plans to use / 팀이 쓰려는 OpenUSD 기능 전체 목록
  - [오답 · 함정: 기능이 많으면 설득된다] 재무 책임자는 기능보다 비용과 결과에 관심이 있습니다.
- **B.** A measured rework cost now, a target, scope and assumptions / 현재 측정한 재작업 비용, 목표, 범위, 가정 ✅
  - [정답] 측정한 기준값, 측정 가능한 목표, 파일럿 범위, 가정을 함께 제시하면 비용 대비 효과를 판단할 수 있습니다.
- **C.** A promise that the whole company will save money in a year / 1년 안에 회사 전체가 비용을 줄인다는 약속
  - [오답 · 함정: 큰 약속이 설득력 있다] 근거 없는 약속은 신뢰를 잃습니다. 효과는 검증할 가설로 제시합니다.
- **D.** A beautiful render that shows what the robot cell will look like / 로봇 셀이 어떻게 보일지 보여 주는 멋진 렌더
  - [오답 · 함정: 보기 좋으면 가치 있다] 이미지는 비용이나 시간 절감의 증거가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 기준값, 목표, 범위, 가정을 함께 제시합니다.  
  
왜 그런가요?  
도입 효과는 증명된 사실이 아니라 검증할 가설입니다. 좋은 효과 문장에는 측정 가능한 목표, 범위, 가정이 들어가며, 듣는 사람이 관심 있는 결과(여기서는 비용)로 표현합니다.  
  
기억 팁: 목표·범위·가정 세트.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 6단계 '좋은 효과 문장의 세 요소'

</details>

### 45. QM-01-045 · D4 4.2 · Beginner · 기억 · doc-verified

In Hydra, what is the role of the scene delegate (for USD, UsdImaging)?

> Hydra에서 씬 델리게이트(USD의 경우 UsdImaging)의 역할은 무엇입니까?

- **A.** It feeds scene data from the stage into Hydra in Hydra's terms / 스테이지 데이터를 Hydra용 형태로 넘긴다 ✅
  - [정답] 씬 델리게이트는 장면 쪽 연결부입니다. USD 스테이지의 데이터를 Hydra가 이해하는 형태로 전달합니다.
- **B.** It draws the final pixels on screen for a chosen renderer / 선택한 렌더러로 화면에 최종 픽셀을 그린다
  - [오답 · 함정: 씬 델리게이트 = 렌더 델리게이트] 픽셀을 만드는 것은 렌더 델리게이트입니다.
- **C.** It writes the renderer's results back into the root layer / 렌더러의 결과를 루트 레이어에 다시 써 넣는다
  - [오답 · 함정: Hydra가 장면을 수정한다] Hydra는 장면을 읽어 그릴 뿐, 레이어에 오피니언을 쓰지 않습니다.
- **D.** It decides which composition arc wins for each property / 프로퍼티마다 어떤 컴포지션 아크가 이길지 정한다
  - [오답 · 함정: 강도 계산 = Hydra] 강도 계산은 USD 컴포지션 엔진이 합니다. Hydra는 합성된 결과를 받습니다.

<details><summary>종합 해설</summary>

정답: A. 씬 델리게이트는 장면 데이터를 Hydra로 넘기는 장면 쪽 연결부입니다.  
  
왜 그런가요?  
데이터 흐름은 USD 스테이지 → 씬 델리게이트(UsdImaging) → 렌더 인덱스 → 렌더 델리게이트 → 이미지입니다.  
  
기억 팁: 씬 델리게이트 = 장면 쪽 통역사.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### 46. QM-01-046 · D4 4.2 · Intermediate · 적용 · doc-verified

A team wants its applications to render with a new in-house path tracer through Hydra. What must be built?

> 팀이 자사 애플리케이션에서 Hydra를 통해 새 사내 패스 트레이서로 렌더링하려 합니다. 무엇을 만들어야 합니까?

- **A.** A new composition arc that sends prims to the path tracer / 프림을 패스 트레이서로 보내는 새 컴포지션 아크
  - [오답 · 함정: 렌더 연결 = 컴포지션] 컴포지션 아크는 장면 데이터를 합치는 방법입니다. 렌더러 연결과 관계가 없습니다.
- **B.** A copy of every asset converted into the tracer's format / 모든 에셋을 트레이서 형식으로 변환한 사본
  - [오답 · 함정: 렌더러마다 데이터를 바꾼다] Hydra를 쓰는 이유가 데이터 변환 없이 렌더러를 바꾸는 것입니다.
- **C.** A render delegate (Hydra plugin) for the path tracer / 패스 트레이서용 렌더 델리게이트(Hydra 플러그인) ✅
  - [정답] 렌더러를 Hydra에 연결하는 것은 렌더 델리게이트입니다. 한 번 만들면 Hydra를 쓰는 애플리케이션에서 이 렌더러를 고를 수 있습니다.
- **D.** A new scene delegate that replaces UsdImaging for USD / USD용 UsdImaging을 대신하는 새 씬 델리게이트
  - [오답 · 함정: 장면 쪽을 바꾼다] USD 장면 쪽 연결부는 이미 있습니다. 새로 필요한 것은 렌더러 쪽 연결부입니다.

<details><summary>종합 해설</summary>

정답: C. 새 렌더러는 렌더 델리게이트로 Hydra에 연결합니다.  
  
왜 그런가요?  
Hydra는 장면 데이터와 렌더러 사이를 잇는 프레임워크입니다. 애플리케이션은 Hydra에 한 번 연결해 두고, 렌더 델리게이트만 바꿔 렌더러를 교체합니다.  
  
기억 팁: 렌더러 추가 = 렌더 델리게이트 추가.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### 47. QM-01-047 · D4 4.3 · Intermediate · 적용 · doc-verified

Engineers need fast interactive layout reviews, while marketing needs final-quality images of the same robot cell. What is a sensible visualization strategy?

> 엔지니어는 빠른 대화형 레이아웃 리뷰가, 마케팅은 같은 로봇 셀의 최종 품질 이미지가 필요합니다. 합리적인 시각화 전략은 무엇입니까?

- **A.** Use one path tracer at maximum samples for both purposes / 두 목적 모두 최대 샘플 수의 패스 트레이서 하나를 쓴다
  - [오답 · 함정: 최고 품질이 항상 최선] 대화형 리뷰에 최대 샘플 수를 쓰면 너무 느려 리뷰가 어렵습니다.
- **B.** Make two separate copies of the scene, one per renderer / 렌더러마다 장면 사본을 하나씩 따로 만든다
  - [오답 · 함정: 렌더러마다 사본] Hydra 덕분에 같은 장면을 여러 렌더러로 볼 수 있습니다. 사본은 불일치만 낳습니다.
- **C.** Use a real-time delegate for both and accept the preview quality / 둘 다 실시간 델리게이트를 쓰고 미리보기 품질에 만족한다
  - [오답 · 함정: 하나로 통일하면 간단] 마케팅의 최종 품질 요구를 무시한 선택입니다.
- **D.** Same scene: real-time delegate for layout, path tracer for finals / 같은 장면을 레이아웃은 실시간, 최종 이미지는 패스 트레이서로 ✅
  - [정답] 같은 USD 장면을 목적에 맞는 렌더 델리게이트로 봅니다. 빠른 확인에는 Storm 같은 실시간, 최종 이미지에는 패스 트레이서가 맞습니다.

<details><summary>종합 해설</summary>

정답: D. 같은 장면을 목적별로 다른 렌더 델리게이트로 봅니다.  
  
왜 그런가요?  
시각화 전략은 목적에 맞춰 렌더러와 설정을 고르고, 비교가 필요하면 설정을 문서화해 함께 공유하는 것입니다.  
  
기억 팁: 목적이 렌더러를 정한다.  
  
다시 볼 곳: 레슨 「시각화 전략」 1단계 '렌더러와 렌더러 설정'

</details>

### 48. QM-01-048 · D4 4.3 · Advanced · 분석 · doc-verified

Two sites review the same robot cell with the same renderer version and settings, yet one site's image is much darker. That site's stage selects the 'night' variant of the lighting rig. What should the team do?

> 두 지사가 같은 렌더러 버전과 설정으로 같은 로봇 셀을 리뷰하는데, 한 지사 이미지가 훨씬 어둡습니다. 그 지사의 스테이지는 조명 리그의 'night' 배리언트를 선택하고 있습니다. 팀은 어떻게 해야 합니까?

- **A.** Switch both sites to a different renderer until images match / 이미지가 같아질 때까지 두 지사 모두 다른 렌더러로 바꾼다
  - [오답 · 함정: 다르면 렌더러 탓] 렌더러와 설정은 이미 같습니다. 차이는 장면 상태(배리언트 선택)에서 옵니다.
- **B.** Share a review layer that pins variant selections, camera and lights / 배리언트 선택, 카메라, 조명을 고정한 리뷰 레이어를 공유한다 ✅
  - [정답] 장면 상태가 다르면 같은 렌더러도 다른 이미지를 냅니다. 리뷰 레이어로 선택을 고정해 모두 같은 상태로 봅니다.
- **C.** Increase the darker site's exposure until the images look alike / 어두운 쪽 노출을 올려 이미지를 비슷하게 맞춘다
  - [오답 · 함정: 결과만 맞추면 된다] 원인(다른 조명 배리언트)은 그대로라서 다른 곳에서 또 차이가 납니다.
- **D.** Flatten the stage at the darker site to remove the variant / 어두운 쪽 스테이지를 평탄화해 배리언트를 없앤다
  - [오답 · 함정: 평탄화로 해결] 평탄화해도 선택된 night 내용이 구워질 뿐이고, 배리언트 전환 능력만 잃습니다.

<details><summary>종합 해설</summary>

정답: B. 리뷰 레이어로 장면 상태(배리언트, 카메라, 조명)를 맞춥니다.  
  
왜 그런가요?  
비교 가능한 리뷰를 하려면 렌더러뿐 아니라 배리언트 선택, 페이로드 로드 상태, 시간 같은 장면 상태도 맞춰야 합니다. 이를 리뷰 레이어로 묶어 공유하면 재현하기 쉽습니다.  
  
기억 팁: 렌더러 + 장면 상태를 함께 고정.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기'

</details>

### 49. QM-01-049 · D4 4.4 · Intermediate · 적용 · doc-verified

Your downstream teams switch gripper variants after receiving assets from a DCC tool. Which acceptance test is most important for that tool?

> 하위 팀은 DCC 도구에서 에셋을 받은 뒤 그리퍼 배리언트를 바꿔 가며 작업합니다. 이 도구에 가장 중요한 수용 테스트는 무엇입니까?

- **A.** Export an asset and check the variant sets still switch / 에셋을 내보낸 뒤 배리언트 세트가 여전히 전환되는지 확인한다 ✅
  - [정답] 하위 팀이 배리언트에 의존하므로 '내보낸 뒤에도 컴포지션(배리언트)이 보존되는가'를 직접 시험해야 합니다.
- **B.** Check that the tool's viewport renders the gripper smoothly / 도구 뷰포트에서 그리퍼가 매끄럽게 렌더링되는지 확인한다
  - [오답 · 함정: 잘 보이면 된다] 화면 표시는 배리언트 구조가 보존되는지 알려 주지 않습니다.
- **C.** Check that the exported file is smaller than the original / 내보낸 파일이 원본보다 작은지 확인한다
  - [오답 · 함정: 작으면 좋다] 파일이 작아진 것은 오히려 평탄화로 대안이 사라졌다는 신호일 수 있습니다.
- **D.** Check that the tool's vendor is an AOUSD member / 도구 공급사가 AOUSD 회원인지 확인한다
  - [오답 · 함정: 회원 = 호환] 회원 여부는 특정 기능의 보존을 보장하지 않습니다. 직접 시험해야 합니다.

<details><summary>종합 해설</summary>

정답: A. 하위 단계가 의존하는 기능(배리언트 보존)을 직접 시험합니다.  
  
왜 그런가요?  
'USD 지원'은 기능별, 방향별로 확인합니다. 수용 기준은 우리 파이프라인이 실제로 쓰는 기능에서 나옵니다.  
  
기억 팁: 우리가 쓰는 기능 = 우리가 시험할 기능.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 2단계 '컴포지션 보존', 6단계 '열린다 ≠ 호환된다'

</details>

### 50. QM-01-050 · D4 4.4 · Advanced · 분석 · doc-verified

A vendor tool imports your assets correctly, but on export it drops all sss: custom attributes and flattens variant sets. Your pipeline needs both downstream. What is the best decision?

> 한 공급사 도구가 우리 에셋을 잘 가져오지만, 내보낼 때 sss: 커스텀 어트리뷰트를 모두 버리고 배리언트 세트를 평탄화합니다. 우리 파이프라인은 하위 단계에서 둘 다 필요합니다. 가장 좋은 결정은 무엇입니까?

- **A.** Adopt it everywhere, since import works and that is what matters / 가져오기가 되니 중요한 건 다 된 것이므로 모든 곳에 도입한다
  - [오답 · 함정: 가져오기 = 호환] 데이터 방향별로 확인해야 합니다. 내보내기에서 필요한 데이터가 사라집니다.
- **B.** Reject USD entirely, because tools cannot preserve custom data / 도구가 커스텀 데이터를 보존하지 못하므로 USD를 아예 포기한다
  - [오답 · 함정: 도구 하나 = USD 전체] 한 도구의 한계를 USD 전체의 한계로 일반화한 것입니다.
- **C.** Use it only as an endpoint, not mid-pipeline, until export is fixed / 내보내기가 고쳐질 때까지 중간 단계가 아닌 마지막 소비자로만 쓴다 ✅
  - [정답] 시험 결과에 맞춰 역할을 정합니다. 가져오기는 되므로 보기·검토 같은 끝단에는 쓰되, 데이터를 다시 넘기는 중간 단계에는 쓰지 않습니다.
- **D.** Accept it, since flattened files are the safest to exchange / 평탄화된 파일이 교환하기 가장 안전하므로 받아들인다
  - [오답 · 함정: 평탄화 = 안전] 평탄화는 아크와 선택되지 않은 배리언트를 잃게 합니다. 우리 요구에 맞지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 시험 결과에 맞춰 도구의 역할(끝단 소비자)을 제한합니다.  
  
왜 그런가요?  
호환성은 '된다/안 된다' 한 줄이 아니라 기능·방향별 결과표입니다. 통과한 항목에 맞는 자리에만 도구를 쓰고, 실패한 항목은 공급사 개선이나 다른 방법으로 해결합니다.  
  
기억 팁: 결과표가 도구의 자리를 정한다.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향', 4단계 '커스텀 데이터와 버전'

</details>

### 51. QM-01-051 · D4 4.5 · Intermediate · 이해 · doc-verified

In a two-phase exchange, why should phase 1 extract the source data as faithfully as possible?

> 2단계 교환에서 1단계 추출은 왜 원본 데이터를 최대한 충실하게 옮겨야 합니까?

- **A.** Because faithful files are always smaller than optimized ones / 충실한 파일이 최적화된 파일보다 항상 작기 때문
  - [오답 · 함정: 충실 = 작다] 충실한 추출은 오히려 원본 정보를 많이 담아 더 클 수 있습니다.
- **B.** So consumer-specific outputs can be remade without the source tool / 원본 도구 없이도 소비자별 결과물을 다시 만들도록 ✅
  - [정답] 1단계에서 원본 구조와 단위를 그대로 보존해 두면, 2단계에서 소비자마다 필요한 변환을 원본 도구로 돌아가지 않고 반복할 수 있습니다.
- **C.** Because USD rejects data that has been converted or simplified / USD는 변환하거나 단순화한 데이터를 거부하기 때문
  - [오답 · 함정: USD가 형식을 강요한다] USD는 단순화된 데이터도 담을 수 있습니다. 문제는 잃은 정보를 되살릴 수 없다는 점입니다.
- **D.** So the renderer can skip its own material conversion / 렌더러가 자체 재질 변환을 건너뛸 수 있도록
  - [오답 · 함정: 렌더러를 위한 단계] 1단계의 목적은 원본 보존입니다. 렌더러별 최적화는 2단계의 일입니다.

<details><summary>종합 해설</summary>

정답: B. 원본을 충실히 보존해야 2단계 변환을 반복할 수 있습니다.  
  
왜 그런가요?  
1단계(추출)는 원본 그대로, 2단계(적응)는 소비자에 맞게 변환합니다. 정보를 일찍 버리면 다른 소비자가 필요로 할 때 되살릴 수 없습니다.  
  
기억 팁: 먼저 보존, 나중에 맞춤.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴'

</details>

### 52. QM-01-052 · D4 4.6 · Beginner · 기억 · doc-verified

In scenegraph instancing, what is a prototype?

> 씬그래프 인스턴싱에서 프로토타입(prototype)은 무엇입니까?

- **A.** The shared subtree that all matching instances reuse / 인스턴스들이 함께 재사용하는 공유 하위 트리 ✅
  - [정답] 같은 에셋을 instanceable로 참조한 프림들은 내부 구조를 하나의 프로토타입으로 공유합니다. 메모리를 아끼는 핵심입니다.
- **B.** The first version of an asset before any approvals / 승인을 받기 전에 만든 첫 번째 에셋 버전
  - [오답 · 함정: 일반 단어 뜻으로 해석] 여기서 프로토타입은 인스턴싱 용어입니다. 버전 관리와 관계가 없습니다.
- **C.** A payload that has not been loaded yet / 아직 로드되지 않은 페이로드
  - [오답 · 함정: 인스턴싱 = 페이로드] 로드 제어는 페이로드의 일입니다. 프로토타입은 공유 구조입니다.
- **D.** A class prim that other prims inherit from / 다른 프림이 인헤릿하는 클래스 프림
  - [오답 · 함정: 공유 = 인헤릿] 클래스 프림은 수정 전파용입니다. 인스턴싱의 프로토타입과는 다른 개념입니다.

<details><summary>종합 해설</summary>

정답: A. 프로토타입은 인스턴스들이 공유하는 하위 트리입니다.  
  
왜 그런가요?  
인스턴스 루트는 각자 위치를 가지지만, 그 아래 구조는 프로토타입 하나를 함께 씁니다. 그래서 프로토타입 내부는 인스턴스마다 따로 편집할 수 없습니다.  
  
기억 팁: 프로토타입 = 함께 쓰는 원판.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 2단계 '인스턴싱: 로드된 것을 공유'

</details>

### 53. QM-01-053 · D4 4.6 · Advanced · 분석 · doc-verified

A warehouse scene has 500 identical robots. Opening the scene takes too long, and memory is too high even when all robots are needed. Which combination targets both measured problems?

> 창고 장면에 똑같은 로봇이 500대 있습니다. 장면을 여는 데 너무 오래 걸리고, 모든 로봇이 필요할 때도 메모리가 너무 높습니다. 측정된 두 문제를 모두 겨냥한 조합은 무엇입니까?

- **A.** Convert every layer to .usdz and enable instancing / 모든 레이어를 .usdz로 바꾸고 인스턴싱을 켠다
  - [오답 · 함정: 포장하면 빨라진다] USDZ는 전달용 패키지입니다. 여는 시간 문제의 처방이 아닙니다.
- **B.** Flatten the stage, then split it into 500 sublayers / 스테이지를 평탄화한 뒤 서브레이어 500개로 나눈다
  - [오답 · 함정: 구조를 갈아엎으면 해결] 평탄화는 구조를 잃고, 서브레이어 수를 늘려도 로드와 메모리는 줄지 않습니다.
- **C.** Payloads only, because they solve both the loading and memory / 로딩과 메모리를 모두 풀므로 페이로드만 쓴다
  - [오답 · 함정: 페이로드 하나로 충분] 모든 로봇이 필요할 때는 다 로드해야 하므로 페이로드만으로는 메모리가 줄지 않습니다.
- **D.** Payloads to defer loading plus instancing to share structure / 로드를 미루는 페이로드와 로봇 구조를 공유하는 인스턴싱 ✅
  - [정답] 페이로드는 필요한 것만 로드해 여는 시간을 줄이고, 인스턴싱은 로드된 같은 구조를 공유해 메모리를 줄입니다.

<details><summary>종합 해설</summary>

정답: D. 페이로드(로드 제어)와 인스턴싱(공유)을 함께 씁니다.  
  
왜 그런가요?  
페이로드는 '무엇을 로드할지', 인스턴싱은 '로드된 것을 공유'입니다. 둘은 함께 쓸 수 있으며, 효과는 실제 규모의 장면에서 다시 측정합니다.  
  
기억 팁: 미루기 = 페이로드, 나눠 쓰기 = 인스턴싱.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 1단계 '페이로드: 무엇을 로드할지', 2단계 '인스턴싱: 로드된 것을 공유', 6단계 '포인트 인스턴서와 조합'

</details>

### 54. QM-01-054 · D4 4.7 · Intermediate · 적용 · doc-verified

Which pilot scope makes an OpenUSD adoption case most credible?

> OpenUSD 도입 사례를 가장 믿을 수 있게 만드는 파일럿 범위는 무엇입니까?

- **A.** Convert every project in the company at once, to show full scale / 전체 규모를 보여 주기 위해 회사의 모든 프로젝트를 한꺼번에 바꾼다
  - [오답 · 함정: 크게 해야 증명된다] 범위가 너무 크면 비용과 위험이 커지고, 결과를 측정하고 비교하기 어렵습니다.
- **B.** A demo with no end date, extended until results look good / 결과가 좋아 보일 때까지 계속 늘리는, 끝나는 날이 없는 데모
  - [오답 · 함정: 좋은 결과가 나올 때까지] 기간과 기준이 없으면 결과를 믿을 수 없습니다.
- **C.** One production line, a fixed period, a baseline and a target / 생산 라인 하나, 정해진 기간, 기준값과 목표 ✅
  - [정답] 범위를 좁히고 기간, 기준값, 측정 가능한 목표를 정해야 결과를 공정하게 비교하고 결정할 수 있습니다.
- **D.** A slide deck of feature screenshots, with no measurements / 측정 없이 기능 스크린샷만 담은 슬라이드
  - [오답 · 함정: 보여 주면 설득된다] 스크린샷은 효과의 증거가 아닙니다. 목표 결과를 측정해야 합니다.

<details><summary>종합 해설</summary>

정답: C. 좁은 범위, 정해진 기간, 기준값과 목표가 있어야 합니다.  
  
왜 그런가요?  
도입 사례의 여섯 요소는 현재 문제(기준값), 변경, 기대 결과, 비용, 수용 증거, 대안 계획입니다. 파일럿 범위가 분명해야 이 요소들을 측정할 수 있습니다.  
  
기억 팁: 작게, 기한 있게, 숫자로.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 1단계 '현재 문제와 기준값', 3단계 '비용, 수용 증거, 대안'

</details>

### 55. QM-01-055 · D4 4.8 · Beginner · 기억 · doc-verified

Does a company need AOUSD membership to use OpenUSD in its products?

> 회사가 자사 제품에서 OpenUSD를 쓰려면 AOUSD 회원이어야 합니까?

- **A.** Yes; only members receive a license to use the source code / 그렇다. 회원만 소스 코드 사용 라이선스를 받는다
  - [오답 · 함정: 표준 단체 = 라이선스 발급처] OpenUSD는 오픈소스로 공개되어 있어 회원 여부와 상관없이 쓸 수 있습니다.
- **B.** No; OpenUSD is open source and usable without membership / 아니다. OpenUSD는 오픈소스라 회원이 아니어도 쓸 수 있다 ✅
  - [정답] USD는 2016년 오픈소스로 공개되었습니다. AOUSD는 사양 표준화를 위한 단체이며, 사용 자격을 정하지 않습니다.
- **C.** Yes, but only for products sold outside the United States / 그렇다. 단, 미국 밖에서 판매하는 제품에 한해서
  - [오답 · 함정: 지역별 제한] 그런 지역 제한은 없습니다. 근거 없는 조건입니다.
- **D.** No, but non-members may only read USD files, not write them / 아니다. 단, 비회원은 USD 파일을 읽기만 하고 쓸 수는 없다
  - [오답 · 함정: 비회원은 제한된다] 오픈소스 OpenUSD는 읽기와 쓰기를 모두 누구나 할 수 있습니다.

<details><summary>종합 해설</summary>

정답: B. OpenUSD는 오픈소스라 회원이 아니어도 쓸 수 있습니다.  
  
왜 그런가요?  
USD는 Pixar에서 시작해 2016년 오픈소스로 공개되었습니다. AOUSD는 2023년에 설립되어 사양을 문서화하고 표준화하는 일을 합니다.  
  
기억 팁: 사용은 자유, 표준화는 AOUSD.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 1단계 'USD의 출발'

</details>

## 실전 모의고사 2회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 14, 'B': 13, 'C': 15, 'D': 13}

### 1. QM-02-001 · D1 1.1 · Beginner · 기억 · doc-verified

What is a prim path such as /Cell/Robot_01/Gripper used for?

> /Cell/Robot_01/Gripper 같은 프림 경로(prim path)는 무엇에 쓰입니까?

- **A.** It is the file path where the Gripper layer is stored on disk / Gripper 레이어가 디스크에 저장된 파일 경로
  - [오답 · 함정: 프림 경로 = 파일 경로] 프림 경로는 장면 안의 주소입니다. 파일이 어디 저장되었는지와 관계가 없습니다.
- **B.** It records the order in which the prims were created / 프림이 만들어진 순서를 기록한다
  - [오답 · 함정: 경로 = 작성 순서] 경로는 계층 구조 속 위치를 나타낼 뿐 만든 순서를 담지 않습니다.
- **C.** It identifies one prim's place in the scene hierarchy / 장면 계층에서 프림 하나의 위치를 가리킨다 ✅
  - [정답] 프림 경로는 장면 계층 속 주소입니다. Gripper는 Robot_01의 자식이고, Robot_01은 Cell의 자식이라는 뜻입니다.
- **D.** It tells the renderer which delegate should draw the prim / 어떤 델리게이트가 프림을 그릴지 렌더러에 알려 준다
  - [오답 · 함정: 경로가 렌더링을 정한다] 렌더 델리게이트 선택은 애플리케이션 설정입니다. 프림 경로와 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: C. 프림 경로는 장면 계층 속 프림의 주소입니다.  
  
왜 그런가요?  
프림은 부모-자식 계층을 이루고, 경로는 루트부터 그 프림까지의 이름을 /로 이은 것입니다. 오피니언도 이 경로를 기준으로 합쳐집니다.  
  
기억 팁: 경로 = 장면 속 주소, 파일 위치 아님.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### 2. QM-02-002 · D1 1.1 · Intermediate · 이해 · doc-verified

On the prim /World/Robot, which item is a property of that prim rather than a child prim?

> /World/Robot 프림에서, 자식 프림이 아니라 그 프림의 프로퍼티(property)인 것은 무엇입니까?

- **A.** Its sss:maxSpeed attribute / sss:maxSpeed 어트리뷰트 ✅
  - [정답] 어트리뷰트와 릴레이션십은 프림에 붙은 프로퍼티입니다. sss:maxSpeed는 Robot이 가진 값입니다.
- **B.** /World/Robot/Base, its base link / /World/Robot/Base, 베이스 링크
  - [오답 · 함정: 아래에 있으면 프로퍼티] Base는 Robot 아래의 자식 프림입니다. 프로퍼티가 아니라 독립된 프림입니다.
- **C.** /World/Robot/Gripper, its end effector / /World/Robot/Gripper, 엔드 이펙터
  - [오답 · 함정: 부품 = 프로퍼티] Gripper도 경로를 가진 자식 프림입니다. 자기 프로퍼티를 따로 가집니다.
- **D.** /World, the parent that holds the robot / /World, 로봇을 담고 있는 부모
  - [오답 · 함정: 부모 = 프로퍼티] /World는 부모 프림입니다. 계층 관계일 뿐 Robot의 프로퍼티가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. sss:maxSpeed처럼 프림에 붙은 값이 프로퍼티입니다.  
  
왜 그런가요?  
프림은 그릇이고 실제 데이터는 프로퍼티(어트리뷰트, 릴레이션십)에 담깁니다. 경로가 /로 이어지는 것은 자식 프림이고, 프로퍼티는 프림 경로 뒤에 .으로 붙습니다(예: /World/Robot.sss:maxSpeed).  
  
기억 팁: / 는 자식 프림, . 은 프로퍼티.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 4단계 '프로퍼티: 물체가 가진 실제 데이터'

</details>

### 3. QM-02-003 · D1 1.2 · Beginner · 기억 · doc-verified

What can a relationship target?

> 릴레이션십(relationship)은 무엇을 타깃으로 가리킬 수 있습니까?

- **A.** Only files on disk, using asset paths / 에셋 경로로 된 디스크 위의 파일만
  - [오답 · 함정: 릴레이션십 = 파일 연결] 파일을 가리키는 것은 asset 타입 어트리뷰트나 컴포지션 아크입니다.
- **B.** Only time samples of other attributes / 다른 어트리뷰트의 타임 샘플만
  - [오답 · 함정: 시간 값을 가리킨다] 릴레이션십은 경로를 담습니다. 특정 시간의 값을 가리키는 기능은 없습니다.
- **C.** Only prims that are defined in the same layer / 같은 레이어에 정의된 프림만
  - [오답 · 함정: 같은 파일만 가능] 릴레이션십 타깃은 합성된 스테이지 기준 경로입니다. 다른 레이어에서 온 프림도 가리킬 수 있습니다.
- **D.** Prims or properties, by their paths / 경로로 지정한 프림이나 프로퍼티 ✅
  - [정답] 릴레이션십은 다른 프림이나 프로퍼티의 경로를 타깃으로 담습니다. 재질 바인딩, 조인트의 body0/body1이 대표적인 예입니다.

<details><summary>종합 해설</summary>

정답: D. 릴레이션십은 프림이나 프로퍼티의 경로를 가리킵니다.  
  
왜 그런가요?  
어트리뷰트는 값을, 릴레이션십은 다른 객체의 경로를 담습니다. 타깃은 여러 개일 수 있지만 타임 샘플은 가질 수 없습니다.  
  
기억 팁: rel = 경로 화살표.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### 4. QM-02-004 · D1 1.2 · Advanced · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
stage.DefinePrim("/A")
stage.DefinePrim("/B")
rel = stage.DefinePrim("/Cell/Camera").CreateRelationship("sss:watches")
rel.AddTarget("/A")
rel.AddTarget("/B")
print(rel.GetTargets())
```

- **A.** [Sdf.Path('/B'), Sdf.Path('/A')]
  - [오답 · 함정: 나중에 더한 것이 앞에 온다] AddTarget은 목록 끝에 더하므로 순서가 유지됩니다. 먼저 더한 /A가 앞에 옵니다.
- **B.** [Sdf.Path('/A'), Sdf.Path('/B')] ✅
  - [정답] 릴레이션십 하나는 여러 타깃을 가질 수 있습니다. AddTarget으로 더한 /A와 /B가 순서대로 나옵니다.
- **C.** [Sdf.Path('/Cell/Camera/A'), Sdf.Path('/Cell/Camera/B')]
  - [오답 · 함정: 타깃은 자기 프림 아래에 붙는다] /A처럼 절대 경로로 지정한 타깃은 그대로 저장됩니다. 릴레이션십이 있는 프림 아래로 붙지 않습니다.
- **D.** An error, because a relationship holds one target / 오류. 릴레이션십 하나는 타깃을 하나만 가질 수 있기 때문
  - [오답 · 함정: 타깃은 하나뿐] 타깃 수에는 제한이 없습니다. 제한되는 것은 타임 샘플(불가)입니다.

<details><summary>종합 해설</summary>

정답: B. 릴레이션십은 여러 타깃을 Sdf.Path 목록으로 돌려줍니다.  
  
왜 그런가요?  
릴레이션십은 경로를 '값'이 아니라 '연결'로 저장합니다. 그래서 GetTargets()는 Sdf.Path 목록을 주고, 레퍼런스로 옮겨지면 경로도 함께 리맵됩니다.  
  
기억 팁: 타깃 여러 개 OK, 타임 샘플 X.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### 5. QM-02-005 · D1 1.3 · Intermediate · 이해 · doc-verified

A pipeline renames robot.usda to robot.usd without changing its content. Will tools that open USD files still read it?

> 파이프라인이 내용은 그대로 둔 채 robot.usda의 이름을 robot.usd로 바꿨습니다. USD 파일을 여는 도구가 여전히 읽을 수 있습니까?

- **A.** No; a .usd file must contain binary data to be valid / 아니다. .usd 파일은 반드시 바이너리여야 유효하다
  - [오답 · 함정: .usd = 바이너리] .usd는 텍스트와 바이너리 중 어느 쪽이든 담을 수 있는 확장자입니다.
- **B.** No; text USD files must always keep the .usda extension / 아니다. 텍스트 USD 파일은 항상 .usda 확장자를 유지해야 한다
  - [오답 · 함정: 텍스트는 .usda만] 텍스트 내용을 .usd에 담아도 됩니다. .usda는 '항상 텍스트'라는 뜻일 뿐입니다.
- **C.** Yes; .usd may hold either text or binary, and USD detects which / 그렇다. .usd는 텍스트·바이너리 모두 가능하고 USD가 판별한다 ✅
  - [정답] .usd 확장자는 내용이 텍스트인지 바이너리인지 정하지 않습니다. USD는 파일 내용을 보고 읽는 방법을 고릅니다.
- **D.** Yes, but its opinions become weaker than those in .usda files / 그렇다. 단, 그 오피니언은 .usda 파일보다 약해진다
  - [오답 · 함정: 확장자가 강도를 바꾼다] 포맷과 확장자는 강도와 관계가 없습니다. 강도는 레이어 순서와 아크가 정합니다.

<details><summary>종합 해설</summary>

정답: C. .usd는 텍스트·바이너리 모두 가능하므로 그대로 읽힙니다.  
  
왜 그런가요?  
.usda는 항상 텍스트, .usdc는 항상 바이너리, .usd는 둘 중 하나입니다. 그래서 .usd를 쓰면 나중에 인코딩을 바꿔도 파일 이름과 레퍼런스 경로를 고칠 필요가 없습니다.  
  
기억 팁: .usd = 어느 쪽이든.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### 6. QM-02-006 · D1 1.3 · Intermediate · 적용 · doc-verified

You need to read a binary layer as text during debugging. What does usdcat robot.usdc -o robot.usda do?

> 디버깅 중에 바이너리 레이어를 텍스트로 읽어야 합니다. usdcat robot.usdc -o robot.usda는 무엇을 합니까?

- **A.** It flattens all referenced assets into robot.usda / 레퍼런스된 모든 에셋을 robot.usda 하나로 평탄화한다
  - [오답 · 함정: 변환 = 평탄화] 포맷 변환은 레이어 하나의 표기 방식만 바꿉니다. 아크를 풀어 합치는 것은 평탄화입니다.
- **B.** It compresses robot.usdc into a .usdz package / robot.usdc를 .usdz 패키지로 압축한다
  - [오답 · 함정: 변환 = 패키징] -o robot.usda는 텍스트 레이어로 쓰라는 뜻입니다. USDZ 패키지를 만들지 않습니다.
- **C.** It validates robot.usdc against compliance rules / robot.usdc를 준수 규칙에 맞는지 검사한다
  - [오답 · 함정: usdcat = 검사 도구] 규칙 검사는 usdchecker의 일입니다. usdcat은 레이어를 출력·변환합니다.
- **D.** It rewrites the same layer content as plain text / 같은 레이어 내용을 사람이 읽을 수 있는 텍스트로 쓴다 ✅
  - [정답] usdcat은 레이어를 다른 인코딩으로 출력합니다. 내용은 그대로이고, 텍스트로 바꿔 읽거나 diff할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. usdcat은 같은 내용을 다른 인코딩으로 씁니다.  
  
왜 그런가요?  
포맷은 같은 내용을 담는 방식만 다릅니다. usdcat으로 .usdc와 .usda 사이를 오갈 수 있고, 변환해도 오피니언과 강도는 바뀌지 않습니다.  
  
기억 팁: usdcat = 포맷 번역기.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### 7. QM-02-007 · D1 1.4 · Beginner · 기억 · doc-verified

Which pairing of a schema and its OpenUSD domain is NOT correct?

> 스키마와 OpenUSD 도메인의 짝 중 올바르지 않은 것은 무엇입니까?

- **A.** PhysicsRigidBodyAPI – UsdGeom ✅
  - [정답] 리지드 바디는 물리 도메인인 UsdPhysics에 속합니다. UsdGeom은 메시, Xform, 카메라 같은 형상을 다룹니다.
- **B.** DistantLight, DomeLight – UsdLux
  - [오답 · 함정: 돔 = 형상] DistantLight와 DomeLight는 둘 다 조명이며 UsdLux에 속합니다. 올바른 짝입니다.
- **C.** Material, Shader – UsdShade
  - [오답 · 함정: 재질 = 형상] Material과 Shader는 UsdShade의 프림입니다. 올바른 짝입니다.
- **D.** Skeleton, SkelAnimation – UsdSkel
  - [오답 · 함정: 뼈대 = 물리] Skeleton과 SkelAnimation은 스켈레톤 도메인 UsdSkel에 속합니다. 올바른 짝입니다.

<details><summary>종합 해설</summary>

정답: A. PhysicsRigidBodyAPI는 UsdGeom이 아니라 UsdPhysics입니다.  
  
왜 그런가요?  
도메인을 역할로 기억합니다. Geom은 형상·카메라, Shade는 재질, Lux는 조명, Skel은 스켈레톤, Physics는 리지드 바디·충돌체·조인트입니다.  
  
기억 팁: 이름 앞부분(Physics…)이 도메인을 알려 준다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### 8. QM-02-008 · D1 1.4 · Advanced · 분석 · doc-verified

A team says: "Our conveyor has UsdPhysics data, so it will behave the same in every simulator that opens the file." What is the best response?

> 한 팀이 "컨베이어에 UsdPhysics 데이터가 있으니, 파일을 여는 모든 시뮬레이터에서 똑같이 동작할 것"이라고 말합니다. 가장 좋은 대응은 무엇입니까?

- **A.** Agree; USD runs the physics itself, so results are identical / 동의한다. USD가 물리를 직접 실행하므로 결과가 같다
  - [오답 · 함정: USD가 시뮬레이션한다] USD는 장면을 기술할 뿐 물리를 실행하지 않습니다. 실행은 각 시뮬레이터의 몫입니다.
- **B.** Agree, as long as every simulator opens the file without errors / 모든 시뮬레이터가 오류 없이 파일을 열기만 하면 동의한다
  - [오답 · 함정: 열리면 같다] 파일이 열린다는 것은 동작이 같다는 증거가 아닙니다. 물리 속성을 무시하는 도구도 있습니다.
- **C.** USD describes the setup; each simulator's support and solver vary / USD는 설정을 기술할 뿐, 시뮬레이터마다 지원과 솔버가 다르다 ✅
  - [정답] 같은 기술을 읽어도 스키마 지원 범위와 솔버가 다르면 동작이 달라집니다. 대상 시뮬레이터마다 시험해야 합니다.
- **D.** Disagree, because physics data cannot be stored in USD at all / 반대한다. 물리 데이터는 애초에 USD에 저장할 수 없기 때문
  - [오답 · 함정: USD엔 물리가 없다] UsdPhysics로 질량, 충돌체, 조인트를 기술할 수 있습니다. 문제는 실행이 같다는 주장입니다.

<details><summary>종합 해설</summary>

정답: C. USD는 기술(description), 동작(behavior)은 각 시뮬레이터가 결정합니다.  
  
왜 그런가요?  
USD 파일에 '이 링크는 질량 2kg의 리지드 바디'라고 적는 것은 설명입니다. 그 설명을 읽어 움직임을 계산하는 것은 런타임이며, 도구마다 지원 범위와 결과가 다를 수 있습니다.  
  
기억 팁: 기술 ≠ 실행.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### 9. QM-02-009 · D1 1.5 · Beginner · 이해 · doc-verified

What does applying an API schema to a prim do?

> 프림에 API 스키마를 적용하면 무슨 일이 일어납니까?

- **A.** It replaces the prim's type with the API schema's type / 프림의 타입을 API 스키마의 타입으로 바꾼다
  - [오답 · 함정: Apply = 타입 변경] API 스키마는 타입을 바꾸지 않습니다. Cube에 적용해도 타입은 Cube입니다.
- **B.** It adds properties without changing the prim's type / 프림 타입은 그대로 두고 프로퍼티 묶음을 더한다 ✅
  - [정답] API 스키마는 기존 프림에 기능(프로퍼티 묶음)을 덧붙입니다. 타입은 그대로이고, 여러 API를 함께 적용할 수 있습니다.
- **C.** It creates a new child prim that holds the API's data / API 데이터를 담는 새 자식 프림을 만든다
  - [오답 · 함정: API = 자식 프림] API 스키마의 프로퍼티는 그 프림 자신에 붙습니다. 자식 프림이 생기지 않습니다.
- **D.** It converts the layer that holds the prim into binary / 그 프림이 있는 레이어를 바이너리로 바꾼다
  - [오답 · 함정: 스키마 = 저장 형식] 스키마는 데이터의 의미를 정할 뿐, 파일 인코딩과 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: B. API 스키마는 타입을 바꾸지 않고 프로퍼티 묶음을 더합니다.  
  
왜 그런가요?  
타입 스키마는 '무엇인가'를, API 스키마는 '어떤 기능을 더 가지는가'를 정합니다. USDA에서는 apiSchemas 메타데이터에 이름이 기록됩니다.  
  
기억 팁: 타입은 하나, API는 덧붙이기.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### 10. QM-02-010 · D1 1.5 · Intermediate · 이해 · doc-verified

Why do schemas matter when several tools exchange the same robot data?

> 여러 도구가 같은 로봇 데이터를 주고받을 때 스키마가 중요한 이유는 무엇입니까?

- **A.** They make every file smaller, so transfers finish faster / 모든 파일을 작게 만들어 전송이 빨리 끝나게 하기 때문
  - [오답 · 함정: 스키마 = 압축] 스키마는 크기를 줄이는 기능이 아닙니다. 의미를 정의하는 설계도입니다.
- **B.** They lock files so that only one tool can edit them at a time / 파일을 잠가 한 번에 한 도구만 편집하게 하기 때문
  - [오답 · 함정: 스키마 = 잠금] 스키마는 접근을 제어하지 않습니다. 동시 편집 문제는 레이어와 소유권으로 다룹니다.
- **C.** They guarantee every tool renders the robot identically / 모든 도구가 로봇을 똑같이 렌더링하도록 보장하기 때문
  - [오답 · 함정: 같은 스키마 = 같은 결과] 스키마는 의미를 맞출 뿐, 렌더러나 시뮬레이터의 결과가 같다는 보장은 아닙니다.
- **D.** They give the data an agreed meaning that every tool can read / 모든 도구가 읽을 수 있는 합의된 의미를 데이터에 준다 ✅
  - [정답] 스키마는 이름, 타입, 의미를 미리 합의한 설계도입니다. 도구들이 같은 스키마를 이해해야 데이터가 같은 뜻으로 해석됩니다.

<details><summary>종합 해설</summary>

정답: D. 스키마의 가치는 '합의된 의미'입니다.  
  
왜 그런가요?  
같은 숫자라도 스키마가 없으면 도구마다 다르게 해석할 수 있습니다. 모든 소비자가 같은 스키마를 지원해야 데이터가 같은 뜻으로 읽힙니다.  
  
기억 팁: 스키마 = 공용 사전.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도'

</details>

### 11. QM-02-011 · D1 1.6 · Beginner · 기억 · doc-verified

Which USDA line authors time samples for an attribute?

> 어트리뷰트의 타임 샘플을 작성하는 USDA 줄은 무엇입니까?

- **A.** double sss:angle.timeSamples = { 0: 0, 24: 90 } ✅
  - [정답] 어트리뷰트 이름 뒤에 .timeSamples를 붙이고 {타임코드: 값} 쌍을 적으면 타임 샘플입니다.
- **B.** double sss:angle = 90  # value at time code 24
  - [오답 · 함정: 주석에 시간을 적으면 된다] # 뒤는 주석일 뿐입니다. 이 줄은 시간과 무관한 기본값 90을 작성합니다.
- **C.** custom double sss:angle = 90 (timeCode = 24)
  - [오답 · 함정: 괄호 안에 시간을 적는다] 괄호는 메타데이터 자리입니다. time이라는 메타데이터로 샘플을 만들 수 없습니다.
- **D.** rel sss:angle.timeSamples = { 24: </Frame24> }
  - [오답 · 함정: 릴레이션십도 시간별로] rel은 릴레이션십 선언입니다. 릴레이션십은 타임 샘플을 가질 수 없고, 값이 아니라 경로를 담습니다.

<details><summary>종합 해설</summary>

정답: A. 타임 샘플은 이름.timeSamples = { 타임코드: 값 } 형식입니다.  
  
왜 그런가요?  
기본값은 double size = 0.4처럼 쓰고, 타임 샘플은 double size.timeSamples = { 0: 0.4, 24: 0.6 }처럼 씁니다. 두 가지는 서로 다른 값이며 함께 있을 수도 있습니다.  
  
기억 팁: = 값 은 기본값, .timeSamples 는 시간별 값.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 1단계 '두 가지 작성 방식'

</details>

### 12. QM-02-012 · D1 1.6 · Intermediate · 기억 · doc-verified

By default, which attribute values are linearly interpolated between time samples?

> 기본적으로 타임 샘플 사이에서 선형 보간되는 어트리뷰트 값은 무엇입니까?

- **A.** Strings and tokens, so that names change smoothly / 이름이 부드럽게 바뀌도록 string과 token
  - [오답 · 함정: 모든 값은 보간된다] string과 token은 섞을 수 없어 이전 값을 유지합니다.
- **B.** Integers and booleans, rounded to the nearest value / 가장 가까운 값으로 반올림되는 int와 bool
  - [오답 · 함정: 정수도 보간 후 반올림] int와 bool은 보간하지 않고 이전 샘플 값을 유지(held)합니다.
- **C.** Floating-point types such as double and float / double, float 같은 실수형 ✅
  - [정답] double, float 같은 실수 계열은 기본적으로 샘플 사이를 선형 보간합니다.
- **D.** Every type, because interpolation is always enabled / 보간은 항상 켜져 있으므로 모든 타입
  - [오답 · 함정: 보간은 전부 적용] 섞을 수 없는 타입은 보간 대신 이전 값을 유지합니다.

<details><summary>종합 해설</summary>

정답: C. 실수형(double, float)은 선형 보간됩니다.  
  
왜 그런가요?  
값을 섞는 것이 의미가 있는 타입만 보간합니다. int, string, token, bool은 다음 샘플 전까지 이전 값을 유지합니다.  
  
기억 팁: 실수는 섞고, 나머지는 유지.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 13. QM-02-013 · D1 1.6 · Advanced · 분석 · code-verified

A strong sublayer authors time samples {0: 1.0, 10: 3.0} for /G.w. A weaker sublayer authors only a default value of 9.0. What do w.Get(5) and w.Get(Usd.TimeCode.Default()) return?

> 강한 서브레이어는 /G.w에 타임 샘플 {0: 1.0, 10: 3.0}을, 약한 서브레이어는 기본값 9.0만 작성합니다. w.Get(5)와 w.Get(Usd.TimeCode.Default())는 각각 무엇을 돌려줍니까?

- **A.** 9.0 and 9.0, because a default value always wins over samples / 9.0과 9.0. 기본값은 항상 샘플보다 우선하기 때문
  - [오답 · 함정: 기본값이 언제나 이긴다] 숫자 시간 질의에서는 강한 레이어의 타임 샘플이 쓰입니다. 강도가 먼저입니다.
- **B.** 2.0 and 9.0; Default ignores samples and finds the default / 2.0과 9.0. Default 질의는 기본값만 본다 ✅
  - [정답] 시간 5에서는 강한 레이어의 샘플이 보간되어 2.0입니다. Default 시간 질의는 타임 샘플을 무시하므로 약한 레이어의 기본값 9.0이 나옵니다.
- **C.** 2.0 and 2.0, because the stronger layer decides both queries / 2.0과 2.0. 강한 레이어가 두 질의를 모두 정하기 때문
  - [오답 · 함정: 강한 레이어가 전부 정한다] 강한 레이어에는 기본값이 없습니다. Default 질의는 샘플을 쓰지 않습니다.
- **D.** 2.0 and None, because the strong layer has no default value / 2.0과 None. 강한 레이어에는 기본값이 없기 때문
  - [오답 · 함정: 강한 레이어에 없으면 없다] 기본값 오피니언은 약한 레이어에 있습니다. 값을 찾을 때는 모든 레이어를 봅니다.

<details><summary>종합 해설</summary>

정답: B. 시간 5는 강한 샘플 보간값 2.0, Default는 약한 레이어의 기본값 9.0입니다.  
  
왜 그런가요?  
기본값과 타임 샘플은 별개의 값입니다. Default 시간 질의는 기본값 오피니언만 보고, 숫자 시간 질의는 가장 강한 타임 샘플을 씁니다. 그래서 두 질의의 답이 다른 레이어에서 나올 수 있습니다.  
  
기억 팁: Default 질의 = 기본값만 본다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 2단계 '기본값 ≠ 0프레임 값', 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### 14. QM-02-014 · D1 1.7 · Intermediate · 이해 · doc-verified

A layer authors metersPerUnit = 1.0. What does this mean?

> 레이어에 metersPerUnit = 1.0이 작성되어 있습니다. 이것은 무슨 뜻입니까?

- **A.** Every prim in the layer is exactly one meter tall / 레이어의 모든 프림 높이가 정확히 1미터다
  - [오답 · 함정: 단위 = 크기] metersPerUnit은 단위를 선언할 뿐, 물체의 크기를 정하지 않습니다.
- **B.** The layer's values are converted into meters on load / 레이어의 값이 로드될 때 미터로 변환된다
  - [오답 · 함정: 선언 = 자동 변환] USD는 단위를 자동 변환하지 않습니다. 값의 해석 방법만 알려 줍니다.
- **C.** The stage plays back at one time code per second / 스테이지가 초당 타임코드 하나로 재생된다
  - [오답 · 함정: 단위 = 시간] 시간 비율은 timeCodesPerSecond가 정합니다. metersPerUnit은 길이 단위입니다.
- **D.** One unit in the layer's values represents one meter / 레이어 값의 1단위가 1미터를 뜻한다 ✅
  - [정답] metersPerUnit은 '값 1이 몇 미터인가'를 선언합니다. 1.0이면 미터, 0.01이면 센티미터, 0.001이면 밀리미터입니다.

<details><summary>종합 해설</summary>

정답: D. metersPerUnit = 1.0은 값 1이 1미터라는 선언입니다.  
  
왜 그런가요?  
작성하지 않으면 UsdGeom 폴백은 0.01(센티미터)입니다. 단위가 다른 데이터를 합칠 때는 USD가 바꿔 주지 않으므로 직접 맞춰야 합니다.  
  
기억 팁: metersPerUnit = 1단위가 몇 m?  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터'

</details>

### 15. QM-02-015 · D1 1.7 · Intermediate · 기억 · doc-verified

Which of these is prim metadata rather than layer metadata?

> 다음 중 레이어 메타데이터가 아니라 프림 메타데이터인 것은 무엇입니까?

- **A.** kind ✅
  - [정답] kind는 프림에 적는 메타데이터로, 모델 계층에서의 역할(component 등)을 나타냅니다.
- **B.** upAxis
  - [오답 · 함정: 축은 프림마다] upAxis는 레이어(스테이지) 전체의 위쪽 방향을 선언하는 레이어 메타데이터입니다.
- **C.** defaultPrim
  - [오답 · 함정: 프림 이름이 들어가니 프림 메타데이터] defaultPrim은 레이어가 어떤 프림을 기본으로 내놓을지 정하는 레이어 메타데이터입니다.
- **D.** timeCodesPerSecond
  - [오답 · 함정: 애니메이션 프림의 설정] timeCodesPerSecond는 레이어 전체의 시간 비율을 정하는 레이어 메타데이터입니다.

<details><summary>종합 해설</summary>

정답: A. kind는 프림 메타데이터입니다.  
  
왜 그런가요?  
레이어 메타데이터는 파일 전체에 대한 정보(defaultPrim, upAxis, metersPerUnit, timeCodesPerSecond)이고, 프림 메타데이터는 kind, active, instanceable, 배리언트 선택처럼 개별 프림에 붙습니다.  
  
기억 팁: 파일 전체 = 레이어, 물체 하나 = 프림.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 16. QM-02-016 · D2 2.1 · Beginner · 기억 · doc-verified

In OpenUSD composition, what is an arc?

> OpenUSD 컴포지션에서 아크(arc)는 무엇입니까?

- **A.** A curved geometry primitive used for paths and cables / 경로나 케이블을 그릴 때 쓰는 곡선 형상
  - [오답 · 함정: 단어 뜻 그대로] 컴포지션의 아크는 형상이 아닙니다. 곡선은 UsdGeom의 커브로 표현합니다.
- **B.** A link that brings opinions from another place into a prim / 다른 곳의 오피니언을 프림으로 가져오는 연결 ✅
  - [정답] 레퍼런스, 페이로드, 인헤릿, 배리언트 같은 아크는 다른 레이어나 프림의 오피니언을 이 프림으로 연결합니다.
- **C.** A list of every layer saved in a project folder / 프로젝트 폴더에 저장된 모든 레이어 목록
  - [오답 · 함정: 아크 = 파일 목록] 폴더의 파일 목록은 컴포지션과 관계가 없습니다. 실제로 연결된 것만 합성됩니다.
- **D.** A relationship that points from a mesh to its material / 메시에서 재질을 가리키는 릴레이션십
  - [오답 · 함정: 연결 = 아크] 재질 바인딩은 릴레이션십입니다. 오피니언을 가져오는 컴포지션 아크가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 아크는 다른 곳의 오피니언을 프림으로 가져오는 연결입니다.  
  
왜 그런가요?  
컴포지션은 레이어 스택과 아크로 흩어진 오피니언을 모아 한 장면을 만듭니다. 아크 종류에 따라 강도 순서(LIVRPS)가 정해집니다.  
  
기억 팁: 아크 = 오피니언을 끌어오는 줄.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### 17. QM-02-017 · D2 2.1 · Intermediate · 이해 · doc-verified

How do inherits and specializes differ?

> 인헤릿(inherits)과 스페셜라이즈(specializes)는 어떻게 다릅니까?

- **A.** Inherits works only across files; specializes only inside one file / 인헤릿은 파일 사이에서만, 스페셜라이즈는 한 파일 안에서만 동작한다
  - [오답 · 함정: 범위가 다르다] 두 아크 모두 클래스 역할 프림의 오피니언을 전파합니다. 차이는 범위가 아니라 강도입니다.
- **B.** Specializes copies the class prim; inherits only reads it once / 스페셜라이즈는 클래스 프림을 복사하고, 인헤릿은 한 번만 읽는다
  - [오답 · 함정: 복사와 참조의 차이] 둘 다 복사가 아니라 컴포지션 연결입니다. 클래스를 바꾸면 둘 다 반영됩니다.
- **C.** They are the same arc; specializes is just the newer name / 같은 아크이며, 스페셜라이즈는 새 이름일 뿐이다
  - [오답 · 함정: 이름만 다르다] 두 아크는 LIVRPS에서 위치가 다릅니다. I는 두 번째, S는 가장 약한 마지막입니다.
- **D.** Specializes is weakest, so almost any other opinion overrides it / 스페셜라이즈는 가장 약해서 거의 모든 오피니언이 덮어쓴다 ✅
  - [정답] 둘 다 클래스 프림의 오피니언을 전파하지만, 스페셜라이즈는 LIVRPS의 맨 끝이라 '덮어쓸 수 있는 약한 기본값'에 알맞습니다.

<details><summary>종합 해설</summary>

정답: D. 스페셜라이즈는 가장 약한 아크라 기본값 제공에 알맞습니다.  
  
왜 그런가요?  
인헤릿은 레퍼런스나 배리언트보다 강해 '한 번 고쳐 모두 반영'에 쓰고, 스페셜라이즈는 가장 약해 '어디서든 덮어쓸 수 있는 기본값'에 씁니다.  
  
기억 팁: I = 강한 전파, S = 약한 기본값.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트' · 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### 18. QM-02-018 · D2 2.2 · Beginner · 기억 · doc-verified

What does the extra E in LIVERPS stand for?

> LIVERPS에 추가된 E는 무엇을 뜻합니까?

- **A.** Edit targets, which choose the layer that receives edits / 편집을 받을 레이어를 고르는 편집 대상(edit target)
  - [오답 · 함정: E = Edit] 편집 대상은 어느 레이어에 쓸지 정하는 API 설정입니다. 컴포지션 아크가 아닙니다.
- **B.** Extents, the bounding boxes used for culling / 컬링에 쓰는 바운딩 박스인 익스텐트(extent)
  - [오답 · 함정: E = Extent] extent는 형상 어트리뷰트입니다. 강도 순서와 관계가 없습니다.
- **C.** Relocates, placed between variant sets and references / 배리언트 세트와 레퍼런스 사이에 놓인 리로케이트(relocates) ✅
  - [정답] 최신 OpenUSD는 V와 R 사이에 리로케이트(Relocates)를 넣어 LIVERPS라고도 씁니다.
- **D.** Expressions, which compute values from other attributes / 다른 어트리뷰트에서 값을 계산하는 표현식(expression)
  - [오답 · 함정: E = Expression] 값 계산 기능은 강도 순서의 아크가 아닙니다.

<details><summary>종합 해설</summary>

정답: C. E는 리로케이트(Relocates)입니다.  
  
왜 그런가요?  
LIVRPS와 LIVERPS는 같은 순서에 리로케이트를 V와 R 사이에 넣었는지의 차이입니다. 시험에서 두 표기가 모두 보일 수 있습니다.  
  
기억 팁: V 다음 E(relocatEs), 그다음 R.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 참고: LIVERPS

</details>

### 19. QM-02-019 · D2 2.2 · Intermediate · 적용 · code-verified

In one layer, /Q references robot.usda (which sets x = 1) and also inherits the class /_C (which sets x = 4). /Q has no local x. What is /Q.x?

> 한 레이어에서 /Q가 robot.usda를 레퍼런스하고(x = 1), 동시에 클래스 /_C를 인헤릿합니다(x = 4). /Q에는 로컬 x가 없습니다. /Q.x는 얼마입니까?

- **A.** 4, because inherits are stronger than references / 4. 인헤릿이 레퍼런스보다 강하기 때문 ✅
  - [정답] LIVRPS에서 I(인헤릿)는 R(레퍼런스)보다 앞에 있습니다. 로컬 값이 없으므로 인헤릿으로 온 4가 이깁니다.
- **B.** 1, because the referenced asset is the prim's real source / 1. 레퍼런스한 에셋이 프림의 진짜 원본이기 때문
  - [오답 · 함정: 원본이 우선] 강도는 '원본 여부'가 아니라 아크 종류로 정해집니다. 레퍼런스는 인헤릿보다 약합니다.
- **C.** 5, because both arcs contribute and their values are added / 5. 두 아크가 모두 기여해 값이 더해지기 때문
  - [오답 · 함정: 오피니언 합산] 오피니언은 더해지지 않습니다. 가장 강한 하나만 최종 값입니다.
- **D.** It is undefined until one of the two arcs is removed / 두 아크 중 하나를 지우기 전에는 정해지지 않는다
  - [오답 · 함정: 충돌하면 정의되지 않는다] 강도 규칙이 항상 하나를 고릅니다. 아크를 지울 필요가 없습니다.

<details><summary>종합 해설</summary>

정답: A. 인헤릿(I)이 레퍼런스(R)보다 강해 4입니다.  
  
왜 그런가요?  
문제 푸는 순서: 같은 프로퍼티의 오피니언을 모두 찾고, 각각 어떤 아크로 왔는지 표시한 뒤, LIVRPS에서 가장 앞선 것을 고릅니다.  
  
기억 팁: L > I > V > R > P > S.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-02-020 · D2 2.3 · Intermediate · 적용 · doc-verified

A referenced supplier asset puts the gripper at /Robot/Tool, but your pipeline expects /Robot/Gripper. You cannot edit the supplier file. Which feature remaps the path?

> 레퍼런스한 협력사 에셋은 그리퍼를 /Robot/Tool에 두지만, 우리 파이프라인은 /Robot/Gripper를 기대합니다. 협력사 파일은 고칠 수 없습니다. 경로를 옮겨 보이게 하는 기능은 무엇입니까?

- **A.** A variant set that holds both Tool and Gripper names / Tool과 Gripper 이름을 모두 담는 배리언트 세트
  - [오답 · 함정: 대안 = 경로 변경] 배리언트 세트는 대안 중 하나를 고를 뿐, 이미 있는 프림의 경로를 옮기지 않습니다.
- **B.** Relocates, which remaps a composed prim to a new path / 합성된 프림을 새 경로로 옮겨 보이게 하는 리로케이트 ✅
  - [정답] 리로케이트는 컴포지션으로 들어온 프림의 경로를 다른 위치로 옮겨 보이게 합니다. 원본 파일은 그대로입니다.
- **C.** A second reference that points to /Robot/Tool again / /Robot/Tool을 다시 가리키는 두 번째 레퍼런스
  - [오답 · 함정: 다시 가져오면 된다] 복사본이 하나 더 생길 뿐 원래 경로의 프림은 그대로 남습니다.
- **D.** A payload, so the Tool prim can be unloaded when needed / 필요할 때 Tool 프림을 언로드할 수 있게 하는 페이로드
  - [오답 · 함정: 언로드로 해결] 언로드는 내용을 내릴 뿐 경로를 바꾸지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 경로 재배치는 리로케이트로 합니다.  
  
왜 그런가요?  
요구사항을 키워드로 바꿉니다. '원본을 고치지 않고 들어온 프림의 경로를 바꾸고 싶다' → 리로케이트. 리로케이트는 LIVERPS의 E로 강도 순서에도 들어갑니다.  
  
기억 팁: 옮겨 보이기 = 리로케이트.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### 21. QM-02-021 · D2 2.3 · Advanced · 분석 · doc-verified

Requirements: each customer picks a paint finish for a robot model, the factory holds 400 identical racks, and a 2 GB laser scan should load only when inspected. Which design fits all three?

> 요구사항: 고객마다 로봇 모델의 도장 마감을 고르고, 공장에는 똑같은 랙이 400개 있으며, 2 GB 레이저 스캔은 점검할 때만 로드되어야 합니다. 세 가지를 모두 만족하는 설계는 무엇입니까?

- **A.** One sublayer per customer, copied racks and a reference to the scan / 고객마다 서브레이어 하나, 랙은 하나씩 복사, 스캔은 일반 레퍼런스
  - [오답 · 함정: 레이어로 다 해결] 서브레이어는 대안 선택 기능이 없고, 복사한 랙은 공유되지 않으며, 레퍼런스는 로드를 미룰 수 없습니다.
- **B.** Inherits for the finish, payloads for racks, a variant for the scan / 마감은 인헤릿, 랙은 페이로드, 스캔은 배리언트
  - [오답 · 함정: 아크 역할 뒤섞기] 인헤릿은 고르기 기능이 아니고, 페이로드는 공유가 아니며, 배리언트는 로드 제어가 아닙니다.
- **C.** A flattened file per customer with every option baked in / 모든 선택지를 구워 넣은 고객별 평탄화 파일
  - [오답 · 함정: 평탄화 = 단순화] 평탄화하면 선택지와 구조를 잃고, 랙 공유와 로드 제어도 사라집니다.
- **D.** A finish variant set, instanceable rack references, a scan payload / 마감 배리언트, instanceable 랙 레퍼런스, 스캔 페이로드 ✅
  - [정답] 대안 선택은 배리언트 세트, 같은 물체의 대량 반복은 instanceable 레퍼런스, 무거운 선택적 데이터는 페이로드로 조합합니다.

<details><summary>종합 해설</summary>

정답: D. 배리언트 세트 + instanceable 레퍼런스 + 페이로드를 조합합니다.  
  
왜 그런가요?  
요구사항마다 키워드를 찾습니다. '여러 대안 중 선택' → 배리언트, '같은 에셋 여러 위치·대량 반복' → (instanceable) 레퍼런스, '무거운 디테일을 선택적으로 로드' → 페이로드. 아크는 함께 쓸 수 있습니다.  
  
기억 팁: 고르기·반복·미루기를 각각 다른 아크로.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스', 6단계 '요구사항이 여러 개면 조합'

</details>

### 22. QM-02-022 · D2 2.4 · Intermediate · 이해 · doc-verified

Why should a payload's root prim keep simple bounding information outside the payload?

> 페이로드 루트 프림에 간단한 바운딩 정보를 페이로드 '바깥'에 두는 이유는 무엇입니까?

- **A.** So the payload loads faster once it is requested / 요청했을 때 페이로드가 더 빨리 로드되도록
  - [오답 · 함정: 바깥 정보 = 로드 가속] 바깥 정보는 로드 속도를 바꾸지 않습니다. 로드하지 않은 상태를 위한 것입니다.
- **B.** So the payload's meshes become stronger than local opinions / 페이로드의 메시가 로컬 오피니언보다 강해지도록
  - [오답 · 함정: 위치가 강도를 바꾼다] 페이로드 내용의 강도는 아크 종류로 정해집니다. 바깥에 무엇을 두든 바뀌지 않습니다.
- **C.** So tools can show and frame it while the payload is unloaded / 언로드 상태에서도 도구가 위치와 크기를 보여 줄 수 있도록 ✅
  - [정답] 이름, kind, assetInfo, 간단한 바운딩 정보를 바깥에 두면, 무거운 내용을 로드하지 않아도 무엇이 어디에 있는지 알 수 있습니다.
- **D.** Because a payload cannot contain any bounding information / 페이로드 안에는 바운딩 정보를 아예 넣을 수 없게 되어 있기 때문
  - [오답 · 함정: 안에는 못 넣는다] 페이로드 안에도 무엇이든 넣을 수 있습니다. 바깥에 두는 이유는 언로드 상태 때문입니다.

<details><summary>종합 해설</summary>

정답: C. 언로드 상태에서도 무엇이 어디 있는지 보이게 하려는 것입니다.  
  
왜 그런가요?  
설계 팁: 식별 정보와 간단한 크기 정보는 페이로드 바깥, 무거운 메시는 안에 둡니다. 그러면 LoadNone으로 연 장면에서도 구조를 살펴보고 필요한 것만 로드할 수 있습니다.  
  
기억 팁: 이름표는 밖, 무거운 짐은 안.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 5단계 '설계 팁: 식별 정보는 바깥, 무거운 메시는 안'

</details>

### 23. QM-02-023 · D2 2.4 · Advanced · 분석 · code-verified

robot.usda declares defaultPrim = "Robot", but its root prim was renamed to Robot_v2. A shot references robot.usda without a prim path. What happens?

> robot.usda의 defaultPrim은 "Robot"인데, 루트 프림 이름이 Robot_v2로 바뀌었습니다. 한 샷이 프림 경로 없이 robot.usda를 레퍼런스합니다. 어떻게 됩니까?

- **A.** It fails to resolve: an error is logged and nothing composes / 레퍼런스가 해석되지 않아 오류가 기록되고, 아무것도 합성되지 않는다 ✅
  - [정답] defaultPrim이 가리키는 /Robot이 없으므로 레퍼런스를 해석할 수 없습니다. 컴포지션 오류가 기록되고 프림은 비어 있게 됩니다.
- **B.** USD falls back to the first root prim, Robot_v2, automatically / USD가 첫 번째 루트 프림인 Robot_v2로 자동 대체한다
  - [오답 · 함정: 알아서 대체한다] USD는 다른 프림을 추측해 고르지 않습니다. 정확한 defaultPrim이나 프림 경로가 필요합니다.
- **C.** The whole robot.usda layer is added as a sublayer instead / 대신 robot.usda 레이어 전체가 서브레이어로 추가된다
  - [오답 · 함정: 실패하면 서브레이어] 레퍼런스가 실패해도 다른 아크로 바뀌지 않습니다.
- **D.** The stage refuses to open until robot.usda is fixed / robot.usda가 고쳐질 때까지 스테이지가 열리지 않는다
  - [오답 · 함정: 오류 = 열기 실패] 스테이지는 열립니다. 해당 레퍼런스만 비어 있어 놓치기 쉽습니다.

<details><summary>종합 해설</summary>

정답: A. defaultPrim이 없는 프림을 가리키면 레퍼런스가 해석되지 않습니다.  
  
왜 그런가요?  
프림 경로를 생략한 레퍼런스는 대상 레이어의 defaultPrim에 의존합니다. 루트 이름을 바꿀 때는 defaultPrim도 함께 고치고, 가이드라인 검증으로 이런 불일치를 접수 단계에서 잡습니다.  
  
기억 팁: 루트 이름을 바꾸면 defaultPrim도 같이.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 2단계 'defaultPrim이 없는 파일을 경로 없이 레퍼런스하면'

</details>

### 24. QM-02-024 · D2 2.5 · Beginner · 이해 · doc-verified

In non-destructive editing, what happens to the original asset file when you override its values?

> 비파괴 편집에서 에셋의 값을 오버라이드하면 원본 에셋 파일은 어떻게 됩니까?

- **A.** It is overwritten with your new values when you save / 저장할 때 새 값으로 덮어써진다
  - [오답 · 함정: 오버라이드 = 덮어쓰기] 비파괴 편집에서는 원본을 건드리지 않습니다. 새 값은 내 레이어에 저장됩니다.
- **B.** It is locked so that its owners can no longer edit it / 소유 팀이 더 이상 편집할 수 없도록 잠긴다
  - [오답 · 함정: 오버라이드 = 잠금] 원본 팀은 계속 편집할 수 있고, 그 변경은 내 오버라이드와 함께 합성됩니다.
- **C.** It is duplicated so that each team edits its own copy / 팀마다 자기 사본을 편집하도록 복제된다
  - [오답 · 함정: 비파괴 = 사본] 사본을 만들면 원본 업데이트를 받지 못합니다. 비파괴 편집은 사본 없이 레이어로 덧씁니다.
- **D.** It stays unchanged; your opinions live in your own layer / 그대로 남는다. 내 오피니언은 내 레이어에 있다 ✅
  - [정답] 비파괴 편집은 원본 파일을 고치지 않고, 더 강한 내 레이어에 오피니언만 작성하는 방식입니다.

<details><summary>종합 해설</summary>

정답: D. 원본은 그대로, 변경은 내 레이어에 있습니다.  
  
왜 그런가요?  
에셋 팀은 에셋 파일을, 레이아웃 팀은 레이아웃 레이어를 각자 소유합니다. 원본이 업데이트되면 내 오버라이드와 함께 자연스럽게 합성됩니다.  
  
기억 팁: 남의 파일은 읽기만, 쓰기는 내 레이어에.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란'

</details>

### 25. QM-02-025 · D2 2.5 · Intermediate · 적용 · doc-verified

The lighting layer is stronger than the layout layer in a shot. The lighting team needs a lamp moved 0.2 m, but the lamp's position is owned by layout. What is the best practice?

> 샷에서 조명 레이어가 레이아웃 레이어보다 강합니다. 조명 팀은 램프를 0.2 m 옮겨야 하는데, 램프 위치는 레이아웃 팀 소유입니다. 가장 좋은 방법은 무엇입니까?

- **A.** Edit the layout layer directly, since lighting has the stronger layer / 조명 레이어가 더 강하니 레이아웃 레이어를 직접 고친다
  - [오답 · 함정: 강하면 남의 레이어도 고쳐도 된다] 레이어 강도는 편집 권한이 아닙니다. 남의 레이어를 고치면 책임이 섞입니다.
- **B.** Ask layout to move it, or agree before overriding it in lighting / 레이아웃 팀에 요청하거나, 합의 후 조명 레이어에서 오버라이드 ✅
  - [정답] 기술적으로는 조명 레이어에서 덮어쓸 수 있지만, 소유권을 먼저 존중해야 합니다. 합의 없이 덮어쓰면 레이아웃 변경이 조용히 가려집니다.
- **C.** Override it in lighting silently, because strength settles everything / 강도가 모든 것을 정리하니 조명 레이어에서 조용히 덮어쓴다
  - [오답 · 함정: 강도 = 합의] 강도는 결과 하나를 고를 뿐입니다. 나중에 레이아웃이 위치를 바꿔도 반영되지 않아 혼란이 생깁니다.
- **D.** Copy the lamp into a new prim in lighting and hide the original / 조명 레이어에 램프를 새 프림으로 복사하고 원래 것은 숨긴다
  - [오답 · 함정: 복사본으로 우회] 같은 물체가 두 개가 되어 관리가 어려워지고, 원래 램프의 업데이트도 받지 못합니다.

<details><summary>종합 해설</summary>

정답: B. 소유권을 존중해 요청하거나, 합의한 뒤 오버라이드합니다.  
  
왜 그런가요?  
비파괴 협업의 한계: 두 팀이 같은 값을 다르게 쓰면 컴포지션은 강도로 하나를 고를 뿐 '누가 맞는지'를 정해 주지 않습니다. 소유권과 합의는 사람이 정해야 합니다.  
  
기억 팁: 강도는 결과, 소유권은 합의.  
  
다시 볼 곳: 레슨 「비파괴 협업」 4단계 '한계: 컴포지션은 의도를 모른다'

</details>

### 26. QM-02-026 · D2 2.6 · Beginner · 기억 · doc-verified

How is a variant selection written in USDA?

> USDA에서 배리언트 선택(variant selection)은 어떻게 작성합니까?

- **A.** rel gripper = </Variants/suction>
  - [오답 · 함정: 선택 = 경로 연결] 배리언트 선택은 릴레이션십이 아닙니다. 프림 메타데이터로 적습니다.
- **B.** string gripper.timeSamples = { 0: "suction" }
  - [오답 · 함정: 시간별로 바꾼다] 배리언트 선택은 메타데이터라 타임 샘플을 가질 수 없습니다.
- **C.** variants = { string gripper = "suction" } ✅
  - [정답] 배리언트 선택은 프림 메타데이터 괄호 안에 variants = { string 세트이름 = "배리언트이름" } 형식으로 적습니다.
- **D.** customData = { string gripper = "suction" }
  - [오답 · 함정: 주석으로 선택] customData는 주석일 뿐이라 배리언트 선택으로 쓰이지 않습니다.

<details><summary>종합 해설</summary>

정답: C. variants = { string 세트 = "선택" } 형식의 메타데이터입니다.  
  
왜 그런가요?  
배리언트 선택은 오피니언(메타데이터)이므로 더 강한 레이어에서 바꿀 수 있습니다. 세트 정의(variantSet)와 선택(variants)은 따로 적힙니다.  
  
기억 팁: variants = 선택, variantSet = 정의.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### 27. QM-02-027 · D2 2.6 · Intermediate · 이해 · code-verified

A 'lod' variant set selects 'high', and the 'high' variant contains a payload with the heavy mesh. The stage is opened with Usd.Stage.LoadNone. Is the heavy mesh loaded?

> 'lod' 배리언트 세트가 'high'를 선택하고 있고, 'high' 배리언트 안에는 무거운 메시를 담은 페이로드가 있습니다. 스테이지를 Usd.Stage.LoadNone으로 열었습니다. 무거운 메시가 로드됩니까?

- **A.** No; the variant applies, but its payload stays unloaded until loaded / 아니다. 배리언트는 적용되지만 페이로드는 로드 전까지 언로드다 ✅
  - [정답] 배리언트 선택과 로드 상태는 별개입니다. 선택된 배리언트의 페이로드도 LoadNone이면 stage.Load()로 불러올 때까지 로드되지 않습니다.
- **B.** Yes; selecting a variant always forces its payloads to load / 그렇다. 배리언트를 선택하면 그 페이로드는 항상 강제로 로드된다
  - [오답 · 함정: 선택 = 로드] 선택은 어떤 오피니언을 쓸지 정할 뿐, 로드 정책을 무시하지 않습니다.
- **C.** Yes, because payloads inside variants are treated as references / 그렇다. 배리언트 안의 페이로드는 레퍼런스로 취급되기 때문
  - [오답 · 함정: 위치가 아크 종류를 바꾼다] 페이로드는 어디에 있든 페이로드입니다. 로드 제어가 그대로 적용됩니다.
- **D.** No, because a variant cannot contain a payload / 아니다. 배리언트 안에는 페이로드를 넣을 수 없기 때문
  - [오답 · 함정: 배리언트엔 값만] 배리언트에는 값, 자식 프림, 레퍼런스, 페이로드 등 어떤 오피니언이든 넣을 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. 선택된 배리언트의 페이로드도 로드 정책을 따릅니다.  
  
왜 그런가요?  
배리언트는 '무엇을 쓸지', 페이로드는 '언제 로드할지'를 정합니다. 둘을 조합하면 고해상도를 고른 상태에서도 필요할 때까지 메모리를 아낄 수 있습니다.  
  
기억 팁: 선택 ≠ 로드.  
  
다시 볼 곳: 레슨 「배리언트 세트」 4단계 '배리언트 안에는 무엇이든 넣을 수 있다' · 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### 28. QM-02-028 · D2 2.7 · Intermediate · 분석 · doc-verified

attr.GetPropertyStack() for your attribute shows two specs: the first comes from the session layer, the second from your shot layer. The stage shows the session value. Why?

> 어트리뷰트의 attr.GetPropertyStack() 결과에 스펙 두 개가 나옵니다. 첫 번째는 세션 레이어, 두 번째는 내 샷 레이어에서 왔습니다. 스테이지에는 세션 값이 보입니다. 이유는 무엇입니까?

- **A.** The shot layer is corrupt, so USD skips its opinions / 샷 레이어가 손상되어 USD가 그 오피니언을 건너뛰기 때문
  - [오답 · 함정: 안 보이면 손상] 스택에 나온다는 것은 정상적으로 읽혔다는 뜻입니다. 순서상 약할 뿐입니다.
- **B.** GetPropertyStack lists the weakest spec first / GetPropertyStack이 가장 약한 스펙을 먼저 보여 주기 때문
  - [오답 · 함정: 순서를 거꾸로 읽기] GetPropertyStack은 가장 강한 것부터 나열합니다. 첫 번째가 이기는 값입니다.
- **C.** The session layer is stronger than the root layer stack / 세션 레이어가 루트 레이어 스택보다 강하기 때문 ✅
  - [정답] 세션 레이어는 루트보다 강합니다. 도구나 스크립트가 세션 레이어에 임시로 쓴 값이 내 값을 가리고 있습니다.
- **D.** Session values are always shown until the stage is saved / 스테이지를 저장하기 전까지는 항상 세션 값이 보이기 때문
  - [오답 · 함정: 저장하면 바뀐다] 저장 여부와 관계없이 강도 때문입니다. 세션 레이어는 기본적으로 저장되지도 않습니다.

<details><summary>종합 해설</summary>

정답: C. 세션 레이어가 더 강해 내 값을 가리고 있습니다.  
  
왜 그런가요?  
GetPropertyStack()은 기여하는 스펙을 강한 순으로 보여 줍니다. 세션 레이어의 임시 값을 지우거나, 의도한 레이어에 다시 작성해 해결합니다.  
  
기억 팁: 스택 첫 줄 = 이기는 값.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### 29. QM-02-029 · D2 2.7 · Advanced · 분석 · code-verified

You try to author a damage flag on /Rack_07/Shelf_3 from Python, and USD raises an error. /Rack_07 is marked instanceable. What is the cause and the fix?

> Python으로 /Rack_07/Shelf_3에 파손 표시를 작성하려는데 USD가 오류를 냅니다. /Rack_07은 instanceable로 지정되어 있습니다. 원인과 해결책은 무엇입니까?

- **A.** The attribute name is invalid; rename it without any namespace prefix / 어트리뷰트 이름이 잘못되었다. 네임스페이스 접두사 없이 이름을 다시 짓는다
  - [오답 · 함정: 이름 문제] 네임스페이스 이름은 유효합니다. 오류는 편집 위치(인스턴스 프록시) 때문입니다.
- **B.** Shelf_3 is an instance proxy; de-instance Rack_07 or use a variant / Shelf_3은 인스턴스 프록시다. Rack_07 인스턴싱 해제나 배리언트를 쓴다 ✅
  - [정답] 인스턴스 루트 아래 프림은 공유 프로토타입을 보여 주는 읽기용 프록시라 직접 편집할 수 없습니다. 그 랙만 해제하거나 다른 배리언트를 고릅니다.
- **C.** The edit target is the session layer, which is read-only / 편집 대상이 읽기 전용인 세션 레이어이기 때문
  - [오답 · 함정: 세션 레이어 = 읽기 전용] 세션 레이어도 쓸 수 있습니다. 원인은 인스턴스 프록시입니다.
- **D.** The rack's payload is unloaded; load it first and then retry the edit / 랙의 페이로드가 언로드 상태다. 로드한 뒤 다시 시도한다
  - [오답 · 함정: 로드하면 편집된다] 로드해도 인스턴스 프록시는 여전히 편집할 수 없습니다.

<details><summary>종합 해설</summary>

정답: B. 인스턴스 프록시는 편집할 수 없으므로 해제하거나 배리언트를 씁니다.  
  
왜 그런가요?  
보이지 않거나 편집이 거부될 때의 진단 목록 마지막 항목이 '경로·활성 상태·인스턴스 프록시 편집 시도'입니다. 인스턴스 루트 자체에는 위치나 배리언트 선택을 쓸 수 있지만, 그 아래 자식은 프로토타입을 공유하므로 따로 고칠 수 없습니다.  
  
기억 팁: 인스턴스 아래는 읽기 전용.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### 30. QM-02-030 · D3 3.1 · Beginner · 이해 · doc-verified

In a well-designed workstream layer, what should each team's layer contain?

> 잘 설계된 워크스트림 레이어에서 각 팀의 레이어에는 무엇이 들어가야 합니까?

- **A.** Only the opinions that the team is responsible for / 그 팀이 책임지는 오피니언만 ✅
  - [정답] 팀 레이어에는 그 팀이 맡은 경로와 프로퍼티에 대한 오피니언만 둡니다. 그래야 서로 덮어쓰지 않고 책임이 분명합니다.
- **B.** A full copy of the shot, so the team can work offline / 팀이 오프라인으로 작업할 수 있도록 샷 전체 사본
  - [오답 · 함정: 전체를 가져야 안전] 사본을 두면 다른 팀 변경을 받지 못하고, 어느 값이 맞는지 알 수 없게 됩니다.
- **C.** Every change made this week, one sublayer per change / 이번 주 변경 전부, 변경마다 서브레이어 하나씩
  - [오답 · 함정: 레이어 = 변경 이력] 변경 이력은 버전 관리의 몫입니다. 레이어를 변경마다 늘리면 구조가 무너집니다.
- **D.** Whatever values the team last saw in the viewer / 팀이 뷰어에서 마지막으로 본 값 전부
  - [오답 · 함정: 보이는 대로 저장] 합성 결과를 통째로 저장하면 남의 값까지 내 레이어에 들어와 책임이 섞입니다.

<details><summary>종합 해설</summary>

정답: A. 팀 레이어에는 그 팀이 책임지는 오피니언만 둡니다.  
  
왜 그런가요?  
워크스트림 모델링은 책임 정의 → 레이어 배치 순서로 진행합니다. 레이어 하나가 책임 하나를 나타내야 병렬 작업과 문제 추적이 쉬워집니다.  
  
기억 팁: 레이어 하나 = 책임 하나.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 2단계 '책임 정의'

</details>

### 31. QM-02-031 · D3 3.1 · Intermediate · 적용 · doc-verified

A new perception team must author sensor settings on robot prims that the physics team already writes to. What should happen first?

> 새로 합류한 인식(perception) 팀이 물리 팀이 이미 값을 쓰는 로봇 프림에 센서 설정을 작성해야 합니다. 가장 먼저 무엇을 해야 합니까?

- **A.** Let both teams write to the physics layer and sort out conflicts later / 두 팀이 물리 레이어에 함께 쓰고 충돌은 나중에 정리한다
  - [오답 · 함정: 일단 같이 쓴다] 한 레이어를 두 팀이 쓰면 누가 무엇을 바꿨는지 알기 어렵고 덮어쓰기가 생깁니다.
- **B.** Make the perception layer the strongest so its values always win / 인식 팀 값이 항상 이기도록 그 레이어를 가장 강하게 둔다
  - [오답 · 함정: 가장 강하면 해결] 순서를 정하기 전에 무엇을 책임지는지부터 정해야 합니다. 강도만으로는 충돌이 감춰질 뿐입니다.
- **C.** Copy the robot asset so the perception team has its own version / 인식 팀만의 버전을 갖도록 로봇 에셋을 복사한다
  - [오답 · 함정: 사본으로 분리] 사본은 업데이트가 끊기고 같은 로봇이 둘이 됩니다.
- **D.** Agree who owns which properties, then give perception its own layer / 프로퍼티 소유를 먼저 합의하고, 인식 팀에 전용 레이어를 준다 ✅
  - [정답] 먼저 책임(어떤 프로퍼티를 누가 쓰는지, 예: sensor:… 네임스페이스)을 정하고, 그다음 전용 레이어와 순서를 정합니다.

<details><summary>종합 해설</summary>

정답: D. 책임(프로퍼티 소유)을 먼저 정하고, 전용 레이어를 줍니다.  
  
왜 그런가요?  
레이어 구조를 그리기 전에 '누가 무엇을 쓰고, 무엇을 받고, 무엇을 내보내는지'부터 정의합니다. 같은 프림을 함께 쓸 때는 프로퍼티 네임스페이스로 영역을 나눕니다.  
  
기억 팁: 책임 → 레이어 → 순서.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 4단계 '같은 프림을 두 팀이 함께 쓸 때'

</details>

### 32. QM-02-032 · D3 3.2 · Beginner · 이해 · doc-verified

In a workflow diagram, what does a check (or gate) represent?

> 워크플로 다이어그램에서 검사(check, 또는 관문)는 무엇을 나타냅니까?

- **A.** A team member who approves vacation requests / 휴가 신청을 승인하는 팀원
  - [오답 · 함정: 승인 = 인사 업무] 다이어그램의 검사는 데이터에 대한 검증입니다. 인사 절차와 관계가 없습니다.
- **B.** A validation data must pass before going downstream / 데이터가 다음 단계로 가기 전에 통과해야 하는 검증 ✅
  - [정답] 검사는 단위·축 확인, 명명 규칙 검사처럼 데이터가 다음 소비자에게 넘어가기 전에 통과해야 하는 관문입니다.
- **C.** A composition arc between two layers in the stack / 레이어 스택 안 두 레이어 사이의 컴포지션 아크
  - [오답 · 함정: 다이어그램 = 컴포지션] 컴포지션 관계는 별도 다이어그램으로 그립니다. 검사는 데이터 흐름의 요소입니다.
- **D.** A backup copy of the data stored at each step / 단계마다 저장해 두는 데이터 백업 사본
  - [오답 · 함정: 검사 = 백업] 백업은 보관 수단입니다. 검사는 데이터가 기준에 맞는지 확인하는 단계입니다.

<details><summary>종합 해설</summary>

정답: B. 검사는 다음 단계로 넘어가기 전에 통과해야 하는 검증입니다.  
  
왜 그런가요?  
좋은 다이어그램은 생산자, 산출물, 소비자, 검사를 보여 줍니다. 어디서 무엇을 검사하는지 보이면, 문제가 생겼을 때 어디서 놓쳤는지 찾기 쉽습니다.  
  
기억 팁: 검사 = 다음 단계로 가는 문.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### 33. QM-02-033 · D3 3.3 · Intermediate · 이해 · doc-verified

A shot places GripperTwoFinger version v1.4.0 at /Cell/Robot_03/Gripper. Which part tells you the placement?

> 한 샷이 GripperTwoFinger v1.4.0을 /Cell/Robot_03/Gripper에 배치했습니다. 이 중 '씬 배치(placement)'를 알려 주는 것은 무엇입니까?

- **A.** GripperTwoFinger
  - [오답 · 함정: 이름 = 위치] GripperTwoFinger는 '이것이 무엇인가'를 나타내는 에셋 정체성입니다.
- **B.** v1.4.0
  - [오답 · 함정: 버전 = 위치] v1.4.0은 어떤 버전인지 나타내는 릴리스 식별자입니다. assetInfo나 버전 관리 시스템에 기록합니다.
- **C.** /Cell/Robot_03/Gripper ✅
  - [정답] 프림 경로는 장면 어디에 놓였는지, 즉 씬 배치를 나타냅니다. 같은 에셋을 다른 곳에 두면 이 경로만 달라집니다.
- **D.** The file extension of the gripper layer / 그리퍼 레이어 파일의 확장자(.usd 등)
  - [오답 · 함정: 파일 정보 = 배치] 확장자는 인코딩 정보일 뿐, 장면 안의 위치와 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: C. 씬 배치는 프림 경로(/Cell/Robot_03/Gripper)입니다.  
  
왜 그런가요?  
세 가지 이름을 구분합니다. 에셋 정체성(무엇인가: GripperTwoFinger), 씬 배치(어디 있는가: 프림 경로), 릴리스 식별자(어떤 버전인가: v1.4.0). 섞어 쓰면 이름을 바꿀 때마다 경로가 깨집니다.  
  
기억 팁: 무엇·어디·어떤 버전, 세 이름은 따로.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기'

</details>

### 34. QM-02-034 · D3 3.4 · Beginner · 기억 · doc-verified

What should a version manifest for a delivered scene list?

> 납품 장면의 버전 매니페스트(manifest)에는 무엇이 들어가야 합니까?

- **A.** Exact versions of all assets and dependencies, incl. textures / 텍스처를 포함한 모든 에셋과 의존성의 정확한 버전 ✅
  - [정답] 매니페스트는 결과물을 만든 모든 레이어, 에셋, 텍스처의 정확한 버전 목록입니다. 이것이 있어야 나중에 같은 장면을 재현할 수 있습니다.
- **B.** Only the root layer's file name and its save date / 루트 레이어 파일 이름과 저장 날짜만
  - [오답 · 함정: 루트만 알면 된다] 루트가 연결한 레이어와 텍스처가 바뀌면 장면도 바뀝니다. 의존성 전체가 필요합니다.
- **C.** The names of the people who worked on the scene / 장면 작업에 참여한 사람들의 이름
  - [오답 · 함정: 사람 = 버전] 참여자 정보는 재현에 필요한 버전 정보를 대신하지 못합니다.
- **D.** The latest/ folder paths, so updates arrive automatically / 업데이트가 자동으로 오도록 latest/ 폴더 경로
  - [오답 · 함정: 최신 경로 = 기록] 유동 경로는 시간이 지나면 내용이 바뀌어 재현할 수 없습니다.

<details><summary>종합 해설</summary>

정답: A. 모든 에셋과 의존성(텍스처 포함)의 정확한 버전을 적습니다.  
  
왜 그런가요?  
레이어 스택 구조만 저장해서는 재현되지 않습니다. 리뷰나 납품 시점에 정확한 버전 목록을 남기고, UsdUtils.ComputeAllDependencies 같은 도구로 빠짐없이 모읍니다.  
  
기억 팁: 매니페스트 = 그날의 정확한 재료 목록.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다'

</details>

### 35. QM-02-035 · D3 3.4 · Intermediate · 적용 · doc-verified

During active modeling, artists want the newest robot every day; for the weekly customer review, the scene must be reproducible. What is the sensible policy?

> 모델링이 한창일 때 작업자들은 매일 최신 로봇을 쓰고 싶어 하고, 주간 고객 리뷰용 장면은 재현 가능해야 합니다. 합리적인 정책은 무엇입니까?

- **A.** Use pinned versions everywhere, even for daily work in progress / 매일 하는 작업까지 모든 곳에 고정 버전을 쓴다
  - [오답 · 함정: 항상 고정이 안전] 작업 중에는 매번 버전을 올리는 부담이 커집니다. 편의와 재현을 목적에 따라 나눕니다.
- **B.** Float to latest during work; pin exact versions for the review / 작업 중엔 latest를 따르고, 리뷰 장면은 정확한 버전으로 고정 ✅
  - [정답] 편의가 필요한 작업에는 유동 경로를, 재현이 필요한 리뷰·납품에는 정확한 버전 고정과 매니페스트를 씁니다.
- **C.** Use latest everywhere and take screenshots as review records / 모든 곳에 latest를 쓰고 스크린샷을 리뷰 기록으로 남긴다
  - [오답 · 함정: 이미지 = 재현] 스크린샷으로는 장면을 다시 열어 확인할 수 없습니다. 어떤 버전이었는지도 남지 않습니다.
- **D.** Copy all files into the review folder and rename them _final / 모든 파일을 리뷰 폴더에 복사하고 이름에 _final을 붙인다
  - [오답 · 함정: 이름 붙이기 = 버전 관리] 이름은 정확한 버전을 보장하지 않습니다. 사본 관리 부담만 늘어납니다.

<details><summary>종합 해설</summary>

정답: B. 작업은 유동 경로, 리뷰는 고정 버전으로 나눕니다.  
  
왜 그런가요?  
버전 관리에는 편의와 재현이라는 두 목적이 있습니다. 둘 중 하나만 고르지 않고, 시점에 따라 알맞은 방식을 씁니다.  
  
기억 팁: 작업 = 편의(latest), 리뷰 = 재현(pin).  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 1단계 '편의: 유동(floating) 경로', 2단계 '재현: 고정(pinned) 경로'

</details>

### 36. QM-02-036 · D3 3.5 · Intermediate · 이해 · doc-verified

Your team needs to store a new kind of robot data in USD. In what order should you consider extension options?

> 팀이 새로운 종류의 로봇 데이터를 USD에 저장해야 합니다. 확장 방법을 어떤 순서로 검토해야 합니까?

- **A.** Custom schema first, then custom property, then existing schemas / 커스텀 스키마 → 커스텀 프로퍼티 → 기존 스키마 순
  - [오답 · 함정: 가장 강력한 것부터] 스키마는 유지 부담이 큽니다. 이미 있는 표준부터 찾는 것이 호환성에 가장 좋습니다.
- **B.** Custom property first, because it never needs documentation / 문서화가 필요 없으니 커스텀 프로퍼티부터
  - [오답 · 함정: 커스텀 프로퍼티는 공짜] 커스텀 프로퍼티도 네임스페이스와 문서화가 필요합니다. 그리고 기존 스키마 확인이 먼저입니다.
- **C.** Existing schema, then custom property, then custom schema / 기존 스키마 → 커스텀 프로퍼티 → 커스텀 스키마 순 ✅
  - [정답] 먼저 UsdPhysics, UsdGeom 등에 이미 있는지 찾고, 한 도구만 쓰면 커스텀 프로퍼티, 여러 소비자가 공유하면 커스텀 스키마를 검토합니다.
- **D.** Any order works, since all three give the same compatibility / 세 방법의 호환성이 같으므로 순서는 상관없다
  - [오답 · 함정: 다 똑같다] 표준 스키마가 호환성이 가장 좋고, 커스텀 방식일수록 소비자가 직접 지원해야 합니다.

<details><summary>종합 해설</summary>

정답: C. 기존 스키마 → 커스텀 프로퍼티 → 커스텀 스키마 순입니다.  
  
왜 그런가요?  
표준을 쓰면 다른 도구와의 호환이 가장 좋습니다. 커스텀 프로퍼티는 빠르고 가볍지만 타입·기본값이 강제되지 않고, 커스텀 스키마는 의미를 정의하지만 배포·버전 관리 책임이 따릅니다.  
  
기억 팁: 있는지 → 혼자 쓰는지 → 함께 쓰는지.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 1단계 '기존 스키마부터 확인', 2단계 '커스텀 프로퍼티: 빠르고 가볍다', 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### 37. QM-02-037 · D3 3.6 · Intermediate · 이해 · doc-verified

Why should a handoff list every dependency explicitly instead of only the root file?

> 핸드오프에서 루트 파일만이 아니라 모든 의존성을 명시해야 하는 이유는 무엇입니까?

- **A.** Because USD cannot open a root file without such a list / 그런 목록이 없으면 USD가 루트 파일을 열 수 없기 때문
  - [오답 · 함정: 목록이 있어야 열린다] USD는 목록 없이도 파일을 엽니다. 목록은 받는 쪽의 확인을 위한 것입니다.
- **B.** Because listing every file makes the delivery package smaller / 파일을 나열하면 전달물 크기가 작아지기 때문
  - [오답 · 함정: 목록 = 압축] 목록을 적는다고 크기가 줄지 않습니다. 목록은 확인을 위한 정보입니다.
- **C.** Because only listed files can be referenced later / 나열된 파일만 나중에 레퍼런스할 수 있기 때문
  - [오답 · 함정: 목록 = 권한] 레퍼런스 가능 여부는 목록과 관계가 없습니다. 경로가 해석되면 레퍼런스됩니다.
- **D.** So the receiver can confirm every file and version is present / 받는 쪽이 모든 파일과 버전이 갖춰졌는지 확인할 수 있도록 ✅
  - [정답] 레이어, 텍스처, 버전, 단위·축 가정까지 명시하면, 받는 팀이 빠진 파일이나 다른 버전을 바로 찾을 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 받는 쪽이 모든 파일과 버전을 확인할 수 있게 하려는 것입니다.  
  
왜 그런가요?  
의존성에는 레이어 의존성(서브레이어·레퍼런스·페이로드), 에셋 의존성(텍스처·셰이더), 버전, 애플리케이션 가정이 포함됩니다. 하나라도 빠지면 받는 쪽에서 장면이 다르게 보입니다.  
  
기억 팁: 루트만 넘기면 반쪽 핸드오프.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 38. QM-02-038 · D3 3.6 · Advanced · 분석 · doc-verified

A shot was handed to a render farm with its layers but without a dependency list. The farm's images show missing-texture colors on the robots. What is the root cause and the fix?

> 샷을 레이어만 넣어 렌더 팜에 넘겼고 의존성 목록은 없었습니다. 렌더 팜 이미지의 로봇에 텍스처 누락 색이 보입니다. 근본 원인과 해결책은 무엇입니까?

- **A.** Textures were never delivered; list and send every dependency / 텍스처가 전달되지 않았다. 의존성을 모두 나열해 함께 보낸다 ✅
  - [정답] 레이어만 넘기면 텍스처 같은 에셋 의존성이 빠질 수 있습니다. ComputeAllDependencies 등으로 빠짐없이 모아 목록과 함께 넘깁니다.
- **B.** The farm's renderer is broken and must be replaced / 렌더 팜의 렌더러가 고장 나 교체해야 한다
  - [오답 · 함정: 결과가 이상하면 도구 탓] 누락 색은 파일을 찾지 못했다는 신호입니다. 근거 없이 렌더러를 의심한 것입니다.
- **C.** The layers were in .usdc; resend them as .usda / 레이어가 .usdc였으니 .usda로 다시 보낸다
  - [오답 · 함정: 포맷 탓] 인코딩은 텍스처를 찾는 일과 관계가 없습니다. 텍스처 파일이 함께 가야 합니다.
- **D.** Textures cannot be used with USD at all; bake colors into meshes / USD에서는 텍스처를 아예 쓸 수 없으니 색을 메시에 구워 넣는다
  - [오답 · 함정: USD는 텍스처 미지원] USD는 텍스처를 에셋 경로로 참조합니다. 파일이 함께 가지 않은 것이 문제입니다.

<details><summary>종합 해설</summary>

정답: A. 텍스처 의존성이 빠졌으므로 모두 모아 함께 넘깁니다.  
  
왜 그런가요?  
핸드오프의 흔한 실패는 '레이어는 갔는데 텍스처는 안 간' 경우입니다. 의존성 목록을 만들고, 받는 환경에서 경로가 해석되는지 확인합니다.  
  
기억 팁: 레이어 + 텍스처 + 버전을 한 묶음으로.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 39. QM-02-039 · D3 3.7 · Intermediate · 적용 · doc-verified

usdchecker reports that a newly delivered asset has no defaultPrim. What is the right response?

> usdchecker가 새로 납품된 에셋에 defaultPrim이 없다고 보고합니다. 올바른 대응은 무엇입니까?

- **A.** Ignore it, since the asset opens fine in the viewer / 뷰어에서 잘 열리니 무시한다
  - [오답 · 함정: 열리면 괜찮다] 경로 없는 레퍼런스가 해석되지 않는 문제는 뷰어에서 열어 봐서는 드러나지 않습니다.
- **B.** Reject it and have it fixed at the source, then re-check / 반려해 원본에서 고치게 한 뒤 다시 검사한다 ✅
  - [정답] 계약 위반은 접수 단계에서 걸러 원본에서 고치는 것이 원칙입니다. 그래야 같은 문제가 다음 납품에서 반복되지 않습니다.
- **C.** Patch it quietly in every shot that uses the asset / 그 에셋을 쓰는 모든 샷에서 조용히 땜질한다
  - [오답 · 함정: 아래에서 고치면 된다] 샷마다 고치면 작업이 반복되고, 원본은 계속 규칙을 어긴 채 남습니다.
- **D.** Remove the defaultPrim rule from the guideline / 가이드라인에서 defaultPrim 규칙을 뺀다
  - [오답 · 함정: 규칙을 없애면 해결] 규칙을 없애면 경로 없는 레퍼런스가 실패하는 근본 문제가 그대로 남습니다.

<details><summary>종합 해설</summary>

정답: B. 접수에서 반려하고 원본에서 고친 뒤 다시 검사합니다.  
  
왜 그런가요?  
가이드라인은 계약이고, 검증은 계약을 지키게 하는 장치입니다. 실패한 납품을 받아들이거나 아래에서 몰래 고치면 계약이 의미를 잃습니다.  
  
기억 팁: 문제는 들어온 문에서, 원본에서 고친다.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 5단계 '계약을 지키지 않은 납품이 들어오면'

</details>

### 40. QM-02-040 · D3 3.7 · Advanced · 분석 · doc-verified

Your guideline requires Z-up and meters. A supplier delivers an asset that correctly declares upAxis = "Y" and metersPerUnit = 1.0. What should happen at intake?

> 가이드라인은 Z-up·미터를 요구합니다. 협력사가 upAxis = "Y", metersPerUnit = 1.0을 정확히 선언한 에셋을 납품했습니다. 접수 단계에서 어떻게 해야 합니까?

- **A.** Accept it, because the metadata is declared correctly / 메타데이터를 정확히 선언했으니 받아들인다
  - [오답 · 함정: 선언만 맞으면 된다] 선언이 정확해도 계약(Z-up)과 다릅니다. USD는 축을 자동 변환하지 않습니다.
- **B.** Accept it, because USD converts Y-up to Z-up on reference / USD가 레퍼런스할 때 Y-up을 Z-up으로 바꿔 주므로 받아들인다
  - [오답 · 함정: 자동 변환] 레퍼런스는 오피니언을 가져올 뿐 축 변환을 하지 않습니다. 에셋이 누워 보이게 됩니다.
- **C.** Fail it: require Z-up, or apply the documented conversion step / 검증 실패. Z-up으로 다시 받거나 문서화된 변환을 거친다 ✅
  - [정답] 단위는 맞지만 축이 계약과 다릅니다. 정확한 선언 덕분에 문제를 알 수 있으니, 계약대로 다시 받거나 정해진 변환을 적용합니다.
- **D.** Edit the upAxis value to "Z" in the supplier file and use it / 협력사 파일의 upAxis 값을 "Z"로 바꿔 쓴다
  - [오답 · 함정: 선언만 바꾸면 된다] 값만 바꾸면 데이터는 여전히 Y-up 기준이라 잘못 해석됩니다. 실제 변환이 필요합니다.

<details><summary>종합 해설</summary>

정답: C. 선언이 정확해도 계약과 다르면 실패로 처리하고 정해진 절차를 거칩니다.  
  
왜 그런가요?  
upAxis와 metersPerUnit은 데이터를 어떻게 해석할지 알려 주는 선언입니다. 선언이 있으면 문제를 찾기 쉬울 뿐, 변환은 따로 해야 합니다.  
  
기억 팁: 정확한 선언 ≠ 계약 준수.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 5단계 '계약을 지키지 않은 납품이 들어오면'

</details>

### 41. QM-02-041 · D3 3.8 · Beginner · 기억 · doc-verified

Which measured bottleneck is scenegraph instancing designed to address?

> 씬그래프 인스턴싱은 어떤 측정된 병목을 해결하도록 만들어졌습니까?

- **A.** Approvals that wait for days in a review queue / 리뷰 대기열에서 며칠씩 기다리는 승인
  - [오답 · 함정: 기술로 절차를 해결] 승인 지연은 프로세스 문제입니다. 인스턴싱과 관계가 없습니다.
- **B.** Teams that overwrite each other's work in one file / 한 파일에서 서로의 작업을 덮어쓰는 팀들
  - [오답 · 함정: 인스턴싱 = 협업 도구] 덮어쓰기는 소유권 정의와 레이어 분리로 해결합니다.
- **C.** Slow parsing of a single huge text layer / 거대한 텍스트 레이어 하나의 느린 해석
  - [오답 · 함정: 모든 성능 문제에 인스턴싱] 큰 텍스트 해석이 병목이면 바이너리(.usdc) 저장이 맞는 처방입니다.
- **D.** Memory used by thousands of repeated identical objects / 같은 물체 수천 개가 반복되며 쓰는 메모리 ✅
  - [정답] 인스턴싱은 같은 구조를 하나의 프로토타입으로 공유해, 반복되는 물체가 차지하는 메모리와 씬 그래프 크기를 줄입니다.

<details><summary>종합 해설</summary>

정답: D. 인스턴싱은 반복되는 같은 물체의 메모리 병목을 겨냥합니다.  
  
왜 그런가요?  
병목과 처방을 짝지어 기억합니다. 여는 시간·메모리(필요 없는 부분) → 페이로드, 반복 물체 → 인스턴싱, 덮어쓰기 → 소유권과 레이어, 승인 지연 → 프로세스 정비.  
  
기억 팁: 반복 = 인스턴싱.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### 42. QM-02-042 · D3 3.8 · Intermediate · 분석 · doc-verified

After converting a scene's layers to .usdc, open time on a small test scene dropped by only 10%, though 60% was expected. What should you do next?

> 장면 레이어를 .usdc로 바꾼 뒤, 작은 테스트 장면에서 여는 시간이 60% 줄 것으로 기대했지만 10%만 줄었습니다. 다음에 무엇을 해야 합니까?

- **A.** Measure on a representative scene and find the remaining bottleneck / 대표성 있는 장면에서 다시 측정하고 남은 병목을 찾는다 ✅
  - [정답] 작은 장면은 실제 병목을 보여 주지 못할 수 있습니다. 실제 규모와 비슷한 장면에서 측정하고, 시간이 어디에 쓰이는지 다시 확인합니다.
- **B.** Declare the change a failure and convert everything back to .usda / 변경이 실패했다고 보고 모두 .usda로 되돌린다
  - [오답 · 함정: 기대와 다르면 실패] 측정 범위가 대표성이 없을 수 있습니다. 판단 전에 올바른 조건에서 다시 재야 합니다.
- **C.** Report the expected 60% to stakeholders, since that was the plan / 계획했던 60%를 그대로 이해관계자에게 보고한다
  - [오답 · 함정: 계획 수치로 보고] 측정하지 않은 수치를 보고하면 신뢰를 잃습니다. 측정값을 정직하게 보고합니다.
- **D.** Add payloads and instancing everywhere without measuring first / 먼저 측정하지 않고 모든 곳에 페이로드와 인스턴싱을 더한다
  - [오답 · 함정: 기능을 더 얹는다] 병목을 모르는 채 기능을 더하면 효과를 알 수 없고 구조만 복잡해집니다.

<details><summary>종합 해설</summary>

정답: A. 대표성 있는 장면에서 다시 측정하고 남은 병목을 찾습니다.  
  
왜 그런가요?  
변경 후에는 실제 규모와 비슷한 장면에서 효과를 확인합니다. 작은 테스트 장면의 결과는 실제 장면과 다를 수 있습니다.  
  
기억 팁: 작은 장면의 숫자는 참고용.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 6단계 '대표 씬에서 다시 측정'

</details>

### 43. QM-02-043 · D4 4.1 · Advanced · 분석 · doc-verified

An executive asks: "Once we adopt OpenUSD, will all our data conversion work disappear?" What is the most credible answer?

> 임원이 "OpenUSD를 도입하면 데이터 변환 작업이 전부 사라지나요?"라고 묻습니다. 가장 신뢰할 수 있는 답은 무엇입니까?

- **A.** Yes; every tool reads USD natively, so conversion ends at once / 그렇다. 모든 도구가 USD를 바로 읽으므로 변환이 즉시 끝난다
  - [오답 · 함정: 표준 = 변환 끝] 도구마다 지원 범위가 다릅니다. 변환기와 통합 작업은 남습니다.
- **B.** No; OpenUSD only helps with rendering, not with data exchange / 아니다. OpenUSD는 렌더링에만 도움이 되고 데이터 교환과는 무관하다
  - [오답 · 함정: 너무 낮춰 말하기] OpenUSD는 데이터 교환과 협업에 실제 이점이 있습니다. 과장도 축소도 신뢰를 떨어뜨립니다.
- **C.** Some work shrinks; list remaining converters, tool gaps and training / 일부는 줄지만, 남는 변환기·도구 지원 공백·교육 과제를 함께 제시한다 ✅
  - [정답] 기대 효과와 함께 전제(도구 지원, 교육)와 남은 통합 작업(변환기 등)을 솔직하게 적어야 신뢰받습니다.
- **D.** Yes, provided that the company joins AOUSD as a member / 그렇다. 회사가 AOUSD 회원으로 가입하기만 하면
  - [오답 · 함정: 회원 = 해결] 회원 가입은 표준화 참여일 뿐, 우리 파이프라인의 변환 작업을 없애지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 줄어드는 부분과 남는 통합 작업을 함께 말해야 합니다.  
  
왜 그런가요?  
이해관계자 가치 문장에는 기대 결과와 함께 전제와 남은 통합 작업을 적습니다. 효과는 증명된 사실이 아니라 파일럿으로 검증할 가설입니다.  
  
기억 팁: 효과 + 전제 + 남은 일.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 4단계 '전제와 남은 작업도 함께'

</details>

### 44. QM-02-044 · D4 4.2 · Beginner · 기억 · doc-verified

How are Hydra and Storm related?

> Hydra와 Storm의 관계는 무엇입니까?

- **A.** They are two names for the same real-time renderer / 같은 실시간 렌더러의 두 가지 이름이다
  - [오답 · 함정: 같은 것] Hydra는 구조(프레임워크), Storm은 그 위에서 동작하는 렌더러 하나입니다.
- **B.** Storm is the framework; Hydra is one renderer that plugs into it / Storm이 프레임워크이고, Hydra는 거기에 꽂히는 렌더러 하나다
  - [오답 · 함정: 역할을 반대로] 반대입니다. 프레임워크가 Hydra이고, Storm이 렌더 델리게이트입니다.
- **C.** Storm is the scene delegate that reads USD for Hydra / Storm은 Hydra를 위해 USD를 읽는 씬 델리게이트다
  - [오답 · 함정: Storm = 장면 쪽] USD를 읽는 씬 델리게이트는 UsdImaging입니다. Storm은 렌더러 쪽입니다.
- **D.** Hydra is the framework; Storm is a render delegate in OpenUSD / Hydra는 프레임워크, Storm은 OpenUSD에 든 렌더 델리게이트 ✅
  - [정답] Hydra는 장면과 렌더러를 잇는 구조이고, Storm(HdStorm)은 OpenUSD에 포함된 실시간 렌더 델리게이트로 usdview가 사용합니다.

<details><summary>종합 해설</summary>

정답: D. Hydra = 프레임워크, Storm = 렌더 델리게이트입니다.  
  
왜 그런가요?  
OpenUSD에는 Storm 외에도 구현 예제인 HdEmbree 등이 있고, 여러 렌더러가 자체 Hydra 렌더 델리게이트를 제공합니다.  
  
기억 팁: Hydra는 길, Storm은 그 길을 달리는 차 한 대.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 3단계 '데이터가 흐르는 방향'

</details>

### 45. QM-02-045 · D4 4.2 · Intermediate · 이해 · doc-verified

In Hydra, what is the role of the render index?

> Hydra에서 렌더 인덱스(render index)의 역할은 무엇입니까?

- **A.** It converts USD files from text to binary before rendering / 렌더링 전에 USD 파일을 텍스트에서 바이너리로 바꾼다
  - [오답 · 함정: 인덱스 = 파일 변환] 포맷 변환은 Hydra의 일이 아닙니다.
- **B.** It tracks what changed and manages the objects to be drawn / 무엇이 바뀌었는지 추적하고 그릴 대상을 관리한다 ✅
  - [정답] 렌더 인덱스는 씬 델리게이트와 렌더 델리게이트 사이에서 그릴 대상과 변경 사항을 관리하는 목록입니다.
- **C.** It decides which layer's opinion wins for each attribute / 어트리뷰트마다 어느 레이어의 오피니언이 이길지 정한다
  - [오답 · 함정: 인덱스 = 강도 계산] 강도 계산은 USD 컴포지션의 일입니다. Hydra는 합성된 결과를 받습니다.
- **D.** It produces the final image pixels for the screen / 화면에 보일 최종 이미지 픽셀을 만든다
  - [오답 · 함정: 인덱스 = 렌더러] 픽셀을 만드는 것은 렌더 델리게이트입니다. 렌더 인덱스는 그 앞에서 대상을 관리합니다.

<details><summary>종합 해설</summary>

정답: B. 렌더 인덱스는 변경을 추적하고 그릴 대상을 관리합니다.  
  
왜 그런가요?  
Hydra의 세 부분은 씬 델리게이트(장면 정보 전달), 렌더 인덱스(변경 추적·대상 관리), 렌더 델리게이트(이미지 생성)입니다.  
  
기억 팁: 렌더 인덱스 = 인쇄 대기열.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### 46. QM-02-046 · D4 4.3 · Intermediate · 적용 · doc-verified

Your team reviews in Storm, and the customer reviews in a path tracer. Final sign-off keeps getting disputed because images differ. What should you agree on?

> 우리 팀은 Storm으로, 고객은 패스 트레이서로 리뷰합니다. 이미지가 달라 최종 승인 때마다 논쟁이 생깁니다. 무엇을 합의해야 합니까?

- **A.** One reference renderer and settings for sign-off, documented / 승인용 기준 렌더러 하나와 설정을 정하고 문서화한다 ✅
  - [정답] Hydra 호환이라도 렌더러마다 결과가 다릅니다. 승인에 쓸 기준 렌더러와 설정을 정하고 함께 공유합니다.
- **B.** Nothing; Hydra guarantees both renderers produce the same image / 합의할 필요 없다. Hydra가 두 렌더러의 같은 이미지를 보장한다
  - [오답 · 함정: 아키텍처 호환 = 같은 이미지] Hydra는 같은 데이터를 넘길 뿐, 렌더러의 해석까지 같게 만들지 않습니다.
- **C.** Each side keeps its own renderer and signs off separately / 각자 자기 렌더러를 쓰고 따로따로 승인한다
  - [오답 · 함정: 각자 승인] 기준이 둘이면 논쟁이 계속됩니다. 비교 가능한 하나의 기준이 필요합니다.
- **D.** Convert the scene into two copies tuned for each renderer / 렌더러마다 맞춘 장면 사본 두 개로 바꾼다
  - [오답 · 함정: 사본으로 맞추기] 사본은 내용이 어긋나기 쉽고, 어느 쪽이 승인된 것인지 더 헷갈립니다.

<details><summary>종합 해설</summary>

정답: A. 승인용 기준 렌더러와 설정을 합의해 문서화합니다.  
  
왜 그런가요?  
비교 가능한 리뷰를 하려면 렌더 델리게이트와 버전, 렌더러 설정, 색 관리, 카메라, 조명, 장면 상태를 맞춰야 합니다. 이를 리뷰 레이어와 문서로 공유합니다.  
  
기억 팁: 승인 기준은 하나로.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기'

</details>

### 47. QM-02-047 · D4 4.4 · Beginner · 기억 · doc-verified

When checking tool compatibility, which data directions should you test?

> 도구 호환성을 확인할 때 어떤 데이터 방향을 시험해야 합니까?

- **A.** Only import, because export is the vendor's responsibility / 내보내기는 공급사 책임이니 가져오기만
  - [오답 · 함정: 한 방향이면 충분] 데이터가 다시 다음 단계로 가야 한다면 내보내기도 우리 파이프라인의 문제입니다.
- **B.** Only whether the file opens without warnings / 파일이 경고 없이 열리는지만
  - [오답 · 함정: 열리면 호환] 경고 없이 열려도 내보낼 때 데이터를 잃을 수 있습니다.
- **C.** Import, export and a round trip of import then export / 가져오기, 내보내기, 왕복 ✅
  - [정답] 방향마다 남는 데이터가 다릅니다. 가져오기, 내보내기, 왕복 각각에서 필요한 데이터가 남는지 확인합니다.
- **D.** Only export, because import is handled by USD itself / 가져오기는 USD가 처리하니 내보내기만
  - [오답 · 함정: 가져오기는 자동] 도구마다 가져올 때 이해하는 범위가 다릅니다. 가져오기도 시험해야 합니다.

<details><summary>종합 해설</summary>

정답: C. 가져오기, 내보내기, 왕복을 모두 시험합니다.  
  
왜 그런가요?  
'USD 지원'은 방향별·기능별로 확인합니다. 수용 기준에는 데이터 방향, 컴포지션 보존, 지오메트리, 재질, 애니메이션, 물리, 커스텀 데이터, 버전이 들어갑니다.  
  
기억 팁: 들어가고, 나오고, 돌아오고.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향'

</details>

### 48. QM-02-048 · D4 4.4 · Intermediate · 이해 · doc-verified

Where should a tool's acceptance criteria come from?

> 도구의 수용 기준은 어디에서 나와야 합니까?

- **A.** From the vendor's marketing list of supported features / 공급사 마케팅 자료의 지원 기능 목록
  - [오답 · 함정: 공급사 목록 = 기준] 공급사 목록은 참고일 뿐, 우리에게 필요한 기능을 기준으로 시험해야 합니다.
- **B.** From the newest USD release notes, covering every feature / 모든 기능을 다루는 최신 USD 릴리스 노트
  - [오답 · 함정: 전부 시험해야 한다] 모든 기능을 시험할 필요는 없습니다. 우리가 쓰는 기능이 기준입니다.
- **C.** From whichever features are easiest to test in one afternoon / 한나절에 시험하기 가장 쉬운 기능들
  - [오답 · 함정: 쉬운 것부터] 쉬운 항목만 보면 정작 중요한 데이터 손실을 놓칩니다.
- **D.** From the data and features our downstream pipeline depends on / 하위 파이프라인이 의존하는 데이터와 기능 ✅
  - [정답] 수용 기준은 우리 파이프라인에 무엇이 중요한지에서 나옵니다. 배리언트, 커스텀 데이터처럼 하위 단계가 기대는 것을 시험합니다.

<details><summary>종합 해설</summary>

정답: D. 수용 기준은 우리 파이프라인이 의존하는 것에서 나옵니다.  
  
왜 그런가요?  
같은 도구라도 쓰는 목적이 다르면 기준도 다릅니다. 보기만 하는 소비자와 다시 편집하는 소비자의 기준은 다릅니다.  
  
기억 팁: 우리 필요 = 우리 기준.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 6단계 '열린다 ≠ 호환된다'

</details>

### 49. QM-02-049 · D4 4.5 · Intermediate · 기억 · doc-verified

Which approach lets USD read a foreign file format directly, as if it were a USD layer?

> 다른 파일 포맷을 마치 USD 레이어처럼 USD가 바로 읽게 해 주는 방식은 무엇입니까?

- **A.** An Sdf file format plugin / Sdf 파일 포맷 플러그인 ✅
  - [정답] 파일 포맷 플러그인은 다른 포맷을 USD 레이어처럼 읽게 해 줍니다. 별도 변환 단계 없이 열 수 있습니다.
- **B.** A render delegate for the foreign format / 그 포맷을 위한 렌더 델리게이트
  - [오답 · 함정: 렌더 연결 = 데이터 읽기] 렌더 델리게이트는 렌더러를 Hydra에 잇는 것입니다. 파일을 읽지 않습니다.
- **C.** A variant set holding both formats / 두 포맷을 모두 담는 배리언트 세트
  - [오답 · 함정: 배리언트로 포맷 선택] 배리언트는 장면 안의 대안을 고르는 기능입니다. 파일 포맷을 해석하지 않습니다.
- **D.** A customData key that names the format / 포맷 이름을 적은 customData 키
  - [오답 · 함정: 주석으로 읽기] customData는 주석입니다. USD가 그 값을 보고 파일을 해석하지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 파일 포맷 플러그인이 다른 포맷을 USD처럼 읽게 해 줍니다.  
  
왜 그런가요?  
데이터 교환 구현 방식에는 내보내기/가져오기 플러그인, 독립 변환기, 파일 포맷 플러그인이 있습니다. 상황에 맞는 방식을 고릅니다.  
  
기억 팁: 읽는 법을 가르치는 플러그인.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 6단계 '구현 방식'

</details>

### 50. QM-02-050 · D4 4.5 · Advanced · 분석 · doc-verified

A CAD-to-USD exporter produces one output: decimated meshes in meters, with joints dropped, built for design review. The simulation team now needs the same robots with joints. What is the best fix?

> CAD→USD 내보내기가 결과물 하나만 만듭니다. 디자인 리뷰용으로 메시를 단순화하고 미터로 바꾸었으며 조인트는 버렸습니다. 이제 시뮬레이션 팀이 조인트가 있는 같은 로봇을 필요로 합니다. 가장 좋은 해결책은 무엇입니까?

- **A.** Give the review output to simulation and ask them to add joints / 리뷰용 결과물을 시뮬레이션 팀에 주고 조인트를 직접 추가하게 한다
  - [오답 · 함정: 아래에서 보충] 이미 버린 정보를 손으로 되살리면 오류가 생기고, 원본이 바뀔 때마다 반복해야 합니다.
- **B.** Keep a faithful phase-1 extraction, then a sim-specific phase 2 / 충실한 1단계 추출을 두고, 시뮬레이션용 2단계 결과물을 따로 만든다 ✅
  - [정답] 원본 구조(조인트 포함)를 1단계에서 보존하면, 리뷰용과 시뮬레이션용을 각자의 수용 기준에 맞게 2단계에서 따로 만들 수 있습니다.
- **C.** Stop decimating meshes so one output fits every consumer / 메시 단순화를 멈춰 결과물 하나가 모든 소비자에게 맞게 한다
  - [오답 · 함정: 하나로 모두 만족] 소비자마다 수용 기준이 다릅니다. 하나로 맞추면 리뷰에는 너무 무겁고 다른 요구도 놓칩니다.
- **D.** Flatten the review output so the simulator can read it / 시뮬레이터가 읽을 수 있도록 리뷰용 결과물을 평탄화한다
  - [오답 · 함정: 평탄화로 해결] 평탄화해도 이미 버린 조인트는 돌아오지 않습니다. 원본 단계에서 보존해야 합니다.

<details><summary>종합 해설</summary>

정답: B. 1단계에서 원본을 보존하고, 소비자별 2단계를 따로 만듭니다.  
  
왜 그런가요?  
2단계 교환 패턴은 '먼저 충실히 추출, 그다음 소비자에 맞게 변환'입니다. 소비자마다 수용 기준(리뷰는 보기, 시뮬레이션은 조인트·물리)이 다르기 때문입니다.  
  
기억 팁: 보존은 한 번, 맞춤은 소비자마다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴', 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다'

</details>

### 51. QM-02-051 · D4 4.6 · Intermediate · 이해 · doc-verified

Can payloads and instancing be used together, for example a payload inside an instanced robot asset?

> 페이로드와 인스턴싱을 함께 쓸 수 있습니까? 예를 들어 인스턴싱된 로봇 에셋 안에 페이로드를 둘 수 있습니까?

- **A.** No; instanced prims cannot contain any payloads / 아니다. 인스턴싱된 프림은 페이로드를 가질 수 없다
  - [오답 · 함정: 둘은 배타적] 인스턴스 안에 페이로드를 둘 수 있습니다. 두 기능은 서로 다른 문제를 다룹니다.
- **B.** Yes, but only if every payload is loaded before instancing / 그렇다. 단, 모든 페이로드를 인스턴싱 전에 로드해야 한다
  - [오답 · 함정: 순서 제약] 그런 순서 규칙은 없습니다. 로드 정책은 평소처럼 적용됩니다.
- **C.** Yes; payloads control loading and instancing shares what loads / 그렇다. 페이로드는 로드를, 인스턴싱은 공유를 맡는다 ✅
  - [정답] 페이로드와 인스턴싱은 함께 쓸 수 있습니다. 하나는 무엇을 로드할지, 다른 하나는 로드된 구조를 공유할지 정합니다.
- **D.** No; you must choose one, because both change prim types / 아니다. 둘 다 프림 타입을 바꾸므로 하나만 골라야 한다
  - [오답 · 함정: 아크가 타입을 바꾼다] 두 기능 모두 프림 타입을 바꾸지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 함께 쓸 수 있습니다. 역할이 다르기 때문입니다.  
  
왜 그런가요?  
페이로드는 '무엇을 로드할지', 인스턴싱은 '로드된 것을 공유'입니다. 효과는 실제 규모의 대표 장면에서 측정해 확인합니다.  
  
기억 팁: 로드 제어 + 공유 = 함께 가능.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 6단계 '포인트 인스턴서와 조합'

</details>

### 52. QM-02-052 · D4 4.7 · Beginner · 기억 · doc-verified

In an adoption case, what is a baseline?

> 도입 사례에서 기준값(baseline)은 무엇입니까?

- **A.** The minimum budget the pilot is allowed to spend / 파일럿에 허용된 최소 예산
  - [오답 · 함정: 기준 = 예산] 비용은 사례의 다른 요소입니다. 기준값은 현재 문제의 측정값입니다.
- **B.** The target the team hopes to reach after the change / 변경 후 팀이 도달하려는 목표
  - [오답 · 함정: 기준값 = 목표] 목표는 기대 결과입니다. 기준값은 변경 전 현재 상태입니다.
- **C.** The oldest USD version that the tools still support / 도구가 아직 지원하는 가장 오래된 USD 버전
  - [오답 · 함정: 기준 = 버전] 버전 호환성은 도구 평가 항목입니다. 기준값과 다릅니다.
- **D.** A measurement of the current problem before any change / 변경 전에 잰 현재 문제의 측정값 ✅
  - [정답] 기준값은 변경 전 상태를 잰 숫자입니다(예: 레이아웃 변경 반영에 평균 3일). 이것이 있어야 개선을 비교할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 기준값 = 변경 전 현재 문제의 측정값입니다.  
  
왜 그런가요?  
도입 사례의 첫 요소는 현재 문제와 기준값입니다. 그 뒤에 변경, 기대 결과, 비용, 수용 증거, 대안 계획이 이어집니다.  
  
기억 팁: 기준값 없이는 '얼마나 나아졌나'를 말할 수 없다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 1단계 '현재 문제와 기준값'

</details>

### 53. QM-02-053 · D4 4.7 · Advanced · 분석 · doc-verified

A pilot reports a 30% faster handoff. The baseline was measured on large cell redesigns, but the pilot measured small parameter tweaks. How should this result be treated?

> 파일럿이 핸드오프가 30% 빨라졌다고 보고합니다. 기준값은 큰 셀 재설계에서 쟀는데, 파일럿은 작은 파라미터 조정에서 쟀습니다. 이 결과를 어떻게 다뤄야 합니까?

- **A.** Not as evidence yet; re-measure on comparable changes / 아직 증거가 아니다. 비슷한 변경끼리 다시 잰다 ✅
  - [정답] 크기가 다른 작업을 비교하면 개선이 아니라 작업 차이를 잰 것일 수 있습니다. 비슷한 규모의 변경 건끼리 비교해야 공정합니다.
- **B.** As proof of success, since 30% beats any typical target / 30%면 보통의 목표를 넘으니 성공의 증거로 본다
  - [오답 · 함정: 숫자가 크면 성공] 비교 조건이 다르면 숫자의 의미가 없습니다.
- **C.** As proof of failure, because 30% is lower than expected / 30%는 기대보다 낮으니 실패의 증거로 본다
  - [오답 · 함정: 숫자로 바로 판정] 비교 조건이 맞지 않으므로 성공도 실패도 판단할 수 없습니다.
- **D.** Adjust the baseline afterwards so the comparison looks fair / 비교가 공정해 보이도록 나중에 기준값을 조정한다
  - [오답 · 함정: 사후 조정] 결과를 본 뒤 기준을 바꾸는 것은 결과 조작입니다. 새 측정이 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 비교 조건이 다르므로 비슷한 변경 건끼리 다시 잽니다.  
  
왜 그런가요?  
결과 지표는 목표 문제와 같은 단위, 같은 조건으로 재야 합니다. 수용 증거가 공정해야 도입 결정을 믿을 수 있습니다.  
  
기억 팁: 같은 조건으로 전후 비교.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 1단계 '현재 문제와 기준값', 4단계 '이미지와 활동 수치는 증거가 아니다'

</details>

### 54. QM-02-054 · D4 4.8 · Beginner · 기억 · doc-verified

Where can you find the official OpenUSD API documentation and specifications?

> OpenUSD의 공식 API 문서와 사양은 어디에서 찾을 수 있습니까?

- **A.** Only in printed manuals sold by AOUSD member companies / AOUSD 회원사가 판매하는 인쇄 매뉴얼에서만
  - [오답 · 함정: 문서는 유료] OpenUSD 문서는 공개되어 있습니다. 판매 매뉴얼에 의존할 필요가 없습니다.
- **B.** At openusd.org, alongside the open-source repository / 오픈소스 저장소와 함께 openusd.org에서 ✅
  - [정답] 오픈소스 저장소와 openusd.org 공식 문서에서 API, 사양, 도구 설명을 볼 수 있습니다.
- **C.** Inside each USD file's customData, which embeds the docs / 문서를 내장한 각 USD 파일의 customData 안에서
  - [오답 · 함정: 파일 안에 문서가 있다] customData는 주석 필드입니다. 공식 문서를 담지 않습니다.
- **D.** Only in each renderer vendor's private support portal / 각 렌더러 공급사의 비공개 지원 포털에서만
  - [오답 · 함정: 공급사가 문서 주인] 공급사 문서는 자사 제품용입니다. OpenUSD 자체의 공식 문서는 따로 공개되어 있습니다.

<details><summary>종합 해설</summary>

정답: B. 공식 문서는 openusd.org와 오픈소스 저장소에 있습니다.  
  
왜 그런가요?  
커뮤니티 자원에는 오픈소스 저장소와 openusd.org 공식 문서, NVIDIA Learn OpenUSD 커리큘럼, 포럼과 커뮤니티 토론이 있습니다.  
  
기억 팁: 공식 = openusd.org.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 3단계 '커뮤니티 자원'

</details>

### 55. QM-02-055 · D4 4.8 · Intermediate · 이해 · doc-verified

Why does a written OpenUSD specification, as pursued by AOUSD, help interoperability?

> AOUSD가 추진하는 '글로 된' OpenUSD 사양은 왜 상호운용성에 도움이 됩니까?

- **A.** It replaces the open-source code so only one implementation exists / 오픈소스 코드를 대체해 구현을 하나만 남긴다
  - [오답 · 함정: 사양 = 단일 구현] 사양은 오히려 여러 구현이 같은 기준을 따르도록 돕습니다.
- **B.** It certifies that each member's product passes every pipeline test / 각 회원사 제품이 모든 파이프라인 시험을 통과했다고 인증한다
  - [오답 · 함정: 사양 = 인증] AOUSD는 개별 제품을 인증하지 않습니다. 제품 검증은 여전히 우리 몫입니다.
- **C.** Independent implementations can follow one documented standard / 서로 다른 구현이 문서화된 하나의 기준을 따를 수 있다 ✅
  - [정답] 구현 코드가 곧 기준이던 것을 글로 정리하면, 여러 회사가 같은 기준으로 구현하고 서로 맞는지 확인할 수 있습니다.
- **D.** It makes USD files smaller, so that tools exchange them faster / USD 파일을 작게 만들어 도구 사이 교환을 빠르게 한다
  - [오답 · 함정: 표준화 = 압축] 사양은 파일 크기와 관계가 없습니다. 의미와 동작의 기준을 정합니다.

<details><summary>종합 해설</summary>

정답: C. 여러 구현이 같은 문서화된 기준을 따를 수 있게 됩니다.  
  
왜 그런가요?  
AOUSD는 OpenUSD의 사양을 문서화하고 표준화해 여러 산업과 도구 사이의 상호운용성을 높이는 것을 목표로 합니다.  
  
기억 팁: 코드가 기준 → 글이 기준.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 2단계 'AOUSD'

</details>

## 실전 모의고사 3회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 13, 'B': 13, 'C': 14, 'D': 15}

### 1. QM-03-001 · D1 1.1 · Beginner · 기억 · doc-verified

Which description of an opinion, as the word is used for USD layers, is correct?

> USD 레이어에서 쓰는 말인 오피니언(opinion)에 대한 설명으로 맞는 것은 무엇입니까?

- **A.** A value authored in a layer, which other layers may contradict / 레이어에 적힌 값. 다른 레이어는 다른 값을 적을 수 있다 ✅
  - [정답] 레이어에 적힌 값 하나하나가 오피니언입니다. 같은 프로퍼티에 여러 레이어가 서로 다른 오피니언을 낼 수 있고, 컴포지션이 그중 하나를 고릅니다.
- **B.** A reviewer's comment stored in a separate review database / 별도 리뷰 데이터베이스에 저장해 둔 검토자의 코멘트 기록
  - [오답 · 함정: 오피니언 = 사람의 코멘트] 이름 때문에 생기는 오해입니다. 오피니언은 레이어 안에 적힌 데이터 값이지 리뷰 메모가 아닙니다.
- **C.** The final value that the composed stage reports for a property / 합성된 스테이지가 프로퍼티에 대해 보고하는 최종 값
  - [오답 · 함정: 오피니언 = 최종 결과] 최종 값은 여러 오피니언 중 가장 강한 것이 선택된 결과입니다. 오피니언 자체는 선택 전의 후보 값입니다.
- **D.** A prim that exists only in memory and is never saved / 메모리에만 있고 파일로는 저장되지 않는 임시 프림
  - [오답 · 함정: 오피니언 = 임시 데이터] 저장되지 않는 임시 변경은 세션 레이어의 특징입니다. 오피니언은 저장 여부와 관계없는 값의 단위입니다.

<details><summary>종합 해설</summary>

정답: A. 오피니언은 레이어에 적힌 값 하나이며, 같은 값에 대해 여러 개가 있을 수 있습니다.  
  
왜 그런가요?  
레이어는 장면을 만드는 재료이고, 그 안의 값 하나하나가 오피니언입니다. 컴포지션은 여러 오피니언 중 가장 강한 것을 골라 스테이지의 최종 값으로 만듭니다. 그래서 '오피니언'과 '최종 값'은 같은 말이 아닙니다.  
  
기억 팁: 오피니언 = 후보 값, 스테이지 값 = 이긴 오피니언.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1단계 '레이어: 내용을 적어 두는 문서'

</details>

### 2. QM-03-002 · D1 1.1 · Intermediate · 적용 · doc-verified

In usdview, a user hides a robot; the change goes to the session layer. The user then saves the root layer, closes it, and reopens shot.usda. Is the robot hidden?

> usdview에서 사용자가 로봇을 숨겼고 이 변경은 세션 레이어(session layer)에 기록되었습니다. 이후 루트 레이어를 저장하고 닫은 뒤 shot.usda를 다시 엽니다. 로봇은 숨겨져 있습니까?

- **A.** Yes, because the session layer is the strongest layer and always wins / 예. 세션 레이어가 가장 강하므로 항상 이긴다
  - [오답 · 함정: 가장 강함 = 영구 저장] 세션 레이어는 열려 있는 동안 가장 강할 뿐입니다. 파일로 남지 않으면 다시 열었을 때 그 값도 없습니다.
- **B.** Yes, because saving the root layer also writes the session layer into it / 예. 루트 레이어를 저장하면 세션 레이어 내용도 함께 기록된다
  - [오답 · 함정: 저장 = 모든 레이어 합쳐 저장] 루트 레이어 저장은 루트 레이어 자신의 내용만 씁니다. 세션 레이어 내용은 기본적으로 저장되지 않습니다.
- **C.** No, because the session layer is not saved with the root layer by default / 아니요. 세션 레이어는 기본적으로 루트 레이어와 함께 저장되지 않는다 ✅
  - [정답] 세션 레이어는 '이번에만 적용할 변경'을 담는 임시 레이어입니다. 루트 레이어를 저장해도 기록되지 않아 다시 열면 로봇이 보입니다.
- **D.** No, because hiding is not an opinion and is never stored in any layer / 아니요. 숨기기는 오피니언이 아니어서 어느 레이어에도 저장되지 않는다
  - [오답 · 함정: 숨기기는 데이터가 아니다] 숨기기도 세션 레이어에 적힌 오피니언입니다. 그 레이어가 저장되지 않아서 사라질 뿐입니다.

<details><summary>종합 해설</summary>

정답: C. 세션 레이어의 변경은 기본적으로 저장되지 않으므로 다시 열면 로봇이 보입니다.  
  
왜 그런가요?  
세션 레이어는 스테이지를 열 때 함께 생기는 임시 레이어로, 루트 레이어보다 강하지만 파일과 함께 저장되지 않습니다. 그래서 뷰어에서 잠깐 숨겨 보는 것 같은 변경에 쓰고, 영구 변경은 담당 레이어에 써야 합니다.  
  
기억 팁: 세션 레이어 = 강하지만 임시.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### 3. QM-03-003 · D1 1.2 · Beginner · 기억 · doc-verified

Which kind of property can hold time samples?

> 어떤 종류의 프로퍼티가 타임 샘플(time samples)을 가질 수 있습니까?

- **A.** A relationship, so that it can point at different prims over time / 릴레이션십. 시간에 따라 다른 프림을 가리킬 수 있다
  - [오답 · 함정: 릴레이션십도 애니메이션된다] 릴레이션십은 타임 샘플을 가질 수 없습니다. 시간에 따라 다른 대상을 가리키게 만들 수 없습니다.
- **B.** An attribute, which can have a default value and time samples / 어트리뷰트. 기본값과 타임 샘플을 모두 가질 수 있다 ✅
  - [정답] 어트리뷰트는 시간과 무관한 기본값과 특정 시간의 값인 타임 샘플을 가질 수 있어 애니메이션이 가능합니다.
- **C.** Both kinds, as long as the stage defines a time code range / 스테이지에 타임코드 범위만 있으면 두 종류 모두
  - [오답 · 함정: 재생 범위가 있으면 모두 가능] 재생 범위 메타데이터는 타임 샘플 가능 여부를 바꾸지 않습니다. 릴레이션십은 여전히 불가능합니다.
- **D.** Neither; only prim metadata can vary over time / 둘 다 아니다. 시간에 따라 변하는 것은 프림 메타데이터뿐이다
  - [오답 · 함정: 메타데이터가 시간 값을 담는다] 메타데이터는 타임 샘플을 가질 수 없습니다. 시간에 따라 변하는 값은 어트리뷰트에 둡니다.

<details><summary>종합 해설</summary>

정답: B. 타임 샘플을 가질 수 있는 프로퍼티는 어트리뷰트입니다.  
  
왜 그런가요?  
어트리뷰트는 타입이 있는 값을 담고, 기본값과 타임 샘플을 둘 다 가질 수 있습니다. 릴레이션십은 대상 경로를 담으며 시간에 따라 바꿀 수 없고, 메타데이터도 타임 샘플을 갖지 못합니다.  
  
기억 팁: 시간에 따라 변하면 어트리뷰트.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다', 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### 4. QM-03-004 · D1 1.2 · Intermediate · 이해 · doc-verified

A schema declares an attribute as 'uniform token axis'. What does 'uniform' tell you about this attribute?

> 스키마가 어트리뷰트를 'uniform token axis'로 선언합니다. 'uniform'은 이 어트리뷰트에 대해 무엇을 알려 줍니까?

- **A.** Its value is the same on every prim that uses the schema / 스키마를 쓰는 모든 프림에서 값이 같다
  - [오답 · 함정: uniform = 모든 프림에 공통] 각 프림은 자기 값을 가질 수 있습니다. uniform은 프림 사이가 아니라 시간에 대한 성질입니다.
- **B.** It can only hold one of a fixed list of tokens / 정해진 토큰 목록 중 하나만 담을 수 있다
  - [오답 · 함정: uniform = 허용 값 목록] 허용 값 목록은 스키마의 다른 정보입니다. uniform은 값이 시간에 따라 변하는지에 관한 표시입니다.
- **C.** It is hidden from tools that do not know the schema / 스키마를 모르는 도구에서는 숨겨진다
  - [오답 · 함정: uniform = 숨김] uniform은 보이는지 여부와 관계가 없습니다. 스키마를 모르는 도구도 값 자체는 읽을 수 있습니다.
- **D.** Its value is not meant to change over time / 값이 시간에 따라 변하지 않는다는 뜻이다 ✅
  - [정답] uniform 변형성(variability)은 시간에 따라 변하지 않는 값을 뜻합니다. 그래서 애니메이션하지 않는 설정 값에 쓰입니다.

<details><summary>종합 해설</summary>

정답: D. uniform은 '시간에 따라 변하지 않는 값'을 나타내는 변형성 표시입니다.  
  
왜 그런가요?  
어트리뷰트는 기본적으로 타임 샘플로 시간에 따라 변할 수 있지만, uniform이 붙으면 시간에 따라 변하지 않는 값으로 선언됩니다. 축 방향 같은 설정 값이 대표적입니다.  
  
기억 팁: uniform = 시간 불변.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다'

</details>

### 5. QM-03-005 · D1 1.2 · Advanced · 분석 · 심화 · code-verified

robot.usda has /Robot with 'rel tool = </Tools/Gripper>' (outside /Robot) and 'rel inner = </Robot/Hand>'. What does this code print?

> robot.usda의 /Robot에는 'rel tool = </Tools/Gripper>'(/Robot 밖)와 'rel inner = </Robot/Hand>'가 있습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
a = Sdf.Layer.CreateAnonymous("robot.usda")
a.ImportFromString('''#usda 1.0
def Xform "Robot" {
    rel tool = </Tools/Gripper>
    rel inner = </Robot/Hand>
    def Xform "Hand" {
    }
}
def Xform "Tools" {
    def Xform "Gripper" {
    }
}''')
stage = Usd.Stage.CreateInMemory()
r1 = stage.DefinePrim("/Cell/R1")
r1.GetReferences().AddReference(a.identifier, "/Robot")
print(r1.GetRelationship("tool").GetTargets(), r1.GetRelationship("inner").GetTargets())
```

- **A.** [Sdf.Path('/Tools/Gripper')] [Sdf.Path('/Robot/Hand')]
  - [오답 · 함정: 타깃은 원래 경로 그대로] 레퍼런스된 서브트리 안의 타깃은 새 위치로 리맵됩니다. inner는 /Cell/R1/Hand가 됩니다.
- **B.** [Sdf.Path('/Cell/R1/Gripper')] [Sdf.Path('/Cell/R1/Hand')]
  - [오답 · 함정: 모든 타깃이 리맵된다] /Tools/Gripper는 레퍼런스 범위(/Robot) 밖이라 새 위치로 옮길 방법이 없습니다. 그래서 무시됩니다.
- **C.** [Sdf.Path('/Tools/Gripper')] [Sdf.Path('/Cell/R1/Hand')]
  - [오답 · 함정: 밖의 타깃은 원래 경로로 남는다] 범위 밖 타깃이 그대로 남지 않습니다. USD는 경고를 남기고 그 타깃을 무시해 빈 목록이 됩니다.
- **D.** [] [Sdf.Path('/Cell/R1/Hand')] ✅
  - [정답] 서브트리 안의 inner는 /Cell/R1/Hand로 리맵되고, 서브트리 밖을 가리키던 tool은 레퍼런스 범위 밖이라 무시되어 빈 목록입니다.

<details><summary>종합 해설</summary>

정답: D. 레퍼런스 범위 안의 타깃은 리맵되고, 범위 밖 타깃은 무시됩니다.  
  
왜 그런가요?  
릴레이션십 타깃은 컴포지션 중에 새 위치로 리맵됩니다. 그러나 레퍼런스된 서브트리 '밖'을 가리키던 타깃은 새 장면에서 옮길 곳이 없으므로 USD가 경고를 남기고 무시합니다. 에셋 안의 연결은 에셋 루트 아래를 가리키게 설계해야 합니다.  
  
기억 팁: 에셋 밖을 가리키는 rel은 레퍼런스하면 끊긴다.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### 6. QM-03-006 · D1 1.3 · Beginner · 기억 · doc-verified

Which USD file format is the binary encoding known as 'Crate'?

> 'Crate'라고 불리는 바이너리 인코딩의 USD 파일 포맷은 무엇입니까?

- **A.** .usdc ✅
  - [정답] .usdc는 Crate라 불리는 바이너리 포맷입니다. 용량이 작고 로딩이 빨라 대용량 지오메트리나 캐시에 알맞습니다.
- **B.** .usda
  - [오답 · 함정: a는 archive] .usda는 사람이 읽을 수 있는 텍스트 포맷입니다. 바이너리가 아닙니다.
- **C.** .usdz
  - [오답 · 함정: 가장 작은 파일 = Crate] .usdz는 여러 파일을 묶은 비압축 zip 패키지입니다. Crate 인코딩 자체를 가리키지 않습니다.
- **D.** .usd
  - [오답 · 함정: 기본 확장자 = 바이너리] .usd는 텍스트일 수도 바이너리일 수도 있는 범용 확장자입니다. 확장자만으로 Crate라고 할 수 없습니다.

<details><summary>종합 해설</summary>

정답: A. .usdc가 Crate 바이너리 포맷입니다.  
  
왜 그런가요?  
USD는 같은 내용을 여러 인코딩으로 저장합니다. .usda는 텍스트, .usdc는 바이너리(Crate), .usd는 둘 중 하나, .usdz는 묶음 패키지입니다.  
  
기억 팁: c = Crate = 바이너리.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### 7. QM-03-007 · D1 1.3 · Intermediate · 이해 · doc-verified

A text root layer shot.usda lists two sublayers: layout.usda (text) and scan.usdc (binary). What happens when the stage is opened?

> 텍스트 루트 레이어 shot.usda가 서브레이어 두 개, layout.usda(텍스트)와 scan.usdc(바이너리)를 가집니다. 스테이지를 열면 어떻게 됩니까?

- **A.** Opening fails, because one stage cannot mix text and binary layers / 한 스테이지에 텍스트와 바이너리를 섞을 수 없어 열기가 실패한다
  - [오답 · 함정: 포맷을 통일해야 한다] 포맷은 레이어마다 따로 정할 수 있습니다. 섞어도 컴포지션은 문제없이 동작합니다.
- **B.** scan.usdc wins every conflict, because binary layers are stronger / 바이너리 레이어가 더 강하므로 scan.usdc가 모든 충돌에서 이긴다
  - [오답 · 함정: 바이너리 = 더 강함] 포맷은 강도와 관계없습니다. 강도는 서브레이어 목록에서의 위치로 정해집니다.
- **C.** Both compose normally; their order in the list decides strength / 둘 다 정상적으로 합성되며, 강도는 목록 순서로 정해진다 ✅
  - [정답] 레이어의 인코딩은 컴포지션에 영향을 주지 않습니다. 두 레이어는 평소처럼 합성되고, 목록에서 앞에 있는 쪽이 강합니다.
- **D.** scan.usdc is first converted to text, so it loads more slowly / scan.usdc를 먼저 텍스트로 변환하므로 더 느리게 로드된다
  - [오답 · 함정: 텍스트로 통일해서 읽는다] 각 레이어는 자기 포맷 그대로 읽힙니다. 바이너리는 오히려 로딩이 빠른 편입니다.

<details><summary>종합 해설</summary>

정답: C. 텍스트와 바이너리 레이어는 함께 합성되며, 강도는 포맷이 아니라 위치가 정합니다.  
  
왜 그런가요?  
포맷은 용도(읽기 쉬움, 크기와 속도)와 받는 쪽의 지원 여부로 고르는 것입니다. 어떤 오피니언이 이기는지는 레이어 스택에서의 위치와 컴포지션 아크가 정하므로, 한 스테이지에 여러 포맷이 섞여도 됩니다.  
  
기억 팁: 포맷은 강도와 무관, 섞어 써도 된다.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 6단계 '포맷은 강도와 관계없다'

</details>

### 8. QM-03-008 · D1 1.4 · Beginner · 기억 · doc-verified

Which schema domain contains Xform and Mesh?

> Xform과 Mesh는 어느 스키마 도메인에 속합니까?

- **A.** UsdShade
  - [오답 · 함정: 표면 = 셰이딩] UsdShade는 재질, 셰이더, 재질 바인딩을 다룹니다. 형상과 변환은 다른 도메인입니다.
- **B.** UsdGeom ✅
  - [정답] UsdGeom은 메시, 변환(Xform), 기본 도형, 포인트와 커브, 카메라를 담당합니다.
- **C.** UsdPhysics
  - [오답 · 함정: 위치 = 물리] UsdPhysics는 리지드 바디, 충돌체, 질량, 조인트를 기술합니다. 변환 자체는 UsdGeom의 일입니다.
- **D.** UsdSkel
  - [오답 · 함정: 계층 = 스켈레톤] UsdSkel은 스켈레톤과 스키닝을 다룹니다. 일반 메시와 Xform은 포함하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. Xform과 Mesh는 UsdGeom 도메인입니다.  
  
왜 그런가요?  
스키마 도메인은 영역별 묶음입니다. 형상·변환은 UsdGeom, 재질은 UsdShade, 조명은 UsdLux, 스켈레톤은 UsdSkel, 물리는 UsdPhysics입니다.  
  
기억 팁: Geom = 모양과 위치.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역'

</details>

### 9. QM-03-009 · D1 1.4 · Intermediate · 분석 · doc-verified

A UsdLux RectLight with the same authored intensity looks brighter in renderer A than in renderer B. What is the best explanation?

> 같은 intensity가 작성된 UsdLux RectLight가 렌더러 A에서 렌더러 B보다 더 밝게 보입니다. 가장 알맞은 설명은 무엇입니까?

- **A.** One renderer read a corrupted copy, because one USD file gives one image / USD 파일 하나는 이미지 하나를 만드므로 한쪽이 손상된 사본을 읽었다
  - [오답 · 함정: 같은 파일 = 같은 이미지] 같은 데이터를 읽어도 렌더러마다 계산 방식이 다를 수 있습니다. 파일 손상을 먼저 가정할 이유는 없습니다.
- **B.** UsdLux values are suggestions that renderers are not meant to read / UsdLux 값은 렌더러가 읽지 않는 참고 사항일 뿐이다
  - [오답 · 함정: 기술 = 무시해도 되는 메모] UsdLux는 조명을 기술하는 표준 스키마입니다. 렌더러는 이 값을 읽고 자기 방식으로 조명을 계산합니다.
- **C.** OpenUSD itself computed the lighting twice and saved two results / OpenUSD가 조명을 두 번 계산해 두 결과를 저장했다
  - [오답 · 함정: USD가 계산을 실행한다] USD는 조명을 기술할 뿐 계산하지 않습니다. 계산은 렌더러(런타임)의 일입니다.
- **D.** USD describes the light; each renderer computes the result its own way / USD는 조명을 기술하고, 결과는 렌더러마다 자기 방식으로 계산한다 ✅
  - [정답] 기술(description)과 실행(behavior)은 다릅니다. 같은 기술을 받아도 실제 계산은 각 렌더러가 하므로 결과가 다를 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. USD는 데이터를 기술하고, 실제 계산은 각 런타임이 합니다.  
  
왜 그런가요?  
UsdLux 같은 스키마는 '이런 조명이 있다'를 기술합니다. 그 값을 읽어 이미지를 계산하는 것은 렌더러이므로, 계산 방식이 다르면 결과도 다를 수 있습니다. '파일이 열린다 = 동작이 같다'가 아닌 것과 같은 원리입니다.  
  
기억 팁: 기술은 USD, 실행은 런타임.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### 10. QM-03-010 · D1 1.5 · Advanced · 분석 · doc-verified

Your files apply a custom API schema, SssGripperAPI. A partner tool opens them without your schema plugin installed. What should you expect?

> 우리 파일은 커스텀 API 스키마 SssGripperAPI를 적용합니다. 협력사 도구가 우리 스키마 플러그인 없이 이 파일을 엽니다. 무엇을 예상해야 합니까?

- **A.** The prims become SssGripperAPI-typed and lose their original types / 프림의 타입이 SssGripperAPI로 바뀌고 원래 타입을 잃는다
  - [오답 · 함정: API 적용 = 타입 변경] API 스키마는 타입을 바꾸지 않습니다. 플러그인 유무와 관계없이 타입은 그대로입니다.
- **B.** The tool understands the gripper data, because the schema is in the file / 스키마가 파일에 들어 있으므로 도구가 그리퍼 데이터를 이해한다
  - [오답 · 함정: 파일에 적으면 의미가 전달된다] 파일에는 적용 기록만 있습니다. 의미와 폴백 값은 스키마 정의(플러그인)를 가진 도구만 압니다.
- **C.** The data can still be read, but the tool does not know what it means / 데이터는 읽을 수 있지만 도구는 그 의미를 모른다 ✅
  - [정답] 스키마의 가치는 합의된 의미입니다. 정의를 모르는 도구는 값을 일반 데이터로 볼 뿐, 그리퍼에 관한 뜻이나 폴백 값을 알지 못합니다.
- **D.** The file refuses to open until the partner installs a converter / 협력사가 변환기를 설치할 때까지 파일이 열리지 않는다
  - [오답 · 함정: 모르는 스키마 = 열기 실패] 모르는 스키마가 있어도 파일은 보통 열립니다. 문제는 의미가 전달되지 않는다는 점입니다.

<details><summary>종합 해설</summary>

정답: C. 스키마 정의가 없는 도구는 데이터를 읽어도 의미를 알지 못합니다.  
  
왜 그런가요?  
스키마는 '모든 소비자가 같은 뜻으로 해석하도록 하는 설계도'입니다. 파일에 적용 기록이 있어도 소비자가 그 스키마를 알아야 의미와 폴백 값이 생깁니다. 그래서 커스텀 스키마는 각 소비자가 플러그인을 설치하고 해석 로직을 갖춰야 효과가 있습니다.  
  
기억 팁: 스키마 = 모두가 알아야 통하는 약속.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도'

</details>

### 11. QM-03-011 · D1 1.5 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
cell = stage.DefinePrim("/Cell")
Usd.CollectionAPI.Apply(cell, "lidar")
print(cell.GetAppliedSchemas())
```

- **A.** ['CollectionAPI:lidar'] ✅
  - [정답] CollectionAPI는 다중 적용 스키마라서 인스턴스 이름과 함께 기록됩니다. 그래서 'CollectionAPI:lidar'로 나옵니다.
- **B.** ['CollectionAPI']
  - [오답 · 함정: 이름 없이 기록된다] 다중 적용 스키마는 여러 번 적용될 수 있어 인스턴스 이름으로 구분합니다. 이름이 빠지지 않습니다.
- **C.** ['CollectionAPI:default']
  - [오답 · 함정: 이름을 안 주면 default] 코드는 인스턴스 이름으로 lidar를 주었습니다. 기록되는 이름은 코드에 적은 그대로입니다.
- **D.** ['PhysicsCollisionAPI']
  - [오답 · 함정: 컬렉션 = 충돌 설정] CollectionAPI는 프림 묶음을 정의하는 API입니다. 충돌 API와는 다른 스키마이며 적용한 이름 그대로 나옵니다.

<details><summary>종합 해설</summary>

정답: A. 다중 적용 스키마는 'CollectionAPI:lidar'처럼 인스턴스 이름과 함께 기록됩니다.  
  
왜 그런가요?  
단일 적용 API는 한 번만 적용하지만, 다중 적용 API는 인스턴스 이름을 붙여 여러 번 적용합니다. 그래서 적용 목록에도 스키마 이름:인스턴스 이름 형태로 나옵니다.  
  
기억 팁: 다중 적용 = 이름표 붙여 여러 번.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### 12. QM-03-012 · D1 1.6 · Intermediate · 적용 · 심화 · code-verified

The stage's interpolation type is set to Held. What does this code print?

> 스테이지 보간 방식을 Held로 설정했습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
stage.SetInterpolationType(Usd.InterpolationTypeHeld)
attr = stage.DefinePrim("/G").CreateAttribute("w", Sdf.ValueTypeNames.Double)
attr.Set(0.0, 0)
attr.Set(1.0, 10)
print(attr.Get(5))
```

- **A.** 0.5
  - [오답 · 함정: double은 항상 선형 보간] 기본 설정이라면 0.5가 맞지만, 스테이지 보간이 Held이면 실수 타입도 이전 값을 유지합니다.
- **B.** 0.0 ✅
  - [정답] Held 보간에서는 샘플 사이에서 이전 샘플 값이 유지됩니다. 시간 5는 0과 10 사이이므로 시간 0의 값 0.0이 나옵니다.
- **C.** 1.0
  - [오답 · 함정: 다음 샘플 값을 쓴다] Held는 '이전' 값을 유지합니다. 다음 샘플 값은 시간 10에 도달해야 나옵니다.
- **D.** None
  - [오답 · 함정: 샘플 사이는 값이 없다] 샘플 사이의 시간에도 값이 계산됩니다. 방식이 선형이냐 유지냐의 차이일 뿐입니다.

<details><summary>종합 해설</summary>

정답: B. Held 보간에서는 실수 값도 이전 샘플 값(0.0)을 유지합니다.  
  
왜 그런가요?  
double/float는 기본적으로 선형 보간되지만, 스테이지 보간 방식을 Held로 바꾸면 계단식으로 이전 값을 유지합니다. 보간할 수 없는 string·token·bool·int는 설정과 관계없이 항상 이전 값을 유지합니다.  
  
기억 팁: Held = 다음 샘플까지 이전 값 유지.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 13. QM-03-013 · D1 1.6 · Advanced · 분석 · 심화 · code-verified

One attribute has a default value of 7.0 and time samples {0: 1.0, 10: 3.0}. What does this code print?

> 한 어트리뷰트에 기본값 7.0과 타임 샘플 {0: 1.0, 10: 3.0}이 있습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/G").CreateAttribute("w", Sdf.ValueTypeNames.Double)
attr.Set(7.0)
attr.Set(1.0, 0)
attr.Set(3.0, 10)
print(attr.Get(), attr.Get(20))
```

- **A.** 1.0 3.0
  - [오답 · 함정: Default 질의 = 0프레임 값] 기본값은 0프레임 값이 아닙니다. Default 시간으로 질의하면 작성된 기본값 7.0이 나옵니다.
- **B.** 7.0 7.0
  - [오답 · 함정: 기본값이 샘플을 덮는다] 같은 레이어에 타임 샘플이 있으면 숫자 시간 질의에는 샘플이 쓰입니다. 기본값은 Default 질의에만 나옵니다.
- **C.** 7.0 None
  - [오답 · 함정: 마지막 샘플 뒤는 값이 없다] 마지막 샘플 이후에는 마지막 값이 유지됩니다. 시간 20의 값은 3.0입니다.
- **D.** 7.0 3.0 ✅
  - [정답] Default 질의는 별도의 기본값 7.0을, 시간 20 질의는 마지막 샘플 이후이므로 경계 값 3.0을 돌려줍니다.

<details><summary>종합 해설</summary>

정답: D. Default 질의는 기본값 7.0, 시간 20은 마지막 샘플 값 3.0입니다.  
  
왜 그런가요?  
기본값과 타임 샘플은 별개의 값입니다. Usd.TimeCode.Default()로 질의하면 기본값을, 숫자 시간으로 질의하면 타임 샘플을 씁니다. 마지막 샘플 이후에는 경계 값이 유지됩니다.  
  
기억 팁: Default ≠ 0프레임, 범위 밖은 끝 값 유지.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 2단계 '기본값 ≠ 0프레임 값', 4단계 '샘플 사이의 값: 보간'

</details>

### 14. QM-03-014 · D1 1.7 · Beginner · 기억 · doc-verified

Which prim metadata classifies a prim in the model hierarchy, for example as component or assembly?

> 프림을 component나 assembly처럼 모델 계층(model hierarchy)으로 분류하는 프림 메타데이터는 무엇입니까?

- **A.** purpose
  - [오답 · 함정: 용도 = 모델 분류] purpose는 렌더링 용도를 나타내는 어트리뷰트입니다. 모델 계층 분류는 다른 필드가 합니다.
- **B.** kind ✅
  - [정답] kind는 component, assembly, group, subcomponent처럼 모델 계층에서의 역할을 나타내는 프림 메타데이터입니다.
- **C.** customData
  - [오답 · 함정: 사용자 정의 키로 분류] customData는 팀이 정한 자유 키-값입니다. 모델 계층의 표준 분류는 kind입니다.
- **D.** defaultPrim
  - [오답 · 함정: 대표 프림 = 분류] defaultPrim은 레이어 메타데이터로, 경로 없이 레퍼런스할 때 쓸 프림을 정합니다.

<details><summary>종합 해설</summary>

정답: B. 모델 계층 분류는 kind 메타데이터가 합니다.  
  
왜 그런가요?  
kind는 프림이 component(완결된 에셋), assembly(에셋 묶음) 등 어떤 역할인지 알려 줍니다. 레이어 메타데이터인 defaultPrim과 혼동하지 않도록 합니다.  
  
기억 팁: kind = 모델의 종류.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 15. QM-03-015 · D1 1.7 · Intermediate · 적용 · doc-verified

A stage authors upAxis = "Z" and metersPerUnit = 0.001. A cube prim has size = 100. How large is the cube in meters?

> 스테이지에 upAxis = "Z"와 metersPerUnit = 0.001이 작성되어 있습니다. 큐브 프림의 size = 100입니다. 큐브의 크기는 몇 미터입니까?

- **A.** 0.1 m, because one unit is one millimeter / 0.1 m. 1단위가 1밀리미터이기 때문이다 ✅
  - [정답] metersPerUnit = 0.001은 1단위가 0.001 m, 즉 1 mm라는 뜻입니다. 100단위 × 0.001 m = 0.1 m입니다.
- **B.** 100 m, because USD values are always in meters / 100 m. USD 값은 항상 미터이기 때문이다
  - [오답 · 함정: 단위는 항상 미터] 단위는 metersPerUnit이 정합니다. 작성하지 않으면 폴백은 0.01(센티미터)이고, 미터가 기본이 아닙니다.
- **C.** 1 m, because the fallback unit is the centimeter / 1 m. 폴백 단위가 센티미터이기 때문이다
  - [오답 · 함정: 작성된 값보다 폴백 우선] 폴백 0.01은 metersPerUnit이 없을 때만 씁니다. 이 스테이지는 0.001을 작성했습니다.
- **D.** It cannot be known, because upAxis = Z changes the scale / upAxis = Z가 크기를 바꾸므로 알 수 없다
  - [오답 · 함정: 축이 크기를 바꾼다] upAxis는 위쪽 방향만 정합니다. 크기 해석은 metersPerUnit만으로 계산합니다.

<details><summary>종합 해설</summary>

정답: A. 100 × 0.001 m = 0.1 m입니다.  
  
왜 그런가요?  
metersPerUnit은 장면의 1단위가 몇 미터인지 알려 주는 레이어 메타데이터입니다. upAxis는 위쪽 축만 정하고 크기와 관계없습니다. 값이 틀리면 로봇이 100배 크게 보이거나 누워 보일 수 있습니다.  
  
기억 팁: 실제 크기 = 값 × metersPerUnit.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터'

</details>

### 16. QM-03-016 · D2 2.1 · Intermediate · 이해 · doc-verified

A shot references robot.usda. Inside robot.usda, /Robot has a 'gripper' variant set and a payload for its heavy mesh. What does the shot's stage get?

> 샷이 robot.usda를 레퍼런스(reference)합니다. robot.usda 안의 /Robot에는 'gripper' 배리언트 세트와 무거운 메시용 페이로드(payload)가 있습니다. 샷의 스테이지는 무엇을 얻습니까?

- **A.** Only the robot's geometry; variant sets and payloads stay behind in robot.usda / 로봇 형상만 온다. 배리언트 세트와 페이로드는 robot.usda에 남는다
  - [오답 · 함정: 레퍼런스는 결과만 복사한다] 레퍼런스는 프림의 오피니언과 아크를 그대로 가져옵니다. 안쪽 아크도 함께 합성됩니다.
- **B.** The variant set and payload too, so the shot can switch and load them / 배리언트 세트와 페이로드도 함께 와서 샷에서 선택과 로드를 할 수 있다 ✅
  - [정답] 컴포지션 아크는 함께 쓸 수 있고 안쪽 아크도 그대로 합성됩니다. 샷에서 배리언트 선택을 바꾸고 페이로드를 로드·언로드할 수 있습니다.
- **C.** An error, because a referenced prim cannot contain other arcs / 레퍼런스된 프림은 다른 아크를 담을 수 없어 오류가 난다
  - [오답 · 함정: 아크는 하나만] 아크는 얼마든지 조합할 수 있습니다. 레퍼런스한 에셋 안에 페이로드와 배리언트가 있는 것은 흔한 구조입니다.
- **D.** The variant set only; payloads inside references are always dropped / 배리언트 세트만 온다. 레퍼런스 안의 페이로드는 항상 버려진다
  - [오답 · 함정: 중첩 페이로드는 무시된다] 레퍼런스 안의 페이로드도 정상적으로 합성되고 로드 정책을 따릅니다.

<details><summary>종합 해설</summary>

정답: B. 레퍼런스는 안쪽의 배리언트 세트와 페이로드까지 함께 가져옵니다.  
  
왜 그런가요?  
컴포지션 메커니즘은 함께 쓸 수 있습니다. 레퍼런스한 로봇 에셋 안에 페이로드(무거운 메시)와 배리언트 세트(그리퍼 종류)가 있으면, 샷에서도 그 선택과 로드를 그대로 제어할 수 있습니다.  
  
기억 팁: 아크는 겹겹이 조합된다.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 7단계 '아크는 조합해서 쓴다'

</details>

### 17. QM-03-017 · D2 2.2 · Beginner · 기억 · doc-verified

In LIVRPS strength ordering, which arc is the weakest?

> LIVRPS 강도 순서에서 가장 약한 아크는 무엇입니까?

- **A.** Payloads (P) / 페이로드(Payloads, P)
  - [오답 · 함정: 마지막에 로드되니 가장 약하다] 페이로드는 P로 레퍼런스보다 약하지만, 그보다 더 약한 아크가 하나 있습니다.
- **B.** Local opinions (L) / 로컬(Local) 오피니언, L
  - [오답 · 함정: L이 맨 앞이라 약하다] 순서는 강한 것부터 적습니다. L은 가장 강합니다.
- **C.** References (R) / 레퍼런스(References, R)
  - [오답 · 함정: 가져온 원본이 가장 약하다] 레퍼런스(R)는 페이로드와 스페셜라이즈보다 강합니다.
- **D.** Specializes (S) / 스페셜라이즈(S) ✅
  - [정답] LIVRPS의 마지막 S, 스페셜라이즈가 가장 약합니다. 어디서든 덮어쓸 수 있는 기본값을 주는 아크입니다.

<details><summary>종합 해설</summary>

정답: D. 가장 약한 아크는 스페셜라이즈(S)입니다.  
  
왜 그런가요?  
LIVRPS는 강한 순서로 Local, Inherits, VariantSets, References, Payloads, Specializes입니다. 스페셜라이즈는 다른 어떤 아크나 로컬 값도 덮어쓸 수 있도록 가장 약하게 설계되었습니다.  
  
기억 팁: L이 가장 강하고 S가 가장 약하다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 18. QM-03-018 · D2 2.2 · Intermediate · 적용 · 심화 · code-verified

/Q inherits the class /_C, which sets x = 5.0. /Q also has a loaded payload whose prim sets x = 2.0. There is no local opinion. What does this code print?

> /Q는 x = 5.0을 적은 클래스 /_C를 인헤릿(inherits)합니다. /Q에는 페이로드(payload)도 로드되어 있고, 그 페이로드의 프림(prim)은 x = 2.0을 적었습니다. 로컬 오피니언은 없습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
heavy = Sdf.Layer.CreateAnonymous("heavy.usda")
heavy.ImportFromString('#usda 1.0\n(defaultPrim="H")\ndef "H" {\n    double x = 2\n}')
stage = Usd.Stage.CreateInMemory()
c = stage.CreateClassPrim("/_C")
c.CreateAttribute("x", Sdf.ValueTypeNames.Double).Set(5.0)
q = stage.DefinePrim("/Q")
q.GetInherits().AddInherit("/_C")
q.GetPayloads().AddPayload(heavy.identifier)
print(q.GetAttribute("x").Get())
```

- **A.** 2.0
  - [오답 · 함정: 직접 불러온 데이터가 이긴다] 페이로드(P)는 인헤릿(I)보다 약합니다. 로드되어 있어도 강도는 바뀌지 않습니다.
- **B.** 7.0
  - [오답 · 함정: 오피니언을 더한다] 컴포지션은 값을 더하지 않습니다. 가장 강한 오피니언 하나만 선택됩니다.
- **C.** 5.0 ✅
  - [정답] LIVRPS에서 인헤릿(I)이 페이로드(P)보다 강합니다. 로컬 값이 없으므로 클래스의 5.0이 최종 값입니다.
- **D.** None
  - [오답 · 함정: 충돌하면 값이 사라진다] 오피니언이 충돌해도 값이 사라지지 않습니다. 강도 순서로 하나가 선택됩니다.

<details><summary>종합 해설</summary>

정답: C. 인헤릿이 페이로드보다 강하므로 5.0입니다.  
  
왜 그런가요?  
같은 프로퍼티에 오피니언이 여러 개면 가장 강한 하나가 이깁니다. LIVRPS에서 I는 P보다 앞이므로 클래스의 값이 페이로드 값을 이깁니다.  
  
기억 팁: I는 V·R·P보다 강하다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 19. QM-03-019 · D2 2.2 · Advanced · 분석 · doc-verified

In asset.usda, /Robot authors speed = 1.5 directly and also has a 'mode' variant set whose selected variant 'safe' sets speed = 0.5. A shot references asset.usda. What does the shot report for speed?

> asset.usda의 /Robot은 speed = 1.5를 직접 적었고, 'mode' 배리언트 세트의 선택된 배리언트 'safe'에서도 speed = 0.5를 적었습니다. 샷이 asset.usda를 레퍼런스(reference)합니다. 샷에서 speed는 얼마입니까?

- **A.** 1.5, because inside the asset the local opinion beats its variant / 1.5. 에셋 안에서 로컬 오피니언이 배리언트를 이긴다 ✅
  - [정답] 에셋 안쪽부터 판단합니다. 에셋 레이어 스택에서 직접 적은 값(L)이 배리언트(V)보다 강하므로 1.5가 에셋의 결과이고, 샷에는 다른 값이 없습니다.
- **B.** 0.5, because a selected variant always beats a referenced value / 0.5. 선택된 배리언트는 레퍼런스된 값을 항상 이긴다
  - [오답 · 함정: V가 R보다 강하니 무조건 이긴다] V > R은 같은 프림에서 아크끼리 비교할 때입니다. 여기서는 에셋 안에서 L과 V를 먼저 비교합니다.
- **C.** 0.5, because the variant was authored later in the file / 0.5. 배리언트가 파일에서 더 나중에 적혔다
  - [오답 · 함정: 나중에 적힌 것이 이긴다] 파일 안의 작성 순서는 강도와 관계없습니다. 강도는 어떤 방식으로 들어왔는지로 정해집니다.
- **D.** 1.0, because the two opinions are averaged inside the asset / 1.0. 에셋 안에서 두 오피니언의 평균을 낸다
  - [오답 · 함정: 충돌하면 평균] 컴포지션은 값을 합치거나 평균내지 않습니다. 가장 강한 하나만 선택합니다.

<details><summary>종합 해설</summary>

정답: A. 에셋 안에서 로컬(1.5)이 배리언트(0.5)를 이기고, 그 결과가 샷까지 전달됩니다.  
  
왜 그런가요?  
아크 안에 또 아크가 있으면 안쪽부터 판단합니다. 에셋 안에서는 직접 적은 값(L)이 배리언트(V)보다 강하므로 1.5가 이기고, 바깥 샷에서는 그 에셋 전체가 R 한 칸으로 보입니다. 샷에 로컬 값이 없으므로 최종 값은 1.5입니다.  
  
기억 팁: 중첩되면 안쪽 승자부터.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### 20. QM-03-020 · D2 2.3 · Intermediate · 적용 · doc-verified

A digital twin of a cell must be shown either 'as built' or 'as planned', switchable per review, without copying the whole cell into two files. Which arc fits best?

> 셀의 디지털 트윈을 리뷰마다 '실제 시공 상태' 또는 '계획 상태'로 전환해 보여야 하며, 셀 전체를 두 파일로 복사하고 싶지 않습니다. 어느 아크가 가장 알맞습니까?

- **A.** A payload that loads the planned state only on demand / 계획 상태를 필요할 때만 로드하는 페이로드 하나를 둔다
  - [오답 · 함정: 전환 = 로드 제어] 페이로드는 로드 여부를 정할 뿐 '둘 중 하나 선택'을 표현하지 않습니다.
- **B.** Specializes from an 'as built' class prim in the cell / 셀 안의 '시공 상태' 클래스 프림에서 스페셜라이즈한다
  - [오답 · 함정: 기본값 = 대안] 스페셜라이즈는 덮어쓸 수 있는 약한 기본값을 줍니다. 이름 있는 대안 사이의 전환에는 맞지 않습니다.
- **C.** A variant set with asBuilt and asPlanned variants / asBuilt·asPlanned 배리언트를 둔 배리언트 세트 ✅
  - [정답] 여러 대안 중 하나를 고르는 요구는 배리언트 세트로 표현합니다. 공통 부분은 밖에 두고 다른 부분만 각 배리언트에 둡니다.
- **D.** A sublayer for each state, both always in the stack / 상태마다 서브레이어를 두고 두 개 모두 항상 스택에 둔다
  - [오답 · 함정: 레이어를 쌓으면 전환된다] 두 서브레이어를 모두 쌓으면 강도에 따라 섞일 뿐 하나를 고르는 구조가 아닙니다.

<details><summary>종합 해설</summary>

정답: C. '여러 대안 중 선택'은 배리언트 세트로 표현합니다.  
  
왜 그런가요?  
요구사항 키워드를 구조로 번역합니다. '색상/모듈/LOD 등 여러 대안 중 선택'은 배리언트 세트, '무거운 디테일을 선택적으로 로드'는 페이로드, '여러 팀이 같은 경로에 작업'은 서브레이어입니다.  
  
기억 팁: 고르기 = 배리언트.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트'

</details>

### 21. QM-03-021 · D2 2.4 · Intermediate · 적용 · 심화 · code-verified

The stage is opened with LoadNone, and /Cell/Line has a payload to a layer containing /Line/Conveyor. What does this code print?

> 스테이지를 LoadNone으로 열었고, /Cell/Line에는 /Line/Conveyor를 담은 레이어로 가는 페이로드(payload)가 있습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
heavy = Sdf.Layer.CreateAnonymous("line.usda")
heavy.ImportFromString('#usda 1.0\n(defaultPrim="Line")\ndef Xform "Line" {\n    def Mesh "Conveyor" {\n    }\n}')
root = Sdf.Layer.CreateAnonymous("cell.usda")
stage = Usd.Stage.Open(root, Usd.Stage.LoadNone)
line = stage.DefinePrim("/Cell/Line")
line.GetPayloads().AddPayload(heavy.identifier)
before = (line.IsLoaded(), stage.GetPrimAtPath("/Cell/Line/Conveyor").IsValid())
stage.Load("/Cell/Line")
after = (line.IsLoaded(), stage.GetPrimAtPath("/Cell/Line/Conveyor").IsValid())
print(*before, "/", *after)
```

- **A.** True True / True True
  - [오답 · 함정: 페이로드는 항상 로드된다] 기본 Open은 모두 로드하지만, 이 스테이지는 LoadNone으로 열었으므로 처음에는 로드되지 않습니다.
- **B.** False True / True True
  - [오답 · 함정: 언로드해도 자식은 보인다] 페이로드 안의 Conveyor는 로드 전에는 스테이지에 없습니다. 첫 줄의 두 번째 값도 False입니다.
- **C.** False False / False False
  - [오답 · 함정: Load는 다시 열어야 적용된다] stage.Load()는 열린 스테이지에 바로 적용됩니다. 호출 뒤에는 둘 다 True입니다.
- **D.** False False / True True ✅
  - [정답] LoadNone이라 처음에는 Line이 로드되지 않고 Conveyor도 없습니다. stage.Load("/Cell/Line") 뒤에는 로드되어 Conveyor가 나타납니다.

<details><summary>종합 해설</summary>

정답: D. LoadNone이면 처음엔 로드되지 않고, stage.Load() 뒤에 페이로드 내용이 나타납니다.  
  
왜 그런가요?  
Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 엽니다. 이후 stage.Load('/Cell/Line')처럼 필요한 것만 로드하면 그 안의 자식 프림이 스테이지에 나타납니다.  
  
기억 팁: LoadNone → 필요한 것만 Load.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### 22. QM-03-022 · D2 2.4 · Intermediate · 이해 · doc-verified

In one layer, /Library/Bolt is defined once, and /Cell/Bolt_01 to /Cell/Bolt_20 each reference it with </Library/Bolt> (no file path). What happens when /Library/Bolt's thread pitch is edited?

> 한 레이어에 /Library/Bolt가 한 번 정의되어 있고, /Cell/Bolt_01~/Cell/Bolt_20이 각각 파일 경로 없이 </Library/Bolt>로 이를 레퍼런스(reference)합니다. /Library/Bolt의 나사 피치를 수정하면 어떻게 됩니까?

- **A.** All 20 bolts show the new pitch unless one of them overrides it / 각 볼트가 따로 덮어쓰지 않았다면 20개 모두 새 피치를 보인다 ✅
  - [정답] 파일 경로 없이 쓴 레퍼런스는 같은 레이어 안의 프림을 가져오는 내부 레퍼런스입니다. 원본이 바뀌면 이를 가져오는 모든 프림에 반영됩니다.
- **B.** Nothing changes, because each bolt received a copy at authoring time / 작성 시점에 각 볼트가 사본을 받았으므로 아무것도 바뀌지 않는다
  - [오답 · 함정: 레퍼런스 = 복사] 레퍼런스는 복사가 아니라 합성 연결입니다. 원본이 바뀌면 결과도 바뀝니다.
- **C.** An error, because a reference must always name another file / 레퍼런스는 반드시 다른 파일을 가리켜야 하므로 오류가 난다
  - [오답 · 함정: 레퍼런스는 외부 파일만] 같은 레이어 안의 프림을 가리키는 내부 레퍼런스도 정상적인 방식입니다.
- **D.** Only Bolt_01 changes, because it was the first to reference the library / 처음 레퍼런스한 Bolt_01만 바뀐다
  - [오답 · 함정: 처음 연결한 것만 따라간다] 레퍼런스 순서와 관계없이 모든 볼트가 같은 원본을 합성합니다.

<details><summary>종합 해설</summary>

정답: A. 내부 레퍼런스도 연결이므로 원본 수정이 모든 볼트에 반영됩니다.  
  
왜 그런가요?  
레퍼런스는 다른 파일뿐 아니라 같은 레이어 안의 프림도 가져올 수 있습니다(내부 레퍼런스). 원본을 고치면 그 프림을 가져오는 모든 위치가 바뀌고, 각 볼트에 직접 적은 더 강한 값만 예외가 됩니다.  
  
기억 팁: 레퍼런스 = 복사가 아닌 연결.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기', 핵심 용어

</details>

### 23. QM-03-023 · D2 2.5 · Beginner · 기억 · doc-verified

What is a sparse override?

> 희소 오버라이드(sparse override)란 무엇입니까?

- **A.** A copy of the whole asset with the changed values edited in / 바뀐 값을 고쳐 넣은 에셋 전체의 사본
  - [오답 · 함정: 오버라이드 = 사본] 전체 사본은 원본이 업데이트되어도 따라가지 못합니다. 희소 오버라이드는 사본을 만들지 않습니다.
- **B.** An override that is applied only on some frames of an animation / 애니메이션의 일부 프레임에만 적용되는 오버라이드
  - [오답 · 함정: sparse = 드문드문한 시간] 희소(sparse)는 시간이 아니라 '필요한 값만'이라는 뜻입니다.
- **C.** A minimal opinion that writes only the values you need to change / 바꿔야 하는 값만 적는 최소한의 오피니언 ✅
  - [정답] 희소 오버라이드는 바꿀 값만 내 레이어에 적습니다. 원본이 업데이트되어도 내가 바꾼 부분만 유지되고 나머지는 원본을 따릅니다.
- **D.** An override that is automatically deleted after the next publish / 다음 퍼블리시 후 자동으로 삭제되는 오버라이드
  - [오답 · 함정: 임시 변경] 희소 오버라이드는 레이어에 남는 오피니언입니다. 자동으로 사라지지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 희소 오버라이드는 필요한 값만 덮어쓰는 최소한의 오피니언입니다.  
  
왜 그런가요?  
비파괴 협업에서는 원본 에셋을 고치지 않고, 내 레이어에 over로 필요한 부분만 적습니다. 그래서 원본이 바뀌어도 내가 바꾼 값만 유지되고 나머지 업데이트는 자연스럽게 반영됩니다.  
  
기억 팁: 필요한 것만 덮어쓴다.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### 24. QM-03-024 · D2 2.5 · Intermediate · 분석 · doc-verified

To move one robot for a single shot, an artist opens the shared robot asset file and edits its position there. What is the main problem?

> 한 샷에서 로봇 하나를 옮기려고, 아티스트가 공유 로봇 에셋 파일을 열어 그 안의 위치를 고쳤습니다. 주된 문제는 무엇입니까?

- **A.** Position values cannot be stored inside shared asset files at all / 위치 값은 공유 에셋 파일 안에는 아예 저장할 수 없다
  - [오답 · 함정: 에셋에는 위치가 없다] 에셋 파일에도 변환 값을 적을 수 있습니다. 문제는 '어디에' 적었느냐입니다.
- **B.** The edit will be lost, because assets are reloaded read-only / 에셋은 읽기 전용으로 다시 로드되므로 수정이 사라진다
  - [오답 · 함정: 에셋은 수정해도 반영되지 않는다] 저장된 수정은 반영됩니다. 오히려 그래서 다른 곳까지 영향을 받습니다.
- **C.** The robot will appear twice, once at each of the positions / 로봇이 옛 위치와 새 위치에 하나씩, 두 번 나타난다
  - [오답 · 함정: 수정하면 사본이 생긴다] 위치를 고친다고 프림이 복제되지 않습니다. 같은 프림의 값이 바뀔 뿐입니다.
- **D.** Every shot using the asset changes, against the owner's plans / 에셋을 쓰는 모든 샷이 바뀌고 소유 팀 작업과 충돌한다 ✅
  - [정답] 원본을 직접 고치면 비파괴 원칙이 깨집니다. 모든 사용처에 퍼지고, 소유 팀이 다음 버전을 내면 내 수정이 덮어써질 수도 있습니다.

<details><summary>종합 해설</summary>

정답: D. 원본을 고치면 모든 사용처에 영향이 퍼지고 소유권이 깨집니다.  
  
왜 그런가요?  
비파괴 협업은 남의 원본 파일을 고치지 않고 내 레이어에 내 오피니언만 적는 방식입니다. 한 샷의 위치 변경은 그 샷의 layout 레이어에 over로 적어야 다른 샷과 에셋 팀에 영향을 주지 않습니다.  
  
기억 팁: 남의 파일은 읽기만, 내 변경은 내 레이어에.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란', 2단계 '희소(sparse) 오버라이드'

</details>

### 25. QM-03-025 · D2 2.6 · Beginner · 이해 · doc-verified

A prim's 'gripper' variant set has 'suction' selected. What happens to the opinions inside the 'magnetic' variant?

> 프림의 'gripper' 배리언트 세트에서 'suction'이 선택되어 있습니다. 'magnetic' 배리언트 안의 오피니언은 어떻게 됩니까?

- **A.** They are merged with 'suction', and the stronger value wins / 'suction'과 합쳐지고 더 강한 값이 이긴다
  - [오답 · 함정: 모든 배리언트가 합성된다] 한 세트에서는 선택된 배리언트 하나만 기여합니다. 다른 배리언트는 경쟁하지 않습니다.
- **B.** They do not reach the stage, but stay in the layer / 스테이지에 반영되지 않지만 레이어에는 남아 있다 ✅
  - [정답] 선택되지 않은 배리언트의 오피니언은 합성에 참여하지 않습니다. 하지만 레이어에 남아 있어 선택을 바꾸면 다시 쓰입니다.
- **C.** They are deleted from the layer when 'suction' is selected / 'suction'을 선택하는 순간 레이어에서 삭제된다
  - [오답 · 함정: 선택 = 나머지 삭제] 선택은 메타데이터 오피니언일 뿐입니다. 다른 배리언트 내용은 지워지지 않습니다.
- **D.** They act as weak defaults wherever 'suction' has no value / 'suction'에 값이 없는 곳에서 약한 기본값으로 쓰인다
  - [오답 · 함정: 미선택 배리언트 = 기본값] 미선택 배리언트는 기본값 역할도 하지 않습니다. 약한 기본값이 필요하면 다른 구조를 씁니다.

<details><summary>종합 해설</summary>

정답: B. 선택되지 않은 배리언트는 스테이지에 기여하지 않지만 레이어에는 남습니다.  
  
왜 그런가요?  
배리언트 세트는 세트마다 한 번에 하나만 선택됩니다. 나머지 배리언트의 내용은 보이지 않지만 사라지지 않으므로, 선택을 바꾸면 그 내용이 다시 적용됩니다.  
  
기억 팁: 선택 = 하나만 보임, 나머지는 보관.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트', 5단계 '선택을 바꾸면 자식 프림 구성도 바뀐다'

</details>

### 26. QM-03-026 · D2 2.6 · Advanced · 분석 · doc-verified

A robot model needs 3 gripper types and 4 paint colors, and any gripper may be combined with any color. How should the variants be organized?

> 로봇 모델에 그리퍼 3종과 도장 색 4종이 필요하고, 어떤 그리퍼와 어떤 색이든 조합할 수 있어야 합니다. 배리언트를 어떻게 구성해야 합니까?

- **A.** Two variant sets, 'gripper' (3) and 'color' (4) / gripper(3개)와 color(4개) 두 배리언트 세트를 둔다 ✅
  - [정답] 한 프림에 여러 배리언트 세트를 둘 수 있고 세트마다 따로 선택합니다. 3 + 4개의 배리언트로 12가지 조합을 모두 표현합니다.
- **B.** One variant set with 12 variants, one per combination / 조합마다 하나씩, 배리언트 12개를 가진 배리언트 세트 하나
  - [오답 · 함정: 조합마다 배리언트] 동작은 하지만 그리퍼나 색이 하나 늘 때마다 조합 수만큼 배리언트를 만들고 같은 내용을 반복해야 합니다.
- **C.** One set for grippers; colors as 4 copies of the robot file / 그리퍼는 세트 하나로, 색은 로봇 파일 사본 4개로
  - [오답 · 함정: 대안 = 파일 사본] 파일 사본은 공통 부분을 고칠 때 모두 따로 수정해야 합니다. 색도 배리언트로 표현하는 것이 맞습니다.
- **D.** Select two variants at once in a single 'config' set / 'config' 세트 하나에서 배리언트 두 개를 동시에 선택한다
  - [오답 · 함정: 한 세트에서 여러 개 선택] 한 세트에서는 한 번에 하나만 선택할 수 있습니다. 독립된 선택은 세트를 나눠야 합니다.

<details><summary>종합 해설</summary>

정답: A. 독립적인 선택은 배리언트 세트를 나눠 표현합니다.  
  
왜 그런가요?  
한 프림에 그리퍼, 색상, LOD처럼 여러 배리언트 세트를 둘 수 있고 세트마다 하나씩 선택합니다. 독립된 두 선택을 한 세트에 몰아넣으면 조합 수만큼 배리언트가 늘고 같은 내용이 중복됩니다.  
  
기억 팁: 독립된 선택마다 세트 하나.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### 27. QM-03-027 · D2 2.7 · Beginner · 기억 · doc-verified

Which Python call tells you whether an attribute's value comes from its default, its time samples, or the schema fallback?

> 어트리뷰트 값이 기본값, 타임 샘플, 스키마 폴백 중 어디서 왔는지 알려 주는 Python 호출은 무엇입니까?

- **A.** attr.GetPropertyStack()
  - [오답 · 함정: 출처 레이어 = 값 종류] GetPropertyStack은 어느 레이어의 스펙이 기여하는지 보여 줍니다. 값의 종류(기본값/샘플/폴백)는 따로 확인합니다.
- **B.** stage.GetRootLayer()
  - [오답 · 함정: 루트 레이어에 답이 있다] 루트 레이어 객체만 돌려줄 뿐, 특정 어트리뷰트 값의 출처 종류를 알려 주지 않습니다.
- **C.** attr.GetResolveInfo() ✅
  - [정답] GetResolveInfo()는 값이 기본값, 타임 샘플, 폴백 중 어디서 왔는지 알려 줍니다. 타임 샘플과 기본값 혼동을 진단할 때 유용합니다.
- **D.** prim.GetPrimStack()
  - [오답 · 함정: 프림 스택 = 값 출처] GetPrimStack은 프림에 기여하는 스펙 목록입니다. 어트리뷰트 값의 종류는 알려 주지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 값이 어떤 종류의 소스에서 왔는지는 GetResolveInfo()로 확인합니다.  
  
왜 그런가요?  
진단 도구는 역할이 다릅니다. GetPrimStack()/GetPropertyStack()은 기여하는 스펙(레이어) 목록을 강한 순서로 보여 주고, GetResolveInfo()는 그 값이 기본값·타임 샘플·폴백 중 무엇인지 알려 줍니다.  
  
기억 팁: 어느 레이어? → Stack, 어떤 종류? → ResolveInfo.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구', 핵심 용어

</details>

### 28. QM-03-028 · D2 2.7 · Intermediate · 분석 · doc-verified

You authored a new color on /Cell/Robot_05 in your layer, which participates in the stage, but the robot and its children are missing from stage.Traverse(). What should you check first?

> 스테이지에 포함된 내 레이어에서 /Cell/Robot_05에 새 색을 작성했지만, 로봇과 그 자식이 stage.Traverse()에 나오지 않습니다. 무엇을 먼저 확인해야 합니까?

- **A.** Whether your layer is saved in .usdc instead of .usda / 내 레이어가 .usda가 아니라 .usdc로 저장되었는지
  - [오답 · 함정: 포맷이 표시를 막는다] 포맷은 합성 결과에 영향을 주지 않습니다. 프림이 통째로 빠진 원인이 될 수 없습니다.
- **B.** Whether a stronger layer set active = false on Robot_05 / 더 강한 레이어가 Robot_05를 비활성화했는지 ✅
  - [정답] active = false이면 프림과 하위 계층이 합성 결과에서 비활성화되어 Traverse()에 나오지 않습니다. 경로/활성 상태 확인 단계에 해당합니다.
- **C.** Whether the color attribute needs time samples instead of a default / 색 어트리뷰트에 기본값 대신 타임 샘플이 필요한지
  - [오답 · 함정: 값 종류 문제] 값 종류는 프로퍼티 값에만 영향을 줍니다. 프림 자체가 사라지는 현상과 관계없습니다.
- **D.** Whether the renderer supports the color's value type / 현재 렌더러가 그 색의 값 타입을 지원하는지
  - [오답 · 함정: 렌더러가 프림을 숨긴다] Traverse()는 스테이지 질의이고 렌더러와 무관합니다. 렌더러 지원 여부로 목록이 바뀌지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 프림과 자식이 통째로 빠지면 active = false 같은 활성 상태를 먼저 의심합니다.  
  
왜 그런가요?  
진단 순서의 마지막 단계는 경로와 활성 상태입니다. 더 강한 레이어가 active = false를 적으면 내 오피니언은 그대로 있어도 프림과 하위 계층이 합성 결과에서 비활성화되어 Traverse()에 나타나지 않습니다.  
  
기억 팁: 프림이 통째로 없다 → 경로·active 확인.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### 29. QM-03-029 · D2 2.7 · Advanced · 적용 · 심화 · code-verified

shot.usda has subLayers = [fix.usda, base.usda], and both set /R.speed (fix 2.0, base 1.0). What does this code print?

> shot.usda의 subLayers = [fix.usda, base.usda]이고, 두 레이어 모두 /R.speed를 적었습니다(fix 2.0, base 1.0). 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
base = Sdf.Layer.CreateAnonymous("base.usda")
fix = Sdf.Layer.CreateAnonymous("fix.usda")
root = Sdf.Layer.CreateAnonymous("shot.usda")
root.subLayerPaths = [fix.identifier, base.identifier]
stage = Usd.Stage.Open(root)
for layer, value in ((base, 1.0), (fix, 2.0)):
    stage.SetEditTarget(layer)
    stage.OverridePrim("/R").CreateAttribute("speed", Sdf.ValueTypeNames.Double).Set(value)
attr = stage.GetPrimAtPath("/R").GetAttribute("speed")
print([s.layer.GetDisplayName() for s in attr.GetPropertyStack()], attr.Get())
```

- **A.** ['base.usda', 'fix.usda'] 1.0
  - [오답 · 함정: 목록 뒤쪽이 강하다] subLayers 목록에서 앞에 적힌 것이 강합니다. base.usda가 가장 강하지 않습니다.
- **B.** ['base.usda', 'fix.usda'] 2.0
  - [오답 · 함정: 스택은 약한 순서] GetPropertyStack은 강한 순서로 나옵니다. 값은 맞지만 목록 순서가 반대입니다.
- **C.** ['fix.usda'] 2.0
  - [오답 · 함정: 이긴 스펙만 나온다] 프로퍼티 스택은 기여하는 모든 스펙을 보여 줍니다. 진 쪽도 목록에 남습니다.
- **D.** ['fix.usda', 'base.usda'] 2.0 ✅
  - [정답] 목록에서 앞의 fix.usda가 더 강해 맨 앞에 나오고, 값도 2.0입니다. base.usda도 기여하므로 두 번째로 나옵니다.

<details><summary>종합 해설</summary>

정답: D. GetPropertyStack()은 기여하는 스펙을 강한 순서로 모두 보여 주며, 맨 앞이 최종 값의 출처입니다.  
  
왜 그런가요?  
subLayers 목록에서 앞에 적힌 레이어가 강합니다. GetPropertyStack()은 오피니언을 준 위치를 강한 순서로 나열하므로 fix.usda, base.usda 순이고, 맨 앞의 값 2.0이 스테이지 값입니다. 내 값이 보이지 않을 때 이 목록에서 더 강한 오피니언을 찾습니다.  
  
기억 팁: 스택의 맨 앞 = 이긴 값.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 4단계 '더 강한 오피니언과 편집 대상'

</details>

### 30. QM-03-030 · D3 3.1 · Beginner · 기억 · doc-verified

A shot has subLayers = [sim_setup.usda, lighting.usda, layout.usda]. Which layer is strongest among the three?

> 샷의 subLayers = [sim_setup.usda, lighting.usda, layout.usda]입니다. 세 레이어 중 가장 강한 것은 무엇입니까?

- **A.** sim_setup.usda, because it is listed first / 목록의 첫 번째인 sim_setup.usda ✅
  - [정답] subLayers 목록에서 앞에 있을수록 강합니다. 충돌 시 이겨야 할 워크스트림을 앞에 둡니다.
- **B.** layout.usda, because it is listed last and applied last / 마지막에 적용되는 layout.usda
  - [오답 · 함정: 마지막 적용이 이긴다] 서브레이어는 나중에 적용되어 이기는 구조가 아닙니다. 목록 앞쪽이 강합니다.
- **C.** lighting.usda, because it sits in the middle of the stack / 스택 가운데에 있는 lighting.usda
  - [오답 · 함정: 가운데가 기준] 가운데 위치는 특별하지 않습니다. 강도는 앞에서부터 차례로 약해집니다.
- **D.** Whichever layer was saved most recently / 가장 최근에 저장된 레이어
  - [오답 · 함정: 최신 저장이 이긴다] 저장 시각은 강도와 관계없습니다. 서브레이어 순서를 작업 순서로 오해한 것입니다.

<details><summary>종합 해설</summary>

정답: A. 서브레이어 목록의 첫 번째(sim_setup.usda)가 가장 강합니다.  
  
왜 그런가요?  
워크스트림 레이어를 배치할 때 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다. 목록 순서는 작업 순서나 저장 시각과 관계없습니다.  
  
기억 팁: subLayers는 위(앞)가 이긴다.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### 31. QM-03-031 · D3 3.1 · Intermediate · 적용 · doc-verified

Layout and lighting artists both save their edits into the same shot.usda file and keep losing each other's changes. What is the best structural fix?

> 레이아웃 아티스트와 조명 아티스트가 같은 shot.usda 파일에 각자 수정 사항을 저장해 서로의 변경을 자꾸 잃습니다. 가장 좋은 구조적 해결책은 무엇입니까?

- **A.** Add a new sublayer every time either team makes a fix / 어느 팀이든 수정할 때마다 새 서브레이어를 추가한다
  - [오답 · 함정: 수정마다 레이어] 이력과 워크스트림을 혼동한 방법입니다. 레이어가 수십 개로 늘어 책임을 알 수 없게 됩니다.
- **B.** Give each workstream its own sublayer that only that team writes / 워크스트림마다 그 팀만 쓰는 서브레이어를 하나씩 둔다 ✅
  - [정답] 팀별 레이어를 두면 서로의 파일을 덮어쓰지 않고 병렬로 작업할 수 있습니다. 소유자도 분명해집니다.
- **C.** Have the teams take turns, editing shot.usda on alternate days / 두 팀이 하루씩 번갈아 shot.usda를 수정한다
  - [오답 · 함정: 시간 나누기로 해결] 충돌은 줄지만 병렬 작업이 불가능해집니다. 구조 문제를 일정으로 덮는 방법입니다.
- **D.** Merge both teams' work into one person's layer at the end of each day / 매일 저녁 두 팀의 작업을 한 사람의 레이어로 합친다
  - [오답 · 함정: 사람이 수동으로 합친다] 수동 병합은 실수와 병목을 만듭니다. 컴포지션이 이 일을 하도록 레이어를 나누는 것이 맞습니다.

<details><summary>종합 해설</summary>

정답: B. 워크스트림마다 소유 레이어를 하나씩 두는 것이 해결책입니다.  
  
왜 그런가요?  
먼저 각 팀의 책임을 정하고, 워크스트림마다 서브레이어를 하나씩 둡니다. 여러 팀이 하나의 레이어를 공동 편집하는 것은 대표적인 실수입니다.  
  
기억 팁: 팀 하나 = 레이어 하나.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### 32. QM-03-032 · D3 3.2 · Beginner · 기억 · doc-verified

In a robot-cell workflow diagram, which box is a consumer?

> 로봇 셀 워크플로 다이어그램에서 소비자(consumer)에 해당하는 상자는 무엇입니까?

- **A.** The CAD team that exports the robot model / 로봇 모델을 내보내는 CAD 팀
  - [오답 · 함정: 시작점 = 소비자] CAD 팀은 데이터를 만들어 내보내는 생산자(producer)입니다.
- **B.** robot_asset.usd, the published file / 퍼블리시된 파일 robot_asset.usd
  - [오답 · 함정: 파일 = 소비자] 파일은 생산자와 소비자 사이를 오가는 산출물(artifact)입니다.
- **C.** The usdchecker validation step / usdchecker 검증 단계
  - [오답 · 함정: 검사 = 소비자] 검증 단계는 다이어그램의 검사(check) 요소입니다. 데이터를 최종 사용하는 쪽이 아닙니다.
- **D.** The simulator that loads the cell for testing / 셀을 불러와 시험하는 시뮬레이터 ✅
  - [정답] 시뮬레이터는 산출물을 받아 사용하는 소비자입니다. 리뷰 툴이나 고객사도 소비자가 될 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 데이터를 받아 사용하는 시뮬레이터가 소비자입니다.  
  
왜 그런가요?  
좋은 다이어그램은 생산자(CAD 팀, 변환 툴), 산출물(파일), 소비자(시뮬레이터, 리뷰 툴, 고객사), 검사(usdchecker, 단위 확인)를 구분해 보여 줍니다.  
  
기억 팁: 만든다 = 생산자, 받는다 = 소비자.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자'

</details>

### 33. QM-03-033 · D3 3.2 · Intermediate · 적용 · doc-verified

Which arrow label in a CAD-to-simulator workflow diagram is the most useful?

> CAD에서 시뮬레이터로 가는 워크플로 다이어그램에서 가장 유용한 화살표 라벨은 무엇입니까?

- **A.** "USD file, exported by the CAD team" / "USD 파일, CAD 팀이 내보냄"
  - [오답 · 함정: 포맷과 보낸 사람이면 충분] 'USD 파일'과 보낸 팀만으로는 무엇이 넘어가는지, 재질과 조인트가 살아남는지 알 수 없습니다.
- **B.** "export, then import, then review" / "내보내기, 가져오기, 그다음 리뷰"
  - [오답 · 함정: 동작 이름이면 충분] 어떤 동작인지만 적으면 무엇이 이동하는지 알 수 없습니다. 내용과 조건이 빠졌습니다.
- **C.** "meshes, joints, mass; m, Z-up" / "메시, 조인트, 질량; m, Z-up" ✅
  - [정답] 화살표 라벨에는 무엇이 이동하는지(형상, 조인트, 질량)와 단위·축 같은 조건을 적습니다. 문제가 생긴 지점을 추적하기 쉬워집니다.
- **D.** "step 3 of 7, due on Friday" / "7단계 중 3단계, 금요일 마감"
  - [오답 · 함정: 순서 번호면 충분] 단계 번호는 순서만 알려 줍니다. 전달되는 데이터의 내용은 알 수 없습니다.

<details><summary>종합 해설</summary>

정답: C. 화살표 라벨에는 '무엇이 이동하는가'를 적습니다.  
  
왜 그런가요?  
화살표 라벨은 형상, 재질, 조인트, 단위처럼 실제로 넘어가는 내용을 보여 줘야 합니다. 상자에 포맷 이름만 적는 것은 대표적인 나쁜 예입니다.  
  
기억 팁: 화살표 = 무엇이 넘어가는가.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### 34. QM-03-034 · D3 3.3 · Intermediate · 이해 · doc-verified

Why should a prim not be named Robot_v3 to mark its release?

> 릴리스를 표시하려고 프림 이름을 Robot_v3로 지으면 안 되는 이유는 무엇입니까?

- **A.** Prim names may not contain underscore characters / 프림 이름에는 밑줄(_) 문자를 쓸 수 없다
  - [오답 · 함정: 밑줄 금지] 프림 이름에는 영문자, 숫자, 밑줄을 쓸 수 있습니다. 문제는 문자 규칙이 아닙니다.
- **B.** Prim names may not end with a digit like 3 / 프림 이름은 3 같은 숫자로 끝날 수 없다
  - [오답 · 함정: 숫자로 끝나면 안 된다] 규칙은 숫자로 '시작'하지 않는 것입니다. 숫자로 끝나는 이름은 유효합니다.
- **C.** USD reads 'v3' as a variant selection / USD가 'v3'를 배리언트 선택으로 읽는다
  - [오답 · 함정: 이름 속 버전 = 배리언트] 프림 이름은 그냥 이름입니다. USD가 이름 일부를 배리언트로 해석하지 않습니다.
- **D.** Each release changes the path and breaks overrides / 릴리스마다 경로가 바뀌어 오버라이드가 깨진다 ✅
  - [정답] 프림 경로는 하위 팀이 의존하는 인터페이스입니다. 버전을 이름에 넣으면 버전업마다 경로가 바뀌어 오버라이드와 릴레이션십 타깃이 끊깁니다.

<details><summary>종합 해설</summary>

정답: D. 버전을 프림 이름에 넣으면 릴리스마다 경로가 바뀌어 인터페이스가 깨집니다.  
  
왜 그런가요?  
에셋 정체성, 씬 배치, 릴리스 식별자는 서로 다른 이름입니다. 릴리스 식별자(v1.4.0 등)는 assetInfo나 버전 관리 시스템에 기록하고, 프림 경로는 안정적으로 유지합니다.  
  
기억 팁: 버전은 이름이 아니라 기록에.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 5단계 '버전 번호는 이름에 넣지 않는다'

</details>

### 35. QM-03-035 · D3 3.4 · Beginner · 기억 · doc-verified

What is a pinned reference?

> 고정 참조(pinned reference)란 무엇입니까?

- **A.** A reference that always follows the newest approved release / 항상 최신 승인본을 자동으로 따라가는 참조
  - [오답 · 함정: 고정 = 최신 유지] 최신본을 따라가는 것은 유동(floating) 참조입니다. 시간이 지나면 내용이 바뀝니다.
- **B.** A reference to one specific release, such as v1.4.0 / v1.4.0처럼 특정 릴리스를 가리키는 참조 ✅
  - [정답] 고정 참조는 특정 릴리스를 명시적으로 가리킵니다. 시간이 지나도 같은 내용을 열 수 있어 재현에 필요합니다.
- **C.** A reference that cannot be overridden by stronger layers / 더 강한 레이어도 덮어쓸 수 없게 잠근 참조
  - [오답 · 함정: 고정 = 덮어쓰기 금지] 고정은 버전에 관한 말입니다. 강도 규칙과 덮어쓰기 가능 여부는 그대로입니다.
- **D.** A reference stored in the session layer so it is never saved / 저장되지 않도록 세션 레이어에만 둔 참조
  - [오답 · 함정: 고정 = 임시 보관] 세션 레이어와 관계없는 개념입니다. 고정 참조는 오히려 기록으로 남아야 합니다.

<details><summary>종합 해설</summary>

정답: B. 고정 참조는 특정 릴리스를 가리키는 참조입니다.  
  
왜 그런가요?  
편의를 위해서는 latest 같은 유동 경로를, 재현을 위해서는 robot/v1.4.0/robot.usd 같은 고정 경로나 식별자를 씁니다. 리뷰·납품 시점에는 고정된 버전을 기록해야 다시 열 수 있습니다.  
  
기억 팁: pinned = 핀으로 꽂아 둔 버전.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 2단계 '재현: 고정(pinned) 경로'

</details>

### 36. QM-03-036 · D3 3.4 · Advanced · 분석 · doc-verified

A delivery manifest pinned every layer version but did not list textures. A month later, re-rendering the delivery shows different surface details. What is the most likely cause?

> 납품 매니페스트에 모든 레이어 버전은 고정해 적었지만 텍스처는 적지 않았습니다. 한 달 뒤 다시 렌더링하니 표면 디테일이 달라졌습니다. 가장 가능성 높은 원인은 무엇입니까?

- **A.** Layers in .usdc drift slowly over time and must be re-pinned / .usdc 레이어는 시간이 지나며 조금씩 바뀌므로 다시 고정해야 한다
  - [오답 · 함정: 바이너리는 변한다] 파일은 스스로 바뀌지 않습니다. 고정된 레이어는 그대로입니다.
- **B.** The renderer randomizes textures unless a seed is stored / 시드를 저장하지 않으면 렌더러가 텍스처를 무작위로 바꾼다
  - [오답 · 함정: 렌더러 탓] 렌더러는 텍스처 내용을 임의로 바꾸지 않습니다. 입력 파일이 바뀐 것을 먼저 의심합니다.
- **C.** Textures are dependencies too, and theirs changed / 텍스처도 의존성인데, 고정되지 않은 텍스처 파일이 바뀌었다 ✅
  - [정답] 매니페스트에는 텍스처를 포함한 모든 의존성의 정확한 버전이 있어야 합니다. 텍스처가 빠지면 그 파일이 바뀌어도 알 수 없습니다.
- **D.** Pinning layers is not possible, so the layers changed / 레이어 고정은 불가능하므로 레이어가 바뀌었다
  - [오답 · 함정: 고정은 불가능하다] 레이어 버전은 고정 경로나 식별자로 고정할 수 있습니다. 문제는 빠진 의존성입니다.

<details><summary>종합 해설</summary>

정답: C. 텍스처도 의존성이므로 매니페스트에서 빠지면 재현이 깨집니다.  
  
왜 그런가요?  
재현에는 '결과물을 만든 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록'이 필요합니다. 레이어만 고정하고 텍스처를 빠뜨리면, 텍스처 파일이 바뀌어도 기록이 없어 같은 장면을 다시 만들 수 없습니다.  
  
기억 팁: 매니페스트 = 레이어 + 텍스처 + 버전.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다'

</details>

### 37. QM-03-037 · D3 3.5 · Intermediate · 이해 · doc-verified

Compared with a custom schema, what does a namespaced custom property such as sss:maxPayloadKg NOT give you?

> 커스텀 스키마와 비교할 때, sss:maxPayloadKg 같은 네임스페이스 커스텀 프로퍼티가 제공하지 못하는 것은 무엇입니까?

- **A.** A way to store a typed value such as a float on a prim / 프림에 float 같은 타입이 있는 값을 저장하는 방법
  - [오답 · 함정: 커스텀 프로퍼티는 타입이 없다] 커스텀 프로퍼티도 float 같은 타입이 있는 어트리뷰트입니다.
- **B.** Protection from name collisions with other teams' properties / 다른 팀 프로퍼티와의 이름 충돌을 막는 것
  - [오답 · 함정: 네임스페이스는 의미 없다] sss: 같은 네임스페이스가 바로 이름 충돌을 막는 장치입니다.
- **C.** A quick start without building or deploying anything / 아무것도 빌드·배포하지 않고 빠르게 시작하기
  - [오답 · 함정: 커스텀 프로퍼티가 더 무겁다] 커스텀 프로퍼티는 빠르고 가벼운 것이 장점입니다.
- **D.** Agreed types and fallbacks shared by all consumers / 모든 소비자가 공유하는 타입·폴백 값 ✅
  - [정답] 커스텀 프로퍼티는 타입·기본값·검증 규칙이 강제되지 않습니다. 여러 소비자가 같은 정의를 공유하려면 스키마가 필요합니다.

<details><summary>종합 해설</summary>

정답: D. 커스텀 프로퍼티는 가볍지만, 공유되는 정의(이름·타입·폴백)는 강제하지 않습니다.  
  
왜 그런가요?  
확장 판단 순서는 기존 스키마 확인 → 커스텀 프로퍼티 → 커스텀 스키마입니다. 한 도구만 쓰면 커스텀 프로퍼티와 문서화로 충분하지만, 여러 소비자가 같은 의미로 읽어야 하면 프로퍼티 이름·타입·폴백이 정의된 스키마를 고려합니다.  
  
기억 팁: 프로퍼티 = 빠름, 스키마 = 합의.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다'

</details>

### 38. QM-03-038 · D3 3.5 · Intermediate · 기억 · doc-verified

What is a codeless schema?

> 코드리스(codeless) 스키마란 무엇입니까?

- **A.** A schema that has no properties at all, only a type name / 프로퍼티는 하나도 없고 타입 이름만 있는 스키마
  - [오답 · 함정: 코드리스 = 내용 없음] 코드리스 스키마도 프로퍼티 이름, 타입, 폴백 값을 정의합니다.
- **B.** A schema registered from definition files, with no compiled C++ / C++ 컴파일 없이 정의 파일만으로 등록되는 스키마 ✅
  - [정답] 코드리스 스키마는 C++ 클래스를 컴파일하지 않고 정의 데이터만으로 등록됩니다. 배포가 가벼워집니다.
- **C.** A custom property written without a namespace prefix / 네임스페이스 접두사 없이 쓴 커스텀 프로퍼티
  - [오답 · 함정: 코드리스 = 이름 규칙] 네임스페이스는 프로퍼티 이름 규칙입니다. 코드리스 스키마와 다른 이야기입니다.
- **D.** A schema that every application understands with no plugin installed / 플러그인을 설치하지 않아도 모든 앱이 이해하는 스키마
  - [오답 · 함정: 코드리스 = 자동 이해] 코드리스여도 각 소비자가 스키마 정의를 설치하고 해석해야 합니다.

<details><summary>종합 해설</summary>

정답: B. 코드리스 스키마는 C++ 코드 없이 정의 파일만으로 동작하는 스키마입니다.  
  
왜 그런가요?  
커스텀 스키마는 프로퍼티 이름·타입·폴백을 정의하고, API 스키마 형태로 기존 프림에 적용할 수 있습니다. 코드리스 방식은 생성된 정의 파일만 배포하면 되지만, 소비자 쪽 설치와 해석 로직이 필요하다는 점은 같습니다.  
  
기억 팁: codeless = 컴파일 없이 정의만.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### 39. QM-03-039 · D3 3.6 · Beginner · 기억 · doc-verified

Which item is an 'application assumption' dependency in a handoff?

> 핸드오프에서 '애플리케이션 가정'에 해당하는 의존성은 무엇입니까?

- **A.** The sublayers that the shot's root layer file lists / 샷의 루트 레이어 파일이 나열한 서브레이어 목록
  - [오답 · 함정: 모든 의존성은 같은 종류] 서브레이어는 레이어 의존성입니다. 애플리케이션 가정과는 다른 분류입니다.
- **B.** The texture image files used by the robot's materials / 로봇 재질이 사용하는 텍스처 이미지 파일들
  - [오답 · 함정: 텍스처 = 앱 가정] 텍스처는 에셋 의존성입니다. 앱이 무엇을 전제하는지와는 다른 분류입니다.
- **C.** The units, up axis and plugins the receiver assumes / 받는 쪽이 전제하는 단위, 위쪽 축, 플러그인 ✅
  - [정답] metersPerUnit, upAxis, 필요한 스키마/플러그인, 렌더러가 애플리케이션 가정입니다. 받는 쪽이 이를 다르게 가정하면 핸드오프가 깨집니다.
- **D.** The asset release the team based its work on / 팀이 작업 기준으로 삼은 에셋 릴리스
  - [오답 · 함정: 버전 = 앱 가정] 기준 릴리스는 버전 의존성입니다. 애플리케이션 가정과 구분합니다.

<details><summary>종합 해설</summary>

정답: C. 단위·축·필요한 플러그인과 렌더러가 애플리케이션 가정입니다.  
  
왜 그런가요?  
의존성은 레이어 의존성(서브레이어, 레퍼런스, 페이로드), 에셋 의존성(텍스처, 셰이더), 버전 의존성(기준 릴리스), 애플리케이션 가정(단위, 축, 스키마/플러그인, 렌더러)으로 나눌 수 있습니다.  
  
기억 팁: 앱 가정 = 받는 쪽이 전제하는 환경.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 40. QM-03-040 · D3 3.6 · Intermediate · 적용 · doc-verified

The lighting team received a shot, but a custom shader appears gray because its MDL file was not handed over. Which kind of dependency was missed?

> 조명팀이 샷을 받았는데, MDL 파일이 함께 전달되지 않아 커스텀 셰이더가 회색으로 보입니다. 어떤 종류의 의존성이 빠졌습니까?

- **A.** An asset dependency, such as MDL or texture files / MDL이나 텍스처 파일 같은 에셋 의존성 ✅
  - [정답] 레이어가 아닌 텍스처, MDL/셰이더 파일도 의존성입니다. 핸드오프 목록에 명시하지 않으면 받는 쪽에서 쉽게 빠집니다.
- **B.** A layer dependency, such as a missing sublayer / 빠진 서브레이어 같은 레이어 의존성
  - [오답 · 함정: 빠진 것은 모두 레이어] MDL 파일은 레이어가 아닙니다. 서브레이어·레퍼런스·페이로드로 연결된 파일과 구분합니다.
- **C.** A version dependency on an older asset release / 예전 에셋 릴리스에 대한 버전 의존성
  - [오답 · 함정: 버전 문제] 버전이 달라서가 아니라 파일 자체가 전달되지 않았습니다.
- **D.** A workstream dependency between lighting and layout / 조명과 레이아웃 사이의 워크스트림 의존성
  - [오답 · 함정: 팀 간 책임 문제] 팀 구조 문제가 아니라 전달 목록에서 파일이 빠진 문제입니다.

<details><summary>종합 해설</summary>

정답: A. MDL·텍스처 같은 비레이어 파일은 에셋 의존성입니다.  
  
왜 그런가요?  
핸드오프에는 무엇을 넘기는지 명시해야 합니다. 레이어만 넘기고 텍스처·셰이더 같은 에셋 의존성을 빠뜨리는 것은 흔한 실수이며, 받는 쪽에서는 회색 재질이나 누락된 텍스처로 나타납니다.  
  
기억 팁: 레이어 밖의 파일도 의존성.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 41. QM-03-041 · D3 3.7 · Intermediate · 이해 · doc-verified

What should an asset guideline say about variant sets?

> 에셋 가이드라인은 배리언트 세트에 대해 무엇을 정해야 합니까?

- **A.** Nothing, because variants are an internal detail of each asset / 아무것도. 배리언트는 각 에셋의 내부 사정이다
  - [오답 · 함정: 배리언트는 계약 밖] 하위 팀이 배리언트를 선택해 쓰므로 공개 구조의 일부입니다. 계약에 포함해야 합니다.
- **B.** That variant sets are forbidden, because they break flattening / 평탄화를 깨뜨리므로 배리언트 세트를 금지한다
  - [오답 · 함정: 평탄화 때문에 금지] 평탄화 시 선택된 배리언트만 남는 것은 알려진 동작입니다. 금지할 이유가 아닙니다.
- **C.** That every asset must offer exactly one variant set / 모든 에셋이 정확히 하나의 배리언트 세트를 가져야 한다
  - [오답 · 함정: 숫자 고정] 필요한 세트 수는 에셋마다 다릅니다. 계약은 개수가 아니라 허용 세트와 기본 선택을 정합니다.
- **D.** Which variant sets are allowed and what their default selections are / 허용되는 배리언트 세트와 각 세트의 기본 선택 ✅
  - [정답] 가이드라인의 '구성 선택' 항목은 허용되는 배리언트 세트와 기본 선택을 정합니다. 쓰는 쪽은 이를 믿고 선택을 바꿀 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 가이드라인은 허용되는 배리언트 세트와 기본 선택을 정합니다.  
  
왜 그런가요?  
에셋 가이드라인은 만드는 쪽과 쓰는 쪽 사이의 계약입니다. 단위와 축, 공개 구조, 스키마, 의존성, 구성 선택(배리언트 세트와 기본 선택), 릴리스 식별, 허용 오차를 포함하고 자동 검사로 확인합니다.  
  
기억 팁: 계약 = 쓰는 쪽이 믿을 수 있는 약속.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 2단계 '계약 항목 2: 스키마, 의존성, 구성 선택'

</details>

### 42. QM-03-042 · D3 3.8 · Advanced · 분석 · doc-verified

A team plans to convert every layer to .usdc because a blog says it is faster. Profiling shows that 80% of scene-open time is spent waiting for asset downloads from a remote server. What should they do?

> 한 팀이 블로그에서 빠르다고 해서 모든 레이어를 .usdc로 바꾸려 합니다. 프로파일링해 보니 씬 열기 시간의 80%가 원격 서버에서 에셋을 내려받는 대기 시간입니다. 무엇을 해야 합니까?

- **A.** Target asset fetching (caching, location) first, then re-measure / 먼저 에셋 가져오기(캐시, 저장 위치)를 개선하고 다시 측정한다 ✅
  - [정답] 측정된 병목은 네트워크 대기입니다. 해결책도 그 병목을 겨냥해야 하고, 변경 후에는 대표 씬에서 다시 측정합니다.
- **B.** Convert to .usdc anyway, since binary is always faster / 바이너리가 항상 빠르니 어쨌든 .usdc로 바꾼다
  - [오답 · 함정: 일반론으로 결정] 포맷 변환은 파싱 시간을 줄일 수 있지만, 측정된 80%는 다운로드 대기입니다. 핵심 병목을 건드리지 않습니다.
- **C.** Mark every prim instanceable to reduce the data sent / 보내는 데이터를 줄이려고 모든 프림을 instanceable로 지정한다
  - [오답 · 함정: 인스턴싱 = 만능] 인스턴싱은 반복 구조의 메모리 문제를 다룹니다. 원격 다운로드 대기와는 맞지 않습니다.
- **D.** Split the scene into more sublayers so each file is smaller / 파일을 작게 만들려고 씬을 더 많은 서브레이어로 나눈다
  - [오답 · 함정: 파일을 쪼개면 빨라진다] 파일 수가 늘면 요청 수도 늘어날 수 있습니다. 측정 없이 구조를 바꾸는 것은 근거가 없습니다.

<details><summary>종합 해설</summary>

정답: A. 측정된 병목(원격 다운로드)에 맞는 해결책을 고르고 다시 측정합니다.  
  
왜 그런가요?  
먼저 병목을 측정하고 그에 맞는 기능이나 조치를 고르는 것이 핵심입니다. 일반론('바이너리가 빠르다')만으로 결정하면 실제 병목은 그대로 남습니다. 변경 후에는 실제 규모의 대표 씬에서 효과를 확인합니다.  
  
기억 팁: 측정 → 병목에 맞는 조치 → 재측정.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 1단계 '측정이 먼저', 6단계 '대표 씬에서 다시 측정'

</details>

### 43. QM-03-043 · D4 4.1 · Beginner · 이해 · doc-verified

Which stakeholder is most directly served by the benefit 'reduced dependence on a single vendor'?

> '특정 벤더 종속 감소'라는 효과가 가장 직접적으로 도움이 되는 이해관계자는 누구입니까?

- **A.** A lighting artist tuning lights in one scene / 장면 하나의 조명을 조정하는 조명 아티스트
  - [오답 · 함정: 모든 효과는 모두에게 같다] 아티스트의 일상 작업에는 덮어쓰기 감소 같은 효과가 더 직접적입니다.
- **B.** A manager who owns tool contracts / 도구 전략과 계약을 책임지는 관리자 ✅
  - [정답] 표준 기반 데이터로 벤더 종속이 줄면, 도구 선택과 계약을 책임지는 관리자가 가장 직접적인 이익을 봅니다.
- **C.** A simulation engineer placing identical racks / 같은 선반을 반복 배치하는 시뮬레이션 엔지니어
  - [오답 · 함정: 반복 배치 = 벤더 문제] 반복 배치에는 레퍼런스·인스턴싱의 메모리 절감이 더 직접적인 효과입니다.
- **D.** A new trainee learning to read USDA files / USDA 파일 읽기를 배우는 신입 교육생
  - [오답 · 함정: 학습자 = 의사결정자] 교육생의 관심사는 학습 자료입니다. 벤더 계약과는 거리가 멉니다.

<details><summary>종합 해설</summary>

정답: B. 벤더 종속 감소는 도구 전략·계약을 책임지는 관리자에게 가장 직접적인 효과입니다.  
  
왜 그런가요?  
OpenUSD의 가치는 '누구에게 어떤 관찰 가능한 결과가 생기는가'로 설명합니다. 비파괴 편집은 엔지니어, 레퍼런스·인스턴싱은 시뮬레이션 담당, 공통 씬 기술은 파이프라인 담당, 표준 기반 데이터는 관리자에게 연결됩니다.  
  
기억 팁: 효과는 대상과 짝지어 말한다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 3단계 '파이프라인 담당과 관리자'

</details>

### 44. QM-03-044 · D4 4.2 · Intermediate · 이해 · doc-verified

A developer wants small example render delegates to study before writing one for an in-house renderer. Which ones ship with OpenUSD for this purpose?

> 사내 렌더러용 렌더 델리게이트를 만들기 전에, 개발자가 공부할 작은 예제 렌더 델리게이트를 찾고 있습니다. 이 용도로 OpenUSD에 포함된 것은 무엇입니까?

- **A.** UsdImaging and the render index / UsdImaging과 렌더 인덱스
  - [오답 · 함정: Hydra 구성 요소 = 렌더 델리게이트] UsdImaging은 씬 델리게이트, 렌더 인덱스는 변경 관리 구조입니다. 렌더 델리게이트가 아닙니다.
- **B.** usdview and usdcat / usdview와 usdcat
  - [오답 · 함정: 도구 = 델리게이트] 둘은 뷰어와 명령줄 도구입니다. 렌더 델리게이트 구현 예제가 아닙니다.
- **C.** HdEmbree and HdTiny / HdEmbree와 HdTiny ✅
  - [정답] OpenUSD에는 실시간 델리게이트 Storm 외에 구현 예제인 HdEmbree와 HdTiny가 들어 있습니다. 새 델리게이트를 만들 때 참고하기 좋습니다.
- **D.** UsdLux and UsdShade / UsdLux와 UsdShade
  - [오답 · 함정: 조명·재질 스키마 = 렌더러] 이들은 조명과 재질을 기술하는 스키마 도메인입니다. 렌더링을 수행하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. HdEmbree와 HdTiny가 OpenUSD에 포함된 렌더 델리게이트 구현 예제입니다.  
  
왜 그런가요?  
Hydra는 씬 델리게이트 → 렌더 인덱스 → 렌더 델리게이트로 나뉩니다. OpenUSD에는 실시간 델리게이트 Storm(HdStorm)과 함께 구현 예제 HdEmbree, HdTiny가 들어 있고, 새 렌더러는 자체 렌더 델리게이트를 만들어 연결합니다.  
  
기억 팁: Hd로 시작하면 Hydra 델리게이트.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트'

</details>

### 45. QM-03-045 · D4 4.3 · Intermediate · 적용 · doc-verified

What should a shared review layer contain so that reviewers see the same scene state?

> 리뷰어들이 같은 장면 상태를 보도록 공유 리뷰 레이어에는 무엇을 담아야 합니까?

- **A.** The review camera, lights and variant selections / 리뷰용 카메라, 조명, 배리언트 선택 ✅
  - [정답] 리뷰용 카메라·조명·배리언트 선택을 별도 레이어로 만들어 공유하면 모두가 같은 장면 상태를 봅니다. 렌더러 설정은 문서로 함께 공유합니다.
- **B.** A flattened copy of every asset in the scene / 장면의 모든 에셋을 평탄화한 사본
  - [오답 · 함정: 평탄화하면 같아진다] 평탄화는 구조를 잃게 합니다. 리뷰 조건을 맞추는 데는 장면 상태만 담은 가벼운 레이어가 맞습니다.
- **C.** Each reviewer's personal display preferences / 리뷰어 각자의 개인 화면 설정
  - [오답 · 함정: 개인 설정 공유] 개인 설정을 담으면 오히려 리뷰어마다 다른 조건이 생깁니다. 합의된 조건을 담아야 합니다.
- **D.** Only the renderer name, since the renderer decides everything / 렌더러가 모든 것을 정하므로 렌더러 이름만
  - [오답 · 함정: 렌더러만 맞추면 된다] 같은 렌더러라도 카메라, 배리언트 선택, 페이로드 로드 상태가 다르면 결과가 다릅니다.

<details><summary>종합 해설</summary>

정답: A. 리뷰 레이어에는 카메라, 조명, 배리언트 선택 같은 장면 상태를 담습니다.  
  
왜 그런가요?  
비교 가능한 리뷰를 하려면 렌더 델리게이트와 설정, 컬러 매니지먼트, 카메라, 조명, 씬 상태를 모두 맞춰야 합니다. 장면 쪽 조건은 리뷰 레이어로, 렌더러 설정은 문서로 공유하면 재현성이 높아집니다.  
  
기억 팁: 리뷰 레이어 = 모두가 같은 장면을 보는 약속.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기'

</details>

### 46. QM-03-046 · D4 4.3 · Intermediate · 분석 · doc-verified

A customer asks you to reproduce, one month from now, exactly what they approved today in a review. Which combination makes that possible?

> 고객이 오늘 리뷰에서 승인한 화면을 한 달 뒤에도 그대로 다시 보여 달라고 합니다. 어떤 조합이 이를 가능하게 합니까?

- **A.** A screenshot of today's image and the name of the renderer / 오늘 이미지의 스크린샷과 렌더러 이름
  - [오답 · 함정: 결과 이미지 = 재현] 스크린샷은 결과를 보관할 뿐 같은 화면을 다시 만들 조건을 담지 않습니다.
- **B.** The same viewer application, updated to its latest version / 같은 뷰어 앱을 최신 버전으로 업데이트해 사용
  - [오답 · 함정: 최신이 더 정확하다] 버전이 바뀌면 결과가 달라질 수 있습니다. 재현에는 고정된 버전이 필요합니다.
- **C.** The shot's latest asset paths, so the newest fixes are included / 최신 수정이 들어가도록 샷의 latest 에셋 경로
  - [오답 · 함정: latest로 재현] latest는 시간이 지나면 다른 내용을 가리킵니다. 승인한 장면과 달라집니다.
- **D.** A review layer, documented settings, pinned versions / 리뷰 레이어, 렌더러 설정 문서, 고정 버전 ✅
  - [정답] 장면 상태(리뷰 레이어), 렌더링 조건(설정 문서), 데이터(고정 버전)를 모두 기록해야 같은 화면을 다시 만들 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 리뷰 레이어 + 렌더러 설정 문서 + 고정된 에셋 버전이 필요합니다.  
  
왜 그런가요?  
리뷰 결과는 렌더러, 설정, 카메라, 조명, 씬 상태, 그리고 데이터 버전에 따라 달라집니다. 이 조건 전체(렌더링 계약)를 기록해 두어야 시간이 지나도 같은 화면을 재현할 수 있습니다.  
  
기억 팁: 재현 = 장면 상태 + 렌더 조건 + 고정 버전.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기'

</details>

### 47. QM-03-047 · D4 4.4 · Intermediate · 이해 · doc-verified

In a tool-compatibility test, what does a round-trip test check?

> 도구 호환성 테스트에서 왕복(round trip) 테스트는 무엇을 확인합니까?

- **A.** Whether the tool can open a file twice without crashing / 도구가 파일을 두 번 열어도 멈추지 않는지
  - [오답 · 함정: 왕복 = 두 번 열기] 반복해서 여는 것은 안정성 확인일 뿐입니다. 데이터 보존 여부는 알 수 없습니다.
- **B.** Whether the tool renders the same image as usdview / 도구가 usdview와 같은 이미지를 렌더링하는지
  - [오답 · 함정: 왕복 = 화면 비교] 이미지 비교는 시각화 검증입니다. 왕복 테스트는 데이터가 남는지를 봅니다.
- **C.** What data survives an import followed by an export / 가져온 뒤 다시 내보낼 때 무엇이 남는지 ✅
  - [정답] 왕복은 가져오기와 내보내기를 거친 뒤 구조, 커스텀 데이터 등이 그대로 남는지 확인하는 테스트입니다.
- **D.** How fast the tool can upload files to a server and back / 도구가 서버로 파일을 올리고 받는 속도
  - [오답 · 함정: 왕복 = 네트워크 왕복] 여기서 왕복은 네트워크가 아니라 가져오기→내보내기 과정입니다.

<details><summary>종합 해설</summary>

정답: C. 왕복 테스트는 가져오기→내보내기 후 어떤 데이터가 남는지 확인합니다.  
  
왜 그런가요?  
'USD 지원'은 기능별로 확인해야 합니다. 데이터 방향(가져오기, 내보내기, 왕복), 컴포지션 보존, 지오메트리, 재질, 애니메이션, 물리, 커스텀 데이터 보존, 버전을 테스트 케이스로 만들어 확인합니다.  
  
기억 팁: round trip = 들어갔다 나와도 남는가.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향'

</details>

### 48. QM-03-048 · D4 4.4 · Advanced · 분석 · doc-verified

A vendor tool exports with UsdUtils.FlattenLayerStack instead of Stage.Flatten. Downstream teams switch gripper variants and keep separate per-team layers. What is the effect?

> 협력사 도구가 Stage.Flatten 대신 UsdUtils.FlattenLayerStack으로 내보냅니다. 하위 팀은 그리퍼 배리언트를 바꿔 쓰고 팀별 레이어를 따로 유지합니다. 어떤 영향이 있습니까?

- **A.** Nothing is lost; FlattenLayerStack keeps every layer as a separate file / 잃는 것이 없다. FlattenLayerStack은 모든 레이어를 별도 파일로 유지한다
  - [오답 · 함정: 레이어 스택 평탄화 = 그대로 유지] FlattenLayerStack은 서브레이어들을 한 레이어로 합칩니다. 팀별 파일 구분은 사라집니다.
- **B.** Variant sets survive, but the per-team sublayers merge into one layer / 배리언트 세트는 남지만, 팀별 서브레이어는 한 레이어로 합쳐진다 ✅
  - [정답] FlattenLayerStack은 레이어 스택만 합치고 레퍼런스·페이로드·배리언트 세트는 그대로 둡니다. 배리언트 전환은 되지만 팀별 레이어 분리는 사라집니다.
- **C.** Variant sets are reduced to the current selection, as with Stage.Flatten / Stage.Flatten처럼 배리언트 세트가 현재 선택만 남는다
  - [오답 · 함정: 두 평탄화는 같다] 현재 선택만 남기는 것은 Stage.Flatten입니다. FlattenLayerStack은 배리언트 세트를 유지합니다.
- **D.** References are resolved and removed, but sublayers stay separate / 레퍼런스는 풀려서 사라지고, 서브레이어는 따로 남는다
  - [오답 · 함정: 반대로 동작] FlattenLayerStack은 정반대입니다. 서브레이어를 합치고 레퍼런스는 그대로 둡니다.

<details><summary>종합 해설</summary>

정답: B. FlattenLayerStack은 배리언트 세트를 남기지만 팀별 서브레이어를 하나로 합칩니다.  
  
왜 그런가요?  
평탄화는 두 가지입니다. Stage.Flatten()은 모든 아크를 풀어 현재 선택만 남기고, UsdUtils.FlattenLayerStack()은 서브레이어만 합치고 다른 아크는 둡니다. 하위 팀이 무엇을 유지해야 하는지에 따라 수용 기준을 정해야 합니다.  
  
기억 팁: Stage.Flatten = 전부 굽기, FlattenLayerStack = 레이어만 합치기.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### 49. QM-03-049 · D4 4.5 · Beginner · 이해 · doc-verified

Which is an example of conceptual data mapping from CAD to USD?

> CAD에서 USD로의 개념 데이터 매핑(conceptual data mapping) 예시로 알맞은 것은 무엇입니까?

- **A.** Assemblies map to Xform hierarchies, parts to Meshes / 어셈블리는 Xform 계층, 파트는 Mesh로 대응시킨다 ✅
  - [정답] 개념 데이터 매핑은 원본 툴의 개념(어셈블리, 파트, 조인트, 재질)을 USD 개념(프림 계층, 스키마, 프로퍼티)에 대응시키는 설계입니다.
- **B.** The CAD file's extension is renamed from .step to .usd / CAD 파일의 확장자를 .step에서 .usd로 바꿔 저장한다
  - [오답 · 함정: 확장자 변경 = 변환] 확장자만 바꾸면 내용이 USD가 되지 않습니다. 개념 대응이 없습니다.
- **C.** All CAD parts are merged into one triangle mesh / 모든 CAD 파트를 삼각형 메시 하나로 합친다
  - [오답 · 함정: 형상만 옮기면 된다] 하나로 합치면 계층과 조인트 같은 개념이 사라집니다. 매핑이 아니라 손실입니다.
- **D.** The CAD tool's screenshots are attached as textures / CAD 도구의 스크린샷을 텍스처로 붙인다
  - [오답 · 함정: 보이기만 하면 된다] 스크린샷은 데이터가 아닙니다. 구조와 의미가 전달되지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 어셈블리 → Xform 계층, 파트 → Mesh처럼 개념을 대응시키는 것이 개념 데이터 매핑입니다.  
  
왜 그런가요?  
상호운용성은 각 경계에서 '무엇이 살아남아야 하는가'를 정하는 데서 시작합니다. 개념 데이터 매핑은 그 첫 설계로, 예를 들어 조인트는 UsdPhysics 조인트 프림으로 대응시킵니다.  
  
기억 팁: 개념을 개념으로 옮긴다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 2단계 '개념 데이터 매핑'

</details>

### 50. QM-03-050 · D4 4.5 · Intermediate · 적용 · doc-verified

A robot model is exchanged for a physics simulation consumer. Which acceptance criterion is essential for this consumer?

> 로봇 모델을 물리 시뮬레이션 소비자에게 전달합니다. 이 소비자에게 꼭 필요한 수용 기준은 무엇입니까?

- **A.** Textures must match the marketing renders exactly / 텍스처가 마케팅 렌더와 정확히 같아야 한다
  - [오답 · 함정: 모든 소비자는 같은 기준] 텍스처 일치는 시각화 리뷰 소비자의 기준입니다. 시뮬레이션에는 핵심이 아닙니다.
- **B.** The file must allow an editable round trip back to CAD / CAD로 되돌아가는 편집 가능한 왕복이 되어야 한다
  - [오답 · 함정: 모든 교환은 왕복] 모든 교환이 편집 가능한 왕복일 필요는 없습니다. 이 소비자의 요구가 아닙니다.
- **C.** The file must be a single .usdz package / 파일이 하나의 .usdz 패키지여야 한다
  - [오답 · 함정: 포맷 = 수용 기준] 포맷은 전달 방식일 뿐입니다. 시뮬레이션에 필요한 데이터가 남는지가 기준입니다.
- **D.** Joints, mass and colliders must survive the exchange / 조인트, 질량, 충돌체가 교환 후에도 남아 있어야 한다 ✅
  - [정답] 시뮬레이션 소비자에게는 조인트·질량·충돌체가 필수입니다. 소비자마다 반드시 보존되어야 할 데이터가 다릅니다.

<details><summary>종합 해설</summary>

정답: D. 시뮬레이션용이라면 조인트·질량·충돌체가 필수 수용 기준입니다.  
  
왜 그런가요?  
수용 기준은 소비자마다 다릅니다. 고객 시각화 리뷰용은 형상·재질이 맞으면 될 수 있고, 시뮬레이션용은 조인트·질량·충돌체가 반드시 살아남아야 합니다.  
  
기억 팁: 기준은 받는 사람이 정한다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다'

</details>

### 51. QM-03-051 · D4 4.6 · Beginner · 기억 · doc-verified

Which schema is designed for millions of simple copies, such as bolts or trees, stored as arrays of positions?

> 볼트나 나무처럼 수백만 개의 단순 복제를 위치 배열로 저장하도록 설계된 스키마는 무엇입니까?

- **A.** UsdGeom.Xform
  - [오답 · 함정: 변환 = 복제] Xform은 변환을 가진 그룹 프림입니다. 복제마다 프림 하나가 필요해 대량 복제에 맞지 않습니다.
- **B.** A payload on each copy / 복제마다 둔 페이로드
  - [오답 · 함정: 페이로드 = 대량 처리] 페이로드는 로드 여부를 제어합니다. 수백만 개의 위치를 효율적으로 담지 않습니다.
- **C.** UsdGeom.PointInstancer ✅
  - [정답] 포인트 인스턴서는 위치·방향 등을 배열로 저장해 대량 복제를 표현합니다. 수만~수백만 개의 단순 복제에 적합합니다.
- **D.** A variant set with one variant per copy / 복제마다 배리언트 하나를 둔 배리언트 세트
  - [오답 · 함정: 배리언트 = 복제] 배리언트는 대안 중 하나를 고르는 기능입니다. 동시에 여러 개를 배치하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 대량의 단순 복제에는 UsdGeom.PointInstancer가 적합합니다.  
  
왜 그런가요?  
같은 구조를 공유하는 프림이 수천 개면 씬그래프 인스턴싱(instanceable)을, 수만~수백만 개의 단순 복제면 배열로 위치를 저장하는 포인트 인스턴서를 고려합니다.  
  
기억 팁: 아주 많고 단순하면 PointInstancer.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 6단계 '포인트 인스턴서와 조합'

</details>

### 52. QM-03-052 · D4 4.6 · Advanced · 적용 · 심화 · code-verified

Four racks reference the same rack asset and are all instanceable. Rack_3 selects a different 'size' variant than the others. What does this code print?

> 선반 4개가 같은 선반 에셋을 레퍼런스(reference)하며 모두 instanceable입니다. Rack_3만 다른 'size' 배리언트를 선택했습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("rack.usda")
asset.ImportFromString('''#usda 1.0
(defaultPrim="Rack")
def Xform "Rack" (
    variants = { string size = "small" }
    prepend variantSets = "size"
) {
    variantSet "size" = {
        "small" {
            def Cube "Shelf" {
            }
        }
        "large" {
            def Cube "Shelf" {
                double size = 4
            }
        }
    }
}''')
stage = Usd.Stage.CreateInMemory()
for i in range(4):
    rack = stage.DefinePrim(f"/W/Rack_{i}")
    rack.GetReferences().AddReference(asset.identifier)
    rack.SetInstanceable(True)
stage.GetPrimAtPath("/W/Rack_3").GetVariantSets().GetVariantSet("size").SetVariantSelection("large")
print(len(stage.GetPrototypes()))
```

- **A.** 1
  - [오답 · 함정: 같은 에셋이면 프로토타입 하나] 컴포지션 결과가 같아야 프로토타입을 공유합니다. Rack_3은 배리언트 선택이 달라 결과가 다릅니다.
- **B.** 4
  - [오답 · 함정: 인스턴스마다 프로토타입] 같은 결과의 인스턴스들은 프로토타입 하나를 공유합니다. 세 개는 하나를 함께 씁니다.
- **C.** 0
  - [오답 · 함정: 배리언트를 바꾸면 인스턴싱이 꺼진다] 배리언트 선택은 인스턴스 루트에 쓸 수 있는 오피니언입니다. 인스턴싱은 유지됩니다.
- **D.** 2 ✅
  - [정답] Rack_0~2는 같은 프로토타입을 공유하고, 배리언트를 다르게 고른 Rack_3은 별도 프로토타입을 씁니다. 그래서 2개입니다.

<details><summary>종합 해설</summary>

정답: D. 배리언트 선택이 다른 인스턴스는 별도 프로토타입을 만들어 총 2개입니다.  
  
왜 그런가요?  
instanceable 프림 중 컴포지션이 같은 것끼리 하나의 프로토타입을 공유합니다. 인스턴스 루트에서는 배리언트 선택 같은 오피니언을 쓸 수 있고, 그렇게 다른 선택을 하면 별도 프로토타입이 생깁니다.  
  
기억 팁: 같은 결과끼리만 공유.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 3단계 '인스턴스 루트는 각자 다를 수 있다'

</details>

### 53. QM-03-053 · D4 4.7 · Advanced · 분석 · doc-verified

A pilot reports 40% fewer rework items after adopting per-team layers. During the same period, the project also hired three experienced engineers. What is the main weakness of this evidence?

> 파일럿이 팀별 레이어 도입 후 재작업 건수가 40% 줄었다고 보고합니다. 같은 기간에 프로젝트는 숙련 엔지니어 3명도 새로 채용했습니다. 이 증거의 주된 약점은 무엇입니까?

- **A.** Without a comparable baseline, the gain may not be the layers' / 비교 가능한 기준값이 없어 레이어 효과라 단정 못 한다 ✅
  - [정답] 다른 변화가 함께 일어나면 결과의 원인을 가를 수 없습니다. 같은 조건의 기준값과 비교하거나 영향을 분리해 측정해야 합니다.
- **B.** Rework count is only an activity metric, not an outcome / 재작업 건수는 결과 지표가 아니라 활동 지표일 뿐이다
  - [오답 · 함정: 재작업 = 활동] 회피 가능한 재작업 건수는 대표적인 결과 지표입니다. 문제는 지표가 아니라 비교 조건입니다.
- **C.** A 40% improvement is too large to be believable / 40% 개선은 너무 커서 믿을 수 없다
  - [오답 · 함정: 큰 숫자는 거짓] 숫자의 크기만으로 판단하지 않습니다. 측정 조건이 공정한지를 봅니다.
- **D.** Pilots should report final renders instead of any numbers / 파일럿은 숫자 대신 최종 렌더 이미지를 보고해야 한다
  - [오답 · 함정: 이미지가 더 설득력 있다] 멋진 렌더 이미지는 사례가 아닙니다. 측정된 결과가 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 같은 기간의 다른 변화(채용)가 섞여 있어, 비교 가능한 기준값 없이는 원인을 단정할 수 없습니다.  
  
왜 그런가요?  
신뢰할 수 있는 도입 사례는 측정된 기준값과 비교한 결과를 제시합니다. 기준값과 결과가 다른 조건에서 측정되면 개선이 무엇 때문인지 말할 수 없으므로, 조건을 맞추거나 다른 요인을 분리해 보고합니다.  
  
기억 팁: 같은 조건의 기준값과 비교한다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 1단계 '현재 문제와 기준값'

</details>

### 54. QM-03-054 · D4 4.8 · Beginner · 기억 · doc-verified

In which year was USD released as open source by Pixar?

> Pixar가 USD를 오픈소스로 공개한 해는 언제입니까?

- **A.** 2012 / 2012년
  - [오답 · 함정: 개발 시작 = 공개] Pixar 내부 사용은 더 일찍 시작되었지만, 오픈소스 공개는 그 뒤입니다.
- **B.** 2016 / 2016년 ✅
  - [정답] USD는 Pixar가 영화 제작 파이프라인용으로 개발해 2016년에 오픈소스로 공개했습니다.
- **C.** 2020 / 2020년
  - [오답 · 함정: 최근 확산 시기 = 공개 연도] 산업 전반으로 확산된 시기와 공개 연도를 혼동한 것입니다.
- **D.** 2023 / 2023년
  - [오답 · 함정: AOUSD 설립 = 공개] 2023년은 AOUSD가 설립된 해입니다. 오픈소스 공개는 그보다 앞섭니다.

<details><summary>종합 해설</summary>

정답: B. USD는 2016년에 오픈소스로 공개되었습니다.  
  
왜 그런가요?  
USD는 Pixar에서 영화 제작 파이프라인을 위해 개발되었고 2016년에 오픈소스로 공개되었습니다. 2023년에는 표준화를 위한 AOUSD가 설립되었습니다.  
  
기억 팁: 2016 공개, 2023 AOUSD.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 1단계 'USD의 출발'

</details>

### 55. QM-03-055 · D4 4.8 · Intermediate · 이해 · doc-verified

Which statement about AOUSD's role is accurate?

> AOUSD의 역할에 대한 설명으로 맞는 것은 무엇입니까?

- **A.** It certifies individual products as fully USD-compatible / 개별 제품이 USD와 완전히 호환된다고 인증한다
  - [오답 · 함정: AOUSD = 제품 인증 기관] AOUSD는 제품 인증 기관이 아닙니다. 제품별 호환성은 여전히 수용 테스트로 확인합니다.
- **B.** It sells commercial licenses that are required to use OpenUSD / OpenUSD를 쓰는 데 필요한 상용 라이선스를 판매한다
  - [오답 · 함정: 표준 단체 = 라이선스 판매] OpenUSD는 오픈소스입니다. AOUSD가 사용 라이선스를 파는 것이 아닙니다.
- **C.** It documents and standardizes the OpenUSD specification / 상호운용성을 위해 OpenUSD 사양을 문서화하고 표준화한다 ✅
  - [정답] AOUSD는 OpenUSD 사양을 문서화·표준화해 여러 산업과 툴 간 상호운용성을 높이는 것이 목표입니다.
- **D.** It replaces openusd.org as the only place to get the source code / 소스 코드를 받는 유일한 곳으로 openusd.org를 대체한다
  - [오답 · 함정: 단체 = 배포처] 오픈소스 저장소와 openusd.org 문서는 그대로 커뮤니티 자원입니다.

<details><summary>종합 해설</summary>

정답: C. AOUSD는 OpenUSD 사양의 문서화와 표준화를 추진합니다.  
  
왜 그런가요?  
AOUSD는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 설립한 단체로, Joint Development Foundation 산하에서 사양을 표준화합니다. 표준화는 장기적인 상호운용성의 기반이지, 개별 제품 검증을 대신하지 않습니다.  
  
기억 팁: AOUSD = 사양 표준화, 인증 아님.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 2단계 'AOUSD'

</details>

## 실전 모의고사 4회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 13, 'B': 14, 'C': 15, 'D': 13}

### 1. QM-04-001 · D1 1.1 · Beginner · 기억 · doc-verified

Which prim is the parent of /Cell/Robot_02/Base?

> /Cell/Robot_02/Base의 부모 프림은 무엇입니까?

- **A.** /Cell
  - [오답 · 함정: 맨 앞이 부모] /Cell은 Base의 조상(할아버지)입니다. 바로 위의 부모는 경로에서 한 단계 위입니다.
- **B.** /Base
  - [오답 · 함정: 이름만 떼면 부모] /Base는 루트 바로 아래의 다른 프림을 가리킵니다. Base 자신의 이름일 뿐 부모가 아닙니다.
- **C.** /Cell/Robot_02 ✅
  - [정답] 경로에서 마지막 이름(Base)을 뺀 /Cell/Robot_02가 부모입니다. 'Cell 안의 Robot_02 안의 Base'라는 뜻입니다.
- **D.** /Cell/Robot_02/Base/..
  - [오답 · 함정: 폴더처럼 ..을 쓴다] 프림 경로는 폴더처럼 읽지만, 부모를 묻는 답으로 ..을 붙인 표기를 쓰지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 부모는 경로의 마지막 이름을 뺀 /Cell/Robot_02입니다.  
  
왜 그런가요?  
프림은 폴더처럼 부모와 자식 관계로 쌓이고, 경로는 루트부터 그 프림까지의 이름을 /로 이은 것입니다. 한 단계 위가 부모입니다.  
  
기억 팁: 마지막 / 앞까지가 부모.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### 2. QM-04-002 · D1 1.1 · Intermediate · 이해 · doc-verified

A stage is opened from shot.usda, which sublayers three layers that all author /Cell/Robot.size. Where does the final size value exist?

> 세 레이어를 서브레이어로 가진 shot.usda로 스테이지를 열었고, 세 레이어 모두 /Cell/Robot.size를 적었습니다. 최종 size 값은 어디에 있습니까?

- **A.** On the composed stage, as the result of combining the layers / 레이어들을 합친 결과인 합성된 스테이지에 ✅
  - [정답] 각 레이어에는 오피니언만 있고, 최종 값은 컴포지션이 만든 스테이지에 있습니다. 스테이지는 레이어를 합친 결과입니다.
- **B.** In shot.usda, because the root layer stores all final values / 루트 레이어가 모든 최종 값을 저장하므로 shot.usda에
  - [오답 · 함정: 루트 레이어 = 최종 결과] 루트 레이어도 재료 중 하나입니다. 다른 레이어의 값을 복사해 담고 있지 않습니다.
- **C.** In the last sublayer, because it is loaded last / 가장 나중에 로드되는 마지막 서브레이어에
  - [오답 · 함정: 나중에 로드 = 최종] 서브레이어의 순서는 강도를 정할 뿐, 최종 값을 저장하는 장소를 정하지 않습니다.
- **D.** In a cache file that USD writes next to shot.usda / USD가 shot.usda 옆에 쓰는 캐시 파일에
  - [오답 · 함정: 결과가 파일로 저장된다] 스테이지는 메모리에서 합성되는 결과입니다. 별도 캐시 파일을 쓰지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 최종 값은 어느 한 레이어가 아니라 합성된 스테이지에 있습니다.  
  
왜 그런가요?  
레이어는 오피니언을 담은 재료이고, 스테이지는 그 오피니언을 규칙에 따라 합친 결과입니다. 그래서 '이 값은 어느 레이어에서 왔는가'를 따로 추적해야 합니다.  
  
기억 팁: 레이어 = 재료, 스테이지 = 완성품.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### 3. QM-04-003 · D1 1.2 · Beginner · 기억 · doc-verified

Which attribute value type is meant for a file path, such as a texture image?

> 텍스처 이미지 같은 파일 경로를 담기 위한 어트리뷰트 값 타입은 무엇입니까?

- **A.** string
  - [오답 · 함정: 경로는 글자이니 string] string에 적으면 단순한 글자일 뿐, USD가 파일 경로로 다루지 않습니다.
- **B.** token
  - [오답 · 함정: 짧은 이름 = 경로] token은 정해진 이름 값에 쓰입니다. 파일 경로 전용 타입이 아닙니다.
- **C.** rel
  - [오답 · 함정: 가리키면 릴레이션십] rel은 장면 안의 프림이나 프로퍼티를 가리킵니다. 디스크의 파일을 가리키지 않습니다.
- **D.** asset ✅
  - [정답] asset 타입은 파일 경로를 담는 어트리뷰트 타입입니다. USD는 이 값을 에셋 경로로 인식하고 해석합니다.

<details><summary>종합 해설</summary>

정답: D. 파일 경로는 asset 타입 어트리뷰트에 담습니다.  
  
왜 그런가요?  
어트리뷰트에는 double, float3, color3f, token, string, asset(파일 경로) 같은 타입이 있습니다. 장면 안의 대상을 가리킬 때는 릴레이션십을, 디스크의 파일을 가리킬 때는 asset 타입을 씁니다.  
  
기억 팁: 파일 = asset, 장면 속 대상 = rel.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### 4. QM-04-004 · D1 1.2 · Intermediate · 이해 · doc-verified

Which USDA line declares an array attribute of 3D points?

> 3D 점 배열 어트리뷰트를 선언하는 USDA 줄은 무엇입니까?

- **A.** rel points = [</Pts/P0>, </Pts/P1>]
  - [오답 · 함정: 여러 개 = rel] rel은 경로를 가리키는 릴레이션십입니다. 점 좌표 같은 값 배열을 담지 않습니다.
- **B.** point3f[] points = [(0, 0, 0), (1, 0, 0)] ✅
  - [정답] 타입 이름 뒤의 []가 배열 타입을 뜻합니다. point3f[]는 3D 점 여러 개를 담는 어트리뷰트입니다.
- **C.** point3f points = (0, 0, 0), (1, 0, 0), (2, 0, 0)
  - [오답 · 함정: 쉼표로 이어 쓰면 배열] []가 없는 point3f는 점 하나만 담습니다. 배열은 타입 뒤에 []를 붙입니다.
- **D.** custom points = point3f(0, 0, 0)
  - [오답 · 함정: custom이 타입이다] custom은 스키마 밖 프로퍼티를 표시하는 키워드입니다. 타입 이름과 []가 있어야 배열입니다.

<details><summary>종합 해설</summary>

정답: B. point3f[]처럼 타입 뒤에 []를 붙이면 배열 어트리뷰트입니다.  
  
왜 그런가요?  
어트리뷰트는 타입이 정해진 값을 담고, 스칼라 타입과 배열 타입(point3f[] 등)이 있습니다. 릴레이션십(rel)은 값이 아니라 경로를 담습니다.  
  
기억 팁: [] = 여러 개 값.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### 5. QM-04-005 · D1 1.3 · Intermediate · 적용 · doc-verified

Many shots reference robot.usd. The asset team re-saves robot.usd with binary encoding instead of text, keeping the same file name. What must the shots change?

> 여러 샷이 robot.usd를 레퍼런스(reference)합니다. 에셋팀이 파일 이름은 그대로 두고 robot.usd의 인코딩을 텍스트에서 바이너리로 바꿔 다시 저장했습니다. 샷은 무엇을 바꿔야 합니까?

- **A.** Every reference path must change to robot.usdc / 모든 레퍼런스 경로를 robot.usdc로 바꿔야 한다
  - [오답 · 함정: 바이너리면 .usdc만 가능] .usd 확장자는 텍스트와 바이너리를 모두 담을 수 있습니다. 경로를 바꿀 필요가 없습니다.
- **B.** Each shot must re-select its variants after the change / 인코딩 변경 후 각 샷이 배리언트를 처음부터 다시 선택해야 한다
  - [오답 · 함정: 인코딩이 바뀌면 선택이 풀린다] 인코딩은 내용을 바꾸지 않습니다. 배리언트 선택 같은 오피니언은 그대로입니다.
- **C.** Nothing; .usd is read by looking at the file's content / 없다. .usd는 파일 내용을 보고 인코딩을 판단한다 ✅
  - [정답] .usd는 파일 내용을 보고 인코딩을 판단합니다. 그래서 확장자를 바꾸지 않고 인코딩만 바꿀 수 있다는 것이 장점입니다.
- **D.** The shots must be converted to binary as well / 샷 파일도 바이너리로 함께 변환해야 한다
  - [오답 · 함정: 포맷을 통일해야 한다] 레이어마다 포맷이 달라도 됩니다. 샷은 텍스트로 남아도 문제없습니다.

<details><summary>종합 해설</summary>

정답: C. .usd 파일은 인코딩을 바꿔도 이름이 같아 샷은 바꿀 것이 없습니다.  
  
왜 그런가요?  
.usd는 텍스트일 수도, 바이너리일 수도 있는 범용 확장자입니다. 파일 내용을 보고 인코딩을 판단하므로 참조 경로를 깨뜨리지 않고 내부 인코딩을 바꿀 수 있습니다.  
  
기억 팁: .usd = 이름은 고정, 속은 바꿀 수 있음.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### 6. QM-04-006 · D1 1.4 · Beginner · 기억 · doc-verified

A robot is described with UsdPhysics rigid bodies and joints. What actually runs the physics simulation?

> 로봇이 UsdPhysics 리지드 바디와 조인트로 기술되어 있습니다. 실제로 물리 시뮬레이션을 실행하는 것은 무엇입니까?

- **A.** A runtime, such as a simulator's physics engine / 데이터를 읽는 런타임, 예를 들어 시뮬레이터의 물리 엔진 ✅
  - [정답] USD는 데이터를 기술할 뿐입니다. 시뮬레이션은 Isaac Sim 같은 런타임(물리 엔진)이 그 데이터를 읽어 수행합니다.
- **B.** The UsdPhysics schema itself, as soon as the stage opens / 스테이지가 열리자마자 UsdPhysics 스키마 자체가
  - [오답 · 함정: 스키마가 실행한다] 스키마는 데이터의 의미를 정하는 설계도입니다. 계산을 실행하지 않습니다.
- **C.** The usdview application, whenever playback is pressed / 재생 버튼을 누를 때마다 usdview 애플리케이션이
  - [오답 · 함정: 뷰어 = 시뮬레이터] usdview는 장면과 타임 샘플을 보여 주는 뷰어입니다. 물리 엔진이 아닙니다.
- **D.** The .usdc encoding, which stores precomputed physics / 미리 계산된 물리를 저장하는 .usdc 인코딩이
  - [오답 · 함정: 바이너리 = 실행 결과] .usdc는 저장 방식일 뿐입니다. 물리 결과를 미리 계산해 담지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 물리 시뮬레이션은 USD 데이터를 읽는 런타임(물리 엔진)이 실행합니다.  
  
왜 그런가요?  
기술(description)과 실행(behavior)을 구분합니다. USD 파일에 질량과 조인트 범위를 적을 수 있지만, USD가 시뮬레이션을 돌리지는 않습니다. 같은 결과를 얻으려면 스키마를 이해하고 그 동작을 실행할 런타임이 필요합니다.  
  
기억 팁: USD는 적고, 런타임이 돌린다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### 7. QM-04-007 · D1 1.4 · Advanced · 분석 · doc-verified

A character exchanged with UsdSkel skeleton, skin weights and animation is opened in a tool that does not support UsdSkel. What is the most likely result?

> UsdSkel 스켈레톤, 스킨 가중치, 애니메이션이 담긴 캐릭터를 UsdSkel을 지원하지 않는 도구에서 엽니다. 가장 가능성 높은 결과는 무엇입니까?

- **A.** The file fails to open, because unknown schemas block loading / 모르는 스키마가 로딩을 막아 파일이 열리지 않는다
  - [오답 · 함정: 모르면 못 연다] 지원하지 않는 스키마가 있어도 파일은 보통 열립니다. 문제는 그 의미가 실행되지 않는 것입니다.
- **B.** The tool rebuilds the skeleton from the mesh automatically / 도구가 메시에서 스켈레톤을 자동으로 다시 만든다
  - [오답 · 함정: 도구가 알아서 복구한다] 지원하지 않는 기능을 도구가 추측해 만들어 주지 않습니다.
- **C.** The animation plays the same as in the original tool / 원래 도구와 똑같이 애니메이션이 재생된다
  - [오답 · 함정: 열리면 동작도 같다] '파일이 열린다 = 동작이 같다'가 아닙니다. 스키마를 이해하는 런타임이 있어야 같은 동작이 나옵니다.
- **D.** The mesh may appear, but the skeletal animation is ignored / 메시는 보일 수 있지만 스켈레탈 애니메이션은 무시된다 ✅
  - [정답] 형상은 보이지만 이해하지 못하는 UsdSkel 데이터는 무시될 수 있습니다. 같은 동작을 얻으려면 스키마를 이해하는 도구가 필요합니다.

<details><summary>종합 해설</summary>

정답: D. 형상은 보여도 이해하지 못하는 스켈레탈 애니메이션은 무시될 수 있습니다.  
  
왜 그런가요?  
UsdSkel은 스켈레톤, 스키닝, 스켈레탈 애니메이션을 기술하는 도메인입니다. 다른 애플리케이션에서 같은 결과를 얻으려면 (1) 해당 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다.  
  
기억 팁: 열린다 ≠ 똑같이 움직인다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리', 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### 8. QM-04-008 · D1 1.5 · Beginner · 기억 · doc-verified

Which of these is a typed (IsA) schema rather than an API schema?

> 다음 중 API 스키마가 아니라 타입(IsA) 스키마인 것은 무엇입니까?

- **A.** PhysicsRigidBodyAPI
  - [오답 · 함정: 물리 = 타입] 이름 끝의 API가 말해 주듯 기능을 더하는 API 스키마입니다. 프림의 타입을 정하지 않습니다.
- **B.** Mesh ✅
  - [정답] Mesh는 def Mesh처럼 프림의 타입 이름이 되는 타입 스키마입니다. 프림은 타입을 하나만 가집니다.
- **C.** MaterialBindingAPI
  - [오답 · 함정: 재질 연결 = 타입] 재질 바인딩 기능을 더하는 단일 적용 API 스키마입니다.
- **D.** CollectionAPI
  - [오답 · 함정: 묶음 = 그룹 타입] 프림 묶음을 정의하는 다중 적용 API 스키마입니다. 타입이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. Mesh가 타입 스키마입니다.  
  
왜 그런가요?  
타입(IsA) 스키마는 프림이 무엇인지 정하고 프림의 타입 이름이 됩니다(Mesh, Xform, Camera). API 스키마는 타입을 바꾸지 않고 기능을 더하며, 대개 이름이 API로 끝납니다.  
  
기억 팁: 타입은 명사(Mesh), API는 기능(…API).  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### 9. QM-04-009 · D1 1.5 · Intermediate · 이해 · doc-verified

MaterialBindingAPI is a single-apply API schema. What does single-apply mean?

> MaterialBindingAPI는 단일 적용(single-apply) API 스키마입니다. 단일 적용은 무슨 뜻입니까?

- **A.** Only one prim in the whole stage may have it applied / 스테이지 전체에서 프림 하나만 이 스키마를 가질 수 있다
  - [오답 · 함정: 단일 = 스테이지에 하나] 여러 프림에 각각 적용할 수 있습니다. '단일'은 한 프림 안에서의 횟수입니다.
- **B.** It replaces the prim's type while it is applied / 적용되어 있는 동안 프림의 타입을 대신한다
  - [오답 · 함정: API = 타입 교체] API 스키마는 어떤 방식이든 타입을 바꾸지 않습니다.
- **C.** It is applied once per prim, with no instance name / 프림마다 한 번, 인스턴스 이름 없이 적용한다 ✅
  - [정답] 단일 적용 API는 한 프림에 한 번만 적용합니다. 인스턴스 이름을 붙여 여러 번 적용하는 것은 다중 적용 API입니다.
- **D.** It can only be applied to prims with no children / 자식이 없는 프림에만 적용할 수 있다
  - [오답 · 함정: 단일 = 말단 프림] 계층 위치와는 관계없는 구분입니다. 적용 횟수에 관한 말입니다.

<details><summary>종합 해설</summary>

정답: C. 단일 적용 = 한 프림에 한 번, 이름 없이 적용합니다.  
  
왜 그런가요?  
API 스키마는 단일 적용(PhysicsRigidBodyAPI, PhysicsCollisionAPI, MaterialBindingAPI)과 다중 적용(CollectionAPI:visible 같은 인스턴스 이름)으로 나뉩니다.  
  
기억 팁: single = 한 번, multiple = 이름 붙여 여러 번.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### 10. QM-04-010 · D1 1.6 · Beginner · 기억 · doc-verified

Which USDA line authors only a default value, with no time samples?

> 타임 샘플 없이 기본값만 작성하는 USDA 줄은 무엇입니까?

- **A.** double size = 0.4 ✅
  - [정답] 값만 적으면 시간과 무관한 기본값입니다. 타임 샘플은 .timeSamples = { ... } 형태로 따로 적습니다.
- **B.** double size.timeSamples = { 0: 0.4 }
  - [오답 · 함정: 샘플 하나 = 기본값] 샘플이 하나뿐이어도 타임 샘플입니다. 기본값과는 따로 저장됩니다.
- **C.** double size.default = { 0.4 }
  - [오답 · 함정: .default 문법] USDA에 이런 문법은 없습니다. 기본값은 이름 뒤에 바로 = 값으로 적습니다.
- **D.** uniform size = 0.4 @ 0
  - [오답 · 함정: 시간 표시가 기본값] 이런 시간 표기는 USDA 문법이 아니고, uniform은 타입 이름도 아닙니다.

<details><summary>종합 해설</summary>

정답: A. double size = 0.4처럼 값만 적으면 기본값입니다.  
  
왜 그런가요?  
기본값(default)은 시간과 무관한 값으로 double size = 0.4처럼 작성하고, 타임 샘플은 double size.timeSamples = { 0: 0.4, 24: 0.8 }처럼 작성합니다.  
  
기억 팁: = 값 → 기본값, .timeSamples → 시간별 값.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 1단계 '두 가지 작성 방식'

</details>

### 11. QM-04-011 · D1 1.6 · Intermediate · 적용 · 심화 · code-verified

A string attribute has time samples {0: "open", 10: "closed"}. What does this code print?

> string 어트리뷰트에 타임 샘플 {0: "open", 10: "closed"}가 있습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/G").CreateAttribute("state", Sdf.ValueTypeNames.String)
attr.Set("open", 0)
attr.Set("closed", 10)
print(attr.Get(5), attr.Get(10))
```

- **A.** closed closed
  - [오답 · 함정: 가까운 다음 값] 보간할 수 없는 타입은 다음 값이 아니라 이전 값을 유지합니다. 시간 5는 아직 open입니다.
- **B.** None closed
  - [오답 · 함정: 샘플 사이는 값 없음] 샘플 사이에도 값이 있습니다. 보간할 수 없으면 이전 값을 유지합니다.
- **C.** opclosed closed
  - [오답 · 함정: 문자열도 섞인다] 문자열은 선형 보간되지 않습니다. 글자를 섞는 일은 없습니다.
- **D.** open closed ✅
  - [정답] string은 보간할 수 없는 타입이라 시간 5에서는 이전 샘플 값 open을 유지하고, 시간 10에서는 closed입니다.

<details><summary>종합 해설</summary>

정답: D. string은 보간되지 않아 이전 값(open)을 유지합니다.  
  
왜 그런가요?  
double/float 계열은 기본적으로 선형 보간되지만, string·token·bool·int처럼 보간할 수 없는 타입은 이전 값을 유지(held)합니다.  
  
기억 팁: 글자·참거짓·정수는 계단식.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 12. QM-04-012 · D1 1.6 · Advanced · 분석 · 심화 · code-verified

shot.usda has subLayers = [strong.usda, weak.usda]. strong.usda authors /J.angle samples {0: 0.0, 10: 10.0}; weak.usda authors {5: 99.0}. What does this code print?

> shot.usda의 subLayers = [strong.usda, weak.usda]입니다. strong.usda는 /J.angle에 샘플 {0: 0.0, 10: 10.0}을, weak.usda는 {5: 99.0}을 적었습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
strong = Sdf.Layer.CreateAnonymous("strong.usda")
weak = Sdf.Layer.CreateAnonymous("weak.usda")
root = Sdf.Layer.CreateAnonymous("shot.usda")
root.subLayerPaths = [strong.identifier, weak.identifier]
stage = Usd.Stage.Open(root)
stage.SetEditTarget(weak)
w = stage.OverridePrim("/J").CreateAttribute("angle", Sdf.ValueTypeNames.Double)
w.Set(99.0, 5)
stage.SetEditTarget(strong)
s = stage.OverridePrim("/J").CreateAttribute("angle", Sdf.ValueTypeNames.Double)
s.Set(0.0, 0)
s.Set(10.0, 10)
attr = stage.GetPrimAtPath("/J").GetAttribute("angle")
print(attr.GetTimeSamples(), attr.Get(5))
```

- **A.** [0.0, 5.0, 10.0] 99.0
  - [오답 · 함정: 샘플이 레이어끼리 합쳐진다] 타임 샘플은 레이어끼리 섞이지 않습니다. 가장 강한 레이어의 샘플 묶음이 통째로 이깁니다.
- **B.** [0.0, 10.0] 5.0 ✅
  - [정답] strong.usda의 샘플 묶음 전체가 이기므로 샘플 시간은 0과 10뿐이고, 시간 5는 그 사이를 선형 보간한 5.0입니다.
- **C.** [5.0] 99.0
  - [오답 · 함정: 약한 레이어가 빈 시간을 채운다] 약한 레이어의 샘플은 강한 쪽이 비운 시간이라도 끼어들지 않습니다.
- **D.** [0.0, 5.0, 10.0] 5.0
  - [오답 · 함정: 시간 목록만 합쳐진다] 값은 맞지만 시간 목록도 strong.usda의 것만 나옵니다. weak.usda의 5는 포함되지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 가장 강한 레이어의 타임 샘플 묶음이 통째로 이기고, 그 안에서 보간합니다.  
  
왜 그런가요?  
같은 어트리뷰트에 오피니언이 여러 개면 가장 강한 하나가 이깁니다. 타임 샘플도 레이어마다 하나의 오피니언이라서 약한 레이어의 샘플과 섞이지 않습니다. 결과 값은 이긴 샘플 사이를 선형 보간해 계산합니다.  
  
기억 팁: 샘플은 섞이지 않는다, 이긴 레이어 것만.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간', 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### 13. QM-04-013 · D1 1.7 · Intermediate · 이해 · doc-verified

What is the documentation metadata field used for?

> documentation 메타데이터 필드는 무엇에 쓰입니까?

- **A.** To control which prims are loaded when the stage opens / 스테이지를 열 때 어떤 프림을 로드할지 제어한다
  - [오답 · 함정: 문서 = 로드 설정] 로드 제어는 페이로드와 로드 정책의 일입니다. documentation은 설명 글입니다.
- **B.** To store the change history of every opinion in the layer / 레이어 안 모든 오피니언의 변경 이력을 저장한다
  - [오답 · 함정: 문서 = 버전 이력] 변경 이력은 버전 관리 도구가 다룹니다. 메타데이터에 이력이 쌓이지 않습니다.
- **C.** To hold a human-readable description of a prim or property / 프림이나 프로퍼티에 대한 사람이 읽는 설명을 담는다 ✅
  - [정답] documentation은 프림이나 프로퍼티를 설명하는 글을 담는 메타데이터입니다. 계산이나 합성 결과를 바꾸지 않습니다.
- **D.** To mark a prim as approved for delivery / 프림이 납품 승인되었음을 표시한다
  - [오답 · 함정: 메타데이터로 승인] 메타데이터 표시만으로 승인 절차가 강제되지 않습니다. 승인 기록은 따로 관리합니다.

<details><summary>종합 해설</summary>

정답: C. documentation은 설명 글을 담는 메타데이터입니다.  
  
왜 그런가요?  
메타데이터는 '데이터에 대한 데이터'로 레이어, 프림, 프로퍼티 모두 가질 수 있습니다. documentation처럼 설명만 하는 필드도 있고, active나 instanceable처럼 합성 결과에 직접 영향을 주는 필드도 있습니다.  
  
기억 팁: documentation = 설명서.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 14. QM-04-014 · D1 1.7 · Intermediate · 기억 · doc-verified

Which prim metadata is commonly used to record an asset's identifying name and version?

> 에셋을 식별하는 이름과 버전을 기록하는 데 흔히 쓰는 프림 메타데이터는 무엇입니까?

- **A.** instanceable
  - [오답 · 함정: 공유 설정 = 식별] instanceable은 씬그래프 인스턴싱을 켜는 필드입니다. 식별 정보를 담지 않습니다.
- **B.** assetInfo ✅
  - [정답] assetInfo는 에셋의 이름, 버전 같은 식별 정보를 담는 프림 메타데이터입니다. 릴리스 식별자 기록에도 쓰입니다.
- **C.** upAxis
  - [오답 · 함정: 레이어 정보 = 에셋 정보] upAxis는 위쪽 축을 정하는 레이어 메타데이터입니다.
- **D.** active
  - [오답 · 함정: 활성 = 현재 버전] active는 프림의 활성 여부입니다. 버전과 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 에셋 식별 정보는 assetInfo에 기록합니다.  
  
왜 그런가요?  
프림 메타데이터에는 kind, active, instanceable, apiSchemas, 배리언트 선택, assetInfo, customData, documentation 등이 있습니다. assetInfo는 에셋 이름과 버전 같은 식별 정보를 담고, 페이로드를 언로드해도 보이도록 페이로드 밖에 둡니다.  
  
기억 팁: assetInfo = 에셋 신분증.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 15. QM-04-015 · D1 1.7 · Advanced · 분석 · doc-verified

A supplier modeled a robot in meters but authored no metersPerUnit. Its base is 1.5 units tall. Your pipeline reads units from the file. How tall will the base be treated?

> 협력사가 로봇을 미터 단위로 모델링했지만 metersPerUnit을 작성하지 않았습니다. 베이스 높이는 1.5단위입니다. 우리 파이프라인은 파일의 단위를 읽습니다. 베이스는 몇으로 취급됩니까?

- **A.** 1.5 m, because the modeler worked in meters / 모델러가 미터로 작업했으므로 1.5 m
  - [오답 · 함정: 작성자 의도가 전달된다] 파일에 적히지 않은 의도는 전달되지 않습니다. 도구는 적힌 값이나 폴백만 봅니다.
- **B.** 150 m, because missing units are read as centimeters times 100 / 단위가 없으면 센티미터의 100배로 읽으므로 150 m
  - [오답 · 함정: 방향을 반대로 계산] 폴백 0.01은 1단위 = 1 cm라는 뜻입니다. 크게가 아니라 작게 해석됩니다.
- **C.** It is rejected, because metersPerUnit is mandatory to open a file / metersPerUnit이 없으면 파일을 열 수 없어 거부된다
  - [오답 · 함정: 단위가 없으면 못 연다] 파일은 열립니다. 폴백이 적용되어 조용히 잘못된 크기가 되는 것이 문제입니다.
- **D.** 1.5 cm, because the UsdGeom fallback is 0.01 meters per unit / UsdGeom 폴백이 0.01이므로 1.5 cm ✅
  - [정답] metersPerUnit을 작성하지 않으면 폴백 0.01(센티미터)이 쓰입니다. 1.5단위 × 0.01 m = 0.015 m, 즉 100배 작게 해석됩니다.

<details><summary>종합 해설</summary>

정답: D. metersPerUnit이 없으면 폴백 0.01이 적용되어 1.5 cm로 취급됩니다.  
  
왜 그런가요?  
metersPerUnit을 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 센티미터입니다. 미터로 만든 모델이 단위를 적지 않으면 100배 작게 해석되므로, 에셋 가이드라인으로 단위와 축을 파일에 명시하게 해야 합니다.  
  
기억 팁: 단위는 적어야 전달된다.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### 16. QM-04-016 · D2 2.1 · Beginner · 기억 · doc-verified

Where are sublayers listed in a USDA file?

> USDA 파일에서 서브레이어(sublayer)는 어디에 나열합니까?

- **A.** In a 'references' entry on the root prim / 루트 프림의 'references' 항목에
  - [오답 · 함정: 서브레이어 = 레퍼런스] references는 프림을 가져오는 다른 아크입니다. 레이어 전체를 쌓는 서브레이어와 다릅니다.
- **B.** In layer metadata: subLayers = [@./a.usda@] / 레이어 메타데이터의 subLayers = [@./a.usda@] ✅
  - [정답] 서브레이어는 파일 맨 위 레이어 메타데이터의 subLayers 목록에 적습니다. 목록 앞쪽이 더 강합니다.
- **C.** In a string attribute named sublayers on the /World prim / /World 프림에 만든 sublayers라는 이름의 문자열 어트리뷰트에
  - [오답 · 함정: 어트리뷰트로 연결] 문자열 어트리뷰트는 컴포지션에 참여하지 않습니다. 레이어 메타데이터에 적어야 합니다.
- **D.** In a rel that targets each sublayer file's root prim / 각 서브레이어 파일의 루트 프림을 하나씩 가리키는 rel에
  - [오답 · 함정: rel로 레이어 연결] 릴레이션십은 장면 안의 경로를 가리킬 뿐, 레이어를 스택에 넣지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 서브레이어는 레이어 메타데이터의 subLayers 목록에 적습니다.  
  
왜 그런가요?  
서브레이어는 레이어 전체를 레이어 스택에 쌓는 방식입니다. 레퍼런스는 프림 메타데이터의 references에, 서브레이어는 레이어 메타데이터의 subLayers에 적으며 문자열 어트리뷰트나 rel로 적지 않습니다.  
  
기억 팁: subLayers = 레이어 머리말, references = 프림 괄호.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법', 핵심 용어

</details>

### 17. QM-04-017 · D2 2.1 · Intermediate · 이해 · doc-verified

Can one prim have both a reference and a payload at the same time?

> 프림 하나가 레퍼런스(reference)와 페이로드(payload)를 동시에 가질 수 있습니까?

- **A.** No; a prim may use only one composition arc / 아니요. 프림은 컴포지션 아크를 하나만 쓸 수 있다
  - [오답 · 함정: 아크는 하나만] 아크는 함께 쓸 수 있습니다. 한 프림에 여러 종류의 아크가 있는 것은 흔한 구조입니다.
- **B.** No; a payload must replace the reference first / 아니요. 페이로드가 먼저 레퍼런스를 대체해야 한다
  - [오답 · 함정: 둘 중 하나로 바꿔야 한다] 대체할 필요가 없습니다. 각각 자기 역할로 합성됩니다.
- **C.** Yes, and the payload's opinions win because it loads later / 예. 페이로드가 나중에 로드되므로 페이로드 오피니언이 이긴다
  - [오답 · 함정: 나중 로드 = 더 강함] 로드 시점은 강도와 관계없습니다. LIVRPS에서 P는 R보다 약합니다.
- **D.** Yes; both contribute, and the reference is stronger / 예. 둘 다 기여하며, 둘 중에서는 레퍼런스가 더 강하다 ✅
  - [정답] 아크는 조합할 수 있습니다. 같은 값에 둘 다 오피니언이 있으면 LIVRPS에 따라 레퍼런스(R)가 페이로드(P)보다 강합니다.

<details><summary>종합 해설</summary>

정답: D. 예. 함께 쓸 수 있고, 충돌하면 레퍼런스가 이깁니다.  
  
왜 그런가요?  
컴포지션 메커니즘은 함께 쓸 수 있습니다. 예를 들어 가벼운 구조는 레퍼런스로, 무거운 메시는 페이로드로 같은 프림에 연결할 수 있습니다. 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다.  
  
기억 팁: 아크는 섞어 쓰고, 강도는 LIVRPS로.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 7단계 '아크는 조합해서 쓴다'

</details>

### 18. QM-04-018 · D2 2.2 · Beginner · 이해 · doc-verified

A weaker sublayer is re-saved today, after the stronger sublayer was saved last week. Does the weaker layer now win conflicts?

> 더 강한 서브레이어는 지난주에 저장되었고, 더 약한 서브레이어를 오늘 다시 저장했습니다. 이제 약한 레이어가 충돌에서 이깁니까?

- **A.** No; strength comes from structure, not from save time / 아니요. 강도는 저장 시각이 아니라 구조로 정해진다 ✅
  - [정답] 강도는 레이어 스택에서의 위치와 연결 방식으로 미리 정해집니다. 저장 시각은 영향을 주지 않습니다.
- **B.** Yes; the most recently saved opinion always wins / 예. 가장 최근에 저장된 오피니언이 항상 이긴다
  - [오답 · 함정: 최신 = 최강] '누가 마지막에 말했는가'가 아니라 '누구의 자리가 더 강한가'로 정해집니다.
- **C.** Yes, but only until the stage is closed and reopened / 예. 단, 스테이지를 닫고 다시 열기 전까지만
  - [오답 · 함정: 임시로 이긴다] 열고 닫는 것과 관계없이 처음부터 약한 레이어는 약합니다.
- **D.** Only if the weaker layer is saved in binary format / 약한 레이어를 바이너리로 저장한 경우에만
  - [오답 · 함정: 포맷이 강도를 바꾼다] 포맷은 강도와 관계없습니다. 텍스트든 바이너리든 목록에서의 위치가 같으면 강도도 같습니다.

<details><summary>종합 해설</summary>

정답: A. 아니요. 강도는 구조로 정해지며 저장 시각과 무관합니다.  
  
왜 그런가요?  
강도는 '어디에, 어떤 방식으로 연결되었는가'로 정해집니다. 레이어 스택에서는 subLayers 목록의 앞쪽이 강하고, 다시 저장했다고 순서가 바뀌지 않습니다.  
  
기억 팁: 자리가 강도를 정한다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### 19. QM-04-019 · D2 2.2 · Intermediate · 적용 · doc-verified

/P specializes the class /_Base, which sets x = 1. /P also references an asset that sets x = 3. There is no local opinion. What is x?

> /P는 x = 1을 적은 클래스 /_Base를 스페셜라이즈(specializes)합니다. /P는 x = 3을 적은 에셋도 레퍼런스(reference)합니다. 로컬 오피니언은 없습니다. x는 얼마입니까?

- **A.** 1, because class opinions always beat referenced ones / 1. 클래스의 오피니언은 레퍼런스보다 항상 강하다
  - [오답 · 함정: 클래스 = 항상 강함] 클래스에서 오는 아크 중 인헤릿(I)은 강하지만, 스페셜라이즈(S)는 가장 약합니다.
- **B.** 4, because both opinions are added / 4. 두 오피니언을 더한다
  - [오답 · 함정: 오피니언을 합친다] 컴포지션은 값을 더하지 않습니다. 가장 강한 하나를 고릅니다.
- **C.** 3, because references are stronger than specializes / 3. 레퍼런스가 스페셜라이즈보다 강하다 ✅
  - [정답] LIVRPS에서 R은 S보다 강합니다. 스페셜라이즈는 다른 어떤 아크도 덮어쓸 수 있는 약한 기본값입니다.
- **D.** Undefined; USD reports a composition error / 정해지지 않는다. USD가 컴포지션 오류를 보고한다
  - [오답 · 함정: 충돌 = 오류] 오피니언 충돌은 오류가 아닙니다. 강도 순서로 언제나 하나가 정해집니다.

<details><summary>종합 해설</summary>

정답: C. 레퍼런스(R)가 스페셜라이즈(S)보다 강하므로 3입니다.  
  
왜 그런가요?  
스페셜라이즈는 인헤릿처럼 클래스 프림의 오피니언을 전파하지만, 강도는 가장 약한 S입니다. 그래서 레퍼런스나 로컬 값이 있으면 그쪽이 이깁니다.  
  
기억 팁: S는 맨 끝, 누구에게나 진다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-04-020 · D2 2.2 · Advanced · 분석 · 심화 · code-verified

A shot's /R references asset.usda. In asset.usda, /Robot references part.usda (x = 1), and asset.usda's own sublayer detail.usda overrides /Robot with x = 2. The shot has no opinion on x. What does this code print?

> 샷의 /R이 asset.usda를 레퍼런스(reference)합니다. asset.usda의 /Robot은 part.usda(x = 1)를 레퍼런스하고, asset.usda의 서브레이어 detail.usda는 /Robot에 x = 2를 덮어씁니다. 샷에는 x 오피니언이 없습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
part = Sdf.Layer.CreateAnonymous("part.usda")
part.ImportFromString('#usda 1.0\n(defaultPrim="P")\ndef "P" {\n    double x = 1\n}')
detail = Sdf.Layer.CreateAnonymous("detail.usda")
detail.ImportFromString('#usda 1.0\nover "Robot" {\n    double x = 2\n}')
asset = Sdf.Layer.CreateAnonymous("asset.usda")
asset.ImportFromString('#usda 1.0\n(\n    defaultPrim="Robot"\n    subLayers=[@%s@]\n)\n'
                       'def "Robot" (\n    prepend references = @%s@\n) {\n}' % (detail.identifier, part.identifier))
stage = Usd.Stage.CreateInMemory()
r = stage.DefinePrim("/R")
r.GetReferences().AddReference(asset.identifier)
print(r.GetAttribute("x").Get())
```

- **A.** 1.0
  - [오답 · 함정: 가장 깊은 원본이 이긴다] part.usda는 asset 안에서 R로 들어옵니다. 같은 asset의 레이어 스택에 직접 적은 값(L)이 더 강합니다.
- **B.** 2.0 ✅
  - [정답] asset 안에서 먼저 판단합니다. detail.usda는 asset의 레이어 스택이라 L이고, part.usda는 R이라 L이 이깁니다. 샷에는 다른 값이 없어 2.0입니다.
- **C.** 3.0
  - [오답 · 함정: 단계마다 값을 더한다] 컴포지션은 값을 더하지 않습니다. 각 단계에서 가장 강한 하나만 남습니다.
- **D.** None
  - [오답 · 함정: 레퍼런스가 두 번 겹치면 값이 사라진다] 중첩 레퍼런스도 정상 합성됩니다. 값이 사라지지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 에셋 안에서 레이어 스택의 값(L, 2)이 안쪽 레퍼런스(R, 1)를 이깁니다.  
  
왜 그런가요?  
아크 안에 또 아크가 있으면 안쪽부터 판단합니다. asset.usda와 그 서브레이어 detail.usda는 에셋의 레이어 스택이므로 로컬(L)이고, part.usda는 레퍼런스(R)입니다. 에셋 안에서 2가 이기고, 바깥 샷에서는 에셋 전체가 R 한 칸입니다.  
  
기억 팁: 안쪽 승자부터, 바깥은 한 칸.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### 21. QM-04-021 · D2 2.3 · Intermediate · 적용 · doc-verified

A team used inherits to give all conveyors a default speed, then found that the class value overrides the speeds chosen in each conveyor's variant. They want a default that anything can override. Which arc should they use instead?

> 한 팀이 모든 컨베이어에 기본 속도를 주려고 인헤릿을 썼는데, 클래스 값이 각 컨베이어 배리언트에서 고른 속도를 덮어써 버렸습니다. 무엇이든 덮어쓸 수 있는 기본값이 필요합니다. 대신 어느 아크를 써야 합니까?

- **A.** Specializes / 스페셜라이즈(Specializes) ✅
  - [정답] 스페셜라이즈는 가장 약한 강도로 기본 오피니언을 줍니다. 배리언트, 레퍼런스, 로컬 값이 모두 이를 덮어쓸 수 있습니다.
- **B.** A second inherits arc to a stronger class / 더 강한 클래스로 가는 두 번째 인헤릿
  - [오답 · 함정: 인헤릿을 더 쌓는다] 인헤릿은 V보다 강해서 배리언트 값을 계속 덮어씁니다. 문제의 원인을 반복합니다.
- **C.** A payload holding the default speeds / 기본 속도를 담은 페이로드
  - [오답 · 함정: 페이로드 = 약한 기본값] 페이로드는 로드 제어용입니다. 기본값 전파 구조가 아닙니다.
- **D.** A sublayer placed above every shot layer / 모든 샷 레이어 위에 둔 서브레이어
  - [오답 · 함정: 위에 두면 기본값] 위(앞)에 둔 서브레이어는 오히려 강해집니다. 약한 기본값과 정반대입니다.

<details><summary>종합 해설</summary>

정답: A. 덮어쓸 수 있는 약한 기본값은 스페셜라이즈로 줍니다.  
  
왜 그런가요?  
'모든 같은 종류 프림에 한 번에 수정 사항 전파'는 인헤릿, '기본값은 제공하되 어디서든 덮어쓸 수 있게'는 스페셜라이즈입니다. 가장 약한 기본값이 필요한데 인헤릿을 쓰면 의도보다 강한 오피니언이 됩니다.  
  
기억 팁: 강제 전파 = 인헤릿, 약한 기본값 = 스페셜라이즈.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈', 흔한 실수·로봇 예시

</details>

### 22. QM-04-022 · D2 2.3 · Advanced · 분석 · doc-verified

Requirements: (1) the safety team's speed limits must beat the layout team's values in each shot; (2) each robot chooses its tool; (3) 500 identical totes are placed and should share structure. Which combination fits?

> 요구사항: (1) 각 샷에서 안전팀의 속도 제한이 레이아웃팀 값을 이겨야 하고, (2) 로봇마다 공구를 고르며, (3) 똑같은 토트 500개를 배치하고 구조를 공유해야 합니다. 어떤 조합이 맞습니까?

- **A.** One shared layer for both teams + inherits for tools + payloads for totes / 두 팀 공용 레이어 하나 + 공구는 인헤릿 + 토트는 페이로드
  - [오답 · 함정: 공용 레이어로 충분] 공용 레이어는 강도 순서로 이기게 할 수 없고, 인헤릿은 선택을 표현하지 않으며, 페이로드는 공유가 아니라 로드 제어입니다.
- **B.** Specializes for safety + variant sets for tools + sublayers for totes / 안전은 스페셜라이즈 + 공구는 배리언트 세트 + 토트는 서브레이어
  - [오답 · 함정: 안전 = 약한 기본값] 스페셜라이즈는 가장 약해 '이겨야 하는' 요구와 반대이고, 서브레이어로는 한 에셋을 500곳에 놓을 수 없습니다.
- **C.** Safety sublayer above layout + variant set + instanceable refs / 안전 레이어 위에 + 배리언트 + instanceable 레퍼런스 ✅
  - [정답] 이겨야 할 워크스트림은 앞(강한 위치)의 서브레이어로, 대안 선택은 배리언트 세트로, 반복 배치와 공유는 instanceable 레퍼런스로 표현합니다.
- **D.** Payload for safety + references for tools + one variant per tote / 안전은 페이로드 + 공구는 레퍼런스 + 토트마다 배리언트 하나
  - [오답 · 함정: 아크를 아무렇게나 배정] 페이로드는 강도를 높이지 않고, 배리언트는 동시에 여러 개를 배치하는 기능이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 강한 서브레이어 + 배리언트 세트 + instanceable 레퍼런스의 조합입니다.  
  
왜 그런가요?  
요구사항을 하나씩 구조로 번역합니다. '여러 팀이 같은 경로에 작업하고 한쪽이 이겨야 함' → 서브레이어 순서, '여러 대안 중 선택' → 배리언트 세트, '같은 에셋을 여러 위치에, 반복이 많음' → instanceable 레퍼런스. 여러 요구가 동시에 있으면 아크를 조합합니다.  
  
기억 팁: 요구 하나에 아크 하나, 그리고 조합.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스', 6단계 '요구사항이 여러 개면 조합'

</details>

### 23. QM-04-023 · D2 2.4 · Beginner · 기억 · doc-verified

A reference is authored as @./robot.usda@ with no prim path. Which prim does it bring in?

> 레퍼런스(reference)를 프림 경로 없이 @./robot.usda@로 작성했습니다. 어느 프림을 가져옵니까?

- **A.** The first prim written in robot.usda / robot.usda 파일에 가장 먼저 적힌 프림
  - [오답 · 함정: 첫 번째 프림 자동 선택] 파일에 적힌 순서로 고르지 않습니다. 레이어 메타데이터가 정합니다.
- **B.** Every root prim in robot.usda / robot.usda에 있는 모든 루트 프림 전부
  - [오답 · 함정: 전부 가져온다] 레퍼런스는 프림 하나를 대상 위치로 가져옵니다. 여러 루트를 한꺼번에 가져오지 않습니다.
- **C.** The prim named by robot.usda's defaultPrim / robot.usda의 defaultPrim 프림 ✅
  - [정답] 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다. 그래서 에셋 파일에 defaultPrim을 지정하는 것이 좋은 습관입니다.
- **D.** A prim with the same name as the referencing prim / 레퍼런스하는 쪽 프림과 이름이 같은 프림
  - [오답 · 함정: 이름이 같으면 연결] 이름 일치로 찾지 않습니다. defaultPrim이나 명시한 프림 경로로 정합니다.

<details><summary>종합 해설</summary>

정답: C. 프림 경로를 생략하면 defaultPrim이 사용됩니다.  
  
왜 그런가요?  
references = @./robot.usda@</Robot>처럼 파일과 프림 경로를 지정하며, 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다. defaultPrim이 없으면 레퍼런스가 해석되지 않습니다.  
  
기억 팁: 경로 생략 = defaultPrim.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기'

</details>

### 24. QM-04-024 · D2 2.4 · Intermediate · 이해 · doc-verified

In a large factory scene opened with LoadNone, an engineer loads only Line 3. What is the 'working set'?

> LoadNone으로 연 대형 공장 씬에서 엔지니어가 3번 라인만 로드했습니다. '워킹 세트(working set)'란 무엇입니까?

- **A.** Every prim defined in any layer of the scene / 씬을 이루는 모든 레이어에 정의된 모든 프림
  - [오답 · 함정: 워킹 세트 = 전체 씬] 전체 씬이 아니라 지금 메모리에 올라온 범위를 말합니다.
- **B.** The scene data currently loaded in memory, here Line 3 / 지금 메모리에 로드된 범위(여기서는 3번 라인) ✅
  - [정답] 워킹 세트는 현재 로드되어 메모리에 있는 범위입니다. 페이로드와 로드 정책으로 이 범위를 필요한 만큼만 유지합니다.
- **C.** The list of layers that the engineer is allowed to edit / 그 엔지니어가 편집해도 되는 레이어 목록
  - [오답 · 함정: 워킹 세트 = 편집 권한] 편집 권한은 소유권 규칙의 일입니다. 로드 범위와 다릅니다.
- **D.** The variant selections that are active in Line 3 / 3번 라인에서 현재 활성화된 배리언트 선택
  - [오답 · 함정: 워킹 = 선택된 것] 배리언트 선택은 대안을 고르는 것이고, 워킹 세트는 로드 범위입니다.

<details><summary>종합 해설</summary>

정답: B. 워킹 세트는 현재 메모리에 로드된 씬 데이터 범위입니다.  
  
왜 그런가요?  
페이로드는 '로드 제어가 가능한 레퍼런스'라서 거대한 씬에서 필요한 부분만 메모리에 올릴 수 있습니다. LoadNone으로 연 뒤 필요한 부분만 Load하면 워킹 세트를 작게 유지할 수 있습니다.  
  
기억 팁: working set = 지금 메모리에 있는 것.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 핵심 용어

</details>

### 25. QM-04-025 · D2 2.5 · Intermediate · 적용 · doc-verified

For one shot only, the layout team must bind a different material to a gripper inside the referenced robot asset, which the asset team owns. What is the non-destructive way?

> 한 샷에서만, 레이아웃팀이 에셋팀 소유의 레퍼런스된 로봇 에셋 안 그리퍼에 다른 재질을 연결해야 합니다. 비파괴 방식은 무엇입니까?

- **A.** Author an over on the gripper's binding in the shot layer / 샷 레이어에서 그리퍼 over로 바인딩만 덮어쓴다 ✅
  - [정답] 내 레이어에 over로 필요한 값만 덮어쓰면 원본 에셋은 그대로이고 이 샷에만 적용됩니다.
- **B.** Edit the binding in the robot asset file and notify the asset team / 로봇 에셋 파일의 바인딩을 고치고 에셋팀에 알린다
  - [오답 · 함정: 알리면 괜찮다] 알려도 원본 수정은 모든 샷에 퍼집니다. 이 샷만의 변경은 내 레이어에 적어야 합니다.
- **C.** Copy the robot asset, change the copy, and reference the copy / 로봇 에셋을 복사해 사본을 고치고 사본을 레퍼런스한다
  - [오답 · 함정: 사본으로 분리] 사본은 원본 업데이트를 따라가지 못합니다. 희소 오버라이드가 맞는 방법입니다.
- **D.** Ask the asset team to add a variant just for this shot / 이 샷만을 위한 배리언트를 에셋팀에 추가해 달라고 한다
  - [오답 · 함정: 한 번 쓸 변경을 에셋에] 한 샷의 일회성 변경을 공유 에셋의 대안으로 만들 필요는 없습니다.

<details><summary>종합 해설</summary>

정답: A. 샷의 레이어에 over로 바인딩만 덮어씁니다.  
  
왜 그런가요?  
비파괴 협업은 남의 원본을 고치지 않고 내 레이어에 내 오피니언만 작성하는 방식입니다. over는 프림을 새로 정의하지 않고 기존 프림에 오피니언만 덧붙이므로, 레퍼런스된 에셋 안의 값도 이 방식으로 바꿀 수 있습니다.  
  
기억 팁: 남의 것 위에 내 over.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란', 2단계 '희소(sparse) 오버라이드'

</details>

### 26. QM-04-026 · D2 2.6 · Beginner · 기억 · doc-verified

In Python, what lets you author opinions inside a specific variant?

> Python에서 특정 배리언트 안에 오피니언을 작성하게 해 주는 것은 무엇입니까?

- **A.** stage.SetEditTarget(layer) alone / stage.SetEditTarget(layer)만 쓰기
  - [오답 · 함정: 레이어 지정 = 배리언트 지정] 레이어만 지정하면 배리언트 밖에 기록됩니다. 배리언트 안을 가리키는 설정이 따로 필요합니다.
- **B.** prim.SetActive(False) on the other variants / 다른 배리언트에 prim.SetActive(False)
  - [오답 · 함정: 다른 것을 끄면 된다] active는 프림을 비활성화합니다. 배리언트 안에 쓰는 것과 관계없습니다.
- **C.** A string attribute named after the variant / 배리언트 이름을 딴 문자열 어트리뷰트
  - [오답 · 함정: 이름 붙인 값 = 배리언트] 문자열 값은 컴포지션 구조를 만들지 않습니다.
- **D.** A variant edit context for the chosen variant / 고른 배리언트의 배리언트 편집 컨텍스트 ✅
  - [정답] 배리언트 편집 컨텍스트(variant edit context) 안에서 작성한 오피니언은 그 배리언트 안에 기록됩니다.

<details><summary>종합 해설</summary>

정답: D. 배리언트 편집 컨텍스트를 쓰면 그 배리언트 안에 오피니언이 기록됩니다.  
  
왜 그런가요?  
배리언트 선택을 정한 뒤 그 배리언트의 편집 컨텍스트에 들어가 작성하면 오피니언이 배리언트 안에 들어갑니다. 컨텍스트 없이 쓰면 배리언트 밖, 즉 모든 배리언트에 공통인 위치에 기록됩니다.  
  
기억 팁: 배리언트 안에 쓰려면 컨텍스트에 들어간다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 핵심 용어

</details>

### 27. QM-04-027 · D2 2.6 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
robot = stage.DefinePrim("/Robot")
vset = robot.GetVariantSets().AddVariantSet("gripper")
for name in ("suction", "finger"):
    vset.AddVariant(name)
vset.SetVariantSelection("suction")
print(vset.GetVariantNames(), vset.GetVariantSelection())
```

- **A.** ['suction', 'finger'] suction
  - [오답 · 함정: 추가한 순서대로] GetVariantNames()는 추가한 순서가 아니라 이름 순으로 정렬해 돌려줍니다.
- **B.** ['finger', 'suction'] suction ✅
  - [정답] 세트에 있는 배리언트 이름 목록(정렬됨)과 현재 선택 suction이 나옵니다. 한 세트에서 선택은 하나입니다.
- **C.** ['finger', 'suction'] finger
  - [오답 · 함정: 목록의 첫 번째가 선택] 선택은 SetVariantSelection으로 적은 값입니다. 첫 번째가 자동 선택되지 않습니다.
- **D.** ['finger', 'suction'] ['finger', 'suction']
  - [오답 · 함정: 여러 개 동시 선택] 한 배리언트 세트에서는 한 번에 하나만 선택됩니다.

<details><summary>종합 해설</summary>

정답: B. 배리언트 목록은 ['finger', 'suction'], 현재 선택은 suction입니다.  
  
왜 그런가요?  
배리언트 세트는 이름 있는 대안 묶음이고, 세트마다 한 번에 하나만 선택됩니다. 선택은 메타데이터 오피니언이라 SetVariantSelection으로 적은 값이 GetVariantSelection()으로 나옵니다. 첫 번째 배리언트가 자동으로 선택되는 일은 없습니다.  
  
기억 팁: 목록은 여러 개, 선택은 하나.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트', 2단계 '선택도 오피니언이다'

</details>

### 28. QM-04-028 · D2 2.7 · Intermediate · 분석 · doc-verified

Your fixes in layout.usda never show up. shot.usda lists subLayers = [@./lighting.usda@, @./layuot.usda@]. What is the most likely cause?

> layout.usda에 적은 수정이 전혀 반영되지 않습니다. shot.usda에는 subLayers = [@./lighting.usda@, @./layuot.usda@]가 적혀 있습니다. 가장 가능성 높은 원인은 무엇입니까?

- **A.** lighting.usda is stronger and overrides every value in layout.usda / lighting.usda가 더 강해서 layout.usda의 모든 값을 덮어쓴다
  - [오답 · 함정: 강도부터 의심] 강도로 일부 값이 가려질 수는 있지만 '전혀' 반영되지 않는다면 레이어 참여부터 확인해야 합니다.
- **B.** layout.usda must be saved in .usdc to be composed / layout.usda가 합성되려면 .usdc로 저장해야 한다
  - [오답 · 함정: 포맷 문제] 포맷은 합성 참여와 관계없습니다. .usda 레이어도 경로만 맞으면 정상적으로 합성됩니다.
- **C.** The path is misspelled, so layout.usda never joins the stage / 경로 오타 때문에 layout.usda가 스테이지에 포함되지 않는다 ✅
  - [정답] 'layuot'는 오타입니다. 서브레이어 경로가 해석되지 않으면 그 레이어의 오피니언은 하나도 참여하지 못합니다.
- **D.** The edits need time samples instead of default values / 수정 값을 기본값이 아니라 타임 샘플로 적어야 한다
  - [오답 · 함정: 값 종류 문제] 값 종류는 일부 질의 결과에 영향을 줄 뿐, 레이어 전체가 무시되는 원인이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 서브레이어 경로 오타로 레이어가 스테이지에 참여하지 못합니다.  
  
왜 그런가요?  
진단은 순서대로 합니다. 대상 확인 다음은 '레이어 참여'입니다. 서브레이어 목록, 레퍼런스 경로 오타, 에셋 경로 해석 실패가 있으면 그 레이어의 오피니언은 아무 데도 반영되지 않습니다. 더 강한 레이어를 의심하는 것은 그다음입니다.  
  
기억 팁: 전혀 안 보이면 참여부터.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 2단계 '대상과 레이어 참여 확인'

</details>

### 29. QM-04-029 · D2 2.7 · Advanced · 분석 · 심화 · code-verified

anim.usda (weaker) authors time samples for /L.intensity; lighting.usda (stronger) authors only a default of 300. What does this code print?

> anim.usda(더 약함)는 /L.intensity에 타임 샘플을 적었고, lighting.usda(더 강함)는 기본값 300만 적었습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
lighting = Sdf.Layer.CreateAnonymous("lighting.usda")
anim = Sdf.Layer.CreateAnonymous("anim.usda")
root = Sdf.Layer.CreateAnonymous("shot.usda")
root.subLayerPaths = [lighting.identifier, anim.identifier]
stage = Usd.Stage.Open(root)
stage.SetEditTarget(anim)
a = stage.OverridePrim("/L").CreateAttribute("intensity", Sdf.ValueTypeNames.Float)
a.Set(100.0, 0)
a.Set(500.0, 24)
stage.SetEditTarget(lighting)
stage.OverridePrim("/L").CreateAttribute("intensity", Sdf.ValueTypeNames.Float).Set(300.0)
attr = stage.GetPrimAtPath("/L").GetAttribute("intensity")
print(attr.GetResolveInfo().GetSource(), attr.Get(12))
```

- **A.** Usd.ResolveInfoSourceDefault 300.0 ✅
  - [정답] 더 강한 레이어의 기본값이 이기므로 값의 출처는 Default이고, 시간 12에서도 300.0입니다. 약한 레이어의 타임 샘플은 가려집니다.
- **B.** Usd.ResolveInfoSourceTimeSamples 300.0
  - [오답 · 함정: 샘플이 있으면 샘플이 출처] 샘플은 약한 레이어에 있어 이기지 못합니다. 이긴 오피니언은 기본값입니다.
- **C.** Usd.ResolveInfoSourceTimeSamples 233.3
  - [오답 · 함정: 시간 질의는 항상 샘플을 쓴다] 숫자 시간으로 질의해도, 가장 강한 오피니언이 기본값이면 그 기본값이 나옵니다.
- **D.** Usd.ResolveInfoSourceFallback 300.0
  - [오답 · 함정: 작성 안 한 값 = 폴백] 폴백은 아무도 값을 작성하지 않았을 때 스키마가 주는 값입니다. 여기서는 기본값이 작성되었습니다.

<details><summary>종합 해설</summary>

정답: A. 강한 레이어의 기본값이 이겨 출처는 Default, 값은 300.0입니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다. GetResolveInfo()는 값이 기본값·타임 샘플·폴백 중 어디서 왔는지 알려 주므로, '애니메이션을 적었는데 움직이지 않는다'는 문제를 진단할 때 씁니다.  
  
기억 팁: 샘플이 안 먹으면 ResolveInfo로 출처 확인.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태', 6단계 '진단 도구'

</details>

### 30. QM-04-030 · D3 3.1 · Beginner · 기억 · doc-verified

In workstream modeling, what does it mean to publish?

> 워크스트림 모델링에서 퍼블리시(publish)한다는 것은 무슨 뜻입니까?

- **A.** To print the layer for a paper review / 종이 리뷰를 위해 레이어를 출력한다
  - [오답 · 함정: publish = 인쇄] 여기서 퍼블리시는 다른 팀이 쓰도록 결과를 확정하는 행위입니다.
- **B.** To merge every team's layer into one file / 모든 팀의 레이어를 파일 하나로 모두 합친다
  - [오답 · 함정: publish = 병합] 병합하면 팀별 레이어 구조가 사라집니다. 퍼블리시는 합치기가 아닙니다.
- **C.** To delete old sublayers from the stack / 스택에서 예전 서브레이어를 지운다
  - [오답 · 함정: publish = 정리] 예전 레이어를 지우는 정리 작업과 다른 개념입니다. 퍼블리시는 결과를 넘기는 행위입니다.
- **D.** To release a result for other teams / 다른 팀이 쓰도록 결과를 확정한다 ✅
  - [정답] 퍼블리시는 결과물을 공개·확정해 다음 팀이 입력으로 쓸 수 있게 하는 것입니다. 무엇을 퍼블리시하는지가 책임 정의의 일부입니다.

<details><summary>종합 해설</summary>

정답: D. 퍼블리시는 다른 팀이 쓰도록 결과물을 공개·확정하는 것입니다.  
  
왜 그런가요?  
워크스트림을 정의할 때는 어떤 팀이 어떤 경로·프로퍼티를 쓰는지, 무엇을 입력으로 받고 무엇을 출력(퍼블리시)하는지를 먼저 정리합니다.  
  
기억 팁: publish = 남이 쓸 수 있게 확정.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 2단계 '책임 정의'

</details>

### 31. QM-04-031 · D3 3.1 · Intermediate · 이해 · doc-verified

When ordering workstream sublayers in a shot, what should the order express?

> 샷에서 워크스트림 서브레이어의 순서를 정할 때 그 순서는 무엇을 나타내야 합니까?

- **A.** Which team must win when two teams conflict / 두 팀이 충돌할 때 어느 팀이 이겨야 하는지 ✅
  - [정답] 서브레이어 순서는 강도입니다. 충돌 시 이겨야 할 작업을 앞(더 강한 위치)에 둡니다.
- **B.** The order in which the teams finished their work / 각 팀이 자기 작업을 끝낸 시간 순서
  - [오답 · 함정: 순서 = 작업 순서] 서브레이어 순서를 작업 순서로 오해한 것입니다. 끝낸 순서는 강도와 관계없습니다.
- **C.** Alphabetical order of the layer file names / 레이어 파일 이름을 알파벳으로 정렬한 순서
  - [오답 · 함정: 정렬 규칙] 이름 순서는 의미가 없습니다. 어떤 작업이 이겨야 하는지로 정합니다.
- **D.** The size of each layer, largest first / 각 레이어 파일의 크기, 큰 것부터 차례로
  - [오답 · 함정: 큰 레이어가 중요] 파일 크기는 강도 결정과 무관합니다. 내용이 많다고 더 강해지지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 순서는 충돌 시 어느 워크스트림이 이겨야 하는지를 나타냅니다.  
  
왜 그런가요?  
워크스트림 모델링은 책임 정의 → 레이어 배치 → 강도 순서로 진행합니다. 서브레이어 순서를 작업 순서로 오해하는 것은 흔한 실수입니다.  
  
기억 팁: 앞 = 이겨야 할 팀.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### 32. QM-04-032 · D3 3.2 · Beginner · 기억 · doc-verified

In a workflow diagram, which item is an artifact?

> 워크플로 다이어그램에서 산출물(artifact)에 해당하는 것은 무엇입니까?

- **A.** The CAD team / CAD 설계 팀
  - [오답 · 함정: 팀 = 산출물] CAD 팀은 데이터를 만들어 내보내는 생산자입니다. 산출물은 팀이 아니라 파일입니다.
- **B.** The simulator / 시뮬레이터(Isaac Sim 등)
  - [오답 · 함정: 도구 = 산출물] 시뮬레이터는 데이터를 받아 쓰는 소비자입니다.
- **C.** cell_layout.usda ✅
  - [정답] cell_layout.usda처럼 생산자와 소비자 사이를 오가는 파일이 산출물입니다.
- **D.** A unit and axis check / 단위·축 확인 단계
  - [오답 · 함정: 검사 = 산출물] 단위·축 확인은 다이어그램의 검사(check) 요소입니다.

<details><summary>종합 해설</summary>

정답: C. 산출물은 cell_layout.usda 같은 전달 파일입니다.  
  
왜 그런가요?  
좋은 워크플로 다이어그램은 생산자, 산출물(robot_asset.usd, cell_layout.usda, delivery.usdz), 소비자, 검사, 화살표 라벨, 퍼블리시 경계와 소유자를 보여 줍니다.  
  
기억 팁: 산출물 = 오가는 파일.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자'

</details>

### 33. QM-04-033 · D3 3.2 · Intermediate · 분석 · doc-verified

A pipeline diagram omits all check steps. A unit error is found only at final review. What has the diagram made hard?

> 파이프라인 다이어그램에 검사 단계가 하나도 없습니다. 단위 오류가 최종 리뷰에서야 발견되었습니다. 이 다이어그램 때문에 무엇이 어려워졌습니까?

- **A.** Rendering the final review images / 최종 리뷰용 이미지를 렌더링하기
  - [오답 · 함정: 다이어그램이 렌더링을 막는다] 다이어그램은 렌더링에 관여하지 않습니다.
- **B.** Tracing where the error entered / 오류가 들어온 지점 추적하기 ✅
  - [정답] 검사 단계가 없으면 어느 경계에서 무엇이 확인되었는지 알 수 없어, 문제 발생 지점을 추적하기 어렵습니다.
- **C.** Opening the USD files in the simulator / 시뮬레이터에서 USD 파일을 열기
  - [오답 · 함정: 다이어그램이 파일을 연다] 파일 열기는 다이어그램과 관계없습니다.
- **D.** Choosing between usda and usdc / usda와 usdc 중 선택하기
  - [오답 · 함정: 포맷 선택 문제] 포맷 선택은 이 문제의 핵심이 아닙니다. 빠진 것은 검사 단계입니다.

<details><summary>종합 해설</summary>

정답: B. 검사 단계를 빼면 문제 발생 지점을 추적할 수 없습니다.  
  
왜 그런가요?  
다이어그램에는 에셋 검증, 단위·축 확인, 리뷰 승인 같은 검사를 표시해야 합니다. 그래야 단위 오류 같은 문제가 어느 단계에서 생겼는지, 어디서 잡았어야 하는지 바로 보입니다.  
  
기억 팁: 검사를 그려야 추적된다.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 흔한 실수·로봇 예시

</details>

### 34. QM-04-034 · D3 3.3 · Intermediate · 이해 · doc-verified

An asset renames its child prim Gripper to EndEffector. A shot's 'over "Gripper"' that sets a color stops working. Why is there usually no error?

> 에셋이 자식 프림 Gripper의 이름을 EndEffector로 바꿨습니다. 색을 설정하던 샷의 'over "Gripper"'가 더 이상 동작하지 않습니다. 보통 오류가 나지 않는 이유는 무엇입니까?

- **A.** USD automatically redirects overs to the renamed prim / USD가 over를 이름이 바뀐 프림으로 자동 연결한다
  - [오답 · 함정: 이름 변경을 자동 추적] USD는 이름 변경을 추적하지 않습니다. 그래서 오버라이드가 끊깁니다.
- **B.** Overs are ignored completely once an asset changes version / 에셋 버전이 바뀌면 over는 모두 무시된다
  - [오답 · 함정: 버전업 = 오버라이드 초기화] 다른 경로의 over는 계속 동작합니다. 경로가 바뀐 것만 끊깁니다.
- **C.** Color opinions are never validated by USD / USD는 색 오피니언을 검증하지 않는다
  - [오답 · 함정: 색이라서] 값 종류와 관계없이 같은 현상이 생깁니다. 원인은 경로입니다.
- **D.** An over on the old path is still valid; it matches nothing / 옛 경로의 over도 유효해서 그냥 아무것과도 안 맞는다 ✅
  - [정답] over는 경로에 오피니언을 덧붙일 뿐입니다. 그 경로에 정의된 프림이 없어지면 아무것에도 적용되지 않고 조용히 남습니다.

<details><summary>종합 해설</summary>

정답: D. 옛 경로의 over는 오류 없이 남지만 어떤 프림에도 적용되지 않습니다.  
  
왜 그런가요?  
프림 경로는 다른 팀이 의존하는 인터페이스입니다. 에셋에서 이름만 바꿔도 경로 기반 오버라이드는 더 이상 아무 프림에도 적용되지 않고, 오류 없이 조용히 무시되는 경우가 많습니다. 그래서 공개 경로는 안정적으로 유지하고 변경은 미리 알립니다.  
  
기억 팁: 이름 변경 = 조용한 단절.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 1단계 '프림 경로는 인터페이스다'

</details>

### 35. QM-04-035 · D3 3.4 · Intermediate · 분석 · doc-verified

A team saved shot.usda's layer stack structure but did not record which version of each member file was used. Can they reproduce last week's review exactly?

> 한 팀이 shot.usda의 레이어 스택 구조는 저장했지만, 각 구성 파일이 어떤 버전이었는지는 기록하지 않았습니다. 지난주 리뷰를 정확히 재현할 수 있습니까?

- **A.** No; without file versions, contents may have changed / 아니요. 파일 버전이 없으면 내용이 바뀌었을 수 있다 ✅
  - [정답] 레이어 스택 구조만 저장해도, 그 안의 각 파일이 어떤 버전이었는지 모르면 재현할 수 없습니다.
- **B.** Yes; the layer stack fully defines the scene / 예. 레이어 스택이 장면을 완전히 정의한다
  - [오답 · 함정: 구조 = 내용] 구조는 어떤 파일을 어떤 순서로 쓰는지만 말합니다. 파일 내용은 시간이 지나면 바뀔 수 있습니다.
- **C.** Yes, if the files are saved in .usdc / 예. 파일이 .usdc로 저장되어 있다면
  - [오답 · 함정: 바이너리는 변하지 않는다] 포맷과 관계없이 파일은 다시 저장되면 바뀝니다.
- **D.** Yes, because USD keeps an internal history of every layer / 예. USD는 모든 레이어의 내부 이력을 보관한다
  - [오답 · 함정: USD에 버전 이력이 있다] USD 레이어는 변경 이력을 보관하지 않습니다. 이력은 버전 관리 도구가 맡습니다.

<details><summary>종합 해설</summary>

정답: A. 레이어 스택만으로는 재현할 수 없고 각 파일의 버전 기록이 필요합니다.  
  
왜 그런가요?  
재현에는 고정된 경로나 식별자, 그리고 결과물을 만든 모든 에셋과 의존성의 정확한 버전 목록(매니페스트)이 필요합니다.  
  
기억 팁: 구조 + 버전 = 재현.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다'

</details>

### 36. QM-04-036 · D3 3.5 · Intermediate · 이해 · doc-verified

Your team decides to create a custom schema. Which new responsibility comes with it?

> 팀이 커스텀 스키마를 만들기로 했습니다. 이에 따라 새로 생기는 책임은 무엇입니까?

- **A.** None; once registered, a schema maintains itself / 없다. 한 번 등록하면 스키마는 스스로 유지된다
  - [오답 · 함정: 만들면 끝] 스키마도 소프트웨어처럼 계속 관리해야 합니다. 정의가 바뀌면 소비자에게 다시 배포해야 합니다.
- **B.** Converting every layer to .usdc so the schema can be read / 스키마를 읽을 수 있도록 모든 레이어를 .usdc로 변환하기
  - [오답 · 함정: 스키마는 바이너리 필요] 스키마는 포맷과 관계없습니다. 텍스트 레이어에서도 똑같이 적용됩니다.
- **C.** Distributing, versioning and documenting it / 모든 소비자를 위해 배포·버전 관리·문서화하기 ✅
  - [정답] 스키마를 만들면 배포, 버전 관리, 문서화 같은 유지보수 책임이 생기고, 각 소비자가 설치·해석하도록 지원해야 합니다.
- **D.** Removing all existing custom properties from the assets / 에셋의 기존 커스텀 프로퍼티를 모두 지우기
  - [오답 · 함정: 스키마 = 프로퍼티 금지] 스키마 도입이 기존 프로퍼티 삭제를 요구하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 커스텀 스키마는 배포·버전 관리·문서화 책임을 가져옵니다.  
  
왜 그런가요?  
스키마를 만든다고 다른 애플리케이션이 자동으로 이해하지 않습니다. 각 소비자가 스키마 플러그인을 설치하고 해석 로직을 구현해야 하므로, 스키마를 만든 팀은 이를 계속 배포하고 관리해야 합니다.  
  
기억 팁: 스키마 = 계속 관리할 제품.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 4단계 '스키마에는 책임이 따른다'

</details>

### 37. QM-04-037 · D3 3.6 · Beginner · 기억 · doc-verified

In a production pipeline, what is a handoff?

> 제작 파이프라인에서 핸드오프(handoff)란 무엇입니까?

- **A.** A rule that decides which layer is strongest / 어느 레이어가 가장 강한지 정하는 규칙
  - [오답 · 함정: 핸드오프 = 강도] 어느 레이어가 강한지는 강도 순서의 문제입니다. 핸드오프와는 다른 개념입니다.
- **B.** When one team's result passes to the next team / 한 팀의 결과물이 다음 팀으로 넘어가는 순간 ✅
  - [정답] 핸드오프는 결과물이 다음 단계나 팀으로 넘어가는 지점이며, 문제가 가장 많이 생기는 곳입니다.
- **C.** A Python call that saves every open layer / 열린 모든 레이어를 저장하는 Python 호출
  - [오답 · 함정: 핸드오프 = API] 특정 API가 아니라 작업 흐름의 지점입니다.
- **D.** A variant that hands control to another tool / 다른 도구에 제어를 넘기는 배리언트
  - [오답 · 함정: 핸드오프 = 배리언트] 배리언트는 대안 선택 기능입니다. 팀 사이에 결과를 넘기는 것과 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 핸드오프는 결과물이 다음 팀으로 넘어가는 순간입니다.  
  
왜 그런가요?  
좋은 핸드오프에는 무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지가 명시되어야 합니다.  
  
기억 팁: handoff = 바통 터치.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 1단계 '핸드오프란'

</details>

### 38. QM-04-038 · D3 3.6 · Advanced · 분석 · doc-verified

Sensor-mount offsets were validated against a robot link mesh. In the next release, only the link's display color changed; vertices and faces are unchanged. What is the right response?

> 센서 마운트 오프셋은 로봇 링크 메시를 기준으로 검증되었습니다. 다음 릴리스에서는 링크의 표시 색만 바뀌었고 정점과 면은 그대로입니다. 올바른 대응은 무엇입니까?

- **A.** Re-run every check in the pipeline, since any change invalidates all / 어떤 변경이든 모든 승인이 무효이므로 파이프라인의 모든 검사를 다시 실행한다
  - [오답 · 함정: 모든 변경 = 전체 재검사] 영향이 없는 검사까지 모두 다시 돌리면 비용만 듭니다. 영향 범위를 판단합니다.
- **B.** Skip all checks, because colors never matter downstream / 색은 하위 작업에 절대 중요하지 않으므로 검사를 모두 건너뛴다
  - [오답 · 함정: 색은 무관] 색이 영향을 주는 검사(렌더 확인 등)는 있을 수 있습니다. 무조건 건너뛰지 않습니다.
- **C.** Freeze the asset so that no future release can change it / 앞으로 어떤 릴리스도 바꿀 수 없도록 에셋을 동결한다
  - [오답 · 함정: 변경 금지] 변경을 영원히 막는 것은 좋은 방법이 아닙니다. 에셋은 계속 개선되어야 합니다.
- **D.** Re-run only affected checks; record that offsets still hold / 변경에 영향받는 검사만 다시 하고 오프셋 검증이 유효함을 기록한다 ✅
  - [정답] 토폴로지가 그대로라 오프셋 검증은 유효할 수 있습니다. 바뀐 것(색)에 영향받는 검사만 다시 실행하고 판단 근거를 기록합니다.

<details><summary>종합 해설</summary>

정답: D. 바뀐 내용에 영향받는 검사만 다시 하고 그 판단을 기록합니다.  
  
왜 그런가요?  
입력이 바뀌면 관련 검사를 다시 실행해야 합니다. 토폴로지(정점 구조)가 바뀌면 UV·스키닝·충돌체·센서 마운트 검사가 필요할 수 있지만, 색만 바뀌었다면 영향 범위가 다릅니다. 무엇이 바뀌었는지로 다시 할 검사를 고릅니다.  
  
기억 팁: 무엇이 바뀌었나 → 그에 묶인 검사만.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각', 5단계 '피해야 할 방법'

</details>

### 39. QM-04-039 · D3 3.7 · Beginner · 기억 · doc-verified

If a layer does not author upAxis, which axis does UsdGeom use as the fallback?

> 레이어에 upAxis가 작성되지 않으면 UsdGeom은 어떤 축을 폴백으로 씁니까?

- **A.** Y (Y-up) ✅
  - [정답] upAxis를 작성하지 않으면 폴백은 Y입니다. Z-up 파이프라인이라면 반드시 파일에 명시해야 합니다.
- **B.** Z (Z-up)
  - [오답 · 함정: 로보틱스는 Z가 기본] 많은 로보틱스 도구가 Z-up을 쓰지만 USD 폴백은 Y입니다.
- **C.** X (X-up)
  - [오답 · 함정: 첫 번째 축] X는 upAxis 폴백이 아닙니다. upAxis에는 Y와 Z만 쓰며 폴백은 Y입니다.
- **D.** None; the stage refuses to open / 없다. 스테이지가 열리지 않는다
  - [오답 · 함정: 없으면 오류] 축이 없어도 열립니다. 폴백이 조용히 적용되는 것이 위험입니다.

<details><summary>종합 해설</summary>

정답: A. upAxis 폴백은 Y입니다.  
  
왜 그런가요?  
가이드라인은 단위와 축을 명시하도록 요구합니다. 작성하지 않으면 metersPerUnit은 0.01, upAxis는 Y가 폴백으로 쓰입니다.  
  
기억 팁: 안 적으면 Y-up, 센티미터.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조'

</details>

### 40. QM-04-040 · D3 3.7 · Intermediate · 기억 · doc-verified

Besides usdchecker, which newer OpenUSD framework is used to validate assets against rules?

> usdchecker 외에, 규칙에 맞는지 에셋을 검증하는 데 쓰는 더 새로운 OpenUSD 프레임워크는 무엇입니까?

- **A.** UsdImaging
  - [오답 · 함정: 이미징 = 검사] UsdImaging은 Hydra의 씬 델리게이트입니다. 규칙 검사를 하지 않습니다.
- **B.** UsdSkelImaging
  - [오답 · 함정: Usd로 시작하면 검사 도구] UsdSkelImaging은 스켈레톤을 그리기 위한 이미징 모듈입니다.
- **C.** Hydra (HdStorm)
  - [오답 · 함정: 렌더링 = 검증] Hydra는 렌더링 프레임워크입니다. 에셋 규칙을 검사하지 않습니다.
- **D.** UsdValidation ✅
  - [정답] 최신 OpenUSD는 UsdValidation 프레임워크로 규칙 기반 검사를 제공합니다. usdchecker와 함께 계약을 자동 검증하는 데 씁니다.

<details><summary>종합 해설</summary>

정답: D. 규칙 검증 프레임워크는 UsdValidation입니다.  
  
왜 그런가요?  
에셋 가이드라인은 검증되어야 의미가 있습니다. usdchecker(또는 최신 UsdValidation 프레임워크) 같은 자동 검사로 규칙 위반을 찾고, 깨끗한 환경에서 열어 확인합니다.  
  
기억 팁: 계약은 자동 검사로 지킨다.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다'

</details>

### 41. QM-04-041 · D3 3.8 · Intermediate · 이해 · doc-verified

What does a stage population mask do?

> 스테이지 population mask는 무엇을 합니까?

- **A.** It hides prims in the viewport but keeps them composed / 뷰포트에서 프림을 숨기지만 합성은 그대로 한다
  - [오답 · 함정: 마스크 = 표시 숨김] 숨기기와 달리 마스크 밖의 프림은 아예 구성되지 않습니다.
- **B.** It limits which prim paths are composed onto the stage / 스테이지에 구성할 프림 경로 범위를 제한한다 ✅
  - [정답] population mask는 스테이지에 구성할 프림 경로 범위를 제한해, 필요한 부분만 열어 시간과 메모리를 줄입니다.
- **C.** It converts heavy meshes to bounding boxes / 무거운 메시를 바운딩 박스로 바꾼다
  - [오답 · 함정: 마스크 = 단순화] 형상을 바꾸지 않습니다. 구성할 범위를 고를 뿐입니다.
- **D.** It prevents other teams from editing certain paths / 다른 팀이 특정 경로를 편집하지 못하게 막는다
  - [오답 · 함정: 마스크 = 권한] 편집 권한 기능이 아닙니다. 편집 규칙은 소유권과 편집 대상으로 다룹니다.

<details><summary>종합 해설</summary>

정답: B. population mask는 구성할 프림 경로 범위를 제한합니다.  
  
왜 그런가요?  
씬을 여는 데 오래 걸리고 메모리가 부족하다면, 페이로드와 로드 정책(LoadNone 후 필요한 부분만 로드), 그리고 스테이지 population mask가 맞는 해결책입니다.  
  
기억 팁: mask = 필요한 경로만 연다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드'

</details>

### 42. QM-04-042 · D3 3.8 · Advanced · 분석 · doc-verified

Measurements show two problems: opening the factory scene takes 6 minutes because every line loads, and design approvals wait 3 days in a review queue. Which plan matches the measurements?

> 측정 결과 두 문제가 있습니다. 모든 라인이 로드되어 공장 씬 열기에 6분이 걸리고, 설계 승인이 리뷰 대기열에서 3일씩 기다립니다. 측정에 맞는 계획은 무엇입니까?

- **A.** Convert all references to payloads; this will fix both problems / 모든 레퍼런스를 페이로드로 바꾼다. 두 문제가 모두 해결된다
  - [오답 · 함정: 기술로 프로세스 해결] 페이로드는 열기 시간에는 맞지만 승인 대기열은 사람·프로세스 문제라 해결되지 않습니다.
- **B.** Mark everything instanceable, then re-measure only open time / 모든 것을 instanceable로 지정하고 열기 시간만 다시 잰다
  - [오답 · 함정: 인스턴싱 = 만능] 측정된 원인은 '모든 라인 로드'입니다. 반복 구조 공유가 아니라 로드 범위를 줄여야 합니다.
- **C.** Payloads + LoadNone; fix the review process; re-measure / 페이로드 + LoadNone, 리뷰 절차 개선, 다시 측정 ✅
  - [정답] 병목마다 맞는 해결책을 고릅니다. 로드 범위 문제에는 페이로드와 로드 정책, 승인 지연에는 담당자·절차 정비가 맞고, 변경 후 다시 측정합니다.
- **D.** Convert all layers to .usda so reviewers can read them faster / 리뷰어가 빨리 읽도록 모든 레이어를 .usda로 바꾼다
  - [오답 · 함정: 텍스트면 승인도 빨라진다] 포맷은 승인 대기열의 원인이 아닙니다. 큰 텍스트 레이어는 오히려 열기를 느리게 합니다.

<details><summary>종합 해설</summary>

정답: C. 열기 시간에는 페이로드·LoadNone, 승인 지연에는 프로세스 개선이 맞습니다.  
  
왜 그런가요?  
먼저 병목을 측정하고 그에 맞는 기능을 고릅니다. 씬 열기와 메모리 문제는 페이로드와 로드 정책, 리뷰 승인 지연은 프로세스 문제이므로 해결책도 프로세스입니다. 변경 후에는 대표 씬에서 다시 측정합니다.  
  
기억 팁: 병목이 둘이면 해결책도 둘.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드', 4단계 '덮어쓰기와 승인 지연 → 사람과 절차'

</details>

### 43. QM-04-043 · D4 4.1 · Intermediate · 적용 · doc-verified

A benefit statement says: 'Per-team layers will cut overwrite rework from 14 to 5 items per sprint on one pilot line.' What else should it state?

> 효과 문장이 '한 파일럿 라인에서 팀별 레이어로 스프린트당 덮어쓰기 재작업을 14건에서 5건으로 줄인다'라고 말합니다. 무엇을 더 적어야 합니까?

- **A.** Its assumptions, e.g. our tools read per-team layers / 가정. 예: 우리 도구가 팀별 레이어를 읽을 수 있다 ✅
  - [정답] 측정 가능한 목표와 범위는 이미 있습니다. 남은 요소는 가정입니다. 가정이 틀리면 목표도 달라질 수 있음을 밝혀야 신뢰가 생깁니다.
- **B.** A promise that all future projects will see the same result / 앞으로 모든 프로젝트가 같은 결과를 얻는다는 약속
  - [오답 · 함정: 일반화해 약속] 파일럿 결과를 모든 프로젝트로 일반화하면 과장이 됩니다.
- **C.** The number of USD files that will be converted / 파일럿 기간에 변환할 USD 파일의 수
  - [오답 · 함정: 활동량 추가] 변환 파일 수는 활동 지표입니다. 효과 문장의 필수 요소가 아닙니다.
- **D.** A list of every OpenUSD feature the team might use / 팀이 쓸 수도 있는 모든 OpenUSD 기능 목록
  - [오답 · 함정: 기능 목록이 설득한다] 기능 목록이 아니라 결과·범위·가정으로 설명합니다.

<details><summary>종합 해설</summary>

정답: A. 목표와 범위에 더해 가정을 적어야 합니다.  
  
왜 그런가요?  
좋은 효과 문장은 ① 측정 가능한 목표, ② 범위(한 개 파일럿 라인), ③ 가정을 함께 적습니다. 또 전제와 남은 통합 작업을 숨기지 않아야 합니다.  
  
기억 팁: 목표 + 범위 + 가정.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 6단계 '좋은 효과 문장의 세 요소'

</details>

### 44. QM-04-044 · D4 4.2 · Beginner · 이해 · doc-verified

In a Hydra-enabled application, what does it mean to 'swap delegates'?

> Hydra를 지원하는 애플리케이션에서 '델리게이트를 바꾼다(swap delegates)'는 무슨 뜻입니까?

- **A.** To exchange layers between two teams / 두 팀이 레이어를 서로 바꾼다
  - [오답 · 함정: 델리게이트 = 담당 팀] 여기서 델리게이트는 사람이 아니라 Hydra의 렌더러 연결부입니다.
- **B.** To rewrite the stage in another file format / 스테이지를 다른 파일 포맷으로 다시 쓴다
  - [오답 · 함정: 델리게이트 교체 = 포맷 변환] 렌더러를 바꿔도 USD 데이터는 바뀌지 않습니다.
- **C.** To switch renderers via render delegates / 다른 렌더러의 렌더 델리게이트로 전환한다 ✅
  - [정답] 렌더 델리게이트만 바꾸면 같은 장면을 다른 렌더러로 볼 수 있습니다. USD 파일 내용은 그대로입니다.
- **D.** To replace UsdImaging with a physics engine / UsdImaging을 물리 엔진으로 바꾼다
  - [오답 · 함정: 씬 델리게이트 = 엔진] UsdImaging은 장면 정보를 Hydra에 넘기는 씬 델리게이트입니다. 물리 엔진과 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 델리게이트 교체는 렌더 델리게이트를 바꿔 다른 렌더러로 보는 것입니다.  
  
왜 그런가요?  
여러 렌더러가 자체 Hydra 렌더 델리게이트를 제공하므로, Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다. 렌더 델리게이트는 데이터를 읽기만 합니다.  
  
기억 팁: swap delegates = 프린터 드라이버 바꾸기.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트', 시험 영어

</details>

### 45. QM-04-045 · D4 4.2 · Intermediate · 이해 · doc-verified

A robot's position attribute changes while the scene is being viewed through Hydra. Which part keeps track of that change so the renderer can update?

> Hydra로 장면을 보는 중에 로봇의 위치 어트리뷰트가 바뀌었습니다. 렌더러가 갱신할 수 있도록 그 변경을 추적하는 부분은 무엇입니까?

- **A.** The render delegate, by writing the new position back to the layer / 새 위치를 레이어에 다시 쓰는 렌더 델리게이트
  - [오답 · 함정: 델리게이트가 기록한다] 렌더 델리게이트는 레이어에 쓰지 않습니다. 데이터 흐름은 한 방향입니다.
- **B.** The render index, which tracks changes and manages what to draw / 변경을 추적하고 그릴 대상을 관리하는 렌더 인덱스 ✅
  - [정답] 렌더 인덱스는 무엇이 바뀌었는지 추적하고 그릴 대상을 관리합니다. 비유로는 '인쇄 대기열'입니다.
- **C.** The session layer, which stores every frame's image / 모든 프레임 이미지를 저장하는 세션 레이어
  - [오답 · 함정: 세션 레이어 = 렌더 캐시] 세션 레이어는 임시 오피니언을 담는 레이어입니다. 이미지를 저장하지 않습니다.
- **D.** usdchecker, which validates each change before drawing / 그리기 전에 변경을 검증하는 usdchecker
  - [오답 · 함정: 검사 도구가 렌더링에 관여] usdchecker는 규칙 검사 도구로 Hydra와 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 변경 추적은 렌더 인덱스가 합니다.  
  
왜 그런가요?  
Hydra는 씬 델리게이트(UsdImaging이 장면 정보를 넘김) → 렌더 인덱스(변경 추적, 그릴 대상 관리) → 렌더 델리게이트(실제 그리기)로 나뉩니다.  
  
기억 팁: 인덱스 = 대기열과 변경 장부.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### 46. QM-04-046 · D4 4.3 · Intermediate · 적용 · doc-verified

A customer's monitor shows your robot renders washed out, while your team sees correct colors with the same renderer and scene. Which item should you align first?

> 같은 렌더러와 장면인데, 고객 모니터에서는 로봇 렌더가 물빠진 색으로 보이고 우리 팀에서는 제대로 보입니다. 무엇을 먼저 맞춰야 합니까?

- **A.** The robot's gripper variant selection / 로봇의 그리퍼 배리언트 선택
  - [오답 · 함정: 모든 차이는 씬 상태] 장면이 같다고 했으므로 배리언트 문제는 아닙니다. 색 전체가 물빠졌다면 색 변환을 봅니다.
- **B.** The payload load state of the cell / 셀 전체의 페이로드 로드 상태
  - [오답 · 함정: 로드 상태] 로드 상태가 다르면 물체가 빠지지, 색 전체가 물빠지지 않습니다.
- **C.** The robot's metersPerUnit / 로봇의 metersPerUnit
  - [오답 · 함정: 단위 = 색] 단위는 크기와 관계있고 색과는 무관합니다. 크기는 같고 색만 다르다면 다른 원인입니다.
- **D.** Color management (color space) / 컬러 매니지먼트(색 공간) ✅
  - [정답] 렌더러와 장면이 같아도 색 공간·디스플레이 변환이 다르면 이미지가 다르게 보입니다. 비교 가능한 리뷰를 위해 맞춰야 할 항목입니다.

<details><summary>종합 해설</summary>

정답: D. 색이 전체적으로 다르면 컬러 매니지먼트를 먼저 맞춥니다.  
  
왜 그런가요?  
비교 가능한 리뷰에는 렌더 델리게이트와 버전, 렌더러 설정, 컬러 매니지먼트(색 공간, 디스플레이 변환), 카메라, 조명, 씬 상태를 모두 맞춰야 합니다.  
  
기억 팁: 물빠진 색 = 색 변환 차이.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명'

</details>

### 47. QM-04-047 · D4 4.3 · Advanced · 분석 · doc-verified

Two reviewers use the same renderer, settings and camera, yet a safety fence is missing in one image. That reviewer had hidden the fence earlier in the session. What does this show?

> 두 리뷰어가 같은 렌더러, 설정, 카메라를 쓰는데 한쪽 이미지에서 안전 펜스가 빠져 있습니다. 그 리뷰어는 앞서 세션에서 펜스를 숨겨 두었습니다. 이것이 보여 주는 것은 무엇입니까?

- **A.** The renderer has a bug that drops thin geometry / 렌더러에 얇은 형상을 빠뜨리는 버그가 있다
  - [오답 · 함정: 렌더러 탓] 같은 렌더러로 다른 결과가 나왔다면 입력 장면 상태가 다른지부터 봅니다.
- **B.** The fence asset is corrupted on that reviewer's disk / 그 리뷰어 디스크의 펜스 에셋이 손상되었다
  - [오답 · 함정: 파일 손상] 원인이 이미 밝혀졌습니다. 숨기기 오버라이드가 장면 상태를 바꿨습니다.
- **C.** Session-layer overrides are part of the scene state that must match / 세션 레이어 오버라이드도 맞춰야 할 씬 상태의 일부다 ✅
  - [정답] 세션 레이어의 숨기기 같은 오버라이드는 씬 상태를 바꿉니다. 리뷰 전에 이를 비우거나 공유 리뷰 레이어로 상태를 맞춰야 합니다.
- **D.** Hydra guarantees identical images, so the reviewer used another tool / Hydra는 같은 이미지를 보장하므로 리뷰어가 다른 도구를 썼다
  - [오답 · 함정: Hydra = 동일 이미지 보장] Hydra 호환은 같은 이미지를 보장하지 않습니다. 그리고 이 경우 원인은 씬 상태입니다.

<details><summary>종합 해설</summary>

정답: C. 세션 레이어 오버라이드도 씬 상태이므로 리뷰 조건으로 맞춰야 합니다.  
  
왜 그런가요?  
씬 상태에는 배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드가 포함됩니다. 렌더러와 카메라가 같아도 이 중 하나가 다르면 다른 이미지가 나옵니다.  
  
기억 팁: 세션에서 숨긴 것도 장면을 바꾼다.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### 48. QM-04-048 · D4 4.4 · Beginner · 기억 · doc-verified

In a tool compatibility plan, what does 'pass-through' mean?

> 도구 호환성 계획에서 '패스스루(pass-through)'는 무슨 뜻입니까?

- **A.** The tool keeps data it does not interpret, untouched / 해석하지 않는 데이터를 그대로 유지한다 ✅
  - [정답] 패스스루는 이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는 것입니다. 왕복 시 데이터 손실을 막습니다.
- **B.** The tool skips files that fail validation / 검증에 실패한 파일을 도구가 건너뛴다
  - [오답 · 함정: pass = 통과 처리] 검증 실패 파일을 건너뛰는 처리와는 다른 개념입니다. 데이터 보존에 관한 말입니다.
- **C.** The tool forwards rendering to another application / 도구가 렌더링을 다른 앱에 넘긴다
  - [오답 · 함정: pass = 전달] 렌더링 위임이 아니라 데이터 보존에 관한 말입니다.
- **D.** The tool flattens composition before saving / 도구가 저장 전에 컴포지션을 평탄화한다
  - [오답 · 함정: 통째로 통과] 평탄화는 구조를 바꿉니다. 패스스루와 반대 방향입니다.

<details><summary>종합 해설</summary>

정답: A. 패스스루는 해석하지 않는 데이터를 그대로 유지하는 것입니다.  
  
왜 그런가요?  
호환성 검증 항목에는 '이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는가'가 포함됩니다. 이것이 패스스루입니다.  
  
기억 팁: 모르는 건 건드리지 않고 통과.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 핵심 용어

</details>

### 49. QM-04-049 · D4 4.4 · Intermediate · 분석 · doc-verified

A tool built on an older USD release opens your assets but ignores attributes from a newer schema version. Which acceptance-plan item would have caught this?

> 예전 USD 릴리스로 만든 도구가 우리 에셋을 열지만, 더 새로운 스키마 버전의 어트리뷰트를 무시합니다. 수용 계획의 어떤 항목이 이를 잡아냈어야 합니까?

- **A.** Geometry: meshes, normals, UVs and subdivision / 지오메트리: 메시, 노멀, UV, 서브디비전
  - [오답 · 함정: 형상 검사로 충분] 형상은 정상이어도 스키마 버전 차이는 드러나지 않습니다.
- **B.** Data direction: import only, or export too / 데이터 방향: 가져오기만, 또는 내보내기도
  - [오답 · 함정: 방향 문제] 이 문제는 가져오기 자체에서 생깁니다. 방향보다 기준 버전의 문제입니다.
- **C.** Version: its USD and schema versions / 버전: 도구의 USD·스키마 버전 기준 ✅
  - [정답] 수용 계획에는 도구의 USD 버전과 스키마 버전 기준을 확인하는 항목이 있어야 합니다. 새 스키마 필드는 오래된 도구가 모를 수 있습니다.
- **D.** Materials: UsdPreviewSurface and MDL / 재질: UsdPreviewSurface와 MDL
  - [오답 · 함정: 재질 문제] 재질 해석과는 다른 문제입니다. 무시된 것은 새 스키마 버전의 어트리뷰트입니다.

<details><summary>종합 해설</summary>

정답: C. '버전' 항목이 이 문제를 잡습니다.  
  
왜 그런가요?  
호환성은 기능별로 확인합니다. 데이터 방향, 컴포지션 보존, 지오메트리, 재질, 애니메이션, 물리, 커스텀 데이터, 그리고 어떤 USD/스키마 버전 기준인가를 테스트 케이스로 만들어 확인합니다.  
  
기억 팁: USD 지원 = 어느 버전의 무엇을?  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 4단계 '커스텀 데이터와 버전'

</details>

### 50. QM-04-050 · D4 4.5 · Advanced · 분석 · doc-verified

Customer A only views the robot for design review; customer B runs physics simulation. You already have a faithful phase-1 extraction from CAD. What is the best next step?

> 고객 A는 디자인 리뷰용으로 로봇을 보기만 하고, 고객 B는 물리 시뮬레이션을 돌립니다. CAD에서 충실하게 추출한 1단계 결과는 이미 있습니다. 가장 좋은 다음 단계는 무엇입니까?

- **A.** Send both customers the phase-1 data unchanged / 두 고객 모두에게 1단계 데이터를 그대로 보낸다
  - [오답 · 함정: 원본이면 모두 만족] 1단계는 원본에 충실한 데이터입니다. 소비자별 단위·축·단순화 요구는 2단계에서 맞춥니다.
- **B.** Make one combined export that satisfies both at maximum detail / 두 요구를 최대 디테일로 모두 만족하는 결합 결과 하나를 만든다
  - [오답 · 함정: 하나로 모두 만족] 리뷰용에는 너무 무겁고, 각 소비자의 수용 기준을 따로 검증하기 어렵습니다.
- **C.** Re-extract from CAD separately for each customer / 고객마다 CAD에서 따로 다시 추출한다
  - [오답 · 함정: 매번 처음부터] 충실한 1단계 결과가 있으므로 다시 추출할 필요가 없습니다. 그것이 2단계 패턴의 장점입니다.
- **D.** Build two phase-2 transforms from the same phase-1 data / 같은 1단계 데이터에서 2단계 변환을 두 개 만든다 ✅
  - [정답] 1단계 데이터를 기준으로 리뷰용(형상·재질)과 시뮬레이션용(조인트·질량·충돌체) 변환을 각각 만들고, 각자의 수용 기준으로 검증합니다.

<details><summary>종합 해설</summary>

정답: D. 같은 1단계 데이터에서 소비자별 2단계 변환을 만듭니다.  
  
왜 그런가요?  
2단계 교환 패턴에서는 1단계에서 원본을 충실하게 옮기고, 2단계에서 소비자별 요구에 맞게 변환합니다. 원본 충실 데이터가 남아 있으므로 다른 소비자용 변환을 다시 만들 수 있습니다.  
  
기억 팁: 추출은 한 번, 변환은 소비자마다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴'

</details>

### 51. QM-04-051 · D4 4.6 · Intermediate · 적용 · 심화 · code-verified

Two racks reference the same asset and are instanceable. What does this code print?

> 선반 두 개가 같은 에셋을 레퍼런스(reference)하며 instanceable입니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("rack.usda")
asset.ImportFromString('#usda 1.0\n(defaultPrim="Rack")\ndef Xform "Rack" {\n    def Cube "Shelf" {\n    }\n}')
stage = Usd.Stage.CreateInMemory()
for i in range(2):
    rack = stage.DefinePrim(f"/W/Rack_{i}")
    rack.GetReferences().AddReference(asset.identifier)
    rack.SetInstanceable(True)
print(stage.GetPrimAtPath("/W/Rack_0").IsInstance(), stage.GetPrimAtPath("/W/Rack_0/Shelf").IsInstanceProxy())
```

- **A.** False False
  - [오답 · 함정: 레퍼런스만으로는 인스턴스가 아니다] 이 코드는 instanceable을 True로 지정했습니다. 그래서 Rack_0은 인스턴스입니다.
- **B.** True True ✅
  - [정답] Rack_0은 instanceable 인스턴스 루트이고, 그 아래 Shelf는 개별 편집이 불가능한 인스턴스 프록시입니다.
- **C.** True False
  - [오답 · 함정: 자식은 일반 프림] 인스턴스 루트 아래 자식들은 일반 프림이 아니라 인스턴스 프록시입니다.
- **D.** False True
  - [오답 · 함정: 자식만 인스턴스] instanceable을 지정한 것은 Rack_0입니다. 루트가 인스턴스이고 자식이 프록시입니다.

<details><summary>종합 해설</summary>

정답: B. 인스턴스 루트는 IsInstance() True, 그 자식은 IsInstanceProxy() True입니다.  
  
왜 그런가요?  
instanceable = true인 프림은 인스턴스 루트가 되어 자기 위치와 배리언트 선택 같은 오피니언을 가질 수 있습니다. 그 아래 자식들은 인스턴스 프록시로, 개별 편집이 불가능한 읽기 전용 표현입니다.  
  
기억 팁: 루트 = 인스턴스, 자식 = 프록시.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다'

</details>

### 52. QM-04-052 · D4 4.7 · Beginner · 기억 · doc-verified

Which item belongs in the 'cost' part of an OpenUSD adoption case?

> OpenUSD 도입 사례의 '비용' 항목에 들어갈 것은 무엇입니까?

- **A.** The baseline handoff time of 3 days / 현재 핸드오프 기준값인 평균 3일
  - [오답 · 함정: 기준값 = 비용] 기준값은 '현재 문제' 항목에 들어갑니다. 변경 전 수준을 보여 주는 값입니다.
- **B.** The rollback plan if targets are missed / 목표 미달 시 이전 방식으로 되돌리는 계획
  - [오답 · 함정: 대안 = 비용] 이것은 '대안(fallback)' 항목입니다. 기준을 못 채웠을 때의 계획입니다.
- **C.** Converter work, training, licenses / 변환기 개발, 교육, 라이선스 ✅
  - [정답] 비용 항목에는 툴 라이선스, 변환기 개발, 교육, 유지보수를 적습니다. 돈과 시간이 드는 것을 모두 밝힙니다.
- **D.** A stunning render of the digital twin / 디지털 트윈의 멋진 렌더 이미지
  - [오답 · 함정: 이미지가 사례] 렌더 이미지 한 장은 사례가 아닙니다. 비용 항목도 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 비용에는 라이선스, 변환기 개발, 교육, 유지보수를 적습니다.  
  
왜 그런가요?  
신뢰할 수 있는 도입 사례는 현재 문제(기준값), 제안 변경, 기대 결과, 비용, 수용 증거, 대안의 여섯 가지를 담습니다.  
  
기억 팁: 비용 = 돈과 시간이 드는 모든 것.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안'

</details>

### 53. QM-04-053 · D4 4.7 · Intermediate · 이해 · doc-verified

While drafting an OpenUSD adoption case, which description fits its acceptance evidence?

> OpenUSD 도입 사례를 작성할 때, 수용 증거(acceptance evidence)에 맞는 설명은 무엇입니까?

- **A.** A result fixed in advance that counts as success / 성공으로 볼 결과를 미리 정해 둔 것 ✅
  - [정답] 수용 증거는 '어떤 결과가 나오면 성공으로 판단하는가'를 미리 정한 것입니다. 사후에 기준을 바꾸지 않습니다.
- **B.** A list of employees who agreed with the proposal / 제안에 동의한다고 서명한 직원 명단
  - [오답 · 함정: 동의 = 증거] 동의 여부는 측정된 결과가 아닙니다. 사람들의 지지는 효과의 증거가 되지 못합니다.
- **C.** The number of files converted during the pilot / 파일럿 기간 동안 변환한 파일의 수
  - [오답 · 함정: 활동량 = 증거] 변환 파일 수는 활동 지표로, 목표한 문제가 줄었다는 증거가 아닙니다.
- **D.** A vendor's statement that its tool supports USD / 도구 벤더가 발표한 'USD 지원' 소식
  - [오답 · 함정: 벤더 주장 = 증거] 벤더 주장은 우리 기준의 측정 결과가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 수용 증거는 성공으로 판단할 결과를 미리 정한 것입니다.  
  
왜 그런가요?  
사례에는 기대 결과를 어떻게 측정할지와 어떤 결과를 성공으로 볼지가 미리 적혀 있어야 합니다. 결과가 목표에 못 미치면 미리 정한 기준과 대안 계획에 따라 결정합니다.  
  
기억 팁: 성공 기준은 시작 전에.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안'

</details>

### 54. QM-04-054 · D4 4.8 · Beginner · 기억 · doc-verified

Which company provides the Learn OpenUSD curriculum listed among community resources?

> 커뮤니티 자원으로 소개되는 Learn OpenUSD 커리큘럼을 제공하는 회사는 어디입니까?

- **A.** Pixar Animation Studios
  - [오답 · 함정: 원조 = 교육 과정 제공] Pixar는 USD를 처음 개발한 회사입니다. 이 커리큘럼의 제공자는 아닙니다.
- **B.** Adobe Inc.
  - [오답 · 함정: AOUSD 회원 = 제공자] Adobe는 AOUSD 설립 회원이지만 이 커리큘럼 제공자는 아닙니다.
- **C.** Apple Inc.
  - [오답 · 함정: USDZ = 교육 과정] Apple은 USDZ 활용으로 알려졌지만 이 커리큘럼 제공자는 아닙니다.
- **D.** NVIDIA ✅
  - [정답] Learn OpenUSD 커리큘럼은 NVIDIA가 제공합니다. openusd.org 공식 문서, 포럼과 함께 대표적인 커뮤니티 자원입니다.

<details><summary>종합 해설</summary>

정답: D. Learn OpenUSD 커리큘럼은 NVIDIA가 제공합니다.  
  
왜 그런가요?  
커뮤니티 자원으로는 오픈소스 저장소와 openusd.org 공식 문서(API, 스펙, 툴셋), NVIDIA Learn OpenUSD 커리큘럼, 포럼과 커뮤니티 토론이 있습니다.  
  
기억 팁: 문서는 openusd.org, 학습 과정은 Learn OpenUSD.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 3단계 '커뮤니티 자원'

</details>

### 55. QM-04-055 · D4 4.8 · Advanced · 분석 · doc-verified

For long-term data exchange, your team must choose between a vendor-only extension and standard OpenUSD schemas for robot data. What does the purpose of AOUSD suggest?

> 장기적인 데이터 교환을 위해, 팀이 로봇 데이터를 벤더 전용 확장으로 담을지 표준 OpenUSD 스키마로 담을지 정해야 합니다. AOUSD의 목적은 무엇을 시사합니까?

- **A.** Choose the vendor extension, because AOUSD members guarantee it / AOUSD 회원사가 보장하므로 벤더 확장을 고른다
  - [오답 · 함정: 회원사 = 보장] 회원이라는 사실이 특정 제품 기능을 보장하지 않습니다.
- **B.** Prefer standard schemas, and still run acceptance tests per product / 표준 스키마를 우선하되, 제품별 수용 테스트는 계속 한다 ✅
  - [정답] 표준화된 사양은 장기적인 상호운용성의 기반입니다. 다만 개별 제품·버전의 통합 검증을 대신하지 않으므로 테스트도 계속합니다.
- **C.** Either is fine, because AOUSD certifies all extensions / AOUSD가 모든 확장을 인증하므로 어느 쪽이든 괜찮다
  - [오답 · 함정: AOUSD = 인증 기관] AOUSD는 제품이나 확장을 인증하는 기관이 아닙니다.
- **D.** Avoid both and store robot data only as customData / 둘 다 피하고 로봇 데이터를 customData에만 저장한다
  - [오답 · 함정: 메타데이터로 회피] 공유 의미가 필요한 데이터를 자유 키-값에 넣으면 상호운용성이 오히려 약해집니다.

<details><summary>종합 해설</summary>

정답: B. 표준 스키마를 우선하되 제품별 수용 테스트는 계속합니다.  
  
왜 그런가요?  
AOUSD는 OpenUSD 사양을 문서화·표준화해 여러 산업과 툴 간 상호운용성을 높이는 것이 목표입니다. 그래서 장기 교환에는 표준을 따르는 편이 유리하지만, 표준화는 개별 통합 검증을 대신하지 않으므로 제품·버전별 수용 테스트는 여전히 필요합니다.  
  
기억 팁: 표준은 기반, 테스트는 여전히.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다'

</details>

## 실전 모의고사 5회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 13, 'B': 13, 'C': 15, 'D': 14}

### 1. QM-05-001 · D1 1.1 · Beginner · 이해 · doc-verified

A single .usda file defines 300 prims for a warehouse. How many layers is that file?

> .usda 파일 하나에 창고용 프림 300개가 정의되어 있습니다. 이 파일은 레이어 몇 개입니까?

- **A.** 300, one layer for each prim it defines / 정의한 프림마다 하나씩, 300개
  - [오답 · 함정: 프림 수 = 레이어 수] 프림 수와 레이어 수는 관계가 없습니다. 파일 하나에 프림 수백 개가 들어갈 수 있습니다.
- **B.** One; a file is normally one layer, whatever it holds / 하나. 무엇을 담든 파일 하나는 보통 레이어 하나다 ✅
  - [정답] 보통 USD 파일 하나가 레이어 하나입니다. 그 안에 프림이 몇 개든 레이어 수는 하나입니다.
- **C.** Zero, until the file is opened as a stage / 스테이지로 열기 전까지는 0개
  - [오답 · 함정: 열어야 레이어가 된다] 레이어는 파일 자체입니다. 스테이지로 열지 않아도 레이어는 존재합니다.
- **D.** It depends on how many sublayers the warehouse has / 창고에 서브레이어가 몇 개 들어 있는지에 따라 달라진다
  - [오답 · 함정: 파일 하나에 여러 레이어] 서브레이어는 다른 파일입니다. 이 파일 자체는 레이어 하나입니다.

<details><summary>종합 해설</summary>

정답: B. 파일 하나는 보통 레이어 하나이며, 담긴 프림 수와 관계없습니다.  
  
왜 그런가요?  
레이어는 장면 내용을 적어 둔 문서이고 보통 파일 하나가 레이어 하나입니다. 반대로 한 프림의 최종 모습은 여러 레이어가 나눠서 정할 수 있으므로, 파일 수와 물체 수는 서로 다릅니다.  
  
기억 팁: 파일 = 레이어, 물체 수와 무관.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다', 핵심 먼저: 3줄 요약

</details>

### 2. QM-05-002 · D1 1.1 · Intermediate · 분석 · doc-verified

A colleague flattened a shot into one layer to share it. You now need to know which department set the robot's speed. What is the problem?

> 동료가 샷을 공유하려고 레이어 하나로 평탄화(flatten)했습니다. 이제 로봇 속도를 어느 부서가 정했는지 알아야 합니다. 무엇이 문제입니까?

- **A.** Flattening changes the speed value, so it is no longer correct / 평탄화가 속도 값을 바꿔서 더 이상 정확하지 않다
  - [오답 · 함정: 평탄화 = 값 변경] 평탄화는 합성 결과 값을 그대로 굽습니다. 값이 틀어지는 것이 아닙니다.
- **B.** The flattened file cannot be opened without the original layers / 평탄화한 파일은 원래 레이어 없이 열 수 없다
  - [오답 · 함정: 평탄화 결과는 의존적] 평탄화 결과는 레이어 하나로 독립적으로 열립니다.
- **C.** GetPropertyStack() will list every department in the flat file / 평탄화 파일에서도 GetPropertyStack()이 모든 부서를 보여 준다
  - [오답 · 함정: 출처가 보존된다] 평탄화 후에는 레이어가 하나뿐이라 스택에도 그 레이어만 나옵니다.
- **D.** Flattening merged all layers, so the source of each value is lost / 모든 레이어를 하나로 합쳐 각 값의 출처 정보가 사라졌다 ✅
  - [정답] 평탄화하면 모든 레이어가 하나로 합쳐져 출처가 사라집니다. 출처를 찾으려면 원래 레이어 스택에서 GetPropertyStack()을 써야 합니다.

<details><summary>종합 해설</summary>

정답: D. 평탄화하면 출처 정보가 사라지므로 원래 스테이지에서 추적해야 합니다.  
  
왜 그런가요?  
'이 값은 어느 레이어에서 왔는가'는 attr.GetPropertyStack()이나 usdview로 확인합니다. 평탄화한 결과에는 레이어가 하나뿐이라 어느 부서가 값을 정했는지 알 수 없습니다.  
  
기억 팁: 출처 추적은 평탄화 전에.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### 3. QM-05-003 · D1 1.1 · Advanced · 적용 · 심화 · code-verified

shot.usda has subLayers = [layout.usda, lighting.usda]. What does this code print?

> shot.usda의 subLayers = [layout.usda, lighting.usda]입니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
layout = Sdf.Layer.CreateAnonymous("layout.usda")
lighting = Sdf.Layer.CreateAnonymous("lighting.usda")
shot = Sdf.Layer.CreateAnonymous("shot.usda")
shot.subLayerPaths = [layout.identifier, lighting.identifier]
stage = Usd.Stage.Open(shot)
print(len(stage.GetLayerStack()))
```

- **A.** 2
  - [오답 · 함정: 서브레이어만 센다] 레이어 스택에는 서브레이어뿐 아니라 루트 레이어도 들어갑니다.
- **B.** 3
  - [오답 · 함정: 세션 레이어는 빠진다] 스테이지를 열면 세션 레이어가 함께 생기고, 가장 강한 자리로 레이어 스택에 포함됩니다.
- **C.** 4 ✅
  - [정답] 세션 레이어, 루트 레이어 shot.usda, 서브레이어 두 개로 모두 4개입니다. 강한 순서도 이와 같습니다.
- **D.** 1
  - [오답 · 함정: 스테이지 = 레이어 하나] 스테이지는 여러 레이어를 합친 결과입니다. 연결된 레이어가 모두 스택에 들어갑니다.

<details><summary>종합 해설</summary>

정답: C. 세션 + 루트 + 서브레이어 2개 = 4개입니다.  
  
왜 그런가요?  
레이어 스택은 세션 레이어, 루트 레이어, 그 서브레이어들을 순서대로 묶은 목록입니다. 세션 레이어는 스테이지를 열면 함께 생기는 임시 레이어로 루트보다 강합니다.  
  
기억 팁: 스택 = 세션 > 루트 > 서브레이어들.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### 4. QM-05-004 · D1 1.2 · Beginner · 기억 · doc-verified

In the USDA line rel material:binding = </World/Looks/Steel>, what is </World/Looks/Steel>?

> USDA 줄 rel material:binding = </World/Looks/Steel>에서 </World/Looks/Steel>은 무엇입니까?

- **A.** The relationship's target path / 릴레이션십의 타깃 경로 ✅
  - [정답] 릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로(target)를 담습니다. 여기서는 Steel 재질 프림을 가리킵니다.
- **B.** A file path to a material library / 재질 라이브러리 파일 경로
  - [오답 · 함정: </...> = 파일] 파일 경로는 @...@로 적습니다. </...>는 장면 안의 경로입니다.
- **C.** The attribute's default value / 어트리뷰트의 기본값
  - [오답 · 함정: = 뒤는 값] rel은 어트리뷰트가 아닙니다. 값이 아니라 대상 경로를 담습니다.
- **D.** A variant selection for the material / 재질에 대한 배리언트 선택
  - [오답 · 함정: 경로 = 선택] 배리언트 선택은 메타데이터로 적습니다. 이 줄은 릴레이션십 선언입니다.

<details><summary>종합 해설</summary>

정답: A. </World/Looks/Steel>은 릴레이션십의 타깃 경로입니다.  
  
왜 그런가요?  
USDA에서 릴레이션십은 rel 키워드로 선언하고 </...> 형식의 프림 경로를 타깃으로 가집니다. 메시가 어떤 재질을 쓰는지(material:binding)가 대표적인 예입니다.  
  
기억 팁: rel ... = </경로> → 타깃.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 6단계 'USDA에서 알아보기'

</details>

### 5. QM-05-005 · D1 1.2 · Intermediate · 적용 · doc-verified

A camera rig should watch conveyor A from frame 0 to 50 and conveyor B after that. Can you time-sample its 'watchTarget' relationship to switch targets?

> 카메라 리그가 0~50프레임에는 컨베이어 A를, 그 뒤에는 컨베이어 B를 보아야 합니다. 'watchTarget' 릴레이션십(relationship)에 타임 샘플을 써서 대상을 바꿀 수 있습니까?

- **A.** Yes, by authoring rel watchTarget.timeSamples = { 0: </A>, 51: </B> } / 예. rel watchTarget.timeSamples = { 0: </A>, 51: </B> }로 작성한다
  - [오답 · 함정: 릴레이션십도 샘플 가능] 릴레이션십은 타임 샘플을 가질 수 없습니다. 이런 문법은 동작하지 않습니다.
- **B.** Yes, if the stage's interpolation type is set to Held / 예. 스테이지 보간 방식을 Held로 설정하면 된다
  - [오답 · 함정: 보간 설정으로 해결] 보간 설정은 어트리뷰트 샘플에 적용됩니다. 릴레이션십에 시간 값을 주지 못합니다.
- **C.** No; relationships can have only one target at a time / 아니요. 릴레이션십은 한 번에 타깃 하나만 가질 수 있다
  - [오답 · 함정: 타깃은 하나뿐] 릴레이션십은 여러 타깃을 가질 수 있습니다. 문제는 시간에 따라 바꿀 수 없다는 점입니다.
- **D.** No; relationships cannot have time samples, so model the switch another way / 아니요. 릴레이션십은 타임 샘플을 못 가지므로 다른 방법으로 표현한다 ✅
  - [정답] 릴레이션십 타깃은 시간에 따라 바꿀 수 없습니다. 예를 들어 두 타깃을 두고 어떤 것을 쓸지 타임 샘플이 있는 어트리뷰트로 표현합니다.

<details><summary>종합 해설</summary>

정답: D. 릴레이션십은 타임 샘플을 가질 수 없어 시간에 따라 대상을 바꿀 수 없습니다.  
  
왜 그런가요?  
릴레이션십은 여러 타깃을 가질 수 있지만 타임 샘플은 가질 수 없습니다. 시간에 따라 변하는 선택은 타임 샘플이 있는 어트리뷰트 같은 다른 방법으로 표현해야 합니다.  
  
기억 팁: rel = 시간 불변, 여러 개는 가능.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로', 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### 6. QM-05-006 · D1 1.3 · Intermediate · 적용 · doc-verified

A team starts its daily layout editing directly inside the layers of a delivered robot.usdz package. What is the better practice?

> 한 팀이 납품받은 robot.usdz 패키지 안의 레이어를 직접 고치며 매일 레이아웃 편집을 하려 합니다. 더 좋은 방법은 무엇입니까?

- **A.** Keep editing inside the package; USDZ is the most efficient format / 패키지 안에서 계속 편집한다. USDZ가 가장 효율적인 포맷이다
  - [오답 · 함정: USDZ = 최고 효율 작업 포맷] USDZ는 전달용 패키지입니다. 효율 때문에 쓰는 작업 포맷이 아닙니다.
- **B.** Work in .usd/.usda layers and keep USDZ for final delivery / .usd/.usda 레이어로 작업하고 USDZ는 최종 전달에만 쓴다 ✅
  - [정답] USDZ는 레이어와 텍스처를 한 파일로 묶어 보내는 배달 상자입니다. 여러 팀의 편집은 일반 레이어로 하고 USDZ는 마지막 전달에 씁니다.
- **C.** Unzip the package with compression tools to make it smaller first / 압축 도구로 패키지를 풀어 먼저 크기를 줄인다
  - [오답 · 함정: USDZ는 압축 파일] USDZ는 압축하지 않은(stored) zip 아카이브입니다. 풀어서 작아지지 않습니다.
- **D.** Convert the package to .usdc, since .usdc is the editable package format / .usdc가 편집용 패키지 포맷이므로 패키지를 .usdc로 바꾼다
  - [오답 · 함정: usdc = 패키지] .usdc는 바이너리 레이어 하나입니다. 여러 파일을 묶는 패키지가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 편집은 일반 레이어로, USDZ는 최종 전달용으로 씁니다.  
  
왜 그런가요?  
USDZ는 편집용이 아니라 전달용 패키지입니다. 안의 레이어를 열어 읽을 수는 있지만 직접 고쳐 쓰는 형식은 아닙니다. 여러 팀이 레이어로 나눠 편집하는 파이프라인에는 .usd/.usdc(또는 .usda) 레이어가 맞습니다.  
  
기억 팁: USDZ = 배달 상자.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### 7. QM-05-007 · D1 1.3 · Advanced · 분석 · doc-verified

A supplier will only send robot.usdz, but your layout team must override robot positions and colors for each shot. What can you do without breaking the package?

> 협력사는 robot.usdz만 보내지만, 레이아웃팀은 샷마다 로봇 위치와 색을 덮어써야 합니다. 패키지를 깨뜨리지 않고 할 수 있는 방법은 무엇입니까?

- **A.** Reference robot.usdz from your shot layer and author overrides there / 샷 레이어에서 robot.usdz를 레퍼런스하고 오버라이드는 샷 레이어에 적는다 ✅
  - [정답] 패키지 안 레이어는 그대로 읽을 수 있으므로 레퍼런스할 수 있습니다. 변경은 내 레이어에 적어 패키지를 건드리지 않습니다.
- **B.** Open the package's internal layer and save edits back into robot.usdz / 패키지 안의 레이어를 열어 수정 사항을 robot.usdz에 다시 저장한다
  - [오답 · 함정: 패키지 안을 고친다] USDZ는 직접 고쳐 쓰는 형식이 아닙니다. 납품물도 훼손됩니다.
- **C.** Nothing; USDZ content cannot be used in a composed stage / 할 수 없다. USDZ 내용은 합성된 스테이지에서 쓸 수 없다
  - [오답 · 함정: USDZ는 합성 불가] 패키지 안의 레이어는 열어 읽을 수 있고 다른 레이어처럼 참조할 수 있습니다.
- **D.** Convert robot.usdz to .usdc first, because only .usdc can be overridden / .usdc만 덮어쓸 수 있으므로 먼저 robot.usdz를 .usdc로 바꾼다
  - [오답 · 함정: 포맷이 덮어쓰기를 정한다] 오버라이드 가능 여부는 포맷과 관계없습니다. 강도는 위치와 아크로 정해집니다.

<details><summary>종합 해설</summary>

정답: A. 패키지를 레퍼런스하고 변경은 내 레이어에 적습니다.  
  
왜 그런가요?  
USDZ는 전달용이지만 패키지 안의 레이어를 그대로 열어 읽을 수 있습니다. 그래서 샷 레이어에서 레퍼런스하고, 위치와 색은 비파괴 방식으로 내 레이어에 덮어쓰면 됩니다. 포맷은 강도에 영향을 주지 않습니다.  
  
기억 팁: 받은 상자는 열지 말고 위에 덧쓴다.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다', 6단계 '포맷은 강도와 관계없다'

</details>

### 8. QM-05-008 · D1 1.4 · Beginner · 이해 · doc-verified

What does the distinction between description and behavior mean for OpenUSD?

> OpenUSD에서 기술(description)과 실행(behavior)을 구분한다는 것은 무슨 뜻입니까?

- **A.** USD files describe and also run every behavior they contain / USD 파일은 담긴 모든 동작을 기술하고 실행까지 한다
  - [오답 · 함정: USD가 실행한다] USD는 데이터를 기술할 뿐 시뮬레이션이나 조명 계산을 실행하지 않습니다.
- **B.** Description is stored in .usda; behavior is stored in .usdc / 기술은 .usda에, 실행은 .usdc에 저장된다
  - [오답 · 함정: 포맷별 역할] 포맷은 인코딩일 뿐입니다. 기술과 실행의 구분과 관계없습니다.
- **C.** USD describes the data; a runtime reads it and acts on it / USD는 데이터를 기술하고, 런타임이 읽어 동작을 수행한다 ✅
  - [정답] USD는 '이 링크는 질량 2kg의 리지드 바디다'처럼 적을 수 있고, 실제 시뮬레이션은 물리 엔진 같은 런타임이 수행합니다.
- **D.** Behavior can only be described with custom properties / 동작은 커스텀 프로퍼티로만 기술할 수 있다
  - [오답 · 함정: 동작 = 커스텀] UsdPhysics 같은 표준 스키마로 동작에 필요한 데이터를 기술할 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. USD는 기술하고, 런타임이 실행합니다.  
  
왜 그런가요?  
스키마 도메인(UsdGeom, UsdShade, UsdLux, UsdSkel, UsdPhysics)은 데이터를 기술하는 묶음입니다. 같은 결과를 얻으려면 스키마를 이해하고 그 동작을 실행할 런타임이 필요합니다.  
  
기억 팁: 적는 것과 돌리는 것은 다르다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### 9. QM-05-009 · D1 1.4 · Intermediate · 분석 · doc-verified

A revolute joint is authored with limits of -90° to 90°. Simulator A respects the limits, but simulator B lets the joint spin freely. What is the most likely explanation?

> 회전 조인트에 -90°~90° 제한이 작성되어 있습니다. 시뮬레이터 A는 제한을 지키지만, 시뮬레이터 B에서는 조인트가 자유롭게 돕니다. 가장 가능성 높은 설명은 무엇입니까?

- **A.** The limits were stored as metadata, which only simulator A can read / 제한이 메타데이터로 저장되어 시뮬레이터 A만 읽을 수 있다
  - [오답 · 함정: 저장 위치 탓] 두 시뮬레이터가 같은 파일을 읽었습니다. 차이는 데이터가 아니라 런타임 지원에서 옵니다.
- **B.** USD applied the limits in A because A opened the file first / A가 파일을 먼저 열었기 때문에 USD가 A에서 제한을 적용했다
  - [오답 · 함정: USD가 적용한다] USD는 제한을 적용하지 않습니다. 열린 순서도 의미가 없습니다.
- **C.** Joint limits can only be described for prismatic joints / 조인트 제한은 직선(prismatic) 조인트에만 기술할 수 있다
  - [오답 · 함정: 회전 조인트는 제한 불가] 회전 조인트도 범위를 기술할 수 있습니다. 문제의 원인이 아닙니다.
- **D.** B does not fully support that physics schema, so it ignores the limits / B가 그 물리 스키마를 완전히 지원하지 않아 제한을 무시한다 ✅
  - [정답] 같은 기술을 받아도 실행은 런타임 몫입니다. B가 해당 스키마나 기능을 지원하지 않으면 데이터를 무시할 수 있으므로 수용 테스트로 확인합니다.

<details><summary>종합 해설</summary>

정답: D. B가 해당 물리 스키마를 이해·실행하지 못하면 제한이 무시됩니다.  
  
왜 그런가요?  
'파일이 열린다 = 동작이 동일하다'가 아닙니다. 형상은 보이지만 물리 속성은 무시될 수도 있습니다. 다른 애플리케이션에서 같은 결과를 얻으려면 스키마를 이해하고 그 동작을 실행할 런타임이 있어야 합니다.  
  
기억 팁: 같은 데이터, 다른 런타임 → 다른 동작.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### 10. QM-05-010 · D1 1.5 · Beginner · 기억 · doc-verified

In a schema, what is a fallback value?

> 스키마에서 폴백(fallback) 값이란 무엇입니까?

- **A.** The schema's value used when nothing is authored / 값이 작성되지 않았을 때 스키마가 주는 값 ✅
  - [정답] 폴백 값은 스키마가 정해 둔 기본값입니다. 예를 들어 Cube의 size 폴백은 2입니다.
- **B.** The value taken from the weakest layer in the layer stack / 레이어 스택에서 가장 약한 레이어가 가진 값
  - [오답 · 함정: 폴백 = 가장 약한 오피니언] 작성된 값은 아무리 약해도 오피니언입니다. 폴백은 작성된 값이 하나도 없을 때 씁니다.
- **C.** The previous value restored after an undo / 실행 취소 후 복원되는 이전 값
  - [오답 · 함정: 폴백 = 되돌리기] 편집 도구의 실행 취소와 관계없는 스키마 개념입니다.
- **D.** The value at time code 0 of an animation / 애니메이션의 타임코드 0에서의 값
  - [오답 · 함정: 폴백 = 0프레임 값] 타임 샘플과 관계없습니다. 스키마가 정한 값입니다.

<details><summary>종합 해설</summary>

정답: A. 폴백 값은 값이 작성되지 않았을 때 스키마가 주는 기본값입니다.  
  
왜 그런가요?  
타입 스키마는 어떤 프로퍼티가 있고, 값이 없을 때 쓸 폴백 값이 무엇인지 정의합니다. 그래서 작성하지 않은 어트리뷰트도 Get()으로 폴백 값을 얻습니다.  
  
기억 팁: fallback = 스키마가 준비한 비상 값.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 3단계 '폴백(fallback) 값'

</details>

### 11. QM-05-011 · D1 1.5 · Intermediate · 이해 · doc-verified

Why can one prim be a Mesh and, at the same time, a rigid body and a collider?

> 프림 하나가 Mesh이면서 동시에 리지드 바디이자 충돌체가 될 수 있는 이유는 무엇입니까?

- **A.** Because a prim can have several typed schemas at once / 프림이 타입 스키마를 여러 개 동시에 가질 수 있기 때문이다
  - [오답 · 함정: 타입 여러 개] 프림의 타입은 하나뿐입니다. Mesh가 타입입니다.
- **B.** Because rigid bodies are stored in a separate child prim / 리지드 바디는 별도 자식 프림에 저장되기 때문이다
  - [오답 · 함정: 기능마다 자식 프림] 리지드 바디 기능은 같은 프림에 API 스키마로 적용됩니다.
- **C.** Because API schemas add properties without changing the type / API 스키마는 타입을 바꾸지 않고 프로퍼티를 더하기 때문이다 ✅
  - [정답] 타입은 Mesh 하나이고, PhysicsRigidBodyAPI와 PhysicsCollisionAPI 같은 API 스키마가 기능을 더합니다.
- **D.** Because .usdc files merge schemas automatically / .usdc 파일이 스키마를 자동으로 합치기 때문이다
  - [오답 · 함정: 포맷이 의미를 만든다] 인코딩을 바꾼다고 의미가 생기거나 합쳐지지 않습니다.

<details><summary>종합 해설</summary>

정답: C. API 스키마가 타입을 바꾸지 않고 기능을 더하기 때문입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 무엇인지 정하고(하나만), API 스키마는 prepend apiSchemas처럼 메타데이터로 적용되어 기능을 더합니다. 그래서 메시이면서 리지드 바디이자 충돌체가 될 수 있습니다.  
  
기억 팁: 타입은 하나, API는 여러 개.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### 12. QM-05-012 · D1 1.6 · Intermediate · 적용 · 심화 · code-verified

The stage's endTimeCode is 100, but an attribute also has a time sample at 120. What does this code print?

> 스테이지의 endTimeCode는 100인데, 어트리뷰트에는 120에도 타임 샘플이 있습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
stage.SetStartTimeCode(0)
stage.SetEndTimeCode(100)
attr = stage.DefinePrim("/G").CreateAttribute("w", Sdf.ValueTypeNames.Double)
attr.Set(1.0, 50)
attr.Set(5.0, 120)
print(attr.Get(120), attr.Get(200))
```

- **A.** 1.0 1.0
  - [오답 · 함정: 범위 끝에서 잘린다] 재생 범위는 값 질의를 자르지 않습니다. 120의 샘플이 그대로 쓰입니다.
- **B.** 5.0 5.0 ✅
  - [정답] start/endTimeCode는 재생 범위를 설명하는 메타데이터일 뿐입니다. 120의 값은 5.0이고, 마지막 샘플 뒤 200에서도 5.0이 유지됩니다.
- **C.** None None
  - [오답 · 함정: 범위 밖은 값 없음] 범위 밖의 시간이라도 오류나 빈 값이 나오지 않습니다.
- **D.** 5.0 None
  - [오답 · 함정: 마지막 샘플 뒤는 없다] 마지막 샘플 이후에는 경계 값이 유지됩니다.

<details><summary>종합 해설</summary>

정답: B. 재생 범위는 질의를 막지 않으므로 5.0, 5.0입니다.  
  
왜 그런가요?  
startTimeCode/endTimeCode는 재생 범위를 설명하는 레이어 메타데이터입니다. 그 밖의 시간으로 질의해도 오류가 나지 않고, 샘플 값과 경계 값 유지 규칙이 그대로 적용됩니다.  
  
기억 팁: 재생 범위 ≠ 값의 범위.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 3단계 '타임 샘플이 없으면 기본값이 모든 시간의 값'

</details>

### 13. QM-05-013 · D1 1.7 · Beginner · 기억 · doc-verified

What kind of data is instanceable?

> instanceable은 어떤 종류의 데이터입니까?

- **A.** Layer metadata that sets the units of the whole scene / 장면 단위를 정하는 레이어 메타데이터
  - [오답 · 함정: 레이어 설정] 장면 단위는 metersPerUnit입니다. instanceable은 프림에 붙습니다.
- **B.** A time-sampled attribute that animates sharing / 공유를 애니메이션하는 타임 샘플 어트리뷰트
  - [오답 · 함정: 시간에 따라 켜고 끈다] 메타데이터는 타임 샘플을 가질 수 없습니다.
- **C.** A relationship to the prototype prim / 프로토타입 프림을 가리키는 릴레이션십
  - [오답 · 함정: 공유 대상을 가리킨다] 프로토타입은 USD가 만듭니다. instanceable은 릴레이션십이 아닙니다.
- **D.** Prim metadata that turns on instancing / 인스턴싱을 켜는 프림 메타데이터 ✅
  - [정답] instanceable은 프림 메타데이터로, 단순한 주석이 아니라 씬그래프 인스턴싱을 켜서 합성 결과에 직접 영향을 줍니다.

<details><summary>종합 해설</summary>

정답: D. instanceable은 합성에 영향을 주는 프림 메타데이터입니다.  
  
왜 그런가요?  
메타데이터는 단순한 주석이 아닙니다. 레퍼런스, 배리언트 선택, instanceable, active처럼 컴포지션이나 해석에 직접 영향을 주는 필드가 있습니다.  
  
기억 팁: instanceable = 공유를 켜는 스위치.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### 14. QM-05-014 · D1 1.7 · Intermediate · 적용 · doc-verified

You must record, on each sensor prim, the name of the technician who calibrated it. The value never changes over time and no tool computes with it. Where should it go?

> 각 센서 프림에 보정을 담당한 기술자 이름을 기록해야 합니다. 값은 시간에 따라 바뀌지 않고 어떤 도구도 이 값으로 계산하지 않습니다. 어디에 두어야 합니까?

- **A.** In a time-sampled string attribute on each sensor / 타임 샘플이 있는 string 어트리뷰트
  - [오답 · 함정: 모든 값은 시간별로] 시간에 따라 변하지 않는 주석에 타임 샘플은 필요하지 않습니다.
- **B.** In the layer's defaultPrim field / 레이어의 defaultPrim 필드
  - [오답 · 함정: 아무 메타데이터나 쓴다] defaultPrim은 레퍼런스 기본 대상을 정하는 필드입니다. 다른 용도로 쓰면 안 됩니다.
- **C.** In customData, under a key the team agreed on / 팀이 합의한 키로 customData에 ✅
  - [정답] 프로젝트 고유 주석은 customData에 팀이 합의한 키로 기록합니다. 시간 불변이고 계산에 쓰이지 않는 정보에 알맞습니다.
- **D.** In the prim's kind metadata / 프림의 kind 메타데이터
  - [오답 · 함정: 분류 필드에 주석] kind는 모델 계층 분류용입니다. 사람 이름을 넣으면 모델 계층이 깨집니다.

<details><summary>종합 해설</summary>

정답: C. 시간 불변의 프로젝트 주석은 합의된 키로 customData에 둡니다.  
  
왜 그런가요?  
customData는 사용자 정의 키-값 메타데이터입니다. 프로젝트 고유 주석에 쓰되, 팀이 합의한 키를 써야 다른 사람이 읽을 수 있습니다. 시간에 따라 변하는 값이었다면 어트리뷰트가 맞습니다.  
  
기억 팁: 변하지 않는 메모 = customData.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### 15. QM-05-015 · D1 1.7 · Advanced · 분석 · doc-verified

To 'temporarily hide' a robot, a team authors active = false on it in the shipped layout layer. Downstream scripts then cannot find the robot in stage.Traverse(). What is the better approach?

> 로봇을 '잠시 숨기려고' 한 팀이 배포되는 layout 레이어에서 로봇에 active = false를 작성했습니다. 그러자 하위 스크립트가 stage.Traverse()에서 로봇을 찾지 못합니다. 더 좋은 방법은 무엇입니까?

- **A.** Hide it with visibility, or only in a session layer, not via active / active가 아니라 가시성(visibility)이나 세션 레이어에서만 숨긴다 ✅
  - [정답] active = false는 프림과 하위 계층을 합성 결과에서 빼 버립니다. 보이지만 않게 하려면 가시성을 쓰고, 잠깐이면 세션 레이어에 둡니다.
- **B.** Keep active = false; scripts should read the layer files directly / active = false를 유지하고 스크립트가 레이어 파일을 직접 읽게 한다
  - [오답 · 함정: 스크립트를 바꾸면 된다] 합성 결과에서 프림을 빼는 것이 원래 의도(숨기기)와 다릅니다. 원인을 고쳐야 합니다.
- **C.** Delete the robot prim from the asset file instead / 대신 에셋 파일에서 로봇 프림을 삭제한다
  - [오답 · 함정: 삭제로 숨기기] 원본 삭제는 비파괴 원칙을 깨고 다른 샷에도 영향을 줍니다.
- **D.** Set active = false in customData so it is only a note / active = false를 customData에 적어 메모로만 남긴다
  - [오답 · 함정: 메모로 숨긴다] customData는 동작에 영향을 주지 않습니다. 숨기기 효과가 없습니다.

<details><summary>종합 해설</summary>

정답: A. 숨기기에는 active가 아니라 가시성이나 세션 레이어를 씁니다.  
  
왜 그런가요?  
active는 컴포지션에 직접 영향을 주는 메타데이터입니다. false이면 프림과 하위 계층이 합성 결과에서 비활성화되어 Traverse()에도 나오지 않습니다. 표시만 끄려면 UsdGeom의 가시성을, 잠깐의 확인이면 저장되지 않는 세션 레이어를 씁니다.  
  
기억 팁: active = 존재 끄기, visibility = 보이기 끄기.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터', 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### 16. QM-05-016 · D2 2.1 · Beginner · 이해 · doc-verified

What is the biggest practical advantage of OpenUSD composition?

> OpenUSD 컴포지션의 가장 큰 실무적 장점은 무엇입니까?

- **A.** It compresses scenes into smaller files / 장면을 더 작은 파일로 압축한다
  - [오답 · 함정: 컴포지션 = 압축] 파일 크기는 인코딩의 문제입니다. 컴포지션의 목적이 아닙니다.
- **B.** It changes results without editing source files / 원본을 고치지 않고 결과를 바꿀 수 있다 ✅
  - [정답] 컴포지션은 여러 레이어의 오피니언을 규칙에 따라 합치므로, 원본을 고치지 않고(비파괴) 결과를 바꿀 수 있습니다.
- **C.** It renders scenes faster than any other file format / 다른 어떤 포맷보다 장면을 빨리 렌더링한다
  - [오답 · 함정: 컴포지션 = 렌더링 속도] 렌더링은 렌더러의 일입니다. 컴포지션은 데이터를 합치는 과정입니다.
- **D.** It converts CAD files automatically / CAD 파일을 자동으로 변환한다
  - [오답 · 함정: 컴포지션 = 변환기] 형식 변환은 변환기나 파일 포맷 플러그인의 일입니다.

<details><summary>종합 해설</summary>

정답: B. 원본을 고치지 않고 결과를 바꿀 수 있다는 것이 가장 큰 장점입니다.  
  
왜 그런가요?  
컴포지션은 여러 레이어에 흩어진 오피니언을 규칙에 따라 합쳐 하나의 스테이지를 만듭니다. 원본 파일을 고치지 않고(비파괴) 결과를 바꿀 수 있습니다.  
  
기억 팁: 컴포지션 = 고치지 않고 바꾸기.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### 17. QM-05-017 · D2 2.1 · Intermediate · 이해 · doc-verified

The class prim /_RobotDefaults holds opinions shared by many robots through inherits. Does /_RobotDefaults itself appear as a rendered robot?

> 클래스 프림 /_RobotDefaults는 인헤릿으로 여러 로봇이 공유하는 오피니언을 담고 있습니다. /_RobotDefaults 자체가 렌더링되는 로봇으로 나타납니까?

- **A.** Yes; every prim on the stage is rendered / 예. 스테이지의 모든 프림은 렌더링된다
  - [오답 · 함정: 모든 프림이 그려진다] class 지정자로 정의된 프림은 공유 오피니언용이라 직접 렌더링되지 않습니다.
- **B.** Yes, but only if it also has a payload / 예. 단, 페이로드도 있을 때만
  - [오답 · 함정: 페이로드가 렌더링을 켠다] 페이로드는 로드 제어입니다. 클래스 프림의 성격을 바꾸지 않습니다.
- **C.** No; class prims are deleted after composition finishes / 아니요. 클래스 프림은 컴포지션이 끝나면 삭제된다
  - [오답 · 함정: 클래스는 사라진다] 클래스 프림은 삭제되지 않고 남아 오피니언을 전파합니다.
- **D.** No; a class prim only holds shared opinions / 아니요. 클래스 프림은 공유 오피니언만 담는다 ✅
  - [정답] class 지정자로 정의된 프림은 직접 렌더되지 않는 공유 오피니언용 프림입니다. 이를 인헤릿하는 로봇들만 그려집니다.

<details><summary>종합 해설</summary>

정답: D. 클래스 프림은 공유 오피니언용이며 직접 렌더링되지 않습니다.  
  
왜 그런가요?  
인헤릿과 스페셜라이즈는 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파합니다. 클래스 프림은 class 지정자로 정의되며 직접 렌더되지 않습니다.  
  
기억 팁: class = 그려지지 않는 설정 모음.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### 18. QM-05-018 · D2 2.2 · Beginner · 기억 · doc-verified

Which arc is stronger: inherits or variant sets?

> 인헤릿(inherits)과 배리언트 세트(variant sets) 중 어느 아크가 더 강합니까?

- **A.** Inherits / 인헤릿 ✅
  - [정답] LIVRPS에서 I(인헤릿)는 V(배리언트 세트)보다 앞에 있으므로 더 강합니다.
- **B.** Variant sets / 배리언트 세트
  - [오답 · 함정: 고른 옵션이 우선] 선택된 배리언트는 레퍼런스보다는 강하지만 인헤릿보다는 약합니다.
- **C.** They are equal, so values are averaged / 같아서 값을 평균낸다
  - [오답 · 함정: 같은 강도] 아크마다 강도가 다르고, 컴포지션은 평균을 내지 않습니다.
- **D.** Whichever was authored later / 나중에 작성된 쪽
  - [오답 · 함정: 나중 작성 = 강함] 작성 순서는 강도와 무관하고, 강도는 합성 규칙이 정합니다.

<details><summary>종합 해설</summary>

정답: A. LIVRPS에서 인헤릿(I)이 배리언트 세트(V)보다 강합니다.  
  
왜 그런가요?  
LIVRPS는 강한 순서로 Local, Inherits, VariantSets, References, Payloads, Specializes입니다. 같은 값에 오피니언이 여러 개면 가장 강한 하나가 이깁니다.  
  
기억 팁: L-I-V-R-P-S, 앞이 강하다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 19. QM-05-019 · D2 2.2 · Intermediate · 적용 · 심화 · code-verified

The root layer authors /R.speed = 1.0. A script then sets the edit target to the session layer and sets speed = 2.0. What does this code print?

> 루트 레이어가 /R.speed = 1.0을 적었습니다. 이어서 스크립트가 편집 대상을 세션 레이어로 바꾸고 speed = 2.0을 적습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/R").CreateAttribute("speed", Sdf.ValueTypeNames.Double)
attr.Set(1.0)
stage.SetEditTarget(stage.GetSessionLayer())
attr.Set(2.0)
print(attr.Get(), stage.GetRootLayer().GetAttributeAtPath("/R.speed").default)
```

- **A.** 1.0 1.0
  - [오답 · 함정: 세션 레이어는 약하다] 세션 레이어는 루트보다 강합니다. 스테이지 값은 2.0입니다.
- **B.** 2.0 2.0
  - [오답 · 함정: 편집이 루트에도 기록된다] 편집 대상이 세션 레이어이므로 루트 레이어의 값은 1.0 그대로입니다.
- **C.** 2.0 1.0 ✅
  - [정답] 세션 레이어의 2.0이 루트보다 강해 스테이지 값이 되고, 루트 레이어에는 원래 값 1.0이 그대로 남아 있습니다.
- **D.** 1.0 2.0
  - [오답 · 함정: 레이어와 스테이지를 뒤바꿈] 첫 값은 합성 결과, 두 번째 값은 루트 레이어에 적힌 값입니다.

<details><summary>종합 해설</summary>

정답: C. 세션 레이어 값이 이기고(2.0), 루트 레이어 파일에는 1.0이 남습니다.  
  
왜 그런가요?  
레이어 스택의 강한 순서는 세션 레이어 > 루트 레이어 > 서브레이어입니다. 세션 레이어에 쓴 값은 스테이지에서 이기지만, 루트 레이어 자체는 바뀌지 않으며 세션 레이어는 기본적으로 저장되지 않습니다.  
  
기억 팁: 세션 = 가장 강한 임시 레이어.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 2단계 '첫 번째 순서: 레이어 스택 안에서'

</details>

### 20. QM-05-020 · D2 2.2 · Advanced · 분석 · 심화 · code-verified

/P inherits a class (x = 4), has a selected variant (x = 6), references an asset (x = 8) and specializes a class (x = 9). The code removes the inherits, then clears the variant selection. What does it print?

> /P는 클래스를 인헤릿(x = 4)하고, 선택된 배리언트(x = 6)가 있으며, 에셋을 레퍼런스(x = 8)하고, 클래스를 스페셜라이즈(x = 9)합니다. 코드는 인헤릿을 지운 뒤 배리언트 선택을 지웁니다. 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
ref = Sdf.Layer.CreateAnonymous("ref.usda")
ref.ImportFromString('#usda 1.0\n(defaultPrim="A")\ndef "A" {\n    double x = 8\n}')
stage = Usd.Stage.CreateInMemory()
stage.CreateClassPrim("/_I").CreateAttribute("x", Sdf.ValueTypeNames.Double).Set(4.0)
stage.CreateClassPrim("/_S").CreateAttribute("x", Sdf.ValueTypeNames.Double).Set(9.0)
p = stage.DefinePrim("/P")
p.GetInherits().AddInherit("/_I")
p.GetSpecializes().AddSpecialize("/_S")
p.GetReferences().AddReference(ref.identifier)
vset = p.GetVariantSets().AddVariantSet("v")
vset.AddVariant("on")
vset.SetVariantSelection("on")
with vset.GetVariantEditContext():
    p.CreateAttribute("x", Sdf.ValueTypeNames.Double).Set(6.0)
x = p.GetAttribute("x")
first = x.Get()
p.GetInherits().ClearInherits()
second = x.Get()
vset.ClearVariantSelection()
print(first, second, x.Get())
```

- **A.** 9.0 8.0 6.0
  - [오답 · 함정: S가 가장 강하다] 순서를 거꾸로 읽은 것입니다. LIVRPS에서 S는 가장 약합니다.
- **B.** 4.0 4.0 4.0
  - [오답 · 함정: 처음 값이 고정된다] 값은 매번 다시 합성됩니다. 인헤릿을 지우면 다음 강한 오피니언이 이깁니다.
- **C.** 4.0 8.0 9.0
  - [오답 · 함정: V를 건너뛴다] 인헤릿을 지운 뒤에는 아직 선택된 배리언트(V)가 레퍼런스(R)보다 강합니다.
- **D.** 4.0 6.0 8.0 ✅
  - [정답] 처음에는 I(4)가 이기고, 인헤릿을 지우면 V(6), 배리언트 선택까지 지우면 R(8)이 이깁니다. S(9)는 끝까지 가장 약합니다.

<details><summary>종합 해설</summary>

정답: D. I → V → R 순서로 다음 강한 오피니언이 나와 4.0 6.0 8.0입니다.  
  
왜 그런가요?  
가장 강한 오피니언이 사라지면 그다음으로 강한 것이 최종 값이 됩니다. LIVRPS 순서 I > V > R > P > S를 그대로 따라가면 결과를 예측할 수 있습니다.  
  
기억 팁: 하나씩 지우면 LIVRPS 순서대로 드러난다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 21. QM-05-021 · D2 2.3 · Intermediate · 분석 · doc-verified

A team made robot_red.usda, robot_blue.usda and robot_black.usda as full copies. Every base fix must now be made three times. Which structure should replace the copies?

> 한 팀이 robot_red.usda, robot_blue.usda, robot_black.usda를 전체 사본으로 만들었습니다. 이제 기본 구조를 고칠 때마다 세 번 수정해야 합니다. 사본 대신 어떤 구조를 써야 합니까?

- **A.** One robot asset with a 'color' variant set / 'color' 배리언트 세트를 둔 에셋 하나 ✅
  - [정답] 여러 대안 중 선택은 배리언트 세트로 표현합니다. 공통 부분은 한 번만 고치고 색만 배리언트로 다르게 둡니다.
- **B.** The three copies stacked as sublayers in every shot / 모든 샷마다 세 사본을 서브레이어로 겹쳐 쌓기
  - [오답 · 함정: 쌓으면 고를 수 있다] 서브레이어를 쌓으면 강도대로 섞일 뿐 하나를 고르는 구조가 아닙니다.
- **C.** A payload for each color file / 색 파일마다 페이로드 하나씩
  - [오답 · 함정: 로드 제어로 선택] 페이로드는 로드 여부만 정합니다. 사본 문제도 그대로 남습니다.
- **D.** Specializes from the red copy / 빨간 사본에서 스페셜라이즈
  - [오답 · 함정: 약한 기본값으로 대체] 기본값 전파는 대안 선택과 다른 요구입니다.

<details><summary>종합 해설</summary>

정답: A. 사본 대신 배리언트 세트 하나로 대안을 표현합니다.  
  
왜 그런가요?  
배리언트를 써야 할 곳에 파일 복사본을 여러 개 만드는 것은 흔한 실수입니다. '색상/모듈/LOD 등 여러 대안 중 선택'은 배리언트 세트로 번역합니다.  
  
기억 팁: 사본 3개 → 배리언트 3개.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 흔한 실수·로봇 예시

</details>

### 22. QM-05-022 · D2 2.3 · Intermediate · 적용 · doc-verified

A factory has 12 identical robot cells, each containing 6 robots. A change to the cell design must appear in all 12 cells. Which structure fits?

> 공장에 똑같은 로봇 셀 12개가 있고, 셀마다 로봇 6대가 있습니다. 셀 설계를 바꾸면 12개 셀 모두에 반영되어야 합니다. 어떤 구조가 맞습니까?

- **A.** One sublayer per cell, each holding a full copy of the cell file / 셀마다 셀 파일의 사본을 서브레이어로 하나씩
  - [오답 · 함정: 서브레이어로 배치] 서브레이어는 같은 경로에 겹칠 뿐 서로 다른 12개 위치에 놓을 수 없습니다.
- **B.** A variant set with 12 variants, one per cell / 셀마다 하나씩 12개 배리언트를 가진 세트
  - [오답 · 함정: 배리언트로 배치] 배리언트는 대안 중 하나를 고르는 것입니다. 12개를 동시에 놓지 않습니다.
- **C.** A cell asset that references the robot, referenced 12 times / 로봇을 레퍼런스하는 셀 에셋을 12번 레퍼런스 ✅
  - [정답] 같은 에셋을 여러 위치에 배치하는 것은 레퍼런스입니다. 셀 에셋 안에서 로봇을 레퍼런스하고, 그 셀을 다시 12번 레퍼런스하면 셀 수정이 모두에 반영됩니다.
- **D.** A payload on one cell, loaded 12 times / 셀 하나에 둔 페이로드를 12번 로드
  - [오답 · 함정: 여러 번 로드 = 여러 개 배치] 로드는 같은 프림의 내용을 불러올 뿐 위치를 늘리지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 로봇을 담은 셀 에셋을 12번 레퍼런스합니다.  
  
왜 그런가요?  
'같은 에셋을 여러 위치에 배치'는 레퍼런스입니다. 아크는 겹겹이 조합할 수 있어 셀 에셋 안의 레퍼런스(로봇)와 바깥의 레퍼런스(셀)를 함께 쓸 수 있습니다. 반복이 많다면 instanceable 레퍼런스도 고려합니다.  
  
기억 팁: 여러 곳에 배치 = 레퍼런스, 중첩도 가능.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### 23. QM-05-023 · D2 2.4 · Advanced · 분석 · doc-verified

A shot opens slowly, and many textures are missing because they use absolute paths like C:/Users/kim/tex. A teammate proposes converting every reference to a payload to fix both. What is the best assessment?

> 샷이 느리게 열리고, C:/Users/kim/tex 같은 절대 경로 때문에 텍스처가 많이 빠집니다. 동료가 두 문제를 모두 해결하려고 모든 레퍼런스를 페이로드로 바꾸자고 합니다. 가장 알맞은 평가는 무엇입니까?

- **A.** It fixes both, because payloads also resolve absolute paths / 페이로드는 절대 경로도 알아서 해석해 주므로 둘 다 해결된다
  - [오답 · 함정: 페이로드 = 만능] 페이로드는 로딩 제어 수단일 뿐, 깨진 절대 경로 같은 이식성 문제를 대신 해결하지 않습니다.
- **B.** Payloads may help load time, but the paths need separate fixing / 페이로드는 열기 시간엔 도움되지만 경로는 따로 고쳐야 한다 ✅
  - [정답] 무엇을 언제 로드할지는 페이로드로 다룰 수 있지만, 절대 경로 텍스처는 상대 경로나 에셋 해석 방식으로 따로 고쳐야 합니다.
- **C.** It fixes the textures only, because payloads load textures first / 페이로드가 텍스처를 먼저 로드하므로 텍스처 문제만 해결된다
  - [오답 · 함정: 로드 순서로 해결] 로드 순서를 바꿔도 존재하지 않는 경로의 파일은 찾을 수 없습니다.
- **D.** It fixes neither, because payloads are stronger than references / 페이로드가 레퍼런스보다 강해서 아무것도 해결되지 않는다
  - [오답 · 함정: P가 R보다 강하다] 페이로드는 레퍼런스보다 약합니다. 그리고 강도는 이 문제와 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 페이로드는 로드 제어일 뿐이고, 절대 경로 문제는 따로 고쳐야 합니다.  
  
왜 그런가요?  
페이로드는 로딩 제어 수단일 뿐, 깨진 절대 경로 같은 이식성 문제나 로드 정책 결정을 대신해 주지 않습니다. 또 작은 에셋까지 모두 페이로드로 바꿀 필요는 없습니다.  
  
기억 팁: 페이로드 = 언제 불러올지, 경로 문제는 별개.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### 24. QM-05-024 · D2 2.5 · Beginner · 기억 · doc-verified

In non-destructive collaboration, what does ownership define?

> 비파괴 협업에서 소유권(ownership)은 무엇을 정합니까?

- **A.** Which file format each team must use / 각 팀이 써야 하는 파일 포맷
  - [오답 · 함정: 소유권 = 포맷 규칙] 포맷 선택과 소유권은 다른 이야기입니다.
- **B.** Which opinion wins when two layers set the same value / 레이어가 충돌할 때 어느 오피니언이 이기는지
  - [오답 · 함정: 소유권 = 강도] 이기는 오피니언은 강도 규칙이 정합니다. 소유권은 책임에 관한 합의입니다.
- **C.** Who may open the stage in usdview / 누가 usdview로 스테이지를 열 수 있는지
  - [오답 · 함정: 소유권 = 열람 권한] 열람 권한 이야기가 아니라 책임 범위 이야기입니다.
- **D.** Which team is responsible for which layers and paths / 어떤 팀이 어떤 레이어와 경로를 책임지는지 ✅
  - [정답] 소유권은 어떤 팀이 어떤 레이어/경로를 책임지는지에 대한 규칙입니다. 강도 규칙은 의도를 판단하지 않으므로 이 합의가 필요합니다.

<details><summary>종합 해설</summary>

정답: D. 소유권은 어떤 팀이 어떤 레이어·경로를 책임지는지 정합니다.  
  
왜 그런가요?  
두 팀이 같은 값을 서로 다르게 작성하면 컴포지션은 강도 규칙에 따라 하나를 선택할 뿐, 어느 쪽이 의도된 값인지 판단하지 않습니다. 그래서 소유권과 의도를 팀 간에 합의해야 합니다.  
  
기억 팁: 강도는 승자를, 소유권은 책임자를 정한다.  
  
다시 볼 곳: 레슨 「비파괴 협업」 시험 영어

</details>

### 25. QM-05-025 · D2 2.5 · Intermediate · 분석 · doc-verified

You set the edit target to layout.usda (a weaker sublayer) and set a robot's speed, but the stage still shows the old speed. What is the most likely reason?

> 편집 대상을 layout.usda(더 약한 서브레이어)로 정하고 로봇 속도를 적었지만, 스테이지는 여전히 이전 속도를 보여 줍니다. 가장 가능성 높은 이유는 무엇입니까?

- **A.** Edits to sublayers are not applied until the file is saved / 서브레이어 편집은 파일을 저장해야 적용된다
  - [오답 · 함정: 저장해야 반영] 열린 스테이지의 편집은 저장 전에도 바로 합성 결과에 반영됩니다.
- **B.** A stronger layer has a speed opinion that still wins / 더 강한 레이어에 속도 오피니언이 있어 계속 이긴다 ✅
  - [정답] 내 값은 약한 layout.usda에 기록되었습니다. 더 강한 레이어에 같은 프로퍼티 오피니언이 있으면 그것이 계속 최종 값입니다.
- **C.** SetEditTarget only works with the session layer / SetEditTarget은 세션 레이어에서만 동작한다
  - [오답 · 함정: 편집 대상 제한] 레이어 스택의 어느 레이어든 편집 대상으로 지정할 수 있습니다.
- **D.** Speed values must be authored as time samples / 속도 값은 타임 샘플로 작성해야 한다
  - [오답 · 함정: 값 종류 탓] 기본값으로 적어도 됩니다. 문제는 값 종류가 아니라 강도입니다.

<details><summary>종합 해설</summary>

정답: B. 약한 레이어에 쓴 값은 더 강한 오피니언에 가려집니다.  
  
왜 그런가요?  
stage.SetEditTarget(layer)는 오피니언이 기록될 레이어를 정합니다. 약한 레이어에 쓰면 결과가 보이지 않을 수 있으므로, 어느 레이어가 이 프로퍼티를 소유하는지 확인하고 GetPropertyStack()으로 더 강한 오피니언을 찾습니다.  
  
기억 팁: 어디에 썼는지와 누가 이기는지를 함께 본다.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### 26. QM-05-026 · D2 2.6 · Beginner · 이해 · doc-verified

An asset sets a variant selection, and a shot layer sets a different one for the same set. Why can the shot change the asset's choice?

> 에셋이 배리언트 선택을 정했고, 샷 레이어가 같은 세트에 다른 선택을 적었습니다. 샷이 에셋의 선택을 바꿀 수 있는 이유는 무엇입니까?

- **A.** Variant selections are stored outside USD, in the app's settings / 배리언트 선택은 USD 밖의 앱 설정에 저장되기 때문이다
  - [오답 · 함정: 선택 = 앱 설정] 선택은 레이어에 적히는 데이터이며, 앱 설정이 아닙니다.
- **B.** The asset's selection is deleted when it is referenced / 레퍼런스되면 에셋의 선택이 삭제되기 때문이다
  - [오답 · 함정: 레퍼런스 = 선택 초기화] 에셋의 선택은 남아 있으며, 더 강한 오피니언이 없으면 그대로 쓰입니다.
- **C.** A selection is an opinion, so a stronger layer's choice wins / 선택도 오피니언이라 더 강한 레이어의 선택이 이긴다 ✅
  - [정답] 배리언트 선택 자체도 메타데이터 오피니언입니다. 그래서 에셋에서 기본 선택을 정하고 씬 레이어에서 더 강한 오피니언으로 바꿀 수 있습니다.
- **D.** The last variant authored in any file is always selected / 어느 파일이든 마지막에 작성된 배리언트가 항상 선택된다
  - [오답 · 함정: 마지막 작성 = 선택] 작성 순서가 아니라 레이어의 강도로 정해집니다.

<details><summary>종합 해설</summary>

정답: C. 배리언트 선택도 오피니언이라 더 강한 레이어가 바꿀 수 있습니다.  
  
왜 그런가요?  
배리언트 '선택' 자체도 오피니언(메타데이터)입니다. 에셋에서 기본 선택을 정하고, 필요한 씬에서만 더 강한 레이어로 선택을 바꾸는 것이 안전한 방식입니다.  
  
기억 팁: 선택 = 오피니언 = 강도 규칙.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### 27. QM-05-027 · D2 2.6 · Intermediate · 적용 · doc-verified

Only the 'suction' gripper variant needs a vacuum cup mesh from cup.usda. Where should the reference to cup.usda be authored?

> 'suction' 그리퍼 배리언트에서만 cup.usda의 진공 컵 메시가 필요합니다. cup.usda에 대한 레퍼런스(reference)는 어디에 작성해야 합니까?

- **A.** Inside the 'suction' variant / 'suction' 배리언트 안 ✅
  - [정답] 배리언트 안에는 값뿐 아니라 자식 프림, 레퍼런스, 페이로드 같은 어떤 오피니언이든 넣을 수 있습니다. 그 배리언트에서만 컵이 나타납니다.
- **B.** Outside the variant set, so every gripper gets the cup / 모든 그리퍼가 컵을 갖도록 배리언트 세트 밖
  - [오답 · 함정: 공통 위치에 둔다] 밖에 두면 모든 배리언트에 컵이 생깁니다. 밖은 공통 부분을 위한 곳입니다.
- **C.** In a separate sublayer that the shot adds when suction is chosen / suction을 고를 때 샷이 추가하는 별도 서브레이어
  - [오답 · 함정: 레이어를 넣고 빼서 선택] 레이어를 수동으로 넣고 빼는 것은 배리언트의 역할을 사람이 대신하는 방식입니다.
- **D.** Nowhere; variants can hold only attribute values / 어디에도 안 된다. 배리언트에는 어트리뷰트 값만 들어간다
  - [오답 · 함정: 배리언트 = 값만] 배리언트에는 레퍼런스와 자식 프림도 넣을 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. 그 배리언트에서만 필요한 레퍼런스는 배리언트 안에 둡니다.  
  
왜 그런가요?  
배리언트 안에는 어트리뷰트 값뿐 아니라 자식 프림, 레퍼런스, 페이로드 등 어떤 오피니언이든 넣을 수 있습니다. 공통 부분은 밖에, 다른 부분만 안에 둡니다.  
  
기억 팁: 다른 것만 안으로.  
  
다시 볼 곳: 레슨 「배리언트 세트」 4단계 '배리언트 안에는 무엇이든 넣을 수 있다'

</details>

### 28. QM-05-028 · D2 2.7 · Intermediate · 분석 · doc-verified

A value does not show up. A teammate 'fixes' it by adding yet another stronger layer that sets the value again. Why is this a poor fix?

> 값이 반영되지 않습니다. 동료가 더 강한 레이어를 하나 더 추가해 값을 다시 적는 방식으로 '고쳤습니다'. 왜 좋지 않은 해결입니까?

- **A.** Extra layers make the stage refuse to open / 레이어가 늘면 스테이지가 열리지 않는다
  - [오답 · 함정: 레이어 수 제한] 레이어를 추가해도 열립니다. 문제는 원인이 남는다는 점입니다.
- **B.** Stronger layers are always ignored for attributes / 어트리뷰트에는 더 강한 레이어가 항상 무시된다
  - [오답 · 함정: 강한 레이어 무시] 더 강한 레이어는 실제로 이깁니다. 그래서 겉보기에는 고쳐진 것처럼 보입니다.
- **C.** It only works if the new layer is saved as .usdc / 새 레이어를 .usdc로 저장해야만 동작한다
  - [오답 · 함정: 포맷 조건] 포맷과 관계없습니다. .usda든 .usdc든 원인을 숨기는 것은 같습니다.
- **D.** It hides the root cause and adds an unexplained layer / 원인을 숨기고 설명 없는 레이어를 하나 더 만든다 ✅
  - [정답] 원인 분석 없이 덮어쓰면 문제(예: 다른 레이어의 값, 편집 대상 실수)가 그대로 숨겨집니다. 진단 순서대로 원인을 찾아야 합니다.

<details><summary>종합 해설</summary>

정답: D. 더 강한 레이어로 덮어쓰면 원인이 숨겨질 뿐입니다.  
  
왜 그런가요?  
'값을 썼는데 반영되지 않는다'면 대상 확인 → 레이어 참여 → 로드 상태 → 배리언트 → 더 강한 오피니언 → 편집 대상 → 질의 시간 → 경로/활성 상태 순서로 진단합니다. 무작정 레이어를 추가하면 같은 문제가 다른 곳에서 다시 생깁니다.  
  
기억 팁: 덮지 말고 찾는다.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 1단계 '덮어쓰기는 진단이 아니다'

</details>

### 29. QM-05-029 · D2 2.7 · Advanced · 적용 · 심화 · code-verified

shot.usda has subLayers = [fix.usda, asset.usda]. asset.usda defines /P as an Xform; fix.usda only overrides /P.note. What does this code print?

> shot.usda의 subLayers = [fix.usda, asset.usda]입니다. asset.usda는 /P를 Xform으로 정의하고, fix.usda는 /P.note만 덮어씁니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
fix = Sdf.Layer.CreateAnonymous("fix.usda")
asset = Sdf.Layer.CreateAnonymous("asset.usda")
shot = Sdf.Layer.CreateAnonymous("shot.usda")
shot.subLayerPaths = [fix.identifier, asset.identifier]
stage = Usd.Stage.Open(shot)
stage.SetEditTarget(asset)
stage.DefinePrim("/P", "Xform")
stage.SetEditTarget(fix)
stage.GetPrimAtPath("/P").CreateAttribute("note", Sdf.ValueTypeNames.String).Set("moved")
p = stage.GetPrimAtPath("/P")
print(p.IsDefined(), [s.layer.GetDisplayName() for s in p.GetPrimStack()])
```

- **A.** False ['fix.usda']
  - [오답 · 함정: 가장 강한 스펙이 over면 정의되지 않음] 약한 레이어의 def가 함께 합성되어 프림은 정의된 상태입니다. 스택에도 두 레이어가 나옵니다.
- **B.** True ['fix.usda', 'asset.usda'] ✅
  - [정답] asset.usda의 def와 fix.usda의 over가 합성되어 프림은 정의되어 있고, GetPrimStack()은 기여하는 스펙을 강한 순서로 보여 줍니다.
- **C.** True ['asset.usda', 'fix.usda']
  - [오답 · 함정: 정의한 레이어가 먼저] 프림 스택은 강한 순서입니다. subLayers 앞쪽의 fix.usda가 먼저 나옵니다.
- **D.** True ['asset.usda']
  - [오답 · 함정: over는 스택에 없다] over도 그 프림에 기여하는 스펙이므로 프림 스택에 나타납니다.

<details><summary>종합 해설</summary>

정답: B. 프림은 정의되어 있고, 프림 스택은 fix.usda, asset.usda 순서입니다.  
  
왜 그런가요?  
GetPrimStack()은 그 프림에 기여하는 스펙 목록을 강한 순서로 보여 줍니다. over는 프림을 새로 정의하지 않고 오피니언만 덧붙이므로, 다른 레이어의 def와 합쳐져 정의된 프림이 됩니다. 어느 레이어가 프림에 손댔는지 볼 때 이 목록을 씁니다.  
  
기억 팁: PrimStack = 이 프림에 손댄 레이어들(강한 순).  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구', 핵심 용어

</details>

### 30. QM-05-030 · D3 3.1 · Intermediate · 이해 · doc-verified

A team keeps its version history by adding a new sublayer, such as fix_017.usda, for every change. Where should that history live instead?

> 한 팀이 변경할 때마다 fix_017.usda 같은 서브레이어를 새로 추가해 버전 이력을 남깁니다. 이 이력은 대신 어디에서 관리해야 합니까?

- **A.** In customData on the root prim / 루트 프림의 customData에
  - [오답 · 함정: 메타데이터에 이력] customData는 주석용입니다. 파일 변경 이력을 관리하지 못합니다.
- **B.** In one giant sublayer that holds all fixes / 모든 수정을 담은 거대한 서브레이어 하나에
  - [오답 · 함정: 레이어 하나로 이력] 레이어는 현재 오피니언을 담을 뿐 이력을 관리하지 않습니다.
- **C.** In a version control or asset management system / 버전 관리 도구나 에셋 관리 시스템에 ✅
  - [정답] 수정마다 서브레이어를 늘리는 것은 워크스트림 구조와 버전 이력을 혼동한 것입니다. 이력은 Git이나 에셋 관리 시스템이 맡습니다.
- **D.** In the session layer, which keeps every edit / 모든 편집을 보관하는 세션 레이어에
  - [오답 · 함정: 세션 레이어 = 이력] 세션 레이어는 기본적으로 저장되지 않는 임시 레이어입니다.

<details><summary>종합 해설</summary>

정답: C. 버전 이력은 버전 관리 도구가 맡고, 레이어는 워크스트림 구조를 나타냅니다.  
  
왜 그런가요?  
레이어가 수십 개로 늘면 누가 무엇을 책임지는지 알 수 없게 됩니다. 서브레이어는 워크스트림마다 하나씩 두고, 변경 이력은 Git이나 에셋 관리 시스템으로 다룹니다.  
  
기억 팁: 레이어 = 역할, 이력 = 버전 관리.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 5단계 '흔한 실수: 수정마다 레이어 추가'

</details>

### 31. QM-05-031 · D3 3.2 · Beginner · 이해 · doc-verified

A converter reads STEP files and writes robot_asset.usd for the simulation team. In a workflow diagram, what role does the converter play?

> 변환기가 STEP 파일을 읽어 시뮬레이션팀을 위한 robot_asset.usd를 씁니다. 워크플로 다이어그램에서 이 변환기는 어떤 역할입니까?

- **A.** A producer / 생산자(producer) ✅
  - [정답] 데이터를 만들어 내보내는 쪽이 생산자입니다. CAD 팀이나 변환 툴이 대표적입니다.
- **B.** A consumer / 소비자(consumer)
  - [오답 · 함정: 읽으니까 소비자] 변환기도 STEP을 읽지만, 이 다이어그램에서는 robot_asset.usd를 만들어 넘기는 쪽입니다.
- **C.** An artifact / 산출물(artifact)
  - [오답 · 함정: 도구 = 산출물] 산출물은 robot_asset.usd 같은 파일입니다. 변환기는 그것을 만드는 쪽입니다.
- **D.** A composition arc / 컴포지션 아크
  - [오답 · 함정: 연결 = 아크] 아크는 레이어 합성 관계입니다. 데이터 흐름 다이어그램의 역할이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 산출물을 만들어 넘기는 변환기는 생산자입니다.  
  
왜 그런가요?  
워크플로 다이어그램의 구성 요소는 생산자(CAD 팀, 시뮬레이션 팀, 변환 툴 등), 산출물, 소비자, 검사, 화살표 라벨, 퍼블리시 경계와 소유자입니다.  
  
기억 팁: 만들어 넘기면 생산자.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자'

</details>

### 32. QM-05-032 · D3 3.2 · Advanced · 분석 · doc-verified

A customer reports missing textures in delivery.usdz. The diagram shows a 'package' step that produces delivery.usdz, with no owner and no check. What change most directly prevents a repeat?

> 고객이 delivery.usdz에서 텍스처가 빠졌다고 알려 왔습니다. 다이어그램에는 delivery.usdz를 만드는 '패키징' 단계가 있지만 소유자와 검사가 없습니다. 재발을 가장 직접적으로 막는 변화는 무엇입니까?

- **A.** Switch the delivery format to .usda / 전달 포맷을 .usda로 바꾼다
  - [오답 · 함정: 포맷 탓] 텍스처 누락은 포맷이 아니라 확인 절차의 공백에서 생겼습니다.
- **B.** Redraw the diagram with more detailed boxes for the CAD step / CAD 단계의 상자를 더 자세히 다시 그린다
  - [오답 · 함정: 다른 곳을 자세히] 문제가 생긴 곳은 패키징 경계입니다. 엉뚱한 단계를 자세히 그려도 해결되지 않습니다.
- **C.** Ask the customer to install the textures manually / 고객에게 텍스처를 직접 설치하라고 한다
  - [오답 · 함정: 받는 쪽에 떠넘기기] 퍼블리시 경계의 책임을 소비자에게 넘기는 것입니다.
- **D.** Give the package step an owner and a dependency check / 패키징 단계에 소유자와 의존성 검사를 둔다 ✅
  - [정답] 퍼블리시 경계마다 누가 확정하고 책임지는지와 어떤 검사를 통과하는지 표시해야 합니다. 그래야 누락이 그 지점에서 잡힙니다.

<details><summary>종합 해설</summary>

정답: D. 패키징 경계에 소유자와 검사를 두어야 합니다.  
  
왜 그런가요?  
좋은 다이어그램은 퍼블리시 경계와 소유자, 그리고 검사 단계를 보여 줍니다. 소유자와 검사가 없는 경계에서는 텍스처 누락 같은 문제가 잡히지 않고 그대로 고객에게 갑니다.  
  
기억 팁: 경계마다 책임자와 검사.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨', 3단계 '퍼블리시 경계와 소유자'

</details>

### 33. QM-05-033 · D3 3.3 · Beginner · 기억 · doc-verified

Among GripperTwoFinger, /Cell/Robot_03/Gripper and v1.4.0, which one is the asset identity?

> GripperTwoFinger, /Cell/Robot_03/Gripper, v1.4.0 중에서 에셋 정체성(identity)은 무엇입니까?

- **A.** /Cell/Robot_03/Gripper
  - [오답 · 함정: 경로 = 정체성] 이 경로는 씬 어디에 놓였는지를 나타내는 배치(placement)입니다.
- **B.** GripperTwoFinger ✅
  - [정답] 에셋 정체성은 '이것이 무엇인가'입니다. GripperTwoFinger가 그 이름입니다.
- **C.** v1.4.0
  - [오답 · 함정: 버전 = 정체성] v1.4.0은 어떤 버전인지를 나타내는 릴리스 식별자입니다.
- **D.** All three are the same identity written differently / 셋 다 같은 정체성을 다르게 쓴 것
  - [오답 · 함정: 이름은 모두 같다] 세 이름은 각각 정체성, 배치, 릴리스로 역할이 다릅니다.

<details><summary>종합 해설</summary>

정답: B. GripperTwoFinger가 에셋 정체성입니다.  
  
왜 그런가요?  
세 가지 이름을 구분합니다. 에셋 정체성(무엇인가) – GripperTwoFinger, 씬 배치(어디에 놓였나) – /Cell/Robot_03/Gripper, 릴리스 식별자(어떤 버전인가) – v1.4.0.  
  
기억 팁: 무엇 / 어디 / 언제 버전.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기'

</details>

### 34. QM-05-034 · D3 3.3 · Intermediate · 적용 · doc-verified

A converter must turn the CAD part name 'Arm-Link 2' into a valid prim name. Which result follows the naming rules?

> 변환기가 CAD 파트 이름 'Arm-Link 2'를 유효한 프림(prim) 이름으로 바꿔야 합니다. 명명 규칙에 맞는 결과는 무엇입니까?

- **A.** Arm-Link 2
  - [오답 · 함정: 원래 이름 그대로] 하이픈과 공백은 프림 이름에 쓸 수 없습니다.
- **B.** 2_Arm_Link
  - [오답 · 함정: 순서만 바꾸면 된다] 순서를 바꿔도 프림 이름이 숫자로 시작하면 규칙 위반입니다.
- **C.** Arm_Link_2 ✅
  - [정답] 하이픈과 공백을 밑줄로 바꾸고 문자로 시작하게 했습니다. 영문자, 숫자, 밑줄만 쓰고 숫자로 시작하지 않는 규칙을 지킵니다.
- **D.** Arm.Link.2
  - [오답 · 함정: 점으로 구분] 점은 경로에서 프로퍼티를 구분하는 기호입니다. 프림 이름에 쓸 수 없습니다.

<details><summary>종합 해설</summary>

정답: C. Arm_Link_2가 규칙에 맞습니다.  
  
왜 그런가요?  
프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가), 숫자로 시작하지 않습니다. 변환기는 이 규칙에 맞게 이름을 정리해야 합니다.  
  
기억 팁: 글자로 시작, 밑줄로 연결.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙'

</details>

### 35. QM-05-035 · D3 3.4 · Beginner · 기억 · doc-verified

Which reference is a floating reference?

> 다음 중 유동(floating) 레퍼런스(reference)는 무엇입니까?

- **A.** @robot/v1.4.0/robot.usd@
  - [오답 · 함정: 경로에 버전이 있어도 유동] 특정 릴리스를 가리키므로 고정(pinned) 참조입니다.
- **B.** @robot/v1.3.2/robot.usd@
  - [오답 · 함정: 예전 버전 = 유동] 예전 버전이라도 특정 릴리스를 가리키면 고정 참조입니다.
- **C.** @robot/2024-05-02/robot.usd@
  - [오답 · 함정: 날짜 = 유동] 날짜로 고정된 스냅샷도 같은 내용을 가리키므로 고정 참조에 가깝습니다.
- **D.** @robot/latest/robot.usd@ ✅
  - [정답] latest는 시간이 지나면 다른 내용을 가리키는 유동 참조입니다. 편의에는 좋지만 재현에는 맞지 않습니다.

<details><summary>종합 해설</summary>

정답: D. latest 경로가 유동 참조입니다.  
  
왜 그런가요?  
편의를 위해서는 latest 같은 유동 경로를, 재현을 위해서는 v1.4.0 같은 고정 경로나 식별자를 씁니다. 유동 경로만 쓰면 과거 장면을 재현할 수 없습니다.  
  
기억 팁: latest = 움직이는 표적.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 1단계 '편의: 유동(floating) 경로'

</details>

### 36. QM-05-036 · D3 3.4 · Advanced · 분석 · doc-verified

Before a delivery, UsdUtils.ComputeAllDependencies(shot.usda) reports two unresolved paths. What should happen next?

> 납품 전에 UsdUtils.ComputeAllDependencies(shot.usda)가 해석되지 않은 경로 두 개를 보고합니다. 다음에 무엇을 해야 합니까?

- **A.** Fix or include the missing files, then record the manifest / 빠진 파일을 고치거나 포함시킨 뒤 매니페스트를 기록한다 ✅
  - [정답] 찾지 못한 경로가 있으면 결과물이 완전하지 않습니다. 문제를 해결한 뒤 모든 의존성과 정확한 버전으로 매니페스트를 만듭니다.
- **B.** Deliver now; unresolved paths are normal warnings / 지금 납품한다. 해석되지 않은 경로는 흔한 경고일 뿐이다
  - [오답 · 함정: 경고는 무시해도 된다] 받는 쪽에서 파일이 빠진 장면이 열립니다. 재현도 불가능해집니다.
- **C.** Remove the two paths from the manifest so it looks clean / 매니페스트가 깔끔해 보이도록 두 경로를 목록에서 뺀다
  - [오답 · 함정: 목록에서 지우면 해결] 기록만 지우면 문제를 숨길 뿐, 원인은 그대로 남습니다.
- **D.** Flatten the stage, which repairs unresolved paths / 스테이지를 평탄화하면 해석되지 않은 경로가 복구된다
  - [오답 · 함정: 평탄화 = 복구] 평탄화는 없는 파일을 만들어 내지 못하므로 누락은 그대로입니다.

<details><summary>종합 해설</summary>

정답: A. 빠진 의존성을 해결한 뒤 매니페스트를 기록합니다.  
  
왜 그런가요?  
UsdUtils.ComputeAllDependencies()는 서브레이어·레퍼런스·페이로드로 연결된 레이어, 텍스처 같은 에셋, 그리고 찾지 못한 경로를 한 번에 돌려줍니다. 찾지 못한 경로는 납품 전에 해결해야 재현 가능한 매니페스트가 됩니다.  
  
기억 팁: 빠진 것부터 채우고 기록.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 4단계 '의존성 목록을 자동으로 모으기'

</details>

### 37. QM-05-037 · D3 3.5 · Intermediate · 이해 · doc-verified

In USDA, what does the 'custom' keyword in front of a property mean?

> USDA에서 프로퍼티 앞의 'custom' 키워드는 무엇을 뜻합니까?

- **A.** The property is time-sampled / 그 프로퍼티는 타임 샘플을 가진다
  - [오답 · 함정: custom = 애니메이션] 타임 샘플은 .timeSamples로 적습니다. custom과 관계없습니다.
- **B.** The property is not defined by the prim's schema / 그 프로퍼티는 프림의 스키마에 정의되지 않은 것이다 ✅
  - [정답] custom은 스키마에 정의되지 않은 사용자 프로퍼티임을 표시합니다. 그래서 네임스페이스와 문서화가 중요합니다.
- **C.** The property is hidden from other tools / 그 프로퍼티는 다른 도구에서는 보이지 않게 숨겨진다
  - [오답 · 함정: custom = 비공개] 다른 도구도 읽을 수 있습니다. 다만 의미를 모를 수 있습니다.
- **D.** The property was converted from another format / 그 프로퍼티는 다른 포맷에서 변환되었다
  - [오답 · 함정: custom = 변환 표시] custom은 출처와 관계없이, 스키마 밖 프로퍼티라는 표시입니다.

<details><summary>종합 해설</summary>

정답: B. custom은 스키마에 정의되지 않은 사용자 프로퍼티를 표시합니다.  
  
왜 그런가요?  
커스텀 프로퍼티는 빠르고 가볍지만 타입·기본값·검증 규칙이 강제되지 않습니다. sss:maxPayloadKg처럼 네임스페이스를 붙이고 문서화해 씁니다.  
  
기억 팁: custom = 스키마 밖.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다'

</details>

### 38. QM-05-038 · D3 3.6 · Intermediate · 분석 · doc-verified

The lighting team says: 'We worked in parallel on robot v1.3, so our approval also covers v1.4.' v1.4 changed the robot's link meshes. What is the problem?

> 조명팀이 '로봇 v1.3으로 병렬 작업했으니 우리 승인은 v1.4에도 유효하다'고 말합니다. v1.4에서는 로봇 링크 메시가 바뀌었습니다. 무엇이 문제입니까?

- **A.** Nothing; parallel work makes approvals version-independent / 문제없다. 병렬 작업이면 승인은 버전과 무관하다
  - [오답 · 함정: 병렬 = 승인 유지] 병렬 작업을 했다고 예전 승인이 새 입력에 적용되지 않습니다.
- **B.** Only the lighting layer's file format must be updated / 조명 레이어의 파일 포맷만 바꾸면 된다
  - [오답 · 함정: 포맷 문제] 문제는 입력이 바뀌었다는 것입니다. 포맷과 관계없습니다.
- **C.** The asset team must undo v1.4 so that the old approval stays valid / 예전 승인을 유지하려면 에셋팀이 v1.4를 되돌려야 한다
  - [오답 · 함정: 상위가 멈춰야 한다] 변경을 되돌릴 필요는 없습니다. 영향받는 검사를 다시 하면 됩니다.
- **D.** Approval covered v1.3 inputs; rerun the affected checks for v1.4 / v1.3 기준 승인이라 v1.4는 관련 검사를 다시 한다 ✅
  - [정답] 상위 에셋이 바뀌면 그 위에서 한 승인이 그대로 유효하다고 볼 수 없습니다. 바뀐 메시에 영향받는 검사를 다시 실행해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 입력이 바뀌면 관련 검사를 다시 해야 합니다.  
  
왜 그런가요?  
가장 흔한 함정은 상위 에셋이 바뀌었는데 하위 승인이 그대로 유효하다고 착각하는 것입니다. 병렬 작업을 했다고 해서 예전 승인이 새 입력에도 적용되는 것이 아닙니다.  
  
기억 팁: 승인은 그 입력 버전에만 유효.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각'

</details>

### 39. QM-05-039 · D3 3.6 · Intermediate · 적용 · doc-verified

Which item in a handoff note records a version dependency?

> 핸드오프 메모의 어떤 항목이 버전 의존성을 기록한 것입니까?

- **A.** Lighting was approved against robot asset v1.3 / 조명은 로봇 에셋 v1.3 기준으로 승인되었다 ✅
  - [정답] 어떤 릴리스의 에셋을 기준으로 작업했는지가 버전 의존성입니다. 상위 버전이 바뀌면 재검사 판단의 근거가 됩니다.
- **B.** The shot uses metersPerUnit = 1 and Z-up / 샷은 metersPerUnit = 1, Z-up을 쓴다
  - [오답 · 함정: 단위 = 버전] 단위와 축은 버전이 아니라 애플리케이션 가정입니다.
- **C.** Textures are in the tex/ folder next to the shot / 텍스처는 샷 옆 tex/ 폴더에 있다
  - [오답 · 함정: 위치 = 버전] 텍스처 위치는 버전이 아니라 에셋 의존성입니다.
- **D.** shot.usda sublayers lighting.usda / shot.usda는 lighting.usda를 서브레이어로 가진다
  - [오답 · 함정: 레이어 연결 = 버전] 이것은 버전 정보가 아니라 레이어 의존성입니다.

<details><summary>종합 해설</summary>

정답: A. 'v1.3 기준으로 승인'이 버전 의존성입니다.  
  
왜 그런가요?  
의존성은 레이어 의존성, 에셋 의존성, 버전 의존성(어떤 릴리스를 기준으로 작업했는가), 애플리케이션 가정으로 나눌 수 있습니다.  
  
기억 팁: 기준 버전 = 버전 의존성.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 40. QM-05-040 · D3 3.7 · Beginner · 기억 · doc-verified

What is a clean environment for testing an asset?

> 에셋을 시험하는 '깨끗한 환경(clean environment)'이란 무엇입니까?

- **A.** A newly formatted computer with no USD installed / USD가 설치되지 않은 새로 포맷한 컴퓨터
  - [오답 · 함정: 아무것도 없는 PC] USD 도구는 있어야 엽니다. 없어야 하는 것은 작성자 고유의 경로와 설정입니다.
- **B.** The author's own workstation after deleting all temporary files / 임시 파일을 모두 지운 작성자 본인의 작업 PC
  - [오답 · 함정: 작성자 PC 정리] 작성자 PC에는 그 사람만의 경로·플러그인·환경변수가 남아 있습니다.
- **C.** A setup free of the author's local paths, plugins and env vars / 작성자의 로컬 경로·플러그인·환경변수가 없는 환경 ✅
  - [정답] 깨끗한 환경은 작성자 고유 경로·설정이 없는 테스트 환경입니다. 여기서 열려야 이식성이 있다고 말할 수 있습니다.
- **D.** A stage with every layer flattened into one / 모든 레이어를 하나로 평탄화한 스테이지
  - [오답 · 함정: 평탄화 = 깨끗함] 평탄화는 데이터 구조의 문제입니다. 실행 환경과 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 작성자 고유의 경로·플러그인·환경변수가 없는 환경입니다.  
  
왜 그런가요?  
작성자 PC에서 잘 열린다는 것은 이식성의 증거가 아닙니다. 그 PC에만 있는 절대 경로 텍스처나 플러그인 때문에 열렸을 수 있으므로 깨끗한 환경에서 열어 봐야 합니다.  
  
기억 팁: 남의 PC에서도 열리나?  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다'

</details>

### 41. QM-05-041 · D3 3.7 · Intermediate · 이해 · doc-verified

An asset guideline includes a 'tolerances' section. What belongs there?

> 에셋 가이드라인에 '허용 오차' 항목이 있습니다. 여기에 들어갈 것은 무엇입니까?

- **A.** The list of teams allowed to edit the asset / 에셋을 편집할 수 있는 팀 목록
  - [오답 · 함정: 허용 = 권한] 편집 권한은 소유권 규칙입니다. 허용 오차와 다릅니다.
- **B.** Limits such as polygon count and size range / 폴리곤 수, 크기 범위 같은 한계 ✅
  - [정답] 허용 오차에는 폴리곤 수, 크기 범위처럼 에셋이 지켜야 할 수치 한계를 적습니다. 자동 검사로 확인할 수 있습니다.
- **C.** The renderer each reviewer prefers / 리뷰어마다 선호하는 렌더러
  - [오답 · 함정: 취향 = 계약] 개인 선호는 수치로 검사할 수 없어 계약 항목이 아닙니다.
- **D.** The date of the next asset release / 다음 에셋 릴리스 날짜
  - [오답 · 함정: 일정 = 오차] 일정은 에셋이 지켜야 할 수치 한계가 아니므로 허용 오차가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 허용 오차에는 폴리곤 수와 크기 범위 같은 한계를 적습니다.  
  
왜 그런가요?  
에셋 가이드라인에는 단위와 축, 공개 구조, 스키마, 의존성, 구성 선택, 릴리스 식별, 허용 오차가 들어갑니다. 계약은 자동 검사로 확인되어야 의미가 있습니다.  
  
기억 팁: 숫자로 검사할 수 있는 한계.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 3단계 '계약 항목 3: 릴리스 식별과 허용 오차'

</details>

### 42. QM-05-042 · D3 3.8 · Intermediate · 분석 · doc-verified

A scene has 300 robots that share one asset, but each robot needs its own transform and its own gripper variant selection. Which feature fits better than a point instancer?

> 씬에 같은 에셋을 쓰는 로봇 300대가 있지만, 로봇마다 자기 위치와 그리퍼 배리언트 선택이 필요합니다. 포인트 인스턴서보다 어떤 기능이 더 알맞습니까?

- **A.** Payloads opened with the LoadNone policy / LoadNone 정책으로 연 페이로드
  - [오답 · 함정: 로드 제어 = 공유] 페이로드는 무엇을 로드할지 정할 뿐 로드된 구조를 공유하지 않습니다.
- **B.** A population mask that covers only /Robots / /Robots에 대한 population mask
  - [오답 · 함정: 범위 제한 = 공유] 마스크는 구성할 경로 범위를 줄입니다. 반복 구조 공유와 다릅니다.
- **C.** Scenegraph instancing of the shared asset / 공유 에셋의 씬그래프 인스턴싱 ✅
  - [정답] 인스턴스 루트는 자기 위치와 배리언트 선택 같은 오피니언을 가질 수 있습니다. 포인트 인스턴서는 매우 많은 단순 복제에 더 알맞습니다.
- **D.** One separate sublayer for every robot / 로봇마다 서브레이어 하나
  - [오답 · 함정: 레이어로 반복] 레이어를 300개 만들면 관리가 불가능하고 공유 효과도 없습니다.

<details><summary>종합 해설</summary>

정답: C. 위치와 배리언트 선택이 각자 필요하면 씬그래프 인스턴싱이 맞습니다.  
  
왜 그런가요?  
같은 물체가 많이 반복되면 인스턴싱(instanceable 레퍼런스)을, 매우 많은 단순 복제는 PointInstancer를 씁니다. 인스턴스 루트는 각자의 위치와 배리언트 선택 같은 오피니언을 가질 수 있습니다.  
  
기억 팁: 개성 있는 반복 = instanceable, 단순 대량 = PointInstancer.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### 43. QM-05-043 · D4 4.1 · Beginner · 이해 · doc-verified

Which benefit statement is best aimed at a simulation lead?

> 시뮬레이션 담당 리더에게 가장 알맞은 효과 문장은 무엇입니까?

- **A.** Standard data lowers our vendor lock-in / 표준 데이터로 벤더 종속이 줄어든다
  - [오답 · 함정: 모든 효과는 모두에게] 벤더 종속 감소는 도구 전략을 맡는 관리자에게 더 직접적인 효과입니다.
- **B.** Instancing cuts memory for repeated equipment / 인스턴싱으로 반복 설비의 메모리가 준다 ✅
  - [정답] 동일 설비 반복 배치 시 메모리 절감과 일괄 업데이트는 시뮬레이션 담당에게 직접 연결되는 효과입니다.
- **C.** Our team completed 30 USD training sessions / 우리 팀이 USD 교육 30회를 마쳤다
  - [오답 · 함정: 활동 = 효과] 교육 횟수는 활동 지표입니다. 효과 문장이 아닙니다.
- **D.** OpenUSD has a large number of schema domains / OpenUSD에는 스키마 도메인이 많다
  - [오답 · 함정: 기능 목록 = 가치] 기능 목록이 아니라 누구에게 어떤 결과가 생기는지로 설명합니다.

<details><summary>종합 해설</summary>

정답: B. 반복 설비의 메모리 절감과 일괄 업데이트가 시뮬레이션 담당에게 맞습니다.  
  
왜 그런가요?  
도입 효과는 '누구에게 어떤 관찰 가능한 결과가 생기는가'로 설명합니다. 레퍼런스/인스턴싱 → 동일 설비 반복 배치 시 메모리 절감과 일괄 업데이트(시뮬레이션 담당).  
  
기억 팁: 듣는 사람의 일에 맞춘다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 2단계 '엔지니어와 시뮬레이션 담당'

</details>

### 44. QM-05-044 · D4 4.1 · Intermediate · 적용 · doc-verified

A proposal describes OpenUSD benefits for a robot cell project. Which item is 'remaining integration work' that it should state?

> 로봇 셀 프로젝트의 OpenUSD 효과를 설명하는 제안서가 있습니다. 제안서가 밝혀야 할 '남은 통합 작업'은 무엇입니까?

- **A.** The expected reduction in handoff time / 핸드오프 시간의 예상 감소
  - [오답 · 함정: 목표 = 남은 작업] 예상 감소는 기대 결과입니다. 남은 작업과 다른 항목입니다.
- **B.** The names of the stakeholders who benefit / 효과를 보는 이해관계자 이름
  - [오답 · 함정: 대상 = 작업] 대상은 효과 설명의 일부입니다. 해야 할 작업이 아닙니다.
- **C.** A render that shows the finished cell / 완성된 셀을 보여 주는 렌더 이미지
  - [오답 · 함정: 이미지 = 근거] 이미지는 남은 작업도, 검증된 증거도 아닙니다.
- **D.** Building converters and validation scripts / 변환기와 검증 스크립트 만들기 ✅
  - [정답] 변환기, 검증 스크립트처럼 도입 전에 해야 하는 통합 작업을 숨기지 않고 적어야 효과 주장이 믿을 만해집니다.

<details><summary>종합 해설</summary>

정답: D. 변환기와 검증 스크립트 같은 통합 작업을 밝혀야 합니다.  
  
왜 그런가요?  
효과를 제안할 때는 전제(각 툴이 필요한 기능을 지원하는가, 교육이 필요한가)와 남은 통합 작업(변환기, 검증 스크립트 등)을 함께 적습니다.  
  
기억 팁: 효과 + 전제 + 남은 일.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 4단계 '전제와 남은 작업도 함께'

</details>

### 45. QM-05-045 · D4 4.2 · Intermediate · 이해 · doc-verified

Why does Hydra reduce integration work when many applications must support many renderers?

> 여러 애플리케이션이 여러 렌더러를 지원해야 할 때 Hydra가 통합 작업을 줄이는 이유는 무엇입니까?

- **A.** Each app connects to Hydra once; renderers supply delegates / 앱은 Hydra에 한 번 연결하고 렌더러는 델리게이트를 낸다 ✅
  - [정답] 앱마다 렌더러마다 연결 코드를 따로 만들 필요 없이, 공통 구조에 앱과 렌더러가 각각 한 번씩 연결됩니다.
- **B.** Hydra converts every renderer's output into USD files / Hydra가 모든 렌더러의 출력을 USD 파일로 바꾼다
  - [오답 · 함정: Hydra = 변환기] Hydra는 렌더링을 위한 연결 구조입니다. 이미지를 USD로 바꾸지 않습니다.
- **C.** Hydra makes every renderer produce identical images / Hydra가 모든 렌더러가 같은 이미지를 만들게 한다
  - [오답 · 함정: 같은 구조 = 같은 결과] 렌더러마다 재질과 조명 해석이 달라 이미지가 다를 수 있습니다.
- **D.** Hydra removes the need for renderers to write render delegates / Hydra를 쓰면 렌더러가 렌더 델리게이트를 만들 필요가 없다
  - [오답 · 함정: 델리게이트 불필요] 렌더러는 렌더 델리게이트로 Hydra에 연결됩니다.

<details><summary>종합 해설</summary>

정답: A. 앱과 렌더러가 공통 구조에 한 번씩만 연결하면 되기 때문입니다.  
  
왜 그런가요?  
앱마다 렌더러마다 연결 코드를 따로 만들면 일이 끝없이 늘어납니다. Hydra는 그 사이에 공통 연결 구조를 두어 이 문제를 줄입니다. 문서 프로그램은 인쇄 기능을 한 번만, 프린터 회사는 드라이버만 만드는 것과 같습니다.  
  
기억 팁: N×M 대신 N+M.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 1단계 '렌더러란 무엇이고, 왜 Hydra가 필요한가'

</details>

### 46. QM-05-046 · D4 4.2 · Advanced · 분석 · doc-verified

After switching a viewer from Storm to a path-tracing delegate, a teammate claims 'the renderer modified our USD files, because the file timestamps changed.' What is the best response?

> 뷰어를 Storm에서 패스 트레이싱 델리게이트로 바꾼 뒤, 동료가 '파일 수정 시각이 바뀌었으니 렌더러가 USD 파일을 수정했다'고 말합니다. 가장 알맞은 대응은 무엇입니까?

- **A.** Agree; path tracers bake lighting into the layers / 동의한다. 패스 트레이서는 조명을 레이어에 구워 넣는다
  - [오답 · 함정: 렌더러가 굽는다] 렌더 델리게이트는 데이터를 읽기만 합니다. 레이어에 오피니언을 쓰지 않습니다.
- **B.** Agree; switching delegates converts layers to the new renderer / 동의한다. 델리게이트를 바꾸면 레이어가 새 렌더러용으로 변환된다
  - [오답 · 함정: 델리게이트 교체 = 변환] 렌더러 교체는 USD 데이터 변경이 아닙니다.
- **C.** Delegates only read the stage; look for what else saved the files / 델리게이트는 읽기만 하므로 파일을 저장한 다른 원인을 찾는다 ✅
  - [정답] 렌더 델리게이트는 레이어에 오피니언을 쓰지 않습니다. 시각이 바뀌었다면 저장 동작을 한 다른 도구나 스크립트를 찾아야 합니다.
- **D.** Revert to Storm, since only Storm is allowed to read USD / Storm만 USD를 읽을 수 있으니 Storm으로 되돌린다
  - [오답 · 함정: Storm만 허용] 여러 렌더러가 Hydra 렌더 델리게이트를 제공하며 모두 같은 데이터를 읽을 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 렌더 델리게이트는 읽기만 하므로 파일을 저장한 다른 원인을 찾습니다.  
  
왜 그런가요?  
Hydra의 데이터 흐름은 스테이지 → 씬 델리게이트 → 렌더 인덱스 → 렌더 델리게이트 → 이미지로 한 방향입니다. 렌더 델리게이트에서 스테이지 쪽으로 다시 써 넣지 않습니다.  
  
기억 팁: 렌더러는 읽기만 한다.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 3단계 '데이터가 흐르는 방향', 5단계 '시험 포인트 세 가지'

</details>

### 47. QM-05-047 · D4 4.3 · Beginner · 기억 · doc-verified

What is a rendering contract in a review workflow?

> 리뷰 워크플로에서 렌더링 계약(rendering contract)이란 무엇입니까?

- **A.** The agreed conditions that make images comparable / 이미지를 비교 가능하게 하는 합의된 조건 ✅
  - [정답] 렌더러와 버전, 설정, 컬러 매니지먼트, 카메라, 조명, 씬 상태 등 비교 가능한 이미지를 위한 조건 전체를 말합니다.
- **B.** A purchase agreement for a renderer license / 렌더러 라이선스 구매 계약
  - [오답 · 함정: 계약 = 구매 계약] 여기서 계약은 법률 문서가 아니라 기술적 합의입니다.
- **C.** A rule that only one renderer may be used in a company / 회사에서 렌더러를 하나만 쓰게 하는 규칙
  - [오답 · 함정: 하나로 통일] 여러 렌더러를 써도 조건을 맞추면 비교할 수 있습니다.
- **D.** A Hydra plugin that locks the camera / 카메라를 잠그는 Hydra 플러그인
  - [오답 · 함정: 계약 = 플러그인] 특정 소프트웨어가 아니라 합의된 조건의 묶음입니다.

<details><summary>종합 해설</summary>

정답: A. 렌더링 계약은 비교 가능한 이미지를 위해 합의한 조건 전체입니다.  
  
왜 그런가요?  
같은 USD 파일이라도 렌더 델리게이트, 설정, 컬러 매니지먼트, 카메라, 조명, 씬 상태가 다르면 다른 이미지가 나옵니다. 이 조건을 함께 맞추는 것이 렌더링 계약입니다.  
  
기억 팁: 같은 그림을 보려면 조건 전체를 맞춘다.  
  
다시 볼 곳: 레슨 「시각화 전략」 핵심 용어

</details>

### 48. QM-05-048 · D4 4.3 · Intermediate · 분석 · doc-verified

Two reviewers compare the same robot arm, but in one image the arm is raised and in the other it is lowered. Renderer, settings and camera match. What should be checked?

> 두 리뷰어가 같은 로봇 팔을 비교하는데, 한 이미지에서는 팔이 올라가 있고 다른 쪽에서는 내려가 있습니다. 렌더러, 설정, 카메라는 같습니다. 무엇을 확인해야 합니까?

- **A.** The color space each reviewer uses / 각 리뷰어의 색 공간
  - [오답 · 함정: 색 문제] 색 공간은 색감을 바꿀 뿐 팔의 자세를 바꾸지 않습니다.
- **B.** The renderer's sample count per pixel / 렌더러의 픽셀당 샘플 수
  - [오답 · 함정: 품질 설정] 샘플 수는 노이즈와 품질에 영향을 줍니다. 자세와 관계없습니다.
- **C.** The texture resolution / 텍스처 해상도
  - [오답 · 함정: 텍스처 문제] 텍스처는 표면 모습입니다. 팔의 위치와 관계없습니다.
- **D.** The time code each reviewer is viewing / 리뷰어가 보는 타임코드 ✅
  - [정답] 애니메이션된 팔은 타임코드마다 자세가 다릅니다. 타임코드는 씬 상태의 일부이므로 맞춰야 합니다.

<details><summary>종합 해설</summary>

정답: D. 자세가 다르면 타임코드 같은 씬 상태를 먼저 확인합니다.  
  
왜 그런가요?  
씬 상태에는 배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드가 포함됩니다. 렌더러와 카메라가 같아도 다른 시간의 장면을 보면 결과가 다릅니다.  
  
기억 팁: 모양·자세 차이 = 씬 상태 차이.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### 49. QM-05-049 · D4 4.4 · Intermediate · 적용 · doc-verified

A vendor tool reads USD files well, but can save only to its own format and FBX. What does this mean for your compatibility assessment?

> 어떤 벤더 도구는 USD 파일을 잘 읽지만, 저장은 자체 포맷과 FBX로만 할 수 있습니다. 호환성 평가에서 이것은 무엇을 뜻합니까?

- **A.** It fully supports USD, because reading is the hard part / 읽기가 어려운 부분이므로 USD를 완전히 지원한다
  - [오답 · 함정: 읽기 = 전체 지원] 가져오기 지원은 내보내기·왕복 지원과 같지 않습니다.
- **B.** It cannot be used at all in a USD pipeline / USD 파이프라인에서는 어떤 용도로도 아예 쓸 수 없다
  - [오답 · 함정: 전부 아니면 전무] 가져오기만 필요한 역할(예: 리뷰)에는 쓸 수 있습니다. 용도별로 판단합니다.
- **C.** Import only; plan for no USD export or round trip / 가져오기만 되므로 USD 내보내기·왕복 없이 계획한다 ✅
  - [정답] 데이터 방향을 기능별로 확인한 결과입니다. 이 도구에서 USD로 결과를 돌려받아야 하는 워크플로에는 맞지 않습니다.
- **D.** FBX export is equivalent to USD export / FBX 내보내기는 USD 내보내기와 같다
  - [오답 · 함정: 다른 포맷 = 같은 결과] FBX로 내보내면 레이어 구조, 배리언트, 커스텀 데이터가 보존되지 않을 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 가져오기만 지원하는 도구로 분류하고 그에 맞게 계획합니다.  
  
왜 그런가요?  
'USD 지원'은 기능별로 확인합니다. 데이터 방향은 가져오기만인지, 내보내기도 되는지, 왕복 시 무엇이 남는지를 따로 확인해야 합니다.  
  
기억 팁: 읽기 ≠ 쓰기 ≠ 왕복.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향'

</details>

### 50. QM-05-050 · D4 4.4 · Advanced · 분석 · doc-verified

You must evaluate a new DCC tool for your robot pipeline. Which acceptance plan is the most useful?

> 로봇 파이프라인에 새 DCC 도구를 도입할지 평가해야 합니다. 가장 유용한 수용 계획은 무엇입니까?

- **A.** Open three sample files and approve the tool if they display correctly / 샘플 파일 세 개를 열어 화면에 제대로 보이기만 하면 승인한다
  - [오답 · 함정: 열리면 호환] 파일을 열어 화면에 보였다는 것은 관찰 하나일 뿐입니다.
- **B.** Feature tests (layers, physics, custom data, version) with pass criteria / 기능별 테스트(레이어, 물리, 커스텀 데이터, 버전)와 통과 기준 ✅
  - [정답] 수용 계획은 기능별 테스트와 통과 기준을 정의합니다. 우리 파이프라인이 실제로 쓰는 기능을 하나씩 확인해야 호환성을 말할 수 있습니다.
- **C.** Check that the vendor is an AOUSD member / 벤더가 AOUSD 회원인지 확인한다
  - [오답 · 함정: 회원 = 보장] 회원 여부는 특정 제품 버전의 기능을 보장하지 않습니다.
- **D.** Compare the tool's marketing feature list with competitors / 도구의 홍보 기능 목록을 경쟁 제품과 비교한다
  - [오답 · 함정: 목록 비교 = 검증] 'USD 지원'이라는 말은 너무 모호합니다. 직접 테스트해야 합니다.

<details><summary>종합 해설</summary>

정답: B. 기능별 테스트 케이스와 통과 기준을 갖춘 수용 계획이 필요합니다.  
  
왜 그런가요?  
호환성 검증 항목(데이터 방향, 컴포지션 보존, 지오메트리, 재질, 애니메이션, 물리, 커스텀 데이터, 버전)별로 테스트 케이스를 만들어 통과 여부를 확인해야 호환성을 말할 수 있습니다.  
  
기억 팁: 항목별 시험 + 합격선.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 6단계 '열린다 ≠ 호환된다', 핵심 용어

</details>

### 51. QM-05-051 · D4 4.5 · Beginner · 이해 · doc-verified

In OpenUSD data exchange, what does interoperability mean?

> OpenUSD 데이터 교환에서 상호운용성(interoperability)은 무슨 뜻입니까?

- **A.** Every tool reproduces every piece of data perfectly / 모든 도구가 모든 데이터를 하나도 빠짐없이 완벽하게 재현한다
  - [오답 · 함정: 완벽한 왕복] 모든 데이터를 완벽히 왕복시키는 것이 목표가 아닙니다.
- **B.** All tools use the same file extension / 모든 도구가 같은 확장자를 쓴다
  - [오답 · 함정: 확장자 = 상호운용] 같은 확장자를 써도 필요한 데이터가 사라질 수 있습니다.
- **C.** All tools are made by AOUSD members / 모든 도구가 AOUSD 회원사 제품이다
  - [오답 · 함정: 회원사 = 상호운용] 회원 여부는 상호운용성을 보장하지 않습니다.
- **D.** The data each consumer needs survives between tools / 소비자마다 필요한 데이터가 도구 사이에서 살아남는다 ✅
  - [정답] 상호운용성은 다른 툴 사이에서 필요한 데이터가 살아남는 것입니다. 각 경계에서 무엇이 반드시 살아남아야 하는지 정하는 데서 시작합니다.

<details><summary>종합 해설</summary>

정답: D. 상호운용성은 필요한 데이터가 도구 사이에서 살아남는 것입니다.  
  
왜 그런가요?  
모든 데이터를 완벽히 왕복시키는 것이 아니라, 각 경계에서 '무엇이 반드시 살아남아야 하는가'를 정하는 것에서 시작합니다. 그다음 개념 데이터 매핑과 교환 패턴을 설계합니다.  
  
기억 팁: 필요한 것이 살아남는가.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 1단계 '상호운용성이란'

</details>

### 52. QM-05-052 · D4 4.6 · Beginner · 기억 · doc-verified

When enabling scenegraph instancing for a rack placed many times, on which prim is instanceable = true authored?

> 여러 번 배치한 선반에 씬그래프 인스턴싱을 켤 때, instanceable = true는 어느 프림에 작성합니까?

- **A.** On the rack asset's deepest mesh prim / 선반 에셋의 가장 깊은 메시 프림
  - [오답 · 함정: 무거운 부분에 표시] 인스턴싱은 공유할 하위 구조 전체의 루트에서 켭니다.
- **B.** On the stage's pseudo-root, for all prims / 모든 프림을 위해 스테이지 최상위 루트에
  - [오답 · 함정: 전체에 한 번] 인스턴싱은 프림마다 지정합니다. 전체 스위치가 아닙니다.
- **C.** On each prim that references the rack asset / 선반 에셋을 레퍼런스하는 각 프림에 ✅
  - [정답] 같은 에셋을 레퍼런스하는 프림에 instanceable = true를 지정하면 그 프림이 인스턴스 루트가 되고, 같은 결과끼리 프로토타입을 공유합니다.
- **D.** In the rack asset file's layer metadata / 선반 에셋 파일의 레이어 메타데이터에
  - [오답 · 함정: 레이어에 지정] instanceable은 프림 메타데이터입니다.

<details><summary>종합 해설</summary>

정답: C. 에셋을 레퍼런스하는 각 프림(인스턴스 루트)에 지정합니다.  
  
왜 그런가요?  
같은 에셋을 레퍼런스하는 프림에 instanceable = true를 지정하면, 컴포지션이 동일한 프림들이 하나의 프로토타입을 공유합니다. 레퍼런스만 쓰고 instanceable을 지정하지 않으면 구조가 공유되지 않습니다.  
  
기억 팁: 가져오는 쪽 프림에 스위치.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 2단계 '인스턴싱: 로드된 것을 공유'

</details>

### 53. QM-05-053 · D4 4.6 · Intermediate · 적용 · 심화 · code-verified

A robot asset has two children, Base and Gripper. Three robots under /Cell reference it and are marked instanceable. How many prims does the default Traverse() return?

> 로봇 에셋에는 Base와 Gripper 두 자식이 있습니다. /Cell 아래 로봇 세 대가 이 에셋을 레퍼런스(reference)하고 instanceable로 지정되어 있습니다. 기본 Traverse()는 프림(prim)을 몇 개 돌려줍니까?

```python
from pxr import Usd, Sdf
robot = Sdf.Layer.CreateAnonymous("robot.usda")
robot.ImportFromString('#usda 1.0\n(defaultPrim="Robot")\ndef Xform "Robot" {\n    def Cube "Base" {\n    }\n    def Cube "Gripper" {\n    }\n}')
stage = Usd.Stage.CreateInMemory()
stage.DefinePrim("/Cell", "Xform")
for name in ["R0", "R1", "R2"]:
    prim = stage.DefinePrim("/Cell/" + name)
    prim.GetReferences().AddReference(robot.identifier)
    prim.SetInstanceable(True)
print(sum(1 for _ in stage.Traverse()))
```

- **A.** 4 ✅
  - [정답] 기본 Traverse()는 /Cell과 인스턴스 루트 R0, R1, R2만 방문합니다. 인스턴스 아래 Base와 Gripper는 인스턴스 프록시라 기본 순회에 포함되지 않습니다.
- **B.** 10
  - [오답 · 함정: 프록시도 기본 순회] 각 로봇의 Base와 Gripper까지 세면 10이지만, 인스턴스 프록시는 기본 Traverse()에서 제외됩니다.
- **C.** 6
  - [오답 · 함정: 프로토타입이 보인다] 공유 프로토타입의 자식 두 개는 스테이지의 일반 순회 경로에 나타나지 않습니다.
- **D.** 1
  - [오답 · 함정: 인스턴스는 모두 숨는다] 인스턴스 루트 자체는 일반 프림처럼 순회되므로 /Cell 하나만 나오지 않습니다.

<details><summary>종합 해설</summary>

정답: A. /Cell과 로봇 세 대, 모두 네 개만 기본 순회에 나옵니다.  
  
왜 그런가요?  
인스턴스 루트 아래 자식들은 인스턴스 프록시로, 개별 편집이 불가능한 읽기 전용 표현입니다. 기본 Traverse()는 이런 프록시를 따라 내려가지 않으므로, 스크립트가 인스턴스 내부를 찾지 못하는 이유가 됩니다.  
  
기억 팁: 인스턴스 내부는 기본 순회 밖.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다'

</details>

### 54. QM-05-054 · D4 4.7 · Intermediate · 분석 · doc-verified

A pilot misses its target. The team proposes changing the baseline to an older, slower period so the result looks like an improvement. What is wrong with this?

> 파일럿이 목표에 못 미쳤습니다. 팀은 결과가 개선처럼 보이도록 기준값을 예전의 더 느린 기간으로 바꾸자고 합니다. 무엇이 잘못되었습니까?

- **A.** Nothing; baselines should be updated after every pilot / 문제없다. 기준값은 파일럿마다 갱신해야 한다
  - [오답 · 함정: 사후 갱신은 정상] 다음 계획을 위한 새 측정과, 결과에 맞춰 기준을 바꾸는 것은 다릅니다.
- **B.** Changing the baseline afterwards destroys the case's credibility / 사후에 기준값을 바꾸면 사례의 신뢰가 무너진다 ✅
  - [정답] 결과를 숨기거나 나중에 기준값을 바꾸면 사례를 믿을 수 없게 됩니다. 미리 정한 기준과 대안 계획에 따라 결정하고 정직하게 보고합니다.
- **C.** The older period should be averaged with the new one instead / 대신 예전 기간과 새 기간을 평균내야 한다
  - [오답 · 함정: 섞으면 공정] 사후에 기준을 조정하는 방식이라는 점은 같습니다.
- **D.** Baselines are not needed in adoption cases / 도입 사례에는 기준값이 필요 없다
  - [오답 · 함정: 기준값 불필요] 기준값은 사례의 첫 요소인 '현재 문제'의 핵심입니다.

<details><summary>종합 해설</summary>

정답: B. 결과에 맞춰 기준값을 바꾸면 사례의 신뢰가 무너집니다.  
  
왜 그런가요?  
결과가 목표에 못 미쳐도, 사례를 쓸 때 미리 정한 기준과 대안 계획(되돌리기, 범위 축소, 다른 방법 시험)에 따라 결정하고 측정값을 있는 그대로 보고합니다.  
  
기억 팁: 기준은 미리, 보고는 정직하게.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 5단계 '파일럿이 목표에 못 미쳤을 때'

</details>

### 55. QM-05-055 · D4 4.8 · Advanced · 분석 · doc-verified

A partner states: 'OpenUSD is NVIDIA's proprietary format, so we need NVIDIA's permission to adopt it.' Which correction is accurate?

> 협력사가 'OpenUSD는 NVIDIA의 독점 포맷이라 도입하려면 NVIDIA의 허락이 필요하다'고 말합니다. 정확한 정정은 무엇입니까?

- **A.** Correct; NVIDIA created USD and licenses it to other companies / 맞다. NVIDIA가 USD를 만들었고 다른 회사에 라이선스를 준다
  - [오답 · 함정: USD는 NVIDIA 제품] USD는 Pixar에서 시작되었습니다. NVIDIA가 만든 것이 아닙니다.
- **B.** Partly correct; only AOUSD members are allowed to adopt it / 일부 맞다. AOUSD 회원만 도입할 수 있다
  - [오답 · 함정: 회원 전용] OpenUSD는 오픈소스라 회원이 아니어도 쓸 수 있습니다.
- **C.** Pixar created USD, open-sourced it in 2016; AOUSD standardizes it / Pixar가 만들어 2016년 공개했고 AOUSD가 표준화한다 ✅
  - [정답] USD는 Pixar가 영화 파이프라인용으로 개발해 2016년에 오픈소스로 공개했고, 2023년 설립된 AOUSD가 사양 표준화를 추진합니다.
- **D.** USD began at Apple as the USDZ format for AR on phones / USD는 Apple에서 USDZ 포맷으로 시작했다
  - [오답 · 함정: USDZ가 원조] USDZ는 USD 데이터를 묶는 패키지 형식이며, USD의 시작은 Pixar입니다.

<details><summary>종합 해설</summary>

정답: C. USD는 Pixar에서 시작해 오픈소스가 되었고, AOUSD가 표준화를 추진합니다.  
  
왜 그런가요?  
USD는 Pixar에서 영화 제작 파이프라인을 위해 개발되었고 2016년에 오픈소스로 공개되었습니다. AOUSD는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 설립한 단체로 사양의 문서화와 표준화를 추진합니다.  
  
기억 팁: Pixar 시작, 2016 공개, 2023 AOUSD.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 1단계 'USD의 출발'

</details>

## 실전 모의고사 6회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 14, 'B': 14, 'C': 14, 'D': 13}

### 1. QM-06-001 · D1 1.1 · Beginner · 기억 · doc-verified

An operator wants to hide a robot in the viewer for a quick check, and the change must not end up in the scene file. Which layer is meant for this?

> 작업자가 빠른 확인을 위해 뷰어에서 로봇을 잠깐 숨기려 합니다. 이 변경은 씬 파일에 남으면 안 됩니다. 이런 용도의 레이어는 무엇입니까?

- **A.** The weakest sublayer, so the change cannot override anything / 가장 약한 서브레이어. 아무것도 덮어쓰지 못하게 하려고
  - [오답 · 함정: 약한 곳에 쓰면 안전하다] 가장 약한 서브레이어에 쓰면 더 강한 레이어의 값에 가려 숨김이 적용되지 않을 수 있고, 그 파일은 저장되어 남습니다.
- **B.** The root layer, because it is the file that was opened / 루트 레이어. 처음 연 파일이기 때문에
  - [오답 · 함정: 시작점에 쓰면 된다] 루트 레이어에 쓰면 저장할 때 씬 파일에 그대로 남습니다. '이번에만'이라는 요구를 어깁니다.
- **C.** The session layer: stronger than root, not saved by default / 세션 레이어. 루트보다 강하고 기본적으로 저장되지 않는다 ✅
  - [정답] 세션 레이어는 스테이지를 열면 함께 생기는 임시 레이어입니다. 루트보다 강해서 숨김이 바로 적용되고, 기본적으로 파일과 함께 저장되지 않습니다.
- **D.** A new .usdz package, so the viewer change stays read-only / 새 .usdz 패키지. 뷰어 변경이 읽기 전용으로 남도록
  - [오답 · 함정: 패키지 = 임시 작업 공간] USDZ는 전달용 묶음 파일입니다. 뷰어에서 잠깐 바꾸는 값을 담는 곳이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. '이번에만 적용할 변경'은 세션 레이어에 씁니다.  
  
왜 그런가요?  
세션 레이어는 루트 레이어보다 강하므로 여기에 적은 숨김이 바로 보이고, 기본적으로 저장되지 않아 씬 파일을 더럽히지 않습니다. 뷰어에서 잠깐 물체를 숨겨 보는 것이 대표적인 쓰임입니다.  
  
기억 팁: 잠깐 = 세션, 남길 것 = 내 레이어.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### 2. QM-06-002 · D1 1.1 · Intermediate · 적용 · doc-verified

Robot_03's paint color comes out blue, but your layer sets red. Which call lists the layers that hold opinions for that attribute, strongest first?

> Robot_03의 페인트 색이 파란색으로 나오는데 내 레이어는 빨간색을 적었습니다. 그 어트리뷰트에 오피니언을 가진 레이어를 강한 순서로 보여 주는 호출은 무엇입니까?

- **A.** attr.GetPropertyStack() ✅
  - [정답] GetPropertyStack()은 그 어트리뷰트에 오피니언을 준 위치를 강한 순서대로 돌려줍니다. 맨 위에서 파란색을 준 레이어가 원인입니다.
- **B.** stage.Flatten().ExportToString()
  - [오답 · 함정: 평탄화하면 다 보인다] 평탄화하면 레이어가 하나로 합쳐져 어느 레이어가 값을 줬는지 정보가 사라집니다.
- **C.** stage.Traverse() over every prim / 모든 프림에 대한 stage.Traverse()
  - [오답 · 함정: 순회 = 출처 확인] Traverse()는 프림을 차례로 방문할 뿐, 어트리뷰트 값의 출처 레이어를 알려 주지 않습니다.
- **D.** stage.GetRootLayer().subLayerPaths
  - [오답 · 함정: 레이어 목록 = 오피니언 목록] 서브레이어 목록은 어떤 레이어가 있는지만 보여 줍니다. 그중 누가 이 어트리뷰트에 값을 적었는지는 모릅니다.

<details><summary>종합 해설</summary>

정답: A. 값의 출처를 찾을 때는 GetPropertyStack()을 씁니다.  
  
왜 그런가요?  
attr.GetPropertyStack()은 그 어트리뷰트에 오피니언을 준 위치(레이어)를 강한 순서대로 보여 줍니다. 목록에서 실제 값을 가진 가장 위 항목이 최종 값의 출처입니다. usdview에서 프로퍼티를 선택해도 같은 정보를 볼 수 있습니다.  
  
기억 팁: 어디서 왔지? → 프로퍼티 스택.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### 3. QM-06-003 · D1 1.2 · Beginner · 이해 · doc-verified

A vacuum gripper's suction pressure rises and falls during a pick cycle. Which kind of property should store it?

> 진공 그리퍼의 흡착 압력이 픽 동작 동안 올라갔다 내려갑니다. 이 값은 어떤 프로퍼티에 담아야 합니까?

- **A.** A relationship that targets a pressure prim / 압력 프림을 가리키는 릴레이션십
  - [오답 · 함정: 모든 데이터는 연결이다] 릴레이션십은 다른 대상을 가리키는 경로를 담습니다. 숫자 값을 담지 못하고 타임 샘플도 가질 수 없습니다.
- **B.** A metadata field on the gripper prim / 그리퍼 프림의 메타데이터 필드
  - [오답 · 함정: 메타데이터는 아무 값이나 담는다] 메타데이터는 타임 샘플을 가질 수 없어 시간에 따라 변하는 압력에 맞지 않습니다.
- **C.** A string such as "low, high, low" / "low, high, low" 같은 문자열
  - [오답 · 함정: 글자로 적어 두면 된다] 문자열에 적으면 숫자로 해석할 수 없고 시간과도 연결되지 않습니다.
- **D.** An attribute with time samples / 타임 샘플을 가진 어트리뷰트 ✅
  - [정답] 압력은 타입이 있는 숫자 값이고 시간에 따라 변하므로, 타임 샘플을 가진 어트리뷰트에 담습니다.

<details><summary>종합 해설</summary>

정답: D. 시간에 따라 변하는 숫자 값은 어트리뷰트의 타임 샘플로 담습니다.  
  
왜 그런가요?  
어트리뷰트는 타입이 정해진 값을 담고, 기본값과 시간별 값(time samples)을 모두 가질 수 있습니다. 릴레이션십과 메타데이터는 타임 샘플을 가질 수 없습니다.  
  
기억 팁: 변하는 숫자 = 어트리뷰트 + 타임 샘플.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다', 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### 4. QM-06-004 · D1 1.2 · Intermediate · 적용 · doc-verified

A sensor rig must point to two cameras at the same time, /Rig/CamL and /Rig/CamR. Which USDA line expresses this?

> 센서 리그가 두 카메라 /Rig/CamL과 /Rig/CamR을 동시에 가리켜야 합니다. 이를 표현하는 USDA 줄은 무엇입니까?

- **A.** string cameras = "/Rig/CamL, /Rig/CamR"
  - [오답 · 함정: 경로를 글자로 적으면 된다] 문자열은 단순한 글자라서 레퍼런스할 때 경로가 새 위치로 바뀌지 않습니다.
- **B.** rel cameras = [</Rig/CamL>, </Rig/CamR>] ✅
  - [정답] rel로 선언한 릴레이션십 하나는 여러 타깃을 가질 수 있습니다. 두 카메라를 한 번에 가리키는 올바른 표현입니다.
- **C.** rel cameras.timeSamples = {0: </Rig/CamL>, 1: </Rig/CamR>}
  - [오답 · 함정: 시간으로 나누면 둘 다 가리킨다] 릴레이션십은 타임 샘플을 가질 수 없습니다. 이 줄은 USDA 파서가 거부합니다.
- **D.** token cameras = "CamL CamR"
  - [오답 · 함정: 토큰은 특별한 연결이다] 토큰도 이름을 담는 값일 뿐입니다. 다른 프림을 가리키는 연결이 되지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 여러 대상을 가리키려면 타깃 여러 개를 가진 릴레이션십을 씁니다.  
  
왜 그런가요?  
릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로를 담고, 하나의 릴레이션십이 여러 타깃을 가질 수 있습니다(rel targets = [</Cell/A>, </Cell/B>]). USDA에서는 rel 키워드로 선언합니다.  
  
기억 팁: 여러 개를 가리킨다 = rel + 목록.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로', 6단계 'USDA에서 알아보기'

</details>

### 5. QM-06-005 · D1 1.2 · Advanced · 분석 · doc-verified

An arm asset has rel tool = </Arm/Tool> and rel fixture = </Fixtures/Table>, where /Fixtures is outside /Arm. The asset's /Arm is referenced at /Cell/Arm_01. Which statement is correct?

> 팔 에셋에 rel tool = </Arm/Tool>과 rel fixture = </Fixtures/Table>이 있고, /Fixtures는 /Arm 바깥입니다. 에셋의 /Arm을 /Cell/Arm_01로 레퍼런스했습니다. 맞는 설명은 무엇입니까?

- **A.** tool → /Cell/Arm_01/Tool; fixture may point to nothing / tool은 /Cell/Arm_01/Tool, fixture는 끊길 수 있음 ✅
  - [정답] 레퍼런스된 서브트리 안의 타깃만 새 위치로 바뀝니다. 서브트리 밖의 /Fixtures/Table은 새 장면에 없을 수 있습니다.
- **B.** Both targets are remapped under /Cell/Arm_01, so nothing can break / 두 타깃 모두 /Cell/Arm_01 아래로 바뀌므로 깨질 일이 없다
  - [오답 · 함정: 모든 경로가 따라온다] 리맵은 가져온 서브트리 안을 가리키는 타깃에만 적용됩니다. 바깥 경로는 그대로입니다.
- **C.** Neither target changes, because relationships store plain text / 릴레이션십은 글자를 저장하므로 두 타깃 모두 바뀌지 않는다
  - [오답 · 함정: 릴레이션십 = 문자열] 그대로 남는 것은 문자열 경로입니다. 릴레이션십 타깃은 컴포지션에서 의미가 유지되어 리맵됩니다.
- **D.** The reference fails, because relationships cannot leave their prim / 릴레이션십은 자기 프림 밖을 가리킬 수 없어 레퍼런스가 실패한다
  - [오답 · 함정: 바깥을 가리키면 오류] 바깥을 가리키는 타깃도 작성할 수 있고 레퍼런스도 해석됩니다. 다만 새 장면에서 대상이 없을 수 있다는 것이 위험입니다.

<details><summary>종합 해설</summary>

정답: A. 서브트리 안의 타깃은 리맵되고, 바깥 타깃은 그대로라 새 장면에서 끊길 수 있습니다.  
  
왜 그런가요?  
릴레이션십 타깃은 레퍼런스되면 새 위치에 맞게 자동 변환(remap)됩니다. 하지만 레퍼런스된 서브트리 '밖'을 가리키던 타깃은 새 장면에 존재하지 않을 수 있습니다. 에셋 안의 재질·부품처럼 함께 옮겨질 대상만 가리키는 것이 안전합니다.  
  
기억 팁: 안쪽은 따라오고, 바깥은 끊길 수 있다.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### 6. QM-06-006 · D1 1.3 · Beginner · 기억 · doc-verified

Which file extension lets a team switch a layer between text and binary encoding without editing any file that references it?

> 레이어를 텍스트와 바이너리 인코딩 사이에서 바꾸면서도, 그 레이어를 레퍼런스하는 다른 파일은 고치지 않게 해 주는 확장자는 무엇입니까?

- **A.** .usda
  - [오답 · 함정: 텍스트 확장자도 바이너리를 담는다] .usda는 텍스트 전용입니다. 바이너리로 바꾸면 확장자도 바꿔야 해서 참조 경로를 고쳐야 합니다.
- **B.** .usdc
  - [오답 · 함정: 바이너리 확장자도 텍스트를 담는다] .usdc는 바이너리(Crate) 전용입니다. 텍스트로 바꾸려면 확장자가 달라집니다.
- **C.** .usd ✅
  - [정답] .usd는 내용을 보고 인코딩을 판단하는 범용 확장자입니다. 확장자를 그대로 둔 채 인코딩을 바꿀 수 있어 참조 경로가 깨지지 않습니다.
- **D.** .usdz
  - [오답 · 함정: 패키지는 무엇이든 담는다] .usdz는 여러 파일을 묶는 전달용 패키지입니다. 작업 중 인코딩을 바꿔 가며 편집하는 형식이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. .usd는 텍스트·바이너리 어느 쪽이든 될 수 있어 경로를 고치지 않고 인코딩을 바꿀 수 있습니다.  
  
왜 그런가요?  
.usd는 파일 내용을 보고 인코딩을 판단합니다. 그래서 확장자를 바꾸지 않고 내부 인코딩을 바꿀 수 있고, 이 파일을 참조하는 다른 파일의 경로도 그대로 둘 수 있습니다.  
  
기억 팁: .usd = 겉표지만 같은 책.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### 7. QM-06-007 · D1 1.3 · Intermediate · 적용 · doc-verified

A 4 GB mesh cache stored as .usda takes minutes to open and is never read by people. What is the most suitable change?

> .usda로 저장된 4GB 메시 캐시가 열리는 데 몇 분이 걸리고, 사람이 읽을 일은 없습니다. 가장 알맞은 변경은 무엇입니까?

- **A.** Package it as .usdz so it is compressed and loads faster / .usdz로 묶어 압축하면 더 빨리 열린다
  - [오답 · 함정: USDZ = 압축] USDZ는 압축하지 않은 묶음 패키지입니다. 로딩을 빠르게 하려는 형식이 아닙니다.
- **B.** Store it as binary .usdc, which is smaller and faster to load / 더 작고 빨리 열리는 바이너리 .usdc로 저장한다 ✅
  - [정답] .usdc(Crate)는 용량이 작고 로딩이 빨라 대용량 지오메트리나 캐시에 적합합니다. 사람이 읽을 필요가 없으니 단점도 없습니다.
- **C.** Split it into many small .usda files with the same content / 같은 내용을 작은 .usda 파일 여러 개로 나눈다
  - [오답 · 함정: 쪼개면 빨라진다] 텍스트 인코딩의 크기와 파싱 비용은 그대로입니다. 측정된 문제는 인코딩입니다.
- **D.** Move it to a stronger sublayer so it is read first / 먼저 읽히도록 더 강한 서브레이어로 옮긴다
  - [오답 · 함정: 강도 = 로딩 속도] 레이어의 강도는 어떤 오피니언이 이기는지만 정합니다. 읽기 속도와는 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: B. 사람이 읽지 않는 대용량 데이터는 바이너리 .usdc가 알맞습니다.  
  
왜 그런가요?  
.usda는 사람이 읽기 좋지만 대용량 메시에는 크고 느립니다. .usdc는 'Crate'라 불리는 바이너리 포맷으로 용량이 작고 로딩이 빨라 대용량 지오메트리나 캐시에 적합합니다.  
  
기억 팁: 읽을 것 = usda, 큰 것 = usdc.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트', 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### 8. QM-06-008 · D1 1.4 · Beginner · 기억 · doc-verified

Which OpenUSD schema domain describes skeletons, skinning and skeletal animation for a humanoid model?

> 인간형 모델의 스켈레톤, 스키닝, 스켈레탈 애니메이션을 기술하는 OpenUSD 스키마 도메인은 무엇입니까?

- **A.** UsdLux
  - [오답 · 함정: 이름이 비슷한 도메인] UsdLux는 조명(DistantLight, DomeLight 등)을 다룹니다.
- **B.** UsdShade
  - [오답 · 함정: 모양 = 셰이드] UsdShade는 재질, 셰이더, 재질 바인딩을 다룹니다.
- **C.** UsdPhysics
  - [오답 · 함정: 움직임 = 물리] UsdPhysics는 리지드 바디, 충돌체, 조인트처럼 물리 시뮬레이션용 데이터를 다룹니다. 스키닝은 다루지 않습니다.
- **D.** UsdSkel ✅
  - [정답] UsdSkel은 스켈레톤, 스키닝, 스켈레탈 애니메이션을 다루는 스키마 도메인입니다.

<details><summary>종합 해설</summary>

정답: D. 스켈레톤과 스키닝은 UsdSkel이 다룹니다.  
  
왜 그런가요?  
OpenUSD는 영역별로 스키마 묶음을 제공합니다. UsdGeom은 형상, UsdShade는 재질, UsdLux는 조명, UsdSkel은 스켈레톤과 스키닝, UsdPhysics는 물리를 다룹니다.  
  
기억 팁: Skel = 뼈대.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### 9. QM-06-009 · D1 1.4 · Intermediate · 분석 · doc-verified

A conveyor file defines rigid bodies and a revolute joint limited to ±45°. In a renderer with no physics engine, the parts appear but nothing moves. What explains this?

> 컨베이어 파일에 리지드 바디와 ±45°로 제한된 회전 조인트가 정의되어 있습니다. 물리 엔진이 없는 렌더러에서는 부품은 보이지만 아무것도 움직이지 않습니다. 이유는 무엇입니까?

- **A.** USD describes physics; a runtime must execute it / USD는 기술만 하고 실행은 런타임이 한다 ✅
  - [정답] USD 파일은 리지드 바디와 조인트를 기술할 뿐, 시뮬레이션은 물리 엔진 같은 런타임이 데이터를 읽어 수행합니다.
- **B.** The joint limit is invalid, so the file was partly ignored / 조인트 한계 값이 잘못되어 파일 일부가 무시되었다
  - [오답 · 함정: 안 움직이면 데이터 오류] ±45°는 정상적인 한계 값입니다. 부품이 보이는 것은 파일이 제대로 읽혔다는 뜻입니다.
- **C.** The file must be saved as .usdc before physics can run / 물리가 동작하려면 먼저 .usdc로 저장해야 한다
  - [오답 · 함정: 포맷이 기능을 정한다] 텍스트든 바이너리든 담는 내용은 같습니다. 인코딩을 바꿔도 실행 엔진이 생기지 않습니다.
- **D.** Physics data only works when it is stored in metadata / 물리 데이터는 메타데이터에 저장했을 때만 동작한다
  - [오답 · 함정: 위치를 바꾸면 동작한다] 물리 값은 스키마 어트리뷰트와 조인트 프림으로 기술합니다. 어디에 적든 실행은 런타임이 합니다.

<details><summary>종합 해설</summary>

정답: A. USD는 기술(description)을 담고, 동작(behavior)은 런타임이 실행합니다.  
  
왜 그런가요?  
USD 파일에 '질량 2kg의 리지드 바디', '-90°~90° 회전 조인트'라고 적을 수 있지만 USD 자체가 시뮬레이션을 돌리지는 않습니다. 물리 엔진이 없는 툴에서는 형상만 보이고 물리 속성은 무시될 수 있습니다.  
  
기억 팁: 악보(USD)와 연주자(런타임).  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### 10. QM-06-010 · D1 1.5 · Intermediate · 이해 · doc-verified

A machined bracket is a Mesh prim. It must also take part in collisions, but it should remain a Mesh. What do you add?

> 가공된 브래킷은 Mesh 프림입니다. 충돌 계산에도 참여해야 하지만 Mesh 타입은 유지해야 합니다. 무엇을 추가합니까?

- **A.** A second typed schema, def Collider, on the same prim / 같은 프림에 두 번째 타입 스키마 def Collider를 추가한다
  - [오답 · 함정: 타입을 두 개 가질 수 있다] 프림은 타입 스키마를 하나만 가집니다. 타입을 하나 더 붙일 수는 없습니다.
- **B.** A child Cube prim that replaces the mesh shape / 메시 모양을 대신할 자식 Cube 프림
  - [오답 · 함정: 모양을 바꾸면 충돌체가 된다] 도형을 하나 더 만든다고 충돌 계산에 참여하지 않습니다. 충돌 기능은 API 스키마로 추가합니다.
- **C.** The PhysicsCollisionAPI schema, applied to the mesh / 메시에 PhysicsCollisionAPI 스키마를 적용한다 ✅
  - [정답] API 스키마는 타입을 바꾸지 않고 기능을 덧붙입니다. PhysicsCollisionAPI를 적용해도 프림은 그대로 Mesh입니다.
- **D.** A customData note collider = true on the mesh / 메시에 customData 메모 collider = true를 적는다
  - [오답 · 함정: 메모가 기능을 켠다] customData는 툴이 계산에 쓰지 않는 주석입니다. 물리 엔진이 이해하는 스키마가 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 타입은 그대로 두고 기능만 더할 때는 API 스키마를 적용합니다.  
  
왜 그런가요?  
타입 스키마는 프림이 무엇인지 정하며 하나뿐입니다. API 스키마는 prepend apiSchemas = ["PhysicsCollisionAPI"]처럼 적용해 타입을 바꾸지 않고 기능을 추가합니다. 그래서 메시이면서 충돌체가 될 수 있습니다.  
  
기억 팁: 직업(타입)은 하나, 자격증(API)은 여러 개.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### 11. QM-06-011 · D1 1.5 · Advanced · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, UsdPhysics
stage = Usd.Stage.CreateInMemory()
ball = UsdGeom.Sphere.Define(stage, "/Ball")
UsdPhysics.RigidBodyAPI.Apply(ball.GetPrim())
print(ball.GetPrim().GetTypeName(), ball.GetRadiusAttr().Get())
```

- **A.** PhysicsRigidBodyAPI 1.0
  - [오답 · 함정: API 스키마가 타입을 바꾼다] API 스키마를 적용해도 타입 이름은 바뀌지 않습니다.
- **B.** Sphere 1.0 ✅
  - [정답] 타입은 Define()으로 정한 Sphere 그대로이고, radius를 작성하지 않았으므로 스키마 폴백 값이 나옵니다.
- **C.** Sphere None
  - [오답 · 함정: 안 적으면 None] 타입 스키마가 정의한 프로퍼티는 작성하지 않아도 폴백 값을 돌려줍니다.
- **D.** RigidBody None
  - [오답 · 함정: 적용한 API 이름이 타입] 타입 이름은 GetAppliedSchemas()가 아니라 Define()으로 정한 스키마에서 옵니다. 폴백 값도 있습니다.

<details><summary>종합 해설</summary>

정답: B. 타입은 Sphere 그대로이고, radius는 폴백 값 1.0입니다.  
  
왜 그런가요?  
UsdGeom.Sphere.Define()이 타입을 정하고, RigidBodyAPI는 타입을 바꾸지 않고 기능만 더합니다. 아무도 radius를 작성하지 않았으므로 Get()은 스키마가 정한 폴백 값을 돌려줍니다.  
  
기억 팁: 타입은 하나, 값이 없으면 폴백.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 3단계 '폴백(fallback) 값', 6단계 '코드로 확인하기'

</details>

### 12. QM-06-012 · D1 1.6 · Beginner · 적용 · doc-verified

A stage authors timeCodesPerSecond = 30. A pick motion ends at time code 90. How many seconds is that from time code 0?

> 스테이지에 timeCodesPerSecond = 30이 작성되어 있습니다. 픽 동작이 타임코드 90에서 끝납니다. 타임코드 0부터 몇 초입니까?

- **A.** 3 seconds / 3초 ✅
  - [정답] 1초에 타임코드 30개가 있으므로 90 ÷ 30 = 3초입니다. 이 스테이지는 30을 작성했으므로 기본값 24를 쓰지 않습니다.
- **B.** 3.75 seconds, because the default rate is 24 / 기본값 24를 쓰므로 3.75초
  - [오답 · 함정: 항상 24] 24는 timeCodesPerSecond를 작성하지 않았을 때의 기본값입니다. 여기서는 30이 작성되어 있습니다.
- **C.** 90 seconds, because time codes are seconds / 타임코드는 초이므로 90초
  - [오답 · 함정: 타임코드 = 초] 타임코드는 단위가 없는 숫자이고, timeCodesPerSecond로 초와 연결됩니다.
- **D.** It cannot be known without endTimeCode / endTimeCode가 없으면 알 수 없다
  - [오답 · 함정: 재생 범위가 변환 비율] endTimeCode는 재생 범위를 설명할 뿐입니다. 초 변환에는 timeCodesPerSecond만 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 초 = 타임코드 ÷ timeCodesPerSecond = 90 ÷ 30 = 3초입니다.  
  
왜 그런가요?  
타임코드는 단위가 없는 숫자이며 timeCodesPerSecond로 초와 연결됩니다. 작성하지 않으면 24가 쓰이지만, 이 스테이지는 30을 작성했습니다. startTimeCode/endTimeCode는 재생 범위를 설명하는 별도 메타데이터입니다.  
  
기억 팁: 초 = 타임코드 ÷ 초당 타임코드.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### 13. QM-06-013 · D1 1.6 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
prim = stage.DefinePrim("/Gripper")
mode = prim.CreateAttribute("sss:mode", Sdf.ValueTypeNames.Token)
mode.Set("idle", 0)
mode.Set("pick", 10)
print(mode.Get(5), mode.Get(-3))
```

- **A.** pick idle
  - [오답 · 함정: 가까운 샘플을 쓴다] token은 보간할 수 없어 이전 샘플 값을 유지합니다. 시간 5에서는 아직 idle입니다.
- **B.** idle None
  - [오답 · 함정: 첫 샘플 이전은 값이 없다] 첫 샘플 이전에는 경계 값(첫 샘플 값)이 유지됩니다.
- **C.** idle idle ✅
  - [정답] 시간 5는 0과 10 사이라 이전 값 idle을 유지하고, 시간 -3은 첫 샘플 이전이라 경계 값 idle이 나옵니다.
- **D.** None idle
  - [오답 · 함정: 문자 값은 샘플 사이에 비어 있다] 보간할 수 없는 타입도 샘플 사이에는 이전 값을 유지합니다.

<details><summary>종합 해설</summary>

정답: C. token은 이전 값을 유지(held)하고, 첫 샘플 이전에는 경계 값이 유지됩니다.  
  
왜 그런가요?  
double·float 계열은 샘플 사이를 선형 보간하지만 string·token·bool·int처럼 보간할 수 없는 타입은 이전 값을 유지합니다. 첫 샘플 이전과 마지막 샘플 이후에는 경계 값이 유지됩니다.  
  
기억 팁: 글자 값은 계단식, 범위 밖은 끝값.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 14. QM-06-014 · D1 1.7 · Intermediate · 이해 · doc-verified

A reviewer sets active = false on /Line/Station_2 in a review layer. Later the line manager wants the station back. Which statement is correct?

> 리뷰어가 리뷰 레이어에서 /Line/Station_2에 active = false를 지정했습니다. 나중에 라인 관리자가 이 스테이션을 되돌리려 합니다. 맞는 설명은 무엇입니까?

- **A.** The station's opinions were deleted, so it must be rebuilt / 스테이션의 오피니언이 삭제되어 다시 만들어야 한다
  - [오답 · 함정: 비활성화 = 삭제] active = false는 오피니언을 지우지 않습니다. 스테이지에서 빼 둘 뿐입니다.
- **B.** Only the station prim hides; its child prims stay on the stage / 스테이션 프림만 숨고 자식 프림은 스테이지에 남는다
  - [오답 · 함정: 자식은 따로 남는다] 비활성 프림은 그 아래 자식까지 함께 스테이지에서 빠집니다.
- **C.** It only affects renderers; Traverse() still returns the station / 렌더러에만 영향을 주고 Traverse()에는 여전히 나온다
  - [오답 · 함정: 비활성 = 보이지 않음] 비활성 프림은 스테이지에서 빠지므로 기본 Traverse()에도 나오지 않습니다.
- **D.** It and its children leave the stage; active = true restores them / 자식과 함께 빠지고, active = true로 되돌릴 수 있다 ✅
  - [정답] 비활성화는 자식까지 스테이지에서 빼지만 적어 둔 오피니언은 남아 있어 다시 true로 바꾸면 돌아옵니다.

<details><summary>종합 해설</summary>

정답: D. active = false는 자식까지 빼지만 되돌릴 수 있습니다.  
  
왜 그런가요?  
active는 프림 메타데이터입니다. false로 지정한 프림은 그 아래 자식까지 스테이지에서 빠지지만, 적어 둔 오피니언은 지워지지 않아 다시 true로 바꾸면 돌아옵니다. 메타데이터가 단순 주석이 아니라 해석에 영향을 준다는 예입니다.  
  
기억 팁: 비활성 = 잠시 빼 두기, 삭제 아님.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 15. QM-06-015 · D1 1.7 · Advanced · 분석 · doc-verified

A CAD export writes vertex positions in millimeters, sets upAxis = Z, and does not author metersPerUnit. How will UsdGeom interpret its size?

> CAD에서 내보낸 파일이 점 위치를 밀리미터로 적고 upAxis = Z를 지정했지만 metersPerUnit은 작성하지 않았습니다. UsdGeom은 크기를 어떻게 해석합니까?

- **A.** As millimeters, because the exporter used millimeters / 내보낸 툴이 밀리미터를 썼으므로 밀리미터로
  - [오답 · 함정: 원본 단위를 알아서 안다] USD는 원본 툴의 단위를 추측하지 않습니다. 작성되지 않은 값은 폴백으로 해석됩니다.
- **B.** As centimeters, the fallback, so it appears 10 times too large / 폴백인 센티미터로 해석해 10배 크게 보인다 ✅
  - [정답] metersPerUnit을 작성하지 않으면 폴백 0.01(센티미터)로 해석됩니다. 밀리미터 값을 센티미터로 읽으니 10배 커집니다.
- **C.** As meters, because meters are always the default unit in USD / USD의 기본 단위는 미터이므로 미터로
  - [오답 · 함정: 기본 = 미터] UsdGeom의 metersPerUnit 폴백은 1.0이 아니라 0.01입니다.
- **D.** It cannot open, because metersPerUnit is required / metersPerUnit은 필수라서 열리지 않는다
  - [오답 · 함정: 없으면 오류] 작성하지 않아도 파일은 열리고 폴백 값이 쓰입니다. 그래서 더 알아차리기 어렵습니다.

<details><summary>종합 해설</summary>

정답: B. metersPerUnit이 없으면 센티미터로 해석되어 밀리미터 데이터가 10배 크게 보입니다.  
  
왜 그런가요?  
metersPerUnit은 1단위가 몇 미터인지 알려 주는 레이어 메타데이터입니다. 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 센티미터입니다. 단위 메타데이터가 틀리면 로봇이 몇 배 크게 보일 수 있으므로, 원본 단위를 반드시 기록해야 합니다.  
  
기억 팁: 단위를 안 적으면 cm로 읽는다.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### 16. QM-06-016 · D2 2.1 · Beginner · 기억 · doc-verified

In USDA, how do you bring the defaultPrim of ./conveyor.usda into the prim /Line/Conveyor_01?

> USDA에서 ./conveyor.usda의 defaultPrim을 /Line/Conveyor_01 프림으로 가져오려면 어떻게 적습니까?

- **A.** rel source = </conveyor.usda> inside the prim body / 프림 본문 안에 rel source = </conveyor.usda>를 적는다
  - [오답 · 함정: 릴레이션십으로 가져온다] 릴레이션십은 스테이지 안의 대상을 가리킬 뿐 다른 파일을 합성하지 않습니다.
- **B.** string reference = "./conveyor.usda" as an attribute / 어트리뷰트 string reference = "./conveyor.usda"를 적는다
  - [오답 · 함정: 경로를 적으면 연결된다] 문자열 어트리뷰트는 단순한 글자입니다. 컴포지션 아크가 아닙니다.
- **C.** subLayers = [@./conveyor.usda@] on the prim / 프림에 subLayers = [@./conveyor.usda@]를 적는다
  - [오답 · 함정: 서브레이어로 프림을 가져온다] subLayers는 레이어 메타데이터로 레이어 전체를 겹칩니다. 특정 위치로 프림을 가져오는 방법이 아닙니다.
- **D.** prepend references = @./conveyor.usda@ in prim metadata / 프림 메타데이터에 prepend references = @./conveyor.usda@ ✅
  - [정답] 레퍼런스는 프림 메타데이터 괄호 안에 적습니다. 프림 경로를 붙이지 않으면 그 파일의 defaultPrim을 가져옵니다.

<details><summary>종합 해설</summary>

정답: D. 레퍼런스는 프림 메타데이터에 prepend references = @파일@로 적습니다.  
  
왜 그런가요?  
@...@ 사이가 파일 경로이고, 뒤에 </Robot> 같은 프림 경로를 붙이지 않으면 defaultPrim을 가져옵니다. 레퍼런스는 문자열 어트리뷰트나 rel로 적는 것이 아니고, 프림 전체를 subLayers로 넣는 것도 아닙니다.  
  
기억 팁: 가져오기 = 프림 괄호 안의 references.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### 17. QM-06-017 · D2 2.1 · Intermediate · 이해 · doc-verified

A client wants shelf height 1.8 m in one warehouse scene only, while the shared shelf asset keeps 2.0 m for every other scene. Which approach uses composition's main advantage?

> 고객이 한 창고 씬에서만 선반 높이를 1.8m로 원하고, 공유 선반 에셋은 다른 모든 씬을 위해 2.0m를 유지해야 합니다. 컴포지션의 핵심 장점을 살리는 방법은 무엇입니까?

- **A.** Edit the shared asset to 1.8 m and notify the other scenes / 공유 에셋을 1.8m로 고치고 다른 씬 담당자에게 알린다
  - [오답 · 함정: 원본을 고치면 된다] 원본을 고치면 다른 모든 씬도 1.8m가 됩니다. 비파괴 방식이 아닙니다.
- **B.** Author 1.8 m in that scene's layer without touching the asset / 에셋은 그대로 두고 그 씬의 레이어에 1.8m를 작성한다 ✅
  - [정답] 씬 레이어의 로컬 오피니언이 레퍼런스된 값보다 강하므로, 원본을 고치지 않고 이 씬에서만 결과가 바뀝니다.
- **C.** Copy the asset to a new file and change the copy / 에셋을 새 파일로 복사해 사본을 고친다
  - [오답 · 함정: 복사본이 안전하다] 복사본은 원본 업데이트를 따라가지 못해 관리할 파일만 늘어납니다.
- **D.** Save the scene as .usdc so it has priority over the asset / 씬을 .usdc로 저장해 에셋보다 우선하게 한다
  - [오답 · 함정: 포맷이 강도를 바꾼다] 인코딩은 강도와 관계없습니다. 어느 값이 이기는지는 위치와 아크가 정합니다.

<details><summary>종합 해설</summary>

정답: B. 원본을 고치지 않고 씬 레이어에 오피니언을 적는 것이 컴포지션의 핵심입니다.  
  
왜 그런가요?  
컴포지션은 여러 레이어에 흩어진 오피니언을 규칙에 따라 합칩니다. 원본 파일을 고치지 않고(비파괴) 결과를 바꿀 수 있는 것이 가장 큰 장점입니다. 씬 레이어에 직접 적은 값은 레퍼런스로 가져온 값보다 강합니다.  
  
기억 팁: 원본은 그대로, 바꿀 것만 내 레이어에.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### 18. QM-06-018 · D2 2.2 · Intermediate · 적용 · doc-verified

A prim inherits from the class /_Fixture, which sets clampForce = 300. The prim also references an asset that sets clampForce = 450. No local opinion exists. What is clampForce?

> 어떤 프림이 클래스 /_Fixture를 인헤릿하며, 이 클래스는 clampForce = 300을 적었습니다. 이 프림은 clampForce = 450을 적은 에셋도 레퍼런스합니다. 로컬 오피니언은 없습니다. clampForce는 얼마입니까?

- **A.** 450, because the referenced asset is the original data / 레퍼런스한 에셋이 원본 데이터이므로 450
  - [오답 · 함정: 원본이 이긴다] 레퍼런스(R)는 인헤릿(I)보다 약합니다. 원본이라는 사실은 강도와 관계없습니다.
- **B.** 375, the average of the two opinions / 두 오피니언의 평균인 375
  - [오답 · 함정: 값을 섞는다] 컴포지션은 값을 더하거나 평균내지 않습니다. 가장 강한 하나만 남습니다.
- **C.** 300, because inherits is stronger than references / 인헤릿이 레퍼런스보다 강하므로 300 ✅
  - [정답] LIVRPS에서 인헤릿(I)은 레퍼런스(R)보다 강합니다. 로컬 값이 없으므로 클래스의 300이 이깁니다.
- **D.** It depends on which file was saved last / 어느 파일을 마지막에 저장했는지에 따라 다르다
  - [오답 · 함정: 최근 저장이 이긴다] 강도는 저장 시각이 아니라 어떤 방식으로 연결되었는지로 정해집니다.

<details><summary>종합 해설</summary>

정답: C. I(인헤릿)가 R(레퍼런스)보다 강하므로 300입니다.  
  
왜 그런가요?  
같은 프로퍼티의 오피니언을 모두 찾고, 각각이 어떻게 들어왔는지(L·I·V·R·P·S) 적은 뒤 가장 강한 하나를 고릅니다. 로컬(L)이 없으니 다음으로 강한 인헤릿(I)의 300이 최종 값입니다.  
  
기억 팁: L > I > V > R > P > S.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 4단계 '문제를 푸는 3단계 절차'

</details>

### 19. QM-06-019 · D2 2.2 · Advanced · 분석 · 심화 · code-verified

In this code, /P has a payload whose prim sets x = 4 and specializes /_Base, which sets x = 9. What does it print?

> 이 코드에서 프림 /P는 x = 4를 적은 페이로드를 가지고, x = 9를 적은 /_Base를 스페셜라이즈합니다. 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
heavy = Sdf.Layer.CreateAnonymous("heavy.usda")
heavy.ImportFromString('#usda 1.0\n(defaultPrim = "H")\ndef "H"\n{\n    double x = 4\n}\n')
root = Sdf.Layer.CreateAnonymous("root.usda")
root.ImportFromString('#usda 1.0\nclass "_Base"\n{\n    double x = 9\n}\n'
    'def "P" (\n    payload = @' + heavy.identifier + '@\n    specializes = </_Base>\n)\n{\n}\n')
loaded = Usd.Stage.Open(root, Usd.Stage.LoadAll)
unloaded = Usd.Stage.Open(root, Usd.Stage.LoadNone)
a = loaded.GetAttributeAtPath("/P.x").Get()
b = unloaded.GetAttributeAtPath("/P.x").Get()
print(a, b)
```

- **A.** 4.0 9.0 ✅
  - [정답] 로드하면 페이로드(P)가 스페셜라이즈(S)보다 강해 4.0, 페이로드를 로드하지 않으면 그 오피니언이 없으므로 스페셜라이즈의 9.0이 나옵니다.
- **B.** 4.0 4.0
  - [오답 · 함정: 언로드해도 값은 남는다] LoadNone으로 열면 페이로드 내용이 합성되지 않아 그 오피니언도 없습니다.
- **C.** 9.0 9.0
  - [오답 · 함정: 클래스가 항상 이긴다] 스페셜라이즈는 가장 약한 아크입니다. 로드된 페이로드의 값에 집니다.
- **D.** 9.0 4.0
  - [오답 · 함정: 순서를 거꾸로] 강도는 P > S이고, 언로드 상태에서는 페이로드 값이 아예 없습니다.

<details><summary>종합 해설</summary>

정답: A. 로드 시 P > S로 4.0, 언로드 시 남은 오피니언인 S의 9.0입니다.  
  
왜 그런가요?  
LIVRPS에서 페이로드(P)는 스페셜라이즈(S)보다 강합니다. 하지만 Usd.Stage.LoadNone으로 열면 페이로드가 로드되지 않아 그 안의 오피니언이 합성에 참여하지 않습니다. 그러면 남은 오피니언 중 가장 강한 스페셜라이즈 값이 이깁니다.  
  
기억 팁: 강도 비교는 '실제로 합성된' 오피니언끼리.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-06-020 · D2 2.3 · Beginner · 이해 · doc-verified

A farm digital twin needs 'summer' and 'winter' crop states on the same field asset, chosen per scene. Which composition feature fits?

> 농장 디지털 트윈에서 같은 밭 에셋에 'summer'와 'winter' 작물 상태를 두고 씬마다 골라야 합니다. 어떤 컴포지션 기능이 맞습니까?

- **A.** A payload for each season, loaded one at a time / 계절마다 페이로드를 두고 하나씩 로드한다
  - [오답 · 함정: 로드 제어 = 대안 선택] 페이로드는 무거운 데이터를 불러올지 정하는 기능입니다. 이름 있는 대안 중 하나를 고르는 기능은 배리언트입니다.
- **B.** A variant set with 'summer' and 'winter' variants / 'summer'·'winter' 배리언트를 가진 배리언트 세트 ✅
  - [정답] 여러 대안 중 하나를 고르는 요구는 배리언트 세트입니다. 씬마다 선택만 바꾸면 됩니다.
- **C.** Two sublayers, one per season, in every scene / 모든 씬에 계절별 서브레이어 두 개를 둔다
  - [오답 · 함정: 레이어를 겹치면 고를 수 있다] 서브레이어 두 개를 모두 쌓으면 둘 다 합성되고 강한 쪽 값만 남습니다. 선택 기능이 아닙니다.
- **D.** A specializes arc to a 'season' class prim / 'season' 클래스 프림으로 연결한 스페셜라이즈 아크
  - [오답 · 함정: 기본값 = 대안] 스페셜라이즈는 덮어쓸 수 있는 기본값을 줍니다. 이름 있는 두 상태 중 하나를 고르는 기능이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 이름 있는 대안 중 하나를 고르는 요구는 배리언트 세트입니다.  
  
왜 그런가요?  
'색상/모듈/LOD 등 여러 대안 중 선택'은 배리언트 세트에 맞습니다. 대안을 각각 다른 파일로 복사해 두는 것보다 관리가 쉽고, 씬에서 선택만 바꾸면 같은 에셋이 다른 상태가 됩니다.  
  
기억 팁: 고른다 = 배리언트.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트'

</details>

### 21. QM-06-021 · D2 2.3 · Intermediate · 분석 · doc-verified

Every drone in a fleet scene must get a battery-safety limit that engineers update in one place, and each drone's high-detail frame mesh must load only when needed. Which combination fits?

> 드론 군집 씬의 모든 드론이 엔지니어가 한 곳에서 고치는 배터리 안전 한계를 받아야 하고, 각 드론의 고해상도 기체 메시는 필요할 때만 로드되어야 합니다. 맞는 조합은 무엇입니까?

- **A.** Sublayers for the limit and variant sets for the mesh / 한계 값은 서브레이어, 메시는 배리언트 세트
  - [오답 · 함정: 레이어 = 일괄 전파] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 여러 드론 프림에 한 값을 전파하지 않습니다. 배리언트는 로드 제어가 아닙니다.
- **B.** Specializes for the limit and references for the mesh / 한계 값은 스페셜라이즈, 메시는 레퍼런스
  - [오답 · 함정: 레퍼런스도 로드 제어] 레퍼런스는 열 때 로드 여부를 고를 수 없습니다. 스페셜라이즈는 가장 약해 쉽게 가려집니다.
- **C.** Variant sets for the limit and sublayers for the mesh / 한계 값은 배리언트 세트, 메시는 서브레이어
  - [오답 · 함정: 아무 아크나 조합] 한 곳에서 고쳐 모두에 반영하는 기능도, 선택적 로드 기능도 아닙니다.
- **D.** Class inherits for the limit, payloads for the mesh / 한계 값은 클래스 인헤릿, 메시는 페이로드 ✅
  - [정답] 한 곳에서 고쳐 같은 종류 프림 모두에 전파하는 것은 인헤릿, 무거운 디테일을 선택적으로 로드하는 것은 페이로드입니다.

<details><summary>종합 해설</summary>

정답: D. 일괄 전파는 인헤릿, 선택적 로드는 페이로드입니다.  
  
왜 그런가요?  
요구사항마다 핵심 동사를 찾습니다. '모든 같은 종류 프림에 한 번에 수정 사항 전파'는 인헤릿(클래스 프림), '무거운 디테일을 선택적으로 로드'는 페이로드입니다. 요구사항이 여러 개면 아크를 조합합니다.  
  
기억 팁: 전파 = 인헤릿, 필요할 때 = 페이로드.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 2단계 '무거운 디테일을 선택적으로 로드 → 페이로드', 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈', 6단계 '요구사항이 여러 개면 조합'

</details>

### 22. QM-06-022 · D2 2.4 · Intermediate · 이해 · doc-verified

A script calls Usd.Stage.Open("plant.usd") with no other arguments. The plant has 40 machines behind payloads. What is loaded?

> 스크립트가 다른 인자 없이 Usd.Stage.Open("plant.usd")를 호출합니다. 공장에는 페이로드 뒤에 기계 40대가 있습니다. 무엇이 로드됩니까?

- **A.** All 40 payloads, because loading everything is the default / 모두 로드하는 것이 기본이므로 페이로드 40개 전부 ✅
  - [정답] Usd.Stage.Open(path)는 기본적으로 모든 페이로드를 로드합니다. 로드하지 않으려면 Usd.Stage.LoadNone을 넘겨야 합니다.
- **B.** None of them, because payloads stay unloaded by default / 페이로드는 기본적으로 로드되지 않으므로 하나도 없다
  - [오답 · 함정: 페이로드 = 기본 미로드] 기본 동작은 모두 로드입니다. LoadNone을 줘야 로드하지 않고 엽니다.
- **C.** Only the first payload in file order / 파일 순서상 첫 번째 페이로드만
  - [오답 · 함정: 순서대로 하나씩] 기본 열기는 순서와 관계없이 모든 페이로드를 로드합니다.
- **D.** Only payloads whose prims are marked instanceable / instanceable로 표시된 프림의 페이로드만
  - [오답 · 함정: 인스턴싱이 로드를 정한다] instanceable은 공유 여부를 정합니다. 로드 여부와는 별개입니다.

<details><summary>종합 해설</summary>

정답: A. 기본 열기는 모든 페이로드를 로드합니다.  
  
왜 그런가요?  
Usd.Stage.Open(path)는 기본적으로 모든 페이로드를 로드합니다. Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 열고, 이후 stage.Load(경로)로 필요한 것만 불러옵니다.  
  
기억 팁: 기본은 전부, LoadNone은 하나도.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### 23. QM-06-023 · D2 2.4 · Intermediate · 적용 · doc-verified

A pump asset is behind a payload. Which data should stay outside the payload so that an unloaded pump can still be identified in the scene?

> 펌프 에셋이 페이로드 뒤에 있습니다. 언로드 상태에서도 장면에서 펌프를 식별할 수 있으려면 어떤 데이터를 페이로드 바깥에 두어야 합니까?

- **A.** The full-resolution mesh and its textures / 전체 해상도 메시와 텍스처
  - [오답 · 함정: 다 바깥에 두면 안전] 무거운 메시를 바깥에 두면 페이로드로 로드를 제어하는 의미가 없어집니다.
- **B.** Nothing; unloaded payloads hide the prim entirely / 아무것도 없다. 언로드하면 프림 자체가 사라진다
  - [오답 · 함정: 언로드 = 프림 삭제] 언로드하면 페이로드가 가져온 자식만 사라지고, 페이로드를 가진 프림은 남습니다.
- **C.** The name, kind, assetInfo and simple bounds / 이름·kind·assetInfo·간단한 바운딩 ✅
  - [정답] 식별 정보는 페이로드 바깥에, 무거운 메시는 안에 둡니다. 그래야 로드하지 않아도 무엇인지 알 수 있습니다.
- **D.** The physics joints, so the simulator can still run / 시뮬레이터가 계속 돌 수 있도록 물리 조인트
  - [오답 · 함정: 동작 데이터가 식별 정보] 조인트는 식별 정보가 아닙니다. 연결된 바디가 언로드되면 조인트만 남겨도 의미가 없습니다.

<details><summary>종합 해설</summary>

정답: C. 식별 정보는 바깥, 무거운 메시는 안입니다.  
  
왜 그런가요?  
페이로드를 언로드해도 '이것이 무엇인지' 알 수 있도록, 이름·kind·assetInfo·간단한 바운딩 정보 같은 식별 정보는 페이로드 바깥에 둡니다. 언로드하면 페이로드가 가져온 자식 프림만 사라지고 페이로드를 가진 프림 자체는 남습니다.  
  
기억 팁: 겉에는 이름표, 안에는 짐.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기', 5단계 '설계 팁: 식별 정보는 바깥, 무거운 메시는 안'

</details>

### 24. QM-06-024 · D2 2.5 · Beginner · 적용 · doc-verified

The layout team must move Robot_04 without editing the robot asset file. What should they author?

> 레이아웃 팀이 로봇 에셋 파일을 고치지 않고 Robot_04를 옮겨야 합니다. 무엇을 작성해야 합니까?

- **A.** A full copy of the robot with the new position / 새 위치를 적은 로봇 전체 사본
  - [오답 · 함정: 전체를 다시 적어야 한다] 전체를 복사하면 원본이 업데이트될 때 사본이 따라가지 못합니다.
- **B.** A new robot asset version with the moved position / 위치를 옮긴 새 로봇 에셋 버전
  - [오답 · 함정: 위치는 에셋의 일부] 셀 안의 배치는 레이아웃 팀의 책임입니다. 에셋 버전을 바꿀 일이 아닙니다.
- **C.** A def Robot_04 that replaces the referenced prim / 레퍼런스된 프림을 대신할 def Robot_04
  - [오답 · 함정: def로 덮어쓴다] 바꿀 부분만 덧붙이는 키워드는 over입니다. 원래 프림을 대체하는 방식은 비파괴 협업의 취지와 맞지 않습니다.
- **D.** An over for Robot_04 in layout.usda, position only / layout.usda에 위치만 적은 over ✅
  - [정답] 바꿀 부분만 over로 적는 희소 오버라이드입니다. 원본이 업데이트되어도 이 위치 오피니언만 유지됩니다.

<details><summary>종합 해설</summary>

정답: D. 필요한 부분만 over로 적는 희소 오버라이드를 씁니다.  
  
왜 그런가요?  
비파괴 협업은 남의 원본을 고치지 않고 내 레이어에 내 오피니언만 작성하는 방식입니다. layout.usda에 over "Robot_01" { 위치 }처럼 필요한 부분만 적으면, 에셋이 업데이트되어도 바뀐 부분만 유지됩니다.  
  
기억 팁: 바꿀 것만 over로.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### 25. QM-06-025 · D2 2.5 · Intermediate · 적용 · doc-verified

A lighting script should write into lighting.usda, but its values keep appearing in layout.usda. What should the script do before writing?

> 조명 스크립트는 lighting.usda에 써야 하는데 값이 계속 layout.usda에 들어갑니다. 쓰기 전에 스크립트가 해야 할 일은 무엇입니까?

- **A.** Call stage.SetEditTarget() with the lighting.usda layer / lighting.usda로 stage.SetEditTarget() 호출 ✅
  - [정답] 편집 대상이 내가 쓰는 오피니언이 기록될 레이어를 정합니다. lighting.usda를 편집 대상으로 지정해야 합니다.
- **B.** Reorder the sublayers so lighting.usda comes first / 서브레이어 순서를 바꿔 lighting.usda를 가장 강한 맨 앞에 둔다
  - [오답 · 함정: 강도가 기록 위치를 정한다] 서브레이어 순서는 어느 값이 이기는지를 정할 뿐, 스크립트가 어느 파일에 쓰는지는 바꾸지 않습니다.
- **C.** Save the stage as .usda so edits go to the right file / 스테이지를 .usda로 저장해 수정이 맞는 파일로 가게 한다
  - [오답 · 함정: 포맷이 기록 위치를 정한다] 인코딩은 기록 위치와 관계없습니다.
- **D.** Flatten the stage, then write the lighting values / 스테이지를 평탄화한 뒤 조명 값을 쓴다
  - [오답 · 함정: 하나로 합치면 해결] 평탄화하면 팀별 레이어 구분이 사라져 비파괴 협업이 깨집니다.

<details><summary>종합 해설</summary>

정답: A. 쓰기 전에 stage.SetEditTarget()으로 기록할 레이어를 정합니다.  
  
왜 그런가요?  
Python API에서는 stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다. 편집 대상을 잘못 지정하면 남의 레이어를 수정하거나, 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다.  
  
기억 팁: 어디에 쓸지 = 편집 대상.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### 26. QM-06-026 · D2 2.6 · Beginner · 기억 · doc-verified

A cart prim has a variant set 'load' with variants empty, half and full. How many of these variants can be selected at once on that prim?

> 카트 프림에 empty, half, full 배리언트를 가진 'load' 배리언트 세트가 있습니다. 이 프림에서 한 번에 몇 개를 선택할 수 있습니까?

- **A.** All three, combined in order / 세 개 모두, 순서대로 합쳐진다
  - [오답 · 함정: 배리언트는 쌓인다] 배리언트 세트는 대안 묶음입니다. 여러 개를 동시에 합치지 않습니다.
- **B.** Two at most, one per layer / 레이어마다 하나씩 최대 두 개
  - [오답 · 함정: 레이어마다 하나] 선택은 여러 레이어에 적힐 수 있지만, 결과로 적용되는 선택은 가장 강한 하나입니다.
- **C.** Exactly one per variant set / 배리언트 세트마다 정확히 하나 ✅
  - [정답] 세트마다 한 번에 하나만 선택됩니다. 다른 세트(색상 등)가 있다면 그 세트에서도 하나씩 고릅니다.
- **D.** None until the first variant loads automatically / 첫 번째 배리언트가 자동으로 로드되기 전까지 0개
  - [오답 · 함정: 첫 번째가 자동 선택] 선택이 없으면 어떤 배리언트도 적용되지 않습니다. 첫 번째를 자동으로 고르는 일은 없습니다.

<details><summary>종합 해설</summary>

정답: C. 배리언트 세트마다 한 번에 하나만 선택됩니다.  
  
왜 그런가요?  
한 프림에 여러 배리언트 세트(그리퍼, 색상, LOD)를 둘 수 있고, 세트마다 한 번에 하나만 선택됩니다. 선택이 없으면 그 세트의 어떤 배리언트도 적용되지 않습니다.  
  
기억 팁: 세트 하나 = 선택 하나.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### 27. QM-06-027 · D2 2.6 · Advanced · 적용 · 심화 · code-verified

The asset's default selection for variant set 'load' is 'empty' (mass = 0); 'full' sets mass = 40. What does this code print?

> 에셋에서 배리언트 세트 'load'의 기본 선택은 'empty'(mass = 0)이고, 'full'은 mass = 40을 적습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset = Sdf.Layer.CreateAnonymous("cart.usda")
asset.ImportFromString('''#usda 1.0
(defaultPrim = "Cart")
def "Cart" (
    variantSets = "load"
    variants = {
        string load = "empty"
    }
)
{
    variantSet "load" = {
        "empty" {
            double mass = 0
        }
        "full" {
            double mass = 40
        }
    }
}
''')
stage = Usd.Stage.CreateInMemory()
cart = stage.DefinePrim("/Cell/Cart_01")
cart.GetReferences().AddReference(asset.identifier)
before = cart.GetAttribute("mass").Get()
cart.GetVariantSets().GetVariantSet("load").SetVariantSelection("full")
print(before, cart.GetAttribute("mass").Get())
```

- **A.** 0.0 0.0
  - [오답 · 함정: 에셋의 선택이 고정된다] 선택도 오피니언이라 더 강한 레이어(여기서는 셀의 로컬 레이어)에서 바꿀 수 있습니다.
- **B.** 0.0 40.0 ✅
  - [정답] 처음에는 에셋의 기본 선택 empty로 0.0, 셀 레이어에서 선택을 full로 바꾸면 40.0이 됩니다.
- **C.** 40.0 40.0
  - [오답 · 함정: 마지막 배리언트가 기본] 에셋은 empty를 기본으로 선택했습니다. 처음 값은 0.0입니다.
- **D.** None 40.0
  - [오답 · 함정: 레퍼런스하면 선택이 사라진다] 레퍼런스해도 에셋에 적힌 기본 선택은 함께 합성됩니다.

<details><summary>종합 해설</summary>

정답: B. 선택도 오피니언이므로 더 강한 셀 레이어에서 empty를 full로 바꿀 수 있습니다.  
  
왜 그런가요?  
배리언트 선택 자체가 레이어에 적히는 오피니언(메타데이터)입니다. 에셋에서 기본 선택을 정하고, 씬 레이어에서 더 강한 오피니언으로 선택을 바꿀 수 있습니다. 선택이 바뀌면 그 배리언트 안의 값이 적용됩니다.  
  
기억 팁: 선택 = 오피니언, 강한 쪽이 고른다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### 28. QM-06-028 · D2 2.7 · Intermediate · 분석 · doc-verified

fix.usda contains over "Robot_7" under /Cell with a new speed, but the robot is actually /Cell/Robot_07. Nothing changes and no error appears. What happened?

> fix.usda의 /Cell 아래에 새 속도를 적은 over "Robot_7"이 있지만, 실제 로봇은 /Cell/Robot_07입니다. 아무것도 바뀌지 않고 오류도 없습니다. 무슨 일이 일어났습니까?

- **A.** fix.usda failed to load, so USD ignored the whole layer / fix.usda가 로드에 실패해 USD가 레이어 전체를 무시했다
  - [오답 · 함정: 안 바뀌면 레이어 문제] 레이어는 정상으로 합성됩니다. 문제는 over가 가리키는 경로입니다.
- **B.** A stronger layer overrides the speed on Robot_07 / 더 강한 레이어가 Robot_07의 속도를 덮어쓴다
  - [오답 · 함정: 항상 더 강한 값 탓] 오피니언이 Robot_07에 적힌 적이 없으므로 강도 비교 이전의 문제입니다.
- **C.** USD renamed Robot_07 to Robot_7 to match the override / USD가 오버라이드에 맞춰 Robot_07을 Robot_7로 바꿨다
  - [오답 · 함정: 이름을 자동으로 맞춘다] USD는 경로를 추측하거나 고치지 않습니다.
- **D.** The over created an undefined new prim spec at /Cell/Robot_7 / over가 /Cell/Robot_7에 새 프림 스펙을 만들었다 ✅
  - [정답] 경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이고, 원래 프림 Robot_07은 바뀌지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 경로가 틀린 over는 오류 없이 엉뚱한 곳에 새 스펙을 만듭니다.  
  
왜 그런가요?  
진단 순서의 마지막 항목은 경로와 활성 상태입니다. 경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이라 원래 프림은 바뀌지 않습니다. 값이 안 바뀌면 경로 철자부터 확인합니다.  
  
기억 팁: 조용히 실패하면 경로 철자부터.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### 29. QM-06-029 · D2 2.7 · Advanced · 분석 · doc-verified

A lighting artist's intensity opinion in light_fix.usda is not visible. GetPropertyStack() on that attribute shows no entry from light_fix.usda at all. What is the most likely cause?

> 조명 아티스트가 light_fix.usda에 적은 intensity 오피니언이 보이지 않습니다. 그 어트리뷰트의 GetPropertyStack()에는 light_fix.usda 항목이 아예 없습니다. 가장 가능성이 높은 원인은 무엇입니까?

- **A.** A stronger layer hides it; move light_fix.usda up / 더 강한 레이어가 가리고 있으니 light_fix.usda를 위로 올린다
  - [오답 · 함정: 항상 강도 문제] 더 강한 레이어에 가려진 경우라면 스택에 light_fix.usda가 아래쪽에라도 나타납니다.
- **B.** The value is time-sampled but queried at Default time / 타임 샘플로 작성했는데 Default 시간으로 질의했다
  - [오답 · 함정: 질의 시간 문제] 질의 시간이 달라도 스펙 자체는 스택에 나옵니다. 아예 없다는 증상과 맞지 않습니다.
- **C.** light_fix.usda is not composed into the stage at all / light_fix.usda가 스테이지에 합성되지 않았다 ✅
  - [정답] 스택에 그 레이어 항목이 전혀 없다면 레이어가 스테이지에 참여하지 않는 것입니다. 서브레이어 목록, 경로 오타, 해석 실패를 확인합니다.
- **D.** The renderer cached an old intensity value / 렌더러가 예전 intensity 값을 캐시했다
  - [오답 · 함정: 화면 캐시 탓] GetPropertyStack()은 렌더러와 무관하게 합성 결과를 보여 줍니다. 스택에 없다는 것은 합성 단계의 문제입니다.

<details><summary>종합 해설</summary>

정답: C. 스택에 그 레이어가 아예 없으면 레이어가 스테이지에 참여하지 않는 것입니다.  
  
왜 그런가요?  
진단은 대상 확인 → 레이어 참여 → 로드 → 배리언트 → 더 강한 오피니언 순서로 합니다. 레이어 참여 단계에서는 그 레이어가 실제로 스테이지에 포함되어 있는지(서브레이어 목록, 레퍼런스 경로 오타, 에셋 경로 해석 실패) 확인합니다. 가려진 경우라면 스택에 나타납니다.  
  
기억 팁: 스택에 없다 = 참여 안 함, 아래에 있다 = 가려짐.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 2단계 '대상과 레이어 참여 확인', 4단계 '더 강한 오피니언과 편집 대상'

</details>

### 30. QM-06-030 · D3 3.1 · Beginner · 이해 · doc-verified

The physics team and the sensor team both need to author values on /Cell/Robot_01. Which setup follows good workstream practice?

> 물리 설정팀과 센서팀이 모두 /Cell/Robot_01에 값을 적어야 합니다. 좋은 워크스트림 방식에 맞는 구성은 무엇입니까?

- **A.** One shared file that both teams edit in turns, carefully / 두 팀이 조심해서 번갈아 고치는 공유 파일 하나
  - [오답 · 함정: 한 파일이 편하다] 한 파일을 함께 고치면 서로의 작업을 덮어쓸 수 있고 책임 구분도 사라집니다.
- **B.** A sublayer per team plus agreed property namespaces / 팀별 서브레이어와 합의한 프로퍼티 네임스페이스 ✅
  - [정답] 같은 프림을 함께 쓸 때도 팀마다 서브레이어를 두고, 누가 어떤 프로퍼티를 쓰는지 네임스페이스로 미리 합의합니다.
- **C.** A private copy of the robot asset for each team / 팀마다 로봇 에셋의 개인 사본
  - [오답 · 함정: 사본이면 안 겹친다] 사본은 원본 업데이트를 따라가지 못하고, 어느 사본이 맞는지 알 수 없게 됩니다.
- **D.** A variant set with a 'physics' and a 'sensor' variant / 'physics'와 'sensor' 배리언트를 가진 배리언트 세트
  - [오답 · 함정: 팀 = 대안] 배리언트는 대안 중 하나만 선택합니다. 두 팀의 값이 동시에 필요하므로 맞지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 팀마다 서브레이어를 두고 프로퍼티 네임스페이스를 합의합니다.  
  
왜 그런가요?  
물리 설정팀과 센서팀이 같은 프림에 값을 적어야 할 때도 원칙은 같습니다. 팀마다 서브레이어를 하나씩 두고, 프로퍼티 이름 앞에 physics:..., sensor:... 같은 네임스페이스를 붙여 미리 합의합니다. 사본을 따로 만들거나 한 파일을 함께 고치는 것은 해결책이 아닙니다.  
  
기억 팁: 팀 = 레이어, 프로퍼티 = 네임스페이스.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 4단계 '같은 프림을 두 팀이 함께 쓸 때'

</details>

### 31. QM-06-031 · D3 3.1 · Intermediate · 적용 · doc-verified

A new robot-cell project is about to start. Before anyone draws a layer diagram, what should the team settle first?

> 새 로봇 셀 프로젝트가 곧 시작됩니다. 누구든 레이어 구성도를 그리기 전에 팀이 먼저 정해야 할 것은 무엇입니까?

- **A.** Whether every layer will be stored as .usda or .usdc / 모든 레이어를 .usda와 .usdc 중 무엇으로 저장할지
  - [오답 · 함정: 포맷이 구조를 정한다] 인코딩은 나중에 바꿀 수 있고 책임 구분과도 관계없습니다.
- **B.** Which renderer the final customer review will use / 최종 고객 리뷰에 쓸 렌더러
  - [오답 · 함정: 시각화부터 정한다] 렌더러는 리뷰 조건입니다. 레이어 구조의 출발점은 팀별 책임입니다.
- **C.** How many sublayers the final shot is allowed to have / 최종 샷에 허용할 서브레이어 개수
  - [오답 · 함정: 개수부터 정한다] 레이어 개수는 책임 정의의 결과입니다. 숫자부터 정하면 책임과 맞지 않는 구조가 됩니다.
- **D.** Which team authors which prim paths and properties / 어느 팀이 어떤 프림 경로와 프로퍼티를 작성하는지 ✅
  - [정답] 레이어는 책임을 나누는 도구입니다. 누가 무엇을 쓰고 무엇을 넘기는지 정해야 레이어를 나눌 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 레이어보다 먼저 팀별 책임(경로·프로퍼티·입출력)을 정합니다.  
  
왜 그런가요?  
워크스트림은 한 팀이 책임지는 작업 흐름입니다. 어떤 팀이 어떤 프림 경로와 프로퍼티를 작성하는지, 무엇을 입력으로 받고 무엇을 퍼블리시하는지 답이 있어야 레이어를 나눌 수 있습니다.  
  
기억 팁: 책임 먼저, 레이어는 그다음.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 1단계 '워크스트림이란', 2단계 '책임 정의'

</details>

### 32. QM-06-032 · D3 3.2 · Beginner · 기억 · doc-verified

In a workflow diagram for a robot-cell pipeline, what should be written on the arrows?

> 로봇 셀 파이프라인의 워크플로 다이어그램에서 화살표에는 무엇을 적어야 합니까?

- **A.** What moves: geometry, joints, units and so on / 형상·조인트·단위 등 이동하는 것 ✅
  - [정답] 화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다.
- **B.** The composition arc that links the two files / 두 파일을 잇는 컴포지션 아크 종류
  - [오답 · 함정: 흐름 = 컴포지션] 데이터 흐름과 컴포지션 관계는 다른 관계라 따로 그리는 것이 좋습니다.
- **C.** The name of the person who drew the diagram / 다이어그램을 그린 사람의 이름
  - [오답 · 함정: 작성자 표시] 소유자는 퍼블리시 경계에 표시합니다. 화살표 라벨에는 이동하는 내용을 적습니다.
- **D.** The file size of the artifact at that step / 그 단계 산출물의 파일 크기
  - [오답 · 함정: 크기가 중요한 정보] 파일 크기로는 무엇이 살아남는지 알 수 없습니다. 이동하는 데이터 종류가 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 화살표 라벨에는 이동하는 데이터 종류를 적습니다.  
  
왜 그런가요?  
워크플로 다이어그램은 생산자, 산출물, 소비자, 검사, 화살표 라벨, 퍼블리시 경계와 소유자로 이루어집니다. 화살표 라벨에 형상·재질·조인트·단위처럼 무엇이 이동하는지 적어야 어디서 데이터가 빠지는지 알 수 있습니다.  
  
기억 팁: 화살표 = 무엇이 가는가.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### 33. QM-06-033 · D3 3.2 · Intermediate · 적용 · doc-verified

A customer received a USDZ with missing textures. The workflow diagram shows a packaging step with no owner and no check. What is the best fix to the workflow?

> 고객이 텍스처가 빠진 USDZ를 받았습니다. 워크플로 다이어그램에는 패키징 단계에 소유자도 검사도 없습니다. 워크플로를 고치는 가장 좋은 방법은 무엇입니까?

- **A.** Ask the customer to report missing files earlier / 고객에게 빠진 파일을 더 빨리 알려 달라고 요청한다
  - [오답 · 함정: 소비자가 검사한다] 문제를 고객에게 넘기는 것은 워크플로 개선이 아닙니다. 검사는 납품 전에 있어야 합니다.
- **B.** Convert all textures into the USD layers as attributes / 모든 텍스처를 USD 레이어 안에 어트리뷰트로 넣는다
  - [오답 · 함정: 데이터를 옮기면 해결] 텍스처는 에셋 의존성 파일입니다. 소유자와 검사가 없는 구조는 그대로 남습니다.
- **C.** Give packaging an owner and add a dependency check there / 패키징 단계에 소유자를 정하고 의존성 검사를 둔다 ✅
  - [정답] 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다. 패키징에 소유자를 정하고 의존성 검사를 둡니다.
- **D.** Remove the packaging step and send loose files / 패키징 단계를 없애고 파일을 낱개로 보낸다
  - [오답 · 함정: 단계를 없애면 오류도 없다] 낱개로 보내면 빠지는 파일이 더 생기기 쉽습니다. 원인은 소유자와 검사 부재입니다.

<details><summary>종합 해설</summary>

정답: C. 소유자와 검사가 없는 단계에 소유자와 의존성 검사를 둡니다.  
  
왜 그런가요?  
퍼블리시 경계마다 누가 산출물을 확정하고 책임지는지 표시해야 합니다. 고객이 받은 USDZ에 텍스처가 빠졌다면 패키징 단계에 소유자를 정하고 그곳에 의존성 검사를 둡니다.  
  
기억 팁: 문제 난 단계 = 소유자 + 검사.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### 34. QM-06-034 · D3 3.3 · Beginner · 적용 · doc-verified

A CAD part is named 'Base Plate-01'. Which prim name follows the naming rules?

> CAD 부품 이름이 'Base Plate-01'입니다. 프림 이름 규칙을 따르는 이름은 무엇입니까?

- **A.** 01_Base_Plate
  - [오답 · 함정: 밑줄만 맞추면 된다] 공백은 없앴지만 프림 이름은 숫자로 시작할 수 없습니다.
- **B.** Base Plate-01
  - [오답 · 함정: CAD 이름 그대로] 공백과 하이픈은 프림 이름에 쓸 수 없습니다.
- **C.** Base_Plate_01 ✅
  - [정답] 영문자, 숫자, 밑줄만 쓰고 숫자로 시작하지 않으므로 규칙에 맞습니다. 공백과 하이픈을 밑줄로 바꾼 형태입니다.
- **D.** Base-Plate-01
  - [오답 · 함정: 공백만 없애면 된다] 공백을 하이픈으로 바꿨지만 하이픈도 프림 이름에 쓸 수 없습니다.

<details><summary>종합 해설</summary>

정답: C. 공백·하이픈을 밑줄로 바꾸고 숫자로 시작하지 않게 합니다.  
  
왜 그런가요?  
프림 이름은 영문자, 숫자, 밑줄을 사용하고(공백·하이픈 불가) 숫자로 시작하지 않는 것이 규칙입니다. 그래서 CAD 이름 'Arm-Link 2'는 Arm_Link_2처럼 바꿔야 합니다.  
  
기억 팁: 글자·숫자·밑줄, 숫자로 시작 금지.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 4단계 '프림 이름 규칙'

</details>

### 35. QM-06-035 · D3 3.3 · Intermediate · 분석 · doc-verified

The asset team renames the file robot.usd to robot_arm.usd but keeps every prim path inside unchanged. What is most likely to break?

> 에셋 팀이 파일 robot.usd를 robot_arm.usd로 바꾸고, 안의 프림 경로는 모두 그대로 두었습니다. 가장 먼저 깨질 것은 무엇입니까?

- **A.** References and sublayers whose asset path names robot.usd / 에셋 경로로 robot.usd를 적은 레퍼런스와 서브레이어 ✅
  - [정답] 파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스·서브레이어의 에셋 경로가 깨집니다.
- **B.** Overrides that target prims by their paths inside the asset / 에셋 안 프림 경로를 대상으로 한 오버라이드
  - [오답 · 함정: 파일 이름 = 프림 경로] 프림 경로는 그대로이므로 경로 기반 오버라이드는 영향을 받지 않습니다.
- **C.** Relationship targets that point inside the robot / 로봇 내부를 가리키는 릴레이션십 타깃
  - [오답 · 함정: 모든 연결이 깨진다] 릴레이션십 타깃은 프림 경로를 가리키므로 파일 이름 변경과는 무관합니다.
- **D.** Nothing, because USD finds renamed files automatically / USD가 바뀐 파일 이름을 자동으로 찾으므로 아무것도 없다
  - [오답 · 함정: 자동으로 찾아 준다] USD는 바뀐 파일 이름을 추측하지 않습니다. 적힌 경로가 해석되지 않으면 그대로 실패합니다.

<details><summary>종합 해설</summary>

정답: A. 파일 이름 변경은 에셋 경로를, 프림 경로 변경은 오버라이드와 타깃을 깨뜨립니다.  
  
왜 그런가요?  
파일 이름 변경과 프림 경로 변경은 다른 영향을 줍니다. 파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스/서브레이어의 에셋 경로가 깨지고, 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다.  
  
기억 팁: 파일 이름 → 에셋 경로, 프림 이름 → 오버라이드.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 3단계 '파일 이름 변경 vs 프림 경로 변경'

</details>

### 36. QM-06-036 · D3 3.4 · Intermediate · 적용 · doc-verified

A quarterly audit must reopen exactly the scene the customer signed off. What should the team record at sign-off?

> 분기 감사에서 고객이 승인한 장면을 그대로 다시 열어야 합니다. 승인 시점에 팀은 무엇을 기록해야 합니까?

- **A.** The shot file name with _approved added to it / _approved를 붙인 샷 파일 이름
  - [오답 · 함정: 이름이 승인 기록] 파일 이름의 _approved는 누가 언제 어떤 버전을 승인했는지 알려 주지 않습니다.
- **B.** Exact versions of all assets and dependencies / 모든 에셋·의존성의 정확한 버전 ✅
  - [정답] 재현하려면 결과물을 만든 모든 에셋과 의존성의 정확한 버전 목록(매니페스트)이 필요합니다.
- **C.** A screenshot of the stage as the customer saw it / 고객이 본 스테이지의 스크린샷
  - [오답 · 함정: 이미지 = 재현] 이미지로는 장면을 다시 열 수 없습니다. 어떤 파일 버전이 쓰였는지가 필요합니다.
- **D.** The layer stack order of the shot file only / 샷 파일의 레이어 스택 순서만
  - [오답 · 함정: 구조만 있으면 된다] 레이어 스택 구조를 저장해도 각 파일의 버전을 모르면 재현할 수 없습니다.

<details><summary>종합 해설</summary>

정답: B. 재현에는 모든 에셋·의존성의 정확한 버전 목록이 필요합니다.  
  
왜 그런가요?  
레이어 스택 구조만 저장해도 각 파일이 어떤 버전이었는지 모르면 재현이 불가능합니다. 리뷰나 납품 시점에는 텍스처를 포함한 모든 에셋과 의존성의 정확한 버전 목록(매니페스트)을 기록해야 합니다.  
  
기억 팁: 재현 = 구조 + 정확한 버전 목록.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다'

</details>

### 37. QM-06-037 · D3 3.4 · Advanced · 분석 · 심화 · code-verified

cell.usda references ./arm.usda, which has an asset attribute pointing to ./tex/arm.png. The PNG file does not exist. What does this code print?

> cell.usda는 ./arm.usda를 레퍼런스하고, arm.usda에는 ./tex/arm.png를 가리키는 asset 어트리뷰트가 있습니다. PNG 파일은 존재하지 않습니다. 다음 코드는 무엇을 출력합니까?

```python
import os, tempfile
from pxr import UsdUtils
d = tempfile.mkdtemp()
with open(os.path.join(d, "arm.usda"), "w") as f:
    f.write('#usda 1.0\n(defaultPrim = "Arm")\ndef "Arm"\n{\n    asset sss:tex = @./tex/arm.png@\n}\n')
with open(os.path.join(d, "cell.usda"), "w") as f:
    f.write('#usda 1.0\ndef "Cell" (\n    references = @./arm.usda@\n)\n{\n}\n')
layers, assets, unresolved = UsdUtils.ComputeAllDependencies(os.path.join(d, "cell.usda"))
print(len(layers), len(assets), len(unresolved))
```

- **A.** 1 1 0
  - [오답 · 함정: 루트 파일만 센다] 레퍼런스로 연결한 arm.usda도 레이어 의존성으로 모입니다. 없는 PNG는 에셋 목록이 아니라 해석 실패 목록에 들어갑니다.
- **B.** 2 1 0
  - [오답 · 함정: 없는 파일도 에셋으로 센다] 찾지 못한 경로는 에셋 목록이 아니라 세 번째 목록(해석 실패)에 들어갑니다.
- **C.** 1 0 1
  - [오답 · 함정: 레퍼런스는 따라가지 않는다] ComputeAllDependencies는 레퍼런스로 연결한 레이어까지 모읍니다.
- **D.** 2 0 1 ✅
  - [정답] 레이어는 cell.usda와 arm.usda 두 개, 찾은 에셋은 0개, 찾지 못한 경로는 arm.png 하나입니다.

<details><summary>종합 해설</summary>

정답: D. 레이어 2개, 찾은 에셋 0개, 해석 실패 1개입니다.  
  
왜 그런가요?  
UsdUtils.ComputeAllDependencies(파일 경로)는 그 파일이 서브레이어·레퍼런스·페이로드로 연결한 레이어, 텍스처 같은 에셋, 그리고 찾지 못한 경로를 한 번에 돌려줍니다. 버전 매니페스트를 손으로 만들면 빠지는 파일이 생기므로 이렇게 자동으로 모읍니다.  
  
기억 팁: 레이어 / 에셋 / 못 찾은 경로, 세 목록.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 4단계 '의존성 목록을 자동으로 모으기'

</details>

### 38. QM-06-038 · D3 3.5 · Beginner · 이해 · doc-verified

A USDA file contains custom double sss:maxReachM = 1.2 on a robot prim. What does the word custom tell you?

> USDA 파일의 로봇 프림에 custom double sss:maxReachM = 1.2가 있습니다. custom이라는 단어는 무엇을 알려 줍니까?

- **A.** The value is locked and cannot be overridden / 값이 잠겨 있어 덮어쓸 수 없다
  - [오답 · 함정: custom = 잠금] custom은 잠금 표시가 아닙니다. 다른 프로퍼티처럼 더 강한 오피니언으로 덮어쓸 수 있습니다.
- **B.** The property is not defined by the prim's schema / 프림의 스키마에 없는 프로퍼티다 ✅
  - [정답] custom 키워드는 그 프로퍼티가 프림의 스키마에 정의되지 않은 것이라는 표시입니다.
- **C.** Every tool will validate its type and fallback / 모든 툴이 타입과 폴백 값을 자동으로 검증한다
  - [오답 · 함정: custom이어도 규칙이 강제된다] 커스텀 프로퍼티는 타입·기본값·검증 규칙이 강제되지 않습니다.
- **D.** The property was added by a registered plugin / 등록된 플러그인이 추가한 프로퍼티다
  - [오답 · 함정: custom = 플러그인] 플러그인 스키마가 정의한 프로퍼티라면 오히려 custom이 붙지 않습니다.

<details><summary>종합 해설</summary>

정답: B. custom은 스키마에 정의되지 않은 프로퍼티라는 표시입니다.  
  
왜 그런가요?  
특정 툴에서만 쓰는 데이터는 sss:maxPayloadKg처럼 네임스페이스를 붙인 커스텀 프로퍼티로 충분할 수 있습니다. 빠르고 가볍지만 타입·기본값·검증 규칙이 강제되지 않습니다. USDA의 custom 키워드는 그 프로퍼티가 스키마 밖에서 추가되었다는 뜻입니다.  
  
기억 팁: custom = 스키마 밖에서 추가.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다'

</details>

### 39. QM-06-039 · D3 3.5 · Intermediate · 분석 · doc-verified

A simulator, a validation tool and a review tool must all read a 'load rating' with the same name, type and fallback value. Which approach fits, and what comes with it?

> 시뮬레이터, 검증 툴, 리뷰 툴이 모두 '가반하중 등급'을 같은 이름·타입·폴백 값으로 읽어야 합니다. 어떤 방법이 맞고, 무엇이 함께 따라옵니까?

- **A.** A custom schema, with upkeep for releases and docs / 커스텀 스키마. 배포·버전·문서 유지 책임이 따른다 ✅
  - [정답] 여러 소비자가 같은 의미로 읽어야 하면 이름·타입·폴백이 정의되는 커스텀 스키마를 고려합니다. 대신 유지보수 책임이 생깁니다.
- **B.** A namespaced custom property; nothing else is needed / 네임스페이스를 붙인 커스텀 프로퍼티. 다른 것은 필요 없다
  - [오답 · 함정: 커스텀 프로퍼티면 충분] 커스텀 프로퍼티는 타입과 폴백이 강제되지 않아 여러 소비자의 같은 해석을 보장하지 못합니다.
- **C.** A customData note on each robot, read by all three tools / 세 툴이 읽도록 로봇마다 customData 메모를 적는다
  - [오답 · 함정: 메모로 합의한다] customData는 계산에 쓰지 않는 주석이며 타입과 폴백을 정의하지 않습니다.
- **D.** A variant set holding each possible rating / 가능한 등급마다 배리언트를 둔 배리언트 세트
  - [오답 · 함정: 값 목록 = 배리언트] 배리언트는 구성 대안을 고르는 기능입니다. 데이터의 의미와 타입을 정의하지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 여러 소비자가 같은 의미로 읽어야 하면 커스텀 스키마를 고려하고, 유지보수 책임을 집니다.  
  
왜 그런가요?  
커스텀 스키마는 프로퍼티 이름·타입·폴백 값을 정의하고, API 스키마 형태로 기존 프림에 적용할 수도 있습니다. 스키마를 만들면 배포·버전 관리·문서화 책임이 생기고, 각 소비자는 스키마 플러그인을 설치하고 해석 로직을 구현해야 합니다.  
  
기억 팁: 공통 의미 = 스키마, 그리고 책임.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로', 4단계 '스키마에는 책임이 따른다'

</details>

### 40. QM-06-040 · D3 3.6 · Intermediate · 이해 · doc-verified

An asset team's handoff note only says "robot v1.4 delivered". The simulation team needs to rely on it. What should a good handoff state?

> 에셋 팀의 핸드오프 메모에는 "robot v1.4 전달 완료"라고만 적혀 있습니다. 시뮬레이션 팀이 이를 믿고 써야 합니다. 좋은 핸드오프에는 무엇이 적혀야 합니까?

- **A.** Only the date and the person who sent the files / 날짜와 파일을 보낸 담당자 이름만
  - [오답 · 함정: 누가 보냈는지면 충분] 보낸 사람과 날짜로는 내용과 품질을 알 수 없습니다.
- **B.** The full source code of the exporter that was used / 사용한 내보내기 툴의 전체 소스 코드
  - [오답 · 함정: 많이 줄수록 좋다] 핸드오프에 필요한 것은 결과물에 대한 약속과 검사 결과입니다.
- **C.** The contents, the guarantees and the checks passed / 넘기는 내용, 보장하는 것, 통과한 검사 ✅
  - [정답] 좋은 핸드오프에는 무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지가 명시되어야 합니다.
- **D.** A promise that the next version will not change names / 다음 버전에서는 이름을 바꾸지 않겠다는 약속
  - [오답 · 함정: 변경 금지가 해결책] 이름 변경을 영원히 금지하는 것은 좋은 방법이 아닙니다. 변경을 공지하고 검사를 다시 하는 것이 원칙입니다.

<details><summary>종합 해설</summary>

정답: C. 핸드오프에는 내용, 보장, 통과한 검사를 적습니다.  
  
왜 그런가요?  
핸드오프는 한 팀의 결과물이 다음 팀으로 넘어가는 순간이며 문제가 가장 많이 생기는 곳입니다. 무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지가 적혀 있어야 받는 쪽이 믿고 쓸 수 있습니다.  
  
기억 팁: 무엇을 · 무엇을 보장 · 어떤 검사.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 1단계 '핸드오프란'

</details>

### 41. QM-06-041 · D3 3.7 · Intermediate · 적용 · doc-verified

Which item in an asset guideline is a numeric limit that an automated check can verify directly?

> 에셋 가이드라인 항목 중, 자동 검사가 바로 확인할 수 있는 수치 한계는 무엇입니까?

- **A.** The intent behind the asset's color choices / 에셋 색상 선택의 의도
  - [오답 · 함정: 모든 항목은 자동 검사 가능] 의도는 사람이 판단할 내용입니다. 수치 한계가 아닙니다.
- **B.** Which team will review the asset next quarter / 다음 분기에 에셋을 리뷰할 팀
  - [오답 · 함정: 일정도 계약 항목] 리뷰 일정은 절차 정보입니다. 에셋 데이터를 검사할 수 있는 항목이 아닙니다.
- **C.** The supplier's reason for choosing Y-up / 협력사가 Y-up 축을 선택한 이유
  - [오답 · 함정: 축 정보 = 검사 대상] 검사할 수 있는 것은 upAxis 값 자체입니다. 고른 이유는 검사 대상이 아닙니다.
- **D.** A tolerance such as polygon count or size range / 폴리곤 수·크기 범위 허용 오차 ✅
  - [정답] 허용 오차는 폴리곤 수, 크기 범위처럼 에셋이 지켜야 할 수치 한계라서 자동 검사로 확인할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 허용 오차(폴리곤 수, 크기 범위)는 수치라서 자동 검사로 확인합니다.  
  
왜 그런가요?  
가이드라인에는 단위·축, 공개 구조, 스키마, 의존성, 배리언트, 릴리스 식별, 허용 오차를 적습니다. 그중 허용 오차는 수치 한계라서 자동 검사로 바로 확인할 수 있습니다. 계약은 검증되어야 의미가 있습니다.  
  
기억 팁: 숫자로 적으면 검사할 수 있다.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 3단계 '계약 항목 3: 릴리스 식별과 허용 오차'

</details>

### 42. QM-06-042 · D3 3.8 · Advanced · 분석 · doc-verified

A plant stage takes nine minutes to open. Profiling shows most time goes to loading 600 different high-detail machine meshes, each used once. Which change targets this?

> 공장 스테이지를 여는 데 9분이 걸립니다. 측정해 보니 대부분의 시간이 서로 다른 고해상도 기계 메시 600개를 읽는 데 쓰이며, 각 메시는 한 번씩만 쓰입니다. 이 병목을 겨냥한 변경은 무엇입니까?

- **A.** Payloads for the meshes, opened with LoadNone / 메시를 페이로드 뒤에 두고 LoadNone으로 연다 ✅
  - [정답] 열기가 느리고 메모리가 부족하면 페이로드와 로드 정책(LoadNone 후 필요한 부분만 로드)이 맞습니다.
- **B.** Mark all 600 machines instanceable to share them / 기계 600대를 모두 instanceable로 표시해 공유한다
  - [오답 · 함정: 인스턴싱 = 만능 속도 향상] 인스턴싱은 같은 물체가 반복될 때 효과가 있습니다. 서로 다른 메시 600개는 공유할 것이 없습니다.
- **C.** Add a stronger sublayer that overrides each mesh / 각 메시를 덮어쓰는 더 강한 서브레이어를 추가한다
  - [오답 · 함정: 레이어를 더하면 빨라진다] 레이어를 더하면 읽을 데이터가 오히려 늘어납니다.
- **D.** Speed up the approval process for mesh changes / 메시 변경 승인 절차를 빠르게 한다
  - [오답 · 함정: 모든 지연은 프로세스 문제] 측정된 병목은 로딩 시간입니다. 사람·절차 병목이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 측정된 병목이 '열기·메모리'이면 페이로드와 로드 정책입니다.  
  
왜 그런가요?  
먼저 측정해 병목을 확인하고 그에 맞는 기능을 고릅니다. 열기가 느리고 메모리가 부족하면 페이로드 + LoadNone 후 필요한 부분만 로드, 같은 물체 수천 개면 인스턴싱, 덮어쓰기와 승인 지연이면 사람과 절차입니다. 변경 후에는 대표 씬에서 다시 측정합니다.  
  
기억 팁: 느린 열기 = 페이로드, 반복 = 인스턴싱.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드', 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### 43. QM-06-043 · D4 4.1 · Beginner · 이해 · doc-verified

Which statement is an outcome rather than an activity metric for an OpenUSD pilot?

> 다음 중 OpenUSD 파일럿의 활동 지표가 아니라 결과(outcome)에 해당하는 것은 무엇입니까?

- **A.** 1,000 CAD files were converted to USD this quarter / 이번 분기에 CAD 파일 1,000개를 USD로 변환했다
  - [오답 · 함정: 많이 했으면 결과] 변환한 파일 수는 활동 지표입니다. 문제가 줄었다는 증거가 아닙니다.
- **B.** Thirty engineers completed USD training / 엔지니어 30명이 USD 교육을 마쳤다
  - [오답 · 함정: 교육 = 성과] 교육 이수 인원은 활동 지표입니다. 무엇이 좋아졌는지는 말하지 않습니다.
- **C.** Layout-to-simulation handoff dropped from 3 days to 1 / 레이아웃→시뮬레이션 핸드오프가 3일에서 1일로 줄었다 ✅
  - [정답] 이해관계자가 관찰할 수 있는 결과입니다. 기준값과 측정값이 함께 있습니다.
- **D.** USD is now supported in four of our tools / 이제 우리 툴 네 개가 USD를 지원한다
  - [오답 · 함정: 지원 = 효과] 툴 지원은 전제 조건일 뿐입니다. 결과는 그 덕분에 무엇이 달라졌는지입니다.

<details><summary>종합 해설</summary>

정답: C. 결과는 이해관계자가 관찰할 수 있는 변화(핸드오프 시간 등)입니다.  
  
왜 그런가요?  
도입 효과는 기능 목록이 아니라 누구에게 어떤 관찰 가능한 결과가 생기는지로 말합니다. 'USD 파일 1,000개 변환', '직원 30명 교육 완료' 같은 활동 지표는 결과가 아닙니다.  
  
기억 팁: 얼마나 했나(활동) vs 무엇이 좋아졌나(결과).  
  
다시 볼 곳: 레슨 「이해관계자 가치」 1단계 '기능이 아니라 결과로', 5단계 '효과는 검증할 가설'

</details>

### 44. QM-06-044 · D4 4.1 · Intermediate · 적용 · doc-verified

A proposal claims, "OpenUSD will cut rework by 60%." Which revision makes the claim credible to a plant manager?

> 제안서에 "OpenUSD가 재작업을 60% 줄일 것이다"라고 적혀 있습니다. 공장 관리자가 믿을 수 있게 하려면 어떻게 고쳐야 합니까?

- **A.** Add more OpenUSD features to the list to support the claim / 주장을 뒷받침하도록 OpenUSD 기능 목록을 더 늘린다
  - [오답 · 함정: 기능이 많을수록 설득력] 기능 목록은 결과를 증명하지 않습니다.
- **B.** State a measured target, the pilot scope and the assumptions / 측정 목표, 파일럿 범위, 가정을 함께 적는다 ✅
  - [정답] 측정 가능한 목표, 범위, 가정을 갖춘 검증할 가설로 바꾸면 신뢰할 수 있는 제안이 됩니다.
- **C.** Quote vendors who say similar results are guaranteed / 비슷한 결과가 보장된다는 벤더의 말을 인용한다
  - [오답 · 함정: 남의 말이 증거] 다른 회사의 주장은 우리 환경의 결과를 보장하지 않습니다.
- **D.** Remove the number and say rework will 'drop a lot' / 숫자를 빼고 재작업이 '크게 줄어든다'고 쓴다
  - [오답 · 함정: 숫자가 위험하다] 숫자를 빼면 검증할 수 없게 될 뿐입니다. 숫자에 범위와 가정을 붙여야 합니다.

<details><summary>종합 해설</summary>

정답: B. 효과는 측정 목표·범위·가정을 갖춘 검증할 가설로 씁니다.  
  
왜 그런가요?  
도입 효과는 증명된 사실이 아니라 검증할 가설입니다. ① 측정 가능한 목표(스프린트당 재작업 14건 → 5건), ② 범위(한 개 파일럿 라인), ③ 가정(우리 시뮬레이션 도구가 팀별 레이어를 읽을 수 있다)을 함께 적고, 가정이 틀리면 목표도 달라질 수 있음을 숨기지 않습니다.  
  
기억 팁: 목표 + 범위 + 가정.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 6단계 '좋은 효과 문장의 세 요소'

</details>

### 45. QM-06-045 · D4 4.2 · Beginner · 기억 · doc-verified

Which part of Hydra tracks what has changed and manages the list of things to draw?

> Hydra에서 무엇이 바뀌었는지 추적하고 그릴 대상 목록을 관리하는 부분은 무엇입니까?

- **A.** The scene delegate / 씬 델리게이트
  - [오답 · 함정: 데이터 공급 = 변경 관리] 씬 델리게이트는 장면 정보를 Hydra가 이해하는 형태로 넘겨줍니다.
- **B.** The render delegate / 렌더 델리게이트
  - [오답 · 함정: 그리는 곳이 관리도 한다] 렌더 델리게이트는 정보를 받아 실제 이미지를 만드는 렌더러 연결부입니다.
- **C.** The asset resolver / 에셋 해석기
  - [오답 · 함정: Hydra 밖의 구성 요소] 에셋 해석기는 에셋 경로를 실제 위치로 바꾸는 OpenUSD 구성 요소입니다. Hydra의 세 부분이 아닙니다.
- **D.** The render index / 렌더 인덱스 ✅
  - [정답] 렌더 인덱스는 무엇이 바뀌었는지 추적하고 그릴 대상을 관리하는 목록입니다. 비유하면 인쇄 대기열입니다.

<details><summary>종합 해설</summary>

정답: D. 변경 추적과 그릴 대상 관리는 렌더 인덱스가 합니다.  
  
왜 그런가요?  
Hydra는 씬 델리게이트(데이터 공급) → 렌더 인덱스(변경 관리) → 렌더 델리게이트(실제 그리기)의 세 부분으로 나뉩니다. USD 스테이지는 UsdImaging이 씬 델리게이트 역할을 합니다.  
  
기억 팁: 씬 → 인덱스 → 렌더.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### 46. QM-06-046 · D4 4.2 · Intermediate · 이해 · doc-verified

A reviewer switches the viewport from Storm to a path-tracing render delegate. What happens to the USD layers of the scene?

> 리뷰어가 뷰포트를 Storm에서 패스 트레이싱 렌더 델리게이트로 바꿉니다. 장면의 USD 레이어에는 무슨 일이 일어납니까?

- **A.** Nothing; render delegates only read the data / 없다. 렌더 델리게이트는 읽기만 한다 ✅
  - [정답] 렌더 델리게이트는 레이어에 오피니언을 쓰지 않습니다. 렌더러 교체는 USD 데이터 변경이 아닙니다.
- **B.** The new renderer rewrites materials into its own format / 새 렌더러가 재질을 자기 형식으로 다시 써 넣는다
  - [오답 · 함정: 렌더러가 데이터를 고친다] 데이터 흐름은 한 방향입니다. 렌더 델리게이트에서 스테이지로 다시 써 넣지 않습니다.
- **C.** A renderer opinion is added to the session layer / 세션 레이어에 렌더러 오피니언이 추가된다
  - [오답 · 함정: 렌더러 선택 = 오피니언] 렌더러 선택은 앱의 설정입니다. 레이어에 오피니언으로 기록되지 않습니다.
- **D.** The root layer must be re-saved for the new renderer / 새 렌더러를 쓰려면 루트 레이어를 다시 저장해야 한다
  - [오답 · 함정: 렌더러마다 파일이 다르다] 같은 데이터를 여러 렌더러가 받을 수 있게 하는 것이 Hydra의 목적입니다.

<details><summary>종합 해설</summary>

정답: A. 렌더러를 바꿔도 USD 레이어는 바뀌지 않습니다.  
  
왜 그런가요?  
Hydra의 데이터 흐름은 스테이지 → 씬 델리게이트 → 렌더 인덱스 → 렌더 델리게이트 → 이미지의 한 방향입니다. 렌더 델리게이트는 레이어에 오피니언을 쓰지 않으므로 렌더러 교체는 USD 데이터 변경이 아닙니다.  
  
기억 팁: 렌더러는 읽기만 한다.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 3단계 '데이터가 흐르는 방향', 5단계 '시험 포인트 세 가지'

</details>

### 47. QM-06-047 · D4 4.2 · Advanced · 분석 · doc-verified

Which statement about Hydra and Storm is correct?

> Hydra와 Storm에 대한 설명으로 맞는 것은 무엇입니까?

- **A.** Storm is the scene delegate that reads USD stages / Storm은 USD 스테이지를 읽는 씬 델리게이트다
  - [오답 · 함정: Storm = 데이터 공급] USD 스테이지의 씬 델리게이트 역할은 UsdImaging이 합니다.
- **B.** Hydra is the framework; Storm is a render delegate / Hydra는 프레임워크, Storm은 렌더 델리게이트 하나 ✅
  - [정답] Hydra는 구조(프레임워크)이고, Storm은 OpenUSD에 포함된 실시간 렌더 델리게이트로 usdview가 사용합니다.
- **C.** Hydra and Storm are two names for the same renderer / Hydra와 Storm은 같은 렌더러를 부르는 두 이름이다
  - [오답 · 함정: 같은 것] 둘은 다릅니다. 시험에서 자주 확인하는 포인트입니다.
- **D.** Hydra is a renderer that NVIDIA ships separately / Hydra는 NVIDIA가 따로 배포하는 렌더러다
  - [오답 · 함정: Hydra = 특정 회사 렌더러] Hydra는 OpenUSD에 들어 있는 렌더링 프레임워크입니다. 렌더러 자체가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. Hydra는 프레임워크, Storm은 그 위에서 동작하는 렌더 델리게이트 하나입니다.  
  
왜 그런가요?  
OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고 usdview가 이를 사용합니다. HdEmbree, HdTiny 같은 예제도 들어 있습니다. 여러 렌더러가 자체 Hydra 렌더 델리게이트를 제공하므로 델리게이트만 바꿔 같은 장면을 볼 수 있습니다.  
  
기억 팁: Hydra = 구조, Storm = 렌더러 하나.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트', 5단계 '시험 포인트 세 가지'

</details>

### 48. QM-06-048 · D4 4.3 · Beginner · 적용 · doc-verified

Two reviewers open the same file with the same renderer. In one view the robot arm is raised, in the other it is lowered. What most likely differs?

> 두 리뷰어가 같은 파일을 같은 렌더러로 엽니다. 한쪽에서는 로봇팔이 올라가 있고 다른 쪽에서는 내려가 있습니다. 무엇이 다를 가능성이 가장 높습니까?

- **A.** The color management settings / 컬러 매니지먼트 설정
  - [오답 · 함정: 모든 차이는 색 설정] 색 관리는 색감을 바꿀 뿐, 팔의 자세를 바꾸지 않습니다.
- **B.** The render sample count / 렌더 샘플 수
  - [오답 · 함정: 품질 설정이 자세를 바꾼다] 샘플 수는 노이즈와 품질에 영향을 줍니다. 자세와는 관계없습니다.
- **C.** The file format of the robot layer / 로봇 레이어의 파일 포맷
  - [오답 · 함정: 포맷이 결과를 바꾼다] 같은 파일을 열었고, 인코딩은 내용을 바꾸지 않습니다.
- **D.** The time code each viewer is showing / 각 뷰어의 타임코드 ✅
  - [정답] 씬 상태 중 타임코드가 다르면 애니메이션된 팔이 한쪽은 올라가 있고 한쪽은 내려가 있습니다.

<details><summary>종합 해설</summary>

정답: D. 씬 상태(타임코드)가 다르면 같은 파일도 다른 자세로 보입니다.  
  
왜 그런가요?  
이미지를 비교하려면 렌더러와 설정뿐 아니라 씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다. 두 리뷰어가 서로 다른 타임코드를 보고 있으면 로봇팔 자세가 다릅니다.  
  
기억 팁: 자세가 다르면 시간부터.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### 49. QM-06-049 · D4 4.3 · Intermediate · 분석 · doc-verified

Two sites use the same renderer version, settings, camera and lights, yet the brushed-steel parts show a different hue on each site's display. Which item should they compare next?

> 두 사이트가 같은 렌더러 버전, 설정, 카메라, 조명을 쓰는데도 각 사이트 화면에서 브러시드 스틸 부품의 색조가 다릅니다. 다음으로 무엇을 비교해야 합니까?

- **A.** The prim names chosen for the brushed-steel parts / 스틸 부품에 쓴 프림 이름
  - [오답 · 함정: 이름이 색을 정한다] 프림 이름은 경로를 정할 뿐 색에 영향을 주지 않습니다.
- **B.** The number of sublayers in each site's shot / 각 사이트 샷의 서브레이어 개수
  - [오답 · 함정: 레이어 수 = 색 차이] 레이어 개수 자체는 색과 관계없습니다. 같은 값이 합성되면 같은 데이터입니다.
- **C.** Color management: color space and display transform / 컬러 매니지먼트: 색 공간과 디스플레이 변환 ✅
  - [정답] 렌더러·설정·카메라·조명이 같아도 색 공간과 디스플레이 변환이 다르면 화면의 색조가 달라집니다.
- **D.** Which site saved the file most recently / 어느 사이트가 파일을 가장 최근에 저장했는지
  - [오답 · 함정: 최근 저장이 이긴다] 저장 시각은 강도와도 색과도 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 같은 조건인데 색조만 다르면 컬러 매니지먼트를 맞춥니다.  
  
왜 그런가요?  
시각화 전략에서 맞춰야 할 항목은 렌더러와 설정, 컬러 매니지먼트(색 공간, 디스플레이 변환), 카메라와 조명, 씬 상태입니다. 나머지가 같다면 남은 후보는 색 관리입니다.  
  
기억 팁: 색조 차이 = 색 공간·디스플레이 변환.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명'

</details>

### 50. QM-06-050 · D4 4.4 · Intermediate · 적용 · doc-verified

Your downstream teams keep switching variant selections after delivery. Which test matters most before adopting a new export tool?

> 하위 팀들은 납품 뒤에도 배리언트 선택을 계속 바꿉니다. 새 내보내기 툴을 도입하기 전에 가장 중요한 테스트는 무엇입니까?

- **A.** Whether its export keeps variant sets / 내보낼 때 배리언트 세트를 유지하는지 ✅
  - [정답] 점검 항목은 하위 파이프라인이 실제로 기대는 기능에서 고릅니다. 평탄화하면 선택된 배리언트만 남습니다.
- **B.** Whether it opens a sample file and shows it on screen / 샘플 파일을 열어 화면에 보여 주는지
  - [오답 · 함정: 열리면 호환] 한 번 열린 것은 관찰 하나일 뿐입니다. 우리가 필요한 기능을 확인하지 못합니다.
- **C.** Whether its vendor is listed as an AOUSD member / 벤더가 AOUSD 회원사로 등록되어 있는지
  - [오답 · 함정: 회원사 = 호환] 회원 여부는 특정 제품 버전의 기능 지원을 보장하지 않습니다.
- **D.** Whether its user interface is translated into Korean / 사용자 화면이 한국어로 번역되어 있는지
  - [오답 · 함정: 편의성 = 호환성] 화면 언어는 사용 편의일 뿐 데이터 호환성과 관계없습니다.

<details><summary>종합 해설</summary>

정답: A. 하위 팀이 배리언트를 바꾼다면, 툴이 배리언트 세트를 보존하는지가 핵심 테스트입니다.  
  
왜 그런가요?  
'USD 지원'은 데이터 방향, 컴포지션 보존, 지오메트리, 재질, 애니메이션, 물리, 커스텀 데이터, 버전별로 확인합니다. 평탄화해 버리는 툴은 팀별 레이어와 배리언트 작업 흐름에 넣기 어렵습니다. 점검 항목은 우리 하위 파이프라인이 실제로 기대는 기능에서 고릅니다.  
  
기억 팁: 우리가 쓰는 기능부터 테스트.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 2단계 '컴포지션 보존', 6단계 '열린다 ≠ 호환된다'

</details>

### 51. QM-06-051 · D4 4.4 · Advanced · 적용 · 심화 · code-verified

The shot has one sublayer, and /Cell/Gripper references an asset that has a variant set. What does this code print?

> 샷에는 서브레이어가 하나 있고, /Cell/Gripper는 배리언트 세트를 가진 에셋을 레퍼런스합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf, UsdUtils
asset = Sdf.Layer.CreateAnonymous("gripper.usda")
asset.ImportFromString('''#usda 1.0
(defaultPrim = "G")
def "G" (
    variantSets = "type"
    variants = {
        string type = "finger"
    }
)
{
    variantSet "type" = {
        "finger" {
            double grip = 40
        }
        "suction" {
            double grip = 25
        }
    }
}
''')
team = Sdf.Layer.CreateAnonymous("team.usda")
root = Sdf.Layer.CreateAnonymous("shot.usda")
root.subLayerPaths = [team.identifier]
stage = Usd.Stage.Open(root)
stage.DefinePrim("/Cell/Gripper").GetReferences().AddReference(asset.identifier)
flat = stage.Flatten()
fls = UsdUtils.FlattenLayerStack(stage)
print(flat.GetPrimAtPath("/Cell/Gripper").hasReferences, fls.GetPrimAtPath("/Cell/Gripper").hasReferences)
```

- **A.** True False
  - [오답 · 함정: 두 평탄화를 거꾸로] Flatten()은 레퍼런스를 풀어 없애고, FlattenLayerStack()은 레퍼런스를 남깁니다.
- **B.** False True ✅
  - [정답] Flatten()은 모든 아크를 풀어 레퍼런스가 사라지고, FlattenLayerStack()은 서브레이어만 합쳐 레퍼런스가 남습니다.
- **C.** True True
  - [오답 · 함정: 평탄화해도 아크는 남는다] Stage.Flatten()은 아크를 모두 굽기 때문에 레퍼런스가 남지 않습니다.
- **D.** False False
  - [오답 · 함정: 둘 다 모든 아크를 없앤다] FlattenLayerStack()은 레이어 스택만 합치고 레퍼런스·배리언트 세트는 그대로 둡니다.

<details><summary>종합 해설</summary>

정답: B. Flatten()은 레퍼런스까지 굽고, FlattenLayerStack()은 레퍼런스를 남깁니다.  
  
왜 그런가요?  
Stage.Flatten()은 모든 아크를 풀어 합성 결과를 한 레이어로 굽기 때문에 레퍼런스와 배리언트 세트가 사라지고 선택된 내용만 남습니다. UsdUtils.FlattenLayerStack()은 서브레이어만 합치고 레퍼런스·페이로드·배리언트 세트는 유지합니다.  
  
기억 팁: 전부 굽기 vs 레이어만 합치기.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### 52. QM-06-052 · D4 4.5 · Intermediate · 이해 · doc-verified

In the two-step exchange pattern for CAD data, what is the job of step 1 (extraction)?

> CAD 데이터의 2단계 교환 패턴에서 1단계(추출)가 맡는 일은 무엇입니까?

- **A.** Copy the source faithfully and record units and axis / 원본을 충실히 옮기고 단위와 축을 기록한다 ✅
  - [정답] 1단계는 원본 데이터를 최대한 충실하게 USD로 옮기고 metersPerUnit, upAxis를 정확히 기록합니다.
- **B.** Convert all units to meters and Z-up right away / 모든 단위를 바로 미터와 Z-up으로 바꾼다
  - [오답 · 함정: 처음부터 맞춘다] 단위·축 변환은 소비자 요구에 맞추는 2단계 작업입니다. 1단계는 원본 단위를 기록합니다.
- **C.** Simplify polygons and rename parts for each consumer / 소비자마다 폴리곤을 단순화하고 부품 이름을 정리한다
  - [오답 · 함정: 추출 단계에서 최적화] 소비자별 단순화와 이름 정리는 2단계(변환)의 일입니다.
- **D.** Package the result as USDZ for the customer / 결과를 고객용 USDZ로 묶는다
  - [오답 · 함정: 추출 = 납품] USDZ 패키징은 전달 단계의 일입니다. 추출의 목적은 원본에 충실한 데이터입니다.

<details><summary>종합 해설</summary>

정답: A. 1단계는 원본에 충실하게, 2단계는 소비자에 맞게입니다.  
  
왜 그런가요?  
1단계(추출)는 원본 단위·구조를 유지하고 metersPerUnit, upAxis를 정확히 기록합니다. 2단계(변환)는 소비자별로 단위/축 변환, 폴리곤 단순화, 이름 정리를 합니다. 나누어 두면 원본 충실 데이터가 남아 다른 소비자용 변환을 다시 만들 수 있습니다.  
  
기억 팁: 추출 = 충실, 변환 = 맞춤.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴'

</details>

### 53. QM-06-053 · D4 4.6 · Beginner · 이해 · doc-verified

A warehouse floor needs about two million identical bolts that differ only in position. Which approach fits best?

> 창고 바닥에 위치만 다른 똑같은 볼트 약 200만 개가 필요합니다. 가장 알맞은 방법은 무엇입니까?

- **A.** Two million references to the bolt asset / 볼트 에셋을 가리키는 레퍼런스 200만 개
  - [오답 · 함정: 레퍼런스면 가볍다] 레퍼런스만 쓰면 프림 200만 개가 각각 만들어지고 구조도 공유되지 않습니다.
- **B.** A payload for each bolt, loaded on demand / 볼트마다 페이로드를 두고 필요할 때 로드
  - [오답 · 함정: 페이로드 = 개수 문제 해결] 페이로드는 무엇을 로드할지 정합니다. 수많은 단순 복제를 가볍게 만드는 도구가 아닙니다.
- **C.** A variant set with one variant per bolt position / 볼트 위치마다 배리언트를 둔 배리언트 세트
  - [오답 · 함정: 위치 목록 = 배리언트] 배리언트는 한 번에 하나만 선택됩니다. 200만 개를 동시에 놓을 수 없습니다.
- **D.** A point instancer that stores positions in arrays / 위치를 배열로 저장하는 포인트 인스턴서 ✅
  - [정답] 수만~수백만 개의 단순 복제는 배열로 위치를 저장하는 포인트 인스턴서(UsdGeomPointInstancer)가 적합합니다.

<details><summary>종합 해설</summary>

정답: D. 수백만 개의 단순 복제는 포인트 인스턴서가 맞습니다.  
  
왜 그런가요?  
씬그래프 인스턴싱은 instanceable 프림들이 프로토타입을 공유하게 하지만, 수만~수백만 개의 단순 복제(나무, 볼트, 파티클)는 위치를 배열로 저장하는 포인트 인스턴서가 더 적합합니다.  
  
기억 팁: 아주 많고 단순하면 포인트 인스턴서.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 6단계 '포인트 인스턴서와 조합'

</details>

### 54. QM-06-054 · D4 4.7 · Advanced · 분석 · doc-verified

A pilot aimed to cut handoff time from 3 days to 1; it reached 2. A teammate suggests restating the baseline as "4 days of manual work" so the pilot looks successful. What should you do?

> 파일럿 목표는 핸드오프 시간을 3일에서 1일로 줄이는 것이었고 결과는 2일이었습니다. 동료가 파일럿이 성공으로 보이도록 기준값을 '수작업 4일'로 다시 쓰자고 합니다. 어떻게 해야 합니까?

- **A.** Report the files converted instead of the handoff time / 핸드오프 시간 대신 변환한 파일 수를 보고한다
  - [오답 · 함정: 활동 수치로 대체] 활동 수치는 목표로 한 지연이 줄었다는 증거가 아닙니다.
- **B.** Restate the baseline, since 4 days is also plausible / 4일도 그럴듯하므로 기준값을 다시 쓴다
  - [오답 · 함정: 그럴듯하면 바꿔도 된다] 나중에 기준값을 바꾸면 사례의 신뢰가 무너집니다.
- **C.** Report 2 days and decide by the agreed criteria / 2일을 그대로 보고하고 합의한 기준대로 결정 ✅
  - [정답] 미리 정한 기준과 대안 계획에 따라 결정하고 측정값을 정직하게 보고합니다. 기준값을 사후에 바꾸지 않습니다.
- **D.** Hide the result until a better number is available / 더 좋은 숫자가 나올 때까지 결과를 숨긴다
  - [오답 · 함정: 나쁜 결과는 감춘다] 결과를 숨기면 의사결정이 늦어지고 신뢰를 잃습니다.

<details><summary>종합 해설</summary>

정답: C. 미리 정한 기준으로 판단하고, 측정값을 그대로 보고합니다.  
  
왜 그런가요?  
도입 사례에는 기준값, 기대 결과, 비용, 수용 증거, 대안이 미리 정해져 있어야 합니다. 목표에 못 미치면 그 기준과 대안 계획(되돌리기, 범위 축소, 다른 방법 시험)에 따라 결정합니다. 결과를 숨기거나, 활동 수치로 성공을 주장하거나, 나중에 기준값을 바꾸는 것은 신뢰를 무너뜨립니다.  
  
기억 팁: 기준값은 사후에 바꾸지 않는다.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 5단계 '파일럿이 목표에 못 미쳤을 때'

</details>

### 55. QM-06-055 · D4 4.8 · Intermediate · 기억 · doc-verified

Under which organization does the Alliance for OpenUSD (AOUSD) operate?

> AOUSD(Alliance for OpenUSD)는 어느 조직 산하에서 운영됩니까?

- **A.** Pixar's internal standards group for film pipelines / 영화 파이프라인을 위한 Pixar 내부 표준 그룹
  - [오답 · 함정: 만든 회사가 운영] Pixar는 설립 회원사 중 하나입니다. AOUSD는 특정 회사 내부 조직이 아닙니다.
- **B.** The Joint Development Foundation (Linux Foundation) / Joint Development Foundation(리눅스 재단) ✅
  - [정답] AOUSD는 리눅스 재단 계열의 Joint Development Foundation 산하에 있습니다.
- **C.** The International Organization for Standardization (ISO) / 국제표준화기구(ISO)
  - [오답 · 함정: 표준 = ISO] AOUSD는 사양을 문서화하고 표준화하지만 ISO 산하 조직이 아닙니다.
- **D.** NVIDIA's Omniverse product division / NVIDIA Omniverse 제품 부문과 그 파트너 회사들
  - [오답 · 함정: 학습 자료 제공사 = 운영 조직] NVIDIA는 설립 회원사 중 하나일 뿐입니다.

<details><summary>종합 해설</summary>

정답: B. AOUSD는 리눅스 재단 계열 Joint Development Foundation 산하에 있습니다.  
  
왜 그런가요?  
AOUSD는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 설립했고, OpenUSD 사양을 문서화하고 표준화해 산업과 툴 간 상호운용성을 높이는 것이 목표입니다. 특정 회사가 운영하는 조직이 아닙니다.  
  
기억 팁: AOUSD → JDF → 리눅스 재단 계열.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 2단계 'AOUSD'

</details>

## 실전 모의고사 7회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 13, 'B': 14, 'C': 14, 'D': 14}

### 1. QM-07-001 · D1 1.1 · Beginner · 기억 · doc-verified

By default, which prims does stage.Traverse() visit, and in what order?

> 기본 설정에서 stage.Traverse()는 어떤 프림을 어떤 순서로 방문합니까?

- **A.** Every prim spec in every layer, in file order / 모든 레이어의 모든 프림 스펙을 파일에 적힌 순서대로
  - [오답 · 함정: 순회 = 레이어 읽기] Traverse()는 레이어가 아니라 합성된 스테이지의 프림을 방문합니다.
- **B.** Defined, active prims, parent before child / 정의된 활성 프림을 부모에서 자식 순서로 ✅
  - [정답] Traverse()는 부모에서 자식 순서(깊이 우선)로 정의된 활성 프림을 방문합니다.
- **C.** Only prims that were saved to a file on disk / 디스크 파일에 저장된 프림만
  - [오답 · 함정: 저장해야 보인다] 저장하지 않은 메모리 스테이지에서도 만든 즉시 프림이 보입니다.
- **D.** Only leaf prims that have no children at all / 자식이 하나도 없는 말단 프림만
  - [오답 · 함정: 끝만 센다] 순회는 부모 프림도 방문합니다. 부모를 먼저, 그다음 자식을 방문합니다.

<details><summary>종합 해설</summary>

정답: B. Traverse()는 정의된 활성 프림을 깊이 우선(부모 → 자식)으로 방문합니다.  
  
왜 그런가요?  
스테이지의 프림을 처음부터 끝까지 차례로 보려면 stage.Traverse()를 씁니다. 부모에서 자식 순서로 정의된 활성 프림을 모두 방문하며, 파일로 저장하지 않은 메모리 스테이지에서도 만든 즉시 프림이 보입니다.  
  
기억 팁: 순회 = 부모 먼저, 활성·정의된 것만.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### 2. QM-07-002 · D1 1.1 · Intermediate · 이해 · doc-verified

robot.usda gives /Cell/Robot its shape, layout.usda gives it a position, and look.usda gives it a color. How many prims exist at /Cell/Robot on the composed stage?

> robot.usda가 /Cell/Robot의 모양을, layout.usda가 위치를, look.usda가 색을 정합니다. 합성된 스테이지의 /Cell/Robot에는 프림이 몇 개 있습니까?

- **A.** Three, one contributed by each layer / 세 개. 레이어마다 하나씩
  - [오답 · 함정: 레이어 수 = 프림 수] 같은 경로의 오피니언은 한 프림으로 합쳐집니다.
- **B.** One for the strongest layer; the others are discarded / 가장 강한 레이어의 것 하나. 나머지는 버려진다
  - [오답 · 함정: 강한 쪽만 남는다] 강도는 같은 프로퍼티의 값이 충돌할 때만 하나를 고릅니다. 서로 다른 프로퍼티는 모두 남습니다.
- **C.** Zero until the three files are merged into one / 세 파일을 하나로 합치기 전까지 0개
  - [오답 · 함정: 파일을 합쳐야 생긴다] 스테이지는 파일을 합치지 않고도 오피니언을 합성해 보여 줍니다.
- **D.** One prim that combines shape, position and color / 모양·위치·색을 모두 가진 프림 하나 ✅
  - [정답] 한 프림의 최종 모습은 여러 레이어가 나눠서 정할 수 있습니다. 결과는 모든 오피니언이 합쳐진 프림 하나입니다.

<details><summary>종합 해설</summary>

정답: D. 같은 경로의 오피니언은 한 프림으로 합쳐집니다.  
  
왜 그런가요?  
한 프림의 최종 모습은 여러 레이어가 나눠서 정할 수 있습니다. 로봇의 모양은 제조사 파일이, 위치는 배치 담당 파일이, 색은 디자인 파일이 정하는 식입니다. 그래서 '파일 수 = 물체 수'는 틀린 생각입니다.  
  
기억 팁: 레이어 여럿, 프림 하나.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### 3. QM-07-003 · D1 1.2 · Beginner · 기억 · doc-verified

Which USDA line declares an attribute rather than a relationship?

> 다음 USDA 줄 중 릴레이션십이 아니라 어트리뷰트를 선언하는 것은 무엇입니까?

- **A.** double sss:maxSpeed = 1.5 ✅
  - [정답] 어트리뷰트는 double, float3 같은 값 타입 이름으로 선언합니다.
- **B.** rel physics:body0 = </Arm/Link1>
  - [오답 · 함정: 물리 데이터 = 어트리뷰트] rel로 시작하므로 릴레이션십입니다. 조인트가 연결할 바디를 가리킵니다.
- **C.** rel material:binding = </Looks/Steel>
  - [오답 · 함정: 재질 = 값] 재질 바인딩은 재질 프림을 가리키는 릴레이션십입니다.
- **D.** rel sensors = [</Rig/CamL>, </Rig/CamR>]
  - [오답 · 함정: 목록 = 배열 어트리뷰트] 대괄호 목록이라도 rel로 시작하면 여러 타깃을 가진 릴레이션십입니다.

<details><summary>종합 해설</summary>

정답: A. rel로 시작하면 릴레이션십, 값 타입 이름으로 시작하면 어트리뷰트입니다.  
  
왜 그런가요?  
USDA에서 릴레이션십은 rel 키워드로 선언하고, 어트리뷰트는 rel이 아니라 double, float3 같은 값 타입 이름으로 선언합니다. 줄 맨 앞의 단어만 보면 둘을 바로 구분할 수 있습니다.  
  
기억 팁: 맨 앞 단어: rel이면 연결, 타입이면 값.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 6단계 'USDA에서 알아보기'

</details>

### 4. QM-07-004 · D1 1.2 · Intermediate · 적용 · doc-verified

A revolute joint must connect /Arm/Link1 and /Arm/Link2. How is this represented in OpenUSD?

> 회전 조인트가 /Arm/Link1과 /Arm/Link2를 연결해야 합니다. OpenUSD에서는 이를 어떻게 표현합니까?

- **A.** A string attribute on Link1 that stores "/Arm/Link2" / Link1에 "/Arm/Link2" 경로를 적어 둔 문자열 어트리뷰트
  - [오답 · 함정: 경로를 글자로 저장] 문자열은 레퍼런스할 때 리맵되지 않고, 물리 엔진이 이해하는 연결도 아닙니다.
- **B.** A child prim of Link1 named Link2_Joint with no properties / 속성이 없는 Link1의 자식 프림 Link2_Joint
  - [오답 · 함정: 계층 = 연결] 부모·자식 계층만으로는 조인트가 어떤 두 바디를 잇는지 표현되지 않습니다.
- **C.** A separate joint prim with physics:body0 and physics:body1 / physics:body0과 physics:body1을 갖는 조인트 프림 ✅
  - [정답] 조인트는 별도의 프림이며, body0/body1 릴레이션십으로 두 링크를 연결합니다.
- **D.** A metadata field on the mesh that lists both links / 두 링크를 나열한 메시의 메타데이터 필드
  - [오답 · 함정: 조인트 = 메시 속성] 조인트는 메시에 붙은 속성이 아니라 별도 프림입니다.

<details><summary>종합 해설</summary>

정답: C. 조인트는 별도 프림이고, body0/body1 릴레이션십으로 두 링크를 잇습니다.  
  
왜 그런가요?  
로보틱스에서 조인트는 메시의 속성이 아니라 별도의 프림이며 physics:body0, physics:body1 릴레이션십으로 두 링크를 연결합니다. 회전 한계 같은 숫자는 어트리뷰트에 담습니다.  
  
기억 팁: 조인트 = 프림 + 두 개의 rel.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 7단계 '로보틱스 예: 조인트'

</details>

### 5. QM-07-005 · D1 1.3 · Beginner · 이해 · doc-verified

Which statement about a .usdz file is correct?

> .usdz 파일에 대한 설명으로 맞는 것은 무엇입니까?

- **A.** It is a compressed form of .usdc that loads faster / 더 빨리 열리도록 .usdc를 압축한 형태다
  - [오답 · 함정: USDZ = 압축 USDC] USDZ는 압축하지 않은 묶음 패키지입니다.
- **B.** It is the best format for daily team editing / 팀이 매일 편집하기에 가장 좋은 형식이다
  - [오답 · 함정: 가장 효율적인 작업 파일] 패키지 안을 직접 고쳐 쓰는 형식이 아니므로 작업용 레이어로 쓰지 않습니다.
- **C.** It encrypts layers so only licensed tools can read them / 허가된 툴만 읽도록 레이어를 암호화한다
  - [오답 · 함정: 패키지 = 보안] USDZ는 압축하지 않은 아카이브이며 암호화하지 않습니다.
- **D.** It bundles layers and textures in an uncompressed archive / 레이어와 텍스처를 비압축 아카이브로 묶는다 ✅
  - [정답] USDZ는 레이어와 텍스처 같은 의존 파일을 압축하지 않은(zip stored) 아카이브로 묶은 전달용 패키지입니다.

<details><summary>종합 해설</summary>

정답: D. USDZ는 압축하지 않은 전달용 패키지입니다.  
  
왜 그런가요?  
.usdz는 여러 레이어와 텍스처 같은 의존 파일을 하나로 묶는 패키지입니다. 압축하지 않은(zip stored) 아카이브로, 데이터를 바로 읽을 수 있도록 정렬되어 있습니다. 'USDC를 더 작게 압축한 것'이 아니며, 배포·전달용으로 읽기 전용처럼 다룹니다.  
  
기억 팁: USDZ = 배달 상자, 압축 아님.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### 6. QM-07-006 · D1 1.3 · Intermediate · 적용 · doc-verified

A reviewer wants to diff a binary robot.usdc in a pull request. Which command produces a text copy?

> 리뷰어가 바이너리 robot.usdc를 풀 리퀘스트에서 diff로 비교하려 합니다. 텍스트 사본을 만드는 명령은 무엇입니까?

- **A.** usdzip robot.usdc robot.usdz
  - [오답 · 함정: 패키지 = 텍스트] usdzip은 USDZ 패키지를 만듭니다. 텍스트로 바꾸지 않습니다.
- **B.** usdcat robot.usdc -o robot.usda ✅
  - [정답] 포맷 간 변환은 usdcat으로 합니다. 출력 확장자를 .usda로 주면 사람이 읽는 텍스트가 됩니다.
- **C.** Rename robot.usdc to robot.usda / robot.usdc의 이름을 robot.usda로 바꾼다
  - [오답 · 함정: 확장자만 바꾸면 된다] 이름만 바꾸면 내용은 그대로 바이너리입니다. .usda는 텍스트 전용 확장자라 열 때 문제가 생깁니다.
- **D.** usdview robot.usdc --save-as-text
  - [오답 · 함정: 뷰어가 변환한다] usdview는 스테이지를 보는 뷰어입니다. 포맷 변환 도구는 usdcat입니다.

<details><summary>종합 해설</summary>

정답: B. 포맷 변환은 usdcat입니다: usdcat robot.usdc -o robot.usda.  
  
왜 그런가요?  
.usda는 사람이 읽을 수 있는 텍스트라 코드 리뷰(diff)에 적합하고, .usdc는 사람이 읽기 어렵습니다. 포맷 간 변환은 usdcat 도구로 합니다(예: usdcat robot.usdc -o robot.usda).  
  
기억 팁: 바꾸려면 usdcat.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트', 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### 7. QM-07-007 · D1 1.4 · Beginner · 기억 · doc-verified

Which schema domain describes materials, shaders and material bindings?

> 재질, 셰이더, 재질 바인딩을 기술하는 스키마 도메인은 무엇입니까?

- **A.** UsdShade ✅
  - [정답] UsdShade는 재질(Material), 셰이더(Shader), 재질 바인딩을 다룹니다.
- **B.** UsdGeom
  - [오답 · 함정: 모양 = 재질] UsdGeom은 메시, 변환, 기본 도형, 카메라 같은 형상을 다룹니다.
- **C.** UsdLux
  - [오답 · 함정: 빛 = 표면] UsdLux는 조명을 다룹니다. 표면 재질은 다루지 않습니다.
- **D.** UsdPhysics
  - [오답 · 함정: 물리 재질 = 셰이딩 재질] UsdPhysics는 질량, 충돌 같은 물리를 다룹니다. 셰이딩 재질과 바인딩은 UsdShade입니다.

<details><summary>종합 해설</summary>

정답: A. 재질·셰이더·바인딩은 UsdShade입니다.  
  
왜 그런가요?  
UsdGeom은 메시, 변환, 기본 도형, 카메라를, UsdShade는 재질, 셰이더, 재질 바인딩을, UsdLux는 조명을, UsdSkel은 스켈레톤을, UsdPhysics는 물리를 다룹니다.  
  
기억 팁: Shade = 표면 색과 재질.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 1단계 '스키마 도메인: USD가 표현하는 영역'

</details>

### 8. QM-07-008 · D1 1.4 · Intermediate · 분석 · doc-verified

A robot file behaves correctly in Isaac Sim. Tool B can open UsdPhysics data but has no physics engine. What does tool B still need for the same behavior?

> 로봇 파일이 Isaac Sim에서는 올바르게 동작합니다. 툴 B는 UsdPhysics 데이터를 열 수 있지만 물리 엔진이 없습니다. 같은 동작을 얻으려면 툴 B에 무엇이 더 필요합니까?

- **A.** Nothing; opening the file is enough for the same behavior / 없다. 파일이 열리면 동작도 같다
  - [오답 · 함정: 열리면 같다] 파일이 열린다고 동작이 같지는 않습니다. 실행할 런타임이 필요합니다.
- **B.** A copy of the file saved in the .usdc format / .usdc 형식으로 저장한 파일 사본
  - [오답 · 함정: 포맷이 동작을 만든다] 인코딩을 바꿔도 담긴 내용은 같습니다. 실행 엔진이 생기지 않습니다.
- **C.** A runtime that can execute the physics it understands / 이해한 물리 데이터를 실행할 런타임 ✅
  - [정답] 같은 결과를 얻으려면 그 스키마를 이해하고, 그 동작을 실행할 런타임이 있어야 합니다. 툴 B에는 두 번째가 빠져 있습니다.
- **D.** The joints rewritten as attributes on each mesh / 각 메시의 어트리뷰트로 다시 쓴 조인트
  - [오답 · 함정: 조인트 = 메시 속성] 조인트는 별도 프림입니다. 위치를 바꿔도 실행할 엔진이 없으면 움직이지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 같은 동작에는 '스키마 이해'와 '실행 런타임'이 모두 필요합니다.  
  
왜 그런가요?  
다른 애플리케이션에서 같은 결과를 얻으려면 (1) 해당 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다. 툴 B는 데이터를 읽을 수 있지만 물리 엔진이 없으므로 형상만 보이고 시뮬레이션은 되지 않습니다.  
  
기억 팁: 읽기(스키마) + 실행(런타임).  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### 9. QM-07-009 · D1 1.5 · Beginner · 기억 · doc-verified

How many typed schemas and how many API schemas can one prim have?

> 프림 하나가 가질 수 있는 타입 스키마와 API 스키마의 개수는 몇 개입니까?

- **A.** Any number of each, applied in order / 둘 다 몇 개든 가능하고 순서대로 적용된다
  - [오답 · 함정: 타입도 여러 개] 타입 스키마는 프림이 무엇인지 정하므로 하나뿐입니다.
- **B.** One of each, and no more / 둘 다 정확히 하나씩
  - [오답 · 함정: API도 하나] API 스키마는 여러 개를 함께 적용할 수 있습니다.
- **C.** Several typed schemas but only one API schema / 타입 스키마 여러 개, API 스키마 하나
  - [오답 · 함정: 거꾸로 기억] 반대입니다. 타입은 하나, API는 여러 개입니다.
- **D.** One typed schema; several API schemas / 타입 스키마 하나, API 스키마 여러 개 ✅
  - [정답] 프림은 하나의 타입만 가지며, API 스키마는 타입을 바꾸지 않고 여러 개 적용할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 타입은 하나, API 스키마는 여러 개입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정하므로 프림마다 하나뿐입니다. API 스키마는 타입을 바꾸지 않고 기능을 덧붙이며 여러 개를 함께 적용할 수 있습니다. 메시이면서 리지드 바디이자 충돌체가 될 수 있는 이유입니다.  
  
기억 팁: 직업 하나, 자격증 여러 개.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### 10. QM-07-010 · D1 1.5 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
rig = stage.DefinePrim("/Rig")
Usd.CollectionAPI.Apply(rig, "camera")
print(rig.HasAPI(Usd.CollectionAPI, "camera"),
      rig.HasAPI(Usd.CollectionAPI, "lidar"))
```

- **A.** True True
  - [오답 · 함정: 한 번 적용하면 모든 이름에 적용] 다중 적용 API는 인스턴스 이름별로 따로 적용됩니다. lidar라는 이름으로는 적용한 적이 없습니다.
- **B.** True False ✅
  - [정답] CollectionAPI를 'camera'라는 인스턴스 이름으로만 적용했습니다. 그래서 camera 확인은 True, lidar 확인은 False입니다.
- **C.** False False
  - [오답 · 함정: 이름을 붙이면 확인되지 않는다] 인스턴스 이름을 넘겨 HasAPI로 확인할 수 있고, 적용한 이름이면 True가 나옵니다.
- **D.** False True
  - [오답 · 함정: 이름이 뒤바뀜] 적용한 이름은 camera입니다. 적용하지 않은 lidar가 True일 이유가 없습니다.

<details><summary>종합 해설</summary>

정답: B. 다중 적용 API는 인스턴스 이름별로 적용되고, 적용한 이름만 True로 확인됩니다.  
  
왜 그런가요?  
단일 적용 API(PhysicsRigidBodyAPI 등)는 한 번만 적용하지만, 다중 적용 API(CollectionAPI 등)는 인스턴스 이름을 붙여 여러 번 적용합니다. 이름마다 따로 적용되므로 camera로 적용했다고 lidar까지 적용되지는 않습니다. 적용 목록은 prim.GetAppliedSchemas()에서 'CollectionAPI:camera'처럼 이름과 함께 보입니다.  
  
기억 팁: 다중 적용 = 이름표마다 따로.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용', 6단계 '코드로 확인하기'

</details>

### 11. QM-07-011 · D1 1.6 · Intermediate · 이해 · doc-verified

An attribute has only a default value of 0.75 and no time samples. The stage's endTimeCode is 100. What happens when you query time 250?

> 어떤 어트리뷰트에 기본값 0.75만 있고 타임 샘플은 없습니다. 스테이지의 endTimeCode는 100입니다. 시간 250으로 질의하면 어떻게 됩니까?

- **A.** An error is raised because 250 is outside the range / 250은 범위 밖이므로 오류가 난다
  - [오답 · 함정: 재생 범위 = 허용 범위] start/endTimeCode는 재생 범위를 설명할 뿐입니다. 범위 밖 질의도 오류가 아닙니다.
- **B.** None, because no sample exists at time 250 / 시간 250에 샘플이 없으므로 None
  - [오답 · 함정: 샘플이 없으면 값도 없다] 타임 샘플이 없으면 기본값이 모든 시간의 값입니다.
- **C.** 0.75, the default value applies at every time / 0.75. 기본값이 모든 시간에 적용된다 ✅
  - [정답] 기본값만 있고 타임 샘플이 없으면 어느 시간으로 질의하든 그 기본값이 나옵니다. 재생 범위 밖이어도 마찬가지입니다.
- **D.** 0.0, the value for times after the end / 끝 시간 이후의 값인 0.0
  - [오답 · 함정: 범위 밖은 0] 범위 밖이라고 0이 되지 않습니다. 작성된 기본값이 그대로 나옵니다.

<details><summary>종합 해설</summary>

정답: C. 샘플이 없으면 기본값이 모든 시간의 값이고, 재생 범위 밖이어도 오류가 없습니다.  
  
왜 그런가요?  
어트리뷰트에 기본값만 있고 타임 샘플이 없으면 attr.Get(), attr.Get(0), attr.Get(250)이 모두 같은 기본값입니다. startTimeCode/endTimeCode는 재생 범위를 설명하는 메타데이터일 뿐이라 범위 밖 시간을 질의해도 오류가 나지 않습니다.  
  
기억 팁: 샘플 없음 = 언제나 기본값.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 3단계 '타임 샘플이 없으면 기본값이 모든 시간의 값'

</details>

### 12. QM-07-012 · D1 1.6 · Advanced · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
belt = stage.DefinePrim("/Belt")
speed = belt.CreateAttribute("sss:speed", Sdf.ValueTypeNames.Double)
speed.Set(1.0, 10)
speed.Set(3.0, 30)
print(speed.Get(20), speed.Get(40))
```

- **A.** 2.0 3.0 ✅
  - [정답] double은 샘플 사이를 선형 보간하므로 시간 20은 1.0과 3.0의 중간인 2.0이고, 마지막 샘플 이후인 40에서는 경계 값 3.0이 유지됩니다.
- **B.** 1.0 3.0
  - [오답 · 함정: 실수도 계단식] 기본 보간은 선형입니다. Held로 바꾸지 않았다면 중간값이 나옵니다.
- **C.** 2.0 5.0
  - [오답 · 함정: 범위 밖은 이어서 계산] 마지막 샘플 이후에는 기울기를 이어 가지 않고 경계 값이 유지됩니다.
- **D.** 2.0 None
  - [오답 · 함정: 범위 밖은 값이 없다] 마지막 샘플 이후에도 값이 있습니다. 마지막 샘플 값이 유지됩니다.

<details><summary>종합 해설</summary>

정답: A. 샘플 사이는 선형 보간(2.0), 마지막 샘플 뒤는 경계 값 유지(3.0)입니다.  
  
왜 그런가요?  
double/float 계열은 기본적으로 샘플 사이를 선형 보간합니다. 첫 샘플 이전과 마지막 샘플 이후에는 경계 값이 유지되므로, 범위 밖으로 값을 늘려 계산하지 않습니다.  
  
기억 팁: 사이는 직선, 밖은 끝값.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 13. QM-07-013 · D1 1.6 · Advanced · 분석 · 심화 · code-verified

The stronger layer fix.usda authors height time samples {0: 5}; the weaker anim.usda authors {0: 1, 10: 9}. What does this code print?

> 더 강한 레이어 fix.usda는 height 타임 샘플 {0: 5}를, 더 약한 레이어 anim.usda는 {0: 1, 10: 9}를 작성했습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
weak = Sdf.Layer.CreateAnonymous("anim.usda")
weak.ImportFromString('#usda 1.0\ndef "Lift"\n{\n    double height.timeSamples = {\n        0: 1,\n        10: 9,\n    }\n}\n')
strong = Sdf.Layer.CreateAnonymous("fix.usda")
strong.ImportFromString('#usda 1.0\nover "Lift"\n{\n    double height.timeSamples = {\n        0: 5,\n    }\n}\n')
root = Sdf.Layer.CreateAnonymous("shot.usda")
root.subLayerPaths = [strong.identifier, weak.identifier]
stage = Usd.Stage.Open(root)
h = stage.GetAttributeAtPath("/Lift.height")
print(h.Get(0), h.Get(10))
```

- **A.** 5.0 9.0
  - [오답 · 함정: 샘플을 시간별로 섞는다] 강한 레이어에 타임 샘플이 있으면 그 샘플만 씁니다. 약한 쪽의 10: 9를 섞지 않습니다.
- **B.** 1.0 9.0
  - [오답 · 함정: 샘플이 많은 쪽이 이긴다] 이기는 쪽은 샘플 수가 아니라 레이어 강도로 정해집니다.
- **C.** 5.0 7.0
  - [오답 · 함정: 두 레이어 값을 보간] 서로 다른 레이어의 샘플을 이어서 보간하지 않습니다.
- **D.** 5.0 5.0 ✅
  - [정답] 강한 레이어의 샘플 {0: 5}만 쓰고, 그 마지막 샘플 이후에는 경계 값 5.0이 유지됩니다.

<details><summary>종합 해설</summary>

정답: D. 강한 레이어에 샘플이 있으면 그 샘플만 쓰고, 약한 쪽 샘플과 섞지 않습니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다. 강한 쪽에 타임 샘플이 있으면 그 샘플만 쓰고 약한 쪽 샘플과 섞지 않습니다. 강한 쪽 샘플이 하나뿐이면 모든 시간에 그 값이 경계 값으로 유지됩니다.  
  
기억 팁: 강한 쪽 샘플만, 섞지 않는다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### 14. QM-07-014 · D1 1.7 · Intermediate · 분석 · doc-verified

A team writes customData approved = true on finished assets and believes unapproved assets can no longer be loaded by anyone. Which statement is correct?

> 한 팀이 완성된 에셋에 customData approved = true를 적고, 승인되지 않은 에셋은 이제 아무도 로드할 수 없다고 믿습니다. 맞는 설명은 무엇입니까?

- **A.** Correct; USD refuses to load any asset that lacks that key / 맞다. USD는 로드할 때 그 키가 없는 에셋을 막는다
  - [오답 · 함정: 메타데이터가 권한을 건다] USD는 customData 값으로 로드를 막지 않습니다.
- **B.** The note records information but enforces no approval or access / 기록은 남지만 승인 절차나 접근 제어를 강제하지 않는다 ✅
  - [정답] customData는 팀이 합의한 키로 정보를 기록할 뿐, 실제 승인 절차나 접근 제어를 강제하지 않습니다.
- **C.** It works only if the key is also time-sampled / 그 키에 타임 샘플도 있어야만 동작한다
  - [오답 · 함정: 시간 정보를 붙이면 강제된다] 메타데이터는 타임 샘플을 가질 수 없고, 있어도 접근 제어가 되지 않습니다.
- **D.** It works only after the asset is packaged as USDZ / 에셋을 USDZ로 묶은 뒤에만 동작한다
  - [오답 · 함정: 패키지 = 보호] USDZ는 전달용 묶음일 뿐, 승인 여부로 읽기를 막지 않습니다.

<details><summary>종합 해설</summary>

정답: B. customData는 기록용이며 승인이나 접근 제어를 강제하지 않습니다.  
  
왜 그런가요?  
프로젝트 고유 주석은 customData에 팀이 합의한 키로 기록합니다. 시간에 따라 변하지 않고 어떤 툴도 계산에 쓰지 않는 정보에 알맞습니다. 단, customData에 approved: true를 적는다고 실제 승인 절차나 접근 제어가 강제되지는 않습니다.  
  
기억 팁: 메모는 메모일 뿐, 자물쇠가 아니다.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### 15. QM-07-015 · D1 1.7 · Advanced · 분석 · doc-verified

A script tries to switch a prim's kind from component to assembly at time code 50, the way an animated value would change. Why does this not work, and what should hold time-varying data instead?

> 스크립트가 애니메이션 값처럼 타임코드 50에서 프림의 kind를 component에서 assembly로 바꾸려 합니다. 왜 안 되며, 시간에 따라 변하는 데이터는 어디에 두어야 합니까?

- **A.** kind needs a USDZ package; time samples then work / kind는 USDZ 패키지가 필요하고, 그러면 타임 샘플이 된다
  - [오답 · 함정: 포맷이 기능을 정한다] 어떤 포맷으로 저장해도 메타데이터는 타임 샘플을 가질 수 없습니다.
- **B.** kind is read-only; set it once in a stronger layer instead / kind는 읽기 전용이라 더 강한 레이어에 한 번만 적어야 한다
  - [오답 · 함정: 강한 레이어면 된다] kind도 더 강한 레이어에서 바꿀 수 있지만 시간에 따라 바꿀 수는 없습니다.
- **C.** Metadata cannot be time-sampled; use an attribute instead / 메타데이터는 타임 샘플을 가질 수 없다. 어트리뷰트를 쓴다 ✅
  - [정답] kind 같은 메타데이터는 타임 샘플을 가질 수 없습니다. 시간에 따라 변하는 값은 타임 샘플이 있는 어트리뷰트로 작성합니다.
- **D.** It works, but only when the time code is a whole number / 동작하지만 타임코드가 정수일 때만 된다
  - [오답 · 함정: 시간 형식 문제] 타임코드 형식과 관계없이 메타데이터에는 시간별 값을 둘 수 없습니다.

<details><summary>종합 해설</summary>

정답: C. 메타데이터는 타임 샘플을 가질 수 없으므로 시간 변화는 어트리뷰트로 표현합니다.  
  
왜 그런가요?  
kind는 모델 계층을 나타내는 프림 메타데이터입니다. 메타데이터는 타임 샘플을 가질 수 없으므로, 공압 실린더 압력처럼 시간에 따라 변하는 값은 메타데이터가 아니라 타임 샘플이 있는 어트리뷰트로 작성해야 합니다.  
  
기억 팁: 시간이 들어가면 어트리뷰트.  
  
다시 볼 곳: 레슨 「메타데이터」 4단계 '메타데이터는 타임 샘플을 가질 수 없다'

</details>

### 16. QM-07-016 · D2 2.1 · Beginner · 기억 · doc-verified

Which composition arc makes a composed prim appear at a different namespace location, and was added to strength ordering in recent USD?

> 합성된 프림을 다른 네임스페이스 위치에 있는 것처럼 보이게 하며, 최신 USD에서 강도 순서에 추가된 컴포지션 아크는 무엇입니까?

- **A.** Relocates / 리로케이트(Relocates) ✅
  - [정답] 리로케이트는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 하며, LIVERPS의 E에 해당합니다.
- **B.** Specializes / 스페셜라이즈(Specializes)
  - [오답 · 함정: 이름이 생소한 아크] 스페셜라이즈는 덮어쓸 수 있는 약한 기본값을 전파합니다. 경로를 옮기지 않습니다.
- **C.** Inherits / 인헤릿(Inherits)
  - [오답 · 함정: 클래스 = 위치 이동] 인헤릿은 클래스 프림의 오피니언을 여러 프림에 전파합니다.
- **D.** Payloads / 페이로드(Payloads)
  - [오답 · 함정: 로드 = 이동] 페이로드는 데이터를 로드할지 정합니다. 프림 위치를 바꾸지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 프림의 경로를 다른 위치로 옮겨 보이게 하는 아크는 리로케이트입니다.  
  
왜 그런가요?  
인헤릿과 스페셜라이즈는 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 전파하고, 리로케이트는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다. 리로케이트는 최신 USD에서 강도 순서에 추가되어 LIVRPS가 LIVERPS가 되었습니다.  
  
기억 팁: E = Relocates = 경로 옮기기.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### 17. QM-07-017 · D2 2.1 · Intermediate · 적용 · doc-verified

The same layer defines a bolt at /Library/Bolt. How do you bring it into /Rig/Bolt_01 with a reference written in USDA?

> 같은 레이어의 /Library/Bolt에 볼트가 정의되어 있습니다. USDA 레퍼런스로 이 볼트를 /Rig/Bolt_01에 가져오려면 어떻게 적습니까?

- **A.** references = @./Library/Bolt@
  - [오답 · 함정: 프림 경로를 파일처럼] @...@ 안에는 파일 경로가 들어갑니다. 프림 경로를 파일처럼 적으면 해석되지 않습니다.
- **B.** rel source = </Library/Bolt>
  - [오답 · 함정: 가리키면 가져온다] 릴레이션십은 대상을 가리킬 뿐 그 프림의 내용을 합성하지 않습니다.
- **C.** references = </Library/Bolt> ✅
  - [정답] 같은 파일 안의 프림을 가져올 때는 파일 경로 없이 </Library/Bolt>만 적습니다.
- **D.** subLayers = [</Library/Bolt>]
  - [오답 · 함정: 서브레이어로 프림을] subLayers는 레이어 파일을 겹치는 레이어 메타데이터입니다. 프림 경로를 받지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 같은 파일의 프림은 파일 경로 없이 </경로>로 레퍼런스합니다.  
  
왜 그런가요?  
USDA에서 레퍼런스는 프림 메타데이터 괄호 안에 적습니다. 다른 파일이면 @./robot.usda@처럼 파일 경로를, 같은 파일 안의 프림이면 파일 경로 없이 </Library/Bolt>만 씁니다.  
  
기억 팁: 같은 파일 = </...>만.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### 18. QM-07-018 · D2 2.2 · Intermediate · 적용 · doc-verified

shot.usda authors sss:maxSpeed = 0.8 directly in its own layer. Its first sublayer, safety.usda, authors sss:maxSpeed = 0.3. No session-layer opinion exists. Which value wins?

> shot.usda가 자기 레이어에 sss:maxSpeed = 0.8을 직접 적었습니다. 첫 번째 서브레이어 safety.usda는 sss:maxSpeed = 0.3을 적었습니다. 세션 레이어 오피니언은 없습니다. 어느 값이 이깁니까?

- **A.** 0.3, because the first sublayer is the strongest layer / 첫 번째 서브레이어가 스택에서 가장 강하므로 0.3
  - [오답 · 함정: 첫 서브레이어 = 최강] 첫 서브레이어는 다른 서브레이어보다 강할 뿐, 자신을 포함한 루트 레이어보다는 약합니다.
- **B.** 0.8, because the root layer is stronger than its sublayers / 루트 레이어가 자신의 서브레이어보다 강하므로 0.8 ✅
  - [정답] 레이어 스택 순서는 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어입니다. 루트에 직접 적은 0.8이 이깁니다.
- **C.** 0.3, because safety values always override layout / 안전 값은 항상 다른 값을 덮어쓰므로 0.3
  - [오답 · 함정: 내용이 강도를 정한다] 강도는 값의 의미가 아니라 위치로 정해집니다. 파일 이름이 safety라도 마찬가지입니다.
- **D.** 0.55, the mean of the two opinions / 두 오피니언의 평균인 0.55
  - [오답 · 함정: 값을 섞는다] 가장 강한 하나만 최종 값이 됩니다. 평균내지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 루트 레이어는 자신의 서브레이어보다 강하므로 0.8입니다.  
  
왜 그런가요?  
레이어 스택의 강한 순서는 세션 레이어 > 루트 레이어 > subLayers 목록의 앞쪽 > 뒤쪽입니다. 안전 값이 이겨야 한다면 루트에 값을 적지 말거나 소유권을 정해야 합니다. 강도는 저장 시각이나 파일 이름과 무관합니다.  
  
기억 팁: 세션 > 루트 > 앞 서브레이어 > 뒤 서브레이어.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### 19. QM-07-019 · D2 2.2 · Intermediate · 적용 · doc-verified

On one prim, a loaded payload sets gripForce = 7 and the selected variant 'soft' sets gripForce = 3. There is no local opinion. What is gripForce?

> 한 프림에서 로드된 페이로드는 gripForce = 7을, 선택된 배리언트 'soft'는 gripForce = 3을 적었습니다. 로컬 오피니언은 없습니다. gripForce는 얼마입니까?

- **A.** 7, because a loaded payload replaces other arcs / 로드된 페이로드는 다른 아크를 대체하므로 7
  - [오답 · 함정: 로드되면 최강] 로드는 합성 참여 여부만 정합니다. 강도 순서는 그대로 P가 V보다 약합니다.
- **B.** 10, the sum of both opinions / 두 오피니언의 합인 10
  - [오답 · 함정: 값을 더한다] 오피니언은 더해지지 않습니다. 가장 강한 하나만 남습니다.
- **C.** It depends on which arc was authored first / 어느 아크를 먼저 작성했는지에 따라 다르다
  - [오답 · 함정: 작성 순서 = 강도] 강도는 작성 순서가 아니라 아크 종류로 정해집니다.
- **D.** 3, because variant sets are stronger than payloads / 배리언트 세트가 페이로드보다 강하므로 3 ✅
  - [정답] LIVRPS에서 V(배리언트 세트)는 P(페이로드)보다 강합니다. 로컬 값이 없으니 3이 이깁니다.

<details><summary>종합 해설</summary>

정답: D. V가 P보다 강하므로 3입니다.  
  
왜 그런가요?  
아크끼리는 LIVRPS 순서로 비교합니다. 로컬(L)이 없으니 다음으로 강한 배리언트 세트(V)의 3이 이기고, 페이로드(P)의 7은 가려집니다.  
  
기억 팁: L > I > V > R > P > S.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-07-020 · D2 2.2 · Advanced · 분석 · 심화 · code-verified

axis.usda references motor.usda (torque = 10) and also authors torque = 12 itself. The shot prim references axis.usda and selects variant 'eco', which sets torque = 8. What does this code print?

> axis.usda는 motor.usda(torque = 10)를 레퍼런스하면서 자기도 torque = 12를 적었습니다. 샷의 프림은 axis.usda를 레퍼런스하고 torque = 8을 적은 배리언트 'eco'를 선택합니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
part = Sdf.Layer.CreateAnonymous("motor.usda")
part.ImportFromString('#usda 1.0\n(defaultPrim = "Motor")\ndef "Motor"\n{\n    double torque = 10\n}\n')
asset = Sdf.Layer.CreateAnonymous("axis.usda")
asset.ImportFromString('#usda 1.0\n(defaultPrim = "Axis")\ndef "Axis" (\n    references = @' + part.identifier + '@\n)\n{\n    double torque = 12\n}\n')
stage = Usd.Stage.CreateInMemory()
prim = stage.DefinePrim("/Cell/Axis_01")
prim.GetReferences().AddReference(asset.identifier)
vset = prim.GetVariantSets().AddVariantSet("mode")
vset.AddVariant("eco")
vset.SetVariantSelection("eco")
with vset.GetVariantEditContext():
    prim.CreateAttribute("torque", Sdf.ValueTypeNames.Double).Set(8.0)
a = prim.GetAttribute("torque").Get()
vset.ClearVariantSelection()
print(a, prim.GetAttribute("torque").Get())
```

- **A.** 8.0 12.0 ✅
  - [정답] 바깥에서는 V가 R보다 강해 8.0입니다. 선택을 지우면 레퍼런스 한 칸만 남고, 그 에셋 안에서는 로컬 12가 안쪽 레퍼런스 10을 이겨 12.0입니다.
- **B.** 8.0 10.0
  - [오답 · 함정: 가장 안쪽 원본이 이긴다] 에셋 안에서도 강도 규칙이 적용됩니다. axis.usda의 로컬 12가 motor.usda의 10보다 강합니다.
- **C.** 12.0 12.0
  - [오답 · 함정: 에셋의 로컬 = 샷의 로컬] 에셋 안의 로컬은 바깥에서 보면 레퍼런스(R) 한 칸입니다. 샷의 배리언트(V)보다 약합니다.
- **D.** 10.0 10.0
  - [오답 · 함정: 원본 부품 값이 최종] 가장 안쪽 레퍼런스의 값은 에셋 안에서 이미 12에 가려졌습니다.

<details><summary>종합 해설</summary>

정답: A. 안쪽부터 승자를 정하면 에셋 = 12, 바깥에서 V(8) > R(12)입니다.  
  
왜 그런가요?  
레퍼런스로 가져온 에셋 안에도 자기만의 레이어 스택과 아크가 있습니다. 안쪽부터 판단합니다. 에셋 안에서는 로컬 12가 레퍼런스 10을 이기고, 바깥에서 보면 그 에셋 전체가 R 한 칸이 됩니다. 샷의 배리언트(V)는 R보다 강하므로 선택이 있으면 8, 없으면 12입니다.  
  
기억 팁: 안쪽 먼저, 바깥에서는 에셋 전체가 R.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### 21. QM-07-021 · D2 2.3 · Beginner · 이해 · doc-verified

One forklift asset file must appear at 12 different locations in a warehouse scene. Which arc fits this requirement?

> 지게차 에셋 파일 하나가 창고 씬의 서로 다른 위치 12곳에 나타나야 합니다. 이 요구에 맞는 아크는 무엇입니까?

- **A.** A variant set with 12 position variants / 위치 배리언트 12개를 가진 배리언트 세트
  - [오답 · 함정: 위치 목록 = 배리언트] 배리언트는 한 번에 하나만 선택됩니다. 12곳에 동시에 놓을 수 없습니다.
- **B.** Twelve sublayers of the forklift file / 지게차 파일을 서브레이어로 12번 넣기
  - [오답 · 함정: 레이어를 반복하면 배치된다] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 서로 다른 경로에 에셋을 놓지 못합니다.
- **C.** A reference on each of 12 forklift prims / 지게차 프림 12개 각각에 레퍼런스 ✅
  - [정답] 같은 에셋을 여러 위치에 배치하라는 요구는 레퍼런스입니다. 반복이 많으면 instanceable 레퍼런스도 고려합니다.
- **D.** A specializes arc to one forklift class prim / 지게차 클래스 프림 하나로의 스페셜라이즈
  - [오답 · 함정: 클래스 = 배치] 스페셜라이즈는 약한 기본값을 전파합니다. 에셋 내용을 각 위치로 가져오는 아크는 레퍼런스입니다.

<details><summary>종합 해설</summary>

정답: C. 같은 에셋을 여러 위치에 배치하는 것은 레퍼런스입니다.  
  
왜 그런가요?  
'같은 에셋을 여러 위치에 배치'하라는 요구는 레퍼런스입니다. 서브레이어는 같은 경로에 오피니언을 겹칠 뿐 한 에셋을 /A, /B 두 경로에 놓을 수 없습니다. 반복이 많다면 instanceable 레퍼런스를 고려합니다.  
  
기억 팁: 여러 곳에 놓기 = 레퍼런스.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### 22. QM-07-022 · D2 2.3 · Intermediate · 분석 · doc-verified

A teammate proposes adding the forklift file as a sublayer twice to get forklifts at /Dock/Lift_A and /Dock/Lift_B. Why does this fail?

> 동료가 /Dock/Lift_A와 /Dock/Lift_B에 지게차를 두려고 지게차 파일을 서브레이어로 두 번 넣자고 합니다. 왜 실패합니까?

- **A.** Sublayers only load when the file is packaged as USDZ / 서브레이어는 파일을 USDZ로 묶어야만 로드된다
  - [오답 · 함정: 패키지 조건] 서브레이어는 패키지 여부와 관계없이 동작합니다. 문제는 경로입니다.
- **B.** Sublayers stack opinions on the same paths; they cannot place it at two paths / 서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 두 경로에 놓지 못한다 ✅
  - [정답] 서브레이어는 레이어 전체를 같은 네임스페이스에 겹칩니다. 에셋을 서로 다른 경로에 두려면 레퍼런스를 써야 합니다.
- **C.** A layer may be sublayered only once per stack, so the second entry is silently ignored / 레이어는 한 번만 서브레이어로 넣을 수 있어 두 번째는 무시된다
  - [오답 · 함정: 횟수 제한이 원인] 핵심은 횟수가 아니라, 서브레이어가 경로를 바꾸지 않는다는 점입니다.
- **D.** Sublayers are weaker than references, so both are hidden / 서브레이어는 레퍼런스보다 약해서 둘 다 가려진다
  - [오답 · 함정: 강도 문제] 강도와 관계없이 서브레이어는 에셋을 다른 경로로 옮기지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 서브레이어는 같은 경로에 겹치기만 하므로 두 위치 배치는 레퍼런스로 합니다.  
  
왜 그런가요?  
서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 한 에셋을 /A, /B 두 경로에 놓을 수 없습니다. 같은 에셋을 여러 위치에 배치하라는 요구는 레퍼런스입니다.  
  
기억 팁: 겹치기 = 서브레이어, 옮겨 놓기 = 레퍼런스.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### 23. QM-07-023 · D2 2.4 · Beginner · 기억 · doc-verified

robot.usda has defaultPrim = "Robot". A prim authors references = @./robot.usda@ with no prim path. What is brought in?

> robot.usda에 defaultPrim = "Robot"이 있습니다. 한 프림이 프림 경로 없이 references = @./robot.usda@를 적었습니다. 무엇을 가져옵니까?

- **A.** Every root prim in robot.usda, side by side / robot.usda의 모든 루트 프림을 나란히
  - [오답 · 함정: 경로가 없으면 전부] 레퍼런스는 프림 하나를 가져옵니다. 경로가 없으면 defaultPrim을 씁니다.
- **B.** Nothing, because a prim path is always required / 프림 경로가 항상 필요하므로 아무것도
  - [오답 · 함정: 경로 필수] 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다.
- **C.** The first prim written in robot.usda / robot.usda에 처음 적힌 프림
  - [오답 · 함정: 첫 번째가 기본] 파일에 적힌 순서가 아니라 defaultPrim 메타데이터가 기준입니다.
- **D.** The prim named by defaultPrim, /Robot / defaultPrim이 가리키는 프림 /Robot ✅
  - [정답] 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다. 그래서 에셋 파일에는 defaultPrim을 지정하는 것이 좋습니다.

<details><summary>종합 해설</summary>

정답: D. 프림 경로를 생략하면 defaultPrim을 가져옵니다.  
  
왜 그런가요?  
references = @./robot.usda@</Robot>처럼 파일과 프림 경로를 지정하며, 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다. defaultPrim이 없으면 어느 프림을 가져올지 정할 수 없어 레퍼런스가 해석되지 않습니다.  
  
기억 팁: 경로 생략 = defaultPrim.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기'

</details>

### 24. QM-07-024 · D2 2.4 · Advanced · 적용 · 심화 · code-verified

/Cell/Press_01 has a payload whose prim contains a child named Frame. What does this code print?

> /Cell/Press_01에는 Frame이라는 자식을 가진 프림을 가져오는 페이로드가 있습니다. 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
heavy = Sdf.Layer.CreateAnonymous("press.usda")
heavy.ImportFromString('#usda 1.0\n(defaultPrim = "Press")\ndef "Press"\n{\n    def "Frame"\n    {\n    }\n}\n')
stage = Usd.Stage.CreateInMemory()
m = stage.DefinePrim("/Cell/Press_01")
m.GetPayloads().AddPayload(heavy.identifier)
stage.Unload("/Cell/Press_01")
print(stage.GetPrimAtPath("/Cell/Press_01").IsValid(), stage.GetPrimAtPath("/Cell/Press_01/Frame").IsValid())
```

- **A.** False False
  - [오답 · 함정: 언로드 = 프림 삭제] 언로드해도 페이로드를 가진 프림 자체는 남습니다.
- **B.** True False ✅
  - [정답] Unload는 페이로드가 가져온 자식 프림만 내립니다. Press_01은 남고 Frame은 사라집니다.
- **C.** True True
  - [오답 · 함정: 언로드는 표시만 바꾼다] 언로드하면 페이로드 내용이 합성에서 빠지므로 Frame은 스테이지에 없습니다.
- **D.** False True
  - [오답 · 함정: 부모만 사라진다] 자식은 부모 없이 남을 수 없습니다. 사라지는 것은 페이로드가 가져온 자식입니다.

<details><summary>종합 해설</summary>

정답: B. 언로드하면 페이로드가 가져온 자식만 사라지고 페이로드를 가진 프림은 남습니다.  
  
왜 그런가요?  
stage.Unload(경로)로 페이로드를 내리면 페이로드가 가져온 자식 프림만 사라지며, 페이로드를 가진 프림 자체는 남습니다. 그래서 식별 정보를 페이로드 바깥에 두면 언로드 상태에서도 무엇인지 알 수 있습니다.  
  
기억 팁: 언로드 = 짐만 내리고 상자 이름표는 남는다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### 25. QM-07-025 · D2 2.5 · Intermediate · 분석 · doc-verified

A layout artist's script accidentally had the robot asset layer as its edit target while moving Robot_02. What is the main problem?

> 레이아웃 아티스트의 스크립트가 Robot_02를 옮기는 동안 실수로 로봇 에셋 레이어를 편집 대상으로 잡고 있었습니다. 가장 큰 문제는 무엇입니까?

- **A.** The asset team's file changed, affecting every scene using it / 에셋 팀 파일이 바뀌어 그 에셋을 쓰는 모든 씬에 영향이 간다 ✅
  - [정답] 편집 대상을 잘못 지정하면 남의 레이어를 수정하게 됩니다. 비파괴 협업이 깨지고 다른 씬까지 바뀝니다.
- **B.** Nothing; edits always go to the session layer anyway / 문제없다. 수정은 어차피 항상 세션 레이어로 간다
  - [오답 · 함정: 항상 세션에 쓴다] 수정은 편집 대상으로 지정된 레이어에 기록됩니다.
- **C.** The move is lost, because asset layers are read-only / 에셋 레이어는 읽기 전용이라 이동이 사라진다
  - [오답 · 함정: 남의 파일은 못 고친다] 편집 대상으로 지정하면 그 레이어에 실제로 기록됩니다. 그래서 위험합니다.
- **D.** Only the viewer cache is wrong until the stage is reloaded from disk / 스테이지를 디스크에서 다시 열 때까지 뷰어 캐시만 잘못 보인다
  - [오답 · 함정: 화면 문제] 캐시 문제가 아니라 다른 팀 파일에 데이터가 적힌 문제입니다.

<details><summary>종합 해설</summary>

정답: A. 편집 대상이 잘못되면 남의 레이어(에셋 파일)를 고치게 됩니다.  
  
왜 그런가요?  
Python API에서는 stage.SetEditTarget(layer)로 오피니언이 기록될 레이어를 정합니다. 편집 대상을 잘못 지정하면 남의 레이어를 수정하거나, 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다. 레이아웃 변경은 layout.usda에 희소 오버라이드로 적어야 합니다.  
  
기억 팁: 쓰기 전에 편집 대상부터 확인.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### 26. QM-07-026 · D2 2.6 · Intermediate · 적용 · doc-verified

You are building a gripper variant set (twoFinger, suction, magnetic) for a robot asset. What should go inside each variant?

> 로봇 에셋에 그리퍼 배리언트 세트(twoFinger, suction, magnetic)를 만들고 있습니다. 각 배리언트 안에는 무엇을 넣어야 합니까?

- **A.** A full copy of the whole robot, so each variant is complete / 각 배리언트가 완전하도록 로봇 전체 사본
  - [오답 · 함정: 통째로 넣어야 안전] 전체를 복사하면 공통 부분을 고칠 때 모든 배리언트를 고쳐야 합니다.
- **B.** Only the robot body, with grippers kept outside / 로봇 본체만 넣고 그리퍼는 밖에 둔다
  - [오답 · 함정: 안팎을 거꾸로] 모든 배리언트에 공통인 본체가 밖에, 달라지는 그리퍼가 안에 있어야 합니다.
- **C.** Nothing; variants only hold a name for the selection / 아무것도 넣지 않는다. 배리언트는 선택 이름만 가진다
  - [오답 · 함정: 배리언트 = 라벨] 배리언트 안에는 값, 자식 프림, 레퍼런스 등 어떤 오피니언이든 넣을 수 있습니다.
- **D.** Only what differs: each gripper's own geometry and settings / 달라지는 것만: 그리퍼별 형상과 설정 ✅
  - [정답] 공통 부분(본체, 장착 플랜지)은 배리언트 밖에 두고, 달라지는 그리퍼 형상만 안에 둡니다.

<details><summary>종합 해설</summary>

정답: D. 공통은 밖, 차이만 안에 둡니다.  
  
왜 그런가요?  
모든 배리언트에 공통인 내용(로봇 본체, 장착 플랜지)은 배리언트 밖에 두고, 다른 부분(그리퍼 형상)만 안에 둡니다. 각 배리언트에 전체 로봇을 복사해 넣으면 중복이 생기고 공통 부분 수정 시 모든 배리언트를 고쳐야 합니다.  
  
기억 팁: 공통은 밖, 차이는 안.  
  
다시 볼 곳: 레슨 「배리언트 세트」 6단계 '설계 원칙: 공통은 밖, 차이만 안'

</details>

### 27. QM-07-027 · D2 2.6 · Advanced · 분석 · doc-verified

The 'suction' variant contains a payload to a heavy vacuum-cup mesh. The selection is 'twoFinger', and the stage is opened with all payloads loaded. Is the cup mesh on the stage?

> 'suction' 배리언트 안에 무거운 진공 컵 메시를 가리키는 페이로드가 있습니다. 선택은 'twoFinger'이고, 스테이지는 모든 페이로드를 로드해서 열었습니다. 컵 메시가 스테이지에 있습니까?

- **A.** Yes, because LoadAll loads every payload anywhere in the file / 있다. LoadAll은 파일의 모든 페이로드를 로드한다
  - [오답 · 함정: 모두 로드 = 파일 전체] LoadAll은 합성에 참여하는 페이로드를 로드합니다. 선택되지 않은 배리언트 안은 합성되지 않습니다.
- **B.** Yes, but it is hidden until the variant changes / 있지만 배리언트가 바뀔 때까지 숨겨져 있다
  - [오답 · 함정: 숨김 상태로 존재] 선택되지 않은 배리언트의 프림은 숨겨진 것이 아니라 스테이지에 아예 없습니다.
- **C.** No; unselected variant contents, payloads too, are not composed / 없다. 선택 안 된 배리언트는 페이로드도 합성 안 된다 ✅
  - [정답] 배리언트 안에는 페이로드도 넣을 수 있지만, 선택되지 않은 배리언트의 내용은 스테이지에 나타나지 않습니다.
- **D.** No, because payloads cannot be placed inside variants / 없다. 페이로드는 배리언트 안에는 둘 수 없기 때문이다
  - [오답 · 함정: 배리언트 안 제약] 배리언트 안에는 레퍼런스, 페이로드를 포함해 어떤 오피니언이든 넣을 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 선택되지 않은 배리언트 안의 페이로드는 합성되지 않으므로 로드되지 않습니다.  
  
왜 그런가요?  
배리언트 안에는 어트리뷰트 값뿐 아니라 자식 프림, 레퍼런스, 페이로드 등 어떤 오피니언이든 넣을 수 있습니다. 하지만 선택되지 않은 배리언트의 내용은 보이지 않습니다. 그래서 suction 배리언트 안에서만 진공 컵 메시를 가져오는 설계가 가능합니다.  
  
기억 팁: 선택 안 됨 = 없음(페이로드 포함).  
  
다시 볼 곳: 레슨 「배리언트 세트」 4단계 '배리언트 안에는 무엇이든 넣을 수 있다', 5단계 '선택을 바꾸면 자식 프림 구성도 바뀐다'

</details>

### 28. QM-07-028 · D2 2.7 · Beginner · 기억 · doc-verified

During a review you must report, for one attribute, what kind of source produced its value: a default or time samples. Which Python call gives this?

> 검토 중에 어트리뷰트 하나의 값이 어떤 종류의 출처(기본값 또는 타임 샘플)에서 나왔는지 보고해야 합니다. 이를 알려 주는 Python 호출은 무엇입니까?

- **A.** attr.GetResolveInfo() ✅
  - [정답] GetResolveInfo()는 값이 기본값에서 왔는지, 타임 샘플에서 왔는지 같은 출처 종류를 알려 줍니다.
- **B.** stage.GetRootLayer()
  - [오답 · 함정: 루트 = 값의 출처] 루트 레이어 객체를 돌려줄 뿐, 특정 값의 출처 종류를 알려 주지 않습니다.
- **C.** prim.GetTypeName()
  - [오답 · 함정: 타입 = 값 정보] 프림의 타입 이름을 돌려줍니다. 어트리뷰트 값의 출처와는 관계없습니다.
- **D.** stage.Traverse()
  - [오답 · 함정: 순회 = 진단] 프림을 차례로 방문할 뿐입니다. 값의 출처 종류는 알려 주지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 출처 종류(기본값/타임 샘플)는 GetResolveInfo()로 확인합니다.  
  
왜 그런가요?  
진단 도구에는 usdview의 Layer Stack / Composition 패널과 Python의 GetPrimStack(), GetPropertyStack(), GetResolveInfo()가 있습니다. GetResolveInfo()는 값이 기본값에서 왔는지, 타임 샘플에서 왔는지 같은 출처 종류도 알려 줍니다.  
  
기억 팁: 어디서 왔나(레이어) = PropertyStack, 어떤 종류 = ResolveInfo.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구'

</details>

### 29. QM-07-029 · D2 2.7 · Intermediate · 분석 · doc-verified

Robot_09's joint limits are authored inside its payload. A script opens the stage with Usd.Stage.LoadNone and cannot find the limit attributes. What should you check first?

> Robot_09의 조인트 한계 값은 페이로드 안에 작성되어 있습니다. 스크립트가 Usd.Stage.LoadNone으로 스테이지를 열었더니 한계 어트리뷰트를 찾지 못합니다. 무엇부터 확인해야 합니까?

- **A.** Whether a stronger layer deleted the limits / 더 강한 레이어가 한계 값을 지웠는지
  - [오답 · 함정: 항상 더 강한 값 탓] 페이로드를 로드하지 않았다면 그 안의 오피니언은 처음부터 합성되지 않습니다.
- **B.** Whether the limits should be stored as metadata instead / 한계 값을 메타데이터로 옮겨 저장해야 하는지 여부
  - [오답 · 함정: 저장 위치를 바꾼다] 어트리뷰트에 둔 것은 맞습니다. 문제는 그 데이터가 로드되었는지입니다.
- **C.** Whether the payload is loaded, e.g. stage.Load() / 페이로드 로드 여부(stage.Load()) ✅
  - [정답] 진단 순서의 '로드 상태' 단계입니다. LoadNone으로 열면 페이로드 안의 오피니언이 보이지 않으므로 필요한 경로를 Load합니다.
- **D.** Whether the file was saved as .usda / 파일이 .usda로 저장되었는지
  - [오답 · 함정: 포맷 문제] 인코딩은 내용과 로드 여부에 영향을 주지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 오피니언이 언로드된 페이로드 안에 있지 않은지 확인합니다.  
  
왜 그런가요?  
보이지 않는 오피니언을 진단할 때 로드 상태 단계에서는 '오피니언이 언로드된 페이로드 안에 있지 않은가?'를 확인합니다. LoadNone으로 열었다면 stage.Load('/Cell/Robot_09')처럼 필요한 것만 로드합니다.  
  
기억 팁: 안 보이면: 로드됐나?  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 3단계 '로드 상태와 배리언트'

</details>

### 30. QM-07-030 · D3 3.1 · Beginner · 이해 · doc-verified

Each workstream (layout, lighting, simulation setup) gets its own sublayer in shot.usda. Why does this let the teams work in parallel?

> shot.usda에서 각 워크스트림(레이아웃, 조명, 시뮬레이션 설정)이 자기 서브레이어를 하나씩 가집니다. 이것이 팀들의 병렬 작업을 가능하게 하는 이유는 무엇입니까?

- **A.** Sublayers lock the stage so that only one team can edit at any time / 서브레이어가 스테이지를 잠가 한 번에 한 팀만 편집하게 한다
  - [오답 · 함정: 잠금으로 순서 정하기] 잠금은 병렬 작업이 아니라 순차 작업입니다. 서브레이어에는 그런 잠금이 없습니다.
- **B.** USD automatically merges conflicting edits made inside one shared file / USD가 공유 파일 하나 안의 충돌하는 수정을 자동으로 병합한다
  - [오답 · 함정: USD가 병합해 준다] USD는 한 파일 안의 동시 수정을 병합하지 않습니다. 파일을 나누는 것이 핵심입니다.
- **C.** Each team writes only its own layer, so no one overwrites another team's file / 각 팀이 자기 레이어에만 쓰므로 다른 팀의 파일을 덮어쓰지 않는다 ✅
  - [정답] 여러 팀이 각자 레이어에 작성하므로 서로의 파일을 덮어쓰지 않고 병렬로 작업할 수 있습니다.
- **D.** Each sublayer holds a private copy of the whole scene for its own team / 각 서브레이어가 팀 전용으로 씬 전체의 사본을 가진다
  - [오답 · 함정: 레이어 = 사본] 서브레이어는 자기 팀이 바꾸는 오피니언만 담습니다. 씬 전체를 복사하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 팀마다 자기 서브레이어에만 쓰므로 서로의 파일을 덮어쓰지 않고 병렬 작업이 가능합니다.  
  
왜 그런가요?  
워크스트림마다 서브레이어를 하나씩 둡니다. 예: shot.usda의 subLayers = [sim_setup.usda, lighting.usda, layout.usda]. 각 팀은 자기 레이어에만 작성하므로 서로의 파일을 덮어쓰지 않고 병렬로 작업할 수 있습니다. 충돌하는 값은 레이어 순서(앞이 강함)로 정해집니다.  
  
기억 팁: 팀마다 파일 하나 = 동시에 작업.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### 31. QM-07-031 · D3 3.1 · Intermediate · 적용 · doc-verified

When the simulation setup team and the layout team author the same property, the simulation values must win. shot.usda lists both as sublayers. Where should sim_setup.usda go?

> 시뮬레이션 설정팀과 레이아웃팀이 같은 프로퍼티를 작성하면 시뮬레이션 값이 이겨야 합니다. shot.usda는 두 파일을 서브레이어로 나열합니다. sim_setup.usda는 어디에 두어야 합니까?

- **A.** Before layout.usda in subLayers, the stronger position / subLayers에서 layout.usda보다 앞, 더 강한 위치 ✅
  - [정답] 서브레이어 목록은 앞쪽이 더 강합니다. 충돌 시 이겨야 할 작업을 앞에 둡니다.
- **B.** After layout.usda in subLayers, since later entries are stronger / subLayers에서 layout.usda 뒤. 뒤에 있는 항목이 더 강하기 때문
  - [오답 · 함정: 나중 = 강함] 서브레이어 목록은 앞(위)에 있는 레이어가 더 강합니다. 뒤에 두면 레이아웃 값이 이깁니다.
- **C.** Anywhere in subLayers, since the order has no effect on values / subLayers 어디든 상관없다. 순서는 값에 영향을 주지 않는다
  - [오답 · 함정: 순서 무관] 같은 프로퍼티에 오피니언이 겹치면 서브레이어 순서가 어떤 값이 이길지 정합니다.
- **D.** Inside a variant set, so the simulation team can select it / 시뮬레이션팀이 선택할 수 있게 배리언트 세트 안에 넣는다
  - [오답 · 함정: 팀 = 배리언트] 배리언트는 대안 중 하나를 고르는 장치입니다. 두 팀의 작업은 동시에 필요하므로 레이어로 나눕니다.

<details><summary>종합 해설</summary>

정답: A. 충돌 시 이겨야 할 워크스트림의 서브레이어를 목록 앞(더 강한 위치)에 둡니다.  
  
왜 그런가요?  
워크스트림마다 서브레이어를 하나씩 두고, 충돌할 때 이겨야 할 작업을 앞에 둡니다. 예를 들어 subLayers = [sim_setup.usda, lighting.usda, layout.usda]이면 sim_setup.usda가 가장 강합니다. 각 팀이 자기 레이어에만 쓰므로 병렬 작업도 가능합니다.  
  
기억 팁: 서브레이어는 앞이 강하다.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### 32. QM-07-032 · D3 3.2 · Beginner · 이해 · doc-verified

In one workflow diagram, a teammate draws both 'who hands what to whom' and 'which layer references which layer' with the same kind of arrow. What is the better practice?

> 한 워크플로 다이어그램에서 동료가 '누가 누구에게 무엇을 넘기는가'와 '어떤 레이어가 어떤 레이어를 레퍼런스하는가'를 같은 종류의 화살표로 그렸습니다. 더 좋은 방법은 무엇입니까?

- **A.** Keep only data flow arrows, since composition happens automatically / 컴포지션은 자동으로 일어나므로 데이터 흐름 화살표만 남긴다
  - [오답 · 함정: 컴포지션은 몰라도 된다] 어떤 레이어가 어떤 레이어를 레퍼런스하는지도 중요한 설계 정보입니다. 따로 그려 둡니다.
- **B.** Keep them merged, since both describe exactly the same relationship / 둘은 완전히 같은 관계를 나타내므로 합친 그대로 둔다
  - [오답 · 함정: 둘은 같은 관계] 데이터 흐름은 사람과 툴 사이의 전달이고, 컴포지션은 레이어 사이의 구성입니다. 같은 관계가 아닙니다.
- **C.** Keep only composition arrows, since data flow is implied by them / 데이터 흐름은 저절로 드러나므로 컴포지션 화살표만 남긴다
  - [오답 · 함정: 컴포지션에서 흐름이 보인다] 레이어 구성만으로는 누가 내보내고 누가 검토하는지 알 수 없습니다.
- **D.** Draw data flow and composition relations separately / 데이터 흐름과 컴포지션 관계를 분리해서 그린다 ✅
  - [정답] 두 관계는 서로 다른 관계입니다. 한 그림에 섞으면 혼란스러우므로 분리해서 그립니다.

<details><summary>종합 해설</summary>

정답: D. 데이터 흐름과 컴포지션 관계는 다른 관계이므로 분리해서 그립니다.  
  
왜 그런가요?  
데이터 흐름은 누가 무엇을 넘기는가이고, 컴포지션 관계는 어떤 레이어가 어떤 레이어를 레퍼런스하는가입니다. 서로 다른 관계를 한 그림에 섞으면 혼란스러우므로 분리해서 그리는 것이 좋습니다.  
  
기억 팁: 넘기는 흐름 ≠ 합치는 구조.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 5단계 '데이터 흐름과 컴포지션 관계는 분리'

</details>

### 33. QM-07-033 · D3 3.2 · Intermediate · 분석 · doc-verified

The CAD export step will change how joints are written. Following good workflow-diagram practice, who should be notified and re-checked first?

> CAD 내보내기 단계가 조인트를 기록하는 방식을 바꿀 예정입니다. 좋은 워크플로 다이어그램 방식에 따르면 누구에게 먼저 알리고 다시 검사해야 합니까?

- **A.** The final customer, since they see the delivered result at the end / 최종 결과를 마지막에 보는 고객
  - [오답 · 함정: 끝이 먼저] 고객은 여러 단계 뒤에 있습니다. 바로 다음 단계에서 먼저 문제가 드러납니다.
- **B.** The immediate downstream consumer along the arrow / 화살표를 따라 바로 다음에 있는 소비자 ✅
  - [정답] 상위 단계가 바뀌면 화살표를 따라 바로 다음 소비자가 가장 먼저 영향을 받습니다. 그 소비자에게 먼저 알리고 다시 검사합니다.
- **C.** Nobody until the next quarterly pipeline review meeting / 다음 분기 파이프라인 검토 회의 전까지는 아무에게도 알리지 않는다
  - [오답 · 함정: 나중에 모아서] 알리지 않으면 하위 단계가 조용히 깨집니다. 바뀌는 즉시 다음 소비자에게 알립니다.
- **D.** Only the CAD team itself, since it owns the export change / 변경을 맡은 CAD 팀 자신에게만 알린다
  - [오답 · 함정: 바꾼 팀만 알면 된다] 영향을 받는 쪽은 산출물을 받는 소비자입니다. 생산자만 알아서는 소용이 없습니다.

<details><summary>종합 해설</summary>

정답: B. 상위 단계가 바뀌면 화살표를 따라 바로 다음 소비자에게 먼저 알리고 다시 검사합니다.  
  
왜 그런가요?  
워크플로 다이어그램에는 생산자, 산출물, 소비자, 검사, 소유자를 표시합니다. 상위 단계가 바뀌면 화살표를 따라 바로 다음 소비자가 가장 먼저 영향을 받으므로, 그 소비자에게 먼저 알리고 검사를 다시 실행합니다.  
  
기억 팁: 변경은 화살표 한 칸 아래부터.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### 34. QM-07-034 · D3 3.3 · Beginner · 기억 · doc-verified

An asset has three kinds of names. Which one tells you which release you have, such as v1.4.0?

> 에셋에는 세 종류의 이름이 있습니다. v1.4.0처럼 어떤 릴리스인지 알려 주는 것은 무엇입니까?

- **A.** The asset identity name, such as GripperTwoFinger in the library / 라이브러리의 GripperTwoFinger 같은 에셋 정체성 이름
  - [오답 · 함정: 정체성 = 버전] 정체성은 이것이 무엇인가를 나타냅니다. 같은 에셋의 여러 버전이 같은 정체성을 가집니다.
- **B.** The prim name, written as Robot_v1_4_0 in the scene hierarchy / 씬 계층에 Robot_v1_4_0처럼 적은 프림 이름
  - [오답 · 함정: 이름에 버전] 프림 이름에 버전을 넣으면 버전업마다 경로가 바뀌어 오버라이드가 깨집니다.
- **C.** The scene placement path, such as /Cell/Robot_03/Gripper / /Cell/Robot_03/Gripper 같은 씬 배치 경로
  - [오답 · 함정: 경로 = 버전] 씬 배치는 씬 어디에 놓였는가를 나타낼 뿐입니다. 버전 정보가 아닙니다.
- **D.** The release identifier, kept in assetInfo or version control / assetInfo나 버전 관리 시스템에 기록하는 릴리스 식별자 ✅
  - [정답] 릴리스 식별자는 어떤 버전인가를 나타내며, assetInfo나 버전 관리 시스템에 기록합니다.

<details><summary>종합 해설</summary>

정답: D. 버전은 릴리스 식별자로, assetInfo나 버전 관리 시스템에 기록합니다.  
  
왜 그런가요?  
에셋 이름은 세 가지로 구분합니다. 정체성(identity)은 이것이 무엇인가(GripperTwoFinger), 씬 배치(placement)는 어디에 놓였는가(/Cell/Robot_03/Gripper), 릴리스 식별자(release)는 어떤 버전인가(v1.4.0)입니다. 버전 번호는 프림 이름에 넣지 않습니다.  
  
기억 팁: 무엇·어디·몇 번째 = 정체성·배치·릴리스.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기'

</details>

### 35. QM-07-035 · D3 3.3 · Advanced · 분석 · doc-verified

The asset team renames the child prim Gripper to EndEffector. The layout layer still has over "Robot" { over "Gripper" { ... } }. The shot opens without any error. What actually happened to the layout overrides?

> 에셋팀이 자식 프림 Gripper의 이름을 EndEffector로 바꿨습니다. 레이아웃 레이어에는 여전히 over "Robot" { over "Gripper" { ... } }가 있습니다. 샷은 오류 없이 열립니다. 레이아웃 오버라이드는 실제로 어떻게 되었습니까?

- **A.** USD followed the rename and moved them onto EndEffector automatically / USD가 이름 변경을 따라가 EndEffector로 자동으로 옮겼다
  - [오답 · 함정: 이름 변경 추적] USD는 이름 변경을 추적하지 않습니다. 오버라이드는 적힌 경로 그대로 남습니다.
- **B.** They no longer apply to any real prim and are silently ignored / 더 이상 실제 프림에 적용되지 않고 조용히 무시된다 ✅
  - [정답] 프림 경로는 인터페이스입니다. 이름이 바뀌면 경로 기반 오버라이드가 갈 곳을 잃고, 오류 없이 무시되는 경우가 많습니다.
- **C.** They created a new, fully defined Gripper prim next to EndEffector / EndEffector 옆에 완전히 정의된 새 Gripper 프림을 만들었다
  - [오답 · 함정: over = def] over는 프림을 정의하지 않습니다. 형상도 타입도 없는 빈 껍데기일 뿐입니다.
- **D.** The stage refused to compose until the paths matched once again / 경로가 다시 맞을 때까지 스테이지가 합성을 거부했다
  - [오답 · 함정: 오류로 알려 준다] 문제는 오류가 나지 않는다는 점입니다. 그래서 더 찾기 어렵습니다.

<details><summary>종합 해설</summary>

정답: B. 프림 이름을 바꾸면 경로 기반 오버라이드가 조용히 적용되지 않게 됩니다.  
  
왜 그런가요?  
에셋의 프림 경로는 다른 팀이 의존하는 인터페이스입니다. Gripper를 EndEffector로 이름만 바꿔도 over "Gripper" 오버라이드는 더 이상 아무 프림에도 적용되지 않고, 오류 없이 조용히 무시되는 경우가 많습니다. 공개 경로는 안정적으로 유지해야 합니다.  
  
기억 팁: 경로 = 약속, 바꾸면 조용히 깨진다.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 1단계 '프림 경로는 인터페이스다'

</details>

### 36. QM-07-036 · D3 3.4 · Beginner · 이해 · doc-verified

A reviewer wants to reopen exactly the scene shown at last week's customer review. Which asset path style supports this?

> 리뷰 담당자가 지난주 고객 리뷰에서 보여 준 장면을 그대로 다시 열고 싶어 합니다. 이를 가능하게 하는 에셋 경로 방식은 무엇입니까?

- **A.** Relative paths only, since they never change meaning / 의미가 바뀌지 않는 상대 경로만 쓰는 방식
  - [오답 · 함정: 상대 경로 = 재현] 상대 경로는 이식성에 좋지만, 가리키는 파일 내용이 바뀌면 재현할 수 없습니다.
- **B.** Floating paths, such as robot/latest/robot.usd / robot/latest/robot.usd 같은 유동 경로
  - [오답 · 함정: 최신이 정답] 유동 경로는 시간이 지나면 다른 내용을 가리킵니다. 지난주 장면이 아니라 오늘의 최신본이 열립니다.
- **C.** Pinned paths, such as robot/v1.4.0/robot.usd / robot/v1.4.0/robot.usd 같은 고정 경로 ✅
  - [정답] 고정(pinned) 경로는 시간이 지나도 같은 내용을 가리키므로 과거 장면을 재현할 수 있습니다.
- **D.** Absolute paths on the reviewer's own workstation disk / 리뷰 담당자 PC 디스크의 절대 경로
  - [오답 · 함정: 내 PC면 그대로] 절대 경로는 다른 환경에서 깨지고, 파일 내용이 바뀌는 것도 막지 못합니다.

<details><summary>종합 해설</summary>

정답: C. 과거 장면 재현에는 고정(pinned) 경로나 식별자를 씁니다.  
  
왜 그런가요?  
robot/latest/robot.usd 같은 유동(floating) 경로는 편하지만 시간이 지나면 같은 경로가 다른 내용을 가리킵니다. 지난주 리뷰 장면을 그대로 다시 열려면 robot/v1.4.0/robot.usd처럼 고정된 경로나 식별자를 써야 합니다.  
  
기억 팁: 편의 = latest, 재현 = 버전 고정.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 2단계 '재현: 고정(pinned) 경로'

</details>

### 37. QM-07-037 · D3 3.4 · Intermediate · 분석 · doc-verified

A team renames finished files to robot_approved.usd and calls this their approval record. What is still missing?

> 한 팀이 완성된 파일 이름을 robot_approved.usd로 바꾸고 이것을 승인 기록이라고 부릅니다. 무엇이 여전히 빠져 있습니까?

- **A.** A record of who approved which version, and when / 누가, 언제, 어떤 버전을 승인했는지에 대한 기록 ✅
  - [정답] 파일 이름에 _approved를 붙이는 것은 승인 기록이 아닙니다. 누가, 언제, 어떤 버전을 승인했는지가 남아야 합니다.
- **B.** A second copy named robot_approved_final.usd for safety / 안전을 위해 robot_approved_final.usd라는 두 번째 사본
  - [오답 · 함정: 이름을 더 붙인다] 이름을 늘려도 누가 언제 승인했는지는 여전히 알 수 없습니다.
- **C.** A USDZ package that wraps the approved file for delivery / 승인된 파일을 전달용으로 감싸는 USDZ 패키지
  - [오답 · 함정: 패키지 = 승인] USDZ는 전달용 묶음일 뿐, 승인 정보를 담지 않습니다.
- **D.** A custom metadata key whose name is spelled exactly approved / 이름이 정확히 approved인 커스텀 메타데이터 키
  - [오답 · 함정: 키 이름이 핵심] 키 이름보다 승인한 사람, 시점, 버전이 기록되는지가 중요합니다.

<details><summary>종합 해설</summary>

정답: A. _approved라는 이름은 승인 기록이 아니며, 누가·언제·어떤 버전을 승인했는지 기록해야 합니다.  
  
왜 그런가요?  
파일 이름에 _approved를 붙이면 승인된 것처럼 보이지만, 누가 언제 어떤 버전을 승인했는지는 알 수 없습니다. 재현과 추적을 위해서는 승인한 사람, 시점, 정확한 버전이 기록되어야 합니다.  
  
기억 팁: 이름표 ≠ 승인 기록.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 5단계 '에셋 해석기와 승인 기록'

</details>

### 38. QM-07-038 · D3 3.5 · Intermediate · 적용 · doc-verified

Your simulator, validator and review tool must all read sss:reachLimitM with the same meaning, so a teammate writes a custom schema. They expect every application to understand it right away. What is still needed?

> 시뮬레이터, 검증 툴, 리뷰 툴이 모두 sss:reachLimitM을 같은 의미로 읽어야 해서 동료가 커스텀 스키마를 만들었습니다. 동료는 모든 애플리케이션이 바로 그 의미를 이해할 것으로 기대합니다. 무엇이 여전히 필요합니까?

- **A.** Adding the schema name to the display name of every prim / 모든 프림의 표시 이름에 스키마 이름을 붙인다
  - [오답 · 함정: 이름에 적으면 된다] 표시 이름은 사람을 위한 라벨입니다. 앱이 스키마를 이해하게 만들지 않습니다.
- **B.** Nothing; defining a schema makes every application understand it / 필요 없다. 스키마를 정의하면 모든 애플리케이션이 이해한다
  - [오답 · 함정: 스키마 = 자동 이해] 스키마는 이름, 타입, 폴백 값을 정의할 뿐입니다. 소비자 쪽 구현은 따로 필요합니다.
- **C.** Converting the schema into metadata so that all apps can read it / 모든 앱이 읽을 수 있도록 스키마를 메타데이터로 바꾼다
  - [오답 · 함정: 메타데이터면 다 읽는다] 메타데이터로 바꿔도 의미를 해석하는 로직이 없으면 같은 결과입니다.
- **D.** Each consumer installs the schema plugin and adds reading logic / 각 소비자가 스키마 플러그인을 설치하고 해석 로직을 구현한다 ✅
  - [정답] 스키마를 만들었다고 다른 앱이 저절로 의미를 이해하지는 않습니다. 각 소비자가 플러그인을 설치하고 해석 로직을 구현해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 커스텀 스키마를 만들어도 각 소비자가 플러그인을 설치하고 해석 로직을 구현해야 합니다.  
  
왜 그런가요?  
여러 소비자가 같은 의미로 데이터를 읽어야 하면 커스텀 스키마를 고려합니다. 하지만 스키마를 만들었다고 다른 애플리케이션이 자동으로 그 의미를 이해하지는 않습니다. 각 소비자가 스키마 플러그인을 설치하고 해석 로직을 구현해야 하며, 배포·버전 관리·문서화 책임도 생깁니다.  
  
기억 팁: 스키마 = 약속, 읽는 쪽도 준비해야.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 4단계 '스키마에는 책임이 따른다'

</details>

### 39. QM-07-039 · D3 3.6 · Intermediate · 이해 · doc-verified

A shot opens correctly on the author's machine but appears tilted and 100 times too small at a partner studio. No files are missing. Which kind of dependency was most likely left undocumented?

> 어떤 샷이 작성자 PC에서는 제대로 열리지만, 협력 스튜디오에서는 기울어지고 100배 작게 보입니다. 빠진 파일은 없습니다. 기록되지 않은 의존성은 어떤 종류일 가능성이 가장 큽니까?

- **A.** Asset dependencies, because a texture path must be broken / 에셋 의존성. 텍스처 경로가 깨졌기 때문
  - [오답 · 함정: 텍스처가 원인] 텍스처가 깨지면 색이나 무늬가 틀립니다. 크기와 기울기는 바뀌지 않습니다.
- **B.** Layer dependencies, because a sublayer file must be missing / 레이어 의존성. 서브레이어 파일이 빠졌기 때문
  - [오답 · 함정: 모양이 틀리면 파일 누락] 빠진 파일이 없다고 했습니다. 크기와 기울기 문제는 단위·축 가정에서 옵니다.
- **C.** Application assumptions such as metersPerUnit and upAxis / metersPerUnit·upAxis 같은 애플리케이션 가정 ✅
  - [정답] 단위와 축은 애플리케이션 가정에 속하는 의존성입니다. 파일이 모두 있어도 이 가정이 다르면 크기와 방향이 어긋납니다.
- **D.** Version dependencies, because the partner has an older release / 버전 의존성. 협력사가 예전 릴리스를 갖고 있기 때문이다
  - [오답 · 함정: 버전 차이] 버전이 달라도 보통 크기가 정확히 100배 바뀌지는 않습니다. 단위 가정을 먼저 봅니다.

<details><summary>종합 해설</summary>

정답: C. 단위(metersPerUnit)와 축(upAxis)은 애플리케이션 가정 의존성이며 핸드오프 때 명시해야 합니다.  
  
왜 그런가요?  
의존성은 네 종류입니다. 레이어 의존성(서브레이어, 레퍼런스, 페이로드), 에셋 의존성(텍스처, 셰이더 파일), 버전 의존성(어떤 릴리스 기준인가), 애플리케이션 가정(단위, 축, 필요한 스키마·플러그인, 렌더러)입니다. 크기와 방향이 어긋나면 애플리케이션 가정을 먼저 의심합니다.  
  
기억 팁: 크기·방향이 틀리면 단위·축 가정.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 40. QM-07-040 · D3 3.6 · Intermediate · 적용 · doc-verified

In v1.4 the robot mesh topology changed. The sensor-mount offset check passed on v1.3. A teammate says the v1.3 approval still applies because the work ran in parallel. What is right?

> v1.4에서 로봇 메시의 토폴로지가 바뀌었습니다. 센서 마운트 오프셋 검사는 v1.3에서 통과했습니다. 동료는 작업을 병렬로 했으니 v1.3 승인이 그대로 유효하다고 말합니다. 무엇이 맞습니까?

- **A.** Keep the approval, because parallel work keeps old checks valid / 승인을 유지한다. 병렬 작업이면 예전 검사도 유효하다
  - [오답 · 함정: 병렬 = 승인 유지] 병렬 작업을 했다고 해서 예전 승인이 새 입력에도 적용되는 것은 아닙니다.
- **B.** Rerun the checks that depend on that mesh, like sensor mounts / 센서 마운트처럼 그 메시에 기대는 검사를 다시 실행한다 ✅
  - [정답] 토폴로지가 바뀌면 그 메시에 맞춰 작성된 UV, 스키닝, 충돌체, 센서 마운트 검사가 다시 필요할 수 있습니다.
- **C.** Keep the approval, because topology never affects any checks / 승인을 유지한다. 토폴로지는 어떤 검사에도 영향을 주지 않는다
  - [오답 · 함정: 토폴로지는 무관] 정점 구조가 바뀌면 그 위에 만든 데이터와 검사 결과가 달라질 수 있습니다.
- **D.** Delete v1.4 and forbid any topology change from now on / v1.4를 지우고 앞으로 토폴로지 변경을 금지한다
  - [오답 · 함정: 변경 금지] 변경을 영원히 막는 것은 좋은 방법이 아닙니다. 입력이 바뀌면 관련 검사를 다시 실행합니다.

<details><summary>종합 해설</summary>

정답: B. 상위 에셋이 바뀌면 그 변경에 기대는 검사를 다시 실행해야 합니다.  
  
왜 그런가요?  
상위 에셋이 바뀌었는데 하위 승인이 그대로 유효하다고 착각하는 것이 가장 흔한 함정입니다. 로봇 메시의 토폴로지(정점 구조)가 바뀌면 그 메시에 맞춘 UV, 스키닝, 충돌체, 센서 마운트 오프셋 검사가 다시 필요할 수 있습니다. 입력이 바뀌면 관련 검사를 다시 실행하는 것이 원칙입니다.  
  
기억 팁: 입력이 바뀌면 승인도 다시.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 3단계 '가장 흔한 함정: 예전 승인이 그대로 유효하다는 착각'

</details>

### 41. QM-07-041 · D3 3.7 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
print(UsdGeom.GetStageMetersPerUnit(stage),
      UsdGeom.GetStageUpAxis(stage))
```

- **A.** 0.01 Z
  - [오답 · 함정: 축 기본은 Z] 축의 폴백은 Y입니다. Z-up이 필요하면 직접 작성해야 합니다.
- **B.** 1.0 Z
  - [오답 · 함정: 미터·Z-up이 기본] 많은 로봇 파이프라인이 미터·Z-up을 쓰지만, 작성하지 않았을 때의 폴백은 0.01과 Y입니다.
- **C.** 1.0 Y
  - [오답 · 함정: 단위 기본은 미터] 단위의 폴백은 1.0(미터)이 아니라 0.01(센티미터)입니다.
- **D.** 0.01 Y ✅
  - [정답] metersPerUnit와 upAxis를 작성하지 않으면 폴백 값인 0.01(센티미터)과 Y가 쓰입니다.

<details><summary>종합 해설</summary>

정답: D. 작성하지 않은 metersPerUnit와 upAxis는 각각 0.01과 Y로 해석됩니다.  
  
왜 그런가요?  
에셋 가이드라인은 metersPerUnit와 upAxis를 명시하도록 요구합니다. 작성하지 않으면 각각 0.01, Y가 폴백으로 쓰이므로, 미터·Z-up을 기대하는 파이프라인에서는 크기와 방향이 어긋납니다. 그래서 계약에 단위와 축을 적고 자동 검사로 확인합니다.  
  
기억 팁: 안 적으면 0.01·Y.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조'

</details>

### 42. QM-07-042 · D3 3.8 · Advanced · 분석 · doc-verified

After switching heavy parts to payloads, a team's 10-prim test scene opens five times faster. They plan to promise the same gain for the 40,000-prim factory scene. What should they do first?

> 무거운 부품을 페이로드로 바꾼 뒤, 한 팀의 프림 10개짜리 테스트 씬이 다섯 배 빨리 열립니다. 팀은 프림 40,000개짜리 공장 씬에서도 같은 효과를 약속하려 합니다. 먼저 무엇을 해야 합니까?

- **A.** Promise the gain, because payload speedups scale linearly / 약속한다. 페이로드의 속도 향상은 규모에 비례하기 때문
  - [오답 · 함정: 효과는 그대로 커진다] 실제 씬은 구조와 병목이 다를 수 있습니다. 측정 없이 약속하면 과장이 됩니다.
- **B.** Measure again on a representative scene close to real scale / 실제 규모에 가까운 대표 씬에서 다시 측정한다 ✅
  - [정답] 작은 테스트 씬에서의 개선이 실제 씬에서도 나타난다는 보장은 없습니다. 대표성 있는 씬에서 다시 측정합니다.
- **C.** Switch every reference in the factory to a payload right away / 공장 씬의 모든 레퍼런스를 즉시 페이로드로 바꾼다
  - [오답 · 함정: 많이 바꿀수록 좋다] 병목을 확인하지 않고 일괄 변경하면 효과를 알 수 없고 불필요한 작업이 생길 수 있습니다.
- **D.** Report the test-scene number, since it was measured honestly / 정직하게 측정했으니 테스트 씬 수치를 그대로 보고한다
  - [오답 · 함정: 측정했으니 충분] 정직한 수치라도 대표성이 없으면 공장 씬의 효과를 말해 주지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 변경 효과는 실제 규모에 가까운 대표 씬에서 다시 측정해 확인합니다.  
  
왜 그런가요?  
먼저 병목을 측정하고 맞는 기능을 고른 뒤, 변경 후에는 대표성 있는 씬(실제 규모와 비슷한 씬)에서 다시 측정해 효과를 확인합니다. 작은 테스트 씬에서의 개선이 실제 씬에서도 나타난다는 보장은 없습니다.  
  
기억 팁: 작은 씬의 숫자는 약속이 아니다.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 6단계 '대표 씬에서 다시 측정'

</details>

### 43. QM-07-043 · D4 4.1 · Beginner · 이해 · doc-verified

You are explaining OpenUSD's value to a business manager. Which outcome is best matched to that stakeholder?

> 경영 관리자에게 OpenUSD의 가치를 설명하고 있습니다. 이 이해관계자에게 가장 잘 맞는 결과는 무엇입니까?

- **A.** Less lock-in to one vendor through standard-based data / 표준 기반 데이터로 특정 벤더 종속이 줄어든다 ✅
  - [정답] 표준 기반 데이터가 특정 벤더 종속을 줄인다는 결과는 관리자가 관심을 갖는 결과입니다.
- **B.** Fewer overwrite conflicts when several engineers edit at once / 여러 엔지니어가 동시에 편집할 때 덮어쓰기 충돌이 줄어든다
  - [오답 · 함정: 모든 결과는 모두에게 같다] 이 결과는 엔지니어에게 가장 와닿는 결과입니다. 관리자에게는 벤더 종속 감소가 맞습니다.
- **C.** Memory savings when the same fixture is placed many times / 같은 설비를 여러 번 배치할 때 메모리가 절약된다
  - [오답 · 함정: 기술 효과 = 경영 가치] 메모리 절감은 시뮬레이션 담당에게 맞는 결과입니다.
- **D.** Fewer conversion steps between the tools in the pipeline / 파이프라인 툴 사이의 변환 단계가 줄어든다
  - [오답 · 함정: 파이프라인 결과 = 경영 결과] 변환 단계 감소는 파이프라인 담당에게 가장 잘 맞습니다.

<details><summary>종합 해설</summary>

정답: A. 관리자에게는 표준 기반 데이터로 인한 벤더 종속 감소로 설명합니다.  
  
왜 그런가요?  
OpenUSD의 가치는 기능 목록이 아니라 누구에게 어떤 관찰 가능한 결과가 생기는가로 설명합니다. 엔지니어는 덮어쓰기 충돌 감소, 시뮬레이션 담당은 메모리 절감과 일괄 업데이트, 파이프라인 담당은 변환 단계 감소, 관리자는 특정 벤더 종속 감소에 관심이 있습니다.  
  
기억 팁: 듣는 사람마다 결과가 다르다.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 1단계 '기능이 아니라 결과로', 3단계 '파이프라인 담당과 관리자'

</details>

### 44. QM-07-044 · D4 4.1 · Intermediate · 분석 · doc-verified

A proposal says, 'OpenUSD will cut our handoff time by 40%.' It says nothing about whether each tool supports the needed features, whether training is needed, or what converters remain to be built. What is the main weakness?

> 어떤 제안서에 'OpenUSD로 핸드오프 시간을 40% 줄인다'고 적혀 있습니다. 각 툴이 필요한 기능을 지원하는지, 교육이 필요한지, 어떤 변환기를 더 만들어야 하는지는 없습니다. 가장 큰 약점은 무엇입니까?

- **A.** It should report converted files instead of handoff time / 핸드오프 시간 대신 변환한 파일 수를 보고해야 한다
  - [오답 · 함정: 활동 지표가 안전] 변환한 파일 수는 활동 지표이지 결과가 아닙니다.
- **B.** 40% is too small; the proposal should claim a bigger gain / 40%는 너무 작다. 더 큰 효과를 주장해야 한다
  - [오답 · 함정: 숫자가 클수록 설득력] 숫자를 키우면 과장이 더 커질 뿐입니다. 빠진 전제를 채우는 것이 먼저입니다.
- **C.** It should list OpenUSD features instead of an outcome number / 결과 수치 대신 OpenUSD 기능 목록을 적어야 한다
  - [오답 · 함정: 기능 목록이 정답] 가치는 기능이 아니라 결과로 설명합니다. 문제는 결과 문장에 전제가 없다는 점입니다.
- **D.** It omits premises and remaining work, so it overpromises / 전제와 남은 작업이 빠져 과장된 약속이 된다 ✅
  - [정답] 전제(툴 지원, 교육)와 남은 통합 작업(변환기, 검증 스크립트)을 빼면 과장된 약속이 됩니다.

<details><summary>종합 해설</summary>

정답: D. 효과를 약속할 때는 전제와 남은 통합 작업을 함께 적어야 과장되지 않습니다.  
  
왜 그런가요?  
가치 제안에는 결과와 함께 전제(각 툴이 필요한 기능을 지원하는가, 교육이 필요한가)와 남은 통합 작업(변환기, 검증 스크립트 등)을 적어야 합니다. 이것을 빼면 과장된 약속이 됩니다. 효과는 증명된 사실이 아니라 검증할 가설입니다.  
  
기억 팁: 결과 + 전제 + 남은 일.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 4단계 '전제와 남은 작업도 함께'

</details>

### 45. QM-07-045 · D4 4.2 · Beginner · 기억 · doc-verified

In Hydra, which component hands USD stage data to Hydra?

> Hydra에서 USD 스테이지 데이터를 Hydra에 넘겨주는 구성 요소는 무엇입니까?

- **A.** HdEmbree, acting as the scene delegate here / 여기서 씬 델리게이트 역할을 하는 HdEmbree
  - [오답 · 함정: 렌더러가 데이터를 넘긴다] HdEmbree는 OpenUSD에 들어 있는 렌더 델리게이트 예제입니다.
- **B.** Storm, acting as the render index of Hydra / Hydra의 렌더 인덱스 역할을 하는 Storm
  - [오답 · 함정: Storm = Hydra 전체] Storm은 렌더 델리게이트 하나입니다. 렌더 인덱스도, 씬 델리게이트도 아닙니다.
- **C.** UsdImaging, acting as the scene delegate / 씬 델리게이트 역할을 하는 UsdImaging ✅
  - [정답] 씬 델리게이트는 장면 정보를 Hydra가 이해하는 형태로 넘겨주며, USD 스테이지는 UsdImaging이 이 역할을 합니다.
- **D.** The render delegate, reading layers directly / 레이어를 직접 읽는 렌더 델리게이트
  - [오답 · 함정: 렌더러가 레이어를 읽는다] 렌더 델리게이트는 렌더 인덱스와 씬 델리게이트에서 정보를 받아 이미지를 만듭니다.

<details><summary>종합 해설</summary>

정답: C. USD 스테이지의 씬 델리게이트는 UsdImaging입니다.  
  
왜 그런가요?  
Hydra는 씬 델리게이트, 렌더 인덱스, 렌더 델리게이트로 이루어집니다. 씬 델리게이트는 장면 정보를 Hydra가 이해하는 형태로 넘겨주고, USD 스테이지는 UsdImaging이 이 역할을 합니다. 렌더 인덱스는 변경 사항과 그릴 대상을 관리하고, 렌더 델리게이트가 실제 이미지를 만듭니다.  
  
기억 팁: USD → UsdImaging(씬 델리게이트) → 렌더 인덱스 → 렌더 델리게이트.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### 46. QM-07-046 · D4 4.2 · Intermediate · 기억 · doc-verified

Besides Storm, which render delegates ship with OpenUSD as implementation examples?

> Storm 외에 OpenUSD에 구현 예제로 들어 있는 렌더 델리게이트는 무엇입니까?

- **A.** UsdImaging and UsdShade / UsdImaging과 UsdShade
  - [오답 · 함정: Usd 이름이면 렌더러] UsdImaging은 씬 델리게이트, UsdShade는 재질 스키마 영역입니다.
- **B.** HdEmbree and HdTiny / HdEmbree와 HdTiny ✅
  - [정답] OpenUSD에는 실시간 렌더 델리게이트 Storm(HdStorm) 외에 구현 예제인 HdEmbree, HdTiny가 들어 있습니다.
- **C.** usdview and usdchecker / usdview와 usdchecker
  - [오답 · 함정: 도구 = 렌더 델리게이트] usdview는 뷰어, usdchecker는 검사 도구입니다. usdview는 Storm을 사용합니다.
- **D.** Sdf and Pcp libraries / Sdf와 Pcp 라이브러리
  - [오답 · 함정: 핵심 라이브러리 = 렌더러] Sdf는 레이어 데이터, Pcp는 컴포지션 계산 라이브러리입니다. 렌더 델리게이트가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. OpenUSD에는 Storm 외에 예제 렌더 델리게이트 HdEmbree, HdTiny가 들어 있습니다.  
  
왜 그런가요?  
OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고 usdview가 이를 사용합니다. 구현 예제로 HdEmbree, HdTiny도 들어 있습니다. 여러 상용·오픈소스 렌더러도 자체 Hydra 렌더 델리게이트를 제공하므로 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다.  
  
기억 팁: 기본 = Storm, 예제 = Embree·Tiny.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트'

</details>

### 47. QM-07-047 · D4 4.3 · Intermediate · 적용 · doc-verified

Review teams at two sites keep producing images that cannot be compared. Which approach does good visualization strategy recommend?

> 두 사이트의 리뷰 팀이 계속 서로 비교할 수 없는 이미지를 만듭니다. 좋은 시각화 전략이 권하는 방법은 무엇입니까?

- **A.** A shared review layer plus documented renderer settings / 공유 리뷰 레이어와 문서화한 렌더러 설정 ✅
  - [정답] 리뷰용 카메라·조명·배리언트 선택을 별도의 리뷰 레이어로 만들고 렌더러 설정을 문서화해 공유하면 재현성이 높아집니다. 이것이 렌더링 계약입니다.
- **B.** Let each site keep its own favorite renderer settings and cameras / 사이트마다 선호하는 렌더러 설정과 카메라를 그대로 쓰게 한다
  - [오답 · 함정: 각자 최적이면 된다] 조건이 다르면 이미지 차이가 데이터 때문인지 설정 때문인지 알 수 없습니다.
- **C.** Flatten the stage so that both sites look at exactly one file on disk / 두 사이트가 디스크의 파일 하나만 보도록 스테이지를 평탄화한다
  - [오답 · 함정: 파일이 같으면 이미지도 같다] 렌더러, 카메라, 색 관리, 타임코드가 다르면 같은 파일이라도 이미지가 달라집니다.
- **D.** Rely on Hydra compatibility to make every renderer produce the same image / Hydra 호환성에 기대어 모든 렌더러가 같은 이미지를 내게 한다
  - [오답 · 함정: Hydra 호환 = 같은 이미지] Hydra 호환은 데이터를 주고받는다는 뜻일 뿐, 렌더러마다 재질 해석과 조명 계산이 다를 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. 리뷰 레이어와 문서화한 렌더러 설정으로 렌더링 계약을 만들면 이미지를 비교할 수 있습니다.  
  
왜 그런가요?  
이미지를 비교하려면 렌더러와 설정, 색 관리, 카메라와 조명, 씬 상태를 맞춰야 합니다. 리뷰용 카메라·조명·배리언트 선택을 별도의 리뷰 레이어로 만들고 렌더러 설정을 문서화해 함께 공유하면 재현성이 높아집니다. 이렇게 합의된 조건 전체를 렌더링 계약이라고 부를 수 있습니다.  
  
기억 팁: 같은 조건을 레이어와 문서로 공유.  
  
다시 볼 곳: 레슨 「시각화 전략」 5단계 '렌더링 계약 만들기'

</details>

### 48. QM-07-048 · D4 4.4 · Intermediate · 적용 · doc-verified

A design tool reads USD files well, but it can save only in its own format and FBX. How should your team plan around it?

> 어떤 디자인 툴은 USD 파일을 잘 읽지만, 저장은 자체 포맷과 FBX로만 할 수 있습니다. 팀은 이 툴을 어떻게 계획에 넣어야 합니까?

- **A.** Export through FBX, since FBX keeps USD layers and variants / FBX는 USD 레이어와 배리언트를 유지하므로 FBX로 내보낸다
  - [오답 · 함정: FBX = USD 구조 보존] FBX에는 USD의 레이어와 배리언트 구조가 없습니다. 컴포지션 정보가 사라집니다.
- **B.** Treat it as full USD support, since reading is the hard part / 읽기가 어려운 부분이므로 완전한 USD 지원으로 본다
  - [오답 · 함정: 읽으면 다 된다] 'USD 지원'은 방향별로 확인합니다. 저장하지 못하면 다음 단계로 USD를 넘길 수 없습니다.
- **C.** Treat it as import-only, with no USD export or round trip / 가져오기 전용. USD 내보내기·왕복은 없다고 본다 ✅
  - [정답] USD를 읽지만 USD로 저장하지 못하면 가져오기만 지원하는 것입니다. 내보내기와 왕복은 없다고 보고 계획합니다.
- **D.** Assume round trips work once the tool is updated next year / 내년에 툴이 업데이트되면 왕복이 될 것으로 가정한다
  - [오답 · 함정: 언젠가 될 것] 확인되지 않은 기능을 계획의 전제로 두면 일정이 무너집니다. 지금 되는 것으로 계획합니다.

<details><summary>종합 해설</summary>

정답: C. USD를 읽기만 하고 저장하지 못하는 툴은 가져오기 전용으로 계획합니다.  
  
왜 그런가요?  
도구 호환성은 데이터 방향부터 확인합니다. 가져오기만 되는지, 내보내기도 되는지, 왕복 시 무엇이 남는지 봅니다. USD를 잘 읽지만 자기 포맷과 FBX로만 저장한다면 가져오기만 지원하는 것이므로, USD 내보내기와 왕복은 없다고 보고 계획합니다.  
  
기억 팁: 읽기 ≠ 쓰기 ≠ 왕복.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향'

</details>

### 49. QM-07-049 · D4 4.4 · Advanced · 분석 · doc-verified

Your pipeline stores sss:* custom properties that downstream validators depend on. A vendor tool is advertised as supporting USD. Which test matters most before you adopt it?

> 우리 파이프라인은 하위 검증 툴이 기대는 sss:* 커스텀 프로퍼티를 저장합니다. 어떤 벤더 툴이 USD를 지원한다고 광고합니다. 도입 전에 가장 중요한 테스트는 무엇입니까?

- **A.** Open one file in the tool and confirm it appears on the screen / 툴에서 파일 하나를 열어 화면에 보이는지 확인한다
  - [오답 · 함정: 열린다 = 호환] 한 번 열려 보이는 것은 관찰 하나일 뿐입니다. 커스텀 데이터 보존은 알려 주지 않습니다.
- **B.** Round-trip a file through the tool and confirm sss:* survives / 툴로 파일을 왕복시켜 sss:*가 남는지 확인한다 ✅
  - [정답] 이해하지 못하는 커스텀 프로퍼티를 그대로 보존하는지는 우리 하위 파이프라인이 실제로 기대는 기능입니다. 이것을 테스트 케이스로 확인합니다.
- **C.** Check that the vendor is listed as an AOUSD member company / 벤더가 AOUSD 회원사 목록에 있는지 확인한다
  - [오답 · 함정: 회원사 = 기능 보장] 회원사라고 해서 제품의 특정 버전이 우리 기능을 지원한다는 보장은 없습니다.
- **D.** Confirm that the tool's viewport draws with a Hydra renderer / 툴의 뷰포트가 Hydra 렌더러로 그리는지 확인한다
  - [오답 · 함정: Hydra = 데이터 보존] Hydra는 화면 표시 구조입니다. 저장할 때 커스텀 프로퍼티가 남는지는 알려 주지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 하위 파이프라인이 기대는 커스텀 데이터가 왕복 후에도 남는지 테스트합니다.  
  
왜 그런가요?  
호환성 점검 항목은 우리 하위 파이프라인이 실제로 기대는 데이터와 기능에서 고릅니다. 이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는지 확인하는 것이 그중 하나입니다. 파일이 한 번 열려 보였다는 것은 관찰 하나일 뿐이므로, 테스트 케이스와 통과 기준으로 확인해야 합니다.  
  
기억 팁: 우리가 기대는 것부터 시험한다.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 4단계 '커스텀 데이터와 버전', 6단계 '열린다 ≠ 호환된다'

</details>

### 50. QM-07-050 · D4 4.5 · Beginner · 기억 · doc-verified

In a conceptual data mapping from CAD to USD, what does a CAD assembly usually map to?

> CAD에서 USD로의 개념 데이터 매핑에서 CAD 어셈블리는 보통 무엇에 대응합니까?

- **A.** A sublayer stack / 서브레이어 스택
  - [오답 · 함정: 조립 = 레이어 합치기] 서브레이어는 팀 작업을 겹치는 구조입니다. 부품의 계층 구조는 프림 계층으로 나타냅니다.
- **B.** A single Mesh prim / Mesh 프림 하나
  - [오답 · 함정: 어셈블리 = 하나의 형상] Mesh에 대응하는 것은 개별 파트입니다. 어셈블리는 여러 파트를 묶는 계층입니다.
- **C.** A variant set entry / 배리언트 세트 항목
  - [오답 · 함정: 조립 = 대안] 배리언트는 대안 중 하나를 고르는 장치입니다. 어셈블리의 부모·자식 구조와 다릅니다.
- **D.** An Xform hierarchy / Xform 계층 ✅
  - [정답] 개념 데이터 매핑 예시에서 어셈블리는 Xform 계층, 파트는 Mesh, 조인트는 UsdPhysics 조인트 프림에 대응합니다.

<details><summary>종합 해설</summary>

정답: D. CAD 어셈블리는 Xform 계층, 파트는 Mesh, 조인트는 UsdPhysics 조인트 프림에 대응합니다.  
  
왜 그런가요?  
개념 데이터 매핑은 원본 툴의 개념(CAD의 파트·어셈블리·조인트·재질)을 USD 개념(프림 계층, 스키마, 프로퍼티)에 대응시키는 작업입니다. 대표적인 예는 어셈블리 → Xform 계층, 파트 → Mesh, 조인트 → UsdPhysics 조인트 프림입니다.  
  
기억 팁: 어셈블리 = 묶음 = Xform.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 2단계 '개념 데이터 매핑'

</details>

### 51. QM-07-051 · D4 4.5 · Advanced · 분석 · doc-verified

A lead insists that every converter, even a tiny export used only by a viewer, must follow the two-step extract-then-convert pattern. What is the most accurate view?

> 한 리드가 모든 변환기는, 뷰어에서만 쓰는 아주 작은 내보내기까지도, 추출 후 변환의 2단계 패턴을 반드시 따라야 한다고 주장합니다. 가장 정확한 관점은 무엇입니까?

- **A.** It is a useful pattern, not a rule every tool must follow / 유용한 패턴이지, 모든 툴이 따라야 하는 규칙은 아니다 ✅
  - [정답] 2단계 패턴은 유용한 패턴이지 모든 툴에 필수인 규칙은 아닙니다. 소비자마다 수용 기준도 다릅니다.
- **B.** Correct; USD rejects files that skipped the extract step / 맞다. USD는 추출 단계를 건너뛴 파일을 거부한다
  - [오답 · 함정: USD가 패턴을 강제] USD 파일 자체는 어떤 절차로 만들어졌는지 검사하지 않습니다.
- **C.** Wrong; the pattern only applies to converting textures / 틀렸다. 이 패턴은 텍스처 변환에만 적용된다
  - [오답 · 함정: 텍스처 전용] 2단계 패턴은 형상, 단위, 구조 등 데이터 교환 전반에 쓰는 방식입니다.
- **D.** Correct; skipping it makes USD convert the units wrongly / 맞다. 건너뛰면 USD가 단위를 잘못 변환한다
  - [오답 · 함정: USD가 단위를 변환한다] USD는 단위를 자동으로 변환하지 않습니다. 패턴을 건너뛰어서 생기는 문제가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 2단계 교환은 유용한 패턴이지 모든 툴에 필수인 규칙은 아닙니다.  
  
왜 그런가요?  
1단계(추출)에서 원본을 충실하게 옮기고, 2단계(변환)에서 소비자별로 맞추면 다른 소비자용 변환을 다시 만들 수 있습니다. 하지만 이것은 유용한 패턴이지 모든 툴에 필수인 규칙은 아닙니다. 소비자마다 수용 기준이 다르므로 각 경계에서 무엇이 살아남아야 하는지 정하는 것이 출발점입니다.  
  
기억 팁: 패턴 ≠ 규칙.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 4단계 '패턴이지 규칙은 아니다, 소비자마다 기준이 다르다'

</details>

### 52. QM-07-052 · D4 4.6 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
stage.DefinePrim("/Proto")
stage.DefinePrim("/Proto/Bolt")
for name in ["A", "B"]:
    p = stage.DefinePrim("/Rack_" + name)
    p.GetReferences().AddInternalReference("/Proto")
    p.SetInstanceable(True)
n1 = len(list(stage.Traverse()))
n2 = len(list(stage.Traverse(Usd.TraverseInstanceProxies())))
print(n1, n2)
```

- **A.** 4 4
  - [오답 · 함정: 프록시는 순회할 방법이 없다] Usd.TraverseInstanceProxies()를 넘기면 인스턴스 프록시까지 방문합니다.
- **B.** 6 6
  - [오답 · 함정: 기본 순회도 인스턴스 안을 본다] 기본 Traverse()는 인스턴스 프록시를 따라 내려가지 않습니다.
- **C.** 4 6 ✅
  - [정답] 기본 Traverse()는 /Proto, /Proto/Bolt, /Rack_A, /Rack_B만 방문해 4입니다. TraverseInstanceProxies()를 쓰면 두 인스턴스 아래의 Bolt 프록시 2개가 더해져 6입니다.
- **D.** 2 6
  - [오답 · 함정: 프로토타입 원본은 빠진다] /Proto와 /Proto/Bolt는 일반 프림이라 기본 순회에 포함됩니다.

<details><summary>종합 해설</summary>

정답: C. 기본 Traverse()는 인스턴스 프록시를 따라 내려가지 않습니다.  
  
왜 그런가요?  
instanceable 프림 아래의 자식은 인스턴스 프록시입니다. 기본 Traverse()는 인스턴스 프록시를 따라 내려가지 않으므로 스크립트가 인스턴스 내부를 찾지 못할 수 있습니다. 인스턴스 내부까지 보려면 Usd.TraverseInstanceProxies() 조건을 넘깁니다. 프록시는 볼 수 있어도 개별 편집은 불가능합니다.  
  
기억 팁: 기본 순회 = 인스턴스 루트까지.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다'

</details>

### 53. QM-07-053 · D4 4.6 · Advanced · 분석 · doc-verified

500 warehouse shelves reference the same asset, are instanceable and share one prototype. Ten of them now select the 'damaged' variant on their own instance roots. What happens?

> 창고 선반 500개가 같은 에셋을 레퍼런스하고 instanceable로 지정되어 프로토타입 하나를 공유합니다. 이제 그중 10개가 각자의 인스턴스 루트에서 'damaged' 배리언트를 선택합니다. 어떻게 됩니까?

- **A.** Instancing is turned off for the whole scene to keep it consistent / 일관성을 위해 씬 전체의 인스턴싱이 꺼진다
  - [오답 · 함정: 하나가 다르면 전부 해제] 컴포지션이 같은 프림끼리 계속 프로토타입을 공유합니다. 씬 전체 설정은 바뀌지 않습니다.
- **B.** The selection is ignored, because instance roots hold no opinions / 인스턴스 루트는 오피니언을 가질 수 없어 선택이 무시된다
  - [오답 · 함정: 인스턴스 루트도 편집 불가] 편집할 수 없는 것은 루트 아래의 인스턴스 프록시입니다. 루트에는 위치와 배리언트 선택을 쓸 수 있습니다.
- **C.** All 500 shelves switch to damaged, because they share a prototype / 프로토타입을 공유하므로 선반 500개 모두 damaged로 바뀐다
  - [오답 · 함정: 공유 = 함께 바뀜] 각 인스턴스 루트의 선택은 그 프림에만 적용됩니다. 나머지 490개는 그대로입니다.
- **D.** Those ten get their own prototype; the rest still share one / 그 10개는 별도 프로토타입을 갖고, 나머지는 계속 하나를 공유한다 ✅
  - [정답] 인스턴스 루트에는 배리언트 선택 같은 오피니언을 작성할 수 있습니다. 선택이 다르면 컴포지션이 달라져 별도 프로토타입이 생깁니다.

<details><summary>종합 해설</summary>

정답: D. 인스턴스 루트의 배리언트 선택이 다르면 별도 프로토타입이 생깁니다.  
  
왜 그런가요?  
instanceable = true인 프림 중 컴포지션이 같은 것끼리 프로토타입 하나를 공유합니다. 인스턴스 루트는 각자의 위치를 가지며 배리언트 선택 같은 오피니언도 작성할 수 있습니다. 배리언트 선택이 다르면 컴포지션이 달라지므로 별도 프로토타입이 생기고, 나머지는 계속 공유합니다.  
  
기억 팁: 컴포지션이 같으면 공유, 다르면 따로.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 3단계 '인스턴스 루트는 각자 다를 수 있다'

</details>

### 54. QM-07-054 · D4 4.7 · Intermediate · 이해 · doc-verified

Which item counts as real evidence in an OpenUSD adoption case?

> OpenUSD 도입 사례에서 실제 증거로 인정되는 것은 무엇입니까?

- **A.** Handoff time measured before and after the pilot / 파일럿 전후로 측정한 핸드오프 시간 ✅
  - [정답] 핸드오프 시간이나 회피 가능한 재작업 건수처럼 결과를 측정한 값이 증거입니다.
- **B.** A striking render image of the new factory scene / 새 공장 씬을 멋지게 렌더링한 이미지 한 장
  - [오답 · 함정: 멋진 이미지 = 사례] 렌더 이미지 한 장은 지연이 줄었다는 증거가 아닙니다.
- **C.** The number of files converted to USD during the pilot / 파일럿 동안 USD로 변환한 파일 수
  - [오답 · 함정: 활동 = 결과] 변환한 파일 수는 활동 수치입니다. 목표한 문제가 줄었는지 보여 주지 않습니다.
- **D.** The number of staff who completed the USD training course / USD 교육 과정을 마친 직원 수
  - [오답 · 함정: 교육 인원 = 효과] 교육 이수 인원도 활동 수치입니다. 결과 지표가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 도입 사례의 증거는 핸드오프 시간 같은 결과 측정값입니다.  
  
왜 그런가요?  
멋진 렌더 이미지 한 장은 사례가 아닙니다. 변환된 파일 수, 교육 이수 인원 같은 활동 수치도 목표로 한 지연이 줄었다는 증거가 아닙니다. 핸드오프 시간, 회피 가능한 재작업 건수처럼 결과를 기준값과 비교해 측정해야 합니다.  
  
기억 팁: 증거 = 전후 결과 비교.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 4단계 '이미지와 활동 수치는 증거가 아니다'

</details>

### 55. QM-07-055 · D4 4.8 · Beginner · 기억 · doc-verified

Who originally developed USD, and when was it released as open source?

> USD를 처음 개발한 곳은 어디이며, 언제 오픈소스로 공개되었습니까?

- **A.** NVIDIA, launched alongside Omniverse in 2019 / NVIDIA, 2019년 Omniverse와 함께 출시
  - [오답 · 함정: Omniverse 회사가 만들었다] NVIDIA는 USD를 적극 활용하고 AOUSD 창립 멤버이지만 USD를 처음 만든 곳은 아닙니다.
- **B.** Pixar, released as open source in 2016 / Pixar, 2016년에 오픈소스로 공개 ✅
  - [정답] USD는 Pixar가 영화 제작 파이프라인을 위해 개발했고 2016년에 오픈소스로 공개했습니다.
- **C.** Apple, released together with USDZ in 2018 / Apple, 2018년 USDZ와 함께 공개
  - [오답 · 함정: USDZ = USD의 시작] Apple은 USDZ 보급에 기여했지만 USD 자체는 Pixar가 개발했습니다.
- **D.** AOUSD, founded and released in the year 2023 / AOUSD, 2023년 설립과 함께 공개
  - [오답 · 함정: 표준 단체 = 개발자] AOUSD는 2023년에 설립되어 사양을 표준화하는 단체입니다. USD는 그보다 앞서 공개되었습니다.

<details><summary>종합 해설</summary>

정답: B. USD는 Pixar가 개발했고 2016년에 오픈소스로 공개되었습니다.  
  
왜 그런가요?  
USD는 Pixar에서 영화 제작 파이프라인을 위해 개발되었고 2016년에 오픈소스로 공개되었습니다. NVIDIA나 Apple이 만든 독점 포맷이 아니므로 누구나 도입할 수 있습니다. AOUSD는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 설립한 표준화 단체입니다.  
  
기억 팁: Pixar → 2016 공개 → 2023 AOUSD.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 1단계 'USD의 출발'

</details>

## 실전 모의고사 8회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 14, 'B': 14, 'C': 14, 'D': 13}

### 1. QM-08-001 · D1 1.1 · Beginner · 기억 · doc-verified

Which statement about the session layer of a stage is correct?

> 스테이지의 세션 레이어에 대한 설명으로 옳은 것은 무엇입니까?

- **A.** It can store only time samples and never any default values / 타임 샘플만 담을 수 있고 기본값은 담을 수 없다
  - [오답 · 함정: 세션 = 시간 데이터] 세션 레이어도 일반 레이어처럼 어떤 오피니언이든 담을 수 있습니다.
- **B.** It is weaker than every sublayer and is saved together with the root / 모든 서브레이어보다 약하고, 루트와 함께 저장된다
  - [오답 · 함정: 임시 = 약함] 세션 레이어는 레이어 스택에서 가장 강합니다. 그리고 기본적으로 저장되지 않습니다.
- **C.** It is the file you opened, so it is the start of the layer stack / 처음 연 파일이므로 레이어 스택의 시작점이다
  - [오답 · 함정: 세션 = 루트] 처음 연 파일은 루트 레이어입니다. 세션 레이어는 그와 별도로 생기는 임시 레이어입니다.
- **D.** It is stronger than the root layer and is not saved by default / 루트 레이어보다 강하고, 기본적으로 저장되지 않는다 ✅
  - [정답] 세션 레이어는 스테이지를 열면 함께 생기는 임시 레이어로, 루트 레이어보다 강하고 기본적으로 파일과 함께 저장되지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 세션 레이어는 루트 레이어보다 강한 임시 레이어이며 기본적으로 저장되지 않습니다.  
  
왜 그런가요?  
스테이지를 열면 세션 레이어가 함께 생깁니다. 루트 레이어보다 강해서 여기에 적은 값이 우선하고, 기본적으로 파일과 함께 저장되지 않습니다. 뷰어에서 잠깐 물체를 숨겨 보는 것처럼 이번에만 적용할 변경에 씁니다.  
  
기억 팁: 세션 = 가장 강한 메모지, 저장 안 됨.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### 2. QM-08-002 · D1 1.1 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
weak = Sdf.Layer.CreateAnonymous()
stage.GetRootLayer().subLayerPaths.append(weak.identifier)
stage.SetEditTarget(Usd.EditTarget(weak))
stage.DefinePrim("/Robot").CreateAttribute("speed", Sdf.ValueTypeNames.Double).Set(1.0)
stage.SetEditTarget(Usd.EditTarget(stage.GetRootLayer()))
attr = stage.GetPrimAtPath("/Robot").GetAttribute("speed")
attr.Set(0.5)
print(attr.Get(), len(attr.GetPropertyStack()))
```

- **A.** 1.0 2
  - [오답 · 함정: 먼저 쓴 값이 이긴다] 작성 순서가 아니라 레이어 위치가 강도를 정합니다. 루트 레이어가 서브레이어보다 강합니다.
- **B.** 0.5 2 ✅
  - [정답] 루트 레이어의 0.5가 서브레이어의 1.0보다 강해서 최종 값은 0.5입니다. 두 레이어가 모두 오피니언을 주었으므로 GetPropertyStack()에는 항목이 2개 있습니다.
- **C.** 0.5 1
  - [오답 · 함정: 이긴 값만 기록된다] GetPropertyStack()은 오피니언을 준 위치를 모두 강한 순서로 돌려줍니다. 진 쪽도 들어 있습니다.
- **D.** 0.75 2
  - [오답 · 함정: 값을 섞는다] 컴포지션은 값을 평균하지 않습니다. 가장 강한 오피니언 하나가 이깁니다.

<details><summary>종합 해설</summary>

정답: B. 최종 값은 가장 강한 레이어의 값이고, GetPropertyStack()은 오피니언을 준 위치를 모두 보여 줍니다.  
  
왜 그런가요?  
attr.GetPropertyStack()을 호출하면 그 어트리뷰트에 오피니언을 준 위치(레이어)가 강한 순서대로 나옵니다. 목록에서 실제 값을 가진 가장 위 항목이 최종 값의 출처입니다. 이 코드에서는 루트 레이어(0.5)와 서브레이어(1.0) 두 곳이 나오고, 루트가 더 강합니다.  
  
기억 팁: PropertyStack = 강한 순서의 출처 목록.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### 3. QM-08-003 · D1 1.1 · Advanced · 분석 · doc-verified

A teammate wants to know which layer supplied a robot's final color. They propose flattening the stage and reading the flat file. Why will this not answer the question?

> 동료가 로봇의 최종 색을 어느 레이어가 정했는지 알고 싶어 합니다. 스테이지를 평탄화해서 평탄화된 파일을 읽어 보자고 제안합니다. 이 방법으로 답을 얻을 수 없는 이유는 무엇입니까?

- **A.** A flattened file always resets every color to its fallback value / 평탄화된 파일은 모든 색을 항상 폴백 값으로 되돌린다
  - [오답 · 함정: 평탄화 = 초기화] 평탄화는 합성 결과를 그대로 굽습니다. 값을 초기화하지 않습니다.
- **B.** Flattening is not allowed at all on stages that contain sublayers / 서브레이어가 있는 스테이지는 아예 평탄화할 수 없다
  - [오답 · 함정: 평탄화 금지] 서브레이어가 있어도 평탄화할 수 있습니다. 문제는 결과에 출처가 남지 않는다는 점입니다.
- **C.** Flattening merges every layer into one, so the source is lost / 평탄화는 모든 레이어를 하나로 합쳐 출처 정보가 사라진다 ✅
  - [정답] 평탄화하면 모든 레이어가 하나로 합쳐져 어느 레이어에서 왔는지 알 수 없습니다. 출처 확인에는 GetPropertyStack()이나 usdview를 씁니다.
- **D.** Flattening keeps the layers but hides them inside the session layer / 평탄화는 레이어를 유지하되 세션 레이어 안에 숨긴다
  - [오답 · 함정: 레이어가 숨겨질 뿐] 평탄화하면 레이어 구분 자체가 없어집니다. 세션 레이어와도 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 평탄화하면 출처 정보가 사라지므로, 값의 출처는 GetPropertyStack()이나 usdview로 확인합니다.  
  
왜 그런가요?  
attr.GetPropertyStack()은 오피니언을 준 레이어를 강한 순서대로 보여 주고, usdview에서도 프로퍼티를 선택하면 같은 정보를 볼 수 있습니다. 반대로 스테이지를 평탄화(Flatten)하면 모든 레이어가 하나로 합쳐져 출처 정보가 사라지므로 출처 확인에는 쓸 수 없습니다.  
  
기억 팁: 출처를 찾을 때는 합치지 말고 쌓인 그대로 본다.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### 4. QM-08-004 · D1 1.2 · Beginner · 기억 · doc-verified

A sensor rig must point at two prims, /Cell/A and /Cell/B. Which property can hold both targets?

> 센서 리그가 /Cell/A와 /Cell/B 두 프림을 가리켜야 합니다. 두 타깃을 모두 담을 수 있는 프로퍼티는 무엇입니까?

- **A.** A uniform double attribute holding the two path values / 두 경로 값을 담는 uniform double 어트리뷰트
  - [오답 · 함정: 어트리뷰트에 경로] double은 숫자 타입입니다. 다른 프림을 가리키는 것은 릴레이션십입니다.
- **B.** A token attribute that stores both paths as a single word / 두 경로를 단어 하나로 저장하는 token 어트리뷰트
  - [오답 · 함정: 글자로 적으면 된다] token은 글자일 뿐입니다. 경로로 해석되지 않고, 레퍼런스할 때 경로가 바뀌지도 않습니다.
- **C.** A relationship: rel targets = [</Cell/A>, </Cell/B>] / 릴레이션십: rel targets = [</Cell/A>, </Cell/B>] ✅
  - [정답] 릴레이션십 하나는 여러 타깃을 가질 수 있습니다. 타깃 경로는 컴포지션 과정에서도 의미가 유지됩니다.
- **D.** A metadata field, since only metadata can name other prims / 다른 프림을 이름으로 가리킬 수 있는 것은 메타데이터뿐이므로 메타데이터 필드
  - [오답 · 함정: 가리키기 = 메타데이터] 다른 프림을 가리키는 프로퍼티는 릴레이션십입니다.

<details><summary>종합 해설</summary>

정답: C. 다른 프림을 가리키는 것은 릴레이션십이며, 하나의 릴레이션십에 여러 타깃을 둘 수 있습니다.  
  
왜 그런가요?  
릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로(target)를 담습니다. 릴레이션십 하나는 여러 타깃을 가질 수 있습니다(예: rel targets = [</Cell/A>, </Cell/B>]). 문자열과 달리 타깃 경로는 컴포지션 과정에서 의미가 유지됩니다.  
  
기억 팁: 가리키기 = rel, 여러 개도 OK.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### 5. QM-08-005 · D1 1.2 · Advanced · 분석 · doc-verified

An asset rooted at /Asset has one relationship targeting /Asset/Looks/Steel and another targeting /World/Looks/Shared. It is referenced at /World/Robot_01. What happens to the two targets?

> /Asset이 루트인 에셋에 /Asset/Looks/Steel을 가리키는 릴레이션십과 /World/Looks/Shared를 가리키는 릴레이션십이 있습니다. 이 에셋을 /World/Robot_01로 레퍼런스합니다. 두 타깃은 어떻게 됩니까?

- **A.** Both stay exactly as written, since target paths are plain text / 타깃 경로는 단순한 글자이므로 둘 다 적힌 그대로 남는다
  - [오답 · 함정: rel = 문자열] 문자열과 달리 릴레이션십 타깃은 컴포지션에서 의미가 유지되어 자동 변환(remap)됩니다.
- **B.** The first is remapped under /World/Robot_01; the second may break / 첫째는 /World/Robot_01 아래로, 둘째는 깨질 수 있다 ✅
  - [정답] 레퍼런스된 서브트리 안을 가리키던 타깃은 새 위치로 자동 변환됩니다. 서브트리 밖을 가리키던 타깃은 새 위치에서 존재하지 않을 수 있습니다.
- **C.** Both are remapped under /World/Robot_01 with no problems at all / 둘 다 /World/Robot_01 아래로 아무 문제 없이 바뀐다
  - [오답 · 함정: 모두 자동 해결] 서브트리 밖을 가리키던 타깃은 변환 대상이 아니라 주의가 필요합니다.
- **D.** Both are deleted, because references drop every relationship / 레퍼런스는 모든 릴레이션십을 버리므로 둘 다 삭제된다
  - [오답 · 함정: 레퍼런스는 rel을 버린다] 릴레이션십도 다른 프로퍼티처럼 함께 합성됩니다.

<details><summary>종합 해설</summary>

정답: B. 레퍼런스하면 서브트리 안의 타깃은 새 위치로 remap되고, 밖의 타깃은 깨질 수 있습니다.  
  
왜 그런가요?  
릴레이션십의 타깃 경로는 컴포지션 과정에서 의미가 유지됩니다. /Asset 안의 재질을 가리키는 릴레이션십이 있는 에셋을 /World/Robot_01로 레퍼런스하면 타깃 경로도 /World/Robot_01/... 로 자동 변환(remap)됩니다. 단, 레퍼런스된 서브트리 밖을 가리키던 타깃은 새 위치에서 존재하지 않을 수 있습니다.  
  
기억 팁: 안쪽 타깃은 따라오고, 바깥 타깃은 조심.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### 6. QM-08-006 · D1 1.3 · Intermediate · 이해 · doc-verified

A team switches robot.usd from text to binary encoding but keeps the .usd extension. Why is keeping the extension useful?

> 한 팀이 robot.usd의 인코딩을 텍스트에서 바이너리로 바꾸면서 .usd 확장자는 그대로 둡니다. 확장자를 유지하면 무엇이 좋습니까?

- **A.** Files that point to robot.usd need no path changes / robot.usd를 가리키는 파일들의 경로를 고칠 필요가 없다 ✅
  - [정답] .usd는 내용을 보고 인코딩을 판단하므로 확장자를 바꾸지 않고 인코딩을 바꿀 수 있습니다. 이 파일을 가리키는 경로도 그대로 둡니다.
- **B.** A binary .usd layer becomes stronger than any text layer / 바이너리 .usd 레이어가 어떤 텍스트 레이어보다 강해진다
  - [오답 · 함정: 포맷 = 강도] 포맷(인코딩)은 강도에 아무 영향을 주지 않습니다.
- **C.** The .usd extension compresses the file so that it loads fastest / .usd 확장자가 파일을 압축해 가장 빨리 열리게 한다
  - [오답 · 함정: 확장자가 압축] 확장자 자체는 압축을 하지 않습니다. 속도는 내부 인코딩에 따라 달라집니다.
- **D.** Only files named .usd can be packaged into a USDZ archive / .usd라는 이름의 파일만 USDZ 아카이브에 넣을 수 있다
  - [오답 · 함정: USDZ 조건] USDZ에는 .usda, .usdc 레이어도 들어갈 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. .usd는 내용으로 인코딩을 판단하므로, 확장자를 유지하면 이 파일을 가리키는 경로를 고칠 필요가 없습니다.  
  
왜 그런가요?  
.usd는 텍스트일 수도 바이너리일 수도 있는 범용 확장자입니다. 파일 내용을 보고 인코딩을 판단하므로 확장자를 바꾸지 않고 내부 인코딩을 바꿀 수 있다는 장점이 있습니다. 그래서 이 파일을 참조하는 다른 파일의 경로를 고칠 필요가 없습니다.  
  
기억 팁: .usd = 속은 바꿔도 이름은 그대로.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### 7. QM-08-007 · D1 1.3 · Intermediate · 적용 · doc-verified

You received robot.usdc and want a human-readable text copy to review. Which command does this?

> robot.usdc를 받았고, 검토용으로 사람이 읽을 수 있는 텍스트 사본을 만들고 싶습니다. 어떤 명령이 이 일을 합니까?

- **A.** usdcat robot.usdc -o robot.usda ✅
  - [정답] 포맷 간 변환은 usdcat으로 합니다. 출력 파일을 .usda로 지정하면 텍스트로 저장됩니다.
- **B.** usdchecker robot.usdc --text robot.usda
  - [오답 · 함정: 검사 도구가 변환] usdchecker는 규칙 위반을 찾는 검사 도구입니다. 포맷을 변환하지 않습니다.
- **C.** usdzip robot_review.usdz robot.usdc
  - [오답 · 함정: 묶기 = 변환] usdzip은 USDZ 패키지를 만드는 도구입니다. 텍스트로 바꾸지 않습니다.
- **D.** usdview robot.usdc --save robot.usda
  - [오답 · 함정: 뷰어가 변환] usdview는 장면을 보는 뷰어입니다. 포맷 변환은 usdcat이 맡습니다.

<details><summary>종합 해설</summary>

정답: A. 포맷 변환은 usdcat으로 하며, 출력 확장자로 텍스트/바이너리를 정합니다.  
  
왜 그런가요?  
.usda는 사람이 읽는 텍스트라 리뷰와 디버깅에 알맞고, .usdc는 작고 빠른 바이너리입니다. 포맷 간 변환은 usdcat 도구로 합니다(예: usdcat robot.usdc -o robot.usda).  
  
기억 팁: usdcat = 포맷 변환기.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### 8. QM-08-008 · D1 1.4 · Intermediate · 이해 · doc-verified

A robot file states that a link is a 2 kg rigid body. You open it in a plain USD viewer and press play, but the link does not fall. Why?

> 어떤 로봇 파일에 링크가 2kg 리지드 바디라고 적혀 있습니다. 일반 USD 뷰어에서 열고 재생을 눌렀지만 링크가 떨어지지 않습니다. 이유는 무엇입니까?

- **A.** The mass must be written as metadata before the link can fall / 링크가 떨어지려면 질량을 메타데이터로 적어야 한다
  - [오답 · 함정: 적는 방식이 틀렸다] 어디에 적든 USD 자체는 시뮬레이션을 실행하지 않습니다.
- **B.** USD describes the data; a physics runtime must execute it / USD는 데이터를 기술할 뿐이고, 실행은 물리 런타임이 한다 ✅
  - [정답] USD 파일에 물리 속성을 적을 수는 있지만 USD 자체가 시뮬레이션을 돌리지 않습니다. Isaac Sim 같은 런타임이 데이터를 읽어 실행합니다.
- **C.** The file should be saved as .usdc, because .usda cannot simulate / .usda는 시뮬레이션이 안 되므로 .usdc로 저장해야 한다
  - [오답 · 함정: 포맷이 동작을 정한다] 포맷은 같은 내용을 다르게 인코딩할 뿐입니다. 실행 여부와 관계없습니다.
- **D.** The link needs time samples for gravity before it can move at all / 링크가 움직이려면 중력에 대한 타임 샘플이 있어야 한다
  - [오답 · 함정: 타임 샘플 = 시뮬레이션] 타임 샘플은 기록된 값일 뿐입니다. 물리 시뮬레이션 명령이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. USD는 데이터를 기술(description)하고, 동작 실행(behavior)은 런타임이 맡습니다.  
  
왜 그런가요?  
USD 파일에 '이 링크는 질량 2kg의 리지드 바디'라고 적을 수는 있지만, USD 자체가 물리 시뮬레이션을 돌리지는 않습니다. 시뮬레이션은 Isaac Sim 같은 런타임(물리 엔진)이 이 데이터를 읽어 수행합니다. 일반 뷰어에는 그런 런타임이 없을 수 있습니다.  
  
기억 팁: 적는 것 ≠ 돌리는 것.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 3단계 '기술(description)과 실행(behavior)의 구분'

</details>

### 9. QM-08-009 · D1 1.4 · Intermediate · 분석 · doc-verified

For another application to reproduce the same joint behavior from your USD file, what does it need?

> 다른 애플리케이션이 우리 USD 파일에서 같은 조인트 동작을 재현하려면 무엇이 필요합니까?

- **A.** To open the .usda file and display all of its meshes correctly / .usda 파일을 열고 모든 메시를 제대로 보여 주는 것
  - [오답 · 함정: 열리면 같다] 파일이 열리고 형상이 보여도 물리 속성은 무시될 수 있습니다.
- **B.** To understand the schema and have a runtime that executes it / 해당 스키마를 이해하고, 그 동작을 실행할 런타임을 갖추는 것 ✅
  - [정답] 같은 결과를 얻으려면 (1) 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다.
- **C.** To use the same file name and folder layout as the source tool / 원본 툴과 같은 파일 이름과 폴더 구성을 쓰는 것
  - [오답 · 함정: 경로가 같으면 동작도 같다] 파일 위치는 동작 재현과 관계없습니다.
- **D.** To import the file twice so that the physics values are baked in / 물리 값이 구워지도록 파일을 두 번 가져오는 것
  - [오답 · 함정: 반복하면 해결] 가져오기를 반복해도 스키마 이해와 런타임이 없으면 동작하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 같은 동작을 재현하려면 스키마 이해와 실행 런타임이 모두 필요합니다.  
  
왜 그런가요?  
다른 애플리케이션에서 같은 결과를 얻으려면 (1) 해당 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다. '파일이 열린다 = 동작이 동일하다'가 아닙니다. 형상은 보이지만 물리 속성은 무시될 수도 있습니다.  
  
기억 팁: 스키마 이해 + 런타임 = 같은 동작.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### 10. QM-08-010 · D1 1.5 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom
stage = Usd.Stage.CreateInMemory()
UsdGeom.Xform.Define(stage, "/Part")
prim = UsdGeom.Cube.Define(stage, "/Part").GetPrim()
print(prim.GetTypeName(), len(list(stage.Traverse())))
```

- **A.** XformCube 1
  - [오답 · 함정: 타입이 합쳐진다] 프림은 하나의 타입만 가집니다. 기능을 더하려면 API 스키마를 씁니다.
- **B.** Xform 1
  - [오답 · 함정: 처음 정한 타입이 유지] 같은 경로에 다시 Define()하면 그 스키마의 타입으로 정의됩니다. 마지막 정의가 Cube입니다.
- **C.** Cube 2
  - [오답 · 함정: Define은 항상 새 프림] 경로가 같으므로 새 프림이 하나 더 생기지 않습니다. 이미 있는 프림의 타입만 정합니다.
- **D.** Cube 1 ✅
  - [정답] Define()은 그 경로에 그 타입의 프림을 정의합니다. 같은 경로에 Cube를 정의하면 타입이 Cube가 되고, 프림은 여전히 하나입니다.

<details><summary>종합 해설</summary>

정답: D. Define()은 경로에 해당 타입의 프림을 정의하고, 프림의 타입은 하나뿐입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 무엇인지를 정의합니다. UsdGeom.Cube.Define(stage, "/Box")처럼 스키마 클래스의 Define()으로 그 경로에 그 타입의 프림을 정의합니다(없으면 새로 만듭니다). 프림은 하나의 타입만 가지므로, 기능을 추가하려면 API 스키마를 적용합니다.  
  
기억 팁: 경로 하나 = 프림 하나 = 타입 하나.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### 11. QM-08-011 · D1 1.5 · Beginner · 이해 · doc-verified

A partner tool ignores your robot's custom reach data. A teammate suggests converting the file from .usda to .usdc so that the tool will understand it. Is this right?

> 협력사 툴이 우리 로봇의 커스텀 도달 거리 데이터를 무시합니다. 동료는 파일을 .usda에서 .usdc로 바꾸면 그 툴이 이해할 것이라고 제안합니다. 맞습니까?

- **A.** No; encoding adds no meaning, the tool must share the schema / 아니다. 인코딩은 의미를 더하지 않으며, 툴이 스키마를 공유해야 한다 ✅
  - [정답] 스키마는 데이터에 의미를 주는 설계도입니다. 인코딩을 바꾼다고 없던 의미가 생기지 않으므로 툴이 같은 스키마를 이해해야 합니다.
- **B.** Yes; binary files carry type information that text files lack / 그렇다. 바이너리 파일에는 텍스트 파일에 없는 타입 정보가 있다
  - [오답 · 함정: 바이너리 = 정보가 더 많다] .usda와 .usdc는 같은 내용을 다르게 인코딩할 뿐입니다.
- **C.** Yes; every tool understands .usdc data, but not always .usda / 그렇다. 모든 툴이 .usdc는 이해하지만 .usda는 그렇지 않을 수 있다
  - [오답 · 함정: 포맷이 이해를 정한다] 툴이 데이터를 이해하는지는 포맷이 아니라 스키마 지원에 달려 있습니다.
- **D.** No; the file should be packaged as .usdz so the tool can read it / 아니다. 툴이 읽을 수 있도록 .usdz로 묶어야 한다
  - [오답 · 함정: 패키지면 이해한다] USDZ도 안의 데이터 의미를 바꾸지 않습니다. 스키마 이해가 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 인코딩을 바꿔도 의미는 생기지 않으며, 모든 소비자가 같은 스키마를 이해해야 합니다.  
  
왜 그런가요?  
스키마는 USD 데이터에 의미를 부여하는 설계도입니다. 모든 소비자(툴)가 같은 스키마를 이해해야 데이터가 같은 뜻으로 해석됩니다. 파일을 usda에서 usdc로 바꾸는 것처럼 인코딩을 바꾼다고 해서 없던 의미가 생기지는 않습니다.  
  
기억 팁: 포맷 변경 ≠ 의미 추가.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도'

</details>

### 12. QM-08-012 · D1 1.6 · Beginner · 기억 · doc-verified

A stage uses the default timeCodesPerSecond. Which moment does time code 48 correspond to?

> 스테이지가 기본 timeCodesPerSecond를 씁니다. 타임코드 48은 어느 시점에 해당합니까?

- **A.** 1.6 seconds, matching a 30 fps video default / 1.6초. 영상 기본값 30fps를 따르기 때문
  - [오답 · 함정: 기본 30fps] timeCodesPerSecond의 기본값은 24입니다.
- **B.** 48 seconds, because time codes are always measured in seconds / 48초. 타임코드는 항상 초 단위이기 때문
  - [오답 · 함정: 타임코드 = 초] 타임코드에는 단위가 없습니다. 초로 바꾸려면 timeCodesPerSecond로 나눕니다.
- **C.** 2 seconds, because the default rate is 24 per second / 2초. 기본값이 초당 24이기 때문 ✅
  - [정답] 타임코드는 단위가 없는 숫자이고 timeCodesPerSecond(기본 24)로 초와 연결됩니다. 48 ÷ 24 = 2초입니다.
- **D.** 0.48 seconds, because each time code is 10 milliseconds / 0.48초. 타임코드 하나가 10밀리초이기 때문
  - [오답 · 함정: 고정 길이] 타임코드 하나의 길이는 timeCodesPerSecond가 정합니다. 10밀리초로 고정되어 있지 않습니다.

<details><summary>종합 해설</summary>

정답: C. timeCodesPerSecond 기본값은 24이므로 타임코드 48은 2초입니다.  
  
왜 그런가요?  
타임코드는 단위가 없는 숫자이며, timeCodesPerSecond(기본 24)로 초와 연결됩니다. startTimeCode/endTimeCode는 재생 범위를 설명하는 레이어 메타데이터입니다.  
  
기억 팁: 초 = 타임코드 ÷ 24(기본).  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### 13. QM-08-013 · D1 1.6 · Advanced · 적용 · doc-verified

The stage interpolation type is set to Held. A double attribute named reach has samples {0: 10.0, 20: 30.0}. A planner queries reach at time 15. Which value does it get?

> 스테이지 보간 방식이 Held로 설정되어 있습니다. double 어트리뷰트 reach에 샘플 {0: 10.0, 20: 30.0}이 있습니다. 경로 계획기가 시간 15에서 reach를 질의합니다. 어떤 값을 얻습니까?

- **A.** 25.0, from linear interpolation / 25.0. 선형 보간 결과
  - [오답 · 함정: double은 항상 선형] 기본은 선형이지만 스테이지를 Held로 바꾸면 실수 타입도 이전 값을 유지합니다.
- **B.** 10.0, the earlier sample is held / 10.0. 이전 샘플이 유지된다 ✅
  - [정답] 스테이지 보간이 Held이면 double 같은 실수 타입도 계단식으로 이전 샘플 값을 유지합니다.
- **C.** 30.0, the next sample is used early / 30.0. 다음 샘플을 미리 쓴다
  - [오답 · 함정: 다음 값으로 점프] Held는 다음 샘플 시간이 올 때까지 이전 값을 유지합니다.
- **D.** None, no sample exists at time 15 / None. 시간 15에는 샘플이 없다
  - [오답 · 함정: 샘플 없는 시간 = 값 없음] 샘플 사이의 시간도 값이 있습니다. 보간 방식이 그 값을 정합니다.

<details><summary>종합 해설</summary>

정답: B. 스테이지 보간을 Held로 바꾸면 실수 타입도 이전 샘플 값을 유지합니다.  
  
왜 그런가요?  
샘플 사이의 값은 double/float 계열이면 기본적으로 선형 보간되고, string·token·bool·int처럼 보간할 수 없는 타입은 이전 값을 유지(held)합니다. 스테이지 보간 방식을 Held로 바꾸면 실수 타입도 계단식으로 유지되므로, 시간 15에서는 시간 0의 10.0이 나옵니다.  
  
기억 팁: Held = 다음 샘플까지 그대로.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 14. QM-08-014 · D1 1.7 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
stage.DefinePrim("/Cell")
stage.DefinePrim("/Cell/Robot")
stage.DefinePrim("/Cell/Robot/Arm")
robot = stage.GetPrimAtPath("/Cell/Robot")
robot.SetActive(False)
a = len(list(stage.Traverse()))
robot.SetActive(True)
b = len(list(stage.Traverse()))
print(a, b)
```

- **A.** 3 3
  - [오답 · 함정: active는 표시만 바꾼다] active = false는 프림을 스테이지에서 빼므로 Traverse()에 나오지 않습니다.
- **B.** 2 3
  - [오답 · 함정: 자식은 남는다] 비활성 프림은 그 아래 자식까지 함께 빠집니다. Arm도 보이지 않습니다.
- **C.** 1 3 ✅
  - [정답] active = false인 /Cell/Robot은 자식 Arm까지 스테이지에서 빠져 /Cell 하나만 남습니다. 다시 true로 바꾸면 오피니언이 그대로 있어 3개가 돌아옵니다.
- **D.** 1 1
  - [오답 · 함정: 비활성화 = 삭제] 오피니언은 지워지지 않습니다. 다시 true로 바꾸면 프림이 돌아옵니다.

<details><summary>종합 해설</summary>

정답: C. active = false는 프림과 자식을 스테이지에서 빼지만, 오피니언을 지우지 않아 되돌릴 수 있습니다.  
  
왜 그런가요?  
active는 프림 메타데이터입니다. active = false로 지정한 프림은 그 아래 자식까지 스테이지에서 빠지지만, 적어 둔 오피니언은 지워지지 않아 다시 true로 바꾸면 돌아옵니다.  
  
기억 팁: 비활성 = 숨김이 아니라 빠짐, 그래도 복구 가능.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 15. QM-08-015 · D1 1.7 · Beginner · 이해 · doc-verified

Which piece of information is the best fit for customData under a key the team agreed on?

> 팀이 합의한 키로 customData에 기록하기에 가장 알맞은 정보는 무엇입니까?

- **A.** The name of the technician who calibrated a sensor / 센서를 보정한 담당자 이름 ✅
  - [정답] 시간에 따라 변하지 않고 어떤 툴도 계산에 쓰지 않는 프로젝트 고유 정보는 customData에 알맞습니다.
- **B.** The cylinder pressure that changes on every frame of the shot / 샷의 프레임마다 바뀌는 실린더 압력
  - [오답 · 함정: 메타데이터도 시간 변화 가능] 메타데이터는 타임 샘플을 가질 수 없습니다. 변하는 값은 어트리뷰트로 작성합니다.
- **C.** The mass that the physics engine reads to simulate the link / 물리 엔진이 링크를 시뮬레이션할 때 읽는 질량
  - [오답 · 함정: 아무 데나 적어도 된다] 툴이 계산에 쓰는 값은 UsdPhysics 같은 스키마 프로퍼티로 작성해야 다른 툴도 읽습니다.
- **D.** A flag that blocks unapproved users from opening the file / 승인되지 않은 사용자가 파일을 열지 못하게 막는 플래그
  - [오답 · 함정: customData = 접근 제어] customData에 무엇을 적어도 접근 제어가 강제되지는 않습니다.

<details><summary>종합 해설</summary>

정답: A. customData는 시간에 따라 변하지 않고 툴이 계산에 쓰지 않는 프로젝트 고유 정보에 알맞습니다.  
  
왜 그런가요?  
프로젝트 고유 주석은 customData에 팀이 합의한 키로 기록합니다. 시간에 따라 변하지 않고 어떤 툴도 계산에 쓰지 않는 정보(예: 보정 담당자 이름)에 알맞습니다. 단, customData에 무엇을 적어도 승인 절차나 접근 제어가 강제되지는 않습니다.  
  
기억 팁: customData = 팀 메모장.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### 16. QM-08-016 · D2 2.1 · Beginner · 이해 · doc-verified

What is the main advantage that composition gives a team working with many layers?

> 여러 레이어로 작업하는 팀에게 컴포지션이 주는 가장 큰 장점은 무엇입니까?

- **A.** Files load faster because composition compresses all the data / 컴포지션이 데이터를 압축하므로 파일이 더 빨리 열린다
  - [오답 · 함정: 컴포지션 = 압축] 컴포지션은 압축 기능이 아닙니다. 합치는 규칙입니다.
- **B.** Every layer is merged into one file automatically on each save / 저장할 때마다 모든 레이어가 자동으로 파일 하나로 합쳐진다
  - [오답 · 함정: 컴포지션 = 파일 병합] 컴포지션은 레이어 파일을 그대로 두고 메모리에서 결과를 만듭니다.
- **C.** The result can change without editing the original files / 원본 파일을 고치지 않고 결과를 바꿀 수 있다 ✅
  - [정답] 컴포지션은 여러 레이어의 오피니언을 규칙에 따라 합칩니다. 원본을 고치지 않고(비파괴) 결과를 바꿀 수 있습니다.
- **D.** Conflicting values are averaged so that both teams are satisfied / 충돌하는 값을 평균 내어 두 팀을 모두 만족시킨다
  - [오답 · 함정: 값을 섞는다] 강도 규칙에 따라 하나가 이길 뿐 평균을 내지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 컴포지션의 핵심 장점은 원본을 고치지 않고 결과를 바꾸는 비파괴성입니다.  
  
왜 그런가요?  
컴포지션은 OpenUSD의 핵심 기능입니다. 여러 레이어에 흩어진 오피니언을 규칙에 따라 합쳐 하나의 스테이지를 만듭니다. 원본 파일을 고치지 않고(비파괴) 결과를 바꿀 수 있다는 것이 가장 큰 장점입니다.  
  
기억 팁: 원본은 그대로, 결과만 바뀐다.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### 17. QM-08-017 · D2 2.1 · Intermediate · 이해 · doc-verified

The robot asset you reference contains a payload for its heavy meshes and a variant set for gripper types. Is this a valid design?

> 우리가 레퍼런스하는 로봇 에셋 안에 무거운 메시용 페이로드와 그리퍼 종류용 배리언트 세트가 들어 있습니다. 올바른 설계입니까?

- **A.** Yes, but only after the asset is packaged as a USDZ archive / 그렇다. 단, 에셋을 USDZ 아카이브로 묶은 뒤에만 가능하다
  - [오답 · 함정: USDZ 조건] 아크 조합은 파일 포맷과 관계없습니다. .usda, .usdc 레이어에서도 레퍼런스, 페이로드, 배리언트를 함께 씁니다.
- **B.** No; one asset may use only a single type of arc at a time / 아니다. 에셋 하나는 한 번에 한 종류의 아크만 쓸 수 있다
  - [오답 · 함정: 아크는 하나만] 실제 에셋은 여러 아크를 조합하는 경우가 많습니다.
- **C.** No; payloads are not allowed inside an asset that is referenced / 아니다. 레퍼런스되는 에셋 안에는 페이로드를 둘 수 없다
  - [오답 · 함정: 아크는 중첩 불가] 레퍼런스한 에셋 내부에도 페이로드를 둘 수 있습니다.
- **D.** Yes; arcs can be combined inside one referenced asset / 그렇다. 레퍼런스한 에셋 안에서 아크를 조합할 수 있다 ✅
  - [정답] 컴포지션 메커니즘은 함께 쓸 수 있습니다. 레퍼런스한 에셋 안에 페이로드와 배리언트 세트가 함께 있어도 됩니다.

<details><summary>종합 해설</summary>

정답: D. 아크는 조합해서 쓸 수 있으며, 레퍼런스한 에셋 안에 페이로드와 배리언트 세트를 둘 수 있습니다.  
  
왜 그런가요?  
컴포지션 메커니즘들은 함께 쓸 수 있습니다. 예를 들어 레퍼런스한 로봇 에셋 내부에 페이로드(무거운 메시)와 배리언트 세트(그리퍼 종류)가 들어 있을 수 있습니다. 시험에서는 요구사항에 맞는 메커니즘을 고르는 능력이 중요합니다.  
  
기억 팁: 아크는 레고처럼 조합.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 7단계 '아크는 조합해서 쓴다'

</details>

### 18. QM-08-018 · D2 2.2 · Beginner · 기억 · doc-verified

Within a single layer stack, which layer holds the strongest opinions?

> 하나의 레이어 스택 안에서 가장 강한 오피니언을 가진 레이어는 무엇입니까?

- **A.** The session layer / 세션 레이어 ✅
  - [정답] 레이어 스택의 강도는 세션 레이어, 루트 레이어, subLayers 첫 번째, 두 번째 순입니다.
- **B.** The root layer you opened / 처음 연 루트 레이어
  - [오답 · 함정: 시작점 = 가장 강함] 루트 레이어는 강하지만, 그보다 세션 레이어가 더 강합니다.
- **C.** The first entry in subLayers / subLayers 목록의 첫 번째 항목
  - [오답 · 함정: 첫 서브레이어가 최강] 서브레이어 중에서는 첫 번째가 가장 강하지만, 루트와 세션 레이어보다는 약합니다.
- **D.** Whichever sublayer was saved most recently / 가장 최근에 저장된 서브레이어
  - [오답 · 함정: 최근 저장 = 강함] 강도는 저장 시각과 무관하고 레이어 스택에서의 위치가 정합니다. 그 위치들 중 가장 강한 것은 세션 레이어입니다.

<details><summary>종합 해설</summary>

정답: A. 레이어 스택에서는 세션 레이어가 가장 강합니다.  
  
왜 그런가요?  
레이어 스택은 루트 레이어, 그 서브레이어들, 세션 레이어를 순서대로 묶은 목록입니다. 강한 순서는 세션 레이어 → 루트 레이어 → subLayers 첫 번째 → subLayers 두 번째입니다. subLayers 목록에서는 위에 적힌 것이 이깁니다.  
  
기억 팁: 세션 > 루트 > 위쪽 서브레이어.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 2단계 '첫 번째 순서: 레이어 스택 안에서'

</details>

### 19. QM-08-019 · D2 2.2 · Intermediate · 적용 · doc-verified

A robot prim inherits from the class prim /_class_Robot, which sets color to red. The robot also references an asset that sets color to blue. There is no local opinion. What is the final color?

> 로봇 프림이 클래스 프림 /_class_Robot을 인헤릿하며, 이 클래스는 color를 red로 지정합니다. 로봇은 color를 blue로 지정한 에셋도 레퍼런스합니다. 로컬 오피니언은 없습니다. 최종 색은 무엇입니까?

- **A.** purple, because the two opinions are blended into one value / purple. 두 오피니언이 하나의 값으로 섞이기 때문
  - [오답 · 함정: 값을 섞는다] 컴포지션은 가장 강한 오피니언 하나를 고릅니다. 섞지 않습니다.
- **B.** blue, because the referenced asset holds the original data / blue. 레퍼런스한 에셋이 원본 데이터를 갖고 있기 때문
  - [오답 · 함정: 원본이 이긴다] 원본인지 여부가 아니라 아크 종류가 강도를 정합니다.
- **C.** red, because inherits (I) is stronger than references (R) / red. 인헤릿(I)이 레퍼런스(R)보다 강하기 때문 ✅
  - [정답] LIVRPS에서 I(인헤릿)는 R(레퍼런스)보다 앞에 있어 더 강합니다. 그래서 클래스의 red가 이깁니다.
- **D.** blue, because references are applied after inherits are applied / blue. 레퍼런스가 인헤릿보다 나중에 적용되기 때문
  - [오답 · 함정: 나중 적용 = 승리] 적용 순서가 아니라 LIVRPS 강도 순서가 승자를 정합니다.

<details><summary>종합 해설</summary>

정답: C. LIVRPS에서 인헤릿(I)은 레퍼런스(R)보다 강하므로 클래스의 값이 이깁니다.  
  
왜 그런가요?  
아크끼리는 L 로컬, I 인헤릿, V 배리언트 세트, R 레퍼런스, P 페이로드, S 스페셜라이즈 순으로 강합니다. 인헤릿은 공통 클래스에서 물려받은 값('회사 표준')이고, 레퍼런스는 가져온 에셋 안의 값('납품받은 원본')입니다. 로컬 값이 없으면 I가 R을 이깁니다.  
  
기억 팁: 회사 표준(I) > 납품 원본(R).  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-08-020 · D2 2.2 · Advanced · 분석 · doc-verified

A cell layer references gripper.usda and authors no force value. gripper.usda authors force = 20, and its own sublayer tuning.usda authors force = 35. What is the final force?

> 셀 레이어가 gripper.usda를 레퍼런스하며 force 값은 작성하지 않았습니다. gripper.usda는 force = 20을, 그 서브레이어 tuning.usda는 force = 35를 작성했습니다. 최종 force는 무엇입니까?

- **A.** No value, because references ignore the asset's own sublayers / 값이 없다. 레퍼런스는 에셋의 서브레이어를 무시하기 때문
  - [오답 · 함정: 레퍼런스는 표면만] 레퍼런스는 대상 레이어의 레이어 스택 전체를 가져옵니다.
- **B.** 35, since the sublayer is applied last inside the referenced asset / 35. 레퍼런스된 에셋 안에서 서브레이어가 마지막에 적용된다
  - [오답 · 함정: 나중 적용 = 승리] 레이어 스택에서는 포함하는 레이어가 서브레이어보다 강합니다. 적용 순서는 관계없습니다.
- **C.** 27.5, the average of the two opinions inside the asset / 27.5. 에셋 안 두 오피니언의 평균
  - [오답 · 함정: 값을 섞는다] 컴포지션은 평균을 내지 않습니다. 에셋 안에서도 가장 강한 오피니언 하나만 이깁니다.
- **D.** 20, since inside the asset the including layer beats its sublayer / 20. 에셋 안에서는 포함하는 레이어가 서브레이어보다 강하다 ✅
  - [정답] 아크 안쪽부터 판단합니다. 에셋 안에서 gripper.usda가 서브레이어 tuning.usda보다 강하므로 20이 이기고, 바깥에서는 이 결과가 R 한 칸이 됩니다.

<details><summary>종합 해설</summary>

정답: D. 아크 안에 레이어 스택이 있으면 안쪽부터 판단하며, 포함하는 레이어가 서브레이어보다 강합니다.  
  
왜 그런가요?  
레퍼런스로 가져온 에셋 안에도 자기만의 레이어 스택과 아크가 있습니다. 이때는 안쪽부터 판단합니다. 에셋 안에서 먼저 승자를 정하고, 바깥에서 보면 그 에셋 전체가 R 한 칸이 됩니다. 에셋 안에서는 포함하는 쪽이 서브레이어보다 강하므로 20이 이기고, 셀에 로컬 값이 없으니 최종 값도 20입니다.  
  
기억 팁: 안쪽부터 승자를 정하고, 밖에서는 한 칸.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### 21. QM-08-021 · D2 2.3 · Beginner · 이해 · doc-verified

Requirement: provide a default value that any other opinion, from anywhere, can override. Which arc fits?

> 요구사항: 다른 어떤 오피니언이든, 어디서든 덮어쓸 수 있는 기본값을 제공해야 합니다. 어떤 아크가 맞습니까?

- **A.** Specializes, because it is the weakest arc / 스페셜라이즈. 가장 약한 아크이기 때문 ✅
  - [정답] 스페셜라이즈는 가장 약한 아크라서 다른 어떤 오피니언도 이 기본값을 이길 수 있습니다.
- **B.** Inherits, so that the value spreads to every prim at once / 인헤릿. 값이 모든 프림에 한 번에 퍼지도록
  - [오답 · 함정: 전파 = 기본값] 인헤릿은 일괄 전파용이며 강도가 높아 레퍼런스한 에셋의 값도 이깁니다.
- **C.** References, so that the default is imported from a library / 레퍼런스. 라이브러리에서 기본값을 가져오도록
  - [오답 · 함정: 가져오기 = 기본값] 레퍼런스는 페이로드와 스페셜라이즈보다 강합니다. 가장 약한 기본값이 아닙니다.
- **D.** Sublayers, so that the default sits at the bottom of the stack / 서브레이어. 기본값이 스택 맨 아래에 오도록
  - [오답 · 함정: 맨 아래 레이어 = 가장 약함] 레이어 스택 안의 값은 로컬(L)이라 모든 아크보다 강합니다.

<details><summary>종합 해설</summary>

정답: A. 어디서든 덮어쓸 수 있는 기본값은 가장 약한 아크인 스페셜라이즈로 제공합니다.  
  
왜 그런가요?  
'모든 같은 종류 프림에 한 번에 수정 사항 전파'는 인헤릿(클래스 프림)이고, '기본값은 제공하되 어디서든 덮어쓸 수 있게'는 스페셜라이즈입니다. 스페셜라이즈는 가장 약한 아크라서 다른 어떤 오피니언도 이 기본값을 이길 수 있습니다.  
  
기억 팁: 가장 약한 추천값 = S.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### 22. QM-08-022 · D2 2.3 · Intermediate · 적용 · doc-verified

A conveyor asset must offer choices of color, LOD and module type, picked by selection only. A teammate proposes saving every combination as a separate file copy. What is the better design?

> 컨베이어 에셋이 색상, LOD, 모듈 종류를 선택만으로 고를 수 있어야 합니다. 동료는 모든 조합을 별도의 파일 사본으로 저장하자고 제안합니다. 더 좋은 설계는 무엇입니까?

- **A.** Separate file copies, since copies are easier to find later / 나중에 찾기 쉬우므로 파일 사본을 따로 둔다
  - [오답 · 함정: 사본이 단순하다] 조합마다 사본을 만들면 공통 부분을 고칠 때 모든 사본을 고쳐야 합니다.
- **B.** Variant sets on the asset, one for each kind of choice / 선택 종류마다 하나씩, 에셋에 배리언트 세트를 둔다 ✅
  - [정답] 여러 대안 중 선택하라는 요구는 배리언트 세트입니다. 파일 사본을 늘리는 것보다 관리가 쉽습니다.
- **C.** One sublayer per option, ordered by which option is preferred / 선호도 순으로 정렬한 옵션별 서브레이어
  - [오답 · 함정: 레이어로 선택] 서브레이어는 모두 동시에 합성됩니다. 하나를 고르는 장치가 아닙니다.
- **D.** One payload per option, loading only one of them at any time / 옵션마다 페이로드를 두고 한 번에 하나만 로드한다
  - [오답 · 함정: 로드 = 선택] 페이로드는 무거운 데이터의 로드를 제어합니다. 대안 선택에는 배리언트 세트를 씁니다.

<details><summary>종합 해설</summary>

정답: B. 여러 대안 중 선택하는 요구에는 배리언트 세트가 맞습니다.  
  
왜 그런가요?  
'색상/모듈/LOD 등 여러 대안 중 선택'하라는 요구는 배리언트 세트입니다. 대안을 각각 다른 파일로 복사해 두는 것보다 관리가 쉽습니다. 한 프림에 여러 배리언트 세트를 둘 수 있으므로 선택 종류마다 세트를 하나씩 만듭니다.  
  
기억 팁: 고르기 = 배리언트.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 3단계 '여러 대안 중 선택 → 배리언트 세트'

</details>

### 23. QM-08-023 · D2 2.4 · Intermediate · 이해 · doc-verified

Textures break on partner machines because some layers use absolute paths. A teammate plans to turn every reference into a payload to fix this. What is wrong with the plan?

> 일부 레이어가 절대 경로를 써서 협력사 PC에서 텍스처가 깨집니다. 동료는 이를 고치려고 모든 레퍼런스를 페이로드로 바꾸려 합니다. 이 계획의 문제는 무엇입니까?

- **A.** Payloads cannot hold textures, so every material would vanish / 페이로드는 텍스처를 담을 수 없어 모든 재질이 사라진다
  - [오답 · 함정: 페이로드에 제한] 페이로드로 가져온 레이어도 재질과 텍스처 경로를 담을 수 있습니다.
- **B.** Nothing; payloads rewrite absolute paths into relative ones / 문제없다. 페이로드가 절대 경로를 상대 경로로 바꿔 준다
  - [오답 · 함정: 페이로드 = 경로 정리] 페이로드는 경로를 고치지 않습니다. 로드 여부만 정합니다.
- **C.** Payloads are stronger than references, so textures get hidden / 페이로드가 레퍼런스보다 강해서 텍스처가 가려진다
  - [오답 · 함정: P가 R보다 강하다] 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다.
- **D.** Payloads only control loading; they do not fix broken paths / 페이로드는 로드만 제어할 뿐, 깨진 경로를 고치지 않는다 ✅
  - [정답] 페이로드는 로딩 제어 수단일 뿐입니다. 깨진 절대 경로 같은 이식성 문제는 경로 자체를 고쳐야 합니다.

<details><summary>종합 해설</summary>

정답: D. 페이로드는 로딩 제어 수단일 뿐, 깨진 경로 같은 이식성 문제를 해결하지 않습니다.  
  
왜 그런가요?  
모든 레퍼런스를 페이로드로 바꿀 필요는 없습니다. 작은 에셋은 레퍼런스로 충분합니다. 또 페이로드는 로딩 제어 수단일 뿐, 깨진 절대 경로 같은 이식성 문제나 로드 정책 결정을 대신해 주지 않습니다. 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다.  
  
기억 팁: 페이로드 = 로드 스위치, 경로 수리공이 아니다.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### 24. QM-08-024 · D2 2.4 · Advanced · 분석 · doc-verified

After all payloads are unloaded, the review tool must still list each robot's model type and asset version. Where should kind and assetInfo be authored?

> 페이로드를 모두 언로드한 뒤에도 리뷰 툴이 각 로봇의 모델 종류와 에셋 버전을 보여 줘야 합니다. kind와 assetInfo는 어디에 작성해야 합니까?

- **A.** Inside the payload, right next to the heavy mesh data / 페이로드 안, 무거운 메시 데이터 바로 옆에
  - [오답 · 함정: 관련 데이터는 함께] 페이로드 안에 두면 언로드했을 때 함께 보이지 않습니다.
- **B.** Outside the payload, on the prim that holds the payload / 페이로드 바깥, 페이로드를 가진 프림에 ✅
  - [정답] 식별 정보는 페이로드 바깥에 두고 무거운 메시는 안에 둡니다. 그래야 언로드해도 무엇인지 알 수 있습니다.
- **C.** In the session layer, since that layer is always loaded / 세션 레이어에. 그 레이어는 항상 로드되기 때문
  - [오답 · 함정: 세션 = 영구 기록] 세션 레이어는 기본적으로 저장되지 않는 임시 레이어입니다.
- **D.** In the customData of each mesh inside the payload file / 페이로드 파일 안 각 메시의 customData에
  - [오답 · 함정: customData면 항상 보인다] 페이로드 안에 있으면 어디에 적든 언로드 시 보이지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 언로드해도 알 수 있도록 식별 정보는 페이로드 바깥에 둡니다.  
  
왜 그런가요?  
페이로드를 언로드해도 '이것이 무엇인지' 알 수 있도록, 이름·kind·assetInfo·간단한 바운딩 정보 같은 식별 정보는 페이로드 바깥에 두고 무거운 메시는 안에 둡니다.  
  
기억 팁: 이름표는 밖, 짐은 안.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 5단계 '설계 팁: 식별 정보는 바깥, 무거운 메시는 안'

</details>

### 25. QM-08-025 · D2 2.5 · Beginner · 기억 · doc-verified

What does non-destructive collaboration mean in an OpenUSD pipeline?

> OpenUSD 파이프라인에서 비파괴 협업이란 무엇을 뜻합니까?

- **A.** Writing only your own opinions in a layer you own / 내가 소유한 레이어에 내 오피니언만 작성하는 것 ✅
  - [정답] 남의 원본 파일을 직접 고치지 않고, 내 레이어에 내 오피니언만 작성하는 방식입니다.
- **B.** Making a backup copy before editing another team's file / 다른 팀의 파일을 고치기 전에 백업 사본을 만드는 것
  - [오답 · 함정: 백업 = 비파괴] 백업을 해도 남의 원본을 직접 고치는 것은 그대로입니다.
- **C.** Locking a shared file while another team is editing it / 다른 팀이 편집하는 동안 공유 파일을 잠그는 것
  - [오답 · 함정: 잠금 = 협업] 잠금은 순서대로 고치는 방식입니다. 레이어를 나누는 것이 핵심입니다.
- **D.** Merging every team's edits into the asset file each night / 매일 밤 모든 팀의 수정을 에셋 파일에 합치는 것
  - [오답 · 함정: 병합 = 협업] 원본에 합쳐 넣으면 원본을 고치는 것입니다. 레이어는 따로 둡니다.

<details><summary>종합 해설</summary>

정답: A. 비파괴 협업은 남의 원본을 고치지 않고 내 레이어에 내 오피니언만 쓰는 방식입니다.  
  
왜 그런가요?  
비파괴 협업이란 '남의 원본 파일을 직접 고치지 않고, 내 레이어에 내 오피니언만 작성하는 방식'입니다. 로봇 에셋 팀, 레이아웃 팀, 조명 팀이 각자 자기 레이어를 소유하고, 최종 씬은 이 레이어들을 합성합니다.  
  
기억 팁: 내 레이어, 내 오피니언.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란'

</details>

### 26. QM-08-026 · D2 2.5 · Intermediate · 적용 · doc-verified

The asset team updates robot_asset.usda with improved meshes. layout.usda contains only over "Robot_01" { position }. What happens to the layout change?

> 에셋 팀이 robot_asset.usda의 메시를 개선해 업데이트했습니다. layout.usda에는 over "Robot_01" { 위치 }만 있습니다. 레이아웃 변경은 어떻게 됩니까?

- **A.** It is lost, because the asset file was replaced with a new one / 에셋 파일이 새것으로 바뀌었으므로 사라진다
  - [오답 · 함정: 원본 교체 = 변경 손실] 레이아웃 변경은 layout.usda에 따로 있으므로 사라지지 않습니다.
- **B.** It is kept, and the improved meshes appear as well / 유지되고, 개선된 메시도 함께 보인다 ✅
  - [정답] 희소(sparse) 오버라이드는 바꾼 부분만 담고 있어, 원본이 업데이트되어도 그 부분만 유지되고 나머지는 새 원본을 따릅니다.
- **C.** It must be re-applied by hand after every asset update / 에셋이 업데이트될 때마다 손으로 다시 적용해야 한다
  - [오답 · 함정: 업데이트마다 재작업] 희소 오버라이드는 자동으로 다시 합성됩니다.
- **D.** It blocks the asset update until the layout team approves it / 레이아웃 팀이 승인할 때까지 에셋 업데이트를 막는다
  - [오답 · 함정: 오버라이드 = 잠금] 오버라이드는 다른 레이어의 변경을 막지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 희소 오버라이드는 원본이 업데이트되어도 바꾼 부분만 유지됩니다.  
  
왜 그런가요?  
레이아웃 팀은 에셋 파일을 수정하는 대신 layout.usda에 over "Robot_01" { 위치 } 처럼 필요한 부분만 작성합니다. 이런 희소(sparse) 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지됩니다.  
  
기억 팁: 필요한 것만 덮으면 업데이트도 받는다.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### 27. QM-08-027 · D2 2.6 · Intermediate · 적용 · doc-verified

A conveyor asset defines a speed variant set with slow and fast variants. The asset sets the default selection to slow, and the stronger shot layer sets it to fast. Which variant is used, and why?

> 컨베이어 에셋에 slow와 fast 배리언트를 가진 speed 배리언트 세트가 있습니다. 에셋은 기본 선택을 slow로 정했고, 더 강한 샷 레이어는 fast로 정했습니다. 어떤 배리언트가 쓰이며, 이유는 무엇입니까?

- **A.** neither, because conflicting selections cancel each other out / 둘 다 아니다. 충돌하는 선택은 서로 상쇄된다
  - [오답 · 함정: 충돌 = 무효] 충돌하면 강도 규칙에 따라 하나가 이깁니다. 상쇄되지 않습니다.
- **B.** slow, since the asset that defines the set always decides it / slow. 세트를 정의한 에셋이 항상 선택을 정한다
  - [오답 · 함정: 정의한 쪽이 결정] 선택은 레이어에 적히는 데이터라 더 강한 레이어가 바꿀 수 있습니다.
- **C.** both, since two selections compose both variants together / 둘 다. 선택이 두 개면 두 배리언트가 함께 합성된다
  - [오답 · 함정: 선택이 합쳐진다] 배리언트 세트마다 한 번에 하나만 선택됩니다. 두 선택 중 강한 쪽 하나만 쓰입니다.
- **D.** fast, since a selection is an opinion and the stronger wins / fast. 선택도 오피니언이라 더 강한 쪽이 이긴다 ✅
  - [정답] 배리언트 선택 자체도 오피니언입니다. 에셋의 기본 선택을 씬 레이어의 더 강한 오피니언으로 바꿀 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 배리언트 선택도 오피니언이므로 더 강한 레이어의 선택이 이깁니다.  
  
왜 그런가요?  
배리언트 선택 자체도 오피니언(메타데이터)입니다. 따라서 에셋에서 기본 선택을 정하고, 씬 레이어에서 더 강한 오피니언으로 선택을 바꿀 수 있습니다. 선택은 앱 설정이 아니라 레이어에 적히는 데이터입니다.  
  
기억 팁: 선택도 오피니언, 강한 쪽이 고른다.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### 28. QM-08-028 · D2 2.6 · Intermediate · 이해 · doc-verified

Can one robot prim carry a gripper variant set and a color variant set at the same time?

> 로봇 프림 하나가 그리퍼 배리언트 세트와 색상 배리언트 세트를 동시에 가질 수 있습니까?

- **A.** No; color must be handled by a separate sublayer instead / 아니다. 색상은 별도 서브레이어로 처리해야 한다
  - [오답 · 함정: 색상은 레이어로] 색상 대안도 배리언트 세트로 만들 수 있습니다.
- **B.** No; a prim may carry only one variant set in total / 아니다. 프림 하나에는 배리언트 세트를 하나만 둘 수 있다
  - [오답 · 함정: 세트는 하나만] 그리퍼, 색상, LOD처럼 여러 세트를 한 프림에 둘 수 있습니다.
- **C.** Yes, but only one of the two sets can be active at once / 그렇다. 단, 두 세트 중 하나만 한 번에 활성화된다
  - [오답 · 함정: 세트끼리 배타적] 세트들은 서로 독립적입니다. 그리퍼와 색상을 동시에 고를 수 있습니다.
- **D.** Yes; each set has its own single selection at a time / 그렇다. 세트마다 한 번에 하나씩 따로 선택된다 ✅
  - [정답] 한 프림에 여러 배리언트 세트를 둘 수 있고, 세트마다 한 번에 하나만 선택됩니다.

<details><summary>종합 해설</summary>

정답: D. 한 프림에 여러 배리언트 세트를 둘 수 있고, 세트마다 하나씩 선택됩니다.  
  
왜 그런가요?  
배리언트 세트는 프림에 선택 가능한 대안 묶음을 붙이는 기능입니다. 한 프림에 여러 배리언트 세트(그리퍼, 색상, LOD)를 둘 수 있고, 세트마다 한 번에 하나만 선택됩니다.  
  
기억 팁: 세트는 여러 개, 세트당 선택은 하나.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### 29. QM-08-029 · D2 2.7 · Advanced · 분석 · doc-verified

To change a robot's color, you wrote over "Robt_01" (a typo) under /Cell in your layer. No error appears, and the robot keeps its old color. What really happened?

> 로봇 색을 바꾸려고 내 레이어의 /Cell 아래에 over "Robt_01"(오타)을 작성했습니다. 오류는 없고 로봇은 예전 색 그대로입니다. 실제로 무슨 일이 일어났습니까?

- **A.** USD corrected the path to /Cell/Robot_01 automatically / USD가 경로를 /Cell/Robot_01로 자동으로 고쳤다
  - [오답 · 함정: 오타 자동 보정] USD는 비슷한 이름을 찾아 주지 않습니다. 적힌 경로 그대로 사용합니다.
- **B.** A new, undefined prim spec was made; the robot is unchanged / 정의되지 않은 새 프림 스펙이 생겼고, 로봇은 그대로다 ✅
  - [정답] 경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이라 원래 프림은 바뀌지 않습니다.
- **C.** The color changed, but the viewer cache still shows the old one / 색은 바뀌었지만 뷰어 캐시가 예전 색을 보여 준다
  - [오답 · 함정: 캐시 문제] 오피니언이 다른 경로에 쓰였으므로 실제로 로봇의 색은 바뀌지 않았습니다.
- **D.** The stage dropped the real robot because of the wrong path / 잘못된 경로 때문에 스테이지가 실제 로봇을 빼 버렸다
  - [오답 · 함정: 오타가 원본을 지운다] 잘못된 over는 원래 프림에 아무 영향도 주지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 경로가 틀린 over는 오류 없이 새 프림 스펙을 만들 뿐, 원래 프림은 바뀌지 않습니다.  
  
왜 그런가요?  
보이지 않는 오피니언을 진단할 때는 경로와 활성 상태도 확인합니다. 경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이라 원래 프림은 바뀌지 않습니다. GetPrimStack()이나 usdview로 의도한 경로에 오피니언이 있는지 확인합니다.  
  
기억 팁: 오타 over = 엉뚱한 주소에 쓴 메모.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### 30. QM-08-030 · D3 3.1 · Intermediate · 적용 · doc-verified

The lighting team and the layout team take turns editing the same layout.usda, and they keep overwriting each other's work. What is the best structural fix?

> 조명팀과 레이아웃팀이 같은 layout.usda를 번갈아 고치면서 서로의 작업을 계속 덮어씁니다. 가장 좋은 구조적 해결책은 무엇입니까?

- **A.** Give each workstream its own sublayer in the shot / 샷에서 워크스트림마다 서브레이어를 하나씩 준다 ✅
  - [정답] 워크스트림마다 서브레이어를 두면 각 팀이 자기 레이어에만 쓰므로 서로의 파일을 덮어쓰지 않고 병렬로 작업할 수 있습니다.
- **B.** Add a stricter schedule so the teams never edit on the same day / 두 팀이 같은 날 편집하지 않도록 더 엄격한 일정을 둔다
  - [오답 · 함정: 일정으로 해결] 일정 조정은 순차 작업일 뿐입니다. 파일을 나누면 동시에 작업할 수 있습니다.
- **C.** Save a new copy of layout.usda after every single edit session / 편집할 때마다 layout.usda의 새 사본을 저장한다
  - [오답 · 함정: 사본이 이력] 사본을 늘리면 어느 것이 맞는지 알 수 없게 됩니다. 이력은 버전 관리 도구가 맡습니다.
- **D.** Put the lighting values inside a variant of the layout file / 조명 값을 레이아웃 파일의 배리언트 안에 넣는다
  - [오답 · 함정: 팀 = 배리언트] 배리언트는 대안 중 하나를 고르는 장치입니다. 조명과 레이아웃은 동시에 필요합니다.

<details><summary>종합 해설</summary>

정답: A. 워크스트림마다 서브레이어를 하나씩 두면 서로 덮어쓰지 않고 병렬 작업할 수 있습니다.  
  
왜 그런가요?  
워크스트림은 한 팀이나 역할이 책임지는 작업 흐름입니다. 워크스트림마다 서브레이어를 하나씩 두고, 충돌 시 이겨야 할 작업을 앞에 둡니다. 여러 팀이 각자 레이어에 작성하므로 서로의 파일을 덮어쓰지 않고 병렬 작업이 가능합니다.  
  
기억 팁: 팀 하나 = 레이어 하나.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 3단계 '레이어 배치와 강도 순서'

</details>

### 31. QM-08-031 · D3 3.2 · Beginner · 이해 · doc-verified

A workflow diagram shows only 'CAD → [USD] → Simulator'. Why is this considered a bad example?

> 어떤 워크플로 다이어그램에 'CAD → [USD] → 시뮬레이터'만 있습니다. 이것이 나쁜 예로 꼽히는 이유는 무엇입니까?

- **A.** It hides who exports, who reviews, and what data survives / 누가 내보내고 누가 검토하며 어떤 데이터가 남는지 알 수 없다 ✅
  - [정답] 'USD'라는 상자 하나만으로는 누가 내보내는지, 누가 검토하는지, 재질과 조인트가 살아남는지 알 수 없습니다.
- **B.** It uses too many boxes for such a small and simple pipeline / 작고 단순한 파이프라인에 비해 상자가 너무 많다
  - [오답 · 함정: 단순할수록 좋다] 문제는 상자가 많은 것이 아니라 필요한 정보가 빠진 것입니다.
- **C.** USD should never appear as a box inside a workflow diagram / USD는 워크플로 다이어그램에 상자로 나오면 안 된다
  - [오답 · 함정: USD 표시 금지] USD 산출물을 표시하는 것은 괜찮습니다. 생산자, 검사, 소유자가 함께 있어야 합니다.
- **D.** Arrows must always point from the simulator back to the CAD tool / 화살표는 항상 시뮬레이터에서 CAD 툴 쪽으로 향해야 한다
  - [오답 · 함정: 방향이 반대] 데이터는 생산자에서 소비자로 흐릅니다. 방향이 문제가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 상자 하나짜리 USD 다이어그램은 책임, 검사, 전달되는 데이터를 보여 주지 못합니다.  
  
왜 그런가요?  
좋은 워크플로 다이어그램에는 생산자, 산출물, 소비자, 검사, 화살표 라벨, 소유자가 있습니다. 'CAD → [USD] → 시뮬레이터'는 나쁜 예입니다. 'USD'라는 상자만으로는 누가 내보내는지, 누가 검토하는지, 재질과 조인트가 살아남는지 알 수 없습니다.  
  
기억 팁: 상자 하나 = 정보 없음.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 4단계 '나쁜 예: 상자 하나짜리 USD'

</details>

### 32. QM-08-032 · D3 3.2 · Intermediate · 이해 · doc-verified

In a workflow diagram, which items belong in a 'Check' step between producer and consumer?

> 워크플로 다이어그램에서 생산자와 소비자 사이의 '검사' 단계에 들어가는 항목은 무엇입니까?

- **A.** The names of the files that each team happens to be editing / 각 팀이 마침 편집하고 있는 파일 이름들
  - [오답 · 함정: 진행 상황 = 검사] 편집 중인 파일 목록은 상태 정보일 뿐, 산출물을 확인하는 검사가 아닙니다.
- **B.** Asset validation, unit and axis checks, and review approval / 에셋 검증, 단위·축 확인, 리뷰 승인 ✅
  - [정답] 검사 단계에는 usdchecker 같은 에셋 검증, 단위·축 확인, 리뷰 승인이 들어갑니다.
- **C.** The renderer each artist personally prefers for previews / 각 아티스트가 개인적으로 선호하는 미리보기 렌더러
  - [오답 · 함정: 취향 = 기준] 개인 취향은 검사 기준이 아닙니다. 산출물이 규칙을 지키는지 확인해야 합니다.
- **D.** The total number of layers in the whole project so far / 지금까지 프로젝트 전체의 레이어 수
  - [오답 · 함정: 숫자 = 검사] 레이어 수는 산출물이 올바른지 알려 주지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 검사 단계에는 에셋 검증, 단위·축 확인, 리뷰 승인을 둡니다.  
  
왜 그런가요?  
검사(Check)는 에셋 검증(usdchecker 등), 단위·축 확인, 리뷰 승인입니다. 화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다. 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다.  
  
기억 팁: 검사 = 검증 + 단위·축 + 승인.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### 33. QM-08-033 · D3 3.3 · Beginner · 이해 · doc-verified

A modeler names the top prim of an arm asset Arm_v7 so reviewers can see the release. What problem does this create for other teams?

> 모델러가 리뷰어에게 릴리스를 보여 주려고 팔 에셋의 최상위 프림 이름을 Arm_v7로 지었습니다. 이것이 다른 팀에 어떤 문제를 만듭니까?

- **A.** USD automatically strips version numbers from names / USD가 이름에서 버전 번호를 자동으로 지우기 때문
  - [오답 · 함정: 자동 정리] USD는 이름을 바꾸지 않습니다. 적힌 그대로 경로가 됩니다.
- **B.** Prim names are not allowed to contain any digits at all / 프림 이름에는 숫자를 전혀 쓸 수 없기 때문
  - [오답 · 함정: 숫자 금지] 숫자로 시작하지만 않으면 프림 이름에 숫자를 쓸 수 있습니다.
- **C.** Underscores are forbidden characters in prim names / 밑줄은 프림 이름에 쓸 수 없는 문자이기 때문
  - [오답 · 함정: 밑줄 금지] 프림 이름에는 영문자, 숫자, 밑줄을 쓸 수 있습니다.
- **D.** The path would change with every version bump / 버전이 오를 때마다 경로가 바뀌기 때문 ✅
  - [정답] 버전 번호를 프림 이름에 넣으면(Arm_v7) 버전업마다 경로가 바뀌어, 그 경로에 기댄 오버라이드와 릴레이션십이 깨집니다.

<details><summary>종합 해설</summary>

정답: D. 버전은 프림 이름이 아니라 릴리스 식별자로 기록합니다.  
  
왜 그런가요?  
버전 번호를 프림 이름에 넣으면(Robot_v3) 버전업마다 경로가 바뀌므로 피해야 합니다. 버전은 assetInfo나 버전 관리 시스템의 릴리스 식별자로 따로 기록합니다.  
  
기억 팁: 이름은 고정, 버전은 따로.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 5단계 '버전 번호는 이름에 넣지 않는다'

</details>

### 34. QM-08-034 · D3 3.3 · Intermediate · 분석 · doc-verified

The asset team renames the file gripper.usda to gripper_2f.usda but keeps every prim path inside it. What breaks?

> 에셋팀이 파일 gripper.usda의 이름을 gripper_2f.usda로 바꾸고, 안의 프림 경로는 모두 그대로 두었습니다. 무엇이 깨집니까?

- **A.** Nothing, because USD tracks file renames automatically / 없다. USD가 파일 이름 변경을 자동으로 추적한다
  - [오답 · 함정: 자동 추적] USD는 파일 이름 변경을 추적하지 않습니다. 가리키는 경로가 그대로 남습니다.
- **B.** Path-based overrides and relationship targets on its prims / 그 프림에 대한 경로 기반 오버라이드와 릴레이션십 타깃
  - [오답 · 함정: 파일 이름 = 프림 경로] 프림 경로는 바뀌지 않았습니다. 경로 기반 오버라이드는 프림 경로를 바꿀 때 깨집니다.
- **C.** References and sublayers that point to the old file path / 예전 파일 경로를 가리키는 레퍼런스와 서브레이어 ✅
  - [정답] 파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스·서브레이어의 에셋 경로가 깨집니다. 프림 경로는 그대로라 경로 기반 오버라이드는 영향이 없습니다.
- **D.** Only the textures, because file names affect materials only / 텍스처만. 파일 이름은 재질에만 영향을 준다
  - [오답 · 함정: 파일 = 재질] 이 파일을 가리키는 모든 레퍼런스와 서브레이어가 영향을 받습니다.

<details><summary>종합 해설</summary>

정답: C. 파일 이름 변경은 에셋 경로를, 프림 경로 변경은 경로 기반 오버라이드를 깨뜨립니다.  
  
왜 그런가요?  
파일 이름 변경과 프림 경로 변경은 다른 영향을 줍니다. 파일 이름을 바꾸면 그 파일을 가리키는 레퍼런스/서브레이어의 에셋 경로가 깨집니다. 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다.  
  
기억 팁: 파일명 → 에셋 경로, 프림명 → 오버라이드.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 3단계 '파일 이름 변경 vs 프림 경로 변경'

</details>

### 35. QM-08-035 · D3 3.4 · Intermediate · 분석 · doc-verified

For a customer delivery, a team saves only the shot's layer stack structure. Months later they cannot reproduce the delivered images. What should they have recorded?

> 고객 납품 때 한 팀이 샷의 레이어 스택 구조만 저장했습니다. 몇 달 뒤 납품한 이미지를 재현할 수 없습니다. 무엇을 기록했어야 합니까?

- **A.** The file sizes of the layers, to compare them later on / 나중에 비교할 수 있도록 레이어 파일 크기
  - [오답 · 함정: 크기 = 버전] 파일 크기는 버전을 정확히 알려 주지 않습니다.
- **B.** A screenshot of the layer stack panel taken in the viewer / 뷰어에서 찍은 레이어 스택 패널 스크린샷
  - [오답 · 함정: 구조 그림 = 재현] 스크린샷도 구조만 보여 줍니다. 각 파일의 버전은 알 수 없습니다.
- **C.** Only the root layer file, since it lists all its sublayers / 모든 서브레이어를 나열하므로 루트 레이어 파일만
  - [오답 · 함정: 루트면 충분] 루트는 경로만 담습니다. 그 경로의 파일 내용이 바뀌면 재현할 수 없습니다.
- **D.** A manifest of exact versions of every asset and texture used / 사용한 모든 에셋과 텍스처의 정확한 버전 매니페스트 ✅
  - [정답] 구조만으로는 각 파일이 어떤 버전이었는지 알 수 없습니다. 텍스처를 포함한 모든 의존성의 정확한 버전 목록을 기록해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 재현하려면 모든 에셋과 의존성의 정확한 버전 목록(매니페스트)을 기록해야 합니다.  
  
왜 그런가요?  
레이어 스택 구조만 저장해도, 그 안의 각 파일이 어떤 버전이었는지 모르면 재현이 불가능합니다. 따라서 리뷰나 납품 시점에는 이 결과물을 만든 모든 에셋과 의존성(텍스처 포함)의 정확한 버전 목록(매니페스트)을 기록해야 합니다.  
  
기억 팁: 구조 + 정확한 버전 = 재현.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 3단계 '구조만으로는 재현할 수 없다'

</details>

### 36. QM-08-036 · D3 3.4 · Beginner · 기억 · doc-verified

Which part of OpenUSD can be customized so that a logical asset identifier maps to a specific version?

> 논리적 에셋 식별자를 특정 버전으로 매핑하도록 커스터마이즈할 수 있는 OpenUSD 구성 요소는 무엇입니까?

- **A.** The UsdShade material binding / UsdShade 재질 바인딩
  - [오답 · 함정: 바인딩 = 매핑] 재질 바인딩은 메시와 재질을 연결합니다. 에셋 버전과 관계없습니다.
- **B.** The Hydra render index / Hydra 렌더 인덱스
  - [오답 · 함정: Hydra가 파일을 찾는다] 렌더 인덱스는 그릴 대상을 관리합니다. 파일 경로 해석과 관계없습니다.
- **C.** The session layer stack / 세션 레이어 스택
  - [오답 · 함정: 세션 = 버전 선택] 세션 레이어는 임시 오피니언을 담습니다. 식별자를 버전으로 매핑하지 않습니다.
- **D.** The asset resolver (Ar) / 에셋 해석기(Ar) ✅
  - [정답] 에셋 해석기(Ar, Asset Resolver)를 커스터마이즈하면 논리적 식별자를 특정 버전으로 매핑할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 에셋 해석기(Ar)를 커스터마이즈하면 논리적 식별자를 특정 버전으로 매핑할 수 있습니다.  
  
왜 그런가요?  
OpenUSD의 에셋 해석기(Ar, Asset Resolver)를 커스터마이즈하면 논리적 식별자를 특정 버전으로 매핑하는 방식도 쓸 수 있습니다. 재현성을 위해서는 어떤 식별자가 어떤 버전을 가리켰는지 기록되어야 합니다.  
  
기억 팁: 식별자 → 버전 = Ar.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 5단계 '에셋 해석기와 승인 기록'

</details>

### 37. QM-08-037 · D3 3.5 · Beginner · 적용 · doc-verified

Your team needs to record the mass of each robot link. What should you check before inventing a custom property?

> 팀이 로봇 링크마다 질량을 기록해야 합니다. 커스텀 프로퍼티를 새로 만들기 전에 무엇을 확인해야 합니까?

- **A.** Whether the property name can be written in Korean letters / 프로퍼티 이름을 한글로 쓸 수 있는지
  - [오답 · 함정: 이름 표기가 먼저] 이름 표기보다 이미 표준 스키마에 같은 개념이 있는지가 먼저입니다.
- **B.** Whether a standard schema such as UsdPhysics already covers it / UsdPhysics 같은 표준 스키마에 이미 있는지 ✅
  - [정답] 먼저 기존 스키마를 찾습니다. 질량은 UsdPhysics에 있으며, 표준을 쓰면 다른 툴과의 호환성이 가장 좋습니다.
- **C.** Whether every value can be stored as customData instead / 모든 값을 customData로 대신 저장할 수 있는지
  - [오답 · 함정: customData가 만능] customData는 툴이 계산에 쓰지 않는 메모용입니다. 질량은 물리 엔진이 읽어야 합니다.
- **D.** Whether the file is saved as .usdc before adding the property / 프로퍼티를 추가하기 전에 파일을 .usdc로 저장했는지
  - [오답 · 함정: 포맷이 먼저] 포맷은 같은 내용을 다르게 저장할 뿐입니다. 확장 결정과 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 확장하기 전에 UsdPhysics, UsdGeom 같은 기존 스키마에 해당 개념이 있는지 먼저 확인합니다.  
  
왜 그런가요?  
이미 UsdPhysics(질량, 조인트), UsdGeom(바운드, 가시성), UsdShade 등에 해당 개념이 있는지 먼저 찾습니다. 표준을 쓰면 다른 툴과의 호환성이 가장 좋습니다. 표준에 없을 때 커스텀 프로퍼티나 커스텀 스키마를 고려합니다.  
  
기억 팁: 새로 만들기 전에 표준부터.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 1단계 '기존 스키마부터 확인'

</details>

### 38. QM-08-038 · D3 3.5 · Intermediate · 분석 · doc-verified

A single internal tool reads sss:toolMassKg, a namespaced custom property documented on the wiki. What is the main trade-off of this choice?

> 사내 툴 하나가 위키에 문서화된 네임스페이스 커스텀 프로퍼티 sss:toolMassKg를 읽습니다. 이 선택의 주된 장단점은 무엇입니까?

- **A.** It requires compiling C++ code before the property can be authored / 프로퍼티를 작성하기 전에 C++ 코드를 컴파일해야 한다
  - [오답 · 함정: 커스텀 = 컴파일] 커스텀 프로퍼티는 코드 없이 바로 작성할 수 있습니다.
- **B.** Every other application will read it exactly like a standard schema / 다른 모든 애플리케이션이 표준 스키마처럼 똑같이 읽는다
  - [오답 · 함정: 문서화 = 표준] 위키 문서는 사람을 위한 설명입니다. 다른 앱이 자동으로 의미를 이해하지 않습니다.
- **C.** Fast and light, but type, default and validation aren't enforced / 빠르고 가볍지만, 타입·기본값·검증 규칙이 강제되지 않는다 ✅
  - [정답] 한 툴만 쓰는 데이터라면 커스텀 프로퍼티와 문서로 충분할 수 있습니다. 다만 타입·기본값·검증 규칙은 강제되지 않습니다.
- **D.** It makes the property time-sampled and impossible to set as default / 프로퍼티가 타임 샘플이 되어 기본값으로 설정할 수 없게 된다
  - [오답 · 함정: 커스텀 = 시간 데이터] 커스텀 프로퍼티도 기본값과 타임 샘플을 모두 가질 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 커스텀 프로퍼티는 빠르고 가볍지만 타입·기본값·검증 규칙을 강제하지 않습니다.  
  
왜 그런가요?  
특정 툴 한 곳에서만 쓰는 데이터라면, 네임스페이스를 붙인 커스텀 프로퍼티(예: sss:maxPayloadKg)와 문서화로 충분할 수 있습니다. 빠르고 가볍지만, 타입·기본값·검증 규칙이 강제되지 않습니다. 여러 소비자가 같은 의미로 읽어야 하면 커스텀 스키마를 고려합니다.  
  
기억 팁: 커스텀 프로퍼티 = 가볍지만 느슨함.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다'

</details>

### 39. QM-08-039 · D3 3.6 · Advanced · 적용 · doc-verified

The asset team will move from v1.3 to v1.4 and rename several materials. Ten shots use the robot. Which handoff procedure is best?

> 에셋팀이 v1.3에서 v1.4로 올리며 재질 이름 몇 개를 바꿀 예정입니다. 샷 10개가 이 로봇을 씁니다. 가장 좋은 핸드오프 절차는 무엇입니까?

- **A.** Announce, keep shots pinned, and rerun checks as each one moves / 미리 공지, 샷 버전 고정, 옮길 때 검사 재실행 ✅
  - [정답] 바뀌는 내용을 미리 공지하고, 각 샷은 버전을 고정해 갑자기 깨지지 않게 하며, v1.4로 옮길 때 영향받는 검사를 다시 실행합니다.
- **B.** Switch all ten shots to v1.4 at once overnight without notice / 공지 없이 밤사이 샷 10개를 한꺼번에 v1.4로 바꾼다
  - [오답 · 함정: 한 번에 빨리] 몰래 한꺼번에 바꾸면 준비되지 않은 샷이 갑자기 깨집니다.
- **C.** Forbid material renames forever so no shot ever has to change / 어떤 샷도 바뀌지 않도록 재질 이름 변경을 영원히 금지한다
  - [오답 · 함정: 변경 금지] 이름 변경을 영원히 막는 것은 좋은 방법이 아닙니다.
- **D.** Keep the v1.3 approvals, since the geometry did not change at all / 형상은 바뀌지 않았으니 v1.3 승인을 그대로 유지한다
  - [오답 · 함정: 형상만 중요] 재질 이름이 바뀌면 재질 바인딩과 렌더 확인을 다시 해야 합니다.

<details><summary>종합 해설</summary>

정답: A. 상위 에셋이 바뀔 때는 공지, 버전 고정, 검사 재실행을 지킵니다.  
  
왜 그런가요?  
에셋팀이 v1.3에서 v1.4로 올리며 재질 이름을 바꿨다면 세 가지를 지킵니다. ① 바뀌는 내용을 미리 공지합니다. ② 각 샷은 사용하는 버전을 고정(pin)해 두어 준비되지 않은 샷이 갑자기 깨지지 않게 합니다. ③ 샷을 v1.4로 옮길 때 영향을 받는 검사(재질 바인딩, 렌더 확인 등)를 다시 실행합니다.  
  
기억 팁: 공지 → 고정 → 옮기며 재검사.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 4단계 '상위 에셋이 바뀔 때의 핸드오프 절차'

</details>

### 40. QM-08-040 · D3 3.7 · Intermediate · 이해 · doc-verified

An artist says, 'The asset opens perfectly on my workstation, so it is portable.' Why is this not enough?

> 한 아티스트가 '내 PC에서 에셋이 완벽하게 열리니 이식성은 문제없다'고 말합니다. 이것으로 충분하지 않은 이유는 무엇입니까?

- **A.** Portability can only be shown by converting the asset to USDZ / 이식성은 에셋을 USDZ로 바꿔야만 증명할 수 있다
  - [오답 · 함정: USDZ = 이식성 증명] 패키징해도 깨끗한 환경에서 열어 보는 검증은 여전히 필요합니다.
- **B.** Workstations can never open USD files the way servers do / 작업용 PC는 서버와 같은 방식으로 USD 파일을 열 수 없다
  - [오답 · 함정: PC는 신뢰 불가] 문제는 PC 종류가 아니라 그 PC에만 있는 경로와 설정입니다.
- **C.** Local paths or plugins may be why it opens; test in a clean setup / 로컬 경로나 플러그인 덕분일 수 있으니 깨끗한 환경에서 확인해야 한다 ✅
  - [정답] 작성자 PC에만 있는 절대 경로 텍스처나 플러그인 때문에 열렸을 수 있습니다. 깨끗한 환경에서 열어 봐야 합니다.
- **D.** The artist must reopen the file three times to confirm it works / 제대로 되는지 확인하려면 아티스트가 파일을 세 번 다시 열어야 한다
  - [오답 · 함정: 반복 확인] 같은 PC에서 여러 번 열어도 같은 로컬 설정에 기대게 됩니다.

<details><summary>종합 해설</summary>

정답: C. 작성자 PC에서 열린다는 것은 이식성의 증거가 아니므로 깨끗한 환경에서 확인합니다.  
  
왜 그런가요?  
계약은 검증되어야 의미가 있습니다. usdchecker 같은 자동 검사로 규칙 위반을 찾고, 작성자의 로컬 경로·플러그인·환경변수가 없는 깨끗한 환경에서 열어 봐야 합니다. 작성자 PC에서 잘 열린다는 것은 이식성의 증거가 아닙니다.  
  
기억 팁: 내 PC ≠ 모두의 PC.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다'

</details>

### 41. QM-08-041 · D3 3.7 · Advanced · 분석 · doc-verified

A supplier delivers millimeter data in Y-up with no metersPerUnit authored. Your asset guideline requires meters and Z-up. It opens fine in the supplier's tool. What should intake validation do?

> 협력사가 metersPerUnit을 적지 않은 밀리미터 데이터를 Y-up으로 납품했습니다. 우리 가이드라인은 미터와 Z-up을 요구합니다. 협력사 툴에서는 잘 열립니다. 접수 단계의 검증은 무엇을 해야 합니까?

- **A.** Fail it and require declared units and axis or a documented conversion / 실패 처리 후 단위·축 선언이나 문서화된 변환을 요구 ✅
  - [정답] 접수 검증은 이 납품을 실패로 처리하고, 단위와 축을 제대로 선언해 다시 보내거나 문서로 기록된 변환 절차를 거치도록 요구합니다.
- **B.** Accept it, because it opened correctly in the supplier's own tool / 협력사 툴에서 잘 열렸으므로 그대로 받아들인다
  - [오답 · 함정: 열리면 합격] 다른 툴에서 열렸다는 것은 우리 계약을 지켰다는 뜻이 아닙니다.
- **C.** Quietly fix the source file and use it without telling anyone / 아무에게도 말하지 않고 원본 파일을 몰래 고쳐 쓴다
  - [오답 · 함정: 몰래 수정] 원본을 몰래 고쳐 쓰면 계약이 의미를 잃고 같은 문제가 반복됩니다.
- **D.** Accept it, because USD converts units and axes automatically / USD가 단위와 축을 자동으로 변환하므로 받아들인다
  - [오답 · 함정: 자동 변환] USD는 단위와 축을 자동으로 변환해 주지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 계약을 어긴 납품은 접수 단계에서 실패로 처리하고 수정이나 문서화된 변환을 요구합니다.  
  
왜 그런가요?  
협력사가 단위를 적지 않은 밀리미터 데이터를 Y-up으로 보냈는데 가이드라인이 미터·Z-up을 요구한다면, 접수 단계의 검증은 이 납품을 실패로 처리하고 단위와 축을 제대로 선언해 다시 보내거나 문서로 기록된 변환 절차를 거치도록 요구해야 합니다. USD는 단위와 축을 자동으로 변환해 주지 않습니다.  
  
기억 팁: 계약 위반 = 접수 거절, 몰래 고치지 않는다.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 5단계 '계약을 지키지 않은 납품이 들어오면', 6단계 '몰래 고치지 않는다'

</details>

### 42. QM-08-042 · D3 3.8 · Intermediate · 분석 · doc-verified

Shots wait an average of four days for review sign-off because only one supervisor can approve. A teammate proposes converting all references to payloads to speed things up. What is the right response?

> 승인할 수 있는 감독이 한 명뿐이라 샷이 리뷰 승인을 평균 4일 기다립니다. 동료는 속도를 높이려고 모든 레퍼런스를 페이로드로 바꾸자고 제안합니다. 올바른 대응은 무엇입니까?

- **A.** The bottleneck is process, so fix reviewers and approval steps / 병목이 프로세스이므로 리뷰 담당자와 승인 절차를 정비한다 ✅
  - [정답] 승인 대기열이 느린 문제는 레퍼런스를 페이로드로 바꾼다고 해결되지 않습니다. 병목이 사람·프로세스에 있으면 해결책도 프로세스입니다.
- **B.** Agree, since payloads make every part of the pipeline faster / 동의한다. 페이로드는 파이프라인의 모든 부분을 빠르게 한다
  - [오답 · 함정: 기능이 모든 것을 빠르게] 페이로드는 로딩을 제어할 뿐, 사람의 승인 속도와 관계없습니다.
- **C.** Agree, but also enable instancing on every prim in the scene / 동의하고, 씬의 모든 프림에 인스턴싱도 켠다
  - [오답 · 함정: 기능을 더할수록 좋다] 측정된 병목과 맞지 않는 기능을 더해도 지연은 줄지 않습니다.
- **D.** Flatten all shots into one file so the supervisor reviews faster / 감독이 더 빨리 보도록 모든 샷을 파일 하나로 평탄화한다
  - [오답 · 함정: 파일을 합치면 빨라진다] 파일 구조를 바꿔도 승인할 사람이 한 명이라는 병목은 그대로입니다.

<details><summary>종합 해설</summary>

정답: A. 병목이 사람·프로세스에 있으면 해결책도 프로세스입니다.  
  
왜 그런가요?  
먼저 병목을 측정하고 그에 맞는 기능을 고릅니다. 리뷰 승인이 늦어서 일정이 지연되면 리뷰 담당자·절차를 정비합니다. 승인 대기열이 느린 문제는 레퍼런스를 페이로드로 바꾼다고 해결되지 않습니다.  
  
기억 팁: 사람 문제에는 절차로.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 5단계 '병목이 사람이면 해결책도 프로세스'

</details>

### 43. QM-08-043 · D4 4.1 · Intermediate · 적용 · doc-verified

How should a team phrase the expected benefit of adopting OpenUSD in a proposal?

> OpenUSD 도입 제안서에서 기대 효과를 어떻게 표현해야 합니까?

- **A.** As a proven fact, since other companies already use OpenUSD / 다른 회사들이 이미 쓰고 있으므로 증명된 사실로
  - [오답 · 함정: 남이 쓰면 증명] 다른 회사의 사례가 우리 환경에서의 효과를 보장하지 않습니다.
- **B.** As a hypothesis to test, e.g. checking a handoff-time cut in a pilot / 검증할 가설로. 예: 파일럿에서 핸드오프 시간 단축을 확인한다 ✅
  - [정답] 도입 효과는 증명된 사실이 아니라 검증할 가설입니다. 파일럿에서 확인할 수 있는 형태로 제안합니다.
- **C.** As a feature list, naming every arc and schema that USD offers / USD가 제공하는 모든 아크와 스키마를 나열한 기능 목록으로
  - [오답 · 함정: 기능 = 가치] 가치는 기능이 아니라 이해관계자에게 생기는 결과로 설명합니다.
- **D.** As an activity target, such as converting 1,000 files to USD / USD 파일 1,000개 변환 같은 활동 목표로
  - [오답 · 함정: 활동 = 결과] 변환한 파일 수는 활동 지표이지 결과(outcome)가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 도입 효과는 파일럿에서 검증할 가설로 제안합니다.  
  
왜 그런가요?  
도입 효과는 증명된 사실이 아니라 검증할 가설입니다. '파일럿 프로젝트에서 핸드오프 시간을 X% 줄일 수 있는지 확인한다'처럼 테스트 가능한 형태로 제안합니다. 'USD 파일 1,000개 변환' 같은 활동 지표는 결과가 아닙니다.  
  
기억 팁: 효과 = 시험할 가설.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 5단계 '효과는 검증할 가설'

</details>

### 44. QM-08-044 · D4 4.2 · Beginner · 이해 · doc-verified

Why does Hydra exist between applications and renderers?

> Hydra가 애플리케이션과 렌더러 사이에 있는 이유는 무엇입니까?

- **A.** It converts every USD layer into a single flattened image file / 모든 USD 레이어를 평탄화된 이미지 파일 하나로 바꾼다
  - [오답 · 함정: Hydra = 변환기] Hydra는 렌더링 연결 구조입니다. 레이어를 평탄화하지 않습니다.
- **B.** A shared connection layer avoids custom code per app and renderer / 공통 연결 구조로 앱·렌더러별 연결 코드를 줄인다 ✅
  - [정답] 앱마다 렌더러마다 연결 코드를 따로 만들면 일이 끝없이 늘어납니다. Hydra는 그 사이에 공통 연결 구조를 둡니다.
- **C.** It replaces composition so the renderer can read files directly / 렌더러가 파일을 직접 읽도록 컴포지션을 대신한다
  - [오답 · 함정: Hydra가 합성] 컴포지션은 USD 스테이지가 합니다. Hydra는 합성된 장면을 렌더러에 넘깁니다.
- **D.** It guarantees every renderer produces an identical final image / 모든 렌더러가 똑같은 최종 이미지를 내도록 보장한다
  - [오답 · 함정: 공통 구조 = 같은 이미지] Hydra 호환은 데이터를 주고받는다는 뜻일 뿐, 이미지가 같다는 뜻이 아닙니다.

<details><summary>종합 해설</summary>

정답: B. Hydra는 앱과 렌더러 사이의 공통 연결 구조입니다.  
  
왜 그런가요?  
렌더러는 3D 장면 데이터를 받아 이미지로 만드는 프로그램입니다. 앱마다 렌더러마다 연결 코드를 따로 만들면 일이 끝없이 늘어납니다. Hydra는 그 사이에 공통 연결 구조를 두어 이 문제를 줄입니다.  
  
기억 팁: N×M 연결 → 공통 다리 하나.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 1단계 '렌더러란 무엇이고, 왜 Hydra가 필요한가'

</details>

### 45. QM-08-045 · D4 4.2 · Intermediate · 적용 · doc-verified

In a Hydra-enabled application, you want to view the same robot cell with a different renderer. What do you change?

> Hydra를 지원하는 애플리케이션에서 같은 로봇 셀을 다른 렌더러로 보고 싶습니다. 무엇을 바꿉니까?

- **A.** The scene delegate, replacing UsdImaging with the renderer / UsdImaging을 렌더러로 바꿔 씬 델리게이트를 교체한다
  - [오답 · 함정: 씬 델리게이트 = 렌더러] 씬 델리게이트는 장면을 넘기는 쪽입니다. 렌더러 연결부는 렌더 델리게이트입니다.
- **B.** The scene's layers, rewriting them for the new renderer / 새 렌더러에 맞게 씬의 레이어를 다시 작성한다
  - [오답 · 함정: 렌더러마다 데이터] 같은 USD 데이터를 여러 렌더러가 받을 수 있습니다. 레이어를 고칠 필요가 없습니다.
- **C.** Only the render delegate; the USD data stays the same / 렌더 델리게이트만 바꾼다. USD 데이터는 그대로다 ✅
  - [정답] Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다. 렌더러 교체는 USD 데이터 변경이 아닙니다.
- **D.** The file format, saving the stage as .usdc for that renderer / 그 렌더러용으로 스테이지를 .usdc로 저장해 포맷을 바꾼다
  - [오답 · 함정: 렌더러마다 포맷] 파일 포맷은 렌더러 선택과 관계없습니다. 같은 스테이지를 어느 렌더 델리게이트로든 볼 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. Hydra 앱에서는 렌더 델리게이트만 바꿔 같은 장면을 다른 렌더러로 봅니다.  
  
왜 그런가요?  
OpenUSD에는 Storm이 포함되어 있고, 여러 상용·오픈소스 렌더러도 자체 Hydra 렌더 델리게이트를 제공합니다. 그래서 Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다. 렌더러 교체는 USD 데이터 변경이 아닙니다.  
  
기억 팁: 렌더러 교체 = 델리게이트 교체.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트', 5단계 '시험 포인트 세 가지'

</details>

### 46. QM-08-046 · D4 4.3 · Beginner · 이해 · doc-verified

Two renderers both support Hydra. Should the team expect identical images from the same stage?

> 두 렌더러가 모두 Hydra를 지원합니다. 같은 스테이지에서 똑같은 이미지를 기대해도 됩니까?

- **A.** Yes; Hydra support means the output pixels always match / 그렇다. Hydra 지원은 출력 픽셀이 항상 같다는 뜻이다
  - [오답 · 함정: 아키텍처 호환 = 동일 이미지] 데이터를 주고받는 구조가 같을 뿐, 이미지가 같다는 보장은 없습니다.
- **B.** No; materials and lighting may be computed differently / 아니다. 재질과 조명 계산 방식이 다를 수 있다 ✅
  - [정답] Hydra 덕분에 같은 데이터를 받을 수 있지만, 렌더러마다 재질 해석과 조명 계산 방식이 다를 수 있습니다.
- **C.** Yes, as long as both renderers were released in the same year / 그렇다. 두 렌더러가 같은 해에 출시되었다면
  - [오답 · 함정: 출시 연도] 출시 시기는 이미지 일치와 관계없습니다. 재질 해석과 조명 계산 방식이 결과를 좌우합니다.
- **D.** No; Hydra can only drive one renderer per installed machine / 아니다. Hydra는 한 PC에서 렌더러 하나만 쓸 수 있다
  - [오답 · 함정: 렌더러 하나만] Hydra 앱에서는 델리게이트를 바꿔 여러 렌더러를 쓸 수 있습니다.

<details><summary>종합 해설</summary>

정답: B. Hydra 호환은 같은 이미지를 뜻하지 않습니다.  
  
왜 그런가요?  
Hydra 덕분에 여러 렌더러가 같은 데이터를 받을 수 있지만, '아키텍처 호환성 = 동일한 이미지'는 아닙니다. 렌더러마다 재질 해석, 조명 계산 방식이 다를 수 있습니다. 그래서 비교가 필요하면 렌더링 계약을 만듭니다.  
  
기억 팁: 같은 데이터 ≠ 같은 그림.  
  
다시 볼 곳: 레슨 「시각화 전략」 4단계 'Hydra 호환 ≠ 같은 이미지'

</details>

### 47. QM-08-047 · D4 4.3 · Intermediate · 분석 · doc-verified

Two reviewers use the same renderer, settings, camera and lights. One sees a low-resolution proxy of the robot and the other sees the full mesh. Which part of the scene state most likely differs?

> 두 리뷰어가 같은 렌더러, 설정, 카메라, 조명을 씁니다. 한 사람은 로봇의 저해상도 프록시를, 다른 사람은 전체 메시를 봅니다. 씬 상태 중 무엇이 다를 가능성이 가장 큽니까?

- **A.** The file format, because .usda files display only proxies / 파일 포맷. .usda 파일은 프록시만 보여 주기 때문
  - [오답 · 함정: 포맷이 해상도를 정한다] 포맷은 같은 내용을 다르게 인코딩할 뿐입니다.
- **B.** The display color transform used by each reviewer's monitor / 각 리뷰어 모니터의 디스플레이 색 변환
  - [오답 · 함정: 색 관리가 원인] 색 관리는 색감을 바꿀 뿐, 형상의 해상도를 바꾸지 않습니다.
- **C.** Whether the payload is loaded, or which variant is selected / 페이로드 로드 여부나 배리언트 선택 ✅
  - [정답] 씬 상태에는 배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드가 포함됩니다. 프록시와 전체 메시 차이는 보통 로드 상태나 선택 차이입니다.
- **D.** The Hydra version, because older versions drop the mesh / Hydra 버전. 예전 버전은 메시를 버리기 때문
  - [오답 · 함정: 버전 탓] 렌더러와 설정이 같다고 했습니다. 먼저 씬 상태를 맞춰 봅니다.

<details><summary>종합 해설</summary>

정답: C. 같은 렌더러를 써도 페이로드 로드 여부나 배리언트 선택 같은 씬 상태가 다르면 결과가 달라집니다.  
  
왜 그런가요?  
비교 가능한 이미지를 위해서는 렌더러와 설정, 색 관리, 카메라와 조명뿐 아니라 씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다.  
  
기억 팁: 렌더 설정이 같아도 씬 상태를 맞춰라.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### 48. QM-08-048 · D4 4.4 · Intermediate · 적용 · doc-verified

When evaluating a tool's material compatibility with your USD pipeline, what should the test case check?

> 어떤 툴이 우리 USD 파이프라인과 재질 호환이 되는지 평가할 때, 테스트 케이스는 무엇을 확인해야 합니까?

- **A.** Whether the tool can save files under a .usd file extension / 툴이 .usd 확장자로 파일을 저장할 수 있는지
  - [오답 · 함정: 확장자 = 재질 지원] 확장자는 재질을 이해하는지와 관계없습니다.
- **B.** Whether the tool's logo appears on the official USD website / 툴 로고가 OpenUSD 공식 웹사이트에 실려 있는지 여부
  - [오답 · 함정: 로고 = 호환] 로고나 홍보는 구체적인 재질 지원을 알려 주지 않습니다.
- **C.** Whether the tool opens a file once without showing an error / 툴이 오류 메시지 없이 파일을 한 번이라도 열 수 있는지 여부
  - [오답 · 함정: 열린다 = 호환] 한 번 열린 것은 관찰 하나일 뿐입니다. 재질이 제대로 해석되는지는 따로 확인해야 합니다.
- **D.** Which shading it understands, such as UsdPreviewSurface or MDL / UsdPreviewSurface·MDL 중 무엇을 이해하는지 ✅
  - [정답] 재질 호환성은 툴이 UsdPreviewSurface, MDL 같은 어떤 셰이딩을 이해하는지로 확인합니다.

<details><summary>종합 해설</summary>

정답: D. 재질 호환성은 툴이 이해하는 셰이딩 방식(UsdPreviewSurface, MDL 등)으로 확인합니다.  
  
왜 그런가요?  
도구 호환성은 항목별로 확인합니다. 지오메트리(메시, 노멀, UV, 서브디비전), 재질(UsdPreviewSurface, MDL 등 어떤 셰이딩을 이해하는가), 애니메이션(타임 샘플, 스켈레톤), 물리(UsdPhysics 리지드 바디, 조인트)를 각각 테스트 케이스로 만듭니다.  
  
기억 팁: 항목별로, 재질은 셰이딩 방식으로.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 3단계 '지오메트리, 재질, 애니메이션, 물리'

</details>

### 49. QM-08-049 · D4 4.4 · Advanced · 분석 · doc-verified

A vendor tool imports your shot correctly but always flattens it into one layer on save, removing sublayers and references. Your teams each own separate layers. What is the main consequence?

> 어떤 벤더 툴은 샷을 제대로 가져오지만, 저장할 때 항상 레이어 하나로 평탄화해 서브레이어와 레퍼런스를 없앱니다. 우리 팀들은 각자 별도의 레이어를 소유합니다. 주된 결과는 무엇입니까?

- **A.** Each team's layers automatically become variants in the file / 각 팀의 레이어가 파일 안에서 자동으로 배리언트가 된다
  - [오답 · 함정: 레이어 → 배리언트] 평탄화는 레이어를 배리언트로 바꾸지 않습니다.
- **B.** None; flattening keeps every team's layer as a separate file / 없다. 평탄화해도 각 팀의 레이어가 별도 파일로 남는다
  - [오답 · 함정: 평탄화해도 구조 유지] 평탄화는 레이어 구분을 없애고 결과를 한 레이어로 굽습니다.
- **C.** The tool becomes faster than any other tool in the pipeline / 그 툴이 파이프라인의 다른 어떤 툴보다 빨라진다
  - [오답 · 함정: 평탄화 = 장점] 속도와 관계없이, 문제는 팀별 레이어 구조가 사라진다는 점입니다.
- **D.** It is hard to fit into the per-team layer workflow / 팀별 레이어 작업 흐름에 넣기 어렵다 ✅
  - [정답] 평탄화해 버리는 툴은 서브레이어·레퍼런스 구조를 유지하지 못하므로 팀별 레이어 작업 흐름에 넣기 어렵습니다.

<details><summary>종합 해설</summary>

정답: D. 저장할 때 평탄화하는 툴은 팀별 레이어 작업 흐름에 넣기 어렵습니다.  
  
왜 그런가요?  
도구 호환성에서는 컴포지션 보존을 확인합니다. 서브레이어/레퍼런스/배리언트 구조를 유지하는가, 하나로 평탄화(flatten)하는가를 봅니다. 평탄화해 버리는 툴은 팀별 레이어 작업 흐름에 넣기 어렵습니다.  
  
기억 팁: 평탄화 툴 = 레이어 협업과 충돌.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 2단계 '컴포지션 보존'

</details>

### 50. QM-08-050 · D4 4.5 · Beginner · 기억 · doc-verified

Which approach lets an application read another file format as if it were USD, without a separate conversion step?

> 별도의 변환 단계 없이 다른 파일 포맷을 USD처럼 읽게 해 주는 방식은 무엇입니까?

- **A.** A variant set that holds each file format / 파일 포맷별로 담는 배리언트 세트
  - [오답 · 함정: 배리언트 = 포맷 선택] 배리언트는 같은 에셋의 대안을 고르는 장치입니다.
- **B.** A render delegate (Hydra render delegate) / 렌더 델리게이트(Hydra render delegate)
  - [오답 · 함정: 렌더러가 포맷을 읽는다] 렌더 델리게이트는 이미지를 만듭니다. 파일 포맷을 해석하지 않습니다.
- **C.** A file format plugin (Sdf file format plugin) / 파일 포맷 플러그인(Sdf file format plugin) ✅
  - [정답] 파일 포맷 플러그인은 다른 포맷을 USD처럼 읽게 해 줍니다. 데이터 교환 구현 방식 중 하나입니다.
- **D.** A custom metadata key naming the format / 포맷 이름을 적은 커스텀 메타데이터 키
  - [오답 · 함정: 이름을 적으면 읽힌다] 메타데이터에 포맷 이름을 적어도 파일을 읽을 수 있게 되지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 파일 포맷 플러그인은 다른 포맷을 USD처럼 읽게 해 줍니다.  
  
왜 그런가요?  
데이터 교환 구현 방식은 내보내기/가져오기 플러그인, 독립 변환기, 또는 다른 포맷을 USD처럼 읽게 해주는 파일 포맷 플러그인(Sdf file format plugin) 등이 있습니다.  
  
기억 팁: 변환 없이 읽기 = 파일 포맷 플러그인.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 6단계 '구현 방식'

</details>

### 51. QM-08-051 · D4 4.5 · Intermediate · 이해 · doc-verified

Where should an interoperability effort between two tools start?

> 두 툴 사이의 상호운용성 작업은 어디서부터 시작해야 합니까?

- **A.** Choosing the file format with the smallest size on disk / 디스크 용량이 가장 작은 파일 포맷 고르기
  - [오답 · 함정: 용량 = 상호운용성] 포맷 크기는 필요한 데이터가 살아남는지와 관계없습니다.
- **B.** Making every piece of data round-trip perfectly in both ways / 모든 데이터가 양방향으로 완벽하게 왕복하게 만들기
  - [오답 · 함정: 완벽한 왕복이 목표] 모든 데이터를 완벽히 왕복시키는 것은 출발점이 아닙니다. 필요한 것부터 정합니다.
- **C.** Deciding what must survive at each boundary between tools / 각 경계에서 꼭 살아남아야 할 것을 정하기 ✅
  - [정답] 상호운용성은 모든 데이터를 완벽히 왕복시키는 것이 아니라, 각 경계에서 무엇이 살아남아야 하는지 정하는 것에서 시작합니다.
- **D.** Buying the same vendor's tools for every team in the company / 회사의 모든 팀에 같은 벤더의 툴을 사 주기
  - [오답 · 함정: 툴 통일] 같은 벤더로 통일하는 것은 상호운용성 설계가 아니라 회피입니다.

<details><summary>종합 해설</summary>

정답: C. 상호운용성은 각 경계에서 무엇이 반드시 살아남아야 하는지 정하는 것에서 시작합니다.  
  
왜 그런가요?  
상호운용성은 다른 툴 사이에서 필요한 데이터가 살아남는 것입니다. 모든 데이터를 완벽히 왕복시키는 것이 아니라, 각 경계에서 '무엇이 반드시 살아남아야 하는가'를 정하는 것에서 시작합니다.  
  
기억 팁: 경계마다 '꼭 남을 것' 목록.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 1단계 '상호운용성이란'

</details>

### 52. QM-08-052 · D4 4.6 · Beginner · 이해 · doc-verified

What is the difference in purpose between payloads and scenegraph instancing?

> 페이로드와 씬그래프 인스턴싱의 목적은 어떻게 다릅니까?

- **A.** Payloads control what loads; instancing shares what is loaded / 페이로드는 무엇을 로드할지, 인스턴싱은 로드된 것을 공유 ✅
  - [정답] 페이로드는 무엇을 로드할지 제어해 필요 없는 부분을 메모리에 올리지 않고, 인스턴싱은 로드된 것을 공유합니다.
- **B.** Payloads share loaded data; instancing decides what to load / 페이로드는 로드된 데이터를 공유하고, 인스턴싱은 로드할 것을 정한다
  - [오답 · 함정: 역할이 뒤바뀜] 두 기능의 역할이 반대로 적혀 있습니다. 로드 여부는 페이로드가, 공유는 인스턴싱이 맡습니다.
- **C.** They do the same thing; instancing is only the newer name / 같은 기능이다. 인스턴싱은 새 이름일 뿐이다
  - [오답 · 함정: 같은 기능] 두 기능은 목적이 다르며, 인스턴스 안에 페이로드를 두는 식으로 함께 쓸 수도 있습니다.
- **D.** Payloads are for materials; instancing is only for lights / 페이로드는 재질용이고, 인스턴싱은 조명 전용이다
  - [오답 · 함정: 데이터 종류로 구분] 두 기능 모두 데이터 종류와 관계없이 씬 규모 문제에 씁니다.

<details><summary>종합 해설</summary>

정답: A. 페이로드는 무엇을 로드할지 제어하고, 인스턴싱은 로드된 것을 공유합니다.  
  
왜 그런가요?  
페이로드는 '무엇을 로드할지' 제어합니다. 필요 없는 부분을 아예 메모리에 올리지 않습니다. 씬그래프 인스턴싱은 '로드된 것을 공유'합니다. 두 기능은 함께 쓸 수 있습니다.  
  
기억 팁: 페이로드 = 싣기 여부, 인스턴싱 = 나눠 쓰기.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 1단계 '페이로드: 무엇을 로드할지', 2단계 '인스턴싱: 로드된 것을 공유'

</details>

### 53. QM-08-053 · D4 4.6 · Advanced · 분석 · doc-verified

5,000 instanceable shelves share one prototype. A planner must replace an internal bracket on just one shelf. What should they do?

> instanceable 선반 5,000개가 프로토타입 하나를 공유합니다. 계획 담당자가 선반 하나의 내부 브래킷만 바꿔야 합니다. 어떻게 해야 합니까?

- **A.** Turn off instanceable on that shelf, or select a different variant / instanceable 해제 또는 다른 배리언트 선택 ✅
  - [정답] 인스턴스 루트 아래 자식은 인스턴스 프록시라 개별 편집이 불가능합니다. 그 프림의 instanceable을 해제하거나 배리언트를 다르게 선택합니다.
- **B.** Edit the bracket directly through its instance proxy path / 인스턴스 프록시 경로로 브래킷을 직접 편집한다
  - [오답 · 함정: 프록시도 편집 가능] 인스턴스 프록시는 개별 편집할 수 없습니다.
- **C.** Edit the shared prototype, which changes only that one shelf / 공유 프로토타입을 편집하면 그 선반 하나만 바뀐다
  - [오답 · 함정: 프로토타입은 하나만 영향] 프로토타입을 공유하는 모든 선반이 함께 영향을 받습니다.
- **D.** Delete the shelf and author a brand-new bracket on the stage / 선반을 지우고 스테이지에 완전히 새 브래킷을 작성한다
  - [오답 · 함정: 지우고 새로] 선반을 지우면 위치와 다른 정보도 잃습니다. 해제나 배리언트로 충분합니다.

<details><summary>종합 해설</summary>

정답: A. 인스턴스 하나의 내부를 바꾸려면 instanceable을 해제하거나 다른 배리언트를 선택합니다.  
  
왜 그런가요?  
인스턴스 루트 아래 자식들은 '인스턴스 프록시'로, 개별 편집이 불가능합니다. 특정 선반 하나의 내부 부품만 바꾸려면 그 프림의 instanceable을 해제하거나 배리언트를 다르게 선택해야 합니다.  
  
기억 팁: 공유 중인 것은 혼자 못 바꾼다.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 4단계 '인스턴스 프록시는 편집할 수 없다'

</details>

### 54. QM-08-054 · D4 4.7 · Intermediate · 이해 · doc-verified

In an OpenUSD adoption case, which element states what happens if the pilot does not meet its criteria?

> OpenUSD 도입 사례에서 파일럿이 기준을 충족하지 못하면 어떻게 할지를 밝히는 요소는 무엇입니까?

- **A.** The cost: licenses, converters, training and upkeep / 비용: 라이선스, 변환기, 교육, 유지보수
  - [오답 · 함정: 비용 = 대안] 비용은 들어갈 자원입니다. 실패 시 되돌리는 방법이 아닙니다.
- **B.** The baseline: the number measured before the change / 기준값: 변경 전에 측정한 숫자
  - [오답 · 함정: 기준값 = 대안] 기준값은 현재 문제의 측정값입니다. 실패 시 계획이 아닙니다.
- **C.** The proposed change: which feature is applied where / 제안 변경: 어떤 기능을 어디에 적용하는가
  - [오답 · 함정: 제안 = 대안] 제안 변경은 무엇을 할지입니다. 실패했을 때의 계획은 따로 적습니다.
- **D.** The fallback: how to roll back or scale down / 대안(fallback): 되돌리기·축소 계획 ✅
  - [정답] 대안(fallback)은 기준을 충족하지 못하면 어떻게 되돌리거나 축소하는지를 미리 정한 계획입니다.

<details><summary>종합 해설</summary>

정답: D. 기준 미달 시 되돌리거나 축소하는 계획은 대안(fallback)입니다.  
  
왜 그런가요?  
신뢰할 수 있는 도입 사례에는 현재 문제와 기준값, 제안 변경, 기대 결과, 비용, 수용 증거, 대안이 있습니다. 대안(fallback)은 기준을 충족하지 못하면 어떻게 되돌리거나 축소하는가입니다.  
  
기억 팁: 실패 시 계획 = fallback.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안'

</details>

### 55. QM-08-055 · D4 4.8 · Advanced · 분석 · doc-verified

A vendor says, 'We are an AOUSD founding member, so version 3 of our tool supports every feature your pipeline needs. You can skip acceptance testing.' What is the best response?

> 한 벤더가 '우리는 AOUSD 창립 회원사이므로 우리 툴 3버전은 당신 파이프라인에 필요한 모든 기능을 지원합니다. 수용 테스트는 건너뛰어도 됩니다'라고 말합니다. 가장 좋은 대응은 무엇입니까?

- **A.** Reject the tool, since founding members may not sell USD software / 창립 회원사는 USD 소프트웨어를 팔 수 없으므로 툴을 거절한다
  - [오답 · 함정: 회원사 판매 제한] 그런 제한은 없습니다. 판단 기준은 우리 테스트 결과입니다.
- **B.** Skip the tests, since AOUSD certifies every member's product versions / AOUSD가 회원사 제품 버전을 모두 인증하므로 테스트를 건너뛴다
  - [오답 · 함정: AOUSD = 제품 인증] AOUSD는 사양을 표준화하는 단체입니다. 개별 제품 버전을 보증하지 않습니다.
- **C.** Still run version-specific acceptance tests; membership guarantees nothing / 회원사라도 보장은 없으니 버전별 수용 테스트를 그대로 한다 ✅
  - [정답] AOUSD 회원이라고 해서 그 회사 제품의 특정 버전이 우리 파이프라인의 모든 기능을 지원한다는 보장은 없습니다. 수용 테스트와 지원 계약은 여전히 필요합니다.
- **D.** Accept the tool, as long as it is labeled as Hydra compatible / Hydra 호환이라고 표시되어 있으면 툴을 받아들인다
  - [오답 · 함정: 라벨 = 검증] 호환 라벨도 우리 기능 지원을 보장하지 않습니다. 직접 테스트해야 합니다.

<details><summary>종합 해설</summary>

정답: C. AOUSD 회원사라는 사실은 기능 보장이 아니므로 제품·버전별 수용 테스트가 필요합니다.  
  
왜 그런가요?  
어떤 회사가 AOUSD 회원이라고 해서 그 회사 제품의 특정 버전이 우리 파이프라인의 모든 기능을 지원한다는 보장은 없습니다. 제품·버전별 수용 테스트와 벤더 지원 계약은 여전히 필요합니다. 표준화는 장기적인 상호운용성의 기반이지, 개별 통합 검증을 대신하지 않습니다.  
  
기억 팁: 회원 배지 ≠ 테스트 통과.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 4단계 '회원사 = 기능 보장이 아니다'

</details>

## 실전 모의고사 9회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 14, 'B': 13, 'C': 14, 'D': 14}

### 1. QM-09-001 · D1 1.1 · Beginner · 이해 · doc-verified

A robot-cell project is made of 12 USD files. How many prims does the composed stage contain?

> 어떤 로봇 셀 프로젝트가 USD 파일 12개로 이루어져 있습니다. 합성된 스테이지에는 프림이 몇 개 있습니까?

- **A.** It cannot be told from the number of files / 파일 수만으로는 알 수 없다 ✅
  - [정답] 한 프림을 여러 레이어가 나눠 정할 수도 있고, 파일 하나에 프림 수백 개가 있을 수도 있습니다. 파일 수와 물체 수는 다릅니다.
- **B.** Exactly 12, because each file defines one prim / 파일마다 프림 하나이므로 정확히 12개
  - [오답 · 함정: 파일 = 물체] 파일 하나가 여러 프림을 담을 수 있고, 여러 파일이 한 프림을 함께 정할 수도 있습니다.
- **C.** Exactly 13, the 12 files plus one root prim / 파일 12개에 루트 프림 하나를 더해 정확히 13개
  - [오답 · 함정: 파일 + 루트] 파일 수로 프림 수를 계산할 수 없습니다. 루트 프림을 더해도 마찬가지입니다.
- **D.** At most 12, because prims cannot share files / 프림은 파일을 공유할 수 없으므로 최대 12개
  - [오답 · 함정: 프림은 한 파일에만] 한 프림의 모양, 위치, 색을 서로 다른 파일이 정할 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. 파일 수와 물체(프림) 수는 다르며, 값이 어느 레이어에서 왔는지 추적하는 능력이 중요합니다.  
  
왜 그런가요?  
한 프림의 최종 모습은 여러 레이어가 나눠서 정할 수 있습니다. 반대로 파일 하나에 물체 수백 개가 들어 있을 수도 있습니다. 그래서 '파일이 12개니 물체도 12개'는 틀린 생각입니다.  
  
기억 팁: 파일 수 ≠ 프림 수.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### 2. QM-09-002 · D1 1.1 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd
stage = Usd.Stage.CreateInMemory()
for p in ["/World", "/World/A", "/World/B", "/World/A/Child"]:
    stage.DefinePrim(p)
print([p.GetName() for p in stage.Traverse()])
```

- **A.** ['World', 'B', 'A', 'Child']
  - [오답 · 함정: 거꾸로 정렬] 형제 프림은 정의된 순서대로 방문되며, 역순으로 정렬되지 않습니다.
- **B.** ['World', 'A', 'B', 'Child']
  - [오답 · 함정: 층별(너비 우선) 순회] Traverse()는 같은 층을 먼저 모두 보지 않습니다. 한 가지를 끝까지 내려간 뒤 옆으로 갑니다.
- **C.** ['A', 'B', 'Child', 'World']
  - [오답 · 함정: 부모가 마지막] 부모가 자식보다 먼저 방문됩니다. World가 맨 앞에 나옵니다.
- **D.** ['World', 'A', 'Child', 'B'] ✅
  - [정답] Traverse()는 부모에서 자식 순서(깊이 우선)로 방문합니다. A를 방문한 뒤 그 자식 Child를 먼저 보고, 그다음 B로 갑니다.

<details><summary>종합 해설</summary>

정답: D. Traverse()는 부모에서 자식 순서(깊이 우선)로 활성 프림을 방문합니다.  
  
왜 그런가요?  
스테이지의 프림을 차례로 보려면 stage.Traverse()를 씁니다. Traverse()는 부모에서 자식 순서(깊이 우선)로 정의된 활성 프림을 모두 방문하며, 저장하지 않은 메모리 스테이지에서도 만든 즉시 프림이 보입니다.  
  
기억 팁: 깊이 우선 = 한 가지를 끝까지.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### 3. QM-09-003 · D1 1.1 · Intermediate · 이해 · doc-verified

A script builds prims in an in-memory stage and calls stage.Traverse() right away, before saving anything to disk. What does it see?

> 스크립트가 메모리 스테이지에 프림을 만들고, 디스크에 아무것도 저장하기 전에 바로 stage.Traverse()를 호출합니다. 무엇이 보입니까?

- **A.** The new prims, visited from parent to child / 새로 만든 프림들이 부모에서 자식 순으로 보인다 ✅
  - [정답] 파일로 저장하지 않은 메모리 스테이지에서도 만든 즉시 프림이 보입니다. Traverse()는 부모에서 자식 순으로 방문합니다.
- **B.** Nothing until the stage is saved as a .usda file / .usda 파일로 저장할 때까지 아무것도 보이지 않는다
  - [오답 · 함정: 저장해야 보인다] 스테이지는 메모리에서 바로 합성됩니다. 저장은 Traverse()의 조건이 아닙니다.
- **C.** Only the pseudo-root, since prims need a layer file / 프림에는 레이어 파일이 필요하므로 의사 루트만 보인다
  - [오답 · 함정: 파일이 있어야 프림] 메모리 스테이지에도 루트 레이어가 있습니다. 그 레이어에 바로 작성됩니다.
- **D.** An error, because Traverse() works only on opened files / Traverse()는 연 파일에서만 동작하므로 오류가 난다
  - [오답 · 함정: 파일 전용 함수] Traverse()는 메모리 스테이지에서도 동작합니다.

<details><summary>종합 해설</summary>

정답: A. 메모리 스테이지에서도 만든 즉시 프림이 Traverse()에 나타납니다.  
  
왜 그런가요?  
Traverse()는 부모에서 자식 순서(깊이 우선)로 정의된 활성 프림을 모두 방문하며, 파일로 저장하지 않은 메모리 스테이지에서도 만든 즉시 프림이 보입니다.  
  
기억 팁: 만들면 바로 보인다.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계 '프림: 장면 속 물체와 그 주소'

</details>

### 4. QM-09-004 · D1 1.2 · Beginner · 기억 · doc-verified

What does 'uniform' variability on an attribute mean?

> 어트리뷰트에 지정된 'uniform' 변형성(variability)은 무엇을 뜻합니까?

- **A.** Its value does not change over time / 값이 시간에 따라 변하지 않는다 ✅
  - [정답] uniform 변형성이 지정된 어트리뷰트는 시간에 따라 변하지 않는 값을 뜻합니다.
- **B.** All prims in the stage share one value / 스테이지의 모든 프림이 같은 값을 공유한다
  - [오답 · 함정: uniform = 공유] uniform은 시간에 대한 성질입니다. 프림 간 공유와 관계없습니다.
- **C.** It may only store whole numbers, never decimals / 정수만 저장할 수 있고 소수는 저장할 수 없다
  - [오답 · 함정: uniform = 정수] 값의 타입은 따로 정합니다. uniform은 타입이 아닙니다.
- **D.** It always points to another prim like a relationship / 릴레이션십처럼 항상 다른 프림을 가리킨다
  - [오답 · 함정: uniform = 가리키기] 다른 대상을 가리키는 것은 릴레이션십입니다.

<details><summary>종합 해설</summary>

정답: A. uniform 변형성은 시간에 따라 변하지 않는 값을 뜻합니다.  
  
왜 그런가요?  
어트리뷰트는 기본값과 시간별 값(time samples)을 가질 수 있어 애니메이션이 가능합니다. 'uniform' 변형성(variability)이 지정된 어트리뷰트는 시간에 따라 변하지 않는 값을 뜻합니다.  
  
기억 팁: uniform = 시간 불변.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 2단계 '어트리뷰트는 시간에 따라 변할 수 있다'

</details>

### 5. QM-09-005 · D1 1.2 · Intermediate · 적용 · doc-verified

A camera rig must aim at /Cell/Robot_A for frames 0–50 and at /Cell/Robot_B afterwards. How should this be designed in USD?

> 카메라 리그가 0~50프레임에는 /Cell/Robot_A를, 그 뒤에는 /Cell/Robot_B를 겨눠야 합니다. USD에서 어떻게 설계해야 합니까?

- **A.** Give the relationship time samples: {0: Robot_A, 51: Robot_B} / 릴레이션십에 타임 샘플 {0: Robot_A, 51: Robot_B}을 준다
  - [오답 · 함정: rel도 시간 변화] 릴레이션십은 타임 샘플을 가질 수 없습니다.
- **B.** Keep both targets and switch with a time-sampled attribute / 두 타깃을 두고, 타임 샘플이 있는 어트리뷰트로 전환한다 ✅
  - [정답] 릴레이션십은 타임 샘플을 가질 수 없습니다. 두 타깃을 두고 어느 쪽을 쓸지를 타임 샘플 어트리뷰트로 표현합니다.
- **C.** Write each target path into metadata keyed by frame number / 프레임 번호를 키로 해서 타깃 경로를 메타데이터에 적는다
  - [오답 · 함정: 메타데이터로 시간 처리] 메타데이터도 타임 샘플을 가질 수 없습니다.
- **D.** Duplicate the camera and delete the first one at frame 51 / 카메라를 복제하고 51프레임에 첫 번째 카메라를 지운다
  - [오답 · 함정: 프림을 지우며 전환] 시간에 따라 프림을 지우는 기능은 없습니다. 어트리뷰트로 전환을 표현합니다.

<details><summary>종합 해설</summary>

정답: B. 릴레이션십은 시간에 따라 바꿀 수 없으므로, 두 타깃과 타임 샘플 어트리뷰트로 전환을 표현합니다.  
  
왜 그런가요?  
릴레이션십은 타임 샘플을 가질 수 없습니다. 그래서 '0~50프레임에는 A, 그 뒤에는 B'처럼 시간에 따라 다른 대상을 가리키게 만들 수는 없습니다. 이런 전환이 필요하면 두 타깃을 두고, 어느 쪽을 쓸지를 타임 샘플이 있는 어트리뷰트로 표현하는 식으로 설계합니다.  
  
기억 팁: rel은 고정, 전환은 어트리뷰트로.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 4단계 '릴레이션십은 타임 샘플을 가질 수 없다'

</details>

### 6. QM-09-006 · D1 1.3 · Beginner · 이해 · doc-verified

A small override layer will be reviewed line by line in pull requests. Which format suits it best?

> 작은 오버라이드 레이어를 풀 리퀘스트에서 한 줄씩 검토하려 합니다. 어떤 포맷이 가장 알맞습니까?

- **A.** Any format, since all of them diff in the same way / 모든 포맷이 똑같이 비교되므로 어느 것이든
  - [오답 · 함정: 포맷 무관] 텍스트와 바이너리는 사람이 읽고 비교하는 방식이 다릅니다.
- **B.** .usdc, since binary files show clearer diffs / .usdc. 바이너리 파일이 더 분명한 diff를 보여 주기 때문
  - [오답 · 함정: 바이너리 = 보기 좋다] 바이너리는 사람이 직접 읽기 어려워 줄 단위 비교에 맞지 않습니다.
- **C.** .usdz, since packages keep reviews organized / .usdz. 패키지가 리뷰를 정리해 주기 때문
  - [오답 · 함정: 패키지 = 리뷰용] USDZ는 전달용 묶음입니다. 줄 단위 리뷰에 맞지 않습니다.
- **D.** .usda, since it is human-readable text / .usda. 사람이 읽을 수 있는 텍스트이기 때문 ✅
  - [정답] .usda는 사람이 읽는 텍스트라 코드 리뷰(diff)와 작은 오버라이드 레이어에 적합합니다.

<details><summary>종합 해설</summary>

정답: D. 줄 단위 리뷰가 필요한 작은 레이어에는 텍스트 포맷 .usda가 알맞습니다.  
  
왜 그런가요?  
.usda는 사람이 읽을 수 있는 텍스트입니다. 학습, 디버깅, 코드 리뷰(diff), 작은 레이아웃·오버라이드 레이어에 적합합니다. 대신 대용량 메시에는 크고 느립니다.  
  
기억 팁: 리뷰 = 텍스트 = .usda.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트'

</details>

### 7. QM-09-007 · D1 1.3 · Advanced · 분석 · doc-verified

Two sublayers set the same gripper force. A teammate says the value in safety.usdc will win over layout.usda because binary layers are stronger. What decides the winner?

> 두 서브레이어가 같은 그리퍼 힘을 지정합니다. 동료는 바이너리 레이어가 더 강하므로 safety.usdc의 값이 layout.usda를 이긴다고 말합니다. 승자는 무엇으로 정해집니까?

- **A.** Their position in the layer stack, not the file format / 파일 포맷이 아니라 레이어 스택에서의 위치 ✅
  - [정답] 어떤 오피니언이 이기는지는 레이어 스택에서의 위치와 컴포지션 아크가 정합니다. 포맷(인코딩)은 강도에 영향을 주지 않습니다.
- **B.** The binary format, as the teammate says, so .usdc wins / 동료 말대로 바이너리 포맷이므로 .usdc가 이긴다
  - [오답 · 함정: 바이너리 = 강함] 포맷은 같은 내용을 다르게 인코딩할 뿐 강도와 관계없습니다.
- **C.** The file size, so the larger of the two layers wins / 파일 크기. 두 레이어 중 더 큰 쪽이 이긴다
  - [오답 · 함정: 큰 파일 = 강함] 파일 크기는 강도와 아무 관계가 없습니다. 레이어 위치가 승자를 정합니다.
- **D.** The save time, so the most recently saved file wins / 저장 시각. 가장 최근에 저장한 파일이 이긴다
  - [오답 · 함정: 최신 = 강함] 저장 시각이 아니라 레이어 위치와 아크가 강도를 정합니다.

<details><summary>종합 해설</summary>

정답: A. 강도는 레이어 위치와 아크가 정하며, 포맷은 강도와 관계없습니다.  
  
왜 그런가요?  
.usda로 저장하든 .usdc로 저장하든 레이어가 담는 내용은 같습니다. 어떤 오피니언이 이기는지는 레이어 스택에서의 위치와 컴포지션 아크가 정하며, 포맷(인코딩)은 강도에 아무 영향을 주지 않습니다.  
  
기억 팁: 포맷 ≠ 강도.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 6단계 '포맷은 강도와 관계없다'

</details>

### 8. QM-09-008 · D1 1.4 · Beginner · 기억 · doc-verified

A humanoid robot's soft cover mesh deforms with its joints through skinning. Which schema domain represents this?

> 휴머노이드 로봇의 부드러운 외피 메시가 스키닝으로 관절과 함께 변형됩니다. 이것을 표현하는 스키마 도메인은 무엇입니까?

- **A.** UsdPhysics
  - [오답 · 함정: 관절 = 물리] UsdPhysics는 리지드 바디와 조인트 같은 물리를 다룹니다. 스키닝은 UsdSkel입니다.
- **B.** UsdLux
  - [오답 · 함정: 이름이 비슷] UsdLux는 조명을 다룹니다. 메시 변형과 관계없습니다.
- **C.** UsdShade
  - [오답 · 함정: 외피 = 재질] UsdShade는 재질과 셰이더입니다. 변형은 UsdSkel이 다룹니다.
- **D.** UsdSkel ✅
  - [정답] UsdSkel은 스켈레톤, 스키닝, 스켈레탈 애니메이션을 다룹니다. 관절을 따라 메시가 변형되는 표현이 여기에 속합니다.

<details><summary>종합 해설</summary>

정답: D. 스켈레톤과 스키닝은 UsdSkel이 다룹니다.  
  
왜 그런가요?  
UsdGeom은 메시와 변환을, UsdShade는 재질을, UsdLux는 조명을, UsdSkel은 스켈레톤·스키닝·스켈레탈 애니메이션을, UsdPhysics는 리지드 바디·충돌체·조인트를 다룹니다.  
  
기억 팁: Skel = 뼈대와 피부.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### 9. QM-09-009 · D1 1.4 · Intermediate · 이해 · doc-verified

A sensor-simulation team describes RectLight area lights above a conveyor in USD. Which statement is correct?

> 센서 시뮬레이션 팀이 컨베이어 위의 RectLight 면광원을 USD로 기술합니다. 옳은 설명은 무엇입니까?

- **A.** UsdGeom describes the lights, since lights are a kind of mesh / 조명도 메시의 일종이므로 UsdGeom이 조명을 기술한다
  - [오답 · 함정: 조명 = 형상] 조명은 UsdLux 도메인입니다. UsdGeom은 메시, 변환, 카메라 같은 형상을 다룹니다.
- **B.** UsdLux describes the lights and USD itself renders the light / UsdLux가 조명을 기술하고, USD 자체가 빛을 렌더링한다
  - [오답 · 함정: 기술 = 실행] USD는 데이터를 기술할 뿐입니다. 계산은 렌더러 같은 런타임이 합니다.
- **C.** UsdLux describes the lights; a renderer computes the lighting / UsdLux가 조명을 기술하고, 조명 계산은 렌더러가 한다 ✅
  - [정답] UsdLux는 DistantLight, DomeLight, RectLight 같은 조명을 기술합니다. 실제 조명 계산은 그 데이터를 읽는 런타임(렌더러)이 합니다.
- **D.** UsdShade describes the lights, since light is a material output / 빛은 재질의 출력이므로 UsdShade가 조명을 기술한다
  - [오답 · 함정: 조명 = 재질] UsdShade는 재질과 셰이더를 다룹니다. 조명은 UsdLux입니다.

<details><summary>종합 해설</summary>

정답: C. 조명은 UsdLux가 기술하고, 계산은 렌더러 같은 런타임이 수행합니다.  
  
왜 그런가요?  
UsdLux는 조명(DistantLight, DomeLight, RectLight 등)을 다룹니다. USD 파일은 데이터를 기술할 뿐이고, 그 동작을 실행하는 것은 데이터를 읽는 런타임입니다.  
  
기억 팁: Lux = 조명 기술, 계산은 렌더러.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### 10. QM-09-010 · D1 1.5 · Intermediate · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, UsdShade
stage = Usd.Stage.CreateInMemory()
mesh = UsdGeom.Mesh.Define(stage, "/Cover").GetPrim()
UsdShade.MaterialBindingAPI.Apply(mesh)
print(mesh.GetTypeName(), mesh.GetAppliedSchemas())
```

- **A.** Mesh ['MaterialBindingAPI'] ✅
  - [정답] API 스키마를 적용해도 타입 이름은 Mesh 그대로입니다. 적용된 API는 GetAppliedSchemas()에 나옵니다.
- **B.** MaterialBindingAPI ['Mesh']
  - [오답 · 함정: API가 타입이 된다] 타입과 API 스키마의 자리가 뒤바뀌었습니다. 타입은 Mesh입니다.
- **C.** Mesh []
  - [오답 · 함정: Apply는 기록되지 않는다] Apply()는 apiSchemas 메타데이터에 이름을 기록합니다. 목록에 나옵니다.
- **D.** MeshMaterialBinding []
  - [오답 · 함정: 이름이 합쳐진다] 타입 이름은 바뀌지 않고, API 스키마는 따로 목록에 들어갑니다.

<details><summary>종합 해설</summary>

정답: A. API 스키마를 적용해도 타입 이름은 바뀌지 않습니다.  
  
왜 그런가요?  
Python에서 prim.GetTypeName()은 타입 이름을, prim.GetAppliedSchemas()는 적용된 API 스키마 목록을 돌려줍니다. API 스키마를 적용해도 타입 이름은 바뀌지 않습니다.  
  
기억 팁: 타입은 하나 그대로, API는 목록에.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 6단계 '코드로 확인하기'

</details>

### 11. QM-09-011 · D1 1.5 · Advanced · 분석 · doc-verified

A robot prim needs two named prim collections, 'arm' and 'base', and also a rigid-body definition. Which set of API schemas fits?

> 로봇 프림에 'arm'과 'base'라는 이름의 프림 컬렉션 두 개와 리지드 바디 정의가 필요합니다. 어떤 API 스키마 조합이 맞습니까?

- **A.** Two separate prims, since a prim may hold only one API schema / 프림은 API 스키마를 하나만 가질 수 있으므로 프림 두 개로 나눈다
  - [오답 · 함정: API는 하나만] 한 프림에 여러 API 스키마를 적용할 수 있습니다.
- **B.** One CollectionAPI and PhysicsRigidBodyAPI:arm, PhysicsRigidBodyAPI:base / CollectionAPI 하나와 PhysicsRigidBodyAPI:arm, PhysicsRigidBodyAPI:base
  - [오답 · 함정: 단일·다중이 뒤바뀜] PhysicsRigidBodyAPI는 단일 적용이라 이름을 붙여 여러 번 적용하지 않습니다.
- **C.** CollectionAPI:arm, CollectionAPI:base and one PhysicsRigidBodyAPI / CollectionAPI:arm, CollectionAPI:base, 그리고 PhysicsRigidBodyAPI 하나 ✅
  - [정답] CollectionAPI는 다중 적용이라 이름을 붙여 여러 번 적용하고, PhysicsRigidBodyAPI는 단일 적용이라 한 번만 적용합니다.
- **D.** Change the prim type to Collection, then apply PhysicsRigidBodyAPI / 프림 타입을 Collection으로 바꾼 뒤 PhysicsRigidBodyAPI를 적용한다
  - [오답 · 함정: 컬렉션 = 타입] 컬렉션은 API 스키마로 추가합니다. 타입을 바꿀 필요가 없습니다.

<details><summary>종합 해설</summary>

정답: C. 다중 적용 API는 이름을 붙여 여러 번, 단일 적용 API는 한 번만 적용합니다.  
  
왜 그런가요?  
단일 적용(single-apply) API는 한 번만 적용합니다(PhysicsRigidBodyAPI, PhysicsCollisionAPI, MaterialBindingAPI). 다중 적용(multiple-apply) API는 인스턴스 이름을 붙여 여러 번 적용합니다(CollectionAPI:visible, CollectionAPI:lidar 등).  
  
기억 팁: Collection은 여러 이름표, RigidBody는 한 번.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### 12. QM-09-012 · D1 1.6 · Beginner · 이해 · doc-verified

An arm's joint angle is authored as time samples in a USD file. Which statement is correct?

> USD 파일에 팔 관절 각도가 타임 샘플로 작성되어 있습니다. 옳은 설명은 무엇입니까?

- **A.** They are stored as metadata, so they cannot be overridden / 메타데이터로 저장되므로 덮어쓸 수 없다
  - [오답 · 함정: 샘플 = 메타데이터] 타임 샘플은 어트리뷰트 값입니다. 더 강한 레이어에서 덮어쓸 수 있습니다.
- **B.** They instruct the physics engine to drive the joint motors / 물리 엔진에게 관절 모터를 구동하라고 명령한다
  - [오답 · 함정: 샘플 = 명령] 타임 샘플은 시간별 값을 기록할 뿐입니다. 구동 명령이 아닙니다.
- **C.** They can be read only by tools from the original vendor / 원래 벤더의 툴만 읽을 수 있다
  - [오답 · 함정: 벤더 전용] 타임 샘플은 표준 USD 데이터입니다. USD를 읽는 툴이면 같은 값을 읽을 수 있습니다.
- **D.** They are recorded values, not physics simulation commands / 기록된 값이지, 물리 시뮬레이션 명령이 아니다 ✅
  - [정답] 타임 샘플은 시간별로 기록된 값일 뿐 물리 시뮬레이션 명령이 아닙니다. 움직임을 계산하는 것은 런타임입니다.

<details><summary>종합 해설</summary>

정답: D. 타임 샘플은 기록된 값이며 물리 시뮬레이션 명령이 아닙니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려지고, 강한 쪽에 타임 샘플이 있으면 그 샘플만 씁니다. 그리고 타임 샘플은 '기록된 값'일 뿐, 물리 시뮬레이션 명령이 아닙니다.  
  
기억 팁: 샘플 = 녹화, 명령이 아니다.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### 13. QM-09-013 · D1 1.6 · Intermediate · 적용 · doc-verified

A gripper's opening width has time samples {0: 2.0, 10: 4.0} and no default value. A tool queries it at Usd.TimeCode.Default() and then at time 5. Which pair does it get?

> 그리퍼 벌림 폭에 타임 샘플 {0: 2.0, 10: 4.0}이 있고 기본값은 없습니다. 툴이 Usd.TimeCode.Default()로 한 번, 시간 5로 한 번 질의합니다. 어떤 값 쌍을 얻습니까?

- **A.** None 3.0 ✅
  - [정답] 타임 샘플만 있고 기본값이 없으므로 Default 시간 질의는 None입니다. 시간 5는 2.0과 4.0 사이를 선형 보간한 3.0입니다.
- **B.** 2.0 3.0
  - [오답 · 함정: 기본값 = 0프레임 값] 기본값은 0프레임 값이 아니라 별도의 값입니다. 작성하지 않았으니 None입니다.
- **C.** None 2.0
  - [오답 · 함정: 실수도 계단식] double은 기본적으로 선형 보간됩니다. 중간값 3.0이 나옵니다.
- **D.** 3.0 3.0
  - [오답 · 함정: 기본값 = 평균] 기본값은 샘플에서 계산되지 않습니다. 작성되지 않았으면 None입니다.

<details><summary>종합 해설</summary>

정답: A. 기본값은 0프레임 값이 아니며, 타임 샘플만 있으면 Default 질의는 None입니다.  
  
왜 그런가요?  
자주 틀리는 포인트: '기본값 = 0프레임 값'이 아닙니다. 기본값은 Usd.TimeCode.Default()로 질의하는 별도의 값입니다. 타임 샘플만 있고 기본값이 없는 어트리뷰트를 Default 시간으로 질의하면 값이 없습니다(None). 샘플 사이의 double 값은 선형 보간됩니다.  
  
기억 팁: Default ≠ 0프레임.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 2단계 '기본값 ≠ 0프레임 값'

</details>

### 14. QM-09-014 · D1 1.7 · Intermediate · 적용 · doc-verified

A pneumatic cylinder's pressure changes during the shot. A teammate plans to store it in the prim's customData. What is the problem?

> 공압 실린더의 압력이 샷 동안 바뀝니다. 동료는 이를 프림의 customData에 저장하려 합니다. 무엇이 문제입니까?

- **A.** Nothing; customData supports time samples like any attribute / 문제없다. customData도 어트리뷰트처럼 타임 샘플을 지원한다
  - [오답 · 함정: customData도 시간 변화] customData는 메타데이터라 타임 샘플을 가질 수 없습니다.
- **B.** Metadata cannot hold time samples; use a time-sampled attribute / 메타데이터는 타임 샘플을 가질 수 없으니 타임 샘플 어트리뷰트를 쓴다 ✅
  - [정답] 메타데이터는 타임 샘플을 가질 수 없습니다. 시간에 따라 변하는 값은 타임 샘플이 있는 어트리뷰트로 작성합니다.
- **C.** customData is allowed only on layers, never on individual prims / customData는 레이어에만 쓸 수 있고 개별 프림에는 쓸 수 없다
  - [오답 · 함정: 위치 제한] customData는 프림과 프로퍼티에도 쓸 수 있습니다. 문제는 시간 변화입니다.
- **D.** Pressure values must be stored in a separate .usdz package / 압력 값은 별도의 .usdz 패키지에 저장해야 한다
  - [오답 · 함정: 패키지에 저장] 포맷이나 패키지가 아니라 어트리뷰트로 작성하는 것이 핵심입니다.

<details><summary>종합 해설</summary>

정답: B. 시간에 따라 변하는 값은 메타데이터가 아니라 타임 샘플 어트리뷰트로 작성합니다.  
  
왜 그런가요?  
메타데이터는 타임 샘플을 가질 수 없습니다. 시간에 따라 변하는 값(예: 공압 실린더 압력)은 메타데이터가 아니라 타임 샘플이 있는 어트리뷰트로 작성해야 합니다.  
  
기억 팁: 변하는 값 = 어트리뷰트.  
  
다시 볼 곳: 레슨 「메타데이터」 4단계 '메타데이터는 타임 샘플을 가질 수 없다'

</details>

### 15. QM-09-015 · D1 1.7 · Advanced · 분석 · doc-verified

During review, someone says, 'Layer metadata are only comments, so a wrong upAxis is harmless.' What is the best reply?

> 리뷰 중 누군가 '레이어 메타데이터는 주석일 뿐이라 upAxis가 틀려도 해가 없다'고 말합니다. 가장 좋은 답은 무엇입니까?

- **A.** Correct; tools always ignore upAxis when they open the file / 맞다. 툴은 파일을 열 때 upAxis 값을 항상 무시하고 기본 축을 쓴다
  - [오답 · 함정: 무시되는 값] UsdGeom을 쓰는 툴은 upAxis를 읽어 해석합니다.
- **B.** Wrong; a bad upAxis or metersPerUnit can tip or rescale the robot / 틀렸다. upAxis·metersPerUnit이 틀리면 눕거나 커진다 ✅
  - [정답] 메타데이터는 단순한 주석이 아닙니다. upAxis와 metersPerUnit이 틀리면 로봇이 누워 있거나 100배 크게 보일 수 있습니다.
- **C.** Correct; upAxis matters only when the file is saved as .usdc / 맞다. upAxis는 .usdc로 저장할 때만 의미가 있다
  - [오답 · 함정: 포맷에 따라 다름] 포맷과 관계없이 같은 의미를 가집니다. upAxis는 .usda, .usdc 어디에 있든 같은 레이어 메타데이터입니다.
- **D.** Wrong, but only because comments must be written in English / 틀렸다. 다만 그 이유는 주석을 반드시 영어로 써야 하기 때문이다
  - [오답 · 함정: 언어 문제] 핵심은 언어가 아니라 메타데이터가 해석에 영향을 준다는 점입니다.

<details><summary>종합 해설</summary>

정답: B. upAxis, metersPerUnit 같은 메타데이터는 해석에 직접 영향을 줍니다.  
  
왜 그런가요?  
메타데이터는 단순한 주석이 아닙니다. 레퍼런스, 배리언트 선택, instanceable, active처럼 컴포지션이나 해석에 직접 영향을 주는 필드가 있습니다. 예를 들어 upAxis와 metersPerUnit이 틀리면 로봇이 누워 있거나 100배 크게 보일 수 있습니다.  
  
기억 팁: 메타데이터 = 해석 규칙.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### 16. QM-09-016 · D2 2.1 · Beginner · 기억 · doc-verified

Which composition arcs broadcast opinions authored on a class-like prim to many prims at once?

> 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파하는 컴포지션 아크는 무엇입니까?

- **A.** Variant sets and relocates / 배리언트 세트와 리로케이트
  - [오답 · 함정: 아크 혼동] 배리언트 세트는 대안 선택이고 리로케이트는 경로 이동입니다.
- **B.** Payloads and sublayers / 페이로드와 서브레이어
  - [오답 · 함정: 아크 혼동] 페이로드는 로드 제어, 서브레이어는 레이어 겹치기입니다. 클래스 전파가 아닙니다.
- **C.** Relocates and payloads / 리로케이트와 페이로드
  - [오답 · 함정: 아크 혼동] 리로케이트는 경로를 옮겨 보이게 하고, 페이로드는 로드를 제어합니다.
- **D.** Inherits and specializes / 인헤릿과 스페셜라이즈 ✅
  - [정답] 인헤릿과 스페셜라이즈는 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파합니다.

<details><summary>종합 해설</summary>

정답: D. 클래스 프림의 오피니언을 여러 프림에 전파하는 아크는 인헤릿과 스페셜라이즈입니다.  
  
왜 그런가요?  
인헤릿(Inherits)과 스페셜라이즈(Specializes)는 클래스 역할의 프림에 작성한 오피니언을 여러 프림에 한꺼번에 전파합니다. 리로케이트(Relocates)는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다.  
  
기억 팁: 클래스 전파 = I와 S.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### 17. QM-09-017 · D2 2.1 · Intermediate · 적용 · doc-verified

To bring in a robot asset, a teammate authors string ref = "./robot.usda" on /Cell/Robot_01. Nothing appears. What is the correct way?

> 로봇 에셋을 가져오려고 동료가 /Cell/Robot_01에 string ref = "./robot.usda"를 작성했습니다. 아무것도 나타나지 않습니다. 올바른 방법은 무엇입니까?

- **A.** Use a relationship: rel ref = </robot.usda> on the same prim / 같은 프림에 릴레이션십 rel ref = </robot.usda>를 작성한다
  - [오답 · 함정: rel로 가져오기] 릴레이션십은 스테이지 안의 대상을 가리킬 뿐, 파일을 합성하지 않습니다.
- **B.** Use prim metadata: prepend references = @./robot.usda@ / 메타데이터로: prepend references = @./robot.usda@ ✅
  - [정답] 레퍼런스는 프림의 메타데이터 괄호 안에 prepend references = @./robot.usda@ 처럼 적습니다. 문자열 어트리뷰트는 글자일 뿐입니다.
- **C.** Add the whole robot.usda to subLayers of the robot prim itself / robot.usda 전체를 로봇 프림 자체의 subLayers에 넣는다
  - [오답 · 함정: 프림에 서브레이어] subLayers는 레이어 메타데이터입니다. 프림을 원하는 위치로 가져오는 것은 레퍼런스입니다.
- **D.** Keep the string, but rename the attribute to references / 문자열은 그대로 두고 어트리뷰트 이름만 references로 바꾼다
  - [오답 · 함정: 이름만 맞추면 된다] 어트리뷰트 이름을 바꿔도 여전히 문자열 값일 뿐입니다.

<details><summary>종합 해설</summary>

정답: B. 레퍼런스는 프림 메타데이터로 적으며, 문자열 어트리뷰트나 rel로 적지 않습니다.  
  
왜 그런가요?  
텍스트 파일(.usda)에서는 프림의 메타데이터 괄호 안에 prepend references = @./robot.usda@ 처럼 적습니다. @...@ 사이가 파일 경로입니다. 레퍼런스는 문자열 어트리뷰트나 rel(릴레이션십)로 적는 것이 아니고, 프림 전체를 subLayers로 넣는 것도 아닙니다.  
  
기억 팁: 레퍼런스 = 메타데이터 + @경로@.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### 18. QM-09-018 · D2 2.2 · Beginner · 적용 · doc-verified

shot.usda has subLayers = [lighting.usda, layout.usda]. Both set intensity on the same lamp: lighting.usda says 800, layout.usda says 500. What is the result?

> shot.usda에 subLayers = [lighting.usda, layout.usda]가 있습니다. 둘 다 같은 램프의 intensity를 지정합니다. lighting.usda는 800, layout.usda는 500입니다. 결과는 무엇입니까?

- **A.** 800, because the entry listed higher wins / 800. 목록에서 위에 적힌 항목이 이긴다 ✅
  - [정답] subLayers 목록에서는 위에 적힌 것이 이깁니다. lighting.usda가 먼저 적혀 있어 더 강합니다.
- **B.** 500, because the later entry is applied last / 500. 나중 항목이 마지막에 적용된다
  - [오답 · 함정: 나중 적용 = 승리] 나중에 적용된다고 이기는 것이 아닙니다. 위에 적힌 레이어가 강합니다.
- **C.** 650, the average of the two opinions / 650. 두 오피니언의 평균
  - [오답 · 함정: 값을 섞는다] 컴포지션은 평균을 내지 않습니다. 강도 규칙에 따라 가장 강한 오피니언 하나만 이깁니다.
- **D.** An error, because two layers set the same value / 두 레이어가 같은 값을 지정하므로 오류가 난다
  - [오답 · 함정: 충돌 = 오류] 충돌은 오류가 아니라 강도 규칙으로 해결됩니다.

<details><summary>종합 해설</summary>

정답: A. subLayers 목록에서는 위에 적힌 레이어가 이깁니다.  
  
왜 그런가요?  
레이어 스택의 강한 순서는 세션 레이어, 루트 레이어, subLayers 첫 번째, 두 번째 순입니다. subLayers 목록에서 위에 적힌 것이 이깁니다. 나중에 적용된다고 이기는 것이 아닙니다.  
  
기억 팁: 목록 위쪽이 강하다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 2단계 '첫 번째 순서: 레이어 스택 안에서'

</details>

### 19. QM-09-019 · D2 2.2 · Intermediate · 적용 · doc-verified

The shot's root layer authors maxSpeed = 0.4 directly on /Cell/Robot_01. The robot's selected variant 'safe' sets 0.25. What is the final value?

> 샷의 루트 레이어가 /Cell/Robot_01에 maxSpeed = 0.4를 직접 작성했습니다. 로봇의 선택된 배리언트 'safe'는 0.25를 지정합니다. 최종 값은 무엇입니까?

- **A.** 0.325, the average of the local and variant opinions / 0.325. 로컬과 배리언트 오피니언의 평균
  - [오답 · 함정: 값을 섞는다] 가장 강한 하나를 고를 뿐 평균내지 않습니다. 0.325 같은 중간값은 나오지 않습니다.
- **B.** 0.25, because the selected variant is always the strongest / 0.25. 선택된 배리언트가 항상 가장 강하다
  - [오답 · 함정: 선택 = 최강] 배리언트는 로컬과 인헤릿보다 약합니다. 선택된 배리언트라도 로컬 값이 있으면 집니다.
- **C.** 0.25, because the safer value always takes priority / 0.25. 더 안전한 값이 항상 우선한다
  - [오답 · 함정: 의미로 판단] 컴포지션은 값의 의미를 모릅니다. 강도 규칙만 따릅니다.
- **D.** 0.4, because a local opinion beats a variant opinion / 0.4. 로컬이 배리언트를 이긴다 ✅
  - [정답] LIVRPS에서 L(로컬, 지금 레이어 스택에 직접 적은 값)이 V(배리언트)보다 강합니다.

<details><summary>종합 해설</summary>

정답: D. LIVRPS에서 로컬(L) 오피니언은 배리언트(V)보다 강합니다.  
  
왜 그런가요?  
아크끼리 비교할 때는 L 로컬(지금 레이어 스택에 직접 적은 값), I 인헤릿, V 배리언트 세트, R 레퍼런스, P 페이로드, S 스페셜라이즈 순으로 강합니다. 루트 레이어에 직접 적은 0.4는 로컬이므로 배리언트의 0.25를 이깁니다.  
  
기억 팁: 내가 직접 적은 것(L)이 최강.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-09-020 · D2 2.2 · Advanced · 분석 · doc-verified

On one prim, opinions for torque come from: the selected variant (3), a reference (5), a payload (7) and a specializes arc (9). No layer in the local stack authors torque. What is the result?

> 한 프림의 torque 오피니언이 선택된 배리언트(3), 레퍼런스(5), 페이로드(7), 스페셜라이즈 아크(9)에서 옵니다. 로컬 레이어 스택에는 torque가 없습니다. 결과는 무엇입니까?

- **A.** 3, the variant opinion, the strongest present / 3. 있는 것 중 가장 강한 배리언트 오피니언 ✅
  - [정답] 있는 오피니언을 모두 찾고, 들어온 경로를 적은 뒤, 가장 강한 하나를 고릅니다. V가 R, P, S보다 강하므로 3입니다.
- **B.** 9, because specializes is applied last and so it wins / 9. 스페셜라이즈가 마지막에 적용되어 이긴다
  - [오답 · 함정: 나중 = 강함] 스페셜라이즈는 가장 약한 아크입니다. 다른 오피니언이 하나라도 있으면 스페셜라이즈 값은 집니다.
- **C.** 6, the average of all four opinions on the prim / 6. 프림에 있는 네 오피니언의 평균
  - [오답 · 함정: 값을 섞는다] 값을 합치거나 평균내지 않습니다. 가장 강한 오피니언 하나만 결과가 됩니다.
- **D.** 5, because references are always the strongest arc / 5. 레퍼런스가 항상 가장 강한 아크이기 때문
  - [오답 · 함정: 레퍼런스 최강] 레퍼런스는 로컬, 인헤릿, 배리언트보다 약합니다.

<details><summary>종합 해설</summary>

정답: A. 모든 오피니언을 찾아 들어온 경로를 적고, 가장 강한 하나를 고릅니다.  
  
왜 그런가요?  
문제를 푸는 3단계 절차는 이렇습니다. ① 같은 프림, 같은 프로퍼티에 대한 오피니언을 모두 찾습니다. ② 각 오피니언이 어떻게 들어왔는지(L·I·V·R·P·S) 적습니다. ③ 가장 강한 하나를 고릅니다. 값을 합치거나 평균내지 않습니다.  
  
기억 팁: 찾고, 표시하고, 하나만 고른다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 4단계 '문제를 푸는 3단계 절차'

</details>

### 21. QM-09-021 · D2 2.3 · Beginner · 적용 · doc-verified

Two hundred identical storage bins must be placed across a warehouse scene. Which arc choice fits best?

> 똑같은 보관함 200개를 창고 씬 곳곳에 배치해야 합니다. 어떤 아크 선택이 가장 알맞습니까?

- **A.** References, marked instanceable for the many repeats / 레퍼런스. 반복이 많으므로 instanceable로 지정 ✅
  - [정답] 같은 에셋을 여러 위치에 배치하는 요구는 레퍼런스이고, 반복이 많다면 instanceable 레퍼런스를 고려합니다.
- **B.** Sublayers, one per bin, stacked in the warehouse file / 보관함마다 서브레이어 하나를 창고 파일에 쌓는다
  - [오답 · 함정: 서브레이어로 배치] 서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 여러 경로에 배치하지 못합니다.
- **C.** A variant set with 200 variants, one for each bin / 보관함마다 하나씩, 배리언트 200개를 가진 배리언트 세트
  - [오답 · 함정: 배치 = 배리언트] 배리언트는 대안 중 하나를 고를 뿐입니다. 200개 위치에 동시에 놓는 기능이 아닙니다.
- **D.** Specializes, so each bin can override the shared bin / 각 보관함이 공유 보관함을 덮어쓰도록 스페셜라이즈
  - [오답 · 함정: 기본값 아크로 배치] 스페셜라이즈는 덮어쓸 수 있는 기본값을 줄 뿐, 에셋을 여러 위치에 놓는 장치가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 같은 에셋을 여러 위치에 놓으려면 레퍼런스를, 반복이 많으면 instanceable 레퍼런스를 씁니다.  
  
왜 그런가요?  
'같은 에셋을 여러 위치에 배치'하라는 요구는 레퍼런스입니다. 서브레이어는 같은 경로에 오피니언을 겹칠 뿐, 한 에셋을 두 경로에 놓을 수 없습니다. 반복이 많다면 instanceable 레퍼런스를 고려합니다.  
  
기억 팁: 여러 곳에 = 레퍼런스, 아주 많이 = instanceable.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 1단계 '같은 에셋을 여러 위치에 배치 → 레퍼런스'

</details>

### 22. QM-09-022 · D2 2.3 · Intermediate · 적용 · doc-verified

The layout, lighting and animation teams all need to author opinions on the same scene paths, such as /Cell/Robot_01, without editing each other's files. Which arc fits?

> 레이아웃, 조명, 애니메이션 팀이 모두 /Cell/Robot_01 같은 같은 씬 경로에 서로의 파일을 고치지 않고 오피니언을 작성해야 합니다. 어떤 아크가 맞습니까?

- **A.** Payloads: each team loads its own version when needed / 페이로드: 팀마다 필요할 때 자기 버전을 로드한다
  - [오답 · 함정: 로드 = 협업] 페이로드는 로드 제어용입니다. 팀별 오피니언 분리가 아닙니다.
- **B.** References: each team references the robot at a new path / 레퍼런스: 팀마다 로봇을 새 경로로 레퍼런스한다
  - [오답 · 함정: 레퍼런스 = 협업] 새 경로로 가져오면 같은 경로에서 작업하는 것이 아닙니다.
- **C.** Sublayers: one layer per team, stacked by the shot file / 서브레이어: 팀마다 레이어 하나, 샷 파일이 쌓는다 ✅
  - [정답] 여러 팀이 같은 씬 경로에 각자 작업하라는 요구는 서브레이어(팀별 레이어)입니다.
- **D.** Variant sets: each team's work becomes one variant / 배리언트 세트: 팀마다 작업을 배리언트 하나로 만든다
  - [오답 · 함정: 팀 = 대안] 배리언트는 하나만 선택됩니다. 세 팀의 작업이 동시에 필요합니다.

<details><summary>종합 해설</summary>

정답: C. 여러 팀이 같은 씬 경로에 각자 작업하려면 팀별 서브레이어를 씁니다.  
  
왜 그런가요?  
'여러 팀이 같은 씬 경로에 각자 작업'하라는 요구는 서브레이어(팀별 레이어)입니다. 팀마다 자기 레이어에만 쓰고, 씬 파일이 레이어들을 쌓습니다.  
  
기억 팁: 같은 경로, 다른 팀 = 서브레이어.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 4단계 '여러 팀이 같은 씬 경로에 각자 작업 → 서브레이어'

</details>

### 23. QM-09-023 · D2 2.3 · Advanced · 분석 · doc-verified

Requirements: place 40 AGVs from one asset, let each AGV choose a battery pack type, and load the detailed chassis meshes only when an engineer inspects that AGV. Which combination fits?

> 요구사항: 에셋 하나로 AGV 40대를 배치하고, 각 AGV가 배터리 팩 종류를 고를 수 있으며, 엔지니어가 그 AGV를 볼 때만 상세 차체 메시를 로드해야 합니다. 어떤 조합이 맞습니까?

- **A.** Sublayer + inherits + specializes / 서브레이어 + 인헤릿 + 스페셜라이즈
  - [오답 · 함정: 아크 이름만 나열] 이 조합은 배치, 선택, 로드 제어 중 어느 요구에도 정확히 맞지 않습니다.
- **B.** Reference + variant set + payload / 레퍼런스 + 배리언트 세트 + 페이로드 ✅
  - [정답] 여러 위치 배치는 레퍼런스, 대안 선택은 배리언트 세트, 필요할 때만 로드는 페이로드입니다. 요구사항이 여러 개면 아크를 조합합니다.
- **C.** Payload + sublayer + relocates / 페이로드 + 서브레이어 + 리로케이트
  - [오답 · 함정: 일부만 맞음] 페이로드는 맞지만 서브레이어로는 40대를 배치할 수 없고 리로케이트는 선택 기능이 아닙니다.
- **D.** Inherits + variant set + sublayer / 인헤릿 + 배리언트 세트 + 서브레이어
  - [오답 · 함정: 일부만 맞음] 배리언트는 맞지만 배치와 로드 제어 요구를 채우지 못합니다.

<details><summary>종합 해설</summary>

정답: B. 배치·선택·선택적 로드 요구가 함께 있으면 레퍼런스 + 배리언트 세트 + 페이로드를 조합합니다.  
  
왜 그런가요?  
여러 요구사항이 동시에 있으면 아크를 조합합니다. 예: '로봇 30대를 배치하고, 각 로봇은 그리퍼 종류를 고를 수 있으며, 고해상도 메시는 필요할 때만 로드' → 레퍼런스 + 배리언트 세트 + 페이로드.  
  
기억 팁: 요구 하나에 아크 하나, 그리고 조합.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 6단계 '요구사항이 여러 개면 조합'

</details>

### 24. QM-09-024 · D2 2.4 · Beginner · 적용 · doc-verified

A planner opens a 300-robot factory with Usd.Stage.LoadNone to save memory. Which call then brings in only Robot_07's payload?

> 계획 담당자가 메모리를 아끼려고 로봇 300대 공장을 Usd.Stage.LoadNone으로 엽니다. 그다음 Robot_07의 페이로드만 불러오는 호출은 무엇입니까?

- **A.** stage.Load('/Cell/Robot_07') ✅
  - [정답] LoadNone으로 연 뒤 stage.Load(경로)로 필요한 페이로드만 로드합니다.
- **B.** stage.Reload('/Cell/Robot_07')
  - [오답 · 함정: 다시 읽기 = 로드] Reload는 레이어를 디스크에서 다시 읽는 작업입니다. 특정 페이로드를 로드하지 않습니다.
- **C.** stage.Traverse('/Cell/Robot_07')
  - [오답 · 함정: 순회 = 로드] Traverse()는 이미 합성된 프림을 방문할 뿐, 페이로드를 불러오지 않습니다.
- **D.** stage.Flatten('/Cell/Robot_07')
  - [오답 · 함정: 평탄화 = 로드] Flatten은 합성 결과를 한 레이어로 굽습니다. 로드 정책과 다른 작업입니다.

<details><summary>종합 해설</summary>

정답: A. LoadNone으로 연 뒤에는 stage.Load(경로)로 필요한 페이로드만 로드합니다.  
  
왜 그런가요?  
Usd.Stage.Open(path)는 기본적으로 모든 페이로드를 로드합니다. Usd.Stage.Open(path, Usd.Stage.LoadNone)은 페이로드를 로드하지 않고 엽니다. 이후 stage.Load('/Cell/Robot_07')로 필요한 것만 로드합니다.  
  
기억 팁: LoadNone으로 열고, 필요한 것만 Load.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### 25. QM-09-025 · D2 2.4 · Intermediate · 적용 · doc-verified

On one prim, a reference sets mass = 2.0 and a loaded payload sets mass = 5.0. There are no other opinions. What is the final mass?

> 한 프림에서 레퍼런스는 mass = 2.0을, 로드된 페이로드는 mass = 5.0을 지정합니다. 다른 오피니언은 없습니다. 최종 질량은 무엇입니까?

- **A.** 3.5, the average of the reference and payload values / 3.5. 레퍼런스와 페이로드 값의 평균
  - [오답 · 함정: 값을 섞는다] 컴포지션은 평균을 내지 않습니다. 강도 규칙에 따라 가장 강한 오피니언 하나만 이깁니다.
- **B.** 5.0, because a loaded payload overrides every reference / 5.0. 로드된 페이로드는 모든 레퍼런스를 덮어쓴다
  - [오답 · 함정: 로드됨 = 강함] 로드 여부는 강도를 바꾸지 않습니다. P는 R보다 약합니다.
- **C.** 2.0, because references are stronger than payloads / 2.0. 레퍼런스가 페이로드보다 강하다 ✅
  - [정답] 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다. 그래서 레퍼런스의 2.0이 이깁니다.
- **D.** 5.0, because payloads are applied after all references / 5.0. 페이로드가 모든 레퍼런스 뒤에 적용되기 때문
  - [오답 · 함정: 나중 적용 = 승리] 적용 순서가 아니라 LIVRPS 강도가 승자를 정합니다.

<details><summary>종합 해설</summary>

정답: C. 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다.  
  
왜 그런가요?  
페이로드는 로드 제어가 가능한 레퍼런스이지만, 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다. 같은 프로퍼티에 둘 다 오피니언이 있으면 레퍼런스가 이깁니다.  
  
기억 팁: R이 P보다 앞.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### 26. QM-09-026 · D2 2.5 · Intermediate · 분석 · doc-verified

A script sets the edit target to the weakest sublayer and writes a new color for /Cell/Robot_01. A stronger layer already has a color opinion. What does the user see?

> 스크립트가 편집 대상을 가장 약한 서브레이어로 정하고 /Cell/Robot_01의 새 색을 작성했습니다. 더 강한 레이어에는 이미 색 오피니언이 있습니다. 사용자에게는 무엇이 보입니까?

- **A.** An error, because weak sublayers are read-only / 약한 서브레이어는 읽기 전용이라 오류가 난다
  - [오답 · 함정: 약함 = 읽기 전용] 약한 레이어에도 쓸 수 있습니다. 다만 결과가 가려질 뿐입니다.
- **B.** The new color, because the most recent edit always wins / 새 색. 가장 최근의 수정이 항상 이기도록 되어 있기 때문
  - [오답 · 함정: 최신 = 승리] 작성 시점이 아니라 레이어 강도가 승자를 정합니다.
- **C.** A mix of both colors, blended by layer order / 레이어 순서에 따라 섞인 두 색
  - [오답 · 함정: 값을 섞는다] 컴포지션은 하나를 고를 뿐 섞지 않습니다. 두 색이 섞인 결과는 나오지 않습니다.
- **D.** The old color, since the new opinion is in a weaker layer / 예전 색. 새 오피니언이 더 약한 레이어에 있기 때문 ✅
  - [정답] 편집 대상을 잘못 지정해 약한 레이어에 쓰면 더 강한 오피니언에 가려 결과가 보이지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 편집 대상을 약한 레이어로 정하면 더 강한 오피니언에 가려 결과가 보이지 않습니다.  
  
왜 그런가요?  
Python API에서는 stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다. 편집 대상을 잘못 지정하면 남의 레이어를 수정하거나, 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다.  
  
기억 팁: 어디에 쓰는지가 보이는지를 정한다.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### 27. QM-09-027 · D2 2.5 · Advanced · 분석 · doc-verified

The safety team and the layout team set different speed limits for the same robot, each in its own layer. Both files are preserved. A manager says the conflict is solved because nothing was overwritten. What is wrong?

> 안전팀과 레이아웃팀이 같은 로봇의 속도 제한을 각자 레이어에 다르게 지정했습니다. 두 파일은 모두 보존되어 있습니다. 관리자는 아무것도 덮어쓰지 않았으니 충돌이 해결됐다고 말합니다. 무엇이 잘못되었습니까?

- **A.** Only the layer saved last should be kept and the other deleted / 마지막에 저장한 레이어만 남기고 나머지는 지워야 한다
  - [오답 · 함정: 최신만 남기기] 저장 시점은 의도와 관계없습니다. 합의가 필요합니다.
- **B.** Nothing; preserving both files means USD resolves the intent / 잘못된 것 없다. 두 파일을 보존하면 USD가 의도를 해결한다
  - [오답 · 함정: USD가 의도를 안다] 컴포지션은 강도 규칙만 따릅니다. 의도는 사람이 정해야 합니다.
- **C.** The files should be merged into one so that values are averaged / 값이 평균되도록 파일을 하나로 합쳐야 한다
  - [오답 · 함정: 평균이 해결책] 평균은 어느 팀의 의도와도 맞지 않을 수 있습니다.
- **D.** Composition just picks one by strength; teams must agree on intent / 컴포지션은 강도로 하나를 고를 뿐이라 팀이 의도를 합의해야 한다 ✅
  - [정답] 컴포지션은 어느 쪽이 의도된 값인지 판단하지 않습니다. 두 파일을 보존했다고 충돌이 해결된 것이 아니므로 소유권과 의도를 합의해야 합니다.

<details><summary>종합 해설</summary>

정답: D. 컴포지션은 의도를 모르므로 충돌하는 값은 팀 간에 소유권과 의도를 합의해야 합니다.  
  
왜 그런가요?  
두 팀이 같은 값을 서로 다르게 작성했을 때, 컴포지션은 강도 규칙에 따라 하나를 '선택'할 뿐 어느 쪽이 '의도된' 값인지 판단하지 않습니다. 두 파일을 모두 보존했다고 충돌이 해결된 것이 아니므로, 소유권과 의도를 팀 간에 합의해야 합니다.  
  
기억 팁: 보존 ≠ 해결.  
  
다시 볼 곳: 레슨 「비파괴 협업」 4단계 '한계: 컴포지션은 의도를 모른다'

</details>

### 28. QM-09-028 · D2 2.6 · Intermediate · 적용 · doc-verified

A downstream team must keep switching a forklift's LOD variants after delivery. You plan to send them a flattened single-layer file. What happens?

> 하위 팀이 납품 후에도 지게차의 LOD 배리언트를 계속 바꿔야 합니다. 평탄화한 단일 레이어 파일을 보내려 합니다. 어떻게 됩니까?

- **A.** All LOD variants are kept and remain switchable afterwards / 모든 LOD 배리언트가 유지되어 나중에도 바꿀 수 있다
  - [오답 · 함정: 평탄화해도 선택 가능] 평탄화하면 배리언트 세트가 사라집니다. 남는 것은 지금 선택된 LOD의 내용뿐입니다.
- **B.** Only the selected LOD is baked; the other choices are lost / 선택된 LOD만 구워지고 나머지 대안은 사라진다 ✅
  - [정답] Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고 나머지 대안은 사라집니다.
- **C.** Each LOD variant becomes a separate sublayer in the file / LOD 배리언트마다 파일 안의 별도 서브레이어가 된다
  - [오답 · 함정: 배리언트 → 레이어] 평탄화 결과는 레이어 하나입니다. 배리언트가 서브레이어로 바뀌지 않습니다.
- **D.** The file refuses to flatten until variants are removed / 배리언트를 지울 때까지 파일이 평탄화를 거부한다
  - [오답 · 함정: 평탄화 불가] 배리언트가 있어도 평탄화는 됩니다. 선택된 것만 남을 뿐입니다.

<details><summary>종합 해설</summary>

정답: B. 평탄화하면 선택된 배리언트만 남으므로, 대안을 계속 골라야 하면 평탄화하지 않습니다.  
  
왜 그런가요?  
Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고(baked) 나머지 대안은 사라집니다. 대안을 계속 고를 수 있어야 하는 에셋은 평탄화해서 넘기면 안 됩니다.  
  
기억 팁: 평탄화 = 지금 선택만 남김.  
  
다시 볼 곳: 레슨 「배리언트 세트」 7단계 '평탄화하면 선택된 것만 남는다'

</details>

### 29. QM-09-029 · D2 2.7 · Intermediate · 분석 · doc-verified

You authored a new paint color inside the 'blue' variant of /Cell/Robot_01, but the robot's color does not change. The selection is 'red'. What explains this?

> /Cell/Robot_01의 'blue' 배리언트 안에 새 도색 색을 작성했지만 로봇 색이 바뀌지 않습니다. 선택은 'red'입니다. 이유는 무엇입니까?

- **A.** The viewer needs a restart before variant edits appear / 배리언트 수정이 보이려면 뷰어를 다시 시작해야 한다
  - [오답 · 함정: 캐시 문제] 선택이 red인 한 blue 안의 값은 합성되지 않습니다.
- **B.** Colors cannot be authored inside any variant at all / 색은 어떤 배리언트 안에도 작성할 수 없다
  - [오답 · 함정: 배리언트에 제한] 배리언트 안에는 어떤 오피니언이든 넣을 수 있습니다.
- **C.** The opinion is inside a variant that is not selected / 오피니언이 선택되지 않은 배리언트 안에 있다 ✅
  - [정답] 진단 항목 중 배리언트 확인입니다. 오피니언이 선택되지 않은 배리언트 안에 있으면 보이지 않습니다.
- **D.** A new layer must be added on top to force the color / 색을 강제로 바꾸려면 위에 새 레이어를 추가해야 한다
  - [오답 · 함정: 덮어쓰기로 해결] 레이어를 더 추가하면 원인이 숨겨질 뿐입니다. 선택을 확인하는 것이 먼저입니다.

<details><summary>종합 해설</summary>

정답: C. 보이지 않는 오피니언은 선택되지 않은 배리언트 안에 있는지 확인합니다.  
  
왜 그런가요?  
진단 순서는 대상 확인, 레이어 참여, 로드 상태, 배리언트, 더 강한 오피니언, 편집 대상, 질의 시간, 경로/활성 상태입니다. 배리언트 항목에서는 오피니언이 선택되지 않은 배리언트 안에 있지 않은지 확인합니다.  
  
기억 팁: 선택 안 된 배리언트 = 안 보임.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 3단계 '로드 상태와 배리언트'

</details>

### 30. QM-09-030 · D3 3.1 · Beginner · 이해 · doc-verified

The physics and sensor teams each keep a private copy of the robot asset so they never touch the same file. Why is this a poor solution?

> 물리팀과 센서팀이 같은 파일을 건드리지 않으려고 각자 로봇 에셋의 개인 사본을 갖고 있습니다. 이것이 좋지 않은 해결책인 이유는 무엇입니까?

- **A.** Copies drift apart; per-team layers on one asset are the fix / 사본은 서로 어긋난다. 한 에셋 위의 팀별 레이어가 해결책이다 ✅
  - [정답] 팀별로 에셋 사본을 따로 만드는 것은 해결책이 아닙니다. 사본은 원본 업데이트를 따라가지 못하므로, 팀마다 서브레이어를 두고 네임스페이스를 합의합니다.
- **B.** Copies are fine, but they must be saved in the .usdc format / 사본은 괜찮지만 .usdc 포맷으로 저장해야 한다
  - [오답 · 함정: 포맷만 맞추면 된다] 포맷과 관계없이 사본은 어느 것이 맞는지 알 수 없게 만듭니다.
- **C.** Copies are fine as long as both are renamed to robot_final / 둘 다 robot_final로 이름만 바꾸면 사본도 괜찮다
  - [오답 · 함정: 이름이 같으면 같은 파일] 이름을 맞춰도 내용은 따로 바뀝니다.
- **D.** Copies are fine because USD merges them back automatically / USD가 사본을 자동으로 다시 합쳐 주므로 괜찮다
  - [오답 · 함정: 자동 병합] USD는 사본을 병합하지 않습니다. 레이어로 나눠 합성할 뿐입니다.

<details><summary>종합 해설</summary>

정답: A. 팀별 사본 대신 한 에셋 위에 팀별 서브레이어와 프로퍼티 네임스페이스를 둡니다.  
  
왜 그런가요?  
물리 설정팀과 센서팀이 같은 프림에 값을 적어야 할 때도 팀마다 서브레이어를 하나씩 두고, 프로퍼티 이름 앞에 네임스페이스를 붙여 미리 합의합니다. 팀별로 에셋 사본을 따로 만들거나 한 파일을 함께 고치는 것은 해결책이 아닙니다.  
  
기억 팁: 사본 대신 레이어.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 4단계 '같은 프림을 두 팀이 함께 쓸 때'

</details>

### 31. QM-09-031 · D3 3.1 · Intermediate · 이해 · doc-verified

Before splitting a robot-cell project into layers, which questions must each team be able to answer?

> 로봇 셀 프로젝트를 레이어로 나누기 전에 각 팀이 답할 수 있어야 하는 질문은 무엇입니까?

- **A.** How many sublayers it wants and in what alphabetical order / 서브레이어를 몇 개 원하고 알파벳 순서는 어떻게 할지
  - [오답 · 함정: 레이어 수가 먼저] 레이어 수와 이름 순서보다 각 팀이 무엇을 책임지는지가 먼저입니다.
- **B.** Which file format it prefers and how large its files usually are / 어떤 파일 포맷을 선호하고 파일이 보통 얼마나 큰지
  - [오답 · 함정: 포맷이 먼저] 포맷과 크기는 레이어를 나누는 기준이 아닙니다. 책임 범위가 먼저입니다.
- **C.** Which paths/properties it writes, what it takes in and publishes / 쓰는 경로·프로퍼티, 받는 것과 퍼블리시하는 것 ✅
  - [정답] 어떤 팀이 어떤 프림 경로와 프로퍼티를 작성하는지, 무엇을 입력으로 받고 무엇을 출력(퍼블리시)하는지 답이 있어야 레이어를 나눌 수 있습니다.
- **D.** Which renderer it uses so that layers match each renderer / 어떤 렌더러를 쓰는지, 그래서 레이어를 렌더러마다 맞출지
  - [오답 · 함정: 렌더러별 레이어] 렌더러 선택은 레이어 구조를 정하는 질문이 아닙니다.

<details><summary>종합 해설</summary>

정답: C. 레이어를 나누려면 각 팀이 무엇을 작성하고 무엇을 받고 내보내는지 먼저 정의해야 합니다.  
  
왜 그런가요?  
책임을 정의하는 질문은 이렇습니다. 어떤 팀이 어떤 프림 경로와 프로퍼티를 작성하는가? 무엇을 입력으로 받고 무엇을 출력(퍼블리시)하는가? 이 질문에 답이 있어야 레이어를 나눌 수 있습니다.  
  
기억 팁: 책임 → 입출력 → 레이어.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 2단계 '책임 정의'

</details>

### 32. QM-09-032 · D3 3.2 · Beginner · 기억 · doc-verified

When drawing a workflow diagram for a robot pipeline, which group contains only consumers?

> 로봇 파이프라인의 워크플로 다이어그램을 그릴 때, 소비자만으로 이루어진 묶음은 무엇입니까?

- **A.** Conversion tool, CAD team, sim team / 변환 툴, CAD 팀, 시뮬레이션 팀
  - [오답 · 함정: 만드는 쪽 = 쓰는 쪽] 이들은 모두 산출물을 만드는 생산자로 그려지는 예입니다.
- **B.** CAD team, simulator, delivery.usdz / CAD 팀, 시뮬레이터, delivery.usdz
  - [오답 · 함정: 섞인 목록] CAD 팀은 생산자, delivery.usdz는 산출물입니다. 소비자는 시뮬레이터뿐입니다.
- **C.** Simulator, review tool, customer / 시뮬레이터, 리뷰 툴, 고객사 ✅
  - [정답] 소비자(Consumer)는 산출물을 받아 쓰는 쪽으로, 시뮬레이터, 리뷰 툴, 고객사가 예입니다.
- **D.** robot_asset.usd, cell_layout.usda
  - [오답 · 함정: 파일 = 소비자] 이 파일들은 단계 사이를 오가는 산출물입니다.

<details><summary>종합 해설</summary>

정답: C. 소비자는 산출물을 받아 쓰는 시뮬레이터, 리뷰 툴, 고객사 같은 쪽입니다.  
  
왜 그런가요?  
생산자(Producer)는 CAD 팀, 시뮬레이션 팀, 변환 툴 등입니다. 산출물(Artifact)은 robot_asset.usd, cell_layout.usda, delivery.usdz 등입니다. 소비자(Consumer)는 시뮬레이터, 리뷰 툴, 고객사입니다.  
  
기억 팁: 만드는 쪽 → 파일 → 쓰는 쪽.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 1단계 '생산자, 산출물, 소비자'

</details>

### 33. QM-09-033 · D3 3.2 · Advanced · 분석 · doc-verified

Wrong units reached the simulator through a conversion step that no one owns and no one checks. Nobody fixed it for weeks. What should the workflow diagram add?

> 아무도 소유하지 않고 아무도 검사하지 않는 변환 단계를 거쳐 잘못된 단위가 시뮬레이터에 도달했습니다. 몇 주 동안 아무도 고치지 않았습니다. 워크플로 다이어그램에 무엇을 추가해야 합니까?

- **A.** More arrows from the simulator back to every earlier step / 시뮬레이터에서 모든 이전 단계로 되돌아가는 화살표 추가
  - [오답 · 함정: 화살표를 늘린다] 화살표만 늘려서는 책임과 검사가 생기지 않습니다.
- **B.** A larger box labeled USD around the whole pipeline at once / 파이프라인 전체를 감싸는 USD라는 더 큰 상자
  - [오답 · 함정: 큰 상자 = 정리] 상자 하나는 누가 책임지고 무엇을 검사하는지 보여 주지 않습니다.
- **C.** A note that the simulator should silently rescale every input / 시뮬레이터가 모든 입력을 조용히 크기 조정해야 한다는 메모
  - [오답 · 함정: 하위에서 몰래 보정] 몰래 고치면 원인이 남고 다른 소비자에게 같은 문제가 갑니다.
- **D.** An owner and a unit/axis check at that conversion step / 그 변환 단계에 소유자와 단위·축 검사 ✅
  - [정답] 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다. 그 단계에 책임자와 단위·축 검사를 둡니다.

<details><summary>종합 해설</summary>

정답: D. 문제가 생기는 단계에는 소유자와 검사를 둬야 합니다.  
  
왜 그런가요?  
검사(Check)는 에셋 검증, 단위·축 확인, 리뷰 승인입니다. 퍼블리시 경계마다 누가 산출물을 확정하고 책임지는지 표시합니다. 소유자와 검사가 없는 단계에서 문제가 생기면 아무도 고치지 않습니다.  
  
기억 팁: 주인 없는 단계 = 고치는 사람 없음.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 3단계 '퍼블리시 경계와 소유자'

</details>

### 34. QM-09-034 · D3 3.3 · Intermediate · 이해 · doc-verified

The same GripperTwoFinger asset is used at /Cell/Robot_03/Gripper and at /Cell/Robot_04/Gripper. Which of its names differ between the two uses?

> 같은 GripperTwoFinger 에셋이 /Cell/Robot_03/Gripper와 /Cell/Robot_04/Gripper에서 쓰입니다. 두 사용처 사이에 달라지는 이름은 무엇입니까?

- **A.** The release identifier, since each placement gets a new version / 릴리스 식별자. 배치마다 새 버전이 생기기 때문
  - [오답 · 함정: 배치 = 버전] 릴리스 식별자는 어떤 버전인가이며, 배치와 관계없습니다.
- **B.** Only the identity; each placement becomes a different asset / 정체성만 다르다. 배치마다 다른 에셋이 된다
  - [오답 · 함정: 위치가 바뀌면 다른 물체] 놓인 위치가 달라도 무엇인지는 같습니다.
- **C.** Only the placement; the identity stays GripperTwoFinger / 배치만 다르고 정체성 GripperTwoFinger는 같다 ✅
  - [정답] 씬 배치(placement)는 씬 어디에 놓였는가이고, 정체성(identity)은 이것이 무엇인가입니다. 같은 에셋이면 정체성은 같고 배치만 다릅니다.
- **D.** All three names, because USD treats every path as a new asset / 세 이름 모두. USD는 경로마다 새 에셋으로 취급한다
  - [오답 · 함정: 경로 = 에셋] 세 이름은 각각 다른 질문에 답합니다. 경로가 달라도 정체성은 같습니다.

<details><summary>종합 해설</summary>

정답: C. 같은 에셋을 여러 곳에 쓰면 씬 배치만 달라지고 정체성은 같습니다.  
  
왜 그런가요?  
세 가지 이름을 구분합니다. 에셋 정체성(identity)은 이것이 무엇인가입니다(GripperTwoFinger). 씬 배치(placement)는 씬 어디에 놓였는가입니다(/Cell/Robot_03/Gripper). 릴리스 식별자(release)는 어떤 버전인가입니다(v1.4.0).  
  
기억 팁: 무엇은 같고, 어디만 다르다.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 2단계 '세 가지 이름을 구분하기'

</details>

### 35. QM-09-035 · D3 3.3 · Advanced · 분석 · doc-verified

Meshes in a robot asset bind materials through relationships targeting /Robot/Looks/Steel. The asset team moves the Looks scope to /Robot/Materials. What breaks?

> 로봇 에셋의 메시들이 /Robot/Looks/Steel을 가리키는 릴레이션십으로 재질을 바인딩합니다. 에셋팀이 Looks 스코프를 /Robot/Materials로 옮깁니다. 무엇이 깨집니까?

- **A.** Only the time samples, since moving prims clears their values / 타임 샘플만. 프림을 옮기면 값이 지워지기 때문
  - [오답 · 함정: 이동 = 값 삭제] 문제는 값이 아니라 다른 곳에서 그 경로를 가리키는 참조들입니다.
- **B.** References to the asset file, since its file name changed / 파일 이름이 바뀌었으므로 에셋 파일에 대한 레퍼런스
  - [오답 · 함정: 프림 이동 = 파일 이름 변경] 파일 이름은 그대로입니다. 바뀐 것은 파일 안의 프림 경로입니다.
- **C.** Nothing, because USD updates relationship targets on a move / 없다. USD가 프림을 옮길 때 릴레이션십 타깃도 고쳐 준다
  - [오답 · 함정: 자동 갱신] 작성된 타깃 경로는 그대로 남습니다. 이동을 추적하지 않습니다.
- **D.** Relationship targets that still point to /Robot/Looks/Steel / /Robot/Looks/Steel을 가리키는 릴레이션십 타깃 ✅
  - [정답] 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다. 재질 바인딩이 갈 곳을 잃습니다.

<details><summary>종합 해설</summary>

정답: D. 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다.  
  
왜 그런가요?  
에셋의 프림 경로는 다른 팀이 의존하는 인터페이스입니다. 파일 이름을 바꾸면 레퍼런스/서브레이어의 에셋 경로가 깨지고, 프림 경로를 바꾸면 경로 기반 오버라이드와 릴레이션십 타깃이 깨집니다.  
  
기억 팁: 프림 경로 = 약속된 주소.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 3단계 '파일 이름 변경 vs 프림 경로 변경'

</details>

### 36. QM-09-036 · D3 3.4 · Beginner · 적용 · doc-verified

For daily layout work, the team always wants the newest approved robot without editing paths. Which path style fits this need?

> 일상적인 레이아웃 작업에서 팀은 경로를 고치지 않고 항상 가장 최신 승인본 로봇을 쓰고 싶어 합니다. 이 요구에 맞는 경로 방식은 무엇입니까?

- **A.** A pinned path such as robot/v1.4.0/robot.usd / robot/v1.4.0/robot.usd 같은 고정 경로
  - [오답 · 함정: 고정 = 최신] 고정 경로는 한 버전에 묶여 있어 새 승인본이 저절로 오지 않습니다.
- **B.** A floating path such as robot/latest/robot.usd / robot/latest/robot.usd 같은 유동 경로 ✅
  - [정답] 항상 최신 승인본을 쓰고 싶다면 유동(floating) 경로를 씁니다. 대신 시간이 지나면 같은 경로가 다른 내용을 가리킵니다.
- **C.** An absolute path on one artist's workstation / 한 아티스트 PC의 절대 경로
  - [오답 · 함정: 내 PC 경로] 절대 경로는 다른 환경에서 깨집니다. 최신 승인본을 따라가는 기능도 없습니다.
- **D.** A copy of the robot file stored in every shot / 샷마다 저장한 로봇 파일 사본
  - [오답 · 함정: 사본 = 최신] 사본은 원본 업데이트를 따라가지 못합니다. 새 승인본이 나와도 샷에 반영되지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 항상 최신 승인본이 필요하면 유동 경로를, 재현이 필요하면 고정 경로를 씁니다.  
  
왜 그런가요?  
'항상 최신 승인본을 쓰고 싶다'면 robot/latest/robot.usd 같은 유동(floating) 경로를 씁니다. 편하지만 시간이 지나면 같은 경로가 다른 내용을 가리킵니다. 과거 장면을 재현하려면 고정(pinned) 경로를 씁니다.  
  
기억 팁: 매일 작업 = latest, 재현 = 버전 고정.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 1단계 '편의: 유동(floating) 경로'

</details>

### 37. QM-09-037 · D3 3.4 · Intermediate · 적용 · doc-verified

Hand-written version manifests keep missing texture files. Which helper collects a file's linked layers, assets such as textures, and unresolved paths in one call?

> 손으로 만든 버전 매니페스트에 텍스처 파일이 자꾸 빠집니다. 한 파일이 연결한 레이어, 텍스처 같은 에셋, 찾지 못한 경로를 한 번에 모아 주는 함수는 무엇입니까?

- **A.** UsdUtils.ComputeAllDependencies ✅
  - [정답] UsdUtils.ComputeAllDependencies(파일 경로)는 서브레이어·레퍼런스·페이로드로 연결한 레이어, 텍스처 같은 에셋, 찾지 못한 경로를 한 번에 돌려줍니다.
- **B.** UsdUtils.FlattenLayerStack
  - [오답 · 함정: 평탄화 = 목록 만들기] FlattenLayerStack은 서브레이어를 한 레이어로 합칠 뿐 의존성 목록을 주지 않습니다.
- **C.** UsdUtils.CreateNewUsdzPackage
  - [오답 · 함정: 패키징 = 목록] USDZ 패키지를 만드는 함수입니다. 의존성 목록과 찾지 못한 경로를 돌려주지 않습니다.
- **D.** Usd.Prim.GetAppliedSchemas
  - [오답 · 함정: 스키마 = 의존성] 적용된 API 스키마 목록을 돌려줄 뿐입니다.

<details><summary>종합 해설</summary>

정답: A. 의존성 목록은 UsdUtils.ComputeAllDependencies로 자동으로 모읍니다.  
  
왜 그런가요?  
버전 매니페스트를 손으로 만들면 빠지는 파일이 생깁니다. Python의 UsdUtils.ComputeAllDependencies(파일 경로)는 그 파일이 서브레이어·레퍼런스·페이로드로 연결한 레이어와 텍스처 같은 에셋, 그리고 찾지 못한 경로를 한 번에 돌려줍니다.  
  
기억 팁: 의존성 수집 = ComputeAllDependencies.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 4단계 '의존성 목록을 자동으로 모으기'

</details>

### 38. QM-09-038 · D3 3.5 · Intermediate · 적용 · doc-verified

Several tools must share a new schema, but the team cannot build or ship C++ plugins. Which option still gives them a defined schema?

> 여러 툴이 새 스키마를 함께 써야 하지만, 팀은 C++ 플러그인을 빌드하거나 배포할 수 없습니다. 그래도 정의된 스키마를 얻을 수 있는 방법은 무엇입니까?

- **A.** A codeless schema, driven by generated definition files only / 생성된 정의 파일만으로 동작하는 코드리스 스키마 ✅
  - [정답] C++ 코드 없이 생성된 정의 파일만으로 동작하는 코드리스(codeless) 스키마 방식이 있습니다.
- **B.** A customData dictionary, which every tool validates automatically / 모든 툴이 자동으로 검증하는 customData 딕셔너리
  - [오답 · 함정: customData = 스키마] customData에는 타입·폴백·검증이 정의되지 않습니다.
- **C.** A naming prefix alone, since prefixes define types and fallbacks / 이름 접두사만. 접두사가 타입과 폴백을 정의하기 때문
  - [오답 · 함정: 네임스페이스 = 스키마] 네임스페이스는 충돌을 피할 뿐 타입과 폴백을 정의하지 않습니다.
- **D.** A variant set, since variants can carry property definitions / 배리언트 세트. 배리언트가 프로퍼티 정의를 담을 수 있기 때문
  - [오답 · 함정: 배리언트 = 정의] 배리언트는 대안 값을 담을 뿐, 스키마 정의가 아닙니다.

<details><summary>종합 해설</summary>

정답: A. C++ 없이도 코드리스 스키마로 프로퍼티 이름·타입·폴백을 정의할 수 있습니다.  
  
왜 그런가요?  
여러 소비자가 같은 의미로 데이터를 읽어야 한다면 커스텀 스키마를 고려합니다. 프로퍼티 이름·타입·폴백 값이 정의되고, API 스키마 형태로 기존 프림에 적용할 수도 있습니다. C++ 코드 없이 생성된 정의 파일만으로 동작하는 코드리스(codeless) 스키마 방식도 있습니다.  
  
기억 팁: 코드 없이 스키마 = codeless.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### 39. QM-09-039 · D3 3.5 · Intermediate · 분석 · doc-verified

Only one in-house tool reads a calibration offset. A teammate wants to create, version and ship a full custom schema for it. What is the strongest argument to reconsider?

> 보정 오프셋 값을 읽는 것은 사내 툴 하나뿐입니다. 동료는 이를 위해 완전한 커스텀 스키마를 만들고 버전 관리하고 배포하려 합니다. 다시 생각해 보자는 가장 강한 근거는 무엇입니까?

- **A.** Custom schemas are forbidden in any production USD pipeline / 커스텀 스키마는 어떤 프로덕션 USD 파이프라인에서도 금지된다
  - [오답 · 함정: 스키마 금지] 커스텀 스키마는 허용됩니다. 쓰임에 비해 부담이 큰지가 문제입니다.
- **B.** Schemas add upkeep; a namespaced property may be enough here / 스키마는 유지보수 부담. 네임스페이스 프로퍼티로 충분할 수 있다 ✅
  - [정답] 스키마를 만들면 배포·버전 관리·문서화 등 유지보수 책임이 생깁니다. 툴 하나만 쓰는 데이터라면 커스텀 프로퍼티와 문서로 충분할 수 있습니다.
- **C.** A schema would make the value time-sampled and slow to load / 스키마를 쓰면 값이 타임 샘플이 되어 로드가 느려진다
  - [오답 · 함정: 스키마 = 시간 데이터] 스키마는 값의 시간 변화와 관계없습니다.
- **D.** Only NVIDIA can publish new schemas for OpenUSD pipelines / OpenUSD 파이프라인용 새 스키마는 NVIDIA만 발행할 수 있다
  - [오답 · 함정: 발행 권한] 누구나 커스텀 스키마를 만들 수 있습니다. 문제는 권한이 아니라 유지보수 부담입니다.

<details><summary>종합 해설</summary>

정답: B. 스키마에는 유지보수 책임이 따르므로, 쓰임이 좁으면 커스텀 프로퍼티로 충분할 수 있습니다.  
  
왜 그런가요?  
특정 툴 한 곳에서만 쓰는 데이터라면 네임스페이스를 붙인 커스텀 프로퍼티와 문서화로 충분할 수 있습니다. 스키마를 만들면 배포·버전 관리·문서화 등 유지보수 책임이 생기고, 각 소비자가 플러그인을 설치해야 합니다.  
  
기억 팁: 쓰임에 맞는 무게로 확장.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 4단계 '스키마에는 책임이 따른다'

</details>

### 40. QM-09-040 · D3 3.6 · Beginner · 기억 · doc-verified

An animator worked against robot release v1.2 but did not record it. Which kind of dependency went unrecorded?

> 애니메이터가 로봇 릴리스 v1.2를 기준으로 작업했지만 기록하지 않았습니다. 기록되지 않은 의존성은 어떤 종류입니까?

- **A.** A render dependency / 렌더 의존성
  - [오답 · 함정: 없는 분류] 렌더러는 애플리케이션 가정에 속합니다. 기준 릴리스는 버전 의존성입니다.
- **B.** A layer dependency / 레이어 의존성
  - [오답 · 함정: 레이어 = 버전] 레이어 의존성은 서브레이어, 레퍼런스, 페이로드로 연결된 파일입니다.
- **C.** An asset dependency / 에셋 의존성
  - [오답 · 함정: 에셋 = 버전] 에셋 의존성은 텍스처, 셰이더 파일 같은 파일입니다.
- **D.** A version dependency / 버전 의존성 ✅
  - [정답] 버전 의존성은 어떤 릴리스의 에셋을 기준으로 작업했는가입니다. 기록하지 않으면 나중에 같은 결과를 재현하기 어렵습니다.

<details><summary>종합 해설</summary>

정답: D. 어떤 릴리스를 기준으로 작업했는지는 버전 의존성입니다.  
  
왜 그런가요?  
의존성은 네 종류입니다. 레이어 의존성은 서브레이어, 레퍼런스, 페이로드로 연결된 파일입니다. 에셋 의존성은 텍스처, 셰이더 파일 등입니다. 버전 의존성은 어떤 릴리스의 에셋을 기준으로 작업했는가입니다. 애플리케이션 가정은 단위, 축, 필요한 스키마·플러그인, 렌더러입니다.  
  
기억 팁: 기준 릴리스 = 버전 의존성.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 41. QM-09-041 · D3 3.7 · Intermediate · 적용 · doc-verified

An incoming asset uses the texture path C:/Users/kim/tex/steel.png. Which part of the asset guideline does this break?

> 들어온 에셋이 텍스처 경로 C:/Users/kim/tex/steel.png를 씁니다. 에셋 가이드라인의 어느 부분을 어긴 것입니까?

- **A.** The tolerance rules, because the texture is too high-resolution / 허용 오차 규칙. 텍스처 해상도가 너무 높기 때문
  - [오답 · 함정: 해상도 문제] 해상도는 알 수 없습니다. 경로 방식이 규칙 위반입니다.
- **B.** The naming rules, because file names must not contain 'steel' / 명명 규칙. 파일 이름에 'steel'을 쓰면 안 되기 때문
  - [오답 · 함정: 이름 문제] 문제는 단어가 아니라 작성자 PC에만 있는 절대 경로입니다.
- **C.** The dependency rules: relative paths, no external absolute paths / 의존성 규칙: 상대 경로 사용, 외부 절대 경로 금지 ✅
  - [정답] 가이드라인의 의존성 항목은 상대 경로 사용, 텍스처 동봉 방식, 외부 절대 경로 금지를 정합니다. 개인 PC 경로는 다른 환경에서 깨집니다.
- **D.** The unit rules, because textures must declare metersPerUnit / 단위 규칙. 텍스처에도 metersPerUnit을 선언해야 하기 때문
  - [오답 · 함정: 텍스처에 단위] metersPerUnit은 레이어 메타데이터입니다. 텍스처 파일과 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 외부 절대 경로는 가이드라인의 의존성 규칙 위반입니다.  
  
왜 그런가요?  
가이드라인의 계약 항목에는 스키마, 의존성, 구성 선택이 있습니다. 의존성은 상대 경로 사용, 텍스처 동봉 방식, 외부 절대 경로 금지입니다. 작성자 PC에만 있는 절대 경로 텍스처는 깨끗한 환경에서 깨집니다.  
  
기억 팁: 남의 PC에서도 열리는 경로만.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 2단계 '계약 항목 2: 스키마, 의존성, 구성 선택'

</details>

### 42. QM-09-042 · D3 3.8 · Intermediate · 적용 · doc-verified

A factory twin takes minutes to open and runs out of memory, but an engineer only needs one production cell. Which features match this measured bottleneck?

> 공장 트윈을 여는 데 몇 분이 걸리고 메모리가 부족하지만, 엔지니어는 생산 셀 하나만 필요합니다. 측정된 이 병목에 맞는 기능은 무엇입니까?

- **A.** Payloads, LoadNone then Load, and a population mask / 페이로드, LoadNone→Load, population mask ✅
  - [정답] 열기가 느리고 메모리가 부족하면 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask를 씁니다.
- **B.** A new review process so approvals happen faster each week / 매주 승인이 더 빨리 이루어지도록 새로운 리뷰 절차를 만든다
  - [오답 · 함정: 프로세스로 기술 병목 해결] 열기와 메모리 문제는 기술 병목입니다. 승인 절차와 관계없습니다.
- **C.** More sublayers, one per engineer, to spread the scene load / 부하를 나누도록 엔지니어마다 서브레이어를 하나씩 더 둔다
  - [오답 · 함정: 레이어를 늘리면 가벼워진다] 서브레이어를 늘려도 모두 합성되므로 메모리가 줄지 않습니다.
- **D.** Convert every layer to .usda so that the files are readable / 파일을 읽기 쉽도록 모든 레이어를 .usda로 바꾼다
  - [오답 · 함정: 텍스트 = 빠름] .usda는 대용량에서 더 크고 느릴 수 있습니다.

<details><summary>종합 해설</summary>

정답: A. 열기 지연과 메모리 부족에는 페이로드, 로드 정책, population mask가 맞습니다.  
  
왜 그런가요?  
먼저 병목을 측정하고 맞는 기능을 고릅니다. 씬을 여는 데 오래 걸리고 메모리가 부족하면 페이로드 + 로드 정책(LoadNone 후 필요한 부분만 로드), 스테이지 population mask를 씁니다.  
  
기억 팁: 열기·메모리 문제 = 덜 싣기.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 2단계 '열기가 느리고 메모리 부족 → 페이로드'

</details>

### 43. QM-09-043 · D4 4.1 · Beginner · 이해 · doc-verified

A simulation lead runs a factory twin with 300 identical presses and asks what OpenUSD changes for them. Which outcome fits this stakeholder?

> 동일한 프레스 300대가 있는 공장 트윈을 운영하는 시뮬레이션 리드가 OpenUSD로 무엇이 달라지는지 묻습니다. 이 이해관계자에게 맞는 결과는 무엇입니까?

- **A.** Fewer format conversion steps between pipeline tools / 파이프라인 툴 사이의 포맷 변환 단계 감소
  - [오답 · 함정: 파이프라인 결과] 변환 단계 감소는 파이프라인 담당에게 가장 잘 맞는 결과입니다.
- **B.** Lower dependence on one vendor across the whole company / 회사 전체에서 특정 벤더 의존이 줄어든다
  - [오답 · 함정: 모든 결과는 같다] 벤더 종속 감소는 관리자에게 맞는 결과입니다.
- **C.** A longer feature list to show in the next sales presentation / 다음 영업 발표에 보여 줄 더 긴 기능 목록
  - [오답 · 함정: 기능 = 가치] 가치는 기능 목록이 아니라 관찰 가능한 결과로 말합니다.
- **D.** Less memory and one-shot updates for repeated equipment / 반복 설비의 메모리 절감과 일괄 업데이트 ✅
  - [정답] 레퍼런스와 인스턴싱은 동일 설비 반복 배치 시 메모리 절감과 일괄 업데이트라는 결과로 시뮬레이션 담당에게 설명합니다.

<details><summary>종합 해설</summary>

정답: D. 시뮬레이션 담당에게는 반복 설비의 메모리 절감과 일괄 업데이트로 설명합니다.  
  
왜 그런가요?  
레이어 기반 비파괴 편집은 덮어쓰기 충돌 감소(엔지니어), 레퍼런스/인스턴싱은 동일 설비 반복 배치 시 메모리 절감과 일괄 업데이트(시뮬레이션 담당), 공통 씬 기술은 변환 단계 감소(파이프라인 담당), 표준 기반 데이터는 벤더 종속 감소(관리자)로 말합니다.  
  
기억 팁: 시뮬레이션 = 메모리와 일괄 수정.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 2단계 '엔지니어와 시뮬레이션 담당'

</details>

### 44. QM-09-044 · D4 4.1 · Advanced · 분석 · doc-verified

Which benefit statement for an OpenUSD pilot is written best?

> OpenUSD 파일럿의 효과 문장으로 가장 잘 쓴 것은 무엇입니까?

- **A.** We will convert 1,000 files and train 30 staff by the next quarter / 다음 분기까지 파일 1,000개를 변환하고 직원 30명을 교육한다
  - [오답 · 함정: 활동 = 결과] 변환 파일 수와 교육 인원은 활동 지표입니다. 목표한 문제가 줄었는지 보여 주지 않습니다.
- **B.** OpenUSD will transform our whole company and remove all rework / OpenUSD가 회사 전체를 바꾸고 모든 재작업을 없앨 것이다
  - [오답 · 함정: 큰 약속이 설득력] 목표가 측정 불가능하고 범위와 가정이 없습니다.
- **C.** Rework 14→5 per sprint on one line, if our sim reads team layers / 한 라인, 재작업 14→5건, 시뮬레이터가 팀 레이어를 읽는다는 가정 ✅
  - [정답] 측정 가능한 목표, 범위(한 라인), 가정(시뮬레이터가 팀별 레이어를 읽음)이 모두 있습니다.
- **D.** OpenUSD offers layers, references, variants, payloads and Hydra / OpenUSD는 레이어, 레퍼런스, 배리언트, 페이로드, Hydra를 제공한다
  - [오답 · 함정: 기능 목록] 기능 나열은 누구에게 어떤 결과가 생기는지 말하지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 좋은 효과 문장에는 측정 가능한 목표, 범위, 가정이 함께 들어갑니다.  
  
왜 그런가요?  
효과를 약속할 때는 ① 측정 가능한 목표(예: 스프린트당 덮어쓰기 재작업 14건 → 5건), ② 범위(한 개 파일럿 라인), ③ 가정(예: 우리 시뮬레이션 도구가 팀별 레이어를 읽을 수 있다)을 함께 적습니다.  
  
기억 팁: 목표 + 범위 + 가정.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 6단계 '좋은 효과 문장의 세 요소'

</details>

### 45. QM-09-045 · D4 4.2 · Intermediate · 이해 · doc-verified

Which Hydra component receives information from the render index and the scene delegate and actually produces the image?

> 렌더 인덱스와 씬 델리게이트의 정보를 받아 실제로 이미지를 만드는 Hydra 구성 요소는 무엇입니까?

- **A.** The scene delegate itself / 씬 델리게이트 자신
  - [오답 · 함정: 넘기는 쪽 = 그리는 쪽] 씬 델리게이트는 장면 정보를 Hydra에 넘겨줄 뿐입니다.
- **B.** The render delegate / 렌더 델리게이트 ✅
  - [정답] 렌더 델리게이트는 렌더 인덱스와 씬 델리게이트의 정보를 받아 실제 이미지를 만드는 렌더러 연결부입니다.
- **C.** The render index alone / 렌더 인덱스 단독
  - [오답 · 함정: 대기열 = 프린터] 렌더 인덱스는 변경 사항과 그릴 대상을 관리하는 목록입니다.
- **D.** The root layer of the stage / 스테이지의 루트 레이어
  - [오답 · 함정: 레이어가 그린다] 레이어는 데이터를 담습니다. 이미지를 만들지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 실제 이미지를 만드는 것은 렌더 델리게이트입니다.  
  
왜 그런가요?  
씬 델리게이트는 장면 정보를 넘겨주고(USD는 UsdImaging), 렌더 인덱스는 변경 사항과 그릴 대상을 관리합니다. 렌더 델리게이트(Render Delegate)는 렌더 인덱스와 씬 델리게이트의 정보를 받아 실제 이미지를 만드는 렌더러 연결부입니다. 비유로는 '프린터 드라이버'입니다.  
  
기억 팁: 렌더 델리게이트 = 프린터 드라이버.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계 'Hydra의 세 부분'

</details>

### 46. QM-09-046 · D4 4.2 · Beginner · 기억 · doc-verified

Which render delegate does usdview use to draw scenes in real time?

> usdview가 장면을 실시간으로 그릴 때 사용하는 렌더 델리게이트는 무엇입니까?

- **A.** Sdf (layer data) / Sdf(레이어 데이터 라이브러리)
  - [오답 · 함정: 라이브러리 = 렌더러] Sdf는 레이어 데이터를 다루는 라이브러리입니다.
- **B.** UsdImaging (scene) / UsdImaging(씬 델리게이트)
  - [오답 · 함정: UsdImaging = 렌더러] UsdImaging은 USD 스테이지의 씬 델리게이트입니다.
- **C.** UsdLux (lighting) / UsdLux(조명 스키마)
  - [오답 · 함정: 조명 스키마 = 렌더러] UsdLux는 조명을 기술하는 스키마 도메인입니다.
- **D.** Storm (HdStorm) / Storm(HdStorm) 렌더러 ✅
  - [정답] OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고 usdview가 이를 사용합니다.

<details><summary>종합 해설</summary>

정답: D. usdview는 OpenUSD에 포함된 실시간 렌더 델리게이트 Storm을 사용합니다.  
  
왜 그런가요?  
OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고, usdview가 이를 사용합니다. 구현 예제인 HdEmbree, HdTiny도 들어 있습니다.  
  
기억 팁: usdview = Storm.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계 'OpenUSD에 들어 있는 렌더 델리게이트'

</details>

### 47. QM-09-047 · D4 4.3 · Intermediate · 적용 · doc-verified

Two sites render the same robot with the same renderer, camera and lights, but the steel looks warmer at one site. Which item from the visualization checklist should they align first?

> 두 사이트가 같은 렌더러, 카메라, 조명으로 같은 로봇을 렌더링하는데, 한 사이트에서는 강철이 더 따뜻한 색으로 보입니다. 시각화 점검 항목 중 무엇을 먼저 맞춰야 합니까?

- **A.** File formats, since .usdc stores warmer colors than .usda / 파일 포맷. .usdc가 .usda보다 따뜻한 색을 저장하기 때문
  - [오답 · 함정: 포맷 = 색] 포맷은 같은 값을 다르게 인코딩할 뿐입니다. 색값 자체가 바뀌지 않습니다.
- **B.** Variant selections, since only variants change color tone / 배리언트 선택. 색감은 배리언트만 바꾸기 때문
  - [오답 · 함정: 색 = 배리언트] 배리언트도 색을 바꿀 수 있지만, 같은 재질의 톤 차이는 보통 색 관리에서 옵니다.
- **C.** Time codes, since time changes the color of materials / 타임코드. 시간이 재질 색을 바꾸기 때문
  - [오답 · 함정: 시간 = 색] 타임코드 차이는 보통 자세나 위치 차이로 나타납니다.
- **D.** Color management: color space and display transform / 컬러 매니지먼트: 색 공간과 디스플레이 변환 ✅
  - [정답] 렌더러, 카메라, 조명이 같은데 색감만 다르면 컬러 매니지먼트(색 공간, 디스플레이 변환)를 먼저 맞춥니다.

<details><summary>종합 해설</summary>

정답: D. 같은 장면인데 색감만 다르면 컬러 매니지먼트를 맞춥니다.  
  
왜 그런가요?  
비교 가능한 이미지를 위해 렌더러와 설정, 컬러 매니지먼트(색 공간, 디스플레이 변환), 카메라와 조명, 씬 상태를 맞춥니다. 색감 차이는 색 공간과 디스플레이 변환에서 오는 경우가 많습니다.  
  
기억 팁: 톤이 다르면 색 관리부터.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명'

</details>

### 48. QM-09-048 · D4 4.3 · Advanced · 분석 · doc-verified

Two reviewers load the same layers, renderer settings, camera, time code and variants. One reviewer's image is missing a safety fence. What part of the scene state is most likely different?

> 두 리뷰어가 같은 레이어, 렌더러 설정, 카메라, 타임코드, 배리언트를 씁니다. 한 리뷰어의 이미지에만 안전 펜스가 없습니다. 씬 상태 중 무엇이 다를 가능성이 가장 큽니까?

- **A.** The Hydra version, since newer versions drop safety fences / Hydra 버전. 새 버전은 안전 펜스를 빼기 때문
  - [오답 · 함정: 버전 탓] 렌더러 설정이 같다고 했습니다. 먼저 세션 상태를 확인합니다.
- **B.** The upAxis of the stage, which hides prims that are tilted / 기울어진 프림을 숨기는 스테이지의 upAxis
  - [오답 · 함정: 축 = 표시 여부] upAxis가 틀리면 방향이 바뀔 뿐 특정 프림이 사라지지 않습니다.
- **C.** A session layer override, such as a hidden fence in one viewer / 한 뷰어에서 펜스를 숨긴 것 같은 세션 레이어 오버라이드 ✅
  - [정답] 씬 상태에는 세션 레이어 오버라이드도 포함됩니다. 뷰어에서 잠깐 숨긴 것이 세션 레이어에 남아 있을 수 있습니다.
- **D.** The file format, since .usda layers cannot hold fences / 파일 포맷. .usda 레이어는 펜스를 담을 수 없기 때문
  - [오답 · 함정: 포맷 제한] 포맷은 담을 수 있는 내용과 관계없습니다. .usda와 .usdc는 같은 내용을 담습니다.

<details><summary>종합 해설</summary>

정답: C. 씬 상태에는 세션 레이어 오버라이드도 포함되므로 함께 맞춰야 합니다.  
  
왜 그런가요?  
씬 상태(배리언트 선택, 페이로드 로드 여부, 타임코드, 세션 레이어 오버라이드)도 맞춰야 합니다. 세션 레이어는 뷰어에서 잠깐 물체를 숨겨 보는 것처럼 이번에만 적용할 변경에 쓰이며, 루트 레이어보다 강합니다.  
  
기억 팁: 보이지 않는 차이 = 세션 레이어.  
  
다시 볼 곳: 레슨 「시각화 전략」 3단계 '씬 상태'

</details>

### 49. QM-09-049 · D4 4.4 · Beginner · 이해 · doc-verified

When a vendor claims a tool supports a USD 'round trip', what should you verify?

> 벤더가 어떤 툴이 USD '왕복'을 지원한다고 할 때, 무엇을 확인해야 합니까?

- **A.** Whether the tool can open the file at least one time / 툴이 파일을 적어도 한 번 열 수 있는지
  - [오답 · 함정: 열린다 = 왕복] 한 번 여는 것은 가져오기일 뿐입니다. 내보낸 뒤 무엇이 남는지는 알 수 없습니다.
- **B.** What survives after you export and import the file again / 내보낸 뒤 다시 가져왔을 때 무엇이 남는지 ✅
  - [정답] 데이터 방향을 확인할 때 왕복(round trip) 시 무엇이 남는가를 봅니다.
- **C.** Whether the vendor's website mentions the word USD / 벤더 웹사이트에 USD라는 단어가 있는지
  - [오답 · 함정: 문구 = 지원] 홍보 문구는 실제로 무엇이 남는지 알려 주지 않습니다.
- **D.** Whether the saved file is smaller than the original / 저장한 파일이 원본보다 작은지
  - [오답 · 함정: 크기 = 보존] 파일 크기로는 어떤 데이터가 남았는지 알 수 없습니다.

<details><summary>종합 해설</summary>

정답: B. 왕복 지원은 내보내고 다시 가져온 뒤 무엇이 남는지로 확인합니다.  
  
왜 그런가요?  
도구 호환성은 데이터 방향부터 봅니다. 가져오기(import)만 되는가, 내보내기(export)도 되는가, 왕복(round trip) 시 무엇이 남는가를 확인합니다.  
  
기억 팁: 왕복 = 갔다 와도 남는 것.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 1단계 '데이터 방향'

</details>

### 50. QM-09-050 · D4 4.4 · Intermediate · 적용 · doc-verified

Your simulation pipeline depends on UsdPhysics rigid bodies and joints. A new modeling tool 'supports USD'. Which test case matters for this need?

> 우리 시뮬레이션 파이프라인은 UsdPhysics 리지드 바디와 조인트에 의존합니다. 새 모델링 툴이 'USD를 지원'합니다. 이 요구에 중요한 테스트 케이스는 무엇입니까?

- **A.** Check that the tool's viewport shows the meshes with textures / 툴 뷰포트가 메시를 텍스처와 함께 보여 주는지 확인
  - [오답 · 함정: 보이면 된다] 형상과 텍스처가 보여도 물리 속성은 무시될 수 있습니다.
- **B.** Check that rigid bodies and joints survive import and export / 리지드 바디·조인트가 왕복 후 남는지 확인 ✅
  - [정답] 호환성은 항목별로 확인하며, 물리(UsdPhysics 리지드 바디, 조인트)가 우리에게 필요한 항목입니다.
- **C.** Check that the tool can save its own native project format / 툴이 자체 프로젝트 포맷으로 저장할 수 있는지 확인
  - [오답 · 함정: 자체 저장 = USD 호환] 자체 포맷 저장은 USD 물리 데이터 보존과 관계없습니다.
- **D.** Check that the tool's installer is smaller than one gigabyte / 툴 설치 파일이 1기가바이트보다 작은지 확인
  - [오답 · 함정: 설치 크기] 설치 크기는 데이터 호환성과 관계없습니다. 물리 데이터 보존을 직접 시험해야 합니다.

<details><summary>종합 해설</summary>

정답: B. 우리 파이프라인이 기대는 물리 데이터가 남는지 항목별로 테스트합니다.  
  
왜 그런가요?  
도구 호환성은 지오메트리(메시, 노멀, UV), 재질(UsdPreviewSurface, MDL), 애니메이션(타임 샘플, 스켈레톤), 물리(UsdPhysics 리지드 바디, 조인트)를 각각 확인합니다. 점검 항목은 우리 하위 파이프라인이 실제로 기대는 데이터에서 고릅니다.  
  
기억 팁: 필요한 것부터 시험.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 3단계 '지오메트리, 재질, 애니메이션, 물리'

</details>

### 51. QM-09-051 · D4 4.5 · Intermediate · 이해 · doc-verified

In the two-step exchange pattern, which task belongs to step 2 (convert)?

> 2단계 교환 패턴에서 2단계(변환)에 속하는 작업은 무엇입니까?

- **A.** Recording the source's original metersPerUnit and upAxis / 원본의 metersPerUnit과 upAxis를 그대로 기록하기
  - [오답 · 함정: 단계 혼동] 원본 단위와 축을 정확히 기록하는 것은 1단계의 일입니다.
- **B.** Copying the source data as faithfully as possible into USD / 원본 데이터를 최대한 충실하게 USD로 옮기기
  - [오답 · 함정: 단계 혼동] 원본을 충실하게 옮기는 것은 1단계(추출)입니다. 2단계는 소비자에 맞춘 변환입니다.
- **C.** Unit and axis conversion and polygon reduction for one consumer / 특정 소비자를 위한 단위·축 변환과 폴리곤 단순화 ✅
  - [정답] 2단계(변환)는 소비자별 요구에 맞게 단위/축 변환, 폴리곤 단순화, 이름 정리, 불필요 데이터 제거 등을 합니다.
- **D.** Deleting the extracted data once the conversion is finished / 변환이 끝나면 추출한 데이터를 지우기
  - [오답 · 함정: 원본 삭제] 원본 충실 데이터를 남겨야 다른 소비자용 변환을 다시 만들 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 2단계(변환)는 소비자별 요구에 맞춘 단위·축 변환, 단순화, 정리입니다.  
  
왜 그런가요?  
1단계(추출)는 원본 데이터를 최대한 충실하게 USD로 옮기고 metersPerUnit, upAxis를 정확히 기록합니다. 2단계(변환)는 소비자별 요구에 맞게 단위/축 변환, 폴리곤 단순화, 이름 정리, 불필요 데이터 제거 등을 합니다.  
  
기억 팁: 1단계 = 충실히, 2단계 = 맞춤.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴'

</details>

### 52. QM-09-052 · D4 4.5 · Advanced · 분석 · doc-verified

A CAD gripper finger is 500 units long because it was modeled in millimeters (0.5 m). It is brought into a meters-based stage with no unit conversion. What happens, and where should it be handled?

> CAD 그리퍼 손가락이 밀리미터로 모델링되어 길이가 500단위(0.5m)입니다. 단위 변환 없이 미터 기준 스테이지로 가져옵니다. 어떻게 되며, 어디서 처리해야 합니까?

- **A.** USD notices the millimeters and converts the finger on its own / USD가 밀리미터임을 알아채고 손가락을 스스로 변환한다
  - [오답 · 함정: 자동 변환] 레퍼런스를 통해 가져와도 단위는 자동으로 바뀌지 않습니다.
- **B.** It reads as 500 m, 1000× too big; record 0.001 at extraction / 500m로 읽혀 1000배. 추출 때 0.001 기록 ✅
  - [정답] 500을 500m로 읽어 1000배 크게 보입니다. 1단계 추출에서 원본 단위(metersPerUnit = 0.001)를 기록하고 2단계에서 맞춥니다.
- **C.** It reads as 0.5 m, because USD assumes CAD data is millimeters / USD는 CAD 데이터를 밀리미터로 가정하므로 0.5m로 읽힌다
  - [오답 · 함정: CAD = mm 가정] USD는 출처를 추측하지 않습니다. 단위는 metersPerUnit으로 기록해야 합니다.
- **D.** It reads as 5 m; fix it by scaling the camera in the viewer / 5m로 읽힌다. 뷰어의 카메라를 조정해 고친다
  - [오답 · 함정: 화면에서 해결] 카메라 조정은 데이터를 고치지 않습니다. 단위를 기록하고 변환해야 합니다.

<details><summary>종합 해설</summary>

정답: B. 단위 변환 없이 가져오면 mm 숫자가 m로 읽혀 1000배 커지므로, 추출 단계에서 원본 단위를 기록합니다.  
  
왜 그런가요?  
밀리미터로 만든 CAD 모델은 500(= 0.5 m)처럼 숫자가 큽니다. 이것을 단위 변환 없이 미터 단위 스테이지에 가져오면 500을 500 m로 읽어 로봇이 1000배 크게 보입니다. 그래서 1단계 추출에서 원본 단위(metersPerUnit = 0.001)를 정확히 기록하고, 2단계에서 맞춥니다.  
  
기억 팁: mm 숫자를 m로 읽으면 1000배.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 5단계 '단위를 빠뜨리면 생기는 일'

</details>

### 53. QM-09-053 · D4 4.6 · Intermediate · 분석 · doc-verified

5,000 warehouse shelves all reference the same asset, but memory use is still huge and the scene graph is enormous. What was most likely forgotten?

> 창고 선반 5,000개가 모두 같은 에셋을 레퍼런스하지만 메모리 사용량이 여전히 크고 씬 그래프가 거대합니다. 무엇을 빠뜨렸을 가능성이 가장 큽니까?

- **A.** Adding each shelf as a sublayer of the warehouse layer / 선반마다 창고 레이어의 서브레이어로 넣는 것
  - [오답 · 함정: 서브레이어 = 공유] 서브레이어는 같은 경로에 겹칠 뿐, 구조를 공유하지 않습니다.
- **B.** Converting each shelf into a separate copy of the asset file / 선반마다 에셋 파일의 별도 사본으로 바꾸는 것
  - [오답 · 함정: 사본 = 절약] 사본을 늘리면 오히려 공유가 사라집니다. 메모리 사용량이 더 늘어납니다.
- **C.** Marking the referencing prims instanceable = true / instanceable = true 지정 ✅
  - [정답] 레퍼런스만 쓰고 instanceable을 지정하지 않으면 구조가 공유되지 않습니다. 레퍼런스가 자동 공유는 아닙니다.
- **D.** Saving the shelf asset as .usda so that it is shared / 선반 에셋을 .usda로 저장해 공유되게 하는 것
  - [오답 · 함정: 포맷 = 공유] 포맷은 인스턴싱과 관계없습니다. 공유하려면 instanceable을 지정해야 합니다.

<details><summary>종합 해설</summary>

정답: C. 레퍼런스만으로는 공유되지 않으며, instanceable을 지정해야 프로토타입을 공유합니다.  
  
왜 그런가요?  
같은 에셋을 레퍼런스하는 프림에 instanceable = true를 지정하면 컴포지션이 동일한 프림들은 하나의 프로토타입을 공유합니다. 레퍼런스만 쓰고 instanceable을 지정하지 않으면 구조가 공유되지 않습니다. '레퍼런스 = 자동 공유'가 아닙니다.  
  
기억 팁: 레퍼런스 + instanceable = 공유.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 5단계 '레퍼런스 ≠ 자동 공유'

</details>

### 54. QM-09-054 · D4 4.7 · Intermediate · 이해 · doc-verified

In an OpenUSD adoption case, which element defines in advance what result will count as success?

> OpenUSD 도입 사례에서 어떤 결과가 나오면 성공으로 볼지를 미리 정하는 요소는 무엇입니까?

- **A.** The demo render image / 데모 렌더 이미지
  - [오답 · 함정: 이미지 = 증거] 멋진 렌더 이미지는 사례의 증거가 아닙니다. 결과를 측정한 값이 필요합니다.
- **B.** The tool license cost / 툴 라이선스 비용
  - [오답 · 함정: 비용 = 성공 기준] 비용은 들어갈 자원입니다. 성공 판단 기준이 아닙니다.
- **C.** Acceptance evidence / 수용 증거 ✅
  - [정답] 수용 증거는 어떤 결과가 나오면 성공으로 판단하는가를 미리 정합니다. 기준을 먼저 정해야 결과를 정직하게 판단할 수 있습니다.
- **D.** The staff headcount / 직원 수
  - [오답 · 함정: 인원 = 성공] 인원은 결과 지표가 아닙니다. 성공 기준은 핸드오프 시간 같은 결과로 정합니다.

<details><summary>종합 해설</summary>

정답: C. 성공 판단 기준은 수용 증거로 미리 정합니다.  
  
왜 그런가요?  
도입 사례에는 현재 문제와 기준값, 제안 변경, 기대 결과, 비용, 수용 증거, 대안이 있습니다. 수용 증거는 어떤 결과가 나오면 성공으로 판단하는가입니다.  
  
기억 팁: 성공 기준 = 수용 증거.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 3단계 '비용, 수용 증거, 대안'

</details>

### 55. QM-09-055 · D4 4.8 · Beginner · 이해 · doc-verified

What is the main goal of the Alliance for OpenUSD (AOUSD)?

> AOUSD(Alliance for OpenUSD)의 주된 목표는 무엇입니까?

- **A.** Selling a proprietary USD viewer to its member companies / 회원사에 독점 USD 뷰어를 판매하는 것
  - [오답 · 함정: 단체 = 판매사] AOUSD는 표준화 단체입니다. 제품을 파는 곳이 아닙니다.
- **B.** Documenting and standardizing the OpenUSD specification / OpenUSD 사양을 문서화하고 표준화하는 것 ✅
  - [정답] AOUSD는 OpenUSD의 사양을 문서화하고 표준화하여 여러 산업과 툴 간 상호운용성을 높이는 것이 목표입니다.
- **C.** Certifying each member product version as fully compatible / 회원사 제품 버전마다 완전 호환을 인증하는 것
  - [오답 · 함정: 표준화 = 제품 인증] 회원이라도 특정 제품 버전의 기능 지원은 따로 확인해야 합니다.
- **D.** Replacing USD with a new file format owned by its members / USD를 회원사가 소유한 새 파일 포맷으로 바꾸는 것
  - [오답 · 함정: 대체 포맷] AOUSD는 OpenUSD 자체를 표준화합니다. 새 포맷으로 바꾸려는 단체가 아닙니다.

<details><summary>종합 해설</summary>

정답: B. AOUSD는 OpenUSD 사양을 문서화하고 표준화해 상호운용성을 높이는 단체입니다.  
  
왜 그런가요?  
AOUSD(Alliance for OpenUSD)는 2023년 Pixar, Adobe, Apple, Autodesk, NVIDIA가 설립한 단체로, 리눅스 재단 계열의 Joint Development Foundation 산하에 있습니다. OpenUSD의 사양(specification)을 문서화하고 표준화하여 여러 산업과 툴 간 상호운용성을 높이는 것이 목표입니다.  
  
기억 팁: AOUSD = 사양 표준화.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 2단계 'AOUSD'

</details>

## 실전 모의고사 10회 (55문항 · 60분)

영역 {'D1': 15, 'D2': 14, 'D3': 13, 'D4': 13} · 난이도 {'Beginner': 17, 'Intermediate': 27, 'Advanced': 11} · 정답 글자 {'A': 14, 'B': 14, 'C': 14, 'D': 13}

### 1. QM-10-001 · D1 1.1 · Beginner · 이해 · doc-verified

A layout layer says a robot's height is 0.4, and a safety layer says it is 0.3. In OpenUSD terms, what are these two authored values?

> 레이아웃 레이어는 로봇 높이를 0.4로, 안전 레이어는 0.3으로 적었습니다. OpenUSD 용어로 이 두 작성 값은 무엇입니까?

- **A.** Two composition arcs that link the layers together / 레이어를 연결하는 컴포지션 아크 두 개
  - [오답 · 함정: 값 = 아크] 아크는 레이어나 프림을 연결하는 방법입니다. 작성된 값 자체는 오피니언입니다.
- **B.** Two reviewer comments attached to the files / 파일에 붙은 리뷰어 코멘트 두 개
  - [오답 · 함정: 오피니언 = 사람의 코멘트] 오피니언은 사람의 코멘트가 아니라 레이어에 작성된 데이터 값입니다.
- **C.** Two final values that the stage keeps side by side / 스테이지가 나란히 보관하는 최종 값 두 개
  - [오답 · 함정: 둘 다 결과] 최종 값은 강도 규칙으로 고른 하나뿐입니다. 두 값은 그 재료입니다.
- **D.** Two opinions on the same attribute / 같은 어트리뷰트에 대한 두 오피니언 ✅
  - [정답] 레이어에 적힌 값 하나하나를 오피니언이라고 부릅니다. 여러 레이어가 같은 값에 대해 서로 다른 오피니언을 낼 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 레이어에 작성된 값 하나하나가 오피니언이며, 스테이지는 이를 강도 규칙으로 합칩니다.  
  
왜 그런가요?  
레이어에는 '이 물체의 크기는 0.4다' 같은 내용이 적혀 있습니다. OpenUSD에서는 레이어에 적힌 이런 값 하나하나를 오피니언(Opinion)이라고 부릅니다. 여러 레이어가 같은 값에 대해 서로 다른 오피니언을 낼 수 있고, 스테이지가 규칙에 따라 합칩니다.  
  
기억 팁: 오피니언 = 레이어에 적힌 값.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1단계 '레이어: 내용을 적어 두는 문서'

</details>

### 2. QM-10-002 · D1 1.1 · Intermediate · 이해 · doc-verified

You open shot.usda, which links layout.usda and lighting.usda as sublayers. What is shot.usda called in this stage?

> layout.usda와 lighting.usda를 서브레이어로 연결한 shot.usda를 엽니다. 이 스테이지에서 shot.usda는 무엇이라고 부릅니까?

- **A.** The root layer / 루트 레이어 ✅
  - [정답] 처음 연 파일을 루트 레이어라고 합니다. 루트 레이어가 연결한 다른 레이어까지 합쳐져 하나의 스테이지가 됩니다.
- **B.** The session layer / 세션 레이어
  - [오답 · 함정: 연 파일 = 세션] 세션 레이어는 스테이지를 열면 함께 생기는 임시 레이어입니다. 처음 연 파일이 아닙니다.
- **C.** The weakest sublayer / 가장 약한 서브레이어
  - [오답 · 함정: 포함하는 쪽 = 약함] shot.usda는 서브레이어를 포함하는 쪽이며, 서브레이어보다 강합니다.
- **D.** A payload layer / 페이로드 레이어
  - [오답 · 함정: 열기 = 페이로드] 페이로드는 로드를 제어하는 아크입니다. 처음 연 파일의 이름이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 스테이지를 열 때 시작점이 된 파일이 루트 레이어입니다.  
  
왜 그런가요?  
파일 하나를 열면, 그 파일이 연결해 둔 다른 레이어까지 모두 합쳐져 하나의 스테이지가 됩니다. 이때 처음 연 파일을 루트 레이어(Root Layer)라고 합니다. 연결 방법에는 서브레이어와 레퍼런스 등이 있습니다.  
  
기억 팁: 처음 연 파일 = 루트.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면'

</details>

### 3. QM-10-003 · D1 1.1 · Advanced · 적용 · 심화 · code-verified

What does this code print?

> 다음 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/Lift").CreateAttribute("speed", Sdf.ValueTypeNames.Double)
attr.Set(1.0)
stage.SetEditTarget(Usd.EditTarget(stage.GetSessionLayer()))
attr.Set(9.0)
stage.SetEditTarget(Usd.EditTarget(stage.GetRootLayer()))
attr.Set(2.0)
print(attr.Get(), stage.GetRootLayer().GetAttributeAtPath("/Lift.speed").default)
```

- **A.** 2.0 2.0
  - [오답 · 함정: 마지막 수정이 이긴다] 작성 순서가 아니라 레이어 강도가 결과를 정합니다. 세션 레이어가 루트보다 강합니다.
- **B.** 9.0 2.0 ✅
  - [정답] 세션 레이어의 9.0이 루트 레이어보다 강해 최종 값은 9.0입니다. 루트 레이어에는 마지막으로 쓴 2.0이 그대로 들어 있습니다.
- **C.** 9.0 9.0
  - [오답 · 함정: 세션 값이 루트에 저장된다] 세션 레이어의 값은 세션 레이어에만 있습니다. 루트 레이어에는 2.0이 기록됩니다.
- **D.** 1.0 1.0
  - [오답 · 함정: 처음 값이 유지된다] 루트 레이어의 1.0은 나중에 2.0으로 바뀌었고, 최종 값은 세션 레이어가 정합니다.

<details><summary>종합 해설</summary>

정답: B. 세션 레이어는 루트 레이어보다 강하고, 그 값은 루트 레이어 파일에 들어가지 않습니다.  
  
왜 그런가요?  
세션 레이어(Session Layer)는 스테이지를 열면 함께 생기는 임시 레이어입니다. 루트 레이어보다 강해서 여기에 적은 값이 우선하고, 기본적으로 파일과 함께 저장되지 않습니다. 그래서 최종 값은 9.0이지만 루트 레이어에는 2.0이 남습니다.  
  
기억 팁: 세션 = 가장 강한 임시 메모.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### 4. QM-10-004 · D1 1.2 · Beginner · 기억 · doc-verified

A prim stores its actual data in properties. How many kinds of property are there, and what are they?

> 프림은 실제 데이터를 프로퍼티에 담습니다. 프로퍼티는 몇 종류이며 무엇입니까?

- **A.** Two: attributes and relationships / 두 종류: 어트리뷰트와 릴레이션십 ✅
  - [정답] 프로퍼티는 어트리뷰트(값을 담음)와 릴레이션십(다른 대상을 가리킴) 두 종류뿐입니다.
- **B.** Three: attributes, metadata, layers / 세 종류: 어트리뷰트, 메타데이터, 레이어
  - [오답 · 함정: 메타데이터·레이어도 프로퍼티] 메타데이터는 프로퍼티가 아니고, 레이어는 내용을 담는 문서입니다.
- **C.** One: attributes, which hold everything / 한 종류: 모든 것을 담는 어트리뷰트
  - [오답 · 함정: 모두 어트리뷰트] 다른 대상을 가리키는 것은 릴레이션십이라는 별도 프로퍼티입니다.
- **D.** Two: prims and stages working together / 두 종류: 함께 동작하는 프림과 스테이지
  - [오답 · 함정: 프림 = 프로퍼티] 프림은 프로퍼티를 담는 그릇이고, 스테이지는 합친 장면입니다.

<details><summary>종합 해설</summary>

정답: A. 프로퍼티는 어트리뷰트와 릴레이션십 두 종류뿐입니다.  
  
왜 그런가요?  
프림은 그릇이고, 실제 데이터는 프로퍼티에 담깁니다. 프로퍼티는 두 종류뿐입니다. 어트리뷰트는 크기, 질량, 위치처럼 값을 담고, 릴레이션십은 다른 대상을 가리킵니다.  
  
기억 팁: 값 = 어트리뷰트, 가리키기 = 릴레이션십.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값', 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### 5. QM-10-005 · D1 1.2 · Intermediate · 적용 · doc-verified

A material input must store the path to a texture file. Which attribute value type is intended for file paths?

> 재질 입력에 텍스처 파일 경로를 저장해야 합니다. 파일 경로용으로 만들어진 어트리뷰트 값 타입은 무엇입니까?

- **A.** float3
  - [오답 · 함정: 벡터 타입] float3는 세 개의 실수(예: 색, 위치)를 담습니다. 경로와 관계없습니다.
- **B.** token
  - [오답 · 함정: 짧은 이름 = 경로] token은 정해진 이름 값에 알맞습니다. 파일 경로 전용 타입은 asset입니다.
- **C.** double
  - [오답 · 함정: 숫자 타입] double은 실수 값을 담습니다. 경로를 담는 타입이 아닙니다.
- **D.** asset ✅
  - [정답] asset 타입은 파일 경로를 담는 타입입니다. 텍스처처럼 다른 파일을 가리킬 때 씁니다.

<details><summary>종합 해설</summary>

정답: D. 파일 경로는 asset 타입 어트리뷰트에 담습니다.  
  
왜 그런가요?  
어트리뷰트는 타입이 정해진 값을 담습니다. double, float3, color3f, token, string, asset(파일 경로) 같은 스칼라 타입과 point3f[] 같은 배열 타입이 있습니다.  
  
기억 팁: 파일 경로 = asset.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 1단계 '어트리뷰트: 타입이 정해진 값'

</details>

### 6. QM-10-006 · D1 1.3 · Intermediate · 적용 · doc-verified

A 2 GB point cache for a conveyor simulation will be loaded often and never edited by hand. Which format suits it?

> 컨베이어 시뮬레이션용 2GB 포인트 캐시는 자주 로드되고 손으로 편집하지 않습니다. 어떤 포맷이 알맞습니까?

- **A.** .usdz, since packages load data fastest / .usdz. 패키지가 데이터를 가장 빨리 읽기 때문
  - [오답 · 함정: 패키지 = 속도] USDZ는 전달용 묶음입니다. 큰 작업 데이터의 기본 형식이 아닙니다.
- **B.** .usda, so reviewers can read each point / .usda. 리뷰어가 점 하나하나를 읽을 수 있도록
  - [오답 · 함정: 텍스트가 항상 좋다] .usda는 대용량 메시에서 크고 느립니다. 큰 캐시에는 바이너리가 맞습니다.
- **C.** .usdc, the compact and fast Crate binary / .usdc. 작고 빠른 Crate 바이너리 ✅
  - [정답] .usdc는 용량이 작고 로딩이 빨라 대용량 지오메트리나 캐시에 적합합니다.
- **D.** Any format, since speed is identical / 속도가 같으므로 어떤 포맷이든
  - [오답 · 함정: 포맷 무관] 텍스트와 바이너리는 크기와 로딩 속도가 다릅니다. 큰 캐시에서는 그 차이가 큽니다.

<details><summary>종합 해설</summary>

정답: C. 대용량 지오메트리나 캐시는 .usdc가 알맞습니다.  
  
왜 그런가요?  
.usdc는 'Crate'라 불리는 바이너리 포맷입니다. 용량이 작고 로딩이 빨라 대용량 지오메트리나 캐시에 적합합니다. 사람이 직접 읽기는 어렵습니다.  
  
기억 팁: 큰 데이터 = .usdc.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 2단계 '.usdc: 빠르고 작은 바이너리'

</details>

### 7. QM-10-007 · D1 1.3 · Beginner · 이해 · doc-verified

In a layered team pipeline, at which point should a .usdz package be produced?

> 레이어로 협업하는 팀 파이프라인에서 .usdz 패키지는 어느 시점에 만들어야 합니까?

- **A.** At the start, as the file every team edits / 처음에, 모든 팀이 편집할 파일로
  - [오답 · 함정: USDZ = 작업 파일] USDZ는 안을 직접 고쳐 쓰는 형식이 아닙니다. 편집에는 레이어를 씁니다.
- **B.** At the end, to send to reviewers or customers / 마지막에, 리뷰어나 고객에게 보낼 때 ✅
  - [정답] 팀 편집에는 .usd/.usdc/.usda 레이어를 쓰고, USDZ는 리뷰어나 고객에게 보내는 마지막 단계에 씁니다.
- **C.** Whenever speed matters, as the fastest format / 속도가 중요할 때마다, 가장 빠른 형식으로
  - [오답 · 함정: USDZ = 최고 효율] USDZ는 가장 효율적인 형식이라서 쓰는 것이 아닙니다. 전달용입니다.
- **D.** Never, because USDZ cannot hold any textures / 만들지 않는다. USDZ에는 텍스처를 담을 수 없다
  - [오답 · 함정: 텍스처 불가] USDZ는 레이어와 텍스처 같은 의존 파일을 함께 묶습니다.

<details><summary>종합 해설</summary>

정답: B. USDZ는 파이프라인 마지막의 전달 단계에서 만듭니다.  
  
왜 그런가요?  
여러 팀이 레이어로 나눠 편집하는 파이프라인에는 .usd/.usdc(또는 .usda) 레이어를 받아야 합니다. USDZ는 리뷰어나 고객에게 보내는 마지막 단계에 씁니다. '가장 효율적인 형식'이라서 쓰는 것이 아닙니다.  
  
기억 팁: 작업은 레이어, 배송은 USDZ.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 5단계 '파이프라인에서는 레이어, 마지막에 USDZ'

</details>

### 8. QM-10-008 · D1 1.4 · Intermediate · 적용 · doc-verified

A gripper link needs mass, a collider and a physics scene described in USD. Which schema domain covers these?

> 그리퍼 링크의 질량, 충돌체, 물리 씬을 USD로 기술해야 합니다. 이것을 다루는 스키마 도메인은 무엇입니까?

- **A.** UsdSkel (skinning) / UsdSkel(스키닝)
  - [오답 · 함정: 관절 = 스켈레톤] UsdSkel은 스켈레톤과 스키닝입니다. 질량과 충돌체는 다루지 않습니다.
- **B.** UsdGeom (geometry) / UsdGeom(형상)
  - [오답 · 함정: 형상 = 물리] UsdGeom은 메시, 변환, 기본 도형, 카메라를 다룹니다. 질량과 충돌은 UsdPhysics입니다.
- **C.** UsdShade (materials) / UsdShade(재질)
  - [오답 · 함정: 물리 재질 = 셰이딩] UsdShade는 재질, 셰이더, 재질 바인딩을 다룹니다. 물리 속성 도메인이 아닙니다.
- **D.** UsdPhysics ✅
  - [정답] UsdPhysics는 리지드 바디, 충돌체, 질량, 조인트, 물리 씬을 다룹니다. 실제 시뮬레이션은 런타임이 합니다.

<details><summary>종합 해설</summary>

정답: D. 질량, 충돌체, 조인트, 물리 씬은 UsdPhysics가 기술합니다.  
  
왜 그런가요?  
UsdPhysics는 리지드 바디, 충돌체, 질량, 조인트, 물리 씬을 다룹니다. USD 파일은 이 데이터를 기술할 뿐이고, 시뮬레이션은 Isaac Sim 같은 런타임이 수행합니다.  
  
기억 팁: 물리 데이터 = UsdPhysics.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### 9. QM-10-009 · D1 1.4 · Advanced · 분석 · doc-verified

Tool B opens your robot file and shows every mesh correctly, but the links ignore their physics settings. A teammate concludes the file is broken. What is the better conclusion?

> 툴 B가 로봇 파일을 열어 모든 메시를 제대로 보여 주지만, 링크가 물리 설정을 무시합니다. 동료는 파일이 망가졌다고 결론 내립니다. 더 나은 결론은 무엇입니까?

- **A.** The file is broken, because opened files must behave the same / 열리는 파일은 같게 동작해야 하므로 파일이 망가졌다
  - [오답 · 함정: 열린다 = 같은 동작] 파일이 열린다고 동작이 같은 것은 아닙니다. 툴의 지원 범위를 먼저 확인합니다.
- **B.** The file may be fine; Tool B may lack the schema or runtime / 파일은 정상일 수 있다. 툴 B의 지원 부족일 수 있다 ✅
  - [정답] 같은 결과를 얻으려면 스키마를 이해하고 실행할 런타임이 있어야 합니다. 형상은 보이지만 물리 속성은 무시될 수 있습니다.
- **C.** The physics must be moved into metadata so Tool B reads it / 툴 B가 읽도록 물리 값을 메타데이터로 옮겨야 한다
  - [오답 · 함정: 메타데이터면 읽힌다] 옮겨도 툴 B가 그 의미를 이해하고 실행하지 못하면 결과는 같습니다.
- **D.** The meshes should be saved as .usdz so physics is preserved / 물리가 보존되도록 메시를 .usdz로 저장해야 한다
  - [오답 · 함정: 패키지 = 동작 보존] 패키지 형식은 툴의 물리 실행 능력과 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 파일이 열려도 동작이 같지는 않으며, 툴이 스키마를 이해하고 실행할 런타임을 갖췄는지 확인합니다.  
  
왜 그런가요?  
다른 애플리케이션에서 같은 결과를 얻으려면 (1) 해당 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다. '파일이 열린다 = 동작이 동일하다'가 아닙니다. 형상은 보이지만 물리 속성은 무시될 수도 있습니다.  
  
기억 팁: 보인다 ≠ 동작한다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### 10. QM-10-010 · D1 1.5 · Beginner · 기억 · doc-verified

In the USDA line def Camera "Cam" { }, what role does the word Camera play?

> USDA의 def Camera "Cam" { }에서 Camera라는 단어는 어떤 역할을 합니까?

- **A.** It is a comment that tools are free to ignore / 툴이 무시해도 되는 주석이다
  - [오답 · 함정: 타입 = 주석] 타입 이름은 프림의 의미와 프로퍼티, 폴백 값을 정합니다.
- **B.** It is an API schema added on top of the prim / 프림 위에 추가된 API 스키마다
  - [오답 · 함정: def 뒤 = API] API 스키마는 apiSchemas 메타데이터로 적용합니다. def 뒤의 이름은 타입입니다.
- **C.** It is the prim's name used in its path / 경로에 쓰이는 프림 이름이다
  - [오답 · 함정: 타입 = 이름] 경로에 쓰이는 이름은 "Cam"입니다. Camera는 타입입니다.
- **D.** It is the prim's typed schema, its type name / 프림의 타입 스키마(타입 이름) ✅
  - [정답] 타입 스키마는 프림이 무엇인지 정의하며, def Mesh, def Xform, def Camera처럼 프림의 타입 이름이 됩니다.

<details><summary>종합 해설</summary>

정답: D. def 뒤의 단어는 프림의 타입 스키마(타입 이름)입니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정의합니다. def Mesh, def Xform, def Camera처럼 프림의 타입 이름이 됩니다. 프림은 하나의 타입만 가집니다.  
  
기억 팁: def 타입 "이름".  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지'

</details>

### 11. QM-10-011 · D1 1.5 · Intermediate · 적용 · doc-verified

A Cube prim named /Crate has only UsdPhysics.RigidBodyAPI applied. What do HasAPI(RigidBodyAPI), HasAPI(CollisionAPI) and GetTypeName() return, in that order?

> /Crate라는 Cube 프림에 UsdPhysics.RigidBodyAPI만 적용했습니다. HasAPI(RigidBodyAPI), HasAPI(CollisionAPI), GetTypeName()은 순서대로 무엇을 돌려줍니까?

- **A.** True False RigidBody
  - [오답 · 함정: API가 타입을 바꾼다] API 스키마를 적용해도 타입 이름은 바뀌지 않습니다.
- **B.** True True Cube
  - [오답 · 함정: 강체면 충돌체도 자동] API 스키마는 각각 따로 적용합니다. 충돌체 API는 적용하지 않았습니다.
- **C.** True False Cube ✅
  - [정답] RigidBodyAPI만 적용했으므로 HasAPI는 RigidBodyAPI에 True, CollisionAPI에 False입니다. 타입 이름은 Cube 그대로입니다.
- **D.** False False Cube
  - [오답 · 함정: Apply는 기록되지 않는다] Apply()는 apiSchemas에 이름을 기록하므로 HasAPI가 True를 돌려줍니다.

<details><summary>종합 해설</summary>

정답: C. API 스키마는 하나씩 적용되며, 적용해도 타입 이름은 바뀌지 않습니다.  
  
왜 그런가요?  
API 스키마는 프림의 타입을 바꾸지 않고 기능을 추가합니다. PhysicsRigidBodyAPI, PhysicsCollisionAPI는 각각 따로 적용하는 단일 적용 API입니다. API 스키마를 적용해도 타입 이름은 바뀌지 않습니다.  
  
기억 팁: API는 하나씩, 타입은 그대로.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가', 6단계 '코드로 확인하기'

</details>

### 12. QM-10-012 · D1 1.6 · Intermediate · 분석 · doc-verified

The weaker anim.usda authors time samples for a lift's height. The stronger fix.usda authors only a default height of 1.2. What value does a query at time 30 return?

> 더 약한 anim.usda는 리프트 height의 타임 샘플을 작성했습니다. 더 강한 fix.usda는 기본값 1.2만 작성했습니다. 시간 30으로 질의하면 어떤 값이 나옵니까?

- **A.** A blend of 1.2 and the sample at time 30 / 1.2와 시간 30 샘플의 혼합값
  - [오답 · 함정: 값을 섞는다] 컴포지션은 값을 섞지 않습니다. 가장 강한 오피니언 하나를 씁니다.
- **B.** The weaker layer's time sample at time 30 / 약한 레이어의 시간 30 샘플 값
  - [오답 · 함정: 샘플이 기본값보다 우선] 샘플이 있어도 더 강한 레이어의 오피니언이 이깁니다.
- **C.** 1.2; the stronger default hides weaker samples / 1.2. 강한 기본값이 샘플을 가림 ✅
  - [정답] 더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다.
- **D.** None, because the default and samples conflict / 기본값과 샘플이 충돌하므로 None
  - [오답 · 함정: 충돌 = 값 없음] 충돌은 강도 규칙으로 해결됩니다. 값이 사라지지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려집니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면, 약한 레이어의 타임 샘플은 가려집니다. 강한 쪽에 타임 샘플이 있으면 그 샘플만 쓰고 약한 쪽 샘플과 섞지 않습니다.  
  
기억 팁: 강한 쪽이 무엇이든 강한 쪽.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### 13. QM-10-013 · D1 1.6 · Advanced · 적용 · doc-verified

A conveyor belt's speed has time samples {10: 1.0, 20: 3.0} and no default. What values do queries at time 0 and at time 15 return?

> 컨베이어 벨트 speed에 타임 샘플 {10: 1.0, 20: 3.0}이 있고 기본값은 없습니다. 시간 0과 시간 15로 질의하면 어떤 값이 나옵니까?

- **A.** 1.0 1.0
  - [오답 · 함정: 실수도 계단식] double은 기본적으로 선형 보간되므로 시간 15는 중간값 2.0입니다.
- **B.** None 2.0
  - [오답 · 함정: 첫 샘플 전은 값 없음] 첫 샘플 이전에도 값이 있습니다. 경계 값이 유지됩니다.
- **C.** 0.0 2.0
  - [오답 · 함정: 샘플 전은 0] 샘플 이전 값이 0이 되지 않습니다. 첫 샘플 값이 쓰입니다.
- **D.** 1.0 2.0 ✅
  - [정답] 첫 샘플(시간 10) 이전인 시간 0에서는 경계 값 1.0이 유지되고, 시간 15는 1.0과 3.0 사이를 선형 보간한 2.0입니다.

<details><summary>종합 해설</summary>

정답: D. 첫 샘플 이전과 마지막 샘플 이후에는 경계 값이 유지되고, 그 사이는 선형 보간됩니다.  
  
왜 그런가요?  
샘플 사이의 값은 보간됩니다. double/float 계열은 기본적으로 선형 보간되고, 보간할 수 없는 타입은 이전 값을 유지합니다. 첫 샘플 이전과 마지막 샘플 이후에는 경계 값이 유지됩니다.  
  
기억 팁: 앞뒤 바깥은 경계 값, 사이는 보간.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### 14. QM-10-014 · D1 1.7 · Beginner · 기억 · doc-verified

What does the layer metadata field defaultPrim specify?

> 레이어 메타데이터 defaultPrim은 무엇을 지정합니까?

- **A.** The prim that every other prim in the layer inherits from / 레이어의 다른 모든 프림이 인헤릿하는 프림
  - [오답 · 함정: 기본 = 상위 클래스] defaultPrim은 인헤릿과 관계없습니다.
- **B.** The prim that the viewer selects first when the file opens / 파일을 열 때 뷰어가 처음 선택하는 프림
  - [오답 · 함정: 뷰어 설정] defaultPrim은 화면 선택이 아니라 레퍼런스 대상입니다.
- **C.** The prim brought in when the layer is referenced without a path / 경로 없는 레퍼런스의 기본 대상 프림 ✅
  - [정답] defaultPrim은 레퍼런스 시 기본 대상 프림입니다. 프림 경로를 생략한 레퍼런스가 이 프림을 가져옵니다.
- **D.** The prim whose values are used when a property is missing / 프로퍼티가 없을 때 값을 대신 쓰는 프림
  - [오답 · 함정: 기본 = 폴백] 값이 없을 때의 폴백은 스키마가 정합니다. defaultPrim과 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. defaultPrim은 레퍼런스 시 기본으로 가져올 프림입니다.  
  
왜 그런가요?  
레이어 메타데이터에는 defaultPrim(레퍼런스 시 기본 대상 프림), upAxis, metersPerUnit, timeCodesPerSecond, startTimeCode/endTimeCode 등이 있습니다.  
  
기억 팁: 경로 없는 레퍼런스 = defaultPrim.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터'

</details>

### 15. QM-10-015 · D1 1.7 · Intermediate · 이해 · doc-verified

A pipeline script must touch only prim-level metadata, never layer-level metadata. Which group lists prim metadata only?

> 파이프라인 스크립트가 레이어 수준이 아닌 프림 수준 메타데이터만 다뤄야 합니다. 프림 메타데이터만 나열한 묶음은 무엇입니까?

- **A.** kind, active, instanceable ✅
  - [정답] kind, active, instanceable은 프림 메타데이터입니다. upAxis, metersPerUnit, defaultPrim 등은 레이어 메타데이터입니다.
- **B.** upAxis, metersPerUnit, kind
  - [오답 · 함정: 섞인 목록] upAxis와 metersPerUnit은 레이어 메타데이터입니다. kind만 프림 메타데이터입니다.
- **C.** defaultPrim, timeCodesPerSecond
  - [오답 · 함정: 레이어 필드 혼동] 두 필드 모두 레이어 메타데이터입니다. 프림 하나가 아니라 레이어 전체에 적용됩니다.
- **D.** startTimeCode, endTimeCode, active
  - [오답 · 함정: 재생 범위 = 프림 정보] startTimeCode와 endTimeCode는 레이어 메타데이터입니다.

<details><summary>종합 해설</summary>

정답: A. kind, active, instanceable 같은 필드는 프림 메타데이터입니다.  
  
왜 그런가요?  
레이어 메타데이터에는 defaultPrim, upAxis, metersPerUnit, timeCodesPerSecond, startTimeCode/endTimeCode 등이 있습니다. 프림 메타데이터에는 kind, active, instanceable, apiSchemas, 배리언트 선택, assetInfo, customData, documentation 등이 있습니다.  
  
기억 팁: 레이어 설정 vs 프림 설정.  
  
다시 볼 곳: 레슨 「메타데이터」 1단계 '레이어 메타데이터', 2단계 '프림과 프로퍼티 메타데이터'

</details>

### 16. QM-10-016 · D2 2.1 · Beginner · 기억 · doc-verified

Which composition arc works like a reference but lets you choose whether to load its contents?

> 레퍼런스처럼 동작하지만 그 내용을 로드할지 고를 수 있는 컴포지션 아크는 무엇입니까?

- **A.** Inherits / 인헤릿
  - [오답 · 함정: 전파 = 로드] 인헤릿은 클래스 프림의 오피니언을 전파합니다. 로드 제어와 관계없습니다.
- **B.** Sublayer / 서브레이어
  - [오답 · 함정: 겹치기 = 로드 제어] 서브레이어는 레이어를 통째로 겹쳐 쌓습니다. 로드 여부를 고르는 기능이 없습니다.
- **C.** Payload / 페이로드 ✅
  - [정답] 페이로드는 레퍼런스와 비슷하지만 로드/언로드를 제어할 수 있어 무거운 지오메트리를 필요할 때만 불러옵니다.
- **D.** Specializes / 스페셜라이즈
  - [오답 · 함정: 약한 기본값 = 로드] 스페셜라이즈는 덮어쓸 수 있는 기본값을 줄 뿐입니다.

<details><summary>종합 해설</summary>

정답: C. 로드 제어가 가능한 레퍼런스가 페이로드입니다.  
  
왜 그런가요?  
레퍼런스(Reference)는 다른 파일의 프림을 지정한 위치로 가져옵니다. 페이로드(Payload)는 레퍼런스와 비슷하지만 '로드/언로드'를 제어할 수 있어, 무거운 지오메트리를 필요할 때만 불러오는 데 씁니다.  
  
기억 팁: 로드 스위치 달린 레퍼런스 = 페이로드.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 3단계 '레퍼런스와 페이로드: 가져오기'

</details>

### 17. QM-10-017 · D2 2.1 · Intermediate · 적용 · doc-verified

robot.usda contains two root prims, Robot and Stand, and its defaultPrim is Robot. You want to bring in Stand at /Cell/Stand_01. What should the reference be?

> robot.usda에는 루트 프림 Robot과 Stand가 있고 defaultPrim은 Robot입니다. Stand를 /Cell/Stand_01에 가져오고 싶습니다. 레퍼런스를 어떻게 적어야 합니까?

- **A.** prepend references = </Stand>
  - [오답 · 함정: 파일 없이 경로만] 파일 경로 없이 </Stand>만 쓰면 같은 파일 안의 프림을 찾습니다.
- **B.** prepend references = @./robot.usda@
  - [오답 · 함정: 경로 없이도 원하는 프림] 프림 경로를 생략하면 defaultPrim인 Robot을 가져옵니다.
- **C.** references = @./robot.usda@</Stand> ✅
  - [정답] 프림 경로를 붙이면 그 프림을 가져옵니다. 붙이지 않으면 defaultPrim인 Robot이 들어옵니다.
- **D.** subLayers = [@./robot.usda@]
  - [오답 · 함정: 서브레이어로 가져오기] 서브레이어는 레이어를 통째로 겹칠 뿐, 프림을 원하는 위치에 놓지 않습니다.

<details><summary>종합 해설</summary>

정답: C. defaultPrim이 아닌 프림을 가져오려면 레퍼런스에 프림 경로를 붙입니다.  
  
왜 그런가요?  
텍스트 파일(.usda)에서는 prepend references = @./robot.usda@ 처럼 적습니다. @...@ 사이가 파일 경로이고, 뒤에 </Robot> 같은 프림 경로를 붙이지 않으면 그 파일의 defaultPrim을 가져옵니다. 같은 파일 안의 프림은 파일 경로 없이 </Library/Bolt>만 씁니다.  
  
기억 팁: 원하는 프림 = @파일@</경로>.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### 18. QM-10-018 · D2 2.2 · Beginner · 이해 · doc-verified

The robot asset sets sss:maxSpeed = 1.5 and the cell's safety layer sets 0.25 for the same attribute. What does 'strength ordering' decide here?

> 로봇 에셋은 sss:maxSpeed = 1.5를, 셀의 안전 레이어는 같은 어트리뷰트에 0.25를 지정합니다. 여기서 '강도 순서'는 무엇을 정합니까?

- **A.** Which of the two opinions wins / 두 오피니언 중 어느 쪽이 이기는지 ✅
  - [정답] 두 오피니언이 같은 어트리뷰트를 가리키면 결과는 하나여야 합니다. 어느 쪽이 이길지를 정하는 규칙이 강도 순서입니다.
- **B.** How the two values are averaged into one result / 두 값을 어떻게 평균해 하나로 만드는지
  - [오답 · 함정: 강도 = 평균 방식] 컴포지션은 평균을 내지 않습니다. 하나가 이깁니다.
- **C.** Which file is loaded first from disk at startup / 시작할 때 디스크에서 어느 파일을 먼저 읽는지
  - [오답 · 함정: 강도 = 로딩 순서] 강도는 파일을 읽는 순서가 아니라 승자를 정하는 규칙입니다.
- **D.** Which team is allowed to edit the robot asset file / 어느 팀이 로봇 에셋 파일을 편집할 수 있는지
  - [오답 · 함정: 강도 = 권한] 강도 순서는 편집 권한과 관계없습니다. 소유권은 팀이 합의합니다.

<details><summary>종합 해설</summary>

정답: A. 강도 순서는 같은 프로퍼티에 대한 여러 오피니언 중 어느 쪽이 이길지 정하는 규칙입니다.  
  
왜 그런가요?  
로봇 에셋 파일에는 최대 속도 sss:maxSpeed = 1.5가 적혀 있고, 셀의 안전 담당은 같은 값을 0.25로 낮추고 싶습니다. 두 오피니언이 같은 어트리뷰트를 가리키므로 결과는 하나여야 합니다. 이때 어느 쪽이 이길지를 정하는 규칙이 강도 순서(Strength Ordering)입니다.  
  
기억 팁: 강도 순서 = 승자 결정 규칙.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 1단계 '왜 강도 규칙이 필요한가'

</details>

### 19. QM-10-019 · D2 2.2 · Intermediate · 적용 · doc-verified

A robot prim inherits a class prim that sets safetyColor to orange. The robot's selected variant 'demo' sets safetyColor to green. No local opinion exists. What is the result?

> 로봇 프림이 safetyColor를 orange로 지정한 클래스 프림을 인헤릿합니다. 로봇의 선택된 배리언트 'demo'는 safetyColor를 green으로 지정합니다. 로컬 오피니언은 없습니다. 결과는 무엇입니까?

- **A.** green, because a selected variant always wins / green. 선택된 배리언트가 항상 이긴다
  - [오답 · 함정: 선택 = 최강] 배리언트는 로컬과 인헤릿보다 약합니다. 선택되었다고 가장 강해지지 않습니다.
- **B.** orange, because inherits (I) beats variants (V) / orange. 인헤릿(I)이 V보다 강하다 ✅
  - [정답] LIVRPS에서 I(인헤릿)는 V(배리언트)보다 앞에 있어 더 강합니다.
- **C.** green, because the variant is closer to the prim / green. 배리언트가 프림에 더 가깝다
  - [오답 · 함정: 가까울수록 강함] 거리가 아니라 아크 종류가 강도를 정합니다. LIVRPS 순서를 따릅니다.
- **D.** Both colors, shown as a striped pattern / 두 색을 줄무늬로 함께 보여 준다
  - [오답 · 함정: 값을 섞는다] 컴포지션은 하나를 고를 뿐 섞지 않습니다. 줄무늬 같은 혼합 결과는 없습니다.

<details><summary>종합 해설</summary>

정답: B. LIVRPS에서 인헤릿(I)은 배리언트(V)보다 강합니다.  
  
왜 그런가요?  
아크끼리는 L 로컬, I 인헤릿, V 배리언트 세트, R 레퍼런스, P 페이로드, S 스페셜라이즈 순으로 강합니다. 인헤릿은 공통 클래스에서 물려받은 값('회사 표준')이라 선택된 배리언트보다 강합니다.  
  
기억 팁: 회사 표준(I) > 고른 옵션(V).  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### 20. QM-10-020 · D2 2.2 · Advanced · 분석 · doc-verified

Inside asset.usda, the robot's local maxSpeed is 1.5. A shot references asset.usda on /Cell/Robot_01 and, on that same prim, selects a shot-level variant that sets maxSpeed = 0.3. No other opinions exist. What is the result?

> asset.usda 안에서 로봇의 로컬 maxSpeed는 1.5입니다. 샷은 /Cell/Robot_01에 asset.usda를 레퍼런스하고, 같은 프림에서 maxSpeed = 0.3을 지정하는 샷 수준 배리언트를 선택합니다. 다른 오피니언은 없습니다. 결과는 무엇입니까?

- **A.** 1.5, because the asset's value is local inside the asset / 1.5. 에셋 안에서는 로컬 값이기 때문
  - [오답 · 함정: 안쪽 로컬 = 바깥 로컬] 에셋 안의 로컬은 바깥 스테이지에서 R 한 칸일 뿐입니다.
- **B.** 0.3, because from outside the whole asset counts as R / 0.3. 바깥에서 보면 에셋 전체가 R 한 칸이다 ✅
  - [정답] 에셋 안의 로컬 값도 바깥에서는 레퍼런스(R) 한 칸으로 취급됩니다. 샷의 배리언트(V)가 R보다 강해 0.3이 이깁니다.
- **C.** 0.9, the average of the asset and variant opinions / 0.9. 에셋과 배리언트 오피니언의 평균
  - [오답 · 함정: 값을 섞는다] 컴포지션은 평균을 내지 않습니다. 가장 강한 하나를 고릅니다.
- **D.** 1.5, because references are applied after variants / 1.5. 레퍼런스가 배리언트 뒤에 적용되기 때문
  - [오답 · 함정: 나중 적용 = 승리] 적용 순서가 아니라 LIVRPS 강도가 승자를 정합니다.

<details><summary>종합 해설</summary>

정답: B. 에셋 안의 승자는 바깥에서 R 한 칸이 되므로, 바깥의 V가 이깁니다.  
  
왜 그런가요?  
레퍼런스로 가져온 에셋 안에도 자기만의 레이어 스택과 아크가 있습니다. 이때는 안쪽부터 판단합니다. 에셋 안에서 먼저 승자를 정하고, 바깥에서 보면 그 에셋 전체가 'R' 한 칸이 됩니다. 그래서 바깥 프림의 배리언트(V)가 이깁니다.  
  
기억 팁: 안쪽 결과는 밖에서 R 한 칸.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### 21. QM-10-021 · D2 2.3 · Beginner · 적용 · doc-verified

Requirement: high-resolution lidar point data for each robot should be loaded only when someone needs it. Which arc fits?

> 요구사항: 각 로봇의 고해상도 라이다 포인트 데이터를 누군가 필요할 때만 로드해야 합니다. 어떤 아크가 맞습니까?

- **A.** Sublayer / 서브레이어
  - [오답 · 함정: 레이어 = 선택적 로드] 서브레이어는 항상 함께 합성됩니다. 필요할 때만 로드하는 기능이 없습니다.
- **B.** Inherits / 인헤릿
  - [오답 · 함정: 전파 = 로드] 인헤릿은 클래스 오피니언을 전파합니다. 로드 여부를 고르지 못합니다.
- **C.** Payload / 페이로드 ✅
  - [정답] 무거운 디테일을 선택적으로 로드하라는 요구는 페이로드입니다. 스테이지를 열 때 로드 여부를 정할 수 있습니다.
- **D.** Variant set / 배리언트 세트
  - [오답 · 함정: 선택 = 로드] 배리언트는 대안 중 하나를 고르는 장치입니다. 로드 제어는 페이로드입니다.

<details><summary>종합 해설</summary>

정답: C. 무거운 디테일을 선택적으로 로드하는 요구에는 페이로드를 씁니다.  
  
왜 그런가요?  
'무거운 디테일을 선택적으로 로드'하라는 요구는 페이로드입니다. 스테이지를 열 때 로드 여부를 정할 수 있습니다.  
  
기억 팁: 무겁고 가끔 = 페이로드.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 2단계 '무거운 디테일을 선택적으로 로드 → 페이로드'

</details>

### 22. QM-10-022 · D2 2.3 · Intermediate · 적용 · doc-verified

All 120 robots of one model must get a new safety color with a single edit, while each robot can still differ elsewhere. Which arc fits best?

> 한 모델의 로봇 120대 모두에 한 번의 수정으로 새 안전 색을 적용해야 하고, 각 로봇은 다른 부분에서 여전히 다를 수 있어야 합니다. 어떤 아크가 가장 알맞습니까?

- **A.** Editing each robot's color one by one / 로봇마다 색을 하나씩 수정
  - [오답 · 함정: 개별 수정] 120번 고치면 빠뜨리기 쉽습니다. 클래스 프림 하나를 고치는 것이 요구에 맞습니다.
- **B.** Specializes, as the strongest way to broadcast / 가장 강하게 전파하는 스페셜라이즈
  - [오답 · 함정: 스페셜라이즈 = 강함] 스페셜라이즈는 가장 약한 아크입니다. 덮어쓸 수 있는 기본값용입니다.
- **C.** A payload holding the color for each robot / 로봇마다 색을 담은 페이로드
  - [오답 · 함정: 로드 = 전파] 페이로드는 로드 제어용입니다. 120대에 한 번에 전파하지 않습니다.
- **D.** Inherits from a shared class prim / 공유 클래스 프림을 인헤릿 ✅
  - [정답] 모든 같은 종류 프림에 한 번에 수정 사항을 전파하는 요구는 인헤릿(클래스 프림)입니다.

<details><summary>종합 해설</summary>

정답: D. 같은 종류 프림 전체에 한 번에 전파하려면 클래스 프림을 인헤릿합니다.  
  
왜 그런가요?  
'모든 같은 종류 프림에 한 번에 수정 사항 전파'는 인헤릿(클래스 프림)입니다. '기본값은 제공하되 어디서든 덮어쓸 수 있게'는 스페셜라이즈입니다.  
  
기억 팁: 한 번에 전파 = 인헤릿.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### 23. QM-10-023 · D2 2.4 · Intermediate · 이해 · doc-verified

Why is it a good habit to set defaultPrim in every asset file?

> 모든 에셋 파일에 defaultPrim을 지정하는 것이 좋은 습관인 이유는 무엇입니까?

- **A.** It locks the asset so no one can override it later / 에셋을 잠가 나중에 아무도 덮어쓰지 못한다
  - [오답 · 함정: defaultPrim = 잠금] defaultPrim은 덮어쓰기를 막지 않습니다.
- **B.** It makes the asset file load faster on every machine / 모든 PC에서 에셋 파일이 더 빨리 열린다
  - [오답 · 함정: defaultPrim = 속도] defaultPrim은 레퍼런스 대상을 정할 뿐, 로딩 속도와 관계없습니다.
- **C.** References can then omit the prim path safely / 레퍼런스가 프림 경로를 생략해도 안전하다 ✅
  - [정답] 프림 경로를 생략한 레퍼런스는 대상 레이어의 defaultPrim을 씁니다. 지정해 두면 그런 레퍼런스가 실패하지 않습니다.
- **D.** It is required before the file can be saved at all / 파일을 저장하려면 반드시 있어야 한다
  - [오답 · 함정: 저장 조건] defaultPrim 없이도 저장할 수 있습니다. 문제는 경로 없는 레퍼런스입니다.

<details><summary>종합 해설</summary>

정답: C. defaultPrim을 지정하면 프림 경로 없는 레퍼런스도 대상 프림을 찾습니다.  
  
왜 그런가요?  
references = @./robot.usda@</Robot> 처럼 파일과 프림 경로를 지정하며, 프림 경로를 생략하면 대상 레이어의 defaultPrim이 사용됩니다. 그래서 에셋 파일에는 defaultPrim을 지정하는 것이 좋은 습관입니다.  
  
기억 팁: 에셋엔 defaultPrim.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 1단계 '레퍼런스: 프림을 지정한 위치로 가져오기'

</details>

### 24. QM-10-024 · D2 2.4 · Intermediate · 분석 · doc-verified

A new policy says every reference must become a payload, including the tiny bolt asset used 3,000 times. What is the issue with this policy?

> 새 정책은 3,000번 쓰이는 작은 볼트 에셋까지 포함해 모든 레퍼런스를 페이로드로 바꾸라고 합니다. 이 정책의 문제는 무엇입니까?

- **A.** Small assets are fine as references; payloads aren't needed / 작은 에셋은 레퍼런스로 충분하다 ✅
  - [정답] 모든 레퍼런스를 페이로드로 바꿀 필요는 없습니다. 작은 에셋은 레퍼런스로 충분합니다.
- **B.** None; payloads make every asset lighter in memory / 문제없다. 페이로드는 모든 에셋을 가볍게 한다
  - [오답 · 함정: 페이로드 = 항상 이득] 로드된 페이로드의 메모리 사용은 레퍼런스와 같습니다. 작은 에셋에는 이득이 없습니다.
- **C.** Payloads cannot be used more than 1,000 times / 페이로드는 1,000번 넘게 쓸 수 없다
  - [오답 · 함정: 개수 제한] 그런 개수 제한은 없습니다. 문제는 작은 에셋에 페이로드가 필요한가입니다.
- **D.** Payloads are stronger than references, so bolts change / 페이로드가 레퍼런스보다 강해 볼트가 바뀐다
  - [오답 · 함정: P > R] 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다.

<details><summary>종합 해설</summary>

정답: A. 페이로드는 만능이 아니며, 작은 에셋은 레퍼런스로 충분합니다.  
  
왜 그런가요?  
모든 레퍼런스를 페이로드로 바꿀 필요는 없습니다. 작은 에셋은 레퍼런스로 충분합니다. 또 페이로드는 로딩 제어 수단일 뿐, 이식성 문제나 로드 정책 결정을 대신해 주지 않습니다.  
  
기억 팁: 작은 것은 레퍼런스로.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### 25. QM-10-025 · D2 2.5 · Beginner · 기억 · doc-verified

Which Python call chooses the layer that receives the opinions you author next?

> 다음에 작성하는 오피니언이 기록될 레이어를 정하는 Python 호출은 무엇입니까?

- **A.** stage.SetDefaultPrim(prim)
  - [오답 · 함정: 기본 프림 = 편집 대상] defaultPrim은 레퍼런스 시 기본 대상 프림입니다. 편집 대상과 다릅니다.
- **B.** stage.GetSessionLayer(layer)
  - [오답 · 함정: Get = 설정] GetSessionLayer()는 세션 레이어를 돌려줄 뿐, 편집 대상을 정하지 않습니다.
- **C.** layer.SetPermissionToEdit()
  - [오답 · 함정: 권한 = 편집 대상] 레이어 편집 권한 설정은 어느 레이어에 쓸지를 정하는 것이 아닙니다.
- **D.** stage.SetEditTarget(layer) ✅
  - [정답] stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다. 잘못 정하면 남의 레이어를 고치게 됩니다.

<details><summary>종합 해설</summary>

정답: D. 편집 대상(Edit Target)은 stage.SetEditTarget(layer)로 정합니다.  
  
왜 그런가요?  
Python API에서는 stage.SetEditTarget(layer)로 내가 쓰는 오피니언이 어느 레이어에 기록될지 정합니다. 편집 대상을 잘못 지정하면 남의 레이어를 수정하거나, 약한 레이어에 써서 결과가 보이지 않는 문제가 생깁니다.  
  
기억 팁: 어디에 쓸지 = SetEditTarget.  
  
다시 볼 곳: 레슨 「비파괴 협업」 3단계 '편집 대상(Edit Target) 정하기'

</details>

### 26. QM-10-026 · D2 2.5 · Intermediate · 적용 · doc-verified

A layout artist needs to move Robot_01 and plans to open robot_asset.usda, owned by the asset team, to change its position. What should they do instead?

> 레이아웃 아티스트가 Robot_01을 옮기려고 에셋팀 소유의 robot_asset.usda를 열어 위치를 바꾸려 합니다. 대신 무엇을 해야 합니까?

- **A.** Edit robot_asset.usda carefully and notify the asset team / robot_asset.usda를 조심해서 고치고 에셋팀에 알린다
  - [오답 · 함정: 알리면 괜찮다] 알려도 남의 원본을 직접 고치는 것은 그대로입니다. 모든 씬에 영향이 갑니다.
- **B.** Write over "Robot_01" with the new position in layout.usda / layout.usda에 새 위치의 over "Robot_01"을 쓴다 ✅
  - [정답] 남의 원본을 고치지 않고 자기 레이어에 필요한 부분만 작성하는 것이 비파괴 협업입니다.
- **C.** Copy robot_asset.usda, move the robot, and use the copy / robot_asset.usda를 복사해 로봇을 옮기고 사본을 쓴다
  - [오답 · 함정: 사본이 안전] 사본은 원본 업데이트를 따라가지 못합니다. 에셋팀의 개선이 반영되지 않습니다.
- **D.** Ask the asset team to add a position variant for each shot / 에셋팀에 샷마다 위치 배리언트를 추가해 달라고 한다
  - [오답 · 함정: 위치 = 배리언트] 샷마다 다른 위치는 레이아웃 레이어의 오버라이드로 충분합니다.

<details><summary>종합 해설</summary>

정답: B. 에셋 파일을 고치는 대신 자기 레이어에 희소 오버라이드를 작성합니다.  
  
왜 그런가요?  
레이아웃 팀이 로봇 위치를 바꿀 때 에셋 파일을 열어 수정하는 대신, layout.usda에 over "Robot_01" { 위치 } 처럼 필요한 부분만 작성합니다. 이것이 남의 원본을 고치지 않는 비파괴 협업입니다.  
  
기억 팁: 남의 파일 대신 내 레이어.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### 27. QM-10-027 · D2 2.6 · Intermediate · 적용 · doc-verified

In the gripper set, the 'suction' variant defines /Robot/Cup and the 'finger' variant defines /Robot/FingerL. After SetVariantSelection('finger'), which prims does Traverse() return?

> gripper 세트에서 'suction' 배리언트는 /Robot/Cup을, 'finger' 배리언트는 /Robot/FingerL을 정의합니다. SetVariantSelection('finger') 뒤에 Traverse()는 어떤 프림을 돌려줍니까?

- **A.** /Robot and /Robot/FingerL / /Robot과 /Robot/FingerL ✅
  - [정답] 선택을 바꾸면 자식 프림 구성도 바뀝니다. 선택되지 않은 배리언트의 프림은 보이지 않습니다.
- **B.** /Robot, /Robot/Cup and /Robot/FingerL / /Robot, /Robot/Cup, /Robot/FingerL 모두
  - [오답 · 함정: 모든 배리언트가 보인다] 선택되지 않은 suction 배리언트의 Cup은 합성되지 않습니다.
- **C.** /Robot and /Robot/Cup / /Robot과 /Robot/Cup
  - [오답 · 함정: 처음 선택이 남는다] 선택을 finger로 바꿨으므로 Cup 대신 FingerL이 나타납니다.
- **D.** Only /Robot, since variant prims are hidden / /Robot만. 배리언트 프림은 숨겨지기 때문
  - [오답 · 함정: 배리언트 프림은 순회 안 됨] 선택된 배리언트의 프림은 일반 프림처럼 Traverse()에 나옵니다.

<details><summary>종합 해설</summary>

정답: A. 배리언트 선택을 바꾸면 선택된 배리언트의 자식 프림만 나타납니다.  
  
왜 그런가요?  
gripper 세트의 'suction' 배리언트에 /Robot/Cup이, 'finger' 배리언트에 /Robot/FingerL이 있다면, 'finger'로 바꾼 뒤에는 /Robot과 /Robot/FingerL이 Traverse()에 나타납니다. 선택되지 않은 배리언트의 프림은 보이지 않습니다.  
  
기억 팁: 선택한 것만 존재.  
  
다시 볼 곳: 레슨 「배리언트 세트」 5단계 '선택을 바꾸면 자식 프림 구성도 바뀐다'

</details>

### 28. QM-10-028 · D2 2.6 · Advanced · 분석 · doc-verified

An asset ships a 'battery' variant set with no default selection. Several shots forget to select one, and their robots appear without any battery. What is the best fix at the source?

> 어떤 에셋이 기본 선택 없이 'battery' 배리언트 세트를 배포했습니다. 여러 샷이 선택을 빠뜨려 로봇이 배터리 없이 나타납니다. 원천에서 할 수 있는 가장 좋은 해결책은 무엇입니까?

- **A.** Flatten the asset so the variant set disappears / 배리언트 세트가 사라지도록 에셋을 평탄화한다
  - [오답 · 함정: 평탄화로 해결] 평탄화하면 대안을 고를 수 없게 됩니다. 기본 선택이 올바른 해결입니다.
- **B.** Rely on USD to apply the first variant automatically / USD가 첫 번째 배리언트를 자동 적용하도록 둔다
  - [오답 · 함정: 첫 배리언트 자동 선택] 첫 번째 배리언트가 자동으로 골라지는 일은 없습니다.
- **C.** Copy the battery into every variant and outside too / 배터리를 모든 배리언트와 바깥에도 복사한다
  - [오답 · 함정: 중복으로 해결] 중복은 공통 부분 수정 시 모든 곳을 고쳐야 하는 문제를 만듭니다.
- **D.** Author a default selection in the asset file / 에셋 파일에 기본 선택을 작성한다 ✅
  - [정답] 선택이 없으면 어떤 배리언트도 적용되지 않습니다. 에셋에서 기본 선택을 정해 두면 샷이 빠뜨려도 안전합니다.

<details><summary>종합 해설</summary>

정답: D. 에셋 파일에 기본 배리언트 선택을 정해 두는 것이 안전합니다.  
  
왜 그런가요?  
배리언트 세트를 만들어 두기만 하고 어느 레이어에도 선택을 적지 않으면, 그 세트의 어떤 배리언트도 적용되지 않습니다. 첫 번째 배리언트가 자동으로 고르는 일도 없습니다. 그래서 에셋 파일에서 기본 선택을 정해 두는 것이 안전합니다.  
  
기억 팁: 기본 선택은 에셋에서.  
  
다시 볼 곳: 레슨 「배리언트 세트」 3단계 '선택이 없으면 아무 배리언트도 적용되지 않는다'

</details>

### 29. QM-10-029 · D2 2.7 · Advanced · 분석 · doc-verified

You animated a door by authoring time samples on its angle. A validation script reads the angle at Usd.TimeCode.Default() and reports that nothing was authored. What is the likely cause?

> 문의 각도에 타임 샘플을 작성해 애니메이션을 만들었습니다. 검증 스크립트가 Usd.TimeCode.Default()로 각도를 읽고 아무것도 작성되지 않았다고 보고합니다. 원인은 무엇일 가능성이 큽니까?

- **A.** A stronger layer must have deleted all of the samples / 더 강한 레이어가 샘플을 모두 지웠을 것이다
  - [오답 · 함정: 강한 레이어가 지움] 강한 레이어는 값을 가릴 수는 있지만, 여기서는 질의 시간부터 확인하는 것이 먼저입니다.
- **B.** Time samples are lost whenever a layer is saved to disk / 레이어를 저장할 때마다 타임 샘플이 사라진다
  - [오답 · 함정: 저장 시 손실] 타임 샘플은 저장해도 남습니다. 저장 여부가 아니라 질의 시간을 확인합니다.
- **C.** Door angles must be stored as metadata to be validated / 검증하려면 문 각도를 메타데이터로 저장해야 한다
  - [오답 · 함정: 메타데이터로 이동] 메타데이터는 타임 샘플을 가질 수 없습니다. 어트리뷰트가 맞습니다.
- **D.** Samples exist, but the script queries Default time / 샘플로 썼는데 Default 시간으로 조회한다 ✅
  - [정답] 질의 시간을 확인해야 합니다. 타임 샘플로 썼는데 Default 시간으로 조회하면 기본값이 없어 값이 없게 나옵니다.

<details><summary>종합 해설</summary>

정답: D. 타임 샘플로 작성한 값을 Default 시간으로 조회하고 있지 않은지 확인합니다.  
  
왜 그런가요?  
보이지 않는 오피니언 진단에서는 질의 시간도 봅니다. 타임 샘플로 썼는데 Default 시간으로 조회하거나, 더 강한 기본값이 가리고 있지 않은지 확인합니다.  
  
기억 팁: 언제를 묻는지 확인.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### 30. QM-10-030 · D3 3.1 · Intermediate · 적용 · doc-verified

The calibration team and the motion team both author properties on /Cell/Arm_02 in their own sublayers. How should they avoid clashing property names?

> 보정팀과 모션팀이 각자 서브레이어에서 /Cell/Arm_02의 프로퍼티를 작성합니다. 프로퍼티 이름이 겹치지 않게 하려면 어떻게 해야 합니까?

- **A.** Let the stronger layer silently win every clash later on / 나중에 생기는 충돌은 강한 레이어가 조용히 이기게 둔다
  - [오답 · 함정: 강도로 해결] 강도 규칙은 하나를 고를 뿐 의도를 지키지 않습니다. 이름 충돌을 미리 막아야 합니다.
- **B.** Agree on name prefixes such as calib: and motion: / calib:, motion: 같은 이름 접두사를 합의한다 ✅
  - [정답] 같은 프림을 두 팀이 쓸 때는 팀별 서브레이어를 두고, 어느 팀이 어떤 프로퍼티를 쓰는지 네임스페이스를 붙여 미리 합의합니다.
- **C.** Give each team its own private copy of the arm asset file / 팀마다 팔 에셋 파일의 개인 사본을 준다
  - [오답 · 함정: 사본으로 분리] 사본은 원본 업데이트를 따라가지 못합니다. 레이어와 네임스페이스가 해결책입니다.
- **D.** Merge both sublayers into one file before every review / 리뷰 전마다 두 서브레이어를 파일 하나로 합친다
  - [오답 · 함정: 합치면 해결] 합쳐도 같은 이름의 프로퍼티 충돌은 그대로 남고 책임 구분만 사라집니다.

<details><summary>종합 해설</summary>

정답: B. 같은 프림을 여러 팀이 쓰면 팀별 서브레이어와 프로퍼티 네임스페이스를 합의합니다.  
  
왜 그런가요?  
물리 설정팀과 센서팀처럼 두 팀이 같은 프림에 값을 적어야 할 때도 원칙은 같습니다. 팀마다 서브레이어를 하나씩 두고, 어느 팀이 어떤 프로퍼티를 쓰는지 이름 앞에 네임스페이스(예: physics:..., sensor:...)를 붙여 미리 합의합니다.  
  
기억 팁: 팀 = 레이어, 이름 = 접두사.  
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 4단계 '같은 프림을 두 팀이 함께 쓸 때'

</details>

### 31. QM-10-031 · D3 3.2 · Beginner · 기억 · doc-verified

On a workflow diagram, what belongs on the label of an arrow between two steps?

> 워크플로 다이어그램에서 두 단계 사이 화살표의 라벨에는 무엇을 적습니까?

- **A.** What moves: geometry, materials, joints, units / 이동하는 것: 형상, 재질, 조인트, 단위 ✅
  - [정답] 화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다.
- **B.** The name of the person who drew the diagram / 이 다이어그램을 직접 그린 사람의 이름
  - [오답 · 함정: 작성자 표시] 작성자 이름은 단계 사이에 무엇이 넘어가는지 알려 주지 않습니다.
- **C.** The total file size of the whole project so far / 지금까지 쌓인 프로젝트 전체의 파일 크기 합계
  - [오답 · 함정: 용량 표시] 파일 크기는 어떤 데이터가 살아남아야 하는지 알려 주지 않습니다.
- **D.** The renderer each team personally likes to use / 각 팀이 개인적으로 즐겨 쓰는 렌더러 이름
  - [오답 · 함정: 취향 표시] 렌더러 취향은 데이터 흐름 정보가 아닙니다. 다이어그램에는 어떤 단계가 무엇을 주고받는지가 들어가야 합니다.

<details><summary>종합 해설</summary>

정답: A. 화살표 라벨에는 단계 사이에 이동하는 데이터 종류를 적습니다.  
  
왜 그런가요?  
검사(Check)는 에셋 검증, 단위·축 확인, 리뷰 승인입니다. 화살표 라벨에는 무엇이 이동하는가(형상, 재질, 조인트, 단위)를 적습니다.  
  
기억 팁: 화살표 = 넘어가는 것.  
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 2단계 '검사와 화살표 라벨'

</details>

### 32. QM-10-032 · D3 3.3 · Beginner · 이해 · doc-verified

Why are an asset's prim paths described as its 'interface'?

> 에셋의 프림 경로를 '인터페이스'라고 부르는 이유는 무엇입니까?

- **A.** They define how fast the asset loads in each tool / 각 툴에서 에셋이 얼마나 빨리 열리는지 정하기 때문
  - [오답 · 함정: 경로 = 속도] 프림 경로는 로딩 속도와 관계없습니다. 경로는 다른 레이어와 툴이 같은 프림을 찾아가는 주소 역할을 합니다.
- **B.** Other teams' overrides and targets depend on them / 다른 팀의 오버라이드와 타깃이 그 경로에 기대기 때문 ✅
  - [정답] 에셋의 프림 경로는 다른 팀이 의존하는 인터페이스입니다. 경로가 바뀌면 그 경로에 작성된 오버라이드가 갈 곳을 잃습니다.
- **C.** They are shown to users as buttons in every viewer / 모든 뷰어에서 사용자에게 버튼으로 보이기 때문
  - [오답 · 함정: 인터페이스 = 화면] 여기서 인터페이스는 화면이 아니라 팀 간 약속을 뜻합니다.
- **D.** They are encrypted so only the asset team can read them / 에셋팀만 읽을 수 있도록 암호화되어 있기 때문
  - [오답 · 함정: 경로 = 보안] 프림 경로는 암호화되지 않습니다. 누구나 그 경로로 오버라이드를 작성합니다.

<details><summary>종합 해설</summary>

정답: B. 프림 경로는 다른 팀이 의존하는 인터페이스이므로 안정적으로 유지해야 합니다.  
  
왜 그런가요?  
에셋의 프림 경로는 다른 팀이 의존하는 '인터페이스'입니다. 레이아웃 팀이 over "Robot" { over "Gripper" {...} } 처럼 오버라이드를 작성했다면, 에셋에서 Gripper의 이름만 바꿔도 그 오버라이드는 더 이상 아무 프림에도 적용되지 않습니다.  
  
기억 팁: 경로 = 팀 간 약속.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 1단계 '프림 경로는 인터페이스다'

</details>

### 33. QM-10-033 · D3 3.3 · Intermediate · 적용 · doc-verified

A gripper asset gets a new release every month. Which naming choice keeps its scene path stable across releases?

> 그리퍼 에셋이 매달 새 릴리스를 냅니다. 릴리스가 바뀌어도 씬 경로를 안정적으로 유지하는 이름 선택은 무엇입니까?

- **A.** Name the prim Gripper_v2_0 so the release is visible / 릴리스가 보이도록 프림 이름을 Gripper_v2_0으로 짓는다
  - [오답 · 함정: 이름에 버전] 버전업마다 경로가 바뀌어 다른 팀의 오버라이드가 깨집니다.
- **B.** Name the prim Gripper; record v2.0 in assetInfo / 프림 이름은 Gripper로, v2.0은 assetInfo에 기록 ✅
  - [정답] 버전 번호를 프림 이름에 넣으면 버전업마다 경로가 바뀝니다. 버전은 릴리스 식별자로 따로 기록합니다.
- **C.** Rename the prim each month to match the new file name / 매달 새 파일 이름에 맞춰 프림 이름을 바꾼다
  - [오답 · 함정: 파일명 = 프림명] 프림 이름을 계속 바꾸면 경로 기반 오버라이드와 타깃이 깨집니다.
- **D.** Put the release date in the prim name, like Gripper_1203 / Gripper_1203처럼 프림 이름에 릴리스 날짜를 넣는다
  - [오답 · 함정: 날짜로 구분] 날짜도 버전 정보라 매번 경로가 바뀌는 같은 문제가 생깁니다.

<details><summary>종합 해설</summary>

정답: B. 프림 이름은 고정하고 버전은 assetInfo 같은 릴리스 식별자로 기록합니다.  
  
왜 그런가요?  
버전 번호를 프림 이름에 넣으면(Robot_v3) 버전업마다 경로가 바뀌므로 피해야 합니다. 버전은 릴리스 식별자로 따로 기록합니다. 릴리스 식별자는 assetInfo나 버전 관리 시스템에 둡니다.  
  
기억 팁: 이름은 고정, 버전은 assetInfo.  
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 5단계 '버전 번호는 이름에 넣지 않는다'

</details>

### 34. QM-10-034 · D3 3.4 · Advanced · 분석 · doc-verified

A shot referenced robot/latest/robot.usd during last month's customer review. Today the team must reproduce exactly what the customer saw. What is the problem, and what practice would have prevented it?

> 지난달 고객 리뷰 때 샷이 robot/latest/robot.usd를 레퍼런스했습니다. 오늘 팀은 고객이 본 장면을 그대로 재현해야 합니다. 무엇이 문제이며, 어떤 습관이 이를 막았을까요?

- **A.** latest now points elsewhere; pin versions at review time / latest가 바뀌었다. 버전을 고정했어야 한다 ✅
  - [정답] 유동 경로만 쓰면 시간이 지나 내용이 바뀌므로 과거 장면을 재현할 수 없습니다. 리뷰나 납품 시점에는 고정 경로와 버전 목록을 남깁니다.
- **B.** No problem; latest always keeps last month's content / 문제없다. latest는 지난달 내용을 언제나 그대로 유지한다
  - [오답 · 함정: latest = 고정] latest는 새 승인본이 나오면 다른 내용을 가리킵니다.
- **C.** Re-export the robot today and call it last month's version / 오늘 로봇을 다시 내보내고 지난달 버전이라고 부른다
  - [오답 · 함정: 다시 만들면 같다] 오늘 내보낸 것은 오늘 내용입니다. 지난달 장면이 아닙니다.
- **D.** Open the shot in another viewer to get the old robot back / 다른 뷰어에서 샷을 열면 예전 로봇이 다시 돌아온다
  - [오답 · 함정: 뷰어 탓] 뷰어를 바꿔도 같은 경로의 같은 최신 파일이 열립니다.

<details><summary>종합 해설</summary>

정답: A. 과거 장면을 재현하려면 리뷰 시점에 고정 경로와 정확한 버전을 기록해야 합니다.  
  
왜 그런가요?  
'지난주 고객 리뷰 때 본 장면을 그대로 다시 열고 싶다'면 robot/v1.4.0/robot.usd 처럼 고정(pinned)된 경로나 식별자를 씁니다. 유동 경로만 쓰면 시간이 지나 내용이 바뀌므로 과거 장면을 재현할 수 없습니다.  
  
기억 팁: 리뷰 날 = 버전 고정의 날.  
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 2단계 '재현: 고정(pinned) 경로'

</details>

### 35. QM-10-035 · D3 3.5 · Beginner · 기억 · doc-verified

Besides defining a new prim type, how else can a custom schema be used on existing prims?

> 새 프림 타입을 정의하는 것 말고, 커스텀 스키마를 기존 프림에 어떻게 쓸 수 있습니까?

- **A.** Applied as an API schema / API 스키마로 적용한다 ✅
  - [정답] 커스텀 스키마는 프로퍼티 이름·타입·폴백 값을 정의하며, API 스키마 형태로 기존 프림에 적용할 수도 있습니다.
- **B.** Copied into each prim's customData / 각 프림의 customData에 복사한다
  - [오답 · 함정: customData = 스키마] customData에 복사하면 타입과 폴백이 정의되지 않습니다.
- **C.** Stored as a sublayer of the prim / 프림의 서브레이어로 저장한다
  - [오답 · 함정: 프림에 서브레이어] 서브레이어는 레이어에 붙습니다. 스키마 적용 방법이 아닙니다.
- **D.** Written as the prim's file name / 프림의 파일 이름으로 적는다
  - [오답 · 함정: 이름 = 스키마] 파일 이름은 스키마를 적용하지 않습니다. 스키마는 프림의 타입 이름이나 apiSchemas 메타데이터로 지정됩니다.

<details><summary>종합 해설</summary>

정답: A. 커스텀 스키마는 API 스키마 형태로 기존 프림에 적용할 수 있습니다.  
  
왜 그런가요?  
여러 소비자가 같은 의미로 데이터를 읽어야 한다면 커스텀 스키마를 고려합니다. 프로퍼티 이름·타입·폴백 값이 정의되고, API 스키마 형태로 기존 프림에 적용할 수도 있습니다.  
  
기억 팁: 새 타입 또는 API로 붙이기.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 3단계 '커스텀 스키마: 여러 소비자가 같은 의미로'

</details>

### 36. QM-10-036 · D3 3.5 · Intermediate · 적용 · doc-verified

One in-house planner needs a value for a robot's maximum reach. Which property name follows the advice for a tool-specific custom property?

> 사내 계획 툴 하나가 로봇 최대 도달 거리 값을 필요로 합니다. 툴 전용 커스텀 프로퍼티 권장 방식에 맞는 프로퍼티 이름은 무엇입니까?

- **A.** physics:maxReach
  - [오답 · 함정: 표준 접두사 빌리기] physics:는 UsdPhysics가 쓰는 네임스페이스입니다. 자체 데이터에는 자체 접두사를 씁니다.
- **B.** maxReach
  - [오답 · 함정: 접두사 불필요] 네임스페이스가 없으면 다른 툴이나 표준 프로퍼티와 이름이 겹칠 수 있습니다.
- **C.** sss:maxReachM ✅
  - [정답] 툴 한 곳에서만 쓰는 데이터는 네임스페이스를 붙인 커스텀 프로퍼티와 문서화로 충분할 수 있습니다.
- **D.** sss max reach
  - [오답 · 함정: 공백 허용] 프로퍼티 이름에는 공백을 쓸 수 없습니다. 이름 공간은 콜론(:)으로 구분하고 단어는 밑줄이나 대소문자로 잇습니다.

<details><summary>종합 해설</summary>

정답: C. 툴 전용 데이터는 자체 네임스페이스를 붙인 커스텀 프로퍼티로 작성합니다.  
  
왜 그런가요?  
특정 툴 한 곳에서만 쓰는 데이터라면, 네임스페이스를 붙인 커스텀 프로퍼티(예: sss:maxPayloadKg)와 문서화로 충분할 수 있습니다. 빠르고 가볍지만, 타입·기본값·검증 규칙이 강제되지 않습니다.  
  
기억 팁: 자체 데이터 = 자체 접두사.  
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 2단계 '커스텀 프로퍼티: 빠르고 가볍다'

</details>

### 37. QM-10-037 · D3 3.6 · Beginner · 이해 · doc-verified

In a multi-team USD pipeline, where do most problems tend to appear?

> 여러 팀이 일하는 USD 파이프라인에서 문제는 주로 어디서 생깁니까?

- **A.** At handoffs, when work passes between teams / 작업이 팀 사이로 넘어가는 핸드오프 ✅
  - [정답] 핸드오프는 한 팀의 결과물이 다음 팀으로 넘어가는 순간이며, 여기서 문제가 가장 많이 생깁니다.
- **B.** Inside a single artist's private scratch files / 한 아티스트가 혼자 쓰는 개인 연습 파일 안
  - [오답 · 함정: 개인 파일이 원인] 개인 파일은 다른 팀에 영향을 주지 않습니다. 문제는 넘겨줄 때 생깁니다.
- **C.** Only when the final USDZ is opened by a customer / 최종 USDZ 파일을 고객이 처음 열 때만
  - [오답 · 함정: 마지막에만 문제] 문제는 마지막이 아니라 각 핸드오프에서 이미 생깁니다.
- **D.** In the operating system's file explorer window / 운영체제에 딸린 파일 탐색기 창 안
  - [오답 · 함정: OS 문제] 파일 탐색기는 USD 데이터의 문제와 관계없습니다.

<details><summary>종합 해설</summary>

정답: A. 문제는 결과물이 팀 사이로 넘어가는 핸드오프에서 가장 많이 생깁니다.  
  
왜 그런가요?  
핸드오프(handoff)는 한 팀의 결과물이 다음 팀으로 넘어가는 순간입니다. 여기서 문제가 가장 많이 생깁니다. 좋은 핸드오프에는 무엇을 넘기는지, 무엇을 보장하는지, 어떤 검사를 통과했는지가 명시되어야 합니다.  
  
기억 팁: 넘겨줄 때가 위험하다.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 1단계 '핸드오프란'

</details>

### 38. QM-10-038 · D3 3.6 · Intermediate · 분석 · doc-verified

A shot relies on a custom schema plugin and a specific renderer. The receiving studio has neither installed. Which kind of dependency was missing from the handoff notes?

> 어떤 샷이 커스텀 스키마 플러그인과 특정 렌더러에 기댑니다. 받는 스튜디오에는 둘 다 설치되어 있지 않습니다. 핸드오프 기록에서 빠진 의존성은 어떤 종류입니까?

- **A.** Application assumptions / 애플리케이션 가정 ✅
  - [정답] 애플리케이션 가정은 단위, 축, 필요한 스키마/플러그인, 렌더러입니다. 받는 쪽 환경에 필요한 것을 명시해야 합니다.
- **B.** Layer dependencies only / 레이어 의존성 항목만
  - [오답 · 함정: 모든 의존성은 파일] 레이어 의존성은 서브레이어, 레퍼런스, 페이로드로 연결된 파일입니다. 플러그인과 렌더러는 아닙니다.
- **C.** Asset dependencies only / 에셋 의존성 항목만
  - [오답 · 함정: 플러그인 = 에셋 파일] 에셋 의존성은 텍스처, 셰이더 파일입니다. 설치해야 하는 플러그인은 애플리케이션 가정입니다.
- **D.** Version dependencies only / 버전 의존성 항목만
  - [오답 · 함정: 모두 버전 문제] 버전 의존성은 어떤 릴리스를 기준으로 했는가입니다. 설치 환경과 다릅니다.

<details><summary>종합 해설</summary>

정답: A. 필요한 스키마·플러그인·렌더러는 애플리케이션 가정 의존성입니다.  
  
왜 그런가요?  
의존성은 네 종류입니다. 레이어 의존성, 에셋 의존성, 버전 의존성, 그리고 애플리케이션 가정은 단위(metersPerUnit), 축(upAxis), 필요한 스키마/플러그인, 렌더러입니다.  
  
기억 팁: 설치해야 하는 것 = 애플리케이션 가정.  
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 2단계 '의존성의 네 종류'

</details>

### 39. QM-10-039 · D3 3.7 · Intermediate · 이해 · doc-verified

Which items belong to the 'public structure' section of an asset guideline?

> 에셋 가이드라인의 '공개 구조' 항목에 속하는 것은 무엇입니까?

- **A.** Polygon limits and allowed size ranges for the asset / 에셋마다 정한 폴리곤 한도와 허용 크기 범위
  - [오답 · 함정: 허용 오차 = 공개 구조] 폴리곤 수와 크기 범위는 허용 오차(tolerance) 항목입니다.
- **B.** defaultPrim, root kind, stable public paths / defaultPrim, 루트 kind, 공개 경로 ✅
  - [정답] 공개 구조는 defaultPrim, 루트 프림의 kind, 안정적인 공개 경로, 명명 규칙입니다.
- **C.** Relative paths and how textures are bundled in / 상대 경로 규칙과 텍스처를 함께 동봉하는 방식
  - [오답 · 함정: 의존성 = 공개 구조] 이것은 의존성 항목입니다. 공개 구조와는 별개로 계약서의 다른 칸에 적어 두는 내용입니다.
- **D.** The renderer each artist prefers during reviews / 리뷰 때마다 각 아티스트가 선호하는 렌더러
  - [오답 · 함정: 취향 = 구조] 개인 취향은 계약 항목이 아닙니다. 계약에는 사용하는 쪽이 의존해도 되는 구조와 규칙만 적습니다.

<details><summary>종합 해설</summary>

정답: B. 공개 구조는 다른 팀이 기대는 defaultPrim, kind, 공개 경로, 명명 규칙입니다.  
  
왜 그런가요?  
단위와 축은 metersPerUnit, upAxis를 명시합니다. 공개 구조는 defaultPrim, 루트 프림의 kind(component 등), 안정적인 공개 경로, 명명 규칙입니다.  
  
기억 팁: 공개 구조 = 밖에서 보는 모양.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 1단계 '계약 항목 1: 단위·축과 공개 구조'

</details>

### 40. QM-10-040 · D3 3.7 · Intermediate · 적용 · doc-verified

A studio wants every incoming asset checked against its guideline, not just the ones someone remembers to inspect. What should the intake process use?

> 한 스튜디오가 누군가 기억해서 확인하는 에셋만이 아니라, 들어오는 모든 에셋을 가이드라인에 맞춰 검사하고 싶어 합니다. 접수 절차에는 무엇을 써야 합니까?

- **A.** A visual check on the author's own workstation only / 작성자 PC에서만 눈으로 한 번 확인한다
  - [오답 · 함정: 작성자 PC면 충분] 작성자 PC에서 잘 열리는 것은 이식성의 증거가 아닙니다.
- **B.** Automated checks like usdchecker, run in a clean setup / 깨끗한 환경에서 usdchecker 등 자동 검사 ✅
  - [정답] 계약은 검증되어야 의미가 있습니다. usdchecker나 UsdValidation 같은 자동 검사로 위반을 찾고, 깨끗한 환경에서 열어 봅니다.
- **C.** Trust from suppliers who have delivered before / 이전에 납품한 적 있는 협력사라면 믿고 받는다
  - [오답 · 함정: 신뢰 = 검증] 이전 실적이 이번 납품의 규칙 준수를 보장하지 않습니다.
- **D.** Converting every file to .usdz before anyone opens it / 누가 열기 전에 모든 파일을 먼저 .usdz로 바꾼다
  - [오답 · 함정: 패키징 = 검증] 패키징은 검사가 아닙니다. 규칙 위반은 그대로 남습니다.

<details><summary>종합 해설</summary>

정답: B. 가이드라인은 usdchecker 같은 자동 검사와 깨끗한 환경 확인으로 지켜집니다.  
  
왜 그런가요?  
계약은 검증되어야 의미가 있습니다. usdchecker(또는 최신 UsdValidation 프레임워크) 같은 자동 검사로 규칙 위반을 찾고, 반드시 깨끗한 환경에서 열어 봐야 합니다.  
  
기억 팁: 계약 = 자동 검사로 지킨다.  
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 4단계 '계약은 검증되어야 의미가 있다'

</details>

### 41. QM-10-041 · D3 3.8 · Intermediate · 분석 · doc-verified

Teams keep overwriting each other's work and redoing it, but scene loading is fast. Which kind of fix matches this measured bottleneck?

> 팀들이 서로의 작업을 계속 덮어써 다시 하고 있지만, 씬 로딩은 빠릅니다. 측정된 이 병목에 맞는 해결책은 무엇입니까?

- **A.** Instancing for every shelf to save scene memory / 씬 메모리를 아끼도록 모든 선반에 인스턴싱
  - [오답 · 함정: 메모리 기능으로 해결] 메모리 문제가 아니라 협업 방식의 문제입니다.
- **B.** Payloads with LoadNone for every robot in the scene / 씬의 모든 로봇에 페이로드와 LoadNone 적용
  - [오답 · 함정: 로딩 기능으로 해결] 로딩은 이미 빠르다고 했습니다. 덮어쓰기는 로딩 기능으로 풀리지 않습니다.
- **C.** Ownership, layer separation and edit-target rules / 소유권 정의, 레이어 분리, 편집 대상 규칙 ✅
  - [정답] 여러 팀이 서로의 작업을 덮어써서 재작업이 생기면 소유권 정의, 레이어 분리, 편집 대상 규칙으로 풉니다.
- **D.** A faster renderer so artists can preview sooner / 아티스트가 더 빨리 미리보도록 더 빠른 렌더러
  - [오답 · 함정: 렌더 속도로 해결] 렌더 속도는 서로 덮어쓰는 문제와 관계없습니다.

<details><summary>종합 해설</summary>

정답: C. 덮어쓰기와 재작업에는 소유권, 레이어 분리, 편집 대상 규칙이 맞습니다.  
  
왜 그런가요?  
먼저 병목을 측정하고 맞는 기능을 고릅니다. 여러 팀이 서로의 작업을 덮어써서 재작업이 생기면 소유권 정의, 레이어 분리, 편집 대상 규칙으로 풉니다.  
  
기억 팁: 덮어쓰기 = 소유권과 레이어 문제.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 4단계 '덮어쓰기와 승인 지연 → 사람과 절차'

</details>

### 42. QM-10-042 · D3 3.8 · Advanced · 분석 · doc-verified

A scene needs two million simple bolts scattered across conveyor frames. Memory is the measured bottleneck. Which feature fits best?

> 씬에 컨베이어 프레임 곳곳에 흩어진 단순한 볼트 200만 개가 필요합니다. 측정된 병목은 메모리입니다. 어떤 기능이 가장 알맞습니까?

- **A.** Two million separate references, one per bolt / 볼트마다 하나씩, 별도 레퍼런스 200만 개
  - [오답 · 함정: 레퍼런스 = 공유] 레퍼런스를 200만 개 두면 프림 수가 그대로 남아 메모리가 줄지 않습니다.
- **B.** A PointInstancer storing positions in arrays / 위치를 배열로 저장하는 PointInstancer ✅
  - [정답] 같은 물체가 수천 개면 인스턴싱을 쓰고, 매우 많은 단순 복제는 PointInstancer가 알맞습니다.
- **C.** A variant set with two million bolt variants / 볼트 배리언트 200만 개를 가진 배리언트 세트
  - [오답 · 함정: 배리언트 = 복제] 배리언트는 대안 중 하나를 고르는 장치입니다.
- **D.** A new review process for approving bolt layouts / 볼트 배치를 승인하는 새 리뷰 절차
  - [오답 · 함정: 프로세스로 해결] 측정된 병목은 메모리입니다. 승인 절차와 관계없습니다.

<details><summary>종합 해설</summary>

정답: B. 매우 많은 단순 복제에는 PointInstancer가 알맞습니다.  
  
왜 그런가요?  
같은 물체가 수천 개 반복되어 메모리·씬 그래프가 비대하면 인스턴싱(instanceable 레퍼런스)을 씁니다. 매우 많은 단순 복제는 PointInstancer가 알맞습니다.  
  
기억 팁: 아주 많고 단순 = PointInstancer.  
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 3단계 '같은 물체 수천 개 → 인스턴싱'

</details>

### 43. QM-10-043 · D4 4.1 · Beginner · 이해 · doc-verified

Several engineers edit the same robot cell at the same time. Which OpenUSD outcome speaks most directly to them?

> 엔지니어 여러 명이 같은 로봇 셀을 동시에 편집합니다. 이들에게 가장 직접적인 OpenUSD 결과는 무엇입니까?

- **A.** A longer list of USD features for the next proposal / 다음 제안서에 넣을 더 긴 USD 기능 목록
  - [오답 · 함정: 기능 = 가치] 가치는 기능 목록이 아니라 결과로 설명합니다. 기능이 길어져도 의사 결정자가 얻는 효과는 드러나지 않습니다.
- **B.** Less dependence on one vendor across the company / 회사 전체에서 특정 벤더 의존 감소
  - [오답 · 함정: 모든 결과는 같다] 벤더 종속 감소는 관리자에게 맞는 결과입니다.
- **C.** Memory savings for repeated equipment in simulation / 시뮬레이션 속 반복 설비의 메모리 절감
  - [오답 · 함정: 시뮬레이션 결과] 반복 설비의 메모리 절감은 시뮬레이션 담당에게 맞는 결과입니다.
- **D.** Fewer overwrite conflicts during parallel work / 동시 작업 시 덮어쓰기 충돌 감소 ✅
  - [정답] 레이어 기반 비파괴 편집은 여러 엔지니어가 동시에 작업해도 덮어쓰기 충돌이 줄어드는 결과로 엔지니어에게 설명합니다.

<details><summary>종합 해설</summary>

정답: D. 동시에 편집하는 엔지니어에게는 덮어쓰기 충돌 감소로 설명합니다.  
  
왜 그런가요?  
레이어 기반 비파괴 편집은 여러 엔지니어가 동시에 작업해도 덮어쓰기 충돌이 줄어드는 결과(엔지니어)로 말합니다.  
  
기억 팁: 엔지니어 = 충돌 감소.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 2단계 '엔지니어와 시뮬레이션 담당'

</details>

### 44. QM-10-044 · D4 4.1 · Intermediate · 적용 · doc-verified

A pipeline lead spends weeks maintaining converters between five tools. How should OpenUSD's value be framed for this person?

> 파이프라인 리드가 툴 다섯 개 사이의 변환기를 관리하느라 몇 주를 씁니다. 이 사람에게 OpenUSD의 가치를 어떻게 설명해야 합니까?

- **A.** Fewer conversion steps and less rework between tools / 툴 사이 변환 단계와 재작업 감소 ✅
  - [정답] 공통 씬 기술은 툴 간 변환 단계와 재작업 감소라는 결과로 파이프라인 담당에게 설명합니다.
- **B.** Better-looking renders for the marketing team's videos / 마케팅 영상용 더 보기 좋은 렌더
  - [오답 · 함정: 이미지 = 가치] 렌더 품질은 변환 부담과 관계없습니다. 이 질문의 핵심은 툴 사이에서 파일을 옮길 때 드는 비용입니다.
- **C.** A guarantee that every tool will support every feature / 모든 툴이 모든 기능을 지원한다는 보장
  - [오답 · 함정: 보장 약속] 그런 보장은 없습니다. 전제와 남은 통합 작업을 함께 말해야 합니다.
- **D.** A count of how many files the team converted last year / 작년에 팀이 변환한 파일 수
  - [오답 · 함정: 활동 = 결과] 변환 파일 수는 활동 지표입니다. 얼마나 일했는지가 아니라 무엇이 줄었는지를 보여 줘야 가치가 됩니다.

<details><summary>종합 해설</summary>

정답: A. 파이프라인 담당에게는 변환 단계와 재작업 감소로 설명합니다.  
  
왜 그런가요?  
공통 씬 기술은 툴 간 변환 단계와 재작업 감소(파이프라인 담당)로 말합니다. 표준 기반 데이터는 특정 벤더 종속 감소(관리자)로 말합니다.  
  
기억 팁: 파이프라인 = 변환 감소.  
  
다시 볼 곳: 레슨 「이해관계자 가치」 3단계 '파이프라인 담당과 관리자'

</details>

### 45. QM-10-045 · D4 4.2 · Beginner · 기억 · doc-verified

In the context of Hydra, what is a 'renderer'?

> Hydra 맥락에서 '렌더러'란 무엇입니까?

- **A.** A tool that converts USDA files into USDC files / USDA 파일을 USDC 파일로 바꾸는 도구
  - [오답 · 함정: 렌더러 = 변환기] 포맷 변환은 usdcat이 합니다. Hydra 렌더 델리게이트는 씬 데이터를 받아 이미지를 그리는 역할입니다.
- **B.** A layer that stores the final colors of every prim / 모든 프림의 최종 색을 저장하는 레이어
  - [오답 · 함정: 렌더러 = 레이어] 레이어는 데이터를 담을 뿐 이미지를 만들지 않습니다.
- **C.** A schema that defines lights and cameras in USD / USD에서 조명과 카메라를 정의하는 스키마
  - [오답 · 함정: 렌더러 = 스키마] 조명과 카메라는 UsdLux, UsdGeom 스키마가 기술합니다.
- **D.** A program that turns 3D scene data into an image / 3D 장면 데이터를 이미지로 만드는 프로그램 ✅
  - [정답] 렌더러는 3D 장면 데이터를 받아 화면에 보이는 이미지로 만드는 프로그램입니다.

<details><summary>종합 해설</summary>

정답: D. 렌더러는 장면 데이터를 이미지로 만드는 프로그램입니다.  
  
왜 그런가요?  
렌더러(Renderer)는 3D 장면 데이터를 받아 화면에 보이는 이미지로 만드는 프로그램입니다. 빠르게 미리 보는 실시간 렌더러도 있고, 시간이 걸려도 사진처럼 만드는 고품질 렌더러도 있습니다.  
  
기억 팁: 렌더러 = 장면 → 이미지.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 1단계 '렌더러란 무엇이고, 왜 Hydra가 필요한가'

</details>

### 46. QM-10-046 · D4 4.2 · Advanced · 분석 · doc-verified

After switching a viewport from Storm to a path-tracing render delegate, a teammate searches the layers to find which opinions changed. What should you tell them?

> 뷰포트를 Storm에서 패스 트레이싱 렌더 델리게이트로 바꾼 뒤, 동료가 어떤 오피니언이 바뀌었는지 레이어를 뒤집니다. 무엇이라고 알려 줘야 합니까?

- **A.** Check the root layer, which the new renderer rewrote / 새 렌더러가 다시 쓴 루트 레이어를 확인하라
  - [오답 · 함정: 렌더러가 루트를 고친다] 데이터 흐름은 한 방향입니다. 렌더 델리게이트는 스테이지 쪽으로 쓰지 않습니다.
- **B.** Check the session layer, where delegates store settings / 델리게이트가 설정을 저장하는 세션 레이어를 확인하라
  - [오답 · 함정: 델리게이트가 세션에 쓴다] 렌더러 교체는 레이어에 기록되지 않습니다.
- **C.** Nothing changed; delegates write no opinions / 바뀐 것은 없다. 델리게이트는 오피니언을 쓰지 않는다 ✅
  - [정답] 렌더 델리게이트는 레이어에 오피니언을 쓰지 않습니다. 렌더러 교체는 USD 데이터 변경이 아닙니다.
- **D.** Check every material, since delegates convert them / 델리게이트가 변환한 모든 재질을 확인하라
  - [오답 · 함정: 델리게이트가 재질 수정] 렌더러마다 해석은 다를 수 있지만, 재질 데이터 자체를 고치지는 않습니다.

<details><summary>종합 해설</summary>

정답: C. 렌더 델리게이트는 레이어에 오피니언을 쓰지 않으므로 렌더러 교체는 데이터 변경이 아닙니다.  
  
왜 그런가요?  
Hydra의 데이터 흐름은 한 방향입니다. 렌더 델리게이트에서 스테이지 쪽으로 무언가를 다시 써 넣지 않습니다. 시험 포인트: 렌더 델리게이트는 레이어에 오피니언을 쓰지 않습니다. 렌더러 교체는 USD 데이터 변경이 아닙니다.  
  
기억 팁: 렌더러는 읽기만 한다.  
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 5단계 '시험 포인트 세 가지'

</details>

### 47. QM-10-047 · D4 4.3 · Intermediate · 분석 · doc-verified

Two sites use the same renderer, camera, lights and scene state, yet one site's images are noisy and lower in resolution. What should they align?

> 두 사이트가 같은 렌더러, 카메라, 조명, 씬 상태를 쓰는데, 한 사이트의 이미지만 노이즈가 많고 해상도가 낮습니다. 무엇을 맞춰야 합니까?

- **A.** Renderer settings such as samples and resolution / 샘플 수, 해상도 같은 렌더러 설정 ✅
  - [정답] 렌더 델리게이트와 버전을 맞추고, 렌더러 설정(샘플 수, 해상도 등)도 맞춥니다.
- **B.** The USD file format used for the layout layer / 레이아웃 레이어의 USD 파일 포맷
  - [오답 · 함정: 포맷 = 화질] 포맷은 같은 데이터를 다르게 인코딩할 뿐 렌더 품질과 관계없습니다.
- **C.** The AOUSD membership status of each studio / 각 스튜디오의 AOUSD 회원 여부
  - [오답 · 함정: 회원 = 품질] 회원 여부는 렌더 결과와 관계없습니다. 결과 차이는 같은 씬을 해석하는 렌더러 설정과 기능에서 생깁니다.
- **D.** The number of sublayers that each site loads / 각 사이트가 로드하는 서브레이어 수
  - [오답 · 함정: 레이어 수 = 화질] 씬 상태가 같다고 했으므로 렌더러 설정부터 맞춥니다.

<details><summary>종합 해설</summary>

정답: A. 노이즈와 해상도 차이는 렌더러 설정을 맞춰 해결합니다.  
  
왜 그런가요?  
렌더 델리게이트와 버전(Storm vs 패스 트레이서)을 맞춥니다. 렌더러 설정(샘플 수, 해상도 등)도 맞춥니다.  
  
기억 팁: 같은 렌더러라도 설정까지.  
  
다시 볼 곳: 레슨 「시각화 전략」 1단계 '렌더러와 렌더러 설정'

</details>

### 48. QM-10-048 · D4 4.3 · Beginner · 이해 · doc-verified

Two reviewers see the robot framed differently: one wide, one close-up. Renderer and lights match. Which item should they align?

> 두 리뷰어가 로봇을 다르게 봅니다. 한 명은 넓게, 한 명은 가까이 봅니다. 렌더러와 조명은 같습니다. 무엇을 맞춰야 합니까?

- **A.** The color space used by their display monitors / 각자 디스플레이 모니터의 색 공간
  - [오답 · 함정: 색 = 구도] 색 관리는 색감을 바꿀 뿐 화면 구도를 바꾸지 않습니다.
- **B.** Which camera prim and focal length they use / 쓰는 카메라 프림과 초점 거리 ✅
  - [정답] 카메라(어떤 카메라 프림, 초점 거리)를 맞춰야 같은 구도로 비교할 수 있습니다.
- **C.** The time code per second setting of the stage / 스테이지에 정한 초당 타임코드 설정
  - [오답 · 함정: 시간 = 구도] timeCodesPerSecond는 시간 해석입니다. 구도와 관계없습니다.
- **D.** The file extension of the robot asset layer / 로봇 에셋 레이어의 파일 확장자
  - [오답 · 함정: 확장자 = 구도] 확장자는 화면 구도와 아무 관계가 없습니다. 구도는 카메라 프림의 위치와 렌즈 어트리뷰트가 정합니다.

<details><summary>종합 해설</summary>

정답: B. 구도 차이는 카메라 프림과 초점 거리를 맞춰 해결합니다.  
  
왜 그런가요?  
컬러 매니지먼트(색 공간, 디스플레이 변환)를 맞춥니다. 카메라(어떤 카메라 프림, 초점 거리)와 조명(어떤 조명 레이어 사용)도 맞춥니다.  
  
기억 팁: 구도 = 카메라.  
  
다시 볼 곳: 레슨 「시각화 전략」 2단계 '색 관리, 카메라, 조명'

</details>

### 49. QM-10-049 · D4 4.4 · Intermediate · 적용 · doc-verified

A downstream team must keep switching variants, but you need to merge your team's sublayers into one layer for delivery. Which function fits?

> 하위 팀은 배리언트를 계속 바꿔야 하지만, 납품을 위해 우리 팀의 서브레이어를 한 레이어로 합쳐야 합니다. 어떤 함수가 맞습니까?

- **A.** usdzip on the root layer of the shot / 샷 루트 레이어에 usdzip
  - [오답 · 함정: 묶기 = 합치기] usdzip은 패키지를 만들 뿐 레이어를 합치지 않습니다.
- **B.** stage.Flatten() on the whole stage / 스테이지 전체에 stage.Flatten()
  - [오답 · 함정: 모든 평탄화는 같다] Stage.Flatten()은 모든 아크를 풀어 선택된 배리언트만 남깁니다.
- **C.** UsdUtils.FlattenLayerStack() ✅
  - [정답] FlattenLayerStack()은 서브레이어만 한 레이어로 합치고, 레퍼런스·페이로드·배리언트 세트는 그대로 둡니다.
- **D.** stage.Traverse() and copy each prim / stage.Traverse()로 프림을 하나씩 복사
  - [오답 · 함정: 순회 = 병합] 손으로 복사하면 컴포지션 구조가 사라질 수 있습니다.

<details><summary>종합 해설</summary>

정답: C. 배리언트를 살리면서 서브레이어만 합치려면 UsdUtils.FlattenLayerStack()을 씁니다.  
  
왜 그런가요?  
Stage.Flatten()은 모든 아크를 풀어 합성 결과를 한 레이어로 굽습니다. 반면 UsdUtils.FlattenLayerStack()은 서브레이어(레이어 스택)만 한 레이어로 합치고, 레퍼런스·페이로드·배리언트 세트 같은 다른 아크는 그대로 둡니다.  
  
기억 팁: 레이어만 합치기 = FlattenLayerStack.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 5단계 '두 가지 평탄화'

</details>

### 50. QM-10-050 · D4 4.4 · Advanced · 분석 · doc-verified

A vendor tool built on an old OpenUSD release must read assets that use newer schema features. It opened your simplest test file. What else should the compatibility review confirm?

> 오래된 OpenUSD 릴리스로 만든 벤더 툴이 새 스키마 기능을 쓰는 에셋을 읽어야 합니다. 가장 단순한 테스트 파일은 열렸습니다. 호환성 검토에서 무엇을 더 확인해야 합니까?

- **A.** Nothing more, since the simplest file opened fine / 가장 단순한 파일이 열렸으니 더 확인할 것은 없다
  - [오답 · 함정: 열린다 = 호환] 단순한 파일 하나는 새 스키마 기능 지원을 알려 주지 않습니다.
- **B.** Which USD and schema versions the tool targets / 툴이 기준으로 삼는 USD·스키마 버전 ✅
  - [정답] 어떤 USD 버전/스키마 버전 기준인지도 확인합니다. 단순한 파일이 열렸다는 것은 관찰 하나일 뿐입니다.
- **C.** Only whether its installer is digitally signed / 설치 파일에 디지털 서명이 있는지만
  - [오답 · 함정: 서명 = 호환] 서명은 보안 정보일 뿐 데이터 호환성과 관계없습니다.
- **D.** Only whether its viewport is drawn with Hydra / 뷰포트를 Hydra로 그리는지만
  - [오답 · 함정: Hydra = 버전 호환] Hydra를 써도 기준 USD 버전이 오래되었을 수 있습니다.

<details><summary>종합 해설</summary>

정답: B. 툴이 기준으로 삼는 USD·스키마 버전을 확인해야 호환성을 말할 수 있습니다.  
  
왜 그런가요?  
이해하지 못하는 커스텀 프로퍼티·메타데이터를 그대로 보존하는지 확인합니다. 어떤 USD 버전/스키마 버전 기준인지도 확인합니다. 파일을 한 번 열어 화면에 보였다는 것은 관찰 하나일 뿐입니다.  
  
기억 팁: 버전 기준도 호환성.  
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 4단계 '커스텀 데이터와 버전'

</details>

### 51. QM-10-051 · D4 4.5 · Beginner · 기억 · doc-verified

A revolute hinge links the upper arm and forearm parts in a robot CAD assembly. Planning the conversion, which USD element should carry that hinge?

> 로봇 CAD 어셈블리에서 회전 힌지가 위팔과 아래팔 파트를 잇습니다. 변환을 계획할 때 이 힌지는 USD의 어떤 요소가 담아야 합니까?

- **A.** Its own UsdPhysics joint prim / UsdPhysics 조인트 프림 ✅
  - [정답] 개념 데이터 매핑 예시에서 어셈블리는 Xform 계층, 파트는 Mesh, 조인트는 UsdPhysics 조인트 프림에 대응합니다.
- **B.** A custom attribute on the forearm mesh / 아래팔 메시의 커스텀 어트리뷰트
  - [오답 · 함정: 조인트 = 메시 속성] 조인트는 메시의 속성이 아니라 별도의 프림입니다.
- **C.** A variant set placed on the arm prim / 팔 프림 위에 붙인 배리언트 세트
  - [오답 · 함정: 조인트 = 대안] 배리언트는 대안 선택입니다. 조인트 표현이 아닙니다.
- **D.** A separate sublayer for each arm part / 팔 파트마다 따로 둔 서브레이어 파일
  - [오답 · 함정: 조인트 = 레이어] 서브레이어는 팀 작업을 겹치는 구조입니다. 링크 같은 부품 계층은 프림 계층으로 표현하는 것이 맞습니다.

<details><summary>종합 해설</summary>

정답: A. CAD 조인트는 UsdPhysics 조인트 프림에 대응합니다.  
  
왜 그런가요?  
개념 데이터 매핑(Conceptual Data Mapping)은 원본 툴의 개념(CAD의 파트·어셈블리·조인트·재질)을 USD 개념(프림 계층, 스키마, 프로퍼티)에 대응시키는 작업입니다. 예: 어셈블리 → Xform 계층, 파트 → Mesh, 조인트 → UsdPhysics 조인트 프림.  
  
기억 팁: 조인트 = 물리 조인트 프림.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 2단계 '개념 데이터 매핑'

</details>

### 52. QM-10-052 · D4 4.5 · Intermediate · 이해 · doc-verified

Why does the two-step exchange pattern keep the faithful step-1 extraction instead of only the converted output?

> 2단계 교환 패턴에서 변환된 결과만이 아니라 1단계의 충실한 추출본을 남기는 이유는 무엇입니까?

- **A.** Because step-1 files are always smaller than converted / 1단계 파일이 변환본보다 항상 작기 때문
  - [오답 · 함정: 추출본이 더 작다] 크기는 이유가 아닙니다. 충실한 원본을 남기는 것이 핵심입니다.
- **B.** Because USD refuses to open files that were converted / USD가 변환된 파일을 열지 않기 때문
  - [오답 · 함정: 변환본은 못 연다] 변환된 파일도 열 수 있습니다. 목적은 다른 변환을 다시 만드는 것입니다.
- **C.** So conversions for other consumers can be rebuilt / 다른 소비자용 변환을 다시 만들 수 있도록 ✅
  - [정답] 추출과 변환을 나누면 원본 충실 데이터가 남아 있어 다른 소비자용 변환을 다시 만들 수 있습니다.
- **D.** Because AOUSD requires a copy of every extraction / AOUSD가 모든 추출본 사본을 요구하기 때문
  - [오답 · 함정: AOUSD 규정] AOUSD는 사양 표준화 단체입니다. 이런 규정을 두지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 원본 충실 데이터를 남겨 두면 다른 소비자용 변환을 다시 만들 수 있습니다.  
  
왜 그런가요?  
1단계(추출)는 원본 데이터를 최대한 충실하게 USD로 옮기고, 2단계(변환)는 소비자별 요구에 맞게 바꿉니다. 이렇게 나누면 원본 충실 데이터가 남아 있어 다른 소비자용 변환을 다시 만들 수 있습니다.  
  
기억 팁: 원본을 남겨야 다시 만든다.  
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 3단계 '2단계 교환 패턴'

</details>

### 53. QM-10-053 · D4 4.6 · Intermediate · 이해 · doc-verified

500 instanceable conveyor modules share one prototype. Can each module still be placed at its own position in the factory?

> instanceable 컨베이어 모듈 500개가 프로토타입 하나를 공유합니다. 각 모듈을 공장 안 자기 위치에 따로 놓을 수 있습니까?

- **A.** Only by editing positions through instance proxies / 인스턴스 프록시를 통해 위치를 고쳐야만
  - [오답 · 함정: 프록시 편집] 인스턴스 프록시는 편집할 수 없습니다. 위치는 인스턴스 루트에 씁니다.
- **B.** No; all instances must sit at the prototype's position / 없다. 모든 인스턴스가 프로토타입 위치에 있어야 한다
  - [오답 · 함정: 공유 = 같은 위치] 공유되는 것은 내부 구조입니다. 루트의 위치는 각자 다릅니다.
- **C.** Only if instancing is turned off for every module / 모든 모듈의 인스턴싱을 끈 경우에만
  - [오답 · 함정: 위치 = 해제] 위치를 바꾸려고 인스턴싱을 끌 필요는 없습니다.
- **D.** Yes; each instance root has its own transform / 있다. 인스턴스 루트마다 자기 위치를 가진다 ✅
  - [정답] 인스턴스 루트는 각자의 위치(transform)를 가지며, 배리언트 선택 같은 오피니언도 작성할 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 인스턴스 루트는 각자 위치를 가지므로 공유해도 서로 다른 곳에 놓을 수 있습니다.  
  
왜 그런가요?  
인스턴스 루트(instanceable 프림 자체)는 각자의 위치(transform)를 가지며, 배리언트 선택 같은 오피니언도 작성할 수 있습니다. 배리언트 선택이 다르면 별도 프로토타입이 생깁니다.  
  
기억 팁: 속은 공유, 위치는 각자.  
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 3단계 '인스턴스 루트는 각자 다를 수 있다'

</details>

### 54. QM-10-054 · D4 4.7 · Advanced · 분석 · doc-verified

A pilot aimed to cut layout change time from 3 days to 1 day but reached 2.2 days. What should the team do?

> 파일럿은 레이아웃 변경 반영 시간을 3일에서 1일로 줄이는 것이 목표였지만 2.2일에 그쳤습니다. 팀은 무엇을 해야 합니까?

- **A.** Hide the result until a later pilot reaches the target / 다음 파일럿이 목표에 닿을 때까지 결과를 숨긴다
  - [오답 · 함정: 결과 숨기기] 결과를 숨기는 것은 사례의 신뢰를 무너뜨립니다. 목표에 못 미친 수치도 원인과 함께 보고해야 다음 결정에 쓸 수 있습니다.
- **B.** Change the baseline to 4 days so the gain looks bigger / 효과가 커 보이도록 기준값을 4일로 슬쩍 바꾼다
  - [오답 · 함정: 기준값 조정] 나중에 기준값을 바꾸는 것은 사례의 신뢰를 무너뜨립니다.
- **C.** Report the number of files converted as the success metric / 변환한 파일 수를 성공 지표로 바꿔서 보고한다
  - [오답 · 함정: 활동으로 성공 주장] 활동 수치로 성공을 주장하면 신뢰를 잃습니다.
- **D.** Report 2.2 honestly; follow the agreed fallback plan / 2.2일을 그대로 보고하고 합의한 대안을 따른다 ✅
  - [정답] 결과가 목표에 못 미쳐도 미리 정한 기준과 대안 계획에 따라 결정하고, 측정값을 있는 그대로 정직하게 보고합니다.

<details><summary>종합 해설</summary>

정답: D. 목표에 못 미쳐도 측정값을 정직하게 보고하고 미리 정한 대안 계획에 따릅니다.  
  
왜 그런가요?  
결과가 목표에 못 미쳐도 당황할 필요가 없습니다. 미리 정한 기준과 대안 계획(되돌리기, 범위 축소, 다른 방법 시험)에 따라 결정하고, 측정값을 있는 그대로 정직하게 보고합니다.  
  
기억 팁: 못 미쳐도 정직하게.  
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 5단계 '파일럿이 목표에 못 미쳤을 때'

</details>

### 55. QM-10-055 · D4 4.8 · Intermediate · 적용 · doc-verified

A new team member needs the OpenUSD API reference and the specification. Where should they look first?

> 새 팀원이 OpenUSD API 레퍼런스와 사양을 찾아야 합니다. 어디부터 봐야 합니까?

- **A.** The AOUSD member list, which documents each API call / API 호출을 하나씩 설명하는 AOUSD 회원 목록
  - [오답 · 함정: 회원 목록 = 문서] 회원 목록은 API 문서가 아닙니다. API 동작은 공식 API 레퍼런스와 사양 문서에서 확인해야 합니다.
- **B.** A vendor's marketing brochure about its USD support / 어느 벤더의 USD 지원 홍보 책자
  - [오답 · 함정: 홍보 = 문서] 홍보 자료는 API와 사양의 공식 출처가 아닙니다.
- **C.** openusd.org docs and the open-source repository / openusd.org 공식 문서와 오픈소스 저장소 ✅
  - [정답] 커뮤니티 자원으로 오픈소스 저장소와 openusd.org 공식 문서(API, 스펙, 툴셋), NVIDIA Learn OpenUSD 커리큘럼, 포럼이 있습니다.
- **D.** Comments left inside random USDA files on the internet / 인터넷의 아무 USDA 파일 속 주석
  - [오답 · 함정: 아무 파일이나] 임의 파일의 주석은 검증된 사양이 아닙니다. 누가 언제 썼는지 알 수 없어 근거로 삼기 어렵습니다.

<details><summary>종합 해설</summary>

정답: C. API와 사양은 openusd.org 공식 문서와 오픈소스 저장소에서 찾습니다.  
  
왜 그런가요?  
커뮤니티 자원에는 오픈소스 저장소와 openusd.org 공식 문서(API, 스펙, 툴셋), NVIDIA Learn OpenUSD 커리큘럼, 포럼과 커뮤니티 토론이 있습니다.  
  
기억 팁: 공식 문서부터.  
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 3단계 '커뮤니티 자원'

</details>

