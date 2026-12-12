# 연습 문제 추가분 미리보기 (53문항)

> 자동 생성 문서입니다(`build_practice_extra.py`). 직접 수정하지 마세요.

> 모든 문항은 공식 스터디 가이드의 과제를 바탕으로 자체 제작한 예상문제입니다. 실제 시험 기출문제나 NVIDIA 공식 문항이 아닙니다.

## D1 (27문항)

### Q-D1-055 · 1.1 · Beginner · 기억 · doc-verified

Three layers each write a different color for /Cell/Lamp. What does OpenUSD call each of those three written values?

> 레이어 세 개가 /Cell/Lamp의 색을 각각 다르게 적었습니다. OpenUSD에서는 이렇게 적힌 값 세 개를 각각 무엇이라고 부릅니까?

- **A.** A payload of the lamp / 램프의 페이로드
  - [오답 · 함정: 값 = 페이로드] 페이로드는 다른 파일을 지연 로드하는 컴포지션 아크입니다. 레이어에 적힌 값 하나를 부르는 이름이 아닙니다.
- **B.** An opinion / 오피니언 ✅
  - [정답] 레이어에 적힌 값 하나하나를 오피니언이라고 부릅니다. 여러 레이어가 같은 값에 서로 다른 오피니언을 낼 수 있고, 컴포지션이 그중 하나를 고릅니다.
- **C.** A variant of the color / 색상의 배리언트
  - [오답 · 함정: 값 = 배리언트] 배리언트는 배리언트 세트 안에서 고르는 대안 묶음입니다. 레이어마다 적힌 값 하나를 뜻하지 않습니다.
- **D.** A child prim of the lamp / 램프의 자식 프림
  - [오답 · 함정: 값 = 프림] 프림은 장면 속 물체입니다. 색 같은 값은 프림이 아니라 프로퍼티에 담긴 오피니언입니다.

<details><summary>종합 해설</summary>

정답: B. 레이어에 적힌 값 하나하나가 오피니언입니다.  
  
왜 그런가요?  
OpenUSD는 레이어에 적힌 값을 오피니언(Opinion)이라고 부릅니다. 같은 프로퍼티에 여러 레이어가 각자 오피니언을 낼 수 있고, 스테이지는 정해진 강도 규칙으로 이를 합칩니다.  
  
기억 팁: 레이어에 적은 값 = 오피니언, 합친 결과 = 스테이지.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1단계 '레이어: 내용을 적어 두는 문서'

</details>

### Q-D1-056 · 1.1 · Intermediate · 적용 · doc-verified

During a review, someone hides /World/Fence in the viewer for this session only. Nothing on disk may change. Which layer is the natural home for this edit?

> 리뷰 중에 누군가 이번 세션에서만 뷰어에서 /World/Fence를 숨기려 합니다. 디스크의 파일은 바뀌면 안 됩니다. 이 편집이 들어가기에 자연스러운 레이어는 무엇입니까?

- **A.** The payload file of the fence asset / 펜스 에셋의 페이로드 파일
  - [오답 · 함정: 에셋 파일 수정] 페이로드 파일을 고치면 그 에셋을 쓰는 모든 샷이 영향을 받습니다. 이번 세션만의 변경이 아닙니다.
- **B.** The root layer of the shot file / 샷 파일의 루트 레이어
  - [오답 · 함정: 루트 = 임시] 루트 레이어에 적으면 저장할 때 샷 파일 자체가 바뀝니다. 디스크를 건드리지 말라는 조건에 어긋납니다.
- **C.** A new sublayer saved next to the asset / 에셋 옆에 저장한 새 서브레이어
  - [오답 · 함정: 새 파일 = 임시] 새 서브레이어를 저장하면 디스크에 파일이 생깁니다. 일시적인 숨김에는 지나친 방법입니다.
- **D.** The stage's session layer / 스테이지의 세션 레이어 ✅
  - [정답] 세션 레이어는 스테이지를 열 때 함께 생기는 임시 레이어이고 기본적으로 파일과 함께 저장되지 않습니다. 이번에만 적용할 변경에 알맞습니다.

<details><summary>종합 해설</summary>

정답: D. 이번 세션에만 적용할 변경은 세션 레이어에 둡니다.  
  
왜 그런가요?  
세션 레이어(Session Layer)는 스테이지를 열면 함께 생기는 임시 레이어입니다. 루트 레이어보다 강해서 여기에 적은 값이 우선하고, 기본적으로 파일과 함께 저장되지 않습니다.  
  
기억 팁: 잠깐 숨기기·잠깐 바꾸기 = 세션 레이어.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계 '알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어'

</details>

### Q-D1-057 · 1.1 · Intermediate · 분석 · doc-verified

A debugger needs to know which layer supplied the final value of /Robot.mass. Which approach throws away exactly the information they need?

> 디버깅 담당자가 /Robot.mass의 최종 값을 어느 레이어가 제공했는지 알아야 합니다. 필요한 정보를 바로 잃어버리게 만드는 방법은 무엇입니까?

- **A.** Flattening the stage first, then reading it / 먼저 스테이지를 평탄화한 뒤 읽기 ✅
  - [정답] 평탄화(Flatten)하면 모든 레이어가 하나로 합쳐져 출처 정보가 사라집니다. 그래서 값이 어느 레이어에서 왔는지 알 수 없게 됩니다.
- **B.** Calling attr.GetPropertyStack() on the attribute / 어트리뷰트에서 attr.GetPropertyStack() 호출
  - [오답 · 함정: 출처 도구 = 손실] GetPropertyStack()은 오피니언을 준 위치를 강한 순서대로 보여 줍니다. 출처를 찾는 올바른 도구입니다.
- **C.** Selecting the property in usdview's inspector / usdview 인스펙터에서 프로퍼티 선택
  - [오답 · 함정: 뷰어 = 손실] usdview에서 프로퍼티를 선택해도 같은 출처 정보를 볼 수 있습니다. 정보를 잃는 방법이 아닙니다.
- **D.** Checking each contributing layer's opinion in turn / 기여하는 레이어의 오피니언을 차례로 확인
  - [오답 · 함정: 수동 확인 = 손실] 느리기는 해도 레이어별 오피니언을 하나씩 보면 출처를 찾을 수 있습니다. 정보가 사라지지는 않습니다.

<details><summary>종합 해설</summary>

정답: A. 평탄화하면 출처(레이어) 정보가 사라집니다.  
  
왜 그런가요?  
값의 출처는 attr.GetPropertyStack()이나 usdview의 프로퍼티 정보로 확인합니다. 반대로 스테이지를 평탄화하면 모든 레이어가 하나로 합쳐져 어느 레이어가 값을 줬는지 알 수 없습니다.  
  
기억 팁: 출처 찾기 = 프로퍼티 스택, 평탄화는 출처를 지운다.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계 '값의 출처를 확인하는 도구'

</details>

### Q-D1-058 · 1.1 · Advanced · 분석 · 심화 · code-verified

Layer A defines /Cell, /Cell/Arm and /Cell/Belt. Layer B defines /Cell/Arm and /Cell/Cam. Both are sublayers of an empty root layer. What does the code print?

> 레이어 A는 /Cell, /Cell/Arm, /Cell/Belt를 정의하고 레이어 B는 /Cell/Arm, /Cell/Cam을 정의합니다. 둘 다 빈 루트 레이어의 서브레이어입니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
root, a, b = (Sdf.Layer.CreateAnonymous() for _ in range(3))
root.subLayerPaths = [a.identifier, b.identifier]
sa = Usd.Stage.Open(a)
for p in ("/Cell", "/Cell/Arm", "/Cell/Belt"):
    sa.DefinePrim(p)
sb = Usd.Stage.Open(b)
for p in ("/Cell/Arm", "/Cell/Cam"):
    sb.DefinePrim(p)
stage = Usd.Stage.Open(root)
print(len(stage.GetLayerStack(includeSessionLayers=False)), len(list(stage.Traverse())))
```

- **A.** 2 4
  - [오답 · 함정: 루트 레이어 빠뜨림] 루트 레이어도 레이어 스택의 첫 번째 레이어입니다. 서브레이어 두 개와 합쳐 3개가 됩니다.
- **B.** 3 5
  - [오답 · 함정: 레이어마다 따로 셈] /Cell/Arm을 두 번 센 결과입니다. 여러 레이어가 같은 경로에 오피니언을 내도 스테이지에서는 프림 하나입니다.
- **C.** 3 4 ✅
  - [정답] 세션 레이어를 뺀 레이어 스택은 루트, A, B로 3개입니다. /Cell/Arm은 두 레이어에 있어도 프림 하나로 합쳐지므로 Cell, Arm, Belt, Cam으로 4개입니다.
- **D.** 5 5
  - [오답 · 함정: 파일 수 = 프림 수] 파일 수와 물체 수를 같은 것으로 본 실수입니다. 레이어 수와 프림 수는 서로 관계없이 정해집니다.

<details><summary>종합 해설</summary>

정답: C. 레이어 3개, 합쳐진 프림 4개입니다.  
  
왜 그런가요?  
스테이지는 여러 레이어의 오피니언을 합친 결과입니다. 같은 경로를 여러 레이어가 정의해도 프림은 하나로 합쳐지고, 한 레이어에 프림이 여러 개 들어 있을 수도 있습니다. 그래서 파일 수와 프림 수는 따로 셉니다.  
  
기억 팁: 파일 수 ≠ 물체 수. 같은 경로는 하나의 프림.  
  
다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 2단계 '스테이지: 레이어를 합친 최종 장면', 6단계 '시험 포인트: 파일 수와 물체 수는 다르다'

</details>

### Q-D1-059 · 1.2 · Beginner · 이해 · doc-verified

Which of these properties on a robot gripper is a relationship rather than an attribute?

> 로봇 그리퍼의 다음 프로퍼티 중 어트리뷰트가 아니라 릴레이션십인 것은 무엇입니까?

- **A.** size, a double set to 0.04 / 0.04로 정한 double 값 size
  - [오답 · 함정: 값 = 릴레이션십] size는 타입이 있는 숫자 값을 담는 어트리뷰트입니다. 다른 대상을 가리키지 않습니다.
- **B.** material:binding, aimed at a Material / Material을 가리키는 material:binding ✅
  - [정답] material:binding은 메시가 쓸 재질 프림을 가리키는 릴레이션십입니다. 값을 담지 않고 다른 대상의 경로를 담습니다.
- **C.** xformOp:translate, a float3 position / float3 위치 값 xformOp:translate
  - [오답 · 함정: 위치 = 연결] 위치는 float3 값입니다. 값을 담으므로 어트리뷰트이고, 시간에 따라 바뀔 수도 있습니다.
- **D.** displayColor, a color3f array / color3f 배열인 displayColor
  - [오답 · 함정: 색 = 연결] 색은 타입이 정해진 배열 값입니다. 재질을 가리키는 것과 달리 값 자체를 담는 어트리뷰트입니다.

<details><summary>종합 해설</summary>

정답: B. material:binding은 릴레이션십입니다.  
  
왜 그런가요?  
어트리뷰트는 타입이 정해진 값을 담고, 릴레이션십은 다른 프림이나 프로퍼티를 가리키는 경로(타깃)를 담습니다. 재질 바인딩(material:binding)과 물리 조인트의 body0/body1이 대표적인 릴레이션십입니다.  
  
기억 팁: 값이면 어트리뷰트, 가리키면 릴레이션십.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### Q-D1-060 · 1.2 · Intermediate · 이해 · doc-verified

A camera rig must point at both its key light and its fill light at the same time. Can a single relationship hold both?

> 카메라 리그가 키 라이트와 필 라이트를 동시에 가리켜야 합니다. 릴레이션십 하나에 둘을 모두 담을 수 있습니까?

- **A.** Only if the two targets are time-sampled / 두 타깃을 타임 샘플로 둘 때만 가능하다
  - [오답 · 함정: 타임 샘플 필요] 릴레이션십은 타임 샘플을 가질 수 없습니다. 여러 타깃을 담는 데 시간 값은 필요하지 않습니다.
- **B.** No, so write both paths in one string / 불가능하다. 두 경로를 문자열 하나에 적는다
  - [오답 · 함정: 문자열로 대체] 릴레이션십은 타깃을 여러 개 가질 수 있습니다. 문자열에 적은 경로는 레퍼런스 때 바뀌지 않는 그냥 글자입니다.
- **C.** No, a second relationship is always required / 불가능하다. 릴레이션십을 하나 더 만들어야만 한다
  - [오답 · 함정: 타깃은 하나뿐] 두 개로 나눌 수는 있지만 반드시 그래야 하는 것은 아닙니다. 하나의 릴레이션십이 여러 타깃을 담습니다.
- **D.** Yes, it can have several targets / 가능하다. 타깃을 여러 개 둘 수 있다 ✅
  - [정답] 릴레이션십 하나는 여러 타깃을 가질 수 있습니다. rel lights = [</Rig/Key>, </Rig/Fill>]처럼 적습니다.

<details><summary>종합 해설</summary>

정답: D. 릴레이션십 하나에 타깃 여러 개를 둘 수 있습니다.  
  
왜 그런가요?  
릴레이션십은 다른 대상을 가리키는 경로를 담는 프로퍼티이며, 하나의 릴레이션십이 여러 타깃을 가질 수 있습니다. 단, 타임 샘플은 가질 수 없습니다.  
  
기억 팁: rel = 경로 목록. 여러 개 OK, 시간 변화는 X.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 3단계 '릴레이션십: 다른 대상을 가리키는 경로'

</details>

### Q-D1-061 · 1.2 · Intermediate · 분석 · doc-verified

An asset rooted at /Asset has a relationship that targets /Shared/Looks/Steel, outside /Asset. After the asset is referenced onto /World/Robot_01, what is the risk?

> /Asset이 루트인 에셋에 /Asset 바깥의 /Shared/Looks/Steel을 가리키는 릴레이션십이 있습니다. 이 에셋을 /World/Robot_01에 레퍼런스한 뒤 생길 수 있는 위험은 무엇입니까?

- **A.** The reference fails to load the whole asset at all / 레퍼런스가 에셋 전체를 아예 불러오지 못한다
  - [오답 · 함정: 로드 실패] 바깥을 가리키는 타깃이 있어도 레퍼런스 자체는 로드됩니다. 문제는 그 타깃 하나가 비어 있을 수 있다는 점입니다.
- **B.** The relationship turns into a string attribute / 릴레이션십이 문자열 어트리뷰트로 바뀐다
  - [오답 · 함정: 타입이 바뀜] 레퍼런스는 프로퍼티 종류를 바꾸지 않습니다. 릴레이션십은 레퍼런스 뒤에도 릴레이션십입니다.
- **C.** The target may not exist in the new scene / 새 장면에서 그 타깃이 없을 수 있다 ✅
  - [정답] 레퍼런스된 서브트리 밖을 가리키던 타깃은 새 위치에서 존재하지 않을 수 있습니다. 그래서 공개 에셋의 릴레이션십은 에셋 안쪽을 가리키게 설계합니다.
- **D.** The target gets copied in alongside the asset / 타깃 프림이 에셋과 함께 복사되어 들어온다
  - [오답 · 함정: 자동 복사] 레퍼런스는 지정한 프림 아래 서브트리만 가져옵니다. 서브트리 밖의 프림은 함께 따라오지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 서브트리 밖을 가리키는 타깃은 새 위치에서 없을 수 있습니다.  
  
왜 그런가요?  
릴레이션십 타깃은 레퍼런스 때 새 위치에 맞게 자동 변환(remap)됩니다. 그러나 레퍼런스된 서브트리 '밖'을 가리키던 타깃은 새 장면에 같은 프림이 없으면 비어 있게 됩니다.  
  
기억 팁: 에셋의 rel은 에셋 안쪽을 가리키게.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-062 · 1.2 · Advanced · 적용 · 심화 · code-verified

A library asset's /Asset/Arm has a relationship 'look' targeting /Asset/Looks/Steel. The asset is referenced onto /World/Robot_01. What does the code print?

> 라이브러리 에셋의 /Asset/Arm에 /Asset/Looks/Steel을 가리키는 릴레이션십 'look'이 있습니다. 이 에셋을 /World/Robot_01에 레퍼런스했습니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd
lib = Usd.Stage.CreateInMemory()
lib.DefinePrim("/Asset/Looks/Steel")
lib.DefinePrim("/Asset/Arm").CreateRelationship("look").SetTargets(["/Asset/Looks/Steel"])
lib.GetRootLayer().defaultPrim = "Asset"
shot = Usd.Stage.CreateInMemory()
shot.DefinePrim("/World/Robot_01").GetReferences().AddReference(lib.GetRootLayer().identifier)
print(shot.GetPrimAtPath("/World/Robot_01/Arm").GetRelationship("look").GetTargets()[0])
```

- **A.** /World/Robot_01/Looks/Steel ✅
  - [정답] 릴레이션십 타깃은 레퍼런스 때 새 위치에 맞게 바뀝니다. /Asset이 /World/Robot_01로 옮겨졌으므로 타깃도 그 아래 경로가 됩니다.
- **B.** /Asset/Looks/Steel
  - [오답 · 함정: 경로는 그대로] 문자열이라면 그대로 남겠지만 릴레이션십 타깃은 컴포지션 과정에서 새 위치로 바뀝니다. 원래 경로는 이 장면에 없습니다.
- **C.** /World/Looks/Steel
  - [오답 · 함정: 부모 기준 변환] 레퍼런스 대상 프림인 /World/Robot_01이 /Asset 자리를 대신합니다. /World 바로 아래로 옮겨지지 않습니다.
- **D.** /World/Robot_01/Asset/Looks/Steel
  - [오답 · 함정: 루트 이름 유지] defaultPrim인 /Asset 자체가 /World/Robot_01에 대응합니다. Asset이라는 이름이 경로 중간에 남지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 타깃은 /World/Robot_01/Looks/Steel로 바뀝니다.  
  
왜 그런가요?  
릴레이션십의 타깃 경로는 컴포지션 과정에서 의미가 유지됩니다. /Asset 안을 가리키던 타깃은 에셋이 /World/Robot_01로 레퍼런스되면 /World/Robot_01/... 아래로 자동 변환(remap)됩니다.  
  
기억 팁: 레퍼런스하면 rel 타깃도 따라 이사한다.  
  
다시 볼 곳: 레슨 「어트리뷰트와 릴레이션십」 5단계 '왜 문자열 대신 릴레이션십을 쓸까'

</details>

### Q-D1-063 · 1.3 · Beginner · 적용 · doc-verified

A client with no USD pipeline wants a single file holding the robot plus its textures to open on a tablet. Which format fits?

> USD 파이프라인이 없는 고객이 로봇과 텍스처를 한 파일에 담아 태블릿에서 열고 싶어 합니다. 어떤 포맷이 맞습니까?

- **A.** .usd layer with any encoding / 인코딩 무관한 .usd 레이어
  - [오답 · 함정: 범용 = 묶음] .usd는 텍스트나 바이너리 레이어를 담는 범용 확장자입니다. 여러 파일을 묶는 패키지 기능은 없습니다.
- **B.** .usda text layer / .usda 텍스트 레이어
  - [오답 · 함정: 텍스트 = 전달용] .usda는 사람이 읽는 텍스트 레이어입니다. 텍스처를 함께 묶어 주지 않으므로 파일 하나로 전달되지 않습니다.
- **C.** .usdc binary layer / .usdc 바이너리 레이어
  - [오답 · 함정: 바이너리 = 묶음] .usdc는 빠르고 작은 바이너리 레이어일 뿐입니다. 텍스처 같은 의존 파일은 따로 남습니다.
- **D.** .usdz package / .usdz 패키지 ✅
  - [정답] .usdz는 레이어와 텍스처 같은 의존 파일을 하나로 묶는 전달용 패키지입니다. 파이프라인 밖으로 보내는 마지막 단계에 알맞습니다.

<details><summary>종합 해설</summary>

정답: D. 레이어와 텍스처를 한 파일로 보내려면 .usdz입니다.  
  
왜 그런가요?  
.usdz는 여러 레이어와 텍스처를 하나로 묶은 압축하지 않은(zip stored) 패키지입니다. 작업용이 아니라 리뷰어나 고객에게 보내는 전달 단계에 씁니다.  
  
기억 팁: 배달 상자 = .usdz.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 4단계 '.usdz: 배달 상자, 작업 파일이 아니다'

</details>

### Q-D1-064 · 1.3 · Beginner · 적용 · doc-verified

The layout team keeps a small override layer in git, and reviewers read every change in the web diff view. Which encoding suits this layer best?

> 레이아웃 팀은 작은 오버라이드 레이어를 git에 두고, 리뷰어는 웹 diff 화면에서 변경을 한 줄씩 읽습니다. 이 레이어에 가장 알맞은 인코딩은 무엇입니까?

- **A.** .usdc, because it loads fastest / 가장 빨리 열리는 .usdc
  - [오답 · 함정: 속도 우선] .usdc는 대용량에 유리하지만 바이너리라 diff 화면에서 읽을 수 없습니다. 이 레이어는 작아서 속도 이점도 작습니다.
- **B.** .usda, readable text / 사람이 읽는 텍스트 .usda ✅
  - [정답] .usda는 사람이 읽을 수 있는 텍스트라 diff로 변경 줄을 비교하기 쉽습니다. 작은 레이아웃·오버라이드 레이어에 적합합니다.
- **C.** .usdz, so the diff stays small / diff가 작아지는 .usdz
  - [오답 · 함정: 패키지 = 작음] .usdz는 전달용 묶음 패키지입니다. 작업 중인 레이어를 리뷰하는 용도가 아니며 diff로 읽기도 어렵습니다.
- **D.** Any format, since git converts it / git이 바꿔 주므로 아무 포맷
  - [오답 · 함정: 도구가 변환] git은 USD 인코딩을 바꿔 주지 않습니다. 바이너리 파일은 diff 화면에서 내용이 보이지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 줄 단위 리뷰에는 .usda가 맞습니다.  
  
왜 그런가요?  
.usda는 학습, 디버깅, 코드 리뷰(diff), 작은 레이아웃·오버라이드 레이어에 적합합니다. .usdc는 용량이 작고 빠르지만 사람이 직접 읽기 어렵습니다.  
  
기억 팁: 읽고 비교할 파일 = .usda.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 1단계 '.usda: 사람이 읽는 텍스트'

</details>

### Q-D1-065 · 1.3 · Intermediate · 적용 · doc-verified

A studio wants to switch a heavy asset from text to binary encoding later without editing the 40 shots that reference it by file path. Which earlier choice makes this painless?

> 한 스튜디오가 무거운 에셋의 인코딩을 나중에 텍스트에서 바이너리로 바꾸려 합니다. 파일 경로로 이 에셋을 레퍼런스하는 샷 40개는 고치고 싶지 않습니다. 어떤 사전 선택이 이것을 쉽게 만듭니까?

- **A.** Naming it robot.usda and renaming later / robot.usda로 두고 나중에 이름 바꾸기
  - [오답 · 함정: 이름 변경 = 무료] 확장자를 .usdc로 바꾸면 경로가 달라져 샷 40개의 레퍼런스를 모두 고쳐야 합니다. 피하려던 일이 생깁니다.
- **B.** Packing the asset into a .usdz archive / 에셋을 .usdz 아카이브로 묶어 두기
  - [오답 · 함정: 패키지 = 유연] .usdz는 전달용 묶음이라 작업 중 인코딩 전환과 관계가 없습니다. 편집용 레이어로 쓰는 형식도 아닙니다.
- **C.** Naming it robot.usd from the start / 처음부터 robot.usd로 이름 짓기 ✅
  - [정답] .usd는 텍스트일 수도 바이너리일 수도 있는 범용 확장자입니다. 확장자를 바꾸지 않고 내부 인코딩을 바꿀 수 있어 참조 경로를 고칠 필요가 없습니다.
- **D.** Making the binary layer the strongest one / 바이너리 레이어를 가장 강하게 두기
  - [오답 · 함정: 포맷 = 강도] 포맷은 강도와 관계가 없습니다. 게다가 강도를 바꿔도 참조 경로 문제는 해결되지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 범용 확장자 .usd를 쓰면 경로를 그대로 둔 채 인코딩을 바꿀 수 있습니다.  
  
왜 그런가요?  
.usd 확장자는 파일 내용을 보고 인코딩을 판단합니다. 그래서 확장자를 그대로 둔 채 내부를 텍스트에서 바이너리로 바꿀 수 있고, 이 파일을 참조하는 다른 파일의 경로를 고칠 필요가 없습니다.  
  
기억 팁: 나중에 인코딩을 바꿀 파일 = .usd.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 3단계 '.usd: 내용을 보고 판단하는 범용 확장자'

</details>

### Q-D1-066 · 1.3 · Intermediate · 분석 · doc-verified

Two sublayers set the same attribute: fix.usda is listed first and base.usdc second. A colleague expects base.usdc to win because binary is 'the master format'. Which value wins?

> 두 서브레이어가 같은 어트리뷰트를 적었습니다. fix.usda가 먼저, base.usdc가 두 번째로 나열되어 있습니다. 동료는 바이너리가 '주 포맷'이니 base.usdc가 이긴다고 생각합니다. 어느 값이 이깁니까?

- **A.** fix.usda's, by its stack position / 스택 위치에 따라 fix.usda의 값 ✅
  - [정답] 어떤 오피니언이 이기는지는 레이어 스택에서의 위치가 정합니다. 먼저 나열된 fix.usda가 더 강하므로 그 값이 최종 값입니다.
- **B.** base.usdc's, as binary is stronger / 바이너리가 더 강하므로 base.usdc의 값
  - [오답 · 함정: 포맷 = 강도] 포맷(인코딩)은 강도에 아무 영향을 주지 않습니다. 바이너리라는 이유로 이기는 일은 없습니다.
- **C.** Neither; mixed formats raise an error / 둘 다 아니다. 포맷이 섞이면 오류가 난다
  - [오답 · 함정: 섞으면 오류] 한 레이어 스택에 .usda와 .usdc를 섞어 써도 문제없습니다. 오류 없이 강도 규칙대로 합쳐집니다.
- **D.** The two values get averaged together / 두 값의 평균이 최종 값이 된다
  - [오답 · 함정: 값 평균] OpenUSD는 오피니언을 평균 내지 않습니다. 강도 순서에서 가장 강한 오피니언 하나를 고릅니다.

<details><summary>종합 해설</summary>

정답: A. 강도는 스택 위치가 정하고, 포맷은 상관없습니다.  
  
왜 그런가요?  
.usda로 저장하든 .usdc로 저장하든 레이어가 담는 내용은 같습니다. 어떤 오피니언이 이기는지는 레이어 스택에서의 위치와 컴포지션 아크가 정하며, 포맷(인코딩)은 강도에 아무 영향을 주지 않습니다.  
  
기억 팁: 바이너리라서 강하다 = 틀린 말.  
  
다시 볼 곳: 레슨 「USD 파일 포맷: usda, usdc, usd, usdz」 6단계 '포맷은 강도와 관계없다'

</details>

### Q-D1-067 · 1.4 · Beginner · 기억 · doc-verified

Which schema domain covers DistantLight, DomeLight and RectLight?

> DistantLight, DomeLight, RectLight를 다루는 스키마 도메인은 무엇입니까?

- **A.** UsdShade / UsdShade(재질)
  - [오답 · 함정: 재질 = 조명] UsdShade는 재질, 셰이더, 재질 바인딩을 다룹니다. 조명 프림은 UsdLux에 속합니다.
- **B.** UsdLux / UsdLux(조명) ✅
  - [정답] UsdLux는 DistantLight, DomeLight, RectLight 같은 조명을 다루는 스키마 도메인입니다. 이름의 Lux가 빛을 뜻한다고 기억하면 쉽습니다.
- **C.** UsdGeom / UsdGeom(형상)
  - [오답 · 함정: 형상 = 조명] UsdGeom은 메시, Xform, 기본 도형, 카메라를 다룹니다. 조명 종류는 이 도메인에 없습니다.
- **D.** UsdSkel / UsdSkel(스켈레톤)
  - [오답 · 함정: 이름만 비슷] UsdSkel은 스켈레톤과 스키닝, 스켈레탈 애니메이션을 다룹니다. 조명과는 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: B. 조명 스키마는 UsdLux입니다.  
  
왜 그런가요?  
OpenUSD는 영역별 스키마 묶음을 제공합니다. UsdGeom은 형상, UsdShade는 재질, UsdLux는 조명, UsdSkel은 스켈레톤, UsdPhysics는 물리를 다룹니다.  
  
기억 팁: Lux = 빛 = 조명.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 2단계 '조명, 스켈레톤, 물리'

</details>

### Q-D1-068 · 1.4 · Intermediate · 이해 · doc-verified

A robot file carries UsdPhysics rigid bodies and joints. A partner opens it in a viewer that understands only UsdGeom. What should they expect?

> 로봇 파일에 UsdPhysics 리지드 바디와 조인트가 들어 있습니다. 협력사가 UsdGeom만 이해하는 뷰어로 이 파일을 엽니다. 무엇을 예상해야 합니까?

- **A.** The physics data is deleted on open / 열 때 물리 데이터가 삭제된다
  - [오답 · 함정: 무시 = 삭제] 무시하는 것과 지우는 것은 다릅니다. 데이터는 파일에 그대로 남아 있고 다른 툴에서는 쓰일 수 있습니다.
- **B.** The viewer runs the physics on its own / 뷰어가 스스로 물리를 계산해 돌린다
  - [오답 · 함정: 파일 = 실행] USD 파일은 데이터를 기술할 뿐입니다. 물리를 실행하려면 그 스키마를 이해하는 런타임이 필요합니다.
- **C.** The file refuses to open at all / 파일이 아예 열리지 않는다
  - [오답 · 함정: 모르면 실패] 모르는 스키마가 있어도 파일은 열립니다. 이해하는 부분만 쓰이고 나머지는 무시될 수 있습니다.
- **D.** Shapes appear; physics may be ignored / 형상은 보이고 물리는 무시될 수 있다 ✅
  - [정답] 스키마를 모르는 툴에서는 형상은 보이지만 물리 속성은 무시될 수 있습니다. 파일이 열린다고 동작까지 같지는 않습니다.

<details><summary>종합 해설</summary>

정답: D. 형상은 보이지만 물리 속성은 무시될 수 있습니다.  
  
왜 그런가요?  
USD는 물리 같은 동작을 '기술'만 하고, 실행은 그 스키마를 이해하는 런타임이 맡습니다. 그래서 UsdPhysics를 모르는 뷰어에서는 형상만 보이고 물리 속성은 쓰이지 않을 수 있습니다.  
  
기억 팁: 파일이 열린다 ≠ 동작이 같다.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-069 · 1.4 · Advanced · 분석 · doc-verified

A product manager says: 'Our USD file contains joint limits, so the robot will simulate identically in any USD app.' Which two conditions are actually needed for the same result?

> 제품 관리자가 '우리 USD 파일에 조인트 한계가 들어 있으니 어떤 USD 앱에서도 로봇이 똑같이 시뮬레이션된다'고 말합니다. 같은 결과를 얻으려면 실제로 어떤 두 조건이 필요합니까?

- **A.** Schema support and a runtime to run it / 스키마 이해와 그것을 실행할 런타임 ✅
  - [정답] 다른 앱에서 같은 결과를 얻으려면 그 스키마를 이해하고, 그 동작을 실행할 런타임이 있어야 합니다. 데이터만으로는 동작이 생기지 않습니다.
- **B.** The .usdc format and a fast GPU on site / .usdc 포맷과 현장의 빠른 GPU
  - [오답 · 함정: 포맷·성능 = 동작] 포맷과 하드웨어는 동작을 정하지 않습니다. 스키마를 읽고 실행하는 런타임이 없으면 물리는 돌지 않습니다.
- **C.** A matching file name and the same upAxis / 같은 파일 이름과 같은 upAxis
  - [오답 · 함정: 이름 = 호환] 파일 이름은 해석과 무관합니다. upAxis를 맞춰도 물리 스키마를 실행하는 기능이 생기지는 않습니다.
- **D.** Packing into .usdz and adding customData / .usdz로 묶고 customData를 추가하기
  - [오답 · 함정: 포장 = 실행] 패키징과 자유 기록은 전달과 메모를 위한 것입니다. 조인트를 실제로 움직이는 런타임을 대신하지 못합니다.

<details><summary>종합 해설</summary>

정답: A. 스키마를 이해하고 실행할 런타임이 있어야 합니다.  
  
왜 그런가요?  
USD 파일은 '이 조인트는 -90°~90°로 회전한다' 같은 데이터를 기술할 뿐입니다. 다른 애플리케이션에서 같은 결과를 얻으려면 (1) 해당 스키마를 이해하고 (2) 그 동작을 실행할 런타임이 있어야 합니다.  
  
기억 팁: USD = 악보, 런타임 = 연주자.  
  
다시 볼 곳: 레슨 「표현 가능한 데이터 영역: 기술(description)과 실행(behavior)」 4단계 '다른 앱에서 같은 결과를 얻으려면'

</details>

### Q-D1-070 · 1.5 · Beginner · 이해 · doc-verified

Applying an API schema such as PhysicsCollisionAPI to a Mesh prim does NOT change which of the following?

> Mesh 프림에 PhysicsCollisionAPI 같은 API 스키마를 적용해도 바뀌지 않는 것은 무엇입니까?

- **A.** The set of properties the prim offers / 프림이 제공하는 프로퍼티 묶음
  - [오답 · 함정: 기능 추가 없음] API 스키마는 프로퍼티 묶음을 추가하는 것이 목적입니다. 충돌 관련 프로퍼티가 새로 생깁니다.
- **B.** The prim's list of applied schemas / 프림에 적용된 스키마 목록
  - [오답 · 함정: 목록도 그대로] API 스키마를 적용하면 apiSchemas 목록에 그 이름이 추가됩니다. 이 목록은 바뀌는 쪽입니다.
- **C.** The prim's type name, Mesh / 프림의 타입 이름 Mesh ✅
  - [정답] API 스키마는 타입을 바꾸지 않고 기능을 덧붙입니다. 적용 뒤에도 GetTypeName()은 여전히 Mesh를 돌려줍니다.
- **D.** The prim's apiSchemas metadata field / 프림의 apiSchemas 메타데이터
  - [오답 · 함정: 메타데이터 불변] API 스키마는 prepend apiSchemas처럼 메타데이터로 적용됩니다. 그래서 이 필드가 바뀝니다.

<details><summary>종합 해설</summary>

정답: C. API 스키마를 적용해도 타입 이름은 그대로입니다.  
  
왜 그런가요?  
API 스키마는 프림의 타입을 바꾸지 않고 프로퍼티 묶음을 추가하며, apiSchemas 메타데이터로 적용됩니다. 그래서 메시이면서 충돌체가 될 수 있습니다.  
  
기억 팁: 직업(타입)은 그대로, 자격증(API)만 추가.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 6단계 '코드로 확인하기'

</details>

### Q-D1-071 · 1.5 · Intermediate · 이해 · doc-verified

A sensor prim needs two separately named collections, 'lidar' and 'visible'. Which kind of API schema supports this?

> 센서 프림에 'lidar'와 'visible'이라는 이름의 컬렉션 두 개가 따로 필요합니다. 어떤 종류의 API 스키마가 이것을 지원합니까?

- **A.** Single-apply, applied two times over / 단일 적용 API를 두 번 적용
  - [오답 · 함정: 단일 = 반복] 단일 적용 API는 한 번만 적용합니다. 이름을 구분해 여러 개 둘 수 없습니다.
- **B.** Multiple-apply, using instance names / 인스턴스 이름을 붙이는 다중 적용 ✅
  - [정답] 다중 적용 API는 인스턴스 이름을 붙여 여러 번 적용합니다. CollectionAPI:lidar와 CollectionAPI:visible처럼 쓸 수 있습니다.
- **C.** A second typed schema on the prim / 프림에 둘째 타입 스키마 추가
  - [오답 · 함정: 타입 두 개] 프림은 타입 스키마를 하나만 가집니다. 컬렉션을 늘리는 방법도 아닙니다.
- **D.** Two customData keys named after them / 두 이름으로 만든 customData 키
  - [오답 · 함정: 기록 = 기능] customData는 자유 기록일 뿐입니다. 툴이 이해하는 컬렉션 기능을 만들지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 이름을 붙여 여러 번 쓰는 것은 다중 적용 API입니다.  
  
왜 그런가요?  
단일 적용(single-apply) API는 한 번만 적용합니다(예: PhysicsRigidBodyAPI). 다중 적용(multiple-apply) API는 인스턴스 이름을 붙여 여러 번 적용합니다(예: CollectionAPI:lidar).  
  
기억 팁: 이름 붙여 여러 번 = 다중 적용.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 5단계 '단일 적용과 다중 적용'

</details>

### Q-D1-072 · 1.5 · Intermediate · 분석 · 심화 · code-verified

A crate is defined as a Cube, then PhysicsRigidBodyAPI is applied to it. What does the code print?

> 상자를 Cube로 정의한 뒤 PhysicsRigidBodyAPI를 적용했습니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd, UsdGeom, UsdPhysics
stage = Usd.Stage.CreateInMemory()
prim = UsdGeom.Cube.Define(stage, "/Crate").GetPrim()
UsdPhysics.RigidBodyAPI.Apply(prim)
print(prim.IsA(UsdGeom.Gprim), prim.IsA(UsdGeom.Mesh))
```

- **A.** False True
  - [오답 · 함정: 타입 혼동] Cube는 Mesh가 아니라 별도의 기본 도형 타입입니다. 두 값이 모두 반대로 나온 결과입니다.
- **B.** True True
  - [오답 · 함정: 강체 = 메시] API 스키마는 타입을 바꾸지 않습니다. Cube 프림이 Mesh가 되지는 않으므로 두 번째 값은 False입니다.
- **C.** False False
  - [오답 · 함정: API가 타입 지움] 강체 API를 적용해도 Cube라는 타입은 그대로입니다. Cube는 여전히 Gprim의 한 종류입니다.
- **D.** True False ✅
  - [정답] Cube는 형상 프림(Gprim)의 한 종류라서 Gprim 검사는 True입니다. Mesh 타입은 아니므로 False이며, API 스키마를 적용해도 타입은 그대로입니다.

<details><summary>종합 해설</summary>

정답: D. Cube는 Gprim이지만 Mesh는 아닙니다.  
  
왜 그런가요?  
타입 스키마는 프림이 '무엇인지'를 정합니다. IsA() 검사는 그 타입과 상위 타입을 확인하며, API 스키마는 타입을 바꾸지 않고 기능만 덧붙입니다.  
  
기억 팁: IsA = 타입 확인, API = 기능 추가.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 2단계 '타입 스키마(Typed / IsA): 프림이 무엇인지', 4단계 'API 스키마: 타입을 바꾸지 않고 기능 추가'

</details>

### Q-D1-073 · 1.5 · Advanced · 분석 · doc-verified

A vendor ships prims typed 'SssGripper' but shares no schema plugin. The studio converts the file from .usda to .usdc. What changes about how other tools interpret SssGripper?

> 협력사가 'SssGripper' 타입의 프림을 보냈지만 스키마 플러그인은 공유하지 않았습니다. 스튜디오는 파일을 .usda에서 .usdc로 변환합니다. 다른 툴이 SssGripper를 해석하는 방식은 어떻게 바뀝니까?

- **A.** The prims become plain Mesh prims / 프림이 일반 Mesh 프림으로 바뀐다
  - [오답 · 함정: 자동 대체] 변환은 타입 이름을 바꾸지 않습니다. 알 수 없는 타입은 Mesh로 바뀌지 않고 그대로 남습니다.
- **B.** Binary encoding registers the schema / 바이너리 인코딩이 스키마를 등록해 준다
  - [오답 · 함정: 변환 = 등록] 스키마 등록은 플러그인으로 이뤄집니다. 바이너리로 저장해도 툴이 새 타입을 알게 되지 않습니다.
- **C.** Nothing; tools must share the schema / 그대로다. 툴이 스키마를 공유해야 한다 ✅
  - [정답] 인코딩을 바꾼다고 없던 의미가 생기지는 않습니다. 모든 소비자 툴이 같은 스키마를 이해해야 데이터가 같은 뜻으로 해석됩니다.
- **D.** The vendor's tool behaviour is embedded / 협력사 툴의 동작이 파일에 담긴다
  - [오답 · 함정: 동작 내장] USD 파일은 데이터를 기술할 뿐 툴의 동작을 담지 않습니다. 인코딩과도 관계가 없습니다.

<details><summary>종합 해설</summary>

정답: C. 인코딩 변환은 스키마 의미를 만들어 주지 않습니다.  
  
왜 그런가요?  
스키마는 USD 데이터에 합의된 의미를 주는 설계도입니다. 모든 소비자(툴)가 같은 스키마를 이해해야 하며, usda에서 usdc로 인코딩을 바꾼다고 없던 의미가 생기지는 않습니다.  
  
기억 팁: 의미는 스키마 공유에서, 포맷 변환에서가 아니다.  
  
다시 볼 곳: 레슨 「스키마: 타입 스키마(IsA)와 API 스키마」 1단계 '스키마는 합의된 의미를 주는 설계도'

</details>

### Q-D1-074 · 1.6 · Beginner · 이해 · doc-verified

Which statement about an attribute's default value is correct?

> 어트리뷰트의 기본값에 대한 설명으로 옳은 것은 무엇입니까?

- **A.** It is time-independent, not frame 0's value / 시간과 무관하며 0프레임 값이 아니다 ✅
  - [정답] 기본값은 시간과 무관한 값이고 Usd.TimeCode.Default()로 질의하는 별도의 값입니다. 0프레임의 타임 샘플과는 다릅니다.
- **B.** It is the time sample stored at frame 0 / 0프레임에 저장된 타임 샘플이다
  - [오답 · 함정: 기본값 = 0프레임] 자주 틀리는 부분입니다. 기본값과 0프레임 샘플은 따로 작성되는 서로 다른 값입니다.
- **C.** It applies only inside start/endTimeCode / start/endTimeCode 범위 안에서만 쓰인다
  - [오답 · 함정: 범위 제한] 기본값만 있는 어트리뷰트는 재생 범위 밖의 시간으로 질의해도 그 값을 돌려줍니다. 범위 제한이 없습니다.
- **D.** It always beats time samples in any layer / 어느 레이어의 타임 샘플보다도 늘 우선한다
  - [오답 · 함정: 기본값 = 최강] 같은 레이어에 샘플이 있으면 숫자 시간 질의에는 샘플이 쓰입니다. 우선순위는 레이어 강도도 함께 봐야 합니다.

<details><summary>종합 해설</summary>

정답: A. 기본값은 시간과 무관한 별도의 값입니다.  
  
왜 그런가요?  
기본값(default)은 시간과 무관한 값이고, 타임 샘플은 특정 타임코드에서의 값입니다. '기본값 = 0프레임 값'이 아니며, 기본값은 Usd.TimeCode.Default()로 질의합니다.  
  
기억 팁: default ≠ frame 0.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 2단계 '기본값 ≠ 0프레임 값'

</details>

### Q-D1-075 · 1.6 · Intermediate · 적용 · 심화 · code-verified

A double3 attribute 'offset' on /Arm/Tip has time samples (0, 0, 0) at 0 and (10, 20, 0) at 10. What does the code print?

> /Arm/Tip의 double3 어트리뷰트 'offset'에 0에서 (0, 0, 0), 10에서 (10, 20, 0) 타임 샘플이 있습니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf, Gf
stage = Usd.Stage.CreateInMemory()
attr = stage.DefinePrim("/Arm/Tip").CreateAttribute("offset", Sdf.ValueTypeNames.Double3)
attr.Set(Gf.Vec3d(0, 0, 0), 0)
attr.Set(Gf.Vec3d(10, 20, 0), 10)
print(attr.Get(5))
```

- **A.** (10, 20, 0)
  - [오답 · 함정: 다음 값 선택] 샘플 사이에서 다음 샘플 값을 미리 쓰지 않습니다. 가운데 시간에는 가운데 값이 나옵니다.
- **B.** (0, 0, 0)
  - [오답 · 함정: 이전 값 유지] 이전 값 유지(held)는 string·bool처럼 보간할 수 없는 타입의 규칙입니다. double3는 선형 보간됩니다.
- **C.** (5, 10, 0) ✅
  - [정답] double 계열은 샘플 사이를 선형 보간합니다. 5는 0과 10의 가운데이므로 각 성분이 절반씩 움직여 (5, 10, 0)이 됩니다.
- **D.** (5, 5, 0)
  - [오답 · 함정: 성분 하나만 보간] 각 성분이 따로 보간됩니다. y 성분은 0에서 20 사이의 가운데인 10이 됩니다.

<details><summary>종합 해설</summary>

정답: C. 실수 벡터는 선형 보간되어 (5, 10, 0)입니다.  
  
왜 그런가요?  
샘플 사이의 값은 보간됩니다. double/float 계열은 기본적으로 선형 보간되고, string·token·bool·int처럼 보간할 수 없는 타입은 이전 값을 유지(held)합니다.  
  
기억 팁: 실수는 선형, 글자·정수는 유지.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 4단계 '샘플 사이의 값: 보간'

</details>

### Q-D1-076 · 1.6 · Intermediate · 적용 · doc-verified

A layer has time samples at timecodes 0 and 48 and does not author timeCodesPerSecond. How many seconds apart are the two samples?

> 레이어에 타임코드 0과 48의 타임 샘플이 있고 timeCodesPerSecond는 작성되지 않았습니다. 두 샘플은 몇 초 떨어져 있습니까?

- **A.** It cannot be known without the value / 그 값이 없으면 알 수 없다
  - [오답 · 함정: 값 없음 = 불명] 작성하지 않아도 정해진 기본값 24가 쓰입니다. 그래서 초로 계산할 수 있습니다.
- **B.** 48 seconds, one timecode per second / 타임코드 하나가 1초라서 48초
  - [오답 · 함정: 타임코드 = 초] 타임코드는 단위가 없는 숫자입니다. 초로 바꾸려면 timeCodesPerSecond로 나눠야 합니다.
- **C.** 1.6 seconds, at a default of 30 / 기본값 30 기준 1.6초
  - [오답 · 함정: 기본 30] 기본값은 30이 아니라 24입니다. 영상 프레임 수와 헷갈리기 쉬운 부분입니다.
- **D.** 2 seconds, at the default of 24 / 기본값 24 기준 2초 ✅
  - [정답] timeCodesPerSecond를 작성하지 않으면 기본 24입니다. 48 타임코드는 48 ÷ 24 = 2초입니다.

<details><summary>종합 해설</summary>

정답: D. 기본 24이므로 48 타임코드는 2초입니다.  
  
왜 그런가요?  
타임코드는 단위가 없는 숫자이며 timeCodesPerSecond(기본 24)로 초와 연결됩니다. startTimeCode/endTimeCode는 재생 범위를 설명하는 레이어 메타데이터입니다.  
  
기억 팁: 작성 안 하면 24 타임코드 = 1초.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 5단계 '타임코드와 초'

</details>

### Q-D1-077 · 1.6 · Advanced · 분석 · 심화 · code-verified

In a two-sublayer stack, the weak layer has angle samples 0.0 at 0 and 90.0 at 100. The strong layer has one sample, 30.0 at 50. What does the code print?

> 서브레이어 두 개의 스택에서 약한 레이어는 angle에 0에서 0.0, 100에서 90.0 샘플을 가집니다. 강한 레이어는 50에서 30.0 샘플 하나를 가집니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
root, strong, weak = (Sdf.Layer.CreateAnonymous() for _ in range(3))
root.subLayerPaths = [strong.identifier, weak.identifier]
stage = Usd.Stage.Open(root)
stage.SetEditTarget(weak)
attr = stage.DefinePrim("/Arm").CreateAttribute("angle", Sdf.ValueTypeNames.Double)
attr.Set(0.0, 0)
attr.Set(90.0, 100)
stage.SetEditTarget(strong)
attr.Set(30.0, 50)
print(attr.Get(0), attr.Get(100))
```

- **A.** 0.0 90.0
  - [오답 · 함정: 약한 샘플 사용] 강한 레이어에 샘플이 있으므로 약한 레이어의 샘플은 쓰이지 않습니다. 강도는 시간마다 따로 고르지 않습니다.
- **B.** 30.0 30.0 ✅
  - [정답] 강한 레이어에 타임 샘플이 있으면 그 샘플만 쓰고 약한 쪽 샘플과 섞지 않습니다. 샘플이 하나뿐이라 모든 시간에서 경계 값 30.0이 유지됩니다.
- **C.** 0.0 30.0
  - [오답 · 함정: 샘플 병합] 두 레이어의 샘플을 합쳐 읽은 결과입니다. OpenUSD는 강한 쪽 샘플만 쓰고 약한 쪽과 섞지 않습니다.
- **D.** 30.0 90.0
  - [오답 · 함정: 시간별 강도] 100에서 약한 레이어 샘플이 쓰일 것이라 본 실수입니다. 강한 쪽의 샘플 하나가 모든 시간을 맡습니다.

<details><summary>종합 해설</summary>

정답: B. 강한 쪽 샘플만 쓰므로 30.0, 30.0입니다.  
  
왜 그런가요?  
더 강한 레이어에 기본값만 있으면 약한 레이어의 타임 샘플은 가려지고, 강한 쪽에 타임 샘플이 있으면 그 샘플만 씁니다. 샘플 범위 밖에서는 경계 값이 유지됩니다.  
  
기억 팁: 강한 쪽 샘플이 있으면 약한 쪽 샘플은 통째로 무시.  
  
다시 볼 곳: 레슨 「기본값, 타임코드, 타임 샘플」 6단계 '강도와의 관계, 그리고 시뮬레이션과의 차이'

</details>

### Q-D1-078 · 1.7 · Beginner · 적용 · doc-verified

A lab wants to record, on a gripper prim, the name of the technician who calibrated it. No tool computes with this value and it never changes over time. Where should it go?

> 실험실에서 그리퍼 프림에 보정을 맡은 기술자 이름을 기록하려 합니다. 어떤 툴도 이 값으로 계산하지 않고 시간에 따라 바뀌지도 않습니다. 어디에 두어야 합니까?

- **A.** customData, under an agreed key / 팀이 합의한 키로 customData에 ✅
  - [정답] customData는 프로젝트 고유 기록을 팀이 합의한 키로 남기는 메타데이터입니다. 시간에 따라 변하지 않고 계산에 쓰이지 않는 정보에 알맞습니다.
- **B.** A time-sampled string attribute / 타임 샘플이 있는 string 어트리뷰트
  - [오답 · 함정: 시간 값 필요] 이 정보는 시간에 따라 바뀌지 않습니다. 타임 샘플을 둘 이유가 없고 기록 목적에는 customData가 더 맞습니다.
- **C.** The layer's defaultPrim field / 레이어의 defaultPrim 필드
  - [오답 · 함정: 아무 메타데이터] defaultPrim은 레퍼런스 때 기본 대상 프림을 정하는 필드입니다. 사람 이름을 적으면 컴포지션이 깨집니다.
- **D.** The prim's kind metadata value / 프림의 kind 메타데이터 값
  - [오답 · 함정: kind = 메모] kind는 component, assembly 같은 모델 계층을 뜻합니다. 자유 메모를 적는 칸이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 계산에 쓰지 않는 고정 기록은 customData에 둡니다.  
  
왜 그런가요?  
프로젝트 고유 주석은 customData에 팀이 합의한 키로 기록합니다. 시간에 따라 변하지 않고 어떤 툴도 계산에 쓰지 않는 정보(예: 보정 담당자 이름)에 알맞습니다.  
  
기억 팁: 팀 메모 = customData.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### Q-D1-079 · 1.7 · Beginner · 기억 · doc-verified

A supplier's robot appears 100 times too large in a meters-based scene, and its layer has no metersPerUnit. What does UsdGeom assume when metersPerUnit is unauthored?

> 협력사 로봇이 미터 기준 장면에서 100배 크게 보이고, 그 레이어에는 metersPerUnit이 없습니다. metersPerUnit이 작성되지 않으면 UsdGeom은 무엇으로 가정합니까?

- **A.** No unit, so loading stops with an error / 단위가 없어 로딩이 오류로 멈춘다
  - [오답 · 함정: 없음 = 오류] 작성하지 않아도 오류 없이 폴백 값으로 해석됩니다. 그래서 단위 문제가 조용히 숨어 있기 쉽습니다.
- **B.** 1.0, so one unit is a meter / 1.0, 즉 1단위 = 1미터
  - [오답 · 함정: 기본 = 미터] 폴백은 1.0이 아닙니다. 미터를 쓰려면 metersPerUnit = 1을 직접 작성해야 합니다.
- **C.** 0.001, so one unit is a millimeter / 0.001, 즉 1단위 = 1밀리미터
  - [오답 · 함정: CAD 단위 가정] 밀리미터는 CAD에서 흔하지만 UsdGeom 폴백 값은 아닙니다. 폴백은 센티미터입니다.
- **D.** 0.01, so one unit is a centimeter / 0.01, 즉 1단위 = 1센티미터 ✅
  - [정답] metersPerUnit을 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 센티미터입니다. 미터 단위로 만든 데이터가 이렇게 해석되면 크기가 어긋납니다.

<details><summary>종합 해설</summary>

정답: D. 작성하지 않으면 0.01(센티미터)입니다.  
  
왜 그런가요?  
metersPerUnit은 1단위가 몇 미터인지 정하는 레이어 메타데이터입니다. 작성하지 않으면 UsdGeom 폴백은 0.01, 즉 센티미터이며, 값이 틀리면 로봇이 100배 크게 보일 수 있습니다.  
  
기억 팁: 단위 미작성 = 센티미터.  
  
다시 볼 곳: 레슨 「메타데이터」 3단계 '메타데이터는 단순한 주석이 아니다'

</details>

### Q-D1-080 · 1.7 · Intermediate · 분석 · doc-verified

A team writes customData = {approved: true} on finished assets and expects unapproved assets to be blocked from loading. What is wrong with this plan?

> 한 팀이 완성된 에셋에 customData = {approved: true}를 적고, 승인되지 않은 에셋은 로딩이 막힐 것이라고 기대합니다. 이 계획의 문제는 무엇입니까?

- **A.** The key must be 'Approved' in capitals / 키를 대문자 'Approved'로 써야 한다
  - [오답 · 함정: 철자 문제] 철자를 바꿔도 결과는 같습니다. customData는 어떤 키든 기록만 하고 동작을 강제하지 않습니다.
- **B.** customData records; it enforces nothing / customData는 기록일 뿐 강제하지 않는다 ✅
  - [정답] customData에 approved: true를 적어도 실제 승인 절차나 접근 제어가 강제되지는 않습니다. 막으려면 별도의 검사나 파이프라인 단계가 필요합니다.
- **C.** customData must be time-sampled to work / customData는 타임 샘플이어야 동작한다
  - [오답 · 함정: 시간 값 필요] 메타데이터는 타임 샘플을 가질 수 없습니다. 게다가 시간 값이 있다고 강제 기능이 생기지도 않습니다.
- **D.** It only works when stored as .usdc / .usdc로 저장할 때만 동작한다
  - [오답 · 함정: 포맷 의존] 포맷은 메타데이터의 의미를 바꾸지 않습니다. 어느 포맷이든 customData는 기록입니다.

<details><summary>종합 해설</summary>

정답: B. customData는 기록이고 승인을 강제하지 않습니다.  
  
왜 그런가요?  
customData는 팀이 합의한 키로 남기는 자유 기록입니다. approved: true를 적는다고 실제 승인 절차나 접근 제어가 강제되지는 않으므로, 차단이 필요하면 검증 단계를 따로 둡니다.  
  
기억 팁: 적어 두는 것 ≠ 막는 것.  
  
다시 볼 곳: 레슨 「메타데이터」 5단계 '프로젝트 고유 기록은 customData'

</details>

### Q-D1-081 · 1.7 · Intermediate · 이해 · doc-verified

A planner sets active = false on /Cell/OldFixture in a stronger layer. A week later they want it back. What happened to its authored opinions and its child prims?

> 계획 담당자가 더 강한 레이어에서 /Cell/OldFixture에 active = false를 지정했습니다. 일주일 뒤 이것을 되돌리려 합니다. 이 프림에 적힌 오피니언과 자식 프림은 어떻게 되었습니까?

- **A.** Only the parent left; children stay visible / 부모만 빠지고 자식 프림은 계속 보인다
  - [오답 · 함정: 자식 유지] 비활성 프림은 그 아래 자식까지 스테이지에서 빠집니다. 자식만 남아 보이지 않습니다.
- **B.** They were deleted from every layer / 모든 레이어에서 완전히 삭제되었다
  - [오답 · 함정: 비활성 = 삭제] 비활성화는 삭제가 아닙니다. 다른 레이어에 적힌 오피니언은 그대로 남아 있습니다.
- **C.** They remain; set active true to restore / 남아 있다. active를 true로 복구 ✅
  - [정답] active = false인 프림은 자식까지 스테이지에서 빠지지만 적어 둔 오피니언은 지워지지 않습니다. 다시 true로 바꾸면 자식과 함께 돌아옵니다.
- **D.** They must be re-imported from the source / 원본 파일에서 처음부터 다시 가져와야 한다
  - [오답 · 함정: 복구 = 재작업] 오피니언이 남아 있으므로 다시 가져올 필요가 없습니다. active 값만 바꾸면 됩니다.

<details><summary>종합 해설</summary>

정답: C. 비활성화는 되돌릴 수 있고 오피니언은 남아 있습니다.  
  
왜 그런가요?  
active는 프림 메타데이터입니다. active = false로 지정한 프림은 그 아래 자식까지 스테이지에서 빠지지만, 적어 둔 오피니언은 지워지지 않아 다시 true로 바꾸면 돌아옵니다.  
  
기억 팁: active false = 잠시 빼기, 지우기 아님.  
  
다시 볼 곳: 레슨 「메타데이터」 2단계 '프림과 프로퍼티 메타데이터'

</details>

## D2 (26문항)

### Q-D2-053 · 2.1 · Beginner · 기억 · doc-verified

Sublayers, references, payloads and variant sets are each a different way of combining scene description. What is each of these methods called?

> 서브레이어, 레퍼런스, 페이로드, 배리언트 세트는 씬 데이터를 합치는 서로 다른 방법입니다. 이 방법 하나하나를 무엇이라고 부릅니까?

- **A.** A render delegate / 렌더 델리게이트
  - [오답 · 함정: 아크 = 렌더러] 렌더 델리게이트는 Hydra에서 이미지를 그리는 렌더러 부분입니다. 컴포지션과는 다른 단계입니다.
- **B.** A schema domain / 스키마 도메인
  - [오답 · 함정: 아크 = 스키마] 스키마 도메인은 UsdGeom, UsdLux 같은 데이터 영역 묶음입니다. 레이어를 합치는 방법이 아닙니다.
- **C.** A composition arc / 컴포지션 아크 ✅
  - [정답] 여러 레이어의 오피니언을 합치는 방법 하나하나를 컴포지션 아크라고 부릅니다. 서브레이어, 레퍼런스, 페이로드, 배리언트 세트가 모두 아크입니다.
- **D.** A metadata field / 메타데이터 필드
  - [오답 · 함정: 아크 = 메모] 레퍼런스 목록은 프림 메타데이터에 적히지만 방법 자체의 이름은 아닙니다. 합치는 방법은 컴포지션 아크라고 부릅니다.

<details><summary>종합 해설</summary>

정답: C. 합치는 방법 하나하나가 컴포지션 아크입니다.  
  
왜 그런가요?  
컴포지션은 여러 레이어에 흩어진 오피니언을 규칙에 따라 합쳐 하나의 스테이지를 만드는 기능이고, 합치는 방법 하나하나를 컴포지션 아크라고 부릅니다.  
  
기억 팁: 합치는 방법 = 아크.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 1단계 '컴포지션이란'

</details>

### Q-D2-054 · 2.1 · Intermediate · 적용 · doc-verified

In a .usda file, a prim must pull in /Library/Bolt, which lives in that same file. Which metadata line does this?

> 어떤 .usda 파일에서 프림이 같은 파일 안에 있는 /Library/Bolt를 가져와야 합니다. 어떤 메타데이터 줄이 이 일을 합니까?

- **A.** prepend references = </Library/Bolt> ✅
  - [정답] 같은 파일 안의 프림을 레퍼런스할 때는 파일 경로(@...@) 없이 </Library/Bolt>처럼 프림 경로만 씁니다. 레퍼런스는 프림 메타데이터로 적습니다.
- **B.** prepend references = @/Library/Bolt@
  - [오답 · 함정: 프림 경로를 파일처럼] @...@ 사이는 파일 경로 자리입니다. 프림 경로를 넣으면 그런 파일을 찾으려다 실패합니다.
- **C.** rel bolt = </Library/Bolt>
  - [오답 · 함정: rel = 레퍼런스] rel은 다른 대상을 가리키는 릴레이션십입니다. 대상 프림의 내용을 가져와 합성하지 않습니다.
- **D.** subLayers = [</Library/Bolt>]
  - [오답 · 함정: 서브레이어 = 가져오기] subLayers는 레이어 파일을 통째로 겹쳐 쌓는 목록입니다. 프림 하나를 가져오는 방법이 아닙니다.

<details><summary>종합 해설</summary>

정답: A. 같은 파일 프림은 references = </경로>로 가져옵니다.  
  
왜 그런가요?  
USDA에서는 프림의 메타데이터 괄호 안에 prepend references = @./robot.usda@처럼 적습니다. 같은 파일 안의 프림을 가져올 때는 파일 경로 없이 </Library/Bolt>만 씁니다. 레퍼런스는 rel이나 subLayers로 적지 않습니다.  
  
기억 팁: @파일@ 은 다른 파일, </경로> 만 있으면 같은 파일.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 6단계 'USDA에서 레퍼런스를 적는 법'

</details>

### Q-D2-055 · 2.1 · Intermediate · 기억 · doc-verified

Which composition arc makes an already composed prim appear at a different path in the scene?

> 이미 컴포지션된 프림이 장면의 다른 경로에 보이도록 옮기는 컴포지션 아크는 무엇입니까?

- **A.** Specializes / 스페셜라이즈(Specializes)
  - [오답 · 함정: 약한 기본값 = 이동] 스페셜라이즈는 덮어쓸 수 있는 기본값을 전파하는 가장 약한 아크입니다. 경로를 옮기지 않습니다.
- **B.** Relocates / 리로케이트(Relocates) ✅
  - [정답] 리로케이트는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다. 최신 USD에서 강도 순서에 E로 추가되었습니다.
- **C.** Inherits / 인헤릿(Inherits)
  - [오답 · 함정: 클래스 = 이동] 인헤릿은 클래스 프림의 오피니언을 여러 프림에 전파합니다. 프림을 다른 경로로 옮기는 기능은 아닙니다.
- **D.** Sublayers / 서브레이어(Sublayers)
  - [오답 · 함정: 겹치기 = 이동] 서브레이어는 같은 경로에 오피니언을 겹쳐 쌓습니다. 프림을 새 경로로 옮겨 보이게 하지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 경로를 옮겨 보이게 하는 아크는 리로케이트입니다.  
  
왜 그런가요?  
인헤릿과 스페셜라이즈는 클래스 역할의 프림에 작성한 오피니언을 전파하고, 리로케이트(Relocates)는 컴포지션된 프림의 경로를 다른 위치로 옮겨 보이게 합니다.  
  
기억 팁: Relocate = 이사.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 5단계 '인헤릿·스페셜라이즈·리로케이트'

</details>

### Q-D2-056 · 2.1 · Advanced · 분석 · doc-verified

A robot asset referenced into a cell contains a payload for its heavy mesh and a variant set for grippers. A reviewer says this is invalid because 'a prim can use only one composition arc'. Who is right?

> 셀에 레퍼런스한 로봇 에셋 안에 무거운 메시용 페이로드와 그리퍼용 배리언트 세트가 들어 있습니다. 리뷰어는 '프림은 컴포지션 아크를 하나만 쓸 수 있다'며 잘못된 구조라고 말합니다. 누가 맞습니까?

- **A.** Neither; payloads can't hold variants / 둘 다 틀렸다. 페이로드에는 배리언트 불가
  - [오답 · 함정: 조합 금지] 배리언트와 페이로드는 서로 안에 넣거나 함께 둘 수 있습니다. 조합을 막는 규칙은 없습니다.
- **B.** The reviewer; flatten the asset first / 리뷰어가 맞다. 먼저 평탄화해야 한다
  - [오답 · 함정: 아크는 하나만] 아크 개수 제한은 없습니다. 평탄화하면 배리언트 대안과 로드 제어까지 사라져 오히려 기능을 잃습니다.
- **C.** The reviewer; use one sublayer per arc / 리뷰어가 맞다. 아크마다 서브레이어로
  - [오답 · 함정: 아크 = 레이어] 아크마다 레이어를 나눌 이유가 없습니다. 한 에셋 안에서 여러 아크가 함께 동작합니다.
- **D.** The design; arcs can be combined / 설계가 맞다. 아크는 조합해 쓴다 ✅
  - [정답] 컴포지션 메커니즘은 함께 쓸 수 있습니다. 레퍼런스한 에셋 안에 페이로드와 배리언트 세트가 들어 있는 것은 흔한 구조입니다.

<details><summary>종합 해설</summary>

정답: D. 아크는 조합해서 씁니다.  
  
왜 그런가요?  
서브레이어, 레퍼런스, 페이로드, 배리언트 세트 같은 메커니즘은 함께 쓸 수 있습니다. 예를 들어 레퍼런스한 로봇 에셋 내부에 페이로드(무거운 메시)와 배리언트 세트(그리퍼 종류)가 들어 있을 수 있습니다.  
  
기억 팁: 요구사항마다 아크 하나씩, 겹쳐 써도 된다.  
  
다시 볼 곳: 레슨 「컴포지션 메커니즘 개요」 7단계 '아크는 조합해서 쓴다'

</details>

### Q-D2-057 · 2.2 · Beginner · 이해 · doc-verified

Two sublayers disagree on a value, and safety.usda was re-saved more recently than layout.usda. Does the newer save make its opinion stronger?

> 두 서브레이어가 한 값에 대해 서로 다른 오피니언을 가졌고, safety.usda가 layout.usda보다 더 최근에 다시 저장되었습니다. 최근 저장 때문에 그 오피니언이 더 강해집니까?

- **A.** No; only structure decides / 아니다. 저장 시각이 아니라 구조가 정한다 ✅
  - [정답] 강도는 '어디에, 어떤 방식으로 연결되었는가'로 정해집니다. 저장 시각이나 파일 이름과는 무관합니다.
- **B.** Yes; the latest save always wins / 그렇다. 가장 최근 저장이 늘 이긴다
  - [오답 · 함정: 최신 = 강함] 저장 시각은 강도 판단에 쓰이지 않습니다. 같은 구조라면 다시 저장해도 결과가 바뀌지 않습니다.
- **C.** Yes, if the name sorts first / 이름이 알파벳순으로 앞서면 그렇다
  - [오답 · 함정: 이름순 = 강도] 파일 이름의 순서도 강도와 무관합니다. 서브레이어 목록에 적힌 순서가 기준입니다.
- **D.** Only if both layers are .usdc / 두 레이어가 모두 .usdc일 때만 그렇다
  - [오답 · 함정: 포맷 조건] 포맷 역시 강도와 관계없습니다. 저장 시각과 포맷 모두 결과에 영향을 주지 않습니다.

<details><summary>종합 해설</summary>

정답: A. 강도는 구조로 정해지며 저장 시각과 무관합니다.  
  
왜 그런가요?  
같은 값에 오피니언이 여러 개면 가장 강한 하나가 최종 값이 됩니다. 강도는 레이어 스택에서의 위치와 아크 종류로 정해지며 저장 시각이나 파일 이름과는 무관합니다.  
  
기억 팁: 다시 저장해도 강도는 그대로.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 핵심 먼저: 3줄 요약

</details>

### Q-D2-058 · 2.2 · Intermediate · 적용 · 심화 · code-verified

/Cell/R1 references a robot asset whose speed is 1.5 and also inherits from the class prim /_Robot, whose speed is 0.5. There is no local opinion. What does the code print?

> /Cell/R1은 speed가 1.5인 로봇 에셋을 레퍼런스하고, speed가 0.5인 클래스 프림 /_Robot을 인헤릿합니다. 로컬 오피니언은 없습니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
lib = Usd.Stage.CreateInMemory()
lib.DefinePrim("/Robot").CreateAttribute("speed", Sdf.ValueTypeNames.Double).Set(1.5)
stage = Usd.Stage.CreateInMemory()
stage.CreateClassPrim("/_Robot").CreateAttribute("speed", Sdf.ValueTypeNames.Double).Set(0.5)
r1 = stage.DefinePrim("/Cell/R1")
r1.GetReferences().AddReference(lib.GetRootLayer().identifier, "/Robot")
r1.GetInherits().AddInherit("/_Robot")
print(r1.GetAttribute("speed").Get())
```

- **A.** 2.0
  - [오답 · 함정: 값 합산] OpenUSD는 오피니언을 더하지 않습니다. 가장 강한 오피니언 하나만 최종 값이 됩니다.
- **B.** 1.5
  - [오답 · 함정: 레퍼런스 = 원본 우선] 가져온 에셋의 값이 원본이라 이긴다고 본 실수입니다. 강도 순서에서 R은 I보다 약합니다.
- **C.** 0.5 ✅
  - [정답] LIVRPS에서 인헤릿(I)은 레퍼런스(R)보다 강합니다. 로컬 값이 없으므로 클래스 프림의 0.5가 이깁니다.
- **D.** None
  - [오답 · 함정: 충돌 = 값 없음] 오피니언이 서로 달라도 값이 사라지지 않습니다. 강도 규칙으로 하나를 고릅니다.

<details><summary>종합 해설</summary>

정답: C. I가 R보다 강하므로 0.5입니다.  
  
왜 그런가요?  
아크끼리는 LIVRPS 순서로 비교합니다. 로컬(L) > 인헤릿(I) > 배리언트(V) > 레퍼런스(R) > 페이로드(P) > 스페셜라이즈(S)이며, 값을 합치거나 평균내지 않습니다.  
  
기억 팁: 회사 표준(I)이 납품 원본(R)을 이긴다.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS'

</details>

### Q-D2-059 · 2.2 · Intermediate · 기억 · doc-verified

In the LIVERPS form of the strength order, what does the letter E stand for, and where does it sit?

> 강도 순서를 LIVERPS로 쓸 때 E는 무엇을 뜻하며 어디에 위치합니까?

- **A.** External layers, at the very end / 외부 레이어, 맨 끝
  - [오답 · 함정: E = 외부] 외부 파일이라는 이유로 따로 순서가 생기지 않습니다. 가장 약한 칸은 여전히 S입니다.
- **B.** Edit target, right after L / 편집 대상, L 바로 다음
  - [오답 · 함정: E = 편집 대상] 편집 대상은 오피니언을 기록할 레이어를 정하는 API 개념입니다. 강도 순서의 아크가 아닙니다.
- **C.** Expressions, right before S / 표현식, S 바로 앞
  - [오답 · 함정: E = 표현식] 강도 순서에 표현식이라는 칸은 없습니다. E는 V와 R 사이에 들어간 리로케이트입니다.
- **D.** Relocates, between V and R / 리로케이트, V와 R 사이 ✅
  - [정답] 최신 OpenUSD는 V와 R 사이에 리로케이트(Relocates, E)를 넣어 LIVERPS라고도 씁니다. 시험에서는 두 표기가 모두 보일 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. E는 리로케이트이며 V와 R 사이에 들어갑니다.  
  
왜 그런가요?  
LIVRPS는 로컬, 인헤릿, 배리언트, 레퍼런스, 페이로드, 스페셜라이즈 순서입니다. 최신 OpenUSD는 V와 R 사이에 리로케이트(Relocates, E)를 넣어 LIVERPS라고도 씁니다.  
  
기억 팁: LIV-E-RPS: 배리언트 다음 이사(E).  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 참고: LIVERPS

</details>

### Q-D2-060 · 2.2 · Advanced · 분석 · 심화 · code-verified

Inside the referenced asset, the root layer sets reach = 2.0 and its sublayer sets 5.0. The shot prim also has a payload whose layer sets 9.0, and there is no local opinion. What does the code print?

> 레퍼런스된 에셋 안에서 루트 레이어는 reach = 2.0, 그 서브레이어는 5.0을 적었습니다. 샷 프림에는 9.0을 적은 레이어를 가리키는 페이로드도 있고 로컬 오피니언은 없습니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd, Sdf
asset, detail, heavy = (Sdf.Layer.CreateAnonymous() for _ in range(3))
asset.subLayerPaths = [detail.identifier]
a = Usd.Stage.Open(asset)
a.SetEditTarget(detail)
a.DefinePrim("/Bot").CreateAttribute("reach", Sdf.ValueTypeNames.Double).Set(5.0)
a.SetEditTarget(asset)
a.GetPrimAtPath("/Bot").GetAttribute("reach").Set(2.0)
h = Usd.Stage.Open(heavy)
h.DefinePrim("/Bot").CreateAttribute("reach", Sdf.ValueTypeNames.Double).Set(9.0)
shot = Usd.Stage.CreateInMemory()
bot = shot.DefinePrim("/Cell/Bot")
bot.GetReferences().AddReference(asset.identifier, "/Bot")
bot.GetPayloads().AddPayload(heavy.identifier, "/Bot")
print(bot.GetAttribute("reach").Get())
```

- **A.** 5.0
  - [오답 · 함정: 서브레이어 우선] 에셋 안에서는 포함하는 쪽인 루트 레이어가 서브레이어보다 강합니다. 그래서 5.0은 에셋 안에서 이미 집니다.
- **B.** 2.0 ✅
  - [정답] 안쪽부터 판단합니다. 에셋 안에서는 루트 레이어가 서브레이어보다 강해 2.0이 이기고, 바깥에서는 그 에셋 전체가 R 한 칸이 되어 P(9.0)보다 강합니다.
- **C.** 9.0
  - [오답 · 함정: 페이로드 우선] 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다. 로드되어 있어도 레퍼런스 값을 이기지 못합니다.
- **D.** None
  - [오답 · 함정: 충돌 = 없음] 충돌이 있어도 값은 사라지지 않습니다. 가장 강한 오피니언 하나가 최종 값이 됩니다.

<details><summary>종합 해설</summary>

정답: B. 에셋 안 승자 2.0이 R이 되어 P를 이깁니다.  
  
왜 그런가요?  
레퍼런스로 가져온 에셋 안에도 자기만의 레이어 스택이 있습니다. 먼저 에셋 안에서 승자를 정하고, 바깥에서는 그 에셋 전체를 'R' 한 칸으로 봅니다. 강도 순서에서 P는 R보다 약합니다.  
  
기억 팁: 안쪽 먼저, 그다음 LIVRPS.  
  
다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계 '두 번째 순서: 아크끼리 비교하는 LIVRPS', 5단계 '고급: 아크 안에 또 아크가 있을 때'

</details>

### Q-D2-061 · 2.3 · Beginner · 적용 · doc-verified

When the plant standard changes, every safety sign prim in the factory scene must switch color together from one edit. Which arc fits?

> 공장 표준이 바뀌면 공장 장면의 모든 안전 표지 프림이 한 번의 편집으로 함께 색을 바꿔야 합니다. 어떤 아크가 맞습니까?

- **A.** Inherits from a class prim / 클래스 프림을 인헤릿 ✅
  - [정답] 같은 종류의 모든 프림에 한 번에 수정 사항을 전파하는 요구는 인헤릿입니다. 클래스 프림 하나를 고치면 이를 인헤릿한 표지가 모두 바뀝니다.
- **B.** A payload on every sign / 표지마다 페이로드
  - [오답 · 함정: 지연 로드 = 전파] 페이로드는 무거운 데이터를 필요할 때 불러오는 아크입니다. 수정 사항을 일괄 전파하지 않습니다.
- **C.** A variant set on every sign / 표지마다 배리언트 세트
  - [오답 · 함정: 대안 = 전파] 배리언트는 대안 중 하나를 고르는 기능입니다. 표지마다 선택을 따로 바꿔야 해 한 번의 편집이 되지 않습니다.
- **D.** A new sublayer for every sign / 표지마다 새 서브레이어
  - [오답 · 함정: 레이어 = 전파] 표지마다 레이어를 만들면 오히려 편집할 곳이 늘어납니다. 일괄 전파는 클래스 프림의 몫입니다.

<details><summary>종합 해설</summary>

정답: A. 일괄 전파는 인헤릿입니다.  
  
왜 그런가요?  
요구사항의 핵심 동사를 찾습니다. '모든 같은 종류 프림에 한 번에 수정 사항 전파'는 인헤릿(클래스 프림)이고, '덮어쓸 수 있는 기본값'은 스페셜라이즈입니다.  
  
기억 팁: 한 번에 전부 = 인헤릿.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-062 · 2.3 · Beginner · 적용 · doc-verified

The lighting, layout and animation teams all need to edit the same /World scene paths at the same time, each in their own file. Which arc fits?

> 조명, 레이아웃, 애니메이션 팀이 모두 같은 /World 장면 경로를 동시에, 각자 자기 파일에서 편집해야 합니다. 어떤 아크가 맞습니까?

- **A.** Specializes from a team class / 팀 클래스를 스페셜라이즈
  - [오답 · 함정: 기본값 = 분업] 스페셜라이즈는 덮어쓸 수 있는 기본값을 주는 가장 약한 아크입니다. 팀 분업 구조가 아닙니다.
- **B.** References to a copy of /World / /World 복사본을 레퍼런스
  - [오답 · 함정: 복사 = 분업] 복사본을 레퍼런스하면 팀마다 다른 장면을 고치게 됩니다. 같은 경로에 오피니언을 겹치는 구조가 아닙니다.
- **C.** A variant set with one per team / 팀마다 하나씩 둔 배리언트 세트
  - [오답 · 함정: 팀 = 대안] 배리언트는 한 번에 하나만 선택됩니다. 세 팀의 작업이 동시에 합쳐져야 하는 요구와 맞지 않습니다.
- **D.** Sublayers, one layer per team / 팀별 레이어를 쌓는 서브레이어 ✅
  - [정답] 여러 팀이 같은 씬 경로에 각자 작업하는 요구는 서브레이어입니다. 팀마다 자기 레이어에만 쓰고 씬 파일이 레이어들을 쌓습니다.

<details><summary>종합 해설</summary>

정답: D. 같은 경로를 팀별로 나눠 작업하면 서브레이어입니다.  
  
왜 그런가요?  
'여러 팀이 같은 씬 경로에 각자 작업'하라는 요구는 서브레이어(팀별 레이어)입니다. 서브레이어는 같은 경로에 오피니언을 겹쳐 쌓고, 위에 있는 레이어가 더 강합니다.  
  
기억 팁: 분업 = 서브레이어.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 4단계 '여러 팀이 같은 씬 경로에 각자 작업 → 서브레이어'

</details>

### Q-D2-063 · 2.3 · Intermediate · 적용 · doc-verified

A material library should supply a default roughness that any shot, variant or referenced asset can override without special tricks. Which arc expresses that intent?

> 재질 라이브러리가 기본 거칠기 값을 제공하되, 어떤 샷이나 배리언트, 레퍼런스된 에셋도 특별한 조치 없이 덮어쓸 수 있어야 합니다. 이 의도를 나타내는 아크는 무엇입니까?

- **A.** Local opinions / 로컬 오피니언
  - [오답 · 함정: 직접 쓰기] 로컬 오피니언은 가장 강한 칸입니다. 덮어쓸 수 있는 기본값과 정반대입니다.
- **B.** Inherits / 인헤릿
  - [오답 · 함정: 전파 = 기본값] 인헤릿은 레퍼런스나 배리언트보다 강합니다. 레퍼런스된 에셋의 값이 이 기본값을 이기지 못할 수 있습니다.
- **C.** Specializes / 스페셜라이즈 ✅
  - [정답] 스페셜라이즈는 가장 약한 아크라서 다른 어떤 오피니언도 이 기본값을 이길 수 있습니다. '덮어쓸 수 있는 기본값'에 맞습니다.
- **D.** Variant sets / 배리언트 세트
  - [오답 · 함정: 선택 = 기본값] 배리언트는 대안을 고르는 기능입니다. 레퍼런스보다도 강해 기본값 역할에 맞지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 덮어쓸 수 있는 기본값은 스페셜라이즈입니다.  
  
왜 그런가요?  
'기본값은 제공하되 어디서든 덮어쓸 수 있게'라는 요구는 스페셜라이즈입니다. 스페셜라이즈는 LIVRPS의 마지막 S, 즉 가장 약한 아크입니다.  
  
기억 팁: 가장 약한 추천값 = S.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 5단계 '일괄 전파는 인헤릿, 덮어쓸 수 있는 기본값은 스페셜라이즈'

</details>

### Q-D2-064 · 2.3 · Advanced · 분석 · doc-verified

A warehouse scene needs 200 identical pallets on the floor, three paint schemes to choose from per pallet, and high-resolution scan meshes that load only for close-up review. Which combination fits?

> 창고 장면에 똑같은 팔레트 200개를 바닥에 놓고, 팔레트마다 도색 세 가지 중 하나를 고르며, 고해상도 스캔 메시는 근접 리뷰 때만 불러와야 합니다. 어떤 조합이 맞습니까?

- **A.** Sublayers, inherits and specializes / 서브레이어 + 인헤릿 + 스페셜라이즈
  - [오답 · 함정: 아무 아크 세 개] 서브레이어는 한 에셋을 여러 경로에 놓지 못합니다. 인헤릿과 스페셜라이즈도 선택적 로드를 하지 않습니다.
- **B.** References, a variant set, payloads / 레퍼런스 + 배리언트 세트 + 페이로드 ✅
  - [정답] 여러 위치 배치는 레퍼런스, 대안 선택은 배리언트 세트, 선택적 로드는 페이로드입니다. 요구사항이 여러 개면 아크를 조합합니다.
- **C.** One sublayer per pallet plus customData / 팔레트마다 서브레이어 + customData
  - [오답 · 함정: 레이어 = 배치] 레이어 200개는 관리가 어렵고 배치를 해결하지 못합니다. customData는 기록일 뿐 대안 선택 기능이 없습니다.
- **D.** Copy a file per scheme, then flatten / 도색마다 파일 복사 후 평탄화
  - [오답 · 함정: 복사 = 대안] 대안을 파일로 복사하면 관리가 어렵습니다. 평탄화하면 로드 제어와 선택 기능까지 사라집니다.

<details><summary>종합 해설</summary>

정답: B. 레퍼런스 + 배리언트 세트 + 페이로드입니다.  
  
왜 그런가요?  
요구사항마다 키워드를 찾아 아크를 고릅니다. '여러 위치에 배치'는 레퍼런스(반복이 많으면 instanceable), '대안 중 선택'은 배리언트 세트, '선택적 로드'는 페이로드이며, 여러 요구가 함께 있으면 조합합니다.  
  
기억 팁: 배치·선택·지연 로드 = R + V + P.  
  
다시 볼 곳: 레슨 「요구사항에 맞는 아크 선택」 6단계 '요구사항이 여러 개면 조합'

</details>

### Q-D2-065 · 2.4 · Beginner · 기억 · doc-verified

In the strength order, how does a payload compare with a reference on the same prim?

> 강도 순서에서 같은 프림에 있는 페이로드는 레퍼런스와 비교해 어떻습니까?

- **A.** It depends on the file format / 파일 포맷에 따라 다르다
  - [오답 · 함정: 포맷 = 강도] 포맷은 강도와 관계가 없습니다. 아크 종류가 순서를 정합니다.
- **B.** The payload is stronger / 페이로드가 더 강하다
  - [오답 · 함정: 나중 로드 = 강함] 나중에 불러온다고 강해지지 않습니다. LIVRPS에서 P는 R 다음 칸입니다.
- **C.** They are equally strong / 둘의 강도가 똑같다
  - [오답 · 함정: 같은 아크] 페이로드는 레퍼런스와 비슷하지만 강도는 따로 정해져 있습니다. 같은 칸이 아닙니다.
- **D.** The payload is weaker / 페이로드가 더 약하다 ✅
  - [정답] 강도 순서에서 페이로드(P)는 레퍼런스(R)보다 약합니다. 둘이 같은 값을 다르게 적으면 레퍼런스 쪽이 이깁니다.

<details><summary>종합 해설</summary>

정답: D. P는 R보다 약합니다.  
  
왜 그런가요?  
페이로드는 '로드 제어가 가능한 레퍼런스'이지만 강도 순서에서는 별도 칸입니다. LIVRPS에서 페이로드(P)는 레퍼런스(R)보다 약합니다.  
  
기억 팁: LIVR-P-S: P는 R 뒤.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### Q-D2-066 · 2.4 · Intermediate · 적용 · 심화 · code-verified

Two cell robots carry the same payload, which adds a Mesh child. The stage opens with everything loaded, then /Cell/R2 is unloaded. What does the code print?

> 셀의 로봇 두 대가 Mesh 자식을 추가하는 같은 페이로드를 가집니다. 스테이지를 모두 로드한 상태로 연 뒤 /Cell/R2를 언로드합니다. 코드는 무엇을 출력합니까?

```python
from pxr import Usd
part = Usd.Stage.CreateInMemory()
part.DefinePrim("/Robot/Mesh")
part.GetRootLayer().defaultPrim = "Robot"
stage = Usd.Stage.CreateInMemory()
for name in ("R1", "R2"):
    stage.DefinePrim("/Cell/" + name).GetPayloads().AddPayload(part.GetRootLayer().identifier)
stage.Unload("/Cell/R2")
r2 = stage.GetPrimAtPath("/Cell/R2")
print(r2.IsValid(), len(r2.GetChildren()), len(stage.GetPrimAtPath("/Cell/R1").GetChildren()))
```

- **A.** True 0 1 ✅
  - [정답] 언로드하면 페이로드가 가져온 자식 프림만 사라지고 페이로드를 가진 프림 자체는 남습니다. R2는 유효하지만 자식이 0개이고, R1은 자식 1개를 유지합니다.
- **B.** False 0 1
  - [오답 · 함정: 프림까지 삭제] 언로드는 프림을 지우지 않습니다. 페이로드를 가진 R2 프림은 스테이지에 그대로 남습니다.
- **C.** True 1 1
  - [오답 · 함정: 언로드 무효] 언로드하면 페이로드가 가져온 자식은 스테이지에서 보이지 않습니다. R2의 Mesh는 사라집니다.
- **D.** True 0 0
  - [오답 · 함정: 모두 언로드] Unload는 지정한 경로에만 적용됩니다. R1의 페이로드는 계속 로드된 상태입니다.

<details><summary>종합 해설</summary>

정답: A. R2는 남고 자식만 사라지며, R1은 그대로입니다.  
  
왜 그런가요?  
Usd.Stage.Open은 기본적으로 모든 페이로드를 로드합니다. stage.Unload(경로)로 다시 내리면 페이로드가 가져온 자식 프림만 사라지며 페이로드를 가진 프림 자체는 남습니다.  
  
기억 팁: 언로드 = 짐만 내림, 상자는 남음.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 4단계 '코드로 로드 제어하기'

</details>

### Q-D2-067 · 2.4 · Intermediate · 적용 · doc-verified

A robot asset puts its heavy mesh behind a payload. When the payload is unloaded, artists must still tell what each robot is. What should stay outside the payload?

> 로봇 에셋이 무거운 메시를 페이로드 뒤에 두었습니다. 페이로드를 언로드해도 아티스트는 각 로봇이 무엇인지 알아볼 수 있어야 합니다. 페이로드 바깥에 무엇을 두어야 합니까?

- **A.** The full-resolution mesh points / 고해상도 메시를 이루는 모든 점 데이터
  - [오답 · 함정: 무거운 것 = 바깥] 무거운 메시를 바깥에 두면 페이로드를 쓰는 의미가 없습니다. 언로드해도 메모리가 줄지 않습니다.
- **B.** Name, kind, assetInfo and bounds / 이름·kind·assetInfo·바운드 ✅
  - [정답] 식별 정보는 페이로드 바깥에 두고 무거운 메시는 안에 둡니다. 그래야 언로드 상태에서도 무엇인지 알 수 있습니다.
- **C.** All textures and material networks / 모든 텍스처와 재질 네트워크
  - [오답 · 함정: 외형 = 식별] 텍스처와 재질은 무거운 외형 데이터에 가깝습니다. 식별에 꼭 필요한 정보가 아닙니다.
- **D.** Nothing; payloads must hold all data / 없다. 페이로드에 데이터를 전부 넣는다
  - [오답 · 함정: 전부 안에] 전부 안에 넣으면 언로드했을 때 그 프림이 무엇인지 알 수 없습니다. 식별 정보는 바깥이 좋습니다.

<details><summary>종합 해설</summary>

정답: B. 식별 정보는 바깥, 무거운 메시는 안입니다.  
  
왜 그런가요?  
페이로드를 언로드해도 '이것이 무엇인지' 알 수 있도록, 이름·kind·assetInfo·간단한 바운딩 정보 같은 식별 정보는 페이로드 바깥에 두고 무거운 메시는 안에 둡니다.  
  
기억 팁: 이름표는 상자 밖에.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 5단계 '설계 팁: 식별 정보는 바깥, 무거운 메시는 안'

</details>

### Q-D2-068 · 2.4 · Advanced · 분석 · doc-verified

A lead wants to convert every reference in the library into a payload, including 2 KB bolt assets, and expects this to also fix broken absolute texture paths. What is the best assessment?

> 리드가 라이브러리의 모든 레퍼런스를 2KB짜리 볼트 에셋까지 페이로드로 바꾸려 하며, 이렇게 하면 깨진 절대 텍스처 경로도 고쳐질 것이라 기대합니다. 가장 알맞은 평가는 무엇입니까?

- **A.** Good; payloads are stronger than refs / 좋다. 페이로드가 레퍼런스보다 강하다
  - [오답 · 함정: P > R] 강도 순서에서 페이로드는 레퍼런스보다 약합니다. 강도 때문에 바꿀 이유도 없습니다.
- **B.** Good; payloads rewrite asset paths / 좋다. 페이로드가 에셋 경로를 고쳐 준다
  - [오답 · 함정: 로딩 = 경로 수정] 페이로드는 경로를 다시 쓰지 않습니다. 절대 경로 문제는 상대 경로와 리졸버 설정으로 해결합니다.
- **C.** Overkill; it fixes no path issues / 과하다. 경로 문제도 고치지 못한다 ✅
  - [정답] 작은 에셋은 레퍼런스로 충분합니다. 페이로드는 로딩 제어 수단일 뿐, 깨진 절대 경로 같은 이식성 문제를 대신 해결하지 않습니다.
- **D.** Required; references can't hold bolts / 필수다. 레퍼런스는 볼트를 못 담는다
  - [오답 · 함정: 크기 제한] 레퍼런스에는 크기 제한이 없습니다. 작은 에셋일수록 레퍼런스가 더 단순한 선택입니다.

<details><summary>종합 해설</summary>

정답: C. 모든 레퍼런스를 페이로드로 바꿀 필요는 없고, 경로 문제도 그대로입니다.  
  
왜 그런가요?  
모든 레퍼런스를 페이로드로 바꿀 필요는 없습니다. 작은 에셋은 레퍼런스로 충분하고, 페이로드는 로딩 제어 수단일 뿐 깨진 절대 경로 같은 이식성 문제나 로드 정책 결정을 대신해 주지 않습니다.  
  
기억 팁: 페이로드 = 로딩 스위치, 만능 해결책 아님.  
  
다시 볼 곳: 레슨 「레퍼런스와 페이로드」 6단계 '주의: 페이로드는 만능이 아니다'

</details>

### Q-D2-069 · 2.5 · Beginner · 이해 · doc-verified

In a non-destructive workflow, what does each team edit?

> 비파괴 워크플로에서 각 팀은 무엇을 편집합니까?

- **A.** Only its own layer / 자기 레이어만 ✅
  - [정답] 비파괴 협업은 남의 원본 파일을 직접 고치지 않고 내 레이어에 내 오피니언만 작성하는 방식입니다. 최종 씬은 이 레이어들을 합성합니다.
- **B.** The shared asset file directly / 공유 에셋 파일을 직접
  - [오답 · 함정: 원본 수정] 원본을 직접 고치면 다른 팀의 작업과 충돌하고 되돌리기 어렵습니다. 비파괴 방식과 반대입니다.
- **C.** A flattened copy of the scene / 장면의 평탄화 복사본
  - [오답 · 함정: 복사 = 비파괴] 평탄화 복사본을 고치면 원본과 연결이 끊깁니다. 원본이 업데이트되어도 반영되지 않습니다.
- **D.** Whichever layer opened first / 가장 먼저 연 레이어 아무거나
  - [오답 · 함정: 아무 레이어] 편집할 레이어는 소유권에 따라 정해져야 합니다. 아무 레이어에나 쓰면 남의 파일을 바꾸게 됩니다.

<details><summary>종합 해설</summary>

정답: A. 각 팀은 자기 레이어에만 씁니다.  
  
왜 그런가요?  
비파괴 협업이란 '남의 원본 파일을 직접 고치지 않고, 내 레이어에 내 오피니언만 작성하는 방식'입니다. 에셋 팀, 레이아웃 팀, 조명 팀이 각자 레이어를 소유하고, 최종 씬이 이를 서브레이어나 레퍼런스로 합성합니다.  
  
기억 팁: 내 파일에 내 오피니언만.  
  
다시 볼 곳: 레슨 「비파괴 협업」 1단계 '비파괴 협업이란'

</details>

### Q-D2-070 · 2.5 · Intermediate · 적용 · doc-verified

Layout wrote an over on Robot_01 containing only a new translate. Next week the asset team updates the robot's mesh and color. What does the shot show after the update?

> 레이아웃 팀이 Robot_01에 새 translate 값만 담은 over를 작성했습니다. 다음 주에 에셋 팀이 로봇의 메시와 색을 업데이트합니다. 업데이트 뒤 샷에는 무엇이 보입니까?

- **A.** A composition error until layout redoes it / 레이아웃이 다시 할 때까지 컴포지션 오류
  - [오답 · 함정: 업데이트 = 충돌] 원본이 바뀌어도 오류가 나지 않습니다. 같은 경로에 대한 오피니언이 그대로 합쳐집니다.
- **B.** The old mesh, frozen by layout's over / 레이아웃 over가 고정한 예전 메시
  - [오답 · 함정: over = 스냅샷] over에는 위치만 적혀 있어 메시를 고정하지 않습니다. 메시는 에셋의 새 버전을 따릅니다.
- **C.** The new robot at its default position / 기본 위치에 놓인 새 로봇
  - [오답 · 함정: 업데이트 = 초기화] 에셋 업데이트가 레이아웃의 오피니언을 지우지 않습니다. 위치 오버라이드는 그대로 남습니다.
- **D.** The new mesh and color, layout's position / 새 메시와 색, 레이아웃이 정한 위치 ✅
  - [정답] 필요한 부분만 적은 희소 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지됩니다. 메시와 색은 새 것으로, 위치는 레이아웃 값으로 보입니다.

<details><summary>종합 해설</summary>

정답: D. 에셋 업데이트는 반영되고 레이아웃 위치는 유지됩니다.  
  
왜 그런가요?  
레이아웃 팀이 에셋 파일을 열어 수정하는 대신 layout.usda에 over로 '필요한 부분만' 작성하면, 이런 희소(sparse) 오버라이드는 원본이 업데이트되어도 바뀐 부분만 유지됩니다.  
  
기억 팁: 바꾼 것만 적으면, 나머지는 원본을 따라간다.  
  
다시 볼 곳: 레슨 「비파괴 협업」 2단계 '희소(sparse) 오버라이드'

</details>

### Q-D2-071 · 2.5 · Intermediate · 분석 · doc-verified

Lighting and layout each author /World/Lamp.intensity with different values in their own layers. Both layers are kept, and the scene shows the lighting value. Is the disagreement resolved?

> 조명 팀과 레이아웃 팀이 각자 레이어에 /World/Lamp.intensity를 서로 다른 값으로 작성했습니다. 두 레이어를 모두 보존했고 장면에는 조명 팀의 값이 보입니다. 값 차이가 해결된 것입니까?

- **A.** Yes; the stronger layer is the intended one / 그렇다. 더 강한 레이어가 의도한 값이다
  - [오답 · 함정: 강함 = 의도] 강도는 구조로 정해질 뿐 의도를 반영하지 않습니다. 의도한 값이 약한 레이어에 있을 수도 있습니다.
- **B.** No; teams must agree on ownership / 아니다. 팀이 소유권을 합의해야 한다 ✅
  - [정답] 컴포지션은 강도 규칙에 따라 하나를 선택할 뿐 어느 값이 의도된 것인지 판단하지 않습니다. 두 파일을 보존했다고 충돌이 해결된 것은 아닙니다.
- **C.** Yes; keeping both files settles it / 그렇다. 두 파일을 보존하면 해결된다
  - [오답 · 함정: 보존 = 해결] 파일을 보존하는 것과 무엇이 맞는지 정하는 것은 다른 일입니다. 누가 이 값을 소유하는지 합의가 필요합니다.
- **D.** No; USD reports it as an error / 아니다. USD가 오류로 보고한다
  - [오답 · 함정: 충돌 = 오류] 서로 다른 오피니언은 오류가 아닙니다. 강도 규칙으로 조용히 하나가 선택됩니다.

<details><summary>종합 해설</summary>

정답: B. 컴포지션은 하나를 고를 뿐이고, 의도는 팀이 합의해야 합니다.  
  
왜 그런가요?  
두 팀이 같은 값을 서로 다르게 작성했을 때 컴포지션은 강도 규칙에 따라 하나를 '선택'할 뿐 어느 쪽이 '의도된' 값인지 판단하지 않습니다. 그래서 소유권과 의도를 팀 간에 합의해야 합니다.  
  
기억 팁: 선택 ≠ 합의.  
  
다시 볼 곳: 레슨 「비파괴 협업」 4단계 '한계: 컴포지션은 의도를 모른다'

</details>

### Q-D2-072 · 2.6 · Beginner · 기억 · doc-verified

A robot prim has a 'gripper' variant set and a 'lod' variant set. How many variants can be selected at once?

> 로봇 프림에 'gripper' 배리언트 세트와 'lod' 배리언트 세트가 있습니다. 한 번에 몇 개의 배리언트를 선택할 수 있습니까?

- **A.** Any number within each set / 세트마다 개수 제한 없이
  - [오답 · 함정: 여러 개 동시] 한 세트 안에서는 한 번에 하나만 선택됩니다. 여러 배리언트를 동시에 켤 수 없습니다.
- **B.** Only one for the whole prim / 프림 전체에서 하나만
  - [오답 · 함정: 프림당 하나] 선택 개수는 세트마다 셉니다. gripper와 lod를 각각 하나씩 고를 수 있습니다.
- **C.** One per set, so two in total / 세트마다 하나, 모두 둘 ✅
  - [정답] 한 프림에 여러 배리언트 세트를 둘 수 있고 세트마다 한 번에 하나만 선택됩니다. 세트가 둘이면 선택도 두 개입니다.
- **D.** None until the prim is flattened / 평탄화하기 전에는 하나도 없다
  - [오답 · 함정: 평탄화 필요] 선택은 평탄화와 관계없이 레이어에 적는 오피니언입니다. 평탄화하면 오히려 대안이 사라집니다.

<details><summary>종합 해설</summary>

정답: C. 세트마다 하나씩 선택됩니다.  
  
왜 그런가요?  
배리언트 세트는 프림에 '선택 가능한 대안 묶음'을 붙이는 기능입니다. 한 프림에 여러 배리언트 세트(그리퍼, 색상, LOD)를 둘 수 있고, 세트마다 한 번에 하나만 선택됩니다.  
  
기억 팁: 세트당 하나.  
  
다시 볼 곳: 레슨 「배리언트 세트」 1단계 '배리언트 세트와 배리언트'

</details>

### Q-D2-073 · 2.6 · Beginner · 이해 · doc-verified

Where does a variant selection live in OpenUSD?

> OpenUSD에서 배리언트 선택은 어디에 저장됩니까?

- **A.** In the operating system registry / 운영체제 레지스트리
  - [오답 · 함정: 선택 = 시스템] 운영체제는 USD 선택을 알지 못합니다. 선택은 USD 레이어 안에 기록됩니다.
- **B.** In each user's viewer preferences / 각 사용자의 뷰어 환경 설정
  - [오답 · 함정: 선택 = 앱 설정] 선택은 앱 설정이 아니라 레이어에 적히는 데이터입니다. 그래서 누가 열어도 같은 선택이 보입니다.
- **C.** In the renderer's cache files / 렌더러의 캐시 파일
  - [오답 · 함정: 선택 = 캐시] 렌더러 캐시는 그리기 결과를 보관합니다. 어떤 배리언트를 고를지는 레이어의 오피니언이 정합니다.
- **D.** In a layer, as an opinion / 레이어에 오피니언으로 ✅
  - [정답] 배리언트 선택 자체도 오피니언(메타데이터)이라 레이어에 적힙니다. 그래서 더 강한 씬 레이어에서 선택을 바꿀 수 있습니다.

<details><summary>종합 해설</summary>

정답: D. 선택은 레이어에 적히는 오피니언입니다.  
  
왜 그런가요?  
배리언트 '선택' 자체도 오피니언(메타데이터)입니다. 에셋에서 기본 선택을 정하고 씬 레이어에서 더 강한 오피니언으로 바꿀 수 있으며, 선택은 앱 설정이 아니라 레이어에 적히는 데이터입니다.  
  
기억 팁: 선택도 오피니언.  
  
다시 볼 곳: 레슨 「배리언트 세트」 2단계 '선택도 오피니언이다'

</details>

### Q-D2-074 · 2.6 · Intermediate · 이해 · doc-verified

An asset defines a 'color' variant set with red, blue and green, but no layer authors a selection and there is no fallback. What is applied?

> 에셋에 red, blue, green이 있는 'color' 배리언트 세트를 정의했지만, 어느 레이어도 선택을 적지 않았고 폴백도 없습니다. 무엇이 적용됩니까?

- **A.** No variant at all / 아무것도 적용되지 않는다 ✅
  - [정답] 선택이 없으면 그 세트의 어떤 배리언트도 적용되지 않습니다. 첫 번째 배리언트를 자동으로 고르는 일도 없습니다.
- **B.** red, the first one defined / 처음 정의한 red
  - [오답 · 함정: 첫 번째 자동 선택] 첫 번째 배리언트가 자동으로 선택되지 않습니다. 그래서 에셋에서 기본 선택을 정해 두는 것이 안전합니다.
- **C.** All three, blended together / 세 가지를 섞은 결과
  - [오답 · 함정: 모두 적용] 배리언트는 섞이지 않고 세트마다 하나만 선택됩니다. 선택이 없으면 아무것도 적용되지 않습니다.
- **D.** A random one each time it opens / 열 때마다 무작위로 하나
  - [오답 · 함정: 무작위 선택] 컴포지션은 결정적입니다. 선택이 없을 때 무작위로 고르는 일은 없습니다.

<details><summary>종합 해설</summary>

정답: A. 선택이 없으면 어떤 배리언트도 적용되지 않습니다.  
  
왜 그런가요?  
배리언트 세트를 만들어 두기만 하고 어느 레이어에도 선택을 적지 않으면(폴백 선택도 없으면) 그 세트의 어떤 배리언트도 적용되지 않습니다. 그래서 에셋 파일에서 기본 선택을 정해 둡니다.  
  
기억 팁: 선택 없음 = 적용 없음.  
  
다시 볼 곳: 레슨 「배리언트 세트」 3단계 '선택이 없으면 아무 배리언트도 적용되지 않는다'

</details>

### Q-D2-075 · 2.6 · Advanced · 분석 · doc-verified

Before delivery, a vendor flattens a robot asset whose 'gripper' variant set has suction selected. Later the client wants the magnetic gripper. What is the situation?

> 협력사가 납품 전에 'gripper' 배리언트 세트에서 suction이 선택된 로봇 에셋을 평탄화했습니다. 나중에 고객이 magnetic 그리퍼를 원합니다. 상황은 어떻습니까?

- **A.** All variants were merged into one mesh / 모든 배리언트가 메시 하나로 합쳐졌다
  - [오답 · 함정: 평탄화 = 병합] 평탄화는 대안들을 섞지 않습니다. 선택된 내용만 남기고 나머지를 버립니다.
- **B.** Just change the selection to magnetic / 선택만 magnetic으로 바꾸면 된다
  - [오답 · 함정: 선택은 남음] 평탄화된 레이어에는 배리언트 세트가 남아 있지 않습니다. 바꿀 선택 자체가 없습니다.
- **C.** Only suction remains; get the source / suction만 구워졌다. 원본을 받아야 한다 ✅
  - [정답] 평탄화하면 현재 선택된 배리언트 내용만 구워지고 나머지 대안은 사라집니다. 대안을 고르려면 평탄화하지 않은 에셋이 필요합니다.
- **D.** Magnetic loads lazily like a payload / magnetic은 페이로드처럼 나중에 로드된다
  - [오답 · 함정: 대안 = 지연 로드] 선택되지 않은 배리언트는 평탄화 때 사라집니다. 나중에 불러올 데이터로 남지 않습니다.

<details><summary>종합 해설</summary>

정답: C. 평탄화하면 선택된 배리언트만 남습니다.  
  
왜 그런가요?  
Flatten으로 단일 레이어를 만들면 현재 선택된 배리언트 내용만 구워지고(baked) 나머지 대안은 사라집니다. 대안을 계속 고를 수 있어야 하는 에셋은 평탄화해서 넘기면 안 됩니다.  
  
기억 팁: 대안이 필요한 에셋은 평탄화 금지.  
  
다시 볼 곳: 레슨 「배리언트 세트」 7단계 '평탄화하면 선택된 것만 남는다'

</details>

### Q-D2-076 · 2.7 · Beginner · 기억 · doc-verified

Which Python call reports whether an attribute's value came from its default or from time samples?

> 어트리뷰트 값이 기본값에서 왔는지 타임 샘플에서 왔는지 알려 주는 Python 호출은 무엇입니까?

- **A.** stage.ExportToString() / stage.ExportToString() 호출
  - [오답 · 함정: 내보내기 = 진단] ExportToString()은 합쳐진 내용을 텍스트로 내보낼 뿐입니다. 값이 기본값에서 왔는지 샘플에서 왔는지 따로 알려 주지 않습니다.
- **B.** attr.GetResolveInfo() ✅
  - [정답] GetResolveInfo()는 값이 기본값에서 왔는지, 타임 샘플에서 왔는지 같은 출처 종류를 알려 줍니다. 질의 시간 문제를 진단할 때 씁니다.
- **C.** prim.GetTypeName() / prim.GetTypeName() 호출
  - [오답 · 함정: 타입 = 출처] GetTypeName()은 프림의 타입 이름만 돌려줍니다. 값의 출처 종류는 알려 주지 않습니다.
- **D.** layer.Export() / layer.Export() 호출
  - [오답 · 함정: 저장 = 진단] Export()는 레이어를 파일로 저장합니다. 값이 어디서 왔는지는 보여 주지 않습니다.

<details><summary>종합 해설</summary>

정답: B. 출처 종류는 GetResolveInfo()로 확인합니다.  
  
왜 그런가요?  
진단 도구로는 usdview의 Layer Stack/Composition 패널, Python의 GetPrimStack(), GetPropertyStack(), GetResolveInfo()가 있습니다. GetResolveInfo()는 값이 기본값에서 왔는지 타임 샘플에서 왔는지 같은 출처 종류도 알려 줍니다.  
  
기억 팁: 어디서 왔나(종류) = ResolveInfo.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 6단계 '진단 도구'

</details>

### Q-D2-077 · 2.7 · Intermediate · 분석 · doc-verified

An artist writes over "Robt_01" (a typo for Robot_01) under /World to change its color. No error appears, yet the robot does not change. What happened?

> 아티스트가 로봇 색을 바꾸려고 /World 아래에 over "Robt_01"(Robot_01의 오타)을 작성했습니다. 오류는 나지 않았지만 로봇은 바뀌지 않았습니다. 무슨 일이 일어났습니까?

- **A.** The robot is inactive in every layer / 로봇이 모든 레이어에서 비활성이다
  - [오답 · 함정: 활성 상태 탓] 활성 상태는 다른 원인입니다. 이 경우는 경로 오타로 다른 이름의 스펙이 생긴 것입니다.
- **B.** USD silently fixed the path to Robot_01 / USD가 경로를 Robot_01로 조용히 고쳤다
  - [오답 · 함정: 자동 교정] USD는 비슷한 이름을 추측해 고치지 않습니다. 적힌 경로 그대로 새 스펙을 만듭니다.
- **C.** The over was rejected by a weaker layer / 더 약한 레이어가 over를 거부했다
  - [오답 · 함정: 약한 레이어 거부] 약한 레이어가 강한 레이어의 오피니언을 거부하는 일은 없습니다. 문제는 경로가 다른 프림을 가리킨다는 점입니다.
- **D.** A new undefined spec; robot unchanged / 정의되지 않은 새 스펙이 생겼고 로봇은 그대로 ✅
  - [정답] 경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐입니다. 원래 Robot_01 프림에는 아무 오피니언도 닿지 않습니다.

<details><summary>종합 해설</summary>

정답: D. 오타 경로의 over는 새 스펙을 만들 뿐 원래 프림을 바꾸지 않습니다.  
  
왜 그런가요?  
보이지 않는 오피니언을 진단할 때는 경로와 활성 상태도 확인합니다. 경로를 잘못 적은 over는 오류 없이 정의되지 않은 새 프림 스펙을 만들 뿐이라 원래 프림은 바뀌지 않습니다.  
  
기억 팁: 오류가 없다고 맞게 쓴 것은 아니다: 경로부터 확인.  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 5단계 '질의 시간과 경로/활성 상태'

</details>

### Q-D2-078 · 2.7 · Intermediate · 적용 · doc-verified

An artist's color opinion sits inside the 'damaged' variant of the robot, but the robot's variant selection in the shot is 'clean'. Which check in the diagnosis order catches this?

> 아티스트의 색 오피니언이 로봇의 'damaged' 배리언트 안에 있지만, 샷에서 로봇의 배리언트 선택은 'clean'입니다. 진단 순서 중 어떤 확인이 이 문제를 잡아냅니까?

- **A.** The query time check: default vs sample / 질의 시간 확인: 기본값과 샘플
  - [오답 · 함정: 시간 문제] 질의 시간은 기본값과 타임 샘플을 헷갈릴 때의 문제입니다. 이 경우는 배리언트 선택이 원인입니다.
- **B.** The variant check: is it unselected? / 배리언트 확인: 선택 안 된 쪽인가 ✅
  - [정답] 진단 순서의 배리언트 단계에서 오피니언이 선택되지 않은 배리언트 안에 있지 않은지 확인합니다. 선택이 clean이라 damaged 안의 값은 쓰이지 않습니다.
- **C.** The load check: is a payload unloaded? / 로드 확인: 페이로드가 언로드되었나
  - [오답 · 함정: 로드 문제] 로드 상태는 페이로드 안 오피니언의 문제입니다. 여기서는 선택되지 않은 배리언트가 원인입니다.
- **D.** Adding a stronger layer to force it / 더 강한 레이어를 얹어 강제로 덮기
  - [오답 · 함정: 덮어쓰기 = 진단] 더 강한 레이어를 얹으면 원인이 숨겨질 뿐입니다. 진단 순서의 단계도 아닙니다.

<details><summary>종합 해설</summary>

정답: B. 선택되지 않은 배리언트 안의 오피니언은 쓰이지 않습니다.  
  
왜 그런가요?  
진단은 대상 → 레이어 참여 → 로드 → 배리언트 → 더 강한 오피니언 → 편집 대상 → 질의 시간 → 경로/활성 순서로 확인합니다. 배리언트 단계에서는 오피니언이 선택되지 않은 배리언트 안에 있지 않은지 봅니다.  
  
기억 팁: 값이 안 보이면: 그 배리언트가 선택돼 있나?  
  
다시 볼 곳: 레슨 「보이지 않는(예상과 다른) 오피니언 진단」 3단계 '로드 상태와 배리언트'

</details>

## D3 (0문항)

## D4 (0문항)

