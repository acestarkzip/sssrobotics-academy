# 실전 모의고사 시범 2회분 미리보기

> 자동 생성 문서입니다(`build_mock.py`). 직접 수정하지 마세요. 설계 기준은 [MOCK_DESIGN.md](MOCK_DESIGN.md)에 있습니다.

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
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계(루트 레이어와 세션 레이어)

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
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계(파일 수와 물체 수는 다르다)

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
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 본문 3~4번째 문단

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
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 본문 2~3번째 문단과 보충 문단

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
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 본문 5번째 문단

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
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 본문 5번째 문단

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
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 본문 4번째 문단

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
  
다시 볼 곳: 레슨 「메타데이터」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「메타데이터」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계(아크끼리 비교하는 LIVRPS)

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
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계(LIVRPS)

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
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 4단계(문제를 푸는 3단계 절차)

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
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 본문 1번째 문단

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
  
다시 볼 곳: 레슨 「비파괴 협업」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「배리언트 세트」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「배리언트 세트」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「배리언트 세트」 본문 4번째 문단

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
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 본문 2번째 문단 3번 항목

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
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 본문 2번째 문단 1번과 8번 항목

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
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 본문 4번째 문단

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
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 본문 4~5번째 문단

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
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 본문 2~4번째 문단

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
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 본문 3~5번째 문단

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
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「이해관계자 가치」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「이해관계자 가치」 본문 4~5번째 문단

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
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계(Hydra의 세 부분)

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
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 1~2단계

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
  
다시 볼 곳: 레슨 「시각화 전략」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「시각화 전략」 본문 2번째와 4번째 문단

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
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 본문 3~4번째 문단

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
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 본문 2~3번째와 5번째 문단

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
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 3단계(프림: 장면 속 물체와 그 주소)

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
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 4단계(프로퍼티: 물체가 가진 실제 데이터)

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
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 본문 3번째 문단과 보충 문단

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
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 본문 3~4번째 문단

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
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 본문 4번째 문단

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
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 본문 4번째 문단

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
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 본문 3번째와 6번째 문단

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
  
다시 볼 곳: 레슨 「메타데이터」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「메타데이터」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 【참고: LIVERPS】 문단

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
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 4단계(문제를 푸는 3단계 절차)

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
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 본문 1번째 문단과 보충 문단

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
  
다시 볼 곳: 레슨 「비파괴 협업」 본문 1~2번째 문단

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
  
다시 볼 곳: 레슨 「비파괴 협업」 본문 4번째 문단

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
  
다시 볼 곳: 레슨 「배리언트 세트」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「배리언트 세트」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 본문 2번째 문단 5번 항목

</details>

### 29. QM-02-029 · D2 2.7 · Advanced · 분석 · code-verified

You try to author a damage flag on /Rack_07/Shelf_3 from Python, and USD raises an error. /Rack_07 is marked instanceable. What is the cause and the fix?

> Python으로 /Rack_07/Shelf_3에 파손 표시를 작성하려는데 USD가 오류를 냅니다. /Rack_07은 instanceable로 지정되어 있습니다. 원인과 해결책은 무엇입니까?

- **A.** The attribute name is invalid; rename it without any namespace prefix / 어트리뷰트 이름이 잘못되었다. 네임스페이스 접두사 없이 이름을 다시 짓는다
  - [오답 · 함정: 이름 문제] 네임스페이스 이름은 유효합니다. 오류는 편집 위치(인스턴스 프록시) 때문입니다.
- **B.** Shelf_3 is an instance proxy; de-instance Rack_07 or use a variant / Shelf_3은 인스턴스 프록시다. 랙의 인스턴싱을 풀거나 배리언트를 쓴다 ✅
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
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 본문 2번째 문단 8번 항목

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
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「레이어 스택으로 워크스트림 모델링」 본문 2번째 문단과 보충 문단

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
  
다시 볼 곳: 레슨 「워크플로 다이어그램」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「명명 규칙과 에셋 인터페이스」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 본문 3~4번째 문단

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
  
다시 볼 곳: 레슨 「버전 관리와 재현성」 본문 1~4번째 문단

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
  
다시 볼 곳: 레슨 「확장 결정: 커스텀 프로퍼티 vs 커스텀 스키마」 본문 2~4번째 문단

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
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「의존성과 핸드오프」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 본문 3번째 문단과 보충 문단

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
  
다시 볼 곳: 레슨 「계약으로서의 에셋 가이드라인」 본문 2번째 문단과 보충 문단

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
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「측정된 병목에 맞는 기능 선택」 본문 4번째 문단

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
  
다시 볼 곳: 레슨 「이해관계자 가치」 본문 3~4번째 문단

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
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 4~5단계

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
  
다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계(Hydra의 세 부분)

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
  
다시 볼 곳: 레슨 「시각화 전략」 본문 2~4번째 문단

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
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「도구 호환성: 'USD 지원'을 넘어서」 본문 2번째와 4번째 문단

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
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 본문 5번째 문단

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
  
다시 볼 곳: 레슨 「상호운용성과 데이터 교환」 본문 3~4번째 문단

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
  
다시 볼 곳: 레슨 「대규모 씬 확장성: 페이로드와 인스턴싱」 본문 5번째 문단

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
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 본문 2번째 문단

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
  
다시 볼 곳: 레슨 「신뢰할 수 있는 도입 사례 만들기」 본문 2~3번째 문단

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
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 본문 3번째 문단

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
  
다시 볼 곳: 레슨 「AOUSD와 OpenUSD 커뮤니티」 본문 2번째 문단

</details>

