# Associate 개선 시범본 미리보기 (레슨 3 · 문제 20)

> 이 문서는 `content/improvement/pilot/*.json`에서 자동 생성했습니다. 직접 수정하지 마세요.
> 시범본은 기존 스키마를 그대로 쓰며, 같은 ID의 기존 레코드를 대체하는 형태입니다. 앱과 `content/*.json`에는 아직 반영하지 않았습니다.
> 수록 문제는 자체 제작 연습 문제이며 실제 시험 문항이 아닙니다.

## 목차

- 레슨: 스테이지·레이어·프림·프로퍼티 (초급, 약 40분) · 시범 문제 7개
- 레슨: 강도 순서: LIVRPS와 LIVERPS (고급, 약 45분) · 시범 문제 7개
- 레슨: Hydra 아키텍처 (중급, 약 35분) · 시범 문제 6개

---

## 레슨: 스테이지·레이어·프림·프로퍼티

`L-D1-01` · 초급 · 예상 40분 (기존 35분)

![레이어 세 장(모양, 위치, 색)이 합쳐져 스테이지 하나가 되고, 스테이지 안에 프림 계층과 프로퍼티가 있는 그림](diagrams/L-D1-01-layers-to-stage.svg)

### 핵심 요약 (summaryKo)

- 레이어(Layer)는 오피니언(Opinion)을 적어 둔 문서이고, 스테이지(Stage)는 레이어들을 합친 최종 장면입니다.
- 프림(Prim)은 /World/Robot 같은 경로로 찾는 장면 속 물체이고, 데이터는 프로퍼티(Property)에 담깁니다.
- 프로퍼티는 값을 담는 어트리뷰트(Attribute)와 대상을 가리키는 릴레이션십(Relationship) 두 종류입니다.
- 한 프림의 값은 여러 레이어가 함께 정할 수 있으므로 '파일 수 = 물체 수'가 아닙니다.

### 본문 (explanationKo, 앱의 '한국어 상세 해설'에 그대로 표시됨)

**【이 레슨의 목표】**

OpenUSD 장면을 이루는 네 가지 기본 단위인 레이어(Layer), 스테이지(Stage), 프림(Prim), 프로퍼티(Property)를 서로 구분해서 설명할 수 있게 됩니다. 이후의 모든 레슨이 이 네 단어 위에서 진행됩니다.

**【핵심 먼저: 3줄 요약】**

① 레이어 = 장면 내용을 적어 둔 문서입니다. 보통 USD 파일 하나가 레이어 하나입니다.  
② 스테이지 = 여러 레이어를 겹쳐 합친 최종 장면입니다. 뷰어에 보이는 것은 항상 스테이지입니다.  
③ 프림 = 장면 속 물체 하나하나이고, 프로퍼티 = 그 물체가 가진 데이터(크기, 위치, 연결 대상)입니다.

**【쉬운 비유: 투명 필름 겹치기】**

투명 필름 여러 장에 사람마다 다른 내용을 그린 뒤, 겹쳐서 위에서 내려다보면 한 장의 완성된 그림이 보입니다. 필름 한 장이 레이어이고, 겹쳐서 보이는 완성된 그림이 스테이지입니다. 필름마다 그린 사람이 달라도 되고, 같은 자리에 여러 필름이 덧그릴 수도 있습니다.

**1단계. 레이어: 내용을 적어 두는 문서**

레이어에는 "이 물체의 크기는 0.4다", "이 로봇은 여기에 있다" 같은 내용이 적혀 있습니다. OpenUSD에서는 레이어에 적힌 이런 값 하나하나를 오피니언(Opinion)이라고 부릅니다. 이름 그대로 여러 레이어가 같은 값에 대해 서로 다른 오피니언을 낼 수 있습니다. 레이어 하나는 완성된 장면이 아니라 장면을 만드는 재료입니다.

**2단계. 스테이지: 레이어를 합친 최종 장면**

스테이지는 여러 레이어의 오피니언을 정해진 규칙에 따라 합친 결과입니다. 이렇게 합치는 과정을 컴포지션(Composition, 합성)이라고 합니다. 파일 하나를 열면, 그 파일이 연결해 둔 다른 레이어까지 모두 합쳐져 하나의 스테이지가 됩니다. 이때 처음 연 파일을 루트 레이어(Root Layer)라고 합니다. 연결하는 방법에는 레이어를 통째로 겹쳐 쌓는 서브레이어(Sublayer)와, 다른 파일의 물체를 원하는 위치로 가져오는 레퍼런스(Reference) 등이 있습니다. 자세한 방법은 컴포지션 영역에서 배웁니다.

**3단계. 프림: 장면 속 물체와 그 주소**

로봇, 로봇의 베이스, 컨베이어, 카메라처럼 장면을 이루는 요소 하나하나가 프림입니다. 프림은 폴더처럼 부모와 자식 관계로 쌓이고, /World/Robot/Base 같은 경로(Path)로 찾습니다. 컴퓨터의 폴더 경로를 읽는 방식과 같습니다. 'World 안의 Robot 안의 Base'라는 뜻입니다.

**4단계. 프로퍼티: 물체가 가진 실제 데이터**

프림은 그릇이고, 실제 데이터는 프로퍼티에 담깁니다. 프로퍼티는 두 종류뿐입니다.  
• 어트리뷰트(Attribute): 크기, 질량, 위치처럼 '값'을 담습니다. 예) size = 0.4  
• 릴레이션십(Relationship): "이 그리퍼는 저 재질을 쓴다"처럼 다른 대상을 '가리킵니다'.  
두 프로퍼티의 차이는 다음 레슨에서 자세히 다룹니다.

**5단계. 알아 둘 레이어 두 가지: 루트 레이어와 세션 레이어**

• 루트 레이어: 스테이지를 열 때 시작점이 된 파일입니다.  
• 세션 레이어(Session Layer): 스테이지를 열면 함께 생기는 임시 레이어입니다. 루트 레이어보다 강해서 여기에 적은 값이 우선하고, 기본적으로 파일과 함께 저장되지 않습니다. 뷰어에서 잠깐 물체를 숨겨 보는 것처럼 '이번에만 적용할 변경'에 씁니다.

**6단계. 시험 포인트: 파일 수와 물체 수는 다르다**

한 프림의 최종 모습은 여러 레이어가 나눠서 정할 수 있습니다. 로봇의 모양은 제조사 파일이, 위치는 배치 담당 파일이, 색은 디자인 파일이 정하는 식입니다. 반대로 파일 하나에 물체 수백 개가 들어 있을 수도 있습니다. 그래서 "파일이 12개니 물체도 12개"는 틀린 생각이고, "이 값은 어느 레이어에서 왔는가"를 추적하는 능력이 시험에서 자주 확인됩니다.

**7단계. 값의 출처를 확인하는 도구**

"이 값은 어느 레이어에서 왔지?"를 손으로 찾을 필요는 없습니다. Python에서 attr.GetPropertyStack()을 호출하면 그 어트리뷰트에 오피니언을 준 위치(레이어)가 강한 순서대로 나옵니다. 목록에서 실제 값을 가진 가장 위 항목이 최종 값의 출처입니다. usdview에서도 프로퍼티를 선택하면 같은 정보를 볼 수 있습니다. 반대로 스테이지를 평탄화(Flatten)하면 모든 레이어가 하나로 합쳐져 출처 정보가 사라지므로 출처 확인에는 쓸 수 없습니다. 어느 오피니언이 '더 강한지'의 규칙은 레슨 「강도 순서」에서 배웁니다.

**【그림으로 보기】**

[레이어] robot.usda → 로봇의 모양  
[레이어] layout.usda → 로봇의 위치  
[레이어] look.usda → 로봇의 색  
↓ 컴포지션(합성)  
[스테이지] 모양·위치·색이 모두 적용된 로봇 셀

/World (프림)  
└ /World/Robot (프림)  
   └ /World/Robot/Base (프림) → size = 0.4 (어트리뷰트)

**【스스로 확인】**

Q1. 뷰어 화면에 보이는 것은 레이어인가요, 스테이지인가요? → 스테이지입니다. 레이어는 재료입니다.  
Q2. /World/Robot/Base에서 Base는 무엇인가요? → 프림입니다. 경로의 마지막 이름이 그 프림의 이름입니다.  
Q3. 프로퍼티의 두 종류는? → 값을 담는 어트리뷰트, 대상을 가리키는 릴레이션십입니다.

**【시험 영어】**

composed stage = 합성된 스테이지(최종 결과)  
contributing layer = 그 값에 오피니언을 제공하는 레이어  
prim path = 프림 경로(/A/B/C)

### 핵심 용어

| 용어 | 한국어 | 쉬운 풀이 |
|---|---|---|
| Layer | 레이어 | 장면 내용(오피니언)을 적어 둔 문서. 보통 USD 파일 하나가 레이어 하나다. 쉽게 말해 '투명 필름 한 장'. |
| Stage | 스테이지 | 여러 레이어를 합쳐 만든 최종 장면. 뷰어와 시뮬레이터에 보이는 것은 항상 스테이지다. |
| Opinion | 오피니언(의견) | 레이어에 적힌 값이나 설정 하나. 같은 값에 여러 오피니언이 있으면 가장 강한 것이 최종 값이 된다. |
| Prim | 프림 | 장면 속 물체 하나. /World/Robot처럼 경로로 찾으며, 데이터는 프로퍼티에 담는다. |
| Property | 프로퍼티 | 프림이 가진 데이터. 값을 담는 어트리뷰트와 대상을 가리키는 릴레이션십 두 종류뿐이다. |
| Root layer / Session layer | 루트 레이어 / 세션 레이어 | 루트 레이어는 스테이지를 열 때 시작한 파일. 세션 레이어는 그보다 강하고 기본적으로 저장되지 않는 임시 레이어. |

### 로봇 활용 예시

**로봇 셀 디지털 트윈을 여러 팀이 함께 만들기**

6축 로봇팔, 컨베이어, 비전 카메라가 있는 로봇 셀을 OpenUSD로 만든다고 해 봅시다. 로봇팔의 모양은 제조사가 준 robot.usda, 셀 안의 배치는 레이아웃 담당의 layout.usda, 카메라 위치는 비전 담당의 vision.usda에 적습니다. 세 파일은 각자 레이어이고, 셀 파일을 열면 세 팀의 내용이 합쳐진 스테이지 하나가 보입니다. 프림 /Cell/Robot의 모양과 위치가 서로 다른 파일에서 왔다는 점이 이 레슨의 핵심입니다.

### 자주 하는 오해

- 레이어와 스테이지를 같은 것으로 생각한다 → 레이어는 재료(문서), 스테이지는 합친 결과입니다.
- 파일 수가 곧 물체 수라고 생각한다 → 한 물체가 여러 파일의 내용을 받을 수 있고, 한 파일에 물체가 여러 개 있을 수도 있습니다.
- 프림 자체에 값이 들어 있다고 생각한다 → 값은 프림의 프로퍼티(어트리뷰트, 릴레이션십)에 들어 있습니다.
- 세션 레이어를 저장되는 일반 파일로 생각한다 → 루트 레이어보다 강한 임시 레이어이며 기본적으로 저장되지 않습니다.

### 헷갈리는 용어 비교

- **Layer vs Stage**: 레이어는 투명 필름 한 장, 스테이지는 필름을 모두 겹쳐서 보이는 완성된 그림입니다. 'open a stage'는 파일 하나(루트 레이어)에서 시작해 연결된 레이어를 모두 합친다는 뜻입니다.
- **Root layer vs Session layer**: 루트 레이어는 스테이지를 열 때 시작한 파일입니다. 세션 레이어는 그보다 강한 임시 레이어로, 기본적으로 저장되지 않습니다.
- **Prim vs Property**: 프림은 물체(그릇), 프로퍼티는 그 물체의 데이터(내용물)입니다.

### 코드 예제

<details><summary>A minimal layer with prims and properties (usda)</summary>

```usda
#usda 1.0
(
    defaultPrim = "World"
)

def Xform "World"
{
    def Xform "Robot"
    {
        double3 xformOp:translate = (0, 0, 0.5)
        uniform token[] xformOpOrder = ["xformOp:translate"]

        def Cube "Base"
        {
            double size = 0.4
        }
    }
}
```

레이어 하나를 텍스트(.usda)로 본 모습입니다. World 안에 Robot, Robot 안에 Base가 있어 프림 세 개가 계층을 이룹니다. size와 xformOp:translate는 어트리뷰트입니다. 이 파일을 열면 스테이지가 됩니다.

</details>

<details><summary>Create a stage and inspect composed prims (python)</summary>

```python
from pxr import Usd, UsdGeom

stage = Usd.Stage.CreateInMemory()
world = UsdGeom.Xform.Define(stage, "/World")
robot = UsdGeom.Xform.Define(stage, "/World/Robot")
base = UsdGeom.Cube.Define(stage, "/World/Robot/Base")
base.GetSizeAttr().Set(0.4)

for prim in stage.Traverse():
    print(prim.GetPath(), prim.GetTypeName())

# Which layers contribute to the stage?
for layer in stage.GetLayerStack():
    print("layer:", layer.identifier)
```

Python으로 프림 세 개를 만들고 Traverse()로 스테이지의 프림을 차례로 출력합니다. GetLayerStack()은 이 스테이지에 참여하는 레이어(세션 레이어와 루트 레이어)를 보여 줍니다. 프림 목록과 레이어 목록이 서로 다르다는 점을 확인해 보세요.

</details>

### 시범 문제 (스테이지·레이어·프림·프로퍼티)

#### 문제 1. 초급 · 기억 (`Q-D1-001`)

In OpenUSD, what does a stage represent?

> OpenUSD에서 스테이지(Stage)는 무엇을 뜻합니까?

- **A.** A single USD file on disk that stores every prim of the scene in one place  
  디스크에 있는 USD 파일 하나로, 장면의 모든 프림을 한곳에 저장한 것
- **B.** The composed result of a root layer and the layers it brings in  
  루트 레이어와 그 레이어가 연결한 레이어들을 합친 결과
- **C.** The render delegate that draws the composed scene in a viewer  
  뷰어에서 합성된 장면을 그리는 렌더 델리게이트
- **D.** The top-level prim, such as /World, that groups all other prims  
  /World처럼 다른 모든 프림을 묶는 최상위 프림

<details><summary>정답과 해설 보기</summary>

정답: B. 스테이지는 레이어들을 합쳐 만든 최종 장면입니다.

왜 그런가요?  
레이어는 내용을 적어 둔 '재료'이고, 컴포지션(합성) 규칙으로 레이어들을 합친 '완성된 장면'이 스테이지입니다. 투명 필름(레이어)을 겹쳐 위에서 본 그림이 스테이지라고 생각하면 됩니다.

기억 팁: 파일(레이어)은 재료, 스테이지는 결과.

다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1–2단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 레이어와 스테이지 혼동] 파일 하나는 레이어입니다. 스테이지는 여러 레이어를 합친 결과이고, 장면의 프림이 파일 하나에 모여 있을 필요도 없습니다. |
| B | [정답] 스테이지는 처음 연 파일(루트 레이어)과 그 파일이 연결한 레이어들의 오피니언을 합친 최종 장면입니다. 뷰어나 시뮬레이터에 보이는 것이 바로 스테이지입니다. |
| C | [오답 · 함정: 그리는 쪽과 그려지는 쪽 혼동] 렌더 델리게이트는 스테이지를 읽어 이미지를 만드는 렌더러 쪽 부품입니다. 그림을 그리는 프로그램과 그 대상인 장면은 서로 다른 것입니다. |
| D | [오답 · 함정: 최상위 프림을 스테이지로 착각] /World 같은 최상위 프림도 스테이지 안에 있는 물체 하나일 뿐입니다. 스테이지는 프림이 아니라 모든 프림을 담고 있는 합성 결과입니다. |

기존 문항과 비교: 정답 D → B · 선택지 해설 평균 58자 → 98자 · 종합 해설 78자 → 216자

</details>

#### 문제 2. 초급 · 기억 (`Q-D1-002`)

Which statement best describes a layer?

> 레이어(Layer)를 가장 잘 설명한 것은 무엇입니까?

- **A.** The final composed scene that a viewer displays  
  뷰어가 보여 주는 최종 합성 장면
- **B.** A named option inside a variant set, chosen by a selection  
  배리언트 세트 안에서 선택으로 고르는 이름 있는 옵션
- **C.** A typed value, such as a size or mass, stored on a prim  
  크기나 질량처럼 프림에 저장된, 타입이 있는 값
- **D.** A document of opinions, usually stored as one USD file  
  오피니언을 적어 둔 문서로, 보통 USD 파일 하나

<details><summary>정답과 해설 보기</summary>

정답: D. 레이어는 오피니언을 적어 둔 문서입니다.

왜 그런가요?  
레이어 = 재료(문서), 스테이지 = 레이어를 합친 결과. 이 구분이 OpenUSD 전체의 출발점입니다. 오답 A는 스테이지, B는 배리언트, C는 어트리뷰트를 설명한 문장입니다.

기억 팁: 네 단어를 짝지어 기억하세요. 레이어-문서, 스테이지-결과, 프림-물체, 프로퍼티-데이터.

다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 1단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 레이어와 스테이지 혼동] 뷰어에 보이는 최종 장면은 스테이지입니다. 레이어는 그 스테이지를 만드는 재료입니다. |
| B | [오답 · 함정: 배리언트와 혼동] 배리언트 세트 안에서 고르는 옵션은 배리언트(Variant)입니다. 레이어는 옵션이 아니라 오피니언을 적어 둔 문서입니다. |
| C | [오답 · 함정: 어트리뷰트와 혼동] 타입이 있는 값은 어트리뷰트(Attribute)입니다. 레이어 안에 어트리뷰트 값이 적혀 있을 수는 있지만, 레이어 자체가 값은 아닙니다. |
| D | [정답] 레이어는 프림과 프로퍼티에 대한 오피니언을 담은 문서입니다. 보통 .usda나 .usdc 파일 하나가 레이어 하나이고, 메모리에만 있는 익명 레이어도 있습니다. |

기존 문항과 비교: 정답 C → D · 선택지 해설 평균 44자 → 88자 · 종합 해설 46자 → 232자

</details>

#### 문제 3. 초급 · 기억 (`Q-D1-003`)

A prim's data is stored in properties. What are the two kinds of properties?

> 프림(Prim)의 데이터는 프로퍼티(Property)에 담깁니다. 프로퍼티의 두 종류는 무엇입니까?

- **A.** Attributes and relationships  
  어트리뷰트(Attribute)와 릴레이션십(Relationship)
- **B.** Layers and the stages that compose them  
  레이어(Layer)와 레이어를 합친 스테이지(Stage)
- **C.** References and payloads  
  레퍼런스(Reference)와 페이로드(Payload)
- **D.** Metadata fields and time samples  
  메타데이터(Metadata) 필드와 타임 샘플(Time Sample)

<details><summary>정답과 해설 보기</summary>

정답: A. 프로퍼티는 어트리뷰트와 릴레이션십 두 종류입니다.

왜 그런가요?  
프림은 그릇이고 데이터는 프로퍼티에 담깁니다. 값을 담으면 어트리뷰트(예: size = 0.4), 다른 대상을 가리키면 릴레이션십(예: 그리퍼 → 고무 재질)입니다.

기억 팁: 어트리뷰트는 '값', 릴레이션십은 '화살표'.

다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 4단계

| 선택지 | 해설 |
|---|---|
| A | [정답] 어트리뷰트는 크기나 질량 같은 값을 담고, 릴레이션십은 재질이나 다른 프림 같은 대상을 가리킵니다. 프로퍼티는 이 두 종류뿐입니다. |
| B | [오답 · 함정: 담는 쪽과 담기는 것 혼동] 레이어와 스테이지는 프림을 담는 쪽(문서와 합성 결과)입니다. 프림 안에 들어 있는 데이터가 아닙니다. |
| C | [오답 · 함정: 아크와 혼동] 레퍼런스와 페이로드는 다른 파일의 내용을 가져오는 컴포지션 아크, 즉 '연결 방법'입니다. 데이터를 담는 프로퍼티가 아닙니다. |
| D | [오답 · 함정: 부가 정보와 혼동] 메타데이터는 프로퍼티와 따로 붙는 부가 정보이고, 타임 샘플은 어트리뷰트가 시간에 따라 가지는 값입니다. 둘 다 프로퍼티의 종류가 아닙니다. |

기존 문항과 비교: 정답 B → A · 선택지 해설 평균 38자 → 87자 · 종합 해설 69자 → 204자

</details>

#### 문제 4. 중급 · 적용 (`Q-D1-004`)

A stage is opened from shot.usda. shot.usda sublayers layout.usda and lighting.usda, and its /Cell/Robot prim references robot.usda. Which layers can contribute opinions to /Cell/Robot?

> shot.usda로 스테이지(Stage)를 열었습니다. shot.usda는 layout.usda와 lighting.usda를 서브레이어(Sublayer)로 두고, /Cell/Robot 프림(Prim)은 robot.usda를 레퍼런스(Reference)합니다. /Cell/Robot에 오피니언(Opinion)을 줄 수 있는 레이어(Layer)는 어느 것입니까?

- **A.** Only robot.usda, because a referenced prim gets all of its data from the asset  
  robot.usda뿐이다. 레퍼런스된 프림은 모든 데이터를 에셋에서만 받기 때문이다
- **B.** Only shot.usda, because only the root layer may override a referenced prim  
  shot.usda뿐이다. 레퍼런스된 프림은 루트 레이어만 덮어쓸 수 있기 때문이다
- **C.** All four: shot, layout, lighting and robot  
  네 개 모두: shot, layout, lighting, robot
- **D.** Exactly one layer, since every prim is defined in a single file  
  정확히 하나다. 모든 프림은 파일 하나에서만 정의되기 때문이다

<details><summary>정답과 해설 보기</summary>

정답: C. 네 레이어 모두 /Cell/Robot에 오피니언을 줄 수 있습니다.

왜 그런가요?  
shot.usda, layout.usda, lighting.usda는 하나의 레이어 스택을 이루고, robot.usda는 레퍼런스로 연결됩니다. 이 네 곳의 오피니언이 모두 모여 /Cell/Robot의 최종 모습이 정해집니다. (스테이지를 열면 생기는 세션 레이어도 참여할 수 있습니다.)

기억 팁: 한 물체의 값은 여러 파일이 나눠서 정한다.

다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 레퍼런스하면 에셋만 본다] 레퍼런스한 쪽(shot.usda와 그 서브레이어들)도 같은 프림에 오피니언을 줄 수 있고, 오히려 더 강합니다. 그래서 에셋을 고치지 않고 위치나 색을 바꿀 수 있습니다. |
| B | [오답 · 함정: 루트 레이어만 특별하다] layout.usda와 lighting.usda도 shot.usda의 레이어 스택에 속하므로 같은 프림에 오피니언을 적을 수 있습니다. |
| C | [정답] shot·layout·lighting은 같은 레이어 스택으로, robot.usda는 레퍼런스로 /Cell/Robot에 오피니언을 줄 수 있습니다. 한 프림이 여러 레이어의 내용을 모으는 것이 OpenUSD의 기본 동작입니다. |
| D | [오답 · 함정: 물체 하나 = 파일 하나] 프림은 여러 레이어에서 오피니언을 동시에 받을 수 있습니다. '한 물체는 한 파일에만 있다'는 이 레슨에서 바로잡은 대표적인 오해입니다. |

기존 문항과 비교: 정답 A → C · 선택지 해설 평균 73자 → 112자 · 종합 해설 65자 → 282자

</details>

#### 문제 5. 중급 · 이해 (`Q-D1-005`)

Which layer is stronger than the root layer and, by default, is not saved along with it?

> 루트 레이어(Root Layer)보다 강하고, 기본적으로 루트 레이어와 함께 저장되지 않는 레이어(Layer)는 무엇입니까?

- **A.** The first sublayer listed in the root layer  
  루트 레이어에 첫 번째로 나열된 서브레이어(Sublayer)
- **B.** The session layer created with the stage  
  스테이지와 함께 만들어지는 세션 레이어(Session Layer)
- **C.** The layer that holds the defaultPrim metadata  
  defaultPrim 메타데이터를 가진 레이어
- **D.** A layer brought in through a payload  
  페이로드(Payload)로 불러온 레이어

<details><summary>정답과 해설 보기</summary>

정답: B. 세션 레이어입니다.

왜 그런가요?  
레이어 스택의 강도는 세션 레이어 > 루트 레이어 > 서브레이어(앞쪽이 강함) 순입니다. 세션 레이어는 스테이지마다 하나씩 생기는 임시 작업 공간이라 파일과 함께 저장되지 않습니다.

기억 팁: 세션 = 이번 세션에만 쓰는 임시 메모, 그래서 가장 위에 놓이고 저장되지 않는다.

다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 5단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 첫 번째 서브레이어가 가장 강하다] 서브레이어는 자신을 포함하는 루트 레이어보다 약합니다. 목록의 첫 번째라도 마찬가지입니다. |
| B | [정답] 세션 레이어는 스테이지를 열 때 함께 생기는 임시 레이어로, 루트 레이어보다 강하고 기본적으로 저장되지 않습니다. 뷰어에서 잠깐 숨겨 보기 같은 '이번만 적용할 변경'에 씁니다. |
| C | [오답 · 함정: 메타데이터를 레이어로 착각] defaultPrim은 레이어가 아니라 레이어에 적는 메타데이터 항목입니다. 강도와도 관계가 없습니다. |
| D | [오답 · 함정: 나중에 불러오면 강하다] 페이로드로 가져온 내용은 강도 순서에서 로컬 레이어 스택보다 약합니다. 필요할 때 불러온다고 강해지지 않습니다. |

기존 문항과 비교: 정답 A → B · 선택지 해설 평균 44자 → 88자 · 종합 해설 43자 → 217자

</details>

#### 문제 6. 중급 · 적용 (`Q-D1-007`)

A reviewer says: "Our robot cell is made of 12 USD files, so the scene has 12 objects." What is the best correction?

> 리뷰어가 "우리 로봇 셀은 USD 파일 12개로 되어 있으니 장면에 물체가 12개 있다"고 말합니다. 가장 알맞은 정정은 무엇입니까?

- **A.** Not necessarily; files and prims do not map one to one  
  꼭 그렇지 않다. 파일과 프림은 일대일로 대응하지 않는다
- **B.** Correct, because each USD file must define exactly one root prim  
  맞다. 모든 USD 파일은 최상위 프림을 정확히 하나 정의해야 하기 때문이다
- **C.** Correct only when all 12 files use the binary .usdc format  
  12개 파일이 모두 바이너리 .usdc 포맷일 때만 맞다
- **D.** Incorrect, because the session layer adds a 13th object  
  틀렸다. 세션 레이어가 13번째 물체를 더하기 때문이다

<details><summary>정답과 해설 보기</summary>

정답: A. 파일과 프림은 일대일로 대응하지 않습니다.

왜 그런가요?  
로봇 하나의 모양, 위치, 색이 서로 다른 파일에서 올 수 있고, 반대로 배치 파일 하나에 물체 수백 개가 들어 있을 수 있습니다. 물체를 세려면 파일이 아니라 스테이지의 프림을 봐야 합니다.

기억 팁: 물체를 세려면 파일 목록이 아니라 스테이지의 프림 목록을 본다.

다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 6단계

| 선택지 | 해설 |
|---|---|
| A | [정답] 파일 하나에 프림이 수백 개 있을 수 있고, 프림 하나가 여러 파일에서 오피니언을 받을 수도 있습니다. 그래서 파일 수로 물체 수를 셀 수 없습니다. |
| B | [오답 · 함정: 파일마다 물체 하나] USD 파일 하나에 최상위 프림이 여러 개 있을 수 있고, 프림을 새로 정의하지 않고 덮어쓰기(over)만 담을 수도 있습니다. |
| C | [오답 · 함정: 포맷이 구조를 바꾼다] 텍스트(.usda)든 바이너리(.usdc)든 저장 방식은 물체 수와 관계없습니다. 포맷은 '어떻게 저장했는가'일 뿐입니다. |
| D | [오답 · 함정: 세션 레이어의 역할 오해] 세션 레이어는 물체를 추가하는 장치가 아니라 루트보다 강한 임시 레이어입니다. 결론(틀렸다)은 맞지만 이유가 틀렸습니다. |

기존 문항과 비교: 정답 D → A · 선택지 해설 평균 58자 → 91자 · 종합 해설 60자 → 225자

</details>

#### 문제 7. 고급 · 분석 (`Q-D1-008`)

On the stage, /Cell/Robot.sss:speed shows an unexpected value. You need to find which layer supplies the winning opinion. Which approach is the most direct?

> 스테이지(Stage)에서 /Cell/Robot.sss:speed 값이 예상과 다르게 보입니다. 어느 레이어(Layer)가 이기는 오피니언(Opinion)을 주는지 찾아야 합니다. 가장 직접적인 방법은 무엇입니까?

- **A.** Find the layer file saved most recently, since the latest edit wins  
  가장 최근에 저장된 레이어 파일을 찾는다. 마지막 편집이 이기기 때문이다
- **B.** Flatten the stage and look at the flattened layer for the source  
  스테이지를 평탄화(Flatten)한 뒤, 평탄화된 레이어에서 출처를 찾는다
- **C.** Open every layer in a text editor and keep the last value you find  
  모든 레이어를 텍스트 편집기로 열고 마지막에 찾은 값을 택한다
- **D.** Inspect the attribute's property stack, strongest opinion first  
  어트리뷰트의 프로퍼티 스택을 강한 순서대로 확인한다

<details><summary>정답과 해설 보기</summary>

정답: D. 프로퍼티 스택을 확인하는 것이 가장 직접적입니다.

왜 그런가요?  
프로퍼티 스택(Property Stack)은 한 어트리뷰트에 대한 모든 오피니언을 강한 순서로 줄 세운 목록입니다. 강도 규칙을 머릿속으로 계산하지 않아도 도구가 결과를 보여 주므로, '이 값은 어디서 왔지?'라는 질문의 정석 답입니다.

기억 팁: '어디서 왔지?' → 프로퍼티 스택(GetPropertyStack).

다시 볼 곳: 레슨 「스테이지·레이어·프림·프로퍼티」 7단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 최근 저장이 이긴다] 저장 시각은 강도와 관계없습니다. 강도는 레이어 스택 순서와 컴포지션 아크로 정해집니다. |
| B | [오답 · 함정: 평탄화하면 출처가 보인다] 평탄화하면 모든 오피니언이 최종 값 하나로 합쳐져 레이어 하나에 남습니다. 값이 어디서 왔는지에 대한 정보는 오히려 사라집니다. |
| C | [오답 · 함정: 마지막 값이 이긴다] '마지막에 찾은 값'이 이긴다는 규칙은 없습니다. 손으로 찾으면 레퍼런스나 배리언트 같은 아크의 효과도 놓치기 쉽습니다. |
| D | [정답] Python의 attr.GetPropertyStack()은 그 어트리뷰트에 오피니언을 준 위치를 강한 순서대로 보여 줍니다. 목록에서 실제 값을 가진 가장 위 항목의 레이어가 출처입니다. usdview에서도 같은 정보를 볼 수 있습니다. |

기존 문항과 비교: 정답 B → D · 선택지 해설 평균 62자 → 98자 · 종합 해설 82자 → 257자

</details>

---

## 레슨: 강도 순서: LIVRPS와 LIVERPS

`L-D2-02` · 고급 · 예상 45분 (기존 40분)

![왼쪽은 레이어 스택의 강도 순서(세션, 루트, 서브레이어), 오른쪽은 LIVERPS 사다리를 위에서 아래로 강한 순서로 그린 그림](diagrams/L-D2-02-strength-ladder.svg)

### 핵심 요약 (summaryKo)

- 같은 값에 오피니언이 여러 개면 가장 강한 하나만 최종 값이 되며, 합치거나 평균내지 않습니다.
- 레이어 스택 안에서는 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어 순으로 강합니다.
- 아크끼리는 LIVRPS(최신 표기 LIVERPS): 로컬 > 인헤릿 > 배리언트 > (리로케이트) > 레퍼런스 > 페이로드 > 스페셜라이즈.
- 강도는 구조로 정해지며 저장 시각과 무관합니다. 중첩된 구조는 안쪽부터 판단합니다.

### 본문 (explanationKo, 앱의 '한국어 상세 해설'에 그대로 표시됨)

**【이 레슨의 목표】**

같은 값에 대해 여러 레이어가 서로 다른 내용을 적었을 때, 어느 것이 최종 값이 되는지 순서대로 판단할 수 있게 됩니다. 컴포지션 영역에서 가장 많이 묻는 주제입니다.

**【핵심 먼저: 3줄 요약】**

① 같은 값에 오피니언이 여러 개면 가장 강한 하나만 최종 값이 됩니다. 값을 더하거나 평균내지 않습니다.  
② 강도는 '어디에, 어떤 방식으로 연결되었는가'로 정해집니다. 저장 시각이나 파일 이름과는 무관합니다.  
③ 두 가지 순서만 기억합니다. 레이어 스택 순서(세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어)와 아크 순서 LIVRPS입니다.

**【쉬운 비유: 회사의 결재 권한】**

같은 일에 여러 사람이 서로 다른 지시를 내리면, '누가 마지막에 말했는가'가 아니라 '누구의 권한이 더 높은가'로 결정됩니다. 권한은 직책으로 미리 정해져 있습니다. OpenUSD도 같습니다. 각 오피니언의 권한(강도)은 그 오피니언이 어떤 자리, 어떤 연결 방식으로 들어왔는지로 미리 정해져 있습니다.

**1단계. 왜 강도 규칙이 필요한가**

로봇 에셋 파일에는 최대 속도 sss:maxSpeed = 1.5가 적혀 있고, 셀의 안전 담당은 같은 값을 0.25로 낮추고 싶습니다. 두 오피니언이 같은 어트리뷰트를 가리키므로 결과는 하나여야 합니다. 이때 어느 쪽이 이길지를 정하는 규칙이 강도 순서(Strength Ordering)입니다.

**2단계. 첫 번째 순서: 레이어 스택 안에서**

레이어 스택(Layer Stack)은 루트 레이어, 그 서브레이어(Sublayer)들, 세션 레이어를 순서대로 묶은 목록입니다. 강한 순서는 다음과 같습니다.  
[세션 레이어] 가장 강함  
↓  
[루트 레이어] shot.usda  
↓  
[subLayers 목록의 첫 번째] safety.usda  
↓  
[subLayers 목록의 두 번째] layout.usda  가장 약함  
기억 팁: subLayers 목록에서 '위에 적힌 것'이 이깁니다. 나중에 적용된다고 이기는 것이 아닙니다.

**3단계. 두 번째 순서: 아크끼리 비교하는 LIVRPS**

아크(Arc)는 다른 곳의 데이터를 이 프림으로 연결해 오는 방법입니다. 강한 것부터 순서대로 외웁니다.  
L 로컬(Local): 지금 레이어 스택에 직접 적은 값 → '내가 직접 적은 것'  
I 인헤릿(Inherits): 공통 클래스에서 물려받은 값 → '회사 표준'  
V 배리언트 세트(VariantSets): 선택된 배리언트 안의 값 → '고른 옵션'  
R 레퍼런스(References): 가져온 에셋 안의 값 → '납품받은 원본'  
P 페이로드(Payloads): 필요할 때 불러오는 데이터 안의 값 → '나중에 싣는 짐'  
S 스페셜라이즈(Specializes): 어디서든 덮어쓸 수 있는 기본값 → '가장 약한 추천값'

**【참고: LIVERPS】**

최신 OpenUSD는 V와 R 사이에 리로케이트(Relocates, E)를 넣어 LIVERPS라고도 씁니다. 시험에서는 두 표기가 모두 보일 수 있으니 둘 다 알아 둡니다.

**4단계. 문제를 푸는 3단계 절차**

① 같은 프림, 같은 프로퍼티에 대한 오피니언을 모두 찾습니다.  
② 각 오피니언 옆에 '어떻게 들어왔는지'(레이어 스택의 몇 번째, 또는 L·I·V·R·P·S 중 무엇)를 적습니다.  
③ 가장 강한 하나를 고릅니다. 값을 합치거나 평균내지 않습니다.  
예) 레퍼런스한 에셋은 1.5, 선택된 배리언트 'safe'는 0.25, 로컬 값은 없음 → V가 R보다 강하므로 0.25.

**5단계. 고급: 아크 안에 또 아크가 있을 때**

레퍼런스로 가져온 에셋 안에도 자기만의 레이어 스택과 아크가 있습니다. 이때는 안쪽부터 판단합니다. 에셋 안에서 먼저 승자를 정하고, 바깥에서 보면 그 에셋 전체가 'R' 한 칸이 됩니다.  
예) asset.usda가 color = blue, 그 서브레이어 detail.usda가 color = red를 적었다면, 에셋 안에서는 포함하는 쪽(asset.usda)이 서브레이어보다 강하므로 blue가 이깁니다. 바깥 샷에 로컬 값이 없으면 최종 값도 blue입니다.

**6단계. 실제로 확인하는 방법**

Python에서 attr.GetPropertyStack()을 호출하면 그 어트리뷰트에 오피니언을 준 위치가 강한 순서대로 나옵니다. usdview에서도 프로퍼티를 선택하면 어느 레이어가 값을 주는지 볼 수 있습니다. 문제를 풀다 헷갈리면 실습 가이드의 강도 순서 예제를 직접 실행해 보세요.

**【스스로 확인】**

Q1. subLayers = [a.usda, b.usda]에서 둘 다 같은 값을 적었다면? → a.usda가 이깁니다. 앞쪽이 강합니다.  
Q2. 레퍼런스(x = 1)와 페이로드(x = 2)가 모두 있고 로컬 값이 없다면? → 1입니다. R이 P보다 강합니다.  
Q3. b.usda를 방금 다시 저장했다면 결과가 바뀌나요? → 아니요. 강도는 구조로 정해집니다.

**【시험 영어】**

strongest opinion wins = 가장 강한 오피니언이 최종 값이 된다  
strength ordering = 강도 순서  
local opinion = 현재 레이어 스택에 직접 적은 오피니언  
weaker than / stronger than = ~보다 약한 / ~보다 강한

### 핵심 용어

| 용어 | 한국어 | 쉬운 풀이 |
|---|---|---|
| Strength ordering | 강도 순서 | 같은 값에 오피니언이 여러 개일 때 어느 것이 이길지 정하는 규칙. 구조로 정해지며 시간과 무관하다. |
| Layer stack | 레이어 스택 | 루트 레이어, 그 서브레이어들, 세션 레이어를 강한 순서로 묶은 목록. 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어. |
| LIVRPS / LIVERPS | 아크 강도 순서 약어 | Local, Inherits, VariantSets, (Relocates), References, Payloads, Specializes. 왼쪽이 강하다. |
| Local opinion | 로컬 오피니언 | 지금 보고 있는 레이어 스택에 직접 적은 오피니언. 아크로 가져온 어떤 값보다 강하다. |
| Property stack | 프로퍼티 스택 | 한 프로퍼티에 오피니언을 준 위치를 강한 순서로 나열한 목록. attr.GetPropertyStack()으로 본다. |

### 로봇 활용 예시

**에셋 원본을 고치지 않고 안전 속도 낮추기**

협동로봇 에셋 파일에는 제조사 기본 최대 속도 1.5가 들어 있습니다. 현장 안전 담당은 셀 파일의 안전 레이어(로컬)에 0.25를 적습니다. 로컬이 레퍼런스보다 강하므로 에셋 원본은 그대로 두고 이 셀에서만 안전 속도가 적용됩니다. 나중에 제조사가 에셋을 업데이트해도 안전 값은 유지됩니다.

### 자주 하는 오해

- 가장 최근에 저장한 파일이 이긴다고 생각한다 → 강도는 구조로 정해지며 저장 시각과 무관합니다.
- subLayers 목록에서 뒤쪽이 이긴다고 생각한다 → 앞쪽(위에 적힌 것)이 더 강합니다.
- 페이로드는 나중에 로드되니 레퍼런스를 덮어쓴다고 생각한다 → 로드 시점과 강도는 무관하며 R이 P보다 강합니다.
- 배리언트는 프림에 직접 붙어 있으니 가장 강하다고 생각한다 → 로컬과 인헤릿이 배리언트보다 강합니다.
- 충돌하는 값을 합치거나 평균낸다고 생각한다 → 가장 강한 하나만 남습니다.

### 헷갈리는 용어 비교

- **LIVRPS vs LIVERPS**: LIVERPS는 LIVRPS의 V와 R 사이에 Relocates(E)를 넣은 최신 표기입니다. 나머지 순서는 같습니다.
- **Inherits vs Specializes**: 둘 다 공통 클래스의 값을 전해 주지만, 인헤릿은 두 번째로 강하고 스페셜라이즈는 가장 약합니다.
- **Earlier sublayer vs Later sublayer**: subLayers 목록의 앞쪽이 강합니다. '나중에 적용되니 이긴다'는 흔한 오해입니다.
- **Load order vs Strength**: 로드 순서는 언제 읽느냐의 문제이고, 강도는 누가 이기느냐의 문제입니다. 둘은 관계가 없습니다.

### 코드 예제

<details><summary>Local beats reference, earlier sublayer beats later (python)</summary>

```python
from pxr import Usd, Sdf

def layer(text):
    l = Sdf.Layer.CreateAnonymous(".usda")
    l.ImportFromString("#usda 1.0\n" + text)
    return l

asset = layer('(\n defaultPrim = "Arm"\n)\ndef Xform "Arm"\n{\n double sss:speed = 1\n}\n')
fast = layer('over "Cell"\n{\n over "Arm"\n {\n double sss:speed = 3\n }\n}\n')
slow = layer('over "Cell"\n{\n over "Arm"\n {\n double sss:speed = 2\n }\n}\n')

root = layer('def Xform "Cell"\n{\n def "Arm" (\n references = @%s@\n )\n {\n }\n}\n' % asset.identifier)
root.subLayerPaths = [fast.identifier, slow.identifier]

stage = Usd.Stage.Open(root)
attr = stage.GetPrimAtPath("/Cell/Arm").GetAttribute("sss:speed")
print(attr.Get())   # 3.0 -> first sublayer (local) beats later sublayer and the reference
for spec in attr.GetPropertyStack():
    print(spec.layer.identifier[-12:], spec.default)
```

같은 sss:speed 값을 세 곳에서 적었습니다. 첫 번째 서브레이어(3), 두 번째 서브레이어(2), 레퍼런스한 에셋(1)입니다. 결과는 3입니다. GetPropertyStack()의 출력 순서가 곧 강한 순서이므로, 첫 번째 서브레이어 → 두 번째 서브레이어 → 레퍼런스 순으로 나옵니다.

</details>

<details><summary>A variant opinion beats a referenced opinion (usda)</summary>

```usda
#usda 1.0

def Xform "Robot" (
    prepend references = @./robot_asset.usda@
    variants = {
        string speedMode = "safe"
    }
    prepend variantSets = "speedMode"
)
{
    variantSet "speedMode" = {
        "safe" {
            double sss:maxSpeed = 0.25
        }
        "fast" {
            double sss:maxSpeed = 1.5
        }
    }
}
```

robot_asset.usda(레퍼런스, R)에 sss:maxSpeed가 있어도, 같은 프림에서 선택된 배리언트 'safe'(V)의 0.25가 이깁니다. V가 R보다 강하기 때문입니다. 이 프림에 직접(로컬, L) 값을 적으면 배리언트보다도 강합니다.

</details>

### 시범 문제 (강도 순서: LIVRPS와 LIVERPS)

#### 문제 1. 초급 · 기억 (`Q-D2-009`)

Which list shows the LIVRPS composition arcs in order from strongest to weakest?

> LIVRPS 컴포지션(Composition) 아크를 강한 것부터 약한 것 순서로 바르게 나열한 것은 무엇입니까?

- **A.** Local, References, Inherits, VariantSets, Payloads, Specializes  
  로컬 > 레퍼런스 > 인헤릿 > 배리언트 세트 > 페이로드 > 스페셜라이즈
- **B.** Local, Inherits, VariantSets, Payloads, References, Specializes  
  로컬 > 인헤릿 > 배리언트 세트 > 페이로드 > 레퍼런스 > 스페셜라이즈
- **C.** Local, Inherits, VariantSets, References, Payloads, Specializes  
  로컬 > 인헤릿 > 배리언트 세트 > 레퍼런스 > 페이로드 > 스페셜라이즈
- **D.** Specializes, Payloads, References, VariantSets, Inherits, Local  
  스페셜라이즈 > 페이로드 > 레퍼런스 > 배리언트 세트 > 인헤릿 > 로컬

<details><summary>정답과 해설 보기</summary>

정답: C. Local > Inherits > VariantSets > References > Payloads > Specializes입니다.

왜 그런가요?  
LIVRPS는 아크 이름의 첫 글자를 강한 순서로 이어 붙인 약어입니다. 오답들은 실제로 학습자가 자주 헷갈리는 순서(R을 앞에 둠, P와 R을 바꿈, 방향을 거꾸로 읽음)를 그대로 옮긴 것입니다.

기억 팁: '내가 직접 적은 것(L) > 회사 표준(I) > 고른 옵션(V) > 납품받은 원본(R) > 나중에 싣는 짐(P) > 가장 약한 추천값(S)'.

다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 레퍼런스를 너무 앞에 둠] 인헤릿(I)과 배리언트 세트(V)가 레퍼런스(R)보다 강합니다. 약어 L-I-V-R-P-S의 글자 순서를 그대로 따르면 됩니다. |
| B | [오답 · 함정: 페이로드가 레퍼런스보다 강하다] R과 P의 순서가 바뀌었습니다. 레퍼런스가 페이로드보다 강합니다. 페이로드를 나중에 불러온다고 강해지지 않습니다. |
| C | [정답] LIVRPS의 글자 순서 그대로입니다. 최신 표기 LIVERPS는 V와 R 사이에 리로케이트(Relocates)를 넣습니다. |
| D | [오답 · 함정: 순서 방향을 거꾸로 읽음] 약한 것부터 나열한 순서입니다. 문제는 '강한 것부터(strongest to weakest)'를 묻습니다. 순서 문제에서는 방향을 나타내는 영어 표현을 꼭 확인하세요. |

기존 문항과 비교: 정답 C → C · 선택지 해설 평균 38자 → 95자 · 종합 해설 39자 → 328자

</details>

#### 문제 2. 초급 · 적용 (`Q-D2-010`)

A root layer has subLayers = [@safety.usda@, @layout.usda@]. Both sublayers set the same attribute with different values. Which value appears on the stage?

> 루트 레이어(Root Layer)에 subLayers = [@safety.usda@, @layout.usda@]가 있고, 두 서브레이어(Sublayer)가 같은 어트리뷰트(Attribute)에 서로 다른 값을 적었습니다. 스테이지(Stage)에는 어느 값이 나타납니까?

- **A.** The value from layout.usda, because later entries override earlier ones  
  layout.usda의 값. 뒤쪽 항목이 앞쪽을 덮어쓰기 때문이다
- **B.** The value from whichever file was saved most recently  
  가장 최근에 저장된 파일의 값
- **C.** Neither; conflicting values cause a composition error  
  둘 다 아니다. 값이 충돌하면 컴포지션 오류가 난다
- **D.** The value from safety.usda, because earlier entries are stronger  
  safety.usda의 값. 앞쪽 항목이 더 강하기 때문이다

<details><summary>정답과 해설 보기</summary>

정답: D. 목록 앞쪽의 safety.usda가 이깁니다.

왜 그런가요?  
레이어 스택 안의 강도는 세션 > 루트 > 앞쪽 서브레이어 > 뒤쪽 서브레이어 순입니다. 안전 담당의 값이 배치 담당보다 우선해야 한다면 safety.usda를 목록 앞에 두는 것이 올바른 설계입니다.

기억 팁: subLayers 목록은 '위에 적힌 것이 이긴다'.

다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 2단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 나중에 적용된 것이 이긴다] 서브레이어 목록에서는 뒤쪽이 더 약합니다. '나중에 덮어쓴다'는 직관과 반대이니 주의하세요. |
| B | [오답 · 함정: 최근 저장이 이긴다] 저장 시각은 강도와 관계없습니다. 파일을 다시 저장해도 결과는 바뀌지 않습니다. |
| C | [오답 · 함정: 충돌은 오류다] 같은 값에 오피니언이 여러 개 있는 것은 정상입니다. 오류 없이 가장 강한 하나가 선택됩니다. |
| D | [정답] subLayers 목록에서는 앞쪽(위에 적힌 것)이 더 강합니다. 그래서 '이겨야 하는 레이어'를 목록 앞에 둡니다. |

기존 문항과 비교: 정답 A → D · 선택지 해설 평균 20자 → 71자 · 종합 해설 28자 → 232자

</details>

#### 문제 3. 초급 · 이해 (`Q-D2-011`)

Which statement about LIVRPS strength ordering is correct?

> LIVRPS 강도 순서에 대한 설명으로 옳은 것은 무엇입니까?

- **A.** Specializes is weaker than Payloads  
  스페셜라이즈(Specializes)는 페이로드(Payload)보다 약하다
- **B.** Payloads are stronger than References  
  페이로드(Payload)는 레퍼런스(Reference)보다 강하다
- **C.** Inherits are weaker than VariantSets  
  인헤릿(Inherits)은 배리언트 세트(Variant Set)보다 약하다
- **D.** References are stronger than Local opinions  
  레퍼런스(Reference)는 로컬 오피니언(Opinion)보다 강하다

<details><summary>정답과 해설 보기</summary>

정답: A. 스페셜라이즈는 페이로드보다 약합니다.

왜 그런가요?  
LIVRPS에서 왼쪽 글자일수록 강합니다. S(스페셜라이즈)는 맨 끝이므로 P(페이로드)를 포함한 모든 아크보다 약합니다. 나머지 선택지는 모두 두 아크의 순서를 거꾸로 적은 문장입니다.

기억 팁: 두 아크를 비교할 때는 L-I-V-R-P-S에서 누가 더 왼쪽인지만 보면 된다.

다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계

| 선택지 | 해설 |
|---|---|
| A | [정답] 스페셜라이즈는 LIVRPS의 마지막(S)으로 가장 약합니다. 그래서 어디서든 덮어쓸 수 있는 기본값을 줄 때 씁니다. |
| B | [오답 · 함정: 나중에 불러오면 강하다] 레퍼런스(R)가 페이로드(P)보다 강합니다. 로드 시점은 강도와 관계없습니다. |
| C | [오답 · 함정: 내 프림에 붙은 옵션이 더 강하다] 인헤릿(I)이 배리언트 세트(V)보다 강합니다. 약어에서 I가 V보다 앞에 있습니다. |
| D | [오답 · 함정: 원본 에셋이 가장 강하다] 로컬(L)이 가장 강합니다. 그래서 에셋 원본을 고치지 않고 내 레이어에서 값을 덮어쓸 수 있습니다. |

기존 문항과 비교: 정답 D → A · 선택지 해설 평균 27자 → 74자 · 종합 해설 28자 → 234자

</details>

#### 문제 4. 중급 · 적용 (`Q-D2-012`)

A robot prim references robot.usda, which sets sss:maxSpeed = 1.5. On the same prim, the selected variant 'safe' sets sss:maxSpeed = 0.25. There is no local opinion. Which value wins?

> 로봇 프림(Prim)이 robot.usda를 레퍼런스(Reference)하고, robot.usda에는 sss:maxSpeed = 1.5가 적혀 있습니다. 같은 프림에서 선택된 배리언트(Variant) 'safe'는 sss:maxSpeed = 0.25를 적습니다. 로컬 오피니언(Opinion)은 없습니다. 어느 값이 이깁니까?

- **A.** 1.5, because the asset file that defines the robot has the final say  
  1.5. 로봇을 정의한 에셋 파일이 최종 결정권을 가지기 때문이다
- **B.** 0.25, because variant sets are stronger than references  
  0.25. 배리언트 세트가 레퍼런스보다 강하기 때문이다
- **C.** 1.5, because references are stronger than variant sets  
  1.5. 레퍼런스가 배리언트 세트보다 강하기 때문이다
- **D.** Neither; the conflict leaves the attribute without a value  
  둘 다 아니다. 충돌 때문에 어트리뷰트에 값이 없게 된다

<details><summary>정답과 해설 보기</summary>

정답: B. 선택된 배리언트의 0.25가 이깁니다.

왜 그런가요?  
같은 프림에 대한 오피니언이 레퍼런스(R)와 배리언트(V) 두 경로로 들어왔습니다. V가 R보다 강하므로 0.25입니다. 만약 이 프림에 로컬 값(L)을 직접 적었다면 그 값이 배리언트보다도 강합니다.

기억 팁: 문제 속 각 값 옆에 L·I·V·R·P·S 중 무엇인지 적어 보면 바로 풀린다.

다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 4단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 정의한 파일이 이긴다] 프림을 처음 정의(def)한 파일이 이긴다는 규칙은 없습니다. 어떤 아크로 들어왔는지가 강도를 정합니다. |
| B | [정답] LIVRPS에서 V(배리언트 세트)가 R(레퍼런스)보다 앞에 있으므로 선택된 배리언트의 0.25가 이깁니다. |
| C | [오답 · 함정: 순서를 거꾸로 기억] V와 R의 순서가 반대입니다. 약어 L-I-V-R-P-S에서 V가 R보다 왼쪽입니다. |
| D | [오답 · 함정: 충돌하면 값이 사라진다] 오피니언이 여러 개여도 값이 사라지지 않습니다. 가장 강한 하나가 선택됩니다. |

기존 문항과 비교: 정답 B → B · 선택지 해설 평균 27자 → 70자 · 종합 해설 24자 → 243자

</details>

#### 문제 5. 중급 · 적용 (`Q-D2-013`)

A prim has a reference that sets x = 1 and a payload that sets x = 2. The payload is loaded, and there is no local opinion. What is x?

> 어떤 프림(Prim)에 x = 1을 적은 레퍼런스(Reference)와 x = 2를 적은 페이로드(Payload)가 있습니다. 페이로드는 로드된 상태이고 로컬 오피니언(Opinion)은 없습니다. x는 무엇입니까?

- **A.** 1, because references are stronger than payloads  
  1. 레퍼런스가 페이로드보다 강하기 때문이다
- **B.** 2, because the payload is loaded last and overrides the reference  
  2. 페이로드가 마지막에 로드되어 레퍼런스를 덮어쓰기 때문이다
- **C.** 2, because payloads are the strongest kind of arc  
  2. 페이로드가 가장 강한 아크이기 때문이다
- **D.** It depends on which file was saved most recently  
  어느 파일을 더 최근에 저장했는지에 따라 다르다

<details><summary>정답과 해설 보기</summary>

정답: A. 레퍼런스 값 1이 이깁니다.

왜 그런가요?  
페이로드는 '필요할 때만 불러오는 레퍼런스'라고 생각하면 쉽습니다. 불러오는 시점을 조절할 수 있을 뿐, 강도는 레퍼런스보다 한 단계 약합니다.

기억 팁: R 다음이 P. 로드 순서와 강도는 다른 이야기.

다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3단계

| 선택지 | 해설 |
|---|---|
| A | [정답] LIVRPS에서 R(레퍼런스)이 P(페이로드)보다 강하므로 1입니다. 페이로드가 로드되어 있어도 강도는 그대로입니다. |
| B | [오답 · 함정: 나중에 로드되면 이긴다] 로드 시점은 강도와 관계없습니다. 강도는 구조(어떤 아크인가)로 정해집니다. |
| C | [오답 · 함정: 무거운 데이터가 우선한다] 페이로드는 스페셜라이즈 다음으로 약한 아크입니다. |
| D | [오답 · 함정: 최근 저장이 이긴다] 저장 시각은 강도와 관계없습니다. 같은 구조라면 언제나 같은 결과가 나옵니다. |

기존 문항과 비교: 정답 C → A · 선택지 해설 평균 26자 → 63자 · 종합 해설 22자 → 188자

</details>

#### 문제 6. 고급 · 분석 (`Q-D2-015`)

A prim inherits from the class prim /_RobotBase, which sets x = 5. The prim also has a selected variant that sets x = 7. There is no local opinion. What is x, and why?

> 어떤 프림(Prim)이 클래스 프림 /_RobotBase를 인헤릿(Inherits)하며, /_RobotBase는 x = 5를 적습니다. 이 프림에는 x = 7을 적은 배리언트(Variant)도 선택되어 있습니다. 로컬 오피니언(Opinion)은 없습니다. x는 무엇이며 그 이유는 무엇입니까?

- **A.** 7, because the variant is authored on the prim itself  
  7. 배리언트가 그 프림 자체에 적혀 있기 때문이다
- **B.** 7, because the variant was selected after the class was defined  
  7. 클래스가 정의된 뒤에 배리언트가 선택되었기 때문이다
- **C.** 5, because inherits are stronger than variant sets  
  5. 인헤릿이 배리언트 세트보다 강하기 때문이다
- **D.** 12, because opinions from different arcs are added together  
  12. 서로 다른 아크의 오피니언은 더해지기 때문이다

<details><summary>정답과 해설 보기</summary>

정답: C. 인헤릿의 값 5가 이깁니다.

왜 그런가요?  
고급 문제의 함정은 '배리언트가 내 프림에 붙어 있으니 더 강할 것'이라는 직관입니다. 하지만 강도는 어떤 아크로 들어왔는지로만 정해지고, I는 V보다 강합니다. 클래스로 여러 로봇에 한 번에 적용한 값이 개별 배리언트보다 우선한다는 뜻입니다.

기억 팁: 직관보다 약어. 값마다 L·I·V·R·P·S 꼬리표를 붙이고 가장 왼쪽을 고른다.

다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 3–4단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 내 프림에 붙어 있으니 가장 강하다] 배리언트가 그 프림에 적혀 있어도 배리언트 안의 값은 V 단계입니다. 로컬(L)과 인헤릿(I)이 V보다 강합니다. |
| B | [오답 · 함정: 나중에 한 것이 이긴다] 무엇을 먼저 만들었는지는 강도와 관계없습니다. 강도는 구조로 정해집니다. |
| C | [정답] LIVRPS에서 I(인헤릿)가 V(배리언트 세트)보다 강합니다. 그래서 클래스의 값 5가 이깁니다. |
| D | [오답 · 함정: 값이 합쳐진다] OpenUSD는 오피니언을 더하거나 평균내지 않습니다. 가장 강한 하나만 남습니다. |

기존 문항과 비교: 정답 B → C · 선택지 해설 평균 28자 → 71자 · 종합 해설 38자 → 264자

</details>

#### 문제 7. 고급 · 분석 (`Q-D2-016`)

A shot's root layer references asset.usda. Inside asset.usda, the sublayer detail.usda sets color = red, while asset.usda itself sets color = blue. The shot authors no color. What is the composed color?

> 샷의 루트 레이어(Root Layer)가 asset.usda를 레퍼런스(Reference)합니다. asset.usda 안에서는 서브레이어(Sublayer) detail.usda가 color = red를, asset.usda 자신은 color = blue를 적습니다. 샷은 color를 적지 않습니다. 합성된 color는 무엇입니까?

- **A.** red, because detail.usda is deeper in the graph and therefore more specific  
  red. detail.usda가 더 깊은 곳에 있어 더 구체적이기 때문이다
- **B.** red, because a sublayer overrides the layer that includes it  
  red. 서브레이어가 자신을 포함하는 레이어를 덮어쓰기 때문이다
- **C.** No value, because a referenced asset cannot have its own sublayers  
  값이 없다. 레퍼런스된 에셋은 자체 서브레이어를 가질 수 없기 때문이다
- **D.** blue, because asset.usda is stronger than its own sublayer  
  blue. asset.usda가 자기 서브레이어보다 강하기 때문이다

<details><summary>정답과 해설 보기</summary>

정답: D. blue입니다.

왜 그런가요?  
아크 안에 또 다른 구조가 있으면 안쪽부터 판단합니다. ① 에셋 안: asset.usda(blue) > detail.usda(red) → blue. ② 바깥: 그 에셋 전체가 레퍼런스(R) 한 칸이고, 샷의 로컬 값이 없으므로 blue가 그대로 최종 값이 됩니다.

기억 팁: 중첩 구조는 '안쪽에서 승자 → 바깥에서 다시 비교' 두 번에 나눠 푼다.

다시 볼 곳: 레슨 「강도 순서: LIVRPS와 LIVERPS」 5단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 깊을수록 구체적이고 강하다] 구조에서 더 깊이 있다고 강해지지 않습니다. 같은 레이어 스택 안의 규칙을 따릅니다. |
| B | [오답 · 함정: 서브레이어가 위에 덮인다] 반대입니다. 서브레이어를 포함하는 레이어(asset.usda)가 서브레이어보다 강합니다. |
| C | [오답 · 함정: 레퍼런스하면 내부 구조가 사라진다] 레퍼런스된 에셋도 자기 레이어 스택(서브레이어 포함)을 그대로 가지고 옵니다. |
| D | [정답] 에셋 안에서 먼저 승자를 정합니다. 포함하는 레이어(asset.usda)가 서브레이어(detail.usda)보다 강하므로 blue이고, 샷에 로컬 값이 없으므로 최종 값도 blue입니다. |

기존 문항과 비교: 정답 A → D · 선택지 해설 평균 44자 → 82자 · 종합 해설 56자 → 262자

</details>

---

## 레슨: Hydra 아키텍처

`L-D4-02` · 중급 · 예상 35분 (기존 30분)

![USD 스테이지에서 씬 델리게이트, 렌더 인덱스를 거쳐 세 개의 렌더 델리게이트로 데이터가 한 방향으로 흐르는 그림](diagrams/L-D4-02-hydra-flow.svg)

### 핵심 요약 (summaryKo)

- Hydra는 장면 데이터와 렌더러 사이를 이어 주는 OpenUSD의 렌더링 프레임워크입니다.
- 씬 델리게이트(UsdImaging) → 렌더 인덱스 → 렌더 델리게이트 순으로 데이터가 한 방향으로 흐릅니다.
- OpenUSD에는 실시간 렌더 델리게이트 Storm(HdStorm)이 포함되어 있고 usdview가 이를 사용합니다.
- 렌더 델리게이트는 데이터를 읽기만 하므로, 렌더러를 바꿔도 USD 레이어는 바뀌지 않습니다.

### 본문 (explanationKo, 앱의 '한국어 상세 해설'에 그대로 표시됨)

**【이 레슨의 목표】**

OpenUSD 장면이 화면의 이미지가 되기까지의 구조인 Hydra를 설명하고, 렌더러를 바꿔도 USD 데이터가 바뀌지 않는 이유를 말할 수 있게 됩니다.

**【핵심 먼저: 3줄 요약】**

① Hydra는 '장면 데이터'와 '그림을 그리는 렌더러' 사이를 이어 주는 OpenUSD의 렌더링 프레임워크입니다.  
② 세 부분으로 나뉩니다. 씬 델리게이트(데이터 공급) → 렌더 인덱스(변경 관리) → 렌더 델리게이트(실제 그리기).  
③ 렌더 델리게이트는 데이터를 읽기만 합니다. 렌더러를 바꿔도 USD 파일 내용은 바뀌지 않습니다.

**【쉬운 비유: 문서와 프린터 드라이버】**

문서 하나를 사무실의 여러 프린터로 출력할 수 있는 것은 프린터마다 드라이버가 있기 때문입니다. 문서 프로그램은 인쇄 기능을 한 번만 만들고, 프린터 회사는 드라이버만 만들면 됩니다. Hydra에서는 렌더 델리게이트가 이 '프린터 드라이버' 역할입니다. 그리고 인쇄를 한다고 원본 문서가 바뀌지 않듯, 렌더링을 한다고 USD 레이어가 바뀌지 않습니다.

**1단계. 렌더러란 무엇이고, 왜 Hydra가 필요한가**

렌더러(Renderer)는 3D 장면 데이터를 받아 화면에 보이는 이미지로 만드는 프로그램입니다. 빠르게 미리 보는 실시간 렌더러도 있고, 시간이 걸려도 사진처럼 만드는 고품질 렌더러도 있습니다. 앱마다 렌더러마다 연결 코드를 따로 만들면 일이 끝없이 늘어납니다. Hydra는 그 사이에 공통 연결 구조를 두어 이 문제를 줄입니다.

**2단계. Hydra의 세 부분**

• 씬 델리게이트(Scene Delegate): 장면 정보를 Hydra가 이해하는 형태로 넘겨줍니다. USD 스테이지는 UsdImaging이 이 역할을 합니다. 비유로는 '문서를 인쇄용 데이터로 바꾸는 단계'입니다.  
• 렌더 인덱스(Render Index): 무엇이 바뀌었는지 추적하고, 그릴 대상을 관리하는 목록입니다. 비유로는 '인쇄 대기열'입니다.  
• 렌더 델리게이트(Render Delegate): 렌더 인덱스와 씬 델리게이트의 정보를 받아 실제 이미지를 만드는 렌더러 연결부입니다. 비유로는 '프린터 드라이버'입니다.

**3단계. 데이터가 흐르는 방향**

[USD 스테이지] 레이어들을 합친 장면  
↓  
[씬 델리게이트] UsdImaging이 장면 정보를 넘김  
↓  
[렌더 인덱스] 변경 사항을 추적하고 그릴 대상을 관리  
↓  
[렌더 델리게이트] Storm(실시간 미리보기), 고품질 렌더러, 센서 시뮬레이션용 렌더러 등  
↓  
[이미지]  
화살표는 한 방향입니다. 렌더 델리게이트에서 스테이지 쪽으로 무언가를 다시 써 넣지 않습니다.

**4단계. OpenUSD에 들어 있는 렌더 델리게이트**

OpenUSD에는 실시간 렌더 델리게이트인 Storm(HdStorm)이 포함되어 있고, usdview가 이를 사용합니다. 구현 예제인 HdEmbree, HdTiny도 들어 있습니다. 여러 상용·오픈소스 렌더러도 자체 Hydra 렌더 델리게이트를 제공하므로, Hydra를 지원하는 앱에서는 델리게이트만 바꿔 같은 장면을 다른 렌더러로 볼 수 있습니다.

**5단계. 시험 포인트 세 가지**

• Hydra와 Storm은 다릅니다. Hydra는 구조(프레임워크), Storm은 그 위에서 동작하는 렌더 델리게이트 하나입니다.  
• 렌더 델리게이트는 레이어에 오피니언을 쓰지 않습니다. 렌더러 교체는 USD 데이터 변경이 아닙니다.  
• 'Hydra 호환'은 데이터를 주고받을 수 있다는 뜻이지, 모든 렌더러가 똑같은 이미지를 만든다는 뜻이 아닙니다. 이 내용은 다음 레슨 '시각화 전략'으로 이어집니다.

**【더 알아보기】**

최신 OpenUSD는 내부적으로 씬 인덱스(Scene Index)라는 구조도 사용합니다. 이 과정에서는 다루지 않으며, 시험 대비로는 위의 세 부분과 데이터 흐름을 이해하면 충분합니다.

**【스스로 확인】**

Q1. usdview에서 기본으로 쓰는 실시간 렌더 델리게이트는? → Storm(HdStorm)입니다.  
Q2. 렌더러를 Storm에서 다른 렌더러로 바꾸면 USD 파일이 수정되나요? → 아니요. 델리게이트는 읽기만 합니다.  
Q3. 'Hydra'와 'Storm' 중 프레임워크는? → Hydra입니다.

**【시험 영어】**

render delegate = 렌더러 쪽 Hydra 연결부  
render index = 변경을 추적하고 그릴 대상을 관리하는 Hydra 구조  
swap delegates = 델리게이트를 바꾸다  
consume scene data = 장면 데이터를 읽어 사용하다(수정하지 않음)

### 핵심 용어

| 용어 | 한국어 | 쉬운 풀이 |
|---|---|---|
| Hydra | 하이드라 | 장면 데이터와 렌더러 사이를 이어 주는 OpenUSD의 렌더링 프레임워크. 렌더러 하나의 이름이 아니다. |
| Render delegate | 렌더 델리게이트 | 실제로 이미지를 만드는 렌더러 쪽 연결부. 쉽게 말해 Hydra의 '프린터 드라이버'. |
| Scene delegate | 씬 델리게이트 | 장면 정보를 Hydra에 넘겨주는 쪽. USD 스테이지는 UsdImaging이 이 역할을 한다. |
| Render index | 렌더 인덱스 | 무엇이 바뀌었는지 추적하고 그릴 대상을 관리하는 Hydra 내부 목록. 비유하면 '인쇄 대기열'. |
| HdStorm (Storm) | 스톰 | OpenUSD에 포함된 실시간 렌더 델리게이트. usdview가 사용한다. |
| UsdImaging | UsdImaging | USD 스테이지를 Hydra에 공급하는 계층. 씬 델리게이트 역할을 한다. |

### 로봇 활용 예시

**같은 로봇 셀을 세 가지 용도로 렌더링하기**

로봇 셀 USD 파일 하나를 엔지니어는 Storm으로 실시간 확인하고, 영업팀은 고품질 렌더러로 제안서 이미지를 만들고, 인지팀은 카메라 센서 시뮬레이션용 렌더러로 학습용 이미지를 만듭니다. 장면 데이터는 하나이고 바뀌는 것은 렌더 델리게이트뿐입니다. 렌더링 때문에 셀 파일이 수정되는 일은 없습니다.

### 자주 하는 오해

- Hydra를 렌더러 하나의 이름으로 생각한다 → Hydra는 구조(프레임워크)이고, Storm 같은 렌더 델리게이트가 그 위에서 동작합니다.
- 렌더 델리게이트가 USD 레이어를 수정한다고 생각한다 → 델리게이트는 데이터를 읽어 이미지를 만들 뿐 오피니언을 쓰지 않습니다.
- 데이터가 렌더러에서 스테이지 쪽으로 흐른다고 생각한다 → 스테이지 → 씬 델리게이트 → 렌더 인덱스 → 렌더 델리게이트, 한 방향입니다.
- Hydra를 지원하면 어느 렌더러든 같은 이미지가 나온다고 생각한다 → 렌더러마다 재질과 조명 해석이 달라 결과가 다를 수 있습니다.

### 헷갈리는 용어 비교

- **Scene delegate vs Render delegate**: 씬 델리게이트는 장면 데이터를 '넘겨주는' 쪽, 렌더 델리게이트는 그 데이터로 '그림을 만드는' 쪽입니다.
- **Hydra vs Storm**: Hydra는 프레임워크(구조), Storm(HdStorm)은 그 위의 렌더 델리게이트 하나입니다.
- **Hydra compatible vs Identical images**: Hydra 호환은 데이터를 주고받을 수 있다는 뜻일 뿐, 렌더러마다 결과 이미지는 다를 수 있습니다.

### 코드 예제

<details><summary>Hydra data flow (text)</summary>

```
USD Stage (layers composed)
      |
      v
UsdImaging  (scene delegate: provides scene information)
      |
      v
  Render index  (tracks changes, manages the scene)
      |
      +--> Storm render delegate      (real-time preview)
      +--> Path-tracer render delegate (final-quality images)
      +--> Custom delegate             (e.g. sensor simulation)
```

Hydra의 데이터 흐름을 글자로 그린 그림입니다. 하나의 스테이지가 렌더 인덱스를 거쳐 여러 렌더 델리게이트로 갈 수 있습니다. 화살표가 모두 아래 방향(읽기)이라는 점에 주목하세요.

</details>

<details><summary>Choosing a renderer in usdview (shell)</summary>

```shell
# open a stage in usdview (Hydra-based; uses HdStorm for real-time viewing)
usdview robot_cell.usda

# list or pick a different render delegate if plugins are installed
usdview --renderer Storm robot_cell.usda
```

usdview는 Hydra 기반 뷰어입니다. 기본은 Storm이고, 다른 렌더 델리게이트 플러그인이 설치되어 있으면 --renderer로 고를 수 있습니다. 설치 상태와 버전에 따라 선택지가 다릅니다.

</details>

### 시범 문제 (Hydra 아키텍처)

#### 문제 1. 초급 · 기억 (`Q-D4-007`)

What is Hydra in OpenUSD?

> OpenUSD에서 Hydra는 무엇입니까?

- **A.** A physics engine that simulates bodies described with UsdPhysics  
  UsdPhysics로 기술된 물체를 시뮬레이션하는 물리 엔진
- **B.** A file format that packages assets and textures into one archive  
  에셋과 텍스처를 아카이브 하나로 묶는 파일 포맷
- **C.** A rendering framework connecting scene data to renderers  
  장면 데이터를 여러 렌더러에 연결하는 렌더링 프레임워크
- **D.** A version control system that tracks changes to layers  
  레이어 변경 이력을 추적하는 버전 관리 시스템

<details><summary>정답과 해설 보기</summary>

정답: C. Hydra는 OpenUSD의 렌더링 프레임워크입니다.

왜 그런가요?  
앱마다 렌더러마다 연결 코드를 따로 만들지 않도록, Hydra가 그 사이에 공통 연결 구조를 둡니다. 프린터 드라이버 덕분에 문서 하나를 여러 프린터로 출력할 수 있는 것과 같은 원리입니다.

기억 팁: Hydra = 장면과 렌더러 사이의 '연결 구조'.

다시 볼 곳: 레슨 「Hydra 아키텍처」 1단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 기술과 실행 혼동] 물리 계산은 별도의 시뮬레이션 런타임이 합니다. Hydra는 이미지를 만드는 렌더링 쪽 구조입니다. |
| B | [오답 · 함정: USDZ와 혼동] 파일을 하나로 묶는 패키지 포맷은 .usdz입니다. Hydra는 파일 포맷이 아닙니다. |
| C | [정답] Hydra는 장면 데이터 쪽과 그림을 그리는 렌더러 쪽을 나누고 이어 주는 OpenUSD의 렌더링 프레임워크입니다. |
| D | [오답 · 함정: '변경 추적'이라는 말에 끌림] Hydra의 렌더 인덱스가 변경을 추적하긴 하지만 화면을 다시 그리기 위한 것입니다. 파일 버전 관리와는 관계가 없습니다. |

기존 문항과 비교: 정답 B → C · 선택지 해설 평균 32자 → 77자 · 종합 해설 25자 → 217자

</details>

#### 문제 2. 초급 · 기억 (`Q-D4-008`)

In Hydra, what is a render delegate?

> Hydra에서 렌더 델리게이트(Render Delegate)는 무엇입니까?

- **A.** The renderer-side part of Hydra that produces the images  
  이미지를 만드는 Hydra의 렌더러 쪽 부분
- **B.** A special layer that stores render settings for each shot  
  샷마다 렌더 설정을 저장하는 특수 레이어
- **C.** A composition arc that brings render settings into a stage  
  렌더 설정을 스테이지로 가져오는 컴포지션 아크
- **D.** The team member who approves final renders  
  최종 렌더를 승인하는 팀원

<details><summary>정답과 해설 보기</summary>

정답: A. 렌더 델리게이트는 Hydra에서 실제로 그림을 그리는 렌더러 쪽 부분입니다.

왜 그런가요?  
Hydra는 그리기 일을 렌더 델리게이트에게 '위임(delegate)'합니다. 그래서 델리게이트만 바꾸면 같은 장면을 다른 렌더러로 볼 수 있습니다.

기억 팁: 렌더 델리게이트 = Hydra의 '프린터 드라이버'.

다시 볼 곳: 레슨 「Hydra 아키텍처」 2단계

| 선택지 | 해설 |
|---|---|
| A | [정답] 렌더 델리게이트는 특정 렌더러를 Hydra에 연결해 실제 이미지를 만드는 부분입니다. Storm이 대표적인 예입니다. |
| B | [오답 · 함정: 렌더 설정 레이어와 혼동] 렌더 설정을 레이어에 적을 수는 있지만, 그것은 렌더 델리게이트가 아닙니다. 델리게이트는 데이터가 아니라 렌더러 쪽 프로그램 부품입니다. |
| C | [오답 · 함정: 아크와 혼동] 컴포지션 아크는 레퍼런스, 페이로드 같은 '데이터 연결 방법'입니다. 렌더 델리게이트는 아크가 아닙니다. |
| D | [오답 · 함정: 영어 단어 뜻에 끌림] delegate는 일상 영어로 '대리인'이지만, 여기서는 Hydra가 그리기 일을 '맡기는' 렌더러 쪽 부품을 뜻합니다. |

기존 문항과 비교: 정답 D → A · 선택지 해설 평균 25자 → 84자 · 종합 해설 48자 → 208자

</details>

#### 문제 3. 초급 · 기억 (`Q-D4-009`)

Which real-time render delegate is included with OpenUSD and used by usdview?

> OpenUSD에 포함되어 있고 usdview가 사용하는 실시간 렌더 델리게이트(Render Delegate)는 무엇입니까?

- **A.** Crate  
  Crate
- **B.** Storm  
  Storm
- **C.** UsdImaging  
  UsdImaging
- **D.** Hydra  
  Hydra

<details><summary>정답과 해설 보기</summary>

정답: B. Storm(HdStorm)입니다.

왜 그런가요?  
OpenUSD에는 실시간 렌더 델리게이트 Storm이 들어 있고, usdview가 이를 사용합니다. 오답 선택지 세 개는 모두 OpenUSD에 실제로 있는 이름이라 헷갈리기 쉽습니다. Crate는 파일 저장 방식, UsdImaging은 씬 델리게이트, Hydra는 프레임워크입니다.

기억 팁: Hydra(구조) 위에서 Storm(렌더러)이 그린다.

다시 볼 곳: 레슨 「Hydra 아키텍처」 4단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 비슷한 고유 이름] Crate는 바이너리 .usdc 파일의 저장 방식 이름입니다. 렌더러와 관계없습니다. |
| B | [정답] Storm(HdStorm)은 OpenUSD에 포함된 실시간 렌더 델리게이트이고, usdview가 기본으로 사용합니다. |
| C | [오답 · 함정: 씬 델리게이트와 혼동] UsdImaging은 USD 스테이지의 정보를 Hydra에 넘기는 씬 델리게이트 쪽입니다. 그림을 그리는 렌더 델리게이트가 아닙니다. |
| D | [오답 · 함정: 프레임워크와 델리게이트 혼동] Hydra는 델리게이트들이 연결되는 프레임워크 자체입니다. 렌더 델리게이트 하나의 이름이 아닙니다. |

기존 문항과 비교: 정답 D → B · 선택지 해설 평균 33자 → 79자 · 종합 해설 34자 → 259자

</details>

#### 문제 4. 중급 · 이해 (`Q-D4-010`)

What is a key benefit of Hydra separating scene data from render delegates?

> Hydra가 장면 데이터와 렌더 델리게이트(Render Delegate)를 분리해서 얻는 핵심 이점은 무엇입니까?

- **A.** Every renderer then produces pixel-identical images of the same scene  
  같은 장면이면 모든 렌더러가 픽셀 단위로 같은 이미지를 만든다
- **B.** Renderers can write their edits back into the stage's layers  
  렌더러가 스테이지의 레이어에 편집 내용을 다시 쓸 수 있다
- **C.** Scenes no longer need to be composed before they are drawn  
  장면을 그리기 전에 합성할 필요가 없어진다
- **D.** An app integrates once and can switch renderers by swapping delegates  
  한 번 연결해 두고 델리게이트만 바꿔 렌더러를 전환한다

<details><summary>정답과 해설 보기</summary>

정답: D. 한 번 연결하고 델리게이트만 바꿔 렌더러를 전환할 수 있습니다.

왜 그런가요?  
분리의 이점은 재사용입니다. 앱 쪽과 렌더러 쪽이 각각 Hydra에만 맞추면 되므로, 서로를 일일이 알 필요가 없습니다. 단, 연결이 된다고 이미지가 똑같아지는 것은 아닙니다(선택지 A의 함정).

기억 팁: 분리 = 한 번 연결, 여러 렌더러.

다시 볼 곳: 레슨 「Hydra 아키텍처」 1–2단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 호환 = 같은 결과] 렌더러마다 재질과 조명을 해석하는 방식이 달라 이미지가 다를 수 있습니다. Hydra는 연결 방식을 통일할 뿐 결과를 똑같이 만들지 않습니다. |
| B | [오답 · 함정: 렌더러가 데이터를 고친다] 렌더 델리게이트는 데이터를 읽기만 하고 레이어에 오피니언을 쓰지 않습니다. |
| C | [오답 · 함정: 합성 단계가 사라진다] Hydra는 이미 합성된 스테이지의 데이터를 받습니다. 컴포지션은 그대로 필요합니다. |
| D | [정답] 장면 쪽 연결은 한 번만 만들고, 렌더 델리게이트만 바꿔 여러 렌더러를 쓸 수 있습니다. 렌더러 개발자도 델리게이트 하나로 여러 앱을 지원할 수 있습니다. |

기존 문항과 비교: 정답 A → D · 선택지 해설 평균 36자 → 82자 · 종합 해설 15자 → 220자

</details>

#### 문제 5. 중급 · 이해 (`Q-D4-011`)

While a render delegate draws a robot cell, what does it do to the stage's layer stack?

> 렌더 델리게이트(Render Delegate)가 로봇 셀을 그리는 동안, 스테이지(Stage)의 레이어 스택(Layer Stack)에는 무엇을 합니까?

- **A.** It writes the rendered images into the root layer as new opinions  
  렌더링한 이미지를 새 오피니언으로 루트 레이어에 기록한다
- **B.** Nothing; it reads scene data and authors no opinions  
  없다. 장면 데이터를 읽기만 하고 오피니언을 쓰지 않는다
- **C.** It reorders sublayers so the most-used layers load first  
  가장 많이 쓰는 레이어가 먼저 로드되도록 서브레이어 순서를 바꾼다
- **D.** It flattens the layer stack once before drawing each frame  
  프레임을 그리기 전마다 레이어 스택을 평탄화한다

<details><summary>정답과 해설 보기</summary>

정답: B. 아무것도 하지 않습니다. 렌더 델리게이트는 읽기만 합니다.

왜 그런가요?  
데이터는 스테이지 → 씬 델리게이트 → 렌더 인덱스 → 렌더 델리게이트로 한 방향으로만 흐릅니다. 그래서 렌더러를 바꾸거나 렌더링을 여러 번 해도 USD 파일 내용은 그대로입니다.

기억 팁: 렌더링 = 인쇄. 원본 문서(레이어)는 바뀌지 않는다.

다시 볼 곳: 레슨 「Hydra 아키텍처」 3단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 결과를 원본에 저장한다] 렌더 결과는 이미지 파일이나 화면일 뿐, 레이어에 오피니언으로 기록되지 않습니다. |
| B | [정답] 렌더 델리게이트는 데이터를 읽어(consume) 이미지를 만들 뿐, 레이어 스택을 바꾸지 않습니다. 인쇄를 해도 원본 문서가 바뀌지 않는 것과 같습니다. |
| C | [오답 · 함정: 렌더러가 성능을 위해 구조를 바꾼다] 서브레이어 순서는 강도를 정하는 중요한 구조라서 렌더러가 건드리지 않습니다. |
| D | [오답 · 함정: 그리려면 평탄화가 필요하다] 렌더링에 평탄화는 필요 없습니다. Hydra는 합성된 스테이지 데이터를 그대로 받습니다. |

기존 문항과 비교: 정답 C → B · 선택지 해설 평균 28자 → 77자 · 종합 해설 61자 → 216자

</details>

#### 문제 6. 고급 · 분석 (`Q-D4-012`)

Which sequence best describes how data flows when a USD stage is viewed through Hydra?

> USD 스테이지(Stage)를 Hydra로 볼 때 데이터가 흐르는 순서를 가장 잘 설명한 것은 무엇입니까?

- **A.** USD stage → render delegate → render index → scene delegate  
  USD 스테이지 → 렌더 델리게이트 → 렌더 인덱스 → 씬 델리게이트
- **B.** Render delegate → render index → USD stage, which then composes layers  
  렌더 델리게이트 → 렌더 인덱스 → USD 스테이지(그 뒤 레이어를 합성)
- **C.** USD stage → scene delegate (UsdImaging) → render index → render delegate  
  스테이지 → 씬 델리게이트(UsdImaging) → 렌더 인덱스 → 렌더 델리게이트
- **D.** USD stage → render delegate directly, without a scene delegate or render index  
  USD 스테이지에서 렌더 델리게이트로 바로 전달 (씬 델리게이트와 렌더 인덱스 없이)

<details><summary>정답과 해설 보기</summary>

정답: C. 스테이지 → 씬 델리게이트(UsdImaging) → 렌더 인덱스 → 렌더 델리게이트입니다.

왜 그런가요?  
비유로 정리하면 '문서 → 인쇄용 데이터로 변환 → 인쇄 대기열 → 프린터 드라이버' 순서입니다. 방향은 항상 데이터에서 그림 쪽 한 방향입니다.

기억 팁: '넘기고(씬) → 관리하고(인덱스) → 그린다(렌더)'.

다시 볼 곳: 레슨 「Hydra 아키텍처」 2–3단계

| 선택지 | 해설 |
|---|---|
| A | [오답 · 함정: 세 부분의 순서 뒤섞임] 렌더 델리게이트는 마지막 단계입니다. 장면 정보를 넘기는 씬 델리게이트가 먼저입니다. |
| B | [오답 · 함정: 방향을 거꾸로 생각] 데이터는 렌더러에서 스테이지로 가지 않습니다. 합성된 스테이지에서 렌더러 쪽으로 흐릅니다. |
| C | [정답] 씬 델리게이트가 장면 정보를 넘기고, 렌더 인덱스가 변경을 관리하고, 렌더 델리게이트가 이미지를 만듭니다. |
| D | [오답 · 함정: 중간 단계 생략] Hydra 구조에서는 씬 델리게이트와 렌더 인덱스를 거칩니다. 이 중간 단계 덕분에 렌더러를 바꿔 끼울 수 있습니다. |

기존 문항과 비교: 정답 B → C · 선택지 해설 평균 54자 → 73자 · 종합 해설 42자 → 218자

</details>

---

## 이번 시범본에서 다시 쓰지 않은 문항

다음 문항은 같은 레슨에 속하지만 20문항 범위 밖이라 기존 버전을 유지합니다: `Q-D1-006`, `Q-D2-014`
